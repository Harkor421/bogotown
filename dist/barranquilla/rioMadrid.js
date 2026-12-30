// Calle 85 #59B-65. La entrada de Madrid da a la 85, su costado a la
// carrera 64 y la cara posterior aparece detrás de Laureles del Parque.
// Se conserva el identificador anterior para las visitas ya guardadas.
const X=-1467.4,Z=-1419.8,A=1.003,H=28.08,base=3.82,paso=3
const {sin,cos,atan2}=Math
const punto=(x,z)=>[X+cos(A)*x+sin(A)*z,Z-sin(A)*x+cos(A)*z]
const crema=0xe6e5da,arena=0xd4cebb,marfil=0xf1eee3,piedra=0xded0be
const plata=0xbac3c8,acero=0x939da1,azul=0x3f5264,cristal=0x849eab
const metal=0x49525a,humus=0x463624

// Una textura repetible y un paño recortado bastan para todas las
// hiladas claras de la cara a la 85. El sardinel gira el aparejo 90°.
function ladrillos(T,panos){
 const lienzo=document.createElement('canvas')
 lienzo.width=512
 lienzo.height=256
 const g=lienzo.getContext('2d')
 g.fillStyle='#a5a094'
 g.fillRect(0,0,512,256)
 const tonos=['#eae6d8','#e8e5d8','#e8e6dd','#e3dfd2','#e4e3d8']
 for(let j=0;j<8;j++)for(let i=-1;i<6;i++){
  const x=(i+.5*(j%2))*512/6,y=j*32
  g.fillStyle=tonos[((i+1)*7+j*3)%5]
  g.fillRect(x+1.24,y+1.35,82.74,29.52)
  g.fillStyle='#f2efe7'
  g.fillRect(x+1.24,y+1.35,82.74,1.55)
  g.fillStyle='#cfcbbb'
  g.fillRect(x+1.24,y+29.19,82.74,1.69)
 }
 const map=new T.CanvasTexture(lienzo)
 map.colorSpace=T.SRGBColorSpace
 map.wrapS=map.wrapT=T.RepeatWrapping
 map.anisotropy=4
 const pos=[],uv=[],idx=[]
 for(const [x,y,z,w,h,giro] of panos){
  const j=pos.length/3
  for(const [s,t] of [[0,0],[1,0],[1,1],[0,1]]){
   const a=x+w*(s-.5),b=y+h*(t-.5)
   pos.push(a,b,z)
   if(giro)uv.push((t*h)/1.344,a/.672)
   else uv.push(a/1.344,b/.672)
  }
  idx.push(j,j+1,j+2,j,j+2,j+3)
 }
 const geometria=new T.BufferGeometry()
 geometria.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geometria.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geometria.setIndex(idx)
 geometria.computeVertexNormals()
 return {geometria,map}
}
function ventana(c,x,y,z,w,h,n,tono,cerca){
 c(x,y,z,w,h,.094,metal)
 c(x,y,z+.06,w-.111,h-.112,.053,tono)
 if(cerca){
  for(let k=0;k<=n;k++)c(x+(k/n-.5)*w,y,z+.099,.047,h,.047,plata)
  for(const s of [-1,1])c(x,y+s*.496*h,z+.097,w+.045,.053,.051,plata)
 }
}

