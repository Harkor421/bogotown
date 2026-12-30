import {vistasMallplaza} from './mallplaza.js'
import {vistasPatio,vistasPorConjunto} from './vistasPatio.js'
import {nivelCurvas,pintarCurvas} from './curvas.js'
import {buscarSucursales} from './sucursalesCalle.js'
import {enlacePanorama,puntoCalle} from './callejero.js'
import {cota,rasante,hayTerreno} from './terreno.js'
import {porDireccion,porCenso,llegadaDireccion} from './direcciones.js'
import {destinosComerciales} from './destinos.js'
import {galerias} from './galerias.js'
import {frenteDe,edificioEn,visita,codigo} from './visita.js'
import {porOsm,porLugar,porOverture} from './sucursales.js'
import {trazarHuella} from './huellas.js'
import {lugares,celdas,ruta,lotes} from './geografia.js'
import {tr} from '../idioma.js'
const $=s=>document.querySelector(s),norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').trim()
export const distancia=d=>d<1000?Math.round(d)+' m':(d/1000).toFixed(1)+' km'
export function mapa(red,p,viajar,marcar){
 const mini=$('#mapita'),atlas=$('#atlas'),lista=$('#resultados'),busca=$('#buscar')
 const viviendas=document.createElement('a')
 viviendas.target='_blank';viviendas.rel='noopener noreferrer';viviendas.hidden=true
 viviendas.style.cssText='color:#97f5e3;font-size:13px;white-space:nowrap;text-decoration:none;padding:8px 2px'
 $('#referenciaEdificio').before(viviendas)
 const vistasCentro=[{nombre:"Cruzar a pie",vista:"cruce"},...vistasMallplaza].map(({nombre,vista})=>{
  const a=document.createElement('a')
  a.style.cssText=viviendas.style.cssText
  a.target='_blank';a.rel='noopener noreferrer';a.hidden=true
  a.textContent=nombre+' ↗'
  a.href='./index.html?idioma=es&lugar=mallplaza&vista='+vista
  $('#referenciaEdificio').before(a)
  return a
 })
 let relieve=false,filtro=''
 const capas=red.gruposMovilidad,categorias=['norte','parques','conjuntos',...Object.keys(capas)]
 function filtrar(k){
  filtro=k
  for(const id of categorias)$('#'+id).setAttribute('aria-pressed',String(id===k))
 }
 for(const id of categorias)$('#'+id).onclick=()=>{
  filtrar(id===filtro?'':id)
  busca.value='';buscar();lista.scrollTop=0
  if(filtro)lista.firstElementChild?.click()
 }
 const botonCotas=$('#verCotas')
 $('#cotas').hidden=!hayTerreno()
 botonCotas.onclick=()=>{
  activarRelieve(!relieve)
  seleccionar(elegido,false)
 }
 function activarRelieve(mostrar){
  relieve=mostrar
  botonCotas.setAttribute('aria-pressed',String(relieve))
  $('#claveCotas').hidden=!relieve
 }
 let centro,escala,elegido,viaje=null,dedicada=false,trazo=[],anterior={x:1e6,z:1e6},t=0
 const cercanos=lugares.map(([id,n,u,v])=>({id,n,u,v,...red.inicio(id),...porLugar.get(id)}))
 const enRuta=new Set(cercanos.map(q=>q.id))
 const destinos=[...cercanos,porLugar.get('locomotora'),porLugar.get('buenavista-2')],comercios=[],cache=new Map()
 const vistos=new Set(destinos.map(q=>norm(q.n)))
 const destacados=[...cercanos,...[...porLugar.values()].filter(q=>!enRuta.has(q.id))]
 for(const q of destinosComerciales){
  const acceso=porLugar.get(q.id)||red.inicio(q.id)
  if(acceso.n!==q.n)destinos.push({...acceso,...q})
 }
 // Los inicios corresponden al sentido registrado en cada calzada.
 for(const [clave,nombre] of [['15047_1064',tr('Subida de Miramar')],['41840_275',tr('Bajada de Miramar')],
   ['14053_94'],['34059_79'],['13990_59'],['68904_87'],['121033_2663','Circunvalar · Alameda del Río']]){
  const tramo=puntoCalle(red,clave)
  if(!tramo||!hayTerreno())continue
  const {x,z,a,s}=tramo,pendiente=Math.round(rasante(x,z,a,9)*100)
  const n=nombre||s.nombre+' · Miramar'
  const dir=(nombre?s.nombre:tr('Lomas de Miramar'))+' · ≈ '+Math.round(cota(x,z))+' m · '+(pendiente>0?'+':'')+pendiente+' %'
  const q={n,x,z,a,tramo,dir,loma:true}
  destinos.push(q)
  if(nombre)destacados.push(q)
 }
 for(const q of red.residencias.values())destinos.push(q)
 const norte=[...red.norte.values()].filter(q=>!q.unidad48)
 const parques=[...red.parques.values()],conjuntos=[...red.residencias.values()]
 const contornos=new Set([...parques.map(q=>q.parque),...conjuntos.map(q=>q.residencia)])
 conjuntos.push(...norte.filter(q=>q.plantasFijas&&!q.residenciaPropia))
 destinos.push(...parques,...norte,...red.movilidad.values())
 destacados.unshift(...norte.filter(q=>q.portada))
 const barriosPot=red.base.pot||[]
 const sectores=new Set(barriosPot.map(([n])=>norm(n)))
 const barrios=barriosPot.concat(red.base.barrios.filter(([n])=>!sectores.has(norm(n))))
 // Una cadena tiene muchas sedes. Solo unificar repeticiones del mismo sitio.
 const nombres=new Map()
 for(const [nombre,u,v,osm,calle,numero] of [...barrios,...red.base.sitios]){
  if(!nombre||contornos.has(osm))continue
  // Ya existen en el directorio del interior, con número de local.
  if([405245842,-7610890178,-7610890177,-7660025859,-7600899418,-11393491573,-6516856847].includes(osm))continue
  const q=porOsm.get(osm)||{x:u*.1,z:v*.1,n:nombre,dir:[calle,numero].filter(Boolean).join(' '),osm}
  if(q.id&&enRuta.has(q.id))continue
  const nombreNormal=norm(q.n)
  if(!nombres.has(nombreNormal))nombres.set(nombreNormal,[])
  const lista=nombres.get(nombreNormal)
  if(lista.some(t=>Math.hypot(t.x-q.x,t.z-q.z)<8))continue
  lista.push(q);destinos.push(q);vistos.add(nombreNormal)
  if(osm)comercios.push(q)
 }
 // El punto de Overture permite ir al negocio. La dirección por sí sola no decide qué muro ocupar.
 for(const [n,u,v,overture,giro,dir] of red.comercios||[]){
  // La ficha antigua de SAO 93 cae a más de 200 m de la sede remodelada.
  if(overture==='84700d31-00d4-4b55-8a06-b39cfa0fabcc')continue
  const q={n,x:u*.1,z:v*.1,overture,giro,dir,...porOverture.get(overture)}
  destinos.push(q);comercios.push(q)
 }
 for(const q of porLugar.values())if(!destinos.some(t=>t.id===q.id)){destinos.push(q);comercios.push(q)}
 for(const num of red.censo?.keys()||[]){
  const q=porCenso(red,num)
  destinos.push(q);comercios.push(q)
 }
 buscarSucursales(red,destinos,comercios)
 for(const s of red.segmentos)if(s.nombre&&s.clase>=2&&!vistos.has(norm(s.nombre))){
  destinos.push({n:s.nombre,x:s.a.x,z:s.a.z});vistos.add(norm(s.nombre))
 }
 for(const q of destinos)q.busqueda=norm([q.n,q.dir,q.giro,q.alias,q.barrio,q.clave,q.id,q.residencia?'Conjunto':q.parque?'Parque':q.norte?'Norte':q.movilidad==='paraderos'?'Bus Paradero Parada':q.movilidad==='semaforos'?'Semáforo':q.pavimento?'Bache Hueco':'',(q.residencia||q.norte)&&red.barrio(q.x,q.z)].filter(Boolean).join(' '))
 function dibujarManzanas(g,centro,r,verFachadas){
  const nuevas=new Map
  g.fillStyle='#545067';g.strokeStyle='#292943';g.lineWidth=.45;g.beginPath()
  celdas(centro.x,centro.z,r+120,k=>{
   if(!red.manzanas.has(k))return
   const conjunto=cache.get(k)||lotes(red.manzanas.get(k))
   nuevas.set(k,conjunto)
   for(const b of conjunto)if(b.huella){
    trazarHuella(g,b.huella)
    if(b.huecos)for(const p of b.huecos)trazarHuella(g,p)
   }
  })
  g.fill();g.stroke();cache.clear()
  for(const [k,v] of nuevas)cache.set(k,v)
  if(!verFachadas)return
  // Marcar solo las plantas con acceso frontal, sin señalar una ruta para carros.
  for(const [k,v] of nuevas)for(const b of v){
   if(!b.huella||!b.relieveNorte&&!red.modeloNorte?.(b))continue
   const vivienda=b.marisol||b.ipanema||vistasPatio[codigo(k,b)]
   if(!vivienda&&!red.modeloNorte?.(b)&&!b.portalNorte)continue
   g.beginPath();trazarHuella(g,b.huella)
   if(b.huecos)for(const p of b.huecos)trazarHuella(g,p)
   g.fillStyle=vivienda?'#457b79':'#715976';g.fill()
   g.strokeStyle=vivienda?'#72ddcb':'#bb97bc';g.stroke()
  }
 }
 function fijar(v,caminar,linea){
  dedicada=!!linea
  viaje=v;anterior={x:p.x,z:p.z};trazo=linea||(v?ruta(red,p,v,caminar):[])
 }
 function dibujar(c,centro,escala,grande){
  const g=c.getContext('2d'),w=c.width,h=c.height,rot=grande?0:-p.a,r=Math.hypot(w,h)*.5/escala
  g.save();g.fillStyle='#24223b';g.fillRect(0,0,w,h);g.translate(w/2,h/2);g.rotate(rot);g.scale(escala,escala);g.translate(-centro.x,-centro.z)
  const altimetria=grande&&relieve
  if(altimetria){
   pintarCurvas(g,centro,escala,w,h)
   $('#claveCotas small').textContent=tr('Curvas cada {n} m',{n:nivelCurvas(escala)})
  }
  const lista=new Set,areas=new Set
  if(r>2500){
   for(const [t,p] of red.base.zonas)if(t===1||t===2||t===5)areas.add({t,p})
   for(const s of red.segmentos)if(s.clase>=2)lista.add(s)
  }else celdas(centro.x,centro.z,r,k=>{
   for(const s of red.calles.get(k)||[])if(s.clase)lista.add(s)
   for(const pol of red.areas.get(k)||[])areas.add(pol)
  })
  for(const {t,p} of areas)if(t===1||(!altimetria&&(t===2||t===5))){
   g.fillStyle=t===1?'#17677f':t===2?'#26615d':'#383b53';g.beginPath()
   g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1])
   g.closePath();g.fill()
  }
  if(!altimetria&&r<2500){
   const limites=new Set()
   celdas(centro.x,centro.z,r,k=>{for(const q of red.sectores.mapa.get(k)||[])limites.add(q)})
   for(const q of limites){
    g.beginPath();trazarHuella(g,q.contorno)
    g.fillStyle=q.parque?'#257763':'#d49a6526';g.fill()
    g.strokeStyle=q.parque?'#6ad5a9':q.grado?'#edbb76':'#d6b4907a'
    g.lineWidth=(q.grado===1?1.9:1.25)/escala;g.stroke()
    if(escala>.54&&q.parque){
     g.strokeStyle='#b1e1bbad';g.lineWidth=1.55;g.beginPath()
     for(const p of q.senderos){
      g.moveTo(p[0],p[1]);for(let j=2;j<p.length;j+=2)g.lineTo(p[j],p[j+1])
     }
     g.stroke()
    }
    if(q.puerta&&escala>.6){
     const {x,z}=q.puerta
     g.fillStyle='#ffdfad';g.fillRect(x-2.6/escala,z-2.6/escala,5.2/escala,5.2/escala)
    }
   }
  }
  if(grande&&escala>=1.35){
   g.globalAlpha=altimetria?.38:1
   dibujarManzanas(g,centro,r,!altimetria&&escala>=2.7)
   g.globalAlpha=1
  }
  g.lineCap='round';g.lineJoin='round'
  for(const tipo of [1,2,3,4,5]){
   g.lineWidth=grande?Math.max((tipo<3?1.2:tipo===3?2.4:3.5)/escala,6):tipo>=4?12:tipo===3?9:6.5
   if(altimetria)g.lineWidth=Math.max(1.2/escala,g.lineWidth*.63)
   g.strokeStyle=altimetria?(tipo>=4?'#ffeed2cf':tipo===3?'#fff6e69e':'#f1f5e768'):tipo>=4?'#f4d5d9':tipo===3?'#a68ba8':tipo===2?'#69617d':'#4c475e'
   g.beginPath()
   for(const s of lista)if(s.clase===tipo&&(!s.privado&&!s.interno&&!s.peatonal||s.soloBus)){g.moveTo(s.a.x,s.a.z);g.lineTo(s.b.x,s.b.z)}
   g.stroke()
  }
  if(!altimetria&&escala>.37){
   g.setLineDash?.([3/escala,3/escala]);g.strokeStyle='#cfa58a96';g.lineWidth=1.55/escala;g.beginPath()
   for(const s of lista)if(!s.soloBus&&!s.parque&&(s.privado||s.interno||s.peatonal)){g.moveTo(s.a.x,s.a.z);g.lineTo(s.b.x,s.b.z)}
   g.stroke();g.setLineDash?.([])
  }
  if(grande&&elegido?.contorno){
   g.beginPath();trazarHuella(g,elegido.contorno)
   if(elegido.huecos)for(const p of elegido.huecos)trazarHuella(g,p)
   g.fillStyle='#63ebce8a';g.fill();g.strokeStyle='#72ffdf';g.lineWidth=3/escala;g.stroke()
  }
  if(viaje&&trazo.length>1){
   g.beginPath()
   if(!dedicada)g.moveTo(p.x,p.z)
   for(const n of trazo)g.lineTo(n.x,n.z)
   g.lineTo(viaje.x,viaje.z)
   g.strokeStyle='#ff62a8';g.lineWidth=(grande?7:10)/escala;g.stroke()
  }
  g.restore()
  const pos=q=>{
   const u=(q.x-centro.x)*escala,v=(q.z-centro.z)*escala
   return [w*.5+u*Math.cos(rot)-v*Math.sin(rot),h*.5+u*Math.sin(rot)+v*Math.cos(rot)]
  }
  if(grande&&!altimetria){
   const ocupados=[]
   for(const q of capas[filtro]||(escala>=1.35?[...cercanos,...comercios]:cercanos)){
    const [x,y]=pos(q.marca||q);if(x<0||y<0||x>w||y>h)continue
    g.beginPath();g.arc(x,y,7,0,7);g.fillStyle=capas[filtro]?(filtro==='paraderos'?'#73d5ff':filtro==='semaforos'?'#72f3dc':'#ffb365'):'#ff83b5';g.fill()
    g.font='bold 20px system-ui'
    const largo=g.measureText(q.n).width,fin=h-154
    if(y>fin||y<22||largo+23>w)continue
    const izq=x+21+largo>w||y<192&&x+21+largo>w-95
    const u=izq?x-12-largo:x+12
    if(u<7||ocupados.some(([a,b,c])=>u<a+c+12&&u+largo>a-12&&Math.abs(y-b)<31))continue
    g.lineWidth=6;g.strokeStyle='#182d3b';g.fillStyle='#fff'
    g.strokeText(q.n,u,y+5);g.fillText(q.n,u,y+5);ocupados.push([u,y,largo])
   }
  }
  if(grande?elegido:viaje){
   let [x,y]=pos(grande?elegido:viaje)
   if(altimetria&&elegido.tramo){
    const {x:u,z:v,a}=elegido.tramo,pendiente=rasante(u,v,a,9)
    if(Math.abs(pendiente)>=.005){
     g.save();g.translate(x,y);g.rotate(a+(pendiente<0?Math.PI:0))
     g.beginPath();g.moveTo(0,-15);g.lineTo(0,-50);g.moveTo(-11,-38);g.lineTo(0,-50);g.lineTo(11,-38)
     g.lineWidth=10;g.strokeStyle='#142336';g.stroke()
     g.lineWidth=5;g.strokeStyle='#fff';g.stroke();g.restore()
    }
   }
   if(!grande){
    const dx=x-w/2,dy=y-h/2,s=Math.min(1,170/Math.hypot(dx,dy))
    x=w/2+dx*s;y=h/2+dy*s
   }
   g.beginPath();g.arc(x,y,12,0,7);g.fillStyle='#ff629d';g.fill();g.lineWidth=5;g.strokeStyle='#fafafa';g.stroke()
  }
  g.save();g.translate(...pos(p));g.rotate(p.a+rot)
  g.fillStyle='#7cead633';g.beginPath();g.moveTo(0,0);g.arc(0,0,105,-2.15,-1);g.fill()
  g.beginPath();g.moveTo(0,-21);g.lineTo(-15,18);g.lineTo(0,11);g.lineTo(15,18);g.closePath()
  g.fillStyle='#79fadd';g.strokeStyle='#091e2b';g.lineWidth=5;g.stroke();g.fill();g.restore()
  if(!grande){
   const x=w/2+Math.sin(rot)*161,y=h/2-Math.cos(rot)*161
   g.fillStyle='#171126';g.beginPath();g.arc(x,y,20,0,7);g.fill()
   g.font='bold 23px system-ui';g.textAlign='center';g.fillStyle='white';g.fillText('N',x,y+8)
  }
 }
 function pintar(){
  atlas.width=Math.max(2,atlas.clientWidth*1.6);atlas.height=Math.max(2,atlas.clientHeight*1.6)
  dibujar(atlas,centro,escala,true)
 }
 function seleccionar(q,mover=true){
  elegido=q;$('#punto').textContent=q.n+' · '+distancia(Math.hypot(q.x-p.x,q.z-p.z))
  if(hayTerreno())$('#punto').textContent+=' · '+tr('Altitud')+' ≈ '+Math.round(cota(q.x,q.z))+' m'
  if(relieve&&q.tramo){
   const {x,z,a}=q.tramo,pendiente=Math.abs(Math.round(100*rasante(x,z,a,9)))
   $('#punto').textContent=q.n+' · ≈ '+Math.round(cota(x,z))+' m · '+tr('Pendiente')+' '+pendiente+' %'
  }
  const pasaje=q.porBloque?q:q.residencia===1244655650?red.norte.get('villa-marisol'):null
  const grupo=pasaje?[pasaje.id,pasaje.plantasFijas.length]:vistasPorConjunto[q.residenciaPropia||q.residencia|| (q.id==='buena-alameda-casas'?677562759:0)]
  viviendas.hidden=!grupo&&!q.fachada
  for(const a of vistasCentro)a.hidden=q.id!=='mallplaza'
  viviendas.onclick=null
  if(q.fachada){
   const f=q.fachada
   viviendas.href='./index.html?idioma=es&lugar='+encodeURIComponent(f.id)
   viviendas.textContent=f.id.startsWith('patio_')?'Ver vivienda':'Ver fachada'
   viviendas.onclick=e=>{
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
    e.preventDefault()
    viajar(f)
   }
  }else if(grupo){
   viviendas.href='./fachadas.html?conjunto='+encodeURIComponent(grupo[0])
   viviendas.textContent=grupo[1]+' vistas ↗'
  }
  const referencia=$('#referenciaEdificio')
  referencia.hidden=!q.fuente
  referencia.href=q.fuente||''
  referencia.textContent=(q.alcance||'Referencia')+' ↗'
  const borde=q.exterior||q.calle||q.vistaAcceso||q
  const hacia=q.exterior?null:q.parque?q.edificio:q.puerta||q.mirar||q.marca
  $('#contrastar').href=enlacePanorama(borde.x,borde.z,hacia?Math.atan2(hacia.x-borde.x,borde.z-hacia.z):q.a??0)
  if(mover&&(q.residencia||q.parque)){
   centro={x:q.edificio.x,z:q.edificio.z}
   escala=Math.min(4,Math.min(atlas.width*.78,atlas.height*.52)/Math.max(q.edificio.ancho,30))
  }else if(mover){centro={x:q.x,z:q.z};escala=Math.max(q.osm||q.overture||q.clave||q.loma||q.norte||q.movilidad||q.pavimento?2:.42,escala)}
  pintar()
 }
 function buscar(){
  lista.replaceChildren()
  const s=norm(busca.value)
  const palabras=s.split(' '),prioridad=q=>{
   if(q.norte&&(norm(q.n).startsWith(s)||norm(q.id)===s))return -4
   if(q.parque&&norm(q.n)===s)return -3
   if(q.alias&&norm(q.alias)===s)return -1
   const t=q.busqueda.indexOf(s)
   return (t<0?1000:t)+(q.puesto||q.n.includes(' · ')?1:0)
  }
  const ref=!filtro&&visita(red,busca.value.trim().toLowerCase())
  const grupo=capas[filtro]|| (filtro==='norte'?norte:filtro==='parques'?parques:filtro==='conjuntos'?conjuntos:destinos)
  const rango=q=>q.propio||q.vistaAcceso?0:q.grado===1?1:2
  const sugeridos=!filtro?destacados:filtro==='norte'?grupo:[...grupo].sort((a,b)=>rango(a)-rango(b)||Math.hypot(p.x-a.x,p.z-a.z)-Math.hypot(p.x-b.x,p.z-b.z))
  const q=ref?[{...ref,aerea:true,n:ref.edificio.nombre+' · '+ref.id}]:s?grupo.filter(q=>palabras.every(v=>q.busqueda.includes(v)))
   .sort((a,b)=>prioridad(a)-prioridad(b)||Math.hypot(p.x-a.x,p.z-a.z)-Math.hypot(p.x-b.x,p.z-b.z)).slice(0,80):sugeridos
  if(capas[filtro]&&q.length>80)q.length=80
  const dir=porDireccion(red,busca.value)
  if(dir&&!filtro)q.unshift(dir)
  if(!q.length)lista.textContent=tr('Sin resultados')
  for(const v of q){
   const b=document.createElement('button'),l=document.createElement('small')
   b.textContent=v.n;l.textContent=distancia(Math.hypot(p.x-v.x,p.z-v.z))+' · '+(v.censo?'2025 · '+v.dir:v.alias?'≈ '+v.alias:v.dir||red.barrio(v.x,v.z));b.append(l)
   b.onclick=()=>{lista.querySelector('.activo')?.classList.remove('activo');b.className='activo';seleccionar(v)}
   lista.append(b)
  }
 }
 busca.oninput=()=>{
  buscar()
  if(capas[filtro]&&lista.children.length)lista.firstElementChild?.click()
 }
 function zoom(m){escala=Math.max(.012,Math.min(5,escala*m));pintar()}
 for(const b of document.querySelectorAll('[data-zoom]'))b.onclick=()=>zoom(+b.dataset.zoom)
 atlas.onwheel=e=>{e.preventDefault();zoom(e.deltaY<0?1.22:.82)}
 // El punto entre los dos dedos queda anclado al mismo lugar al hacer zoom.
 const dedos=new Map()
 let gesto
 function punteros(){
  const [a,b]=dedos.values()
  if(!a)return
  return b?{x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(1,Math.hypot(b.x-a.x,b.y-a.y))}:a
 }
 function iniciar(tocar){
  const punto=punteros()
  gesto=punto&&{...punto,c:{...centro},escala,tocar}
 }
 atlas.onpointerdown=e=>{
  if(dedos.size>=2)return
  atlas.setPointerCapture(e.pointerId)
  dedos.set(e.pointerId,{x:e.offsetX,y:e.offsetY})
  iniciar(dedos.size===1)
 }
 atlas.onpointermove=e=>{
  if(!dedos.has(e.pointerId))return
  dedos.set(e.pointerId,{x:e.offsetX,y:e.offsetY})
  const a=punteros(),b=gesto
  if(b.d)escala=Math.max(.012,Math.min(5,b.escala*a.d/b.d))
  if(Math.hypot(a.x-b.x,a.y-b.y)>=5)b.tocar=false
  centro.x=b.c.x+1.6*((b.x-atlas.clientWidth/2)/b.escala-(a.x-atlas.clientWidth/2)/escala)
  centro.z=b.c.z+1.6*((b.y-atlas.clientHeight/2)/b.escala-(a.y-atlas.clientHeight/2)/escala)
  pintar()
 }
 atlas.onpointerup=atlas.onpointercancel=atlas.onlostpointercapture=e=>{
  if(!dedos.delete(e.pointerId))return
  if(e.type==='pointerup'&&gesto.tocar&&Math.hypot(gesto.x-e.offsetX,gesto.y-e.offsetY)<5){
   const x=centro.x+(e.offsetX-atlas.clientWidth/2)*1.6/escala,z=centro.z+(e.offsetY-atlas.clientHeight/2)*1.6/escala
   // En la zona de Buenavista hay varias pasarelas a pocos píxeles.
   let q,mejor=24/escala
   if(!relieve)for(const v of capas[filtro]||(escala>=1.35?[...cercanos,...comercios]:cercanos)){
    const d=Math.hypot(x-(v.marca||v).x,z-(v.marca||v).z)
    if(d<mejor){q=v;mejor=d}
   }
   if(!relieve&&!q&&escala>=2.7)q=edificioEn(red,cache,x,z)
   if(!relieve&&!q&&escala>=.28)q=red.sectores.en(x,z)
   const c=red.cerca(x,z,1,340)
   if(q||c)seleccionar(q||{x:c.x,z:c.z,a:c.a,tramo:{...c,dir:1},loma:relieve,n:c.s.nombre||red.barrio(x,z)},false)
  }
  iniciar(false)
 }
 function listo(q){
  if(q.visitaCalle){
   const punto=visita(red,q.visitaCalle)
   if(punto)return {...punto,n:q.n}
  }
  if(q.clave)return llegadaDireccion(red,q)
  if(q.id||q.a!==undefined)return q
  const acceso=red.porSitio.get(q.osm)
  if(acceso){
   const punto=visita(red,acceso.id)
   if(punto)return {...punto,n:q.n}
  }
  let mirar=q.osm||q.overture?q:null,origen=q
  if(q.osm)celdas(q.x,q.z,38,k=>{
   const m=red.manzanas.get(k)
   if(!m||origen!==q)return
   const lote=(cache.get(k)||lotes(m)).find(b=>b.ficha?.nombre&&(b.osm===q.osm||b.ficha.nodo===-q.osm))
   if(!lote)return
   origen=frenteDe(lote)
   mirar=origen.mirar
  })
  const c=red.cerca(origen.x,origen.z,1,400)
  return c?{x:c.x,z:c.z,a:c.a,n:q.n,mirar}:null
 }
 $('#recorrer').onclick=()=>{
  if(elegido.parque)return viajar(elegido)
  const q=listo(elegido)
  if(!q)return viajar(null)
  const c=q.tramo||red.cerca(q.x,q.z,1,220)
  if(!c)return viajar(null)
  const a=q.mirar?Math.atan2(q.mirar.x-q.x,q.z-q.mirar.z):q.a??c.a
  viajar({...q,interior:false,aPie:true,a,recorrer:true,aerea:false,tramo:c})
 }
 $('#viajar').onclick=()=>viajar(listo(elegido))
 $('#marcar').onclick=()=>marcar(elegido.calle?{x:elegido.calle.x,z:elegido.calle.z,n:elegido.n}:listo(elegido.aPie?{x:elegido.x,z:elegido.z,n:elegido.n}:elegido))
 function abrir(tramo){
  dedos.clear();gesto=null
  filtrar('');busca.value='';escala=Math.min(atlas.clientWidth*1.6/13200,Math.max(135,atlas.clientHeight*1.6-166)/19000)
  centro={x:-850,z:4590+71/escala}
  buscar()
  if(tramo&&hayTerreno()){
   activarRelieve(true)
   const {x,z,a,s}=tramo
   const sitio=destinos.find(q=>q.loma&&q.x===x&&q.z===z)
   seleccionar(sitio||{x,z,a,n:s.nombre||red.barrio(x,z),tramo,loma:true})
   return
  }
  seleccionar(viaje||cercanos.slice().sort((a,b)=>Math.hypot(a.x-p.x,a.z-p.z)-Math.hypot(b.x-p.x,b.z-p.z))[0],false)
 }
 let placa
 // Mantiene la dirección elegida en la llegada, incluso si hay otro destino enfrente.
 function mostrarDireccion(q){
  const destino=q.id&&cercanos.find(v=>v.id===q.id)
  placa=q.tienda?{x:q.x,z:q.z,n:q.tienda}:q.direccion||q.residencia||q.parque||q.norte||q.movilidad||q.pavimento?q:destino?{x:q.x,z:q.z,n:destino.n}:null
 }
 function actualizar(dt,interior){
  if((t+=dt)<.12)return
  t=0
  if(!dedicada&&viaje&&Math.hypot(p.x-anterior.x,p.z-anterior.z)>65)fijar(viaje,p.tipo==='pie')
  const galeria=galerias.get(p.recinto)
  if(galeria){
   galeria.mini(mini,p);$('#calle').textContent=galeria.n+' · '+galeria.niveles[p.planta-1]
   $('#sector').textContent=galeria.n;return
  }
  dibujar(mini,p,p.tipo==='avion'?.155:.94-Math.min(.53,Math.abs(p.v)*.014),false)
  const c=red.cerca(p.x,p.z,1,85)
  $('#calle').textContent=(p.tipo==='avion'?Math.round(p.y)+' m · ':'')+(c?.s.nombre||red.barrio(p.x,p.z))
  let sitio=null,minima=215
  for(const via of cercanos){
   const d=Math.min(Math.hypot(via.u-p.x,via.v-p.z),Math.hypot(via.x-p.x,via.z-p.z))
   if(d<minima){sitio=via.n;minima=d}
  }
  let cerca=34
  for(const q of porLugar.values()){
   const d=Math.hypot(p.x-q.x,p.z-q.z)
   if(d<cerca){sitio=q.n.split(' · ')[0];cerca=d}
  }
  if(placa&&Math.hypot(p.x-placa.x,p.z-placa.z)>9)placa=null
  const recinto=interior&&cercanos.find(q=>q.id===interior)
  $('#sector').textContent=recinto?.n||placa?.n||red.sectores.en(p.x,p.z)?.n||sitio||red.barrio(p.x,p.z)
 }
 return {abrir,actualizar,fijar,pintar,mostrarDireccion,get ruta(){return trazo},get destino(){return viaje}}
}
