// Villa Santos. Huellas © colaboradores de OpenStreetMap (ODbL).
// Vistas y dudas por predio en source/barranquilla/norte/villaGalerias.md.
import {cota} from './terreno.js'
const {cos,sin,atan2}=Math
const crema=0xf0dfc3,hueso=0xfbf2de,arcilla=0xc57a58,barro=0xb76a4e,
 aluminio=0xcbcdc6,metal=0x464944,basalto=0x383d3c,blanco=0xf7f6f0
const vidrios=[0x3c535d,0x516a77,0x425965,0x4b646c,0x536875,0x384850]

function mundo([x,z,a],u,v){return [x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]}
function vista(id,n,dir,ruta,alcance,p,u,v,dx,dz,elevacion,modelo){
 const [x,z]=mundo(p,u,v),[X,Z]=mundo(p,dx,dz)
 return {id:'villa-'+id,n,dir,fuente:'https://cl.theinformationspot.com/c/barranquilla/edificio-de-apartamentos/'+ruta,
  alcance,x,z,a:atan2(X-x,z-Z),elevacion,radio:116,ocultar:[[p[0],p[1]]],
  dibujar(d){
   const base=cota(p[0],p[1]),suelo=(u,v)=>cota(...mundo(p,u,v))-base
   d.orientar(...p)
   modelo(d,(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t),suelo)
   d.orientar()
  }}
}

// La cara de la calle 100 mira a +Z. En la esquina, la otra vista es a +X.
function brizza(d,b,suelo){
 const derecha=(x,y,z,w,h,f,t)=>b(z,y,-x,f,h,w,t)
 const izquierda=(x,y,z,w,h,f,t)=>b(-z,y,x,f,h,w,t)
 const posterior=(x,y,z,w,h,f,t)=>b(-x,y,-z,w,h,f,t)
 function vano(c,x,y,z,w,h,i){
  c(x,y,z+.037,w+.16,h+.15,.084,aluminio)
  c(x,y,z+.089,w,h,.046,vidrios[i%vidrios.length])
  if(d.detalle){
   c(x,y-h*.5-.061,z+.109,w+.22,.078,.205,hueso)
   if(w>1.28)c(x,y,z+.134,.05,h,.061,aluminio)
  }
 }
 function borde(c,x,y,z,w){
  c(x,y+1.024,z,w,.07,.078,aluminio)
  if(!d.detalle)return
  for(const h of [.18,.39,.6,.81])c(x,y+h,z,w,.028,.03,metal)
  const m=Math.ceil(w/1.24)
  for(let j=0;j<=m;j++)c(x+w*(j/m-.5),y+.512,z,.052,1.024,.058,metal)
 }
 function balcon(c,x,y,z,w,f,i){
  c(x,y-.094,z-f*.5,w,.214,f+.05,crema)
  c(x,y+1.26,z-f+.04,w-.2,2.5,.09,vidrios[(i+3)%6])
  borde(c,x,y,z-.106,w-.12)
  if(!d.detalle)return
  for(let j=-1;j<=1;j++)c(x+j*(w-.36)/3,y+1.253,z-f+.11,.052,2.451,.084,aluminio)
  c(x,y+.079,z-f+.14,w-.13,.129,.127,aluminio)
  if(i%4===1){
   const u=x+w*.5-.56
   c(u,y+.23,z-.662,.53,.46,.53,0xa86244)
   for(let j=-1;j<=1;j++)c(u+j*.17,y+.654-.077*j*j,z-.66,.192,.448,.342,0x4c7539)
  }
 }
 // Once plantas tipo por encima del vestíbulo y dos plantas retranqueadas.
 b(-.09,23.55,-.08,18.98,39.9,19.06,arcilla)
 b(-8.13,20.1,10.353,5.78,33,2.104,arcilla)
 b(1.328,20.1,10.4,2.698,33,2.033,crema)
 b(8.81,20.1,10.348,4.45,33,2.094,arcilla)
 // Los paños de puertas arrancan un metro detrás del antepecho.
 b(-2.628,20.1,9.377,5.234,33,.112,basalto)
 b(4.631,20.1,9.377,3.897,33,.112,basalto)
 derecha(-8.81,20.1,10.141,5.14,33,1.793,arcilla)
 derecha(.12,20.1,10.141,4.687,33,1.793,crema)
 derecha(9.039,20.1,10.132,4.089,33,1.812,barro)
 izquierda(0,20.1,10.16,21.7,33,1.71,barro)
 posterior(0,20.1,10.172,20.42,33,1.673,arcilla)
 posterior(1.48,20.1,11.051,4.414,33,.531,crema)
 for(let i=0;i<11;i++){
  const y=3.6+3*i
  balcon(b,-2.632,y,11.42,5.222,1.97,i)
  balcon(b,4.631,y,11.419,3.897,1.969,17-i)
  vano(b,-6.933,y+1.471,11.405,2.06,1.91,5+i)
  vano(b,1.297,y+1.5,11.416,.915,2.32,4)
  vano(b,7.527,y+1.47,11.395,1.042,1.83,i)
  for(const [x,w] of [[-4.225,4.028],[4.726,4.509]])balcon(derecha,x,y,11.322,w,1.912,i+(x>0?1:4))
  vano(derecha,-7.614,y+1.449,11.038,1.163,1.83,i+2)
  vano(derecha,-10.548,y+1.497,11.038,1.657,.508,1)
  vano(derecha,1.485,y+1.438,11.038,.791,1.74,2)
  derecha(-.725,y+1.31,11.095,1.102,1.33,.119,0x383e41)
  vano(derecha,8.832,y+1.439,11.038,2.267,1.92,i+7)
  for(const x of [-7,-3.56,4.81,8.03])vano(izquierda,x,y+1.483,11.015,1.728,1.57,i+Math.round(x)+7)
  vano(izquierda,.691,y+1.43,11.015,2.57,1.91,i)
  for(const x of [-8.08,-4.88,-2.17,5.54,8.43])vano(posterior,x,y+1.52,11.0085,1.547,1.769,i+9+Math.round(x))
  vano(posterior,1.482,y+1.49,11.3165,1.32,2.206,i+3)
 }
 brizzaRemate(d,b,derecha,izquierda,posterior,vano,borde)
 brizzaAcceso(d,b,suelo)
}

