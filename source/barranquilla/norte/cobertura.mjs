// Una planta solo cuenta una vez, aunque tenga varias puertas y varias fotografías.
import assert from 'node:assert/strict'
import {evidencia,admite} from '../../../dist/barranquilla/evidenciaNorte.js'
import {vanosInventario} from '../../../dist/barranquilla/vanosInventario.js'
export function informe(casas,zonas,red,indicios){
 const niveles=['frente','conjunto','detalle','interior','indirecta','sector','proyecto','planta']
 const fichas=casas.map(q=>({...q,ref:evidencia(q)}))
 const modelos=fichas.filter(q=>q.modelo)
 const enlaces=new Set()
 for(const q of modelos){
  assert.ok(niveles.includes(q.ref?.nivel),q.id)
  assert.ok(!vanosInventario.has(q.id),q.id+' tiene dos fachadas')
  if(admite(q,'fotos'))for(const [,url] of q.ref.fotos)enlaces.add(url)
 }
 const n=(a,f)=>a.filter(f).length
 const serie=a=>niveles.map(k=>n(a,q=>q.ref?.nivel===k))
 const resumen=['# Fachadas del norte','',
  'El [visor](../../../dist/barranquilla/fachadas.html) permite consultar cada huella, sus fuentes, la vista del juego y las tareas pendientes. El CSV se exporta con los filtros actuales. Las medidas son las usadas en el juego.','',
  '| Barrio | Huellas | Con modelo | Sin modelo | Relieve automático sin modelo |',
  '| --- | ---: | ---: | ---: | ---: |']
 const grupos=[...zonas,'Total'].map(b=>[b,b==='Total'?fichas:fichas.filter(q=>q.barrio===b)])
 const fila=(...x)=>resumen.push('| '+x.join(' | ')+' |')
 for(const [b,r] of grupos){
  const m=n(r,q=>q.modelo)
  fila(b,r.length,m,r.length-m,n(r,q=>vanosInventario.has(q.id)))
 }
 const inicial=fichas.filter(q=>q.barrio!=='Palmas Del Rio')
 resumen.push('','El perímetro inicial de Villa Santos, Riomar, Altos de Riomar y Buenavista conserva '+inicial.length+' huellas, '+n(inicial,q=>q.modelo)+' con modelo y '+n(inicial,q=>q.ref?.nivel==='frente')+' con vista frontal documentada. Palmas del Río se contabiliza aparte porque prolonga el recorrido de Buenavista fuera del límite de esos cuatro barrios.')
 resumen.push('',indicios.size+' huellas sin modelo tienen un punto cercano de Catastro que sirve como pista para buscar fotos. Es una correspondencia geométrica por comprobar. No modifica la dirección, la fachada ni el número de modelos.')
 const inicio=t=>resumen.push('','| '+t+' | Frente | Conjunto | Parcial | Interior | Descripción | Ejemplo de zona | Proyecto | Planta |','| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |')
 resumen.push('','## Qué muestran las imágenes','',
  'Las columnas solo incluyen huellas con modelo. Una vista compartida puede documentar muchas casas sin mostrar cada una de ellas. Interior acredita una vista de adentro y deja pendiente la fachada. Descripción indica que se pudo leer la descripción indexada, pero falta inspeccionar la foto directamente. Esas filas se excluyen del recuento de fotos. Ejemplo de zona, proyecto y planta indican que falta una imagen identificable del exterior del sitio.')
 inicio('Barrio')
 for(const [b,r] of grupos)fila(b,...serie(r.filter(q=>q.modelo)))
 const fotos=n(modelos,q=>admite(q,'fotos'))
 const pendientesFrente=n(fichas,q=>admite(q,'sinFrente'))
 const parcial=n(modelos,q=>red.norte.get(q.modelo)?.alcance||!red.norte.get(q.modelo)?.fuente)
 resumen.push('',fotos+' huellas tienen alguna referencia visual del sitio o del conjunto, con '+enlaces.size+' enlaces distintos a fotos o galerías. Faltan imágenes específicas de otras '+(modelos.length-fotos)+' huellas con modelo.','',
  '[Revisar '+pendientesFrente+' huellas en el visor](../../../dist/barranquilla/fachadas.html?filtro=sinFrente). Todavía falta el modelo o una foto frontal. Una foto frontal tampoco verifica por sí sola los costados y la parte posterior.','',
  parcial+' huellas tienen alcance parcial o compartido según el juego. Esta clasificación describe el modelo y es independiente del ángulo que cubre la fotografía.','',
  '## Revisión por destino','',
  'El código de la primera columna permite localizar las construcciones en el buscador del visor. Las cifras cuentan huellas, no fotografías.')
 inicio('Código')
 for(const id of [...new Set(modelos.map(q=>q.modelo))].sort())fila(id,...serie(modelos.filter(q=>q.modelo===id)))
 const pendientes=fichas.filter(q=>admite(q,'revision'))
 if(pendientes.length){
  resumen.push('','## Pistas sin modelo','',
   'Las siguientes piezas admiten una revisión más precisa. Los nombres provisionales y las direcciones sugeridas quedan fuera del recuento de fachadas. El enlace de cada pieza abre su ubicación en el visor.','',
   '| Pieza | Barrio | Identificación | Referencia | Pendiente |',
   '| --- | --- | --- | --- | --- |')
  for(const q of pendientes){
   const r=q.ref
   const url=r.ficha||r.fotos[0]?.[1]
   fila('['+q.id+'](../../../dist/barranquilla/fachadas.html?filtro=revision#'+q.id+')',
    q.barrio,r.nombre||q.nombre||'Sin nombre',url?'[Consultar]('+url+')':'Por localizar',r.nota)
  }
 }
 return resumen.join('\n')+'\n'
}
