// Dos manzanas junto a la calle 86. La foto de Duville orienta algunos
// paños de cubierta. Las fachadas se interpretan sobre sus plantas OSM.
// Véase source/barranquilla/norte/rioManzanas86.md para el alcance por vista.
const {atan2,cos,sin,hypot}=Math
// Centro, giro, lado frontal elegido, vértices medidos en los ejes de cada pieza.
const formas=[
 [-1735.3,-1423.8,-0.71701,3,[[10.242,11.9],[10.454,-11.9],[-10.166,-11.966],[-10.454,11.9]]], // 674746538
 [-1719.8,-1412.3,-0.72262,3,[[6.153,12.573],[6.246,-12.573],[-6.087,-12.498],[-6.246,12.573]]], // 674746537
 [-1715.3,-1450.7,-2.25997,2,[[18.443,-7.81],[-18.419,-7.887],[-18.315,7.964],[18.483,7.964]]], // 674746536
 [-1684.7,-1478.3,-0.67139,3,[[4.688,3.811],[4.698,-3.732],[-4.626,-3.732],[-4.636,3.811]]], // 675002178
 [-1676.2,-1485.9,-2.29616,2,[[6.311,-18.96],[-6.578,-19.026],[-6.386,19.026],[6.578,19.026]]], // 674747699
 [-1630.6,-1510.1,2.49971,1,[[-6.146,-8.89],[-6.274,8.81],[6.086,8.81],[6.214,-8.89]]], // 674747726
 [-1698.5,-1436.4,2.4398,0,[[-6.383,11.812],[6.319,11.812],[6.447,-11.736],[-6.254,-11.736]]], // 674746535
 [-1683.6,-1428.8,2.45928,1,[[-6.092,-10.511],[-6.262,10.371],[6.107,10.371],[6.34,-10.434]]], // 675003471
 [-1657.4,-1409.6,2.49393,4,[[7.195,3.71],[5.196,3.718],[5.413,-11.243],[-7.007,-11.251],[-7.213,11.35],[7.207,11.35]]], // 674747703
 [-1667,-1421.3,2.43457,0,[[-6.745,5.499],[6.803,5.499],[6.885,-5.488],[-6.662,-5.488]]], // 674747705
 [-1714.7,-1393.9,-0.65084,3,[[8.104,8.661],[8.157,-8.6],[-8.104,-8.661],[-8.237,8.661]]], // 674912662
 [-1685.1,-1387,-0.62746,4,[[13.834,-14.48],[4.673,-14.507],[4.565,-5.287],[-13.697,-5.26],[-13.834,14.48],[13.589,14.48]]], // 674911859
 [-1607.8,-1491.8,2.48303,1,[[-5.172,-15.344],[-5.37,15.283],[5.251,15.283],[5.449,-15.344]]], // 674747725
 [-1619,-1497.8,2.47722,1,[[-5.288,-15.673],[-5.333,15.735],[5.209,15.735],[5.333,-15.735]]], // 675003481
 [-1660.2,-1429.2,2.46685,0,[[-1.249,2.92],[1.312,2.92],[1.39,-2.905],[-1.171,-2.905]]], // 675003466
 [-1663.1,-1431.9,2.46107,0,[[-1.358,2.772],[1.344,2.772],[1.421,-2.694],[-1.358,-2.632]]], // 675003468
 [-1667.3,-1434.8,2.46347,2,[[2.269,-3.24],[-2.213,-3.225],[-2.41,3.225],[2.213,3.225]]] // 675003469
]
const cal=0xf3ecdb,arena=0xcdbea5,piedra=0x978b7a,claro=0xe1e0db
const cedro=0x975839,bronce=0x604638,barro=0xb55b3b,pizarra=0x394147,cristal=0x415c68
const punto=([x,z,a],u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]

