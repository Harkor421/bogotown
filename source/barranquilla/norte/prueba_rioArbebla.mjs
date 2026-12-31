// Los cinco edificios que entran en la toma 550777814. Coordenadas
// medidas sobre la copia de 750 px enlazada desde rioArbebla.md.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioArbebla} from '../../../dist/barranquilla/rioArbebla.js'
import {rioPortadas} from '../../../dist/barranquilla/rioPortadas.js'
import {rioMarques} from '../../../dist/barranquilla/rioMarques.js'
import {rioVillas} from '../../../dist/barranquilla/rioVillas.js'
import {rioTurkana} from '../../../dist/barranquilla/rioTurkana.js'

const url=new URL('../../../dist/barranquilla/datos/terreno.bin',import.meta.url)
instalarTerreno(JSON.parse(gunzipSync(readFileSync(url))))
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]??(()=>{})})})}

const [arbebla]=rioArbebla, [turkana]=rioTurkana
const golan=rioPortadas.find(q=>q.id==='riomar-golan')
const forest=rioVillas.find(q=>q.id==='riomar-forest-59')
const t=arbebla.perspectivas.find(v=>v.vista==='terraza')
const cam=new T.PerspectiveCamera(t.campo,4/3,.04,250)
cam.position.set(t.ojo[0],t.ojo[1]+cota(...t.origen),t.ojo[2])
cam.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
cam.updateMatrixWorld(true)

// Índice de la banda residencial, posición local x/z y marca en píxeles.
const marcas=[
 [turkana,-.72,4.47,3.092,1.673,6.5,[
  [12,-8.395,-9.41,201,23],[10,-8.395,-5.916,222,61],[9,-8.395,-2.374,239,78],
  [11,-8.873,2.214,255,37],[10,-8.873,4.554,269,58],[8,-8.873,6.881,285,99]]],
 [forest,.994,6.346,(53.04-6.346)/15,1.736,8,[
  [11,17.324,-12.044,496,20],[10,17.324,-12.044,496,40],[9,17.324,-12.044,496,60],
  [6,17.324,-12.044,496,116],[8,-10.269,-10.83,635,75],[5,-15.374,-10.83,660,115]]]
]

function malla(q,detalle){
 const g=new T.Group()
 const {x,z,radio}=q
 for(let i=Math.floor((x-radio)/256);i<=Math.floor((x+radio)/256);i++)
  for(let j=Math.floor((z-radio)/256);j<=Math.floor((z+radio)/256);j++){
   const d=tallerUrbano(i,j,detalle)
   q.dibujar(d)
   g.add(d.terminar())
  }
 g.updateMatrixWorld(true)
 return g
}

for(const detalle of [false,true]){
 const grupos=new Map([arbebla,golan,turkana,forest,...rioMarques].map(q=>[q,malla(q,detalle)]))
 for(const [q,a,base,paso,centro,limite,puntos] of marcas){
  const [[x,z]]=q.ocultar
  let suma=0
  for(const [j,u,v,i,k] of puntos){
   const punto=new T.Vector3(x+u*Math.cos(a)+v*Math.sin(a),
    cota(x,z)+base+paso*j+centro,z-u*Math.sin(a)+v*Math.cos(a))
   const r=punto.clone().sub(cam.position),l=r.length()
   const ray=new T.Raycaster(cam.position,r.normalize(),.04,l+1)
   const hit=ray.intersectObject(grupos.get(q),true)[0]
   assert.ok(hit&&Math.abs(hit.distance-l)<.17,q.id+' · ventana '+[i,k])
   for(const [otra,g] of grupos){
    if(otra===q)continue
    assert.ok(!ray.intersectObject(g,true).length,otra.id+' tapa '+q.id+' en '+[i,k])
   }
   const p=punto.project(cam)
   suma+=((1+p.x)*375-i)**2+((1-p.y)*281.25-k)**2
  }
  const rms=Math.sqrt(suma/puntos.length)
  assert.ok(rms<limite,q.id+' · posición de las ventanas')
  console.log(q.id,detalle?'cerca':'media',puntos.length,'ventanas desde Arbebla',rms.toFixed(2),'px')
 }
}
