# Carrera 57 frente a Canoa · Altos de Riomar

La [galería de Canoa, carrera 57 #91-55](https://tuvivienda.co/propiedad/arriendo-apartamento-en-barranquilla-edificio-canoa/) permite observar dos construcciones de la cuadra. La primera foto mira desde la calle y la tercera mira hacia la calle. El modelo de [Canoa](rioCanoa.md) ya existe. Los dos nuevos destinos registran detalles parciales, con la atribución visual de Azure pendiente de una toma independiente. Las fotos se consultan como referencia y el juego dibuja su propia geometría.

## Edificio Azure

| Comprobación | Resultado |
| --- | --- |
| Destino | `riomar-azure` · [osm_-9007_674645881](https://www.openstreetmap.org/way/674645881) · centro aproximado 11,014757° N, 74,820271° O |
| Inscripción del proyecto | [Christian Heins, ficha de Azure](https://www.christianheinsf.com/single-post/2014/01/01/edificio-azure) y [catálogo residencial](https://www.christianheinsf.com/proyectos/categories/residencial) · carrera 57 #91-82, Constructora Las Canarias |
| Dirección y pisos | [Censo de proyectos habitados de febrero de 2021](https://es.scribd.com/document/511941270/Censo-de-obras-de-proyectos-habitados-Febrero-20211) · [anexo distrital de la Gaceta 1191](https://barranquilla.gov.co/documento/anexo_gaceta_1191/?version=1), consulta «Carrera 57 91 82» |
| Referencia visual probable | [Vista a través del ventanal de Canoa, extremo izquierdo](https://tuvivienda.co/wp-content/uploads/2026/10/214465-271286-1098803916092911.jpeg) |
| Volumen conservado | Nueve plantas, 28,08 m de juego hasta la cubierta. La planta mide unos 14,1 × 24,8 m. |

El anexo registra viviendas de varios niveles y un penthouse 8B en el 91-82. Se mantienen los nueve niveles del inventario, distribuidos como un acceso y ocho pisos habitables. Esa distribución y la altura en metros son aproximaciones.

**Cómo se eligió la planta.** En coordenadas locales de la torre, con el eje transversal que crece hacia la calle 91, el punto de la dirección distrital 91-100 queda unos 19 m a la izquierda y el del 91-62 unos 19 m a la derecha. La dirección 91-82 cae entre las dos y coincide con la única torre alta registrada en esa franja. El centro de Canoa queda 15,8 m a la derecha y 48,6 m hacia delante. Desde sus ventanales, Azure se proyecta a la izquierda del eje de vista hacia la acera par.

En esa parte de la [tercera fotografía](https://tuvivienda.co/wp-content/uploads/2026/10/214465-271286-1098803916092911.jpeg) se distinguen una fábrica de ladrillo claro, ventanales turquesa con travesaño, ventanas menores de dos hojas y una línea vertical clara junto a la arista. La parte menos teñida del cristal de Canoa da la referencia de color. Se dibujan hiladas alternas sobre los paños de ladrillo. El lado izquierdo se completó por simetría. El acceso, los vanos secundarios, las cortinas, los muros laterales y la cubierta se estiman.

La foto no permite leer el número de la torre ni ubicar con precisión el punto desde el que se tomó. La identificación del fragmento es probable. **Queda pendiente una foto independiente de la fachada completa.** Tampoco se asignaron los balcones gemelos de la derecha. El inventario conserva los cuerpos municipales 42125 y 42147 de dos plantas que flanquean Azure y la casa de un piso 674645882. No se conoce con certeza qué edificio produce el segundo alzado de la foto ni si alguno de esos tres cuerpos fue reemplazado.

## Casa de la carrera 57 #91-35

| Comprobación | Resultado |
| --- | --- |
| Destino | `riomar-casa-57-35` · [osm_-9007_674645865](https://www.openstreetmap.org/way/674645865) · centro aproximado 11,014164° N, 74,820274° O |
| Ubicación | [Direcciones distritales, capa 105](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/105) · KR 57 91-35 |
| Referencia visual | [Primera fotografía de Canoa, margen izquierdo](https://tuvivienda.co/wp-content/uploads/2026/10/214465-271286-1786936052420888.jpeg) |
| Volumen conservado | Dos niveles, 6,24 m hasta la cubierta. La pantalla superior llega aproximadamente a 7,50 m. |

La casa es la primera planta hacia la calle 91 desde Canoa por el mismo andén. La dirección se sitúa en (−2202,7, −1580,0) del juego. Proyectada sobre el eje de la vivienda, queda 1,5 m a la izquierda del centro y 5 m por delante del borde de la fachada, dentro del ancho de 8,7 m de la planta. El punto identifica el predio. La foto no permite leer una placa.

Se reproduce el paño blanco en el costado hacia Canoa, los dos salientes, la franja inferior oscura y el remate negro dividido por perfiles. La palmera tapa la mayor parte de la entrada y el extremo izquierdo queda fuera de cuadro. Se estiman los huecos, los perfiles de la reja, el retranqueo del garaje y el fondo del volumen superior. Se mantiene separada la reja de Canoa.

## Pruebas

Las huellas y el eje de la calle se basan en [© colaboradores de OpenStreetMap, ODbL](https://www.openstreetmap.org/copyright). En la compilación de trabajo correspondiente a `c29bf4ee` se cargaron el terreno, las adiciones distritales y las manzanas de juego con el taller de Three.js. Cada ancla selecciona una sola huella de inventario. Las dos cámaras están en la carrera 57 y no coinciden con un sólido del juego. Los rayos de calle alcanzan cada frente y las matrices y atributos son finitos.

| Modelo | Instancias intermedias | Instancias cercanas | Separación mínima de las cajas a la calzada |
| --- | ---: | ---: | ---: |
| Azure | 59 | 159 | 7,11 m |
| Casa 91-35 | 117 | 238 | 2,58 m |

Las mediciones de separación incluyen las cajas de los pisos repetidos. Se conservan las colisiones del inventario. No se añaden rótulos de identificación ni se modelan interiores.
