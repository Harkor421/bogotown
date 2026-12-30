// Carrera 53, dos naves con medianera en el origen. X local crece hacia
// Mallplaza y Z apunta al andén. Referencias en norte/buenaComercio.md.
import {cota} from './terreno.js'
const X=-3249.3,Z=-1692,A=Math.atan2(4.5,114)
const C=Math.cos(A),S=Math.sin(A)
const punto=(u,v)=>[X+C*u+S*v,Z-S*u+C*v]
const nivel=(u,v=0)=>cota(...punto(u,v))-cota(X,Z)
const hormigon=0xa09c91,plata=0xc2c7c5,claro=0xe3e6e2,acero=0x556069,
      azul=0x157ec1,oscuro=0x17436c,amarillo=0xf9c31c,cristal=0x344e5f
function rotulo(g,patio){
 const letras=(t,x,y,w,h,color,peso=900)=>{
  g.save();g.font=peso+' '+h+'px Arial,sans-serif';g.textBaseline='middle'
  g.scale(w/g.measureText(t).width,1);g.fillStyle=color;g.fillText(t,x*g.measureText(t).width/w,y)
  g.restore()
 }
 if(patio){
  letras('CONSTRUCTOR',35,59,955,93,'#172332')
  letras('S O D I M A C',641,107,183,24,'#b12827')
  letras('corona',834,107,127,28,'#143976')
  return
 }
 // Volumen de la casita y panel blanco, con sombra de las letras azules.
 g.save();g.scale(1.64,1);g.translate(6,2)
 const pol=(tono,...p)=>{
  g.fillStyle=tono;g.beginPath();g.moveTo(...p[0])
  for(const a of p.slice(1))g.lineTo(...a)
  g.closePath();g.fill()
 }
 pol('#101b28',[7,50],[58,9],[82,26],[82,15],[94,15],[94,37],[109,50],[109,117],[7,117])
 pol('#d12732',[14,56],[54,56],[54,111],[14,111])
 pol('#fffef5',[60,56],[102,56],[102,111],[60,111])
 pol('#f9d51d',[18,49],[37,34],[53,49])
 pol('#125497',[42,30],[58,16],[98,49],[62,49])
 g.restore()
 letras('HOMECENTER',207,52,795,95,'#182944')
 letras('HOMECENTER',202,48,795,95,'#163f8a')
 letras('SODIMAC',568,103,230,33,'#cc2533')
 letras('corona',813,103,180,38,'#133377')
}
function dibujarNave(d,patio){
 d.orientar(X,Z,A)
 const c=(x,y,z,w,h,l,t)=>d.caja(x,y,z,w,h,l,0,t)
 const caja=(u,v,r,s,y,h,t)=>c((u+v)/2,(y+h)/2,(r+s)/2,v-u,h-y,s-r,t)
 const u0=patio?-58.45:0,u1=patio?0:114.04
 const frente=patio?-46:58
 const pie=nivel(patio?-27:frente),altura=pie+(patio?15.6:15.25)
 // Los apoyos profundos se entierran en el relieve, que cae hacia el
 // extremo de carga. La cubierta es horizontal y cada paño toca el suelo.
 const cuerpo=(u,v,r,s)=>{
  caja(u,v,r,s,-13.2,altura,hormigon)
  caja(u,v,r,s,altura,altura+.17,plata)
  const n=Math.round((v-u)/5.65)
  for(let i=0;i<n;i++){
   const x=u+(i+.5)*(v-u)/n
   c(x,altura+.219,(r+s)/2,.164,.135,s-r,claro)
   if(i%2&&s-r>50)for(let j=0;j<3;j++){
    const z=r+(j+.6)*(s-r)/3
    c(x+1.62,altura+.26,z,1.34,.197,9.27,0xd8e2e3)
    if(d.detalle)for(let k=-2;k<=2;k++)c(x+1.62,altura+.38,z+k*1.795,1.458,.11,.085,acero)
   }
  }
  // Juntas de la pantalla posterior y dintel de chapa.
  c((u+v)/2,altura-2.74,r-.1,v-u,5.93,.213,plata)
  for(let j=0;j<=n;j++)c(u+.132+j*(v-u-.264)/n,(altura-13)/2,r-.208,.284,altura+13,.382,0xb8b4a8)
 }
 if(patio){
  cuerpo(-58.45,0,-78.42,-.161)
  cuerpo(-8.865,0,-89.79,-78.42)
 }else{
  cuerpo(0,114.04,-86.398,-.161)
  cuerpo(0,63.574,-89.79,-86.398)
  cuerpo(-8.865,63.574,-109.91,-89.79)
 }
 const borde=patio?-58.45:114.04,lado=patio?-1:1
 const prof=patio?78.42:86.398
 if(patio){
  // El retorno amarillo y las lamas cubren también el lateral de carga.
  caja(borde-.165,borde+1,-prof,-.161,altura-6.55,altura+.185,amarillo)
  caja(borde-.191,borde+1,-prof,-.161,-13,altura-6.55,0x252d36)
 }else c(borde+lado*.079,altura-3.185,-prof/2,.171,6.74,prof,plata)
 for(let i=0;i<11;i++){
  const z=-(i+.5)*prof/11
  if(patio){
   c(borde-.21,altura-10.59,z,.239,7.8,.221,acero)
   if(d.detalle)for(let j=0;j<7;j++)c(borde-.219,altura-6.98-j*1.12,z,.079,.066,prof/11,0x64737c)
  }else c(borde+lado*.133,(altura-13)/2,z,.304,altura+13.45,.307,0xb8b4a8)
 }
 // Frentes acanalados y zócalos. La entrada de camiones de la
 // carrera 53 corresponde al extremo occidental de la hilera.
 const n=patio?10:20
 const ancho=(u1-u0)/n
 // En las dos tomas desde las canchas el perfil blanco ocupa algo
 // menos de un quinto del ancho del Patio. La cornisa entra en la
 // nave para conservar el color del frente en edificiosLejanos.
 const junta=2*ancho,galeria=7*ancho,salida=13*ancho
 if(patio){
  caja(u0,u1,-1.16,.002,-13,altura-6.55,0x272e37)
  caja(u0,u1,-.84,.346,altura-6.55,altura+.38,amarillo)
 }else{
  const tramo=(u,v,y,tono,fondo)=>{
   caja(u,v,-.84,.346,y,altura+.38,tono)
   caja(u,v,-1.16,.002,-13,y,fondo)
  }
  tramo(0,junta,pie-.7,claro,0xb3babe)
  tramo(junta,galeria,pie+3.33,azul,0x273d51)
  tramo(galeria,salida,pie+4.42,azul,cristal)
  tramo(salida,u1,altura-6,azul,0xbbb6a8)
  c(junta,altura-7.71,.387,.142,16.12,.119,plata)
  c(.129,altura-8.52,.389,.229,17.75,.13,plata)
 }
 for(let i=0;i<n;i++){
  const u=u0+(i+.5)*ancho
  const y=nivel(u),acceso=u>=galeria&&u<salida,ventanal=u>=junta&&u<galeria
  const bajo=patio?altura-6.55:acceso?pie+4.42:y+4.85
  if(!patio){
   const color=i<2?claro:azul
   if(!acceso)caja(u-ancho*.5,u+ancho*.5,-.166,.346,bajo,i<2?pie-.7:ventanal?pie+3.33:altura-6,color)
   if(ventanal)c(u-ancho*.5,y+1.574,.137,.334,6.554,.284,plata)
  }
  c(u,bajo-.043,.181,ancho,.131,.466,plata)
  if(!d.detalle)continue
  for(let j=0;j<13;j++){
   const x=u-ancho/2+(j+.5)*ancho/13
   c(x,(bajo+altura+.36)/2,.357,.047,altura+.36-bajo,.046,patio?0xe2a716:i<2?0xcbd1d4:0x1469a5)
  }
  if(patio){
   c(u-ancho*.5,y+3.14,.08,.154,10.21,.16,acero)
   for(let j=1;j<9;j++)c(u,bajo-j*.98,.048,ancho,.054,.067,0x5b6977)
  }else if(ventanal){
   // Paños oscuros con soportes blancos junto al área de carga.
   c(u,y+1.65,.061,.11,6.38,.14,acero)
   c(u,y+3.56,.093,ancho,.13,.147,plata)
   c(u,y+3.12,.048,ancho,.05,.075,acero)
   for(const t of [-1,1]){
    c(u+1.461*t,y+2.17,.019,.42,4.41,.032,0x365261)
    c(u+1.461*t,y+.28,.055,ancho*.469,1.55,.09,hormigon)
   }
  }else if(acceso){
   for(let j=0;j<3;j++){
    const x=u+(j-1)*ancho/3
    c(x,pie+1.92,.093,.092,5.008,.113,plata)
    c(x+.28,pie+2.138,.044,.38,4.452,.055,0x49687a)
   }
   if(y<pie+.25)caja(u-ancho*.5,u+ancho*.5,.007,.13,y-1.12,pie+.36,hormigon)
   c(u,pie+1.075,.091,ancho,.086,.106,plata)
   c(u,pie+3.188,.091,ancho,.071,.106,plata)
  }else{
   c(u-ancho/2,y+1.69,.053,.091,6.302,.118,0x948e83)
   for(let j=0;j<5;j++)c(u,bajo-.29-j*.96,.023,ancho,.032,.041,0xa29f96)
  }
 }
 const anchoMarca=patio?21.45:39.7,centro=altura-(patio?3.42:3.81)
 c((u1+u0)/2,altura+.405,.067,u1-u0,.144,.718,claro)
 c(frente,centro,.478,anchoMarca+.19,patio?4.78:6.819,.262,patio?0xe3ab1b:oscuro)
 c(frente,centro,.658,anchoMarca,patio?4.67:6.608,.149,patio?0xffcc1a:0xf6f4ed)
 d.panel(frente,centro,.782,0,anchoMarca-.46,patio?4.48:6.405,patio?'baq-constructor':'baq-homecenter',g=>rotulo(g,patio))
 if(patio){
  // Segundo rótulo sobre el retorno de la esquina.
  d.panel(-58.81,centro,-12.61,-Math.PI/2,20.92,4.47,'baq-constructor',g=>rotulo(g,true))
  // Cortina de la nave y hueco de acceso desde la calle de servicio.
  const u=-48.74,y=nivel(u)
  c(u,y+2.65,.076,6.25,5.78,.164,0x262c35)
  c(u,y+5.43,.212,6.92,.435,.466,acero)
  for(const j of [-1,1]){
   c(u+j*3.185,y+2.1,.19,.24,6.441,.332,plata)
   for(let k=0;k<6;k++)c(u+j*3.185,y+k*.25,.387,.247,.256,.08,k%2?amarillo:0x353535)
  }
  if(d.detalle){
   for(let i=0;i<7;i++)c(u,y+4.25+i*.139,.221,6.172,.117,.082,plata)
   for(let j=0;j<2;j++)for(let k=0;k<3;k++){
    const x=u+1.45-j*1.41
    c(x,y+.182+k*.703,.405,1.284,.135,.708,0x885c3a)
    c(x,y+.505+k*.703,.405,1.251,.516,.649,j?0xafa490:0xd6cec1)
   }
  }
 }else{
  for(const j of [-1,1]){
   const u=frente+5.43*j,y=nivel(u)
   c(u,pie+1.565,.126,4.913,3.115,.207,0x253d49)
   c(u,pie+3.325,.253,5.106,.282,.457,plata)
   if(d.detalle)for(const f of [-2.4,0,2.4])c(u+f,pie+1.12,.262,.114,4.204,.164,plata)
   if(d.detalle)for(const f of [-1,1])c(u+f*.238,y+1.171,.371,.056,.949,.082,claro)
  }
  // Paso peatonal señalizado con cadena blanca y delineadores naranja.
  if(d.detalle){
   const u=44.75,y=nivel(u,.97)
   for(const s of [-1,1])c(u+1.91*s,y+1.123,.97,.067,2.96,.068,acero)
   c(u,y+2.413,.971,4.138,.835,.091,oscuro)
   d.panel(u,y+2.417,1.035,0,4.06,.78,'baq-home-peaton',g=>{
    g.fillStyle='#0b679b';g.fillRect(0,0,1024,128)
    g.fillStyle='#ce262d';g.fillRect(868,0,156,128)
    g.fillStyle='#fff';g.font='bold 87px Arial';g.textBaseline='middle'
    g.fillText('Entrada Peatonal',38,68,785);g.fillText('➜',892,62,97)
   })
  }
  if(d.detalle)for(let j=0;j<9;j++){
   const x=frente-15.46+j*2.59,v=1.638,y=nivel(x,v)
   d.tronco(x,y+.427,v,.093,.066,.933,0xf5652a)
   d.tronco(x,y+.711,v,.087,.086,.115,claro)
   c(x,y+.029,v,.35,.1,.35,acero)
   if(j===3||j===7||j===8)continue
   const h=nivel(x+2.59,v)
   d.viga(x,y+.79,v,x+1.295,(y+h)/2+.512,v,.022,claro)
   d.viga(x+1.295,(y+h)/2+.512,v,x+2.59,h+.79,v,.022,claro)
  }
 }
 if(d.detalle){
  for(const s of [-1,1]){
   const u=frente+s*(anchoMarca/2+1)
   c(u,centro-2.65,.458,.338,.227,.328,acero)
   c(u,centro-2.69,.637,.282,.131,.051,claro)
  }
 }
 d.orientar()
}
function vista(patio){
 const [x,z]=punto(patio?-47.8:49,patio?35.3:36.29)
 const [u,v]=punto(patio?-44.1:58,.78)
 return {x,z,a:Math.atan2(u-x,z-v),elevacion:patio?-.212:-.204,
  radio:patio?155:185,dibujar:d=>dibujarNave(d,patio)}
}
export const buenaComercio=[
 {id:'buena-homecenter',n:'Homecenter Barranquilla Norte',dir:'Carrera 53 #98-2',
  fuente:'https://lh5.googleusercontent.com/p/AF1QipNsSgZRoy3hWTtKjUK85gGO5hXkQI9k7rcrEAbM=w1080-k-no',
  ocultar:[[-3198.9,-1749]],...vista(false)},
 {id:'buena-constructor',n:'Sodimac · Patio Constructor',dir:'Carrera 53 #98-2',
  fuente:'https://pbs.twimg.com/media/DiaGE7lWAAMXNqB.jpg',
  alcance:'Vista aérea parcial',ocultar:[[-3280.3,-1735.7]],...vista(true)}
]
