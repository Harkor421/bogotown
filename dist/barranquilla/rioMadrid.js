// Calle 85 #59B-65. La entrada de Madrid da a la 85, su costado a la
// carrera 64 y la cara posterior aparece detrás de Laureles del Parque.
// Se conserva el identificador anterior para las visitas ya guardadas.
const X=-1467.4,Z=-1419.8,A=1.003,H=31.08,base=3.82,paso=3
const {sin,cos,atan2}=Math
const punto=(x,z)=>[X+cos(A)*x+sin(A)*z,Z-sin(A)*x+cos(A)*z]
const crema=0xe6e5da,arena=0xd4cebb,marfil=0xf1eee3,piedra=0xded0be
const plata=0xbac3c8,acero=0x939da1,azul=0x3f5264,cristal=0x849eab
const metal=0x49525a,humus=0x463624

// Una textura repetible y un paño recortado bastan para todas las
// hiladas claras del Madrid. El sardinel gira el aparejo 90°.
function ladrillos(T,panos){
 const lienzo=document.createElement('canvas')
 lienzo.width=512
 lienzo.height=256
 const g=lienzo.getContext('2d')
 g.fillStyle='#a5a094'
 g.fillRect(0,0,512,256)
 const tonos=['#eae6d8','#e8e5d8','#e8e6dd','#e3dfd2','#e4e3d8']
 for(let j=0;j<8;j++)for(let i=-1;i<6;i++){
  const x=(i+.5*(j%2))*512/6,y=j*32
  g.fillStyle=tonos[((i+1)*7+j*3)%5]
  g.fillRect(x+1.24,y+1.35,82.74,29.52)
  g.fillStyle='#f2efe7'
  g.fillRect(x+1.24,y+1.35,82.74,1.55)
  g.fillStyle='#cfcbbb'
  g.fillRect(x+1.24,y+29.19,82.74,1.69)
 }
 const map=new T.CanvasTexture(lienzo)
 map.colorSpace=T.SRGBColorSpace
 map.wrapS=map.wrapT=T.RepeatWrapping
 map.anisotropy=4
 const pos=[],uv=[],idx=[]
 for(const [x,y,z,w,h,giro,r=0] of panos){
  const j=pos.length/3
  for(const [s,t] of [[0,0],[1,0],[1,1],[0,1]]){
   const dx=w*(s-.5),a=x*cos(r)-z*sin(r)+dx,b=y+h*(t-.5)
   pos.push(x+cos(r)*dx,b,z-sin(r)*dx)
   if(giro)uv.push((t*h)/1.344,a/.672)
   else uv.push(a/1.344,b/.672)
  }
  idx.push(j,j+1,j+2,j,j+2,j+3)
 }
 const geometria=new T.BufferGeometry()
 geometria.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geometria.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geometria.setIndex(idx)
 geometria.computeVertexNormals()
 return {geometria,map}
}
function ventana(c,x,y,z,w,h,n,tono,cerca){
 c(x,y,z,w,h,.094,metal)
 c(x,y,z+.06,w-.111,h-.112,.053,tono)
 if(cerca){
  for(let k=0;k<=n;k++)c(x+(k/n-.5)*w,y,z+.099,.047,h,.047,plata)
  for(const s of [-1,1])c(x,y+s*.496*h,z+.097,w+.045,.053,.051,plata)
 }
}

