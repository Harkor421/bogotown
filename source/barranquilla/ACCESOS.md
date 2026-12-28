# Vistas de calle y accesos comerciales

La tabla de partida incluye 1.062 llegadas calculadas a frentes de inmuebles con sitio OSM identificado. La [tabla de control](accesos.csv) conserva la vía declarada, el nombre del eje de referencia y el lado del contorno antes y después del ajuste. Se obtuvieron 463 coincidencias de nombre de vía. En 194 de ellas se reorientó la fachada hacia el eje de la dirección. En ausencia de coincidencia se conserva el frente anterior. Los hitos con su propia llegada tienen prioridad.

El mapa activo tiene 1.077 accesos de esta red. Las [71 sucursales](sucursales/SUCURSALES_CALLE.md) conservan 56 de los puntos anteriores y suman otros 15. El [Banco de la República](BANCO_REPUBLICA.md) conserva su relación de calle original y abre la visita desde un nuevo punto frente a la fachada.

El cálculo comprueba muestras del trayecto al frente, deja un margen de 0,94 m frente a obstáculos de la planta y entre 0,82 y 7 m al borde estimado de la calzada. El ancho de vía es el del modelo. El control no demuestra que en el punto elegido exista un andén, una puerta o una ruta accesible. Los pisos y las marcas se verifican por separado.

## Superalmacén Olímpica de la 93

La referencia de [El Heraldo del 9 de septiembre de 2026](https://www.elheraldo.co/contenidos-en-alianza/2026/09/09/olimpica-transforma-su-tradicional-almacen-de-la-93-en-barranquilla-con-una-inversion-de-6200-millones/) orienta la reconstrucción del local de calle 93 con carrera 45B. El buscador conserva «SAO 93». El contorno [697652579](https://www.openstreetmap.org/way/697652579) recibe la fachada sobre la calle 93. Se interpretan el pórtico, la franja de vidrio, las bandas rojas y grises y la zona de carritos. El catastro señala un nivel comercial. La altura de 10,65 m y los detalles son estimaciones. La otra ubicación de Overture, separada unos 240 m, no se utilizó para colocar el letrero.

## Ara y D1

Hay 70 frentes de cadena aproximados en el inventario. Se requiere un nombre compatible, un giro de supermercado, tienda de conveniencia o variedad y un frente de al menos 5,5 m. El formato de la cadena aporta colores, paños de vidrio y rótulos. El reparto de las puertas, los escaparates y las dimensiones de cada aviso son aproximados. Se consultaron [ProBarranquilla](https://x.com/ProBaq/status/639098598924357633) y [El Informador](https://www.elinformador.com.co/index.php/region-caribe/180-atlantico/326598-irregularidades-en-el-consumo-de-energia-en-el-supermercado-ara) para Ara y [El Heraldo](https://www.elheraldo.co/judicial/2024/06/19/alerta-por-reiterados-casos-de-atraco-a-tiendas-de-cadena-d1-en-barranquilla-y-soledad-1103393/) y [Semana](https://www.semana.com/economia/articulo/d1-abre-su-tienda-numero-1000/622358/) para D1.

## Regeneración

Desde la raíz ejecuta `node source/barranquilla/accesos.mjs /ruta/de/salida`. Compara el CSV con los casos particulares y copia el binario aprobado a `dist/barranquilla/datos/accesos.bin`. La herramienta calcula de nuevo todas las vistas sin usar el archivo de accesos anterior.