function brizzaRemate(d,b,r,l,p,vano,borde){
 // Terraza corrida detrás de la cornisa en el piso doce de vivienda.
 b(.024,36.514,.141,22.49,.302,23.32,hueso)
 borde(b,0,36.664,11.684,22.17)
 for(const c of [r,l])borde(c,0,36.664,11.127,23.37)
 borde(p,0,36.664,11.451,22.17)
 b(-.499,39.834,-.018,20.14,6.44,19.615,crema)
 b(1.347,39.841,9.997,2.31,6.435,1.056,arcilla)
 r(-.225,39.849,10.204,5.286,6.491,1.79,hueso)
 b(.025,43.189,3.116,22.92,.622,17.492,hueso)
 b(-.185,43.241,-8.5105,21.085,.518,5.739,hueso)
 b(1,43.78,-1.6,5.43,.56,5.6,0xd2c9b9)
 for(const [i,y] of [36.673,39.97].entries()){
  for(const x of [-7.73,-3.64,5.58,8.323])vano(b,x,y+1.347,9.7895,2.249,2.353,2*i+3)
  vano(b,1.36,y+1.517,10.525,1.094,1.999,3)
  for(const x of [-7.05,-4.079,4.408,7.702])vano(r,x,y+1.321,9.571,2.422,2.416,5*i+2)
  for(const x of [-1.364,1.06])vano(r,x,y+1.46,11.099,1.408,1.743,3)
  for(const c of [l,p])for(const x of [-7.837,-4.271,-1.63,1.467,4.508,7.672])vano(c,x,y+1.453,c===l?10.569:9.8255,1.824,2.225,i+1)
 }
 b(5.847,39.881,10.595,7.745,.261,1.75,hueso)
 borde(b,5.847,40.011,11.379,7.69)
 r(6.09,39.881,10.41,6.945,.26,1.827,hueso)
 borde(r,6.09,40.011,11.265,6.946)
 if(d.detalle)for(const x of [-6.53,-4.9,-3.27]){
  b(x,43.876,-4.414,1.424,.751,2.208,0xcac4bd)
  b(x,44.265,-4.416,1.148,.044,1.826,metal)
 }
}

