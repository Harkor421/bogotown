// Tres locales del mismo lado de la calle 92, de la 52 a la 52C.
// Fuentes, fotos y ajustes a las plantas en norte/rioTiendas.md.
const {cos,sin,atan2,PI}=Math
const acero=0x343836,cal=0xebe9dc,aluminio=0xb8b9b2,sombra=0x252830
const punto=(X,Z,A)=>(x,z)=>[X+cos(A)*x+sin(A)*z,Z-sin(A)*x+cos(A)*z]
const rect=(p,x,z,u,v)=>[p(x,z),p(u,z),p(u,v),p(x,v)].flat()
const caja=d=>(x,y,z,w,h,l,c)=>d.caja(x,y,z,w,h,l,0,c)
function camara(p,x,z,u,v,elevacion){
 const [m,n]=p(x,z),[a,b]=p(u,v)
 return {x:m,z:n,a:atan2(a-m,n-b),elevacion,radio:112}
}

// El atlas reutiliza la misma lámina que los otros locales del barrio.
function aviso(g,id){
 g.textAlign='center';g.textBaseline='middle'
 function texto(t,x,y,n,c,estilo='bold '){
  g.font=estilo+n+'px Arial, sans-serif';g.fillStyle=c;g.fillText(t,x,y)
 }
 if(id==='bernny-92'){
  g.translate(512,64);g.scale(8,1)
  function disco(r,c){
   g.beginPath();g.arc(0,0,r,0,PI*2);g.fillStyle=c;g.fill()
  }
  disco(63,'#653b22');disco(60,'#ffdf91');disco(56,'#fff5d8')
  g.rotate(-.52)
  disco(53,'#166b4f')
  g.beginPath();g.arc(0,0,53,0,PI);g.fillStyle='#ce3c29';g.fill()
  g.save();g.clip()
  g.fillStyle='#fff6d9';g.fillRect(-60,0,120,15);g.restore()
  g.fillStyle='#fff6d9';g.fillRect(-51,-15,102,30)
  texto("Bernny's",0,1,23,'#483429','italic bold ')
  g.rotate(.52);texto('Pizza',21,24,12,'#fff0c8','italic bold ')
 }else if(id==='samoa-giro'){
  g.fillStyle='#184065';g.fillRect(0,0,1024,128)
  g.fillStyle='#ca393a';g.fillRect(0,0,1024,9);g.fillRect(0,120,1024,8)
  g.translate(492,0);g.scale(1.6,1)
  texto('SuperGIROS',0,68,90,'#e8ebdf','italic bold ')
 }else{
  g.fillStyle='#ab2827';g.fillRect(0,0,1024,128)
  g.translate(512,0);g.scale(2.7,1)
  texto('Tienda',0,35,41,'#ffe6c1');texto('Samoa # 2',0,87,62,'#fff5e4')
 }
}

