// A escala del muro se recortan las mismas ventanas del atlas para conservar
// el alineamiento con el nivel lejano. Todas las caras comparten la malla
// existente. La profundidad del vano es estimada, la planta viene del mapa.
export function vanosNorte(id,l,y,entre,n,col,tinte,plano){
 if(l<4.24||l>54||entre<2.35||entre>5.21||n<1||n>34||n*col>116)return false
 const lobby=id===22||id===23,balcon=id===28,vidrio=id===26||id===30
 if(!lobby&&!balcon&&!vidrio&&id!==24&&id!==25)return false
 // Coordenadas en píxeles dentro de la celda de 496 × 240.
 const huecos=lobby?[[54,442]]:balcon?[[22,474]]:vidrio?[[12,484]]:[[27,175],[249,463]]
 const inferior=lobby?10:balcon?22:vidrio?23:79
 const superior=lobby?214:balcon?222:vidrio?237:198
 const modulo=l/col,prof=lobby?.305:balcon?.394:vidrio?.102:.154
 const claro=id===25||id===22?0xad755a:vidrio?0x829090:0xe0dace
 function pared(x,u,v,w,h,z=0,sombra=.88){
  if(w<=0||h<=0)return
  plano(x+l*u/col,y+v*entre,z,w*modulo,0,0,0,h*entre,0,balcon&&z<0?26:id,w,h,tinte,sombra,u,v)
 }
 const base=-l*.5
 for(let p=0;p<n;p++){
  const v=p+inferior/240,h=(superior-inferior)/240
  const bajo=y+v*entre,alto=h*entre
  pared(base,0,p,col,inferior/240)
  pared(base,0,v+h,col,1-superior/240)
  let desde=0
  for(let k=0;k<col;k++)for(const [i,j] of huecos){
   const a=k+i/496,b=k+j/496,an=(b-a)*modulo,x=base+a*modulo
   pared(base,desde,v,a-desde,h)
   pared(base,a,v,b-a,h,-prof,.64)
   // Jambas, dintel y alféizar miran hacia dentro del vano.
   plano(x,bajo,0,0,0,-prof,0,alto,0,0,1,1,claro,.66)
   plano(x+an,bajo,-prof,0,0,prof,0,alto,0,0,1,1,claro,.66)
   plano(x,bajo,0,an,0,0,0,0,-prof,0,1,1,claro)
   plano(x,bajo+alto,-prof,an,0,0,0,0,prof,0,1,1,0xafa699)
   if(lobby){
    // Dos hojas batientes y tiradores alojados dentro de la entrada.
    for(const s of [-1,1]){
     const u=x+an*(.5+s*.016)
     plano(u,bajo+entre*.32,-prof+.062,.033,0,0,0,entre*.216,0,0,1,1,0xf3eee5)
     for(const q of [.32,.524])plano(u,bajo+entre*q,-prof,.033,0,0,0,0,.063,0,1,1,0xa69c88)
    }
   }
   desde=b
  }
  pared(base,desde,v,col-desde,h)
 }
 return true
}
