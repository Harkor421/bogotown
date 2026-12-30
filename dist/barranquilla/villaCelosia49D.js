// Casa de la 49D. El eje U apunta hacia la calle 102. La forma del fondo
// conserva los dos retranqueos de la planta © colaboradores de OpenStreetMap.
// Contraste y límites de la asignación en villaCelosia49D.md.
import {cota} from './terreno.js'
const {PI}=Math
const casa=[-3769.1,-1161.1],marfil=0xece5d5,cal=0xf5f2ea,hueso=0xd3c9b0,
 teja=0xb3674a,barro=0x98523f,cacao=0x683829,pardo=0x89755f,crema=0xcdbea0,
 hierro=0x382e2c,vidrio=0x456369,aluminio=0xc8d0c6
const fuente='https://evendo.com/locations/colombia/barranquilla/villa-santos/restaurant/del-vecchio-trattoria'
const nivel=(u,v)=>cota(casa[0]-u,casa[1]-v)-cota(...casa)

function casaCelosia(d){
 const b=(u,y,v,w,h,f,t=marfil)=>d.caja(u,y,v,w,h,f,0,t)
 function vano(u,y,v,w,h,n){
  b(u,y,v,w+.198,h+.179,.118,cal)
  b(u,y,v+.064,w,h,.114,vidrio)
  if(!d.detalle)return
  d.cristalClaro(u,y,v+.143,w,h,.046,0x86ada1)
  for(let i=1;i<n;i++)b(u+w*(i/n-.5),y,v+.183,.048,h,.071,aluminio)
  b(u,y+h*.184,v+.18,w,.058,.062,aluminio)
 }
 d.orientar(...casa,PI)
 // El volumen que mira a la 49D y dos cuerpos más estrechos al fondo.
 for(const [u,v,w,f] of [[-.023,3.772,13.186,6.873],[-1.785,-1.575,9.697,3.891],[-2.835,-5.272,7.609,3.868]]){
  b(u,2.398,v,w,6.929,f)
  b(u,5.889,v,w+.129,.172,f+.126,hueso)
 }
 d.tejado(-2.728,5.918,-.661,7.944,.828,13.374,teja)
 d.tejado(-.023,5.926,4.163,13.605,.843,7.191,teja)
 // Terraza de la izquierda bajo la primera cumbrera, con reja baja.
 b(-2.723,3.243,7.929,4.179,.326,2.196,cal)
 b(-2.721,5.848,7.922,4.172,.322,2.189,cal)
 for(const u of [-4.572,-.877])b(u,4.571,8.552,.334,2.523,.516,cal)
 vano(-2.682,4.482,7.248,2.753,2.132,3)
 for(const y of [3.472,4.412])b(-2.79,y,8.975,3.124,.073,.072,hierro)
 d.verja(-2.785,3.934,8.966,3.094,.904,.072,0,hierro)
 if(d.detalle)for(const y of [3.6,3.729,4.242])b(-2.788,y,8.994,3.076,.03,.036,hierro)
 // Dos hastiales con vuelo y borde de teja, ligeramente desiguales.
 for(const [u,w,h] of [[-2.627,4.118,.974],[4.72,3.986,.717]]){
  d.orientar(...casa,PI*1.5)
  d.tejado(-7.568,5.884,u,3.196,h,w,cal,true)
  d.tejado(-7.578,5.934,u,3.128,h+.055,w+.329,teja,true)
  d.orientar(...casa,PI)
  for(const s of [-1,1]){
   d.viga(u,5.858+h,9.243,u+s*(w*.5+.085),5.857,9.243,.125,cal)
   d.viga(u,5.904+h,9.316,u+s*(w*.5+.11),5.906,9.316,.055,cacao)
  }
 }
 b(4.967,4.662,7.924,3.314,2.66,1.441,cal)
 vano(4.814,4.567,8.673,1.767,1.841,3)
 b(.738,4.541,7.786,3.252,2.912,1.419)
 b(.782,5.984,7.836,3.548,.167,1.776,cal)
 b(.782,6.145,7.853,3.548,.134,1.848,teja)
 if(d.detalle)for(let j=-10;j<=10;j++)d.viga(.782+.169*j,6.166,8.824,.782+.169*j,6.414,7.428,.11,j%2?teja:barro)
 // Ventilación central con doble moldura de rombo.
 b(.756,4.967,8.723,.35,.364,.044,hierro)
 for(const s of [-1,1])for(const t of [-1,1]){
  for(const [r,z,f,k] of [[.488,8.53,.124,hueso],[.42,8.637,.162,cal],[.291,8.761,.103,0x665d53]])
   d.viga(.756,4.967+s*r,z,.756+t*r,4.967,z,f,k)
 }
 b(.756,4.967,8.823,.038,.584,.077,aluminio)
 b(.756,4.967,8.827,.587,.045,.079,aluminio)
 b(2.927,4.423,7.539,1.548,2.667,.897,cacao)
 vano(2.94,4.386,8.041,1.044,1.855,2)
 for(const y of [3.81,4.762,5.093])b(2.946,y,8.247,1.049,.04,.041,aluminio)
 b(-5.452,1.29,7.269,2.186,2.391,.192,cacao)
 vano(-2.69,1.467,7.253,2.552,1.996,3)
 vano(1.071,1.312,7.265,1.694,2.407,2)
 vano(4.539,1.572,7.274,2.007,1.663,3)
 // Ladrillo bajo celosía diagonal. Cada barra termina en el marco del paño.
 const y=-.294,v=13.948
 function trama(a,z){
  const w=z-a,x=(a+z)*.5,h=1.416
  b(x,y+.079,v,w,1.94,.209,barro)
  b(x,y+.519,v+.098,w,.047,.109,crema)
  b(x,y+1.039,v,w,.076,.25,marfil)
  b(x,y+2.487,v,w,.115,.274,hueso)
  const paso=d.detalle?.228:.417
  for(const signo of [-1,1]){
   for(let p=-h;p<w;p+=paso){
    const l=Math.max(0,p),r=Math.min(w,p+h)
    if(r-l<.035)continue
    const alto=k=>y+1.063+(signo<0?h-k+p:k-p)
    d.viga(a+l,alto(l),v+.042*signo,a+r,alto(r),v+.042*signo,.055,crema)
   }
  }
 }
 const postes=[-4.112,-2.127,.622,3.226,5.529]
 for(let i=0;i<4;i++)trama(postes[i],postes[i+1])
 for(const [i,u] of postes.entries()){
  b(u,y+.156,v,.493,1.922,.494,hueso)
  b(u,y+1.894,v,.319,1.725,.327,marfil)
  b(u,y+2.757,v,.474,.102,.461,cal)
  if(i&&d.detalle)b(u,y+1.021,v,.492,.081,.501,cal)
 }
 b(-4.942,y+1.061,v-.021,1.498,2.805,.323,marfil)
 b(-4.595,y+.102,v+.075,1.036,1.836,.219,barro)
 b(-4.597,y+.514,v+.188,1.011,.055,.072,crema)
 b(-5.459,y+1.17,v,.781,2.637,.421,cal)
 for(let i=0;i<3;i++)b(-4.675,y+1.606+i*.194,v+.151,.62,.141,.054,pardo)
 for(let i=0;i<14;i++)b(-7.568+.139*i,y+1.47,v,.062,2.075,.093,cacao)
 for(const h of [.433,1.386,1.584,2.447])b(-6.671,y+h,v,1.865,.084,.106,cacao)
 if(d.detalle){
  d.planta('villa-49d-ceramica',0,y,v,0,1,c=>{
   for(let k=0;k<65;k++){
    const x=-4.748+.159*k
    c(x,.52,.124,.014,.951,.055,0xaf664e)
    for(let j=0;j<4;j++)c(x+.08,.138+.251*j,.136,.059,.105,.043,j%2?0xb86c54:0x995b47)
   }
  })
  for(const u of [-5.107,-2.188,.38,3.118,5.26])b(u,y+2.95,v,.029,.602,.039,hierro)
  b(.09,y+2.911,v,10.442,.022,.039,0x896c51)
  d.orientar(...casa,PI*2)
  for(const u of [.861,4.384])for(const h of [1.691,4.399])vano(u,h,7.235,1.884,1.307,2)
  d.orientar(...casa,PI)
 }
 b(-.281,-.592,10.706,13.787,.912,6.07,0xc6afa0)
 for(let i=0;i<6;i++)b(-6.537,-.264-.041*i,13.876+.239*i,1.993,.978-.082*i,.241,pardo)
 for(let i=0;i<10;i++){
  const x=-4.428+i*1.023,t=nivel(x,14.653)+.066
  b(x,t-.117,14.689,1.024,.453,.992,crema)
  d.caja(x,t+.124,14.687,.648,.038,.648,PI*.25,0x978771)
  d.caja(x,t+.145,14.687,.298,.039,.298,PI*.25,0xbc6546)
 }
 b(.16,-.799,15.298,10.342,.625,.329,0x617837)
 b(-6.389,-.509,13.632,1.932,1.248,.894,crema)
 d.orientar()
 for(const [u,z,h] of [[-3.741,15.225,4.358],[-2.104,15.227,4.564],[2.872,15.161,4.632]])
  d.arbol(casa[0]-u,casa[1]-z,h,'palma')
 d.arbol(casa[0]-.171,casa[1]-15.263,1.829,'copa')
}

export const villaCelosia49D=[{
 id:'villa-49d-celosia',n:'Casa de la celosía de rombos',dir:'Carrera 49D entre calles 101 y 102',
 x:-3769.267,z:-1184.957,a:PI-.015,elevacion:-.173,radio:118,fuente,
 ocultar:[casa],pisosJuego:2,alturaJuego:7,dibujar:casaCelosia,
 alcance:'Dos hastiales y cerramiento según foto · número de puerta y fondo pendientes',
 perspectivas:[{vista:'patio',nombre:'Las palmas de la 49D',origen:casa,
  ojo:[-3769.525,1.774,-1180.204],rumbo:PI-.086,inclinacion:.001,campo:67.06,encuadre:.56}]
}]
