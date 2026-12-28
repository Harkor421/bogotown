// node generar.mjs [ruta_al_juego] [carpeta_de_salida]
import {writeFileSync} from 'node:fs'
import {pathToFileURL,fileURLToPath} from 'node:url'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'
const aqui=fileURLToPath(new URL('.',import.meta.url))
const juego=resolve(process.argv[2]||resolve(aqui,'juego')),salida=resolve(process.argv[3]||aqui)
const modulo=m=>import(pathToFileURL(resolve(juego,'dist',m)).href)
const T=await modulo('three.module.min.js')
const {portal}=await modulo('barranquilla/portal.js'),{viva}=await modulo('barranquilla/viva.js')
const {comerciosPortal}=await modulo('barranquilla/portalInterior.js'),{comerciosViva}=await modulo('barranquilla/vivaInterior.js')
const {min,max,abs,floor,hypot,atan2,cos,sin}=Math
const pie=1.60,vec=(x,y,z)=>new T.Vector3(x,y,z),red=(x,d=3)=>Number(x.toFixed(d))
// Extraer las caras impresas. En Viva la textura incluye toda la vitrina,
// salvo el puesto de 302Z, que usa solamente la banda del anuncio.
function carteles(centro,grupo,n){
 const portal=centro==='portal',m=grupo.getObjectByName(portal?'Plazoleta · letreros':'Atrio · tiendas')
 const {position:p,uv}=m.geometry.attributes,F=Math.ceil(n/4)
 const lista=Array.from({length:n},()=>[])
 assert(p.count===uv.count&&p.count%4===0)
 for(let i=0;i<p.count;i+=4){
  const A=vec().fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld)
  const B=vec().fromBufferAttribute(p,i+1).applyMatrix4(m.matrixWorld)
  const C=vec().fromBufferAttribute(p,i+2).applyMatrix4(m.matrixWorld)
  const u=uv.getX(i),v=uv.getY(i),U=uv.getX(i+2),V=uv.getY(i+2)
  const fila=floor((1-(v+V)*.5)*F),col=floor((u+U)*2),id=fila*4+col
  assert(id<n&&U>u&&V>v)
  const H=portal?128:144,W=portal?512:320
  const bloque=(x,y)=>A.clone().lerp(B,((col+x/W)/4-u)/(U-u))
    .setY(A.y+(C.y-A.y)*(1-(fila+y/H)/F-v)/(V-v))
  const ancho=A.distanceTo(B),lado=B.clone().sub(A).normalize(),normal=vec(-lado.z,0,lado.x)
  // Centro útil de la banda, evitando el número a la izquierda en Viva
  // y la franja inferior de los identificadores en Portal.
  const [cx,cy,rx,ry]=portal?[256,43.5,236,33]:[174,14,112,9]
  // Un mismo módulo puede tener varias caras visibles (islas).
  lista[id].push({A,B,C,ancho,lado,normal,m,i,id,objetivo:(s=0,t=0)=>bloque(cx+s*rx,cy+t*ry)})
 }
 assert(lista.every(a=>a.length))
 return lista
}
// Índice de triángulos en coordenadas mundiales para filtrar candidatos.
// La comprobación final utiliza las mallas completas y el Raycaster de Three.
function escena(grupo){
 const mallas=[],triangulos=[],r=new T.Raycaster(),hit=vec(),dir=vec()
 grupo.traverse(m=>{
  if(!m.isMesh||!m.visible)return
  mallas.push(m)
  const g=m.geometry,idx=g.index?.array,pos=g.attributes.position
  const cristal=m.material.transparent&&m.material.opacity<.5
  for(let j=0;j<(m.isInstancedMesh?m.count:1);j++){
   const M=m.matrixWorld.clone()
   if(m.isInstancedMesh){const v=new T.Matrix4();m.getMatrixAt(j,v);M.multiply(v)}
   const pts=Array.from({length:pos.count},(_,k)=>vec().fromBufferAttribute(pos,k).applyMatrix4(M))
   for(let k=0;k<(idx?.length||pos.count);k+=3){
    const a=pts[idx?idx[k]:k],b=pts[idx?idx[k+1]:k+1],c=pts[idx?idx[k+2]:k+2]
    if(max(a.y,b.y,c.y)<pie-.01)continue
    const centro=vec().add(a).add(b).add(c).multiplyScalar(1/3)
    triangulos.push({a,b,c,cristal,centro})
   }
  }
 })
 function rama(ts){
  const caja=new T.Box3()
  for(const {a,b,c} of ts)caja.expandByPoint(a).expandByPoint(b).expandByPoint(c)
  if(ts.length<16)return {caja,ts}
  const tam=caja.getSize(vec()),k=tam.x>=tam.y&&tam.x>=tam.z?'x':tam.y>tam.z?'y':'z'
  ts.sort((a,b)=>a.centro[k]-b.centro[k])
  return {caja,L:rama(ts.slice(0,ts.length>>1)),R:rama(ts.slice(ts.length>>1))}
 }
 const raiz=rama(triangulos)
 let estado,limite
 function probar({caja,ts,L,R}){
  const {ray}=r
  if(!estado||!ray.intersectBox(caja,hit)||hit.distanceToSquared(ray.origin)>limite&&!caja.containsPoint(ray.origin))return
  if(!ts){probar(L);probar(R);return}
  for(const {a,b,c,cristal} of ts)if(ray.intersectTriangle(a,b,c,false,hit)){
   const d=hit.distanceToSquared(ray.origin)
   if(d<=limite&&d>.0001){
    estado=cristal?1:0
    if(!estado)return
   }
  }
 }
 function visibilidad(P,Q){
  r.set(P,dir.subVectors(Q,P).normalize());estado=2
  limite=(Q.distanceTo(P)-.0001)**2;probar(raiz)
  return estado
 }
 function verificar(P,Q,b){
  r.set(P,dir.subVectors(Q,P).normalize());r.near=.01;r.far=P.distanceTo(Q)+.01
  const cortes=r.intersectObjects(mallas,false)
  let cristal=false
  for(const c of cortes){
   if(c.object===b.m&&floor(c.faceIndex/2)===b.i/4)return cristal?1:2
   if(c.object.material.transparent&&c.object.material.opacity<.5){cristal=true;continue}
   return 0
  }
  return 0
 }
 return {visibilidad,verificar}
}
// 13 puntos repartidos en el centro y los extremos de la zona de tinta.
// 2 = sin obstáculo, 1 = solo vidrio translúcido, 0 = tapado.
const recuadro=[[0,0],[-.25,0],[.25,0],[-.5,0],[.5,0],[0,-.65],[0,.65],
 [-.78,0],[.78,0],[-.5,-.65],[.5,-.65],[-.5,.65],[.5,.65]]