// Los balcones con lamas llevan el pasamanos por detrás del filo.
function balcon(c,x,w,z,vidrio,cerca){
 c(x,.106,(5.815+z)/2,w,.212,z-5.815,marfil)
 ventana(c,x,1.464,5.901,w-.187,2.536,3,azul,cerca)
 if(vidrio){
  c(x,.378,z-.094,w,.397,.196,crema)
  c(x,.934,z-.059,w-.062,.731,.063,cristal)
  c(x,1.313,z-.057,w,.051,.065,plata)
  for(const s of [-1,1]){
   c(x+s*(w-.171)*.5,.387,z-.449,.172,.394,.906,crema)
   c(x+s*(w-.09)*.5,.932,z-.428,.062,.732,.816,cristal)
   c(x+s*(w-.09)*.5,1.313,z-.428,.061,.056,.858,plata)
  }
  if(cerca)for(let k=0;k<=4;k++)c(x+(k/4-.5)*(w-.092),.927,z-.026,.028,.719,.033,acero)
 }else{
  c(x,.68,z-.402,w,.968,.086,0x596371)
  c(x,1.181,z-.381,w,.05,.092,plata)
  if(cerca){
   for(let i=0;i<8;i++)c(x,.313+i*.109,z-.349,w,.046,.049,acero)
   for(let k=0;k<3;k++)c(x+(k-1)*(w-.143)*.5,.704,z-.324,.04,.942,.071,plata)
  }
 }
}
// El costado corto se reconoce por dos respiraderos de dintel alto,
// un paño ciego hacia el fondo y una sola ventana corrida oscura arriba.
function lateral(c,cerca,nivel){
 const vano=(z,w,h,y,n,tono=azul)=>{
  c(-13.765,y,z,.081,h+.104,w+.104,metal)
  c(-13.824,y,z,.052,h,w,tono)
  if(!cerca)return
  for(let i=1;i<n;i++)c(-13.872,y,z+(i/n-.5)*w,.05,h,.044,plata)
  c(-13.835,y-h*.5-.036,z,.249,.069,w+.171,arena)
 }
 if(nivel===8){
  vano(-5.016,1.144,1.093,1.772,2)
  vano(-1.789,2.157,2.195,1.353,3,cristal)
  vano(1.013,.789,.452,2.107,2)
  vano(2.478,1.132,1.091,1.778,2)
  vano(5.971,.712,.456,2.108,2)
 }else if(nivel===7){
  vano(-4.467,1.249,1.193,1.653,2)
  vano(-1.942,3.167,1.934,1.452,4,0x233449)
  vano(2.291,1.928,1.177,1.696,3)
  vano(4.166,1.031,1.192,1.693,2)
  vano(5.713,.978,1.223,1.681,2)
 }else{
  for(const z of [-2.246,2.657,4.453])vano(z,.977,1.204,1.613,2)
  for(const z of [.687,6.377])vano(z,.805,.429,2.091,2)
 }
 // El testero contiguo al parque apenas se ve. Se conservan sus
 // huecos provisionales para no trasladarle el patrón de este lado.
 for(const u of [-5.131,-1.766,1.606,4.387]){
  c(13.732,1.592,u,.137,1.388,2.039,acero)
  c(13.829,1.592,u,.076,1.274,1.918,azul)
  if(cerca)c(13.901,1.592,u,.031,1.281,.068,plata)
 }
}

// Desde Duville se distinguen dos huecos grandes a la izquierda y
// paños más cerrados hacia el parque. Los vuelos centrales llevan
// vidrio y el de la derecha combina vidrio corto y lamas retiradas.
const vuelos=[[-8.237,3.289,7.091,false],[-3.234,3.767,7.728,true],
 [1.082,1.936,7.722,true],[2.475,.842,7.109,false],[5.561,2.813,7.095,false]]
const macizos=[[-13.721,-9.878,7.064],[-6.597,-5.111,7.121],
 [-1.357,.119,7.164],[2.892,4.161,7.034],[6.958,13.721,7.038]]
