// Ejecutar desde la raíz de la distribución con Node 22.
import assert from 'node:assert/strict'
import {modelos,evidencia,etiquetaFoto,admite,accesoInventario,csvInventario} from '../../../dist/barranquilla/evidenciaNorte.js'
import {prepararMarisol,alzadoMarisol} from '../../../dist/barranquilla/villaMarisol.js'

for(const detalle of [false,true]){
 const avisos=[],paneles=[]
 for(const osm of [1244655652,1244655651,751892513,751892512]){
  const b={osm,h:6.24,pisos:2}
  prepararMarisol(b,false)
  const vacio=()=>{}
  alzadoMarisol(b,detalle,vacio,vacio,(x,y,z,w,h)=>{
   if(w===4.22&&h===.56)paneles.push({y,w,h})
  },vacio,b.y,avisos)
 }
 assert.equal(paneles.length,1)
 assert.equal(avisos.length,1)
 const [a]=avisos,[p]=paneles
 assert.ok(a.w<p.w&&a.y>p.y&&a.y+a.h<p.y+p.h)
 assert.ok(Math.abs(a.y-p.y-(p.h-a.h)/2)<1e-5)
}
for(const [modelo,r] of Object.entries(modelos)){
 assert.ok(r.nota&&etiquetaFoto(r))
 assert.equal(evidencia({modelo,id:'osm_-1004_0'}),r)
 assert.equal(r.fotos.length===0,r.nivel==='planta')
 for(const [t,url] of r.fotos)assert.ok(t&&url.startsWith('https://')&&!/[\\\r\n]/.test(url))
}
for(const [id,filtro,real] of [['riomar-lunique','proyecto',false],['villa-santoral','sector',false],['villa-hilera-49c','indirecta',false],['buena-alameda-anexo','frente',true],['villa-marisol','conjunto',true],['villa-soho-102','frente',true]]){
 const q={ref:modelos[id]}
 assert.ok(admite(q,filtro))
 assert.equal(admite(q,'fotos'),real)
 assert.equal(admite(q,'sinFoto'),!real)
}
assert.ok(admite({},'sinFoto'))
const entrada=evidencia({id:'osm_-1004_706183746',modelo:'buena-alameda-entrada'})
assert.ok(entrada.fotos.some(([,url])=>url.includes('caracoltv.brightspotcdn.com')))
assert.equal(entrada.nivel,'frente')
assert.ok(entrada.fotos.some(([,url])=>url.includes('www.elheraldo.co')))
const hilera=modelos['buena-alameda-casas']
assert.equal(hilera.nivel,'conjunto')
assert.ok(hilera.nota.includes('compartida'))
assert.ok(hilera.fotos.some(([,url])=>url.endsWith('gr25932520250512095915.jpg')))
assert.ok(hilera.fotos.some(([,url])=>url.includes('3717552.php')))
for(const ficha of [entrada,modelos['buena-alameda-casas']])
 assert.ok(!ficha.fotos.some(([,url])=>url.endsWith('/9285013')))
