// Calle 103. Planta c26988 del inventario y foto oblicua desde Danges.
// Ver norte/villaTejas103.md para los límites de la identificación.
import {cota} from './terreno.js'

const X=-3797.7,Z=-1394.1,A=-1.994
const {sin,cos,atan2}=Math
const mundo=(u,v)=>[X+u*cos(A)+v*sin(A),Z-u*sin(A)+v*cos(A)]
const cal=0xf4f1e8,yeso=0xe9e6da,gris=0xaaa799,hierro=0xd9dcd4,
 fondo=0x434648,cristal=0x455962,canto=0x834733,barro=0xb76246
// Centro, ancho y saliente de los tres cuerpos hacia la 103.
const cuerpos=[[-9.289,3.444,5.56],[-2.107,3.406,5.443],[8.257,4.598,5.66]]
function dibujar(d){
 d.orientar(X,Z,A)
 const b=(x,y,z,w,h,f,c,a=0)=>d.caja(x,y,z,w,h,f,a,c)
 const suelo=(x,z)=>cota(...mundo(x,z))-cota(X,Z)
 const cerca=d.detalle
 b(-.244,2.405,-1.242,21.56,5.916,8.954,yeso)
 b(10.782,2.401,-.426,.532,5.87,2.27,cal)
 b(-.23,.007,-1.246,21.676,1.053,9.01,gris)
 b(-.232,5.352,-1.246,21.99,.176,9.36,cal)
 d.tejado(-.237,5.423,-1.246,22.194,1.013,9.57,0x9f573c)
 function vano(x,y,z,w,h,a=0){
  const p=(avance,u,v,l,t,f,c)=>b(x+u*cos(a)+avance*sin(a),y+v,z-u*sin(a)+avance*cos(a),l,t,f,c,a)
  p(.025,0,0,w+.217,h+.208,.122,cal)
  p(.094,0,0,w+.076,h+.065,.075,fondo)
  p(.147,0,0,w,h,.052,cristal)
  if(!cerca)return
  p(.188,0,0,.038,h,.047,hierro)
  p(.184,0,h*.287,w,.033,.04,hierro)
  p(.152,0,-h*.5-.067,w+.283,.081,.263,gris)
  p(.154,0,h*.5+.098,w+.276,.105,.284,cal)
 }
 for(const [i,[x,w,z]] of cuerpos.entries()){
  const f=z-3.171
  b(x,2.456,z-f*.5,w,5.823,f,cal)
  b(x,.122,z-f*.5,w+.064,.797,f+.067,gris)
  b(x,5.264,z-f*.5,w+.315,.205,f+.325,yeso)
  b(x,5.39,z-f*.5,w+.672,.156,f+.639,canto)
  // Faldón de barro cocido y remates de limatesa.
  const ancho=w+.878,largo=f+1.286,centro=z-f*.5-.274
  d.tejado(x,5.453,centro,ancho,.943,largo,i===0?barro:0xb85d42)
  if(cerca){
   d.viga(x-ancho*.17,6.4,centro,x+ancho*.17,6.4,centro,.149,canto)
   for(const s of [-1,1])for(const t of [-1,1])
    d.viga(x+s*ancho*.17,6.393,centro,x+s*ancho*.5,5.463,centro+t*largo*.5,.124,barro)
   for(let j=0,n=Math.round(ancho/.185);j<n;j++){
    const u=x+ancho*((j+.5)/n-.5)
    d.viga(u,5.5,centro+largo*.5-.093,u,5.431,centro+largo*.5+.046,.096,j%3?barro:canto)
   }
  }
  vano(x,4.026,z,w*.537,1.226)
  vano(x,1.676,z,w*.565,1.362)
  if(cerca)for(let k=0;k<3;k++)b(x,2.81+.08*k,z+.028,w+.053,.043,.056,k===2?cal:gris)
 }
 for(const [x,w] of [[-5.673,3.725],[2.777,6.289]]){
  vano(x,4.02,3.239,w*.592,1.324)
  b(x,1.336,3.294,w*.754,2.672,.161,fondo)
  if(cerca){
   for(let j=0;j<4;j++)b(x+w*.17*(j-1.5),1.414,3.401,w*.164,2.353,.093,0x744b34)
   b(x,2.67,3.477,w*.81,.16,.574,cal)
   b(x-.129,1.339,3.462,.036,.56,.082,hierro)
   b(x,.188,3.54,w*.818,.329,.828,gris)
  }
 }
 // El costado claro y los patios quedan detrás del cerramiento.
 for(const s of [-1,1])for(const y of [1.758,4.115]){
  for(const z of [-3.846,1.749])vano(s<0?-11.027:10.535,y,z,1.272,1.132,s*Math.PI/2)
 }
 for(let i=0;i<6;i++)for(const y of [1.732,4.087])vano(-9.341+i*3.645,y,-5.728,1.799,1.302,Math.PI)
 b(-.242,-.203,6.61,21.801,.462,6.639,0xa9a379)
 for(const [x,w] of [[-5.67,3.59],[2.787,6.117]])d.adoquin(x,6.94,w,6.856,0xcebfaa,.051)
 // El lindero se escalona sin invadir la acera.
 const z=9.617
 const paños=[-11.023,-7.44,-3.923,-.299,2.933,5.896,10.644]
 for(const x of paños){
  const y=suelo(x,z)
  b(x,y+.802,z,.277,2.631,.302,cal)
  b(x,y+2.142,z,.309,.101,.347,yeso)
 }
 for(let i=1;i<paños.length;i++){
  const w=paños[i]-paños[i-1]-.245,x=(paños[i]+paños[i-1])*.5,y=suelo(x,z)
  const bajo=(i===2||i===4||i===5)?.058:.47
  b(x,y+bajo*.5-.2,z,w,bajo+.4,.218,yeso)
  b(x,y+2.031,z,w,.099,.182,hierro)
  b(x,y+bajo+.017,z,w,.086,.183,hierro)
  if(!cerca)continue
  const n=Math.round((2-bajo)/.112)
  for(let j=0;j<n;j++)b(x,y+bajo+(2-bajo)*(j+.5)/n,z,w,.048,.064,hierro)
  for(let j=-1;j<=1;j++)b(x+j*w*.324,y+1+bajo*.5,z-.054,.045,2-bajo,.056,gris)
  if(bajo>.2)b(x,y+bajo+.012,z,w,.079,.265,gris)
 }
 for(const [x,w] of [[-9.258,2.672],[-2.083,2.892],[8.453,3.33]]){
  const y=suelo(x,8.572)
  b(x,y-.035,8.572,w,.614,1.325,0xbcb39f)
  b(x,y+.305,8.572,w+.103,.115,1.416,cal)
  for(let j=0;j<7;j++){
   const u=x+w*((j+.5)/7-.5)
   d.esfera(u,y+.605,8.597+.113*cos(j),.44,.493+.143*sin(j*3.61),.435,j%3?0x536839:0x698438)
   if(cerca)d.mata(u,y+.522,8.848,.59+.245*cos(j),j*1.817,j%2?0x668047:0x427039)
  }
 }
 d.arbol(8.123,7.184,6.146,'copa')
 d.arbol(-1.243,7.262,5.524,'copa')
 d.orientar()
}
const [x,z]=mundo(-10.964,19.625),[u,v]=mundo(-1.86,4.985)
const reja=(a,b)=>[...mundo(a,9.46),...mundo(b,9.46),...mundo(b,9.769),...mundo(a,9.769)]
export const villaTejas103=[{
 id:'villa-tejas-103',n:'Cubiertas de la 103 junto a Danges',dir:'Calle 103 entre carreras 50 y 51',
 fuente:'https://cdn2.infocasas.com.uy/repo/img/6a0e07f99eea1_infocdn__97350-25-18795340jpeg.jpeg',
 alcance:'Aleros de teja y cerramiento vistos desde Danges · atribución probable, puertas y fondo estimados',
 x,z,a:atan2(u-x,z-v),radio:116,elevacion:-.089,ocultar:[[X,Z]],alturaJuego:6.481,pisosJuego:2,
 alto:2.144,solidos:[reja(-11.103,10.754)],dibujar
}]
