# Villa Santos · Las dos esquinas de la calle 98 con carrera 51B

Se modelaron los dos edificios del lado de Villa Santos frente a Alkosto. La cartografía procede de [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright) y de las placas de la [numeración distrital](../direcciones/NUMERACION.md) incorporadas al mapa. Las imágenes se consultaron para dibujar los alzados. El juego no las descarga ni las distribuye. Los rótulos corresponden al momento de las fotografías y no acreditan la ocupación actual de los locales.

| Destino | Planta | Centro en el juego, X / Z (m) | Niveles | Altura estimada |
| --- | --- | --- | --- | --- |
| `villa-essencell` | [483853885](https://www.openstreetmap.org/way/483853885) | −3141,5 / −1196,0 | 2 | 8,32 m |
| `villa-home-designers` | [683450971](https://www.openstreetmap.org/way/683450971) | −3186,4 / −1215,3 | 2 | 7,76 m |

## Essencell

La [dirección que publica el establecimiento](https://essencell.co/contacto/) es calle 98 #51-60. El inventario de placas no contiene ese número. En la cara de la 51B sí proyecta el 96A-125 sobre la esquina, junto al 96A-113 de [Clinialergias](villaEje.md). En la [tercera foto de la galería vecina](https://cl.theinformationspot.com/c/barranquilla/centro-m%C3%A9dico/clinialergias) se alcanza a ver a la derecha el volumen de tonos claros con palmas y reja blanca.

- La [foto de la fachada de Essencell](https://essencell.co/assets/images/real/clinic-exterior.webp) muestra las palmas y el rótulo sobre una pequeña cubierta horizontal, la puerta de vidrio retranqueada y un ventanal curvo de doble altura que refleja el letrero de Alkosto. La posición del almacén al otro lado de la 51B concuerda con la esquina.
- En la [segunda vista, publicada en Doctoralia](https://pixel-p1.s3.sa-east-1.amazonaws.com/facility/photos/f673ffc3/f673ffc3-0dc2-4ada-9375-d6dfb4ad713c_large.jpg), ese ventanal queda a la izquierda. El frente sobre la calle 98 lleva otro rótulo, un cuerpo superior redondeado sobre el acceso, el vano vertical del extremo derecho y una terraza elevada con baranda metálica curva y escalones.

La esquina y el voladizo se construyen con paños radiales. El nivel de detalle se reduce con la distancia. Los radios, las alturas, la modulación de los vidrios y la geometría posterior se aproximaron respetando el espacio junto a Clinialergias. El modelo sustituye únicamente la pieza de la esquina y mantiene la planta 674131130 a su espalda.

## Home Designers

La [galería de la tienda](https://cl.theinformationspot.com/c/barranquilla/interiorista/home-designers-dise%C3%B1o-de-interiores-y-mobiliario-personalizado) ubica el punto de llegada en 11,0109613 / −74,8291469. Cae dentro de la planta de la esquina. En las fotos 2 y 5 se distinguen los semáforos del cruce, el cuerpo bajo de vidrio oscuro, las particiones verticales, la cornisa clara, el letrero HD y el árbol que cubre un costado.

La dirección requiere revisión. [Nexdu](https://www.nexdu.com/co/barranquilla-atl/empresa/muebles-y-disenos-home-designers-317801) registra carrera 51B #98-13 y la galería escribe carrera 51 #98-13. La numeración distrital ubica 51B #98-27 dentro de esta planta y 51B #98-41 más adelante. La intersección, las fotos y el punto de llegada apoyan la elección de la esquina. Se omite la placa del edificio.

La [primera fotografía de la sala](https://lh5.googleusercontent.com/p/AF1QipNqYbbcSiLH3kbQzB1PZ3GAbnDXH04ZDRnsfGOu=w640-k-no) muestra un sofá en L, dos pufs azules, mesa baja, dos butacas y tapete de rombos junto a la terraza. Se reconstruyó ese grupo en el escaparate para que pueda verse al pasar. Su posición en la planta, la transparencia de la vitrina, la altura de la segunda planta y las caras sin vistas completas son interpretaciones. El resto del interior no se ha documentado.

## Comprobaciones

Se montaron las mallas con Three.js y el relieve del juego. Cada destino apunta a una planta distinta. En las dos distancias se verificaron las matrices y colores finitos, el frente visible y la lectura de algún rótulo desde la cámara cercana. Se obtuvieron 113 y 225 instancias en Essencell, y 42 y 129 en Home Designers.

La revisión de 3186 puntos de las cajas de las mallas cercanas no encontró invasiones de las demás plantas, carriles ni pasos peatonales cartografiados. Los rayos desde las dos llegadas y la de Clinialergias alcanzaron el edificio correspondiente después de añadir las tres mallas a una escena común. No se midió el rendimiento en teléfono.
