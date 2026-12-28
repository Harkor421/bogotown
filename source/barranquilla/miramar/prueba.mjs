// Node >=20. Prueba local de la red y de las mallas sin WebGL.
// node source/barranquilla/miramar/prueba.mjs [dist/barranquilla]
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
const raiz=process.argv[2]?pathToFileURL(resolve(process.argv[2])+'/'):new URL('../../../dist/barranquilla/',import.meta.url)
const modulo=nombre=>import(new URL(nombre+'.js',raiz))
const datos=new URL('datos/',raiz)
const leer=nombre=>JSON.parse(gunzipSync(readFileSync(new URL(nombre+'.bin',datos))))
const {cargar,lotes,celdas,clave}=await modulo('geografia')
const {cota,instalarTerreno}=await modulo('terreno')
const {ocupaEdificio}=await modulo('retranqueos')
const {ocupa}=await modulo('huellas')
const {lista,construcciones}=leer('residencias')
const {torres,pisos}=leer('miramar')
instalarTerreno(leer('terreno'))
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(datos)
 .filter(f=>f.endsWith('.bin')&&!f.startsWith('miniaturas'))
 .map(f=>[f.slice(0,-4),readFileSync(new URL(f,datos)).toString('base64')]))
const red=await cargar(()=>{})
delete globalThis.BAQ_DATOS
const cache=new Map()
function manzana(k){
 if(!cache.has(k))cache.set(k,lotes(red.manzanas.get(k)))
 return cache.get(k)
}
function bloqueo(x,z,r){
 const bloqueos=[]
 celdas(x,z,234+r,k=>{
  for(const b of manzana(k)){
   const u=x-b.x,v=z-b.z
   if(Math.max(Math.abs(u),Math.abs(v))>Math.max(b.w,b.d)+r)continue
   const y=Math.max(0,cota(x,z)-cota(b.x,b.z)-(b.y||0))
   const c=Math.cos(b.a),s=Math.sin(b.a)
   if(y<=b.h&&(b.huella?ocupaEdificio(b,x,z,r,y):Math.abs(u*c-v*s)<b.w*.5+r&&Math.abs(u*s+v*c)<b.d*.5+r))bloqueos.push(b.osm??b.catastro)
  }
 })
 return bloqueos
}

const {portico,ocupaPortico}=await modulo('laderas')
const {obstaculos30}=await modulo('calle30')
const {puntoCalle}=await modulo('callejero')
const {paraAuto,paraPeaton}=await modulo('restricciones')
const finitos=(valores,id)=>assert(valores.every(Number.isFinite),'Valor no finito en '+id)
const cerca=(a,b,id)=>assert(Math.abs(a-b)<.002,id+' · '+a+' ≠ '+b)
const nivel=b=>cota(b.x,b.z)+(b.y??0)
const identificador=b=>b.osm??(b.catastro+'/'+b.pieza)
function area(p){
 let a=0
 for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)a+=p[j]*p[i+1]-p[j+1]*p[i]
 return a*.5
}

