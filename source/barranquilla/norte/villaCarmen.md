# Villa Carmen · carrera 47 #98-40

El destino [villa-carmen](../../../dist/barranquilla/index.html?idioma=es&lugar=villa-carmen&vista=patio) usa la huella [osm_-14004_751630051](https://www.openstreetmap.org/way/751630051) de © colaboradores de [OpenStreetMap, ODbL](https://www.openstreetmap.org/copyright). La planta de cuatro pisos forma una U de aproximadamente 29,3 por 23,3 m. El patio abre a la carrera 47. El centro de la caja envolvente (−3408,7 / −798,8) cae en el patio. Para que la sustitución señale un cuerpo construido se ancló al ala trasera en (−3405,485 / −805,387).

## Identificación

En [la foto del acceso](https://img.resemmedia.com/eyJidWNrZXQiOiJwcmQtbGlmdWxsY29ubmVjdC1iYWNrZW5kLWIyYi1pbWFnZXMiLCJrZXkiOiJwcm9wZXJ0aWVzLzAxOTY4MzA0LTQ4ZWEtNzk5MC04NDRlLTZjOGExZWU3ZmRjNS8wMTk2ODMwOS1mMTQ1LTczZTMtOGJiNi0zOTlhMTQ3ZWJhNmQuanBnIiwiYnJhbmQiOiJyZXNlbSIsImVkaXRzIjp7InJvdGF0ZSI6bnVsbH19) se lee VILLA CARMEN en dos alturas. Procede de [un aviso de alquiler de Villa Santos en Punto Propiedad](https://www.puntopropiedad.com/inmueble/4970-84d4-196838a-6c8a1ee7fe4b-7a16). Se trabajó con la imagen accesible en la dirección directa. No se pudo volver a abrir la ficha comercial. [Waze](https://www.waze.com/live-map/directions/co/atlantico/barranquilla/edificio-villa-carmen?to=place.ChIJk8w1CeMt9I4RWAe59Os94uE) identifica el edificio y da la carrera 47 #98-40. La [referencia registral](https://www.scribd.com/document/760847052/040-159566-KR-47-98-40-CONJ-RES-VILLA-DEL-CARMEN-db) recoge tanto Villa Carmen como Villa del Carmen.

El [marcador de lugar](https://www.google.com/maps/search/?api=1&query=Edificio%20Villa%20Carmen%20Barranquilla&query_place_id=ChIJk8w1CeMt9I4RWAe59Os94uE) se sitúa unos 20 m del centro hacia el antejardín, aproximadamente en (−3402,7 / −779,6). Los puntos distritales 98-10 y 98-60 de la [capa de nomenclatura](https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/105) enmarcan el frente por la carrera. La edificación de una planta al otro lado del lindero, 751630052, no comparte el modelo.

## Qué se ve desde el patio

La referencia permite reconocer la caseta de dos tonos con el rótulo escalonado, la reja, los postes, el arranque del acceso inferior, el piso bicolor y el costado del patio. En el ala derecha se reproducen los huecos que doblan la esquina, los ventanales salientes, las franjas verticales terracota y los equipos de aire. Al fondo aparecen ventanas corridas entre paños anaranjados. La foto también muestra una copa de árbol y una palmera junto a la calle. El juego construye los volúmenes y genera la tipografía localmente. No aplica la fotografía como textura.

El grado de evidencia se limita a **frente y patio, parciales**. La altura de 12,48 m corresponde a la convención de 3,12 m por planta. La posición de las rejas, la inclinación de la bajada, los equipos, la vegetación y la paleta son aproximaciones visuales. Se conserva el terreno continuo y se insinúa únicamente el comienzo de la rampa. No hay semisótano transitable ni interiores verificados. El ala menos visible recupera el ritmo del ala opuesta y el exterior trasero se estima a partir del contorno.

## Cámara y controles

La perspectiva `patio` se ajustó en el eje local de −0,454058 radianes, con posición horizontal (−6,32 / 14,59) y altura de 2,128 m respecto a la rasante del centro. El giro de 1,04 radianes respecto al eje de llegada y la elevación de 0,244 radianes usan un campo vertical de 89,6°. La relación de aspecto de la foto es 4 a 3. En pantallas más anchas se ve más entorno lateral.

[prueba_villaCarmen.mjs](prueba_villaCarmen.mjs) comprueba los cuatro extremos del rótulo, la cornisa y los cuatro centros verticales de los huecos del quiebre. En 1000 × 750 píxeles el error cuadrático medio de distancia en esos nueve puntos de ajuste es de 7,69 píxeles. Es una comparación local del encuadre. No mide la fidelidad del resto del conjunto.

La prueba también comprueba la huella, los niveles, las mallas, la separación respecto a las plantas vecinas, las cuatro cámaras en ambas calidades y la visibilidad del centro del rótulo desde la llegada. Se contaron 341 instancias intermedias y 627 cercanas. La menor distancia de los vértices de las instancias a la calzada es de unos 5,07 m. Las verificaciones se realizaron con las mallas de Three.js y el relieve en memoria.