function casa(d,i,h,pared,base,techo){
 const [x,z,a,k,p]=formas[i]
 d.orientar(x,z,a)
 // La planta se prolonga bajo el terreno. El zócalo y la azotea comparten
 // sus retranqueos. El faldón, si existe, parte de la altura del último muro.
 function paño(y,l,tono){
  d.superficie(0,y,0,'Perímetro de la calle 86',T=>{
   const f=new T.Shape()
   p.forEach(([u,v],j)=>j?f.lineTo(u,-v):f.moveTo(u,-v))
   f.closePath()
   const geometria=new T.ExtrudeGeometry(f,{depth:l,bevelEnabled:false})
   geometria.rotateX(-Math.PI/2)
   return {geometria}
  },tono)
 }
 paño(-1.06,1.452,base)
 paño(.392,h-.465,pared)
 paño(h-.073,.072,techo??arena)
 function lado(j=k){
  const [u,v]=p[j],[U,V]=p[(j+1)%p.length],b=atan2(v-V,U-u),l=hypot(u-U,v-V)
  function c(r,y,t,w,H,f,color,acabado){
   d.caja(u+r*cos(b)+t*sin(b),y,v-r*sin(b)+t*cos(b),w,H,f,b,color,acabado)
  }
  function vano(r,y,w,H,tono=cristal,reja=false){
   c(r,y,.05,w+.138,H+.195,.124,bronce)
   c(r,y,.118,w,H,.054,tono)
   c(r,y-H/2-.09,.115,w+.29,.115,.262,arena)
   if(!d.detalle)return
   const n=Math.ceil(w/.904)
   for(let q=1;q<n;q++)c(r+w*(q/n-.5),y,.165,.039,H,.052,cal)
   c(r,y+H*.26,.163,w,.055,.047,cal)
   if(reja){
    const m=Math.ceil(w/.194)
    for(let q=0;q<m;q++)c(r+w*((q+.5)/m-.5),y,.205,.026,H+.175,.036,pizarra)
    c(r,y-H*.26,.214,w,.038,.039,pizarra)
   }
  }
  function serie(n,y,w,H,margen=.5){
   for(let j=0;j<n;j++)vano(margen+(l-margen*2)*(j+.5)/n,y,w,H)
  }
  function puerta(r,s,w,t,tono=cedro){
   c(r,s+1.116,.075,w+.285,2.368,.206,bronce)
   c(r,s+1.094,.215,w,2.196,.109,tono)
   c(r,s+2.426,t*.5,w+.809,.185,t+.099,cal)
   c(r,s+2.309,t*.5,w+.748,.05,t,arena)
   for(let j=0;j<Math.max(1,Math.round((s+.36)/.16));j++)
    c(r,s-.68-j*.157,.462+j*.328,w+.364,1.344,.353,piedra,'lavado')
   if(!d.detalle)return
   for(let j=0;j<7;j++)c(r,s+.2+j*.284,.281,w-.023,.021,.023,bronce)
   c(r-w*.38,s+1.063,.314,.043,.451,.059,cal)
   c(r+w*.289,s+1.241,.293,w*.218,1.55,.052,cristal)
  }
  function porton(r,s,w,tono){
   c(r,s+.95,.075,w+.239,2.61,.19,bronce)
   c(r,s+.915,.21,w,2.51,.095,tono)
   c(r,s+2.356,.433,w+.454,.167,.937,cal)
   if(!d.detalle)return
   for(let j=0;j<13;j++)c(r,s-.212+.19*j,.278,w,.039,.055,bronce)
   for(let j=0;j<4;j++)c(r+w*((j+.5)/4-.5),s+1.752,.292,w*.191,.191,.064,cristal)
  }
  function terraza(r,s,w,b,tono){
   c(r,s-.092,b/2,w,.185,b+.104,tono,'lavado')
   c(r,s+.504,b-.05,w,.993,.073,pizarra)
   c(r,s+.505,b,w-.126,.796,.054,cristal)
   c(r,s+1.024,b,w+.049,.055,.129,cal)
   for(const q of [-1,1])c(r+q*(w/2-.071),s+.507,b/2,.142,1.024,b,tono)
   if(d.detalle){
    const n=Math.ceil(w/1.1)
    for(let j=1;j<n;j++)c(r+w*(j/n-.5),s+.524,b+.05,.044,.947,.049,pizarra)
   }
  }
  return {l,c,vano,serie,puerta,porton,terraza}
 }
 for(let j=0;j<p.length;j++){
  const {l,c}=lado(j)
  c(l/2,h-.141,.031,l,.261,.163,techo??cal)
  if(techo)c(l/2,h-.015,.053,l,.059,.205,cal)
  if(d.detalle){
   c(l/2,.117,.021,l,.587,.088,base,'lavado')
   c(l/2,h-.315,.027,l,.037,.127,piedra)
  }
 }
 return lado
}

function jardin(d,x,z,w,y,flor){
 d.caja(x,y-.514,z,w,1.028,.849,0,arena,'lavado')
 d.caja(x,y+.035,z,w-.142,.077,.715,0,0x4c392c)
 const n=Math.ceil(w/.511)
 for(let j=0;j<n;j++){
  const u=x+w*((j+.5)/n-.5),h=.588+.216*sin(3.404*j+x)
  d.mata(u,y+.068,z,h,j*2.04,j%3?0x547343:0x719349)
  if(d.detalle){
   d.mata(u+.154,y+.063,z+.139,h*.813,3.4*j,0x425f2b)
   if(j%2===0)d.racimo(u,y+h*.82,z+.119,.248,j,flor)
  }
 }
}

