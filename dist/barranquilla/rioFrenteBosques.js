// Planta del chaflán y accesos según la galería de la carrera 55.
// La estructura contigua se representa en la etapa visible en las fotos.
// Para la diferencia de nombres y pisos véase rioFrenteBosques.md.
const {sin,cos,atan2,hypot,PI}=Math
const cal=0xeee5d2,piedra=0xd0cabe,gris=0x938b80,borde=0xc3bdaf,
      sombra=0x343637,antracita=0x454948,metal=0xabaeaa,hormigon=0xada69b,
      yeso=0xf3f1eb,zocalo=0x837e75,terra=0x6d6a61
const frente=[-2409,-1508.7,-2.88],obra=[-2422.8,-1494.7,-2.455]
const alto=40.46,forjado=27.64
function pietra(d){
 d.orientar(...frente)
 const c=(x,y,z,w,h,f,t,a=0)=>d.caja(x,y,z,w,h,f,a,t)
 function tramo(x,z,X,Z){
  const l=hypot(X-x,Z-z),m=(X-x)/l,s=(z-Z)/l,g=atan2(s,m)
  const pieza=(u,y,v,w,h,f,t)=>c(x+m*u+s*v,y,z-s*u+m*v,w,h,f,t,g)
  return {l,pieza}
 }
 const prism=(p,y,h,t,etiqueta)=>d.superficie(0,y,0,'Pietra · '+etiqueta,T=>{
  const s=new T.Shape()
  p.forEach(([x,z],i)=>i?s.lineTo(x,-z):s.moveTo(x,-z));s.closePath()
  const geometria=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false})
  return {geometria:geometria.rotateX(-PI*.5)}
 },t)
 const vidrios=[0x3d5558,0x46646b,0x496770,0x50686a,0x384e55,0x576d73]
 function vano(x,y,z,w,h,i,partes=2,a=0){
  const p=(u,j,v,l,m,s,t)=>c(x+cos(a)*u+sin(a)*v,y+j,z-sin(a)*u+cos(a)*v,l,m,s,t,a)
  p(0,0,.031,w+.125,h+.129,.095,antracita)
  p(0,0,.094,w,h,.047,vidrios[i%6])
  if(d.detalle){
   for(let k=1;k<partes;k++)p(w*(k/partes-.5),0,.135,.046,h,.039,metal)
   p(0,-h*.5-.056,.109,w+.215,.078,.251,piedra)
   if(w>2.61)p(0,h*.5-.334,.121,w,.044,.045,metal)
   if(i%4===1)p(-w*.28,0,.118,w*.291,h-.022,.012,0x93908a)
   d.cristalClaro(x+sin(a)*.172,y,z+cos(a)*.172,w-.026,h-.025,.021,0x82adb8,a)
  }
 }
 // Diez plantas tipo. La fila superior acristalada ocupa dos módulos
 // en altura, sin otra línea de balcones intermedia.
 const base=4.46,paso=3
 const p=[[-10.124,-4.841],[-7.684,1.713],[-8.115,3.756],[-4.537,7.514],
          [-4.516,8.821],[-3.939,8.821],[-3.939,7.217],[1.154,7.217],
          [1.154,8.157],[4.197,8.157],[4.197,6.79],[6.32,6.79],
          [8.936,5.416],[4.033,-10.176]]
 prism(p,base,alto-base,cal,'chaflanes')
 // El testigo interior da la misma cota y tono al volumen lejano.
 c(-.224,(base+alto)*.5,-.862,10.776,alto-base,10.315,cal)
 c(1.348,24.699,9.038,.511,40.478,2.935,0xb3a993)
 c(1.329,43.768,6.431,.451,.796,3.877,cal)
 const izquierda=tramo(-8.115,3.756,-4.537,7.514)
 const derecha=tramo(6.32,6.79,8.936,5.416)
 const logia=tramo(-3.934,8.774,1.099,9.743)
 const baranda=tramo(4.146,8.165,6.467,7.664)
 function hueco(t,y,h,i,col){
  const {l,pieza:b}=t
  b(l*.5,y,.023,l-.384,h+.132,.072,antracita)
  b(l*.5,y,.076,l-.469,h,.053,vidrios[i%6])
  b(l*.5,y-h*.5-.094,.145,l-.202,.125,.32,cal)
  if(d.detalle){
   for(let j=1;j<col;j++)b(.232+(l-.464)*j/col,y,.128,.055,h,.047,metal)
   b(l*.5,y+h*.5+.044,.134,l-.239,.061,.283,piedra)
   if(i%3===1)b(l*.701,y,.111,l*.215,h-.022,.025,0x97928a)
   if(h>3)b(l*.5,y+.313,.148,l-.379,.088,.061,metal)
  }
 }
 for(let i=0;i<11;i++){
  const y=base+i*paso,ultimo=i===10
  const h=ultimo?5.072:2.449
  vano(-1.421,y+.319+h*.5,7.219,4.944,h,i,4)
  if(ultimo)c(-1.428,y+3.23,7.393,5.097,.1,.107,metal)
  // En el segundo nivel el ventanal queda adelantado y la baranda es maciza.
  const l=logia.l,b=logia.pieza
  b(l*.5,y+.209,-.708,l+.065,.538,1.682,cal)
  b(l*.5,y+.367,.064,l+.09,.386,.217,cal)
  if(i){
   d.cristalClaro(-1.429,y+.878,9.313,l-.059,.708,.068,0x6896a0,-.19)
   b(l*.5,y+1.241,.116,l,.052,.081,metal)
   if(d.detalle)for(let j=0;j<=5;j++)b(.038+j*(l-.076)/5,y+.878,.138,.028,.718,.042,metal)
  }else{
   b(l*.5,y+1.728,.076,l-.09,2.281,.107,vidrios[3])
   for(let j=1;j<4;j++)b(l*j*.25,y+1.729,.148,.045,2.298,.044,metal)
  }
  if(d.detalle)for(const u of [1.37,3.782])b(u,y+.005,-.646,.202,.041,.198,yeso)
  hueco(izquierda,y+(ultimo?3.236:1.593),ultimo?4.758:1.162,i+1,3)
  // Los balcones pequeños vuelven por la esquina de la 94.
  const filas=ultimo?2:1
  for(let j=0;j<filas;j++){
   const v=y+j*paso
   hueco(derecha,v+1.594,1.254,i+j+4,2)
   vano(5.328,v+1.461,6.793,1.846,2.064,i+j+1)
   baranda.pieza(1.192,v+.233,-.482,2.44,.499,1.416,cal)
   for(let n=0;n<(d.detalle?6:2);n++){
    const Y=v+.576+n*(d.detalle?.144:.657)
    baranda.pieza(1.159,Y,.201,2.298,.055,.074,yeso)
    c(6.595,Y,7.265,.066,.055,1.109,yeso)
   }
   if(d.detalle)for(const u of [.105,1.162,2.29])baranda.pieza(u,v+.896,.217,.046,.718,.057,metal)
  }
  const trasero=tramo(4.033,-10.176,-10.124,-4.841)
  for(const u of [2.636,6.424,11.938]){
   trasero.pieza(u,y+1.63,.043,2.463,1.55,.106,antracita)
   trasero.pieza(u,y+1.63,.116,2.346,1.427,.065,vidrios[(i+Math.round(u))%6])
   if(d.detalle)trasero.pieza(u,y+1.63,.165,.055,1.46,.046,metal)
  }
  const lateral=tramo(8.936,5.416,4.033,-10.176)
  lateral.pieza(14.32,y+1.636,.067,1.236,1.247,.171,vidrios[(i+4)%6])
  const izquierda55=tramo(-10.124,-4.841,-7.684,1.713)
  izquierda55.pieza(2.278,y+1.636,.069,2.071,1.417,.146,vidrios[(i+2)%6])
 }
 // La baranda de la terraza y los paños de la cubierta siguen los quiebres.
 for(let k=0;k<p.length;k++){
  const {pieza:b,l}=tramo(...p[k],...p[(k+1)%p.length])
  b(l*.5,alto+.141,0,l+.105,.412,.165,cal)
  if(d.detalle)b(l*.5,alto+.362,0,l+.149,.058,.197,piedra)
 }
 logia.pieza(logia.l*.5,alto-.206,-.721,logia.l+.163,.618,1.772,cal)
 baranda.pieza(1.192,alto-.15,-.464,2.457,.377,1.452,cal)
 c(.597,alto+1.406,.464,6.985,2.781,6.136,piedra)
 c(.917,alto+3.664,.894,6.077,1.877,5.446,0xd3cbb8)
 c(.911,alto+4.648,.882,6.298,.144,5.624,cal)
 for(const x of [-5.042,-.177])c(x,alto+1.382,5.58,.224,2.591,.216,cal)
 c(-2.663,alto+2.751,3.701,5.097,.216,4.175,cal)
 vano(4.099,alto+1.416,.87,1.684,.872,1,3,PI*.5)
 // Lobby elevado. Las franjas al pie del vidrio siguen la galería de Durom.
 const pie=[[-10.057,-4.799],[-8.176,3.104],[-5.741,6.58],[2.041,7.94],
            [5.317,7.94],[8.881,5.287],[3.994,-10.056]]
 prism(pie,-1.119,2.652,zocalo,'basamento')
 prism(pie,1.533,2.916,0x244241,'vestíbulo')
 for(const i of [0,1,2,3,4]){
  const {l,pieza:b}=tramo(...pie[i],...pie[i+1])
  if(i<2){
   b(l*.5,2.127,.033,l+.024,4.616,.161,terra)
   for(let j=0;j<8;j++)b(l*.5,.176+j*.575,.124,l,.022,.035,gris)
   if(!i){
    b(l*.562,1.33,.158,3.834,2.861,.138,antracita)
    for(let j=0;j<13;j++)b(l*.562,.04+j*.212,.234,3.726,.192,.075,gris)
   }
  }else{
   b(l*.5,2.996,.024,l,2.888,.091,0x274b4c)
   for(let j=0;j<Math.ceil(l/1.6);j++)b(j*l/Math.ceil(l/1.6),2.932,.093,.041,2.914,.052,gris)
   if(d.detalle)for(let j=0;j<7;j++)b(l*.5,1.627+j*.117,.105,l,.042,.027,0x8aa6a1)
  }
 }
 c(2.041,2.61,8.064,.742,3.694,.566,terra)
 c(4.966,2.963,8.037,1.884,2.954,.33,gris)
 d.aviso(4.973,8.203,0,'PIETRA',3.666,1.412)
 d.aviso(4.973,8.203,0,'BLANCA',3.238,1.412)
 prism([[-5.543,6.42],[-4.693,9.259],[4.73,12.493],[5.59,8.709],[3.902,7.282]],4.157,.167,terra,'marquesina en abanico')
 for(let k=0;k<5;k++)d.cieloRaso(-3.393+k*1.723,4.129,8.703+k*.454,.189,.047,.201,yeso)
 c(2.211,.064,9.707,3.195,2.922,3.518,gris)
 for(let k=0;k<10;k++){
  const h=1.521-.169*k
  c(2.211,h-.936,11.639+k*.344,3.195,1.847,.355,k===5?cal:piedra)
  if(d.detalle)c(2.211,h-.026,11.811+k*.344,3.213,.042,.074,yeso)
 }
 for(const s of [-1,1]){
  const u=2.211+s*1.61
  for(const k of [0,4,9]){
   const v=11.627+k*.344,H=1.521-k*.169
   c(u,H+.433,v,.062,.942,.069,yeso)
  }
  d.viga(u,2.413,11.575,u,.853,14.777,.051,yeso)
  for(let j=0;j<5;j++)d.viga(u,1.646+j*.147,11.575,u,.086+j*.147,14.777,.023,yeso)
 }
 // Tres cajones en el costado de la carrera 55, junto a la rampa.
 c(-3.501,-.55,11.866,7.989,1.103,8.172,0xb9ac96)
 for(let i=0;i<4;i++)c(-7.367+i*2.563,.022,12.6,.079,.038,6.547,0xe8b544)
 for(let i=0;i<3;i++){
  const u=-6.085+i*2.563
  c(u,.103,9.73,1.406,.19,.23,0xe8b544)
  for(const s of [-1,1])c(u+.435*s,.115,9.725,.239,.201,.24,antracita)
 }
 c(-3.487,.011,8.584,8.23,.103,.719,borde)
 for(let i=0;i<5;i++)c(-5.076+i*.228,.047,13.858,.109,.072,1.635,antracita)
 function cerca(x,z,X,Z,h){
  const {l,pieza:b}=tramo(x,z,X,Z)
  b(l*.5,h-1.06,0,l,2.148,.174,zocalo)
  for(let j=0;j<(d.detalle?8:3);j++)b(l*.5,h+.125+j*(d.detalle?.133:.468),0,l,.057,.075,yeso)
  const n=Math.ceil(l/1.496)
  for(let j=0;j<=n;j++)b(l*j/n,h+.527,0,.061,1.072,.071,yeso)
 }
 cerca(-7.656,5.055,-7.656,15.523,.334)
 cerca(4.176,14.764,7.694,14.764,.856)
 cerca(7.694,14.764,11.617,12.348,.856)
 cerca(11.617,12.348,11.617,4.477,.856)
 prism([[4.073,8.132],[4.073,14.748],[7.706,14.748],[11.612,12.344],
  [11.612,4.511],[8.958,5.367],[5.333,8.18]],-.744,1.369,0x7a9149,'jardín de esquina')
 for(const [u,v,w] of [[.167,13.836,.869],[4.455,13.952,1.196],[7.074,14.826,1.281]]){
  c(u,-.238,v,w,1.759,1.705,gris)
  c(u,.653,v,w-.096,.033,1.528,0x56432f)
  for(let j=0;j<3;j++)d.mata(u,.68,v+(j-1)*.424,.419+.081*j,j,0x587639)
 }
 d.arbol(-2.541,17.776,10.62)
 d.arbol(8.964,15.782,6.017)
 d.orientar()
}
// Fotograma de la obra. El hueco de las plantas queda abierto de lado a lado.
function estructura(d){
 d.orientar(...obra)
 const c=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
 // El núcleo de circulación es lo único que se sigue por encima del último forjado.
 c(-.176,(forjado-.393)*.5,3.149,3.608,forjado+.393,4.861,hormigon)
 c(.192,.024,0,7.186,1.526,18.671,gris)
 c(-.152,forjado+1.751,3.166,3.501,3.686,4.642,0x8d8374)
 c(.264,forjado+3.996,2.936,1.557,1.762,1.681,gris)
 for(let i=0;i<9;i++){
  const y=.748+2.988*i,t=i%3===1?0xb2a89d:hormigon
  c(-.024,y+2.864,.037,7.401,.248,19.817,t)
  for(const x of [-3.064,3.064]){
   c(x,y+2.697,.011,.321,.307,18.478,gris)
   for(const z of [-8.212,-4.052,.038,4.262,8.531]){
    c(x,y+1.361,z,.361,2.798,.537,t)
    if(d.detalle)c(x,y+2.562,z,.447,.315,.751,0x9e9789)
   }
  }
  for(const z of [-8.212,-4.052,.038,4.262,8.531])c(0,y+2.651,z,6.171,.316,.308,gris)
  if(d.detalle){
   for(const z of [-9.824,9.927])c(.033,y+2.783,z,7.115,.064,.074,gris)
   for(const s of [-1,1])c(3.685*s,y+2.799,.036,.056,.075,19.58,0x877e71)
   // Dos tramos de escalera alrededor del núcleo visto de canto.
   for(const s of [-1,1])for(let k=0;k<9;k++)
    c(s*2.051,y+.078+k*.166+(s===1?1.494:0),3.092+s*(k-4)*.275,.746,.184,.303,gris)
   c(0,y+1.406,4.542,4.635,.18,.785,gris)
  }
 }
 // El hormigón termina en el canto de la cubierta. Las varillas solo aparecen de cerca.
 if(d.detalle){
  for(const x of [-2.896,2.865])for(const z of [-8.194,-4.135,.022,4.177,8.47])
   for(const s of [-1,1])d.viga(x+s*.12,forjado-.17,z,x+s*.136,forjado+.547,z,.022,0x725445)
  for(const s of [-1,1])for(let j=0;j<8;j++)
   c(s*1.654-.11,forjado+2.685,1.006+j*.627,.078,2.643,.072,0x624a37)
 }
 // Restos de fábrica y tapia verde que aparecen junto a la torre acabada.
 for(let i=0;i<4;i++){
  const y=.748+i*2.988
  c(3.159,y+1.296,7.321,.183,2.649,3.381,0xb57756)
  c(2.089,y+1.293,8.635,2.173,2.716,.191,0xb07658)
 }
 c(.038,.926,17.87,13.751,4.115,.216,0x96b65f)
 c(-6.791,.93,13.126,.192,4.131,9.512,0x91ad58)
 c(.039,3.027,17.87,13.906,.097,.301,0xaac276)
 for(let j=0;j<6;j++)c(-6.736+j*2.701,1.263,17.988,.102,3.465,.091,0x88a957)
 d.orientar()
}

