// Node >=20. Ejecución desde la raíz del juego o con su ruta como argumento.
// node source/barranquilla/patios/prueba.mjs [ruta-al-juego]
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {gunzipSync} from 'node:zlib'

const raiz=process.argv[2]?pathToFileURL(resolve(process.argv[2])+'/'):new URL('../../../',import.meta.url)
const dist=new URL('dist/barranquilla/',raiz),datos=new URL('datos/',dist)
const modulo=nombre=>import(new URL(nombre+'.js',dist))
const {cargar,lotes}=await modulo('geografia')
const {instalarTerreno,cota}=await modulo('terreno')
const {ocupaEdificio}=await modulo('retranqueos')
const {ocupa}=await modulo('huellas')
const leer=n=>JSON.parse(gunzipSync(readFileSync(new URL(n+'.bin',datos))))
instalarTerreno(leer('terreno'))
const patios=leer('patios')
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(datos)
 .filter(f=>f.endsWith('.bin')&&!f.startsWith('miniaturas'))
 .map(f=>[f.slice(0,-4),readFileSync(new URL(f,datos)).toString('base64')]))
const red=await cargar(()=>{})
delete globalThis.BAQ_DATOS

const T=await import(new URL('../three.module.min.js',dist))
const {crearFachadas}=await modulo('fachadas')
// Se simula únicamente el lienzo de texturas, sin WebGL.
const ctx=new Proxy({measureText:t=>({width:String(t).length*7})},{get:(o,k)=>o[k]??(()=>ctx)})
globalThis.document={createElement:()=>({getContext:()=>ctx})}
const fachadas=crearFachadas(T)
const abs=Math.abs,max=Math.max,min=Math.min,hip=Math.hypot
const MAKRO=624138795
const pares=new Map()
for(const [k,m] of red.manzanas){
 const nuevos=lotes(m).filter(b=>b.planta310&&patios[b.osm])
 if(!nuevos.length)continue
 const previos=new Map(lotes({...m,patios:null}).map(b=>[b.osm,b]))
 for(const b of nuevos){
  const id=b.osm,base=previos.get(id)
  assert(!pares.has(id)&&base&&!base.planta310&&patios[id],String(id))
  pares.set(id,{base,b,k})
 }
}
assert.equal(pares.size,Object.keys(patios).length)
function area(p){
 let a=0
 for(let j=0,k=p.length-2;j<p.length;k=j,j+=2)a+=p[k]*p[j+1]-p[j]*p[k+1]
 return .5*a
}
const superficie=b=>-area(b.huella)-(b.huecos??[]).reduce((s,p)=>s+area(p),0)
function arista(p,j){
 const k=(j+2)%p.length,x=p[j],z=p[j+1],u=p[k],v=p[k+1]
 const dx=u-x,dz=v-z,L=hip(dx,dz)
 return {x,z,u,v,dx,dz,L,nx:-dz/L,nz:dx/L}
}
function distancia(p,x,z){
 let d=Infinity
 for(let j=0;j<p.length;j+=2){
  const k=(j+2)%p.length,dx=p[k]-p[j],dz=p[k+1]-p[j+1],u=x-p[j],v=z-p[j+1]
  const t=max(0,min(1,(u*dx+v*dz)/(dx*dx+dz*dz)))
  d=min(d,(u-t*dx)**2+(v-t*dz)**2)
 }
 return Math.sqrt(d)
}
// Los tramos del límite nuevo alejados del perímetro previo rodean entrantes.
function entradas(base,b){
 const p=b.huella,t=base.huella,grupos=[]
 let grupo
 for(let j=0;j<p.length;j+=2){
  const e=arista(p,j)
  if(distancia(t,e.x,e.z)<.002)grupo=null
  if(distancia(t,e.x+e.dx*.5,e.z+e.dz*.5)<.002){grupo=null;continue}
  if(!grupo){grupo=[];grupos.push(grupo)}
  grupo.push(e)
 }
 if(grupos.length>1&&distancia(t,p[0],p[1])>.002)grupos[0].unshift(...grupos.pop())
 return grupos
}

