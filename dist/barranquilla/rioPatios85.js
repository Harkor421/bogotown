// Las carreras 58, 59 y 59B en torno a la calle 85. Cada frente arranca en un vértice real.
// © colaboradores de OpenStreetMap. Contraste visual y límites en rioPatios85.md.
import {destinoPlanta} from './plantasNorte.js'
import {cota} from './terreno.js'
const {sin,cos,hypot,atan2}=Math
const cal=0xf4f1e7,marfil=0xe2dac5,hueso=0xe0dfdc,arena=0xd6c6b3,crema=0xf0dec7,
 salmon=0xd9ad90,ocre=0xe7cb98,barro=0xa0583d,cedro=0x8c5030,negro=0x30383b,
 vidrio=0x547178,aluminio=0xbcbfba,musgo=0x456a3c,piedra=0xc0b39f

// En el fotomontaje de L’Unique solo usamos el fondo fotografiado.
// Para comparar el lado correcto se acerca la cámara por el mismo
// segmento de observación. La cota de cada ojo se refiere al centro.
const entorno='https://www.arquitecturayconcreto.com/_next/image?q=75&url=https%3A%2F%2Fimages.ctfassets.net%2Fih43ajwqz8od%2F5Yi1FoKnxFi0e7gEZpd1cH%2F329477e19b5254d2bae3cf6ad3065bec%2Frender-lunique-urbanismo.jpg&w=3840'
function compararTecho(t,q,nombre,fraccion,campo){
 const {x,z,h}=q,u=(-1700.417-x)*fraccion,v=(-1275.835-z)*fraccion
 const y=(188.745-cota(x,z)-h)*fraccion
 t.panorama=entorno
 t.perspectivas.push({vista:'entorno',nombre,origen:[x,z],ojo:[x+u,y+h,z+v],
  rumbo:atan2(-u,v),inclinacion:atan2(y,hypot(u,v)),campo})
}

function franja59({c,d}){
 // La esquina del paño gris está cortada por el límite de la toma.
 c(7.295,3.157,-12.332,14.396,.074,24.362,0x92939b)
 for(const x of [.145,14.497])c(x,3.217,-12.342,.141,.204,24.456,cal)
 c(7.294,3.194,-24.483,14.42,.151,.18,cal)
 c(8.448,3.206,-4.473,11.925,.041,8.585,0x858995)
 c(13.698,3.26,-3.594,1.387,.154,6.407,0xadacac)
 if(d.detalle)for(let i=0;i<5;i++)c(3.623+2.147*i,3.234,-4.547,.039,.018,8.219,aluminio)
}

function clara59({c,d,m,r,w}){
 // Solo se distingue con claridad una de las formas oscuras y redondeadas.
 c(6.647,6.062,-7.41,12.993,.117,14.58,0xe2e0dc)
 for(const x of [.15,w-.145])c(x,6.198,-7.412,.123,.238,14.618,cal)
 c(6.577,6.162,-14.698,12.879,.138,.169,cal)
 c(7.896,6.184,-3.573,3.214,.18,3.093,piedra)
 d.tronco(m+7.898,6.881,r-3.572,1.246,1.19,1.253,0x464349)
 d.tronco(m+7.898,7.526,r-3.572,1.247,1.249,.112,negro)
 if(d.detalle){
  d.tronco(m+7.898,7.608,r-3.572,.371,.371,.068,negro)
  for(let j=0;j<3;j++)d.tronco(m+7.898,6.375+j*.357,r-3.572,1.261,1.261,.042,0x716c68)
 }
 c(3.051,6.359,-9.772,1.787,.539,1.545,aluminio)
 c(3.051,6.659,-9.772,1.896,.089,1.66,cal)
}

function tira59({c,d,w}){
 c(2.251,6.302,-4.521,4.05,.116,8.769,0xe0dfdb)
 c(3.654,6.374,-4.516,.711,.051,8.677,0xbcbdc0)
 for(const x of [.24,w-.047])c(x,6.439,-4.57,.137,.271,8.914,cal)
 if(d.detalle)for(let i=0;i<4;i++)c(2.245,6.369,-1.433-2.061*i,3.727,.019,.051,0xbcb9af)
}

