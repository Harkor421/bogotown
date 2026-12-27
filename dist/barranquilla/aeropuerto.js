// Aeropuerto Internacional Ernesto Cortissoz · Soledad.
// Pista, terminal, pasarelas y estacionamientos basados en las trazas de OSM.
// El eje local X sigue la pista hacia la cabecera 23. Z positivo mira a tierra.
const {PI,sin,cos,hypot,abs,max,min}=Math
const blanco=0xfff7e7,caliza=0xd9d2bd,acero=0x7c8990,carbon=0x263641
const azul=0x2e657e,oro=0xffbe29,rojo=0xe23a30,led=0xffeec4

// Las posiciones se transforman una sola vez al construir cada sector.
// Las balizas lejanas usan puntos para conservar visibilidad desde el aire.
function obra(T,grupo,materiales,solidos){
 const lotes=new Map(),tintas=new Map()
 let x0=0,z0=0,c=1,s=0
 function marco(x=0,z=0,a=0){x0=x;z0=z;c=cos(a);s=sin(a)}
 const mundo=(x,y,z)=>[x0+x*c+z*s,y,z0-x*s+z*c]
 function volumen(x,z,w,d,h){
  const [u,,v]=mundo(x,0,z)
  solidos.push({u,v,c,s,w:w*.5,d:d*.5,h})
 }
 function cara(tinte,puntos,tipo='base',uv){
  if(!lotes.has(tipo))lotes.set(tipo,{v:[],i:[],t:[],uv:[]})
  const L=lotes.get(tipo),n=L.v.length/3
  if(!tintas.has(tinte))tintas.set(tinte,new T.Color(tinte))
  const {r,g,b}=tintas.get(tinte)
  for(const [x,y,z] of puntos){
   L.v.push(x0+x*c+z*s,y,z0-x*s+z*c)
   L.t.push(r,g,b)
  }
  for(let j=2;j<puntos.length;j++)L.i.push(n,n+j-1,n+j)
  if(uv)L.uv.push(...uv)
 }
 function baliza(x,y,z,color){cara(color,[[x,y,z]],'faro')}
 function caja(x,y,z,w,h,d,tinte,tipo) {
  const a=x-w/2,b=x+w/2,l=y-h/2,k=y+h/2,m=z-d/2,n=z+d/2
  const A=[a,l,m],B=[b,l,m],C=[b,l,n],D=[a,l,n],E=[a,k,m],F=[b,k,m],G=[b,k,n],H=[a,k,n]
  if(l>.09)cara(tinte,[A,B,C,D],tipo)
  cara(tinte,[H,G,F,E],tipo)
  cara(tinte,[D,C,G,H],tipo);cara(tinte,[B,A,E,F],tipo)
  cara(tinte,[C,B,F,G],tipo);cara(tinte,[A,D,H,E],tipo)
 }
 function plano(x,z,w,d,y,tinte,tipo='piso'){
  cara(tinte,[[x-w/2,y,z+d/2],[x+w/2,y,z+d/2],[x+w/2,y,z-d/2],[x-w/2,y,z-d/2]],tipo)
 }
 function aviso(texto,x,y,z,w,h,inverso=false){
  const f=inverso?-1:1,u=x-f*w/2,v=x+f*w/2,l=y-h/2,k=y+h/2
  const a=1-texto/8
  cara(0xffffff,[[u,l,z],[v,l,z],[v,k,z],[u,k,z]],'rotulo',
   [.005,a-.123,.995,a-.123,.995,a-.002,.005,a-.002])
 }
 function cerrar(){
  for(const [tipo,L] of lotes){
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(L.v,3))
   g.setAttribute('color',new T.Float32BufferAttribute(L.t,3))
   if(L.uv.length)g.setAttribute('uv',new T.Float32BufferAttribute(L.uv,2))
   if(L.i.length){g.setIndex(L.i);g.computeVertexNormals()}
   g.computeBoundingSphere()
   const m=tipo==='faro'?new T.Points(g,materiales[tipo]):new T.Mesh(g,materiales[tipo])
   m.name='Cortissoz · '+tipo
   m.receiveShadow=tipo!=='faro';m.castShadow=tipo==='base'||tipo==='vidrio'
   grupo.add(m)
  }
  lotes.clear()
 }
 return {marco,mundo,volumen,cara,baliza,caja,plano,aviso,cerrar}
}

