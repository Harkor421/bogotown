# Calle 90 entre las carreras 53 y 56, Riomar

El [módulo de la cuadra](../../../dist/barranquilla/rioPalmetto.js) representa las cuatro huellas de cuatro niveles. **Las cuatro están en nivel de planta y pendientes de foto.** Las puertas, los ventanales, los parasoles, la vegetación, los acabados y los bordes de cubierta son estimaciones para el juego. Las coordenadas se dan en metros del mapa. Se conservan las colisiones de las plantas de [© colaboradores de OpenStreetMap, ODbL](https://www.openstreetmap.org/copyright).

| Vista | Planta | Centro X / Z | Superficie en planta | Altura de cuerpo y color |
| --- | --- | --- | ---: | --- |
| [Palmetto desde la 90](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-palmetto) | [osm_-9006_675027252](https://www.openstreetmap.org/way/675027252) | −2105 / −1295 | 210,4 m² | 12,48 m · #e9e4d8 |
| [Ala hacia la 53](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-palmetto&vista=ala) | [osm_-9005_675027253](https://www.openstreetmap.org/way/675027253) | −2118,5 / −1276,4 | 207,4 m² | 12,48 m · #e9e4d8 |
| [Cuerpo del fondo](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-barra-90) | [osm_-9005_675457857](https://www.openstreetmap.org/way/675457857) | −2101,9 / −1278,8 | 442,4 m² | 12,48 m · #d1cabb |
| [Montecarlo desde la 56](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-montecarlo) | [osm_-9006_675027250](https://www.openstreetmap.org/way/675027250) | −2087,5 / −1309,3 | 298,9 m² | 12,48 m · #dccab4 |

## Palmetto, calle 90 #53-86

La dirección de [Palmetto en Waze](https://www.waze.com/live-map/directions/co/atlantico/barranquilla/edificio-palmetto?to=place.ChIJG7jAwjMt9I4RZTdQ2fP_x18) coincide con la [ficha del marcador](https://www.google.com/maps/search/?api=1&query=Edificio%20Palmetto%2C%20Barranquilla&query_place_id=ChIJG7jAwjMt9I4RZTdQ2fP_x18). Cuatro consultas de distancia sitúan ese marcador en torno a (−2110,7 / −1296,9), en el borde que mira a la 90 de la planta 675027252. [ValorTotal para la misma dirección](https://valortotal.com.co/edificio/barranquilla/calle-90-53-86) registra 1985, 26 apartamentos, dos bloques de 13 unidades, cuatro pisos y 24 parqueaderos con número propio.

La [segunda ala](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-palmetto&vista=bloques) repite el ancho de unos 17 m, el fondo de unos 12 m y la orientación de la primera. El paso entre ambas mide aproximadamente 5,8 m. Se representan juntas como los dos frentes probables del conjunto y se conserva la diferencia de cota de 0,53 m. Falta contrastar su correspondencia con los bloques A y B. No se ubicaron estacionamientos ni se asignaron letras o rótulos sin referencias.

## Cuerpo del fondo

La [vista cenital](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-barra-90&vista=planta) permite distinguir un tercer cuerpo de unos 46,9 por 9,4 m. La superficie conjunta de las dos alas delanteras en cuatro pisos ronda los 1671 m² brutos. Si se toman como indicativas las superficies de 74 y 103 m² de la ficha y se multiplican por 13 apartamentos en cada bloque, se llega a 2301 m². Esto sugiere que se extienden más allá de las dos plantas delanteras. Se desconoce la distribución y si la [pieza posterior](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-barra-90&vista=fondo) pertenece al mismo conjunto. Por eso tiene destino propio. La cámara desde la calle la mira por el espacio libre entre las alas. El corredor se conserva sin añadir una calle ni asignarle tráfico.

## Montecarlo, carrera 56 #89-41

La dirección de la [ficha de Montecarlo](https://www.google.com/maps/search/?api=1&query=Edificio%20Montecarlo%2C%20Barranquilla&query_place_id=ChIJG8-Ufokt9I4RoPqqD_Yg0iA) encaja en la esquina hacia la calle 90. El marcador cae en el retiro de la 56, unos cinco metros por delante de la planta escalonada. En los ejes del edificio, girados 0,953 rad, las referencias de carrera 56 #89-13 y #89-21 de la [capa 105 de Catastro distrital](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/105) se proyectan a 33,7 y 18,9 m del centro en sentido paralelo a la vía. El marcador se proyecta a −1,2 m, coherente con el avance de unos 20 m en numeración desde el segundo punto. La identificación es probable. No se ha leído una placa en el sitio.

El [encuadre de la esquina](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-montecarlo&vista=esquina) muestra los dos cuerpos de distinta profundidad y el retranqueo central. El [encuadre alto](../../../dist/barranquilla/index.html?idioma=es&lugar=riomar-montecarlo&vista=retiros) permite revisar la muesca de la 90 y el entrante opuesto de unos 5 m de fondo. El punto medio del rectángulo de la planta cae en ese vacío. El anclaje de sustitución se movió a (−3,70 / 3,35) en los ejes locales, en el ala del lado de la 89.

## Pruebas y referencias descartadas

Con el terreno de juego y Three.js se probaron los tres accesos de cámara y las seis perspectivas en las dos calidades. El primer impacto de cada rayo central corresponde al destino de esa vista. No se encontraron vértices de instancias dentro de plantas vecinas. Las distancias mínimas a las calzadas fueron 5,22 m en Palmetto, 20,50 m en el fondo y 7,82 m en Montecarlo. Las tres piezas usan respectivamente 326, 277 y 301 instancias a distancia y 837, 684 y 754 de cerca.

Se descartaron el [anuncio de otro Palmetto en Altos de Parque](https://www.ciencuadras.com/inmueble/apartamento-en-venta-en-ub-altos-de-parque-barranquilla-3479371) y las fotos de [Palmetto Towers](https://valortotal.com.co/edificio/barranquilla/edificio-palmetto-towers). La [toma aérea desde Viva](https://greenyellow.co/wp-content/uploads/2019/10/DJI_0234-1024x683.jpg) tampoco permite reconocer de forma inequívoca estas cuatro fachadas. Ninguna de estas referencias se cuenta como fotografía de los sitios modelados.
