// Casas entre la 50 y el parque. Contornos de © colaboradores de OpenStreetMap.
// Los huecos y materiales son propuestas a revisar. Ver villaPatios50.md.
import {casa as levantar,marfil,nieve,alum,acero} from './villaCasas49C.js'
import {cota} from './terreno.js'
import {destinoPlanta} from './plantasNorte.js'
const {atan2,hypot,cos,sin,PI}=Math
const barro=0x975339,losa=0xbaa890,hierro=0x453f39,agua=0x566e77
function casa(q,id,n,dir,fuente,nota,calle,arriba,l,s,arte,vistas){
 const i=q.frentePropio,[x,z]=q.p[i],[m,v]=q.p[(i+1)%q.p.length],a=atan2(z-v,m-x)
 function altura(u,w){return cota(q.x+x+cos(a)*u+sin(a)*w,q.z+z-sin(a)*u+cos(a)*w)-cota(q.x,q.z)}
 const detalle=k=>arte(k,q,l,s,altura)
 q.portada=arte!==jardin&&arte!==esquina
 if(arte===esquina)q.medianeras.push(3)
 const t=levantar(q,id,n,dir,fuente,nota,calle,arriba,l,s,detalle,vistas)
 const patio=patios[id]
 if(!patio)return t
 // El volumen pequeño se puede inspeccionar con la casa de adelante.
 // Se conservan ambas huellas sin extender ninguna hasta la calle.
 const anexo=destinoPlanta(patio,'villa-'+id+'-patio',n,dir,fuente,nota,calle,[patio.x,patio.z],arriba)
 t.ocultar.push([patio.x,patio.z])
 const frente=t.dibujar
 t.dibujar=d=>{
  frente(d);anexo.dibujar(d)
  const [x,z]=patio.p[0],[m,v]=patio.p[1]
  d.orientar(patio.x,patio.z,atan2(z-v,m-x))
  d.caja(0,patio.h+.033,0,hypot(x-m,z-v)+.137,.089,hypot(m-patio.p[2][0],v-patio.p[2][1])+.169,0,0x998d7b)
  d.caja(0,patio.h+.221,0,.234,.383,.457,0xbcb6ac)
  d.orientar()
 }
 return t
}

export function vano({caja:b,d},x,y,w,h,tono=agua){
 b(x,y,.049,w+.168,h+.126,.132,marfil)
 b(x,y,.126,w,h,.053,tono)
 b(x,y-h/2-.042,.179,w+.28,.081,.284,losa)
 if(d.detalle){
  b(x,y,.161,.041,h,.048,acero)
  b(x,y+.327*h,.158,w,.042,.046,acero)
 }
}

