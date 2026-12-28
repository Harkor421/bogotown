import {paraAuto,paraPeaton} from './restricciones.js'
// Navegación por el grafo OSM. No se hacen peticiones a un proveedor de fotos.
// Los enlaces externos solo se abren a petición de la persona que juega.
import {tr} from '../idioma.js'
import {porLugar} from './sucursales.js'
const {sin,cos,atan2,PI,hypot,min,max}=Math
export const transitable=paraAuto
export const coordenadas=(x,z)=>[(11-z/110615).toFixed(6),(-74.8+x/109288).toFixed(6)]
const azimut=a=>((Math.round(a*180/PI)%360)+360)%360
export function enlacePanorama(x,z,a){
 const [lat,lon]=coordenadas(x,z)
 return 'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint='+lat+'%2C'+lon+'&heading='+azimut(a)+'&pitch=0&fov=80'
}
export function estacion(s,l,dir=1){
 l=min(s.l,max(0,l))
 return {s,l,dir,x:s.a.x+l*s.dx,z:s.a.z+l*s.dz,a:atan2(s.dx*dir,-s.dz*dir)}
}
export function puntoCalle(red,valor){
 const m=/^(\d{1,7})_(\d{1,7})$/.exec(valor)
 if(!m)return
 const s=red.segmentos[+m[1]],l=+m[2]/10
 if(!transitable(s)||s.l+.051<l)return
 return estacion(s,l)
}
// Se puede mirar un costado y avanzar en paralelo. Al retroceder se mantiene la mirada.
// Al invertir la marcha de un auto en una avenida dividida, buscar la
// calzada paralela del mismo nombre. Sin coincidencia, respetar el sentido
// original. A pie la dirección de la mirada sigue siendo libre.
export function salidaAuto(red,q,inverso){
 const {s,x,z}=q
 if(!inverso)return q
 if(!(s.flags&5))return estacion(s,q.l,-1)
 if(!s.nombre||s.flags&4)return q
 let salida=q,menor=45
 for(const t of red.segmentos){
  if(!paraAuto(t)||t.nombre!==s.nombre||t.clase!==s.clase||!(t.flags&1)||t.flags&4)continue
  if(s.dx*t.dx+s.dz*t.dz>-.94)continue
  const e=estacion(t,(x-t.a.x)*t.dx+(z-t.a.z)*t.dz)
  const u=e.x-x,v=e.z-z
  if(u*s.dz-v*s.dx<(s.an+t.an)*.4||Math.abs(u*s.dx+v*s.dz)>7)continue
  const d=hypot(u,v)
  if(d<menor){menor=d;salida=e}
 }
 return salida
}
export function avanzar(q,metros){
 const signo=Math.sign(metros)
 if(!signo)return q
 let {s,l}=q,dir=q.dir*signo,resto=Math.abs(metros)
 for(let i=0;i<100&&resto>.0001;i++){
  const d=dir>0?s.l-l:l
  if(resto<=d)return estacion(s,l+dir*resto,dir*signo)
  resto-=d
  const n=dir>0?s.b:s.a
  let proximo,puntaje=-.4
  for(const v of n.salidas){
   if(v===s||(s.peatonal||s.clase===0?!paraPeaton(v):!transitable(v)))continue
   const lado=n===v.a?1:-1
   const alineacion=(s.dx*v.dx+s.dz*v.dz)*dir*lado
   if(alineacion<-.45)continue
   const valor=alineacion+(s.nombre&&s.nombre===v.nombre?.38:0)+(s.clase===v.clase?.08:0)
   if(valor>puntaje){proximo=v;puntaje=valor}
  }
  if(!proximo)return estacion(s,dir>0?s.l:0,dir*signo)
  s=proximo;dir=n===s.a?1:-1;l=dir>0?0:s.l
 }
 return estacion(s,l,dir*signo)
}

