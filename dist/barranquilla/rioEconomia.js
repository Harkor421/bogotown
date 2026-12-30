// Calle 82 × carrera 57. Las dos fachadas y la franja alta del vecino
// se leen en una fotografía de abril de 2026. Alcance en rioEconomia.md.
// Contornos © colaboradores de OpenStreetMap, ODbL.
const {sin,cos,atan2,PI}=Math
const ladrillo=0xbb7152,arcilla=0xa55c47,claro=0xe6d8c5,blanco=0xecebe5,
 sombra=0x262c31,marco=0x413d3a,aluminio=0x968f86,azul=0x133e8d
const prensa='https://api.ctvbarranquilla.com/uploads/dda7d3ff-1291-4889-a893-f9c800c5fb32.jpeg'
const A=1.20264094,esquina=[-1287.2,-980.7,A],galeria=[-1302.8,-986.7,A-PI/2],
 casa=[-1292.9,-1003.1,1.21491278],bajo=[-1283.2,-1013.1,1.19036909],
 ele=[-1285.7,-1029,1.17809725]
const punto=([x,z,a],u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]

function taller(d,o){
 d.orientar(...o)
 const b=(u,y,v,w,h,f,c)=>d.caja(u,y,v,w,h,f,0,c)
 function bloque(u,v,w,f,h,c){
  b(u,h*.5-.436,v,w,h+.872,f,c)
  b(u,h-.082,v,w+.036,.16,f+.039,marco)
  b(u,h-.036,v,w-.108,.072,f-.107,0xb7aa9c)
 }
 // Las hiladas quedan detrás de los marcos y de los vidrios.
 function hiladas(u,v,w,y,n){
  if(!d.detalle)return
  for(let j=0;j<n;j++)d.perfiles(u,y+.774*j,v,w,.677,.014,8,true,0xb77d65)
 }
 function ventana(u,y,v,w,h,n=3,tono=0x51626b,cortina=false){
  b(u,y,v+.021,w,h,.115,sombra)
  b(u,y,v+.085,w-.119,h-.13,.033,tono)
  if(!d.detalle)return
  if(cortina){
   b(u-w*.218,y,v+.109,w*.461,h-.154,.026,0xb6b3a9)
   d.perfiles(u-w*.207,y,v+.128,w*.419,h-.191,.021,5,false,0x99998e)
  }
  d.cristalClaro(u,y,v+.151,w-.096,h-.118,.024,0x7c888e)
  d.perfiles(u,y,v+.179,w-.092,h-.071,.04,n,false,marco)
  b(u,y-h*.5,v+.081,w+.122,.074,.318,claro)
  b(u,y+h*.497,v+.065,w+.087,.054,.224,marco)
 }
 return {b,bloque,hiladas,ventana}
}

