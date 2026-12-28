// node source/barranquilla/parques/comprobarArte.mjs ../baq.ndjson
import assert from 'node:assert/strict'
import {readFileSync,createReadStream} from 'node:fs'
import {createInterface} from 'node:readline'

const url=new URL('../../../dist/barranquilla/parquesArte.js',import.meta.url)
const modulo=await import('data:text/javascript;base64,'+readFileSync(url).toString('base64'))
const {parquesPropios,llegadasParque,decorarParque}=modulo
assert.equal(new Set(parquesPropios).size,10)
assert.deepEqual(Object.keys(llegadasParque).map(Number),parquesPropios)
const contornos=new Map()
const datos=createInterface({input:createReadStream(process.argv[2]||'../baq.ndjson')})
for await(const fila of datos){
  const [id,t,p]=JSON.parse(fila)
  if(!parquesPropios.includes(id))continue
  assert.equal(t.leisure,'park')
  contornos.set(id,p.map(v=>v/10))
}
assert.equal(contornos.size,parquesPropios.length)

function dentro(p,x,z){
  let incluido=false
  for(let i=2;i<p.length;i+=2){
    const [a,b,c,d]=p.slice(i-2,i+2)
    if((b>z)!==(d>z) && x<a+(c-a)*(z-b)/(d-b))incluido=!incluido
  }
  return incluido
}

const aridad={caja:8,viga:8,tronco:7,esfera:7,arbol:4,banca:3,farol:2,aviso:4}
function control(id){
  const p=contornos.get(id)
  const [px,pz,X,Z]=llegadasParque[id]
  assert.ok(dentro(p,px,pz)&&dentro(p,X,Z),'Llegada fuera del parque '+id)
  let cuenta=0
  function punto(x,z){
    assert.ok(dentro(p,x,z),'Pieza fuera de '+id+' en '+x+','+z)
    assert.ok(Math.hypot(px-x,pz-z)>2,'Llegada obstruida en '+id)
  }
  const d=Object.fromEntries(Object.entries(aridad).map(([tipo,n])=>[tipo,(...args)=>{
    cuenta++
    assert.equal(args.length,n,tipo)
    const esTexto=tipo==='aviso'||tipo==='arbol'
    if(esTexto)assert.equal(typeof args.at(-1),'string')
    assert.ok(args.slice(0,esTexto?-1:n).every(Number.isFinite),tipo+' con valor inválido')
    const [x,y,z,w,h,l,a]=args
    if(tipo==='caja'){
      for(const b of [-w/2,w/2])for(const c of [-l/2,l/2]){
        punto(x+Math.cos(a)*b+Math.sin(a)*c,z-Math.sin(a)*b+Math.cos(a)*c)
      }
    }else if(tipo==='viga'){
      punto(x,z)
      punto(w,l)
      assert.ok(Math.hypot(w-x,h-y,l-z)>0)
    }else if(tipo==='tronco'||tipo==='esfera'){
      const rx=tipo==='esfera'?w:Math.max(w,h), rz=tipo==='esfera'?l:rx
      punto(x-rx,z)
      punto(x+rx,z)
      punto(x,z-rz)
      punto(x,z+rz)
    }else punto(x,y)
  }]))
  decorarParque(id,d)
  assert.ok(cuenta>0,'Parque vacío '+id)
  return cuenta
}
console.log(parquesPropios.length,'parques validados con',parquesPropios.map(control).reduce((a,b)=>a+b,0),'piezas')
