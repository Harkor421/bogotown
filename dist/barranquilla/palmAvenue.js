// Palm Avenue, calle 99. Fuente y límites en source/barranquilla/norte/palmAvenue.md.
const {sin,cos}=Math
const torres=[[-2888.1,-1858.8,-.25,32.3,11.6],[-2944.7,-1863.8,0,38.2,14.1]]
const entrada=[-2879.3893641,-1823.8595865,.9942507658]
const pares=[-1,1],salmon=0xd18a65,tierra=0xa75b43,coral=0xc47754,canto=0xd99b77
const arena=0xe8c5a2,cal=0xf8edd8,perfil=0xb7b7ac,pizarra=0x383a39,hierro=0x54443c
const vidrio=[0x516a79,0x77969b,0x5b797e,0x6b868f,0x3b5963,0x476579,0x698695]
const caja=d=>(x,y,z,w,h,f,c,a=0)=>d.caja(x,y,z,w,h,f,a,c)
function torre(d,p,j){
 const [X,Z,a,w,f]=p
 d.orientar(X,Z,a)
 const b=caja(d),alta=d.detalle
 const frente=f/2,alto=3.04,inicio=4.15,techo=inicio+20*alto
 // El núcleo se eleva por encima del peto. Los paños son independientes
 // para conservar las sombras en las cuatro ranuras de cada cara larga.
 b(0,techo*.5,0,w-.31,techo,f-2.92,tierra)
 b(0,(techo+1.13)*.5,0,w*.112,techo+1.13,f,salmon)
 b(0,techo+1.18,0,w*.112+.21,.16,f+.17,canto)
 b(0,techo-.12,0,w-.12,.29,f-.18,arena)
 b(0,.72,0,w-.29,5.41,f-.59,coral)
 for(const s of pares){
  b(w*.185*s,techo*.5,0,w*.192,techo,f-.94,salmon)
  b(w*.414*s,techo*.5,0,w*.172,techo,f-.34,salmon)
  b((w*.5-.31)*s,techo*.5,0,.64,techo,f-.55,tierra)
  b((w*.5-.31)*s,techo*.5,0,.71,techo,f*.277,coral)
  b((w*.5-.3)*s,techo+.22,0,.21,.62,f-.29,coral)
  for(const r of pares){
   b(w*.275*s,techo+.16,r*(frente-.4),w*.433,.54,.22,coral)
   b(w*.275*s,techo+.47,r*(frente-.4),w*.434,.085,.31,canto)
   // Zócalo de la torre con ventanal a cada lado del núcleo.
   b(w*.232*s,1.41,r*(frente-.03),w*.298,4.55,.19,arena)
   b(w*.232*s,1.93,r*(frente+.073),w*.257,3.26,.13,vidrio[4])
   b(w*.232*s,3.82,r*frente,w*.311,.247,1.4,cal)
   if(alta)for(let i=-2;i<=2;i++)
    b(w*(.232+i*.044)*s,1.93,r*(frente+.16),.064,3.37,.09,perfil)
  }
 }
 // Ventanas cortas con alféizares, sin una cinta continua de vidrio.
 // La variación se mantiene estable entre detalle medio y próximo.
 function ventana(x,y,z,an,h,r,t){
  b(x,y,z,an,h,.126,vidrio[t%vidrio.length])
  if(!alta)return
  b(x,y-h*.5-.034,z+r*.047,an+.14,.084,.223,arena)
  if(y<26&&an>1.75)for(const m of [-1,1])
   b(x+m*an*.165,y,z+r*.074,.051,h,.059,perfil)
 }
 for(let k=0;k<20;k++){
  const y=inicio+k*alto
  for(const s of pares){
   // Ventana de la caja de escalera sobre el lado corto.
   b(s*(w*.5+.064),y+1.53,0,.12,1.1,f*.164,vidrio[(k+j+1)%7])
   if(alta)b(s*(w*.5+.094),y+.919,0,.27,.092,f*.183,arena)
   for(const r of pares){
    const t=(k*5+(r+1)*2+s+4*j+7)%7
    ventana(s*w*.023,y+1.58,r*frente,w*.024,.81,r,t)
    ventana(s*w*.415,y+1.57,r*(frente-.17),w*.11,1.13,r,t+1)
    for(const m of pares)ventana(s*w*(.185+.047*m),y+1.57,r*(frente-.47),w*.073,1.14,r,t+m+3)
    b(s*w*.0725,y+1.44,r*(frente-1.418),w*.031,1.53,.12,vidrio[4])
    b(s*w*.3045,y+1.32,r*(frente-1.417),w*.046,2.31,.114,vidrio[t])
    // Balcón angosto, retirado del plano exterior entre los machones.
    b(s*w*.3045,y+.045,r*(frente-.94),w*.049,.16,1.23,arena)
    b(s*w*.3045,y+.59,r*(frente-.362),w*.047,.88,.071,tierra)
    if(alta){
     b(s*w*.3045,y+1.084,r*(frente-.36),w*.047,.094,.12,perfil)
     b(s*w*.0725,y+.12,r*(frente-.94),w*.033,.169,.93,coral)
     if(k<6)b(s*w*.0725,y+1.09,r*(frente-.904),w*.033,.07,.51,arena)
    }
   }
  }
 }
 d.orientar()
}