function rotulo(g,id){
 const nombre=id==='economia-82'
 g.fillStyle=nombre?'#fff9f3':'#153681'
 g.fillRect(0,0,1024,128)
 g.fillStyle=nombre?'#be2423':'#ffdb52'
 g.textAlign='center'
 g.textBaseline='middle'
 g.font=nombre?'italic 900 107px Arial, sans-serif':'bold 90px Arial, sans-serif'
 g.fillText(nombre?'La Economía':'Droguería',512,67,931)
}
function farmacia(d){
 const {b,bloque,ventana,hiladas}=taller(d,esquina)
 bloque(.041,0,18.818,10.826,9.36,ladrillo)
 const f=5.413
 // Sobre la 82 los dos pisos repiten un hueco corto alto entre
 // dos ventanas. El extremo oriental lleva una banda de paños largos.
 hiladas(.042,f+.005,18.784,3.488,8)
 for(const y of [5.141,7.934]){
  ventana(-7.284,y,f,2.481,1.588,5,0x534e49)
  ventana(-5.103,y+.407,f,1.314,.568,2,0x373738)
  ventana(-2.325,y,f,2.131,1.566,3,0x554e49,y>7)
  for(let i=0;i<3;i++)
   ventana(1.221+i*2.99,y,f,2.942,1.628,3,0x857e75,y<7||i!==2)
 }
 // Letra roja sobre blanco, recuadros azules con la leyenda amarilla.
 function franja(v,u,w,nombre){
  b(u,2.767,v+.127,w,.695,.309,nombre?blanco:azul)
  if(d.detalle)d.panel(u,2.767,v+.297,0,w-.024,.683,nombre?'economia-82':'drogueria-82',rotulo)
 }
 function vitrina(v,u,w){
  b(u,.893,v+.018,w,2.988,.128,sombra)
  if(!d.detalle)return
  for(let i=0;i<3;i++){
   const y=.521+i*.422
   b(u,y,v+.102,w-.128,.066,.119,aluminio)
   for(let j=0;j<7;j++){
    const c=[0xb9ad8a,0x6a919a,0xceb69c,0xc4cbc1,0xa76d52][(i*3+j)%5]
    b(u+w*(j-3)/7.8,y+.144,v+.127,w*.098,.22+.035*(j%3),.056,c)
   }
  }
  d.cristalClaro(u,1.237,v+.183,w-.092,2.242,.04,0x465465)
  d.perfiles(u,1.17,v+.223,w-.047,2.48,.065,5,false,marco)
  d.perfiles(u,1.152,v+.237,w-.053,2.217,.041,8,true,aluminio)
  d.perfiles(u,1.157,v+.254,w-.057,2.283,.039,22,false,marco)
 }
 franja(f,-7.42,4.406,false)
 franja(f,-1.914,6.606,true)
 franja(f,2.769,2.76,false)
 for(const [u,w] of [[-7.19,3.383],[-3.276,3.703],[.73,3.921],[3.524,.839]])
  vitrina(f,u,w)
 for(const u of [-9.16,-5.258,-1.296,2.838,4.236])
  b(u,.97,f+.148,.31,2.894,.396,arcilla)
 // El extremo de numeración mayor se ve claro. No se lee otro nombre.
 b(6.908,1.273,f+.04,4.984,3.684,.144,blanco)
 ventana(6.971,1.181,f+.123,3.681,2.632,5,0x646660)
 if(d.detalle)d.verja(6.981,1.103,f+.394,3.823,2.747,.05,0x716d69)
 // La 57 mira a -X. Misma cota que la fachada principal.
 d.orientar(esquina[0],esquina[1],A-PI/2)
 const l=9.368
 b(0,6.141,l-.004,10.808,6.073,.039,arcilla)
 hiladas(0,l+.022,10.809,3.49,8)
 for(const y of [5.187,7.941])ventana(-2.027,y,l+.019,2.757,1.563,5,0x444c52,true)
 franja(l,2.327,5.171,true)
 franja(l,-1.901,3.285,false)
 b(5.269,2.767,l+.123,.714,.694,.309,azul)
 vitrina(l,1.914,4.692)
 vitrina(l,-2.53,3.419)
 b(4.763,.938,l+.186,.706,2.935,.357,arcilla)
 b(-.66,.938,l+.184,.388,2.935,.354,arcilla)
 // Retorno hacia el retiro del vecino, fuera de la toma.
 d.orientar(esquina[0],esquina[1],A+PI/2)
 for(const u of [-2.769,1.758])for(const y of [5.143,7.938])
  ventana(u,y,9.45,2.175,1.479,3)
 d.orientar()
}

function tresVentanas(d){
 const {b,bloque,ventana,hiladas}=taller(d,galeria)
 // Los tres huecos altos son identificables. Continúa la planta hacia
 // la torre sin dar por conocida la distribución detrás del árbol.
 bloque(.011,.042,22.394,18.762,8.27,arcilla)
 const f=9.423
 hiladas(.01,f+.005,22.391,.564,10)
 for(const [u,w] of [[1.344,2.979],[5.407,2.726],[8.983,3.048]])
  ventana(u,6.642,f,w,1.446,3,0x4a4645)
 for(const u of [-8.247,-4.111]){
  ventana(u,6.657,f,2.459,1.428)
  ventana(u,4.095,f,2.459,1.442)
 }
 for(const u of [.823,5.116,9.02])ventana(u,4.095,f,2.656,1.438)
 for(const u of [-7.761,-1.624,8.774])ventana(u,1.457,f,3.291,1.576)
 ventana(4.164,1.167,f,2.554,2.573,3,0x35424b)
 b(4.169,2.741,f+.361,3.49,.187,.918,claro)
 if(d.detalle){
  b(4.017,1.175,f+.267,.053,.68,.094,claro)
  b(4.344,1.175,f+.267,.053,.68,.094,claro)
 }
 d.orientar()
}

