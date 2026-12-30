# Dos esquinas de Riomar

Las cuatro vistas de juego quedan en el barrio Riomar según el límite del POT distrital incluido en `barrios.bin`. Tres muestran el frente residencial de la carrera 59B cerca de la calle 84. La cuarta muestra la fachada del Hotel American Golf sobre la calle 82. Las fotografías y las láminas de los proyectos se usaron como referencias visuales. Los modelos se generan localmente en `dist/barranquilla/riomar.js` y `dist/barranquilla/rioAmerican82.js`. No requieren cargar fotos ni capas externas.

## Arquitectura

| Lugar | Geometría del juego | Referencias |
| --- | --- | --- |
| [Duville](duvillePatio.md) | Tres torres con 16 niveles residenciales, balcones centrales, antepechos de vidrio, chapa perforada, jardín y rótulo en relieve. Los entrantes cambian en cada torre. | [Foto de día de Arquitectura y Concreto](https://arquitecturayconcreto.com/blog/nuestros-proyectos/apartamentos-para-entrega-inmediata-en-el-caribe/) · [Portada iluminada](https://arquitecturayconcreto.com/blog/nuestros-proyectos/conoce-nuestros-proyectos-de-vivienda-en-barranquilla/) · [Número de plantas y torres](https://www.larevistaactual.com/duville-el-lugar-donde-mereces-vivir/) |
| Vivace | Dos torres con 16 niveles residenciales. Mampostería arena, franjas de vidrio, balcones, marquesina y letrero de metal en el acceso. | [Fachada del constructor](https://arquitecturayconcreto.com/blog/nuestros-proyectos/los-mejores-proyectos-inmobiliarios-en-el-caribe/) · [Fotos y plantas de MultiHomes](https://www.multihomeseuropa.com/proyectos/vivace) · [Programa residencial publicado en 2016](https://anyicano.wordpress.com/2016/09/01/duville-y-vivace-dos-nuevos-proyectos-ubicados-en-el-lote-del-marymount/) |
| L’Unique | Dos torres de 13 niveles, ventanería curva por tramos, franjas de ladrillo, balcones del lado del jardín, marquesina con apoyos en V y piscina. | [Urbanismo, perspectivas y dirección de Arquitectura y Concreto](https://arquitecturayconcreto.com/proyectos/caribe/lunique-apartamentos/) · [Composición de las torres](https://promotoradreamhouse.com/propiedad/lunique-apartamentos/) |
| Hotel American Golf | Balcones con balaustres, marquesina arqueada, banderas, escalera y vitral reinterpretado con geometría de color. | [Galería oficial del hotel](https://www.hotelamericangolf.com/galeria.html) · [Dirección de la entrada](https://www.hotelamericangolf.com/) · [Segunda vista del acceso](https://www.centraldereservas.com/hoteles/colombia/atlantico/barranquilla/hotel-american-golf) |

## Correspondencia cartográfica

Se usaron la cartografía del proyecto y el recorte de [OpenStreetMap](https://www.openstreetmap.org/copyright), © colaboradores de OpenStreetMap, ODbL. El límite de barrio corresponde a la capa del POT de la Alcaldía de Barranquilla, CC BY-SA 4.0. Los números siguientes son identificadores de vías de OpenStreetMap.

| Predio o fachada | Edificios cuya representación base se sustituye |
| --- | --- |
| [Duville 1159178233](https://www.openstreetmap.org/way/1159178233) | 711807135, 1159178227, 1159178228 |
| [Vivace 1159178235](https://www.openstreetmap.org/way/1159178235) | 711807129, 1159178226 |
| [L’Unique 1159178234](https://www.openstreetmap.org/way/1159178234) | 674911429, 674911430, 711807133, 711807134 |
| [American Golf · fachada, ala baja e interiores](rioAmerican82.md) | 697242600, 562640475 |

Los contornos de las cinco torres de Duville y Vivace y los dos del hotel se simplificaron con cuerpos rectangulares alineados a sus lados. El recorte local de L’Unique todavía clasifica el predio como obra y conserva cuatro construcciones anteriores. En ese predio se representó el proyecto publicado, con posiciones estimadas a partir de su planta general. La escena no certifica su estado de entrega ni la configuración actual de cada acceso.

Las alturas entre plantas, los colores, la vegetación, los detalles del vitral y los acabados de cada vivienda son interpretaciones. En el hotel hay seis encuadres adicionales que permiten ver el frente, el ala baja y los espacios interiores. Las cuatro vistas iniciales están sobre vías públicas y las coordenadas de ocultación se refieren exclusivamente a los modelos gráficos que se sustituyen. La lógica de movilidad corresponde a la capa común.

## Validación local

Desde la raíz del proyecto, ejecutar `node source/barranquilla/norte/comprobarRiomar.mjs`. La prueba utiliza los datos de relieve, los contornos binarios, la malla de barrios y las instancias del taller del juego. Valida que las cuatro posiciones estén dentro del barrio y fuera de las huellas construidas, que cada punto de sustitución seleccione la huella prevista y que las matrices de los dos niveles de detalle sean finitas. Usa un lienzo de prueba para los rótulos, por lo que no evalúa su tipografía en la GPU del navegador.
