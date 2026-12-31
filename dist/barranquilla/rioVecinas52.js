// Dos márgenes de la foto de la casa de los toldos y una planta contigua.
// Las dudas de correspondencia se describen en rioVecinas52.md.
import {destinoPlanta} from './plantasNorte.js'

const {atan2,hypot,sin,cos,PI}=Math
const foto='https://cl.theinformationspot.com/c/barranquilla/hotel/hotel-viva-barranquilla'
const cal=0xf7f3ec,hueso=0xe7dfd4,ocre=0xc8b39b,piedra=0xcabeb1,
 sombra=0x454747,agua=0x5b6c72,arcilla=0xad5239,plomo=0x807b72

function esquina(d){
 // En el extremo izquierdo se distingue la línea inclinada de terracota,
 // el canto claro y una retícula en rombos por encima de la reja.
 d.orientar(-2521,-1207.3,atan2(3.9,-10.2)+PI/2)
 d.tejado(0,6.231,0,11.878,1.059,11.241,arcilla,true)
 d.orientar(-2521,-1207.3,atan2(3.9,-10.2))
 const c=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
 c(-.053,6.199,5.812,11.389,.173,.359,hueso)
 for(const s of [-1,1]){
  c(s*5.499,6.188,-.008,.332,.193,11.942,cal)
  d.viga(0,7.264,5.941,s*5.577,6.231,5.941,.073,arcilla)
 }
 // Solo se reconstruye la porción de rombos del paño hacia la 52B.
 c(3.461,4.697,5.789,3.941,2.56,.106,0xb1a799)
 c(3.457,4.061,5.886,3.366,1.138,.046,0xa19a8f)
 c(3.483,3.273,5.939,4.257,.162,.442,cal)
 for(const x of [1.451,5.437])c(x,4.688,5.927,.135,2.974,.307,hueso)
 if(d.detalle)for(let i=0;i<=10;i++)for(const s of [-1,1]){
  const x=1.583+i*.372
  for(let j=0;j<6;j++){
   const u=x+s*.372
   if(u<1.576||u>5.338)continue
   const y=3.57+.379*j
   d.viga(x,y,5.961,u,y+.379,5.961,.012,plomo)
  }
 }
 for(const x of [-3.845,-.966]){
  c(x,4.624,5.79,2.411,1.698,.153,cal)
  c(x,4.624,5.897,2.237,1.553,.071,agua)
  c(x,4.645,5.949,.069,1.576,.046,cal)
 }
 for(let i=0;i<3;i++){
  const x=-3.641+3.622*i
  c(x,1.578,5.776,2.29,1.615,.169,piedra)
  c(x,1.578,5.882,2.091,1.456,.093,agua)
  d.verja(x,1.578,5.988,2.077,1.45,.052,0,hueso)
 }
 d.orientar()
}

function balcon(d){
 d.orientar(-2545.3,-1206.5,atan2(1.6,-8.6))
 const c=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
 // En el borde derecho se ven el antepecho blanco y dos paños de reja.
 c(-2.25,2.969,9.693,4.661,.223,1.483,hueso)
 c(-2.261,3.114,10.364,4.624,.134,.191,cal)
 c(-2.261,3.354,10.349,4.624,.354,.156,hueso)
 c(-2.261,4.077,10.353,4.699,.124,.206,cal)
 c(-2.26,4.184,10.348,4.779,.088,.272,cal)
 c(-2.273,3.802,10.371,4.539,.497,.042,0x8b867d)
 for(const x of [-4.481,-.051]){
  c(x,3.654,10.351,.113,1.133,.136,cal)
  c(x,3.634,9.809,.124,1.062,1.081,cal)
 }
 if(d.detalle){
  for(let i=0;i<11;i++){
   const x=-4.289+i*.404
   for(const s of [-1,1]){
    d.viga(x,4.021,10.428,x+s*.201,3.791,10.428,.044,cal)
    d.viga(x,3.55,10.428,x+s*.201,3.791,10.428,.044,cal)
   }
   d.viga(x,3.758,10.413,x,3.833,10.413,.048,cal)
  }
 }else c(-2.26,3.787,10.43,4.417,.469,.067,cal)
 // La arista de la medianera tiene ladrillo y revoque desgastado.
 d.caja(-4.349,4.634,9.414,.321,3.218,.493,0,piedra,'lajas')
 for(const [y,h] of [[1.647,1.811],[5.164,.937]]){
  c(-2.332,y,9.279,3.153,h+.128,.174,cal)
  c(-2.332,y,9.404,2.994,h,.127,sombra)
  c(-2.332,y,9.511,.092,h+.015,.097,hueso)
  d.verja(-2.332,y,9.526,2.981,h-.032,.074,0,plomo)
 }
 // Se limita la coronación curva al costado que asoma en la toma.
 c(-2.261,6.091,9.741,4.843,.169,1.486,cal)
 const y=t=>6.798-.44*t-.16*sin(t*PI*5)**2
 for(let k=0;k<32;k++){
  const a=k/32,b=(k+1)/32,h=y((a+b)*.5)
  c(-4.43,(6.112+h)*.5,10.448-(a+b)*2.628,.144,h-6.112,.17,hueso)
  d.viga(-4.43,y(a),10.448-a*5.256,-4.43,y(b),10.448-b*5.256,.061,cal)
 }
 for(const u of [1.214,3.245]){
  for(const j of [0,1]){
   c(u,1.68+j*3.12,9.262,1.638,1.761,.144,cal)
   c(u,1.68+j*3.12,9.378,1.444,1.587,.106,agua)
   c(u,1.68+j*3.12,9.459,.044,1.584,.056,cal)
   c(u,.839+j*3.12,9.458,1.676,.085,.247,hueso)
  }
 }
 for(let j=0;j<2;j++)c(2.244,2.748+j*3.12,9.512,4.353,.186,.657,cal)
 d.orientar()
}

