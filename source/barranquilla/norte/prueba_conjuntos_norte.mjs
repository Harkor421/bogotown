import {villaPasos} from '../../../dist/barranquilla/villaPasos.js'
import {conjuntos99} from '../../../dist/barranquilla/conjuntos99.js'
import {lotesConEdificios} from '../../../dist/barranquilla/rioBosques.js'
import {calzada100} from '../../../dist/barranquilla/villaArco100.js'
import {crearHorizonte} from '../../../dist/barranquilla/edificiosLejanos.js'
import {puntoSantillana,nivelPatio} from '../../../dist/barranquilla/santillanaSuelo.js'
import {evidencia} from '../../../dist/barranquilla/evidenciaNorte.js'
// Prueba de la capa de conjuntos y parques con las mallas reales y el terreno activado.
// No se abre un navegador. El lienzo solo permite generar atlas y rótulos en memoria.
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {cargar,lotes} from '../../../dist/barranquilla/geografia.js'
import {instalarTerreno,cota} from '../../../dist/barranquilla/terreno.js'

import {ocupa} from '../../../dist/barranquilla/huellas.js'

function lienzo(){
 const c={width:256,height:256},grad={addColorStop(){}}
 const g=new Proxy({canvas:c,createLinearGradient:()=>grad,createRadialGradient:()=>grad,
  createPattern:()=>grad,measureText:t=>({width:String(t).length*10}),
  createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)})},{get:(a,b)=>a[b]??(()=>{})})
 c.getContext=()=>g
 return c
}
globalThis.document={createElement:lienzo}
const dir=new URL('../../../dist/barranquilla/datos/',import.meta.url)
const leer=n=>JSON.parse(gunzipSync(readFileSync(new URL(n+'.bin',dir))))

instalarTerreno(leer('terreno'))
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(dir).filter(f=>f.endsWith('.bin')).map(f=>
 [f.slice(0,-4),readFileSync(new URL(f,dir)).toString('base64')]))
