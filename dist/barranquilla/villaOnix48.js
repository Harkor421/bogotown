// Ónix 48. Eje local sobre la línea de fachada de la carrera 48.
// Cotas de la cámara, puntos de control y límites en villaOnix48.md.
const cal=0xf5f2ec,porcelana=0xf8f8f6,arcilla=0xc27658,barro=0xad523c
const perfil=0x35343a,sombra=0x24303b,vidrio=0x587986,aluminio=0xb9bab8
const iz=-7.297,esq=-5.792,fin=-1.74,ala=3.483,der=8.524,lateral=-8.217
const h=5.1165,paso=(32-h)/9,origen=[-3831.85,-1036.1]
export const miradasOnix=[
 {vista:'esquina',nombre:'Balcones de la carrera 48',origen,
  ojo:[-3850.8706,1.4062,-1022.9976],rumbo:.7661,inclinacion:-.5359,
  campo:360/Math.PI*Math.atan(367/593.985),encuadre:275/593.985,alabeo:-.0413,fotoVertical:true},
 {vista:'ingreso',nombre:'Escalera y jardineras',origen,
  ojo:[-3836.93,2.009,-1021.79],rumbo:.265,inclinacion:-.103,campo:43,encuadre:.688},
 {vista:'lateral',nombre:'Galerías entre los dos edificios',origen,
  ojo:[-3845.19,5.028,-1042.16],rumbo:1.137,inclinacion:-.584,campo:78,encuadre:.615}
]
export function frenteOnix(d,{c,nombre,vidrio:paño,nivel,arbol}){
 // La columna de esquina termina en ladrillo por arriba de cada vano.
 // En lugar de un hueco pintado, las vidrieras se juntan dentro del retorno.
 c(-6.544,32.244,-.811,1.511,.577,1.629,barro)
 const medio=(esq+fin)*.5
 c(medio,(h+32)/2,-.849,fin-esq,32-h,1.698,arcilla)
 c((ala+der)/2,(h+32)/2,-.848,der-ala,32-h,1.696,arcilla)
 c(iz+.82,(h+32)/2,-1.548,1.64,32-h,.302,barro)
 c(-7.12,18.55,-10.119,2.291,27.106,1.507,0xa54c3a)
 c(-7.156,18.548,-11.398,1.754,27.102,.968,perfil)
 c(-8.023,18.383,-11.482,.093,26.806,.899,0x374c53)
 // El marco blanco apoya en dos cuerpos diferentes.
 const remate=h+7*paso
 c(-.967,31.53,.091,9.71,1.483,.768,porcelana)
 c(-4.119,(remate+30.818)/2,.086,3.39,30.818-remate,.778,porcelana)
 c(-2.751,27.411,.097,1.158,3.45,.819,porcelana)
 c(3.093,(remate+30.819)/2,.101,1.637,30.819-remate,.747,porcelana)
 c(-.042,28.71,-1.068,4.436,4.154,.145,0x90a3a6)
 c(-.05,26.605,-.242,4.391,.241,1.374,cal)
 c(-.044,27.129,.404,4.254,.961,.063,0x708c97)
 c(-.044,27.649,.424,4.351,.064,.084,aluminio)
 c(6.153,29.085,-.019,4.863,5.873,.341,porcelana)
 for(let i=0;i<9;i++){
  const y=h+paso*i
  c((iz+esq)/2,y+.642,-.836,esq-iz+.012,1.284,1.672,arcilla)
  c((iz+esq)/2,y+paso-.134,-.841,esq-iz+.011,.268,1.682,barro)
  const color=i===1||i===5?0x82a6a4:i%3?vidrio:sombra
  c(-6.416,y+2.017,-.159,1.368,1.511,.085,color)
  c(iz+.146,y+2.017,-.848,.089,1.588,1.463,color)
  if(i<7){
   paño(4.908,y+1.538,.031,2.074,1.306,i%2?sombra:vidrio,2)
   paño(.51,y+1.317,-1.588,4.471,2.386,i%3?vidrio:sombra,3)
   // Receso central y pilar entre las dos tiras de baranda.
   c(.891,y+.113,-1.073,4.88,.238,1.113,cal)
   c(.38,y+1.5,-1.07,.342,3.015,1.165,porcelana)
   for(const [x,w] of [[-.607,1.751],[1.978,2.763]]){
    c(x,y+.468,-.529,w,.677,.142,cal)
    c(x,y+1.157,-.581,w,.701,.064,i%2?0x729499:0x647b7c)
    if(d.detalle)c(x,y+1.524,-.581,w,.05,.072,aluminio)
   }
  }else{
   const v=y+.286
   c(6.475,v,.218,3.717,.239,1.052,porcelana)
   c(6.465,v+.648,.207,3.154,1.087,.127,vidrio)
   c(6.475,v+.691,.701,3.516,.923,.034,0x708c97)
   if(d.detalle)c(6.475,v+1.166,.728,3.575,.042,.055,aluminio)
  }
  if(d.detalle){
   c(iz+.121,y+2.014,-.11,.057,1.523,.077,perfil)
   c(-6.657,y+2.014,-.091,.032,1.474,.06,perfil)
   c(-6.53,y+1.287,-.048,1.524,.029,.121,0x754837)
   c(iz+.047,y+1.287,-.827,.117,.032,1.66,0x784233)
   c(-8.312,y+1.816,-10.196,.104,.356,.602,perfil)
   c(-8.109,y+.223,-11.42,.071,.072,.994,aluminio)
   if(i<7)c(4.908,y+.876,.097,2.146,.051,.183,barro)
  }
 }
 // Las galerías se interrumpen a ambos lados de la caja de escalera.
 // Bancadas y varillas visibles en los retornos de las dos alas.
 for(let j=0;j<2;j++){
  const v=j?-12.287:-2.158,b=j?-20.875:-9.054,l=v-b
  for(let i=0;i<8;i++){
   const y=5.826+i*paso,fr=(v+b)/2
   d.planta('onix-galeria-'+j+'-'+(i%3),0,y,0,0,1,k=>{
    k(-7.707,-.297,fr,1.022,.594,l,cal)
    k(-7.279,1.222,fr-.773,.075,2.376,l-2.192,i%3?sombra:vidrio)
    k(-7.315,1.793,v-.608,.081,.342,.354,perfil)
    const n=j?6:5
    if(!d.detalle){
     k(lateral+.035,.639,fr,.056,.831,l-.078,0x586a71)
     return
    }
    for(let a=0;a<=n;a++)k(-8.177,.541,b+.072+(l-.144)*a/n,.032,1.102,.031,perfil)
    for(const altura of [.245,.447,.645,.847,1.065]){
     k(-8.177,altura,fr,.034,.029,l-.109,perfil)
     k(-7.727,altura,v-.062,.943,.029,.035,perfil)
     k(-7.727,altura,b+.066,.943,.029,.035,perfil)
    }
    for(let a=1;a<5;a++)k(-7.343,1.29,b+.32+(l-2.187)*a/5,.041,2.273,.053,cal)
    for(let a=0;a<3;a++)k(-7.757,-.613,v-.793-a*2.69,.122,.035,.122,0x4d4d47)
   })
  }
 }
 c(-7.716,31.122,-5.573,1.094,1.702,7.051,porcelana)
 c(-7.718,30.671,-16.648,1.091,2.646,8.759,porcelana)
 // Muro con rótulo, vidrio del vestíbulo y la ventana lateral.
 c(-6.028,3.658,-.593,4.489,2.219,.121,0x51474a)
 c(-6.021,3.643,-.722,4.612,2.892,.224,cal)
 nombre(-5.963,3.617,-.507,3.76,'ONIX 48','#cec1b4')
 c(-7.576,2.251,-5.451,1.269,6.265,7.561,cal)
 c(-8.253,3.99,-5.441,.135,1.58,4.259,sombra)
 c(-8.342,3.152,-5.441,.246,.096,4.491,aluminio)
 for(let j=-1;j<=1;j++)c(-8.347,3.985,-5.447+j*1.06,.062,1.498,.039,perfil)
 c(-5.009,.436,-.538,1.796,4.13,.962,cal)
 c(-7.862,1.336,-1.29,.681,3.101,1.169,cal)
 c(-6.881,1.135,-1.103,2.104,2.364,.094,sombra)
 c(-1.973,3.107,-.762,3.54,2.958,.511,0x534642)
 paño(-1.966,3.048,-.47,2.811,2.416,0x24313a,2)
 c(2.265,3.172,-.596,4.263,2.483,.152,0x423c3b)
 for(let x of [-3.671,-.071,4.761,7.679])c(x,2.441,-.693,.368,5.284,1.032,porcelana)
 c(-1.91,.313,.449,3.196,3.289,2.283,0x8c7d76)
 c(-1.912,1.977,.446,3.242,.121,2.338,cal)
 const salida=1.591
 for(let j=0;j<10;j++){
  const y=2.038-(2.038-nivel(-1.912,salida+3.27))*j/10
  c(-1.912,y-.927,salida+(j+.5)*.327,3.198,1.854,.326,piedraOnix)
  if(d.detalle)c(-1.912,y-.019,salida+(j+1)*.327,3.219,.042,.058,cal)
 }
 for(let x of [-3.472,-.362]){
  for(const y of [.273,.629,.922]){
   d.viga(x,2.038+y,-.061,x,2.038+y,salida,.026,aluminio)
   d.viga(x,2.038+y,salida,x,nivel(-1.912,salida+3.27)+y,salida+3.27,.028,aluminio)
  }
  for(let j=0;j<4;j++){
   const y=2.038-(2.038-nivel(-1.912,salida+3.27))*j/3
   c(x,y+.456,salida+j*1.09,.047,.978,.041,aluminio)
  }
 }
 for(const [x,y,z,w] of [[-5.833,2.45,-.107,3.983],[2.15,1.894,.314,4.407],[6.291,1.679,.151,3.817]]){
  c(x,y-.22,z,w,.523,.962,cal)
  c(x,y+.042,z,w-.108,.045,.764,0x5b4431)
  for(let i=0;i<10;i++){
   const p=x+(i-4.5)*(w-.28)*.1
   d.mata(p,y+.041,z+.108,.438+.194*Math.sin(1.77*i),i*2.411,i%2?0x647932:0x34501e)
  }
 }
 // En el primer plano se ve la luminaria sobre la acera, algo a
 // la izquierda del letrero. El tendido termina en el propio edificio.
 const X=-9.29,Z=1.9
 d.tronco(X,6.08,Z,.157,.121,14.355,0xc2b7ab)
 d.viga(X,9.771,Z,X+.251,10.423,Z+1.986,.044,0x6c6c63)
 d.viga(X,9.514,Z,X+.144,10.328,Z+1.247,.024,perfil)
 c(X+.277,10.456,Z+2.093,.352,.127,.784,0x777775)
 c(X+.277,10.381,Z+2.093,.283,.035,.703,0xf9f4da)
 c(X-.262,9.778,Z,.341,.327,.284,perfil)
 if(d.detalle){
  for(const y of [6.673,7.087,9.719,10.177,12.737]){
   d.tronco(X,y,Z,.169,.169,.071,0x585047)
  }
  for(let k=0;k<2;k++){
   const y=12.012+k*1.093
   c(X,y,Z,.093,.108,2.223,perfil)
   for(const s of [-1,1]){
    d.tronco(X,y+.161,Z+.996*s,.046,.035,.269,cal)
    d.tronco(X,y+.251,Z+.996*s,.081,.066,.061,0x746b5c)
   }
  }
  // Pequeña curvatura en los cables de acometida, con flechas diferentes.
  for(let j=0;j<3;j++){
   const punto=t=>[X+1.012*t,6.748+.136*j-.261*t-(1.054+j*.253)*t*(1-t),Z-11.868*t]
   for(let i=0;i<8;i++)d.viga(...punto(i/8),...punto((i+1)/8),.013,perfil)
  }
  for(const x of [-3.192,-2.022,-.733])c(x,3.084,-.373,.041,2.229,.076,aluminio)
  for(const x of [-2.126,-1.811])c(x,3.062,-.307,.039,.554,.063,aluminio)
  for(let i=0;i<8;i++)c(-6.895,.267+.236*i,-1.041,2.047,.081,.053,perfil)
 }
 c(-7.43,.418,-.415,1.836,.969,.178,cal)
 arbol(-4.356,1.486,2.74,'palma')
}
const piedraOnix=0xb69481
