// Dos edificios de cinco pisos cerca de Dinamarca y Monticello.
// Se separan los detalles observados de los paños inferidos en
// source/barranquilla/norte/rioCostados.md.
const {sin,cos,atan2,PI}=Math
const ubicar=(X,Z,A)=>(x,z)=>[X+x*cos(A)+z*sin(A),Z-x*sin(A)+z*cos(A)]
const metal=0x373837,humo=0x445055,aluminio=0xc6c4ba,blanco=0xeeeade
function toma(p,x,z,u,v,elevacion){
 const [a,b]=p(x,z),[m,n]=p(u,v)
 return {x:a,z:b,a:atan2(m-a,b-n),elevacion,radio:126}
}
function fachada(d){
 const c=(x,y,z,w,h,f,t,a=0)=>d.caja(x,y,z,w,h,f,a,t)
 // Un módulo reutilizable por formato. Los perfiles quedan dentro de la
 // misma geometría para las plantas que se repiten en la torre.
 function vano(x,y,z,w,h,n,a=0){
  d.planta('rio-costados-'+w+'-'+h+'-'+n,x,y,z,a,1,emitir=>{
   emitir(0,0,0,w+.15,h+.16,.111,0x948a7d)
   emitir(0,0,.058,w,h,.048,humo)
   emitir(0,-h*.5-.034,.064,w+.224,.09,.188,blanco)
   if(!d.detalle)return
   for(const s of [-1,1])emitir(0,s*h*.494,.092,w+.069,.047,.046,aluminio)
   for(let j=0;j<=n;j++)
    emitir(w*(j/n-.5),0,.084,j&&j<n?.034:.046,h,.061,aluminio)
   for(let j=0;j<n;j++)emitir(w*((j+.5)/n-.5),.007,.087,w/n-.061,h-.069,.019,
    j%2?0x4c5b61:0x56666b)
  })
 }
 function jardin(x,z,w,y,f){
  c(x,y-.396,z,w,.777,f,0xb1a695)
  c(x,y+.026,z,w+.073,.082,f+.054,0xc8beb1)
  c(x,y+.076,z,w-.118,.034,f-.093,0x6f5535)
  const n=Math.ceil(Math.max(w,f)/(d.detalle?.579:1.044))
  for(let j=0;j<n;j++){
   const u=x+(w>f?w*((j+.5)/n-.5):.103*sin(2*j)),v=z+(w>f?.142*sin(j*4.816):f*((j+.5)/n-.5))
   d.mata(u,.089+y,v,.527+.144*(j%3),j*.764,j%2?0x689039:0x496e30)
   if(d.detalle)d.mata(u-.111,.089+y,v+.112,.252+.09*(j%3),1.934*j,0x7e9c42)
  }
 }
 function andador(x,z,w,l,y,t){
  c(x,y-.385,z,w,.741,l,0x786f65)
  if(!d.detalle)return
  const n=Math.ceil(w/.64),m=Math.ceil(l/.569)
  for(let i=0;i<n;i++)for(let j=0;j<m;j++)
   c(x+w*((i+.5)/n-.5),y-.011,z+l*((j+.5)/m-.5),w/n-.013,.032,l/m-.013,t[(i*j+i+3*j)%t.length])
 }
 return {c,vano,jardin,andador}
}