const red=await cargar(()=>{})
delete globalThis.BAQ_DATOS
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {crearFachadas} from '../../../dist/barranquilla/fachadas.js'
import {detalleRiomar} from '../../../dist/barranquilla/casasRiomar.js'
import {inventarioNorte} from '../../../dist/barranquilla/inventarioNorte.js'
{
 const q=red.norte.get('villa-soho-102')
 assert.deepEqual(q.perspectivas.map(v=>v.vista),['calle','escalones','vestibulo','espera','terraza'])
 assert.equal(q.solidos.length,5)
 for(const p of q.solidos){
  const x=(p[0]+p[4])/2,z=(p[1]+p[5])/2
  assert.ok(red.solidosNorte(x,z,.16,0),'Soho 102 · vehículo sin colisión')
 }
}
const destinos={
 'palmas-garden-pabellones':2,
 'buena-central-garden-1':1,'buena-central-garden':1,'buena-central-garden-3':1,'buena-central-garden-4':1,
 'buena-central-park-occidente':1,'buena-central-park':1,'buena-central-park-puente':1,'buena-central-park-oriente':1,'palmas-vallarta':4,
 'buena-river-palms-1':1,'buena-river-palms-2':2,'buena-river-sur':1,'buena-river-transversal':1,'buena-river-oriental':1,
 'palmas-select':2,'palmas-bali':3,'palmas-largo':1,'palmas-interior':1,
 'riomar-nexo-87':1,'riomar-patio-618':1,'riomar-patio-620':1,'riomar-tras-pentium':1,'riomar-costado-313':1,'riomar-fondo-153':1,'riomar-estrecho-57':1,
 'riomar-patio-675179509':1,'riomar-patio-675179505':1,'riomar-patio-675179493':1,'riomar-patio-675179504':1,'riomar-patio-675179501':1,'riomar-patio-675179499':1,'riomar-patio-675179507':1,'riomar-patio-675179491':1,'riomar-patio-675009980':1,'riomar-patio-675009982':1,'riomar-patio-675009985':1,'riomar-patio-675173073':1,'riomar-patio-683749149':1,'riomar-patio-674419854':1,'riomar-patio-674098223':1,'riomar-patio-675028701':1,'riomar-patio-675028703':1,'riomar-patio-675028704':1,'riomar-patio-675043633':1,'riomar-patio-674166755':1,'riomar-patio-675016343':1,'riomar-patio-675016345':1,'riomar-patio-675016346':1,'riomar-patio-674724394':1,'riomar-patio-674724388':1,'riomar-patio-674724391':1,'riomar-patio-675631318':1,'riomar-patio-675009976':1,'riomar-patio-675173077':1,'riomar-patio-674264166':1,'riomar-patio-674675056':1,'riomar-patio-674675058':1,'riomar-patio-674675061':1,'riomar-patio-674393496':1,'riomar-patio-674393498':1,'riomar-patio-675467269':1,
 'riomar-florones':1,'riomar-biffi-oblicuo':1,'riomar-biffi-retorno':1,'riomar-biffi-gradas':1,'riomar-biffi-oeste':1,'riomar-biffi-este':1,'riomar-biffi-rojo':1,'riomar-biffi-anexo':1,
 'riomar-cl90-lote-675016339':1,'riomar-cl90-lote-675467266':1,'riomar-cl90b-53-215':1,'riomar-cl90b-lote-31629':1,'riomar-cl90b-lote-674742668':1,'riomar-cl90b-lote-674742669':1,'riomar-cl90b-lote-674742673':1,'riomar-cl90b-lote-675016341':1,'riomar-cl90b-lote-675027886':1,'riomar-cl90b-lote-675467270':1,'riomar-cl90b-lote-675467271':1,'riomar-cl91-58-34':1,'riomar-cl91-59b-38':1,'riomar-cl91-lote-674166766':1,'riomar-cl91-lote-674283090':1,'riomar-cl91-lote-674283101':1,'riomar-cl91-lote-674475767':1,'riomar-cl91-lote-674720630':1,'riomar-cl91-lote-674728105':1,'riomar-cl91-lote-674742671':1,'riomar-cl91-lote-675012496':1,'riomar-cl91-lote-675028702':1,'riomar-cl92-lote-674225230':1,'riomar-cl92-lote-674225244':1,'riomar-cl92-lote-683751237':1,'riomar-cl92-lote-683751261':1,'riomar-cl92-lote-683751272':1,'riomar-cl94-lote-674225240':1,'riomar-cl94-57-33':1,'riomar-cl94-64-30':1,'riomar-cl94-64b-17':1,'riomar-cl94-lote-1092168507':1,'riomar-cl94-lote-1092168509':1,'riomar-cl94-lote-1092168513':1,'riomar-cl94-lote-674225250':1,'riomar-cl94-lote-674419855':1,'riomar-cl94-lote-674612037':1,'riomar-cl94-lote-674612049':1,'riomar-cl94-lote-674612050':1,'riomar-cl94-lote-674612051':1,'riomar-cl94-lote-675009974':1,'riomar-cl94-lote-675631319':1,'riomar-cl94-lote-683749143':1,'riomar-cl96-58-54':1,'riomar-cl96-lote-675043617':1,'riomar-cl96-lote-675043620':1,'riomar-cl96-lote-675170085':1,'riomar-cl96-lote-675173075':1,'riomar-kr51b-lote-40676':1,'riomar-kr52b-92-84':1,'riomar-kr52b-lote-674225241':1,'riomar-kr52b-lote-683749140':1,'riomar-kr52b-lote-683749141':1,'riomar-kr52c-92-102':1,'riomar-kr52c-92-33':1,'riomar-kr52c-lote-674225253':1,'riomar-kr52c-lote-674225231':1,'riomar-kr52c-lote-674225251':1,'riomar-kr52c-lote-674225252':1,'riomar-kr53-91-30':1,'riomar-kr53-lote-1092168508':1,'riomar-kr53-lote-40486':1,'riomar-kr53-lote-444793254':1,'riomar-kr53-lote-675027884':1,'riomar-kr53-lote-675027885':1,'riomar-kr53-lote-675622462':1,'riomar-kr54-lote-675179482':1,'riomar-kr54-lote-675622466':1,'riomar-kr57-lote-675012501':1,'riomar-kr57-lote-675016347':1,'riomar-kr57-lote-675043629':1,'riomar-kr57-lote-675043630':1,'riomar-kr57-lote-675043631':1,'riomar-kr57-lote-675173069':1,'riomar-kr57-lote-675176175':1,'riomar-kr57-lote-675176176':1,'riomar-cl90-lote-675467267':1,'riomar-cl91-lote-674742672':1,'riomar-kr64-lote-674420457':1,'riomar-kr64-lote-674420458':1,'riomar-kr64b-lote-674264162':1,'riomar-kr64c-lote-33947':1,'riomar-kr58-lote-41352':1,'riomar-52b-92-22':1,'riomar-52-92-74-fondo':1,'riomar-52-92-74':1,'riomar-52-92-92':1,'riomar-52-92-92-fondo':1,'riomar-52b-92-61':1,'riomar-52b-92-73':1,'riomar-52-92-24':1,'riomar-52-92-46':1,'riomar-52-92-60':1,'riomar-52-92-126':1,'riomar-94-52-14':1,
 'riomar-duquesa':1,'riomar-corto-59b':1,'riomar-tras-ocre':1,'riomar-cubierto-64':1,
 'riomar-kr58-90-88':1,'riomar-kr58-91-144':1,'riomar-kr58-lote-675043632':1,'riomar-kr58-lote-674612045':1,'riomar-kr58-lote-674612046':1,'riomar-kr58-lote-674612048':1,'riomar-kr58-lote-674644006':1,'riomar-kr58-lote-674644010':1,'riomar-kr58-lote-674644013':1,'riomar-kr58-lote-674644015':1,'riomar-kr58-lote-675009978':1,'riomar-kr58-lote-675009987':1,'riomar-kr58-lote-675016340':1,'riomar-kr58-lote-675016342':1,'riomar-kr58-lote-675016344':1,'riomar-kr58-lote-675043619':1,'riomar-kr58-lote-675043622':1,'riomar-kr58-lote-675043623':1,'riomar-kr58-lote-675043628':1,'riomar-kr58-lote-675173068':1,'riomar-kr58-lote-675173072':1,'riomar-kr58-lote-675173078':1,'riomar-kr59-90-65':1,'riomar-kr59-90-81':1,'riomar-kr59-91-101':1,'riomar-kr59-91-140':1,'riomar-kr59-lote-674612034':1,'riomar-kr59-91-42':1,'riomar-kr59-91-85':1,'riomar-kr59-94-62':1,'riomar-kr59-lote-40678':1,'riomar-kr59-lote-674608753':1,'riomar-kr59-lote-674608754':1,'riomar-kr59-lote-674608768':1,'riomar-kr59-lote-674608770':1,'riomar-kr59-lote-674608771':1,'riomar-kr59-lote-674610332':1,'riomar-kr59-lote-674612035':1,'riomar-kr59-lote-674612036':1,'riomar-kr59-lote-674612052':1,'riomar-kr59-lote-674612053':1,'riomar-kr59-lote-674724389':1,'riomar-kr59-lote-674724390':1,'riomar-kr59-lote-674724398':1,'riomar-kr59-lote-675009989':1,'riomar-kr59-lote-675009992':1,'riomar-kr59-lote-675043616':1,'riomar-kr59-lote-675173074':1,'riomar-kr59-lote-675173076':1,'riomar-kr59b-90-64':1,'riomar-kr59b-91-106':1,'riomar-kr59b-91-116':1,'riomar-kr59b-91-178':1,'riomar-kr59b-91-85':1,'riomar-kr59b-94-70':1,'riomar-kr59b-lote-674610333':1,'riomar-kr59b-lote-24091':1,'riomar-kr59b-lote-25101':1,'riomar-kr59b-lote-674283104':1,'riomar-kr59b-lote-674308873':1,'riomar-kr59b-lote-674393511':1,'riomar-kr59b-lote-674512110':1,'riomar-kr59b-lote-674512112':1,'riomar-kr59b-lote-674608762':1,'riomar-kr59b-lote-674608763':1,'riomar-kr59b-lote-674610334':1,'riomar-kr59b-lote-674610335':1,'riomar-kr59b-lote-674643104':1,'riomar-kr59b-lote-674720632':1,'riomar-kr59b-lote-674724387':1,'riomar-kr59b-lote-674724395':1,
 'riomar-jardin-59b':1,'riomar-biffi-cubierto':1,
 'riomar-cl91a-lote-674166750':1,'riomar-cl91a-64c-68':1,'riomar-cl91a-64c-84':1,'riomar-cl91a-lote-674475760':1,'riomar-cl91a-lote-674475762':1,'riomar-kr64-lote-674283093':1,'riomar-kr64-lote-674283096':1,'riomar-kr64-lote-674283097':1,'riomar-kr64-lote-674283102':1,'riomar-kr64-lote-674308871':1,'riomar-kr64-lote-674308872':1,'riomar-kr64-lote-674308874':1,'riomar-kr64-lote-674308878':1,'riomar-kr64-lote-674393510':1,'riomar-kr64-lote-674393512':1,'riomar-kr64-lote-674608757':1,'riomar-kr64-lote-674610323':1,'riomar-kr64-lote-674610329':1,'riomar-kr64-lote-674610340':1,'riomar-kr64-lote-674610341':1,'riomar-kr64-lote-674610342':1,'riomar-kr64-lote-674610343':1,'riomar-kr64-lote-674610344':1,'riomar-kr64b-91-107':1,'riomar-kr64b-91-171':1,'riomar-kr64b-91-187':1,'riomar-kr64b-91-201':1,'riomar-kr64b-91-63':1,'riomar-kr64b-94-20':1,'riomar-kr64b-lote-38039':1,'riomar-kr64b-lote-674098225':1,'riomar-kr64b-lote-674264153':1,'riomar-kr64b-lote-674264154':1,'riomar-kr64b-lote-674264155':1,'riomar-kr64b-lote-674264159':1,'riomar-kr64b-lote-674283094':1,'riomar-kr64b-lote-674308882':1,'riomar-kr64b-lote-674308883':1,'riomar-kr64b-lote-674393500':1,'riomar-kr64b-lote-674393502':1,'riomar-kr64b-lote-674393506':1,'riomar-kr64b-lote-674512113':1,'riomar-kr64b-lote-674512114':1,'riomar-kr64b-lote-674512115':1,'riomar-kr64b-lote-674675050':1,'riomar-kr64b-lote-674675053':1,'riomar-kr64b-lote-674675055':1,'riomar-kr64b-lote-674675062':1,'riomar-kr64b-lote-674675065':1,'riomar-kr64c-lote-674098222':1,'riomar-kr64c-lote-674098231':1,'riomar-kr64c-lote-674264160':1,'riomar-kr64c-lote-674264161':1,'riomar-kr64c-lote-674264164':1,'riomar-kr64c-lote-674264165':1,'riomar-kr64c-lote-674393504':1,'riomar-kr64c-lote-674393508':1,'riomar-kr64c-lote-674419852':1,'riomar-kr64c-lote-674675067':1,'riomar-kr64e-lote-674475765':1,'riomar-kr65-91-53':1,'riomar-kr65-lote-674475764':1,
 'riomar-quiebre-40930':1,'riomar-quiebre-40931':1,'riomar-quiebre-41028':1,
 'riomar-cl82-59-31':1,'riomar-cl84-57-16':1,'riomar-cl84-lote-697240960':1,'riomar-cl85-53-295':1,'riomar-cl85-57-40':1,'riomar-cl85-58-27':1,'riomar-cl85-lote-286921':1,'riomar-cl85-lote-696669996':1,'riomar-cl86-58-29':1,'riomar-cl86-58-49':1,'riomar-cl86-lote-675452126':1,'riomar-cl86-lote-696671578':1,'riomar-cl87-53-36':1,'riomar-cl87-53-37':1,'riomar-cl87-53-56':1,'riomar-cl87-53-62':1,'riomar-cl87-lote-682514527':1,'riomar-cl87-lote-682514531':1,'riomar-cl87-lote-682514532':1,'riomar-cl87-lote-682514533':1,'riomar-cl87-lote-682514535':1,'riomar-cl87-lote-696671580':1,'riomar-cl89-lote-682514539':1,'riomar-cl90-53-50':1,'riomar-kr53-lote-682514537':1,'riomar-kr56-82-64':1,'riomar-kr56-lote-24810':1,'riomar-kr57-82-153':1,'riomar-kr57-84-28':1,'riomar-kr57-84-44':1,'riomar-kr57-84-90':1,'riomar-kr57-86-15':1,'riomar-kr57-86-84':1,'riomar-kr57-lote-23976':1,'riomar-kr57-lote-295303':1,'riomar-kr57-lote-675452137':1,'riomar-kr57-lote-675453304':1,'riomar-kr57-lote-675453305':1,'riomar-kr57-lote-696644093':1,'riomar-kr57-lote-696644096':1,'riomar-kr57-lote-696669995':1,'riomar-kr57-lote-696671063':1,'riomar-kr57-lote-697240431':1,'riomar-kr57-lote-742357236':1,'riomar-kr58-84-100':1,'riomar-kr58-84-215':1,'riomar-kr58-86-12':1,'riomar-kr58-86-156':1,'riomar-kr58-86-53':1,'riomar-kr58-lote-24097':1,'riomar-kr58-lote-24471':1,'riomar-kr58-lote-675452128':1,'riomar-kr59-82-16':1,'riomar-kr59-85-185':1,'riomar-kr59-86-29':1,'riomar-kr59-86-43':1,'riomar-kr59-lote-674911853':1,'riomar-kr59-lote-674912675':1,'riomar-kr59-lote-675005952':1,'riomar-kr59-lote-675205032':1,'riomar-kr59b-85-172':1,'riomar-kr59b-lote-674747720':1,'riomar-kr64-85-115':1,'riomar-kr64-85-127':1,'riomar-kr64-lote-674747714':1,'riomar-kr64-lote-674749019':1,'riomar-kr64-lote-674998458':1,'riomar-king-george':1,'riomar-94-fondo-med':1,
 'riomar-52b-92-100':1,'riomar-92-patio-corto':1,'riomar-92-fondo-52c':1,'riomar-92-fondo-52b':1,'riomar-92-patio-medio':1,'riomar-52b-92-52':1,'riomar-52b-entre-muros':1,'riomar-52b-92-68':1,'riomar-52b-esquina-94':1,
 'riomar-lafayette':1,'riomar-94-entre-52c-53':1,'riomar-sevilla-ii':1,'riomar-biffi-quiosco-1':1,'riomar-biffi-quiosco-2':1,'riomar-biffi-quiosco-3':1,'riomar-biffi-quiosco-4':1,
 'riomar-spartivento':1,'riomar-94-escalonada':1,'riomar-52-92-34':1,'riomar-puerto-vallarta':1,
 'riomar-cl86-lote-675026347':1,'riomar-cl89-53-100':1,'riomar-cl89-53-118':1,'riomar-cl89-53-67':1,'riomar-cl89-lote-675027255':1,'riomar-cl89-lote-675027256':1,'riomar-cl90-58-28':1,'riomar-cl90-58-46':1,'riomar-cl90-lote-674744516':1,'riomar-cl90-lote-675027248':1,'riomar-cl90-lote-675027249':1,'riomar-cl90-lote-675181312':1,'riomar-kr56-87-48':1,'riomar-kr56-87-66':1,'riomar-kr56-87-84':1,'riomar-kr56-89-13':1,'riomar-kr56-lote-675027258':1,'riomar-kr57-86-110':1,'riomar-kr57-86-121':1,'riomar-kr57-86-143':1,'riomar-kr57-86-147':1,'riomar-kr57-86-167':1,'riomar-kr57-86-179':1,'riomar-kr57-lote-674744523':1,'riomar-kr57-90-60':1,'riomar-kr57-90-84':1,'riomar-kr57-lote-674744530':1,'riomar-kr57-lote-675026340':1,'riomar-kr57-lote-675026341':1,'riomar-kr57-lote-675026345':1,'riomar-kr57-lote-675026351':1,'riomar-kr57-lote-675026361':1,'riomar-kr57-lote-675026366':1,'riomar-kr57-lote-675027245':1,'riomar-kr58-86-100':1,'riomar-kr58-86-125':1,'riomar-kr58-86-139':1,'riomar-kr58-86-166':1,'riomar-kr58-86-179':1,'riomar-kr58-86-80':1,'riomar-kr58-90-35':1,'riomar-kr58-lote-674744519':1,'riomar-kr58-lote-674744521':1,'riomar-kr58-lote-674745617':1,'riomar-kr58-lote-674745619':1,'riomar-kr58-lote-674745624':1,'riomar-kr58-lote-675026339':1,'riomar-kr59-86-153':1,'riomar-kr59-86-173':1,'riomar-kr59-lote-674745616':1,
 'riomar-denver':1,'riomar-52b-teja':1,'riomar-52b-calado':1,'riomar-52b-estrecha':1,
 'riomar-argento-2016':1,'riomar-testero-mostaza-64':1,'riomar-costado-64-obra':1,
 'riomar-cl94-lote-674645877':1,'riomar-kr55-91-28':1,'riomar-kr56-91-100':1,'riomar-kr56-91-28':1,'riomar-kr56-91-38':1,'riomar-kr56-91-54':1,'riomar-kr56-91-57':1,'riomar-kr56-91-74':1,'riomar-kr56-91-86':1,'riomar-kr56-lote-674742660':1,'riomar-kr56-lote-675179490':1,'riomar-kr56-lote-675179494':1,'riomar-kr56-lote-675179496':1,'riomar-kr56-lote-675179502':1,'riomar-kr57-91-115':1,'riomar-kr57-91-62':1,'riomar-kr57-91-83':1,'riomar-kr57-91-99':1,'riomar-kr57-lote-42147':1,'riomar-kr57-lote-674645854':1,'riomar-kr57-lote-674645879':1,'riomar-kr57-lote-674645880':1,'riomar-kr57-lote-674645882':1,'riomar-kr57-lote-674742670':1,'riomar-kr58-91-59':1,'riomar-kr58-lote-674645869':1,'riomar-kr58-lote-674645873':1,'riomar-kr58-lote-674645875':1,'riomar-kr58-lote-674728104':1,'riomar-53-baja':1,'riomar-53-entrante':1,'riomar-53-escalon':1,'riomar-53-92-75':1,'riomar-53-92-43':1,'riomar-53-92-25':1,'riomar-53-91-78':1,'riomar-53-91-60':1,'riomar-92-larga':1,'riomar-54-fondo':1,'riomar-54-costado':1,'riomar-54-estrecha':1,'riomar-53-junto-arco':1,
 'riomar-project-house':1,
 'riomar-duplex-53':1,
 'riomar-55-tramo-91-44':1,'riomar-56-tramo-91-123':1,'riomar-56-tramo-91-107':1,'riomar-56-tramo-91-91':1,'riomar-55-tramo-91-60':1,'riomar-55-tramo-91-72':1,'riomar-55-tramo-91-86':1,'riomar-55-tramo-91-102':1,'riomar-56-tramo-91-120':1,'riomar-94-tramo-56-53':1,'riomar-55-tramo-91-124':1,'riomar-53-tramo-bajo':1,'riomar-58-133':1,'riomar-57-paneles':1,'riomar-57-trinitaria':1,'riomar-58-227':1,'riomar-86-57-32':1,'riomar-57-232':1,'riomar-57-200':1,'riomar-57-ala-178':1,'riomar-57-bajo-178':1,'riomar-57-fondo-138':1,'riomar-58-181':1,'riomar-58-169':1,
 'riomar-clinica-53':1,
 'riomar-54-planta-91-67':1,'riomar-54-planta-91-79':1,'riomar-54-planta-91-95':1,'riomar-54-planta-91-113':1,'riomar-54-planta-91-124':1,'riomar-54-planta-91-108':1,'riomar-54-planta-91-94':1,'riomar-54-planta-91-76':1,'riomar-54-planta-91-46':1,'riomar-54-planta-91-28':1,'riomar-54-planta-54-11':1,'riomar-58-200':1,'riomar-58-234':1,'riomar-58-180':1,'riomar-58-entre':1,'riomar-58-126':1,'riomar-58-197':1,'riomar-58-anexo':1,'riomar-59-167':1,'riomar-59-151':1,'riomar-59-205':1,'riomar-86-esquina-59':1,
 'riomar-balcon-64b':1,'riomar-gris-64b':1,'riomar-teja-64b':1,'riomar-chicamocha':1,'riomar-94-56-58':1,'riomar-94-56-42':1,
 'riomar-59-139':1,'riomar-59-125':1,'riomar-59-103':1,'riomar-59-154':1,'riomar-59-116':1,'riomar-59-104':1,'riomar-59b-129':1,'riomar-fondo-129':1,'riomar-59b-88':1,
 'riomar-54-91-150':1,'riomar-54-franja':1,
 'riomar-59-ala-doble':1,'riomar-59-ala-corta':1,'riomar-58-techo-pardo':1,
 'riomar-estacion-bosques':1,
 'riomar-patio-114':1,'riomar-gris-58-72':1,'riomar-patio-84-este':1,'riomar-patio-84-centro':1,'riomar-patio-84-oeste':1,'riomar-paso-59-85':1,'riomar-quiebres-85':1,
 'riomar-esquina-clara-86':1,'riomar-umbrales-59':1,'riomar-galerias-86':1,'riomar-antejardin-206':1,'riomar-banda-86':1,'riomar-retiro-191':1,'riomar-patio-59b-86':1,'riomar-balcones-185':1,'riomar-ala-155':1,'riomar-recodo-173':1,'riomar-tejado-200':1,'riomar-ala-59-86':1,'riomar-franja-157':1,'riomar-franja-169':1,'riomar-cuerpo-173-sur':1,'riomar-cuerpo-173-medio':1,'riomar-cuerpo-173-norte':1,'riomar-59-29-85':1,'riomar-59b-casa-retiro':1,'riomar-59b-patio-corto':1,'riomar-59b-recorte':1,'riomar-59b-ala-patio':1,'riomar-59b-85-32':1,'riomar-59b-85-pareja':1,'riomar-59b-85-fondo':1,'riomar-59b-nueve':1,'riomar-59b-patio-sur':1,
 'villa-100-esquina-49d':1,'villa-100-49d-12':1,'villa-100-corta':1,'villa-49e-esquina-103':1,'villa-105-cerca-50':1,'villa-51b-contigua':1,'villa-49c-velero':1,'villa-49c-quiebres':1,'villa-49c-98-honda':1,'villa-49c-98-43':1,'villa-49c-posterior':1,'villa-47-98-84':1,'villa-47-fondo-84':1,'villa-47-98-60':1,'villa-47-entre-patios':1,'villa-103-fondo-49e':1,'villa-104-cuatro-2':1,'villa-104-cuatro-3':1,'villa-104-cuatro-4':1,'villa-104-cuatro-1':1,'riomar-helechos-40':1,'riomar-esquina-86-60':1,
 'riomar-retiro-53':1,'riomar-aleros-73':1,'riomar-retiro-fondo':1,'riomar-panos-103':1,'riomar-retiro-costado':1,'riomar-galeria-117':1,'riomar-retiro-patio':1,'riomar-cumbrera-121':1,
 'villa-esquina-baja-102':1,'villa-retiro-155':1,'villa-dos-salientes':1,'villa-pabellon-49c':1,'villa-costado-84':1,'villa-casa-profunda-49c':1,'villa-casa-l-154':1,'villa-solar-64':1,'villa-ancha-cassandra':1,'villa-casa-curva-100':1,
 'villa-alero-50':1,'villa-esquina-50-105':1,'villa-larga-105':1,'villa-angosta-105':1,'villa-baja-106':1,'villa-fondo-106':1,'villa-ancha-105':1,'villa-ingenieria-105':1,'villa-esquina-49e-105':1,'villa-retiro-105':1,'villa-retiro-106':1,'villa-50-96a-75':1,'villa-50-96a-105':1,'villa-50-96a-91':1,'villa-50-patio-59':1,'villa-50-patio-doble':1,'villa-50-96a-casa-central':1,'villa-50-patio-bajo':1,'villa-50-96a-casa-final':1,'riomar-marsella-91a':1,'riomar-chiqui-64b':1,'riomar-semisotano-64c':1,'riomar-entrante-94':1,'riomar-patios-59b':1,
 'riomar-tres-soles':1,'villa-96a-ventana':1,'villa-48-crisol-este':1,'villa-48-crisol-oeste':1,'villa-48-corredor':1,'villa-49c-96a-47':1,'villa-49c-96a-83':1,'villa-49c-96a-65':1,'villa-48-pieza-interior':1,'villa-49c-96a-baja':1,'villa-49c-96a-29':1,'villa-99-49d-12':1,'villa-99-49d-media':1,'villa-99-49c-10':1,'villa-49d-98a-101':2,'villa-49d-98a-95':2,'villa-49d-98-81':1,'villa-49d-98a-pareja':1,'villa-49d-98a-retiro':1,'villa-49d-98a-ancha':1,'villa-49d-gala-costado':1,'villa-49c-junto-fundanat':1,'villa-99-49c-baja':1,'villa-99-49d-60':1,'villa-99-49d-90':1,'villa-99-49d-108':1,
 'villa-51-reborde':1,'villa-51-entrante':1,'riomar-rivera-91a':1,'riomar-amarillo-64c':1,'riomar-cubierta-91a':1,'villa-102-par':1,'villa-quintas-sur':1,'villa-quintas-centro':1,'villa-quintas-norte':1,'villa-104-entrantes':1,'villa-103-peniel':1,'villa-103-50-15':1,'villa-104-entre':1,'villa-104-fondo':1,'villa-104-51b':1,'villa-50-patio-103':1,'villa-51b-retiro':1,
 'villa-peniel':1,
 'villa-50-98-giro':1,'villa-50-98-clara':1,'villa-50-98-estrecha':1,'villa-50-98-larga':1,'villa-50-98a-esquina':1,'villa-angela-este':1,'villa-angela-oeste':1,'villa-50-99-baja':1,'villa-50-99-ala':1,'villa-50-99-ochava':1,'villa-50-99-patio':1,'villa-98b-anexo':1,'villa-50-98-anexo':1,'villa-51-98-primera':1,'villa-51-98-pasaje':1,'riomar-cuadrilatero-59b':1,'riomar-escalonado-59b':1,'riomar-las-rocas-64':1,'riomar-vina-del-mar-58':1,'riomar-vecino-luz':1,'villa-50-101-alta':2,'villa-50-101-media':2,'villa-50-101-baja':2,'villa-50-101-recorte':1,'villa-50-101-43':1,'villa-50-101-ochava':1,'villa-101-abanico':1,'villa-100-junto-piacenza':1,'villa-101-49c-154':1,
 'villa-silver-tower':1,'villa-103-nueve':1,'villa-esquina-104':1,'villa-104-tres':2,'villa-50-estrechas':2,'villa-105-estrechas':3,'villa-105-pareja':2,
 'villa-v98-anexo':1,'villa-v98-curva-oeste':1,'villa-v98-curva-doble':1,'villa-v98-curva-retiro':1,'villa-v98-curva-patio':1,'villa-v98-curva-este':1,'villa-v98-locales':1,'villa-v98-98a-49d':1,'villa-v98-98a-ala':1,'villa-v98-98-50':1,'villa-v98-98a-entrante':1,'villa-v98-98-medianera':1,'villa-v98-98-saliente':1,'villa-v98-98-77':1,'villa-v98-mussa':1,'villa-v98-98-115':1,'villa-v98-98a-49e':1,'villa-v98-98a-doble':1,'villa-v98-98-opuesta':1,'villa-v98-50-117':1,'villa-banda-110':1,'villa-corta-49e':1,'villa-inicio-109':2,'villa-junto-lemans':1,'villa-tres-109':3,'villa-despues-lemans':1,'villa-antes-duplex':1,'villa-tres-108':3,'villa-recodo-107':3,
 'villa-patio-109':1,'riomar-rochelle':1,'riomar-rosa-59b':1,'riomar-bandas-59b':1,'riomar-frente-59b-69':1,
 'riomar-curva-59':1,'riomar-escuadra-91':1,'riomar-fondo-58':1,'riomar-anexo-58':1,'villa-rossini':1,'villa-bahia-conchy':1,'villa-49e-profunda':1,'villa-101c-38':1,'villa-101c-49e-patio':1,'villa-101c-85':1,'villa-101c-45':1,'villa-101c-esquina-49e':1,'villa-49e-medianera':1,'villa-50-101c-24':1,'villa-101c-50-7':1,'villa-50-101-75':1,'villa-50-101-59':1,'villa-49e-central':1,'villa-101-49e-21':1,'villa-49e-101-8':1,'villa-50-l-101':1,'villa-terraza-108':1,'villa-teja-109':2,'villa-retorno-109':1,
 'villa-50-franja-59':1,'riomar-ventanales-91':1,'riomar-esquina-59-91':1,
 'villa-101-balcon':1,'villa-esquina-50-101':1,'villa-retiro-50-101':1,'villa-101b-dos':1,'villa-101-50-49':1,'villa-blanca-96a-84':1,'villa-curva-96a-96':1,'villa-curva-48-fondo':1,'villa-curva-98-46':2,'villa-curva-98-patio':1,'villa-curva-98-90':1,'villa-curva-98-chaflan':2,'villa-curva-98-par':2,'villa-curva-98-49c':1,
 'riomar-arbebla':3,'villa-palacio-versalles':1,'villa-retiro-99-47':1,'villa-dos-casas-99':2,'villa-cuerpos-47-99':3,'villa-doble-47-99':3,
 'villa-retorno-blanco':1,'villa-retorno-83':1,'villa-retorno-centro':1,'villa-retorno-29':1,'villa-retorno-98':1,'villa-retorno-98-sur':1,'villa-retorno-49c':1,'villa-retorno-110':1,'villa-retorno-49c-98':1,'villa-retorno-98-80':1,'villa-96a-lateral':1,'villa-96a-antes-retorno':1,'villa-96a-doble-placa':1,'villa-96a-51':1,'villa-96a-entre-35-51':1,'villa-96a-35':1,'villa-96a-25':1,'villa-96a-15':1,
 'riomar-berlin-64':1,'riomar-cittanova':1,'riomar-patio-64':1,'villa-reja-48-77':1,'villa-retranqueo-48-93':2,'villa-fondo-48-109':2,'villa-retiro-48-28':2,'villa-escalon-48-44':1,'villa-dos-alas-48-60':1,'villa-frentes-48-78':2,'villa-oficina-48-94':1,'villa-quiebre-48-110':1,
 'villa-48-panos':1,'villa-100-cubierta':1,'villa-sector-crisol':6,
 'riomar-malibu-plaza':1,'riomar-malibu-ala':1,'villa-fila-98-47':3,'villa-frentes-47-98':3,'villa-retiro-98-47':1,'villa-dintel-96a':1,'villa-entrante-47':1,'villa-patio-47-96a':5,
 'villa-49c-100-castillete':1,'villa-101-panos':1,'villa-101-remate':1,
 'villa-46-bloque-largo':1,'villa-46-retiro':1,'villa-47-tres-plantas':1,'villa-47-pareja':1,'villa-46-pareja':1,'villa-47-medianera':1,'villa-46-medianera':1,'villa-foscari':1,'villa-98-sur-1':1,'villa-98-sur-2':1,'villa-98-sur-3':1,'villa-jardin-47-98':1,'villa-costado-98-47':1,'villa-fila-48-oeste':4,'villa-fila-48-este':4,
 'riomar-patio-90':1,'riomar-geraldine-1':1,'riomar-geraldine-2':1,'villa-48-gemelas':1,
 'villa-49c-101-64':1,'villa-49d-101-87':1,'villa-102-49c-25':1,'villa-49c-cruce-101':1,'villa-49c-lote-24535':1,'villa-49c-frente-14':1,'villa-49c-angosto':1,'villa-49c-curva':1,'villa-49c-frente-86':1,'villa-49c-rasante':1,'villa-49c-altafulla':1,'villa-102-intermedia':1,'villa-49d-102-15':1,'villa-102-esquina-49d':1,'villa-49d-entrantes':1,'villa-49d-escalon':1,'villa-49d-contigua':1,'villa-49d-retranqueo':1,'villa-49d-patio-u':1,'villa-49c-101-giro':1,'villa-49c-101-larga':1,'villa-101-giro-49d':1,'villa-101-pareada':1,'villa-101-patio':1,'villa-101-retiro':1,'villa-49d-teresita':1,'villa-49d-teresita-fondo':1,'villa-49d-teresita-lado':1,
 'riomar-arcos-56':1,'riomar-lateral-56':1,'riomar-tejas-56':1,
 'villa-102-buhardillas':1,'villa-102-palmas':1,'villa-nenane-49c':1,'villa-49c-104':1,'villa-49c-36':1,'villa-49c-60':1,
 'villa-gaviotas-49c':1,'villa-49c-148':1,'villa-49c-99-interior':1,'villa-interior-96a':1,
 'riomar-terraza-90':1,'riomar-baru':1,
 'villa-49e-32':1,'villa-49e-42':1,'villa-amplio-102':1,'villa-50-101c-35':1,'villa-101c-49e':1,'villa-49e-101c-20':1,'villa-102-logia':1,'villa-102-baja':1,'villa-102-junto-soho':1,'villa-103-tres':1,'villa-103-logia':1,
 'villa-linda-vista-2':1,'villa-escalonado-49c':1,'villa-comercio-96a-65':1,'villa-saliente-98':1,'villa-tajamares-99':1,
 'riomar-edificio-58':1,'riomar-ejecutivos-91':1,'riomar-lago-91':1,'riomar-esquina-90b-57':1,
 'villa-96a-teja-clara':1,
 'villa-carmen':1,
 'riomar-casa-portico-55':1,'riomar-ventana-esquina-55':1,'riomar-ala-patio-55':1,'riomar-patio-bajo-55':1,'riomar-voladizo-55':1,'riomar-dos-panos-55':1,'riomar-ala-estrecha-55':1,'riomar-vecina-pietra-55':1,
 'villa-50-medianera':1,'villa-50-retiro':1,'villa-50-102':1,'villa-50-116':1,'villa-50-hilera':1,'villa-98-anden':1,'villa-50-patio':1,'villa-50-angulo':1,'villa-98-corta':1,
 'riomar-ala-84':1,'riomar-escalones-58':1,'riomar-ocre-59b':1,'riomar-ala-clara-59b':1,'riomar-regines':1,'riomar-karen':1,
 'villa-la-rebeca':1,'villa-fondo-rebeca':1,
 'villa-101c-arena':1,'villa-101c-tres':1,'villa-102-retiro':1,'villa-103-fondo':1,'villa-103-90':1,'villa-103-50':1,'villa-vita-3':1,'riomar-palmarosa-58':1,'riomar-ala-84-58':1,'riomar-58-84-18':1,'riomar-59-junto-angolo':1,'riomar-58-84-62':1,'riomar-58-84-38':1,'riomar-gaitana':1,'riomar-mar-plata':1,
 'villa-51-cubierta':1,'villa-96a-retiro':1,'villa-96a-75':1,'villa-96a-91':1,'villa-96a-51b':1,'villa-51-interior':1,'villa-51b-baja':1,'villa-51b-par':1,'villa-51-retorno':1,'riomar-pietra-bianca':1,'riomar-obra-bosques':1,
 'riomar-57-85-77':1,'riomar-57-85-85':1,'riomar-57-85-115':1,'riomar-57-85-135':1,'riomar-57-85-163':1,'riomar-57-86-27':1,'riomar-57-86-41':1,'riomar-57-86-61':3,'riomar-57-86-81':1,
 'riomar-56-44':1,'riomar-56-romana':1,'riomar-94-tanaya':1,'riomar-56-opuesto':1,
 'villa-96a-terraza':1,
 'riomar-economia-66':1,'riomar-galeria-57':1,'riomar-casa-82-41':1,'riomar-bajo-82':1,'riomar-ele-82':1,'villa-claudia-marcela':1,'villa-50-100-36':1,'villa-101-50-16':1,'villa-101-49c':1,
 'villa-munich':1,'villa-51-junto-munich':1,'villa-50-100-23':3,'riomar-56-retorno':1,'riomar-56-pareja':1,'riomar-56-ventana':1,'riomar-56-galeria':1,
 'riomar-maya':1,'riomar-vecino-paris':1,'riomar-64c-89':3,'riomar-64c-131':4,'riomar-64c-167':5,'villa-casas-frente-fenix':4,'villa-casas-curva-51':2,
 'riomar-encanto-piscina':3,
 'riomar-castello':1,'riomar-cubierta-155':1,'riomar-ala-118':1,'riomar-planta-185':1,'riomar-grove-iii':1,'riomar-retiro-72':1,'riomar-olarte':1,
 'riomar-grove-ii':1,
 'riomar-garajes-59b':1,'riomar-59b-156':2,'riomar-golan':1,'riomar-esquina-64c-94':1,
 'riomar-mauro':1,'riomar-alexander':1,'riomar-casa-59-47':1,
 'riomar-pentium':1,
 'riomar-minneapolis':1,
 'riomar-contemporary':1,'riomar-ventanas-91':1,'riomar-retiro-57':1,
 'villa-49c-cinco':1,'villa-loorissa':1,'villa-suukala':1,
 'villa-neptuno':1,'villa-49c-100-55':1,'villa-genesis':1,
 'villa-atenas-48':1,'villa-plaza-99':1,
 'villa-santa-lucia':1,'riomar-luz-90':1,
 'riomar-elite-58':1,'riomar-tarragona':1,'riomar-laurens':1,
 'riomar-palmetto':2,'riomar-barra-90':1,'riomar-montecarlo':1,
 'villa-valentina':2,'villa-99-arcos-piedra':1,
 'villa-gala':1,'villa-pravia-102':1,'riomar-sampdoria':1,'riomar-fondo-59b':1,'villa-105-cubierta-gris':1,'villa-105-cubierta-vino':1,
 'riomar-mallorca':1,
 'riomar-blanca-58':1,'villa-esquina-49c-99':1,
 'riomar-messina':1,'riomar-tesseract':1,'villa-torre-gaia':4,
 'riomar-k58':1,'villa-loft-109':1,
 'villa-huesca':1,'villa-maria-isabel':2,
 'villa-monte-cassino':1,
 'villa-bio-banus':1,
 'villa-castellana-99':1,
 'riomar-american-golf':2,
 'riomar-sant-gervasi':1,
 'villa-equus':1,
 'riomar-tejas-48':1,'riomar-tejas-64':1,'riomar-tejas-76':1,'riomar-hastial-85':1,'riomar-trama-58':1,'buena-palm-acceso':1,'buena-palm-cancha':1,'buena-castellana-chaflan':1,'buena-castellana-lindero':1,'buena-vizcaya-anexo':1,
 'villa-49d-gemela':1,'villa-49d-fondo':1,
 'riomar-saint-honore':2,'riomar-marfil-49':1,'riomar-franja-69':1,'riomar-casablanca-58':1,
 'riomar-antares-59':1,'riomar-retranqueo-59':1,'riomar-franja-59':1,'riomar-cubierta-ocre-59':1,'riomar-cinco-pisos-59':1,
 'riomar-alto-prado':1,'riomar-alto-prado-interior':1,'riomar-malbec':1,'riomar-lalique':1,'riomar-diplomat':1,'riomar-portal-santillana':1,'riomar-ladrillo-84-58':1,'villa-cassandra':1,'villa-palma-caoba':1,'villa-marsellesa':1,
 'riomar-playa-blanca':1,'riomar-turin':1,'riomar-gris-84':1,'riomar-cubierta-39':1,'riomar-ala-61':1,'riomar-patio-42':1,'riomar-terraza-115':1,'riomar-palmas-133':1,'riomar-patios-178':1,
 'villa-park-curva':1,'villa-mauray-ladrillo':1,'villa-mauray-cubierta':1,'villa-altos-galeria':1,
 'villa-axis':2,'riomar-milan-87':1,'riomar-esquina-87':1,
 'riomar-andrea':1,'riomar-tejas-156':1,'riomar-tejas-164':1,'riomar-tejas-180':1,'riomar-tejas-26':1,'villa-salon-108':1,'villa-cubiertas-108':3,
 'villa-latitud':1,'villa-esquina-101c':1,'villa-yerli':2,'villa-101b-balcon':1,
 'villa-delfoz':1,'villa-balcones-108':1,'villa-baja-109':1,
 'villa-teja-107':1,
 'villa-rosa':1,'riomar-altos-parque':1,'riomar-valenti':1,'riomar-torre-64b':1,
 'villa-tejas-103':1,
 'villa-santos-110':1,'riomar-tivoli-hilera':1,'riomar-tivoli-salmon':1,'villa-solar-109':2,
 'riomar-biffi-37':1,'riomar-biffi-36':1,'riomar-biffi-32':1,'riomar-biffi-33':1,'riomar-biffi-34':1,'villa-esquina-109':1,
 'riomar-nati':1,'riomar-dos-arcos-58':1,'riomar-franja-57':1,'riomar-azotea-celeste-58':1,'villa-49e-balaustres':1,'villa-isabella':1,
 'villa-lemans':1,
 'villa-49d-celosia':1,'riomar-turquesa-58':1,'riomar-visera-58':1,'riomar-oculo-58':1,'riomar-terraza-58':1,
 'buena-castellana-anexo':1,'riomar-sister-johanna':1,'riomar-juegos-bosques':1,'villa-100-granate':1,
 'villa-103-damero':1,'villa-103-alero':1,'riomar-59b-201':1,'riomar-59b-185':1,'riomar-59b-157':1,'villa-96a-palmas':1,'villa-96a-alero':1,'villa-96a-arco':1,
 'villa-106-hastiales':1,'villa-106-local':1,
 'riomar-vecina-laureles':1,'riomar-aura-85':1,'riomar-esquina-59b-85':1,
 'riomar-pabellones-58':1,'riomar-toldo-58':1,'villa-100-arco':1,'villa-100-reja':1,'villa-100-antepecho':1,'villa-100-vecina':1,
 'riomar-oculo-57':1,'riomar-chaflan-85':1,'riomar-jardin-57':1,
 'villa-49c-losa':1,'villa-49c-cercha':1,'villa-49c-retranqueo':1,
 'riomar-marymount':1,
 'villa-tejas-106':1,'villa-tejas-50':1,
 'buena-santillana-piscina':1,
 'riomar-carmen-adriana':1,'riomar-orsomarso':1,
 'villa-tower19':1,'villa-106-balcon':1,'villa-106-ventanales':1,'villa-106-vitrina':1,
 'riomar-dazareth':1,'riomar-bernny':0,'riomar-samoa-2':1,
 'villa-49d-tejas':1,'villa-49d-vertientes':1,'villa-49d-85':1,'villa-49c-crema':1,'villa-49c-reja':1,
 'villa-49d-hastial':1,'villa-49d-patio':1,'riomar-azure':1,'riomar-casa-57-35':1,
 'villa-elisa':2,'villa-48-balaustres':1,'villa-boreal':1,
 'riomar-azalea':1,
 'villa-98b-bloques':2,'villa-castilla-cubiertas':10,
 'riomar-canoa':1,'riomar-turkana':1,
 'villa-galicia':3,
 'riomar-aberdeen':1,'villa-teresita-marfil':1,'villa-teresita-ocre':1,'villa-teresita-teja':1,'villa-essencell':1,'villa-home-designers':1,
 'riomar-edificio-85':2,
 'villa-hilera-49c':14,'buena-alameda-anexo':1,
 'villa-sunset-100':2,'villa-100-tejadillo':1,
 'riomar-autoservicio-64':0,'riomar-merkakosta':1,
 'riomar-trinitaria-64':1,'riomar-ladrillo-64':1,'villa-piamonti':1,'riomar-patio-64b':2,'riomar-casa-64b-44':1,
 'riomar-laureles-64':1,'riomar-torre-parque-64':1,'riomar-body-soul':1,'riomar-cochera-64':1,
 'riomar-arco-57':1,'riomar-palma-57':1,'riomar-casa-grande-57':1,'riomar-marbella-91':1,'riomar-trebol-91':1,'riomar-montpellier':1,'riomar-par-57':1,'villa-caminos-alcazar':1,'villa-104-terraza':1,'villa-104-piedra':1,
 'riomar-rigal':1,'riomar-areia':1,'villa-piacenza':1,'villa-cheveronni':1,'riomar-arte-57':0,
 'riomar-casa-85-25':1,'riomar-soho-53':1,'riomar-cayenas-96':18,
 'riomar-marques':2,'riomar-altos-59':12,'riomar-bombonier':1,'villa-park-tribuna':1,'villa-recta-gris':1,'villa-recta-ventana':1,'villa-curva-49d':1,'villa-obra-49d':1,'riomar-verde-59b':1,
 'riomar-caribe-59b':1,'riomar-portarossa':1,'riomar-plaza-94':1,'villa-pista-patio':1,'villa-pista-blanca':1,'villa-pista-ocre':1,
 'riomar-trivento':1,'riomar-carolina-59b':1,'villa-alpha':1,
 'villa-skorpio':1,
 'riomar-ibiza-87':1,'riomar-monticello':1,'riomar-gardenias':1,'villa-mykonos':1,'villa-casa-98-110':1,'villa-costado-98-128':1,
 'villa-pasaje-47':1,'villa-clinialergias':1,'villa-vecina-fenix':1,
 'villa-danges':1,'villa-the-point':1,'villa-elixir':1,'riomar-med-94':1,'riomar-casa-55-40':1,
 'riomar-aletas':1,'riomar-toldos':1,
 'villa-vecina-74':1,
 'villa-apartaestudios':1,'villa-fundanat':1,'buena-bonavista-salon':1,'riomar-langolo':1,'riomar-e57':1,'riomar-soho-84':1,
 'villa-fenix':1,
 'riomar-dinamarca':1,'riomar-inurbanas':1,'riomar-alhambra':1,

 'villa-brizza':1,'villa-luisiana':1,

 'buena-reserva':49,
 'villa-baskonia':1,'villa-forest-hills':1,'riomar-valladolid':1,'riomar-bambu-94':1,'riomar-monza':1,
 'villa-sofia-98b':2,'villa-alcatraces':2,'villa-bahamas':2,'buena-brizo-pabellon':1,'buena-bonavista-pabellon':1,'buena-santillana-entrada':2,'buena-alameda-entrada':1,'riomar-casa-58-86':1,'riomar-casa-59-84':1,'riomar-forest-59':1,
 'villa-antilia':1,'villa-montearagon':1,'villa-palmagua':1,'riomar-ventanal-58':1,'riomar-catalunya':1,
 'villa-lanzerotti':1,'villa-zaky':1,'villa-maxxis':1,'villa-99-107':2,
 'riomar-valle-real':1,'riomar-bariloche':1,'olimpica-villa-santos':1,'villa-cosecha':2,
 'buena-raquetas':3,'villa-sunset-view':1,'riomar-gaia-58':1,'riomar-vitra-57':1,
 'riomar-sol-64b':6, 'riomar-64c-91a':2, 'buena-homecenter':1, 'buena-constructor':1, 'villa-bio-banus':1, 'villa-stilo-k47':1, 'villa-bijao':1,
 'buena-palm-avenue':2, 'villa-altos':18,
 'buena-vizcaya':36, 'buena-alameda-casas':60, 'buena-la-castellana':20,
 'villa-santoral':44, 'villa-castelo':27,
 'villa-petropolis':14,'villa-rincon-parque':9,
 'villa-castilla-vieja':13,'buena-santillana':2,'villa-107-49e':9
}
// En la carrera 48 cada cubierta protege dos o tres hogares. La vista
// de la hilera y las cámaras de cada puerta deben seguir siendo distintas.
import {edificioEn} from '../../../dist/barranquilla/visita.js'
for(const [id,cuantos] of [['villa-marisol',8],['ipanema',6]]){
 const q=red.norte.get(id),vistas=new Set()
 assert.ok(q.fuente&&q.alcance)
 for(const osm of q.plantasFijas){
  const k=osm===674278660?-14004:-15004
  const b=lotes(red.manzanas.get(k)).find(b=>b.osm===osm)
  assert.equal(red.modeloNorte(b),q)
  const p=edificioEn(red,new Map(),b.x,b.z)
  assert.equal(p.fachada.id,'osm_'+k+'_'+osm)
  assert.equal(p.exterior.id,id)
  for(const [n,codigo] of q.porBloque[osm]){
   assert.equal(codigo,id+'-casa-'+n)
   const v=red.norte.get(codigo)
   assert.ok(v.aPie&&v.fuente&&v.alcance)
   vistas.add(v.x+','+v.z)
  }
 }
 assert.equal(vistas.size,cuantos)
}
const portal=red.norte.get('buena-vizcaya-fuente')
assert.ok(portal&&!red.sectores.bloqueo(portal.x,portal.z,.51,0,'pie'))
assert.ok(red.sectores.bloqueo(-3379.609,-1387.631,.25,0,'pie'))
const grupos=new Map(),rio=[],casasDeRiomar=[]
for(const m of red.manzanas.values()){
 if(!m.casaRio&&m.i< -23)continue
 for(const b of lotes(m)){
  const q=red.modeloNorte(b)
  if(b.casaRiomar)casasDeRiomar.push(b)
  if(q){
   if(!grupos.has(q.id))grupos.set(q.id,[])
   grupos.get(q.id).push(b)
  }else if(b.casaRiomar)rio.push(b)
 }
}
for(const [id,num] of Object.entries(destinos)){
 const q=red.norte.get(id)
 assert.ok(q?.fuente?.startsWith('https://'),id)
 const {x,z,a,radio}=q,piezas=grupos.get(id)||[]
 assert.equal(piezas.length,num,id+' · huellas únicas')
 assert.equal(q.ocultar.length,num)
 assert.ok(!red.sectores.bloqueo(x,z,.51,0,'pie'),id+' · cámara bloqueada')
 if(q.residenciaPropia){
  const r=red.residencias.get('residencia-'+q.residenciaPropia)
  assert.ok(r?.accesoPropio&&r.x===x&&r.z===z,id+' · registro de la portería')
 }
 for(const [u,v] of q.ocultar){
  assert.ok(piezas.some(b=>ocupa(b.huella,u,v,.024)),id+' · pieza sin anclar')
  assert.ok(Math.hypot(u-x,v-z)<radio,id+' · radio de dibujo')
 }
 const ojo=new T.Vector3(x,cota(x,z)+1.65,z)
 let intermedio=0
 for(const detalle of [false,true]){
  const cuerpos=[],centros=[]
  let n=0
  for(let i=Math.floor((x-radio)/256);i<=Math.floor((x+radio)/256);i++)
  for(let j=Math.floor((z-radio)/256);j<=Math.floor((z+radio)/256);j++){
   const d=tallerUrbano(i,j,detalle)
   q.dibujar(d)
   for(const m of d.terminar().children){
    if(m.isInstancedMesh){
     assert.ok(m.instanceMatrix.array.every(Number.isFinite),id)
     if(m.instanceColor)assert.ok(m.instanceColor.array.every(Number.isFinite),id)
     n+=m.count
     cuerpos.push(m)
    }else{
     const p=m.geometry.attributes.position
     assert.ok(p.array.every(Number.isFinite),id)
     if(m.name!=='Paños de fachada'&&m.name!=='Nombres de los parques y conjuntos')continue
     for(let a=0;a<p.count;a+=4){
      const iz=new T.Vector3().fromBufferAttribute(p,a),de=new T.Vector3().fromBufferAttribute(p,a+2)
      centros.push(iz.add(de).multiplyScalar(.5))
     }
    }
   }
  }
  if(!detalle){intermedio=n;continue}
  const visible=centros.some(p=>{
   const dir=p.clone().sub(ojo),l=dir.length()
   if(Math.cos(Math.atan2(dir.x,-dir.z)-a)<Math.cos(20*Math.PI/180))return false
   if(Math.abs(Math.asin(dir.y/l)+q.elevacion)>21*Math.PI/180)return false
   return !new T.Raycaster(ojo,dir.normalize(),.1,l-.005).intersectObjects(cuerpos,false).length
  })
  const frente=[0,.082,.21].some(y=>{
   const dir=new T.Vector3(Math.sin(a),y,-Math.cos(a)).normalize()
   return new T.Raycaster(ojo,dir,.1,95).intersectObjects(cuerpos,false).length>0
  })
  console.log(id,num,'piezas · instancias',intermedio,n,'· rótulo',centros.length?visible:'—','· frente',frente)
  assert.ok(visible||!centros.length,id+' · rótulo obstruido o fuera del encuadre')
  assert.ok(frente,id+' · vista vacía')
  assert.ok(intermedio>0&&n>intermedio&&n<5500,id+' · presupuesto')
 }
}
// Un diseño de sector nunca se suma a los edificios documentados por sitio.
const noop=()=>{},modelo=crearFachadas(T),distribucion={}
for(let a=0;a<rio.length;a+=45){
 const g=modelo.crear(rio.slice(a,a+45))
 g.traverse(m=>{
  if(m.geometry)for(const h of Object.values(m.geometry.attributes))assert.ok(h.array.every(Number.isFinite))
 })
}
for(const b of rio){
 const p=b.huella,j=b.frente*2,k=(j+2)%p.length
 const l=Math.hypot(p[k]-p[j],p[k+1]-p[j+1]),pisos=b.pisos||Math.max(1,Math.round(b.h/3.2))
 if(detalleRiomar(b,l,pisos,b.h/pisos,noop,noop,0xfdfaf3,1,noop)){
  const n=red.barrio(b.x,b.z)
  distribucion[n]=(distribucion[n]||0)+1
 }
}
console.log('Casas candidatas por tipología',distribucion)
// Las casas que recibieron su propia malla dejan de usar la fachada de sector.
const propias=casasDeRiomar.filter(b=>red.modeloNorte(b))
assert.ok(casasDeRiomar.length>250)
assert.equal(rio.length+propias.length,casasDeRiomar.length)
for(const b of propias)assert.ok(grupos.get(red.modeloNorte(b).id).includes(b))
console.log('Casas de Riomar por tipo de malla',rio.length,'de sector y',propias.length,'propias')
const inv=inventarioNorte(red)
const conModelo=inv.filter(b=>b.modelo)
for(const q of conModelo)assert.ok(evidencia(q)?.nota,q.id+' · falta la ficha de referencia')
for(const [modelo,pisos,alto] of [['villa-antilia',10,31.52],['villa-montearagon',7,21.84],
 ['villa-palmagua',4,12.48],['riomar-ventanal-58',2,6.2],['riomar-catalunya',4,12.48]]){
 const pieza=conModelo.find(q=>q.modelo===modelo)
 assert.ok(pieza&&pieza.pisos===pisos&&pieza.alto===alto,modelo+' · medidas de juego')
}
console.log('Inventario',inv.length,'huellas, de ellas',conModelo.length,'con modelo y',
 conModelo.filter(b=>red.norte.get(b.modelo)?.alcance||!red.norte.get(b.modelo)?.fuente).length,'con referencia parcial')

