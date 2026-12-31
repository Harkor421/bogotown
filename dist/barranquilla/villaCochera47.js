// Etapas del mismo portón en dos de las casas del pasaje de la 47.
// Alzado 841777647, interior 841777660, desde el patio 841777635.
const cal=0xeeeae5,techo=0xece5e0,gris=0x888789,riel=0xb1aba6
export function cochera47(d,x,suelo,arriba){
 const u=arriba?-.357:-.17,F=arriba?.843:1.115
 const b=(a,y,z,w,h,f,c)=>d.caja(x+a,suelo+y,z,w,h,f,0,c)
 const v=(a,y,z,r,t,s,h,c)=>d.viga(x+a,suelo+y,z,x+r,suelo+t,s,h,c)
 // Muros de retorno, el vano y su dintel. Se conserva la losa del piso alto.
 const H=arriba?2.623:2.821,z=arriba?-.123:-1.273
 b(0,-.554,1.236,2.536,1.074,5.753,0x755438)
 b(0,H+.156,1.236,2.583,.312,5.755,techo)
 b(0,2.733,3.886,2.661,.73,.356,cal)
 for(const s of [-1,1]){
  b(s*1.246,1.261,1.266,.158,3.358,5.794,s<0?0xe4dcd6:0xe9e0dc)
  b(s*1.164,.034,1.263,.034,.076,5.795,0x968379)
  b(s*1.219,1.167,4.044,.096,2.411,.188,cal)
 }
 const c=arriba?.383:.189,t=arriba?.325:z+.49
 b((c-1.182)/2,1.247,z-.041,c+1.19,3.196,.081,0xe9deda)
 b(.76,1.077,z-.676,1.287,2.725,.104,0x473c41)
 b(.776,.043,z-.288,.962,.147,.691,0x776a62)
 b(.39,1.095,z-.304,.115,2.29,.693,0x352e2b)
 b(.84,1.137,z-.51,.696,2.227,.032,0x393440)
 b((c+1.164)/2,.015,(z+t)/2,1.165-c,.21,t-z+.12,0xaa988a)
 const m=Math.atan2(z-t,1.164-c),L=Math.hypot(1.164-c,t-z)
 for(const s of [-1,1])b(s===1?1.139:c+.022,1.153,s===1?t:z,.063,2.168,.098,0xd4c9bd)
 d.caja(x+(c+1.164)/2,suelo+2.482,(z+t)/2,L+.057,.592,.131,m,0xe9e0dc)
 // Cerámica en tonos de arcilla. Todas las baldosas comparten una matriz.
 b(0,-.013,(z+4.123)/2,2.34,.023,4.123-z,0x91816a)
 if(d.detalle){
  d.planta('Baldosas garaje 47 '+(arriba?1:0),x,suelo,z,0,1,caja=>{
   const f=(4.123-z)/(arriba?15:19)
   for(let i=0;i<8;i++)for(let j=0;j<(arriba?15:19);j++){
    const tono=[0xa84523,0xa14d2c,0xb04b1c,0xb26537,0x983b1c,0x9c4426,0xb87841]
    caja(-1.168+(i+.5)*.292,-.003,(j+.5)*f,.283,.022,f-.009,tono[(31*i+j*53+i*j)%7])
   }
  })
 }else b(0,-.004,(z+4.123)/2,2.33,.021,4.12-z,0xa35432)
 // Hojas articuladas con refuerzos transversales por ambas caras.
 for(let j=0;j<4;j++){
  const a=.047+(j+.5)*.567
  function paño(dx,dy,dz,w,h,f,col){
   if(arriba)b(dx,2.337-dz,4.102-a-dy,w,f,h,col)
   else b(dx,a+dy,3.968-dz,w,h,f,col)
  }
  paño(0,0,0,2.301,.56,.058,0xe3e0db)
  paño(0,.271,.059,2.304,.031,.057,riel)
  if(d.detalle){
   for(let i=-1;i<=1;i++)for(const s of [-1,1]){
    paño(i*.762,0,s*.037,.677,.368,.028,s>0?0xd1cec7:0xd8d8d5)
    paño(i*.762,0,s*.052,.61,.281,.023,0xeeece7)
   }
   for(let i=0;i<4;i++){
    const r=(i-1.5)*.756
    paño(r,0,.081,.041,.561,.043,0xb7b5ac)
    paño(r,.255,.102,.067,.091,.022,0xa59f96)
   }
  }
 }
 if(!arriba){
  b(0,2.345,3.996,2.316,.049,.037,0xfff9dc)
  b(0,.027,3.983,2.304,.037,.057,0xfff9dc)
 }
 if(!d.detalle){
  b(u,arriba?2.477:2.381,F,.384,.212,.326,0x343538)
  return
 }
 // Carriles, cuatro codos cortos y escuadras de anclaje.
 for(const s of [-1,1]){
  const p=s*1.121
  b(p,1.072,3.847,.04,2.148,.053,riel)
  b(p,2.356,2.492,.052,.062,2.369,gris)
  let y=2.14,w=3.847
  for(let i=1;i<=5;i++){
   const h=2.14+.216*Math.sin(i*Math.PI/10),a=3.631+.216*Math.cos(i*Math.PI/10)
   v(p,y,w,p,h,a,.024,riel);y=h;w=a
  }
  v(p,2.362,1.31,s*1.168,H,1.121,.013,gris)
  b(p,2.393,1.301,.109,.023,.067,riel)
 }
 b(u,2.473,(F+3.924)/2,.048,.055,3.924-F,0x4c4d50)
 b(u,2.48,3.803,.083,.078,.122,gris)
 b(u,2.269,3.807,.011,.386,.014,0x813f2f)
 b(u,2.077,3.807,.072,.038,.05,0x823525)
 const motor=arriba?2.477:2.381
 b(u,motor,F,.384,.212,.326,0x343538)
 b(u,motor-.087,F,.391,.067,.307,0x807e74)
 b(u,motor,F-.176,.34,.142,.027,0x263f59)
 for(const s of [-1,1]){
  b(u+s*.127,(motor+H)/2,F,.026,H-motor,.032,gris)
  b(u+s*.127,H-.014,F,.058,.024,.322,0x573d33)
 }
 for(let j=0;j<5;j++)b(u+.197,motor+.045-.018*j,F,.008,.011,.148,0x99948b)
 v(u+.126,motor+.027,F,u+.39,H-.217,F-.159,.01,0x292628)
 v(u+.39,H-.217,F-.159,u+.483,H,F-.153,.01,0x292628)
 // Placas, tablero y recipiente que se ven en la vista hacia la puerta.
 b(-1.151,2.096,2.174,.066,.234,.226,cal)
 b(-1.113,2.082,2.174,.023,.062,.038,0xc59c5f)
 b(-1.159,1.832,2.331,.035,.106,.076,0xc3b8a8)
 b(1.15,.704,3.635,.037,.128,.084,0xb7a690)
 b(-.13,1.692,z+.025,.085,.12,.029,cal)
 b(-.911,.318,z+.063,.399,.635,.063,0x81624a)
 b(-1.093,.444,.139,.084,.889,.55,0xb7a087)
 d.tronco(x-1.061,suelo+.114,z+.253,.109,.106,.216,cal)
}

const eje=[-3464.9,-825.4,-2.023796]
export const vistas47=[
 ['pasaje','Casa central del pasaje',-4.41626,1.96581,8.93293,.50234,-.19641,73.40999],
 ['garaje','Desde las baldosas',3.25588,1.87977,-.44167,3.87087,.13107,78.22006],
 ['abierto','Portón levantado',-5.15089,1.29112,7.14036,.26006,.01857,47.42826]
].map(([vista,nombre,u,h,v,a,inclinacion,campo])=>{
 const [x,z,g]=eje
 return {vista,nombre,origen:[x,z],rumbo:a-g,inclinacion,campo,encuadre:Math.tan(campo*Math.PI/360),
  ojo:[x+u*Math.cos(g)+v*Math.sin(g),h,z-u*Math.sin(g)+v*Math.cos(g)]}
})
