"""Cuenta los centros de los volúmenes compilados. Python 3.10+, Shapely 2 y NumPy.

Ejecutar desde la raíz del juego:
python3 source/barranquilla/catastro/informe_barrios.py dist/barranquilla/datos /tmp/informe
La primera ejecución consulta el POT y el IGAC. Los polígonos quedan en la carpeta de
salida para repetir el procesamiento. Las cifras agregadas no incluyen identificadores.
"""
import csv,gzip,hashlib,json,pathlib,struct,subprocess,sys
from urllib.parse import urlencode
import numpy as np
import shapely as s

POT='https://www.datos.gov.co/resource/qui6-qeux.geojson'
IGAC='https://mapas2.igac.gov.co/server/rest/services/TerrenosPreRec/FeatureServer/1'
QUERY=IGAC+'/query?'+urlencode(dict(where="mpcodigo='08001'",outFields='mpcodigo,mpnombre',outSR=4326,f='geojson'))

def obtener(url,archivo):
    if archivo.exists():
        b=archivo.read_bytes()
    else:
        b=subprocess.check_output(['curl','-fsS','--retry','3','--max-time','45','--compressed',url])
    d=json.loads(b)
    if not d.get('features'): raise ValueError(f'Fuente sin polígonos en {url}')
    g=s.get_parts(s.from_geojson(b))
    if len(g)!=len(d['features']) or not s.is_valid(g).all():raise ValueError(f'Contorno inválido en {url}')
    if not archivo.exists(): archivo.write_bytes(b)
    return g,[f['properties'] for f in d['features']],hashlib.sha256(b).hexdigest()

def centros(datos):
    sello=hashlib.sha256()
    def leer(nombre):
        b=(datos/(nombre+'.bin')).read_bytes()
        sello.update(nombre.encode()+b)
        return gzip.decompress(b)
    base=json.loads(leer('base'))
    directos=json.loads(leer('pisos'))
    bajos=json.loads(leer('pisos_bajos'))
    estimados305=json.loads(leer('pisos_305')) if (datos/'pisos_305.bin').exists() else {}
    if not set(estimados305).isdisjoint(set(directos)|set(bajos)):
        raise ValueError('Duplicación en pisos_305')
    perfiles=json.loads(leer('retranqueos')) if (datos/'retranqueos.bin').exists() else {}
    nuevos={i:v[0] for i,v in perfiles.items() if v[1]}
    if not set(nuevos).isdisjoint(set(directos)|set(bajos)|set(estimados305)):
        raise ValueError('Recuento duplicado en retranqueos')
    extras=json.loads(leer('pisos_extra')) if (datos/'pisos_extra.bin').exists() else {}
    if not set(extras).isdisjoint(set(directos)|set(bajos)|set(estimados305)|set(perfiles)):
        raise ValueError('Recuento duplicado en pisos_extra')
    aplicados_extra=set()
    aplicados305=set()
    aplicados=set()
    if not set(directos).isdisjoint(bajos):raise ValueError('Recuentos incompatibles')
    x,z,contornos,nombres,origen=[],[],[],[],[]
    for n in range(base['parte']):
        casas=leer('casas'+str(n))
        huellas=leer('huellas'+str(n))
        p=q=0
        while p<len(casas):
            i,j,t=struct.unpack_from('<bbH',casas,p)
            if (i,j,t)!=struct.unpack_from('<bbH',huellas,q):raise ValueError('Celdas no coincidentes')
            p+=4
            q+=4
            for _ in range(t):
                u,v=struct.unpack_from('<HH',casas,p)
                p+=11
                osm,m,_frente=struct.unpack_from('<IHH',huellas,q)
                q+=8+4*m
                x.append(i*256+u*.1)
                z.append(j*256+v*.1)
                contornos.append(m>=3)
                clave=str(osm)
                ficha=base['fichas'].get(clave,{})
                nombres.append(bool(ficha.get('nombre')))
                if clave in estimados305:
                    if clave in aplicados305 or ficha.get('pisos') or ficha.get('altura') or estimados305[clave] not in (1,2):
                        raise ValueError('Inferencia duplicada o contradictoria')
                    aplicados305.add(clave)
                if clave in nuevos:
                    if clave in aplicados or ficha.get('pisos') or ficha.get('altura') or nuevos[clave]<2:
                        raise ValueError('Secuencia de pisos duplicada o contradictoria')
                    aplicados.add(clave)
                if clave in extras:
                    if (clave in aplicados_extra or ficha.get('pisos') or ficha.get('altura')
                            or ficha.get('nombre') or type(extras[clave]) is not int or extras[clave] not in (1,2)):
                        raise ValueError('Inferencia por núcleo duplicada, reservada o contradictoria')
                    aplicados_extra.add(clave)
                origen.append(1 if (ficha.get('pisos') or ficha.get('altura')) else 2 if clave in directos
                              else 3 if clave in bajos else 7 if clave in estimados305 else 8 if clave in nuevos
                              else 10 if clave in extras else 4)
        if p!=len(casas) or q!=len(huellas):raise ValueError('Longitud incoherente en datos geográficos')
    if aplicados_extra!=set(extras):raise ValueError('Inferencia por núcleo sin edificio compilado')
    if aplicados!=set(nuevos):raise ValueError("Secuencia sin edificio compilado")
    if len(aplicados305)!=len(estimados305):raise ValueError("Inferencia sin edificio compilado")
    ids=set()
    if (datos/'complemento.bin').exists():
        auxiliares=json.loads(leer('complemento'))
        for celda,filas in auxiliares.items():
            for id,plantas,u,v,w,f,a,lado,xy in filas:
                if id in ids or u//2560*1000+v//2560!=int(celda) or plantas<1: raise ValueError('Complemento inválido')
                ids.add(id)
                x.append(u*.1)
                z.append(v*.1)
                contornos.append(len(xy)>=6)
                nombres.append(False)
                origen.append(5)
    if (datos/'torres_extra.bin').exists():
        if not ids:
            raise ValueError('Las piezas contrastadas requieren el primer suplemento')
        claves=set()
        for celda,filas in json.loads(leer('torres_extra')).items():
            for id,plantas,u,v,w,f,a,lado,xy,pieza in filas:
                clave=(id,pieza)
                if id in ids or id==40423 or clave in claves or pieza<1 or u//2560*1000+v//2560!=int(celda) or plantas<2:
                    raise ValueError('Pieza repetida, reservada o inválida')
                claves.add(clave)
                x.append(u*.1)
                z.append(v*.1)
                contornos.append(len(xy)>=6)
                nombres.append(False)
                origen.append(6)
    if (datos/'adiciones_305.bin').exists():
        if not (datos/'torres_extra.bin').exists():raise ValueError('Falta la capa de torres')
        ids.update(i for i,_ in claves)
        for celda,filas in json.loads(leer('adiciones_305')).items():
            for id,plantas,u,v,w,f,a,lado,xy in filas:
                if id in ids or u//2560*1000+v//2560!=int(celda) or plantas<1 or len(xy)<6:
                    raise ValueError('Nueva planta repetida o inválida')
                ids.add(id)
                x.append(u*.1)
                z.append(v*.1)
                contornos.append(True)
                nombres.append(False)
                origen.append(9)
    puntos=s.points(-74.8+np.array(x)/109288,11-np.array(z)/110615)
    o=np.asarray(origen)
    matriz=np.column_stack((np.ones(len(x),bool),contornos,nombres,o==1,o==2,o==3,o==4,o==5,o==6,o==7,o==8,o==9,o==10))
    return puntos,matriz,sello.hexdigest()

