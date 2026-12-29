// Esquinas de Villa Santos. Fuentes y medidas en norte/villaTiendas.md.
// Planta ajustada a las piezas 202743 a 202746 de la Gerencia de Gestión
// Catastral de Barranquilla (CC BY-SA 4.0). Vía de servicio OSM 1069206820.
import {cota} from './terreno.js'
const {PI,cos,sin,atan2}=Math
export const olimpicaVilla=552837499
const X=-3520.956,Z=-1308.913,c=.44001524777,s=.89799030158
const punto=(u,v)=>[X-c*u-s*v,Z+s*u-c*v]
const ancho=29,fondo=38.5,altura=9.85
const [cx,cz]=punto(ancho/2,fondo/2)
const planta=new Float32Array([...punto(ancho,fondo),...punto(ancho,0),X,Z,...punto(0,fondo)])
export function plantaOlimpica(b,silueta){
 b.tipo='comercio';b.x=cx;b.z=cz;b.w=ancho;b.d=fondo;b.a=atan2(s,c)
 b.pisos=2;b.h=altura
 if(!silueta){
  b.parcela=b.huella
  b.huella=planta;b.frente=1
 }
}
const blanco=0xf3f2eb,plata=0xbec1c2,grafito=0x34373d,gris=0x87898b,
 rojo=0xcb1f2d,carmesi=0x951f29,carbon=0x212529,luz=0xffebb1,cristal=0x324958