function planta(c,cerca,nivel){
 // El fondo visible desde Laureles mantiene sus posiciones.
 for(const [u,l] of [[-10.931,2.051],[-6.223,1.359],[-.982,1.749],[4.913,.812],[9.291,1.628]]){
  const h=l<1?.501:1.23,y=l<1?2.003:1.576
  c(u,y,-7.541,l+.105,h+.103,.084,acero)
  c(u,y,-7.599,l,h,.063,azul)
  if(cerca){
   c(u,y,-7.664,.052,h,.039,plata)
   c(u,y-h*.5,-7.611,l+.168,.066,.252,crema)
  }
 }
 lateral(c,cerca,nivel)
 // En el escorzo de la Lonja se ve una ventana vertical en la pilastra
 // entre el vuelo de lamas y el primer balcón acristalado.
 if(nivel<8)ventana(c,-5.848,1.581,7.169,.867,1.269,2,0x33424f,cerca)
 if(nivel<7){
  for(const args of vuelos)balcon(c,...args,cerca)
  for(const [x,z,w,h,y] of [[-10.991,7.102,.862,1.691,1.567],[-.635,7.202,.851,1.324,1.591],
   [3.536,7.075,.671,.542,1.981],[8.793,7.081,1.052,1.373,1.583],[10.456,7.081,.717,.563,1.982]]){
   ventana(c,x,y,z,w,h,2,azul,cerca)
   if(cerca)c(x,y-h*.5-.051,z+.056,w+.157,.076,.209,arena)
  }
 }else if(nivel===7){
  balcon(c,-8.237,3.289,7.091,false,cerca)
  balcon(c,-3.234,3.767,7.728,true,cerca)
  ventana(c,-.634,1.492,7.179,1.057,1.819,2,azul,cerca)
  ventana(c,3.014,1.64,7.139,5.142,1.292,7,azul,cerca)
  ventana(c,8.789,1.548,7.093,1.088,1.268,2,azul,cerca)
 }else{
  ventana(c,-7.797,1.585,7.128,2.827,1.576,4,cristal,cerca)
  ventana(c,-3.417,1.585,7.128,2.963,1.576,4,cristal,cerca)
  balcon(c,1.326,2.817,7.166,false,cerca)
  ventana(c,6.639,1.679,7.13,6.178,1.201,7,cristal,cerca)
  ventana(c,11.067,1.81,7.127,1.008,.737,2,azul,cerca)
 }
}
function cubierta(c,tela){
 // El cuarto elevado queda entre las dos cotas de la azotea.
 c(-.089,H-.112,-.034,27.573,.224,15.097,marfil)
 c(0,H+.033,-.031,27.263,.071,14.792,0x9d9c94)
 for(const s of [-1,1]){
  c(s*13.621,H+.189,0,.157,.379,14.871,crema)
  c(0,H+.189,s*7.443,27.346,.379,.159,crema)
 }
 c(-1.398,H+2.244,.641,5.579,4.413,4.229,crema)
 c(-1.407,H+4.501,.645,5.732,.157,4.393,marfil)
 c(-1.407,H+4.617,.645,5.428,.081,4.078,arena)
 tela(-1.398,H+2.244,2.771,5.576,4.408)
 tela(-4.201,H+2.244,.641,4.222,4.411,false,-Math.PI/2)
 c(-4.219,H+3.791,-.772,.075,1.115,.717,metal)
 c(-4.267,H+3.791,-.772,.031,1.003,.635,0x22303b)
 c(-.833,H+2.213,2.806,.791,1.801,.105,metal)
 c(-1.416,H+4.901,.419,.062,.594,.062,acero)
}
function torre(d,c,tela){
 const medio=(base+H)/2,h=H-base
 // Hueco de una sola altura para mostrar el interior de la galería.
 c(0,base+paso/2,-.825,27.44,paso,13.366,crema)
 const corte=base+2*paso
 c(0,(H+corte)/2,-.825,27.44,H-corte,13.366,crema)
 c(0,corte-paso/2,-3.729,27.44,paso,7.558,crema)
 c(-10.33,corte-paso/2,2.954,6.78,paso,5.808,crema)
 c(6.09,corte-paso/2,2.954,15.26,paso,5.808,crema)
 c(-4.554,medio,-7.728,.868,h,.519,arena)
 c(-7.359,medio,-7.954,.576,h,.926,crema)
 tela(0,medio,-7.521,27.434,h,false,Math.PI)
 for(const s of [-1,1]){
  tela(s*13.735,medio,-.222,14.559,h,false,s*Math.PI/2)
 }
 // Los últimos dos registros cambian de distribución. La fila bajo
 // la cubierta no implica que haya viviendas numeradas en un piso 10.
 const muro=(x1,x2,z,y,h)=>{
  c((x1+x2)/2,y+h/2,(z+5.737)/2,x2-x1,h,z-5.737,crema)
  tela((x1+x2)/2,y+h/2,z+.013,x2-x1,h)
 }
 for(const [i,[a,b,z]] of macizos.entries())muro(a,b,z,base,(i<2?8:7)*paso)
 muro(-1.357,13.721,7.062,base+7*paso,paso)
 muro(-13.721,-.078,7.053,base+8*paso,paso+.254)
 muro(2.729,13.721,7.053,base+8*paso,paso+.254)
 for(let j=0;j<9;j++){
  const y=base+j*paso,n=j<7?0:j
  d.planta('riomar-madrid-'+n,0,y,0,0,1,emitir=>planta(emitir,d.detalle,n))
  for(const [x,w,z,vidrio] of j<7?vuelos:j===7?vuelos.slice(0,2):[[1.326,2.817,7.166,false]]){
   tela(x,y+.105,z+.012,w-.006,.21,true)
   if(vidrio){
    tela(x,y+.355,z+.014,w-.006,.306)
    tela(x,y+.54,z+.014,w-.006,.078,true)
   }
  }
 }
 cubierta(c,tela)
}

