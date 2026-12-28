// Reconstrucción de las capas de movilidad sin operaciones de red por defecto.
import {spawnSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
const raiz=fileURLToPath(new URL('../../../',import.meta.url))
const ejecutar=(archivo,...args)=>{
 const ruta=fileURLToPath(new URL(archivo,import.meta.url))
 const r=spawnSync(process.execPath,[ruta,...args],{cwd:raiz,stdio:'inherit'})
 if(r.error)throw r.error
 if(r.status!==0)throw Error('Falló la etapa '+archivo)
}
if(process.argv.includes('--descargar'))ejecutar('descargar.mjs')
ejecutar('generar.mjs')
ejecutar('prueba_transito.mjs','--todo','--exportar')
ejecutar('../calzadas/reportes.mjs')
ejecutar('../calzadas/prueba.mjs')
ejecutar('../norte/prueba_plaza.mjs','--exportar')
ejecutar('../norte/prueba_plaza.mjs')
ejecutar('../conjuntos/prueba_espacios.mjs')
ejecutar('../../prueba_barranquilla.mjs')
