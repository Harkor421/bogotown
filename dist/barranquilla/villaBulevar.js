// Frente de la carrera 49C desde un balcón de Bio Banús.
// Plantas © colaboradores de OpenStreetMap. Ver norte/villaBulevar.md.
const {sin,cos,atan2,PI}=Math
const A=-.443,gris=[-4001.7,-1206.2],teja=[-3986.5,-1201.5],quiebre=[-3974.8,-1193.2]
const cal=0xf4f2e9,marfil=0xe7e1d5,hueso=0xece7de,piedra=0xb9a791,
 sombra=0x353a39,aluminio=0xd6dbd7,acero=0x574e44,agua=0x759895,oliva=0x536f37
const foto='https://image.wasi.co/eyJidWNrZXQiOiJzdGF0aWN3Iiwia2V5IjoiaW5tdWVibGVzXC9nMzU1MjAxOTIwMjUxMjEyMTAyNDA5LmpwZWciLCJlZGl0cyI6eyJub3JtYWxpc2UiOnRydWUsInJvdGF0ZSI6MCwicmVzaXplIjp7IndpZHRoIjo5MDAsImhlaWdodCI6Njc1LCJmaXQiOiJjb250YWluIiwiYmFja2dyb3VuZCI6eyJyIjoyNTUsImciOjI1NSwiYiI6MjU1LCJhbHBoYSI6MX19fX0%3D'

function casa(d,o){
 d.orientar(...o,A)
 const b=(u,y,v,w,h,f,c=cal)=>d.caja(u,y,v,w,h,f,0,c)
 function ventanal(u,y,v,w,h,n,color=0x455961){
  b(u,y,v,w+.182,h+.198,.119,aluminio)
  b(u,y,v+.059,w,h,.115,color)
  if(!d.detalle)return
  d.cristalClaro(u,y,v+.139,w-.082,h-.064,.042,agua)
  for(let i=1;i<n;i++)b(u+w*(i/n-.5),y,v+.168,.061,h,.054,aluminio)
  b(u,y-h*.5-.073,v+.101,w+.263,.119,.286,hueso)
 }
 function balcon(u,y,v,w,n){
  b(u,y,v-.601,w+.171,.168,1.512,hueso)
  d.cristalClaro(u,y+.572,v,w,.919,.058,agua)
  b(u,y+1.061,v,w+.057,.068,.079,acero)
  for(let j=0;j<=n;j++)b(u+w*(j/n-.5),y+.569,v+.031,.052,1.017,.049,aluminio)
 }
 function seto(u,v,w,h){
  b(u,-.219,v,w,.989,.918,piedra)
  b(u,.302,v,w+.085,.099,.976,marfil)
  b(u,.358,v,w-.156,.053,.722,0x665441)
  for(let j=0,n=Math.ceil(w/.75);j<n;j++){
   const x=u+w*((j+.5)/n-.5),t=h+.192*cos(2.352*j)
   d.esfera(x,.289+t*.416,v,.478,t*.56,.439,j%2?oliva:0x456335)
   if(d.detalle)d.mata(x,.343,v+.267,t*.976,j*1.758,0x718d42)
  }
 }
 // El follaje tapa las entradas en la foto. Se conserva el paso junto al
 // porche y se aproxima cada acceso dentro de su planta cartográfica.
 function entrada(u,v,ancho,tono){
  b(u,1.343,v,ancho,2.606,.098,tono)
  b(u,2.776,v+.13,ancho+.287,.261,.517,cal)
  b(u,-.216,v+.351,ancho+.115,.652,.801,piedra)
  if(d.detalle){
   if(ancho>3){
    for(let i=1;i<=14;i++)b(u,.169*i+.101,v+.068,ancho,.051,.061,acero)
    b(u,1.312,v+.1,.063,2.569,.079,acero)
   }else{
    b(u,1.843,v+.064,ancho*.717,.921,.051,sombra)
    b(u,1.844,v+.091,.069,.967,.055,aluminio)
    b(u+ancho*.331,1.189,v+.103,.061,.384,.097,aluminio)
   }
  }
 }
 return {b,ventanal,balcon,seto,entrada}
}

