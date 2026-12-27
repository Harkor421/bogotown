import {esViva} from './viva.js'
import {esPortal} from './portal.js'
// Origen 11° N, 74.8° O. +x al oriente, +z al sur, distancias en metros.
export const limites=[-9650,-8620,7800,14000]
export const miradorLuna={x:1360.5,z:-1539.5,a:-.46}
export const lugares=[
 ['ventana','Ventana al Mundo',-3434.7,-3668.2,-.5,9,[-3457.6,-3567.58]],
 ['rueda','Luna del Río',1293.7,-1674.1,.81,29,[1344,-1521.4]],
 ['aleta','Aleta del Tiburón',2979,186,.81,11,[2880,100]],
 ['catedral','Catedral María Reina',1028,1272,1.18,48,[1128,1367]],
 ['estadio','Estadio Metropolitano',-56,8081,0,105,[118,8279]],
 ['puente','Puente Pumarejo',4770,5493,.012,0,[4250,5509]],
 ['aduana','Antigua Aduana',2284,1244,-.75,32,[2232.3,1359.8]],
 ['malecon','Gran Malecón',399.35,-2583.74],['prado','Hotel El Prado',6,173,.231,12,[10.1,203.8]],['abajo','Museo del Carnaval',1346.2,791.9,-2.936,14,[1312,772.2]],
 ['buenavista','Buenavista',-3047.3,-1522.6,0,1,[-3005,-1616]],
 ['mallplaza','Mallplaza Buenavista',-3001.8,-1641.7,0,7,[-2979,-1581.3]],
 ['viva','Centro Comercial Viva',-2399,-905.9,0,16,[-2448,-901.1]],
 ['portal','Portal del Prado',1219.55,1057.6,-2.21,20,[1186.4,1030]],
 ['san-nicolas','Plaza de San Nicolás',2409.1,2196.3,1.369,14,[2543,2227]],['estacion','Estación Joe Arroyo',-849.3,586.3,-.527,7.8,[-913.2,655.9]],
 ['zoo','Zoológico de Barranquilla',147.6,-1257.7,-2.21,5,[119,-1248]],['romelio','Estadio Romelio Martínez',-742.8,685.2,.149,54,[-658.5,731.9]],
 ['mallorquin','Ecoparque Ciénaga de Mallorquín',-5352.19,-3841.63,0,0,[-4737.7,-3504.3]],['pista','Aeropuerto Ernesto Cortissoz',1264,13187]
]
export const clave=(x,z)=>Math.floor(x/256)*1000+Math.floor(z/256)
export function celdas(x,z,r,fn){
 for(let i=Math.floor((x-r)/256);i<=Math.floor((x+r)/256);i++)
 for(let j=Math.floor((z-r)/256);j<=Math.floor((z+r)/256);j++)fn(i*1000+j,i,j)
}
// Estaciones que se modelan por separado. Las cajas se identifican por
// el centro del rectángulo de cada edificio en la fuente OSM.
const estaciones=[[-290.2,807.5],[411.6,1047.8],[1234.9,1281.6],[1482.1,1968.7],
 [1332.6,2509.5],[1064.1,3447.8],[687.5,4363.2],[393.1,4974.4],[26.6,5865.2],[43.4,6423.8]]
