// Costado de la 49C y reverso de la calle 100. Contornos de ©
// colaboradores de OpenStreetMap. Fuentes y límites en villaAzoteas100.md.
import {destinoPlanta} from './plantasNorte.js'
import {cota} from './terreno.js'
const {atan2,hypot,cos,sin,PI}=Math
const blanco=0xf5f3ec,nieve=0xe8e7df,humo=0x39414a,metal=0xa5a7a0
const pizarra=0x887f71,cemento=0xb6ad9d
const foto='https://imnobi.com/propiedades/venta/apartamento/barranquilla/apartamento-3-habitaciones-villa-santos-barranquilla-6d8e4118'

// Las juntas ocupan una sola instancia por paño en detalle próximo.
export function lamina(d,x,y,z,w,f,t=pizarra){
 d.caja(x,y,z,w,.103,f,0,t)
 if(!d.detalle)return
 d.planta('villa-azotea-'+w+'-'+f+'-'+t, x,y,z,0,1,b=>{
  const n=Math.ceil(w/.553)
  for(let j=0;j<n;j++)b(((j+.5)/n-.5)*w,.062,0,.065,.042,f,t+0x0b0b0a)
 })
}

export function toma100(o,y,nombre,encuadre){
 const origen=[-3619.9,-1016.9],ojo=[-3629.49,34.819,-1029.592]
 const x=o[0]-ojo[0],z=ojo[2]-o[1]
 const h=cota(...origen)+ojo[1]-cota(...o)-y
 return {vista:'azoteas',nombre,origen,ojo,rumbo:atan2(x,z),
  inclinacion:atan2(h,hypot(x,z)),campo:30,encuadre}
}

const blancos={
 x:-3655.15,z:-1093.55,a:1.0886,h:6.202,t:blanco,filas:2,ancho:19.29,
 p:[[3.55,12.15],[7.45,4.75],[5.15,3.65],[7.65,-1.15],[-1.75,-6.05],[-1.35,-6.65],[-6.85,-9.55],[-13.55,3.25]]
}
const paños={
 x:-3649.15,z:-1122.95,a:1.145,h:6.176,t:nieve,filas:2,ancho:17.8,
 p:[[.25,-8.15],[-.75,-5.85],[-1.65,-6.25],[-4.65,.35],[-3.75,.65],[-7.15,8.05],[5.25,13.65],[12.65,-2.65]]
}
const extremo={
 x:-3638.5,z:-1138.65,a:1.181,h:6.135,t:0xece9df,filas:2,ancho:17.13,
 p:[[2.9,9.65],[4.3,6.35],[5.4,6.75],[7.5,1.35],[6.4,.85],[9.3,-6.15],[-2.3,-10.75],[-3.3,-8.25],[-4.7,-8.85],[-9,1.85],[-7.6,2.35],[-8.7,5.05]]
}
function punto(q,x,z){
 return [q.x+cos(q.a)*x+sin(q.a)*z,q.z-sin(q.a)*x+cos(q.a)*z]
}
function cara(d,q,giro=0){
 d.orientar(q.x,q.z,q.a+giro)
 const b=(x,y,z,w,h,f,c=blanco)=>d.caja(x,y,z,w,h,f,0,c)
 function vano(x,y,z,w,h,t=humo){
  b(x,y,z,w+.178,h+.193,.096,nieve)
  b(x,y,z+.076,w,h,.095,t)
  if(!d.detalle)return
  b(x,y,z+.134,.061,h,.052,metal)
  b(x,y-h*.5,z+.117,w+.281,.087,.233,blanco)
 }
 return {b,vano}
}

