import {emblema} from './marcas.js'
// Centro Comercial Portal del Prado · Carrera 50 con Calle 53.
// Planta de la vía OSM 409939006. Se retranquean los muros frente a las
// rampas de parqueo para conservar el ancho completo de las vías de servicio.
import {plazoleta} from './portalInterior.js'
const {sin,cos,PI,hypot,abs,max,min}=Math
const planta=[
 [1332,1067.5],[1291.3,1062.95],[1282,1061.42],[1225.5,1049.6],
 [1221.2,1059.1],[1213.6,1065.6],[1199,1064.6],[1197.4,1079.8],
 [1195.9,1086.2],[1162.4,1241.9],[1234,1262.4],[1281.9,1150.6],
 [1316.2,1158],[1325.2,1110]
]
export function esPortal(x,z){
 return abs(x-1248)+abs(z-1157.7)<1||abs(x-1236.4)+abs(z-1109.3)<1
}
const blanco=0xffffff,cal=0xf8eed7,marmol=0xe9dcc4,acero=0xa6b2b3,
 oscuro=0x24353b,aluminio=0xdde5df,bronce=0x584238,led=0xffefc9

function acabados(T){
 let semilla=409939006
 const azar=()=>((semilla=Math.imul(1664525,semilla)+1013904223>>>0)/4294967296)
 function textura(w,h,fn){
  if(typeof document==='undefined')return null
  const c=document.createElement('canvas')
  c.width=w;c.height=h
  const g=c.getContext('2d')
  if(!g)return null
  fn(g)
  const m=new T.CanvasTexture(c)
  m.colorSpace=T.SRGBColorSpace;m.wrapS=m.wrapT=T.RepeatWrapping;m.anisotropy=4
  return m
 }
 // Aparejo de soga, variación de cocción, relieve de las juntas y poros.
 const ladrillo=textura(512,512,g=>{
  g.fillStyle='#b77a61';g.fillRect(0,0,512,512)
  const tonos=['#d18a65','#c97851','#cf805a','#ca7953','#c87954','#c37351','#d08866']
  for(let j=0;j<32;j++)for(let i=-1;i<12;i++){
   const x=(i+j%2*.5)*512/12,y=j*16
   g.fillStyle=tonos[azar()*tonos.length|0];g.fillRect(x,y,41.5,14.8)
   g.fillStyle='#ffe5ba6a';g.fillRect(x,y,41.5,.95)
   g.fillStyle='#56211042';g.fillRect(x,y+13.7,41.5,1.38)
  }
  for(let i=0;i<13000;i++){
   g.fillStyle=i%2?'#64291316':'#ffe6ce24'
   g.fillRect(azar()*512,azar()*512,1+azar()*2,.9)
  }
 })
 // Reflejos de fachadas y palmas en el vidrio ahumado. La textura se
 // repite por paños completos para que el reflejo continúe entre perfiles.
 const vidrio=textura(512,256,g=>{
  const cielo=g.createLinearGradient(0,0,0,256)
  for(const [v,t] of [[0,'#193547'],[.5,'#477286'],[.74,'#9ab5b6'],[1,'#19353f']])cielo.addColorStop(v,t)
  g.fillStyle=cielo;g.fillRect(0,0,512,256)
  for(let j=0;j<24;j++){
   const x=azar()*512,y=88+azar()*84
   g.fillStyle=j%2?'#15273972':'#2733418c';g.fillRect(x,y,20+27*azar(),256-y)
   for(let k=0;k<5;k++){
    g.fillStyle='#ffd89b63';g.fillRect(x+4,y+6+k*12,13,2)
   }
  }
  for(let j=0;j<5;j++){
   const x=51+j*102,y=61+azar()*56
   g.fillStyle='#162f3288';g.fillRect(x,y,5,256-y)
   for(let k=0;k<11;k++){
    g.beginPath();g.moveTo(x,y)
    const u=112*azar()-56
    g.quadraticCurveTo(x+u*.54,y-58*azar(),x+u,y+40*azar())
    g.quadraticCurveTo(x+u*.48,y-8,x,y+9);g.fill()
   }
  }
  g.fillStyle='#ffffff17'
  for(let i=0;i<5;i++){
   const x=65+i*102
   g.beginPath();g.moveTo(x,0);g.lineTo(x+16,0);g.lineTo(x-52,256);g.lineTo(x-73,256);g.fill()
  }
 })
 const placa=textura(1024,320,g=>{
  if(emblema(g,'portal',0,0,320,320)){
   g.shadowColor='#321b19';g.shadowOffsetX=2;g.shadowOffsetY=3;g.shadowBlur=4
   g.fillStyle='#fff7eb';g.font='bold 98px Arial,sans-serif';g.fillText('Portal del Prado',333,172,670)
   g.fillStyle='#fff7eb';g.font='bold 42px Arial';g.fillText('CENTRO COMERCIAL',338,237,648)
   return
  }
  g.lineWidth=26;g.lineCap='round';g.shadowColor='#221709a8';g.shadowOffsetX=8;g.shadowOffsetY=8;g.shadowBlur=5
  for(const [x,y,l,t] of [[83,77,-1,'#0086ba'],[175,118,1,'#ff9a15'],[75,173,-1,'#83b82c'],[135,161,1,'#ec3029']]){
   g.strokeStyle=t;g.beginPath();g.moveTo(x,259);g.lineTo(x,y)
   g.bezierCurveTo(x,y-64,x+l*75,y-60,x+l*60,y-5)
   g.quadraticCurveTo(x+l*52,y+18,x+l*34,y+10);g.stroke()
  }
  g.lineWidth=4;g.strokeStyle='#473435';g.fillStyle='#fff7e4'
  g.font='bold 108px Arial,sans-serif';g.strokeText('Portal del Prado',250,181,748)
  g.fillText('Portal del Prado',250,181,748)
  g.font='bold 41px Arial,sans-serif';g.fillText('C E N T R O   C O M E R C I A L',263,249,730)
 })
 const mate=map=>new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,map})
 const materiales={base:mate(null),ladrillo:mate(ladrillo),vidrio:mate(vidrio),luz:mate(null),placa:mate(placa)}
 materiales.placa.alphaTest=.31
 materiales.placa.emissiveMap=placa;materiales.placa.emissive.setHex(blanco)
 materiales.vidrio.emissiveMap=vidrio;materiales.vidrio.emissive.setHex(0xffbc7d)
 materiales.luz.emissive.setHex(led)
 return materiales
}