function rotulos(T){
 if(typeof document==='undefined')return null
 const c=document.createElement('canvas');c.width=1024;c.height=1024
 const g=c.getContext('2d')
 if(!g)return null
 const textos=['ERNESTO CORTISSOZ','B A R R A N Q U I L L A','SALIDAS   ↑   DEPARTURES',
  'LLEGADAS   ↓   ARRIVALS','INTERNACIONAL','NACIONAL','BAQ','BARRANQUILLA    ·    COLOMBIA']
 g.textAlign='center';g.textBaseline='middle'
 textos.forEach((t,i)=>{
  const y=i*128
  g.fillStyle=i===6?'#ffbf24':'#152d43';g.fillRect(0,y,1024,128)
  g.fillStyle=i===6?'#17304c':'#fff9dc';g.font='bold 94px sans-serif'
  g.fillText(t,512,y+64,974)
  g.fillStyle='#ffbd19';g.fillRect(0,y+118,1024,6)
 })
 const a=new T.CanvasTexture(c);a.colorSpace=T.SRGBColorSpace;a.anisotropy=4
 return a
}
function halo(T){
 if(typeof document==='undefined')return null
 const c=document.createElement('canvas');c.width=c.height=64
 const g=c.getContext('2d')
 if(!g)return null
 const luz=g.createRadialGradient(32,32,0,32,32,32)
 luz.addColorStop(0,'#ffffff')
 luz.addColorStop(.18,'#fffffff0')
 luz.addColorStop(.44,'#ffffff66')
 luz.addColorStop(1,'#ffffff00')
 g.fillStyle=luz;g.fillRect(0,0,64,64)
 return new T.CanvasTexture(c)
}

// Señales de umbral y zona de toma. La numeración queda orientada al piloto.
function pista(red,{marco,plano,caja,baliza,cerrar}){
 const pistas=red.segmentos.filter(s=>s.clase===5)
 if(!pistas.length)return
 const A=pistas[0].a,B=pistas.at(-1).b
 const a=A.z>B.z?A:B,b=a===A?B:A
 const largo=hypot(b.z-a.z,b.x-a.x),angulo=Math.atan2(a.z-b.z,b.x-a.x)
 const ancho=pistas[0].an
 marco(a.x,a.z,angulo)
 plano(largo/2,0,largo,ancho,.037,0x696b70)
 for(let k=0;k<largo;k+=15){
  const d=min(15,largo-k)
  plano(k+d/2,0,d-.11,ancho-.35,.046,k%3===0?0x777879:0x737478)
 }
 for(let k=170;k<largo-160;k+=60)plano(k,0,30,.65,.065,blanco)
 for(const s of [-1,1]){
  plano(largo/2,s*(ancho/2-.71),largo,.45,.065,blanco)
  for(let j=0;j<=50;j++){
   const u=j*largo/50,v=s*(ancho/2+.48),color=j<10||j>40?0xffcb59:0xfff7eb
   caja(u,.21,v,.38,.41,.38,acero)
   caja(u,.49,v,.43,.22,.43,color,'luz');baliza(u,.7,v,color)
  }
 }
 const numeros={0:'75557',5:'74717',2:'71747',3:'71717'}
 for(const f of [1,-1]){
  const origen=f>0?0:largo,p=(u,v,w,d,color=blanco)=>plano(origen+f*u,f*v,w,d,.072,color)
  for(let j=-7;j<=7;j++)if(j)p(23,j*2.71,30,1.68)
  for(let j=-9;j<=9;j++)baliza(origen+f*2,.36,j*2.38,0x44ff8a)
  for(let j=1;j<=6;j++){
   baliza(origen-f*30*j,.4,0,blanco)
   for(const s of [-1,1])baliza(origen-f*30*j,.4,s*3,blanco)
  }
  const digitos=f===1?'05':'23'
  for(let i=0;i<2;i++)for(let j=0;j<5;j++)for(let k=0;k<3;k++){
   if(Number(numeros[digitos[i]][j])&(4>>k))p(89-j*5.3,(i-.5)*10.6+(k-1)*2.66,5.32,2.68)
  }
  for(const s of [-1,1]){
   p(315,s*12.4,45,6)
   for(let j=0;j<3;j++)for(let k=0;k<3-j;k++)p(151+j*300,s*(10.5+2.4*k),23,1.36)
  }
 }
 cerrar()
 // Luces azules en las calles de rodaje, respetando los rumbos de cada curva.
 marco()
 for(const s of red.segmentos){
  if(s.clase!==6||s.l<8)continue
  const n=Math.ceil(s.l/44)
  for(let i=0;i<n;i++)for(const f of [-1,1]){
   const d=f*(s.an/2+.71),u=s.l*i/n
   baliza(s.a.x+s.dx*u-s.dz*d,.38,s.a.z+s.dz*u+s.dx*d,0x307aff)
  }
 }
 cerrar()
}

