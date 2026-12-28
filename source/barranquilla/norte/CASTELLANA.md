# De La Castellana a Las Aromáticas

El módulo `castellana.js` prolonga el recorrido de la 99 desde la carrera 58. Se puede empezar en los juegos de La Castellana o en la galería de Realismo Mágico. Las dos vistas usan el sendero cartografiado como punto de llegada. Los jardines, bancos, luminarias y árboles siguen el relieve de la ciudad. El nivel lejano conserva volúmenes de referencia y elimina los hilos de las redes, las flores y los cuadros.

## Geometría y grado de certeza

Las coordenadas, contornos, senderos y objetos deportivos provienen del extracto del proyecto de [OpenStreetMap](https://www.openstreetmap.org/copyright), © colaboradores de OpenStreetMap, ODbL. Las superficies del terreno proceden del modelo de la ciudad. Las áreas de intervención que anuncian los constructores pueden incluir bordes y accesos exteriores a estos polígonos.

| Parque y polígono | Elementos ubicados en el mapa | Elementos interpretados |
|---|---|---|
| La Castellana 405245832 | Cancha múltiple 673003391, voleibol de playa 880846952, recintos infantiles 814841438 y 814841439, anillo peatonal 745375394 y ciclorruta 670850181 | Material y altura de los cerramientos, postes, columpios, toboganes y barras. Se conserva el piso deportivo común de la cancha múltiple y se añade el arenal del voleibol. |
| Palmas del Río 405245833 | Eje de la carrera 64 y senderos 673003392 y 1366735823 | Dos medias canchas, barras, parterres y farolas dobles. El mapa no indica la posición exacta de cada canasta. |
| Realismo Mágico 1155645882 | Zona infantil 1365869927, caminos 1241500943–1241500945, 1241500947–1241500948, 1415088179, 1415088181–1415088183 y 1415088724 | El trazado curvo guía el teatrín y sus filas de asientos. La galería contiene seis paisajes originales del Caribe que ilustran el uso del espacio para exposiciones temporales. Se interpretaron el caucho de colores de los juegos y las mesas de hormigón. |
| Las Aromáticas 1301851298 | Caminos 1415088184–1415088194 entre las carreras 65A y 71 | La pista infantil de patinaje, el baloncesto, las barras y los juegos se ajustan a los espacios libres del trazado. Las eras del herbolario siguen las diagonales centrales. |

Los modelos exteriores son reconstrucciones visuales. La posición de árboles, bancos, postes, graderías y equipo sin huella cartografiada es una estimación. Las fotos sirven como referencias de forma y color. No se incluyen archivos de imagen de terceros.

## Referencias consultadas

- [Paseo de la Castellana, fotos del recorrido](https://www.tripadvisor.in/Attraction_Review-g297473-d8409987-Reviews-Parque_Paseo_de_la_Castellana-Barranquilla_Atlantico_Department.html) y [actividad de voleibol en La Castellana, Nuestros Deportes](https://www.nuestrosdeportes.com/atlantico/278-malec%C3%B3n-de-puerto-recibe-al-voleibol-y-a-una-modelo.html).
- [Palmas del Río, Emisora Atlántico](https://emisoraatlantico.com.co/local/parque-palmas-del-rio-nuevo-espacio-los-barranquilleros/). La imagen documenta los postes bifurcados y los macizos bajos. La nota identifica las dos medias canchas, el circuito y la estación de ejercicio.
- [Realismo Mágico, Grupo Argos](https://www.grupoargos.com/noticias/grupo-argos-y-alcaldia-de-barranquilla-inauguran-manana-la-prolongacion-del-parque-de-la-castellana-en-el-sector-de-buenavista-con-10-000-m2-de-nuevos-espacios-publicos/) y [vista aérea del teatrín durante Barranquijazz](https://www.grupoargos.com/en/news/grupo-argos-and-barranquijazz-join-forces-to-offer-the-city-a-free-concert-at-the-realismo-magico-park/). Se tomó como referencia el graderío permanente. El escenario temporal del concierto queda fuera de la recreación.
- [Toboganes y juegos de resorte, Región Caribe](https://www.regioncaribe.org/post/fue-inaugurado-en-barranquilla-el-parque-del-realismo-m%C3%A1gico), [juegos, El Heraldo](https://www.elheraldo.co/barranquilla/2022/10/20/nuevo-parque-en-el-sector-de-la-castellana-en-barranquilla-948193/) y [sendero con expositores, El Heraldo](https://www.elheraldo.co/barranquilla/2022/10/20/en-el-norte-de-barranquilla-habilitan-un-nuevo-parque-que-rinde-homenaje-al-realismo-magico-948167/).
- [Entrega de Las Aromáticas, Grupo Argos](https://www.grupoargos.com/noticias/comunidad-recibio-el-parque-realismo-magico-sector-las-aromaticas-con-mas-de-6-500-m2-de-espacio-publico-desarrollado-por-la-alcaldia-de-barranquilla-y-grupo-argos/). El inventario incluye el herbolario y los espacios deportivos y de descanso.

## Verificación local

Desde la raíz se ejecuta `node source/barranquilla/norte/comprobarCastellana.mjs`. Se leen los datos de terreno y sectores del juego. La prueba comprueba las dos llegadas, la separación respecto a los senderos de árboles, bancos, postes y jardineras, y las esquinas de los elementos de mayor tamaño. También verifica las celdas dentro del radio de dibujo, las matrices y colores de las instancias y el presupuesto geométrico cercano y lejano. La prueba geométrica no puede certificar semejanza fotográfica.