function casaGris(d){
 const {b,ventanal,balcon,seto,entrada}=casa(d,gris)
 // El plano gris más ancho deja un volumen claro desnivelado a la izquierda.
 // Se ven tres huecos altos bajo la losa y nervios en la pared de la derecha.
 b(-.009,.817,-.146,15.092,4.395,19.683,hueso)
 b(-4.153,4.275,-.679,6.793,2.657,18.538,marfil)
 b(3.36,4.568,-.832,8.327,3.199,18.225)
 b(.005,3.061,9.312,15.273,.237,1.558,cal)
 b(-4.169,5.679,-.728,6.987,.247,18.862,cal)
 b(-4.152,5.826,-.686,6.689,.123,18.156,0xaaa9a0)
 b(3.357,6.204,.004,8.548,.26,20.138,cal)
 b(3.351,6.35,1.651,8.31,.105,16.562,0x888985)
 b(3.374,6.427,-8.486,8.244,.24,3.031,hueso)
 b(2.081,6.631,-6.216,3.537,.196,1.765,cal)
 for(const i of [-1,0,1]){
  const u=3.348+i*2.659
  ventanal(u,4.58,8.303,2.323,2.419,2,[0x475861,0x2c3333,0x7c9894][i+1])
  balcon(u,3.101,9.794,2.417,2)
 }
 for(const u of [-.691,1.997,4.681,7.349])b(u,4.569,9.143,.297,3.085,1.748)
 for(const u of [-5.907,-2.513])ventanal(u,4.548,8.612,2.839,1.557,3,sombra)
 b(-4.169,5.717,9.18,6.961,.203,1.555,cal)
 d.verja(-4.128,3.685,9.894,6.477,1.071,.081,0,aluminio)
 b(-4.126,4.219,9.898,6.544,.068,.111,cal)
 entrada(-5.198,9.743,4.018,0x908679)
 entrada(-1.628,9.742,1.618,acero)
 for(const u of [1.457,5.278])ventanal(u,1.613,9.735,3.193,1.923,3)
 seto(3.391,10.86,7.461,1.098)
 if(d.detalle){
  for(let j=0;j<6;j++)b(3.374,6.427,-5.038+j*2.538,8.234,.055,.072,0xb8b9af)
  for(let j=0;j<4;j++)b(-.118+j*2.287,6.448,1.642,.058,.057,16.439,0xb1b1aa)
  d.orientar(...gris,A+PI/2)
  for(let j=0;j<4;j++){
   const u=-6.6+j*4.223
   ventanal(u,4.54,7.535,2.71,1.721,3)
   b(u-1.828,4.599,7.657,.476,3.188,.464)
  }
  d.orientar(...gris,A+PI)
  for(let j=-2;j<=2;j++)ventanal(j*2.767,1.637,9.999,1.844,1.41,2)
  for(const u of [1.881,5.912])ventanal(u,4.419,9.951,1.722,1.259,2)
 }
 d.orientar()
}

