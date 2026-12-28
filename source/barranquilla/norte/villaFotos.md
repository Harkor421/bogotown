# Diez edificios de Villa Santos

Los siete destinos de `villaFotos.js` añaden fachadas y plantas bajas a diez huellas. Se conservan las colisiones originales de cada edificio. La vegetación, los voladizos y los escalones son visuales. Las fotografías se consultaron para dibujar los modelos y no se distribuyen en el juego.

## Identificación

El nombre de la primera columna se puede usar en el parámetro `lugar`. La llegada es una coordenada pública X, Z expresada en metros locales. Las huellas son identificadores de [OpenStreetMap y sus colaboradores](https://www.openstreetmap.org/copyright). Se cruzaron con las capas de [construcciones](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310) y [unidades](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/305) de Barranquilla en el recorte de diciembre de 2026.

| Lugar | Llegada | Huellas | Niveles dibujados, incluida la base |
| --- | --- | --- | --- |
| `villa-skorpio` | −3540, −1004 | 751540776 | 11 |
| `villa-alameda-towers` | −3790, −947 | 674278639 y 674278642 | 16 y 16 |
| `villa-alameda-100` | −3728, −913 | 751892514 y 751877389 | 15 y 16 |
| `villa-la-ria` | −4093, −1112 | 676318919 y 676318917 | 16 y 16 |
| `villa-onix` | −3846, −1023 | 751884088 | 10 |
| `villa-luxor` | −4026, −1415 | 703270352 | 9 |
| `villa-sunset-100` | −3649, −1023 | 751540779 | 14 sobre el basamento de dos alturas |

## Qué se distingue en las fotografías

**Skorpio, carrera 49C #99-30.** La [Resolución 0067 de 2009](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2024/10/res-0067-2009.pdf#page=2) identifica esta dirección. El nombre del conjunto coincide con el de la cartografía, cuya numeración de puerta difiere. La [foto del aviso inmobiliario](https://www.realtor.com/international/co/carrera-49c-99-30-villa-santos-barranquilla-atlantico-barranquilla-atlantico-310104164633/) se pudo consultar en el índice de imágenes. La publicación original aparece retirada y el enlace del mapa lleva a una búsqueda por dirección. La placa 99-30 se ve a la derecha de la entrada. Se modelaron dos marcos grises con pérgolas blancas, dos series de diez balcones dobles con vidrio verdoso, pasamanos en los laterales, palmas, portón y placa. El terreno gana aproximadamente cinco metros de un extremo al otro. La portería y la jardinería se ajustan a la pendiente. Los diez niveles sobre el vestíbulo concuerdan con la construcción catastral 40714 y la secuencia de unidades hasta la planta 11. La planta base de OSM solo indica seis pisos.

**Alameda Towers, carrera 47 #100-144.** La [constructora](https://www.impulsourbano.com/alameda-towers) confirma 16 pisos en cada torre. La [pareja vista de frente](https://www.impulsourbano.com/statics/images/img/TowersB.jpg) y la [vista oblicua](https://www.impulsourbano.com/statics/images/AtowersImg/imagenes-towers/zonas-comunes-2.jpg) guían la posición de los núcleos, las bandas de ladrillo, el paño vertical claro de la torre occidental, los marcos de los dos niveles superiores y el cambio de ancho de los balcones. Las construcciones 24111 y 23986 también registran 16 pisos. Se estimaron los accesos y el rótulo a nivel de calle.

**Alameda 100-46, carrera 47 #100-14.** Se contrastaron el [proyecto de Impulso Urbano](https://www.impulsourbano.com/alameda/), la [escalera de entrada](https://www.impulsourbano.com/imagenes/Alameda100-46-exteriores/Alameda_100-46_03.jpg) y la [terraza con dos jacuzzis](https://www.impulsourbano.com/imagenes/Alameda100-46-exteriores/Alameda_100-46_15.jpg). La entrada tiene dintel recto, ventanales, pasamanos, dos pilares de ladrillo y rótulo sobre el muro derecho. Los balcones alternan marcos y barandas de vidrio. Se conservaron los niveles de la cartografía del juego. En el oeste, catastro registra una planta adicional, que puede corresponder al remate. En el este el cruce no arrojó una altura independiente.

**La Ría, carrera 47 #102-170.** La [foto desde la acera](https://cdn2.infocasas.com.uy/repo/img/69e28a8807a7c_infocdn__gr35520120260417021354jpeg.jpeg) muestra escalinata ancha, tres rótulos, jardineras, cubierta blanca con dos pares de apoyos metálicos y balcones entre cuerpos de ladrillo claro. Se reprodujo este frente en ambas torres. La segunda entrada es una inferencia a partir de la repetición de la planta. OSM registra 16 niveles y catastro 17 para la construcción 41122, compartida. Hay unidades hasta la planta 16.

**Ónix 48, carrera 48 #100-174.** La [foto de la esquina](https://staticw.s3.amazonaws.com/inmuebles/gr129054420190321105724.jpg) permite separar las ventanas de esquina, el cuerpo de ladrillo, los balcones estrechos del frente, las largas barandas metálicas del costado y el marco blanco superior. Se conservaron los diez niveles del juego. La capa 310 registra nueve en 24681.

**Luxor, calle 106.** La [foto de Inmocreativa](https://s3.webcms.dev/biz/59/files/apartamento-en-villa-santos-de-148-m2-sl34j.jpg) corresponde a [esta publicación](https://inmocreativa.com/propiedades/apartamento-en-villa-santos-de-148-m2). Se interpretaron el panel rugoso izquierdo, la franja de balcones, las ventanas dobles, el acceso acristalado, la escalinata, el rótulo en piedra a la derecha y el jardín. La foto no muestra el remate. Se usó la secuencia de unidades hasta la planta nueve. La capa 310 indica siete niveles en 26284.

**Sunset 100, calle 100 #48-34.** El [rótulo de la foto](https://cdn2.infocasas.com.uy/repo/img/685adb064a6e4_infocdn__aecb43ae-7f0c-465e-a43e-a4d0ab6f9e91.jpeg) se lee sobre el pórtico de color grafito, junto a cuatro cuadros. Se modelaron las ventanas en saliente, las divisiones blancas y las bandas de vidrio. [La ficha con coordenadas](https://co.near-place.com/edificio-sunset-100-calle-100-48-34-barranquilla) sitúa el acceso en 11.0091927, −74.8332228. La construcción 23677 indica 16 niveles. Se aproximó la altura de los balcones y de la base. Sunset View queda en otra manzana. Tanto la dirección de Sunset 100 como la de Alameda 100-46 constan en los [registros distritales de propiedad horizontal](https://barranquilla.gov.co/espaciopublico/personeria-juridica-propiedad-horizontal), resoluciones 0128 y 0109 de 2017.

## Verificación

Desde la raíz se ejecuta `node source/barranquilla/norte/villaFotos.mjs`. Comprueba barrio POT, calle cercana, llegada sin bloqueos, identificación exacta de las diez huellas, primera planta alcanzada por el eje de cámara, matrices y colores finitos en ambos niveles de detalle. Un rayo de Three.js contrasta la posición del ojo con las instancias del propio modelo y el centro de los rótulos. El ensayo no simula tráfico, vegetación generada en el navegador ni la lectura a cada resolución.

Los frentes se modelaron con geometría propia. Se aproximan espesores, número de peldaños, altura en metros, lados ocultos, remates y detalles de jardinería. La discrepancia de niveles entre fuentes puede causar cambios de silueta al pasar a la forma genérica distante. Las referencias no documentan los interiores.
