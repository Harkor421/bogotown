"""Conserva identidad OSM, contorno y evidencia; no genera fachadas supuestas.
Uso: python3 catalogar.py recorte.ndjson carpeta_nueva
La fuente histórica ya perdió etiquetas y nodos: regenerar con extraer.mjs para recuperarlos.
"""
import hashlib,json,math,pathlib,re,sqlite3,sys

def altura_metros(valor):
    if valor is None:return None
    s=str(valor).strip().lower()
    m=re.fullmatch(r'(\d+(?:\.\d+)?)\s*(m|metres|meters|ft|feet|\')?',s)
    if not m:return None
    n=float(m[1])*(.3048 if m[2] in ('ft','feet',"'") else 1)
    return n if 0<n<1500 else None

def catalogar(entrada,salida):
    salida.mkdir(parents=True,exist_ok=False)
    db=sqlite3.connect(salida/'catalogo.sqlite')
    db.executescript('''
    CREATE TABLE elementos(id TEXT PRIMARY KEY,tipo TEXT NOT NULL,nombre TEXT,
      etiquetas_json TEXT NOT NULL,contorno_dm_json TEXT NOT NULL,
      altura_m REAL,niveles TEXT,altura_fuente TEXT,poligono_cerrado INTEGER NOT NULL,
      es_edificio INTEGER NOT NULL,es_negocio INTEGER NOT NULL,
      estado TEXT NOT NULL DEFAULT 'pendiente_referencias');
    CREATE TABLE referencias(id INTEGER PRIMARY KEY,elemento_id TEXT REFERENCES elementos(id),
      url TEXT NOT NULL,fecha_captura TEXT,licencia TEXT,atribucion TEXT,
      uso TEXT NOT NULL,observaciones TEXT);
    CREATE TABLE metadatos(clave TEXT PRIMARY KEY,valor TEXT NOT NULL);
    CREATE INDEX por_nombre ON elementos(nombre);
    CREATE INDEX edificios ON elementos(es_edificio);
    CREATE INDEX negocios ON elementos(es_negocio);
    ''')
    cuenta={'elementos':0,'edificios':0,'negocios':0,'altura_etiquetada':0,'edificios_con_contorno_abierto':0}
    digest=hashlib.sha256();muestras=[]
    with entrada.open('rb') as archivo:
        for linea in archivo:
            digest.update(linea)
            id,t,p=json.loads(linea)
            if not isinstance(id,int):continue
            edificio=bool(t.get('building') and t['building'] not in ('no','roof','ruins')) or bool(t.get('building:part') and t['building:part']!='no')
            negocio=any(t.get(k) for k in ('shop','office','craft')) or t.get('amenity') in ('restaurant','fast_food','cafe','bar','pub','bank','pharmacy','fuel','marketplace')
            if not (edificio or negocio):continue
            if not isinstance(p,list) or len(p)<2 or len(p)%2 or not all(isinstance(v,(int,float)) and math.isfinite(v) for v in p):
                raise ValueError(f'Geometría inválida: {id}')
            clave=('node/' if id<0 else 'way/')+str(abs(id))
            cerrado=id>0 and len(p)>=8 and p[:2]==p[-2:]
            altura=altura_metros(t.get('height'))
            db.execute('INSERT INTO elementos VALUES(?,?,?,?,?,?,?,?,?,?,?,?)',
                (clave,'nodo' if id<0 else 'via',t.get('name'),json.dumps(t,ensure_ascii=False),json.dumps(p),altura,t.get('building:levels'),'etiqueta_osm_no_verificada' if altura else 'desconocida',int(cerrado),int(edificio),int(negocio),'pendiente_referencias'))
            cuenta['elementos']+=1;cuenta['edificios']+=int(edificio);cuenta['negocios']+=int(negocio)
            cuenta['altura_etiquetada']+=int(altura is not None)
            cuenta['edificios_con_contorno_abierto']+=int(edificio and not cerrado)
            if 'mcdon' in (t.get('name','')+' '+t.get('brand','')).lower():
                # Es una muestra de cartografía, no una certificación de fachada o vigencia.
                coords=[[-74.8+p[i]/1092880,11-p[i+1]/1106150] for i in range(0,len(p),2)]
                geometria={'type':'Polygon','coordinates':[coords]} if cerrado else {'type':'Point','coordinates':coords[0]} if id<0 else {'type':'LineString','coordinates':coords}
                muestras.append({'type':'Feature','id':clave,'properties':{'nombre':t.get('name'),'fuente':'https://www.openstreetmap.org/'+clave,'estado':'pendiente_referencias','altura_etiquetada_m':altura},'geometry':geometria})
    metadatos={'sha256_entrada':digest.hexdigest(),'fuente':'Extracto local OSM / Geofabrik','licencia':'ODbL-1.0','atribucion':'© OpenStreetMap contributors','proyeccion':'x_dm=(lon+74.8)*1092880; z_dm=(11-lat)*1106150','limitaciones':'El recorte puede incluir municipios vecinos. El extractor histórico omite negocios en nodos y etiquetas. Las vías que cruzan el borde pueden tener nodos omitidos; un contorno cerrado no garantiza completitud. No hay fotos ni fachadas verificadas. Alturas etiquetadas no equivalen a mediciones verificadas. No se enlazan comercios con edificios por mera proximidad.','conteos':cuenta}
    db.executemany('INSERT INTO metadatos VALUES(?,?)',[(k,json.dumps(v,ensure_ascii=False)) for k,v in metadatos.items()])
    db.commit()
    assert db.execute('PRAGMA integrity_check').fetchone()[0]=='ok'
    assert db.execute('SELECT count(*) FROM elementos').fetchone()[0]==cuenta['elementos']
    db.close()
    (salida/'resumen.json').write_text(json.dumps(metadatos,ensure_ascii=False,indent=2)+'\n')
    (salida/'mcdonalds.geojson').write_text(json.dumps({'type':'FeatureCollection','features':muestras},ensure_ascii=False,indent=2)+'\n')
    print(json.dumps(cuenta,ensure_ascii=False))

if __name__=='__main__':
    if len(sys.argv)!=3:raise SystemExit(__doc__)
    catalogar(pathlib.Path(sys.argv[1]),pathlib.Path(sys.argv[2]))
