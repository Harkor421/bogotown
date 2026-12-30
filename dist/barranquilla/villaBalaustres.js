// Villa Santos · costado de la 49E al llegar a la calle 105.
// Planta © colaboradores de OpenStreetMap. La ubicación de la fotografía
// se dedujo del entorno, con el grado de confianza de villaBalaustres.md.
import {cota} from './terreno.js'
const {PI,sin,cos}=Math
const casa=[-3960.1,-1327.5],a=-.427
const cal=0xf5f6f3,muro=0xe5e7df,gris=0xb4b8b3,sal=0xcfd1c2,cedro=0x90533c,
 metal=0x96998c,cristal=0x4c6b73,sombra=0x253d42,adoquin=0xbc6043
const punto=(u,v)=>[casa[0]+u*cos(a)+v*sin(a),casa[1]-u*sin(a)+v*cos(a)]
const nivel=(u,v)=>cota(...punto(u,v))-cota(...casa)
function balaustres(d){
 d.orientar(...casa,a)
 const b=(x,y,z,w,h,f,k=cal)=>d.caja(x,y,z,w,h,f,0,k)
 function vano(x,y,z,w,h,hojas=2){
  b(x,y,z,w+.15,h+.152,.136,muro)
  b(x,y,z+.093,w,h,.113,sombra)
  d.cristalClaro(x,y,z+.152,w,h,.042,cristal)
  if(d.detalle)for(let i=1;i<hojas;i++)b(x+w*(i/hojas-.5),y,z+.19,.035,h,.05,sal)
 }
 // El segundo piso vuela sobre la terraza lateral y el espacio del garaje.
 b(-.044,2.615,-1.332,13.684,6.77,10.145,muro)
 b(-.051,4.394,5.036,13.705,3.147,2.864)
 b(-.063,2.849,5.114,13.887,.212,2.973,muro)
 b(-.072,6.152,.024,14.151,.379,13.42,muro)
 b(-.076,6.389,.053,14.274,.122,13.517)
 b(-3.44,5.952,6.593,7.11,.146,.463)
 b(3.682,6.227,6.571,6.691,.21,.472)
 vano(-2.165,4.703,6.48,.961,1.016)
 b(-2.165,4.469,6.675,1.017,.048,.056,sal)
 vano(1.43,5.516,6.482,3.052,.429)
 vano(5.482,5.47,6.476,2.305,.444)
 b(-5.287,3.419,7.539,3.273,1.163,1.806)
 b(-5.316,4.054,7.543,3.376,.133,1.901,muro)
 for(const x of [-6.76,-3.889])b(x,1.391,8.154,.266,3.302,.351)
 b(5.516,1.481,5.119,2.529,2.853,2.736,cedro)
 b(3.527,1.523,5.137,1.411,2.831,2.753,muro)
 if(d.detalle)for(let i=0;i<14;i++)b(4.401+i*.173,1.52,6.516,.027,2.82,.062,0x693e30)
 vano(-4.696,1.478,3.792,2.513,2.324,3)
 vano(-1.456,1.594,3.81,2.597,1.672,3)
 b(1.686,1.418,3.821,1.332,2.531,.228,cedro)
 b(1.269,1.371,3.981,.047,.576,.125,metal)
 b(-.179,-.215,7.618,13.728,.789,7.682,sal)
 b(-7.19,.103,8.958,1.068,.312,4.801,muro)
 if(d.detalle){
  d.orientar(...casa,a+PI)
  for(const u of [-4.057,.513,4.811])for(const y of [1.571,4.398])vano(u,y,6.421,1.789,1.203)
  for(const s of [-1,1]){
   d.orientar(...casa,a+s*PI*.5)
   for(const u of [-4.117,-.491,2.725])vano(u,4.393,6.867,1.297,1.426)
   vano(-.306,1.684,6.862,1.807,1.113)
  }
  d.orientar(...casa,a)
 }
 // Balaustres de cuello estrecho, vientre y moldura sobre pretil macizo.
 const v=11.608
 function paño(l,r,n){
  const w=r-l,x=(l+r)*.5
  b(x,.291,v,w,1.93,.262,muro)
  b(x,1.246,v,w,.117,.308)
  b(x,2.131,v,w,.126,.313)
  for(let i=0;i<n;i++){
   const t=l+(i+.5)*w/n
   if(!d.detalle)b(t,1.706,v,.129,.849,.146)
   else d.planta('villa-105-balaustre',t,1.296,v,0,1,c=>{
    c(0,.062,0,.176,.124,.186,cal)
    c(0,.184,0,.135,.126,.128,muro)
    c(0,.318,0,.093,.164,.098,cal)
    c(0,.474,0,.128,.177,.129,cal)
    c(0,.599,0,.168,.112,.168,muro)
    c(0,.693,0,.117,.084,.116,cal)
    c(0,.748,0,.177,.068,.181,cal)
   })
  }
 }
 paño(-7.596,-2.816,18)
 paño(-2.608,1.147,14)
 paño(7.048,10.014,12)
 for(const x of [-7.714,-2.714,1.164,6.984,10.154])b(x,1.01,v,.324,2.366,.417)
 // Portón corredizo. La chapa opaca cubre la mitad inferior.
 b(4.079,1.046,v,5.458,1.105,.121,0x96896f)
 b(4.079,2.817,v,5.624,.106,.146,metal)
 for(const x of [1.306,6.849])b(x,1.654,v,.132,2.487,.175,metal)
 for(const y of [.447,1.578,2.763])b(4.076,y,v+.102,5.529,.067,.063,metal)
 for(let j=0;j<29;j++)b(1.424+j*.189,1.61,v+.103,.049,2.367,.079,j%2?sal:0xcbd0cb)
 b(4.071,.302,v,5.451,.207,.314,gris)
 b(4.115,1.355,v+.163,.041,1.874,.036,metal)
 if(d.detalle)for(const u of [1.561,6.539])b(u,.471,v+.131,.193,.058,.113,0x6d655a)
 for(let j=0;j<8;j++){
  const x=1.629+j*.702,y=nivel(x,13.319)
  b(x,y-.143,13.569,.702,.409,3.647,j%3?0xb9b3a7:0xafa797)
  if(d.detalle)b(x,y+.07,13.936,.702,.017,.042,0x7f7a70)
 }
 // Jardín a la derecha de la entrada, hasta el cambio de material del andén.
 const banda=(x,z,w,f,t)=>b(x,nivel(x,z)-.136,z,w,.376,f,t)
 for(let j=0;j<4;j++)banda(7.409+j*.826,13.666,.827,3.541,0x8f845f)
 for(let i=0;i<9;i++)banda(-6.101+i*.813,13.31,.814,3.11,0x7b983e)
 if(d.detalle){
  d.planta('villa-105-arriate',8.631,nivel(8.631,14.189)+.054,14.189,0,1,b=>{
   for(let i=0;i<24;i++)b(1.38*cos(i*1.773),.01+.046*cos(i*1.773),.986*sin(i*2.77),.068,.034,.024,i%3?0xa79576:0x7d8857)
  })
 }
 banda(8.648,15.401,3.382,.131,gris)
 banda(7.012,13.673,.152,3.576,gris)
 for(let k=0;k<4;k++)for(let j=0;j<7;j++){
  const u=10.559+k*.443,z=12.224+j*.44
  banda(u,z,.438,.435,(k+2*j)%3?adoquin:0xa65640)
 }
 banda(12.071,14.285,.175,1.838,gris)
 for(let k=0;k<5;k++)for(let j=0;j<3;j++)banda(12.331+k*.443,12.224+j*.44,.438,.435,(k+j)%2?adoquin:0xba674f)
 banda(13.146,14.281,1.942,1.813,0x867555)
 banda(13.14,15.231,2.241,.14,gris)
 b(12.185,.842,11.887,3.817,1.126,.254,muro)
 b(12.185,1.428,11.888,3.914,.073,.295)
 for(let i=0;i<7;i++){
  d.esfera(10.291+i*.489,1.376,9.972,.592,.543+.066*cos(1.63*i),.596,i%3?0x49612e:0x345628)
  d.esfera(8.59,1.824,5.561+i*.725,1.138,1.712,1.098,i%2?0x3c6b32:0x40612d)
 }
 d.orientar()
 d.arbol(...punto(8.621,14.212),4.49,'palma')
 d.arbol(...punto(13.238,13.951),6.72,'copa')
 for(const [u,z,h] of [[-8.134,6.934,5.645],[-9.742,9.583,6.073],[-7.803,2.218,5.919]])d.arbol(...punto(u,z),h,'palma')
}
function limite(l,r,v){
 return [...punto(l,v-.136),...punto(r,v-.136),...punto(r,v+.167),...punto(l,v+.167)]
}
const [x,z]=punto(1.693,28.837)
export const villaBalaustres=[{
 id:'villa-49e-balaustres',n:'Casa blanca de los balaustres',dir:'Carrera 49E junto a la calle 105',
 fuente:'https://evendo.com/locations/colombia/barranquilla/villa-santos/shop/happy-day',
 x,z,a:-a-.067,elevacion:-.13,radio:123,ocultar:[casa],dibujar:balaustres,
 solidos:[limite(-7.853,10.238,11.608),limite(10.238,14.089,11.887)],alto:2.38,pisosJuego:2,alturaJuego:6.45,
 alcance:'Portón, terraza y huecos según foto · ubicación probable, costados estimados',
 perspectivas:[{vista:'cochera',nombre:'La esquina de la 105',origen:casa,
  ojo:[-3958.724,3.218,-1305.061],rumbo:.156569,inclinacion:.02911,campo:64.002,encuadre:.59},
  {vista:'porton',nombre:'Portón y terraza',origen:casa,
   ojo:[-3969.936,2.217,-1301.134],rumbo:.383,inclinacion:-.04,campo:43.8,encuadre:.56}]
}]
