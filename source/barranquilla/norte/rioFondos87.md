# Siete plantas en interiores de manzana de Riomar

[Modelo](../../../dist/barranquilla/rioFondos87.js) · [Prueba](prueba_rioFondos87.mjs)

**Todas quedan a nivel de planta, sin foto individual.** Las direcciones de los vecinos se usan para orientar el recorrido. Ninguna de las seis plantas de OpenStreetMap trae un número de niveles confirmado. Se mantiene el cero en esos registros. La séptima pieza sí tiene una planta en el complemento distrital. Se distinguen por su orientación, testeros, frente, cubierta y retranqueos. Los acabados, las puertas y la distribución de los vanos son hipótesis gráficas. No se ha trazado una calle pública que comunique los patios ni se les ha atribuido una portería común.

| Planta | Destino | Centro x / z | Altura del juego | Pisos | Encaje |
|---|---|---|---|---|---|
| [696671579](https://www.openstreetmap.org/way/696671579) | [riomar-nexo-87](../../../dist/barranquilla/index.html?lugar=riomar-nexo-87&vista=planta) | −1913,3 / −1206,8 | 6 m | 0 | Cuerpo de 23,3 × 10,1 m. Comparte todo el testero con la 580. Paso libre de unos 1,3 m hacia 578. |
| [674745618](https://www.openstreetmap.org/way/674745618) | [riomar-patio-618](../../../dist/barranquilla/index.html?lugar=riomar-patio-618) | −1950,2 / −1394,5 | 6 m | 0 | Entre la 619 y la 343. El eje largo sigue el giro de las casas de la 58. |
| [674745620](https://www.openstreetmap.org/way/674745620) | [riomar-patio-620](../../../dist/barranquilla/index.html?lugar=riomar-patio-620) | −1973,4 / −1413,5 | 3,33 m | 0 | Pieza de 6,3 × 15,6 m detrás de la 621, cerca de la placa 86-125. El extremo se separa unos 2,8 m de esa casa. |
| [675181310](https://www.openstreetmap.org/way/675181310) | [riomar-tras-pentium](../../../dist/barranquilla/index.html?lugar=riomar-tras-pentium) | −1897,9 / −1487 | 3,33 m | 0 | Testero a unos 30 cm de Pentium en su extremo más cercano. Se deja ciego el lado de esa linde. |
| [675181313](https://www.openstreetmap.org/way/675181313) | [riomar-costado-313](../../../dist/barranquilla/index.html?lugar=riomar-costado-313) | −1921,6 / −1496,9 | 6 m | 0 | Bloque transversal de 8,5 × 18,7 m con lado largo hacia el espacio interior de la manzana. |
| [675181314](https://www.openstreetmap.org/way/675181314) | [riomar-fondo-153](../../../dist/barranquilla/index.html?lugar=riomar-fondo-153) | −1901 / −1499,8 | 6 m | 0 | Eje próximo al de la 315. Hay unos 2,2 m entre sus fachadas. La placa 86-153 es una pista para la 315. |
| [cat_-8006_295304](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/305) | [riomar-estrecho-57](../../../dist/barranquilla/index.html?lugar=riomar-estrecho-57) | −1918,6 / −1352,2 | 3,12 m | 1 | Anexo de 3,7 × 6,7 m separado del vecino 295303 de dos plantas. |

Las plantas se leyeron de los datos distribuidos de [© colaboradores de OpenStreetMap, ODbL](https://www.openstreetmap.org/copyright) y de la capa 305 del Distrito. Para el contraste se usaron la [capa 105](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/105) de nomenclatura y los lotes ya representados en [rioPatios84](rioPatios84.md) y [rioPatios86](rioPatios86.md).

## Qué permiten excluir las fotos

- La [foto de la piscina de Pentium de la SAE](https://saesas.gov.co/index.php/files/9ecd2a2f-884e-4eb9-a67a-3bfe1ed7255f/9ecd2f5c-7be0-4995-b718-30fc189cf903/images-2.jpg?size=original) deja ver tejas rojas detrás de los barrotes claros entre las columnas 110 y 230 de la imagen de 750 × 1000. Desde la [cámara de piscina](rioPentium.md), el extremo derecho de las tres cubiertas 310, 313 y 314 queda por debajo de la columna 65. El tejadillo puede corresponder al acceso de Pentium o al frente de la 315. No se ha asignado a ninguna de esas piezas.
- En la [panorámica de Duville](https://images.ctfassets.net/8lc7xdlkm4kt/3con0rhUt8hQRW7ZeSN8DC/e062473d29e3935697b31863ac6c27d2/Vista_panor__mica_Duville_Barranquilla.jpg), las mismas tres plantas quedan detrás de Pentium. Se comprobó la oclusión por rayos desde el ojo de la [proyección de la 59B](rioCubiertas59B.md). La 579 se proyecta entre las columnas 36 y 53 en una imagen de mil píxeles de ancho, detrás de la torre en primer plano. Las cubiertas de la 618 y la 620 apenas se separan verticalmente junto al límite de esa torre. El anexo de la 57 mide unos cinco píxeles de ancho en esta proyección.
- El [vuelo de DDES junto a Arte 57](https://ddes.co/fotos/arte57-dron4.jpg) solo deja parte de la 618 y la 620 en las primeras 20 columnas según el [ajuste local](rioCubiertas86.md). El anexo queda al límite y la 579 sale del cuadro. Hacia Pentium hay copas y planos superpuestos. Las [vistas](https://ddes.co/fotos/arte57-dron2.jpg) [contiguas](https://ddes.co/fotos/arte57-dron3.jpg) no resuelven estos bordes con suficiente precisión. La [toma desde la losa de Casa Grande](https://ddes.co/fotos/casagrande-detalle.jpg) mira hacia el colegio y tampoco alcanza la 579.

## Pruebas

La prueba carga tres módulos vecinos con el terreno y las plantas de las celdas. En calidad media registra 107, 62, 30, 21, 60, 81 y 16 instancias. En calidad cercana registra 190, 130, 80, 52, 133, 157 y 37. Se revisan los vértices frente a las plantas contiguas, los 14 encuadres y las alturas de los centros de cubierta. También comprueba las oclusiones desde Duville y la proyección de las cubiertas visibles desde el patio de Pentium.
