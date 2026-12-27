import {tr} from '../idioma.js'

const teclas=['KeyA','KeyD','KeyW','KeyS','KeyQ','KeyZ','ShiftLeft','Space']
const {min,max,hypot,abs}=Math
const poner=(e,icono,texto)=>{
 e.querySelector('use').setAttribute('href','#s-'+icono)
 e.setAttribute('aria-label',tr(texto))
}

// Cada dedo ocupa un solo control. Los pedales, el volante y la cámara
// pueden estar activos al mismo tiempo, sin escribir sobre teclado o mando.
export function crearTactil(k,p,vista,mirar,bloqueado){
 const controles=document.querySelector('#tactil'),pad=document.querySelector('#pad')
 const centro=pad.querySelector('i'),botones=Array.from(controles.querySelectorAll('button'))
 const [mano,freno,gas]=botones
 const dedos=new Map(),estado=Object.create(k)
 for(const tecla of teclas)Object.defineProperty(estado,tecla,{value:0,writable:true})
 let tipo='',angulo=null,x=0,y=0,salto=false
 function centrar(){
  x=y=0
  centro.style.transform=''
  pad.classList.remove('activo')
 }
 function soltar(){
  for(const [id,control] of dedos){
   control.classList.remove('activo')
   if(control.hasPointerCapture(id))control.releasePointerCapture(id)
  }
  dedos.clear();angulo=null;salto=false;centrar()
 }
 function actualizar(){
  if(tipo===p.tipo)return
  soltar();tipo=p.tipo
  const pie=tipo==='pie',avion=tipo==='avion'
  controles.dataset.tipo=pie?'pie':avion?'avion':'ruedas'
  poner(centro,pie?'correr':avion?'avion':'volante',pie?'Moverse':avion?'Cabeceo y alabeo':'Girar')
  pad.setAttribute('aria-label',centro.getAttribute('aria-label'))
  poner(mano,pie?'saltar':'mano',pie?'Saltar':avion?'Frenar':'Freno de mano')
  poner(gas,pie?'correr':'gas',pie?'Correr':'Acelerar')
  poner(freno,avion?'frenar':'reversa',avion?'Reducir velocidad':'Frenar y reversa')
  freno.hidden=pie
 }
 function mover(e){
  const control=dedos.get(e.pointerId)
  if(control===vista&&angulo){
   mirar(e.clientX-angulo.x,e.clientY-angulo.y)
   angulo.x=e.clientX;angulo.y=e.clientY
  }
  if(control!==pad)return
  const r=pad.getBoundingClientRect()
  if(!r.width)return
  const radio=r.width*.32,dx=(e.clientX-r.left-r.width*.5)/radio
  const dy=tipo==='pie'||tipo==='avion'?(e.clientY-r.top-r.height*.5)/radio:0
  const largo=hypot(dx,dy),escala=largo>.1?min(1,(largo-.1)/.9)/largo:0
  x=dx*escala;y=dy*escala
  centro.style.transform='translate('+x*radio+'px,'+y*radio+'px)'
 }
 function tomar(e){
  if(e.button!==0||bloqueado())return
  actualizar()
  const control=e.currentTarget
  if(control!==vista)e.preventDefault()
  for(const previo of dedos.values())if(previo===control)return
  control.setPointerCapture(e.pointerId);dedos.set(e.pointerId,control)
  if(control===vista)angulo={x:e.clientX,y:e.clientY}
  else{
   control.classList.add('activo')
   if(control===mano&&tipo==='pie')salto=true
   if(control===pad)mover(e)
  }
 }
 function terminar(e){
  const control=dedos.get(e.pointerId)
  if(!control||control!==e.currentTarget)return
  dedos.delete(e.pointerId);control.classList.remove('activo')
  if(control===pad)centrar()
  if(control===vista)angulo=null
  if(control===mano&&e.type!=='pointerup')salto=false
 }
 for(const control of [vista,pad,...botones]){
  control.onpointerdown=tomar
  control.onpointerup=control.onpointercancel=control.onlostpointercapture=terminar
  control.oncontextmenu=e=>e.preventDefault()
 }
 pad.onpointermove=vista.onpointermove=mover
 // Los cambios de orientación interrumpen el gesto incluso si el navegador
 // no envía pointercancel. El menú y la pérdida de foco llaman a soltar.
 addEventListener('pagehide',soltar)
 addEventListener('orientationchange',soltar)
 addEventListener('resize',soltar)
 function leer(){
  actualizar()
  if(!dedos.size&&!salto)return k
  if(bloqueado()){soltar();return k}
  for(const t of teclas)estado[t]=k[t]||0
  estado.KeyA=max(estado.KeyA,-x);estado.KeyD=max(estado.KeyD,x)
  if(tipo==='pie'){
   estado.KeyW=max(estado.KeyW,-y);estado.KeyS=max(estado.KeyS,y)
   if(hypot(x,y)>.9)estado.ShiftLeft=1
   if(salto){estado.Space=1;salto=false}
  }
  if(tipo==='avion'){
   if(y<-.26)estado.KeyQ=1
   if(y>.26)estado.KeyZ=1
  }
  for(const control of dedos.values()){
   if(control===vista||control===pad)continue
   if(tipo==='pie'&&control===gas){
    estado.ShiftLeft=1
    if(!x&&!y)estado.KeyW=1
   }else estado[control.dataset.tecla]=1
  }
  return estado
 }
 actualizar()
 return {leer,soltar,get mirando(){return !!angulo}}
}