const {frenteDe}=await modulo('visita')
const {pasoBorde}=await modulo('terreno')
const errores={},datosError={}
function revisar(ok,tipo,id,dato){
 if(ok)return
 errores[tipo]=(errores[tipo]??0)+1
 if((datosError[tipo]??=[]).length<6)datosError[tipo].push([id,dato])
}
const estadistica={volumenes:pares.size,patios:0,entrantes:0,anclajes:0,frentesReindexados:0,
 areaAbierta:0,placasBase:0,placas:0,paredes:0,rayosSuelo:0,muestrasLibres:0,mallas:0,triangulos:0}
function aristas(q){
 const lista=[]
 for(let i=0;i<q.length;i+=2)lista.push(arista(q,i))
 return lista
}
// Busca un disco testigo con espacio a ambos lados de cada abertura. El punto
// debe estar en el volumen original y fuera del que recibe la malla nueva.
function muestra(base,b,grupo,patio){
 let mejor=-1,punto
 const p=patio||b.huella
 const probar=(x,z)=>{
  if(!ocupa(base.huella,x,z,0)||ocupa(p,x,z,0)!==!!patio)return
  const d=min(distancia(p,x,z),distancia(base.huella,x,z))
  if(d>mejor){mejor=d;punto=[x,z]}
 }
 for(const e of grupo){
  for(const t of [.5,.25,.75])for(const r of [.6,.9,1.5,2.5,.4,.15]){
   probar(e.x+t*e.dx+e.nx*r,e.z+t*e.dz+e.nz*r)
  }
 }
 if(punto&&mejor<.65){
  for(let paso=.6;paso>.004;paso*=.5)for(let i=0;i<5;i++){
   const [x,z]=punto
   for(const u of [-paso,0,paso])for(const v of [-paso,0,paso])probar(x+u,z+v)
   if(punto[0]===x&&punto[1]===z)break
  }
 }
 revisar(mejor>.4,'sin disco libre',b.osm,mejor)
 return punto
}
function nivel(b){
 let superior=-Infinity
 for(let i=0;i<b.huella.length;i+=2)superior=max(superior,cota(b.huella[i],b.huella[i+1]))
 return max(cota(b.x,b.z)+(b.y??0),superior-b.h+1.4)
}
const {celdas}=await modulo('geografia')
const cache=new Map()
function ocupanteAjeno(x,z,r,id,sinPatios=false){
 let vecino
 celdas(x,z,234+r,k=>{
  if(vecino)return
  if(!cache.has(k)){
   if(cache.size>48)cache.delete(cache.keys().next().value)
   cache.set(k,lotes(red.manzanas.get(k)))
  }
  for(const original of cache.get(k)){
   const b=sinPatios?pares.get(original.osm)?.base??original:original
   if(b.osm===id)continue
   const u=x-b.x,v=z-b.z
   if(max(abs(u),abs(v))>max(b.w,b.d)+r)continue
   const h=max(0,cota(x,z)-cota(b.x,b.z)-(b.y??0))
   const c=Math.cos(b.a),s=Math.sin(b.a)
   if(h<=b.h&&(b.huella?ocupaEdificio(b,x,z,r,h):abs(u*c-v*s)<b.w*.5+r&&abs(u*s+v*c)<b.d*.5+r)){
    vecino=b.osm??b.catastro
    return
   }
  }
 })
 return vecino
}
const origen=new URL('source/barranquilla/patios/',raiz)
const diagnostico=JSON.parse(readFileSync(new URL('diagnostico.json',origen)))
const filas=gunzipSync(readFileSync(new URL('patios.csv.gz',origen))).toString().trim().split(/\r?\n/)
const auditoria=new Map(filas.slice(1).map(linea=>{
 const campos=linea.split(',').map(Number)
 return [campos[0],campos]
}))
assert.equal(auditoria.size,filas.length-1)
assert.equal(auditoria.size,pares.size)
let sumaCSV=0,anclajesPrevios=0
const nuevosAnclajes=[],sucursales=[]
for(const [id,{base,b,k}] of pares){
 const [,cat,celda,,,antes,ahora,libre,huecos,entrantes,,,,,ancla]=auditoria.get(id)
 const [c,,ext,pat,n]=patios[id]
 assert(cat===c&&k===celda&&huecos===pat.length&&entrantes===n,String(id))
 const metros=q=>Float32Array.from(q,x=>x/1000)
 assert.deepEqual(b.huella,ext?metros(ext):base.huella)
 assert.deepEqual(b.huecos??[],pat.map(metros))
 // CSV en metros con milímetros en los vértices de la planta. Antes de
 // renderizar se redondea a Float32. Reconstruir los decimales del archivo.
 const original=Array.from(base.huella,v=>Math.round(10*v)/10)
 const inicial=-area(original)
 const actual=-(ext?area(ext)/1e6:area(original))-pat.reduce((ac,h)=>ac+area(h)/1e6,0)
 assert(abs(antes-inicial)<.001&&abs(ahora-actual)<.001&&abs(libre-inicial+actual)<.001,String(id))
 sumaCSV+=libre
 anclajesPrevios+=ancla
 const anclado=!!(b.censo||b.ficha?.nombre||b.numeracion||red.accesos.has(id))
 if(ancla)assert(anclado,'Falta anclaje '+id)
 if(anclado&&!ancla)nuevosAnclajes.push(id)
 if(base.sucursal||b.sucursal){
  assert(base.sucursal&&b.sucursal&&base.sucursal.osm===b.sucursal.osm,'Sucursal desplazada '+id)
  sucursales.push(id)
 }
}
assert.equal(anclajesPrevios,diagnostico.anclajes_preservados)
assert(abs(sumaCSV-diagnostico.area_abierta_m2)<.01)

