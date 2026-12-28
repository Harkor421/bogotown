import assert from 'node:assert/strict'
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {spawnSync} from 'node:child_process'
// PBF mínimo real: cuatro nodos, un comercio puntual y una construcción cerrada.
const entero=n=>{const b=[];do{let v=n%128;n=Math.floor(n/128);b.push(v|(n?128:0))}while(n);return Buffer.from(b)}
const delta=n=>entero(n<0?-2*n-1:2*n)
const campo=(n,b)=>Buffer.concat([entero(n*8+2),entero(b.length),b])
const numero=(n,v)=>Buffer.concat([entero(n*8),entero(v)])
const textos=['','shop','supermarket','name','Tienda de prueba','building','retail','brand','Marca comprobable','addr:housenumber','42','roof:shape','gabled','height','12 m','opening_hours','24/7']
const texto=s=>textos.indexOf(s)
const pares=o=>Object.entries(o).map(([k,v])=>[texto(k),texto(v)])
const etiquetas=pares({shop:'supermarket',name:'Tienda de prueba',brand:'Marca comprobable','addr:housenumber':'42',opening_hours:'24/7'})
const plano=a=>Buffer.concat(a.map(entero))
const densos=Buffer.concat([
 campo(1,Buffer.concat([1,1,1,1].map(delta))),
 campo(8,Buffer.concat([109800000,0,100,0].map(delta))),
 campo(9,Buffer.concat([-748000000,100,0,-100].map(delta))),
 campo(10,plano([...etiquetas.flat(),0,0,0,0]))
])
const eVia=pares({building:'retail',name:'Tienda de prueba','roof:shape':'gabled',height:'12 m'})
const via=Buffer.concat([numero(1,12345),campo(2,plano(eVia.map(x=>x[0]))),campo(3,plano(eVia.map(x=>x[1]))),campo(8,Buffer.concat([1,1,1,1,-3].map(delta)))])
const tabla=Buffer.concat(textos.map(s=>campo(1,Buffer.from(s))))
const bloque=Buffer.concat([campo(1,tabla),campo(2,Buffer.concat([campo(2,densos),campo(3,via)]))])
const blob=campo(1,bloque)
const cab=Buffer.concat([campo(1,Buffer.from('OSMData')),numero(3,blob.length)])
const largo=Buffer.alloc(4);largo.writeUInt32BE(cab.length)
const dir=mkdtempSync(join(tmpdir(),'baq-fidelidad-'))
try{
 const p=join(dir,'prueba.pbf');writeFileSync(p,Buffer.concat([largo,cab,blob]))
 const r=spawnSync(process.execPath,[new URL('./extraer.mjs',import.meta.url).pathname,p],{encoding:'utf8'})
 assert.equal(r.status,0,r.stderr)
 const filas=r.stdout.trim().split('\n').map(JSON.parse)
 const nodo=filas.find(([id])=>id===-1),edificio=filas.find(([id])=>id===12345)
 assert.ok(nodo,'El comercio puntual debe sobrevivir a la extracción')
 assert.equal(nodo[1].brand,'Marca comprobable');assert.equal(nodo[1]['addr:housenumber'],'42')
 assert.equal(nodo[1].opening_hours,'24/7')
 assert.equal(edificio[1]['roof:shape'],'gabled');assert.equal(edificio[1].height,'12 m')
 assert.equal(edificio[2].length,10);assert.deepEqual(edificio[2].slice(0,2),edificio[2].slice(-2))
 console.log('OK: comercio puntual, marca, dirección, horario, cubierta, altura y contorno PBF conservados')
}finally{rmSync(dir,{recursive:true,force:true})}
