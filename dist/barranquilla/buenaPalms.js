import {portales} from './porterias.js'
// River Palms en la manzana que el mapa denomina Lake Palms.
// Huellas, galerías, calibración y grados de evidencia en norte/buenaPalms.md.
const {sin,cos,atan2,hypot,PI}=Math
const marco=[-2927,-2269,-.219971735],a=marco[2],C=cos(a),S=sin(a)
const punto=(u,v)=>[marco[0]+u*C+v*S,marco[1]-u*S+v*C]
const t1=[...punto(15,-35),a],t2=[-2953.4,-2276.45,.94]
const cajas=d=>(x,y,z,w,h,f,c,g=0)=>d.caja(x,y,z,w,h,f,g,c)
const arena=0xd3bc96,ocre=0xc9af88,piedra=0xafa394,hueso=0xe5dac6,
 gris=0xacada8,plata=0xcecbc1,profundo=0x403d3a,marfil=0xeee9df,
 madera=0x775241,acero=0x636366,blanco=0xf3f1ed
const colores=[0x3f464a,0x637078,0x7f8e98,0x474d55,0x404143,0x8e9b9b,0x5d666a]
const lados=[-1,1],alto=28.04,paso=2.88

function cuerpos(d,uno){
 const b=cajas(d)
 // Un nivel continuo de llegada y estacionamientos. Ocho filas sobre él.
 // Los dos cuerpos de la torre 2 se unen por el núcleo.
 const piezas=uno?[[.18,0,49.71,12.84]]:[[-11.61,.3,24.03,12.54],[12.19,.75,22.15,12.82]]
 for(const [x,z,w,f] of piezas){
  b(x,(alto+5)*.5,z,w,alto-5,f,arena)
  b(x,4.81,z,w+.22,.38,f+.159,ocre)
  b(x,alto+.056,z,w+.186,.112,f+.24,piedra)
  b(x,alto+.344,z-f*.5,w,.581,.19,arena)
  b(x,alto+.344,z+f*.5,w,.581,.19,arena)
  // Aparcamiento tras los pilares y los recortes de las esquinas.
  b(x,1.214,z-(uno?1.821:0),w-.93,6.933,uno?7.782:f-1.66,profundo)
  for(let i=0;i<=Math.round(w/4);i++){
   for(const s of lados){
    const u=x+(i/Math.round(w/4)-.5)*(w-.6)
    if(uno&&s>0&&Math.abs(u)<10.1)continue
    b(u,1.143,z+s*(f*.5-.273),.483,7.15,.536,piedra)
   }
  }
 }
 b(.5,alto+.987,.231,uno?7.24:6.22,2.21,8.11,ocre)
 b(.5,alto+2.19,.231,uno?7.59:6.53,.195,8.42,hueso)
 if(d.detalle)for(const s of lados){
  b(.52,alto+1.18,s*4.31,4.4,1.21,.088,profundo)
  d.perfiles(.52,alto+1.18,s*4.37,4.4,1.18,.05,8,true,gris)
  for(let i=0;i<3;i++){
   const x=s*(5.14+1.12*i)
   b(x,alto+.467,-2.122,.87,.67,.98,gris)
   d.tronco(x,alto+.821,-2.122,.37,.37,.065,acero)
  }
 }
}