export function recorrido(red,p,desplazar,avisar,visitarFachada){
 const $=id=>document.getElementById(id),barra=$('recorrido'),lista=$('fuentesCalle')
 const parametros=new URLSearchParams(location.search)
 let preferida=Number(parametros.get('ref')||parametros.get('foto')),inicio=true
 const serie=(red.fotos||[]).filter(f=>f.autor==='kaartcam')
 let indiceSerie=-1
 let punto=null,ultima='',anterior=''
 function cerrar(){
  punto=null;barra.hidden=true;lista.hidden=true
  $('hud').classList.remove('enCalle')
 }
 function actualizar(){
  if(!punto)return
  const grados=azimut(p.a),clave=p.x+' '+p.z
  if(clave!==anterior||ultima!==grados){
   $('enlaceCalle').href=enlacePanorama(p.x,p.z,p.a)
   $('orientacion').textContent=grados+'°'
   ultima=grados
  }
  if(clave===anterior)return
  anterior=clave
  $('tituloCalle').textContent=punto.s.nombre||red.barrio(p.x,p.z)
  $('posicionCalle').textContent=coordenadas(p.x,p.z).join(', ')
  const cercanas=(red.fotos||[]).map(f=>[hypot(p.x-f.x,p.z-f.z),f])
   .filter(([d])=>d<=200).sort((a,b)=>a[0]-b[0])
  const fotos=$('imagenesCalle')
  fotos.replaceChildren()
  const indice=cercanas.findIndex(([,f])=>f.id===preferida)
  if(indice>0)cercanas.unshift(cercanas.splice(indice,1)[0])
  const secuencia=red.secuencias.map(f=>[hypot(p.x-f.x,p.z-f.z),f])
   .filter(([d])=>d<=200).sort((a,b)=>a[0]-b[0])
  $('cantidadCalle').textContent=String(cercanas.length)
  const elegida=indice===-1&&preferida?red.fotos.find(f=>f.id===preferida):null
  if(elegida)cercanas.unshift([hypot(p.x-elegida.x,p.z-elegida.z),elegida])
  const toma=cercanas.find(([,f])=>f.autor==='kaartcam')?.[1]
  indiceSerie=toma?serie.indexOf(toma):-1
  $('serieCalle').hidden=indiceSerie<0
  if(indiceSerie>=0){
   $('ordenCalle').textContent=(indiceSerie+1)+' / '+serie.length+' · 2018'
   $('tomaAnterior').disabled=indiceSerie===0
   $('tomaSiguiente').disabled=indiceSerie===serie.length-1
  }
  if(!cercanas.length&&!secuencia.length)fotos.textContent=tr('Sin fotos catalogadas a 200 m.')
  const enlace=(url,nombre)=>{
   const a=document.createElement('a')
   a.href=url;a.textContent=nombre;a.target='_blank';a.rel='noopener noreferrer'
   return a
  }
  for(const q of porLugar.values()){
   if(q.pavimento&&q.fuente&&q.fecha&&hypot(q.x-p.x,q.z-p.z)<24){
    const fuente=document.createElement('article')
    fuente.append(enlace(q.fuente,q.dir+' · '+q.fecha+' ↗'))
    if(q.posterior){
     fuente.append(enlace(q.posterior.fuente,tr('Obras posteriores')+' · '+q.posterior.fecha+' ↗'))
    }
    if(q.historico){
     if(visitarFachada){
      const boton=document.createElement('button')
      boton.textContent=tr('Ver calzada')+' · '+q.fecha.slice(0,4)
      boton.onclick=()=>visitarFachada(q.id)
      fuente.append(boton)
     }
    }
    fotos.append(fuente)
   }
  }
  for(const [d,f] of cercanas.slice(0,8)){
   const tarjeta=document.createElement('article'),img=new Image()
   img.loading='lazy';img.alt=f.lugar;img.dataset.foto=f.id;img.dataset.bloque=f.bloque
   const a=enlace(f.ficha,(d>200?tr('Foto seleccionada')+' · ':'')+Math.round(d)+' m · '+f.lugar+' ↗')
   a.prepend(img)
   const fecha=f.fechaCarga?tr('Subida')+' '+f.fecha:f.fecha
   tarjeta.append(a,document.createTextNode(fecha+' · '+f.autor+' · '),enlace(f.enlaceLicencia,f.licencia))
   if(f.visita&&visitarFachada){
    const lugar=porLugar.get(f.visita)
    const boton=document.createElement('button')
    boton.textContent=(lugar?.pavimento?tr('Ver calzada'):tr('Ver fachada'))+' · '+(lugar?.n||f.lugar)
    boton.onclick=()=>{
     visitarFachada(f.visita)
     if(punto){preferida=f.id;lista.hidden=false;anterior='';actualizar()}
    }
    tarjeta.insertBefore(boton,a.nextSibling)
   }
   fotos.append(tarjeta)
  }
  for(const [d,f] of cercanas.slice(8))fotos.append(enlace(f.ficha,Math.round(d)+' m · '+f.lugar+' ↗'))
  if(secuencia.length){
   const h=document.createElement('small')
   h.textContent=tr('Secuencia sin miniatura');fotos.append(h)
   for(const [d,f] of secuencia)fotos.append(enlace('https://commons.wikimedia.org/wiki/Special:Redirect/page/'+Number(f.id),
    Math.round(d)+' m · Commons '+f.id+' ↗'))
  }
  fotos.scrollTop=0
  if(!lista.hidden)cargarImagenes()
 }
 async function cargarImagenes(){
  const imgs=[...lista.querySelectorAll('img[data-foto]:not([src])')]
  if(!imgs.length)return
  try{
   await Promise.all(imgs.map(async im=>{
    const datos=await red.miniaturas(Number(im.dataset.bloque))
    if(im.isConnected&&datos[im.dataset.foto])im.src=datos[im.dataset.foto]
   }))
  }catch{avisar(tr('No se pudieron abrir las fotos'))}
 }
 function activar(q){
  const c=(paraPeaton(q.tramo?.s)?q.tramo:null)||red.cerca(q.x,q.z,1,220)||red.cerca(q.x,q.z,0,30)
  if(!c){avisar(tr('No hay vía cerca'));return}
  if(!inicio)preferida=0
  inicio=false
  const s=c.s,dir=sin(q.a||0)*s.dx-cos(q.a||0)*s.dz>=0?1:-1
  punto=estacion(s,c.l,dir)
  anterior='';barra.hidden=false;lista.hidden=true;$('hud').classList.add('enCalle')
  actualizar()
 }
 function paso(signo){
  if(!punto)return
  const q=avanzar(punto,signo*12)
  if(hypot(q.x-p.x,q.z-p.z)<.18){avisar(tr('Fin de la vía'));return}
  const a=p.a+q.a-punto.a
  if(!desplazar(q.x,q.z,a)){avisar(tr('Paso bloqueado'));return}
  punto=q;preferida=0;actualizar()
 }
 // El punto de cámara del archivo es distinto del inmueble que aparece en la toma.
 function otraToma(delta){
  const f=serie[indiceSerie+delta]
  if(indiceSerie<0||!punto||!f)return
  const c=red.cerca(f.x,f.z,1,30)
  if(!c){avisar(tr('No hay vía cerca'));return}
  const u=serie[max(0,indiceSerie+delta-1)],v=serie[min(serie.length-1,indiceSerie+delta+1)]
  const dir=(v.x-u.x)*c.s.dx+(v.z-u.z)*c.s.dz>=0?1:-1
  const q=estacion(c.s,c.l,dir)
  const lugar=f.visita&&porLugar.get(f.visita)
  const rumbo=lugar&&hypot(lugar.x-q.x,lugar.z-q.z)<36?lugar.a:q.a
  if(!desplazar(q.x,q.z,rumbo,lugar?.elevacion??-.056)){avisar(tr('Paso bloqueado'));return}
  preferida=f.id;punto=q;anterior='';actualizar()
 }
 $('tomaAnterior').onclick=()=>otraToma(-1)
 $('tomaSiguiente').onclick=()=>otraToma(1)
 function girar(signo){
  p.a+=signo*PI/2;p.cuerpo=p.a;actualizar()
 }
 function tecla(c){
  if(!punto)return false
  if(c==='ArrowUp'||c==='KeyW')paso(1)
  else if(c==='ArrowDown'||c==='KeyS')paso(-1)
  else if(c==='ArrowLeft'||c==='KeyA')girar(-1)
  else if(c==='ArrowRight'||c==='KeyD')girar(1)
  else if(c==='Escape'||c==='KeyY'){
   if(!lista.hidden)lista.hidden=true
   else cerrar()
  }else if(c==='KeyF'||c==='KeyG'||c==='KeyM')return false
  else {cerrar();return false}
  return true
 }
 for(const b of barra.querySelectorAll('[data-paso]'))b.onclick=()=>paso(Number(b.dataset.paso))
 for(const b of barra.querySelectorAll('[data-girar]'))b.onclick=()=>girar(Number(b.dataset.girar))
 $('abrirFuentes').onclick=()=>{lista.hidden=!lista.hidden;actualizar();if(!lista.hidden)cargarImagenes()}
 $('salirCalle').onclick=cerrar
 return {activar,cerrar,tecla,actualizar,get activo(){return !!punto}}
}