export function portal(T){
 const grupo=new T.Group(),materiales=acabados(T),lotes={},colores=new Map()
 grupo.name='Centro Comercial Portal del Prado'
 let X=0,Z=0,c=1,s=0
 function marco(x,z,a){
  X=x;Z=z;c=cos(a);s=sin(a)
 }
 function punto(x,y,z){return [X+c*x+s*z,y,Z-s*x+c*z]}
 function frente([x,z],[u,v]){
  X=(x+u)*.5;Z=(z+v)*.5
  const w=hypot(u-x,v-z)
  c=(u-x)/w;s=(z-v)/w
  return w
 }
 function cara(t,pts,m='base',uv){
  const b=lotes[m]??={p:[],k:[],ind:[],uv:[]},n=b.p.length/3
  if(!colores.has(t))colores.set(t,new T.Color(t).toArray())
  const rgb=colores.get(t)
  for(const p of pts){b.p.push(...punto(...p));b.k.push(...rgb)}
  for(let i=2;i<pts.length;i++)b.ind.push(n,n+i-1,n+i)
  if(uv)b.uv.push(...uv)
 }
 function plano(t,x,y,z,w,h,m='base'){
  let uv
  if(m!=='base'&&m!=='luz'){
   const u=m==='ladrillo'?w/3.15:m==='vidrio'?max(1,Math.round(w/13)):1
   const v=m==='ladrillo'?h/2.95:1
   uv=[0,0,u,0,u,v,0,v]
  }
  cara(t,[[x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z]],m,uv)
 }
 function caja(t,x,y,z,w,h,d,m='base'){
  const a=x-w/2,b=x+w/2,l=y-h/2,u=y+h/2,f=z+d/2,r=z-d/2
  const A=[a,l,f],B=[b,l,f],C=[b,u,f],D=[a,u,f],E=[a,l,r],F=[b,l,r],G=[b,u,r],H=[a,u,r]
  cara(t,[A,B,C,D],m);cara(t,[F,E,H,G],m);cara(t,[E,A,D,H],m)
  cara(t,[B,F,G,C],m);cara(t,[D,C,G,H],m);cara(t,[E,F,B,A],m)
 }
 function tubo(t,x,z,y,h,r,R=r,n=8){
  const p=(a,u,b)=>[x+u*cos(a),b,z+u*sin(a)]
  for(let i=0;i<n;i++){
   const a=i*2*PI/n,b=(i+1)*2*PI/n
   cara(t,[p(a,r,y),p(a,R,y+h),p(b,R,y+h),p(b,r,y)])
  }
 }
 function paño(x,z,y,w,h,n,m=3){
  plano(oscuro,x,y,z,w+.22,h+.22)
  plano(blanco,x,y,z+.05,w,h,'vidrio')
  for(let i=0;i<=n;i++){
   const u=x+w*(i/n-.5)
   plano(acero,u,y,z+.089,.064,h)
   if(i%5===0)caja(aluminio,u,y,z+.116,.082,h,.148)
  }
  for(let i=0;i<=m;i++)caja(aluminio,x,y+h*(i/m-.5),z+.12,w,.083,.166)
 }
 // Azotea triangulada sobre la misma huella de las colisiones.
 for(const tri of T.ShapeUtils.triangulateShape(planta.map(([x,z])=>new T.Vector2(x,z)),[])){
  cara(0xb2a99c,tri.map(i=>[planta[i][0],20.54,planta[i][1]]))
 }
 for(let i=0;i<planta.length;i++){
  const w=frente(planta[i],planta[(i+1)%planta.length])
  const acceso=i===3||i===4
  if(acceso)plano(blanco,0,14,0,w,14,'ladrillo')
  else plano(blanco,0,10.5,0,w,21,'ladrillo')
  caja(0xa15d46,0,20.93,0,w+.03,.2,.31)
  if(!acceso)caja(0xb39982,0,.39,0,w,.78,.21)
  if(i===6||i===7||i===1||i===8){
   // Continuidad de la franja superior al doblar la esquina de la 53.
   paño(0,.038,16.44,w-.12,4.14,Math.ceil(w/2.25))
   caja(oscuro,0,14.23,.23,w,.34,.5)
  }
  if(i===0||i===2||i===8||i===9||i===12){
   if(i!==8)paño(0,.038,16.44,w-.28,4.14,Math.ceil(w/2.25))
   const n=Math.floor(w/4.68)
   for(let j=0;j<n;j++){
    const x=(j-(n-1)/2)*4.68
    caja(0xdaaa84,x,11.25,.05,1.85,1.37,.18)
    plano(oscuro,x,11.25,.16,1.53,1.09)
    plano(0x3b5665,x,11.43,.17,1.34,.65)
    caja(0x916354,x,10.56,.18,1.86,.12,.4)
   }
   for(let x=-w/2+8;x<w/2-2;x+=12){
    caja(0x98563a,x,6.94,.022,.13,13.86,.08)
    caja(cal,x,6.97,.34,.31,.17,.62)
    caja(led,x,6.91,.61,.43,.1,.25,'luz')
   }
  }
  if(i===10||i===11||i===13){
   for(let x=-w*.5+5;x<w*.5-4;x+=7.5){
    caja(0xac6343,x,10,.12,.66,20,.35)
    for(let j=0;j<3;j++){
     const y=4.8+5.4*j
     plano(oscuro,x+2.55,y,.02,3.2,1.26)
     for(let k=0;k<4;k++)plano(acero,x+2.55,y-.48+.31*k,.075,3.2,.083)
    }
   }
  }
 }
 // Accesos a los parqueaderos frente a las rampas cortas de la cartografía.
 for(const i of [1,7]){
  const w=frente(planta[i],planta[i+1])-.22
  caja(cal,0,4.22,.29,w,.71,.85)
  plano(0x10151b,0,1.95,.055,w-.33,3.88)
  for(const lado of [-1,1]){
   caja(marmol,lado*w*.47,1.94,.19,.46,3.89,.39)
   for(let j=0;j<3;j++)caja(0xefbc28,lado*w*.47,.38+j*.55,.4,.46,.24,.07)
   caja(led,lado*w*.24,3.57,.12,1.09,.08,.16,'luz')
  }
 }
 // Entrada de la Avenida Carrera 46 junto a la estación La Catedral.
 frente(planta[9],planta[10])
 caja(cal,0,5.08,.17,28,10.16,.42)
 paño(0,.4,3.77,18.46,6.84,12,3)
 caja(cal,0,6.83,1.53,24.72,.46,3.41)
 for(let i=-5;i<=5;i++)caja(acero,i*2.19,6.51,1.77,.14,.2,3.1)
 plano(blanco,0,8.61,.49,9.7,3.01,'placa')
 for(let i=0;i<5;i++)caja(marmol,0,.045*(i+1),1.31-i*.16,22,.09*(i+1),2.34-i*.26)
 // Frente achaflanado de la Carrera 50. El vestíbulo sigue la bisectriz
 // entre las alas de ladrillo y el paño de las puertas da a la plazoleta.
 const entrada=()=>frente(planta[3],planta[5])
 entrada()
 const local=(u,v)=>{const [x,,z]=punto(u,0,v);return [x,z]}
 const lateral=[local(-18.42,7.41),local(-9.97,0)]
 const muro=[local(-18.42,-18.6),...lateral]
 // El tramo del rótulo vuela sobre el acceso vehicular. La planta baja
 // se recoge tras dos machones de ladrillo, a un lado del paso de taxis.
 const apoyo=[muro[0],local(-18.42,-7.62),local(-14.22,.91),lateral[1]]
 const contorno=[...planta.slice(0,3),...apoyo,...planta.slice(4)]
 for(let i=0;i<3;i++){
  const w=frente(apoyo[i],apoyo[i+1])
  plano(blanco,0,3.56,0,w,7.12,'ladrillo')
  caja(0x95634c,0,.42,0,w,.87,.19)
  if(i===1){
   paño(0,.071,3.69,w-1.62,4.37,5,2)
   caja(cal,0,6.1,.21,w-.91,.32,.57)
  }
 }
 const borde=frente(muro[0],muro[1])
 plano(blanco,0,14.03,0,borde,13.95,'ladrillo')
 paño(0,.035,16.44,borde-.52,4.14,9)
 caja(0x96533d,0,20.98,0,borde,.14,.21)
 const ancho=frente(...lateral)
 plano(blanco,0,14.03,0,ancho,13.95,'ladrillo')
 caja(0x96533d,0,20.98,0,ancho,.14,.21)
 caja(0x985d45,0,7.02,-.04,ancho,.14,.25)
 plano(blanco,-.13,17.93,.14,ancho-.84,3.68,'placa')
 marco(0,0,0)
 for(const y of [7.08,20.98])cara(y>15?0xb2a99c:0xa8795e,muro.map(([x,z])=>[x,y,z]))
 const ala=frente(planta[5],planta[6])
 paño(-ala*.16,.042,16.92,ala*.58,3.38,4)
 // El remate curvo sobre la galería y la marquesina de cristal.
 entrada()
 const fondo=x=>1.23-.0116*x*x
 for(let i=0;i<20;i++){
  const x=i-10,u=x+1,h=fondo(x),k=fondo(u)
  cara(blanco,[[x,18.55,h],[u,18.55,k],[u,21,k],[x,21,h]],'ladrillo',[0,0,.38,0,.38,.84,0,.84])
  cara(blanco,[[x,13.1,h],[u,13.1,k],[u,18.54,k],[x,18.54,h]],'vidrio',[i/20,0,(i+1)/20,0,(i+1)/20,1,i/20,1])
  cara(0x99593f,[[x,20.84,h+.07],[u,20.84,k+.07],[u,21.08,k+.07],[x,21.08,h+.07]])
  cara(0xb6aca0,[[x,20.99,h],[u,20.99,k],[u,20.99,-3],[x,20.99,-3]])
  caja(aluminio,x,17.13,h+.06,.067,3.15,.09)
  for(const y of [17.16,18.53])caja(acero,x+.5,y,(h+k)*.5+.08,1.04,.11,.23)
 }
 // Pórtico de piedra clara, ventanas profundas y perfiles de acero.
 caja(marmol,0,11.7,-.16,23.38,8.44,4.64)
 caja(cal,0,8.13,1.11,23.52,.53,2.95)
 caja(cal,0,15.93,1.02,23.58,.23,2.84)
 for(let i=-8;i<=8;i++){
  const x=i*1.32
  plano(0xdacdb8,x,14.96,2.172,.025,1.76)
  if(abs(x)>5.4)plano(0xdacdb8,x,11.28,2.172,.025,5.79)
 }
 for(let i=0;i<4;i++)plano(0xdacdb8,0,9.63+1.73*i,2.174,23.26,.025)
 caja(0x8e8375,0,11.25,2.21,10.73,5.15,.19)
 paño(0,2.335,11.25,10.18,4.76,8,3)
 for(const x of [-5.33,5.33])caja(cal,x,11.25,2.48,.37,5.55,.87)
 for(const y of [8.7,13.81])caja(cal,0,y,2.48,10.99,.34,.87)
 caja(marmol,0,6.29,-.71,22.38,3.28,2.62)
 paño(0,.66,6.3,11.17,2.39,8,2)
 for(const lado of [-1,1]){
  caja(marmol,lado*6.48,2.45,-.71,9.42,4.91,2.62)
  caja(aluminio,lado*1.77,2.49,.79,.14,4.99,.46)
  caja(led,lado*1.77,2.45,1.04,.045,4.86,.07,'luz')
 }
 caja(oscuro,0,4.94,.83,11.17,.31,.49)
 caja(led,0,4.75,.86,3.65,.077,.37,'luz')
 for(const x of [-3.67,3.67]){
  caja(oscuro,x,3.43,.92,2.57,3.69,.13)
  plano(0x829da3,x,3.43,1,2.41,3.48,'vidrio')
  caja(aluminio,x,3.43,1.04,.075,3.68,.13)
  for(const lado of [-1,1])caja(acero,x+.19*lado,3.12,1.16,.07,1.04,.08)
  plano(led,x,3.16,1.095,2.49,.072)
  caja(led,x,5.13,1.04,2.31,.095,.14,'luz')
 }
 for(const x of [-10.15,-6.13,6.13,10.15]){
  tubo(cal,x,2.1,1.08,6.77,.36,.31,12)
  tubo(marmol,x,2.1,1.28,.44,.42,.42,12)
  tubo(aluminio,x,2.1,7.61,.15,.44,.4,12)
 }
 for(let i=0;i<22;i++){
  const x=-11.06+i
  cara(0xb5dce2,[[x,7.83,2.31],[x+.97,7.83,2.31],[x+.97,8.64,5.05],[x,8.64,5.05]])
  cara(acero,[[x,7.74,2.27],[x,8.53,5.11],[x,8.79,5.11],[x,7.92,2.27]])
  cara(aluminio,[[x-.05,7.92,2.26],[x+.05,7.92,2.26],[x+.05,8.76,5.11],[x-.05,8.76,5.11]])
  if(i%2)caja(led,x,7.72,2.93,.4,.08,.15,'luz')
 }
 caja(acero,0,8.59,5.04,22.46,.19,.18)
 caja(led,0,8.5,5.14,22.23,.054,.036,'luz')
 caja(cal,0,7.57,2.36,22.84,.29,.43)
 // Escalinata, jardineras laterales y barandas de acceso.
 // El paso central es continuo al nivel de la calle. Se conservan los
 // escalones a los lados para no elevar el cuerpo del peatón al entrar.
 caja(0xd5c4ad,0,.012,7.24,18.62,.024,7.1)
 caja(marmol,0,.022,5.9,3.4,.04,10.6)
 for(const lado of [-1,1]){
  caja(marmol,lado*6.54,.76,3.12,9.78,1.52,4.76)
  for(let i=0;i<9;i++){
   const z=8.71-i*.383,y=.26+i*.158
   caja(cal,lado*3.48,y*.5,z,3.66,y,.395)
   caja(0xb4886b,lado*3.48,y+.01,z+.145,3.66,.025,.05)
  }
  caja(0x995535,lado*1.58,.053,5.89,.109,.03,10.47)
  caja(0xe8dece,lado*8.18,.82,5.42,5.64,1.64,4.68)
  caja(cal,lado*8.18,1.67,5.42,5.78,.14,4.85)
  caja(0x674735,lado*8.18,1.77,5.42,5.36,.12,4.42)
  for(let i=0;i<11;i++){
   const x=lado*(5.86+i*.47)
   tubo(i%2?0x688c36:0x538242,x,7.12,1.8,.61,.37,.17,6)
   tubo(0x336b3d,x,7.12,2.41,.16,.17,.015,6)
  }
  for(let i=0;i<=4;i++)caja(acero,5.02*lado,.73+i*.342,8.54-i*.81,.073,1.06,.073)
  for(const y of [.85,1.26]){
   const x=5.02*lado
   cara(aluminio,[[x,y,8.64],[x,y+1.47,5.24],[x,y+1.58,5.24],[x,y+.11,8.64]])
   cara(acero,[[x-.07,y+.1,8.64],[x-.07,y+1.57,5.24],[x+.07,y+1.57,5.24],[x+.07,y+.1,8.64]])
  }
  for(let i=0;i<3;i++){
   const x=lado*(4.88+1.43*i)
   tubo(oscuro,x,10.9,.01,.76,.112,.112)
   tubo(0xffc032,x,10.9,.55,.18,.116,.116)
   tubo(0x5e6264,x,10.9,.77,.11,.112,.005)
  }
 }
 // Palma real, con foliolos de distinta longitud a ambos lados del raquis.
 function palma(x,z,base,h){
  const cima=base+h
  tubo(0x9d907e,x,z,base,h-1.13,.27,.145,9)
  tubo(0x879a4a,x,z,cima-1.13,1.15,.15,.22)
  for(let i=0;i<9;i++)tubo(0x80776c,x,z,base+.42+i*.69,.063,.269-i*.008,.26-i*.008)
  for(let j=0;j<13;j++){
   const a=j*2.399+x,u=cos(a),v=sin(a),l=2.79+.56*cos(x+j)
   const verde=[0x264a29,0x3f7837,0x72913c,0x436830][j%4]
   const p=(q,r)=>[x+u*l*q-v*r,cima+q*(1-q)*6.4-q*q*(1.38+1.1*sin(j*2.1))-abs(r)*.78,z+v*l*q+u*r]
   for(let i=0;i<6;i++){
    const f=i/6,t=f+1/6
    for(const dir of [-1,1]){
     const w=dir*(.11+.31*sin(f*PI))
     cara(verde,[p(f,0),p(t,0),p(t+.054,w*.72),p(f+.08,w)])
    }
   }
  }
 }
 for(const lado of [-1,1]){
  palma(lado*6.34,6,1.8,lado<0?12.1:11.6)
  palma(lado*9.81,5.85,1.8,lado<0?10.64:12.8)
  palma(lado*8.3,5.4,1.8,4.16)
 }
 // Palmeras de la Calle 53, retiradas de la desembocadura del parqueadero.
 frente(planta[8],planta[9])
 for(let i=0;i<7;i++){
  const x=-11+i*13.75
  caja(0xcdb5a2,x,.24,2.63,4.88,.48,2.23)
  caja(0x58762f,x,.53,2.63,4.59,.13,2.01)
  palma(x,2.63,.52,11.6+1.55*cos(i*4.1))
 }
 // Lucernarios, lamas y equipos vistos desde el aire.
 marco(1238,1111,-.225)
 for(let i=0;i<4;i++)for(let j=0;j<3;j++){
  const x=-13+i*8.8,z=-23+j*9.37
  caja(aluminio,x,20.97,z,7.45,.74,7.92)
  caja(0x7ca8b3,x,21.45,z,7.11,.3,7.66)
  for(let k=-2;k<=2;k++)caja(cal,x+k*1.28,21.66,z,.1,.16,7.85)
 }
 for(const [x,z] of [[1284,1109],[1215,1173],[1198,1226]]){
  marco(x,z,-.228)
  for(let i=0;i<3;i++){
   const u=8.52*(i-1)
   caja(0x8d948d,u,21.45,0,6.81,1.82,4.38)
   for(let j=0;j<6;j++)caja(oscuro,u,20.85+j*.21,2.21,6.36,.1,.04)
   for(const lado of [-1,1]){
    tubo(oscuro,u+lado*1.69,0,22.28,.31,1.47,1.47,12)
    tubo(acero,u+lado*1.69,0,22.59,.13,1.47,.02,12)
   }
  }
  caja(aluminio,0,21.15,-3.23,25.3,.51,.59)
 }
 for(const [nombre,b] of Object.entries(lotes)){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(b.p,3))
  g.setAttribute('color',new T.Float32BufferAttribute(b.k,3))
  if(b.uv.length)g.setAttribute('uv',new T.Float32BufferAttribute(b.uv,2))
  g.setIndex(b.ind);g.computeVertexNormals();g.computeBoundingSphere()
  const m=new T.Mesh(g,materiales[nombre])
  m.name='Portal · '+nombre
  m.castShadow=nombre==='base'||nombre==='ladrillo';m.receiveShadow=true
  grupo.add(m)
 }
 grupo.userData.iluminar=noche=>{
  materiales.placa.emissiveIntensity=.45+1.08*noche
  materiales.vidrio.emissiveIntensity=.095+1.57*noche
  materiales.luz.emissiveIntensity=.2+2*noche
 }
 grupo.userData.iluminar(0)
 entrada()
 const atrio=plazoleta(T,local,c,s)
 grupo.add(atrio.objeto)
 grupo.userData.interior=atrio.interior
 grupo.userData.dentro=atrio.dentro
 grupo.userData.bloqueo=(x,z,r=0,y=0)=>{
  if(y>22.72||x<1159-r||x>1336+r||z<1038-r||z>1265+r)return false
  const u=(x-X)*c-(z-Z)*s,v=(x-X)*s+(z-Z)*c
  if(y<4.55&&r<=.72&&atrio.paso(u,v,r))return false
  if(v> -2.21-r){
   const w=abs(u)<5.42?8.91:7.85
   if(max(0,abs(u)-11.08)**2+max(0,v-(y<1.74?w:2.13))**2<=r*r)return true
  }
  let dentro=false
  for(let i=0,j=contorno.length-1;i<contorno.length;j=i++){
   const [a,b]=contorno[j],[d,e]=contorno[i]
   if((b>z)!==(e>z)&&x<a+(z-b)*(d-a)/(e-b))dentro=!dentro
   const dx=d-a,dz=e-b,t=max(0,min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)))
   if((x-a-t*dx)**2+(z-b-t*dz)**2<=r*r)return true
  }
  return dentro
 }
 return grupo
}