function galeria59({c,d,m,r}){
 // El vano oscuro horizontal mira al jardín, en el lado largo de la 762.
 // La salida se limita al espacio entre esta planta y la casa baja.
 const arcilla=0xd59b77,alfeizar=0xf1d1ad
 c(4.249,6.301,-8.284,8.328,.119,16.376,0x969da9)
 c(6.748,6.39,-8.391,2.686,.052,16.188,0xc1c4cb)
 c(4.084,6.393,-11.449,4.237,.057,6.227,0x878f9b)
 for(const x of [.126,8.211]){
  c(x,6.398,-8.342,.18,.302,16.442,alfeizar)
  c(x,6.586,-8.342,.22,.074,16.442,cal)
 }
 c(4.209,6.415,-16.456,8.31,.261,.176,cal)
 c(4.088,6.512,-10.242,2.052,.258,2.51,0xa8bcca)
 c(4.076,6.654,-10.246,2.166,.051,2.657,0xc9d1d4)
 if(d.detalle){
  for(let j=0;j<11;j++)c(1.173+j*.508,6.441,-5.493,.033,.042,9.548,0xbcc3cb)
  for(let j=0;j<4;j++)c(3.293+.523*j,6.703,-10.235,.051,.048,2.612,cal)
 }
 const hueco=(z,y,l,h)=>{
  c(-.212,y,z,.264,h+.187,l+.163,negro)
  c(-.352,y,z,.057,h,l,0x3c4141)
  const n=d.detalle?Math.ceil(l/1.187):2
  for(let j=1;j<n;j++)c(-.405,y,z+l*(j/n-.5),.064,h,.054,0x85766b)
 }
 c(-.087,2.813,-8.332,.327,6.913,16.445,arcilla)
 c(-.719,3.266,-7.539,1.224,.227,14.662,alfeizar)
 c(-.949,5.784,-7.403,1.893,.264,14.234,alfeizar)
 c(-1.721,5.748,-7.41,.239,.49,14.253,arcilla)
 c(-1.115,3.801,-7.417,.241,1.146,14.306,arcilla)
 c(-1.127,4.387,-7.417,.282,.083,14.313,alfeizar)
 for(const z of [-.373,-2.499,-9.164,-12.731,-14.44]){
  c(-.774,4.574,z,1.465,2.487,.23,arcilla)
  c(-.879,1.337,z,.263,3.752,.272,alfeizar)
 }
 for(const [z,w] of [[-1.46,1.655],[-5.88,5.776],[-10.956,2.86],[-13.559,1.073]]){
  hueco(z,4.917,w,1.301)
  hueco(z,1.63,w*.858,1.821)
 }
 c(1.214,4.867,-16.689,1.621,1.612,.188,0x5a4438)
 c(1.233,4.869,-16.827,1.422,1.397,.127,0x333639)
 // Límite interior bajo que rodea el patio arbolado visible en el extremo.
 c(-3.961,.562,-.361,7.157,1.979,.155,0xe4cead)
 c(-3.961,1.576,-.361,7.199,.095,.205,cal)
 for(let j=0;j<11;j++){
  const x=-3.159-j*.417
  d.esfera(m+x,1.066+.114*sin(j*1.36),r-2.055,.805,.811,.979,j%3?0x6b773f:0x93a056)
  if(d.detalle)d.mata(m+x,1.18,r-2.187,.97,j*1.66,0x9caa56)
 }
}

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
 const toma={
  674911422:[franja59,'Borde junto a la calle 85',.241,47],
  674911423:[clara59,'Remate circular y cubiertas del patio',.239,44],
  675202761:[tira59,'Banda junto al techo gris',.159,45],
  675202762:[galeria59,'Galería sobre el patio',.183,45],
  696668454:[null,'Entre las copas y la celosía',.283,35]
 }[q.osm]
 if(toma)compararTecho(t,q,...toma.slice(1))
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
  if(toma?.[0])toma[0]({d,c,w,m,r})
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
  'Un piso del mapa junto al indicio 59-29. Un paño gris en el borde de la vista aérea sugiere el tono. Acceso y fachada por verificar.',[14.1,1.22,0.5],[11,23,18],zocalo85),
 patio({osm:674911423,x:-1542,z:-1349.3,h:6,pisos:0,filas:2,t:crema,ancho:13.19,frentePropio:2,medianeras:[],
  p:[[-9.3,3.7],[2.5,9.6],[9.2,-3.7],[-2.6,-9.6]]},
  '59b-casa-retiro','Casa frente al retiro de la 59B','Carrera 59B cerca de 85-35',
  'En el recorte aéreo se ven una azotea clara y una pieza redonda oscura. Posición y forma aproximadas. Fachada y dos pisos estimados.',[16.7,-1.8,0.17],[-14,24,13],balcon85),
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
  'Frente de 4,34 m y dos niveles del inventario. Franja clara en foto de grupo, sin límite claro con la 762. Vanos y entrada sin comprobar.',[14.05,0.3,0.5],[-6,18,12],angosta),
 patio({osm:675202762,x:-1528.4,z:-1338.9,h:6.24,pisos:2,filas:2,t:salmon,ancho:8.63,frentePropio:1,medianeras:[0,2,3],
  p:[[-9.4,0.2],[5.5,7.6],[9.4,-0.1],[-5.5,-7.5]]},
  '59b-patio-sur','Cuerpo transversal entre las casas','Entre la carrera 59B y la calle 85',
  'Dos plantas, lateral salmón con huecos oscuros hacia el jardín y azotea de dos tonos según la vista aérea. Entrada y distribución pendientes.',[15.58,-0.7,0.45],[8,23,13],terraza)
]