function torre({caja,cara,baliza,volumen}){
 const z=-28
 volumen(0,z,13,13,40.5)
 const p=(i,r,y)=>[r*cos((i+.5)*PI/4),y,z+r*sin((i+.5)*PI/4)]
 function franja(r,h,R,H,color,tipo){
  for(let i=0;i<8;i++)cara(color,[p(i,r,h),p(i+1,r,h),p(i+1,R,H),p(i,R,H)],tipo)
 }
 franja(5.73,0,5.07,23.2,0xc4bca8)
 for(let i=0;i<8;i++){
  const [x,,u]=p(i,5.48,0);caja(x,12.1,u,.81,24.2,.81,caliza)
 }
 caja(5.81,13.8,z+1,2.31,27.6,4.19,0x998e7e)
 for(let i=0;i<7;i++)caja(.45,3.19+2.59*i,z-5.01,1.25,1.46,.18,carbon)
 franja(5.39,21.73,8.51,23.84,caliza)
 franja(8.51,23.84,8.51,24.65,acero)
 franja(8.51,24.65,8.8,28.1,azul,'vidrio')
 franja(8.81,28.1,9.18,28.6,blanco)
 franja(9.18,28.6,4.55,29.84,caliza)
 franja(4.55,29.84,4.76,32.91,caliza)
 franja(4.76,32.91,5.48,36.62,0x2d5263,'vidrio')
 franja(5.48,36.62,5.91,37.02,blanco)
 franja(5.91,37.02,0,37.8,caliza)
 for(let i=0;i<8;i++){
  const [x,,u]=p(i,8.61,0)
  caja(x,26.2,u,.38,3.91,.38,blanco)
  const [v,,w]=p(i,5.22,0)
  caja(v,34.73,w,.26,3.82,.26,caliza)
  if(i%2===0){
   caja(v,38.6,w,.092,3.4,.092,acero)
   baliza(v,40.34,w,rojo)
  }
 }
 caja(0,39.44,z,.22,4.22,.22,acero)
 caja(0,41.65,z,.34,.34,.34,rojo,'luz')
}


