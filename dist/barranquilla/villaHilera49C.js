// Carrera 49C #99-85. El frente del recinto mira a la 49C, los de
// las viviendas se miran en el pasaje. Ver norte/villaHilera49C.md.
import {recintoCasas,dibujarRecinto} from './recintosNorte.js'
import {cota} from './terreno.js'

const {cos,sin,atan2,PI}=Math
const X=-3554.938,Z=-994.767,A=2.70021
const punto=(u,v)=>[X+u*cos(A)+v*sin(A),Z-u*sin(A)+v*cos(A)]
const ladrillo=0xb5573e,arcilla=0xa64a34,tabique=0x974634,
 cal=0xf7f4ee,estuco=0xebe9e2,acero=0x756f6d,cemento=0xb6b3aa,
 vidrio=0x425153,marco=0x342f2c,negro=0x242326,madera=0x784130
const recinto=recintoCasas(-4999085,[X,Z,A],[-16.066,15.354,-54.15,9.573],
 [[0,4.514]],[-.869,0,.869].map(x=>[x,9.573,x,-51.616]))
recinto.solidos.push([...punto(2.258,5.922),...punto(6.812,5.922),...punto(6.812,9.628),...punto(2.258,9.628)])

// Límites longitudinales de las fachadas y fondo hasta el muro opuesto,
// medidos en los contornos 751540768 a 762 y 751540769 a 775.
const filas=[
 [-1,[-.192,-8.848,-16.384,-22.798,-30.632,-37.858,-44.687,-52.632],
  [2.246,2.243,2.222,2.222,2.231,2.23,2.244],[14.928,14.9,14.93,14.963,15.27,15.5,15.7]],
 [1,[.347,-6.619,-15.051,-21.685,-29.417,-36.624,-44.025,-52.209],
  [2.349,2.147,2.136,2.116,2.126,2.155,2.17],[14.837,14.9,14.926,14.91,14.921,14.91,14.876]]
]
const casas=filas.flatMap(([s,lim,fr,fin])=>fr.map((f,i)=>{
 const z=(lim[i]+lim[i+1])*.5,x=s*(f+fin[i])*.5
 return {s,i,x,z,ancho:lim[i]-lim[i+1],fondo:fin[i]-f,centro:punto(x,z)}
}))
const caja=(d,base=0)=>(x,y,z,w,h,f,c)=>d.caja(x,y+base,z,w,h,f,0,c)

function ventana(d,b,x,y,z,w,h,n){
 b(x,y,z,w+.157,h+.173,.105,estuco)
 b(x,y,z+.048,w,h,.102,vidrio)
 b(x,y-h*.5-.082,z+.035,w+.247,.089,.243,cal)
 if(!d.detalle)return
 for(let i=0;i<=n;i++)b(x+(i/n-.5)*w,y,z+.119,.043,h+.046,.046,marco)
 for(const s of [-1,1])b(x,y+s*h*.5,z+.12,w+.075,.047,.047,marco)
 b(x,y+h*.247,z+.121,w,.046,.043,marco)
}

