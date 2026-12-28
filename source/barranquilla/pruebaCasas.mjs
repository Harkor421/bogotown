// node pruebaCasas.mjs /ruta/al/juego/dist
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
const base=resolve(process.argv[2]||'./dist','barranquilla')
const importar=archivo=>import(pathToFileURL(resolve(base,archivo)).href)
const {detalleCasa,materialVisto}=await importar('casas.js')
const {cargar,lotes}=await importar('geografia.js')
const f=globalThis.fetch
globalThis.fetch=async p=>new Response(readFileSync(resolve(base,p)))
const red=await cargar(()=>{})
globalThis.fetch=f
const modelo={tipo:'casa',frente:1,osm:72166752,semilla:3137053786}
const pintar=(b,l,p,h,trazar,pared=1)=>detalleCasa(b,l,p,h,trazar,null,0xffecd7,pared)
for(const cambio of [{tipo:'comercio'},{tipo:'bodega'},{tipo:'torre'},{censo:[1,'Tienda']},{especial:'aduana'},
 {ficha:{material:'glass'}},{ficha:{nombre:'Centro'}},{retranqueos:[{}]},{materiales:[3,0,2,0,1]},
 {numeracion:[72166752,1,'',1,25,1,5]}])
 assert.equal(pintar({...modelo,...cambio},6,1,3,assert.fail),false)
for(const [l,p,h,pared] of [[3.9,1,3],[14.1,1,3],[7,0,3],[8,3,3],[5,1,3,25],[6,2,3,29]])
 assert.equal(pintar(modelo,l,p,h,assert.fail,pared),false)
for(const tipo of [3,4,5])assert.ok(pintar({...modelo,materiales:[3,0,tipo,0,1]},6,1,3,()=>{}))
for(const l of [4,5.2,6.85,10,14])for(const p of [1,2])for(const x of [.1,.4,.7,.96]){
 const b={...modelo,numeracion:[modelo.osm,1,'',0,Math.round(x*l*10),1]}
 const uno=[],dos=[]
 assert.ok(pintar(b,l,p,3.12,(...a)=>uno.push(a)))
 assert.ok(pintar(b,l,p,3.12,(...a)=>dos.push(a)))
 assert.deepEqual(uno,dos)
 const puerta=uno.find(a=>a[2]===.043&&a[1]===.094)
 assert.ok(Math.abs(puerta[0]+puerta[3]/2+l*.5-b.numeracion[4]*.1)<.94)
}
for(const material of ['wood','cement_block'])assert.ok(pintar({...modelo,ficha:{material}},6,1,3,()=>{}))
let altoBase,ancho,H,tris,ventana,validos=0,total=0,extra=0,maximo=0,placas=0,dos=0
const {max,min,abs}=Math
function plano(x,y,z,u,e,a,v,h,d,id,s,t,col,op=1,x0=0,y0=0){
 if(!tris)assert.ok(abs(x+ancho*.5)<.0001&&abs(u-ancho)<.0001&&y<0&&abs(y+h-altoBase)<.001&&z===0)
 if(z===.042&&y<2)ventana=true
 if(!Number.isFinite(x+y+z+u+e+a+v+h+d+id+s+t+col+op+x0+y0)||
   min(x,x+u,x+v,x+u+v)<-ancho/2-.0001||max(x,x+u,x+v,x+u+v)>ancho/2+.0001||
   max(y,y+e,y+h,y+h+e)>H+.001||min(y,y+e,y+h,y+h+e)<-.101||
   max(z,z+a,z+d,z+a+d)>.481||y<2&&max(z,z+a,z+d,z+a+d)>.149||
   id<0||id>=32||id>=8&&(x0<0||x0+s>1||y0<0||y0+t>1)||!(u*h-e*v||a*h-e*d||a*v-u*d))
  assert.fail(JSON.stringify({ancho,H,x,y,z,u,e,a,v,h,d,id,s,t,col,op,x0,y0}))
 tris+=2
}
for(const m of red.manzanas.values())for(const b of lotes(m)){
 if(!b.huella||b.tipo!=='casa'||b.ficha?.nombre||b.censo||b.retranqueos)continue
 const p=b.huella,i=2*b.frente,j=(i+2)%p.length
 ancho=Math.hypot(p[j]-p[i],p[j+1]-p[i+1])
 if(!(ancho>=4&&ancho<=14))continue
 H=b.h
 const pisos=b.pisos||max(1,Math.round(H/3.2))
 altoBase=materialVisto(b)?H/pisos:H
 tris=0;ventana=false
 if(!pintar(b,ancho,pisos,H/pisos,plano))continue
 assert.ok(ventana,'Se ha de conservar al menos una ventana a nivel de calle')
 validos++;total+=tris
 if(b.numeracion?.[5]===1&&b.numeracion[1]===b.frente)placas++
 if(pisos===2)dos++
 const anterior=2*pisos+12+(b.materiales?.[4]>=2&&!b.ficha?.material?20:0)
 extra+=tris-anterior
 maximo=max(maximo,tris)
}
assert.ok(validos>0&&extra/validos<=115)
console.log({validos,dos,placas,triangulosPorFrente:total/validos,extraPorFrente:extra/validos,maximo})
