// La sala estática une pestañas del mismo origen. Solo el servidor de
// desarrollo inserta la marca que permite usar la conexión de red local.
import {cota} from './terreno.js'
import {tr} from '../idioma.js'
import {crearVehiculo,crearPersona} from './vehiculos.js'

const tipos=new Set(['pie','auto','taxi','bus','avion','moto','bici'])
const altura={pie:2.23,auto:1.84,taxi:2.11,bus:3.99,avion:3.45,moto:2.21,bici:2.18}
const limpiar=s=>String(s??'').replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g,'').trim()
const nombre=s=>limpiar(s).replace(/[^\p{L}\p{N} _.\-]/gu,'').slice(0,20).trim()
const redondear=n=>Math.round(n*100)/100
const rumbo=a=>Math.atan2(Math.sin(a),Math.cos(a))
const valido=(x,tope)=>Number.isFinite(x)&&Math.abs(x)<=tope
const estadoValido=m=>tipos.has(m.tipo)&&valido(m.x,24000)&&valido(m.z,24000)&&valido(m.y,5000)&&
 valido(m.a,7)&&valido(m.v,400)&&Number.isInteger(m.color)&&m.color>=0&&m.color<=0xffffff
function elemento(tag,texto,clase){
 const e=document.createElement(tag)
 if(texto)e.textContent=texto
 if(clase)e.className=clase
 return e
}
function entrada(titulo,n){
 const e=elemento('input')
 e.type='text';e.maxLength=n;e.autocomplete='off';e.spellcheck=false
 e.setAttribute('aria-label',titulo);e.placeholder=titulo;e.style.minWidth='0'
 return e
}
function idLocal(){
 const bytes=new Uint8Array(12)
 crypto.getRandomValues(bytes)
 return Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('')
}

function rotulo(T,alias){
 const c=elemento('canvas')
 c.width=512;c.height=96
 const g=c.getContext('2d')
 g.font='bold 45px system-ui,sans-serif'
 const w=Math.min(504,g.measureText(alias).width+55)
 g.fillStyle='rgba(10,24,34,.82)'
 g.beginPath()
 if(g.roundRect)g.roundRect((512-w)/2,6,w,84,39)
 else g.rect((512-w)/2,6,w,84)
 g.fill()
 g.fillStyle='#ffdc79';g.textAlign='center';g.textBaseline='middle'
 g.fillText(alias,256,46,460)
 const textura=new T.CanvasTexture(c)
 textura.colorSpace=T.SRGBColorSpace
 const s=new T.Sprite(new T.SpriteMaterial({map:textura,transparent:true,depthWrite:false,toneMapped:false}))
 s.scale.set(2.9,.544,1)
 return s
}

