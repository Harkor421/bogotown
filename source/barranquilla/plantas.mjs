// Contornos para el juego. Coordenadas enteras en decímetros, incluidas las pruebas de pertenencia.
const llave=(x,z)=>Math.floor(x/640)*10000+Math.floor(z/640)
const dentro=(p,x,z)=>{
 let si=false
 for(let k=0,j=p.length-2;k<p.length;j=k,k+=2){
  if((p[k+1]>z)!==(p[j+1]>z)&&x<(p[j]-p[k])*(z-p[k+1])/(p[j+1]-p[k+1])+p[k])si=!si
 }
 return si
}
export function anillo(p){
 if(p.length<8||p[0]!==p.at(-2)||p[1]!==p.at(-1))return []
 const a=[]
 for(let i=0;i<p.length-2;i+=2)if(a.at(-2)!==p[i]||a.at(-1)!==p[i+1])a.push(p[i],p[i+1])
 if(a.length<6)return []
 let area=0
 for(let i=0,j=a.length-2;i<a.length;j=i,i+=2)area+=a[j]*a[i+1]-a[i]*a[j+1]
 if(Math.abs(area)<300)return []
 // Orden horario en x,z para normales exteriores y techos hacia +Y.
 if(area>0){
  for(let i=0,j=a.length-2;i<j;i+=2,j-=2){
   const x=a[i],z=a[i+1];a[i]=a[j];a[i+1]=a[j+1];a[j]=x;a[j+1]=z
  }
 }
 return a
}
// No usar el primer vértice como puerta. Se puntúa la vista a la calzada por la normal exterior.
function frente(p,calles){
 let mejor=Infinity,lado=0
 for(let k=0;k<p.length;k+=2){
  const j=(k+2)%p.length,dx=p[j]-p[k],dz=p[j+1]-p[k+1],l=Math.hypot(dx,dz)
  const x=p[k]+dx*.5,z=p[k+1]+dz*.5
  let costo=1800-Math.min(l,1000)*.3
  for(const s of calles.get(llave(x,z))||[]){
   const u=s.x-x,v=s.z-z,t=Math.max(0,Math.min(1,-(u*s.dx+v*s.dz)*s.inv))
   const ax=u+t*s.dx,az=v+t*s.dz,d2=ax*ax+az*az,n=az*dx-ax*dz
   if(n<=0||d2>490000||n*n<.18*d2*l*l)continue
   const d=Math.sqrt(d2)
   costo=Math.min(costo,d+90*(1-n/(d*l))+(s.clase===1?72:0)+(l<26?150:0)-Math.min(l,160)*.16)
  }
  if(costo<mejor){lado=k/2;mejor=costo}
 }
 return lado
}
const puntos=new Map,calles=new Map
function insertar(m,k,p){if(!m.has(k))m.set(k,[]);m.get(k).push(p)}
export function registrarPunto(id,t,p){
 if(!esComercio(t)||t['addr:floor']&&t['addr:floor']!=='0')return
 insertar(puntos,llave(...p),{id,giro:giro(t),n:t.name||t.brand,x:p[0],z:p[1],candidatos:[]})
}
const giro=t=>t.shop||t.amenity||t.craft||t.tourism||t.office
function esComercio(t){
 return (t.name||t.brand)&&(t.shop&&t.shop!=='vacant'||t.office||t.craft||
 ['fast_food','restaurant','bar','ice_cream','cafe','pub','bank','pharmacy','clinic','dentist','doctors','cinema','theatre','arts_centre','veterinary','hospital','marketplace'].includes(t.amenity)||
 ['hotel','hostel','museum'].includes(t.tourism))
}
export function preparar(vias,bloques){
 for(const [clase,,,flags,p] of vias){
  if(clase<1||clase>4||flags&2)continue
  for(let k=2;k<p.length;k+=2){
   const x=p[k-2],z=p[k-1],u=p[k],v=p[k+1],dx=u-x,dz=v-z
   if(!dx&&!dz)continue
   const s={x,z,dx,dz,clase,inv:1/(dx*dx+dz*dz)}
   for(let i=Math.floor((Math.min(x,u)-700)/640);i<=Math.floor((Math.max(x,u)+700)/640);i++)
   for(let j=Math.floor((Math.min(z,v)-700)/640);j<=Math.floor((Math.max(z,v)+700)/640);j++)insertar(calles,i*10000+j,s)
  }
 }
 let validos=0,irregulares=0,propios=0,asociados=0,ambiguos=0,conFrente=0
 const fichas=Object.create(null)
 for(const [,,lista] of bloques.values())for(const b of lista){
  const {id,p,t}=b
  if(!p.length)continue
  const ficha={}
  if(t){
   if(esComercio(t)){ficha.nombre=t.name||t.brand;ficha.giro=giro(t);propios++}
   if(t.height&&Number(t.height)>0)ficha.altura=Number(t.height)
   if(Number(t['building:levels'])>0)ficha.pisos=Number(t['building:levels'])
   if(t['building:material'])ficha.material=t['building:material']
   if(t['building:colour'])ficha.color=t['building:colour']
   if(t['roof:colour'])ficha.colorTecho=t['roof:colour']
   if(t['roof:shape'])ficha.techo=t['roof:shape']
   if(Object.keys(ficha).length)fichas[id]=ficha
  }
  b.frente=frente(p,calles)
  validos++
  if(p.length!==8)irregulares++
  let x=Infinity,z=Infinity,u=-Infinity,v=-Infinity
  for(let k=0;k<p.length;k+=2){
   x=Math.min(x,p[k]);u=Math.max(u,p[k]);z=Math.min(z,p[k+1]);v=Math.max(v,p[k+1])
  }
  for(let i=Math.floor(x/640);i<=Math.floor(u/640);i++)for(let j=Math.floor(z/640);j<=Math.floor(v/640);j++){
   for(const q of puntos.get(i*10000+j)||[])if(q.x>x&&q.x<u&&q.z>z&&q.z<v&&dentro(p,q.x,q.z)){
    q.candidatos.push(b)
    b.nodos=(b.nodos||0)+1
   }
  }
 }
 // No asignar el nombre de un local a todo un centro o a una torre.
 for(const lista of puntos.values())for(const q of lista){
  if(!q.candidatos.length)continue
  const [b]=q.candidatos
  if(q.candidatos.length>1||b.nodos>1){ambiguos++;continue}
  const f=fichas[b.id]||{}
  if(b[2]*b[3]>95000||b[5]>18||b.t?.name||b.t?.brand||
     ['apartments','university','school','church','industrial'].includes(b.t?.building))continue
  f.nombre=q.n;f.giro=q.giro;f.nodo=-q.id;fichas[b.id]=f;asociados++
 }
 for(const f of Object.values(fichas))if(f.nombre)conFrente++
 console.log({validos,irregulares,propios,asociados,ambiguos,conFrente})
 return fichas
}
// El mismo orden por celda que casas*.bin. Los índices evitan recorrer o
// triangular la ciudad entera en cada arranque, especialmente en teléfonos.
export function empaquetar(registros){
 let bytes=0
 for(const [,,lista] of registros){
  bytes+=4
  for(const b of lista)bytes+=8+2*b.p.length
 }
 const buf=Buffer.alloc(bytes)
 let k=0
 for(const [i,j,lista] of registros){
  buf.writeInt8(i,k++);buf.writeInt8(j,k++);k=buf.writeUInt16LE(lista.length,k)
  for(const b of lista){
   k=buf.writeUInt32LE(b.id,k)
   k=buf.writeUInt16LE(b.p.length/2,k)
   k=buf.writeUInt16LE(b.frente||0,k)
   for(let l=0;l<b.p.length;l+=2){
    k=buf.writeInt16LE(b.p[l]-i*2560,k)
    k=buf.writeInt16LE(b.p[l+1]-j*2560,k)
   }
  }
 }
 if(bytes!==k)throw Error('Tamaño de huellas incorrecto')
 return buf
}
