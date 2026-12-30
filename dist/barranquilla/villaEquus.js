// Equus, calle 103. Referencia del costado alto en norte/villaEquus.md.
// © colaboradores de OpenStreetMap, ODbL. Se conserva la concavidad de la planta.
import {cota} from './terreno.js'
const {cos,sin,atan2,PI}=Math
const X=-3872.5,Z=-1310.4,A=atan2(24.1,10.9)
const marfil=0xf3f1eb,blanco=0xfaf9f2,perla=0xd3d7d3,
 gris=0xa3abae,aluminio=0xc7c9c8,sombra=0x48555a,vidrio=0x61747a
const base=[[-13.26,-6.51],[-13.19,6.51],[-.49,3.52],[7.54,6.47],[13.26,6.51],[13.19,-6.51]]
const sitio=(u,v)=>[X+u*cos(A)+v*sin(A),Z-u*sin(A)+v*cos(A)]
const altura=34.45
const cotaVentana=i=>5.522+i*2.685
function muros(T){
 const p=new T.Shape()
 for(const [j,[x,z]] of base.entries())p[j?'lineTo':'moveTo'](x,-z)
 p.closePath()
 const geometria=new T.ExtrudeGeometry(p,{depth:altura+1.2,bevelEnabled:false})
 geometria.rotateX(-PI*.5).translate(0,-1.2,0)
 return {geometria}
}

function planta(b,cerca){
 // En el testero hacia la 49D solo se ven las columnas de vanos
 // estrechos. Se calibra su intervalo con las filas del remate.
 b(-13.252,0,-.759,.149,1.329,1.195,marfil)
 b(-13.314,0,-.759,.073,1.187,1.109,sombra)
 b(-13.317,-.073,2.683,.105,1.212,.637,gris)
 b(-13.372,-.068,2.689,.049,1.125,.512,vidrio)
 if(cerca){
  b(-13.347,-.007,-.742,.061,1.201,.064,blanco)
  b(-13.361,-.641,-.759,.116,.051,1.208,perla)
  b(-13.396,-.681,2.691,.092,.052,.611,marfil)
 }
 // Distribución aproximada en las caras sin toma directa.
 for(const x of [-10.638,-6.422,1.962,6.382,10.523]){
  b(x,0,-6.527,2.231,1.52,.126,perla)
  b(x,0,-6.593,2.097,1.335,.041,sombra)
  if(cerca)b(x,0,-6.626,.049,1.381,.043,aluminio)
 }
 for(const z of [-3.8,2.091]){
  b(13.227,0,z,.136,1.58,2.08,marfil)
  b(13.321,-.013,z,.08,1.431,1.938,vidrio)
  if(cerca)b(13.371,0,z,.062,1.479,.059,aluminio)
 }
 b(10.389,.027,6.535,3.632,1.67,.128,perla)
 b(10.386,.036,6.603,3.516,1.52,.055,sombra)
 if(cerca)for(const x of [9.699,11.082])b(x,0,6.647,.068,1.579,.041,aluminio)
}
function panos(b,cerca){
 b(0,0,.049,3.264,1.755,.107,marfil)
 b(0,0,.122,3.102,1.623,.059,vidrio)
 b(0,-.876,.117,3.392,.093,.258,blanco)
 if(cerca){
  for(const x of [-.532,.532])b(x,0,.179,.061,1.664,.044,aluminio)
  b(0,.524,.18,3.132,.047,.046,aluminio)
 }
}
function frente(d,i,j,n){
 const [x,z]=base[i],[u,v]=base[j],a=atan2(z-v,u-x),ancho=Math.hypot(u-x,v-z)
 const dia=(p,t)=>[x+cos(a)*p+sin(a)*t,z-sin(a)*p+cos(a)*t]
 const b=(p,h,t,w,k,f,c)=>{
  const [r,s]=dia(p,t)
  d.caja(r,h,s,w,k,f,a,c)
 }
 for(let piso=0;piso<11;piso++){
  const h=cotaVentana(piso)
  for(let j=0;j<n;j++){
   const [r,s]=dia(ancho*(j+.5)/n,0)
   d.planta('equus-103-panos',r,h,s,a,1,c=>panos(c,d.detalle))
  }
 }
 for(let k=0;k<=n;k++)b(k*ancho/n,18.818,.036,.167,29.82,.222,perla)
 b(ancho*.5,34.329,.032,ancho+.074,.169,.241,blanco)
 b(ancho*.5,3.826,.144,ancho,.277,.471,blanco)
 b(ancho*.5,2.274,.062,ancho-.221,2.718,.157,sombra)
 if(d.detalle)for(let j=0;j<7;j++)b(ancho*(j+.5)/7,2.294,.16,.069,2.787,.086,aluminio)
}

