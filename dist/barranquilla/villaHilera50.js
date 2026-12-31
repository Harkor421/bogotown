// Villa Santos, la carrera 50 y el paso al otro lado de la 51.
// Plantas y referencias documentales. Los frentes quedan por fotografiar.
// Ver norte/villaHilera50.md.
import {destinoPlanta} from './plantasNorte.js'
import {cota} from './terreno.js'
const {sin,cos,atan2,hypot}=Math
const cal=0xf5f1e7,metal=0x444d4d,vidrio=0x547079,arena=0xcaba9f,gris=0x9ca4a1
const invias='https://valorizacion.invias.gov.co/pdf/barranquilla_exentos.pdf#page=140'
// Sufijo OSM, clave de visita, nombre de pantalla, referencia de calle,
// niveles (0 si faltan), alto, color, origen, lado de calle, ojo y planta.
const edificios=[
 [7556,'50-98-giro','Casa junto al cruce de la 98','Calle 98 · cerca del 49C-143',2,6.24,0xefe6d4,
  -3240.83,-1100.47,2,[-3234.81,-1113.21],[[-4.67,1.47],[1.83,4.57],[4.73,-1.53],[-1.87,-4.53]]],
 [7557,'50-98-clara','Casa de planta profunda','Carrera 50 · cerca del 98-23',2,6.24,0xded9cf,
  -3250.68,-1100.1,2,[-3242.74,-1116.96],[[-6.52,5.4],[0.08,8.4],[6.48,-5.4],[-0.02,-8.4]]],
 [7558,'50-98-estrecha','Casa del frente de cinco metros','Carrera 50 · cerca del 98-31',2,6.24,0xe5d2bb,
  -3257.8,-1103.2,1,[-3249.78,-1120.28],[[-0.4,7.4],[5.4,-5.1],[0.4,-7.4],[-5.4,5.1]]],
 [7559,'50-98-larga','Cuerpo de mayor fondo','Carrera 50 · entre la 98 y la 98A',2,6.24,0xe8dfd0,
  -3264.63,-1106.97,1,[-3256.81,-1123.61],[[0.03,9.87],[7.63,-6.33],[-0.07,-9.83],[-7.57,6.27]]],
 [7560,'50-98a-esquina','Casa en la esquina de la 98A','Carrera 50 con calle 98A',2,6.24,0xe1d6bf,
  -3277.22,-1112.25,5,[-3267.51,-1128.66],[[-0.68,-9.55],[-4.48,-1.55],[-3.48,-1.15],[-6.58,5.65],[4.22,10.65],[11.02,-4.05]]],
 [7564,'angela-este','Villa Ángela · costado este probable','Carrera 50 #98A-37',3,9.36,0xeadfcc,
  -3323.73,-1137.3,3,[-3319.62,-1153.17],[[-3.27,-5.6],[-4.97,4.1],[3.23,5.6],[5.03,-4.1]]],
 [7565,'angela-oeste','Villa Ángela · costado oeste probable','Carrera 50 #98A-37',3,9.36,0xe5d7be,
  -3332.4,-1142.13,2,[-3328.55,-1155.79],[[-5.1,4.03],[2.5,5.93],[5.1,-3.97],[-2.5,-5.97]]],
 [2064,'50-99-baja','Casa baja de la curva','Carrera 50 · hacia la 99',0,3.33,0xded6ca,
  -3350.6,-1144.25,2,[-3350.97,-1157.3],[[-6.3,3.95],[6,4.45],[6.3,-3.95],[-6,-4.45]]],
 [2065,'50-99-ala','Casa con un ala estrecha','Carrera 50 · hacia la 99',0,6,0xd6bdab,
  -3366.67,-1142.41,6,[-3376.33,-1153.39],[[-7.73,8.41],[5.17,4.91],[7.07,4.41],[5.57,-1.39],[3.67,-0.89],[1.57,-6.69],[-4.23,-5.29],[-11.13,-3.49]]],
 [2066,'50-99-ochava','Casa de la esquina hacia la 99','Carrera 50 con calle 99',2,6.24,0xefddc8,
  -3382.48,-1135.03,4,[-3386.28,-1150.4],[[-0.42,11.73],[6.78,8.23],[2.88,0.03],[4.68,-0.87],[2.28,-5.97],[-3.42,-3.27],[-4.62,-5.77],[-8.12,-4.07]]],
 [2077,'50-99-patio','Casa del patio lateral','Carrera 50 · acera del patinódromo',1,3.12,0xefebe2,
  -3359.82,-1183.51,11,[-3355.62,-1157.03],[[0.92,-11.89],[0.82,-12.79],[-4.38,-12.29],[-4.08,-9.09],[-6.88,-8.79],[-6.28,-1.39],[-0.08,-1.99],[0.12,1.31],[-5.98,1.81],[-5.28,9.41],[-0.88,9.01],[-0.38,14.31],[7.32,13.61],[7.12,10.81],[9.92,10.51],[7.92,-12.49]]],
 [7566,'98b-anexo','Cuerpo bajo de la 98B','Calle 98B cerca de la carrera 50',0,3.33,0xe6dfd3,
  -3320.93,-1176.45,0,[-3301.86,-1168.78],[[4.03,3.25],[3.83,-3.55],[-4.07,-3.25],[-3.77,3.55]]],
 [7568,'50-98-anexo','Anexo frente a la hilera','Carrera 50 · frente al 98-31',0,3.33,0xd2d0c6,
  -3262.5,-1136.9,0,[-3266.63,-1128.25],[[-4.5,-0.4],[3,3.4],[4.5,0.4],[-3,-3.4]]],
 [7593,'51-98-primera','Casa sobre la carrera 51','Carrera 51 cerca de la calle 98',2,6.24,0xe8d5c5,
  -3217.54,-1206.87,4,[-3221.71,-1189.44],[[-8.46,0.87],[-6.16,2.17],[-6.96,3.57],[-2.76,5.97],[-1.96,4.47],[4.44,8.17],[10.64,-2.63],[6.14,-5.23],[6.74,-6.33],[-1.66,-11.03]]],
 [7594,'51-98-pasaje','Casa del pasaje lateral','Paso de la carrera 51 hacia la 51B',0,6,0xe2dccf,
  -3208.13,-1222.54,12,[-3220.78,-1226.98],[[-4.77,5.34],[-3.67,3.44],[0.03,5.54],[0.93,3.94],[4.43,5.84],[6.83,1.64],[3.53,-0.16],[5.33,-3.36],[1.93,-5.26],[1.43,-4.46],[-1.07,-5.86],[-1.97,-4.26],[-4.07,-5.46],[-8.87,3.04]]]
]
const giro=atan2(4.7,-17.5)
const punto=(u,v)=>[-3327+u*cos(giro)+v*sin(giro),-1144-u*sin(giro)+v*cos(giro)]
function espacioAngela(d,este){
 // El directorio reconoce cinco garajes. Caben tres en la parte más
 // profunda del retiro y dos en el otro tramo, separados por un paso.
 const comienzo=este?-9.034:2.451,cantidad=este?3:2,fondo=este?3.302:4.142
 for(let j=0;j<cantidad;j++){
  const u=comienzo+(j+.5)*2.463
  d.orientar(...punto(u,fondo),giro)
  d.adoquin(0,0,2.458,4.122,0xaeaaa4)
  d.caja(0,.106,-1.591,1.474,.189,.203,0,arena)
  if(d.detalle){
   const nivel=(x,z)=>cota(...punto(u+x,fondo+z))-cota(...punto(u,fondo))+.075
   for(const s of [-1,1]){
    const x=s*1.194
    d.viga(x,nivel(x,-2.051),-2.051,x,nivel(x,2.051),2.051,.019,cal)
   }
  }
  if(j===1)d.estacionado(0,0,0,este?0x263d52:0xa4a8a4,undefined,true,.946)
 }
 d.orientar(...punto(este?-.676:1.537,este?2.518:4.389),giro)
 d.adoquin(0,0,1.343,este?6.294:4.433,0xae836a,undefined,true)
 d.orientar(...punto(este?-9.902:8.304,este?3.883:4.419),giro)
 d.caja(0,.063,0,.842,.615,3.556,0,cal)
 for(let k=0;k<6;k++)d.mata(0,.383,(k-2.5)*.51,.57+.068*cos(k*2),.618*k,k%2?0x60854b:0x5e743e)
}
function fachada(d,q){
 const {x,z,num,h,filas,ancho:w,X,Z,a,pareja,anexo}=q
 const altura=cota(x,z),delta=altura-cota(X,Z),C=cos(a),S=sin(a)
 d.orientar(X,Z,a)
 const b=(x,y,z,w,h,f,t)=>d.caja(x,y+delta,z,w,h,f,0,t)
 const nivel=(u,v)=>cota(X+u*C+v*S,Z-u*S+v*C)-altura
 b(0,h/2,.003,w-.033,h-.066,.026,q.t)
 const lado=[7556,7558,7565,2065,2077,7593].includes(num)?-1:1
 const alto=h/filas,puerta=lado*w*(pareja?.348:w>10?.089:.241)
 const suelo=Math.max(.09,nivel(puerta,.205)+.057),H=Math.min(2.332,alto-suelo-.294)
 const ancho=anexo||num===2077?1.88:pareja?1.473:1.164
 const remate=suelo+H
 function hueco(u,y,l,h,barrotes,t=vidrio){
  b(u,y,.077,l+.151,h+.125,.144,cal)
  b(u,y,.158,l,h,.068,t)
  b(u,y-h/2-.062,.154,l+.288,.093,.332,arena)
  if(!d.detalle)return
  b(u,y,.217,.061,h,.055,gris)
  if(l>2.6)for(const k of [-1,1])b(u+k*l*.286,y,.222,.043,h,.052,gris)
  d.cristalClaro(u,y+delta,.249,l-.074,h-.08,.016,0x7f9a9d)
  if(barrotes){
   d.perfiles(u,y+delta,.276,l,h,.058,5,false,metal)
   for(const k of [-1,1])b(u,y+k*h*.372,.277,l,.032,.037,metal)
  }
 }
 b(puerta,suelo+H*.5,.076,ancho+.234,H+.151,.161,cal)
 b(puerta,suelo+H*.5,.171,ancho,H,.072,pareja?metal:anexo?gris:0x7a543e)
 if(d.detalle){
  if(pareja||anexo){
   d.perfiles(puerta,suelo+H*.5+delta,.219,ancho-.048,H-.085,.051,8,true,gris)
   b(puerta,suelo+H*.5,.24,.052,H,.035,metal)
  }else{
   for(const k of [-1,1])for(let i=0;i<3;i++)
    b(puerta+ancho*k*.224,suelo+H*(.19+i*.312),.214,ancho*.411,H*.255,.048,0x89634b)
  }
  b(puerta+ancho*.298,suelo+1.094,.272,.037,.339,.05,arena)
 }
 const F=pareja?1.034:anexo?.417:.693
 b(puerta,remate+.136,F*.48,ancho+.673,.141,F,cal)
 b(puerta,remate+.136,F,ancho+.691,.084,.088,pareja?metal:arena)
 const escalones=Math.max(1,Math.ceil((suelo-nivel(puerta,.933))/.18))
 for(let i=0;i<escalones;i++){
  const v=.32+i*.294,r=suelo-.16*i,f=nivel(puerta,v)-.346
  b(puerta,(r+f)/2,v,ancho+.366,r-f,.301,arena)
  if(d.detalle)b(puerta,r-.013,v+.118,ancho+.39,.041,.066,cal)
 }
 const ladoVentana=-lado*w*(pareja?.107:.184)
 const longitud=Math.min(3.174,w*(pareja?.446:.352))
 if(anexo){
  for(const k of [-1,1]){
   const u=ladoVentana+k*.762
   b(u,1.973,.072,1.308,.803,.169,metal)
   d.perfiles(u,1.987+delta,.179,1.327,.831,.106,8,true,gris)
  }
 }else{
  hueco(ladoVentana,remate-.923,longitud,1.382,true)
  if(w>10)hueco(lado*w*.342,remate-1.017,w*.208,1.557,true)
 }
 for(let j=1;j<filas;j++){
  const y=alto*j
  b(0,y-.032,.131,w-.035,.182,.276,pareja?arena:cal)
  const balcon=pareja||[7556,7559,2066,7593].includes(num)
  const u=pareja?-lado*.876:ladoVentana
  const L=pareja?3.647:Math.min(3.264,longitud+.293)
  hueco(u,y+(balcon?1.351:1.609),L-.128,balcon?2.186:1.42,false)
  hueco(lado*w*.301,y+1.599,Math.min(1.71,w*.259),1.33,false,0x6e8181)
  if(w>10)hueco(0,y+1.64,1.238,1.383,false)
  if(!balcon){
   b(u,y+2.464,.278,L+.236,.123,.629,cal)
   continue
  }
  b(u,y+.069,.598,L+.398,.214,1.281,cal)
  for(const k of [-1,1]){
   const x=u+k*(L*.5+.107)
   b(x,y+.675,.621,.121,1.131,1.062,pareja?arena:cal)
   b(x,y+1.205,.611,.126,.064,1.225,metal)
  }
  b(u,y+1.205,1.163,L+.293,.073,.086,metal)
  if(d.detalle)d.verja(u,y+.667+delta,1.154,L+.124,.968,.124,0,metal)
  else b(u,y+.655,1.154,L+.124,.947,.08,gris)
 }
 b(0,h-.071,.12,w-.03,.157,.316,cal)
 if(pareja)espacioAngela(d,num===7564)
 else if(!anexo){
  const retiro=num===2065||num===7594?1.731:3.127
  const Y=nivel(ladoVentana,retiro)+.266
  const l=Math.min(2.611,longitud)
  b(ladoVentana,Y-.346,retiro,l,.752,.66,cal)
  b(ladoVentana,Y+.052,retiro,l-.119,.07,.56,0x674c3e)
  for(let i=0;i<4;i++){
   const x=ladoVentana+(i-1.5)*l*.225
   d.mata(x,Y+.069+delta,retiro,.513+.174*cos(num+1.71*i),i*.745,i%2?0x51743c:0x638941)
  }
  d.adoquin(puerta,retiro*.5+.483,ancho+.424,retiro,0xb6a797)
 }
 d.orientar()
}
function destino([num,id,n,dir,pisos,h,t,x,z,i,calle,p]){
 const [u,v]=p[i],[m,k]=p[(i+1)%p.length],ancho=hypot(m-u,k-v)
 const X=x+(u+m)*.5,Z=z+(v+k)*.5,a=atan2(v-k,m-u)
 const pos=(u,v)=>[X+u*cos(a)+v*sin(a),Z-u*sin(a)+v*cos(a)]
 const pareja=num===7564||num===7565,anexo=num===7566||num===7568
 const q={num,x,z,h,t,p,ancho,X,Z,a,pareja,anexo,frentePropio:i,filas:pisos||Math.round(h/3.12)}
 const fuente=pareja?invias:'https://www.openstreetmap.org/way/'+(751600000+num)
 const alcance=pareja?'Cinco garajes del 98A-37. Asociación de las dos plantas probable. Accesos y alzados estimados.':
  anexo?'Contorno del mapa. Altura, uso y aberturas por confirmar.':
  (pisos?'Planta y niveles del mapa. ':'Altura provisional. ')+'Entrada, vanos y colores estimados sin foto.'
 const [ox,oz]=pos(ancho*.473,Math.max(11,ancho))
 const visita=destinoPlanta(q,'villa-'+id,n,dir,fuente,alcance,calle,[X,Z],
  [ox,h+Math.max(11,ancho),oz])
 const vista=(vista,nombre,origen,meta,H,alto,campo)=>{
  const [x,z]=origen,[u,v]=meta
  visita.perspectivas.push({vista,nombre,origen,rumbo:atan2(u-x,z-v),
   ojo:[x,H,z],inclinacion:atan2(H-alto+cota(x,z)-cota(u,v),hypot(x-u,z-v)),campo})
 }
 // El promedio de los vértices queda en el recorte del patio. El cuerpo
 // oriental identifica el polígono sin mover ninguna pared.
 if(num===2077)visita.ocultar=[[-3358.3,-1182.9]]
 if(num===7558)vista('hilera-50','Las cinco casas de la 50',pos(-1.861,21.123),
  [X,Z],5.621,3.217,77.36)
 if(num===7564)vista('pareja-50','Dos frentes del 98A-37',punto(-.363,13.911),
  punto(-.315,.234),4.251,3.157,62.153)
 if(num===7593)vista('pasaje-51','El pasaje hacia la 51B',[-3236.77,-1200.36],
  [-3218.02,-1214.04],5.631,2.923,55.81)
 return {...visita,pisosJuego:pisos,dibujar(d){
  visita.dibujar(d)
  fachada(d,q)
 }}
}
export const villaHilera50=edificios.map(destino)