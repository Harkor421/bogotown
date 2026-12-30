// Vista a través del solar de la calle 109 junto a la carrera 49E.
// Plantas 707107803 y 707107804, © colaboradores de OpenStreetMap.
// Ver norte/villaSolar109.md. La foto no muestra los accesos.
import {cota} from './terreno.js'

const {sin,cos,atan2,PI}=Math
const A=1.115,X=-4232.6,Z=-1432.8
const punto=(u,v)=>[X+u*cos(A)+v*sin(A),Z-u*sin(A)+v*cos(A)]
const rect=(a,b,c,d)=>[...punto(a,b),...punto(a,d),...punto(c,d),...punto(c,b)]
const vecino=[-4227.4,-1491.7],fondo=[-4246.8,-1519.1]
const cal=0xf4f3ee,blanco=0xe8eae4,gris=0x939995,acero=0x899193,
 zinc=0xb9bfbd,carbon=0x354448,cobre=0x765744,agua=0x527078

// Malla a ras del relieve. La tierra y la hierba se calculan aquí mismo.
// La semilla garantiza que las manchas no cambien al volver a la cuadra.
function suelo(T){
 const geometria=new T.PlaneGeometry(15.32,30.41,8,16).rotateX(-PI/2)
 const p=geometria.attributes.position,u=69.435,v=-21.59,base=cota(...punto(u,v))
 for(let j=0;j<p.count;j++){
  const h=cota(...punto(u+p.getX(j),v+p.getZ(j)))
  p.setY(j,h-base+.053)
 }
 geometria.computeVertexNormals()
 const w=128,h=256,a=new Uint8Array(w*h*4)
 let semilla=10957
 function azar(){
  semilla=(Math.imul(1664525,semilla)+1013904223)>>>0
  return semilla/4294967296
 }
 for(let i=0;i<w;i++)for(let j=0;j<h;j++){
  const k=(j*w+i)*4
  const ondula=.11*sin(i*.106+j*.069)+.063*cos(i*.164-j*.216)
  const pasto=Math.max(0,Math.min(1,j*.0071-.361+ondula+.34*(azar()-.5)))
  const grano=(azar()-.5)*43+13*sin(j*.067)+11*cos(i*.08)+6*sin(i*.347+j*.288)
  a[k]=Math.round(158-52*pasto+grano)
  a[k+1]=Math.round(116+25*pasto+grano)
  a[k+2]=Math.round(79-23*pasto+grano)
  a[k+3]=255
 }
 const map=new T.DataTexture(a,w,h)
 map.colorSpace=T.SRGBColorSpace
 map.generateMipmaps=true
 map.magFilter=T.LinearFilter
 map.minFilter=T.LinearMipmapLinearFilter
 map.needsUpdate=true
 return {geometria,map}
}

