import {readFileSync,createWriteStream} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {instalarTerreno,cota,rasante} from '../../../dist/barranquilla/terreno.js'
import {cargar} from '../../../dist/barranquilla/geografia.js'
import {readdirSync} from 'node:fs'
import {avanzar,estacion,puntoCalle} from '../../../dist/barranquilla/callejero.js'
const dir=new URL('../../../dist/barranquilla/datos/',import.meta.url)
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(dir).filter(s=>s.endsWith('.bin')).map(f=>[f.slice(0,-4),readFileSync(new URL(f,dir)).toString('base64')]))
instalarTerreno(JSON.parse(gunzipSync(readFileSync(new URL('terreno.bin',dir)))))
const red=await cargar(()=>{})
let lista=[]
const flujo=process.argv[3]&&createWriteStream(process.argv[3])
flujo?.write('código,vía,sector,altitud estimada (m),pendiente en sentido OSM a 18 m (%),consulta del juego\n')
for(const linea of readFileSync(process.argv[2],'utf8').trim().split('\n').slice(1)){
 const cols=linea.split(','),id=cols[0],q=puntoCalle(red,id)
 if(!q||!q.s)throw Error(id)
 const y=cota(q.x,q.z),pendiente=100*rasante(q.x,q.z,q.a,9)
 flujo?.write([id,'"'+String(q.s.nombre||'').replaceAll('"','""')+'"',cols.at(-5),y.toFixed(1),pendiente.toFixed(1),cols.at(-1).trim()+'&relieve=1'].join(',')+'\n')
 if(cols.at(-5)!=='MIRAMAR'||!q.s.nombre)continue
 for(const dir of [1,-1]){
  const ini=estacion(q.s,q.l,dir),fin=avanzar(ini,115),dy=cota(fin.x,fin.z)-y
  if(Math.hypot(ini.x-fin.x,ini.z-fin.z)<110||fin.s.nombre!==ini.s.nombre)continue
  lista.push({id,via:q.s.nombre,dir,dy:Math.round(dy*10)/10,y:y.toFixed(1),p:pendiente.toFixed(1),x:+q.x.toFixed(2),z:+q.z.toFixed(2),a:+ini.a.toFixed(5)})
 }
}
flujo?.end()
const vistos=new Set
for(const q of lista.sort((a,b)=>b.dy-a.dy)){
 const k=q.via+' '+Math.sign(q.dy)
 if(vistos.has(k)||Math.abs(q.dy)<5)continue
 console.log(JSON.stringify(q))
 vistos.add(k)
}
