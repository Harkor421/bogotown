// Tráfico local sobre el grafo de la ciudad. La escena solo conserva instancias
// de los vehículos y peatones próximos, incluso al cambiar de barrio.
import {crearVehiculo, crearPersona} from './vehiculos.js'
import {celdas, clave, lotes} from './geografia.js'

const pi=Math.PI, limite=(v,a,b)=>Math.max(a,Math.min(v,b))
const colores=[0xf6f4ed,0x23476c,0xcd3727,0x7e919b]
const camisas=[0xd8412e,0xefad36,0x157e75,0xf5e8d5]
const flota=['taxi','auto','auto','moto','taxi','auto','bus','auto','taxi','auto','moto','auto','taxi','auto','bus','auto']
const medidas={auto:[2.29,.975],taxi:[1.96,.88],moto:[1.04,.4],bus:[6.04,1.28]}
const esVia=s=>s.clase>0&&s.clase<=4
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
   o.position.set(a.x,a.y,a.z)
   o.rotation.y=-a.a
   o.userData.animar(a.peaton?a.fase:t,a.v,a.frenando)
   o.updateMatrixWorld(true)
   for(const {m,grupo} of a.partes){
    if(!m.visible||!m.parent.visible)continue
    const l=grupo.lote
    l.setMatrixAt(l.count++,m.matrixWorld)
   }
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
   const q={x:l.x,z:l.z,c,s,a,b}
   for(let i=Math.floor((l.x-rx)/24);i<=Math.floor((l.x+rx)/24);i++)
   for(let j=Math.floor((l.z-rz)/24);j<=Math.floor((l.z+rz)/24);j++)agregar(q,i*10000+j)
  }
  for(const [,x,z] of red.uniones?.get(k)||[]){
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
   if(Math.abs(u*q.c-v*q.s)<q.a&&Math.abs(u*q.s+v*q.c)<q.b)return false
  }
  return true
 }
 return {libre,limpiar(){if(recibidas.size>52){indice.clear();recibidas.clear()}}}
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
    if(s.clase>=1&&s.l>4.8&&s.an>2.75)candidatos.push(s)
    if(s.l>13&&d<176&&!(s.flags&4)&&s.an<=15)sendas.push(s)
   }
  })
 }

 function carril(c,s){
  if(!(s.flags&1))return Math.min(2.32,s.an*.244)
  return s.an>=5.87?c.carril*Math.min(3.34,s.an*.5-1.703):0
 }
 function proximo(c){
  const s=c.s,fin=c.dir===1?s.b:s.a
  let mejor=-Infinity,t=null,dir=1,cruces=0,cruce=0
  for(const v of fin.salidas){
   if(!esVia(v)||v===s)continue
   const f=fin===v.a?1:-1
   cruces++
   cruce=Math.max(cruce,v.an)
   if((f===-1&&(v.flags&1))||v.an<c.ancho*2+.41)continue
   const recto=c.dir*f*(s.dx*v.dx+s.dz*v.dz)
   if(recto<-.78)continue
   const peso=recto*1.6+v.clase*.13+(s.nombre&&s.nombre===v.nombre?.3:0)+azar()*.9
   if(peso>mejor){mejor=peso;t=v;dir=f}
  }
  c.prox=t;c.sentido=dir
  c.espera=0;c.semaforo=false;c.parada=0
  if(!t)return
  if(cruces>1&&!(s.flags&4)){
   for(const [tipo,x,z] of red.uniones?.get(clave(fin.x,fin.z))||[]){
    if(tipo==='luz'&&(x-fin.x)**2+(z-fin.z)**2<100){c.semaforo=true;break}
   }
   c.parada=cruce*.5+c.largo+1
   // No se ordena un frenazo si el vehículo ya entró en el cruce.
   if(s.l-c.l<c.parada+1.25)c.parada=0
   if(c.parada&&!c.semaforo)c.espera=(t.flags&4)?.68:s.clase>=4?.34:1.06
  }
  const lado=carril(c,t)
  c.ox1=(-s.dz*c.dir*c.lado-t.dz*dir*lado)*.5
  c.oz1=(s.dx*c.dir*c.lado+t.dx*dir*lado)*.5
 }
 function situar(c,dt){
  const s=c.s,dir=c.dir,u=dir>0?c.l:s.l-c.l
  const longitud=Math.min(s.l*.5,5.5)
  const a=Math.max(0,1-c.l/longitud),b=c.prox?Math.max(0,1-(s.l-c.l)/longitud):0
  const lado=c.lado+c.desvio
  c.x=s.a.x+s.dx*u-s.dz*dir*lado*(1-a-b)+a*c.ox0+b*c.ox1
  c.z=s.a.z+s.dz*u+s.dx*dir*lado*(1-a-b)+a*c.oz0+b*c.oz1
  const r=rumbo(s,dir)
  const hacia=r+(b>0?angular(r,rumbo(c.prox,c.sentido))*b*.5:0)
  c.a=dt>0?c.a+angular(c.a,hacia)*(1-Math.exp(-11*dt)):hacia
  c.fx=Math.sin(c.a);c.fz=-Math.cos(c.a)
  c.y=altura(c.x,c.z)+.03
 }
 function salir(c,s,l,dir,p){
  if(!s||s.clase<1||s.clase>4||s.an<c.ancho*2+.48||s.l<4.5)return false
  if(c.tipo==='bus'&&(s.clase<3||s.an<5.8||s.l<14))return false
  c.s=s;c.dir=s.flags&1?1:dir;c.l=c.dir>0?l:s.l-l;c.lado=carril(c,s)
  c.desvio=0
  c.ox0=c.ox1=-s.dz*c.dir*c.lado
  c.oz0=c.oz1=s.dx*c.dir*c.lado
  proximo(c)
  if(!c.prox)return false
  situar(c,0)
  const d=distancia2(c,p)
  if(d<(12+c.largo)**2||d>272**2)return false
  for(const o of autos)if(o.activo&&o!==c&&distancia2(o,c)<(c.largo+o.largo+6.2)**2)return false
  if(!huellas.libre(c.x,c.z)||red.agua(c.x,c.z))return false
  c.v=3.4+azar()*3.8;c.activo=true;c.inmovil=0;c.frenando=false;c.control=0
  return true
 }
 function colocarAuto(c,p,inicio){
  const fx=Math.sin(p.a),fz=-Math.cos(p.a)
  if(inicio&&c.i<6){
   // Anclas escalonadas delante de la cámara, ajustadas a la calzada real.
   const d=[21,44,68,95,121,151][c.i]
   for(const lat of [0,14,-14,28,-28]){
    const v=red.cerca(p.x+fx*d-fz*lat,p.z+fz*d+fx*lat,2,48)
    if(v&&salir(c,v.s,limite(v.l,.5,v.s.l-.5),c.i%2===0?1:-1,p))return
   }
  }
  for(let i=0;i<38&&candidatos.length;i++){
   const s=candidatos[Math.floor(azar()*candidatos.length)]
   const l=s.l*(.08+.84*azar())
   const x=s.a.x+s.dx*l-p.x,z=s.a.z+s.dz*l-p.z,dist=x*x+z*z
   if(!inicio&&dist<(x*fx+z*fz>0?106**2:51**2))continue
   if(s.clase<2&&i<24||dist>181**2&&i<16)continue
   if(salir(c,s,l,azar()>.5?1:-1,p))return
  }
 }
 function seguro(x,z){
  if(!huellas.libre(x,z)||red.agua(x,z))return false
  const calzada=red.cerca(x,z,1,13)
  return !calzada||calzada.d>calzada.s.an*.5+.24
 }
 function ubicarPeaton(a,p,inicio){
  for(let i=0;i<38&&sendas.length;i++){
   const s=sendas[Math.floor(azar()*sendas.length)]
   const lado=s.clase===0?0:(azar()>.5?1:-1)*(s.an*.5+.95)
   const l=3+azar()*(s.l-6),dir=azar()>.5?1:-1
   const x=s.a.x+s.dx*l-s.dz*lado,z=s.a.z+s.dz*l+s.dx*lado
   const d=(p.x-x)**2+(p.z-z)**2
   if(d<(inicio?7:52)**2||d>(i<15?91:161)**2)continue
   if(gente.some(q=>q.activo&&q!==a&&(q.x-x)**2+(q.z-z)**2<2.2**2))continue
   if(!seguro(x,z)||!seguro(x+s.dx*dir*2,z+s.dz*dir*2))continue
   a.x=x;a.z=z;a.y=altura(x,z)+.04
   a.s=s;a.l=l;a.dir=dir;a.lado=lado;a.a=rumbo(s,dir);a.v=a.ritmo
   a.activo=true;a.pausa=0;a.control=0
   return
  }
 }
 function avanzar(c,p,dt){
  const s=c.s,restante=s.l-c.l
  let meta=(s.clase===4?13.7:s.clase===3?10.9:s.clase===2?8.2:5.6)*c.ritmo
  if(c.tipo==='bus')meta*=.77
  if(s.flags&4)meta=Math.min(meta,8.45)
  if(!c.prox)meta=Math.min(meta,Math.sqrt(7*Math.max(0,restante-.65)))
  else {
   const giro=1-c.dir*c.sentido*(s.dx*c.prox.dx+s.dz*c.prox.dz)
   if(giro>.27)meta=Math.min(meta,4.1+restante*.54)
   if(c.parada){
    const rojo=c.semaforo&&((tiempo%18<9)=== (Math.abs(s.dx)>.707))
    const libre=restante-c.parada
    if(rojo||c.espera>0){
     meta=Math.min(meta,Math.sqrt(8*Math.max(0,libre)))
     if(libre<.24&&c.v<.36)c.espera-=dt
    } else c.parada=0
   }
  }
  // Un carro estacionado entre dos carriles no bloquea la avenida si
  // queda suficiente pavimento a su costado. Solo se rebasa en recta.
  let objetivo=0
  if((s.flags&1)&&s.an>6.48&&!(s.flags&4)&&c.tipo!=='bus'&&Math.abs(p.v||0)<.8&&!(p.y>2)){
   const u=(p.x-c.x)*c.fx+(p.z-c.z)*c.fz
   const h=(p.z-s.a.z)*s.dx-(p.x-s.a.x)*s.dz
   const extremo=c.carril*(s.an*.5-c.ancho-.079)
   if(u> -9&&u<28&&Math.abs(h)<s.an*.493&&Math.abs(extremo-h)>c.ancho+1.31&&Math.abs(extremo)>Math.abs(c.lado)){
    objetivo=extremo-c.lado
    if(u<13)meta=Math.min(meta,5.25)
   }
  }
  c.desvio+=limite(objetivo-c.desvio,-dt*.89,dt*.89)
  const mirar=(x,z,r,alto,largo,fx,fz,v,prioridad)=>{
   const dx=x-c.x,dz=z-c.z
   if(Math.abs(dx)>36||Math.abs(dz)>36||alto>2.4)return
   const adelante=dx*c.fx+dz*c.fz
   const alineado=c.fx*fx+c.fz*fz
   if(adelante<=0)return
   const lateral=Math.abs(dz*c.fx-dx*c.fz)
   const transversal=Math.abs(c.fx*fz-c.fz*fx)
   const ancho=r*Math.abs(alineado)+largo*transversal
   if(lateral>c.ancho+ancho+.21)return
   const margen=adelante-c.largo-largo*Math.abs(alineado)-r*transversal
   if(!prioridad&&transversal>.68&&margen>3.4&&v<.7)return
   meta=Math.min(meta,Math.max(0,(margen-1.52)*.89))
  }
  for(const o of autos)if(o!==c&&o.activo)mirar(o.x,o.z,o.ancho,0,o.largo,o.fx,o.fz,o.v,o.i<c.i)
  const pie=p.tipo==='pie'||p.tipo==='peaton'
  mirar(p.x,p.z,pie?.38:1.1,p.y||0,pie?.38:p.tipo==='bus'?6:2.39,Math.sin(p.a),-Math.cos(p.a),Math.abs(p.v||0),true)
  c.frenando=meta<c.v-.35||c.v<.27
  c.v+=limite(meta-c.v,-dt*8.7,dt*2.87)
  c.inmovil=c.v<.24?c.inmovil+dt:0
  // Paso limitado al espacio disponible para evitar alcanzar al de delante.
  c.l+=Math.min(c.v*dt,meta>0?Math.max(meta*dt*1.5,.019):0)
  while(c.l>=c.s.l){
   if(!c.prox){c.activo=false;return}
   c.l-=c.s.l;c.s=c.prox;c.dir=c.sentido
   c.lado=carril(c,c.s);c.desvio=0;c.ox0=c.ox1;c.oz0=c.oz1
   proximo(c)
  }
  situar(c,dt)
  c.control-=dt
  if(c.control<=0){
   c.control=.124
   if(!huellas.libre(c.x,c.z)||red.agua(c.x,c.z)||c.inmovil>15&&distancia2(c,p)>53**2)c.activo=false
  }
 }
 function caminar(a,p,dt){
  const s=a.s, paso=a.dir*a.ritmo*dt
  a.a+=angular(a.a,rumbo(s,a.dir))*(1-Math.exp(-7*dt))
  if(a.pausa>0){a.pausa-=dt;a.v=0;return}
  const x=a.x+paso*s.dx,z=a.z+paso*s.dz
  a.control-=dt
  if(a.l+paso<2.2||a.l+paso>s.l-2.2||
   a.control<=0&&!seguro(x+a.dir*s.dx*.53,z+a.dir*s.dz*.53)){
   a.dir*=-1;a.pausa=.55+azar();a.v=0;return
  }
  if(a.control<=0)a.control=.21
  if((x-p.x)**2+(z-p.z)**2<1.6&&!(p.y>2)){
   a.v=0;a.pausa=.2;return
  }
  a.v=a.ritmo;a.l+=paso;a.x=x;a.z=z;a.fase+=dt*a.v*4.41
 }
 function actualizar(dt,p){
  dt=limite(dt,0,.115)
  tiempo+=dt
  const inicio=!origen||distancia2(origen,p)>99**2
  if(!origen)origen={x:0,z:0}
  origen.x=p.x;origen.z=p.z
  if(!centro||distancia2(centro,p)>58**2)catalogo(p)
  if(inicio)for(const a of todos)a.activo=false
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
  for(const c of autos)if(c.activo&&toca(c,x,z,r))return true
  return false
 }
 return {actualizar,choque,gente,autos}
}
