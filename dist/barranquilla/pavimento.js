// Cortes históricos de prensa. El cruce y el tipo de daño están documentados.
// La planta, la sección y la posición en el carril son interpretaciones. Ver CALZADA.md.
import {reportes} from './reportesViales.js'
import {celdaRefinada} from './terreno.js'
const {hypot,abs,min,max,cos,sin,PI,floor}=Math
const limite=t=>min(1,max(0,t))
export const huecos=[
 {id:'hueco-69',n:'Hueco de la glorieta · 2025',dir:'Calle 69 con carrera 42',alias:'Bache rotonda 69',
  fecha:'2025-10-17',fuente:'https://www.noticiasbq.com/ciudadanos-denuncian-peligroso-hueco-en-rotonda-de-la-calle-69-con-carrera-42/',
  x:-366.04,z:1277.47,dx:-.38,dz:Math.sqrt(1-.38**2),l:1.13,r:.364,h:.112,
  perfil:[.23,.72,.86,.85,1,.84,.94,.81,.84,.62,.22],borde:[.09,.05,.09,.045,-.025,.01,-.07,-.04,.05,.02,.14],
  camara:[-369.38,1276.97],via:[-.349,.937]},
 {id:'hueco-35d',n:'Zanja de la carrera 35D · 2019',dir:'Carrera 35D con calle 76',alias:'Hueco bache 35D',
  fecha:'2019-09-28',fuente:'https://www.elheraldo.co/barranquilla/2019/09/28/comunidad-sigue-reportando-peligrosos-huecos-en-la-ciudad-668746/',
  x:-1830.7,z:1623.23,dx:-.287,dz:Math.sqrt(1-.287**2),l:1.03,r:.31,h:.137,
  perfil:[.08,.34,.42,.83,.72,.62,.54,.78,.58,.6,.31],borde:[-.04,.05,.01,.03,.03,-.06,-.02,-.04,.02,.03,.07],
  camara:[-1828.56,1621.51],via:[.958,.287],lado:-1},
 {id:'hueco-96',n:'Losa rota de la calle 96 · 2021',dir:'Calle 96 con carrera 46',alias:'Bache avenida Olaya Herrera La Barba VIP',
  historico:true,fecha:'2021-08-03',fuente:'https://www.elheraldo.co/barranquilla/2021/08/02/molestia-por-huecos-en-distintos-puntos-de-la-ciudad-838939/',
  posterior:{fecha:'2024-04-22',estado:'Cierre anunciado para reparcheo',fuente:'https://caracol.com.co/2024/04/22/cierres-viales-en-barranquilla-los-sectores-intervenidos-por-operacion-tapahuecos/'},
  x:-3213.482,z:-626.388,dx:-.907029,dz:Math.sqrt(1-.907029**2),l:1.158,r:.597,h:.144,
  perfil:[.24,.5,.54,.92,.93,.97,.8,.94,.77,.63,.46],borde:[-.13,-.04,-.09,-.06,.018,0,.09,.057,.02,-.03,-.047],
  camara:[-3215.388,-623.944],via:[-.465476,.88506],lado:-1},
 {id:'hueco-50',n:'Hundimiento junto al bordillo · 2014',dir:'Carrera 50 con calle 84',alias:'Bache San Vicente y Altos del Prado',
  historico:true,fecha:'2014-11-03',fuente:'https://www.elheraldo.co/local/2014/11/03/huecos-un-mal-que-afecta-la-movilidad-172428/',
  posterior:{fecha:'2025-08-31',estado:'Ampliación del tramo terminada',fuente:'https://prod.zonacero.com/generales/con-ampliacion-3-carriles-se-ha-mejorado-movilidad-en-5-kilometros-de-en-4-obras-en-el'},
  x:-1979.222,z:-452.497,dx:-.916912,dz:-Math.sqrt(1-.916912**2),l:1.069,r:.463,h:.106,
  perfil:[.15,.56,.74,.84,.97,1,.91,.81,.67,.6,.16],borde:[-.21,-.15,-.078,-.066,-.023,0,-.035,-.06,-.105,-.12,-.165],
  camara:[-1981.709,-453.624],via:[-.906649,-.421886],lado:1},
 ...reportes
]
// Al visitar una calzada con obras posteriores se reconstruye solo ese corte.
// Cambiar de lugar invalida la geometría y la pintura en el entorno.
let historica,activos=huecos.filter(b=>!b.historico)
export function seleccionarCalzada(id){
 const elegida=huecos.find(b=>b.historico&&b.id===id)
 if(historica===elegida)return false
 historica=elegida
 activos=huecos.filter(b=>!b.historico||b===elegida)
 return true
}
export function fechaCalzada(x,z){
 return activos.find(b=>abs(x-b.x)<20&&abs(z-b.z)<20)?.fecha
}
export const visitasPavimento=huecos.map(({id,n,alias,dir,x,z,camara:[u,v],via:[dx,dz],fuente,fecha,historico,posterior,lado=1})=>{
 const a=Math.atan2(dx,-dz)
 return {id,n,alias,dir,x:u,z:v,a:Math.atan2(x-u,v-z),elevacion:.48,aPie:true,pavimento:true,fuente,fecha,historico,posterior,
  conduciendo:{id,n,x:x-dx*12-lado*dz*.869,z:z-dz*12+lado*dx*.869,a}}
})
for(const [id,n,x,z,a,elevacion] of [
 ['rejilla-47','Rejilla de la calle 47 · 2018',1690.637,661.44,.19281,.45],
 ['tachas-47','Tachas de la calle 47 · 2018',1624.522,927.059,-2.87674,.45],
 ['tachas-46','Tachas de la calle 46 · 2018',1761.014,942.633,-2.83234,.45],
 ['anden-52','Bordillo de la carrera 52 · 2018',1285.759,949.85,3.053,.688],
 ['anden-rojo','Andén rojo de la carrera 52 · 2018',1314.798,940.584,3.012,.688],
 ['anden-azulejo','Andén de baldosas · 2018',1420.191,918.782,-2.945,.688]
])visitasPavimento.push({id,n,x,z,a,elevacion,aPie:true,pavimento:true})
const interpolar=(p,i,t)=>p[i]+t*(p[i+1]-p[i])
// Dos perfiles asimétricos describen los bordes de la rotura. Se conserva la misma
// función para la triangulación, las plantas de los pies y el apoyo de cada rueda.
function seccion(b,x,z){
 const u=x-b.x,v=z-b.z,s=(u*b.dx+v*b.dz)/b.l
 if(abs(s)>=1)return 2
 const t=(1+s)*5,i=min(9,floor(t))
 const w=b.r*interpolar(b.perfil,i,t-i)
 return max(abs(s),abs(v*b.dx-u*b.dz-interpolar(b.borde,i,t-i))/w)
}
export function cotaHueco(x,z){
 for(const b of activos){
  if(abs(x-b.x)>1.7||abs(z-b.z)>1.7)continue
  const r=seccion(b,x,z)
  if(r>=1)continue
  const f=limite((1-r)*4.5)
  const u=(x-b.x)*b.dx+(z-b.z)*b.dz
  // Trozos de losa en el fondo y una junta más honda en la fractura.
  const a=sin(u*11.8+1.5*cos(z*15+x*8))
  return -b.h*f*f*(3-2*f)*(.73+.15*r+.12*a*a)
 }
 return 0
}
export function relieve(T,plano,i,j){
 const X=i*256,Z=j*256
 const zonas=activos.filter(b=>b.x>X-1.8&&b.x<X+257.8&&b.z>Z-1.8&&b.z<Z+257.8)
 if(!zonas.length)return plano
 const pos=[],col=[],uv=[],ind=[]
 // Mantener la diagonal del terreno en cada cuadro de 8 o 2 m, incluso si
 // comparte manzana con una piscina. Solo densificar el trozo de calzada.
 function cuadro(u,v,paso){
  const cerca=zonas.filter(b=>abs(b.x-u-paso/2)<paso/2+1.7&&abs(b.z-v-paso/2)<paso/2+1.7)
  const xs=new Set([0,paso])
  // Reflejar los cortes de Z en X evita cruzar la diagonal de la rasante.
  for(const q of cerca)for(let k=-52;k<=52;k++){
   const x=q.x-u+k*.032,z=q.z-v+k*.032
   if(x>0&&x<paso)xs.add(x)
   if(z>0&&z<paso)xs.add(paso-z)
  }
  const nx=[...xs].sort((a,b)=>a-b).filter((a,i,t)=>!i||a-t[i-1]>.000015||a===paso)
  const nz=nx.slice().reverse().map(t=>paso-t)
  for(const [iz,t] of nz.entries())for(const [ix,s] of nx.entries()){
   const x=u+s,z=v+t,y=cerca.length?cotaHueco(x,z):0,k=pos.length/3
   pos.push(x-X-128,y,z-Z-128);uv.push((x-X)/256,1-(z-Z)/256)
   let r=2
   for(const b of cerca)r=min(r,seccion(b,x,z))
   if(r<1.07){
    const tono=.89+.22*cos(x*79+sin(z*112))+.13*cos(x*33+z*21)
    const f=r>.958?.34:r>.76?.49:1.22
    col.push(f*tono*1.38,f*tono*1.13,f*tono*.94)
   }else col.push(1,1,1)
   if(ix&&iz){const a=k-nx.length;ind.push(a-1,k-1,a,a,k-1,k)}
  }
 }
 for(let z=Z;z<Z+256;z+=8)for(let x=X;x<X+256;x+=8){
  if(!celdaRefinada(x,z))cuadro(x,z,8)
  else for(let t=0;t<8;t+=2)for(let s=0;s<8;s+=2)cuadro(x+s,z+t,2)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(col,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.setIndex(ind);geo.computeVertexNormals()
 return geo
}
// El plano de horizonte queda normalmente 7,5 cm bajo la calzada. Dar holgura
// en ambos cruces evita que ese plano se vea desde el fondo del hueco.
export function fondoLejano(T){
 const eje=(k,c)=>[c-13824,...huecos.flatMap(b=>[-5,-3,3,5].map(t=>b[k]+t)),c+13824].sort((a,b)=>a-b)
 const xs=eje('x',1024),zs=eje('z',2816)
 const p=[],uv=[],ind=[]
 for(const [i,z] of zs.entries())for(const [j,x] of xs.entries()){
  const a=p.length/3
  const y=huecos.some(b=>abs(b.x-x)<3.1&&abs(b.z-z)<3.1)?-.35:-.075
  p.push(x,y,z);uv.push(.5+(x-1024)/27648,.5-(z-2816)/27648)
  if(i&&j){const k=a-xs.length;ind.push(k-1,a-1,k,k,a-1,a)}
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(ind);g.computeVertexNormals();return g
}
// Evitar que una línea de pintura atraviese la abertura a la altura del asfalto.
export function cortesPintura(x,z,dx,dz,q,r,g){
 for(const b of activos){
  const u=b.x-x,v=b.z-z,t=u*dx+v*dz
  if(t<q-1.6||t>r+1.6||abs(u*dz-v*dx)>1.52+g*.5)continue
  let desde=q,partes=[]
  for(let a=max(q,t-1.6);a<min(r,t+1.6);a+=.045){
   const X=x+a*dx,Z=z+a*dz
   if(cotaHueco(X,Z)||cotaHueco(X+dz*g/2,Z-dx*g/2)||cotaHueco(X-dz*g/2,Z+dx*g/2)){
    if(a-desde>.06)partes.push([desde,a-.04])
    desde=a+.07
   }
  }
  if(desde<r)partes.push([desde,r])
  return partes
 }
 return [[q,r]]
}
export function senalesDano(m,i,j){
 if(i!==-2||j!==4)return
 const x=-363.88,z=1278.96,c=cos(.43),s=sin(.43)
 const p=(u,v,h)=>[x+c*u-s*v,h,z+s*u+c*v]
 const radial=(a,r,h)=>p(cos(a)*r,sin(a)*r,h)
 // Isla pintada, bandera de Barranquilla, estrella de ocho puntas y delineadores.
 for(let k=0;k<48;k++){
  const a=2*PI*k/48,b=2*PI*(k+1)/48
  for(const [r,R,y,t] of [[.01,1.6,.016,0xf5b51f],[1.6,1.86,.017,0xc6362f],[1.86,1.95,.018,0xf8c638]]){
   m.cuadro(radial(a,r,y),radial(b,r,y),radial(b,R,y),radial(a,R,y),t)
  }
  if(k%2===0){
   const [u,,v]=radial(a,1.91,.02)
   m.caja(u,.018,v,.138,.044,.096,0xe1a12c,cos(a+.43),sin(a+.43))
   if(k%6===0){
    for(const [y,H,col] of [[.02,.32,0xf24e22],[.32,.386,0xffeee3],[.386,.5,0xec471b],[.5,.56,0xffeee3],[.56,.645,0xec471b]])
     m.barra(u,y,v,u,H,v,.036,.035,col)
   }
  }
 }
 m.cuadro(p(-.93,-.61,.022),p(-.93,.61,.022),p(.93,.61,.022),p(.93,-.61,.022),0x197651)
 for(let k=0;k<8;k++){
  const t=PI*k/4
  m.cuadro(p(0,0,.027),radial(t+.393,.215,.027),radial(t,.47,.027),radial(t-.393,.215,.027),0xfffeeb)
 }
}

