import {volumenesNorte} from '../../../dist/barranquilla/volumenesNorte.js'
// Prueba de anclaje al POT, sustitución visual y construcción de las
// instancias de Villa Santos. Se ejecuta con Node 20 o posterior.
import {Raycaster,Vector3,PerspectiveCamera} from '../../../dist/three.module.min.js'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'
import {indiceBarrios} from '../../../dist/barranquilla/barrios.js'
import {cargar,lotes,celdas} from '../../../dist/barranquilla/geografia.js'
import {ocupa} from '../../../dist/barranquilla/huellas.js'
import {villaFotos} from '../../../dist/barranquilla/villaFotos.js'
const datos=new URL('../../../dist/barranquilla/datos/',import.meta.url)
const leer=f=>readFileSync(new URL(f,datos))
const json=f=>JSON.parse(gunzipSync(leer(f+'.bin')))
instalarTerreno(json('terreno'))
const pot=json('barrios')
const barrio=indiceBarrios(pot.lista||pot)
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(datos)
 .filter(f=>f.endsWith('.bin')&&!f.startsWith('miniaturas'))
 .map(f=>[f.slice(0,-4),leer(f).toString('base64')]))
const red=await cargar(()=>{})
delete globalThis.BAQ_DATOS
const franjas=new Map()
function enPunto(x,z,r){
 const ids=[]
 celdas(x,z,220,k=>{
  if(!franjas.has(k))franjas.set(k,lotes(red.manzanas.get(k)))
  for(const b of franjas.get(k)){
   if(b.huella&&ocupa(b.huella,x,z,r))ids.push(b.osm??b.catastro)
  }
 })
 return ids
}

