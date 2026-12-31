// Contracampo de la carrera 64B. Planta en metros de los ejes de cada
// casa, con orientación positiva hacia la acera. Ficha rioBalcon64.md.
const plantas=[[674264157,-1917.1,-1908.3,-0.701,[[6.648,-9.798],[1.269,-9.969],[0.986,-4.104],[-3.113,-4.308],[-2.901,-9.329],[-5.872,-9.438],[-6.712,9.722],[-1.897,9.845],[-1.505,1.008],[2.453,1.201],[2.12,9.334],[5.872,9.438]]],[674264158,-1907,-1898.6,-0.703,[[5.379,-7.573],[-4.697,-7.554],[-4.652,-2.087],[-2.949,-2.088],[-2.97,1.599],[-5.237,1.554],[-5.238,7.585],[5.338,7.536]]],[674264156,-1929.9,-1919.1,-0.674,[[7.347,-9.709],[-0.071,-9.542],[0.111,-2.264],[3.031,-2.294],[3.168,2.845],[-1.829,2.997],[-1.903,-2.703],[-7.385,-2.676],[-7.207,9.724],[7.552,9.454]]]]
const {cos,sin,atan2,PI}=Math
const marfil=0xe8dfcd,blanco=0xf2f0e8,perfil=0xe2e0d8,caliza=0xe5d6bf,marco=0x443633
const sombra=0x28252a,cedro=0x855033,cristal=0x45616a,gris=0x837f79

