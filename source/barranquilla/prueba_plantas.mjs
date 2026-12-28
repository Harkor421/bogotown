import assert from 'node:assert/strict'
import {destinosComerciales,enlaceLocal,entradaLocal} from '../../dist/barranquilla/destinos.js'
import {comerciosAmericano} from '../../dist/barranquilla/directorioAmericano.js'
import {comerciosMiramar} from '../../dist/barranquilla/directorioMiramar.js'
import {iniciosBuenavista2,tiendasBuenavista2} from '../../dist/barranquilla/planoBuenavista2.js'
import {iniciosVilla,tiendasVilla} from '../../dist/barranquilla/planoVilla.js'
import {ocupa} from '../../dist/barranquilla/huellas.js'
import {lotes} from '../../dist/barranquilla/geografia.js'
import {ocupaEdificio,silueta} from '../../dist/barranquilla/retranqueos.js'
import {codigo,visita,edificioEn} from '../../dist/barranquilla/visita.js'
import {directorio,porLugar} from '../../dist/barranquilla/sucursales.js'
import {tiendasInteriores} from '../../dist/barranquilla/interiores.js'
import {mover} from '../../dist/barranquilla/dinamica.js'
import {crearFachadas} from '../../dist/barranquilla/fachadas.js'
import {alturaBarrioAbajo} from '../../dist/barranquilla/barrioAbajo.js'
import {edificioCentro} from '../../dist/barranquilla/frentesCentro.js'
import {anillo} from './plantas.mjs'

