// node validar-cubiertas.mjs dist/barranquilla/datos [directorio con diagnóstico]
import assert from 'node:assert/strict'
import {join,resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {readFileSync,readdirSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
const dir=resolve(process.argv[2]),cat=resolve(process.argv[3]||'.')
const hash=b=>createHash('sha256').update(b).digest('hex')
const origen=gunzipSync(readFileSync(join(dir,'materiales.bin')))
const previos=JSON.parse(origen)
const js=readFileSync(join(dir,'../calificaciones535.js'))
const info=JSON.parse(readFileSync(join(cat,'diagnostico_cubiertas_535.json')))
const {aplicarCalificaciones}=await import('data:text/javascript;base64,'+js.toString('base64'))
const auditoria=gunzipSync(readFileSync(join(cat,'auditoria_cubiertas_535.csv.gz')))
assert.equal(hash(origen),info.sha256_previa)
assert.equal(hash(js),info.sha256_js)
assert.equal(hash(auditoria),info.sha256_csv)
const {cargar,lotes}=await import(pathToFileURL(join(dir,'../geografia.js')))
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(dir).filter(f=>f.endsWith('.bin')).map(f=>
 [f.slice(0,-4),readFileSync(join(dir,f)).toString('base64')]))
const red=await cargar(()=>{})
delete globalThis.BAQ_DATOS
const elementos=['osm','catastro']
const datos=()=>Object.fromEntries(elementos.map(n=>[n,new Map(previos[n].map(r=>[r[0],r]))]))
const inicial=datos(),cambios=datos(),protegidos=datos(),fichas=red.base.fichas
const resumen=m=>Object.fromEntries(elementos.map(n=>[n,Array.from(m[n].values())]))
aplicarCalificaciones(cambios,fichas)
const una=resumen(cambios)
aplicarCalificaciones(cambios,fichas)
assert.deepEqual(una,resumen(cambios),'La capa debe ser idempotente')
assert.equal(hash(Buffer.from(JSON.stringify(previos))),info.sha256_previa)
const pendientes=new Map()
const n=[0,0,0,0,0],agregados={osm:0,catastro:0}
const explicitos={}
for(const tipo of elementos)for(const [k,row]of cambios[tipo]){
 assert.equal(k,row[0]);assert.equal(row[3],0)
 assert.ok(row[1]>=0&&row[1]<=6&&row[2]>=0&&row[2]<=5&&row[4]>=0&&row[4]<=5)
 const antes=inicial[tipo].get(k)
 if(antes)for(let j=1;j<5;j++)if(antes[j])assert.equal(antes[j],row[j])
 if(antes&&antes.every((q,j)=>q===row[j]))continue
 if(tipo==='osm'){
  assert.ok(antes&&!antes[1]&&row[1]);assert.deepEqual(antes.slice(2),row.slice(2))
  for(const campo of ['techo','colorTecho','materialTecho'])assert.ok(!fichas[k]?.[campo])
  explicitos[k]={colorTecho:'#6a403b'}
 }else{assert.ok(!antes);protegidos[tipo].set(k,[k,6,4,0,2])}
 for(const j of [1,2,4])if(row[j]&&!antes?.[j])n[j]++
 agregados[tipo]++;pendientes.set(tipo+':'+k,row)
}
const resguardados=resumen(protegidos)
aplicarCalificaciones(protegidos,explicitos)
assert.deepEqual(resumen(protegidos),resguardados,'No respetó la prioridad de datos específicos')
assert.equal(pendientes.size,info.conteo.aplicaciones)
assert.equal(auditoria.toString().trim().split('\n').length,pendientes.size+1)
const antes=[0,0,0,0,0],despues=[0,0,0,0,0]
const repartir=(array,r)=>{if(!r)return;array[0]++;for(const j of [1,2,4])array[j]+=Number(!!r[j])}
for(const m of red.manzanas.values())for(const b of lotes(m)){
 const tipo=b.osm?'osm':'catastro',k=b.osm||b.catastro,q=tipo+':'+k
 if(!b.materiales&&!pendientes.has(q))continue
 if(pendientes.has(q)){assert.equal(b.perfil,undefined);assert.ok(!b.especial&&!b.oficina)}
 assert.deepEqual(b.materiales,cambios[tipo].get(k),q)
 repartir(antes,inicial[tipo].get(k));repartir(despues,b.materiales)
 pendientes.delete(q)
}
assert.equal(pendientes.size,0,'La capa contiene filas que no llegan a ningún lote activo')
for(const j of [1,2,4])assert.equal(despues[j]-antes[j],n[j])
console.log(JSON.stringify({agregados,antes,despues,cubiertas:n[1],muros:n[2],revestimientos:n[4]},null,1))
