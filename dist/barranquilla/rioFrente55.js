// Esquinas de la 55 y la 94. Véase rioFrente55.md para la separación
// entre la evidencia de los muros y la composición estimada de los pisos.
const {sin,cos,atan2,PI,hypot}=Math
const marfil=0xf3f0e9,vino=0x953b3b,arena=0xe1d3ba,crema=0xe5d6ab,arcilla=0xaf624f,
      barro=0x994937,metal=0xbabbb2,grafito=0x444340,cemento=0xa69c8b
const plantas=[
 [[-2385.4,-1535.1],-.444,vino,4,[
  [-9.81,5.21],[.25,5.21],[.25,6.49],[9.72,6.49],[9.72,-6.51],
  [-2.69,-6.51],[-2.69,-2.44],[-6.36,-2.44],[-6.36,-5.5],[-9.81,-5.5]
 ]],
 [[-2443.7,-1482.1],-2.389,crema,3,[
  [-10.75,5.02],[10.75,5.02],[10.75,-4.88],[-10.75,-4.88]
 ]]
]
function construir(d,k){
 const [o,a,color,pisos,p]=plantas[k],h=3.12*pisos
 d.orientar(...o,a)
 const c=(x,y,z,w,b,f,t,g=0)=>d.caja(x,y,z,w,b,f,g,t)
 const volumen=(l,r,b,e,y=-1.2,Y=h)=>c((r+l)/2,(Y+y)/2,(e+b)/2,r-l,Y-y,e-b,color)
 if(k)volumen(-10.75,10.75,-4.88,5.02)
 else{
  volumen(-2.69,.25,-6.51,5.21)
  volumen(.25,9.72,-6.51,6.49)
  volumen(-6.36,-2.69,-2.44,5.21)
  volumen(-9.81,-6.36,-5.5,1.422)
  volumen(-9.81,-6.36,1.422,5.21,-1.2,3.38)
  volumen(-9.81,-6.36,1.422,5.21,6.174,h)
  habitacion(d,c)
 }
 for(let j=0;j<p.length;j++){
  const [x,z]=p[j],[u,v]=p[(j+1)%p.length],g=atan2(z-v,u-x),w=hypot(u-x,v-z)
  const b=(y,m,l,t)=>c((x+u)*.5,y,(v+z)*.5,w+.067,m,l,t,g)
  const trasera=!k&&j>=4
  b(h+.151,.326,.188,trasera?vino:marfil)
  b(-.426,1.77,.119,cemento)
  if(d.detalle){
   b(h+.339,.068,.262,k?barro:trasera?0x763031:metal)
   b(.482,.088,.167,marfil)
   if(!trasera)for(let i=1;i<pisos;i++)b(i*3.12+.098,.186,.138,marfil)
  }
 }
 function cara(x,z,g=0){
  const m=cos(g),s=sin(g)
  const b=(u,y,v,w,l,f,t)=>c(x+m*u+s*v,y,z-s*u+m*v,w,l,f,t,g)
  function ventana(u,y,w,l,i,n=Math.ceil(w/1.15)){
   b(u,y,.036,w+.132,l+.125,.096,grafito)
   b(u,y,.102,w,l,.061,[0x3b494c,0x524d45,0x404247,0x435658,0x41413e][i%5])
   b(u,y-.5*l-.083,.167,w+.253,.117,.349,marfil)
   if(!d.detalle)return
   for(let j=1;j<n;j++)b(u+w*(j/n-.5),y,.151,.046,l,.044,k?grafito:metal)
   if(i%3===1)b(u-.319*w,y,.14,.334*w,l-.028,.014,i%2?0x98897c:0x9a9b91)
   if(w>1.96)b(u,y+.5*l-.282,.163,w,.043,.034,metal)
   d.cristalClaro(x+m*u+s*.193,y,z-s*u+m*.193,w-.013,l-.017,.019,0x829da4,g)
  }
  function fila(u,w,i,j=0,l=1.428){
   for(;j<pisos;j++)ventana(u,j*3.12+1.794,w,l,i+j)
  }
  return {b,ventana,fila}
 }
 function puerta(u,z,t,l){
  c(u,1.521,z+.081,2.252,2.605,.184,grafito)
  c(u,1.534,z+.181,2.061,2.368,.049,0x3a4b4b)
  c(u,2.897,z+l*.5,3.136,.184,l,t)
  c(u,-.376,z+l*.5,2.911,1.313,l+.067,cemento)
  for(const s of [-1,1]){
   c(u+s*1.387,1.372,z+l-.177,.167,2.917,.162,t)
   c(u+s*.083,1.43,z+.247,.038,.601,.057,metal)
   if(d.detalle)for(let i=0;i<5;i++)c(u+s*(.021+i*.225),1.516,z+.219,.029,2.326,.031,metal)
  }
  for(let i=0;i<3;i++)c(u,-.478-i*.095,z+l+.141+i*.296,2.865,1.322-i*.062,.311,marfil)
 }
 // Módulos con postes de obra, barrotes blancos y travesaño bajo.
 function verja(x,z,X,Z,y,t,n){
  const g=atan2(z-Z,X-x),w=hypot(X-x,Z-z)/n
  for(let j=0;j<n;j++){
   const {b}=cara(x+(X-x)*(j+.5)/n,z+(Z-z)*(j+.5)/n,g)
   const h=y+(k?(x+(X-x)*(j+.5)/n)*.041:0)
   b(0,h-.212,0,w+.014,1.946,.197,t)
   b(0,h+.798,0,w+.022,.081,.236,t)
   for(let r=0;r<2;r++)b(0,h+1.01+r*.715,0,w,.061,.082,marfil)
   const l=Math.ceil(w/(d.detalle?.19:.37))
   for(let r=1;r<l;r++)b(w*(r/l-.5),h+1.34,0,.041,1.067,.063,marfil)
   b(-w/2,h+.295,0,.288,3.158,.297,t)
   if(j===n-1)b(w/2,h+.295,0,.288,3.158,.297,t)
  }
 }
 function plantasBajas(x,z,w,n){
  c(x,-.311,z,w,1.471,1.378,cemento)
  c(x,.477,z,w+.121,.162,1.485,marfil)
  c(x,.566,z,w-.184,.033,1.249,0x554439)
  for(let i=0;i<n;i++)d.mata(x+w*((i+.5)/n-.5),.579,z+.167*cos(5*i),.59+.148*sin(i),2.386*i,[0x527549,0x688047,0x849c48][i%3])
 }
 if(!k){
  // Regine's. El patio posterior y el escalón del frente salen de la planta.
  const der=cara(0,6.49),izq=cara(0,5.21)
  izq.fila(-7.941,2.21,1,2)
  izq.ventana(-7.941,1.75,2.21,1.29,4)
  izq.fila(-4.274,2.418,4)
  izq.fila(-1.432,1.145,0,1,1.867)
  puerta(-1.427,5.21,arcilla,1.599)
  der.fila(2.612,2.954,0)
  der.fila(7.211,2.319,2)
  for(let j=1;j<4;j++){
   const y=3.12*j
   izq.b(-1.427,y+.186,.198,2.382,.251,.627,arcilla)
   der.b(2.612,y+.245,.21,3.673,.334,.642,marfil)
   der.b(7.207,y+2.594,.144,2.669,.134,.384,marfil)
   if(d.detalle)for(let i=0;i<5;i++)izq.b(-1.427,y+.422+.145*i,.429,2.234,.039,.051,marfil)
  }
  for(const u of [-2.715,-.152])izq.b(u,h*.5+.19,.125,.304,h+.327,.323,marfil)
  der.b(4.884,h*.5,.148,.437,h+.318,.417,arcilla)
  const esquina=cara(-9.81,0,-PI*.5)
  esquina.fila(-3.027,2.431,5)
  esquina.fila(-.74,1.122,3)
  esquina.fila(3.085,2.202,4,2)
  const patio=cara(0,-6.51,PI)
  // Testero rojo con ventanas apaisadas y un vano menor en el entrante.
  const rincon=cara(0,-2.44,PI),ala=cara(0,-5.5,PI)
  for(let j=0;j<4;j++){
   const y=j*3.12+1.774
   for(const [u,w] of [[-7.646,2.716],[-4.134,3.285],[-.948,2.73],[1.802,.716]]){
    patio.b(u,y,.019,w+.112,1.156,.09,0x562e32)
    patio.b(u,y,.069,w,1.041,.065,0x273035)
    if(d.detalle&&w>1){
     patio.b(u,y,.114,.062,1.099,.045,0x463438)
     patio.b(u,y-.54,.109,w+.078,.063,.094,0x623538)
    }
   }
   rincon.b(4.482,y,.033,1.556,1.088,.142,0x2f3639)
   ala.b(8.231,y,.049,1.927,1.094,.145,0x2e3438)
   ala.b(6.922,y,.064,.449,.921,.149,0x402632)
   if(d.detalle){
    rincon.b(4.56,y-.981,.312,1.731,.751,.648,0xae635b)
    rincon.b(4.53,y-.581,.297,1.812,.047,.679,0xeca293)
    ala.b(8.221,y,.138,.076,1.124,.088,0x482b2f)
   }
  }
  // Los tres paneles claros también asoman sobre la cubierta en el
  // encuadre general. La caseta posterior se ve detrás del grupo.
  c(3.789,13.761,-2.873,3.127,2.877,2.663,0xe5e2d8)
  c(3.789,15.215,-2.873,3.323,.113,2.851,0x898985)
  for(let j=0;j<3;j++){
   const u=1.157+j*.842,v=-5.312+.18*j,a=.262-.36*j
   d.tronco(u,14.807,v,.051,.041,4.697,metal)
   c(u,16.005,v-.148,.346,1.923,.148,0xf1f0e8,a)
   if(d.detalle){
    for(const y of [15.247,16.723])c(u,y,v,.156,.051,.528,0x8f9692,a)
    c(u-.064,13.921,v,.027,2.597,.066,0x59534e)
   }
  }
  if(d.detalle){
   c(-2.608,7.013,-6.597,.064,11.485,.067,0xd38a78)
   d.tronco(5.61,13.978,-3.292,.022,.021,3.279,metal)
  }
  // La calle 94 llega en diagonal al extremo del cerramiento.
  verja(-20.287,7.528,-16.943,-3.812,.19,arcilla,4)
  verja(-20.287,7.528,-17.71,7.528,.19,arcilla,1)
  verja(-10.553,7.528,-3.303,7.528,.19,arcilla,2)
  c(-14.142,-.531,.933,7.343,1.557,12.771,cemento)
  d.adoquin(-1.402,7.981,2.598,1.572,0xcab49a)
  d.adoquin(-14.142,.933,7.339,12.771,0xcabdac,.271,true)
  c(-13.397,2.816,-.281,6.79,.194,8.962,marfil)
  for(const s of [-1,1])for(const z of [-4.612,3.992])
   c(-13.397+s*3.199,1.416,z,.196,2.792,.192,grafito)
  for(let i=0;i<4;i++)c(-13.397,2.667,4.036-i*2.824,6.744,.126,.154,grafito)
  if(d.detalle)for(let j=0;j<16;j++)c(-16.534+j*.419,2.932,-.318,.038,.046,8.883,metal)
  plantasBajas(-6.167,6.173,4.863,7)
  d.arbol(-18.763,5.715,5.757)
 }else{
  // Karen. Al frente de la 94 se distinguen los huecos entre los árboles
  // y una franja corrida clara. El resto del alzado se estima.
  const frente=cara(0,5.02)
  puerta(-4.675,5.02,barro,2.912)
  frente.fila(-8.239,2.744,4)
  frente.fila(-4.644,1.663,3,1,1.638)
  frente.fila(-1.234,2.314,1)
  frente.fila(3.118,2.663,5)
  frente.fila(7.829,2.584,2)
  for(let j=1;j<3;j++){
   const y=j*3.12
   frente.b(.017,y-.196,.41,21.65,.344,1.085,marfil)
   for(const x of [-8.236,3.126]){
    frente.b(x,y+.246,.526,3.697,.625,.181,crema)
    for(let i=0;i<3;i++)frente.b(x,y+.675+i*.153,.569,3.69,.049,.064,marfil)
    if(d.detalle)for(const t of [-1,0,1])frente.b(x+t*1.803,y+.787,.568,.048,.502,.068,marfil)
   }
  }
  for(const x of [-6.419,-2.931])frente.b(x,4.71,.139,.371,9.497,.386,barro)
  for(const u of [-8.461,-3.316,.278,4.278,8.242])cara(0,-4.88,PI).fila(u,2.071,3)
  for(const s of [-1,1])for(const u of [-2.67,1.835])cara(10.75*s,0,s*PI*.5).fila(u,1.975,3)
  verja(-13.449,12.858,-6.037,12.858,-.122,barro,2)
  verja(-3.313,12.858,3.594,12.858,-.122,barro,2)
  verja(9.092,12.858,13.388,12.858,-.122,barro,1)
  for(const [u,w] of [[-4.675,2.527],[6.334,5.281]]){
   const y=.784+.041*u
   c(u,y-.167,12.828,w,2.165,.076,grafito)
   const n=d.detalle?Math.floor(w/.113):9
   for(let i=0;i<n;i++)c(u+w*((i+.5)/n-.5),y-.167,12.895,.058,2.163,.061,metal)
  }
  d.adoquin(-4.675,11.779,2.584,6.865,0xd2bcaa)
  d.adoquin(6.334,10.261,5.284,9.568,0xc5b6a5,null,true)
  for(let i=0;i<3;i++)c(-4.675,-.573-i*.084,8.993+i*.316,2.596,1.085-.113*i,.318,cemento)
  plantasBajas(-8.692,7.403,4.513,8)
  plantasBajas(.228,7.515,5.248,7)
  d.arbol(2.922,11.17,7.543)
  d.arbol(11.777,10.116,6.442)
 }
 d.orientar()
}

