// Consultar los lotes activos sin escribir en el juego.
import {join,resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {readFileSync,readdirSync,writeFileSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
const dir=resolve(process.argv[2]),cat=resolve(process.argv[3]),f=process.argv[4]||'objetivos.json.gz'
const {cargar,lotes}=await import(pathToFileURL(join(dir,'../geografia.js')))
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(dir).filter(f=>f.endsWith('.bin')).map(f=>
 [f.slice(0,-4),readFileSync(join(dir,f)).toString('base64')]))
const altas=JSON.parse(gunzipSync(readFileSync(join(dir,'adiciones_305.bin'))))
const adicionales=new Set(Object.values(altas).flat().map(a=>a[0]))
const red=await cargar(()=>{});delete globalThis.BAQ_DATOS
const previos=new Set(gunzipSync(readFileSync(join(cat,'auditoria_materiales_305.csv.gz'))).toString().trim().split('\n').slice(1).map(l=>+l.split(',')[0]))
const lista=[],contadores={}
for(const m of red.manzanas.values())for(const b of lotes(m)){
 const origen=b.osm?'osm':'catastro',oid=b.osm||b.catastro
 const nuevo=origen==='catastro'&&adicionales.has(oid),control=origen==='osm'&&b.materiales?.[1]&&!previos.has(oid)
 if(!nuevo&&!control&&!(origen==='osm'&&previos.has(oid)))continue
 const rol=nuevo?'alta':control?'control':'previa'
 let estado=rol
 if(b.especial||b.perfil||b.oficina)estado='modelo'
 else if(b.ficha?.colorTecho||b.ficha?.techo||b.ficha?.materialTecho)estado='techo_osm'
 else if(!b.pisos)estado='sin_piso'
 contadores[estado]=(contadores[estado]||0)+1
 if(estado!==rol)continue
 lista.push([rol,oid,b.pisos])
}
console.log(contadores,adicionales.size,previos.size)
writeFileSync(f,gzipSync(JSON.stringify(lista.sort((a,b)=>a[1]-b[1]))))
