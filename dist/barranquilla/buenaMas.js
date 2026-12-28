// Parque Distrital de Raquetas. Las pistas se imprimen sobre el mismo
// terreno que utiliza el peatón. Las redes toman cota en sus dos apoyos.
const {sin,cos,PI,atan2}=Math
const blanco=0xe8e9e2,cal=0xdad9cf,granito=0x9a9c97,marino=0x182f3b,
 verde=0x14615e,metal=0x606e70,sol=0xeab63e,azul=0x316e83,vidrio=0x476976
import {central,pistas as p} from './pistasRaquetas.js'
const planta=([x,z,a],u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
const rect=(o,x,z,w,l)=>[[-1,-1],[1,-1],[1,1],[-1,1]].flatMap(([s,t])=>planta(o,x+s*w/2,z+t*l/2))
const sillas=[rect(central,-17.68,0,10.43,32.4),rect(central,17.68,0,10.43,32.4),rect(central,0,24.13,22.6,6.5),rect(central,0,29.05,29.7,4)]
export function pintarRaquetas(g,objetos){
 for(const [tipo,deporte,x,z,w,l,a,id] of objetos){
  if(tipo!=='pitch'||deporte!=='tennis')continue
  const estadio=id===669864573
  g.save();g.translate(x,z);g.rotate(-a)
  g.fillStyle=estadio?'#2aa8d6':'#418ec4'
  g.fillRect(-w/2,-l/2,w,l)
  g.fillStyle='#225489';g.fillRect(-5.49,-11.89,10.98,23.78)
  const trazo=(x,z,w,l)=>g.fillRect(x-w/2,z-l/2,w,l)
  g.fillStyle='#f3f9f7'
  for(const s of [-1,1]){
   for(const ancho of [5.49,4.115])trazo(s*ancho,0,.125,23.86)
   trazo(0,s*11.89,11.09,.15)
   trazo(0,s*6.4,8.32,.117)
   trazo(0,s*11.75,.106,.36)
  }
  trazo(0,0,.118,12.86)
  if(estadio){
   g.fillStyle='#ebffff';g.textAlign='center';g.font='bold 1.04px Arial'
   for(let i=0;i<2;i++){g.fillText('BARRANQUILLA',0,17.22,8.9);g.rotate(PI)}
  }
  g.restore()
 }
}
function firma(d,u,y,v,w,alto,t,color,ang=0){
 d.panel(u,y,v,ang,w,alto,'raquetas-'+t,g=>{
  g.fillStyle=color;g.font='bold 96px Arial';g.textBaseline='middle';g.textAlign='center'
  const escala=974/g.measureText(t).width
  g.scale(escala,1);g.fillText(t,512/escala,66)
 })
}
function redes(d){
 d.orientar()
 const signos=[-1,1]
 for(const o of p){
  for(const s of signos){
   const [x,z]=planta(o,6.4*s,0)
   d.tronco(x,.525,z,.075,.075,1.173,marino)
   for(let j=d.detalle?0:5;j<=5;j++){
    const y=.137+j*.179
    d.viga(o[0],y-.083,o[1],x,y,z,j===5?.043:.027,j===5?blanco:marino)
   }
  }
 }
 if(!d.detalle)return
 // Pares de pistas con un cerramiento común. Se deja libre el paso
 // entre la fila del norte, los pabellones y la cancha central.
 for(const i of [0,2,4,6,8]){
  const [x,z,a]=p[i],mitad=i===8?9:17.89
  const o=[x+(i===8?0:8.92),z,a]
  for(const s of signos){
   const anchura=i===8?16.72:18.29
   for(let j=0;j<=8;j++){
    const [u,v]=planta(o,(j/4-1)*mitad,s*anchura)
    d.tronco(u,1.59,v,.061,.055,3.32,verde)
   }
   for(let j=0;j<=6;j++){
    const [u,v]=planta(o,-mitad,s*anchura),[b,c]=planta(o,mitad,s*anchura)
    d.viga(u,.22+j*.483,v,b,.22+j*.483,c,j===6?.046:.021,verde)
   }
   const [u,v]=planta(o,s*mitad*.94,s*(anchura-.65))
   d.tronco(u,5.182,v,.092,.072,10.81,metal)
   d.caja(u,10.594,v,2.182,.096,.096,0,metal)
   for(const j of [-1,0,1]){
    d.caja(u+j*.718,10.86,v,.646,.47,.189,0,metal)
    d.caja(u+j*.718,10.86,v-s*.108,.572,.357,.056,0,blanco)
   }
  }
 }
}
function gradas(d){
 const [x,z,a]=central
 // Las dos tribunas arrancan sobre la plataforma de la pista central.
 for(const s of [-1,1,0]){
  const [m,n]=planta(central,s*12.51,s?0:20.92)
  const ang=a-s*PI/2+(s?0:PI)
  d.orientar(m,n,ang)
  const c=(x,y,z,w,h,l,t)=>d.caja(x,y,z,w,h,l,0,t)
  const w=s?32.4:22.6,filas=s?13:8,mod=s?4:3,plazas=s?14:13
  c(0,-1.41,-.322,w,4.81,.634,granito)
  c(0,.965,.024,w,.95,.097,marino)
  for(let i=0;i<filas;i++){
   const y=1.35+i*.436,v=-.421-i*.802
   c(0,(y-4.11)*.5,v,w,y+4.11,.824,i%2?cal:0xd1d2cf)
   for(let j=0;j<mod;j++){
    const l=w/mod,x=((j+.5)/mod-.5)*w
    c(x,y+.11,v,l-1.11,.241,.49,verde)
    if(!d.detalle)continue
    for(let k=0;k<plazas;k++){
     const u=x+((k+.5)/plazas-.5)*(l-1.1)
     c(u,y+.366,v-.232,(l-1.1)/plazas-.043,.398,.099,(i+k+j)%5?verde:0x286e6b)
    }
    if(j>0)c(x-l/2,y-.059,v+.563,1.061,.213,.434,cal)
   }
  }
  const alto=1.35+(filas-1)*.436,v=-filas*.802
  for(let j=0;j<=mod;j++)c((j/mod-.5)*w,alto+.536,v,.084,1.14,.086,metal)
  for(let j=0;j<3;j++)c(0,alto+.233+.41*j,v,w,.059,.067,metal)
  if(!s){
   c(0,alto+2.567,-3.498,w+.67,.276,7.984,blanco)
   c(0,alto+2.412,.484,w+.72,.177,.12,granito)
   for(let j=0;j<=mod;j++)c((j/mod-.5)*(w-.16),alto+1.2,-6.335,.176,2.611,.179,granito)
   c(0,1.681,-8.13,w+7.1,9.36,3.975,cal)
   c(0,6.447,-8.181,w+7.4,.301,4.345,blanco)
   firma(d,0,.977,.109,9.39,.874,'BARRANQUILLA','#f1fcf8')
  }else if(d.detalle){
   for(const lado of [-1,1]){
    d.viga(lado*(w/2-.11),alto+.37,v,lado*(w/2-.11),1.72,0,.075,metal)
    d.viga(lado*w*.4,alto+.34,v,0,alto+2.8,v,.133,blanco)
   }
   c(0,alto+2.658,v,.335,.41,.343,metal)
   for(let j=0;j<13;j++)c(j*1.01-6.06,alto+.239,v,.913,.121,.16,blanco)
  }
 }
 d.orientar()
}
function pabellon(d){
 // El volumen de raquetbol queda entre las dos pistas auxiliares de la
 // primera fila y la antigua pieza trapezoidal de la calle 100.
 d.orientar(-3325,-1605.3,0)
 const c=(x,y,z,w,h,l,t,a=0)=>d.caja(x,y,z,w,h,l,a,t)
 c(0,.567,0,24.33,10.627,37.51,cal)
 c(0,8.251,0,21.5,4.95,34.54,vidrio)
 c(0,5.974,0,24.64,.316,37.838,blanco)
 c(0,10.781,0,26.07,.651,39.147,blanco)
 c(0,11.137,0,25.27,.294,38.061,0xdedfd9)
 c(0,11.317,0,23.88,.181,36.748,blanco)
 for(const s of [-1,1]){
  c(0,4.82,18.796*s,23.89,2.198,.185,sol)
  c(0,2.531,18.964*s,20.18,3.67,.208,0xaeadab)
  c(0,6.657,s*17.364,21.56,.991,.129,verde)
  for(const k of [-1,1]){
   c(k*11.182,.561,19.017*s,1.998,8.422,.292,sol)
   c(k*10.034,.691,19.203*s,1.624,5.428,.109,marino)
   c(k*11.78,8.093,18.23*s,.179,5.116,.19,cal)
  }
  if(d.detalle){
   for(let i=-10;i<=10;i++)c(i*.831,2.327,19.079*s,.061,3.822,.092,granito)
   for(let i=0;i<11;i++)c(0,.981+.295*i,19.115*s,18.335,.057,.063,granito)
   for(let i=0;i<=9;i++)c((i-4.5)*2.33,8.241,s*17.353,.083,4.311,.101,blanco)
  }
  for(let j=0;j<4;j++){
   const v=-13.69+j*9.129
   c(s*12.175,2.669,v,.189,5.713,7.77,j===1?marino:granito)
   c(s*11.042,7.228,v,.648,2.611,7.522,verde)
   if(d.detalle)for(let i=0;i<4;i++)c(s*11.11,6.397+i*.373,v,.843,.133,7.332,0x57a192)
   for(const k of [-1,1]){
    c(s*12.112,7.531,v+k*4.049,.225,6.093,.289,blanco)
    if(d.detalle)c(s*11.62,8.42,v+k*3.83,.109,4.086,.158,metal)
   }
  }
 }
 firma(d,0,5.059,18.917,13.257,1.108,'PARQUE DE RAQUETAS','#173940')
 // El lado poniente del anexo se estrecha junto a la esquina.
 for(let j=0;j<8;j++){
  const z=17.921-j*1.921,w=11.397-j*.889
  c(-13.378-w/2,1.65,z,w,9.592,1.922,blanco)
  c(-13.378-w/2,6.49,z,w+.024,.168,1.924,granito)
 }
 c(-22.062,1.66,11.138,.156,9.607,16.71,blanco,-.435)
 c(-18.978,3.297,18.921,10.89,.214,1.104,sol)
 c(-17.852,4.727,18.978,1.664,1.731,.336,vidrio)
 c(-17.852,.389,18.962,2.276,5.321,.401,marino)
 // El kiosco está en la segunda fila de pistas, al oeste de la cancha 9.
 d.orientar(-3283.3,-1529.6,-.045)
 c(0,.18,0,5.991,3.712,18.204,0x8d6149)
 c(0,2.416,0,5.87,1.454,18.298,marino)
 d.tejado(0,3.076,0,7.877,3.587,20.427,0x826651)
 for(const s of [-1,1]){
  for(let j=0;j<6;j++)c(s*3.044,1.081,(j-2.5)*3.568,.191,4.08,.194,0x5a3f2a)
  if(d.detalle)for(let j=0;j<26;j++){
   const z=(j-12.5)*.59
   d.viga(0,6.593,z*.429,s*3.933,3.02,z,.061,0x926e51)
  }
 }
 d.orientar()
}
function parque(d){
 redes(d)
 gradas(d)
 pabellon(d)
 d.orientar()
}
const x=-3320,z=-1567.7
export const buenaMas=[
 {id:'buena-raquetas',n:'Parque Distrital de Raquetas',dir:'Calle 100 y carrera 53 · Pabellón de raquetbol',
  x,z,a:atan2(-3325-x,z+1586.5),elevacion:-.165,radio:183,dibujar:parque,
  fuente:'https://pbs.twimg.com/media/DiaGE7lWAAMXNqB.jpg',
  ocultar:[[-3325,-1605.3],[-3344,-1594],[-3283.3,-1529.6]],solidos:sillas,alto:8},
 {id:'buena-tenis',n:'Cancha central de tenis',dir:'Parque de Raquetas · Buenavista',
  x:-3233.814,z:-1623.68,a:-PI+.02489,elevacion:-.077,
  fuente:'https://media.emisoraatlantico.com.co/2026/01/IMG_2532-960x570.jpeg'}
]