function celosia(f,r,y,w,h,n,tono){
 f.c(r,y,.112,w,h,.193,0x403937)
 for(let j=0;j<n;j++)f.c(r+w*((j+.5)/n-.5),y,.26,.082,h,.246,tono)
}

function galeria(f,a,b,altura,fondo,n,tono){
 f.c((a+b)/2,altura,fondo*.5,b-a+.631,.217,fondo+.18,tono,'lavado')
 f.c((a+b)/2,altura-.148,fondo-.103,b-a+.353,.087,.191,bronce)
 for(let j=0;j<n;j++){
  const u=a+(b-a)*j/(n-1)
  f.c(u,altura*.5-.414,fondo-.129,.277,altura+.828,.271,tono,'lavado')
 }
}

// Entre 59 y 59B, junto a la 86. Los tres cuerpos de dos y tres
// plantas coinciden con la franja de paños claros del panorama de Duville.
function esquina(d){
 const lado=casa(d,0,9.36,0xeee9e0,0xc0b097,0xf0edeb),f=lado(),l=lado(2)
 f.porton(3.533,.53,5.324,0xc8b9a6)
 f.puerta(8.418,.81,1.889,2.018)
 f.vano(14.584,1.923,5.993,1.72)
 galeria(f,10.57,18.773,3.021,2.492,3,cal)
 for(const y of [4.797,7.748]){
  f.vano(3.441,y,4.581,1.434)
  f.vano(8.494,y,2.021,.892)
  f.vano(14.768,y,6.674,1.997)
  f.terraza(14.791,y-1.093,8.776,1.439,cal)
 }
 f.c(10.326,4.266,.468,.574,9.703,1.033,0xbfa890,'lajas')
 f.c(19.334,4.266,.468,.574,9.703,1.033,0xbfa890,'lajas')
 for(const r of [2.667,7.142,16.857,21.382]){
  for(const y of [1.869,4.806,7.759])l.vano(r,y,2.822,1.353,cristal,y<2)
 }
 celosia(l,11.871,5.552,3.34,6.564,13,arena)
 for(const i of [0,1])for(const y of [1.91,4.809,7.717])lado(i).serie(i?5:6,y,1.772,1.126)
 for(const v of [3.035,6.062])l.c(l.l/2,v,.204,l.l,.221,.493,cal)
 d.adoquin(-6.96,16.321,5.803,8.427,0xb9a48f)
 d.adoquin(-2.04,16.428,2.231,8.333,piedra)
 jardin(d,4.026,15.342,7.822,.904,0xd16e4e)
 d.orientar()
}

function vecino(d){
 const lado=casa(d,1,6.24,0xe6dac5,0xb29e88,0xdfddda),f=lado()
 f.puerta(5.681,.735,1.322,1.406,bronce)
 f.vano(2.261,1.903,2.696,1.521,cristal,true)
 f.porton(9.01,.50,4.386,0xa47357)
 f.vano(3.332,4.618,4.627,1.679)
 f.terraza(3.339,3.505,5.438,1.126,cal)
 for(const r of [7.341,10.245])f.vano(r,4.522,2.105,1.092)
 celosia(f,6.335,4.575,.633,2.55,4,cedro)
 f.c(9.01,3.202,.59,5.372,.363,1.311,0xac856b,'lajas')
 for(const j of [0,2]){
  const s=lado(j)
  s.serie(6,1.751,1.647,1.183)
  for(const r of [2.989,9.904,15.872,21.911])s.vano(r,4.582,2.549,1.301)
 }
 lado(1).serie(3,1.557,1.823,1.271)
 lado(1).serie(3,4.669,1.823,1.344)
 d.adoquin(2.774,17.627,4.847,9.757,0xac8c79)
 jardin(d,-4.077,14.739,3.171,.763,0xe7c060)
 d.orientar()
}

