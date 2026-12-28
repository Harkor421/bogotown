// Límites del POT de la Alcaldía de Barranquilla, adaptados a decímetros. CC BY-SA 4.0.
// La cuadrícula de búsqueda evita recorrer el distrito completo por cada rótulo.
export function indiceBarrios(datos){
 const celdas=new Map()
 for(const [nombre,,,anillos] of datos){
  let xmin=Infinity,xmax=-Infinity,zmin=Infinity,zmax=-Infinity
  for(const p of anillos)for(let i=0;i<p.length;i+=2){
   xmin=Math.min(xmin,p[i]);xmax=Math.max(xmax,p[i])
   zmin=Math.min(zmin,p[i+1]);zmax=Math.max(zmax,p[i+1])
  }
  const barrio={nombre,anillos}
  for(let x=Math.floor(xmin/2560);x<=Math.floor(xmax/2560);x++)
  for(let z=Math.floor(zmin/2560);z<=Math.floor(zmax/2560);z++){
   const k=x*1000+z
   if(!celdas.has(k))celdas.set(k,[])
   celdas.get(k).push(barrio)
  }
 }
 return (x,z)=>{
  const posibles=celdas.get(Math.floor(x/256)*1000+Math.floor(z/256))
  if(!posibles)return
  x*=10;z*=10
  for(const b of posibles){
   let dentro=false
   for(const p of b.anillos)for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
    if((p[i+1]>z)!==(p[j+1]>z)&&x<(p[j]-p[i])*(z-p[i+1])/(p[j+1]-p[i+1])+p[i])dentro=!dentro
   }
   if(dentro)return b.nombre
  }
 }
}
