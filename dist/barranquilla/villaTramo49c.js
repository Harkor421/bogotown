// Entre Montearagón y Palma Caoba. Plantas de © colaboradores de
// OpenStreetMap. Las tres elevaciones son estimadas. Ver villaTramo49c.md.
import {destinoPlanta} from './plantasNorte.js'

const neptuno={x:-3720.4,z:-1068.1,h:18.72,filas:6,t:0xe2e0d7,frente:6,ancho:13.02,salida:.594,
 p:[[-3.6,-9],[-5.4,-9.9],[-13.8,7.5],[3,15.4],[9.1,2.6],[6,1.1],[10.8,-8.9],[-1,-14.4]]}
const centro={x:-3703.4,z:-1054.5,h:18.72,filas:6,t:0xdfd7c9,frente:2,ancho:19.32,salida:1.214,
 p:[[-14.1,7],[3.4,15.2],[14,-7],[-3.5,-15.2]]}
const genesis={x:-3681.8,z:-1044.6,h:12.48,filas:4,t:0xe7e4dc,frente:0,ancho:16.82,salida:1.386,
 p:[[12.1,-5.8],[-3.1,-13],[-12.1,5.8],[3.2,12.9]]}

export const villaTramo49c=[
 destinoPlanta(neptuno,'villa-neptuno','Neptuno · por confirmar','Carrera 49C #100-79',
  'https://valortotal.com.co/edificio/barranquilla/carrera-49c-100-79',
  'Seis pisos, 21 apartamentos y dos entrantes en planta. La ubicación del marcador coincide, pero indica 100-72. Falta confirmar la placa y fotografiar el frente.',
  [-3710.66,-1095.24],[-3717.58,-1080.72],[-3696.41,36.43,-1093.19]),
 destinoPlanta(centro,'villa-49c-100-55','Edificio de la 49C · placa probable','Carrera 49C #100-55',
  'https://www.openstreetmap.org/way/751892508',
  'Seis plantas en el mapa y punto de Catastro a unos 6,5 m del frente. Nombre y placa sin confirmar. Fachadas provisionales.',
  [-3693.81,-1075.89],[-3700.226,-1066.575],[-3685.71,36.83,-1078.315]),
 destinoPlanta(genesis,'villa-genesis','Génesis · ubicación probable','Carrera 49C #100-33',
  'https://www.aptologia.com/edificio/barranquilla/genesis',
  'Nombre y dirección de Villa Santos, ubicados por el orden de las placas entre Palma Caoba y el 100-55. Cuatro niveles del mapa. Entrada y balcones sin foto.',
  [-3671.797,-1065.357],[-3679.37,-1054.99],[-3687.614,31.937,-1069.378])
]