function frenteAncho(d){
 const lado=casa(d,2,6.24,0xf0e5d4,0xbba48c,0xe3dfd4),f=lado()
 // Ejes independientes hacia las dos esquinas de la 86.
 f.porton(32.984,.512,5.446,0xd6c8b3)
 f.puerta(18.146,.417,2.322,2.364)
 for(const r of [4.148,11.145,22.852,27.476])f.vano(r,1.719,r<13?4.424:2.85,1.632)
 for(const r of [4.148,11.145,22.852,27.476,32.894])f.vano(r,4.492,r<13?4.424:2.85,1.583)
 f.vano(18.146,4.492,3.179,1.911)
 f.terraza(18.146,3.383,4.36,2.036,arena)
 galeria(f,1.013,14.287,2.778,2.119,3,cal)
 galeria(f,20.895,29.405,2.96,1.158,3,0xd1baa0)
 for(const r of [15.689,20.532])f.c(r,2.799,.971,.426,6.401,2.121,0x967460,'lajas')
 for(let j=0;j<9;j++)lado(0).vano(2.4+4.018*j,j%2?4.539:2.516,1.865,1.314)
 for(const j of [1,3])for(const y of [1.609,4.513])lado(j).serie(3,y,2.331,1.458)
 d.adoquin(-.17,13.766,2.973,10.462,0xaf9a88)
 d.adoquin(14.68,13.718,5.812,10.317,0xcbb7a3)
 jardin(d,-10.447,11.269,9.05,.158,0xf2d3a3)
 jardin(d,6.763,11.471,7.609,.686,0xb8395b)
 d.orientar()
}

function pequeno(d){
 const lado=casa(d,3,10/3,0xd8cbbb,0x9b8978,0xb0b0a8),f=lado()
 f.puerta(6.83,.217,1.539,.847)
 f.vano(3.053,1.53,3.512,1.205,cristal,true)
 f.c(3.047,2.573,.42,4.388,.191,.951,arena)
 for(const j of [0,2])lado(j).serie(2,1.931,1.156,.767)
 lado(1).serie(2,1.822,1.953,.841)
 jardin(d,-1.635,4.498,3.84,.343,0xc74464)
 d.orientar()
}

function costadoLargo(d){
 const lado=casa(d,4,6,0xe9ddc8,0xb8a08a,0xccc6b8),f=lado(),l=lado(1)
 f.vano(3.913,1.534,5.447,1.814)
 f.puerta(9.283,.492,2.213,1.89)
 f.vano(3.913,4.338,5.272,1.716)
 f.vano(9.283,4.338,2.879,1.47)
 f.terraza(7.175,3.079,8.586,1.464,cal)
 celosia(f,7.426,1.739,1.04,2.44,6,bronce)
 f.c(.836,2.769,.248,.396,6.107,.629,0xbc8571,'lajas')
 for(const r of [2.762,6.446,14.161,23.294,30.366,34.43]){
  l.vano(r,1.692,1.829,1.246,cristal,true)
  l.vano(r,4.458,1.849,1.278)
 }
 for(const r of [10.438,18.643,26.265])celosia(l,r,3.423,2.329,4.026,8,arena)
 for(const y of [1.452,4.287]){
  lado(3).serie(8,y,2.293,1.261)
  lado(0).serie(3,y,2.388,1.264)
 }
 jardin(d,-2.576,21.46,5.125,.362,0xe66643)
 d.adoquin(2.911,22.786,2.672,6.951,0xac9d8a)
 d.orientar()
}

function parqueUno(d){
 const lado=casa(d,5,3.12,0xe7d9ca,0xd7c5b6,claro),f=lado()
 f.puerta(8.962,.219,1.726,1.821,bronce)
 for(const r of [2.41,5.944])f.vano(r,1.516,2.665,1.511,cristal,true)
 f.c(11.017,1.318,.19,.728,3.482,.465,arena,'lajas')
 galeria(f,.429,7.524,2.735,1.667,3,0xdacbb8)
 lado(3).serie(3,1.545,2.019,1.051)
 for(const j of [0,2])lado(j).serie(4,1.38,1.653,1.151)
 jardin(d,-2.231,11.311,5.61,.013,0xd83c66)
 d.adoquin(2.693,15.805,2.11,12.849,0x998676)
 d.orientar()
}

// Costado de numeración impar de la carrera 59B.
function atras(d){
 const lado=casa(d,6,6,0xe5d1b8,0xb8a68b,0xccc9c1),f=lado()
 f.puerta(4.035,.323,1.562,1.721)
 f.vano(8.946,1.625,3.842,1.747,cristal,true)
 f.vano(3.092,4.424,3.49,1.356)
 f.vano(8.568,4.424,4.641,1.356)
 f.c(8.547,3.01,.524,6.922,.328,1.238,0xc28e6c,'lavado')
 celosia(f,1.422,1.465,1.881,2.543,7,cedro)
 for(const y of [1.512,4.506]){
  lado(1).serie(5,y,1.871,1.331)
  lado(2).serie(2,y,2.928,1.392)
  lado(3).serie(4,y,1.676,1.136)
 }
 jardin(d,2.533,13.738,5.757,.093,0xd16458)
 d.adoquin(-2.354,19.879,2.243,15.725,0xb99479)
 d.orientar()
}

