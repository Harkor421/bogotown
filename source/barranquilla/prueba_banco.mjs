// node source/barranquilla/prueba_banco.mjs [raíz del juego] · Node 20+ sin WebGL
import assert from 'node:assert/strict'
import {existsSync,readFileSync,readdirSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {gunzipSync} from 'node:zlib'
const raiz=process.argv[2]?pathToFileURL(resolve(process.argv[2])+'/'):
 new URL(existsSync(new URL('../../dist/barranquilla',import.meta.url))?'../../':'../../../',import.meta.url)
const dir=new URL('dist/barranquilla/',raiz),datos=new URL('datos/',dir)
const cargarJS=n=>import(new URL(n+'.js',dir))
const {cargar,lotes,celdas}=await cargarJS('geografia')
const {vistaBanco,bancoRepublica:id,escaleraBanco}=await cargarJS('bancoRepublica')
const {ocupaEdificio,silueta}=await cargarJS('retranqueos')
const {ocupa}=await cargarJS('huellas')
const {instalarTerreno,cota}=await cargarJS('terreno')
const {visita,codigo}=await cargarJS('visita')
instalarTerreno(JSON.parse(gunzipSync(readFileSync(new URL('terreno.bin',datos)))))
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(datos).filter(f=>f.endsWith('.bin')&&!f.startsWith('miniaturas'))
 .map(f=>[f.slice(0,-4),readFileSync(new URL(f,datos)).toString('base64')]))
