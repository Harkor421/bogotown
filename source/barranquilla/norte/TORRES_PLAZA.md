# Torres del Atlántico y Crowne Plaza

La postal `?idioma=es&lugar=torres-atlantico` mira desde el paseo de la carrera 56 hacia el acceso común. La [administración de Torres del Atlántico](https://edificiotorresdelatlantico.com/) distingue el acceso posterior de vehículos por la carrera 57 y la conexión con el paseo peatonal y los parques. Su [manual de bienvenida de 2021, presentación](https://www.edificiotorresdelatlantico.com/wp-content/uploads/2021/04/Manual-de-Bienvenida-2021.pdf#page=3) identifica la torre sur como oficinas y la norte como hotel y apartasuites, con dirección carrera 57 #99A-65.

## Identificación de las manzanas

| Pieza | Registro de planta | Tratamiento |
|---|---|---|
| Torre sur | OSM 683336618, Catastro 310 objeto 32416 | Anclaje interior −3054,9 / −1797,8. Eje del testero entre los vértices −3037,4 / −1775,8 y −3026,7 / −1796,3. |
| Torre norte | OSM 696277618, Catastro 310 objeto 198850 | Anclaje interior −3011,3 / −1833,4. Testero entre −3017,9 / −1806,2 y −2995,1 / −1810,4. |
| Vestíbulo | Predio OSM 670850176 y plantas de Catastro 305 | Se une el espacio entre testeros mediante un cuerpo de 13,25 m de ancho y unos 8,3 m de fondo. El rectángulo de colisión se limita a esta unión. |
| Centro comercial Plaza del Parque | OSM 405245842, Catastro 310 objeto 34670 | Ocupa otra manzana entre las calles 98 y 99. El objeto tiene dos niveles y unos 8563 m² de planta. La unidad superior 63872 y las inferiores 63871 y 63903 son de la capa 305. Este módulo deja libre todo ese predio. |

Las coordenadas de la tabla están en metros de la proyección del juego. El contraste usa los [datos catastrales locales](../catastro/CATASTRO.md) y [OpenStreetMap](https://www.openstreetmap.org/copyright). Las [fotografías de la obra del centro comercial](https://coningenio.co/projectos/plaza-del-parque-barranquilla/) y su [descripción de 2016](https://www.eluniversal.com.co/regional/atlantico/2016/01/22/en-barranquilla-se-construye-novedoso-centro-comercial-de-conveniencia/) ayudan a distinguir ambos sitios.

## Referencia fotográfica

- La [galería de IHG](https://www.ihg.com/crowneplaza/hotels/us/en/barranquilla/baqbc/hoteldetail/photos-tours) y la [vista exterior del hotel](https://www.ihg.com/crowneplaza/hotels/us/es/barranquilla/baqbc/hoteldetail) muestran los paños de vidrio azul, franjas laterales, marquesina del descenso, pórtico blanco y terraza con piscina longitudinal.
- La [serie de Chris Kewish](https://www.chriskewish.com/blog-crowneplazabarranquilla/crowne-plaza-barranquilla) y la [fotografía de calle](https://unsplash.com/photos/a-couple-of-tall-buildings-sitting-next-to-each-other-436k95cDITk) permiten cotejar la orientación de las torres y las rejillas cuadradas cerca de las coronaciones. La [vista frontal](https://doctorpuello.com/) orienta el paño oscuro de entrada y los mástiles.

El modelo conserva las plantas y colisiones de ambas torres en el motor. El registro catastral indica 18 niveles, mientras que las dos huellas OSM tienen 21 y el juego estima 65,52 m. La [nota de apertura del hotel](https://colombia.ladevi.info/tendencias/barranquilla-nuevo-destino-la-marca-crowne-plaza-colombia-n5932) menciona 13 pisos. No se pudo confirmar cómo se contaron los niveles compartidos, de servicio y de estacionamiento. Se propone una retícula visual con 15 bandas de vidrio sobre la base comercial, una coronación y niveles de servicio visibles por el desnivel de la vía posterior. Las cifras de esta reconstrucción son aproximadas.

El espejo de agua, pérgolas, cortinas de vidrio, letreros, carros portaequipajes y jardines son geometría original. La disposición de la terraza sobre el volumen norte, las alturas, el ancho de las terrazas y las caras posteriores se estiman mediante vistas parciales. Las fotografías se consultaron como referencia y no están incluidas en el juego.

## Verificación

Desde la raíz del proyecto se comprueban los anclajes, el acceso y las mallas cercana y lejana con Node 20 o posterior. Con el módulo registrado en `norte.js` también se prueban la colisión del vestíbulo y ambas rutas. El lienzo simulado comprueba la geometría de los rótulos.

```sh
node source/barranquilla/norte/prueba_torres_plaza.mjs
```
