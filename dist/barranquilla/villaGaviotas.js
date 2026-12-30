// Carrera 49C. Coordenadas en metros a partir de la esquina izquierda
// de cada frente. Huellas de © colaboradores de OpenStreetMap, ODbL.
import {destinoPlanta} from './plantasNorte.js'
import {entrada} from './villaCalle102.js'
const {atan2,cos,sin,hypot,PI}=Math
const marfil=0xf3efe5,nieve=0xfefcf2,alum=0x2d2628,acero=0xbcbab5
function casa(q,id,n,dir,fuente,alcance,calle,arriba,acera,s,detalle,vistas){
 const i=q.frentePropio,[x,z]=q.p[i],[a,b]=q.p[(i+1)%q.p.length]
 const w=hypot(a-x,b-z),g=atan2(z-b,a-x),C=cos(g),S=sin(g)
 const u=x*C-z*S,v=x*S+z*C
 const punto=(m,r)=>[q.x+x+m*C+r*S,q.z+z-m*S+r*C]
 const mira=punto(w*(.5-(w<9?.245:.057)*s),.2)
 const t=destinoPlanta(q,'villa-'+id,n,dir,fuente,alcance,calle,mira,arriba)
 t.pisosJuego=q.pisos
 for(const [vista,nombre,m,h,r,dx,dz,inclinacion,campo] of vistas||[]){
  const [X,Z]=punto(m,r)
  t.perspectivas.push({vista,nombre,origen:[q.x,q.z],ojo:[X,h,Z],rumbo:atan2(dx-m,r-dz)-g,inclinacion,campo})
 }
 return {...t,dibujar(d){
  t.dibujar(d)
  entrada(d,q,acera,s)
  if(!detalle)return
  d.orientar(q.x,q.z,g)
  const caja=(x,y,z,w,h,l,c,a=0)=>d.caja(x+u,y,z+v,w,h,l,a,c)
  const bola=(x,y,z,w,h,l,c)=>d.esfera(x+u,y,z+v,w,h,l,c)
  const barra=(x,y,z,a,b,r,e,c)=>d.viga(x+u,y,z+v,a+u,b,r+v,e,c)
  const cristal=(x,y,z,w,h,l,c)=>d.detalle&&d.cristalClaro(x+u,y,z+v,w,h,l,c)
  const suelo=(X,Y,Z,w,f,terrazo=false,luz=[0,0,0,0])=>{
   caja(X,Y-.038,Z,w,.072,f,0xded4c0)
   if(d.detalle)d.superficie(u+X,Y,v+Z,'Piso · '+id,T=>({
    geometria:new T.PlaneGeometry(w,f).rotateX(-PI/2),terrazo,
    vanosEsquina:[[w,f],luz,[0,0,0,0]]
   }))
  }
  detalle({d,u,v,caja,bola,barra,cristal,suelo})
  d.orientar()
 }}
}

