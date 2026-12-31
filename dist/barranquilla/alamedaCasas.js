// Tres recintos de Villa Santos. Frente de Villa Sofía en villaSofia.js.
// Ver alamedaCasas.md para el alcance de las imágenes y las direcciones.
// X, Z, giro hacia la calle, ancho y planta de OpenStreetMap.
import {cota} from './terreno.js'
import {villaSofia,ejeSofia} from './villaSofia.js'
const {cos,sin,atan2,ceil,hypot}=Math
const bahamas=[
 [-3306.5,-1125.4,1.104,19.4,751607561],
 [-3314.6,-1108.5,1.092,17.1,751607562]
]
const alcatraces=[
 [-3357.9,-1040.2,-.463,19.8,751615045],
 [-3342.4,-1058,1.117,32.2,751615046]
]
const cal=0xf6f2e8,marfil=0xede3c9,piedra=0xd7c2a0,arena=0xe1cb9f,
 ocre=0xcb9749,salmon=0xcf8861,teja=0xb45e41,verde=0x536f5f,
 vidrio=0x526e7b,oscuro=0x344b53,madera=0x764528,metal=0x414741

function alzado(d,[x,z,a]){
 d.orientar(x,z,a)
 const b=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
 function hueco(u,y,v,w,h,c,caras=2,reja=false){
  b(u,y,v,w+.131,h+.124,.093,cal)
  b(u,y,v+.059,w,h,.073,c)
  if(!d.detalle)return
  b(u,y-h/2-.045,v+.08,w+.211,.085,.236,piedra)
  for(let i=1;i<caras;i++)b(u+w*(i/caras-.5),y,v+.113,.041,h,.045,metal)
  b(u,y+.191*h,v+.116,w,.039,.044,metal)
  if(!reja)return
  const n=ceil(w/.159)
  for(let i=0;i<=n;i++)b(u+w*(i/n-.5),y,v+.155,.022,h,.024,metal)
  for(const k of [-.296,.296])b(u,y+h*k,v+.16,w,.03,.036,metal)
 }
 function balcon(u,y,v,w,t,abierto){
  b(u,y+.044,v+.364,w+.124,.166,1.009,cal)
  hueco(u,y+1.232,v,w-.339,2.167,oscuro,3)
  if(abierto){
   b(u,y+.18,v+.781,w,.176,.174,t)
   const n=d.detalle?ceil(w/.14):5
   for(let j=0;j<=n;j++)b(u+w*(j/n-.5),y+.634,v+.826,.046,.81,.046,metal)
  }else{
   b(u,y+.516,v+.792,w,.854,.173,t)
   if(d.detalle)b(u,y+.791,v+.906,w,.069,.099,cal)
  }
  b(u,y+1.036,v+.8,w+.067,.103,.212,abierto?metal:ocre)
  for(const s of [-1,1])b(u+s*(w*.5-.077),y+.547,v+.392,.16,.918,.78,t)
  if(d.detalle&&cos(u*8+y*3)>.37){
   d.tronco(u+.47,y+.348,v+.51,.17,.122,.44,teja)
   d.esfera(u+.47,y+.78,v+.51,.296,.377,.231,0x537639)
  }
 }
 function costado(u,y,v,w,signo){
  b(u,y,v,.086,1.45,w,vidrio)
  if(d.detalle){
   b(u+.054*signo,y,v,.047,1.47,.047,metal)
   b(u+.014*signo,y-.733,v,.19,.093,w+.207,marfil)
  }
 }
 function puerta(u,v,w,t){
  b(u,1.32,v,w,2.59,.104,t)
  b(u,2.795,v+.362,w+.538,.178,.974,cal)
  b(u,.062,v+.451,w+.237,.343,1.107,piedra)
  if(!d.detalle)return
  for(const k of [-1,1]){
   b(u+k*(w*.5-.119),1.31,v+.081,.136,2.56,.112,arena)
   b(u+k*.091,1.284,v+.103,.035,.621,.051,piedra)
  }
 }
 return {b,hueco,balcon,costado,puerta}
}