// La comprobación de acceso usa el radio de colocar() en juego.js. Evalúa los
// lotes en manzanas vecinas, el agua y dos obstáculos que no son lotes.
// Tráfico, estaciones, interiores e hitos independientes quedan fuera.
assert.equal(lista.length,365)
assert.equal(red.residencias.size,lista.length)
const fichas=new Map(lista.map(q=>[q[0],q]))
assert.equal(fichas.size,lista.length)
const manuales=[],traslados=[]
// Dos puntos de una cuadra pueden estar en barrios administrativos distintos.
// Desde la nueva llegada no se debe atravesar otro eje de circulación
// pública para alcanzar la posición anterior ni el punto de mira original.
function mismaCuadra(q,x,z){
 const u=x-q.x,v=z-q.z,l2=u*u+v*v
 assert.ok(l2>0)
 for(const s of red.segmentos){
  if(s===q.tramo.s||!paraAuto(s)&&!s.soloBus)continue
  const a=s.a.x-q.x,b=s.a.z-q.z,det=u*s.dz-v*s.dx
  const mensaje='Senza · otra vía pública entre llegada y destino '+s.id
  if(Math.abs(det)<1e-9){
   if(Math.abs(a*v-b*u)>1e-7)continue
   const t=a*u+b*v,T=t+s.l*(s.dx*u+s.dz*v)
   assert.ok(Math.max(t,T)<=0||Math.min(t,T)>l2,mensaje)
   continue
  }
  const t=(a*s.dz-b*s.dx)/det,l=(a*v-b*u)/det
  assert.ok(t<=0||t>1||l<0||l>s.l,mensaje)
 }
}
function accesoPublico(q,codigo,u,v){
 const f=puntoCalle(red,codigo)
 if(f)return f
 // Solo Senza tiene un código histórico perteneciente a una vía interna.
 assert.equal(q.residencia,1578104558)
 assert.equal(q.n,'Senza')
 assert.equal(codigo,'116245_761')
 const anterior=red.segmentos[116245],avance=76.1
 assert.ok(anterior.interno&&anterior.privado&&anterior.sinMotor&&anterior.sinPie)
 assert.ok(!paraAuto(anterior)&&!paraPeaton(anterior)&&avance<=anterior.l)
 const x=anterior.a.x+anterior.dx*avance,z=anterior.a.z+anterior.dz*avance
 const c=red.cerca(x,z,1,300)
 assert.ok(c&&paraAuto(c.s)&&paraPeaton(c.s))
 assert.equal(c.s.id,97603)
 assert.equal(c.s.nombre,'Calle 98')
 assert.equal(Math.round(c.l*10),757)
 assert.equal(q.tramo.s,c.s)
 assert.ok(Math.hypot(q.x-c.x,q.z-c.z)<=.051,'Senza lejos de la proyección pública')
 cerca(c.d,130.859,'Senza · distancia a la vía pública')
 assert.ok(ocupa(q.contorno,u,v,0),'Senza · punto de mira fuera del conjunto')
 mismaCuadra(q,x,z)
 mismaCuadra(q,u,v)
 traslados.push(q.residencia)
 return puntoCalle(red,'97603_757')
}
for(const [id,q] of red.residencias){
 const {x,z,a,contorno,edificio:b}=q
 const [,nombre,,codigo,u,v,p]=fichas.get(q.residencia)
 assert(q.id===id&&q.n===nombre&&q.aPie&&q.dir,id)
 finitos([x,z,a,q.elevacion,b.x,b.z,b.h,b.ancho,cota(x,z)],id)
 assert.deepEqual(contorno,Float32Array.from(p,t=>t/10),id)
 assert(contorno.length>=8&&Math.abs(area(contorno))>1,id)
 assert(red.cerca(x,z,1,7),id+' sin vía a menos de 7 m')
 assert(!red.agua(x,z)&&!ocupaPortico(x,z,.7,0)&&!obstaculos30(x,z,.7,0),id)
 const bloqueos=bloqueo(x,z,.7)
 assert.deepEqual(bloqueos,[],id+' con obstrucción en '+bloqueos)
 if(q.tramo){
  const f=accesoPublico(q,codigo,u,v)
  assert(f&&f.s===q.tramo.s,id)
  cerca(x,f.x,id);cerca(z,f.z,id);cerca(a,Math.atan2(u-x,z-v),id)
 }else manuales.push(id)
}
assert.deepEqual(traslados,[1578104558])
assert.deepEqual(manuales.sort(),['barcelona','brisas-del-mar','horizontes','montreal','residencia-948301982','residencia-968843054','tarragona'])
console.log('Accesos despejados',lista.length,'· en tramos',lista.length-manuales.length,'· manuales',manuales.length)
cache.clear()

const {x,z,dx,dz,lado}=portico
assert(!ocupaPortico(x,z,.7,1.8)&&ocupaPortico(x,z,.2,5)&&!ocupaPortico(x,z,.2,6))
for(const u of [-lado,lado])assert(ocupaPortico(x+u*dx,z+u*dz,.4,1.8),'Columna del pórtico abierta')