const registros={
 'villa-skorpio':[751540776],
 'villa-alameda-towers':[674278639,674278642],
 'villa-alameda-100':[751892514,751877389],
 'villa-la-ria':[676318919,676318917],
 'villa-onix':[751884088],
 'villa-luxor':[703270352],
 'villa-sunset-100':[751540779,751540778]
}
assert.deepEqual(villaFotos.map(v=>v.id).sort(),Object.keys(registros).sort())
globalThis.document={createElement(){return {getContext(){return {
 createLinearGradient(){return {addColorStop(){}}},fillRect(){},moveTo(){},quadraticCurveTo(){},stroke(){},
 save(){},translate(){},beginPath(){},rect(){},clip(){},restore(){},fillText(){}
}}}}}
const galerias48=[new Map(),new Map()]
let total=0
for(const v of villaFotos){
 const {x,z,id,a,radio}=v
 assert.equal(red.norte.get(id)?.n,v.n,id)
 assert.equal(barrio(x,z),'Villa Santos',id)
 assert.ok(red.cerca(x,z,1,7)&&!red.agua(x,z),id)
 assert.ok(!red.solidosNorte(x,z,.71,0)&&!red.sectores.bloqueo(x,z,.71,0,'pie'),id)
 assert.deepEqual(enPunto(x,z,.71),[],id)
 assert.ok([x,z,cota(x,z),a,v.elevacion].every(Number.isFinite),id)
 assert.equal(new URL(v.fuente).protocol,'https:')
 if(v.residenciaPropia)assert.equal(red.residencias.get('residencia-'+v.residenciaPropia)?.accesoPropio,true,id)
 if(v.desnivel){
  const cotas=v.ocultar.map(([x,z])=>cota(x,z))
  for(const [j,y] of cotas.entries())assert.ok(Math.abs(y-cotas[0]-v.desnivel[j])<.025,'desnivel de '+id)
 }
 const edificios=registros[id]
 assert.deepEqual(v.ocultar.map(([u,w])=>{
  const ids=enPunto(u,w,.024)
  assert.equal(ids.length,1,id)
  assert.equal(barrio(u,w),'Villa Santos',id)
  assert.ok([...red.reemplazosNorte.values()].some(s=>s.has('o'+ids[0])),id)
  return ids[0]
 }),edificios)
 // El rayo de la cámara debe alcanzar la manzana correcta antes de otra construcción.
 let hit=[]
 for(let l=.25;l<75&&!hit.length;l+=.25)hit=enPunto(x+l*Math.sin(a),z-l*Math.cos(a),.15)
 assert.ok(hit.some(k=>edificios.includes(k)),id+' · obstrucción '+hit)
 const cantidad=[]
 for(const detalle of [false,true]){
  let n=0,textos=0
  const cuerpos=[],centros=[]
  for(let i=Math.floor((x-radio)/256);i<=Math.floor((x+radio)/256);i++)
  for(let j=Math.floor((z-radio)/256);j<=Math.floor((z+radio)/256);j++){
   const d=tallerUrbano(i,j,detalle)
   v.dibujar(d)
   for(const obj of d.terminar().children){
    if(obj.isInstancedMesh){
     assert.ok(obj.instanceMatrix.array.every(Number.isFinite))
     assert.ok(obj.instanceColor.array.every(Number.isFinite))
     n+=obj.count
     cuerpos.push(obj)
    }else{
     assert.ok(obj.geometry.attributes.position.array.every(Number.isFinite))
     const p=obj.geometry.attributes.position
     if(obj.name==='Piso de galería')continue
     textos+=p.count/4
     for(let k=0;k<p.count;k+=4){
      const u=new Vector3().fromBufferAttribute(p,k),m=new Vector3().fromBufferAttribute(p,k+2)
      centros.push(u.add(m).multiplyScalar(.5))
     }
    }
   }
  }
  assert.ok(detalle?textos>0:!textos,id)
  if(detalle){
   const ojo=new Vector3(x,cota(x,z)+1.65,z)
   // Umbral de composición. Al menos un rótulo a menos de 17° del eje
   // horizontal y 21° del vertical con un rayo libre hasta su centro.
   const visible=centros.some(p=>{
    const dir=p.clone().sub(ojo),l=dir.length()
    if(Math.cos(Math.atan2(dir.x,-dir.z)-a)<Math.cos(17*Math.PI/180))return false
    if(Math.abs(Math.asin(dir.y/l)+v.elevacion)>21*Math.PI/180)return false
    return !new Raycaster(ojo,dir.normalize(),.1,l-.005).intersectObjects(cuerpos,false).length
   })
   assert.ok(visible,id+' · rótulo oculto')
  }
  if(['villa-alameda-100','villa-alameda-towers','villa-sunset-100'].includes(id))galerias48[+detalle].set(id,cuerpos)
  cantidad.push(n)
 }
 assert.ok(cantidad[0]>50&&cantidad[0]<cantidad[1]&&cantidad[1]<1550,id)
 total+=cantidad[1]
 console.log(id,edificios.join(' + '),cantidad.join(' / '))
}
assert.ok(total<5900)
console.log('Instancias cercanas',total)

// Alameda 100-46. El contorno anterior atravesaba el vaso del patio.
// Revisar ambos lados largos y las cabeceras con el radio de un peatón.
{
 const q=red.norte.get('villa-alameda-100')
 const [X,Z]=q.perspectivas[0].origen,a=-.539162,C=Math.cos(a),S=Math.sin(a)
 assert.deepEqual(q.perspectivas.map(t=>t.vista),['piscina','terraza','calle-100','torre-100','balcones-48','patio-48'])
 for(let j=0;j<100;j++){
  const t=j/99
  for(const s of [-1,1])for(const [u,v] of [[2.205+9.004*s,4.198*(t-.5)],[2.205+18.008*(t-.5),2.099*s]]){
   const x=X+u*C+v*S,z=Z-u*S+v*C
   assert.ok(!enPunto(x,z,.51).includes(751877389),'Agua dentro de la torre de la calle 100')
  }
 }
 for(const {ojo:[x,h,z],vista} of q.perspectivas){
  assert.ok(!red.solidosNorte(x,z,.22,h),'Alameda · rejas en '+vista)
  if(h<5)assert.deepEqual(enPunto(x,z,.22),[],vista)
 }
 console.log('Alameda · 400 puntos junto al agua y seis cámaras')
}