import {vistasPatio,vistasPorConjunto} from '../../../dist/barranquilla/vistasPatio.js'
import {visita} from '../../../dist/barranquilla/visita.js'
const porId=new Map(inv.map(q=>[q.id,q]))
for(const [clave,camara] of Object.entries(vistasPatio)){
 const v=visita(red,'patio_'+clave),b=porId.get(clave)
 assert.ok(b?.modelo&&v?.aPie&&v.n===red.norte.get(b.modelo)?.n,clave)
 assert.deepEqual([v.x,v.z,v.a,v.elevacion],camara,clave)
 assert.ok(!red.sectores.bloqueo(v.x,v.z,.51,0,'pie'),clave)
 assert.ok(Math.cos(v.a-Math.atan2(b.x-v.x,v.z-b.z))>.999,clave)
}
assert.equal(visita(red,'patio_inexistente'),undefined)
console.log('Vistas de vía interna verificadas',Object.keys(vistasPatio).length)

for(const [osm,[id,n]] of Object.entries(vistasPorConjunto)){
 const r=red.residencias.get('residencia-'+osm)
 assert.ok(r&&red.norte.has(id),id)
 const enConjunto=Object.keys(vistasPatio).filter(k=>porId.get(k).modelo===id)
 assert.equal(enConjunto.length,n,id)
 for(const clave of enConjunto){
  const [x,z]=vistasPatio[clave]
  assert.equal(red.sectores.en(x,z)?.residencia,+osm,clave)
 }
}
assert.equal(vistasPorConjunto[677562759][1],60)
assert.equal(vistasPorConjunto[490951148][1],35)

import {mobiliario} from '../../../dist/barranquilla/mobiliario.js'
// Una palmera y un almendro en la misma celda deben compartir la textura,
// pero sus troncos leen dos regiones diferentes del atlas.
const arboleda=mobiliario(red).crear(-13,-5,[],[
 [-3150,-1085,6,true,cota(-3150,-1085)],[-3148,-1086,7,false,cota(-3148,-1086)]
])
const palma=arboleda.getObjectByName('palma'),almendro=arboleda.getObjectByName('arbol')
assert.equal(palma.material.map,almendro.material.map)
for(const [arbol,uMin,uMax] of [[palma,.75,.87],[almendro,.88,1]]){
 const {position,normal,uv}=arbol.geometry.attributes
 assert.ok(position.count<600)
 for(const a of [position,normal,uv])assert.ok(a.array.every(Number.isFinite))
 let corteza=0
 for(let i=0;i<uv.count;i++)if(uv.getX(i)>.75&&uv.getY(i)<.55){
  assert.ok(uv.getX(i)>=uMin&&uv.getX(i)<=uMax)
  corteza++
 }
 assert.ok(corteza>=80)
}
console.log('Cortezas de palma y almendro separadas en el atlas')

// Una vista exterior que herede el ID de una galería anula la altura del terreno.
for(const q of red.norte.values())assert.ok(!q.recinto,q.id+' · cámara exterior a nivel del mar')
import {paraAuto,paraPeaton} from '../../../dist/barranquilla/restricciones.js'
function comprobarRecinto(id,cantidad){
 const q=red.norte.get(id),r=red.residencias.get('residencia-'+q.residenciaPropia)
 assert.ok(r.interiorPeatonal&&r.limiteEstimado)
 if(q.plantasFijas)assert.equal(q.plantasFijas.length,cantidad)
 else{
  assert.equal(q.ocultar.length,cantidad)
  assert.equal(vistasPorConjunto[r.residencia][1],cantidad)
  for(const [x,z] of q.ocultar)assert.equal(red.sectores.en(x,z),r,id)
 }
 // Probar todo el eje del paseo y no solo los puntos de aparición.
 for(const [x,z,X,Z] of r.paseos){
  const n=Math.ceil(Math.hypot(X-x,Z-z)*4)
  for(let j=1;j<n;j++){
   const u=x+(X-x)*j/n,v=z+(Z-z)*j/n
   assert.equal(red.sectores.en(u,v),r,id+' · pasillo fuera de la manzana')
   assert.ok(!red.sectores.bloqueo(u,v,.51,0,'pie'),id+' · paso obstruido')
   assert.ok(red.sectores.bloqueo(u,v,.51,0,'auto'),id+' · se permite el tráfico sobre la senda')
  }
 }
 for(const s of red.segmentos){
  const a=s.a
  if(Math.hypot(a.x-q.x,a.z-q.z)>s.l+128)continue
  if(s.recinto===r.residencia){
   assert.ok(s.privado&&s.interno&&!paraAuto(s)&&paraPeaton(s))
   const x=(a.x+s.b.x)/2,z=(a.z+s.b.z)/2
   assert.equal(red.sectores.en(x,z),r,id)
   assert.equal(red.cerca(x,z,0,1)?.s.id,s.id)
   assert.ok(!red.cerca(x,z,1,2))
   continue
  }
  for(let l=0;l<s.l;l+=.4){
   const x=a.x+l*s.dx,z=a.z+l*s.dz
   assert.ok(!ocupa(r.contorno,x,z,s.an/2),id+' · calle dentro del recinto '+s.id)
   if(s.clase&&!s.privado&&Math.hypot(x-q.x,z-q.z)<16)
    assert.ok(!red.sectores.bloqueo(x,z,.83,0,'auto'),id+' · calle pública cerrada')
  }
 }
}
comprobarRecinto('riomar-altos-59',12)
comprobarRecinto('riomar-cayenas-96',18)

comprobarRecinto('riomar-villa-margarita',2)
comprobarRecinto('ipanema',2)
comprobarRecinto('riomar-patio-64b',2)
comprobarRecinto('villa-hilera-49c',14)
for(const [i,r,a,b] of [[96958,-642094108,14534,14535],[96953,-642094092,14533,14534],[97410,-4816608,75536,75537]]){
 assert.equal(red.segmentos[i].recinto,r)
 for(const k of [a,b])assert.ok(paraAuto(red.segmentos[k]),'El acceso bloqueó la calle '+k)
}

// Alameda. Cada vivienda tiene un frente en tres planos independientes.
// Los planos se ordenan de izquierda a derecha, observando desde la vía.
{
 const piezas=[]
 let fila
 const lector=new Proxy({detalle:false,
  orientar(x,z){if(x!=null){fila=[];piezas.push(fila)}},
  caja(x,y,z,w,h,l){if(Math.abs(h-5.966)<.0001)fila.push({x,w,z:z+l/2})}
 },{get:(o,k)=>o[k]??(()=>{})})
 red.norte.get('buena-alameda-casas').dibujar(lector)
 assert.equal(piezas.length,60)
 for(const fila of piezas){
  const [a,b,c]=fila
  assert.equal(fila.length,3)
  assert.ok(a.x<b.x&&b.x<c.x)
  assert.ok(Math.abs(b.z-a.z-1.75)<.001&&Math.abs(b.z-c.z-.75)<.001)
  assert.ok(Math.abs((a.w-.002)/(c.w-.002)-1.83/2.3)<.001)
 }
}

// La cámara de esquina queda en la calle y mira al edificio, por encima
// del cerramiento. La geografía mantiene el acceso original en la 99.
{
 const c=red.norte.get('buena-santillana-57')
 const a=red.norte.get('buena-santillana')
 assert.ok(c&&a&&red.cerca(c.x,c.z,1,1))
 assert.ok(!red.sectores.bloqueo(c.x,c.z,.6,0,'pie'))
 const direccion=new T.Vector3(Math.sin(c.a),Math.tan(-c.elevacion),-Math.cos(c.a)).normalize()
 const rayo=new T.Raycaster(new T.Vector3(c.x,cota(c.x,c.z)+1.65,c.z),direccion,.055,85)
 const v=tallerUrbano(-11,-8,true)
 a.dibujar(v)
 const g=v.terminar()
 assert.ok(g.getObjectByName('Dinteles de arco'))
 assert.ok(rayo.intersectObject(g,true).length,'El costado de Santillana queda fuera de la cámara')
}

// Las dos torres y el zócalo de la reja cierran el predio de Sunset.
// Piamonti está al otro lado de la 48, fuera de esa reja.
{
 const sunset=red.norte.get('villa-sunset-100')
 for(const [x,z] of sunset.ocultar)assert.ok(red.solidosNorte(x,z,.15,0))
 for(const nombre of ['villa-piamonti','villa-maxxis']){
  const {x,z}=red.norte.get(nombre)
  const via=red.cerca(x,z,1,4)
  assert.equal(via?.s.nombre,'Carrera 48')
  assert.ok(!red.solidosNorte(x,z,.71,0))
  assert.ok(!red.solidosNorte(via.x,via.z,via.s.an/2,0))
 }
}

import {accesoInventario,otrasVistas} from '../../../dist/barranquilla/evidenciaNorte.js'
for(const [id,destino] of red.norte){
 const entrada={modelo:id,destino,id:'osm_-15004_751540779'}
 const enlaces=otrasVistas(entrada)
 assert.equal(new Set(enlaces.map(([k])=>k)).size,enlaces.length)
 for(const [otro,etiqueta] of enlaces)assert.ok(otro!==id&&red.norte.has(otro)&&etiqueta,id+' → '+otro)
}
{
 const destino=red.norte.get('villa-sunset-100')
 const primera={id:'osm_-15004_751540779',modelo:destino.id,destino}
 const segunda={...primera,id:'osm_-15004_751540778'}
 assert.equal(accesoInventario(primera),destino.id)
 assert.equal(accesoInventario(segunda),'villa-sunset-48')
 assert.equal(otrasVistas(segunda)[0][0],destino.id)
 const {x,z,a,elevacion}=red.norte.get(accesoInventario(segunda))
 assert.equal(red.cerca(x,z,1,6)?.s.nombre,'Carrera 48')
 assert.ok(!red.sectores.bloqueo(x,z,.8,0,'pie'))
 const r=new T.Raycaster(new T.Vector3(x,cota(x,z)+1.65,z),new T.Vector3(Math.sin(a),Math.tan(-elevacion),-Math.cos(a)).normalize(),.05,80)
 const v=tallerUrbano(-15,-4,true)
 destino.dibujar(v)
 const grupo=v.terminar()
 grupo.updateMatrixWorld(true)
 const hit=r.intersectObject(grupo,true)[0]
 assert.ok(hit&&hit.distance>12&&hit.distance<36,'Segunda torre de Sunset · '+hit?.distance)
 assert.ok(Math.hypot(hit.point.x+3610.8,hit.point.z+978.8)<16,'El rayo no toca la segunda torre')
}

{
 const q=red.norte.get('villa-quintas-piscina')
 assert.ok(q.aPie&&!red.agua(q.x,q.z)&&!red.sectores.bloqueo(q.x,q.z,.71,0,'pie'))
 assert.equal(red.sectores.en(q.x,q.z)?.residencia,814812906)
 for(const [x,z] of [[-4104.23,-1246.8],[-4099.7,-1247.8]]){
  assert.ok(red.solidosNorte(x,z,.25,0),'Quintas · vaso sin colisión')
 }
 const t=tallerUrbano(-17,-5,true)
 red.norte.get('villa-quintas-bellavista').dibujar(t)
 const g=t.terminar()
 g.updateMatrixWorld(true)
 const r=new T.Raycaster(new T.Vector3(q.x,cota(q.x,q.z)+1.65,q.z),
  new T.Vector3(Math.sin(q.a),-Math.tan(q.elevacion),-Math.cos(q.a)).normalize(),.05,32)
 const h=r.intersectObject(g,true)[0]
 assert.equal(h?.object.name,'Piso de galería','Quintas · encuadre de la piscina')
 assert.ok(red.solidosNorte(h.point.x,h.point.z,.02,0),'Quintas · la cámara apunta al borde')
}

{
 const destino=red.norte.get('villa-galicia')
 const g=new T.Group()
 for(const i of [-16,-15])for(const j of [-7,-6]){
  const taller=tallerUrbano(i,j,true)
  destino.dibujar(taller)
  g.add(taller.terminar())
 }
 g.updateMatrixWorld(true)
 const ids=['osm_-16006_678023888','osm_-16006_678023889','osm_-16006_751951944']
 for(const [indice,id] of ids.entries()){
  const fila={id,modelo:destino.id,destino}
  const nombre=accesoInventario(fila)
  assert.equal(nombre,['villa-galicia','villa-galicia-50','villa-galicia-51b'][indice])
  assert.equal(otrasVistas(fila).length,2)
  const {x,z,a,elevacion}=red.norte.get(nombre)
  assert.equal(red.cerca(x,z,1,8)?.s.nombre,'Calle 105',nombre)
  assert.ok(!red.sectores.bloqueo(x,z,.72,0,'pie'),nombre)
  const r=new T.Raycaster(new T.Vector3(x,cota(x,z)+1.65,z),new T.Vector3(Math.sin(a),Math.tan(-elevacion),-Math.cos(a)).normalize(),.05,60)
  const hit=r.intersectObject(g,true)[0],[u,v]=destino.ocultar[indice]
  assert.ok(hit&&hit.distance>12&&hit.distance<37&&Math.hypot(hit.point.x-u,hit.point.z-v)<12,nombre+' · bloque de la 105, distancia '+hit?.distance)
 }
}