function estrecha(d){
 d.orientar(-2555,-1206,atan2(1.3,-6.9))
 for(const u of [-1.753,1.757]){
  for(const y of [1.713,4.833]){
   d.caja(u,y+.934,6.986,2.351,.156,.579,0,ocre)
   d.caja(u,y-.876,6.902,2.129,.116,.278,0,cal)
   if(d.detalle)for(let j=0;j<4;j++)d.caja(u,y+.763-j*.112,7.014,1.859,.057,.151,0,hueso)
  }
 }
 d.orientar()
}

function crear(osm,id,n,dir,q,calle,mira,alta,dibujar,alcance,vista){
 const ficha=destinoPlanta({...q,h:6.24,filas:2},'riomar-'+id,n,dir+' · Altos de Riomar',
  vista?foto:'https://www.openstreetmap.org/way/'+osm,alcance,calle,mira,alta)
 const base=ficha.dibujar
 ficha.radio=94
 ficha.dibujar=d=>{base(d);dibujar(d)}
 if(vista){
  const [clave,nombre,x,z,a,b,h,campo]=vista
  ficha.perspectivas.push({vista:clave,nombre,origen:[q.x,q.z],ojo:[x,1.772,z],
   rumbo:atan2(a-x,z-b),inclinacion:-atan2(h-1.772,hypot(a-x,b-z)),campo})
 }
 return ficha
}

export const rioVecinas52=[
 crear(683751262,'52b-teja','Esquina de la cubierta roja','Calle 92 · cerca del 52-45',
  {x:-2521,z:-1207.3,p:[[-7.2,3.4],[2.9,7.3],[7.2,-3.4],[-3,-7.3]],ancho:11.532,t:0xede3d3,frentePropio:2},
  [-2503.049,-1202.772],[-2515.95,-1205.35],[-2505.622,25.375,-1197.106],esquina,
  'Canto rojo y rombos por contraste con la foto vecina. Cubierta completa y cara hacia la calle 92 estimadas.',
  ['rombos','Costado junto a la casa de los toldos',-2529.818,-1231.633,-2523.619,-1214.364,4.298,36]),
 crear(683751264,'52b-calado','Balcón del calado blanco','Carrera 52B · cerca del 92-37',
  {x:-2545.3,z:-1206.5,p:[[-2.6,-9.9],[-6.1,8.3],[2.5,9.9],[6,-8.3]],ancho:8.748,t:0xe7dacc,frentePropio:3},
  [-2538.197,-1233.094],[-2541.867,-1215.289],[-2537.95,25.375,-1233.061],balcon,
  'Esquina probable del balcón y del muro ondulado a la derecha de los toldos. Resto del alzado por verificar.',
  ['balcon','Antepecho junto a la casa de los toldos',-2530.548,-1231.92,-2540.466,-1216.184,3.962,33]),
 crear(683751265,'52b-estrecha','Casa estrecha de la 52B','Carrera 52B · cerca del 92-43',
  {x:-2555,z:-1206,p:[[-4.7,6],[2.2,7.3],[4.7,-6],[-2.2,-7.3]],ancho:7.021,t:0xe3dbcc},
  [-2553.684,-1235.209],[-2553.75,-1212.65],[-2547.519,25.375,-1234.367],estrecha,
  'Dos plantas cartográficas. Fachadas, huecos y antejardín pendientes de foto.')
]
