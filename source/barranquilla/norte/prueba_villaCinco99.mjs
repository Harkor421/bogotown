// Contornos de dos bloques de cinco pisos y el local de la 99.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {ocupa} from '../../../dist/barranquilla/huellas.js'
import {villaCinco99} from '../../../dist/barranquilla/villaCinco99.js'

const url=new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)
instalarTerreno(JSON.parse(gunzipSync(readFileSync(url))))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>{})})})}

// Plantas 751540761, 751630058 y 483847231. La última es la 751630057
// de la acera de la 99, que debe quedar fuera de los tres modelos.
const plantas=[[-3532.9,-960.9,-3530.6,-965.8,-3525.6,-963.5,-3522.1,-971,-3536.5,-977.7,-3537.5,-975.6,-3541,-977.2,-3545.9,-966.9],
 [-3491.2,-865.2,-3477.9,-858.8,-3470.4,-874.2,-3483.7,-880.6],
 [-3485.6,-882.3,-3493.4,-885.9,-3498.3,-875.4,-3490.5,-871.8],
 [-3479.3,-858.5,-3491.7,-864.4,-3495.9,-855.7,-3483.5,-849.8]]
const m=new T.Matrix4(),v=new T.Vector3(),previos=[0,0,0]
assert.equal(villaCinco99.length,3)
for(const detalle of [false,true]){
 const grupo=[]
 for(const [j,q] of villaCinco99.entries()){
  const [[x,z]]=q.ocultar,p=plantas[j],h=cota(x,z)+q.alturaJuego
  assert.equal(q.ocultar.length,1)
  assert.ok(ocupa(p,x,z,0))
  assert.equal(q.pisosJuego,[5,5,1][j])
  assert.ok(Math.abs(q.alturaJuego-[15.6,15.6,4][j])<.01)
  for(const f of plantas)assert.ok(!ocupa(f,q.x,q.z,.71))
  let n=0,alto=-Infinity
  const mallas=[]
  for(const i of [-14]){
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
      for(const [i,f] of plantas.entries())if(i!==j)assert.ok(!ocupa(f,v.x,v.z,.08))
      if(v.y>h-.1)assert.ok(ocupa(p,v.x,v.z,.257))
     }
    }
   }
  }
  assert.ok(alto-h>.1&&alto-h<.3)
  assert.ok(n>previos[j]&&n<360)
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
 for(const [j,q] of villaCinco99.entries()){
  const visita=q.perspectivas[0]
  for(const elevada of [false,true]){
   const [x,h,z]=elevada?visita.ojo:[q.x,1.65,q.z]
   const a=elevada?visita.rumbo:q.a,t=elevada?visita.inclinacion:q.elevacion
   const ojo=new T.Vector3(x,h+(elevada?cota(...visita.origen):cota(x,z)),z)
   const dir=new T.Vector3(Math.sin(a),-Math.tan(t),-Math.cos(a)).normalize()
   const r=new T.Raycaster(ojo,dir,.1,95).intersectObjects(grupo,false)[0]
   assert.equal(r?.object.userData.modelo,j)
   assert.ok(r.distance>9&&r.distance<51)
   if(!elevada){
    // Verificar a 1,65 m sobre la rasante el espacio de aproximación
    // a las entradas, incluidos el paso entre el local y la casa vecina
    // y la distancia hasta la puerta de Loorissa.
    const v=new T.Vector3(Math.sin(a),0,-Math.cos(a))
    const puerta=new T.Raycaster(ojo,v,.1,60).intersectObjects(grupo,false)[0]
    assert.equal(puerta?.object.userData.modelo,j)
    for(let s=0;s<puerta.distance-1.6;s+=.14){
     const X=x+s*v.x,Z=z+s*v.z
     for(const p of plantas)assert.ok(!ocupa(p,X,Z,.66))
    }
    continue
   }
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
