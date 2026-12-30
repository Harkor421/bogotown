// Villa Santos. Tres cuerpos entre las carreras 49C y 49D junto a Santa
// Teresita. El eje +Z mira hacia la 49C. Contraste en norte/villaTeresita.md.
const {PI,cos,sin,atan2}=Math
const eje=-.4418
const marfil=[-4039.5,-1230.9],ocre=[-4023.3,-1256.1],roja=[-4011.4,-1250.1]
const cal=0xeeeae1,perla=0xdad8ce,blanco=0xf5f4ef,arena=0xe9d9b6,
 ladrillo=0xb97357,barro=0x9c533e,pizarra=0x737575,grafito=0x343639,
 aluminio=0xd3d5d3,azul=0x58717a,tostado=0x918679,acero=0x696762
function piezas(d,[x,z]){
 d.orientar(x,z,eje)
 const b=(u,y,v,w,h,f,t,a=0)=>d.caja(u,y,v,w,h,f,a,t)
 function ventana(u,y,v,w,h,a=0,n=2,color=azul){
  const s=sin(a),c=cos(a)
  b(u,y,v,w+.138,h+.16,.115,aluminio,a)
  b(u+s*.067,y,v+c*.067,w,h,.088,color,a)
  if(!d.detalle)return
  for(let i=1;i<n;i++){
   const dx=w*(i/n-.5)
   b(u+c*dx+s*.123,y,v-s*dx+c*.123,.057,h,.066,aluminio,a)
  }
  b(u+.064*s,y-h*.5-.073,v+.064*c,w+.23,.071,.296,perla,a)
 }
 function terraza(u,y,v,w,color){
  b(u,y,v-.62,w+.282,.235,1.498,color)
  b(u,y+1.083,v,w,.076,.091,acero)
  b(u,y+.582,v,w,.91,.052,0x6c7e80)
  if(d.detalle){
   const n=Math.ceil(w/1.055)
   for(let k=0;k<=n;k++)b(u+w*(k/n-.5),y+.59,v+.046,.044,.989,.056,aluminio)
   b(u,y+.248,v+.042,w,.054,.059,aluminio)
   b(u,y+.994,v+.04,w,.061,.066,aluminio)
  }
 }
 function azotea(u,v,w,f,y,t){
  b(u,y,v,w,.172,f,pizarra)
  for(const s of [-1,1]){
   b(u+s*(w-.178)/2,y+.331,v,.195,.679,f,t)
   b(u,y+.337,v+s*(f-.182)/2,w-.358,.675,.199,t)
  }
  if(!d.detalle)return
  for(let j=1;j<6;j++)b(u,y+.089,v+f*(j/6-.5),w-.4,.018,.031,acero)
  b(u,y+.089,v,.041,.023,f-.364,acero)
 }
 function puerta(u,v,w,a=0){
  ventana(u,1.352,v,w,2.555,a,4,grafito)
  b(u,2.827,v,w+.57,.192,1.334,perla,a)
  if(!d.detalle)return
  for(const s of [-1,1])b(u+.129*sin(a)+s*.102*cos(a),1.078,
   v+.129*cos(a)-s*.102*sin(a),.041,.659,.084,aluminio,a)
 }
 return {b,ventana,terraza,azotea,puerta}
}

function bloqueMarfil(d){
 const {b,ventana,terraza,azotea,puerta}=piezas(d,marfil)
 // La planta se ensancha en el último tramo del balcón derecho.
 b(0,8.68,-1.33,9.092,22.76,21.27,cal)
 b(-.037,8.684,9.974,1.882,22.766,1.382,cal)
 b(-4.396,8.692,10.015,.296,22.751,1.433,cal)
 b(4.415,8.678,10.558,.268,22.758,2.574,cal)
 puerta(2.467,9.326,2.422)
 ventana(-2.551,1.671,9.331,2.917,1.793)
 // Franja horizontal oscura bajo la cubierta. Ventanas menores en los
 // niveles inferiores, con dos hileras y un vano algo más alto al extremo.
 for(let i=0;i<6;i++){
  const h=3.013+i*2.823
  for(const [u,w,v] of [[-2.596,3.334,10.572],[2.588,3.243,11.701]]){
   ventana(u,h+1.282,9.327,w-.269,2.334,0,3,i%3===1?azul:grafito)
   terraza(u,h,v,w,blanco)
  }
  b(2.587,h,9.841,3.469,.231,1.173,blanco)
  b(.994,h+1.393,11.106,.253,2.866,1.217,cal)
  if(i===5)ventana(-4.567,h+1.397,-.33,14.24,1.39,-PI/2,10,0x696c70)
  else for(const v of [-7.843,-2.013,4.367])
   ventana(-4.559,h+1.413,v,1.153,v>0?1.281:.942,-PI/2,2,acero)
  for(const v of [-6.424,3.572])ventana(4.556,h+1.49,v,1.744,1.274,PI/2)
  for(const u of [-2.155,2.155])ventana(u,h+1.38,-11.978,2.173,1.354,PI)
 }
 azotea(0,-.827,9.204,22.562,20.142,blanco)
 b(1.53,21.17,4.078,3.55,2.094,4.793,cal)
 ventana(-.261,21.331,3.874,1.783,.517,-PI/2,3,tostado)
 b(1.526,22.277,4.078,3.738,.162,4.956,perla)
 b(2.393,20.576,-8.22,1.928,.733,1.375,aluminio)
 for(let i=0;i<6;i++){
  b(-4.357,1.501,-8.732+i*3.375,.603,3.281,.388,perla)
  if(i<5){
   b(-4.557,1.476,-7.049+i*3.375,.127,2.276,2.967,acero)
   if(d.detalle)for(let k=0;k<14;k++)b(-4.633,.473+k*.147,-7.049+i*3.375,.046,.061,2.956,aluminio)
  }
 }
 d.orientar()
}

