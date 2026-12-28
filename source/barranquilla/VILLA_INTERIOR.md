# Galerías de Villa Country

Cruce realizado el 27 de diciembre de 2026. El [mapa interactivo](https://villacountry.com.co/mapa-interactivo/) coloca 64 referencias en cinco láminas. Se cotejaron con el [listado de tiendas](https://villacountry.com.co/todas-las-tiendas/) y sus 60 fichas. Las fechas de las publicaciones no aseguran la apertura actual de cada local. La unidad de recuento es una ubicación, de modo que una cadena puede aparecer en más de una planta.

| Planta | Ubicaciones | Referencias |
| --- | ---: | --- |
| P1 | 38 | Supermercados al fondo, islas centrales y locales del perímetro |
| P2 | 12 | Dollarcity, tiendas y dos islas |
| P3 | 10 | Zona de comidas, Casino Milano y TTEC |
| S1 | 3 | Pronto Wash, Gourmeat y Los Dibujantes |
| S2 | 1 | Casino Tropicana en la lámina, con discrepancia en la ficha |

El [gimnasio Smart Fit](https://villacountry.com.co/tiendas/smart-fit/) ocupa el nivel 8 del [edificio de estacionamientos](VILLA_COUNTRY.md). Su destino exterior se contabiliza aparte. Tienen referencia solo en el plano la segunda isla de Cellular Time, Arenero Kids, Mundo de Colores, Gourmeat y Los Dibujantes. Los números de [Perfecta](https://villacountry.com.co/tiendas/perfecta/) y [Moma Mantra](https://villacountry.com.co/tiendas/moma-mantra/) proceden de sus fichas.

## Diferencias entre el plano y las fichas

En una discrepancia de código, el buscador utiliza la referencia de la ficha y acepta también la del plano. La ubicación relativa sigue al plano y el rótulo omite el código dudoso. Para Casino Tropicana se conserva la planta de la lámina y la ficha alternativa se indica en el inventario.

| Negocio | Ficha | Plano |
| --- | --- | --- |
| [McDonald’s](https://villacountry.com.co/tiendas/mc-donalds/) | ZC 2 | ZC 6 |
| [Samsung](https://villacountry.com.co/tiendas/samsung/) | ZC 1 | ZC 5 |
| [Tania Díaz](https://villacountry.com.co/tiendas/tania-diaz/) | ZC 3 | ZC 7 |
| [Milagros](https://villacountry.com.co/tiendas/milagros/) | ZC 6 | ZC 1 |
| [Cellular Time](https://villacountry.com.co/tiendas/cellular-time/) | ZC 7 | ZC 2 |
| [El Perendengue](https://villacountry.com.co/tiendas/artesanias-el-perendengue/) | ZC 8 | ZC 4 |
| [SUBS](https://villacountry.com.co/tiendas/subs/) | ZC P3 | ZC 11 |
| [Lili Pink](https://villacountry.com.co/tiendas/lili-pink/) | 222–233 | 222 y 233 |
| [Casino Tropicana](https://villacountry.com.co/tiendas/casino-tropicana/) | S1 | S2 |

## Cómo se recorre

La visita se abre desde **Entrar**, desde el mapa o con `?idioma=es&lugar=villa-country&interior=1&planta=P1`. **Visitas** da acceso a las cinco plantas. Cada una tiene minimapa, movimiento peatonal y colisiones. La capa de la cámara separa el interior del exterior y del tráfico. La salida vuelve al acceso de la carrera 54. El archivo `interiores.csv` permite abrir el destino de una tienda copiando su consulta después del nombre del archivo del juego.

La distribución interpreta el orden y la posición relativa de locales. Se modelaron de forma aproximada la escala, los anchos, los corredores, los huecos de circulación, mostradores, mobiliario, señalización y plazas de parqueo. Los cambios de piso se hacen mediante el menú. Faltan medidas por local, ascensores y rampas transitables, y referencias suficientes de cada frente y vitrina. No se incluyen imágenes, logos descargados ni láminas de la web.
