// Palmetto Towers. Estimación de los dos vasos por proyección inversa
// sobre el plano de la terraza. Ver norte/palmettoPatio.md.
import {cota} from './terreno.js'

const eje=[-2915,-1908,-.47]
const [X,Z,A]=eje,C=Math.cos(A),S=Math.sin(A)
const punto=(u,v)=>[X+C*u+S*v,Z-S*u+C*v]
const origen=[-2892.4,-1955.8]
const deck=[7,-25.59,45.86,20.818]
const vasos=[
 // Centro, ancho y fondo en metros
 [16.76,-23.02,8.033,3.873],
 [6.186,-17.819,27.497,3.284]
]
const madera=0x57342a,acero=0x99a0a1,crema=0xf0e6d6,piedra=0x7c7467

function agua(g,w,h){
 const f=g.createLinearGradient(0,0,0,h)
 f.addColorStop(0,'#1b859d');f.addColorStop(.16,'#369fbd')
 f.addColorStop(.54,'#53bad2');f.addColorStop(1,'#268eae')
 g.fillStyle=f;g.fillRect(0,0,w,h)
 g.lineWidth=2
 for(let j=-1;j<57;j++){
  g.beginPath()
  for(let i=0;i<189;i++){
   const x=i*w/188,y=j*h/56+4*Math.sin(i*.49+j*.87)+3*Math.cos(i*.35-j*.36)
   if(i)g.lineTo(x,y)
   else g.moveTo(x,y)
  }
  g.strokeStyle=j%3?'rgba(188,247,251,.19)':'rgba(13,98,135,.15)'
  g.stroke()
 }
}
function solado(g,w,h){
 g.fillStyle='#cec0a8';g.fillRect(0,0,w,h)
 const filas=30,columnas=66
 for(let j=0;j<filas;j++)for(let i=0;i<columnas;i++){
  const n=(31*i+57*j+29*i*j)%11
  g.fillStyle='rgb('+(232+n)+','+(220+n)+','+(199+n)+')'
  g.fillRect(i*w/columnas,j*h/filas,w/columnas-.6,h/filas-.6)
 }
}
function dibujar(d){
 d.orientar(...eje)
 // El tablero coincide con el primer balcón de la torre occidental.
 const r=cota(...origen)+3.54-cota(X,Z)
 const b=(x,y,z,w,h,f,c)=>d.caja(x,y+r,z,w,h,f,0,c)
 const [u,v,w,l]=deck
 b(u,-1.974,v,w,3.91,l,0xc7b096)
 b(u,-.236,v,w+.14,.343,l+.14,crema)
 b(u,-.121,v,w+.12,.224,l+.12,0xd9c7ae)
 if(d.detalle)d.losa(u,r,v,w,l,solado)
 for(const [x,z,a,f] of vasos){
  b(x,.008,z,a,.057,f,0x449eb9)
  if(d.detalle)d.losa(x,r+.045,z,a,f,agua,true)
  for(const s of [-1,1]){
   b(x,.04,z+s*(f/2+.104),a+.416,.122,.208,crema)
   b(x+s*(a/2+.104),.04,z,.208,.122,f,crema)
   b(x,.018,z+s*(f/2-.052),a,.085,.104,0x2b7184)
  }
 }
 // Jardineras que flanquean la ducha de mosaico.
 for(const s of [-1,1]){
  const z=-22.9+2.049*s
  b(10.045,.283,z,1.83,.583,2.324,piedra)
  b(10.045,.549,z,1.89,.092,2.366,0x948578)
  b(10.048,.79,z,1.63,.423,2.196,0x647543)
  if(d.detalle)for(let k=0;k<6;k++){
   d.esfera(10.618,r+.891,z+(k-2.5)*.342,.307,.182,.262,k%3?0x859846:0xeab344)
   b(10.973,.068+k*.091,z,.05,.038,2.298,0xaba195)
  }
 }
 b(10.117,1.067,-22.901,.312,2.154,1.675,0x78b0cd)
 if(d.detalle){
  for(let k=0;k<13;k++)for(let j=0;j<8;j++){
   b(10.288,.122+k*.157,-23.59+j*.198,.037,.154,.189,[0x8eb8cb,0x649dbc,0xafd0d6][(j*7+k*5+k*j)%3])
  }
  b(10.125,2.429,-22.667,.107,.599,.109,acero)
  b(10.322,2.675,-22.667,.485,.084,.101,acero)
  b(10.382,.996,-22.891,.147,.147,.13,0x3e4848)
  for(const x of [7.51,8.136]){
   d.tronco(x,r+.322,-19.738,.038,.038,.594,acero)
   d.viga(x,r+.6,-19.738,x,r+.678,-19.392,.039,acero)
   d.viga(x,r+.678,-19.392,x,r+.1,-19.185,.039,acero)
  }
 }
 // Pérgola con seis pórticos paralelos y tumbonas inclinadas junto a la torre.
 for(let i=0;i<6;i++){
  const x=19.338-3.089*i,t=.404*i
  for(const z of [-28.138+t,-31.636+t]){
   b(x,1.913,z,.29,3.84,.29,madera)
   b(x,.157,z,.326,.319,.326,0x473831)
  }
  b(x,3.818,t-29.844,.318,.246,4.822,madera)
  if(!d.detalle)continue
  b(x,2.227,t-27.942,.16,.477,.195,0x312e2a)
  b(x,2.247,t-27.826,.149,.327,.062,0xd4c099)
  if(i===5)continue
  for(const k of [0,1]){
   const u=x-.878-1.258*k
   b(u,.24,t-29.542,.81,.136,1.706,0x957f66)
   b(u,.374,t-29.542,.85,.154,1.688,0xd9d0b8)
   for(const s of [-1,1]){
    b(u,.117,t-29.542+s*.67,.723,.268,.119,madera)
    d.viga(u+s*.339,r+.375,t-30.276,u+s*.339,r+.793,t-30.881,.064,crema)
   }
   for(let j=0;j<5;j++)b(u,.397+.092*j,t-30.329-.141*j,.823,.157,.169,0xd3bca3)
   b(u,.841,t-30.9,.793,.146,.252,0xeadfcd)
  }
 }
 const giro=Math.atan2(.404,3.089)
 for(const z of [-27.112,-30.602])d.caja(11.612,r+3.642,z,15.964,.273,.239,giro,0x4d2e25)
 if(d.detalle){
  for(let i=0;i<29;i++)b(3.796+i*.556,3.957,-27.819-i*.0727,.149,.148,4.411,madera)
  d.caja(11.592,r+3.762,-28.86,15.808,.042,3.384,giro,crema)
 }
 // Los setos del borde que da a la calle se detienen antes de la portería.
 b(.559,.433,-15.59,32.446,.858,.658,0x415737)
 b(5.94,.356,-34.638,41.176,.761,1.226,0x596638)
 if(d.detalle){
  for(let j=0;j<19;j++)d.esfera(-14.957+j*1.723,r+.849,-15.65,.959,.288,.37,j%2?0x50663a:0x607545)
  for(let j=0;j<5;j++)d.arbol(17.53-j*6.273,-34.682,r+4.698,'palma')
  for(let j=0;j<7;j++)b(21.49,.462,-27.657-.241*j,.058,.92,.056,acero)
  b(21.49,.922,-28.379,.092,.086,1.674,acero)
 }
 d.orientar()
}
function camara(vista,nombre,u,v,h,rumbo,inclinacion,campo){
 const [x,z]=punto(u,v)
 return {vista,nombre,ojo:[x,h,z],origen,rumbo:rumbo-A,inclinacion,campo}
}
export function instalarPiscinaPalmetto(q){
 const frente=q.dibujar
 q.dibujar=d=>{frente(d);dibujar(d)}
 const [u,v,w,f]=deck
 q.solidos.push(Float32Array.from([[-1,-1],[1,-1],[1,1],[-1,1]].flatMap(([s,t])=>punto(u+s*w/2,v+t*f/2))))
 q.alto=6.1
 q.altosSolidos=[5.78,4.04,4.04,3.42]
 q.perspectivas=[
  camara('torres','Portería entre las dos torres',25.253,-.539,4.61,-.02267,-.15266,94.95),
  camara('piscina','Piscinas y pérgola',25.598,-27.189,5.16,-1.85514,-.04748,77.94)
 ]
}
