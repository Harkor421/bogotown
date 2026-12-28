# Quilla Vice

Barranquilla y parte de su área metropolitana, en 3D para navegador. La partida comienza en la Circunvalar, mirando hacia la Ventana al Mundo. El acceso a Bogotá está en la pausa. En la portada original de Bogotá, pausa y elige **Quilla Vice · Barranquilla** para volver.

## El norte, los parques y los conjuntos

Abre el mapa con **G** o toca el minimapa. En **Norte** hay [17 vistas de Villa Santos, Riomar y Buenavista](norte/README.md). **Street View** permite contrastar el lugar en una pestaña externa. La cobertura depende de Google.

Elige **Semáforos**, **Paraderos** o **Huecos** para ver los puntos más cercanos. Puedes filtrar las otras zonas de la ciudad por barrio, cruce o ruta. Prueba `99 53`, `A9-3 17` y `83 42B` en cada categoría. **Viajar** abre una vista a pie y **Ruta** traza el recorrido. La posición de cámara puede separarse del poste para verlo de frente.

El [inventario de movilidad](transito/TRANSITO.md) tiene 1.134 postes de semáforo repartidos entre 674 nodos con elementos visibles y 650 paraderos dibujados. No todos los puntos representan intersecciones distintas. Las [nueve escenas de daños](calzadas/REPORTES.md) usan informes de distintas fechas. Esta información recrea el entorno del juego. No es una fuente de navegación en tiempo real.

El mapa distingue 338 parques y 365 zonas residenciales. En 264 recintos hay indicios directos de cerramiento. Otros 47 tienen límites estimados a partir de accesos restringidos. Los 54 restantes conservan su contorno sin añadir un muro. Los trazos discontinuos indican vías internas, privadas o peatonales. La ruta hacia un parque termina en una calle pública próxima. **Viajar** permite comenzar el recorrido a pie en el interior. Consulta las [referencias de parques](parques/ARTE.md) y [porterías](conjuntos/PORTERIAS.md).

## Miramar

Usa **G** o toca el minimapa y busca **Barcelona**, **Tarragona**, **Brisas del Mar**, **Torres de Montreal** u **Horizontes de Miramar**. El mapa marca el conjunto y la salida hacia la calle. En la galería hay 365 zonas residenciales con enlaces a pie y desde el aire. En el juego pulsa **V** para cambiar la vista. Las [plantas y fachadas de Miramar](miramar/MIRAMAR.md), los [adoquines](entorno/ADOQUINES.md) y el [relieve](relieve/RELIEVE.md) tienen controles independientes.

Para ver las seis torres de Barcelona usa `?idioma=es&lugar=barcelona&vista=aerea`. Para volver al nivel de la calle abre `?idioma=es&lugar=barcelona`. El perfil de elevación en el recorrido permite escoger el metro de salida en los primeros 120 m de seis tramos.

## Abrir la ciudad

Para probar la rama desde cero, clona el fork y entra en su carpeta.

```sh
git clone --depth 1 --branch feat/barranquilla https://github.com/Harkor421/bogotown.git
cd bogotown
```

Usa un navegador reciente con WebGL 2 y descompresión gzip mediante DecompressionStream. Desde la raíz de la rama `feat/barranquilla`, ejecuta una de estas opciones.

