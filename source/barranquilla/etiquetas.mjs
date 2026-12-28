// Datos observados: conservar su procedencia sin inventar alturas ni comercios.
const etiquetas=new Set(('name alt_name official_name short_name brand brand:wikidata operator '+
 'highway lanes width bridge oneway landuse building building:part building:levels building:min_level '+
 'building:material building:colour height min_height roof:shape roof:height roof:levels roof:material '+
 'roof:colour water waterway natural leisure aeroway amenity sport place junction surface man_made '+
 'shop tourism railway office craft entrance wheelchair opening_hours website contact:website '+
 'wikidata wikimedia_commons source source:height check_date survey:date').split(' '))
export const conservarEtiqueta=k=>etiquetas.has(k)||k.startsWith('addr:')
export const conservarNodo=t=>Boolean(t.place||t.tourism||t.amenity||t.shop||t.office||t.craft||t.entrance||
 t.highway==='traffic_signals'||t.natural==='tree')
