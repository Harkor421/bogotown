import assert from 'node:assert/strict'
import {coordenadas} from '../../../dist/barranquilla/callejero.js'
import {servicioDistrito,consultaDistrito,cotejarDistrito,fotosDistrito} from '../../../dist/barranquilla/fotosDistrito.js'

const casa={id:'a',x:-2700,z:-2200,huella:[-2710,-2205,-2690,-2205,-2690,-2195,-2710,-2195]}
const vecina={id:'b',x:-2680,z:-2200,huella:[-2688,-2206,-2672,-2206,-2672,-2192,-2688,-2192]}
const todos=[casa,vecina]
function punto(id,x,z){
 const [lat,lon]=coordenadas(x,z)
 return {attributes:{objectid:id},geometry:{x:+lon,y:+lat}}
}
const features=[punto(1,-2709,-2202),punto(2,-2689,-2200),punto(3,-2686,-2201),punto(4,-2719.8,-2200),punto(5,-2718,-2200),punto(6,-2750,-2210),punto('mal',-2700,-2200)]
const cerca=cotejarDistrito(casa,todos,features)
assert.deepEqual(cerca.map(q=>q.id),[1,5,2])
assert.ok(cerca[2].compartida&&!cerca[0].compartida)
assert.ok(cerca[0].d===0&&Math.abs(cerca[1].d-8)<.12)
const url=consultaDistrito(casa)
assert.ok(url.startsWith(servicioDistrito+'/0/query?geometry='))
assert.ok(url.includes('outFields=objectid')&&!url.includes('*'))
const llamadas=[]
const lista={relatedRecordGroups:[
 {objectId:1,relatedRecords:[{attributes:{objectid:76}},{attributes:{objectid:76}}]},
 {objectId:2,relatedRecords:[{attributes:{OBJECTID:81}}]},
 {objectId:3,relatedRecords:[{attributes:{objectid:85}}]}]}
async function leer(u){
 llamadas.push(u)
 if(u===url)return {features}
 if(u.startsWith(servicioDistrito+'/0/queryRelatedRecords?')){
  assert.ok(u.includes('relationshipId=1')&&u.includes('objectIds=1%2C5%2C2'))
  return lista
 }
 assert.ok(u===servicioDistrito+'/1/76/attachments?f=json'||u===servicioDistrito+'/1/81/attachments?f=json')
 return {attachmentInfos:[{contentType:'image/jpeg',id:7},{contentType:'application/pdf',id:8},
  {contentType:'image/jpeg',id:7},{contentType:'image/png',id:'otro'},{contentType:'image/svg+xml',id:6}]}
}
const copia=JSON.stringify(todos)
const r=await fotosDistrito(casa,todos,null,leer)
assert.equal(llamadas.length,4)
assert.equal(r.fotos.length,2)
assert.equal(r.fotos[1].compartida,true)
assert.equal(r.fotos[0].url,servicioDistrito+'/1/76/attachments/7')
assert.equal(JSON.stringify(todos),copia)
assert.deepEqual(await fotosDistrito(casa,todos,null,async()=>({features:[]})),{fotos:[],parcial:false})
let error=false
try{await fotosDistrito(casa,todos,null,async()=>({error:{code:499}}))}catch{error=true}
assert.ok(error)
error=false
try{await fotosDistrito(casa,todos,{aborted:true},leer)}catch{error=true}
assert.ok(error)
console.log('Ofertas · distancias, puntos compartidos, fotos, cancelación y metadatos mínimos')
