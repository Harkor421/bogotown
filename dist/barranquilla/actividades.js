import {tr} from '../idioma.js'
import {servicio} from './pasajero.js'
import {circuito,crono} from './pruebaTiempo.js'
import {carnaval} from './carnaval.js'
import {cercaDe} from './dinamica.js'

export function actividades({T,escena,red,p,perfil,salvar,atlas,boton,texto,colocar,abrir,cerrar,avisar,mundo,ocupado}){
 const bus=servicio(red),pista=circuito(red),panel=document.querySelector('#destino')
 const trafico=escena.getObjectByName('Tránsito local')
 let fiesta,parada=-1,velocidad=1
 function cancelar(){
  bus.bajar();pista.cancelar();parada=-1
  atlas.fijar(null);panel.hidden=true
  if(fiesta)fiesta.visible=false
  if(trafico)trafico.visible=true
 }
 function tramo(){
  if(bus.indice===parada)return
  parada=bus.indice;atlas.fijar(bus.destino,false,bus.trazado)
 }
 function abordar(i){
  cancelar()
  colocar(bus.paradas[i],'bus')
  bus.abordar(i,p);tramo();cerrar()
 }
 function bajar(){
  const q=bus.estacion
  cancelar()
  let destino
  for(const d of [-3.4,3.4,-5.8,5.8,8,-8,12,-12]){
   const x=q.x+d*Math.cos(q.a),z=q.z+d*Math.sin(q.a)
   if(!mundo.bloqueo(x,z,.4)){destino={x,z,a:q.a};break}
  }
  colocar(destino||q,'pie')
  cerrar();avisar(q.n)
 }
 function carrera(){
  cancelar()
  if(!fiesta){fiesta=carnaval(T,red,pista.puntos);escena.add(fiesta)}
  fiesta.visible=true
  if(trafico)trafico.visible=false
  pista.iniciar()
  colocar(pista.salida,p.tipo==='moto'?'moto':'auto')
  atlas.fijar(pista.destino,false,pista.trazado);cerrar()
 }
 function menu(modo,op){
  if(ocupado()){texto(tr('Termina o cancela el trabajo para viajar'));return}
  if(modo==='pasajero'){
   if(bus.activo){
    texto(bus.linea+' · '+bus.estacion.n+' → '+bus.destino.n)
    boton(op,tr('Bajar en la estación'),bajar)
    boton(op,tr('Siguiente estación'),()=>abordar((bus.indice+1)%bus.paradas.length))
   }
   const botonRitmo=boton(op,'×'+velocidad,()=>{
    velocidad=velocidad===1?3:1;botonRitmo.textContent='×'+velocidad
   })
   texto(tr('Escoge dónde subir. El bus se detiene en cada estación. Pulsa E para bajar en la última parada.'))
   const cerca=bus.paradas.reduce((a,b,i)=>cercaDe(b,p)<cercaDe(bus.paradas[a],p)?i:a,0)
   boton(op,tr('Más cercana')+' · '+bus.paradas[cerca].n,()=>abordar(cerca))
   for(const i of [0,14])boton(op,(i===0?'S1 · ':'R1 · ')+bus.paradas[i].n,()=>abordar(i))
   const resto=document.createElement('div');resto.className='op'
   op.parentElement.append(resto)
   bus.paradas.forEach((q,i)=>{
    if(i!==0&&i!==14)boton(resto,(i<14?'S1 · ':'R1 · ')+q.n,()=>abordar(i))
   })
  }else{
   texto(tr('Calle 85 a calle 58. Cruza las 11 puertas en orden. Usa R para volver al último punto y X para salir o reiniciar.'))
   texto(tr('Mejor tiempo')+' · '+(perfil.record?crono(perfil.record):'—'))
   boton(op,pista.activo?tr('Reiniciar'):tr('Correr'),carrera).className='primario'
   if(pista.activo)boton(op,tr('Salir de la carrera'),()=>{cancelar();cerrar()})
  }
 }
 function actualizar(dt,t){
  panel.hidden=!(pista.activo||bus.activo)
  if(bus.activo){
   bus.actualizar(dt*velocidad,p);tramo()
   panel.textContent=bus.linea+'  ·  '+(bus.espera>0?bus.estacion.n+'   '+Math.ceil(bus.espera)+' s':'→  '+bus.destino.n)
   return
  }
  if(!pista.activo&&!pista.enMeta){if(fiesta)fiesta.visible=false;return}
  const pasa=pista.avanzar(p,dt)
  fiesta.userData.actualizar?.(t,pista.indice)
  if(pasa){
   if(!pista.activo){
    atlas.fijar(null);panel.hidden=true
    if(trafico)trafico.visible=true
    const mejor=!perfil.record||pista.tiempo<perfil.record
    if(mejor)perfil.record=pista.tiempo
    const premio=mejor?15000:7500
    perfil.dinero+=premio;salvar()
    avisar((mejor?tr('Mejor tiempo'):tr('Meta'))+' · '+crono(pista.tiempo)+' · + $ '+premio.toLocaleString('es-CO'))
   }else atlas.fijar(pista.destino,false,pista.trazado)
  }
  if(pista.activo)panel.textContent=pista.tiempo<0?String(Math.ceil(-pista.tiempo)):
   'VÍA 40   ·   '+(pista.indice+1)+' / '+pista.puntos.length+'   ·   '+crono(pista.tiempo)
 }
 function tecla(c){
  if(!bus.activo&&!pista.activo)return false
  if(c==='KeyR'&&pista.activo){
   colocar(pista.puntos[pista.indice-1]||pista.salida,p.tipo);cerrar();return true
  }
  if(c==='KeyE'&&bus.activo){bajar();return true}
  if(['KeyK','KeyE','KeyR'].includes(c)){abrir(bus.activo?'pasajero':'carrera');return true}
  return false
 }
 return {actualizar,menu,tecla,cancelar,
  get activo(){return pista.activo||bus.activo},
  get sinTrafico(){return pista.activo},
  get automatico(){return bus.activo||pista.activo&&pista.tiempo<0}}
}
