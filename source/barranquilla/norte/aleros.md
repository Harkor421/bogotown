# Sombra bajo balcones y marquesinas

En las fachadas de cerca, cada ventana y cada puerta estrecha pueden quedar bajo una losa. [aleros.js](../../../dist/barranquilla/aleros.js) mide la distancia desde el borde superior del vano hasta la cara inferior de la cubierta. Luego mide el vuelo desde el plano de la hoja y lo pondera por el ancho cubierto. Las dos caras anchas de cada pieza se miden por separado. Los módulos repetidos de [tallerUrbano.js](../../../dist/barranquilla/tallerUrbano.js) conservan la información de relieve propia de cada planta.

El cálculo se hace una vez al crear la celda de detalle. Se descartan las repisas alejadas y las que cubren menos de un 53 % del ancho. Se aceptan ejes de orientación coincidente o perpendiculares, incluida una inversión del sentido del paño. El programa de [materiales](../../../dist/barranquilla/vidrios.js) interpola la distancia al alero a lo largo del vidrio. Bajo una losa profunda se reducen la luz de cielo y la reflexión. La atenuación disminuye al acercarse al antepecho.

Los cuatro valores se guardan en un atributo de cuatro bytes por instancia en las celdas afectadas. En la muestra de las tres torres de Brizo se midieron 300 caras con alguna cobertura en 2821 piezas de la malla de cerramientos, 11 284 bytes de atributo. No se añade una llamada de dibujo, otra textura ni una lectura de profundidad. Se descarta la geometría auxiliar al liberar la instancia. Los modelos simplificados no solicitan el atributo.

La [prueba de superficies](prueba_superficies.mjs) comprueba un bloque girado, un voladizo frontal, otro lateral, dos caras protegidas a la vez y dos placas que deben excluirse. También se prueba la inserción del código del material y el descarte de la geometría privada. Estas comprobaciones no miden el coste de GPU en un celular.

La sombra es una aproximación local de oclusión del cielo. Las cubiertas de otra celda, las oblicuas y las curvas no se usan en la medición. Los árboles y las sombras proyectadas por el sol pertenecen al sistema de iluminación del entorno.
