"""Vincular OSM a los tramos del juego por su polilínea completa en decímetros."""
from pathlib import Path
from collections import Counter,defaultdict
import gzip, json, sys
base=Path(__file__).resolve().parents[3]/'dist'/'barranquilla'
def leer(nombre):
    with gzip.open(base/'datos'/(nombre+'.bin')) as f:return json.load(f)
lineas={};accesos={};zonas=defaultdict(list)
def zona(tipo,osm,p):
    if len(p)<8 or p[:2]!=p[-2:]:return
    x,z=p[::2],p[1::2]
    q=(tipo,osm,list(zip(x,z)),min(x),max(x),min(z),max(z))
    for i in range(min(x)//1280,max(x)//1280+1):
        for j in range(min(z)//1280,max(z)//1280+1):zonas[i,j].append(q)
def contiene(x,z,p):
    dentro=False
    u,v=p[-1]
    for a,b in p:
        if (v>z)!=(b>z) and x<(a-u)*(z-v)/(b-v)+u:dentro=not dentro
        u,v=a,b
    return dentro
def consultar(x,z):
    hallados={}
    for tipo,osm,p,a,b,c,d in zonas[x//1280,z//1280]:
        if a<x<b and c<z<d and contiene(x,z,p):hallados[tipo]=osm
    return hallados
for l in open(sys.argv[1],encoding='utf8'):
    i,t,p=json.loads(l)
    if i<0:
        if t.get('barrier') in ('gate','sliding_gate','lift_gate','bollard','block','chain','swing_gate','turnstile','sliding_gate;lift_gate','wicket_gate'):
            accesos[tuple(p)]=t
        continue
    if 'highway' in t:lineas[tuple(p)]=i,t
    if t.get('leisure') in ('park','playground','garden'):zona('parque',i,p)
    if t.get('amenity')=='parking':zona('parking',i,p)
viviendas=leer('residencias')['lista']
for i,*_,p in viviendas:zona('recinto',i,p)
datos=[];contador=Counter();ref=Counter()
permisos={'permissive','yes','designated'}
reservados={'private','no','permit','delivery'}
def limitar(t,modos):
    return next((t[k] for k in modos if k in t),'')
def registrar(c,nombre,t,i,A,B):
    # Honrar las excepciones específicas, por ejemplo foot=yes en acceso restringido.
    auto=limitar(t,['motorcar','motor_vehicle','vehicle','access'])
    pie=limitar(t,['foot','access'])
    restr=t.get('access') in reservados
    x,z=(A[0]+B[0])/2,(A[1]+B[1])/2
    hit=consultar(x,z)
    recinto=hit.get('recinto',0)
    parque='parque' in hit
    aparca='parking' in hit
    serv=t.get('service')
    porton=False
    for v in (A,B):
        if v not in accesos:continue
        b=accesos[v]
        if limitar(b,['motorcar','motor_vehicle','vehicle','access']) in permisos:continue
        if b['barrier'] in ('bollard','block','turnstile','wicket_gate'):porton=True
        elif c<2 or b.get('access') in reservados or recinto:porton=True
    # No cortar calles con nombre ni arterias públicas por superposición de un polígono.
    interior=bool(recinto and (c==1 and serv!='alley' or c==2 and not nombre) and auto not in permisos)
    servicio=(serv in ('driveway','parking_aisle','drive-through','emergency_access') or
        (aparca and c==1 and not nombre and serv!='alley'))
    sendero=parque and c==1 and not nombre and not servicio and auto not in permisos
    solo_bus=t.get('highway')=='busway' or nombre=='Transmetro'
    privado=restr and auto not in permisos or interior or solo_bus
    interno=interior or servicio or (c==1 and (porton or restr)) or auto in ('destination','customers','delivery')
    sinmotor=auto in reservados or porton or sendero
    sinpie=pie in reservados or interior and pie not in permisos or solo_bus
    f=int(privado)|int(interno)*2|int(sinmotor)*4|int(sinpie)*8|int(parque)*16|int(porton)*32|int(solo_bus)*64
    datos.append((f,recinto))
    if privado:contador['privado']+=1
    if porton:contador['barrera']+=1
    if interno:contador['interno']+=1
    if recinto:ref[recinto]+=1
    if parque:contador['parque']+=1
    if solo_bus:contador['bus']+=1
    if 0<c<=4 and not f&7:contador['auto']+=1
    if c<=4 and not sinpie:contador['pie']+=1
    if c<=4 and 0<c and f&7:contador['retirados']+=1
huella=0
for n in range(leer('base')['n']):
    for c,an,nombre,flags,p in leer('vias'+str(n)):
        i,t=lineas[tuple(p)] if c<=4 else (0,{})
        for j in range(2,len(p),2):
            a=tuple(p[j-2:j]);b=tuple(p[j:j+2])
            if a==b:continue
            registrar(c,nombre,t,i,a,b)
            for valor in (*a,*b,c):huella=(huella*31+valor)&0xffffffff
print(len(datos),contador,'conjuntos con tramos',len(ref))
bloques=[];inicio=0
for j in range(1,len(datos)+1):
    if j<len(datos) and datos[j]==datos[inicio]:continue
    if datos[inicio]!=(0,0):bloques.extend((inicio,j,*datos[inicio]))
    inicio=j
print('grupos',len(bloques)//4)
for v,n,d,clave,*_ in viviendas:
    if clave and datos[int(clave.split('_')[0])][0]&7:print('cambiar',n,clave)
trozos=',\n'.join(','.join(map(str,bloques[j:j+32])) for j in range(0,len(bloques),32))
destino=base/'restricciones.js'
texto=Path(__file__).with_name('restricciones.txt').read_text().replace('TAMANO',str(len(datos))).replace('FIRMA',str(huella)).replace('RANGOS',trozos)
destino.write_text(texto,encoding='utf8')
