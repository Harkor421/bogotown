# Accesos peatonales en Viva y Portal del Prado

Se evaluaron los 91 locales del modelo desde la planta baja. Hay 83 vistas que permiten llegar a pie a un punto del atrio y mirar hacia el rótulo. Las 42 entradas del primer piso están cubiertas. Para las plantas altas, el personaje permanece en el nivel peatonal. Las posiciones se calcularon a partir del juego y no acreditan la ubicación física real de las tiendas.

| Centro y piso del rótulo | Locales | Con vista | Centro sin obstáculos | Los 13 puntos visibles |
|---|---:|---:|---:|---:|
| Portal del Prado 1, incluida la isla | 31 | 31 | 31 | 28 |
| Portal del Prado 2 | 21 | 21 | 21 | 20 |
| Viva 1 | 11 | 11 | 11 | 11 |
| Viva 2 | 9 | 9 | 9 | 8 |
| Viva 3, incluida la isla 302Z | 10 | 7 | 6 | 3 |
| Viva 4 | 9 | 4 | 3 | 0 |
| Total | 91 | 83 | 81 | 70 |

En Viva, el centro de los rótulos MR CHUZZ (305) e IL FORNO (405) queda detrás de las barandas de cristal translúcido. Las vistas de lejos o en ángulo pueden dificultar la lectura, sobre todo en la planta superior. El cálculo comprueba la geometría del panel. No mide la legibilidad del texto ni incluye objetos móviles.

## Cuándo usar el acceso general

Ocho puestos de Viva conservan `null` porque desde la planta baja no se halló una vista con suficiente superficie visible. El buscador puede mantener el acceso al atrio para estos casos.

| Índice desde cero | Local | Nombre |
|---:|---|---|
| 23 | 305A | Maema |
| 26 | 308 | Danny Fast Food |
| 27 | 323 | Juan Valdez |
| 31 | 406A | Benito Juárez |
| 32 | 409A | Crepes & Waffles |
| 33 | 415 | Heladería Americana |
| 35 | 413 | RAGHBE |
| 36 | 411 | Olivia |

Las losas, las barandas y los huecos de los dos patios condicionan los ángulos disponibles. Que un punto aislado del aviso sea visible no basta. Por ejemplo, se localizaron rayos hasta Danny Fast Food y Heladería Americana que dejaban oculta la mayor parte del panel.

## Integración y reproducción

El módulo `puestosAtrio.js` exporta `puestosAtrio.portal` y `puestosAtrio.viva` en el orden exacto de `comerciosPortal` y `comerciosViva`. Cada posición válida contiene `{x,z,a,elevacion}`. La visita usa el modo peatonal en primera persona. La inclinación del puesto debe prevalecer sobre la predeterminada del atrio. Los puestos son coordenadas de cámara sin cambio de planta. Si cambia el orden de las tiendas, sus texturas o la geometría, conviene regenerar y revisar la tabla.

Para repetir el cálculo, usar Node.js con la carpeta del juego que contiene `package.json` y `dist`, y una carpeta de salida ya creada.

```sh
node generar.mjs /ruta/al/juego /ruta/de/salida
```

El programa lee los módulos de Viva y Portal, incluidos sus interiores y la copia de Three.js que incorpora el juego. Genera `puestosAtrio.js` y `prueba.json` en la carpeta de salida. No requiere instalaciones, navegador, conexión ni imágenes. La prueba se ejecutó con Node.js 20.17.0 sobre una copia aislada de los módulos.

1. Se instancian ambos centros y se actualizan las matrices mundiales. Las coordenadas UV en las mallas `Plazoleta · letreros` y `Atrio · tiendas` identifican las caras de cada local. Las texturas tienen cuatro columnas. Se distinguen los letreros de las vitrinas completas y de las islas con varias caras.
2. Se buscan puntos delante de cada aviso con los ojos a 1,60 m. Se exige `dentro(x,z)` y se descarta `bloqueo(x,z,0.7,0)` en las coordenadas ya redondeadas. El barrido fino, con pasos de 18,4 cm, amplía la búsqueda lateral cuando hay obstrucciones.
3. Un índice de triángulos acelera las pruebas de visibilidad. Se valora el encuadre frontal, la distancia, el ángulo aparente y la superficie despejada, con prioridad al centro. Se exige que el centro y al menos siete de trece puntos del rótulo sean visibles. Solo se admite como obstáculo intermedio un material transparente con opacidad inferior a 0,5.
4. Para cada posición elegida se comprueban las trece líneas de visión con `THREE.Raycaster` contra todas las mallas, incluida la envolvente exterior, y se verifica la cara alcanzada. Un rayo adicional sale con los ángulos redondeados de la cámara exportada. El rumbo se calcula con `atan2(dx,-dz)`. La inclinación del motor es `0.05-(y-1.60)/hypot(dx,dz)`.

El informe `prueba.json` guarda centro, índice, local, nombre y resultado. En `muestras`, el primer dígito corresponde al centro. Un 2 indica visión directa, un 1 indica vidrio interpuesto y un 0 indica oclusión. `distancia` es la longitud del rayo de visión en metros.