function balcones(d){
 const lado=casa(d,7,6.24,0xe9e0cd,0xd7c5b6,claro),f=lado()
 f.porton(3.349,-.152,4.534,0x99846f)
 f.puerta(7.129,.172,1.409,1.22,bronce)
 f.vano(10.159,1.547,2.767,1.692,cristal,true)
 for(const r of [3.351,9.184]){
  f.vano(r,4.448,4.086,1.896)
  f.terraza(r,3.154,4.923,r<5?1.323:1.034,arena)
 }
 f.c(6.281,2.764,.688,.363,6.977,1.411,0xb5876d,'lajas')
 for(const y of [1.519,4.455]){
  lado(3).serie(3,y,2.054,1.328)
  lado(0).serie(5,y,1.505,1.046)
  lado(2).serie(4,y,1.754,1.306)
 }
 d.adoquin(-2.877,17.965,5.148,14.892,0xbdab95)
 jardin(d,3.958,12.584,3.568,.09,0xc94b65)
 d.orientar()
}

function alaCorta(d){
 const lado=casa(d,8,6.24,0xe8dac4,0xb3a491,0xcecbbe),f=lado()
 f.puerta(4.16,.174,1.857,2.27)
 f.vano(10.073,1.536,5.43,1.787,cristal,true)
 f.vano(3.593,4.508,4.159,1.526)
 f.vano(10.09,4.477,5.471,1.47)
 galeria(f,6.719,13.784,2.976,2.41,3,cal)
 f.c(1.319,2.704,.274,.679,6.931,.626,0xb98566,'lajas')
 f.c(6.702,2.704,.314,.491,6.931,.682,0xb98566,'lajas')
 for(const y of [1.514,4.483]){
  lado(1).serie(3,y,1.426,1.087)
  lado(2).serie(3,y,2.265,1.263)
  lado(3).serie(4,y,2.113,1.313)
  lado(5).vano(3.619,y,2.557,1.128)
 }
 jardin(d,2.975,15.267,6.113,.015,0xbb535d)
 d.adoquin(-3.024,17.466,2.493,11.908,0xbbab98)
 d.orientar()
}

function recodo(d){
 const lado=casa(d,9,6,0xe5d6c5,0xae9677,0xc8c4b8),f=lado()
 // El paso queda a la izquierda de los tres cuerpos del antejardín.
 f.puerta(2.617,.226,1.591,1.572)
 f.vano(8.94,1.504,6.541,1.517)
 f.c(8.97,2.696,.431,7.758,.247,1.107,arena,'lavado')
 for(const r of [2.471,6.724,10.954])f.vano(r,4.448,2.781,1.426)
 celosia(f,4.758,3.122,.695,5.264,4,cedro)
 for(const i of [1,2,3])for(const y of [1.711,4.392])lado(i).serie(i===2?3:2,y,2.042,1.241)
 d.adoquin(-4.002,12.382,2.373,13.264,0x997363)
 d.orientar()
}

// Dos tejados probables hacia la carrera 59. La cumbrera sigue el lado
// mayor de cada cuerpo. La modulación de las tejas se reserva a la cercanía.
function tejado(d,x,z,w,l,b,h,t){
 const largo=Math.max(w,l),ancho=Math.min(w,l)
 const linea=(u,v,y,U,V,Y,r,color)=>{
  if(w>l)d.viga(x+v,y,z+u,x+V,Y,z+U,r,color)
  else d.viga(x+u,y,z+v,x+U,Y,z+V,r,color)
 }
 d.caja(x,b-.075,z,w,.147,l,0,arena)
 d.tejado(x,b-.011,z,w,h-b,l,t)
 linea(0,-.17*largo,h,0,.17*largo,h,.075,barro)
 for(const s of [-1,1]){
  for(const f of [-1,1])linea(s*ancho/2,f*largo/2,b,0,.17*f*largo,h,.067,barro)
  if(!d.detalle)continue
  const n=Math.ceil(largo/.331),m=Math.ceil(ancho/.336)
  for(let j=1;j<n;j++){
   const q=j/n-.5,v=q*largo,f=Math.min(1,(.5-Math.abs(q))/.33)
   linea(s*ancho/2,v,b,s*ancho/2*(1-f),v,b+f*(h-b),.022,j%3?barro:0xcf764f)
  }
  for(let j=1;j<m;j++){
   const q=j/m-.5,u=q*ancho,f=1-2*Math.abs(q)
   linea(u,s*largo/2,b,u,s*largo*(.5-.33*f),b+f*(h-b),.026,j%4?barro:0xcb7548)
  }
  for(let j=1;j<13;j++){
   const f=j/13,y=b+f*(h-b),u=ancho*.5*(1-f),v=largo*(.5-.33*f)
   linea(s*u,-v,y,s*u,v,y,.013,0x974735)
   linea(-u,s*v,y,u,s*v,y,.013,0x974735)
  }
 }
}

