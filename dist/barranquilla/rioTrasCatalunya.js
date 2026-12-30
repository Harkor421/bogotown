// Las torres vecinas de la plaza Catalunya desde la torre 1 de Duville.
// Plantas © colaboradores de OpenStreetMap, ODbL.
// Contraste de alzados y partes inferidas en source/barranquilla/norte/rioTrasCatalunya.md.
const {atan2,cos,sin}=Math
const diplomat=[-1329.1,-1005.7,-.44],portal=[-1355.8,-1019.9,-.493],
 esquina=[-1319.5,-1104.6,-.453-Math.PI*.5]
const foto='https://urbatichomes.com/wp-content/uploads/2022/02/Duville-T1-Pano1-A.jpg'
const barro=0xa65c4a,arcilla=0xc77966,rosa=0xbd6859,albero=0xcc7538,
 cobre=0xb8582d,arena=0xe5ba87,cafe=0x813f2b,lino=0xe2d5c0,
 humo=0x455763,azul=0x526977,noche=0x263038,metal=0x343237,
 peltre=0x898579,cal=0xe9e6d9,madera=0x865940,hoja=0x4e6737
const punto=([x,z,a],u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]

function taller(d,o){
 d.orientar(...o)
 const c=(x,y,z,w,h,f,t,a=0)=>d.caja(x,y,z,w,h,f,a,t)
 function cuerpo(x,z,w,f,h,t){
  c(x,h*.5-.52,z,w,h+1.04,f,t)
 }
 function cubierta(x,z,w,f,h,t){
  c(x,h+.016,z,w,.071,f,peltre)
  for(const s of [-1,1]){
   c(x+s*(w-.14)*.5,h+.137,z,.151,.334,f,t)
   c(x,h+.139,z+s*(f-.14)*.5,w-.148,.328,.153,t)
  }
 }
 function vano(x,y,z,w,h,t,s=-1,n=3){
  c(x,y,z,w,h,.094,metal)
  c(x,y,z+s*.058,w-.117,h-.123,.054,t)
  if(!d.detalle)return
  const luz=sin(x*17.15+y*4.73+z)
  if(y>3.9&&luz>.493)c(x-w*.209,y+h*.167,z+s*.095,w*.354,h*.511,.021,luz>.784?0xabaa9d:0x999991)
  d.cristalClaro(x,y,z+s*.123,w-.119,h-.119,.03,t)
  d.perfiles(x,y,z+s*.143,w-.126,h-.127,.043,n,false,peltre)
  c(x,y+h*.284,z+s*.152,w-.095,.046,.044,peltre)
  c(x,y-h*.5,z+s*.074,w+.113,.067,.27,lino)
 }
 function testero(x,y,z,w,h,s,t){
  c(x,y,z,.112,h,w,metal)
  d.cristalClaro(x+s*.066,y,z,.051,h-.116,w-.118,t)
  if(d.detalle){
   c(x+s*.103,y,z,.059,h-.08,.051,peltre)
   c(x+s*.067,y-h*.5,z,.249,.071,w+.082,lino)
  }
 }
 function balcon(x,y,z,w,f,s,t,macizo){
  c(x,y,z+s*f*.5,w,.171,f+.137,t)
  const a=z+s*f
  c(x,y+.269,a,w,.401,.158,t)
  c(x,y+1.075,a,w+.054,.084,.13,metal)
  if(macizo)c(x,y+.67,a,w,.56,.163,t)
  else{
   d.cristalClaro(x,y+.754,a,w,.597,.053,humo)
   if(d.detalle)d.perfiles(x,y+.738,a,w-.02,.631,.077,5,false,metal)
  }
  for(const j of [-1,1])c(x+j*(w-.145)*.5,y+.49,z+s*f*.5,.146,.914,f+.133,t)
 }
 function ingreso(x,z,w,y,t){
  vano(x,y+1.284,z,w,2.559,azul,1)
  c(x,y+2.783,z+.804,w+.952,.244,1.934,t)
  d.cieloRaso(x,y+2.641,z+.843,w+.73,.069,1.786,cal)
  d.adoquin(x,z+3.74,w+.683,7.48,0xc6b8aa)
  if(!d.detalle)return
  for(let i=0;i<3;i++)c(x,y-.08-i*.122,z+.26+i*.351,w+.326,.168,.397,lino)
  for(const s of [-1,1]){
   c(x+s*.128,y+1.192,z+.231,.064,.846,.055,madera)
   c(x+s*(w+.309)*.5,y+1.218,z+.297,.27,2.847,.743,t)
  }
 }
 function seto(x,z,w,y){
  c(x,y-.632,z,w,1.334,1.364,lino)
  c(x,y+.035,z,w+.097,.122,1.458,cal)
  const n=Math.ceil(w/1.374)
  for(let i=0;i<n;i++){
   let u=x+w*((i+.5)/n-.5)
   d.esfera(u,y+.35,z,.883,.492,.65,i%2?hoja:0x627e35)
   if(d.detalle){
    d.mata(u,y+.251,z+.429,.817+.114*cos(i),x-i,0x859749)
    if(i%3)d.racimo(u,y+.757,z+.327,.383,x-i,0xaf4b74)
   }
  }
 }
 return {c,cuerpo,cubierta,vano,testero,balcon,ingreso,seto}
}