{
 const patio=red.norte.get('buena-santillana-piscina'),nivel=nivelPatio(cota)+.105
 assert.equal(patio.pisosJuego,0)
 assert.deepEqual(patio.perspectivas.map(t=>t.vista),['juegos','terraza'])
 for(const {ojo:[x,y,z],origen} of patio.perspectivas){
  assert.ok(!red.solidosNorte(x,z,.19,0))
  assert.ok(Math.abs(cota(...origen)-cota(x,z))<.04&&y>=1.6)
 }
 // Muestras del borde del andén de la 56 y la curva del acceso interior
 // anteriores a nivelar. Cambios de terreno requieren revisar las pendientes.
 for(const [x,z,h] of [[-2790.327,-1755.025,84.58376],
  [-2782.662,-1752.328,84.22527],
  [-2774.998,-1749.631,83.76042],
  [-2769.649,-1747.688,83.34857],
  [-2765.165,-1745.975,83.03322],
  [-2760.681,-1744.261,82.85478],
  [-2804.835,-1796.179,82.2403],
  [-2799.83,-1793.17,81.9671],
  [-2794.826,-1790.162,81.95258],
  [-2791.312,-1787.441,81.71722],
  [-2786.621,-1782.96,81.81064],
  [-2781.931,-1778.479,81.71283],
  [-2777.696,-1775.496,81.69804],
  [-2776.157,-1775.078,81.65746],
  [-2774.618,-1774.66,81.59862]])
  assert.ok(Math.abs(cota(x,z)-h)<.001,'Vía junto a Santillana')
 assert.ok(!red.solidosNorte(patio.x,patio.z,.25,0))
 for(const [u,v] of [[22,-32],[23,-24.6],[17.38,-29.73]]){
  const [x,z]=puntoSantillana(u,v)
  assert.ok(red.solidosNorte(x,z,.1,0),'Santillana · borde del agua')
 }
 assert.ok(red.solidosNorte(-2792.2,-1769.2,.1,0))
 for(const [u,v] of [[28.94,-35],[16.45,-38]]){
  assert.ok(!red.solidosNorte(...puntoSantillana(u,v),.18,0),'Santillana · pasillo seco')
 }
 // El borde y el fondo del vaso deben quedar por encima de la ladera.
 for(let u=10.6;u<30;u+=.22)for(let v=-48;v< -21;v+=.22)
  assert.ok(cota(...puntoSantillana(u,v))<nivel+.022,'Terreno dentro del solado de Santillana')
}

// La cámara del patio ilustra una referencia del conjunto sin asignarle
// el número de la casa fotografiada ni duplicar una vivienda.
{
 const patio=red.norte.get('buena-vizcaya-patio')
 assert.ok(patio&&!patio.ocultar?.length)
 assert.ok(!red.solidosNorte(patio.x,patio.z,.62,0))
 assert.ok(!red.sectores.bloqueo(patio.x,patio.z,.32,0,'pie'))
 const colegio=red.norte.get('riomar-marymount')
 assert.deepEqual(colegio.perspectivas.map(q=>q.vista),['fachada','portal','parque'])
}

// Comprobar la misma agrupación y las mismas matrices que usa el juego.
{
 const escena=new T.Scene()
 const {perfiles,siluetas,porCelda,sustituir}=crearHorizonte(T,red,escena)
 const cimas=new Map()
 let piezas=0
 for(const [k,m] of perfiles.celdas){
  assert.equal(porCelda.get(k).propios,m.bloques.length)
  for(const b of m.bloques){
   assert(red.frentesNorte.get(k)?.some(q=>q.id===b.id),'sin relevo de calle '+b.id)
   assert(Number.isFinite(b.x+b.y+b.z+b.baseX+b.baseZ+b.tonoNorte+b.w+b.h+b.d+b.a),b.id)
   if(b.id==='plaza-del-parque')assert.equal(b.filas,0)
   cimas.set(b.id,Math.max(cimas.get(b.id)||0,b.y+b.h))
   piezas++
  }
 }
 assert.equal(cimas.size,perfiles.incluidos.size)
 assert(cimas.size>=13&&piezas<300)
 assert(cimas.get('buena-palm-avenue')>66&&cimas.get('buena-bonavista')>56)
 assert(cimas.get('plaza-del-parque')>15&&cimas.get('buena-alkosto')>12)
 assert(cimas.get('ghl-collection')>45&&cimas.get('ghl-barranquilla')>45)
 assert.equal(escena.children.length,siluetas.size)
 for(const [k,t] of porCelda){
  const {inst,original}=siluetas.get(t.grupo)
  for(const [lejos,basico] of [[false,true],[false,false],[true,false]]){
   sustituir(k,lejos,basico)
   for(let i=0;i<t.n;i++){
    const j=(t.inicio+i)*16+13
    assert(Number.isFinite(original[j]))
    assert.equal(inst.instanceMatrix.array[j],lejos||basico&&i<t.propios?original[j]:-500)
   }
  }
 }
 for(const {inst,original} of siluetas.values())assert(inst.instanceMatrix.array.every((v,j)=>v===original[j]))
 console.log('Horizonte',cimas.size,'sitios,',piezas,'piezas,',siluetas.size,'grupos')
}

{
 const torre=red.norte.get('riomar-casa-grande-57')
 assert.deepEqual(torre.perspectivas.map(q=>q.vista),['fachada','balcones','lateral','terraza'])
 const balcones=[]
 torre.dibujar(new Proxy({detalle:true,cristalClaro(x,y,z,w,h){
  if(h<1&&w>5)balcones.push([x,y,z])
 }},{get:(o,k)=>o[k]??(()=>{})}))
 assert.equal(balcones.length,12)
 for(let i=0;i<12;i+=2){
  const [x,y,z]=balcones[i],[v,w,u]=balcones[i+1]
  assert.ok(x<0&&v>0&&y===w&&z===u)
  if(i)assert.ok(Math.abs(z-balcones[i-2][2])>.95)
 }
}

{
 const brizo=red.norte.get('buena-brizzo'),bonavista=red.norte.get('buena-bonavista')
 const t=brizo.perspectivas.find(v=>v.vista==='balcon')
 const [x,y,z]=t.ojo,[u,v]=t.origen
 const planta=4.42+5*3.04
 assert.ok(y>planta+1.2&&y<planta+2)
 const a=2.7+Math.PI
 const l=(x-u)*Math.cos(a)-(z-v)*Math.sin(a),m=(x-u)*Math.sin(a)+(z-v)*Math.cos(a)
 assert.ok(l> -7.51&&l< -3.32&&m> -11.86&&m< -10.67,'Balcón de Brizo')
 const torres=inventarioNorte(red).filter(q=>q.modelo===bonavista.id)
 assert.deepEqual(torres.map(q=>q.pisos).sort((a,b)=>a-b),[16,18,18])
 assert.equal(torres.reduce((n,q)=>n+2*(q.pisos-1),0),98)
 const ojo=new T.Vector3(x,cota(u,v)+y,z)
 const cam=new T.PerspectiveCamera(t.campo,979/734,.04,220)
 cam.position.copy(ojo)
 cam.lookAt(x+Math.sin(t.rumbo),ojo.y-Math.tan(t.inclinacion),z-Math.cos(t.rumbo))
 cam.updateMatrixWorld()
 // La primera torre queda al lado izquierdo de la foto. La última,
 // más alejada, se proyecta entre ella y el edificio de ladrillo.
 for(const [i,a,b] of [[0,-.58,-.05],[2,-.025,.19]]){
  const [X,Z]=bonavista.ocultar[i],r=new T.Vector3(X,cota(X,Z)+34,Z).project(cam)
  assert.ok(r.x>a&&r.x<b&&Math.abs(r.y)<.91&&r.z<1,'Bonavista '+i+' / '+r.x)
 }
}

{
 const tramo=red.segmentos.find(s=>s.id===46375)
 assert.ok(tramo&&tramo.nombre==='Calle 100'&&tramo.an>=6.66)
 const pintar=()=>{
  const trazo=[]
  calzada100(new Proxy({},{get:(_,k)=>(...v)=>trazo.push([k,...v])}))
  return trazo
 }
 const trazo=pintar()
 assert.deepEqual(trazo,pintar())
 assert.equal(trazo[0][0],'save')
 assert.equal(trazo.at(-1)[0],'restore')
 assert.ok(trazo.every(([, ...nums])=>nums.every(Number.isFinite)))
}

{
 const palma=red.norte.get('buena-palm-avenue'),vista=palma.perspectivas.find(q=>q.vista==='torres')
 const [x,y,z]=vista.ojo
 for(const aspecto of [390/844,16/9]){
  const campo=Math.max(vista.campo+12*Math.max(0,1-aspecto),Math.min(105,360/Math.PI*Math.atan(vista.encuadre/aspecto)))
  const cam=new T.PerspectiveCamera(campo,aspecto,.04,220)
  const h=cota(...vista.origen)+y
  cam.position.set(x,h,z)
  cam.lookAt(x+Math.sin(vista.rumbo),h-Math.tan(vista.inclinacion),z-Math.cos(vista.rumbo))
  cam.updateMatrixWorld()
  const filas=inventarioNorte(red,true).filter(q=>q.modelo===palma.id)
  assert.equal(filas.length,2)
  for(const q of filas)for(let j=0;j<q.huella.length;j+=2){
   for(const v of [0,q.alto]){
    const t=new T.Vector3(q.huella[j],cota(q.x,q.z)+v,q.huella[j+1]).project(cam)
    assert.ok(Math.max(Math.abs(t.x),Math.abs(t.y))<1,'Palm Avenue '+aspecto+' / '+t.x+' / '+t.y)
   }
  }
 }
 const hotel=red.norte.get('buena-atlantis')
 let gradas=0
 hotel.dibujar(new Proxy({detalle:false,caja(x,y,z,w,h,f){
  if(Math.abs(w-3.474)<.001&&Math.abs(f-.326)<.001)gradas++
 }},{get:(o,k)=>o[k]??(()=>{})}))
 assert.equal(gradas,10)
}

// La vista de la 49D cruza el orden de la panorámica desde La Ría.
{
 const rio=red.norte.get('villa-teresita-teja'),vecino=red.norte.get('villa-teresita-ocre')
 assert.equal(rio.n,'River View')
 assert.equal(vecino.n,'Ellenton')
 for(const q of [rio,vecino]){
  assert.deepEqual(q.perspectivas.map(t=>t.vista),['entrada','torres'])
  const {ojo:[x,h,z],rumbo,inclinacion,campo,origen:[a,b]}=q.perspectivas[1]
  const cam=new T.PerspectiveCamera(campo,1000/556,.04,165)
  const y=cota(a,b)+h
  cam.position.set(x,y,z)
  cam.lookAt(x+Math.sin(rumbo),y-Math.tan(inclinacion),z-Math.cos(rumbo))
  cam.updateMatrixWorld()
  const proyectar=(ed,h)=>{
   const [u,v]=ed.ocultar[0]
   return new T.Vector3(u,cota(u,v)+h,v).project(cam)
  }
  const izq=proyectar(rio,12),der=proyectar(vecino,12)
  assert.ok(izq.x<0&&der.x>0&&der.x-izq.x>.24,'Orden de los portales de la 49D')
  for(const ed of [rio,vecino])for(const h of [1.5,ed.alturaJuego])
   assert.ok(Math.abs(proyectar(ed,h).y)<1,'Altura visible desde la 49D')
 }
}

{
 const juegos=red.norte.get('riomar-juegos-bosques')
 const [x,z]=juegos.ocultar[0]
 assert.equal(juegos.tipoJuego,'juegos')
 assert.equal(juegos.pisosJuego,0)
 const k=-10007,m=red.manzanas.get(k)
 for(const lejos of [false,true]){
  const lista=lotes(m,lejos),visibles=lotesConEdificios(k,lista)
  assert.ok(!visibles.some(b=>b.osm===682902319))
  assert.equal(visibles.length,lista.length-lista.filter(b=>b.osm===682902319).length)
  if(!lejos)assert.equal(lista.length-visibles.length,1)
  assert.equal(lotesConEdificios(k+1,lista),lista)
 }
 assert.ok(!red.solidosNorte(x,z,.36,0),'Sin pared en el suelo de caucho')
 assert.ok(!red.sectores.bloqueo(x,z,.36,0,'pie'),'Se puede acceder al centro de la plaza')
 const deCasa=id=>evidencia({id:'osm_-13006_'+id,modelo:'buena-la-castellana'})
 assert.equal(deCasa(677161634).nivel,'detalle')
 assert.equal(deCasa(677161635).nivel,'conjunto')
 assert.equal(deCasa(677161647).nivel,'planta')
}

{
 const pabellon=red.norte.get('buena-castellana-anexo')
 assert.equal(pabellon.pisosJuego,1)
 assert.ok(Math.abs(pabellon.alturaJuego-5.486-1.345)<.001)
 const planta=inventarioNorte(red).find(q=>q.modelo==='riomar-juegos-bosques')
 assert.equal(planta.tipo,'juegos')
 assert.equal(planta.pisos,0)
}

// Calle 106. Comparar las dos carrocerías con la foto tomada desde la
// otra acera, incluyendo el espacio entre ellas y el borde de vía.
{
 const q=red.norte.get('villa-106-hastiales')
 const t=q.perspectivas.find(p=>p.vista==='fachada')
 const [x,y,z]=t.ojo,[u,v]=t.origen
 const cam=new T.PerspectiveCamera(t.campo,1000/556,.04,150)
 cam.position.set(x,cota(u,v)+y,z)
 cam.lookAt(x+Math.sin(t.rumbo),cam.position.y-Math.tan(t.inclinacion),z-Math.cos(t.rumbo))
 cam.updateMatrixWorld()
 const tramo=red.segmentos.find(s=>s.id===82563)
 assert.equal(tramo.nombre,'Calle 106')
 const d=tallerUrbano(-16,-6,true)
 q.dibujar(d)
 const grupo=d.terminar(),mat=new T.Matrix4(),pt=new T.Vector3(),rangos=[]
 for(const m of grupo.children)if(m.name==='Parqueo · pintura'){
  const p=m.geometry.attributes.position
  for(let j=0;j<m.count;j++){
   m.getMatrixAt(j,mat)
   const centro=new T.Vector3().setFromMatrixPosition(mat)
   assert.ok(red.solidosNorte(centro.x,centro.z,.1,0),'Colisión del vehículo')
   let min=Infinity,max=-Infinity,margen=Infinity
   for(let i=0;i<p.count;i++){
    pt.fromBufferAttribute(p,i).applyMatrix4(mat)
    margen=Math.min(margen,Math.abs((pt.x-tramo.a.x)*tramo.dz-(pt.z-tramo.a.z)*tramo.dx)-tramo.an*.5)
    pt.project(cam)
    min=Math.min(min,500*(1+pt.x))
    max=Math.max(max,500*(1+pt.x))
   }
   assert.ok(margen>.1,'Vehículo sobre calzada de la calle 106')
   rangos.push([min,max])
  }
 }
 rangos.sort((l,r)=>l[0]-r[0])
 assert.equal(rangos.length,2)
 assert.equal(grupo.userData.vegetacion.length,2)
 for(const [j,a,b] of [[0,334,449],[1,557,649]]){
  const [izq,der]=rangos[j]
  assert.ok(Math.abs(izq-a)<19&&Math.abs(der-b)<19,'Carrocería '+j+' fuera de la foto')
 }
 for(let v0=8.07;v0<11.42;v0+=.082){
  const X=u-v0*Math.sin(t.rumbo),Z=v+v0*Math.cos(t.rumbo)
  assert.ok(!red.solidosNorte(X,Z,.5,0),'Paso entre vehículos')
 }
 console.log('Estacionamiento de la 106',rangos.map(pair=>pair.map(Math.round)))
}

// Biffi. Las plantas incluyen el vuelo de las galerías de dos pisos.
// En el nivel del patio se puede pasar entre las columnas y las aulas.
{
 const lista=[]
 for(const i of [-8,-7])for(const j of [-5,-4])lista.push(...lotes(red.manzanas.get(i*1000+j)))
 let pasos=0
 for(const numero of [37,36,32,33,34]){
  const q=red.norte.get('riomar-biffi-'+numero)
  const lote=lista.find(b=>b.osm===696667000+numero)
  assert.equal(red.modeloNorte(lote),q)
  const e=lote.huella
  const ang=Math.atan2(e[5]-e[3],e[2]-e[4]),C=Math.cos(ang),S=Math.sin(ang)
  const w=Math.hypot(e[5]-e[3],e[2]-e[4]),f=Math.hypot(e[0]-e[2],e[1]-e[3])
  const p=(u,v)=>[lote.x+C*u+S*v,lote.z-S*u+C*v]
  for(let u=-w/2+.32;u<w/2;u+=.121){
   const [x,z]=p(u,-f/2+1.613)
   assert.ok(q.pasoCubierto(x,z,.51),'Pared en el corredor '+numero)
   assert.ok(!red.sectores.bloqueo(x,z,.51,0,'pie'),'Obstáculo del sector '+numero)
   assert.ok(!q.pasoCubierto(...p(u,-f/2+3.32),.51),'Acceso falso a un aula')
   pasos++
  }
  for(let i=-5;i<=5;i++){
   const punto=p(i*(w-.644)/10,-f/2+.392)
   assert.ok(!q.pasoCubierto(...punto,.23),'Cruce con columna '+i)
  }
  for(const detalle of [false,true]){
   const edificio=new T.Group()
   for(const i of [-8,-7])for(const j of [-5,-4]){
    const d=tallerUrbano(i,j,detalle)
    q.dibujar(d)
    edificio.add(d.terminar())
   }
   edificio.updateMatrixWorld()
   for(const toma of q.perspectivas){
    const [X,h,Z]=toma.ojo,[u,v]=toma.origen
    const ojo=new T.Vector3(X,h+cota(u,v),Z)
    const dir=new T.Vector3(Math.sin(toma.rumbo),-Math.tan(toma.inclinacion),-Math.cos(toma.rumbo)).normalize()
    const r=new T.Raycaster(ojo,dir,.04,100)
    const hit=r.intersectObject(edificio,true)[0]
    assert.ok(hit&&hit.distance>6&&hit.distance<68,q.id+' / '+toma.vista+' '+hit?.distance)
    if(toma.vista==='corredor'){
     assert.ok(q.pasoCubierto(X,Z,.51))
     const libre=new T.Raycaster(ojo,new T.Vector3(C,0,-S),.04,w-2)
     assert.equal(libre.intersectObject(edificio,true).length,0)
    }
   }
  }
 }
 console.log('Biffi · 5 galerías, 55 columnas, 30 rayos de cámara y',pasos,'puntos del corredor')
}

// Rampa de la 49E. No deben aparecer los ocho escalones del pavimento
// anterior. Comprobar con la pendiente real y con los dos niveles.
{
 const q=red.norte.get('villa-49e-balaustres')
 for(const detalle of [false,true]){
  const d=tallerUrbano(-16,-6,detalle)
  q.dibujar(d)
  const g=d.terminar()
  const p=g.getObjectByName('49E · losa de entrada')
  if(!detalle){assert.equal(p,undefined);continue}
  g.updateMatrixWorld()
  const {position:xyz,normal,uv}=p.geometry.attributes
  assert.equal(xyz.count,221)
  assert.equal(p.geometry.index.count,16*12*6)
  assert.ok(p.material.map.isCanvasTexture&&p.receiveShadow)
  assert.equal(p.material.map.image.width,512)
  assert.equal(p.material.map.image.height,320)
  const pt=new T.Vector3()
  let min=Infinity,max=-Infinity
  for(let i=0;i<xyz.count;i++){
   pt.fromBufferAttribute(xyz,i).applyMatrix4(p.matrixWorld)
   const dy=pt.y-cota(pt.x,pt.z)
   assert.ok(dy>.037&&dy<.096,'Rampa flotante o hundida')
   assert.ok(normal.getY(i)>.98)
   assert.ok(uv.getX(i)>=0&&uv.getX(i)<=1&&uv.getY(i)>=0&&uv.getY(i)<=1)
   min=Math.min(min,pt.y);max=Math.max(max,pt.y)
  }
  assert.ok(max-min>.23&&max-min<.37)
  console.log('49E · entrada',xyz.count,'muestras, desnivel',(max-min).toFixed(3),'m')
 }
}

// Las dos fachadas usan la misma malla de piedra de cerca.
{
 let geo
 for(const [id,i,j,n] of [['villa-48-balaustres',-15,-5,120],['villa-49e-balaustres',-16,-6,44]]){
  for(const detalle of [false,true]){
   const d=tallerUrbano(i,j,detalle)
   red.norte.get(id).dibujar(d)
   const obj=d.terminar().getObjectByName('Balaustres de piedra')
   if(!detalle){assert.equal(obj,undefined);continue}
   assert.equal(obj.count,n)
   assert.ok(obj.geometry.attributes.normal.array.every(Number.isFinite))
   if(geo)assert.equal(obj.geometry,geo)
   geo=obj.geometry
  }
 }
}

// Las tres cubiertas de c26988 y el módulo lateral de Danges se comparan
// en el mismo encuadre. El giro lateral corresponde solo a la fotografía.
{
 const q=red.norte.get('villa-tejas-103')
 const torre=red.norte.get('villa-danges')
 const [vista]=torre.perspectivas
 const [x,y,z]=vista.ojo
 const ojo=new T.Vector3(x,y+cota(...vista.origen),z)
 const cam=new T.PerspectiveCamera(vista.campo,4/3,.03,160)
 cam.position.copy(ojo)
 cam.lookAt(x+Math.sin(vista.rumbo),ojo.y-Math.tan(vista.inclinacion),z-Math.cos(vista.rumbo))
 cam.rotateZ(-.07861453)
 cam.updateMatrixWorld()
 const d=tallerUrbano(-15,-6,true)
 q.dibujar(d)
 const g=d.terminar(),m=new T.Matrix4()
 const t=g.getObjectByName('Tejados')
 assert.equal(t.count,4)
 const centros=[]
 for(let i=0;i<t.count;i++){
  t.getMatrixAt(i,m)
  if(m.elements[0]**2+m.elements[2]**2>32)continue
  const v=new T.Vector3(0,1,0).applyMatrix4(m).project(cam)
  centros.push([Math.round((1+v.x)*500),Math.round((1-v.y)*375)])
 }
 centros.sort((a,b)=>a[0]-b[0])
 assert.equal(centros.length,3)
 const foto=[[784,444],[837,446],[887,447]]
 for(let i=0;i<3;i++)assert.ok(Math.hypot(centros[i][0]-foto[i][0],centros[i][1]-foto[i][1])<13)
 const prueba=(u,v,h,r=.04)=>red.solidosNorte(-3779+u*Math.cos(-2.036)+v*Math.sin(-2.036),
  -1422.1-u*Math.sin(-2.036)+v*Math.cos(-2.036),r,h)
 assert.ok(prueba(11.584,8.248,2.98))
 assert.ok(prueba(15.721,12.036,.02))
 assert.ok(!prueba(15.721,12.036,2.95))
 assert.ok(!prueba(3.219,12.536,.01))
 for(let u=10;u<44;u+=.17)assert.ok(!prueba(u,15.703,.01,.51))
 console.log('Calle 103 · remates de teja',centros)
}

// Verificar el encuentro entre la rampa de hormigón y la carrera 48.
// La losa debe descargar su textura igual que los rótulos de la celda.
{
 const q=red.norte.get('villa-boreal')
 for(const detalle of [false,true]){
  const d=tallerUrbano(-15,-5,detalle)
  q.dibujar(d)
  const g=d.terminar()
  g.updateMatrixWorld()
  const losa=g.getObjectByName('Boreal · rampa estriada')
  if(!detalle){assert.equal(losa,undefined);continue}
  assert.ok(losa.userData.rotulos&&losa.material.map.isDataTexture&&losa.material.map.generateMipmaps)
  const {position:pos,normal}=losa.geometry.attributes
  assert.equal(pos.count,425)
  assert.ok(normal.array.every(Number.isFinite))
  const v=new T.Vector3()
  for(let i=0;i<pos.count;i++){
   v.fromBufferAttribute(pos,i).applyMatrix4(losa.matrixWorld)
   const h=v.y-cota(v.x,v.z)
   assert.ok(h>.049&&h<.397)
   if(i>=pos.count-17)assert.ok(h<.08)
   assert.ok(normal.getY(i)>.974)
  }
  const otra=tallerUrbano(-15,-4,true)
  q.dibujar(otra)
  const lado=otra.terminar()
  lado.updateMatrixWorld()
  const r=[]
  assert.deepEqual(q.perspectivas.map(t=>t.vista),['terraza-48','costado','verja'])
  for(const t of q.perspectivas){
   const [x,y,z]=t.ojo
   const ojo=new T.Vector3(x,y+cota(...t.origen),z)
   const dir=new T.Vector3(Math.sin(t.rumbo),-Math.tan(t.inclinacion),-Math.cos(t.rumbo)).normalize()
   const hit=new T.Raycaster(ojo,dir,.05,110).intersectObjects([...g.children,...lado.children],false)[0]
   if(t.vista==='terraza-48'){
    assert.ok(hit&&Math.abs(hit.distance-81.825)<.1,t.vista)
    continue
   }
   assert.ok(hit&&hit.distance>14&&hit.distance<19,t.vista)
   r.push(hit.distance.toFixed(2))
  }
  console.log('Boreal · rampa',pos.count,'muestras, distancias desde el andén',r)
 }
}