const {visita,codigo,edificioEn}=await modulo('visita')
const {ocupaPortico}=await modulo('laderas')
const {obstaculos30}=await modulo('calle30')
const redInicial={...red,manzanas:new Map([...red.manzanas].map(([k,m])=>[k,{...m,patios:null}]))}
const accesos={explicitos:0,libres:0,reubicaciones:[],makro:null}
function obstaculo(x,z,r,sinPatios=false){
 return red.agua(x,z)||ocupaPortico(x,z,r,0)||obstaculos30(x,z,r,0)||ocupanteAjeno(x,z,r,0,sinPatios)
}
// La corrección peatonal de juego.js se comprueba frente a agua, edificios,
// pórtico y mobiliario de Calle 30. Quedan fuera tráfico e hitos independientes.
function comprobarAcceso(id,b,k){
 const clave=codigo(k,b),q=visita(red,clave),p=visita(redInicial,clave)
 assert(p&&q&&q.aPie&&q.id===p.id,String(id))
 assert([q.x,q.z,q.a,q.elevacion,q.mirar.x,q.mirar.z].every(Number.isFinite),String(id))
 assert(hip(q.x-p.x,q.z-p.z)<.001&&hip(q.mirar.x-p.mirar.x,q.mirar.z-p.mirar.z)<.001,
        'Se movió la visita '+id)
 assert(abs(Math.atan2(q.mirar.x-q.x,q.z-q.mirar.z)-q.a)<.0001,String(id))
 const acceso=red.accesos.get(id)
 if(acceso){
  assert.equal(acceso.frente,b.frenteAnterior??b.frente,id+' índice del acceso')
  if(id!==MAKRO)assert(hip(q.x-acceso.x,q.z-acceso.z)<.001,String(id))
  accesos.explicitos++
 }
 if(id===MAKRO){
  accesos.makro=[q.x,q.z,q.a,q.elevacion]
  assert(hip(q.x+4023.16,q.z+1662.23)<.01&&abs(q.elevacion+.118)<.001,'Vista de Makro')
  assert(!obstaculo(q.x,q.z,.86),id+' acceso')
 }
 const bloqueada=obstaculo(q.x,q.z,.7)
 if(!bloqueada){accesos.libres++;return}
 revisar(!acceso&&obstaculo(q.x,q.z,.7,true),'obstrucción de acceso',id,bloqueada)
 for(let i=2;i<60;i+=2){
  const c=red.cerca(q.x+i*Math.sin(i),q.z+i*Math.cos(i),1,40)
  if(c&&!obstaculo(c.x,c.z,.9)){
   accesos.reubicaciones.push([id,Math.round(hip(c.x-q.x,c.z-q.z)*100)/100])
   return
  }
 }
 revisar(false,'acceso sin salida',id,bloqueada)
}