// La fotografía deja ver la lámina azul, el castillete y las franjas
// oscuras del costado. El primer piso queda detrás de la casa de teja.
function azotea(d){
 const {b}=cara(d,blancos)
 b(-2.187,6.167,-2.044,13.986,.195,17.036)
 b(-5.086,6.166,7.553,8.445,.194,2.624)
 b(-2.184,6.205,-2.022,13.683,.116,16.514,0xddd9c8)
 b(-1.786,6.661,-10.438,14.916,.822,.194)
 b(4.621,6.687,-2.072,.208,.896,16.821)
 b(4.612,6.308,5.193,.571,.289,2.634)
 b(1.986,6.581,6.312,5.451,.767,.217)
 b(-.652,6.609,7.506,.208,.739,2.717)
 b(-9.084,6.376,-8.919,.214,.671,3.119)
 b(-9.081,6.472,-3.723,.174,.426,2.722)
 b(.538,7.478,-.795,3.549,2.547,3.696,nieve)
 b(.538,8.877,-.808,3.874,.257,3.955)
 d.tronco(.612,9.351,-1.138,.951,.901,.845,0x353939)
 d.tronco(.612,9.822,-1.138,.74,.665,.132,0x292f32)
 b(.179,7.542,1.071,.084,2.302,.058,0xbabcb9)
 b(-1.226,7.495,-1.412,.136,2.161,1.129,0x747977)
 b(1.701,7.427,1.036,.167,2.274,.218)
 b(-3.819,6.635,-9.426,3.072,.963,.231)
 b(-1.413,6.721,-9.416,1.842,1.131,.273)
 if(d.detalle){
  b(.541,8.931,-.805,3.319,.191,3.517,0xe3dfd5)
  for(let k=1;k<=6;k++)b(4.572,6.727,6.127-2.319*k,.347,.925,.217)
  for(let i=0;i<5;i++)b(-4.149+i*1.608,6.272,-.78,.027,.037,14.81,0xb8b4a6)
 }
 // Plano de color azul sobre el tramo hacia la medianera.
 lamina(d,-5.078,6.428,6.633,8.203,4.371,0x4977b2)
 b(-5.083,6.438,8.836,8.286,.141,.113,metal)
 for(const x of [-2.604,.781,4.056])b(x,6.618,-10.301,.218,1.061,.496)
 b(-3.718,6.497,8.803,.147,.309,.284)
 const patio=cara(d,blancos,PI)
 for(const u of [-2.305,2.213,6.689])for(const y of [1.78,4.711])patio.vano(u,y,10.512,1.679,1.271)
 const {vano}=cara(d,blancos,-PI*.5)
 b(-.855,5.978,9.151,19.387,.278,.311,nieve)
 for(const [u,w] of [[-5.344,2.257],[-.876,2.489],[3.618,2.684]]){
  vano(u,4.469,9.172,w,1.822)
  if(d.detalle)b(u,5.543,9.339,w+.479,.104,.641,blanco)
 }
}

function bandas(d){
 const {b}=cara(d,paños)
 b(-1.352,6.214,3.678,18.101,.193,13.757)
 b(-1.243,6.754,10.368,17.943,1.104,.223)
 b(-1.322,6.716,-3.153,17.847,1.021,.256,nieve)
 for(const u of [-10.245,7.572])b(u,6.697,3.641,.226,1.007,13.628)
 lamina(d,-7.773,6.482,3.573,4.572,12.879,cemento)
 lamina(d,-2.629,6.497,3.628,5.132,13.064,0x988f81)
 lamina(d,3.374,6.475,3.622,6.202,12.996,0x958978)
 for(const u of [-5.232,.117])b(u,6.831,3.641,.287,.963,13.483)
 // La fachada del patio queda oculta por las cubiertas bajas.
 const patio=cara(d,paños)
 for(const u of [-6.893,-1.351,4.543])for(const y of [1.716,4.61])patio.vano(u,y,10.439,2.253,1.426)
 const {vano}=cara(d,paños,-PI*.5)
 b(3.662,5.192,10.312,13.557,1.677,.238,blanco)
 b(3.635,3.969,10.342,13.555,.516,.13,humo)
 for(const u of [-2.806,1.647,6.061,10.062])b(u,3.947,10.457,.258,.618,.197,blanco)
 for(const u of [1.416,6.258])vano(u,1.842,10.295,2.027,1.26)
 b(1.212,3.676,10.712,5.485,.214,.853,nieve)
 b(3.669,6.754,10.311,13.792,1.132,.289,blanco)
}