function placa(g){
 g.textAlign='center'
 g.textBaseline='middle'
 g.save()
 g.translate(512,0)
 g.scale(2.23,1)
 for(const s of [1,0]){
  g.fillStyle=s?'#636467':'#a6aab1'
  g.font='600 21px Georgia,serif'
  g.fillText('E D I F I C I O',s,16+2*s)
  g.font='bold 63px Georgia,serif'
  g.fillText('M A D R I D',s,62+2*s)
  g.font='bold 27px Georgia,serif'
  g.fillText('59B-65',s,108+2*s)
 }
 g.restore()
}
function acceso(d,c,tela){
 c(0,1.427,-4.115,27.429,4.774,6.8,crema)
 c(1.12,1.427,1.489,12.514,4.774,4.408,crema)
 c(-5.165,1.923,2.933,.077,2.999,1.362,metal)
 c(-5.218,1.926,2.933,.034,2.924,1.289,0x182832)
 c(-5.241,3.05,2.933,.037,.069,1.345,plata)
 c(-9.425,.041,2.438,8.58,.702,6.324,piedra)
 c(-12.687,1.862,1.731,.682,3.579,.713,crema)
 c(-8.691,1.862,1.731,.698,3.579,.713,crema)
 c(-11.996,.518,5.637,3.156,.604,.351,crema)
 c(-11.996,.816,5.643,3.147,.095,.386,marfil)
 for(let i=0;i<3;i++)flores(d,-12.785+i*.765,.482,6.175,59+i)
 c(-11.987,.067,6.243,3.15,.854,.812,piedra)
 c(0,3.663,5.427,27.438,.332,4.046,marfil)
 c(-.032,1.629,4.512,6.758,3.915,2.734,arena)
 // La abertura sobre el letrero corre hasta el pilar del vestíbulo.
 c(-6.629,1.101,5.638,6.358,3.163,.339,crema)
 tela(-6.629,1.289,5.826,6.362,2.296)
 tela(-6.629,2.563,5.826,6.362,.241,true)
 d.panel(-6.151,1.923,5.858,0,2.623,.727,'riomar-madrid',placa)
 for(const [x,w] of [[-10.114,.639],[-3.135,.691],[3.23,.636],[8.834,.722],[12.828,.726]]){
  c(x,1.327,5.547,w,4.359,.846,crema)
  tela(x,1.75,5.982,w,3.491)
 }
 // Vidrio oscuro con cuatro paños fijos y dos hojas centrales.
 for(const [x,w,z,n] of [[.059,5.652,5.947,6],[4.297,1.473,5.821,1]]){
  ventana(c,x,2.024,z,w,2.962,n,0x263947,d.detalle)
  c(x,3.082,z+.111,w,.062,.045,plata)
  if(n===6){
   for(const s of [-1,1])c(x+s*1.88,1.695,z+.114,1.881,.048,.042,plata)
  }else c(x,1.695,z+.116,w,.048,.042,plata)
 }
 for(const s of [-1,1]){
  c(.062+s*.097,1.695,6.137,.028,.949,.044,plata)
  if(d.detalle)for(const a of [-1,1])c(.061+s*.098,1.694+a*.376,6.098,.034,.033,.118,acero)
 }
 // Descanso y tres peldaños de piedra clara con el borde despejado.
 c(1.118,-.111,6.292,7.936,1.24,2.826,piedra)
 c(1.107,.537,6.727,7.956,.066,1.988,marfil)
 for(let i=0;i<3;i++){
  const t=.381-i*.181,z=7.905+i*.402
  c(1.101,(t-.814)*.5,z,7.948,t+.814,.403,piedra)
  c(1.101,t+.018,z+.018,7.974,.039,.419,marfil)
 }
 if(d.detalle){
  for(let i=0;i<9;i++)c(-2.413+.858*i,.571,6.832,.008,.006,1.754,arena)
  for(let i=0;i<4;i++)c(-6.365+4.22*i,3.496,6.509,.391,.057,.35,0xfdf5da)
 }
 // Bajo el vuelo del ala derecha se ve una baranda exterior.
 c(10.511,.019,6.45,4.773,1.075,.192,crema)
 for(const h of [.711,1.103])c(10.512,h,6.458,4.781,.047,.066,plata)
 for(let i=0;i<5;i++)c(8.197+1.145*i,.809,6.461,.046,.559,.054,acero)
}
function flores(d,x,y,z,i){
 const a=sin(i*12.1)*.45,h=.284+.094*cos(i*12.2)
 d.esfera(x,y+h*.447,z,.263,h*.684,.291,i%3===0?0x435c21:0x526732)
 if(!d.detalle)return
 for(let j=0;j<7;j++)d.mata(x,y+h*.228,z,.358+.117*cos(2.392*j+i),a+j*2.392,j%3?0x4c6c26:0x728331)
 if(i%3===1)return
 const r=y+h+.202
 d.viga(x,y+h*.446,z,x+a*.159,r,z+.016,.009,0x6d7f35)
 for(let k=-1;k<=1;k++)d.esfera(x+a*.159+k*.022,r+.028*cos(k*2),z+.019,.021,.051,.014,k?0xe88629:0xffb536)
}
function antejardin(d,c,tela){
 // Jardinera con borde de ladrillo de canto y flores naranjas.
 const x=-6.624,z=7.688
 c(x,-.031,z,7.358,1.087,3.643,crema)
 c(x,.507,z,7.062,.081,3.317,humus)
 for(const s of [-1,1]){
  c(x+3.604*s,.548,z,.169,.104,3.671,marfil)
  c(x,.548,z+1.763*s,7.331,.099,.125,marfil)
 }
 tela(x,.312,9.524,7.299,.381,true)
 const n=d.detalle?17:11
 for(let i=0;i<n;i++)for(let j=0;j<3;j++)
  flores(d,x-3.169+i*6.338/(n-1)+.091*sin(i+j),.53,6.593+j*1.109+.201*cos(2.697*i+j),i*3+j)
 for(let j=0;j<3;j++)flores(d,5.259+j*.243,.245,7.136+.385*cos(j),55+j)
 c(5.503,-.169,7.163,1.302,.792,1.723,piedra)
 if(d.detalle){
  for(let j=0;j<3;j++){
   const x=-9.259+.154*j,z=7.957+.319*j,h=1.591+.327*j
   d.viga(x,.573,z,x+.19,h,z,.03,0x70503e)
   for(let k=0;k<12;k++)d.mata(x+.198,h-.388*k/12,z,.624,j+k*2.372,k%2?0x41712b:0x35572a)
  }
 }
 // Explanada con ligera pendiente transversal hacia el parque.
 for(let i=0;i<18;i++){
  const x=-12.571+i*1.472,y=-.046-.041*x
  const desde=x< -2.8?9.516:x<4.736?8.892:5.691
  c(x,y-.346,(desde+15.224)/2,1.475,.692,15.224-desde,0xa8a8a7)
 }
}

