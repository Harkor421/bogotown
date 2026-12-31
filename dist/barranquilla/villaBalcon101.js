// Calle 101 entre la carrera 50 y la 51B. Contornos de © colaboradores
// de OpenStreetMap, ODbL. Ajuste del frente en villaBalcon101.md.
import {casa} from './villaCasas49C.js'

const {PI,sin,cos,atan2,hypot}=Math
const crema=0xede2c7,moldura=0xfbf8e9,zocalo=0xc6b598,roble=0x6d3521,
 nogal=0x421d13,forja=0x514536,bronce=0x796448,vidrio=0x263237,verde=0x186759
const giro=atan2(13.7,6.7)
const sitio=(u,v)=>[-3594.1+cos(giro)*u+sin(giro)*v,-1301.2-sin(giro)*u+cos(giro)*v]

function balcon({d,u,v,caja:b,barra,suelo}){
 const x=5.647
 // Portones de dos hojas con marco y tablas rehundidas.
 b(7.612,.349,.083,15.242,.704,.18,zocalo)
 for(const m of [8.178,11.419]){
  b(m,1.937,.066,3.041,2.67,.167,moldura)
  b(m,1.932,.142,2.892,2.525,.077,nogal)
  for(const s of [-1,1]){
   b(m+.71*s,1.933,.196,1.386,2.458,.06,roble)
   if(d.detalle){
    for(let k=-3;k<=3;k++)b(m+.71*s+k*.18,1.941,.237,.164,2.269,.036,k%2?0x7a3e26:roble)
    for(const h of [.867,2.02,2.99])b(m+.71*s,h,.269,1.392,.097,.074,0x5e2c20)
    b(m+s*.108,1.987,.296,.036,.281,.069,bronce)
   }
  }
 }
 for(const m of [6.551,9.754,12.939]){
  b(m,1.933,.195,.215,2.741,.523,crema)
  if(d.detalle){
   b(m,2.681,.559,.065,.22,.105,forja)
   b(m,2.793,.604,.158,.133,.149,0xe9c796)
   b(m,2.912,.615,.187,.086,.19,forja)
  }
 }
 // Vanos con dintel de arco rebajado.
 function arco(m,h,w,l,k){
  const puntos=[]
  for(let i=0;i<=16;i++){
   const a=PI*i/16
   puntos.push([m+w*.5*cos(a),h+l+w*.202*sin(a),.213])
  }
  b(m,h+.5*l,.096,w,l,.173,k)
  d.superficie(u+m,h+l,v+.18,'Calle 101 · luneto',T=>{
   const p=new T.Shape()
   for(const [i,[a,y]] of puntos.entries())p[i?'lineTo':'moveTo'](a-m,y-h-l)
   p.closePath()
   return {geometria:new T.ExtrudeGeometry(p,{bevelEnabled:false,depth:.012})}
  },k)
  if(!d.detalle)return
  for(let i=1;i<=16;i++)barra(...puntos[i-1],...puntos[i],.044,moldura)
  for(const s of [-1,1])b(m+w*.5*s,h+l*.5,.216,.079,l,.075,moldura)
  for(let i=-3;i<=3;i++){
   const y=l+.202*w*Math.sqrt(1-(i/4)**2)
   b(m+w*i/8,h+y*.5,.232,.029,y,.037,forja)
  }
 }
 arco(2.773,1.252,2.164,.976,vidrio)
 for(const m of [4.498,6.771])arco(m,3.614,.738,1.487,vidrio)
 // Una espiral en cada extremo de los adornos de herrería.
 function roleo(m,h,z,r,s){
  let a=m+s*r,y=h
  for(let j=1;j<=14;j++){
   const t=1.654*PI*j/14,R=r*(1-.77*j/14)
   const i=m+s*R*cos(t),k=h+R*sin(t)
   barra(a,y,z,i,k,z,.012,forja)
   a=i;y=k
  }
 }
 b(1.946,4.922,.264,3.89,3.245,.534,crema)
 b(1.946,3.285,.234,3.95,.147,.704,moldura)
 b(x,1.958,.105,1.317,2.582,.158,nogal)
 b(x,4.492,.087,1.131,2.183,.144,roble)
 for(const m of [x-.691,x+.691])b(m,1.951,.13,.127,2.587,.292,crema)
 if(d.detalle)for(let j=0;j<4;j++)for(const s of [-1,1])roleo(x+s*.22,1.021+j*.539,.229,.207,s)
 // La misma directriz da forma a la visera, la losa y las dos barandas.
 const borde=a=>[x+1.587*sin(a),.534+1.346*cos(a)]
 for(let i=0;i<16;i++){
  const [m,r]=borde(-PI*.5+PI*i/16),[n,t]=borde(-PI*.5+PI*(i+1)/16)
  const a=atan2(r-t,n-m),l=hypot(n-m,t-r)
  for(const [h,k] of [[3.388,.228],[6.225,.924]]){
   b((m+n)*.5,h,(r+t)*.5,l+.018,k,.157,crema,a)
   if(d.detalle)b((m+n)*.5,h-k*.46,(r+t)*.5,l+.018,.046,.209,moldura,a)
  }
  for(const h of [3.526,4.262])barra(m,h,r,n,h,t,.032,forja)
  barra(m,3.519,r,m,4.255,r,.016,forja)
  if(d.detalle){
   const m0=(m+n)*.5,r0=(r+t)*.5
   for(const s of [-1,1]){
    barra(m,3.899,r,m0,3.899+s*.311,r0,.011,forja)
    barra(m0,3.899+s*.311,r0,n,3.899,t,.011,forja)
   }
  }
 }
 for(const h of [3.311,5.812]){
  d.superficie(u+x,h,v,'Calle 101 · balcón curvo',T=>{
   const s=new T.Shape()
   s.moveTo(-1.587,0)
   for(let i=0;i<=16;i++){
    const [a,z]=borde(-PI*.5+PI*i/16)
    s.lineTo(a-x,-z)
   }
   s.lineTo(1.587,0);s.closePath()
   return {geometria:new T.ExtrudeGeometry(s,{depth:.148,bevelEnabled:false}).rotateX(-PI*.5)}
  },moldura)
 }
 for(const s of [-1,1]){
  const i=u+x+1.115*s
  d.tronco(i,4.595,v+1.361,.142,.142,2.529,moldura)
  for(const y of [3.398,5.768])d.tronco(i,y,v+1.361,.192,.192,.139,crema)
 }
 // La ventana superior del garaje tiene toldo verde y fleco.
 b(10.603,4.904,.217,8.029,3.217,.44,crema)
 b(10.604,3.299,.217,8.036,.088,.529,moldura)
 b(11.458,4.891,.482,2.414,1.358,.194,vidrio)
 if(d.detalle)for(let i=-7;i<=7;i++)b(11.458+i*.148,4.889,.614,.028,1.357,.047,forja)
 b(11.448,5.56,.754,2.845,.162,.954,verde)
 for(let k=0;k<6;k++){
  const a=k*PI/12
  b(11.448,5.357+.304*cos(a),1.206+.309*sin(a),2.835,.101,.108,k<3?0x258478:verde)
 }
 b(11.448,5.229,1.508,2.857,.238,.058,0x12594e)
 if(d.detalle)for(let i=-7;i<=7;i++)b(11.448+i*.186,5.412,1.5,.013,.271,.048,0x368b7f)
 // Jardín, paso peatonal y rampa hasta el andén.
 suelo(9.899,.649,2.329,6.247,4.531,true)
 suelo(5.811,.639,2.424,1.511,4.812,true)
 for(let j=0;j<3;j++)b(9.898,.497-.046*j,4.691+.241*j,6.427,.171,.277,zocalo)
 for(const [m,w] of [[2.52,4.86],[14.143,1.886]]){
  b(m,.268,2.483,w,.451,4.55,0x466533)
  for(let k=0;k<6;k++){
   const a=m+(k-2.5)*w*.155
   d.esfera(u+a,.817,v+2.224,.472,.41,.482,0x3a5f28)
   if(d.detalle&&k%2===0)d.racimo(u+a,1.081,v+2.489,.262,.371,0xee9229)
  }
 }
 const L=4.884
 for(const m of [.161,5.004,6.729,15.103]){
  b(m,1.865,L,.362,3.53,.44,moldura)
  for(const h of [.588,3.482,3.607])b(m,h,L,.442,.092,.522,crema)
  if(d.detalle)b(m,1.971,L+.223,.208,2.561,.026,0xe1d7c2)
 }
 for(const [m,w,bajo] of [[2.58,4.55,.604],[5.866,1.353,.627],[10.91,8.013,.613]]){
  const puerta=w<2,corredera=w>6
  for(const y of [bajo,puerta?2.741:3.136])b(m,y,L,w,.065,.08,forja)
  for(const s of [-1,1])b(m+s*w*.491,1.864,L,.047,2.556,.096,forja)
  if(puerta){
   if(d.detalle)for(let j=0;j<4;j++)for(const s of [-1,1])roleo(m+s*.289,.898+j*.509,L,.238,s)
   continue
  }
  if(corredera)b(m,.883,L,w,.478,.106,bronce)
  const n=Math.ceil(w/(d.detalle ? .212:.416))
  for(let i=1;i<n;i++)b(m+(i/n-.5)*w,1.89,L,.042,2.477,.061,forja)
  if(d.detalle)b(m,2.996,L,w,.034,.061,bronce)
 }
 b(6.727,2.139,L+.263,.191,.323,.089,0x465359)
 b(6.729,2.219,L+.321,.119,.089,.035,0xabb7b6)
 d.orientar()
 for(const [m,k,h] of [[1.535,3.556,5.749],[14.277,3.212,6.352]])d.arbol(...sitio(m,k),h,'palma')
}