// huecos en serie y cajones de balcón, con las lamas de la foto del patio
// solo en las unidades en las que quedan vistas.
function frente(d,uno,s){
 const alta=d.detalle
 const huecos=uno?(s===1?[
  [-21.5,2.52],[-16.75,4.96,1],[-12.61,1.82],[-9.23,3.41,1],
  [-5.723,1.986],[-2.79,1.92],[1.685,6.063,2],[11.38,5.53,3],
  [15.56,1.38],[18.84,3.61,1],[23,2.26]
 ]:[
  [-21.85,2.7],[-17.33,4.52,1],[-13.54,1.65],[-10.29,3.56,1],[-5.49,4.84,1],
  [7.78,6.41,1],[13.66,1.92],[16.61,1.92],[20.64,3.65,1],[23.63,1.25]
 ]):[
  [-21.61,2.52],[-17.48,4.71,1],[-13.45,1.82],[-9.18,5.18,2],[-4.28,2.65],
  [4.42,2.11],[8.55,4.56,1],[12.37,1.76],[16.25,4.24,1],[20.81,2.43]
 ]
 // En la torre 2, los testeros están retranqueados 3 y 5 m.
 const base=uno?s*6.42:s>0?7.16:-5.97
 const b=cajas(d)
 for(const [x,w,tipo=0] of huecos){
  const f=uno?base:x>0&&s<0?-5.66:x<0&&s>0?6.57:base
  const largo=uno&&s===1?x>8||x< -6?1.45:.36:1.06
  const profundidad=tipo?largo:.165
  // Las cajas de ventanas son independientes de las bandejas de los balcones.
  if(!tipo)b(x,16.52,f+s*.069,w+.64,23.04,.183,arena)
  for(let i=0;i<8;i++){
   const k=(i*5+Math.round((x+26)*4))%7,y=5+i*paso
   const frente=s===1?0:PI
   const id='palmas-'+w+'-'+tipo+'-'+profundidad+'-'+(k%3)
   d.planta(id,x,y,f,frente,1,c=>{
    const vidrio=colores[k%3+1]
    if(!tipo){
     c(0,1.486,.194,w,1.255,.086,vidrio)
     if(alta){
      c(0,.841,.201,w+.085,.047,.163,plata)
      c(0,1.485,.244,.046,1.254,.047,gris)
      if(w>2.2)c(.686,1.487,.245,.044,1.251,.036,gris)
     }
     return
    }
    c(0,1.363,.039,w,2.43,.101,vidrio)
    c(0,.124,largo*.5,w+.295,.257,largo+.16,arena)
    c(0,2.519,largo*.5,w+.292,.739,largo+.16,arena)
    const lado=tipo===3?-1:1
    c(lado*(w/2+.086),1.156,largo*.5,.246,2.281,largo+.16,ocre)
    if(tipo!==3)c(-w/2-.087,1.156,largo*.5,.245,2.28,largo+.16,arena)
    if(!alta){
     c(0,.706,largo,w,.903,.069,0x809098)
     return
    }
    for(const j of lados)c(j*w*.203,1.265,.113,.067,2.037,.085,gris)
    c(0,1.178,largo,w,.056,.085,plata)
    const n=Math.ceil(w/1.41)
    for(let j=1;j<n;j++)c(w*(j/n-.5),.717,largo,.032,.937,.044,gris)
    if(tipo>1)for(let j=0;j<8;j++)c(lado*w*.341,.32+.11*j,largo+.028,w*.31,.067,.08,hueso)
    if(tipo===3)c(w/2+.083,1.156,largo*.5,.218,2.28,largo+.16,arena)
   })
   if(alta&&tipo)d.cristalClaro(x,y+.716,f+s*(largo-.052),w,.897,.041,0xb9ced1)
  }
 }
}