// El frente del balcón se aloja en el retiro de 4,34 × 4,79 m.
// Cada tiesto, la baranda oscura y las hojas se ven desde ambas caras.
function gaviotas({d,u,v,caja:B,bola:E,cristal:G,suelo}){
 const metal=0x262022
 B(7.84,1.085,-4.882,4.36,4.142,.179,marfil)
 B(7.85,5.827,-4.885,4.366,.403,.174,nieve)
 B(6.032,4.395,-4.874,.743,2.504,.169,nieve)
 B(9.601,4.396,-4.874,.852,2.496,.169,nieve)
 B(7.817,1.725,-4.771,2.913,1.561,.122,0x5f7775)
 B(7.815,1.686,-4.698,.072,1.573,.067,acero)
 B(7.813,2.556,-4.671,3.08,.091,.39,nieve)
 B(7.815,2.977,-3.499,4.265,.328,2.846,nieve)
 suelo(7.83,3.151,-3.501,4.242,2.837)
 B(7.83,3.485,-2.155,4.255,.697,.181,nieve)
 B(7.832,3.862,-2.154,4.258,.069,.223,metal)
 B(9.887,3.668,-3.288,.154,1.087,2.547,nieve)
 B(9.889,3.789,-4.493,.151,1.292,.56,marfil)
 for(const x of [6.41,6.477,7.244,8.982,9.131])B(x,4.404,-4.794,.057,2.532,.094,metal)
 for(const h of [3.179,5.616])B(7.785,h,-4.786,2.794,.064,.113,metal)
 G(6.847,4.404,-4.792,.73,2.354,.029,0x90a6af)
 G(8.157,4.405,-4.801,1.739,2.373,.031,0xaeb8c1)
 if(d.detalle){
  B(7.244,4.293,-4.725,.037,.376,.044,acero)
  B(8.653,3.198,-2.252,.099,.085,.034,0x2b251f)
  B(8.654,3.19,-2.278,.093,.056,.051,0x211f24)
 }
 const flores=[0xcf5d76,0xefad70,0xc94792,0xfbf8e8,0xea8298,0xfff6ea,0xcd4288,0xb83e6b]
 for(const [i,c] of flores.entries()){
  const x=6.039+i*.505,r=3.886+.034*(i%3)
  B(x,r+.099,-2.16,.31,.248,.258,i%3?0x97533b:0x79483a)
  B(x,r+.194,-2.16,.339,.071,.297,0xb2694d)
  E(x,4.289,-2.154,.317,.225,.256,0x486535)
  if(!d.detalle)continue
  for(let k=0;k<7;k++){
   const l=k*2.15+i,h=4.346+((i+k)%3)*.064
   const X=x+cos(l)*.212,Z=-2.155+sin(l)*.145
   E(X,h-.048,Z,.112,.142,.093,k%2?0x5d7e3b:0x748937)
   E(X,h+.037,Z,.061,.053,.049,c)
   E(X-.046,h+.074,Z+.014,.042,.036,.055,k%3?c:0xf9e3c6)
  }
 }
 // Vano de la sala, guardapolvo y lucernario del costado.
 B(7.815,5.773,-7.234,4.221,.136,4.672,nieve)
 B(7.818,4.418,-9.535,4.232,2.643,.129,marfil)
 for(const x of [5.812,9.824]){
  B(x,4.418,-7.193,.132,2.656,4.633,marfil)
  B(x,3.211,-7.193,.171,.153,4.63,acero)
 }
 suelo(7.818,3.15,-7.228,4.139,4.662,true)
 dormitorio(B,E,suelo,d.detalle)
 cocina(d,u,v,B,E,suelo)
 ducha(B,E,G,suelo,d.detalle)
}

