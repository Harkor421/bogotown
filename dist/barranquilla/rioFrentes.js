// Riomar. El eje +Z de los dos frentes apunta a la carrera 58.
// Referencias, ubicación y partes interpretadas en norte/rioFrentes.md.
const {sin,cos,atan2,hypot,PI}=Math
const blanco=0xf5f4ee,hueso=0xe6e3d8,metal=0x2d3032,verde=0x2e4850,azul=0x5b7d8b

function herramientas(d){
 const caja=(x,y,z,w,h,l,c,a=0)=>d.caja(x,y,z,w,h,l,a,c)
 function vano(x,y,z,w,h,n,c,borde){
  caja(x,y,z,w,h,.113,c)
  if(!d.detalle)return
  for(let k=0;k<=n;k++)caja(x+w*(k/n-.5),y,z+.071,.052,h,.051,borde)
  for(const s of [-1,1])caja(x,y+s*h*.5,z+.075,w+.051,.052,.07,borde)
 }
 function seto(x,y,z,w){
  if(!d.detalle){
   caja(x,y,z,w,.506,.63,0x517237)
   return
  }
  const n=Math.ceil(w*3.23)
  for(let k=0;k<n;k++){
   const u=x+w*((k+.5)/n-.5)
   d.esfera(u,y+.051*sin(17*k+x),z,.241,.273,.344,k%4?0x59762d:0x819c38)
  }
 }
 return {caja,vano,seto}
}

function ventanal(d){
 d.orientar(-1880.7,-1351.6,2.468)
 const {caja,vano,seto}=herramientas(d)
 const tiza=0xf9f9f7,caliza=0xd1b99b,aluminio=0xdce1e2
 caja(0,2.6,-.861,16.26,7.2,26.963,blanco)
 caja(0,2.589,12.873,16.282,7.114,.627,hueso)
 // Ventanal de doble ancho, montantes blancos y travesaños asimétricos.
 for(const [x,w,n] of [[-5.747,3.376,3],[-.813,5.256,5],[5.823,3.607,3]]){
  vano(x,1.914,13.22,w,2.748,n,verde,tiza)
  for(const y of [1.316,2.574])caja(x,y,13.321,w,.059,.061,tiza)
  vano(x,4.731,13.212,w,1.643,n,azul,aluminio)
  caja(x,3.904,13.36,w+.179,.109,.392,blanco)
 }
 for(const [x,w] of [[-7.804,.738],[-3.773,.544],[2.569,1.351],[7.904,.524]]){
  caja(x,2.88,13.77,w,6.487,1.362,tiza)
 }
 caja(3.606,2.857,13.639,.844,6.518,1.034,blanco)
 caja(-.013,3.584,13.791,16.34,.51,1.47,blanco)
 caja(-.011,6.01,13.712,16.32,.399,1.423,tiza)
 caja(0,.025,13.754,16.326,.949,1.342,hueso)
 caja(.015,6.162,.034,16.393,.076,28.878,blanco)
 for(const s of [-1,1])for(const z of [-9,-2,5]){
  for(const y of [1.965,4.706])caja(s*8.148,y,z,.083,1.578,2.31,verde)
 }
 for(let k=0;k<6;k++){
  const y=.472-k*.148
  caja(-.849,y-.451,14.582+k*.311,3.103,.9,.317,caliza)
  if(d.detalle)caja(-.849,y-.027,14.743+k*.311,3.152,.052,.053,hueso)
 }
 d.adoquin(-.849,18.149,2.913,3.755,caliza)
 d.adoquin(5.564,17.551,4.416,5.796,0xdfd9ce)
 // Un zócalo bajo vuelve en arco junto al machón derecho del acceso.
 // Los barrotes del portón llegan hasta el pavimento.
 function tramo(x,z,u,v,puerta=false){
  const l=hypot(u-x,v-z),r=atan2(z-v,u-x),a=(x+u)*.5,b=(z+v)*.5
  if(!puerta)caja(a,-.41,b,l+.033,1.009,.243,tiza,r)
  for(const y of [puerta?-.386:.211,1.564,1.743])caja(a,y,b,l+.017,.048,.074,aluminio,r)
  const n=Math.ceil(l/(d.detalle?.138:.415))
  for(let k=0;k<n;k++){
   const t=(k+.5)/n,m=x+(u-x)*t,p=z+(v-z)*t
   caja(m,puerta?.672:.995,p,.04,puerta?2.323:1.753,.042,blanco,r)
   if(d.detalle)d.tronco(m,1.923,p,.045,.009,.117,blanco)
  }
 }
 tramo(-8.061,19.393,-2.301,19.393)
 tramo(-2.301,19.393,.593,19.393,true)
 tramo(.593,19.393,2.164,19.393)
 for(const x of [-2.301,-.851,.593])caja(x,.671,19.417,.098,2.432,.112,blanco)
 const n=d.detalle?12:4
 for(let k=0;k<n;k++){
  const a=PI*k/(2*n),b=PI*(k+1)/(2*n)
  tramo(2.164+sin(a),18.393+cos(a),2.164+sin(b),18.393+cos(b))
 }
 tramo(3.164,18.393,3.164,14.204)
 caja(3.201,-.174,16.208,.512,1.37,1.268,tiza)
 caja(5.861,.167,14.634,3.986,.993,.633,blanco)
 seto(5.861,.749,14.623,3.862)
 seto(-5.279,.113,18.879,5.16)
 seto(1.781,.071,18.768,2.107)
 for(const [x,z,h] of [[-5.728,17.194,6.507],[2.199,17.105,6.913]]){
  d.tronco(x,-.433,z,.56,.56,.891,blanco)
  d.tronco(x,.028,z,.523,.523,.06,0x65503e)
  d.arbol(x,z,h,'palma')
 }
 if(d.detalle){
  d.esfera(.994,-.079,19.967,.538,.517,.491,0x769035)
  for(let k=0;k<16;k++){
   const r=2.4*k
   d.esfera(.994+.414*cos(r),.059+.209*sin(k),19.96+.391*sin(r),.081,.079,.084,k%3?0xb53535:0xe4785c)
  }
 }
 d.orientar()
}

