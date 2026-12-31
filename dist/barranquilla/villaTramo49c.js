// Entre Montearagón y Palma Caoba. Plantas de © colaboradores de
// OpenStreetMap. Costado del 100-55 desde Sunset 100. Ver villaTramo49c.md.
import {terraza48} from './villaCubiertas48.js'
import {destinoPlanta} from './plantasNorte.js'

const neptuno={x:-3720.4,z:-1068.1,h:18.72,filas:6,t:0xe2e0d7,frente:6,ancho:13.02,salida:.594,
 p:[[-3.6,-9],[-5.4,-9.9],[-13.8,7.5],[3,15.4],[9.1,2.6],[6,1.1],[10.8,-8.9],[-1,-14.4]]}
const centro={x:-3703.4,z:-1054.5,h:18.72,filas:6,t:0xd3cbbd,medianeras:[1],frente:2,ancho:19.32,salida:1.214,
 p:[[-14.1,7],[3.4,15.2],[14,-7],[-3.5,-15.2]]}
const genesis={x:-3681.8,z:-1044.6,h:12.48,filas:4,t:0xe7e4dc,frente:0,ancho:16.82,salida:1.386,
 p:[[12.1,-5.8],[-3.1,-13],[-12.1,5.8],[3.2,12.9]]}

// Las pequeñas ranuras en pareja y un eje de ventanas verticales
// ocupan el extremo que asoma junto al Boreal en la foto de Sunset.
function desdeTerraza(base){
 const [x,z]=centro.p[1],[m,n]=centro.p[2],l=Math.hypot(m-x,n-z)
 const a=Math.atan2(z-n,m-x)
 const gris=0xaba394,cal=0xd8d1c0
 base.perspectivas.push(terraza48(-3698.3,-1043.96,15.772,'Costado hacia el Boreal'))
 return {...base,dibujar(d){
  base.dibujar(d)
  d.orientar(centro.x,centro.z,a)
  const b=(u,y,v,w,h,f,t)=>d.caja(u-l*.5,y,v+9.668,w,h,f,0,t)
  b(l*.5,18.719,.025,l+.152,.248,.218,0x817a6d)
  b(l*.5,18.828,-9.561,l-.219,.121,18.861,0xb6b19e)
  for(const u of [2.176,6.617])b(u,14.171,.04,.078,9.026,.126,gris)
  for(const y of [12.386,15.562]){
   b(4.333,y-.975,.037,4.497,.092,.106,gris)
   for(const u of [4.567,5.913])b(u,y,.081,.632,.319,.084,0x463a31)
  }
  for(let i=0;i<6;i++){
   const y=1.541+3.093*i
   for(const u of [9.321,13.262,18.613,22.721]){
    b(u,y,.031,1.365,1.709,.128,0xbfb59f)
    b(u,y,.128,1.093,1.517,.117,0x2b2621)
    if(!d.detalle)continue
    b(u,y-.809,.152,1.417,.105,.231,gris)
    b(u,y+.267,.191,1.139,.053,.062,0x4a463d)
   }
   if(i<3)for(const u of [2.994,5.194])b(u,y,.109,1.391,1.243,.123,0x484136)
  }
  d.orientar()
 }}
}

export const villaTramo49c=[
 destinoPlanta(neptuno,'villa-neptuno','Neptuno · por confirmar','Carrera 49C #100-79',
  'https://valortotal.com.co/edificio/barranquilla/carrera-49c-100-79',
  'Seis pisos, 21 apartamentos y dos entrantes en planta. La ubicación del marcador coincide, pero indica 100-72. Falta confirmar la placa y fotografiar el frente.',
  [-3710.66,-1095.24],[-3717.58,-1080.72],[-3696.41,36.43,-1093.19]),
 desdeTerraza(destinoPlanta(centro,'villa-49c-100-55','Edificio de la 49C · placa probable','Carrera 49C #100-55',
  'https://www.openstreetmap.org/way/751892508',
  'Costado junto al Boreal y cubierta visibles desde Sunset. Seis pisos en el mapa. Frente y vanos fuera de toma estimados.',
  [-3693.81,-1075.89],[-3700.226,-1066.575],[-3685.71,36.83,-1078.315])),
 destinoPlanta(genesis,'villa-genesis','Génesis · ubicación probable','Carrera 49C #100-33',
  'https://www.aptologia.com/edificio/barranquilla/genesis',
  'Nombre y dirección de Villa Santos, ubicados por el orden de las placas entre Palma Caoba y el 100-55. Cuatro niveles del mapa. Entrada y balcones sin foto.',
  [-3671.797,-1065.357],[-3679.37,-1054.99],[-3687.614,31.937,-1069.378])
]
