# Barranquilla desde el andén

En el mapa del juego, pulsa **Norte** y selecciona una de las vistas disponibles. **Viajar** coloca la cámara a la altura de un peatón. **Recorrer** permite avanzar por la vía. **Street View** abre una pestaña externa apuntando hacia la fachada desde un punto próximo. La imagen que muestra Google depende de la cobertura y de la fecha de captura. El juego no descarga esas imágenes.

En la URL de Barranquilla se puede añadir `?idioma=es&lugar=gran-boulevard`. Los identificadores disponibles son los siguientes.

| Sector | Lugares | Identificadores |
| --- | --- | --- |
| Frente a Mallplaza | [Plaza del Parque y galería](PLAZA.md), [bulevar](PASEO.md), [Torres del Atlántico](TORRES_PLAZA.md) | `plaza-del-parque`, `plaza-galeria`, `paseo-99`, `torres-atlantico` |
| Calle 99 | [Juegos de la Castellana y galería de Realismo Mágico](CASTELLANA.md) | `castellana-99`, `realismo-99` |
| Buenavista | Esquina de la 53 y la 99, separador y pasarela, hotel Dann Carlton | `buenavista-99`, `pasarela-99`, `dann-carlton` |
| Villa Santos | Gran Boulevard, GHL Hotel, GHL Collection, Aqualina Plaza | `gran-boulevard`, `ghl-barranquilla`, `ghl-collection`, `aqualina-plaza` |
| Riomar | Duville, Vivace, L’Unique y Hotel American Golf | `riomar-duville`, `riomar-vivace`, `riomar-lunique`, `riomar-american-golf` |

La [galería de postales](../../../dist/barranquilla/norte.html) incluye estos 17 lugares y una vista de Bosques del Norte. En la entrada de Plaza del Parque se puede pulsar **Entrar** o **I** para visitar la galería, y **Salir** o **E** para volver a la calle. También se puede recorrer todo el camino a pie.

## Cómo se construyen las vistas

