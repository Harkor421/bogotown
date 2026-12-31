// © colaboradores de OpenStreetMap. Placas y fuentes en rioSevilla.md.
// La mancha de la 52C a la 53 conserva un solo destino y un solo reemplazo.
import {destinoPlanta} from './plantasNorte.js'

const casa={x:-2550.1,z:-1351.9,h:6.24,filas:2,t:0xe1d4bf,ancho:11.8,
 p:[[-10.1,.8],[3.9,9.3],[10.1,-.8],[-4,-9.3]]}

const p=[[5.4,0],[12.5,-3.8],[12.4,-8.4],[14.5,-8.4],[14.5,-11.5],[13.3,-11.5],
 [13.2,-20.6],[8.9,-20.7],[9.4,-27],[4.6,-27.3],[2.9,-31.9],[-15.2,-25.2],[-12.9,-19.2],
 [-14.7,-16.3],[-9.4,-13.1],[-9.5,-12.7],[-12.1,-9.3],[-4.9,-3.8],[-5.7,7.7],[-7,7.7],
 [-7.6,17],[-10.5,16.8],[-11.4,31.2],[.2,31.9],[2.3,0]]
// El corte va desde el entrante 24 hasta el lado 17. Ambos cuerpos
// comparten la misma cota y omiten los huecos de la pared común.
const encuentro=[p[17][0]-(p[18][0]-p[17][0])*p[17][1]/(p[18][1]-p[17][1]),0]
const centro={x:-2532.7,z:-1349.2}
const sevilla={...centro,p:[encuentro,...p.slice(18)],h:9.36,filas:3,
 t:0xe5d4ba,ancho:11.62,medianeras:[7]}
const norte={...centro,p:[...p.slice(0,18),encuentro,p[24]],h:8,filas:2,
 t:0xd3c8b8,ancho:19.3,medianeras:[18]}

// Sombras estimadas. Ajustar los paños y voladizos al verificar la fachada.
function sombra(d,q,i,salida){
 const [u,v]=q.p[i],[a,b]=q.p[(i+1)%q.p.length]
 const L=Math.hypot(a-u,b-v),A=Math.atan2(v-b,a-u),S=Math.sin(A),C=Math.cos(A)
 d.orientar(q.x,q.z,0)
 function caja(t,y,k,w,h,f,color){
  d.caja((u+a)*.5+C*t+S*k,y,(b+v)*.5+C*k-S*t,w,h,f,A,color)
 }
 const n=Math.max(1,Math.round(L/4.33)),paso=L/n,ancho=Math.min(paso-.29,3.293)
 for(let j=0;j<q.filas;j++){
  const y=j*q.h/q.filas+2.728
  for(let m=0;m<n;m++){
   const t=paso*(m+.5)-L*.5
   caja(t,y,salida*.5,ancho,.117,salida,0xf3eee3)
   if(!d.detalle)continue
   caja(t,y-.061,salida-.047,ancho-.033,.074,.084,0xb09f88)
   for(const signo of [-1,1]){
    caja(t+signo*(ancho*.5-.075),y-.198,salida*.333,.111,.324,salida*.655,0xc6b59b)
   }
  }
 }
 d.orientar()
}

const lateral=destinoPlanta(casa,'riomar-94-entre-52c-53','Casa de la 94 junto al recodo',
 'Calle 94 entre las carreras 52C y 53 · Altos de Riomar',
 'https://www.openstreetmap.org/way/674225217',
 'Dos niveles en el mapa. Vista junto a una pieza de menor altura. Numeración, acceso y fachada por confirmar.',
 [-2569.924,-1364.127],[-2557.882,-1354.938],[-2571.749,25.375,-1361.055])
const dibujarCasa=lateral.dibujar
lateral.dibujar=d=>{
 dibujarCasa(d)
 sombra(d,casa,3,.854)
 sombra(d,casa,0,.442)
}

const ala=destinoPlanta(norte,'riomar-sevilla-ala','Ala hacia la 53',
 'Carrera 53 junto a la calle 94','https://www.aptologia.com/conjunto/barranquilla/lotus',
 'Posible ubicación de Lotus. Sin foto ni conteo de pisos.',
 [-2535.269,-1399.124],[-2538.85,-1377.75],[-2532.814,25.375,-1398.801])
const conjunto=destinoPlanta(sevilla,'riomar-sevilla-ii','Sevilla II y ala hacia la carrera 53',
 'Carrera 52C #92-82 · Altos de Riomar',
 'https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2022/06/resolucion-n-17478-de-estrato.pdf#page=1',
 'El 301 y el 302 respaldan tres niveles en el extremo de la 52C. El otro extremo, posible Lotus, conserva ocho metros. Separación, fachadas y alturas estimadas. Sin foto confirmada.',
 [-2534.182,-1306.341],[-2538.3,-1317.65],[-2532.7,61.79,-1334.78])
const dibujarSevilla=conjunto.dibujar
conjunto.pisosJuego=0
conjunto.elevacion=-.247
conjunto.perspectivas[0].campo=72
conjunto.perspectivas.push({vista:'ala',nombre:'Extremo hacia la carrera 53',
 origen:[ala.x,ala.z],ojo:[ala.x,1.655,ala.z],rumbo:ala.a,inclinacion:-.107,campo:54})
conjunto.dibujar=d=>{
 dibujarSevilla(d)
 ala.dibujar(d)
 sombra(d,sevilla,5,.813)
 sombra(d,norte,10,1.037)
 sombra(d,norte,11,.706)
}
export const rioSevilla=[lateral,conjunto]