// Las dos plantas de Bahamas tienen testeros a distinta distancia. En el
// patio hay un saliente largo en el norte y dos más cortos en el sur.
function bloqueBahamas(d,p,i){
 const {b,hueco,balcon,costado,puerta}=alzado(d,p)
 const w=p[3]-.138,z=i?5.223:5.136,f=i?-3.431:-3.133,color=i?marfil:0xe8d7b2
 b(0,5.24,(f+z)/2,w,14.48,z-f,color)
 b(i?.69:-.37,5.24,i?-4.36:-4.11,i?5.45:12.62,14.48,i?1.84:2.03,color)
 if(i)b(-6.45,5.24,-3.956,4.07,14.48,1.16,marfil)
 b(0,12.53,(f+z)/2,w+.263,.204,z-f+.296,cal)
 d.tejado(0,12.632,(f+z)/2,w+.371,.81,z-f+.566,teja)
 for(const s of [-1,1]){
  const u=s*w*.251
  for(let j=0;j<4;j++){
   const y=j*3.12
   if(j)balcon(u,y,z+.031,3.05,i?arena:cal,j===3)
   else hueco(u,y+1.594,z+.036,2.58,1.62,vidrio,3,true)
   hueco(s*(w/2-1.35),y+1.645,z+.021,1.572,1.453,j%2?vidrio:oscuro,2,!j)
   hueco(s*1.892,y+1.619,z+.031,1.08,1.381,vidrio,2,!j)
   for(const v of [-1.391,2.717])costado(s*(w/2+.017),y+1.624,v,1.892,s)
   b(u,y+1.617,i?s<0?-4.57:-3.472:-5.155,2.194,1.436,.102,oscuro)
  }
  b(s*(w*.5-.213),6.4,z+.121,.361,12.19,.353,cal)
 }
 for(let i=1;i<4;i++){
  b(0,i*3.12,z+.132,w,.158,.362,piedra)
  hueco(0,i*3.12+1.164,z+.07,1.22,2.018,oscuro,2)
 }
 puerta(0,z+.046,1.976,madera)
}

// Pabellón transversal sobre el patio y ala longitudinal escalonada. El
// retranqueo de 4,7 m da a la calle 98A y se conserva hasta la cornisa.
// El reverso de los dos pabellones converge delante de Torre de Gaia.
// Remate, testero y cubiertas consultados en la vista 516762184.
function patiosAlcatraces(d,b,i){
 const plano=0xdad3bf,franja=0x94acbd,peto=0xc8c4b8
 if(!i){
  // Pabellón corto. En el centro se ve un cuerpo elevado tras un arco.
  b(3.511,14.026,-1.17,3.918,2.569,3.514,0xe5d4b4)
  b(3.516,15.379,-1.171,4.113,.147,3.656,cal)
  b(4.237,13.764,-2.973,1.364,1.949,.086,0x80776d)
  b(3.941,12.951,-3.306,11.686,.478,.23,peto)
  b(-5.479,12.985,-3.946,8.441,.49,.211,peto)
  b(1.87,11.298,-3.477,2.213,2.762,.397,0x382b27)
  d.dintel(1.87,12.115,-3.862,2.264,1.208,.286,Math.PI,0xe7d6bb)
  b(-3.939,10.969,-4.088,2.663,2.822,.152,oscuro)
  b(-8.286,10.88,-4.071,1.493,2.358,.164,oscuro)
  for(const u of [-3.728,-4.026])b(u,10.973,-4.182,.059,2.39,.079,metal)
  b(-9.827,10.787,-3.145,.194,.687,1.062,oscuro)
  if(d.detalle){
   for(const u of [-2.84,-5.055])b(u,10.984,-4.19,.317,2.547,.103,0x574338)
   b(-9.956,10.79,-3.141,.044,.697,.088,cal)
   b(-8.285,9.767,-4.154,1.471,.176,.169,0xa39889)
   b(-6.516,12.995,-2.988,4.697,.084,.147,metal)
  }
  return
 }
 // Alero claro del ala larga. Bajo los dos parasoles azul grisáceo
 // asoman ventanas individuales y un vano estrecho.
 b(-.02,12.795,-5.453,32.023,.292,.176,peto)
 b(-.018,12.977,-5.434,32.091,.082,.274,cal)
 b(.063,13.021,.685,31.941,.53,.194,plano)
 for(const [x,w] of [[-11.57,8.454],[.352,7.212]]){
  b(x,12.147,-5.822,w,1.066,.559,franja)
  b(x,12.708,-5.827,w+.08,.093,.599,cal)
  b(x,11.597,-5.815,w,.057,.572,0x576e7e)
  for(const s of [-1,1]){
   const a=x+s*(w/2-.254)
   b(a,11.207,-5.615,.433,2.621,.443,0xdbc9a7)
   if(d.detalle)b(a,11.644,-6.108,.452,1.956,.054,0x595042)
  }
 }
 for(const [x,w] of [[-14.234,1.443],[-8.238,.759],[-5.001,.647],[-2.632,1.161],[2.601,2.882],[5.81,1.962]]){
  b(x,10.846,-5.519,w,2.273,.146,oscuro)
  if(d.detalle){
   for(const s of [-1,1])b(x+s*w*.261,10.923,-5.613,.042,2.094,.056,metal)
   b(x,10.017,-5.654,w+.049,.341,.127,0x666861)
  }
 }
 for(const x of [-12.824,-2.323]){
  b(x,12.894,-4.381,.391,.261,1.738,metal)
  b(x,13.131,-4.496,.544,.217,.959,plano)
 }
 if(!d.detalle)return
 for(const x of [-15.839,-14.961,-14.144])b(x,13.083,-2.987,.053,.668,.053,0xbec1bd)
 b(-15.047,13.411,-3.002,1.671,.047,.043,0xbec1bd)
}

