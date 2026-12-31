import {pintarCanchaVilla} from './parqueVillaSantos.js'
// Usos del suelo, piscinas y superficies deportivas de OpenStreetMap.
// Se trazan en la textura del suelo, sin mallas ni llamadas de dibujo adicionales.
export function indiceSuelos(registros){
 const indice=new Map
 for(const [osm,tipo,p,ejes] of registros){
  let a=Infinity,b=Infinity,c=-Infinity,d=-Infinity
  for(let i=0;i<p.length;i+=2){
   const x=p[i]*=.1,z=p[i+1]*=.1
   a=Math.min(a,x);b=Math.min(b,z);c=Math.max(c,x);d=Math.max(d,z)
  }
  const zona={osm,tipo,p,ejes}
  for(let i=Math.floor(a/256);i<=Math.floor(c/256);i++)
  for(let j=Math.floor(b/256);j<=Math.floor(d/256);j++){
   const k=i*1000+j
   if(!indice.has(k))indice.set(k,[])
   indice.get(k).push(zona)
  }
 }
 for(const zonas of indice.values())zonas.sort((a,b)=>a.tipo-b.tipo)
 return indice
}
const color=['','#b6a58f','#bcb4a7','#aaa59f','#b39874','#a3a09b','#bfad90','#bdbdb1','#8a8b89','#45989f','#549255','#648a76','#b06b52','#708a7b']
export function pintarSuelos(g,zonas,detalle,encima,trazar){
 if(!zonas)return
 for(const {osm,tipo,p,ejes} of zonas){
  if((tipo>=8)!==encima)continue
  if(osm===680648928){pintarCanchaVilla(g);continue}
  g.fillStyle=color[tipo];g.beginPath();trazar(g,p);g.fill()
  if(tipo===9){
   if(detalle&&osm===967883204){
    // Dos tonos documentados en las fotos 27 y 28 de Brisas del Mar.
    g.save();g.clip();g.translate(p[0],p[1]);g.rotate(-.599684)
    for(let i=0;i<12;i++)for(let j=0;j<9;j++){
     g.fillStyle=(i+j)%2?'#5eb8c4':'#3b8faf'
     g.fillRect(i,j*1.04,1.02,1.07)
    }
    g.restore()
   }
   g.strokeStyle='#dfd5b9';g.lineWidth=.58;g.stroke()
   continue
  }
  if(!ejes||!detalle)continue
  const [x,z,w,d,r]=ejes
  g.save();g.clip();g.translate(x/10,z/10);g.rotate(-r*.0001)
  const a=w*.05,b=d*.05
  g.lineWidth=.16;g.strokeStyle='#f2f0dc'
  if(tipo===8){
   // Distribución orientativa de plazas dentro de aparcamientos regulares.
   if(a>7&&b>9){
    g.beginPath()
    for(const s of [-1,1])for(let i=-b+.9;i<b-.45;i+=2.6){
     g.moveTo((a-.5)*s,i);g.lineTo((a-5)*s,i)
    }
    g.stroke()
   }
   g.restore();continue
  }
  const u=a*.9,v=b*.91,radio=Math.min(u*.2,9.15)
  if(tipo===10){
   g.fillStyle='#e0f69220'
   for(let i=0;i<12;i+=2)g.fillRect(-u,-v+i*v/6,2*u,v/6)
  }
  g.strokeRect(-u,-v,2*u,2*v)
  g.beginPath();g.moveTo(-u,0);g.lineTo(u,0);g.stroke()
  if(tipo===11){
   g.strokeRect(-u*.74,-v,.74*2*u,2*v)
   g.strokeRect(-u*.74,-v*.54,.74*2*u,v*1.08)
   g.beginPath();g.moveTo(0,-v*.54);g.lineTo(0,v*.54);g.stroke()
  }else{
   g.beginPath();g.arc(0,0,radio,0,Math.PI*2);g.stroke()
   for(const s of [-1,1]){
    const ancho=tipo===10?.59*u:.32*u
    g.strokeRect(-ancho,v*s,ancho*2,-s*v*(tipo===10?.29:.4))
    if(tipo===10)g.strokeRect(-.275*u,v*s,.55*u,-s*.11*v)
   }
  }
  g.restore()
 }
}
