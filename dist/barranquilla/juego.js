import {encuadrarToma} from './encuadrarToma.js'
import {accesoMallplaza,pasarela} from './mallplaza.js'
import {pisoMarisol} from './villaMarisol.js'
import {pisoIpanema} from './ipanema.js'
import {revelado} from './fotometria.js'
import {pisoPlaza,dentroPlaza} from './plazaParque.js'
import {postura,reiniciarSuspension,rodar} from './suspension.js'
import {escaleraBanco} from './bancoRepublica.js'
import {atrioRosario} from './rosario.js'
import {porDireccion,porCenso,llegadaDireccion} from './direcciones.js'
import {recorrido,puntoCalle,salidaAuto} from './callejero.js'
import {entradaLocal} from './destinos.js'
import {galerias} from './galerias.js'
import {seleccionarCalzada,fechaCalzada} from './pavimento.js'
import {visita} from './visita.js'
import * as T from '../three.module.min.js'
import {tr,traducirPagina,idioma} from '../idioma.js'
import {plan} from '../planificador.js'
import {ritmo,R} from '../nivelGrafico.js'
import {instalarTerreno,cota,rasante,cabeceoVial,peralte} from './terreno.js'
import {cargarMarcas} from './marcas.js'
import {archivo,cargar,lugares,miradorLuna} from './geografia.js'
import {entorno} from './entorno.js'
import {crearVehiculo,crearPersona} from './vehiculos.js'
import {crearTrafico,centroCarril} from './trafico.js'
import {porLugar} from './sucursales.js'
import {mapa,distancia} from './mapa.js'
import {acotar,acortar,mover,efectos,cercaDe} from './dinamica.js'
import {ribera} from './ribera.js'
import {crearMando} from './mando.js'
import {crearTactil} from './tactil.js'
import {actividades} from './actividades.js'
import {postales} from './postales.js'
import {crearSala} from './sala.js'
import {leerPerfil,guardarPerfil,recordar,recuperar} from './partida.js'

