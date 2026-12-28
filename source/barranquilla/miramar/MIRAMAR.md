# Conjuntos de Miramar

La [comparación con el levantamiento LiDAR](../relieve/miramar/COTAS_MIRAMAR.md) separa los controles del eje vial de la [interpolación del terreno](../relieve/RELIEVE.md). Las alturas de las viviendas se expresan sobre su propia base. A cada pieza se le asigna un nivel de apoyo y se prolonga el zócalo hacia la parte baja. En Tarragona los dos cuerpos comparten ese nivel. La medida típica de 3,12 m entre plantas y los detalles repetidos de los acabados son aproximaciones.

| Enlace tras `?idioma=es&lugar=` | Evidencia y modelado | Pendiente |
|---|---|---|
| `residencia-968843054` | [Firenze](FIRENZE.md), ocho torres y [portería escalonada](PORTERIA_FIRENZE.md). | Dimensiones reales del patio, pasos y balcones. |
| `residencia-948301982` | [Mirador del Caribe](../catastro/MIRADOR_CARIBE.md), tres plantas catastrales de contorno curvo. | Correspondencia de cada ventanal, color y puertas. |
| `barcelona` | [Seis cuerpos](MIRAMAR_OESTE.md) en cinco plantas OSM anteriores. La [ficha de la SAE](https://www.saesas.gov.co/transparencia-y-acceso-a-la-informacion-publica/5-tramites-y-servicios/arriendos/arrendamientos/apartamento-040-435048) muestra pórtico, franjas oscuras, óculos y balcones. | Las alturas del pórtico, el reparto de los vanos por torre y la coronación se deducen de vistas parciales. |
| `tarragona` | Ocho alas de doce niveles reunidas en cuatro pares por un núcleo. Los contornos se contrastaron con 305 y 310 y el color con la [vista aérea del sector](https://www.larevistaactual.com/centro-comercial-miramar-acompana-la-vida-diaria-de-las-personas/). | Las conexiones entre alas, los pasillos y la altura de las losas se aproximan. Para las cuatro plantas del estacionamiento se consultó el [estudio de Uninorte, p. 22](https://manglar.uninorte.edu.co/bitstream/handle/10584/11729/1047510826DavidPardoDanielAbraham.pdf?isAllowed=y&sequence=1#page=22). |
| `brisas-del-mar` | [Planta del conjunto y referencias](MIRAMAR_ESTE.md). Cinco torres en abanico, ocho hileras divididas en 52 módulos y salón comunal. Las [fotos 27 y 28](https://www.metrocuadrado.com/inmueble/venta-apartamento-barranquilla-crbrisas-del-mar-3-habitaciones-3-banos-1-garajes/19116-M7172498) orientan los faldones, la galería y el color de la piscina. | El proyecto y los registros discrepan en los pisos superiores. Se dibujan once plantas y un cuerpo menor en cubierta. Los anchos por vivienda son repartos y faltan el segundo vaso y los juegos. |
| `montreal` | Las ocho huellas originales pasan a dos cuerpos con dos patios cada uno. Se respetan los huecos en colisiones y cubiertas. | Los diez niveles son el mínimo documentado. Las plantas superiores parciales y los alzados exteriores requieren mejores referencias. |
| `horizontes` | Un cuerpo de once pisos. La [vista aérea](https://www.larevistaactual.com/centro-comercial-miramar-acompana-la-vida-diaria-de-las-personas/) orienta la composición blanca y azul. | El número de balcones en cada frente y la distribución de las ventanas se estiman. La placa discrepa entre las fuentes. |

## Datos y pruebas

La [revisión de pisos](PISOS_MIRAMAR.md) reúne 36 cruces. Trece se incorporan en los contornos sustituidos y 23 conservan la planta OSM. En total se retiran 26 huellas y se agregan 23 piezas, incluidas las siete de otros grupos que conservan el tratamiento de fachada general. Se mantiene el acceso por los identificadores OSM anteriores a una pieza correspondiente. En caso de desdoblamiento se dirige a la primera. Aparte se incorpora [Las Brisas de Carrera 64E](../residencias/BRISAS64.md) con dos piezas para un solo edificio de cuatro pisos.

Desde la raíz del proyecto, con Python, NumPy, Shapely 2.1 o posterior y Node 20 o posterior, se puede repetir la compilación y el contraste geométrico.

```sh
python3 source/barranquilla/miramar/plantas.py
node source/barranquilla/miramar/prueba.mjs
node source/barranquilla/relieve/prueba.mjs
```

La prueba comprueba 365 posiciones de llegada y la geometría de 64 piezas en dos niveles de detalle. Entre ellas hay 23 piezas con revisión de pisos, 39 de los cinco conjuntos y dos en Las Brisas. Comprueba los cuatro patios de Montreal y los cuatro núcleos en Tarragona mediante rayos sobre los triángulos renderizables. El lienzo simulado permite ejecutar la prueba en Node sin verificar texturas ni tráfico. El control de las llegadas usa 70 cm de radio y descarta agua, construcciones y obstáculos comprobables en esa prueba. La presencia de tráfico, cierres, accesos peatonales y recintos privados en el lugar real puede ser distinta.

La [cobertura por barrio](../catastro/COBERTURA_ACTIVA.md) describe la edición activa. La reconstrucción de las entradas se limita al exterior. Ninguna fotografía de las fichas o anuncios se añadió a la distribución.