// Las dos casas de la 59 quedan fuera de la foto y se guardan como planta.
function dobleFondo({w,puerta,ventana,alero,c,reja,persiana,jardin,d}){
 puerta(1.164,1.341)
 ventana(3.158,1.742,1.885,1.639,true)
 persiana(5.548,1.757,2.202,2.186,.173,cedro)
 alero(w/2,3.183,w+.067,1.386,cal)
 c(.417,1.22,1.164,.316,3.812,.31,marfil)
 c(4.311,1.22,1.164,.316,3.812,.31,marfil)
 ventana(2.019,4.651,3.241,2.612)
 reja(2.063,3.337,3.557,1.222,negro)
 ventana(5.465,4.691,2.41,1.462)
 alero(2.247,6.006,4.35,1.569,arena)
 c(4.231,4.666,.639,.334,3.046,1.333,marfil)
 jardin(3.152,2.107,1.57)
 if(d.detalle)for(let j=0;j<6;j++)c(4.667+j*.327,4.685,.384,.057,1.808,.166,ocre)
 c(2.249,6.286,-1.762,3.678,.079,3.207,aluminio)
 c(.351,6.291,-8.931,5.313,.079,10.07,0xc0b4a4)
 c(-1.37,6.289,-17.972,11.319,.082,5.931,piedra)
}
function casaVecina({w,puerta,ventana,alero,c,jardin,nivel,d}){
 alero(w/2,3.273,w+.115,1.17)
 for(const x of [.327,6.259,9.15,16.853])c(x,1.191,.903,.318,4.015,.298,marfil)
 ventana(2.863,1.951,4.741,1.784,true)
 puerta(7.714,1.337)
 ventana(13.192,1.883,5.526,1.642)
 c(7.696,3.686,.557,3.299,5.08,.597,0xab8667)
 ventana(2.979,4.665,4.86,1.606)
 ventana(13.093,4.621,6.76,1.802)
 c(7.721,4.658,.876,2.49,1.764,.117,negro)
 c(7.729,4.637,.965,2.287,1.549,.085,vidrio)
 for(let j=0;j<9;j++)c(6.531+.297*j,4.639,1.196,.086,1.991,.244,cedro)
 alero(7.695,5.727,3.287,1.52,aluminio)
 jardin(3.175,5.113,1.479)
 jardin(13.187,6.486,1.58)
 c(8.902,6.267,-8.972,14.527,.048,17.358,0xbab9b1)
 if(d.detalle){
  for(let j=0;j<6;j++)c(11.796+j*.727,6.298,-7.389,.038,.028,12.965,arena)
  c(7.711,nivel(7.711)-.129,1.606,2.725,.492,2.376,piedra,'lavado')
 }
}
function techoPardo({c,w,d,puerta,persiana,ventana,alero,jardin}){
 // Solo el paño de cubierta aparece entre la arboleda y la celosía.
 // Vanos y jardín se estiman con la planta de 15,65 por 8,5 metros.
 c(7.846,6.056,-4.281,15.307,.101,8.143,0x676466)
 c(3.778,6.128,-5.168,6.681,.049,5.624,0x726a66)
 c(10.904,6.128,-3.729,7.497,.046,6.916,0x605f62)
 for(const x of [.25,w-.104])c(x,6.169,-4.292,.199,.247,8.388,piedra)
 if(d.detalle)for(let j=0;j<9;j++)c(1.277+j*1.599,6.159,-4.28,.028,.029,7.977,0x85817e)
 puerta(6.687,1.187)
 ventana(2.97,1.931,4.921,1.562,true)
 persiana(11.969,1.679,6.451,2.586,.144,0x7d776f)
 alero(8.17,3.132,14.727,1.364,piedra)
 for(const x of [1.166,5.781,7.768,14.981])c(x,1.216,1.02,.312,3.718,.296,marfil)
 for(let j=0;j<4;j++)ventana(2.244+j*3.738,4.514,2.969,1.477)
 c(7.86,5.536,.345,14.732,.286,.776,cal)
 jardin(3.399,3.987,1.621)
 if(d.detalle)for(let j=0;j<5;j++)c(4.226+j*.296,4.467,.483,.06,1.923,.186,0x827362)
}
export const rioFondo85=[
 patio({osm:674911862,x:-1612,z:-1336.6,h:6.24,pisos:2,filas:2,t:marfil,ancho:7.16,frentePropio:8,medianeras:[],
  p:[[11.8,-6.6],[4.1,-10.7],[3.4,-9.3],[-1.8,-12.1],[-4.8,-6.4],[-.7,-4.2],[-6,5.7],[-3.7,7],[-5.4,10.1],[.9,13.5]]},
  '59-ala-doble','Casa de fondo escalonado','Carrera 59 entre calles 85 y 86',
  'Dos pisos según el mapa. Frente estrecho y ala posterior en planta. Sin foto atribuible, placa ni alzado comprobado.',[10.08,-1.476,.511],[-16.615,28.112,8.265],dobleFondo),
 patio({osm:674911863,x:-1597.6,z:-1327.9,h:6.24,pisos:2,filas:2,t:hueso,ancho:17.26,frentePropio:5,medianeras:[],
  p:[[3.6,11.9],[11.8,-4.1],[-2.4,-11.3],[-7.9,-.8],[-9,-1.4],[-11.8,4.1]]},
  '59-ala-corta','Casa del costado corto','Carrera 59 entre calles 85 y 86',
  'Planta con entrante lateral y dos pisos en los datos. Acceso, vanos y colores estimados. Falta foto desde la calle.',[12.224,2.165,.448],[10.632,24.914,10.213],casaVecina),
 patio({osm:696668454,x:-1511.1,z:-1179.2,h:6,pisos:0,filas:2,t:0xe5dccb,ancho:15.65,frentePropio:0,medianeras:[],
  p:[[-8.9,.4],[5.2,7.2],[9,-.4],[-5.1,-7.3]]},
  '58-techo-pardo','Techo pardo de la carrera 58','Carrera 58 entre calles 84 y 85',
  'Superficie oscura probable detrás del edificio de la celosía. La cubierta se ve en parte. Sin número de pisos ni foto de frente.',[9.833,-2.179,.392],[12.063,22.106,9.128],techoPardo)
]
