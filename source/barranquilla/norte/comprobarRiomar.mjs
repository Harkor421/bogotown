// Desde la raíz, node source/barranquilla/norte/comprobarRiomar.mjs
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
import {instalarTerreno} from '../../../dist/barranquilla/terreno.js'
import {ocupa} from '../../../dist/barranquilla/huellas.js'
import {riomar} from '../../../dist/barranquilla/riomar.js'

const bytes=nombre=>gunzipSync(readFileSync(new URL('../../../dist/barranquilla/datos/'+nombre+'.bin',import.meta.url)))
const leer=nombre=>JSON.parse(bytes(nombre))
instalarTerreno(leer('terreno'))
const anillos=leer('barrios').find(([n])=>n==='Riomar')[3]
const enBarrio=(x,z)=>anillos.some(p=>ocupa(p,x*10,z*10,0))
const ids=[711807135,1159178227,1159178228,711807129,1159178226,674911429,674911430,711807133,711807134,697242600,562640475]
const plantas=[]
for(let q=0;q<leer('base').parte;q++){
  const b=bytes('huellas'+q)
  let k=0
  while(k<b.length){
    const i=b.readInt8(k),j=b.readInt8(k+1),n=b.readUInt16LE(k+2)
    k+=4
    for(let r=0;r<n;r++){
      const id=b.readUInt32LE(k),v=b.readUInt16LE(k+4)
      k+=8
      if(i>=-6&&i<=-5&&j>=-6&&j<=-5){
        const p=[]
        for(let a=0;a<v;a++)p.push(i*256+b.readInt16LE(k+a*4)*.1,j*256+b.readInt16LE(k+a*4+2)*.1)
        plantas.push({id,p})
      }
      k+=v*4
    }
  }
}
assert.equal(new Set(riomar.map(p=>p.id)).size,4)
const suprimir=[]
for(const lugar of riomar){
  assert.ok(Number.isFinite(lugar.a)&&enBarrio(lugar.x,lugar.z),lugar.id)
  assert.ok(!plantas.some(({p})=>ocupa(p,lugar.x,lugar.z,1.2)),lugar.id+' dentro de una edificación')
  for(const [x,z] of lugar.ocultar){
    const corresponde=plantas.filter(({p})=>ocupa(p,x,z,0))
    assert.equal(corresponde.length,1,lugar.id)
    suprimir.push(corresponde[0].id)
  }
}
assert.deepEqual(suprimir,ids)
// El lienzo simulado permite verificar geometría y matrices sin un navegador.
// No comprueba las fuentes, la iluminación o los materiales en pantalla.
globalThis.document={createElement(){
 const grad={addColorStop(){}}
 return {getContext:()=>new Proxy({createLinearGradient:()=>grad,createRadialGradient:()=>grad},{get:(o,n)=>o[n]??(()=>{})})}
}}
for(const detalle of [false,true]){
  let total=0
  for(let i=-6;i<=-5;i++)for(let j=-6;j<=-5;j++){
    const d=tallerUrbano(i,j,detalle)
    for(const p of riomar)p.dibujar(d)
    const g=d.terminar()
    for(const obj of g.children){
      if(!obj.isInstancedMesh)continue
      const a=obj.instanceMatrix.array
      assert.ok(a.every(Number.isFinite)&&obj.instanceColor.array.every(Number.isFinite))
      total+=obj.count
      for(let k=0;k<a.length;k+=16)assert.ok(enBarrio(a[k+12],a[k+14]))
    }
  }
  assert.ok(total>0)
  console.log(detalle?'Cerca':'Lejos',total,'instancias')
}
console.log(riomar.length,'vistas de Riomar y',ids.length,'huellas verificadas')
