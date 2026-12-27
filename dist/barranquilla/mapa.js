import {lugares,celdas,ruta} from './geografia.js'
import {tr} from '../idioma.js'
const $=s=>document.querySelector(s),norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()
export const distancia=d=>d<1000?Math.round(d)+' m':(d/1000).toFixed(1)+' km'
export function mapa(red,p,viajar,marcar){
 const mini=$('#mapita'),atlas=$('#atlas'),lista=$('#resultados'),busca=$('#buscar')
 let centro,escala,elegido,viaje=null,dedicada=false,trazo=[],anterior={x:1e6,z:1e6},t=0
 const cercanos=lugares.map(([id,n,u,v])=>({id,n,u,v,...red.inicio(id)}))
 const destinos=[...cercanos]
 const vistos=new Set(destinos.map(q=>norm(q.n)))
 for(const [n,u,v] of [...red.base.barrios,...red.base.sitios]){
  if(n&&!vistos.has(norm(n))){vistos.add(norm(n));destinos.push({x:u*.1,z:v*.1,n})}
 }
 for(const s of red.segmentos)if(s.nombre&&s.clase>=2&&!vistos.has(norm(s.nombre))){
  destinos.push({n:s.nombre,x:s.a.x,z:s.a.z});vistos.add(norm(s.nombre))
 }
 function fijar(v,caminar,linea){
  dedicada=!!linea
  viaje=v;anterior={x:p.x,z:p.z};trazo=linea||(v?ruta(red,p,v,caminar):[])
 }
 function dibujar(c,centro,escala,grande){
  const g=c.getContext('2d'),w=c.width,h=c.height,rot=grande?0:-p.a,r=Math.hypot(w,h)*.5/escala
  g.save();g.fillStyle='#24223b';g.fillRect(0,0,w,h);g.translate(w/2,h/2);g.rotate(rot);g.scale(escala,escala);g.translate(-centro.x,-centro.z)
  const lista=new Set,areas=new Set
  if(r>2500){
   for(const [t,p] of red.base.zonas)if(t===1||t===2||t===5)areas.add({t,p})
   for(const s of red.segmentos)if(s.clase>=2)lista.add(s)
  }else celdas(centro.x,centro.z,r,k=>{
   for(const s of red.calles.get(k)||[])if(s.clase)lista.add(s)
   for(const pol of red.areas.get(k)||[])areas.add(pol)
  })
  for(const {t,p} of areas)if(t===1||t===2||t===5){
   g.fillStyle=t===1?'#17677f':t===2?'#26615d':'#383b53';g.beginPath()
   g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1])
   g.closePath();g.fill()
  }
  g.lineCap='round';g.lineJoin='round'
  for(const tipo of [1,2,3,4,5]){
   g.lineWidth=grande?Math.max((tipo<3?1.2:tipo===3?2.4:3.5)/escala,6):tipo>=4?12:tipo===3?9:6.5
   g.strokeStyle=tipo>=4?'#f4d5d9':tipo===3?'#a68ba8':tipo===2?'#69617d':'#4c475e'
   g.beginPath()
   for(const s of lista)if(s.clase===tipo){g.moveTo(s.a.x,s.a.z);g.lineTo(s.b.x,s.b.z)}
   g.stroke()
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
  if(grande){
   const ocupados=[]
   for(const q of cercanos){
    const [x,y]=pos(q);if(x<0||y<0||x>w||y>h)continue
    g.beginPath();g.arc(x,y,7,0,7);g.fillStyle='#ff83b5';g.fill()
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
  if(mover){centro={x:q.x,z:q.z};escala=Math.max(.42,escala)}
  pintar()
 }
 function buscar(){
  lista.replaceChildren()
  const s=norm(busca.value)
  const q=s?destinos.filter(q=>norm(q.n).includes(s)).sort((a,b)=>norm(a.n).indexOf(s)-norm(b.n).indexOf(s)).slice(0,60):cercanos
  if(!q.length)lista.textContent=tr('Sin resultados')
  for(const v of q){
   const b=document.createElement('button'),l=document.createElement('small')
   b.textContent=v.n;l.textContent=distancia(Math.hypot(p.x-v.x,p.z-v.z))+' · '+red.barrio(v.x,v.z);b.append(l)
   b.onclick=()=>{lista.querySelector('.activo')?.classList.remove('activo');b.className='activo';seleccionar(v)}
   lista.append(b)
  }
 }
 busca.oninput=buscar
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
   for(const v of cercanos){
    const d=Math.hypot(x-v.x,z-v.z)
    if(d<mejor){q=v;mejor=d}
   }
   const c=red.cerca(x,z,1,340)
   if(q||c)seleccionar(q||{x:c.x,z:c.z,a:c.a,n:c.s.nombre||red.barrio(x,z)},false)
  }
  iniciar(false)
 }
 function listo(q){
  if(q.id||q.a!==undefined)return q
  const c=red.cerca(q.x,q.z,1,400);return c?{x:c.x,z:c.z,a:c.a,n:q.n}:null
 }
 $('#viajar').onclick=()=>viajar(listo(elegido))
 $('#marcar').onclick=()=>marcar(listo(elegido))
 function abrir(){
  dedos.clear();gesto=null
  busca.value='';escala=Math.min(atlas.clientWidth*1.6/13200,Math.max(135,atlas.clientHeight*1.6-166)/19000)
  centro={x:-850,z:4590+71/escala}
  buscar();seleccionar(viaje||cercanos.slice().sort((a,b)=>Math.hypot(a.x-p.x,a.z-p.z)-Math.hypot(b.x-p.x,b.z-p.z))[0],false)
 }
 function actualizar(dt){
  if((t+=dt)<.12)return
  t=0
  if(!dedicada&&viaje&&Math.hypot(p.x-anterior.x,p.z-anterior.z)>65)fijar(viaje,p.tipo==='pie')
  dibujar(mini,p,p.tipo==='avion'?.155:.94-Math.min(.53,Math.abs(p.v)*.014),false)
  const c=red.cerca(p.x,p.z,1,85)
  $('#calle').textContent=(p.tipo==='avion'?Math.round(p.y)+' m · ':'')+(c?.s.nombre||red.barrio(p.x,p.z))
  let sitio=null,minima=215
  for(const via of cercanos){
   const d=Math.min(Math.hypot(via.u-p.x,via.v-p.z),Math.hypot(via.x-p.x,via.z-p.z))
   if(d<minima){sitio=via.n;minima=d}
  }
  $('#sector').textContent=sitio||red.barrio(p.x,p.z)
 }
 return {abrir,actualizar,fijar,pintar,get ruta(){return trazo},get destino(){return viaje}}
}