function brizzaAcceso(d,b,suelo){
 // El separador de la calle está unos dos metros y medio bajo la cota de la huella.
 b(-.126,.375,-.198,20.308,6.45,21.723,basalto)
 b(10.346,.573,-.23,1.254,5.82,20.326,crema)
 b(-7.936,1.261,10.815,5.487,4.609,1.568,barro)
 b(.326,-.48,11.225,16.527,1.091,1.743,0x8b806d)
 b(2.645,.029,12.337,9.813,.314,3.534,0xc5bbab)
 b(2.718,3.38,11.949,10.607,.361,3.357,hueso)
 b(-3.854,1.288,10.836,2.671,4.453,.664,0x937e63)
 for(const x of [-1.24,.532,2.303,4.074,5.845,7.616,9.387]){
  b(x,1.646,10.77,1.703,3.122,.147,vidrios[1])
  b(x-.858,1.652,10.857,.066,3.181,.124,metal)
  if(d.detalle)b(x,2.737,10.862,1.697,.067,.079,aluminio)
 }
 for(const x of [-1.716,7.177])b(x,1.683,13.056,.57,3.162,.601,0x937e63)
 for(const z of [-9.014,-7.373,-5.732,-4.091,-2.45,-.809,.832,2.473,4.114,5.755,7.396,9.037]){
  b(10.987,1.696,z,.105,1.63,1.502,z>3?vidrios[0]:metal)
  if(d.detalle&&z<3)for(let j=0;j<7;j++)b(11.06,1.04+j*.224,z,.12,.091,1.531,aluminio)
 }
 const n=12,h=(.186-suelo(2.58,18.058))/n
 for(let i=0;i<n;i++){
  const y=.186-h*i,z=14.251+.329*i
  b(2.608,y-.578,z,4.39,1.155,.332,0xbfb6a7)
  if(d.detalle)b(2.608,y-.032,z+.152,4.435,.056,.066,hueso)
 }
 if(d.detalle)for(const x of [.514,4.708]){
  for(const j of [0,4,8,11])b(x,.675-j*h,14.25+j*.329,.055,1.01,.065,metal)
  d.viga(x,1.18,14.25,x,1.18-11*h,17.869,.044,aluminio)
 }
 // Cada tramo de zócalo arranca bajo la ladera y conserva el remate horizontal.
 for(const [x,z,w,f] of [[-5.218,15.143,10.404,2.068],[7.946,15.143,6.036,2.068],[11.921,5.09,1.748,18.21]]){
  const y=suelo(x,z+f*.5)-.59
  b(x,(y-.503)*.5,z,w,-.503-y,f,0xbaa991)
  b(x,-.476,z,w+.051,.106,f+.055,hueso)
  b(x,-.31,z,w-.192,.264,f-.2,0x4f783d)
  if(d.detalle){
   const num=Math.ceil((w+f)/1.2)
   for(let j=0;j<num;j++){
    const t=(j+.5)/num-.5,u=x+t*(w-1),v=z+t*(f-1)
    d.esfera(u,-.083+.072*(j%3),v,.642,.366,.641,j%4===0?0x903937:0x516f34)
   }
  }
 }
 d.arbol(-8.632,17.691,6.4,'palma')
 d.arbol(13.793,9.576,6.95,'palma')
}

