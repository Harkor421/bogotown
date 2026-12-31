// node source/barranquilla/norte/prueba_ventanales.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {crearFachadas} from '../../../dist/barranquilla/fachadas.js'
import {acabadoLocal} from '../../../dist/barranquilla/vidrios.js'
import {luzReflejos} from '../../../dist/barranquilla/reflejoLocal.js'
function lienzo(){
 const c={width:256,height:256},grad={addColorStop(){}}
 const g=new Proxy({canvas:c,createLinearGradient:()=>grad,createRadialGradient:()=>grad,
  createPattern:()=>grad,measureText:t=>({width:String(t).length*10}),
  createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)})},{get:(a,b)=>a[b]??(()=>{})})
 c.getContext=()=>g
 return c
}
globalThis.document={createElement:lienzo}
const dir=new URL('../../../dist/barranquilla/datos/',import.meta.url)
const leer=n=>JSON.parse(gunzipSync(readFileSync(new URL(n+'.bin',dir))))

instalarTerreno(leer('terreno'))

// Verificar primero que ambos recorridos del material incluyen la
// iluminación interior y conservan las referencias de luz compartidas.
const edificios=crearFachadas(T)
const b=edificios.crear([{x:-2450,z:-1400,w:14,d:21,h:9.4,pisos:3,semilla:127}])
const generico=b.getObjectByName('Barranquilla · edificios')
assert.ok(generico)
const muestras=[generico.material]
for(const soloVidrio of [false,true])muestras.push(acabadoLocal(new T.MeshLambertMaterial(),soloVidrio))
const sur=new T.Vector3(0,.6,.8)
luzReflejos(sur,14)
for(const [i,m] of muestras.entries()){
 const s={uniforms:{},vertexShader:T.ShaderLib.lambert.vertexShader,fragmentShader:T.ShaderLib.lambert.fragmentShader}
 m.onBeforeCompile(s)
 const t=s.fragmentShader
 assert.ok(t.includes('float caraSol=dot(qvSol,fachada)'))
 assert.ok(t.includes('vec2 cruce=q+fin*solInterior'))
 assert.equal((t.match(/habitacionQV\(/g)||[]).length,2)
 assert.equal((t.match(/uniform vec3 qvSol;/g)||[]).length,1)
 assert.equal(t.split('{').length,t.split('}').length)
 assert.equal(t.split('(').length,t.split(')').length)
 assert.ok(s.uniforms.qvSol.value.distanceTo(sur)<.00001)
 if(i>0){
  assert.ok(t.includes('moduloSala')&&t.includes('hojasSala'))
  assert.ok(t.includes('1.-.88*sombraV'))
  assert.ok(t.indexOf('outgoingLight=mix(vidrio,ahumado,baranda)')>t.indexOf('semillaSala'))
 }else assert.ok(t.includes('n,1.,pixelSala,1.'))
}
// Comprobación geométrica independiente con dos planos de vidrio
// separados por un parteluz. El rayo que apunta al mismo objeto debe
// conservar su posición sobre la pared del fondo al cambiar de hoja.
for(const ancho of [1.16,2.43,3.1,4.57,4.8,5.45,6.8]){
 const cuartos=ancho>=4.78?2:1
 const w=ancho/cuartos,hojas=Math.max(1,Math.round(w/1.55))
 const z=3.5,d=5
 for(let j=0;j<cuartos;j++){
  const centro=(j+.5)*w-ancho/2
  for(let i=0;i<21;i++){
   const u=centro+w*(i/20-.5)*.94
   const fuga=(centro-u)/z
   const ojo=new T.Vector3(u-fuga*d,0,d)
   const r=new T.Ray(ojo,new T.Vector3(fuga,0,-1).normalize())
   const p=r.intersectPlane(new T.Plane(new T.Vector3(0,0,1),z),new T.Vector3())
   const local=u/w+cuartos*.5,k=Math.floor(local)
   assert.equal(k,j)
   assert.ok(Math.abs((local-k-.5)*w+fuga*z)<1e-6)
   assert.ok(Math.abs(p.x-centro)<1e-6)
   const modulo=w/hojas
   for(const x of [-.41*modulo,.07*modulo,.49*modulo]){
    const cruce=x+z*.27/.8
    const sol=new T.Vector3(.27,.33,.8).normalize()
    const luz=new T.Ray(new T.Vector3(x,0,-z),sol)
    const vidrio=luz.intersectPlane(new T.Plane(new T.Vector3(0,0,1),0),new T.Vector3())
    assert.ok(Math.abs(vidrio.x-cruce)<1e-9)
    assert.equal(Math.abs(vidrio.x)<w/2,Math.abs(cruce)<w/2)
    assert.ok(Math.abs(vidrio.y-z*.33/.8)<1e-9)
    const contraluz=new T.Ray(new T.Vector3(x,0,-z),sol.negate())
    assert.equal(contraluz.intersectPlane(new T.Plane(new T.Vector3(0,0,1),0),new T.Vector3()),null)
   }
  }
 }
}
console.log('Ventanales · tres materiales y continuidad del fondo en siete anchos')