// La foto desde Sunset 100 encuadra tres galerías distintas. La terraza,
// la torre contigua y la propia torre comparten la prueba de oclusión.
for(const [detalle,mallas] of galerias48.entries()){
 const grupo=[...mallas.values()].flat()
 const casos=[
  ['villa-alameda-100','balcones-48',80.76],
  ['villa-alameda-100','patio-48',124.01],
  ['villa-alameda-towers','marco-48',140.22]
 ]
 for(const [id,nombre,distancia] of casos){
  const v=red.norte.get(id).perspectivas.find(p=>p.vista===nombre)
  const [x,h,z]=v.ojo,[a,b]=[v.rumbo,v.inclinacion]
  const ojo=new Vector3(x,h+cota(...v.origen),z)
  const dir=new Vector3(Math.sin(a)*Math.cos(b),-Math.sin(b),-Math.cos(a)*Math.cos(b))
  const hit=new Raycaster(ojo,dir,.01,165).intersectObjects(grupo,false)[0]
  assert.ok(hit&&mallas.get(id).includes(hit.object),nombre+' · bloqueo desde Sunset')
  assert.ok(Math.abs(hit.distance-distancia)<1.5,nombre+' · primer plano de la galería')
  console.log(nombre,'· detalle',detalle,'· primer impacto',hit.distance)
 }
}

// Proyección de la foto indexada de Skorpio, de 1024 × 758.
{
 const q=red.norte.get('villa-skorpio')
 const v=q.perspectivas.find(p=>p.vista==='portada')
 const [x,h,z]=v.ojo,[X,Z]=v.origen,Y=cota(X,Z)
 assert.ok(!red.solidosNorte(x,z,.31,0)&&!enPunto(x,z,.31).length)
 const cam=new PerspectiveCamera(v.campo,1024/758,.1,160)
 cam.position.set(x,Y+h,z)
 cam.rotation.set(-v.inclinacion,-v.rumbo,0,'YXZ')
 cam.updateMatrixWorld()
 const C=Math.cos(-.444),S=Math.sin(-.444),puntos=[]
 function punto(u,y,w){
  const p=new Vector3(X+C*u+S*w,Y+y,Z-S*u+C*w).project(cam)
  assert.ok(Math.abs(p.x)<1&&Math.abs(p.y)<1&&p.z<1)
  puntos.push([512+512*p.x,379-379*p.y])
 }
 for(const s of [-1,1])for(const t of [-1,1])punto(s*12.54+t*7.622,38.098,.5745)
 for(let i=0;i<10;i++)for(const s of [-1,1])punto(s*12.54,i===9?35.48:5.57+i*3.32,.196)
 const foto=[[195,75],[401,79],[565,62],[780,64],[198,561],[673,563],[210,509],[673,502],[223,455],[673,447],[234,404],[673,397],[245,354],[673,346],[257,308],[673,293],[265,257],[674,244],[273,211],[674,197],[282,167],[674,154],[291,126],[674,111]]
 const rms=Math.sqrt(puntos.reduce((r,[u,v],i)=>r+(u-foto[i][0])**2+(v-foto[i][1])**2,0)/foto.length)
 assert.ok(rms<17,'Skorpio · desajuste de '+rms+' px')
 console.log('Skorpio · frente en la 49C',rms,'px')
}