// El frente de Carmen Adriana termina en un entrante de unos 4 × 2,4 m.
// En ese vano se encaja el único detalle fotografiado de la portería.
const Xc=-2346.5,Zc=-1734.2,Ac=2.795,pc=ubicar(Xc,Zc,Ac)
function carmen(d){
 d.orientar(Xc,Zc,Ac)
 const {c,vano,jardin,andador}=fachada(d)
 const crema=0xdecfb5,tabaco=0xb1916f,marco=0x413d35,pilastra=0xbb9f82
 c(.042,6.983,-1.616,15.104,16.241,18.48,crema)
 c(-2.041,6.971,9.245,11.023,16.248,3.242,crema)
 c(3.872,1.04,8.033,.584,3.768,.859,pilastra)
 c(6.663,1.04,8.023,2.044,3.768,.868,pilastra)
 c(5.568,8.968,8.026,4.116,12.297,.892,crema)
 c(5.544,2.743,8.018,4.087,.375,.934,pilastra)
 // Hoja doble de perfiles anchos. Se ve la claridad del pasillo entre
 // travesaños. La segunda reja se sitúa a la derecha sobre el antepecho.
 c(4.881,1.031,7.708,1.527,2.423,.079,0xc8beb2)
 c(4.879,.952,7.769,1.379,2.207,.049,0xabb3aa)
 c(4.894,.692,7.817,1.351,1.14,.026,0x747e7e)
 for(let j=0;j<4;j++)c(4.866,.236+j*.139,7.922-j*.055,1.288,.084,.166,0xbcb4a6)
 c(4.884,2.374,7.921,1.546,.142,.619,blanco)
 for(const x of [4.153,4.885,5.597])c(x,1.029,8.47,.077,2.532,.079,metal)
 for(let j=0;j<9;j++){
  c(4.871,-.149+j*.293,8.454,1.516,.119,.083,marco)
  if(d.detalle)c(4.871,-.183+j*.293,8.498,1.506,.014,.021,0x827560)
 }
 c(4.879,2.286,8.449,1.613,.151,.125,marco)
 c(4.791,.803,8.557,.083,.205,.112,0x9a845e)
 c(6.841,1.435,8.495,1.105,1.027,.138,0x716854)
 c(6.843,1.433,8.572,1.002,.958,.081,0xd0c9ac)
 d.perfiles(6.843,1.435,8.661,1.043,.997,.041,5,false,metal)
 d.perfiles(6.843,1.435,8.668,1.043,.997,.04,3,true,metal)
 for(const s of [-1,1]){
  c(6.842+s*.542,1.432,8.638,.058,1.065,.073,marco)
  c(6.842,1.432+s*.526,8.638,1.123,.056,.074,marco)
 }
 if(d.detalle)for(let j=0;j<3;j++){
  const x=6.484+j*.354
  for(const s of [-1,1])for(const t of [-1,1])
   d.viga(x+s*.109,1.426,8.691,x,1.426+t*.209,8.691,.015,metal)
 }
 c(4.877,-.235,8.834,1.635,.538,1.139,0x625548)
 d.cieloRaso(5.577,2.424,8.945,3.991,.102,1.288,0xdbc9ad)
 c(5.578,2.522,8.986,4.259,.142,1.341,tabaco)
 // Los otros vanos y los laterales no aparecen en la toma nocturna.
 for(let k=0;k<5;k++){
  const y=1.501+k*3.12
  for(const x of [-5.953,-2.177,1.674])vano(x,y,10.911,2.46,1.379,3)
  if(k)vano(5.395,y,8.491,2.047,1.419,2)
  for(const z of [-7.514,-3.284,2.394,5.782]){
   vano(-7.551,y,z,1.649,1.237,2,-PI/2)
   vano(7.661,y,z,1.649,1.237,2,PI/2)
  }
  for(const x of [-5.115,-1.795,1.813,5.422])vano(x,y,-10.904,1.649,1.237,2,PI)
  c(-2.041,y+1.189,10.913,11.098,.063,.119,0xc8b697)
 }
 for(const x of [-7.434,-4.161,-.315,3.311])
  c(x,7.5,10.955,.207,15.101,.219,0xc1a98a)
 for(const x of [-7.135,-6.011,-4.881,-3.282,-2.159,-1.027,.541,1.695,2.834])
  d.perfiles(x,1.501,11.044,1.081,1.367,.035,5,false,marco)
 c(.022,15.176,-1.631,15.497,.17,18.794,blanco)
 c(-2.014,15.176,9.337,11.367,.17,3.664,blanco)
 c(5.619,15.176,8.198,4.213,.17,1.211,blanco)
 for(const [x,z,w] of [[-2.003,10.833,11.168],[5.612,8.485,4.169],[.02,-10.852,15.132]])
  c(x,15.416,z,w,.368,.138,crema)
 for(const [x,z,l] of [[-7.537,0,21.802],[7.591,-1.205,19.503],[3.502,9.666,2.391]])
  c(x,15.415,z,.137,.368,l,crema)
 // El plano de la vía queda 1,2 m por debajo de la base del lote.
 const piedra=[0x907961,0x7f6c59,0x947964,0x886e57]
 andador(4.869,10.482,1.963,2.733,.01,piedra)
 for(let k=0;k<5;k++)
  c(4.869,-.436-k*.151,12.093+k*.368,2.121,.596,.369,k%2?0x827261:0x8c7964)
 andador(4.869,17.093,2.161,6.794,-.747,piedra)
 for(let k=0;k<2;k++)c(4.869,-1.09-k*.116,20.689+k*.331,2.194,.365,.351,tabaco)
 for(const x of [3.869,5.857]){
  d.viga(x,.857,11.901,x,.115,13.677,.031,metal)
  for(const [y,z] of [[.416,11.904],[-.316,13.68]])c(x,y,z,.044,.929,.049,metal)
 }
 jardin(-2.028,11.72,10.918,-.049,1.097)
 jardin(1.874,18.842,3.293,-.555,1.194)
 jardin(6.889,15.301,1.467,-.409,6.119)
 d.orientar()
 d.arbol(...pc(-5.342,17.715),6.36,'copa')
}

