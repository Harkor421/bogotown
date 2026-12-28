import {paraAuto,paraPeaton} from './restricciones.js'
import {cabeceoVial,peralte} from './terreno.js'
import {postura,rodar} from './suspension.js'
import {ocupa} from './huellas.js'
// Tráfico local sobre el grafo de la ciudad. La escena solo conserva instancias
// de los vehículos y peatones próximos, incluso al cambiar de barrio.
import {crearVehiculo, crearPersona} from './vehiculos.js'
import {celdas, clave, lotes, lugares} from './geografia.js'

const pi=Math.PI, limite=(v,a,b)=>Math.max(a,Math.min(v,b))
const colores=[0xf6f4ed,0x23476c,0xcd3727,0x7e919b]
const camisas=[0xd8412e,0xefad36,0x157e75,0xf5e8d5]
const flota=['taxi','auto','auto','moto','taxi','auto','bus','auto','taxi','auto','moto','auto','taxi','auto','bus','auto']
const medidas={auto:[2.33,1.015],taxi:[2.01,.922],moto:[1.07,.43],bus:[6.12,1.306],
 bici:[.94,.325],pie:[.36,.36],peaton:[.36,.36],avion:[4,5.45]}
const hitos=lugares.filter(q=>q[5]>0)
const fueraDeHitos=(x,z,r)=>{
 for(const h of hitos)if((h[2]-x)**2+(h[3]-z)**2<(h[5]+r)**2)return false
 return true
}
const esVia=paraAuto
const distancia2=(a,b)=>(a.x-b.x)**2+(a.z-b.z)**2
const rumbo=(s,dir)=>Math.atan2(dir*s.dx,-dir*s.dz)
const angular=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a))

// Radio de una circunferencia frente a una caja orientada en el plano XZ.
function toca(c,x,z,r) {
 const dx=x-c.x,dz=z-c.z
 const u=Math.max(0,Math.abs(dx*c.fx+dz*c.fz)-c.largo)
 const v=Math.max(0,Math.abs(dz*c.fx-dx*c.fz)-c.ancho)
 return u*u+v*v<=r*r
}

// Proyectar las dos carrocerías sobre sus cuatro ejes separadores.
// Así también se protege la cola del bus al doblar o cambiar de carril.
function ocupanMismoEspacio(a,b,margen=.25){
 const dx=b.x-a.x,dz=b.z-a.z
 const alcance=a.largo+b.largo+a.ancho+b.ancho+margen
 if(Math.abs(dx)>alcance||Math.abs(dz)>alcance)return false
 const cos=Math.abs(a.fx*b.fx+a.fz*b.fz),sen=Math.abs(a.fx*b.fz-a.fz*b.fx)
 return Math.abs(dx*a.fx+dz*a.fz)<a.largo+b.largo*cos+b.ancho*sen+margen&&
  Math.abs(dz*a.fx-dx*a.fz)<a.ancho+b.ancho*cos+b.largo*sen+margen&&
  Math.abs(dx*b.fx+dz*b.fz)<b.largo+a.largo*cos+a.ancho*sen+margen&&
  Math.abs(dz*b.fx-dx*b.fz)<b.ancho+a.ancho*cos+a.largo*sen+margen
}

