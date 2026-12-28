// node prueba_mirador.mjs /ruta/al/juego
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {gunzipSync}from 'node:zlib'
const raiz=process.argv[2]?pathToFileURL(resolve(process.argv[2])+'/'):new URL('../../../',import.meta.url)
const dir=new URL('dist/barranquilla/',raiz),datos=new URL('datos/',dir)
const cargarJS=n=>import(new URL(n+'.js',dir))
const {cargar,lotes,celdas}=await cargarJS('geografia')
const {instalarTerreno,cota}=await cargarJS('terreno')
const {ocupaEdificio,silueta}=await cargarJS('retranqueos')
const {ocupa}=await cargarJS('huellas')
const leer=n=>JSON.parse(gunzipSync(readFileSync(new URL(n+'.bin',datos))))
instalarTerreno(leer('terreno'))
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(datos).filter(f=>f.endsWith('.bin')&&!f.startsWith('miniaturas'))
 .map(f=>[f.slice(0,-4),readFileSync(new URL(f,datos)).toString('base64')]))
const red=await cargar(()=>{})
delete globalThis.BAQ_DATOS
const T=await import(new URL('../three.module.min.js',dir))
const {crearFachadas}=await cargarJS('fachadas')
const ctx=new Proxy({measureText:s=>({width:String(s).length*7})},{get:(o,k)=>o[k]??(()=>ctx)})
globalThis.document={createElement:()=>({getContext:()=>ctx})}
const fachadas=crearFachadas(T),ray=new T.Raycaster()
const {abs,hypot,min,max}=Math
const aristas=p=>Array.from({length:p.length/2},(_,j)=>{
 const k=(j+1)%(p.length/2)
 return [{x:p[j*2],z:p[j*2+1]},{x:p[k*2],z:p[k*2+1]}]
})
const cruz=(a,b,p)=>(b.x-a.x)*(p.z-a.z)-(b.z-a.z)*(p.x-a.x)
function distancia(p,a,b){
 const dx=b.x-a.x,dz=b.z-a.z
 const f=max(0,min(1,((p.x-a.x)*dx+(p.z-a.z)*dz)/(dx*dx+dz*dz||1)))
 return hypot(a.x+dx*f-p.x,a.z+dz*f-p.z)
}
function separacion([a,b],[u,v]){
 if(cruz(a,b,u)*cruz(a,b,v)<0&&cruz(u,v,a)*cruz(u,v,b)<0)return 0
 return min(distancia(u,a,b),distancia(v,a,b),distancia(a,u,v),distancia(b,u,v))
}
const origen={x:-3367,z:-550}
const vecinos=[],miradores=[]
celdas(origen.x,origen.z,280,k=>{
 const m=red.manzanas.get(k)
 for(const b of lotes(m)){
  if(hypot(b.x-origen.x,b.z-origen.z)<190+max(b.w,b.d))vecinos.push(b)
  if(b.miradorCaribe)miradores.push([b,m])
 }
})
assert.equal(miradores.length,3)
const vias=red.segmentos.filter(s=>distancia(origen,s.a,s.b)<220)
const vistas=[[-3321,-525,-.84,-.364],[-3405,-513,.57,-.31]]
for(const [x,z]of vistas){
 const margenVia=min(...vias.map(s=>distancia({x,z},s.a,s.b)-s.an/2))
 const libres=vecinos.every(b=>!ocupaEdificio(b,x,z,.7,0))
 assert(margenVia>.5&&libres)
}
let mallas=0,rayos=0,triangulos=0
for(const [b,m] of miradores){
 const id=b.osm,p=b.huella,lados=aristas(p),cy=cota(b.x,b.z)+b.y
 const antes=aristas(b.huellaOSM)
 assert.deepEqual([b.pisos,b.h,b.planta310,p.length,antes.length,b.frente],[11,34.32,40918-(id-684803946),88,4,26])
 const lejos=lotes(m,true,true).find(q=>q.osm===id)
 assert.deepEqual([lejos.x,lejos.z,lejos.y,lejos.h,silueta(lejos).length],[b.x,b.z,b.y,b.h,1])
 const area=lados.reduce((a,[u,v])=>a+(u.z*v.x-u.x*v.z)/2,0)
 assert(area>203.3&&area<204)
 const terreno=lados.map(([a])=>cota(a.x,a.z))
 const desnivel=max(...terreno)-min(...terreno)
 const calzada=min(...vias.map(s=>min(...lados.map(t=>separacion(t,[s.a,s.b])))-s.an/2))
 const otros=min(...vecinos.filter(q=>q!==b&&q.huella).map(q=>{
  if(ocupa(q.huella,p[0],p[1],0)||ocupa(p,q.huella[0],q.huella[1],0))return 0
  return min(...aristas(q.huella).map(e=>min(...lados.map(t=>separacion(e,t)))))
 }))
 const u=(p[52]+p[56])/2,v=(p[53]+p[57])/2
 assert(abs(cy-cota(u,v)-.08)<.001)
 assert(calzada>1.8&&otros>4)
 assert(ocupaEdificio(b,b.x,b.z,0,b.h-.01)&&!ocupaEdificio(b,b.x,b.z,0,b.h+.01))
 assert(!ocupaEdificio(b,u,v+1,.28,0))
 for(const detalle of [false,true]){
  const g=fachadas.crear([b],detalle)
  const nodos=new Set(lados.map(([p])=>p.x+' '+p.z))
  let suma=0
  g.traverse(q=>{
   if(!q.isMesh)return
   mallas++
   const pos=q.geometry.attributes.position,ind=q.geometry.index.array
   assert(Object.values(q.geometry.attributes).every(a=>a.array.every(Number.isFinite)))
   assert(ind.every(i=>i>=0&&i<pos.count))
   assert.equal(ind.length%3,0)
   triangulos+=ind.length/3
   const valida=i=>abs(pos.getY(i)-cy-b.h)<.001&&nodos.has(pos.getX(i)+' '+pos.getZ(i))
   for(let j=0;j<ind.length;j+=3){
    const i=ind[j],k=ind[j+1],l=ind[j+2]
    if(!valida(i)||!valida(k)||!valida(l))continue
    const v=(pos.getZ(k)-pos.getZ(i))*(pos.getX(l)-pos.getX(i))-(pos.getX(k)-pos.getX(i))*(pos.getZ(l)-pos.getZ(i))
    assert(v>0)
    suma+=v/2
   }
  })
  assert(abs(suma-area)<.005)
  g.updateMatrixWorld(true)
  for(const [a,q]of lados){
   const l=hypot(q.x-a.x,q.z-a.z),dx=(a.z-q.z)/l,dz=(q.x-a.x)/l
   for(const t of [.16,.5,.84]){
    const x=a.x+(q.x-a.x)*t,z=a.z+(q.z-a.z)*t
    const y=cota(x,z)
    ray.set(new T.Vector3(x+dx*.22,y+.025,z+dz*.22),new T.Vector3(-dx,0,-dz))
    ray.far=.36
    assert(ray.intersectObject(g,true).length>0,'Abertura de apoyo en '+id+' '+x+' '+z)
    rayos++
   }
  }
 }
 console.log({id,area,desnivel,calzada,otros})
}
console.log({mallas,rayos,triangulos})
