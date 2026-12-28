// Contraste del corredor junto a 08001008. Sin --aplicar solo calcula el informe.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync,readdirSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
import {instalarTerreno,cota,rasante} from '../../../dist/barranquilla/terreno.js'
import {cargar} from '../../../dist/barranquilla/geografia.js'
const dir=new URL('../../../dist/barranquilla/datos/',import.meta.url)
const fichero=new URL('terreno.bin',dir)
const d=JSON.parse(gunzipSync(readFileSync(fichero)))
delete d.corredor
delete d.fondo
instalarTerreno(d)
globalThis.BAQ_DATOS=Object.fromEntries(readdirSync(dir).filter(s=>s.endsWith('.bin')).map(f=>[f.slice(0,-4),readFileSync(new URL(f,dir)).toString('base64')]))
const red=await cargar(()=>{})
const {min,max,hypot,abs,round,PI}=Math
const x0=(-74.84039363+74.8)*109288,z0=(11-10.99923123)*110615,igac=36.61352
const q=red.cerca(x0,z0,1,20)
assert.equal(q.s.id,121033)
const ux=q.s.dx,uz=q.s.dz
const pesos=t=>t>=1?0:t<=0?1:1-t*t*(3-2*t)
function ajuste(x,z){
 const u=x-x0,v=z-z0
 const l=ux*u+uz*v,r=uz*u-ux*v
 const longitudinal=pesos(abs(l)/340)
 // La transición oriental termina antes de la primera curva de nivel
 // de la ladera. Un tramo central lineal limita la pendiente de los accesos.
 const s=min(1,max(0,-r/120)),a=.18
 const lado=r>=0?pesos((r-40)/100):s<a?1-s*s/(2*a*(1-a)):
   s>1-a?(1-s)**2/(2*a*(1-a)):1-(s-a*.5)/(1-a)
 return round(-500*longitudinal*lado)||0
}
const corredor=[]
for(let x=-4856;x<-3968;x+=8)for(let z=-360;z<536;z+=8){
 const valor=ajuste(x,z)
 if(!valor)continue
 assert.ok(!red.agua(x,z))
 corredor.push([x,z,valor])
}
for(const [x,z] of d.terrazas)for(const i of [-8,0,8])for(const j of [-8,0,8])assert.equal(ajuste(x+i,z+j),0)
const puntos=[]
for(const s of red.segmentos){
 if(s.clase<1||s.clase>4||min(hypot(s.a.x-x0,s.a.z-z0),hypot(s.b.x-x0,s.b.z-z0))>500+s.l)continue
 const n=Math.ceil(s.l/2)
 for(let i=0;i<=n;i++){
  const t=s.l*i/n,x=s.a.x+t*s.dx,z=s.a.z+t*s.dz
  if(!ajuste(x,z)&&!ajuste(x-10,z-10)&&!ajuste(x+10,z+10)&&!ajuste(x-10,z+10)&&!ajuste(x+10,z-10))continue
  const a=Math.atan2(s.dx,-s.dz)
  const grupo=s.nombre==='Avenida Circunvalar'?'circunvalar':s.id===94282?'ramal':s.nombre||'accesos'
  puntos.push({x,z,a,grupo,id:s.id})
 }
}
const f=n=>round(n*1000)/1000
function medir(){
 const y=cota(x0,z0)
 const valores={senal:f(y),eje:f(cota(q.x,q.z)),residuo:f(y-igac),vias:{}}
 for(const {x,z,a,grupo,id} of puntos){
  const r=valores.vias[grupo]??={ejes:new Set(),n:0,max18:0,max4:0,transversal:0,quiebre:0}
  r.ejes.add(id);r.n++
  r.max18=max(r.max18,f(100*abs(rasante(x,z,a,9))))
  r.max4=max(r.max4,f(100*abs(rasante(x,z,a,2))))
  r.transversal=max(r.transversal,f(100*abs(rasante(x,z,a+PI/2,3))))
  const u=2*Math.sin(a),v=2*Math.cos(a)
  r.quiebre=max(r.quiebre,f(100*abs(rasante(x+u,z-v,a,2)-rasante(x-u,z+v,a,2))))
 }
 for(const r of Object.values(valores.vias))r.ejes=r.ejes.size
 return valores
}
const cimas=()=>puntos.map(({x,z,a,grupo,id})=>[id,grupo,f(x),f(z),f(100*rasante(x,z,a,9)),f(ux*(x-x0)+uz*(z-z0)),f(uz*(x-x0)-ux*(z-z0))])
const previo=cimas()
const antes=medir()
d.corredor=corredor
instalarTerreno(d)
const despues=medir()
if(process.argv.includes('--detalle')){
 const visitas=new Set()
 for(const [i,p] of cimas().entries())if(!visitas.has(p[0])&&Math.abs(p[4])>7.5){
  console.log(p,previo[i][4]);visitas.add(p[0])
 }
}
assert.ok(abs(despues.residuo)<1&&abs(antes.residuo)>5)
for(const [grupo,m] of Object.entries(despues.vias)){
 const limite=grupo==='accesos'?11:7
 assert.ok(m.max18<limite&&m.max4<limite&&m.transversal<8.2&&m.quiebre<3)
}
const informe={vertices:corredor.length,antes,despues}
console.log(JSON.stringify(informe))
if(process.argv.includes('--aplicar')){
 writeFileSync(fichero,gzipSync(JSON.stringify(d),{level:9}))
 writeFileSync(new URL('circunvalar.json',import.meta.url),JSON.stringify(informe,null,2)+'\n')
}