// Esquina de la calle 84. El testero diagonal tiene su propia dirección,
// independiente del eje de las vitrinas sobre la carrera.
function catalunya(d){
 d.orientar(-1358.5,-1061.4,2.72)
 const {caja,vano}=herramientas(d)
 const marfil=0xf0ede6,gris=0x8c8b89,bronce=0xad8861,pizarra=0x394754
 const esquina=atan2(28.02,13.32),cs=cos(esquina),sn=sin(esquina)
 const chaflan=(u,y,v,w,h,l,c)=>caja(17.922+cs*u+sn*v,y,.018-sn*u+cs*v,w,h,l,c,esquina)
 caja(-6.59,5.74,-3.244,35.55,13.48,21.287,marfil)
 caja(-12.383,5.724,10.588,24.11,13.448,6.516,marfil)
 caja(5.428,7.906,10.573,11.698,9.124,6.548,marfil)
 // Los cantos del lado oblicuo cierran el volumen escalonado interior.
 const n=18
 for(let k=0;k<n;k++){
  const w=12.54-12.834*k/n
  caja(11.151+w*.5,5.718,-13.866+27*(k+.5)/n,w,13.436,27/n+.011,marfil)
 }
 chaflan(0,5.705,-.457,30.978,13.426,.876,hueso)
 for(const [y,h] of [[1.626,2.969],[4.957,2.404],[8.005,2.204],[10.884,1.911]]){
  for(let k=-2;k<=2;k++){
   chaflan(k*5.971,y,.021,5.624,h,.094,pizarra)
   if(d.detalle)for(const s of [-1,0,1])chaflan(k*5.971+s*1.397,y,.087,.062,h,.075,gris)
  }
  for(let k=0;k<(y<2?4:6);k++)vano(-21.356+5.915*k,y,13.868,5.598,h,4,pizarra,gris)
  for(const z of [-10.378,-3.542,3.295,10.138])caja(-24.424,y,z,.161,h*.85,5.461,azul)
  for(let k=-2;k<=2;k++)caja(k*8.797,y,-13.929,7.615,h*.74,.142,azul)
 }
 for(const y of [3.433,6.577,9.462,12.336]){
  caja(-6.598,y,13.955,35.914,.275,.701,blanco)
  chaflan(0,y,.018,31.116,.269,.637,blanco)
 }
 caja(5.441,-.546,10.833,11.724,.958,6.885,0xa18877)
 d.adoquin(5.441,10.833,11.692,6.841,0xb19e8e,-.043)
 if(!d.detalle){
  vano(5.379,1.592,10.422,11.364,3.301,3,verde,hueso)
 }
 // Lona recogida entre perfiles metálicos. Cada paño tiene su propia
 // flecha y la altura va cambiando hacia la acera.
 const pliegues=d.detalle?36:6
 for(let k=0;k<pliegues;k++){
  const t=(k+.5)/pliegues
  caja(5.452,3.176-.384*t-.054*sin(PI*6*t)**2,10.483+t*3.783,11.685,.096,3.783/pliegues+.009,k%6===0?0xb7a38f:0xe4d2b7)
 }
 for(const x of [-.311,5.421,11.218]){
  caja(x,1.604,10.392,.156,3.544,.157,metal)
  d.viga(x,3.173,10.382,x,2.754,14.218,.064,metal)
  d.viga(x,2.245,10.412,x,2.976,11.645,.052,metal)
 }
 caja(5.443,2.763,14.239,11.726,.166,.169,metal)
 caja(5.449,.882,14.181,11.694,.047,.049,metal)
 for(let k=0;k<8;k++)caja(-.254+k*1.622,.417,14.182,.037,.952,.039,metal)
 if(!d.detalle){d.orientar();return}
 for(const x of [.711,3.617,6.546,9.476]){
  d.tronco(x,3.313,9.188,.122,.122,.075,bronce)
  d.tronco(x,3.265,9.188,.102,.102,.029,0xffebbe)
 }
 // Tableros de madera, tubo negro, cojines y dos cruces en cada sofá.
 const lino=0xe7bd92,madera=0xae7748,turquesa=0x23737c,rosa=0xe590a0
 function mesa(x,z,l,c){
  caja(x,.703,z,l,.068,.643,c)
  for(const y of [.017,.64])d.tronco(x,y,z,.234,.234,.039,metal)
  for(let k=0;k<7;k++){
   const a=k*2*PI/7
   d.tronco(x+.212*cos(a),.335,z+.212*sin(a),.012,.012,.633,metal)
  }
 }
 for(const x of [1.229,4.109,7.036,9.809]){
  caja(x,.293,13.678,1.794,.093,.681,metal)
  for(const s of [-1,0,1]){
   caja(x+.58*s,.407,13.622,.565,.167,.591,lino)
   caja(x+.58*s,.683,13.886,.564,.553,.147,lino)
   caja(x+.58*s,.599,13.722,.351,.277,.172,0xd8a87e)
  }
  for(const s of [-1,1]){
   const u=x+.883*s
   caja(u,.689,13.665,.049,.042,.747,metal)
   for(const t of [-1,1]){
    caja(u,.327,13.665+t*.353,.047,.746,.046,metal)
    d.viga(u,.019,13.665+t*.341,u,.687,13.665-t*.341,.017,metal)
   }
  }
  mesa(x,12.811,1.681,madera)
  for(let k=0;k<6;k++)caja(x,.742,12.811+.094*(k-2.5),1.674,.009,.086,k%2?0xbd8751:0xae714b)
 }
 for(const x of [2.669,5.592,8.461]){
  caja(x,.329,13.604,.659,.732,.679,metal)
  for(let k=0;k<15;k++){
   const a=k*2.4,r=.264+.128*cos(3*k)
   d.viga(x,.681,13.604,x+r*cos(a),1.39+.38*sin(4*k),13.604+r*sin(a),.029,k%2?0x546e2d:0x365834)
  }
 }
 // El interior visible entre columnas es una franja de tres metros.
 // El banco, las rosas y el texto se mantienen detrás de las mesas.
 caja(7.394,1.655,7.462,6.524,2.884,.115,0x264834)
 for(let j=0;j<10;j++)for(let k=0;k<22;k++){
  const u=4.41+.284*k+.051*sin(31*j+k),y=.431+.258*j+.074*sin(k+3*j)
  if(y>1.486&&y<2.067&&u>5.693&&u<9.078)continue
  d.esfera(u,y,7.549,.117,.113,.081,[0xf2bbb3,0xcd5263,0xee93a5,0xf0e2c3][(k+3*j)%4])
 }
 d.panel(7.387,1.781,7.615,0,3.109,.411,'flores-mimi-84',g=>{
  g.font='italic bold 95px Georgia';g.fillStyle='#fffde4';g.textAlign='center'
  g.fillText('Amor a primer bite',512,96,988)
 })
 caja(7.412,.279,7.991,6.351,.553,.678,0x225a4e)
 for(let k=0;k<37;k++)caja(4.362+.169*k,.768,7.728,.156,.701,.165,0x235b50)
 for(const x of [1.111,3.296,5.663,7.574,9.654]){
  mesa(x,8.841,1.185,marfil)
  for(const s of [-1,1]){
   const u=x+.304*s,z=9.421,c=s===1?turquesa:rosa
   caja(u,.417,z,.522,.127,.48,c)
   caja(u,.665,z+.231,.519,.487,.103,c)
   for(const a of [-1,1])for(const b of [-1,1])d.tronco(u+a*.216,.164,z+b*.209,.014,.014,.432,bronce)
  }
 }
 // Copa de flores que se prolonga bajo el cielo raso de la cafetería.
 for(let k=0;k<6;k++){
  const a=k*2.4,x=2.249+.127*cos(a),z=8.722+.128*sin(a)
  d.viga(x,0,z,x+.539*cos(a),2.923,z+.506*sin(a),.091,0x755039)
 }
 for(let k=0;k<56;k++){
  const a=k*2.4,r=.381+k*.035
  d.esfera(2.263+r*cos(a),2.839+.187*sin(k*4),8.766+.588*r*sin(a),.435,.379,.366,k%3?0xf5c8c1:0xda9194)
 }
 d.orientar()
}

