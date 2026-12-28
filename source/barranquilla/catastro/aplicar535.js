// Las filas originales y las fichas explícitas conservan prioridad. La operación
// es idempotente y no cambia el arreglo que procede del archivo materiales.bin.
export function aplicarCalificaciones(materiales,fichas={}){
 for(let codigo=1;codigo<techos.length;codigo++)for(const osm of techos[codigo]){
  const base=materiales.osm.get(osm),f=fichas?.[osm]
  if(!base||base[1]||f?.colorTecho||f?.techo||f?.materialTecho)continue
  materiales.osm.set(osm,[osm,codigo,base[2],base[3],base[4]])
 }
 for(const fila of nuevas)if(!materiales.catastro.has(fila[0]))materiales.catastro.set(fila[0],fila.slice())
}
