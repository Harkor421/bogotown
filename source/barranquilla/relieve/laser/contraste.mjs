// Ejecución local. No cambia las elevaciones de la escena.
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {gunzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
const propio=fileURLToPath(new URL('.',import.meta.url))
const juego=path.resolve(process.argv[2]||path.join(propio,'../../../../dist/barranquilla'))
const datos=path.resolve(process.argv[3]||path.join(propio,'muestra'))
const mod=n=>import(pathToFileURL(path.join(juego,n+'.js')).href)
const {cota,instalarTerreno}=await mod('terreno')
const {avanzar,puntoCalle}=await mod('callejero')
const {lotes,cargar,celdas}=await mod('geografia')
const {ocupa}=await mod('huellas')
globalThis.fetch=async url=>new Response(fs.readFileSync(path.resolve(juego,url)))
const red=await cargar(()=>{}),terreno=fs.readFileSync(path.join(juego,'datos/terreno.bin'))
instalarTerreno(JSON.parse(gunzipSync(terreno)))
const grid=JSON.parse(fs.readFileSync(path.join(propio,'geoid.json')))
const {floor,min,max,round,hypot,abs}=Math
const suma=q=>q.reduce((a,b)=>a+b,0)
const media=q=>q.length?suma(q)/q.length:null
const mediana=q=>{if(!q.length)return null;const z=[...q].sort((a,b)=>a-b);return (z[floor(z.length/2)]+z[floor((z.length-1)/2)])/2}
const resumen=q=>({n:q.length,media:media(q),mediana:mediana(q),mediana_absoluta:mediana(q.map(abs)),media_absoluta:media(q.map(abs))})
function geoid(lat,lon){
 const px=(lon+180)*24-2523,py=(90-lat)*24-1895,x=floor(px),y=floor(py)
 if(!(x>=0&&y>=0&&x<2&&y<2))throw Error('Fuera del fragmento de EGM2008')
 const fila=i=>grid[i][x]*(1+x-px)+grid[i][x+1]*(px-x)
 return fila(y)*(1+y-py)+fila(y+1)*(py-y)
}
const cache=new Map()
function enHuella(x,z,m){
 let existe=false
 celdas(x,z,220,k=>{
  if(existe)return
  if(!cache.has(k))cache.set(k,lotes(red.manzanas.get(k)))
  for(const b of cache.get(k)){
   if(!b.huella||abs(b.x-x)>b.w+b.d+m||abs(b.z-z)>b.w+b.d+m)continue
   if(ocupa(b.huella,x,z,m)){existe=true;return}
  }
 })
 return existe
}
const csv=f=>{
 const p=path.join(datos,f)
 const original=fs.existsSync(p)?fs.readFileSync(p):gunzipSync(fs.readFileSync(p+'.gz'))
 return original.toString().trim().split(/\r?\n/).slice(1).map(s=>s.split(','))
}
const tabla=JSON.parse(fs.readFileSync(path.join(propio,'granulos.json')))
const fotones=[],segmentos=[],haces=[]
const inicio=puntoCalle(red,'41840_275')
if(inicio.s.nombre!=='Transversal 44')throw Error('Cambió el orden de las vías')
for(const {fecha,rgt,atl08}of tabla){
 const id=rgt+'_'+fecha,proceden=csv('perfil-'+id+'.csv'),lecturas=csv('fotones-'+id+'.csv')
 for(const [i,f,lon,lat,h,sigma,,,,beam,n]of proceden){
  if(n!==atl08)throw Error('Identificador cambiado '+n)
  if(abs(+h)>1000)continue
  const x=(+lon+74.8)*109288,z=(11-lat)*110615,H=h-geoid(lat,+lon)
  segmentos.push({fecha,rgt,beam,i,f,x,z,H,sigma:+sigma,delta:cota(x,z)-H})
 }
 for(const [beam,lat,lon,h,c]of lecturas){
  if(+c!==4||abs(+h)>1000)continue
  const x=(+lon+74.8)*109288,z=(11-lat)*110615,H=h-geoid(lat,+lon)
  const dist=hypot(x-inicio.x,z-inicio.z)
  const b=red.cerca(x,z,1,25)
  const via=b&&b.s.nombre&&!(b.s.flags&2)?b.s.nombre:''
  const margen=b?b.s.an*.5-b.d:-100
  const libre=via&&margen>=1&&!red.agua(x,z)&&!enHuella(x,z,8)
  fotones.push({fecha,rgt,beam,lat:+lat,lon:+lon,x,z,H,delta:cota(x,z)-H,dist,via,margen,libre:!!libre,tramo:b?.s.id})
 }
 for(const beam of new Set(proceden.map(q=>q[9]))){
  const p=fotones.filter(t=>t.fecha===fecha&&t.beam===beam)
  const z=segmentos.filter(t=>t.fecha===fecha&&t.beam===beam)
  const region=p.filter(t=>t.libre)
  haces.push({fecha,rgt,beam,n03:p.length,n08:z.length,cerca:p.length?min(...p.map(t=>t.dist)):null,calzada:region.length,ancha:region.filter(t=>t.margen>=5.5).length})
 }
}
function agrupar(desfase=0,margenMin=1,dispMax=.8){
const agrupados=new Map()
for(const t of fotones.filter(t=>t.libre&&t.margen>=margenMin)){
 const k=[t.fecha,t.beam,t.via,floor((t.z+desfase)/8)].join('/')
 if(!agrupados.has(k))agrupados.set(k,[])
 agrupados.get(k).push(t)
}
const grupos=[]
for(const arr of agrupados.values()){
 // Un solo valor por metro para no sobreponderar pulsos con muchos retornos.
 const unicos=[...new Set(arr.map(t=>floor(t.z)))].map(i=>{
  const candidatos=arr.filter(t=>floor(t.z)===i).sort((a,b)=>a.H-b.H)
  return candidatos[floor(candidatos.length/2)]
 })
 if(unicos.length<3)continue
 const valores=k=>unicos.map(q=>q[k])
 const disp=max(...valores('H'))-min(...valores('H'))
 const {fecha,rgt,beam,via,tramo}=arr[0]
 const m=k=>mediana(valores(k))
 grupos.push({fecha,rgt,beam,via,tramo,n:arr.length,metros:unicos.length,x:m('x'),z:m('z'),dist:m('dist'),margen:min(...valores('margen')),H:m('H'),disp,delta:m('delta'),coherente:disp<=dispMax})
}
return grupos
}
const grupos=agrupar(),buenos=grupos.filter(t=>t.coherente)
const pruebas=[]
for(const [desfase,margen,dispersion] of [[0,1,.8],[4,1,.8],[0,1,.5],[0,1,1.2],[0,2,.8],[0,5.5,.8]]){
 const muestra=agrupar(desfase,margen,dispersion).filter(t=>t.coherente)
 pruebas.push({desfase,margen,dispersion,...resumen(muestra.map(t=>t.delta))})
}
const porCruce=new Map()
for(const q of buenos){
 const k=[q.fecha,q.beam,q.tramo].join('_')
 if(!porCruce.has(k))porCruce.set(k,[])
 porCruce.get(k).push(q)
}
const galeria=[]
for(const id of ['15047_1064','41840_275','14053_94','34059_79','13990_59','68904_87']){
 const q=puntoCalle(red,id)
 let d=Infinity,desde=Infinity,estacion,fecha,beam
 for(let i=0;i<=120;i++){
  const p=avanzar(q,i)
  if(p.s.nombre!==q.s.nombre||p.dir<0&&(p.s.flags&5))break
  for(const r of fotones){
   const dist=(p.x-r.x)**2+(p.z-r.z)**2
   if(i===0&&dist<desde)desde=dist
   if(dist<d){d=dist;estacion=i;fecha=r.fecha;beam=r.beam}
  }
 }
 galeria.push({id,nombre:q.s.nombre,distanciaInicio:Math.sqrt(desde),distancia120:Math.sqrt(d),estacion,fecha,beam})
}
const ejes=resumen([...porCruce.values()].map(lista=>mediana(lista.map(t=>t.delta))))
const porFecha=tabla.map(({fecha})=>({fecha,...resumen(buenos.filter(t=>t.fecha===fecha).map(t=>t.delta))}))
const totales={sha256:createHash('sha256').update(terreno).digest('hex'),atl03:fotones.length,atl08:segmentos.length,
 distanciaMinima:min(...fotones.map(q=>q.dist)),sobreVia:fotones.filter(t=>t.libre).length,
 huellaCompleta:fotones.filter(t=>t.libre&&t.margen>=5.5).length,
 grupos:grupos.length,coherentes:resumen(buenos.map(t=>t.delta)),coherentesCompletos:resumen(buenos.filter(t=>t.margen>=5.5).map(t=>t.delta)),atl08_sigma_le1:resumen(segmentos.filter(t=>t.sigma<=1&&t.sigma>=0).map(t=>t.delta))}
// Comparación espacial con la red vertical disponible. El corredor actual usa 08001008 para situar el ajuste.
const igac=process.argv[4]||path.join(propio,'../base_control_igac.csv')
const senales=fs.readFileSync(igac,'utf8').trim().split(/\r?\n/).slice(1).map(q=>q.split(','))
const coincidencias=[]
for(const [id,lat,lon,x,z,distrito,anio,orden,h]of senales){
 if(distrito!=='1')continue
 const distancia=t=>hypot(x-t.x,z-t.z)
 const alrededor=fotones.filter(t=>distancia(t)<=30).sort((a,b)=>distancia(a)-distancia(b))
 if(!alrededor.length)continue
 const [c]=alrededor,altura=alrededor.map(q=>q.H)
 coincidencias.push({id,anio,orden,referencia:+h,modelo:cota(+x,+z),fechaCercano:c.fecha,beamCercano:c.beam,
  n:altura.length,distMin:distancia(c),distMax:distancia(alrededor.at(-1)),min:min(...altura),mediana:mediana(altura),max:max(...altura),
  juegoMenosLaser:resumen(alrededor.map(t=>t.delta)),sobreCalzada:resumen(alrededor.filter(t=>t.libre).map(t=>t.delta))})
}
const margenAmplio=agrupar(0,5.5,.8).filter(t=>t.coherente)
const cifras={totales,galeria,coincidencias,pruebas,ejes,porFecha,haces,margenAmplio,grupos}
console.log(JSON.stringify(cifras,(k,v)=>typeof v==='number'?round(v*1000)/1000:v,2))
