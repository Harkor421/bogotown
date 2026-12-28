# Banco de la República · Calle 45 con carrera 46

En el mapa se puede buscar «Banco de la República» o abrir `?idioma=es&lugar=banrep`. La llegada a pie queda en el andén a unos 1,80 m del borde rodado calculado. Para ver los tres cuerpos desde arriba se añade `&vista=aerea`.

## Forma y altura

La [ficha patrimonial del distrito, páginas 2 y 3](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2024/08/2-fichas-de-inventario-de-bienes-culturales-inmuebles-consolidadas.pdf#page=3) y la [fotografía del Banco de la República de 2016](https://www.banrep.gov.co/sites/default/files/sala_prensa/comunicados/adjuntos/comunicado_ago_18_2016.pdf#page=1) permiten distinguir la torre biselada, el volumen bajo y el conector. La ficha señala siete niveles y el [registro municipal 7573, capa 310](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310) registra seis pisos. La capa 305 solo aporta la primera planta en el cruce consultado. Usamos los siete niveles descritos en la ficha y conservamos anotada la diferencia. Las alturas de 26,80 m, 13,25 m y 11,62 m son estimaciones gráficas.

Se sustituyó la envolvente de [OSM 681680382](https://www.openstreetmap.org/way/681680382) por los 28 vértices de la planta 310 y se dividió la cubierta por las juntas de los tres volúmenes. El testero alterna una y dos ventanas. La fachada larga tiene cinco franjas de huecos y soportales. Se aproximan las jambas, el mármol claro, la piedra del zócalo, las huellas ocres de la escalera y el atrio. Los reversos, equipos de cubierta y palmas tienen menos referencias. No se reconstruyeron el interior ni el helipuerto histórico. Las imágenes de referencia se consultan en origen.

## Comprobación

Desde la raíz, ejecutar `node source/barranquilla/prueba_banco.mjs`. La suma de cubiertas da 3.893,70 m². Los contornos de las vías y los edificios vecinos quedan fuera del volumen. En cada nivel de detalle se verificaron 3.731 muestras de cubierta, 843 contactos de muros con el suelo y 126 apoyos de la escalera. Las 14 contrahuellas responden al desnivel entre el umbral y el terreno frente a la fachada. En el eje miden unos 14 cm. La pendiente transversal de la acera hace variar la primera entre 7,5 y 21,1 cm según la posición. El recorrido con el motor de desplazamiento excluye tráfico y edificios independientes de la capa de manzanas. Las barandas son decorativas.

Datos adaptados de la Gerencia de Gestión Catastral de Barranquilla, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es). Cartografía © [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL.
