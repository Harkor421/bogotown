// Desde la raíz del juego, node source/barranquilla/calzadas/pruebaHistoricos.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import * as T from '../../../dist/three.module.min.js'
import {archivo,cargar,lotes,celdas} from '../../../dist/barranquilla/geografia.js'
import {ocupaEdificio} from '../../../dist/barranquilla/retranqueos.js'
import {cota,instalarTerreno,superficie} from '../../../dist/barranquilla/terreno.js'
import {seleccionarCalzada,huecos,visitasPavimento,relieve,cotaHueco} from '../../../dist/barranquilla/pavimento.js'
import {postura} from '../../../dist/barranquilla/suspension.js'
import {mover} from '../../../dist/barranquilla/dinamica.js'

const dir=process.argv[2]||fileURLToPath(new URL('../../../dist/barranquilla/',import.meta.url))
globalThis.fetch=async f=>new Response(readFileSync(resolve(dir,f)))
const red=await cargar(()=>{})
instalarTerreno(await archivo('terreno'))
const {sin,cos,hypot,min,max,floor,abs}=Math
for(const [id,nombre,tramos] of [
 ['hueco-96','Calle 96',[82935,14972,14973]],['hueco-50','Carrera 50',[46342]]
]){
 const b=huecos.find(t=>t.id===id)
 assert.equal(cotaHueco(b.x,b.z),0)
 assert.equal(seleccionarCalzada(id),true)
 assert.equal(seleccionarCalzada(id),false)
 assert.ok(cotaHueco(b.x,b.z)<-.06)
 for(const otro of huecos)if(otro.historico&&otro!==b)assert.equal(cotaHueco(otro.x,otro.z),0)
 assert.ok(b?.historico&&b.posterior.fecha>b.fecha&&b.posterior.fuente.startsWith('https://'))
 const visita=visitasPavimento.find(t=>t.id===id),q=visita.conduciendo
 const dx=sin(q.a),dz=-cos(q.a),v=tramos.map(k=>red.segmentos[k]),solares=[]
 for(const s of v){
  assert.equal(s.nombre,nombre)
  assert.ok((s.flags&1)&&s.dx*dx+s.dz*dz>.995)
 }
 const margen=(x,z)=>max(...v.map(s=>{
  const u=x-s.a.x,w=z-s.a.z,l=max(0,min(s.l,u*s.dx+w*s.dz))
  return s.an/2-hypot(u-l*s.dx,w-l*s.dz)
 }))
 celdas(b.x,b.z,180,k=>{
  for(const e of lotes(red.manzanas.get(k)))if(hypot(e.x-b.x,e.z-b.z)<max(e.w,e.d)+48)solares.push(e)
 })
 const bloqueo=(x,z,r)=>red.agua(x,z)||solares.some(e=>{
  if(e.huella)return ocupaEdificio(e,x,z,r,0)
  const u=x-e.x,w=z-e.z,c=cos(e.a),s=sin(e.a)
  return abs(u*c-w*s)<e.w*.5+r&&abs(u*s+w*c)<e.d*.5+r
 })
 assert.ok(!bloqueo(visita.x,visita.z,.33))
 // Toda la depresión incluso en su borde debe pertenecer a la vía elegida.
 const i=floor(b.x/256),j=floor(b.z/256)
 const geo=superficie(T,null,relieve(T,null,i,j),i,j)
 const p=geo.attributes.position
 let n=0,profundidad=0,holgura=Infinity
 for(let k=0;k<p.count;k++){
  const x=i*256+128+p.getX(k),z=j*256+128+p.getZ(k),y=p.getY(k)
  const h=cotaHueco(x,z)
  assert.ok(abs(y-cota(x,z)-h)<.0004)
  if(h<0){n++;profundidad=min(profundidad,h);holgura=min(holgura,margen(x,z))}
 }
 assert.ok(n>400&&profundidad<-.07&&holgura>0,id+' margen '+holgura)
 const p1={...q,v:0,tipo:'auto',y:0,giro:0,salto:0,cabeceo:0,inclinacion:0}
 const ruedas=[0,0,0,0]
 let chasis=0,distancia=0,libre=Infinity
 for(let t=0;t<400&&distancia<24;t++){
  mover(p1,.01,{KeyW:1},{bloqueo},{choque:()=>false},()=>assert.fail('Colisión'))
  const e=postura(p1)
  chasis=min(chasis,e.y)
  e.ruedas.forEach((h,k)=>ruedas[k]=min(ruedas[k],h))
  libre=min(libre,margen(p1.x,p1.z)-.98)
  distancia=hypot(p1.x-q.x,p1.z-q.z)
 }
 assert.ok(distancia>=24&&libre>0&&chasis<-.003)
 const lado=b.lado===1?0:1
 // La delantera y la trasera del mismo lado entran. Las opuestas no.
 for(let k=0;k<4;k++)assert.ok(k%2===lado?ruedas[k]<-.03:ruedas[k]===0)
 assert.equal(postura(p1).y,0)
 console.log(id,{n,profundidad,holgura,ruedas,chasis,libre})
 geo.dispose()
}
