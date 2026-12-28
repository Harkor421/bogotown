// Exporta solo la ciudad y sus dependencias a un directorio NUEVO.
// node source/barranquilla/estatico.mjs /tmp/quilla-vice
import {readFileSync,writeFileSync,copyFileSync,readdirSync,mkdirSync} from 'node:fs'
import {join,resolve} from 'node:path'
const raiz=new URL('../../',import.meta.url)
const origen=new URL('dist/barranquilla/',raiz)
const destino=resolve(process.argv[2]||'quilla-vice')
mkdirSync(destino)
mkdirSync(join(destino,'datos'))
for(const nombre of readdirSync(origen)){
 if(!/\.(?:js|css|html)$/.test(nombre))continue
 let s=readFileSync(new URL(nombre,origen),'utf8')
 if(nombre==='index.html')s=s.replace('href="../index.html"','href="https://bogo.town/" rel="noopener" target="_blank"')
 else if(nombre.endsWith('.js'))s=s.replaceAll("from '../","from './")
 writeFileSync(join(destino,nombre),s)
}
for(const f of readdirSync(new URL('datos/',origen)))if(f.endsWith('.bin')||f.endsWith('.txt'))
 copyFileSync(new URL('datos/'+f,origen),join(destino,'datos',f))
for(const nombre of ['three.module.min.js','three.core.min.js','idioma.js','ingles.js','planificador.js','nivelGrafico.js','three.txt']){
 copyFileSync(new URL('dist/'+nombre,raiz),join(destino,nombre))
}
for(const nombre of ['CREDITS.md','LICENSE'])copyFileSync(new URL(nombre,raiz),join(destino,nombre))
console.log('Quilla Vice · web estática',destino)