function dibujar(d){
 const b=(x,y,z,w,h,f,c=cal)=>d.caja(x,y,z,w,h,f,0,c)
 function vano(x,y,z,w,h,c){
  b(x,y,z,w+.149,h+.142,.104,zinc)
  b(x,y,z+.065,w,h,.079,c)
  if(!d.detalle)return
  d.cristalClaro(x,y,z+.118,w-.029,h-.025,.041,0x81979a)
  if(w>1)b(x,y,z+.154,.041,h,.027,cal)
 }

 // La casa a la izquierda del solar tiene una medianera alta y reja.
 d.orientar(...vecino,A-.009)
 b(0,-.174,.001,12.112,1.126,19.768,gris)
 b(.001,1.498,.053,11.964,3.213,19.571,blanco)
 b(-.196,4.414,-1.068,11.544,2.756,17.568,cal)
 b(-.191,5.856,-1.031,11.768,.157,17.829,blanco)
 b(-.133,3.081,.009,12.121,.192,20.004)
 for(const x of [-3.489,1.845])vano(x,4.535,7.751,2.365,1.506,agua)
 vano(-3.045,1.536,9.858,3.484,1.658,agua)
 vano(.782,1.319,9.859,1.412,2.421,cobre)
 b(3.822,1.365,9.886,3.112,2.521,.121,gris)
 d.perfiles(3.822,1.372,9.985,3.046,2.481,.111,8,true,blanco)
 d.orientar(...vecino,A-.009+PI/2)
 b(.176,3.413,5.741,18.863,.558,.37,0xc5c9c6)
 b(-2.801,4.742,5.645,10.076,2.927,.282,blanco)
 b(-2.741,6.182,5.687,10.243,.108,.321,cal)
 b(5.935,4.284,5.706,7.297,1.572,.208,0xd4d7d4)
 b(5.943,5.089,5.746,7.372,.103,.241,cal)
 d.verja(5.855,4.543,5.897,7.17,.878,.061,acero)
 if(d.detalle){
  for(let j=0;j<6;j++)b(2.544+j*1.313,4.514,5.925,.05,1.021,.061,0x525b5b)
  b(5.829,5.019,5.926,6.732,.063,.076,acero)
 }

 // Al fondo solo se distingue parte del segundo piso. En la franja de
 // la derecha baja la cubierta. El frente de la 110 se deja sin letrero.
 d.orientar(...fondo,A+.058)
 b(0,-.113,.004,17.157,.994,18.326,gris)
 b(0,1.485,0,17.092,3.195,18.252,blanco)
 b(.016,3.038,.012,17.383,.185,18.498)
 b(-2.67,4.34,0,11.696,2.619,18.211)
 b(-2.66,5.664,.022,11.939,.139,18.484,blanco)
 b(-2.67,5.859,9.148,11.782,.377,.163)
 b(-2.675,6.062,9.156,11.882,.051,.229,0xcdccc8)
 for(const x of [-7.774,-4.053,-2.266,1.995]){
  const w=x< -7?1.104:x>1?1.51:1.593
  vano(x,4.473,9.142,w,1.334,x===-4.053?cobre:0x455b60)
  d.perfiles(x,4.467,9.333,w,1.354,.052,5,false,0xa5a8a2)
  if(d.detalle)b(x,4.54,9.355,w,.044,.053,zinc)
 }
 for(const x of [-6.614,-5.707,-.631,.506])vano(x,4.784,9.14,.417,.351,carbon)
 for(const x of [-5.47,1.935])b(x,5.976,6.046,1.211,.484,.893,carbon)
 d.orientar(...fondo,A+.058+PI)
 for(const x of [-.577,3.065,6.418])vano(x,4.481,9.132,1.964,1.561,agua)
 vano(4.874,1.462,9.166,3.983,1.639,agua)
 vano(.927,1.342,9.199,1.442,2.412,cobre)
 b(-4.247,1.438,9.194,5.842,2.563,.119,acero)
 d.perfiles(-4.247,1.438,9.299,5.799,2.518,.137,8,true,blanco)

 // Tres lados del lote. La foto muestra un muro oscuro detrás de la
 // hierba y enredaderas en el costado derecho. El lado de la 109 queda libre.
 d.orientar(...punto(69.435,-21.59),A)
 d.superficie(0,0,0,'Suelo de la calle 109',suelo)
 b(-7.694,1.229,0,.196,3.406,30.561,0x919a91)
 b(-7.687,2.972,-11.762,.192,1.884,6.75,0x848f85)
 b(-7.689,2.955,3.428,.249,.076,23.773,0xb9c1b5)
 b(.001,1.027,-15.287,15.464,3.145,.201,0x60685e)
 b(0,2.613,-15.285,15.536,.078,.228,0x858e7e)
 b(7.702,1.012,.01,.161,2.681,30.542,0x48613c)
 if(d.detalle){
  for(let i=0;i<11;i++)b(.002,.304+i*.196,-15.179,15.265,.017,.021,0x535b52)
  for(let j=0;j<10;j++)b(-7.656,1.366,-13.951+3.136*j,.193,2.913,.057,0x788074)
 }
 d.orientar()
 d.arbol(...punto(61.774,-11.458),8.192,'copa')
 for(let i=0;i<26;i++){
  const [x,z]=punto(77.287+.082*cos(i*6.81),-35.732+i*1.093)
  d.esfera(x,1.374+.125*sin(i*1.55),z,.374,1.291+.122*cos(i*1.77),.75,i%2?0x56783d:0x65813f)
  if(d.detalle)d.mata(x,1.693,z,.993+.291*sin(i*1.189),i*3.105,i%2?0x436932:0x738d3b)
 }
 if(!d.detalle)return
 for(let i=0;i<81;i++){
  const [x,z]=punto(69.604+6.572*sin(8.438*i),-21.963+11.741*cos(6.76*i))
  d.mata(x,.035,z,.192+.094*cos(i*.93),i*1.901,i%3?0x7f9537:0x728939)
 }
 for(let i=0;i<38;i++){
  const [x,z]=punto(69.717+6.493*sin(7.154*i),-10.558+3.685*cos(3.842*i))
  d.caja(x,.049,z,.167+.072*cos(1.13*i),.092,.155,1.29*i,i%2?0x95745d:0xa49074)
 }
}

const [x,z]=punto(74.872,-4.888),[u,v]=punto(69.264,-30.226)
export const villaSolar109=[{
 id:'villa-solar-109',n:'Solar de la calle 109',dir:'Calle 109 #49E-57',
 fuente:'https://www.ciencuadras.com/inmueble/lote-en-venta-en-villa-santos-barranquilla-3506200',
 alcance:'Lote abierto, costado vecino y piso alto del fondo · identificación probable, entradas estimadas',
 x,z,a:atan2(u-x,z-v),elevacion:.047,radio:124,
 ocultar:[vecino,fondo],pisosJuego:2,alturaJuego:6.236,
 solidos:[rect(61.636,-36.904,61.842,-6.352),rect(61.702,-36.984,77.203,-36.783),rect(77.042,-36.848,77.226,-6.366)],
 alto:2.958,dibujar
}]