function alaAlcatraces(d,p,i){
 const {b,balcon,hueco,costado,puerta}=alzado(d,p)
 const x=i?-.01:.042,w=i?32.02:19.58,z=i?.751:3.799,f=i?-5.462:-3.322
 b(x,5.24,(f+z)/2,w,14.48,z-f,cal)
 if(i)b(11.13,5.24,3.066,9.623,14.48,4.815,marfil)
 else b(-5.56,5.24,-3.604,8.412,14.48,.731,cal)
 b(x,12.614,(f+z)/2,w+.256,.28,z-f+.316,piedra)
 b(x,13.047,z-.139,w,.669,.304,marfil)
 if(i){
  b(11.13,12.612,3.109,9.88,.288,4.972,piedra)
  b(11.13,13.041,5.375,9.648,.664,.244,marfil)
 }
 // Ventana de la foto de Piazza. Se estiman los huecos en que se repite.
 const ventanal=(u,y,v)=>{
  b(u,y,v+.026,2.765,1.596,.108,0x2e3231)
  b(u,y,v+.089,2.631,1.473,.054,cos(u+y)>.25?0x556b62:0x55666b)
  if(!d.detalle)return
  for(const t of [-1.026,-.725,-.418,-.077,.605])b(u+t,y,v+.142,.052,1.487,.046,0x242a2b)
  b(u,y-.826,v+.078,2.831,.097,.187,cal)
 }
 const ejes=i?[-13.416,-9.38,-5.65,-1.098,3.42,8.97,13.471]:[-7.53,-3.65,3.39,7.384]
 for(let j=0;j<4;j++){
  const y=j*3.12
  for(const [k,u] of ejes.entries()){
   const v=i&&u>6?5.484:z
   if(j&&k%3===1)balcon(u,y,v+.041,3.072,marfil,true)
   else if(j&&k%2===0)ventanal(u,y+1.612,v)
   else hueco(u,y+1.612,v+.032,k%2?1.943:2.519,1.481,k%2?oscuro:vidrio,3,j===0)
   if(j<3||i&&u>7||!i&&u>4)b(u,y+1.61,i?f-.035:u<0?-3.998:f-.044,1.846,1.472,.098,vidrio)
  }
  for(const s of [-1,1]){
   // Desde Villa Sofía asoma un testero claro con huecos oscuros y
   // una banda horizontal. La ubicación es probable por la proyección.
   if(!i&&s===-1){
    const t=x-w*.5-.061
    b(t,y+1.726,-.368,.161,1.758,2.876,oscuro)
    b(t-.038,y+.897,-.368,.197,.242,3.055,marfil)
    for(const k of [-1,1]){
     if(k>0||j<3)costado(t,y+1.665,k*2.814,1.21,-1)
     b(t-.095,y+1.746,k*.702-.368,.102,1.77,.113,cal)
    }
    b(t,y+2.901,-.021,.211,.137,7.49,cal)
    if(d.detalle){
     for(const k of [-1,0,1])b(t-.064,y+1.705,k*.822-.368,.051,1.515,.049,metal)
     b(t-.122,y+1.651,1.583,.051,.789,.284,metal)
    }
   }else costado(x+s*(w*.5+.023),y+1.608,i?-2.945:.728,2.316,s)
   if(i)costado(s>0?15.998:6.297,y+1.629,3.18,1.792,s)
  }
  b(i?-4.82:x,y+2.968,z+.08,i?22.202:w,.11,.23,arena)
  if(i)b(11.13,y+2.968,5.537,9.671,.109,.223,arena)
 }
 patiosAlcatraces(d,b,i)
 const portal=i?-3.48:0
 b(portal,6.345,z+.061,1.911,12.27,.317,piedra)
 puerta(portal,z+.27,1.951,verde)
 for(let j=1;j<4;j++){
  const y=3.12*j+1.14
  hueco(portal,y,z+.251,1.571,1.954,oscuro,3)
  if(d.detalle)for(let k=-3;k<=3;k++)b(portal,y+.212*k,z+.457,1.691,.064,.218,cal)
 }
}

