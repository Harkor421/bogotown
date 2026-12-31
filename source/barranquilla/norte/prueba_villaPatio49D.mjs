// El patio de la 49D. Sales 18116, foto 1 (750 × 1000).
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {villaEntreCarreras} from '../../../dist/barranquilla/villaEntreCarreras.js'

function leer(nombre){
 const url=new URL('../../../dist/barranquilla/datos/'+nombre+'.bin',import.meta.url)
 const bytes=gunzipSync(readFileSync(url))
 return new Uint8Array(bytes).buffer
}
const abrir=n=>JSON.parse(new TextDecoder().decode(leer(n)))
instalarTerreno(abrir('terreno'))
// Inicio de la prueba
function lienzo(){
 const c={width:256,height:256},grad={addColorStop(){}}
 const g=new Proxy({canvas:c,createLinearGradient:()=>grad,createRadialGradient:()=>grad,
  createPattern:()=>grad,measureText:t=>({width:String(t).length*10}),
  createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)})},{get:(a,b)=>a[b]??(()=>{})})
 c.getContext=()=>g
 return c
}
globalThis.document={createElement:lienzo}

const [q,torre]=['villa-49d-patio-u','villa-49c-101-larga'].map(id=>villaEntreCarreras.find(q=>q.id===id))
const foto='https://www.sales.com.co/images/inmuebles/1585-WhatsApp%20Image%202026-03-24%20at%203.09.33%20PM1400x1050.jpeg'
const v=q.perspectivas.find(x=>x.vista==='reja')
// Sensor gran angular de la foto. En el juego se presenta un recorte.
const cam=new T.PerspectiveCamera(111,.75,.01,200)
cam.position.set(v.ojo[0],v.ojo[1]+cota(...v.origen),v.ojo[2])
cam.rotation.set(-v.inclinacion,-v.rumbo,0,'YXZ')
cam.updateMatrixWorld()
const controles=[
 // Bases y remates, interfono, placa y caseta
 [-3722.146,62.956,-1177.148,257,614],
 [-3726.974,62.956,-1177.252,501,615],
 [-3722.146,65.386,-1177.148,259,494],
 [-3726.974,65.386,-1177.252,499,487],
 [-3720.99,64.483,-1177.123,187,535],
 [-3727.757,64.659,-1177.269,531,527],
 [-3719.477,65.769,-1175.659,148,477],
 // Dos balcones con remates a dos aguas
 [-3720.179,70.338,-1169.591,250,394],
 [-3720.485,67.617,-1168.543,256,452],
 [-3720.269,66.418,-1169.284,259,488],
 [-3732.906,70.338,-1170.576,540,385],
 [-3733.004,67.617,-1169.488,546,443],
 [-3732.934,66.418,-1170.257,549,479],
 // Testero de la torre y esquinas de su lado largo
 [-3695.6,91.165,-1127.9,149,347],
 [-3703.7,91.165,-1131.8,196,338],
 [-3709.6,91.165,-1119.6,254,371],
 [-3713.6,91.165,-1109.2,295,395]
]
let suma=0
for(const [x,y,z,u,v] of controles){
 const p=new T.Vector3(x,y,z).project(cam)
 suma+=(375*(1+p.x)-u)**2+(500*(1-p.y)-v)**2
}
const rms=Math.sqrt(suma/controles.length)
assert.ok(rms<11,String(rms))
assert.equal(q.pisosJuego,2)
assert.equal(torre.pisosJuego,0)
assert.equal(q.solidos.length,2)
const calle=[[-3808.6,-1177.5],[-3742.5,-1182],[-3729.1,-1182.3],[-3718,-1180.5],[-3654.3,-1151.3]]
function distancia(x,z){
 let cerca=Infinity
 for(let j=1;j<calle.length;j++){
  const [a,b]=calle[j-1],[u,v]=calle[j]
  const dx=u-a,dz=v-b
  const t=Math.min(1,Math.max(0,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)))
  cerca=Math.min(cerca,Math.hypot(x-a-t*dx,z-b-t*dz)-3)
 }
 return cerca
}
for(const p of q.solidos){
 for(let i=0;i<p.length;i+=2){
  const x=p[i],z=p[i+1],u=p[(i+2)%p.length],v=p[(i+3)%p.length]
  for(let j=0;j<=40;j++)assert.ok(distancia(x+(u-x)*j/40,z+(v-z)*j/40)>.5)
 }
}
const fotos=[
 [751924489,q,'balcones',[[246,455],[540,460],[250,401],[538,394]]],
 [751924489,q,'reja y placa',[[252,489],[496,494],[194,547],[530,529]]],
 [751924491,torre,'testero y costado',[[168,393],[160,363],[189,384],[225,359]]]
]
const listar=globalThis.process?.argv?.includes('--cobertura')
for(const detalle of [false,true]){
 const escena=new T.Group(),mat=new T.Matrix4(),pos=new T.Vector3()
 let n=0,retirada=Infinity
 for(const p of villaEntreCarreras){
  const g=new T.Group()
  g.name=p.id
  for(let i=Math.floor((p.x-p.radio)/256);i<=Math.floor((p.x+p.radio)/256);i++)
   for(let j=Math.floor((p.z-p.radio)/256);j<=Math.floor((p.z+p.radio)/256);j++){
    const d=tallerUrbano(i,j,detalle)
    p.dibujar(d)
    const t=d.terminar()
    for(const obj of t.children.slice()){
     if(obj.isInstancedMesh){
      assert.ok(obj.instanceMatrix.array.every(Number.isFinite))
      if(p===q||p===torre)n+=obj.count
      if(p===q)for(let l=0;l<obj.count;l++){
       obj.getMatrixAt(l,mat)
       const xyz=obj.geometry.attributes.position
       for(let k=0;k<xyz.count;k++){
        pos.fromBufferAttribute(xyz,k).applyMatrix4(mat)
        retirada=Math.min(retirada,distancia(pos.x,pos.z))
       }
      }
     }
     g.add(obj)
    }
   }
  escena.add(g)
 }
 escena.updateMatrixWorld()
 assert.ok(retirada>.18,String(retirada))
 assert.ok(n>0&&n<1300)
 const r=new T.Raycaster(),c=new T.Color()
 for(const [osm,m,,puntos] of fotos)for(const [u,v] of puntos){
  const msg=JSON.stringify([osm,u,v])
  r.setFromCamera(new T.Vector2(u/375-1,1-v/500),cam)
  const h=r.intersectObject(escena,true)[0]
  assert.equal(h?.object.parent.name,m.id,msg)
  if(u===168||u===246||u===540||u===530){
   h.object.getColorAt(h.instanceId,c)
   assert.equal(c.getHex(),u===168?0x234d83:u===530?0x504842:0x394e57,msg)
  }
 }
 for(const [p,nombre] of [[q,'garaje'],[q,'reja'],[torre,'testero-49d'],[torre,'sunset'],
  [villaEntreCarreras.find(t=>t.id==='villa-49d-101-87'),'hilera']]){
  const a=p.perspectivas.find(v=>v.vista===nombre)
  const [x,y,z]=a.ojo
  const o=new T.Vector3(x,cota(...a.origen)+y,z)
  const dir=new T.Vector3(Math.sin(a.rumbo),-Math.tan(a.inclinacion),-Math.cos(a.rumbo))
  const h=new T.Raycaster(o,dir.normalize(),.01,165).intersectObject(escena,true)[0]
  assert.equal(h?.object.parent.name,p.id,nombre)
 }
 if(!listar)console.log(q.id,detalle?'cercana':'media',n,'instancias en la casa y la torre',rms,'px',retirada,'m')
}
if(listar)console.log(JSON.stringify({foto,rms,detalles:fotos.map(([osm,q,parte,pixeles])=>({osm,id:q.id,parte,pixeles}))}))
