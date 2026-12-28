# Lista maestra de reconstrucción de Barranquilla

El seguimiento distingue los procedimientos implementados y las revisiones individuales pendientes. Una casilla marcada documenta la tarea indicada dentro del recorte de esta edición. La [medición de cobertura](FIDELIDAD.md) y el [desglose por barrio](catastro/barrios.csv) explican el alcance. Las comprobaciones parciales por sitio quedan sin marcar.

## Delimitación y fecha

- [ ] BAQ-001 · Fijar fecha de la ciudad representada.
- [x] BAQ-002 · Obtener límite administrativo autorizado.
- [x] BAQ-003 · Separar Barranquilla de municipios vecinos.
- [x] BAQ-004 · Dividir el ámbito en sectores.
- [x] BAQ-005 · Asignar una celda a cada elemento.
- [ ] BAQ-006 · Distinguir edificio de parte de edificio.
- [ ] BAQ-007 · Establecer tratamiento de obras y demoliciones.
- [ ] BAQ-008 · Registrar fecha de cada fuente.
- [x] BAQ-009 · Definir estados de fidelidad.
- [x] BAQ-010 · Publicar cobertura y lagunas.

## Cartografía OSM

- [x] BAQ-011 · Conservar identificadores originales.
- [x] BAQ-012 · Conservar nodos comerciales.
- [x] BAQ-013 · Conservar marcas y operadores.
- [x] BAQ-014 · Conservar direcciones.
- [x] BAQ-015 · Conservar etiquetas de pisos.
- [x] BAQ-016 · Conservar altura y unidad original.
- [x] BAQ-017 · Conservar materiales y colores.
- [x] BAQ-018 · Conservar cubiertas.
- [x] BAQ-019 · Conservar puertas y accesibilidad.
- [x] BAQ-020 · Regenerar recorte desde PBF completo.

## Integridad geométrica

- [x] BAQ-021 · Detectar contornos abiertos.
- [ ] BAQ-022 · Detectar vértices ausentes en bordes.
- [x] BAQ-023 · Detectar polígonos degenerados.
- [ ] BAQ-024 · Detectar autointersecciones.
- [ ] BAQ-025 · Preservar patios y agujeros. En curso. [1.990 plantas recortadas y contrastadas](patios/PATIOS.md).
- [ ] BAQ-026 · Conservar relaciones multipolígono de edificios.
- [ ] BAQ-027 · Conservar partes elevadas.
- [ ] BAQ-028 · Separar sótanos de volumen exterior.
- [x] BAQ-029 · Comparar áreas entre fuentes.
- [x] BAQ-030 · Registrar incertidumbre geométrica.

## Catastro

- [x] BAQ-031 · Revisar licencia de redistribución.
- [x] BAQ-032 · Documentar fecha y cobertura.
- [x] BAQ-033 · Verificar sistema de coordenadas.
- [x] BAQ-034 · Definir consulta paginada reproducible.
- [ ] BAQ-035 · Conservar identificador de construcción.
- [x] BAQ-036 · Distinguir unidades superpuestas por planta.
- [x] BAQ-037 · Comprobar significado del campo altura.
- [x] BAQ-038 · Consultar únicamente atributos arquitectónicos.
- [x] BAQ-039 · Comparar contornos con OSM.
- [x] BAQ-040 · Registrar discrepancias sin sobrescribir evidencia.

## Overture

Se verificó [Places](overture/COMERCIOS.md). La capa de edificios se sigue evaluando por separado.

- [x] BAQ-041 · Verificar versión y licencia.
- [x] BAQ-042 · Medir cobertura local.
- [x] BAQ-043 · Conservar identificadores GERS.
- [ ] BAQ-044 · Comparar huellas con OSM.
- [ ] BAQ-045 · Importar partes cuando existan.
- [ ] BAQ-046 · Registrar altura y origen.
- [ ] BAQ-047 · Registrar pisos disponibles.
- [ ] BAQ-048 · Registrar cubierta disponible.
- [ ] BAQ-049 · Deduplicar por geometría y procedencia.
- [ ] BAQ-050 · Documentar atributos ausentes.

## Fotografía de calle

Las comprobaciones de alcance y acceso están en [fuentes visuales](COBERTURA_VISUAL.md).

- [ ] BAQ-051 · Medir cobertura de Mapillary.
- [x] BAQ-052 · Comprobar acceso autorizado de API.
- [x] BAQ-053 · Medir cobertura de Panoramax.
- [ ] BAQ-054 · Registrar fecha de cada captura.
- [ ] BAQ-055 · Asignar orientación de cámara.
- [ ] BAQ-056 · Vincular foto al frente observado.
- [ ] BAQ-057 · Distinguir negocio visible de edificio cercano.
- [ ] BAQ-058 · Registrar atribución y uso permitido.
- [ ] BAQ-059 · Descartar referencias que no correspondan.
- [ ] BAQ-060 · Identificar frentes sin fotografía.

