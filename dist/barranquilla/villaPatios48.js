// Villa Santos entre las calles 96A y 98. Plantas © colaboradores de
// OpenStreetMap. Alzados estimados sin foto individual, ver villaPatios48.md.
import {destinoPlanta} from './plantasNorte.js'
import {cota} from './terreno.js'
const {cos,sin,hypot,atan2}=Math
const cal=0xf1eee6,metal=0x394342,gris=0x969890,sombra=0x47616b,
 madera=0x845b42,gres=0xba9173
// OSM, visita, título, sector, pisos conocidos, altura, tono, arista,
// distancia de llegada y vértices locales respecto al centro en planta.
const sitios=[
 [751642948,'96a-ventana','Casa con dos retiros','Calle 96A · cerca del 48-15',0,6,0xd5c8b0,2,10.92,
  -3198.84,-854.59,[[-5.76,11.79],[-1.86,3.99],[4.84,7.29],[8.94,-1.11],[2.34,-4.31],[5.74,-11.11],[-1.36,-14.71],[-12.86,8.19]]],
 [751642949,'48-crisol-este','Casa frente al Crisol · este','Carrera 48 hacia la 96A',1,3.12,0xe5d9cb,3,17.47,
  -3223.1,-855.85,[[3.4,6.55],[7.3,-1.25],[-3.4,-6.55],[-7.3,1.25]]],
 [751642950,'48-crisol-oeste','Casa frente al Crisol · oeste','Carrera 48 junto a la curva',1,3.12,0xd4c0a6,3,18.84,
  -3238.05,-863.85,[[3.55,6.35],[7.25,-1.05],[-3.55,-6.35],[-7.25,1.05]]],
 [751642952,'48-corredor','Edificación tras el corredor','Carrera 48 · interior',0,6,0xd1cdc3,2,21.08,
  -3225.6,-869.64,[[-15.4,-1.06],[-4.8,4.24],[-2.4,-0.56],[1.8,1.44],[-0.6,6.24],[10.4,11.74],[17.2,-1.86],[-8.6,-14.56]]],
 [751642953,'49c-96a-47','Casa del ala corta','Carrera 49C · cerca del 96A-47',2,6.24,0xe8d1b6,3,15.25,
  -3221.23,-896.08,[[-0.67,3.48],[-1.77,5.78],[4.73,8.98],[10.23,-1.92],[0.93,-6.52],[-0.47,-3.72],[-4.97,-5.92],[-7.97,-0.12]]],
 [751642954,'49c-96a-83','Casa del saliente lateral','Carrera 49C · cerca del 96A-83',2,6.24,0xf0eadf,4,13.94,
  -3252.37,-914.68,[[-13.63,7.38],[-0.13,14.08],[9.17,-4.42],[5.97,-5.92],[4.47,-3.02],[-5.83,-8.12]]],
 [751642955,'49c-96a-65','Casa del frente de dieciséis metros','Carrera 49C · cerca del 96A-65',2,6.24,0xd4b392,4,12.13,
  -3236.1,-903.96,[[4.3,5.76],[2.5,4.86],[4.9,0.26],[6.6,1.06],[9.9,-5.34],[-4.6,-12.54],[-8,-5.54],[-6.2,-4.64],[-11,4.96],[1.6,11.16]]],
 [751642922,'48-pieza-interior','Anexo cuadrado','Entre las carreras 48 y 49C',0,3.33,0xccc5b2,3,3.54,
  -3222.7,-886.13,[[1.2,3.53],[3.5,-1.17],[-1.2,-3.57],[-3.5,1.23]]],
 [683780538,'49c-96a-baja','Casa baja frente al cruce','Carrera 49C hacia la 96A',1,3.12,0xe6ddc4,3,12.6,
  -3204.63,-885.88,[[-0.67,-12.62],[-10.27,7.38],[0.63,12.58],[10.33,-7.32]]],
 [683780540,'49c-96a-29','Edificación de fondo largo','Carrera 49C · cerca del 96A-29',0,6,0xe7ddce,3,10.84,
  -3189.6,-879.33,[[-1,-14.07],[-12,7.53],[1,14.03],[12,-7.47]]]
]