// Las dos entradas estimadas se retranquean sobre su propio terreno. Mantener el
// límite de la caseta separado de las huellas de los apartamentos.
const punto=([x,z,a],u,v)=>[x+cos(a)*u+sin(a)*v,z-sin(a)*u+cos(a)*v]
function acceso(d,e,i,n,numero){
 const {b,hueco}=alzado(d,e),pintura=[arena,cal][i]
 const af=[0x4d685c,0x344a44][i],fondo=[2.41,2.79][i]
 const base=cota(e[0],e[1])
 const y=(u,v)=>cota(...punto(e,u,v))-base
 const liston=(x,v,w,t)=>{
  b(x,1.06,v,w,2.479,.124,t)
  b(x,2.31,v,w+.194,.149,.324,cal)
 }
 // Puerta de paso y portón de coches. Los barrotes dejan el patio a la vista.
 const postigos=[[-2.387,1.217],[.679,4.487]]
 for(const [x,w] of postigos){
  for(const k of [.186,.681,1.81,2.036])b(x,k,-.09,w,.068,.083,af)
  const n=ceil(w/(d.detalle?.144:.39))
  for(let k=0;k<=n;k++){
   const u=x+w*(k/n-.5)
   b(u,1.033,-.093,.045,2.032,.069,af)
  }
 }
 for(const x of [-3.19,-1.675,3.112])b(x,1.016,-.033,.283,2.677,.475,pintura)
 // La garita y el paño de letras se componen por separado.
 b(4.66,1.019,-fondo/2,3.02,3.178,fondo,pintura)
 b(4.66,2.676,-fondo/2,3.519,.214,fondo+.6,cal)
 hueco(4.66,1.569,.027,2.408,1.244,oscuro,3)
 b(3.144,1.562,-1.272,.082,1.211,1.674,oscuro)
 liston(-5.519,-.096,4.448,pintura)
 b(-5.491,1.429,.031,4.074,1.169,.123,af)
 if(i!==0)b(.119,2.677,-.592,6.93,.203,2.298,pintura)
 if(i!==0)for(const x of [-3.19,3.112])b(x,2.441,-.043,.289,.824,.429,pintura)
 const letras=(s,h,w,letra)=>d.panel(-5.49,h,.112,0,w,w*.136,'98-'+s,g=>{
  g.textAlign='center';g.textBaseline='middle';g.font=letra
  g.fillStyle='#fff6df';g.fillText(s,512,65,984)
 })
 letras(n,numero?1.603:1.422,3.76,i===1?'italic 600 108px Georgia,serif':'600 104px system-ui')
 if(numero)letras(numero,1.14,2.34,'500 94px system-ui')
 b(-5.522,.086,.293,4.031,.72,.702,piedra)
 b(-5.522,.477,.293,4.184,.103,.837,cal)
 for(let j=0;j<11;j++){
  const u=-7.29+j*.356
  d.esfera(u,.599,.301,.242,.214,.315,j%2?0x416333:0x5b782d)
  if(d.detalle)d.esfera(u+.056,.781,.462,.071,.069,.071,0xf6ebcc)
 }
 // Tramos cortos de cerramiento apoyados a la cota local del final.
 for(const s of [-1,1]){
  const total=s===1?3.06:1.48,x=s===1?6.175:-7.75
  const t=y(x+s*total,0)
  b(x+s*total*.5,.097+t*.5,-.114,total,.632,.254,piedra)
  for(const h of [.411,1.715])d.viga(x,h,-.1,x+s*total,h+t,-.1,.035,metal)
  const n=ceil(total/(d.detalle?.174:.393))
  for(let j=0;j<=n;j++)b(x+s*total*j/n,1.04+t*j/n,-.1,.043,1.46,.065,metal)
 }
 d.adoquin(0,-3.19,5.83,8.22,0xb79c80)
}


