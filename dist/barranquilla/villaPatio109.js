// Casa de la 109. Planta 707107788 de © colaboradores de OpenStreetMap.
// Galería, atribución probable y límites en norte/villaPatio109.md.
import {cota} from './terreno.js'
const [X,Z,A]=[-4193.3,-1456.7,-1.999953]
const {sin,cos,atan2,PI}=Math
const cal=0xf4f3ed,marfil=0xe9e8e2,cemento=0xbab7b0,oscuro=0x34393b,
 acero=0xb5bfbd,plata=0xe5e8e5,negro=0x202327,cobre=0x84614a,
 roble=0xb69c7d,haya=0xd2cabc,vidrio=0x849d9f,piso=.163
const mundo=(u,v)=>[X+u*cos(A)+v*sin(A),Z-u*sin(A)+v*cos(A)]
const mirar=(u,h,v,a,t,f)=>({ojo:[mundo(u,v)[0],h,mundo(u,v)[1]],
 origen:[X,Z],rumbo:atan2(sin(a-A),cos(a-A)),inclinacion:t,campo:f})

function cocina(d,b){
 // Origen local en la esquina junto al carril de la puerta corredera.
 const m=(x,y,z,...s)=>b(x-3.799,y+piso,z-7.243,...s)
 const tubo=(x,y,z,u,v,s,r,t)=>d.viga(x-3.799,y+piso,z-7.243,u-3.799,v+piso,s-7.243,r,t)
 m(1.731,1.301,-.071,3.609,2.636,.142,cal)
 m(3.517,1.301,2.992,.132,2.646,6.072,cal)
 m(1.723,2.621,2.948,3.451,.084,5.895,marfil)
 // El ventanal queda a la izquierda del fregadero. Al otro lado está el patio.
 m(-.057,1.304,.116,.118,2.65,.246,cal)
 m(-.057,2.369,2.321,.131,.443,4.194,cal)
 m(-.057,1.303,5.152,.134,2.642,1.537,cal)
 d.cristalClaro(-3.844,piso+1.068,-4.924,.03,2.121,4.134,0xb7cccc)
 for(const z of [.268,1.132,2.523,4.372])m(-.036,1.076,z,.078,2.149,.042,acero)
 for(const y of [.029,2.132])m(-.034,y,2.316,.081,.043,4.183,acero)
 m(.012,1.021,2.513,.024,.173,.029,oscuro)
 // Nicho alto, tapa negra continua y muebles a dos tonos.
 m(.605,2.089,.238,1.213,.394,.481,haya)
 m(.599,1.872,.246,1.224,.051,.529,acero)
 m(1.415,1.192,.313,.412,2.198,.627,haya)
 m(2.245,.478,.292,1.244,.819,.566,haya)
 m(3.166,.477,2.119,.548,.831,4.238,haya)
 m(2.543,.905,.322,1.824,.051,.654,negro)
 m(3.157,.905,2.456,.637,.053,3.606,negro)
 m(2.55,1.227,.058,1.821,.594,.108,negro)
 m(3.395,1.223,2.168,.113,.592,4.324,negro)
 m(2.108,1.857,.167,.922,.752,.343,haya)
 m(2.131,1.661,.356,.741,.167,.023,vidrio)
 m(2.784,1.884,.221,.386,.804,.431,0x817264)
 m(2.775,1.895,.444,.276,.52,.037,vidrio)
 m(3.253,1.912,.875,.386,.857,1.242,haya)
 m(3.237,1.918,3.44,.419,.855,1.672,haya)
 m(3.121,1.859,2.084,.564,.743,1.03,oscuro)
 m(3.078,1.484,2.092,.683,.066,1.139,acero)
 m(2.839,1.886,2.09,.022,.724,.985,negro)
 for(const z of [.617,1.106,2.679,3.414,4.127]){
  m(2.897,.471,z,.023,.806,.009,cemento)
  m(3.053,1.919,z,.037,.823,.011,cemento)
 }
 for(const x of [.013,.614,1.198])m(x,2.069,.244,.007,.349,.487,cemento)
 for(const z of [.635,3.387])m(3.037,1.615,z,.041,.025,.338,acero)
 for(let i=0;i<3;i++){
  m(1.783,.217+i*.251,.584,.353,.231,.039,0x736358)
  m(1.788,.259+i*.251,.615,.206,.021,.027,acero)
  m(2.866,.213+i*.25,2.054,.034,.224,.841,0x67584b)
  m(2.831,.27+i*.25,2.054,.047,.019,.483,acero)
 }
 for(const x of [2.203,2.649])m(x,.711,.598,.022,.233,.031,acero)
 for(const z of [.768,1.431,2.834,3.224,4.127])m(2.881,.713,z,.047,.222,.024,acero)
 // Lavaplatos, cuello del grifo y cuatro fogones.
 m(2.407,.942,.342,.624,.024,.387,acero)
 m(2.416,.956,.343,.512,.009,.328,0x606969)
 const curva=[[.15,.952],[.14,1.149],[.168,1.215],[.232,1.242],[.294,1.218],[.311,1.155]]
 for(let i=1;i<curva.length;i++){
  const [z,y]=curva[i-1],[s,v]=curva[i]
  tubo(2.404,y,z,2.404,v,s,.017,acero)
 }
 m(3.174,.942,2.044,.502,.026,.817,oscuro)
 for(const x of [3.036,3.303])for(const z of [1.828,2.239]){
  m(x,.97,z,.195,.022,.024,negro)
  m(x,.97,z,.022,.021,.213,negro)
 }
 for(const z of [1.501,3.878]){
  m(1.787,2.572,z,.136,.016,.136,acero)
  m(1.788,2.562,z,.103,.014,.103,cal)
 }
}