function dibujante(T,escena,actores){
 const grupos=new Map(),raiz=new T.Group()
 raiz.name='Tránsito local'
 escena.add(raiz)
 for(const a of actores) {
  a.partes=[]
  a.modelo.traverse(m=>{
   if(!m.isMesh)return
   let grupo=grupos.get(m.geometry)
   if(!grupo){grupo={n:0,original:m};grupos.set(m.geometry,grupo)}
   grupo.n++
   a.partes.push({m,grupo})
  })
 }
 function instancias(g,m,n){
  const o=new T.InstancedMesh(g,m,n)
  o.instanceMatrix.setUsage(T.DynamicDrawUsage)
  o.frustumCulled=false
  o.count=0
  raiz.add(o)
  return o
 }
 for(const grupo of grupos.values()){
  const m=grupo.original
  grupo.lote=instancias(m.geometry,m.material,grupo.n)
  grupo.lote.name=m.name
  grupo.lote.castShadow=m.castShadow
  grupo.lote.receiveShadow=m.receiveShadow
 }
 // Máscara suave de contacto común, sin lienzos ni imágenes remotas.
 const n=48,texeles=new Uint8Array(n*n*4).fill(255)
 for(let i=0;i<n*n;i++){
  const x=((i%n)+.5)*2/n-1,z=((i/n|0)+.5)*2/n-1
  texeles[i*4+3]=Math.round(126*limite((1-x**4-z**4)*1.4,0,1)**2)
 }
 const mapa=new T.DataTexture(texeles,n,n)
 mapa.magFilter=mapa.minFilter=T.LinearFilter
 mapa.needsUpdate=true
 const sombras=instancias(new T.PlaneGeometry(1,1).rotateX(-pi/2),
   new T.MeshBasicMaterial({map:mapa,color:0x10141e,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),actores.length)
 sombras.name='Sombras de contacto'
 const mat=new T.Matrix4(), escala=new T.Matrix4()
 return function render(t){
  sombras.count=0
  for(const g of grupos.values())g.lote.count=0
  for(const a of actores){
   if(!a.activo)continue
   const o=a.modelo
   const apoyo=postura(a)
   o.position.set(a.x,a.y+apoyo.y,a.z)
   o.rotation.set(a.peaton?0:apoyo.cabeceo+cabeceoVial(a.x,a.z,a.a),-a.a,a.peaton?0:apoyo.balanceo+peralte(a.x,a.z,a.a),'YXZ')
   o.userData.animar(a.peaton?a.fase:t,a.v,a.frenando)
   o.updateMatrixWorld(true)
   for(const {m,grupo} of a.partes){
    if(!m.visible||!m.parent.visible)continue
    const l=grupo.lote
    l.setMatrixAt(l.count++,m.matrixWorld)
   }
   if(a.tipo==='taxi'||a.tipo==='auto')continue // El modelo ya incluye una máscara de contacto.
   mat.copy(o.matrixWorld)
   mat.elements[13]+=.006
   escala.makeScale(a.peaton?.69:a.ancho*2.72,1,a.peaton?.69:a.largo*2.45)
   sombras.setMatrixAt(sombras.count++,mat.multiply(escala))
  }
  sombras.instanceMatrix.needsUpdate=true
  for(const grupo of grupos.values())if(grupo.lote.count)grupo.lote.instanceMatrix.needsUpdate=true
 }
}

// Índice temporal de huellas y postes. Se crea solo en las celdas de paso.
function ocupacion(red){
 const indice=new Map(),recibidas=new Set()
 function agregar(q,k){
  let lista=indice.get(k)
  if(!lista)indice.set(k,lista=[])
  lista.push(q)
 }
 function cargar(k){
  if(recibidas.has(k))return
  recibidas.add(k)
  for(const l of lotes(red.manzanas?.get(k))){
   const c=Math.cos(l.a),s=Math.sin(l.a)
   const a=l.w/2+.42,b=l.d/2+.42
   const rx=Math.abs(a*c)+Math.abs(b*s),rz=Math.abs(b*c)+Math.abs(a*s)
   const q={x:l.x,z:l.z,c,s,a,b,huella:l.huella}
   for(let i=Math.floor((l.x-rx)/24);i<=Math.floor((l.x+rx)/24);i++)
   for(let j=Math.floor((l.z-rz)/24);j<=Math.floor((l.z+rz)/24);j++)agregar(q,i*10000+j)
  }
  for(const [tipo,x,z] of red.uniones?.get(k)||[]){
   if(tipo==='luz')continue // El punto geográfico está en la vía y el poste real en el andén.
   const q={x,z,a:.65,b:.65,c:1,s:0}
   for(let i=Math.floor((x-1)/24);i<=Math.floor((x+1)/24);i++)
   for(let j=Math.floor((z-1)/24);j<=Math.floor((z+1)/24);j++)agregar(q,i*10000+j)
  }
 }
 function libre(x,z){
  celdas(x,z,72,cargar)
  const lista=indice.get(Math.floor(x/24)*10000+Math.floor(z/24))
  if(lista)for(const q of lista){
   const u=x-q.x,v=z-q.z
   if(q.huella?ocupa(q.huella,x,z,.42):Math.abs(u*q.c-v*q.s)<q.a&&Math.abs(u*q.s+v*q.c)<q.b)return false
  }
  return true
 }
 return {libre,limpiar(){if(recibidas.size>52){indice.clear();recibidas.clear()}}}
}

export function centroCarril(s,lado=1){
 if(!(s.flags&5))return Math.min(2.32,s.an*.244)
 return s.an>=5.87?lado*Math.min(3.34,s.an*.5-1.703):0
}

export function crearTrafico(T,escena,red){
 const autos=[],gente=[],huellas=ocupacion(red)
 let tiempo=0,semilla=3120371,origen=null,centro=null,candidatos=[],sendas=[]
 const azar=()=>((semilla=Math.imul(semilla,1664525)+1013904223|0)>>>0)/4294967296
 for(const [i,tipo] of flota.entries()){
  const [largo,ancho]=medidas[tipo]
  const modelo=crearVehiculo(T,tipo,colores[i%colores.length])
  autos.push({i,tipo,modelo,largo,ancho,activo:false,peaton:false,x:0,z:0,v:0,a:0,carril:i%3===0?-1:1,ritmo:.84+azar()*.26})
 }
 for(let i=0;i<12;i++){
  const modelo=crearPersona(T,camisas[i%camisas.length])
  gente.push({i,tipo:'peaton',modelo,activo:false,peaton:true,fase:i*2.2,x:0,z:0,v:0,a:0,ritmo:1.05+azar()*.52})
 }
 const todos=[...autos,...gente],render=dibujante(T,escena,todos)
 const altura=(x,z)=>red.altura?red.altura(x,z):0
 const jugador={},intentoJugador={},antesDeGirar={},reservas=new Map()
 let conductor=null
 function conflicto(c){
  if(jugador.enSuelo&&ocupanMismoEspacio(c,jugador,.18))return true
  for(const o of autos)if(o!==c&&o.activo&&ocupanMismoEspacio(c,o))return true
  for(const a of gente)if(a.activo&&toca(c,a.x,a.z,.63))return true
  return false
 }
 function estaLibre(c){
  if(!fueraDeHitos(c.x,c.z,c.ancho)||!huellas.libre(c.x,c.z)||red.agua(c.x,c.z))return false
  const u=c.fx*c.largo*.78,v=c.fz*c.largo*.78
  return huellas.libre(c.x+u,c.z+v)&&huellas.libre(c.x-u,c.z-v)
 }

 function catalogo(p){
  centro={x:p.x,z:p.z}
  huellas.limpiar()
  const vistos=new Set()
  candidatos=[];sendas=[]
  celdas(p.x,p.z,292,k=>{
   for(const s of red.calles.get(k)||[]){
    if(vistos.has(s.id)||s.clase>4)continue
    vistos.add(s.id)
    const l=limite((p.x-s.a.x)*s.dx+(p.z-s.a.z)*s.dz,0,s.l)
    const x=s.a.x+l*s.dx-p.x,z=s.a.z+l*s.dz-p.z
    const d=Math.hypot(x,z)
    if(d>272)continue
    if(esVia(s)&&s.l>5.3&&s.an>2.75)candidatos.push(s)
    if(paraPeaton(s)&&s.l>13&&d<176&&!(s.flags&4)&&s.an<=15)sendas.push(s)
   }
  })
 }

 const carril=(c,s)=>centroCarril(s,c.carril)
 function proximo(c){
  const s=c.s,fin=c.dir===1?s.b:s.a
  let mejor=-Infinity,t=null,dir=1,cruces=0,cruce=0
  c.arco=s.flags&4?(c.arco||0)+s.l-c.l:0
  for(const v of fin.salidas){
   if(!esVia(v)||v===s)continue
   const f=fin===v.a?1:-1
   cruces++
   cruce=Math.max(cruce,v.an)
   if((f===-1&&(v.flags&5))||v.an<c.ancho*2+.41)continue
   if(v.nombre==='Transmetro'&&c.tipo!=='bus')continue
   if(c.tipo==='bus'&&(v.an<4.8||v.clase<2))continue
   const recto=c.dir*f*(s.dx*v.dx+s.dz*v.dz)
   if(recto<(c.tipo==='bus'?-.24:-.74))continue
   // Tras recorrer un arco se busca una salida en lugar de girar sin fin.
   const salir=c.arco>30&&!(v.flags&4)?Math.min(3,c.arco/40):0
   const peso=recto*1.6+v.clase*.13+(s.nombre&&s.nombre===v.nombre?.3:0)+azar()*.9+salir
   if(peso>mejor){mejor=peso;t=v;dir=f}
  }
  c.prox=t;c.sentido=dir
  c.espera=0;c.semaforo=false;c.parada=0;c.cruce=null
  if(!t)return
  if(!(s.flags&4)){
   // La regulación se aplica únicamente al nodo geográfico confirmado.
   c.semaforo=red.transito?.semaforizados.has(Math.round(fin.x*10)*1e6+Math.round(fin.z*10))??false
   if(cruces>1||c.semaforo){
    c.cruce=fin
    c.parada=cruce*.5+c.largo+1.2
    if(!c.semaforo)c.espera=(t.flags&4)?.68:s.clase>=4?0:.86
    // Los tramos cortos dentro de una intersección no son otra línea de pare.
    if(s.l-c.l<c.parada+.45)c.parada=0
   }
  }
  const lado=carril(c,t)
  c.ox1=(-s.dz*c.dir*c.lado-t.dz*dir*lado)*.5
  c.oz1=(s.dx*c.dir*c.lado+t.dx*dir*lado)*.5
 }
 function situar(c,dt){
  const x0=c.x,z0=c.z
  const s=c.s,dir=c.dir,u=dir>0?c.l:s.l-c.l
  const longitud=Math.min(s.l*.5,5.5)
  const a=Math.max(0,1-c.l/longitud),b=c.prox?Math.max(0,1-(s.l-c.l)/longitud):0
  const lado=c.lado*(1-a-b)+c.desvio
  c.x=s.a.x+s.dx*u-s.dz*dir*lado+a*c.ox0+b*c.ox1
  c.z=s.a.z+s.dz*u+s.dx*dir*lado+a*c.oz0+b*c.oz1
  const r=rumbo(s,dir)
  const hacia=r+(b>0?angular(r,rumbo(c.prox,c.sentido))*b*.5:0)
  c.a=dt>0?c.a+angular(c.a,hacia)*(1-Math.exp(-11*dt)):hacia
  c.fx=Math.sin(c.a);c.fz=-Math.cos(c.a)
  c.y=altura(c.x,c.z)+.03
  rodar(c,dt,x0,z0)
 }
 function salir(c,s,l,dir,p){
  if(!esVia(s)||s.an<c.ancho*2+.48||s.l<4.5)return false
  if(s.nombre==='Transmetro'&&c.tipo!=='bus')return false
  if(c.tipo==='bus'&&(s.clase<3||s.an<5.8||s.l<14))return false
  c.s=s;c.dir=s.flags&5?1:dir;c.l=c.dir>0?l:s.l-l;c.lado=carril(c,s)
  c.desvio=0;c.arco=0
  c.ox0=c.ox1=-s.dz*c.dir*c.lado
  c.oz0=c.oz1=s.dx*c.dir*c.lado
  proximo(c)
  if(!c.prox)return false
  if(c.cruce&&s.l-c.l<c.largo+3.2)return false
  situar(c,0)
  const d=distancia2(c,p)
  if(d<(19+c.largo)**2||d>272**2)return false
  for(const o of autos)if(o.activo&&o!==c&&distancia2(o,c)<(c.largo+o.largo+13.7)**2)return false
  if(!estaLibre(c)||conflicto(c))return false
  c.v=3.4+azar()*3.8;c.activo=true;c.inmovil=0;c.frenando=false;c.control=0
  return true
 }
 function colocarAuto(c,p,inicio){
  const fx=Math.sin(p.a),fz=-Math.cos(p.a)
  // No alimentar una fila detenida por el jugador si hay otras vías libres.
  let esperando=0
  for(const o of autos)if(o.activo&&o.inmovil>3&&distancia2(o,p)<55**2)esperando++
  const atasco=esperando>=3
  if(inicio&&c.i<6){
   // Anclas escalonadas delante de la cámara, ajustadas a la calzada real.
   const d=[24,51,82,114,157,206][c.i]
   for(const lat of [0,14,-14,28,-28]){
    const v=red.cerca(p.x+fx*d-fz*lat,p.z+fz*d+fx*lat,2,48)
    if(v&&salir(c,v.s,limite(v.l,.5,v.s.l-.5),c.i%2===0?1:-1,p))return
   }
  }
  for(let i=0;i<38&&candidatos.length;i++){
   const s=candidatos[Math.floor(azar()*candidatos.length)]
   const l=s.l*(.08+.84*azar())
   const x=s.a.x+s.dx*l-p.x,z=s.a.z+s.dz*l-p.z,dist=x*x+z*z
   const adelante=x*fx+z*fz>0
   if(!inicio&&dist<(adelante?119**2:57**2))continue
   if(inicio&&c.i>=6&&dist<(adelante?81**2:39**2))continue
   if(!inicio&&atasco&&(x*s.dx+z*s.dz)<0&&(s.flags&5))continue
   if(s.clase<2&&i<24||dist>181**2&&i<16)continue
   if(salir(c,s,l,azar()>.5?1:-1,p))return
  }
 }
 function seguro(x,z){
  if(!huellas.libre(x,z)||red.agua(x,z)||!fueraDeHitos(x,z,.64))return false
  // La vía de centro más cercano no siempre es la más ancha en el cruce.
  for(const s of red.calles.get(clave(x,z))||[]){
   if(!esVia(s))continue
   const l=limite((x-s.a.x)*s.dx+(z-s.a.z)*s.dz,0,s.l)
   if((x-s.a.x-l*s.dx)**2+(z-s.a.z-l*s.dz)**2<(s.an*.5+.46)**2)return false
  }
  return true
 }
 function ubicarPeaton(a,p,inicio){
  for(let i=0;i<38&&sendas.length;i++){
   const s=sendas[Math.floor(azar()*sendas.length)]
   const lado=s.peatonal||s.clase===0?(azar()-.5)*.52:(azar()>.5?1:-1)*(s.an*.5+1.06+azar()*.56)
   const l=3+azar()*(s.l-6),dir=azar()>.5?1:-1
   const x=s.a.x+s.dx*l-s.dz*lado,z=s.a.z+s.dz*l+s.dx*lado
   const d=(p.x-x)**2+(p.z-z)**2
   if(d<(inicio?10:52)**2||d>(i<15?91:161)**2)continue
   if(gente.some(q=>q.activo&&q!==a&&(q.x-x)**2+(q.z-z)**2<4.1**2))continue
   if(!seguro(x,z)||!seguro(x+s.dx*dir*2,z+s.dz*dir*2))continue
   if(autos.some(c=>c.activo&&toca(c,x,z,.89)))continue
   a.x=x;a.z=z;a.y=altura(x,z)+(s.clase>=2?.082:.034)
   a.s=s;a.l=l;a.dir=dir;a.lado=lado;a.a=rumbo(s,dir);a.v=a.ritmo
   a.activo=true;a.pausa=0;a.control=0
   return
  }
 }
 // Un solo vehículo toma un cruce a la vez hasta que su parte trasera
 // sale del área común. En una glorieta se cede el paso al que ya circula.
 function pasoLibre(c,libre){
  const n=c.cruce,ocupante=reservas.get(n)
  if(ocupante===c)return true
  if(ocupante)return false
  if(c.semaforo){
   // Mismo desfase este-oeste y ciclo verde/ámbar/rojo que en mobiliario.js.
   const fase=(tiempo+(Math.abs(c.s.dx)>=Math.abs(c.s.dz)?13:0))%26
   if(fase>=13||fase>=11&&c.v*c.v<9*Math.max(.4,libre))return false
  }
  if(c.espera>0)return false
  if(c.prox.flags&4){
   for(const o of autos)if(o!==c&&o.activo&&(o.s.flags&4)&&
     distancia2(o,n)<(o.largo+4.5+o.v*1.18)**2&&
     (n.x-o.x)*o.fx+(n.z-o.z)*o.fz>-o.largo)return false
  }
  if(libre<Math.max(.7,c.v*.43))reservas.set(n,c)
  return true
 }
 function avanzar(c,p,dt){
  const s=c.s,restante=s.l-c.l
  let meta=(s.clase===4?13.7:s.clase===3?10.9:s.clase===2?8.2:5.6)*c.ritmo
  let espacio=Infinity
  if(c.tipo==='bus')meta*=.77
  if(s.flags&4)meta=Math.min(meta,8.45)
  if(!c.prox)espacio=Math.max(0,restante-.65)
  else {
   const giro=1-c.dir*c.sentido*(s.dx*c.prox.dx+s.dz*c.prox.dz)
   if(giro>.27)meta=Math.min(meta,(c.tipo==='bus'?3.4:4.1)+restante*.5)
   if(c.parada){
    const libre=restante-c.parada
    if(libre<.24&&c.v<.36)c.espera=Math.max(0,c.espera-dt)
    if(!pasoLibre(c,libre))espacio=Math.max(0,libre)
    else if(reservas.get(c.cruce)===c)c.parada=0
   }
  }
  // Un carro estacionado entre dos carriles no bloquea la avenida si
  // queda suficiente pavimento a su costado. Solo se rebasa en recta.
  let objetivo=0
  if((s.flags&1)&&s.an>6.48&&!(s.flags&4)&&c.tipo!=='bus'&&Math.abs(p.v||0)<.8&&!(p.y>2)){
   const u=(p.x-c.x)*c.fx+(p.z-c.z)*c.fz
   const h=(p.z-s.a.z)*s.dx-(p.x-s.a.x)*s.dz
   const extremo=c.carril*(s.an*.5-c.ancho-.036)
   if(u> -9&&u<28&&Math.abs(h)<s.an*.493&&Math.abs(extremo-h)>c.ancho+jugador.ancho+.19&&Math.abs(extremo)>Math.abs(c.lado)){
    objetivo=extremo-c.lado
    if(u<13)meta=Math.min(meta,5.25)
   }
  }
  const anterior=c.desvio
  c.desvio+=limite(objetivo-c.desvio,-dt*.89,dt*.89)
  // Separación por tiempo de seguimiento más una reserva cuando se detienen.
  // Para tráfico cruzado, dar preferencia al primero que entró en el cruce.
  const mirar=o=>{
   const dx=o.x-c.x,dz=o.z-c.z
   if(Math.abs(dx)>42||Math.abs(dz)>42)return
   const adelante=dx*c.fx+dz*c.fz
   if(adelante<=0)return
   const alineado=c.fx*o.fx+c.fz*o.fz
   const lateral=Math.abs(dz*c.fx-dx*c.fz)
   const transversal=Math.abs(c.fx*o.fz-c.fz*o.fx)
   const ancho=o.ancho*Math.abs(alineado)+o.largo*transversal
   if(lateral>c.ancho+ancho+(o===jugador?.18:.25))return
   const margen=adelante-c.largo-o.largo*Math.abs(alineado)-o.ancho*transversal
   if(transversal>.65&&margen>3.5&&o.v<.4&&o!==jugador&&
     (reservas.get(c.cruce)===c||o.i>c.i))return
   const base=c.tipo==='bus'?3.18:c.tipo==='moto'?1.87:2.46
   const hueco=Math.max(0,margen-base)
   const delante=Math.max(0,o.v*alineado)
   meta=Math.min(meta,hueco/(c.tipo==='bus'?1.58:1.26),Math.sqrt(delante*delante+8*hueco))
   espacio=Math.min(espacio,Math.max(0,margen-1.1))
  }
  for(const o of autos)if(o!==c&&o.activo)mirar(o)
  if(jugador.enSuelo)mirar(jugador)
  for(const a of gente)if(a.activo){
   const dx=a.x-c.x,dz=a.z-c.z,d=dx*c.fx+dz*c.fz
   if(d>0&&d<28&&Math.abs(dz*c.fx-dx*c.fz)<c.ancho+.58)espacio=Math.min(espacio,Math.max(0,d-c.largo-1.47))
  }
  meta=Math.min(meta,Math.sqrt(8.8*espacio))
  c.frenando=meta<c.v-.35||c.v<.27
  c.v+=limite(meta-c.v,-dt*8.7,dt*(c.tipo==='bus'?1.68:2.87))
  const paso=Math.min(c.v*dt,espacio),gira=c.l+paso>=s.l
  const x=c.x,z=c.z,a=c.a,l=c.l
  if(gira)Object.assign(antesDeGirar,c)
  c.l+=paso
  while(c.l>=c.s.l){
   if(!c.prox){c.activo=false;return}
   c.l-=c.s.l;c.s=c.prox;c.dir=c.sentido
   c.lado=carril(c,c.s);c.ox0=c.ox1;c.oz0=c.oz1
   const maximo=Math.max(0,c.s.an*.5-c.ancho-Math.abs(c.lado)-.03)
   c.desvio=c.s.flags&1?limite(c.desvio,-maximo,maximo):0
   proximo(c)
  }
  situar(c,dt)
  // Revalidar la huella completa después del giro, antes de dibujar. Los
  // vehículos siguientes ya ven la posición confirmada del anterior.
  if(conflicto(c)){
   if(gira)Object.assign(c,antesDeGirar)
   c.x=x;c.z=z;c.a=a;c.l=l;c.fx=Math.sin(a);c.fz=-Math.cos(a);c.desvio=anterior
   c.frenando=true;c.v=0
  }
  c.inmovil=c.v<.24?c.inmovil+dt:0
  c.control-=dt
  if(c.control<=0){
   c.control=.15
   const d=distancia2(c,p)
   const lejos=d>96**2||d>25**2&&(c.x-p.x)*jugador.fx+(c.z-p.z)*jugador.fz<0
   if(!estaLibre(c)||c.inmovil>18&&lejos)c.activo=false
  }
 }
 function caminar(a,p,dt){
  const s=a.s,fx=a.dir*s.dx,fz=a.dir*s.dz
  a.a+=angular(a.a,rumbo(s,a.dir))*(1-Math.exp(-7*dt))
  if(a.pausa>0){a.pausa-=dt;a.v=0;return}
  a.control-=dt
  let velocidad=a.ritmo
  let retornar=a.l+a.dir*velocidad*dt<2.2||a.l+a.dir*velocidad*dt>s.l-2.2
  if(a.control<=0){
   retornar=retornar||!seguro(a.x+fx*.54,a.z+fz*.54)
   a.control=.2
  }
  // A quien viene enfrente se le da espacio. Si ambos siguen el mismo
  // andén, el de atrás adapta su paso sin alcanzar al de delante.
  for(const o of gente)if(o!==a&&o.activo){
   const dx=o.x-a.x,dz=o.z-a.z
   if(Math.abs(dx)>3||Math.abs(dz)>3)continue
   const avance=fx*dx+fz*dz
   if(avance<=0||Math.abs(fx*dz-fz*dx)>.97)continue
   const paralelo=(o.s.dx*fx+o.s.dz*fz)*o.dir
   if(paralelo<-.6&&avance<1.58)retornar=true
   else if(paralelo>.65)velocidad=Math.min(velocidad,Math.max(0,(avance-1.04)*1.43))
   else if(avance<1.47)velocidad=0
  }
  if(retornar){a.dir*=-1;a.pausa=.48+azar()*.83;a.v=0;a.control=0;return}
  const paso=velocidad*dt,x=a.x+paso*fx,z=a.z+paso*fz
  if(jugador.enSuelo&&toca(jugador,x,z,.83)){
   a.v=0;a.pausa=.33
   if(Math.abs(p.v||0)<.4)a.dir*=-1
   return
  }
  for(const c of autos)if(c.activo&&toca(c,x,z,.74)){a.v=0;a.pausa=.22;return}
  a.v=velocidad;a.l+=paso*a.dir;a.x=x;a.z=z;a.fase+=paso*4.41
 }
 function actualizar(dt,p,reubicar=false){
  dt=limite(dt,0,.115)
  tiempo+=dt
  conductor=p
  jugador.x=p.x;jugador.z=p.z;jugador.fx=Math.sin(p.a);jugador.fz=-Math.cos(p.a)
  jugador.enSuelo=!(p.y>2.4);jugador.v=p.v||0
  const tam=medidas[p.tipo]||medidas.auto
  jugador.largo=tam[0];jugador.ancho=tam[1]
  const inicio=reubicar||!origen||distancia2(origen,p)>99**2
  if(!origen)origen={x:0,z:0}
  origen.x=p.x;origen.z=p.z
  if(!centro||distancia2(centro,p)>58**2)catalogo(p)
  if(inicio){
   reservas.clear()
   for(const a of todos)a.activo=false
  }else for(const [n,c] of reservas){
   if(!c.activo||c.inmovil>5||c.cruce!==n&&distancia2(n,c)>(c.largo+4.8)**2)reservas.delete(n)
  }
  if(p.y>145){
   for(const a of todos)a.activo=false
   render(tiempo)
   origen=null
   return
  }
  for(const c of autos){
   if(c.activo&&distancia2(c,p)>278**2)c.activo=false
   if(!c.activo){
    if(inicio||c.reintento===undefined||tiempo>=c.reintento){
     colocarAuto(c,p,inicio)
     c.reintento=tiempo+.25+azar()*.55
    }
   } else avanzar(c,p,dt)
  }
  for(const a of gente){
   if(a.activo&&distancia2(a,p)>181**2)a.activo=false
   if(!a.activo){
    if(inicio||a.reintento===undefined||tiempo>=a.reintento){
     ubicarPeaton(a,p,inicio)
     a.reintento=tiempo+.38+azar()*.71
    }
   } else caminar(a,p,dt)
  }
  render(tiempo)
 }
 function choque(x,z,r=.5){
  // La dinámica pregunta por el centro y la punta del vehículo. En el
  // centro comprobamos también las cuatro esquinas y la parte de atrás.
  const p=conductor,tam=medidas[p?.tipo]
  const completo=p&&tam&&r>.41&&r<1.6&&(p.x-x)**2+(p.z-z)**2<1.21
  if(completo){
   intentoJugador.x=x;intentoJugador.z=z
   intentoJugador.fx=Math.sin(p.a);intentoJugador.fz=-Math.cos(p.a)
   intentoJugador.largo=tam[0];intentoJugador.ancho=tam[1]
  }
  for(const c of autos)if(c.activo&&(toca(c,x,z,r)||completo&&ocupanMismoEspacio(c,intentoJugador,.123)))return true
  for(const a of gente)if(a.activo&&((x-a.x)**2+(z-a.z)**2<(r+.34)**2||
    completo&&toca(intentoJugador,a.x,a.z,.48)))return true
  return false
 }
 return {actualizar,choque,gente,autos}
}
