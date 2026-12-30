// Altos de Villa Santos, vista desde Bio Banús.
// El costado de la galería coincide con el límite que mira a 751899935.
// El reparto de la planta baja queda pendiente de una toma de la calle.
const origen=[-4017.1,-1155.2],a=-Math.atan2(5,9.2)
const cal=0xf1efe6,yeso=0xe9e8de,piedra=0xafa89a,marco=0xf7f7ef,
 cristal=0x647e80,azul=0x4a6066,gris=0x838780,penumbra=0x354448

function galeria(d){
 d.orientar(...origen,a)
 const b=(x,y,z,w,h,l,c=cal)=>d.caja(x,y,z,w,h,l,0,c)
 // Medianera larga. Se mantiene el borde de la huella, sin otro portón.
 b(.031,3.352,.013,10.137,10.44,26.074,yeso)
 b(.031,8.56,.013,10.242,.17,26.173,piedra)
 for(const z of [-12.965,12.989])b(.031,8.861,z,10.244,.482,.134)
 for(const x of [-4.979,5.039]){
  b(x,8.822,6.791,.164,.414,12.585)
  b(x,8.822,-8.284,.164,.414,9.351)
 }
 // En los costados ocultos se deja una modulación sencilla, sin rótulos.
 for(let j=0;j<3;j++){
  const y=1.507+2.773*j
  for(const s of [-1,1]){
   const v=.013+s*13.053
   for(const x of [-3.235,-.245,3.066]){
    b(x,y,v,1.969,1.544,.125,marco)
    b(x,y,v+s*.066,1.763,1.336,.066,j?cristal:azul)
    if(d.detalle){
     b(x,y,v+s*.112,.062,1.35,.058,marco)
     b(x,y-.728,v+s*.111,2.108,.116,.234,piedra)
    }
   }
   for(const z of [-10.489,-6.432,-2.529,1.883,5.856,10.274]){
    b(.031+s*5.068,y,z,.138,1.367,1.78,azul)
    if(d.detalle){
     b(.031+s*5.143,y,z,.065,1.392,.059,marco)
     b(.031+s*5.136,y-.714,z,.193,.084,1.964,piedra)
    }
   }
  }
 }
 // La esquina blanca, el extremo de las dos caras y los perfiles se
 // colocan respecto al píxel (374, 400) de la foto de 900 por 675.
 b(3.487,8.674,-1.565,3.567,.201,4.281,cal)
 b(1.835,9.531,-1.566,.127,1.817,4.122,yeso)
 b(3.497,9.531,-3.566,3.338,1.817,.141,yeso)
 b(3.497,10.494,-1.568,3.705,.142,4.431,marco)
 b(3.497,10.578,-1.568,3.556,.057,4.288,gris)
 if(d.detalle){
  // Fondo mate y cielo raso en sombra detrás de los dos paños de vidrio.
  b(2.015,9.593,-1.674,.156,1.678,3.842,penumbra)
  b(3.494,9.593,-3.388,3.146,1.666,.115,azul)
  d.cieloRaso(3.477,10.403,-1.6,3.269,.045,3.974,gris)
 }
 d.cristalClaro(5.137,9.586,-1.536,.068,1.68,4.094,cristal)
 d.cristalClaro(3.516,9.586,.429,3.324,1.68,.077,0x4f6769)
 for(const h of [8.794,10.383]){
  b(5.181,h,-1.535,.142,.102,4.225,marco)
  b(3.525,h,.493,3.409,.102,.133,marco)
 }
 for(const z of [-3.57,-2.421,-1.36,-.284,.489])
  b(5.181,9.595,z,.126,1.716,z===.489?.146:.076,marco)
 for(const x of [1.858,2.967,4.058])b(x,9.595,.492,.099,1.716,.112,marco)
 if(d.detalle){
  // Equipo exterior junto al zócalo. Las lamas se funden a media distancia.
  b(3.834,8.989,1.072,1.028,.689,.578,cal)
  b(3.834,8.99,1.371,.878,.539,.039,gris)
  for(let i=0;i<8;i++)b(3.834,8.769+.064*i,1.397,.898,.026,.036,piedra)
  b(3.847,8.657,1.084,1.154,.117,.635,piedra)
  for(const x of [2.915,4.247])b(x,10.62,-1.568,.058,.039,4.263,marco)
 }
 d.orientar()
}

export const villaGaleriaAltos=[{
 id:'villa-altos-galeria',n:'Altos de Villa Santos · Galería acristalada',dir:'Carrera 49C #102-107',
 x:-4010.413,z:-1145.306,a:-.304,elevacion:-.347,radio:95,aPie:true,
 alturaJuego:10.64,pisosJuego:3,ocultar:[origen],
 fuente:'https://image.wasi.co/eyJidWNrZXQiOiJzdGF0aWN3Iiwia2V5IjoiaW5tdWVibGVzXC9nMzU1MjAxOTIwMjUxMjEyMTAyNDA5LmpwZWciLCJlZGl0cyI6eyJub3JtYWxpc2UiOnRydWUsInJvdGF0ZSI6MCwicmVzaXplIjp7IndpZHRoIjo5MDAsImhlaWdodCI6Njc1LCJmaXQiOiJjb250YWluIiwiYmFja2dyb3VuZCI6eyJyIjoyNTUsImciOjI1NSwiYiI6MjU1LCJhbHBoYSI6MX19fX0%3D',
 alcance:'Esquina de vidrio bajo el pasamanos de Bio Banús · localización probable, niveles y fachada de calle estimados',
 perspectivas:[
  {vista:'galeria',nombre:'Esquina de vidrio',origen,ojo:[-4000.79,17.539,-1120.83],rumbo:-.363,inclinacion:.223,campo:30},
  {vista:'patio',nombre:'Desde el patio',origen,ojo:[-4010.413,12.662,-1145.306],rumbo:-.375,inclinacion:.368,campo:44}
 ],dibujar:galeria
}]