function tejasBajas(d){
 const lado=casa(d,10,6.24,0xf1dfc3,0xc1ad94),f=lado()
 f.porton(3.19,.345,4.771,cedro)
 f.puerta(7.913,.587,1.68,1.068)
 f.vano(12.666,1.888,4.821,1.541,cristal,true)
 f.vano(3.418,4.674,4.053,1.339)
 f.vano(8.034,4.674,2.713,1.356)
 f.vano(12.95,4.674,4.263,1.384)
 f.c(11.137,3.117,.575,9.512,.233,1.334,arena)
 for(const i of [0,1,2]){
  lado(i).serie(4,1.726,1.625,1.152)
  lado(i).serie(4,4.549,1.931,1.233)
 }
 tejado(d,-.047,0,16.857,17.763,6.231,7.374,0xc87c50)
 d.adoquin(-5.051,10.037,5.149,2.471,0xb28a70)
 jardin(d,4.477,10.133,5.101,.69,0xcf4354)
 d.orientar()
}

function tejasEnEle(d){
 const lado=casa(d,11,6.724,0xf1dec2,0xb8a78d),f=lado()
 f.porton(4.123,.611,5.976,bronce)
 f.puerta(13.689,.762,2.137,2.299)
 for(const r of [9.64,18.921,24.315])f.vano(r,1.937,r<11?2.811:3.841,1.602,cristal,true)
 for(const r of [4.123,9.64,13.689,18.921,24.315])f.vano(r,4.992,r<11?3.124:2.882,1.699)
 galeria(f,16.206,26.57,3.291,2.787,3,cal)
 f.terraza(13.651,3.623,4.315,1.68,arena)
 celosia(f,7.685,4.947,.654,2.487,4,cedro)
 for(const j of [0,1,2,3,5])for(const y of [1.753,4.797])lado(j).serie([2,2,4,4,0,6][j],y,1.925,1.274)
 tejado(d,-.096,4.603,28.031,20.401,6.723,8,0xcc784f)
 tejado(d,9.204,-9.993,9.698,9.733,6.72,7.604,0xc5774f)
 d.adoquin(-9.688,19.702,6.136,10.108,0xb0876b)
 d.adoquin(-.157,19.74,2.643,10.262,0xbaa28d)
 jardin(d,7.591,18.633,8.038,1.044,0xca4757)
 d.orientar()
}

function franjaParque(d){
 const lado=casa(d,12,6,0xe7dbc8,0xc1a98c,0xe2dbcf),f=lado()
 f.puerta(2.407,.051,1.744,1.87)
 f.vano(7.282,1.45,4.88,1.89,cristal,true)
 f.vano(2.69,4.384,3.233,1.294)
 f.vano(7.52,4.394,3.997,1.267)
 celosia(f,4.651,2.957,.626,5.693,4,bronce)
 f.c(7.264,2.797,.792,5.957,.246,1.679,arena)
 for(const j of [0,2])for(const y of [1.618,4.408])lado(j).serie(7,y,1.519,1.039)
 lado(3).serie(2,1.603,2.732,1.335)
 lado(3).serie(3,4.427,1.63,1.383)
 d.adoquin(-2.967,22.313,2.21,13.442,0xa48366)
 jardin(d,1.748,17.862,4.845,-.183,0xe46450)
 d.orientar()
}

function local(d){
 const lado=casa(d,13,6,0xefe7d9,0xb59b80,0xd4d1c8),f=lado()
 f.puerta(6.827,.016,1.899,1.918,bronce)
 f.vano(2.771,1.361,4.084,1.957,0x42585b)
 f.c(4.664,2.848,1.236,8.719,.278,2.722,0xa47a5b,'lajas')
 for(const r of [.491,8.879])f.c(r,.997,2.347,.263,3.524,.283,bronce)
 for(const r of [2.441,6.627])f.vano(r,4.474,3.361,1.424)
 celosia(f,9.666,2.957,1.284,5.313,6,cedro)
 for(const j of [0,2]){
  lado(j).serie(7,1.664,1.514,1.111)
  lado(j).serie(6,4.472,1.998,1.285)
 }
 lado(3).serie(3,1.638,1.749,1.167)
 lado(3).serie(2,4.513,2.988,1.048)
 d.adoquin(-.765,22.676,8.424,13.124,0xb8a795)
 jardin(d,-2.691,19.106,3.911,-.178,0xf49352)
 d.orientar()
}

