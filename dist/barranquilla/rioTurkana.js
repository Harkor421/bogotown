// Edificio Turkana. Portería de la carrera 59. Véase norte/rioTurkana.md.
const X=-1951,Z=-1597.1,A=-.72,cos=Math.cos(A),sin=Math.sin(A)
const mundo=(u,v)=>[X+u*cos+v*sin,Z-u*sin+v*cos]
const ladrillo=0xb57254,canto=0xf0e8d8,arena=0xc6ac87,hueso=0xe0c8a6
const aluminio=0xb6b4aa,vidrio=0x263848,bronce=0x3b2a20,piedra=0xcdad82
// La franja acristalada se retranquea entre dos costillas de ladrillo.
// Desde Forest 59 se ven barandales solo en los extremos de la fachada.
const base=4.47,paso=3.092,alto=55.752
// Las plantas inferiores se diferencian por el vano adicional junto a
// las logias. Alineación de este costado según la terraza de Arbebla.
function costado91(c,cerca,bajo,cerrado){
 const arcilla=0xc08a62,perfil=0xc6b69e
 for(const [x,z,l] of [[-8.307,-6.036,10.113],[-8.784,4.731,11.392]]){
  c(x,paso*.5,z,.101,paso,l,arcilla)
 }
 function hueco(z,w,h,n,t,y=1.673){
  const x=z<0?-8.395:-8.873
  c(x,y,z,.131,h,w,t)
  if(!cerca)return
  for(let j=1;j<n;j++)c(x-.081,y,z+w*(j/n-.5),.054,h,.046,perfil)
  c(x-.074,y-h*.5-.042,z,.185,.085,w+.121,arena)
  c(x-.09,y+h*.18,z,.052,.044,w,aluminio)
 }
 hueco(-9.41,2.286,1.523,3,0x4b5356)
 hueco(-5.916,1.274,1.579,2,0x6c7779)
 hueco(-2.374,2.164,1.873,3,0x3f5157)
 hueco(2.214,1.337,1.849,2,0x35444c)
 hueco(4.554,1.082,1.917,2,0x413935)
 hueco(5.429,.458,.526,1,0x3c382f,2.417)
 if(bajo)hueco(6.881,2.019,1.676,3,0x4e6373)
 if(cerrado)hueco(9.787,1.168,1.677,2,0x56676c)
 else{
  // El lateral del balcón queda abierto sobre un peto de arcilla.
  c(-8.918,1.572,9.581,.134,1.679,1.725,0x43352f)
  c(-8.981,.511,10.564,.178,.836,3.133,arcilla)
  c(-8.975,.953,10.574,.199,.082,3.164,arena)
  c(-8.988,1.245,10.541,.111,.058,3.175,aluminio)
  if(cerca){
   c(-8.999,1.124,10.569,.062,.28,3.139,0x52696d)
   c(-8.948,2.587,9.585,.202,.118,1.818,hueso)
  }
 }
}
function piso(c,cerca,cerrado,bajo){
 const marco=0xaba8a0,oscuro=0x483730,formato=0x6a858b
 const mitad=paso*.5
 // Frentes enrasados y dos laterales escalonados. Los vanos no se repiten
 // en espejo. El ventanal a mano izquierda es más estrecho.
 c(.14,mitad,7.96,17.84,paso,5.02,ladrillo)
 c(-.762,mitad,11.095,9.97,paso,1.35,ladrillo)
 c(4.834,mitad,11.223,1.352,paso,1.606,ladrillo)
 c(-2.214,mitad,12.057,.691,paso,.821,0xb76748)
 c(.674,mitad,12.064,1.12,paso,.844,0xab6143)
 c(-.884,mitad,11.812,2.034,paso,.268,oscuro)
 c(-.884,mitad,11.962,1.706,paso,.085,formato)
 if(cerca){
  for(const u of [-1.724,-.88,-.046])c(u,mitad,12.033,.046,paso,.054,bronce)
  for(const h of [.23,1.682])c(-.884,h,12.037,1.722,.047,.047,bronce)
  c(-.884,.394,12.02,1.642,.265,.026,0x81938d)
 }
 function ventanal(x,z,w,partes){
  c(x,2.084,z,w+.194,1.776,.149,oscuro)
  c(x,2.077,z+.081,w,1.62,.07,0x536d70)
  if(cerca){
   for(let i=0;i<=partes;i++)c(x+w*(i/partes-.5),2.083,z+.132,.043,1.625,.047,marco)
   for(const y of [1.294,1.697,2.869])c(x,y,z+.137,w,.038,.042,marco)
   c(x,1.187,z+.047,w+.218,.078,.244,hueso)
  }
 }
 ventanal(3.189,12.042,3.097,4)
 ventanal(-4.181,11.814,2.291,3)
 c(2.672,mitad,11.707,2.994,paso,.632,ladrillo)
 // Logias abiertas y el cierre de las tres últimas plantas en el ala lejana.
 for(const s of [-1,1]){
  const iz=s<0,x=iz?-7.178:7.283,w=iz?3.098:3.727
  const a=x+s*(w*.5-.12)
  if(iz&&cerrado){
   c(x,mitad,11.212,w,paso,1.563,ladrillo)
   ventanal(x-.302,12.019,2.131,2)
  }else{
   c(x,.093,11.314,w,.209,1.844,ladrillo)
   c(x,.477,12.064,w,.734,.335,ladrillo)
   c(x,.866,12.072,w+.053,.067,.391,0xd59a73)
   c(x,1.215,12.121,w,.056,.071,aluminio)
   c(x,.986,12.11,w-.091,.224,.032,0x455867)
   c(x-s*.226,1.423,10.534,w-.757,2.519,.141,0x344450)
   c(a,mitad,11.002,.24,paso,1.342,ladrillo)
   if(cerca){
    for(const k of [-.492,0,.492])c(x+w*k,1.027,12.149,.042,.371,.039,aluminio)
    c(x-s*.204,1.391,10.618,.063,2.474,.039,bronce)
    c(x,.214,11.225,w-.052,.033,1.299,0x96765d)
    c(x,3.051,11.157,w,.078,1.695,0xc1a489)
   }
  }
  // La cara izquierda se distingue al mirar desde Arbebla.
  const ancho=s>0?9.061:8.78
  c(s*(ancho-1.05),mitad,3.165,2.106,paso,8.16,ladrillo)
  c(s*7.755,mitad,-5.777,1.077,paso,10.663,ladrillo)
  if(iz)costado91(c,cerca,bajo,cerrado)
  else for(const [z,w] of [[9.632,1.623],[5.922,1.992],[2.985,1.656],[.948,.968],[-2.62,1.865],[-6.226,2.472],[-9.232,1.44]]){
   const l=z<0?8.3:ancho
   c(s*(l+.024),1.569,z,.108,1.546,w,0x4a5860)
   if(cerca){
    c(s*(l+.058),.762,z,.178,.085,w+.13,arena)
    c(s*(l+.102),1.575,z,.044,1.557,.048,aluminio)
    c(s*(l+.099),1.157,z,.051,.047,w,aluminio)
   }
  }
  for(const x of [1.657,5.169])c(s*x,1.583,-11.174,2.268,1.474,.081,vidrio)
 }
}

