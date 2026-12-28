// Las seis plantas con roof:shape=gabled conservan su contorno real.
// La vía 675447188 tiene además roof:orientation=across en el PBF.
// © colaboradores de OpenStreetMap, ODbL, 26 de diciembre de 2026.
export function dosAguas(T,b,material,cubierta,tint,detalle,buffer){
 const {posiciones,normales,tintes,uv,panos,indices,variacion,colorLineal}=buffer
 const {hypot,min,max,abs,sin,cos,round}=Math
 const orientacion=b.ficha?.orientacionTecho||(b.osm===675447188?'across':'along')
 const cambio=(orientacion==='across')!==(b.w>b.d)
 const nx=cambio?sin(b.a):cos(b.a),nz=cambio?cos(b.a):-sin(b.a)
 const vertices=[],puntos=[]
 let menor=Infinity,mayor=-Infinity
 for(let j=0;j<b.huella.length;j+=2){
  const x=b.huella[j],z=b.huella[j+1],a=x-b.x,c=z-b.z
  const t=a*nx+c*nz
  menor=min(menor,t);mayor=max(mayor,t)
  vertices.push({x,z,t,u:c*nx-a*nz})
  puntos.push(new T.Vector2(x,z))
 }
 const ancho=(mayor-menor)*.5,altura=min(1.85,ancho*.32)
 if(!(ancho>.01))return false
 const base=b.h+(b.y||0),centro=(mayor+menor)*.5
 // La altura es estimada. La proyección de cada vértice se conserva incluso
 // en las cinco entrantes del conjunto de casas de la vía 1274730136.
 const nivel=t=>base+max(0,altura*(1-abs(t)/ancho))
 for(const v of vertices){v.t-=centro;v.y=nivel(v.t)}
 function cruzar(a,b,t){
  const k=(t-a.t)/(b.t-a.t)
  return {x:a.x+(b.x-a.x)*k,z:a.z+(b.z-a.z)*k,u:a.u+(b.u-a.u)*k,t,y:nivel(t)}
 }
 function cortar(poligono,lado,t){
  const parte=[]
  let a=poligono.at(-1)
  for(const b of poligono){
   if((a.t-t)*(b.t-t)<0)parte.push(cruzar(a,b,t))
   if((b.t-t)*lado>=0)parte.push(b)
   a=b
  }
  return parte
 }
 function cara(a,b,c,id,color,muro=false){
  const x=b.x-a.x,y=b.y-a.y,z=b.z-a.z,X=c.x-a.x,Y=c.y-a.y,Z=c.z-a.z
  let i=y*Z-z*Y,j=z*X-x*Z,k=x*Y-y*X
  const d=hypot(i,j,k)
  if(d<.00001)return
  if(j<0&&!muro){const v=b;b=c;c=v;i=-i;j=-j;k=-k}
  const m=posiciones.length/3,q=colorLineal(color),s=127/d
  for(const v of [a,b,c]){
   posiciones.push(v.x,v.y,v.z)
   normales.push(round(i*s),round(j*s),round(k*s))
   tintes.push(round(q.r),round(q.g),round(q.b))
   panos.push(id,variacion)
   if(muro)uv.push(0,0)
   else uv.push(v.u/7,abs(v.t)*hypot(1,altura/ancho)/6)
  }
  indices.push(m,m+1,m+2)
 }
 function pieza(p,mat,col){
  for(let k=2;k<p.length;k++)cara(p[0],p[k-1],p[k],mat,col)
 }
 // Salón de Brisas del Mar. Cuatro faldones en el cuerpo principal y
 // encuentro de las dos limahoyas en el ala trasera de la planta OSM.
 if(b.osm===674258132&&vertices.length===8){
  const v=vertices.map(p=>({...p,y:base}))
  const X=v[1].x-v[0].x,Z=v[1].z-v[0].z,L=hypot(X,Z)
  for(const [u,d,h] of [[6.8,-7.1,2.19],[17.7,-7.1,2.19],[12.3,-14.1,1.69],[12.3,-9.1,1.93]]){
   const x=v[0].x+(u*X-d*Z)/L,z=v[0].z+(u*Z+d*X)/L
   v.push({x,z,y:base+h,u:(z-b.z)*nx-(x-b.x)*nz,t:(x-b.x)*nx+(z-b.z)*nz-centro})
  }
  for(const [i,j,k] of [[0,1,9],[0,9,8],[1,2,9],[2,3,9],[3,4,10],[3,10,11],[3,11,9],
                         [4,5,10],[5,6,10],[6,11,10],[6,8,11],[6,7,8],[7,0,8],[8,9,11]]){
   cara(v[i],v[j],v[k],material,cubierta)
  }
  return true
 }
 // Triangular antes de dividir permite varias intersecciones con la cumbrera.
 const triangulos=T.ShapeUtils.triangulateShape(puntos,[])
 if(!triangulos.length)return false
 for(const trio of triangulos){
  const v=trio.map(i=>vertices[i])
  for(const lado of [-1,1]){
   const p=cortar(v,lado,0)
   if(p.length<3)continue
   if(detalle){
    const t=lado*.089
    pieza(cortar(p,lado,t),material,cubierta)
    pieza(cortar(p,-lado,t),0,cubierta)
   }else pieza(p,material,cubierta)
  }
 }
 // Testeros y retornos en cada tramo del perímetro, incluidos los entrantes.
 function cerrar(a,b){
  const A={...a,y:base},B={...b,y:base}
  cara(A,B,b,0,tint,true)
  cara(A,b,a,0,tint,true)
 }
 for(let j=0;j<vertices.length;j++){
  const a=vertices[j],b=vertices[(j+1)%vertices.length]
  if(a.t*b.t<0){const m=cruzar(a,b,0);cerrar(a,m);cerrar(m,b)}
  else cerrar(a,b)
 }
 return true
}
