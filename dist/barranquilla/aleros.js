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
