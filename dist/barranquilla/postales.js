import {porLugar} from './sucursales.js'
import {lugares} from './geografia.js'
import {tr} from '../idioma.js'

// La posición de llegada es navegable incluso cuando la plaza del monumento
// no lo es. Se comprueban las dos para aceptar también las fotos desde la acera.
export function postales(red,perfil,salvar){
 const sitios=lugares.map(([id,n,x,z])=>({id,n,x,z,via:red.inicio(id)}))
 for(const via of porLugar.values())if(!sitios.some(s=>s.id===via.id))sitios.push({...via,via})
 for(const via of [...red.norte.values(),...red.parques.values(),...red.residencias.values()]){
  if((via.norte||via.propio||via.vistaAcceso)&&!sitios.some(s=>s.id===via.id))sitios.push({id:via.id,n:via.n,x:via.x,z:via.z,via})
 }
 if(!Array.isArray(perfil.fotos))perfil.fotos=[]
 function lugar(p){
  if(p.y>140)return
  let cerca,mejor=155
  for(const s of sitios){
   const d=Math.min(Math.hypot(p.x-s.x,p.z-s.z),Math.hypot(p.x-s.via.x,p.z-s.via.z))
   if(d<mejor&&(!(s.via.norte||s.via.parque||s.via.residencia)||d<24)){cerca=s;mejor=d}
  }
  return cerca
 }
 function tomar(p,vista,hora,visita){
  const sitio=visita||lugar(p),nombre=sitio?.n||red.barrio(p.x,p.z)
  const foto=document.createElement('canvas'),w=foto.width=vista.width,h=foto.height=vista.height
  const g=foto.getContext('2d')
  g.drawImage(vista,0,0)
  const grad=g.createLinearGradient(0,h*.67,0,h)
  grad.addColorStop(0,'#10042300');grad.addColorStop(1,'#100423ce')
  g.fillStyle=grad;g.fillRect(0,h*.67,w,h*.33)
  const f=Math.min(h/18,w/17)
  g.translate(w*.044,h-f*1.85)
  g.fillStyle='#ff75b2';g.fillRect(0,-f*.75,f*.13,f*.78)
  g.fillStyle='#ffffff';g.font='italic 900 '+f+'px system-ui'
  g.fillText(nombre,f*.48,0,w*.85)
  g.font='700 '+f*.4+'px system-ui';g.fillStyle='#78ffe6'
  g.fillText('QUILLA VICE   /   BARRANQUILLA   ·   '+hora,0,f*.85,w*.82)
  g.font='500 '+f*.27+'px system-ui';g.fillStyle='#fff'
  g.fillText('© OpenStreetMap contributors · ODbL',0,f*1.36)
  const nueva=sitio&&!perfil.fotos.includes(sitio.id)
  if(nueva){perfil.fotos.push(sitio.id);perfil.dinero+=2500;salvar()}
  return {foto,nombre,nueva,id:sitio?.id||'barranquilla'}
 }
 function album(detalle,boton,viajar){
  const texto=document.createElement('p')
  texto.textContent=perfil.fotos.length+' / '+sitios.length+' · '+tr('Toma una foto con F en cada lugar. Ganas $ 2.500 por la primera de cada sitio.')
  detalle.append(texto)
  const lista=document.createElement('div');lista.className='album';detalle.append(lista)
  for(const s of sitios){
   const b=boton(lista,s.n,()=>viajar(porLugar.get(s.id)||{...s.via,id:s.id,n:s.n}))
   b.dataset.lista=perfil.fotos.includes(s.id)
  }
 }
 return {tomar,album,lugar,total:sitios.length}
}