function torre(d,uno){
 const b=cajas(d)
 d.orientar(...(uno?t1:t2))
 cuerpos(d,uno)
 for(const s of lados)frente(d,uno,s)
 if(uno){
  // Junta vertical entre las crujías de la fachada de proyecto.
  b(.97,17.29,-7.011,5.58,25.52,1.417,arena)
  b(.83,17.19,-7.748,1.16,25.54,.157,profundo)
  b(.8,16.407,6.52,.154,22.962,.27,acero)
  for(const s of lados){
   const x=.85+s*1.831
   b(x,17.244,-7.902,2.28,25.457,.457,ocre)
  }
 }else{
  b(.692,13.964,.532,2.968,28.495,16.054,ocre)
  for(const s of lados)b(.69,16.53,.532+s*8.021,1.255,23.018,.14,profundo)
 }
 for(const s of lados){
  const x=s*(uno?24.907:s===1?25.60:25.085)
  if(!uno){
   const z=s>0?1.097:.078
   b(x,16.522,z,s>0?5.91:3.17,23.036,s>0?15.99:13.012,arena)
   b(x,1.19,z,s>0?5.91:3.17,7.64,s>0?15.99:13.012,piedra)
  }
  const f=x+s*(uno ? .16 : s>0?3.014:1.624)
  for(let k=0;k<8;k++){
   const y=6.452+k*paso
   b(f,y,uno ? .211 : .688,.15,1.824,uno?5.38:6.514,colores[(k+3)%7])
   if(!d.detalle)continue
   for(const e of [-1,0,1])b(f+s*.087,y,(uno ? .211 : .688)+e*1.516,.07,1.823,.083,plata)
   b(f+s*.107,y-.842,uno ? .211 : .688,.211,.083,uno?5.486:6.632,gris)
  }
 }
 d.orientar()
}

function hall(d){
 d.orientar(...t1)
 const b=cajas(d)
 // Recepción hacia el patio. El vidrio corrido deja ver la sala amueblada.
 b(.11,.806,5.401,18.912,2.127,7.762,hueso)
 b(.11,3.253,2.245,18.912,2.827,.369,piedra)
 if(d.detalle)for(const x of [-5.51,-2.75,.008,2.762,5.515])b(x,3.189,2.444,.045,2.701,.032,acero)
 b(.11,4.609,5.939,19.334,.163,7.488,marfil)
 b(.11,2.407,9.16,19.113,1.051,.236,arena)
 for(const x of [-9.25,-3.06,3.215,9.391])b(x,3.238,6.285,.561,2.829,.55,piedra)
 if(!d.detalle){
  b(.14,3.21,6.442,18.55,2.613,.107,0x6e7b7c)
  d.orientar()
  return
 }
 for(let i=0;i<12;i++){
  const x=-8.449+1.555*i
  d.cristalClaro(x,3.197,6.409,1.52,2.601,.032,0xb1c8d1)
  b(x-.762,3.21,6.431,.044,2.61,.073,gris)
  b(x,2.923,6.438,1.533,.169,.019,plata)
 }
 for(const z of [3.727,5.552])b(-.21,4.517,z,17.304,.045,.047,0xffdaa2)
 for(const s of lados){
  const x=s*4.164
  d.esfera(x,3.624,2.484,.478,.481,.044,madera)
  d.esfera(x,3.624,2.529,.341,.341,.018,0x946c4e)
  b(x,1.892,4.212,3.842,.054,2.667,0x96816a)
  b(x,2.107,3.063,4.347,.34,1.007,0x89735d)
  b(x,2.406,2.659,4.374,.873,.236,0x96826c)
  for(let j=-2;j<=2;j++){
   d.cojin(x+j*.86,2.302,3.132,.418,.117,.402,0xbca487)
   d.cojin(x+j*.86,2.603,2.888,.421,.35,.153,0xad957d)
  }
  for(const t of lados){
   b(x+t*.41,2.097,4.417,.058,.37,.917,madera)
   d.tronco(x+t*2.623,2.189,5.927,.257,.163,.629,piedra)
   for(let k=0;k<5;k++)d.mata(x+t*2.623,2.481,5.927,.805+.14*cos(k*7),1.27*k,0x4e633c)
  }
  b(x,2.313,4.412,1.58,.114,.947,0x996947)
  d.tronco(x,2.477,4.391,.131,.114,.227,arena)
  b(x,4.48,4.344,.76,.045,.674,plata)
 }
 d.orientar()
}

