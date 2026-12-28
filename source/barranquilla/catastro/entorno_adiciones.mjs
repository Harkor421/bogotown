// Reúne contornos activos de modelos propios, pisos en retranqueo y reservas de hitos.
import {readFileSync,readdirSync,writeFileSync} from 'node:fs'
import {gzipSync} from 'node:zlib'
import {join,resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
const dir=resolve(process.argv[2])
const modulo=n=>import(pathToFileURL(join(dir,'../'+n+'.js')))
const {cargar,lotes,lugares}=await modulo('geografia')
const {silueta}=await modulo('retranqueos')
const {porLugar}=await modulo('sucursales')
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(dir).filter(f=>f.endsWith('.bin')).map(f=>
 [f.slice(0,-4),readFileSync(join(dir,f)).toString('base64')]))
// Si el juego ya carga la capa nueva, suprimirla solo en la copia en memoria.
globalThis.BAQ_DATOS.adiciones_305=gzipSync('{}').toString('base64')
const red=await cargar(()=>{})
delete globalThis.BAQ_DATOS
const aleros=[],cajas=[],reservas=[],muni=[],superiores=[],locales=[],especiales=[]
for(const [, ,x,z, , ,p] of lugares){
 reservas.push([x,z,75])
 if(p)reservas.push([...p,26])
}
const propios=new Set()
for(const {x,z,osm} of porLugar.values()){
 if(osm)propios.add(osm)
 if(Number.isFinite(x+z))reservas.push([x,z,36])
}
let activas=0
for(const m of red.manzanas.values())for(const b of lotes(m)){
 activas++
 if(b.frente!==undefined&&b.huella&&!b.especial){
   const p=b.huella,i=b.frente*2,j=(i+2)%p.length
   const m=b.ficha?.nombre?1.01:b.tipo==='torre'?0.65:0.43
   aleros.push(Math.round(p[i]*10),Math.round(p[i+1]*10),Math.round(p[j]*10),Math.round(p[j+1]*10),m)
 }
 if(b.h>=11.99||b.w>=20.99||b.especial)for(const e of silueta(b)){
   cajas.push(e.x,e.z,e.w,e.d,e.a)
 }
 if(b.especial||propios.has(b.osm)||b.parcela)especiales.push(Array.from(b.huella))
 if(b.catastro!==undefined)muni.push([b.catastro,Array.from(b.huella)])
 else if(b.parcela)locales.push(Array.from(b.huella))
 if(b.retranqueos)for(const piso of b.retranqueos)for(const p of piso.anillos)superiores.push(Array.from(p))
}
for(const [tipo,l] of [['aleros',aleros],['cajas',cajas]]){
 if(!l.every(Number.isFinite))throw Error('Valores no válidos de '+tipo)
 writeFileSync(process.argv[3]+'.'+tipo,new Uint8Array(new Float64Array(l).buffer))
}
writeFileSync(process.argv[3],JSON.stringify({activas,reservas,muni,superiores,locales,especiales}))
console.log({activas,reservas:reservas.length,municipales:muni.length,superiores:superiores.length,locales:locales.length,especiales:especiales.length})
