// node pruebaSanNicolas.mjs /ruta/al/juego/dist
import assert from 'node:assert/strict'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
const base=process.argv[2]||'./dist'
const url=p=>pathToFileURL(resolve(base,p)).href
const T=await import(url('three.module.min.js'))
const {crearHito}=await import(url('barranquilla/hitos.js'))
const h=crearHito(T,'san-nicolas')
const caja=new T.Box3().setFromObject(h)
assert.ok(Math.abs(caja.max.y-36)<.02,'altura de las torres')
h.rotation.y=1.369;h.position.set(2409.1,0,2196.3);h.updateMatrixWorld()
let triangulos=0
for(const pieza of h.children){
 const g=pieza.geometry
 for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite))
 assert.equal(g.attributes.position.count,g.attributes.color.count)
 assert.ok(g.index.array.every(i=>i<g.attributes.position.count));triangulos+=g.index.count/3
}
assert.ok(triangulos<30000)
const bloqueo=h.userData.bloqueo
function choca(x,z,y=0,r=.1){
 const v=new T.Vector3(x,y,z).applyMatrix4(h.matrixWorld)
 return bloqueo(v.x,v.z,r,y)
}
for(const x of [-5.19,0,5.19]){
 assert.ok(choca(x,30.2),'Puerta cerrada')
 for(let z=31.47;z<80;z+=.25)assert.equal(choca(x,z,0,.32),false,'Acceso al atrio')
}
assert.ok(choca(-9.52,27.25,35))
assert.ok(choca(9.52,27.25,26))
assert.ok(choca(0,-8.96,25))
assert.ok(!choca(0,-19,25))
assert.ok(!choca(0,0,19))
assert.ok(!choca(9.52,27.25,37))
assert.ok(!bloqueo(2480,2211,.38))
assert.ok(choca(14,46,.14))
for(const z of [-30,0,29])for(const x of [15,-16])assert.ok(!choca(x,z,0,.38))
const cam=new T.PerspectiveCamera(60,16/9,.1,500)
cam.position.set(2480,1.68,2211)
cam.lookAt(2480+Math.sin(-1.37),1.68+Math.tan(.27),2211-Math.cos(-1.37))
cam.updateMatrixWorld()
for(const [x,y,z] of [[-9.52,36,27.25],[9.52,36,27.25],[0,.3,31]]){
 const q=new T.Vector3(x,y,z).applyMatrix4(h.matrixWorld).project(cam)
 assert.ok(Math.abs(q.x)<1&&Math.abs(q.y)<1&&q.z<1,'Encuadre de llegada')
}
for(const factor of [0,1])h.userData.iluminar(factor)
console.log('San Nicolás verificado', {triangulos,mallas:h.children.length,altura:caja.max.y})