const rumbo=Math.atan2(.764,.645)
const punto=(x,z)=>[2550+x*cos(rumbo)+z*sin(rumbo),12500-x*sin(rumbo)+z*cos(rumbo)]
function terminal(o){
 const {marco,caja,cara,volumen,plano,aviso,baliza}=o
 marco(2550,12500,rumbo)
 // Plataformas de hormigón con juntas y carril de servicio independiente.
 const losas=[[-303,232,-156,-20],[-303,-50,-20,38],[-303,-107,38,100],[64,232,-20,75]]
 for(const [x,X,z,Z] of losas){
  plano((x+X)/2,(z+Z)/2,X-x,Z-z,.011,0x9c9b95)
  for(let i=x;i<X;i+=14){
   const w=min(X-i,14)
   plano(i+w*.5,(z+Z)/2,w-.115,Z-z,.015,(i-x)%56?0xb9b6ac:0xb6b3a9)
  }
  for(let i=z;i<Z;i+=14)plano((x+X)/2,i,X-x,.088,.018,0x898b87)
 }
 for(const [x,X,z] of [[-283,231,-156],[-293,-78,-90],[-284,-119,108],[92,201,78]]){
  plano((x+X)/2,z,X-x,20,.024,0x7e8081)
  plano((x+X)/2,z,X-x,.27,.04,oro)
  for(const s of [-1,1])plano((x+X)/2,z+9.1*s,X-x,.17,.039,oro)
 }
 for(const [x,X,z] of [[-219,-53,-57],[-29,166,-122]]){
  plano((x+X)/2,z,X-x,4.3,.026,0x797976)
  for(let i=x;i<X-2;i+=6)plano(i+1,z,2,.17,.042,blanco)
 }
 const bloque=(x,X,z,Z,h)=>{
  const l=X-x,d=Z-z,u=x+l/2,v=z+d/2
  volumen(u,v,l,d,h)
  caja(u,h/2,v,l,h,d,0xe1e0da)
  caja(u,h+.15,v,l+.85,.47,d+.85,acero)
  caja(u,h+.45,v,l-.56,.25,d-.41,0xe8e5da)
  for(const s of [-1,1]){
   const f=v+s*d*.5
   caja(u,h*.61,f,l-.85,h*.42,.26,azul,'vidrio')
   caja(u,h*.85,f,l+.33,.27,1.07,blanco)
   caja(u,h*.38,f,l+.33,.31,.65,caliza)
   const n=Math.ceil(l/4.12)
   for(let i=0;i<=n;i++){
    const k=x+.32+(l-.64)*i/n
    caja(k,h*.62,f+s*.18,.169,h*.49,.24,metalOscuro)
    if(i%3===1)caja(k,h*.85,f+s*.34,2.76,.075,.11,led,'luz')
   }
   for(let i=0;i<Math.floor(l/9);i++){
    const k=x+4.51+9*i
    caja(k,h*.16,f,6.14,.31*h,.23,carbon)
    caja(k,h*.16,f+.14*s,.16,.31*h,.11,acero)
   }
  }
  for(let i=0;i<Math.floor(l/12);i++){
   const k=x+6.7+12*i
   caja(k,h+.99,v,6.7,.96,3.66,0xaeb7b6)
   caja(k,h+1.49,v,5.94,.1,2.79,0x61747b)
   for(let j=-2;j<=2;j++)caja(k+j*1.2,h+1.59,v,.17,.08,2.82,acero)
  }
 }
 const metalOscuro=0x566168
 bloque(-51,22,-19,85,13.4)
 bloque(22,57,11,61,11.81)
 bloque(-202,-51,5,33,8.38)
 bloque(10,151,-45,-22,9.4)
 bloque(10,46,-57,-45,9.4)
 bloque(124,151,-57,-45,9.4)
 bloque(130,152,-22,-3,9.4)
 bloque(10,27,-22,11,8.4)
 caja(-14,15.4,29,36,3.24,68,0xdad9d3)
 caja(-14,17.16,29,36.68,.26,68.65,blanco)
 for(let i=0;i<8;i++){
  caja(-14,17.41,-1+i*8.46,32.49,.25,3.12,0x6997a4,'vidrio')
  for(const s of [-1,1])caja(-14+9.25*s,17.58,-1+i*8.46,.18,.14,3.12,acero)
 }
 // Voladizo de salidas y marquesina de llegadas.
 caja(-14.3,8.05,85.34,65.74,6.7,.51,0x243944,'vidrio')
 caja(-14.3,11.55,87.24,72.45,.56,5.02,caliza)
 caja(-14.3,4.57,87.24,72.45,.61,5.25,caliza)
 for(let j=0;j<11;j++){
  caja(-47+6.54*j,5.77,86.3,.54,11.54,.54,blanco)
  caja(-47+6.54*j,4.18,87.1,2.57,.1,.31,led,'luz')
 }
 aviso(0,-14.3,12.59,85.75,37.94,1.9)
 for(const s of [-1,1])aviso(s<0?2:3,-14.3+s*17.9,3.74,86.01,16.87,1.04)
 aviso(1,-127,6.03,4.75,34.88,2.27,true)
 aviso(4,79,5.98,-45.24,24.13,2.92,true)
 aviso(5,-134,5.94,33.24,22.13,2.84)
 // Mangas de abordaje. Se conserva el codo de cada pasarela de OSM.
 const mangas=[[[96,-45],[107,-57]],[[138,-57],[148,-71]],[[36,-57],[26,-86]],
  [[-202,25],[-222,25],[-222,42]],[[-178,5],[-178,-9],[-190,-23]],
  [[-137,5],[-138,-8],[-159,-23]],[[-96,5],[-97,-9],[-109,-26]],
  [[-57,5],[-57,-9],[-70,-30]],[[10,-53],[-18,-58]]]
 for(const partes of mangas){
  for(let i=1;i<partes.length;i++){
   const [x,z]=partes[i-1],[X,Z]=partes[i]
   marco(...punto(x,z),rumbo-Math.atan2(Z-z,X-x))
   const l=hypot(X-x,Z-z)
   caja(l*.5,4.87,0,l,2.89,3.53,0xbbc1be)
   caja(l*.5,6.42,0,l,.21,3.78,blanco)
   caja(l,4.86,0,3.98,3.2,4.14,carbon)
   caja(l,1.75,0,.71,3.32,.86,acero)
   for(const s of [-1,1]){
    caja(l*.5,5.1,s*1.79,l,1.29,.18,azul,'vidrio')
    for(let j=1;j<l-1;j+=2.16)caja(j,5.1,s*1.92,.11,1.44,.14,caliza)
   }
  }
 }
 marco(2550,12500,rumbo)
 for(const [x,z] of [[-205,-3],[-161,-3],[-122,-3],[-81,-3],[-37,-46],[55,-55],[115,-53],[166,-69],[-211,65]]){
  caja(x,9.72,z,.28,19.4,.28,acero)
  caja(x,19.5,z,4.42,.73,.65,carbon)
  for(let k=-1;k<=1;k++)caja(x+1.42*k,19.49,z-.37,1.28,.6,.19,led,'luz')
  baliza(x,19.52,z-.6,led)
  // Tractor de equipajes con dos carros bajos.
  caja(x,1.08,z+2.1,2.4,1.05,1.44,oro)
  caja(x+.41,1.91,z+2.1,1.27,.74,1.34,azul,'vidrio')
  for(const k of [1,2]){
   caja(x-3.12*k,.68,z+2.1,2.42,.37,1.49,acero)
   caja(x-3.12*k,1.28,z+2.1,1.89,1.12,1.31,caliza)
  }
  for(let j=0;j<6;j++)caja(x+.7-1.5*j,.38,z+2.1,.61,.59,1.56,carbon)
 }
 torre(o)
}

