// Proaseo, carrera 64B #94-44. Ref. exterior y cruce de nomenclatura en
// source/barranquilla/norte/rioCasa64B.md. El frente gira con la parcela.
const {cos,sin}=Math
const X=-2073.4,Z=-2019.1,A=-.49627
const cal=0xf6f6f3,filo=0xd9d9d4,sombra=0xbdbbb4,vidrio=0x161d26,metal=0x302f30
const granito=0xbab5a9,porcelana=0xe3dfd2
const caja=d=>(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)

// El extremo posterior se estrecha y luego cambia el giro de su pared.
function volumen(d){
 const c=caja(d)
 c(3.758,2.83,.526,7.521,7.94,19.588,cal)
 c(-3.813,2.814,9.121,7.58,7.959,5.65,cal)
 c(7.419,2.806,-10.107,.2,7.963,1.849,cal)
 const borde=[[-7.548,6.352],[-3.545,5.351],[.089,.81],[-4.332,-7.202],[3.934,-11.799],[7.495,-11.016]]
 for(let i=1;i<borde.length;i++){
  const [x,z]=borde[i-1],[u,v]=borde[i]
  const w=Math.hypot(x-u,z-v),a=Math.atan2(z-v,u-x)
  d.caja((x+u)*.5,2.815,(z+v)*.5,w+.085,7.97,.186,a,cal)
  d.caja((x+u)*.5,6.762,(z+v)*.5,w+.109,.093,.244,a,filo)
 }
 // Remate de la cubierta en la parte quebrada de la planta.
 for(let i=0;i<76;i++){
  const z=-11.68+i*.239
  const l=z< -7.202?3.934-(z+11.799)*1.798:
   z<.81?-4.332+(z+7.202)*.552:
   z<5.351?.089-(z-.81)*.8:-3.545-(z-5.351)*3.999
  const r=z< -11.016?3.934+(z+11.799)*4.549:z< -9.149?7.489:.112
  if(r>l)c((l+r)*.5,6.674,z,r-l,.192,.244,cal)
 }
 c(.95,2.806,11.028,1.959,7.975,1.837,cal)
 c(6.036,2.814,11.018,2.968,7.96,1.856,cal)
 c(3.228,2.838,10.776,2.707,7.918,1.256,cal)
 // Cuerpo blanco suspendido sobre el umbral. Se ve el testero con reja.
 c(3.442,5.097,11.94,3.319,3.403,1.685,cal)
 c(3.446,6.759,11.956,3.453,.1,1.746,filo)
 c(-2.917,6.753,11.979,9.526,.107,.115,filo)
 c(6.319,6.753,11.979,2.471,.107,.115,filo)
 c(-7.596,6.754,8.955,.114,.104,6.061,filo)
 c(7.531,6.746,.493,.129,.121,23.031,filo)
}

function arco(d,x,y,z,w,h,oscuro){
 const c=caja(d)
 // Arco rebajado. Se combina la curva corta del dintel con un paño recto
 // para evitar que la altura total del ventanal altere la flecha.
 const tapa=Math.min(2.063,h*.672),base=y-h*.5,centro=y+(h-tapa)*.5
 for(const [an,f,t] of [[.217,.037,filo],[.137,.071,cal],[0,.088,oscuro]]){
  d.ventanaArco(x,centro+an*.211,z+f,w+an,tapa+an*.52,.059,t)
  c(x,(base+centro)*.5,z+f,w+an,centro-base,.058,t)
 }
 c(x,base-.062,z+.081,w+.17,.111,.256,cal)
}