## Cubiertas y relieve

- [x] BAQ-061 · Buscar LiDAR público disponible.
- [ ] BAQ-062 · Comprobar licencia y fecha.
- [x] BAQ-063 · Buscar modelos 3D municipales.
- [ ] BAQ-064 · Separar terreno de vegetación y edificios. En curso. [GLO-30 filtrado](relieve/RELIEVE.md) con ajustes de sección vial. Faltan cotas de calzada medidas.
- [x] BAQ-065 · [Contrastar la precisión vertical con 13 señales del distrito](relieve/CONTROL_IGAC.md).
- [ ] BAQ-066 · Contrastar cubiertas con imagen aérea autorizada.
- [ ] BAQ-067 · Distinguir tanques y equipos.
- [ ] BAQ-068 · Registrar pendientes de techo.
- [ ] BAQ-069 · Preservar patios descubiertos. En curso. Se abrieron [131 patios interiores](patios/PATIOS.md).
- [x] BAQ-070 · Marcar alturas sin evidencia.

## Identidad comercial

- [ ] BAQ-071 · Inventariar locales por dirección.
- [ ] BAQ-072 · Verificar sucursales McDonald’s encontradas.
- [x] BAQ-073 · Buscar sucursales ausentes en la base.
- [x] BAQ-074 · Consultar directorios oficiales de centros comerciales.
- [ ] BAQ-075 · Vincular local a piso y frente.
- [ ] BAQ-076 · Registrar negocios compartiendo edificio.
- [ ] BAQ-077 · Registrar cambios de marca.
- [ ] BAQ-078 · Distinguir nombre de operador.
- [ ] BAQ-079 · Registrar fecha de vigencia.
- [ ] BAQ-080 · Evitar marcas ficticias en modelos verificados.

## Componentes reutilizables

- [x] BAQ-081 · Definir esquema de edificio.
- [x] BAQ-082 · Definir esquema de frente.
- [x] BAQ-083 · Definir módulo de ventana.
- [x] BAQ-084 · Definir módulo de puerta.
- [x] BAQ-085 · Definir módulo de marquesina.
- [x] BAQ-086 · Definir módulo de balcón.
- [ ] BAQ-087 · Definir módulo de celosía.
- [x] BAQ-088 · Definir módulo de cubierta.
- [x] BAQ-089 · Definir módulo de rótulo.
- [x] BAQ-090 · Permitir medidas específicas por inmueble.

## Materiales

Los [grupos documentados](catastro/MATERIALES.md) cubren una parte del distrito.

- [x] BAQ-091 · Catalogar materiales observados.
- [ ] BAQ-092 · Asignar colores por referencia.
- [x] BAQ-093 · Evitar colores aleatorios en modelos verificados.
- [x] BAQ-094 · Distinguir vidrio de muro.
- [x] BAQ-095 · Distinguir ladrillo de pintura.
- [ ] BAQ-096 · Representar juntas importantes.
- [x] BAQ-097 · Representar metal y rejillas.
- [ ] BAQ-098 · Registrar deterioro visible documentado.
- [ ] BAQ-099 · Controlar repetición de textura.
- [x] BAQ-100 · Conservar procedencia de materiales.

## Buenavista

- [x] BAQ-101 · Separar edificios del complejo.
- [ ] BAQ-102 · Verificar contornos actuales.
- [ ] BAQ-103 · Verificar alturas por parte.
- [ ] BAQ-104 · Modelar accesos observados.
- [ ] BAQ-105 · Verificar conexiones y pasarelas.
- [ ] BAQ-106 · Registrar fachadas por orientación.
- [ ] BAQ-107 · Inventariar locales por nivel. En curso. Hay 238 llegadas a módulos, 41 vistas hacia galerías altas, 8 al atrio y 49 al exterior.
- [x] BAQ-108 · Reemplazar vitrinas ficticias documentadas.
- [x] BAQ-109 · Comparar interiores disponibles con planos.
- [ ] BAQ-110 · Validar recorridos y rendimiento. Se prueban los enlaces, la red de calles, las galerías y los controles táctiles. Falta medir en teléfonos reales.

## Mallplaza

