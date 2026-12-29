// Tres recintos de Villa Santos, por sus plantas y alzados estimados.
// Ver alamedaCasas.md para el alcance de las imágenes y las direcciones.
// X, Z, giro hacia la calle, ancho y planta de OpenStreetMap.
import {cota} from './terreno.js'
const {cos,sin,atan2,ceil,hypot}=Math
const bahamas=[
 [-3306.5,-1125.4,1.104,19.4,751607561],
 [-3314.6,-1108.5,1.092,17.1,751607562]
]
const alcatraces=[
 [-3357.9,-1040.2,-.463,19.8,751615045],
 [-3342.4,-1058,1.117,32.2,751615046]
]
const sofia=[
 [-3375.6,-1046.2,-2.074,43,751625243],
 [-3357.5,-1071.8,-2.074,13.9,751625244]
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
 const ejes=i?[-13.416,-9.38,-5.65,-1.098,3.42,8.97,13.471]:[-7.53,-3.65,3.39,7.384]
 for(let j=0;j<4;j++){
  const y=j*3.12
  for(const [k,u] of ejes.entries()){
   const v=i&&u>6?5.484:z
   if(j&&k%3===1)balcon(u,y,v+.041,3.072,marfil,true)
   else hueco(u,y+1.612,v+.032,k%2?1.943:2.519,1.481,k%2?oscuro:vidrio,3,j===0)
   b(u,y+1.61,i?f-.035:u<0?-3.998:f-.044,1.846,1.472,.098,vidrio)
  }
  for(const s of [-1,1]){
   costado(x+s*(w*.5+.023),y+1.608,i?-2.945:.728,2.316,s)
   if(i)costado(s>0?15.998:6.297,y+1.629,3.18,1.792,s)
  }
  b(i?-4.82:x,y+2.968,z+.08,i?22.202:w,.11,.23,arena)
  if(i)b(11.13,y+2.968,5.537,9.671,.109,.223,arena)
 }
 const portal=i?-3.48:0
 b(portal,6.345,z+.061,1.911,12.27,.317,piedra)
 puerta(portal,z+.27,1.951,verde)
 for(let j=1;j<4;j++){
  const y=3.12*j+1.14
  hueco(portal,y,z+.251,1.571,1.954,oscuro,3)
  if(d.detalle)for(let k=-3;k<=3;k++)b(portal,y+.212*k,z+.457,1.691,.064,.218,cal)
 }
}

// El alzado corto se conserva con los dos niveles cartografiados. En el
// pabellón largo se respeta el escalón de la planta hacia la carrera 49D.
function bloqueSofia(d,p,i){
 const {b,balcon,hueco,costado,puerta}=alzado(d,p)
 const x=i?0:-1.035,w=i?13.722:40.88,z=i?5.339:5.596,f=i?-5.325:-5.581
 const h=i?6.24:12.48
 b(x,h/2-1,0,w,h+2,z-f,i?marfil:0xf3ead9)
 if(!i)b(20.32,5.24,-3.358,2.002,14.48,4.47,marfil)
 b(x,h+.045,0,w+.404,.194,z-f+.512,cal)
 const n=i?1:3,L=w/n
 for(let k=0;k<n;k++){
  const u=x+L*(k+.5-n/2)
  d.tejado(u,h+.143,0,L-.025,.947,z-f+.714,k%2?teja:0xad563b)
  puerta(u,z+.029,2.21,madera)
  for(const s of [-1,1]){
   const eje=u+s*2.924
   for(let j=0;j<(i?2:4);j++){
    const y=3.12*j
    if(j)balcon(eje,y,z+.021,3.354,cal,false)
    else hueco(eje,y+1.561,z+.022,2.274,1.442,oscuro,3,true)
    hueco(u+s*5.437,y+1.59,z+.028,1.29,1.493,vidrio,2,!j)
    b(eje,y+1.589,f-.031,2.235,1.478,.119,vidrio)
    if(j&&s>0)hueco(u,y+1.489,z+.024,1.426,1.686,oscuro,3)
    if(!j&&d.detalle)for(const k of [-1,1])d.viga(eje,2.816,z+.244,eje+k*1.376,2.45,z+.244,.057,ocre)
   }
   b(u+s*1.048,h/2,z+.145,.255,h,.473,arena)
  }
 }
 for(const s of [-1,1])for(let j=0;j<(i?2:4);j++){
  costado(x+s*(w*.5+.023),j*3.12+1.51,2.11,2.931,s)
  costado(!i&&s>0?21.35:x+s*(w*.5+.023),j*3.12+1.51,-3.291,1.961,s)
 }
}

