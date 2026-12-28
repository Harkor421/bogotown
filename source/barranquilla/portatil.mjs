// Herramienta opcional. El servidor de desarrollo no necesita esbuild.
// node source/barranquilla/portatil.mjs Quilla-Vice.html
import {readFileSync,readdirSync,writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {createRequire} from 'node:module'
const {build}=createRequire(import.meta.url)('esbuild')
const raiz=new URL('../../',import.meta.url)
const dir=new URL('dist/barranquilla/',raiz)
const texto=nombre=>readFileSync(new URL(nombre,dir),'utf8')
const datos=Object.fromEntries(readdirSync(new URL('datos/',dir)).filter(n=>n.endsWith('.bin')).map(n=>
 [n.slice(0,-4),readFileSync(new URL('datos/'+n,dir)).toString('base64')]))
// La edición de uso local acepta un catálogo propio independiente del repositorio.
if(process.argv[4])datos.marcas=readFileSync(process.argv[4]).toString('base64')
const salida=await build({entryPoints:[fileURLToPath(new URL('juego.js',dir))],bundle:true,write:false,format:'esm',minify:true,legalComments:'inline',target:'es2022'})
const licencia=texto('../../LICENSE')+'\n'+texto('../three.txt')+
 '\n© OpenStreetMap contributors, ODbL 1.0 https://www.openstreetmap.org/copyright'+
 '\nFotos de Wikimedia Commons, incluida la secuencia de kaartcam vía Mapillary. Las fichas de Fotos y BAQ_DATOS contienen autor, fuente y licencia de cada miniatura. CC BY 3.0 y 4.0, CC BY-SA 3.0 y 4.0 y dominio público.'+
 '\nGeofabrik / Colombia, 2026-12-26. Base derivada incluida en BAQ_DATOS.'+
 '\nNumeración, pisos, plantas y familias de materiales adaptados de la Gerencia de Gestión Catastral de Barranquilla, capas 105, 305 y 310 y tablas 505 y 535. CC BY-SA 4.0 https://creativecommons.org/licenses/by-sa/4.0/ https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer'+
 '\nNombres y direcciones comerciales de la Alcaldía de Barranquilla, censo de septiembre de 2025. https://barranquilla.gov.co/wp-content/uploads/dlm_uploads/2025/10/censo-de-establecimientos-barranquilla-corte-30-sept-2025.pdf'+
 '\nBarrios POT adaptados de la Alcaldía de Barranquilla. CC BY-SA 4.0 https://www.datos.gov.co/d/qui6-qeux'+
 '\nOverture Maps Foundation 2026-12-16.0. Meta, Microsoft, PinMeTo, DAC, OpenTravel (CDLA Permissive 2.0) y AllThePlaces (CC0 1.0). https://docs.overturemaps.org/attribution/\n'+texto('datos/CDLA-Permissive-2.0.txt')+
 '\nRelieve produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.'+
 '\nCorrección local de Circunvalar con el control vertical del IGAC y perfiles de NASA NSIDC DAAC vía OpenAltimetry. https://nsidc.org/data/atl03/versions/7 y https://nsidc.org/data/atl08/versions/7'+
 '\nSemaforización de Barranquilla https://www.datos.gov.co/d/xknx-agu2 y Paraderos del Sistema de Transmetro https://www.datos.gov.co/d/hxy3-94yh. Cortes 2026 y 2020. Geometría y operación simuladas.'+
 '\nFuentes: https://github.com/Harkor421/bogotown/tree/feat/barranquilla'
const marcas=['MARCAS','LOCALES','MODA','SUPERMERCADOS','CENTROS','BUENAVISTA_I','BUENAVISTA_II','VILLA_COUNTRY']
 .map(f=>texto('../../source/barranquilla/marcas/'+f+'.md')).join('\n')
const inicio=process.argv[3]||'ventana'
if(!/^[a-z0-9-]+$/.test(inicio))throw Error('Identificador de inicio inválido')
const html=texto('index.html')
 .replace('<link rel="stylesheet" href="./juego.css">',()=>'<style>'+texto('juego.css')+'</style>')
 .replace('href="./datos/CDLA-Permissive-2.0.txt"','href="https://cdla.dev/permissive-2-0/"')
 .replace('href="../index.html"','href="https://bogo.town/" target="_blank" rel="noopener"')
 .replace('<script type="module" src="./juego.js"></script>',()=>'<script>globalThis.BAQ_INICIO='+JSON.stringify(inicio)+';globalThis.BAQ_DATOS='+JSON.stringify(datos)+'</script>\n<!-- '+licencia+
  '\n'+marcas.replaceAll('--','—')+' -->\n<script type="module">'+salida.outputFiles[0].text.replaceAll('</script','<\\/script')+'</script>')
if(html.includes('<script type="module" src=')||!html.includes('BAQ_DATOS='))throw Error('Cambió la página de entrada')
writeFileSync(process.argv[2]||'Quilla-Vice.html',html)
console.log('Tamaño en bytes',Buffer.byteLength(html))
