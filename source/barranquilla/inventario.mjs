// Exporta lo que realmente recibe el dibujante de las manzanas. No suma por segunda vez
// los edificios retirados para dejar paso a estadios, hoteles y otros hitos independientes.
import {readFileSync,readdirSync,createWriteStream,mkdirSync} from 'node:fs'
import {join} from 'node:path'
import {once} from 'node:events'
import {instalarTerreno,cota} from '../../dist/barranquilla/terreno.js'
import {archivo as recurso,cargar,lotes} from '../../dist/barranquilla/geografia.js'
import {porOsm,porLugar,porOverture} from '../../dist/barranquilla/sucursales.js'
import {destinosComerciales,enlaceLocal} from '../../dist/barranquilla/destinos.js'
import {edificioCentro} from '../../dist/barranquilla/frentesCentro.js'
import {alturaBarrioAbajo} from '../../dist/barranquilla/barrioAbajo.js'
import {alturaRosario} from '../../dist/barranquilla/rosario.js'
import {formatoTienda} from '../../dist/barranquilla/supermercados.js'
import {codigo} from '../../dist/barranquilla/visita.js'
import {alturaHotel} from '../../dist/barranquilla/hotelesColombia.js'
import {esTorre} from '../../dist/barranquilla/torres.js'
const dir=new URL('../../dist/barranquilla/datos/',import.meta.url)
const salida=process.argv[2]||'inventario'
mkdirSync(salida,{recursive:true})
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(dir).filter(f=>f.endsWith('.bin')).map(f=>
 [f.slice(0,-4),readFileSync(new URL(f,dir)).toString('base64')]))
instalarTerreno(await recurso('terreno'))
const red=await cargar(()=>{})
delete globalThis.BAQ_DATOS
const normal=c=>typeof c==='string'?'"'+(/^[=+@\-\t\r]/.test(c)?"'":'')+c.replaceAll('"','""')+'"':c
const linea=(...datos)=>datos.map(normal).join(',')+'\n'
const archivo=(n,...cabecera)=>{
 const f=createWriteStream(join(salida,n+'.csv'))
 f.write('\uFEFF'+linea(...cabecera))
 return f
}
const edificios=archivo('edificios','origen','id','barrio orientativo','x m','z m','vértices','pisos de referencia','altura del modelo m','base de la altura','nombre','procedencia del nombre','fachada','grupo de cubierta','grupo de muro','grupo de revestimiento','lugar','cambios de contorno desde el piso','cuerpos por tramo superior','consulta aérea','visita de calle','vía igual a la de la dirección','dirección de referencia 105','punto de dirección 105','accesos compatibles','fila del censo 2025','control de contorno 310','patios recortados','entrantes recortados','cota central del terreno m','cota mínima en vértices m','cota máxima en vértices m','desplazamiento vertical en el lote m')
const exterior=archivo('sitios','fuente','id','nombre','dirección','barrio orientativo','x m','z m','confianza de la fuente')
const locales=archivo('interiores','centro','local','acceso desde el mapa','referencia alternativa','estado','enlace tras el nombre del juego')
const complejos=archivo('conjuntos','id OSM','nombre','dirección o referencia','vía del recorrido','x m','z m','ubicación del visor','recorrido','vista aérea')
for(const q of red.residencias.values()){
 const url='?idioma=es&lugar='+q.id
 complejos.write(linea(q.residencia,q.n,q.dir||'',q.tramo?.s.nombre||red.cerca(q.x,q.z,0,16)?.s.nombre||'',
  +q.x.toFixed(2),+q.z.toFixed(2),q.tramo?'sobre la red':'revisión manual',url,url+'&vista=aerea'))
}
const conjuntos={barcelona:'Barcelona',tarragona:'Tarragona',garaje:'Tarragona · parqueadero',montreal:'Torres de Montreal',
 brisas:'Brisas del Mar',hileras:'Brisas del Mar · casas',salon:'Brisas del Mar · salón comunal',horizontes:'Horizontes de Miramar'}
