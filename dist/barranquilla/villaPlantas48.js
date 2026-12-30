// Dos plantas con entrantes en Villa Santos. Sin fotografías de los alzados.
// Huellas © colaboradores de OpenStreetMap. Ver norte/villaPlantas48.md.
import {cota} from './terreno.js'
const {cos,sin,atan2}=Math
const atenas=[-3559.9,-903.3,2.73662],plaza=[-3529.7,-884.9,2.68753]
const piedra=0xd8d1c5,arena=0xc7bca9,cal=0xeeeae2,sombra=0x474543,
 gris=0x918d87,aluminio=0xc4c3bf,humo=0x546973,carbon=0x31373a
const nivel=3.12
const punto=([x,z,a],u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]

// Cada tramo se aproxima por una caja en los ejes de la planta.
// El primer piso apoya en un zócalo continuo bajo la rasante inclinada.
function piezas(d,lote,n){
 d.orientar(...lote)
 const b=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
 const H=nivel*n,y0=cota(lote[0],lote[1])
 let orden=0
 function cuerpo(i,j,p,q,t){
  const x=(i+j)*.5,z=(p+q)*.5,w=j-i,f=q-p
  b(x,.47,z,w,5.25,f,gris)
  b(x,(H+nivel)*.5-.049,z,w,H-nivel+.098,f,t)
  const m=orden++*.007
  b(x,nivel-.098-m,z,w+.13,.238,f+.164,piedra)
  b(x,H-.084-m,z,w+.158,.198,f+.18,cal)
  b(x,H+.005,z,w-.134,.116,f-.141,0x837e78)
 }
 function ventanas(x,z,w,s=1,lateral=false){
  const cara=(u,y,v,a,h,f,t)=>lateral?
   b(x+s*v,y,z+u,f,h,a,t):b(x+u,y,z+s*v,a,h,f,t)
  for(let i=1;i<n;i++){
   const y=i*nivel+1.563
   const luz=(i+Math.round(x*7+z*3))%4===0?0x73868b:humo
   cara(0,y,.024,w,1.427,.108,luz)
   if(!d.detalle)continue
   cara(0,y-.748,.108,w+.183,.089,.265,piedra)
   cara(0,y+.768,.073,w+.154,.136,.208,cal)
   cara(0,y,.095,.054,1.438,.057,aluminio)
  }
 }
 // El anuncio de Atenas sitúa la portería en el edificio, sin indicar el ala.
 function acceso(x,z,caseta){
  const y=cota(...punto(lote,x,z+.86))-y0+.101
  b(x,y+1.164,z+.045,3.826,2.358,.147,sombra)
  b(x,y+1.128,z+.134,1.708,2.232,.066,carbon)
  for(const s of [-1,1]){
   b(x+s*.423,y+1.226,z+.184,.762,1.916,.052,humo)
   b(x+s*1.402,y+1.37,z+.13,.931,1.048,.101,caseta?0x83979c:humo)
   b(x+s*1.918,y+1.134,z+.207,.156,2.545,.503,piedra)
   if(d.detalle){
    b(x+s*.115,y+.988,z+.265,.04,.416,.061,aluminio)
    b(x+s*1.418,y+.791,z+.207,1.053,.121,.305,arena)
   }
  }
  b(x,y+2.472,z+.642,4.352,.237,1.558,cal)
  b(x,y-.196,z+.529,3.98,.414,1.135,piedra)
  if(d.detalle){
   for(const s of [-1,1])b(x+s*1.148,y+2.335,z+.864,.233,.036,.175,0xffedc7)
   if(caseta)b(x+1.493,y+1.42,z+.231,.059,1.17,.075,aluminio)
   d.adoquin(x,z+4.226,2.612,6.28,0xbfb9af)
  }
 }
 function garaje(x,z){
  // Se representa cerrado. La losa y el hueco no abren paso a través del edificio.
  const y=cota(...punto(lote,x,z)) - y0
  b(x,y+1.06,z+.035,3.158,2.527,.118,carbon)
  b(x,y+2.35,z+.248,3.293,.198,.689,piedra)
  for(const s of [-1,1])b(x+s*1.544,y+.924,z+.095,.162,2.692,.248,arena)
  if(d.detalle){
   d.perfiles(x,y+1.111,z+.153,2.94,2.238,.071,8,true,gris)
   b(x,y+1.076,z+.179,.049,2.397,.07,gris)
   d.adoquin(x,z+3.232,3.069,6.359,0xb2afa8)
  }
 }
 function borde(i,j,z){
  b((i+j)*.5,H+.124,z,j-i,.237,.146,piedra)
 }
 return {cuerpo,ventanas,acceso,garaje,borde,b,H}
}

