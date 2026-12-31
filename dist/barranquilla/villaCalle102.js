// Calle 102 y cuadras contiguas, Villa Santos. Plantas y pisos de
// © colaboradores de OpenStreetMap. Los alzados siguen sin foto de frente.
import {destinoPlanta} from './plantasNorte.js'
import {cota} from './terreno.js'

const {atan2,hypot,cos,sin,min,max}=Math
const cal=0xeee9de,piedra=0xb7ac9c,vidrio=0x496971,hierro=0x444f4d
const nomenclatura='https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/105'
const tienda='https://www.google.com/maps/search/?api=1&query=Mompox+Desing&query_place_id=ChIJm8kasD4t9I4Rjl2znU2Xg9s'
const casaDos='https://www.realtor.com/international/co/street-102-49e-49-unit-casa-2-barranquilla-atlantico-310097280602/'

// El eje depende del lado que da a la vía, no de la caja envolvente.
// El suelo varía hasta seis décimas en el retiro de la 101C.
export function entrada(d,q,l,s){
 const i=q.frentePropio,[x,z]=q.p[i],[m,n]=q.p[(i+1)%q.p.length]
 const w=hypot(m-x,n-z),a=atan2(z-n,m-x),C=cos(a),S=sin(a)
 const u=(x+m)*.5*C-(z+n)*.5*S,v=(x+m)*.5*S+(z+n)*.5*C
 const nivel=(t,f)=>cota(q.x+(u+t)*C+(v+f)*S,q.z-(u+t)*S+(v+f)*C)-cota(q.x,q.z)
 const b=(t,y,r,an,h,p,c)=>d.caja(u+t,y,v+r,an,h,p,0,c)
 d.orientar(q.x,q.z,a)
 const estrecho=w<9,ancho=w>16
 const porton=s*(estrecho?.217:.274)*w,puerta=-s*(estrecho?.245:.057)*w
 const garaje=min(w*.416,ancho?4.754:3.262),alto=nivel(porton,.1),umbral=nivel(puerta,.2)+.105
 b(0,q.h-.062,.041,w,.275,.182,cal)
 b(0,-.247,.02,w,1.557,.137,piedra)
 b(porton,1.197+alto,.094,garaje,2.574,.199,hierro)
 b(puerta,1.208+umbral,.078,1.704,2.557,.196,piedra)
 b(puerta,1.186+umbral,.177,1.352,2.381,.081,vidrio)
 b(puerta,umbral-.184,.347,1.707,.373,.658,cal)
 b(puerta,2.68+umbral,.469,2.249,.187,.953,cal)
 if(d.detalle){
  if(s===1)for(let j=0;j<13;j++)b(porton,alto+.116+.186*j,.21,garaje-.132,.131,.067,0x797a70)
  else{
   d.verja(u+porton,alto+1.243,v+.227,garaje-.146,2.38,.048,0,0xb8b5a9)
   for(const h of [.11,1.019,2.363])b(porton,alto+h,.252,garaje-.079,.073,.038,piedra)
  }
  b(puerta,umbral+1.158,.231,.051,2.317,.044,cal)
  for(const k of [-1,1])b(puerta+.127*k,1.228+umbral,.269,.037,.573,.052,piedra)
  d.adoquin(u+puerta,v+l*.5,1.615,l,0xcdbfa9)
  d.adoquin(u+porton,v+l*.5,garaje+.094,l,0xb5b0a4)
 }
 const paño=(t,y,an,h,c)=>{
  b(t,y,.098,an,h,.193,c)
  b(t,y-h*.5,.149,an+.152,.091,.317,cal)
  if(d.detalle){
   for(const e of [-.49,0,.49])b(t+an*e,y,.215,.044,h,.046,cal)
   b(t,y+h*.31,.217,an,.055,.037,cal)
  }
 }
 if(estrecho&&q.filas===1){
  const t=-s*w*.024
  b(t,1.277,.066,.298,2.879,.148,piedra)
  b(t,2.911,.315,w-.087,.184,.727,q.t)
  if(d.detalle){
   b(t,1.796,.189,.208,.305,.117,hierro)
   b(t,1.781,.257,.171,.167,.059,0xf5dfb1)
  }
 }
 if(!estrecho){
  const t=-w*.32*s,an=min(3.72,w*.239),retiro=min(.738,l*.318)
  paño(t,1.653+nivel(t,0),an,1.478,vidrio)
  const tierra=nivel(t,retiro)+.387
  b(t,tierra-.329,retiro,an,.597,retiro*1.32,piedra)
  b(t,tierra,retiro,an+.116,.095,retiro*1.451,cal)
  if(d.detalle)for(const k of [-1,0,1])d.mata(u+t+k*an*.324,tierra+.053,v+retiro,.714+.117*k,k,0x4a6a40)
  else b(t,tierra+.239,retiro,an-.084,.397,retiro*1.184,0x4e6940)
 }
 // Los dos vanos extremos se ajustan a los frentes de 8 a 22 m.
 const huecos=estrecho?2:ancho?4:3
 for(let j=1;j<q.filas;j++){
  const y=q.h*j/q.filas,r=w/huecos
  b(0,y+.123,.103,w,.185,.241,cal)
  for(let k=0;k<huecos;k++){
   const t=(k+.5)*r-w*.5,mirador=s<0?k===huecos-1:k===0
   if(!mirador){
    paño(t,y+1.684,r*.556,1.493,k%2?vidrio:0x52676d)
    if(d.detalle)b(t,y+2.535,.217,r*.619,.144,.542,cal)
    continue
   }
   const p=min(.917,l*.26),an=r*.821
   paño(t,y+1.462,an-.211,2.316,vidrio)
   b(t,y+.191,p*.5,an,.236,p,cal)
   b(t,y+1.284,p-.036,an,.055,.079,hierro)
   for(const e of [-1,1])b(t+an*.491*e,y+.769,p*.5,.072,1.052,p,piedra)
   if(d.detalle&&s<0)d.cristalClaro(u+t,y+.795,v+p-.066,an-.173,.927,.057,0x658993)
   else if(d.detalle)d.verja(u+t,y+.781,v+p-.054,an-.123,.942,.043,0,hierro)
   else b(t,y+.793,p-.054,an-.107,.916,.047,0x828780)
  }
 }
 d.orientar()
}

