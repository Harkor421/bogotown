// La 59B en el cruce de la 85. Cada frente arranca en un vértice real.
// © colaboradores de OpenStreetMap. Contraste visual y límites en rioPatios85.md.
import {destinoPlanta} from './plantasNorte.js'
import {cota} from './terreno.js'
const {sin,cos,hypot,atan2}=Math
const cal=0xf4f1e7,marfil=0xe2dac5,hueso=0xe0dfdc,arena=0xd6c6b3,crema=0xf0dec7,
 salmon=0xd9ad90,ocre=0xe7cb98,barro=0xa0583d,cedro=0x8c5030,negro=0x30383b,
 vidrio=0x547178,aluminio=0xbcbfba,musgo=0x456a3c,piedra=0xc0b39f

function patio(q,clave,nombre,dir,alcance,calle,altura,decorar){
 const {x,z,h,frentePropio:j,p}=q
 const [a,b]=p[j],[e,f]=p[(j+1)%p.length]
 const w=hypot(a-e,b-f),g=atan2(b-f,e-a),C=cos(g),S=sin(g)
 const punto=(t,d)=>[x+a+t*C+d*S,z+b-t*S+d*C]
 const [distancia,desvio,fraccion]=calle,ojo=punto(w/2+desvio,distancia),mira=punto(w*fraccion,.11)
 const [U,V]=punto(w/2+altura[0],altura[2])
 const t=destinoPlanta(q,'riomar-'+clave,nombre,dir+' · Riomar','https://www.openstreetmap.org/way/'+q.osm,alcance,ojo,mira,[U,altura[1],V])
 t.pisosJuego=q.pisos
 t.elevacion=atan2(cota(...ojo)+1.65-cota(x,z)-h*.476,hypot(ojo[0]-mira[0],ojo[1]-mira[1]))
 const cam=t.perspectivas[0]
 cam.nombre='Cubierta y separación de los muros'
 const D=hypot(U-x,V-z)
 cam.inclinacion=atan2(altura[1]-h*.885,D)
 cam.campo=49
 return {...t,dibujar(d){
  t.dibujar(d)
  d.orientar(x,z,g)
  const m=a*C-b*S,r=a*S+b*C
  const c=(u,y,v,l,H,k,color,acabado)=>d.caja(u+m,y,v+r,l,H,k,0,color,acabado)
  const nivel=u=>cota(...punto(u,.24))-cota(x,z)
  const alero=(u,y,l,f,tono=cal)=>{
   c(u,y,f*.5,l,.137,f,tono)
   c(u,y-.084,f*.47,l-.06,.043,f*.934,arena)
   if(d.detalle)c(u,y-.045,f-.013,l+.039,.106,.051,aluminio)
  }
  const reja=(u,y,l,t,tono=cal)=>{
   c(u,y,t,l,.07,.064,tono);c(u,y+.928,t,l,.069,.069,tono)
   const n=d.detalle?Math.ceil(l/.144):4
   for(let i=0;i<=n;i++)c(u+l*(i/n-.5),y+.459,t,.033,.946,.036,tono)
  }
  function ventana(u,y,l,H=1.38,proteccion=false,tinta=vidrio){
   c(u,y,.059,l+.132,H+.168,.149,negro)
   c(u,y,.138,l,H,.061,tinta)
   c(u,y-H/2-.065,.143,l+.27,.108,.322,cal)
   const n=Math.max(2,Math.ceil(l/.86))
   for(let k=1;k<n;k++)c(u+l*(k/n-.5),y,.186,.046,H,.046,aluminio)
   c(u,y+H*.279,.18,l,.038,.075,cal)
   if(!d.detalle)return
   for(const s of [-1,1])c(u+l*.499*s,y,.172,.039,H+.02,.051,cal)
   if(proteccion)reja(u,y-.49,l+.053,.276,negro)
  }
  function puerta(u,l=1,tono=cedro){
   const base=nivel(u)+.147
   c(u,base+1.074,.054,l+.199,2.316,.16,negro)
   c(u,base+1.06,.137,l,2.116,.118,tono)
   c(u,base-.23,.307,l+.317,.46,.639,piedra,'lavado')
   if(!d.detalle)return
   for(let k=0;k<7;k++)c(u,base+.208+k*.286,.21,l-.025,.016,.039,negro)
   c(u-.32*l,base+1.08,.253,.033,.566,.091,aluminio)
   c(u+l*.333,base+1.381,.222,l*.137,1.15,.052,vidrio)
  }
  function jardin(u,l,v){
   const y=nivel(u)
   c(u,y-.103,v,l,.876,.499,barro)
   c(u,y+.314,v,l+.071,.098,.558,cal)
   c(u,y+.429,v,l-.09,.262,.403,musgo)
   if(d.detalle)for(let i=.19;i<l-.1;i+=.326)
    d.redondo(m+u-l*.5+i,y+.588+.067*sin(i*8),r+v,.215,.239+.085*cos(i*5),.216,i%1<.42?0x668343:0x527235)
  }
  function persiana(u,y,l,H,t,tono){
   c(u,y,.094,l,H,.163,negro)
   const n=d.detalle?Math.ceil(H/.114):4
   for(let i=0;i<n;i++)c(u,y+((i+.5)/n-.5)*H,t,l-.043,H/n*.81,.122,tono)
  }
  c(w/2,-.166,.041,w,.847,.116,piedra)
  c(w/2,h-.115,.05,w+.024,.215,.188,cal)
  decorar({d,c,w,ventana,puerta,alero,persiana,reja,jardin,nivel})
  d.orientar()
 }}
}

