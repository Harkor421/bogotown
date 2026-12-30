# Duville · De la 59B al jardín

La [galería de Urbatic Homes](https://urbatichomes.com/property/duville-barranquilla/) separa vistas comerciales de imágenes de la obra. Usamos el [plano ilustrativo de la urbanización](https://urbatichomes.com/wp-content/uploads/2022/02/URBANISMO.jpg) para el trazado y las fotos siguientes para los detalles. Las texturas del juego son originales.

| Toma | Rasgos que se ven | Vista en el juego con `lugar=riomar-duville` |
| --- | --- | --- |
| [Entrada desde el costado del garaje](https://urbatichomes.com/wp-content/uploads/2022/02/Duville-FotoReal-CarLobby-2.jpg) | Doble pantalla clara con calados irregulares. Balcón de vidrio, barandas de lamas, reja, columnas cuadradas y cubierta en voladizo. | `vista=portada` |
| [Desde el rótulo](https://urbatichomes.com/wp-content/uploads/2022/02/Duville-FotoReal-CarLobby.jpg) | Revestimiento beige, placa cobriza perforada, jardineras, vidrio verde, puertas, bandas de pintura en el paso peatonal. | `vista=placa` |
| [Piscina y pérgola](https://urbatichomes.com/wp-content/uploads/2022/02/Duville_Foto-Real_Piscina-2.jpg) | Vaso redondo y vaso alargado, pasamanos, cerramiento blanco y terraza. | `vista=piscinas` o `vista=pergola` |
| [Jardín](https://urbatichomes.com/wp-content/uploads/2022/02/Duville_Foto-Real_Parque-3.jpg) y [juegos](https://urbatichomes.com/wp-content/uploads/2022/02/Duville_Foto-Real_Parque-Infantil-3.jpg) | Piso claro bajo el juego, arcos amarillos, resbaladero, escalera verde y columpios. | `vista=juegos` o `vista=parque` |

## Cómo se ubicó el patio

Usamos como referencias los centros aproximados de las torres 1, 2 y 3, en (394,397), (552,368) y (666,253) de la lámina de 1000 × 563. Las huellas del juego son 711807135, 1159178227 y 1159178228. Con u hacia la derecha y v hacia abajo, el ajuste con escala, giro y traslado da, en metros del juego,

```
x = −1381.019 + 0.259834 (u−394) − 0.105484 (v−397)
z = −1321.762 + 0.105484 (u−394) + 0.259834 (v−397)
```

El desfase de los tres centros es de unos 1,5 a 2,9 m. Las torres conservan su posición en el mapa. Se ajustaron el césped, la orientación de la pérgola y los bordes de las dos piscinas dentro del conjunto. La cámara del parque parte de la cota del jardín y las otras de la terraza o de la torre 1, para que el desnivel no corte las tomas.

El voladizo y el recorrido entre las jardineras tienen menos profundidad para dejar libre la vía local. La separación de los calados, la altura de los juegos y el tamaño del mobiliario son estimaciones. Se simulan las perforaciones con textura. Solo se clasifica como frente documentado el de la torre 1. La galería sirve de referencia conjunta para las torres 2 y 3. Faltan vistas a nivel de calle de sus otros costados y del interior del vestíbulo.