// Lona con caída de frente, costuras, curvatura y ligeras combas entre
// soportes. La chapa opaca interior permite que la marquesina dé sombra.
function toldo(d,x,z,y,w,l,n,paleta){
 const c=caja(d),h=.31
 for(let i=0;i<n;i++){
  const u=x-w*.5+w*(i+.5)/n,t=paleta[i%paleta.length]
  c(u,y+.049,z+l*.5,w/n,.076,l,t)
  if(!d.detalle)c(u,y-.116,z+l,w/n,h,.095,t)
 }
 if(!d.detalle)return
 d.superficie(x,y,z,'Lona del local',T=>{
  const tela=document.createElement('canvas')
  tela.width=512;tela.height=64
  const g=tela.getContext('2d')
  for(let i=0;i<n;i++){
   const a=512*i/n
   g.fillStyle='#'+paleta[i%paleta.length].toString(16).padStart(6,'0')
   g.fillRect(a,0,512/n+1,64)
   g.fillStyle='rgba(55,30,13,.23)';g.fillRect(a,0,1.4,64)
   g.fillStyle='rgba(255,242,217,.21)';g.fillRect(a+1.5,0,.8,64)
  }
  for(let k=0;k<36;k++){
   g.fillStyle=k%2?'rgba(128,67,22,.05)':'rgba(255,253,234,.09)'
   g.fillRect(0,(k*73)%64,512,1.4)
  }
  const map=new T.CanvasTexture(tela)
  map.colorSpace=T.SRGBColorSpace
  const pos=[],uv=[],f=[],m=n*5
  for(let i=0;i<=m;i++){
   const t=i/m,b=sin(t*n*PI)**2
   for(const [j,[v,a,r]] of [[.11,0,0],[.095,l,.56],[.03,l+.094,.69],[-.101,l+.128,.77],[-h+.037,l+.09,.96],[-h,l+.04,1]].entries()){
    pos.push((t-.5)*w,v-b*(.006+j*.008),a+.037*b*r)
    uv.push(t,1-r)
    if(i&&j){
     const k=pos.length/3-1
     f.push(k-7,k-6,k,k-7,k,k-1)
    }
   }
  }
  const base=pos.length/3
  pos.push(...pos);uv.push(...uv)
  f.push(...f.slice().reverse().map(i=>i+base))
  const geometria=new T.BufferGeometry()
  geometria.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geometria.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geometria.setIndex(f);geometria.computeVertexNormals()
  return {geometria,map}
 })
 for(let i=0;i<=n;i++){
  const u=x+w*(i/n-.5)
  d.viga(u,y-.047,z,u,y-.08,z+l,.024,acero)
  if(i%2===0)d.viga(u,y-.48,z,u,y-.086,z+l*.81,.018,acero)
 }
 c(x,y-.085,z+l-.03,w,.054,.056,acero)
}
function baldosas(d,c,x,y,z,w,l,n,m,colores){
 c(x,y-.334,z,w,.64,l,0x928377)
 if(!d.detalle)return
 for(let i=0;i<n;i++)for(let j=0;j<m;j++)
  c(x+w*((i+.5)/n-.5),y-.014,z+l*((j+.5)/m-.5),w/n-.012,.033,l/m-.012,
   colores[(i*7+j*5+i*j)%colores.length])
}
function mostrador(d,c,x,z,y,w,pan=false){
 const marco=pan?0xc9c3af:aluminio
 c(x,y+.89,z,w,1.78,.35,0x292b29)
 for(const i of [-1,1])c(x+i*.486*w,y+.91,z+.25,.042,1.82,.39,marco)
 for(let k=0;k<6;k++)c(x,y+.07+k*.343,z+.276,w,.045,.392,marco)
 if(!d.detalle)return
 const colores=[0xabc86e,0xd3a13e,0xba3930,0xacd2d3,0xe4e1d8,0xdace69,0x396d74]
 for(let k=0;k<5;k++)for(let j=0;j<7;j++){
  const u=x+w*((j+.5)/7-.5)*.95,b=y+k*.343
  if(pan){
   d.esfera(u,b+.169,z+.302,w*.063,.079,.12,k%2?0xe6b468:0xd8b685)
   d.esfera(u,b+.293,z+.256,w*.06,.062,.102,j%2?0xe2c283:0xc78a4e)
  }else{
   const h=.163+.041*((j+k)%3)
   c(u,b+.095+h*.5,z+.292,w*.109,h,.17,colores[(k*3+(j>>1))%7])
   c(u,b+.162,z+.382,w*.088,.038,.015,0xe2dac7)
  }
 }
}

