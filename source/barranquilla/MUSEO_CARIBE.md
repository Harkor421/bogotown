# Museo del Caribe, Parque Cultural del Caribe

El modelo reproduce el exterior del museo frente a la plaza Mario Santo Domingo de Barranquilla, a partir de tres fotografías del álbum y una vista municipal elevada. El juego conserva el identificador del edificio que ya figuraba en el mapa. El modelo anterior lo representaba como una construcción genérica de 8 m de altura.

## Fotografías utilizadas

| Archivo del álbum | Crédito | Rasgos observados |
| --- | --- | --- |
| [32487544, fachada del Museo del Caribe](https://commons.wikimedia.org/wiki/File:Facade_of_Museo_del_Caribe_at_Barranquilla_Colombia.jpg) | Oliver H, 5 de abril de 2013, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | Dos hojas de piedra, proporción de la ranura vertical, travesaños superiores, letras oscuras a la izquierda, pórtico, cerramientos y bancos. |
| [4477538, Parque Cultural del Caribe](https://commons.wikimedia.org/wiki/File:Barranquilla_-_Parque_Cultural_del_Caribe.jpg) | Jdvillalobos, 31 de julio de 2008, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) | Bastidor rectangular, voladizo, arriostramientos diagonales, celosía horizontal, paño lateral con vano estrecho y mirador blanco. |
| [4247049, Parque Cultural del Caribe](https://commons.wikimedia.org/wiki/File:Barranquilla_Parque_Cultural_del_Caribe.jpg) | Jdvillalobos, 17 de agosto de 2007, dominio público según la ficha del álbum | Muro posterior casi ciego y encuentro de las dos fachadas durante la construcción. |

La [portada de la Gaceta Distrital 785-3, 31 de mayo de 2021](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2021/06/gaceta-785-3.pdf#page=1) permite comprobar la madera, la proporción de las pilastras, los bancos bajos y el muro lateral de la explanada. Las fotos de 2007 y 2008 figuran en el álbum en el mismo punto, próximo a la estación de transporte, pese a mostrar distintas perspectivas. Su posición registrada no sirvió para fijar la orientación de la cámara. Se usaron el contorno de la plaza y el frente que mira hacia ella.

Los sillares, las lamas, los perfiles, el letrero y los muebles son geometría nueva. Las fotografías se usaron para observar proporciones y detalles. La fachada no incorpora píxeles de las imágenes ni reproduce el símbolo gráfico del museo. Los créditos anteriores documentan las imágenes de referencia.

## Planta y proporciones

- El [edificio OSM 790712093](https://www.openstreetmap.org/way/790712093), calle 36 n.º 46-44, tiene una huella de unos 1.144 m². Se distinguió de la [estación de Transmetro](https://www.openstreetmap.org/way/201609135) y del [Museo de Arte Moderno](https://www.openstreetmap.org/way/676328186). Se usaron también el [Parque Cultural](https://www.openstreetmap.org/way/404984600) y la [plaza Mario Santo Domingo](https://www.openstreetmap.org/way/945286468). Datos © colaboradores de [OpenStreetMap, licencia ODbL](https://www.openstreetmap.org/copyright).
- Las construcciones 42313 y 42309 de la [capa 310 de la Gerencia de Gestión Catastral de Barranquilla](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310), consultadas el 27 de diciembre de 2026, ocupan aproximadamente 615 y 209 m². La primera registra seis pisos y la segunda una planta. La lectura conjunta de planta y fotografías sugiere un cuerpo alto retirado y una fachada exenta frente a él. El pórtico y el corredor permiten atravesar la planta baja. Los parámetros se regularizaron en el sistema de ejes del lote. Datos de la Gerencia de Gestión Catastral, ajustados y simplificados, bajo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es), conforme a la [Resolución GGCD-004-2025](https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2025/03/gaceta-1150.pdf#page=9).
- El prisma principal mide 24,48 × 34,19 m y su proyección ocupa 837 m². El cociente entre intersección y unión con las dos piezas catastrales es 0,955. Este indicador mide el ajuste de planta. El contorno del prisma queda dentro del edificio OSM y el conjunto con tarima dentro del parque. Para el contorno con tarima y mirador se midieron más de 17 m de distancia a los edificios vecinos y 2,74 m al borde de la calzada más próxima, excluidas las vías peatonales.
- La cota de 25,4 m se estimó con la relación de altura y ancho visible en el alzado, los pisos del Catastro y el voladizo. No se encontró una cota de coronación levantada. El [perfil del proyecto de Argos](https://colombia.argos.co/proyectos/parque-cultural-del-caribe/) describe el uso de topografía artificial. La tarima del juego se representa a nivel peatonal para que no interfiera con el desplazamiento. Hay seis bancos y un murete en el primer tramo, sin reconstrucción integral del parque.

## Integración y visita

La clave de viaje peatonal es `museo-caribe`. El punto de llegada es x = 2401,56 m, z = 1526,07 m, giro = −1,38672 rad y elevación = −0,345 rad. El centro del paño principal se proyecta cerca de x = 2374,04 m, z = 1520,94 m. Se mantiene la búsqueda por el nombre de OSM, «Museo Cultural del Caribe».

- `geografia.js` asigna seis pisos, `alturaMuseo` y el tramo frontal 6 a la vía 790712093 del recorte integrado.
- `fachadas.js` envía ese único lote a `crearMuseoCaribe(T)` antes del tratamiento genérico. No se añade una segunda huella.
- `retranqueos.js` llama a `ocupaMuseoCaribe` para el mismo identificador. La barrera anterior cubría toda la planta OSM. Se conservan libres las aproximaciones al pórtico y el paso peatonal transversal entre los apoyos, con colisión de puertas, bancos, murete, pilares, volumen superior y mirador.
- En `mobiliario.js` se reserva el paso y el piso de madera para que la vegetación generada del parque no oculte las letras o crezca sobre la tarima. El recorte de arbolado registrado no contiene ejemplares en esa zona.
- `sucursales.js` registra la vista en la plaza. La maqueta permite recorrer el exterior y no incluye salas ni simula la apertura actual del museo. La posición de los apoyos, el número de lamas, la distribución de piedra y los elementos del muro posterior son aproximados.

Para probar la copia integrada, ejecutar `node pruebaMuseoCaribe.mjs /ruta/al/juego/dist`. La prueba carga los datos del juego y comprueba que el lote es único, genera los dos niveles de detalle, valida sus índices y atributos, verifica el encuadre geométrico, las colisiones y los pasos libres hasta las puertas y bajo el voladizo. Se obtuvieron dos mallas y 14.540 triángulos de cerca, 3.094 a distancia. La captura de la copia integrada muestra el rótulo completo y el eje de la tarima despejado.
