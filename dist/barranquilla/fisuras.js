// Detalles de superficie, sin colisión. Fotos, fechas y límites en FISURAS.md.
// Cada trazo se define en metros respecto de un eje del juego. Avance,
// desplazamiento hacia la derecha y ancho aparente en centímetros.
const casos={
 3:{
  // Av. Murillo con carrera 52, calzada occidental. 189329007, 009 y 013.
  x:1814.9,z:948.4,dx:-.32913684,dz:.94428224,
  trazos:[
   [[.18,.013,.7],[.92,0,2.3],[1.84,.006,2.2],[2.61,.004,2.7],[2.94,.01,3.7],[3.33,0,2.6],[3.92,-.01,.8]],
   [[3.19,-2.89,.6],[3.20,-2.04,1.8],[3.19,-1.20,2.2],[3.19,-.25,2.3],[3.20,0,2.5],[3.20,.64,1.8],[3.21,1.87,2.1],[3.21,2.91,.7]]
  ]
 },
 4:{
  // Boca occidental de la carrera 50B en la calle 43. 189329155 y 157.
  x:1901.5,z:1116.8,dx:.98976081,dz:.14273590,
  trazos:[
   [[-3.10,-1.29,.9],[-3.08,-.91,2.8],[-3.09,-.54,2.2],[-3.06,-.34,3.6],[-3.07,.38,2.5],[-3.04,.88,2.8],[-3.04,1.34,.7]],
   [[-3.09,-.54,1.4],[-2.78,-.50,2.9],[-2.56,-.49,3.1],[-2.45,-.53,1.8],[-2.14,-.51,3.4],[-1.89,-.51,2.2],[-1.47,-.49,.8]],
   [[-2.45,-.53,.8],[-2.38,-.29,1.8],[-2.37,-.11,1.2],[-2.25,.35,1.6],[-2.07,1.06,.7]]
  ]
 },
 5:{
  // Andén occidental de la calle 42 junto al árbol. 189329396 y 402.
  // La base está en la loseta 76 de la sección 61392, no en la calzada.
  x:1916.04378,z:1437.84011,dx:-.18356469,dz:.98300763,anden:true,
  trazos:[
   [[.034,-.63,1.5],[.016,-.48,2.3],[.049,-.37,2.8],[-.01,-.21,1.7],[.016,-.10,2.6],[-.029,.09,3.1],[-.015,.19,2.2],[-.060,.29,3.7],[-.084,.56,5.1]]
  ]
 }
}

// Borde de hormigón desgastado y núcleo oscuro con vértices compartidos al
// cambiar de dirección. Tres franjas contiguas evitan caras superpuestas.
export function fisuras(m,i,j){
 if(i!==7)return
 const q=casos[j]
 if(!q)return
 const {x,z,dx,dz,anden}=q
 const nivel=anden?.081:.004
 const borde=anden?0x998d7b:0x636266,interior=anden?0x514338:0x302f2e
 for(const [orden,linea] of q.trazos.entries()){
  const y=nivel+orden*.0013
  let anterior
  for(let k=0;k<linea.length;k++){
   const [t,d,w]=linea[k]
   const a=linea[k-1]||linea[k],b=linea[k+1]||linea[k]
   const u=b[0]-a[0],v=b[1]-a[1],r=.005*w/Math.hypot(u,v)
   const X=x+dx*t-dz*d,Z=z+dz*t+dx*d
   const nx=-(dz*u+dx*v)*r,nz=(dx*u-dz*v)*r
   const seccion=[1.92,1,-1,-1.60].map(k=>[X+k*nx,y,Z+k*nz])
   if(anterior)for(let h=0;h<3;h++)
    m.cuadro(anterior[h],seccion[h],seccion[h+1],anterior[h+1],h===1?interior:borde)
   anterior=seccion
  }
 }
}
