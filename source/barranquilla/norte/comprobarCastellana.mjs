import{gunzipSync}from'node:zlib'
import{readFileSync}from'node:fs'
import assert from'node:assert/strict'
import {castellana} from '../../../dist/barranquilla/castellana.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {instalarTerreno} from '../../../dist/barranquilla/terreno.js'
import {ocupa} from '../../../dist/barranquilla/huellas.js'
const datos=f=>JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/'+f+'.bin',import.meta.url))))
instalarTerreno(datos('terreno'))
globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},fillText(){}})})}
const parques=datos('sectores').parques.filter(([id])=>[405245832,405245833,1155645882,1301851298].includes(id))
assert.equal(parques.length,4)
const rutas=parques.flatMap(q=>q[6]).map(p=>p.map(v=>v/10))
const poligonos=parques.map(q=>q[2].map(v=>v/10))
function distancia(x,z){
 let minimo=Infinity
 for(const p of rutas)for(let i=2;i<p.length;i+=2){
  const a=p[i-2],b=p[i-1],u=p[i]-a,v=p[i+1]-b
  const t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v)))
  minimo=Math.min(minimo,Math.hypot(x-a-t*u,z-b-t*v))
 }
 return minimo
}
const A=Math.atan2(.833,.553),C=Math.cos(A),S=Math.sin(A)
function loc(x,z){return [((x+2999.25)*C-(z+1606.3)*S).toFixed(2),((x+2999.25)*S+(z+1606.3)*C).toFixed(2)]}
for(const vista of castellana){
 assert.ok(distancia(vista.x,vista.z)<.1)
 const ver=(t,x,z,dMin=1.5)=>{
  const r=distancia(x,z)
  assert.ok(r>=dMin&&poligonos.some(p=>ocupa(p,x,z,.01)),[t,...loc(x,z),r.toFixed(2)].join(' '))
 }
 vista.dibujar({
  detalle:true,
  arbol(x,z){ver('Árbol',x,z,1.89)},
  banca(x,z){ver('Banco',x,z,1.98)},
  tronco(x,y,z,r,s,h){if(h>1.61)ver('Poste',x,z,1.48)},
  caja(x,y,z,w,h,k,a){
   if(w<.22||k<.12||y>3.2)return
   for(const i of [-.47,0,.47])for(const j of [-.47,.47]){
    const X=x+i*w*Math.cos(a)+j*k*Math.sin(a),Z=z-i*w*Math.sin(a)+j*k*Math.cos(a)
    ver('Mueble o losa',X,Z,y<.08?.32:1.09)
   }
  },
  viga(){},esfera(x,y,z){if(y<1)ver('Planta',x,z,1.48)}
 })
 for(const detalle of [true,false]){
  let instancias=0,arboles=0
  for(let i=-12;i<=-9;i++)for(let j=-10;j<=-8;j++){
   const d=tallerUrbano(i,j,detalle)
   vista.dibujar(d)
   const g=d.terminar()
   arboles+=g.userData.vegetacion.length
   if(g.children.length||g.userData.vegetacion.length){
    const r=vista.radio
    assert.ok(i*256<vista.x+r&&j*256<vista.z+r&&(i+1)*256>vista.x-r&&(j+1)*256>vista.z-r)
   }
   for(const m of g.children)if(m.isInstancedMesh){
    assert.ok(m.instanceMatrix.array.every(Number.isFinite))
    assert.ok(m.instanceColor.array.every(Number.isFinite))
    instancias+=m.count
   }
  }
  assert.ok(instancias>(detalle?1200:230)&&instancias<(detalle?2600:850))
  if(detalle)assert.ok(arboles>50)
  console.log(vista.id,{detalle,instancias,arboles})
 }
}
