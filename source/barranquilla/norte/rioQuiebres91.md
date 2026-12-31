# La calle 91 al cruzar la carrera 64B

**Nivel planta en los tres destinos.** El Catastro Distrital registra cuatro niveles por obra. Se conservan 70 vértices, la orientación de cada cuerpo y la separación entre ellos. Se estiman 3,12 m por piso y 12,48 m de altura de cuerpo. Las aberturas, puertas, rejas, colores y acabados son provisionales. Todavía falta una fotografía que se pueda asignar a cada uno de estos tres frentes.

| Visita | Obra y centro en metros de juego | Planta | Alzado provisional |
| --- | --- | --- | --- |
| [Centro de la fila](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-quiebre-40930) | `cat_-8008_40930` · −1843,6 / −1830,2 | 20 vértices · 97,970 m² | Ingreso en el retranqueo hacia la carrera 64B, reja a la derecha · #e1cdb5 |
| [Fondo de la fila](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-quiebre-40931) | `cat_-8008_40931` · −1853,6 / −1837,7 | 20 vértices · 97,505 m² | Acceso y paños en orden inverso, con medidas de su propio contorno · #dec9b0 |
| [Esquina](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-quiebre-41028) | `cat_-8008_41028` · −1829,9 / −1821,0 | 30 vértices · 104,500 m² | Vista desde la 91. Los vanos giran con los quiebres del frente, incluidos los cortos junto a la entrada · #dbc4ae |

Las áreas corresponden a la proyección horizontal del contorno en el juego. Los dos cuerpos que miran a la carrera 64B son casi especulares, con unos 2 m libres entre muros. El tercero gira hacia la calle 91 y queda a unos 4,35 m del central. Se mantuvieron tres entradas independientes sin portería, reja de conjunto ni cierre de caminos. La relación administrativa entre las tres obras queda pendiente.

## Comparación de direcciones y fotos

- El [marcador de Unidad Residencial Marbella](https://www.google.com/maps/search/?api=1&query=Unidad%20Residencial%20Marbella%20Barranquilla&query_place_id=ChIJ9wQ5fzMt9I4RLzxQDzeWr48) se proyecta cerca de −1823,2 / −1833,9. Queda fuera de las tres huellas y próximo al lindero de 674166766. La [referencia a la calle 91 #64B-31, página 2](https://portalhistorico.ramajudicial.gov.co/documents/35716770/150381625/ESTADO%2B07%2BJULIO%2B2023.pdf/e5eeb1b5-92ef-4ffd-949d-0b2ca94ff465#page=2) y el [aviso de apartamento al cuarto piso](https://www.fincaraiz.com.co/apartamento-en-arriendo/192148744) aportan pistas sobre el entorno. El aviso indica cuatro niveles y 112 m². No identifica una de las tres obras.
- La referencia distrital **carrera** 64B #91-31 cae cerca de −1854 / −1785,4. La numeración inversa **calle** 91 #64B-31 es una dirección distinta. Más al oeste, las tomas de [Marbella frente a El Trébol](rioVecinas58.md) muestran en el dintel 64-41, sin la letra B. No se trasladaron sus formas, colores ni rótulos.
- En la otra acera está el [registro de la calle 91 #64B-10](https://valortotal.com.co/edificio/barranquilla/calle-91-64b-10), de cuatro niveles con local. La [nota de Caracol Radio sobre Samoa](https://caracol.com.co/emisora/2017/10/28/barranquilla/1509224692_155366.html) incluye una imagen de un cruce con un cuerpo rojo y una torre blanca. La posición de la torre y el ángulo del paso no se han hecho coincidir con los edificios vecinos. Se descartó como evidencia de fachada.

## Comprobación

Ejecutar `node source/barranquilla/norte/prueba_quiebres91.mjs`. La prueba usa el terreno y las mallas finales de ambas escalas. Mide las cubiertas trianguladas, comprueba que el punto de sustitución cae en la planta y revisa el retiro de las piezas respecto de los ejes inmediatos. Desde las tres vistas de calle y las tres vistas de planta, el primer cuerpo interceptado entre los tres corresponde al destino solicitado.

[Catastro Distrital de Barranquilla, capas 105 y 310](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer). Se comparten los perímetros transformados a metros del juego y sus correspondencias bajo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), según la [Resolución GGCD-004-2025, artículo 9](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2025/03/gaceta-1150.pdf#page=9). Identificadores de vías, nombres y referencia de calle de [© colaboradores de OpenStreetMap, ODbL](https://www.openstreetmap.org/copyright).
