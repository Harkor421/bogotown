# Patios y entrantes de Barranquilla

Se abrieron 131 patios interiores en 89 volúmenes y 2.002 entrantes en 1.908 volúmenes. Siete tienen ambos tipos. En conjunto, los 1.990 volúmenes dejan libres 25.457,43 m² que la envolvente previa cubría. El recorte afecta la cubierta, los muros interiores, la huella del mapa, el sombreado del suelo y las colisiones. Un patio puede ser cerrado por todos sus lados y carecer de acceso desde la calle. Las ventanas y el acabado de los muros nuevos son aproximaciones.

## Criterio

- Se examinaron 235.554 plantas ordinarias activas del distrito. El banco se resuelve aparte con su [planta completa](../BANCO_REPUBLICA.md). El contorno base de [Makro](../MAKRO.md) se procesa antes de su fachada.
- Se cruzaron los contornos de OpenStreetMap con polígonos municipales sobre rasante, coincidentes en pisos cuando había referencia previa. El cruce exige al menos 61 % de la planta OSM y 57 % de la municipal. Para un entrante exterior se exige 66 % y 64 % respectivamente y al menos 42 % del vacío dentro de la envolvente convexa municipal. Así se limita el recorte de fachadas rectas por desfases.
- De 9.433 componentes candidatos quedaron 6.477 después de contrastar las geometrías de trabajo. Al revisar de nuevo las páginas completas, incluidas las unidades pequeñas y las de códigos especiales, 6.164 tuvieron menos de 0,001 m² de intersección por grupo de fuentes. La cobertura municipal de primera planta debe llegar al 80 %. Se comprueban anchura, validez, posibles invasiones de edificios vecinos y coincidencia de los dos vértices del frente original.
- Se reservan 12 cm junto al contorno municipal. Para el redondeo se permiten hasta 30 cm² en el borde, dentro de una banda de 2 mm. Las coordenadas en milímetros sirven para la estabilidad del cálculo. Las fuentes tienen más incertidumbre que ese redondeo.

## Repetir con las mismas extracciones

Desde la raíz del juego, con Node 22 o posterior, Python 3.10 o posterior, NumPy y Shapely 2.1. DATOS apunta a la extracción 310, PRIMERAS a la planta 1 de 305, UNIDADES a las otras plantas de 305. Cada carpeta contiene páginas GeoJSON y fuente.json. DISTRITO apunta al polígono distrito.geojson de la [cobertura municipal](../catastro/COBERTURA_ACTIVA.md). Usar una carpeta de trabajo propia. Los ficheros intermedios de NumPy se leen con pickle y solo deben proceder de la ejecución local. Se puede preparar cache/rasante305.json y activar BAQ_SIN_RED=1 para usar el mismo listado local de identificadores.

```sh
p=source/barranquilla/patios
d=dist/barranquilla/datos
mkdir -p trabajo
node "$p/seleccion.mjs" trabajo/activas.csv
python3 "$p/precalcular.py" "$d" "$DATOS" "$PRIMERAS" "$UNIDADES" trabajo/cache
python3 "$p/cruzar.py" "$d" trabajo/cache trabajo/activas.csv "$DISTRITO" trabajo
python3 "$p/candidatos.py" trabajo/cache trabajo
python3 "$p/contrastar.py" trabajo "$DATOS" "$PRIMERAS" "$UNIDADES" trabajo/cache
python3 "$p/vaciar.py" trabajo/cache trabajo trabajo
cmp trabajo/patios.bin "$d/patios.bin"
node "$p/prueba.mjs"
```

La [auditoría por volumen](patios.csv.gz) registra 532 frentes con referencias al seleccionar los lotes. La capa de [sucursales](../sucursales/SUCURSALES_CALLE.md) añade otro anclaje a esa selección. La prueba en Three.js comprueba las áreas de las dos versiones de cada cubierta, 2.133 discos libres, 460 placas de dirección y sus UV, 14 accesos explícitos, la búsqueda por punto y la entrada de Makro. En cinco visitas genéricas previas el juego reubica al peatón a pocos metros para librar un edificio. El control no incluye tráfico ni hitos externos al inventario de manzanas.

## Fuentes

Gerencia de Gestión Catastral de Barranquilla, [construcciones 310](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310) y [unidades 305](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/305), adaptaciones [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es). Cartografía © [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL. El [diagnóstico](diagnostico.json) separa los motivos de descarte.