function remate(d){
 const {b}=cara(d,extremo)
 b(.592,6.179,.09,17.333,.158,12.667)
 b(-7.918,6.417,.117,.261,.607,12.578)
 b(9.169,6.425,.104,.254,.641,12.493)
 lamina(d,.706,6.283,3.847,16.723,4.234,0x928f89)
 d.tejado(.552,6.242,-1.687,17.141,1.376,6.781,0x988f80,true)
 b(.594,6.209,-5.681,17.215,.198,1.492,nieve)
 b(.612,6.366,-4.934,17.226,.271,.207,0x727674)
 b(.598,6.368,1.548,17.223,.267,.223,nieve)
 if(d.detalle)for(const k of [-1,1])d.viga(-8.081,7.662,-1.687,-8.081,6.261,-1.687+k*3.411,.109,blanco)
 b(.677,6.432,-6.131,17.159,.497,.222)
 b(.606,6.417,6.192,17.161,.514,.201)
 b(-1.258,6.216,6.825,5.829,.248,1.487,nieve)
 const patio=cara(d,extremo)
 for(const y of [1.742,4.628]){
  patio.vano(-6.113,y,6.392,1.274,1.165)
  patio.vano(-1.238,y,7.531,2.461,1.514)
  patio.vano(5.167,y,6.279,1.747,1.196)
 }
 const {vano}=cara(d,extremo,-PI*.5)
 for(const y of [1.692,4.628]){
  for(const u of [-3.584,.276,4.367])vano(u,y,7.986,1.39,1.307)
 }
}

// Accesos orientativos. La calle 101 se ve desde arriba detrás de las
// cubiertas. Las placas distritales solo sitúan un tramo de antejardín.
function entrada(d,q){
 const lado=q===blancos
 const giro=lado?-PI*.5:PI
 const {b,vano}=cara(d,q,giro)
 const [x,v,anchos]=lado?[-6.057,9.164,[[-2.049,9.152,1.996],[2.981,9.154,2.118],[6.566,9.158,1.512]]]:
  q===paños?[5.986,3.201,[[-5.729,3.182,1.66],[-3.121,4.09,2.516],[.933,4.093,1.983],[8.913,3.172,1.206]]]:
  [-1.48,7.672,[[-7.874,6.219,1.452],[-4.352,7.702,1.926],[2.324,7.663,2.464],[6.598,6.167,1.224]]]
 const y=cota(...punto(q,lado?-v:-x,lado?x:-v))-cota(q.x,q.z)
 b(x,y+1.184,v+.066,1.682,2.548,.213,nieve)
 b(x,y+1.191,v+.139,1.513,2.435,.179,lado?0x665044:q===paños?0x64635c:0x815c43)
 b(x,y+2.597,v+.423,2.153,.169,1.194)
 b(x,y+.044,v+.513,1.925,.168,1.077,nieve)
 b(x+.471,y+1.217,v+.252,.072,.518,.087,metal)
 if(d.detalle){
  if(q===paños)b(x-.337,y+1.305,v+.249,.357,1.828,.087,0x364745)
  else for(let i=0;i<6;i++)b(x,y+.282+.356*i,v+.236,1.259,.029,.051,0x927c64)
  for(const s of [-1,1])b(x+.802*s,y+1.181,v+.216,.081,2.499,.074,metal)
 }
 vano(x,4.559,v+.033,1.696,1.479)
 for(const [a,z,w] of anchos){
  vano(a,y+1.691,z+.043,w,1.351)
  if(!lado)vano(a,4.561,z+.045,w+.161,q===paños?1.464:1.241)
  if(d.detalle){
   b(a,y+.312,z+.069,w+.237,.107,.273,cemento)
   if(q===extremo)b(a,5.375,z+.128,w+.326,.082,.488,blanco)
  }
 }
 d.adoquin(x,v+3.497,1.821,5.956,cemento)
 d.orientar()
}