// La fotografía desde Brizo permite separar el pavimento de la terraza
// del salón al otro lado de la piscina. No muestra el frente completo.
for(const [id,modelo] of [['osm_-11008_682830839','buena-bonavista-salon'],['cat_-11008_288809','buena-brizo-patio']]){
 const ref=evidencia({id,modelo})
 assert.equal(ref.nivel,'detalle')
 assert.ok(admite({ref},'fotos')&&!admite({ref},'frente'))
 assert.ok(ref.fotos.some(([,url])=>url.endsWith('30647-0-79652862jpeg.jpeg')))
}
for(const [id,modelo] of [['osm_-6004_696644101','riomar-lalique'],['osm_-6004_697240956','riomar-diplomat'],['osm_-17007_676311798','villa-castelo'],['osm_-15005_751884090','villa-cassandra']]){
 const ref=evidencia({id,modelo})
 assert.equal(ref.nivel,'detalle')
 assert.ok(ref.fotos.length>=2)
}
assert.equal(evidencia({id:'osm_-14004_751630079',modelo:'villa-marsellesa'}).nivel,'frente')
assert.equal(evidencia({id:'osm_-14004_751570671',modelo:'villa-plaza-99'}).nivel,'planta')
assert.equal(evidencia({id:'osm_-14004_674278662',modelo:'villa-atenas-48'}).nivel,'planta')
assert.equal(evidencia({id:'osm_-14005_751540776',modelo:'villa-skorpio'}).nivel,'frente')
const anexo=evidencia({id:'osm_-1004_483867075',modelo:'villa-cosecha'})
assert.equal(anexo.fotos.length,0)
const cancha=evidencia({id:'cat_-11007_32378',modelo:'buena-santillana-piscina'})
assert.equal(cancha.nivel,'conjunto')
assert.ok(cancha.fotos.some(([,url])=>url.endsWith('19_Piscina_3652_00862081ac.jpg')))
assert.equal(evidencia({id:'osm_-12007_682947248',modelo:'buena-santillana-entrada'}).fotos[0][0],'Juegos y pabellón')
const base={id:'osm_-8006_675452138',modelo:''}
base.ref=evidencia(base)
assert.ok(admite(base,'revision')&&admite(base,'fotos')&&!admite(base,'frente'))
assert.equal(accesoInventario(base),base.id)
const casa={id:'osm_-15004_674278658',modelo:'ipanema',patio:true,destino:{plantasFijas:[674278658]}}
casa.ref=evidencia(casa)
assert.equal(accesoInventario(casa),casa.id)
assert.equal(accesoInventario({...casa,destino:{}}),'patio_'+casa.id)
assert.ok(admite(casa,'patio')&&!admite(casa,'revision')&&admite(casa,'fotos'))
const csv=csvInventario([base,casa,{...casa,nombre:'=2+2',direccion:'Calle "A"',lon:"-74.800000"}],'./')
assert.ok(csv.includes('Casa de la carrera 58')&&csv.includes('lugar=osm_-15004_674278658'))
assert.ok(csv.includes("'=2+2")&&csv.includes('Calle ""A""')&&csv.includes('"-74.8"'))
assert.equal(csv.split('\r\n').length,5)
console.log('Fichas de modelos',Object.keys(modelos).length,'· Pasajes, filtros, enlaces y exportación comprobados')

const garita=evidencia({id:'osm_-17007_675053156',modelo:'villa-santoral'})
assert.equal(garita.nivel,'detalle')
assert.ok(admite({ref:garita},'fotos'))
assert.equal(evidencia({id:'osm_-17007_675053652',modelo:'villa-santoral'}).nivel,'detalle')
assert.equal(evidencia({id:'osm_-17007_675053158',modelo:'villa-santoral'}).nivel,'sector')
for(const id of [676312369,676312370,676312371,676312372,676312373,676312374,676312375]){
 const ref=evidencia({id:'osm_-17007_'+id,modelo:'villa-santoral'})
 assert.equal(ref.nivel,'detalle')
 assert.ok(ref.fotos.length===3&&ref.fotos[0][0].includes('mayo'))
}
assert.equal(modelos['riomar-estacion-bosques'].fotos.length,2)
assert.ok(evidencia({id:'osm_-7006_675205030',modelo:'riomar-edificio-85'}).nota.includes('confirmar'))

assert.ok(modelos['riomar-lalique'].ficha.endsWith('carrera-56-82-104'))
assert.ok(modelos['riomar-lalique'].nota.includes('estimados'))
const cassino=evidencia({id:'osm_-14005_751625231',modelo:'villa-monte-cassino'})
assert.ok(cassino.ficha.includes('17137')&&cassino.nivel==='detalle'&&cassino.fotos.length>0)
for(const modelo of ['riomar-mallorca','riomar-ibiza-87']){
 assert.equal(modelos[modelo].nivel,'detalle')
 assert.ok(modelos[modelo].fotos.some(([,v])=>v.includes('lonjaradar.com/')))
}
assert.ok(modelos['villa-sunset-100'].fotos.some(([,v])=>v.includes('gal4_20210217200221')))
assert.ok(modelos['villa-100-tejadillo'].nota.includes('reflejo'))
for(const modelo of ['villa-pravia-102','villa-gala','riomar-sampdoria','riomar-fondo-59b']){
 const r=modelos[modelo]
 assert.ok(r.nivel==='planta'&&r.fotos.length===0&&r.ficha.startsWith('https://'))
}
for(const [osm,modelo] of [[697240430,'riomar-laurens'],[674612054,'riomar-elite-58'],[674644017,'riomar-tarragona']]){
 const q={id:'osm_'+(osm===697240430?'-6004':'-9007')+'_'+osm,modelo}
 q.ref=evidencia(q)
 assert.ok(modelos[modelo]&&q.ref.ficha.startsWith('https://'))
 assert.ok(!admite(q,'revision')&&admite(q,'planta')&&admite(q,'sinFoto'))
 assert.ok(!admite(q,'fotos'))
}
assert.equal(modelos['riomar-messina'].nivel,'interior')
assert.ok(modelos['riomar-messina'].fotos[0][1].startsWith('https://images.ciencuadras.com/'))
assert.equal(modelos['riomar-tesseract'].nivel,'planta')
assert.equal(modelos['riomar-tesseract'].fotos.length,0)