// El atlas del juego mide 1024 por 128 píxeles por paño.
function letras(g,t,x,y,w,h,tono,tipo='900',familia='Arial'){
 g.save();g.font=tipo+' '+h+'px '+familia+',sans-serif'
 g.textBaseline='middle';g.textAlign='center';g.fillStyle=tono
 g.translate(x,y);g.scale(w/Math.max(1,g.measureText(t).width),1)
 g.fillText(t,0,0);g.restore()
}
function llama(g,x,y,w,h){
 g.save();g.translate(x,y);g.scale(w/100,h/100)
 for(const [q,color] of [[1,'#fffef4'],[.745,'#204887'],[.447,'#d2212c']]){
  g.save();g.translate(50*(1-q),98*(1-q));g.scale(q,q)
  g.fillStyle=color;g.beginPath();g.moveTo(48,100)
  g.bezierCurveTo(-12,100,-8,58,18,43);g.bezierCurveTo(38,32,47,21,45,1)
  g.bezierCurveTo(91,17,121,67,76,93);g.bezierCurveTo(69,97,58,99,48,100)
  g.fill();g.restore()
 }
 g.restore()
}
function rotulo(g){
 g.shadowColor='#751929';g.shadowOffsetX=4;g.shadowOffsetY=5;g.shadowBlur=3
 llama(g,16,10,183,109);letras(g,'OLÍMPICA',599,65,802,95,'#fffdf6','italic 900')
}
function anuncio(g){
 const grad=g.createLinearGradient(0,0,0,128)
 grad.addColorStop(0,'#a42332');grad.addColorStop(.62,'#e22a39');grad.addColorStop(1,'#a21d30')
 g.fillStyle=grad;g.fillRect(0,0,1024,128)
 letras(g,'NUEVA',512,26,361,15,'white','500')
 g.fillStyle='#fffcf5';g.fillRect(272,39,480,47)
 g.fillStyle='#16488a';g.fillRect(285,41,454,31)
 llama(g,418,42,187,29)
 g.fillStyle='#c5152b';g.fillRect(285,71,454,13)
 letras(g,'OLÍMPICA',512,78,401,11,'white','italic 900')
 letras(g,'VILLA SANTOS',512,99,482,13,'#ffde6a','700')
}
// La altura de la cornisa se mide desde el centro de la tienda. Las dos
// fachadas comparten la esquina, pero cada baranda sigue su propio andén.
function olimpica(d){
 const nivel=cota(cx,cz),offset=nivel-cota(X,Z)
 const umbral=1.93,dintel=umbral+3.045,pretil=8.24
 d.orientar(cx,cz,atan2(s,c))
 d.caja(0,(altura-2.64)/2,0,ancho-.18,altura+1.36,fondo-.18,0,0xdddeda)
 d.caja(0,.081,0,ancho-.04,3.434,fondo-.04,0,grafito)
 d.caja(0,altura-.591,0,ancho-.015,.136,fondo-.015,0,plata)
 if(d.detalle){
  for(let j=-10;j<=10;j++)d.caja(j*1.367,altura-.483,0,.094,.11,fondo-.24,0,0xe5e6e3)
  for(const a of [-1,1]){
   d.caja(a*(ancho/2-.055),altura-.417,0,.101,.702,fondo,0,blanco)
   d.caja(0,altura-.416,a*(fondo/2-.056),ancho,.705,.109,0,blanco)
  }
 }
 for(const k of [-1,1]){
  const calle=k<0,L=calle?11.53:11.14,total=calle?ancho:fondo
  const a=calle?atan2(s,c):atan2(c,-s)
  d.orientar(X,Z,a)
  const suelo=(u,v)=>cota(X+k*u*cos(a)+v*sin(a),Z-k*u*sin(a)+v*cos(a))-nivel
  const b=(u,y,v,w,h,f,color)=>d.caja(k*u,y+offset,v,w,h,f,0,color)
  const tramo=(u,U,y,Y,v,V,color)=>b((u+U)/2,(y+Y)/2,(v+V)/2,U-u,Y-y,V-v,color)
  const barra=(u,y,v,U,Y,V,r,color)=>d.viga(k*u,y+offset,v,k*U,Y+offset,V,r,color)
  // Vidrios con travesaño sobre el acceso y perfil angular.
  tramo(0,3.826,umbral-.17,dintel,-.106,.031,cristal)
  tramo(.02,3.794,umbral+2.53,dintel-.08,.032,.061,0x233c4b)
  for(const h of [umbral,umbral+2.415,umbral+2.534,dintel-.115])
   b(1.911,h,.067,3.807,.072,.122,plata)
  for(let j=0;j<5;j++){
   const u=.063+.931*j
   tramo(u-.048,u+.048,umbral-.16,j%2?umbral+2.4:dintel-.054,.042,.127,j?plata:carbon)
  }
  if(calle){
   b(.005,(umbral+dintel)/2,.034,.201,dintel-umbral+.1,.209,grafito)
   b(1.92,umbral+1.18,.068,3.64,.106,.039,0xe87524)
  }
  // Pórtico envolvente, franjas rojo y grafito y cajón en voladizo.
  tramo(3.813,L,.014,umbral+.768,-.135,.025,grafito)
  tramo(3.813,L,umbral+.772,pretil,-.16,.022,gris)
  b((L+3.813)/2,umbral+.789,.058,L-3.813,.072,.148,plata)
  tramo(L-1.065,L,-.064,pretil,-.112,.69,rojo)
  tramo(calle?-.692:0,L,pretil,altura,-.114,.691,rojo)
  tramo(calle?-.634:0,3.89,dintel,pretil-.032,-.04,.634,0xbc1633)
  tramo(calle?-.635:0,3.89,dintel-.086,dintel,.003,.635,carbon)
  tramo(L,total,umbral+.24,altura-.552,-.122,.002,0xe7e8df)
  tramo(L,total,-1.637,umbral+.254,-.11,.003,0x34363a)
  if(!d.detalle)continue
  d.panel(k*L*.481,offset+(pretil+altura)/2,.782,0,6.36,1.298,'ov-nombre',rotulo)
  d.panel(k*1.621,offset+(dintel+pretil)/2,.65,0,4.518,pretil-dintel-.058,'ov-pantalla',anuncio)
  for(let i=1;i<11;i++)b((L+.69)*i/11-.69,9.045,.699,.013,1.609,.014,carmesi)
  for(let i=0;i<7;i++)b(L-.53,.819+i*1.183,.698,1.068,.022,.016,carmesi)
  for(let u=4.073;u<L-1.089;u+=.483)b(u,5.44,.032,.015,5.514,.022,0x747779)
  for(const u of [.43,1.81,3.23])b(u,dintel-.089,.386,.141,.026,.128,luz)
  for(const u of [4.38,6.58,8.81,9.35])b(u,pretil-.032,.361,.19,.071,.192,luz)
  for(const u of [1.838,2.071])b(u,umbral+1.163,.169,.034,.51,.066,plata)
  for(let u=L+.16;u<total-.33;u+=3.08){
   const w=Math.min(2.885,total-u-.042)
   b(u+w*.5,.871,.025,w,2.273,.038,0x24262a)
   for(let j=0;j<13;j++)b(u+w*.5,-.225+j*.173,.058,w,.044,.033,0x52595c)
   b(u,5.733,.014,.034,7.019,.024,0xcacbc1)
  }
  // Plazoleta con tres peldaños por lado y baranda de acero. Las dos
  // mitades llegan hasta la bisectriz de la esquina.
  for(let j=0;j<=3;j++){
   const dist=2.923+j*.35,nivelPaso=umbral-j*.117
   const m=calle?-dist:-(j?dist-.35:0)
   tramo(m,4.024,.84,nivelPaso,j?dist-.35:.002,dist,0xd3d1cb)
   b((m+4.024)/2,nivelPaso-.016,dist+.009,4.024-m,.033,.028,blanco)
  }
  const baranda=(u,U,y,Y,v,n)=>{
   for(let i=0;i<=n;i++){
    const m=u+(U-u)*i/n,h=y+(Y-y)*i/n
    barra(m,Math.min(suelo(m,v),h-.93),v,m,h,v,.021,plata)
   }
   for(const p of [0,.306,.659])barra(u,y-p,v,U,Y-p,v,p?.015:.029,plata)
  }
  baranda(3.994,6.05,umbral+1.012,umbral+1.012,1.64,2)
  baranda(6.05,10.137,umbral+1.012,suelo(10.137,1.64)+1.037,1.64,5)
  for(let j=0;j<12;j++){
   const pos=4.024+j*.51,y=umbral+(suelo(10.15,1.05)+.042-umbral)*(j+.5)/12
   b(pos+.255,y-.227,.855,.511,.45,1.604,0xc9c8c2)
  }
  if(calle){
   for(let i=0;i<3;i++){
    const u=4.237+i*.338
    b(u,umbral+.4,.274,.313,.859,.391,0x7b8388)
    b(u,umbral+.87,.274,.322,.08,.395,plata)
    b(u,umbral+.718,.474,.237,.136,.015,carbon)
   }
  }else{
   for(const u of [8.43,10.31]){
    const y=suelo(u,2.727)
    b(u,y+.136,2.727,1.435,.627,1.091,0xb9afa4)
    b(u,y+.447,2.727,1.378,.059,1.034,0x584535)
    for(let i=1;i<=12;i++){
     const t=i*2.401,dist=.52+.23*sin(i)
     barra(u,y+.45,2.727,u+dist*cos(t),y+.91+.49*cos(3*i),2.727+dist*sin(t),.047,i%2?0x64812d:0x357040)
    }
   }
  }
 }
 d.orientar()
}