// Las tres piezas del antejardín tienen contornos independientes.
function estrecha(d){
 const lado=casa(d,14,10/3,0xe7dac4,0x998b79,0xc5bfaf),f=lado()
 f.porton(1.276,.065,2.055,0x966548)
 lado(3).vano(3.822,2.284,1.982,.564)
 lado(2).vano(1.274,2.29,1.668,.513)
 d.adoquin(.015,6.931,2.313,7.79,0xaa8b75)
 d.orientar()
}

function intermedia(d){
 const lado=casa(d,15,10/3,0xe1d4c3,0xb2a487,0xcbbda7),f=lado()
 f.porton(1.34,.084,2.162,0xb7ab94)
 celosia(lado(2),1.348,2.406,1.638,.846,9,arena)
 lado(3).vano(2.706,2.094,1.986,.654)
 d.adoquin(.012,6.729,2.35,7.585,0xb08f76)
 d.orientar()
}

function lateral(d){
 const lado=casa(d,16,10/3,0xdccbb5,0xa89681,0xcdc7b9),f=lado()
 f.puerta(1.242,.083,1.368,.683,bronce)
 f.vano(3.349,1.674,1.329,1.114,cristal,true)
 lado(0).vano(2.25,1.742,2.212,.925)
 lado(3).vano(3.698,2.035,2.128,.678)
 d.adoquin(-1.128,6.723,1.761,6.692,0xc1aa8e)
 jardin(d,.957,4.376,1.904,.12,0xd98143)
 d.orientar()
}

const foto='https://urbatichomes.com/wp-content/uploads/2022/02/Duville-T3-Pano1-A.jpg'
function vista(i,id,n,dir,pisos,h,dibujar,camara,cubierta,alcance,planta){
 const q=formas[i],[X,Z,A,j,P]=q,[u,v,tx,elevacion]=camara,[x,z]=punto(q,u,v)
 const [r,y,s,nombre]=cubierta,[a,b]=punto(q,r,s)
 const w=Math.max(...P.map(([u])=>u))-Math.min(...P.map(([u])=>u))
 const perspectivas=[{vista:'cubierta',nombre,origen:[X,Z],ojo:[a,y,b],
  rumbo:atan2(-r,s)-A,inclinacion:atan2(y-h*.913,hypot(r,s)),campo:54}]
 return {id:'riomar-'+id,n,dir:dir+' · Riomar',x,z,a:atan2(tx-u,v-P[j][1])-A,
  elevacion,radio:115,ocultar:[[X,Z]],dibujar,alturaJuego:h,pisosJuego:pisos,alcance,
  fuente:planta?'https://www.openstreetmap.org/way/'+planta:foto,perspectivas,
  edificio:{x:X,z:Z,h,ancho:w,nombre:n,encuadre:.515}}
}

