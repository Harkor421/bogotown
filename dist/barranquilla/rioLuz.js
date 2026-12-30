// Edificio Luz, calle 90. La ventana, las celosías y la reja de la calle,
// y la sala de muestra proceden de las dos fotos citadas en rioLuz.md.
const {atan2,cos,sin}=Math
const X=-1883.4,Z=-1672,A=.872
const punto=(u,v)=>[X+u*cos(A)+v*sin(A),Z-u*sin(A)+v*cos(A)]
const cal=0xe3e0cc,luz=0xf3efdd,sombra=0xb7b7aa,filo=0xd5d2bc,gris=0x858a94,
 ceniza=0x767e88,barrote=0x515659,oscuro=0x282b2e,hierro=0x1c2022,marco=0x272931,
 reflejo=0x56637d,hierba=0x697d35,helecho=0x7d9345,menta=0x317973
const vidrio=[0x323648,0x454760,0x34364c,0x272a36,0x3a3941]
const altura=15.6,aluminio=0x888985

// Plano de granito moteado. El mapa se genera en el navegador con semilla fija.
function granito(T){
 let s=11779
 const azar=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)
 const n=512,p=new Uint8Array(n*n*4)
 for(let i=0;i<n*n;i++){
  const v=azar()*15
  p.set([219+v,210+v,195+v,255],i*4)
 }
 for(let i=0;i<14000;i++){
  const x=azar()*n|0,y=azar()*n|0,r=azar()<.07?2:1
  const t=[0x998776,0xbfae99,0xf4ead5,0x8f877a,0x77695b,0x453e35,0xebe5dd][azar()*7|0]
  for(let a=0;a<r+1;a++)for(let b=0;b<r+1;b++){
   if(a+b&&azar()>.558)continue
   const k=((y+b)%n*n+(x+a)%n)*4
   p[k]=t>>>16;p[k+1]=t>>>8&255;p[k+2]=t&255
  }
 }
 const map=new T.DataTexture(p,n,n)
 map.wrapS=map.wrapT=T.RepeatWrapping
 map.repeat.set(2.899,2.821)
 map.magFilter=T.LinearFilter
 map.minFilter=T.LinearMipmapLinearFilter
 map.anisotropy=4;map.generateMipmaps=true
 map.colorSpace=T.SRGBColorSpace;map.needsUpdate=true
 return {geometria:new T.PlaneGeometry(6.232,5.934).rotateX(-Math.PI/2),map}
}