function preparar(base,b){
 const id=b.osm,p=b.huella,fr=frenteDe(b),antes=frenteDe(base)
 const e=arista(p,b.frente*2),f=arista(base.huella,base.frente*2)
 const [cat,frente,ext,pat,ent]=patios[id]
 assert(b.planta310===cat&&b.frente===frente&&b.entrantes===ent,String(id))
 assert.equal(b.huecos?.length??0,pat.length)
 assert.equal(!!ext,!!ent)
 for(const k of ['x','z','w','d','h','a','pisos','tipo'])assert.equal(b[k],base[k],id+' '+k)
 if(b.frente!==base.frente)estadistica.frentesReindexados++
 const d=max(hip(e.x-f.x,e.z-f.z),hip(e.u-f.u,e.v-f.v),hip(fr.x-antes.x,fr.z-antes.z))
 revisar(d<.002,'frente',id,d)
 if(b.censo||b.ficha?.nombre||b.numeracion||red.accesos.has(id))estadistica.anclajes++
 const delta=superficie(base)-superficie(b)
 revisar(delta>0&&superficie(b)>=.7149*superficie(base),'area',id,delta)
 estadistica.areaAbierta+=delta
 const vacios=[],nuevas=entradas(base,b)
 revisar(nuevas.length===ent,'número de entrantes',id,[nuevas.length,ent])
 estadistica.entrantes+=nuevas.length
 for(const g of nuevas)vacios.push(muestra(base,b,g))
 for(const q of b.huecos??[]){
  assert(area(q)>0,String(id))
  estadistica.patios++
  vacios.push(muestra(base,b,aristas(q),q))
 }
 assert(area(p)<0&&p.every(Number.isFinite),String(id))
 for(const [x,z] of vacios){
  revisar(ocupaEdificio(base,x,z,0,1),'muestra ajena a la huella previa',id,[x,z])
  for(const y of [0,b.h*.5,b.h-.01])revisar(!ocupaEdificio(b,x,z,.4,y),'colisión en abertura',id,[x,z,y])
  const vecino=ocupanteAjeno(x,z,.4,id)
  revisar(!vecino,'vecino bloquea la abertura',id,[x,z,vecino])
  revisar(!edificioEn(red,cache,x,z),'mapa ocupa abertura',id,[x,z])
  estadistica.muestrasLibres++
 }
 for(const q of [p,...(b.huecos??[])])for(const t of aristas(q)){
  const x=t.x+t.dx*.5,z=t.z+t.dz*.5
  revisar(t.L>=.30,'arista breve',id,t.L)
  revisar(ocupaEdificio(b,x,z,.1,1)&&!ocupaEdificio(b,x,z,.1,b.h+.01),'borde sin colisión',id,[x,z])
 }
 return vacios
}
const rayo=new T.Raycaster()
function alcanza(g,x,y,z,dx,dy,dz,limite){
 rayo.set(new T.Vector3(x,y,z),new T.Vector3(dx,dy,dz))
 rayo.near=0;rayo.far=limite
 return rayo.intersectObject(g,true).length>0
}
function cubierta(escena,b,altura){
 // La cubierta comparte vértices de los anillos originales. Las viseras a
 // su misma altura se distinguen por los vértices ajenos al perímetro.
 const puntos=new Set()
 for(const q of [b.huella,...(b.huecos??[])])for(let j=0;j<q.length;j+=2)puntos.add(q[j]+' '+q[j+1])
 let areaReal=0
 escena.traverse(m=>{
  if(!m.isMesh)return
  const g=m.geometry,ind=g.index?.array,p=g.attributes.position
  const anillo=i=>puntos.has(p.getX(i)+' '+p.getZ(i))
  for(let i=0;i<(ind?.length??p.count);i+=3){
   const a=ind?ind[i]:i,c=ind?ind[i+1]:i+1,d=ind?ind[i+2]:i+2
   if(abs(p.getY(a)-altura)>.0001||abs(p.getY(c)-altura)>.0001||abs(p.getY(d)-altura)>.0001)continue
   if(!anillo(a)||!anillo(c)||!anillo(d))continue
   const area=(p.getZ(c)-p.getZ(a))*(p.getX(d)-p.getX(a))-(p.getX(c)-p.getX(a))*(p.getZ(d)-p.getZ(a))
   revisar(area>=0,'triángulo de cubierta invertido',b.osm,area)
   areaReal+=area*.5
  }
 })
 return areaReal
}
// Cada tramo sobre los triángulos del terreno es lineal. Sus extremos
// contienen los mínimos exactos, además del punto medio usado como testigo.
function suelo(escena,b,cy){
 for(const q of [b.huella,...(b.huecos??[])])for(const e of aristas(q)){
  const {x,z,dx,dz,nx,nz,L}=e
  const paso=pasoBorde(x,z,dx,dz)
  const fracciones=[0,.5,1]
  for(const [p,d] of [[x,dx],[z,dz],[x+z,dx+dz]]){
   for(let s=paso*(Math.floor(min(p,p+d)/paso)+1);s<max(p,p+d);s+=paso)fracciones.push((s-p)/d)
  }
  let pie=Infinity,t=0
  for(const u of fracciones){
   const y=cota(x+dx*u,z+dz*u)
   if(y<pie){pie=y;t=u}
  }
  estadistica.paredes++
  for(const u of [.5,max(.05/L,min(1-.05/L,t))]){
   const X=x+dx*u,Z=z+dz*u,H=cota(X,Z)
   const toca=alcanza(escena,X+nx*.1,H+.012,Z+nz*.1,-nx,0,-nz,.2)
   revisar(toca,'hueco al pie',b.osm,[X,Z,H,cy,q===b.huella])
   estadistica.rayosSuelo++
  }
 }
}
// La nave de Makro puede tener cubierta propia. Se prueba por proyección de
// rayos en una malla de 1 m, sin presuponer material ni teselación de la nave.
function comprobarMakro(escena,b,cy,vacios,detalle){
 const {base,k}=pares.get(MAKRO)
 // De la visita pública hasta el eje de las puertas, situado a 27,4 m
 // del extremo occidental del frente de 92,58 m descrito en makro.js.
 const q=visita(red,codigo(k,b)),e=arista(b.huella,2*b.frente)
 const X=e.x+e.dx*27.4/92.58,Z=e.z+e.dz*27.4/92.58
 const u=X-q.x,v=Z-q.z,L=hip(u,v)
 if(detalle){
  for(let d=0;d<L-1;d+=.25)assert(!obstaculo(q.x+u*d/L,q.z+v*d/L,.4),'Paso hacia Makro')
  accesos.pasoMakroMetros=Math.round(100*(L-1))/100
 }
 const ojos=cota(q.x,q.z)+1.63
 for(const nivel of [1.2,1.6,2.]){
  const h=cota(X,Z)+nivel-ojos,d=hip(u,v,h)
  rayo.set(new T.Vector3(q.x,ojos,q.z),new T.Vector3(u/d,h/d,v/d))
  rayo.near=0;rayo.far=d+.1
  const cruce=rayo.intersectObject(escena,true)[0]
  revisar(cruce&&abs(cruce.distance-d)<.5,'Marquesina obstruye la puerta de Makro',b.osm,[nivel,d,cruce?.distance])
 }
 const caja=new T.Box3().setFromObject(escena)
 const techo=caja.max.y+1
 let dentro=0,fuera=0
 const toca=(x,z)=>alcanza(escena,x,techo,z,0,-1,0,techo-cy-b.h*.5)
 const bordes=aristas(base.huella)
 const xs=bordes.map(e=>e.x),zs=bordes.map(e=>e.z)
 for(let x=Math.floor(min(...xs))+.5;x<max(...xs);x++)
 for(let z=Math.floor(min(...zs))+.5;z<max(...zs);z++){
  if(!ocupa(base.huella,x,z,0)||distancia(b.huella,x,z)<.4)continue
  const interior=ocupa(b.huella,x,z,0)
  if(interior)dentro++;else fuera++
  revisar(ocupaEdificio(b,x,z,.35,1)===interior,'Makro colisión',b.osm,[detalle,x,z])
  revisar(toca(x,z)===interior,'Makro cubierta',b.osm,[detalle,x,z])
 }
 for(const [x,z] of vacios)revisar(!toca(x,z),'Makro entrante',b.osm,[detalle,x,z])
 assert(dentro>12000&&fuera>10,'Muestreo insuficiente de Makro')
 estadistica[detalle?'makroDetalle':'makroDistancia']={dentro,fuera,area:superficie(b)}
}

