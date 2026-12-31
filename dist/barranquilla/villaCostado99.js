// Villa Santos. Plantas de © colaboradores de OpenStreetMap (ODbL).
// Lectura de las placas y referencias descartadas en norte/villaCostado99.md.
// Todos los alzados son provisionales. No se deducen plantas de la numeración interior.
import {cota} from './terreno.js'
const {sin,cos,atan2,PI}=Math
const cal=0xf0ede8,crema=0xe6d9c1,arena=0xd7c5ac,arenaClara=0xebdfd1,cemento=0xb5aea3,
 marco=0x625e58,vidrio=0x5a7079,madera=0x805c45,oscuro=0x474b4a
// OSM, centro, rumbo de la normal al frente, altura de inventario, tono,
// límites [izquierda,derecha,fondo,frente] de cada ala en coordenadas locales.
const plantas=[
 [674278677,-3542,-859.3,-.408787,8,arenaClara,[[-16.436,10.799,-11.752,11.8],[10.799,16.512,-8.313,-.196]]],
 [751630057,-3487.6,-857.1,-2.016774,6,crema,[[-4.827,4.827,-6.866,6.866]]],
 [751570673,-3548.7,-943,-.447818,6,arena,[[-5.968,6.026,2.078,6.08],[-.537,6.026,-1.983,2.078],
  [-1.839,6.026,-4.768,-1.983],[-1.839,2.32,-6.114,-4.768]]],
 [751570674,-3532.4,-938.7,-.455688,6,cal,[[-5.757,5.674,-12.447,12.492]]],
 [674278674,-3585,-871.6,-.398203,3.33,arenaClara,[[-6.182,6.171,-4.778,4.897]]],
 [674278676,-3579.8,-877.5,-.404341,3.33,arena,[[-8.365,8.324,-2.581,2.536]]],
 [674278672,-3566.2,-871.6,-.402089,3.33,crema,[[-3.377,3.404,-2.12,2.057]]],
 [751570666,-3614.5,-887.3,-.407855,6,crema,[[-7.958,7.968,-6.227,6.371]]],
 [674278670,-3608.3,-899.5,-.408502,6,cal,[[-7.245,7.109,-7.428,7.332]]],
 [751570669,-3625.5,-902.4,-.46111,3.33,arena,[[-2.991,2.992,-6.032,1.974],[-2.991,1,1.974,6.073]]]
]
const mundo=([,x,z,a],u,v)=>[x+cos(a)*u+sin(a)*v,z-sin(a)*u+cos(a)*v]
function casa(d,p){
 const [id,x,z,A,H,tono,alas]=p
 const base=cota(x,z)
 let giro=0
 function orientar(lado=0){
  giro=lado
  d.orientar(x,z,A+lado*PI/2)
 }
 const suelo=(u,v)=>cota(...mundo([id,x,z,A+giro*PI/2],u,v))-base
 const b=(u,y,v,w,h,f,t)=>d.caja(u,y,v,w,h,f,0,t)
 orientar()
 for(const [l,r,g,f] of alas){
  const u=(l+r)*.5,v=(g+f)*.5,w=r-l,k=f-g
  const y=Math.min(-1.22,suelo(l,g)-.18,suelo(l,f)-.18,suelo(r,g)-.18,suelo(r,f)-.18)
  b(u,(y+H-.187)/2,v,w,H-y-.187,k,tono)
  b(u,H-.141,v,w,.092,k,cemento)
  b(u,H-.0475,v,w-.023,.095,k-.021,0xc7c0b5)
 }
 function vano(u,y,v,w,h=1.278){
  b(u,y,v+.029,w,h,.08,marco)
  b(u,y,v+.082,w-.094,h-.098,.041,vidrio)
  d.perfiles(u,y,v+.133,w-.082,h-.063,.071,w>2.381?5:3,false,cal)
  if(d.detalle)b(u,y-h*.5-.032,v+.077,w+.119,.073,.188,cemento)
 }
 function paso(u,v,w){
  const y=suelo(u,v+.31)
  b(u,y+1.13,v+.039,w+.168,2.298,.12,marco)
  b(u,y+1.104,v+.117,w,2.21,.076,madera)
  b(u,y+2.34,v+.158,w+.387,.122,.38,cal)
  b(u,y-.06,v+.238,w+.216,.271,.509,cemento)
  if(d.detalle){
   b(u,y+2.023,v+.176,w-.097,.224,.049,oscuro)
   b(u+.366*w,y+1.089,v+.191,.051,.365,.079,cal)
  }
 }
 function pares(u,v,w){
  vano(u,suelo(u,v)+1.483,v,w)
  vano(u,H-1.498,v,w+.128,1.414)
 }
 const [l,r,g,f]=alas[0]
 if(id===674278677){
  // Esquina irregular. El saliente da a la 99 junto al punto del directorio.
  for(const u of [-13.644,-9.062,-4.275,.238,4.264,8.363]){
   vano(u,1.591+suelo(u,f),f,2.373)
   vano(u,4.279,f,2.038)
   vano(u,6.59,f,2.388,1.14)
  }
  b(-2.752,5.5,f+.051,26.66,.14,.194,cal)
  orientar(1)
  paso(3.51,16.512,1.614)
  for(const u of [1.242,6.551])vano(u,suelo(u,16.512)+1.427,16.512,1.33)
  for(const u of [1.772,4.391,6.863])for(const h of [4.704,6.716])vano(u,h,16.512,1.729,1.143)
  b(4.206,3.914,16.629,7.846,.19,.306,arena)
  for(const u of [-9.502,-5.552,-1.833,10.108])pares(u,r,2.286)
  orientar(-1)
  for(const u of [-9.142,-4.768,.311,5.598,9.31])pares(u,-l,2.06)
 }else if(id===751630057){
  paso(2.445,f,1.363)
  pares(-2.498,f,2.467)
  vano(1.702,4.563,f,2.992)
  b(-.041,2.91,f+.091,9.304,.155,.25,cal)
  orientar(1)
  for(const u of [-4.491,.056,4.512])pares(u,r,2.179)
 }else if(id===751570673){
  paso(-3.722,f,1.391)
  for(const u of [-.887,3.35])pares(u,f,2.238)
  vano(-3.789,4.457,f,1.567)
  b(-3.478,2.722,f+.167,4.528,.168,.368,cal)
  orientar(-1)
  vano(.025,4.526,.537,1.86)
  vano(3.354,4.41,1.839,1.65)
  orientar(1)
  for(const u of [-3.573,.08,3.348])pares(u,r,1.511)
 }else if(id===751570674){
  paso(-2.087,f,1.551)
  pares(2.411,f,2.462)
  vano(-2.323,4.521,f,2.641)
  b(2.43,3.048,f+.087,4.913,.183,.235,arena)
  for(const s of [-1,1]){
   orientar(s)
   for(const u of [-9.451,-4.871,.206,4.997,9.662])pares(u,s===1?r:-l,s===1?2.285:1.79)
  }
 }else if(id===751570666||id===674278670){
  // Los dos contornos se tocan. El volumen trasero abre a un costado.
  if(id===751570666){
   paso(-1.243,f,1.24)
   for(const u of [-5.666,2.156,5.599])pares(u,f,2.202)
   vano(-1.363,4.417,f,1.807)
   b(-2.026,2.902,f+.127,11.108,.179,.327,cal)
  }else{
   orientar(2)
   for(const u of [-4.635,.494,4.381])pares(u,-g,2.076)
  }
  for(const s of [-1,1]){
   orientar(s)
   const v=s===1?r:-l
   if(id===674278670&&s===-1)paso(-.626,v,1.198)
   for(const u of [-4.051,4.185])pares(u,v,1.856)
  }
 }else if(id===674278674){
  paso(-.845,f,1.161)
  for(const u of [-3.803,1.561,4.308])vano(u,1.551+suelo(u,f),f,1.882)
  b(-2.348,2.735,f+.091,7.225,.122,.231,cal)
  orientar(1)
  for(const u of [-2.391,2.121])vano(u,1.886,r,1.688)
 }else if(id===674278676){
  orientar(2)
  for(const u of [-5.968,-2.747,.822,5.14])vano(u,1.622+suelo(u,-g),-g,1.768,1.031)
  orientar(1)
  vano(0,2.219,r,2.277,.932)
 }else if(id===674278672){
  paso(-1.714,f,1.071)
  vano(1.291,1.684,f,2.085)
  orientar(2)
  vano(-.735,1.497,-g,2.683,1.004)
 }else{
  paso(-1.022,6.073,1.061)
  vano(1.984,1.697,f,1.123)
  orientar(-1)
  for(const u of [-3.952,.089,3.97])vano(u,1.452,-l,1.475)
  orientar(1)
  for(const u of [.013,3.933])vano(u,1.821,r,1.521)
 }
}

