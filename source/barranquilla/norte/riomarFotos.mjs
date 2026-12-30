// node source/barranquilla/norte/riomarFotos.mjs
// Datos reales de relieve, POT, calzadas, colisiones, huellas y taller.
// Sólo el lienzo es simulado. La tipografía necesita revisión en navegador.
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {puntoEncanto} from '../../../dist/barranquilla/rioEncantoPatio.js'
import {Group,Raycaster,Vector3,PerspectiveCamera} from '../../../dist/three.module.min.js'
import {cargar,lotes} from '../../../dist/barranquilla/geografia.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {ocupa} from '../../../dist/barranquilla/huellas.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {riomarFotos} from '../../../dist/barranquilla/riomarFotos.js'

const dir=new URL('../../../dist/barranquilla/datos/',import.meta.url)
const datos=f=>readFileSync(new URL(f,dir))
instalarTerreno(JSON.parse(gunzipSync(datos('terreno.bin'))))
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(dir).filter(f=>f.endsWith('.bin'))
  .map(f=>[f.slice(0,-4),datos(f).toString('base64')]))
const red=await cargar(()=>{})
delete globalThis.BAQ_DATOS
globalThis.document={createElement:()=>({getContext:()=>new Proxy({
  measureText:t=>({width:t.length*50}),
  createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})
},{get:(obj,k)=>obj[k]??(()=>{})})})}

const ids={
  'espiritu-santo':[329301859],epoca:[697242595],amaria:[682931722],
  'boutique-m':[683749151],'casa-nico':[683749150],biffi:[696667031,696667035],
  encanto:[675467258,675467257,675467256,675467255,675467254,675467252,
    675027875,675012499,675012500,674742658,675027883,675467259,675027882,
    675467260,675027881,675467261,675027879,675027880,675027878,675467262,675027877]
}
const {floor,hypot,sin,cos}=Math
const piezas=[...red.manzanas.values()].filter(m=>m.i>=-12&&m.i<=-4&&m.j>=-8&&m.j<=-3)
  .flatMap(m=>lotes(m)).filter(b=>b.huella)
const todas=new Set,errores=[],sectores=new Map()
let cerca=0,lejos=0
assert.equal(riomarFotos.length,Object.keys(ids).length)
for(const p of riomarFotos){
  const {id,x,z,a,elevacion,radio}=p
  assert.ok(red.norte.has(id)&&p.fuente.startsWith('https://'),id)
  assert.match(red.barrio(x,z),/Riomar/i,id)
  const calle=red.cerca(x,z,0,10)
  assert.ok(calle&&calle.d<calle.s.an/2,id)
  assert.ok(!red.agua(x,z)&&!red.sectores.bloqueo(x,z,1.2,0,'pie'),id)
  assert.ok(!piezas.some(b=>ocupa(b.huella,x,z,1.2)),id)
  if(p.residenciaPropia)assert.ok(red.residencias.get('residencia-'+p.residenciaPropia).accesoPropio)
  const lista=ids[id.replace('riomar-','')]
  assert.equal(lista.length,p.ocultar.length,id)
  for(const [i,[X,Z]] of p.ocultar.entries()){
    const b=piezas.filter(b=>ocupa(b.huella,X,Z,.024))
    assert.equal(b.length,1,id);assert.equal(lista[i],b[0].osm,id)
    assert.equal(red.modeloNorte(b[0])?.id,id)
    assert.ok(!todas.has(lista[i]),id);todas.add(lista[i])
    assert.match(red.barrio(X,Z),/Riomar/i,id)
  }
  const propio=new Group(),calleCompleta=[]
  let alta=0,baja=0
  for(let i=floor((x-radio)/256);i<=floor((x+radio)/256);i++)
  for(let j=floor((z-radio)/256);j<=floor((z+radio)/256);j++){
    const k=i*1000+j
    for(const detalle of [false,true]){
      const d=tallerUrbano(i,j,detalle)
      p.dibujar(d)
      const g=d.terminar()
      for(const m of g.children)if(m.isInstancedMesh){
        assert.ok(m.instanceMatrix.array.every(Number.isFinite),id)
        assert.ok(m.instanceColor.array.every(Number.isFinite),id)
        if(detalle)alta+=m.count
        else baja+=m.count
      }
      if(detalle)propio.add(g)
    }
    if(!sectores.has(k)){
      const grupo=red.sectores.crear(i,j,true)||new Group()
      grupo.updateMatrixWorld()
      sectores.set(k,grupo)
    }
    calleCompleta.push(sectores.get(k))
  }
  if(id==='riomar-encanto'){
    const partes=propio.children.flatMap(g=>g.children)
    const contar=n=>partes.filter(t=>t.name===n).reduce((s,t)=>s+t.count,0)
    assert.equal(contar('Balaustrada curva'),100)
    const vista=p.perspectivas.find(v=>v.vista==='cancha')
    const cam=new PerspectiveCamera(vista.campo,576/768,.1,175)
    const [cx,ch,cz]=vista.ojo,Y=cota(...vista.origen)
    cam.position.set(cx,Y+ch,cz)
    cam.rotation.set(-vista.inclinacion,-vista.rumbo,0,'YXZ')
    cam.updateMatrixWorld()
    propio.updateMatrixWorld()
    assert.ok(!piezas.some(b=>ocupa(b.huella,cx,cz,.34)))
    assert.equal(partes.filter(m=>m.name==='Cancha de El Encanto').length,1)
    for(const [s,xFoto,yFoto] of [[-1,115,366],[1,388,503]]){
      const [u,v]=puntoEncanto(59.84,-8.3+s*14.318)
      const punto=new Vector3(u,Y+3.548,v)
      const dir=punto.clone().sub(cam.position)
      const l=dir.length(),rayo=new Raycaster(cam.position,dir.normalize(),.03,120)
      const impacto=rayo.intersectObject(propio,true)[0]
      assert.ok(impacto&&Math.abs(impacto.distance-l)<.4,'Canasta tapada '+s+' · '+impacto?.distance+' / '+l)
      const pixel=punto.project(cam)
      const error=hypot(288*(1+pixel.x)-xFoto,384*(1-pixel.y)-yFoto)
      assert.ok(error<7,'Centro del tablero '+error)
    }
    for(let a=-8.305;a<=8.306;a+=.25)for(let b=-16.62;b<=16.621;b+=.25)
      assert.ok(Math.abs(Y-cota(...puntoEncanto(59.84+a,-8.3+b)))<.001)
    assert.equal(contar('Retículas de ventana'),144)
    for(const m of partes)for(const atributo of Object.values(m.geometry.attributes))
      assert.ok(atributo.array.every(Number.isFinite),m.name)
  }
  propio.updateMatrixWorld()
  assert.ok(alta>baja&&baja>0,id)
  cerca+=alta;lejos+=baja
  const ajenos=piezas.filter(b=>!lista.includes(b.osm)&&hypot(b.x-x,b.z-z)<140)
  const distancias=[]
  for(const t of [.05-elevacion,0,.103-elevacion]){
    const ojo=new Vector3(x,cota(x,z)+1.6,z)
    const r=new Raycaster(ojo,new Vector3(sin(a),t,-cos(a)).normalize(),.05,88)
    const prevista=r.intersectObject(propio,true)[0]?.distance
    const real=r.intersectObjects(calleCompleta,true)[0]?.distance
    if(!(prevista>3&&Math.abs(prevista-real)<.051))errores.push([id,t,prevista,real])
    if(!prevista)continue
    distancias.push(+prevista.toFixed(1))
    const q=new Vector3()
    for(let l=.2;l<prevista;l+=.35){
      r.ray.at(l,q)
      const b=ajenos.find(b=>q.y<b.h+cota(b.x,b.z)&&ocupa(b.huella,q.x,q.z,0))
      if(b){errores.push([id,t,b.osm||b.catastro]);break}
    }
  }
  console.log(id,alta,baja,distancias)
}
console.log(todas.size,'piezas ·',cerca,'instancias de cerca ·',lejos,'a distancia')
assert.deepEqual(errores,[])
assert.ok(cerca<4300&&lejos<1300)


