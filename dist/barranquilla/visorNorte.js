import {fotosDistrito} from './fotosDistrito.js'
import {indiciosNorte} from './indiciosNorte.js'
import {evidencia,etiquetaFoto,admite,accesoInventario,otrasVistas,csvInventario} from './evidenciaNorte.js'
import {vanosInventario} from './vanosInventario.js'
import {vistasPatio} from './vistasPatio.js'
// Solo se carga en el visor. El juego mantiene su propio presupuesto de memoria.
import {cargar,archivo} from './geografia.js'
import {instalarTerreno} from './terreno.js'
import {inventarioNorte,zonas} from './inventarioNorte.js'
import {ocupa} from './huellas.js'
const $=id=>document.getElementById(id)
const canvas=$('plano'),g=canvas.getContext('2d'),lista=$('lista')
const normal=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim()
const colores={propia:'#66e6d1',parcial:'#ffbc78',base:'#807994'}
const etiqueta=b=>b==='Altos De Riomar'?'Altos de Riomar':b
const titulo=q=>q.nombre||q.direccion||'Construcción '+q.id.split('_')[2]
const miles=n=>n.toLocaleString('es-CO')
export function claseDe(q){
 if(!q)return 'base'
 return q.alcance||!q.fuente||q.id==='riomar-lunique'?'parcial':'propia'
}
async function iniciar(){
 await archivo('terreno').then(instalarTerreno)
 const red=await cargar(n=>$('estado').textContent='Leyendo el mapa · '+n+' %')
 const todos=inventarioNorte(red,true)
 if(!todos.length)throw Error('Faltan las huellas de la zona')
 const indicios=indiciosNorte(red,todos)
 const vias=red.segmentos.filter(s=>s.a.x<300&&s.a.x> -5500&&s.a.z<1400&&s.a.z> -4200)
 const bordes=red.base.pot.filter(([n])=>zonas.includes(n))
 for(const q of todos){
  q.destino=red.norte.get(q.modelo)
  q.ref=evidencia(q)
  q.indicio=indicios.get(q.id)
  if(!q.modelo&&q.ref){
   q.nombre=q.ref.nombre||q.nombre
   q.direccion=q.ref.dir||q.direccion
  }
  q.estado=claseDe(q.destino)
  q.patio=!!vistasPatio[q.id]||!!q.destino?.plantasFijas
  q.automatico=!q.modelo&&vanosInventario.has(q.id)
  q.clave=normal([q.nombre,q.direccion,q.barrio,q.id,q.modelo,q.indicio?.n,q.indicio?.clave].join(' '))
 }
 let barrio='',actual,filas=[],coinciden=new Set(),cantidad=0,escala=1,cx=0,cz=0,W,H,zoom=1
 const filtros=new Map()
 for(const n of ['',...zonas]){
  const b=document.createElement('button')
  b.textContent=n?etiqueta(n):'Todo el norte'
  b.onclick=()=>{barrio=n;filtrar()}
  filtros.set(n,b);$('barrios').append(b)
 }
 function pintar(){
  W=canvas.clientWidth;H=canvas.clientHeight
  if(W<1||H<1)return
  const p=Math.min(2,devicePixelRatio||1)
  canvas.width=Math.round(W*p);canvas.height=Math.round(H*p)
  g.scale(p,p)
  const grupo=filas.length?filas:todos
  let x=Infinity,z=Infinity,X=-Infinity,Z=-Infinity
  for(const q of grupo){x=Math.min(x,q.x);z=Math.min(z,q.z);X=Math.max(X,q.x);Z=Math.max(Z,q.z)}
  const margenX=Math.min(52,W*.1),margenY=Math.min(55,H*.27)
  const base=Math.min((W-2*margenX)/(X-x+122),(H-2*margenY)/(Z-z+122))
  escala=Math.min(6,base*zoom)
  cx=actual&&zoom>1?actual.x:(x+X)/2;cz=actual&&zoom>1?actual.z:(z+Z)/2
  const px=t=>W/2+(t-cx)*escala,pz=t=>H/2+(t-cz)*escala
  function ruta(p,f=1){
   g.beginPath()
   for(let i=0;i<p.length;i+=2)g.lineTo(px(p[i]*f),pz(p[i+1]*f))
   g.closePath()
  }
  for(const [n,,,pol] of bordes)for(const p of pol){
   ruta(p,.1);g.fillStyle=n===barrio?'#26243c':'#1b1e30';g.fill()
   g.strokeStyle='#514665';g.lineWidth=1;g.stroke()
  }
  g.lineCap='round'
  const radio=Math.hypot(W,H)/escala*.5+100
  for(const s of vias){
   if(Math.abs(s.a.x-cx)>radio+s.l||Math.abs(s.a.z-cz)>radio+s.l)continue
   g.strokeStyle=s.privado||s.clase===0?'#302e41':s.an>10?'#454259':'#35364a'
   g.lineWidth=Math.max(.42,s.an*escala*.8)
   g.beginPath();g.moveTo(px(s.a.x),pz(s.a.z));g.lineTo(px(s.b.x),pz(s.b.z));g.stroke()
  }
  function pieza(q,seleccion){
   const u=px(q.x),v=pz(q.z),activa=coinciden.has(q)
   if(u< -100||u>W+100||v< -100||v>H+100)return
   g.fillStyle=seleccion?'#ff77a5':activa?colores[q.estado]:'#3c374e'
   if(q.huella){ruta(q.huella);g.fill()}
   if(seleccion||!q.huella||activa&&q.estado!=='base'&&escala<.4){
    g.beginPath();g.arc(u,v,seleccion?5:2,0,Math.PI*2);g.fill()
   }
   if(seleccion){
    g.strokeStyle='#fff';g.lineWidth=1.5;g.beginPath();g.arc(u,v,9,0,Math.PI*2);g.stroke()
   }
  }
  for(const q of todos)if(q!==actual)pieza(q,false)
  if(actual)pieza(actual,true)
  $('zona').textContent=etiqueta(barrio||'Norte')+' · '+miles(filas.length)
 }
 let peticion=null
 const buscar=$('consultaFotos'),estado=$('estadoFotos'),coincidencias=$('coincidencias')
 function detener(){
  peticion?.abort()
  peticion=null
  buscar.disabled=false
  estado.textContent=''
  coincidencias.replaceChildren()
 }
 $('distrito').addEventListener('toggle',()=>{if(!$('distrito').open)detener()})
 buscar.addEventListener('click',async()=>{
  if(!actual||buscar.disabled)return
  detener()
  const seleccion=actual,control=new AbortController()
  peticion=control
  buscar.disabled=true
  estado.textContent='Buscando imágenes cerca de la huella…'
  const plazo=setTimeout(()=>control.abort(),18000)
  try{
   const {fotos,parcial}=await fotosDistrito(seleccion,todos,control.signal)
   if(peticion!==control||seleccion!==actual)return
   estado.textContent=(parcial?'Consulta parcial. ':'')+(fotos.length?
    'Fotos por comprobar. Las distancias corresponden a la oferta y al borde de la construcción.':
    'Sin imágenes cercanas en los registros consultados.')
   for(const [i,r] of fotos.entries()){
    const a=document.createElement('a')
    a.href=r.url
    a.target='_blank'
    a.rel='noopener noreferrer'
    a.textContent='Foto '+(i+1)+' · '+(r.d<.05?'Dentro de la huella':r.d.toLocaleString('es-CO',{maximumFractionDigits:1})+' m')+
      (r.compartida?' · Varias construcciones próximas':'')+' ↗'
    coincidencias.append(a)
   }
  }catch{
   if(peticion===control)estado.textContent='No se pudo consultar el servicio del Distrito. Puedes reintentar o abrir Street View.'
  }finally{
   clearTimeout(plazo)
   if(peticion===control){peticion=null;buscar.disabled=false}
  }
 })
 function elegir(q,centrar=false){
  detener()
  $('distrito').hidden=!q
  $('distrito').open=false
  actual=q
  const panel=$('evidencia'),fotos=$('fotos')
  panel.hidden=!q?.ref
  panel.open=false
  fotos.replaceChildren()
  $('casas').hidden=true
  $('pista').hidden=!q?.indicio
  if(q?.indicio){
   const {n,separacion,clave,enlace}=q.indicio
   $('numeroCercano').textContent='Punto cercano de Catastro · '+n
   $('distancia').textContent='A '+separacion.toLocaleString('es-CO')+' m del frente en el mapa. Puede corresponder a otro predio o a una entrada compartida.'
   $('desdePlaca').href='./index.html?idioma=es&direccion='+encodeURIComponent(clave)+'&vista=calle'
   $('panoramaPlaca').href=enlace
  }
  if(q?.ref){
   const r=q.ref,n=r.fotos.length
   $('alcance').textContent=etiquetaFoto(r)+(n?' · Ver referencias ('+n+')':' · Ver pendientes')
   $('nota').textContent=r.nota
   for(const [titulo,url] of r.fotos){
    const a=document.createElement('a')
    a.textContent=titulo+' ↗';a.href=url;a.target='_blank';a.rel='noopener noreferrer'
    fotos.append(a)
   }
  }
  if(q){
   $('nombre').textContent=titulo(q)
   $('tipo').textContent=etiqueta(q.barrio)+' · '+(q.automatico?'Relieve automático · Por verificar':q.estado==='base'?'Por revisar':q.destino.alcance|| (q.estado==='propia'?'Modelo del sitio':'Referencia parcial'))
   const partes=[q.direccion!==titulo(q)?q.direccion:'',q.automatico&&q.pisos?q.pisos+(q.pisos===1?' piso':' pisos'):'',q.id.replace(/^osm_/,'OSM ').replace(/^cat_/,'Catastro ')]
   $('detalle').textContent=partes.filter(Boolean).join(' · ')
   const url='./index.html?idioma=es&lugar='
   $('jugar').href=url+encodeURIComponent(accesoInventario(q))
   $('jugar').textContent=q.destino?.plantasFijas?'Ver hilera':q.patio?'Ver vivienda':'Jugar aquí'
   const casas=q.destino?.porBloque?.[q.id.split('_')[2]]||[]
   const otras=otrasVistas(q)
   for(const v of q.destino?.perspectivas||[])otras.push([q.modelo,v.nombre,v.vista])
   $('casas').hidden=!casas.length&&!otras.length
   const enlaces=casas.map(([n,id])=>[id,'Casa '+n]).concat(otras)
   $('casas').replaceChildren(...enlaces.map(([id,titulo,vista])=>{
    const enlace=document.createElement('a')
    enlace.href=url+encodeURIComponent(id)+(vista?'&vista='+encodeURIComponent(vista):'')
    enlace.textContent=titulo
    return enlace
   }))
   $('conjunto').hidden=!q.patio
   $('conjunto').href=url+encodeURIComponent(q.modelo)
   $('porteria').hidden=q.modelo!=='buena-vizcaya'
   const fuente=q.ref?.ficha||q.destino?.fuente
   $('fuente').hidden=!fuente
   $('fuente').href=fuente||''
   $('fuente').textContent=(q.ref?'Fuente':q.destino?.alcance||'Referencia')+' ↗'
   $('calle').hidden=!q.enlace;$('calle').href=q.enlace
   history.replaceState(null,'','#'+q.id)
   if(centrar)zoom=Math.max(zoom,3.4)
  }else{
   $('nombre').textContent='Sin resultados'
   $('tipo').textContent=etiqueta(barrio||'Norte')
   $('detalle').textContent='Prueba otra dirección o cambia de barrio.'
   $('porteria').hidden=$('conjunto').hidden=$('fuente').hidden=$('calle').hidden=true
  }
  $('jugar').hidden=!q
  for(const b of lista.children)if(b.dataset.id)b.setAttribute('aria-current',String(b.dataset.id===q?.id))
  pintar()
 }
 function acumular(){
  $('mas')?.remove()
  const fin=Math.min(cantidad+50,filas.length)
  for(;cantidad<fin;cantidad++){
   const q=filas[cantidad],b=document.createElement('button'),i=document.createElement('i')
   b.className='fila';b.dataset.id=q.id;i.className=q.estado
   const t=document.createElement('span'),n=document.createElement('b'),a=document.createElement('small')
   n.textContent=titulo(q);a.textContent=etiqueta(q.barrio)+' · '+(q.patio?'Vista de vivienda · '+q.id.split('_')[2]:q.direccion&&q.direccion!==titulo(q)?q.direccion:q.indicio?'Cerca de '+q.indicio.n:q.id)
   b.onclick=()=>elegir(q,true);b.setAttribute('aria-current',String(actual===q))
   t.append(n,a);b.append(i,t);lista.append(b)
  }
  if(cantidad<filas.length){
   const b=document.createElement('button');b.id='mas';b.textContent='Ver más huellas';b.onclick=acumular;lista.append(b)
  }
 }
 function filtrar(inicio){
  const palabras=normal($('texto').value).split(' '),f=$('filtro').value
  filas=todos.filter(q=>(!barrio||barrio===q.barrio)&&admite(q,f)&&palabras.every(p=>q.clave.includes(p)))
  const peso=q=>q.estado==='propia'?0:q.estado==='parcial'?1:q.nombre?2:3
  filas.sort((a,b)=>peso(a)-peso(b)||b.alto-a.alto)
  const elegido=filas.find(q=>q.id===inicio||q.modelo===inicio)
  if(elegido)filas.unshift(...filas.splice(filas.indexOf(elegido),1))
  coinciden=new Set(filas);zoom=1
  lista.replaceChildren();cantidad=0;acumular();lista.scrollTop=0
  for(const [n,b] of filtros)b.setAttribute('aria-pressed',String(n===barrio))
  $('estado').textContent=miles(filas.length)+(f==='relieve'?' huellas · Falta verificar la fachada':' huellas · '+miles(filas.filter(q=>q.modelo).length)+' con modelo del norte')
  $('csv').disabled=filas.length===0
  elegir(filas[0])
 }
 canvas.onclick=e=>{
  const r=canvas.getBoundingClientRect(),x=cx+(e.clientX-r.left-W/2)/escala,z=cz+(e.clientY-r.top-H/2)/escala
  let c,d=20/escala
  for(const q of filas){
   if(q.huella&&ocupa(q.huella,x,z,0)){c=q;break}
   const l=Math.hypot(q.x-x,q.z-z);if(l<d){c=q;d=l}
  }
  if(c){
   if(filas.indexOf(c)>=cantidad){filas.splice(filas.indexOf(c),1);filas.unshift(c);lista.replaceChildren();cantidad=0;acumular()}
   elegir(c)
   const b=lista.querySelector('[aria-current=true]');if(b)lista.scrollTop=b.offsetTop-lista.firstElementChild.offsetTop-4
  }
 }
 $('csv').onclick=()=>{
  const texto=csvInventario(filas,new URL('.',location.href).href)
  const url=URL.createObjectURL(new Blob([texto],{type:'text/csv;charset=utf-8'}))
  const a=document.createElement('a')
  a.href=url;a.download='Quilla-Vice-Fachadas.csv'
  document.body.append(a);a.click();a.remove()
  setTimeout(()=>URL.revokeObjectURL(url),30000)
 }
 $('centrar').onclick=()=>{zoom=1;pintar()}
 $('acercar').onclick=()=>{zoom=Math.min(64,zoom*1.8);pintar()}
 $('alejar').onclick=()=>{zoom=Math.max(1,zoom/1.8);pintar()}
 $('texto').disabled=$('filtro').disabled=false
 $('texto').oninput=$('filtro').onchange=()=>filtrar()
 const opciones=new URLSearchParams(location.search)
 const id=opciones.get('conjunto')
 const filtro=opciones.get('filtro')
 if(Array.from($('filtro').options).some(q=>q.value===filtro))$('filtro').value=filtro
 const conjunto=red.norte.get(id)
 if(conjunto&&todos.some(q=>q.modelo===id&&q.patio)){
  $('texto').value=conjunto.porBloque?conjunto.edificio.nombre:conjunto.n
  $('filtro').value='patio'
 }
 filtrar(location.hash.slice(1)||id||'villa-alameda-towers')
 new ResizeObserver(pintar).observe(canvas)
}
iniciar().catch(e=>{
 $('estado').textContent='No se pudo cargar el mapa. Recarga la página.'
 console.error(e)
})
