# Buenavista II en Barranquilla

La visita cubre 104 frentes de los pisos comerciales 1 a 4. Hay 82 con marca y 22 que conservan únicamente el código del plano. Las 82 llegadas corresponden a 80 nombres distintos, porque Jumbo y Zara ocupan dos niveles. Se puede caminar por las galerías y acercarse a las vitrinas. El selector cambia de piso. Las escaleras, ascensores, patios y vitrinas son escenografía. El puente que se ve en el plano 3 termina en el límite de la galería, sin transición peatonal a Buenavista I.

## Qué se pudo verificar

Se revisaron 19 páginas del [directorio del centro comercial](https://ccbuenavista.com/) y 118 entradas identificadas como Buenavista II el 27 de diciembre de 2026. Los números, nombres y posiciones proceden de sus fichas y láminas de fechas distintas. Una ficha publicada no garantiza que el comercio siga abierto. Los directorios de [Viva](https://ccviva.com/barranquilla/tiendas), [Portal del Prado](https://www.portaldelprado.com/tiendas) y [Americano](https://ccamericano.com/tiendas/) permiten verificar establecimientos. En el material consultado, Buenavista II permitió contrastar números con planos de cuatro pisos y algunas islas.

| Piso | Referencia de trazado y contrastes | Vitrinas con nombre | Frentes sin marca |
| --- | --- | ---: | ---: |
| P1 | [Lámina de Agua Bendita](https://ccbuenavista.com/wp-content/uploads/2023/01/B2-piso-1.jpg), [116](https://ccbuenavista.com/wp-content/uploads/2024/05/llocal-116.jpg) y [107–108](https://ccbuenavista.com/wp-content/uploads/2026/07/local-107-y-108_WEBP.webp) | 15 | 4 |
| P2 | [Zara y Jumbo](https://ccbuenavista.com/wp-content/uploads/2020/12/B2-piso-2-17.jpg), [220 y 220A](https://ccbuenavista.com/wp-content/uploads/2026/07/mapa-de-buenavista-220_WEBP.webp) e [isla EAC 7](https://ccbuenavista.com/wp-content/uploads/2026/10/MAPA-MONARCA-web-1.webp) | 22 | 3 |
| P3 | [Azulu y paso hacia Buenavista I](https://ccbuenavista.com/wp-content/uploads/2025/10/AZULU-MAPA.jpg), [Café Buenavista](https://ccbuenavista.com/wp-content/uploads/2020/12/B2-piso-3-21.jpg) y [Juan Valdez](https://ccbuenavista.com/wp-content/uploads/2020/12/B2-piso-3-14.jpg) | 30 | 4 |
| P4 | [BBVA](https://ccbuenavista.com/wp-content/uploads/2020/12/B2-piso-4-7.jpg), [Burger King](https://ccbuenavista.com/wp-content/uploads/2020/12/B2-piso-4-9.jpg) y [las tres partes de Urban Pizzería](https://ccbuenavista.com/wp-content/uploads/2023/05/mapa-2.png) | 15 | 11 |

## Correspondencia con el mapa de la ciudad

La huella de [Buenavista 2 en OpenStreetMap](https://www.openstreetmap.org/way/211551494) sirvió de referencia para situar la galería. Se ajustó una transformación de semejanza al primer piso con cinco correspondencias entre vértices de la lámina y del extracto municipal del juego. Las coordenadas de mundo son propias de este mapa. En la zona de Jumbo el contorno occidental tiene diferencias mayores con la lámina.

| Píxel del P1 | Metros X, Z del juego |
| --- | --- |
| 320, 130 | −3155.9, −1497.7 |
| 391, 218 | −3125.0, −1499.2 |
| 392, 326 | −3100.2, −1485.3 |
| 825, 53 | −3093.5, −1629.5 |
| 844, 302 | −3032.5, −1599.2 |

El residuo máximo en los cinco puntos de ajuste es 2.84 m. Esa cifra solo describe el ajuste del contorno. La posición de las puertas y los anchos reales carecen de medición en sitio. El [nodo de Jumbo](https://www.openstreetmap.org/node/4816085056) cae en el recinto de la tienda al aplicar la transformación inversa. No se usaron los demás nodos para mover las vitrinas si contradecían a la cartografía del centro.

En `planoBuenavista2.js`, las filas de cada piso utilizan las coordenadas de sus respectivas láminas. El origen está en la esquina superior izquierda y el segundo eje crece hacia abajo. Las tres plantas superiores se normalizan con la posición de la escalera próxima a Jumbo y el extremo de la galería. Los factores de escala y puntos de referencia figuran en `ejes`. Los dos primeros vértices de `pixeles` forman el frente orientado hacia el pasillo. Las demás esquinas delimitan el volumen bloqueado. A continuación se aplica la escala aproximada de 0.287297 m por píxel del P1, el giro de 0.98689273 radianes y el origen de mundo (−3115.844, −1519.204). La función `tiendasBuenavista2()` conserva el enlace de la ficha, estado y llegada de cada vitrina.

Los rótulos, uniformidad de la iluminación, exhibidores, colores, columnas, barandas, mesas y jardineras son interpretaciones originales para el juego. Las láminas permiten situar las tiendas, sin documentar esos detalles. No se incluyen fotos ni copias de los planos en el juego.

## Frentes comerciales y referencias

De los 82 frentes con nombre, 64 emparejan código y ficha con la unidad del plano, dos corresponden a Zara, uno es la segunda planta de Jumbo, siete son islas y ocho proceden de unidades agrupadas. El segundo nivel de Jumbo aparece en [su segunda lámina](https://ccbuenavista.com/wp-content/uploads/2020/12/B2-piso-2-19.jpg) y en el plano general de Zara, sin número adicional. En Oysho y Puro Cuero se cruzó el código de la ficha con la lámina del piso porque su propia ficha no incluía un plano. En Monarca la ficha solo dice isla y el pin apunta a EAC 7. Salvaje Acaí se ubica junto al punto EAC 20 de la lámina, sin atribuirle ese código. En los tramos agrupados se estimó la división interna o se dejó el frente agrupado. No se dedujo la identidad del posible ocupante restante.

Los extremos reproducen la lectura aproximada de los planos en píxeles. En varios comercios grandes se eligió el lado que abre al corredor. No se conoce la posición de la puerta a lo largo de dicho frente.

### Piso 1

| Local | Ficha del centro | Frente en la lámina | Evidencia |
| --- | --- | --- | --- |
| 101 | [Jumbo](https://ccbuenavista.com/experiencia/jumbo/) | (419, 287) → (396, 219) | ficha y plano |
| 102 | [Mont Blanc](https://ccbuenavista.com/experiencia/mont-blanc/) | (433, 246) → (450, 240) | ficha y plano |
| 103 | [Onda de Mar](https://ccbuenavista.com/experiencia/onda-de-mar/) | (450, 240) → (469, 233) | ficha y plano |
| 104–105 | [Desigual](https://ccbuenavista.com/experiencia/desigual/) | (469, 233) → (507, 220) | división aproximada |
| 106 | [Agua Bendita](https://ccbuenavista.com/experiencia/agua-bendita/) | (507, 220) → (526, 213) | división aproximada |
| 107–108 | [ATIK](https://ccbuenavista.com/experiencia/atik/) | (526, 213) → (565, 199) | ficha y plano |
| 109–110 | [Psycho Bunny](https://ccbuenavista.com/experiencia/psycho-bunny/) | (565, 199) → (605, 185) | ficha y plano |
| 111–112 | [BOSS](https://ccbuenavista.com/experiencia/boss/) | (605, 185) → (642, 173) | ficha y plano |
| 113 | [Mario Hernández](https://ccbuenavista.com/experiencia/mario-hernandez/) | (642, 173) → (666, 167) | ficha y plano |
| 114 | [Samsonite](https://ccbuenavista.com/experiencia/samsonite/) | (666, 167) → (683, 164) | división aproximada |
| 115 | [Penguin](https://ccbuenavista.com/experiencia/penguin/) | (683, 164) → (700, 161) | división aproximada |
| 117 | [Bimba y Lola](https://ccbuenavista.com/experiencia/bimba-y-lola/) | (724, 158) → (744, 155) | división aproximada |
| 121 | [Zara](https://ccbuenavista.com/experiencia/zara/) | (849, 199) → (708, 249) | ficha de dos niveles |
| 126–127 | [Basics Kids](https://ccbuenavista.com/experiencia/basic-kids/) | (526, 269) → (476, 287) | ficha y plano |
| 123–125 | [Adidas Originals](https://ccbuenavista.com/experiencia/adidas-originals/) | (582, 249) → (526, 269) | ficha y plano |

### Piso 2

| Local | Ficha del centro | Frente en la lámina | Evidencia |
| --- | --- | --- | --- |
| Sin número de P2 | [Jumbo](https://ccbuenavista.com/experiencia/jumbo/) | (406, 267) → (383, 200) | solo plano en esta planta |
| 202 | [GMO](https://ccbuenavista.com/experiencia/gmo/) | (420, 227) → (436, 221) | ficha y plano |
| 203 | [Gaes](https://ccbuenavista.com/experiencia/gaes/) | (436, 221) → (453, 215) | ficha y plano |
| 204 | [Scala Joyería](https://ccbuenavista.com/experiencia/scala-joyeria/) | (453, 215) → (470, 208) | ficha y plano |
| 205–206 | [Review](https://ccbuenavista.com/experiencia/review-2/) | (470, 208) → (505, 196) | ficha y plano |
| 209 | [Laura V](https://ccbuenavista.com/experiencia/laura-v/) | (541, 183) → (558, 177) | ficha y plano |
| 210–211 | [Faces](https://ccbuenavista.com/experiencia/faces/) | (558, 177) → (612, 160) | unidad agrupada en el plano |
| 213 | [Calzacosta Sport](https://ccbuenavista.com/experiencia/calzacosta-sport-2/) | (612, 160) → (630, 156) | ficha y plano |
| 214–215 | [Diesel](https://ccbuenavista.com/experiencia/diesel/) | (630, 156) → (667, 150) | ficha y plano |
| 216–219 | [Oysho](https://ccbuenavista.com/experiencia/oysho/) | (667, 150) → (743, 141) | ficha y plano |
| 220A | [KL](https://ccbuenavista.com/experiencia/kl/) | (748, 132) → (772, 125) | ficha y plano |
| 220 | [BSHOES](https://ccbuenavista.com/experiencia/bshoes/) | (772, 125) → (795, 118) | ficha y plano |
| 221 | [Zara](https://ccbuenavista.com/experiencia/zara/) | (720, 211) → (669, 230) | ficha de dos niveles |
| 227 | [Fotopromoción](https://ccbuenavista.com/experiencia/fotopromocion/) | (486, 255) → (464, 263) | ficha y plano |
| 225 | [Silidubai / Monastery](https://ccbuenavista.com/experiencia/silidubai-monastery/) | (520, 243) → (503, 249) | ficha y plano |
| 224 | [oBoticário](https://ccbuenavista.com/experiencia/oboticario/) | (537, 237) → (520, 243) | ficha y plano |
| 223 | [MIC](https://ccbuenavista.com/experiencia/2827-2/) | (555, 231) → (537, 237) | ficha y plano |
| 222 | [Inkanta](https://ccbuenavista.com/experiencia/inkanta/) | (573, 224) → (555, 231) | ficha y plano |
| EAC 8 | [Crunchies](https://ccbuenavista.com/experiencia/crunchies/) | (451.5, 233.5) → (440.5, 233.5) | isla señalada en el plano |
| EAC 10 | [Limonada Frappe](https://ccbuenavista.com/experiencia/limonada-frappe/) | (606.5, 256.5) → (595.5, 256.5) | isla señalada en el plano |
| EAC 11 | [Momo Tea](https://ccbuenavista.com/experiencia/momo-tea/) | (654.5, 254.5) → (643.5, 254.5) | isla señalada en el plano |
| EAC 7 | [Monarca Oro Laminado](https://ccbuenavista.com/experiencia/monarca-oro-laminado/) | (668.5, 200.5) → (657.5, 200.5) | isla señalada en el plano |

### Piso 3

| Local | Ficha del centro | Frente en la lámina | Evidencia |
| --- | --- | --- | --- |
| 333 | [Panamericana](https://ccbuenavista.com/experiencia/panamericana/) | (300, 279) → (300, 182) | ficha y plano |
| 330 | [Puro Cuero](https://ccbuenavista.com/experiencia/puro-cuero/) | (336, 217) → (367, 217) | ficha y plano |
| 329 | [Davivienda](https://ccbuenavista.com/experiencia/davivienda/) | (367, 217) → (397, 217) | ficha y plano |
| 302 | [Cromantic](https://ccbuenavista.com/experiencia/cromantic/) | (434, 202) → (449, 196) | ficha y plano |
| 304 | [Renzo Bambino](https://ccbuenavista.com/experiencia/renzo-bambino/) | (465, 190) → (481, 185) | ficha y plano |
| 305 | [MPM](https://ccbuenavista.com/experiencia/mpm/) | (481, 185) → (497, 179) | ficha y plano |
| 306 | [HMP](https://ccbuenavista.com/experiencia/hmp/) | (497, 179) → (513, 173) | ficha y plano |
| 307 | [Carlos Nieto](https://ccbuenavista.com/experiencia/carlos-nieto/) | (513, 173) → (529, 167) | ficha y plano |
| 308 | [Azulu](https://ccbuenavista.com/experiencia/azulu/) | (529, 167) → (545, 161) | ficha y plano |
| 309 | [Time Square](https://ccbuenavista.com/experiencia/time-square/) | (545, 161) → (561, 155) | ficha y plano |
| 312 | [Mac Cosmetic](https://ccbuenavista.com/experiencia/mac-cosmetic/) | (595, 143) → (611, 137) | ficha y plano |
| 314 | [Fajas M&D](https://ccbuenavista.com/experiencia/fajas-md/) | (628, 132) → (645, 127) | ficha y plano |
| 315 | [Steve Madden](https://ccbuenavista.com/experiencia/steve-madden/) | (645, 127) → (662, 123) | ficha y plano |
| 316 | [Coccole](https://ccbuenavista.com/experiencia/coccole/) | (662, 123) → (679, 120) | ficha y plano |
| 317 | [Patprimo](https://ccbuenavista.com/experiencia/patprimo/) | (679, 120) → (696, 117) | ficha y plano |
| 319 | [Atmos](https://ccbuenavista.com/experiencia/atmos/) | (696, 117) → (732, 114) | unidad agrupada en el plano |
| 320 | [Yoyoso](https://ccbuenavista.com/experiencia/yoyoso/) | (728, 76) → (746, 139) | ficha y plano |
| 320A | [Punto Blanco](https://ccbuenavista.com/experiencia/punto-blanco/) | (746, 139) → (756, 175) | ficha y plano |
| 321 | [Pepe Ganga](https://ccbuenavista.com/experiencia/pepe-ganga/) | (755, 172) → (716, 185) | ficha y plano |
| 321A–321B | [GEF](https://ccbuenavista.com/experiencia/gef/) | (716, 185) → (683, 198) | ficha y plano |
| 321C | [Tigo](https://ccbuenavista.com/experiencia/tigo/) | (683, 198) → (663, 206) | ficha y plano |
| 321D | [Mac Center](https://ccbuenavista.com/experiencia/mac-center/) | (663, 206) → (653, 231) | ficha y plano |
| 328 | [Esika](https://ccbuenavista.com/experiencia/esika/) | (480, 238) → (465, 244) | ficha y plano |
| 327 | [Week](https://ccbuenavista.com/experiencia/week/) | (496, 232) → (480, 238) | ficha y plano |
| 326 | [ZEISS Visión Center by Ocula Optical](https://ccbuenavista.com/experiencia/zeiss-vision-center-by-ocula-optical/) | (512, 226) → (496, 232) | ficha y plano |
| 325 | [Petit Bowtique](https://ccbuenavista.com/experiencia/petit-bowtique/) | (527, 221) → (512, 226) | ficha y plano |
| 324 | [Offcorss](https://ccbuenavista.com/experiencia/off-corss/) | (543, 215) → (527, 221) | ficha y plano |
| 322–323 | [Basics Shoes](https://ccbuenavista.com/experiencia/basic-shoes/) | (562, 207) → (543, 215) | ficha y plano |
| EAC 1 | [Café Buenavista](https://ccbuenavista.com/experiencia/cafe-buenavista/) | (641.5, 247.5) → (630.5, 247.5) | isla señalada en el plano |
| EAC 335 | [Juan Valdez](https://ccbuenavista.com/experiencia/juan-valdez/) | (399, 255) → (390, 242) | isla señalada en el plano |

### Piso 4

| Local | Ficha del centro | Frente en la lámina | Evidencia |
| --- | --- | --- | --- |
| 401 | [Spinning Center Club](https://ccbuenavista.com/experiencia/spinning-center-club/) | (425, 340) → (404, 263) | ficha y plano |
| 402–404 | [BBVA](https://ccbuenavista.com/experiencia/bbva/) | (444, 293) → (495, 274) | ficha y plano |
| 405 | [Senda Natural](https://ccbuenavista.com/experiencia/senda-natural/) | (495, 274) → (512, 268) | ficha y plano |
| 406 | [Europiel](https://ccbuenavista.com/experiencia/europiel/) | (512, 268) → (530, 261) | ficha y plano |
| 408 | [South Beach Womens](https://ccbuenavista.com/experiencia/south-beach-womens/) | (548, 254) → (565, 248) | ficha y plano |
| 409 | [Comodísimos](https://ccbuenavista.com/experiencia/comodisimos-2/) | (565, 248) → (583, 241) | ficha y plano |
| 411 | [Fájate](https://ccbuenavista.com/experiencia/fajate/) | (601, 233) → (619, 226) | división aproximada |
| 412A | [Subway](https://ccbuenavista.com/experiencia/subway/) | (643, 214) → (657, 209) | ficha y plano |
| 413 | [Frisby](https://ccbuenavista.com/experiencia/frisby/) | (671, 204) → (709, 189) | ficha y plano |
| 414 | [Nena Lella](https://ccbuenavista.com/experiencia/nena-lella/) | (709, 189) → (745, 175) | ficha y plano |
| 416 | [Teriyaki](https://ccbuenavista.com/experiencia/teriyaki/) | (770, 231) → (783, 276) | ficha y plano |
| 418A | [Crepes & Waffles](https://ccbuenavista.com/experiencia/crepes-waffles-2/) | (757, 287) → (741, 294) | ficha y plano |
| 419 / 419A / 419B | [Urban Pizzería](https://ccbuenavista.com/experiencia/urban-pizzeria/) | (623, 373) → (599, 289) | ficha y plano |
| 420–422 | [Burger King](https://ccbuenavista.com/experiencia/burger-king/) | (581, 296) → (528, 317) | ficha y plano |
| Isla | [Salvaje Acaí](https://ccbuenavista.com/experiencia/salvaje-acai/) | (473.5, 298.5) → (462.5, 298.5) | isla señalada en el plano |

## Registros fuera de las vitrinas

El código visible de un frente anónimo no indica que esté desocupado. Tampoco se usaron los textos de navegación de la web como nombres de locales.

| Motivo | Fichas |
| --- | --- |
| El 116 tiene dos fichas y los dos planos lo señalan | [Adolfo Domínguez](https://ccbuenavista.com/experiencia/adolfo-dominguez/), [Seven Seven](https://ccbuenavista.com/experiencia/seven-seven/) |
| La ficha señala P1 pero su lámina es de P3 o P2 | [EMI](https://ccbuenavista.com/experiencia/emi/), [COLLECTION](https://ccbuenavista.com/experiencia/collection/) |
| La ficha incluye un código pero la imagen corresponde a Buenavista I | [PANDORA](https://ccbuenavista.com/experiencia/pandora/), [Blanco Sepia](https://ccbuenavista.com/experiencia/blanco-sepia/), [JOSH](https://ccbuenavista.com/experiencia/josh/) |
| La ficha declara P4 y el código 331 pertenece a P3 | [Cajero Bancolombia](https://ccbuenavista.com/experiencia/bancolombia/) |
| Una ficha indica 310–311 y otra 311, con ambos pines sobre la misma unidad | [TANIA](https://ccbuenavista.com/experiencia/tania/), [Vicky Tcherassi](https://ccbuenavista.com/experiencia/vicky-tcherassi/) |
| Dos fichas para el 412 en la unidad conjunta 410–412 | [DONDE MAMA](https://ccbuenavista.com/experiencia/donde-mama/), [HEEL COLOMBIA](https://ccbuenavista.com/experiencia/heel-colombia/) |
| El texto dice 416, el pin apunta a 416A y la ficha de Teriyaki coincide con 416 | [Raghbe](https://ccbuenavista.com/experiencia/raghbe/) |
| La segunda denominación del 401 se trató como referencia duplicada | [SPINNING CENTER GYM](https://ccbuenavista.com/experiencia/spinning-center-gym/) |
| Sin asociación inequívoca a una unidad o isla en las láminas utilizadas | [Alfaix](https://ccbuenavista.com/experiencia/alfaix/), [Becoo Energy](https://ccbuenavista.com/experiencia/becoo-energy/), [BIG TIME](https://ccbuenavista.com/experiencia/big-time/), [ENCOFRA2](https://ccbuenavista.com/experiencia/encofra2/), [killaclock](https://ccbuenavista.com/experiencia/killaclock/), [Mood](https://ccbuenavista.com/experiencia/mood/), [Nespresso](https://ccbuenavista.com/experiencia/nespresso/), [ODELI](https://ccbuenavista.com/experiencia/odeli/), [OMI](https://ccbuenavista.com/experiencia/omi/), [PAVLOVE](https://ccbuenavista.com/experiencia/pavlove/), [STARBUCKS](https://ccbuenavista.com/experiencia/starbucks/), [SUPERGIROS](https://ccbuenavista.com/experiencia/supergiros/), [Tania Díaz](https://ccbuenavista.com/experiencia/tania-diaz/), [Techstore](https://ccbuenavista.com/experiencia/techstore/), [Yale](https://ccbuenavista.com/experiencia/yale/) |
| Sótanos 1 y 2 fuera del alcance de estas plantas | [ALMADA](https://ccbuenavista.com/experiencia/almada/), [Icase](https://ccbuenavista.com/experiencia/icase-2/), [Prontowash](https://ccbuenavista.com/experiencia/prontowash/), [SACRAMENTOS](https://ccbuenavista.com/experiencia/sacramentos/), [Jugando y Educando](https://ccbuenavista.com/experiencia/jugando-y-educando/), [LA RETOUCHERIE](https://ccbuenavista.com/experiencia/la-retoucherie/), [MY GOD](https://ccbuenavista.com/experiencia/oh-my-god-2/), [PAULY](https://ccbuenavista.com/experiencia/pauly/), [Tropicalia](https://ccbuenavista.com/experiencia/tropicalia/) |

## Comprobaciones

La prueba de polígonos detectó cero intersecciones de área entre módulos, patios, mobiliario y núcleos de una misma planta. Con un radio de 0.91 m las 82 llegadas y los cuatro inicios permanecieron en la misma zona transitable de su planta. Ninguno de esos puntos entró en el rectángulo del interior de Buenavista I. En Three.js un rayo desde cada llegada hacia el centro de su rótulo encontró primero la malla de letras en los 82 casos. Se comprobó visualmente cada vista inicial y una selección de vitrinas en Chrome. Los módulos se generan al visitar el nivel por primera vez y se muestran en la capa 1.

| Piso | Mallas | Triángulos |
| --- | ---: | ---: |
| 1 | 4 | 20 464 |
| 2 | 4 | 22 611 |
| 3 | 4 | 31 411 |
| 4 | 4 | 18 736 |

La llegada peatonal sugerida es (−3048.03, −1561.69) con giro −0.987, a unos 7.1 m de la fachada del juego y 6.4 m del eje de [Calle 99](https://www.openstreetmap.org/way/256226060). El selector de piso permite moverse entre las cuatro galerías sin depender de la simulación de las escaleras.