// Las tres entradas se retranquean sobre su propio terreno. Mantener el
// límite de la caseta separado de las huellas de los apartamentos.
const punto=([x,z,a],u,v)=>[x+cos(a)*u+sin(a)*v,z-sin(a)*u+cos(a)*v]
function acceso(d,e,i,n,numero){
 const {b,hueco}=alzado(d,e),pintura=[arena,cal,marfil][i]
 const af=[0x4d685c,0x344a44,0x835434][i],fondo=[2.41,2.79,2.22][i]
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
   if(i===2&&d.detalle)d.tronco(u,2.087,-.092,.042,.008,.144,af)
  }
 }
 for(const x of [-3.19,-1.675,3.112])b(x,1.016,-.033,.283,2.677,.475,pintura)
 // La garita y el paño de letras se componen por separado.
 b(4.66,1.019,-fondo/2,3.02,3.178,fondo,pintura)
 b(4.66,2.676,-fondo/2,3.519,.214,fondo+.6,cal)
 if(i===2)d.tejado(4.66,2.783,-fondo/2,3.71,.552,fondo+.67,teja)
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
  if(d.detalle)d.esfera(u+.056,.781,.462,.071,.069,.071,i===2?0xd5896b:0xf6ebcc)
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
 d.adoquin(0,-3.19,5.83,8.22,i===2?0xb97b60:0xb79c80)
}


// Las líneas quedan por dentro de las parcelas. Algunos vértices del
// contorno OSM rozan la vía en los giros de las carreras 49D y 49E.
const cercas=[
 [[[-9.23,-.11],[-9.45,-4.32],[-12.89,-4.38],[-12.49,-48.31],[9.22,-49.63],[9.235,-.11]]],
 [[[-9.23,-.11],[-20.814,-.086],[-28.162,-2.941],[-33.11,-8.71],[-42.7,-27.19]],
  [[9.235,-.11],[33.71,-.078],[32.183,-23.47]]],
 [[[-9.23,-.11],[-28.77,-.106],[-38.143,-3.32],[-45.03,-7.324],[-49.616,-12.283],[-55.762,-23.118]],
  [[9.235,-.11],[18.021,-.103],[18.312,-21.454]]]
]
function tramos(e,i){
 return cercas[i].flatMap(r=>r.slice(1).map((p,j)=>{
  const [x,z]=punto(e,...r[j]),[u,v]=punto(e,...p),a=atan2(z-v,u-x)
  const t=sin(a)*.102,w=cos(a)*.102
  return {x,z,u,v,a,l:hypot(u-x,v-z),limite:[x+t,z+w,u+t,v+w,u-t,v-w,x-t,z-w]}
 }))
}
function cerrar(d,{x,z,u,v,a,l},i){
 const n=ceil(l/2.62),w=l/n,dx=(u-x)/n,dz=(v-z)/n,color=[verde,metal,madera][i]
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
 const f=[2.41,2.79,2.22][placa[0]]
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

export const alamedaCasas=[
 visita('alcatraces','Los Alcatraces','Calle 98A #49D-25',
  'https://www.piazzainmobiliaria.com/apartamento-en-arriendo-en-barranquilla-en-villa-santos-483',
  'Plantas y jardines descritos · Fachadas estimadas',814815364,alcatraces,alaAlcatraces,
  [-3337.28,-1043.881,1.134],[-2.9,12.576],[1,'Los Alcatraces','49D-25'],
  [[-3367.2,-1027.6,8.76],[-3355.3,-1020.7,7.51],[-3332.12,-1058.01,6.461],[-3353.12,-1060.13,5.375,1]]),
 visita('sofia-98b','Villa Sofía','Calle 98B #49D-18',
  'https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2024/09/res-0122-2010.pdf#page=2',
  'Dirección y plantas · Fachadas estimadas',814815365,sofia,bloqueSofia,
  [-3392.43,-1044.01,-2.036],[1.021,12.662],[2,'Villa Sofía','49D-18'],
  [[-3380.61,-1064.1,5.46,1],[-3368.11,-1076.46,6.13],[-3397.75,-1028.246,4.571,1]]),
 visita('bahamas','Unidad Residencial Bahamas','Acceso estimado por Carrera 49E',
  'https://www.openstreetmap.org/way/814815362',
  'Plantas del conjunto · Fachadas estimadas',814815362,bahamas,bloqueBahamas,
  [-3324.726,-1091.42,-.441],[-1.32,10.076],[0,'BAHAMAS',''],
  [[-3329.017,-1106.52,7.039],[-3324.4,-1119.78,5.718,1]])
]