function hangar({marco,caja,cara,plano,baliza,volumen}){
 marco(1878.6,13303.3,rumbo)
 volumen(0,0,183.2,37.2,16.8)
 plano(0,-45,186,54,.023,0xaaa9a0)
 caja(0,5.6,0,183.2,11.2,37.2,caliza)
 for(let j=-2;j<=2;j++){
  const x=36.6*j
  caja(x,5.36,-18.64,33.82,10.46,.28,0x456478)
  for(let i=-4;i<=4;i++)caja(x+3.61*i,5.36,-18.87,.16,10.64,.25,acero)
  caja(x,10.43,-18.91,33.78,.39,.51,blanco)
  caja(x,9.44,-18.91,33.78,1.19,.31,0x87aabe,'vidrio')
  for(let i=0;i<12;i++){
   const p=(k,z)=>[x-18.3*cos(PI*k/12),11.15+5.61*sin(PI*k/12),z]
   cara(i%2?0xc7ccd0:0xe0e2e3,[p(i,-19),p(i+1,-19),p(i+1,19),p(i,19)])
   for(const s of [-19,19])cara(caliza,[[x,11.15,s],p(i,s),p(i+1,s)])
  }
  baliza(x,16.91,-18,rojo)
  caja(x,11.67,-19.17,2.57,.19,.33,led,'luz')
 }
}