// Dos hastiales de teja contiguos. El segundo se adelanta a su ala
// izquierda y tiene un plano blanco independiente al fondo.
function casaTeja(d,este){
 const o=este?quiebre:teja
 const {b,ventanal,balcon,seto,entrada}=casa(d,o)
 const u=este?1.124:.028,w=este?10.388:10.479,
  v=este?12.643:12.414,y=este?6.053:6.131,h=este?1.523:1.422,
  color=este?0xc7764c:0xbe6844
 b(u,.872,-.064,w,4.419,25.067,marfil)
 b(u,(y+2.968)*.5,-.806,w,y-2.968,23.438,hueso)
 b(u,3.126,v-.753,w+.264,.247,2.135)
 d.orientar(...o,A+PI/2)
 const l=este?15.577:17.915,z=v+.426-l*.5
 d.tejado(-z-.041,y-.06,u,l+.172,h-.094,w+.289,cal,true)
 d.tejado(-z,y,u,l,h,w+.654,color,true)
 d.orientar(...o,A)
 // Las aristas y los tirantes se recortan oscuros bajo ambos aleros.
 const cara=v+.589
 b(u,y-.099,cara,w+.228,.128,.176,acero)
 b(u,y+h*.46,cara,.167,h+.086,.178,acero)
 if(d.detalle)d.viga(u,y+h+.027,v+.446,u,y+h+.027,v+.419-l,.107,color)
 for(const k of [-1,1]){
  const x=u+k*(w*.5+.297)
  d.viga(u,y+h-.084,cara,x,y-.099,cara,.131,acero)
  if(d.detalle){
   d.viga(u,y+h+.047,v+.458,x,y+.017,v+.458,.102,color)
   d.viga(u+k*2.63,y+h*.384,cara,u+k*.746,y-.086,cara,.093,acero)
  }
  b(u+k*(w*.5-.139),(3.141+y)*.5,v-.597,.247,y-3.061,1.629,cal)
  b(u+k*(w*.5-.147),1.508,v-.225,.31,3.154,.296,cal)
 }
 const izq=este?4.158:5.682,der=w-izq-.421
 const a=u-w*.5+izq*.5+.097,c=u+w*.5-der*.5-.097
 for(const [x,ancho] of [[a,izq],[c,der]]){
  ventanal(x,(y+3.109)*.5,10.933,ancho-.518,2.248,3,x===c?0x55696b:0x3a4244)
  balcon(x,3.158,v-.034,ancho-.212,3)
 }
 b(a+izq*.5+.119,(3.154+y)*.5,v-.858,.239,y-3.083,1.784)
 entrada(este?c:a,12.497,este?4.572:4.883,este?0xb6a698:0x988675)
 ventanal(este?a:c,1.639,12.494,este?3.231:3.527,1.695,3)
 seto(este?a:c,13.496,este?3.649:4.127,este?1.422:1.143)
 if(este){
  // Quiebro de 2,33 m en el frente de la casa oriental.
  b(-5.306,.877,10.463,2.329,4.484,4.423)
  b(-5.301,4.448,10.458,2.319,2.892,4.413)
  b(-5.248,5.941,10.449,2.479,.189,4.847)
  ventanal(-5.274,4.472,12.713,1.679,1.663,2)
  entrada(-5.302,12.722,1.631,0x795645)
  b(u,6.089,-7.754,w+.187,.257,9.931)
  b(u,6.27,-7.69,w-.142,.164,9.553,0xbbb8ad)
  d.tejado(u,6.277,-9.254,w+.057,1.123,6.722,0xb15a3f)
 }else{
  d.tejado(u,6.112,-8.608,w+.435,1.083,8.612,0xb65a3c)
  b(u,6.081,-8.567,w+.268,.155,8.432,cal)
 }
 if(d.detalle){
  d.orientar(...o,A+PI)
  for(const x of [-2.519,2.519])for(const t of [1.565,4.628])ventanal(x-u,t,12.563,2.541,1.58,3)
  d.orientar(...o,A+PI/2)
  for(const x of [-6.622,-.033,5.462])ventanal(x,4.712,u+w*.5+.018,1.469,1.282,2)
 }
 d.orientar()
}

function vista(id,n,o,u,v,alturaJuego,dibujar){
 const [X,Z]=o,x=X+u*cos(A)+v*sin(A),z=Z-u*sin(A)+v*cos(A)
 return {id,n,dir:'Carrera 49C entre calles 102 y 104',x,z,a:atan2(X-x,z-Z),
  elevacion:-.182,radio:112,fuente:foto,ocultar:[o],pisosJuego:2,alturaJuego,dibujar,
  alcance:'Cubierta y planta alta desde Bio Banús · acceso y fondo aproximados'}
}
export const villaBulevar=[
 vista('villa-49c-losa','Losa gris frente al bulevar',gris,4.327,21.107,6.729,casaGris),
 vista('villa-49c-cercha','Casa de teja junto a la losa',teja,-3.375,24.033,7.690,d=>casaTeja(d,false)),
 vista('villa-49c-retranqueo','Casa de teja con ala lateral',quiebre,-3.419,22.366,7.713,d=>casaTeja(d,true))
]