function fachada(d){
 const c=caja(d)
 arco(d,.024,3.853,11.949,2.028,4.438,vidrio)
 arco(d,2.896,2.033,11.406,1.278,2.267,0x161819)
 arco(d,6.143,2.231,11.95,1.947,1.93,vidrio)
 c(3.192,3.345,12.229,.277,.049,.268,0xfff9dc)
 c(1.759,5.05,12.344,.089,.855,.625,vidrio)
 for(const s of [-1,1])c(1.712,5.05+.435*s,12.344,.197,.105,.742,cal)
 // Solo se alcanza a ver el borde de la placa azul a la izquierda.
 c(-2.714,4.044,11.989,1.676,.987,.092,0x2195ac)
 for(const y of [2.102,5.053]){
  c(-5.431,y,11.966,2.506,1.636,.109,0x3b4347)
  c(-5.431,y-.868,12.018,2.684,.102,.196,cal)
  d.perfiles(-5.431,y,12.041,2.51,1.647,.052,5,false,metal)
 }
 d.panel(1.525,2.997,11.975,0,.545,.385,'proaseo-9444',g=>{
  g.scale(5,1);g.textAlign='center';g.fillStyle='#22242b';g.font='bold 51px sans-serif'
  for(let i=0;i<5;i++)g.fillText('94-44'[i],32+35*i,51+i*15)
 })
 if(!d.detalle)return
 for(let i=-1;i<=1;i++)c(1.691,5.05,12.344+i*.158,.044,.864,.037,cal)
 c(1.694,5.128,12.344,.048,.043,.641,cal)
 for(let i=-6;i<=6;i++){
  const h=1.887-.237*(i/6)**2
  c(6.143+i*.147,1.284+h*.5,12.112,.038,h,.043,metal)
 }
 d.perfiles(6.143,2.076,12.117,1.931,1.525,.044,3,true,metal)
 // Cristal ahumado. El paño toma más luz junto al dintel.
 c(.024,5.276,12.071,1.947,.874,.016,0x29303d)
 c(.024,5.542,12.079,1.948,.313,.016,0x343949)
 for(const s of [-1,1])c(.024+s*.995,3.681,12.08,.054,4.122,.046,0x15171b)
 c(.024,4.159,12.088,1.994,.019,.018,0x282b39)
 c(3.312,2.023,11.552,.035,.347,.059,0x43423f)
 c(3.193,3.38,12.231,.365,.041,.352,0xb3b4b1)
 for(const s of [-1,1])for(const k of [-1,1])
  c(-2.714+s*.756,4.044+k*.421,12.046,.048,.048,.036,0xd6d8cf)
}

function jardin(d){
 const c=caja(d)
 // Escalonamiento del antejardín y murete de granito bajo la ventana.
 c(0,.291,15.774,15.16,.976,7.671,0xc4bcb0)
 c(.042,.914,12.308,2.488,1.278,.739,granito)
 c(.04,1.571,12.311,2.516,.067,.748,porcelana)
 c(-1.568,.696,12.262,.767,.794,.668,granito)
 c(-1.568,1.112,12.262,.805,.056,.691,porcelana)
 c(3.102,.794,11.924,3.14,.236,1.162,porcelana)
 c(3.101,.758,12.651,3.146,.133,.342,porcelana)
 // Las dos terrazas tienen un borde de piedra claro y alcorques blancos.
 for(const [x,z,w,f,y] of [[3.777,16.746,7.425,2.741,1.194],[5.737,13.679,3.508,2.643,1.315]]){
  c(x,.668,z,w,(y-.668)*2,f,granito)
  c(x,y,z,w+.031,.074,f+.031,porcelana)
  c(x,y+.039,z,w-.254,.066,f-.251,0x466627)
 }
 for(const [x,z,w,f,y] of [[1.477,16.722,1.535,1.638,1.282],[5.708,13.592,2.665,1.831,1.403]]){
  c(x,y,z,w,.066,f,porcelana)
  c(x,y+.031,z,w-.124,.049,f-.126,0xc5bdb0)
  if(d.detalle)for(let i=0;i<66;i++){
   const u=x+(w-.233)*.488*cos(i*6.837),v=z+(f-.231)*.488*sin(i*1.14)
   d.esfera(u,y+.046,v,.082,.039,.063,[0xf3f0ea,0xdad1bf,0xe1ddd2,0xbfb3a9][i%4])
  }
 }
 d.esfera(1.13,1.385,17.698,.263,.19,.196,0x9c8871)
 for(const [x,z,h] of [[1.476,16.685,7.997],[5.301,13.519,6.434],[5.941,13.218,5.973],[6.291,13.942,6.615]])
  d.arbol(x,z,h,'palma')
 if(!d.detalle)return
 for(let i=0;i<30;i++)for(let j=0;j<15;j++){
  const x=-7.25+i*.5,z=12.202+j*.492
  if((z<13&&x> -2)||(x>.05&&z>15.26&&z<18.18)||(x>3.931&&z<15.04))continue
  c(x,.784,z,.46,.027,.452,[0xb5634a,0xaa5a42,0x9f523d,0xb36651][(i*7+j*5+j*i)%4])
 }
}

function dibujar(d){
 d.orientar(X,Z,A)
 volumen(d)
 fachada(d)
 jardin(d)
 d.orientar()
}

export const rioCasa64B=[
 {id:'riomar-casa-64b-44',n:'Proaseo',dir:'Carrera 64B #94-44 · Altos de Riomar',
  pisosJuego:2,alturaJuego:6.8,x:-2089.564,z:-2000.484,a:.961,elevacion:-.112,radio:108,
  ocultar:[[X,Z]],dibujar,
  alcance:'Acceso, número, arcos, palmeras y jardineras vistos en foto de la sede. Altura, extremo izquierdo y fondo aproximados',
  edificio:{x:X,z:Z,h:6.8,ancho:15.125,encuadre:.68,nombre:'Proaseo'},
  fuente:'https://citymaps.com.co/servicio-de-limpieza/atlantico/proaseo-sas/'}
]
