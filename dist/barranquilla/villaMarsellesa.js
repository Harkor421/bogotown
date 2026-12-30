// La Marsellesa, Villa Santos. © colaboradores de OpenStreetMap, ODbL.
// Fachada histórica probable. Posición y límites en norte/villaMarsellesa.md.
import {cota} from './terreno.js'
const X=-3354.565,Z=-898.716,A=Math.atan2(6.3,-13.1),C=Math.cos(A),S=Math.sin(A)
const pos=(u,v)=>[X+C*u+S*v,Z-S*u+C*v]
const rect=(l,r,a,b)=>[...pos(l,a),...pos(r,a),...pos(r,b),...pos(l,b)]
const piedra=0xe9e3d9,cal=0xfff9ed,sombra=0xb5ada4,oscuro=0x384345,
 humo=0x506064,metal=0xf8f5e9,oro=0xb9955f,ambar=0xffdaa0

// Se omiten los teléfonos del panel. Solo se rotula la casa y su uso.
function medallon(g){
 g.save()
 g.scale(8,1)
 g.strokeStyle='#916736'
 g.lineWidth=3
 g.beginPath()
 g.arc(64,64,59,0,Math.PI*2)
 g.stroke()
 g.fillStyle='#81572e'
 g.font='68px Georgia,serif'
 g.fillText('L',29,75)
 g.fillText('M',42,98)
 g.restore()
}
function nombre(g){
 g.fillStyle='#5f4731'
 g.textAlign='center'
 g.font='italic bold 114px Georgia,serif'
 g.fillText('La Marsellesa',512,94,974)
}
function uso(g){
 g.fillStyle='#6c5139'
 g.textAlign='center'
 g.font='98px Georgia,serif'
 g.fillText('Casa de Eventos',512,88,934)
}
function frente(d){
 d.orientar(X,Z,A)
 const base=cota(X,Z),y=(u,v)=>cota(...pos(u,v))-base
 const b=(u,h,v,w,k,f,t=piedra)=>d.caja(u,h,v,w,k,f,0,t)
 const arco=(u,h,v,w,k,f,t)=>d.ventanaArco(u,h,v,w,k,f,t)
 // La planta termina en la medianera. Se deja la pieza posterior 751630087.
 b(0,2.739,-.528,14.44,6.968,7.193)
 b(0,6.297,-.384,14.52,.151,7.463,cal)
 b(0,6.425,-.384,14.455,.113,7.391,sombra)
 b(0,1.283,3.627,14.42,3.642,1.12)
 b(2.283,4.598,3.634,9.848,3.293,1.186)
 b(-6.924,4.699,3.595,.536,3.325,1.119)
 for(const s of [-1,1])for(const u of [-2.37,.587]){
  d.caja(7.227*s,4.717,u,1.314,1.483,.11,s*Math.PI/2,cal)
  d.caja(7.25*s,4.73,u,1.15,1.343,.096,s*Math.PI/2,humo)
 }
 // Balcón de la izquierda y celosía de rombos.
 b(-4.65,3.047,3.737,4.17,.234,1.57,cal)
 b(-4.65,6.207,3.955,4.95,.249,1.85,cal)
 b(-4.65,6.337,3.948,5.12,.069,1.909,sombra)
 b(-4.593,4.239,3.127,3.441,2.198,.17,oscuro)
 for(const u of [-5.637,-4.592,-3.547]){
  b(u,4.248,3.233,1.027,2.199,.087,cal)
  b(u,4.243,3.285,.923,2.055,.048,humo)
  if(d.detalle)b(u,5.019,3.318,.919,.052,.046,cal)
 }
 for(const h of [3.223,4.028])b(-4.655,h,4.411,4.245,.124,.205,cal)
 for(const x of [-6.623,-2.7])b(x,3.639,4.404,.195,.806,.206,cal)
 for(let j=0;j<5;j++){
  const x=-6.16+j*.75
  for(const s of [-1,1])for(const t of [-1,1])
   d.viga(x,3.628+t*.362,4.425,x+s*.379,3.628,4.425,.05,cal)
 }
 for(const u of [-6.192,-4.669,-3.147]){
  b(u,1.55,4.216,1.466,1.929,.124,cal)
  b(u,1.547,4.269,1.317,1.759,.117,humo)
  d.perfiles(u,1.559,4.349,1.249,1.754,.052,3,false,cal)
  if(d.detalle)b(u,2.018,4.344,1.351,.048,.052,cal)
 }
 // Puerta de dos hojas con vidrio esmerilado y paños laterales.
 b(.07,1.345,4.28,3.552,2.702,.233,sombra)
 for(const s of [-1,1]){
  const u=.07+s*.491
  b(u,1.355,4.387,.975,2.627,.117,cal)
  arco(u,1.389,4.456,.797,2.188,.047,0x728687)
  arco(u,1.208,4.49,.492,1.977,.043,piedra)
  b(.07+s*1.291,1.358,4.379,.613,2.615,.117,cal)
  b(.07+s*1.291,1.396,4.442,.482,2.352,.065,0x748585)
  if(d.detalle){
   for(const h of [.579,1.928])b(.07+s*.904,h,4.517,1.585,.054,.041,cal)
   const p=.07+s*.109
   d.viga(p,1.067,4.61,p,1.565,4.61,.029,oro)
   for(const h of [1.061,1.578])b(p,h,4.523,.084,.086,.192,oro)
  }
  const p=.07+s*1.977
  b(p,2.509,4.298,.163,.347,.204,oscuro)
  d.esfera(p,2.36,4.476,.176,.141,.176,ambar)
  d.tronco(p,2.458,4.475,.209,.154,.093,oscuro)
  d.esfera(p,2.216,4.476,.038,.05,.038,oscuro)
 }
 // Testero y mirador curvo. Las juntas se orientan según la curva del vuelo.
 b(.07,4.699,4.224,5.455,3.407,.213)
 for(const s of [-1,1]){
  d.viga(.07,7.332,4.412,.07+s*2.934,6.233,4.412,.139,cal)
  if(d.detalle)d.viga(.07,7.131,4.431,.07+s*2.74,6.109,4.431,.044,sombra)
 }
 d.orientar(...pos(.07,3.935),A+Math.PI/2)
 d.tejado(0,6.249,0,1.013,1.084,5.658,piedra,true)
 d.orientar(X,Z,A)
 arco(.07,4.964,4.38,2.128,2.493,.174,cal)
 arco(.07,4.937,4.449,1.862,2.222,.098,oscuro)
 d.perfiles(.07,4.877,4.524,1.866,2.075,.078,5,false,cal)
 b(.07,5.44,4.524,1.837,.081,.086,cal)
 for(let j=-3;j<=3;j++){
  const u=.07+j*.36,v=4.893-.376*(j/3)**2,a=Math.atan(.232*j)
  b(u,3.461,4.455,.386,.829,.552)
  d.caja(u,3.461,v,.401/Math.cos(a),.838,.358,a,piedra)
  d.caja(u,3.907,v,.434/Math.cos(a),.113,.452,a,cal)
  if(d.detalle){
   d.caja(u,3.092,v,.418/Math.cos(a),.072,.39,a,cal)
   d.caja(u,3.824,v,.411/Math.cos(a),.028,.398,a,cal)
   d.caja(u,3.493,v,.402/Math.cos(a),.009,.365,a,sombra)
  }
 }
 // Arco de doble moldura con rótulo a la derecha.
 b(4.396,3.373,4.367,3.27,6.784,.459)
 b(4.396,6.827,4.145,3.557,.183,1.119,cal)
 b(4.396,6.972,4.182,2.954,.138,.982,piedra)
 const panel=4.396
 for(const [v,w,h,t] of [[4.65,2.947,5.073,sombra],[4.726,2.852,4.996,cal],[4.803,2.661,4.914,ambar],[4.867,2.561,4.857,0xc3ced0]])
  arco(panel,h*.5-.075,v,w,h,.112,t)
 d.esfera(panel,5.742,4.604,.298,.298,.081,sombra)
 d.esfera(panel,5.742,4.67,.211,.211,.068,oscuro)
 d.panel(panel,4.154,4.938,0,.537,.537,'marsellesa-lm',medallon)
 d.panel(panel,3.494,4.938,0,2.329,.355,'marsellesa',nombre)
 d.panel(panel,3.181,4.938,0,1.687,.225,'marsellesa-uso',uso)
 if(d.detalle){
  for(const h of [2.925,3.778]){
   b(panel,h,4.947,2.077,.018,.026,oro)
   for(const s of [-1,1])d.esfera(panel+s*.089,h,4.947,.074,.04,.027,oro)
  }
  for(let j=0;j<6;j++){
   const h=.475+j*.439
   for(const u of [-2.11,2.25])b(u,h,4.193,.82,.012,.032,sombra)
  }
  for(const u of [-6.965,-2.479,2.587,6.79])b(u,4.61,4.245,.246,3.391,.342,cal)
 }
 // Acceso pavimentado, verja, setos y jardinera de la acera.
 d.adoquin(.07,7.91,3.473,7.471,0xd1c3af)
 for(let i=0;i<3;i++)b(.07,-.223-i*.077,4.62+.32*i,3.345,.469,.363,cal)
 for(const [l,r] of [[-7.21,-1.641],[1.789,7.164]]){
  const u=(l+r)*.5,w=r-l,h=y(u,8.844)
  b(u,h-.121,8.844,w,.487,.194,metal)
  for(const k of [.308,1.535,1.813])b(u,h+k,8.844,w,.063,.089,metal)
  for(const s of [-1,1]){
   const a=u+s*w*.25
   d.verja(a,h+1.067,8.835,w*.497,1.812,.043,0,metal)
   if(d.detalle){
    for(let j=0;j<22;j+=2)d.tronco(a+(j/21-.5)*w*.497,h+2.024,8.835,.043,.01,.164,metal)
   }else for(let j=-3;j<=3;j++)b(a+j*w/14,h+1.046,8.835,.045,1.793,.039,metal)
  }
  for(const x of [l,u,r]){
   b(x,h+.982,8.844,.125,2.192,.129,metal)
   d.esfera(x,h+2.129,8.844,.071,.094,.071,oro)
  }
  b(u,h+.174,8.017,w-.097,.487,.936,0x38522a)
  for(let j=0;j<7;j++){
   const a=l+(j+.5)*w/7
   d.esfera(a,h+.383,8.09,.448,.205,.422,j%2?0x547431:0x516633)
  }
 }
 for(const [l,r] of [[-5.89,-1.93],[2.17,6.471]]){
  const u=.5*(l+r),h=y(u,10.629),w=r-l
  b(u,h-.026,10.629,w,.303,1.159,cal)
  b(u,h+.117,10.629,w-.14,.082,.999,0x4e652e)
  if(u<0){
   d.tronco(-2.982,h+.546,10.629,.235,.151,.843,0x574126)
   for(let j=-1;j<=1;j++)d.mata(-2.982+j*.239,h+.684,10.629,j?1.073:1.269,j*1.21,j?0x375327:0x4c6c36)
  }else{
   for(let j=-3;j<=3;j++){
    d.esfera(u+j*.47,h+.413,10.629,.421,.293,.385,j%2?0x456322:0x365222)
    if(d.detalle)d.racimo(u+j*.47,h+.463,10.88,.422,.448*j,0xc44839)
   }
  }
 }
 d.orientar()
}

