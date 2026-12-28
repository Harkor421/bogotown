# Plaza del Parque y el frente de Mallplaza

Con el mapa abierto, selecciona **Norte**, **Plaza del Parque** y **Viajar**. El acceso se ve desde el separador de la 99, entre el CAI y la hilera de vehículos. Cruza la vía de servicio, sube por el centro de la escalinata y sigue por el pasillo. La segunda vista abre directamente en la galería.

## Evidencia y decisiones de modelado

- El contorno comercial de [OSM 405245842](https://www.openstreetmap.org/way/405245842) delimita el establecimiento. La [construcción municipal 34670 de la capa 310](../catastro/CATASTRO.md) determina la planta de dos pisos. El origen local está en (−2864,1, −1746) m. La fachada mide unos 155 m en el eje de la 99. Se conservaron los retranqueos y se ajustó la planta posterior para permitir el paso por la vía de servicio 99359.
- La [vista desde el bulevar](https://agendacolombia.com/barranquilla/los-mejores-centros-comerciales-en-barranquilla/) y las [fotos del constructor](https://coningenio.co/projectos/plaza-del-parque-barranquilla/) permiten distinguir la banda superior en crema, las columnas, los parasoles metálicos, el vidrio de las vitrinas, las jardineras y el estacionamiento perpendicular. El [detalle del acceso](https://x.com/Laucamkilla/status/1604094682320994304) orienta la escalinata, el rótulo a dos niveles y la celosía. La rotulación se dibuja en el navegador y puede combinar comercios de distintas fechas.
- En las [imágenes del centro comercial](https://www.plazadelparque.co/) se distinguen columnas retroiluminadas, listones de madera, paños de vidrio, luminarias y franjas de piso. Con esas referencias se interpretó el pasillo de entrada y una galería de restaurantes. La forma del patio, las medidas verticales, la cantidad de mesas y los locales son aproximaciones. Solo se recorre la planta baja común. Los negocios individuales, el segundo piso y los estacionamientos interiores no se pueden visitar.
- La fachada de la [Alcaldía Local de Riomar](https://barranquilla.gov.co/mi-barranquilla/nueva-oficina-de-atencion-al-ciudadano-abre-sus-puertas-en-riomar) forma parte del centro. El hotel y las oficinas de [Torres del Atlántico](TORRES_PLAZA.md) están en su propia manzana. El [bulevar](PASEO.md) conecta visualmente el centro con los [parques de la 99](CASTELLANA.md).

No se descargan panoramas en el juego. Las fotos externas orientan los modelos originales. El enlace de Street View puede abrir otra fecha o una vía cercana.

## Comprobaciones

La prueba `node source/barranquilla/norte/prueba_plaza.mjs` recorre 48 metros con pasos de 8 cm, comprueba el piso, los parqueaderos, el acceso libre y las colisiones en las seis vistas nuevas. También verifica que las cámaras de las paradas y semáforos queden fuera de las construcciones, el agua y los cerramientos usados por la prueba. Las referencias de posición se conservan aunque haya que desplazar la cámara.
