// Carrera 57 #91-55. Foto frontal y trazado en norte/rioCanoa.md.
const X=-2232.2,Z=-1584.1,A=2.497
const {sin,cos,atan2,hypot}=Math
const punto=(x,z)=>[X+cos(A)*x+sin(A)*z,Z-sin(A)*x+cos(A)*z]
const blanco=0xf1f1ed,hueso=0xe9eae7,perla=0xd8d9d6,marco=0xc7cac7
const hierro=0x2b2d30,metal=0x4a5053,cemento=0x928678,gris=0xb6ada2,arcilla=0xad6250
const base=2.529,paso=3.057,H=base+3*paso+.273

// Paños de izquierda a derecha al mirar desde la 57. El último valor
// indica las hojas de vidrio. En los retranqueos hay ventanas enrejadas.
const frente=[
 [-12.16,8.143,0],[-11.826,8.143,-1],[-10.791,8.143,0],
 [-10.791,9.983,0],[-10.352,9.983,5],[-6.152,9.983,2],
 [-4.846,8.681,-1],[-3.971,8.681,0],[-3.971,11.421,2],
 [-3.971,13.041,0],[-3.429,13.041,2],[-3.429,14.417,2],
 [-1.387,14.417,3],[1.199,11.893,0],[1.199,10.633,2],
 [2.565,10.633,0],[2.565,11.627,0],[3.463,11.627,0],
 [3.463,10.226,0],[4.13,10.226,6],[11.865,5.729,0],
 [12.16,5.729,0]
]
const cortina=[[0x86776d,0x9a9b8e,0x968679],[0x272832,0x413c39,0x583e37],[0x989d9b,0xadaeaa,0x807a72]]
const tonos=[[0xafb6b6,0x949e9f,0x9ba9ab],[0x534541,0x48444b,0x383942],[0x736457,0x4f4543,0x635449]]
function modulo(d,j,x,z,a,w,n,t){
 const y=base+j*paso,C=cos(a),S=sin(a)
 const caja=(m,h,p,b,l,f,color)=>d.caja(x+m*C+p*S,y+h,z-m*S+p*C,b,l,f,a,color)
 if(!n){
  caja(0,paso*.5,.009,w+.044,paso-.002,.156,hueso)
  return
 }
 const pequeno=n<0,alto=pequeno?.59:1.383,centro=pequeno?1.79:1.712
 const h1=centro-alto*.5,h2=centro+alto*.5
 const color=t===19?[0x647c83,0x374553,0x272c34][j]:t<8?cortina[j][0]:tonos[j][0]
 caja(0,h1*.5,.013,w+.048,h1,.211,blanco)
 caja(0,(paso+h2)*.5,.012,w+.048,paso-h2,.211,blanco)
 caja(0,centro,.031,w+.029,alto,.069,pequeno?0x495254:color)
 caja(0,h1,.103,w+.039,.055,.097,marco)
 if(!d.detalle)return
 caja(0,h2-.032,.089,w+.019,.052,.057,marco)
 if(pequeno){
  for(let i=-2;i<=2;i++)caja(w*i*.21,centro,.124,.027,alto,.029,perla)
  for(const s of [-1,1])caja(0,centro+s*.104,.133,w,.032,.028,perla)
  return
 }
 for(let k=0;k<n;k++){
  const u=w*((k+.5)/n-.5),f=w/n
  const tono=t===19?color:t<8?cortina[j][(k+t)%3]:tonos[j][(k+t)%3]
  caja(u,centro,.076,f-.019,alto-.096,.022,tono)
  if(j!==1&&t!==19&&k%2===0){
   for(let l=0;l<3;l++)caja(u+f*(-.394+.059*l),centro,.091,.019,alto-.103,.012,0xbab6ac)
  }
  caja(u-.49*f,centro,.107,.043,alto,.051,marco)
 }
 caja(.492*w,centro,.107,.049,alto,.054,marco)
}
// Las alas laterales y la parte posterior son una aproximación común
// a los tres niveles. Comparten una sola malla en cada escala.
function costados(c,detalle){
 for(const s of [-1,1]){
  c(s*12.152,1.502,-4.603,.086,3.06,20.36,hueso)
  for(const z of [-11.812,-6.411,-.753,3.088]){
   c(s*12.227,1.693,z,.077,1.334,2.357,0x475963)
   c(s*12.279,1.017,z,.219,.065,2.412,perla)
   if(detalle)for(let j=0;j<4;j++)c(s*12.284,1.691,z+(j-1.5)*.782,.056,1.379,.051,marco)
  }
  for(const x of [2.008,6.201,10.266]){
   c(s*x,1.669,-14.814,2.741,1.293,.071,0x51626c)
   c(s*x,1.006,-14.85,2.772,.085,.183,hueso)
   if(detalle)for(let k=-1;k<=1;k++)c(s*x+.905*k,1.661,-14.875,.054,1.33,.069,marco)
  }
 }
}
function miradores(d,c){
 // Un solo sólido cierra la cubierta, los chaflanes y el fondo de las
 // ventanas. El contorno se transforma del plano x,z al plano x,-z.
 d.superficie(0,base,0,'Miradores del Canoa',T=>{
  const planta=new T.Shape()
  planta.moveTo(-12.16,14.789)
  for(const [x,z] of frente)planta.lineTo(x,-z)
  planta.lineTo(12.16,14.789)
  planta.closePath()
  const geometria=new T.ExtrudeGeometry(planta,{depth:H-base,bevelEnabled:false})
  geometria.rotateX(-Math.PI*.5)
  return {geometria}
 })
 for(let j=0;j<3;j++){
  const y=base+j*paso
  d.planta('riomar-canoa',0,y,0,0,1,emitir=>costados(emitir,d.detalle))
  for(let i=0;i<frente.length-1;i++){
   const [u,v,n]=frente[i],[x,z]=frente[i+1]
   modulo(d,j,(u+x)*.5,(v+z)*.5,atan2(v-z,x-u),hypot(x-u,z-v),n,i)
  }
  // Aplique sobre el paño blanco de la esquina en diagonal.
  if(d.detalle){
   d.caja(.305,y+.429,13.064,.137,.373,.099,.773,metal)
   d.caja(.357,y+.441,13.109,.074,.259,.056,.773,0xe2e3d5)
  }
  for(let i=0;i<5;i++)c(2.999,y+1.117+i*.122,11.737,.89,.064,.093,marco)
 }
}

