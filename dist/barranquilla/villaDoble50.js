// Carrera 50 entre las calles 96A y 98. Ver villaDoble50.md.
// Huellas de © colaboradores de OpenStreetMap, ODbL.
// En ninguno de los ocho contornos se ha confirmado una foto de fachada.
import {casa,marfil,acero} from './villaCasas49C.js'
import {cota} from './terreno.js'
const {cos,sin,atan2,hypot}=Math
// OSM, arista hacia la calle o patio, nombre, niveles, cota superior,
// acabado, lado del garaje, fondo del andén privado, llegada y planta.
const cuerpos=[
 [683777936,4,'50-96a-75','Casa tras la placa del 75','Carrera 50 · cerca del 96A-75',
  2,6.24,0xe3cbb3,1,6.439,[-3158.285,-1075.253],-3169.1,-1051.57,[[-11.7,5.37],[-7.7,7.47],[0.8,11.97],[8.8,-3.13],[11.2,-7.53],[-1.4,-14.13]]],
 [683777937,3,'50-96a-105','Casa hacia la calle 98','Carrera 50 · cerca del 96A-105',
  2,6.24,0xe7dbc9,-1,5.37,[-3186.250,-1089.535],-3194.35,-1072,[[-1.35,-8.8],[-8.05,3.9],[1.35,8.8],[8.05,-3.9]]],
 [683777938,3,'50-96a-91','Frente entre dos casas','Carrera 50 · cerca del 96A-91',
  0,6,0xdfd6bf,-1,6.221,[-3172.300,-1082.546],-3183.4,-1059.9,[[-0.6,-13.1],[-11.2,6.9],[0.6,13.1],[11.2,-6.9]]],
 [683777944,1,'50-patio-59','Anexo tras la casa del 59','Interior entre las carreras 50 y 49D',
  0,3.33,0xdedace,-1,0,[-3161.245,-1034.619],-3159.1,-1042.03,[[-2.7,-6.37],[-6.8,1.43],[2.7,6.43],[6.8,-1.47]]],
 [683777946,1,'50-patio-doble','Edificación junto al paso interior','Interior entre las carreras 50 y 49D',
  0,6,0xd7cbb7,-1,0,[-3133.094,-1033.802],-3144.72,-1033.38,[[-8.68,1.88],[3.32,8.18],[8.72,-1.82],[-3.38,-8.22]]],
 [683777947,3,'50-96a-casa-central','Casa frente a la torre','Carrera 50 entre el 96A-59 y la 96A',
  2,6.24,0xdec1ae,1,6.15,[-3129.512,-1061.304],-3138.4,-1045.35,[[-2.5,-6.95],[-7.2,1.85],[2.5,6.95],[7.2,-1.85]]],
 [683777948,0,'50-patio-bajo','Anexo interior de diez metros','Interior entre las carreras 50 y 49D',
  0,3.33,0xdbd3c2,1,0,[-3140.078,-1026.127],-3129.1,-1026.5,[[-3,-7.5],[-7.9,1.8],[3,7.5],[7.9,-1.8]]],
 [683777949,3,'50-96a-casa-final','Casa del último par de la cuadra','Carrera 50 hacia la calle 96A',
  2,6.24,0xefe3cd,-1,5.136,[-3113.117,-1053.293],-3122.65,-1037.75,[[-2.75,-7.35],[-7.65,1.95],[2.75,7.35],[7.65,-1.95]]]
]

const hierro=0x394950,madera=0x8c6049,ladrillo=0xab7258,laja=0xc7b298
// Paños de los tres edificios sin frente al espacio público. El de
// dos hileras mira al de menor altura a través del pasillo de cuatro metros.
function paso({d,u,v,caja:b},w,s,piso,doble){
 const puerta=w*(.5-.057*s),alto=2.211,y=piso+alto/2
 b(w/2,doble?5.941:3.259,.09,w-.067,.151,.22,marfil)
 b(w/2,-.191,.025,w-.031,1.273,.115,laja)
 b(puerta,y,.078,1.649,alto+.145,.173,marfil)
 b(puerta,y,.216,1.455,alto,.119,hierro)
 b(puerta,piso-.174,.276,1.764,.381,.596,laja)
 b(puerta,piso+alto+.122,.283,1.94,.128,.667,marfil)
 if(d.detalle){
  d.perfiles(u+puerta,y,v+.287,1.311,alto-.088,.091,8,true,acero)
  b(puerta+.513,y,.345,.04,.327,.059,laja)
 }
 for(const k of [-1,1]){
  const t=puerta+k*2.943,F=doble?1.247:.779
  const v0=piso+(doble?1.52:1.774)
  b(t,v0,.097,2.427,F+.151,.203,marfil)
  b(t,v0,.211,2.322,F,.062,0x475b64)
  if(d.detalle)d.perfiles(u+t,v0,v+.266,2.281,F,.051,5,false,hierro)
  if(doble){
   b(t,4.585,.074,2.609,1.531,.152,marfil)
   b(t,4.585,.161,2.497,1.436,.072,0x65767a)
   d.perfiles(u+t,4.585,v+.218,2.431,1.391,.062,3,false,acero)
  }
 }
 if(doble){
  b(w/2,3.046,.119,w-.043,.153,.324,marfil)
  d.adoquin(u+puerta,v+1.127,1.789,1.391,0xbeb7aa)
 }
}