// Dazareth. Planta distrital 32177. El cuerpo central se retranquea
// 80 cm y la vitrina de pan asoma junto al pilar de ladrillo.
const Xd=-2530.7,Zd=-1193.1,Ad=1.203,pd=punto(Xd,Zd,Ad)
function dazareth(d){
 d.orientar(Xd,Zd,Ad)
 const c=caja(d),rojo=0x883c32,blanco=0xe5ded0,piso=0xa7523c
 c(.59,1.086,-1.789,13.01,4.133,13.597,blanco)
 c(-4.982,1.112,5.031,5.63,4.03,5.534,0xbdb7a2)
 c(-5,-.176,8.012,5.572,.503,.441,0x88746a)
 c(5.863,1.033,6.64,3.63,4.096,3.064,rojo)
 c(.901,2.924,6.127,6.431,.394,2.278,rojo)
 c(.94,1.422,5.108,6.419,2.706,.155,0x252422)
 c(.947,-.157,6.632,6.512,.531,3.228,0x795047)
 c(-1.922,1.423,6.146,.42,2.81,2.041,rojo)
 c(2.475,1.43,6.431,.435,2.846,1.54,rojo)
 c(3.967,1.41,6.592,.323,2.793,1.73,rojo)
 c(.237,2.602,7.201,3.88,.311,.103,acero)
 c(3.262,2.566,7.162,1.088,.163,.101,acero)
 // Un hastial en el saliente de la tienda y otra cumbrera blanca detrás.
 d.tejado(.6,3.163,-.62,13.721,1.298,16.988,0x94564b)
 d.tejado(-4.96,3.149,4.86,5.837,.69,6.314,0x938477)
 c(.218,3.094,7.283,4.738,.151,.502,0x9e6754)
 c(.865,2.708,7.737,6.44,.071,1.223,0xb09c72)
 for(let i=0;i<17;i++){
  const w=4.79-(i+.5)*4.79/17
  c(.22,3.148+.074*i,7.16,w,.076,.54,i%2?0x9a493b:0xa95a4a)
 }
 for(const s of [-1,1]){
  d.viga(.22,4.426,7.577,.22+s*2.536,3.133,7.577,.131,blanco)
  if(d.detalle)for(let j=0;j<8;j++)
   d.viga(.22,4.487,7.591-j*.313,.22+s*2.57,3.186,7.591-j*.313,.063,0x74847b)
 }
 // Banda de piezas crema, mortero en las caras frontales y reja lateral.
 c(5.922,3.109,8.198,3.824,.189,.262,blanco)
 for(const [x,z,w] of [[-1.921,7.18,.41],[2.471,7.214,.429],[3.967,7.467,.311],[5.869,8.181,3.59]]){
  if(d.detalle)for(let k=0;k<26;k++){
   c(x,.222+.109*k,z,w,.011,.015,0xad6b59)
   if(w>2)for(let j=0;j<8;j++)c(x-1.666+.416*j+.207*(k%2),.273+.109*k,z,.009,.092,.015,0x995345)
  }
 }
 c(-5,1.519,7.819,4.912,2.278,.052,0x444240)
 d.perfiles(-5,1.534,7.866,4.914,2.382,.042,22,false,acero)
 for(const y of [.548,1.362,2.589])c(-5,y,7.86,4.94,.057,.08,acero)
 toldo(d,-3.461,7.857,2.736,8.657,3.239,6,[0xe8b32e,0xe8b334])
 toldo(d,4.21,8.316,2.688,6.603,2.724,4,[0xbd343d,0xcd4047])
 for(const [x,z] of [[-7.658,10.99],[-.604,10.99],[7.37,10.985]])
  c(x,1.356,z,.074,2.588,.076,acero)
 for(let k=0;k<3;k++)c(-3.49,2.584,8.22+k*1.282,8.352,.071,.049,aluminio)
 // Estante, nevera horizontal, pan y fruta bajo el brazo izquierdo.
 mostrador(d,c,-1.032,6.507,.155,1.086)
 mostrador(d,c,1.489,7.328,.153,1.412,true)
 c(.152,.55,7.847,1.421,.901,.721,0xb72529)
 c(.156,1.051,7.847,1.438,.259,.752,cal)
 c(.152,1.192,7.847,1.426,.041,.695,aluminio)
 c(-3.314,.941,8.63,1.328,1.715,.37,0x242c2e)
 for(let k=0;k<3;k++){
  c(-3.314,.417+k*.505,8.947,1.348,.123,.612,0x315232)
  if(d.detalle)for(let j=0;j<8;j++)d.esfera(-3.89+j*.166,.553+k*.505,9.043,.079,.083,.115,
    [0x789647,0xdaae42,0xcc593c][(k+(j>>2))%3])
 }
 for(let k=0;k<4;k++){
  const u=-1.589+k*.449,t=k===3?0xdfad24:0xb4262c
  c(u,.291,8.869,.416,.33,.336,t)
  c(u,.46,8.869,.342,.023,.273,0x502d23)
  d.perfiles(u,.296,9.052,.353,.281,.027,5,false,k===3?0xc08a25:0x912229)
  if(d.detalle)for(let j=0;j<3;j++)d.tronco(u-.108+j*.108,.538,8.869,.034,.032,.141,0x493a22)
 }
 for(const x of [-1.911,2.48]){
  c(x,1.764,7.245,.334,.576,.027,cal)
  c(x,1.88,7.269,.309,.163,.027,0xb83935)
 }
 baldosas(d,c,-.083,.076,10.065,15.398,3.704,24,6,[piso,0xa95644,0xa85841,0x9d503f])
 c(.041,.048,11.971,15.673,.264,.162,0x979482)
 baldosas(d,c,.038,-.008,12.942,15.638,1.781,29,4,[0xb76450,0xbb6a54,0xb86650])
 c(.021,-.281,13.896,15.61,.444,.128,0x75685c)
 c(.021,-.396,14.26,15.63,.419,.62,0x977367)
 d.orientar()
}