// El terreno baja más de tres metros a lo ancho del conjunto.
// Se toma cada umbral como origen vertical, sin nivelar el pasaje.
function casa(d,{s,i,x,z,ancho:w,fondo:l,centro}){
 const a=A-s*PI/2,t=l*.5
 const dy=cota(...punto(x-s*t,z))-cota(...centro)
 d.orientar(...centro,a)
 const b=caja(d,dy),tono=i%3===0?ladrillo:i%3===1?0xb45a40:0xaf5036
 b(0,1.983,-.423,w-.012,8.042,l-.848,tono)
 b(0,5.993,-.453,w-.015,.147,l-.793,estuco)
 if(i!==6)b(0,6.121,-l*.186,w-.036,.159,l*.608,cemento)
 b(0,4.523,t-.448,w-.021,2.917,.846,tono)
 b(0,3.093,t-.42,w-.031,.223,.946,cal)
 b(0,5.997,t-1.931,w-.022,.219,4.191,cal)
 if(i===6){
  // El dron muestra el remate hacia la 48. El segundo faldón,
  // salmón, queda en la alineación de la otra hilera.
  d.tejado(0,6.083+dy,0,w-.013,.871,l+.333,s>0?0xb88565:0xb56249,true)
  if(s>0){
   d.tejado(-w*.5+.012,6.047+dy,0,.054,.85,l,0xc07849,true)
   b(0,6.006,-t-.071,w-.01,.169,.269,cal)
  }
 }else d.tejado(0,6.083+dy,t-1.976,w-.013,.871,4.176,arcilla)
 // La planta alta deja la entrada bajo cubierta. Las demás puertas
 // siguen el patrón del frente. No se asignan números sin fotografía.
 const vano=w*.249*s,puerta=-w*.227*s
 b(vano,1.406,t-.549,w*.492,3.298,1.044,tono)
 b(-w*.474*s,1.206,t-.517,.226,3.653,1.016,tono)
 ventana(d,b,vano,1.754,t-.006,w*.324,1.452,3)
 ventana(d,b,vano,4.614,t+.013,w*.316,1.51,3)
 ventana(d,b,puerta,4.609,t+.012,w*.281,1.51,2)
 b(puerta,1.415,t-.837,1.436,2.51,.147,marco)
 b(puerta,1.416,t-.751,1.258,2.326,.092,madera)
 b(puerta,.09,t-.286,w*.412,.445,1.275,cemento)
 b(puerta,.021,t+.439,w*.37,.288,.322,estuco)
 if(d.detalle){
  b(puerta+.473,1.357,t-.642,.054,.416,.081,acero)
  for(let j=0;j<4;j++)b(puerta,.617+.461*j,t-.696,1.237,.035,.036,0x582e23)
  b(puerta,2.954,t-.415,.239,.065,.177,0xf8edcf)
  b(vano,3.336,t+.045,w*.49,.061,.073,tabique)
  for(let j=0;j<2;j++){
   b(vano+s*(j-.5)*.736,.334,t+.167,.67,.596,.343,tabique)
   d.mata(vano+s*(j-.5)*.736,.566+dy,t+.175,.656+.091*j,i+j*2,0x47663a)
  }
 }
 d.orientar(...centro,a+PI)
 const tras=caja(d,dy)
 if(i===6&&s>0){
  // A la derecha de la torre asoma la franja de ventanas en sombra.
  tras(0,4.557,t+.013,w-.015,2.719,.109,estuco)
  for(let j=-1;j<=1;j++)ventana(d,tras,j*w*.308,4.664,t+.073,w*.282,1.211,2)
  tras(0,3.878,t+.162,w-.028,.165,.376,cal)
  for(const j of [-1,1])ventana(d,tras,j*w*.222,2.176,t+.017,w*.248,1.096,2)
 }else for(const y of [2.176,4.623])for(const j of [-1,1])ventana(d,tras,j*w*.222,y,t+.017,w*.248,1.096,2)
 if(i!==0&&i!==6)return
 const borde=i===0?1:-1
 d.orientar(...punto(x,z+borde*w*.5),i===0?A:A+PI)
 const y=cota(...punto(x-s*t,z))-cota(...punto(x,z+borde*w*.5)),lat=caja(d,y)
 if(i===6)for(const j of [-1,1])d.viga(0,y+6.932,.058,j*(t+.181),y+6.061,.058,.111,estuco)
 if(i===6&&s>0){
  lat(0,2.058,.018,l-.028,8.013,.059,0xc07849)
  lat(-.81,5.337,.06,.982,.207,.091,marco)
  if(d.detalle)for(let j=-1;j<=1;j++)lat(-.81+j*.231,5.339,.112,.041,.217,.047,0xc07849)
  return
 }
 // Las esquinas de la 49C llevan el par de ventanas superiores.
 for(const j of [-1,1]){
  ventana(d,lat,j*2.83,4.532,.019,2.183,1.502,2)
  ventana(d,lat,j*2.826,1.953,.017,2.712,1.62,3)
 }
 lat(0,5.978,.013,l-.009,.171,.157,cal)
 if(i===0){
  lat(s*1.84,3.069,.489,6.832,.201,1.134,cal)
  d.tejado(s*1.84,3.142+y,.475,6.928,.523,1.422,arcilla)
 }
}