function plantas(d,i){
 const o=[casa,bajo,ele][i],{b,bloque,ventana}=taller(d,o)
 if(i===0){
  bloque(0,.033,13.859,22.333,6,0xe1d2ba)
  for(const u of [-4.413,.311,4.717])ventana(u,4.328,11.2,2.923,1.449,3,0x6c736f)
  ventana(1.085,1.168,11.2,1.744,2.633,2,0x765b4c)
  ventana(4.677,1.419,11.2,3.259,1.487)
  b(-3.323,1.033,11.272,5.706,2.823,.166,marco)
  if(d.detalle)d.perfiles(-3.323,1.124,11.403,5.725,2.498,.088,8,true,aluminio)
  b(-1.564,2.846,11.45,10.22,.224,.831,blanco)
 }else if(i===1){
  bloque(-.024,-.043,9.488,9.692,3.33,0xd6cbb8)
  ventana(-2.074,1.156,4.803,3.862,2.644,5,0x656866)
  ventana(2.031,1.317,4.803,2.797,1.618)
  b(-.012,2.855,4.989,9.319,.157,.599,claro)
 }else{
  // El quiebre de la L deja un patio de unos 7,5 por 15 metros.
  bloque(.003,7.574,16.746,11.094,12.48,0xe2d9c6)
  bloque(3.779,-5.544,9.276,15.142,12.48,0xd8cebb)
  const f=13.121
  for(let k=0;k<4;k++){
   const y=1.494+3.08*k
   for(const u of [-6.194,-2.62,2.432,6.071])
    ventana(u,y,f,2.861,k?1.693:2.027,3,k%2?0x646c70:0x596569)
   b(0,y+1.384,f+.063,16.828,.162,.257,blanco)
   if(k)ventana(-.087,y,f,1.179,1.323,2)
   // La esquina entrante deja abiertas las vistas laterales hacia el patio.
   for(const v of [-10.114,-4.193]){
    b(-.906,y,v,.159,1.477,2.882,marco)
    d.cristalClaro(-1.013,y,v,.08,1.356,2.746,0x738182)
    if(d.detalle)b(-1.079,y,v,.05,1.402,.066,aluminio)
   }
   for(const v of [-10.61,-5.603,-.611,5.669,10.493]){
    const u=v<1?8.428:8.382
    b(u,y,v,.132,1.643,2.781,sombra)
    d.cristalClaro(u+.083,y,v,.082,1.517,2.614,0x69777a)
    if(d.detalle)b(u+.15,y,v,.043,1.508,.057,aluminio)
   }
  }
  ventana(-.11,1.22,f,1.895,2.628)
  b(-.084,2.726,f+.535,3.247,.186,1.227,claro)
 }
 d.orientar()
}

function vista(o,vista,nombre,u,v,altura,inclinacion,campo,giro=0){
 const [x,z]=punto(o,u,v)
 return {vista,nombre,origen:[o[0],o[1]],ojo:[x,altura,z],rumbo:giro-o[2],inclinacion,campo}
}
function destino(id,n,dir,o,h,pisos,ancho,dibujar,u,v,elevacion,perspectivas,fuente,alcance){
 const [x,z]=punto(o,u,v)
 return {id:'riomar-'+id,n,dir,x,z,a:-o[2],elevacion,radio:128,alturaJuego:h,pisosJuego:pisos,
  ocultar:[o.slice(0,2)],dibujar,perspectivas,fuente,alcance,
  edificio:{x:o[0],z:o[1],h,ancho,nombre:n,encuadre:.56}}
}
const estimado='Planta y numeración próximas. Vanos, accesos, alturas de cada nivel y acabados estimados.'
const osm='https://www.openstreetmap.org/way/'
export const rioEconomia=[
 destino('economia-66','Droguería La Economía 66','Calle 82 #57-07 · esquina de la carrera 57',
  esquina,9.36,3,18.9,farmacia,-1.914,10.68,-.239,[
   vista(esquina,'cruce','Esquina desde la calle 82',-33.42,22.177,2.55,-.107,45,.935126),
   vista(esquina,'costado','Rótulo hacia la carrera 57',-12.984,2.327,1.82,-.221,63,PI/2),
   vista(esquina,'ventanas','Dos hileras sobre la droguería',-.043,11.278,6.096,-.102,64)
  ],prensa,'Foto de abril de 2026. Dos fachadas de ladrillo con avisos en ángulo. Se estiman el interior de las vitrinas, el remate y la división de locales.'),
 destino('galeria-57','Tres ventanas de ladrillo','Carrera 57 · cerca de 82-34',galeria,
  8.27,3,22.39,tresVentanas,4.166,12.746,-.091,[
   vista(galeria,'galeria','Ventanas del último nivel',4.82,13.303,6.621,-.047,62)
  ],prensa,'Sobre la 57 se ven tres ventanas altas junto a la droguería. Altura inferida por perspectiva. Puerta y plantas bajas ocultas en la foto.'),
 destino('casa-82-41','Casa retirada sobre la 82','Calle 82 · cerca de 57-41',casa,6,2,13.86,
  d=>plantas(d,0),.979,21.86,-.098,[
   vista(casa,'retiro','Antejardín y cubierta',0,22.076,12.519,.558,64)
  ],osm+697240954,estimado),
 destino('bajo-82','Cuerpo bajo de la 82','Calle 82 · entre 57-41 y 57-61',bajo,3.33,1,9.49,
  d=>plantas(d,1),0,14.48,-.061,[
   vista(bajo,'bajo','Cuerpo bajo entre los retiros',0,15.517,7.746,.423,58)
  ],osm+697240953,estimado+' No se ha identificado su uso individual.'),
 destino('ele-82','Edificio en L de la 82','Calle 82 · cerca de 57-61',ele,12.48,4,16.75,
  d=>plantas(d,2),0,21.28,-.358,[
   vista(ele,'quiebre','Patio y cuatro plantas',-.558,20.102,29.556,.794,58)
  ],osm+697240952,estimado+' Cuatro niveles según la capa de pisos bajos.')
]
