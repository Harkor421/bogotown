# Santillana en Buenavista y calle 107 en Villa Santos

## Santillana · Calle 99 #56-48

La [ficha fotográfica de la torre 2](https://img1.wsimg.com/blobby/go/17ebe00b-f11c-48cd-b816-fd57c33b7a36/APTO%20SANTILLANA%201505%20T2%20FICHA%2028072020.pdf) confirma la dirección y muestra el contraste entre la base rojiza, el cuerpo ocre, las cornisas claras y los balcones. En el área común se ven una piscina y una cubierta de teja sobre apoyos de madera. La [ficha catastral de Santillana](https://valortotal.com.co/edificio/barranquilla/conjunto-residencial-santillana) identifica dos torres de 18 pisos entregadas en 2008.

El [material comercial de Marval](https://www.slideserve.com/krikor/santillana-calle-99-entre-carreras-56-y-57-norte-barranquilla) permite distinguir el proyecto original de los rasgos fotografiados años después.

- En la [planta general](https://image1.slideserve.com/1937231/slide6-l.jpg) la primera torre queda junto a la calle 99 y la segunda hacia la 98. Las dos se alinean a lo largo de la carrera 57. La piscina queda hacia la carrera 56.
- La [planta tipo](https://image1.slideserve.com/1937231/slide7-l.jpg) muestra cuatro viviendas alrededor de los ascensores, dos entrantes y dos pares de balcones enfrentados a las carreras. La vista desde la 99 muestra sobre todo los costados de las alas.
- Las [perspectivas de fachada](https://image1.slideserve.com/1937231/slide5-l.jpg) sirven de guía para los retranqueos de las ventanas y las cornisas de los pisos altos. Se usaron los colores de las fotos donde difieren de las ilustraciones.

El destino `buena-santillana` reemplaza únicamente las [plantas 682947251](https://www.openstreetmap.org/way/682947251) y [682947250](https://www.openstreetmap.org/way/682947250). Conserva la ubicación de la entrada en el [contorno 677562762](https://www.openstreetmap.org/way/677562762). Se estiman 3,10 m entre pisos, 55,8 m hasta el último forjado y 58,4 m hasta el remate del núcleo. La división de color en el cuarto piso, la reja y el letrero, los detalles del ático y las medidas del área de piscina son aproximaciones. El nivel de detalle lejano conserva los vanos, las cornisas y el volumen de los balcones.

La [galería del 24 de abril de 2026](santillanaPatio.md) muestra las dos torres en beige claro, los juegos junto a la cancha azul y los tres vasos. Prevalece sobre los colores de las imágenes antiguas. Los dos pabellones conservan sus anclajes y la pieza catastral 32378 se dibuja como cancha elevada en el destino `buena-santillana-piscina`. El uso del espacio inferior sigue pendiente.

## Villa Santos · Conjunto Residencial Palmera Real, calle 107 #49E-60

La [referencia a Palmera Real en la página 4](https://portalhistorico.ramajudicial.gov.co/documents/39413595/70924130/08001310300320080004601.pdf/8e927cea-0010-4b39-be24-5462d279af89#page=4) identifica el conjunto por su nombre y la placa de la calle 107. Se usa para la ubicación, sin deducir la fachada a partir del documento.

El [contorno 1244655637](https://www.openstreetmap.org/way/1244655637) figura bajo el nombre de Palma Real en [Mapcarta](https://mapcarta.com/es/W1244655637). Dos fichas catastrales permiten separar los predios.

| Dirección | Pisos | Apartamentos | Año |
| --- | --- | --- | --- |
| [Calle 107 #49E-60](https://valortotal.com.co/edificio/barranquilla/calle-107-49e-60) | 3 | 36 | 2005 |
| [Conjunto Palma Real, calle 106 #49-21](https://valortotal.com.co/edificio/barranquilla/conjunto-palma-real) | 15 | 29 | 2014 |

El destino `villa-107-49e` usa la dirección de la primera fila y el alcance **Referencia del sector**. Hay nueve plantas de tres pisos en el inventario, de 5,3 a 16,7 m de frente. Se conservan su orientación y tamaño. Las tres más anchas reciben dos crujías cada una y las otras seis una por planta. La suma da doce frentes por nivel. Esa distribución es una hipótesis de modelado, sin verificación de la división de las unidades.

Para el diseño se consultaron [esta ficha de Villa Santos](https://www.fincaraiz.com.co/apartamento-en-venta-en-villa-santos-barranquilla/191775626) y su [fotografía de fachada](https://cdn2.infocasas.com.uy/repo/img/68dc5457882ed_infocdn__100673-26-30100166jpg.jpg). La imagen muestra un edificio del barrio de distinta altura. Se empleó como referencia para los paños rojos con ventanas rectangulares, los balcones blancos de esquina redondeada, la baranda oscura y el cerramiento sobre zócalo. No se pudo comprobar que las fachadas de la 107 tengan esos acabados. El acceso es estimado por la cartografía. Su placa con la dirección es orientativa.

## Pruebas del módulo

Antes de añadir la visita al patio se ejecutó `patiosNorte.js` en JavaScript con una implementación de prueba del taller urbano en los dos niveles de detalle. Cada uno de los once puntos de sustitución cae dentro de una sola planta, con el ID esperado. Se comprobó que las dimensiones fueran positivas, las coordenadas finitas y los centros de las instancias estuvieran dentro del radio de 144 m. Al terminar cada conjunto se restablece la orientación. Se ejecutaron las funciones de los tres rótulos. Esta prueba no evalúa la apariencia en pantalla ni las colisiones con objetos externos al módulo.

Las referencias externas se consultaron para modelar. No se incluyen fotografías, planos ni imágenes de los anuncios en los recursos del juego.

## Vista de la esquina de la carrera 57

La [fotografía del frente y del costado](https://lh5.googleusercontent.com/p/AF1QipPdmLwXYyforet_yoYjXMhiN0HNjthngguySjzC=w640-k-no) en la [galería de Santillana](https://cl.theinformationspot.com/c/barranquilla/edificio-de-apartamentos/edificio-santillana) permite ubicar la fila de arcos sobre las terrazas de la base rojiza. Los pasamanos son claros y los huecos entre los barrotes dejan ver el ventanal. Más arriba se ven los cuerpos ocres, el remate marfil y las molduras bajo los cambios de color. Otra imagen de la misma galería muestra la acera con palmeras y una reja blanca entre pilastras terracota.

Se añadieron los intradoses curvos y las barandas abiertas en las dos torres. El cerramiento sigue el límite y la pendiente existentes. Se conserva la cámara de la portería y se añade `buena-santillana-57` en el cruce. La perspectiva y la repetición del alzado hacia la cara opuesta son estimadas. La planta 32378 se contrastó posteriormente con la galería del patio.