// La posición de la sala dentro de la planta es ilustrativa. Se deja libre
// el volumen que ocupa y se mantienen el muro de fondo y las losas de piso.
function sala(d,c){
 const y=6.346,v=2.052,u=-6.224
 const b=(a,h,z,w,H,l,t,r=0)=>c(u+a,y+h,v+z,w,H,l,t,r)
 const muro=0xf1ebe0,rodapie=0xc7bbab,tablero=0x897255,metal=0xa09883
 b(1.486,-.074,2.884,6.236,.144,5.958,0xdfd3c3)
 b(1.486,2.842,2.884,6.236,.128,5.958,muro)
 b(-.043,1.391,2.873,.093,2.785,5.789,muro)
 b(4.441,1.391,2.926,.175,2.785,5.755,muro)
 b(1.48,1.391,5.701,6.083,2.785,.176,muro)
 b(-.705,1.384,-.079,1.401,2.773,.162,muro)
 b(1.338,1.38,-.079,.974,2.774,.158,muro)
 b(.426,2.479,-.08,.865,.605,.16,muro)
 b(2.467,.535,.586,1.137,1.069,.111,0xcac5b9)
 b(2.481,1.096,.589,1.192,.061,.331,luz)
 b(1.867,1.39,-.048,.182,2.797,.982,muro)
 b(2.822,1.392,-.239,1.343,2.779,.21,muro)
 b(4.206,1.392,-.236,.424,2.778,.279,muro)
 b(3.742,1.4,-.402,1.209,2.813,.088,0xfbf8ed)
 b(3.052,.535,.586,.047,1.076,.137,luz)
 b(3.246,.543,.071,.092,1.081,.641,luz)
 b(3.943,.057,-.072,.85,.111,.134,rodapie)
 b(2.468,.057,.656,1.147,.113,.044,rodapie)
 b(-.705,.056,.021,1.422,.109,.055,rodapie)
 b(.023,.056,2.925,.043,.115,5.811,rodapie)
 b(.43,1.09,-.412,.865,2.174,.062,0x52483c)
 b(.43,1.077,-.268,.874,2.165,.043,0x342c25)
 for(let i=0;i<7;i++)b(.047+i*.127,1.069,-.201,.022,2.136,.025,hierro)
 for(const h of [.214,.565,1.078,1.604,2.037])b(.43,h,-.178,.881,.029,.032,hierro)
 b(.435,1.192,-.159,.752,.451,.025,0x261f19)
 const a=-.322
 b(1.313,1.073,.158,.955,2.141,.069,tablero,a)
 if(!d.detalle)return
 d.superficie(u+1.486,y+.003,v+2.884,'Luz · granito de la sala',granito)
 for(let j=0;j<4;j++){
  b(-.745+1.477*j,.004,2.877,.005,.004,5.623,rodapie)
  b(1.416,.004,.638+j*1.425,5.753,.004,.005,rodapie)
 }
 for(const h of [.499,.947])for(const s of [-1,1]){
  d.viga(u+.194,y+h,v-.133,u+.404,y+h+s*.19,v-.133,.012,hierro)
  d.viga(u+.404,y+h+s*.19,v-.133,u+.614,y+h,v-.133,.012,hierro)
 }
 for(let j=0;j<46;j++){
  const x=-.409+j*.0182
  b(1.313+x*cos(a)+.036*sin(a),1.073,.158-x*sin(a)+.036*cos(a),
   .005+.004*(.5+.5*sin(3*j)),2.098,.004,[0x937a5a,0x846e51,0x8d735b][j%3],a)
 }
 for(const h of [1.04,1.196]){
  b(1.706,h,.332,.093,.106,.035,metal,a)
  d.esfera(u+1.688,y+h,v+.378,.042,.039,.052,0xd5bf90)
 }
 b(.033,1.672,.41,.037,.121,.071,0xe6ddc3)
 b(.051,1.672,.41,.016,.066,.048,0xfffae3)
}