La idea sigue el sistema de [edificios individuales de Bogotown](https://github.com/juliannunezbarrero/bogotown/blob/main/dist/edificiosFoto.js). En cada manzana cercana se seleccionan las huellas que cubren los puntos interiores comprobados. El renderizador omite los bloques correspondientes en los niveles de detalle 1 y 2. La silueta lejana y las colisiones originales se conservan. Para predios sin construcción base se admite un contorno adicional de colisión. El edificio se dibuja en lotes de instancias de Three.js, con rótulos agrupados en una sola textura por celda.

## Calle 99

El [panorama del centro comercial](https://ccbuenavista.com/wp-content/uploads/2023/05/home-banner-cc-buenavista11.webp) y la [foto del acceso desde el cruce](https://x.com/buenavistabaq/status/1293960186760224772) sirvieron para estudiar la fachada de Buenavista II. Se modelaron el volumen de ladrillo proyectado, los ventanales, la franja del nombre, la marquesina, los escalones y las palmas. La [vista de las dos etapas](https://www.elheraldo.co/contenidos-en-alianza/2025/01/22/greenyellow-instala-sistemas-de-aire-acondicionado-ventilacion-y-energia-solar-en-el-centro-comercial-buenavista-en-barranquilla/) permite comprobar la posición de la pasarela y la proporción de la franja verde entre calzadas.

El separador toma como base el [contorno 405245838](https://www.openstreetmap.org/way/405245838) de OpenStreetMap y los senderos de su interior. Los jardines, la altura de los antepechos, las escaleras, los colores y las posiciones individuales de postes y plantas son aproximaciones visuales. Las fotos de referencia no se redistribuyen.

## Cobertura y verificación

Estas vistas cubren frentes seleccionados. Las fachadas laterales y las áreas sin foto pueden conservar aproximaciones. La prueba principal abre las tres categorías y comprueba el acceso a pie desde cada vista. La prueba `node source/barranquilla/conjuntos/prueba_espacios.mjs` verifica la conectividad y la geometría de los parques y los conjuntos. Ninguna de las dos mide la semejanza fotográfica.

### Fichas de fachadas

- [Calle 106 y sus hoteles](VILLA.md)
- [Carrera 59B y Hotel American Golf](RIOMAR.md)
- [Hotel Dann Carlton](CORREDOR.md)

Las nuevas fachadas usan un material de vidrio que varía según la orientación y la hora. Los reflejos son una simulación. Los remates de ladrillo y el acabado del estuco se calculan en el plano de cada pared. Los rótulos y los jardines se pueden revisar con la cámara del juego mediante la tecla F o el botón de la cámara.

La galería se abre en [norte.html](../../../dist/barranquilla/norte.html). Las postales se exportaron desde la cámara del propio juego a las 17:30 del reloj de la ciudad. El botón **Jugar desde aquí** abre la ubicación de la postal seleccionada. Las referencias se consultan en el sitio de su autor.

## Urbanizaciones y frentes del norte

El [inventario](../../../dist/barranquilla/fachadas.html) permite buscar por nombre, dirección o identificador, abrir cada ficha y saltar al juego. Se cuenta cada huella una vez, incluso si varias comparten destino. Una foto parcial del conjunto no acredita el aspecto de cada vivienda. En particular, las variantes de calle de Riomar no se contabilizan como sitios documentados.

| Sector | Fichas y referencias | Destinos |
| --- | --- | --- |
| Buenavista | [Vizcaya y Alameda](conjuntos99.md), [Palm Avenue](palmAvenue.md), [La Castellana](laCastellana.md) | `buena-vizcaya`, `buena-alameda-casas`, `buena-palm-avenue`, `buena-la-castellana` |
| Villa Santos | [Altos de Villa Santos](altosVilla.md), [Santoral y Villa Castelo](villasPatios.md), [Petrópolis y Rincón del Parque](patiosRio.md) | `villa-altos`, `villa-santoral`, `villa-castelo`, `villa-petropolis`, `villa-rincon-parque` |
| Riomar y Altos de Riomar | [Casas en el trazado ordinario](casasRiomar.md) | Se dibujan al acercarse a una fachada que cumpla los criterios de uso, ancho, retiro y altura. |

Se puede acceder con `?idioma=es&lugar=buena-vizcaya`. Las [pruebas de conjuntos](prueba_conjuntos_norte.mjs) y las [pruebas de siluetas](prueba_volumenes.mjs) usan los datos de la distribución. Las referencias y fotos se enlazan en las fichas de cada sector.

## Visita desde la vía interna

En el [visor](../../../dist/barranquilla/fachadas.html), selecciona **Vista de vivienda** y una hilera o casa. **Ver vivienda** abre su fachada desde la vía interna. **Ver conjunto** conserva el punto general de llegada. El enlace de Street View se refiere al exterior del conjunto. Los números de identificación de plantas no son números de casa.

El generador [vistasPatio.mjs](vistasPatio.mjs) toma muestras a lo ancho y largo de las vías privadas registradas. Descarta los puntos ocupados por plantas o cerramientos y busca una línea visual hacia el frente de cada huella. Comprueba la intersección con la malla del modelo y excluye los puntos que dan a otra pieza. Las vistas se eligen antes de publicar. El navegador recibe coordenadas y orientación en metros y radianes. Las posiciones representan un paseo por el modelo de la urbanización. No indican que sus vías sean públicas.

- `node source/barranquilla/norte/vistasPatio.mjs` vuelve a calcular las posiciones.
- `node source/barranquilla/norte/vistasPatio.mjs --revisar` comprueba que el archivo no se haya quedado atrás.
- `node source/barranquilla/norte/prueba_conjuntos_norte.mjs` verifica los enlaces, mallas, encuadres y llegadas.

También se incorporan [Santillana y la calle 107](patiosNorte.md) y [Castilla Vieja](castillaVieja.md). Se añadieron cubiertas de cuatro faldones, arcos, jardineras, vehículos estacionados y adoquines. El color de las juntas, la vegetación y la distribución de los vehículos son decisiones de ambientación.

## Revisión desde el mapa

La ficha de un conjunto con vías interiores incluye un enlace con la cantidad de vistas. Abre el catálogo filtrado por el nombre de la urbanización y las huellas que admiten visita. En Alameda Campestre se verificaron 60 cámaras de vivienda. En Vizcaya se verificaron 35, además de la cámara general de acceso.

Se corrigió la ubicación de los accesos de [Brizo y Toledo](buenaFotos.md). La capa de [Altos de Bonavista](buenaDos.md) añade tres torres y una entrada distinta de la de Brizo a lo largo del mismo borde de la calle 99. El [Movich Buró 51 y Carulla](rioCalle.md) se ven desde Altos de Riomar. Sus dos huellas están en Altos del Limón, fuera de los cuatro polígonos del inventario.

El [informe de cobertura](COBERTURA.md) cuenta las huellas por barrio y por tipo de referencia. Las 356 cámaras que miran a viviendas se contabilizan por separado. El número de vistas no mide el número de fotos disponibles ni el de fachadas iguales al original.

## Fachadas, alturas y profundidad

- En [Villa Santos](villaResidencias.md) se distinguen Bio Banús y Stilo K47 desde la carrera 47 y la entrada de Bijao desde la calle 101B. El [registro de Latitud](https://valortotal.com.co/edificio/barranquilla/edificio-latitud-edificio) permite corregir las cinco plantas de la calle 102 #50-75. La altura entre pisos es una estimación. La fachada de Latitud sigue pendiente de foto.
- En [Altos de Riomar](rioResidencias.md) se incorporan los otros bloques de Puerta del Sol y el acceso de la carrera 64C con calle 91A. En Buenavista se separan [Homecenter y Patio Constructor](buenaComercio.md) y se revisa [la fuente de Vizcaya](conjuntos99.md).
- El filtro **Relieve automático** muestra únicamente las huellas que al acercarse generaron geometría adicional sin un modelo del sitio. El programa parte del muro de la cartografía y recorta las jambas y alféizares de los ventanales siguiendo la textura existente. El vidrio simula cambios de perspectiva. Ese detalle visual es estimado y no suma fachadas verificadas. La malla lejana conserva la misma cantidad de triángulos.
- `node source/barranquilla/norte/prueba_vanos.mjs` compara cada lote con y sin relieve y revisa que no falte superficie en los alzados. Tras cambiar los edificios, `node source/barranquilla/norte/prueba_vanos.mjs --actualizar` regenera la lista para el catálogo.

## Llegada a los conjuntos

Para las construcciones sin fachada específica, el visor y el juego comparten la posición de acceso del conjunto cuando hay un portal en el mapa y no hay una dirección más precisa por edificio. Entre los lados orientados hacia la calle se favorecen los que tienen mayor frente visible. En Mykonos esto sitúa la visita sobre la carrera 49C y conserva la dirección indicada en [la resolución del Distrito](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2024/08/res-0073-2011.pdf#page=2). El punto exacto de la puerta es estimado. La ficha sigue marcada **Por verificar**. En los balcones con esta geometría se sustituyó la segunda baranda pintada por un ventanal retranqueado para que la visual sea continua al caminar.

## Elegir una fachada en el juego

Busca un conjunto y amplía su manzana con **+** o con dos dedos. Toca una huella turquesa y pulsa **Ver vivienda** para situarte en la vía interior. Las huellas moradas con acceso de calle muestran **Ver fachada**. Los botones de ruta y vista aérea conservan sus destinos. El enlace de Street View utiliza el punto exterior. En los seis conjuntos con punto de llegada estimado también se apartan los objetos de ambientación que tapaban la línea de visión entre el andén y el aviso de la entrada.

## Reflejos en los cristales

En Equilibrada y Alta, al acercarse a los vidrios, la escena consulta la planta de los edificios vecinos y la altitud de sus cubiertas. Se utiliza un mapa de 320 × 320 m alrededor del jugador, con celdas de 62,5 cm. El mapa se mantiene en memoria mientras se conserve el área y sus manzanas estén cargadas. Los modelos con alturas propias se reflejan con esas alturas. Las ventanas y los tonos dentro de la silueta reflejada son aproximados. Los elementos móviles, árboles y vehículos quedan fuera del cálculo. En Fluida y a distancia se utiliza la aproximación del cielo y horizonte.

La prueba `node source/barranquilla/norte/prueba_reflejos.mjs` verifica las alturas, la renovación del mapa al viajar y la liberación de su textura. La [vista aérea del Parque de Raquetas](https://pbs.twimg.com/media/DiaGE7lWAAMXNqB.jpg) permitió revisar también la esquina de [Constructor](buenaComercio.md).

## Tres torres y el Parque Distrital de Raquetas

- En Villa Santos, [Sunset View](villaMas.md) se alza sobre la planta curva de la carrera 49E. La cámara de Bio Banús se acerca a la carrera 47. La de Stilo K47 mira a la entrada desde la misma vía.
- En Altos de Riomar y Riomar se añadieron [Vitra 57 y Gaia](rioMas.md). Los balcones siguen la curvatura de cada torre. La altura de Gaia queda pendiente de comprobación.
- Las vistas `buena-raquetas` y `buena-tenis` comparten [pabellones, tribunas y diez canchas](buenaMas.md). La superficie de dobles de cada pista se nivela en la malla de dos metros. La prueba `node source/barranquilla/norte/prueba_raquetas.mjs` comprueba los diez centros, las marcas, la continuidad de la altura en 11.270 muestras y las dos llegadas.
- Al seleccionar un edificio en el [inventario](../../../dist/barranquilla/fachadas.html), la referencia sirve para comparar lo que se ve en el encuadre. En las caras sin fotografías se mantienen aproximaciones. El [desglose por barrio y por modelo](COBERTURA.md) se genera con el inventario del juego.

## Carrera 48, calle 106 y Altos de Riomar

- [Villa Marisol](../miramar/VILLA_MARISOL.md) e [Ipanema](../miramar/IPANEMA.md) suman 14 viviendas repartidas en seis huellas. Abre `fachadas.html?conjunto=villa-marisol` o `fachadas.html?conjunto=ipanema`. Cada hilera tiene un acceso al grupo y otro a cada casa. Los vínculos de la capa 105 con la 305 permiten separar las viviendas. Solo la casa 5 de Ipanema tiene el número visible en la foto de referencia.
- Las 14 llegadas individuales se prueban con rayos y colisiones, aparte de las 356 vistas generadas desde vías interiores. En ambas urbanizaciones se modelan las escaleras y los pasos bajo los voladizos. Las pruebas están en [Villa Marisol](../miramar/pruebaVillaMarisol.mjs) e [Ipanema](../miramar/pruebaIpanema.mjs).
- [Zaky, Lanzerotti, Maxxis y el 99-107](villa47.md) ocupan cinco huellas. Dos casas estaban absorbidas por el contorno de Maxxis. Falta corroborar las fachadas de cuatro piezas. [Olímpica y La Cosecha](villaTiendas.md) suman otras tres. La segunda pieza de La Cosecha se ha estimado por continuidad.
- [Valle Real y Bariloche](rioSur.md) se ubican en Altos de Riomar. Queda pendiente contrastar la altura de Bariloche.
- En calidad Equilibrada y Alta, el vidrio cercano muestra la pared del fondo, los laterales y las cortinas desde el ángulo de observación. Las habitaciones son un efecto visual genérico. Se calculan en el material, sin fotografías incrustadas ni mallas interiores. La calidad baja conserva su representación simplificada.

## Fotografías por vista y por huella

En [el visor](../../../dist/barranquilla/fachadas.html) se puede abrir el detalle de la referencia y elegir un ángulo. Cada enlace abre el sitio que publicó la foto o la galería. No se descargan fotografías al iniciar el juego. Algunas galerías pueden cambiar, requerir sesión o dejar de estar disponibles.

El [índice de referencias](../../../dist/barranquilla/evidenciaNorte.js) reúne fichas por modelo y por huella. Una vista del conjunto no acredita cada casa ni las caras ocultas de sus edificios.

- **Con foto del sitio o conjunto** incluye referencias compartidas, vistas parciales y tomas frontales.
- **Sin foto del sitio** agrupa las huellas sin clasificar, las que solo tienen información de planta o dirección y las que tienen ejemplos de la zona o perspectivas comerciales. Se puede filtrar cada tipo por separado.
- **Foto del frente** limita la selección a las fichas donde se identifica el frente en una vista exterior.
- **Pistas sin modelo** muestra huellas pendientes con indicios de ubicación. La identificación de una huella puede ser provisional.
- **CSV** exporta todas las filas del filtro, incluidas las que aún no se han desplegado, con coordenadas, fuente, enlaces al juego y las imágenes, observaciones y número de pisos utilizado en el modelo. Separador de campos de punto y coma y codificación UTF-8.

### Seguimiento por huella

Las primeras cuatro filas corresponden a los modelos de [Riomar y Forest 59](rioVillas.md), [Los Alcatraces, Villa Sofía y Bahamas](alamedaCasas.md) y los [pabellones de Buenavista](buenaEste.md). Las seis huellas que siguen sin modelo en Buenavista son dos de Palm Avenue, dos de La Castellana, una de Brizo y una de Vizcaya. La ficha de cada anexo tiene prioridad sobre la galería del conjunto. En particular, la esquina de La Cosecha no acredita el frente de 483867075.

| Sector | Identificadores de huella | Falta comprobar |
| --- | --- | --- |
| Riomar | 675452138, 697242594 | [Carrera 58](https://www.fincaraiz.com.co/casa-en-venta-en-riomar-barranquilla/194173370) y [carrera 59](https://activosporcolombia.com/es/inmueble/23125/kr-59-84-78). Los portones y las fachadas se contrastaron con las galerías. Faltan las caras ocultas. |
| Altos de Riomar | 674643101 | [Forest 59](https://construiza.com/gal_forest/index.html). Hay [17 pisos registrados](https://valortotal.com.co/edificio/barranquilla/calle-90-58-51). Se usaron las vistas del acceso y de obra. El acabado de los pisos superiores se estima. |
| Villa Santos | 751615045, 751615046, 751625243, 751625244, 751607561, 751607562 | [Los Alcatraces](https://edirectorio.net/empresa/conjunto-residencial-los-alcatraces), [Villa Sofía](https://valortotal.com.co/edificio/barranquilla/conjunto-villa-sofia) y [Bahamas](https://www.openstreetmap.org/way/814815362). Faltan fotos propias. La [dirección de Villa Sofía](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2024/09/res-0122-2010.pdf#page=2) requiere cotejar el acceso entre las calles 98B y 98C. |
| Buenavista | 682830838, 682826417, 682947249, 682947248, 706183746 | Pabellones y accesos de Brizo, Altos de Bonavista, Santillana y Alameda Campestre. Faltan vistas de los costados y los fondos de los accesos. |
| Buenavista | Catastro 288809, Catastro 32378, 679345398 | Anexos en el perímetro compartido, la cancha de Santillana y el cuerpo en L de Alameda Campestre. |
| Buenavista | 677168962, 677168963, 677168964, 677161647, 677161648, 683448794 | Los tres primeros corresponden a anexos ya modelados de [Reserva de San Bernardo](reservaSanBernardo.md). Falta la validación individual. En La Castellana se identificó el [pabellón 683448794](buenaPabellon.md) junto a la piscina. Los dos anexos pequeños quedan por identificar. |
| Buenavista | 1366735820, 682947246, 677169765 | Anexos de Palm Avenue y Vizcaya próximos a la cancha y las piscinas. |

La prueba [prueba_evidencia.mjs](prueba_evidencia.mjs) revisa la separación entre las fotos de un frente y las de un anexo, los destinos de las casas, la selección y exportación y la altura del letrero dentro de la marquesina de Villa Marisol.

## Frentes y patios de la carrera 58, Villa Santos y Buenavista

- [Antilia, Montearagón y Palmagua](villaFrentes.md) tienen tres accesos y frentes diferenciados. El número de pisos de Antilia es provisional. El inventario usa la altura visible del cuerpo modelado cuando se conoce.
- [Ventanal y terraza de Mimi en Plaza Catalunya](rioFrentes.md) incluyen dos vistas parciales de la carrera 58. La placa 86-30 es el punto desde el que se fotografió la casa de enfrente.
- [La Castellana](buenaPabellon.md) incluye una vista de la casa situada al fondo de la piscina, la balaustrada y el pabellón. La prueba conjunta de las tres mallas está en [prueba_buenaPabellon.mjs](prueba_buenaPabellon.mjs).
- [Piscinas de Vizcaya, La Castellana y Alameda](buenaPatios.md) agrega tres destinos peatonales y cuatro vasos. La [prueba de contornos](prueba_buenaPatios.mjs) compara los 51 vértices, las colisiones y el campo de visión. Estas visitas no aumentan el total de edificios.

## Puertas y ventanas de las viviendas

En [Santoral y Villa Castelo](villasPatios.md) se incorporaron ventanas de arco en seis frentes y correderas hacia el patio de cuatro casas. Las dos galerías se tomaron desde el interior y no permiten localizar esas viviendas dentro de las hileras. Se conserva la clasificación de referencia del sector, con la incertidumbre anotada junto a las imágenes.

## Actualizar la cobertura

El inventario registra las fuentes por huella. Las galerías de [Baskonia y Forest Hills](villaCincuenta.md), [Valladolid, Bambú y Monza](rioFachadas.md) y [Reserva de San Bernardo](reservaSanBernardo.md) se pueden consultar sin iniciar el juego. Se conserva la distinción entre una foto identificable, un acceso común y una perspectiva del proyecto.

Al incorporar nuevos frentes, ejecutar `node source/barranquilla/norte/prueba_vanos.mjs --actualizar` y después `node source/barranquilla/norte/prueba_inventario.mjs --cobertura`. La prueba del inventario sin argumentos comprueba que el informe coincida con la geometría y las referencias.

## Materiales en primer plano

Las [fachadas de Brizza y Luisiana](villaGalerias.md) conservan distintos grados de cobertura. La segunda solo dispone de una fotografía del portal. En Baskonia el acceso recibe adoquines con la pendiente de la calzada.

El material de la piscina actúa sobre los cuatro vasos de [Buenavista](buenaPatios.md) y los tres de la terraza de [Reserva de San Bernardo](reservaSanBernardo.md). Usa una sola superficie por terraza y el mismo reloj que las nubes. La piedra mantiene las juntas fijas y el agua cambia con el ángulo de visión. Solo la calidad alta consulta el mapa de edificios para cambiar el reflejo sobre el agua. Los paneles estrechos de vidrio a la altura de una baranda de balcón omiten el fondo de habitación. El mortero de la fachada se modula según la dirección del sol. La [prueba de materiales](prueba_superficies.mjs) verifica la inserción en Three.js y los valores que comparten las superficies.

## Puntos cercanos y nuevas visitas

Se añadieron [Fénix en la carrera 51](villaFenix.md) y las vistas de [Dinamarca, Inurbanas y Alhambra](rioBalcones.md) y se revisó la posición de [Baskonia Lofts](villaCincuenta.md) con la numeración de la acera y las fotos del edificio.

El visor consulta la [numeración distrital incluida en el proyecto](../direcciones/NUMERACION.md) y proyecta el punto desde su misma vía. La primera cara debe tener al menos 3,1 m, verse de frente y quedar a menos de nueve metros hacia el fondo o cuatro metros y medio hacia la vía. Se excluyen puntos repetidos, esquinas, marcas con más de una candidata cercana y edificios que ya tienen una dirección o un modelo. El filtro **Puntos cercanos de Catastro** permite mirar desde la vía e iniciar la comparación. La hipótesis de placa se mantiene en columnas independientes del CSV. La distancia indica la separación sobre la línea de visión entre el punto de nomenclatura y el borde de la huella.

## Numeración y accesos del norte

La [galería de Villa Santos](villaPlacas.md) contrasta dos placas con las entradas y patios fotografiados. En [Riomar](rioNegocios.md) se sitúan L’Angolo 59, E57 y Soho 84 por su posición en cada cuadra. La [planta de Altos de Bonavista](buenaAnexos.md) ubica el salón 682830839. En [Alameda Campestre](conjuntos99.md) las 60 viviendas se clasifican por el folleto y la portería mantiene su [propia referencia fotográfica](buenaEste.md).

## Verificación en la calle 94 y Villa Santos

Las [dos vistas de la calle 94](rioEje.md) incluyen el acceso de Med Suites y los frentes del número 55-40 y su vecino. En Villa Santos se compararon la [terraza de Casa Elixir y los costados de The Point](villaOccidente.md). En la [ficha de Danges](villaApartamentos.md) se conserva la diferencia de número entre la fotografía y la resolución distrital. La [nueva representación de El Encanto](riomarFotos.md) distingue las hileras de apartamentos de los accesos de cada bloque.

## Otras vistas del norte

- [Colegio Sister Johanna](rioJohanna.md) y [juegos de Bosques del Norte](rioBosques.md).
- [Viviendas en la calle 100](villaArco100.md), [La Ría](villaFotos.md), [River View y Ellenton](villaTeresita.md).
- [Acceso de Luxury Plaza y esquina de la 52B](buenaDos.md).