function punto(i,u,v){
 const [,x,z,a]=plantas[i]
 return [x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
}
function casa(d,i,h,t){
 const [,x,z,a,P]=plantas[i]
 d.orientar(x,z,a)
 d.superficie(0,-1,0,'64B · planta de la vivienda',T=>{
  const contorno=new T.Shape()
  for(const [j,[u,v]] of P.entries()){
   if(!j)contorno.moveTo(u,-v)
   else contorno.lineTo(u,-v)
  }
  contorno.closePath()
  return {geometria:new T.ExtrudeGeometry(contorno,{depth:h+1,bevelEnabled:false}).rotateX(-PI/2)}
 },t)
 return (u,y,v,w,h,f,c=blanco,g=0)=>d.caja(u,y,v,w,h,f,g,c)
}

function porche(d,b){
 // Los dos brazos del contorno dejan entre ellos un patio de entrada.
 // La escalera se retrasa con respecto a la viga curva, sin macizar
 // la hendidura que mide unos cuatro metros en el mapa.
 b(.107,2.473,8.915,4.441,7.218,.312,blanco)
 b(.152,4.294,9.119,.978,3.91,.181,marco)
 b(.152,4.366,9.228,.756,3.462,.085,0x495359)
 b(.146,1.391,9.089,2.369,2.808,.241,cedro)
 b(.121,2.994,9.339,4.165,.166,1.062)
 for(let k=0;k<3;k++)b(.173,.043-.064*k,9.749+.281*k,3.497+.16*k,.114,.284,caliza)
 for(const k of [-1,1]){
  d.tronco(.101+k*1.642,1.337,9.581,.144,.141,2.992,perfil)
  b(.101+k*1.642,2.765,9.581,.39,.283,.491)
 }
 // Un arco de circunferencia remata el forjado y la baranda.
 const n=d.detalle?18:7,r=2.839
 const p=(a,y,R)=>[.087+R*sin(a),y,7.513+R*cos(a)]
 for(let i=0;i<n;i++){
  const t=-.816+1.632*(i+.5)/n,a=t-.816/n,c=t+.816/n
  const [x,y,z]=p(t,2.973,r)
  b(x,y,z,2*r*sin(.816/n)+.011,.271,.221,blanco,t)
  if(!d.detalle)continue
  b(x,y+.118,z,2*r*sin(.816/n)+.012,.062,.291,perfil,t)
  d.viga(...p(a,3.797,r),...p(c,3.797,r),.038,0x8d6950)
  d.viga(...p(a,3.234,r),...p(c,3.234,r),.019,marco)
  d.viga(...p(a,3.139,r),...p(a,3.797,r),.018,marco)
 }
 if(d.detalle){
  d.perfiles(.148,4.386,9.286,.686,3.476,.054,5,false,perfil)
  for(let i=-5;i<=5;i++)b(.146+i*.204,1.403,9.223,.017,2.644,.03,0x67432f)
  b(.159,1.211,9.267,.062,.61,.078,0x9c855b)
 }
}
function curva(d){
 const b=casa(d,0,6.04,blanco)
 porche(d,b)
 // Jardineras y balcones rectos de distinta anchura a ambos lados.
 for(const [u,w,z,k] of [[-4.254,4.314,9.943,-1],[4.037,3.94,9.694,1]]){
  b(u,3.114,z-.047,w+.189,6.151,.517,perfil)
  b(u,4.601,z+.243,w-.655,1.948,.186,sombra)
  b(u,4.524,z+.375,w-.822,1.666,.129,0x343e3d)
  b(u,5.857,z+.401,w+.074,.798,.963)
  b(u,6.23,z+.401,w+.097,.159,.996,caliza)
  b(u,3.121,z+.461,w-.136,.875,1.124)
  b(u,3.531,z+.457,w+.019,.088,1.193,perfil)
  for(const lado of [-1,1])b(u+lado*(w-.304)*.5,4.512,z+.365,.379,1.912,.49)
  if(k===1){
   b(u,1.292,z+.268,w-.235,2.719,.179,cedro)
   if(d.detalle)d.perfiles(u,1.297,z+.378,w-.381,2.582,.033,22,false,0x573326)
  }else{
   b(u,1.227,z+.258,w-.27,2.566,.144,sombra)
   if(d.detalle)d.perfiles(u,1.226,z+.364,w-.302,2.526,.038,22,false,0x483c31)
  }
  if(!d.detalle)continue
  d.perfiles(u,4.721,z+.488,w-.855,1.629,.047,5,false,marco)
  b(u,4.304,z+.838,w-.066,.058,.074,marco)
  b(u,3.925,z+.837,w-.089,.039,.066,marco)
  d.perfiles(u,3.949,z+.827,w-.151,.774,.054,5,false,marco)
  b(u,3.567,z+.854,w-.132,.061,.096,caliza)
 }
 // Los dos faldones grises flanquean un hueco por el que se ve el patio.
 for(const [u,w,z,l] of [[-4.272,4.639,.144,19.093],[4.199,3.968,-.26,19.411]]){
  b(u,6.114,z,w,.159,l,0xe3ded6)
  d.tejado(u,6.192,z,w,.546,l,0x87827c,true)
 }
 b(.41,6.199,-1.438,4.292,.214,5.177)
 b(.41,6.596,1.109,4.221,.835,.121,perfil)
 b(-.144,5.918,-6.897,3.102,2.879,.285,0x87827b)
 b(-.144,7.406,-6.872,3.227,.188,.339,perfil)
 d.tejado(.314,6.275,-5.759,10.826,1.171,6.482,0x86837f,true)
 if(!d.detalle)return
 for(const k of [-1,1]){
  b(.41+k*2.048,6.498,-.045,.145,.926,2.355)
  b(.04+k*1.426,5.765,9.057,.207,1.232,.221)
  b(.41+k*1.765,6.566,-1.262,.175,.551,2.338,0xa8a6a1)
 }
 b(.404,6.549,-.099,1.191,.436,1.41,0xddd8ce)
 b(5.131,6.419,9.241,.904,.465,.873,marfil)
 d.perfiles(5.131,6.471,9.693,.731,.301,.029,8,true,gris)
 d.arbol(-6.102,10.991,6.541,'palma')
}

// Los extremos recortados en la panorámica solo permiten identificar
// tramos del tejado y en la casa derecha parte de la segunda planta.
function lateralGris(d){
 const b=casa(d,1,6.044,0xe2ded3)
 b(.01,6.089,.024,10.511,.144,15.397,perfil)
 d.tejado(.032,6.154,-2.439,10.244,.384,10.493,0x747570,true)
 b(.005,6.177,5.162,10.467,.117,4.873,0x797774)
 for(const k of [-1,1])b(.069+5.188*k,6.332,4.446,.174,.43,6.358,blanco)
 b(.059,6.304,7.643,10.588,.406,.206,blanco)
 b(-.52,7.028,-4.777,5.191,1.99,3.746,0xe3ded1)
 b(-.504,8.061,-4.788,5.385,.122,3.914,0x76776e)
 b(-1.978,6,7.957,5.773,.171,.899,0x73685a)
 // Hueco alargado bajo cuatro piezas de perfil curvo.
 b(-2.19,4.646,7.621,4.596,1.337,.148,0x393736)
 b(-2.206,4.642,7.699,4.418,1.192,.081,0x393c3a)
 b(-2.36,3.346,7.968,5.741,.567,.863)
 b(-2.513,1.37,7.614,4.445,2.853,.161,marco)
 b(2.827,1.388,7.584,3.428,2.808,.137,0xb2a798)
 b(2.856,4.766,7.616,3.582,1.472,.203,cristal)
 if(!d.detalle)return
 for(const u of [-1.343,.553]){
  b(u,7.12,-2.856,.83,.954,.108,0x5a5551)
  b(u,7.086,-2.788,.682,.863,.056,0x373435)
 }
 for(let i=0;i<4;i++){
  const u=-3.936+1.173*i
  b(u,4.604,7.747,.052,1.247,.039,perfil)
  d.dintel(u,5.532,8.206,1.244,.442,.743,0,0xe9e3db)
 }
 d.perfiles(-2.446,1.385,7.723,4.062,2.693,.042,22,false,0x4e4540)
 d.perfiles(2.807,4.791,7.744,3.381,1.413,.057,5,false,perfil)
 for(const x of [-4.901,-1.75,2.327]){
  b(x,5.361,7.892,.147,1.214,.623,perfil)
  b(x,6.134,7.983,.193,.176,.758,blanco)
 }
}
function lateralTeja(d){
 const b=casa(d,2,5.94,0xeddfcf)
 b(.187,6.015,3.492,14.739,.189,12.433,caliza)
 d.tejado(.168,6.104,3.578,15.036,1.062,12.461,0xb65c3c,true)
 b(3.683,5.998,-6.034,7.454,.134,7.57,perfil)
 d.tejado(3.613,6.047,-6.131,7.603,.828,7.513,0xc47657,true)
 for(let i=0;i<3;i++){
  const x=-4.726+4.826*i
  b(x,4.519,9.647,3.781,1.881,.294,caliza)
  b(x,4.563,9.804,3.39,1.412,.103,0x435354)
  b(x,1.291,9.681,3.775,2.702,.256,i===1?cedro:sombra)
  if(!d.detalle)continue
  d.perfiles(x,4.563,9.885,3.304,1.398,.056,5,false,perfil)
  b(x,3.784,9.782,3.828,.134,.298,blanco)
 }
 if(!d.detalle)return
 d.viga(-7.23,7.166,3.578,7.66,7.166,3.578,.089,0xbb6b51)
 d.viga(-.142,6.875,-6.131,7.359,6.875,-6.131,.081,0xd68d6d)
 b(.189,5.932,9.716,14.942,.169,.244,0x845344)
}

function toma(i,vista,nombre,u,h,v,rumbo,inclinacion,campo,encuadre=.576){
 const [x,z]=punto(i,u,v)
 return {vista,nombre,origen:plantas[i].slice(1,3),ojo:[x,h,z],rumbo:rumbo-plantas[i][3],inclinacion,campo,encuadre}
}
function destino(i,id,n,dir,pisosJuego,alturaJuego,dibujar,alcance,perspectivas){
 const [,X,Z,a]=plantas[i],v=[17.51,15.98,16.217][i],[x,z]=punto(i,0,v)
 const poligono=P=>P.flatMap(([u,w])=>punto(i,u,w))
 const solidos=[poligono(plantas[i][4])]
 if(i===0)solidos.push(poligono([[-1.93,8.76],[2.286,8.76],[2.286,9.234],[-1.93,9.234]]))
 return {id:'riomar-'+id,n,solidos,alto:alturaJuego,dir:dir+' · Altos de Riomar',x,z,a:-a,elevacion:-.241,radio:123,
  ocultar:[punto(i,0,i===2?5:0)],alcance,pisosJuego,alturaJuego,dibujar,perspectivas,
  fuente:'https://cl.theinformationspot.com/c/barranquilla/edificio/edificio-monza',
  edificio:{x:X,z:Z,ancho:[12.7,10.5,14.82][i],h:alturaJuego,nombre:n,encuadre:.554}}
}
const monza=()=>{
 const a=-.81,x=-7.931163,z=-12.273737,X=-1941.8,Z=-1872.1
 return {vista:'monza',nombre:'La 64B desde Monza',origen:[X,Z],
  ojo:[X+x*cos(a)+z*sin(a),14.296,Z-x*sin(a)+z*cos(a)],rumbo:-.0217253-a,
  inclinacion:.14002658,campo:57.3042002303837,encuadre:.546399}
}
export const rioBalcon64=[
 destino(0,'balcon-64b','Casa del balcón curvo','Carrera 64B cerca del 91-132',2,6.24,curva,
  'Dos alas, baranda curva, vano central y garaje de madera por la foto desde Monza. Atribución probable por la planta, sin placa. El primer piso queda cortado en la imagen.',
  [{...monza(),vista:'galeria',nombre:'Los tres frentes de la 64B',inclinacion:.447,campo:43,encuadre:.72},monza(),toma(0,'balcon','Baranda y ventanal central',-3.66,5.092,18.512,.401,.153,56),toma(0,'puerta','Garaje y entrada',2.521,1.67,16.865,-.163,-.085,61)]),
 destino(1,'gris-64b','Casa de los toldos','Carrera 64B cerca del 91-118',2,6.24,lateralGris,
  'Se distinguen un paño de tejas grises, ventanal oscuro y remate ondulado al borde derecho de la foto. Ubicación y caseta de cubierta probables. La otra mitad del frente y el primer piso se estiman.',
  [toma(1,'toldos','Ventana hacia la calle',-6.218,6.381,14.134,.512,.225,52)]),
 destino(2,'teja-64b','Cubierta naranja de la 64B','Carrera 64B entre calles 91 y 92',0,6,lateralTeja,
  'Los dos tramos de teja se asocian al contorno izquierdo desde el balcón de Monza. Árboles delante. No se confirma la fachada ni el número de plantas.',
  [toma(2,'tejas','Las dos cubiertas',4.037,21.715,20.273,-.206,.686,54)])
]
