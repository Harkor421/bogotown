// Torres de Galicia, calle 105. Ver norte/villaGalicia.md.
// Eje X de fachada hacia la carrera 50. Cada bloque toma su propia cota.
const A=-2.01,cs=Math.cos(A),sn=Math.sin(A)
const arena=0xead4ab,cal=0xf0eadc,gris=0xaeb9c2,teja=0xbb6046
const perfil=0xece9df,sombra=0x302d2a,tierra=0x584039,piedra=0xd0c5b2
const vidrio=0x30444f,hoja=0x456237,ocre=0xd6b987
const tramos=[
 // Planta, eje de la hendidura, ancho, medianera posterior, frente, fondo del hueco.
 [[-3889.1,-1479.2],-1.18,19.55,-4.78,4.46,-.61,gris],
 [[-3908.2,-1449.4],-1.21,22.46,-6.02,5.84,-2.37,teja],
 [[-3872.3,-1514.9],.09,21.98,-6.37,5.39,3.72,gris]
]
const punto=([x,z],u,v)=>[x+u*cs+v*sn,z-u*sn+v*cs]
const alto=25.86,base=3.68,paso=3.12

function placa(g){
 g.fillStyle='#e9e1d1';g.fillRect(0,0,1024,128)
 g.textAlign='center';g.textBaseline='middle';g.font='bold 83px Georgia'
 g.fillStyle='#fbf7ec';g.fillText('TORRES DE GALICIA',515,59,990)
 g.fillStyle='#847a6a';g.fillText('TORRES DE GALICIA',511,64,990)
}

// Una logia retraída por ala. Repetimos la losa, el parapeto, la corredera
// y las ventanas. La profundidad del centro cambia varios metros entre plantas.
function nivel(c,cerca,t,j){
 const [,e,w,atras,z,f,color]=t,b=w/2,brisa=j===1
 c(0,.103,(atras+f)/2,w+.13,.212,f-atras+.14,cal)
 // Paño central de ventanas oscuras con antepecho curvado visto sobre la entrada.
 c(e,1.759,f+.051,4.37,2.41,.13,0x28343c)
 for(let k=-2;k<=2;k++){
  const v=f+.29-k*k*.064
  c(e+k*.884,1.026,v,.902,1.949,.287,brisa?gris:arena)
  c(e+k*.884,3.005,v,.905,.253,.303,brisa?gris:cal)
  if(cerca)c(e+k*.875,2.455,f+.138,.035,.912,.042,sombra)
 }
 for(const s of [-1,1]){
  const coste=e+s*2.302,largo=b-s*coste,u=coste+s*largo/2
  c(u,1.527,(f+z)/2-1.176,largo,3.125,z-f-.444,cal)
  c(u,.117,z-.63,largo+.075,.24,1.862,perfil)
  c(coste+s*.512,1.57,(z+f+.16)*.5,1.056,3.144,z-f+.505,color)
  c(s*(b-.328),1.577,z-.633,.652,3.135,1.645,color)
  c(u,2.965,z-.68,largo,.239,1.618,cal)
  const centro=coste+s*(largo+.384)*.5,an=largo-1.694
  c(centro,1.537,z-1.356,an,2.496,.107,vidrio)
  c(centro,.401,z+.18,an+.054,.567,.217,perfil)
  c(centro,1.239,z+.191,an+.03,.087,.135,perfil)
  for(const n of [-1,0,1]){
   c(centro+n*an*.253,1.519,z-1.271,.059,2.481,.062,perfil)
   c(centro+n*an*.353,.935,z+.195,.051,.583,.082,perfil)
  }
  if(cerca){
   c(centro,.912,z+.182,an,.461,.048,j===1?0x738594:0x566a70)
   c(centro,1.179,z+.224,an,.05,.091,0xbfbfb6)
   c(centro+s*an*.286,1.537,z-1.23,an*.199,2.275,.044,0x938d7f)
   c(centro+s*an*.356,1.539,z-1.197,.084,2.27,.039,0xcdc2b2)
   c(centro,.233,z+.302,an,.039,.05,0xb7a792)
  }
  // Costados y posterior de lectura secundaria.
  for(const v of [atras+1.844,z-3.319]){
   c(s*(b+.032),1.729,v,.081,1.448,1.69,vidrio)
   c(s*(b+.111),1.007,v,.201,.09,1.87,cal)
   if(cerca)c(s*(b+.096),1.701,v,.074,1.427,.055,perfil)
  }
  for(const k of [.214,.642]){
   c(s*b*k,1.623,atras-.059,2.542,1.687,.096,0x34454c)
   c(s*b*k,.785,atras-.133,2.688,.104,.201,piedra)
   if(cerca)c(s*b*k,1.665,atras-.137,.051,1.681,.062,perfil)
  }
 }
}

