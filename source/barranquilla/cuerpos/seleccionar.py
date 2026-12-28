"""Reconstruye perfiles de 1–4 niveles con unidades 305 y construcciones 310."""
from enlaces import datos,leer,mover
from pathlib import Path
import numpy as np
import shapely as s
import sys,json,gzip,hashlib,csv,io
from collections import Counter,defaultdict

sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'catastro'))
from retranqueos import anillos,unir,RESERVAS

def cruces(trabajo,clave,n,pol):
    d=np.load(trabajo/(clave+'-cruce.npz'))
    i,j,a=d['i'],d['j'],d['a']
    orden=np.lexsort((j,i))
    inicio=np.searchsorted(i[orden],np.arange(n+1))
    val=s.area(pol)
    filas=[(int(k),x,x/val[k])for k,x in zip(j[orden],a[orden])]
    return [filas[p:q] for p,q in zip(inicio,inicio[1:])]

def contar(cache,trabajo,satelite,carpeta):
    g,osm,ajuste,act=datos(cache,trabajo)
    d=np.load(trabajo/'base_activa.npz')
    ii=d['indices'];des=d['traslado'];estable=d['estable']
    g=g[ii];osm=osm[ii];ajuste=ajuste[ii];act=[act[j]for j in ii]
    gf=mover(g,des)
    cat,ids,f,sobre,p,v,a,n=[leer(cache,k)for k in ['cat','ids','pisos','sobre','p','v','a','n']]
    C,P,A=[cruces(trabajo,k,len(g),pol)for k,pol in [('cat',cat),('p',p),('a',a)]]
    ensayo=np.load(satelite)
    sat={int(o):q[5] for o,q in zip(ensayo['f'][:,0],ensayo['m']) if q[2]>=max(5,.55*q[0])}
    print('Cruces preparados',flush=True)
    def propuesta(i):
        b=gf[i];lote=g[i];S=b.area
        estricta=not estable[i]
        cc=[k for k,x,r in C[i] if sobre[k] and r>=(.82 if estricta else .66) and x>=max(11,.095*S)]
        if not cc or len(cc)>5:return 'piezas'
        M=int(max(f[cc]))
        if M<1 or M>4:return 'nivel'
        if sum(x for k,x,r in C[i] if k not in cc and (not sobre[k] or f[k]!=M))>.045*S:return 'vecino'
        if sum(x for k,x,r in A[i] if n[k]>M)>.035*S:return 'superior'
        if sat.get(osm[i],0)>3.12*M+3.5:return 'satelite'
        areas=[cat[k] for k in cc]
        u=unir(areas)
        if sum(q.area for q in areas)-u.area>.015*S:return 'cruce 310'
        if u.intersection(lote).area<.46*max(S,u.area):return 'sin mover'
        pp=[k for k,x,r in P[i] if r>=.53 and x>=2]
        if not pp:return 'sin planta'
        comun=u.intersection(unir([p[k]for k in pp])).intersection(b)
        inicial=comun.area/S
        if comun.area<(.79 if estricta else .676)*max(u.area,S):return 'primer piso'
        interior=b.buffer(-.85)
        if interior.area<10 or comun.intersection(interior).area<.74*interior.area:return 'nucleo'
        if any(comun.intersection(q).area<.64*q.area for q in areas):return 'primera planta parcial'
        previo=lote;apoyo=comun;pisos=[];unidades=[]
        mixto=len(set(f[cc]))>1
        minima=1.;razon=1.
        for piso in range(2,M+1):
            alta=unir([cat[k] for k in cc if f[k]>=piso])
            ua=[k for k,x,r in A[i] if n[k]==piso and r>=.6 and x>=5]
            if not ua:return 'sin unidad'
            if sum(x for k,x,r in A[i] if n[k]==piso and k not in ua)>.056*S:return 'unidad vecina'
            niveles=unir([a[k]for k in ua])
            if any(alta.intersection(a[k]).area<.85*a[k].area for k in ua):return 'sin apoyo 310'
            unidad=alta.intersection(niveles)
            if unidad.area<.89*niveles.area or unidad.area<.24*alta.area:return 'plantas distintas'
            participa=unidad.intersection(b)
            if participa.area<max(.725*unidad.area,.115*S,14):return 'apenas roza'
            if participa.intersection(apoyo).area<.925*participa.area:return 'voladizo'
            if unidad.intersection(lote).area<.46*unidad.area:return 'margen insuficiente'
            inferior=apoyo
            apoyo=participa
            minima=min(minima,participa.area/unidad.area)
            unidades+=ua
            # Un recorte necesita un cambio comprobable entre niveles. Las
            # discrepancias globales de perímetro no delimitan una terraza.
            if inferior.area-participa.area<max(.147*inferior.area,10):continue
            bruto=s.transform(participa,lambda xy:xy-des[i])
            resultado=anillos(bruto,previo)
            if not resultado:return 'anillo'
            previo,contornos=resultado
            pisos.append([piso,*contornos])
            razon=previo.area/S
        if mixto and not pisos:return 'diferencia pequena'
        return dict(pisos=M,cat=cc,base=pp,altas=unidades,escalones=pisos,
                    comun=inicial,apoyo=minima,restante=razon)
    guardadas={};razones=Counter();controles=[];filas=[];reserva=defaultdict(list)
    for i,q in enumerate(act):
        o=int(osm[i])
        if o in RESERVAS:continue
        t=propuesta(i)
        if isinstance(t,str):razones[t]+=1;continue
        M=t['pisos'];antes=int(q['pisos'])
        if int(q['ref']):
            controles.append([o,int(q['ref']),M,len(t['escalones'])])
            continue
        reserva[(antes,M,bool(t['escalones']))].append(o)
        if antes and (not t['escalones'] or (M!=antes and (M<antes or not int(q['principal']) or M>2))):continue
        if antes!=M and antes and not any(b[0]==antes+1 for b in t['escalones']):continue
        if not antes and not t['escalones'] and (M>2 or g[i].area>290):continue
        guardadas[o]=[M,antes,*t['escalones']]
        join=lambda l:' '.join(map(str,l))
        filas.append([o,q['celda'],antes,M,len(t['escalones']),sum(len(t)-1 for t in t['escalones']),
            round(g[i].area,1),join(ids[t['cat']]),join(v[t['base']]),join(t['altas']),
            *np.round(des[i],2),int(ajuste[i,2]),int(ajuste[i,3]),round(float(ajuste[i,4]),2),
            *[round(float(t[k]),3)for k in ('comun','apoyo','restante')],round(float(sat[o]),2)if o in sat else ''])
    print('Candidatas',[(k,len(v))for k,v in reserva.items()])
    print('Activadas',len(filas),'controles',len(controles),Counter((c[1],c[2]) for c in controles))
    print(razones)
    carpeta.mkdir(exist_ok=True,parents=True)
    def tabla(nombre,titulo,lista):
        b=io.StringIO()
        w=csv.writer(b,lineterminator='\n');w.writerow(titulo.split());w.writerows(sorted(lista))
        (carpeta/nombre).write_bytes(gzip.compress(b.getvalue().encode(),mtime=0))
    tabla('perfiles.csv.gz','osm celda anterior pisos escalones cuerpos area_m2 construcciones310 plantas305 indices_altas305 dx dz vecinos consenso dispersion comun apoyo restante satelite_m',filas)
    tabla('controles.csv.gz','osm pisos_osm pisos_propuestos escalones',controles)
    (carpeta/'cuerpos.bin').write_bytes(gzip.compress(json.dumps(guardadas,separators=(',',':'),sort_keys=True).encode(),mtime=0))
    firma=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
    diag={'rechazos':razones,'muestras':len(act),'activas':len(filas),'control':len(controles),
          'sha256':{p.name:firma(p) for p in [satelite,trabajo/'activas.csv',*sorted(cache.glob('*.npy')),carpeta/'cuerpos.bin']}}
    (carpeta/'diagnostico.json').write_text(json.dumps(diag,indent=2,sort_keys=True)+'\n')
if __name__=='__main__':contar(*map(Path,sys.argv[1:]))