// Avión de pasillo único. El fuselaje se genera por secciones elípticas.
// Las alas tienen diedro y las góndolas quedan suspendidas de dos pilones.
function avion(o,color,k=1){
 const {caja,cara,baliza,volumen}=o
 const p=(x,y,z)=>[x*k,y*k,z*k]
 const b=(x,y,z,w,h,d,t,m)=>caja(x*k,y*k,z*k,w*k,h*k,d*k,t,m)
 // Oclusión bajo el fuselaje fuera del alcance del mapa de sombras.
 const sombra=(x,z)=>[x*k,.084,z*k]
 cara(carbon,[sombra(-1,-16),sombra(-2.4,-9),sombra(-2.4,12),sombra(0,17.4),
  sombra(2.4,12),sombra(2.4,-9),sombra(1,-16)],'sombra')
 for(const s of [-1,1])cara(carbon,[sombra(2.4*s,3.65),sombra(2.4*s,-3.37),
  sombra(16.25*s,-6.7),sombra(16.25*s,-4.51)],'sombra')
 volumen(0,0,4.01*k,36.24*k,5.79*k)
 volumen(0,-2.35*k,33*k,5*k,4.76*k)
 volumen(0,-14.2*k,4.4*k,7.7*k,11.5*k)
 const perfil=[[-18,.39,5.12],[-15,1.02,4.61],[-11,1.76,4.12],
  [-8.1,1.97,3.93],[11.5,1.97,3.93],[14.45,1.87,3.91],[16.21,1.47,3.57],
  [17.45,.84,3.39],[17.99,.22,3.34],[18,0,3.34]]
 const seccion=(j,i)=>{
  const [z,r,h]=perfil[j],a=i*PI/7
  return p(r*sin(a),h+r*cos(a),z)
 }
 for(let i=0;i<14;i++)for(let j=0;j<perfil.length-1;j++){
  const cabina=j===5&&(i<3||i>10)
  cara(cabina?0x194258:i>=5&&i<=8?0xc4ced3:blanco,
   [seccion(j,i),seccion(j,i+1),seccion(j+1,i+1),seccion(j+1,i)])
 }
 for(const s of [-1,1]){
  for(let i=0;i<27;i++){
   const z=-9.12+i*.8,d=i===1||i===25
   const h=d?1.77:.43
   cara(d?acero:0x203f57,[p(s*1.97,4.17-h/2,z-.19),p(s*1.97,4.17-h/2,z+.19),
    p(s*1.97,4.17+h/2,z+.19),p(s*1.97,4.17+h/2,z-.19)])
  }
  b(s*1.96,3.5,1.11,.16,.33,21.51,color)
  const a=p(1.47*s,3.1,3.98),u=p(1.46*s,3.07,-3.06),v=p(17.29*s,4.34,-6.35),w=p(17.31*s,4.34,-4.55)
  cara(0xcbd3d8,[a,u,v,w])
  cara(0x969fa4,[a,w,p(17.31*s,4.19,-4.55),p(1.47*s,2.65,3.98)])
  cara(color,[w,v,p(17.77*s,6.05,-6.72),p(17.73*s,6.05,-6.02)])
  baliza(...p(17.76*s,6.07,-6.51),s<0?0x24ff74:rojo)
  cara(blanco,[p(.67*s,5.17,-12.66),p(.57*s,5.17,-15.66),p(6.14*s,5.57,-17.42),p(6.17*s,5.54,-16.03)])
  // Deriva y bandas de pintura independientes de las aerolíneas comerciales.
  const f=s*.17
  cara(color,[p(f,5.16,-16.7),p(f,5.46,-9.1),p(f,11.49,-14.47),p(f,11.49,-17.53)])
  cara(blanco,[p(f*1.12,7.26,-16.84),p(f*1.12,7.24,-10.96),p(f*1.12,8.19,-11.8),p(f*1.12,8.87,-17.08)])
  b(5.97*s,2.96,1.32,.43,1.25,3.35,acero)
  const motor=(j,r,z)=>p(5.97*s+r*sin(j*PI/6),1.81+r*cos(j*PI/6),z)
  for(let i=0;i<12;i++){
   const aro=(r,a,R,d,c)=>cara(c,[motor(i,r,a),motor(i+1,r,a),motor(i+1,R,d),motor(i,R,d)])
   aro(.77,-.25,1.22,1,color);aro(1.22,1,1.22,3.68,color)
   aro(1.22,3.68,.99,3.83,acero);aro(.99,3.83,.23,3.51,carbon)
   aro(.23,3.51,0,3.92,acero)
  }
  b(s*3.21,1.48,-1.71,.19,2.49,.26,acero)
  b(s*3.21,.51,-1.71,.73,1.02,1.11,carbon)
 }
 b(0,1.39,12,.22,2.34,.26,acero);b(0,.41,12,.73,.82,.89,carbon)
 b(0,5.41,-16.11,.39,.73,1.19,color)
}
function flota(o){
 const {marco,plano}=o
 const posiciones=[
  [-196,-34,0,0xe42342],[-156,-34,0,0x3972b8],[-116,-34,0,0x19afa2],[-78,-35,0,0xef4c27],
  [25,-93,0,0x3a5ca2],[110,-83,0,0xc8364d],[151,-94,0,0xe29325],
  [-185,67,PI,0x3e66a6,.75],[-123,67,PI,0xe23939,.74],[-242,41,PI/2,0x288493,.83],
  [122,32,PI,0xca303f,.79]]
 for(const [x,z,a,color,k=1] of posiciones){
  marco(...punto(x,z),rumbo+a)
  plano(0,0,.28,44,.055,oro)
  for(const s of [-1,1]){
   plano(s*18.15,0,.24,44,.057,0xe8dab6)
   plano(s*9.05,22,18.1,.23,.057,rojo)
  }
  avion(o,color,k)
 }
 o.cerrar()
 // Plataforma de carga al noreste y estacionamiento de hangares al sur.
 marco(3053.4,11606.7,rumbo)
 plano(0,0,158,98,.014,0xb5b3ab)
 for(const [x,z,c] of [[3034,11683,0xea7621],[3101,11564,0x2476a3],[3068,11610,0xb94a4d]]){
  marco(x,z,rumbo)
  avion(o,c)
 }
 o.cerrar()
 for(const x of [-73,-38,42,72]){
  const X=1878.6+x*cos(rumbo)-31*sin(rumbo),Z=13303.3-x*sin(rumbo)-31*cos(rumbo)
  marco(X,Z,rumbo);avion(o,x>0?0x315397:0xed6226,.51)
 }
 o.cerrar()
}