export const villaBalcon101=[
 casa({x:-3597.2,z:-1311.2,h:6.24,filas:2,pisos:2,t:0xefe4ce,ancho:15.25,frentePropio:0,portada:true,
  p:[[3.1,10],[9.8,-3.7],[-2.9,-9.9],[-9.7,3.8]]},
  '101-balcon','Casa del balcón curvo','Calle 101 #50-29 · Villa Santos',
  'https://images.ciencuadras.com/eyJidWNrZXQiOiJjaWVuY3VhZHJhcy1wcm9kLWltYWdlcy1jYyIsImtleSI6ImlubXVlYmxlcy9pbWFnZXMvMzkxMjQ0MS9hZGRmZWZfXzE3OTIwNzM1NDM4N19wbGFuYS5qcGVnIiwiZWRpdHMiOnsicmVzaXplIjp7IndpZHRoIjo0MDAsImhlaWdodCI6MjAwLCJmaXQiOiJjb3ZlciJ9fX0%3D',
  'Asociación probable por placa y dos avisos con el mismo texto. Frente crema, balcón curvo, rejas, toldo verde, jardín y dos puertas de garaje visibles. Remate y fondo estimados.',
  [-3580.823,-1303.195],[-3585.3,22.979,-1297.592],4.87,1,balcon,[
   ["toldo","Balcones y reja de entrada",7.26,2.138,13.048,7.495,0.13,-0.0766,33.586],
   ["forja","Forja del balcón",5.221,3.098,7.827,5.593,1.524,-0.214,45]
  ]),
 casa({x:-3600.4,z:-1296.5,h:6.24,filas:2,pisos:2,t:0xe7c7a1,ancho:11.19,frentePropio:0,
  p:[[3.4,7.7],[8,-2.5],[-3.4,-7.6],[-8,2.6]]},
  'esquina-50-101','Esquina de la 50 y la 101','Carrera 50 · esquina con calle 101',
  'https://www.openstreetmap.org/way/677170756',
  'Planta de dos niveles. La dirección 101-16 figura cerca de este extremo de la manzana. Accesos y ventanas estimados.',
  [-3587.106,-1290.475],[-3583.171,22.979,-1296.38],3.49,-1),
 casa({x:-3612.2,z:-1298.5,h:6.24,filas:2,pisos:2,t:0xdbd7c8,ancho:7.79,frentePropio:3,medianeras:[0],
  p:[[0.1,9.2],[7,-6],[-0.2,-9.2],[-7,6]]},
  'retiro-50-101','Costado de la 50','Carrera 50 entre 101 y 101B',
  'https://www.openstreetmap.org/way/677170757',
  'Planta contigua a la esquina, con un frente estrecho. Se estiman las aberturas, el material y el ingreso.',
  [-3619.517,-1282.321],[-3625.931,22.979,-1285.124],3.86,1),
 casa({x:-3614.6,z:-1327.8,h:6,filas:2,pisos:0,t:0xdfc4aa,ancho:17.54,frentePropio:1,
  p:[[10.5,-4.8],[-3.2,-11.1],[-10.6,4.8],[3.2,11.1]]},
  '101b-dos','Casa de la 101B','Calle 101B entre 50 y 51B',
  'https://www.openstreetmap.org/way/677170754',
  'Frente sobre la 101B. Los huecos, la ubicación de la puerta y el color son provisionales.',
  [-3633.612,-1336.587],[-3633.057,22.739,-1328.608],6.01,-1),
 casa({x:-3589.2,z:-1337.9,h:6,filas:2,pisos:0,t:0xe4dacc,ancho:16.47,frentePropio:0,
  p:[[6.1,11.8],[12.9,-3.2],[-6.1,-11.7],[-12.9,3.3]]},
  '101-50-49','Casa junto a la 51B','Calle 101 #50-49 · ubicación probable',
  'https://www.openstreetmap.org/way/677170751',
  'La referencia catastral apunta al antejardín. Volumen y acceso a partir de la planta, sin foto de la fachada.',
  [-3568.68,-1328.604],[-3573.947,22.739,-1323.306],6.59,1),
]

const casa29=villaBalcon101[0]
casa29.solidos=[[...sitio(.069,4.722),...sitio(15.17,4.722),...sitio(15.17,5.026),...sitio(.069,5.026)]]
casa29.altosSolidos=[3.586]
