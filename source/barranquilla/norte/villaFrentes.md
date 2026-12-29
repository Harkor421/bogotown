# Tres frentes de Villa Santos

Se contrastaron las fotografías con la dirección, la orientación de la vía y el contorno del edificio. Las referencias se consultan desde los enlaces. El juego genera los volúmenes, la vegetación y los detalles en el navegador, sin descargar ni redistribuir las fotos. Las cotas verticales son estimaciones en metros del modelo.

| Destino | Dirección | Huella de juego | Anclaje X, Z | Altura del cuerpo |
| --- | --- | --- | --- | --- |
| `villa-antilia` | Calle 102 #50-15 | [751928666](https://www.openstreetmap.org/way/751928666) | −3779,553 y −1383,566 | 37,80 m |
| `villa-montearagon` | Carrera 49C #100-103 | [751924493](https://www.openstreetmap.org/way/751924493), planta 310-24535 | −3737,798 y −1127,714 | 21,84 m |
| `villa-palmagua` | Calle 110 #49E-104 | [1244655645](https://www.openstreetmap.org/way/1244655645), conjunto [707107805](https://www.openstreetmap.org/way/707107805) | −4242,507 y −1561,036 | 12,48 m más tejado |

## Edificio Antilia

La [Resolución 0603 de 2018 de la Alcaldía de Barranquilla](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2023/06/res-0603-2018.pdf#page=2) confirma el nombre y la placa. La [ficha del proyecto Antilia Tower](https://toplocalplaces.com/colombia/barranquilla/real-estate/antilia-tower/838543739528579) precisa que ocupa la esquina con la carrera 50. Se eligió la primera huella del cruce, que tiene dos fachadas hacia vías públicas. El marcador del directorio, 11.0125515, −74.8344464, cae entre esa pieza y la 1244655620. Se conserva intacta la vecina. Conviene verificar el deslinde en terreno.

En la [galería del edificio](https://cl.theinformationspot.com/c/barranquilla/edificio/edificio-antilia) se revisaron cuatro vistas. En las dos de Piazza Inmobiliaria se distinguen los balcones de vidrio, las franjas verticales de ventilación oscuras, la esquina del vestíbulo de doble altura, los pilares revestidos, el jardín vertical sobre el nombre, los escalones y la puerta vehicular. En las otras dos aparecen el cerramiento metálico y el juego con columpios, cubierta de colores y rodadero azul. Se modeló el jardín circular delante de la recepción y se situó el juego hacia la carrera 50.

El anuncio de la esquina indica doce pisos. [ValorTotal](https://valortotal.com.co/edificio/barranquilla/calle-102-50-15) indica ocho para esa placa. El modelo adopta provisionalmente doce niveles equivalentes, con el vestíbulo ocupando los dos inferiores. Falta una imagen completa del remate para resolver la discrepancia. La continuidad de los balcones superiores y el fondo se extrapolaron.

## Edificio Montearagón

Una [oferta de venta durante la construcción](https://es.scribd.com/document/71764715/CLASIFICADOSWEB1106) relaciona el nombre con la dirección. [ValorTotal](https://valortotal.com.co/edificio/barranquilla/carrera-49c-100-103) registra siete pisos. La [foto exterior de la galería](https://cl.theinformationspot.com/c/barranquilla/edificio/edificio-montearag%C3%B3n) muestra el paño blanco, una columna central de balcones hundidos con barrotes blancos, vanos dobles verdosos a ambos lados y una palma a la derecha. El punto 11.0101029, −74.8341643 cae delante del borde de la planta que mira a la carrera 49C.

La vista disponible es pequeña y está recortada. El nivel de acceso, las dimensiones de las ventanas, el número de barrotes y los vanos traseros son aproximados. Se conservó el quiebre de la pared posterior de la planta distrital. No se añadió un letrero sin evidencia.

## Conjunto Trifamiliar Palmagua

La [Resolución 0026 de 2011 del Distrito](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2024/08/res-0026-2011.pdf#page=2) y el [sitio del alojamiento](https://palmagua.com/) coinciden en la entrada por la calle 110. El registro de conjunto del mapa da otra dirección sobre la carrera 50. El acceso propio sustituye el portón genérico de la residencia 707107805 y mira hacia la calle 110.

La [primera foto de la galería](https://cl.theinformationspot.com/c/barranquilla/edificio-de-apartamentos/palmagua) permite leer tres filas de ventanas de arco rebajado sobre la planta de acceso, ojos de buey con lamas, dos balcones a la izquierda, alero, muro blanco, puertas de barrotes y palmas alineadas. El marcador 11.014141, −74.8388628 está ante la misma cara del bloque. Se modeló ese frente. La profundidad del acceso, las caras laterales y el tejado se estimaron a partir de la huella y del alero. Las imágenes de la piscina y de los interiores no permiten ubicarlos con precisión.

## Geometría y comprobación

Los identificadores, vías y plantas proceden de [OpenStreetMap y sus colaboradores](https://www.openstreetmap.org/copyright), ODbL. La planta 24535 se adaptó de la [capa 310 de Catastro distrital de Barranquilla](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310), CC BY-SA 4.0, según la geometría incluida en el proyecto. Cada destino reemplaza un solo cuerpo del inventario.

En la prueba aislada con el relieve y las mallas del juego se verificaron la pertenencia de cada anclaje a su huella, las matrices finitas, la vista frontal y la visibilidad del rótulo de Antilia desde la cámara. Los dos grados de detalle generan 289 y 920 instancias en Antilia, 151 y 334 en Montearagón, 171 y 245 en Palmagua. La fotografía no cubre las caras ocultas ni permite certificar medidas a escala.