function farol(d,x,z){
 const b=caja(d)
 b(x,1.939,z,.075,.556,.075,negro)
 b(x,2.203,z,.206,.338,.206,0xf4dcaa)
 for(const y of [2.031,2.381])b(x,y,z,.269,.053,.269,negro)
 if(!d.detalle)return
 for(const i of [-.093,.093])for(const j of [-.093,.093])b(x+i,2.183,z+j,.022,.381,.022,negro)
 d.tejado(x,2.393,z,.341,.194,.335,negro)
}

function jardinera(d,x,z,w,n){
 d.orientar(...punto(x,z),A)
 const b=caja(d)
 b(0,.052,0,w,.823,.798,ladrillo)
 b(0,.478,0,w+.066,.091,.878,tabique)
 b(0,.534,0,w-.166,.044,.665,0x694536)
 const follaje=[0x486a37,0x577935,0x38572f,0x799345]
 for(let j=0;j<n;j++){
  const u=w*((j+.5)/n-.5),h=.417+.102*cos(x+j)
  d.esfera(u,.606,.023,.394,h,.32,follaje[j%4])
  if(!d.detalle)continue
  d.mata(u,.617,-.054,h+.311,j*.818,follaje[(j+1)%4])
  for(let k=0;k<4;k++){
   const a=1.687*k+j
   d.esfera(u+.179*cos(a),.624+h-.101*sin(a),.198+.113*sin(a),.077,.055,.069,
    [0xd64b87,0xb567ab,0xffefd5,0xe48a54][j%4])
  }
 }
}

function portada(d){
 d.orientar(...punto(4.525,9.574),A)
 const b=caja(d)
 // Caseta a la derecha de la entrada. Placa sobre el antepecho de ladrillo.
 b(0,.119,-1.809,4.561,2.156,3.621,ladrillo)
 b(.813,1.971,-1.931,2.927,1.682,3.339,ladrillo)
 b(-1.439,1.887,-1.929,1.666,1.487,3.279,vidrio)
 for(const x of [-2.209,-.643])b(x,1.854,-.176,.174,1.684,.261,cal)
 b(0,1.209,.004,4.6,.084,.221,cal)
 ventana(d,b,.618,1.938,-.202,1.996,1.138,3)
 ventana(d,b,-1.431,1.941,-.249,1.402,1.158,2)
 b(0,2.79,-1.817,5.002,.187,4.222,cal)
 d.tejado(0,2.867,-1.82,5.068,.927,4.355,0xc06346)
 b(.216,1.013,.105,2.446,.977,.147,0xccb18d)
 d.panel(.215,1.012,.191,0,2.337,.907,'villa-santos-49c-placa',g=>{
  g.fillStyle='#ebdabb';g.fillRect(0,0,1024,128)
  g.strokeStyle='#755c40';g.lineWidth=3;g.strokeRect(6,4,1012,120)
  g.textAlign='center';g.fillStyle='#3c3028'
  g.scale(2.86,1)
  g.font='bold 20px Georgia,serif';g.fillText('CONJUNTO RESIDENCIAL',179,32,329)
  g.font='italic bold 51px Georgia,serif';g.fillText('Villa Santos',179,82,337)
  g.font='bold 22px Arial';g.fillText('Cra. 49C Nº 99-85',179,112,301)
 })
 // Hoja corrediza recogida a la izquierda, fuera del cruce peatonal.
 d.orientar(...punto(-4.595,9.296),A)
 for(let i=0;i<=10;i++)b(0,.372+i*.161,0,4.559,.101,.079,negro)
 for(const x of [-2.247,0,2.247])b(x,1.184,.026,.078,1.784,.067,negro)
 for(const s of [-1,1]){
  d.orientar(...punto(s*2.344,9.579),A)
  b(0,.889,0,.251,2.092,.283,cal)
  b(0,1.917,0,.303,.084,.326,estuco)
  if(s<0)farol(d,0,0)
 }
 // Zócalo bajo y perfiles horizontales, con machones blancos.
 for(const [ini,fin,n] of [[-16.066,-2.406,5],[6.823,15.354,3]]){
  const w=(fin-ini)/n
  for(let j=0;j<n;j++){
   const u=ini+(j+.5)*w
   d.orientar(...punto(u,9.573),A)
   b(0,.018,0,w+.024,.816,.179,ladrillo)
   b(0,.429,0,w+.021,.083,.212,cal)
   b(-w*.5,.731,0,.213,1.956,.227,cal)
   if(j===n-1)b(w*.5,.732,0,.213,1.956,.227,cal)
   if(d.detalle)d.perfiles(0,1.053,0,w,1.175,.047,8,true,negro)
   else for(let j=0;j<5;j++)b(0,.529+.263*j,0,w,.067,.049,negro)
   b(0,1.072,0,.049,1.165,.041,negro)
   if(j%2===1)farol(d,-w*.5,0)
   jardinera(d,u,10.121,w-.182,5)
  }
 }
 for(const u of [-10.82,-6.571,7.852,11.942]){
  d.orientar(...punto(u,7.81),A)
  d.arbol(0,0,3.105+.363*cos(u),'palma')
 }
 for(const x of [-12.67,-8.769,-4.924,4.826,8.701,12.551])jardinera(d,x,2.179,3.437,6)
}

