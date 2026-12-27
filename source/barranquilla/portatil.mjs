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
const salida=await build({entryPoints:[fileURLToPath(new URL('juego.js',dir))],bundle:true,write:false,format:'esm',minify:true,legalComments:'inline',target:'es2022'})
const licencia=texto('../../LICENSE')+'\n'+texto('../three.txt')+
 '\n© OpenStreetMap contributors, ODbL 1.0 https://www.openstreetmap.org/copyright'+
 '\nGeofabrik / Colombia, 2026-12-26. Base derivada incluida en BAQ_DATOS.'+
 '\nFuentes: https://github.com/Harkor421/bogotown/tree/feat/barranquilla'
const html=texto('index.html')
 .replace('<link rel="stylesheet" href="./juego.css">',()=>'<style>'+texto('juego.css')+'</style>')
 .replace('href="../index.html"','href="https://bogo.town/" target="_blank" rel="noopener"')
 .replace('<script type="module" src="./juego.js"></script>',()=>'<script>globalThis.BAQ_DATOS='+JSON.stringify(datos)+'</script>\n<!-- '+licencia+
  ' -->\n<script type="module">'+salida.outputFiles[0].text.replaceAll('</script','<\\/script')+'</script>')
if(html.includes('<script type="module" src=')||!html.includes('BAQ_DATOS='))throw Error('Cambió la página de entrada')
writeFileSync(process.argv[2]||'Quilla-Vice.html',html)
console.log('Tamaño en bytes',Buffer.byteLength(html))
