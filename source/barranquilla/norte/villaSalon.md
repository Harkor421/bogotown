# Villa Santos · Calle 101B entre carreras 50 y 51B

El módulo `villaSalon.js` utiliza tres plantas de [OpenStreetMap y sus colaboradores](https://www.openstreetmap.org/copyright) de la celda `-15006`. La [foto de Vivesco desde la calle 101B](https://www.vivesco.co/wp-content/uploads/2024/03/1L1A6789-1024x683.jpg) incluye la casa de balcón verde en la mitad izquierda y un fragmento de la de tejas en el extremo izquierdo. El primer plano corresponde a Villa Rosa, ajena a este módulo. Las fotos se consultan como referencias de arquitectura y no se distribuyen con el juego.

| Destino y planta | Centro local x / z | Evidencia | Altura sobre la cota del centro |
| --- | --- | --- | ---: |
| `villa-yerli` · [751928673](https://www.openstreetmap.org/way/751928673) | −3659,3 / −1322,6 | Extremo del salón hacia la 50. Dos marcadores sitúan el negocio en este sector. Falta una vista frontal exterior de esta pieza. | 8,30 m |
| `villa-yerli` · [677170749](https://www.openstreetmap.org/way/677170749) | −3652,0 / −1334,2 | En la foto se distingue un muro claro con óculo, hueco inferior y banda oscura bajo la teja. Su continuidad con la otra pieza es probable. | 7,95 m |
| `villa-101b-balcon` · [677170750](https://www.openstreetmap.org/way/677170750) | −3651,8 / −1350,1 | Se distinguen el balcón acristalado, los ventanales verdes retranqueados, el alero plano, las columnas claras y la reja blanca de listones horizontales. | 7,44 m |

El inventario del salón adopta el máximo de las dos piezas, 8,299 m. Las alturas de las cubiertas son estimaciones de dos niveles sobre el relieve. No corresponden a una medición de las casas. En el balcón, el número de módulos, el diseño de la puerta, el portón de garaje y las ventanas laterales son aproximaciones. Las vistas `fachada` y `calle` muestran la casa de frente y en la misma dirección oblicua que la foto. El ángulo de la segunda se abre para dejar ver la casa contigua.

## Ubicación y límites del salón

La [publicación del negocio del 16 de septiembre de 2026](https://yerlihernandez.com/una-experiencia-exclusiva-en-barranquilla-yerli-hernandez-presenta-k18-futureiq-la-nueva-era-de-la-longevidad-capilar/) da la calle 101B n.º 50-15. Su enlace al mapa señala 11,0119562 y −74,8334644. La [ficha anterior de Carlos Zambrano Beauty Art Gallery](https://cl.theinformationspot.com/c/barranquilla/peluquer%C3%ADa/carlos-zambrano-peluquer%C3%ADa-beauty-art-gallery) da la misma dirección y un destino a unos cuatro metros del primero, 11,0119208 y −74,8334793. La coincidencia de ubicación no establece una relación entre las empresas.

Se cotejaron esos puntos con las placas de la [capa 105 del Distrito de Barranquilla](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/105) y con el [deslinde en L de la propiedad vecina](https://www.vivesco.co/el-mejor-lote-para-tu-proyecto-inmobiliario-estrato-5-en-el-barrio-villa-santos/). El cruce automático de la pieza pequeña apunta a carrera 50 n.º 101B-8. La placa próxima a la entrada por la 101B figura como 50B-15. Por eso se mantiene la dirección publicada por el salón y no se pintó una placa de predio.

Los dos rectángulos de unos 6,8 × 7,8 m y 7,6 × 11,8 m quedan en la misma esquina, con algo más de seis metros entre ellos. [La Revista Actual](https://www.larevistaactual.com/barranquilla-abre-su-primera-peluqueria-de-lujo-bajo-un-concepto-de-galeria-de-arte-y-belleza/) describe una mansión antigua de 500 m². Esa cifra no determina la planta útil ni la forma de las cubiertas. En el modelo se unieron las dos piezas mediante un zaguán retranqueado. Se añadió un sólido para evitar el paso por el zaguán. No hay una tercera planta censada. La unión, los arcos frontales, la transparencia y la posición de la puerta y de las ventanas se estimaron. Quedan pendientes una fotografía frontal, una vista hacia la carrera 50 y una planta que confirme el reparto de los dos cuerpos.

## Interior visto desde la entrada

La vista `salon` mira desde fuera por el cristal. La referencia principal es el montaje de 2021. La [imagen del sitio actual](https://yerlihernandez.com/wp-content/uploads/2025/10/Image47_yerli-scaled.webp) permite contrastar los pilares de hormigón visto y el muro de piedra. Las siguientes fotos se publicaron el 6 de febrero de 2021 en la galería de La Revista Actual, cortesía de Carlos Zambrano Beauty Art Gallery.

- [Salón de doble altura](https://www.larevistaactual.com/wp-content/uploads/2021/02/2-1024x753.jpeg). La araña de dos coronas, los bordes ámbar y verde alrededor del espejo alto, los sillones, el carril de luz y los casetones del techo orientan la vista del zaguán.
- [Estaciones de lavado](https://www.larevistaactual.com/wp-content/uploads/2021/02/6-1024x682.jpeg) y [lavacabezas vistos desde el lateral](https://www.larevistaactual.com/wp-content/uploads/2021/02/1-1024x682.jpeg). Se representaron los lavacabezas blancos con bases negras en el cuerpo junto a la casa del balcón.
- [Mesa de manicura y pared de piedra](https://www.larevistaactual.com/wp-content/uploads/2021/02/3-1024x682.jpeg). El tablero claro descansa sobre patas negras y los asientos sobre bases de metal. Los rectángulos de color solo marcan dónde cuelgan los cuadros.

Se recreó una distribución aproximada a partir de esas tomas. No hay un recorrido por las estancias interiores. Los sillones, los reflejos, la altura del vidrio y los colores se estimaron. Falta confirmar si la distribución se conserva. No se reproduce el contenido de los cuadros.

## Prueba aislada

Se ejecutaron los modelos en V8 con Three.js y el terreno del juego. Se verificaron tres huellas únicas, matrices finitas, dos niveles de detalle y las proyecciones de las cuatro vistas. El salón dio 134 instancias a distancia intermedia y 530 de cerca. La casa dio 86 y 144.

El barrido de nueve puntos por instancia en planta encontró un margen mínimo de 4,20 m hasta el borde de la calzada y ninguna coincidencia con las demás plantas del entorno. Las cámaras quedaron libres de las huellas y los sólidos propios en un radio de 70 cm. Los rayos de las vistas frontales alcanzaron el salón a 19,33 m y el vidrio del balcón a 18,97 m. La vista oblicua encontró el edificio a 32,75 m. Desde el zaguán, el rayo encontró primero el vidrio a 3,28 m y luego una superficie opaca del interior a 10,44 m. El ensayo no incluye el tráfico ni la vegetación externa.