// La entrada de cada vivienda se orienta sobre su propia arista. Los
// niveles por encima de la acera se conservan incluso donde cambia la cota.
function frentes(d,q){
 const {osm,w,a,h,x,z,X,Z,pos,filas}=q
 const num=osm%1000,corredor=num===952,anexo=num===922,bajo=filas===1
 const extra=cota(x,z)-cota(X,Z)
 const suelo=(u,v)=>cota(...pos(u,v))-cota(x,z)
 d.orientar(X,Z,a)
 const b=(u,y,v,w,l,f,c,textura)=>d.caja(u,y+extra,v,w,l,f,0,c,textura)
 const tono=[949,955,538].includes(num)?madera:metal
 const alto=h/filas,lado=[953,949,540].includes(num)?-1:1
 const puerta=anexo||corredor?0:lado*w*.223
 const ancho=corredor?2.65:anexo?1.413:num===955?1.874:1.331
 const y0=Math.max(.094,suelo(puerta,.31)+.123)
 const H=Math.min(2.364,alto-.213-y0)
 b(0,-.193,.036,w-.047,1.282,.143,0xb3aa9d,'lavado')
 b(0,h-.062,.113,w-.047,.162,.271,cal)
 b(puerta,y0+H/2,.089,ancho+.266,H+.183,.233,cal)
 b(puerta,y0+H/2,.197,ancho,H,.119,tono)
 if(d.detalle){
  if(corredor||anexo){
   d.perfiles(puerta,y0+H/2+extra,.279,ancho,H-.135,.055,8,true,gris)
   b(puerta,y0+H/2,.301,.066,H,.064,metal)
  }else{
   for(let k=0;k<4;k++)
    b(puerta-.11,y0+H*(.164+.229*k),.261,ancho-.384,H*.181,.044,0x96674c)
  }
  b(puerta+ancho*.364,y0+1.061,.335,.046,.543,.08,0xceb88c)
 }
 const escalas=Math.max(1,Math.ceil((y0-suelo(puerta,.96))/.171))
 for(let j=0;j<escalas;j++){
  const v=.451+j*.32,base=suelo(puerta,v)-.356,top=y0-.161*j
  b(puerta,(base+top)/2,v,ancho+.288,top-base,.331,gris)
  if(d.detalle)b(puerta,top-.032,v+.103,ancho+.326,.068,.172,cal)
 }
 // El revestimiento y las lamas siguen el hueco de la puerta,
 // sin añadir una segunda hoja sobre las aberturas laterales.
 if([950,954,955,540].includes(num)){
  for(const s of [-1,1]){
   const u=puerta+s*(ancho/2+.236)
   b(u,(alto-.356)*.5,.124,.303,alto+.311,.308,0xb29e87,'lajas')
   b(u,alto-.12,.178,.346,.156,.418,cal)
  }
 }else if([948,949,953,538].includes(num)){
  const u=puerta-(ancho/2+.382)*lado
  for(let j=-2;j<=2;j++)b(u+j*.088,alto*.487,.152,.041,alto*.952,.286,madera)
 }
 const cubre=(u,y,l,F,c)=>{
  b(u,y,F*.482,l,.127,F,c)
  if(d.detalle)b(u,y-.076,F*.944,l+.033,.063,.093,tono)
 }
 cubre(puerta,y0+H+.123,ancho+.615,corredor?1.281:.841,cal)
 if(corredor||anexo){
  const hueco=corredor?.697:.911
  for(const k of [-1,1]){
   const u=k*(w/2-hueco/2-.143),y=corredor?4.597:2.243
   b(u,y,.081,hueco,1.096,.181,metal)
   d.perfiles(u,y+extra,.195,hueco,.981,.116,8,true,gris)
  }
  if(corredor){
   b(0,alto,.098,w,.148,.244,cal)
   d.adoquin(0,8.587,3.571,15.396,0xb5a391)
  }
  d.orientar()
  return
 }
 function vano(u,y,l,f,reja){
  b(u,y,.064,l+.203,f+.194,.155,cal)
  b(u,y,.156,l,f,.066,sombra)
  b(u,y-f/2-.071,.156,l+.274,.107,.336,gres)
  if(!d.detalle)return
  d.cristalClaro(u,y+extra,.202,l-.067,f-.086,.032,0x809694)
  d.perfiles(u,y+extra,.232,l,f,.076,l>2.3?3:2,false,gris)
  if(reja){
   d.perfiles(u,y+extra,.312,l,f,.053,5,false,tono)
   for(const k of [-1,1])b(u,y+k*f*.38,.312,l,.035,.038,tono)
  }
 }
 const frente=-lado*w*.184,L=Math.min(w*.36,4.72)
 const galeria=[949,955,540].includes(num)
 vano(frente,y0+1.524,L,1.45,true)
 if(w>11.72)vano(lado*w*.397,y0+1.612,1.024,1.216,true)
 if(!bajo){
  b(0,alto+.013,.119,w-.051,.156,.279,cal)
  vano(puerta,alto+1.527,Math.min(2.754,w*.263),1.438,false)
  if(galeria){
   vano(frente,alto+1.307,L,2.067,false)
   b(frente,alto+.063,.679,L+.57,.172,1.454,cal)
   b(frente,alto+1.216,1.328,L+.519,.087,.082,tono)
   for(const k of [-1,1]){
    const u=frente+k*(L/2+.182)
    b(u,alto+.681,.766,.133,1.056,1.222,cal)
    b(u,alto+1.216,.764,.146,.084,1.238,tono)
   }
   if(d.detalle)d.verja(frente,alto+.683+extra,1.336,L+.256,1.023,.071,0,tono)
   else b(frente,alto+.683,1.336,L+.272,1.031,.076,gris)
  }else{
   vano(frente,alto+1.548,L,1.447,false)
   cubre(frente,alto+2.534,L+.462,.617,cal)
   if(num===953)for(const s of [-1,1]){
    b(frente+s*(L/2+.195),alto+1.573,.271,.174,1.873,.493,cal)
   }
   if(num===954)for(const k of [-1,1]){
    const u=frente+k*(L*.5-.383)
    b(u,alto+1.554,.448,.74,1.642,.081,madera)
    d.perfiles(u,alto+1.554+extra,.524,.739,1.637,.097,8,true,0xab8059)
   }
  }
 }else{
  const f=galeria?1.791:1.121
  cubre(frente,2.743,L+.963,f,num===538?gres:cal)
  for(const k of [-1,1])b(frente+k*(L/2+.271),1.096,f-.127,.189,3.179,.182,cal)
 }
 const retiro=num===948?2.787:galeria?4.494:3.398
 d.adoquin(puerta,retiro/2+.657,ancho+.319,retiro,0xc3ab97)
 const l=L-.186
 const tierra=suelo(frente,retiro)+.308
 b(frente,tierra-.401,retiro,l,.778,.741,num===950?gres:cal,'lavado')
 b(frente,tierra,retiro,l-.167,.049,.612,0x6c5036)
 for(let j=0;j<5;j++)
  d.mata(frente+(j-2)*l*.168,tierra+.043+extra,retiro,.476+.141*cos(num+.631*j),
   .734*j,j%2?0x587539:0x637f47)
 d.orientar()
}

