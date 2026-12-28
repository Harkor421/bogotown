// La geometría se agrupa con el mobiliario de la celda y usa su shader de luces.
// Instalar una vez, después de que se haya clasificado la red del mapa.
import {cruces} from './transitoDatos.js'
const {floor,hypot,min,max,abs}=Math
const clave=(x,z)=>floor(x/256)*1000+floor(z/256)
function agregar(m,k,q){
 if(!m.has(k))m.set(k,[])
 m.get(k).push(q)
}
export function prepararTransito(red){
 if(red.transito)return red.transito
 const celdas=new Map(),semaforizados=new Set()
 // Conservamos en base.luces la instantánea original. El tráfico solo debe
 // detenerse ante nodos de control activo, nunca ante una baliza preventiva.
 for(const [k,v] of red.uniones){
  const a=v.filter(q=>q[0]!=='luz')
  if(a.length!==v.length)red.uniones.set(k,a)
 }
 for(const [X,Z,tipo,...accesos] of cruces){
  const x=X*.1,z=Z*.1
  if(tipo!==2){
   agregar(red.uniones,clave(x,z),['luz',x,z])
   semaforizados.add(X*1e6+Z)
  }
  for(const id of accesos){
   const s=red.segmentos[abs(id)-1]
   if(!s)continue
   const signo=id>0?1:-1,dx=signo*s.dx,dz=signo*s.dz
   const lateral=s.an*.5+.79,retiro=min(8.5,max(5.1,s.an*.5+3))
   const k=clave(x-dx*retiro-dz*lateral,z-dz*retiro+dx*lateral)
   agregar(celdas,k,{x,z,dx,dz,tipo,id,s,lateral,retiro})
  }
 }
 return red.transito={celdas,semaforizados}
}

