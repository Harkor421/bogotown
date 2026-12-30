# Villa Santos · Cuatro pisos junto a las carreras 51 y 50

**Nivel de evidencia de las cinco piezas: planta.** Se conservan los contornos de [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL, y los cuatro niveles que figuran para cada uno en el inventario distribuido con el juego. La altura de 12,48 m resulta de multiplicar cuatro niveles por 3,12 m y no procede de una medición. La [numeración distrital](../direcciones/NUMERACION.md) permite distinguir las direcciones de las dos manzanas.

| Huella | Centro X / Z del juego (m) | Destino |
| --- | --- | --- |
| [683450972](https://www.openstreetmap.org/way/683450972) | −3190,3 / −1197,0 | `villa-munich` |
| [751607592](https://www.openstreetmap.org/way/751607592) | −3201,6 / −1200,5 | `villa-51-junto-munich` |
| [751585039](https://www.openstreetmap.org/way/751585039) | −3568,2 / −1240,7 | `villa-50-100-23`, frente de la carrera 50 |
| [751585037](https://www.openstreetmap.org/way/751585037) | −3564,0 / −1227,8 | `villa-50-100-23`, cuerpo hacia la calle 100 |
| [751585038](https://www.openstreetmap.org/way/751585038) | −3577,8 / −1233,7 | `villa-50-100-23`, cuerpo interior |

## Edificio Munich y bloque vecino

La [Alcaldía de Barranquilla](https://barranquilla.gov.co/espaciopublico/personeria-juridica-propiedad-horizontal) registra para el Edificio Munich la resolución 0576 del 2 de noviembre de 2001 y la dirección calle 98 #51-11. En los datos distritales, tanto `CL 98 51-11` como `KR 51 98-11` apuntan a X −3193,8 / Z −1195,0 dentro del contorno de la esquina. El [directorio empresarial](https://edirectorio.net/empresa/criadero-aldepig-s-a-s) también identifica un apartamento en la calle 98 #51-11, Villa Santos.

El [marcador de Edificio Munich](https://www.google.com/maps/search/?api=1&query=Edificio%20Munich%20Barranquilla&query_place_id=ChIJ-7hbEQAt9I4Rr7nXXb9-zJM) se sitúa aproximadamente en X −3195,2 / Z −1191,1, al borde de la misma planta hacia la 51. La posición se estimó a partir de cuatro distancias del directorio para el mismo identificador. El texto del directorio indica #50-11. Se da prioridad a la dirección de la Alcaldía y las dos placas del mapa.

La planta de seis lados al oeste conserva su escalón propio hacia la 51. Queda independiente por falta de identificación de su acceso. No se ha podido confirmar si pertenece a la misma propiedad horizontal. La parcela de [Home Designers](villaEsquinas98.md) hacia la 51B y el recinto de [Castilla Vieja](castillaVieja.md) al otro lado de la 51 permanecen separados. El edificio rojizo en el borde izquierdo de la [toma desde Fénix](villaFrenteFenix.md) queda fuera de la proyección estimada de Munich y se descartó como referencia de su fachada.

## Carrera 50 #100-23

La placa `KR 50 100-23` cae en X −3568,8 / Z −1235,2. Está en el pasillo entre los tres cuerpos, a unos 40 cm de la planta de doce esquinas que da hacia la carrera. El ingreso exacto de cada casa y el lindero jurídico del conjunto siguen pendientes de verificación.

- [Casa 2 en Realtor](https://www.realtor.com/international/co/avenue-50-100-23-unit-casa-2-barranquilla-atlantico-310108951438/) atribuye al número 100-23 una casa de conjunto de varios niveles con terraza, patio y garaje. La [publicación de House 4U en Properstar](https://www.properstar.es/vivienda/118064459), referencia 3452, presenta el mismo texto y anunciante. El área anunciada de 178 m² corresponde a la vivienda, no a la suma de las construcciones. En el segundo portal se anuncian 21 fotos. Las miniaturas accesibles en la página no se pudieron abrir en esta revisión.
- [La ficha del consultorio de la casa 5](https://www.doctoralia.co/perfil/karem-reales-hernandez) especifica que da a la calle 100. El [directorio de especialistas](https://medicourgente.com/psicologo-barranquilla/) sitúa igualmente la casa 5 en la carrera 50 #100-23. La [galería del consultorio](https://colombiahealthcare.com/listing/odontologo-karem-reales-dentista-y-estetica-dental/) contiene imágenes de personas y del interior. No identifica la puerta desde fuera.
- La correspondencia del conjunto con estas tres piezas es probable por la placa, el acceso lateral y la posición de la esquina. Se evitan números de casa sobre las puertas. La planta [677170759](https://www.openstreetmap.org/way/677170759) del otro lado de la carrera queda fuera de este destino.

## Alcance y pruebas

Se usó la extrusión de `plantasNorte.js` sobre cada polígono completo. Los cuerpos conservan retranqueos independientes y siguen la pendiente a su propia cota. Las dimensiones de las puertas y las ventanas, los balcones, la composición de la planta baja, los colores, las cubiertas, las franjas de acceso y los antejardines son propuestas provisionales. No se cuenta como fachada contrastada ninguna de las cinco piezas. El juego no incorpora fotos de los portales como texturas. No se crearon calles interiores ni se alteró la red de colisiones.

Los tres destinos ofrecen la vista `&vista=planta`. En `?idioma=es&lugar=villa-50-100-23&vista=costado` se ve la separación entre las dos piezas que dan a la calle 100.

En la prueba aislada con el relieve, Three.js y el taller urbano se comprobaron los cinco centros y la continuidad entre las celdas −15 y −14. En las dos distancias resultaron finitos los vértices, matrices y colores de instancia. Los rayos de las siete cámaras llegaron al destino correspondiente. La revisión de 8968 esquinas de las cajas instanciadas de cerca no detectó invasión de las calzadas ni de las plantas ajenas. Las masas extruidas usan los propios límites cartográficos y se contaron aparte. En el orden de los destinos de la tabla hubo 275, 190 y 656 instancias de cerca y 133, 102 y 363 de lejos. No se probó el rendimiento en móvil.