export function aeropuerto(T,red){
 const grupo=new T.Group()
 grupo.name='Aeropuerto Internacional Ernesto Cortissoz'
 const mate=(map=null)=>new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,map})
 const materiales={base:mate(),piso:mate(),luz:mate(),rotulo:mate(rotulos(T)),
  vidrio:new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,metalness:.23,roughness:.22}),
  sombra:new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true,opacity:.33,transparent:true,depthWrite:false}),
  faro:new T.PointsMaterial({map:halo(T),size:2.7,vertexColors:true,transparent:true,opacity:.8,
   blending:T.AdditiveBlending,depthWrite:false})}
 materiales.rotulo.emissiveMap=materiales.rotulo.map
 materiales.rotulo.emissive.setHex(0xffffff)
 materiales.vidrio.emissive.setHex(0xffc795)
 materiales.luz.emissive.setHex(0xffffff)
 materiales.luz.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',
   '#include <emissivemap_fragment>\n totalEmissiveRadiance *= vColor.rgb;')
 }
 const solidos=[],o=obra(T,grupo,materiales,solidos)
 pista(red,o);terminal(o);o.cerrar();hangar(o);o.cerrar();flota(o)
 grupo.userData.iluminar=noche=>{
  materiales.luz.emissiveIntensity=.16+noche*2.76
  materiales.faro.opacity=.14+noche*.83
  materiales.faro.size=.83+noche*2.28
  materiales.vidrio.emissiveIntensity=.018+noche*.41
  materiales.rotulo.emissiveIntensity=.12+noche*.72
 }
 grupo.userData.bloqueo=(x,z,r=0,y=0)=>{
  if(y>42||x<1700-r||x>3240+r||z<11400-r||z>13500+r)return false
  for(const b of solidos){
   if(y>b.h)continue
   const dx=x-b.u,dz=z-b.v
   if(abs(dx*b.c-dz*b.s)<b.w+r&&abs(dx*b.s+dz*b.c)<b.d+r)return true
  }
  return false
 }
 grupo.userData.iluminar(0)
 return grupo
}