function torre(d,c){
 // Caja trasera continua y frente calado en el tramo de la vista interior.
 c(0,7.186,-3.279,20.018,16.828,9.592,cal)
 c(3.824,7.186,4.417,12.316,16.828,5.844,cal)
 c(-9.064,7.186,4.417,1.898,16.828,5.852,cal)
 c(-5.196,2.646,4.412,6.197,7.287,5.86,cal)
 c(-5.196,12.401,4.409,6.201,6.388,5.858,cal)
 c(-5.171,7.776,1.633,6.166,2.996,.277,cal)
 c(-5.194,7.787,7.289,6.19,2.969,.142,cal)
 c(0,15.63,-.118,20.169,.119,16.141,luz)
 c(0,15.722,-.144,19.738,.096,15.696,0xc5c2b5)
 c(0,.257,-.12,20.077,1.277,15.988,gris)
 c(-1.629,1.707,7.379,4.713,2.989,.196,marco)
 for(let i=0;i<5;i++)c(-3.389+i*.878,1.713,7.534,.802,2.623,.134,vidrio[i])
 c(-1.552,3.248,8.125,5.522,.205,1.661,ceniza)
 c(-1.946,2.937,8.136,4.182,.389,.057,gris)
 // Tres paños de la foto. Esquina retranqueada, miradores estrechos y banda gris.
 c(-6.326,9.394,7.911,7.232,12.399,1.276,cal)
 c(4.165,9.435,7.658,11.626,12.303,.719,cal)
 c(6.682,9.434,8.043,2.369,12.28,.219,cal)
 c(8.852,9.438,7.962,2.195,12.246,.443,gris)
 const ventana=(x,y,z,w,h,i)=>{
  c(x,y,z,w+.117,h+.125,.125,marco)
  c(x,y,z+.077,w,h,.073,vidrio[i%5])
  if(!d.detalle)return
  d.cristalClaro(x,y,z+.136,w-.03,h-.056,.022,reflejo)
  for(const s of [-1,1])c(x+s*w*.174,y,z+.161,.038,h+.027,.049,marco)
  c(x,y-h*.5-.11,z+.013,w+.146,.067,.262,gris)
 }
 for(let j=0;j<4;j++){
  const y=3.27+j*3.081
  ventana(8.884,y+1.658,8.216,2.061,1.795,1+j)
  c(8.893,y+.411,8.301,2.318,.987,.264,gris)
  ventana(2.028,y+1.565,8.028,1.449,1.816,j)
  c(2.026,y+.133,8.312,1.747,.144,.79,ceniza)
  for(const t of [.386,.888]){
   c(2.031,y+t,8.635,1.765,.173,.126,gris)
   c(2.031,y+t+.059,8.705,1.814,.062,.059,sombra)
  }
  for(const s of [-1,1])c(2.031+s*.769,y+.533,8.611,.049,.822,.062,marco)
  for(const x of [-8.093,-4.54])ventana(x,y+1.591,8.573,3.171,1.784,j+3)
  c(-2.707,y+1.591,7.962,.163,1.892,1.127,marco)
  c(-2.593,y+1.591,7.973,.104,1.796,1.024,vidrio[j])
  c(-6.318,y+.211,8.563,7.452,.052,.1,barrote)
  c(-2.663,y+.211,7.961,.097,.056,1.269,barrote)
  if(!d.detalle)continue
  for(const k of [.385,.631,.916]){
   c(.115,y+k,8.033,2.237,.022,.044,filo)
   c(4.169,y+k,8.038,2.333,.021,.043,filo)
   c(6.653,y+k,8.161,2.185,.024,.036,filo)
  }
  c(2.031,y+.071,8.68,1.723,.074,.038,oscuro)
  c(-2.587,y+1.592,7.955,.044,1.771,.044,marco)
 }
 c(-2.092,9.444,7.371,.793,12.273,.164,sombra)
 c(5.449,9.438,8.114,.064,12.201,.082,filo)
 c(5.044,1.889,7.439,8.842,2.267,.106,0x898b8a)
 for(const x of [1.029,5.248,9.692])c(x,1.639,7.801,.272,3.186,.637,cal)
 // Testeros y fondo estimados.
 for(let j=0;j<5;j++){
  const y=1.976+j*3.051
  for(const x of [-8.018,-4.835,-1.556,1.556,4.835,8.018]){
   c(x,y,-8.101,2.001,1.44,.118,vidrio[j])
   if(d.detalle)c(x,y,-8.179,.052,1.447,.078,marco)
  }
  for(const s of [-1,1])for(const z of [-5.373,-1.496,3.258]){
   c(10.034*s,y,z,.126,1.487,2.181,vidrio[j])
   if(d.detalle)c(10.115*s,y,z,.072,1.502,.05,marco)
  }
 }
}

