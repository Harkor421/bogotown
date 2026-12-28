// Ejecutar desde cualquier directorio con Node 20 o posterior.
import {strict as assert} from 'node:assert'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {portales,dibujarPorteria} from '../../../dist/barranquilla/porterias.js'

const ruta=new URL('../../../dist/barranquilla/datos/residencias.bin',import.meta.url)
const {lista}=JSON.parse(gunzipSync(readFileSync(ruta)))
function distanciaAlLindero({x,z},p){
 let distancia=Infinity
 for(let i=2;i<p.length;i+=2){
  const a=p[i-2]/10,b=p[i-1]/10,u=p[i]/10-a,v=p[i+1]/10-b
  const t=Math.min(1,Math.max(0,((x-a)*u+(z-b)*v)/(u*u+v*v||1)))
  distancia=Math.min(distancia,Math.hypot(x-a-u*t,z-b-v*t))
 }
 return distancia
}
let modelos=0
for(const [id,p] of Object.entries(portales)){
 const inmueble=lista.find(e=>e[0]===+id)
 assert.ok(inmueble,id+' sin polígono')
 const dist=distanciaAlLindero(p,inmueble[6])
 assert.ok(dist<.15,id+' dista '+dist+' m del lindero')
 const piezas=[],d={}
 for(const [tipo,n] of Object.entries({caja:8,viga:8,esfera:7,tronco:7,aviso:6})){
  d[tipo]=(...args)=>{
   const mensaje=id+' '+tipo+' '+args.join(',')
   assert.equal(args.length,n,mensaje)
   assert.ok(args.every((a,i)=>tipo==='aviso'&&i===3?a.length>0:Number.isFinite(a)),mensaje)
   if(tipo==='aviso'){
    assert.ok(args[4]>0&&args[5]>0,mensaje)
   }else{
    const color=args.at(-1)
    assert.ok(Number.isInteger(color)&&color>=0&&color<=0xffffff,mensaje)
    if(tipo!=='viga')assert.ok(args.slice(3,6).every(v=>v>0),mensaje)
    else assert.ok(args[6]>0,mensaje)
    // Las cajas son muros y carpinterías. La palma puede volar sobre el andén.
    if(tipo==='caja'){
     const [x,y,z,w,h,f,a]=args,c=Math.abs(Math.cos(a)),s=Math.abs(Math.sin(a))
     const fronda=+id===839491676&&y-h/2>4.5
     assert.ok(z+(w*s+f*c)/2<(fronda?1.25:.35),mensaje)
     assert.ok(Math.abs(x)+(w*c+f*s)/2<p.ancho/2+(fronda?1:.5),mensaje)
    }
   }
   piezas.push([tipo,...args])
  }
 }
 const hecho=dibujarPorteria(+id,d,p.ancho)
 if(+id===968843054){
  assert.ok(!hecho&&!piezas.length,'Firenze tiene alzado independiente')
 }else{
  assert.ok(hecho&&piezas.length>25&&piezas.length<225,'Número de piezas en '+id)
  modelos++
 }
 console.log(inmueble[1],dist.toFixed(3)+' m',piezas.length+' piezas')
}
assert.equal(modelos,7)
assert.equal(dibujarPorteria(0,{}),false)
