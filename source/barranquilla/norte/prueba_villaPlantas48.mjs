// Carrera 48 entre calles 99 y 100. Comprobación de geometría, sin fotos.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {ocupa} from '../../../dist/barranquilla/huellas.js'
import {villaPlantas48} from '../../../dist/barranquilla/villaPlantas48.js'

const url=new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)
instalarTerreno(JSON.parse(gunzipSync(readFileSync(url))))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>{})})})}

// Plantas 674278662 y 751570671 de la distribución.
const plantas=[[-3567.6,-896.2,-3565.1,-902,-3557.9,-898.9,-3561.3,-891.1,-3551.9,-887.1,-3544,-905.3,-3553.4,-909.3,-3555.2,-905,-3562.4,-908.1,-3559.1,-915.9,-3567.8,-919.6,-3576.3,-899.9],
 [-3536.1,-876,-3533.3,-881.6,-3529.9,-880,-3532.7,-874.4,-3522.2,-869.2,-3515.5,-882.6,-3519.4,-884.5,-3516.4,-890.4,-3533.8,-898.9,-3537.8,-890.7,-3541.2,-892.4,-3546.8,-881.3]]
const m=new T.Matrix4(),v=new T.Vector3(),previos=[0,0]
assert.equal(villaPlantas48.length,2)
for(const detalle of [false,true]){
 const grupo=[]
 for(const [j,q] of villaPlantas48.entries()){
  const [[x,z]]=q.ocultar,p=plantas[j],h=cota(x,z)+q.alturaJuego
  assert.equal(q.ocultar.length,1)
  assert.ok(ocupa(p,x,z,0))
  assert.equal(q.pisosJuego,6+j)
  assert.ok(Math.abs(q.alturaJuego-(6+j)*3.12)<.01)
  for(const f of plantas)assert.ok(!ocupa(f,q.x,q.z,.71))
  let n=0,alto=-Infinity
  const mallas=[]
  for(const i of [-15,-14]){
   const d=tallerUrbano(i,-4,detalle)
   q.dibujar(d)
   for(const o of d.terminar().children.filter(o=>o.isInstancedMesh)){
    assert.ok(o.instanceMatrix.array.every(Number.isFinite))
    assert.ok(o.instanceColor.array.every(Number.isFinite))
    o.userData.modelo=j
    n+=o.count
    grupo.push(o)
    mallas.push(o)
    for(let k=0;k<o.count;k++){
     o.getMatrixAt(k,m)
     for(const a of [-.5,.5])for(const b of [-.5,.5]){
      v.set(a,.5,b).applyMatrix4(m)
      alto=Math.max(alto,v.y)
      assert.ok(!ocupa(plantas[1-j],v.x,v.z,.05))
      if(v.y>h-.1)assert.ok(ocupa(p,v.x,v.z,.257))
     }
    }
   }
  }
  assert.ok(alto-h>.1&&alto-h<.3)
  assert.ok(n>previos[j]&&n<750)
  previos[j]=n
  // Comprobar ambos lados de cada arista a media distancia entre vértices.
  // A 75 cm hacia fuera no debe aparecer una losa llenando el entrante.
  for(let k=0;k<p.length;k+=2){
   const a=p[k],b=p[k+1],dx=p[(k+2)%p.length]-a,dz=p[(k+3)%p.length]-b,l=Math.hypot(dx,dz)
   for(const s of [-.75,.75]){
    const X=a+dx*.5-s*dz/l,Z=b+dz*.5+s*dx/l
    const r=new T.Raycaster(new T.Vector3(X,h+1,Z),new T.Vector3(0,-1,0),.01,1.5)
    assert.equal(r.intersectObjects(mallas,false).length>0,ocupa(p,X,Z,0))
   }
  }
  console.log(q.id,detalle?'cerca':'medio',n,'instancias')
 }
 for(const [j,q] of villaPlantas48.entries()){
  const visita=q.perspectivas[0]
  for(const elevada of [false,true]){
   const [x,h,z]=elevada?visita.ojo:[q.x,1.65,q.z]
   const a=elevada?visita.rumbo:q.a,t=elevada?visita.inclinacion:q.elevacion
   const ojo=new T.Vector3(x,h+(elevada?cota(...visita.origen):cota(x,z)),z)
   const dir=new T.Vector3(Math.sin(a),-Math.tan(t),-Math.cos(a)).normalize()
   const r=new T.Raycaster(ojo,dir,.1,95).intersectObjects(grupo,false)[0]
   assert.equal(r?.object.userData.modelo,j)
   assert.ok(r.distance>15&&r.distance<51)
   if(!elevada)continue
   const cam=new T.PerspectiveCamera(visita.campo,1,.1,180),p=plantas[j]
   cam.position.copy(ojo)
   cam.lookAt(ojo.clone().add(dir))
   cam.updateMatrixWorld()
   for(let k=0;k<p.length;k+=2){
    v.set(p[k],cota(...visita.origen)+q.alturaJuego,p[k+1]).project(cam)
    assert.ok(Math.abs(v.x)<.995&&Math.abs(v.y)<.995)
   }
  }
 }
}
