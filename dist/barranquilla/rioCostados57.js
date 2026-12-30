// Los dos márgenes de las fotos de Portarossa. Dimensiones, fuentes y
// límites de atribución en norte/rioCostados57.md.
const {sin,cos,atan2,PI}=Math
const A=2.803304,maya=[-2370.7,-1660],paris=[-2419.3,-1675.2]
const yeso=0xf0e8d6,gris=0xd6d5ce,carbon=0x242126,bronce=0x52463b,
      cal=0xf4f1e9,azul=0x2b3e47,oscuro=0x21252c,arcilla=0xae6745,arena=0xddbc8d
function local(d,o){
 d.orientar(...o,A)
 return (x,y,z,w,h,l,t,a=0)=>d.caja(x,y,z,w,h,l,a,t)
}
function paño(d,c,x,y,z,w,h,t,a=0){
 const f=(u,v,l,b,k,p,color)=>c(x+cos(a)*u+sin(a)*l,y+v,z-sin(a)*u+cos(a)*l,b,k,p,color,a)
 f(0,0,0,w+.108,h+.115,.12,carbon)
 f(0,0,.081,w,h,.064,t)
 if(!d.detalle)return
 const n=Math.ceil(w/1.067)
 for(let i=1;i<n;i++)f(w*(i/n-.5),0,.127,.037,h,.045,bronce)
 f(0,-h*.5-.069,.058,w+.198,.081,.213,gris)
 d.cristalClaro(x+.161*sin(a),y,z+.161*cos(a),w-.018,h-.019,.016,0xa0b5ba,a)
}

// El extremo que asoma sobre el muro de Portarossa tiene tres vuelos
// redondos bajo un alero curvo. El pasamanos sigue el mismo arco.
function balcones(d,c){
 const x=12.177,z=10.481,r=1.553,n=d.detalle?16:8
 function arco(y,corona){
  for(let j=0;j<n;j++){
   const a0=PI*(j/n-.5),a1=PI*((j+1)/n-.5),a=(a0+a1)/2
   const u=sin(a),v=cos(a),w=2*r*Math.tan((a1-a0)*.5)+.013
   c(x+u*.77,y,z+v*.77,w,.294,1.562,yeso,a)
   c(x+u*r,y+.109,z+v*r,w,.121,.11,cal,a)
   if(corona){c(x+u*r,y+.225,z+v*r,w,.133,.111,bronce,a);continue}
   function barra(h,t,k,b){d.viga(x+r*sin(a0),y+h,z+r*cos(a0),x+r*sin(a1),y+t,z+r*cos(a1),k,b)}
   barra(1.068,1.068,.036,carbon)
   if(d.detalle){
    barra(.298,.298,.023,carbon)
    barra(.303,1.054,.018,bronce)
    barra(1.054,.303,.018,bronce)
    d.viga(x+r*u,y+.151,z+r*v,x+r*u,y+1.073,z+r*v,.021,carbon)
   }
  }
 }
 for(let i=0;i<3;i++){
  const y=6.12+i*3.071
  paño(d,c,x,y+1.342,z-.019,2.889,2.331,oscuro)
  arco(y,false)
 }
 arco(15.333,true)
 c(14.006,8.933,10.876,.322,13.155,2.494,arena)
 c(14.172,1.082,10.169,.189,4.271,3.937,0x545050)
 c(14.172,3.261,10.169,.231,.127,3.952,gris)
 c(10.123,8.411,10.877,.932,14.163,2.428,cal)
}