function torre(d,t,j){
 const [origen,e,w,atras,z,f,color]=t
 d.orientar(...origen,A)
 const b=(u,y,v,a,h,l,c)=>d.caja(u,y,v,a,h,l,0,c)
 b(0,alto*.5-1,(atras+f)/2-.07,w,alto+2,f-atras-.14,cal)
 for(let i=0;i<7;i++){
  const y=base+i*paso
  d.planta('villa-galicia-'+j,0,y,0,0,1,emitir=>nivel(emitir,d.detalle,t,j))
  if(!d.detalle)continue
  if((i+2*j)%3===0){
   const x=e+((i+j)%2===0?-4.793:5.16)
   b(x,y+.715,z-.325,.889,.382,.399,0x934f3c)
   for(let k=-1;k<=1;k++)d.mata(x+k*.272,y+.846,z-.325,.736-k*.103,i+2*k,hoja)
  }
 }
 for(const s of [-1,1]){
  const l=w/2-2.226-e*s,u=s*(w-l)/2
  b(u,1.19,(z+f)*.5-.309,l,5.152,z-f-.071,color)
  b(u,1.771,z-.32,l-.775,2.817,.128,vidrio)
  for(let n=-2;n<=2;n++)b(u+n*(l-.788)/4,1.749,z-.23,.083,2.911,.112,perfil)
  if(d.detalle)d.verja(u,1.674,z-.094,l-.704,2.793,.08,0,perfil)
  b(u,25.676,(z+f)*.5,l+.135,.366,z-f+.692,cal)
  b(u,25.922,z+.176,l,.321,.16,color)
 }
 b(0,25.917,atras+.061,w,.312,.149,piedra)
 b(e,26.421,atras+1.701,4.538,1.637,2.808,arena)
 b(e,27.267,atras+1.703,4.697,.143,2.994,cal)
 // Vestíbulo alineado con el quiebre frontal. Franjas de sombra bajo el voladizo.
 b(e,1.485,f+.012,4.442,3.881,.28,sombra)
 d.bajoMarquesina(e,1.67,z-.472,4.537,3.896,.138,vidrio)
 for(let k=-2;k<=2;k++)b(e+k*1.108,1.74,z-.353,.073,3.543,.103,perfil)
 b(e,3.351,z+1.269,8.738,.548,3.944,cal)
 d.cieloRaso(e,3.039,z+1.48,7.672,.091,3.291,piedra)
 if(j===0)d.panel(e,3.339,z+3.255,0,4.284,.523,'torres-de-galicia',placa)
 if(d.detalle){
  for(const s of [-1,1]){
   b(e+s*.159,1.446,z-.241,.052,.626,.066,0xdcd9cc)
  }
 }
 // La cota de la 105 está por debajo del vestíbulo.
 const recorrido=j===1?4.73:7.22
 // Adoquín inclinado siguiendo el terreno desde la losa hasta el andén.
 const fin=[17.914,13.121,17.914][j],inicio=z+recorrido-.84
 d.adoquin(e,(inicio+fin)/2,5.887,fin-inicio,0xcbbea9)
 for(const s of [-1,1]){
  d.adoquin(e+s*3.006,(inicio+fin)/2,.141,fin-inicio,0xa78e79)
  const l=fin-z-3.19
  for(let h=0;h<4;h++){
   const v=z+3.096+(h+.5)*l*.25,y=-.045*v
   b(e+s*3.527,y-.097,v,.882,.457,l*.251,0xaa9e87)
   d.esfera(e+s*3.527,y+.267,v,.45,.386,l*.155,0x547936)
   if(d.detalle)d.mata(e+s*3.574,y+.139,v,.747+.199*Math.cos(v),v,hoja)
  }
 }
 for(let i=0;i<4;i++){
  const largo=recorrido*(1-i*.25)
  b(e,-.814+i*.124,z-.529+largo/2,5.694-i*.124,1.105,largo,cal)
  b(e,-.237+i*.124,z-.54+largo,5.706-i*.124,.053,.226,piedra)
 }
 for(const s of [-1,1]){
  const cx=e+s*5.192
  b(cx,-.214,z+1.219,4.218,1.327,2.823,cal)
  b(cx,.429,z+1.227,3.969,.106,2.585,tierra)
  for(let n=-2;n<=2;n++){
   d.mata(cx+n*.686,.48,z+2.041,.86+.154*Math.cos(n+j),s*n,hoja)
   if(d.detalle)d.esfera(cx+n*.692,.957+.124*Math.sin(2*n+j),z+2.241,.193,.128,.234,(j+n)%2?0xc9466f:0xf5deb1)
  }
  if(s<0||j===2)d.arbol(cx,.939+z,8.391+j*.651,'palma')
 }
}

const ids=['villa-galicia','villa-galicia-50','villa-galicia-51b']
function vista(j,n){
 const [o,e]=tramos[j],dist=[28.16,25.144,27.36][j]
 const [x,z]=punto(o,e+[2.53,-1.688,4.07][j],dist),[u,v]=punto(o,e,3.6)
 return {id:ids[j],n,x,z,a:Math.atan2(u-x,z-v),elevacion:j===1?-.389:-.317,
  dir:'Calle 105 #50-58 · Villa Santos',radio:131,
  fuente:'https://www.waze.com/es-419/live-map/directions/torres-de-galicia-calle-105-50-58-barranquilla?to=place.w.186908782.1868825677.15608603',
  alcance:'Acceso, celosía y balcones según la galería del conjunto. Distribución y acabado por bloque estimados.'}
}
export const villaGalicia=[{
 // Dos plantas en U tienen el centro fuera del polígono. Anclar en el cuerpo posterior.
 ...vista(0,'Torres de Galicia'),ocultar:tramos.map(t=>punto(t[0],0,t[3]+1.538)),
 pisosJuego:8,alturaJuego:alto,
 vistasPorHuella:{678023889:ids[1],751951944:ids[2]},
 dibujar(d){tramos.forEach((t,i)=>torre(d,t,i));d.orientar()}
},vista(1,'Torres de Galicia · hacia la 50'),vista(2,'Torres de Galicia · hacia la 51B')]