// Una ventana muestra los acabados de la habitación de la ficha de alquiler.
// Piso, vano, orientación y medidas son decisiones de puesta en escena.
function habitacion(d,c){
 const l=-9.81,r=-6.36,x=-7.941,z=5.21,y=4.879
 const p=(u,v,a,b,t)=>c((u+v)/2,(a+b)/2,z-.082,v-u,b-a,.164,t)
 p(l,x-1.105,3.38,6.174,arena)
 p(x+1.105,r,3.38,6.174,arena)
 p(x-1.105,x+1.105,3.38,y-.706,arena)
 p(x-1.105,x+1.105,y+.706,6.174,arena)
 for(const s of [-1,1]){
  c(x,y+s*.703,z,2.27,.062,.167,grafito)
  c(x+s*1.104,y,z,.071,1.406,.167,grafito)
  c(-8.085+s*1.676,4.777,3.27,.099,2.797,3.704,s>0?marfil:arena)
 }
 c(x-.212,y,z,.045,1.406,.127,grafito)
 c(x,y-.793,z+.116,2.461,.106,.347,marfil)
 d.cristalClaro(x,y,z+.055,2.167,1.389,.027,0x6e8992)
 if(!d.detalle)return
 const tierra=0x643b2d,piedra=0xb5b4a9
 c(-8.07,3.408,3.258,3.213,.052,3.637,piedra)
 c(-8.07,4.782,1.465,3.231,2.716,.089,0xe4e7e3)
 c(-9.504,4.773,3.224,.511,2.71,3.438,0xb4ada2)
 for(let i=0;i<6;i++){
  const a=1.823+i*.559
  c(-9.197,4.771,a,.105,2.531,.538,marfil)
  c(-9.141,4.174,a,.022,1.216,.452,0xe0dacf)
  for(let n=0;n<13;n++)c(-9.134,4.913+n*.082,a,.038,.046,.45,0xc7c1b7)
  c(-9.078,4.741,a+.217*(i%2?-1:1),.082,.057,.038,cemento)
 }
 // Base de madera oscura, sábana clara, dos almohadas y lámpara.
 c(-7.884,3.527,2.509,1.671,.189,2.011,tierra)
 c(-7.884,3.712,2.514,1.572,.215,1.971,0xe0dcd3)
 c(-7.884,3.834,2.713,1.583,.041,1.445,marfil)
 for(const s of [-1,1])d.esfera(-7.884+s*.374,3.866,1.799,.689,.161,.434,marfil)
 c(-8.946,3.675,1.808,.414,.506,.458,tierra)
 d.tronco(-8.946,4.076,1.796,.041,.071,.344,cemento)
 d.tronco(-8.946,4.294,1.796,.109,.195,.234,0xd7cbb1)
 c(-6.704,3.762,4.357,.478,.632,.893,tierra)
 for(let i=0;i<7;i++)c(-7.321+i*.057,5.121,4.956+.044*(i%2),.069,1.491,.076,i%2?0xc7a594:0xd8baab)
}
function visita(k,id,n,dir,cam,tomas,fuente,alcance){
 const [[X,Z],a,,pisosJuego]=plantas[k],h=pisosJuego*3.12
 const g=(u,v)=>[X+u*cos(a)+v*sin(a),Z-u*sin(a)+v*cos(a)]
 const [m,l,p,r,elevacion]=cam,[x,z]=g(m,l),[t,s]=g(p,r)
 const perspectivas=tomas.map(([vista,nombre,u,Y,v,o,j,inclinacion,campo])=>{
  const [i,b]=g(u,v)
  return {vista,nombre,origen:[X,Z],ojo:[i,Y,b],rumbo:atan2(o-u,v-j)-a,inclinacion,campo}
 })
 return {id,n,dir:dir+' · Altos de Riomar',x,z,a:atan2(t-x,z-s),elevacion,radio:138,
  ocultar:[[X,Z]],alturaJuego:h,pisosJuego,alto:k?h+.373:17.156,
  edificio:{x:X,z:Z,h,ancho:k?21.5:19.53,nombre:n,encuadre:.42},perspectivas,
  dibujar:d=>construir(d,k),fuente,alcance}
}
export const rioFrente55=[
 visita(0,'riomar-regines',"Regine’s",'Carrera 55 #91-144',
  [-11.629,12.458,-3.137,5.161,-.244],[
   ['esquina','Cerramiento junto a la calle 94',-24.254,4.582,11.194,-13.473,4.599,.134,45],
   ['ventana','Acabados de la habitación',-7.091,5.479,6.747,-8.427,3.053,.33,43],
   ['patio','Entrante del patio posterior',-4.715,18.642,-14.434,-4.202,-2.45,.577,51],
   ['azotea','Cara roja desde el 55-40',-6.13,1.294,-32.29,.182,-5.136,-.371,38]
  ],'https://rumis.co/habitaciones/Barranquilla/carrera-55-91-144-riomar-barranquilla-atlantico-colombia',
  'Cara roja hacia el 55-40 y paneles sobre cubierta según dos fotos de la casa vecina. Frente estimado y habitación sin posición interior confirmada.'),
 visita(1,'riomar-karen','Karen','Calle 94 entre carreras 54 y 55',
  [1.427,22.438,-1.694,5.019,-.172],[
   ['cancha','Vista desde el costado del parque',-14.395,8.142,36.451,-3.62,5.12,.11,38],
   ['cerca','Cerramiento y paño de ventanas',-12.633,2.387,16.658,-6.863,5.024,-.105,48]
  ],'https://pbs.twimg.com/media/FNfQ2LfXMAM3Glf.jpg',
  'Punto del edificio junto a la planta de tres pisos. Desde el parque se distinguen parcialmente el frente bajo y el cerco. Los vanos superiores, la placa y el acceso siguen por verificar.')
]
