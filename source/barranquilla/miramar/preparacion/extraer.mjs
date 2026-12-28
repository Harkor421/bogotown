import {readFileSync,readdirSync} from 'node:fs'
import {join,resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
const dir=resolve(process.argv[2])
const modulo = name=>import(pathToFileURL(join(dir,'../'+name+'.js')))
const {cargar,lotes}=await modulo('geografia')
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(dir).filter(f=>f.endsWith('.bin')).map(f=>[f.slice(0,-4),readFileSync(join(dir,f)).toString('base64')]))
const red=await cargar(()=>{})
delete globalThis.BAQ_DATOS
import {writeFileSync} from 'node:fs'
const {instalarTerreno,cota}=await modulo('terreno')
const {puntoCalle}=await modulo('callejero')
const {gunzipSync}=await import('node:zlib')
instalarTerreno(JSON.parse(gunzipSync(readFileSync(join(dir,'terreno.bin')))))
const puntos=['15047_1064','41840_275','14053_94','34059_79','13990_59','68904_87'].map(k=>{
 const {x,z,a,s}=puntoCalle(red,k)
 return {k,x,z,a,dx:s.dx,dz:s.dz,via:s.nombre,y:cota(x,z)}
})
console.log(puntos.map(({k,x,z,via})=>[k,Math.round(x),Math.round(z),via]))
const bloques=[]
for(const m of red.manzanas.values()){
 if(!(m.i*256>-6500&&m.i*256< -1600&&m.j*256>-3200&&m.j*256<1800))continue
 for(const b of lotes(m)){
  const {osm,catastro,pieza,especial,x,z,h,pisos,ficha,tipo,retranqueos,frente,w,d}=b
  bloques.push({osm,catastro,pieza,especial,x,z,h,pisos,ficha,tipo,retranqueos,frente,w,d,y:cota(x,z),huella:Array.from(b.huella,v=>Math.round(v*10)/10)})
 }
}
const vias=red.segmentos.filter(q=>q.a.x< -1600&&q.a.x> -6500&&q.a.z>-3200&&q.a.z<1800).map(q=>[q.id,q.a.x,q.a.z,q.b.x,q.b.z,q.an,q.clase])
writeFileSync('activos.json',JSON.stringify({puntos,bloques,vias}))
console.log('huellas',bloques.length)