const vaso=[18.15,-7.44,5.97],ninos=[[19.66,-20.34,3.16],[15.82,-21.24,1.842]]
const piso=.819
function baldosas(g,w,h){
 // Una sola lámina para el piso de la piscina, juntas y bordes curvos.
 g.save()
 g.scale(w/24,h/27)
 g.translate(-7,25)
 g.fillStyle='#e1d5c5'
 g.fillRect(7,-25,24,27)
 g.strokeStyle='#c6bda9'
 g.lineWidth=.016
 g.beginPath()
 for(let i=0;i<45;i++){
  const d=i*.61
  g.moveTo(7,-25+d);g.lineTo(31,-25+d)
  g.moveTo(7+d,-25);g.lineTo(7+d,2)
 }
 g.stroke()
 const circulo=([x,z,r],m,c)=>{
  g.fillStyle=c;g.beginPath();g.arc(x,z,r+m,0,PI*2);g.fill()
 }
 for(const p of [vaso,...ninos])circulo(p,.326,'#f7efcf')
 for(const p of [vaso,...ninos])circulo(p,.052,'#87806b')
 for(const p of [vaso,...ninos]){
  const [x,z,r]=p,f=g.createRadialGradient(x-.45,z-.11,.35,x,z,r)
  f.addColorStop(0,p===vaso?'#16777a':'#75b1b5')
  f.addColorStop(1,p===vaso?'#509da0':'#adcaca')
  circulo(p,0,f)
 }
 circulo(ninos[0],-1.084,'#589e9d')
 g.restore()
}

function piscina(d){
 d.orientar(...marco)
 const b=cajas(d)
 b(19,piso-1.063,-11.5,24,2.126,27,arena)
 d.losa(19,piso+.026,-11.5,24,27,baldosas,true)
 for(const [x,z,r] of [vaso,...ninos])d.tronco(x,piso+.006,z,r,r,.012,0x3a9396)
 for(const [x,z,w,f] of [[19.024,1.912,23.92,.08],[30.914,-11.435,.08,26.75],[7.084,-11.47,.08,26.69]]){
  b(x,piso+1.046,z,w,.082,f,plata)
  d.cristalClaro(x,piso+.543,z,w,.987,f,0xacc3c5)
 }
 // Cuarto de servicio del fondo, salida, dos pérgolas de vigas cruzadas.
 b(26.249,piso+1.36,-22.658,6.984,2.886,3.664,arena)
 b(24.191,piso+1.17,-20.798,.971,2.3,.114,acero)
 b(28.556,piso+1.093,-20.795,.664,2.086,.132,0x9c3225)
 b(26.813,piso+1.629,-20.793,.721,.97,.09,hueso)
 for(const [x,z,n,delta] of [[27.426,-17.486,4,4.37],[8.652,-21.608,2,3.32]]){
  const l=(n-1)*delta
  for(let i=0;i<n;i++)for(const s of lados)b(x+s*1.205,piso+1.316,z+i*delta,.258,2.723,.245,piedra)
  for(const s of lados)b(x+s*1.211,piso+2.627,z+l/2,.261,.194,l+.92,piedra)
  for(let i=0;i<n*5;i++)b(x,piso+2.806,z-.479+(l+.98)*i/(n*5-1),3.526,.208,.179,gris)
 }
 if(!d.detalle){d.orientar();return}
 for(let i=0;i<9;i++){
  for(const x of [7.09,30.91])b(x,piso+.536,1.915-3.012*i,.067,1.067,.067,plata)
  b(7.09+2.98*i,piso+.536,1.915,.067,1.067,.067,plata)
 }
 for(const [x,z,n] of [[9.311,-10.003,4],[27.342,-15.306,3],[22.911,-.219,2]]){
  for(let j=0;j<n;j++){
   const t=z+1.276*j
   b(x,piso+.321,t,1.953,.132,.743,j%2?profundo:hueso)
   for(const s of lados){
    d.viga(x+.91,piso+.362,t+s*.38,x-.497,piso+.362,t+s*.38,.034,plata)
    d.viga(x-.497,piso+.362,t+s*.38,x-1.016,piso+.897,t+s*.38,.034,plata)
    for(const k of lados)b(x+k*.687,piso+.181,t+s*.365,.044,.354,.044,acero)
   }
  }
 }
 // Dos escalerillas en lados opuestos del vaso de adultos.
 for(const s of lados)for(const t of lados){
  const x=18.15+s*5.931,z=-7.44+t*.352
  for(const k of lados)d.tronco(x+k*.269,piso+.279,z,.037,.037,.559,plata)
  for(let j=0;j<6;j++){
   const a=j*PI/6,r=a+PI/6
   d.viga(x+.269*cos(a),piso+.551+.259*sin(a),z,x+.269*cos(r),piso+.551+.259*sin(r),z,.036,plata)
  }
 }
 d.orientar()
}