const red=await cargar(()=>{})
delete globalThis.BAQ_DATOS
const vecinos=[]
celdas(vistaBanco.edificio.x,vistaBanco.edificio.z,300,k=>{
 for(const b of lotes(red.manzanas.get(k)))vecinos.push([k,b])
})
const bancos=vecinos.filter(([,b])=>b.osm===id)
assert.equal(bancos.length,1)
const [k,b]=bancos[0],p=b.huella,cy=cota(b.x,b.z)+b.y
const {abs,hypot,min,max}=Math
const puntos=q=>Array.from({length:q.length/2},(_,j)=>({x:q[2*j],z:q[2*j+1]}))
const bordes=q=>puntos(q).map((a,j,l)=>[a,l[(j+1)%l.length]])
const area=q=>.5*bordes(q).reduce((t,[a,b])=>t+a.z*b.x-a.x*b.z,0)
const det=(a,b,p)=>(b.x-a.x)*(p.z-a.z)-(b.z-a.z)*(p.x-a.x)
function distancia(p,a,b){
 const u=b.x-a.x,v=b.z-a.z,t=max(0,min(1,((p.x-a.x)*u+(p.z-a.z)*v)/(u*u+v*v||1)))
 return hypot(p.x-a.x-u*t,p.z-a.z-v*t)
}
function separacion([a,b],[c,d]){
 if(det(a,b,c)*det(a,b,d)<0&&det(c,d,a)*det(c,d,b)<0)return 0
 return min(distancia(a,c,d),distancia(b,c,d),distancia(c,a,b),distancia(d,a,b))
}
const lados=bordes(p)
function margen(t){
 if(ocupa(p,t[0].x,t[0].z,0))return 0
 return min(...lados.map(u=>separacion(t,u)))
}
const vias=red.segmentos.filter(s=>distancia(b,s.a,s.b)<160)
const calzada=vias.filter(s=>s.clase>=1&&s.clase<=4)
const cercaCalle=lista=>min(...lista.map(s=>margen([s.a,s.b])-s.an/2))
const otras=vecinos.map(r=>r[1]).filter(q=>q!==b&&q.huella&&hypot(b.x-q.x,b.z-q.z)<125+max(q.w,q.d))
const frente=visita(red,codigo(k,b))
assert.equal(b.planta310,7573)
assert.deepEqual([p.length,b.frente,b.pisos,b.h],[56,0,7,26.8])
assert.equal(b.retranqueos.length,2)
const [z1,z2]=b.retranqueos,[alto,bajo]=z1.anillos
assert.deepEqual([z1.y,z1.h,z2.y,z2.h],[11.62,13.25,13.25,26.8])
assert.deepEqual(z2.anillos,[alto])
const paso=Float32Array.from([3,4,25,26].flatMap(i=>[p[i*2],p[i*2+1]]))
const techos=[[z1.y,paso],[z1.h,bajo],[b.h,alto]]
assert(abs(area(p)-techos.reduce((s,[,q])=>s+area(q),0))<.001)
const lejano=lotes(red.manzanas.get(k),true,true).find(q=>q.osm===id)
const horizonte=silueta(lejano)
assert(horizonte.length===4&&horizonte.every(q=>[q.x,q.z,q.y,q.w,q.d,q.h].every(Number.isFinite)))
// El horizonte del motor referencia todas las alas al centro de la planta baja.
const alturaBase=q=>cota(q.baseX??q.x,q.baseZ??q.z)+(q.baseY||0)+(q.y||0)-cy
const coronas=horizonte.map(q=>alturaBase(q)+q.h)
for(const [i,h] of [11.62,13.25,13.25,26.8].entries()){
 assert(abs(coronas[i]-h)<.0001,'Altura de horizonte '+i)
 if(i)assert(abs(alturaBase(horizonte[i])-(i===3?13.25:11.62))<.0001)
}
const calzadaMin=cercaCalle(calzada),viaMin=cercaCalle(vias)
const otrosMin=min(...otras.map(q=>ocupa(q.huella,p[0],p[1],0)?0:min(...bordes(q.huella).map(margen))))
assert(min(calzadaMin,viaMin,otrosMin)>0)
assert(frente.aPie&&frente.x===vistaBanco.x&&frente.z===vistaBanco.z&&!red.agua(frente.x,frente.z))
const margenVisita=min(...calzada.map(s=>distancia(frente,s.a,s.b)-s.an/2))
assert(margenVisita>.85&&!ocupaEdificio(b,frente.x,frente.z,.7,0))
assert(!otras.some(q=>bordes(q.huella).some(e=>separacion(e,[frente,frente.mirar])<.4)))
const T=await import(new URL('../three.module.min.js',dir))
const {crearFachadas}=await cargarJS('fachadas')
const ctx=new Proxy({measureText:s=>({width:String(s).length*7})},{get:(o,k)=>o[k]??(()=>ctx)})
globalThis.document={createElement:()=>({getContext:()=>ctx})}
const fachadas=crearFachadas(T)
const rayo=new T.Raycaster()
function impacto(g,x,y,z,u=0,v=-1,w=0,limite=100){
 rayo.set(new T.Vector3(x,y,z),new T.Vector3(u,v,w));rayo.far=limite
 return rayo.intersectObject(g,true)[0]
}
function superficie(g,q,h){
 const nodos=new Set(puntos(q).map(p=>p.x+' '+p.z))
 let suma=0
 g.traverse(m=>{
  if(!m.isMesh)return
  const pos=m.geometry.attributes.position,ind=m.geometry.index.array
  const valida=i=>abs(pos.getY(i)-cy-h)<.0001&&nodos.has(pos.getX(i)+' '+pos.getZ(i))
  for(let j=0;j<ind.length;j+=3){
   const i=ind[j],k=ind[j+1],l=ind[j+2]
   if(!valida(i)||!valida(k)||!valida(l))continue
   const v=(pos.getZ(k)-pos.getZ(i))*(pos.getX(l)-pos.getX(i))-(pos.getX(k)-pos.getX(i))*(pos.getZ(l)-pos.getZ(i))
   assert(v>0)
   suma+=v/2
  }
 })
 return suma
}
// Recorre con mover() el trayecto a pie. Solo se excluyen el tráfico y
// los hitos independientes de las manzanas.
const {mover}=await cargarJS('dinamica')
const [a27,d27]=lados[27],L=hypot(d27.x-a27.x,d27.z-a27.z)
const ux=(d27.x-a27.x)/L,uz=(d27.z-a27.z)/L
const punto=(t,s)=>({x:a27.x+ux*(L-5.45+t)-uz*s,z:a27.z+uz*(L-5.45+t)+ux*s})
function caminar(){
 const p={tipo:'pie',x:frente.x,z:frente.z,v:0,y:0,piso:0,salto:0}
 const entorno={bloqueo:(x,z,r,h)=>[b,...otras].some(q=>
  ocupaEdificio(q,x,z,r,max(0,cota(x,z)+h-cota(q.x,q.z)-(q.y??0))))}
 const trafico={choque:()=>false}
 let salto=0,n=0,anterior=cota(p.x,p.z)
 for(const [tramo,destino] of [punto(0,4.55),punto(0,.36),punto(0,4.55)].entries()){
  const dx=destino.x-p.x,dz=destino.z-p.z,l=hypot(dx,dz)
  const pasos=Math.ceil(l/.05)
  p.a=Math.atan2(dx,-dz)
  for(let i=0;i<pasos;i++){
   mover(p,l/(3.25*pasos),{KeyW:1},entorno,trafico,()=>{})
   const y=cota(p.x,p.z)+p.y+escaleraBanco(p.x,p.z)
   salto=max(salto,abs(y-anterior));anterior=y;n++
  }
  assert(hypot(p.x-destino.x,p.z-destino.z)<.001,'Acceso obstruido')
  if(tramo===1)assert(anterior>cy+.4)
 }
 assert(salto<.18&&escaleraBanco(p.x,p.z)===0)
 return {pasos:n,salto}
}