// Las líneas quedan por dentro de las parcelas. Algunos vértices del
// contorno OSM rozan la vía en los giros de las carreras 49D y 49E.
const cercas=[
 // El tramo de la 49E se cierra. Los dos portales miran a la 98A.
 [[[43.034,-.418],[52.693,-.418],[51.997,-22.674],[7.527,-23.164],
   [7.987,-19.604],[1.29,-19.062],[3.578,-.418],[4.014,-.418]],
  [[9.641,-.418],[18.062,-.418]],[[24.288,-.418],[36.812,-.418]]],
 [[[-9.23,-.11],[-20.814,-.086],[-28.162,-2.941],[-33.11,-8.71],[-42.7,-27.19]],
  [[9.235,-.11],[33.71,-.078],[32.183,-23.47]]],
 // Extremos del frente fotografiado, en las coordenadas de ejeSofia.
 [[[-17.67,9.998],[-27.18,6.17],[-34.22,2.44],[-39,-2.34],[-45.56,-12.93]],
  [[25.31,8.334],[29.06,7.19],[28.52,-14.15]]]
]
function tramos(e,i){
 return cercas[i].flatMap(r=>r.slice(1).map((p,j)=>{
  const [x,z]=punto(e,...r[j]),[u,v]=punto(e,...p),a=atan2(z-v,u-x)
  const t=sin(a)*.102,w=cos(a)*.102
  return {x,z,u,v,a,l:hypot(u-x,v-z),limite:[x+t,z+w,u+t,v+w,u-t,v-w,x-t,z-w]}
 }))
}
function cerrar(d,{x,z,u,v,a,l},i){
 const n=ceil(l/2.62),w=l/n,dx=(u-x)/n,dz=(v-z)/n,color=[verde,metal,cal][i]
 for(let k=0;k<n;k++){
  const X=x+dx*k,Z=z+dz*k,U=X+dx*.5,V=Z+dz*.5
  d.caja(U,.031,V,w+.019,.642,.19,a,marfil)
  d.caja(X,.646,Z,.21,1.989,.208,a,piedra)
  for(const h of [.421,1.609])d.viga(X,h,Z,X+dx,h,Z+dz,.032,color)
  if(!d.detalle)continue
  const m=ceil(w/.177)
  for(let j=1;j<m;j++)d.caja(X+dx*j/m,1.012,Z+dz*j/m,.029,1.172,.029,a,color)
 }
 d.caja(u,.631,v,.2,1.971,.221,a,piedra)
}

function visita(id,n,dir,fuente,alcance,residenciaPropia,plantas,edificio,entrada,vista,placa,arboles){
 const [x,z]=punto(entrada,...vista)
 const [u,v]=punto(entrada,placa[0]?-2.169:-3.19,-.033)
 const perimetro=tramos(entrada,placa[0])
 const f=[2.41,2.79][placa[0]]
 return {
  id:'villa-'+id,n,dir,fuente,alcance,residenciaPropia,
  x,z,a:atan2(u-x,z-v),elevacion:-.124,radio:116,
  ocultar:plantas.map(([x,z])=>[x,z]),
  solidos:[[...punto(entrada,-7.727,.088),...punto(entrada,6.151,.088),
    ...punto(entrada,6.151,-f),...punto(entrada,3.114,-f),
    ...punto(entrada,3.114,-.28),...punto(entrada,-7.727,-.28)],...perimetro.map(t=>t.limite)],alto:2.67,
  dibujar(d){
   for(const [i,p] of plantas.entries())edificio(d,p,i)
   acceso(d,entrada,...placa)
   d.orientar()
   for(const t of perimetro)cerrar(d,t,placa[0])
   for(const [x,z,h,palma] of arboles)d.arbol(x,z,h,palma?'palma':'arbol')
  }
 }
}

