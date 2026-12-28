// Solo se conservan posiciones y metadatos de servicio, sin nombres de domicilios.
// Socrata entrega hasta 1000 registros por página. No truncar una actualización.
import {writeFileSync} from 'node:fs'
async function leer(id){
 const filas=[]
 for(let offset=0;;offset+=1000){
  const resp=await fetch('https://www.datos.gov.co/resource/'+id+'.json'+(offset?'?$offset='+offset:''))
  if(!resp.ok)throw Error(id+' · '+resp.status)
  const pagina=await resp.json()
  filas.push(...pagina)
  if(pagina.length<1000)return filas
 }
}
const compactar=(sem,buses)=>{
 const ubicar=(x,z)=>[Math.round((+x+74.8)*1092880),Math.round((11-z)*1106150)]
 const modos=s=>/obras/i.test(s)?-1:/intermitente|preventivo/i.test(s)?2:/peatonal/i.test(s)?1:0
 const cruces=sem.map(p=>[+p.no,...ubicar(p.longitud,p.latitud),modos(p.estado)])
 const paradas=buses.map(p=>[p.nombre_ruta==='Gran Malecon'?'Malecón':p.nombre_ruta.split(' ')[0],+p.secuencia_parada,...ubicar(p.coordenada_x,p.coordenada_y),/^(Est\.|Estaci[oó]n\b|Portal de Soledad|Portal Soledad)/i.test(p.nombre_parada)?1:0])
 return {cruces,paradas}
}
const resultado=compactar(await leer('xknx-agu2'),await leer('hxy3-94yh'))
for(const valores of Object.values(resultado))for(const fila of valores)
 if(!fila.slice(1).every(Number.isFinite))throw Error('Fila sin coordenadas '+fila)
console.log(resultado.cruces.length,resultado.paradas.length)
writeFileSync(new URL('./transitoMunicipal.json',import.meta.url),JSON.stringify(resultado).replaceAll('],[','],\n[')+'\n')