// Habitación con piso moteado. El marco central separa dos pares
// de persianas. El costado de la foto 7 queda detrás de la cámara 2.
function dormitorio(B,E,suelo,detalle){
 const cedro=0x342322,mate=0x251918
 suelo(2.664,3.131,-13.382,4.823,5.023,true,[-.889,.769,.852,2.398])
 B(2.664,5.806,-13.384,4.823,.139,5.023,marfil)
 for(const x of [.307,5.018]){
  B(x,4.453,-13.379,.129,2.73,5.04,marfil)
  B(x,3.183,-13.39,.166,.128,5.007,0xb6ad9e)
 }
 for(const z of [-10.935,-15.83]){
  B(2.656,4.453,z,4.773,2.73,.129,nieve)
  B(2.667,3.183,z,4.726,.166,.18,0xb6ad9e)
 }
 B(.537,4.451,-11.991,.298,2.652,.27,nieve)
 B(.399,4.694,-13.428,.092,1.619,1.881,0xd7e4e7)
 for(const z of [-14.351,-13.43,-12.508])B(.445,4.701,z,.097,1.649,.06,mate)
 for(const h of [3.913,5.471])B(.438,h,-13.428,.091,.063,1.894,mate)
 B(.449,3.891,-13.424,.204,.074,1.96,nieve)
 B(.672,4.451,-15.569,.578,2.661,.423,nieve)
 B(4.806,4.451,-15.597,.35,2.661,.374,nieve)
 B(2.81,4.49,-15.586,3.678,2.502,.394,cedro)
 for(let k=0;k<4;k++){
  const x=1.45+.908*k
  B(x,3.864,-15.372,.864,1.176,.068,mate)
  B(x,3.86,-15.337,.737,1.02,.021,0x3f2b28)
  B(x,5.056,-15.371,.784,1.099,.089,0x140e12)
  if(detalle)for(let i=0;i<25;i++)B(x,4.564+.041*i,-15.321,.776,.023,.054,cedro)
  E(x+(k%2?-.368:.368),4.379,-15.298,.027,.025,.034,0x675344)
 }
 // Aire acondicionado con retorno abierto y dos tomas.
 B(.493,5.365,-14.875,.276,.361,.989,0xd0d2ca)
 B(.596,5.263,-14.875,.106,.064,.909,0x606162)
 B(.645,5.401,-14.875,.049,.211,.988,nieve)
 for(const z of [-14.34,-14.713]){
  B(.394,3.448,z,.042,.104,.144,0xf4f1ec)
  for(const k of [-1,1])B(.418,3.448,z+.026*k,.011,.031,.009,0x797064)
 }
}

// La cocina se ve de frente hacia el tramo de fogones. El mesón
// de granito vuelve a la izquierda bajo las puertas mostaza.
function cocina(d,u,v,B,E,suelo){
 const antracita=0x323136,miel=0xe3a23b,negro=0x1d1d1d
 suelo(7.687,.175,-11.664,4.471,5.21,false)
 B(7.681,2.874,-11.664,4.46,.127,5.194,nieve)
 for(const x of [5.534,9.834])B(x,1.47,-11.664,.145,2.756,5.208,marfil)
 for(const z of [-14.166,-9.15])B(7.671,1.47,z,4.306,2.756,.146,nieve)
 for(let k=0;k<7;k++){
  B(7.704,.61+.371*k,-14.086,4.226,.008,.013,0xc5c1b6)
  B(5.615,.61+.371*k,-11.654,.017,.008,4.862,0xc5c1b6)
 }
 for(let j=0;j<5;j++){
  B(6.574+j*.467,.587,-13.803,.454,.822,.585,antracita)
  B(6.574+j*.467,.914,-13.489,.255,.027,.033,acero)
  B(5.956,.586,-13.825+j*.438,.614,.821,.428,0x222426)
  B(6.289,.819,-13.805+j*.436,.037,.226,.022,acero)
 }
 for(const [x,z,w,l] of [[5.967,-12.875,.711,2.439],[7.479,-13.758,2.378,.679]]){
  B(x,1.022,z,w,.081,l,0x9c948b)
  if(d.detalle)d.superficie(u+x,1.067,v+z,'Granito en L',T=>({geometria:new T.PlaneGeometry(w,l).rotateX(-PI/2),granito:true}))
 }
 for(const [z,l] of [[-13.651,.883],[-12.596,1.212],[-11.52,.917]]){
  B(5.81,2.28,z,.391,.844,l,miel)
  B(6.013,2.121,z,.021,.229,l-.12,0x797d78)
  for(const y of [1.932,2.357])B(6.048,y,z,.031,.022,.411,0x93724a)
 }
 for(const z of [-12.67,-12.167]){
  E(5.972,1.071,z,.257,.013,.227,acero)
  E(5.966,1.079,z,.224,.014,.193,0x404346)
 }
 B(5.716,1.203,-12.391,.033,.284,.034,acero)
 B(5.815,1.348,-12.391,.227,.027,.034,acero)
 B(7.035,1.079,-13.719,.899,.023,.507,negro)
 for(const x of [6.841,7.228])for(const z of [-13.83,-13.61]){
  E(x,1.102,z,.104,.023,.083,0x343638)
  B(x,1.127,z,.229,.021,.022,negro)
 }
 B(7.043,2.413,-13.943,.467,.841,.318,acero)
 B(7.043,2.017,-13.809,.914,.089,.583,0x858685)
 B(7.043,1.967,-13.792,1.028,.025,.627,0x535557)
 B(8.94,1.414,-13.799,.976,2.493,.612,antracita)
 B(8.947,1.822,-13.478,.827,.468,.047,marfil)
 B(8.945,1.166,-13.451,.843,.859,.079,acero)
 B(8.948,1.115,-13.399,.649,.62,.047,0x434448)
 B(8.949,1.531,-13.406,.567,.138,.021,0x55585a)
 B(8.946,1.393,-13.354,.464,.032,.078,0xc9cbcb)
 for(const s of [-1,1]){
  B(8.94+s*.062,2.232,-13.452,.023,.298,.031,acero)
  B(8.94+s*.054,.411,-13.452,.027,.287,.042,acero)
 }
 B(9.591,1.531,-14.024,.277,2.563,.101,0xe9eee5)
 for(let k=0;k<8;k++)B(9.594,.363+k*.311,-13.961,.282,.028,.033,acero)
}