// Bernny’s. La placa 52B-11 marca el frente. Se deja libre la casa de
// dos niveles retirada detrás del 52B-17 y se añade un solo volumen.
const Ab=1.1,[Xb,Zb]=punto(-2499.5,-1243,Ab)(-3.65,-1.9),pb=punto(Xb,Zb,Ab)
function bernny(d){
 d.orientar(Xb,Zb,Ab)
 const c=caja(d),arena=0xb9ae93,teja=0xad5d41,madera=0x976035,marco=0x493221
 c(0,1.381,-.537,10.424,4.624,8.71,arena)
 c(0,3.298,4.388,10.423,.77,1.192,arena)
 for(const [x,w] of [[-4.575,1.278],[-1.873,.249],[1.944,3.522],[4.981,.465]])
  c(x,1.241,4.392,w,3.673,1.187,arena)
 c(-1.876,.007,4.354,4.328,.366,1.33,0x644636)
 for(const [x,w] of [[-2.974,1.852],[-.776,1.804]]){
  c(x,1.607,3.987,w,2.58,.113,x< -2?0x284762:0x8a9b71)
  for(const i of [-1,1])c(x+w*.51*i,1.553,4.922,.06,2.766,.072,marco)
  c(x,2.878,4.936,w,.096,.08,marco)
  c(x,1.591,4.881,w-.117,2.488,.063,x< -2?0x304864:0x728878)
  if(d.detalle){
   c(x-.261,2.757,4.917,1.138,.042,.02,x< -2?0x7fc7d3:0xe9e8d3)
   c(x+.384,2.16,4.921,.061,1.055,.013,x< -2?0x536678:0x90a489)
  }
 }
 for(const x of [-3.029,-2.898])c(x,1.357,4.976,.044,.517,.077,aluminio)
 c(4.234,1.398,4.392,1.068,3.189,1.184,arena)
 c(4.234,1.975,5.002,1.081,.974,.069,0xafc8cd)
 d.perfiles(4.234,1.975,5.05,1.059,.937,.027,5,false,aluminio)
 d.perfiles(4.234,1.975,5.05,1.061,.937,.027,3,true,aluminio)
 c(3.312,3.194,5.043,.465,.462,.13,acero)
 d.cuadricula(3.312,3.194,5.124,.42,.417,aluminio)
 // Cenefa y ménsulas del alero. No se supone otra planta sobre el local.
 c(0,3.661,-.008,10.79,.159,10.226,arena)
 c(0,3.638,5.463,10.682,.14,.938,0x9b654b)
 c(0,3.571,5.039,10.397,.257,.151,teja)
 c(0,3.745,5.932,10.717,.285,.085,teja)
 for(let j=0;j<5;j++){
  const u=-4.831+j*2.389
  d.viga(u,3.099,5,u,3.592,5.893,.034,acero)
  c(u,3.311,5.043,.068,.466,.071,acero)
 }
 for(const x of [-5.143,5.143]){
  for(let j=0;j<3;j++){
   const u=x*1.015,z=-3.45+j*2.819
   c(u,2.293,z,.073,.846,1.576,0x465358)
   c(u,1.857,z,.174,.087,1.719,cal)
   c(u,2.289,z,.167,.867,.05,aluminio)
  }
 }
 // Jardín vertical en la jamba, tablillas de madera y luz sobre la enseña.
 c(-4.581,1.538,5.056,1.114,2.614,.149,marco)
 for(let k=0;k<5;k++){
  c(-4.582,.569+k*.489,5.191,1.139,.103,.25,madera)
  if(d.detalle)for(let j=0;j<4;j++)d.mata(-4.99+j*.261,.619+k*.489,5.174,.245+.058*((j+k)%3),j,
   (j+k)%2?0x517332:0x3e622f)
 }
 c(1.419,1.978,5.046,1.819,1.718,.118,marco)
 for(let k=0;k<8;k++)c(1.419,1.244+k*.209,5.135,1.785,.197,.099,k%3?0xaf733e:0x996333)
 d.panel(1.419,1.977,5.224,0,1.411,1.411,'bernny-92',aviso)
 for(const x of [-4.576,1.415]){
  c(x,2.987,5.198,.23,.087,.394,acero)
  c(x,2.938,5.326,.17,.056,.133,0xffedaf)
 }
 // Taburetes altos sobre el lado derecho y dos mesas más bajas ante la puerta.
 for(let i=0;i<4;i++){
  const u=1.853+i*.877
  c(u,.973,5.574,.525,.081,.406,madera)
  for(const s of [-1,1]){
   c(u+s*.192,.562,5.572,.067,.764,.314,marco)
   if(d.detalle)c(u+s*.192,.519,5.562,.075,.496,.176,0x765437)
  }
  c(u,.499,5.749,.395,.051,.049,marco)
 }
 for(const x of [-3.539,-1.373]){
  c(x,.993,6.492,1.233,.074,.827,madera)
  for(const s of [-1,1]){
   c(x+s*.483,.581,6.493,.097,.81,.603,marco)
   c(x,.671,6.484+s*.663,.523,.076,.488,madera)
   for(const t of [-1,1]){
    c(x+t*.217,.677,6.487+s*.882,.052,1.05,.079,marco)
    c(x+t*.217,.427,6.487+s*.475,.052,.537,.063,marco)
   }
   for(let k=0;k<3;k++)c(x,.815+k*.149,6.488+s*.892,.503,.111,.063,madera)
  }
 }
 baldosas(d,c,0,.173,6.988,10.431,4.036,18,7,[0xba7759,0xa95c47,0xb7694d])
 c(0,-.204,9.19,10.469,.397,.374,0x994933)
 c(0,-.304,9.56,10.488,.264,.371,0x96654b)
 // Jardinera redondeada con la palma que deja ver la placa desde la calle.
 d.tronco(.194,.098,8.818,.968,.968,.603,0xc4ae92)
 d.tronco(.194,.411,8.818,.846,.846,.084,0x5c7737)
 d.arbol(.194,8.818,6.201,'palma')
 for(let k=0;k<13;k++){
  const a=k*2*PI/13,x=.194+.658*cos(a),z=8.818+.658*sin(a)
  d.mata(x,.441,z,.318+.082*(k%3),a,k%2?0x49713a:0x5c8a47)
  if(k%2)d.esfera(x,.674,z,.068,.063,.061,0xdf6644)
 }
 d.orientar()
}