function dibujarAtenas(d){
 const {cuerpo,ventanas,acceso,garaje,borde,b,H}=piezas(d,atenas,6)
 // Alas de distinta profundidad unidas por el travesaño de la H.
 cuerpo(-13.776,-3.581,-11.748,8.09,cal)
 cuerpo(4.235,13.708,-9.577,11.883,piedra)
 cuerpo(-3.581,4.235,-3.25,3.422,arena)
 for(const x of [-11.531,-8.69,-5.828]){
  ventanas(x,8.09,2.198)
  ventanas(x,-11.748,1.753,-1)
 }
 for(const x of [6.781,11.126]){
  ventanas(x,11.883,3.326)
  ventanas(x,-9.577,2.422,-1)
 }
 for(const z of [-8.573,-3.255,2.743,6.101])ventanas(-13.776,z,1.528,-1,true)
 for(const z of [-7.561,-1.783,3.361,9.356])ventanas(13.708,z,1.653,1,true)
 ventanas(.31,3.422,2.713)
 ventanas(.31,-3.25,2.114,-1)
 for(const z of [-6.409,5.641])ventanas(-3.581,z,1.67,1,true)
 for(const z of [-6.293,7.74])ventanas(4.235,z,1.625,-1,true)
 acceso(.307,3.422,true)
 garaje(9.056,11.883)
 // El terreno cae tres metros de un extremo a otro de esta fachada.
 for(const x of [-11.531,-8.69,-5.828])b(x,2.156,8.123,1.923,.838,.161,humo)
 for(const x of [5.992,12.134])b(x,1.197,11.929,1.444,.887,.149,humo)
 borde(-13.776,-3.581,8.032)
 borde(-3.581,4.235,3.365)
 borde(4.235,13.708,11.819)
 for(const x of [-13.708,13.644])b(x,H+.121,x<0?-1.83:1.153,.158,.223,x<0?19.841:21.46,piedra)
 d.orientar()
}

function dibujarPlaza(d){
 const {cuerpo,ventanas,acceso,garaje,borde,b,H}=piezas(d,plaza,7)
 // Frente corrido, dos hombros retranqueados y patio abierto por detrás.
 cuerpo(-9.493,9.826,-4.515,10.778,piedra)
 cuerpo(-13.686,-9.493,-4.515,4.161,cal)
 cuerpo(9.826,13.711,-4.515,1.676,cal)
 cuerpo(-13.672,-1.944,-10.776,-4.515,cal)
 cuerpo(1.818,13.697,-10.776,-4.515,cal)
 for(const x of [-7.361,-3.771,3.998,7.657])ventanas(x,10.778,2.913)
 ventanas(.117,10.778,2.056)
 for(const x of [-11.282,-7.92,-4.336,4.039,7.754,11.266])ventanas(x,-10.776,1.971,-1)
 ventanas(-11.596,4.161,2.469)
 ventanas(11.754,1.676,2.141)
 ventanas(-.053,-4.515,1.812,-1)
 for(const z of [-8.133,-3.635,1.747])ventanas(-13.686,z,1.779,-1,true)
 for(const z of [-8.146,-3.271,.044])ventanas(13.711,z,1.816,1,true)
 ventanas(-9.493,7.273,1.725,-1,true)
 ventanas(9.826,6.339,2.211,1,true)
 acceso(.083,10.778,false)
 for(const x of [4.101,7.584])garaje(x,10.778)
 for(const x of [-7.332,-3.747])b(x,1.856,10.806,2.55,1.189,.147,humo)
 for(const x of [-13.615,13.633])b(x,H+.113,x<0?-3.306:-4.55,.154,.223,x<0?14.937:12.451,piedra)
 borde(-9.493,9.826,10.727)
 borde(-13.686,-1.944,-10.702)
 borde(1.818,13.711,-10.702)
 d.orientar()
}

function visita(lote,n,u,v,f){
 const [x,z]=punto(lote,u,v),[a,b]=punto(lote,0,f)
 const [i,j]=punto(lote,-13.817,24.116)
 const [X,Z]=lote,h=n*nivel
 return {x,z,a:atan2(a-x,z-b),elevacion:-.341,radio:113,ocultar:[[X,Z]],
  pisosJuego:n,alturaJuego:h,
  perspectivas:[{vista:'planta',nombre:'Entrantes de la planta',origen:[X,Z],
   ojo:[i,h+24,j],rumbo:atan2(X-i,j-Z),inclinacion:.768,campo:57}]}
}
export const villaPlantas48=[{
 id:'villa-atenas-48',n:'Edificio Atenas',dir:'Carrera 48 #99-51',
 ...visita(atenas,6,-.184,26.762,3.422),dibujar:dibujarAtenas,
 fuente:'https://www.fincaraiz.com.co/apartamento-en-arriendo-en-villa-santos-barranquilla/194377652',
 alcance:'Planta en H y seis pisos. Portería y parqueo cubierto según Protal. Fachadas y posición de los accesos pendientes de foto.'
},{
 id:'villa-plaza-99',n:'Edificio Plaza 99',dir:'Carrera 48 #99-17',
 ...visita(plaza,7,-2.09,30.176,10.778),dibujar:dibujarPlaza,
 fuente:'https://co.inmuebles.eu.org/propiedad/43002-apartamento-en-venta-villa-santos-barranquilla',
 alcance:'Planta con entrante posterior y siete pisos. Aviso de Arenas con dos garajes. Alzados y posición de las plazas por verificar.'
}]