// Distinguir el acceso con nombre, la puerta bajo las flores y la malla.
// Los cuatro puntos de la acera quedan fuera del muro incluso con radio.
{
 const q=red.norte.get('villa-rosa')
 assert.deepEqual(q.perspectivas.map(t=>t.vista),['arco','flores','palmas','malla'])
 for(const {ojo:[x,h,z]} of q.perspectivas){
  assert.ok(h>1.4&&!red.solidosNorte(x,z,.51,0))
  assert.ok(!red.sectores.bloqueo(x,z,.51,0,'pie'))
 }
 for(const detalle of [false,true]){
  const d=tallerUrbano(-15,-6,detalle)
  q.dibujar(d)
  const g=d.terminar()
  const flor=g.getObjectByName('Flores de trinitaria')
  for(const nombre of ['101B','101C']){
   const arco=g.getObjectByName('Villa Rosa · arco '+nombre)
   assert.ok(arco.geometry.isBufferGeometry)
   assert.ok(arco.geometry.attributes.normal.array.every(Number.isFinite))
   const {x,z}=arco.position
   assert.ok(red.solidosNorte(x,z,.18,0),nombre)
  }
  if(detalle){
   assert.ok(flor.count>200&&flor.count<600)
   assert.ok(flor.geometry.attributes.normal.array.every(Number.isFinite))
   assert.ok(flor.geometry.attributes.color.array.every(Number.isFinite))
   const arboles=g.userData.vegetacion
   assert.ok(arboles.filter(q=>q[3]).length>=12)
   assert.ok(arboles.length>=30)
  }else assert.equal(flor,undefined)
 }
 const id='riomar-altos-parque'
 const [ancla]=red.norte.get(id).ocultar
 assert.ok(ocupa(grupos.get(id)[0].huella,...ancla,0))
 const s=red.norte.get('riomar-puerta-sol')
 assert.equal(s.ocultar.length,11)
 assert.equal(s.perspectivas[0].vista,'cubiertas')
 console.log('Villa Rosa · dos arcos y cuatro vistas. Altos del Parque y Puerta del Sol anclados.')
}

// Vistas interiores junto a la curva de Vizcaya.
for(const id of ['buena-vizcaya-esquina','buena-vizcaya-hilera']){
 const q=conjuntos99.find(t=>t.id===id)
 assert.ok(q&&Number.isFinite(q.a)&&q.x< -3387&&q.x> -3390&&q.z< -1363&&q.z> -1366,id)
}

// Fachadas de las calles 101B a 102. Ver norte/villaLatitud.md.
{
 const q=red.norte.get('villa-esquina-101c'),lat=red.norte.get('villa-latitud')
 const A=Math.atan2(31.2,69.9),C=Math.cos(A),S=Math.sin(A)
 const sitio=(u,v)=>[-3708.6+C*u+S*v,-1325.8+S*u-C*v]
 const local=(x,z)=>[C*(x+3708.6)+S*(z+1325.8),S*(x+3708.6)-C*(z+1325.8)]
 const [b]=grupos.get('villa-latitud')
 assert.equal(b.osm,1002707833)
 assert.equal(grupos.get('villa-esquina-101c')[0].osm,678022382)
 for(const [u,v] of [[-15.35,82.59],[-4.622,76.82],[-8.2,60.1],[-20.57,68.4]])
  assert.ok(red.solidosNorte(...sitio(u,v),.16,0),'Malla o parqueo sin colisión')
 for(const [u,v] of [[-4.62,71.31],[-2.5,70],[-2.5,57],[-10,94],[-21,93],[-35,97],[-50,99]]){
  assert.ok(!red.solidosNorte(...sitio(u,v),1.16,0),'Acceso o vía ocupada')
 }
 const camaras=[[6.559,89.96,66.166,-.485877,-.035655,206.465,-.00358,200,267,308],
  [68.123,88.22,68.677,-.657843,-.004582,337.101,-.00964,384,600,652]]
 for(const [u,v,y,a,t,f,k,cx,iz,de] of camaras){
  const xs=[]
  for(let i=0;i<b.huella.length;i+=2){
   const [x,z]=local(b.huella[i],b.huella[i+1])
   const dx=x-u,dz=z-v,dy=cota(...lat.ocultar[0])+17.15-y
   const r=dx*Math.sin(a)+dz*Math.cos(a),d=-dx*Math.cos(a)+dz*Math.sin(a)
   const h=dy*Math.cos(t)+d*Math.sin(t),w=d*Math.cos(t)-dy*Math.sin(t)
   xs.push(cx+f*(r*Math.cos(k)+h*Math.sin(k))/w)
  }
  assert.ok(Math.abs(Math.min(...xs)-iz)<8.5&&Math.abs(Math.max(...xs)-de)<8.5)
 }
 for(const p of [lat,q,red.norte.get('villa-yerli'),red.norte.get('villa-101b-balcon')]){
  for(const {ojo:[x,h,z],origen} of p.perspectivas){
   assert.ok(!red.solidosNorte(x,z,.46,0),p.id)
   assert.ok(!red.sectores.bloqueo(x,z,.46,0,'pie'),p.id+' · vista libre')
  }
 }
 const d=tallerUrbano(-15,-6,true)
 q.dibujar(d)
 const g=d.terminar(),corte=g.getObjectByName('Casa de la 51B · chaflán')
 assert.ok(corte.geometry.attributes.position.array.every(Number.isFinite))
 assert.ok(g.children.some(p=>p.name.startsWith('Parqueo · ')&&p.isInstancedMesh))
 console.log('Latitud · dos proyecciones, calle y portón libres, cuatro destinos y nueve cámaras')
}

// La oficina de la carrera 47 tiene una planta inscrita en otra. Los dos
// registros corresponden al mismo sitio y se dibuja una sola fachada.
{
 const q=red.norte.get('villa-axis')
 const piezas=grupos.get(q.id)
 assert.deepEqual(piezas.map(p=>p.osm).sort(),[1001167149,751884083])
 const ang=-.507,c=Math.cos(ang),s=Math.sin(ang)
 const punto=(u,v)=>[-3946.7+c*u+s*v,-1082.9-s*u+c*v]
 assert.equal(evidencia({id:'osm_-16005_1001167149',modelo:q.id}).nivel,'detalle')
 assert.equal(evidencia({id:'osm_-16005_751884083',modelo:q.id}).nivel,'frente')
 for(const u of [-3.748,.241]){
  for(let v=10;v<21;v+=.438){
   const [x,z]=punto(u,v)
   assert.ok(q.pasoCubierto(x,z,.36)&&!red.sectores.bloqueo(x,z,.36,0,'pie'))
  }
  assert.ok(!q.pasoCubierto(...punto(u,9.12),.36))
 }
 assert.ok(red.solidosNorte(...punto(8.602,12.52),.3,0))
 const t=q.perspectivas[0]
 const [X,Y,Z]=t.ojo,[ox,oz]=punto(0,0)
 const pan=t.rumbo+ang,inc=t.inclinacion,k=-.04027
 const f=375/Math.tan(t.campo*Math.PI/360)
 const hitos=[[-6.055,4.72,42,75],[8.2,4.72,658,312],[-6.055,0,42,612],[8.2,0,660,501],
  [-2.87,3.35,327,303],[-2.87,0,328,563],[1.5,3.35,519,345],[1.5,0,524,532]]
 for(const [x,h,u,v] of hitos){
  const dx=x-((X-ox)*c-(Z-oz)*s),dz=8.971-((X-ox)*s+(Z-oz)*c),dy=h+.516-Y
  const r=dx*Math.cos(pan)+dz*Math.sin(pan),d=dx*Math.sin(pan)-dz*Math.cos(pan)
  const p=dy*Math.cos(inc)+d*Math.sin(inc),w=d*Math.cos(inc)-dy*Math.sin(inc)
  const m=500+f*(r*Math.cos(k)+p*Math.sin(k))/w,n=375+f*(r*Math.sin(k)-p*Math.cos(k))/w
  assert.ok(Math.abs(m-u)<14&&Math.abs(n-v)<14,'Axis · esquina o división fuera de encuadre')
 }
 console.log('Axis · dos plantas, un frente, acceso libre y ocho puntos de contraste')
}

// Los enlaces directos a las seis vistas deben funcionar aun cuando
// exista una dirección de residencia para la portería de la urbanización.
{
 const p=red.norte.get('buena-la-castellana')
 assert.equal(grupos.get(p.id).length,20)
 assert.deepEqual(p.perspectivas.map(t=>t.vista),['entrada','porche','costado','antejardin','terraza','jardin','arcos','pergola'])
 const m=red.norte.get('riomar-milan-87')
 assert.equal(m.pisosJuego,4)
 for(const q of [p,m,red.norte.get('riomar-esquina-87')]){
  const g=new T.Group()
  for(let i=Math.floor((q.x-112)/256);i<=Math.floor((q.x+112)/256);i++)
   for(let j=Math.floor((q.z-112)/256);j<=Math.floor((q.z+112)/256);j++){
    const t=tallerUrbano(i,j,true)
    q.dibujar(t);g.add(t.terminar())
   }
  g.updateMatrixWorld()
  for(const t of q.perspectivas){
   const [x,y,z]=t.ojo,l=t.inclinacion
   const ojo=new T.Vector3(x,cota(...t.origen)+y,z)
   const dir=new T.Vector3(Math.sin(t.rumbo)*Math.cos(l),-Math.sin(l),-Math.cos(t.rumbo)*Math.cos(l))
   const hit=new T.Raycaster(ojo,dir,.06,102).intersectObject(g,true)[0]
   assert.ok(hit&&hit.distance>.65,q.id+' · '+t.vista)
  }
 }
 console.log('La Castellana, Milán y esquina de la 87 · quince vistas con geometría')
}

// La terraza se contrasta con la focal original, sin el zoom de la visita.
// Las tejas de la hilera contigua no deben ocultar los dos lados del vidrio.
{
 const q=red.norte.get('villa-altos-galeria')
 assert.equal(grupos.get(q.id)[0].osm,1001167143)
 const d=tallerUrbano(-16,-5,true),otro=tallerUrbano(-16,-5,true)
 q.dibujar(d)
 red.norte.get('villa-altos').dibujar(otro)
 const g=d.terminar(),casas=otro.terminar(),t=q.perspectivas[0]
 const [x,y,z]=t.ojo,inc=.128,a=-.201
 const cam=new T.PerspectiveCamera(2*Math.atan(337.5/474.72)*180/Math.PI,4/3,.03,180)
 cam.position.set(x,cota(...t.origen)+y,z)
 cam.lookAt(x+Math.sin(a),cam.position.y-Math.tan(inc),z-Math.cos(a))
 cam.updateMatrixWorld()
 g.updateMatrixWorld(true);casas.updateMatrixWorld(true)
 for(const [u,v,h] of [[355,385,9.52],[374,375,10.58],[374,401,8.69],[391,389,9.23]]){
  const r=new T.Raycaster()
  r.setFromCamera(new T.Vector2(u/450-1,1-v/337.5),cam)
  const m=r.intersectObject(g,true)[0],vecino=r.intersectObject(casas,true)[0]
  assert.ok(m&&(!vecino||m.distance<vecino.distance))
  assert.ok(Math.abs(m.point.y-cota(...t.origen)-h)<.19)
 }
 assert.equal(evidencia({id:'osm_-16005_1001167143',modelo:q.id}).nivel,'detalle')
 console.log('Altos de Villa Santos · proyección de los dos paños y oclusión con la fila vecina')
}

// La cancha, la losa del anexo y las hileras tienen que conservar sus
// vistas incluso si las piezas del conjunto cruzan un límite de celda.
{
 const casa=red.norte.get('riomar-casa-59-84')
 const alameda=red.norte.get('buena-alameda-casas')
 assert.deepEqual(alameda.perspectivas.map(q=>q.vista),['interior','cubiertas','balcon-98','comedor','lavadero','visitantes','estacionamiento'])
 assert.equal(grupos.get(alameda.id).length,60)
 assert.equal(alameda.solidos.length,6)
 assert.equal(alameda.pisosJuego,3)
 for(const p of alameda.solidos){
  let x=0,z=0
  for(let i=0;i<p.length;i+=2){x+=p[i];z+=p[i+1]}
  assert.ok(red.solidosNorte(x*2/p.length,z*2/p.length,.12,0))
 }
 for(const q of [casa,alameda,red.norte.get('buena-alameda-anexo')]){
  const g=new T.Group()
  for(let i=Math.floor((q.x-q.radio)/256);i<=Math.floor((q.x+q.radio)/256);i++)
   for(let j=Math.floor((q.z-q.radio)/256);j<=Math.floor((q.z+q.radio)/256);j++){
    const d=tallerUrbano(i,j,true)
    q.dibujar(d);g.add(d.terminar())
   }
  g.updateMatrixWorld(true)
  if(q===casa){
   const arcilla=g.getObjectByName('Cancha de la 59 · polvo de ladrillo')
   assert.equal(arcilla.material.map.image.data.length,640*288*4)
   assert.ok(arcilla.receiveShadow)
   const [x,z]=q.ocultar[0]
   for(const [u,v,a,b] of [[16.55,8.23,529,458],[-16.37,8.23,654,494],[-16.37,-6.08,631,539],[16.55,-6.08,493,486]]){
    const X=x+u*Math.cos(.392)-v*Math.sin(.392)+1377.589
    const Z=z+u*Math.sin(.392)+v*Math.cos(.392)+1299.17
    const U=500+348.879*(Math.atan2(Z,X)-1.2991156)
    const V=280.138+348.879*(117.7-arcilla.position.y)/Math.hypot(X,Z)
    assert.ok(Math.hypot(U-a,V-b)<13,'plano de la terraza')
   }
  }
  for(const t of q.perspectivas){
   const [x,h,z]=t.ojo
   const dir=new T.Vector3(Math.sin(t.rumbo),-Math.tan(t.inclinacion),-Math.cos(t.rumbo)).normalize()
   const r=new T.Raycaster(new T.Vector3(x,cota(...t.origen)+h,z),dir,.1,120)
   const hit=r.intersectObject(g,true)[0]
   assert.ok(hit&&hit.distance>1,q.id+' '+t.vista)
   if(q===casa)assert.ok(hit.point.y>cota(...q.ocultar[0])+5.9)
  }
 }
 console.log('Cancha de Riomar y Alameda Campestre · 11 vistas y 6 carros')
}

// Duville. Dos cuerpos de agua independientes y seis cámaras con
// origen en el terreno de cada zona, incluso al cambiar de celda.
{
 const q=red.norte.get('riomar-duville'),g=new T.Group()
 assert.equal(grupos.get(q.id).length,3)
 assert.equal(q.solidos.length,2)
 assert.equal(q.perspectivas.length,6)
 for(const p of q.solidos){
  let x=0,z=0
  for(let i=0;i<p.length;i+=2){x+=p[i];z+=p[i+1]}
  assert.ok(red.solidosNorte(2*x/p.length,2*z/p.length,.05,0))
 }
 for(let i=-6;i<=-5;i++)for(let j=-6;j<=-5;j++){
  const d=tallerUrbano(i,j,true)
  q.dibujar(d)
  g.add(d.terminar())
 }
 g.updateMatrixWorld(true)
 const pantallas=[]
 g.traverse(o=>{if(o.name==='Duville · celosía')pantallas.push(o)})
 assert.equal(pantallas.length,2)
 for(const o of pantallas)assert.equal(o.material.map.image.data.length,192*1024*4)
 const placa=g.getObjectByName('Duville · acero perforado')
 assert.equal(placa.material.map.image.data.length,512*128*4)
 for(const t of q.perspectivas){
  const [x,h,z]=t.ojo
  const dir=new T.Vector3(Math.sin(t.rumbo),-Math.tan(t.inclinacion),-Math.cos(t.rumbo)).normalize()
  const ojo=new T.Vector3(x,cota(...t.origen)+h,z)
  const r=new T.Raycaster(ojo,dir,.04,100)
  const hit=r.intersectObject(g,true)[0]
  assert.ok(hit&&hit.distance>1,q.id+' '+t.vista)
  if(t.vista==='placa'){
   const punto=placa.position.clone()
   punto.y+=.8
   const a=new T.Raycaster(ojo,punto.sub(ojo).normalize(),.04,32)
   assert.equal(a.intersectObject(g,true)[0].object,placa)
  }
 }
 console.log('Duville · tres torres, dos piscinas, seis puntos de vista y placa visible')
}

// La ubicación de la cámara sobre la 59B se conserva en coordenadas
// de mundo. Se cotejan las columnas de la cubierta de cada predio,
// incluso en la última huella que rebasa el recorte de la foto.
{
 const centros=[
  ['antares-59',516,596],['retranqueo-59',577,638],['franja-59',624,679],
  ['cubierta-ocre-59',902,996],['cinco-pisos-59',986,1053]
 ]
 const capa=new T.Group()
 for(const [clave,a,b] of centros){
  const q=red.norte.get('riomar-'+clave)
  const [f]=grupos.get(q.id),cols=[]
  for(let j=0;j<f.huella.length;j+=2){
   const x=f.huella[j]+1377.589,z=f.huella[j+1]+1299.17
   cols.push(500+348.879*(Math.atan2(z,x)-1.2991156))
  }
  assert.ok(Math.abs(Math.min(...cols)-a)<2&&Math.abs(Math.max(...cols)-b)<2,clave)
  for(let i=-7;i<=-6;i++){
   const d=tallerUrbano(i,-5,true)
   q.dibujar(d)
   const g=d.terminar()
   g.name=clave
   capa.add(g)
  }
 }
 capa.updateMatrixWorld(true)
 let vistas=0
 for(const [clave] of centros){
  const q=red.norte.get('riomar-'+clave)
  for(const v of q.perspectivas){
   const [x,h,z]=v.ojo
   const ojo=new T.Vector3(x,h+cota(...v.origen),z)
   const dir=new T.Vector3(Math.sin(v.rumbo),-Math.tan(v.inclinacion),-Math.cos(v.rumbo)).normalize()
   const r=new T.Raycaster(ojo,dir,.04,100)
   const hit=r.intersectObject(capa,true)[0]
   assert.ok(hit&&hit.distance>2,clave+' '+v.vista)
   assert.equal(hit.object.parent.name,clave)
   vistas++
  }
 }
 assert.equal(vistas,8)
}

// Los anexos se conservan como planta sin foto aunque ya tengan malla.
for(const id of ["buena-palm-acceso","buena-palm-cancha","buena-castellana-chaflan","buena-castellana-lindero","buena-vizcaya-anexo"]){
 const [b]=grupos.get(id),q=red.norte.get(id),[x,z]=q.ocultar[0]
 const ref=evidencia({id:'osm_-1004_'+b.osm,modelo:id})
 assert.equal(ref.nivel,'planta')
 assert.equal(ref.fotos.length,0)
 assert.ok(ref.ficha.endsWith('/'+b.osm))
 const d=tallerUrbano(Math.floor(x/256),Math.floor(z/256),true)
 q.dibujar(d)
 const g=d.terminar(),techo=g.getObjectByName('Azotea · '+b.osm)
 const pos=techo.geometry.attributes.position
 assert.equal(pos.count*2,b.huella.length)
 const v=new T.Vector3()
 for(let j=0;j<pos.count;j++){
  v.fromBufferAttribute(pos,j).add(techo.position)
  assert.ok(Math.hypot(v.x-b.huella[j*2],v.z-b.huella[j*2+1])<.001,id)
  assert.ok(techo.geometry.attributes.normal.getY(j)>.99)
 }
}
console.log('Cinco anexos de Buenavista · 20 vértices de cubierta y referencias de planta')

// Equus tiene planta cóncava. Comparar su color lineal con el del volumen lejano.
{
 const q=red.norte.get('villa-equus'),[x,z]=q.ocultar[0]
 const d=tallerUrbano(Math.floor(x/256),Math.floor(z/256),true)
 q.dibujar(d)
 const torre=d.terminar().getObjectByName('Contorno de Equus')
 const g=torre.geometry,c=g.attributes.color
 assert.ok(torre.material.vertexColors&&c.count===g.attributes.position.count)
 const marfil=new T.Color(0xf3f1eb)
 for(let i=0;i<c.count;i++)assert.ok(Math.hypot(c.getX(i)-marfil.r,c.getY(i)-marfil.g,c.getZ(i)-marfil.b)<.00001)
 g.computeBoundingBox()
 assert.ok(Math.abs(g.boundingBox.max.y-q.alturaJuego)<.001)
 assert.equal(q.pisosJuego,12)
}

{
 const q=red.norte.get('villa-bio-banus'),[X,Z]=q.ocultar[0]
 assert.deepEqual(q.perspectivas.map(t=>t.vista),['entrada','atrio','esquina','balcones','sala','corredera','hacia-49c','cocina','balcon-49c'])
 for(const fino of [false,true]){
  const d=tallerUrbano(Math.floor(X/256),Math.floor(Z/256),fino)
  q.dibujar(d)
  const g=d.terminar()
  g.updateMatrixWorld(true)
  for(const {ojo:[x,h,z],rumbo,inclinacion,vista} of q.perspectivas.slice(0,3)){
   const origen=new T.Vector3(x,cota(X,Z)+h,z)
   const r=new T.Vector3(Math.sin(rumbo),-Math.tan(inclinacion),-Math.cos(rumbo)).normalize()
   const impactos=new T.Raycaster(origen,r,.03,38).intersectObjects(g.children,false)
   assert.ok(impactos.length&&impactos[0].distance>1.92,'Bio Banús · '+vista)
   if(vista==='atrio'){
    const vertical=new T.Raycaster(origen,new T.Vector3(0,1,0),.03,60)
    assert.equal(vertical.intersectObjects(g.children,false).length,0,'Patio de luz abierto')
   }
  }
 }
}
console.log('Bio Banús · tres encuadres de acceso y patio de luz en dos niveles de detalle')

{
 let vertices=0
 for(const id of ['villa-huesca','villa-maria-isabel']){
  const q=red.norte.get(id)
  const d=tallerUrbano(-16,-5,true)
  q.dibujar(d)
  const g=d.terminar()
  for(const b of grupos.get(id)){
   const m=g.getObjectByName('Planta 49C · '+b.osm)
   const pos=m.geometry.attributes.position,v=new T.Vector3()
   assert.ok(pos.array.every(Number.isFinite)&&m.material.vertexColors)
   const h=b.osm===751899945?12.48:9.36
   for(let j=0;j<b.huella.length;j+=2){
    let error=Infinity
    for(let i=0;i<pos.count;i++){
     v.fromBufferAttribute(pos,i).add(m.position)
     if(Math.abs(v.y-m.position.y-h)<.001)error=Math.min(error,Math.hypot(v.x-b.huella[j],v.z-b.huella[j+1]))
    }
    assert.ok(error<.001,id+' · vértice de la cubierta '+j)
    vertices++
   }
   const ref=evidencia({id:'osm_-16005_'+b.osm,modelo:id})
   assert.equal(ref.nivel,'planta')
   assert.equal(ref.fotos.length,0)
  }
 }
 assert.equal(vertices,24)
 console.log('49C · dos conjuntos, tres plantas, 24 vértices de cubierta')
}

{
 const b=grupos.get('riomar-k58')[0]
 assert.equal(b.catastro,200604)
 const lejano=lotes(red.manzanas.get(-6005),true,true).find(q=>q.catastro===200604)
 assert.equal(lejano.tonoNorte,0xe2c5ad)
 assert.equal(lejano.pisosVisuales,11)
 assert.equal(lejano.h,34.32)
 const loft=red.norte.get('villa-loft-109')
 assert.deepEqual(loft.perspectivas.map(t=>t.vista),['portal','recibidor','cocina','salon'])
 const [casa]=grupos.get(loft.id)
 assert.equal(casa.osm,1244655646)
 for(const {ojo:[x,h,z]} of loft.perspectivas.slice(1))assert.ok(ocupa(casa.huella,x,z,0)&&h<loft.alturaJuego)
 console.log('K-58 · volumen de Catastro, loft de la 109 · tres vistas interiores')
}