function edificioDiplomat(d){
 const {c,cuerpo,cubierta,vano,testero,balcon,ingreso,seto}=taller(d,diplomat)
 const alto=34.32
 // La foto de la esquina de la 82 muestra tres paños bajos en el
 // chaflán de ladrillo y los cantos claros de los balcones hacia la 57.
 const ocre=0xc3673d,piedra=0xedd7ad,angulo=.739-Math.PI*.5
 function chaflan(t,y,v,w,h,f,color){
  c(11.782+t*cos(angulo)+v*sin(angulo),y,2.026-t*sin(angulo)+v*cos(angulo),w,h,f,color,angulo)
 }
 function balconClaro(y){
  c(7.925,y-.054,11.868,7.321,.227,1.821,piedra)
  c(7.924,y+.115,11.823,7.312,.149,1.729,cal)
  c(7.924,y+.997,12.596,7.233,.076,.091,metal)
  c(7.924,y+.374,12.583,7.21,.373,.135,piedra)
  for(const x of [4.377,11.479]){
   c(x,y+.372,11.866,.146,.387,1.542,piedra)
   c(x,y+.998,11.866,.083,.077,1.542,metal)
   if(d.detalle)for(const z of [11.402,11.96,12.55])c(x,y+.756,z,.044,.479,.04,metal)
  }
  if(d.detalle)d.perfiles(7.924,y+.752,12.599,7.109,.475,.047,22,false,metal)
 }
 // El alzado de Duville corresponde al fondo -Z y parte del testero -X.
 cuerpo(-2.773,-1.517,28.813,18.924,alto,barro)
 cuerpo(1.952,9.489,19.381,3.124,alto,ocre)
 cuerpo(-12.138,-11.377,3.966,1.559,alto,arcilla)
 cuerpo(-4.821,-11.464,1.282,1.403,alto,rosa)
 cuerpo(-16.582,-11.468,1.129,1.421,alto,barro)
 cuerpo(-16.699,-.886,.918,1.409,alto,arcilla)
 // La saliente del lado de la 82 queda entre dos caras oblicuas.
 c(11.782,16.615,2.026,7.803,35.374,7.706,arcilla,.739)
 chaflan(3.874,16.62,0,.114,35.386,7.802,ocre)
 cubierta(-2.773,-1.508,28.968,19.092,alto,barro)
 cubierta(1.952,9.408,19.455,3.313,alto,rosa)
 c(11.782,alto+.036,2.026,7.92,.125,7.821,lino,.739)
 c(-6.271,alto+1.486,-6.27,5.478,3.008,6.217,barro)
 c(-6.271,alto+3.027,-6.27,5.824,.15,6.513,arcilla)
 c(-1.334,alto+.822,-7.26,4.55,1.551,4.14,arcilla)
 c(-1.334,alto+1.623,-7.26,4.779,.145,4.342,cal)
 for(let i=0;i<11;i++){
  const y=3.622+(i-1)*3.042
  // Paños verticales rojizos y franjas de ventanas al respaldo.
  const v=i?y+1.612:1.667
  for(const [x,w] of [[-15.058,1.621],[-7.691,3.764],[-2.298,2.478],[1.043,1.857],[5.714,3.996],[9.834,1.758]])
   vano(x,v,-10.997,w,i?1.547:1.951,i%4?azul:humo)
  if(i){
   balcon(-7.692,y,-10.979,4.218,1.087,-1,rosa,true)
   c(-2.791,y-.012,-11.035,28.948,.12,.205,rosa)
   for(const z of [-6.463,-3.281,1.974,5.641])
    testero(-17.21,v,z,1.925,1.581,-1,i%3?azul:humo)
   testero(11.665,v,-7.284,2.491,1.726,1,azul)
   const a=.739
   c(11.782+3.928*cos(a),v,2.026-3.928*sin(a),.135,1.952,4.439,azul,a)
   if(d.detalle)c(11.782+4.024*cos(a),v,2.026-4.024*sin(a),.067,1.965,.091,peltre,a)
   chaflan(3.967,v-.224,.391,.089,.959,4.871,metal)
   for(const j of [-1,0,1]){
    const z=.391+j*1.616
    chaflan(4.031,v-.225,z,.057,.792,1.475,i%3?0x7b8481:0xb0b0a8)
    if(d.detalle)d.cristalClaro(11.782+4.074*cos(angulo)+z*sin(angulo),v-.225,
     2.026-4.074*sin(angulo)+z*cos(angulo),.038,.795,1.483,humo,angulo)
   }
   if(d.detalle)chaflan(4.027,v-.723,.391,.29,.067,4.973,piedra)
   for(const [x,w] of [[-4.827,3.619],[.12,3.879],[4.117,1.879],[8.479,4.112]])
    vano(x,y+1.266,11.071,w,2.296,i%3?azul:humo,1)
   balconClaro(y)
   for(const x of [-4.8,.211])balcon(x,y,11.05,4.649,1.263,1,arcilla,false)
   vano(-12.329,v,7.965,6.016,1.851,humo,1,5)
  }
 }
 ingreso(.592,11.072,4.391,.825,rosa)
 vano(-4.42,2.094,11.076,3.89,2.465,azul,1)
 vano(7.975,2.114,11.076,5.13,2.441,humo,1,5)
 vano(-12.251,2.085,7.966,7.589,2.565,noche,1,5)
 for(const [x,z,w] of [[-11.957,15.926,9.531],[-4.871,16.731,3.703],[8.934,16.476,9.81]])
  seto(x,z,w,1.115)
 d.arbol(-13.771,13.923,6.662,'palma')
 d.arbol(9.735,14.663,7.914,'palma')
 d.orientar()
}