function bloqueOcre(d){
 const {b,ventana,azotea,puerta}=piezas(d,ocre)
 // Costado visto entre la cubierta marfil y el ladrillo. El saliente
 // de la caja de escaleras sigue el quiebro en el lado de la parroquia.
 b(.698,9.567,.21,9.219,23.996,24.631,arena)
 b(-4.681,9.628,-3.91,1.51,24.079,5.934,perla)
 puerta(-.637,-12.116,2.479,PI)
 b(2.873,1.419,-12.132,3.824,2.724,.153,acero)
 if(d.detalle)for(let k=0;k<16;k++)b(2.879,.263+k*.15,-12.24,3.734,.069,.093,aluminio)
 for(let j=0;j<7;j++){
  const y=1.691+j*3.049
  ventana(3.572,y,12.541,.824,1.199,0,1,acero)
  ventana(-2.581,y+.168,12.55,.629,.785,0,1,acero)
  ventana(-5.437,y+.534,-3.563,2.565,.956,-PI/2,2,acero)
  ventana(-3.923,y,5.644,1.242,1.024,-PI/2)
  for(const v of [-6.027,4.018])ventana(5.335,y,v,1.424,1.254,PI/2)
  if(j>0)for(const u of [-1.289,2.664])ventana(u,y,-12.127,2.166,1.498,PI)
 }
 azotea(.716,.19,9.331,24.845,21.674,perla)
 b(.121,22.613,7.126,5.277,2.168,5.094,arena)
 b(.129,23.77,7.126,5.49,.151,5.288,blanco)
 ventana(.197,22.708,9.686,4.57,.838,0,3,grafito)
 d.orientar()
}

function bloqueTeja(d){
 const {b,ventana,azotea,puerta}=piezas(d,roja)
 b(.005,10.248,-1.56,9.067,25.646,22.981,ladrillo)
 b(.958,10.26,11.411,7.152,25.62,3.009,ladrillo)
 b(-3.597,10.259,10.056,1.922,25.593,.335,barro)
 b(-4.372,10.251,12.841,.144,25.613,.152,barro)
 b(-2.655,10.25,12.845,.112,25.627,.138,barro)
 // El tramo oscuro vertical es abierto hacia el bloque crema. La foto
 // deja ver los cantos de las losas, sin un frente acristalado continuo.
 for(let j=0;j<8;j++){
  const h=j*2.876
  b(-3.581,h+.069,11.586,1.937,.157,2.751,barro)
  b(-3.562,h+.874,12.908,1.863,.068,.068,grafito)
  b(-3.57,h+1.596,10.259,1.703,2.574,.108,acero)
  if(j>=6){
   for(const u of [-.536,2.623])ventana(u,h+1.59,12.945,2.167,1.218,0,2,acero)
  }else for(const u of [-1.103,1.892])ventana(u,h+1.581,12.948,.773,.781,0,1,tostado)
  if(d.detalle){
   for(let k=0;k<6;k++)b(-4.341+k*.308,h+.464,12.903,.042,.795,.058,acero)
   for(const u of [-2.397,4.283])b(u,h+1.445,12.963,.042,2.897,.07,barro)
  }
  for(const s of [-1,1]){
   for(const v of [-7.384,3.077])ventana(s*4.55,h+1.578,v,1.853,.915,s*PI/2,2,acero)
   if(j>0)ventana(s*2.126,h+1.558,-13.069,2.529,1.625,PI,3,azul)
  }
 }
 puerta(-1.959,-13.079,2.491,PI)
 b(1.828,1.348,-13.083,4.016,2.651,.113,acero)
 azotea(.003,-.007,9.187,26.198,23.119,ladrillo)
 b(-.698,23.687,3.079,4.495,1.102,6.01,perla)
 b(-.683,24.283,3.092,4.619,.116,6.181,blanco)
 d.orientar()
}

const fuente='https://cdn2.infocasas.com.uy/repo/img/69cbd11281ee8_infocdn__2dd80556-ddb0-4c7d-aa9d-76ab73c17e24.jpeg'
function vista(id,n,centro,u,v,elevacion,pisosJuego,alturaJuego,dibujar,alcance){
 const x=marfil[0]+u*cos(eje)+v*sin(eje),z=marfil[1]-u*sin(eje)+v*cos(eje)
 return {id:'villa-teresita-'+id,n,dir:'Entre las carreras 49C y 49D · cerca de la calle 106',
  x,z,a:atan2(centro[0]-x,z-centro[1]),elevacion,fuente,alcance,
  radio:121,ocultar:[centro],pisosJuego,alturaJuego,dibujar}
}
export const villaTeresita=[
 vista('marfil','Balcones junto a Santa Teresita',marfil,-17.26,24.81,-.394,7,22.36,bloqueMarfil,
  'Balcones y franja lateral · altura, acceso y caras ocultas aproximados'),
 vista('ocre','Bloque crema de la 49D',ocre,-18.302,-3.774,-.386,7,23.85,bloqueOcre,
  'Remate y lateral crema · proyección fotográfica, discrepancia de altura pendiente'),
 vista('teja','Bloque de ladrillo de la 49D',roja,8.559,3.836,-.395,8,24.35,bloqueTeja,
  'Paño posterior, huecos y descansos · fachada del bulevar estimada')
]