- [ ] BAQ-111 · Verificar volumen principal.
- [ ] BAQ-112 · Verificar fachadas y materiales.
- [ ] BAQ-113 · Verificar jardín vertical.
- [x] BAQ-114 · Revisar cartelera ficticia actual.
- [ ] BAQ-115 · Documentar accesos.
- [ ] BAQ-116 · Documentar pasarelas.
- [ ] BAQ-117 · Inventariar locales vigentes.
- [ ] BAQ-118 · Verificar distribución de El Mercado.
- [ ] BAQ-119 · Comparar galería con referencias fechadas.
- [ ] BAQ-120 · Validar circulación y niveles de detalle.

## Viva

- [ ] BAQ-121 · Verificar contorno y partes.
- [ ] BAQ-122 · Verificar alturas.
- [ ] BAQ-123 · Verificar marquesina de entrada.
- [ ] BAQ-124 · Verificar materiales exteriores.
- [ ] BAQ-125 · Documentar frentes laterales.
- [ ] BAQ-126 · Inventariar tiendas por piso.
- [ ] BAQ-127 · Verificar posición de cada tienda.
- [ ] BAQ-128 · Comparar galerías con plano.
- [ ] BAQ-129 · Documentar zonas sin referencias.
- [ ] BAQ-130 · Validar accesos y colisiones.

## Portal del Prado

- [ ] BAQ-131 · Verificar huella actual.
- [ ] BAQ-132 · Verificar volúmenes y alturas.
- [ ] BAQ-133 · Comparar entradas por calle.
- [ ] BAQ-134 · Verificar relación con almacén ancla.
- [ ] BAQ-135 · Revisar fuente y atrios.
- [ ] BAQ-136 · Inventariar locales por piso.
- [ ] BAQ-137 · Verificar rótulos y orientación.
- [ ] BAQ-138 · Comparar galerías con plano.
- [ ] BAQ-139 · Documentar interiores no accesibles.
- [ ] BAQ-140 · Validar recorridos y cambios de nivel.

## Malecón y Caimán

- [ ] BAQ-141 · Verificar límites y etapas del paseo.
- [ ] BAQ-142 · Comparar cota del terreno.
- [ ] BAQ-143 · Verificar accesos desde la vía.
- [ ] BAQ-144 · Comparar contorno de Caimán.
- [ ] BAQ-145 · Verificar directorio vigente de cocinas.
- [ ] BAQ-146 · Asignar puestos a plano fechado.
- [ ] BAQ-147 · Comparar rótulos y frentes.
- [ ] BAQ-148 · Comparar mobiliario documentado.
- [ ] BAQ-149 · Revisar relación con terrazas.
- [ ] BAQ-150 · Validar continuidad peatonal.

## Otros centros comerciales

- [ ] BAQ-151 · Inventariar todos los centros en el límite.
- [ ] BAQ-152 · Confirmar identidad de cada centro.
- [ ] BAQ-153 · Obtener contornos.
- [ ] BAQ-154 · Obtener alturas y partes.
- [ ] BAQ-155 · Documentar accesos y parqueaderos.
- [ ] BAQ-156 · Obtener directorio vigente.
- [ ] BAQ-157 · Obtener planos públicos utilizables.
- [ ] BAQ-158 · Comparar fachadas por orientación.
- [ ] BAQ-159 · Asignar modelos individuales.
- [ ] BAQ-160 · Validar cada centro contra referencias.

## Comercio de calle

- [ ] BAQ-161 · Inventariar restaurantes.
- [ ] BAQ-162 · Inventariar tiendas y supermercados.
- [ ] BAQ-163 · Inventariar farmacias.
- [ ] BAQ-164 · Inventariar bancos.
- [ ] BAQ-165 · Inventariar estaciones de servicio.
- [ ] BAQ-166 · Inventariar talleres y servicios.
- [x] BAQ-167 · Distinguir predio de local comercial.
- [ ] BAQ-168 · Documentar locales en esquina.
- [ ] BAQ-169 · Modelar frentes completos por manzana.
- [ ] BAQ-170 · Revisar vigencia antes de aprobar.

## Vivienda y torres

- [ ] BAQ-171 · Inventariar conjuntos y torres.
- [ ] BAQ-172 · Distinguir torres de basamentos.
- [ ] BAQ-173 · Medir o documentar pisos.
- [ ] BAQ-174 · Conservar retiros y patios. En curso. La [prueba geométrica](patios/PATIOS.md) comprueba 2.133 espacios libres.
- [ ] BAQ-175 · Comparar balcones.
- [ ] BAQ-176 · Comparar cerramientos.
- [ ] BAQ-177 · Comparar accesos.
- [ ] BAQ-178 · Comparar materiales.
- [ ] BAQ-179 · Comparar cubierta y equipos visibles.
- [ ] BAQ-180 · Validar silueta desde calles cercanas.

