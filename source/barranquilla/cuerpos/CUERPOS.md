# Perfiles por planta y corrección del desfase local

Se usan contornos de [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright), construcciones de la [capa distrital 310](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310) y unidades por piso de la [305](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/305). Ambos registros municipales comparten procedencia. Para fuentes y condiciones de uso consultar [Catastro](../catastro/CATASTRO.md) y los créditos del proyecto.

## Resultado del cruce del 27 de diciembre de 2026

El archivo cuerpos.bin aporta información a 1.073 huellas. En 1.001 se propone por primera vez el número de pisos, con 812 de una planta, 174 de dos, 11 de tres y 4 de cuatro. Las otras 72 conservan su estimación previa de altura. El inventario mantiene la procedencia anterior en esas 72 filas.

En 148 huellas se modela la diferencia entre pisos. Hay 150 cambios de perímetro y 156 anillos superiores. En 63 de las 148 participan varias piezas de la 310. En las demás, las unidades superiores de la 305 cubren una parte de la inferior en una misma construcción. El frente, las coordenadas de la planta baja y las 324 numeraciones existentes se conservan. La posición de puertas y ventanas y los remates de las terrazas son aproximaciones. Una huella puede cubrir varias viviendas.

## Decisiones geométricas

1. Se reservan los casos con niveles explícitos, metros OSM, modelos singulares, cubiertas especiales, patios o perfiles anteriores. Se restringe el área a más de 35 y hasta 850 m² en el perímetro distrital. El cálculo no identifica ocupantes ni presupone que todas las piezas correspondan al mismo negocio.
2. Se miden desplazamientos entre pares de contornos pequeños, sin ambigüedad y con forma similar. Para cada consulta se toman hasta 19 referencias a 4–135 m. Se exige un mínimo de 9 y al menos el 60 % a 1,45 m de la mediana. Se limita la dispersión mediana a 1,21 m, la distancia mediana a 95 m y el desplazamiento a menos de 2,85 m. Se ajusta solo la consulta sobre Catastro. Los recortes superiores se trasladan de vuelta y se contienen en su apoyo. El resto del barrio, las aceras y la cartografía se quedan en su sitio.
3. En cada correspondencia se comprueban la rasante, la superficie original sin ajuste y la base del edificio. La intersección de la primera planta, las construcciones y la huella debe cubrir el 67,6 % de la mayor de las dos áreas de referencia. Si falta consenso se exige un 79 % y la consulta se hace sin traslación. Se examina el interior a 85 cm del límite y se descartan piezas vecinas con niveles contradictorios.
4. Se exige la serie de plantas hasta el piso propuesto. Al menos el 89 % del contorno de cada planta agrupada debe caber en las construcciones con ese piso y el 92,5 % de la parte utilizada debe tener apoyo en el piso anterior. Se exige una reducción de al menos 10 m² y del 14,7 % entre unidades de la misma edición para modelar el recorte. Se descartan anillos que invadan la calle o queden sin apoyo tras redondear. Se reutiliza el control de [retranqueos](../catastro/RETRANQUEOS.md).
5. Se descartaron propuestas con mediana satelital superior a la altura modelada en más de 3,5 m usando [Open Buildings 2.5D Temporal 2023](../catastro/satelite/ENSAYO_SATELITAL.md) cuando había al menos cinco muestras válidas y cubrían un 55 % de los píxeles interiores. En 849 de las filas finales hubo este contraste. Las alturas dibujadas usan la convención de 3,12 m por planta. La falta de una planta superior en el registro tampoco descarta obras posteriores.

Se retuvieron 23 controles OSM antes del último filtro de cobertura y tamaño. En 21 se obtuvo el mismo número de pisos. En 675455011 se habrían propuesto dos en vez de uno, y en 741202571 cuatro en vez de ocho. Los dos conservan los datos OSM. Son pocos casos y están sesgados hacia edificios de una planta. El resultado no permite estimar el porcentaje de acierto en otros barrios.

## Reproducción

Además de Node 20 o posterior se requieren Python 3.10+, NumPy 2 y Shapely 2.1+. Desde la raíz, reutilizar los recortes correspondientes a [patios](../patios/PATIOS.md), el perímetro de [cobertura](../catastro/COBERTURA_ACTIVA.md) y las muestras de altura anteriores. Si se usa una caché anterior a la incorporación de n.npy y v.npy, reconstruirla con precalcular.py.

```sh
mapa=dist/barranquilla/datos
capas=/ruta/a/instantaneas
zona=/ruta/a/cobertura/distrito.geojson
dir=source/barranquilla/cuerpos
aux=trabajo_cuerpos
python3 source/barranquilla/patios/precalcular.py "$mapa" "$capas/datos" "$capas/altura/primeras" "$capas/unidades" "$aux/cache"
python3 "$dir/registrar.py" "$mapa" "$zona" "$aux/cache" "$aux"
node "$dir/plantas.mjs" "$aux/activas.csv"
python3 "$dir/enlaces.py" "$aux/cache" "$aux"
python3 "$dir/seleccionar.py" "$aux/cache" "$aux" "$capas/altura/ensayo.npz" "$aux/salida"
cmp "$aux/salida/cuerpos.bin" "$mapa/cuerpos.bin"
node "$dir/prueba.mjs"
```

En perfiles.csv.gz se conservan los identificadores municipales de construcción y primera planta, los índices de las unidades superiores en la caché, la traslación en metros locales y los indicadores de cobertura. El diagnóstico registra las sumas SHA-256. El índice de la unidad superior requiere la misma instantánea. Al cambiar de sistema o biblioteca se debe comparar también el JSON descomprimido. La prueba verifica las fachadas cercanas y lejanas con 2.458 comprobaciones de área de cubierta y colisión.