// Samoa 2. Las tres crujías comparten losa y toldo. La pieza de OSM
// cubre solo el extremo junto a la 52C. La prolongación ocupa el vacío
// hasta el predio siguiente, con su propio contorno de colisión.
const Xs=-2462.8,Zs=-1307.1,As=.975,ps=punto(Xs,Zs,As)
function samoa(d){
 d.orientar(Xs,Zs,As)
 const c=caja(d),crema=0xe2cfad,ocre=0xbf914d,azul=0x215377
 c(4.321,3.989,-1.573,14.992,9.761,10.737,crema)
 c(4.321,5.989,4.524,14.992,5.776,1.627,crema)
 c(4.32,3.319,5.44,15.046,.296,.517,0xd8bf9c)
 c(4.32,8.962,-.819,15.187,.173,12.459,cal)
 for(const z of [-6.977,5.339])c(4.321,9.182,z,15.113,.319,.156,crema)
 for(const x of [-3.173,11.817])c(x,9.182,-.812,.16,.319,12.396,crema)
 // Listones ocres entre cinco paños enrejados de cada planta visible.
 for(const y of [4.388,7.221]){
  for(let i=0;i<5;i++){
   const u=-.981+i*1.891
   c(u,y,5.389,1.797,1.379,.115,i%2?0x424445:0x545455)
   c(u,y,5.474,.04,1.365,.053,aluminio)
   c(u,y-.721,5.474,1.818,.081,.213,0xb19571)
   d.perfiles(u,y,5.499,1.77,1.345,.028,8,true,0x76726a)
   d.perfiles(u,y,5.512,1.749,1.325,.033,5,false,0xa69882)
  }
  c(3.735,y+1.014,5.352,12.937,.04,.029,0xb39979)
 }
 for(let i=0;i<=5;i++)c(-1.927+i*1.891,6.193,5.529,.143,5.471,.399,ocre)
 for(const x of [-3.188,11.845])for(let k=0;k<3;k++)for(const y of [4.388,7.221]){
  const z=-4.843+k*3.487
  c(x,y,z,.062,1.347,1.635,0x485257)
  c(x,y-.718,z,.183,.087,1.813,cal)
  c(x,y,z,.093,1.34,.063,aluminio)
 }
 // Columnas, rejas plegadas y fondo de las tres aperturas.
 for(const [x,w] of [[-3.006,.337],[1.811,.365],[5.956,.406],[11.633,.36]])
  c(x,1.68,4.557,w,3.131,1.683,cal)
 c(4.299,2.98,4.596,14.868,.712,1.616,cal)
 c(4.244,1.448,3.881,14.461,2.707,.166,sombra)
 c(4.257,-.106,4.78,14.971,.537,1.918,0x92847b)
 d.bajoMarquesina(4.293,2.564,4.739,14.733,.1,1.748,0xc6beb4)
 for(const x of [8.314,10.297]){
  d.perfiles(x,1.373,5.272,.54,2.442,.067,5,false,cal)
  for(const s of [-1,1])c(x+s*.28,1.381,5.273,.053,2.456,.082,cal)
  for(let i=0;i<7;i++){
   const u=x+(i%2?-.255:.255),a=.16+i*.347
   d.viga(u,a,5.291,2*x-u,a+.344,5.29,.018,cal)
  }
 }
 // Vitrina izquierda, mostrador azul del giro y tienda de la derecha.
 c(-.66,1.405,4.741,3.657,2.249,.139,0x66434b)
 c(-.66,1.83,4.798,3.47,.829,.102,0x2f313b)
 for(const y of [.763,1.144,2.303])c(-.661,y,4.86,3.5,.115,.042,0x9e4548)
 c(2.748,.678,5.019,1.363,1.035,.601,azul)
 c(2.752,1.224,5.015,1.449,.066,.651,aluminio)
 c(2.754,1.587,4.631,1.314,.064,.058,aluminio)
 for(const s of [-1,1])c(2.75+s*.648,1.405,4.616,.047,.509,.073,aluminio)
 for(let k=0;k<5;k++)c(2.746,1.038-k*.143,5.332,.877-k*.083,.031,.016,0xb2cbcb)
 for(let k=0;k<9;k++)c(5.937,.523+.209*k,5.413,.311,.173,.027,
  [0xb93128,0xecc746,0xd0d7ca][k%3])
 mostrador(d,c,6.948,4.681,.169,1.453)
 mostrador(d,c,10.898,4.572,.169,1.057)
 c(7.677,.515,5.122,.47,.714,.336,0xb83534)
 c(7.677,.886,5.132,.515,.093,.395,cal)
 c(3.873,2.869,5.459,3.761,.726,.221,0x152b49)
 d.panel(3.873,2.869,5.59,0,3.687,.663,'samoa-giro',aviso)
 c(7.791,2.961,5.444,1.816,.628,.15,0x9f3328)
 d.panel(7.791,2.965,5.541,0,1.764,.582,'samoa-tienda',aviso)
 // Lona a rayas con retorno sobre la esquina de la 52C.
 const bandas=[0xd14848,0xe4b75a]
 toldo(d,4.281,5.58,3.635,15.283,2.037,10,bandas)
 toldo(d,-4.936,-1.314,3.544,3.273,8.792,4,bandas)
 for(const u of [-6.452,-3.432]){
  for(const z of [-1.14,3.181,7.337])c(u,1.672,z,.088,3.568,.088,acero)
  c(u,3.367,3.117,.089,.112,8.779,acero)
 }
 for(let i=0;i<6;i++)c(-4.936,3.327,-.869+i*1.455,3.273,.091,.07,acero)
 // Acera con sardinel, cajones rojos y topes amarillos.
 c(4.34,-.141,5.839,15.079,.486,.631,0xb3aaa2)
 c(4.329,-.195,6.323,15.031,.307,.349,0x757475)
 // Las seis plazas descienden con el terreno a lo largo del frente.
 for(let k=0;k<6;k++){
  const u=-5.584+k*2.841,y=-.136-.032*k
  c(u+1.42,y-.282,7.844,2.842,.564,2.738,0xa69e93)
  c(u,y+.008,7.852,.117,.026,2.717,0xad493d)
  if(k===5)c(u+2.842,y+.008,7.852,.117,.026,2.717,0xad493d)
  for(const s of [-1,1]){
   const m=u+1.417+s*.605
   c(m,y+.085,6.872,.729,.182,.207,0xdeaa28)
   for(const t of [-1,1])c(m+t*.186,y+.088,6.875,.128,.188,.222,0x373633)
  }
 }
 d.orientar()
}