function patio(d,b){
 // Baldosas de barro con pequeñas variaciones de tono y junta transversal.
 const alto=piso-.044
 b(-5.373,1.234,.744,3.284,2.263,.126,cal)
 b(-6.954,1.223,-5.198,.141,2.281,12.032,cal)
 b(.023,1.218,-11.239,14.047,2.267,.119,marfil)
 b(6.948,1.223,-9.232,.131,2.239,3.89,marfil)
 b(-5.374,.086,-4.133,3.013,.054,9.619,0xbba894)
 b(-6.896,1.423,-4.151,.071,1.851,9.389,cal)
 if(!d.detalle)return
 const tonos=[0xb58160,0xb27758,0xc28c6a,0xaa745d,0xbe9075]
 for(let j=0;j<25;j++)for(let i=0;i<8;i++){
  b(-4.059-i*.376,alto-.007,.49-j*.377,.369,.027,.369,tonos[(i*3+j*7+i*j)%5])
 }
 b(-5.36,alto+.012,-3.481,3.009,.012,.093,0x8d6552)
 for(let i=0;i<17;i++)b(-3.953-.174*i,alto+.021,-3.48,.158,.012,.078,0xc29375)
 b(-6.838,.176,-4.143,.065,.111,9.585,0x926951)
 b(-5.386,.18,.659,2.961,.117,.066,0x926951)
 b(-5.025,alto+.011,-3.623,.266,.018,.262,acero)
 for(let i=0;i<5;i++)b(-5.125+i*.051,alto+.029,-3.623,.019,.019,.213,oscuro)
 // Borde superior del muro y alambre visto en la foto del patio.
 for(let i=0;i<16;i++){
  for(let j=0;j<6;j++){
   const a=j*PI/3
   const p=(u,v)=>[-6.937+.172*cos(v),2.514+.159*sin(v),.511-(i+u)*.527]
   d.viga(...p(j/6,a),...p((j+1)/6,a+PI/3),.0061,0x756e62)
  }
 }
}

