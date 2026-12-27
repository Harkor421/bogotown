# Quilla Vice

Barranquilla y parte de su área metropolitana, en 3D para navegador. La partida comienza en la Circunvalar, mirando hacia la Ventana al Mundo. El acceso a Bogotá está en la pausa. En la portada original de Bogotá, pausa y elige **Quilla Vice · Barranquilla** para volver.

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

## Interiores y patio del hotel

Selecciona **Interiores** en pausa o en Postales. Cerca de una visita aparece **Entrar** en la barra de acciones. Pulsa **Visitas** para cambiar de lugar o **Salir** para volver al exterior. La cámara comienza a la altura de los ojos. Arrastra la escena para mirar hacia arriba o cambiar de rumbo. Usa la palanca izquierda para caminar.

Puedes entrar directamente desde el enlace añadiendo `&interior=1` al destino, por ejemplo `?idioma=es&lugar=portal&interior=1`. El destino de la foto cuenta para la misma colección que la fachada.

| Clave | Visita | Acceso |
| --- | --- | --- |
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
| P | Comprar una casa por $15.000 del juego, regresar o cambiar de camiseta |
| M, B | Activar sonido y usar el pito |
| L, Enter | Sala y chat |
| H, Esc | Ayuda y pausa. Puedes ajustar gráficos, idioma y el paso del tiempo |

En celular puedes girar la pantalla en cualquier momento. Usa el control de la izquierda para girar o moverte y el pedal turquesa para acelerar. El pedal rosado frena y, después de detenerte, activa la reversa. El botón P acciona el freno de mano. A pie verás los botones para correr y saltar. Con la avioneta acelera hasta despegar y desliza el control hacia arriba o abajo para cambiar de altura. Arrastra el paisaje para girar la cámara y separa dos dedos en el mapa para ampliar. En la pausa también están las postales, los recorridos en bus y la carrera.

El juego admite mando estándar. El perfil local `quilla-vice.1` conserva dinero, récord, casa, postales, ropa, pintura, hora y preferencias gráficas. Se guarda por separado del perfil de Bogotá. El idioma se conserva al pasar de una ciudad a otra.

Al cambiar el idioma en un paseo, se recuperan el lugar, la hora y la cámara si la pestaña permite almacenamiento de sesión. Lo mismo ocurre al volver a Quilla Vice desde la pausa de Bogotá en el mismo servidor y la misma pestaña. Los enlaces a un destino nuevo tienen prioridad. El vehículo vuelve detenido. La vuelta no conserva el carro que dejaste parqueado, la ruta del GPS ni un trabajo en curso. Durante vuelos, carreras y recorridos como pasajero, el cambio de idioma vuelve al punto de partida del enlace. La edición independiente abre Bogotá en otra pestaña.

## Datos y modelos

El recorte proviene de [Colombia en Geofabrik](https://download.geofabrik.de/south-america/colombia.html) del 26 de diciembre de 2026, 21:21 UTC. La base derivada se distribuye en `dist/barranquilla/datos/` bajo [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) con atribución a [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright). El código, las texturas procedurales y los modelos originales siguen la licencia MIT del repositorio. Ver [créditos](../../CREDITS.md).

Los 27 archivos gzip ocupan 4.167.914 bytes. La fuente comprende 28.868 trazas de vías, 123.191 segmentos, 369.386 volúmenes de edificios, 439 referencias de barrios y poblaciones, 2.963 sitios y 2.456 polígonos de agua y usos del suelo. Incluye localidades vecinas. Las cifras corresponden al recorte completo, no solo al distrito. Se sustituyen algunos bloques genéricos por modelos propios. El motor carga las manzanas próximas en celdas de 256 metros y agrupa geometría y texturas para reducir llamadas de dibujo.

La proyección aproximada usa metros, con `x = (longitud + 74.8) × 109288` y `z = (11 − latitud) × 110615`. El eje Y es vertical. Los datos geográficos se almacenan en decímetros. Los edificios se aproximan por rectángulos orientados. Solo 1.113 alturas se obtuvieron de etiquetas de altura o de número de pisos. Las demás se estiman con el uso, el tamaño y la ubicación de la huella. El terreno es plano y los desniveles, las uniones viales y las colisiones se simplifican.

La geometría de Transmetro se apoya en las relaciones OSM [S1](https://www.openstreetmap.org/relation/2382290) y [R1](https://www.openstreetmap.org/relation/2382291). Se recorren 24,57 km incluyendo ambos sentidos. Las 28 paradas corresponden a 15 estaciones físicas. Los tiempos y las maniobras son simulados. El evento de Carnaval es ficticio y se activa únicamente durante la carrera.

Los veinte destinos admiten enlaces con `?idioma=es&lugar=ventana`. Las claves disponibles son `ventana`, `malecon`, `rueda`, `aleta`, `puente`, `catedral`, `estadio`, `aduana`, `prado`, `abajo`, `buenavista`, `mallplaza`, `viva`, `portal`, `san-nicolas`, `estacion`, `zoo`, `romelio`, `mallorquin` y `pista`. Las fachadas, la vegetación, la decoración, las personas y el tráfico son interpretaciones. La mayor parte de los edificios solo tiene exterior. La torre del ecoparque se aprecia desde los senderos planos. El zoológico representa el acceso y la vegetación. El puente reproduce su tramo central. La sala local, las misiones y la economía funcionan de forma independiente de los sistemas de Bogotá. No hay campaña policial, combate ni servidor de emparejamiento público en esta expansión.

## Regenerar y probar

Conserva el extracto original si necesitas repetir la compilación. El archivo llamado latest cambia al actualizarse Geofabrik. La primera orden lee el PBF completo en memoria. La segunda escribe los datos en el árbol de trabajo.

```sh
node source/barranquilla/extraer.mjs /ruta/colombia-latest.osm.pbf > /tmp/baq.ndjson
node source/barranquilla/compilar.mjs /tmp/baq.ndjson
node source/probar.mjs barranquilla
```

Al cambiar la fecha del extracto revisa los ramales de Transmetro y las huellas que sustituyen los monumentos. La prueba incluye la llegada a siete espacios visitables, el campo de visión inicial, el recorrido peatonal hacia el mercado, los 20 puntos de llegada a la ciudad, rutas A*, minimapa, desplazamiento y despegue, puentes, paradas, control de postales, escena del Carnaval y un muestreo cada dos metros de la vía de competencia. Las pruebas de salas ejercitan mensajes en memoria. Las pruebas de geometría usan Three.js y lienzos sin píxeles. Complementa con una prueba visual en navegador. Antes de enviar una contribución desde una copia completa del proyecto, sigue [CONTRIBUTING.md](../../CONTRIBUTING.md).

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
