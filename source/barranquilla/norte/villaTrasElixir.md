# Villa Santos · Interior de manzana detrás de Casa Elixir

La [huella 751642951](https://www.openstreetmap.org/way/751642951) tiene tres niveles en `pisos_bajos.bin`. El modelo usa 3,12 m por nivel y conserva el centro (−3249,4, −882,1). [Vista superior](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-interior-96a&vista=planta).

La placa de la carrera 48 #96A-68 cae en 751642947, donde se ubica el hotel. Del otro lado está 751642955, entre este patio y la carrera 49C #96A-65. Por eso 751642951 se registra sin atribución de nombre, actividad o dirección. El paso interior de unos seis metros al noreste admite la vista de comprobación. La puerta, los vanos, los materiales, el acceso al interior de la manzana y el reparto de alturas siguen sin verificar.

## Encuadre de referencia

- La [fachada del hotel](https://q-xx.bstatic.com/xdata/images/hotel/max500/937260864.jpg?a=2195102&k=eefd42e558f49156b98cf017ba2cce94b3e6dc1c8579f6bd6f446fc2b08322a4&o=) permite comprobar los retranqueos de la construcción vecina. Desde la carrera 48 la vista hacia el patio está bloqueada.
- En la esquina superior derecha de la [vista oblicua de Casa Elixir](https://q-xx.bstatic.com/xdata/images/hotel/max500/937468378.jpg?a=2195102&k=5034b2f7065f2b730c2e8596ba70933730f20c65a852c695888b716d248f554c&o=) aparecen un testero blanco con dos rombos oscuros y un faldón verde oliva. Se utiliza únicamente como referencia de entorno para el remate visible desde el [solario](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-elixir&vista=solario). El recorte impide ver la base de ese muro. Su asignación al cuerpo de fondo y la geometría del faldón son hipótesis. No acredita una fachada individual. Se conserva **planta** como nivel de cobertura.
- Desde la [vista de la cubierta](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-interior-96a&vista=cubierta) se distingue la transición del volumen escalonado al faldón. El extremo mantiene una separación de la cubierta principal del hotel de unos 40 cm.

## Comprobación

`node source/barranquilla/norte/prueba_villaTrasElixir.mjs` comprueba las alturas, placas, posibles cruces con otras plantas y tres encuadres con el hotel presente en las dos resoluciones. Los seis cuerpos alcanzan el 99,81 % de intersección sobre unión de las bases con la planta sobre una cuadrícula de 25 cm. Esta medida se limita al contorno.

Al proyectar desde el solario sobre los 333 × 500 px de la foto oblicua, los centros de los dos rombos caen cerca de (295, 19) y (321, 16), frente a (293, 14) y (321, 13) en la imagen. La prueba comprueba una tolerancia de 10 px y lanza rayos hacia cada centro para descartar que el hotel los oculte. Son puntos de ajuste de la vista. No permiten medir por sí solos la profundidad del muro ni identificar su parcela.