// La placa mira al vehículo entrante. El eje horizontal va desde el poste
// derecho hasta el centro del carril. Las alturas de caja se miden desde la base.
function cabina(m,led,x,z,dx,dz,y,factor,modo){
 const ux=dz,uz=-dx,eje=abs(dx)<abs(dz)?0:255
 const w=factor
 function pieza(v,h,l,a,b,color){
  m.caja(x-dx*v*w,y+h*w,z-dz*v*w,l*w,a*w,b*w,color,ux,uz)
 }
 pieza(0,-.707,.524,1.414,.296,0x22282c)
 pieza(.145,-.681,.479,1.359,.051,0x111618)
 for(let j=-1;j<=1;j++){
  const h=y-.442*j*w
  const color=modo===2?(j===0?0x800000:0):[0xff0000,0xffcf00,0x00ff00][j+1]+eje
  const v=.169*w
  m.barra(x-dx*v,h,z-dz*v,x-dx*(v+.044*w),h,z-dz*(v+.044*w),.187*w,.174*w,0x40494c,12)
  if(color){
   led.barra(x-dx*.21*w,h,z-dz*.21*w,x-dx*.225*w,h,z-dz*.225*w,.159*w,.001,color,12)
  }else{
   m.barra(x-dx*.21*w,h,z-dz*.21*w,x-dx*.22*w,h,z-dz*.22*w,.159*w,.001,0x15191e,10)
  }
  // Visera superior y dos aletas. No tapar el disco luminoso de frente.
  pieza(.269,-.442*j+.164,.386,.041,.252,0x232a2b)
  for(const lado of [-1,1]){
   const a=lado*.176*w,b=.251*w
   m.caja(x+ux*a-dx*b,h-.031*w,z+uz*a-dz*b,.035*w,.213*w,.168*w,0x353838,ux,uz)
  }
 }
}
function peaton(m,led,x,z,dx,dz){
 // El frente del módulo mira al andén opuesto. El peatón cruza durante
 // la fase de detención vehicular. La sincronización pertenece al juego.
 const a=x-dx*.235,b=z-dz*.235
 m.caja(a,2.07,b,.339,.916,.196,0x182327,dx,dz)
 for(const alto of [2.51,2.963])m.caja(a+dz*.066,alto,b-dx*.066,.373,.034,.337,0x202828,dx,dz)
 const eje=abs(dx)<abs(dz)?255:0
 for(const paso of [false,true]){
  const y=paso?2.254:2.706,color=(paso?0x00ff00:0xff0000)+eje
  const p=(u,h)=>[a+dx*u+dz*.123,y+h,b+dz*u-dx*.123]
  function barra(u,h,U,H,r=.017){led.barra(...p(u,h),...p(U,H),r,r,color,6)}
  const t=paso?.063:0
  barra(0,.103,0,.134,.032)
  barra(0,.075,0,-.04,.035)
  for(const lado of [-1,1]){
   barra(0,.064,lado*(.057+t*.6),paso?lado*.04:-.043)
   barra(lado*.019,-.035,lado*(.022+t),-.142)
  }
 }
 m.caja(x-dz*.156,1.035,z+dx*.156,.117,.262,.183,0xe7b62f,dz,-dx)
 m.barra(x-dz*.218,1.173,z+dx*.218,x-dz*.242,1.173,z+dx*.242,.053,.05,0x1b232a)
}
function poste(p,x,z,m,led,sombra){
 const {s,dx,dz,tipo}=p,ux=dz,uz=-dx
 const acero=0x929d9b,negro=0x263134,blanco=0xf0ebd9
 const brazo=s.an>=5.25&&tipo!==2
 const alto=brazo?6.235:3.93
 m.caja(x,.03,z,.405,.165,.405,0x777775,ux,uz)
 m.barra(x,.15,z,x,alto,z,.126,.084,acero,8)
 for(let i=0;i<6;i++)m.barra(x,.157+i*.319,z,x,.48+i*.319,z,.131-i*.002,.129-i*.002,i%2?blanco:negro,8)
 m.barra(x,alto-.094,z,x,alto+.054,z,.117,.07,negro)
 const u=.348
 for(const y of [2.69,3.58])m.barra(x,y,z,x+ux*u,y,z+uz*u,.048,.048,negro)
 cabina(m,led,x+ux*u,z+uz*u,dx,dz,3.13,.79,tipo)
 if(brazo){
  const alcance=min(5.45,max(2.31,p.lateral-(s.flags&1?s.an*.27:s.an*.21)))
  const X=x+alcance*ux,Z=z+alcance*uz
  m.barra(x,5.9,z,X+ux*.34,5.9,Z+uz*.34,.094,.066,acero,8)
  m.barra(x,5.18,z,x+ux*1.16,5.9,z+uz*1.16,.053,.044,acero)
  m.barra(X,5.57,Z,X,5.97,Z,.067,.067,negro)
  cabina(m,led,X,Z,dx,dz,5.071,1,tipo)
 }
 if(tipo===1)peaton(m,led,x,z,dx,dz)
 sombra(x,z,1.12,1.12,.112)
}
export function semaforos(k,red,libre,reservar,m,led,sombra,informar){
 const entradas=red.transito?.celdas.get(k)
 if(!entradas)return
 for(const p of entradas){
  const {x,z,dx,dz,retiro,lateral}=p
  let ubicado=false
  for(const a of [0,.62,1.28,-.24,1.89,2.45]){
   for(const r of [retiro,retiro+1.9,retiro+4,retiro-1.54,retiro+6.48,3.19,1.23,14.6,16.2,17.8]){
    const X=x-dx*r-dz*(lateral+a),Z=z-dz*r+dx*(lateral+a)
    if(!libre(X,Z,.37)||red.sectores?.bloqueo(X,Z,.21,0,'pie')||!reservar(X,Z,1.35,.37))continue
    poste(p,X,Z,m,led,sombra)
    informar?.(p,X,Z)
    ubicado=true
    break
   }
   if(ubicado)break
  }
 }
}
