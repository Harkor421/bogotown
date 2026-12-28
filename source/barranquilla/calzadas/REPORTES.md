# Visitas históricas del pavimento

En **Mapa → Huecos** se pueden seleccionar nueve escenas. El año en cada título es el de la noticia. Las cinco más recientes incorporadas al juego se activan solo al viajar a ese destino. Al cambiar de destino desaparece su geometría. Las cuatro anteriores se documentan en [Calzada](CALZADA.md) e [Históricos](HISTORICOS.md).

| Cruce o sector | Informe | Entrada directa |
| --- | --- | --- |
| Calle 83 con carrera 42B, Los Nogales | [Socavamiento, 27 de noviembre de 2024](https://diariolalibertad.com/2024/11/27/peligro-en-la-carrera-42b-con-calle-83-de-barranquilla-tras-socavamiento-de-la-via/) | `hueco-83-42b` |
| Calle 94 con carrera 64, Altos de Riomar | [Hueco, 28 de septiembre de 2019](https://www.elheraldo.co/barranquilla/2019/09/28/comunidad-sigue-reportando-peligrosos-huecos-en-la-ciudad-668746/) | `hueco-94-64` |
| Calle 63 con carrera 25, Los Andes | [El Heraldo, 3 de agosto de 2021](https://www.elheraldo.co/barranquilla/2021/08/02/molestia-por-huecos-en-distintos-puntos-de-la-ciudad-838939/) | `hueco-63-25` |
| Calle 70 con carrera 48, Colombia | Mismo informe de 2021 | `hueco-70-48` |
| Calle 48 con carrera 10B, La Victoria | Mismo informe de 2021. Se representa una muestra del deterioro extendido del pavimento. | `hueco-48-10b` |

Cada registro de `reportes.json` debe incluir calle, carrera, fecha de publicación, enlace, tipo y, si es necesario, barrio. El generador comprueba las dos calles en el grafo de circulación pública y rechaza homónimos alejados. Por ejemplo, la referencia a la 107 con 35B no tenía un cruce inequívoco en esta red y se descartó. Las noticias que indican un corredor sin esquina concreta tampoco se convierten en un punto.

El generador estima el lado, la posición sobre el carril y el perfil de cada daño para la simulación de la suspensión. Las dimensiones se limitan a las de la malla de detalle. Ningún registro permite inferir que el daño siga presente ni su geometría exacta. Esta capa no sirve como información de tránsito en tiempo real.

Para probar un perfil abre `?idioma=es&lugar=hueco-83-42b&vehiculo=auto` y acelera sin girar. Para consultar la fuente, abre la vista a pie y el panel Fotos del modo Recorrer.