export function alero(k,q,l,s,h){
 const {d,u,v,caja:b,barra}=k,w=q.ancho,H=q.h,alto=q.filas>1
 const x=s>0?w*.225:w*.775,r=s>0?w*.675:w*.325
 const largo=w*.567,base=h(x,.3)+.129,t=h(r,1.12)
 b(w/2,-.178,.067,w,1.081,.154,losa)
 b(x,base+1.101,.088,1.273,2.307,.185,marfil)
 d.caja(x+u,base+1.086,v+.197,1.105,2.174,.056,0,alto?0x895f3e:0x976643,'chapa')
 b(x+.427*s,base+1.114,.247,.034,.386,.061,acero)
 b(x,base-.126,.362,1.47,.269,.765,marfil)
 b(x,base+2.384,.435,1.664,.184,.927,alto?marfil:barro)
 vano(k,r,t+1.376,largo-.43,1.685,s>0?agua:0x627f85)
 b(w*.5,H-.087,.016,w,.216,.207,marfil)
 b(w*.5,H+.027,-.144,w+.066,.066,.749,0xcebea8)
 if(alto){
  b(w/2,3.126,.371,w+.105,.228,.961,marfil)
  vano(k,r,4.511,largo-.367,2.384)
  vano(k,x,4.732,w*.292,1.579)
  b(r,3.278,.677,largo-.044,.159,1.381,marfil)
  b(r,4.273,1.322,largo,.058,.068,alum)
  for(const dx of [-.487,0,.487])b(r+dx*largo,3.814,1.322,.049,.924,.049,alum)
  for(const j of [-1,1]){
   b(r+j*largo*.489,4.273,.699,.046,.055,1.287,alum)
   b(r+j*largo*.495,4.718,.289,.148,2.883,.571,0xd7c1a7)
  }
  if(d.detalle){
   for(let i=0;i<4;i++)b(r,3.453+i*.203,1.331,largo,.023,.03,acero)
   for(const a of [-.91,.936])d.mata(u+r+a,3.369,v+.676,.677,a,0x42723c)
  }
 }else{
  const y=H-.37
  for(const a of [-1,1])b(r+a*(largo-.157)*.5,(y+t-.092)*.5,2.84,.124,y-t+.107,.134,marfil)
  b(r,y,1.534,largo,.161,3.177,losa)
  if(d.detalle)for(let i=0;i<13;i++)b(r+largo*(i/13-.46),y+.105,1.533,.138,.082,3.21,0xd6c2a4)
 }
 const f=l-.42,n=h(x,f)
 for(const e of [.139,w-.149])b(e,n+.759,f,.238,2.203,.287,marfil)
 for(const [p,an] of [[x,w*.306],[r,largo]]){
  for(const y of [.117,1.391,1.587])b(p,n+y,f,an,.056,.056,hierro)
  if(d.detalle){
   const j=Math.ceil(an/.122)
   for(let i=0;i<=j;i++)b(p+an*(i/j-.5),n+.821,f,.031,1.558,.044,hierro)
  }
 }
 const gap=s>0?w*.385:w*.615
 b(gap,n+.788,f,.177,2.292,.31,losa)
 if(d.detalle){
  d.adoquin(u+x,v+l*.504,w*.287,l,0xcab599)
  for(let j of [-1,1])d.adoquin(u+r+j*.794,v+l*.501,.539,l,0xd6c5ae)
  for(let i=0;i<5;i++){
   const m=.663+i*.655
   d.mata(u+gap,h(gap,m),v+m,.468+.223*sin(i*1.076),i,0x5d872c)
  }
  const c=s>0?w-.144:.144
  barra(c,h(c,.3)+.561,.3,c,h(c,f)+.561,f,.034,hierro)
  for(let j=0;j<7;j++){
   const a=.3+j*(f-.3)/6
   b(c,h(c,a)+.246,a,.055,.639,.054,hierro)
  }
 }
}

function esquina({caja:b,d,u,v},q,l,s,h){
 const x=11.139
 // Segunda cara orientada a la 101. No duplicar el portón de la 50.
 for(let i=0;i<3;i++)for(let j=0;j<5;j++){
  const z=-2.042-3.637*j,a=i*3.12+1.699
  if(i===0&&j===2){
   const t=h(x,z)
   b(x+.078,1.178+t,z,.153,2.405,1.659,alum)
   b(x+.187,1.141+t,z,.101,2.302,1.481,0x7b503d)
   b(x+.43,2.435+t,z,.911,.157,2.11,marfil)
  }else{
   b(x+.072,a,z,.144,1.71,2.16,marfil)
   b(x+.166,a,z,.054,1.552,2.064,i%2?0x536571:agua)
   b(x+.203,a-.843,z,.284,.064,2.405,marfil)
   if(d.detalle)for(const m of [-1,1])b(x+.223,a,z+.343*m,.061,1.601,.038,acero)
  }
 }
 for(const y of [3.103,6.221,9.219])b(x+.186,y,-9.39,.418,.153,18.824,marfil)
 for(const z of [-1.86,-16.335]){
  const y=h(x+1.8,z)
  b(x+1.8,y+.172,z,1.159,.455,3.193,0xb88666)
  for(const i of [-1,0,1])d.mata(u+x+1.8,y+.397,v+z+.96*i,1.156,i*.812,0x427031)
 }
}

