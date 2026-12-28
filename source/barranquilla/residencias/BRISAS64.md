# Control de cobertura construido en Las Brisas

A partir de la red y las huellas de la revisión previa, se identificó al menos una construcción en 363 de los 365 recintos residenciales. Se comprobaron los tres casos sin centro de lote interior mediante intersección de polígonos. Los Robles 787186307 ya es a la vez edificio y recinto, aunque el centro de su rectángulo queda fuera del anillo cóncavo. El Bolsillo 1424375297 no tiene correspondencia segura en la capa 310 ni en las huellas del juego. Solo se conoce el perímetro residencial. El tercer caso es el conjunto Las Brisas.

El recinto [Las Brisas de Carrera 64E #86-160](https://www.openstreetmap.org/way/1566988437) contiene en su totalidad la construcción municipal [38688 de la capa 310](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310). Está registrado como edificio convencional en rasante de 4 plantas. La forma de 381,08 m² conserva un patio interior, por lo que un solo anillo exterior falsearía la planta.

Se retrae el contorno 18 cm, se simplifica con tolerancia de 5,5 cm y se redondea a decímetros. La forma se divide por una línea a lo largo del patio. Las dos piezas contiguas suman 357,46 m² sin intersección de área positiva y preservan el hueco de unos 38 m². Se verificó su contención en el contorno original. Antes de esta división la nueva huella guardaba una separación de unos 4 m de las huellas vecinas y 4,33 m del borde de la vía más próxima. El aspecto de la fachada y las cotas métricas no se han verificado.

El archivo brisas64.json es una adición independiente, con las dos piezas 1 y 2 del mismo ID 38688 en la celda -7008, compatible con el formato de las adiciones catastrales. Se agregan a la lista de la celda conservando las restantes y una sola vez. La selección de frente se estima con la rutina de las adiciones generales. Esta incorporación describe una sola construcción.

Reproducir después de generar residencias.json con la misma carpeta de salida. La caché de Catastro debe contener datos/*.geojson de la capa 310 y rasante.json de la compilación de complemento. Requiere NumPy además de las dependencias de residencias.py.

```sh
node /ruta/vecinos.mjs dist/barranquilla /ruta/salida
PYTHONPATH=source/barranquilla/catastro python3 /ruta/brisas64.py dist/barranquilla/datos /ruta/cache-catastro /ruta/salida
```

Se adapta la geometría y el conteo de pisos de la Gerencia de Gestión Catastral de Barranquilla, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Referencias de recintos y ejes de [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright) bajo ODbL 1.0.
