# Nivelación local de la avenida Circunvalar

El nuevo punto de salida se encuentra en el eje 121033, junto a Alameda del Río. Se puede buscar «Circunvalar · Alameda del Río» o añadir `?idioma=es&calle=121033_2663&vehiculo=auto&relieve=1&mapa=relieve` a la dirección del juego. Para comprobar la transición lateral se puede usar `?idioma=es&calle=12209_23&vehiculo=auto&relieve=1`.

## Qué se midió

La [red vertical del IGAC](https://mapas2.igac.gov.co/server/rest/services/geodesia/redcontrolverticaldeprecision/MapServer/0) sitúa la señal 08001008 a 36,614 m. Queda a 12,41 m del eje. La superficie del juego en la señal estaba a 42,405 m. El [cruce con ICESat-2](laser/LASER_MIRAMAR.md) incluye diez retornos próximos de alta confianza del 31 de octubre de 2022. Los seis centros de retorno que pasan el filtro de calzada del haz gt2l dan una mediana de juego menos láser de +4,985 m. La huella del pulso puede abarcar elementos de los lados. Se escogió un descenso central de 5 m y se conservó el bombeo de la vía. La señal y el haz próximo se usaron para tomar esta decisión.

Se aplicó una corrección local interpolada en 2.603 vértices espaciados 8 m. Longitudinalmente se desvanece a 340 m de la sección de referencia. El margen este regresa a la cota original en 120 m para limitar la intervención en la ladera. El oeste se atenúa entre los 40 y los 140 m desde la señal. El ancho y la forma de esas transiciones son estimaciones. Se verificó que los vértices no invaden el agua ni las terrazas de las piscinas. La corrección usa centímetros con signo independientemente del vector de peraltes.

| Referencia | Antes | Ahora |
| --- | ---: | ---: |
| Altura simulada sobre la señal | 42,41 m | 37,42 m |
| Diferencia con la señal | +5,79 m | +0,80 m |
| Altura del eje próximo | 41,82 m | 36,82 m |
| Diferencia con láser en el tramo 121037 | +2,53 m | +0,84 m |
| Diferencia con láser en el tramo 83679 | +2,37 m | −0,26 m |

Los dos últimos puntos, del haz gt2r, permiten revisar el sentido y tamaño del ajuste a distancia. Son dos grupos de tres retornos del mismo pase. Los [resultados originales](laser/resultados.json) y [actualizados](laser/ajustado.json) permiten comparar la misma muestra. La pendiente de la Transversal 44 y el resto de los perfiles de conducción de Miramar se conservan.

## Pruebas

El [informe del corredor](circunvalar.json) usa muestras cada 2 m o menos sobre 79 tramos. Se controlan pendientes longitudinales en 4 y 18 m, transversales en 6 m y el cambio entre pendientes consecutivas. La máxima de la Circunvalar en 18 m cambia de 6,57 % a 6,63 %. En el ramal 94282 cambia de 4,38 % a 4,94 %. El máximo entre los accesos sin nombre pasa de 8,70 % a 10,66 %. Falta una nivelación continua de esos accesos. En las 137.824 muestras del inventario se actualizaron 152 filas al redondear la altura y la pendiente a una décima.

También se revisó la malla que dibuja el terreno distante. En 7.269.398 muestras del recorte había 1.891 puntos donde esta malla podía sobresalir por encima del piso. Se bajaron 916 vértices del fondo con un margen de 20 cm bajo la superficie detallada. El nuevo control encuentra cero puntos que sobresalen. La malla de fondo no determina el suelo del jugador.

Para repetir el cálculo seguir [RELIEVE.md](RELIEVE.md). Desde la raíz, `node source/barranquilla/relieve/circunvalar.mjs` calcula sin guardar. `node source/barranquilla/relieve/fondo.mjs` verifica el margen actual. `node source/barranquilla/relieve/prueba_curvas.mjs` compara 1.259 tramos de curvas a distintas cotas con la malla detallada de Miramar y la Circunvalar y comprueba 149 juntas.
