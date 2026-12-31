// Galería de SOE Barranquilla, aviso 3432858. La placa identifica el
// conjunto, pero no la unidad. Distribución y posición aproximadas.
import {cota} from './terreno.js'
const {sin,cos,atan2,hypot,PI}=Math
const A=atan2(7.2,3.1),X=-3698.55,Z=-1158.9
const c=cos(A),s=sin(A),cal=0xeeeae1,metal=0xbfc5c1,marfil=0xf7f5ef
const punto=(u,v)=>[X+c*u+s*v,Z-s*u+c*v]

export function abrirSala(q){
 const [x,z]=punto(1.98446,-3.47587)
 q.perspectivas.push({vista:'sala',nombre:'Sala y paso del conjunto',origen:[X,Z],
  ojo:[x,1.50956,z],rumbo:-2.19119-A,inclinacion:-.01338,campo:48.8095,encuadre:200/220.4})
 const [m,n]=punto(6.9,2.1)
 q.perspectivas.push({vista:'paso',nombre:'Acceso desde la 49D',origen:[X,Z],
  ojo:[m,1.71,n],rumbo:-1.599-A,inclinacion:-.073,campo:59,encuadre:.8})
 q.alcance='Ventanal y paño de madera según un anuncio de esta dirección. Se desconoce la unidad. Orientación al paso y correspondencia con el garaje opuesto estimadas.'
}

// Sustituye solo la cara lateral. La planta conserva el retranqueo original.
export function dibujarSala(d,q){
 d.orientar(X,Z,A)
 const b=(x,y,z,w,h,f,k)=>d.caja(x,y,z,w,h,f,0,k)
 const esp=hypot(7.2,3.1)/2,fin=q.h+cota(q.x,q.z)-cota(X,Z)
 const l=.48724,t=2.20868,k=-1.67441,v=-3.38395,r=1.1
 b(0,(l-1.58)/2,-.092,esp*2,l+1.58,.184,q.t)
 b(0,(t+fin)/2,-.092,esp*2,fin-t,.184,q.t)
 for(const a of [-1,1]){
  b((esp+r)*.5*a,(l+t)/2,-.092,esp-r,t-l,.184,q.t)
  b(2.13*a,4.588,.019,2.168,1.363,.07,0x5a767a)
  for(const i of [-1,0,1])b(2.13*a+i*1.047,4.58,.077,.057,1.409,.062,marfil)
  for(const m of [3.897,4.927,5.274])b(2.13*a,m,.068,2.156,.066,.073,marfil)
 }
 for(const x of [-1.079,-.26,.491,1.079]){
  b(x,1.348,-.02,.049,1.737,.123,metal)
  if(d.detalle)b(x+.017,1.348,-.084,.014,1.727,.008,marfil)
 }
 for(const y of [l+.016,t-.016])b(0,y,-.021,2.196,.053,.122,metal)
 for(const a of [-1,1])for(const y of [.924,1.741]){
  b(a*.812,y,-.028,.496,.029,.047,metal)
 }
 // Cristales claros en los tres cuerpos. El vano se ve en ambos sentidos.
 if(d.detalle){
  for(const [a,u] of [[-.678,.771],[.115,.708],[.776,.533]])d.cristalClaro(a,1.34,-.018,u,1.664,.009,0xd6e4e4)
 }
 b(0,l-.032,-.056,2.317,.077,.268,marfil)
 b(.654,.082,-2.464,4.68,.096,4.58,0xb7ada0)
 b(.654,2.712,-2.464,4.68,.122,4.58,marfil)
 b(2.98,1.397,-2.454,.1,2.601,4.54,cal)
 b(.654,1.397,-4.718,4.68,2.601,.109,cal)
 b(k-.064,1.386,-2.426,.12,2.608,4.596,cal)
 d.caja(k+.007,1.382,v/2,.041,2.486,-v,0,0xa87850,'chapa')
 b(k+.021,.177,v/2,.066,.103,-v,0xa69a87)
 b(k+.031,2.637,v/2,.068,.061,-v,marfil)
 b(.622,.169,-.204,4.59,.084,.055,0xad9f8d)
 b(k+.029,.496,-.548,.041,.077,.128,marfil)
 d.tronco(.696,2.637,-1.75,.135,.135,.041,0x655e57)
 d.tronco(.696,2.612,-1.75,.112,.112,.016,0xfff4d9)
 if(d.detalle){
  for(let i=0;i<7;i++)for(let j=0;j<7;j++)b(-1.337+i*.658,.126,-.504-j*.647,.655,.018,.644,(i+j)%3?0xc8bfb3:0xc3bbaf)
  b(k+.054,.496,-.548,.012,.033,.055,0x847871)
 }
 d.orientar()
}

// El portón queda en el extremo hacia la carrera. Se mantiene la entrada
// peatonal en el centro y el carril privado permanece fuera de la red vial.
export function garaje(d,q){
 const [x,z]=q.p[4],[m,n]=q.p[5],w=hypot(m-x,n-z),a=atan2(z-n,m-x)
 const u=q.x+x,v=q.z+z
 d.orientar(u,v,a)
 const fin=q.h+cota(q.x,q.z)-cota(u,v)
 const b=(x,y,z,w,h,f,k)=>d.caja(x,y,z,w,h,f,0,k)
 b(w/2,(fin+2.441)/2,-.097,w,fin-2.441,.194,q.t)
 for(const [l,r] of [[0,1.89],[5.228,w]])b((l+r)/2,.42,-.097,r-l,4.042,.194,q.t)
 b(3.56,2.462,.129,3.794,.193,.623,marfil)
 b(3.56,2.325,.073,3.492,.079,.348,0x696760)
 for(const j of [1.83,5.284]){
  b(j,1.163,.039,.143,2.514,.145,marfil)
  b(j,1.138,-2.289,.158,2.636,4.615,cal)
 }
 b(3.56,1.143,-4.62,3.536,2.614,.148,0x574e45)
 b(3.56,2.5,-2.35,3.5,.16,4.78,0xd5cbbc)
 b(3.56,-.155,-1.43,3.47,.539,6.37,0xb2aaa0)
 d.estacionado(3.56,-.956,0,0xf0eee4,.123,false,.944)
 d.arbol(5.97,.78,4.47,'palma')
 d.mata(5.728,0,.714,.684,1.23,0x608033)
 d.orientar()
}
