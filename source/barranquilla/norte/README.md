# Barranquilla desde el andén

En el mapa del juego, pulsa **Norte** y selecciona una de las diecisiete vistas. **Viajar** coloca la cámara a la altura de un peatón. **Recorrer** permite avanzar por la vía. **Street View** abre una pestaña externa apuntando hacia la fachada desde un punto próximo. La imagen que muestra Google depende de la cobertura y de la fecha de captura. El juego no descarga esas imágenes.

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

Estas once vistas cubren frentes seleccionados. Las fachadas laterales y las áreas sin foto pueden conservar aproximaciones. La prueba principal abre las tres categorías y comprueba el acceso a pie desde cada vista. La prueba `node source/barranquilla/conjuntos/prueba_espacios.mjs` verifica la conectividad y la geometría de los parques y los conjuntos. Ninguna de las dos mide la semejanza fotográfica.

### Fichas de fachadas

- [Calle 106 y sus hoteles](VILLA.md)
- [Carrera 59B y Hotel American Golf](RIOMAR.md)
- [Hotel Dann Carlton](CORREDOR.md)

Las nuevas fachadas usan un material de vidrio que varía según la orientación y la hora. Los reflejos son una simulación. Los remates de ladrillo y el acabado del estuco se calculan en el plano de cada pared. Los rótulos y los jardines se pueden revisar con la cámara del juego mediante la tecla F o el botón de la cámara.

La galería se abre en [norte.html](../../../dist/barranquilla/norte.html). Las doce postales se exportaron desde la cámara del propio juego a las 17:30 del reloj de la ciudad. El botón **Jugar desde aquí** abre la ubicación de la postal seleccionada. Las referencias se consultan en el sitio de su autor.