function acceso(d,c){
 // Según las fotos tomadas a pie de calle, un vidrio oscuro da la vuelta
 // al vano de la puerta y la marquesina tiene dos líneas de focos cálidos.
 c(-.124,2.032,9.169,17.937,7.685,3.05,arena)
 c(.011,3.942,10.729,17.637,3.824,.104,vidrio)
 d.bajoMarquesina(1.813,2.395,10.946,6.12,3.458,.449,bronce)
 d.bajoMarquesina(1.813,2.486,11.197,3.283,3.043,.073,0x262321)
 c(-5.258,2.975,10.881,6.154,5.62,.129,0x1d303b)
 for(const x of [-8.303,-6.277,-4.237,-2.171])
  c(x,3.639,10.966,.061,4.422,.081,aluminio)
 for(const y of [2.984,4.302,5.78])c(-5.26,y,10.97,6.176,.069,.086,aluminio)
 for(const x of [-1.752,5.171,8.296]){
  d.bajoMarquesina(x,2.248,11.018,1.084,4.374,1.362,piedra)
  if(d.detalle)for(let i=0;i<9;i++){
   c(x,.563+i*.412,11.703,1.064,.019,.024,0x8d7049)
  }
 }
 d.bajoMarquesina(6.743,2.385,10.848,2.014,3.413,.213,0x1a2c37)
 c(1.812,2.489,11.286,.042,3.114,.057,aluminio)
 for(const s of [-1,1]){
  d.bajoMarquesina(1.812+s*.216,2.287,11.373,.04,1.117,.067,aluminio)
  if(d.detalle)for(const y of [1.837,2.677])c(1.812+s*.216,y,11.299,.041,.069,.174,aluminio)
 }
 c(2.193,4.502,12.593,10.531,.496,5.507,hueso)
 c(2.193,4.262,12.643,10.679,.088,5.551,canto)
 d.cieloRaso(2.193,4.188,13.228,10.434,.104,4.233,0xdac8a9)
 c(2.193,4.766,12.61,10.639,.063,5.525,0x887867)
 c(1.813,.104,13.377,5.332,1.807,4.348,0xb5a087)
 c(1.813,1.002,13.371,5.389,.092,4.531,0xe5d6bf)
 d.adoquin(1.812,17.354,5.36,4.139,0xd6c8ad)
 // Piezas de piedra, un macizo de veraneras y la placa baja entre las hojas.
 for(const s of [-1,1]){
  const u=s<0?-5.084:6.718,w=s<0?7.667:4.107
  c(u,.332,13.85,w,1.463,5.268,0xad9069)
  c(u,1.067,13.83,w-.19,.14,5.054,0x729043)
  c(u,1.218,12.2,w-.495,.394,1.63,0x385329)
  for(let k=0;k<8;k++){
   const dx=(k-3.5)*w*.113
   d.mata(u+dx,1.391,12.512+.309*Math.cos(k),1.171+.286*Math.sin(k*2.486),k,0x436837)
   if(d.detalle)for(let i=0;i<3;i++)
    d.esfera(u+dx+i*.139,1.918+.187*Math.cos(k+i),12.94+.284*Math.sin(3.8*k+i),.142,.129,.181,(i+k)%4?0xb74375:0xf0a5ba)
  }
  d.arbol(u-.67,13.541,s<0?5.83:6.48,'copa')
 }
 c(-3.427,1.671,14.888,3.869,1.214,.259,0xbdb09b)
 d.panel(-3.428,1.83,15.029,0,3.445,.474,'porteria-turkana',g=>{
  g.fillStyle='#bbb19c';g.fillRect(0,0,1024,128)
  g.textBaseline='middle';g.textAlign='center';g.fillStyle='#463a32'
  g.font='bold 98px Georgia';g.fillText('T U R K A N A',512,68,952)
 })
 for(let i=0;i<9;i++)d.mata(-5.338+i*.47,1.106,15.411,.614+.263*Math.cos(i*1.779),i,0x425e27)
}

