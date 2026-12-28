# Conjunto Residencial Barcelona, Miramar

La acera occidental de la Transversal 44, al sur de la calle 99C, corresponde a **Barcelona, Transversal 44 #99-115**. La [resolución 0279 de 2008 del Distrito](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2024/09/res-0279-2008.pdf#page=2) confirma conjunto y placa. El [registro municipal](https://barranquilla.gov.co/espaciopublico/personeria-juridica-propiedad-horizontal) fecha la inscripción el 11 de junio de 2008. El [predio OSM 701496877](https://www.openstreetmap.org/way/701496877) tiene un dígito omitido en 99-15. La [capa distrital de direcciones](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/105) tiene un punto 433890 en el acceso y, entre otros, 322637 y 395379 en la torre sobre la transversal, con 99-115. Al sur quedan Tarragona, de torres amarillas, y el centro comercial Miramar.

## Planta y altura

El [catastro de construcciones](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310) aporta seis polígonos de 251 m² cada uno y 12 pisos, todos íntegramente contenidos en el terreno OSM. Las [unidades de construcción](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/305) corroboran dos viviendas de unos 115 m² por planta, con registros hasta la planta 11 y piezas menores de entre 49 y 58 m² también sobre la 11. Las cinco huellas OSM marcaban 12 pisos. El alzado en metros, la composición exacta de coronación y la ubicación de los elementos de cubierta son estimaciones.

| Identificador catastral 310 | Huella OSM correspondiente | Posición |
| --- | --- | --- |
| 41302, 41303 | 674258127 | Dos bloques contiguos sobre calle 99C |
| 41306 | 684558429 | Transversal 44, al sur de la entrada |
| 40649 | 684558430 | Centro, junto a piscina |
| 41305 | 684558431 | Sur |
| 41304 | 684558432 | Oeste, cerca de Tarragona |

La asignación se basa en posición, vecindad y orientación. En particular el contorno OSM 684558432 solo cubre el 9 % de su equivalente oficial. La corrección debe retirar las cinco huellas OSM y sustituirlas por las seis verificadas. El margen mínimo comprobado desde los seis contornos nuevos a bordes de vía modelados es 6,9 m, y a otra construcción existente fuera del grupo, 8,2 m.

## Referencias para fachadas

- La [ficha SAE 040-435048](https://www.saesas.gov.co/transparencia-y-acceso-a-la-informacion-publica/5-tramites-y-servicios/arriendos/arrendamientos/apartamento-040-435048) identifica torre A y dirección. La toma 17 muestra el acceso, el pórtico blanco entre columnas revestidas y el alzado del patio, con núcleos verticales oscuros, franjas estrechas de ladrillo con óculos entre ventanales rectangulares, balcones pequeños claros y marquesina baja. La toma 21 muestra el balcón exterior con pretil, vidrio transparente y pasamanos tubular. La 13 confirma el óculo.
- El [anuncio de Finca Raíz 193449726](https://www.fincaraiz.com.co/apartamento-en-venta-en-miramar-barranquilla/193449726) corrobora esas barandas y los paños de ladrillo en la terraza. La [vista de dron de La Revista Actual, 19 de agosto de 2023](https://www.larevistaactual.com/centro-comercial-miramar-acompana-la-vida-diaria-de-las-personas/) muestra las cubiertas planas, unas bandas altas de ladrillo y los remates de los núcleos detrás del centro comercial. La repetición de detalles en las seis torres se infiere de su planta común y las vistas parciales. No se ha verificado la letra individual de cada torre.
- La piscina sigue [OSM 975501696](https://www.openstreetmap.org/way/975501696), 50,6 m², a 1,6 m y 8,1 m de las fachadas más cercanas. La vía [975501697](https://www.openstreetmap.org/way/975501697) atraviesa el acceso, paralela a la entrada de aparcamiento [1005481135](https://www.openstreetmap.org/way/1005481135). Datos © [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL. Fotos solo de consulta, sin incorporación al juego.

## Integración local

En ejes.json hay seis entradas ordenadas por catastro. Las coordenadas de huella, en metros del juego, tienen 22 vértices en sentido horario y arranque homologado por arista. Los campos x y z guardan el centro entre extremos de la cara del patio. La base local es (ux,uz), (-uz,ux). Aristas 0 y 5 de la cara interna separadas por 1–4, laterales 6 y 21, paños exteriores anchos en 9 y 18 de 7,2 m. El cuerpo real varía unos centímetros. exteriores.json contiene los contornos de urbanización, vía, piscina y rampa. La posición de la portería según la vía y el punto de placa es aproximadamente (-3844.2,-490.2). Visita de entrada en el juego con `?calle=15047_1064&vehiculo=auto`, y hacia las viviendas del lado occidental desde `?calle=15050_260`.