export function crearSala(T,escena,p,avisar){
 const porRed=location.protocol==='http:'&&!!document.querySelector('meta[name="barranquilla-sala"][content="local"]')
 const otros=new Map(),colores=new Set()
 const raiz=new T.Group()
 raiz.name='Sala de Barranquilla';escena.add(raiz)
 let codigo='QUILLA',alias='BAQ-'+idLocal().slice(0,4).toUpperCase(),id='',enlace=null,activa=false,escribiendo=false
 let cronometro,seguro,cierre,ultimoEnvio=0,ultimoTexto=0,tiempo=0,vista=null,lista=null
 const hud=document.querySelector('#hud')
 const acceso=elemento('button','','cristal')
 acceso.style.cssText='position:absolute;right:var(--m);top:calc(var(--m) + 99px);font-size:14px;padding:9px 13px'
 acceso.hidden=true;acceso.onclick=chat
 const ventana=elemento('div','','cristal')
 ventana.hidden=true
 ventana.style.cssText='position:absolute;right:var(--m);top:calc(var(--m) + 148px);width:min(360px,90vw);border-radius:14px;padding:10px;pointer-events:auto;user-select:text'
 const historial=elemento('div')
 historial.style.cssText='max-height:min(26dvh,170px);overflow-y:auto;overflow-wrap:anywhere;touch-action:pan-y;font-size:14px'
 historial.setAttribute('role','log')
 const barra=elemento('form'),campo=entrada(tr('Escribe un mensaje'),180)
 barra.style.cssText='display:flex;gap:6px;margin-top:6px'
 barra.hidden=true;campo.style.flex='1'
 const enviar=elemento('button',tr('Enviar'),'primario')
 enviar.type='submit'
 const cerrar=elemento('button','×')
 cerrar.type='button';cerrar.setAttribute('aria-label',tr('Cerrar'));cerrar.onclick=cerrarChat
 barra.append(campo,enviar,cerrar);ventana.append(historial,barra)
 hud.append(acceso,ventana)

 function anotar(quien,texto){
  const linea=elemento('div')
  linea.style.padding='3px 4px'
  if(quien){
   const firma=elemento('b',quien+'  ')
   firma.style.color='var(--t)'
   linea.append(firma)
  }else linea.style.color='#bae5ec'
  linea.append(document.createTextNode(texto))
  historial.append(linea)
  while(historial.childElementCount>25)historial.firstElementChild.remove()
  ventana.hidden=false
  historial.scrollTop=historial.scrollHeight
  clearTimeout(cierre)
  if(!escribiendo)cierre=setTimeout(()=>{ventana.hidden=true},4800)
 }
 function actualizarAcceso(){
  acceso.hidden=!activa
  acceso.textContent=tr('Chat')+' · '+codigo+' · '+(otros.size+1)
  if(lista?.isConnected&&activa)lista.textContent=[alias,...Array.from(otros.values(),o=>o.alias)].join(' · ')
  if(vista?.isConnected&&activa)vista.textContent=tr('Sala {codigo}',{codigo})+' · '+(otros.size+1)
 }
 function cerrarChat(){
  if(!escribiendo)return
  escribiendo=false
  campo.blur();campo.value=''
  ventana.hidden=barra.hidden=true
  clearTimeout(cierre)
 }
 function chat(){
  if(!activa){avisar(tr('Entra a una sala con L para chatear.'));return}
  if(escribiendo){cerrarChat();return}
  escribiendo=true
  clearTimeout(cierre)
  ventana.hidden=barra.hidden=false
  historial.scrollTop=historial.scrollHeight
  campo.focus()
 }
 barra.addEventListener('keydown',e=>{
  e.stopPropagation()
  if(e.key==='Escape'){e.preventDefault();cerrarChat()}
 })
 barra.onsubmit=e=>{
  e.preventDefault()
  const texto=limpiar(campo.value).slice(0,180)
  if(!texto){cerrarChat();return}
  if(!activa||Date.now()-ultimoTexto<420)return
  ultimoTexto=Date.now()
  if(mandar({accion:'chat',texto})){
   cerrarChat()
   anotar(alias,texto)
  }
 }
 function mandar(m){
  if(!enlace)return false
  try{
   if(porRed){
    if(enlace.readyState!==1||enlace.bufferedAmount>32768)return false
    enlace.send(JSON.stringify(m))
   }else enlace.postMessage({...m,id,alias})
   return true
  }catch{return false}
 }
 function posicion(){
  if(!activa)return
  const estado={accion:'estado',tipo:p.tipo,x:redondear(p.x),z:redondear(p.z),y:redondear(p.y||0),
   v:redondear(p.v||0),a:rumbo(p.tipo==='pie'&&Number.isFinite(p.cuerpo)?p.cuerpo:p.a||0),color:Number.isInteger(p.color)?p.color&0xffffff:0xf15537}
  if(estadoValido(estado)&&mandar(estado))ultimoEnvio=Date.now()
 }
 function retirar(o,anunciar=true){
  otros.delete(o.id)
  raiz.remove(o.g)
  o.nombre.material.map.dispose()
  o.nombre.material.dispose()
  if(anunciar)anotar('',tr('{alias} salió de la sala',{alias:o.alias}))
  actualizarAcceso()
 }
 function recibir(m){
  if(!m||typeof m!=='object'||typeof m.id!=='string'||!/^[0-9a-f-]{12,48}$/.test(m.id))return
  if(!activa){
   if(porRed&&m.accion==='listo'&&enlace){id=m.id;confirmar()}
   return
  }
  if(m.id===id)return
  let o=otros.get(m.id)
  if(m.accion==='salir'){if(o)retirar(o);return}
  if(!['entrar','estado','chat'].includes(m.accion))return
  if(!o){
   if(otros.size>=11||typeof m.alias!=='string'||!nombre(m.alias)||m.accion==='chat')return
   const g=new T.Group(),nick=nombre(m.alias),etiqueta=rotulo(T,nick)
   g.name=nick;g.visible=false;g.add(etiqueta);raiz.add(g)
   o={id:m.id,alias:nick,g,nombre:etiqueta,modelo:null,ultimoTexto:0,fase:0}
   otros.set(m.id,o)
   anotar('',tr('{alias} entró a la sala',{alias:nick}));actualizarAcceso()
  }
  const ahora=Date.now()
  o.actualizado=ahora
  if(m.accion==='entrar')posicion()
  if(m.accion==='chat'){
   if(typeof m.texto==='string'&&ahora-o.ultimoTexto>340){
    const texto=limpiar(m.texto).slice(0,180)
    if(texto)anotar(o.alias,texto)
    o.ultimoTexto=ahora
   }
   return
  }
  if(!estadoValido(m))return
  if(!o.modelo||o.tipo!==m.tipo||o.color!==m.color){
   if(o.modelo)o.g.remove(o.modelo)
   // Limitar las variantes evita acumular geometrías por cada color recibido.
   if(colores.size<24)colores.add(m.color)
   const color=colores.has(m.color)?m.color:0xf15537
   o.modelo=m.tipo==='pie'?crearPersona(T,color):crearVehiculo(T,m.tipo,color)
   o.g.add(o.modelo)
   o.nombre.position.y=altura[m.tipo]
   o.color=m.color;o.tipo=m.tipo
  }
  if(!o.estado||Math.hypot(o.estado.x-m.x,o.estado.z-m.z)>28){
   o.g.position.set(m.x,m.y+cota(m.x,m.z),m.z)
   o.modelo.rotation.y=-m.a
  }
  o.estado=m
 }
 function salir(){
  if(activa)mandar({accion:'salir'})
  const anterior=enlace
  enlace=null;activa=false
  clearInterval(cronometro);clearTimeout(seguro);clearTimeout(cierre)
  anterior?.close()
  for(const o of otros.values())retirar(o,false)
  cerrarChat();historial.replaceChildren()
  acceso.hidden=ventana.hidden=true
 }
 function confirmar(){
  activa=true;clearTimeout(seguro);actualizarAcceso()
  if(!porRed)mandar({accion:'entrar'})
  posicion()
  // La pausa no provoca que otros usuarios pierdan nuestra presencia.
  cronometro=setInterval(()=>{
   const ahora=Date.now()
   if(ahora-ultimoEnvio>=900)posicion()
   if(!porRed)for(const o of otros.values())if(ahora-o.actualizado>12000)retirar(o)
  },1000)
  if(vista?.isConnected&&!document.querySelector('#modal')?.hidden)document.querySelector('#cerrar')?.click()
  avisar(tr('Sala {codigo}',{codigo})+' · '+tr('Enter para chatear'))
 }
 function entrar(div){
  function fallo(){
   salir()
   if(div.isConnected&&vista?.isConnected){
    panel(div);vista.textContent=tr('No se pudo conectar a la sala.')
   }else avisar(tr('No se pudo conectar a la sala.'))
  }
  try{
   if(porRed){
    const ws=enlace=new WebSocket('ws://'+location.host+'/barranquilla/sala')
    ws.onopen=()=>{if(enlace===ws)mandar({accion:'entrar',codigo,alias})}
    ws.onmessage=e=>{
     if(enlace!==ws||typeof e.data!=='string'||e.data.length>2048)return
     let datos
     try{datos=JSON.parse(e.data)}catch{return}
     recibir(datos)
    }
    ws.onclose=()=>{if(enlace===ws)fallo()}
    seguro=setTimeout(()=>{if(enlace===ws&&!activa)fallo()},5500)
   }else{
    id=idLocal()
    const canal=enlace=new BroadcastChannel('baq.sala.v1.'+codigo)
    canal.onmessage=e=>{if(enlace===canal)recibir(e.data)}
    confirmar()
   }
  }catch{fallo()}
 }
 function menu(contenedor){
  const div=elemento('div')
  contenedor.replaceChildren(div)
  panel(div)
 }
 function panel(div){
  cerrarChat()
  div.replaceChildren()
  const nota=elemento('p',porRed?tr('Usa la misma dirección y el mismo código en tu red local.'):tr('Abre otra pestaña en este navegador y usa el mismo código.'))
  vista=elemento('strong')
  div.append(vista,nota)
  if(activa){
   actualizarAcceso()
   const dejar=elemento('button',tr('Salir de la sala'),'ancho')
   dejar.onclick=()=>{salir();panel(div)}
   lista=elemento('p',[alias,...Array.from(otros.values(),o=>o.alias)].join(' · '))
   div.append(lista,elemento('p',tr('Enter para chatear')),dejar)
   dejar.style.marginBottom='10px'
   return
  }
  const formulario=elemento('form')
  const jugador=entrada(tr('Alias'),20),sala=entrada(tr('Código de sala'),16)
  const boton=elemento('button',tr('Entrar a la sala'),'primario ancho')
  boton.type='submit';boton.style.marginTop='12px'
  jugador.value=alias;sala.value=codigo;sala.style.textTransform='uppercase'
  for(const e of [jugador,sala]){
   const fila=elemento('label',e.placeholder)
   e.style.width='53%';fila.append(e);formulario.append(fila)
  }
  formulario.append(boton)
  formulario.onsubmit=e=>{
   e.preventDefault()
   if(enlace)return
   const propuesto=nombre(jugador.value),clave=sala.value.trim().toUpperCase()
   if(!propuesto||!/^[A-Z0-9_-]{1,16}$/.test(clave)){
    vista.textContent=tr('Escribe un alias y un código válido.');return
   }
   codigo=clave;alias=propuesto
   boton.disabled=true;boton.textContent=tr('Conectando…')
   entrar(div)
  }
  div.append(formulario,elemento('p',tr('Enter para chatear')))
 }
 function actualizar(dt){
  if(!activa)return
  tiempo+=dt
  if(Date.now()-ultimoEnvio>=83)posicion()
  const f=1-Math.exp(-16*dt)
  for(const o of otros.values()){
   const e=o.estado
   if(!e)continue
   const d=Math.hypot(p.x-e.x,p.z-e.z)
   o.g.visible=d<600
   if(!o.g.visible)continue
   // No superponer dos carrocerías cuando los jugadores aparecen en el
   // mismo punto de partida. La etiqueta sigue identificando al compañero.
   o.modelo.visible=d>(p.tipo==='pie'?.5:1.65)||Math.abs((p.y||0)-e.y)>2.3
   const v=o.g.position
   v.x+=(e.x-v.x)*f;v.y+=(e.y+cota(e.x,e.z)-v.y)*f;v.z+=(e.z-v.z)*f
   o.modelo.rotation.y+=rumbo(-e.a-o.modelo.rotation.y)*f
   o.nombre.visible=d<105
   if(o.nombre.visible){const k=Math.max(1,d/16);o.nombre.scale.set(2.9*k,.544*k,1)}
   o.fase+=dt*Math.abs(e.v)*4.2
   o.modelo.userData.animar(e.tipo==='pie'?o.fase:tiempo,e.v)
  }
 }
 addEventListener('pagehide',salir)
 return {menu,actualizar,chat,cerrarChat,get escribiendo(){return escribiendo}}
}
