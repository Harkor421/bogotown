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
 [rioMarques[0],2.427,3.71,(33.21-3.71)/11,1.624,6.5,[
  [8,32.274,-8.352,93,114],[8,32.274,-9.634,99,115],
  [7,32.274,-8.352,94,134],[7,32.274,-9.634,100,134],
  [6,32.274,-8.352,95,154],[6,32.274,-9.634,102,154],
  [5,32.274,-8.352,97,174],[5,32.274,-9.634,104,174]]],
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

// Entrada del dúplex, foto 550777769 de 750 × 540. Las coordenadas
// locales siguen el eje del frente y los salientes hacia la calle 59.
{
 const t=arbebla.perspectivas.find(v=>v.vista==='escalera')
 const cam=new T.PerspectiveCamera(t.campo,750/540,.04,110)
 cam.position.set(t.ojo[0],cota(...t.origen)+t.ojo[1],t.ojo[2])
 cam.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
 cam.updateMatrixWorld(true)
 const [x,z]=arbebla.ocultar[0],a=.695,cos=Math.cos(a),sin=Math.sin(a)
 const p=(u,h,v)=>new T.Vector3(x+(33.488+v)*cos+(3.768-u)*sin,cota(x,z)+h,z-(33.488+v)*sin+(3.768-u)*cos)
 const refs=[]
 for(let i=0;i<3;i++){
  const y=1.767+3.211*i
  refs.push([p(-5.591,y+2.66,.14),...[[195,270],[199,157],[201,49]][i]],
   [p(.764,y+2.66,.14),...[[450,256],[446,136],[440,19]][i]],
   [p(-2.44,y+.683,1.38),...[[294,342],[294,202],[294,78]][i]])
  if(i<2)refs.push([p(4.429,y+.683,1.38),...[[637,325],[625,176]][i]])
 }
 for(const s of [-1,1]){
  refs.push([p(3.202+s*1.458,-.616,.225),...s<0?[501,485]:[645,479]],
   [p(3.202+s*1.458,1.632,.225),...s<0?[501,382]:[640,379]],
   [p(.453+s*.812,1.698,.13),...s<0?[403,384]:[475,382]])
 }
 for(const det of [false,true]){
  const g=malla(arbebla,det)
  let suma=0
  for(const [r,u,v] of refs){
   const l=r.distanceTo(cam.position)
   const hit=new T.Raycaster(cam.position,r.clone().sub(cam.position).normalize(),.04,l+.32).intersectObject(g,true)[0]
   assert.ok(hit&&Math.abs(hit.distance-l)<.34,'Arbebla · vano oculto '+[u,v])
   const f=r.clone().project(cam)
   suma+=((1+f.x)*375-u)**2+((1-f.y)*270-v)**2
  }
  const rms=Math.sqrt(suma/refs.length)
  assert.ok(rms<11,'Arbebla · fachada de la 59 '+rms)
  console.log('Entrada de Arbebla',refs.length,'puntos',rms.toFixed(2),'px RMS')
 }
}
