"""Numeración distrital obtenida de los puntos de dirección estructurada de Catastro."""
from collections import defaultdict,Counter
from pathlib import Path
import re,hashlib,sys,json,gzip
import numpy as np
import shapely as s

CLASES={'CALLE':'CL','CARRERA':'KR','TRANSVERSAL':'TV','DIAGONAL':'DG','VIA':'VI'}
EXTREMOS=('SUR','NORTE','ESTE','OESTE')


def via(texto):
    m=re.fullmatch(r'(CALLE|CARRERA|TRANSVERSAL|DIAGONAL|V[IÍ]A) *(\d{1,3}[A-Z]?\d?) *(SUR|NORTE|ESTE|OESTE)?',texto.upper().strip())
    if m:return CLASES[m[1].replace('Í','I')]+' '+m[2]+(m[3] or '')
    if texto=='Avenida 11 de Noviembre':return 'KR 54'


def eje(p,i):
    t='principal' if not i else 'generadora'
    n=(p['valor_via_'+t] or '').strip().upper()+(p['letra_via_'+t] or '').strip().upper()
    zona=p['sector_predio' if i else 'sector_ciudad']
    if not re.fullmatch(r'\d{1,3}(?:[A-Z][A-Z0-9]?)?',n):return
    if zona and zona.upper() not in EXTREMOS:return
    return n.lstrip('0')+(zona or '').upper() if int(re.match(r'\d+',n)[0]) else None


def clave(p):
    tipo=CLASES.get((p['clase_via_principal'] or '').upper())
    a,b=eje(p,0),eje(p,1)
    n=p['numero_predio'] or ''
    if tipo and a and b and re.fullmatch(r'\d{1,3}',n) and int(n)>0:
        return f'{tipo} {a} {b}-{int(n)}'


def tabular(origen,limite,trabajo):
    tabla=defaultdict(list)
    total=Counter()
    sello=hashlib.sha256()
    for arch in sorted(origen.glob('*.geojson')):
        data=arch.read_bytes()
        sello.update(data)
        for f in json.loads(data)['features']:
            total['registros']+=1
            k=clave(f['properties'])
            if not k or not f['geometry'] or not f['geometry']['coordinates']:
                total['incompletos']+=1
                continue
            x,y=f['geometry']['coordinates'][:2]
            tabla[k].append((round((x+74.8)*1092880),round((11-y)*1106150),f['properties']['objectid']))
    fuente=json.loads((origen/'fuente.json').read_bytes())
    assert fuente['cantidad']==total['registros'] and sello.hexdigest()==fuente['sha256']
    direcciones={}
    for k,val in tabla.items():
        # Varias unidades pueden compartir el ingreso. Si hay dos predios alejados,
        # se deja la dirección pendiente en lugar de escoger una de las ubicaciones.
        a,b,_=val[0]
        if len(val)>1:
            u,v,_=zip(*val)
            if (max(u)-min(u))**2+(max(v)-min(v))**2>30**2:
                total['claves_ambiguas']+=1
                continue
            total['agrupadas']+=1
        direcciones[k]=val[0]
    total['claves_distintas']=len(tabla)
    del tabla
    zona=s.transform(s.get_parts(s.from_geojson(limite.read_bytes()))[0],lambda xy:(xy-[-74.8,11])*[1092880,-1106150])
    s.prepare(zona)
    v=np.array(list(direcciones.values()))
    dentro=s.contains_xy(zona,v[:,0],v[:,1])
    total['fuera_del_distrito']=int(sum(~dentro))
    direcciones={k:t for (k,t),ok in zip(direcciones.items(),dentro) if ok}
    total['en_distrito']=len(direcciones)
    (trabajo/'indice.json').write_text(json.dumps(direcciones,separators=(',',':')))
    (trabajo/'fuente105.json').write_text(json.dumps(fuente,ensure_ascii=False,indent=2)+'\n')
    (trabajo/'conteo.json').write_text(json.dumps(total,indent=2)+'\n')
    print(total)


def compilar(trabajo,vias,destino):
    direcciones=json.loads((trabajo/'indice.json').read_bytes())
    total=json.loads((trabajo/'conteo.json').read_bytes())
    nombres=defaultdict(list)
    for linea in vias.open():
        oid,n,c,x,z,u,v=json.loads(linea)
        k=via(n)
        if k:nombres[k].append([(x,z),(u,v)])
    ejes={k:s.STRtree(s.linestrings(ls)) for k,ls in nombres.items()}
    grupos=defaultdict(list)
    for k,item in direcciones.items():
        grupos[k.rsplit(' ',1)[0]].append((k,item))
    validadas={}
    guardar={}
    for k,lista in grupos.items():
        if k not in ejes:continue
        arbol=ejes[k]
        puntos=s.points(np.array([v[:2] for _,v in lista]))
        ids=arbol.nearest(puntos)
        ds=s.distance(puntos,arbol.geometries[ids])*.1
        serie={}
        for (n,(u,v,oid)),d in zip(lista,ds):
            if d>38:continue
            validadas[n]=[u,v,oid,round(float(d),2)]
            serie[n.rsplit(' ',1)[1]]=[u,v]
        if serie:guardar[k]=serie
    total['confirmadas_con_eje']=len(validadas)
    total['ejes_con_numeracion']=len(guardar)
    total['a_15m']=sum(t[3]<=15 for t in validadas.values())
    total['sur']=sum('SUR' in k for k in validadas)
    (trabajo/'validadas.json').write_text(json.dumps(validadas,separators=(',',':')))
    (trabajo/'informe105.json').write_text(json.dumps(total,indent=2)+'\n')
    (destino/'numeracion.bin').write_bytes(gzip.compress(json.dumps(guardar,separators=(',',':'),sort_keys=True).encode(),mtime=0))
    print(total)

if __name__=='__main__':
    origen,capas,trabajo,vias,destino=map(Path,sys.argv[1:])
    trabajo.mkdir(exist_ok=True,parents=True)
    tabular(origen,capas/'distrito.geojson',trabajo)
    compilar(trabajo,vias,destino)
