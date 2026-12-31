# Dos plantas detrás de Essencell y Clinialergias

El proyecto toma los contornos de [© colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright). La numeración disponible da una placa de la calle 98 en (−3157,3, −1187,5), separada de estas dos plantas. No se le asigna ese número a ninguna. Tampoco se prolongan las fachadas de las clínicas sobre superficies sin verificar.

| Vista | Planta | Centro X / Z | Información del juego |
| --- | --- | --- | --- |
| [Reborde oscuro](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-51-reborde&vista=borde-51) | [674131130](https://www.openstreetmap.org/way/674131130) | −3146,1 / −1180,6 | Tres niveles y 9,36 m. Detalle probable de la cubierta. |
| [Casa con retiro](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-51-entrante&vista=planta) | [674131131](https://www.openstreetmap.org/way/674131131) | −3135,9 / −1174,8 | Altura genérica de 6 m sin pisos declarados. Solo planta. |

## Hasta dónde llega la imagen

La [tercera foto](https://cdn2.infocasas.com.uy/repo/img/6aed4a0a5ac96_infocdn__gr-apartaestudio-villasantos-buen-1791490777-8221-7343jpeg.jpeg) de [Imnobi 08827502](https://imnobi.com/propiedades/arriendo/apartaestudio/barranquilla/apartaestudio-1-habitacion-villa-santos-barranquilla-08827502) muestra en el borde inferior derecho una superficie clara con reborde oscuro, paños inclinados grises y parte de una superficie acanalada. En el lado izquierdo aparece el edificio Munich. Se utilizó [el ajuste de esa esquina](villaCuatro.md) con cámara en X −3138,744 y Z −1135,134, a 17,41 m de altura sobre la cota de Fénix, rumbo −0,426887 rad, inclinación −0,03161 rad y focal 637,41 px para un cuadro de 768 × 576. La vista `borde-51` gira la cámara hacia el costado de la cubierta desde ese mismo punto.

El extremo cartográfico de 674131130 orientado hacia la 51, a 8,866 m de su cota, se proyecta de (457, 475) a (562, 503). El reborde visible empieza cerca de (462, 475). No es posible seguirlo con precisión hasta el otro lado por las copas y un cambio de material. Se modelaron el bloque claro, las franjas oscuras y las láminas contiguas. Los ángulos, la división de los paños y el remate del fondo son interpretaciones. Se conserva como hipótesis porque en la derecha se solapan las cubiertas de [Essencell](villaEsquinas98.md) y [Clinialergias](villaEje.md).

A 6 m de altura, el extremo delantero de 674131131 se proyecta entre (558, 550) y (712, 603). La última esquina queda fuera del cuadro. El fragmento gris no basta para asignarle una foto propia. En la [toma 13](villaFrenteFenix.md) los árboles ocultan las dos fachadas. En el segundo cuerpo se representan provisionalmente dos hileras de ventanas y un alero lateral en el quiebre. Se mantiene el conteo de pisos sin dato. Las puertas, senderos y ventanas de ambas piezas son estimaciones. El acceso provisional a la casa baja evita el árbol ya situado en el modelo de la hilera vecina. No se añade ningún paso interior ni se reproducen imágenes en el juego.

## Control de geometría

[La prueba](villaCubiertas51.mjs) recupera la proyección del borde de 674131130 en la cámara original y lanza cinco rayos por calidad. Incluye seis módulos vecinos, entre ellos Fénix, la esquina de Munich, el par de clínicas y la hilera blanca de la 51. Los cinco rayos llegan a su propio edificio tanto en distancia media como de cerca. Las entradas quedaron a 17,90 y 16,30 m del primer contacto. Desde Fénix la cubierta se alcanza a 46,34 m. En las dos mallas hubo 72 y 56 instancias intermedias y 159 y 128 cercanas. Una revisión adicional de los vértices no detectó cruces con las plantas vecinas ni entradas a la calzada. Los adoquines guardan al menos 1,86 m respecto al borde vial del juego.
