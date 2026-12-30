// Preescolar de Riomar. Las fotos de Sabanilla corresponden a otra sede.
// Véanse las comparativas y la atribución en norte/rioMarymount.md.
const {sin,cos,atan2,PI}=Math
const X=-1491.5,Z=-1298.8,A=-.416,S=sin(A),C=cos(A)
const p=(x,z)=>[X+C*x+S*z,Z-S*x+C*z]
const blanco=0xeeeae0,marfil=0xe1ddd1,placa=0xcdc7bc,piso=0xc0ad99,
 vidrio=0x3d4d55,aluminio=0xc1beb2,gris=0x77746d,poste=0x375949
function rotulo(g){
 g.textAlign='center'
 for(const [t,y,a,w] of [['MARYMOUNT',72,84,838],['PRESCHOOL',117,44,556]]){
  g.font='bold '+a+'px Arial,sans-serif'
  g.fillStyle='#756e665e';g.fillText(t,518,y+5,w)
  g.fillStyle='#19233d';g.fillText(t,512,y,w)
 }
}
function marymount(d){
 d.orientar(X,Z,A)
 const c=(x,y,z,w,h,f,t,a=0)=>d.caja(x,y,z,w,h,f,a,t)
 const {detalle,viga,tronco,esfera,mata}=d
 // Los módulos de aluminio y los de protección solar comparten geometría.
 function banda(x,y,z,w,h,n,a=0,lamas=false){
  d.planta('marymount-'+[w,h,n,lamas].join('-'),x,y,z,a,1,e=>{
   e(0,0,0,w,h,.079,vidrio)
   e(0,-h/2-.048,.037,w+.093,.095,.22,marfil)
   if(!detalle)return
   for(let i=0;i<n;i++)e(w*((i+.5)/n-.5),0,.039,w/n-.042,h-.069,.025,
     [0x374950,0x40535c,0x44575f,0x37454f][i%4])
   for(let i=0;i<=n;i++)e(w*(i/n-.5),0,.07,.052,h,.078,aluminio)
   for(const j of [-1,1])e(0,h*.485*j,.067,w,.047,.072,aluminio)
   if(lamas){
    const m=Math.ceil(w/.176)
    for(let i=0;i<=m;i++)e(w*(i/m-.5),0,.162,.059,h+.07,.159,0xe2ddcb)
   }
  })
 }
 function maceta(x,z,w,l,y){
  c(x,y-.38,z,w,.76,l,placa)
  c(x,y+.013,z,w-.12,.054,l-.12,0x67533d)
  const n=Math.ceil(w/(detalle?.458:1.042))
  for(let j=0;j<n;j++){
   const u=x+w*((j+.5)/n-.5)
   mata(u,y+.028,z-.039,.708+.268*(j%3),j*.438,j%2?0x4f7032:0x668e38)
   if(detalle)mata(u+.183,y+.026,z+.294,.314+.129*(j%3),.834*j,0x749442)
  }
 }
 // Frente de la 59. La barra saliente y el ala de acceso se retranquean
 // 3,6 m entre sí. El pórtico de la izquierda avanza sobre el antejardín.
 c(6.12,.359,22.778,24.06,1.89,15.944,0xa99479)
 c(6.118,5.734,22.62,24.056,8.883,15.77,blanco)
 c(4.773,4.739,11.873,21.439,10.902,5.786,marfil)
 c(6.09,5.93,30.818,3.397,8.74,.848,marfil)
 for(const [i,y] of [2.842,5.925,8.945].entries()){
  for(const x of [.109,12.075]){
   banda(x,y,30.532,8.571,i===0?2.042:1.377,7,0,i===0)
   const a=i===2?.058:.971
   c(x,y+.98,30.965,9.566+a,.557,1.525,blanco)
   c(x,y+1.277,30.966,9.611+a,.067,1.584,placa)
   if(detalle){
    c(x,y+.687,31.677,9.485+a,.046,.07,0x978f80)
    c(x,y-.811,30.697,9.012,.041,.45,placa)
   }
  }
  for(const z of [18.876,26.61])banda(18.161,y,z,5.041,1.326,5,PI/2)
 }
 c(6.1,10.324,22.746,24.481,.424,16.38,blanco)
 c(6.094,10.549,22.752,24.566,.063,16.614,placa)
 c(4.792,10.292,11.816,21.734,.432,6.05,marfil)
 c(6.104,10.311,31.055,20.906,.514,1.647,blanco)
 c(6.114,10.583,31.083,21.077,.044,1.789,aluminio)
 if(detalle){
  // Bajo relieve circular. El emblema impreso y la lona de aniversario
  // quedan fuera por falta de resolución y por su carácter temporal.
  for(let i=0;i<28;i++){
   const a=2*PI*i/28,b=2*PI*(i+1)/28
   viga(6.1+cos(a)*.938,5.081+sin(a)*.938,31.307,
        6.1+cos(b)*.938,5.081+sin(b)*.938,31.307,.047,0xaeb1b2)
  }
  c(6.1,5.17,31.313,.09,1.214,.087,0xbab9b7)
  c(6.1,5.456,31.314,.687,.079,.088,0xbab9b7)
 }
 for(const x of [.023,12.204]){
  maceta(x,32.806,9.431,1.409,1.588)
  for(const a of [-2.9,2.18])mata(x+a,1.613,32.559,1.485,a*.796,0x466530)
 }
 c(6.062,.88,35.287,24.073,.814,9.018,0xb8a589)
 c(-1.04,.928,36.818,10.509,.759,6.438,0xc7b8a6)
 c(10.897,.942,36.82,13.969,.725,6.416,0xc6b6a2)
 if(detalle){
  for(let x=-5.62;x<18;x+=1.186)c(x,1.314,36.782,.017,.016,6.351,0xa79b89)
  for(let j=0;j<8;j++)c(6.035,1.314,33.872+.791*j,23.401,.016,.017,0xa79b89)
 }
 c(-12.386,.855,33.434,12.991,.944,12.492,piso)
 for(let j=0;j<5;j++)c(-12.263,1.33,27.885+j*2.479,12.694,.009,.021,0x958670)
 c(-11.851,5.252,27.079,11.966,8.627,.336,blanco)
 banda(-10.753,2.574,27.274,4.455,2.477,4)
 for(const y of [5.881,8.781])banda(-10.774,y,27.283,5.537,1.415,5,0,true)
 // Paso cubierto. El umbral se conserva cerrado en el modelo.
 const ex=-10.747
 for(const s of [-1,1]){
  c(ex+s*2.071,2.578,35.129,.336,2.537,.367,blanco)
  c(ex+s*2.054,2.587,30.996,.298,2.498,.32,blanco)
  c(ex+s*2.062,1.671,31.859,.23,.69,9.082,marfil)
  c(ex+s*2.062,2.026,31.899,.28,.053,9.131,placa)
  c(ex+s*2.09,1.744,37.206,.28,.849,1.461,marfil)
 }
 d.bajoMarquesina(ex,3.898,31.648,5.019,.315,8.782,marfil)
 d.cieloRaso(ex,3.73,31.678,4.636,.04,8.599,0xf6f2e6)
 c(ex,4.187,35.931,5.299,.892,.498,blanco)
 for(const s of [-1,1])c(ex+s*2.517,4.223,31.509,.203,.893,9.044,blanco)
 if(detalle)for(const s of [-1,1])c(ex+s*1.647,1.337,33.339,.037,.024,12.391,0x907d69)
 d.panel(ex,4.177,36.211,0,5.076,.858,'riomar-marymount',rotulo)
 if(detalle)for(let i=0;i<5;i++)c(ex,3.699,28.278+i*1.657,.215,.052,.215,0xf9edc9)

 // Galería de la calle 85. El vacío de planta baja atraviesa el ala
 // lateral hasta el patio. Pórticos cuadrados afuera y redondos adentro.
 c(-12.697,.173,11.564,13.635,1.904,29.16,piso)
 c(-12.713,6.767,10.432,13.534,5.954,26.973,blanco)
 c(-11.852,6.754,25.514,11.932,5.905,3.356,marfil)
 c(-12.721,9.836,10.41,13.788,.326,27.266,blanco)
 c(-11.803,9.866,25.506,12.233,.308,3.487,blanco)
 c(-12.653,3.928,10.395,13.975,.426,27.239,blanco)
 d.cieloRaso(-12.449,3.703,10.425,13.505,.061,26.975,0xf0eadc)
 for(let i=0;i<=6;i++){
  const z=-2.828+i*4.387
  c(-19.243,2.458,z,.379,2.681,.374,blanco)
  tronco(-10.607,2.433,z,.316,.316,2.682,blanco)
  if(i===6)continue
  const u=z+2.183
  banda(-19.495,5.318,u,3.985,1.821,4,-PI/2,true)
  banda(-19.494,8.394,u,3.887,.906,4,-PI/2)
  banda(-5.904,5.481,u,3.162,1.301,3,PI/2)
  banda(-5.904,8.352,u,3.161,1.375,3,PI/2)
  if(detalle)for(const x of [-16.475,-10.96])c(x,3.649,u,.245,.047,.242,0xf8eccf)
 }
 for(const y of [4.072,6.725,9.867]){
  c(-19.756,y,10.41,.759,.403,27.207,marfil)
  c(-20.087,y+.225,10.411,.151,.071,27.238,placa)
 }
 c(-12.588,2.391,23.864,12.901,2.596,.257,blanco)
 c(-18.465,2.472,21.977,.282,2.701,3.747,blanco)
 if(detalle){
  for(let i=0;i<17;i++)c(-19.029+.78*i,1.127,10.351,.013,.009,26.664,0x9e907f)
  for(let i=0;i<32;i++)c(-12.764,1.127,-2.658+i*.819,13.355,.008,.014,0x9e907f)
  // Tras el paño transparente se insinúan el mobiliario azul y el tablero.
  c(-12.526,2.24,23.69,11.971,2.052,.105,0xc1d5dd)
  c(-14.136,3.056,23.592,4.191,.596,.109,0x223470)
  for(let i=0;i<12;i++)esfera(-16.021+i*.338,3.043+.085*sin(i*9),23.517,
    .077,.109,.046,[0xe7b13f,0xc8493b,0x4c9c99][i%3])
  c(-9.282,1.888,23.386,1.707,1.389,.591,marfil)
  for(let j=0;j<3;j++)for(let i=0;i<3;i++)
   c(-9.83+i*.558,1.401+.423*j,23.074,.493,.316,.121,[0x647b7f,0x96513a,0x6d808e][(i+j)%3])
  for(const x of [-16.279,-13.773,-11.727]){
   c(x,1.798,21.77,1.488,.103,.917,0xdeddd4)
   for(const s of [-1,1]){
    for(const j of [-1,1])c(x+s*.641,1.432,21.77+j*.364,.037,.619,.048,gris)
    c(x+s*.376,1.436,21.109,.371,.068,.321,0x30468a)
    c(x+s*.376,1.636,20.956,.373,.364,.067,0x33539f)
    for(const j of [-1,1])c(x+s*.376+j*.134,1.296,21.064,.033,.328,.037,gris)
   }
  }
 }
 for(let i=0;i<6;i++){
  const x=-18.04+2.161*i
  c(x-1.075,2.371,20.349,.069,2.572,.187,aluminio)
  d.cristalClaro(x,2.397,20.381,2.093,2.527,.076,0x97b2b9)
 }
 c(-12.686,1.229,20.352,12.983,.185,.146,placa)
 // El jardín remata la perspectiva de la galería. El arco está hecho con
 // dos costillas que se encuentran en punta sobre la jardinera.
 maceta(-14.584,-1.643,8.641,1.353,1.9)
 c(-14.582,1.542,-.92,8.738,.84,.182,blanco)
 for(let i=0;i<6;i++)c(-8.87,1.192+i*.074,-1.391-i*.286,2.178,.137+i*.146,.289,0xaf7257)
 if(detalle){
  for(const s of [-1,1])for(let j=0;j<7;j++){
   const x=i=>-14.58+s*.594*(1-(i/7)**2)
   viga(x(j),1.919+j*.206,-1.766,x(j+1),1.919+(j+1)*.206,-1.766,.087,marfil)
  }
  tronco(-14.587,2.51,-1.73,.167,.073,.888,blanco)
  esfera(-14.584,3.019,-1.736,.124,.138,.123,blanco)
  for(let i=0;i<6;i++){
   const x=-14.849+.299*(i-2.5)
   c(x,1.285,-.448,.186,.116,.39,i%2?0xdf8929:0x2a6385)
   viga(x,1.19,-.288,x,1.689,-.479,.018,gris)
   viga(x-.125,1.669,-.476,x+.125,1.669,-.476,.026,0x33464d)
   for(const z of [-.197,-.646])esfera(x,1.213,z,.066,.098,.09,0x273737)
  }
 }
 // La altura de apoyo baja dos metros hacia la 59B. Los volúmenes
 // posteriores siguen los retranqueos de la planta del juego.
 c(-9.927,3.822,-10.87,10.552,11.201,15.626,marfil)
 c(-10.584,3.673,-20.257,9.299,11.104,3.421,marfil)
 c(-9.955,9.354,-12.515,10.892,.308,19.156,blanco)
 c(-5.257,3.759,.391,1.42,10.88,7.383,blanco)
 c(4.064,3.122,-24.652,31.095,10.697,12.111,blanco)
 c(14.164,3.093,-17.064,10.814,10.668,3.078,marfil)
 c(4.034,8.537,-24.645,31.604,.289,12.648,marfil)
 c(14.168,8.483,-17.116,11.104,.312,3.168,marfil)
 for(let i=0;i<3;i++){
  const y=1.14+i*3.109
  for(let j=0;j<5;j++)banda(-8.33+j*6.164,y,-30.722,4.952,1.372,5,PI,i===0)
  for(const z of [-19.255,-13.134,-6.947])banda(-15.227,y+.251,z,4.757,1.442,4,-PI/2,i===1)
  for(const x of [-6.388,-.49,5.346])banda(x,y,-18.556,4.619,1.336,4)
  for(const x of [-2.997,2.027,7.056,12.124])banda(x,y+1.647,8.943,4.093,1.291,4,PI)
  c(4.069,y+1.058,-30.951,31.358,.506,.983,marfil)
 }
 c(3.119,-1.391,-34.166,29.104,1.524,6.94,0xc8b8a6)
 for(let j=0;j<6;j++)c(3.119,-1.569-j*.075,-37.795-j*.351,29.114,1.571-.152*j,.364,placa)
 c(3.974,.562,-30.841,4.7,2.973,.219,marfil)
 banda(3.969,.696,-31.087,3.547,2.533,4,PI)
 d.bajoMarquesina(3.912,2.133,-32.764,5.141,.294,3.946,blanco)
 for(const x of [1.685,6.24])c(x,.683,-34.093,.244,2.637,.309,blanco)
 c(.016,-.733,-4.871,10.339,1.821,27.421,0xb1ab83)
 c(3.767,-.777,3.513,17.427,1.983,10.638,0x84a65c)

 // Parque sobre la 85, entre la galería y la malla. El paño se ensancha
 // hacia la esquina en lugar de seguir una falsa medianera rectangular.
 c(-22.528,.391,12.892,5.994,1.45,26.409,0x799450)
 c(-21.917,.359,27.414,7.266,1.528,2.644,0x799450)
 c(-24.559,.635,29.948,11.062,1.149,2.677,0x83985e)
 c(-21.991,.028,-1.674,4.955,1.793,2.921,0x829d55)
 for(let i=0;i<12;i++){
  const z=.919+i*2.403,w=.056+.189*z
  c(-25.521-w*.5,.497,z,w,1.219,2.401,0x799450)
 }
 for(let i=0;i<=11;i++){
  const z=-.258+2.636*i,x=-25.612-z*.189
  tronco(x,2.214,z,.055,.055,2.55,poste)
  if(i<11){
   const mx=x-.249,mz=z+1.318
   c(mx-.186,.585,mz,.398,1.363,2.713,placa,-.18675)
   for(const y of [1.234,3.445])viga(x,y,z,x-.498,y,z+2.636,.049,poste)
   if(detalle){
    for(let k=-6;k<16;k++){
     // Rombo recortado al borde de cada módulo.
     const a=k/16,b=Math.max(a,0),f=Math.min(a+.4375,1)
     for(const j of [-1,1]){
      const y=t=>2.345+j*((t-a)*4.977-1.089)
      viga(x-.498*b,y(b),z+2.636*b,x-.498*f,y(f),z+2.636*f,.008,0x436658)
     }
    }
   }
  }
 }
 for(let j=0;j<6;j++){
  const x=-29.77+2.55*j
  c(x,.951,29.16,2.595,.968,.172,blanco)
  c(x-1.257,2.434,29.16,.064,2.514,.061,poste)
  c(x,3.581,29.16,2.578,.064,.061,poste)
  d.verja(x,2.451,29.16,2.552,2.226,.057,0x426550)
 }
 c(-16.127,2.197,29.144,1.816,2.612,.22,marfil)
 // Caseta con cubierta turquesa, túnel y plataforma. Las anillas están
 // abiertas para que el césped y el poste del fondo se vean a contraluz.
 function caseta(x,z,w,f,techo,madera){
  const y=1.904
  c(x,y,z,w,.134,f,madera)
  for(const s of [-1,1])for(const j of [-1,1])
   tronco(x+s*(w/2-.074),2.329,z+j*(f/2-.074),.052,.052,2.446,0x704036)
  d.tejado(x,3.524,z,w+.327,.855,f+.364,techo)
  if(!detalle)return
  for(let i=1;i<6;i++){
   const k=i/6
   for(const s of [-1,1])c(x,3.522+k*.857,z+s*(1-k)*(f+.364)/2,
     (w+.327)*(1-k*.658),.043,.061,techo)
  }
  for(const s of [-1,1])viga(x-w/2,2.647,z+s*f/2,x+w/2,2.647,z+s*f/2,.046,madera)
 }
 caseta(-21.612,18.354,1.378,1.5,0x098b91,0x1c716a)
 caseta(-23.539,2.671,1.583,1.788,0xb94f38,0xb36d3a)
 const aro=(x,y,z,r,t,g)=>{
  const m=detalle?14:7
  for(let i=0;i<m;i++){
   const a=2*PI*i/m,b=2*PI*(i+1)/m
   viga(x,y+r*cos(a),z+r*sin(a),x,y+r*cos(b),z+r*sin(b),g,t)
  }
 }
 for(const x of [-24.98,-23.827,-22.618]){
  aro(x,2.038,18.388,.518,0x156c63,.097)
  for(const s of [-1,1])tronco(x,2.116,18.388+s*.649,.061,.061,2.043,0x663932)
  c(x,2.717,18.388,.141,.187,1.232,0x0e746a)
 }
 for(let i=0;i<18;i++){
  const a=i*PI/9
  if(i===4||i===5||i===13||i===14)continue
  viga(-24.958,2.038+.517*cos(a),18.388+.517*sin(a),
    -22.617,2.038+.517*cos(a),18.388+.517*sin(a),.094,i%2?0x14847e:0x157a75)
 }
 for(const s of [-1,1]){
  viga(-21.652+s*.504,1.134,9.832,-21.652,3.487,8.93,.047,0x2576ba)
  viga(-21.652+s*.504,1.134,8.017,-21.652,3.487,8.93,.047,0x2576ba)
  viga(-24.376+s*.232,3.158,8.927,-24.376+s*.232,1.527,8.927,.016,gris)
 }
 viga(-25.741,3.445,8.93,-21.651,3.445,8.93,.074,0x2576ba)
 for(const s of [-1,1])viga(-25.714,1.107,8.933+s*.884,-25.741,3.445,8.93,.047,0x2576ba)
 c(-24.374,1.525,8.931,.569,.094,.38,0x344a86)
 for(const x of [-23.975,-23.615,-23.251])
  viga(x,1.927,3.334,x,1.227,5.797,.168,0xf1bf32)
 if(detalle){
  for(let i=0;i<9;i++)c(-22.796,2.285,1.92+.179*i,.073,.756,.096,0xb4743e,PI/2)
  for(const z of [12.414,15.527,21.603]){
   const x=-21.825+.256*sin(z)
   c(x,1.591,z,.237,.144,.707,0x324787)
   esfera(x,1.767,z+.148,.212,.204,.199,0xd83b32)
   aro(x,1.762,z-.157,.24,0x2d459f,.028)
   for(let j=0;j<22;j++){
    const a=j*1.045,b=(j+1)*1.045
    viga(x+.136*sin(a),1.129+j*.019,z+.136*cos(a),
         x+.136*sin(b),1.129+(j+1)*.019,z+.136*cos(b),.028,0x36488a)
   }
  }
 }
 d.orientar()
 for(const [x,z,h] of [[-21.745,1.352,7.719],[-27.291,26.708,7.317],[19.612,33.771,6.248]])
  d.arbol(...p(x,z),h,'copa')
}
const [x,z]=p(-11,46),[u,v]=p(-8.269,31)
function foto(vista,nombre,l,f,h,i,j,inclinacion,campo){
 const [a,b]=p(l,f),[m,n]=p(i,j)
 return {vista,nombre,origen:[X,Z],ojo:[a,h,b],rumbo:atan2(m-a,b-n),inclinacion,campo}
}
export const rioMarymount=[
 {id:'riomar-marymount',n:'Marymount Preescolar',dir:'Carrera 59 #84-226 · Riomar',
  x,z,a:atan2(u-x,z-v),elevacion:-.127,radio:145,
  pisosJuego:3,alturaJuego:10.6,ocultar:[p(-10,0)],dibujar:marymount,
  edificio:{x:X,z:Z,h:10.6,ancho:37.7,encuadre:.398,nombre:'Marymount Preescolar'},
  perspectivas:[
   foto('fachada','Frente sobre la carrera 59',5.986,46.224,3.14,6.05,31,-.168,65),
   foto('portal','Paso cubierto',-10.83,44.312,3.028,-10.756,31.616,-.092,52),
   foto('parque','Parque de la calle 85',-33.33,17.652,4.424,-19.519,14.088,-.046,64)
  ],
  alcance:'Frente, pórtico, galería, parque y aula según fotos de la sede Riomar. Fondo, medidas e implantación de juegos estimados.',
  fuente:'https://marymountbq.edu.co/site/wp-content/uploads/2024/08/Informe-de-Gestion-2023-CORMARY.pdf#page=23'}
]
