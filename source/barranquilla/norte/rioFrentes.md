# Carrera 58 en Riomar

Las dos piezas conservan el perímetro de la cartografía de [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright) para orientación y colisiones. La geometría de calle usa el centro de cada planta y la altura del terreno del juego. Las fotos sirven de referencia visual y no se descargan durante la partida. La cobertura de ambos frentes sigue siendo parcial.

## Ventanal de la carrera 58

| Dato | Referencia |
| --- | --- |
| Destino y pieza | `riomar-ventanal-58` · `osm_-8006_675026349` |
| Centro de la casa representada | [11.012219, -74.817209](https://www.openstreetmap.org/way/675026349) |
| Punto de observación | [Carrera 58 #86-30, lote 1B, ficha SAE 040-136825](https://www.saesas.gov.co/transparencia-y-acceso-a-la-informacion-publica/5-tramites-y-servicios/arriendos/arrendamientos/casa-040-136825) · [casa desde la que se hizo la toma](https://www.openstreetmap.org/way/675452138) |
| Fotografías | [12, vista al frente desde el balcón](https://www.saesas.gov.co/files/9ecd298c-430e-4807-8322-ecca0594dfb4/9ecd2ea8-7f7b-4c7d-ba13-551c14393bf9/12-12.jpg?size=original) · [11, vista hacia el mismo balcón](https://www.saesas.gov.co/files/9ecd298c-430e-4807-8322-ecca0594dfb4/9ecd2ea8-7526-4e5d-8f7b-f020948e8151/11-11.jpg?size=original) |

La dirección de la ficha pertenece al **punto de observación**. El número de la casa blanca de enfrente queda pendiente. Al proyectar los centros de ambas viviendas sobre el eje de la carrera en el juego se obtienen los puntos (-1862,10, -1373,97) y (-1862,37, -1374,19), separados por 0,35 m. El eje perpendicular desde el balcón cae dentro del frente de 16,4 m de la segunda casa.

La foto 12 permite seguir las divisiones de la ventana oscura, los travesaños blancos, los peldaños claros, el portón peatonal de dos hojas y el giro redondeado de la reja. También muestra las palmeras del jardín, el seto y el muro bajo de la derecha. El borde de la baranda de la foto corresponde a la casa de origen. El remate superior, los paños laterales, el fondo y el número de escalones son aproximaciones. Quedan por comprobar el segundo piso completo y los dos extremos de la entrada.

## Plaza Catalunya y terraza de Mimi

| Dato | Referencia |
| --- | --- |
| Destino y pieza | `riomar-catalunya` · `osm_-6005_697240948` |
| Centro de planta | [11.009595, -74.812430](https://www.openstreetmap.org/way/697240948) |
| Dirección de la plaza | Carrera 58 #82-79 según [Artesanías del Atlántico, local 9](https://artesaniasdelatlantico.com/contacto) y [Lunia, local 19 del segundo piso](https://lunia.com.co/pages/tiendas-fisicas) |
| Sede del café | [Mimi 84 en Plaza Catalunya](https://web.didiglobal.com/co/food/barranquilla/mimi-84-plaza-catalunya/5764607628706319354/) · [ficha de la esquina de la calle 84 con carrera 58](https://www.tripadvisor.es/Restaurant_Review-g297473-d23576427-Reviews-Mimi_Restaurante-Barranquilla_Atlantico_Department.html) |
| Localización de la galería | [Mimi Restaurante & Pastelería](https://cl.theinformationspot.com/c/barranquilla/restaurante/mimi-restaurante-pasteler%C3%ADa) · [11.009646, -74.8125031](https://www.google.com/maps/dir/?api=1&destination=11.009646,-74.8125031) |
| Fotografías | [Terraza y toldo](https://lh5.googleusercontent.com/p/AF1QipMdPAaliXb7fC3Ma7Z1U4V3gu4SA1sbgp5YYDNT=w640-k-no) · [Árbol y sillas](https://lh5.googleusercontent.com/p/AF1QipO8wf2YtOWBe-YrI8N8XEwi6xFAMtbLHfthcPSD=w144-h144-k-no-p) · [Muro de rosas y frase](https://lh5.googleusercontent.com/p/AF1QipMeMjbpNtyZu_yOEd8CkhB4vbZlS_e0LbNpo-H4=w144-h144-k-no-p) |

La dirección comercial del café figura también como carrera 58 #84-1. El punto de la galería cae en (-1366,44, -1066,99), a 6,9 m del borde más cercano de la huella de Plaza Catalunya y a 18,3 m del perímetro de la siguiente pieza. Se escogió el extremo del frente de la carrera 58 próximo al chaflán de la calle 84. Las coordenadas permiten ubicar el café dentro de la planta, pero no fijan los límites del local.

La representación incluye los pliegues de la lona beige, perfiles negros, sofás con laterales en equis y cojines claros, mesas de madera con pedestales de varillas, jardineras y una franja interior visible desde la acera. En ella se interpretan la copa rosada, sillas turquesa, banco verde y mural de flores. Las medidas y el orden de las mesas son aproximados. Las cuatro plantas y los 12,48 m del volumen proceden del juego. Faltan una vista exterior general de ambos lados, la distribución de los demás locales y una verificación de las ventanas de los pisos altos.

## Pruebas de geometría

Con las huellas, relieve, taller y mallas de Three.js del repositorio se comprobó el anclaje singular, la intersección de la cámara con cada frente y la visibilidad de la frase del café. El ventanal no lleva letrero. Las instancias intermedias y cercanas dieron 131 y 454 en la casa, 135 y 982 en la plaza. Se comprobaron las matrices y los colores en ambos niveles de detalle.