function alzado({d,u,v,caja:b},n,w,s,piso,h){
 const puerta=w*(.5-.057*s),garaje=w*(.5+.274*s)
 const boveda=n===937||n===947
 const marco=n===938?madera:n===949?0xac8056:marfil
 // La arista de las dos casas más próximas a la esquina tiene menos
 // fondo libre. La marquesina se limita al ancho del portón.
 const vuelo=n===936?1.506:n===949?.63:.926
 b(garaje,piso+2.581,vuelo/2,3.723,.133,vuelo,marco)
 if(d.detalle){
  d.cieloRaso(u+garaje,piso+2.497,v+vuelo*.49,3.478,.036,vuelo*.895,0xf4eadd)
  b(garaje,piso+2.628,vuelo,3.751,.119,.077,hierro)
 }
 if(boveda){
  d.dintel(u+puerta,piso+2.486,v+.258,1.812,.414,.224,0,marfil)
  for(const k of [-1,1]){
   b(puerta+k*.813,piso+1.152,.271,.146,2.419,.237,marfil)
   b(puerta+k*.813,piso+.217,.288,.223,.471,.302,laja)
  }
 }else{
  const x=puerta+s*1.172
  d.caja(u+x,1.286,v+.167,.301,3.312,.34,0,n===936?ladrillo:laja,'lajas')
  b(x,2.977,.299,.421,.18,.266,marfil)
 }
 const t=w*(.5-.32*s),an=w*.239
 d.perfiles(u+t,piso+1.651,v+.267,an-.054,1.462,.064,5,false,marco)
 if(d.detalle){
  const cortina=n===949||n===938
  for(const k of [-1,1]){
   b(t+k*an*.467,piso+1.652,.264,.046,1.522,.06,marco)
   if(cortina){
    const x=t+k*(an*.5-.195)
    b(x,piso+1.65,.318,.473,1.618,.078,madera)
    d.perfiles(u+x,piso+1.65,v+.384,.456,1.579,.062,8,true,0xaa7e5f)
   }
  }
 }
 const mirador=w*(s<0?5:1)/6
 const ancho=w*.821/3
 if(n===937||n===936){
  b(mirador,h-.225,.59,ancho+.361,.149,1.362,marfil)
  for(const k of [-1,1]){
   b(mirador+k*.495*ancho,h-.886,.843,.129,1.329,.113,marfil)
   b(mirador+k*.495*ancho,h-1.562,.851,.186,.141,.162,laja)
  }
 }else if(d.detalle){
  const altura=h*.5+.482
  b(mirador,altura,.879,ancho-.216,.301,.319,ladrillo)
  for(let j=-1;j<=1;j++){
   const t=mirador+j*ancho*.245
   d.mata(u+t,altura+.167,v+.873,.451-.096*j,.417*j,0x587842)
  }
 }
}
function destino([osm,i,id,n,dir,pisos,h,t,s,acera,calle,x,z,p]){
 const [a,b]=p[i],[m,r]=p[(i+1)%p.length]
 const A=atan2(b-r,m-a),C=cos(A),S=sin(A)
 const ancho=hypot(a-m,b-r),num=osm%1000,interior=!acera
 const punto=(u,v)=>[x+a+C*u+S*v,z+b-S*u+C*v]
 const filas=pisos||Math.round(h/3.12)
 const q={x,z,h,p,t,pisos,filas,ancho,frentePropio:i,portada:interior}
 if(num===944)q.medianeras=[3]
 if(num===948)q.medianeras=[2]
 const fuente='https://www.openstreetmap.org/way/'+osm
 const alcance=(pisos?'Dos niveles del mapa. ':'Altura provisional. ')+
  (interior?'Sin frente directo a la calle. Vínculo con la vivienda próxima sin confirmar. ':
   num===938?'Placa 96A-91 y directorio coincidentes. ':'')+'Alzado estimado sin foto.'
 const [X,Z]=punto(ancho*.72,interior?9:16)
 const vistas=[]
 if(num===938)vistas.push(['placas-50','La 50 frente a Baskonia',ancho*.476,6.611,22.241,
  ancho*.496,.085,.166,78.17])
 if(num===947)vistas.push(['parejas','Las dos hileras hacia la 96A',-5.183,24.163,18.931,
  ancho*.515,-9.921,.619,67.143])
 return casa(q,id,n,dir,fuente,alcance,calle,[X,h+16.727,Z],acera,s,g=>{
  const nivel=(u,v)=>cota(...punto(u,v))-cota(x,z)
  if(interior)paso(g,ancho,s,nivel(ancho*(.5-.057*s),.1)+.096,filas===2)
  else alzado(g,num,ancho,s,nivel(ancho*(.5+.274*s),.1),h)
 },vistas)
}
export const villaDoble50=cuerpos.map(destino)
