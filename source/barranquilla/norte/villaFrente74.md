# La franja frente al 74

`villa-50-franja-59` representa la [planta 683777945](https://www.openstreetmap.org/way/683777945) de [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright). Mide unos 14,9 × 11,8 m. El modelo mantiene los dos niveles cartográficos y la altura de juego de 6,24 m. La placa distrital más cercana, carrera 50 #96A-59, está en el retiro de la misma casa en la base del juego. No se lee un número desde la vivienda de enfrente.

## Fragmento visible

La [quinta foto](https://cdn2.infocasas.com.uy/repo/img/6a67e8ec338fe_infocdn__psjxlzflgnm1hfacbcrxc9ysxcv4vhd3syfeluvtjpg.jpg) de la [galería de la vivienda](https://co.inmuebles.eu.org/propiedad/3411742-casa-en-venta-en-villa-santos-barranquilla) es la única referencia fotográfica de esta franja. La [ficha de FincaRaíz](https://www.fincaraiz.com.co/casa-en-venta-en-villa-santos-barranquilla/194041042) fue publicada por Adriana Shwartz el 27 de julio de 2026. La [placa en la segunda foto](https://cdn2.infocasas.com.uy/repo/img/6a67e8e9cd9a9_infocdn__qnwxk224bkrdg58uhpfqwkb1ebx050lkmuedrwcmjpg.jpg) identifica la casa de partida. La cara interior del arco, los dos rombos y un vano perpendicular sustentan la ubicación probable de la cámara en la alcoba alta de esquina. Véase [villaCincuenta.md](villaCincuenta.md).

Por el extremo derecho del ventanal se distingue una banda horizontal ocre, una retícula sobre un paño verde grisáceo, una línea salmón y rejas claras. Se colocaron esos elementos en el [tramo de la fachada](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-50-franja-59&vista=franja-59) por donde pasan los rayos de la [cámara interior](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-vecina-74&vista=alcoba-74). El vano, el murete y la verja se distribuyen en profundidad por estimación. Sin otra vista no se puede distinguir a qué distancia exacta está cada barra. El resto de la elevación, los accesos y las ventanas de la segunda planta son provisionales. En el inventario esta referencia acredita un detalle probable, sin confirmación del alzado entero.

## Localización y error

Se usó un cuadro de 1000 × 750 y campo vertical de 84,738°. En los ejes de la casa del 74, con origen en (−3145,1, −1093) y giro de −0,491 radianes, la cámara queda en (3,33, 5,053, 2,955). La primera coordenada aumenta a la derecha al mirar la casa desde la calle y la última aumenta hacia el andén. El frente opuesto va de (6,39, 34,23) a (21,29, 34,09).

Se trazaron segmentos en planta desde ese punto hacia una cuadrícula de la imagen. Se tomaron columnas de 839 a 889 cada 5 píxeles, filas de 325 a 421 cada 6 y desvíos de rumbo de −5° a +5° cada grado. Entre las 108 plantas cercanas consultadas, excluida la casa de partida, los 2057 trazados alcanzan primero 683777945. El intervalo transversal nominal es de 10,85 a 13,48 m y al variar el ángulo se amplía a 8,02–16,57 m. Los cuerpos 683777944 y 683777946 quedan detrás. Este barrido comprueba el azimut, no la altura de cada pieza. Algunas líneas inferiores apuntan por debajo de la cota del edificio a esa distancia, de modo que no se usaron para fijar niveles ni alinear una puerta. Si cambia el emplazamiento supuesto de la alcoba o aparece otro cuerpo en el retiro habrá que repetir el ajuste.

## Prueba en Three.js

Ejecutar `node source/barranquilla/norte/villaFrente74.mjs` desde la raíz. Se verifican seis puntos de la entrada del 74, cinco de la habitación, dos vistas de la casa de enfrente y, en detalle, tres rayos por cada ventana. El ventanal frontal alcanza el paño de 683777945 a unos 32 m y la abertura lateral encuentra la medianera clara de 683777933 a 7,7 m. Esto permite controlar los obstáculos de la escena, sin atribuir a la medianera una foto frontal.