function parque(d){
 // La foto de la zona infantil muestra
 // un castillo de dos toboganes, balancín y dos juegos de resorte.
 d.orientar(...punto(45.141,6.86),a)
 const b=cajas(d),azul=0x17649e,marino=0x2a2743,amarillo=0xf5bd21,rojo=0xcb4838
 b(0,-.185,0,9.47,1.11,17.682,hueso)
 b(0,.393,0,9.022,.062,17.238,0x759750)
 for(const s of lados){
  for(const t of lados)b(s*.823,1.962,-3.59+t*.866,.143,3.103,.143,marino)
  b(s*.84,2.274,-3.59,.072,1.041,1.625,azul)
 }
 b(0,1.751,-3.59,1.833,.121,1.807,marino)
 d.tronco(0,3.438,-3.59,1.49,1.49,.266,amarillo)
 d.tronco(0,4.174,-3.59,1.427,.042,1.26,azul)
 b(.273,4.833,-3.59,.547,.291,.046,rojo)
 for(let j=0;j<11;j++){
  const t=j/10
  const u=-.872-2.343*t
  b(u,1.755-1.209*t,-3.589,.34,.166,.899,amarillo)
  b(-.313+.79*sin(5*t),1.761-1.197*t,-5.114+.93*cos(5*t),.948,.159,.501,azul,5*t)
  if(d.detalle&&j){
   for(const s of lados){
    const z=-3.589+s*.433
    d.viga(u,1.857-1.209*t,z,u+.2343,1.978-1.209*t,z,.065,amarillo)
    const r=.888+s*.394
    d.viga(-.313+r*sin(5*t),1.84-1.197*t,-5.114+r*cos(5*t),
     -.313+r*sin(5*t-.5),1.96-1.197*t,-5.114+r*cos(5*t-.5),.076,azul)
   }
  }
 }
 b(0,2.84,.276,.102,.109,4.09,marino)
 for(const s of lados){
  d.tronco(0,.681,4.619+s*1.226,.141,.141,.489,marino)
  d.esfera(0,1.053,4.619+s*1.226,.427,.288,.316,s<0?amarillo:azul)
  for(const t of lados)d.viga(s*.774,.423,.276+t*1.989,0,2.77,.276+t*1.989,.056,marino)
 }
 if(d.detalle){
  for(const z of [-.683,1.26]){
   b(0,.928,z,.41,.079,.633,azul)
   for(const t of lados)d.viga(0,.968,z+t*.28,0,2.819,z+t*.28,.023,marino)
  }
  d.tronco(-3.1,.73,.27,.139,.139,.586,marino)
  b(-3.1,1.022,.27,.224,.171,2.473,marino)
  for(const s of lados)b(-3.1,1.173,.27+s*1.102,.311,.127,.41,amarillo)
  for(let i=0;i<7;i++)b(-2.71,.434,3.87+i*.481,1.041,.012,.435,i%2?azul:amarillo)
 }
 d.orientar()
}

