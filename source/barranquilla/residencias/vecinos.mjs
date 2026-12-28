import fs from 'node:fs'
import {resolve,join} from 'node:path'
import {pathToFileURL} from 'node:url'
const [raiz,salida]=process.argv.slice(2)
const importar=nombre=>import(pathToFileURL(resolve(raiz,nombre+'.js')).href)
const {cargar,lotes,celdas}=await importar('geografia')
const lista=JSON.parse(fs.readFileSync(join(salida,'residencias.json'),'utf8'))
globalThis.fetch=async src=>new Response(fs.readFileSync(resolve(raiz,src)))
const elegibles=[];const red=await cargar(()=>{}),cache=new Map(),conteo=[]
function dentro(x,z,p){
 let si=false
 for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)
  if((p[i+1]>z)!==(p[j+1]>z)&&x<(p[j]-p[i])*(z-p[i+1])/(p[j+1]-p[i+1])+p[i])si=!si
 return si
}
for(const [id,n,d,clave,u,v,p] of lista){
 if(![1566988437,1424375297,787186307].includes(id))continue
 let r=0,edificios=0,catastro=0,centrados=0,h=0
 for(let i=0;i<p.length;i+=2)r=Math.max(r,Math.abs(p[i]*.1-u),Math.abs(p[i+1]*.1-v))
 celdas(u,v,r+40,k=>{
  if(!cache.has(k))cache.set(k,lotes(red.manzanas.get(k)))
  for(const b of cache.get(k)){
   if(Math.abs(b.x-u)>r+40||Math.abs(b.z-v)>r+40)continue
   if(b.huella)elegibles.push([id,b.osm||'cat'+b.catastro,[...b.huella]])
   const en=dentro(b.x*10,b.z*10,p)
   let vertice=false
   if(!en&&b.huella)for(let i=0;i<b.huella.length&&!vertice;i+=2)vertice=dentro(b.huella[i]*10,b.huella[i+1]*10,p)
   if(en||vertice){edificios++;if(en)centrados++;if(b.catastro)catastro++;h=Math.max(h,b.h)}
  }
 })
 conteo.push({id,n,centrados,centroOVertice:edificios,catastro,maximo:h})
}
fs.writeFileSync(join(salida,'vecinos.json'),JSON.stringify(elegibles))
const sin=conteo.filter(q=>q.centroOVertice===0)
console.log('Sin centro',conteo.filter(q=>!q.centrados).length,'sin centro o vértice',sin.length,sin.map(q=>q.n))
console.log('Total centros',conteo.reduce((s,q)=>s+q.centrados,0))