// El paño de vidrio oscuro a la izquierda de la pilastra gira hacia
// el frente. Las fajas claras separan los grupos de vidrios verticales.
function curva(d,c){
 const x=6.986,z=10.543,r=1.438,n=d.detalle?12:7
 for(let j=0;j<n;j++){
  const a=PI*(j+.5-n/2)/n,s=sin(a),k=cos(a),w=2*r*Math.tan(PI/(2*n))+.013
  const f=(y,h,l,t,b=.14)=>c(x+s*l,y,z+k*l,w,h,b,t,a)
  f(8.474,13.621,r,0x293638)
  if(d.detalle){
   c(x+s*(r+.092),8.476,z+k*(r+.092),.061,13.59,.076,0x879491,a)
   for(let i=0;i<16;i++)f(2.138+i*.824,.034,r+.079,0x445256,.035)
  }
  for(let i=0;i<5;i++)f(3.012+i*3.045,.371,r+.092,yeso)
  f(15.369,.364,r+.108,cal,.225)
 }
 c(x,8.295,z,2.923,14.384,.494,oscuro)
}
function alaMaya(d){
 const c=local(d,maya),alabastro=0xe6dcc8
 // El corte de la planta hacia la calle deja dos sectores de distinto
 // ancho. No se pasa la curva observada al ala de la izquierda.
 c(-1.452,7.054,-3.258,30.884,17.092,8.315,alabastro)
 c(-6.453,6.903,-9.746,21.069,16.787,4.652,alabastro)
 c(11.136,6.906,-9.787,11.486,16.789,4.75,alabastro)
 c(15.418,6.91,-4.964,2.917,16.741,5.065,alabastro)
 c(-8.408,6.904,3.684,13.864,16.786,5.593,alabastro)
 c(-8.854,6.874,7.371,12.956,16.803,1.859,alabastro)
 c(-8.678,6.897,10.109,10.363,16.761,3.682,alabastro)
 c(-13.86,6.858,9.81,1.681,16.766,3.973,alabastro,.387)
 c(-3.428,6.877,10.445,1.612,16.751,2.937,alabastro,-.521)
 c(6.241,6.915,3.261,11.174,16.791,4.797,alabastro)
 c(12.968,6.84,1.247,2.022,16.797,.75,alabastro)
 c(12.923,6.81,4.707,2.147,16.726,2.125,alabastro)
 c(8.967,6.896,8.046,9.919,16.785,4.766,arcilla)
 c(2.883,6.833,6.195,2.053,16.733,4.354,arcilla,.846)
 c(3.199,6.84,10.911,2.02,16.791,4.467,arcilla,-.638)
 c(4.164,6.834,11.199,2.454,16.752,1.627,arcilla)
 c(-8.678,15.396,9.285,10.452,.231,5.437,gris)
 c(8.883,15.422,9.983,9.991,.346,1.321,gris)
 for(let i=0;i<5;i++){
  const y=1.69+3.061*i
  for(let u of [-12.203,-8.727,-5.155])paño(d,c,u,y,11.964,2.215,1.545,azul)
  for(const u of [-14.613,-9.427,-4.053,.969])paño(d,c,u,y,-12.085,2.151,1.515,azul,PI)
  for(const u of [7.935,13.867])paño(d,c,u,y,-12.174,2.197,1.461,azul,PI)
  for(let z of [-10.31,-6.69,-3.187])paño(d,c,-17,y,z,1.671,1.426,azul,-PI/2)
  for(let z of [-9.789,-4.812])paño(d,c,16.883,y,z,1.762,1.394,azul,PI/2)
  paño(d,c,13.983,y,4.732,1.538,1.413,oscuro,PI/2)
  paño(d,c,4.637,y,12.026,1.1,1.828,oscuro)
  if(i<2)paño(d,c,12.26,y,10.454,2.779,1.696,oscuro)
  if(i>0)paño(d,c,8.997,y,10.454,1.077,1.779,oscuro)
 }
 curva(d,c)
 balcones(d,c)
 // Se conserva el entrante. No se atribuyen números ni rótulos a los accesos.
 paño(d,c,-.311,1.211,.955,1.687,2.478,oscuro)
 c(-.327,2.756,4.059,1.908,.248,5.82,gris)
 c(-.326,-.286,6.351,1.898,.764,10.762,0xac9b88)
 for(let x of [-7.894,11.055]){
  c(x,.018,12.851,4.401,1.011,1.014,alabastro)
  for(let j=0;j<10;j++)d.mata(x-1.878+j*.42,.451,12.853,.631+.153*cos(j*2.21),j*2.183,j%2?0x567237:0x7d893f)
 }
}