// INVIAS enumera los garajes del bloque A en la calle 98A #49E-17 y
// los del B en el #49E-37. La asignación por orden y los alzados de
// ambas entradas son estimaciones, véase alamedaCasas.md.
const ejeBahamas=[-3316.8,-1084.2,atan2(48.4,22.2)]
const desdeBahamas=(u,v)=>punto(ejeBahamas,u,v)
const pasos=[[22.96,'A','49E-17'],[41.71,'B','49E-37']]
function puertasBahamas(d){
 const p=desdeBahamas
 const porton=(u,w,a,b)=>{
  const x=w/2
  d.orientar(...p(u,-.418),ejeBahamas[2])
  const caja=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
  for(const k of [-1,1]){
   caja(k*(x+.084),.984,0,.253,2.991,.353,arena)
   caja(k*(x+.084),2.497,.012,.324,.091,.417,cal)
   caja(k*w*.25,1.086,-.014,w*.5,.094,.073,verde)
   for(const y of [.155,2.048])caja(k*w*.25,y,-.011,w*.5,.127,.096,verde)
   if(d.detalle)d.verja(k*w*.25,1.106,0,w*.496,1.853,.123,0,metal)
   else caja(k*w*.25,1.14,-.066,w*.5,1.846,.064,verde)
  }
  caja(0,1.096,.027,.062,1.981,.076,metal)
  if(!a){
   d.adoquin(0,-4.318,w-.032,12.36,0xa99d89)
   return
  }
  caja(0,2.462,-.223,w+.745,.142,1.018,cal)
  caja(.256,1.11,.065,.037,.377,.048,piedra)
  caja(-3.097,.88,-.028,3.542,2.493,.265,marfil)
  caja(-3.084,1.391,.116,3.341,1.138,.116,verde)
  d.panel(-3.084,1.428,.181,0,3.172,.947,'bahamas-'+a,g=>{
   g.textAlign='center';g.textBaseline='middle';g.fillStyle='#f9efdc'
   g.font='700 106px Georgia, serif';g.fillText('BAHAMAS',512,68,918)
   g.font='600 78px system-ui';g.fillText('BLOQUE '+a+'   '+b,512,190,951)
  })
  d.adoquin(0,-.627,1.693,4.703,0xc9b59b,undefined,true)
  caja(-3.104,.141,.215,3.568,.578,.448,piedra)
  for(let i=0;i<8;i++){
   d.mata(-4.552+.414*i,.413,.225,.507+.086*cos(7*i),i*.423,i%2?0x578044:0x456934)
   if(d.detalle)d.racimo(-4.552+.414*i,.814,.225,.124,i*.89,0xd3a454)
  }
 }
 // Portal de coches en el espacio sin bloques del extremo de la 49E.
 porton(6.854,4.974)
 for(const [u,a,b] of pasos)porton(u,2.206,a,b)
 const {b,hueco}=alzado(d,[...p(11.184,-1.953),ejeBahamas[2]])
 b(0,1.02,0,2.88,3.14,2.937,arena)
 b(0,2.618,0,3.246,.173,3.267,cal)
 hueco(0,1.56,1.474,2.147,1.273,oscuro,3)
 b(-1.461,1.558,.113,.079,1.271,1.723,oscuro)
 d.orientar()
 for(const t of tramosBahamas)cerrar(d,t,0)
 // Los puestos siguen la pendiente. Se desconoce el orden de los garajes.
 for(let i=0;i<13;i++){
  const u=16.82+2.639*i
  d.orientar(...p(u,-20.22),ejeBahamas[2])
  d.adoquin(0,0,2.631,4.724,0xb0aba0)
  b(0,.163,-1.692,1.433,.174,.216,piedra)
  if(d.detalle){
   const y=v=>cota(...p(u-1.321,v))-cota(...p(u,-20.22))+.081
   d.viga(-1.321,y(-22.516),-2.296,-1.321,y(-17.882),2.338,.028,cal)
   const carro={1:0xa0bec7,6:0x65727b,9:0x973d2a}[i]
   if(carro)d.estacionado(0,.174,0,carro,undefined,true)
  }
 }
 d.orientar()
 d.arbol(...p(3.981,-10.014),6.19,'palma')
 d.arbol(...p(11.475,-6.61),5.887,'arbol')
}
const tramosBahamas=tramos(ejeBahamas,0)
function unidadBahamas(){
 const p=desdeBahamas,a=ejeBahamas[2],visita=u=>p(u-2.633,8.298)
 const [x,z]=visita(41.71)
 const vista=(vista,nombre,u,v,h,f,t,H,campo)=>{
  const [x,z]=p(u,v),[X,Z]=p(f,t)
  return {vista,nombre,origen:[x,z],ojo:[x,h,z],campo,rumbo:atan2(X-x,z-Z),
   inclinacion:atan2(h-H+cota(x,z)-cota(X,Z),hypot(x-X,z-Z))}
 }
 return {
  id:'villa-bahamas',n:'Unidad Residencial Bahamas',dir:'Calle 98A #49E-17 y #49E-37',
  fuente:'https://valorizacion.invias.gov.co/pdf/barranquilla_exentos.pdf#page=140',
  alcance:'Dos bloques y trece garajes registrados. Portones, alzados y estacionamiento estimados.',
  residenciaPropia:814815362,x,z,a:-a,elevacion:-.124,radio:116,
  ocultar:bahamas.map(([x,z])=>[x,z]),
  perspectivas:[
   vista('bloque-a','Calle 98A · bloque A',20.141,7.88,1.65,20.141,-.41,2.377,49),
   vista('dos-bloques','Dos accesos desde la calle 98A',4.091,9.133,3.91,25.912,-.695,4.581,56),
   vista('patio','Patio de estacionamiento estimado',9.71,-16.97,5.5,28.779,-18.054,3.188,53)
  ],
  solidos:[...tramosBahamas.map(t=>t.limite),
   [[9.749,-.378],[12.639,-.378],[12.639,-3.456],[9.749,-3.456]].flatMap(v=>p(...v)),
   ...[[4.014,9.641],[18.062,24.288],[36.812,43.034]].map(([i,j])=>
    [...p(i,-.602),...p(j,-.602),...p(j,-.234),...p(i,-.234)])],alto:2.67,
  dibujar(d){
   for(const [i,p] of bahamas.entries())bloqueBahamas(d,p,i)
   puertasBahamas(d)
  }
 }
}

