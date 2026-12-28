"""Asocia secuencias municipales con edificios altos todavía genéricos."""
import csv
import gzip
import hashlib
import json
import sys
from collections import Counter, defaultdict
from pathlib import Path
from types import SimpleNamespace

import numpy as np
import shapely as s
from shapely.affinity import translate


def guardar(ruta,filas):
    with ruta.open("w",newline="",encoding="utf-8-sig") as f:
        w=csv.DictWriter(f,fieldnames=list(filas[0]))
        w.writeheader()
        w.writerows(filas)


def cargar(ruta):
    def valor(k,v):
        if k in {"ids310","ids305"}:
            return v
        try: return float(v)
        except ValueError: return v

    with ruta.open(encoding="utf-8-sig") as f:
        return [SimpleNamespace(**{k:valor(k,v)for k,v in r.items()})
                for r in csv.DictReader(f)]


def series(t, sat, activos):
    """La posición prevista solo usa los otros miembros de la serie."""
    c,g,u=[s.from_wkb(t[k])for k in ("c","g","u")]
    iu,nu,ic,nc,f=[t[k]for k in ("iu","nu","ic","nc","f")]
    tc,tu=s.STRtree(c),s.STRtree(u)
    centros=s.get_coordinates(s.centroid(g))
    pts=s.points(centros)
    arbol=s.STRtree(pts)
    pares={}
    for i,b in enumerate(g):
        if b.area<98 or f[i,0] not in activos:continue
        q=tc.query(b,predicate="intersects")
        q=q[(nc[q]>=5)&(nc[q]<60)]
        if not len(q):continue
        rel=s.area(c[q])/b.area
        q=q[(rel>=.90)&(rel<=1.10)
            &(s.distance(s.centroid(c[q]),b.centroid)<=11.5)
            &(s.area(s.intersection(c[q],b))>=.35*b.area)]
        if len(q)==1:
            k=q[0]
            pares[i]=k,int(nc[k]),np.array(c[k].centroid.coords[0])-centros[i]

    def afines(i):
        k,n,d=pares[i]
        return sorted(j for j in arbol.query(pts[i],predicate="dwithin",distance=82)
                      if j in pares and j!=i and pares[j][1]==n and pares[j][0]!=k
                      and .95<=g[j].area/g[i].area<=1.05
                      and np.linalg.norm(pares[j][2]-d)<=1.35)

    familia={i:afines(i) for i in pares}
    grupo={i for i,lista in familia.items()if len(lista)>=2}
    admitidos={}
    for i in grupo:
        js=[j for j in familia[i]if j in grupo]
        if len(set(pares[j][0]for j in js))!=len(js) or len(js)<2:continue
        k,n,d=pares[i]
        paso=np.mean([pares[j][2] for j in js],axis=0)
        error=float(np.linalg.norm(paso-d))
        if error>1.20:continue
        b=translate(g[i],*paso)
        p=b.intersection(c[k]).area
        otro=sum(b.intersection(c[j]).area for j in tc.query(b,predicate="intersects")if j!=k)
        if p/b.area<.80 or p/c[k].area<.80 or otro>.01*b.area:continue
        niveles=defaultdict(list)
        ob=[]
        for j in tu.query(b,predicate="intersects"):
            if 2<=nu[j]<60 and b.intersection(u[j]).area>.1:
                niveles[int(nu[j])].append(u[j])
                ob.append(int(iu[j]))
        plantas=[s.union_all(niveles[h]).intersection(b).area/b.area for h in range(2,n+1)]
        techo=max((s.union_all(v).intersection(b).area/b.area
                   for h,v in niveles.items() if h>n),default=0.)
        if min(plantas)<.5 or np.median(plantas)<.75 or techo>.01:continue
        oid=int(f[i,0])
        m=sat[oid]
        if not (m[2]>=15 and m[2]>=m[0]*.20 and m[8]>=.68
                and m[4]>=11 and .70<=m[5]/(3.12*n)<=1.25):continue
        admitidos[oid]=dict(
            metodo="serie",registro=int(ic[k]),pisos=n,dx=round(paso[0],3),
            dz=round(paso[1],3),error_m=round(error,3),
            ajuste_310=round(p*100/b.area,3),ajuste_inverso=round(p*100/c[k].area,3),
            ajuste_otro=round(otro*100/b.area,3),
            ajuste_305=" ".join(f"{j+2}:{a*100:.3f}"for j,a in enumerate(plantas)),
            ajuste_superior=round(techo*100,3),unidades=" ".join(map(str,sorted(ob))),
            vecinos=[int(f[j,0])for j in js])
    # Mantener únicamente series con dos socios confirmados por edificio.
    while True:
        malos={k for k,v in admitidos.items() if sum(j in admitidos for j in v["vecinos"])<2}
        if not malos:break
        for k in malos:del admitidos[k]
    return admitidos


