// Interior del Caimán del Río. Centros e islas según el diagrama de cocinas
// publicado por el Gran Malecón en 2022, escalado a la huella de OpenStreetMap.
// El plano es orientativo. Anchos de paso y alturas son estimaciones en metros.
const {PI,sin,cos,abs,min,max,hypot}=Math
const cx=438.3,cz=-2550.1,giro=.64,c=cos(giro),s=sin(giro)
const u=x=>43.3-(x-94)*.1155,v=y=>-4.98+(y-257)*.095
const nombres=['CAIMÁN DEL RÍO','Flor de Maraca','Kavanna','Zaatar Caribe','Cocina 04','La negra Candela',
 'Hangar del Río','La Tiendecita','El Caimán','La Talanquera','La Juma Barr','Ranch Texas',
 'El Crepino','Magdalena','La Herradura','Brasas y Fuego','La Paella del Río','La Turka','Pizza Lela',
 'Lobo','Cosina Flamingo','Meiz','DeliAsia','Rojo Crema','CUCAYO','Le Panier','Pepe Anca','El Chuzo de la 85']
// El primer lado es el mostrador. Los siguientes delimitan la cocina.
const islas=[
 [1,130,297,164,297,164,330,130,330],
 [2,164,363,130,363,130,330,164,330],
 [3,164,297,197,297,197,330,164,330],
 [4,197,363,164,363,164,330,197,330],
 [5,229,327,261,297,261,332,229,363],
 [6,261,297,295,297,295,332,261,332],
 [7,261,363,229,363,261,332],
 [8,295,332,261,363,261,332],
 [9,292,362,311,343,331,362,311,383],
 [10,335,281,376,281,376,317,340,317,325,300],
 [11,376,281,417,281,428,299,409,317,376,317],
 [12,364,342,391,342,391,360,357,360],
 [13,391,378,364,378,357,360,391,360],
 [14,415,378,391,378,391,342,415,342,427,360],
 [15,521,307,545,281,568,281,568,309,552,328],
 [16,568,281,587,281,597,293,597,332,568,309],
 [17,597,332,568,361,552,361,552,328,568,309],
 [18,521,350,521,307,552,328,552,361,532,361],
 [19,629,327,660,297,695,297,664,327],
 [20,695,297,695,327,664,327],
 [21,695,327,664,363,664,327],
 [22,664,363,629,363,629,327,664,327],
 [23,692,361,710,343,728,361,710,380],
 [25,828,370,828,398,777,398,798,370],
 [26,798,370,798,337,828,337,828,370],
 [27,747,361,765,342,782,361,765,380]
]
const tonos=[0x008782,0x8a3128,0x132d45,0x007787,0xc93321,0xb5632b,0xa2253e,0x474239]
const pardo=0x442d21,hierro=0x282426,verde=0x185437,oro=0xeda34c,leche=0xfff1ce
const blanco=0xffffff
// Un atlas de un megapíxel para toda la sala, incluidas las piezas caladas.
function atlas(g){
 function panel(i,pintar){
  g.save();g.translate(i%4*256,Math.floor(i/4)*64)
  g.beginPath();g.rect(0,0,256,64);g.clip();pintar();g.restore()
 }
 function fondo(color){g.fillStyle=color;g.fillRect(0,0,256,64)}
 function trazo(color,w,p){
  g.strokeStyle=color;g.lineWidth=w;g.beginPath()
  for(const [x,y] of p)g.lineTo(x,y)
  g.stroke()
 }
 function ovalo(x,y,w,h,color,giro=0){
  g.beginPath();g.ellipse(x,y,w,h,giro,0,2*PI);g.fillStyle=color;g.fill()
 }
 g.textAlign='center';g.textBaseline='middle'
 // Los nombres se componen en tipografía corriente. No se incluyen logotipos.
 for(let i=0;i<nombres.length;i++)panel(i,()=>{
  fondo('#'+tonos[i%8].toString(16).padStart(6,'0'))
  g.strokeStyle='#ffce6c';g.lineWidth=2;g.strokeRect(4,4,248,56)
  g.fillStyle='#fff5d9';g.font=i%2?'italic bold 34px serif':'bold 34px sans-serif'
  g.fillText(nombres[i],128,32,230)
 })
 panel(24,()=>{
  fondo('#621e20')
  g.font='900 43px sans-serif';g.shadowColor='#ff3d25';g.shadowBlur=9
  g.strokeStyle='#ff6923';g.lineWidth=8;g.strokeText('CUCAYO',128,33,228)
  g.strokeStyle='#fff494';g.lineWidth=3;g.strokeText('CUCAYO',128,33,228)
  g.fillStyle='#e9260a';g.fillText('CUCAYO',128,33,228)
 })
 panel(28,()=>{
  fondo('#f8f3e2')
  for(let i=0;i<8;i++)for(let j=0;j<2;j++){
   const x=i*32+16,y=j*32+16
   for(let t=0;t<4;t++){
    const a=t*PI/2
    ovalo(x+cos(a)*9,y+sin(a)*9,6,5,'#076977',a)
    ovalo(x+cos(a)*9,y+sin(a)*9,3,2,'#fcf4db',a)
   }
   ovalo(x,y,4,4,'#a22343');g.strokeStyle='#704346';g.lineWidth=.8;g.strokeRect(x-16,y-16,32,32)
  }
 })
 panel(29,()=>{
  fondo('#443022')
  for(let i=0;i<12;i++)for(let j=0;j<2;j++){
   g.fillStyle=['#ffb433','#29867e','#a8432e','#ebdb81','#406634'][(i*3+j)%5]
   g.fillRect(i*21+6,32*j+10,10,19);g.fillRect(i*21+9,32*j+4,4,12)
   g.fillStyle='#ffefce';g.fillRect(i*21+7,32*j+17,8,6)
   g.fillStyle='#af713c';g.fillRect(0,32*j+29,256,3)
  }
 })
 panel(30,()=>{
  fondo('#231e1b')
  for(let j=0;j<4;j++){
   g.font='bold 13px sans-serif';g.fillStyle='#ffcf89'
   g.fillText(['DEL RÍO','DE LA CASA','AL FOGÓN','BEBIDAS'][j],32+64*j,13,56)
   for(let k=0;k<5;k++){
    g.fillStyle='#faf7de';g.fillRect(5+j*64,23+k*7,26+(k*4+j)%14,2)
    g.fillStyle='#ffe296';g.fillRect(51+j*64,23+k*7,8,2)
   }
  }
 })
 panel(31,()=>{
  fondo('#181614')
  for(let i=0;i<12;i++)for(let j=0;j<3;j++){
   g.fillStyle=j%2?'#48382c':'#43342a';g.fillRect(i*21.33+1,j*21.33+1,19.6,19.6)
  }
 })
 panel(32,()=>{
  fondo('#1695b5')
  for(let i=0;i<8;i++){
   const x=i*32+14,y=30+15*sin(i*3.4)
   trazo('#91e4d0',2,[[x,68],[x+6,46],[x-3,26],[x+3,5]])
   ovalo(x,y,15,9,['#ffdb42','#f65e32','#0e3a83','#ffd898'][i%4],.3)
   ovalo(x+13,y+3,4,7,'#f7cf45');ovalo(x-7,y-2,2,2,'#202953')
  }
 })
 panel(33,()=>{
  fondo('#efe8d9')
  g.fillStyle='#292226'
  for(let i=0;i<16;i++)for(let j=0;j<4;j++)if((i+j)%2)g.fillRect(i*16,j*16,16,16)
 })
 panel(34,()=>{
  for(let i=-2;i<18;i++){
   for(const a of [-1,1])trazo('#ffffff',3,[[i*18,0],[i*18+a*34,64]])
  }
  for(const y of [2,33,62])trazo('#ffffff',3,[[0,y],[256,y]])
 })
 panel(35,()=>{
  fondo('#183221')
  let r=47
  const azar=()=>((r=r*16807%2147483647)/2147483647)
  for(let i=0;i<2400;i++)ovalo(256*azar(),64*azar(),3,1.8,['#599230','#247230','#124231','#355224'][i%4],azar()*PI)
 })
 panel(36,()=>{
  const ala=g.createLinearGradient(0,0,256,0)
  ala.addColorStop(0,'#ff3619');ala.addColorStop(.61,'#ff9213');ala.addColorStop(1,'#ffd138')
  ovalo(137,23,119,21,ala,-.08);ovalo(101,41,87,21,ala,.07)
  g.globalCompositeOperation='destination-out'
  for(let i=0;i<6;i++){
   ovalo(137+i*4,10+i*4,68,1.1,'black',-.18+i*.034)
   ovalo(94+i*3,39+i*3,47,1,'black',.024+i*.039)
   ovalo(213+i*3,6+i*5,6,1.5,'black')
  }
 })
 panel(37,()=>{
  fondo('#636345')
  for(let i=0;i<16;i++)for(let j=0;j<4;j++){
   g.fillStyle=(i+j)%2?'#d09a60':'#98633c';g.fillRect(16*i,16*j,15,15)
  }
 })
 panel(39,()=>{
  for(let i=-2;i<4;i++)for(const k of [-1,1]){
   trazo('#fff1cb',18,[[i*112,0],[i*112+k*224,64]])
   trazo('#cd6420',4,[[i*112,0],[i*112+k*224,64]])
  }
  for(let i=0;i<7;i++)trazo('#fff2cb',2,[[0,i*10],[256,i*10]])
 })
 panel(40,()=>{
  fondo('#d47a23')
  for(let x=0;x<256;x+=16){
   g.fillStyle='#9a471a';g.fillRect(x,0,1,64)
   g.fillStyle='#ffab51';g.fillRect(x+1,0,2,64)
  }
 })
 panel(41,()=>{
  fondo('#f2d092')
  g.fillStyle='#e63522'
  for(let i=0;i<12;i++)g.fillRect(3+i*21,2,12,60)
  g.fillStyle='#ebc38b';g.fillRect(0,30,256,4)
 })
 panel(42,()=>{
  fondo('#116478')
  for(let i=0;i<3;i++){
   g.fillStyle=['#ec3b2b','#eee3be','#1a4a88'][i]
   g.fillRect(0,i*17,256,17)
  }
  for(let i=0;i<8;i++)ovalo(16+32*i,43,4,4,'#fcfbe3')
 })
 panel(38,()=>{
  fondo('#fff7ea')
  for(let i=0;i<4;i++)trazo('#1d2425',6,[[64*i,32],[64*i+32,2],[64*i+64,32],[64*i+32,62],[64*i,32]])
 })
}