// La entrada de proyecto se abre hacia la calle 100, en la junta de las
// torres. El recorte aprovecha la cerca de la urbanización en el mapa.
const eje=[...punto(-34.35592,-42.75096),a-2.0937]
portales[1155645879]={x:eje[0],z:eje[1],ancho:13.4}
function porteria(d){
 const b=cajas(d)
 d.orientar(...eje)
 b(-4.37,1.058,-2.362,4.452,4.283,4.626,piedra)
 b(-4.372,1.742,-.024,4.265,1.605,.146,0x527176)
 b(.021,3.489,-2.511,13.458,.451,5.687,hueso)
 // Pórtico bajo y pérgola retrasada, ambos de fondo abierto.
 for(const s of lados){
  b(s*6.511,1.321,-.244,.338,4.053,.358,piedra)
  b(s*4.96,2.944,-10.86,.239,.259,11.029,plata)
  for(const z of [-5.312,-16.209])b(s*4.96,.317,z,.234,5.162,.259,piedra)
 }
 for(let k=0;k<21;k++)b(0,3.088,-5.57-k*.52,10.229,.149,.101,marfil)
 if(d.detalle){
  for(const z of [-.515,-4.123])b(2.218,1.129,z,7.821,.081,.122,blanco)
  for(let i=0;i<5;i++)b(-6.389+i*1.016,1.739,.07,.074,1.64,.063,plata)
 }
 d.orientar()
 for(let j=0;j<6;j++){
  const v=-1.167-j*2.46
  const p=[eje[0]+sin(eje[2])*v,eje[1]+cos(eje[2])*v]
  d.orientar(...p,eje[2])
  d.adoquin(1.128,0,8.813,2.473,piedra)
 }
 d.orientar()
}

function cancha(d){
 const b=cajas(d)
 d.orientar(...punto(-3.947,-53.31),a)
 b(0,-.775,0,22.173,2.061,10.203,0x587240)
 const h=.277
 b(0,h,0,.093,.04,9.193,hueso)
 for(const s of lados){
  b(0,h,s*4.617,20.329,.04,.097,hueso)
  b(s*10.119,h,0,.093,.04,9.206,hueso)
  b(s*10.117,h+1.918,0,.093,.098,3.407,blanco)
  for(const t of lados)b(s*10.121,h+.971,t*1.689,.091,1.986,.093,blanco)
 }
 d.orientar()
}

function vista(vista,nombre,x,h,z,angulo,inclinacion,campo){
 const [u,v]=punto(x,z)
 return {vista,nombre,origen:marco.slice(0,2),ojo:[u,h,v],rumbo:angulo-a,inclinacion,campo}
}
const rect=(t,x,z,w,f)=>[-1,1].flatMap(s=>[-s,s].flatMap(r=>{
 const u=x+r*w/2,v=z+s*f/2
 return [t[0]+u*cos(t[2])+v*sin(t[2]),t[1]-u*sin(t[2])+v*cos(t[2])]
}))
const puesto=rect(eje,-4.37,-2.362,4.452,4.626)
const [x,z]=punto(-43.1,-47.688),[b,f]=punto(-63.021,3.281)
const raiz='https://londonogomez.com/sites/default/files/'

function bajo(id,n,osm,centro,u,v,w,f,h,g){
 const [X,Z]=centro,[x,z]=punto(u,v)
 return {id:'buena-river-'+id,n,dir:'Frente de la calle 99C · Palmas del Río',
  x,z,a:atan2(X-x,z-Z),elevacion:-.091,radio:133,
  edificio:{x:X,z:Z,h,ancho:w,encuadre:.51,nombre:n},
  alturaJuego:h,pisosJuego:0,ocultar:[centro],fuente:'https://www.openstreetmap.org/way/'+osm,
  alcance:'Huella baja en el sector de la sala de ventas. Uso, permanencia, altura y fachada de esta pieza pendientes de verificar.',
  perspectivas:[vista('planta','Planta entre las torres y la calle 99C',u,24,v,atan2(X-x,z-Z)+a,atan2(25-h,hypot(X-x,Z-z)),49)],
  dibujar(d){
   d.orientar(X,Z,a+g)
   const c=cajas(d)
   c(0,h/2-.52,0,w,h+1.04,f,osm===679315651?0xded6c6:0xe5ddcd)
   c(0,h+.056,0,w+.128,.113,f+.127,piedra)
   for(const s of lados){
    c(0,h-.157,s*f/2,w,.293,.062,hueso)
    c(s*w/2,h-.157,0,.061,.294,f,hueso)
    if(d.detalle)c(0,h+.157,s*f/2,w,.121,.112,gris)
   }
   d.orientar()
  }}
}

