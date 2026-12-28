import fs from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
const raiz=process.argv[2]
const cargar=nombre=>import(pathToFileURL(resolve(raiz,nombre+'.js')).href)
const {cota,instalarTerreno}=await cargar('terreno')
const {redVial}=await cargar('geografia')
const {puntoCalle}=await cargar('callejero')
const leer=nombre=>JSON.parse(gunzipSync(fs.readFileSync(resolve(raiz,'datos',nombre+'.bin'))))
const base=leer('base'),r=redVial(base,Array.from({length:base.n},(_,i)=>leer('vias'+i)).flat())
instalarTerreno(leer('terreno'))
const tabla=JSON.parse(fs.readFileSync('control.json'))
for(const q of tabla){
 let {x,z}=q,c=r.cerca(x,z,1,180)
 q.motor=cota(x,z)
 q.residuo=q.motor-q.observado
 q.via=c?.s?.nombre
 q.distancia=c?.d
 console.log(q.id,x.toFixed(1),z.toFixed(1),q.observado,q.motor.toFixed(2),q.residuo.toFixed(2),q.via,q.distancia?.toFixed(1))
}
fs.writeFileSync('resultados.json',JSON.stringify(tabla))
const tramos=[]
for(const id of [15047,15048,15049,15050,41840,41841,83417]){
 const s=r.segmentos[id]
 if(s.nombre!=='Transversal 44')continue
 for(let t=0;t<s.l;t+=5){
 const x=s.a.x+s.dx*t,z=s.a.z+s.dz*t
 tramos.push([id,t,x,z,cota(x,z)])
 }
 const {x,z}=s.b
 tramos.push([id,s.l,x,z,cota(x,z)])
}
for(const id of ['15047_1064','41840_275']){
 const {s,l,x,z}=puntoCalle(r,id)
 tramos.push([s.id,l,x,z,cota(x,z)])
}
fs.writeFileSync('tramos.json',JSON.stringify(tramos))