function render(b,detalle,vacios,anterior=false){
 const id=b.osm,escena=fachadas.crear([b],detalle)
 escena.updateMatrixWorld(true)
 const cy=nivel(b),altura=cy+b.h
 let placa=null
 escena.traverse(m=>{
  const g=m.geometry
  if(!g)return
  const p=g.attributes.position,n=p.count
  for(const a of Object.values(g.attributes))assert(a.array.every(Number.isFinite),id+' geometría')
  if(g.index)assert(g.index.array.every(i=>i<n),id+' índices')
  if(m.name==='Barranquilla · numeración de puertas'){
   placa=[Array.from(p.array),Array.from(g.attributes.uv.array)]
   estadistica[anterior?'placasBase':'placas']++
  }
  estadistica.mallas++
  estadistica.triangulos+=(g.index?.count??n)/3
 })
 const m2=cubierta(escena,b,altura)
 revisar(abs(m2-superficie(b))<.003,'área de techo',id,[detalle,anterior,m2,superficie(b),altura])
 for(const [x,z] of vacios){
  const toca=alcanza(escena,x,altura+6,z,0,-1,0,b.h+6.5)
  revisar(toca===anterior,anterior?'sin cubierta previa':'apertura tapada',id,[detalle,x,z])
 }
 if(!anterior&&detalle)suelo(escena,b,cy)
 if(id===MAKRO&&!anterior)comprobarMakro(escena,b,cy,vacios,detalle)
 escena.traverse(m=>m.geometry?.dispose())
 return placa
}
for(const [id,{base,b,k}] of pares){
 comprobarAcceso(id,b,k)
 const vacios=preparar(base,b)
 const placaInicial=render(base,true,vacios,true)
 const placa=render(b,true,vacios)
 try{assert.deepEqual(placa,placaInicial)}catch{revisar(false,'numeración de puerta',id)}
 render(b,false,vacios)
}
fachadas.liberar()
assert.equal(estadistica.volumenes,diagnostico.volumenes)
assert.equal(estadistica.volumenes,1990)
assert.equal(estadistica.placasBase,460)
assert(pares.has(MAKRO))
assert.equal(accesos.libres+accesos.reubicaciones.length,pares.size)
assert(accesos.explicitos>=14)
assert(sucursales.length>=3)
assert.equal(estadistica.patios,diagnostico.patios)
assert.equal(estadistica.entrantes,diagnostico.entrantes)
assert.equal(estadistica.muestrasLibres,diagnostico.entrantes+diagnostico.patios)
assert.equal(estadistica.placasBase,estadistica.placas)
console.log({...estadistica,anclajesPrevios,nuevosAnclajes,sucursales})
console.log(JSON.stringify({accesos}))
if(Object.keys(errores).length){
 console.log(JSON.stringify({errores,datosError},null,1))
 process.exitCode=1
}