let total=0,nombrados=0
// La carga concurrente de las teselas puede terminar en cualquier orden.
for(const [k,m] of [...red.manzanas].sort(([a],[b])=>a-b))for(const b of lotes(m)){
 const {x,z,osm,catastro,pisos,h,huella,ficha:f}=b
 const destino=b.especial==='aduana'?({4:'montoya',5:'tranvia',6:'locomotora'})[b.pieza]||'aduana':b.especial
 const propio=b.especial?porLugar.get(destino):porOsm.get(osm===1058210444?743074363:osm)
 const hotel=alturaHotel(osm)||osm===697040425
 const personalizado=edificioCentro(osm)||alturaBarrioAbajo(osm)||alturaRosario(osm)
 const conjunto=b.miradorCaribe?'Mirador del Caribe':b.firenze?'Firenze · T'+b.firenze:conjuntos[b.perfil]||(catastro===38688?'Las Brisas':'')
 const altura=b.porteria?'Firenze · portería escalonada':b.plazaMiramar?'Miramar Plaza · niveles y fotos':osm===681680382?'Ficha patrimonial · siete niveles':m.cuerpos?.[osm]?.[1]===0?'Catastro · correspondencia local 305 y 310':m.pisosAltos?.[osm]?'Catastro · torre contrastada 305 y 310':m.pisosMargen?.[osm]?'Catastro · inferencia con margen 305 y 310':b.pisosRevisados?'Catastro · cruce Miramar 305 y 310':b.perfil==='hileras'||b.perfil==='salon'?'plantas y fotos · altura estimada':b.perfil==='garaje'?'contraste de Miramar · altura estimada':personalizado||alturaHotel(osm)||propio&&!esTorre(osm)?'diseño aproximado':catastro?'Catastro · pisos':f?.altura?'OSM · metros':f?.pisos?'OSM · pisos':m.pisos?.[osm]?'Catastro · cruce':m.bajos?.[osm]?'Catastro · inferencia por área':m.unidades?.[osm]?'Catastro · inferencia 305 y 310':m.nucleo?.[osm]?'Catastro · núcleo 305 y 310':m.perfiles?.[osm]?.[1]?'Catastro · secuencia 305 y 310':'estimación por tipo y tamaño'
 const anexo=b.especial==='aduana'&&[2,3].includes(b.pieza)||b.especial==='hampton'&&b.pieza===3||b.especial==='villa-country'&&catastro!==40527||b.especial==='americano'&&catastro!==278795
 const nombre=conjunto||(b.especial==='aduana'&&anexo?(b.pieza===2?'Galería de la Aduana':'Ala sur de la Aduana'):b.especial==='hampton'&&b.pieza===3?'Del Mar Center':propio?.n||f?.nombre||b.censo?.[1]||'')
 const origen=b.porteria?'plano urbanístico Firenze':b.plazaMiramar?'directorio comercial y referencias individuales':b.sucursal?'marca y frente contrastados · ver sucursales/SUCURSALES_CALLE.md':conjunto?'conjunto OSM · cruce por ubicación':b.censo?'censo distrital 2025 · asignación de frente inferida':propio?'referencias individuales':f?.overture?'Overture · dirección y orientación contrastadas':f?.nodo?'punto interior inferido':nombre?'etiqueta del contorno':''
 let bajo=Infinity,alto=-Infinity
 for(let k=0;k<huella.length;k+=2){
  const z=cota(huella[k],huella[k+1])
  bajo=Math.min(bajo,z);alto=Math.max(alto,z)
 }
 const nivel=cota(x,z),baseY=b.y??0
 if(!Number.isFinite(nivel+bajo+alto+baseY))throw Error('Cota inválida en '+codigo(k,b))
 const fila=linea(catastro?'Catastro':'OSM',osm||(b.pieza?catastro+' / '+b.pieza:catastro),red.barrio(x,z),+x.toFixed(1),+z.toFixed(1),huella.length/2,pisos||'',+h.toFixed(2),altura,nombre,origen,b.porteria||b.plazaMiramar?'individual aproximada':b.sucursal?'soporte de marca aproximado':(b.firenze||b.miradorCaribe||conjuntos[b.perfil])?'reconstrucción de conjunto aproximada':b.censo?'rótulo del censo 2025 sobre fachada aproximada':osm===624138795||personalizado||propio||hotel?'individual aproximada':formatoTienda(b)?'formato de cadena aproximado':'generada',b.materiales?.[1]||'',b.materiales?.[2]||'',b.materiales?.[4]||'',anexo?codigo(k,b):propio?.id||porOverture.get(f?.overture)?.id||codigo(k,b),b.porteria?'':b.retranqueos?.map(s=>s.desde).join(' / ')||'',b.porteria?'':b.retranqueos?.map(s=>s.anillos.length).join(' / ')||'','?idioma=es&lugar='+codigo(k,b)+'&vista=aerea',red.accesos.has(osm)||b.plazaMiramar||b.firenze===1||b.firenze===3||osm===624138795?'?idioma=es&lugar='+codigo(k,b):'',red.accesos.get(osm)?.coincide?'sí':'',b.numeracion?.[2]||'',b.numeracion?.[3]||'',b.numeracion?.[5]||'',b.censo?.[0]||'',b.planta310||'',b.huecos?.length||'',b.entrantes||'',+nivel.toFixed(2),+bajo.toFixed(2),+alto.toFixed(2),+baseY.toFixed(2))
 if(!edificios.write(fila))await once(edificios,'drain')
 if(nombre)nombrados++
 total++
}
for(const [n,u,v,osm,calle,num] of red.base.sitios)
 exterior.write(linea('OSM',osm,porOsm.get(osm)?.n||n,porOsm.get(osm)?.dir||[calle,num].filter(Boolean).join(' '),red.barrio(u/10,v/10),u/10,v/10,''))
for(const [n,u,v,id,,dir,confianza] of red.comercios||[])
 exterior.write(linea('Overture',id,n,dir,red.barrio(u/10,v/10),u/10,v/10,confianza))
for(const [num,n,u,v,dir] of red.censo.values())exterior.write(linea('Censo distrital 2025',num,n,dir,red.barrio(u/10,v/10),u/10,v/10,''))
for(const q of destinosComerciales)locales.write(linea(q.id,q.n,q.acceso,q.alias||'',q.estado||'',enlaceLocal(q)))
await Promise.all([edificios,exterior,locales,complejos].map(f=>new Promise(r=>f.end(r))))
console.log({total,nombrados,recintos:red.residencias.size,destinos:destinosComerciales.length})