function cemento(g){
 let a=193
 const azar=()=>((a=a*16807%2147483647)/2147483647)
 g.fillStyle='#88756a';g.fillRect(0,0,384,384)
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){
  g.fillStyle=['#ab9986','#b09c87','#b19b88'][(i*3+j)%3];g.fillRect(i*96,j*96,95.2,95.2)
 }
 const haz=g.createRadialGradient(192,192,0,192,192,183)
 haz.addColorStop(0,'#ffe4ae91');haz.addColorStop(1,'#ffdf9800');g.fillStyle=haz;g.fillRect(0,0,384,384)
 for(let i=0;i<10000;i++){
  g.fillStyle=i%2?'#ffedc42d':'#62411a26';g.fillRect(384*azar(),384*azar(),azar()*3,1)
 }
}

// Se comparten las mismas coordenadas entre los tabiques y las colisiones.
// La prueba por semiplanos conserva los chaflanes y las islas en diagonal.
export function mercado(T,grupo,materiales,pintar,construir){
 const sala=new T.Group(),silueta=new T.Group(),lod=new T.LOD()
 lod.name='Caimán del Río · cocinas y comedor'
 lod.position.set(cx,0,cz);sala.position.set(-cx,0,-cz)
 lod.addLevel(sala,0);lod.addLevel(silueta,145,.12);grupo.add(lod)
 const exterior=construir(T,silueta,materiales)
 exterior.marco(0,0,giro)
 exterior.caja(2.77,4.16,1.82,92.21,5.31,13.6,0x3a5655,'cristal')
 for(let i=0;i<33;i++)for(const k of [-1,1]){
  const x=-47.56+i*2.8,z=1.82+6.8*k
  exterior.caja(-x,4.16,z,.14,5.31,.24,0x483f37)
  exterior.caja(-x,6.14,z+k*.135,2.36,.083,.086,0xffd985,'luz')
 }
 for(const k of [-1,1])for(const x of [-27,16])exterior.aviso(7,-x,6.47,1.82+7.02*k,12.7,1.22,k)
 exterior.cerrar()
 const mate=(map=null)=>new T.MeshLambertMaterial({map,vertexColors:true,side:T.DoubleSide,emissiveMap:map,emissive:0xffd29b})
 materiales.sala=mate()
 materiales.sala.onBeforeCompile=materiales.luz.onBeforeCompile
 materiales.arte=mate(pintar(T,1024,1024,atlas))
 materiales.arte.alphaTest=.4
 materiales.arte.onBeforeCompile=materiales.luz.onBeforeCompile
 materiales.pulido=mate(pintar(T,384,384,cemento))
 materiales.ventanal=new T.MeshBasicMaterial({color:0x7ac7dd,transparent:true,opacity:.12,depthWrite:false,side:T.DoubleSide})
 materiales.ventanal.forceSinglePass=true
 const o=construir(T,sala,materiales)
 o.marco(cx,cz,giro)
 const cara=(p,color,tipo='sala',uv)=>o.cara(color,p.map(([x,y,z])=>[-x,y,z]),tipo,uv)
 const caja=(x,y,z,w,h,d,color,tipo='sala')=>o.caja(-x,y,z,w,h,d,color,tipo)
 const lamina=(i,p,color=blanco)=>{
  const u=(i%4)*.25,v=1-Math.floor(i/4)/16
  cara(p,color,'arte',[u+.002,v-.061,u+.248,v-.061,u+.248,v-.002,u+.002,v-.002])
 }
 const muro=(x,y,z,w,h,color,tipo)=>cara([[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]],color,tipo)
 const letrero=(i,x,y,z,w,h)=>lamina(i,[[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]])
 const cajas=[],poligonos=[]
 const tope=(x,z,w,d,h=6.8)=>cajas.push([x,z,w*.5,d*.5,h])
 function isla(p){
  poligonos.push(p.map(([x,z],j)=>{
   const [a,b]=p[(j+1)%p.length],l=hypot(a-x,b-z)
   return [x,z,(b-z)/l,(x-a)/l]
  }))
 }
 // Terraza, costados de las escalinatas y desniveles exteriores.
 tope(2.75,-12.13,105.6,.11,2.51);tope(-50,-5.88,.13,12.61,2.4);tope(-50,6.99,.13,4.04,2.4)
 tope(-52.75,.43,5.51,.09,2.5);tope(-52.75,4.97,5.51,.09,2.5)
 for(const k of [-1,1]){
  tope(k*30,8.94,40,.11,2.54);tope(k*10,11.69,.11,5.6,2.54)
  tope(61,k*8.47,7.74,1.55,1.2)
 }
 tope(50.35,4.21,2.06,9.93,9.9)
 tope(50.18,-4.15,.43,2.51,6.2);tope(50.18,-10.07,.43,1.66,6.2)
 tope(47,-8.21,4.48,.76,2.5)
 for(let j=0;j<24;j++)tope(-46+j*3.86,j%2?-7.01:-8.71,2.37,.85,2.4)
 for(let k=0;k<5;k++)for(const dx of [4.33,13.47])tope(-48.4+18.53*k+dx,-11.14,3.72,.76,3)
 // Frentes acristalados con puertas abiertas al río, a la vía y a los extremos.
 for(const lado of [-1,1]){
  const z=1.82+6.8*lado
  for(let j=0;j<33;j++){
   const x=-47.56+j*2.8
   const abierto=lado===-1?j===16||j===17:j===15||j===16||j===18||j===19
   if(!abierto){
    muro(x,1.49,z,2.8,5.31,blanco,'ventanal')
    tope(x,z,2.8,.13)
    caja(x,2.31,z,2.8,.042,.122,hierro)
   }else muro(x,4.59,z,2.8,2.21,blanco,'ventanal')
   if(!(abierto&&(lado===-1?j===17:j===16||j===19)))caja(x-1.4,4.17,z,.092,5.31,.16,hierro)
   caja(x,4.58,z,2.8,.11,.17,hierro)
   caja(x,6.14,z+.13*lado,2.36,.083,.086,0xffd985,'luz')
  }
  for(const x of [-27,16])o.aviso(7,-x,6.47,z+lado*.22,12.7,1.22,lado)
 }
 for(const x of [-48.96,43.44]){
  const d=x>0?-4.52:.44,f=x>0?2.87:4.94
  for(const [a,b] of [[-5,d],[f,8.65]]){
   cara([[x,1.48,a],[x,1.48,b],[x,6.8,b],[x,6.8,a]],blanco,'ventanal')
   tope(x,(a+b)/2,.11,b-a)
   for(let z=a;z<b;z+=2.12)caja(x,4.14,z,.14,5.29,.14,hierro)
  }
  caja(x,4.58,1.82,.15,.13,13.6,hierro)
  caja(x,4.14,d,.13,5.29,.14,hierro);caja(x,4.14,8.62,.13,5.29,.14,hierro)
  const a=(d+f)/2
  lamina(0,[[x+.12,4.66,a-2.45],[x+.12,4.66,a+2.45],[x+.12,5.71,a+2.45],[x+.12,5.71,a-2.45]])
 }
 // Concreto pulido, con reflejos cálidos precalculados. Techo de retícula.
 cara([[-49,1.501,-5],[43.42,1.501,-5],[43.42,1.501,8.65],[-49,1.501,8.65]],blanco,'pulido',[0,0,17,0,17,2.47,0,2.47])
 for(let i=0;i<16;i++)for(let j=0;j<4;j++){
  const x=-49+5.78*i,z=-5+j*3.42
  lamina(31,[[x,6.79,z],[x+5.78,6.79,z],[x+5.78,6.79,z+3.42],[x,6.79,z+3.42]])
 }
 for(const x of [-41,-29,-17,-5,7,19,31,42])caja(x,6.54,1.81,.29,.42,13.61,hierro)
 // Cada cocina conserva su huella. Sobre, barra, vitrina, listones y carta.
 for(const [id,...xy] of islas){
  const p=[]
  for(let i=0;i<xy.length;i+=2)p.push([u(xy[i]),v(xy[i+1])])
  isla(p)
  const tono=tonos[id%8]
  cara(p.map(([x,z])=>[x,4.91,z]),pardo)
  for(let j=0;j<p.length;j++){
   const [x,z]=p[j],[a,b]=p[(j+1)%p.length],l=hypot(a-x,b-z)
   const q=(t,h,d=0)=>[x+t*(a-x)+d*(b-z)/l,h,z+t*(b-z)-d*(a-x)/l]
   const frente=(f,t,h,k,d=0)=>[q(t,h,d),q(f,h,d),q(f,k,d),q(t,k,d)]
   if(j){
    cara(frente(0,1,1.5,4.91),id%2?0x805330:tono)
    cara(frente(0,1,1.5,1.66,-.012),hierro)
    if(l>1.8)lamina(35,frente(.02,.98,4.17,4.87,-.015))
    continue
   }
   const pr=id===12||id===13||id===7||id===8||id===20||id===21 ? .35 : .68
   const f=pr/l*.8
   cara(frente(0,1,1.5,2.61),tono)
   lamina(id%2?28:37,frente(.015,.985,1.69,2.53,-.012))
   cara(frente(0,1,2.57,2.66,-.12),pardo)
   cara([q(0,2.66,-.12),q(1,2.66,-.12),q(1,2.66,pr),q(0,2.66,pr)],leche)
   cara(frente(f,1-f,2.61,4.17,pr),hierro)
   lamina(29,frente(f,1-f,2.67,3.31,pr-.014))
   lamina(30,frente(f,1-f,3.39,4.03,pr-.014))
   for(const t of [0,1]){
    cara([q(t,2.58),q(t,4.18),q(t?1-f:f,4.18,pr),q(t?1-f:f,2.58,pr)],tono)
    const [r,,s]=q(t,0)
    caja(r,3.21,s,.135,3.4,.135,tono)
   }
   cara(frente(0,1,4.12,4.91),tono)
   if(id===7){
    lamina(41,frente(.01,.99,4.11,4.92,-.027))
    lamina(id,frente(.23,.77,4.23,4.86,-.05))
    for(let j=0;j<17;j++){
     const t=.059+j*.055
     cara([q(t-.043,4.17,-.052),q(t+.043,4.17,-.052),q(t,4.01+.126*sin(j*1.597),-.133)],j%2?0x619c28:0x316227)
     const [u,,v]=q(t,0,-.047)
     if(j%2===0)caja(u,1.594,v,.064,.065,.064,0xffd476,'luz')
    }
   }else lamina(id,frente(.03,.97,4.15,4.88,-.05))
   cara(frente(.03,.97,4.04,4.09,-.016),0xffb948,'luz')
   cara(frente(.02,.98,1.57,1.61,-.016),0xf4903b,'luz')
   for(const t of [.21,.79]){
    const [x,,z]=q(t,0,.11)
    caja(x,3.88,z,.025,.56,.025,hierro);caja(x,3.54,z,.143,.135,.143,0xffca65,'luz')
   }
   if(id%3!==0){
    cara(frente(.43,.93,2.66,3.05,.02),blanco,'ventanal')
    cara([q(.43,3.05),q(.93,3.05),q(.93,3.05,.29),q(.43,3.05,.29)],0x897566)
    for(let j=0;j<4;j++){
     const [r,,s]=q(.51+j*.105,0,.125)
     caja(r,2.72,s,.16,.12,.14,[0xe4ac46,0x72a82c,0xa13f1e,0xfe9a38][j])
    }
   }
  }
 }
 // Frentes de servicios al extremo suroriental.
 for(const [z,d] of [[-2.3,5.37],[6.8,3.52]]){
  caja(-45.26,3.96,z,7.4,4.92,d,0xa17854)
  lamina(35,[[-41.53,1.5,z-d/2],[-41.53,1.5,z+d/2],[-41.53,6.43,z+d/2],[-41.53,6.43,z-d/2]])
  tope(-45.26,z,7.4,d)
 }
 // Mesas de metal y tejido geométrico en los respaldos.
 function mesa(x,z,j,cucayo=false){
  const color=cucayo?[0x11868d,0xe03e23,0xf2efd7][j%3]:0xa19039
  caja(x,1.87,z,.08,.73,.08,hierro)
  caja(x,2.255,z,.94,.068,.82,color)
  caja(x,1.54,z,.46,.065,.46,hierro)
  caja(x,2.35,z,.09,.12,.061,leche)
  for(const k of [-1,1]){
   const a=x+k*.755,b=a+k*.23,col=cucayo?hierro:k>0?0xf13719:0xffa21e
   caja(a,1.97,z,.46,.063,.46,cucayo?0xc08949:col)
   const p=[[b,1.98,z-.23],[b,1.98,z+.23],[b+k*.07,2.42,z+.23],[b+k*.07,2.42,z-.23]]
   lamina(cucayo?38:34,p,cucayo?blanco:col)
   for(const s of [-1,1]){
    caja(b,2.19,z+s*.22,.035,.47,.035,col)
    const u=z+s*.187
    for(const t of [-1,1]){
     const xx=a+t*.19
     cara([[xx-.018,1.49,u],[xx+.018,1.49,u],[xx+.017,1.96,u],[xx-.017,1.96,u]],col)
     cara([[xx,1.49,u-.018],[xx,1.49,u+.018],[xx,1.96,u+.017],[xx,1.96,u-.017]],col)
    }
   }
  }
  tope(x,z,2.06,.9,2.45)
 }
 for(const [j,x] of [36.9,33.8,24.5,20.84,16.95,11.8,8.9,5.96,-8.96,-13.24,-16.63,-21.57,-24.91].entries()){
  mesa(x,-4.16,j)
 }
 for(const [j,x] of [38,34.4,29.65,22.6,19.74,11.51,-12.3,-16.51,-22.3].entries())mesa(x,7.71,j)
 // Local 24, junto a la cristalera del Magdalena. Umbral de neón, papel
 // picado, macetas de sansevierias y barra de los colores del Carnaval.
 for(let j=0;j<2;j++)for(let k=0;k<3;k++){
  const x=-41.47+j*5.89,z=-4.94+k*1.96
  lamina(33,[[x,1.512,z],[x+5.895,1.512,z],[x+5.895,1.512,z+1.963],[x,1.512,z+1.963]])
 }
 const cen=-32.44
 for(const x of [-41.32,-36.41,cen-2.1,cen+2.1,-29.72]){
  caja(x,4.08,.93,.135,5.18,.135,hierro)
  tope(x,.93,.143,.143)
 }
 caja(cen,4.39,.99,4.2,.16,.17,hierro)
 // El frente mira hacia tierra. El orden de los vértices evita leerlo al revés.
 const anuncio=(i,x,y,z,w,h)=>letrero(i,x,y,z,-w,h)
 anuncio(24,cen,4.18,1.13,3.45,.91)
 caja(cen,4.625,.995,3.5,.96,.123,0x741824)
 for(const k of [-1,1]){
  caja(cen+k*1.723,4.63,1.11,.035,.93,.031,0xffc45a,'luz')
  caja(cen,4.63+.46*k,1.11,3.45,.035,.031,0xffc45a,'luz')
 }
 function jardinera(x,z){
  caja(x,1.83,z,.47,.65,.47,0xff4d1d);tope(x,z,.47,.47,3.1)
  for(let j=0;j<16;j++){
   const a=2*PI*j/16,r=.27+.16*sin(j*7.81),p=t=>[x+.17*cos(a+t),2.15,z+.17*sin(a+t)]
   cara([p(-.42),p(.42),[x+r*cos(a),3.01+.21*sin(j*2.82),z+r*sin(a)]],j%3?0x4c8c31:0x96ae3b)
  }
 }
 for(const x of [-36.41,cen-2.1,cen+2.1])jardinera(x,1.14)
 for(let j=0;j<7;j++){
  const z=-4.45+j*.76
  for(let i=0;i<20;i++){
   const x=-41.28+i*.57,y=5.51+.26*cos(i*PI/5)
   cara([[x,y,z],[x+.53,5.51+.26*cos((i+1)*PI/5),z],[x+.28,y-.46,z+.062]],[0xe21d1d,0xffc613,0x008449][(i+j)%3])
  }
 }
 for(const [j,x] of [-36.25,-33.82,-31.2].entries())mesa(x,-3.77,j,true)
 mesa(-36.52,-.23,2,true);mesa(-30.91,-.26,1,true)
 caja(-40.48,3.21,-2.06,1.95,3.42,5.69,0x006d79)
 tope(-40.48,-2.06,1.95,5.69)
 for(let j=0;j<3;j++){
  const z=-4.79+j*1.83
  lamina(29,[[-39.49,2.53,z],[-39.49,2.53,z+1.79],[-39.49,3.85,z+1.79],[-39.49,3.85,z]])
 }
 for(const [j,col] of [0x00a297,0xfff7e3,0xef2c20,0x143481].entries()){
  const y=j?2.27+j*.103:1.94
  caja(-38.71,y,-2.03,1.11,j?.102:.85,5.6,col)
 }
 tope(-38.71,-2.03,1.11,5.6,2.7)
 // Banda tricolor de la ventana y vasos de colores en la barra.
 for(let j=0;j<4;j++){
  const x=-40+j*2.85
  letrero(42,x,3.89,-4.86,2.84,.53)
  letrero(42,x,2.14,-4.86,2.84,.41)
 }
 for(let j=0;j<13;j++){
  const z=-4.52+j*.397
  caja(-38.71,2.755,z,.086,.247,.09,[0xa2231e,0x418121,0xffc622,0xfd7824][j%4])
  caja(-38.71,2.844,z,.091,.035,.095,leche)
 }
 // Canoa-bar con borda azul, peces pintados, taburetes y dos aros suspendidos.
 const centro=u(482),eje=v(294)
 const perfil=t=>.13+.61*sin(t*PI)
 const canoa=(i,k,y,escala=1)=>[centro-4.45+i*8.9/12,y+.17*(1-sin(i*PI/12)),eje+k*perfil(i/12)*escala]
 const contorno=[]
 for(const k of [-1,1])for(let i=0;i<12;i++){
  const a=canoa(i,k,1.71,.67),b=canoa(i+1,k,1.71,.67),d=canoa(i+1,k,2.62),e=canoa(i,k,2.62)
  lamina(32,[a,b,d,e])
  cara([e,d,canoa(i+1,k,2.66,.89),canoa(i,k,2.66,.89)],0x1661ac)
  if(k<0)cara([canoa(i,-1,2.65,.89),canoa(i+1,-1,2.65,.89),canoa(i+1,1,2.65,.89),canoa(i,1,2.65,.89)],0x122d76)
  const [x,,z]=canoa(k>0?i:12-i,k,2.62)
  contorno.push([x,z])
 }
 isla(contorno)
 for(const k of [-1,1]){
  const x=centro+k*4.62
  caja(x,3.58,eje,.64,4.15,.64,verde);tope(x,eje,.74,.82)
  for(const d of [-1,1]){
   letrero(35,x,1.51,eje+d*.331,.65,3.1)
   lamina(35,[[x+d*.331,1.51,eje-.325],[x+d*.331,1.51,eje+.325],[x+d*.331,4.61,eje+.325],[x+d*.331,4.61,eje-.325]])
  }
  for(let i=0;i<4;i++)caja(x,4.65+i*.124,eje,.81+i*.19,.103,.81+i*.19,i%2?0x9b5225:oro)
 }
 function anillo(x,y,z,r,h,col,tipo='sala',n=12){
  const punto=(i,t)=>[x+r*cos(i*PI*2/n),y+t,z+r*sin(i*PI*2/n)]
  for(let i=0;i<n;i++)cara([punto(i,0),punto(i+1,0),punto(i+1,h),punto(i,h)],col,tipo)
 }
 for(let j=0;j<9;j++){
  const x=centro+(j-4)*.85,z=eje+perfil((j+1)/10)+.43
  tope(x,z,.41,.41,2.39)
  anillo(x,2.22,z,.218,.071,0x925025,'sala',8)
  cara(Array.from({length:8},(_,i)=>[x+.218*cos(i*PI/4),2.291,z+.218*sin(i*PI/4)]),0xd09045)
  for(const d of [-1,1])caja(x+.142*d,1.885,z,.026,.73,.143,hierro)
  caja(x,2.443,z+.19,.351,.298,.032,pardo)
 }
 for(const r of [1.42,2.51]){
  const n=r<2?38:59
  anillo(centro,4.47,eje,r,.123,0x374cf3,'luz',n)
  for(let j=0;j<n;j++){
   const a=j*PI*2/n,x=centro+r*cos(a),z=eje+r*sin(a)*.999
   const botella=(d,h)=>[x+d*sin(a),h,z-d*cos(a)]
   const color=j%3?0x21864b:0x79b531
   cara([botella(-.053,4.071),botella(.053,4.071),botella(.06,4.31),botella(.025,4.46),botella(-.025,4.46),botella(-.06,4.31)],color,'luz')
  }
 }
 for(const k of [-1,1])caja(centro+2.49*k,5.68,eje,.041,2.21,.041,hierro)
 // Ductos acanalados en naranja sobre las circulaciones y travesaños de acero.
 for(const z of [-2.83,2.21,6.19]){
  for(let i=0;i<12;i++){
   const punto=(x,j)=>[x,6.04+.33*cos(j*PI/6),z+.33*sin(j*PI/6)]
   for(let j=0;j<18;j++){
    const x=-48.93+j*5.126,k=x+5.126
    lamina(40,[punto(x,i),punto(k,i),punto(k,i+1),punto(x,i+1)])
   }
  }
 }
 function lampara(x,z,y){
  caja(x,(y+6.77)/2,z,.021,6.77-y,.021,hierro)
  anillo(x,y,z,.38,.044,oro);anillo(x,y+.63,z,.38,.044,pardo)
  anillo(x,y+.11,z,.181,.39,0xffb659,'luz',8)
  cara(Array.from({length:8},(_,i)=>[x+.181*cos(i*PI/4),y+.11,z+.181*sin(i*PI/4)]),0xffd87b,'luz')
  for(let i=0;i<12;i++){
   const punto=(i,h)=>[x+.378*cos(i*PI/6),y+h,z+.378*sin(i*PI/6)]
   lamina(39,[punto(i,.031),punto(i+1,.031),punto(i+1,.63),punto(i,.63)],0xe8a860)
  }
 }
 function mariposa(x,y,z,giro,r){
  const p=(u,h,v)=>[x+r*(u*cos(giro)-v*sin(giro)),y+h*r,z+r*(v*cos(giro)+u*sin(giro))]
  for(const k of [-1,1]){
   lamina(36,[p(0,0,-.41),p(k*.81,.36,-.41),p(k*.81,.36,.42),p(0,0,.42)])
   cara([p(0,0,-.65),p(k*.088,-.064,.131),p(k*.038,-.034,.37),p(0,0,.53)],k>0?oro:0xda5930)
   cara([p(0,0,-.65),p(k*.088,-.064,.131),p(0,-.152,.23)],leche)
  }
 }
 for(let i=0;i<16;i++){
  const x=-46.65+i*5.63
  lampara(x,2.16,4.76-.26*(i%3))
  lampara(x+.43,i%2?6.97:-3.74,4.46+.27*cos(i))
  for(let j=0;j<7;j++){
   const z=-4.29+1.91*j
   mariposa(x+1.93+1.24*sin(i*7.11+j*1.81),5.14+.27*cos(i*j),z,1.39*sin(i+3*j),.73+.18*cos(j*j+i*4.31))
  }
 }
 o.cerrar()
 // Una sola transformación a coordenadas del mercado por consulta de juego.
 const localX=(x,z)=>-c*(x-cx)-s*(z-cz),localZ=(x,z)=>-s*(x-cx)+c*(z-cz)
 const dentro=(x,z)=>{
  const a=localX(x,z),b=localZ(x,z)
  return a>=-49&&a<=43.46&&b>=-4.99&&b<=8.64
 }
 const suelo=(x,z)=>{
  if(abs(x-cx)>61||abs(z-cz)>49)return 0
  const a=localX(x,z),b=localZ(x,z)
  if(abs(a)<=50&&b>=-12.15&&b<=8.95)return dentro(x,z)?1.425:1.406
  const alto=d=>max(0,1.406-d*.25)
  if(a>50&&b>-12.15&&b<8.95)return alto(a-50)
  if(a< -50&&b>.43&&b<4.97)return alto(-a-50)
  if(abs(a)<10&&b>8.95)return alto(b-8.95)
  return 0
 }
 const bloqueo=(x,z,r=0,y=0)=>{
  if(y>10||abs(x-cx)>61+r||abs(z-cz)>51+r)return false
  const a=localX(x,z),b=localZ(x,z)
  if(a< -61-r||a>65+r||b< -12.33-r||b>14.62+r)return false
  if(r>.8&&y<2.55&&(abs(a)<55.6+r&&b<9+r||abs(a)<10+r))return true
  if(y>4.8&&y<8.26&&a> -50.06-r&&a<46.15+r&&b<9.13+r&&b> -6.62-r)return true
  for(const [u,v,w,d,h] of cajas)if(y<h&&abs(a-u)<w+r&&abs(b-v)<d+r)return true
  if(y<4.95)for(const planos of poligonos){
   let adentro=true
   for(const [u,v,n,m] of planos)if((a-u)*n+(b-v)*m< -r){adentro=false;break}
   if(adentro)return true
  }
  return false
 }
 const x=-30.66,z=5.25
 const interior={x:cx-c*x-s*z,z:cz-s*x+c*z,a:giro+.348,elevacion:-.155}
 const iluminar=noche=>{
  materiales.sala.emissiveIntensity=.37+noche*.52
  materiales.arte.emissiveIntensity=.58+noche*.61
  materiales.pulido.emissiveIntensity=.28+noche*.24
 }
 return {bloqueo,dentro,suelo,interior,iluminar}
}