function porteria(d){
 d.orientar(...entrada)
 d.adoquin(0,2.36,7.42,5.47,0xb5a694)
 const b=caja(d)
 // El portón cartografiado mide 7,40 m. La cabina queda a un lado.
 for(const s of pares){
  b(s*3.94,1.56,-.48,.46,5.58,1.12,coral)
  b(s*3.94,.29,-.46,.54,1.72,1.19,tierra)
  b(s*1.85,1.11,-.39,3.676,2.35,.132,hierro)
  b(s*1.85,2.28,-.286,3.66,.09,.117,perfil)
  if(d.detalle)for(let i=0;i<11;i++)b(s*1.85,.2+i*.183,-.31,3.646,.1,.09,0x805a41)
 }
 b(0,1.07,-.256,.106,2.54,.081,pizarra)
 b(-5.58,1.14,-1.47,2.81,4.53,3.09,arena)
 b(-5.56,1.99,.092,2.51,1.46,.14,vidrio[4])
 b(-4.163,1.99,-1.48,.12,1.46,2.52,vidrio[5])
 b(-5.56,1.21,.138,2.78,.127,.46,cal)
 b(-5.56,3.38,-1.29,3.44,.224,3.99,cal)
 b(0,4.17,-.65,8.75,1.34,3.23,arena)
 b(0,4.92,-.65,9.08,.183,3.52,cal)
 b(0,3.506,-.65,8.82,.108,3.44,tierra)
 d.panel(0,4.22,1.012,0,6.34,.95,'palm-nombre',g=>{
  g.textAlign='center';g.textBaseline='middle';g.font='bold 91px Georgia'
  g.fillStyle='#48362c';g.fillText('P A L M   A V E N U E',512,68,969)
 })
 if(d.detalle){
  for(const u of [-6.73,-5.56,-4.39])b(u,1.98,.193,.069,1.41,.08,perfil)
  b(-3.53,.64,.71,.11,1.48,.116,pizarra)
  b(-3.53,1.29,.71,.29,.42,.19,hierro)
  b(-3.53,1.35,.821,.17,.13,.061,0x799196)
  for(const u of [-2.7,0,2.7])b(u,3.447,.57,.55,.04,.166,cal)
 }
 for(const x of [-7.89,5.7]){
  b(x,.02,-.76,2.36,1.02,1.54,coral)
  b(x,.55,-.76,2.47,.12,1.67,arena)
  b(x,.67,-.76,2.26,.32,1.42,0x507434)
  d.arbol(x,-.76,x<0?8.1:6.84,'palma')
  if(d.detalle)for(let i=-2;i<=2;i++)d.esfera(x+i*.43,.928,-.31,.358,.31,.35,0x628337)
 }
 d.orientar()
}

const [x,z,a]=entrada
export const palmAvenue=[{
 id:'buena-palm-avenue',n:'Palm Avenue',dir:'Calle 99 #56-41',
 fuente:'https://noesis.uis.edu.co/server/api/core/bitstreams/51f7c9f1-c240-4e0f-a757-841b69a24a0f/content#page=23',
 x:x+14*sin(a),z:z+14*cos(a),a:-a,elevacion:-.169,radio:215,
 residenciaPropia:670850177,ocultar:torres.map(([X,Z])=>[X,Z]),
 dibujar(d){
  for(const [j,p] of torres.entries())torre(d,p,j)
  porteria(d)
 }
}]
