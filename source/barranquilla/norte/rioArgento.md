# La oficina de Argento y sus vecinas en la carrera 64

[Placa 91-218](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-argento-2016&vista=placa) · [Lindero de obra](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-argento-2016&vista=obra) · [Testero mostaza](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-testero-mostaza-64&vista=alero) · [Costado escalonado](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-costado-64-obra&vista=perfil)

## Fuentes y fecha

[Emisora Atlántico, 6 de diciembre de 2016](https://emisoraatlantico.com.co/destacado/dueno-proyecto-se-volo-5-mil-millones-40-clientes-viviendas/) ubica el solar de Argento en la carrera 64 #91-218. La [primera foto](https://media.emisoraatlantico.com.co/2016/12/edificio_argento2-1024x573.jpg) muestra el nombre sobre la franja azul y la placa en la pared a la izquierda. La [segunda](https://media.emisoraatlantico.com.co/2016/12/edificio_argentob.jpg) recoge el costado de la oficina, el lindero metálico y construcciones del fondo. [Caracol Radio, 7 de diciembre de 2016](https://caracol.com.co/emisora/2016/12/07/barranquilla/1481141566_122972.html) documenta el estado del proyecto en ese momento. El juego representa la oficina de esa fecha. No se ha comprobado su permanencia ni el uso actual del solar. Se omitieron el edificio anunciado, vehículos, teléfonos y publicidad de la obra.

| Identificador y huella | Lo que se ve | Interpretación y límites |
| --- | --- | --- |
| `riomar-argento-2016` · [674420459](https://www.openstreetmap.org/way/674420459) | Dos lados de la marquesina, vidrio oscuro, tirador, placa junto a la lámina ondulada, lamas y murete lateral. | Frente histórico. Planta de 18,1 m de ancho y dos fondos de 5,3 y 3,1 m. Una planta, 4,69 m al borde azul. El extremo de la reja, las alturas, los paños intermedios y el reverso son aproximados. |
| `riomar-testero-mostaza-64` · [674308881](https://www.openstreetmap.org/way/674308881) | En la primera toma asoman un testero ocre estriado, pequeños vanos y un alero oscuro. En la segunda se alcanza a ver el extremo del alero a la izquierda. | Parcial. El alero se ubica en la esquina posterior que da al solar, a unos 10,8 m del piso. Cuerpo de 9,78 m y tres plantas estimadas. Se desconoce la fachada a la vía. |
| `riomar-costado-64-obra` · [674308879](https://www.openstreetmap.org/way/674308879) | Se ve una estrecha franja del costado claro a la derecha de la segunda foto. El remate cambia de plano en el perfil. | Parcial. La atribución es probable. El cuerpo de 9,45 m, las tres plantas, el frente, los huecos y el acceso son estimaciones. |
| `riomar-chiqui-64b` · [674308884](https://www.openstreetmap.org/way/674308884) | En las dos fotos hay un remate verde al fondo, sobre una franja clara. | Atribución probable por cruce de visuales. Se actualiza la [ficha del edificio Chiqui](rioDirecciones.md). Siguen pendientes el acceso y los alzados. |

Los tres primeros modelos cubren plantas que carecían de construcción específica. Chiqui ya tenía un modelo de planta. Las piezas conservan centros y entradas separados. El punto de nomenclatura distrital de la placa 91-218, en (−2039,6, −1888,3), está a unos tres metros del centro de la oficina. El ajuste toma como referencia la esquina de la marquesina, los cambios de fondo y la hoja de metal junto a la placa. En el juego las láminas laterales tienen polígonos de colisión y la zona vacía se conserva entre los laterales.

## Comparación en perspectiva

| Vista | Tamaño de referencia | Puntos de ajuste | Error cuadrático medio |
| --- | ---: | ---: | ---: |
| Placa | 1000 × 560 | 12 | 5,27 px |
| Obra | 940 × 527 | 9 | 7,33 px |

La [prueba](prueba_argento.mjs) proyecta los puntos en las dos cámaras, verifica la visibilidad de cada uno y comprueba por rayos los bordes atribuidos a los edificios vecinos. El nivel cercano añade el rótulo y la placa. La vista lateral abarca el espacio libre del solar. La torre y la foto de panorama general del artículo de Caracol se excluyeron de la calibración. Los errores corresponden a esas referencias ajustadas manualmente. No miden precisión catastral.

Para la cubierta verde se usaron los píxeles (75, 318) y (230, 278), separados del ajuste de la oficina. Las dos líneas se cruzan en planta cerca de (−2033,47, −1944,54), a 2,46 m del centro de Chiqui. Sus alturas allí son 12,32 y 11,85 m por encima de la base del edificio. El primer rayo pasa sobre la huella 674308880 a partir de 8,08 m y el segundo pasa a más de 9,3 m sobre 674420457. La prueba incorpora los volúmenes provisionales de 6 y 3,33 m de esas dos plantas. Si se verifica una construcción más alta en ese primer plano, habrá que revisar la atribución. La figura del fondo no se usó para identificar por sí sola el nombre del edificio.
