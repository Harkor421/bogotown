// Mando estándar. Se consulta también con el juego en pausa para poder
// cerrar paneles sin soltar el control. No se generan eventos de teclado.
const {abs,min,max,hypot}=Math
const atajos=[
 [9,'Escape'],[8,'KeyG'],[3,'KeyE'],[1,'KeyB'],[2,'KeyK'],
 [4,'KeyC'],[5,'KeyV'],[11,'KeyB'],[12,'KeyT'],[13,'KeyR'],[14,'KeyM'],[15,'KeyP']
]
const ejes=['KeyW','KeyS','KeyA','KeyD','Space','ShiftLeft','KeyQ','KeyZ']
const acotar=v=>min(1,max(-1,Number(v)||0))
const gatillo=v=>max(0,(acotar(v)-.055)/.945)
const palanca=v=>Math.sign(v)*max(0,(abs(v)-.16)/.84)
const valor=b=>typeof b==='number'?b:b?.value||(b?.pressed?1:0)

// Las asignaciones del teclado y la pantalla táctil conservan su propio valor
// incluso si se oprime y se suelta la misma tecla mientras se usa el mando.
function canal(k,nombre){
 let fisico=0,manual,instalado=false
 const descriptor={
  configurable:true,enumerable:true,
  get(){return max(fisico,Number(manual)||0)},
  set(valor){manual=valor}
 }
 return fuerza=>{
  if(fuerza>0){
   fisico=fuerza
   if(!instalado){
    manual=k[nombre]
    Object.defineProperty(k,nombre,descriptor)
    instalado=true
   }
  }else if(instalado){
   fisico=0;instalado=false
   if(manual===undefined)delete k[nombre]
   else Object.defineProperty(k,nombre,{value:manual,writable:true,enumerable:true,configurable:true})
  }
 }
}

function navegar(modo,paso,horizontal,aceptar,scroll){
 const doc=globalThis.document
 if(!doc)return
 const panel=doc.querySelector(modo==='mapa'?'#mapa':'#pausa')
 if(!panel||panel.hidden)return
 if(scroll)panel.scrollTop+=scroll
 if(!paso&&!horizontal&&!aceptar)return
 const opciones=Array.from(panel.querySelectorAll('button,input,select'))
  .filter(n=>!n.disabled&&!n.hidden&&n.getClientRects().length)
 if(!opciones.length)return
 const i=opciones.indexOf(doc.activeElement)
 const foco=opciones[i]
 if(horizontal&&foco&&(foco.type==='range'||foco.tagName==='SELECT')){
  if(foco.type==='range'){
   if(horizontal>0)foco.stepUp();else foco.stepDown()
   foco.dispatchEvent(new Event('input',{bubbles:true}))
  }else{
   foco.selectedIndex=max(0,min(foco.options.length-1,foco.selectedIndex+horizontal))
  }
  foco.dispatchEvent(new Event('change',{bubbles:true}))
  return
 }
 if(aceptar&&foco){
  if(foco.tagName==='BUTTON')foco.click()
  else if(foco.tagName==='INPUT'&&foco.type!=='range')foco.focus()
  return
 }
 const d=paso||horizontal||1
 const siguiente=i<0?(d>0?0:opciones.length-1):(i+d+opciones.length)%opciones.length
 opciones[siguiente].focus({preventScroll:true})
 opciones[siguiente].scrollIntoView({block:'nearest',inline:'nearest'})
}

export function crearMando(k,accion,p){
 const canales=ejes.map(n=>canal(k,n))
 let indice=-1,anterior=0,demora=0,direccion=0,modoPrevio='',esperarA=false
 function soltar(){
  for(const fijar of canales)fijar(0)
  leer.mirarX=leer.mirarY=0
 }
 function leer(dt,modo=''){
  let mandos
  try{mandos=globalThis.navigator?.getGamepads?.()}catch{}
  let m=mandos?.[indice]
  if(!m||m.connected===false||m.mapping!=='standard'){
   m=null
   if(mandos)for(let i=0;i<mandos.length;i++){
    const candidato=mandos[i]
    if(candidato?.mapping==='standard'&&candidato.connected!==false){
     indice=i;m=candidato;break
    }
   }
   anterior=0;direccion=0
  }
  if(!m||globalThis.document?.hidden){
   if(indice>=0)soltar()
   indice=-1;anterior=0
   return
  }
  const botones=m.buttons,axes=m.axes
  let pulsados=0
  for(let i=0;i<16;i++)if(botones[i]?.pressed||valor(botones[i])>.5)pulsados|=1<<i
  const nuevos=pulsados&~anterior
  anterior=pulsados
  const x=acotar(axes[0]),y=acotar(axes[1])
  const rx=palanca(acotar(axes[2])),ry=palanca(acotar(axes[3]))
  const delta=max(0,min(.1,dt||0))
  if(!(pulsados&1))esperarA=false
  if(modo!==modoPrevio){direccion=0;demora=0;modoPrevio=modo}
  if(modo){
   soltar()
   if(pulsados&1)esperarA=true
   if(modo==='chat')return
   if(nuevos&((1<<9)|(1<<1))){accion('Escape');return}
   if(nuevos&(1<<8)){accion('KeyG');return}
   const vertical=pulsados&(1<<12)?-1:pulsados&(1<<13)?1:abs(y)>.61?Math.sign(y):0
   const horizontal=pulsados&(1<<14)?-1:pulsados&(1<<15)?1:abs(x)>.61?Math.sign(x):0
   const d=vertical||horizontal*2
   demora-=delta
   const mover=d&&(direccion!==d||demora<=0)
   if(mover)demora=direccion===d?.14:.36
   direccion=d
   navegar(modo,mover?vertical:0,mover&&!vertical?horizontal:0,!!(nuevos&1),ry*delta*410)
   return
  }
  for(const [i,tecla] of atajos)if(nuevos&(1<<i)){
   if(i===9||i===8||i===12||i===15){soltar();accion(tecla);return}
   accion(tecla)
  }
  const pie=p.tipo==='pie',avion=p.tipo==='avion'
  const rt=gatillo(valor(botones[7])),lt=gatillo(valor(botones[6]))
  const longitud=hypot(x,y)
  const escala=longitud>.16?min(1,(longitud-.16)/.84)/longitud:0
  const lateral=pie?x*escala:palanca(x)
  const avance=pie?-y*escala:rt-lt
  canales[0](max(0,avance));canales[1](max(0,-avance))
  canales[2](max(0,-lateral));canales[3](max(0,lateral))
  canales[4](pulsados&1&&!esperarA?1:0)
  canales[5](pie&&(rt>.18||pulsados&(1<<10))?1:0)
  canales[6](avion&&y<-.25?1:0)
  canales[7](avion&&y>.25?1:0)
  if(pie&&rx)p.a+=rx*delta*2.38
  leer.mirarX=pie?0:rx
  leer.mirarY=ry
 }
 leer.mirarX=leer.mirarY=0
 return leer
}