import {pilares56} from '../../../dist/barranquilla/rioReja56.js'
{
 const q=red.norte.get('riomar-espiritu-santo')
 const [foto,reja,parqueo]=q.perspectivas
 const d=tallerUrbano(-10,-7,true)
 q.dibujar(d)
 red.norte.get('riomar-grove-ii').dibujar(d)
 const g=d.terminar()
 g.updateMatrixWorld(true)
 const piedra=g.getObjectByName('Espíritu Santo · piedra'),aros=g.getObjectByName('Espíritu Santo · aros')
 assert.equal(piedra.geometry.attributes.position.count,14*4)
 assert.equal(aros.geometry.attributes.position.count,14*3*13*5)
 for(const m of [piedra,aros])for(const a of Object.values(m.geometry.attributes))assert.ok(a.array.every(Number.isFinite))
 function encuadre(t){
  const [x,h,z]=t.ojo
  assert.ok(!red.sectores.bloqueo(x,z,.408,0,'pie'))
  const cam=new PerspectiveCamera(t.campo,1000/450,.05,110)
  cam.position.set(x,cota(...t.origen)+h,z)
  cam.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
  cam.updateMatrixWorld(true)
  return cam
 }
 const cam=encuadre(foto)
 const errores=[]
 // Centros de las tapas en la foto 3 de SAE. El árbol cubre el vano 5.
 for(const [j,i,k] of [[10,716,253],[9,692,252],[8,666,251],[7,632,251],[6,575,247],[4,462,243],[3,386,240],[2,288,237]]){
  const u=pilares56[10-j],a=-Math.atan2(22.9,62.1)
  const x=-2551.6+(u+30.785)*cos(a)+10.702*sin(a)
  const z=-1667.4-(u+30.785)*sin(a)+10.702*cos(a)
  const v=new Vector3(x,cota(x,z)+2.29,z).project(cam)
  errores.push(hypot(500*v.x+500-i,225-225*v.y-k))
  assert.ok(red.solidosNorte(x,z,.05,1))
 }
 const rms=Math.sqrt(errores.reduce((r,v)=>r+v*v,0)/errores.length)
 assert.ok(rms<5&&Math.max(...errores)<8)
 for(const [t,u,v] of [[foto,-.4,-.3],[reja,0,-.3],[parqueo,-.4,-.12]]){
  const r=new Raycaster()
  r.setFromCamera({x:u,y:v},encuadre(t))
  const golpe=r.intersectObject(g,true)[0]
  assert.equal(golpe.object,piedra)
 }
 console.log('Parroquia frente a Grove II · ocho puntos de referencia y tres encuadres',rms)
}