function dibujar(d){
 for(const p of casas)casa(d,p)
 dibujarRecinto(d,{lateral:recinto.cerramiento.lateral,frente:[]})
 portada(d)
 d.orientar(X,Z,A)
 if(d.detalle){
  for(let j=0;j<80;j++){
   const z=9.732-(j+.5)*.784
   for(const x of [-1.634,-.546,.546,1.634])
    d.adoquin(x,z,1.079,.777,[0xb5aea5,0xb9aea1,0xbab4ad,0xb4b1a8][(j+Math.round(x+1.62))%4])
  }
  for(const x of [-1.205,1.205])d.adoquin(x,11.318,2.4,3.132,cemento)
 }
 d.orientar()
}

const [x,z]=punto(-1.912,28.38),[u,v]=punto(1.992,7.83)
const [fr,zr]=punto(20.811,-62.736)
export const villaHilera49C=[{
 id:'villa-hilera-49c',...recinto,n:'Conjunto Residencial Villa Santos',dir:'Carrera 49C #99-85',
 x,z,a:atan2(u-x,z-v),elevacion:-.074,radio:161,alturaJuego:6.96,pisosJuego:2,
 edificio:{x:X,z:Z,h:6.96,ancho:31.42,encuadre:.52,nombre:'Conjunto Residencial Villa Santos'},
 perspectivas:[{vista:'fondo-48',nombre:'Testero sobre la carrera 48',origen:[fr,zr],
   ojo:[fr,8.428,zr],rumbo:-A+PI+.672,inclinacion:.241,campo:49,encuadre:.77},
  {vista:'dron-48',nombre:'Tejados junto a Sunset 100',origen:[-3690.773,-978.865],
   ojo:[-3690.773,22.996,-978.865],rumbo:1.8261,inclinacion:.065,campo:30,encuadre:.42}],
 ocultar:casas.map(p=>p.centro),dibujar,
 fuente:'https://www.waze.com/es-419/live-map/directions/co/atlantico/barranquilla/conjunto-residencial-villa-santos?to=place.ChIJb7aBH_ot9I4Rxg58_N52uOI',
 alcance:'Testero y cubiertas junto a la carrera 48. Portería por descripción. Puertas del pasaje estimadas.'
}]