function portalSantillana(d){
 const {c,cuerpo,cubierta,vano,testero,balcon,ingreso,seto}=taller(d,portal)
 const alto=24.96
 cuerpo(.013,.077,12.166,20.368,alto,albero)
 cuerpo(-4.757,-10.545,2.579,1.841,alto,cobre)
 cuerpo(4.714,-10.776,2.691,1.451,alto,albero)
 cuerpo(-.049,10.95,2.744,1.426,alto,cobre)
 cubierta(.013,.077,12.212,20.462,alto,cobre)
 c(-2.075,alto+1.022,-5.461,5.183,2.132,7.206,albero)
 c(-2.075,alto+2.146,-5.461,5.487,.137,7.457,arena)
 for(let i=0;i<8;i++){
  const y=3.588+(i-1)*3.053
  // La cara estrecha ocre se ve junto al bloque rosado de Diplomat.
  vano(-1.498,y+1.333,-10.139,2.961,2.263,i%2?humo:azul)
  vano(2.013,y+1.632,-10.144,1.795,1.651,humo)
  vano(-4.912,y+1.661,-11.487,.797,1.166,noche,-1,2)
  balcon(-1.434,y,-10.107,3.486,1.183,-1,arena,true)
  for(const s of [-1,1]){
   for(const z of [-6.687,-1.278,2.716,6.234])
    testero(.013+6.105*s,y+1.688,z,z===-6.687?2.621:1.733,1.484,s,z<0?humo:azul)
   if(!i)continue
   vano(3.531*s,y+1.332,10.277,3.821,2.479,i%3?azul:humo,1)
   balcon(3.611*s,y,10.261,4.338,1.304,1,arena,false)
  }
  if(i)vano(-.08,y+1.698,11.674,1.121,1.436,noche,1,2)
 }
 ingreso(-.08,11.687,2.273,.781,arena)
 for(const s of [-1,1]){
  vano(3.634*s,2.099,10.293,4.066,2.304,humo,1)
  seto(4.226*s,16.19,4.971,1.137)
 }
 d.arbol(-4.519,14.338,5.993,'palma')
 d.orientar()
}

