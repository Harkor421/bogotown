// Recorte reproducible del PBF ordenado de Geofabrik. Solo usa módulos de Node.
// node source/barranquilla/extraer.mjs colombia-latest.osm.pbf > /tmp/baq.ndjson
import {readFileSync} from 'node:fs'
import {inflateSync} from 'node:zlib'
const contornos=new Map
const archivo=readFileSync(process.argv[2]), nodos=new Map
const origen=[11,-74.8]
const etiquetas=new Set('name highway lanes width bridge oneway landuse building building:levels height water waterway natural leisure aeroway amenity sport place junction surface man_made shop tourism railway'.split(' '))
class Lector{
 constructor(b){this.b=b;this.i=0}
 get hay(){return this.i<this.b.length}
 entero(){
  let x=0,m=1,c
  do{c=this.b[this.i++];if(c===undefined||m>2**63)throw Error('varint inválido')
   x+=(c&127)*m;m*=128
  }while(c>=128)
  return x
 }
 delta(){const x=this.entero();return x%2?-(x+1)/2:x/2}
 bytes(){const n=this.entero(),i=this.i;this.i+=n;return this.b.subarray(i,this.i)}
}
function campos(b,fn){
 const l=new Lector(b)
 while(l.hay){
  const k=l.entero(),n=k>>3,t=k&7
  if(t===2)fn(n,l.bytes())
  else if(!t)fn(n,l.entero())
  else if(t===5)l.i+=4
  else if(t===1)l.i+=8
  else throw Error('Formato PBF incorrecto')
 }
}
function simple(b){const a=[];campos(b,(k,v)=>a[k]=v);return a}
let textos,contador=0
function guardar(id,t,p){
 if(!Object.keys(t).length)return
 process.stdout.write(JSON.stringify([id,t,p])+'\n')
 contador++
}
function densos(b){
 const f=simple(b),ids=new Lector(f[1]),lats=new Lector(f[8]),lons=new Lector(f[9]),tags=new Lector(f[10]||[])
 let id=0,lat=0,lon=0
 while(ids.hay){
  id+=ids.delta();lat+=lats.delta();lon+=lons.delta()
  const dentro=lat>108400000&&lat<111100000&&lon>-749700000&&lon<-746000000
  let t
  while(tags.hay){
   const k=tags.entero();if(!k)break
   const v=tags.entero()
   if(dentro&&etiquetas.has(textos[k]))(t??={})[textos[k]]=textos[v]
  }
  if(!dentro)continue
  const p=[Math.round((lon*1e-7-origen[1])*1092880),Math.round((origen[0]-lat*1e-7)*1106150)]
  nodos.set(id,p)
  if(t&&(t.place||t.tourism||t.highway==='traffic_signals'||t.natural==='tree'||t.amenity==='fuel'))guardar(-id,t,p)
 }
}
function via(b){
 const f=simple(b)
 if(!f[8])return
 const k=new Lector(f[2]||[]),v=new Lector(f[3]||[]),r=new Lector(f[8])
 let t={},id=0,p=[]
 while(k.hay){
  const e=textos[k.entero()],valor=textos[v.entero()]
  if(etiquetas.has(e))t[e]=valor
 }
 while(r.hay){
  id+=r.delta()
  const pt=nodos.get(id)
  if(pt)p.push(pt[0],pt[1])
 }
 if(p.length>=4){
  if(!t.building&&!t.highway)contornos.set(f[1],p)
  guardar(f[1],t,p)
 }
}
function relacion(b){
 const f=simple(b)
 if(!f[2]||!f[9])return
 const k=new Lector(f[2]),v=new Lector(f[3]),t={}
 while(k.hay){
  const e=textos[k.entero()],valor=textos[v.entero()]
  if(etiquetas.has(e))t[e]=valor
 }
 if(!t.water&&t.natural!=='water')return
 const ids=new Lector(f[9]),roles=new Lector(f[8]),tipos=new Lector(f[10])
 let id=0
 const partes=[]
 while(ids.hay){
  id+=ids.delta()
  const rol=textos[roles.entero()],tipo=tipos.entero()
  if(tipo===1&&contornos.has(id))partes.push([rol,contornos.get(id)])
 }
 if(partes.length)guardar('r'+f[1],t,partes)
}
let pos=0
while(pos<archivo.length){
 const largo=archivo.readUInt32BE(pos);pos+=4
 const cab=simple(archivo.subarray(pos,pos+=largo))
 const blob=simple(archivo.subarray(pos,pos+=cab[3])),b=blob[1]||inflateSync(blob[3])
 if(cab[1].toString()==='OSMHeader'){console.error(new Date(simple(b)[32]*1000).toISOString());continue}
 textos=[]
 campos(b,(k,v)=>{
  if(k===1)campos(v,(_,s)=>textos.push(s.toString()))
  if(k===2)campos(v,(tipo,c)=>{if(tipo===2)densos(c);if(tipo===3)via(c);if(tipo===4)relacion(c)})
  if((k===17&&v!==100)||((k===19||k===20)&&v!==0))throw Error('Verifica la escala del PBF')
 })
}
console.error({nodos:nodos.size,registros:contador})