// Orsomarso. La cara larga del lado positivo de X se ve en segundo
// plano detrás del acceso de Dinamarca. Este costado mira a la calle 94.
const Xo=-2172.8,Zo=-1743.9,Ao=2.476,po=ubicar(Xo,Zo,Ao)
function orsomarso(d){
 d.orientar(Xo,Zo,Ao)
 const {c,vano,jardin,andador}=fachada(d)
 const arena=0xe4d4b8,ocre=0xb77750,losa=0xd4bfad,vidrio=0x534d4c
 // Retranqueo en el costado de la pila de balcones.
 c(-.741,6.949,.057,11.693,16.167,25.371,arena)
 c(5.805,6.949,3.106,1.437,16.163,19.22,arena)
 c(5.812,6.949,-11.745,1.423,16.166,1.754,arena)
 c(5.803,.973,-8.695,1.439,4.067,4.41,arena)
 // Las losas enfatizan el giro del balcón. Los barrotes y los dos
 // tubos horizontales quedan por delante del ventanal lateral.
 function balcon(y){
  c(5.202,y+1.243,-8.662,.145,2.289,4.144,ocre)
  c(5.302,y+1.146,-8.741,.087,2.132,2.589,vidrio)
  for(const u of [-10.007,-9.176,-8.313,-7.455])c(5.377,y+1.14,u,.061,2.178,.067,metal)
  c(5.986,y,-8.684,1.846,.313,4.346,losa)
  c(6.928,y-.019,-8.684,.096,.322,4.326,blanco)
  for(const z of [-10.8,-6.571])c(6.05,y-.015,z,1.79,.33,.097,blanco)
  if(d.detalle){
   for(let j=0;j<8;j++){
    c(6.98,y-.044,-10.568+j*.516,.019,.089,.072,0xbead9b)
    c(6.98,y+.027,-10.456+j*.516,.019,.062,.127,0xcabbaa)
   }
   for(let j=0;j<=25;j++)c(6.882,y+.617,-10.71+j*.163,.032,.941,.027,metal)
  }
  for(const h of [.268,1.079]){
   c(6.883,y+h,-8.676,.059,.043,4.159,metal)
   for(const s of [-1,1])c(6.127,y+h,-8.676+s*2.038,1.549,.044,.058,metal)
  }
  for(const z of [-10.709,-8.684,-6.634]){
   c(6.876,y+.621,z,.057,.954,.054,metal)
   if(z===-8.684)continue
   for(let i=0;i<6;i++)c(5.601+i*.213,y+.625,z,.028,.948,.028,metal)
  }
 }
 for(let k=0;k<5;k++){
  const y=k*3.12
  if(k)balcon(y-.102)
  // Huecos del costado. Los que siguen hacia la carrera y la cara
  // opuesta se distribuyen por estimación.
  vano(6.563,y+1.589,-1.931,1.568,1.354,2,PI/2)
  vano(6.564,y+1.917,1.529,.898,.791,2,PI/2)
  vano(6.564,y+1.588,5.637,1.568,1.354,2,PI/2)
  vano(6.564,y+1.588,10.064,1.568,1.354,2,PI/2)
  for(let j=0;j<5;j++)vano(-6.626,y+1.577,-9.416+4.832*j,1.734,1.286,2,-PI/2)
  for(const x of [-4.383,-.438,3.834])vano(x,y+1.55,-12.659,2.044,1.268,2,PI)
  for(const x of [-4.285,4.234])vano(x,y+1.493,12.773,2.695,1.528,3)
  if(k)vano(-.041,y+1.921,12.777,1.278,1.096,2)
  c(.003,y+2.955,12.749,13.195,.107,.124,losa)
 }
 // En la entrada de la 59 se conservan las proporciones del plano.
 // No se dispone de una vista frontal que confirme placas o logotipos.
 c(.017,1.361,12.844,2.637,2.584,.185,metal)
 for(const s of [-1,1]){
  c(.016+s*.619,1.353,12.951,1.137,2.408,.075,0x5b696c)
  c(.014+s*.123,1.286,13.029,.048,.537,.079,aluminio)
  c(.025+s*1.588,1.436,12.983,.458,2.91,.614,losa)
 }
 d.cieloRaso(.04,2.787,13.454,3.828,.084,1.581,blanco)
 c(.042,2.907,13.462,3.898,.182,1.713,losa)
 for(const x of [-4.267,4.241]){
  d.perfiles(x,1.496,12.899,2.668,1.479,.043,22,false,metal)
  for(const y of [.748,2.214])c(x,y,12.913,2.702,.049,.056,metal)
 }
 // Los cinco niveles suman 15,60 m incluido el pretil.
 c(.011,15.114,.066,13.556,.206,25.719,blanco)
 c(5.981,15.131,-8.689,1.969,.212,4.433,blanco)
 for(const s of [-1,1]){
  c(.02,15.396,.066+12.658*s,13.238,.408,.154,arena)
  c(6.553*s,15.396,.066,.15,.408,25.241,arena)
 }
 const t=[0xa49b88,0xb2a58f,0xb4a18d]
 andador(.019,14.221,2.659,2.526,.136,t)
 for(let i=0;i<3;i++)c(.02,-.282-i*.144,15.658+i*.376,2.749,.567,.379,losa)
 andador(.034,19.895,2.529,6.588,-.281,t)
 c(.029,-.627,23.408,2.54,.443,.441,0x998e79)
 for(const s of [-1,1]){
  jardin(4.088*s,13.695,4.117,.248,1.192)
  jardin(2.056*s,19.321,.782,.041,4.384)
  for(const z of [16.24,18.329,20.376]){
   d.mata(2.067*s,.112,z,.68,z*2.8,0x467136)
   d.mata(2.263*s,.112,z,.536,z,0x628739)
  }
 }
 d.orientar()
 d.arbol(...po(-4.967,19.737),5.978,'palma')
}
export const rioCostados=[
 {id:'riomar-carmen-adriana',n:'Edificio Carmen Adriana',dir:'Carrera 58 #94-79 · Altos de Riomar',
  ...toma(pc,2.663,25.554,1.288,9.257,-.291),pisosJuego:5,alturaJuego:15.6,
  ocultar:[[Xc,Zc]],dibujar:carmen,edificio:{x:Xc,z:Zc,h:15.6,ancho:15.43,encuadre:.582,nombre:'Edificio Carmen Adriana'},
  alcance:'Reja de entrada y ventana nocturna. Se conservan los cinco niveles del mapa. Posición del acceso y otras caras estimadas.',
  fuente:'https://www.waze.com/es-419/live-map/directions?from=place.w.186908782.1868956750.15743040'},
 {id:'riomar-orsomarso',n:'Edificio Orsomarso',dir:'Carrera 59 #91-161 · Altos de Riomar',
  ...toma(po,15.83,26.532,2.18,9.804,-.22),pisosJuego:5,alturaJuego:15.6,
  ocultar:[[Xo,Zo]],dibujar:orsomarso,edificio:{x:Xo,z:Zo,h:15.6,ancho:13.3,encuadre:.576,nombre:'Edificio Orsomarso'},
  alcance:'Costado probable al fondo de la vista de Dinamarca. Cinco pisos documentados. Entrada y frente de la carrera 59 estimados.',
  fuente:'https://pisoreal.com/venta/colombia/barranquilla/e2e4d0e4-b549-4159-96d5-6c6daf06e453'}
]
