// Opción experimental separada del terreno publicado. Devuelve centímetros por nodo de 8 m.
const {abs,round,hypot}=Math
const recorte=(x,z)=>{
 const dx=x+3199,dz=z+1134
 return [-.454*dx+.891*dz,.891*dx+.454*dz]
}
const peso=x=>{
 const a=.23
 return x<=0?1:x>=1?0:x<a?1-x*x/(2*a*(1-a)):x>1-a?(1-x)**2/(2*a*(1-a)):1-(x-a*.5)/(1-a)
}
export function ajuste98(x,z){
 const [l,r]=recorte(x,z)
 const a=peso((hypot(l/1.37,r)-100)/132)
 const piscina=1-peso((hypot(x+3183,z+1328)-32)/90)
 return round(-200*a*piscina)||0
}
export function verticesCalle98(){
const filas=[]
for(let x=-3640;x<=-2760;x+=8)for(let z=-1552;z<=-712;z+=8){
 const d=ajuste98(x,z)
 if(!d)continue
 filas.push([x,z,d])
}
 return filas
}