{
 const gaia=red.norte.get('villa-torre-gaia')
 assert.equal(gaia.ocultar.length,4)
 for(const [x,z] of gaia.ocultar)assert.ok(red.solidosNorte(x,z,.15,0))
 const q=red.norte.get('riomar-messina'),[X,Z]=q.ocultar[0]
 const d=tallerUrbano(-6,-4,true)
 q.dibujar(d)
 const g=d.terminar(),piso=g.getObjectByName('Sala de Messina · piso')
 g.updateMatrixWorld(true)
 for(const clave of ['puertaX','puertaZ','tamPiso']){
  const a=piso.geometry.getAttribute(clave)
  assert.ok(a.count===4&&a.array.every(Number.isFinite))
 }
 const shader={...T.ShaderLib.lambert,uniforms:{}}
 piso.material.onBeforeCompile(shader)
 assert.ok(shader.fragmentShader.includes('claroP')&&shader.vertexShader.includes('puertaX')&&shader.uniforms.diaPulido)
 const toma=q.perspectivas.find(t=>t.vista==='sala')
 const {ojo:[x,h,z],campo,rumbo,inclinacion}=toma
 const cam=new T.PerspectiveCamera(campo,2,.03,160)
 cam.position.set(x,cota(X,Z)+h,z)
 cam.lookAt(x+Math.sin(rumbo),cam.position.y-Math.tan(inclinacion),z-Math.cos(rumbo))
 cam.updateMatrixWorld(true)
 const rayo=new T.Raycaster()
 for(const [u,v,objeto] of [[-.38,0,'Cristal claro'],[.24,0,'Cristal claro'],[0,-.8,piso.name]]){
  rayo.setFromCamera(new T.Vector2(u,v),cam)
  assert.equal(rayo.intersectObjects(g.children,false)[0]?.object.name,objeto)
 }
 const muestras=[[-4.847,2.408,-10.755,64,32],[-4.847,.032,-10.755,70,156],
  [-4.847,2.408,-13.521,175,43],[-4.847,.032,-13.521,175,136],
  [-3.44,2.222,-14.074,230,53],[-3.44,.801,-14.074,230,108],
  [-2.16,2.222,-14.074,278,44],[-2.16,.801,-14.074,278,114]]
 const errores=muestras.map(([u,y,v,i,j])=>{
  const C=Math.cos(-.431),S=Math.sin(-.431)
  const a=new T.Vector3(X+u*C+v*S,cota(X,Z)+22.28+y,Z-u*S+v*C).project(cam)
  return Math.hypot((a.x+1)*200-i,(1-a.y)*100-j)
 })
 const rms=Math.sqrt(errores.reduce((s,e)=>s+e*e,0)/errores.length)
 assert.ok(rms<3&&Math.max(...errores)<6)
 console.log('Messina · ocho esquinas de la sala y primer impacto en puerta, ventana y baldosa',rms)
}

{
 const q=red.norte.get('villa-maxxis')
 const mallas=[q,red.norte.get('villa-piamonti'),red.norte.get('villa-brizza')].map(modelo=>{
  const d=tallerUrbano(-15,-4,true)
  modelo.dibujar(d)
  const g=d.terminar()
  g.updateMatrixWorld(true)
  return g
 })
 const rayo=new T.Raycaster()
 function distancias(vista,u=0){
  const t=q.perspectivas.find(t=>t.vista===vista)
  const [x,h,z]=t.ojo,y=cota(...t.origen)+h
  const cam=new T.PerspectiveCamera(t.campo,4/3,.05,180)
  cam.position.set(x,y,z)
  cam.lookAt(x+Math.sin(t.rumbo),y-Math.tan(t.inclinacion),z-Math.cos(t.rumbo))
  cam.updateMatrixWorld(true)
  rayo.setFromCamera(new T.Vector2(u,0),cam)
  return mallas.map(g=>rayo.intersectObjects(g.children,false)[0]?.distance??Infinity)
 }
 const [a,b,c]=distancias('brizza')
 assert.ok(a>15&&a<20&&b>a&&c>a)
 const [izq,pi]=distancias('brizza',-.29)
 assert.ok(pi<izq&&pi>10&&pi<16)
 assert.ok(distancias('brizza',.6)[2]<3)
 const garaje=distancias('garaje')[0],ventana=distancias('ventanas')[0]
 assert.ok(garaje>16&&garaje<24&&ventana>7&&ventana<10)
 const hotel=red.norte.get('riomar-american-golf')
 for(const v of ['sala','farol','salon','billar'])assert.ok(hotel.perspectivas.some(t=>t.vista===v))
 console.log('Maxxis · eje desde Brizza, interior del garaje y ventanas en metros',a,garaje,ventana)
}

{
 const q=red.norte.get('riomar-azalea')
 const t=q.perspectivas.find(t=>t.vista==='balcon')
 const d=tallerUrbano(-9,-8,true)
 q.dibujar(d)
 const g=d.terminar()
 g.updateMatrixWorld(true)
 const [x,h,z]=t.ojo,y=cota(...t.origen)+h
 const cam=new T.PerspectiveCamera(t.campo,4/3,.05,180)
 cam.position.set(x,y,z)
 cam.lookAt(x+Math.sin(t.rumbo),y-Math.tan(t.inclinacion),z-Math.cos(t.rumbo))
 cam.updateMatrixWorld(true)
 const rayo=new T.Raycaster()
 for(const [u,v,nombre,min,max] of [[-.6,0,'Cristal claro',5,6],[0,0,'Cristal claro',4,4.5],[.36,-.8,'Sala de Azalea · piso',2,3]]){
  rayo.setFromCamera(new T.Vector2(u,v),cam)
  const golpe=rayo.intersectObjects(g.children,false)[0]
  assert.equal(golpe.object.name,nombre)
  assert.ok(golpe.distance>min&&golpe.distance<max)
 }
 assert.ok(red.norte.get('villa-106-ventanales').perspectivas.some(t=>t.vista==='centro'))
 console.log('Azalea · vidrio del mirador, corredera y piso de la sala')
}

{
 const q=red.norte.get('villa-sunset-100'),casa=red.norte.get('villa-100-tejadillo')
 const t=q.perspectivas.find(v=>v.vista==='ventanal')
 const [x,h,z]=t.ojo,y=cota(...t.origen)+h
 const origen=new T.Vector3(x,y,z),rumbo=new T.Vector3(Math.sin(t.rumbo),-Math.tan(t.inclinacion),-Math.cos(t.rumbo)).normalize()
 const rayo=new T.Raycaster(origen,rumbo,.01,60)
 function corte(modelo){
  const [x,z]=modelo.ocultar[0]
  const d=tallerUrbano(Math.floor(x/256),Math.floor(z/256),true)
  modelo.dibujar(d)
  const g=d.terminar()
  g.updateMatrixWorld(true)
  return rayo.intersectObjects(g.children,false)[0]
 }
 const vidrio=corte(q),alero=corte(casa)
 assert.equal(vidrio.object.name,'Cristal claro')
 assert.ok(vidrio.distance>1&&vidrio.distance<2)
 assert.ok(alero.distance>27&&alero.distance<30)
 console.log('Desde Sunset 100 · cristal y casa de enfrente',vidrio.distance,alero.distance)
}

{
 const casa=red.norte.get('villa-valentina')
 assert.equal(casa.ocultar.length,2)
 for(const [x,z] of casa.ocultar)assert.ok(red.solidosNorte(x,z,.2,0))
 const d=tallerUrbano(-16,-5,true)
 casa.dibujar(d)
 const g=d.terminar(),p=g.getObjectByName('Baldosas de patio')
 assert.equal(p.count,2)
 const calle=tallerUrbano(-16,-5,true)
 calle.orientar(-3854.3,-1081.1,Math.PI)
 calle.adoquin(0,0,3.63,4.55,0xc98c63,.2)
 const otro=calle.terminar().getObjectByName('Adoquines')
 assert.notEqual(p.material.customProgramCacheKey(),otro.material.customProgramCacheKey())
 for(const [suelo,cuadro] of [[p,true],[otro,false]]){
  const sh={...T.ShaderLib.lambert,uniforms:{}}
  suelo.material.onBeforeCompile(sh)
  assert.ok(sh.vertexShader.includes('limitePatio')&&sh.fragmentShader.includes('juntaB'))
  assert.equal(sh.fragmentShader.includes('vec2(.302,.302)'),cuadro)
  assert.equal(sh.fragmentShader.includes('mod(floor(uvB.y)'),!cuadro)
 }
 const vecino=tallerUrbano(-15,-5,true)
 casa.dibujar(vecino)
 const a=vecino.terminar()
 assert.equal(a.getObjectByName('Baldosas de patio'),undefined)
 const t=casa.perspectivas.find(v=>v.vista==='porton')
 const [x,h,z]=t.ojo
 const r=new T.Raycaster(new T.Vector3(x,h+cota(...t.origen),z),
  new T.Vector3(Math.sin(t.rumbo),-Math.tan(t.inclinacion),-Math.cos(t.rumbo)).normalize())
 g.updateMatrixWorld(true)
 a.updateMatrixWorld(true)
 const golpe=r.intersectObjects([...g.children,...a.children],false)[0]
 assert.ok(golpe.distance>7.8&&golpe.distance<8.35)
 console.log('Villa Valentina · dos casas, portón y dos paños de baldosas',golpe.distance)
}

import {puntoEncanto} from '../../../dist/barranquilla/rioEncantoPatio.js'
import {vasoEncanto} from '../../../dist/barranquilla/rioAnexosEncanto.js'
{
 const q=red.norte.get('riomar-encanto-piscina')
 const suelo=red.suelos.get(-9006).find(s=>s.osm===1002762020)
 assert.equal(suelo.tipo,9)
 assert.equal(vasoEncanto.length*2+2,suelo.p.length)
 for(const [i,[u,v]] of vasoEncanto.entries()){
  const [x,z]=puntoEncanto(u,v)
  assert.ok(Math.hypot(x-suelo.p[2*i],z-suelo.p[2*i+1])<.001)
 }
 const y=cota(-2271,-1374)
 for(let i=0;i<=25;i++)for(let j=0;j<=15;j++)
  assert.ok(Math.abs(cota(...puntoEncanto(i*25.6/25-11.2,j*14.72/15-6.56))-y)<.002)
 for(const detalle of [false,true]){
  const d=tallerUrbano(-9,-6,detalle)
  q.dibujar(d)
  const g=d.terminar()
  g.updateMatrixWorld(true)
  for(const t of q.perspectivas){
   const [x,h,z]=t.ojo
   const dir=new T.Vector3(Math.sin(t.rumbo),-Math.tan(t.inclinacion),-Math.cos(t.rumbo)).normalize()
   const r=new T.Raycaster(new T.Vector3(x,y+h,z),dir,.01,45)
   const hit=r.intersectObjects(g.children,false)[0]
   if(t.vista==='alero'){
    assert.ok(hit.distance>8&&hit.distance<9.5)
   }else{
    assert.equal(hit.object.name,detalle?'Piso de galería':'El Encanto · espejo de agua')
    assert.ok(ocupa(suelo.p,hit.point.x,hit.point.z,0))
    if(detalle)assert.equal(hit.object.material.customProgramCacheKey(),'piscina-norte-1')
   }
  }
 }
 console.log('El Encanto · quince vértices, 416 cotas de andén y seis vistas')
}

// Perspectivas a dos escalas de Palm Avenue. El testero debe quedar
// visible desde la franja del Crowne Plaza, sin cruzar el patio de la 99.
{
 const torre=red.norte.get('buena-palm-avenue')
 const sector=new T.Group()
 for(let i=-12;i<=-11;i++)for(let j=-8;j<=-7;j++){
  const g=red.sectores.crear(i,j,true)
  if(g)sector.add(g)
 }
 sector.updateMatrixWorld(true)
 let impactos=0
 for(const nombre of ['ventanas','desde-santillana']){
  const t=torre.perspectivas.find(v=>v.vista===nombre)
  const [x,h,z]=t.ojo
  assert.ok(!red.sectores.bloqueo(x,z,.61,0,'pie'))
  for(const aspecto of [16/9,390/844]){
   const campo=Math.max(t.campo+12*Math.max(0,1-aspecto),Math.min(105,360/Math.PI*Math.atan(t.encuadre/aspecto)))
   const cam=new T.PerspectiveCamera(campo,aspecto,.03,250)
   cam.position.set(x,h+cota(...t.origen),z)
   cam.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
   cam.updateMatrixWorld(true)
   const r=new T.Raycaster()
   for(const u of [-.28,0,.28]){
    r.setFromCamera(new T.Vector2(u,0),cam)
    const golpe=r.intersectObject(sector,true)[0]
    const [X,Z]=torre.ocultar[nombre==='ventanas'||u<0?1:0]
    assert.ok(Math.hypot(golpe.point.x-X,golpe.point.z-Z)<20.3)
    if(nombre==='ventanas'){
     assert.ok(Math.abs(golpe.point.x+2963.8)<.26)
     if(!u)assert.equal(golpe.object.name,'Pisos de vivienda')
    }else assert.ok(golpe.distance>70&&golpe.distance<125)
    impactos++
   }
  }
 }
 console.log('Palm Avenue · testero y volumen de ambas torres en horizontal y vertical',impactos)
}

// Foto de la obra terminada de The Point y vistas del alojamiento vecino.
{
 const modelos=['villa-apartaestudios','villa-the-point','villa-96a-terraza','villa-96a-teja-clara'].map(id=>red.norte.get(id))
 const calle=new T.Group()
 for(let i=-13;i<=-12;i++)for(const q of modelos){
  const d=tallerUrbano(i,-5,true)
  q.dibujar(d)
  const g=d.terminar()
  g.name=q.id
  calle.add(g)
 }
 calle.updateMatrixWorld(true)
 const pared=calle.getObjectByName('Apartaestudios · mosaico')
 assert.equal(pared.geometry.attributes.position.count,16)
 assert.ok(pared.geometry.attributes.normal.array.every(Number.isFinite))
 let n=0
 for(const [i,id,muestras] of [
  [0,'lateral',[[174,175,3],[224,173,3],[256,185,3],[232,221,0],[410,221,0,'Arcos rebajados'],
   [500,402,0,'Apartaestudios · pisos de arcilla'],[692,398,0,'Apartaestudios · pisos de arcilla'],
   [635,218,0],[720,106,0]].map(([u,v,i,n])=>[u/384-1,1-v/256,i,n])],
  [3,'alero',[[0,0,3,'Tejados']]],
  [0,'jardin',[[0,0,0],[.4,-.52,0]]],
  [0,'garaje',[[0,0,0],[.78,.17,1]]],
  [0,'mosaico',[[-.4,.17,0,'Apartaestudios · mosaico'],[0,-.52,0,'Piso de galería'],[.4,.47,1]]],
  [1,'vuelo',[[0,0,1],[0,-.7,2],[-.78,-.7,0]]],
  [2,'terraza',[[0,0,2],[-.4,0,0,'Pisos de vivienda'],[-.78,0,0,'Piso de galería'],[.4,0,1]]]
 ]){
  const t=modelos[i].perspectivas.find(v=>v.vista===id)
  const cam=new T.PerspectiveCamera(t.campo,id==='vuelo'?563/1000:id==='lateral'?1.5:4/3,.04,140)
  const [x,h,z]=t.ojo
  cam.position.set(x,cota(...t.origen)+h,z)
  cam.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
  cam.updateMatrixWorld(true)
  for(const [u,v,k,nombre] of muestras){
   const r=new T.Raycaster()
   r.setFromCamera(new T.Vector2(u,v),cam)
   const golpe=r.intersectObject(calle,true)[0]
   assert.equal(golpe.object.parent.name,modelos[k].id,id)
   if(nombre)assert.equal(golpe.object.name,nombre)
   if(nombre==='Piso de galería')assert.equal(golpe.object.material.customProgramCacheKey(),'piscina-norte-1')
   n++
  }
 }
 const paño=calle.getObjectByName('Apartaestudios · pisos de arcilla')
 assert.equal(paño.geometry.index.count,18)
 assert.equal(paño.material.customProgramCacheKey(),'acceso-arcilla-1')
 const terra={...T.ShaderLib.lambert,uniforms:{}}
 paño.material.onBeforeCompile(terra)
 assert.ok(terra.fragmentShader.includes('float faseA=mod(piezaA.x-piezaA.y,4.)'))
 // Cada cuadrado del retículo, incluso con índices negativos, pertenece
 // a un único ladrillo de dos celdas adyacentes, sin grietas ni solapes.
 const baldosas=new Map()
 for(let x=-24;x<24;x++)for(let y=-24;y<24;y++){
  const fase=((x-y)%4+4)%4
  const a=fase<2?x-fase:x,b=fase<2?y:y-(3-fase)
  const id=a+','+b
  const grupo=baldosas.get(id)||[]
  grupo.push([x,y])
  baldosas.set(id,grupo)
 }
 for(const grupo of baldosas.values()){
  const [[x,y],[u,v]=[]]=grupo
  if(Math.max(Math.abs(x),Math.abs(y))>=23)continue
  assert.equal(grupo.length,2)
  assert.equal(Math.abs(x-u)+Math.abs(y-v),1)
 }
 console.log('Calle 96A · jardín, terraza, patio derecho y casa colindante en siete vistas',n)
}

// Desde ambas rectas y desde el interior de la curva de Cujavante.
{
 const vistas=[['villa-cujavante','eje'],['villa-pista-patio','terraza'],['villa-pista-blanca','costado'],['villa-recta-gris','jardin'],['villa-park-tribuna','retornos'],['villa-petropolis','alero']]
 const entorno=new T.Group()
 for(const [id] of vistas){
  const q=red.norte.get(id)
  for(let i=-14;i<=-13;i++)for(let j=-6;j<=-5;j++){
   const d=tallerUrbano(i,j,true)
   q.dibujar(d)
   const g=d.terminar()
   g.name=id
   entorno.add(g)
  }
 }
 entorno.updateMatrixWorld(true)
 let n=0
 for(const [id,vista] of vistas){
  const t=red.norte.get(id).perspectivas.find(o=>o.vista===vista)
  const [x,h,z]=t.ojo
  const cam=new T.PerspectiveCamera(t.campo,16/9,.03,250)
  cam.position.set(x,cota(...t.origen)+h,z)
  cam.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
  cam.updateMatrixWorld(true)
  const r=new T.Raycaster()
  r.setFromCamera(new T.Vector2(0,0),cam)
  const g=r.intersectObject(entorno,true)[0]
  assert.equal(g.object.parent.name,id,vista)
  assert.ok(g.distance>2&&g.distance<128)
  n++
 }
 console.log('Pista, piscina, Park 100 y Petrópolis · cámaras de detalle',n)
}

// Vista de la 96A y línea de visión entre las dos torres de Bosques del Norte.
{
 let muestras=0
 for(const [i0,i1,j,ids] of [
  [-13,-12,-5,['villa-51-cubierta','villa-96a-retiro','villa-96a-75','villa-96a-91','villa-96a-51b','villa-51-interior','villa-51b-baja','villa-51b-par','villa-51-retorno','villa-the-point','villa-96a-terraza']],
  [-10,-10,-6,['riomar-pietra-bianca','riomar-obra-bosques']]
 ]){
  const grupo=new T.Group()
  for(const id of ids)for(let i=i0;i<=i1;i++){
   const d=tallerUrbano(i,j,true)
   red.norte.get(id).dibujar(d)
   const g=d.terminar()
   g.name=id
   grupo.add(g)
  }
  grupo.updateMatrixWorld(true)
  if(i0===-13){
   const cubierta=grupo.getObjectByName('Retorno de la 51 · cubierta gris')
   assert.equal(cubierta.material.vertexColors,true)
   const {normal,color,position}=cubierta.geometry.attributes
   assert.equal(position.count,color.count)
   assert.ok(normal.array.every(Number.isFinite))
   assert.ok(color.count>2000)
  }
  for(const id of ids){
   const q=red.norte.get(id)
   const llegada={vista:'inicio',ojo:[q.x,1.63,q.z],origen:[q.x,q.z],rumbo:q.a,inclinacion:q.elevacion,campo:57}
   for(const t of [llegada,...q.perspectivas]){
    const cam=new T.PerspectiveCamera(t.campo,t.vista==='vuelo'?563/1000:4/3,.03,280)
    const [x,h,z]=t.ojo
    cam.position.set(x,h+cota(...t.origen),z)
    cam.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
    cam.updateMatrixWorld(true)
    const lineas=[[0,0,id]]
    if(t.vista==='vuelo')lineas.push([-.94,-.30,'villa-51-cubierta'])
    if(t.vista==='doble')lineas.push([-.24,0,'riomar-pietra-bianca'],[.16,0,id])
    for(const [u,v,objetivo] of lineas){
     const r=new T.Raycaster()
     r.setFromCamera(new T.Vector2(u,v),cam)
     const golpe=r.intersectObject(grupo,true)[0]
     assert.equal(golpe.object.parent.name,objetivo,t.vista)
     if(t.vista==='laminas'||t.vista==='vuelo'&&u<0)assert.equal(golpe.object.name,'Retorno de la 51 · cubierta gris')
     assert.ok(golpe.distance>3&&golpe.distance<150)
     muestras++
    }
   }
  }
 }
 console.log('Retorno de la 51 y torres desde las canchas de Bosques del Norte',muestras)
}

// Dos galerías del mismo edificio y el paño claro al fondo de la 49D.
{
 const ids=['villa-la-rebeca','villa-fondo-rebeca']
 const cuadra=new T.Group()
 for(const id of ids)for(let j=-5;j<=-4;j++){
  const d=tallerUrbano(-13,j,true)
  red.norte.get(id).dibujar(d)
  const g=d.terminar()
  g.name=id
  cuadra.add(g)
 }
 cuadra.updateMatrixWorld(true)
 const piso=cuadra.getObjectByName('La Rebeca · terrazo')
 assert.equal(piso.material.customProgramCacheKey(),'pulido-terrazo-qv-1')
 assert.equal(piso.material.defines.QV_TERRAZO,1)
 const shader={uniforms:{},vertexShader:T.ShaderLib.lambert.vertexShader,fragmentShader:T.ShaderLib.lambert.fragmentShader}
 piso.material.onBeforeCompile(shader)
 assert.ok(shader.fragmentShader.includes('float piedraT='))
 const isla=cuadra.getObjectByName('La Rebeca · separador de la 49D')
 assert.ok(isla.geometry.attributes.normal.array.every(Number.isFinite))
 const color=isla.geometry.attributes.color
 assert.equal(color.count,isla.geometry.attributes.position.count)
 const puntos=[
  ['foto',[[0,0,0],[.55,.35,0],[-.55,0,0]]],
  ['retorno',[[.19,-.08,1],[.26,-.08,0],[-.19,-.43,0,'La Rebeca · separador de la 49D']]],
  ['jardin',[[0,0,0]]],['sala',[[0,-.43,0,'La Rebeca · terrazo'],[.19,0,0]]],
  ['ventanal',[[0,0,0,'Cristal claro'],[0,-.43,0,'La Rebeca · terrazo']]],
  ['arco',[[-.19,0,0]]],['costado',[[0,0,1],[.19,0,0]]]
 ]
 let n=0
 for(const [id,muestras] of puntos){
  const q=red.norte.get(ids[id==='costado'?1:0])
  const t=q.perspectivas.find(v=>v.vista===id)
  const [x,h,z]=t.ojo
  const cam=new T.PerspectiveCamera(t.campo,4/3,.03,180)
  cam.position.set(x,h+cota(...t.origen),z)
  cam.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
  cam.updateMatrixWorld(true)
  for(const [u,v,i,material] of muestras){
   const ray=new T.Raycaster()
   ray.setFromCamera(new T.Vector2(u,v),cam)
   const a=ray.intersectObject(cuadra,true)[0]
   assert.equal(a.object.parent.name,ids[i],id)
   assert.ok(a.distance>1.5&&a.distance<72,id)
   if(material)assert.equal(a.object.name,material,id)
   n++
  }
 }
 console.log('La Rebeca · separador, torre, vecino y sala en siete ángulos',n)
}

// Vista desde el remate de Vizcaya. Foto de Mercad de 979 × 734.
{
 const q=conjuntos99.find(t=>t.id==='buena-vizcaya'),hilera=conjuntos99.find(t=>t.id==='buena-vizcaya-hilera')
 const d=tallerUrbano(-14,-6,true)
 q.dibujar(d)
 const g=d.terminar()
 g.updateMatrixWorld(true)
 const t=hilera.perspectivas[0],cam=new T.PerspectiveCamera(t.campo,979/734,.03,170)
 const [x,h,z]=t.ojo
 cam.position.set(x,h+cota(...t.origen),z)
 cam.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
 cam.updateMatrixWorld()
 assert.deepEqual(hilera.perspectivas.map(t=>t.vista),['remate','retorno'])
 for(const [u,v,l,n] of [[100,428,49.70,'Cerramientos y mobiliario'],[420,466,24.81,'Parqueo · pintura'],
  [228,364,54.34,'Copas y esculturas'],[574,303,19.07,'Arcos rebajados'],[458,340,26.37,'Arcos rebajados']]){
  const r=new T.Raycaster()
  r.setFromCamera({x:u/979*2-1,y:1-v/734*2},cam)
  const a=r.intersectObject(g,true)[0]
  assert.equal(a?.object.name,n)
  assert.ok(Math.abs(a.distance-l)<.21,'Vizcaya · profundidad de '+n)
 }
}

