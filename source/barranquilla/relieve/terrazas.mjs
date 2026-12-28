// Un plano por vaso o grupo conectado. Los 2 m discretizan el borde, no la
// resolución de las observaciones. Mantener los nodos que sostienen calzadas.
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
import {cota,instalarTerreno} from '../../../dist/barranquilla/terreno.js'
const f=new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)
const datos=JSON.parse(gunzipSync(readFileSync(f)))
delete datos.terrazas
instalarTerreno(datos)
const planos=JSON.parse(readFileSync(process.argv[2]))
const clave=(x,z)=>x*100000+z
const conjuntos=new Map(),juntos=new Map()
for(const [id,x,z,p] of planos){
 const ids=new Set([id])
 for(const [u,v,,d] of p)if(!d){
  const otro=juntos.get(clave(u,v))
  if(otro)for(const q of conjuntos.get(otro))ids.add(q)
  juntos.set(clave(u,v),id)
 }
 for(const q of ids)conjuntos.set(q,ids)
}
const cambios=new Map(),listos=new Set(),omitir=new Set()
for(const ids of new Set(conjuntos.values())){
 const grupo=planos.filter(([id])=>ids.has(id)),nodos=new Map()
 for(const [id,x,z,p] of grupo)for(const q of p){
  const k=clave(q[0],q[1])
  if(!nodos.has(k)||q[3]<nodos.get(k)[3])nodos.set(k,q)
 }
 const suelo=[...nodos.values()].filter(q=>!q[3])
 const cotas=suelo.map(([x,z])=>cota(x,z))
 const lo=Math.min(...cotas),hi=Math.max(...cotas)
 if(suelo.some(q=>q[2])||hi-lo>4.8){
  for(const q of ids)omitir.add(q)
  continue
 }
 const nivel=Math.round(500*(hi+lo))
 for(const id of ids)listos.add(id)
 for(const [k,[x,z,via,d]] of nodos){
  if(via)continue
  const w=1-d/6000,a=cota(x,z)*1000
  const delta=Math.min(2350,Math.max(-2350,nivel-a))
  const valor=d?Math.round(a+w*w*(3-2*w)*delta):nivel
  if(!cambios.has(k)||cambios.get(k)[3]>d)cambios.set(k,[x,z,valor,d])
 }
}
// Interpolar la franja de transición con condiciones de borde fijas. El peso
// del terreno de referencia reduce la alteración de las zonas más alejadas.
const vecinos=[[2,0],[0,2],[-2,0],[0,-2]]
const banda=[]
for(const q of cambios.values()){
 const [x,z,,d]=q
 if(!d)continue
 const contorno=vecinos.map(([u,v])=>cambios.get(clave(x+u,z+v))||[0,0,1000*cota(x+u,z+v)])
 banda.push([q,contorno,1000*cota(x,z)])
}
for(let i=0;i<16;i++){
 for(const [q,v,h] of banda){
  q[2]=Math.round((v[0][2]+v[1][2]+v[2][2]+v[3][2]+.23*h)/4.23)
 }
}
datos.terrazas=[...cambios.values()].map(([x,z,v])=>[x,z,v])
instalarTerreno(datos)
const registro=[]
for(const [id,x,z,p] of planos){
 const y=p.filter(q=>!q[3]).map(([u,v])=>cota(u,v))
 const rango=Math.max(...y)-Math.min(...y)
 if(listos.has(id))assert.ok(rango<.0001,id+' '+rango)
 registro.push([id,listos.has(id),+cota(x,z).toFixed(3),+rango.toFixed(3)])
}
for(const id of [967883204,975501696])assert.ok(listos.has(id))
const cuenta={total:planos.length,planos:listos.size,sinNivelar:omitir.size,nodos:cambios.size}
console.log(cuenta,registro.filter(q=>[967883204,975501696].includes(q[0])))
writeFileSync(new URL('./piscinas.json',import.meta.url),JSON.stringify({...cuenta,columnas:['osm','nivelada','centro_m','rango_malla_m'],registro}))
writeFileSync(f,gzipSync(JSON.stringify(datos),{level:9}))