function sitio(o,id,n,dir,h,pisosJuego,alto,ancho,cam,tomas,dibujar,fuente,alcance){
 const [X,Z,A]=o,g=(u,v)=>[X+u*cos(A)+v*sin(A),Z-u*sin(A)+v*cos(A)]
 const [u,v,i,j,elevacion]=cam,[x,z]=g(u,v),[p,r]=g(i,j)
 const perspectivas=tomas.map(([vista,nombre,m,Y,l,s,t,inclinacion,campo])=>{
  const [a,b]=g(m,l)
  return {vista,nombre,origen:[X,Z],ojo:[a,Y,b],rumbo:atan2(s-m,l-t)-A,inclinacion,campo}
 })
 return {id,n,dir:dir+' · Altos de Riomar',x,z,a:atan2(p-x,z-r),elevacion,radio:148,
  ocultar:[[X,Z]],alturaJuego:h,pisosJuego,alto,
  edificio:{x:X,z:Z,h,ancho,nombre:n,encuadre:.437},perspectivas,dibujar,fuente,alcance}
}

export const rioFrenteBosques=[
 sitio(frente,'riomar-pietra-bianca','Pietra Blanca','Carrera 55 #91-147 · Esquina de la calle 94',
  alto,12,alto+4.72,17.051,[1.169,29.144,2.021,8.424,-.286],[
   ['juegos','Silueta desde el parque',40.538,10.77,68.959,1.116,5.381,-.167,39],
   ['logias','Logias y paño de ventanas',-10.111,26.76,27.891,-.498,8.366,.056,47],
   ['escalera','Acceso en la esquina',2.377,2.218,19.695,2.212,8.931,-.058,44],
   ['plazoleta','Tres cajones sobre la carrera 55',-5.713,1.852,20.631,-2.185,9.19,-.027,57],
   ['tapas','Remate sobre la medianera',25.975,48.552,7.259,-.674,1.628,.262,48]
  ],pietra,'https://www.grupodurom.com.co/property/apartamento-barranquilla/',
  'Pietra Blanca en la resolución distrital y Pietra Bianca en el expediente de obra. Se distinguen once niveles de ventanas sobre el acceso y una logia superior de doble altura. Sin confirmar su sección interior.'),
 sitio(obra,'riomar-obra-bosques','Estructura frente al parque','Calle 94 entre las carreras 54 y 55',
  forjado,9,forjado+4.877,7.401,[.18,27.22,-.162,3.128,-.397],[
   ['doble','Superposición desde las canchas',99.88,14.642,26.346,0,2.888,-.087,31],
   ['losa','Placas vistas y núcleo de la obra',13.922,19.821,23.712,.473,3.114,.113,52]
  ],estructura,'https://www.elheraldo.co/barranquilla/2018/06/27/piden-cubierta-para-poder-entrenar-en-el-dia-511864/',
  'Placas vistas, núcleo, mampostería y tapia verde según fotos de la esquina y del parque. Altura aproximada de nueve niveles. Faltan nombre y estado actual.')
]