const tipos=['casa','torre','comercio','bodega','edificio']
export function leerLotes(datos,celdas){
 const d=new DataView(datos)
 let k=0
 while(k<d.byteLength){
  const i=d.getInt8(k++),j=d.getInt8(k++),n=d.getUint16(k,true);k+=2
  celdas.set(i*1000+j,{d,k,n,i,j});k+=n*11
 }
 if(k!==d.byteLength)throw Error('Datos de manzana incompletos')
}
// Una planta irregular reducida a un rectángulo puede invadir una calzada.
// Se recorta el lado expuesto y se conserva la pared del fondo. La misma caja
// alimenta fachadas, siluetas, tráfico y colisiones. Cada ajuste se calcula una vez.
function despejar(b,calles){
 if(!calles||b.d<19)return
 const c=Math.cos(b.a),s=Math.sin(b.a)
 for(const via of calles){
  if(via.clase<2||via.clase>4||via.flags&2)continue
  const u=b.x-via.a.x,v=b.z-via.a.z,t=u*via.dx+v*via.dz
  if(t< -b.d*.68||t>via.l+b.d*.68)continue
  // Normal y tangente de la carretera en coordenadas del edificio.
  const a=via.dx*c-via.dz*s,h=via.dx*s+via.dz*c
  const lado=v*via.dx-u*via.dz,d=Math.abs(lado)
  if(d<via.an*.4||d>via.an*.5+(Math.abs(h)*b.w+Math.abs(a)*b.d)*.5+.5)continue
  const inicio=Math.min(0,t),fin=Math.max(0,t-via.l)
  if(Math.max(-inicio,fin)>(Math.abs(a)*b.w+Math.abs(h)*b.d)*.5)continue
  const signo=Math.sign(lado),nx=-h*signo,nz=a*signo
  const penetracion=(Math.abs(nx)*b.w+Math.abs(nz)*b.d)*.5+via.an*.5+.45-d
  if(penetracion<=0)continue
  const reducirX=Math.abs(nx)*b.w>Math.abs(nz)*b.d
  const eje=reducirX?nx:nz,largo=reducirX?b.w:b.d
  const recorte=Math.min(largo*.41,penetracion/Math.abs(eje))
  const mover=Math.sign(eje)*recorte*.5
  if(reducirX){b.x+=c*mover;b.z-=s*mover;b.w-=recorte}
  else{b.x+=s*mover;b.z+=c*mover;b.d-=recorte}
 }
}
export function lotes(m,lejos=false){
 if(!m)return []
 const {d,n,i,j}=m,lista=[]
 for(let q=0,k=m.k;q<n;q++,k+=11){
  const h=d.getUint8(k+9)/1.5
  if(lejos&&h<12&&d.getUint16(k+4,true)<210)continue
  const x=i*256+d.getUint16(k,true)*.1,z=j*256+d.getUint16(k+2,true)*.1,
    w=d.getUint16(k+4,true)*.098,l=d.getUint16(k+6,true)*.098,a=d.getUint8(k+8)*Math.PI/256
  // Sustituimos únicamente los bloques genéricos que cubrían modelos propios.
  if(esViva(x,z)||esPortal(x,z))continue
  if(Math.abs(x+3066.2)+Math.abs(z+1709.9)<1||Math.abs(x+3066.7)+Math.abs(z+1646.4)<1)continue
  if(Math.abs(x+3019)+Math.abs(z+1457)<1||Math.abs(x+3119.1)+Math.abs(z+1513.6)<1||
     Math.abs(x+3047.3)+Math.abs(z+1522.6)<1)continue
  if(Math.abs(x+15.3)+Math.abs(z-122.7)<1||Math.abs(x+3.7)+Math.abs(z-102.1)<1)continue
  if(x> -5510&&x< -4110&&z< -3600&&z> -4000)continue
  if(Math.abs(x-2557)+Math.abs(z-12528.2)<1||Math.abs(x-1878.6)+Math.abs(z-13303.3)<1)continue
  if(Math.abs(x-1346.2)+Math.abs(z-791.9)<1||Math.abs(x-2409.1)+Math.abs(z-2196.3)<1||
    Math.abs(x+849.3)+Math.abs(z-586.3)<1||Math.abs(x+666.9)+Math.abs(z-672)<1)continue
  if(Math.abs(x-438.3)+Math.abs(z+2550.1)<1||Math.abs(x-1200.2)+Math.abs(z+1745.8)<1)continue
  if(l>115&&estaciones.some(([u,v])=>Math.abs(x-u)+Math.abs(z-v)<1))continue
  if(m.ajustes?.has(q)){lista.push(m.ajustes.get(q));continue}
  const margen=Math.abs(x+235.9)+Math.abs(z-814.4)<1?.83:1
  const b={x,z,w:w*margen,d:l*margen,h,a,tipo:tipos[d.getUint8(k+10)],semilla:((x*10|0)*73856093^(z*10|0)*19349663)>>>0}
  if(l>=19){
   despejar(b,m.calles)
   if(!m.ajustes)m.ajustes=new Map
   m.ajustes.set(q,b)
  }
  lista.push(b)
 }
 return lista
}
function poner(indice,k,p){
 const lista=indice.get(k)
 if(lista)lista.push(p);else indice.set(k,[p])
}
export function redVial(base,vias){
 const calles=new Map, areas=new Map,nodos=new Map,segmentos=[],uniones=new Map
 const nodo=(x,z)=>{
  const k=x*1000000+z
  let n=nodos.get(k)
  if(!n){n={x:x*.1,z:z*.1,salidas:[]};nodos.set(k,n)}
  return n
 }
 for(const [clase,ancho,nombre,flags,p] of vias){
  for(let k=2;k<p.length;k+=2){
   const a=nodo(p[k-2],p[k-1]),b=nodo(p[k],p[k+1]),l=Math.hypot(a.x-b.x,a.z-b.z)
   if(l<.08)continue
   const s={a,b,l,clase,an:ancho*.1,nombre,flags,dx:(b.x-a.x)/l,dz:(b.z-a.z)/l,id:segmentos.length}
   segmentos.push(s);a.salidas.push(s);b.salidas.push(s)
   const r=s.an*.5+6
   for(let i=Math.floor((Math.min(a.x,b.x)-r)/256);i<=Math.floor((Math.max(a.x,b.x)+r)/256);i++)
   for(let j=Math.floor((Math.min(a.z,b.z)-r)/256);j<=Math.floor((Math.max(a.z,b.z)+r)/256);j++)poner(calles,i*1000+j,s)
  }
 }
 for(const [t,p] of base.zonas){
  let u=Infinity,v=Infinity,U=-Infinity,V=-Infinity
  for(let i=0;i<p.length;i+=2){
   p[i]*=.1;p[i+1]*=.1
   u=Math.min(u,p[i]);U=Math.max(U,p[i]);v=Math.min(v,p[i+1]);V=Math.max(V,p[i+1])
  }
  const pol={t,p,u,v,U,V}
  for(let a=Math.floor(u/256);a<=Math.floor(U/256);a++)for(let b=Math.floor(v/256);b<=Math.floor(V/256);b++)poner(areas,a*1000+b,pol)
 }
 function cerca(x,z,minimo=1,limite=300){
  let o=null,mejor=limite
  celdas(x,z,limite,k=>{
   for(const s of calles.get(k)||[]){
    if(s.clase<minimo||s.clase>(minimo>=5?6:4))continue
    const l=Math.max(0,Math.min(s.l,(x-s.a.x)*s.dx+(z-s.a.z)*s.dz)),cx=s.a.x+l*s.dx,cz=s.a.z+l*s.dz
    const d=Math.hypot(cx-x,cz-z)
    if(d<mejor){mejor=d;o={x:cx,z:cz,d,s,l,a:Math.atan2(s.dx,-s.dz)}}
   }
  })
  return o
 }
 const barrio=(x,z)=>{
  let md=Infinity,nombre=''
  for(const [n,u,v] of base.barrios){
   const d=(u*.1-x)**2+(v*.1-z)**2
   if(d<md){md=d;nombre=n}
  }
  return md<1600000?nombre:'Atlántico'
 }
 function inicio(id){
  const [,nombre,x,z,,,pt]=lugares.find(q=>q[0]===id)||lugares[0]
  if(id==='pista')return {x,z,a:.702,nombre}
  const [px,pz]=pt||[x,z],c=cerca(px,pz,2,440)||cerca(px,pz,1,850)
  if(!c)return {x:px,z:pz,a:0,nombre}
  const s=c.s,dir=(s.flags&1)||(x-c.x)*s.dx+(z-c.z)*s.dz>=0?1:-1
  const lado=s.flags&1?0:dir*s.an*.218
  return {x:c.x-s.dz*lado,z:c.z+s.dx*lado,a:c.a+(dir<0?Math.PI:0),nombre}
 }
 function agua(x,z){
  let dentro=false
  for(const {t,p,u,v,U,V} of areas.get(clave(x,z))||[]){
   if((t!==1&&t!==5)||x<u||x>U||z<v||z>V)continue
   let si=false
   for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)
    if((p[i+1]>z)!==(p[j+1]>z)&&x<(p[j]-p[i])*(z-p[i+1])/(p[j+1]-p[i+1])+p[i])si=!si
   if(si){if(t===5)return false;dentro=true}
  }
  if(dentro){const c=cerca(x,z,0,26);if(c&&c.d<c.s.an*.5+1.2)return false}
  return dentro
 }
 for(const [tipo,p] of [['luz',base.luces],['arbol',base.palmas]]){
  for(let i=0;i<p.length;i+=2)poner(uniones,clave(p[i]*.1,p[i+1]*.1),[tipo,p[i]*.1,p[i+1]*.1])
 }
 return {base,vias,calles,areas,segmentos,cerca,barrio,inicio,agua,uniones,nodos}
}
// A* sobre intersecciones reales. Un sentido prohibido nunca se considera una salida.
export function ruta(red,desde,hasta,peaton=false){
 const ancla=p=>{
  const n=red.cerca(p.x,p.z,peaton?0:2,220)||red.cerca(p.x,p.z,1,420)
  return n&&(n.l<n.s.l/2?n.s.a:n.s.b)
 }
 const a=ancla(desde),b=ancla(hasta)
 if(!a||!b)return []
 const pasos=new Map([[a,[0,null]]]),cola=[[0,a]]
 function meter(n,c){
  const f=c+Math.hypot(b.x-n.x,b.z-n.z)
  let i=cola.length
  while(i){let p=(i-1)>>1;if(cola[p][0]<=f)break;cola[i]=cola[p];i=p}
  cola[i]=[f,n]
 }
 while(cola.length){
  const [,n]=cola[0],q=cola.pop()
  if(cola.length){
   let i=0
   while(2*i+1<cola.length){let j=2*i+1;if(j+1<cola.length&&cola[j+1][0]<cola[j][0])j++
    if(q[0]<=cola[j][0])break;cola[i]=cola[j];i=j}
   cola[i]=q
  }
  if(n===b){
   const trazo=[]
   for(let v=b;v;v=pasos.get(v)[1])trazo.push(v)
   return trazo.reverse()
  }
  for(const s of n.salidas){
   if(s.clase>4||!peaton&&(!s.clase||s.flags&1&&n===s.b))continue
   const v=n===s.a?s.b:s.a,c=pasos.get(n)[0]+s.l*(s.clase===1&&!peaton?1.4:1)
   if(!pasos.has(v)||pasos.get(v)[0]>c){pasos.set(v,[c,n]);meter(v,c)}
  }
 }
 return []
}
async function archivo(nombre){
 const directo=globalThis.BAQ_DATOS?.[nombre]
 const bytes=directo?Uint8Array.from(atob(directo),c=>c.charCodeAt(0)):new Uint8Array(await (await fetch('./datos/'+nombre+'.bin')).arrayBuffer())
 if(bytes[0]!==31||bytes[1]!==139)throw Error('Mapa incompleto · '+nombre)
 const d=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 return nombre.startsWith('casas')?d:JSON.parse(new TextDecoder().decode(d))
}
export async function cargar(avance){
 const base=await archivo('base'),manzanas=new Map
 const listas=[]
 for(let i=0;i<base.n;i++)listas.push(archivo('vias'+i))
 const casas=Array.from({length:base.parte},(_,i)=>archivo('casas'+i).then(b=>leerLotes(b,manzanas)))
 const vias=(await Promise.all(listas)).flat();avance(55)
 await Promise.all(casas)
 const red=redVial(base,vias);red.manzanas=manzanas
 for(const [k,m] of manzanas)m.calles=red.calles.get(k)
 avance(80);return red
}