const costadosSofia=tramos(ejeSofia,2)
export const alamedaCasas=[
 {...visita('alcatraces','Los Alcatraces','Calle 98A #49D-25',
  'https://www.ciencuadras.com/inmueble/apartamento-en-arriendo-en-villa-santos-barranquilla-3852884',
  'Cubiertas y parte posterior por posición desde Sunset View. Ventana interior documentada. Faltan los accesos.',814815364,alcatraces,alaAlcatraces,
  [-3337.28,-1043.881,1.134],[-2.9,12.576],[1,'Los Alcatraces','49D-25'],
  [[-3367.2,-1027.6,8.76],[-3355.3,-1020.7,7.51],[-3332.12,-1058.01,6.461],[-3353.12,-1060.13,5.375,1]]),
  perspectivas:[
   {vista:'con-gaia',nombre:'Desde Sunset View hacia Gaia',origen:[-3361,-1107.5],
    ojo:[-3372.429,23.754,-1097.295],rumbo:2.732,inclinacion:.08991,campo:34.07,encuadre:.298},
   {vista:'parasoles',nombre:'Parasoles y azoteas',origen:[-3342.4,-1058],
    ojo:[-3359.842,16.773,-1073.451],rumbo:2.455,inclinacion:.331,campo:50,encuadre:.432}
  ]},
 {...villaSofia,solidos:[...villaSofia.solidos,...costadosSofia.map(t=>t.limite)],
  dibujar(d){
   villaSofia.dibujar(d)
   for(const t of costadosSofia)cerrar(d,t,2)
  }},
 unidadBahamas()
]