def seleccionar(cache,metricas,ensayo,destino):
    destino.mkdir(parents=True,exist_ok=True)
    t=np.load(cache,allow_pickle=True)
    e=np.load(ensayo)
    f=t["f"]
    assert np.array_equal(e["f"][t["sel"],:3],f[:,:3])
    sat=dict(zip(f[:,0],e["m"][t["sel"]]))
    g=dict(zip(f[:,0],s.from_wkb(t["g"])))
    c=dict(zip(t["ic"],s.from_wkb(t["c"])))
    registros=cargar(metricas)
    por_id={int(r.osm):r for r in registros}
    res=series(t,sat,por_id)
    for r in registros:
        oid=int(r.osm)
        m=sat[oid]
        n=int(r.n)
        if not (5<=n<60 and r.m2>=98 and len(r.ids310.split())==1
                and r.principal>=60 and r.otro<=3 and r.min305>=45
                and r.med305>=60 and r.tope<=5 and r.comun>=40 and r.centro):continue
        cid=int(r.ids310)
        if not(m[2]>=10 and m[2]>=.50*m[0] and m[8]>=.68
               and m[4]>=10 and m[5]>=12 and .70<=m[5]/(3.12*n)<=1.25):continue

        def directo(metodo):
            return dict(metodo=metodo,registro=cid,pisos=n,
                        unidades=r.ids305,vecinos=[])

        if m[6]-m[4]<=max(4.5,.2*m[5]):
            if r.inversa>=55:
                res.setdefault(oid,directo("directa"))
        # Comprobar aparte la torre de Riomar cuyo polígono de techo es menor.
        if (oid==697240430 and n==13 and cid==27746
            and r.principal>=85 and r.otro==0 and r.min305>=75 and r.tope==0
            and r.comun>=60 and g[oid].centroid.distance(c[cid].centroid)<2
            and g[oid].contains(c[cid].centroid) and c[cid].contains(g[oid].centroid)
            and m[4]>=30 and m[6]-m[4]<=.25*m[5] and .90<=m[5]/(3.12*n)<=1.10):
            res[oid]=directo("revisión individual de Riomar")

    filas,controles,otros=[],[],[]
    for oid,v in sorted(res.items()):
        r=por_id[oid]
        n=v["pisos"]
        m=sat[oid]
        fila=dict(osm=oid,barrio=r.barrio,x=r.x,z=r.z,m2=r.m2,
                  base_anterior=r.fuente_previa,altura_anterior=r.actual,
                  pisos_previos=r.pisos_previos,plantas=n,modelo_m=round(n*3.12,2),
                  metodo=v["metodo"],objeto_310=v["registro"],origen_310=r.niv310,
                  origen_305=r.niv305,centroides_m=round(g[oid].centroid.distance(c[v["registro"]].centroid),3),
                  inversa=r.inversa,comun=r.comun,
                  **{k:v.get(k,"")for k in ["dx","dz","error_m","ajuste_310","ajuste_inverso",
                                             "ajuste_otro","ajuste_305","ajuste_superior"]},
                  apoyo_serie=" ".join(str(j)for j in v["vecinos"] if j in res),
                  pixeles=int(m[0]),validos=int(m[2]),q1=round(m[4],3),mediana=round(m[5],3),
                  q3=round(m[6],3),presencia_validos=round(m[8],3),objetos_305=v["unidades"])
        if r.fuente_previa=="OSM · pisos":
            controles.append(fila)
        elif (r.fuente_previa=="estimación por tipo y tamaño" and not r.pisos_previos
              and r.perfil=="generada" and r.tipo in (0,1,4) and r.bis=="False"
              and r.actual+6<n*3.12):
            filas.append(fila)
        else:otros.append(fila)
    capa={r["osm"]:r["plantas"]for r in filas}
    guardar(destino/"auditoria_altos.csv",filas)
    guardar(destino/"control_altos.csv",controles)
    guardar(destino/"testigos_altos.csv",otros)
    datos=json.dumps(capa,separators=(",",":")).encode()
    (destino/"pisos_altos.bin").write_bytes(gzip.compress(datos,mtime=0))
    errores=[abs(int(r["pisos_previos"])-r["plantas"])for r in controles]
    info=dict(osm_distrito_con_interseccion=len(f),activos=len(registros),
              genericos=sum(r.fuente_previa=="estimación por tipo y tamaño" for r in registros),
              total=len(filas),por_barrio=Counter(r["barrio"]for r in filas),
              por_metodo=Counter(r["metodo"]for r in filas),controles_osm=len(controles),
              controles_osm_pisos_5_o_mas=sum(r["pisos_previos"]>=5 for r in controles),
              error_absoluto_plantas_histograma=Counter(errores),
              error_medio_plantas=sum(errores)/len(errores),testigos_previos=len(otros),
              procedencia=[json.loads(str(t["meta"+k]))for k in "cpu"],
              sha256_json_descomprimido=hashlib.sha256(datos).hexdigest())
    (destino/"diagnostico_altos.json").write_text(json.dumps(info,indent=2,ensure_ascii=False)+"\n")
    print(capa)
    print(info["por_barrio"],info["por_metodo"],Counter(errores))


if __name__=="__main__":
    seleccionar(*map(Path,sys.argv[1:]))
