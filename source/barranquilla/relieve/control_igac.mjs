// Contraste de la cota realmente usada por el motor frente a la red de nivelación.
// Se ejecuta desde source/barranquilla/relieve. El primer argumento opcional
// es la ruta a dist/barranquilla de otra copia del juego.
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'

const raiz=process.argv[2]?pathToFileURL(resolve(process.argv[2])+'/'):new URL('../../../dist/barranquilla/',import.meta.url)
const {instalarTerreno,cota}=await import(new URL('terreno.js',raiz))
const terreno=readFileSync(new URL('datos/terreno.bin',raiz))
instalarTerreno(JSON.parse(gunzipSync(terreno)))
const local=archivo=>new URL(archivo,import.meta.url)
const [cabecera,...lineas]=readFileSync(local('base_control_igac.csv'),'utf8').trim().split(/\r?\n/)
const columnas=cabecera.split(',')
const salida=[cabecera+',cota_juego_m,juego_menos_igac_m']
const puntos=[]
const redondear=n=>Math.round(n*1000)/1000
for(const linea of lineas){
 const partes=linea.split(',')
 assert.equal(partes.length,columnas.length)
 const p=Object.fromEntries(columnas.map((campo,i)=>[campo,partes[i]]))
 const altura=cota((+p.lon+74.8)*109288,(11-p.lat)*110615)
 const diferencia=altura-p.cota_igac_m
 assert(Number.isFinite(diferencia))
 salida.push(linea+','+altura.toFixed(3)+','+diferencia.toFixed(3))
 puntos.push({...p,modelo:diferencia,dsm:+p.residuo_m})
}
assert(new Set(puntos.map(p=>p.id)).size===puntos.length)
assert(puntos.length>0)
function estadisticas(lista){
 const v=lista.slice().sort((a,b)=>a-b)
 const abs=v.map(Math.abs).sort((a,b)=>a-b)
 const media=a=>a.reduce((s,e)=>s+e,0)/a.length
 function percentil(a,p){
  const j=(a.length-1)*p,i=Math.floor(j)
  return a[i]+(j-i)*(a[Math.ceil(j)]-a[i])
 }
 return {
  sesgoMedio_m:redondear(media(v)),
  medianaDiferencia_m:redondear(percentil(v,.5)),
  medianaAbsoluta_m:redondear(percentil(abs,.5)),
  mediaAbsoluta_m:redondear(media(abs)),
  p90Absoluto_m:redondear(percentil(abs,.9)),
  maximoAbsoluto_m:redondear(abs.at(-1))
 }
}
function resumen(filas){
 return {n:filas.length,dsm:estadisticas(filas.map(p=>p.dsm)),juego:estadisticas(filas.map(p=>p.modelo))}
}
const distrito=puntos.filter(p=>p.distrito==='1')
const reporte={
 sha256Terreno:createHash('sha256').update(terreno).digest('hex'),
 recorte:resumen(puntos),distrito:resumen(distrito),
 distritoPrimerOrden2024:resumen(distrito.filter(p=>p.orden==='1'&&p.anio==='2024'))
}
writeFileSync(local('control_igac.csv'),salida.join('\n')+'\n')
writeFileSync(local('control_igac.json'),JSON.stringify(reporte,null,2)+'\n')
console.log(reporte)