// Las aberturas de la 49C forman dos pares de tamaño distinto. Las marcas
// provienen del anuncio AABQ126, visto desde la segunda torre de Sunset 100.
{
 const origen=red.norte.get('villa-sunset-100')
 const vista=origen.perspectivas.find(v=>v.vista==='balcon-49c')
 const [x,h,z]=vista.ojo
 const cam=new PerspectiveCamera(vista.campo,1000/563,.1,160)
 cam.position.set(x,h+cota(...vista.origen),z)
 cam.rotation.set(-vista.inclinacion,-vista.rumbo,0,'YXZ')
 cam.updateMatrixWorld()
 const C=Math.cos(-.444),S=Math.sin(-.444)
 const torres=[
  ['villa-mykonos',-3574.2,-1080.6,12.24,32.173,9.545,[[206,314],[370,309]],[-6.324,4.241,20.116,12.202,3.987]],
  ['villa-skorpio',-3523.22,-1044.82,12.54,36.542,.084,[[548,249],[654,249]],[19.54,2.931,10.637,5.132,4.128]]
 ]
 for(const [id,X,Z,a,b,t,puntos,[u,y,v,w,l]] of torres){
  const Y=cota(X,Z),pos=(u,y,v)=>new Vector3(X+C*u+S*v,Y+y,Z-S*u+C*v)
  const errores=puntos.map(([px,py],i)=>{
   const p=pos(i?a:-a,b,t).project(cam)
   return Math.hypot(500+500*p.x-px,281.5-281.5*p.y-py)
  })
  const q=red.norte.get(id),mallas=[]
  for(let i=Math.floor((X-55)/256);i<=Math.floor((X+55)/256);i++)
  for(let j=Math.floor((Z-55)/256);j<=Math.floor((Z+55)/256);j++){
   const d=tallerUrbano(i,j,true)
   q.dibujar(d)
   mallas.push(...d.terminar().children.filter(obj=>obj.isInstancedMesh))
  }
  const dir=new Vector3(0,-1,0)
  for(let i=0;i<12;i++)for(let j=0;j<6;j++){
   const o=pos(u+(i-5.5)*w/12,y+36,v+(j-2.5)*l/6)
   const hit=new Raycaster(o,dir,.1,42).intersectObjects(mallas,false)[0]
   assert.ok(hit&&Math.abs(hit.point.y-(Y+y+.047))<.009,id+' · cubierta sobre el agua')
  }
  console.log(id,'· 72 puntos de piscina, error de los círculos',errores)
  assert.ok(Math.max(...errores)<17,id+' · contraste desde el balcón')
 }
}

// La vista de Sunset reúne los dos bloques de Alameda 100 y el marco
// de Alameda Towers. Se miden los mismos puntos con y sin recalibración.
{
 const v=red.norte.get('villa-48-panos').perspectivas.find(t=>t.vista==='panorama-48')
 function error(ajuste,torres){
  const cam=new PerspectiveCamera(ajuste?v.campo:55.498,4/3,.04,220)
  const [x,y,z]=v.ojo
  cam.position.set(x,y+cota(...v.origen),z)
  cam.rotation.set(ajuste?-v.inclinacion:-.056,ajuste?-v.rumbo:1.899,0,'YXZ')
  cam.updateMatrixWorld(true)
  const err=[]
  function grupo(X,Z,g,puntos){
   const C=Math.cos(g),S=Math.sin(g)
   for(const [u,h,w,a,b] of puntos){
    const p=new Vector3(X+C*u+S*w,h+cota(X,Z),Z-S*u+C*w).project(cam)
    err.push((490+490*p.x-a)**2+(367.5-367.5*p.y-b)**2)
   }
  }
  const [[o],[e]]=volumenesNorte['villa-alameda-100']
  const E=torres?e:50.9,O=torres?o:47.85
  grupo(-3710.795,-943.921,-.480762,[
   [15.12,E,-37.38,84,127],[0,E,-37.38,250,170],[6.758,E,-38.78,183,149],
   [15.12,1.11,-37.38,120,683],[0,5.15,-37.38,250,587],[3.34,5.15,-38.8,215,600]])
  grupo(-3745.43,-948.28,-.49,[
   [11.36,O,-16.1,257,228],[-11.36,O,-16.1,420,244],
   [.185,O+2.81,-15.58,345,204],[5.24,O+2.81,-15.58,307,199]])
  grupo(-3775.33,-982.98,-.551,[
   [13.35,50.22,-22.08,547,285],[13.35,50.22,-.61,467,292],
   [3,53.76,-15.44,543,262],[-9.26,50.31,-23.49,626,300],
   [13.35,43.65,-22.08,547,321],[-9.26,43.65,-23.49,624,333]])
  return Math.sqrt(err.reduce((a,b)=>a+b,0)/err.length)
 }
 const antes=error(false,false),camara=error(true,false),ahora=error(true,true)
 assert.ok(ahora<camara&&ahora<antes*.6)
 console.log('Alameda · 16 controles, original, cámara y alturas',antes,camara,ahora)
}
