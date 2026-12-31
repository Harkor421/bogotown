// Pabellones entre la piscina de Central Garden y la calle 99.
// Las anclas originales se conservan para reemplazar los volúmenes
// de la base. El desplazamiento y las dos fotos están en palmasPatio.md.
const {sin,cos,hypot,atan2}=Math
const A=-2.273,C=cos(A),S=sin(A)
const hueso=0xebe7e0,arena=0xb89982,acero=0x8c9397,cal=0xdadbd4
const perfiles=0x3b4143,vidrio=0x33464a,gris=0x555655,bronce=0x775b46
export const sitioPatioGarden=(u,v)=>[-2656.4+C*u+S*v,-2224.6-S*u+C*v]
const centro=sitioPatioGarden(11.49,15.225),fondo=sitioPatioGarden(5.81,5.76)
const poligono=(x,z,w,l)=>Float32Array.from([[-1,-1],[-1,1],[1,1],[1,-1]]
 .flatMap(([s,t])=>sitioPatioGarden(x+s*w/2,z+t*l/2)))
function pabellon(d){
 d.orientar(...centro,A)
 const b=(x,y,z,w,h,l,c,acabado)=>d.caja(x,1.248+y,z,w,h,l,0,c,acabado)
 // Zócalo, cubierta sobresaliente y franja de sombra bajo el dintel.
 b(0,-1.279,0,18.12,2.552,9.33,0xb1a792,'lavado')
 b(0,.018,0,18.174,.109,9.471,hueso)
 b(0,1.498,-.611,18.1,3.023,7.988,arena,'lajas')
 b(0,2.857,.133,18.09,.312,9.064,gris)
 b(0,3.086,0,17.916,.223,9.061,0x707574)
 for(const s of [-1,1]){
  b(0,3.164,s*4.514,18.097,.374,.182,hueso)
  b(8.958*s,3.164,0,.185,.374,9.031,hueso)
  b(8.911*s,1.429,3.924,.274,2.973,1.3,arena)
 }
 // Ventana doble, entrepaño, cuerpo blanco y corredera en sombra.
 for(const [x,w] of [[-8.54,.78],[-5.386,1.036],[-2.446,.516],[2.551,.468]]){
  b(x,1.41,3.973,w,2.832,1.232,arena,'lajas')
 }
 for(const [x,w] of [[-6.747,3.01],[-3.611,2.531]]){
  b(x,.686,3.992,w,1.211,1.154,arena)
  b(x,2.573,3.997,w,.37,1.167,arena)
  b(x,1.837,4.361,w,1.293,.061,perfiles)
  b(x,1.847,4.424,w-.15,1.161,.069,vidrio)
  b(x,1.218,4.487,w+.077,.122,.391,cal)
  for(const t of [-1,1])b(x+t*w*.16,1.83,4.49,.04,1.167,.04,acero)
 }
 b(-.999,1.569,4.127,2.318,3.142,1.171,hueso)
 b(1.282,1.943,3.977,2.219,1.732,1.223,arena,'lajas')
 if(d.detalle)for(let j=0;j<7;j++)b(1.231,.25+.116*j,4.135,2.164,.059,.32,hueso)
 b(5.71,1.384,3.436,5.937,2.624,.112,0x1d272a)
 for(const s of [-1,1]){
  b(5.71+s*1.487,1.396,3.521,2.825,2.473,.064,s>0?0x344749:0x2e3737)
  b(5.71+s*1.487,1.382,3.582,.048,2.454,.051,perfiles)
 }
 b(5.71,1.289,3.618,.084,2.521,.054,acero)
 b(5.71,2.685,3.977,5.918,.166,1.314,bronce)
 for(const x of [2.793,5.71,8.684])b(x,.531,4.534,.065,1.051,.067,cal)
 b(5.741,1.056,4.535,5.972,.083,.072,hueso)
 b(5.74,.122,4.536,5.974,.046,.05,cal)
 d.cristalClaro(5.721,1.838,4.535,5.868,.886,.035,0x789388)
 // El terreno desciende hacia la calle. Los peldaños quedan al costado.
 for(let n=0;n<6;n++){
  const h=1.28-.196*n
  b(-9.193-n*.281,h/2-1.319,2.429,.288,h,1.734,cal)
 }
 if(d.detalle){
  for(let i=0;i<6;i++)d.mata(9.423,.138,3.697-i*.889,.986,i,.5<i?0x45632c:0x566e33)
  for(let t=0;t<16;t++)b(-8.507+t*.171,.708,4.628,.04,1.067,.039,0x968374)
 }
}
function posterior(d){
 d.orientar(...fondo,A)
 const b=(x,y,z,w,h,l,c)=>d.caja(x,.23+y,z,w,h,l,0,c)
 // Solo el borde superior y parte de la pared blanca asoman tras la
 // primera cubierta. El cierre hacia la calle queda sin rótulo.
 b(0,.995,-.087,16.617,5.924,6.672,cal)
 b(0,3.604,3.252,15.964,.627,.091,vidrio)
 for(let i=0;i<11;i++)b(-7.691+i*1.526,3.615,3.344,.059,.685,.086,acero)
 for(const s of [-1,1]){
  b(8.146*s,1.805,3.298,.368,4.213,.378,hueso)
  b(4.011*s,1.647,3.284,5.419,1.052,.149,0x626d70)
 }
 b(0,3.896,0,19.121,.199,7.823,hueso)
 b(0,4.339,0,19.244,.649,7.884,0x3b4045)
 if(d.detalle)for(let i=-13;i<=13;i++)b(i*.686,4.673,0,.032,.036,7.691,gris)
}
const [x,z]=sitioPatioGarden(6.52,25)
function vista(vista,nombre,u,y,v,t,h,k,campo){
 const [m,n]=sitioPatioGarden(u,v)
 return {vista,nombre,origen:centro,ojo:[m,y,n],campo,
  rumbo:atan2(t-u,v-k)-A,inclinacion:atan2(y-h,hypot(t-u,v-k))}
}
export const palmasPatio=[{
 id:'palmas-garden-pabellones',n:'Central Garden · pabellones',dir:'Entre la piscina y la calle 99',
 fuente:'https://www.fincaraiz.com.co/apartamento-en-arriendo-en-buenavista-barranquilla/193042946',
 alcance:'Frente del pabellón claro y cubierta posterior. Posición, uso y caras ocultas por verificar.',
 x,z,a:atan2(centro[0]-x,z-centro[1]),elevacion:-.184,radio:184,
 ocultar:[[-2667.675,-2236.9],[-2654.8,-2232.5]],
 reubicarColision:true,
 solidos:[poligono(11.49,15.225,18.1,9.21),poligono(5.81,5.724,16.617,6.774),
  poligono(1.59,17.654,1.685,1.734)],altosSolidos:[4.86,5.18,1.542],alto:5.18,
 medidasPorHuella:{679342348:[4.6,arena,1],679342349:[4.89,cal,1]},
 perspectivas:[
  vista('ventanal','Corredera del césped',14.842,3.174,26.727,15.645,2.734,19.774,49),
  vista('cubiertas','Cubiertas hacia la calle 99',14.078,18.517,32.541,9.512,3.99,11.483,56),
  vista('lateral','Costado y pabellón posterior',-3.751,3.411,17.548,4.883,3.584,9.321,51)
 ],
 dibujar(d){pabellon(d);posterior(d);d.orientar()}
}]
