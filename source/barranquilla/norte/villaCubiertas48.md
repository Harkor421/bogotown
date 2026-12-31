# Villa Santos · panorámica de la carrera 48

[La 48 desde Sunset 100](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-48-panos&vista=panorama-48) reúne las cubiertas detrás de la esquina con la calle 100. La referencia es la [octava imagen](https://wsrv.nl/?output=webp&q=80&url=cdn2.infocasas.com.uy%2Frepo%2Fimg%2F6a972e2f28b24_infocdn__gr-venta-de-apartamento-pent-hous-1785377005-4262-5572jpeg.jpeg&w=3840&we=) de la [galería de Imnobi](https://imnobi.com/propiedades/venta/apartamento/barranquilla/apartamento-3-habitaciones-villa-santos-barranquilla-6d8e4118). El enlace abre la copia servida por la galería. La foto siguiente se usó para [la calle 101](villaTejas101.md). Son fotografías de consulta. Los relieves, ventanas y paneles se dibujan con geometría del juego.

## Encuadre

En la imagen de 512 × 384 se ajustaron 17 puntos de control con diferente peso, entre ellos varias esquinas de las cubiertas del Boreal, Lanzerotti, Alameda, las casas de Marisol, Villas de Santa Lucía y el 100-55 de la 49C. La raíz del error cuadrático medio ponderado sobre los 17 controles ronda los 13 píxeles. Se conserva la diferencia en el registro para evitar que una estimación del techo se convierta en un dato de pisos medido.

El primer ajuste situaba el ojo en (−3629,04, −1029,928), 35,289 m sobre la cota del origen (−3619,9, −1016,9). Al incluir el modelo de la terraza asomaba una esquina del alero en la parte superior izquierda. Un desplazamiento de 28 cm permite mirar por fuera de la baranda. En el ajuste inicial el ojo quedaba en (−3629,318, −1029,928) a la misma altura, con rumbo −1,899 rad, inclinación 0,056 rad y campo vertical de 55,498°. Las cámaras `terraza-48` amplían los cuerpos desde ese mismo punto.

## Registro por huella

| Huella y enlace | Cobertura | Alcance |
|---|---|---|
| [751892515](https://www.openstreetmap.org/way/751892515) · [villa-48-panos](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-48-panos&vista=terraza-48) | Detalle de la cubierta | Techo gris con peto blanco y dos conjuntos de paños oscuros en el extremo inferior izquierdo. La proporción y el número de placas son estimaciones. |
| [751892516](https://www.openstreetmap.org/way/751892516) · [villa-100-cubierta](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-100-cubierta&vista=planta) | Planta | Dos pisos y 6,24 m según el mapa. La franja blanca en el borde inferior es compatible con esta posición, aunque el ajuste sitúa la esquina justo fuera de la imagen. No se le atribuye una vista identificada. |
| [751892509](https://www.openstreetmap.org/way/751892509) · [Villas de Santa Lucía](villaLucia.md) | Detalle | Teja en dos tonos, cuerpo elevado entre cubiertas y placas sobre el faldón posterior. |
| [751892511](https://www.openstreetmap.org/way/751892511) · [Boreal](villa48Altos.md) | Frente y costados | Plataforma sobre postes y filas de ventanas hacia la 100. El borde derecho de la cubierta cae en (403, 303), frente a (416, 304) en la toma. |
| [751892510](https://www.openstreetmap.org/way/751892510) · [Lanzerotti](villa47.md) | Detalle | Muro de ladrillo, filas de huecos, remates y terraza detrás del Boreal. La planta baja de esta cara no se ve. |
| [751892508](https://www.openstreetmap.org/way/751892508) · [49C #100-55](villaTramo49c.md) | Detalle | Extremo de pared gris a la derecha del Boreal, ranuras en parejas, línea de ventanas y canto de azotea. No se ha confirmado el nombre. |

### Cota de 751892515

El mapa consigna **una planta**. El ajuste de la cámara se realizó sin usar su techo como punto de control. Con una cubierta a 3,12 m la esquina proyectada queda alrededor de (204, 369). Con la cubierta a 6,24 m cae en (203, 352), cerca del borde visible en (208, 348). La discrepancia también puede deberse a la forma de la cubierta, al relieve o al punto de toma. Se conserva un único piso declarado, una sola fila de ventanas y la altura visual aproximada de 6,24 m. Faltan una vista a nivel de calle y la dirección exacta. El número 48-43 de la calle 100 está en el predio del tejadillo, por fuera de 751892515 y 751892516. Los accesos de ambas son estimados.

## Comprobación

Se verificaron las mallas en dos grados de detalle, con Three.js, relieve del juego y lienzo simulado. Al incorporar Sunset 100, Alameda 100, Alameda Towers y Génesis, los 18 rayos de cámara dedicados a una pieza alcanzan su modelo y el de la panorámica encuentra primero Alameda Towers a unos 137 m. En el orden de la tabla se contaron 28/35, 55/108, 254/392, 396/590, 203/485 y 266/536 instancias. No aparecieron vértices en plantas ajenas. Hasta 2,01 m sobre el terreno los elementos quedan fuera de la calzada. La copa alta del árbol junto al cierre de Santa Lucía sobrevuela parte de la vía. No se simularon los transeúntes ni el tránsito.

Contornos de [© colaboradores de OpenStreetMap, ODbL](https://www.openstreetmap.org/copyright). La [nomenclatura del Distrito](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/105) sirve como indicio para la 49C. Las placas y las fuentes catastrales de cada modelo se detallan en sus fichas enlazadas.

La [revisión de las dos torres de Alameda](villaFotos.md) conserva ese punto de toma. La panorámica general usa ahora rumbo −1,916 rad, inclinación 0,063 rad y 57,12° de campo vertical. Las vistas individuales siguen apuntando a sus respectivos edificios.
