# Patio de minifútbol en Alameda 100-46

El [proyecto de Impulso Urbano](https://www.impulsourbano.com/alameda/) en la carrera 47 #100-14 menciona la cancha infantil y aporta la [foto 14 de los exteriores](https://www.impulsourbano.com/imagenes/Alameda100-46-exteriores/Alameda_100-46_14.jpg). Se reconoce por los arcos pequeños sin fondo rígido, las líneas de césped, un círculo de centro, una grada baja al fondo, una reja clara sobre ladrillo y dos tramos de rejilla horizontal con una pilastra intermedia. La [vista de juego](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-alameda-100&vista=minifutbol) conserva el encuadre de la toma con la luz ambiental del juego.

## Posición probable

Se adoptó el costado trasero de la torre de la calle 100, [751877389](https://www.openstreetmap.org/way/751877389). El módulo [villaFotos](villaFotos.md) ya representaba lamas horizontales en esa cara. En los ejes de esa torre el borde de la parcela [1244655649](https://www.openstreetmap.org/way/1244655649) corre de (−9,33, −40,79) a (18,30, −41,67) y el zócalo se sitúa en v ≈ −37,38 m. La cancha ocupa parte de esa franja, entre el zócalo y la reja. La base de colisión se mantiene dentro de la parcela. Se conserva la planta de las dos torres y de la piscina principal.

Mirando hacia el extremo de las casas, al fondo aparecen una cubierta de teja a dos aguas, una torre roja detrás y una silueta clara a la derecha. En esta orientación el orden es compatible con las casas 1 y 2 de [Villa Marisol](../miramar/VILLA_MARISOL.md), el fondo de Alameda Towers y el sector de Ónix. El costado de la torre que mira a la calle 100 daría hacia la calzada, sin la casa de dos pisos tan cerca del extremo. No se modificó ninguno de los vecinos a partir de esta conjetura.

La coincidencia no es exacta. El extremo de la cumbrera de [1244655652](https://www.openstreetmap.org/way/1244655652), según el modelo individual de Villa Marisol, cae en (591, 113) de una imagen de 768 × 512 px. La arista visible en la foto ronda (533, 135). Este desfase y la falta de una planta de áreas comunes impiden asegurar la posición de la cancha y la identidad del fondo. La torre roja y la silueta clara no se atribuyen como nuevas evidencias de esos edificios. La imagen confirma el lugar general y las formas de los elementos recreativos.

## Ajuste

Se estimaron las proporciones de los dos arcos y la cancha a partir de las líneas de fondo, la banda derecha, los postes, los travesaños y las esquinas de las dos redes. El campo resultante mide unos 6,21 por 2,96 metros y el travesaño está a unos 59 centímetros del césped. El tamaño del conjunto queda condicionado por el espacio disponible entre cerca y torre. Son proporciones ajustadas al mapa, sin medición directa en el sitio.

La prueba `node source/barranquilla/norte/prueba_villaAlamedaCancha.mjs` comprueba 17 marcas de la cancha en los dos niveles de detalle y el centro en dos formatos de pantalla. El error de reproyección sobre esas marcas es de 3,80 px RMS. El punto de control de la cumbrera se evalúa por separado.