// Las dos plantas de La Cosecha se dibujan separadas para respetar
// el quiebre de la medianera junto al frente de la carrera 50.
const o=[-4007,-1461.4],alfa=atan2(-5.3,10.7)
function rotuloCosecha(g){
 g.shadowColor='#ffba60';g.shadowBlur=4
 letras(g,'La cosecha',512,50,974,99,'#fff8df','600','Georgia,serif')
 letras(g,'T I E N D A   D E   B A R R I O',512,102,927,31,'#ffe5ba','700')
}
function cosecha(d){
 const crema=0xf1eae0,arena=0xcdbba0,tierra=0x725540,olivo=0x384539
 const b=(x,y,z,w,h,f,t,r=0)=>d.caja(x,y,z,w,h,f,r,t)
 d.orientar(...o,alfa)
 // Testero de dos pisos. La cubierta sobre el balcón está retirada
 // en la esquina y se apoya sobre las dos alas del antepecho.
 b(-6.016,.963,5.928,11.721,4.383,2.817,crema)
 b(-8.183,1.041,2.37,7.35,4.212,4.618,crema)
 const diagonal=.75*PI
 function chaflan(x,z,y,h,t,corte){
  const izq=-11.86,fondo=7.339
  // Dos cuerpos y un cierre a 45 grados. El frente del cierre queda
  // detrás del aviso para que las esquinas no tapen las letras.
  const v=x+corte,u=z-corte
  b((izq+u)/2,y,(fondo+z)/2,u-izq,h,fondo-z,t)
  b((x+u)/2,y,(fondo+v)/2,x-u,h,fondo-v,t)
  b(u,y,v,Math.SQRT2*(x-u),h-.004,Math.SQRT2*(x-u),t,diagonal)
 }
 chaflan(-.157,.139,3.389,.448,arena,2.87)
 chaflan(-.731,.829,4.982,2.964,crema,3.43)
 b(-6.112,6.52,3.812,11.621,.217,7.106,crema)
 b(-6.113,6.684,3.81,11.724,.131,7.215,blanco)
 b(-.353,5.042,5.857,.523,2.976,2.773,crema)
 b(-9.314,5.065,.436,4.615,2.892,.661,crema)
 // Los tramos se describen con origen en su centro y normal hacia
 // el peatón. Se conservan el giro de esquina y las dos entradas.
 function vano(x,z,r,w,n,y,h,tono,acceso=false){
  const tramo=(u,Y,v,l,H,f,t)=>b(x+u*cos(r)+v*sin(r),Y,z-u*sin(r)+v*cos(r),l,H,f,t,r)
  tramo(0,y,0,w,h,.125,tono)
  for(let i=0;i<=n;i++)tramo(w*(i/n-.5),y,.086,.077,h+.094,.082,carbon)
  for(const t of [-1,1])tramo(0,y+t*h/2,.098,w+.151,.084,.126,grafito)
  if(!d.detalle)return
  tramo(0,y+.268*h,.107,w,.058,.045,carbon)
  if(acceso)for(const j of [-1,1])tramo(j*.106,y-.24,.174,.033,.57,.072,plata)
 }
 vano(-8.264,.019,PI,6.963,6,1.768,2.749,cristal,true)
 vano(-.12,5.838,PI/2,2.811,3,1.687,2.866,cristal)
 vano(-2.385,2.412,diagonal,6.327,6,1.684,2.904,0x2c3b38,true)
 for(const [x,w] of [[-9.38,1.33],[-7.2,1.68],[-4.417,2.324]]){
  const v=x< -7.31?.075:.58
  vano(x,v,PI,w,2,5.049,1.991,0x394c4e)
  b(x,6.106,v-.169,w+.308,.131,.611,crema)
  b(x,4.081,v-.158,w+.214,.14,.46,arena)
 }
 vano(-1.689,1.643,diagonal,1.671,2,5.089,1.962,0x364b4c)
 vano(-.047,5.803,PI/2,1.587,2,5.124,1.753,0x394648)
 const jardin=(x,z,r,w)=>{
  const U=(u,v)=>x+cos(r)*u+sin(r)*v,V=(u,v)=>z-sin(r)*u+cos(r)*v
  b(x,.16,z,w,.776,.551,olivo,r)
  b(x,.548,z,w-.052,.052,.532,0x544936,r)
  if(!d.detalle)return
  for(let i=.171;i<w;i+=.261){
   const u=i-w*.5,h=.786+.114*sin(13*i)
   d.esfera(U(u,0),h,V(u,0),.244,.297,.26,i%1<.51?0x517236:0x688838)
   for(let j=-1;j<=1;j++){
    d.viga(U(u,.024),.586,V(u,.024),U(u+j*.143,(j-1)*.099),h+.33+.112*cos(21*i+j),V(u+j*.143,(j-1)*.099),.034,0x799e42)
   }
  }
 }
 jardin(-4.859,-.561,PI,2.97)
 jardin(.514,3.394,PI/2,3.24)
 jardin(-1.194,.91,diagonal,3.246)
 // Letras corpóreas en el borde de la losa, iluminación cálida del alero.
 b(-1.429,3.326,1.393,5.812,1.219,.156,0x544737,diagonal)
 b(-1.386,2.686,1.349,5.846,.07,.178,luz,diagonal)
 d.panel(-1.353,3.361,1.316,diagonal,5.551,1.145,'cosecha-50',rotuloCosecha)
 b(-7.527,2.745,-.54,8.39,.069,.123,luz)
 b(.536,2.745,4.355,.129,.069,5.217,luz)
 if(d.detalle){
  for(const x of [-11.294,-8.412,-3.515])b(x,1.409,-.517,.101,2.87,.104,tierra)
  for(const z of [1.565,4.012,6.887])b(.532,1.418,z,.117,2.89,.111,tierra)
  for(const x of [-10.746,-7.56,-4.043]){
   b(x,6.066,-.015,.171,.197,.27,0x966839)
   b(x,5.952,-.024,.139,.034,.22,luz)
  }
  for(const x of [-4.207,-3.048,-1.879]){
   b(x,4.471,.047,.048,.824,.052,grafito)
  }
  for(let j=0;j<4;j++)b(-3.045,4.322+.173*j,.047,2.56,.044,.054,grafito)
  b(-9.051,.084,-.575,4.749,.27,1.25,arena)
  b(-9.041,.027,-1.279,4.73,.181,.29,crema)
 }
 // La planta occidental es más estrecha y gira tres grados. No se le
 // atribuye otro aviso ni un nivel alto sin evidencia de esa medianera.
 d.orientar(-4024.2,-1465.8,atan2(-3.5,8.1))
 b(0,1.349,0,8.723,5.108,7.593,crema)
 b(0,3.864,0,8.815,.232,7.71,arena)
 b(0,3.956,0,8.839,.144,7.821,blanco)
 vano(.033,-3.826,PI,7.682,7,1.772,2.693,0x364542)
 b(0,3.261,-4.031,8.677,.196,.746,olivo)
 if(d.detalle){
  for(let j=0;j<4;j++)b(2.41,1.759+j*.114,-3.931,1.971,.044,.036,plata)
  for(const x of [-3.934,-.29,3.997])b(x,1.411,-4.213,.116,3.388,.126,tierra)
 }
 d.orientar()
}
const [x,z]=punto(-12.91,-16.05)
export const villaTiendas=[
 {id:'olimpica-villa-santos',n:'Olímpica · Villa Santos',dir:'Carrera 51B con calle 100',
  fuente:'https://www.elheraldo.co/resizer/v2/5YULKMHCQJGF5LEZALGHSNBL3E.jpg?auth=0a60902476083fac4805671a3aa09e7a4732891c789ee32ecdef63e6ec9e474b&height=900&quality=70&smart=true&width=1200',
  x,z,a:atan2(X-x,z-Z)-.028,elevacion:-.137,radio:96,
  edificio:{x:X,z:Z,h:altura,ancho:16.37,encuadre:.639,nombre:'Olímpica · Villa Santos'},
  ocultar:[[cx,cz]],dibujar:olimpica},
 {id:'villa-cosecha',n:'La Cosecha',dir:'Calle 106 #49E-105 · Esquina de la carrera 50',
  fuente:'https://eventario.co/places/tienda-y-restaurante-la-cosecha/',
  alcance:'Referencia de la esquina',
  x:-3994.25,z:-1466.9,a:atan2(-14.75,-6.11),elevacion:-.128,radio:82,
  edificio:{x:-4009,z:-1460.79,h:6.745,ancho:12.25,encuadre:.571,nombre:'La Cosecha'},
  ocultar:[[-4014,-1460.7],[-4024.2,-1465.8]],dibujar:cosecha}
]