// La misma perspectiva debe mostrar los otros cuatro predios y no solo la casa.
{
 const ids=['villa-vecina-74','villa-baskonia','villa-fenix','villa-the-point',
  'villa-50-medianera','villa-50-retiro','villa-50-102','villa-50-116','villa-50-hilera',
  'villa-98-anden','villa-50-patio','villa-50-angulo','villa-98-corta','villa-51-cubierta',
  'villa-96a-terraza','villa-vecina-fenix','villa-forest-hills']
 const g=new T.Group()
 for(const id of ids)for(const i of [-13,-12]){
  const d=tallerUrbano(i,-5,true)
  red.norte.get(id).dibujar(d)
  const h=d.terminar()
  h.name=id
  g.add(h)
 }
 g.updateMatrixWorld(true)
 function camara(t,aspecto){
  const cam=new T.PerspectiveCamera(t.campo,aspecto,.03,180)
  const [x,h,z]=t.ojo
  cam.position.set(x,cota(...t.origen)+h,z)
  cam.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
  cam.updateMatrixWorld()
  return cam
 }
 function toca(cam,x,y,id){
  const r=new T.Raycaster()
  r.setFromCamera({x,y},cam)
  const h=r.intersectObject(g,true)[0]
  assert.equal(h?.object.parent.name,id,'Vista tapada · '+id+' en '+[x,y])
  assert.ok(h.distance>1.75&&h.distance<120)
 }
 const archivo=red.norte.get(ids[0]).perspectivas.find(t=>t.vista==='archivo')
 const cam=camara(archivo,1000/563)
 const muestras=[[100,70,1],[310,84,2],[500,156,0],[389,252,0],[507,262,0],[675,260,0],
  [793,91,3],[844,92,3],[874,119,3],[917,59,3],[838,226,4],[916,307,4],[976,189,4]]
 for(const [u,v,j] of muestras)toca(cam,u/500-1,1-v/281.5,ids[j])
 for(const id of ids.slice(4,13)){
  const q=red.norte.get(id)
  const inicial={campo:59,origen:[q.x,q.z],ojo:[q.x,1.65,q.z],rumbo:q.a,inclinacion:q.elevacion}
  for(const t of [inicial,...q.perspectivas])toca(camara(t,16/9),0,0,id)
 }
 const t=red.norte.get(ids[3]).perspectivas.find(v=>v.vista==='posterior')
 toca(camara(t,9/16),0,0,ids[3])
 console.log('Carrera 50 · cinco predios en la vista de archivo y 19 vistas individuales')
}

{
 const q=red.norte.get('villa-sunset-view')
 assert.deepEqual(q.perspectivas.map(t=>t.vista),['patio','piscina','puente','ventanas','sala-view','terraza-view','cocina-view','porteria','marquesina','patio-dia','juegos','gimnasio'])
 for(const detalle of [false,true]){
  const d=tallerUrbano(-14,-5,detalle)
  q.dibujar(d)
  const g=d.terminar()
  g.updateMatrixWorld(true)
  for(const t of q.perspectivas){
   const foto=t.vista==='piscina',a=foto?225/500:4/3
   const cam=new T.PerspectiveCamera(t.campo+12*Math.max(0,1-a),a,.04,125)
   const [x,y,z]=t.ojo
   cam.position.set(x,cota(...t.origen)+y,z)
   cam.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
   cam.updateMatrixWorld()
   const puntos=foto?[[112.5,250],[95,446],[101,397],[131,320],[134,331],[186,435]]:[[112.5,250]]
   for(const [u,v] of puntos){
    const r=new T.Raycaster()
    r.setFromCamera({x:u/112.5-1,y:1-v/250},cam)
    const hit=r.intersectObject(g,true)[0]
    assert.ok(hit?.distance>1.2,q.id+' · '+t.vista)
    if(foto&&v===397&&detalle)assert.ok(hit.object.name.startsWith('Cristal'))
    if(foto&&v>300&&v!==397||t.vista==='puente'){
     assert.ok(red.solidosNorte(hit.point.x,hit.point.z,.02,0))
     if(detalle){
      assert.equal(hit.object.name,'Piso de galería')
      assert.equal(hit.object.material.customProgramCacheKey(),'piscina-norte-1')
      assert.ok(Math.abs(hit.point.y-(cota(...t.origen)+3.92))<.01)
     }
    }
   }
  }
 }
 console.log('Sunset View · dos vasos, cristal de la pasarela y bandas del patio')
}

// La galería no debe ocultar los paños de la esquina de Barú que se ven desde la 53.
{
 const q=red.norte.get('riomar-terraza-90'),b=red.norte.get('riomar-baru')
 const g=new T.Group()
 for(const t of [q,b]){
  const d=tallerUrbano(-9,-5,true)
  t.dibujar(d)
  const h=d.terminar()
  h.name=t.id
  g.add(h)
 }
 g.updateMatrixWorld(true)
 const t=q.perspectivas.find(v=>v.vista==='con-baru')
 const cam=new T.PerspectiveCamera(t.campo,640/462,.03,170)
 const [x,h,z]=t.ojo
 cam.position.set(x,cota(...t.origen)+h,z)
 cam.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
 cam.updateMatrixWorld()
 for(const [u,v,id] of [[369,54,b.id],[457,65,b.id],[459,177,b.id],[461,275,b.id],[220,235,q.id]]){
  const r=new T.Raycaster()
  r.setFromCamera({x:u/320-1,y:1-v/231},cam)
  const hit=r.intersectObject(g,true)[0]
  assert.equal(hit?.object.parent.name,id,'Carrera 53 · '+[u,v])
 }
}

// Las Gaviotas · los diez puntos se miden en el encuadre original de la cocina.
{
 const q=red.norte.get('villa-gaviotas-49c')
 const marcas=[[7.035,1.079,-13.719,338,247],[8.945,1.166,-13.451,633,252],[8.947,1.822,-13.478,625,137],[8.94,2.232,-13.452,636,64],[7.043,2.017,-13.809,343,115],[6.013,2.121,-13.651,235,102],[6.013,2.121,-12.596,93,93],[5.972,1.071,-12.67,107,265],[6.304,1.06,-13.507,246,246],[8.451,1.065,-13.487,545,269]]
 const giro=Math.atan2(-2.5,5.1),C=Math.cos(giro),S=Math.sin(giro)
 const base=cota(-3423.8,-980.4)
 for(const detalle of [false,true]){
  const d=tallerUrbano(-14,-4,detalle)
  q.dibujar(d)
  const g=d.terminar()
  g.updateMatrixWorld(true)
  for(const t of q.perspectivas){
   const cocina=t.vista==='cocina'
   const cam=new T.PerspectiveCamera(t.campo,cocina?790/400:4/3,.04,150)
   const [x,y,z]=t.ojo
   cam.position.set(x,base+y,z)
   cam.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
   cam.updateMatrixWorld()
   const r=new T.Raycaster()
   r.setFromCamera({x:0,y:0},cam)
   const hit=r.intersectObject(g,true).find(t=>!t.object.material.transparent)
   assert.ok(hit?.distance>1.1,t.vista+' · cámara')
   if(t.vista==='terraza')assert.ok(hit.distance>3.8,'Muro delante de la corredera')
   if(!cocina)continue
   let suma=0
   for(const [u,h,v,a,b] of marcas){
    const p=new T.Vector3(-3431.9+C*u+S*v,base+h,-974.3-S*u+C*v).project(cam)
    suma+=((p.x+1)*395-a)**2+((1-p.y)*200-b)**2
   }
   const error=Math.sqrt(suma/marcas.length)
   assert.ok(error<8.1,'Error de proyección · '+error)
  }
 }
 console.log('Villa Santos · vano de la terraza y cocina, diez puntos en dos calidades')
}

// Foto 28 de la casa bifamiliar. La baranda queda en primer plano.
// Ambos frentes opuestos deben ser visibles a través de la abertura.
{
 const ids=['villa-102-buhardillas','villa-102-palmas','villa-102-retiro']
 const t=red.norte.get(ids[0]).perspectivas.find(q=>q.vista==='buhardilla')
 for(const detalle of [true,false]){
  const g=new T.Group()
  for(const id of ids){
   const d=tallerUrbano(-15,-6,detalle)
   red.norte.get(id).dibujar(d)
   const h=d.terminar()
   h.name=id
   g.add(h)
  }
  g.updateMatrixWorld(true)
  const angulo=Math.max(t.campo,Math.min(105,360/Math.PI*Math.atan(t.encuadre*.75)))
  const cam=new T.PerspectiveCamera(angulo,4/3,.04,150)
  const [x,y,z]=t.ojo
  cam.position.set(x,cota(...t.origen)+y,z)
  cam.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
  cam.updateMatrixWorld()
  for(const [u,v,i] of [[485,331,2],[543,334,2],[690,344,1],[768,373,1],[500,495,0]]){
   const r=new T.Raycaster()
   r.setFromCamera({x:u/500-1,y:1-v/375},cam)
   assert.equal(r.intersectObject(g,true)[0]?.object.parent.name,ids[i],'Desde la buhardilla · '+[u,v])
  }
 }
 const jardin=red.norte.get('villa-nenane-49c')
 const d=tallerUrbano(-14,-4,true)
 jardin.dibujar(d)
 const g=d.terminar()
 g.updateMatrixWorld(true)
 for(const t of jardin.perspectivas.slice(1)){
  const [x,h,z]=t.ojo
  const cam=new T.PerspectiveCamera(t.campo,1.5,.035,40)
  cam.position.set(x,cota(...t.origen)+h,z)
  cam.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
  cam.updateMatrixWorld()
  const r=new T.Raycaster()
  r.setFromCamera({x:0,y:0},cam)
  const hits=r.intersectObject(g,true)
  assert.ok(hits[0]?.distance>1.5,'Cámara obstruida · '+t.vista)
  if(t.vista==='espejo'){
   assert.ok(hits[0].object.material.transparent)
   assert.ok(hits.find(h=>!h.object.material.transparent).distance>4.5)
  }
 }
 console.log('Calle 102 y carrera 49C · fotos opuestas, espejo y aula')
}

// La hoja se abre hacia un corredor. El vano alto permite ver la calle.
{
 const q=red.norte.get('villa-fundanat')
 const d=tallerUrbano(-14,-4,true)
 q.dibujar(d)
 const g=d.terminar()
 g.updateMatrixWorld(true)
 const puerta=[[-0.547,3.58,6.948,0,28],[0.468,3.58,6.948,192,34],[1.565,3.58,6.948,397,35],[0.468,2.35,6.948,191,235],[1.955,2.356,6.924,476,255],[1.56,2.356,6.924,399,236],[1.951,2.771,6.924,477,183]]
 const ventana=[[-2.214,3.674,9.031,190,184],[-2.214,4.966,9.031,185,37],[-2.899,3.674,9.031,239,189],[-3.591,3.674,9.031,293,197],[-4.291,3.674,9.031,368,204],[-4.973,3.674,9.031,451,218],[-2.799,3.673,8.43,191,206],[-4.838,3.673,8.43,427,249],[-3.325,3.457,6.67,133,315]]
 const a=Math.atan2(-2.8,10.9),C=Math.cos(a),S=Math.sin(a)
 for(const t of q.perspectivas){
  const cam=new T.PerspectiveCamera(t.campo,4/3,.031,100)
  const [x,y,z]=t.ojo,h=cota(...t.origen)
  cam.position.set(x,h+y,z)
  cam.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
  cam.updateMatrixWorld()
  const r=new T.Raycaster()
  r.setFromCamera({x:0,y:0},cam)
  const hits=r.intersectObject(g,true)
  if(t.vista==='ventanal'){
   assert.ok(hits[0]?.object.material.transparent)
   assert.ok(!hits.some(o=>!o.object.material.transparent&&o.distance<4.5))
  }else assert.ok(hits[0]?.distance>1,'Fundanat · '+t.vista)
  const vano=t.vista==='umbral'
  if(!vano&&t.vista!=='ventanal')continue
  const puntos=vano?puerta:ventana
  let error=0
  for(const [u,m,v,i,j] of puntos){
   const p=new T.Vector3(-3387.1+C*u+S*v,h+m,-967.9-S*u+C*v).project(cam)
   error+=((p.x+1)*250-i)**2+((1-p.y)*187.5-j)**2
  }
  const rms=Math.sqrt(error/puntos.length)
  assert.ok(rms<(vano?12.15:18.6),t.vista+' · '+rms)
  if(vano)assert.ok(hits[0].distance>16)
 }
 console.log('Fundanat · puerta atravesada y ventanal, dieciséis puntos de referencia')
}

// En la llegada a Palmetto se dibujan juntos el cerco de la manzana
// y el portal especial. Probar el portal aislado no detecta una reja doble.
{
 const q=red.norte.get('buena-palmetto'),r=red.residencias.get('residencia-521570725')
 assert.ok(r.accesoPropio&&Math.hypot(r.x-q.x,r.z-q.z)<.01)
 const x=-2886,z=-1902.9
 const i=Math.floor(x/256),j=Math.floor(z/256)
 const conjunto=red.sectores.crear(i,j,true)
 conjunto.updateMatrixWorld(true)
 const cuerpos=conjunto.children.filter(m=>m.isInstancedMesh)
 const desde=new T.Vector3(q.x,cota(q.x,q.z)+1.65,q.z)
 let n=0
 for(const m of conjunto.children){
  if(!['Paños de fachada','Nombres de los parques y conjuntos'].includes(m.name))continue
  const p=m.geometry.attributes.position
  for(let a=0;a<p.count;a+=4){
   const centro=new T.Vector3().fromBufferAttribute(p,a).lerp(new T.Vector3().fromBufferAttribute(p,a+2),.5)
   if(Math.hypot(centro.x-x,centro.z-z)>12)continue
   const d=centro.clone().sub(desde),l=d.length()
   const choque=new T.Raycaster(desde,d.normalize(),.05,l-.005).intersectObjects(cuerpos,false)[0]
   assert.ok(!choque,'Palmetto · portería tapada a '+choque?.distance)
   n++
  }
 }
 assert.equal(n,2)
}

// La foto del tramo de la 46 se compara en 1000 por 563 píxeles.
// No se usa la posición aparente de los árboles para inferir la parcela.
{
 const q=red.norte.get('villa-46-bloque-largo')
 const t=q.perspectivas.find(o=>o.vista==='anden')
 const cam=new T.PerspectiveCamera(t.campo,1000/563,.05,200)
 const [x,h,z]=t.ojo
 cam.position.set(x,h+cota(...t.origen),z)
 cam.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ');cam.updateMatrixWorld(true)
 const d=tallerUrbano(-13,-3,true)
 q.dibujar(d)
 const and=d.terminar().children.find(m=>m.name==='46 · andén y sardineles')
 assert.ok(and)
 and.updateMatrixWorld(true)
 const p=and.geometry.attributes.position
 assert.ok(p.array.every(Number.isFinite))
 assert.ok(and.geometry.attributes.normal.array.every(Number.isFinite))
 const C=.8908525437263676,S=.4542925768007444
 let err=0
 const control=[[7.6,.844,61,448],[7.6,-.774,476,493],[9.944,.844,204,296],[9.944,-.774,443,309],
  [13.006,.844,273,207],[13.006,-.774,428,211],[16,.844,306,145],[16,-.774,414,159],
  [21,1.694,318,114],[21,.076,372,120],[31,1.694,328,90],[31,.076,368,92]]
 for(const [u,v,a,b] of control){
  const m=-3376.8+C*u+S*v,n=-736.7+S*u-C*v
  const vec=new T.Vector3(m,cota(m,n)+.164,n).project(cam)
  err+=((vec.x+1)*500-a)**2+((1-vec.y)*281.5-b)**2
 }
 const rms=Math.sqrt(err/control.length)
 assert.ok(rms<21,'46 · encuadre del andén '+rms)
 for(let j=0;j<p.count;j++){
  const v=new T.Vector3().fromBufferAttribute(p,j).applyMatrix4(and.matrixWorld)
  const altura=v.y-cota(v.x,v.z)
  assert.ok(altura>=-.02&&altura<.166,'Sardinel fuera de rasante')
 }
 console.log('Andén de la 46 · 12 puntos de referencia, RMS',rms.toFixed(2))
}

{
 for(let j=0;j<205;j++){
  const u=4+.5*j
  assert.ok(!red.solidosNorte(-3376.8+.89085254*u,-736.7+.45429258*u,.55,0),'Andén obstruido')
 }
 for(const [u,ocupa] of [[7,true],[20,false],[25,false],[28,true],[32,false],[37,false],[43,true],[55,false],[59,false],[63,true],[70,false],[74,false],[81,true]]){
  assert.equal(red.solidosNorte(-3376.8+.89085254*u+.45429258*4.16,-736.7+.45429258*u-.89085254*4.16,.25,0),ocupa,'Acceso 46 · '+u)
 }
}

// Se mira desde el balcón de Forest 59. Las marcas corresponden a la
// mitad superior de la foto 8 de la galería 1697, a 1000 por 500 píxeles.
{
 const forest=red.norte.get('riomar-forest-59')
 const t=forest.perspectivas.find(q=>q.vista==='balcon')
 const cam=new T.PerspectiveCamera(t.campo,2,.04,250)
 const [x,y,z]=t.ojo
 cam.position.set(x,cota(...t.origen)+y,z)
 cam.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
 cam.updateMatrixWorld(true)
 const marcas=[]
 for(const [i,X,Y] of [[13,644,55],[12,642,104],[11,640,151],[10,639,197],[9,637,242],[7,635,333],[6,634,378]])
  marcas.push([0,3.189,4.47+3.092*i+2.084,12.142,X,Y])
 for(const [i,X,Y] of [[13,704,65],[12,703,119],[11,701,174],[10,700,228],[8,697,332]])
  marcas.push([0,7.283,4.47+3.092*i+.041,12.22,X,Y])
 for(const [i,X,Y] of [[10,951,277],[9,951,309],[8,951,338],[7,950,368],[6,949,399],[5,948,428],[4,947,458],[3,946,489]])
  marcas.push([1,-8.839,3.71+i*(33.21-3.71)/11+1.672,-12.722,X,Y])
 for(const detalle of [false,true]){
  const torres=['riomar-turkana','riomar-marques'].map(id=>{
   const q=red.norte.get(id),[x,z]=q.ocultar[0],g=new T.Group()
   for(let i=Math.floor((x-55)/256);i<=Math.floor((x+55)/256);i++)
   for(let j=Math.floor((z-55)/256);j<=Math.floor((z+55)/256);j++){
    const d=tallerUrbano(i,j,detalle)
    q.dibujar(d)
    g.add(d.terminar())
   }
   g.updateMatrixWorld(true)
   return g
  })
  const error=[0,0]
  for(const [k,u,h,v,U,V] of marcas){
   const [a,b,g]=k?[-1924.8,-1613.9,2.427]:[-1951,-1597.1,-.72]
   const p=new T.Vector3(a+u*Math.cos(g)+v*Math.sin(g),h+cota(a,b),b-u*Math.sin(g)+v*Math.cos(g))
   const pos=p.clone().project(cam)
   const r=p.clone().sub(cam.position),l=r.length()
   const ray=new T.Raycaster(cam.position,r.normalize(),.04,l+2)
   const hit=ray.intersectObject(torres[k],true)[0]
   assert.ok(hit&&Math.abs(l-hit.distance)<.38,'Vano en '+[k,U,V,hit?.distance,l])
   if(k)assert.ok(!ray.intersectObject(torres[0],true).length,'La torre de la 59 tapa la 59B')
   error[k]+=((1+pos.x)*500-U)**2+((1-pos.y)*250-V)**2
  }
  const rms=error.map((e,k)=>Math.sqrt(e/(k?8:12)))
  assert.ok(rms[0]<6.5&&rms[1]<5.5)
  console.log('Alineación desde Forest 59 · 12 puntos de Turkana y 8 de Marqués',rms)
 }
}

// Balcón de Sunset. Se usan marcas del extremo de la baranda, la reja,
// las vigas y los cuatro extremos de la mesa en la imagen de 980 por 735.
{
 const q=red.norte.get('villa-sunset-100')
 const t=q.perspectivas.find(t=>t.vista==='terraza-101')
 const [x,h,z]=t.ojo,[X,Z]=t.origen
 const cam=new T.PerspectiveCamera(t.campo,980/735,.05,160)
 cam.position.set(x,cota(X,Z)+h,z)
 cam.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
 cam.updateMatrixWorld(true)
 const A=-2.02489,C=Math.cos(A),S=Math.sin(A)
 const controles=[
  [0,.06,-10.507,314,425],[0,1.219,-10.507,318,368],[2.548,2.598,-8.7,473,308],
  [2.548,2.62,-3.7,655,202],[2.548,2.28,-3.7,653,249],[2.548,2.28,-5.193,561,271],
  [2.548,2.132,-3.014,720,236],[2.548,2.131,-6.741,507,300],
  [2.455,.803,-3.658,649,438],[1.637,.803,-3.658,548,451],
  [1.637,.803,-2.147,761,540],[2.455,.803,-2.147,902,525],
  [0,1.219,-2.185,152,456],[0,1.219,-1.731,6,594],[0,2.575,-4.095,283,194]
 ]
 let error=0
 for(const [u,y,w,a,b] of controles){
  const v=13.984-u
  const p=new T.Vector3(X+C*w+S*v,cota(X,Z)+32.964+y,Z-S*w+C*v).project(cam)
  error+=((p.x+1)*490-a)**2+((1-p.y)*367.5-b)**2
 }
 const rms=Math.sqrt(error/controles.length)
 assert.ok(rms<12)
 for(const detalle of [false,true]){
  const g=new T.Group()
  for(let i=-15;i<=-14;i++)for(let j=-5;j<=-4;j++){
   const d=tallerUrbano(i,j,detalle)
   q.dibujar(d)
   g.add(d.terminar())
  }
  g.updateMatrixWorld(true)
  const mesa=g.getObjectByName('Sunset · mantel')
  assert.equal(!!mesa,detalle)
  const encuadre=red.norte.get('villa-49c-101-larga').perspectivas.find(t=>t.vista==='parque')
  const [u,y,v]=encuadre.ojo
  const foto=new T.PerspectiveCamera(encuadre.campo,4/3,.06,150)
  foto.position.set(u,cota(...encuadre.origen)+y,v)
  foto.rotation.set(-encuadre.inclinacion,-encuadre.rumbo,0,'YXZ')
  foto.updateMatrixWorld(true)
  for(const [m,n] of [[35,506],[131,465],[195,442],[279,426],[125,349],[614,319],[552,477]]){
   const rc=new T.Raycaster()
   rc.setFromCamera(new T.Vector2(m/384-1,1-n/288),foto)
   assert.equal(rc.intersectObject(g,true).length,0,'Baranda de Sunset sobre la 101')
  }
 }
 console.log('Sunset · proyección de la terraza y vistas de la cuadra',rms)
}