function visita(id,n,dir,ini,numeros,tomas,alcance,fuente){
 const p=plantas[numeros[0]],grupo=numeros.map(i=>plantas[i])
 const [u,v,s,t,elevacion]=ini,[x,z]=mundo(p,u,v),[X,Z]=mundo(p,s,t)
 return {
  id:'villa-'+id,n,dir:dir+' · Villa Santos',x,z,a:atan2(X-x,z-Z),elevacion,radio:117,
  ocultar:grupo.map(t=>t.slice(1,3)),alcance:alcance+' Alzados y alturas provisionales.',
  fuente:fuente||'https://www.openstreetmap.org/way/'+p[0],
  perspectivas:tomas.map(([vista,nombre,u,v,h,s,t,y,campo])=>{
   const [a,b]=mundo(p,u,v),[x,z]=mundo(p,s,t)
   return {vista,nombre,origen:p.slice(1,3),ojo:[a,h,b],rumbo:atan2(x-a,b-z),
    inclinacion:atan2(h-y,Math.hypot(x-a,z-b)),campo}
  }),
  dibujar(d){for(const h of grupo)casa(d,h);d.orientar()}
 }
}
export const villaCostado99=[
 visita('palacio-versalles','Palacio de Versalles','Calle 99 #47-05',
  [21.57,-2.833,16.51,-3.442,-.123],[0],[
   ['esquina','Saliente hacia la calle 99',20.283,14.202,8.078,8.212,-2.922,3.844,65],
   ['costado','El costado de la 47',-17.361,17.219,13.214,-3.686,7.509,3.311,70]
  ],'Atribución probable por la dirección publicada y el punto de la esquina.',
  'https://es.scribd.com/document/786534522/Puntos-limpios-colombia-25-Enero-2024'),
 visita('retiro-99-47','Casa retirada de la calle 99','Calle 99 entre carreras 47 y 48',
  [1.939,18.887,1.778,6.864,-.123],[1],[
   ['lindero','Espacio junto a Loorissa',6.045,14.241,8.05,-2.171,3.431,1.946,64]
  ],'Planta diferenciada. Falta confirmar si comparte acceso con Loorissa.'),
 visita('dos-casas-99','Casas frente a Atenas','Carrera 48 entre calles 99 y 100',
  [1.331,13.836,1.472,6.075,-.15],[2,3],[
   ['recorte','Tres entrantes en la parte de atrás',-9.342,-6.195,13.528,.219,.568,1.808,67],
   ['vecina','La casa de 25 m de fondo',11.11,13.847,4.756,16.576,7.523,2.72,73]
  ],'La placa 99-52 orienta el primer frente. Dos huellas independientes.'),
 visita('cuerpos-47-99','Tres cuerpos bajos','Carrera 47 entre calles 99 y 100',
  [-1.186,7.474,-.862,4.897,-.097],[4,5,6],[
   ['fondo','El ala larga y la pieza aislada',17.408,3.534,15.389,6.209,-5.946,.884,69],
   ['paso','Entre los dos volúmenes bajos',12.709,4.231,3.245,16.98,-5.224,1.983,60]
  ],'Tres plantas de la cartografía. Permanencia y uso pendientes de verificación.'),
 visita('doble-47-99','Dos cuerpos contiguos y una planta en L','Carrera 47 hacia la calle 100',
  [-1.813,8.376,-1.196,6.369,-.109],[7,8,9],[
   ['posterior','El volumen posterior y su lateral',11.368,-6.777,12.735,.021,-11.268,3.01,68],
   ['recodo','La planta en L y el paso',-11.982,3.425,5.623,-16.5,-7.554,.702,61]
  ],'Contornos diferenciados. Sin asignar la parcela anunciada en la 47.')
]