export function probarPlantas(red,mundo,T,cam){
 const forma=anillo([0,0,80,0,80,30,30,30,30,90,0,90,0,0])
 assert.equal(ocupa(forma,50,45,2),false,'Patio libre en la L')
 assert.equal(ocupa(forma,32,45,3),true,'Esquina de la L')
 assert.equal(ocupa(forma,20,80,0),true)
 assert.equal(red.barrio(-1374.9,-441.7),'Alto Prado')
 assert.equal(red.barrio(-2944.9,-536.7),'El Poblado')
 const interes=new Set([...porLugar.values()].map(q=>q.osm).filter(Boolean))
 interes.add(1058210444)
 interes.delete(405109991) // Punto del centro comercial, representado por cuatro piezas municipales.
 interes.delete(708140558)
 interes.delete(108892005)
 interes.delete(676847544)
 for(const id of [681681889,111665901,709853580])interes.delete(id)
 assert.equal(comerciosAmericano.length,41)
 assert.equal(comerciosMiramar.length,7)
 interes.delete(1002762012)
 const elegidos=[],municipales=new Set()
 assert.ok(red.comercios.length>=872)
 assert.equal(new Set(red.comercios.map(v=>v[3])).size,red.comercios.length)
 assert.ok(red.comercios.every(([n,x,z,id,c,d,conf])=>n&&Number.isFinite(x+z)&&id&&c&&d&&conf>=.8))
 assert.equal(directorio.length,91)
 let cruces=0,unidades=0,n=0,comercios=0,asociados=0,materiales=0
 const muestra=[],altos=new Set()
 let perfiles=0,retranqueos=0,estimados=0,divididos=0,escalonados=0
 for(const m of red.manzanas.values())for(const b of lotes(m)){
  const {huella:p,osm,catastro,frente,ficha}=b
  assert.ok(osm!==706814153&&osm!==1002762012&&osm!==676847544)
  assert.ok(p&&p.length>=6&&p.length%2===0)
  if(catastro!==undefined){
   assert.equal(osm,undefined)
   const llave=catastro+'_'+(b.pieza||0)
   assert.ok(!municipales.has(llave))
   municipales.add(llave)
  }else n++
  if(!b.parcela)assert.ok(frente>=0&&frente*2<p.length)
  if(m.unidades?.[osm]){
   assert.ok(!ficha?.pisos&&!ficha?.altura&&!m.bajos[osm]&&!m.pisos[osm])
   assert.ok([1,2].includes(b.pisos))
   assert.equal(b.h,alturaBarrioAbajo(osm)||edificioCentro(osm)?.[0]||3.12*b.pisos)
   unidades++
  }
  if(m.perfiles?.[osm]){
   const [pisos,nuevo,...plantas]=m.perfiles[osm]
   perfiles++
   assert.equal(b.pisos,pisos)
   if(nuevo){
    assert.ok(!ficha?.pisos&&!ficha?.altura&&!m.bajos[osm]&&!m.pisos[osm]&&!m.unidades[osm])
    assert.equal(b.h,3.12*pisos)
    estimados++
   }
   assert.equal(b.retranqueos?.length||0,plantas.length)
   if(plantas.length){
    retranqueos++
    const varias=plantas.some(t=>t.length>2)
    divididos+=+varias
    escalonados+=+(plantas.length>1)
    let previo=[p],nivel=1
    for(const t of b.retranqueos){
     assert.ok(t.desde>nivel&&t.hasta>=t.desde&&t.hasta<=pisos&&t.y>0&&t.h>t.y&&t.anillos.length)
     for(const a of t.anillos){
      assert.ok(a.length>=6&&a.length%2===0&&a.every(Number.isFinite))
      for(let j=0;j<a.length;j+=2)assert.ok(previo.some(c=>ocupa(c,a[j],a[j+1],.002)),'Saliente en '+osm)
      assert.ok(ocupaEdificio(b,a[0],a[1],.01,(t.y+t.h)/2))
     }
     nivel=t.hasta;previo=t.anillos
    }
    assert.equal(nivel,pisos)
    const tramos=silueta(b)
    assert.ok(tramos.every(s=>s.w>0&&s.d>0&&s.h>0&&Number.isFinite(s.x+s.z+s.a)))
    assert.ok(Math.abs(Math.max(...tramos.map(s=>(s.y||0)+s.h))-b.h)<.001)
    assert.ok(!ocupaEdificio(b,b.x,b.z,2,b.h+.01))
    const tipo=varias?'dos cuerpos':plantas.length>1?'escalonado':pisos
    if(!altos.has(tipo)){altos.add(tipo);muestra.push(b)}
    if(osm===697026382){
     const id='osm_-9003_697026382'
     assert.equal(codigo(m.i*1000+m.j,b),id)
     const v=visita(red,id)
     assert.equal(v.edificio.h,b.h)
     assert.equal(edificioEn(red,new Map(),b.x,b.z).id,id)
     assert.ok(ocupaEdificio(b,p[0],p[1],.01,0))
     assert.ok(!ocupaEdificio(b,p[0],p[1],.01,b.h-.1))
     assert.equal(visita(red,id+'1'),undefined)
    }
   }
  }
  if(b.materiales){
   assert.equal(b.materiales[0],osm||catastro)
   assert.ok(b.materiales[1]>=0&&b.materiales[1]<=6&&b.materiales[2]<=5&&b.materiales[4]<=5)
   materiales++
   if(muestra.length<4){
    const id=codigo(m.i*1000+m.j,b)
    const q=visita(red,id)
    assert.ok(q&&Number.isFinite(q.a+q.x+q.z)&&q.aPie)
    muestra.push(b)
   }
  }
  if(ficha?.overture){
   assert.equal(ficha.frente,b.frente)
   assert.equal(ficha.nombre,red.comercios.find(r=>r[3]===ficha.overture)[0])
   assert.ok(!red.base.fichas?.[osm]?.nombre);cruces++
  }else if(ficha?.nombre){comercios++;if(ficha.nodo)asociados++}
  if(interes.has(osm)||b.especial)elegidos.push(b)
 }
 assert.ok(municipales.size>=2517&&n>=369300&&comercios>=1329&&asociados>=604)
 assert.ok(comercios+elegidos.filter(b=>b.especial==='intendencia').length>=1330)
 assert.equal(elegidos.filter(b=>!b.especial).length,interes.size-1,'Parque Alegra tiene un ID para el predio y otro para el edificio')
 assert.deepEqual(elegidos.filter(b=>b.especial).map(b=>b.catastro).sort((a,b)=>a-b),[6504,6504,6504,7351,7352,7495,19239,26822,40423,40423,40524,40525,40526,40527,40638,56212,56213,56261,278787,278788,278789,278790,278791,278792,278793,278794,278795])
 assert.equal(elegidos.find(b=>b.osm===1379020114).h,181)
 assert.equal(elegidos.find(b=>b.osm===1089191676).huella.length,138)
 assert.equal(materiales,11711+234)
 assert.deepEqual([perfiles,retranqueos,estimados,divididos,escalonados],[2421,1402,1714,42,13])
 assert.equal(unidades,20261)
 assert.equal(cruces,5)
 const fachada=crearFachadas(T)
 for(const b of [...elegidos,...muestra])for(const detalle of [true,false]){
  const grupo=fachada.crear([b],detalle)
  grupo.traverse(m=>{
   if(m.isMesh&&m.material?.map){
    const g=m.geometry
    assert.equal(g.attributes.uv?.count,g.attributes.position.count,'Coordenadas de textura incompletas en '+(b.osm||b.catastro))
   }
  })
  const limites=new T.Box3().setFromObject(grupo)
  assert.ok(Number.isFinite(limites.max.y)&&limites.max.y>=b.h-.25,'Altura de '+b.osm+' · '+limites.max.y)
 }
 for(const q of porLugar.values()){
  mundo.actualizar({...q,y:0,tipo:'pie'},cam,0,true)
  assert.ok(!mundo.bloqueo(q.x,q.z,.7),'Acceso ocupado en '+q.id)
 }
 assert.equal(destinosComerciales.length,336)
 assert.equal(new Set(destinosComerciales.map(enlaceLocal)).size,destinosComerciales.length)
 for(const q of destinosComerciales){
  const url=new URLSearchParams(enlaceLocal(q))
  assert.equal(entradaLocal(url.get('lugar'),url.get('local')),q.puesto)
  assert.ok(q.interior?mundo.interiores.has(q.id):porLugar.has(q.id))
 }
 const locales2=tiendasBuenavista2()
 assert.equal(locales2.length,82)
 const segundo=mundo.interiores.get('buenavista-2')
 for(const {puesto:q,n} of [...locales2,...iniciosBuenavista2.map(puesto=>({puesto,n:'Inicio '+puesto.planta}))]){
  mundo.actualizar({...q,y:0,tipo:'pie'},cam,0,true)
  assert.ok(segundo.dentro(q.x,q.z),n)
  assert.ok(!mundo.interiores.get('buenavista').dentro(q.x,q.z),n)
  assert.ok(!mundo.bloqueo(q.x,q.z,.7),'Llegada a Buenavista II · '+n)
 }
 const locales=tiendasVilla()
 assert.equal(locales.length,64)
 const villa=mundo.interiores.get('villa-country')
 for(const {puesto:q,n} of [...locales,...iniciosVilla.map(puesto=>({puesto,n:'Inicio '+puesto.planta}))]){
  mundo.actualizar({...q,y:0,tipo:'pie'},cam,0,true)
  assert.ok(villa.dentro(q.x,q.z),n)
  assert.ok(!mundo.bloqueo(q.x,q.z,.7),'Llegada en Villa Country · '+n)
 }
 mundo.actualizar({...porLugar.get('villa-country'),x:-672.34,z:-413.6,y:0,tipo:'pie'},cam,0,true)
 assert.ok(!mundo.bloqueo(-672.34,-413.6,.7),'Salida de Villa Country')
 assert.ok(!villa.dentro(iniciosVilla[0].x,iniciosVilla[0].z))
 const puestos=tiendasInteriores()
 assert.ok(red.suelos.get(-9003).some(s=>s.osm===697027667&&s.tipo===2))
 assert.equal(puestos.length,50)
 for(const {n,id,puesto:q} of puestos){
  const h=mundo.interiores.get(id)
  assert.ok(h.dentro(q.x,q.z),n)
  assert.ok(!h.bloqueo(q.x,q.z,.7,q.piso),'Llegada obstruida en '+n)
  assert.ok(!mundo.bloqueo(q.x,q.z,.7,q.piso),'Acceso bloqueado en '+n)
 }
 const bv=mundo.interiores.get('buenavista')
 const a=-.594,u=1.08,v=-5.7
 const p={tipo:'pie',x:-2999.28+Math.cos(a)*u+Math.sin(a)*v,z:-1486.09+Math.cos(a)*v-Math.sin(a)*u,
  a:-a,y:0,piso:0,suelo:bv.suelo,v:0,salto:0}
 for(const tecla of ['KeyW','KeyS']){
  for(let i=0;i<281;i++)mover(p,.016,{[tecla]:1},bv,{choque:()=>false},()=>{})
  assert.equal(p.piso,tecla==='KeyW'?5.6:0,'Recorrido entre pisos de Buenavista')
 }
 console.log({osm:n,unidades,cruces,adicionales:municipales.size,comercios,asociados,materiales,retranqueos,estimados,puestos:puestos.length+directorio.length+locales.length+locales2.length})
}
