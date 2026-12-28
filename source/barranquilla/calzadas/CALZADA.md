# Desniveles de la calle

Los siguientes lugares corresponden a denuncias de prensa. Se representó lo observado en su fecha. Se desconoce si fueron reparados. Las imágenes de prensa se consultan en el medio original y no se incluyen en la descarga.

| Escena | Evidencia | Reconstrucción en el juego |
|---|---|---|
| `hueco-69` | [NoticiasBQ, 17 de octubre de 2025](https://www.noticiasbq.com/ciudadanos-denuncian-peligroso-hueco-en-rotonda-de-la-calle-69-con-carrera-42/). Daño al borde de la glorieta de la calle 69 con carrera 42. | Rotura al lado del anillo pintado, de unos 2,26 m de longitud y hasta 10,8 cm bajo el asfalto en el modelo. Se añadió la bandera de Barranquilla y la delineación de la isla. |
| `hueco-35d` | [El Heraldo, 28 de septiembre de 2019](https://www.elheraldo.co/barranquilla/2019/09/28/comunidad-sigue-reportando-peligrosos-huecos-en-la-ciudad-668746/). Reporte de la carrera 35D con calle 76. | Zanja transversal de unos 2,06 m y hasta 13,2 cm en el modelo. La correspondencia de la foto principal con esta denuncia entre las enumeradas es probable. No tiene posición GPS verificada. |

El cruce se situó sobre la red vial. La posición en el carril, la forma y la profundidad son estimaciones. La triangulación local tiene un paso de 3,2 cm en torno al daño. Se desplaza el asfalto y se vuelven a calcular sus normales. La rueda considera el arco de contacto y los dos hombros del neumático. La suspensión se integra en subpasos de hasta 5 cm de avance. Se aplica pérdida de velocidad en función de la variación vertical del apoyo. En auto, bus y taxi del jugador se mueven además las ruedas independientemente. En motos, bicicletas y tráfico se adapta la orientación del vehículo.

Para conducir, se añade `?idioma=es&lugar=hueco-69&vehiculo=auto` a la URL y se acelera sin girar. Para revisar la superficie a pie se omite el vehículo. El botón Fotos en la visita de calle facilita el enlace al medio. La simulación de control parte de 8 m/s con paso de 0,01 s, sin tráfico y en plano. En el primer daño el neumático descendió 9,6 cm y el chasis 1,7 cm. Estos valores describen la prueba, no mediciones de la ciudad. Se reproduce con `node source/barranquilla/calzadas/prueba.mjs`.

Las [tres roturas de andén](ANDENES.md), [la rejilla y las dos bandas de tachas](DRENAJES.md) y las [fisuras](FISURAS.md) proceden de las imágenes de 2018. El visor mantiene autor, fecha y licencia de cada toma. Se evitó modelar como huecos las sombras, los charcos y las juntas que no permitían distinguir una cavidad.