function placa(g){
 g.textAlign='center'
 g.textBaseline='middle'
 g.font='bold 102px Arial,sans-serif'
 for(let i=0;i<5;i++){
  g.fillStyle='#969994'
  g.fillText('CANOA'[i],116+i*201,73)
  g.fillStyle='#3e4143'
  g.fillText('CANOA'[i],110+i*201,65)
 }
}

function bajos(d,c){
 // Bajo el mirador izquierdo se distingue el garaje en sombra y la
 // franja rojiza de su pared de fondo. Se conserva un paso hasta ella.
 c(0,1.051,-5.026,24.362,2.976,19.804,hueso)
 c(-11.427,1.005,7.491,1.486,3.089,5.439,perla)
 c(-5.372,1.034,7.536,.663,3.006,5.376,hueso)
 c(-8.194,1.012,4.936,5.018,2.932,.173,0x575758)
 c(-8.199,.554,5.034,5.01,.353,.061,0x913a2c)
 // La rampa arranca por encima del terreno de la manzana.
 const tramos=d.detalle?32:10
 for(let i=0;i<tramos;i++){
  const t=(i+.5)/tramos
  c(-8.188,-.092-.497*t,4.796+t*12.315,5.035,.49,12.315/tramos+.005,gris)
 }
 c(-8.786,2.378,9.504,6.852,.307,1.463,blanco)
 c(-8.786,2.747,10.279,6.852,.494,.217,hueso)
 d.panel(-8.206,2.639,10.402,0,1.725,.262,'riomar-canoa',placa)
 // Entrada a la derecha del portón, bajo una marquesina blanca.
 c(-4.396,.939,6.437,2.069,3.202,3.522,perla)
 c(-4.431,.921,8.226,1.502,2.486,.11,0x223038)
 c(-4.519,2.506,10.433,1.967,.225,4.658,blanco)
 for(let i=0;i<8;i++)
  c(-4.474,-.358-i*.031,8.692+i*1.109,1.776,.478,1.111,0xd5c9b8)
 for(const x of [-5.321,-3.661])c(x,.984,11.804,.179,2.906,.195,hueso)
 if(d.detalle){
  c(-4.426,.886,8.299,.067,2.425,.081,marco)
  c(-4.336,.646,8.352,.042,.428,.065,perla)
  for(const u of [-5.228,-3.801]){
   c(u,-.082,11.967,.415,.467,.457,arcilla)
   for(let i=0;i<6;i++)d.mata(u,.129,11.964,.462,.99*i,0x4e722e)
  }
 }
 c(-.841,.984,9.119,5.437,3.09,9.946,hueso)
 c(1.629,1.021,7.073,4.663,3.033,5.052,blanco)
 d.caja(7.684,.942,5.816,8.752,3.182,2.967,.52,perla)
 // Las rejas del piso bajo abarcan ambos lados del mirador.
 for(const [x,z,w,a] of [[-.857,14.124,4.782,0],[3.198,9.638,1.297,0],[7.81,7.612,7.901,.52]]){
  const S=sin(a),C=cos(a)
  d.caja(x,.982,z,w,1.347,.133,a,0x2c3439)
  for(const y of [.271,1.698])d.caja(x+S*.066,y,z+C*.066,w+.074,.091,.163,a,perla)
  if(!d.detalle)continue
  const n=Math.floor(w/.138)
  for(let k=0;k<n;k++){
   const u=w*((k+.5)/n-.5)
   d.caja(x+.124*S+u*C,.986,z+.124*C-u*S,.034,1.355,.038,a,hierro)
  }
  d.caja(x+.129*S,1.096,z+.129*C,w,.04,.05,a,hierro)
 }
}