// Dos miradores acristalados sobre la entrada y dos laterales en cada
// ala. Las barandas de los últimos quedan retiradas y llevan lamas.
function balcon(c,x,w,z,vidrio,cerca){
 c(x,.106,(5.815+z)/2,w,.212,z-5.815,marfil)
 ventana(c,x,1.464,5.901,w-.187,2.536,3,azul,cerca)
 if(vidrio){
  c(x,.378,z-.094,w,.397,.196,crema)
  c(x,.934,z-.059,w-.062,.731,.063,cristal)
  c(x,1.313,z-.057,w,.051,.065,plata)
  for(const s of [-1,1]){
   c(x+s*(w-.171)*.5,.387,z-.449,.172,.394,.906,crema)
   c(x+s*(w-.09)*.5,.932,z-.428,.062,.732,.816,cristal)
   c(x+s*(w-.09)*.5,1.313,z-.428,.061,.056,.858,plata)
  }
  if(cerca)for(let k=0;k<=4;k++)c(x+(k/4-.5)*(w-.092),.927,z-.026,.028,.719,.033,acero)
 }else{
  c(x,.68,z-.402,w,.968,.086,0x596371)
  c(x,1.181,z-.381,w,.05,.092,plata)
  if(cerca){
   for(let i=0;i<8;i++)c(x,.313+i*.109,z-.349,w,.046,.049,acero)
   for(let k=0;k<3;k++)c(x+(k-1)*(w-.143)*.5,.704,z-.324,.04,.942,.071,plata)
  }
 }
}
function planta(c,cerca){
 // Los huecos del fondo, visibles desde Laureles, siguen la
 // reconstrucción anterior en su posición original.
 for(const [u,l] of [[-10.931,2.051],[-6.223,1.359],[-.982,1.749],[4.913,.812],[9.291,1.628]]){
  const h=l<1?.501:1.23,y=l<1?2.003:1.576
  c(u,y,-7.541,l+.105,h+.103,.084,acero)
  c(u,y,-7.599,l,h,.063,azul)
  if(cerca){
   c(u,y,-7.664,.052,h,.039,plata)
   c(u,y-h*.5,-7.611,l+.168,.066,.252,crema)
  }
 }
 for(const s of [-1,1]){
  for(const u of [-5.131,-1.766,1.606,4.387]){
   c(s*13.732,1.592,u,.137,1.388,2.039,acero)
   c(s*13.829,1.592,u,.076,1.274,1.918,azul)
   if(cerca)c(s*13.901,1.592,u,.031,1.281,.068,plata)
  }
  balcon(c,s*2.415,3.918,7.728,true,cerca)
  balcon(c,s*6.671,2.779,7.13,false,cerca)
  balcon(c,s*11.652,3.408,7.069,false,cerca)
  ventana(c,s*4.818,1.702,7.157,.629,1.263,2,azul,cerca)
  ventana(c,s*8.995,1.841,7.068,.684,.584,2,azul,cerca)
  if(cerca){
   c(s*4.819,1.029,7.196,.737,.067,.211,arena)
   c(s*8.991,1.513,7.152,.782,.069,.167,arena)
  }
 }
}
// Se generan los lienzos de la fachada independientemente del molde
// repetido. La textura permanece completa al volver a cargar una celda.
function torre(d,c,tela){
 c(0,(base+H)/2,-.825,27.44,H-base,13.366,crema)
 c(0,H-.128,-.053,27.646,.256,15.183,marfil)
 c(-4.554,15.933,-7.728,.868,24.133,.519,arena)
 c(-7.359,15.926,-7.954,.576,24.117,.926,crema)
 for(const [u,w,z] of [[0,.93,7.128],[4.832,.937,7.108],[9.004,1.921,7.024],[13.557,.379,7.015]]){
  for(const s of u?[-1,1]:[1]){
   c(s*u,(base+H)/2,(z+5.737)/2,w,H-base,z-5.737,crema)
   tela(s*u,(base+H)/2,z+.013,w,H-base)
  }
 }
 for(let j=0;j<8;j++){
  const y=base+j*paso
  d.planta('riomar-madrid-piso',0,y,0,0,1,emitir=>planta(emitir,d.detalle))
  for(const s of [-1,1]){
   tela(s*2.415,y+.101,7.739,3.912,.202,true)
   tela(s*2.415,y+.355,7.745,3.912,.306)
   tela(s*2.415,y+.54,7.744,3.912,.078,true)
   tela(s*6.671,y+.106,7.141,2.773,.212,true)
   tela(s*11.652,y+.106,7.08,3.402,.212,true)
  }
 }
}

