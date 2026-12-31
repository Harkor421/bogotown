# Central Garden · pabellones de la calle 99

[Ver el ventanal](../../../dist/barranquilla/index.html?idioma=es&lugar=palmas-garden-pabellones&vista=ventanal) · [Comparar las cubiertas](../../../dist/barranquilla/index.html?idioma=es&lugar=palmas-garden-pabellones&vista=cubiertas) · [Ver el costado](../../../dist/barranquilla/index.html?idioma=es&lugar=palmas-garden-pabellones&vista=lateral)

## Dos fotos y dos posiciones probables

En la [panorámica del aviso 10102775](https://www.fincaraiz.com.co/apartamento-en-venta-en-buenavista-barranquilla/10102775) de FincaRaíz se distinguen la cancha, la plazoleta y el vaso de los niños cerca del borde inferior. En el extremo opuesto, entre la piscina y la calle, asoma una cubierta oscura detrás de un volumen claro. La [fotografía de 1000 × 750 píxeles](https://s3.amazonaws.com/static-prod-asset.fincaraiz.com.co/site/fincaraiz_service/media/listing/75cdfa94-abfe-4c26-b725-f7229f56d0f5/photos/75cdfa94-abfe-4c26-b725-f7229f56d0f5_1_True_d672bb1b-87c8-448e-a5ba-1a6b0a767e7f.jpg) distingue también un cuerpo más próximo a los juegos infantiles, fuera de esta intervención.

La [vista de 750 × 1000 píxeles](https://cdn2.infocasas.com.uy/repo/img/690268c1e5a0b_infocdn__qwemwsw2yr9s1swshtmwcgha9cwf2joq8jjbtl0ujpg.jpg) del [aviso 193042946](https://www.fincaraiz.com.co/apartamento-en-arriendo-en-buenavista-barranquilla/193042946) deja ver el pabellón de césped con dos paños de vidrio, entrepaño blanco, hueco en sombra y un borde claro de cubierta. Más atrás asoma otro techo oscuro con una franja blanca. Los dos ángulos concuerdan en el contorno de la piscina, el solado y el muro del fondo, pero difieren en el detalle de las paredes.

La [presentación de Londoño Gómez de julio de 2022](https://londonogomez.com/sites/default/files/2022-07/CENTRAL%20GARDEN%20presentacion%20actualiza%20jul22.pdf#page=11) coloca la plazoleta junto a las torres. En [otra ficha de la promotora](https://londonogomez.com/sites/default/files/2022-02/Londo%C3%B1o%20Gomez%20-%20CENTRAL%20GARDEN.pdf#page=1) figura la calle 99 #64-51. [Ciencuadras](https://www.ciencuadras.com/proyecto-de-vivienda/londono-gomez-sas-central-garden-apartamentos-barranquilla-1552) registra la dirección comercial en la carrera 65 #99-109. Ninguna de estas referencias identifica inequívocamente las dependencias que ocuparon cada pabellón. El juego no asigna nombres comerciales ni añade un acceso a la 65.

## Alcance por planta

Las dos plantas rectangulares de [OpenStreetMap y sus colaboradores](https://www.openstreetmap.org/copyright) están dentro del predio de Central Garden. Sus centros no coinciden con los obtenidos al proyectar el fondo de las fotos. Se conserva cada ancla para retirar el volumen genérico de la escena. Los modelos y sus colisiones se colocan en las posiciones estimadas por correspondencia de tamaño, orden y orientación. La asociación individual sigue abierta. Podrían ser construcciones modificadas o sustituidas.

| Ancla | Centro anterior (x, z) | Centro de juego (x, z) | Evidencia y límites |
| --- | --- | --- | --- |
| [679342348](https://www.openstreetmap.org/way/679342348) | −2667,68 / −2236,90 | −2675,44 / −2225,66 | Frente de 18,10 m hacia la piscina. Ventanas pareadas, franja blanca y ventanal retranqueado según la segunda toma. El lateral, los peldaños, el fondo de 9,21 m y el tratamiento del césped se estiman. |
| [679342349](https://www.openstreetmap.org/way/679342349) | −2654,80 / −2232,50 | −2664,55 / −2223,88 | Detalle de la cubierta oscura y borde inferior claro. Altura, alero y ventanas tras la primera sala aproximados. La fachada de calle queda pendiente. |

El primer piso se apoya en la cota 66,90 del juego. La caída del terreno hacia la calle permite que el cuerpo posterior se apoye en 65,54. Las dos cornisas se sitúan cerca de 70,25 y 70,20. El paramento delantero termina al este de x = −2685 m y no ocupa el vaso ni su borde. La vigencia de los acabados, el uso actual y las posibles reformas de los dos edificios requieren otra fuente.

## Verificación

La [prueba de escena](prueba_palmasPatio.mjs) utiliza las dos posiciones de cámara ajustadas a las torres. El error cuadrático medio de seis marcas en cada imagen fue de 7,67 y 13,52 píxeles respectivamente. La diferencia mayor, en el arranque del paño izquierdo del edificio claro, ronda 20 píxeles. Los seis rayos por encuadre alcanzan sus paños con menos de 20 cm de diferencia en profundidad en ambas calidades. La referencia visual local no verifica la identidad de los polígonos anteriores.

Se probaron la llegada y las tres perspectivas con 69 instancias a distancia intermedia y 125 a corta distancia. Las comprobaciones incluyen el hueco entre ambos cuerpos, la calle 99 y el rectángulo de piscina. La prueba aísla los pabellones de las capas de las torres, el tránsito y la vegetación exterior.

### Colisión de los pabellones

El inventario conserva los dos identificadores del mapa para seguir la comparación. Al cargar la manzana se retiran únicamente sus contornos de colisión antiguos y se aplican los polígonos del modelo. La torre vecina y la calle mantienen su comportamiento original. Esta corrección no resuelve la identificación de cada construcción histórica.