function ducha(B,E,G,suelo,detalle){
 const ceniza=0xcabca8,azulejos=[0x73513b,0xb59576,0xe3c9a5,0x684737,0xc7ad87]
 suelo(6.77,3.127,-14.17,2.491,3.651)
 for(const x of [5.562,7.972])B(x,4.481,-14.15,.107,2.714,3.73,marfil)
 B(6.767,5.78,-14.157,2.493,.122,3.692,marfil)
 B(6.769,4.456,-15.946,2.508,2.731,.11,0xe2dacb)
 for(let i=0;i<7;i++){
  const h=3.214+i*.389
  B(6.758,h,-15.884,2.307,.007,.006,ceniza)
  B(5.624,h,-14.16,.007,.007,3.613,ceniza)
 }
 for(let k=0;k<5;k++)B(5.842+k*.459,4.446,-15.879,.008,2.607,.009,ceniza)
 if(!detalle){
  B(6.27,4.45,-15.866,.105,2.567,.016,0x897262)
  B(7.905,4.45,-14.15,.016,2.567,.105,0x897262)
 }else for(let j=0;j<42;j++)for(let k=0;k<2;k++){
  const c=azulejos[(j+k*3+j%4)%5]
  B(6.244+.051*k,3.183+.059*j,-15.866,.05,.057,.019,c)
  B(7.905,3.183+.059*j,-14.177+.051*k,.018,.057,.051,c)
 }
 for(const x of [5.679,6.781,7.841]){
  B(x,4.193,-14.936,.023,2.026,.03,acero)
  B(x,4.18,-15.013,.053,.077,.071,acero)
 }
 G(6.774,4.221,-14.968,2.197,2.018,.023,0xa8c6c7)
 B(6.767,3.199,-14.985,2.372,.124,.151,nieve)
 B(7.322,4.173,-14.901,.641,.039,.053,acero)
 B(6.935,4.092,-15.815,.524,.039,.063,acero)
 B(5.76,4.43,-15.353,.043,1.571,.048,acero)
 B(5.912,5.211,-15.349,.332,.049,.071,acero)
 E(6.109,5.133,-15.353,.143,.031,.14,acero)
 B(6.77,5.406,-15.855,1.141,.29,.048,0xacb9bf)
 // Lavamanos, grifería y aparato sanitario.
 B(7.681,3.568,-13.601,.436,.891,.857,ceniza)
 E(7.54,3.962,-13.59,.445,.142,.443,nieve)
 E(7.521,4.019,-13.582,.352,.092,.379,0xcfc7b5)
 B(7.816,4.138,-13.593,.053,.231,.051,acero)
 B(7.762,4.25,-13.593,.179,.052,.05,acero)
 E(7.491,3.428,-14.485,.413,.182,.213,nieve)
 E(7.445,3.518,-14.485,.289,.117,.162,0xa8957a)
 B(7.643,3.291,-14.485,.346,.314,.357,marfil)
 B(7.76,3.7,-14.485,.229,.452,.389,nieve)
 B(7.748,3.937,-14.485,.264,.038,.423,nieve)
 E(7.737,3.964,-14.485,.031,.018,.034,acero)
 for(const x of [5.982,7.263]){
  B(x,4.443,-12.936,.141,2.62,.167,alum)
  E(x,4.146,-12.817,.053,.054,.07,0x76563c)
 }
}

