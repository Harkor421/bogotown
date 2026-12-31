// Carrera 48 con calle 100. Contornos de © colaboradores de
// OpenStreetMap. Foto de referencia y límites en villaCubiertas48.md.
import {destinoPlanta} from './plantasNorte.js'
import {cota} from './terreno.js'
const {atan2,sin,cos,hypot}=Math
const X=-3693,Z=-1016.9,A=-.442,C=cos(A),S=sin(A)
const punto=(u,v)=>[X+C*u+S*v,Z-S*u+C*v]
const origen=[-3619.9,-1016.9],ojo=[-3629.318,35.289,-1029.928]
const foto='https://imnobi.com/propiedades/venta/apartamento/barranquilla/apartamento-3-habitaciones-villa-santos-barranquilla-6d8e4118'
const blanco=0xf2f0ea,gris=0xbab9b2,metal=0x948e83,oscuro=0x354248

export function terraza48(x,z,y,nombre,encuadre=.334){
 return {vista:'terraza-48',nombre,origen,ojo,rumbo:atan2(x-ojo[0],ojo[2]-z),
  get inclinacion(){return atan2(cota(...origen)+ojo[1]-cota(x,z)-y,Math.hypot(x-ojo[0],z-ojo[2]))},campo:30,encuadre}
}

// Malla única. El eje largo de las placas sigue la inclinación del
// faldón. Las divisiones se suprimen en el grado lejano.
export function paneles(d,x,y,z,w,f,pendiente,n,m){
 d.superficie(x,y,z,'Carrera 48 · paños oscuros',T=>{
  const xyz=[],rgb=[],t=new T.Color()
  function cara(u,v,a,b,h,color){
   t.set(color)
   for(const [i,j] of [[u,v],[u,b],[a,b],[u,v],[a,b],[a,v]]){
    xyz.push(i,h+pendiente*j,j)
    rgb.push(t.r,t.g,t.b)
   }
  }
  cara(-w/2,-f/2,w/2,f/2,0,d.detalle?0x5c6066:0x1d2539)
  if(d.detalle)for(let i=0;i<n;i++)for(let j=0;j<m;j++){
   const u=w*(i/n-.5),v=f*(j/m-.5)
   cara(u+.028,v+.028,u+w/n-.028,v+f/m-.028,.016,(i+j)%3?0x152038:0x212943)
   if(w/n>1.12)cara(u+w/n*.5-.011,v+.028,u+w/n*.5+.011,v+f/m-.028,.029,0x596075)
  }
  const geometria=new T.BufferGeometry()
  geometria.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  geometria.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  geometria.computeVertexNormals()
  return {geometria,coloresPropios:true}
 })
}

function huella(id,n,dir,alcance,uv,p,altura,pisos,calle,mira,planta,frente,dibujo){
 const [x,z]=punto(...uv)
 const q={x,z,h:altura,filas:pisos,p:p.map(([u,v])=>[u-3600-x,v-930-z]),
  t:blanco,ancho:13.14,frentePropio:frente,medianeras:pisos===1?p.map((_,i)=>i):[]}
 const [px,pz]=punto(...planta)
 const base=destinoPlanta(q,id,n,dir,pisos===1?foto:'https://www.openstreetmap.org/way/751892516',
  alcance,punto(...calle),punto(...mira),[px,planta[2],pz])
 base.alturaJuego=6.24
 base.edificio.h=6.24
 return {...base,dibujar(d){
  base.dibujar(d)
  d.orientar(X,Z,A)
  const y=cota(x,z)-cota(X,Z)
  const b=(u,h,v,w,l,f,c)=>d.caja(u,y+h,v,w,l,f,0,c)
  dibujo(d,b,y)
  d.orientar()
 }}
}

