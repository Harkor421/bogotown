// Proyecciones de las curvas del patinódromo y vistas de las viviendas.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaPista} from '../../../dist/barranquilla/villaPista.js'
import {villaGradas} from '../../../dist/barranquilla/villaGradas.js'
import {pistaVilla,puntoPista,exterior} from '../../../dist/barranquilla/pistaVillaTerreno.js'

const ruta=new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)
instalarTerreno(JSON.parse(gunzipSync(readFileSync(ruta))))
// Inicio de la prueba
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>({addColorStop(){},data:[]}))})})}
const [X,Z,A]=pistaVilla,base=cota(X,Z),local=(u,y,v)=>new T.Vector3(X+Math.cos(A)*u+Math.sin(A)*v,base+y,Z-Math.sin(A)*u+Math.cos(A)*v)
// Cada poste conserva su base fuera de la pista.
const postes=villaPista[0].solidos.slice(-4)
for(const [j,[u,v,a]] of [[-40.74,-18.77,.468],[32.45,-21.56,-.461]].entries()){
 for(const s of [-1,1]){
  const x=u+s*1.131*Math.cos(a),z=v-s*1.131*Math.sin(a)
  assert.ok(Math.hypot(Math.abs(x)-30,z)>exterior+1.5)
  const [U,V]=puntoPista(x,z),p=postes[2*j+(s+1)/2]
  for(let k=0;k<8;k+=2)assert.ok(Math.hypot(U-p[k],V-p[k+1])<.38)
 }
}
// Puntos de control en metros y observaciones en la foto de 640 por 480.
// La coordenada vertical se mide desde el nivel del óvalo.
const marcas=[[-40.74,20.46,-18.77,330,64],
 [-40.74,2.751,-18.77,330,248],
 [-13.516,12.093,-34.004,568,187],
 [-21.214,8.787,-35.701,517,201],
 [-37.907,12.016,-24.813,408,179],
 [-34.63,11.678,-24.053,439,181],
 [-42.297,11.626,-28.239,366,185],
 [-68.529,19.74,-41.826,215,166],
 [-61.314,18.899,-40.277,246,176],
 [-69.365,23.34,-42.78,203,136]]
const observar={reflectores:[0,1,2,3,4,5,6,7,8,9],postigos:[4,5,6],antepechos:[7,8,9]}
const centros={reflectores:3,postigos:2,antepechos:3}
for(const detalle of [false,true]){
 const grupo=new T.Group()
 let n=0
 for(const q of [...villaPista,...villaGradas]){
  const d=tallerUrbano(-14,-5,detalle)
  q.dibujar(d)
  const m=d.terminar()
  if(villaPista.includes(q))for(const o of m.children)if(o.isInstancedMesh)n+=o.count
  m.name=q.id
  grupo.add(m)
 }
 assert.ok(n<(detalle?4700:1800))
 console.log(detalle?'Cerca':'Medio',n,'instancias en el óvalo y tres vecinos')
 grupo.updateMatrixWorld(true)
 // Control desde el balcón del lado opuesto, sin usar el poste como
 // punto de ajuste. Las coordenadas de las torres sirven de referencia.
 const balcon=new T.PerspectiveCamera(360/Math.PI*Math.atan(375/444.77),4/3,.01,190)
 balcon.position.copy(local(68.417,20.601,92.57))
 balcon.lookAt(balcon.position.clone().add(new T.Vector3(
  Math.sin(.3645-A),-Math.tan(.11236),-Math.cos(.3645-A))))
 balcon.updateMatrixWorld()
 const foco=local(32.45,20.463,-21.56)
 const pos=foco.clone().project(balcon)
 assert.ok(Math.abs((1+pos.x)*500-135)<13&&Math.abs((1-pos.y)*375-316)<12)
 const eje=foco.clone().sub(balcon.position),alcance=eje.length()
 const objetivo=new T.Raycaster(balcon.position,eje.normalize(),.01,156).intersectObject(grupo,true)[0]
 assert.ok(objetivo&&Math.abs(objetivo.distance-alcance)<.57)
 assert.equal(objetivo.object.parent.name,'villa-cujavante')
 for(const q of [...villaPista,...villaGradas])for(const v of q.perspectivas||[]){
  const ojo=new T.Vector3(v.ojo[0],base+v.ojo[1],v.ojo[2])
  const dir=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
  const hit=r=>new T.Raycaster(ojo,r,.01,163).intersectObject(grupo,true)[0]
  const centro=hit(dir)

  assert.ok(centro&&centro.distance>2,'Cámara tapada en '+v.vista)
  if(!observar[v.vista]){
   assert.equal(centro.object.parent.name,q.id)
   continue
  }
  assert.equal(centro.object.parent.name,villaPista[centros[v.vista]].id)
  const camara=(a,campo)=>{
   const cam=new T.PerspectiveCamera(campo,a,.01,180)
   cam.position.copy(ojo)
   cam.lookAt(ojo.clone().add(dir))
   cam.updateMatrixWorld()
   return cam
  }
  const foto=camara(4/3,v.campo)
  let suma=0
  for(const j of observar[v.vista]){
   const [x,y,z,u,w]=marcas[j],p=local(x,y,z)
   const vector=p.clone().sub(ojo),distancia=vector.length(),r=hit(vector.normalize())
   const pieza=j<2?0:j<4?1:j<7?2:3
   assert.ok(r&&Math.abs(r.distance-distancia)<.57,v.vista+' · tapado '+j)
   assert.equal(r.object.parent.name,villaPista[pieza].id)
   const b=p.clone().project(foto)
   suma+=((b.x+1)*320-u)**2+((1-b.y)*240-w)**2
   for(const a of [390/844,16/9]){
    const campo=Math.max(v.campo+12*Math.max(0,1-a),Math.min(105,360/Math.PI*Math.atan(v.encuadre/a)))
    const t=p.clone().project(camara(a,campo))
    assert.ok(Math.max(Math.abs(t.x),Math.abs(t.y))<.985&&t.z<1,v.vista+' · encuadre '+j)
   }
  }
  if(v.vista==='reflectores'){
   const rms=Math.sqrt(suma/marcas.length)
   console.log(marcas.length,'marcas',rms.toFixed(2),'px RMS')
   assert.ok(rms<27)
  }
 }
}