- Para jugar o crear una sala en el mismo equipo, ejecuta `node source/barranquilla/servidor.mjs` y abre [Quilla Vice](http://127.0.0.1:8000/barranquilla/?idioma=es).
- Para servir los archivos estáticos, ejecuta `python3 -m http.server --directory dist 8000` y abre [la entrada de Barranquilla](http://localhost:8000/barranquilla/index.html?idioma=es).
- Para jugar en una red **local de confianza**, ejecuta `node source/barranquilla/servidor.mjs 8000 --lan`. Todos deben abrir la misma dirección de red que imprime el servidor y elegir el mismo código en **Sala**. No expongas este servidor de desarrollo a Internet. No tiene cuentas, autenticación ni cifrado.

El servidor propio admite hasta doce participantes por sala y sincroniza alias, posición, vehículo, color y chat. El tráfico y el avance del juego se calculan en cada equipo. En alojamiento estático se usa BroadcastChannel entre pestañas del mismo origen. La disponibilidad entre archivos abiertos desde disco depende del navegador.

## Recorrer las lomas y las vitrinas

Pulsa **G** o toca el minimapa, busca **Subida de Miramar** o **Bajada de Miramar** y elige **Viajar** para arrancar en carro. Con **Recorrer** puedes explorar a pie. Busca **Lomas de Miramar** para encontrar otras cuatro salidas.

Para subir por Miramar, abre `?idioma=es&calle=15047_1064&vehiculo=auto&relieve=1`. Para bajar por la otra calzada usa `?idioma=es&calle=41840_275&vehiculo=auto&relieve=1`. En las pendientes del 3 % o más se ven altitud y pendiente aproximadas. La opción `relieve=1` mantiene el indicador al circular por tramos llanos. El terreno está activo en toda la ciudad. Consulta el [método y los controles](relieve/RELIEVE.md).

Prueba `?idioma=es&lugar=hueco-69&vehiculo=auto` o `?idioma=es&lugar=hueco-35d&vehiculo=auto` y acelera en línea recta. Los [daños históricos](calzadas/CALZADA.md) no acreditan la situación actual de esas calles.

Las fichas de [marcas](marcas/MARCAS.md) distinguen los gráficos de la rama del catálogo de uso personal. En [Portal y Viva](camaras/CAMARAS_ATRIOS.md) se puede viajar al encuadre de 83 negocios.

## Buscar una casa o comparar una fachada

En el mapa escribe **Carrera 53 #48-154**, selecciona la dirección y toca **Recorrer**. Prueba también **Drogas Azteca** para ver sedes del censo de septiembre de 2025. El [índice de numeración](direcciones/NUMERACION.md) describe la precisión de las posiciones.

Para conocer el aspecto histórico de una calle, abre `?idioma=es&foto=189328035` y toca **Ver fachada** en la ficha. Puedes comparar el [pasaje de la calle 53](FRENTES_CENTRO.md), [la calle 47](CRUCE_47.md), [la carrera 50B](BARRIO_ABAJO.md) y [El Rosario](ROSARIO.md). Las [casas de una y dos plantas](CASAS.md) combinan geometría cartográfica con acabados aproximados. Para las cifras del distrito consulta [Fidelidad](FIDELIDAD.md).

## Edificios y locales

Abre el mapa con **G** o tocando el minimapa. Escribe `mcdonalds`, `Único`, `Parque Alegra`, `Mirage 57` o el nombre de una tienda. Selecciona la sede y elige **Viajar**. **Ruta** traza el camino hasta el acceso vial. Acerca el mapa para ver las plantas y nombres.

La URL admite `?idioma=es&lugar=mcdonalds-93` y los demás identificadores de [sucursales.js](../../dist/barranquilla/sucursales.js). En la copia portátil se puede optar por una vista inicial con `node source/barranquilla/portatil.mjs Quilla-Vice.html mcdonalds-93`.

En Buenavista I las escaleras del centro comunican la planta baja y el piso superior. En las galerías de Buenavista I y El Mercado se puede viajar directamente a los 50 módulos con nombre. Los 91 resultados de Viva y Portal del Prado llevan al atrio correspondiente. En Villa Country otros 64 destinos reparten las llegadas entre P1, P2, P3, S1 y S2. Cambia de planta con **Visitas**. Las 41 referencias del Americano, siete de Miramar y Smart Fit de Villa Country se visitan desde la calle. Los planos y la vigencia de las tiendas tienen diferentes grados de certeza.

## Interiores y patio del hotel

Selecciona **Interiores** en pausa o en Postales. Cerca de una visita aparece **Entrar** en la barra de acciones. Pulsa **Visitas** para cambiar de lugar o **Salir** para volver al exterior. La cámara comienza a la altura de los ojos. Arrastra la escena para mirar hacia arriba o cambiar de rumbo. Usa la palanca izquierda para caminar.

Puedes entrar directamente desde el enlace añadiendo `&interior=1` al destino, por ejemplo `?idioma=es&lugar=portal&interior=1`. El destino de la foto cuenta para la misma colección que la fachada.

| Clave | Visita | Acceso |
| --- | --- | --- |
| `villa-country` | Galería principal, pisos superiores y sótanos | Menú o botón Entrar y después Visitas |
| `portal` | Atrio, fuente y corredor del Portal del Prado | Menú o puerta de la carrera 50 |
| `viva` | Atrio y galería de Viva | Menú o entrada principal |
| `buenavista` | Galería bajo la bóveda de Buenavista I | Menú o botón Entrar |
| `mallplaza` | Plazoleta de El Mercado | Menú o botón Entrar |
| `malecon` | Mercado Caimán del Río | Menú o escalinata desde el Gran Malecón |
| `catedral` | Nave de la Catedral María Reina | Menú o botón Entrar |
| `prado` | Patio de la piscina del Hotel El Prado | Menú o botón Entrar |

El [registro de referencias visuales](REFERENCIAS.md) detalla las fotos de cada lugar, los planos empleados y los elementos aproximados. Se recorren sectores seleccionados. Las escaleras mecánicas, las vitrinas y las plantas superiores son decorativas.

## Un primer recorrido

1. Acelera con **W**. Gira con **A** y **D**, frena con la barra espaciadora y baja con **E** una vez te detengas.
2. Pulsa **G**, busca un barrio, calle o sitio y elige **Ruta** para seguir la línea rosada. **Viajar** te lleva directamente. El mapa se puede arrastrar y ampliar.
3. Prueba **X** para correr por la Vía 40 con el deportivo o la moto. Hay tres segundos de cuenta atrás. En el recorrido de 3,2 km debes cruzar once puertas. Se guarda tu mejor tiempo.
4. Pulsa **U** para subir al Transmetro. Puedes comenzar en Joe Arroyo, en el Portal de Soledad o en una estación intermedia. Con **E** bajas en la última parada. El botón ×1 cambia a velocidad triple.
5. Con **T**, escoge la avioneta y mantén **W** unos segundos. Toma altura con **Q**, desciende con **Z** y vuelve a la cabecera con **R**.
6. Visita el ecoparque y San Nicolás con **J**. Llegas a pie al sendero y la plaza, igual que en el acceso al Caimán del Río en el Gran Malecón. El GPS de vehículos usa el acceso por calle. Toma fotos con **F** y descarga las que quieras conservar. El progreso registra los lugares visitados, sin almacenar las imágenes.

| Tecla | Acción |
| --- | --- |
| WASD, Shift, espacio | Moverse, correr y saltar o frenar |
| E | Subir, bajar, salir de una visita o hablar con un peatón cercano |
| I | Entrar o abrir el menú de visitas |
| G, T | Mapa y garaje. El Transmetro del garaje se conduce manualmente |
| K | Trabajo de taxi, servicio de bus, domicilio o mandado a pie. Repite para ver o cancelar |
| C, V, arrastrar | Cambiar cámara, vista aérea y giro libre |
| Y | Activar el [recorrido de calle y fotos](CALLES.md). En el mapa, toca Recorrer y luego Fotos. Las flechas laterales giran la vista y las verticales desplazan la cámara por la vía |
| P | Comprar una casa por $15.000 del juego, regresar o cambiar de camiseta |
| M, B | Activar sonido y usar el pito |
| L, Enter | Sala y chat |
| H, Esc | Ayuda y pausa. Puedes ajustar gráficos, idioma y el paso del tiempo |

En celular puedes girar la pantalla en cualquier momento. Usa el control de la izquierda para girar o moverte y el pedal turquesa para acelerar. El pedal rosado frena y, después de detenerte, activa la reversa. El botón P acciona el freno de mano. A pie verás los botones para correr y saltar. Con la avioneta acelera hasta despegar y desliza el control hacia arriba o abajo para cambiar de altura. Arrastra el paisaje para girar la cámara y separa dos dedos en el mapa para ampliar. En la pausa también están las postales, los recorridos en bus y la carrera.

El juego admite mando estándar. El perfil local `quilla-vice.1` conserva dinero, récord, casa, postales, ropa, pintura, hora y preferencias gráficas. Se guarda por separado del perfil de Bogotá. El idioma se conserva al pasar de una ciudad a otra.

Al cambiar el idioma en un paseo, se recuperan el lugar, la hora y la cámara si la pestaña permite almacenamiento de sesión. Lo mismo ocurre al volver a Quilla Vice desde la pausa de Bogotá en el mismo servidor y la misma pestaña. Los enlaces a un destino nuevo tienen prioridad. El vehículo vuelve detenido. La vuelta no conserva el carro que dejaste parqueado, la ruta del GPS ni un trabajo en curso. Durante vuelos, carreras y recorridos como pasajero, el cambio de idioma vuelve al punto de partida del enlace. La edición independiente abre Bogotá en otra pestaña.

## Datos y modelos

El recorte proviene de [Colombia en Geofabrik](https://download.geofabrik.de/south-america/colombia.html) del 26 de diciembre de 2026, 21:21 UTC. La base derivada se distribuye en `dist/barranquilla/datos/` bajo [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) con atribución a [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright). El código, las texturas procedurales y los modelos originales siguen la licencia MIT del repositorio. Ver [créditos](../../CREDITS.md).

El recorte contiene 28.868 trazas de vías, 123.191 segmentos, 369.386 contornos OSM, 439 topónimos de barrios y poblaciones, 4.394 sitios OSM y 2.456 polígonos de agua y usos del suelo. Se añaden por separado 2.416 construcciones de Catastro, 86 piezas adicionales con pisos contrastados, [882 construcciones con todas las plantas contrastadas](catastro/ADICIONES_305.md), los recuentos de pisos y 181 polígonos con nombre del POT. Del total de 372.770 volúmenes, 250.038 tienen el centro dentro del perímetro del IGAC. El juego retira 49 volúmenes OSM y seis municipales y suma 27 piezas singulares. El [informe de cobertura](FIDELIDAD.md) detalla las sustituciones y las inferencias de altura. El detalle se carga en celdas de 256 metros. El horizonte usa cajas orientadas simplificadas.

La proyección usa metros, con `x = (longitud + 74.8) × 109288` y `z = (11 − latitud) × 110615`. El eje Y es vertical. Las huellas se guardan en decímetros. El suelo es plano. Los contornos cóncavos se usan para las cubiertas, el mapa, las fachadas y los choques. Las plantas superiores, los puentes y los desniveles conservan simplificaciones. Véase [cobertura y límites](FIDELIDAD.md).

La geometría de Transmetro se apoya en las relaciones OSM [S1](https://www.openstreetmap.org/relation/2382290) y [R1](https://www.openstreetmap.org/relation/2382291). Se recorren 24,57 km incluyendo ambos sentidos. Las 28 paradas corresponden a 15 estaciones físicas. Los tiempos y las maniobras son simulados. El evento de Carnaval es ficticio y se activa únicamente durante la carrera.

Los veinte destinos admiten enlaces con `?idioma=es&lugar=ventana`. Las claves disponibles son `ventana`, `malecon`, `rueda`, `aleta`, `puente`, `catedral`, `estadio`, `aduana`, `prado`, `abajo`, `buenavista`, `mallplaza`, `viva`, `portal`, `san-nicolas`, `estacion`, `zoo`, `romelio`, `mallorquin` y `pista`. Las fachadas, la vegetación, la decoración, las personas y el tráfico son interpretaciones. La mayor parte de los edificios solo tiene exterior. La torre del ecoparque se aprecia desde los senderos planos. El zoológico representa el acceso y la vegetación. El puente reproduce su tramo central. La sala local, las misiones y la economía funcionan de forma independiente de los sistemas de Bogotá. No hay campaña policial, combate ni servidor de emparejamiento público en esta expansión.

## Regenerar y probar

Conserva el extracto original si necesitas repetir la compilación. El archivo llamado latest cambia al actualizarse Geofabrik. La primera orden lee el PBF completo en memoria. La segunda escribe los datos en el árbol de trabajo.

```sh
node source/barranquilla/extraer.mjs /ruta/colombia-latest.osm.pbf > /tmp/baq.ndjson
node source/barranquilla/compilar.mjs /tmp/baq.ndjson
node source/probar.mjs barranquilla
```

Al cambiar la fecha del extracto revisa los ramales de Transmetro y las huellas que sustituyen los monumentos. La prueba incluye la llegada a ocho espacios visitables, el campo de visión inicial, el recorrido peatonal hacia el mercado, los 20 puntos de llegada a la ciudad, rutas A*, minimapa, desplazamiento y despegue, puentes, paradas, control de postales, escena del Carnaval y un muestreo cada dos metros de la vía de competencia. Las pruebas de salas ejercitan mensajes en memoria. Las pruebas de geometría usan Three.js y lienzos sin píxeles. Complementa con una prueba visual en navegador. Antes de enviar una contribución desde una copia completa del proyecto, sigue [CONTRIBUTING.md](../../CONTRIBUTING.md).

Las capas de [Catastro](catastro/CATASTRO.md) se generan aparte. Sigue [las instrucciones del complemento](catastro/COMPLEMENTO.md), del [segundo cruce](catastro/TORRES_EXTRA.md) y de [los materiales](catastro/MATERIALES.md). Ejecuta `python3 source/barranquilla/catastro/barrios.py /ruta/al/informe/barrios.geojson` para compilar los límites del POT. El paquete de [comercios adicionales](overture/COMERCIOS.md) usa Overture Places. Las copias comprimidas están incluidas en el juego.

## Edición portátil

La versión para servidor no requiere compilación. Para empaquetar solo Quilla Vice como un HTML autónomo, la herramienta opcional usa esbuild. El enlace a Bogotá del HTML portátil apunta al sitio de Bogotá y requiere Internet. El juego de Barranquilla funciona sin conexión.

```sh
npm install --no-save --package-lock=false esbuild@0.28.2
node source/barranquilla/portatil.mjs Quilla-Vice.html
```


## Publicar solo Quilla Vice

La siguiente orden genera una carpeta estática nueva con los módulos, las licencias y el mapa de Barranquilla. Ejecútala en la raíz del repositorio. Puedes publicar la carpeta en Vercel sin instalar dependencias. El enlace de Bogotá abre bogo.town.

```sh
node source/barranquilla/estatico.mjs quilla-vice
```

## Cómo se modelaron los sectores

- Los dos centros comerciales Buenavista siguen las vías OSM 48959779 y 211551494. Hay una pasarela sobre la calle 99 y una segunda, curva, sobre la carrera 53 hasta Mallplaza. La planta de Mallplaza usa la vía 742976149. La fachada incluye el jardín vertical y una cartelera ficticia del juego.
- Los modelos de [Viva](https://ccviva.com/sites/default/files/2025-05/viva-barranquilla-fachada.jpeg) y [Portal del Prado](https://www.msingenieria.com/public_html/proyectos/cc-portal-del-prado) usan las huellas 1076158347 y 409939006. Las referencias visuales orientan la forma de las entradas y el diseño del vidrio y los muros. Se puede caminar entre la calle y las galerías de planta baja. No se simula el tránsito de clientes.
- En el Gran Malecón, el punto de llegada peatonal se orienta hacia la boca del [Caimán del Río](https://www.elheraldo.co/entretenimiento/2019/10/22/caiman-del-rio-abre-puertas-en-el-gran-malecon-674611/). Los colores y la posición del letrero, los juegos del [sector Nativo](https://www.elheraldo.co/barranquilla/2024/05/19/sector-nativo-la-nueva-zona-recreativa-del-gran-malecon-que-inauguro-el-alcalde-char-1095527/) y los puestos son aproximados. Las texturas se generan al abrir el juego.