function verja(d,c,x1,x2,puerta){
 const x=(x1+x2)*.5,w=x2-x1,z=16.978,b=puerta?-.339:-.129
 if(!puerta)c(x,-.676,z,w,1.115,.193,cemento)
 for(const y of [b+.075,1.39,1.546])c(x,y,z,w,.057,.064,hierro)
 const n=Math.ceil(w/(d.detalle?.149:.412))
 for(let i=0;i<n;i++){
  const p=x1+(i+.5)*w/n
  c(p,(b+1.579)*.5,z,d.detalle?.028:.061,1.589-b,.041,hierro)
  if(d.detalle){
   c(p,1.636,z,.025,.118,.035,hierro)
   if(i%2===0)d.esfera(p,1.651,z,.038,.049,.036,metal)
  }
 }
 if(puerta)for(const u of [x1+.057,x,x2-.057])c(u,.633,z,.077,1.875,.091,hierro)
 else for(let u=x1+.196;u<x2;u+=2.653)c(u,.68,z,.093,1.739,.104,hierro)
}

function jardines(d,c){
 for(const [x,w] of [[-12.134,3.234],[4.904,17.681]]){
  c(x,x<0?-.594:-.854,13.402,w,1.063,7.072,0x758d43)
 }
 c(8.741,-.813,9.215,10.084,.945,3.356,0x718640)
 for(const [x,y,z,h] of [[-12.413,-.069,14.399,1.208],[-11.721,-.069,14.968,1.018],
  [-11.376,-.069,14.863,1.439],[5.16,-.356,15.28,.631],[8.623,-.311,14.621,.91]]){
  d.esfera(x,y+h*.395,z,.423,h*.527,.435,x<0?0x6f2837:0x426135)
  if(d.detalle)for(let i=0;i<16;i++)d.mata(x,y+h*.32,z,h*.79,i*2.4,x<0?(i%3?0x923942:0x682e30):0x5c8e43)
 }
 for(const [x1,x2,p] of [[-13.751,-10.507],[-10.486,-5.639,1],[-5.361,-4.141,1],[-3.906,13.748]])verja(d,c,x1,x2,p)
 for(const x of [-5.509,-4.026]){
  c(x,.588,16.981,.207,2.033,.236,blanco)
  c(x,-.214,16.994,.353,.244,.367,hueso)
  c(x,1.631,16.993,.322,.106,.318,perla)
  c(x,1.723,16.988,.268,.091,.285,blanco)
 }
 c(-3.064,.619,17.024,.301,.351,.114,marco)
 if(d.detalle)for(let i=0;i<6;i++)c(-3.064,.531+.036*i,17.093,.171,.014,.034,metal)
 // La franja exterior baja de izquierda a derecha con la pendiente.
 // El rebaje central del pavimento deja libres las dos puertas.
 for(const [iz,de,n] of [[-13.757,-10.635,3],[-3.863,13.756,15]])for(let i=0;i<n;i++){
  const w=(de-iz)/n,x=iz+(i+.5)*w,y=-.595-.0239*x
  c(x,y-.379,17.73,w+.003,.758,1.238,0xc1b7a6)
  c(x,y-.354,19.16,w,.649,1.61,0x82914d)
  if(d.detalle){
   c(x,y+.003,17.749,.062,.015,1.191,arcilla)
   for(const z of [17.246,18.226])c(x,y+.006,z,w-.011,.015,.068,arcilla)
  }
 }
 for(let i=0;i<12;i++){
  const y=-.371-i*.013
  c(-8.162,y-.336,17.231+i*.265,4.946,.672,.267,0xc6baac)
  c(-4.782,y-.335,17.231+i*.265,1.839,.674,.27,0xc7b8a3)
  if(d.detalle&&i%3===0)c(-4.782,y+.007,17.227+i*.265,1.793,.021,.061,arcilla)
 }
 d.orientar()
 for(const [x,z,h] of [[-12.968,18.996,6.482],[-.646,19.023,5.337],[3.487,18.944,4.744],
  [6.871,18.954,4.158],[11.825,18.999,5.221],[2.917,15.654,5.06],[10.899,14.981,5.541]])
  d.arbol(...punto(x,z),h,'palma')
}

const [x,z]=punto(-6.2,30.161),[u,v]=punto(-2.624,10.409)
export const rioCanoa=[{
 id:'riomar-canoa',n:'Edificio Canoa',dir:'Carrera 57 #91-55 · Altos de Riomar',
 x,z,a:atan2(u-x,z-v),elevacion:-.294,radio:116,
 pisosJuego:4,alturaJuego:H,ocultar:[[X,Z]],
 edificio:{x:X,z:Z,h:H,ancho:24.42,encuadre:.527,nombre:'Edificio Canoa'},
 alcance:'Tres plantas de miradores, placa, garaje y jardín según foto frontal. Chaflanes y alturas aproximados',
 fuente:'https://tuvivienda.co/propiedad/arriendo-apartamento-en-barranquilla-edificio-canoa/',
 dibujar(d){
  d.orientar(X,Z,A)
  const c=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
  miradores(d,c)
  bajos(d,c)
  jardines(d,c)
 }
}]
