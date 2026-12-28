import assert from 'node:assert/strict'
import fs from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {gunzipSync} from 'node:zlib'
const [base='dist/barranquilla',datos=base,logos]=process.argv.slice(2)
const leer=n=>import(pathToFileURL(resolve(base,n+'.js')).href)
const {cargar,lotes,celdas}=await leer('geografia')
const {ocupa}=await leer('huellas')
const {visita}=await leer('visita')
const {frentesCalle,buscarSucursales,vestirSucursal,asociarSucursal}=await leer('sucursalesCalle')
const {claveMarca}=await leer('marcas')
const {porOsm,porLugar,porOverture}=await leer('sucursales')
const {formatoTienda}=await leer('supermercados')
const catalogo=logos?new Set(Object.keys(JSON.parse(gunzipSync(fs.readFileSync(logos))))):null
globalThis.fetch=async src=>new Response(fs.readFileSync(resolve(datos,src)))
const red=await cargar(()=>{}),cache=new Map()
assert.equal(red.sucursalesCalle.size,frentesCalle.length)
const comercios=red.base.sitios.map(([n,x,z,osm])=>porOsm.get(osm)||{n,x:x*.1,z:z*.1,osm})
for(const [n,x,z,overture]of red.comercios)comercios.push(porOverture.get(overture)||{n,x:x*.1,z:z*.1,overture})
const destinos=comercios.slice()
buscarSucursales(red,destinos,comercios)
const {hypot,abs,max,round}=Math
let n=0,ajustados=0,carteles=0,nuevos=0,minimo=1e9
const marcas=new Set()
for(const [osm,celda,fuentes] of frentesCalle){
 const b=lotes(red.manzanas.get(celda)).find(q=>q.osm===osm)
 assert.ok(b?.sucursal,'Sin vinculación en '+osm+' '+JSON.stringify([b?.frente,b?.frenteAnterior,b?.ficha]))
 assert.ok(!b.censo&&!porOsm.has(osm)&&![...porLugar.values()].some(t=>t.osm===osm))
 const s=b.sucursal,id=s.id,q=visita(red,id)
 assert.equal(s.frente,b.frenteAnterior??b.frente)
 if(b.frenteAnterior!=null)ajustados++
 assert.ok(comercios.some(q=>q.visitaCalle===id),'falta mapa '+id)
 assert.equal(q.x,s.x);assert.equal(q.z,s.z);assert.ok(!red.agua(q.x,q.z))
 const l=hypot(q.x-q.mirar.x,q.z-q.mirar.z)
 celdas(q.x,q.z,255,k=>{
  if(!cache.has(k))cache.set(k,lotes(red.manzanas.get(k)))
  for(const otro of cache.get(k)){
   if(!otro.huella||hypot(otro.x-q.x,otro.z-q.z)>hypot(otro.w,otro.d)+35)continue
   assert.ok(!ocupa(otro.huella,q.x,q.z,.93),id+' ocupado')
   for(let t=.32;t<l-.32;t+=.28)assert.ok(!ocupa(otro.huella,q.x+(q.mirar.x-q.x)*t/l,q.z+(q.mirar.z-q.z)*t/l,.21),id+' bloqueado')
  }
 })
 const otras={...b,osm:0,sucursal:null}
 asociarSucursal(otras,s)
 assert.equal(otras.sucursal,null)
 const p=b.huella,j=b.frente*2,k=(j+2)%p.length,dx=p[k]-p[j],dz=p[k+1]-p[j+1],w=hypot(dx,dz)
 const h=b.h/(b.pisos||((b.tipo==='bodega'||formatoTienda(b))&&b.h<=8?1:max(1,round(b.h/3.2))))
 minimo=Math.min(h,minimo)
 for(const detalle of [true,false]){
  const av=[]
  const rect=(x,y,z,A,H,P)=>assert.ok([x,y,z,A,H,P].every(Number.isFinite)&&A>0&&H>0&&x-A/2>=-.5*w-.001&&x+A/2<=.5*w+.001&&y>=0&&y+H<=h+.001&&z+P/2<=.71,id+' '+[x,y,z,A,H,P])
  const panel=(x,y,z,A,ay,az,bx,H,bz)=>rect(x+A/2,y,z,A,H,0)
  const ok=vestirSucursal(s,w,h,detalle,rect,panel,av,q.mirar.x,q.mirar.z,dx/w,-dz/w)
  if(s.marca==='ara'){
   assert.equal(formatoTienda(b),'ara');assert.equal(ok,false);marcas.add('ara')
  }else{
   assert.ok(ok,id+' sin rótulo, altura '+h);assert.equal(av.length,s.modo==='doble'?2:1)
   for(const a of av){
    assert.ok(a.y+a.h<=h&&a.h>=.4&&a.w<=w&&abs(a.dx*a.dx+a.dz*a.dz-1)<1e-6)
    assert.ok((q.x-a.x)*(-a.dz)+(q.z-a.z)*a.dx>3.85)
    const k=claveMarca(a.nombre,catalogo||undefined)
    if(catalogo)assert.ok(catalogo.has(k)&&((s.modo==='doble'&&['d1','farmatodo'].includes(k))||k===s.marca),id+' '+String(k))
    marcas.add(k||s.marca)
   }
  }
  if(detalle){
   const c=av.length||1
   carteles+=c
   if(s.modo!=='previo')nuevos+=c
  }
 }
 n++
}
for(const sit of [-6402566330,-7611210611,786562557,945322836,691271621,697652579,785627059,674836658,787511167,675716094,561561416]){
 assert.ok(![...red.sucursalesCalle.values()].some(s=>s.osm===sit||s.fuentes.includes(sit)))
}
console.log({n,ajustados,carteles,nuevos,minimo,marcas:marcas.size,accesos:comercios.filter(q=>q.visitaCalle).length})
// Ejecuta el generador real con Three.js. El lienzo simulado solo mide la cantidad de rótulos.
const {crearFachadas}=await leer('fachadas')
const T=await import(pathToFileURL(resolve(datos,'../three.module.min.js')).href)
let leyendas=[]
function lienzo(){
 const canvas={width:1,height:1}
 const g=new Proxy({canvas,measureText:n=>({width:String(n).length*38}),fillText:n=>leyendas.push(n)},
 {get:(o,k)=>k in o?o[k]:(...a)=>({addColorStop(){}})})
 canvas.getContext=()=>g
 return canvas
}
globalThis.document={createElement:lienzo}
const fachadas=crearFachadas(T)
let triangulos=0
for(const [osm,k,,,,,,marca]of frentesCalle){
 const b=lotes(red.manzanas.get(k)).find(q=>q.osm===osm)
 for(const detalle of [true,false]){
  leyendas=[]
  const grupo=fachadas.crear([b],detalle)
  const rotulos=grupo.children.filter(q=>q.userData?.rotulos)
  assert.equal(rotulos.length,1,'Malla de rótulos ausente o repetida en '+osm)
  const num=rotulos[0].geometry.getAttribute('position').count/4
  assert.equal(num,marca==='miramarplaza'?2:1,'Cantidad de rótulos inesperada en '+osm)
  assert.equal(leyendas.length,num)
  grupo.traverse(m=>{
   if(!m.geometry)return
   for(const attr of Object.values(m.geometry.attributes))assert.ok(attr.array.every(Number.isFinite),'Coordenada no válida en '+osm)
   const ix=m.geometry.index
   if(ix){
    assert.ok(ix.array.every(t=>t<m.geometry.attributes.position.count),'Índice no válido en '+osm)
    if(detalle)triangulos+=ix.count/3
   }
  })
 }
}
fachadas.liberar()
console.log({triangulos,edificios:n,niveles:2})
