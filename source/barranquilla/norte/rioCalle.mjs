// node source/barranquilla/norte/rioCalle.mjs
// Datos reales de relieve, POT, calzadas, colisiones, huellas y taller.
// Sólo el lienzo es simulado. La tipografía necesita revisión en navegador.
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Group,PerspectiveCamera,Raycaster,Vector3} from '../../../dist/three.module.min.js'
import {cargar,lotes} from '../../../dist/barranquilla/geografia.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {ocupa} from '../../../dist/barranquilla/huellas.js'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {rioCalle} from '../../../dist/barranquilla/rioCalle.js'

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

const ids={'buro-51':[405045357,1002707828]}
const {floor,hypot,sin,cos}=Math
const piezas=[...red.manzanas.values()].filter(m=>m.i>=-12&&m.i<=-4&&m.j>=-9&&m.j<=-3)
  .flatMap(m=>lotes(m)).filter(b=>b.huella)
const todas=new Set,errores=[],sectores=new Map()
let cerca=0,lejos=0
assert.equal(rioCalle.length,Object.keys(ids).length)
for(const p of rioCalle){
  const {id,x,z,a,elevacion,radio}=p
  assert.ok(red.norte.has(id)&&p.fuente.startsWith('https://'),id)
  assert.match(red.barrio(x,z),/Riomar/i,id)
  const calle=red.cerca(x,z,0,10)
  assert.ok(calle&&calle.d<calle.s.an/2,id)
  assert.ok(!red.agua(x,z)&&!red.sectores.bloqueo(x,z,1.2,0,'pie'),id)
  assert.ok(!piezas.some(b=>ocupa(b.huella,x,z,1.2)),id)
  const lista=ids[id.replace('riomar-','')]
  assert.equal(lista.length,p.ocultar.length,id)
  for(const [i,[X,Z]] of p.ocultar.entries()){
    const b=piezas.filter(b=>ocupa(b.huella,X,Z,.024))
    assert.equal(b.length,1,id);assert.equal(lista[i],b[0].osm,id)
    assert.equal(red.modeloNorte(b[0])?.id,id)
    assert.match(red.barrio(X,Z),/Altos Del Limon/i,id)
    assert.ok(!todas.has(lista[i]),id);todas.add(lista[i])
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
  propio.updateMatrixWorld()
  assert.ok(alta>baja&&baja>0,id)
  cerca+=alta;lejos+=baja
  const ajenos=piezas.filter(b=>!lista.includes(b.osm)&&hypot(b.x-x,b.z-z)<140)
  // Comprobar el rótulo del testero de la calle 94 en pantalla vertical.
  const marca=7.42
  {
    const ojo=new Vector3(x,cota(x,z)+1.6,z)
    const lente=new PerspectiveCamera(59,9/19.5,.05,180)
    lente.position.copy(ojo);lente.lookAt(x+sin(a),ojo.y+.05-elevacion,z-cos(a))
    lente.updateMatrixWorld()
    let carteles=0
    propio.traverse(m=>{
      if(m.name!=='Paños de fachada')return
      const b=m.geometry.attributes.position
      for(let i=0;i<b.count;i+=4){
        const esquinas=Array.from({length:4},(_,j)=>new Vector3().fromBufferAttribute(b,i+j))
        if(Math.abs(esquinas[0].distanceTo(esquinas[1])-marca)>.002)continue
        carteles++
        const centro=esquinas[0].clone().lerp(esquinas[2],.5)
        for(const punto of [centro,...esquinas.map(e=>e.lerp(centro,.024))]){
          const uv=punto.clone().project(lente)
          if(Math.abs(uv.x)>1||Math.abs(uv.y)>1)errores.push([id,'fuera de cuadro',uv.x,uv.y])
          const r=new Raycaster(ojo,punto.clone().sub(ojo).normalize(),.03,90)
          const vista=r.intersectObjects(calleCompleta,true)[0]
          if(!vista||Math.abs(vista.distance-punto.distanceTo(ojo))>.04)errores.push([id,'cartel oculto',vista?.distance,punto.distanceTo(ojo)])
        }
      }
    })
    assert.equal(carteles,1,id)
  }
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
assert.ok(cerca<1700&&lejos<520)


const perfil=[]
for(const m of red.manzanas.values())if(m.i===-11&&m.j===-5){
 for(const b of lotes(m,true,true))if(b.semilla===405045357)perfil.push(b)
}
assert.equal(perfil.length,3)
assert.equal(perfil.filter(b=>b.h>30).length,1)
assert.ok(perfil.find(b=>b.h>30).w<16)
assert.ok(perfil.every(b=>Number.isFinite(b.x+b.z+b.h+b.w+b.a+b.d)))
