// Plantas 669864564 a 669864573. Metros del juego y orientación del lado corto.
export const central=[-3234.23,-1606.85,-.02489]
export const pistas=[[-3299.75,-1612.45,-.005403],[-3281.7,-1612.25,-.00541],
 [-3359.7,-1544.55,-.008113],[-3341.65,-1544.33,-.00811],[-3318.75,-1545.75,-.005403],
 [-3300.7,-1545.55,-.00541],[-3251,-1532.35,-.008113],[-3232.95,-1532.13,-.00811],
 [-3270.45,-1534.5,0],central]
// Las terrazas comparten los vértices del terreno, incluidas las costuras
// entre celdas. Conservar la altitud de cada centro y extender la meseta
// hasta cubrir el rectángulo de dobles y los postes. El resto es transición.
export function nivelarPistas(cota){
 const nodos=new Map()
 for(const [x,z,a] of pistas){
  const estadio=x===central[0],ancho=estadio?14:7.44,largo=estadio?20:14
  const y=cota(x,z),c=Math.cos(a),s=Math.sin(a)
  for(let X=2*Math.floor((x-ancho-8)/2);X<=x+ancho+8;X+=2)
  for(let Z=2*Math.floor((z-largo-8)/2);Z<=z+largo+8;Z+=2){
   const u=Math.abs((X-x)*c-(Z-z)*s)-ancho,v=Math.abs((X-x)*s+(Z-z)*c)-largo
   if(Math.max(u,v)>=8)continue
   const k=X*100000+Z
   if(nodos.get(k)?.fijo)continue
   const fijo=u<=0&&v<=0
   nodos.set(k,{x:X,z:Z,y:fijo?y:cota(X,Z),fijo})
  }
 }
 // Suavizar los taludes con borde exterior fijo. Las posiciones de los
 // nodos se conservan, no se crean láminas horizontales sobre el terreno.
 for(let i=0;i<20;i++){
  for(const [k,b] of nodos)if(!b.fijo){
   const {x,z}=b
   b.proxima=((nodos.get(k+2)?.y??cota(x,z+2))+(nodos.get(k-2)?.y??cota(x,z-2))
    +(nodos.get(k+200000)?.y??cota(x+2,z))+(nodos.get(k-200000)?.y??cota(x-2,z)))*.25
  }
  for(const b of nodos.values())if(!b.fijo)b.y=b.proxima
 }
 return Array.from(nodos.values(),b=>[b.x,b.z,Math.round(b.y*1000)])
}