export const rioFrentes=[
 {id:'riomar-ventanal-58',alturaJuego:6.2,pisosJuego:2,n:'Ventanal de la carrera 58',dir:'Carrera 58 · Frente al #86-30 · Riomar',
  x:-1862.55,z:-1374.34,a:-2.468,elevacion:-.072,radio:106,
  ocultar:[[-1880.7,-1351.6]],dibujar:ventanal,alcance:'Ventanal, escalinata y reja curva vistos desde la acera opuesta',
  fuente:'https://www.saesas.gov.co/transparencia-y-acceso-a-la-informacion-publica/5-tramites-y-servicios/arriendos/arrendamientos/casa-040-136825'},
 {id:'riomar-catalunya',n:'Plaza Catalunya · Mimi',dir:'Carrera 58 #82-79 · Esquina de la calle 84 · Riomar',
  x:-1356.55,z:-1087.73,a:-2.813,elevacion:-.078,radio:116,
  ocultar:[[-1358.5,-1061.4]],dibujar:catalunya,alcance:'Terraza de Mimi y primera franja del café',
  edificio:{x:-1358.5,z:-1061.4,h:12.48,ancho:42.6,encuadre:.567,nombre:'Plaza Catalunya'},
  fuente:'https://cl.theinformationspot.com/c/barranquilla/restaurante/mimi-restaurante-pasteler%C3%ADa'}
]