const prioridades=[8,5,5,3,3,5,5,1,1,2,2,2,2]
function buscar(carteles,entorno,motor,fino=false){
 const {visibilidad,verificar}=motor
 const candidatos=[]
 for(const b of carteles){
  const O=b.objetivo(),{lado,normal,ancho}=b,alto=O.y>6
  const ideal=max(4.1,ancho*1.24),paso=fino ? .184 : alto ? .62 : .63
  const fondo=fino?(alto?34:19):alto?35:max(9,ideal*1.32)
  for(let d=1.85;d<=fondo;d+=paso){
   // Cámara frontal preferida. En los balcones se mira por los huecos de la losa.
   const amplitud=floor(min(fino?(alto?58:18):alto?28:7,d*(fino?2.72:alto?1.53:.915))/paso)
   for(let k=-amplitud;k<=amplitud;k++){
    const x=red(O.x+normal.x*d+lado.x*k*paso),z=red(O.z+normal.z*d+lado.z*k*paso)
    if(!entorno.dentro(x,z)||entorno.bloqueo(x,z,.7,0))continue
    const P=vec(x,pie,z),D=P.distanceTo(O),L=hypot(O.x-x,O.z-z)
    const elevacion=red(.05-(O.y-pie)/L,6)
    if(elevacion< -1.784||elevacion>1.03)continue
    const centro=visibilidad(P,O)
    if(!centro)continue
    const frente=d/L,angular=atan2(ancho*frente*.5,D)*2
    const calidad=100-32*abs(angular-.695)-45*(1-frente)-min(2,abs(elevacion))*9-(centro===1?44:0)-max(0,D-32)*.65
    const camara={x,z,a:red(atan2(O.x-x,z-O.z),6),elevacion}
    candidatos.push({P,b,camara,calidad})
   }
  }
 }
 candidatos.sort((a,b)=>b.calidad-a.calidad)
 let mejor=null
 for(const c of candidatos){
  if(mejor&&mejor.puntos>=c.calidad)break
  const {P,b}=c
  let puntos=c.calidad,visibles=1
  for(let i=1;i<recuadro.length;i++){
   const v=visibilidad(P,b.objetivo(...recuadro[i]))
   if(v)visibles++
   puntos-=prioridades[i]*(v===2?0:v===1?.52:4)
   if(mejor&&mejor.puntos>=puntos)break
  }
  if(visibles>=7&&(!mejor||puntos>mejor.puntos))mejor={...c,puntos}
 }
 if(!mejor)return fino?null:buscar(carteles,entorno,motor,true)
 const {P,b,camara}=mejor
 const vistos=recuadro.map(q=>verificar(P,b.objetivo(...q),b))
 assert(vistos[0]>0&&vistos.filter(Boolean).length>=7)
 assert(entorno.dentro(camara.x,camara.z)&&!entorno.bloqueo(camara.x,camara.z,.7,0))
 const R=vec(sin(camara.a),.05-camara.elevacion,-cos(camara.a)).normalize()
 const tope=R.multiplyScalar(P.distanceTo(b.objetivo())).add(P)
 assert(verificar(P,tope,b)===vistos[0])
 const ficha={camara,centro:vistos[0],libres:vistos.filter(q=>q===2).length,visibles:vistos.filter(Boolean).length,altura:red(b.objetivo().y),puntos:red(mejor.puntos),distancia:red(P.distanceTo(b.objetivo())),muestras:vistos.join('')}
 if(!fino&&(ficha.visibles<13||ficha.libres<8)){
  const otra=buscar(carteles,entorno,motor,true)
  if(otra&&otra.puntos>ficha.puntos)return otra
 }
 return ficha
}
const puestos={},informe=[]
for(const [centro,crear,tiendas] of [['portal',portal,comerciosPortal],['viva',viva,comerciosViva]]){
 const g=crear(T);g.updateMatrixWorld(true)
 const caras=carteles(centro,g,tiendas.length),s=escena(g)
 puestos[centro]=caras.map((paneles,i)=>{
  const registro=buscar(paneles,g.userData,s)
  const [numero,nombre]=tiendas[i]
  informe.push([centro,i,numero,nombre,registro])
  console.log(centro,i,nombre,registro?[registro.centro,registro.libres,registro.visibles,registro.camara.elevacion]:'sin vista')
  return registro?.camara??null
 })
}
const js=['// Generado con generar.mjs. Orden de comerciosPortal y comerciosViva.','export const puestosAtrio={']
for(const [centro,lista] of Object.entries(puestos)){
 js.push(' '+centro+':[')
 for(const [i,p] of lista.entries()){
  const [codigo,nombre]=(centro==='portal'?comerciosPortal:comerciosViva)[i]
  js.push('  '+JSON.stringify(p)+', // '+i+' · '+codigo+' · '+nombre)
 }
 js.push(' ],')
}
js.push('}','')
writeFileSync(resolve(salida,'puestosAtrio.js'),js.join('\n'))
writeFileSync(resolve(salida,'prueba.json'),JSON.stringify(informe,null,1))