export const buenaPalms=[
 {id:'buena-river-palms-1',n:'River Palms · Torre 1',dir:'Carrera 64A y calle 100 · Palmas del Río',
  residenciaPropia:1155645879,x,z,a:atan2(eje[0]-x,z-eje[1]),elevacion:-.161,radio:195,
  ocultar:[[-2904.6,-2299.8]],alturaJuego:alto,pisosJuego:9,
  edificio:{x:-2904.6,z:-2299.8,h:alto,ancho:49.91,encuadre:.53,nombre:'River Palms · Torre 1'},
  fuente:raiz+'2025-12/river-palms-apartamentos-buenavista-barranquilla-piscina-2.jpg',
  alcance:'Paños de la torre hacia la piscina, lobby, vasos circulares y juegos según fotos del constructor. Ocho plantas de vivienda sobre el basamento. Acceso y fachada exterior de proyecto. Posiciones de juegos y portería aproximadas.',
  solidos:[puesto,rect(marco,19,-11.5,24,27),rect(marco,45.141,6.86,9.47,17.682),rect(marco,-3.947,-53.31,22.173,10.203)],
  alto:3.72,altosSolidos:[3.72,2.15,1.19,.41],
  dibujar(d){torre(d,true);hall(d);piscina(d);parque(d);porteria(d);cancha(d)},
  perspectivas:[
   vista('piscina','Balcones de la torre 1 desde la piscina',13.064,2.353,-.738,.7338,.012,74.31),
   vista('terraza','Vasos y pérgola de la piscina',11.3,2.64,-25.08,2.407,.064,64.9),
   vista('juegos','Castillo y balancín',37.23,1.093,.331,2.055,-.056,57),
   vista('vestibulo','Sala tras la cristalera',10.509,4.29,-24.517,.016,.069,44.82),
   vista('proyecto','Acceso de proyecto en la esquina',-44.628,20.12,-78.92,2.375,.136,42.7)
  ]},
 {id:'buena-river-palms-2',n:'River Palms · Torre 2',dir:'Calle 100 · Palmas del Río',
  x:b,z:f,a:atan2(t2[0]-b,f-t2[1]),elevacion:-.253,radio:181,
  ocultar:[[-2961,-2265.8],[-2943.8,-2287.5]],alturaJuego:alto,pisosJuego:9,
  edificio:{x:t2[0],z:t2[1],h:alto,ancho:55.14,encuadre:.52,nombre:'River Palms · Torre 2'},
  fuente:raiz+'2024-07/zonas-25_0.jpg',
  alcance:'Dos plantas contiguas de la misma torre sobre la calle 100. Testero y paños según imagen de proyecto. Tonos por la torre 1, falta foto frontal de la torre 2.',
  dibujar(d){torre(d,false)},
  perspectivas:[vista('torre','Alineación con la calle 100',-58.712,20.643,-29.728,2.166,.092,54)]},
 bajo('sur','Volumen bajo junto a la carrera 64',679315651,[-2914.4,-2233.3],19.9,45.3,12.052,6.306,3.58,0),
 bajo('transversal','Ala transversal de la 99C',938230016,[-2916.1,-2242],15.08,9.37,16.231,7.273,3.61,0),
 bajo('oriental','Ala paralela al frente de la 99C',938230017,[-2903.2,-2233.3],46.1,33.71,16.191,7.298,3.59,-1.558)
]