export const villaGaviotas=[
 casa({x:-3423.8,z:-980.4,h:6,filas:2,pisos:0,t:0xf1ede5,ancho:5.68,frentePropio:2,medianeras:[1,3,4,5],corte:4,
  p:[[-3,-6.2],[-2.2,-5.8],[-8.1,6.1],[-3,8.6],[-0.9,4.3],[3,6.2],[8.9,-5.7],[-0.9,-10.5]]},
  'gaviotas-49c','Las Gaviotas · probable','Carrera 49C #98-128',
  'https://www.fazwaz.fr/propriete-a-vendre/appartement-a-vendre-3-chambre-a-avenue-49c-98-128-a-barranquilla-atlantico-u545314',
  'Interior según el anuncio de 2020. Terraza con jardineras, cocina y dos piezas sanitarias. Huella interpolada entre 98-116 y 98-148. Pisos y acceso por confirmar.',
  [-3435.204,-961.108],[-3439.813,22.739,-967.61],8.5,-1,gaviotas,[
   ["terraza","Puerta de la terraza",7.67,4.368,-6.432,8.055,-2,0.196,48.1],
   ["materas","Terraza y ventanas",10.372,5.71,5.009,7.002,-3.43,0.169,43.2],
   ["alcoba","Persianas y aire acondicionado",4.121,4.493,-11.799,1.786,-15.474,0.148,48.5],
   ["closet","Puertas desde la ventana",1.057,4.414,-13.008,3.128,-15.52,0.225,51],
   ["cocina","Mesón, estufa y horno",9.00526,1.67996,-10.27851,7.77051,-13.01263,0.06629,39.85137],
   ["ducha","Ducha y cenefa",6.522,4.415,-12.588,6.768,-15.642,0.215,53.72],
   ["lavamanos","Mosaico y división en vidrio",7.115,4.449,-13.134,6.864,-14.967,0.341,54.57]
  ]),
 casa({x:-3441.5,z:-988.5,h:3.12,filas:1,pisos:1,t:0xe6d5c1,ancho:11.9,frentePropio:0,
  p:[[-8.5,4],[2.2,9.2],[8.6,-4.1],[-2.1,-9.2]]},
  '49c-148','Casa de una planta en la 49C','Carrera 49C #98-148 · probable',
  'https://www.openstreetmap.org/way/751625234',
  'Un nivel del mapa y placa distrital. La posición de la puerta y las ventanas es estimada.',
  [-3449.983,-970.927],[-3442.502,19.859,-970.305],5.45,1),
 casa({x:-3455.7,z:-999.2,h:6.24,filas:2,pisos:2,t:0xd4d0bd,ancho:13.24,frentePropio:0,medianeras:[1,2],
  p:[[-11,4.5],[0.8,10.5],[6.3,-0.3],[8.3,0.8],[11,-4.6],[-2.8,-11.6]]},
  '49c-99-interior','Costado hacia la calle 99','Carrera 49C con calle 99',
  'https://www.openstreetmap.org/way/751625233',
  'Dos niveles y quiebre en el fondo. Puerta y colores de referencia sin foto.',
  [-3465.876,-981.716],[-3471.341,22.979,-986.413],4.03,-1),
]
