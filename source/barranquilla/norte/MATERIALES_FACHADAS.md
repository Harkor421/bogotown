# Materiales de las fachadas comunes

El módulo `dist/barranquilla/fachadas.js` conserva las mallas y el material Lambert compartido de las manzanas. Los detalles nuevos se dibujan al crear las texturas. Afectan a las casas, locales, vestíbulos y plantas altas que reutilizan esos paños en toda la ciudad. Los edificios con superficies propias conservan su tratamiento.

## A pie de calle

- Las puertas y portones incorporan veta, bordes rebajados, herrajes y desgaste cerca del umbral. La carpintería de las ventanas y su sombra se distinguen del vidrio. Se respetan los recortes utilizados en las casas que tienen jambas y rejas en 3D.
- Las vitrinas dejan ver el producto, un mostrador, lámparas y líneas convergentes del suelo. Las dobles puertas reciben perfiles, tiradores y luz propia al anochecer.
- Los vestíbulos llevan franjas esmeriladas. El ladrillo tiene tonos distintos en el borde superior y en la junta inferior. En el revoque se insinúan escurridos y suciedad cerca del zócalo.
- Los objetos y acabados son ilustrativos. No identifican el mobiliario, el interior o el material preciso de un predio particular.

## Atlas y coste

El atlas de color mide 2048 × 2048 y conserva 32 celdas. El mapa de emisión mide 1024 × 1024. Se aprovecha el alfa del color para codificar qué áreas son vidriadas. Al dibujar el marco o los barrotes con pintura opaca desaparece la máscara en esos puntos. El material sigue siendo opaco. La intensidad de reflejo se obtiene del mismo muestreo que el color.

La primera celda contiene grano fino de revoque. El índice 33 accede a esa celda en los paños de pared amplios de casas comunes. El índice 0 conserva el color uniforme y el 32 sigue sirviendo para luces. El generador de variación del acabado es independiente del que decide persianas y cortinas.

La reflexión simula un horizonte urbano y un cielo que varían con la orientación del plano, la vista y la hora. La intensidad se atenúa entre 130 y 290 m de profundidad. El reflejo es una aproximación y puede diferir de los edificios, árboles o vehículos situados enfrente. Se conservan dos lecturas de textura mediante `textureGrad`. La máscara y las operaciones de color añaden trabajo al fragmento, sin cámaras adicionales, nuevas texturas ni mallas por ventana. El rendimiento en teléfonos requiere medición en el dispositivo.

## Verificación

Desde la raíz del proyecto se ejecutan estas comprobaciones con Node 20 o posterior.

```sh
node source/barranquilla/norte/prueba_materiales_fachadas.mjs
node source/barranquilla/miramar/prueba.mjs
node source/barranquilla/miramar/prueba_firenze.mjs
node source/barranquilla/catastro/prueba_mirador.mjs
```

La primera prueba inspecciona las dimensiones, la máscara, la inserción del shader en la versión de Three.js incluida en el juego y los cambios de mediodía, atardecer y noche. Usa un lienzo simulado. Las demás comprueban geometría de referencia. Para revisar el resultado visual en el navegador conviene aproximarse a una ventana, cambiar el ángulo y la hora, y comprobar que la reja permanece opaca y el vidrio conserva la luz interior.