function abanico(k,q,l,s,h){
 const {caja:b,d}=k
 b(1.675,h(1.675,0)+1.327,.16,2.537,2.822,.362,marfil)
 for(const x of [.981,2.358]){
  b(x,h(1.675,0)+1.203,.365,1.32,2.499,.073,0x42362f)
  b(x,h(1.675,0)+1.403,.421,1.043,1.556,.062,0x728688)
 }
 b(1.675,h(1.675,0)+2.71,.737,3.512,.169,1.488,marfil)
 b(1.675,h(1.675,0)+.019,.621,3.103,.17,1.296,losa)
 // Cada paño de la curva conserva el giro de su propio borde.
 const p=[[-5.77,-2.39],[-3.05,-1.04],[0,0],[3.35,0],[6.53,-.57]]
 for(let i=0;i<4;i++){
  const [a,c]=p[i],[m,n]=p[i+1],t=atan2(c-n,m-a),w=hypot(m-a,c-n)
  const bloque=(x,y,z,u,v,l,color)=>b(a+x*cos(t)+z*sin(t),y,c-x*sin(t)+z*cos(t),u,v,l,color,t)
  bloque(w/2,3.151,.219,w+.179,.239,.476,marfil)
  bloque(w/2,5.831,.29,w+.206,.218,.633,0xc9ae91)
  bloque(.095,2.95,.112,.202,5.866,.317,nieve)
  for(const y of [1.734,4.563]){
   if(i===2&&y<2)continue
   bloque(w/2,y,.076,w-.441,1.826,.189,0x516976)
   bloque(w/2,y-.921,.201,w-.179,.099,.429,nieve)
   if(d.detalle)for(let j=1;j<4;j++)bloque(w*j/4,y,.185,.045,1.837,.045,acero)
  }
 }
 for(const [x,z] of [[-4.1,.34],[5.41,1.497]]){
  const y=h(x,z)
  b(x,y+.196,z,1.899,.531,.935,losa)
  for(let i=-1;i<=1;i++)d.mata(k.u+x+.5*i,y+.445,k.v+z,.923,i,0x567839)
 }
}
function jardin({d,caja:b,u,v},q,l,s,h){
 for(const x of [1.225,5.301,16.361]){
  const y=h(x,4.818)
  b(x,y+.129,4.818,2.051,.526,1.267,losa)
  d.arbol(u+x,v+4.818,5.028+x*.057,'palma')
  for(const t of [-.721,.65])d.mata(u+x+t,y+.321,v+4.818,.77,x,0x596f2d)
 }
}
function bajo(k,q,l,s,h){
 const y=h(q.ancho*.318,.07),b=k.caja
 b(2,y+1.228,.126,1.646,2.63,.271,marfil)
 b(2,y+1.118,.309,1.387,2.249,.145,0x79583f)
 b(2.56,y+1.111,.415,.038,.416,.041,acero)
 b(2,y+2.52,.319,2.01,.134,.715,marfil)
 vano(k,4.626,y+1.517,2.18,1.432)
 b(3.19,q.h-.094,.124,q.ancho,.168,.322,barro)
}

const patios={
 '50-101-alta':{x:-3645.7,z:-1268.7,h:3.33,filas:1,t:0xd9cfbd,medianeras:[0,1,3],p:[[1.7,4.3],[4.7,-0.6],[-1.7,-4.4],[-4.7,0.5]]},
 '50-101-media':{x:-3639.1,z:-1265.6,h:3.33,filas:1,t:0xd9cfbd,medianeras:[0,1,3],p:[[3.9,-0.6],[-1.3,-3.7],[-3.9,0.6],[1.3,3.7]]},
 '50-101-baja':{x:-3632.7,z:-1262.8,h:3.33,filas:1,t:0xd9cfbd,medianeras:[0,1,3],p:[[1.3,2.7],[3,-0.2],[-1.2,-2.7],[-3,0.2]]},
}