// Dos cubiertas parciales en la foto 191654387. La cámara ve el patio
// desde arriba. Ni las placas ni las puertas se leen en la imagen.
function voladizo(T){
 const curva=new T.Shape()
 for(let i=0;i<=18;i++){
  const u=i/9-1
  curva[i?'lineTo':'moveTo'](u*2.421,.58*(1-u*u))
 }
 for(let i=18;i>=0;i--){
  const u=i/9-1
  curva.lineTo(u*2.421,.58*(1-u*u)-.077)
 }
 curva.closePath()
 return {geometria:new T.ExtrudeGeometry(curva,{depth:2.376,bevelEnabled:false})}
}
function cubiertas(d,q,oriente){
 d.orientar(q.x,q.z,-.433)
 const b=(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
 const franja=0xb5b8ae,pizarra=0x717d7c
 b(0,9.389,0,17.359,.056,13.121,oriente?0x697472:0xacafa7)
 for(let j=-1;j<=1;j++){
  const z=j*4.089
  b(-.046,9.446,z,17.224,.084,.193,cal)
  if(d.detalle)for(let k=-7;k<=7;k++)
   b(-.041,9.423,z+.242*k,17.159,.026,.034,franja)
 }
 b(oriente?-4.436:4.436,9.453,0,.254,.077,13.179,cal)
 if(oriente){
  // Remate oscuro en el extremo de la cubierta junto a Soho.
  b(-8.638,9.272,.074,.504,.298,13.154,pizarra)
  b(-8.656,9.449,.074,.364,.124,13.121,cal)
 }else{
  // La cota del toldo y la asociación a esta esquina son tentativas.
  const x=6.286,y=8.766
  d.superficie(x,y,6.624,'Toldo rojo del patio',voladizo,0x993533)
  for(const s of [-1,1]){
   b(x+s*2.383,7.531,8.915,.074,2.498,.082,cal)
   b(x+s*2.383,8.724,7.844,.087,.081,2.341,cal)
   b(x+s*2.361,6.906,7.816,.054,.859,2.267,franja)
  }
  b(x,6.373,7.752,4.885,.216,2.527,cal)
  b(x,6.914,8.903,4.792,.92,.065,vidrio)
  b(x,7.388,8.906,4.918,.066,.087,cal)
  if(d.detalle)for(let j=-3;j<=3;j++)b(x+j*.701,6.931,8.943,.035,.891,.034,cal)
 }
 d.orientar()
}

function tramo(id,n,dir,fuente,nota,q,calle,frente,aerea,l,s){
 const base=destinoPlanta(q,'villa-'+id,n,dir,fuente,nota+'. Fachada estimada sin foto de calle.',calle,frente,aerea)
 const patio=id==='102-junto-soho'||id==='103-tres'
 return {...base,dibujar(d){
  base.dibujar(d)
  entrada(d,q,l,s)
  if(patio)cubiertas(d,q,id==='102-junto-soho')
 }}
}

export const villaCalle102=[
 tramo('49e-32','Frente angosto de la 102','Calle 102 #49E-32 · probable',nomenclatura,
  'Tres niveles, 8,10 m de frente entre Luisiana y el lote escalonado',
  {x:-3785.6,z:-1257.3,h:9.36,filas:3,ancho:8.102,t:0xe6daca,frentePropio:3,medianeras:[2],
   p:[[-8.6,0.5],[5.2,6.8],[8.6,-0.6],[-5.3,-6.9]]},
  [-3807.307,-1264.783],[-3791.742,-1262.313],[-3806.832,24.245,-1269.196],10.221,1),
 tramo('49e-42','Retiro en L de la 102','Calle 102 #49E-42 · probable',nomenclatura,
  'Dos pisos sobre una planta en L',
  {x:-3780.1,z:-1271.7,h:6.24,filas:2,ancho:18.879,t:0xd5c9b6,frentePropio:5,medianeras:[0],
   p:[[-11.9,6.6],[3.4,13],[9.1,1.3],[0.7,-2.5],[2.9,-7.9],[-3.9,-10.5]]},
  [-3798.481,-1282.682],[-3788.456,-1272.675],[-3801.476,21.933,-1279.498],8.478,-1),
 tramo('amplio-102','Frente ancho de la 102','Calle 102 frente a Soho','https://www.openstreetmap.org/way/846588717',
  'Dos plantas y frente de 21,56 m',
  {x:-3769.8,z:-1293.1,h:6.24,filas:2,ancho:21.561,t:0xe7e5db,frentePropio:3,
   p:[[-13.2,5.7],[4.2,13.8],[12.8,-5.8],[-4,-13.8]]},
  [-3791.071,-1297.711],[-3777.876,-1298.261],[-3790.502,22.134,-1302.113],6.694,1),
 tramo('50-101c-35','Esquina de la 50 con la 102','Carrera 50 #101C-35 · probable',nomenclatura,
  'Tres niveles y doble frente junto al cruce. Uso sin confirmar',
  {x:-3753.9,z:-1327.3,h:9.36,filas:3,ancho:17.688,t:0xdfd3ba,frentePropio:2,
   p:[[-11.8,3.6],[4.8,11.5],[11.6,-4],[-4.6,-11.1]]},
  [-3743.924,-1342.104],[-3749.477,-1334.445],[-3747.18,24.964,-1345.02],4.381,1),
 tramo('101c-49e','Casa de la 101C entre la 49E y la 50','Calle 101C entre 49E y 50','https://www.openstreetmap.org/way/846588722',
  'Dos pisos y retranqueo hacia la 101C',
  {x:-3760.4,z:-1264.9,h:6.24,filas:2,ancho:17.624,t:0xe0d3be,frentePropio:1,
   p:[[-10.6,4.3],[2.8,11],[11,-4.6],[-3.3,-10.8]]},
  [-3743.812,-1252.295],[-3753.033,-1262.589],[-3744.57,21.839,-1247.921],7.89,-1),
 tramo('49e-101c-20','Esquina de la 49E con la 101C','Carrera 49E #101C-20',tienda,
  'Dos niveles sobre ocho vértices. Marcador de tienda en la planta, acceso sin verificar',
  {x:-3770,z:-1245.2,h:6.24,filas:2,ancho:21.611,t:0xe3ded1,frentePropio:0,medianeras:[2,4,5,6,7],
   p:[[-12.2,3.1],[9.4,2.4],[12.8,-6.7],[2.4,-11.5],[0.3,-5.8],[2,-5],[1.2,-3.3],[-7.7,-7.1]]},
  [-3767.873,-1229.542],[-3772.631,-1242.41],[-3763.678,22.138,-1228.313],7.491,1),
 tramo('102-logia','Casa junto a Gran Logia','Calle 102 junto a la carrera 49E','https://www.openstreetmap.org/way/1244655614',
  'Una planta y 7,29 m de frente',
  {x:-3825,z:-1273.6,h:3.12,filas:1,ancho:7.292,t:0xf1ece1,frentePropio:3,medianeras:[2],
   p:[[9.6,0.4],[-6.5,-7],[-9.5,-0.5],[6.5,7]]},
  [-3808.208,-1262.955],[-3816.191,-1271.517],[-3808.769,17.944,-1258.552],5.994,-1),
 tramo('102-baja','Casa de un piso de la 102','Calle 102 entre la 49E y la 50','https://www.openstreetmap.org/way/1244655615',
  'Una planta y 7,20 m de frente',
  {x:-3820.6,z:-1282.5,h:3.12,filas:1,ancho:7.201,t:0xe5d8c1,frentePropio:3,
   p:[[9.6,0.5],[-6.5,-7],[-9.6,-0.4],[6.5,7]]},
  [-3801.473,-1276.614],[-3813.309,-1277.158],[-3798.454,17.937,-1279.775],5.96,1),
 tramo('102-junto-soho','Bloque junto a Soho 102','Calle 102 junto al #49E-49',casaDos,
  'Cubierta parcial en la vista desde la 103. Tres pisos en el mapa y dos en el anuncio. Correspondencia pendiente',
  {x:-3816.1,z:-1295.3,h:9.36,filas:3,ancho:13.599,t:0xe3ddcf,frentePropio:3,
   p:[[11,-2.4],[-5.2,-9.8],[-10.9,2.4],[5.2,9.9]]},
  [-3798.153,-1283.347],[-3808.331,-1290.849],[-3798.721,24.657,-1278.945],7.541,1),
 tramo('103-tres','Tres niveles en la 103','Calle 103 entre la 49E y la 50','https://www.openstreetmap.org/way/1244655612',
  'Tres pisos. Toldo rojo probable en la esquina del patio',
  {x:-3837.2,z:-1303.7,h:9.36,filas:3,ancho:13.557,t:0xe2dace,frentePropio:1,
   p:[[11,-2.4],[-5.2,-9.9],[-10.9,2.4],[5.2,9.8]]},
  [-3852.954,-1308.188],[-3845.575,-1306.749],[-3855.938,24.654,-1304.993],2.431,-1),
 tramo('103-logia','Casa de la 103 junto a Gran Logia','Calle 103 entre la 49E y la 50','https://www.openstreetmap.org/way/751939628',
  'Dos pisos y separación respecto a la Logia',
  {x:-3844.9,z:-1287.8,h:6.24,filas:2,ancho:13.557,t:0xe7d1b9,frentePropio:1,
   p:[[10.9,-2.4],[-5.3,-9.8],[-11,2.5],[5.2,9.9]]},
  [-3858.077,-1296.535],[-3852.725,-1292.151],[-3857.539,21.534,-1300.941],1.73,1)
]

function conjunto(id,nombre,x,z,rumbo,inclinacion,campo){
 villaCalle102.find(q=>q.id===id).perspectivas.push({
  vista:'hilera',nombre,origen:[x,z],ojo:[x,1.695,z],rumbo,inclinacion,campo,encuadre:.912
 })
}
conjunto('villa-102-baja','Casas entre la Logia y Soho',-3804.172,-1261.106,-.4433,.005,57)
conjunto('villa-49e-42','La 102 hacia la 50',-3807.146,-1272.336,1.5023,-.126,57)
conjunto('villa-103-tres','La 103 hacia la 49E',-3849.312,-1323.188,2.889,-.162,61)

function patio(id,vista,nombre,x,z,h,u,v,y){
 const q=villaCalle102.find(t=>t.id===id),[a,b]=q.ocultar[0]
 q.perspectivas.push({vista,nombre,origen:[a,b],ojo:[x,h,z],
  rumbo:atan2(u-x,z-v),inclinacion:atan2(h-y,hypot(u-x,v-z)),campo:51.63,encuadre:.757})
}
patio('villa-102-junto-soho','cubierta-102','Nervios blancos en la cubierta',
 -3834.262,-1297.752,16.793,-3820.297,-1297.17,9.28)
patio('villa-103-tres','toldo-103','El toldo y el patio trasero',
 -3831.166,-1289.142,11.369,-3834.891,-1294.065,8.971)
