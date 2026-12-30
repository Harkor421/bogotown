// Villa Santos. Edificio Elisa y vecino. Plantas 707107783, 707107784 y 707107785,
// © colaboradores de OpenStreetMap. Ver norte/villa49Edificios.md.
import {cota} from './terreno.js'
const {cos,sin,atan2}=Math
const X=-4105.2,Z=-1422.4,A=1.128
const cal=0xeeeae3,frio=0xd4d1cd,blanco=0xf6f5ef,acero=0x918c82,
 terracota=0xb35039,sombra=0x403933,oscuro=0x303237,vidrio=0x67838c
const mundo=(u,v)=>[X+u*cos(A)+v*sin(A),Z-u*sin(A)+v*cos(A)]
const base=.51,nivel=3.045,patio=base+3*nivel,remate=base+4*nivel
const lote=[[-4108.3,-1415.8],[-4102.1,-1429]]

// Terraza de la torre 2, foto 6 de la ficha. El mostrador queda a
// la derecha al mirar desde la vivienda hacia la calle 107 y Alpha.
function terraza(d,b){
 const y=patio
 b(-7.27,y-.058,5.18,12.61,.154,10.77,0xead5bf)
 if(d.detalle)d.planta('elisa-baldosas',-7.27,y,5.18,0,1,c=>{
  const tonos=[0xb85647,0xc46554,0xb45344,0xb85e4d,0xc27160,0xbf5c4f]
  const w=12.56/24,f=10.68/20
  for(let i=0;i<24;i++)for(let j=0;j<20;j++)
   c((i-11.5)*w,.013,(j-9.5)*f,w-.017,.034,f-.017,tonos[(i*i+5*j+3*i*j)%6])
 })
 else b(-7.27,y+.012,5.18,12.56,.036,10.68,terracota)
 for(const [u,z,w,f] of [[-7.27,10.53,12.65,.208],[-1.032,5.16,.19,10.82],[-13.5,7.32,.187,6.41]]){
  b(u,y+.392,z,w,.792,f,cal)
  b(u,y+.826,z,w+.112,.079,f+.114,acero)
  if(d.detalle)b(u,y+.091,z,w+.056,.14,f+.056,terracota)
 }
 // Nicho en U contra el peto. El tablero y la esquina del muro
 // se ven desde la calle incluso a distancia.
 for(const x of [-8.16,-5.97])b(x,y+.685,9.864,.169,1.377,1.116,frio)
 b(-7.065,y+1.083,10.51,2.256,.568,.192,cal)
 b(-7.065,y+1.405,9.872,2.472,.083,1.281,acero)
 b(-11.82,y+.558,3.42,3.445,1.117,.756,0xa04b35)
 b(-11.82,y+1.175,3.42,3.618,.124,.92,0x8e7963)
 if(!d.detalle)return
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){
  const color=[0x988c87,0xa69985,0x736767,0x695552][(i+3*j)%4]
  b(-5.88,y+.799+i*.157,9.447+j*.279,.036,.15,.272,color)
 }
 for(let i=0;i<10;i++)b(-11.82,y+.092+i*.107,3.032,3.432,.013,.013,0xc5886c)
 for(let j=0;j<4;j++){
  const x=-12.66+j*.53
  d.tronco(x,y+1.398,3.44,.192,.129,.322,oscuro)
  for(let i=0;i<5;i++)d.mata(x,y+1.541,3.44,.25+.12*((j+i)%3),1.32*i,0x4a652c)
 }
 b(-3.2,y+.527,10.35,.135,.125,.176,acero)
 b(-3.2,y+.484,10.293,.092,.122,.071,frio)
}