// La esquina que mira a Portarossa muestra color ladrillo, un mirador
// oscuro retirado y una cornisa clara por encima de la tercera hilera.
function alaParis(d){
 const c=local(d,paris),ladrillo=0xc57a4c,canto=0xd8b17b,franja=0x935135
 c(-.013,5.47,.312,16.548,14.02,21.368,ladrillo)
 c(-4.827,5.403,-12.536,7.24,13.968,4.316,ladrillo)
 c(5.513,5.418,-12.564,5.513,13.964,4.326,ladrillo)
 c(-5.446,5.409,12.894,5.58,13.972,3.815,ladrillo)
 c(5.114,5.437,11.889,6.541,13.994,1.864,ladrillo)
 const voladizo=(x,z,w,l,y)=>{
  c(x,y-.305,z,w+.066,.153,l+.072,franja)
  c(x,y-.101,z,w+.201,.323,l+.193,arena)
  c(x,y+.076,z,w+.317,.106,l+.306,canto)
  c(x,y+.178,z,w+.465,.106,l+.449,franja)
 }
 voladizo(-5.443,12.911,5.581,3.843,12.454)
 voladizo(5.116,11.925,6.594,1.873,12.456)
 voladizo(-8.513,6.26,.885,4.139,12.276)
 voladizo(-.437,10.685,4.44,.671,12.221)
 for(const x of [-7.68,-3.2]){
  c(x,6.797,14.897,1.114,11.103,.412,ladrillo)
  c(x,12.294,14.971,1.317,.456,.471,arena)
  c(x,12.611,14.893,1.416,.198,.661,franja)
  if(d.detalle)for(let j=0;j<78;j++)c(x,2.191+j*.128,15.107,1.106,.013,.019,0xd59167)
 }
 for(let i=0;i<4;i++){
  const y=1.644+3.001*i
  for(const x of [-6.341,-3.368])paño(d,c,x,y,-14.728,1.715,1.458,azul,PI)
  for(const x of [4.134,6.977])paño(d,c,x,y,-14.757,1.721,1.458,azul,PI)
  for(const z of [-8.062,-3.784,.462,5.923,9.164])paño(d,c,8.302,y,z,2.315,1.432,azul,PI/2)
  for(const z of [-7.846,-3.671,.843])paño(d,c,-8.33,y,z,1.928,1.486,azul,-PI/2)
  for(const x of [3.695,6.511])paño(d,c,x,y,12.837,2.133,1.704,azul)
  paño(d,c,-5.406,y,14.829,3.122,1.527,oscuro)
  if(!i)continue
  paño(d,c,-.405,y,11.016,3.449,1.832,oscuro)
  paño(d,c,-8.322,y,12.346,1.511,1.803,oscuro,-PI/2)
  // Ventana envolvente. El vidrio visto en oblicuo ocupa ambos retornos.
  c(-8.599,y-.154,6.252,.928,2.362,4.028,oscuro)
  paño(d,c,-9.042,y-.154,6.221,3.927,2.232,0x1a212a,-PI/2)
  paño(d,c,-8.693,y-.154,8.236,.674,2.236,0x1e2230)
  c(-8.662,y-1.377,6.25,1.201,.179,4.327,canto)
  c(-8.632,y-1.574,6.25,1.064,.222,4.168,franja)
  for(let j=0;j<3;j++){
   const y1=y-.927+j*.168
   c(-8.428,y1,12.33,.113,.088,1.763,canto)
   c(-5.398,y1,14.997,3.172,.093,.122,canto)
  }
  if(d.detalle){
   for(const z of [11.598,13.081])c(-8.426,y-.743,z,.142,.579,.113,bronce)
   for(const x of [-6.749,-4.05])c(x,y-.747,14.988,.082,.612,.143,bronce)
  }
 }
 paño(d,c,-.431,1.32,11.041,2.085,2.451,oscuro)
 c(-.428,2.755,12.605,3.311,.197,3.466,arena)
 c(-.42,-.361,13.193,2.008,.838,4.313,canto)
 // El muro claro del lindero se ve en la parte baja de la imagen.
 c(-8.417,.149,12.992,.227,2.856,4.112,yeso)
 c(-8.417,1.62,12.992,.268,.104,4.132,cal)
}

function punto(o,u,v){return [o[0]+u*cos(A)+v*sin(A),o[1]-u*sin(A)+v*cos(A)]}
function vista(o,vista,nombre,u,h,v,x,z,inclinacion,campo){
 const [a,b]=punto(o,u,v)
 return {origen:o.slice(),vista,nombre,ojo:[a,h,b],rumbo:atan2(x-u,v-z)-A,inclinacion,campo}
}
function modelo(o,id,n,dir,h,pisosJuego,alto,ancho,dibujar,alcance,cam,perspectivas){
 const [u,v,i,j,elevacion]=cam,[x,z]=punto(o,u,v),[X,Z]=punto(o,i,j)
 return {id,n,dir,x,z,a:atan2(X-x,z-Z),elevacion,radio:169,ocultar:[o.slice()],
  alturaJuego:h,pisosJuego,alto,edificio:{x:o[0],z:o[1],h,ancho,nombre:n,encuadre:.443},
  fuente:'https://www.construiza.com/gal_porta/index.html',dibujar,alcance,perspectivas}
}
export const rioCostados57=[
 modelo(maya,'riomar-maya','Maya · ala junto a Portarossa','Carrera 57 #94-53 · Altos de Riomar',
  15.6,5,15.625,33.96,alaMaya,
  'En el borde izquierdo de las fotos de Portarossa se distinguen los tres balcones curvos y el paño vertical de vidrio. Placa y cinco niveles según registros. El ala opuesta y las entradas son estimadas.',
  [8.226,24.181,9.051,11.926,-.339],[
   vista(maya,'balcones','Tres vuelos semicirculares',16.972,6.713,22.566,11.594,11.626,-.278,43),
   vista(maya,'vidrio','Vidrio y pilastra',4.717,10.056,20.092,7.399,11.591,-.025,44),
   vista(maya,'hacia94','Los dos sectores de la planta',18.37,11.983,32.72,-1.537,5.933,.122,69)
  ]),
 modelo(paris,'riomar-vecino-paris','Miradores junto a Portarossa','Carrera 57 cerca del #94-93 · Altos de Riomar',
  12.48,4,12.71,16.961,alaParis,
  'En el borde derecho de las fotos se distinguen el ladrillo, un mirador oscuro y la cornisa. La secuencia de placas sugiere el edificio París. Nombre probable, cuatro niveles y caras ocultas estimados.',
  [-6.186,25.968,-5.232,14.798,-.363],[
   vista(paris,'mirador','Cristal en esquina',-13.064,6.584,16.29,-8.837,6.891,-.033,58),
   vista(paris,'cornisa','Cornisa de la cara lateral',-14.307,9.342,23.801,-8.117,12.549,-.089,49)
  ])
]
