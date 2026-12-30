// Comprobación de la silueta de la torre blanca desde La Ría.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {ocupa} from '../../../dist/barranquilla/huellas.js'
import {villaSantos110} from '../../../dist/barranquilla/villaSantos110.js'

const url=new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)
instalarTerreno(JSON.parse(gunzipSync(readFileSync(url))))

function proyectar([x,z,y,a,t,f,cx,cy,k],X,Z,Y){
 const {sin,cos}=Math
 const dx=X-x,dz=Z-z,dy=Y-y
 const r=dx*cos(a)+dz*sin(a),d=dx*sin(a)-dz*cos(a)
 const q=dy*cos(t)+d*sin(t),w=d*cos(t)-dy*sin(t)
 return [cx+f*(r*cos(k)+q*sin(k))/w,cy+f*(r*sin(k)-q*cos(k))/w]
}
const toma1=[-4110.8,-1180.1,97.78,-.099,-.04,404,500,375,.034]
const toma2=[-4108.26,-1180.32,99.12,-.3406,.17127,237.89,277.5,208,.04535]
const planta=[-4266.2,-1486.5,-4248.2,-1478,-4243.5,-1487.7,-4261.5,-1496.2]
const [q]=villaSantos110
assert.equal(q.ocultar.length,1)
assert.ok(ocupa(planta,...q.ocultar[0],.024))
assert.ok(!ocupa(planta,q.x,q.z,.71))
const piso=cota(...q.ocultar[0]),ojo=new T.Vector3(q.x,cota(q.x,q.z)+1.65,q.z)

// Comparamos el ancho contra la siguiente esquina y la separación
// del centro de Condominio Isabella en las dos imágenes de la manzana.
const vecina=[-4256.1,-1452.3,-4237.3,-1442.9,-4229.7,-1458,-4248.5,-1467.4]
for(const [cam,ancho,separacion] of [[toma1,24,42],[toma2,13,20]]){
 function proyectarPlanta(p){
  const u=[]
  for(let i=0;i<p.length;i+=2)u.push(proyectar(cam,p[i],p[i+1],piso+21.84)[0])
  return Math.max(...u)-Math.min(...u)
 }
 const [isabella]=proyectar(cam,-4238.8,-1538.4,97.34)
 const [centro]=proyectar(cam,...q.ocultar[0],piso+21.84)
 assert.ok(Math.abs(isabella-centro-separacion)<5)
 assert.ok(Math.abs(proyectarPlanta(planta)-ancho)<5)
 assert.ok(Math.abs(proyectarPlanta(vecina)-ancho)>6)
}
let anteriores=0
for(const detalle of [false,true]){
 const taller=tallerUrbano(-17,-6,detalle)
 q.dibujar(taller)
 const piezas=taller.terminar().children
 let n=0,arriba=-Infinity,iz=Infinity,de=-Infinity,techo=Infinity
 const m=new T.Matrix4(),v=new T.Vector3()
 for(const p of piezas){
  assert.ok(p.instanceMatrix.array.every(Number.isFinite))
  assert.ok(p.instanceColor.array.every(Number.isFinite))
  n+=p.count
  for(let j=0;j<p.count;j++){
   p.getMatrixAt(j,m)
   for(const u of [-.5,.5])for(const w of [-.5,.5]){
    v.set(u,.5,w).applyMatrix4(m)
    arriba=Math.max(arriba,v.y-piso)
    if(v.y-piso<10)continue
    const [x,y]=proyectar(toma1,v.x,v.z,v.y)
    iz=Math.min(iz,x)
    de=Math.max(de,x)
    techo=Math.min(techo,y)
   }
  }
 }
 assert.ok(n>anteriores&&n<450)
 anteriores=n
 assert.ok(Math.abs(arriba-q.alturaJuego)<.002)
 assert.ok(Math.abs(iz-350)<11&&Math.abs(de-375)<9&&Math.abs(techo-418)<4)
 for(const angulo of [0,.082,.21,-q.elevacion,.57]){
  const dir=new T.Vector3(Math.sin(q.a),Math.tan(angulo),-Math.cos(q.a)).normalize()
  const impacto=new T.Raycaster(ojo,dir,.1,75).intersectObjects(piezas,false)[0]
  assert.ok(impacto&&impacto.distance>25&&impacto.distance<36)
 }
 console.log(q.id,detalle?'cerca':'medio',n,'instancias',iz.toFixed(1),de.toFixed(1),techo.toFixed(1),'px')
}
