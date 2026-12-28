"""Cruce de establecimientos, puntos de dirección, ejes viales y polígonos del POT."""
import csv,gzip,json,re,sys
from collections import Counter,defaultdict
from pathlib import Path
import shapely as s
from censo import texto,FUENTE

# Perímetros con alzado individual. La calle de sus accesos está documentada por separado.
MANUALES={794730854,794730844,785627055,785627053,785627054,779915967,779915968,779915969,779915972,
  793478626,783602268,794730776,783602269,793496030,793496032,793496031,
  793541296,793541297,776500756,776500749,776500750,776500752,776500753,776500755}

def barrio(n):
    n=re.sub(r'^(BARRIO |CORREGIMIENTO |EL |LA |LOS |LAS )','',texto(n or ''))
    n=n.replace('SIETE DE ABRIL','7 DE ABRIL').replace('VEINTE DE JULIO','20 DE JULIO')
    n=re.sub(r' II$',' 2',n)
    return re.sub(r' I$',' 1',n)

def similitud(nombre):
    n=texto(nombre).replace('FARMACIAS','FARMACIA').replace('DROGUERIAS','DROGUERIA')
    n=re.sub(r'\b(FARMACIA|DROGUERIA|SUPERTIENDA|LA|DE|EL|BARRANQUILLA|DEL|LOS|LAS|SAS|N)\b|\d+',' ',n)
    return {x for x in re.findall(r'[A-Z]+',n) if len(x)>=3}

def imprimir(dato,valor):
    dato.write_bytes(gzip.compress(json.dumps(valor,ensure_ascii=False,separators=(',',':')).encode(),mtime=0))