// La envolvente que queda por debajo de la terraza es estimada.
// Las ventanas anchas y los marcos claros se basan en la galería interior.
function bloque(d,b,u,w,segundo){
 const lado=segundo?1:-1
 const alto=segundo?patio:remate
 b(u,(remate-1.4)/2,segundo?-5.212:0,w,remate+1.4,segundo?10.526:20.95,cal)
 if(segundo)b(u,(alto-1.4)/2,5.254,w,alto+1.36,10.442,cal)
 if(segundo){
  b(u,remate,-5.34,w+.155,.185,10.776,frio)
  b(-12.84,patio+1.409,2.087,1.338,2.871,4.06,cal)
  b(-12.03,patio+2.912,2.061,3.014,.284,4.252,blanco)
  b(-12.149,patio+1.58,1.444,.091,1.512,2.463,vidrio)
  b(-8.12,patio+1.258,.084,5.39,2.442,.118,vidrio)
  for(let j=0;j<=4;j++)b(-10.8+1.34*j,patio+1.253,.154,.08,2.483,.074,blanco)
  b(-3.057,patio+1.628,.089,2.821,1.408,.09,vidrio)
  b(-3.057,patio+1.628,.147,.068,1.454,.071,blanco)
 }else{
  b(u,remate,0,w+.12,.184,21.25,frio)
  b(u,remate+.179,10.402,w,.325,.173,cal)
 }
 for(let i=0;i<4;i++){
  const y=base+i*nivel
  if(i>0&&!(segundo&&i===3)){
   for(const signo of [-1,1]){
    const x=u+signo*w*.226,t=i%2?vidrio:0x566f77
    b(x,y+1.599,10.478,w*.339,1.64,.127,frio)
    b(x,y+1.58,10.56,w*.321,1.494,.061,t)
    b(x,y+.811,10.56,w*.34,.08,.21,blanco)
    if(d.detalle){
     for(const s of [-1,1]){
      b(x+s*w*.054,y+1.58,10.606,.063,1.49,.045,blanco)
      b(x+s*w*.166,y+1.61,10.558,.119,1.682,.245,blanco)
     }
     if(signo===1&&i===1||!segundo&&i===2&&signo<0)
      b(x-w*.106,y+1.582,10.597,w*.103,1.474,.015,0x9aabae)
    }
   }
   b(u,y-.095,10.519,w+.067,.159,.213,frio)
  }
  for(const s of [-1,1]){
   const x=u+s*w*.247
   b(x,y+1.598,-10.536-(segundo&&i===3 ? .138 : 0),2.687,1.426,.151,vidrio)
   if(d.detalle)b(x,y+1.598,-10.625-(segundo&&i===3 ? .138 : 0),.071,1.445,.061,blanco)
   for(const z of [-7.11,-3.062,1.039,6.99]){
    if(segundo&&i===3&&z>0)continue
    const borde=u+s*w*.5
    b(borde+s*.024,y+1.62,z,.096,1.341,1.715,i%2===1&&z>0?0x7a939d:vidrio)
    if(d.detalle){
     b(borde+s*.093,y+1.62,z,.066,1.38,.083,blanco)
     b(borde+s*.076,y+.92,z,.214,.082,1.866,frio)
    }
   }
  }
 }
 const entrada=u+lado*(w*.5-1.735),garaje=u-lado*1.703
 b(entrada,base+1.191,10.525,2.455,2.42,.18,oscuro)
 b(entrada,base+1.143,10.63,2.209,2.233,.074,vidrio)
 b(entrada,base+1.143,10.683,.089,2.284,.077,acero)
 b(garaje,1.513,10.529,5.452,2.673,.164,oscuro)
 b(garaje,2.925,10.713,5.807,.17,.497,frio)
 d.verja(garaje,1.542,10.659,5.318,2.48,.086,0,acero)
 b(entrada,base*.5-.35,11.255,3.204,base+.7,1.636,frio)
 b(entrada,.075,12.248,3.232,.595,.425,acero)
}