for(const [modelo,ids] of [['villa-santoral',[675053652,675053653,675053654,675053655,675053656,675053657]],
 ['villa-castelo',[624138783,676311636,676311637,676311638,676311639,676311640,676311641]]]){
 assert.equal(modelos[modelo].nivel,'sector')
 for(const id of ids){
  const ref=evidencia({modelo,id:'osm_'+(modelo==='villa-santoral'?'-17007_':'-16007_')+id})
  assert.equal(ref.nivel,'detalle')
  assert.ok(ref.fotos.some(([,url])=>url.includes('ghl_collection_hotel_barranquilla_cover')))
 }
}

for(const id of ['villa-salon-108','riomar-sol-64b']){
 const q={modelo:id,ref:modelos[id]}
 assert.ok(admite(q,'interior')&&admite(q,'sinFrente')&&admite(q,'fotos'))
 assert.ok(!admite(q,'frente'))
}
assert.ok(admite({},'sinFrente'))
assert.ok(!admite({modelo:'villa-latitud',ref:modelos['villa-latitud']},'sinFrente'))

// Cada filtro de evidencia solo acepta el nivel seleccionado.
const niveles=['frente','conjunto','detalle','interior','indirecta','sector','proyecto','planta']
for(const nivel of niveles)for(const filtro of niveles){
 assert.equal(admite({modelo:'prueba',ref:{nivel}},filtro),nivel===filtro)
 assert.equal(admite({},filtro),false)
}

const frente58=evidencia({id:'osm_-6005_696644091',modelo:'riomar-saint-honore'})
const fondo58=evidencia({id:'osm_-6005_696644092',modelo:'riomar-saint-honore'})
assert.equal(frente58.nivel,'detalle')
assert.ok(frente58.fotos.some(([,url])=>url.endsWith('Duville-T1-Pano1-A.jpg')))
assert.equal(fondo58.nivel,'planta')
assert.equal(fondo58.fotos.length,0)

for(const [osm,modelo,nivel] of [[751918074,'villa-49d-85','frente'],[751899946,'villa-49d-gemela','frente'],[751899947,'villa-49d-fondo','detalle']]){
 const ref=evidencia({id:'osm_-16005_'+osm,modelo})
 assert.equal(ref.nivel,nivel)
 const originales=ref.fotos.filter(([,url])=>url.startsWith('https://img.resemmedia.com/'))
 assert.ok(originales.length>=2)
 const adicionales=ref.fotos.filter(t=>!originales.includes(t))
 assert.deepEqual(adicionales,osm===751899947?[["abertura del cerramiento","https://images.ciencuadras.com/eyJidWNrZXQiOiJjaWVuY3VhZHJhcy1wcm9kLWltYWdlcy1jYyIsImtleSI6ImlubXVlYmxlcy9pbWFnZXMvMzE5NDE3MS9iY2JlX18xNzk2MjQyNTMyNzhfcGxhbmEuanBlZyIsImVkaXRzIjp7InJlc2l6ZSI6eyJ3aWR0aCI6NDAwLCJoZWlnaHQiOjIwMCwiZml0IjoiY292ZXIifX19"]]:[])
 assert.equal(ref.fuente,'norte/villaPatio85')
}