// En la brecha entre 520 y 032 se distingue un portón de chapas
// grises mirando a la 101. No se infiere el uso del espacio interior.
const linea=u=>-12.445+.03*u
const cierre=[[-22.6,-.119],[-10.8,-.119],[-10.8,.119],[-22.6,.119]]
 .flatMap(([u,v])=>punto(paños,u,linea(u)+v))
function porton(d){
 d.orientar(paños.x,paños.z,paños.a)
 const base=cota(paños.x,paños.z)
 for(let i=0;i<8;i++){
  const u=-22.6+(i+.5)*1.475,v=linea(u),y=cota(...punto(paños,u,v))-base
  d.caja(u,y+.945,v,1.476,2.442,.123,-.03,i%3===1?0x767777:0x807d7e)
  d.caja(u-.737,y+.962,v-.022,.132,2.579,.189,0,0x46484a)
  if(!d.detalle)continue
  d.caja(u,y+2.191,v,1.482,.082,.17,-.03,0x4e4c4c)
  for(const s of [-1,1])d.caja(u+.269*s,y+.97,v+.008*s,.076,2.321,.152,0,0x656765)
 }
 d.orientar()
}
function casa(q,id,n,dir,nota,calle,objetivo,planta,altura,dibujo){
 const base=destinoPlanta({...q,medianeras:q.p.map((_,i)=>i)},
  'villa-'+id,n,dir,foto,nota,punto(q,...calle),punto(q,...objetivo),planta)
 base.alturaJuego=altura
 base.edificio.h=altura
 if(q!==extremo)base.perspectivas.push(toma100([q.x,q.z],6.25,'Desde la terraza de la 100',.348))
 if(q===paños){
  base.solidos=[cierre]
  base.altosSolidos=[2.24]
  base.alto=2.24
  const [u,v]=punto(q,-17.824,-18.014),[x,z]=punto(q,-8.584,-3.181)
  const h=cota(q.x,q.z)+3.769-cota(u,v)
  base.perspectivas.push({vista:'solar',nombre:'Desde la calle 101',origen:[q.x,q.z],
   ojo:[u,3.769,v],rumbo:atan2(x-u,v-z),inclinacion:atan2(h-3.047,hypot(x-u,v-z)),campo:52,encuadre:.731})
 }
 return {...base,dibujar(d){
  base.dibujar(d)
  dibujo(d)
  entrada(d,q)
  if(q===paños)porton(d)
 }}
}

export const villaAzoteas100=[
 casa(blancos,'49c-100-castillete','Azotea de la lámina azul','Carrera 49C #100-32 · probable',
  'Dos niveles. Azotea blanca, caseta, petos y lámina azul desde la 100. Huecos, uso del remate y acceso estimados.',
  [-20.563,-6.756],[-9.169,-6.057],[-3681.718,21.791,-1089.112],9.888,azotea),
 casa(paños,'101-panos','Cubierta entre muretes','Calle 101 entre carreras 49C y 49D',
  'Dos pisos. Paños grises, petos blancos y franja oscura del lateral desde la 100. Fachada y puerta sin confirmar.',
  [-6.811,-17.332],[-5.986,-3.201],[-3673.113,23.911,-1125.376],7.32,bandas),
 casa(extremo,'101-remate','Retiro en la calle 101','Calle 101 #49C-62 · probable',
  'Dos plantas y cuerpo saliente. Posible cubierta a dos aguas vista parcialmente. Frente, vanos y placas sin foto directa.',
  [1.813,-19.279],[1.48,-7.672],[-3659.879,24.114,-1152.214],7.618,remate)
]
