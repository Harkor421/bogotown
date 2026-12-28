# Edificios y desniveles del terreno

La comprobación descrita aquí corresponde a la malla inicial. En la revisión de Miramar se añadieron [subdivisiones de 2 m junto a las piscinas](RELIEVE.md) y un desplazamiento vertical común de las alas de Tarragona. Véase la [prueba de las geometrías añadidas](../miramar/prueba.mjs).

La integración requiere únicamente `fachadas.js` en `dist/barranquilla/`, junto a `terreno.js` del juego. La función `crearFachadas(T).crear(lotes,detalle)` devuelve el grupo listo para añadir a la escena, tanto a distancia como en detalle. Los rótulos y placas ya contienen su cota. En los modelos singulares se traslada el grupo completo, incluidos luces, carteles, cubiertas e instancias. Se debe evitar una segunda traslación del grupo en entorno.js y cualquier adición de cota automática a estos rótulos en avisos.js.

## Cálculo

La base de cada pieza se toma de `cota(lote.x,lote.z)`, en el centro de la caja orientada de la huella. Se conserva cualquier desplazamiento vertical local previo del lote. La altura nominal del edificio es `h`. Se busca la cota máxima del terreno entre los vértices originales de la planta. Si supera el umbral, se eleva toda la pieza en la cantidad mínima que deja 1,40 m visibles entre la cota del vértice más alto y la altura nominal de cubierta.

```js
const base = Math.max(cota(x,z) + (lote.y || 0), maximoDeVertices + 1.4 - h)
```

Los faldones, terrazas, avisos, ventanas y placas reciben la misma traslación. El ajuste no modifica las alturas relativas, la malla de suelo ni las cotas de los vecinos. Cada pieza de los complejos compuestos conserva su propio punto de apoyo. Las torres y los locales especiales se dibujan por separado para mantener sus transformaciones independientes y conservan materiales compartidos.

La cimentación recorre el contorno y aprovecha el material y los índices de la manzana. El anillo superior coincide con el perímetro original. El inferior alcanza 34 cm por debajo del mínimo de la base y el terreno perimetral, con una apertura de hasta 3,6 cm para evitar que caras coincidentes parpadeen. Las esquinas comparten vértices. Para localizar el mínimo se comprueban también los cruces de cada arista con las líneas de la triangulación de 8 m usada en terreno.js. Si se cambia el paso o la diagonal, deben actualizarse las intersecciones en la función `cruce`.

Se aprovecha la parte ya enterrada de los muros ordinarios en diferencias menores de 7,5 cm. En piezas especiales se usa una tolerancia de 4 mm y se cierra la base bajo la planta para no dejar un hueco en soportales. El cierre sigue la huella principal, sin extenderse por plazas o jardines exteriores al edificio.

## Comprobaciones

El relieve usado en la comprobación corresponde a `terreno.bin` con SHA-256 `615db0088cb37cb503aa4c668e87ce572778e4101805dbc6f7893165fd3ee391`. Al evaluar las 372.742 huellas activas se encontraron 25 que requerían el margen de cubierta. En las restantes se mantuvo la cota central. La mayor traslación adicional fue de 4,9091 m en la [vía OSM 105830768](https://www.openstreetmap.org/way/105830768). El margen mínimo obtenido fue de 1,399997 m, dentro de la precisión de los vértices Float32.

La prueba en Chromium comparó 126 lotes en los dos niveles de detalle de fachada con la versión anterior. Incluyó los 25 casos de margen, las seis cubiertas a dos aguas, torres, centros comerciales, casas numeradas, edificios escalonados y comercios. Se compararon 643.764 vértices originales y se verificaron las coordenadas de 137 rótulos y 38 caracteres de dirección. Se comprobó además la unión entre la base y cada vértice de los 25 lotes corregidos, con 33 muestras de cota por lado en ambos niveles.

La garantía de 1,40 m aplica a los vértices de la planta y a la altura nominal. No mide la separación interior en puntos que queden dentro de la huella ni la altura de cada terraza. En laderas fuertes, la zona alta puede quedar parcialmente enterrada y la baja puede mostrar un zócalo alto. Las rampas de acceso, la movilidad, los interiores y las siluetas lejanas externas al generador de fachadas siguen bajo control de sus propios módulos.

## Repetición local

Para volver a enumerar los lotes críticos ejecuta `node huellas.mjs /ruta/absoluta/juego/dist/barranquilla` desde una carpeta de trabajo con el script. El análisis deja `corregidos.json` y `laderas.json`. Las filas contienen, en orden, ID de OSM, ID de catastro, categoría especial, número de pieza, x, z, elevación central, desnivel hasta el punto bajo, desnivel hasta el punto alto, altura y tipología. En `resultado.json` queda el resumen de la comprobación de geometría en Chromium.
