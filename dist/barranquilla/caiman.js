// Caimán del Río y terraza del sector gastronómico. Las unidades son metros.
// La planta sigue el polígono de OSM del mercado. En este marco el río queda
// hacia -Z y el acceso con la boca y las escaleras mira al noroeste.
const {PI,cos,sin,hypot,min,max}=Math
const hierro=0x254239,laton=0xa78250,marfil=0xf7edd9
const led=0xffd985,cemento=0xcebea4
function semilla(){
 let s=812395
 return ()=>((s=Math.imul(1664525,s)+1013904223|0)>>>0)/4294967296
}
// Teselas de color con una cinta clara que recorre todo el hocico en diagonal.
export function teselas(g){
 const azar=semilla()
 const colores=['#1b8876','#be223f','#e7aa27','#548f37','#1d728e','#eb7823',
  '#862037','#f5ebcf','#5b364c','#e68923','#a52c25','#17a6a4','#7dad44','#166435']
 g.fillStyle='#40352b';g.fillRect(0,0,1024,384)
 for(let y=0;y<384;y+=3)for(let x=0;x<1024;x+=3){
  const onda=sin(x*.031)*13+sin(x*.092)*5+sin(x*.011)*23+cos(x*.18)*3
  const d=(y-onda-54-x*.184)/19
  const n=max(0,min(13,Math.floor(7+d+azar()*.38)))
  g.fillStyle=colores[n];g.fillRect(x+azar()*.38,y,2.88,2.89)
  g.fillStyle=azar()>.56?'#fff8cd48':'#231e132e'
  g.fillRect(x,y,2+azar(),2+azar())
 }
}
export function caiman(T,o){
 const {marco}=o
 const azar=semilla()
 marco(438.3,-2550.1,.64)
 // La fachada mira al quiebre de la orilla, del lado de Puerta de Oro.
 // Seguimos el eje del mercado desde la cubierta plana hacia el hocico.
 const cara=(color,p,tipo,uv)=>o.cara(color,p.map(([x,y,z])=>[-x,y,z]),tipo,uv)
 const caja=(x,...args)=>o.caja(-x,...args)
 const suelo=(x,...args)=>o.suelo(-x,...args)
 const aviso=(i,x,...args)=>o.aviso(i,-x,...args)
 function viga(a,b,w,c,tipo){
  const eje=new T.Vector3().subVectors(new T.Vector3(...b),new T.Vector3(...a)).normalize()
  const n=new T.Vector3(0,1,0)
  if(Math.abs(eje.y)>.998)n.set(1,0,0)
  n.cross(eje).normalize()
  const m=new T.Vector3().crossVectors(eje,n)
  const vert=(p,u,v)=>[p[0]+w*(u*n.x+v*m.x)*.5,p[1]+w*(u*n.y+v*m.y)*.5,p[2]+w*(u*n.z+v*m.z)*.5]
  const g=[a,b].map(p=>[vert(p,-1,-1),vert(p,1,-1),vert(p,1,1),vert(p,-1,1)])
  for(let j=0;j<4;j++){const k=(j+1)%4;cara(c,[g[0][j],g[0][k],g[1][k],g[1][j]],tipo)}
 }
 function maceta(x,z,l,y){
  caja(x,y+.25,z,l,.5,.76,cemento)
  caja(x,y+.53,z,l-.12,.11,.64,0x516133)
  for(let i=0;i<l*5;i++){
   const u=x+(azar()-.5)*(l-.21),h=y+.65+azar()*.41,v=z+(azar()-.5)*.54
   const c=azar()>.19?[0x527039,0x6d8c31,0x316544][i%3]:[0xdd2c4a,0xffca35,0xf3f0ea][i%3]
   cara(c,[[u-.18,y+.56,v],[u+.18,y+.56,v],[u+.16,h,v+.12]])
   cara(c,[[u,y+.54,v-.14],[u,y+.53,v+.14],[u-.16,h,v+.13]])
  }
 }
 // Adoquines de acceso hasta la plaza de descanso. El borde que mira al
 // Magdalena queda tierra adentro de la baranda trazada con la línea de costa.
 o.cara(0xffffff,[[49,.106,-14],[176,.106,0],[176,.106,14],[49,.106,13]],'baldosa',[0,0,10.6,1.16,10.6,2.4,0,2.3])
 suelo(72.51,1.24,45.12,29.48,.107)
 suelo(0,2,106,28,.097)
 suelo(-4,-10.5,98,11,.099)
 caja(0,.73,-1.6,100,1.46,21.1,cemento)
 suelo(0,-1.6,100,21.1,1.48)
 // Escalinata con luminarias de huella desplazadas en filas alternas.
 for(let j=0;j<10;j++){
  const h=1.45-.132*j,x=50.28+.55*j
  caja(x,h/2,-1.61,.56,h,21.06,j%2?0xd8c4a5:0xcbb79b)
  caja(x+.247,h,-1.61,.072,.034,21.06,marfil)
  for(let i=0;i<5;i++)caja(x+.292,h-.061,-10.7+i*4+(j%2)*1.3,.028,.077,.143,led,'luz')
 }
 for(const z of [-12.21,9.01]){
  for(let j=0;j<7;j++)caja(50+j*.91,1.95-j*.21,z,.073,1.04,.076,hierro)
  viga([49.9,2.56,z],[55.71,1.18,z],.094,hierro)
 }
 // Accesos desde la avenida del Río y el extremo suroriental.
 // La altura de los peldaños y la pendiente caminable se corresponden.
 for(let j=0;j<10;j++){
  const h=1.435-.135*j,d=.274+.55*j
  caja(-50-d,h/2,2.7,.56,h,4.54,cemento)
  caja(-50-d-.258,h,2.7,.058,.024,4.54,marfil)
  caja(0,h/2,8.95+d,19.99,h,.56,cemento)
  caja(0,h,9.21+d,19.99,.024,.058,marfil)
  for(const x of [-8,-4,0,4,8])caja(x,h-.061,9.234+d,.136,.063,.021,led,'luz')
 }
 for(const z of [.43,4.97])viga([-50,2.52,z],[-55.52,1.16,z],.094,hierro)
 for(const x of [-10,10])viga([x,2.52,8.95],[x,1.16,14.46],.094,hierro)
 for(let j=0;j<=5;j++)for(const k of [-1,1]){
  caja(-50-j*1.1,2-.271*j,2.7+2.27*k,.076,1.04,.074,hierro)
  caja(10*k,2-.271*j,8.95+j*1.1,.076,1.04,.074,hierro)
 }
 // Cubierta técnica y cuatro pliegues altos visibles en los extremos.
 caja(-1.95,7.03,1.2,96.2,.41,15.64,0xd3c8b5)
 for(let i=0;i<8;i++){
  const x=-42+i*11.42
  caja(x,7.58,2,5.15,.81,2.6,0x8e8a7a)
  caja(x,8.02,2,4.41,.13,1.95,0x65737a)
  for(let j=0;j<5;j++)caja(x-2+j,8.14,2,.121,.12,2,0x9facae)
 }
 // Pérgolas con pilares en V y bandas entretejidas sobre las mesas.
 for(let k=0;k<5;k++){
  const x=-48.4+18.53*k
  for(const y of [x,x+17.85])viga([y,6.72,-4.81],[y,6.26,-13.3],.15,marfil)
  for(let j=0;j<14;j++){
   const u=x+j*1.35
   viga([u,6.81,-4.81],[u,6.38,-13.36],.09,marfil)
  }
  if(k%2===1)for(let i=0;i<7;i++){
   const z=-12.89+i*1.11
   for(let j=0;j<13;j++){
    const p=(n,f)=>[x+n*1.35,6.44+(z+12.89)*.052+.11*((n+i)%2?1:-1),z+f]
    cara(i%2?0xe64526:0xf6a11b,[p(j,0),p(j+1,0),p(j+1,.82),p(j,.82)])
   }
  }
  viga([x,6.33,-13.32],[x+17.9,6.33,-13.32],.18,marfil)
  for(const u of [x+4.33,x+13.47]){
   for(const s of [-1,1])viga([u,1.49,-11.91],[u+2.72*s,6.34,-13.34],.14,0xe5ddca)
   maceta(u,-11.14,3.72,1.48)
  }
 }
 for(let j=0;j<24;j++){
  const x=-46+j*3.86,z=j%2?-7.01:-8.71
  caja(x,1.91,z,.1,.85,.1,hierro)
  caja(x,2.38,z,1.22,.091,.87,j%3?0xb96d3c:marfil)
  for(const s of [-1,1]){
   const c=j%2===0?0xffb025:0xd42b15
   caja(x+s*.92,1.97,z,.53,.088,.49,c)
   caja(x+s*1.15,2.21,z,.072,.49,.5,c)
   for(const d of [-1,1])caja(x+s*.92,1.72,z+d*.18,.41,.43,.054,c)
  }
 }
 // El perfil aserrado continúa en el plano perpendicular a la orilla.
 const perfil=[[-16.7,7.91],[-16.63,8.53],[-16.19,9.01],[-15.53,9.28],[-14.91,9.16],
  [-14.26,8.77],[-6.52,7.97],[-3.7,9.98],[-.92,7.41],[1.17,9.32],
  [3.14,7.33],[5.13,9.03],[6.75,7.15],[8.94,8.86],[9.13,1.72],[5.9,1.53],
  [-15.86,7.04],[-16.42,7.36]]
 const frente=51.32,tras=49.46
 const punto=(i,x)=>[x,perfil[i][1],perfil[i][0]]
 const indices=T.ShapeUtils.triangulateShape(perfil.map(([u,v])=>new T.Vector2(u,v)),[])
 for(const tri of indices){
  const uv=tri.flatMap(i=>[(perfil[i][0]+17)/26.6,(perfil[i][1]-1.32)/8.91])
  cara(0xffffff,tri.map(i=>punto(i,frente)),'mosaico',uv)
  cara(0x335743,tri.map(i=>punto(i,tras)))
 }
 for(let i=0;i<perfil.length;i++){
  const j=(i+1)%perfil.length
  cara(hierro,[punto(i,frente),punto(i,tras),punto(j,tras),punto(j,frente)])
  viga(punto(i,frente),punto(j,frente),.21,hierro)
  if(i>=6&&i<=12)cara(0xb7af9a,[punto(i,tras),punto(j,tras),[42.92,perfil[j][1],perfil[j][0]],[42.92,perfil[i][1],perfil[i][0]]])
 }
 function triangulo(u,y,w,h,giro,c,tipo){
  const x=frente+.143
  const p=(a,b)=>[x,y+cos(giro)*b-sin(giro)*a,u+cos(giro)*a+sin(giro)*b]
  const v=[p(-w/2,-h*.41),p(w/2,-h*.41),p(0,h*.59)]
  cara(c,v,tipo)
  for(let i=0;i<3;i++)viga(v[i],v[(i+1)%3],min(.17,w*.12),hierro)
 }
 for(let k=0;k<6;k++){
  const u=-15.21+k*1.59,y=7.04-(u+15.86)*.253
  const a=[frente,y+.2,u-.8],b=[frente,y-.2,u+.8],c=[frente,y-1.41,u-.1]
  cara(marfil,[a,b,c]);viga(a,c,.158,hierro);viga(b,c,.158,hierro)
  for(const p of [a,b])cara(hierro,[p,c,[tras,c[1],c[2]],[tras,p[1],p[2]]])
 }
 triangulo(-3.63,8.34,2.47,1.17,0,marfil,'luz')
 for(let j=0;j<31;j++){
  const u=-13.83+j*.71,ymin=7.04-(u+15.86)*.253+.49
  const y=ymin+azar()*min(2.7,7.95-ymin)
  triangulo(u,y,.42+.26*azar(),.42+.18*azar(),azar()*PI,0xff3721,'luz')
 }
 for(let i=0;i<13;i++){
  const p=(j,r)=>[frente+.18,8.18+r*cos(2*PI*j/13),-15.51+r*sin(2*PI*j/13)]
  cara(hierro,[p(i,.37),p(i+1,.37),p(i+1,.17),p(i,.17)])
  cara(0x121f24,[p(i,.17),p(i+1,.17),p(0,0)])
 }
 for(const u of [-10.07,-4.15,2.57]){
  for(const s of [-1,1]){
   const z=u+1.45*s
   viga([50.18,1.47,u],[50.13,7.17-(z+15.86)*.253,z],.29,hierro)
  }
 }
 maceta(47,-8.21,4.48,1.48)
 // Jardineras bajas y bancos de hormigón a ambos lados del acceso.
 for(const s of [-1,1]){
  maceta(61,s*8.9,7.54,.11)
  caja(61,.385,s*8.07,7.55,.51,.67,cemento)
  caja(61,.673,s*8.07,7.76,.071,.66,0xaa6339)
 }
 // Faroles del arranque de la escalinata, junto al pasamanos.
 for(const x of [59.5,89]){
  const z=x>80?-20.4:-15.8
  caja(x,5.28,z,.19,10.41,.19,0xb4b6b1)
  caja(x,10.52,z,1.25,.17,1.23,0x768187)
  for(const i of [-1,1])caja(x+.49*i,10.35,z,.55,.19,.98,led,'luz')
 }
}