function casa(d){
 d.orientar(X,Z,A)
 const b=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t,
  t===haya||t===roble||t===cobre||t===0x736358||t===0x67584b||t===0x817264?'chapa':undefined)
 const vano=(x,y,z,w,h)=>{
  b(x,y,z,w,h,.094,oscuro)
  b(x,y,z+.057,w-.115,h-.121,.044,vidrio)
  d.perfiles(x,y,z+.103,w-.113,h-.12,.061,3,false,plata)
 }
 // El zócalo ocupa la planta del mapa. La altura de los muros del patio
 // y la porción del piso alto se infieren de las vistas del anuncio.
 b(.016,piso-.703,.04,14.082,1.279,22.64,cal)
 b(.014,piso-.036,5.898,13.971,.072,10.283,marfil)
 b(1.561,piso-.036,-3.309,10.878,.072,8.118,marfil)
 b(.042,4.462,5.898,13.972,3.371,10.284,cal)
 b(1.561,4.461,-3.311,10.878,3.374,8.122,cal)
 b(.06,3.123,11.039,14.008,.192,.343,plata)
 b(.058,6.141,5.918,14.146,.164,10.348,cal)
 b(1.563,6.142,-3.334,10.949,.164,8.213,cal)
 // Salón parcial en altura y balcón orientado hacia la calle 109.
 b(.575,7.674,6.517,6.622,3.033,6.131,marfil)
 b(.58,9.246,6.583,6.838,.228,6.446,cal)
 vano(.512,7.553,9.607,4.799,2.317)
 b(.594,6.218,10.282,6.738,.174,1.59,plata)
 b(.561,6.537,10.987,6.652,.518,.176,cal)
 b(.561,7.222,10.992,6.632,.064,.079,oscuro)
 for(let i=0;i<6;i++)b(-2.691+i*1.301,6.921,10.98,.057,.627,.063,oscuro)
 for(const x of [-2.698,3.844]){
  b(x,6.543,10.229,.177,.521,1.456,cal)
  b(x,7.222,10.235,.072,.062,1.485,oscuro)
 }
 for(const x of [-5.349,-1.976,1.558,5.086])vano(x,4.654,11.053,2.436,1.508)
 // Ventana doble de la sala con persiana y puerta contigua. El garaje es estimado.
 b(-4.185,1.446,5.852,5.557,2.829,10.179,marfil)
 b(-4.157,1.423,10.992,4.776,2.623,.122,cemento)
 d.perfiles(-4.157,1.416,11.082,4.738,2.559,.058,8,true,cal)
 b(4.711,1.476,1.905,4.654,2.879,18.52,marfil)
 b(1.023,1.355,-4.402,2.75,2.854,5.814,marfil)
 b(.49,2.578,10.992,3.911,.478,.183,cal)
 b(1.599,1.238,10.995,1.364,2.187,.235,0x735746)
 b(1.591,1.252,11.135,1.206,2.096,.106,roble)
 b(1.105,1.256,11.209,.051,.417,.083,acero)
 b(-.232,.354,10.988,2.293,.665,.191,cal)
 b(-.204,1.514,10.988,2.207,1.747,.141,0xaeccd4)
 d.cristalClaro(-.204,1.512,10.992,2.112,1.582,.167,0x9bb8b8)
 d.perfiles(-.203,1.51,11.094,2.134,1.599,.052,3,false,acero)
 b(.865,1.434,10.981,.178,2.658,.234,cal)
 b(2.324,1.44,10.969,.176,2.671,.251,cal)
 b(-1.34,1.46,10.966,.191,2.676,.24,cal)
 const umbral=cota(...mundo(1.599,11.5))-cota(X,Z)
 for(let i=0;i<2;i++)b(1.612,umbral+.044,11.575-i*.209,1.517,(piso-umbral)*(.56+i*.671),.229,cemento)
 patio(d,b)
 if(!d.detalle){
  b(-1.98,1.44,-3.24,3.617,2.824,8.014,marfil)
  d.orientar()
  return
 }
 cocina(d,b)
 for(let i=0;i<7;i++)b(-3.252+i*.471,piso+.003,-4.031,.007,.005,6.408,cemento)
 for(let i=0;i<11;i++)b(-2.077,piso+.003,-7.159+i*.607,3.421,.005,.008,cemento)
 // Entrada vista desde dentro.
 b(1.594,1.252,10.846,1.215,2.112,.094,roble)
 b(-.213,1.516,10.851,2.008,1.516,.123,0xd3d7d1)
 d.perfiles(-.207,1.506,10.745,1.991,1.592,.081,8,true,cal)
 b(-.201,1.514,10.703,.049,1.549,.067,plata)
 for(const s of [-1.349,2.305])b(s,.226,7.068,.151,.132,7.427,cemento)
 b(2.291,1.401,2.144,.149,2.749,5.563,cal)
 // Tramo de escalera y mueble calado que se ven tras la sala.
 for(let j=0;j<15;j++){
  const z=3.935-j*.274,y=piso+(j+1)*.1776
  b(1.538,y-.084,z,1.339,.166,.284,oscuro)
  b(1.538,y-.014,z,1.384,.03,.294,negro)
  if(j>1&&j%4===0)b(.862,y+.363,z,.039,.79,.042,acero)
 }
 d.viga(.862,1.526,3.416,.862,3.284,.696,.031,acero)
 for(const x of [-1.19,.415])b(x,1.428,3.212,.117,2.512,.31,cobre)
 for(let j=0;j<5;j++)b(-.389,.216+j*.591,3.212,1.704,.084,.316,cobre)
 d.orientar()
}

const [x,z]=mundo(1.63,19.881),[u,v]=mundo(1.528,11.102)
export const villaPatio109=[{
 id:'villa-patio-109',n:'Casa del patio de barro',dir:'Calle 109 #49E-26 · Villa Santos',
 fuente:'https://casarriendos.com/property/casa-independiente-en-arriendo-villa-santos-barranquilla/',
 alcance:'Cocina, sala y patio según la galería. Posición probable. Balcón y acceso exteriores estimados.',
 x,z,a:atan2(u-x,z-v),elevacion:-.17,ocultar:[[X,Z]],radio:99,pisosJuego:3,alturaJuego:9.36,
 perspectivas:[
  {vista:'cocina',nombre:'Mesón en L y ventanal',...mirar(-2.49,piso+1.107,-2.275,.07632,-.00364,67.698),encuadre:.603},
  {vista:'patio',nombre:'Patio de baldosas',...mirar(-4.86,piso+1.504,-7.25,PI+.43243,.03554,72.703),encuadre:.569},
  {vista:'sala',nombre:'Ventana de la sala',...mirar(1.379,piso+1.523,5.179,PI+.37369,.11632,77.76),encuadre:.624},
  {vista:'escalera',nombre:'Escalera y estante',...mirar(.224,piso+1.435,7.322,.045,.155,68.414),encuadre:.497},
  {vista:'balcon',nombre:'Balcón del estudio',...mirar(3.682,8.34,19.996,-.288,.078,54.78)}
 ],
 dibujar:casa
}]
