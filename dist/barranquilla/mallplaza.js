import {emblema} from './marcas.js'
import {acabadoLocal} from './vidrios.js'
// Planta del centro comercial y conexión curva sobre la carrera 53.
// OpenStreetMap, vías 742976149 y 1088941142. Las cotas verticales son estimadas.
import {taller,obstaculo,textura} from './buenavista.js'

const planta=[[-2958.9,-1705.4],[-3139,-1788.7],[-3135.3,-1696.5],[-3130.7,-1701.5],
 [-3079,-1685.5],[-3060.6,-1670.2],[-3053.9,-1666.5],[-3001.8,-1641.7]]
const paso=[[-3075.6,-1621],[-3075.8,-1631.6],[-3075.3,-1642.5],[-3073.1,-1650.9],
 [-3070.2,-1657.3],[-3066.7,-1662.6],[-3060.6,-1670.2],[-3053.9,-1666.5],
 [-3060.2,-1659.7],[-3063.8,-1654.4],[-3066.5,-1648],[-3068,-1641.1],
 [-3068.1,-1633.8],[-3066.9,-1618]]
const hielo=0xd2e3dc,marfil=0xd3b89c,grafito=0x384145,aluminio=0xc4c3ba,sol=0xffdfa4
const {cos,sin,ceil,PI}=Math
const cajas55=[[21.87,45.72],[55.669,78.95],[88.128,110.522]]
function acabados(T){
 const mate=map=>new T.MeshLambertMaterial({map:map||null,vertexColors:true,side:T.DoubleSide})
 const jardin=mate(textura(T,1024,256,g=>{
  g.fillStyle='#1f4227';g.fillRect(0,0,1024,256)
  let azar=20
  function r(){azar=(Math.imul(azar,1664525)+1013904223)>>>0;return azar/4294967296}
  const tonos=['#305831','#405c33','#537735','#708443','#193b26','#59803d']
  for(let i=0;i<74000;i++){
   const x=r()*1024,y=r()*256,k=sin(x*.018+cos(y*.023)*1.4)+.54*cos(y*.027+x*.012)+.27*sin(x*.035+y*.03)
   g.fillStyle=tonos[k>.71?3:k>.37?5:k>-.06?2:k>-.6?0:4]
   g.fillRect(x,y,3+r()*5,2+r()*3);g.fillStyle=r()<.4?'#ffff9373':'#030f0a63';g.fillRect(x,y,3,2)
  }
  g.fillStyle='#0e231dc6'
  for(const [x,y,l,h,a] of [[92,39,83,54,.59],[544,62,74,34,-.81],[942,51,104,60,-.42],[530,254,172,48,.46]]){
   g.beginPath();g.ellipse(x,y,l,h,a,0,2*PI);g.fill()
  }
 }))
 const cartel=mate(textura(T,512,512,g=>{
  // Cartel de orientación original. El directorio del centro sitúa El Mercado en el nivel 4.
  g.fillStyle='#17251f';g.fillRect(0,0,512,512)
  for(let i=0;i<1250;i++){
   const x=i*167.7%512,y=i*31.7%512
   if(x>44&&x<468&&y>48&&y<464)continue
   g.fillStyle=['#386c41','#598047','#233b27','#587047'][i%4]
   g.beginPath();g.ellipse(x,y,6,19,cos(i)*1.5,0,2*Math.PI);g.fill()
  }
  g.strokeStyle='#dfc78d';g.lineWidth=3;g.strokeRect(42,45,428,422)
  g.fillStyle='#fff9db';g.textAlign='center';g.font='500 52px system-ui';g.fillText('el mercado',256,150,391)
  g.fillStyle='#ffcd79';g.font='600 32px system-ui';g.fillText('N I V E L',256,231)
  g.font='bold 160px system-ui';g.fillText('4',256,390)
 }))
 function letrero(n,fondo,color){
  const m=mate(textura(T,768,192,g=>{
   g.fillStyle=fondo;g.fillRect(0,0,768,192);g.fillStyle=color
   g.font='italic 154px Georgia'
   g.textAlign='center';g.textBaseline='middle';g.fillText(n,384,97,726)
  }))
  m.emissive.setHex(0xffffff);m.emissiveMap=m.map;return m
 }
 const led=mate(),cristal=new T.MeshStandardMaterial({vertexColors:true,roughness:.19,metalness:.17,side:T.DoubleSide})
 acabadoLocal(cristal,true)
 const piedra=mate(textura(T,512,512,g=>{
  g.fillStyle='#786158';g.fillRect(0,0,512,512)
  let semilla=571
  const azar=()=>((semilla=Math.imul(semilla,1664525)+1013904223)>>>0)/4294967296
  for(let j=0;j<16;j++)for(let i=0;i<8;i++){
   const x=64*i,y=32*j
   g.fillStyle=['#a48e82','#b0988a','#99867c','#aea094','#ab9384'][Math.floor(5*azar())]
   g.fillRect(x,y,63.1,31)
   g.fillStyle='#fff6dd41';g.fillRect(x,y,62.3,1)
   for(let k=0;k<62;k++){
    g.fillStyle=azar()>.5?'#3b2a201d':'#ffedc921'
    g.fillRect(x+azar()*58,y+azar()*29,1+azar()*5,.6+azar()*1.6)
   }
  }
 }))
 // Dos versiones del rótulo, los locales de la carrera 55 y las bandas
 // del puente en una sola textura. Se dibujan también sin conexión.
 const avisos=mate(textura(T,1024,1024,g=>{
  g.textAlign='center';g.textBaseline='middle'
  function texto(t,x,y,w,f,c){
   g.fillStyle=c;g.font=f;g.fillText(t,x,y,w)
  }
  for(const u of [256,768]){
   if(u===256){g.fillStyle='#efeee6';g.fillRect(0,0,512,512)}
   const c=u===256?'#22262c':'#fffcf0'
   g.save()
   g.shadowColor='#110d1866';g.shadowBlur=9;g.shadowOffsetY=4
   if(!emblema(g,'mallplaza',u-230,20,460,411,null)){
    g.strokeStyle='#dc0a45';g.lineWidth=44;g.lineCap='round'
    g.beginPath();g.ellipse(u-23,149,78,94,.62,0,2*PI);g.stroke()
    g.lineWidth=37
    g.beginPath();g.arc(u-28,156,152,-.745,.819);g.stroke()
    g.beginPath();g.arc(u-26,138,147,1.82,2.712);g.stroke()
    texto('mallplaza',u,357,454,'bold 101px Arial',c)
   }
   texto('Buenavista',u+75,438,298,'52px Arial',c)
   g.restore()
  }
  g.fillStyle='#8eaf40';g.beginPath();g.arc(256,708,183,0,2*PI);g.fill()
  texto('Carulla',256,707,318,'italic bold 98px Georgia','#fffde1')
  texto('FreshMarket',256,957,475,'bold 87px Arial','#95b340')
  texto('smart',697,592,289,'bold 114px Arial','#232729')
  texto('fit',897,592,113,'italic bold 117px Arial','#ffc130')
  g.strokeStyle='#ffc130';g.lineWidth=9;g.beginPath();g.arc(794,577,93,.37,2.43);g.stroke()
  g.fillStyle='#c93038';g.fillRect(513,729,511,148);g.fillRect(513,882,511,142)
  texto('Bienvenido a',767,757,446,'32px Arial','#ffefe0')
  texto('mallplaza',767,813,472,'bold 79px Arial','#fffff5')
  texto('¡Hola!',767,953,386,'bold 87px Arial','#fffff5')
 }))
 avisos.alphaTest=.34;avisos.emissiveMap=avisos.map;avisos.emissive.setHex(0xffffff)
 led.emissive.setHex(sol);cristal.emissive.setHex(0xffbb6c)
 cartel.emissiveMap=cartel.map;cartel.emissive.setHex(0xffffff)
 return {base:mate(),jardin,cristal,led,cartel,avisos,piedra,fala:letrero('falabella','#22251f','#e0ed6b')}
}
export function mallplaza(T){
 const grupo=new T.Group(),m=acabados(T),t=taller(T,grupo,m)
 grupo.name='Mallplaza Buenavista'
 function foto(f,a,b,h,k,d,tipo){
  const p=f.p
  t.cara(0xffffff,[p(a,h,d),p(b,h,d),p(b,k,d),p(a,k,d)],tipo,[.001,.001,.999,.001,.999,.999,.001,.999])
 }
 // Los puntos de los dos costados se miden desde esquinas distintas.
 // El bulevar arranca en el vértice 7 y la carrera 55 en el vértice 0.
 function rotulo(f,a,b,h,k,d,c){
  const [x,y,w,l]=[[0,0,512,512],[512,0,512,512],[0,512,512,512],[512,512,512,204],
   [512,729,512,148],[512,882,512,142]][c]
  const [u,v,U,V]=[(x+1)/1024,1-(y+l-1)/1024,(x+w-1)/1024,1-(y+1)/1024]
  const p=f.p
  t.cara(0xffffff,[p(a,h,d),p(b,h,d),p(b,k,d),p(a,k,d)],'avisos',[u,v,U,v,U,V,u,V])
 }
 function sillar(f,a,b,y,h,d){
  const w=(b-a)/9.4,v=(h-y)/9.4,p=f.p
  t.cara(0xffffff,[p(a,y,d),p(b,y,d),p(b,h,d),p(a,h,d)],'piedra',[0,0,w,0,w,v,0,v])
 }
 function vidrio(f,a,b,y,h,d,n,j){
  const {panel}=f
  panel(a,b,y,h,d,0x3f6270,'cristal')
  for(let i=0;i<=n;i++){
   const u=a+(b-a)*i/n
   panel(u-.05,u+.05,y,h,d+.037,0xabb3b0)
  }
  for(let i=1;i<j;i++){
   const v=y+(h-y)*i/j
   panel(a,b,v-.051,v+.051,d+.047,0x8a999e)
  }
 }
 function vitrina(f,a,b,y,h,u,v,r,s,d){
  const {caja}=f
  caja(a,b,y,h,0,d-.36,0x897469)
  sillar(f,a,u,y,h,d);sillar(f,v,b,y,h,d)
  sillar(f,u,v,y,r,d);sillar(f,u,v,s,h,d)
  caja(a,u,y,h,d-.36,d-.012,0x8c736b)
  caja(v,b,y,h,d-.36,d-.012,0x8c736b)
  caja(u,v,y,r,d-.36,d-.012,0x896e65)
  caja(u,v,s,h,d-.36,d-.012,0x70594d)
  vidrio(f,u,v,r,s,d-.257,Math.ceil((v-u)/1.88),Math.ceil((s-r)/2.08))
  for(let j=r+4.32;j<s;j+=4.32){
   f.panel(u,v,j-.318,j,d-.198,0x546366)
   f.panel(u,v,j,j+.056,d-.183,aluminio)
  }
 }
 function jardin(f,a,b,c){
  const {panel,caja}=f
  caja(a,b,4.37,16.28,0,.72,grafito)
  foto(f,a,b,4.41,16.26,.749,'jardin')
  caja(a,b,16.28,25.82,0,.944,hielo)
  panel(a,b,16.28,25.82,.986,0xaccad1,'cristal')
  for(let u=a;u<b;u+=2.32)panel(u,u+.043,16.28,25.82,1.012,0x91a6a9)
  for(let v=16.39;v<25.82;v+=1.54)panel(a,b,v,v+.052,1.026,0x99abad)
  caja(c-4.22,c+4.22,17.48,24.86,.99,1.219,0x797676)
  rotulo(f,c-4.09,c+4.09,17.59,24.73,1.239,0)
  panel(a,b,4.351,4.445,.792,sol,'led')
 }
 function calle99(f){
  const {caja,panel}=f
  vidrio(f,0,16.88,.09,4.38,.133,9,2)
  sillar(f,16.88,43.49,.02,4.42,.171)
  jardin(f,0,43.49,37.58)
  caja(0,8.79,6.74,16.48,.76,1.546,0x272441)
  foto(f,0,8.79,6.86,16.35,1.58,'cartel')
  // Dos crujías laterales y, entre ellas, la caja vertical de vidrio.
  for(const [a,b] of [[43.49,47.18],[52.36,55.51]]){
   for(let j=0;j<4;j++){
    const y=.12+5.45*j
    vidrio(f,a,b,y,y+4.336,.37,3,2)
    caja(a,b,y+4.336,y+5.432,0,.48,0xd9bb9f)
   }
  }
  caja(47.18,52.36,.05,23.27,0,1.077,grafito)
  vidrio(f,47.18,52.36,.1,23.15,1.119,4,12)
  for(const a of [46.87,52.25]){
   caja(a,a+.41,.03,23.2,.07,1.527,0x867267)
   sillar(f,a,a+.41,.03,23.2,1.546)
  }
  caja(45.37,53.74,23.12,24.1,.11,2.851,0x987b6d)
  sillar(f,45.37,53.74,23.12,24.1,2.868)
  panel(45.48,53.63,23.1,23.19,2.887,sol,'led')
  for(const a of [43.89,52.61]){
   caja(a,a+2.78,.02,3.56,.4,.625,0x4a5659)
   vidrio(f,a+.099,a+2.681,.04,3.39,.703,2,1)
   for(const j of [1.23,1.55])caja(a+j,a+j+.058,.91,1.79,.726,.804,aluminio)
  }
  // El cajón de esquina dobla por la carrera 55.
  vitrina(f,55.51,78.241,4.31,23.22,59.332,70.94,6.019,19.241,1.84)
  vidrio(f,55.51,64.64,.079,4.29,.159,5,2)
  panel(64.64,76.79,3.352,4.203,.132,0x4c4d4f,'cristal')
  panel(64.64,76.79,3.276,3.352,.141,aluminio)
 }
 function carrera55(f){
  const {panel,caja}=f
  panel(0,f.l,-.01,24.4,.015,0xba866d)
  panel(0,f.l,.15,1.37,.041,0x806966)
  caja(-2.046,9.968,4.31,23.22,0,1.116,0xa58572)
  sillar(f,-2.046,9.968,4.31,23.22,1.132)
  rotulo(f,.113,8.179,14.275,21.62,1.196,1)
  for(const [a,b] of cajas55){
   vitrina(f,a,b,10.117,23.211,a+.947,b-.955,15.246,21.171,1.963)
   caja(a,b,10.211,10.558,.161,2.13,0x736460)
   caja(a,b,22.983,23.238,.052,2.018,0xbcac9c)
   for(let i=0;i<3;i++){
    const u=a+4.4+i*5.639
    caja(u,u+2.643,23.224,24.018,-1.77,.87,0xc0bcb7)
    for(let k=0;k<5;k++)panel(u+.191,u+2.494,23.352+k*.109,23.411+k*.109,.892,0x61686b)
   }
  }
  for(const [a,b] of [[45.72,55.669],[78.95,88.128]]){
   vidrio(f,a,b,15.281,21.113,.168,4,3)
   caja(a,b,20.951,21.411,.163,1.421,0x785744)
   for(let k=0;k<8;k++){
    const u=a+(b-a)*(k+.5)/8
    caja(u,u+.107,19.914,21.01,.192,1.331,0x745143)
   }
  }
  // Carulla Fresh Market, Smart Fit, Falabella y acceso de vehículos.
  rotulo(f,21.234,33.151,1.453,9.923,.16,2)
  rotulo(f,46.778,60.06,3.824,8.88,.17,3)
  panel(81.3,103.4,5.018,8.564,.163,0x2c2d29)
  foto(f,81.471,103.24,5.111,8.474,.181,'fala')
  for(const a of [61.4,106.44]){
   panel(a,a+8.813,.016,4.306,.179,0x2f3337)
   caja(a-.46,a+9.172,4.263,4.682,.02,1.033,0x977466)
   for(let k=1;k<=2;k++)caja(a+k*2.873,a+.239+k*2.873,.027,4.283,.184,.416,0xac9689)
  }
  vidrio(f,110.535,150.283,15.144,20.853,.322,18,3)
  caja(109.634,151.479,20.802,21.817,0,1.064,0xc1a08e)
  caja(109.634,151.479,14.266,15.189,0,.907,0xcbac91)
  for(const [a,b] of cajas55)panel(a,b,10.178,10.25,2.134,sol,'led')
 }
 t.planta(planta,26.3,0xd0c4b8)
 for(let i=0;i<planta.length;i++){
  const f=t.fachada(planta[i],planta[(i+1)%planta.length]),{l,caja,panel}=f
  // Al fondo de la 55 la rasante queda unos ocho metros bajo la esquina.
  panel(0,l,-13.6,0,0,0x91796d)
  panel(0,l,0,26.3,0,marfil)
  caja(0,l,25.92,26.69,0,.19,aluminio)
  if(i===7){calle99(f);continue}
  if(i===0){carrera55(f);continue}
  if(i===6){
   sillar(f,0,l,.03,17,.142)
   jardin(f,0,l,9.62)
   caja(l-16,l-3,20.4,23.97,1.024,1.139,grafito)
   foto(f,l-16,l-3,20.4,23.97,1.172,'fala')
   caja(l-8.79,l,6.74,16.48,.764,1.542,0x272441)
   foto(f,l-8.79,l,6.86,16.35,1.582,'cartel')
   continue
  }
  if(l<9)continue
  // Las últimas crujías de servicio siguen siendo aproximadas.
  const n=ceil(l/2.3),ancho=l/n
  for(let j=0;j<n;j++){
   const a=j*ancho,b=a+ancho
   if(j%14<6)for(let k=0;k<4;k++){
    const y=.12+5.6*k
    panel(a,b,y,y+5.46,.074,[0x416d78,0x457988,0x324f54,0x36576a][k],'cristal')
    panel(a,b,y+3.82,y+3.91,.087,aluminio)
    panel(a,a+.106,y,y+5.46,.09,grafito)
   }
   if(j%14===6)caja(a,a+.47,0,26.36,0,.6,0x978170)
   panel(a,b,22.7,22.8,.12,sol,'led')
  }
  if(i===3)rotulo(f,l*.56,l*.56+10.92,16.168,24.635,.841,2)
 }
 // La fila central de lucernarios sobresale del techo hacia la calle 99.
 const techo=t.fachada(planta[0],planta[1])
 for(let i=0;i<12;i++){
  const u=8.319+13.71*i
  techo.caja(u,u+7.141,26.3,28.158,-39.5,-35.789,aluminio)
  techo.caja(u-.21,u+7.35,28.158,28.361,-39.69,-35.571,0xe4dcd4)
  vidrio(techo,u+.213,u+6.927,26.415,28.143,-35.717,4,1)
  techo.panel(u+7.141,u,26.3,28.158,-39.51,aluminio)
 }
 // Patios de equipos detrás de los pretiles de la cubierta.
 for(let i=0;i<9;i++){
  const u=22.28+10.645*i
  techo.caja(u,u+5.327,26.3,27.515,-11.65,-8.18,0xb6b4af)
  techo.panel(u,u+5.327,26.3,27.515,-11.669,0x8b8c87)
  for(let k=0;k<5;k++)techo.caja(u+.153+k,u+.958+k,27.515,27.6,-11.182,-8.717,0x6b6f70)
 }
 // Hacia Mallplaza desde Buenavista II. La cara positiva del borde del
 // polígono da al pasillo. Los coches siguen circulando por debajo.
 t.planta(paso,9.38,0xcfb99c);t.planta(paso,15.29,0xd0b392)
 t.planta(paso,14.702,0xf1e3c9)
 for(let i=0;i<paso.length;i++){
  const f=t.fachada(paso[i],paso[(i+1)%paso.length]),{l,caja,panel}=f
  caja(0,l,8.94,9.85,0,.16,0xa2633d)
  caja(0,l,14.73,15.45,0,.16,marfil)
  panel(0,l,9.85,14.73,0,0x497586,'cristal')
  if(i===6||i===13){
   vidrio(f,.027,l-.027,9.42,14.69,.231,6,2)
   continue
  }
  const n=ceil(l/1.035)
  for(let j=0;j<n;j++){
   const a=j*l/n,b=a+l/n,c=[0xffe6aa,0xf2832c,0xe94725,0xffc92e,0xbd2930,0xffeda2][(i+j)%6]
   caja(a,b,9.83,14.74,0,-.28,c)
   panel(a,a+.069,9.85,14.73,-.29,0xf9af49)
   panel(a+.021,b-.021,9.81,14.716,.03,c)
  }
  const m=ceil(l/2.51)
  for(let j=0;j<m;j++){
   const u=j*l/m,v=u+l/m,Y=j%2?9.87:14.7,H=24.57-Y
   for(const [a,c] of [[-.312,0x80472e],[.214,0xd5c3ad]])
    t.cara(c,[f.p(u,Y,a),f.p(v-.23,H,a),f.p(v,H,a),f.p(u+.23,Y,a)])
   caja(u,u+.062,9.42,10.494,.368,.442,0x978975)
  }
  caja(0,l,9.37,9.633,.123,.341,0xc5aa8e)
  for(const y of [10.14,10.427])caja(0,l,y,y+.067,.361,.448,0xa19582)
  panel(0,l,9.32,9.43,-.038,sol,'led')
 }
 function aro(x,z){
  for(let i=0;i<20;i++){
   const a=i*PI/10,b=a+PI/10
   const p=(q,r)=>[x+r*cos(q),14.638,z+r*sin(q)]
   t.cara(0xfff9e3,[p(a,.697),p(a,.759),p(b,.759),p(b,.697)],'led')
  }
 }
 for(const [x,z] of [[-3072.18,-1638.35],[-3068.91,-1648.6],[-3062.64,-1658.9]]){
  aro(x+.97,z+.28);aro(x-.92,z+.61);aro(x-.069,z-.986)
 }
 for(const [x,z,a,c] of [[-3072.59,-1632.63,.084,4],[-3066.82,-1653,.508,5]]){
  const u=1.563*cos(a),v=1.563*sin(a)
  const f=t.fachada([x-u,z+v],[x+u,z-v])
  f.caja(0,f.l,13.397,14.295,-.06,.014,0xc73031)
  rotulo(f,0,f.l,13.397,14.295,.046,c)
  for(const i of [.25,2.817])f.caja(i,i+.024,14.29,14.72,0,.022,0x8a6952)
 }
 t.cerrar()
 const a=obstaculo(planta,0,26.7),b=obstaculo(paso,8.94,15.45)
 const entrada=t.fachada(planta[7],planta[0]),vuelos=[]
 function huella(f,u,v,d,y,h){
  const puntos=[[u,0],[v,0],[v,d],[u,d]].map(([x,z])=>{
   const [X,,Z]=f.p(x,0,z)
   return [X,Z]
  })
  vuelos.push(obstaculo(puntos,y,h))
 }
 huella(entrada,46.87,52.66,1.56,0,23.29)
 huella(entrada,43.89,46.67,.8,0,3.56)
 huella(entrada,52.61,55.39,.8,0,3.56)
 huella(entrada,45.37,53.74,2.87,23.1,24.11)
 huella(entrada,55.51,78.241,1.84,4.31,23.22)
 huella(techo,-2.046,9.968,1.14,4.31,23.22)
 for(const [a,b] of cajas55)huella(techo,a,b,2.13,10.1,23.26)
 grupo.userData.bloqueo=(x,z,r=.5,y=0)=>a(x,z,r,y)||b(x,z,r,y)||
  (x> -3070-r&&x< -2953+r&&z< -1667+r&&z> -1757-r&&vuelos.some(f=>f(x,z,r,y)))
 grupo.userData.iluminar=n=>{
  m.led.emissiveIntensity=.18+2*n;m.cristal.emissiveIntensity=.02+n*.45
  m.fala.emissiveIntensity=m.avisos.emissiveIntensity=.29+1.22*n
  m.cartel.emissiveIntensity=.73+n*.86
 }
 grupo.userData.iluminar(0)
 return grupo
}

