// Patios y piezas interiores de Riomar. Ver norte/rioPatio114.md.
// Cada fila se identifica por su centro. Los vértices se expresan
// en los ejes locales de la fachada o, para el patio, de la vía.
const {atan2,cos,sin,hypot,PI}=Math
const plantas=[
 [-1404.3,-1243.9,-0.424,0,[]], // 696668456
 [-1430.5,-1155.6,-0.4253,2,[[9.313,-14.098],[-9.308,-14.007],[-9.445,14.048],[9.217,14.048]]], // 697242586
 [-1469,-1285.9,-0.40489,3,[[2.981,4.162],[3.151,-4.07],[-2.981,-4.162],[-3.112,4.162]]], // 675202763
 [-1475.5,-1296.7,-0.41549,3,[[1.843,1.701],[1.833,-1.792],[-1.884,-1.792],[-1.873,1.701]]], // 675202764
 [-1469.6,-1300.7,-0.42419,3,[[1.696,3.513],[1.614,-3.472],[-1.696,-3.513],[-1.705,3.513]]], // 675202765
 [-1575.5,-1323.3,-0.44509,7,[[9.541,13.73],[9.606,7.827],[1.824,7.772],[1.881,-2.559],[9.487,-2.642],[9.557,-13.644],[-9.541,-13.73],[-9.737,13.73]]], // 674911864
 [-1555.6,-1307.8,-0.54234,15,[[13.364,11.328],[13.376,-9.578],[3.017,-9.524],[3.011,-3.916],[-1.706,-3.993],[-1.701,-10.767],[-6.092,-10.69],[-6,-7.826],[-9.139,-7.803],[-9.145,-11.301],[-12.644,-11.295],[-12.62,0.95],[-11.231,0.931],[-11.325,6.007],[-13.434,5.994],[-13.372,11.328]]] // 674911865
]
const lugar=(i,u,v)=>{
 const [x,z,a]=plantas[i]
 return [x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
}
const metal=0x31383c,basalto=0x4c5355,cal=0xf0eae1,bronce=0x6c5542
const losa=0xb6b0a7,marco=0x473c34,vidrio=0x47626a,cedro=0x955a3b
const duville='https://urbatichomes.com/wp-content/uploads/2022/02/Duville-T1-Pano1-A.jpg'
const patioSAE='https://www.saesas.gov.co/files/9ecd29f8-1a6d-452b-aa75-4b3e6952700a/9ecd2f15-020e-4ceb-8695-00747ef25148/images-14.jpg?size=original'
const urbanismo='https://www.arquitecturayconcreto.com/_next/image?q=75&url=https%3A%2F%2Fimages.ctfassets.net%2Fih43ajwqz8od%2F5Yi1FoKnxFi0e7gEZpd1cH%2F329477e19b5254d2bae3cf6ad3065bec%2Frender-lunique-urbanismo.jpg&w=3840'

// Anchos, fondos y alturas de los obstáculos. La superficie central
// sigue libre. La antigua planta 696668456 no es un volumen de vivienda.
const limites=[
 [0,24.52,38.64,.23,2.55],[-19.21,5.1,.23,38.84,2.17],[.12,-14.21,38.41,.24,2.04],
 [-8.84,23.34,17.28,1.21,.43],[-17.94,17.25,1.24,11.17,.43],
 [-2.521,8.87,27.088,1.27,.35],[12.42,10.8,.23,.23,.76],
 [12.43,-1.33,.21,.21,.74],[12.44,-10.52,.22,.22,.73]
]
const solidos=limites.map(([u,v,w,f])=>[[-1,-1],[-1,1],[1,1],[1,-1]]
 .flatMap(([a,b])=>lugar(0,u+a*w/2,v+b*f/2)))
const altosSolidos=limites.map(p=>p[4])

function jardin114(d){
 const ang=plantas[0][2]
 // Desnivel transversal de casi dos metros. Los muros escalonan y
 // cada tramo de adoquín toma la pendiente del terreno en su centro.
 const origen=(u,v,a=0)=>d.orientar(...lugar(0,u,v),ang+a)
 const c=(x,y,z,w,h,l,t)=>d.caja(x,y,z,w,h,l,0,t)
 function piso(u,v,w,f,t,a=0){
  origen(u,v,a)
  if(d.detalle){
   const n=Math.ceil(w/6),m=Math.ceil(f/4)
   for(let j=0;j<n;j++)for(let k=0;k<m;k++)
    d.adoquin(w*((j+.5)/n-.5),f*((k+.5)/m-.5),w/n+.01,f/m+.01,t)
  }else{
   const n=Math.ceil(w/1.65),m=Math.ceil(f/6)
   for(let j=0;j<n;j++)for(let k=0;k<m;k++){
    const x=w*((j+.5)/n-.5),z=f*((k+.5)/m-.5)
    origen(u+x*cos(a)+z*sin(a),v-x*sin(a)+z*cos(a),a)
    c(0,-.135,0,w/n+.018,.431,f/m+.018,t)
   }
  }
 }
 piso(-2.021,16.311,30.542,13.37,0xada697)
 piso(3.214,24.866,5.448,3.72,0xa4a098)
 piso(14.331,4.47,2.936,34.887,0x92918a)
 piso(17.056,10.384,2.15,5.289,0x999891,1.011)
 // El costado del patio que mira a la carrera aparece en la toma de
 // la SAE desde dentro. Los últimos barrotes se ven contra el cielo.
 function muro(x,z,l,a,h,corona,n){
  for(let j=0;j<n;j++){
   const s=l*((j+.5)/n-.5)
   origen(x+s*cos(a),z-s*sin(a),a)
   const w=l/n
   c(0,(h-corona-.41)/2,0,w+.012,h-corona+.41,.203,basalto)
   if(!corona)continue
   c(0,h-corona-.008,0,w+.018,.067,.227,metal)
   c(0,h-.098,0,w+.018,.051,.085,metal)
   const m=Math.ceil(w/(d.detalle?.152:.356))
   for(let i=0;i<m;i++)c(w*((i+.5)/m-.5),h-.5*corona,0,d.detalle?.064:.171,corona,.105,metal)
  }
 }
 muro(-9.38,24.52,19.87,0,2.55,.834,7)
 muro(12.558,24.52,13.514,0,2.55,.834,5)
 muro(-19.21,5.1,38.84,PI/2,2.17,0,5)
 muro(.12,-14.21,38.41,0,2.04,0,11)
 // Portón independiente, sin duplicar la placa fotografiada en 84-78.
 origen(3.178,24.52)
 c(0,1.164,0,5.259,2.583,.095,0x22292c)
 for(const x of [-2.668,2.668])c(x,1.063,0,.198,2.949,.224,basalto)
 for(const y of [.115,2.358])c(0,y,0,5.298,.091,.161,metal)
 for(let i=0,n=d.detalle?42:17;i<n;i++)c(5.202*((i+.5)/n-.5),1.21,0,d.detalle?.082:.214,2.505,.138,i%3?metal:0x43484a)
 for(const [x,z,w,l,h] of limites.slice(3,6)){
  const a=w>l?0:PI/2,b=Math.max(w,l),f=Math.min(w,l)
  const n=Math.ceil(b/2)
  for(let j=0;j<n;j++){
   const s=b*((j+.5)/n-.5)
   origen(x+s*cos(a),z-s*sin(a),a)
   c(0,h*.5-.192,0,b/n+.012,h+.369,f,0x88857a)
   c(0,h-.035,0,b/n,.085,f-.078,0x534737)
  }
  const m=Math.ceil(b/(d.detalle?.42:.923))
  for(let j=0;j<m;j++){
   const s=b*((j+.5)/m-.5)
   origen(x+s*cos(a),z-s*sin(a),a)
   const altura=.871+.202*cos(j*2.508)
   if(d.detalle){
    d.mata(0,h-.044,.127,altura,1.817*j,0x6b8232)
    d.mata(.134,h-.013,-.206,altura*1.132,1.681*j,j%3?0x4a662d:0x8a9342)
   }
   d.esfera(0,h+.329,-.08,.568,.528,.491,j%4?0x586830:0x647e33)
  }
 }
 for(const [u,v,w,l,h] of limites.slice(6)){
  origen(u,v)
  c(0,h/2,0,w,h,l,0x525c5d)
  c(0,h-.083,0,w+.014,.048,l+.014,0xaaa790)
 }
 d.orientar()
 for(const [u,v,h,t] of [[-16.74,8.263,6.681],[-15.806,-.466,8.703],[-12.735,-9.33,7.911],
  [-3.167,-8.634,4.514],[-2.919,3.451,6.012,1],[7.683,7.017,5.181],[9.334,-7.117,5.23],
  [16.864,18.358,4.941],[17.57,-3.108,7.371],[17.206,3.819,6.4,1]])
  d.arbol(...lugar(0,u,v),h,t?'palma':'copa')
}

// La misma arista de la huella alinea los vanos, las sombras y el pretil.
// No se abren puertas hacia las calles en las tres piezas del interior.
function volumen(d,i,altura,tono,zocalo,azotea){
 const [x,z,a,k,p]=plantas[i]
 d.orientar(x,z,a)
 d.superficie(0,-.972,0,'Patios de Riomar',T=>{
  const f=new T.Shape()
  p.forEach(([u,v],j)=>j?f.lineTo(u,-v):f.moveTo(u,-v))
  f.closePath()
  const geometria=new T.ExtrudeGeometry(f,{depth:altura+.702,bevelEnabled:false})
  geometria.rotateX(-PI/2)
  return {geometria}
 },tono)
 function lado(j=k){
  const [u,v]=p[j],[r,s]=p[(j+1)%p.length],b=atan2(v-s,r-u),l=hypot(u-r,v-s)
  const c=(x,y,z,w,h,f,t,acabado)=>d.caja(u+x*cos(b)+z*sin(b),y,v-x*sin(b)+z*cos(b),w,h,f,b,t,acabado)
  function vano(x,y,w,h,n,color=vidrio){
   c(x,y,.031,w+.167,h+.167,.136,marco)
   c(x,y,.087,w,h,.08,color)
   c(x,y-h/2-.123,.159,w+.301,.127,.35,zocalo)
   if(!d.detalle)return
   for(let k=1;k<n;k++)c(x+w*(k/n-.5),y,.144,.046,h,.045,cal)
   if(h>1.22)c(x,y+h*.282,.149,w,.038,.049,cal)
  }
  function puerta(x,z,t,ancho=1.139){
   c(x,z+1.147,.05,ancho+.207,2.397,.217,marco)
   c(x,z+1.118,.193,ancho,2.212,.114,t)
   c(x,z+2.417,.519,ancho+.863,.207,1.072,cal)
   c(x,z+2.296,.518,ancho+.733,.057,1.05,losa)
   if(!d.detalle)return
   c(x-ancho*.344,z+1.042,.3,.039,.634,.098,cal)
   for(let j=0;j<8;j++)c(x,z+.311+j*.224,.252,ancho-.073,.019,.016,marco)
  }
  return {c,vano,puerta,l}
 }
 for(let j=0;j<p.length;j++){
  const {c,l}=lado(j)
  c(l/2,.021,.018,l,.838,.089,zocalo,'lavado')
  c(l/2,altura-.191,.012,l+.031,.372,.241,azotea)
  c(l/2,altura-.017,.027,l+.047,.034,.291,cal)
  if(d.detalle)c(l/2,altura-.413,.022,l,.047,.102,bronce)
 }
 return lado
}

function fondo58(d){
 const h=6,p=volumen(d,1,h,0xeee7dc,0xd7c5b6,0xa69f93)
 // En el eje 58-59 aparece una zona de techo gris junto al borde claro.
 // Se conserva todo el rectángulo sin extenderlo sobre la casa vecina.
 d.caja(-.064,5.694,-.027,18.456,.124,27.874,0,0x918f89)
 d.caja(-1.735,5.77,5.911,12.412,.067,14.93,0,0xb4afa3)
 d.caja(3.453,5.801,-5.751,8.113,.126,9.316,0,0x8b8880)
 if(d.detalle){
  for(let j=0;j<6;j++)d.caja(.261+1.264*j,5.877,-5.719,.044,.035,9.276,0,0xbab5ad)
 }
 const f=p(),r=p(0)
 f.puerta(8.381,.683,cedro,1.524)
 for(let k=0;k<4;k++)f.c(8.381,.186-.154*k,.382+k*.34,2.926,.987,.35,0xb1a899,'lavado')
 f.vano(3.474,1.827,4.258,1.769,4)
 f.c(14.057,1.738,.17,6.163,2.716,.251,marco)
 f.c(14.057,1.739,.315,5.904,2.548,.094,bronce)
 for(let j=0;j<4;j++)f.vano(2.725+j*4.385,4.433,3.07,1.474,3,j<2?vidrio:0x546063)
 f.c(9.248,3.069,.657,18.614,.283,1.443,cal)
 for(const x of [.581,6.55,10.72,17.914])f.c(x,1.197,1.142,.351,3.446,.385,0xc0b7a7,'lajas')
 if(d.detalle){
  for(let j=0;j<15;j++)f.c(14.057,.566+j*.157,.38,5.861,.031,.044,marco)
  for(let j=0;j<8;j++)f.c(7.131+j*.348,4.442,.351,.076,1.972,.228,bronce)
 }
 for(const y of [1.636,4.314]){
  r.vano(4.022,y,6.714,1.694,6)
  r.vano(11.442,y,3.449,1.345,3)
  r.vano(15.548,y,2.677,1.296,3)
  for(const j of [1,3])for(const x of [4.491,11.322,18.123,24.537])
   p(j).vano(x,y+.156,j===1?2.563:1.441,1.107,2)
 }
 r.c(4.137,3.055,.743,8.134,.193,1.629,cal)
 r.c(13.374,5.567,.374,9.777,.148,.799,cal)
 d.adoquin(-1.042,20.671,2.922,9.862,0xb9b099)
 d.adoquin(4.726,20.395,5.841,10.041,0xbcb6a9)
 d.orientar()
 for(const x of [-7.347,-4.031])d.arbol(...lugar(1,x,20.4),5.43,x< -5?'copa':'palma')
}

function piezaPatio(d){
 const p=volumen(d,2,10/3,0xebe6d9,0xada499,0xa19889),f=p()
 f.puerta(1.254,.153,0x775744)
 f.vano(4.108,1.399,2.34,1.662,3)
 f.c(3.1,2.775,.417,6.214,.177,.906,cal)
 for(const x of [2,5.814])p(0).vano(x,1.762,2.288,1.255,2)
 p(1).vano(3.152,2.127,3.47,.756,4)
 p(2).vano(4.811,1.749,2.452,1.04,2)
 d.caja(.021,3.079,.023,5.944,.073,8.047,0,0xa49f94)
 d.orientar()
}
function piezaCuadrada(d){
 const p=volumen(d,3,10/3,0xc8c3b5,0x9d9280,0xe1ded6),f=p()
 f.puerta(2.788,.113,basalto,.884)
 f.vano(1.197,1.906,1.201,.913,2)
 p(2).vano(1.855,1.617,1.859,1.221,2)
 p(0).vano(1.617,2.078,1.841,.609,3)
 d.caja(-.014,3.093,-.042,3.551,.113,3.222,0,0xd3cdc1)
 d.orientar()
}
function piezaEstrecha(d){
 const p=volumen(d,4,10/3,0xe2dacb,0xa89d87,0xb2afa9)
 p().vano(1.734,1.773,2.229,.993,2)
 p(2).puerta(4.816,.079,bronce,1.087)
 p(2).vano(2.146,1.725,2.062,.921,2)
 for(let j=0;j<3;j++)p(0).vano(1.31+j*2.141,1.842,1.418,1.088,2)
 d.caja(.011,3.084,.018,3.154,.107,6.824,0,0x919088)
 if(d.detalle)for(let j=0;j<7;j++)d.caja(-1.356+j*.452,3.149,0,.042,.03,6.857,0,losa)
 d.orientar()
}

function entrante59(d){
 const p=volumen(d,5,6,0xe1d0ba,0xaf9983,0xbaafa1),f=p(),r=p(5)
 f.c(9.61,3.023,.419,19.482,.291,1.028,cal)
 for(const x of [2.598,6.931,12.077,16.75])f.vano(x,4.426,3.773,1.914,4)
 for(const x of [2.147,6.934])f.vano(x,1.892,3.116,1.472,3)
 f.puerta(10.23,.573,cedro,1.562)
 for(let k=0;k<5;k++)f.c(10.23,.248-k*.146,.392+.328*k,2.714,.603,.351,losa)
 f.c(15.163,1.738,.093,5.621,2.698,.211,marco)
 f.c(15.163,1.742,.233,5.425,2.521,.119,cedro)
 if(d.detalle)for(let k=0;k<20;k++)f.c(12.606+k*.27,1.742,.31,.054,2.471,.053,bronce)
 for(const y of [1.677,4.503]){
  for(let k=0;k<4;k++)r.vano(2.741+4.594*k,y,2.571,1.39,2)
  for(const k of [0,1,2,3,4,6]){
   const l=p(k),n=Math.floor(l.l/3.88)
   for(let j=0;j<n;j++)l.vano((j+.5)*l.l/n,y+.224,2.059,1.193,2)
  }
 }
 p(2).c(5.115,3.115,.631,9.861,.262,1.426,cal)
 for(const [x,z,w,l] of [[-3.838,0,11.04,27.105],[5.386,10.765,7.815,5.646],[5.539,-8.113,7.614,10.644]])
  d.caja(x,5.731,z,w,.077,l,0,0xaea494)
 d.adoquin(5.482,20.297,5.388,11.345,0xbeb3a5)
 d.orientar()
 d.arbol(...lugar(5,-5.386,19.044),6.445,'palma')
}

function tresQuiebres(d){
 const p=volumen(d,6,6.24,0xeeebdf,0xb4a89a,0xdacfbf),f=p(),l=p(0)
 const jardinera=(x,z,w,y)=>{
  d.caja(x,y-.416,z,w,.837,.736,0,0xb8ad98,'lavado')
  for(let j=0,n=Math.ceil(w/.48);j<n;j++)
   d.mata(x+w*((j+.5)/n-.5),y,z,.682+.185*sin(j*2.041),1.562*j,j%2?0x576e31:0x788e4c)
 }
 f.puerta(11.464,.618,0x885138,1.74)
 for(let j=0;j<4;j++)f.c(11.47,.162-j*.144,.408+j*.34,3.397,.891,.351,losa)
 for(const x of [2.829,7.413,16.862,23.095])f.vano(x,1.844,x>15?5.017:3.646,1.756,4)
 f.c(13.394,3.186,.879,26.788,.276,1.836,cal)
 f.c(7.131,3.248,1.849,13.056,.339,.167,0xa4957c)
 for(let j=0;j<6;j++)f.vano(2.603+j*4.302,4.776,3.655,1.873,4)
 for(const x of [.662,9.332,13.474,19.78,26.105])f.c(x,1.31,1.49,.275,3.678,.308,losa)
 jardinera(-9.516,13.579,6.88,.825)
 jardinera(6.749,13.638,10.441,.835)
 for(const y of [1.787,4.599]){
  for(let j=0;j<5;j++)l.vano(2.21+j*4.008,y,2.823,1.677,3)
  for(let k=1;k<15;k++){
   const e=p(k)
   if(e.l>=3.064)e.vano(e.l/2,y,Math.min(e.l-.784,4.556),1.264,3)
  }
 }
 l.c(10.298,3.108,.517,20.57,.233,1.217,cal)
 if(d.detalle)for(let j=0;j<11;j++)l.c(6.681+j*.272,4.634,.319,.081,2.179,.323,bronce)
 d.caja(.846,5.947,3.861,24.15,.111,14.932,0,0xa49c90)
 d.adoquin(-1.885,17.115,3.508,8.262,0xbda994)
 d.orientar()
 d.arbol(...lugar(6,8.752,16.445),5.79,'copa')
}

function visita(i,id,n,dir,h,pisosJuego,dibujar,camara,vistas,alcance,fuente){
 const [X,Z,A,,P]=plantas[i],p=(u,v)=>lugar(i,u,v)
 const [u,v,U,V,elevacion]=camara,[x,z]=p(u,v)
 const rumbo=(x,z,r,s)=>atan2(r-x,z-s)-A
 const ancho=i?Math.max(...P.map(t=>t[0]))-Math.min(...P.map(t=>t[0])):38.64
 const perspectivas=vistas.map(([vista,nombre,u,v,h,r,s,inclinacion,campo])=>{
  const [x,z]=p(u,v)
  return {vista,nombre,origen:[X,Z],ojo:[x,h,z],rumbo:rumbo(u,v,r,s),inclinacion,campo}
 })
 return {id:'riomar-'+id,n,dir:dir+' · Riomar',x,z,a:rumbo(u,v,U,V),elevacion,radio:140,
  alturaJuego:h,pisosJuego,dibujar,ocultar:[[X,Z]],alcance,fuente,perspectivas,
  edificio:{x:X,z:Z,h,nombre:n,ancho,encuadre:.492}}
}

export const rioPatio114=[
 {...visita(0,'patio-114','Jardín de la carrera 59','Carrera 59 cerca de 84-114',2.55,0,jardin114,
  [-2.862,35.173,3.211,24.52,.011],[
   ['adoquines','Patio hacia el muro de la 59',14.61,8.025,1.182,-10.41,23.66,.074,51],
   ['jardin','Entre la cancha y la piscina',3.03,-57.17,50.63,-2.544,18.46,.604,32]
  ],'Plazoleta, portón, tapia y setos en dos vistas. La placa 8478 queda en la casa vecina. Pavimento, vegetación y linderos aproximados.',patioSAE),
  solidos,altosSolidos,alto:2.55,panorama:duville},
 visita(1,'gris-58-72','Cubierta de dos tonos','Carrera 58 cerca de 84-72',6,0,fondo58,
  [4.175,26.175,-.884,14.048,-.124],[
   ['fondo','Remate entre palmas y terrazas',-3.297,-29.741,23.69,.074,-.527,.544,56]
  ],'Franja gris y borde claro probables en la foto de grupo. La tapa un árbol en la vista desde Duville. Pisos, vanos y acceso estimados.',urbanismo),
 visita(2,'patio-84-este','Pieza del patio interior','Entre las carreras 59 y 59B',10/3,0,piezaPatio,
  [2.483,10.287,.326,4.147,.028],[
   ['cubierta','Extremo del patio',-11.77,4.578,14.111,0,0,.709,48]
  ],'Planta aislada entre la piscina y el colegio. La arboleda oculta el fondo. Sin foto propia, relación de predio, uso ni altura comprobados.','https://www.openstreetmap.org/way/675202763'),
 visita(3,'patio-84-centro','Pieza cuadrada del patio','Entre las carreras 59 y 59B',10/3,0,piezaCuadrada,
  [-2.751,7.155,.056,1.694,.03],[
   ['cubierta','Separación entre las dos plantas menores',-4.348,9.278,13.411,0,0,.795,45]
  ],'Solo se conoce la planta de unos 3,7 por 3,5 m. La puerta, las ventanas y la altura son supuestos. Sin foto individual.','https://www.openstreetmap.org/way/675202764'),
 visita(4,'patio-84-oeste','Pieza estrecha del patio','Entre las carreras 59 y 59B',10/3,0,piezaEstrecha,
  [.752,8.046,.133,3.431,.036],[
   ['cubierta','Banda junto al costado posterior',-3.309,8.186,14.181,0,0,.891,54]
  ],'Planta de unos 3,4 por 7 m. El alzado es una interpretación sin foto atribuida. No se ha identificado el uso ni el acceso.','https://www.openstreetmap.org/way/675202765'),
 visita(5,'paso-59-85','Casa del entrante lateral','Carrera 59 entre calles 85 y 86',6,0,entrante59,
  [-4.853,26.575,.351,13.73,-.126],[
   ['costado','Entrante hacia la casa de esquina',18.064,24.786,24.223,1.354,4.013,.595,56]
  ],'Solo se ha contrastado el perímetro, con una hendidura de 7,7 m. Faltan la placa, el número de plantas y fotos de la calle.','https://www.openstreetmap.org/way/674911864'),
 visita(6,'quiebres-85','Esquina de los tres entrantes','Calle 85 cerca de 59-21',6.24,2,tresQuiebres,
  [18.362,16.241,12.972,5.563,-.136],[
   ['calle','Lado de la carrera 59',-7.708,20.872,1.936,-1.809,10.88,-.108,59],
   ['cubierta','Tres entrantes en el fondo',-8.861,-27.713,24.349,.513,-.085,.576,55]
  ],'Dos pisos según el mapa y planta con tres entrantes. La foto aérea corta esta esquina. Lado de acceso, ventanas y acabados pendientes.','https://www.openstreetmap.org/way/674911865')
]
