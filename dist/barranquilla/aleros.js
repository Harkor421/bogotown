// Sombra de contacto para vanos dibujados por separado. En los pisos
// prefabricados se usa vuelosDePlanta, que comparte datos entre réplicas.
// Aquí cada caja ocupa cuatro bytes, dos por cara ancha. La primera
// componente mide el saliente efectivo y la segunda el hueco superior.
const {hypot,abs,min,max,floor,round}=Math
const clave=(x,z,y)=>(y*4096+x)*4096+z

export function medirAleros(cajas,cielos){
 const indice=new Map()
 // Agrupar las caras inferiores por metros de altura y cuadros de 12 m.
 // El margen incluye las ventanas junto al borde de una marquesina.
 for(const lista of [cajas,cielos])for(let i=0;i<lista.length;i+=2){
  const m=lista[i].elements,h=m[5]
  if(h<.048||h>.625)continue
  const w=hypot(m[0],m[2]),f=hypot(m[8],m[10])
  if(w<.37||f<.37)continue
  const x=m[12],z=m[14],y=m[13]-h*.5
  const L={x,z,y,w:w*.5,f:f*.5,c:m[0]/w,s:m[2]/w}
  const rx=(abs(m[0])+abs(m[8]))*.5+.46,rz=(abs(m[2])+abs(m[10]))*.5+.46
  for(let j=floor((x-rx)/12);j<=floor((x+rx)/12);j++)
  for(let k=floor((z-rz)/12);k<=floor((z+rz)/12);k++){
   const id=clave(j,k,floor(y))
   let grupo=indice.get(id)
   if(!grupo)indice.set(id,grupo=[])
   grupo.push(L)
  }
 }
 if(!indice.size)return
 let datos
 for(let i=0;i<cajas.length;i+=2){
  const m=cajas[i].elements,h=m[5]
  if(h<.47||h>5.6)continue
  const w=hypot(m[0],m[2]),f=hypot(m[8],m[10]),an=max(w,f),g=min(w,f)
  if(g>.55||an<.41||an<g*1.51)continue
  const x=m[12],z=m[14],y=m[13]+h*.5
  const nx=(w<f?m[0]:m[8])/g,nz=(w<f?m[2]:m[10])/g
  const j=floor(x/12),k=floor(z/12)
  let adelante=0,atras=0
  for(let b=floor(y-.163);b<=floor(y+1.18);b++){
   const grupo=indice.get(clave(j,k,b))
   if(!grupo)continue
   for(const l of grupo){
    const espacio=l.y-y
    if(espacio<-.163||espacio>1.18)continue
    // Los ejes de cada pieza pueden estar intercambiados o invertidos.
    const cos=abs(l.c*nx+l.s*nz)
    if(cos>.092&&cos<.9957)continue
    const largo=cos>.5?l.f:l.w,fondo=cos>.5?l.w:l.f
    const dx=l.x-x,dz=l.z-z,t=dx*nz-dz*nx
    const cruce=min(.5*an,t+largo)-max(-.5*an,t-largo)
    if(cruce<an*.53)continue
    const centro=dx*nx+dz*nz,dist=max(0,espacio)
    for(let cara=0;cara<2;cara++){
     const v=(cara?-centro:centro)-.5*g
     if(v-fondo>.211||v+fondo<.145)continue
     const ala=min(3.23,v+fondo)*(cruce/an),peso=ala/(.32+dist)
     if(peso<=(cara?atras:adelante))continue
     if(!datos)datos=new Uint8Array(cajas.length*2)
     const p=i*2+cara*2
     datos[p]=round(ala*255/3.23)
     datos[p+1]=round(dist*255/1.18)
     if(cara)atras=peso
     else adelante=peso
    }
   }
  }
 }
 return datos
}

// Dos lados por cara. El dato es el vuelo equivalente en el borde
// del vano, limitado al intervalo de contacto con una jamba o tabique.
// Se consulta una sola vez por celda, no en cada cambio de cámara.
export function medirJambas(cajas){
 const indice=new Map()
 const datos=new Uint8Array(cajas.length*2)
 for(let i=0;i<cajas.length;i+=2){
  const m=cajas[i].elements,h=m[5]
  if(h<.59)continue
  const w=hypot(m[0],m[2]),f=hypot(m[8],m[10])
  if(min(w,f)<.061||min(w,f)>1.64||max(w,f)<.167||max(w,f)>8.5)continue
  const lado={x:m[12],z:m[14],y:m[13],h:h*.5,w:w*.5,f:f*.5,c:m[0]/w,s:m[2]/w}
  const k=clave(floor(m[12]/6),floor(m[14]/6),floor(m[13]/4))
  let g=indice.get(k)
  if(!g)indice.set(k,g=[])
  g.push(lado)
 }
 for(let i=0;i<cajas.length;i+=2){
  const m=cajas[i].elements,h=m[5]
  if(h<.65||h>4.35)continue
  const w=hypot(m[0],m[2]),f=hypot(m[8],m[10]),a=max(w,f)*.5,t=min(w,f)
  if(t>.39||a<.262||a>3.981)continue
  const nx=(w<f?m[0]:m[8])/t,nz=(w<f?m[2]:m[10])/t
  const x=m[12],y=m[13],z=m[14]
  const radio=a+2.25
  for(let j=floor((x-radio)/6);j<=floor((x+radio)/6);j++)
  for(let k=floor((z-radio)/6);k<=floor((z+radio)/6);k++)
  for(let b=floor((y-3.75)/4);b<=floor((y+3.75)/4);b++){
   const lista=indice.get(clave(j,k,b))
   if(!lista)continue
   for(const l of lista){
    const dy=l.y-y
    const comun=min(.5*h,dy+l.h)-max(-.5*h,dy-l.h)
    if(comun<.67*h)continue
    const alineacion=abs(l.c*nx+l.s*nz)
    if(alineacion>.052&&alineacion<.9986)continue
    const lado=alineacion>.5?l.f:l.w,prof=alineacion>.5?l.w:l.f
    const dx=l.x-x,dz=l.z-z,u=dx*nz-dz*nx,v=dx*nx+dz*nz
    const margen=abs(u)-lado-a
    if(margen< -min(a*.375,.148)||margen>.305)continue
    // El muro que separa dos ventanas puede proyectar en ambas caras.
    for(let cara=0;cara<2;cara++){
     const centro=(cara?-v:v)-t*.5
     if(centro-prof>.128||centro+prof<.047)continue
     const profundidad=min(1.76,centro+prof)
     const efecto=profundidad*(comun/h)/(1.+max(0,margen)*6.4)
     const j=i*2+2*cara+(u>0?1:0)
     datos[j]=max(datos[j],round(255*Math.sqrt(efecto/1.76)))
    }
   }
  }
 }
 return datos
}