def cruce(archivo,trabajo,capas,datos,salida):
    def leer(nombre):return json.loads((trabajo/nombre).read_bytes())
    def capa(k):return json.loads(gzip.decompress((datos/(k+'.bin')).read_bytes()))
    reg=json.loads(archivo.read_bytes())
    ubicaciones=leer('validadas.json')
    frentes=leer('frentes.json')
    plano=(capas/'barrios.geojson').read_bytes()
    g=s.transform(s.get_parts(s.from_geojson(plano)),lambda xy:(xy-[-74.8,11])*[109288,-110615])
    sectores=defaultdict(list)
    for i,q in enumerate(json.loads(plano)['features']):
        sectores[barrio(q['properties'].get('nombre'))].append(g[i])
    comercios=[(n,u,v) for n,u,v,*_ in capa('base')['sitios']+capa('comercios')]
    arbol=s.STRtree(s.points([(u*.1,v*.1) for n,u,v in comercios]))
    actividad=Counter(r['clave'] for r in reg)
    porCasa=defaultdict(list)
    frontal={}
    for f in frentes:
        porCasa[f['osm']].append(f)
        frontal[f['clave']]=f
    # Una sola dirección apta, una sola cara. Se admite una misma cara con varias puertas
    # para orientarla, pero en ese caso no se le atribuye un rótulo comercial.
    placas={}
    for id,grupo in porCasa.items():
        b=grupo[0]
        if id in MANUALES or not b['libre'] or len(set(q['lado'] for q in grupo))!=1:continue
        mejor=min(grupo,key=lambda q:q['distancia'])
        if mejor['distancia']>1.8:continue
        placas[id]=[mejor['lado'],mejor['clave'],mejor['oid'],round(mejor['avance']*10),len(grupo)]
    resumen=Counter()
    altas=[];auditoria=[]
    cubiertos=set()
    for q in reg:
        k=q['clave'];n=q['nombre'].strip()
        if not k or k not in ubicaciones:
            resumen['sin_coincidencia_vial']+=1
            continue
        x,z,oid,d=ubicaciones[k]
        punto=s.Point(x/10,z/10)
        margen=min((r.distance(punto) for r in sectores[barrio(q['barrio'])]),default=10000)
        if margen>45:
            resumen['barrio_sin_confirmar']+=1
            continue
        cerca=arbol.query(punto,predicate='dwithin',distance=40)
        palabras=similitud(n)
        if any(palabras & similitud(comercios[j][0]) and
          len(palabras & similitud(comercios[j][0]))/max(1,min(len(palabras),len(similitud(comercios[j][0]))))>=.5 for j in cerca):
            resumen['posible_duplicado']+=1
            continue
        if (k,n) in cubiertos:
            resumen['repetidos']+=1
            continue
        cubiertos.add((k,n))
        b=frontal.get(k);id=b['osm'] if b else 0
        # Censo con puerta única, sin oficina interior ni local numerado. Rótulo tipográfico
        # aproximado y fecha explícita. Biosanar se modela a partir de fotos de la esquina.
        sede=bool(id in placas and placas[id][4]==1 and margen<.01 and actividad[k]==1 and
          q['tipo']=='Minorista' and re.search(r'^(?:DROG|FARM)',texto(n)) and
          re.search(r'\d$',q['direccion']) and not re.search(r'\b(?:LOCAL|PISO|BOD|LOC|INT|OF|APTO|CASA|ISLA|EDIF|TORRE|CENTRO COMERCIAL)\b',texto(q['direccion']).replace(':',' ')) and
          b['distancia']<=1.2 and 4.3<=b['ancho']<=18 and b['altura']<=10 and
          not len(arbol.query(punto,predicate='dwithin',distance=9)))
        # Control de los candidatos sobre el original y la capa de direcciones sin agrupar.
        # 268 está entre dos casas. 661 tiene otra placa ambigua en la misma huella.
        if q['num'] in (268,661) or re.search(r'\bL[.]\s*\d|\bCA\d',texto(q['direccion'])):sede=False
        if sede:placas[id].append(q['num'])
        modo='Biosanar · foto y censo' if q['num']==64 else 'rótulo aproximado' if sede else 'punto de Catastro'
        if q['num']!=64:altas.append([q['num'],n,x,z,q['direccion'],q['tipo'],k,q['barrio'],id if sede else 0])
        auditoria.append([q['num'],n,q['direccion'],q['barrio'],q['tipo'],k,oid,x/10,z/10,d,round(margen,1),id if sede or q['num']==64 else '',modo,FUENTE+'#page='+str(q['pagina'])])
        resumen[modo]+=1
    assert sum(resumen.values())==len(reg)
    assert len(altas)==len({v[0] for v in altas})
    assert any(r[0]==64 and r[11]==793478626 for r in auditoria)
    imprimir(datos/'numeros.bin',[[id,*v] for id,v in sorted(placas.items())])
    imprimir(datos/'censo.bin',altas)
    salida.mkdir(parents=True,exist_ok=True)
    with (salida/'establecimientos.csv').open('w',encoding='utf-8-sig',newline='') as fp:
        w=csv.writer(fp,lineterminator='\n')
        w.writerow(['fila','establecimiento','dirección del censo','barrio del censo','actividad','numeración','punto 105','x m','z m','distancia a vía m','distancia al barrio m','huella para rótulo','representación','fuente'])
        for r in auditoria:w.writerow(["'"+x if isinstance(x,str) and x.startswith(('=','-','+','@')) else x for x in r])
    with gzip.open(salida/'frentes.csv.gz','wt',encoding='utf8',newline='') as fp:
        w=csv.writer(fp,lineterminator='\n')
        w.writerow(['vía OSM','calle y número','punto 105','frente anterior','frente elegido','distancia a fachada m','distancia del frente al eje m','puntos compatibles','fila del censo'])
        for id,v in sorted(placas.items()):
            b=frontal[v[1]]
            w.writerow([id,v[1],v[2],b['anterior'],v[0],b['distancia'],b['fondo'],v[4],v[5] if len(v)>5 else ''])
    informe=dict(total_censo=len(reg),estados=resumen,ubicados=len(auditoria),frentes=len(placas),
         reorientados=sum(v[0]!=frontal[v[1]]['anterior'] for v in placas.values()),
         unicos=sum(v[4]==1 for v in placas.values()),barrios_censo=len(set(q[3] for q in auditoria)))
    print(informe)
    (salida/'resumen.json').write_text(json.dumps(informe,ensure_ascii=False,indent=2)+'\n')

if __name__=='__main__':
    cruce(*map(Path,sys.argv[1:]))