function torre(d){
 d.orientar(X,Z,A)
 d.superficie(0,0,0,'Contorno de Equus',muros,marfil)
 const b=(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
 // Franja gris estrecha junto a los vanos. El costado blanco es casi ciego.
 b(-13.279,19.121,1.142,.138,30.564,1.466,gris)
 b(-13.316,19.085,1.925,.102,30.532,.103,perla)
 b(-13.228,19.073,-6.321,.21,30.604,.316,marfil)
 b(-13.233,19.07,6.299,.158,30.611,.343,perla)
 b(-13.282,34.373,0,.239,.154,13.087,blanco)
 b(-13.29,1.382,-.021,.186,4.859,12.948,perla)
 for(let j=0;j<11;j++){
  const h=cotaVentana(j)
  d.planta('equus-103-planta',0,h,0,0,1,c=>planta(c,d.detalle))
 }
 frente(d,1,2,3)
 frente(d,2,3,2)
 b(-2.235,17.653,-6.564,2.141,33.196,.173,gris)
 b(10.369,1.741,6.47,5.636,4.303,.288,perla)
 b(10.254,1.961,6.655,3.711,3.441,.119,sombra)
 b(10.278,3.82,7.272,5.832,.219,1.914,marfil)
 for(const x of [9.354,11.193])b(x,1.723,6.748,1.722,2.651,.081,vidrio)
 if(d.detalle){
  b(10.127,1.671,6.825,.039,.583,.068,aluminio)
  b(10.33,1.671,6.825,.039,.583,.068,aluminio)
 }
 // Acceso y jardineras estimados, sin letrero ni número inventados.
 d.adoquin(10.318,10.814,4.775,7.678,perla)
 d.adoquin(-8.262,10.316,5.218,8.081,0xaea99b)
 for(const x of [-4.853,-3.659,-2.466,-1.272,-.079,1.114,2.308,3.501,4.694,5.887]){
  const y=cota(...sitio(x,10.661))-cota(X,Z)
  d.esfera(x,y+.292,10.661,.77,.469,.625,0x486829)
  if(d.detalle)d.mata(x,y+.359,10.731,.899,x,0x577534)
 }
 d.orientar()
}
function vista(vista,nombre,[x,z],h,[u,v],inclinacion,campo,encuadre){
 return {vista,nombre,origen:[x,z],ojo:[x,h,z],rumbo:atan2(u-x,z-v),inclinacion,campo,encuadre}
}
const lado=vista('costado','Costado hacia la carrera 49D',sitio(-40.832,8.693),1.65,sitio(-13.27,.256),-.417,58,.56)
const calle=vista('calle','Volumen desde la calle 103',sitio(-19.718,14.624),1.65,sitio(2.553,4.623),-.446,67,.738)
const recorte=vista('desde-49d','Remate desde el patio de la 49D',[-3940.6933,-1210.9786],1.826,sitio(-13.267,.23),-.261,30,.274)
export const villaEquus=[{
 id:'villa-equus',n:'Edificio Equus',dir:'Calle 103 #49E-29/49',
 fuente:'https://www.puntopropiedad.com/inmueble/122e-c005-19640cf-5b8b392f50bb-7f6b',
 alcance:'Costado alto y franja gris visibles sobre los árboles de la 49D. Doce niveles, altura aproximada. Acceso y frente de calle pendientes de foto.',
 x:lado.ojo[0],z:lado.ojo[2],a:lado.rumbo,elevacion:lado.inclinacion,radio:172,
 perspectivas:[lado,calle,recorte],ocultar:[[X,Z]],alturaJuego:altura,pisosJuego:12,dibujar:torre
}]