export const rioTiendas=[
 {id:'riomar-dazareth',n:'Autoservicio Dazareth',dir:'Calle 92 #52-27 · Altos de Riomar',
  ...camara(pd,-4.251,19.774,.017,7.43,-.067),ocultar:[[Xd,Zd]],dibujar:dazareth,
  edificio:{x:Xd,z:Zd,h:4.55,ancho:15.8,encuadre:.581,nombre:'Autoservicio Dazareth'},
  alturaJuego:4.55,pisosJuego:1,
  alcance:'Vitrina, canastas, ladrillo y toldos vistos en foto. Cubierta, costados y posición del segundo vano aproximados.',
  fuente:'https://cl.theinformationspot.com/c/barranquilla/tienda-de-alimentaci%C3%B3n/autoservicio-dazareth'},
 {id:'riomar-bernny',n:'Bernny’s Pizza',dir:'Calle 92 #52B-11 · Altos de Riomar',
  ...camara(pb,1.651,14.827,.347,5.247,-.079),ocultar:[],dibujar:bernny,
  huella:rect(pb,-5.213,-4.894,5.213,4.991),alto:3.89,
  edificio:{x:Xb,z:Zb,h:3.89,ancho:10.43,encuadre:.59,nombre:'Bernny’s Pizza'},
  alcance:'Rótulo circular, terraza y palmera vistos en foto. Edificio añadido en un hueco del plano. Planta y altura estimadas.',
  fuente:'https://wanderlog.com/es/place/details/3369538/bernnys-pizza'},
 {id:'riomar-samoa-2',n:'Tienda Samoa 2 y SuperGIROS',dir:'Calle 92 #52C-07 · Altos de Riomar',
  ...camara(ps,4.031,15.171,4.818,5.512,-.192),ocultar:[[Xs,Zs]],dibujar:samoa,
  solidos:[rect(ps,3.036,-6.932,11.822,5.345)],alto:9.34,alturaJuego:9.34,pisosJuego:3,
  edificio:{x:Xs,z:Zs,h:9.34,ancho:14.99,encuadre:.648,nombre:'Tienda Samoa 2 y SuperGIROS'},
  alcance:'Comercios, ventanas y lona a rayas vistos en foto. Ancho extendido hacia la derecha. Altura y caras ocultas estimadas.',
  fuente:'https://cl.theinformationspot.com/c/barranquilla/tienda-de-alimentaci%C3%B3n/tienda-samoa'}
]