function comprobarEscalera(g){
 const inicio=punto(0,4.20)
 const subida=(cy+.61-cota(inicio.x,inicio.z))/14
 const estadistica={muestras:0,diferencia:0,salto:0,subida,fin:[],via:Infinity}
 for(const lado of [-2.75,0,2.75]){
  let previo=cy+.61
  for(let j=0;j<14;j++)for(const t of [.03,.15,.27]){
   const {x,z}=punto(lado,j*.3+t),suelo=cota(x,z)
   const y=suelo+escaleraBanco(x,z),pieza=impacto(g,x,cy+1,z)?.point.y
   assert(Number.isFinite(pieza)&&abs(pieza-cy-.61+j*subida)<.001)
   estadistica.diferencia=max(estadistica.diferencia,abs(y-pieza))
   estadistica.salto=max(estadistica.salto,abs(previo-pieza))
   estadistica.muestras++
   previo=pieza
  }
  const pie=punto(lado,4.205),suelo=cota(pie.x,pie.z)
  assert.equal(escaleraBanco(pie.x,pie.z),0)
  const h=previo-suelo
  estadistica.fin.push(h)
  estadistica.salto=max(estadistica.salto,h)
  const y=impacto(g,pie.x-.1*uz,suelo+.01,pie.z+.1*ux,uz,0,-ux,.25)
  assert(y,'Base de la escalera flotante')
 }
 for(const t of [-3.26,3.26]){
  const limite=[punto(t,0),punto(t,4.2)]
  for(const s of vias)estadistica.via=min(estadistica.via,separacion(limite,[s.a,s.b])-s.an/2)
 }
 assert(estadistica.diferencia<.001&&estadistica.via>0&&estadistica.salto<.23)
 assert(estadistica.fin.every(h=>h>0))
 return estadistica
}
function comprobar(g,detalle){
 let triangulos=0
 g.updateMatrixWorld(true)
 g.traverse(m=>{
  if(!m.geometry)return
  const q=m.geometry
  for(const a of Object.values(q.attributes))assert(a.array.every(Number.isFinite))
  assert(q.index.array.every(i=>i<q.attributes.position.count))
  triangulos+=q.index.count/3
 })
 const muros=[],rasantes=[],errores=[]
 for(const [i,[a,d]] of lados.entries()){
  const L=hypot(a.x-d.x,a.z-d.z),dx=(d.x-a.x)/L,dz=(d.z-a.z)/L
  const n=Math.ceil(L/.4)
  for(let j=0;j<n;j++){
   const u=L*(j+.5)/n,x=a.x+dx*u,z=a.z+dz*u,h=cota(x,z)
   rasantes.push(h-cy)
   if(!impacto(g,x-dz*.11,h+.015,z+dx*.11,dz,0,-dx,.24))muros.push(i)
  }
 }
 const muestras=[]
 for(const [h,q] of techos){
  const m2=superficie(g,q,h)
  assert(abs(m2-area(q))<.001)
  let n=0
  const lados=bordes(q)
  for(let x=1541.5;x<1621;x++)for(let z=1395.5;z<1484;z++){
   if(!ocupa(q,x,z,0)||lados.some(([a,d])=>distancia({x,z},a,d)<.35))continue
   assert(ocupaEdificio(b,x,z,.2,h-.01)&&!ocupaEdificio(b,x,z,.2,h+.01))
   const y=impacto(g,x,cy+31,z)?.point.y-cy
   if(!(y>=h-.002&&y<=h+(q===bajo?1.87:.01)))errores.push([x,z,h,y])
   n++
  }
  muestras.push([h,n,m2])
 }
 assert(!muros.length,'Falta apoyo al suelo en los lados '+muros)
 assert(!errores.length,'Cubierta ausente o a otra altura '+JSON.stringify(errores.slice(0,3)))
 assert(muestras.every(([,n])=>n>300))
 console.log({detalle,triangulos,muestras,rayosSuelo:rasantes.length,
  suelo:[min(...rasantes),max(...rasantes)],escalera:comprobarEscalera(g)})
 g.traverse(m=>m.geometry?.dispose())
}
const volumen=techos.reduce((total,[h,q])=>total+area(q)*h,0)
const estratos=area(p)*z1.y+(area(alto)+area(bajo))*(z1.h-z1.y)+area(alto)*(b.h-z2.y)
assert(abs(volumen-estratos)<.001,'Solape o vacío en los tres cuerpos')
console.log({margenVisita,calzadaMin,viaMin,otrosMin,area:area(p),volumen,horizonte:coronas,recorrido:caminar()})
for(const detalle of [true,false])comprobar(fachadas.crear([b],detalle),detalle)
fachadas.liberar()