// El paso común queda en el intervalo de 2,2 m entre las plantas.
function elisa(d){
 d.orientar(X,Z,A)
 const b=(u,y,v,w,h,f,t)=>d.caja(u,y,v,w,h,f,0,t)
 bloque(d,b,-7.25,12.54,true)
 bloque(d,b,7.274,11.666,false)
 terraza(d,b)
 remates(d,b)
 const suelo=cota(...mundo(.21,13.34))-cota(X,Z)
 b(.215,suelo-.37,11.713,2.366,.758,3.778,0xc8b5a2)
 b(.215,3.241,11.192,8.677,.335,2.868,blanco)
 b(.215,3.246,12.614,8.691,.173,.092,0x9e563d)
 for(const u of [-1.212,1.646]){
  b(u,1.328,12.086,.419,3.505,.532,0xa6523a)
  if(d.detalle)for(let i=0;i<20;i++)b(u,.335+i*.135,12.36,.414,.014,.026,0xc6816e)
 }
 b(.219,2.636,12.119,2.818,.782,.294,sombra)
 d.panel(.219,2.638,12.283,0,2.38,.51,'villa-elisa',g=>{
  g.fillStyle='#f3eadb'
  g.font='500 97px system-ui'
  g.textAlign='center'
  g.textBaseline='middle'
  g.fillText('ELISA',512,65,921)
 })
 d.orientar()
}
// La Ría permite ver el extremo superior del volumen contiguo,
// con el borde claro interrumpido por dos paños oscuros hacia la 107.
// Las prolongaciones hacia la planta baja siguen siendo estimadas.
function remates(d,b){
 b(-9.97,remate+.719,-8.304,4.716,1.353,3.196,cal)
 b(-9.97,remate+1.419,-8.304,4.94,.132,3.407,blanco)
 b(5.641,remate+.573,-6.798,4.687,1.108,4.926,frio)
 b(5.641,remate+1.161,-6.798,4.836,.143,5.138,blanco)
 b(7.274,remate+.198,-10.334,11.64,.324,.239,cal)
 b(1.532,remate+.196,.045,.22,.327,20.93,0xc5b3a4)
 b(1.435,remate-.117,4.621,.186,.391,11.696,0x978276)
 for(const x of [4.638,9.91]){
  const oscuro=0x5c514a
  for(const k of [-1,1])b(x+k*2.151,7.963,10.547,.207,9.316,.396,oscuro)
  b(x,remate-.203,10.562,4.516,.482,.412,oscuro)
  for(let i=1;i<4;i++){
   const y=base+i*nivel
   b(x,y+2.568,10.541,4.212,.41,.341,oscuro)
   if(!d.detalle)continue
   b(x,y+.728,10.696,4.224,.103,.212,cal)
   b(x,y+2.348,10.721,4.276,.062,.221,0x433934)
  }
 }
}