export const rioManzanas86=[
 vista(0,'esquina-clara-86','Esquina de los tres niveles','Carrera 59 con calle 86',3,9.36,esquina,
  [-9.413,20.352,-.294,-.304],[23.437,27.52,30.523,'Dos costados hacia la intersección'],
  'Tres pisos según el mapa. Probable paño claro del conjunto visto desde Duville. Acceso, celosía y balcones pendientes.'),
 vista(1,'umbrales-59','Casa de los umbrales','Carrera 59 antes de la calle 86',2,6.24,vecino,
  [6.294,21.866,-1.762,-.149],[-14.519,26.286,20.231,'Patio entre las dos cubiertas'],
  'Dos plantas del mapa. Solo se ve parte de la franja clara del grupo entre árboles. Sin confirmación de fachada o materiales.'),
 vista(2,'galerias-86','Frente de las dos galerías','Calle 86 cerca de 59-48',2,6.24,frenteAncho,
  [8.147,18.855,-.226,-.151],[-29.643,32.861,29.476,'Frente de casi 37 metros'],
  'Dos pisos según el inventario. La copa de los árboles impide verificar el color de esta cubierta. Entrada y galerías interpretadas.',674746536),
 vista(3,'antejardin-206','Cuerpo junto a la esquina','Carrera 59B cerca de 85-206',0,10/3,pequeno,
  [-3.2,13.811,.17,-.014],[-9.452,14.796,10.562,'Paso junto a la carrera'],
  'Planta independiente. Altura provisional. No se ha confirmado el uso, la relación con la casa contigua ni la fachada.',675002178),
 vista(4,'banda-86','Cuerpo largo al lado de la 59B','Calle 86 con carrera 59B',0,6,costadoLargo,
  [-5.924,25.653,2.687,-.164],[-18.415,32.751,25.513,'Costado hacia la 59B'],
  'Planta de 38 metros junto a la esquina. Pendientes altura, acceso, uso y relación con el predio vecino.',674747699),
 vista(5,'retiro-191','Vivienda del extremo del parque','Carrera 64 cerca de 85-191',1,3.12,parqueUno,
  [4.122,20.597,-.937,-.033],[-8.763,19.089,16.893,'Casa baja junto a la esquina'],
  'Una planta y familia de cubierta clara en los datos del juego. Sin foto de la casa. Vanos, pórtico y jardín estimados.',674747726),
 vista(6,'patio-59b-86','Casa del patio delantero','Carrera 59B hacia la calle 86',0,6,atras,
  [3.678,24.965,-2.147,-.159],[-16.567,25.112,24.599,'Cuerpo largo detrás del patio'],
  'Planta contigua a la del 59-48. Altura y acabados provisionales. La foto de la cuadra no permite distinguir esta casa.',674746535),
 vista(7,'balcones-185','Casa de los balcones cortos','Carrera 59B cerca de 85-185',2,6.24,balcones,
  [-5.099,22.897,.614,-.188],[18.584,23.343,19.234,'Azotea entre los dos patios'],
  'Dos plantas y familia de cubierta clara según el inventario. Los balcones y la composición del frente son hipótesis.',675003471),
 vista(8,'ala-155','Vivienda del ala corta','Carrera 59B cerca de 85-155',2,6.24,alaCorta,
  [5.026,23.945,-2.717,-.157],[18.154,26.797,-18.775,'Recorte de la planta posterior'],
  'Dos pisos y un retranqueo de dos metros. La vegetación impide identificar el tejado individual. Fachada y aberturas aproximadas.',674747703),
 vista(9,'recodo-173','Casa del paso lateral','Carrera 59B cerca de 85-173',0,6,recodo,
  [-4.851,17.122,-4.106,-.199],[-16.378,27.238,17.682,'Posición de los tres cuerpos próximos'],
  'Planta frente a tres piezas menores. Sin datos de altura, propiedad común o disposición de los accesos.',674747705),
 vista(10,'tejado-200','Casa de la esquina interior','Carrera 59 cerca de 85-200',2,6.24,tejasBajas,
  [3.16,21.012,-.371,-.152],[15.364,23.355,16.974,'Faldones hacia la carrera 59'],
  'Dos plantas según el inventario. Dos tejados de terracota probables en la misma franja de la foto. Separación, frente y pendiente estimados.'),
 vista(11,'ala-59-86','Casa de la cubierta en ele','Carrera 59 entre calles 85 y 86',0,8,tejasEnEle,
  [-8.107,24.235,1.521,-.186],[-23.56,29.576,-21.977,'Entrante y dos tramos de cubierta'],
  'Terracota probable en foto de grupo. La planta recorta el ala posterior. Sin altura ni fachada comprobadas.'),
 vista(12,'franja-157','Casa de frente estrecho','Carrera 64 cerca de 85-157',0,6,franjaParque,
  [-4.245,27.744,.344,-.186],[16.557,33.135,24.61,'Fondo de la casa frente al parque'],
  'Planta junto al edificio de ladrillo. Sin foto individual de calle. Dos alturas y acceso estimados.',674747725),
 vista(13,'franja-169','Frente de la carrera 64','Carrera 64 cerca de 85-169',0,6,local,
  [3.371,28.299,1.069,-.187],[-17.681,33.291,23.747,'Retiro y costado del local'],
  'Posible local por nomenclatura y directorio. Sin confirmar actividad actual, materiales ni altura. Fachada interpretada.',675003481),
 vista(14,'cuerpo-173-sur','Pieza estrecha del antejardín','Carrera 59B hacia 85-173',0,10/3,estrecha,
  [-2.616,10.465,.038,-.036],[-7.68,11.575,8.744,'Primera pieza del grupo'],
  'Huella de 2,56 por 5,83 metros. Altura de juego provisional. Frente y uso sin verificar.',675003466),
 vista(15,'cuerpo-173-medio','Pieza central del antejardín','Carrera 59B hacia 85-173',0,10/3,intermedia,
  [1.637,9.447,-.063,-.047],[6.694,12.21,8.252,'Separación entre las tres plantas'],
  'Huella de 2,70 por 5,47 metros. Altura de juego provisional. Sin evidencia de su uso ni del portón.',675003468),
 vista(16,'cuerpo-173-norte','Pieza lateral del antejardín','Carrera 59B hacia 85-173',0,10/3,lateral,
  [2.303,9.687,-.779,-.043],[8.964,13.848,8.441,'Cuerpo ancho junto al paso'],
  'Huella de 4,62 por 6,45 metros. Sin foto de frente, altura ni uso. No se presupone propiedad común.',675003469)
]