function paños(d,b,y){
 // Se conserva un solo piso en la ficha. Los bordes de las paredes
 // al fondo se ven por encima de la azotea contigua.
 b(20.513,5.922,3.821,12.522,.183,8.973,0x76726a)
 for(const u of [15.891,25.169])b(u,5.916,8.598,3.128,.194,2.933,0x75716a)
 b(20.511,6.036,-.566,12.586,.396,.216,blanco)
 for(const u of [14.321,26.759])b(u,6.044,4.423,.224,.392,10.137,blanco)
 b(15.885,6.037,10.095,3.263,.389,.228,blanco)
 b(25.117,6.037,9.309,3.268,.389,.228,blanco)
 b(20.536,6.035,8.052,6.322,.392,.218,blanco)
 for(const x of [17.414,23.536])b(x,6.039,8.831,.214,.391,1.737,blanco)
 paneles(d,25.058,y+6.089,5.764,2.533,6.453,0,2,5)
 paneles(d,20.011,y+6.091,6.151,3.466,2.035,0,3,1)
 for(const u of [16.173,24.992]){
  b(u,2.183,u<20?10.141:9.34,1.955,1.763,.141,oscuro)
  b(u,3.177,u<20?10.262:9.431,2.39,.139,.455,gris)
 }
 const c=cota(...punto(20.613,8.039))-cota(X,Z)-y
 b(20.541,c+1.318,8.107,2.107,2.758,.147,oscuro)
 b(20.541,c+2.897,8.367,2.402,.247,1.217,blanco)
 b(20.568,c+1.368,8.224,.062,2.661,.078,metal)
 d.adoquin(20.538,12.789,2.036,8.875,0xc4bcb0)
 for(const u of [16.629,19.275,22.761,25.347])b(u,3.125,-.624,1.573,1.242,.144,oscuro)
 for(const s of [-1,1])for(const v of [1.459,4.492,7.741]){
  b(20.553+s*6.224,2.277,v,.139,1.476,1.419,oscuro)
  if(d.detalle)b(20.563+s*6.248,1.527,v,.259,.111,1.559,gris)
 }
}

function vecina(d,b,y){
 b(20.892,6.112,-9.481,11.331,.246,14.611,blanco)
 b(20.916,6.197,-9.51,10.891,.079,14.118,0xe3dfd1)
 const c=cota(...punto(26.513,-9.667))-cota(X,Z)-y
 b(26.557,c+1.326,-9.667,.188,2.721,1.801,0x655d55)
 b(26.921,c+2.836,-9.667,.964,.215,2.117,blanco)
 b(26.658,c+1.235,-10.18,.079,.354,.066,metal)
 for(const h of [1.624,4.578]){
  for(const v of [-4.581,-7.222,-12.053,-14.806]){
   b(26.542,h,v,.151,1.394,1.574,oscuro)
   if(d.detalle){
    b(26.628,h,v,.053,1.416,.067,metal)
    b(26.645,h-.743,v,.296,.113,1.793,gris)
   }
  }
 }
 d.adoquin(31.283,-9.667,9.401,1.789,0xbdbbb0)
}
const solar=huella('villa-48-panos','Paneles junto a la 48','Carrera 48 junto a la calle 100',
 'Paños oscuros y borde blanco vistos desde la terraza. Un piso según el mapa. Altura y acceso aproximados.',
 [20.51,4.674],[[-84.4,-71.6],[-81.6,-70.3],[-80.7,-72.2],[-75.1,-69.6],[-75.7,-68.4],[-72.8,-67],[-68.6,-76],[-79.8,-81.3]],
 5.912,1,[20.434,20.957],[20.541,8.107],[33.861,17.533,19.419],2,paños)
solar.perspectivas.push(terraza48(...solar.ocultar[0],5.752,'Cubiertas de la esquina'),{vista:'panorama-48',nombre:'La 48 desde Sunset',origen,ojo,
 rumbo:-1.916,inclinacion:0.063,campo:57.12,encuadre:0.72575})
export const villaCubiertas48=[solar,
 huella('villa-100-cubierta','Casa frente a Sunset','Calle 100 entre la 48 y la 49C',
  'Dos plantas del mapa. Solo asoma una esquina clara en la panorámica. Alzado y acceso aproximados.',
  [20.891,-9.5],[[-78.2,-82.4],[-68.1,-77.6],[-61.9,-90.7],[-72,-95.5]],
  6.078,2,[42.479,-9.118],[26.584,-9.667],[38.132,-1.323,20.817],1,vecina)]