export const villaPatios50=[
 casa({x:-3640.3,z:-1275.7,h:6.24,filas:2,pisos:2,t:0xeadbca,ancho:4.8,frentePropio:0,medianeras:[1,2,3],
  p:[[4.6,-2.8],[0.5,-5.3],[-4.6,2.9],[-0.4,5.4]]},
  '50-101-alta','Casa estrecha de la 50','Carrera 50 junto al #101-37',
  'https://www.openstreetmap.org/way/677170744',
  'Frente de 4,8 m. La planta baja de atrás está separada por un patio angosto. Ubicación de los accesos pendiente.',
  [-3632.455,-1288.433],[-3626.833,22.979,-1284.208],5.48,1,alero,[
   ["linea","Desde la esquina de la hilera",-11.6,2.42,10.72,4.02,0.06,-0.052,63],
   ["paso","El paso lateral",-0.58,1.97,5.884,-0.569,-4,0.051,56]
  ]),
 casa({x:-3635,z:-1272.5,h:6.24,filas:2,pisos:2,t:0xf1e8dc,ancho:5.25,frentePropio:3,medianeras:[0,1,2],
  p:[[0.2,-5.3],[-4.7,2.6],[-0.2,5.3],[4.7,-2.6]]},
  '50-101-media','Segunda casa de la hilera','Carrera 50 cerca del #101-31',
  'https://www.openstreetmap.org/way/677170745',
  'Dos niveles y un segundo volumen exento de una planta al fondo. Sin confirmación del lote ni de los alzados.',
  [-3627.132,-1285.479],[-3633.67,22.979,-1288.189],6.23,-1,alero,[
   ["patios","Cubiertas y patios de las tres casas",2.545,21.104,-12.08,2.68,-4.157,1.175,60]
  ]),
 casa({x:-3628.7,z:-1269,h:3.33,filas:1,pisos:0,t:0xe5d4be,ancho:6.33,frentePropio:1,medianeras:[2,3],
  p:[[0.3,5.8],[5.2,-2.4],[-0.2,-5.7],[-5.2,2.5]]},
  '50-101-baja','Casa baja en el extremo','Carrera 50 entre las calles 101 y 101C',
  'https://www.openstreetmap.org/way/677170746',
  'Bloque corto atrás. Se conserva la altura de juego al no tener conteo de pisos. Entrada por la 50 estimada.',
  [-3620.253,-1282.781],[-3615.278,20.069,-1277.497],6.55,1,alero,[
   ["frente","Volumen bajo junto al callejón",-2.187,1.831,6.593,2.96,0.141,0.041,57]
  ]),
 casa({x:-3651.3,z:-1274.9,h:3.33,filas:1,pisos:0,t:0xe4d7ce,ancho:5.55,frentePropio:3,medianeras:[2,4],
  p:[[-2.8,8.3],[-0.2,2.9],[1.4,3.7],[6.3,-6.6],[1.3,-9],[-6.3,6.6]]},
  '50-101-recorte','Casa con retranqueo al fondo','Carrera 50 junto a la hilera del #101-43',
  'https://www.openstreetmap.org/way/751928674',
  'Contorno de seis lados y planta vecina paralela. Sin conteo de pisos ni fotografía.',
  [-3642.458,-1293.204],[-3649.704,20.069,-1294.285],6.52,-1,alero,[
   ["acceso","Vista lateral del alero",-1.05,1.45,5.105,3.9,0.11,-0.031,57]
  ]),
 casa({x:-3656.1,z:-1280.3,h:3.33,filas:1,pisos:0,t:0xe7d2b8,ancho:5.77,frentePropio:2,medianeras:[3],
  p:[[-4.9,3.4],[0.3,5.9],[4.8,-3.4],[-0.4,-5.9]]},
  '50-101-43','Casa al lado de la 101C','Carrera 50 #101-43 · probable',
  'https://www.openstreetmap.org/way/751928675',
  'La placa cae en la planta por el lado de la 50. Altura y fachada provisionales.',
  [-3648.938,-1295.27],[-3643.479,20.069,-1290.47],6.62,1,alero,[
   ["dos","Accesos junto a la 101C",8.04,1.645,7.94,0.09,0.14,-0.026,59]
  ]),
 casa({x:-3590.7,z:-1244.2,h:9.36,filas:3,pisos:3,t:0xe8e4da,ancho:11.14,frentePropio:2,medianeras:[0,1],
  p:[[-9.4,5.6],[0.4,10.9],[9.4,-5.6],[-0.4,-10.9]]},
  '50-101-ochava','Tres pisos en la esquina de la 101','Carrera 50 con calle 101',
  'https://www.openstreetmap.org/way/677170758',
  'Planta rectangular con 18,8 m sobre el costado largo. Vanos en ambos frentes estimados.',
  [-3580.326,-1263.311],[-3587.843,26.099,-1264.127],6.62,-1,esquina,[
   ["doble","La esquina desde el cruce",20.114,2.416,13.152,9.922,-1.405,-0.118,59],
   ["costado","Desde la calle 101",19.762,2.78,-15.082,10.817,-8.307,-0.124,62]
  ]),
 casa({x:-3605.9,z:-1207.7,h:6,filas:2,pisos:0,t:0xe5d7c6,ancho:3.35,frentePropio:6,medianeras:[2,3,4,5,7,8,9],
  p:[[4.4,10.9],[11.3,-3.3],[-1.6,-9.5],[-2.3,-8],[-3.8,-8.7],[-5.9,-6.5],[-7.8,-3.9],[-8.8,-0.7],[-9.2,2.5],[-7.8,3.2],[-8.5,4.7]]},
  '101-abanico','Frente curvo de la 101','Calle 101 junto al parque de Villa Santos',
  'https://www.openstreetmap.org/way/751585029',
  'Cuatro caras sobre el arco del frente y dos retornos cortos. Altura provisional y despiece estimado.',
  [-3624.187,-1213.121],[-3621.17,22.739,-1219.512],4.63,1,abanico,[
   ["arco","Desde la curva del frente",8.864,2.461,8.21,3.392,-1.088,-0.032,71]
  ]),
 casa({x:-3579.3,z:-1216.8,h:6,filas:2,pisos:0,t:0xe4d8c6,ancho:17.8,frentePropio:0,medianeras:[2,3,4],
  p:[[2.3,11],[10.1,-5],[-2.4,-11],[-6.5,-2.5],[-5,-1.8],[-8.6,5.7]]},
  '100-junto-piacenza','Casa junto a Piacenza','Calle 100 hacia la carrera 50',
  'https://www.openstreetmap.org/way/751585027',
  'Planta de seis lados con un entrante en el fondo. Puertas y ventanas estimadas. Altura provisional.',
  [-3558.837,-1206.847],[-3561.502,22.739,-1215.934],6.25,1,jardin,[
   ["piacenza","Dos alturas de la calle 100",-4.36,2.684,13.1,3.69,-1.5,-0.19,67]
  ]),
 casa({x:-3605.3,z:-1233.7,h:3.33,filas:1,pisos:0,t:0xede8da,ancho:6.4,frentePropio:3,
  p:[[-4.3,1.2],[1.2,4.3],[4.4,-1.2],[-1.2,-4.4]]},
  '101-49c-154','Casa junto al #49C-154','Calle 101 entre 49E y 50',
  'https://www.openstreetmap.org/way/751585024',
  'Planta de 6,4 × 6,4 m junto a la placa del distrito. Altura e ingreso por contrastar.',
  [-3613.841,-1238.506],[-3612.963,20.069,-1246.02],1.01,-1,bajo,[
   ["puerta","El vano en la acera corta",1.02,1.705,5.48,3.38,0.09,0.011,62]
  ]),
]
