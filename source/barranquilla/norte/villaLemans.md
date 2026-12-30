# Edificio Lemans · calle 108 con carrera 49E

[Visitar la esquina en el juego](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-lemans). La vista cubre la [huella 707107790](https://www.openstreetmap.org/way/707107790) en Villa Santos. Centro (−4175,60, −1428,40), celda −17006. La identificación del alzado es probable. La evidencia corresponde a la parte alta y a la silueta de la esquina.

## Identificación

- El [directorio de empresas](https://edirectorio.net/empresa/system-and-investments-s-a-s) relaciona el nombre con **calle 108 #49E-11**. La ficha clasifica la dirección en Puerto Colombia. Para ubicar el predio se contrastó con otros dos datos.
- [Cataloxy](https://barrio-villa-santos-ii.cataloxy-co.com/firms/lemans.41166_c.htm) registra Lemans en el tramo de la carrera 49E que arranca en la calle 108, Villa Santos II. El [mapa de Waze](https://www.waze.com/row-tiles/live/base/17/38288/61501/tile.png?highres=true) sitúa «Edificio Lemans» en la misma esquina. Los rótulos de mapas no dan linderos ni posiciones exactas de puertas.
- En la planta de [OpenStreetMap y sus colaboradores](https://www.openstreetmap.org/copyright), el lado de 23,22 m mira a la 49E. El costado de 15,88 m mira a la calle 108. El centro de este segundo frente se proyecta a unos 22 m del eje de la carrera. Es la primera huella al entrar desde la 49E por el lado impar.

## Fotografías

En la [toma amplia desde La Ría](https://cdn2.infocasas.com.uy/repo/img/673e77a1c90f2_infocdn__eis11fliv3sdegtfrzbyyhdqre4kmyzbimkiwdzujpg.jpg), del [aviso 191707653](https://www.fincaraiz.com.co/apartamento-en-venta-en-villa-santos-barranquilla/191707653), la esquina blanca sobresale del arbolado a la izquierda de las terrazas de Elisa. La [segunda toma](https://images.wasi.co/inmuebles/b355202020240820091747.jpeg), asociada al [aviso 8005748](https://inmobiliarianicasia.com/apartamento-venta-villa-santos-barranquilla/8005748), confirma el orden entre la torre blanca y roja al fondo, el bloque blanco de la esquina y Alpha. Los anuncios pueden caducar o redirigir. El juego genera su propia geometría y no descarga estas fotos.

Se ven seis filas de huecos en las plantas altas. A la izquierda hay dos paños de sombra separados por un machón, losas claras, uno de los pisos más cerrado y dos hileras de ventanas verticales hacia la derecha. El lado más corto muestra huecos pequeños y una fila de vanos altos junto al techo. Se distingue un casetón bajo de color claro sobre una franja oscura.

El modelo interpreta los dos paños como balcones retranqueados. Los árboles ocultan la planta de acceso. Se suponen siete niveles de 3,12 m, incluidos los bajos. El cuerpo llega a 21,84 m y el remate a 24,3375 m. La distribución exacta de las hojas, las barandas de vidrio, la ventilación del zócalo, las jardineras y el acceso por la calle 108 son estimaciones. Quedan pendientes la placa, una toma a nivel de calle, la planta baja y las caras ocultas. No se añadieron rótulos ni números de puerta.

## Contraste de posición y escala

Se ensayó una cámara en el entorno de La Ría en (−4110,8, −1180,1), con altura de ojo de 97,78 m en la escala vertical del juego. En la imagen de 1000 × 750 se usaron centro (500, 375), focal de 404 px, giro de −0,099 radianes desde −Z hacia +X, inclinación de −0,04 y alabeo de 0,034. Es un ajuste visual. Los parámetros originales de cámara se desconocen.

| Referencia | Horizontal observada, px | Proyección del modelo, px |
| --- | ---: | ---: |
| Centro alto de Alpha | 650 | 659 |
| Centro alto de Tower 19 | 758 | 761 |
| Torre de Galicia junto a la calle 105 | 871 | 872 |
| Centro de la piscina infantil de Quintas de Bellavista | 574 | 573 |
| Esquina blanca en primer plano | 416–458 | 410–456 |

El error en la vertical de la piscina alcanza unos 19 px. La comparación de altura a distancia es más útil en las torres. En la columna de huecos alrededor de x = 424 px se aprecian centros en y ≈ 436, 441, 447, 452, 458 y 463. La separación es de unos 5,4 px. En la proyección el paño hacia la 49E queda a 239–251 m de profundidad. El intervalo de 3,12 m corresponde a 5,0–5,3 px. La [planta 624212971](https://www.openstreetmap.org/way/624212971), detrás de la esquina hacia la 109, se proyectaría entre x = 453 y 486, con apenas 3,7–3,9 px por nivel. Tampoco encaja con la torre roja y blanca a x ≈ 390–418. Se mantiene sin atribución.

## Prueba

Desde la raíz, ejecutar `node source/barranquilla/norte/prueba_villaLemans.mjs`. El ensayo aislado usa la malla de terreno, el taller del juego y cinco rayos por distancia de dibujo. Se obtuvieron 239 instancias intermedias y 523 cercanas. Los dos extremos de la silueta se comprueban contra la foto y se mide el remate.

En una prueba adicional con las plantas y vías del juego se identificó un único anclaje. La cámara quedó fuera de las huellas con un radio de 0,71 m. Las 4707 muestras de las cajas de detalle no alcanzaron predios vecinos y quedaron como mínimo a 3,66 m del borde de la calzada. Las muestras no comprueban la escena completa, los árboles generados en el andén ni la iluminación final del navegador.