## Patrimonio y cultura

- [ ] BAQ-181 · Inventariar inmuebles y monumentos.
- [ ] BAQ-182 · Comparar fachadas históricas vigentes.
- [ ] BAQ-183 · Verificar cúpulas y cubiertas.
- [ ] BAQ-184 · Documentar fachadas laterales.
- [ ] BAQ-185 · Verificar patios públicos.
- [ ] BAQ-186 · Revisar Museo y Casa del Carnaval.
- [ ] BAQ-187 · Revisar Antigua Aduana. [Seis piezas y cuatro llegadas](ADUANA.md). Pendientes alturas medidas, interiores y calzada.
- [ ] BAQ-188 · Revisar San Nicolás. [Torres, plaza y portadas](SAN_NICOLAS.md). Pendientes interiores, laterales y trasera.
- [ ] BAQ-189 · Registrar restauraciones posteriores a fotos.
- [ ] BAQ-190 · Comparar cada modelo con evidencia.

## Equipamientos

- [ ] BAQ-191 · Inventariar colegios y universidades.
- [ ] BAQ-192 · Inventariar clínicas y hospitales.
- [ ] BAQ-193 · Inventariar edificios públicos.
- [ ] BAQ-194 · Inventariar instalaciones deportivas.
- [ ] BAQ-195 · Inventariar mercados.
- [ ] BAQ-196 · Inventariar edificios religiosos.
- [ ] BAQ-197 · Separar edificios dentro de cada recinto.
- [ ] BAQ-198 · Documentar accesos públicos.
- [ ] BAQ-199 · Verificar alturas y fachadas.
- [ ] BAQ-200 · Validar cada recinto sin inventar interiores.

## Infraestructura y espacio público

- [ ] BAQ-201 · Revisar vías y anchos documentados.
- [ ] BAQ-202 · Revisar andenes y esquinas.
- [ ] BAQ-203 · Revisar cruces y separadores.
- [ ] BAQ-204 · Revisar puentes y desniveles.
- [ ] BAQ-205 · Revisar estaciones de transporte.
- [ ] BAQ-206 · Revisar terminales y aeropuerto.
- [ ] BAQ-207 · Revisar parques y plazas.
- [ ] BAQ-208 · Revisar luminarias y mobiliario visible.
- [ ] BAQ-209 · Revisar accesos y rampas.
- [ ] BAQ-210 · Validar conexión entre sectores.

## Integración gráfica

- [x] BAQ-211 · Compilar polígonos originales.
- [ ] BAQ-212 · Triangular contornos y agujeros.
- [x] BAQ-213 · Agrupar geometría por material y celda.
- [ ] BAQ-214 · Definir presupuestos de triángulos.
- [x] BAQ-215 · Cargar detalle por proximidad.
- [x] BAQ-216 · Sustituir volumen genérico sin duplicarlo.
- [ ] BAQ-217 · Mantener silueta en detalle lejano.
- [ ] BAQ-218 · Sincronizar geometría y colisión.
- [x] BAQ-219 · Conservar modelo específico al recargar.
- [ ] BAQ-220 · Evitar bloquear un cuadro con trabajo largo.

## Verificación

- [ ] BAQ-221 · Comparar vista frontal.
- [ ] BAQ-222 · Comparar vista lateral.
- [ ] BAQ-223 · Comparar silueta aérea autorizada.
- [ ] BAQ-224 · Verificar rótulos y locales.
- [ ] BAQ-225 · Verificar alturas contra fuente.
- [ ] BAQ-226 · Verificar paso peatonal.
- [ ] BAQ-227 · Verificar conducción por calle.
- [ ] BAQ-228 · Verificar transiciones de detalle.
- [ ] BAQ-229 · Medir rendimiento en celular.
- [ ] BAQ-230 · Registrar diferencias pendientes por elemento.

## Entregas y mantenimiento

- [ ] BAQ-231 · Entregar primer sector contrastado.
- [x] BAQ-232 · Publicar inventario de fuentes.
- [x] BAQ-233 · Publicar lista de aproximaciones.
- [ ] BAQ-234 · Mantener capturas antes y después. El recorrido conserva las llegadas a la Aduana y a San Nicolás.
- [ ] BAQ-235 · Conservar fecha de cada modelo.
- [ ] BAQ-236 · Registrar cambios de comercio.
- [ ] BAQ-237 · Revisar reportes de ubicación errónea.
- [ ] BAQ-238 · Regenerar solo sectores afectados.
- [x] BAQ-239 · Preparar revisión sin publicar automáticamente.
- [ ] BAQ-240 · Ampliar cobertura hasta revisar todo el ámbito.