// Las vistas se activan desde el mapa sin llevar al peatón al aire.
export const vistasMallplaza=[
 {vista:'portal',nombre:'Esquina de la 55',origen:planta[7],ojo:[-2920.325,1.952,-1714.102],
  rumbo:-1.915774,inclinacion:-.172243,campo:45.916,encuadre:.49},
 {vista:'bulevar',nombre:'Jardín y portal',origen:planta[7],ojo:[-2953.144,2.61,-1652.883],
  rumbo:-.978099,inclinacion:-.254,campo:58,encuadre:.63},
 {vista:'vitrinas',nombre:'Vitrinas',origen:planta[7],ojo:[-2963.519,29.837,-1745.438],
  rumbo:-2.321646,inclinacion:.433429,campo:54,encuadre:.64},
 {vista:'puente',nombre:'Dentro del puente',origen:planta[7],ojo:[-3072.625,11.031,-1626.197],
  rumbo:.168,inclinacion:-.054,campo:66,encuadre:.58}
]
export function accesoMallplaza(q,vista){
 if(q.id!=='mallplaza'||q.recorrer||!vistasMallplaza.some(t=>t.vista===vista))return q
 return {...q,x:-2969.5755,z:-1680.0265,a:-.978099,aPie:true,perspectivas:vistasMallplaza}
}