function placa(g){
 g.textAlign='center'
 g.textBaseline='middle'
 g.save()
 g.translate(512,0)
 g.scale(2.23,1)
 for(const s of [1,0]){
  g.fillStyle=s?'#636467':'#a6aab1'
  g.font='600 21px Georgia,serif'
  g.fillText('E D I F I C I O',s,16+2*s)
  g.font='bold 63px Georgia,serif'
  g.fillText('M A D R I D',s,62+2*s)
  g.font='bold 27px Georgia,serif'
  g.fillText('59B-65',s,108+2*s)
 }
 g.restore()
}
function acceso(d,c,tela){
 c(0,1.427,-1.912,27.429,4.774,11.206,crema)
 c(0,3.663,5.427,27.438,.332,4.046,marfil)
 c(-.032,1.629,4.512,6.758,3.915,2.734,arena)
 // La abertura sobre el letrero corre hasta el pilar del vestíbulo.
 c(-6.629,1.101,5.638,6.358,3.163,.339,crema)
 tela(-6.629,1.289,5.826,6.362,2.296)
 tela(-6.629,2.563,5.826,6.362,.241,true)
 d.panel(-6.151,1.923,5.858,0,2.623,.727,'riomar-madrid',placa)
 for(const [x,w] of [[-10.114,.639],[-3.135,.691],[3.23,.636],[8.834,.722],[12.828,.726]]){
  c(x,1.327,5.547,w,4.359,.846,crema)
  tela(x,1.75,5.982,w,3.491)
 }
 // Vidrio oscuro con cuatro paños fijos y dos hojas centrales.
 for(const [x,w,z,n] of [[.059,5.652,5.947,6],[4.297,1.473,5.821,1]]){
  ventana(c,x,2.024,z,w,2.962,n,0x263947,d.detalle)
  c(x,3.082,z+.111,w,.062,.045,plata)
  if(n===6){
   for(const s of [-1,1])c(x+s*1.88,1.695,z+.114,1.881,.048,.042,plata)
  }else c(x,1.695,z+.116,w,.048,.042,plata)
 }
 for(const s of [-1,1]){
  c(.062+s*.097,1.695,6.137,.028,.949,.044,plata)
  if(d.detalle)for(const a of [-1,1])c(.061+s*.098,1.694+a*.376,6.098,.034,.033,.118,acero)
 }
 // Descanso y tres peldaños de piedra clara con el borde despejado.
 c(1.118,-.111,6.292,7.936,1.24,2.826,piedra)
 c(1.107,.537,6.727,7.956,.066,1.988,marfil)
 for(let i=0;i<3;i++){
  const t=.381-i*.181,z=7.905+i*.402
  c(1.101,(t-.814)*.5,z,7.948,t+.814,.403,piedra)
  c(1.101,t+.018,z+.018,7.974,.039,.419,marfil)
 }
 if(d.detalle){
  for(let i=0;i<9;i++)c(-2.413+.858*i,.571,6.832,.008,.006,1.754,arena)
  for(let i=0;i<4;i++)c(-6.365+4.22*i,3.496,6.509,.391,.057,.35,0xfdf5da)
 }
 // Bajo el vuelo del ala derecha se ve una baranda exterior.
 c(10.511,.019,6.45,4.773,1.075,.192,crema)
 for(const h of [.711,1.103])c(10.512,h,6.458,4.781,.047,.066,plata)
 for(let i=0;i<5;i++)c(8.197+1.145*i,.809,6.461,.046,.559,.054,acero)
}
function flores(d,x,y,z,i){
 const a=sin(i*12.1)*.45,h=.284+.094*cos(i*12.2)
 d.esfera(x,y+h*.447,z,.263,h*.684,.291,i%3===0?0x435c21:0x526732)
 if(!d.detalle)return
 for(let j=0;j<7;j++)d.mata(x,y+h*.228,z,.358+.117*cos(2.392*j+i),a+j*2.392,j%3?0x4c6c26:0x728331)
 if(i%3===1)return
 const r=y+h+.202
 d.viga(x,y+h*.446,z,x+a*.159,r,z+.016,.009,0x6d7f35)
 for(let k=-1;k<=1;k++)d.esfera(x+a*.159+k*.022,r+.028*cos(k*2),z+.019,.021,.051,.014,k?0xe88629:0xffb536)
}
function antejardin(d,c,tela){
 // Jardinera con borde de ladrillo de canto y flores naranjas.
 const x=-6.624,z=7.688
 c(x,-.031,z,7.358,1.087,3.643,crema)
 c(x,.507,z,7.062,.081,3.317,humus)
 for(const s of [-1,1]){
  c(x+3.604*s,.548,z,.169,.104,3.671,marfil)
  c(x,.548,z+1.763*s,7.331,.099,.125,marfil)
 }
 tela(x,.312,9.524,7.299,.381,true)
 const n=d.detalle?17:11
 for(let i=0;i<n;i++)for(let j=0;j<3;j++)
  flores(d,x-3.169+i*6.338/(n-1)+.091*sin(i+j),.53,6.593+j*1.109+.201*cos(2.697*i+j),i*3+j)
 for(let j=0;j<3;j++)flores(d,5.259+j*.243,.245,7.136+.385*cos(j),55+j)
 c(5.503,-.169,7.163,1.302,.792,1.723,piedra)
 if(d.detalle){
  for(let j=0;j<3;j++){
   const x=-9.259+.154*j,z=7.957+.319*j,h=1.591+.327*j
   d.viga(x,.573,z,x+.19,h,z,.03,0x70503e)
   for(let k=0;k<12;k++)d.mata(x+.198,h-.388*k/12,z,.624,j+k*2.372,k%2?0x41712b:0x35572a)
  }
 }
 // Explanada con ligera pendiente transversal hacia el parque.
 for(let i=0;i<18;i++){
  const x=-12.571+i*1.472,y=-.046-.041*x
  const desde=x< -2.8?9.516:x<4.736?8.892:5.691
  c(x,y-.346,(desde+15.224)/2,1.475,.692,15.224-desde,0xa8a8a7)
 }
}
const [x,z]=punto(-7.033,25.292),[u,v]=punto(-.517,6.81)
export const rioMadrid=[{
 id:'riomar-torre-parque-64',n:'Edificio Madrid',dir:'Calle 85 #59B-65 · Riomar',
 x,z,a:atan2(u-x,z-v),elevacion:-.222,radio:124,
 pisosJuego:9,alturaJuego:H,ocultar:[[X,Z]],
 edificio:{x:X,z:Z,h:H,ancho:27.69,encuadre:.542,nombre:'Edificio Madrid'},
 alcance:'Placa 59B-65, ladrillo claro, vestíbulo, jardineras y balcones en dos fotos. Repetición de pisos y cubierta estimadas',
 fuente:'https://grupovpglobal.com/inmobiliaria/',
 dibujar(d){
  d.orientar(X,Z,A)
  const c=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t),panos=[]
  const tela=d.detalle?(...p)=>panos.push(p):()=>{}
  torre(d,c,tela)
  acceso(d,c,tela)
  antejardin(d,c,tela)
  if(d.detalle)d.superficie(0,0,0,'Ladrillo claro del Madrid',T=>ladrillos(T,panos))
  d.orientar()
 }
}]