// La muestra interior queda tras una sola corredera. La posición dentro
// del tercer piso es provisional. Solo se ven el estar y la cocina.
const suelo=base+paso+.225,roble=0xd2bda2,topo=0xb8a498,hueso=0xf3ece2
const cuero=0xe5d1b3,grafito=0x23252a,pizarra=0x706867
function estar(c,cerca){
 c(-4.24,-.112,2.954,5.4,.224,5.801,piedra)
 c(-4.24,2.627,2.954,5.4,.283,5.807,hueso)
 c(-4.24,1.23,.073,5.4,2.52,.046,topo)
 c(-1.569,1.231,2.954,.058,2.52,5.805,hueso)
 c(-6.911,1.231,2.954,.058,2.52,5.805,hueso)
 c(-5.082,1.231,5.161,.117,2.52,1.369,topo)
 c(-5.011,1.608,5.142,.049,1.116,.728,0x372b25)
 c(-4.978,1.608,5.142,.024,1.024,.647,0x976d51)
 c(-3.32,1.16,5.751,3.41,2.33,.04,0xe0d3b8)
 for(let i=0;i<6;i++)c(-4.741+i*.563,1.16,5.701,.539,2.32,.041,i%2?0xf9f6eb:0xfffdf2)
 c(-3.315,2.366,5.711,3.414,.215,.192,topo)
 c(-2.155,1.069,.144,.919,2.136,.113,roble)
 c(-4.481,1.243,.578,.161,2.497,.973,topo)
 c(-4.38,1.048,.582,.055,2.09,.865,roble)
 c(-2.499,1.083,.224,.176,.028,.06,metal)
 c(-3.447,.049,.115,1.656,.101,.047,piedra)
 // Cocina en L con barra de canto continuo y nevera en el paso lateral.
 c(-5.729,1.233,.586,2.334,2.506,1.069,hueso)
 c(-6.513,.437,2.367,.692,.828,2.475,roble)
 c(-5.557,.437,1.442,1.222,.828,.636,roble)
 c(-6.51,.853,2.381,.745,.064,2.514,pizarra)
 c(-5.537,.853,1.453,1.218,.064,.669,pizarra)
 c(-6.68,2.037,2.374,.405,.876,2.49,roble)
 c(-5.513,2.037,1.327,1.949,.876,.416,roble)
 c(-5.54,1.544,1.432,.778,.135,.585,grafito)
 c(-5.552,.896,1.475,.619,.037,.513,grafito)
 c(-5.552,.456,1.778,.626,.669,.049,grafito)
 c(-5.552,.693,1.816,.574,.044,.042,plata)
 c(-6.457,.891,2.517,.461,.018,.613,acero)
 c(-6.441,.906,4.112,.784,1.801,.88,acero)
 c(-6.028,1.252,4.112,.055,.023,.866,grafito)
 c(-5.986,1.193,5.72,1.81,2.382,.06,arena)
 c(-5.986,1.507,5.668,1.659,1.384,.066,plata)
 for(const s of [-1,1]){
  c(-5.986+.401*s,1.52,5.612,.774,1.291,.06,0xd2e9ee)
  c(-5.986+.401*s,.99,5.574,.772,.226,.04,s>0?0x9eb083:0x80956c)
 }
 c(-4.681,1.069,2.287,.451,.063,2.173,pizarra)
 c(-4.681,.521,3.341,.451,1.042,.067,pizarra)
 if(!cerca)return
 for(let i=0;i<10;i++)for(let j=0;j<7;j++){
  const w=5.274/7
  c(-6.879+w*(j+.5),.003,.379+.566*i,w-.002,.006,.564,
   [0xd6c4a9,0xd9c8b3,0xe2d1b9,0xddcdb9,0xc8b8a3][(j*j+i*3+j*i)%5])
 }
 for(const x of [-2.564,-1.743])c(x,1.068,.208,.053,2.131,.063,0xbfa78c)
 for(const x of [-6.263,-5.895,-5.163,-4.789])c(x,2.048,1.542,.008,.846,.019,0x978476)
 for(let i=1;i<6;i++)c(-6.47,2.042,1.124+i*.415,.025,.856,.009,0xa69781)
 for(let i=0;i<3;i++)c(-6.162,.138+i*.219,3.244,.034,.018,.47,acero)
 for(let i=0;i<2;i++)c(-6.02,.729,4.481-i*.083,.058,.226,.076,0x616a72)
 c(-6.463,1.041,2.913,.037,.364,.037,plata)
 c(-6.463,1.21,2.791,.037,.037,.275,plata)
 c(-6.463,1.184,2.664,.036,.092,.037,plata)
 c(-4.435,1.417,1.321,.047,.197,.129,marfil)
 for(const x of [-3.01,-3.986])c(x,1.105,.104,.077,.146,.028,marfil)
}
// Reflejo fijo para la vista «cocina». Proyectamos los mismos muebles
// sobre el espejo a través del ojo simétrico, sin una segunda escena.
const ojoCocina=[-1.911,1.456,4.55]
function espejo(T){
 const lienzo=document.createElement('canvas')
 lienzo.width=lienzo.height=256
 const g=lienzo.getContext('2d'),[x,y,z]=ojoCocina,f=z-.201,caras=[]
 const proyectar=(a,b,h)=>{
  const s=f/(f+h-.201)
  return [128+234*(x+3.506+(a-x)*s),128-234*(y-1.271+(b-y)*s)]
 }
 estar((u,v,k,w,h,m,color)=>{
  if(k<=.265)return
  const a=u-w/2,b=u+w/2,r=v-h/2,t=v+h/2,p=Math.max(.202,k-m/2),q=k+m/2
  const cara=(z,tono,...pt)=>caras.push([z,tono,pt.map(v=>proyectar(...v)),color])
  cara(p,1,[a,r,p],[b,r,p],[b,t,p],[a,t,p])
  const l=x>b?b:a
  if(x>b||x<a)cara(k,.75,[l,r,p],[l,r,q],[l,t,q],[l,t,p])
  if(y>t)cara(k,1.1,[a,t,p],[b,t,p],[b,t,q],[a,t,q])
 },false)
 g.fillStyle='#deecf1'
 g.fillRect(0,0,256,256)
 for(const [,tono,pt,col] of caras.sort((a,b)=>b[0]-a[0])){
  const canal=s=>Math.min(255,Math.round((col>>s&255)*tono))
  g.fillStyle='rgb('+[canal(16),canal(8),canal(0)].join(',')+')'
  g.beginPath()
  for(const [a,b] of pt)g.lineTo(a,b)
  g.closePath()
  g.fill()
 }
 g.fillStyle='rgba(179,205,214,.23)'
 g.fillRect(0,0,256,256)
 const map=new T.CanvasTexture(lienzo)
 map.colorSpace=T.SRGBColorSpace
 return {geometria:new T.CircleGeometry(.547,48),map}
}
function muebles(d,c){
 d.planta('riomar-madrid-estar',0,suelo,0,0,1,poner=>estar(poner,d.detalle))
 const coj=(x,y,z,w,h,f)=>d.cojin(x,suelo+y,z,w*.5,h*.5,f*.5,cuero)
 for(const [x,z,t,n] of [[-3.109,4.921,1,2],[-2.943,2.207,-1,1]]){
  const w=.694*n
  c(x,suelo+.072,z,w+.17,.112,.662,0x544135)
  coj(x,.249,z,w+.478,.346,.911)
  for(let i=0;i<n;i++){
   const u=x+(i-(n-1)*.5)*.694
   coj(u,.415,z-.078*t,.704,.198,.712)
   coj(u,.686,z+.291*t,.717,.578,.283)
   if(d.detalle)coj(u,.596,z+.179*t,.654,.224,.156)
  }
  for(const s of [-1,1]){
   coj(x+s*(w+.233)*.5,.442,z,.232,.378,.839)
   coj(x+s*(w+.202)*.5,.617,z-.063*t,.278,.149,.616)
  }
 }
 c(-4.106,suelo+.168,3.711,.619,.233,.681,0x58453c)
 coj(-4.106,.283,3.711,.69,.382,.724)
 d.cristalClaro(-2.993,suelo+.434,3.593,1.379,.027,.717,0xb2c6bd)
 for(const s of [-1,1]){
  c(-2.993+s*.546,suelo+.187,3.593,.143,.364,.544,grafito)
  d.tronco(-2.993+s*.546,suelo+.391,3.593,.041,.041,.067,acero)
 }
 d.redondo(-3.506,suelo+1.271,.143,.562,.562,.026,metal)
 d.redondo(-3.506,suelo+1.271,.167,.549,.549,.027,0xadc0c1)
 if(!d.detalle)return
 d.superficie(-3.506,suelo+1.271,.201,'Sala de Madrid · espejo',espejo)
 d.caja(-4.681,suelo+1.103,2.287,.451,.011,2.173,0,pizarra,'lavado')
 d.caja(-4.681,suelo+.521,3.379,.451,1.042,.011,0,pizarra,'lavado')
 for(let i=0;i<5;i++){
  const q=i*2
  d.esfera(-4.961,suelo+1.51+.261*cos(q),5.128+.107*sin(q),.011,.052+.029*i,.117,i%2?0x623b29:0xb29164)
 }
 for(let i=0;i<4;i++){
  const x=-5.558+.155*(i%2?1:-1),z=1.466+.121*(i<2?1:-1)
  d.tronco(x,suelo+.926,z,.088,.088,.024,0x555456)
  d.tronco(x,suelo+.949,z,.068,.068,.022,grafito)
 }
 // Tres arcos de la lámpara. Los tensores convergen en el rosetón.
 const x=-3.108,z=3.575
 d.tronco(x,suelo+2.461,z,.093,.093,.059,metal)
 for(let k=0;k<3;k++){
  const u=.432*cos(k*2.094),v=.432*sin(k*2.094)
  const p=t=>[x+u*t,suelo+1.92+.033*k+.148*t*t,z+v*t]
  for(let i=0;i<10;i++)d.viga(...p(i*.2-1),...p(i*.2-.8),.027,plata)
  for(const s of [-1,1])d.viga(...p(s),x,suelo+2.445,z,.004,acero)
 }
}