def informe(datos,salida):
    salida.mkdir(parents=True,exist_ok=True)
    distritos,m,hd=obtener(QUERY,salida/'distrito.geojson')
    if len(m)!=1 or m[0].get('mpcodigo')!='08001': raise ValueError('Distrito distinto de Barranquilla')
    zonas,b,hb=obtener(POT,salida/'barrios.geojson')
    if len(b)!=189:raise ValueError('Cambió la edición publicada del POT. Revisar cobertura y fechas.')
    puntos,matriz,hj=centros(datos)
    s.prepare(distritos[0])
    dentro=s.covers(distritos[0],puntos)
    if np.any(matriz[~dentro,-1]):raise ValueError('Pisos extra fuera del distrito')
    i,j=s.STRtree(zonas).query(puntos,predicate='covered_by')
    cuentas=np.bincount(i,minlength=len(puntos))
    asignacion=np.full(len(puntos),-1)
    asignacion[i]=j
    asignacion[cuentas>1]=-2
    asignacion_pot=asignacion.copy()
    asignacion[~dentro]=-3
    etiquetas=['volumenes','con_contorno','con_nombre_comercial','pisos_o_altura_osm','pisos_catastro','pisos_estimados_por_area','sin_pisos_de_estas_fuentes','contornos_adicionales_con_pisos_catastro','piezas_con_pisos_contrastados_310_305','pisos_inferidos_por_primera_planta_305','pisos_estimados_por_secuencia_305_310','contornos_adicionales_con_primera_planta_305','pisos_estimados_por_nucleo_305_310']
    def agrupar(mask):
        return dict(zip(etiquetas,map(int,matriz[mask].sum(axis=0))))
    resumen=dict(fuentes=dict(limite_distrital_igac=IGAC,consulta_distrito=QUERY,
                  pot='https://www.datos.gov.co/Vivienda-Ciudad-y-Territorio/Barrios-de-Barranquilla-seg-n-POT/qui6-qeux',
                  consulta_pot=POT,fecha_datos_pot='2021-12-30',fecha_consulta_inicial='2026-12-27',
                  sha256_distrito=hd,sha256_pot=hb,sha256_datos_binarios=hj),
                  metodo='El centro del rectángulo orientado de cada volumen en casas*.bin y los suplementos complemento.bin, torres_extra.bin y adiciones_305.bin (si están presentes) se contrasta con el límite municipal del IGAC 08001 y con cada polígono del POT de la Alcaldía. Se cuentan solo pertenencias únicas dentro del distrito. Si un centro coincide con dos o más zonas se informa por separado.',
                  explicacion_csv='La columna volumenes y las de atributos cuentan solo los centros dentro del distrito y de una única zona del POT. Las dos columnas finales sirven para contrastar con la cobertura del POT sin el filtro distrital. fila_pot es la posición en el archivo de la Alcaldía, no un código oficial de barrio.',
                  limites='La cartografía tiene fechas y escalas diferentes. El conteo es orientativo y puede diferir cerca de límites. Mide volúmenes compilados antes de sustituir modelos especiales. Excluye como añadidos independientes los hitos especiales, incluido el complejo catastral 40423 del Hampton. No prueba vivienda, dirección, operación de negocios ni exactitud de fachadas o pisos. Las cifras de pisos representan etiquetas y asociaciones de las fuentes antes de los ajustes específicos del juego. La primera planta de la capa 305 y las construcciones 310 sustentan inferencias de uno o dos pisos en huellas sin fuente previa. La categoría de secuencia cuenta solo las inferencias nuevas a partir de plantas sucesivas de 305 contrastadas con 310. La columna pisos_estimados_por_nucleo_305_310 cuenta solo las inferencias adicionales de pisos_extra.bin, basadas en la coincidencia de las plantas municipales en el interior de una huella y comprobaciones de estabilidad. Los cambios de contorno sobre pisos ya contabilizados no suman otro edificio.',
                  total=agrupar(np.ones(len(puntos),bool)),distrito=agrupar(dentro),
                  distrito_en_un_poligono_del_pot=agrupar(asignacion>=0),
                  distrito_sin_poligono_del_pot=agrupar(asignacion==-1),
                  distrito_con_varios_poligonos_pot=agrupar(asignacion==-2),
                  fuera_del_distrito=agrupar(asignacion==-3),
                  fuera_del_distrito_con_interseccion_pot=int(((cuentas>0)&~dentro).sum()))
    filas=[]
    for k,zona in enumerate(b):
        filas.append(dict(fila_pot=k+1,barrio=zona.get('nombre') or '',localidad=zona.get('localidad') or '',
                          pieza_urbana=zona.get('pieza_urba') or '',**agrupar(asignacion==k),
                          volumenes_pot_sin_filtro_distrital=int((asignacion_pot==k).sum()),
                          volumenes_pot_fuera_del_limite_igac=int(((asignacion_pot==k)&~dentro).sum())))
    resumen['poligonos_con_volumenes_sin_filtro_distrital']=sum(r['volumenes_pot_sin_filtro_distrital']>0 for r in filas)
    if any(r['volumenes']+r['volumenes_pot_fuera_del_limite_igac']!=r['volumenes_pot_sin_filtro_distrital'] for r in filas):
        raise ValueError('No coincide el desglose territorial')
    for campo in etiquetas:
        if sum(r[campo] for r in filas)+resumen['distrito_sin_poligono_del_pot'][campo]+resumen['distrito_con_varios_poligonos_pot'][campo]!=resumen['distrito'][campo]:
            raise ValueError('Se perdió o duplicó una asignación')
    for categoria in ('distrito','total','fuera_del_distrito'):
        fila=resumen[categoria]
        if fila['volumenes']!=sum(fila[k] for k in etiquetas[3:]):
            raise ValueError('Se duplicó una fuente de pisos')
    resumen['poligonos_pot']=len(filas)
    resumen['poligonos_con_nombre']=sum(bool(r['barrio']) for r in filas)
    resumen['poligonos_con_volumenes']=sum(r['volumenes']>0 for r in filas)
    resumen['barrios_con_nombre_y_volumenes']=sum(r['volumenes']>0 and bool(r['barrio']) for r in filas)
    resumen['volumenes_de_barrios_con_nombre']=sum(r['volumenes'] for r in filas if r['barrio'])
    resumen['volumenes_de_poligonos_sin_nombre']=sum(r['volumenes'] for r in filas if not r['barrio'])
    with (salida/'barrios.csv').open('w',newline='',encoding='utf-8-sig') as f:
        w=csv.DictWriter(f,lineterminator='\n',fieldnames=list(filas[0]))
        w.writeheader()
        w.writerows(sorted(filas,key=lambda z:(not z['barrio'],z['barrio'])))
    (salida/'cobertura.json').write_text(json.dumps(resumen,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps(resumen,ensure_ascii=False,indent=2))
if __name__=='__main__':
    informe(*(pathlib.Path(v) for v in sys.argv[1:]))
