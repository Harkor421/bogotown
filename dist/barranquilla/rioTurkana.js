// Edificio Turkana. Portería de la carrera 59. Véase norte/rioTurkana.md.
const X=-1951,Z=-1597.1,A=-.72,cos=Math.cos(A),sin=Math.sin(A)
const mundo=(u,v)=>[X+u*cos+v*sin,Z-u*sin+v*cos]
const ladrillo=0xb57254,canto=0xf0e8d8,arena=0xc6ac87,hueso=0xe0c8a6
const aluminio=0xb6b4aa,vidrio=0x263848,bronce=0x3b2a20,piedra=0xcdad82
const base=5.94,paso=3.092,alto=base+paso*16+.34

function piso(c,cerca){
 // Extensión aproximada sobre el cuerpo central. Sus laterales escalonan
 // el cambio de ancho de la planta, de 13,7 m atrás a 18,5 m en la calle.
 c(0,.102,8.943,17.13,.218,6.499,canto)
 c(0,1.578,8.126,1.745,paso,4.614,ladrillo)
 c(0,1.57,10.257,1.894,3.19,.368,ladrillo)
 for(const s of [-1,1]){
  c(s*7.898,1.527,4.26,1.258,3.114,9.963,ladrillo)
  c(s*7.193,1.525,8.032,2.661,3.117,4.392,ladrillo)
  c(s*4.646,1.575,7.767,6.207,3.106,3.918,ladrillo)
  c(s*1.183,1.57,8.177,1.866,3.094,3.696,ladrillo)
  c(s*3.971,1.498,9.772,4.413,2.592,.127,vidrio)
  c(s*4.023,1.292,11.853,5.511,.073,.116,aluminio)
  c(s*3.99,.709,11.816,5.548,1.006,.065,0x51636a)
  c(s*7.66,1.556,10.772,1.788,3.121,2.313,ladrillo)
  c(s*7.591,1.533,11.947,1.127,1.746,.083,0x3c525f)
  c(s*7.591,.655,12.021,1.266,.105,.204,canto)
  c(s*4.119,2.981,10.791,5.419,.218,2.493,canto)
  for(const i of [0,1,2,3]){
   c(s*(1.842+i*1.422),1.551,9.859,.064,2.628,.054,aluminio)
   if(cerca)c(s*(1.261+i*1.811),.737,11.881,.051,1.115,.062,aluminio)
  }
  if(cerca){
   c(s*3.197,1.564,9.881,.839,2.541,.046,0xa79989)
   c(s*3.968,.33,9.925,4.474,.115,.163,aluminio)
   c(s*7.593,1.533,12.007,.052,1.704,.055,aluminio)
   c(s*1.351,.713,10.71,.074,1.113,2.228,0x51636a)
   c(s*1.345,1.28,10.778,.096,.074,2.269,aluminio)
  }
  for(const z of [-8.47,-3.56,2.28,6.64]){
   const l=z<0?7.32:8.55,w=z<0?2.603:1.883
   c(s*l,1.574,z,.085,1.535,w,0x344955)
   c(s*(l+.045),.792,z,.205,.082,w+.181,hueso)
   if(cerca)c(s*(l+.052),1.548,z,.057,1.562,.045,aluminio)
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
 alcance:'Acceso de piedra, puerta, marquesina y jardín en cinco fotos. Altura provisional y pisos altos estimados.',
 dibujar(d){
  d.orientar(X,Z,A)
  const c=(u,y,v,w,h,l,t)=>d.caja(u,y,v,w,h,l,0,t)
  c(0,alto*.5-1,-2.009,14.569,alto+2,18.212,ladrillo)
  c(0,3.104,6.604,17.245,5.65,3.077,ladrillo)
  for(let i=0;i<16;i++){
   const y=base+i*paso
   d.planta('turkana-59',0,y,0,0,1,emitir=>piso(emitir,d.detalle))
   if(d.detalle&&i%3===1){
    const x=(i%2?1:-1)*5.662
    c(x,y+.38,11.162,.872,.382,.524,0x78624b)
    for(const k of [-1,0,1])d.mata(x+k*.232,y+.553,11.129,1.125+.198*k,i,0x597744)
   }
  }
  c(0,alto-.163,3.988,17.496,.35,16.497,canto)
  c(0,alto+.49,-3.819,6.203,2.393,5.338,hueso)
  c(0,alto+1.736,-3.819,6.428,.14,5.523,canto)
  acceso(d,c)
  d.orientar()
 }
}]