function perspectiva(vista,nombre,i,j,h,inclinacion,campo){
 const [x,z]=punto(i,j)
 return {vista,nombre,origen:[X,Z],ojo:[x,h,z],rumbo:atan2(X-x,z-Z),inclinacion,campo}
}
function toma(vista,nombre,u,h,v,a,e,campo,encuadre){
 const [x,z]=punto(u,v)
 return {vista,nombre,origen:[X,Z],ojo:[x,h,z],rumbo:a-A,inclinacion:e,campo,encuadre}
}
const [x,z]=punto(-7.033,25.292),[u,v]=punto(-.517,6.81)
export const rioMadrid=[{
 id:'riomar-torre-parque-64',n:'Edificio Madrid',dir:'Calle 85 #59B-65 · Riomar',
 x,z,a:atan2(u-x,z-v),elevacion:-.222,radio:124,
 pisosJuego:9,alturaJuego:H,ocultar:[[X,Z]],
 edificio:{x:X,z:Z,h:H,ancho:27.69,encuadre:.542,nombre:'Edificio Madrid'},
 perspectivas:[perspectiva('costado','Costado y calle 85',-43.111,25.712,28.101,.218,49),
  perspectiva('cubierta','Cubierta y parte posterior',-39.472,-29.191,41.827,.464,48),
  toma('lonja','Desde la otra acera en 2019',22.46981,1.54,31.2364,-.8399847,-.195969,31.09961,.43478),
  toma('sala','Sala de muestra',-2.673,suelo+1.526,.448,3.372,.164,58,.682),
  toma('cocina','Cocina y recibidor',ojoCocina[0],suelo+ojoCocina[1],ojoCocina[2],-.627,.15,63,.83)],
 alcance:'Acceso y balcón en fotos de calle. Costado, paños superiores y cubierta en tres vistas aéreas. Sala y cocina según la galería. Ubicación interior, alturas y lado del parque estimados.',
 fuente:'https://grupovpglobal.com/inmobiliaria/',
 dibujar(d){
  d.orientar(X,Z,A)
  const c=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t),panos=[]
  const tela=d.detalle?(...p)=>panos.push(p):()=>{}
  torre(d,c,tela)
  muebles(d,c)
  acceso(d,c,tela)
  antejardin(d,c,tela)
  if(d.detalle)d.superficie(0,0,0,'Ladrillo claro del Madrid',T=>ladrillos(T,panos))
  d.orientar()
 }
}]