// La foto 7 de Luisiana solo documenta el acceso. Conservamos los 6 m
// provisionales del juego y el estrechamiento hacia el fondo de la parcela.
function luisiana(d,b,suelo){
 const muro=0xf0eee9,granito=0x898477,acero=0xb5b7b6,tinta=0x334349
 b(-3.433,2.61,0,7.934,6.78,19.1,muro)
 const a=atan2(6.79,19.1)
 // El muro exterior es continuo. Las fajas de relleno solo cubren el interior.
 const tramo=19.1/22
 for(let i=0;i<22;i++){
  const w=.057+6.79*i/22
  b(.49+w/2,2.593,-9.55+(i+.5)*tramo,w,6.781,tramo+.003,muro)
 }
 function lado(u,y,v,w,h,f,t){
  d.caja(3.828+v*sin(a)+u*cos(a),y,-.084+v*cos(a)-u*sin(a),w,h,f,a,t)
 }
 lado(0,2.61,0,.478,6.78,20.137,muro)
 lado(.047,5.86,0,.554,.113,20.201,blanco)
 b(0,2.6,9.509,14.722,6.78,.19,muro)
 b(0,5.874,9.624,14.806,.124,.182,blanco)
 b(-3.415,5.878,-9.49,8.107,.14,.234,blanco)
 for(const y of [1.853,4.373]){
  for(const v of [-7.012,-2.771,1.47,5.711]){
   lado(.261,y,v,.102,1.389,2.167,vidrios[y<3?3:0])
   b(-7.432,y,v,.113,1.389,1.871,vidrios[4])
   if(d.detalle){
    lado(.335,y,v,.071,1.431,.062,acero)
    lado(.342,y-.726,v,.199,.09,2.38,blanco)
    b(-7.5,y-.732,v,.167,.095,2.073,blanco)
   }
  }
  for(const x of [-5.442,-1.441])b(x,y,-9.568,2.679,1.343,.14,vidrios[3])
 }
 b(5.313,1.821,9.673,2.861,1.537,.14,vidrios[0])
 if(d.detalle)for(let i=-3;i<=3;i++)b(5.313,1.821+i*.221,9.83,3.055,.044,.173,acero)
 for(const x of [-5.559,-2.27,1.02,4.675]){
  b(x,4.507,9.668,2.57,1.463,.132,vidrios[x>0?2:0])
  if(d.detalle){
   b(x,4.507,9.757,.062,1.483,.063,acero)
   b(x,3.752,9.739,2.757,.102,.233,blanco)
  }
 }
 // Atrio y cancel oscuro a la izquierda de la placa.
 b(-1.554,1.426,9.707,7.823,3.848,.531,muro)
 b(-1.612,3.425,10.076,8.267,.209,1.525,blanco)
 b(-3.37,1.676,10.007,3.113,2.91,.158,basalto)
 for(const x of [-4.063,-2.683]){
  b(x,1.561,10.176,1.322,2.25,.235,tinta)
  b(x,2.893,10.178,1.322,.348,.213,vidrios[3])
  if(d.detalle)b(x+(x<-3?.557:-.557),1.463,10.34,.047,.682,.083,acero)
 }
 for(const x of [-4.757,-3.373,-1.989])b(x,1.737,10.195,.069,2.713,.245,metal)
 b(-3.373,2.688,10.226,2.837,.086,.213,metal)
 b(-1.602,.016,11.03,8.088,.772,2.34,granito)
 b(-1.607,.423,11.055,8.122,.092,2.366,0xc6bfb2)
 const h=(.469-suelo(-3.377,13.31))/4
 for(let j=0;j<4;j++)b(-3.377,.093-j*h,12.381+j*.307,2.684,.751,.31,granito)
 for(const [x,w] of [[-5.169,.995],[.174,4.48]]){
  b(x,1.563,12.18,w,.067,.081,metal)
  for(let i=0;i<=3;i++)b(x+(i/3-.5)*w,1.006,12.18,.053,1.116,.053,acero)
  if(d.detalle)for(let j=0;j<4;j++)b(x,.643+.239*j,12.18,w,.05,.058,acero)
 }
 if(d.detalle){
  for(const x of [-4.683,-2.071]){
   d.viga(x,1.561,12.197,x,1.561-4*h,13.466,.043,metal)
   b(x,1.006-4*h,13.433,.054,1.116,.054,acero)
  }
  d.panel(.256,2.084,10.022,0,3.15,.813,'villa-placa-luisiana',g=>{
   g.textAlign='center';g.textBaseline='middle';g.fillStyle='#383c3d'
   g.font='500 21px system-ui';g.fillText('E D I F I C I O',699,14)
   g.font='italic 81px Georgia,serif';g.fillText('Luisiana',512,59)
   g.font='500 21px system-ui';g.fillText('Calle 102   #49E-12',512,114)
  })
 }
 for(const x of [-6.292,3.339]){
  const z=11.788,y=suelo(x,z)
  b(x,y+.201,z,1.089,.599,2.758,granito)
  for(let j=0;j<4;j++)d.esfera(x,y+.613,z-.87+.59*j,.539,.377,.581,j%2?0x49713b:0x537c40)
 }
}

export const villaGalerias=[
 {...vista('brizza','Edificio Brizza','Calle 100 #47-14','edificio-brizza',
  'Dos fachadas y terrazas · altura en metros y portal estimados',
  [-3661.1,-921,-2.009],36.6,40.6,5.44,6.83,-.439,brizza),
  pisosJuego:14,alturaJuego:43.5},
 vista('luisiana','Edificio Luisiana','Calle 102 #49E-12','edificio-luisiana',
  'Solo el portal y su rótulo · volumen provisional sin número de pisos',
  [-3794.1,-1242.2,-2.055],3.89,23.96,-1.532,9.84,-.092,luisiana)
]
