// Calle 108 entre carreras 49E y 50. Véase norte/villaSalon108.md.
// Huellas © colaboradores de OpenStreetMap.
import {cota} from './terreno.js'
const {sin,cos,atan2,PI}=Math
const cal=0xf7f3e7,marfil=0xe7e0d4,piedra=0xd4cbbd,gris=0x7b7672,vidrio=0x597384,
 bronce=0xaa7f41,oro=0xe1bd77,perla=0xfff6df,lino=0xe7d9c9,carbon=0x4c4744,acero=0x655950
const sala=[-4124.9,-1439.6,-2.0126],piso=.032
const origen=([x,z,a],u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
const foto='https://images.nestoria.com/v1/eyJrZXkiOiJjYXNhX2NhbGxlXzEwOF80OWVfNDZfdmlsbGFfc2FudG9zX2JhcnJhbnF1aWxsYV84NTkwMDAxNzg2OTYyODkyMDMxLmpwZyIsImJyYW5kIjoibmVzdG9yaWEiLCJjb3VudHJ5IjoiQ08iLCJ3aWR0aCI6NjQwLCJoZWlnaHQiOjQ4MH0%3D'
function vista(lote,u,v,f,elevacion){
 const [x,z]=origen(lote,u,v),[X,Z]=origen(lote,0,f)
 return {x,z,a:atan2(X-x,z-Z),elevacion,radio:104,ocultar:[lote.slice(0,2)]}
}

// En el interior, X desde la pared decorada y Z positivo hacia el comedor.
function estancia(taller){
 // El origen de la sala está a la izquierda de la puerta de entrada.
 const local=fn=>(x,y,z,...args)=>fn(x-5.794,y+piso,z+7.762,...args)
 const d={caja:local(taller.caja),esfera:local(taller.esfera),tronco:local(taller.tronco),mata:local(taller.mata)}
 const b=(x,y,z,w,h,f,t,a=0)=>d.caja(x,y,-z,w,h,f,a,t)
 const e=(x,y,z,w,h,f,t)=>d.esfera(x,y,-z,w,h,f,t)
 const tubo=(x,y,z,u,v,s,r,c)=>taller.viga(x-5.794,y+piso,7.762-z,u-5.794,v+piso,7.762-s,r,c)
 // La garganta del cielo raso se interrumpe antes de la escalera.
 b(3.391,2.966,2.316,7.073,.203,6.692,cal)
 for(const [x,z,w,f] of [[.943,2.326,2.097,6.681],[5.666,2.326,2.434,6.681],
  [3.219,.313,2.462,2.64],[3.219,4.634,2.463,2.064]])taller.cieloRaso(x-5.794,piso+2.796,7.762-z,w,.207,f,cal)
 for(const s of [-1,1]){
  b(3.219+1.226*s,2.719,2.619,.042,.055,2.008,perla)
  b(3.219,2.718,2.619+s*.992,2.49,.054,.045,perla)
  b(3.396+3.394*s,2.681,2.84,.144,.079,7.52,perla)
 }
 b(6.739,2.418,1.65,.304,.45,1.341,cal)
 b(6.574,2.286,1.65,.037,.085,1.187,gris)

 // Dos agrupaciones de platos metálicos en la pared del sofá.
 b(.009,1.379,2.827,.071,2.656,7.721,0xd6c6b0)
 for(const [z,y,r,t] of [[1.603,2.036,.108,bronce],[1.902,2.135,.159,oro],
  [2.149,1.915,.136,bronce],[2.365,2.081,.201,0xc4b597],[2.714,1.906,.146,oro],
  [2.973,2.007,.158,bronce],[3.219,1.844,.172,oro],[3.846,1.866,.192,bronce],
  [4.189,1.729,.224,oro],[4.441,1.971,.151,bronce],[4.643,1.805,.142,oro],
  [4.903,1.769,.148,bronce],[5.107,1.622,.171,oro],[5.207,1.875,.127,0x936532],
  [5.474,1.683,.191,bronce],[5.748,1.561,.126,oro],[5.803,1.733,.154,bronce]]){
  e(.094,y+.069-.049*z,z,.061,r*1.21,r*1.21,t)
  e(.135,y+.069-.049*z,z,.029,r*.881,r*.878,t===oro?0xb88340:0xddb572)
 }

 // Alfombra, sofá de módulos, chaise y mesa oval con otra mesa anidada.
 b(2.502,.012,2.624,3.596,.025,4.647,0xb4a58e)
 b(.821,.19,3.097,1.192,.299,5.358,gris)
 b(2.404,.19,5.252,2.121,.299,1.046,gris)
 b(2.975,.19,4.121,.972,.295,.81,gris)
 for(let j=0;j<8;j++){
  const x=j<5? .822:1.771+.683*(j-5),z=j<5?1.042+j:5.069
  b(x,.279,z,j<5?1.258:.684,.292,j<5? .991:1.098,lino)
  b(x,.423,z,j<5?1.247:.681,.119,j<5? .977:1.077,0xf1e4d1)
  for(const s of [-1,1]){
   const u=j<5? .298:x+s*.164,v=j<5?z+s*.241:5.6
   b(u,.646,v,j<5? .229:.321,.548,j<5? .464:.223,marfil)
   e(u+(j<5? .107:0),.678,v-(j<5?0:.107),j<5? .094:.168,.25,j<5? .232:.09,cal)
  }
 }
 b(2.987,.308,3.994,.979,.348,1.021,lino)
 b(2.987,.519,3.994,.972,.152,1.012,marfil)
 b(3.505,.47,4.572,.16,.503,1.248,lino)
 for(const [x,z,w,f,y] of [[3.104,1.561,.604,.758,.365],[3.528,2.116,.415,.414,.277]]){
  e(x,y,z,w,.052,f,bronce)
  e(x,y+.031,z,w-.008,.037,f-.017,perla)
  // Diámetros sucesivos del óvalo inscritos en un aro de latón.
  for(let i=0;i<20;i++){
   const r=i*PI/20,dx=w*cos(r),dz=f*sin(r)
   b(x,y+.043+.00014*i,z,1.988*Math.hypot(dx,dz),.052,.159*Math.max(w,f),perla,atan2(dz,dx))
  }
  for(let i=0;i<22;i++){
   const a=PI*i/11,c=PI*(i+1)/11
   tubo(x+w*cos(a),y+.061,z+f*sin(a),x+w*cos(c),y+.061,z+f*sin(c),.018,bronce)
  }
  for(const s of [-1,1])for(const k of [-1,1])tubo(x+w*s*.622,.018,z+f*k*.669,x+w*s*.622,y,z+f*k*.669,.017,bronce)
 }
 for(const [x,z,h] of [[3.156,1.284,.137],[3.199,1.806,.374],[2.912,1.836,.174]]){
  d.tronco(x,.444+h*.46,-z,.057,.055,h,oro)
  e(x,.433+h,z,.096,.103,.096,0xedcb83)
 }
 // Araña de prismas. La caída va del centro de la garganta hasta la
 // base del vaso inferior, con dos coronas a distinta altura.
 const X=3.274,Z=2.389
 tubo(X,2.929,Z,X,2.143,Z,.024,bronce)
 d.tronco(X,2.872,-Z,.077,.047,.109,bronce)
 for(let i=0;i<12;i++){
  const a=PI*i/6,r=i%2? .476:.362,h=i%2?2.219:2.333,x=X+sin(a)*r,z=Z+cos(a)*r
  tubo(X,2.29,Z,x,h-.088,z,.012,oro)
  tubo(x,h-.115,z,x,h+.072,z,.016,bronce)
  e(x,h+.085,z,.029,.062,.029,0xffedc1)
  e(x,h-.143,z,.029,.098,.029,cal)
  e(x,h-.247,z,.022,.049,.022,cal)
  e(X+(x-X)*.61,h-.237,Z+(z-Z)*.61,.044,.138,.044,perla)
  e(X+(x-X)*.46,h-.329,Z+(z-Z)*.46,.028,.054,.028,cal)
 }
 e(X,2.027,Z,.154,.111,.154,oro)
 e(X,1.821,Z,.064,.118,.064,cal)

 // Curva de la escalera estimada a partir del primer peldaño y el
 // cambio de dirección de ambas barandas. El ojo queda en la planta baja.
 const huella=PI/18,subida=3.113/18
 const escalon=(i,r)=>[4.385+r*cos(-PI/2-i*huella),6.121+r*sin(-PI/2-i*huella)]
 for(let i=0;i<18;i++){
  const [x,z]=escalon(i,1.187),angulo=-PI/2-i*huella,y=(i+1)*subida
  b(x,y-.129,z,1.141,.243,.349,0xcbb091,angulo)
  b(x,y-.019,z,1.172,.041,.355,0xe8d4b6,angulo)
  if(i<5)b(x,y*.47,z,1.133,y*.941,.337,0xc3a583,angulo)
  for(const r of [.674,1.709]){
   const [u,v]=escalon(i,r)
   if(i%3===0||i===17)tubo(u,y,v,u,y+.894,v,.021,acero)
   if(i===17)continue
   const [a,f]=escalon(i+1,r)
   for(const j of [.287,.578,.879])tubo(u,y+j,v,a,y+j+subida,f,j>.7? .027:.012,acero)
  }
 }
 // Comedor junto al paño de patio.
 b(4.828,.79,10.53,1.131,.104,2.238,0x945d36)
 for(const s of [-1,1])for(const k of [-1,1]){
  b(4.828+s*.391,.366,10.53+k*.856,.106,.75,.124,0x854f32)
  b(4.828+s*.822,.436,10.53+k*.648,.485,.155,.527,marfil)
  b(4.828+s*.994,.743,10.53+k*.648,.142,.898,.515,marfil)
  for(const j of [-1,1])b(4.828+s*.858,.22,10.53+k*.648+j*.183,.157,.394,.083,carbon)
 }
 tubo(4.828,2.777,10.53,4.828,2.138,10.53,.017,oro)
 e(4.828,2.143,10.53,.33,.162,.32,0xffdfa4)
 for(let i=0;i<7;i++){
  b(3.264+i*.198,1.431,12.91,.187,2.788,.183,marfil)
  d.mata(6.235,.329,-4.916,1.187,2.16*i,0x567329)
 }
 d.tronco(6.235,.223,-4.916,.221,.176,.386,0xba9d77)
}

// 707107777. El anuncio da dos balcones, un patio y parqueadero.
// El frente, su retiro y la relación entre la sala y la puerta son hipótesis.
function duplex(d){
 d.orientar(...sala)
 const b=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
 b(-.024,piso-.529,.02,11.978,1.052,17.643,marfil)
 b(-.024,piso-.016,.02,11.79,.031,17.536,0xe7d5bb)
 b(-.024,4.704,.02,11.973,3.124,17.638,marfil)
 b(-.024,6.29,.02,12.121,.179,17.794,cal)
 for(const s of [-1,1])b(s*5.934-.024,1.511,.02,.253,3.401,17.605,marfil)
 b(3.521,1.538,.021,4.837,3.177,17.506,marfil)
 b(-.086,1.576,8.716,2.621,3.138,.226,cal)
 b(-3.571,2.927,8.716,4.476,.46,.234,cal)
 b(-3.571,.252,8.715,4.476,.467,.235,cal)
 b(-.042,1.44,8.864,1.581,2.803,.141,carbon)
 b(-.042,1.404,8.947,1.395,2.615,.096,0x88573b)
 b(.472,1.281,9.052,.043,.627,.074,oro)
 b(3.697,1.433,8.823,4.223,2.928,.223,gris)
 d.perfiles(3.697,1.447,8.974,4.105,2.84,.114,8,true,perla)
 // Frente transparente y paño acristalado al patio.
 d.cristalClaro(-3.585,1.575,8.697,4.363,2.224,.047,0xa8cbcd)
 d.perfiles(-3.585,1.575,8.823,4.328,2.239,.105,5,false,perla)
 b(-4.142,1.522,-5.389,3.457,3.119,.225,marfil)
 b(-.621,2.863,-5.394,3.622,.613,.212,cal)
 d.cristalClaro(-.621,1.298,-5.398,3.611,2.531,.067,0xb0ced1)
 d.perfiles(-.621,1.312,-5.339,3.605,2.519,.095,3,false,cal)
 b(-2.341,1.391,-8.734,6.989,2.866,.212,cal)
 b(-2.315,1.42,-8.568,6.716,2.624,.259,0x617540)
 b(-2.364,2.943,-6.98,6.887,.313,3.38,cal)
 // Losa alta abierta sobre la vuelta de los peldaños.
 for(const [x,z,w,f] of [[-2.39,5.458,6.988,6.724],[-4.891,.73,2.047,2.76],
  [.243,.738,1.716,2.762],[-2.366,-3.089,6.954,4.918]])b(x,3.095,z,w,.144,f,cal)
 b(-5.265,1.522,.229,1.112,3.167,2.218,piedra)
 b(-2.344,2.876,-3.115,6.931,.159,4.711,cal)
 for(const s of [-1,1]){
  const u=2.954*s
  b(u,4.603,8.883,3.74,2.39,.156,vidrio)
  d.perfiles(u,4.603,9.004,3.728,2.387,.112,5,false,cal)
  b(u,3.283,9.484,5.127,.225,1.517,cal)
  b(u,4.333,10.094,5.046,.088,.084,acero)
  d.cristalClaro(u,3.833,10.079,4.914,.871,.05,0xa7c9c9)
  d.perfiles(u,3.865,10.108,5.011,.914,.066,5,false,acero)
  for(const k of [-1,1]){
   b(u+k*2.505,3.875,9.462,.139,.977,1.364,cal)
   b(u+k*1.019,4.799,-8.827,1.609,1.312,.137,vidrio)
  }
  b(u,6.147,9.475,5.346,.189,1.628,cal)
  for(const z of [-6.286,-2.365,3.3,6.343])b(s*5.981,4.832,z,.163,1.389,1.74,vidrio)
 }
 b(-.051,.073,9.37,2.817,.441,1.038,piedra)
 b(-.051,-.051,10.087,2.825,.389,.421,cal)
 b(-.051,-.188,10.51,2.833,.38,.426,piedra)
 b(-.051,-.282,10.932,2.841,.315,.421,cal)
 // La acera desciende entre la casa y la calzada. Se sigue la rasante
 // en la huella del estacionamiento para que el acceso quede despejado.
 const nivel=(x,z)=>cota(...origen(sala,x,z))-cota(sala[0],sala[1])
 for(let j=0;j<12;j++){
  const z=9.283+.69*j,y=nivel(3.72,z)
  b(3.726,y-.027,z,4.413,.178,.68,j%2?0xb4aea7:0xbab4ae)
  if(j>2)b(-.114,y-.037,z,2.697,.177,.678,piedra)
 }
 b(-3.712,-.538,12.917,3.931,.878,4.642,marfil)
 b(-3.712,-.091,12.917,3.733,.089,4.39,0x758751)
 for(let j=-2;j<=2;j++)for(let k=0;k<4;k++)d.mata(-3.671+j*.622,-.066,14.157,.661+.068*((j+k+3)%3),1.57*k,0x456229)
 if(d.detalle){
  estancia(d)
  for(let j=0;j<4;j++)for(let k=0;k<4;k++)d.mata(-2.28+j*.884,.264,-7.18,1.425+.217*((j+k)%4),1.61*k,0x628445)
 }
 d.orientar()
}

// Los tres remates de la acera de Lemans quedan a distinta profundidad.
// La imagen de La Ría permite reconstruir la banda clara y las superficies
// oscuras. Se estiman las entradas y los paños inferiores ocultos.
const grupo=[[-4161.2,-1453.7,1.141],[-4157.6,-1460.9,1.141],[-4153.8,-1471.3,1.141]]
function cubierta(d,lote,w,f,ancha){
 d.orientar(...lote)
 const b=(x,y,z,a,h,p,c)=>d.caja(x,y,z,a,h,p,0,c)
 b(0,2.674,0,w,7.107,f,cal)
 b(0,6.217,0,w+.076,.174,f+.104,marfil)
 const u=w/2,v=f/2
 b(0,6.335,0,w-.373,.111,f-.36,ancha?0x5c6060:0x737578)
 for(const s of [-1,1]){
  b(u*s-s*.065,6.449,0,.158,.337,f,cal)
  b(0,6.438,s*(v-.073),w,.341,.147,cal)
  b(0,4.829,s*(v+.042),w-.914,1.549,.15,ancha?0x546762:0x677472)
  b(0,3.989,s*(v+.172),w-.375,.146,.461,cal)
  b(0,5.712,s*(v+.171),w-.236,.179,.484,cal)
  d.perfiles(0,4.83,s*(v+.15),w-.881,1.537,.109,5,false,cal)
  b(0,3.091,s*(v+.373),w-.079,.176,.966,marfil)
  // El tono rojizo solo se distingue hacia el extremo más próximo a Lemans.
  if(lote===grupo[0]&&s>0)b(0,3.203,v+.461,w-.112,.067,.838,0xb5745b)
  for(const z of [-.261,.094,.339]){
   b((u+.017)*s,4.813,z*f,.116,1.372,1.961,vidrio)
   if(d.detalle)b((u+.099)*s,4.827,z*f,.068,1.404,.076,cal)
  }
 }
 if(d.detalle)for(let i=-4;i<=4;i++)b(i*(w-.65)/8,6.405,0,.036,.031,f-.729,0x8a908f)
 for(const lado of ancha?[-1,1]:[1]){
  const centro=ancha?lado*w*.247:0
  const puerta=centro+1.935*lado,coche=centro-1.024*lado
  b(puerta,1.431,v+.053,1.466,2.661,.171,carbon)
  b(puerta,1.411,v+.171,1.292,2.528,.092,ancha?0x916f55:gris)
  b(coche,1.366,v+.066,3.675,2.681,.176,0x545555)
  d.perfiles(coche,1.388,v+.183,3.643,2.618,.094,8,true,marfil)
  b(puerta,-.019,v+.668,1.907,.536,1.226,piedra)
  b(puerta,-.14,v+1.476,1.944,.437,.398,cal)
 }
 d.orientar()
}
const [ox,oz]=origen(sala,-.744,7.762)
const hacia=origen(grupo[1],-2.017,1.232),desde=origen(grupo[1],-16.826,36.855)
export const villaSalon108=[{
 id:'villa-salon-108',n:'Dúplex de la 108',dir:'Calle 108 #49E-46',fuente:foto,
 alcance:'Sala, escalera y comedor según foto del anuncio · posición probable, fachada y orientación interior estimadas',
 ...vista(sala,-1.49,17.416,8.907,-.218),
 perspectivas:[{vista:'sala',nombre:'Sala y escalera curva',origen:sala.slice(0,2),
  ojo:[ox,1.368+piso,oz],rumbo:-.64-sala[2],inclinacion:-.052,campo:73.42,encuadre:.647}],
 pisosJuego:2,alturaJuego:6.24,dibujar:duplex
},{
 id:'villa-cubiertas-108',n:'Cubiertas junto a Lemans',dir:'Calle 108 hacia la carrera 50',
 fuente:'https://cdn2.infocasas.com.uy/repo/img/673e77a1c90f2_infocdn__eis11fliv3sdegtfrzbyyhdqre4kmyzbimkiwdzujpg.jpg',
 alcance:'Remates y banda de ventanas detrás de Lemans · asignación aproximada, fachadas por contrastar',
 ...vista(grupo[1],-1.042,22.818,8.45,-.099),ocultar:grupo.map(p=>p.slice(0,2)),
 perspectivas:[{vista:'cubiertas',nombre:'Hilera detrás de Lemans',origen:grupo[1].slice(0,2),
  ojo:[desde[0],20.833,desde[1]],rumbo:atan2(hacia[0]-desde[0],desde[1]-hacia[1]),inclinacion:.359,campo:54,encuadre:.509}],
 pisosJuego:2,alturaJuego:6.24,dibujar(d){
  cubierta(d,grupo[0],6.49,18.396,false)
  cubierta(d,grupo[1],6.527,16.921,false)
  cubierta(d,grupo[2],13.363,16.02,true)
 }
}]