const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s)
const {sin,cos,PI,hypot,abs,max,min}=Math
const parametros=new URLSearchParams(location.search)
const nombres={taxi:'Taxi',auto:'Deportivo',moto:'Moto',bici:'Bicicleta',bus:'Transmetro',avion:'Avioneta',pie:'A pie'}
const fmt=v=>'$ '+Math.round(v).toLocaleString('es-CO'),reloj=v=>String(Math.floor(Math.round(v*60)/60)%24).padStart(2,'0')+':'+String(Math.round(v*60)%60).padStart(2,'0')
const vista=$('#vista'),detalle=$('#detalle'),aviso=$('#aviso'),modal=$('#modal')
let ocultar
function avisar(s){
 aviso.textContent=s;aviso.hidden=false;clearTimeout(ocultar);ocultar=setTimeout(()=>aviso.hidden=true,3100)
}
async function iniciar(){
 traducirPagina()
 const escena=new T.Scene(),cam=new T.PerspectiveCamera(59,1,.13,10000)
 const render=new T.WebGLRenderer({canvas:vista,antialias:true,powerPreference:'high-performance'})
 render.shadowMap.enabled=true;render.shadowMap.type=T.PCFSoftShadowMap
 const dibujar=revelado(render)
 const movil=matchMedia('(pointer:coarse)').matches
 const perfil=leerPerfil(movil?0:1),salvar=()=>guardarPerfil(perfil)
 let calidad=perfil.calidad
 $('#calidad').value=calidad
 const [red]=await Promise.all([cargar(v=>$('progress').value=v),cargarMarcas(archivo),archivo('terreno').then(instalarTerreno)])
 const mundo=entorno(escena,red,calidad),trafico=crearTrafico(T,escena,red),sonido=efectos()
 const rio=ribera(T,red);rio.position.y=cota(399,-2583);escena.add(rio);red.bloqueoRibera=rio.userData.bloqueo
 const p={x:0,z:0,a:0,v:0,y:0,giro:0,tipo:'taxi',salto:0,inclinacion:0,cabeceo:0,cuerpo:0}
 const sala=crearSala(T,escena,p,avisar),k=Object.create(null)
 const persona=()=>crearPersona(T,perfil.ropa)
 let cuerpo=persona(),auto,estacionado=null,camara=0,orbita=0,elevacion=.05,tiempo=0,libre=0,modo='',mision=null,fase=0,panorama=false
 escena.add(cuerpo)
 const sombra=new T.Mesh(new T.PlaneGeometry(1,1).rotateX(-PI/2),new T.MeshBasicMaterial({color:0x090f1b,transparent:true,opacity:.35,depthWrite:false}))
 const lienzo=document.createElement('canvas');lienzo.width=lienzo.height=96
 const g=lienzo.getContext('2d'),gr=g.createRadialGradient(48,48,18,48,48,48)
 gr.addColorStop(0,'#fff');gr.addColorStop(1,'#fff0');g.fillStyle=gr;g.fillRect(0,0,96,96)
 sombra.material.map=new T.CanvasTexture(lienzo);escena.add(sombra)
 const faros=new T.SpotLight(0xffedbb,0,50,.54,.62,1.25)
 escena.add(faros,faros.target)
 const anillo=new T.Mesh(new T.TorusGeometry(3.8,.13,7,60),new T.MeshBasicMaterial({color:0xff478a}))
 anillo.rotation.x=PI*.5;anillo.visible=false;escena.add(anillo)
 const puntero=new T.Mesh(new T.ConeGeometry(.67,1.55,6),anillo.material);puntero.rotation.z=PI;anillo.add(puntero)
 const atlas=mapa(red,p,viajar,marcar),coleccion=postales(red,perfil,salvar)
 const callejero=recorrido(red,p,(x,z,a,angulo)=>{
  if(mundo.bloqueo(x,z,.7,0))return false
  Object.assign(p,{x,z,a,cuerpo:a,v:0,y:0,piso:0})
  edificio=null;orbita=0
  if(Number.isFinite(angulo))elevacion=angulo
  mundo.actualizar(p,cam,0,true)
  return true
 },avisar,id=>{
  const lugar=porLugar.get(id)||{...red.inicio(id),id}
  aparecer({...lugar,aPie:true,recorrer:true},'pie')
 })
 const {interiores}=mundo
 if(rio.userData.interior)interiores.set('malecon',rio.userData)
 const visitas=lugares.filter(([id])=>interiores.has(id)).map(([id,n,x,z])=>({
  id,x,z,n:id==='prado'?'Patio de El Prado':id==='malecon'?'Caimán del Río':id==='buenavista'?'Buenavista I':n,
  punto:red.inicio(id),sala:interiores.get(id)
 }))
 for(const [id,g] of galerias){
  const punto=porLugar.get(id)
  visitas.push({...punto,n:g.n,punto,sala:interiores.get(id)})
 }
 // La galería se recorre en las coordenadas de la calle. La cámara también
 // reconoce la entrada a pie sin necesidad de pulsar el botón de visita.
 const accesoPlaza=red.norte.get('plaza-del-parque'),galeriaPlaza=red.norte.get('plaza-galeria')
 const salaPlaza={interior:galeriaPlaza,dentro:dentroPlaza}
 interiores.set(galeriaPlaza.id,salaPlaza)
 visitas.push({...galeriaPlaza,punto:accesoPlaza,sala:salaPlaza})
 // La visita comienza en el extremo del centro comercial del que se viene.
 // No se detecta al pasar con un carro o un peatón por debajo del puente.
 const inicioPaso=pasarela.acceso('buenavista')
 const salaPaso={interior:inicioPaso,suelo:pasarela.suelo,dentro:()=>false}
 interiores.set(pasarela.id,salaPaso)
 visitas.push({id:pasarela.id,n:pasarela.n,...inicioPaso,punto:inicioPaso,sala:salaPaso})
 let sitio='',cercano='',preferido='',edificio=null
 const dentro=()=>p.pasarela?pasarela.id:p.tipo==='pie'&&(p.recinto?interiores.get(p.recinto)?.dentro(p.x,p.z)&&p.recinto:visitas.find(q=>q.sala.dentro(p.x,p.z))?.id)||''
 function posibilidad(){
  if(mision||eventos.activo||p.y>2||!!sitio)return ''
  if(cercaDe(p,accesoPlaza)<21||pisoPlaza(p.x,p.z)>0)return galeriaPlaza.id
  const vista=porLugar.get(preferido)
  if(vista&&!interiores.has(preferido)&&cercaDe(p,vista)<42)return ''
  let id='',d=142
  for(const q of visitas){
   if(q.id===galeriaPlaza.id||q.id===pasarela.id)continue
   const cerca=min(cercaDe(p,q.punto),cercaDe(p,q),cercaDe(p,q.sala.interior))
   if(q.id===preferido&&cerca<155)return q.id
   if(cerca<d){id=q.id;d=cerca}
  }
  preferido=''
  return id
 }
 function visitar(id,puesto){
  if(mision){cerrar();return avisar(tr('Termina o cancela el trabajo para viajar'))}
  if(id===pasarela.id&&!puesto)puesto=pasarela.acceso(sitio)
  const q=interiores.get(id)
  if(!q)return
  eventos.cancelar();atlas.fijar(null);colocar(puesto||q.interior,'pie');cerrar()
  if(puesto)elevacion=puesto.elevacion??(puesto.piso?-.13:-.07)
  if(dentro()!==id)return avisar(tr('No hay vía cerca'))
  avisar(visitas.find(o=>o.id===id).n+(p.recinto?' · '+galerias.get(p.recinto).niveles[p.planta-1]:''))
 }
 function salir(){
  if(p.pasarela)return visitar(pasarela.salida(p))
  const id=dentro()
  if(!id)return
  const salida=id===galeriaPlaza.id?accesoPlaza:galerias.has(id)?{...porLugar.get(id),...galerias.get(id).salida}:{...red.inicio(id),id}
  aparecer(salida,'pie');atlas.fijar(null);cerrar()
 }
 $('#visita').onclick=()=>cercano?visitar(cercano):abrir('interiores')
 function actualizarVisita(){
  const nueva=dentro()
  if(nueva!==sitio){
   sitio=nueva;enfocar()
   p.suelo=interiores.get(sitio)?.suelo
   if(sitio){camara=2;elevacion=interiores.get(sitio).interior.elevacion??({portal:-.24,viva:-.19,malecon:-.106}[sitio]??-.14)}
   ajustarVista()
  }
  cercano=posibilidad()
  const ver=!!(sitio||cercano)
  $('#visita').hidden=!ver;$('#acciones [data-accion=KeyK]').hidden=ver
  if(ver){
   const label=tr(sitio?'Visitas':'Entrar')
   if($('#visita span').textContent!==label)$('#visita span').textContent=label
   $('#visita').title=sitio?tr('Interiores'):visitas.find(q=>q.id===cercano).n
  }
 }
 const tablero=q=>q.pasarela?0:(q.tipo==='pie'&&(rio.userData.suelo?.(q.x,q.z)||interiores.get('catedral')?.atrio?.(q.x,q.z)||atrioRosario(q.x,q.z)||escaleraBanco(q.x,q.z)||pisoPlaza(q.x,q.z)||pisoMarisol(q.x,q.z)||pisoIpanema(q.x,q.z)))||sobrePuente(q)
 const sobrePuente=q=>q.x>=4270&&q.x<=5270&&abs(q.z-5493+(q.x-4770)*.012)<19?.071:0
 const eventos=actividades({T,escena,red,p,perfil,salvar,atlas,boton,texto,colocar,abrir,cerrar,avisar,mundo,ocupado:()=>!!mision})
 const libreDeTrafico={choque:()=>false}
 let ultimaFoto,vecino=null
 function peatonCercano(){
  if(p.tipo!=='pie'||eventos.activo||mision)return null
  let cerca=null,d=5
  for(const q of trafico.gente)if(q.activo){
   const l=cercaDe(q,p)
   if(l<d){d=l;cerca=q}
  }
  return cerca
 }
 function recado(q){
  mision={tipo:'pie',n:tr('Mandado'),valor:Math.round(22+cercaDe(p,q)*.068)*100}
  atlas.fijar(q,true)
  cerrar();avisar(tr('Entrega en')+' '+q.n)
 }
 function encargo(){
  const salidas=[]
  for(const [n,u,v] of red.base.sitios){
   const d=hypot(p.x-u*.1,p.z-v*.1)
   if(d<85||d>420)continue
   const q=red.cerca(u*.1,v*.1,1,65)
   if(q&&cercaDe(p,q)>65&&!mundo.bloqueo(q.x,q.z,.4))salidas.push({n,x:q.x,z:q.z,a:q.a})
   if(salidas.length>=12)break
  }
  if(salidas.length)return salidas[perfil.viajes%salidas.length]
  const c=red.cerca(p.x+145*sin(p.a),p.z-145*cos(p.a),1,140)
  return c&&cercaDe(p,c)>50?{n:c.s.nombre||red.barrio(c.x,c.z),x:c.x,z:c.z,a:c.a}:null
 }
 function hablar(op){
  if(vecino){
   const saludo=['¡Ajá! ¿Todo bien?','¿Qué más, llave?','¡Buenas! ¿Cómo va la vuelta?'][vecino.i%3]
   texto(tr(saludo))
  }
  const q=encargo()
  if(q){
   const solicitud=['¿Me llevas este pedido de butifarras a {lugar}?','Esta máscara es para el ensayo. ¿Me la llevas a {lugar}?','¿Puedes dejar estas cocadas en {lugar}?'][perfil.viajes%3]
   texto(tr(solicitud,{lugar:q.n})+' · '+distancia(cercaDe(p,q)))
   boton(op,tr('Hacer mandado'),()=>recado(q)).className='primario'
  }else texto(tr('No hay mandados por aquí.'))
  const recomendados=['malecon','rueda','buenavista','romelio','abajo','estadio','ventana','prado','aleta','catedral']
  const id=recomendados[(vecino?.i??perfil.viajes)%recomendados.length],dest=red.inicio(id)
  boton(op,tr('Cómo llegar a')+' '+dest.nombre,()=>marcar({...dest,id,n:dest.nombre}))
  boton(op,tr('Ir en Transmetro'),()=>abrir('pasajero'))
  boton(op,tr('Garaje'),()=>abrir('garaje'))
 }
 function tamano(){
  render.setPixelRatio(min(devicePixelRatio,[1,1.55,2][calidad])*R.vista)
  render.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight
  ajustarVista()
  if(modo==='mapa')atlas.pintar()
 }
 const panelFotos=$('#fuentesCalle')
 function ajustarVista(){
  cam.clearViewOffset()
  cam.fov=(sitio?72:59)+(sitio?10:13)*acotar((1-cam.aspect)*2.4,0,1)
  // Encuadrar la fachada en el área libre al comparar con la foto de la calle.
  // El punto de observación, la altura y el rumbo geográfico permanecen intactos.
  if(!panelFotos.hidden&&callejero.activo){
   const r=panelFotos.getBoundingClientRect(),w=innerWidth,h=innerHeight
   const lateral=r.left>w*.49
   const ancho=lateral?r.left:w,alto=lateral?h:Math.max(140,r.top)
   const escala=Math.max(1,Math.min(h/alto*1.18,3.95),Math.min(1.66*h/ancho,3.95))
   cam.fov=2*Math.atan(Math.tan(59*PI/360)*escala)*180/PI
   cam.setViewOffset(w,h,(w-ancho)*.5,(h-alto)*.5-(lateral?0:Math.min(38,alto*.12)),w,h)
  }
  cam.updateProjectionMatrix()
 }
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(ajustarVista).observe(panelFotos)
 const regla=ritmo(tamano,null)
 tamano();addEventListener('resize',tamano)
 // Las fotos nocturnas pueden proponer su propia luz durante la visita.
 // El reloj del perfil sigue avanzando y vuelve al salir de la toma.
 let horaToma=null
 const horaVisible=()=>horaToma??perfil.hora
 function luz(){
  const h=horaVisible()
  $('#reloj').textContent=$('#horaValor').textContent=reloj(h);$('#hora').value=h
  mundo.hora(h)
 }
 luz()
 $('#ritmo').value=perfil.ritmo
 $('#ritmo').onchange=e=>{perfil.ritmo=+e.target.value;salvar()}
 $('#hora').oninput=e=>{horaToma=null;perfil.hora=+e.target.value;luz();ubicar(0);mundo.actualizar(p,cam,0);dibujar(escena,cam,calidad);salvar()}
 $('#calidad').onchange=e=>{perfil.calidad=calidad=+e.target.value;mundo.calidad(calidad);mundo.actualizar(p,cam,0,true);tamano();dibujar(escena,cam,calidad);salvar()}
 function enfocar(){
  orbita=0;libre=0;elevacion=.05;panorama=false;camara=0;edificio=null
 }
 function montar(tipo){
  if(auto)escena.remove(auto)
  reiniciarSuspension(p)
  estacionado=null;auto=null;p.tipo=tipo;p.v=p.y=p.giro=p.salto=p.inclinacion=p.cabeceo=0
  if(tipo!=='pie'){
   auto=crearVehiculo(T,tipo,perfil.color,true);escena.add(auto)
   rodar(p,0,p.x,p.z)
  }
  p.cuerpo=p.a;p.color=tipo==='pie'?perfil.ropa:perfil.color
  $('#acciones [data-accion=KeyE] use').setAttribute('href','#s-puerta')
  cuerpo.visible=tipo==='pie';$('#puerta').textContent=tr(tipo==='pie'?'Subir':'Bajarse')
  enfocar()
 }
 function colocar(q,tipo){
  if(seleccionarCalzada(q.id))mundo.calidad(calidad)
  atlas.mostrarDireccion(q)
  callejero.cerrar()
  sitio='';preferido='';p.suelo=null;p.piso=0;ajustarVista()
  Object.assign(p,{x:q.x,z:q.z,a:q.a||0,pasarela:!!q.pasarela&&tipo==='pie',recinto:q.recinto||'',planta:q.planta||1})
  montar(tipo);p.y=p.piso=q.piso||0;mundo.actualizar(p,cam,0,true)
  if(!p.pasarela&&mundo.bloqueo(p.x,p.z,.7,p.y)){
   for(let i=2;i<60;i+=2){
    const c=red.cerca(q.x+i*sin(i),q.z+i*cos(i),1,40)
    if(c&&!mundo.bloqueo(c.x,c.z,.9)){Object.assign(p,{x:c.x,z:c.z,a:c.a});break}
   }
  }
  trafico.actualizar(.01,p,true);actualizarVisita()
 }
 function aparecer(q,tipo){
  if(q.id===parametros.get('lugar'))q=accesoMallplaza(q,parametros.get('vista'))
  if(q.vistaAcceso&&!q.recorrer&&!q.aerea&&parametros.get('vista')!=='aerea')q={...q,...q.vistaAcceso,elevacion:-.115}
  if(q.aPie&&!(q.recorrer&&['san-nicolas','catedral','rueda','malecon','mallorquin'].includes(q.id))){
   colocar(q,'pie');camara=2;elevacion=q.elevacion??-.044
  }else if(q.id==='catedral')colocar(red.inicio('catedral'),'pie')
  else if(q.id==='san-nicolas')colocar({x:2480,z:2211,a:-1.37},'pie')
  else if(q.id==='rueda'){
   // Entre las dos hileras de palmeras, fuera del tráfico de la avenida.
   colocar(miradorLuna,'pie')
   camara=2
  }
  else if(q.id==='malecon'){
   colocar({x:376.89,z:-2593.21,a:2.067},'pie')
   elevacion=-.12;camara=0
  }
  else if(q.id==='mallorquin')colocar({x:-5352.19,z:-3841.63,a:.5944},'pie')
  else colocar(q,q.id==='pista'?'avion':tipo)
  preferido=q.id;mirarHito(q.id);actualizarVisita()
  if(q.id)atlas.mostrarDireccion({...q,x:p.x,z:p.z})
  if(q.edificio){
   edificio={...q.edificio,acceso:{x:p.x,z:p.z}}
   panorama=!!q.aerea||q.id===parametros.get('lugar')&&parametros.get('vista')==='aerea'
   if(panorama&&q.residencia)elevacion=.02
  }
  // Las vistas desde terrazas mantienen al peatón en el acceso. No afectan
  // las colisiones ni permiten caminar por el aire al mover el control.
  const toma=q.id===parametros.get('lugar')&&q.perspectivas?.find(t=>t.vista===parametros.get('vista'))
  if(toma&&q.aPie&&!q.recorrer){
   edificio={...q.edificio,x:toma.origen[0],z:toma.origen[1],acceso:{x:p.x,z:p.z},toma}
   panorama=true;orbita=0;elevacion=toma.inclinacion
   horaToma=toma.hora??null;luz()
  }
  if(q.recorrer){
   const h=lugares.find(t=>t[0]===q.id)
   panorama=false;edificio=null;camara=2;orbita=0
   if(!h||!h[5]){p.a=p.cuerpo=q.a??p.a;elevacion=q.elevacion??-.04}
   requestAnimationFrame(ajustarVista)
   callejero.activar({x:p.x,z:p.z,a:p.a,tramo:q.tramo&&hypot(q.tramo.x-p.x,q.tramo.z-p.z)<8?q.tramo:null})
   return
  }
  const objetivo=q.objetivoVertical&&cam.aspect<1?q.objetivoVertical:q.mirar
  if(objetivo){orbita=acortar(Math.atan2(objetivo.x-p.x,p.z-objetivo.z)-p.a);libre=2;if(p.tipo==='pie'){p.a+=orbita;p.cuerpo=p.a;orbita=0;camara=2}}
 }
 function conducirDesde(c){
  const a=c.a,lateral=centroCarril(c.s)
  const x=c.x+cos(a)*lateral,z=c.z+sin(a)*lateral
  aparecer(mundo.bloqueo(x,z,1)?{x:c.x,z:c.z,a}:{x,z,a},'auto')
 }
 function viajar(q){
  if(!q){avisar(tr('No hay vía cerca'));return}
  if(mision){cerrar();avisar(tr('Termina o cancela el trabajo para viajar'));return}
  if(q.interior)return visitar(q.id,q.puesto)
  eventos.cancelar()
  if(q.loma&&!q.recorrer)conducirDesde(q.tramo)
  else aparecer(q,p.tipo==='avion'?'taxi':p.tipo)
  atlas.fijar(null);cerrar();avisar(q.n||q.nombre||red.barrio(p.x,p.z))
 }
 function mirarHito(id){
  const h=lugares.find(l=>l[0]===id)
  if(!h||!h[5]||id==='ventana')return
  const ang=Math.atan2(h[2]-p.x,p.z-h[3])
  if(p.tipo==='pie')p.a=p.cuerpo=ang
  orbita=acortar(ang-p.a);libre=.5
  if(['prado','buenavista','portal','mallplaza','viva','abajo','romelio','estacion','san-nicolas','rueda','estadio','catedral','aleta'].includes(id)){
   elevacion=-.126
   if(id==='abajo')camara=0
   if(id==='rueda')elevacion=-.17
   if(id==='catedral'){camara=2;elevacion=-.35}
   if(id==='san-nicolas'){camara=2;elevacion=-.27}
  }
 }
 function marcar(q){
  if(eventos.activo){cerrar();return avisar(tr('Termina el recorrido para marcar una ruta.'))}
  if(mision){cerrar();return avisar(tr('Ya tienes un trabajo activo'))}
  cerrar();atlas.fijar(q,p.tipo==='pie')
  avisar(q?tr('Destino marcado'):tr('No hay vía cerca'))
 }
 function sacar(tipo){
  if(p.pasarela){
   if(tipo==='pie')return cerrar()
   if(mision)return avisar(tr('Termina o cancela el trabajo para cambiar de vehículo'))
   salir()
  }
  if(dentro()&&tipo!=='pie')salir()
  if(mision)return avisar(tr('Termina o cancela el trabajo para cambiar de vehículo'))
  if(eventos.activo)eventos.cancelar()
  if(tipo==='avion')colocar(red.inicio('pista'),tipo)
  else if(p.tipo==='avion'&&p.y>2)return avisar(tr('Aterriza primero'))
  else{
   const c=red.cerca(p.x,p.z,1,1100)
   if(!c&&tipo!=='pie'){cerrar();avisar(tr('No hay vía cerca'));return}
   if(c&&c.d>c.s.an*.45&&tipo!=='pie')Object.assign(p,{x:c.x,z:c.z,a:c.a})
   montar(tipo)
  }
  cerrar();avisar(tr(nombres[tipo]))
 }
 function puerta(){
  if(dentro())return salir()
  if(p.tipo==='pie'){
   if(!estacionado||cercaDe(p,estacionado)>9){
    vecino=peatonCercano()
    abrir(vecino?'vecino':'album');return
   }
   Object.assign(p,estacionado);estacionado=null;cuerpo.visible=false;enfocar()
   $('#puerta').textContent=tr('Bajarse')
  }else{
   if(p.y>2||abs(p.v)>4)return avisar(tr('Detente para bajarte'))
   estacionado={x:p.x,z:p.z,a:p.a,tipo:p.tipo,color:p.color,v:0,y:0,giro:0}
   p.cuerpo=p.a;p.v=0;p.y=0;p.tipo='pie';p.color=perfil.ropa;cuerpo.visible=true;enfocar()
   for(const n of [-2.23,2.23,-3.5,3.5]){
    const x=p.x+n*cos(p.a),z=p.z+n*sin(p.a)
    if(!mundo.bloqueo(x,z,.4)&&!trafico.choque(x,z,.4)){p.x=x;p.z=z;break}
   }
   $('#puerta').textContent=tr('Subir')
  }
 }
 function trabajo(){
  if(mision){abrir('trabajo');return}
  if(p.tipo==='pie'){vecino=peatonCercano();abrir('vecino');return}
  if(p.tipo==='avion')return avisar(tr('Escoge un vehículo terrestre en el garaje'))
  const metas=lugares.slice(0,-1).map(([id,n])=>({...red.inicio(id),id,n})).filter(q=>cercaDe(p,q)>300).sort((a,b)=>cercaDe(a,p)-cercaDe(b,p))
  const q=metas[perfil.viajes%min(metas.length,3)]
  mision={tipo:p.tipo,n:p.tipo==='taxi'?tr('Pasajero'):p.tipo==='bus'?tr('Servicio'):tr('Domicilio'),valor:Math.round(45+cercaDe(p,q)*.023)*100}
  atlas.fijar(q);avisar(mision.n+' · '+q.n)
 }
 function cancelar(){
  mision=null;atlas.fijar(null);cerrar()
 }
 function actualizarDestino(){
  const v=atlas.destino,b=$('#encargo')
  if(eventos.activo){b.hidden=true;anillo.visible=false;return}
  b.hidden=!v;anillo.visible=!!v
  if(!v)return
  const d=cercaDe(v,p)
  b.textContent=(mision?mision.n+' · ':'')+v.n+'   '+distancia(d)+(mision?'   '+fmt(mision.valor):'')
  anillo.position.set(v.x,cota(v.x,v.z)+.21,v.z)
  puntero.position.z=-3.8+.45*sin(3*tiempo);puntero.rotation.x=-PI*.5
  if(d<14&&p.y<3&&(!mision||p.tipo===mision.tipo&&abs(p.v)<3)){
   if(mision){perfil.dinero+=mision.valor;perfil.viajes++;salvar();avisar(tr('Ganaste {plata}',{plata:fmt(mision.valor)}))}
   else avisar(tr('Llegaste a tu destino'))
   cancelar()
  }
 }
 $('#encargo').onclick=()=>mision?abrir('trabajo'):cancelar()
 function limpiar(){tactil.soltar();for(const n in k)k[n]=0}
 function soltarFoto(){
  if(ultimaFoto){URL.revokeObjectURL(ultimaFoto);ultimaFoto=null}
 }
 function cerrar(){
  soltarFoto()
  modo='';modal.hidden=true;$('#hud').hidden=false;limpiar();vista.focus()
 }
 function boton(padre,n,fn){
  const b=document.createElement('button');b.type='button';b.textContent=n;b.onclick=fn;padre.append(b);return b
 }
 function texto(n){const d=document.createElement('p');d.textContent=n;detalle.append(d)}
 function abrir(nombre,tramoInicial){
  soltarFoto()
  $('#pausa').classList.toggle('foto',nombre==='foto')
  $('#pausa').scrollTop=0
  limpiar();modo=nombre;modal.hidden=false;$('#hud').hidden=true;$('#mapa').hidden=modo!=='mapa'
  $('#pausa').hidden=modo==='mapa';$('#opciones').hidden=modo!=='pausa';detalle.hidden=modo==='pausa'
  if(modo==='mapa'){atlas.abrir(tramoInicial);return}
  const titulos={interiores:'Interiores',pausa:'Pausa',garaje:'Garaje',controles:'Controles',trabajo:'Trabajo',casa:'Mi casa',sala:'Sala',foto:'Tomar foto',album:'Postales',pasajero:'Ir en Transmetro',carrera:'Vía 40 · Contrarreloj',vecino:'En el barrio'}
  $('#titulo').textContent=tr(titulos[modo]);detalle.replaceChildren()
  const op=document.createElement('div');op.className='op';detalle.append(op)
  if(modo==='carrera'||modo==='pasajero')eventos.menu(modo,op)
  if(modo==='vecino')hablar(op)
  if(modo==='album'){
   boton(op,tr('Interiores'),()=>abrir('interiores'))
   coleccion.album(detalle,boton,viajar)
  }
  if(modo==='interiores'){
   const g=galerias.get(sitio)
   if(g){
    const id=sitio
    const pisos=document.createElement('div');pisos.className='op';detalle.prepend(pisos)
    for(const [j,n] of g.niveles.entries())boton(pisos,g.n+' · '+n,()=>visitar(id,g.inicios[j])).setAttribute('aria-pressed',p.planta===j+1)
   }
   for(const q of visitas)boton(op,q.n,()=>visitar(q.id)).setAttribute('aria-pressed',q.id===sitio)
   if(sitio)boton(detalle,p.pasarela?'Entrar a '+(pasarela.salida(p)==='mallplaza'?'Mallplaza':'Buenavista II'):tr('Salir al exterior'),salir).className='ancho'
  }
  if(modo==='foto'){
   // La cámara o el lugar pueden haber cambiado sin que haya pasado otro cuadro.
   ubicar(0);dibujar(escena,cam,calidad)
   const {foto,nombre,nueva,id}=coleccion.tomar(p,vista,reloj(horaVisible()),visitas.find(v=>v.id===dentro()))
   detalle.append(foto);texto(nombre+(nueva?' · + '+fmt(2500):'')+' · '+perfil.fotos.length+' / '+coleccion.total)
   const a=document.createElement('a');a.download='Quilla-Vice-'+id+'.jpg';a.className='primario'
   a.textContent=tr('Guardar foto');detalle.append(a)
   foto.toBlob(blob=>{
    if(!blob||!a.isConnected||modo!=='foto')return
    ultimaFoto=URL.createObjectURL(blob);a.href=ultimaFoto
   },'image/jpeg',.95)
   boton(detalle,tr('Postales'),()=>abrir('album')).className='ancho'
  }
  if(modo==='garaje'){
   for(const [id,n] of Object.entries(nombres))boton(op,tr(n),()=>sacar(id)).setAttribute('aria-pressed',p.tipo===id)
   const colores=document.createElement('div');colores.className='op'
   texto(tr('Pintura del deportivo'));detalle.append(colores)
   for(const c of [0x08bfb9,0xf22d76,0xff9f10,0x2974fe,0x182027,0xebebe4]){const b=boton(colores,'',()=>{perfil.color=c;salvar();sacar('auto')});b.style.background='#'+c.toString(16).padStart(6,'0');b.setAttribute('aria-label',tr('Pintura del deportivo'))}
  }
  if(modo==='trabajo'&&mision){
   texto(mision.n+' · '+atlas.destino.n+' · '+fmt(mision.valor))
   texto(tr(mision.tipo==='pie'?'Entra al círculo a pie para entregar el pedido.':'Detente en el círculo con el vehículo del encargo.'))
   boton(op,tr('Mapa'),()=>abrir('mapa'));boton(op,tr('Cancelar trabajo'),cancelar)
  }
  if(modo==='controles'){
   const mostrarTactil=getComputedStyle($('#tactil')).display!=='none'
   if(mostrarTactil){
    const ayuda=document.createElement('div');ayuda.className='sub';ayuda.textContent=tr('Controles táctiles');detalle.append(ayuda)
    for(const el of [$('#pad'),...$$('#pedales button')]){
     if(el.hidden)continue
     const fila=document.createElement('label'),icono=el.querySelector(el.id==='pad'?'i svg':'svg')
     fila.textContent=el.getAttribute('aria-label');fila.append(icono.cloneNode(true));detalle.append(fila)
    }
    if(p.tipo==='pie')texto(tr('Mantén el pulgar al borde para correr.'))
    if(p.tipo==='avion')texto(tr('Subir o bajar en vuelo')+' ↑ ↓')
    texto(tr('Arrastra para mirar alrededor.'))
   }
   for(const [tecla,n] of [['WASD','Caminar o conducir'],['Shift','Correr'],['Espacio','Saltar o frenar'],['E','Subir o bajar'],['I','Interiores'],['C / V','Cámara y panorámica'],['G / T','Mapa y garaje'],['Y','Recorrer la calle'],['K / P','Trabajo y casa'],['F / J','Foto y postales'],['U / X','Pasajero y contrarreloj'],['L / Enter','Sala y chat'],['M / B','Sonido y pito'],['Q / Z','Subir o bajar en vuelo'],['R','Volver a la vía'],['Esc','Pausa']]){
    const row=document.createElement('label'),key=document.createElement('kbd');key.textContent=tr(tecla);row.textContent=tr(n);row.append(key);detalle.append(row)
   }
   if(!mostrarTactil)texto(tr('Arrastra para mirar alrededor.'))
  }
  if(modo==='casa'){
   if(perfil.casa){
    boton(op,tr('Ir a casa'),()=>viajar(perfil.casa));boton(op,tr('Cambiar camiseta'),()=>{
     perfil.ropa=perfil.ropa===0x00a892?0xff4829:perfil.ropa===0xff4829?0x27498f:0x00a892
     escena.remove(cuerpo);cuerpo=persona();escena.add(cuerpo);cuerpo.visible=p.tipo==='pie';salvar();cerrar()
    });texto(perfil.casa.n)
   }else{
    texto(tr('Fija tu casa cerca de tu ubicación y desbloquea el cambio de camiseta.'))
    boton(op,tr('Comprar')+' · '+fmt(15000),()=>{
     if(perfil.dinero<15000){texto(tr('Completa más trabajos para comprar tu casa.'));return}
     const c=red.cerca(p.x,p.z,2,220)
     if(!c||p.y>1)return texto(tr('No hay vía cerca'))
     perfil.casa={x:c.x,z:c.z,a:c.a,n:red.barrio(c.x,c.z)};perfil.dinero-=15000;salvar();abrir('casa')
    })
   }
  }
  if(modo==='sala')sala.menu(detalle)
  if(modo!=='pausa')boton(detalle,tr('Volver al juego'),cerrar).className='ancho primario'
 }
 function accion(c){
  if(!modo&&callejero.tecla(c))return
  if(c==='KeyY'&&!modo&&!sitio){
   viajar({x:p.x,z:p.z,a:p.a,aPie:true,recorrer:true,n:red.barrio(p.x,p.z)})
   return
  }
  if(c==='Escape'){modo?cerrar():abrir('pausa');return}
  if(c==='KeyI')return !modo&&cercano?visitar(cercano):abrir('interiores')
  if(c==='KeyU'||c==='KeyX')return abrir(c==='KeyU'?'pasajero':'carrera')
  if((!modo||c==='KeyR')&&eventos.tecla(c))return
  if(c==='KeyF'||c==='KeyJ')return abrir(c==='KeyF'?'foto':'album')
  if(c==='KeyG'){modo==='mapa'?cerrar():abrir('mapa');return}
  if(c==='KeyH'||c==='KeyT'||c==='KeyP'||c==='KeyL')return abrir(({KeyH:'controles',KeyT:'garaje',KeyP:'casa',KeyL:'sala'})[c])
  if(c==='KeyR'){
   if(p.tipo==='avion'){colocar(red.inicio('pista'),'avion')}
   else{
    const q=red.cerca(p.x,p.z,2,500)
    if(q)colocar(q,p.tipo)
    else if(!mision)colocar(red.inicio('ventana'),p.tipo)
   }
   cerrar();return
  }
  if(modo==='pausa'&&c==='KeyK')cerrar()
  if(modo)return
  if((c==='KeyC'||c==='KeyV')&&edificio?.toma){panorama=false;orbita=0;elevacion=-.08;camara=2;edificio=null;return}
  if(c==='KeyC'&&!p.recinto&&!p.pasarela){camara=panorama&&edificio?2:(camara+1)%3;orbita=0;panorama=false}
  if(c==='KeyE')puerta()
  if(c==='KeyK')sitio&&!mision?abrir('interiores'):trabajo()
  if(c==='KeyV'&&!sitio){panorama=!panorama;orbita=0}
  if(c==='KeyM')$('#audio').setAttribute('href',sonido.alternar()?'#s-sonido':'#s-silencio')
  if(c==='KeyB')sonido.pito(p.tipo)
  if(c==='Enter'){limpiar();sala.chat()}
 }
 for(const b of $$('[data-accion]'))b.onclick=()=>accion(b.dataset.accion)
 document.onkeydown=e=>{
  if(sala.escribiendo||e.isComposing)return
  if(e.target.matches('input,textarea,select')&&e.code!=='Escape')return
  if(e.metaKey||e.ctrlKey||e.altKey)return
  if(e.code==='Space'||e.code==='Enter'&&!modo||e.code.startsWith('Arrow'))e.preventDefault()
  k[e.code]=1;if(!e.repeat)accion(e.code)
 }
 document.onkeyup=e=>k[e.code]=0
 addEventListener('blur',limpiar)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)limpiar()})
 const tactil=crearTactil(k,p,vista,(dx,dy)=>{
  if(p.tipo==='pie'&&!panorama)p.a-=dx*.006;else orbita-=dx*.006
  elevacion=acotar(elevacion+dy*.003,p.tipo==='pie'?-1.79:-.24,1.04);libre=2
 },()=>!!modo||sala.escribiendo)
 let campoAviso=false
 let entradas=k
 const pos=new T.Vector3(),objetivo=new T.Vector3()
 function ubicar(dt){
  const pie=p.tipo==='pie',avion=p.tipo==='avion',bus=p.tipo==='bus',v=abs(p.v)
  if((libre-=dt)<0&&!tactil.mirando&&!panorama&&v>1&&!pie){orbita*=Math.exp(-dt*4);elevacion+=(.05-elevacion)*dt*3}
  if(edificio&&(!pie||cercaDe(p,edificio.acceso)>2)){
   if(panorama){panorama=false;orbita=0;elevacion=-.08}
   edificio=null
  }
  if(horaToma!=null&&(!panorama||!edificio?.toma)){horaToma=null;luz()}
  if(panorama&&!edificio?.toma&&!tactil.mirando)orbita+=dt*.08
  const a=p.a+orbita,primera=!!p.recinto||camara===2&&!panorama
  // En vertical, mantener en pantalla los extremos del aviso al llegar a
  // un comercio. Recuperar el campo normal al salir del acceso o girar el móvil.
  const mostrar=primera&&edificio?.encuadre&&cam.aspect<1&&!sitio&&panelFotos.hidden
  const campoToma=panorama&&edificio?.toma?.campo
  if(mostrar||campoAviso||campoToma){
   const base=59+13*acotar((1-cam.aspect)*2.4,0,1)
   const cerca=mostrar?acotar(2-cercaDe(p,edificio.acceso),0,1):0
   // Una toma fija puede reservar el ancho de la placa y del acceso
   // contiguo al girar el teléfono. El ángulo habitual se restaura al salir.
   const marco=campoToma&&edificio.toma.encuadre
   const campo=campoToma
    ?max(campoToma+(edificio.toma.fotoVertical?0:12*acotar(1-cam.aspect,0,1)),marco?min(105,360/PI*Math.atan(marco/cam.aspect)):0)
    :mostrar?base+cerca*(acotar(360/PI*Math.atan(edificio.encuadre/cam.aspect),base,111)-base):base
   if(panelFotos.hidden&&!sitio)encuadrarToma(cam,campo,campoToma&&edificio.toma)
   campoAviso=!!(mostrar||campoToma)
  }
  let l=panorama?132:primera?0:pie?4.1:avion?18:bus?15.5:8.2
  // En vertical la botonera reserva el tercio inferior de la pantalla.
  if(!panorama&&cam.aspect<1)l*=1+.24*acotar((1-cam.aspect)*2.4,0,1)
  if(camara===1&&!panorama)l*=1.64
  const h=pie?1.6:bus?2.45:avion?1.83:p.tipo==='auto'?1.31:1.54
  const altura=panorama?92:primera?h:pie?2.08:avion?5:bus?6:3.04
  const pendiente=primera?0:Math.max(0,altura+l*(elevacion-.05)+(camara===1?3:0))
  const f=primera?(bus?5.95:avion?2.8:pie?0:1.6):0
  pos.set(p.x+sin(a)*(f-l),p.y+(primera?h:pendiente),p.z-cos(a)*(f-l))
  objetivo.set(p.x+sin(a)*(primera?18:panorama?0:6),p.y+(primera?h+(.05-elevacion)*18:panorama?1:pie?1.32:bus?2.84:avion?1.74:2.14),p.z-cos(a)*(primera?18:panorama?0:6))
  if(panorama&&edificio?.toma){
   const {ojo:[x,y,z],rumbo}=edificio.toma
   const giro=rumbo+orbita,angulo=acotar(elevacion,-1.4,1.4)
   pos.set(x,y,z)
   objetivo.set(x+sin(giro),y-Math.tan(angulo),z-cos(giro))
  }else if(panorama&&edificio){
   const b=edificio,radio=max(13,b.ancho*.97,b.h*.84)/min(1,max(.56,cam.aspect*1.17))
   const giro=a+.51
   pos.set(b.x-sin(giro)*radio,b.h*.83+radio*acotar(.89+elevacion,.32,1.95),b.z+cos(giro)*radio)
   objetivo.set(b.x,b.h*.45,b.z)
  }
  if(!avion&&!primera&&!panorama){
   for(let t=.2;t<1;t+=.12)if(mundo.bloqueo(p.x-sin(a)*l*t,p.z+cos(a)*l*t,.12,p.y+max(2,pendiente*t))){
    pos.x=p.x-sin(a)*l*(t-.14);pos.z=p.z+cos(a)*l*(t-.14);break
   }
  }
  if(pie){const altura=tablero(p);pos.y+=altura;objetivo.y+=altura}
  const nivel=p.pasarela?cota(...pasarela.origen)+pasarela.altura:p.recinto?0:panorama&&edificio?cota(edificio.x,edificio.z)+(edificio.y||0):cota(p.x,p.z)
  const aRas=!p.recinto&&!sitio&&!panorama&&!avion
  const inclinada=aRas?rasante(p.x,p.z,a,4):0
  // Ojos y vehículo comparten origen. La vista lejana acompaña la loma
  // y permite ver la coronación sin hundir la cámara en una bajada.
  pos.y+=nivel;objetivo.y+=nivel
  if(aRas){
   if(!primera)pos.y+=cota(pos.x,pos.z)-nivel
   objetivo.y+=inclinada*(primera?(pie?8:18):6)
  }
  const base=postura(p)
  if(!pie&&!avion){pos.y+=base.y;objetivo.y+=base.y+(primera?base.cabeceo*11:0)}
  cam.position.copy(pos);cam.lookAt(objetivo)
  if(panorama&&edificio?.toma?.alabeo)cam.rotateZ(edificio.toma.alabeo)
  if(!avion&&primera)cam.rotateZ(base.balanceo*.7)
  if(avion)cam.rotateZ(-p.inclinacion*.35)
  if(auto){
   const q=estacionado||p
   const apoyo=postura(q)
   auto.visible=!primera||pie;auto.position.set(q.x,.008+q.y+cota(q.x,q.z)+tablero(q)+apoyo.y,q.z)
   auto.rotation.set(avion?p.cabeceo:apoyo.cabeceo+cabeceoVial(q.x,q.z,q.a),-q.a,avion?-p.inclinacion:apoyo.balanceo+peralte(q.x,q.z,q.a),'YXZ')
   auto.userData.apoyo?.(apoyo,dt*q.v)
   auto.userData.animar?.(tiempo,q.v,!!(entradas.Space||entradas.KeyS))
  }
  cuerpo.visible=pie&&!primera
  if(pie){
   cuerpo.position.set(p.x,nivel+p.y+.08+tablero(p),p.z);cuerpo.rotation.y=-p.cuerpo
   fase+=dt*v*2.5;cuerpo.userData.animar(fase,v)
  }
  sombra.position.set(p.x,nivel+.096+tablero(p),p.z)
  sombra.rotation.set(aRas?cabeceoVial(p.x,p.z,p.a):0,-p.a,aRas?peralte(p.x,p.z,p.a):0,'YXZ')
  sombra.scale.set(pie?1.5:bus?4.4:avion?10:3.85,1,pie?1.3:bus?16:avion?10:7)
  sombra.visible=p.y<4
  faros.visible=!pie&&!avion&&(perfil.hora>=18||perfil.hora<=6)
  if(faros.visible){faros.intensity=96;faros.position.set(p.x+sin(p.a)*2,nivel+1.1+inclinada*2,p.z-cos(p.a)*2);faros.target.position.set(p.x+sin(p.a)*15,nivel+inclinada*15,p.z-cos(p.a)*15)}
 }
 const leer=crearMando(k,accion,p)
 let antes=0,ciclo=0,minuto=0
 function cuadro(t){
  const ms=t-antes,dt=Math.min(.06,ms*.001);antes=t
  leer(dt,sala.escribiendo?'chat':modo)
  if(!modo){
   if(leer.mirarX||leer.mirarY){orbita+=leer.mirarX*dt*2.3;elevacion=acotar(elevacion+leer.mirarY*dt*1.1,p.tipo==='pie'?-1.79:-.24,1.04);libre=2}
   plan.empezar(t);regla.cuadro(ms);tiempo+=dt;plan.vuelo=p.y>35
   if(perfil.ritmo&&(minuto+=dt*perfil.ritmo)>=2){
    perfil.hora=(perfil.hora+1/60)%24;minuto-=2;luz()
   }
   const automatico=eventos.automatico
   eventos.actualizar(dt,tiempo)
   entradas=tactil.leer()
   let resto=automatico||callejero.activo?0:dt
   while(resto>.00001){
    const paso=min(1/65,resto)
    mover(p,paso,entradas,p.pasarela?pasarela:mundo,p.pasarela||p.recinto||eventos.sinTrafico?libreDeTrafico:trafico,sonido.golpe)
    resto-=paso
   }
   if(!eventos.sinTrafico)trafico.actualizar(dt,p)
   ubicar(dt);mundo.actualizar(p,cam,dt)
   rio.userData.actualizar?.(tiempo,horaVisible()>18||horaVisible()<6?1:0)
   sala.actualizar(dt);atlas.actualizar(dt,sitio);callejero.actualizar()
   if((ciclo+=dt)>.07){
    ciclo=0;actualizarDestino();actualizarVisita()
    if(p.tipo==='pie'){
     const accion=p.pasarela?(pasarela.salida(p)==='mallplaza'?'Mallplaza':'Buenavista'):sitio?'Salir':estacionado&&cercaDe(p,estacionado)<=9?'Subir':peatonCercano()?'Hablar':'Postales'
     if($('#puerta').textContent!==tr(accion)){
      $('#puerta').textContent=tr(accion)
      $('#acciones [data-accion=KeyE] use').setAttribute('href',accion==='Postales'?'#s-camara':'#s-puerta')
     }
    }
    const km=Math.round(abs(p.v)*3.6)
    const porcentaje=Math.round(rasante(p.x,p.z,p.a,9)*100)
    const fecha=fechaCalzada(p.x,p.z)
    const indicador=$('#rasante')
    indicador.hidden=!!sitio||p.tipo==='avion'||(!fecha&&abs(porcentaje)<3&&parametros.get('relieve')!=='1')
    if(!indicador.hidden)indicador.textContent=fecha?tr('Calzada')+' · '+fecha.slice(0,4):'≈ '+Math.round(cota(p.x,p.z))+' m   '+(porcentaje>0?'↗ +':porcentaje<0?'↘ ':'→ ')+porcentaje+' %'
    $('#km').textContent=km;$('#arco').style.strokeDasharray=Math.min(100,2+km/(p.tipo==='pie'?.3:p.tipo==='bici'?.5:p.tipo==='avion'?3:1.65))+' 100'
    $('#dinero').textContent=fmt(perfil.dinero)
    $('#cambio').textContent=p.v<-.15?'R':tr(nombres[p.tipo]).toUpperCase()
   }
   dibujar(escena,cam,calidad);plan.terminar()
  }
  sonido.actualizar(p,modo)
  requestAnimationFrame(cuadro)
 }
 for(const accion of ['cambio-idioma','guardar-lugar'])addEventListener(accion,()=>{
  recordar(eventos.activo?null:p,camara,orbita,elevacion,perfil.hora,parametros,accion==='cambio-idioma')
 })
 const id=parametros.get('lugar')||(parametros.get('censo')==='64'?'biosanar':'')||globalThis.BAQ_INICIO||'ventana',vuelta=recuperar(parametros)
 if(vuelta){
  if(vuelta.piso&&!interiores.get('buenavista')?.dentro(vuelta.x,vuelta.z))vuelta.piso=0
  colocar(vuelta,vuelta.tipo)
  camara=vuelta.camara;orbita=vuelta.orbita;elevacion=vuelta.elevacion
  perfil.hora=vuelta.hora;luz()
 }
 else if(parametros.has('foto')&&red.fotos.some(f=>f.id===Number(parametros.get('foto')))){
  const f=red.fotos.find(f=>f.id===Number(parametros.get('foto')))
  const c=red.cerca(f.x,f.z,1,220)||red.cerca(f.x,f.z,0,30)
  if(f.visita==='mallorquin'){
   aparecer({id:f.visita,aPie:true,recorrer:true},'pie')
   if(callejero.activo)$('#abrirFuentes').click()
  }else if(c){
   aparecer({x:c.x,z:c.z,a:Math.atan2(f.x-c.x,c.z-f.z),aPie:true,recorrer:true,tramo:c},'pie')
   $('#abrirFuentes').click()
  }else aparecer(red.inicio('ventana'),'pie')
 }
 else if(puntoCalle(red,parametros.get('calle'))){
  const punto=puntoCalle(red,parametros.get('calle'))
  const vuelta=parametros.get('sentido')==='inverso'
  if(parametros.get('vehiculo')==='auto'){
   conducirDesde(salidaAuto(red,punto,vuelta))
  }else aparecer({x:punto.x,z:punto.z,a:punto.a+(vuelta?PI:0),aPie:true,recorrer:true,tramo:punto},'pie')
 }
 else if(id==='mallplaza'&&parametros.get('vista')==='cruce')visitar(pasarela.id)
 else if(parametros.get('interior')==='1'&&id===accesoPlaza.id)visitar(galeriaPlaza.id)
 else if(parametros.get('interior')==='1'&&interiores.has(id))visitar(id,entradaLocal(id,parametros.get('local'))||galerias.get(id)?.inicios[galerias.get(id).niveles.indexOf(parametros.get('planta'))])
 else {
  const punto=porDireccion(red,parametros.get('direccion')||'')||porCenso(red,Number(parametros.get('censo')))
  const q=punto&&llegadaDireccion(red,punto)||porLugar.get(id)||red.residencias.get(id)||red.parques.get(id)||red.norte.get(id)||red.movilidad.get(id)||visita(red,id)||{...red.inicio(id),id}
  const prueba=q.conduciendo&&parametros.get('vehiculo')==='auto'
  aparecer(prueba?q.conduciendo:parametros.get('vista')==='calle'?{...q,aPie:true,recorrer:true}:q,'auto')
 }
 if(callejero.activo&&parametros.has('ref')&&$('#fuentesCalle').hidden)$('#abrirFuentes').click()
 ubicar(.01)
 $('progress').value=100
 dibujar(escena,cam,calidad);$('#hud').hidden=false;$('#carga').hidden=true;vista.focus()
 if(parametros.get('mapa')==='relieve'){
  const punto=puntoCalle(red,parametros.get('calle'))||red.cerca(p.x,p.z,1,100)
  if(punto)abrir('mapa',punto)
 }
 requestAnimationFrame(cuadro)
}
iniciar().catch(e=>{
 console.error(e);$('#carga').hidden=false;$('#estado').textContent=tr('No se pudo cargar la ciudad')+' · '+e.message
})