function zocalo85({c,w,ventana,puerta,jardin,persiana,alero}){
 alero(w*.5,2.86,w+.31,1.48)
 for(const x of [.22,4.43,8.4,w-.22])c(x,.899,1.19,.237,3.69,.286,cal)
 puerta(6.875,1.32)
 persiana(5.18,1.57,.9,1.48,.198,ocre)
 ventana(2.33,1.692,3.12,1.47,true)
 jardin(2.27,3.68,1.586)
 persiana(11.594,1.046,5.192,2.664,.181,arena)
}

function balcon85({c,w,ventana,puerta,reja,jardin,alero}){
 alero(5.19,2.707,9.91,1.311)
 reja(5.16,2.858,9.716,1.216,negro)
 for(const x of [1.77,5.191,8.511]){
  ventana(x,4.285,2.171,1.96)
  c(x-1.437,1.052,1.09,.223,3.18,.226,cal)
 }
 puerta(1.78,1.16)
 ventana(5.218,1.097,2.447,1.429,true)
 ventana(8.523,1.12,2.083)
 jardin(6.86,5.91,1.657)
 alero(w*.5,5.808,w+.11,.782)
 for(let k=0;k<9;k++)c(10.675+k*.262,2.708,.251,.104,5.912,.389,k%2?barro:ocre)
}

function altoPatio({ventana,puerta,alero,c,w,jardin}){
 alero(w*.43,3.052,w*.829,.578)
 for(let j=0;j<4;j++){
  const u=1.641+3.394*j
  ventana(u,4.594,1.831,1.437)
  if(j===1)puerta(u,1.046)
  else ventana(u,1.438,1.815,1.185,j===2)
  c(u-.968,4.604,.126,.136,1.881,.34,cal)
 }
 jardin(10,5.301,.733)
}
function cortina({w,persiana,alero,c}){
 alero(w/2,3.014,w+.072,.656,piedra)
 persiana(w*.355,1.532,3.48,1.195,.192,aluminio)
 c(w*.824,1.016,.156,1.378,2.278,.175,negro)
 c(w*.741,1.211,.267,.063,.405,.056,cal)
}

function esquina({c,w,ventana,puerta,jardin,alero,persiana}){
 puerta(1.383,1.118,negro)
 persiana(2.624,1.688,.761,1.71,.178,cedro)
 ventana(5.452,1.756,3.07,1.098,true)
 alero(3.956,2.772,7.803,.964)
 for(const x of [1.41,4.024,6.846])ventana(x,4.403,1.816,1.324)
 c(w*.491,5.483,.196,w,.66,.431,cal)
 jardin(4.888,3.018,.687)
}