// La huella cerrada del tablero se usa solo durante la visita a pie.
// Una calzada en las mismas coordenadas no debe activar esta colisión.
const accesos=[
 {id:'buenavista',x:-3072.625,z:-1626.197,a:.041},
 {id:'mallplaza',x:-3060.37,z:-1664.288,a:-2.46}
]
function fueraDelPaso(x,z,r=.33){
 let dentro=false
 for(let i=0,j=paso.length-1;i<paso.length;j=i++){
  const [a,b]=paso[j],[c,d]=paso[i],u=c-a,v=d-b
  const k=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v)))
  if((x-a-k*u)**2+(z-b-k*v)**2<(r+.53)**2)return true
  if((b>z)!==(d>z)&&x<a+(z-b)*u/v)dentro=!dentro
 }
 return !dentro
}
export const pasarela={
 id:'pasarela-buenavista',n:'Puente Buenavista II – Mallplaza',
 origen:planta[7],altura:9.38,bloqueo:fueraDelPaso,
 acceso(lado){
  const {x,z,a}=accesos[lado==='mallplaza'?1:0]
  return {x,z,a,pasarela:true,elevacion:.015}
 },
 salida(p){
  const distancia=t=>Math.hypot(t.x-p.x,t.z-p.z)
  return distancia(accesos[0])<distancia(accesos[1])?'buenavista':'mallplaza'
 },
 suelo:()=>0
}