function torreEsquina(d){
 const {c,cuerpo,cubierta,vano,testero,balcon,ingreso,seto}=taller(d,esquina)
 const alto=37.44,teja=0xab5834,marfil=0xe3d2b3
 // +Z mira hacia la 84. El quiebre y el ancho siguen la planta junto a la 58.
 cuerpo(4.387,-1.346,26.381,13.064,alto,teja)
 cuerpo(-7.884,-.663,2.031,11.458,alto,cafe)
 cuerpo(13.557,6.282,7.694,2.584,alto,teja)
 cuerpo(-13.851,-1.438,10.541,10.751,3.218,barro)
 cubierta(-13.905,-1.438,10.429,10.751,3.218,cobre)
 cubierta(4.387,-1.346,26.452,13.143,alto,marfil)
 c(4.754,alto+.182,6.251,25.485,.432,2.345,marfil)
 c(-2.936,alto+1.491,-1.446,7.294,3.155,9.843,marfil)
 c(-2.936,alto+3.111,-1.446,7.574,.122,10.152,cal)
 c(10.834,alto+.705,1.254,9.174,1.418,6.131,lino)
 c(10.834,alto+1.431,1.254,9.631,.131,6.437,cal)
 for(const [x,z,f] of [[-7.182,5.323,.551],[-2.124,5.814,1.641],[9.19,6.202,2.371],[15.813,7.574,.449]])
  c(x,20.211,z,.74,34.382,f,cobre)
 for(const z of [-6.844,-2.803,1.114,4.515])
  c(-8.913,20.273,z,.352,34.276,.729,teja)
 for(let i=0;i<11;i++){
  const y=3.459+3.079*i
  for(const z of [-5.063,-.844,2.959])
   testero(-8.928,y+1.645,z,1.764,1.552,-1,i%4?azul:humo)
  vano(-4.637,y+1.637,5.204,2.656,1.587,humo,1)
  // En la toma se distinguen tres huecos enmarcados entre bandas claras.
  for(const x of [-.068,3.526,7.067])
   vano(x,y+1.316,5.203,3.018,2.349,i%3?azul:noche,1)
  balcon(3.469,y,5.191,10.546,1.463,1,marfil,false)
  for(const x of [1.693,5.291])c(x,y+1.941,6.088,.273,2.079,1.111,arena)
  c(3.469,y+2.801,6.496,10.698,.483,.397,marfil)
  vano(11.078,y+1.681,7.601,1.779,1.381,humo,1)
  vano(14.117,y+1.676,7.613,2.518,1.384,azul,1)
  c(13.536,y+.665,7.691,7.694,.404,.329,marfil)
  for(const z of [-5.034,-1.166,2.818])testero(17.601,y+1.671,z,2.132,1.616,1,azul)
  for(const x of [-5.399,-.711,4.032,10.238,14.784])
   vano(x,y+1.73,-7.891,2.721,1.441,humo)
 }
 ingreso(3.116,5.204,4.64,.854,marfil)
 for(const x of [-15.259,-11.313])
  vano(x,1.649,3.976,3.284,2.331,noche,1)
 vano(13.237,1.941,7.596,5.597,2.406,humo,1,5)
 for(const [x,z,w] of [[-5.637,9.615,8.031],[12.826,12.378,9.751]])
  seto(x,z,w,1.137)
 for(const [x,z,h] of [[-7.123,8.513,6.143],[10.418,10.197,5.834],[14.18,10.894,6.51]])
  d.arbol(x,z,h,'palma')
 d.orientar()
}