const modelos=[],totales={},osmRetirados=new Set(torres.flatMap(b=>b.reemplaza))
const claves=new Set(),brisas=construcciones[-7008]
assert.equal(osmRetirados.size,26)
assert.equal(red.sustituciones.size,osmRetirados.size)
assert.deepEqual(brisas.map(q=>[q[0],q[1],q[9]]),[[38688,4,1],[38688,4,2]])
for(const [k,m] of red.manzanas)for(const b of lotes(m)){
 assert(!osmRetirados.has(b.osm),'Persiste el edificio sustituido '+b.osm)
 const extra=k===-7008&&b.catastro===38688
 if(!b.perfil&&!b.pisosRevisados&&!extra)continue
 const id=identificador(b)
 assert(!claves.has(id),'Duplicado '+id)
 claves.add(id)
 const categoria=b.perfil||(extra?'lasBrisas':'revisados')
 totales[categoria]=(totales[categoria]||0)+1
 assert.equal(clave(b.x,b.z),k,String(id))
 finitos([b.x,b.z,b.w,b.d,b.a,b.h,b.pisos,nivel(b)],id)
 assert(b.w>0&&b.d>0&&b.h>0&&Number.isInteger(b.pisos)&&b.pisos>0,id)
 const altura=({garaje:11.4,salon:7.25,hileras:6.45})[b.perfil]??3.12*b.pisos
 cerca(b.h,altura,id)
 if(b.pisosRevisados)assert.equal(b.pisos,pisos[b.osm])
 if(extra){
  const q=brisas.find(p=>p[9]===b.pieza)
  assert.equal(b.pisos,q[1])
  cerca(b.x,q[2]*.1,id);cerca(b.z,q[3]*.1,id)
  assert.deepEqual(b.huella,Float32Array.from(q[8],v=>v*.1),id)
 }else if(b.catastro){
  const q=torres.find(p=>p.catastro===b.catastro&&p.pieza===b.pieza)
  assert(q&&q.pisos===b.pisos&&q.perfil===b.perfil,id)
  assert.deepEqual(b.huella,Float32Array.from(q.huella),id)
  assert.deepEqual(b.huecos,q.huecos.map(h=>Float32Array.from(h)),id)
  for(const osm of q.reemplaza)assert(red.sustituciones.has(osm),id)
 }
 modelos.push(b)
}
assert.deepEqual(totales,{barcelona:6,tarragona:8,montreal:2,secuencia:7,brisas:5,hileras:8,
 salon:1,garaje:1,horizontes:1,revisados:23,lasBrisas:2})
assert.equal(modelos.reduce((n,b)=>n+(b.casas??0),0),52)
console.log('Cuerpos',modelos.length,totales)

// El triángulo más amplio da un testigo interior incluso en plantas cóncavas.
// Validamos también la superficie total de los triángulos para detectar anillos dañados.
const T=await import(new URL('../three.module.min.js',raiz))
function testigo(id,p,huecos=[]){
 function anillo(q){
  finitos(q,id)
  assert(q.length>=6&&!(q.length%2),id)
  return Array.from({length:q.length/2},(_,j)=>new T.Vector2(q[j*2],q[j*2+1]))
 }
 const exterior=anillo(p),patios=huecos.map(anillo)
 const vertices=[...exterior,...patios.flat()]
 let mayor=0,suma=0,punto
 for(const t of T.ShapeUtils.triangulateShape(exterior,patios)){
  const [a,b,c]=t.map(i=>vertices[i])
  const s=Math.abs((b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x))*.5
  suma+=s
  if(s>mayor){
   mayor=s
   punto=[(a.x+b.x+c.x)/3,(a.y+b.y+c.y)/3]
  }
 }
 assert(mayor>.01,id)
 cerca(suma,Math.abs(area(p))-huecos.reduce((s,q)=>s+Math.abs(area(q)),0),id)
 return punto
}