const B=.157
const cerco=(u,v=0)=>[u*cos(B)+v*sin(B),10.502-u*sin(B)+v*cos(B)]
const limite=(u,v)=>punto(...cerco(u,v))
function reja(d){
 const [x,z]=punto(0,10.502)
 d.orientar(x,z,A+B)
 const c=(u,y,v,w,h,f,t)=>d.caja(u,y,v,w,h,f,0,t)
 for(const [a,b] of [[-9.665,-3.518],[-3.387,-1.011],[-.788,9.564]]){
  const w=b-a,m=(a+b)*.5,base=.536-.011*m
  if(a> -1){
   c(m,base-.656,0,w,1.304,.472,gris)
   c(m,base-.282,.239,w,.031,.019,barrote)
   c(m,base+.017,0,w+.029,.066,.532,ceniza)
   for(let j=0;j<36;j++){
    const u=a+.156+j*.287
    d.esfera(u,base+.097,.126,.211,.136,.198,j%2?hierba:helecho)
    if(d.detalle)d.mata(u,base+.051,.174,.431+.256*cos(j*3.67),j*1.477,j%3?helecho:hierba)
   }
  }
  const h0=a> -1?base-.133:-.058,n=Math.ceil(w/(d.detalle?.318:.48))
  const pasos=a> -1?32:1
  for(let i=0;i<pasos;i++){
   const u=a+(i+.5)*w/pasos
   c(u,2.395+Math.max(0,u)*.036,-.144,w/pasos+.004,.124,.177,barrote)
  }
  c(m,h0+.201,-.147,w,.053,.076,barrote)
  for(let i=0;i<n;i++){
   const u=a+(i+.5)*w/n,tope=2.386+Math.max(0,u)*.036
   c(u,(tope+h0)*.5,-.138,.119,tope-h0,.177,a> -1?barrote:oscuro)
  }
 }
 for(const u of [-9.644,-3.448,-.932,9.612]){
  const dh=Math.max(0,u)*.036
  c(u,.862+dh*.5,0,.306,3.109+dh,.332,ceniza)
  c(u,2.43+dh,0,.329,.085,.359,gris)
  if(!d.detalle)continue
  c(u,2.842,.052,.043,1.014,.035,barrote)
  for(let j=0;j<6;j++)c(u,2.556+.146*j,.098,.086,.061,.085,oscuro)
 }
 if(d.detalle){
  for(let j=0;j<6;j++)c(-.022,2.689+.14*j,.068,19.273,.012,.011,aluminio)
  c(5.647,2.816,.052,.041,1.033,.055,barrote)
  for(let j=0;j<6;j++)c(5.647,2.556+.146*j,.098,.082,.072,.104,oscuro)
  c(.249,1.718,-.043,.057,2.697,.055,menta)
  c(-3.279,1.341,.149,.227,.312,.112,hierro)
 }
 d.orientar()
 d.arbol(...limite(-2.642,.427),4.189,'palma')
}

function luz3d(d){
 d.orientar(X,Z,A)
 const c=(x,y,z,w,h,f,t,r=0)=>d.caja(x,y,z,w,h,f,r,t)
 torre(d,c)
 sala(d,c)
 reja(d)
}
function vista(vista,nombre,u,h,v,a,e,campo){
 const [x,z]=punto(u,v)
 return {vista,nombre,origen:[X,Z],ojo:[x,h,z],rumbo:a-A,inclinacion:e,campo}
}
const [x,z]=punto(2.082,15.057),[a,b]=punto(1.86,8.038)
export const rioLuz=[{
 id:'riomar-luz-90',n:'Edificio Luz',dir:'Calle 90 #59B-39 · Altos de Riomar',
 x,z,a:atan2(a-x,z-b),elevacion:-.41,radio:169,ocultar:[[X,Z]],dibujar:luz3d,
 alturaJuego:altura,pisosJuego:5,alto:15.772,
 solidos:[[...limite(-9.704,-.197),...limite(9.719,-.197),...limite(9.719,.265),...limite(-9.704,.265)]],
 altosSolidos:[2.816],edificio:{x:X,z:Z,h:altura,ancho:20.138,nombre:'Edificio Luz',encuadre:.461},
 fuente:'https://www.ciencuadras.com/inmueble/apartamento-en-arriendo-en-altos-de-riomar-barranquilla-3534787',
 alcance:'Reja y miradores en la foto de la calle. Detalles de una sala en una segunda foto. Cinco pisos según planta y aviso. El costado, la cubierta y la ubicación de la sala son estimaciones.',
 perspectivas:[
  vista('frente','Reja y miradores',4.03,1.53,17.1,-.124,-.259,61.202),
  vista('sala','Sala de muestra',-3.694,7.526,5.632,-.24,.2,46.278),
  vista('esquina','Retorno de las ventanas',5.311,8.611,19.454,-.51,.01,46)
 ]
}]