function rejillas({w,persiana,c,alero}){
 for(const x of [w*.31,w*.68])persiana(x,1.75,w*.3,.781,.158,barro)
 c(w/2,.21,.092,w-.24,.785,.171,arena)
 alero(w*.5,2.583,w+.021,.38)
}
function frente32({w,puerta,ventana,jardin,alero,c}){
 puerta(1.115,1.284)
 ventana(3.353,1.623,1.978,1.297,true)
 alero(w/2,2.764,w+.236,1.142)
 jardin(3.478,2.308,1.173)
 c(2.008,1.222,.832,.158,2.842,.142,cedro)
}
function celosia({w,puerta,ventana,alero,c,d}){
 puerta(5.456,1.079,barro)
 ventana(2.133,1.626,2.815,1.242)
 alero(w/2,2.79,w+.081,.873)
 const n=d.detalle?11:6
 for(let j=0;j<n;j++)c(.682+j*2.96/(n-1),1.543,.507,.085,2.194,.206,ocre)
}
function angosta({w,puerta,alero,reja,ventana,c}){
 puerta(1.09,1.07)
 ventana(2.979,1.381,1.425,1.437,true)
 alero(w/2,2.699,w+.163,.882)
 reja(w/2,2.818,w-.101,.761)
 ventana(w/2,4.146,2.863,2.108)
 alero(w/2,5.863,w+.254,.74)
 for(const u of [.211,w-.211])c(u,1.051,.676,.204,3.081,.204,cal)
}
function terraza({w,puerta,ventana,alero,jardin,c,reja}){
 puerta(2.13,1.221)
 ventana(5.64,1.532,3.506,1.425,true)
 alero(4.374,2.874,w-.129,1.674)
 ventana(2.017,4.341,2.01,1.478)
 ventana(5.703,4.495,2.928,1.948)
 reja(5.724,3.022,4.788,1.543,cal)
 for(const x of [3.334,8.111])c(x,2.936,1.494,.196,6.138,.212,marfil)
 alero(5.701,5.985,5.562,1.822,cal)
 jardin(5.739,4.177,1.874)
}