function destino([osm,id,n,dir,pisos,h,t,i,dist,x,z,p]){
 const [b,c]=p[i],[l,r]=p[(i+1)%p.length]
 const X=x+.5*(b+l),Z=z+.5*(c+r),a=atan2(c-r,l-b),w=hypot(b-l,c-r)
 const pos=(u,v)=>[X+u*cos(a)+v*sin(a),Z-u*sin(a)+v*cos(a)]
 const filas=pisos||Math.round(h/3.12)
 const q={osm,x,z,p,h,t,filas,X,Z,a,w,pos,frentePropio:i,ancho:w}
 // El corredor de 4,65 m queda libre entre las casas de la 48.
 const num=osm%1000
 if(num===952)q.medianeras=[0,4]
 else if(num===949||num===950)q.medianeras=[1]
 const [A,B]=pos(w*.374,Math.max(12,w))
 const fuente='https://www.openstreetmap.org/way/'+osm
 const alcance=(pisos?'Huella y niveles del mapa. ':'Huella del mapa y altura provisional. ')+
  'Alzado, materiales y acceso propuestos. Sin foto del frente.'
 const visita=destinoPlanta(q,'villa-'+id,n,dir,fuente,alcance,pos(0,dist),[X,Z],
  [A,h+Math.max(13,w),B])
 function vista(vista,nombre,u,v,y,alto,campo){
  const [x,z]=pos(u,v)
  visita.perspectivas.push({vista,nombre,origen:[X,Z],ojo:[x,y,z],
   rumbo:atan2(X-x,z-Z),inclinacion:atan2(y-alto,hypot(u,v)),campo})
 }
 if(num===955)vista('tres-placas','La hilera de la 49C',2.471,23.114,6.417,3.415,83.622)
 if(num===952)vista('pasillo','Entre las dos casas bajas',.271,31.624,5.718,2.621,52.127)
 if(num===948)vista('quiebres','Dos retiros hacia la 96A',-12.125,13.72,7.692,3.052,61.132)
 return {...visita,pisosJuego:pisos,dibujar(d){
  visita.dibujar(d)
  frentes(d,q)
 }}
}
export const villaPatios48=sitios.map(destino)