function vista(vista,nombre,u,v,p,q,inclinacion,campo,encuadre){
 const [x,z]=pos(u,v),[m,n]=pos(p,q)
 return {vista,nombre,origen:[x,z],ojo:[x,1.65,z],rumbo:Math.atan2(m-x,z-n),inclinacion,campo,encuadre}
}
const calle=vista('calle','Fachada y jardines',-5.3,20.436,.15,4.75,-.159,43,.559)
export const villaMarsellesa=[{
 id:'villa-marsellesa',n:'La Marsellesa · Casa de Eventos',dir:'Carrera 49C #98-27',
 fuente:'https://evendo.com/locations/colombia/barranquilla/landmark/the-marseillaise-house-events',
 alcance:'Acceso, mirador y jardín según dos vistas. Sede probable. El costado izquierdo y las alturas son estimados.',
 pisosJuego:2,alturaJuego:7.471,radio:93,
 x:calle.ojo[0],z:calle.ojo[2],a:calle.rumbo,elevacion:calle.inclinacion,
 perspectivas:[calle,vista('puerta','Puerta y arco',.167,11.238,2.208,4.596,-.149,49,.724)],
 solidos:[rect(-7.28,-1.574,8.76,8.918),rect(1.722,7.23,8.76,8.918),
  rect(-5.89,-1.93,10.049,11.209),rect(2.17,6.471,10.049,11.209),
  rect(2.76,6.031,4.073,4.925),rect(-1.651,1.791,4.086,4.524)],
 altosSolidos:[2.225,2.225,1.9,.77,7.471,2.719],alto:7.471,
 ocultar:[[X,Z]],dibujar:frente
}]
