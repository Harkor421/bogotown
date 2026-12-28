// Comparar los triángulos de la malla detallada y la altitud usada al conducir.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../../../dist/three.module.min.js'
import {huecos,seleccionarCalzada,relieve,cotaHueco} from '../../../dist/barranquilla/pavimento.js'
import {cota,instalarTerreno,superficie} from '../../../dist/barranquilla/terreno.js'
const leer=n=>JSON.parse(gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/'+n+'.bin',import.meta.url))))
const d=leer('terreno'),vasos=leer('suelos').filter(q=>q[1]===9)
const {registro}=JSON.parse(readFileSync(new URL('piscinas.json',import.meta.url)))
instalarTerreno(d)
for(const x of [-3893.27,-2048,-102.5,-.2,0,3,256,1291]){
 for(const f of [-Number.EPSILON,Number.EPSILON]){
  assert.ok(Math.abs(cota(x,f)-cota(x,0))<.00002)
  assert.ok(Math.abs(cota(f,x)-cota(0,x))<.00002)
 }
}
const claves=new Set()
for(const [x,z,v] of [...d.terrazas,...d.firenze]){
 assert.ok(Math.abs(cota(x,z)-v/1000)<.00003)
 for(const u of [-.01,.01])for(const w of [-.01,.01])claves.add(Math.floor((x+u)/256)*1000+Math.floor((z+w)/256))
}
let comprobadas=0
for(const [osm,,p] of vasos){
 const [,nivelada,h]=registro.find(q=>q[0]===osm)
 if(!nivelada)continue
 for(let i=0;i<p.length;i+=2)assert.ok(Math.abs(cota(p[i]/10,p[i+1]/10)-h)<.00051)
 comprobadas++
}
assert.equal(comprobadas,340)
// La calzada con daños conserva la cota y la diagonal en TODA la
// manzana, incluidas las celdas refinadas alrededor de las piscinas.
for(const q of huecos){
 seleccionarCalzada(q.id)
 const i=Math.floor(q.x/256),j=Math.floor(q.z/256)
 const g=superficie(T,null,relieve(T,null,i,j),i,j)
 const p=g.attributes.position,ix=g.index.array
 for(let n=0;n<ix.length;n+=3){
  let x=0,z=0,y=0
  for(const k of [ix[n],ix[n+1],ix[n+2]]){
   const X=p.getX(k)+i*256+128,Z=p.getZ(k)+j*256+128
   x+=X;z+=Z;y+=p.getY(k)-cotaHueco(X,Z)
  }
  assert.ok(Math.abs(cota(x/3,z/3)-y/3)<.00045,q.id+' / '+n)
 }
 g.dispose()
}
seleccionarCalzada()
let triangulos=0
for(const k of claves){
 const i=Math.round(k/1000),j=k-1000*i
 const g=superficie(T,null,null,i,j),p=g.attributes.position,ix=g.index.array
 assert.equal(p.count,g.attributes.uv.count)
 for(let n=0;n<ix.length;n+=3){
  const a=ix[n],b=ix[n+1],c=ix[n+2]
  const x=(p.getX(a)+p.getX(b)+p.getX(c))/3+256*i+128
  const z=(p.getZ(a)+p.getZ(b)+p.getZ(c))/3+256*j+128
  const y=(p.getY(a)+p.getY(b)+p.getY(c))/3
  assert.ok(Math.abs(cota(x,z)-y)<.00003,k+' / '+n)
  triangulos++
 }
 g.dispose()
}
console.log({comprobadas,celdas:claves.size,triangulos})