// Vista oblicua de La Rebeca. El portal blanco aparece en el borde
// izquierdo. La foto sirve para ajustar la perspectiva, no como textura.
{
 const q=red.norte.get('villa-retorno-blanco')
 const t=q.perspectivas.find(p=>p.vista==='calzada')
 const cam=new T.PerspectiveCamera(t.campo,4/3,.04,170)
 const [x,h,z]=t.ojo
 cam.position.set(x,h+cota(...t.origen),z)
 cam.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
 cam.updateMatrixWorld(true)
 const puntos=[]
 const mundo=(X,Z,g,u,v)=>[X+u*Math.cos(g)+v*Math.sin(g),Z-u*Math.sin(g)+v*Math.cos(g)]
 for(const [u,y,v,i,j] of [[-11.78,12.48,11.57,475,257],[11.81,12.48,11.57,690,83],
  [-11.78,3.86,11.87,474,350],[11.81,3.86,11.87,742,339],[8.91,10.747,11.848,624,173],
  [5.35,8.384,11.85,573,254],[-1.39,10.751,11.65,527,247],[-2.915,5.835,11.65,506,313]]){
  const [a,b]=mundo(-3190,-1030.2,-.4815,u,v)
  puntos.push([a,y+cota(-3190,-1030.2),b,i,j])
 }
 const A=Math.atan2(5.8,-12.7)
 for(const [u,v,y,i,j] of [[.263,4.845,0,25,396],[6.49,4.845,0,117,389],[8.86,4.845,0,147,391],
  [7.675,4.845,3.535,132,335],[7.675,4.845,0,132,392],[.263,4.845,2.64,28,347],
  [6.49,4.845,2.64,118,348],[7,.74,6.87,80,287]]){
  const [a,b]=mundo(-3209.7,-988.6,A,u,v)
  puntos.push([a,y+(y>4?cota(-3221.1,-980.6):cota(a,b)),b,i,j])
 }
 let error=0
 for(const [a,y,b,i,j] of puntos){
  const p=new T.Vector3(a,y,b).project(cam)
  error+=(384+384*p.x-i)**2+(288-288*p.y-j)**2
 }
 const rms=Math.sqrt(error/puntos.length)
 assert.ok(rms<10)
 for(let i=0;i<=60;i++){
  const [a,b]=mundo(-3209.7,-988.6,A,.16+13.69*i/60,4.845)
  assert.ok(red.solidosNorte(a,b,.1,0))
 }
 const grupo=new T.Group()
 for(const id of ['villa-retorno-blanco','villa-la-rebeca','villa-retorno-83','villa-retorno-98','villa-fondo-rebeca']){
  for(const j of [-4,-5]){
   const d=tallerUrbano(-13,j,true)
   red.norte.get(id).dibujar(d)
   const g=d.terminar()
   g.name=id
   grupo.add(g)
  }
 }
 grupo.updateMatrixWorld(true)
 for(const [u,v,id] of [[126,371,'villa-retorno-blanco'],[571,273,'villa-la-rebeca']]){
  const ray=new T.Raycaster()
  ray.setFromCamera(new T.Vector2(u/384-1,1-v/288),cam)
  const h=ray.intersectObject(grupo,true)[0]
  assert.equal(h?.object.parent.name,id)
 }
 console.log('Retorno de la 49D · dos fachadas',puntos.length,'controles',rms,'px RMS')
}

// Foto frontal del anuncio 3912441. La dirección corresponde al anuncio
// de la vivienda y la numeración de la 101, no a la sede de la agencia.
{
 const q=red.norte.get('villa-101-balcon')
 const t=q.perspectivas.find(p=>p.vista==='toldo')
 const cam=new T.PerspectiveCamera(t.campo,2,.04,165)
 const [x,h,z]=t.ojo
 cam.position.set(x,h+cota(...t.origen),z)
 cam.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
 cam.updateMatrixWorld(true)
 const a=Math.atan2(13.7,6.7)
 const mundo=(u,y,v)=>new T.Vector3(-3594.1+u*Math.cos(a)+v*Math.sin(a),
  cota(...t.origen)+y,-1301.2-u*Math.sin(a)+v*Math.cos(a))
 const puntos=[
  [5.004,.508,4.884,101,194],[6.729,.508,4.884,173,194],
  [5.004,3.543,4.884,101,68],[6.729,3.543,4.884,173,68],
  [4.532,5.77,1.361,118,29],[6.762,5.77,1.361,183,29],
  [4.532,3.42,1.361,118,91],[6.762,3.42,1.361,183,91],
  [5.003,3.219,.184,134,95],[6.291,3.219,.184,164,95],
  [6.742,3.194,.177,180,95],[9.621,3.194,.177,255,95],
  [9.976,3.194,.177,267,95],[12.861,3.194,.177,335,95],
  [10.02,5.661,1.296,262,17],[12.876,5.661,1.296,345,17],
  [10.239,4.211,.562,270,65],[12.664,4.211,.562,330,65]]
 let error=0
 for(const [u,y,v,i,j] of puntos){
  const p=mundo(u,y,v).project(cam)
  error+=((1+p.x)*200-i)**2+((1-p.y)*100-j)**2
 }
 const rms=Math.sqrt(error/puntos.length)
 assert.ok(rms<9,rms)
 for(let i=0;i<=50;i++){
  const p=mundo(.12+14.99*i/50,0,4.884)
  assert.ok(red.solidosNorte(p.x,p.z,.11,0))
 }
 for(const detalle of [false,true]){
  const g=new T.Group()
  for(const id of ['villa-101-balcon','villa-esquina-50-101','villa-101-50-49','villa-101-50-16']){
   for(const i of [-15,-14])for(const j of [-6,-5]){
    const d=tallerUrbano(i,j,detalle)
    red.norte.get(id).dibujar(d)
    const b=d.terminar()
    b.name=id;g.add(b)
   }
  }
  g.updateMatrixWorld(true)
  for(const [u,v] of [[202,137],[115,134],[183,35],[301,51],[299,28]]){
   const r=new T.Raycaster()
   r.setFromCamera(new T.Vector2(u/200-1,1-v/100),cam)
   const hit=r.intersectObject(g,true)[0]
   assert.equal(hit?.object.parent.name,q.id)
  }
 }
 console.log('Calle 101 · fachada, postes y toldo',puntos.length,'marcas',rms,'px RMS')
}

// Cámara de la cancha en coordenadas del recorte de Like Barranquilla.
// La altura y la planta de la sala son estimaciones a partir de una foto.
import {puntoVilla,dibujarVillaSantos} from '../../../dist/barranquilla/parqueVillaSantos.js'
{
 const cancha=red.parques.get('parque-villa-santos')
 assert.equal(cancha?.parque,680648928)
 assert.equal(cancha.perspectivas.length,4)
 const [x,z]=puntoVilla(0,0)
 const nivel=cota(x,z)
 for(let i=-14.9;i<=15;i+=1.49)for(let j=-9;j<=9;j+=1.5){
  assert.ok(Math.abs(cota(...puntoVilla(i,j))-nivel)<.001,'Piso de la cancha')
 }
 const bloqueado=(u,v,tipo='pie')=>red.sectores.bloqueo(...puntoVilla(u,v),.22,0,tipo)
 assert(bloqueado(0,0,'auto')&&!bloqueado(0,0))
 assert(!bloqueado(0,27,'auto')&&!bloqueado(-41.4,12.95)&&bloqueado(-44,12.95))
 for(const s of [-1,1]){
  assert(bloqueado(s*14.99,0)&&bloqueado(s*13.05,1.5))
  assert(!bloqueado(s*13.05,0))
 }
 function camara(t,w,h){
  const c=new T.PerspectiveCamera(Math.max(t.campo,360/Math.PI*Math.atan(t.encuadre*h/w)),w/h,.04,230)
  const [x,y,z]=t.ojo
  c.position.set(x,cota(...t.origen)+y,z)
  c.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
  c.updateMatrixWorld(true)
  return c
 }
 function comparar(c,w,h,anclas,xyz){
  let suma=0
  for(const [x,y,z,X,Z] of anclas){
   const p=xyz(x,y,z).project(c)
   assert(p.z<1&&p.z>0)
   suma+=((p.x+1)*w*.5-X)**2+((1-p.y)*h*.5-Z)**2
  }
  return Math.sqrt(suma/anclas.length)
 }
 const marcas=[[-14.99,3.1,8.58,330,334],[-14.99,3.1,5.72,230,345],
  [-14.99,3.1,2.86,148,357],[-14.99,3.1,0,80,365],
  [13.05,0,-1.5,674,467],[13.05,0,1.5,735,469],
  [13.05,2.04,-1.5,674,426],[13.05,2.04,1.5,735,426],
  [11.4,3.76,0,690,386],[-11.4,3.76,0,235,348],
  [-13.05,0,1.5,214,505],[-13.05,2.04,1.5,217,409]]
 const foto=camara(cancha.perspectivas[0],1000,667)
 const rms=comparar(foto,1000,667,marcas,(u,y,v)=>{
  const [a,b]=puntoVilla(u,v)
  return new T.Vector3(a,nivel+y,b)
 })
 assert.ok(rms<12,'Proyección de la cancha '+rms)
 const teresita=red.norte.get('villa-49d-teresita')
 const salon=camara(teresita.perspectivas.find(t=>t.vista==='sala'),400,200)
 const puntos=[[1.1,.48724,0,13,188],[1.1,2.20868,0,18,47],[-1.1,.48724,0,155,150],
  [-1.1,2.20868,0,155,71],[-1.67441,.13,0,168,166],[-1.67441,2.62587,0,169,57],
  [-1.67441,.13,-3.38395,349,201],[-1.67441,2.62587,-3.38395,350,20],[.491,2.20868,0,62,55],[-.26,.48724,0,106,161]]
 const a=Math.atan2(7.2,3.1),base=cota(-3698.55,-1158.9)
 const err=comparar(salon,400,200,puntos,(x,y,z)=>new T.Vector3(-3698.55+x*Math.cos(a)+z*Math.sin(a),base+y,-1158.9-x*Math.sin(a)+z*Math.cos(a)))
 assert.ok(err<5,'Proyección del ventanal '+err)
 for(const detalle of [false,true]){
  const d=tallerUrbano(-15,-5,detalle)
  dibujarVillaSantos(d)
  const parque=d.terminar()
  parque.updateMatrixWorld(true)
  const contar=nombre=>parque.children.filter(e=>e.name===nombre).length
  assert.equal(contar('Tobogán de canal'),3)
  assert.equal(contar('Eslabones de la malla'),detalle?7:0)
  assert.equal(contar('Aro del tablero'),detalle?2:0)
  for(const o of parque.children)assert(o.geometry.attributes.position.array.every(Number.isFinite))
  const g=new T.Group()
  for(const id of [teresita.id,'villa-49d-teresita-lado']){
   const d=tallerUrbano(-15,-5,detalle)
   red.norte.get(id).dibujar(d)
   const grupo=d.terminar()
   grupo.name=id;g.add(grupo)
  }
  g.updateMatrixWorld(true)
  for(const [u,v] of [[215,93],[309,80],[119,164],[31,94],[67,113]]){
   const ray=new T.Raycaster()
   ray.setFromCamera(new T.Vector2(u/200-1,1-v/100),salon)
   const hits=ray.intersectObject(g,true)
   if(u<125&&v<150)assert(hits.some(h=>h.object.parent.name==='villa-49d-teresita-lado'),'Vano sin vista al otro lado')
   else assert.equal(hits[0]?.object.parent.name,teresita.id)
  }
 }
 for(const [id,i,j,n] of [[teresita.id,-15,-5,1],['villa-patio-109',-17,-6,17]]){
  const d=tallerUrbano(i,j,true)
  red.norte.get(id).dibujar(d)
  const o=d.terminar().children.find(m=>m.geometry.attributes.gravillaQV)
  const chapa=o.geometry.attributes.gravillaQV.array.filter(x=>x===41)
  assert.ok(chapa.length>=n)
  const shader={...T.ShaderLib.lambert,uniforms:{}}
  o.material.onBeforeCompile(shader)
  assert.ok(shader.vertexShader.includes('if(gravillaQV>.1)frenteClase=6.;'))
  assert.ok(shader.fragmentShader.includes('float anchoHoja='))
 }
 console.log('Cancha de Villa Santos',marcas.length,rms,'· sala sobre la 49D',puntos.length,err)
}

// Fénix. Los puntos se refieren al borde de calle y la boca de la
// marquesina. Los encuadres no utilizan transformación de las fotografías.
{
 const fenix=red.norte.get('villa-fenix')
 const [X,Z]=fenix.ocultar[0],A=Math.atan2(7.9,-15.2),a=Math.cos(A),b=Math.sin(A)
 function mundo(x,y,z){return new T.Vector3(X+a*x+b*z,cota(X,Z)+y,Z-b*x+a*z)}
 const z=mundo(-.427,0,14.81),bajo=cota(z.x,z.z)-z.y+.042
 const puntos=[[-2.243,5.087,14.901],[1.389,5.087,14.901],[-2.243,4.853,9.016],[1.389,4.853,9.016],
  [-1.8835,1.65,11.215],[1.0295,1.65,11.215],[-1.8835,bajo,14.815],[1.0295,bajo,14.815],
  [-1.537,1.65,9.016],[.683,1.65,9.016],[-1.537,3.9,9.016],[.683,3.9,9.016]]
 const fotos=[
  ['torre',750,1000,[[257,473],[511,473],[309,664],[433,664],[290,790],[450,784],[206,991],[585,990],[326,787],[409,784],[326,696],[409,695]]],
  ['marquesina',555,416,[[194,110],[328,97],[250,177],[342,174],[248,243],[333,243],[187,317],[313,319],[276,246],[329,244],[274,198],[325,195]]],
  ['porton',800,593,[[438,392],[472,386],[405,412],[443,414],[404,464],[440,474],[473,509],[513,517]]]
 ]
 for(const [vista,w,h,ref] of fotos){
  const t=fenix.perspectivas.find(q=>q.vista===vista)
  const cam=new T.PerspectiveCamera(Math.max(t.campo+12*Math.max(0,1-w/h),Math.min(105,360/Math.PI*Math.atan(t.encuadre*h/w))),w/h,.035,175)
  const [x,y,z]=t.ojo
  cam.position.set(x,cota(X,Z)+y,z)
  cam.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
  cam.updateMatrixWorld(true)
  let suma=0
  for(const [i,[u,v]] of ref.entries()){
   const p=mundo(...puntos[i]).project(cam)
   suma+=(w*(1+p.x)*.5-u)**2+(h*(1-p.y)*.5-v)**2
  }
  const error=Math.sqrt(suma/ref.length)
  console.log('Fénix',vista,ref.length,error)
  assert.ok(error<18,vista+' · proyección '+error)
  for(const detalle of [false,true]){
   const d=tallerUrbano(-13,-5,detalle)
   fenix.dibujar(d)
   const g=d.terminar()
   g.updateMatrixWorld(true)
   assert.equal(g.children.filter(o=>o.name==='Talud de Fénix').length,2)
   if(detalle)assert(g.children.some(o=>o.name==='Cristal claro'&&o.count>=20))
   for(const p of [[-.427,4.955,14.823],[-.424,1.345,12.03],[-.527,2.637,8.97]]){
    const dir=mundo(...p).sub(cam.position)
    const ray=new T.Raycaster(cam.position,dir.clone().normalize(),.04,dir.length()+.28)
    assert(ray.intersectObject(g,true).length,vista+' · '+p.join())
   }
  }
 }
}

// Modelado de Vizcaya. Las habitaciones viven en la misma parcela que
// el patio. Las marcas se midieron en imágenes de 768 × 576 de la SAE.
{
 const q=red.norte.get('buena-vizcaya'),A=-1.61988
 const x=-3350.9,z=-1315.1
 const y=cota(x,z)+.573
 const centro=(u,h,t)=>new T.Vector3(x+u*Math.cos(A)+(t-5.4)*Math.sin(A),y+h,z-u*Math.sin(A)+(t-5.4)*Math.cos(A))
 assert.equal(q.ocultar.length,36)
 assert.deepEqual(q.perspectivas.map(p=>p.vista),['cocina','sala','labores'])
 const fotos=[
  [[-3.5136,1.03471,0.08,470,245],[-2.07994,1.03471,0.08,744,275],[-3.5136,1.87224,0.08,480,100],[-2.07994,1.87224,0.08,760,93],[-2.79677,2.06924,0.08,613,50],[-2.79677,1.45348,0.08,602,169],[-3.29872,0.91601,0.69,453,292],[-3.29872,0.105,0.69,449,435],[-3.29872,0.91601,2.32104,180,370],[-3.90872,0.91601,0.11,421,244],[-3.41172,0.94701,1.84762,270,326],[-3.41172,0.94701,0.95044,393,292],[-3.87372,0.94601,1.84762,182,296],[-3.35372,1.65062,1.84762,276,139],[-3.35372,1.65062,0.95044,398,143],[-3.91272,1.26859,0.90544,367,210]],
  [[2.33913,2.79029,4.25642,299,22],[2.33913,0,4.25642,312,440],[2.52351,0.16,4.25642,337,403],[2.15475,0.17,4.25642,294,404],[0.25205,0,0.15,444,298],[2.07941,0,0.15,558,308],[0.25205,2.19088,0.15,444,154],[2.07941,2.19088,0.15,558,142],[-0.64595,0,4.67123,112,347],[-0.64595,2.50029,4.67123,85,114],[-0.64595,0,0.12,405,292],[-0.64595,2.61029,0.12,404,122],[-0.56595,0,0.98591,372,302],[-0.56595,2.54029,0.98591,365,118],[2.53913,0.171,4.25642,338,412],[2.33913,2.63029,4.25642,298,48]],
  [[-6.49121,1.43206,1.06698,6,86],[-6.49121,1.43206,0.21358,240,97],[-6.49121,1.43206,0.64028,139,88],[-6.50521,1.10272,0.1,263,177],[-6.50521,0.82,0.65037,152,250],[-5.72025,0.82,0.65037,281,288],[-5.72025,0.82,0.1,391,254],[-5.72025,0.04,0.65037,281,514],[-5.72025,0.04,0.1,390,435],[-6.38521,1.04772,0.16,277,197],[-5.72025,0.82,0.23951,364,263],[-6.50521,1.10272,0.99401,45,150],[-4.92286,1.10272,0.11,607,227]]
 ]
 for(const detalle of [false,true]){
  const d=tallerUrbano(-14,-6,detalle)
  q.dibujar(d)
  const g=d.terminar()
  g.updateMatrixWorld(true)
  for(const [j,p] of q.perspectivas.entries()){
   const cam=new T.PerspectiveCamera(Math.max(p.campo,360/Math.PI*Math.atan(p.encuadre*.75)),4/3,.04,260)
   const [X,h,Z]=p.ojo
   cam.position.set(X,cota(...p.origen)+h,Z)
   cam.rotation.set(-p.inclinacion,-p.rumbo,0,'YXZ')
   cam.updateMatrixWorld(true)
   let total=0
   for(const [u,w,t,U,V] of fotos[j]){
    const a=centro(u,w,t).project(cam)
    assert.ok(a.z>0&&a.z<1)
    total+=((a.x+1)*384-U)**2+((1-a.y)*288-V)**2
   }
   const rms=Math.sqrt(total/fotos[j].length)
   assert(rms<[12.1,7.8,13.5][j],p.vista+' · error de encuadre')
   const ray=new T.Raycaster()
   for(const [u,v] of [[0,0],[-.47,.02],[.61,-.29],[-.31,.48]]){
    ray.setFromCamera(new T.Vector2(u,v),cam)
    const p0=ray.intersectObject(g,true)[0]
    assert.ok(p0&&p0.distance>.63&&p0.distance<10.5,'Campo de la vista '+p.vista+' '+p0?.distance)
   }
   console.log('Vizcaya',p.vista,detalle?'cerca':'media',fotos[j].length,rms)
  }
 }
}

// Atrápalo 3348864. Las dos fotos se comprueban a la proporción nativa.
// La vista general añade espacio vertical en pantallas estrechas.
{
 const q=red.norte.get('villa-fundanat'),A=Math.atan2(-2.8,10.9)
 const [x,z]=q.ocultar[0]
 const centro=(u,y,v)=>new T.Vector3(x+u*Math.cos(A)+v*Math.sin(A),cota(x,z)+y,z-u*Math.sin(A)+v*Math.cos(A))
 const objetivos=[
  ['comedor',375,10.6,[[-2.05506,2,-6.80493,311,207],[-1.03818,2,-6.80493,202,187],[-2.05506,2,-5.81251,402,184],[-1.03818,2,-5.81251,293,171],[-2.02706,1.235,-6.77993,310,348],[-0.45289,2,-7.03269,150,164],[0.62967,2,-7.03269,91,154],[-0.45289,2,-6.21175,224,152],[0.62967,2,-6.21175,156,143],[-0.42489,1.235,-7.00769,148,255],[2.37655,1.245,-4.92545,191,159],[2.14155,1.245,-7.14941,50,183],[3.80162,2.395,-4.92545,156,97],[3.80162,2.395,-6.56241,84,97],[2.37655,2.179,-4.92545,190,121],[2.14155,2.179,-7.14941,54,143],[2.35589,1.247,-2.87,271,141],[2.35589,3.61,-2.87,270,43]]],
  ['fachada',313,12.9,[[-4.974,4.967,9.093,134,137],[-4.974,3.674,9.093,134,172],[-4.284,4.967,9.093,156,136],[-3.594,4.967,9.093,177,135],[-2.904,4.967,9.093,198,134],[-2.214,4.967,9.093,219,133],[-2.214,3.674,9.093,220,172],[-3.611,3.5,9.102,175,182],[-2.04,5.99,9.05,225,106],[-5.56,5.99,9.05,87,113],[-2.23,3.14,15.841,146,201],[-2.23,1.02,15.841,146,289],[0.337,3.17,15.84,226,195],[0.337,1.03,15.84,226,298],[1.527,3.17,15.84,304,194],[1.527,1.04,15.84,304,301],[4.65,3.19,15.84,455,194],[4.65,1.08,15.84,455,312]]]
 ]
 for(const [nombre,alto,limite,marcas] of objetivos){
  const t=q.perspectivas.find(v=>v.vista===nombre)
  const [u,h,v]=t.ojo
  const c=new T.PerspectiveCamera(360/Math.PI*Math.atan(t.encuadre*alto/500),500/alto,.04,110)
  c.position.set(u,h+cota(...t.origen),v)
  c.rotation.set(-t.inclinacion,-t.rumbo,0,'YXZ')
  c.updateMatrixWorld(true)
  let error=0
  for(const [i,y,j,U,V] of marcas){
   const a=centro(i,y,j).project(c)
   assert.ok(a.z>0&&a.z<1)
   error+=((a.x+1)*250-U)**2+((1-a.y)*alto*.5-V)**2
  }
  const rms=Math.sqrt(error/marcas.length)
  assert(rms<limite,nombre+' · '+rms+' px')
  console.log('Fundanat',nombre,marcas.length,rms)
 }
}

// En los patios la primera intersección debe ser del destino, incluso
// cuando se incluyen las medianeras, aleros y copas de los vecinos.
{
 const grupo=new T.Group(),ray=new T.Raycaster()
 for(const q of red.norte.values()){
  if(!q.dibujar||!q.ocultar?.some(([x,z])=>villaPasos.some(t=>Math.hypot(t.x-x,t.z-z)<50)))continue
  const g=new T.Group(),celdas=new Set()
  g.name=q.id
  for(const [x,z] of q.ocultar)for(let i=Math.floor((x-38)/256);i<=Math.floor((x+38)/256);i++)
   for(let j=Math.floor((z-38)/256);j<=Math.floor((z+38)/256);j++){
    const k=i*1000+j
    if(celdas.has(k))continue
    celdas.add(k)
    const d=tallerUrbano(i,j,true)
    q.dibujar(d)
    for(const o of [...d.terminar().children])g.add(o)
   }
  grupo.add(g)
 }
 grupo.updateMatrixWorld(true)
 let vistas=0
 for(const q of villaPasos){
  const llegada={vista:'entrada',ojo:[q.x,1.65,q.z],origen:[q.x,q.z],rumbo:q.a,inclinacion:q.elevacion,campo:60}
  for(const v of [llegada,...q.perspectivas]){
   const [x,h,z]=v.ojo,cam=new T.PerspectiveCamera(v.campo,1,.05,120)
   cam.position.set(x,h+cota(...v.origen),z)
   cam.rotation.set(-v.inclinacion,-v.rumbo,0,'YXZ')
   cam.updateMatrixWorld(true)
   ray.setFromCamera({x:0,y:0},cam)
   ray.near=.07
   ray.far=110
   const pieza=ray.intersectObject(grupo,true)[0]
   assert.equal(pieza?.object.parent.name,q.id,q.id+' · '+v.vista)
   vistas++
  }
 }
 console.log('Villa Santos',vistas,'vistas entre patios y aceras')
}
{
 const quintas=inv.filter(t=>t.modelo==='villa-quintas-bellavista')
 assert.equal(quintas.length,93)
 assert.deepEqual([1,2,3].map(n=>quintas.filter(q=>q.pisos===n).length),[2,61,30])
 for(const t of quintas){
  assert.ok(t.alto>=3.3&&t.alto<=10.05)
  if(/_(751913413|751913414)$/.test(t.id))assert.deepEqual([t.pisos,t.alto],[3,9.99])
 }
}