const [x,z]=mundo(-.987,28.27),[u,v]=mundo(1.29,10.926)
export const rioTurkana=[{
 id:'riomar-turkana',n:'Edificio Turkana',dir:'Carrera 59 #90-44 · Altos de Riomar',
 x,z,a:Math.atan2(u-x,z-v),elevacion:-.285,radio:121,ocultar:[[X,Z]],
 pisosJuego:17,alturaJuego:alto,
 fuente:'https://barranquilla.gov.co/espaciopublico/personeria-juridica-propiedad-horizontal',
 alcance:'Acceso de piedra, puerta, marquesina y jardín en cinco fotos. Banda vidriada, logias y paños de ladrillo según la toma desde Forest 59. Paños laterales desde Arbebla. Altura y reverso estimados.',
 dibujar(d){
  d.orientar(X,Z,A)
  const c=(u,y,v,w,h,l,t)=>d.caja(u,y,v,w,h,l,0,t)
  c(0,alto*.5-1,-2.009,14.569,alto+2,18.212,ladrillo)
  c(0,3.104,6.604,17.245,5.65,3.077,ladrillo)
  for(let i=0;i<16;i++){
   const y=base+i*paso
   d.planta(i>=13?'turkana-cierre':i<9?'turkana-inferior':'turkana-galeria',0,y,0,0,1,emitir=>piso(emitir,d.detalle,i>=13,i<9))
   if(d.detalle&&i%3===1){
    const x=(i%2||i>=13?1:-1)*7.126
    c(x,y+.38,11.162,.872,.382,.524,0x78624b)
    for(const k of [-1,0,1])d.mata(x+k*.232,y+.553,11.129,1.125+.198*k,i,0x597744)
   }
  }
  c(.126,54.797,5.637,17.887,1.78,12.899,ladrillo)
  c(.126,alto-.044,5.637,17.975,.088,12.978,0xbf7b57)
  for(let j=0;j<4;j++)c(-8.042+j*1.75,54.732,12.119,.31,.347,.084,bronce)
  c(0,alto+.49,-3.819,6.203,2.393,5.338,hueso)
  c(0,alto+1.736,-3.819,6.428,.14,5.523,canto)
  acceso(d,c)
  d.orientar()
 }
}]
