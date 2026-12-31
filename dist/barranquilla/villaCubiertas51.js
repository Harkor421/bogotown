// Dos plantas entre la 51 y la 51B, junto al cruce de la 98.
// Contornos © colaboradores de OpenStreetMap. Ver villaCubiertas51.md.
import {destinoPlanta} from './plantasNorte.js'
import {cota} from './terreno.js'
const A=-.459,C=Math.cos(A),S=Math.sin(A)
const punto=(u,v)=>[-3144.6+C*u+S*v,-1172.1-S*u+C*v]
const cajaAlta={x:-3146.1,z:-1180.6,h:8.436,filas:3,t:0xe0dcd0,ancho:10.13,
 frentePropio:1,medianeras:[2],
 p:[[-2.1,-2.4],[-5.8,5.0],[1.5,8.5],[7.7,-4.0],[-1.4,-8.5],[-4,-3.3]]}
const casaInterior={x:-3135.9,z:-1174.8,h:5.544,filas:2,t:0xd8d7d0,ancho:11.58,
 frentePropio:5,medianeras:[4],
 p:[[-1.5,7.8],[2.9,-1.1],[6.2,.5],[8.6,-4.4],[-1.8,-9.5],[-8.7,4.3]]}
const claro=0xeceae4,marco=0xc1c3bc,agua=0x515a5b,oscuro=0x393c3d,piedra=0x918e86
// Un faldón sencillo con nervaduras. Las cotas se refieren al borde bajo.
function lamina(d,x,z,w,f,h,l,color,invertir=false){
 d.superficie(x,h,z,'Lámina de la 51',T=>{
  const forma=new T.Shape()
  forma.moveTo(-f/2,-.141)
  forma.lineTo(f/2,-.141)
  forma.lineTo(f/2,l)
  forma.lineTo(-f/2,0)
  forma.closePath()
  const geometria=new T.ExtrudeGeometry(forma,{depth:w,bevelEnabled:false})
  geometria.translate(0,0,-w*.5).rotateY((invertir?-1:1)*Math.PI/2)
  return {geometria}
 },color)
 if(!d.detalle)return
 const n=Math.ceil(w/.352)
 for(let i=0;i<=n;i++){
  const a=x+w*(i/n-.5)
  const v=(invertir?-1:1)*f*.497
  d.viga(a,h+.015,z+v,a,h+l+.015,z-v,.026,0xb2ada3)
 }
}
function alta(d,b,y){
 // El reborde claro y las franjas gris oscuro son compatibles con
 // la esquina que asoma en la tercera imagen de Fénix.
 b(-8.995,8.498,-11.117,2.109,.202,5.553,claro)
 b(-3.993,8.492,-6.959,7.973,.194,13.99,0xaba59b)
 lamina(d,-3.91,-2.079,7.838,4.078,y+.058,.679,0x94897a)
 lamina(d,-1.935,-9.023,3.702,9.511,y+.062,.397,0x9e9c93)
 b(-5.971,8.797,-7.154,4.166,.637,5.986,claro)
 b(-5.966,9.09,-7.153,4.231,.139,6.182,0xafac9f)
 b(-5.963,9.243,-4.124,4.262,.214,.175,oscuro)
 b(-3.89,9.239,-7.142,.185,.217,6.026,oscuro)
 b(-5.968,9.249,-10.185,4.243,.219,.17,oscuro)
 b(-8.054,9.191,-7.103,.143,.203,6.015,oscuro)
 b(-8.055,8.669,-1.971,.141,.411,4.069,claro)
 b(-4.044,8.71,.028,8.101,.328,.175,claro)
 b(-3.96,8.883,.046,7.937,.072,.172,oscuro)
 if(d.detalle){
  for(const x of [-7.681,-4.752,-1.641])b(x,8.807,.124,.093,.361,.058,marco)
  b(-1.439,8.896,-11.085,1.172,.287,1.303,piedra)
  b(-1.411,9.038,-11.119,1.027,.072,1.21,oscuro)
 }
}
function baja(d,b,y){
 // La línea oscura coincide con la de las fotos 3 y 4 del piso alto
 // de Fénix. El relieve inferior se estima detrás de las copas.
 b(1.104,5.728,-9.483,.653,.377,8.862,claro)
 b(1.135,5.652,-1.828,.711,.244,6.42,0x99958e)
 lamina(d,5.053,-4.119,7.222,10.993,y+.054,.355,0x807d75)
 b(5.054,5.964,-9.628,7.266,.072,.148,oscuro)
 lamina(d,5.05,-11.814,7.197,4.289,y+.068,.339,0xa5957e,true)
 lamina(d,10.536,-11.296,3.575,5.264,y+.031,.376,0xb9b7ad)
 b(4.732,5.68,1.429,8.1,.286,.198,claro)
 b(8.698,5.696,-3.507,.131,.41,10.028,claro)
 b(10.595,5.675,-8.493,3.827,.367,.159,marco)
}
// La foto no alcanza estas puertas. Se evitan placas, avisos y porterías.
function haciaLa51(d,b,x,z,n,h){
 const nivel=h/n
 for(let i=1;i<n;i++){
  const y=i*nivel
  for(const k of [-1,1]){
   const u=x+k*1.944
   b(u,y+1.43,z+.073,2.72,1.531,.206,marco)
   b(u,y+1.43,z+.185,2.563,1.349,.064,agua)
   b(u,y+.683,z+.193,2.846,.083,.349,claro)
   if(d.detalle){
    b(u,y+1.431,z+.236,.066,1.346,.047,marco)
    b(u,y+1.74,z+.235,2.622,.057,.048,marco)
   }
  }
 }
 if(n===2){
  b(x-2.308,1.157,z+.137,1.897,2.827,.267,marco)
  b(x-2.308,1.223,z+.263,1.671,2.481,.059,agua)
  b(x-2.308,2.591,z+.479,2.103,.104,.997,claro)
  b(x-2.716,1.314,z+.363,.064,.573,.096,marco)
  b(x+1.251,1.468,z+.115,4.454,1.766,.251,marco)
  b(x+1.251,1.473,z+.247,4.328,1.605,.081,agua)
  if(d.detalle)d.perfiles(x+1.251,1.471,z+.315,4.185,1.611,.069,5,false,marco)
  d.adoquin(x-2.308,z+6.264,1.937,12.529,0xbfbab2)
  return
 }
 b(x+2.24,1.232,z+.123,2.883,2.923,.236,piedra)
 b(x+2.24,1.245,z+.251,2.278,2.573,.078,agua)
 b(x-1.468,1.149,z+.117,4.279,2.851,.196,marco)
 b(x-1.468,1.152,z+.212,3.92,2.641,.068,agua)
 b(x+2.209,2.69,z+.636,3.039,.146,1.231,claro)
 if(d.detalle){
  d.perfiles(x-1.465,1.23,z+.275,3.818,2.392,.071,8,true,marco)
  b(x+2.055,1.239,z+.317,.082,2.449,.082,marco)
  b(x+2.251,1.23,z+.369,.046,.486,.059,marco)
 }
 d.adoquin(x+2.215,z+6.731,2.493,13.482,0xb3aea4)
 d.adoquin(x-1.443,z+6.755,4.18,13.463,0xb8b2a8)
}
function plantas(d,u,v,l){
 d.orientar(...punto(u,v),A)
 d.caja(0,.024,0,1.086,.821,l,0,0xafa99b)
 d.caja(0,.466,0,1.181,.097,l+.134,0,claro)
 d.caja(0,.531,0,.943,.041,l-.114,0,0x5b4734)
 const n=Math.ceil(l/(d.detalle?.628:1.254))
 for(let j=0;j<n;j++){
  const a=(j+.5)/n-.5
  d.esfera(.039*Math.sin(13*j),.651,a*l,.442,.236+.144*Math.abs(Math.sin(19*j)),l*.554/n,j%2?0x557041:0x647749)
 }
 d.orientar()
}
function casa(q,id,nombre,fuente,nota,h,remate,u,v,calle,alto){
 const [x,z]=punto(u,v),[a,b]=punto(calle,17.5),[m,f]=punto(...alto)
 const t=destinoPlanta(q,id,nombre,'Carrera 51 entre 96A y 98 · Villa Santos',fuente,nota,
  [a,b],[x,z],[m,h+15.462,f])
 t.edificio.h=t.alturaJuego=h
 t.elevacion=-.141
 const base=t.dibujar
 t.dibujar=d=>{
  base(d)
  const y=cota(q.x,q.z)-cota(-3144.6,-1172.1)
  d.orientar(-3144.6,-1172.1,A)
  const caja=(x,h,z,w,l,f,c)=>d.caja(x,h+y,z,w,l,f,0,c)
  remate(d,caja,y+q.h)
  haciaLa51(d,caja,u,v,q.filas,q.h)
  d.orientar()
  // Los árboles de delante pertenecen al módulo villaFrenteFenix.
  // El sendero de la pieza baja deja libre el tronco en (7.09,6.39).
  if(q===cajaAlta)plantas(d,-8.619,3.728,3.729)
  else plantas(d,5.391,3.432,2.319)
 }
 return t
}
const alta98=casa(cajaAlta,'villa-51-reborde','Reborde oscuro junto a la 98',
 'https://imnobi.com/propiedades/arriendo/apartaestudio/barranquilla/apartaestudio-1-habitacion-villa-santos-barranquilla-08827502',
 'Remate estimado por la foto 3 de Fénix. No se ven el frente ni la puerta.',
 9.36,alta,-4.041,.062,-7.12,[-17.65,4.69])
alta98.perspectivas.push({
 vista:'borde-51',nombre:'Cubierta desde Fénix',origen:[-3136.4,-1124.9],
 ojo:[-3138.744,17.41,-1135.134],rumbo:-.167,inclinacion:.231,campo:31,encuadre:.413
})
const entrante=casa(casaInterior,'villa-51-entrante','Casa con retiro hacia la curva',
 alta98.fuente,
 'Detalle probable de cubierta en las fotos 3 y 4 de Fénix. Altura, fachada y parte del tejado estimadas.',
 6,baja,4.701,1.406,3.418,[11.981,8.441])
entrante.pisosJuego=0
entrante.perspectivas.push({
 vista:'cumbrera',nombre:'Cubierta sobre las copas',origen:[-3136.4,-1124.9],
 ojo:[-3138.744,17.41,-1135.134],rumbo:.041,inclinacion:.293,campo:31,encuadre:.403
})
export const villaCubiertas51=[alta98,entrante]