// Las dimensiones de la franja baja de la 49E siguen 707107785.
// La fotografía muestra la pendiente rojiza sobre la vegetación.
// Los huecos quedan ocultos. No se rotula ni se divide en predios.
const C=[-4127.2,-1405.5],giro=-.43055
function punto(u,v){return [C[0]+u*cos(giro)+v*sin(giro),C[1]-u*sin(giro)+v*cos(giro)]}
function teja107(d){
 d.orientar(...C,giro)
 const b=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
 const tono=0xe9dcc5,alero=0x91503a,reja=0x625b54
 b(0,1.02,0,39.967,4.38,14.619,tono)
 b(0,-.021,0,40.109,.913,14.702,0xc0ab90)
 b(0,3.161,0,40.948,.168,15.722,alero)
 d.tejado(0,3.217,0,41.108,1.409,15.831,0xc4664b,true)
 d.viga(-20.483,4.617,0,20.483,4.617,0,.114,0xa55336)
 for(const k of [-1,1]){
  b(0,3.06,k*7.774,40.86,.157,.183,0x724230)
  b(k*19.991,1.521,0,.12,1.568,3.647,vidrio)
  if(d.detalle){
   for(const y of [.873,2.217])b(k*20.067,y,0,.081,.083,3.806,blanco)
   for(let i=-4;i<=4;i++)b(k*20.057,1.54,i*.416,.064,1.376,.049,reja)
  }
 }
 for(let i=0;i<6;i++){
  const u=(i-2.5)*6.442
  b(u,1.694,-7.345,2.763,1.218,.167,vidrio)
  b(u,2.854,7.318,6.227,.219,.232,blanco)
  const puerta=i===1||i===4
  if(puerta){
   const terreno=cota(...punto(u,7.964))-cota(...C),base=Math.max(.134,terreno+.107)
   b(u,base+1.156,7.352,1.653,2.318,.16,sombra)
   b(u,base+1.077,7.444,1.38,2.167,.077,0x87533d)
   b(u,base-.372,7.67,2.404,.75,.746,frio)
   if(base-terreno>.29){
    b(u,base-.507,8.178,2.418,.716,.327,frio)
    b(u,base-.601,8.493,2.441,.609,.329,frio)
   }
   if(d.detalle)b(u+.477,base+1.104,7.52,.046,.322,.092,acero)
  }else{
   b(u,1.546,7.352,3.792,1.694,.16,vidrio)
   b(u,.652,7.436,4.052,.136,.263,blanco)
   b(u,1.536,7.452,.124,1.717,.097,blanco)
   if(d.detalle){
    for(let j=-8;j<=8;j++)b(u+j*.223,1.551,7.55,.031,1.652,.052,reja)
    for(const y of [1.003,2.11])b(u,y,7.546,3.852,.041,.057,reja)
   }
  }
  if(!d.detalle)continue
  b(u,1.688,-7.448,.058,1.224,.049,blanco)
  for(let j=-3;j<=3;j++)b(u+j*.844,2.944,7.603,.112,.141,.63,alero)
 }
 d.orientar()
 // La línea de árboles de la vista de La Ría tapa parte del tejado.
 for(const [u,v,h] of [[-19.8,12.519,8.02],[-15.735,13.726,6.638],[11.942,12.912,6.942],[20.862,11.809,8.53]])
  d.arbol(...punto(u,v),h,'almendro')
}
const [cx,cz]=punto(-3.68,26.554),[tx,tz]=punto(-1.58,7.373)
const [x,z]=mundo(-4.7,20.9),[u,v]=mundo(-1.68,10.5)
export const villa49Edificios=[{
 id:'villa-elisa',n:'Edificio Elisa',dir:'Calle 107 #49E-45',
 fuente:'https://colombia.mercad.net/aviso/edificio-elisa-apartamento-en-venta-en-villa-santos-barranquilla',
 alcance:'Terraza de la torre 2 y ambos remates desde La Ría · entrada y bajos estimados',
 x,z,a:atan2(u-x,z-v),elevacion:-.228,radio:114,ocultar:lote,
 perspectivas:[{vista:'terraza',nombre:'Desde la terraza de Elisa',origen:[X,Z],
  ojo:[-4106,patio+1.56,-1419.46],rumbo:Math.PI/2+1.03,inclinacion:.008}],
 pisosJuego:4,alturaJuego:12.69,dibujar:elisa
},{
 id:'villa-teja-107',n:'Tejado junto a Elisa',dir:'Carrera 49E entre calles 107 y 108',
 fuente:'https://www.fincaraiz.com.co/apartamento-en-venta-en-villa-santos-barranquilla/191707653',
 alcance:'Franja de teja entre la 49E y Elisa · planta probable, altura y puertas estimadas',
 x:cx,z:cz,a:atan2(tx-cx,cz-tz),elevacion:-.055,radio:108,ocultar:[C],
 perspectivas:[{vista:'cubierta',nombre:'La esquina desde la 49E',origen:C,
  ojo:[-4119,19,-1353],rumbo:-.114,inclinacion:.289,campo:39}],
 pisosJuego:1,alturaJuego:4.626,dibujar:teja107
}]
