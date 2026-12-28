import fs from 'node:fs'
const path=process.argv[2]+'/'
const {cargar,lotes}=await import(path+'geografia.js')
globalThis.fetch=async url=>new Response(fs.readFileSync(path+'datos/'+String(url).split('/').pop()))
const r=await cargar(()=>{})
const raw=fs.readFileSync('referencias.ndjson','utf8').trim().split('\n').map(JSON.parse)
const techos=new Map(raw.filter(([,a])=>Object.keys(a).some(k=>k.includes('roof'))).map(([id,t])=>[id,t]))
const conteo={},tejados=[]
const cuenta=k=>conteo[k]=(conteo[k]||0)+1
for(const [k,m] of r.manzanas){
 for(const b of lotes(m)){
  const t=techos.get(b.osm)
  if(!t)continue
  cuenta('total')
  if(t['roof:shape'])cuenta('forma_'+t['roof:shape'])
  if(t['roof:colour'])cuenta('color_'+Boolean(b.ficha?.colorTecho))
  if(t['roof:material'])cuenta('material_'+t['roof:material'])
  if(t['roof:shape']==='gabled'||t['roof:material']||t['roof:orientation'])tejados.push([b.osm,b.ficha,b.huella?.length,b.x,b.z,b.w,b.d,b.a,t,!!b.retranqueos,[...b.huella]])
 }
}
console.log(conteo)
for(const a of tejados)console.log(a[0],JSON.stringify(a[1]),a[2],a[3].toFixed(1),a[4].toFixed(1),a[5].toFixed(1),a[6].toFixed(1),a[7].toFixed(2),JSON.stringify(a[8]),a[9])
fs.writeFileSync('tejados.json',JSON.stringify(tejados))