function destino(o,id,n,dir,ancho,h,pisosJuego,alto,dibujar,calle,vistas,alcance){
 const [X,Z]=o,[u,v,i,j,elevacion]=calle,[x,z]=punto(o,u,v),[a,b]=punto(o,i,j)
 return {id:'riomar-'+id,n,dir:dir+' · Riomar',
  x,z,a:atan2(a-x,z-b),elevacion,radio:166,ocultar:[[X,Z]],fuente:foto,alcance,
  edificio:{x:X,z:Z,h,ancho,nombre:n,encuadre:.465},
  alturaJuego:h,pisosJuego,alto,dibujar,
  perspectivas:vistas.map(([vista,nombre,u,v,h,i,j,inclinacion,campo])=>{
   const [X1,Z1]=punto(o,u,v),[X2,Z2]=punto(o,i,j)
   return {vista,nombre,origen:[X,Z],ojo:[X1,h,Z1],rumbo:atan2(X2-X1,Z1-Z2),inclinacion,campo}
  })}
}

export const rioTrasCatalunya=[
 destino(diplomat,'diplomat','Edificio Diplomat','Carrera 57 #82-52',29.52,34.32,11,37.55,edificioDiplomat,
  [5.94,23.805,.85,11.229,-.29],[
   ['respaldo','Paños y balcones del fondo',-8.162,-24.179,20.427,-9.379,-11.497,.067,65],
   ['proa','Saliente de la esquina',17.841,24.338,11.427,10.432,4.693,-.212,66],
   ['acera','Frente de la carrera 57',-2.16,22.271,2.584,.561,11.213,-.08,58]
  ],'Respaldo rojizo desde Duville. Balcones de canto claro y ventanas horizontales del chaflán desde la calle 82. Acceso y repetición de módulos estimados.'),
 destino(portal,'portal-santillana','Portal de Santillana','Carrera 57 entre calles 82 y 84',12.45,24.96,8,27.35,portalSantillana,
  [-4.73,27.313,-1.147,11.814,-.279],[
   ['ocre','Testero ocre y franjas claras',-5.166,-21.032,13.711,-1.044,-11.347,-.073,61],
   ['par','Portal y Diplomat',-13.917,32.853,20.489,2.481,5.243,.193,71],
   ['jardineras','Acceso estimado',1.427,20.031,2.293,.243,11.72,-.073,58]
  ],'El cuerpo ocre asoma entre Diplomat y Soho 84. Ocho pisos según inventario y registro. La placa difiere entre fuentes. Frente y acceso estimados.'),
 destino(esquina,'ladrillo-84-58','Torre de ladrillo de la 84','Calle 84 junto a la carrera 58',26.38,37.44,12,40.72,torreEsquina,
  [-4.218,26.959,3.146,6.743,-.315],[
   ['franjas','Bandas marfil y ladrillo',-1.644,24.887,19.849,4.428,6.185,-.076,62],
   ['esquina','Costado hacia L’Angolo',-24.274,19.571,21.414,-4.095,2.757,.088,68],
   ['calle','Frente estimado de la 84',13.114,28.127,2.744,3.397,6.244,-.186,58]
  ],'Torre entre L’Angolo y la 58. Se estiman doce niveles por la repetición de los vanos en la panorámica. Nombre, portería, placa y altura pendientes.')
]
