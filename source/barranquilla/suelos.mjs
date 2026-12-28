// Recintos sin confundir los límites de uso del suelo con la huella de un edificio.
const uso={residential:1,commercial:2,retail:2,industrial:3,construction:4,brownfield:4,garages:5}
const recinto={school:6,college:6,university:6,hospital:7,clinic:7,parking:8}
const cancha={soccer:10,tennis:11,basketball:12,multi:13}
export function suelo(id,t,p,caja){
 if(t.building||p.length<8||p[0]!==p.at(-2)||p[1]!==p.at(-1))return
 const tipo=t.leisure==='swimming_pool'?9:t.leisure==='pitch'?cancha[t.sport]:recinto[t.amenity]||uso[t.landuse]
 if(!tipo)return
 let ejes
 if(tipo>=8&&tipo!==9&&p.length<360){
  const c=caja(p)
  if(c){
   let a=0
   for(let j=2;j<p.length;j+=2)a+=p[j-2]*p[j+1]-p[j]*p[j-1]
   const [x,z,w,d,r]=c
   if(w>=60&&d>=90&&Math.abs(a)>1.64*w*d)ejes=[x,z,w,d,Math.round(r*10000)]
  }
 }
 return [id,tipo,p,ejes]
}