const muestras=new Map()
let patios=0,nucleos=0
for(const b of modelos){
 const id=identificador(b),huecos=b.huecos??[]
 assert(area(b.huella)<0,id)
 const punto=testigo(id,b.huella,huecos)
 assert(ocupaEdificio(b,...punto,0,.1)&&ocupaEdificio(b,...punto,0,b.h-.1),id)
 assert(!ocupaEdificio(b,...punto,0,b.h+.1),id)
 assert(!ocupaEdificio(b,b.x+b.w+b.d+5,b.z,0,0),id)
 const libre=[],cubierto=[punto]
 for(const q of huecos){
  assert(area(q)>0,id)
  const centro=testigo(id,q)
  assert(ocupa(b.huella,...centro,0),id)
  for(const y of [0,b.h-.2])assert(!ocupaEdificio(b,...centro,.4,y),'Patio bloqueado '+id)
  assert(ocupaEdificio(b,(q[0]+q[2])/2,(q[1]+q[3])/2,.4,1),'Borde de patio abierto '+id)
  libre.push(centro)
  patios++
 }
 if(b.nucleo){
  const otra=modelos.find(q=>q!==b&&q.catastro===b.catastro)
  assert(otra&&!otra.nucleo&&otra.pisos===b.pisos,id)
  cerca(nivel(b),nivel(otra),id)
  const centro=testigo(id,b.nucleo)
  assert(!ocupa(b.huella,...centro,0)&&!ocupa(otra.huella,...centro,0),id)
  assert(ocupaEdificio(b,...centro,.2,0)&&ocupaEdificio(b,...centro,0,b.h-.01),id)
  assert(!ocupaEdificio(b,...centro,0,b.h+.01),id)
  cubierto.push(centro)
  nucleos++
 }
 muestras.set(b,{libre,cubierto})
}
assert.equal(patios,4)
assert.equal(nucleos,4)

// Three real. El lienzo nulo sustituye solo la rasterización de texturas.
const {crearFachadas}=await modulo('fachadas')
const ctx=new Proxy({measureText:t=>({width:String(t).length*7})},{get:(o,k)=>o[k]??(()=>ctx)})
globalThis.document={createElement:()=>({getContext:()=>ctx})}
const fachadas=crearFachadas(T)
for(const detalle of [true,false]){
 let vertices=0,triangulos=0
 for(const b of modelos){
  const id=identificador(b),escena=fachadas.crear([b],detalle)
  escena.updateMatrixWorld(true)
  const caja=new T.Box3().setFromObject(escena)
  const altura=caja.max.y-nivel(b)
  finitos([...caja.min.toArray(),...caja.max.toArray()],id)
  assert(caja.min.y<=nivel(b)+.01,id)
  if(b.perfil==='salon'||b.perfil==='hileras')assert(altura>b.h&&altura<b.h+4,id)
  else cerca(altura,b.h-(b.perfil==='tarragona'&&!b.nucleo?1.9:0),id)
  const {libre,cubierto}=muestras.get(b)
  function techo([x,z]){
   const rayo=new T.Raycaster(new T.Vector3(x,caja.max.y+2,z),new T.Vector3(0,-1,0))
   return rayo.intersectObject(escena,true).some(hit=>hit.point.y>nivel(b)+b.h/2)
  }
  for(const p of cubierto)assert(techo(p),'Falta cubierta en '+id)
  for(const p of libre)assert(!techo(p),'Patio tapado en '+id)
  escena.traverse(h=>{
   const g=h.geometry
   if(!g)return
   const n=g.attributes.position.count,indices=g.index?.count??n
   assert(n>0&&indices%3===0,id)
   for(const a of Object.values(g.attributes)){
    finitos(a.array,id)
    assert.equal(a.count,n,id)
   }
   if(g.index)assert(g.index.array.every(i=>i>=0&&i<n),id)
   vertices+=n
   triangulos+=indices/3
   g.dispose()
  })
 }
 console.log({detalle,vertices,triangulos,patios,nucleos})
}
fachadas.liberar()