export const rioPatios85=[
 patio({osm:674911422,x:-1541.9,z:-1324,h:3.12,pisos:1,filas:1,t:arena,ancho:14.76,frentePropio:1,medianeras:[],
  p:[[-14.4,-0.5],[6.4,12.8],[14.4,0.4],[-6.4,-12.9]]},
  '59-29-85','Frente ancho de la calle 85','Calle 85 cerca de 59-29',
  'El punto de nomenclatura del 59-29 cae en el extremo del frente más cercano a la calle. Una planta según el inventario. Acceso y cubierta estimados.',[14.1,1.22,0.5],[11,23,18],zocalo85),
 patio({osm:674911423,x:-1542,z:-1349.3,h:6,pisos:0,filas:2,t:crema,ancho:13.19,frentePropio:2,medianeras:[],
  p:[[-9.3,3.7],[2.5,9.6],[9.2,-3.7],[-2.6,-9.6]]},
  '59b-casa-retiro','Casa frente al retiro de la 59B','Carrera 59B cerca de 85-35',
  'Volumen rectangular en el costado impar. Frente probable por la orientación y la placa próxima. Dos niveles estimados sin foto propia.',[16.7,-1.8,0.17],[-14,24,13],balcon85),
 patio({osm:675202755,x:-1520.5,z:-1400.6,h:3.33,pisos:0,filas:1,t:hueso,ancho:6.75,frentePropio:2,medianeras:[0,1],
  p:[[-4.2,0.7],[1.9,3.7],[4.1,-0.7],[-1.9,-3.8]]},
  '59b-patio-corto','Pieza baja detrás del 85-32','Interior de la cuadra de la 59B',
  'Cuerpo bajo con separación pequeña hacia el sur. Aperturas interpretadas desde el patio posterior. Sin placa, altura ni uso confirmados.',[5.1,-0.8,0.54],[6,15,8],cortina),
 patio({osm:675202756,x:-1522,z:-1391.1,h:6,pisos:0,filas:2,t:ocre,ancho:8.36,frentePropio:2,medianeras:[3,4,5,6,7,8],
  p:[[-5,-1.3],[-5.8,-1.7],[-8,2.9],[-0.5,6.6],[0.2,5.2],[3.4,6.7],[5.6,2.2],[2.6,0.7],[5,-4.3],[-1.9,-7.6]]},
  '59b-recorte','Frente con dos retranqueos','Carrera 59B entre 85-32 y 85-48',
  'Se conservan los diez lados de la planta. Vista aérea parcial con colores claros junto a los tejados vecinos. División de paños y dos plantas estimadas.',[16.1,-1.51,0.38],[-7,23,15],esquina),
 patio({osm:675202757,x:-1516,z:-1394.8,h:3.33,pisos:0,filas:1,t:cal,ancho:4.61,frentePropio:4,medianeras:[0,1,2,5],
  p:[[-1.7,-1.8],[-0.3,-1.1],[-3.1,4.3],[-0.4,5.7],[4.4,-3.6],[0.3,-5.7]]},
  '59b-ala-patio','Pieza angosta en ele','Interior de la cuadra de la 59B',
  'El entrante posterior se conserva en la planta. Rejillas y alero estimados. No se conoce su relación con las viviendas contiguas.',[5.78,1.2,0.27],[3,15,8],rejillas),
 patio({osm:675202758,x:-1521.2,z:-1382.9,h:3.33,pisos:0,filas:1,t:cal,ancho:5.05,frentePropio:5,medianeras:[1,2,3,4],
  p:[[1.3,3.1],[3.3,-0.8],[-0.3,-2.6],[-1.2,-0.8],[-2.1,-1.3],[-3.2,0.8]]},
  '59b-85-32','Cuerpo bajo junto al 85-32','Carrera 59B cerca de 85-32',
  'El punto 85-32 se alinea con este costado. Posición de acceso y cerramiento estimadas. No se infiere propiedad compartida.',[13.1,-0.84,0.48],[4,14,9],frente32),
 patio({osm:675202759,x:-1514.1,z:-1381.7,h:3.33,pisos:0,filas:1,t:marfil,ancho:6.84,frentePropio:5,medianeras:[1,3,4],
  p:[[1.4,4.7],[4.7,-1.7],[-0.9,-4.5],[-2.4,-1.7],[-2.9,-1.9],[-4.7,1.6]]},
  '59b-85-pareja','Frente de seis lados','Carrera 59B entre 85-12 y 85-32',
  'El retiro deja paso junto al cuerpo del 85-32. Los árboles dificultan resolver la cubierta. Puerta y ventanas estimadas.',[13.5,1.94,0.76],[-4,15,8],celosia),
 patio({osm:675202760,x:-1506.6,z:-1387.4,h:6.24,pisos:2,filas:2,t:hueso,ancho:13.46,frentePropio:4,medianeras:[0,1,2,3],
  p:[[-7.9,0.6],[-2.8,3.3],[-1.3,0.4],[5.5,3.9],[7.9,-0.7],[-4.1,-6.8]]},
  '59b-85-fondo','Ala de dos pisos detrás de la esquina','Fondo de la carrera 59B con calle 85',
  'La proyección cae junto al borde inferior de la vista aérea, sin poder aislar esta cubierta. Se conservan los dos pisos del inventario. Fachadas interiores y separación de cubiertas pendientes.',[7.93,-1.78,0.38],[9,20,14],altoPatio),
 patio({osm:675202761,x:-1526.7,z:-1348.2,h:6.24,pisos:2,filas:2,t:arena,ancho:4.34,frentePropio:2,medianeras:[0],
  p:[[-4,3.1],[-0.1,5],[4,-3.1],[0.1,-5]]},
  '59b-nueve','Pieza angosta del costado impar','Carrera 59B cerca de 85-9',
  'Frente de 4,34 m al lado de la entrada al patio. Dos pisos en la planta distrital, vanos y antejardín estimados.',[14.05,0.3,0.5],[-6,18,12],angosta),
 patio({osm:675202762,x:-1528.4,z:-1338.9,h:6.24,pisos:2,filas:2,t:salmon,ancho:8.63,frentePropio:1,medianeras:[2],
  p:[[-9.4,0.2],[5.5,7.6],[9.4,-0.1],[-5.5,-7.5]]},
  '59b-patio-sur','Cuerpo transversal entre las casas','Entre la carrera 59B y la calle 85',
  'El cuerpo de dos pisos conserva su planta alargada y el retiro hacia la calle. El giro identifica un frente probable. Acceso y ritmo de fachada por verificar.',[15.58,-0.7,0.45],[8,23,13],terraza)
]
