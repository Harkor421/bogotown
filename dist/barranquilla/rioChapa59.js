// Riomar entre las calles 85 y 86. Huellas de © colaboradores de OpenStreetMap.
// La ficha rioChapa59.md separa el cerramiento visto desde la vía, la cubierta
// observada desde la carrera 57 y las estimaciones de las demás fachadas.
import {cota} from './terreno.js'
import {destinoPlanta} from './plantasNorte.js'

const {cos,sin,hypot,atan2}=Math
const tiza=0xf1f0eb,perfil=0x353639,marfil=0xdedacf,gris=0x797f82,
 vidrio=0x4c656a,piedra=0xb6aa93,cedro=0x805132,aluminio=0xb9bbbc,ocre=0xc7966e
const ficha139='https://activosporcolombia.com/es/inmueble/18073/casa-carrera-59-no85-139-carrera-59-calles-85-y-86'
const ficha125='https://ddes.co/proyecto-arte57/'
const ejeDron=[-1715.417,-1119.105,100.877]

function vivienda(q,id,n,dir,nota,calle,planta,detalle){
 const {x,z,p,h,frentePropio:j}=q
 const [a,b]=p[j],[k,l]=p[(j+1)%p.length]
 const w=hypot(k-a,l-b),g=atan2(b-l,k-a),C=cos(g),S=sin(g)
 const m=a*C-b*S,r=a*S+b*C
 const punto=(u,v)=>[x+a+C*u+S*v,z+b-S*u+C*v]
 const [salida,frente,zAcera,alto]=calle
 const llegada=punto(salida,zAcera)
 const [X,Z]=punto(frente,detalle===chapa?9.501:.106)
 const [U,V]=punto(planta[0],planta[2])
 const fuente=detalle===chapa?ficha139:detalle===azotea?ficha125:'https://www.openstreetmap.org/way/'+q.osm
 const t=destinoPlanta({...q,ancho:w},'riomar-'+id,n,dir+' · Riomar',fuente,nota,
  llegada,[X,Z],[U,planta[1],V])
 t.pisosJuego=q.pisos
 t.edificio.h=t.alturaJuego=q.altura||h
 t.elevacion=atan2(cota(...llegada)+1.65-cota(x,z)-alto,hypot(t.x-X,t.z-Z))
 t.perspectivas[0].inclinacion=atan2(planta[1]-t.alturaJuego*.766,hypot(U-x,V-z))
 if(detalle===chapa){
  const v=9.33
  t.solidos=[[[.01,v-.131],[.01,v+.15],[16.75,v+.15],[16.75,v-.131]].flatMap(([u,v])=>punto(u,v))]
  t.altosSolidos=[3.16]
  const [o,s]=punto(8.681,13.381),[i,f]=punto(7.172,v)
  t.perspectivas.push({vista:'piedra',nombre:'Zócalo de piedra y portón',ojo:[o,1.381,s],origen:[x,z],
   rumbo:atan2(i-o,s-f),inclinacion:.037,campo:55})
 }
 if(detalle===azotea){
  const [u,v,y]=ejeDron
  const f=.216,dx=(u-x)*f,dz=(v-z)*f,dy=(y-cota(x,z)-8.09)*f
  t.perspectivas.push({vista:'dron',nombre:'Desde el costado de Casa Grande',
   origen:[x,z],ojo:[x+dx,8.09+dy,z+dz],rumbo:atan2(-dx,dz),inclinacion:atan2(dy,hypot(dx,dz)),campo:34})
 }
 return {...t,dibujar(d){
  t.dibujar(d)
  d.orientar(x,z,g)
  const c=(u,y,v,l,h,f,color,acabado)=>d.caja(u+m,y,v+r,l,h,f,0,color,acabado)
  const suelo=(u,v=0)=>cota(...punto(u,v))-cota(x,z)
  function vidrioFrente(u,y,l,H=1.488,color=vidrio,v=.078){
   c(u,y,v,l+.195,H+.185,.174,perfil)
   c(u,y,v+.091,l,H,.066,color)
   c(u,y-H*.5-.075,v+.066,l+.27,.098,.305,marfil)
   c(u,y,v+.134,.05,H,.038,aluminio)
   if(d.detalle){
    for(const k of [-.263,.263])c(u+k*l,y,v+.135,.044,H,.046,aluminio)
    c(u,y+H*.281,v+.143,l,.034,.067,tiza)
   }
  }
  function puerta(u,l,color=cedro){
   const y=suelo(u,.23)+.122
   c(u,y+1.123,.075,l+.188,2.402,.172,perfil)
   c(u,y+1.111,.178,l,2.228,.082,color)
   c(u,y-.171,.356,l+.347,.342,.761,piedra,'lavado')
   if(d.detalle){
    for(let i=1;i<8;i++)c(u,y+.271*i,.225,l-.064,.017,.042,perfil)
    c(u-.34*l,y+1.104,.282,.041,.699,.085,aluminio)
   }
  }
  function alero(u,y,l,k,color=tiza){
   c(u,y,k*.479,l,.196,k,color)
   if(d.detalle){
    d.cieloRaso(m+u,y-.093,r+k*.491,l-.106,.049,k-.131,marfil)
    c(u,y-.049,k*.977,l+.018,.189,.06,aluminio)
   }
  }
  function jardin(u,l,v){
   const y=suelo(u,v)
   c(u,y-.06,v,l,.781,.676,piedra,'lavado')
   c(u,y+.331,v,l+.06,.069,.701,marfil)
   c(u,y+.488,v,l-.094,.302,.576,0x4a612d)
   if(d.detalle)for(let i=.217;i<l;i+=.323){
    d.esfera(m+u+i-l*.5,y+.619+.033*sin(i*3),r+v,.231,.198,.299,i%1<.45?0x65813d:0x7b933d)
    d.mata(m+u+i-l*.5,y+.473,r+v+.117,.484+.051*cos(4*i),i*2,0x97ac4f)
   }
  }
  function persiana(u,l,tono){
   const y=suelo(u)
   c(u,y+1.342,.112,l+.141,2.766,.184,perfil)
   c(u,y+1.338,.208,l,2.641,.084,tono)
   if(d.detalle)for(let j=0;j<18;j++)c(u,y+.117+.144*j,.26,l-.06,.021,.05,perfil)
  }
  c(w*.5,-.128,.013,w,.813,.107,piedra)
  c(w*.5,h-.076,.014,w+.044,.174,.181,tiza)
  detalle({d,c,w,m,r,puerta,alero,ventana:vidrioFrente,jardin,persiana,suelo})
  d.orientar()
 }}
}

// Zócalo quebrado en piezas irregulares. Los biseles comparten las caras
// con el relieve, en una sola malla para no añadir una llamada por piedra.
function mamposteria(T){
 const posiciones=[],colores=[]
 const tonos=[0xb59063,0xc09d68,0xcead7a,0xa77c52,0xd7ba8e,0xc6a884]
 function cara(a,b,c,tono){
  posiciones.push(...a,...b,...c)
  for(let k=0;k<3;k++)colores.push(tono.r,tono.g,tono.b)
 }
 let semilla=139
 const azar=()=>((semilla=(semilla*16807)%2147483647)/2147483647)
 for(let fila=0;fila<3;fila++){
  const Y=fila*.232
  for(let t=0;t<8.397;){
   const w=Math.min(8.4-t,.211+azar()*.227)
   if(w<.075)break
   const m=w*.5,h=.095+.041*azar(),p=.021+.034*azar(),o=.074+.026*azar()
   const borde=[[.003,.039],[m*.443,.009],[w-.029,.017],[w-.004,h],[w-.065,.221],[m*.77,.232],[.013,.202]]
   const pie=borde.map(([x,y])=>[t+x,Y+y,0])
   const bisel=borde.map(([x,y])=>[t+m+.817*(x-m),Y+.11+.811*(y-.11),p])
   const centro=[t+m,Y+.116,o],base=new T.Color(tonos[Math.floor(azar()*tonos.length)])
   for(let k=0;k<7;k++){
    const j=(k+1)%7
    cara(pie[k],pie[j],bisel[k],base)
    cara(pie[j],bisel[j],bisel[k],base)
    cara(bisel[k],bisel[j],centro,base)
   }
   t+=w
  }
 }
 const geometria=new T.BufferGeometry()
 geometria.setAttribute('position',new T.Float32BufferAttribute(posiciones,3))
 geometria.setAttribute('color',new T.Float32BufferAttribute(colores,3))
 geometria.computeVertexNormals()
 return {geometria,coloresPropios:true}
}

function cartel(g){
 g.fillStyle='#c9354d'
 g.fillRect(0,0,1024,128)
 g.save()
 g.scale(7.5,1)
 g.fillStyle='#fff3dc'
 g.font='bold 22px sans-serif'
 g.textAlign='center'
 g.fillText('ARRIENDA',68,55,125)
 g.fillStyle='#ee9790'
 g.fillRect(8,69,119,3)
 g.fillRect(27,81,87,3)
 g.fillStyle='#edc991'
 g.fillRect(6,101,124,13)
 g.restore()
}

function chapa({d,c,w,m,r,ventana,puerta,suelo}){
 // Paño en dos tramos. La lámina cambia de sentido en la hoja del medio.
 const mar=0x1b4361,luz=0x447ca1,oscuro=0x132f46,laton=0xc59241
 const z=9.33,y=suelo(8.956,z)+.044
 c(4.232,y+.263,z,8.425,.866,.231,0x846644,'lajas')
 if(d.detalle)d.superficie(m+.016,y-.012,r+z+.115,'Zócalo irregular de Riomar',mamposteria)
 c(4.23,y+1.91,z,8.436,2.467,.132,mar)
 c(13.131,y+1.438,z,7.261,3.403,.132,mar)
 c(8.975,y+2.581,z,1.138,1.122,.131,mar)
 c(8.973,y+1.018,z,1.115,2.042,.097,oscuro)
 c(8.974,y+1.021,z+.055,1.016,1.996,.037,mar)
 const chapa=(u,h,l)=>{
  c(u,h,z+.086,l,.066,.057,oscuro)
  c(u,h+.039,z+.106,l,.052,.068,luz)
  if(d.detalle)c(u,h+.046,z+.137,l,.028,.035,0x5184a0)
 }
 for(let j=0;j<19;j++){
  const h=y+.063+j*.169
  if(j>=12)chapa(w*.5,h,w-.039)
  else {
   if(j>=4)chapa(4.233,h,8.391)
   chapa(13.13,h,7.222)
  }
 }
 for(let j=0;j<6;j++){
  const u=8.537+j*.173
  c(u,y+1.017,z+.109,.071,1.961,.051,oscuro)
  c(u+.031,y+1.017,z+.118,.053,1.964,.052,luz)
 }
 for(const u of [8.447,9.507])c(u,y+1.011,z+.157,.027,2.063,.041,0xa99a85)
 c(8.979,y+2.034,z+.163,1.089,.027,.039,0xb9b0a1)
 c(8.978,y-.084,z+.08,1.103,.229,.393,piedra)
 c(11.219,y+1.623,z+.167,.716,.478,.029,0xb9283d)
 if(d.detalle){
  d.panel(m+11.219,y+1.623,r+z+.185,0,.712,.472,'riomar-chapa-cartel',cartel)
  for(const v of [.603,1.186]){
   c(8.972,y+v,z+.147,1.053,.016,.039,perfil)
   for(let j=0;j<6;j++)c(8.53+j*.174,y+v,z+.174,.028,.035,.029,0x6a4c32)
  }
  c(8.463,y+1.217,z+.168,.171,.088,.054,0x805c44)
  c(8.471,y+1.189,z+.216,.061,.062,.036,laton)
  for(let j=0;j<12;j++)for(let n=0;n<5;n++){
   const u=.182+j*1.456,h=.744+.507*n
   if(u>=8.42&&u<9.521&&h<2.044)continue
   c(u,y+h,z+.151,.018,.019,.02,aluminio)
  }
  for(let i=0;i<13;i++)d.adoquin(m+.652+i*1.291,r+10.431,1.301,1.786,i%3?0xbc8864:0xc58e67)
 }
 // Arriba del cerramiento solo asoman el alero y un vano tapiado.
 c(5.231,4.723,.075,3.48,2.039,.167,0xc47346)
 for(let k=0;k<7;k++)c(5.23,3.882+k*.284,.173,3.461,.023,.052,0xe0b58c)
 for(let k=0;k<8;k++)c(4.08+(k%4)*.726+(k>3?.339:0),k>3?5.158:4.245,.178,.028,.272,.046,0xe4be9d)
 c(5.194,5.985,.679,4.497,.216,1.42,0x614134)
 for(let i=0;i<8;i++)c(3.114+i*.587,5.783,.731,.118,.245,1.503,0x493125)
 ventana(12.473,4.907,5.661,1.586)
 puerta(5.089,1.596)
 for(let i=0;i<4;i++)ventana(8.56+i*2.111,1.406,1.661,1.724)
 c(8.375,6.286,-11.632,16.209,.084,22.614,0x928982)
 c(11.29,6.379,-18.458,9.232,.11,7.439,0x747370)
 c(2.891,6.506,-18.316,4.648,.402,4.231,marfil)
 d.tronco(m+3.172,1.517,r+11.752,.249,.176,4.88,0x5d4938)
 d.viga(m+3.172,1.362,r+11.752,m+4.11,4.427,r+10.32,.134,0x685043)
 d.viga(m+3.178,1.961,r+11.751,m+2.284,4.631,r+10.113,.141,0x604636)
 d.esfera(m+3.152,5.253,r+10.37,3.217,1.821,2.299,0x536922)
 d.esfera(m+5.716,5.017,r+9.224,2.111,1.436,2.827,0x728137)
 d.esfera(m+10.028,5.373,r+6.013,3.842,2.113,3.407,0x415a24)
 d.tronco(m+11.63,1.996,r+6.233,.219,.135,5.331,0x75563d)
 d.esfera(m+14.054,3.168,r+7.178,1.456,1.566,1.092,0x7b9330)
 if(d.detalle){
  for(let i=0;i<23;i++){
   const u=3.84+i*.457,v=7.45+1.68*cos(i*.583),h=4.524+.619*cos(1.33*i)
   d.esfera(m+u,h,r+v,.753,.522+.163*sin(i*1.22),.858,i%4===0?0x455922:i%3?0x768e30:0x657928)
   d.mata(m+u,h-.309,r+v+.663,.689+.139*cos(i),i*2.911,i%4?0x90a23f:0x577123)
  }
  for(let i=0;i<26;i++){
   const u=1.348+i*.509
   d.mata(m+u,3.821+.889*sin(i*1.881),r+7.752+2.404*cos(i*.279),1.186+.511*cos(i),2.419*i,i%4?0x829a38:0x546821)
  }
 }
}

// Planta de tres niveles. Los dos primeros ocupan el perímetro. El último
// se retira del borde del fondo y deja una azotea alrededor del cuerpo alto.
function azotea({d,c,w,m,r,ventana,alero,puerta,persiana,jardin}){
 const pizarra=0x262730,placa=0xe7e6e3
 c(7.582,6.191,-5.881,15.056,.242,11.787,tiza)
 c(7.471,6.342,-5.888,14.269,.065,11.467,0xb6b8bd)
 c(7.573,6.343,-11.714,15.052,.293,.175,tiza)
 for(const x of [.163,14.967])c(x,6.38,-5.883,.166,.358,11.724,perfil)
 // Desde la carrera 57 se ven el muro blanco y un ala corta con vidrio.
 c(7.72,7.772,-4.624,9.954,2.824,8.527,placa)
 c(9.639,7.75,-9.362,5.135,2.779,1.419,tiza)
 c(7.685,9.186,-4.559,10.719,.18,9.205,perfil)
 c(9.616,9.21,-9.364,5.596,.139,1.983,perfil)
 c(7.672,9.309,-4.575,10.847,.102,9.285,pizarra)
 c(9.586,9.301,-9.393,5.683,.099,1.981,pizarra)
 c(7.702,9.101,-9.189,10.79,.105,.101,tiza)
 c(9.657,9.124,-10.385,5.688,.123,.066,tiza)
 for(const x of [2.714,12.724]){
  c(x,7.823,-4.513,.158,1.819,7.176,perfil)
  const s=x>7?.093:-.093
  c(x+s,7.803,-4.522,.079,1.58,6.977,0x394449)
  for(let j=0;j<5;j++)c(x+s*1.55,7.809,-1.873-j*1.328,.064,1.773,.078,aluminio)
 }
 c(4.443,7.717,-8.909,2.448,2.068,.176,0x76838a)
 for(const x of [3.141,4.158,5.681,6.578])c(x,7.738,-9.156,.187,2.787,.571,tiza)
 c(7.565,4.702,-11.841,12.997,2.627,.196,perfil)
 c(7.53,4.715,-11.957,12.753,2.453,.101,0x31444d)
 for(let j=1;j<8;j++)c(1.111+1.611*j,4.694,-12.024,.068,2.466,.049,perfil)
 c(7.587,3.363,-11.963,14.916,.213,.547,tiza)
 for(const x of [2.617,6.127,10.31,13.082])c(x,1.339,-11.895,2.335,1.925,.253,vidrio)
 if(d.detalle){
  for(let j=0;j<15;j++)c(2.674+j*.711,9.365,-4.577,.046,.018,8.911,0x40404a)
  c(3.934,6.57,-10.175,1.823,.387,1.05,aluminio)
  c(4.056,6.795,-10.172,1.874,.086,1.138,tiza)
  for(let j=0;j<6;j++)c(3.38+j*.215,6.608,-10.712,.092,.281,.043,gris)
 }
 // La fachada hacia la 59 queda oculta en las vistas aéreas.
 alero(w/2,3.088,15.089,1.191,marfil)
 persiana(4.518,6.928,0x686762)
 puerta(9.071,1.433)
 ventana(12.354,1.532,3.516)
 ventana(7.599,4.735,13.087,2.245,0x39454c)
 ventana(7.729,7.793,8.336,1.953,vidrio,-.293)
 for(const x of [.588,8.238,10.103,14.61])c(x,1.24,.92,.284,3.692,.253,tiza)
 jardin(12.681,4.151,1.604)
 d.adoquin(m+4.511,r+5.327,6.901,10.177,0xc9c4b5)
 d.adoquin(m+9.113,r+5.341,1.397,10.061,0xcbbdad)
}

// Los otros frentes se diferencian por su planta, niveles y separación.
// La forma de las ventanas y las puertas queda pendiente de fotos de calle.
function alaLarga({c,w,ventana,puerta,persiana,alero,jardin}){
 persiana(2.597,4.565,0x93826e)
 puerta(6.175,1.198)
 alero(4.873,3.013,8.83,1.42,marfil)
 ventana(8.122,1.377,1.064)
 ventana(2.574,4.547,4.017,1.581)
 ventana(7.473,4.603,2.349,2.181)
 for(const x of [.352,5.158,8.883])c(x,1.066,1.212,.224,3.678,.244,tiza)
 c(5.738,3.984,.71,.203,3.806,1.304,0xcead82)
 c(7.422,3.468,1.327,3.078,.719,.174,marfil)
 c(w*.497,6.07,-11.014,8.906,.134,21.781,0xc5c5bf)
 c(3.641,6.156,-17.234,6.157,.075,8.64,0x929398)
 jardin(8.018,1.968,1.74)
}
function entrantes({c,d,ventana,puerta,alero,jardin,persiana}){
 c(7.301,6.068,-11.386,14.308,.138,22.622,0x938d82)
 c(-2.192,6.063,-11.162,4.56,.123,17.103,0xbcbcb8)
 c(5.011,6.224,-6.87,8.35,.177,8.45,0xd2cec6)
 for(const x of [.464,6.911,9.337,14.08])c(x,1.445,.763,.29,4.297,.33,marfil)
 alero(7.311,3.522,14.787,1.276)
 persiana(3.727,5.655,0x555958)
 puerta(8.121,1.473,0x794335)
 ventana(11.83,2.059,3.55,1.454)
 ventana(3.687,4.678,5.609,1.586)
 ventana(11.411,4.614,4.372,1.52)
 jardin(11.778,4.779,1.385)
 if(d.detalle)for(let j=0;j<7;j++)c(7.287+j*.238,4.601,.48,.093,2.431,.369,0x845b47)
}
function vanoAlto({c,d,ventana,puerta,alero,jardin}){
 c(4.016,6.292,-11.315,7.442,.102,22.217,0xc8c6b8)
 c(4.833,6.497,-17.286,3.308,.307,4.937,0xe4d9c6)
 ventana(2.596,2.044,4.151,1.426)
 puerta(6.333,1.253)
 c(6.368,4.201,.132,2.254,4.156,.29,0xb29473)
 ventana(6.308,4.199,1.512,3.22,vidrio,.35)
 alero(6.416,5.994,2.963,1.48)
 alero(2.621,3.314,5.166,.927)
 ventana(2.596,4.777,4.158,1.838)
 jardin(2.327,4.149,1.139)
 if(d.detalle)for(let i=0;i<6;i++)c(.826+i*.675,4.742,.338,.064,2.135,.177,aluminio)
}
function recorte({c,d,ventana,puerta,alero,persiana,jardin}){
 c(6.154,6.065,-15.112,11.92,.129,29.836,0xd1cabe)
 c(13.36,6.061,-9.617,2.281,.122,18.812,0xbebaaa)
 c(7.847,6.187,-22.991,8.112,.126,10.017,marfil)
 alero(7.443,3.501,14.205,1.437,0xbd9d7e)
 alero(11.44,5.728,5.596,1.371)
 ventana(3.351,2.13,4.657,1.173)
 puerta(7.011,1.368)
 persiana(11.354,5.238,0x806753)
 ventana(3.548,4.537,5.17,1.819)
 ventana(11.491,4.619,4.878,1.646)
 jardin(3.539,5.127,1.774)
 if(d.detalle)for(let j=0;j<7;j++)c(6.277+j*.265,4.501,.466,.093,2.08,.548,ocre)
}
function larga129({d,c,w,ventana,alero,persiana,jardin,puerta}){
 // El paño de la cumbrera 121 se corta aquí entre árboles.
 c(6.924,6.292,-13.982,13.272,.104,27.633,0x969695)
 c(7.811,6.381,-16.492,10.49,.079,19.324,0x888b8d)
 c(6.884,6.44,-3.497,12.678,.148,5.884,marfil)
 alero(w/2,2.791,13.81,1.824)
 puerta(6.799,1.51)
 ventana(2.979,1.286,4.72,1.746)
 persiana(10.576,5.368,0x917253)
 for(const x of [.49,5.61,7.691,13.208])c(x,.777,1.541,.313,4.006,.324,marfil)
 ventana(3.471,4.511,5.334,2.528)
 ventana(10.187,4.669,5.622,1.698)
 c(3.496,3.383,1.673,6.452,1.066,.208,marfil)
 c(3.492,3.96,1.679,6.452,.105,.217,aluminio)
 jardin(3.288,5.717,2.152)
 if(d.detalle)for(let j=0;j<8;j++)c(1.221+j*.687,6.531,-3.544,.051,.04,5.767,gris)
}
function escuadra({c,ventana,puerta,alero}){
 c(3.497,3.394,-3.591,6.752,.128,6.858,0xad9d82)
 puerta(1.38,1.047)
 ventana(4.403,1.481,3.396,1.581)
 alero(3.491,3.092,7.037,.633)
}
function frente88({c,w,d,ventana,puerta,alero,persiana}){
 c(4.212,3.387,-6.254,8.265,.114,12.292,0xc7baa9)
 c(4.206,3.492,-8.85,8.128,.099,6.452,0xa87255)
 alero(w*.5,3.161,8.519,1.214)
 puerta(5.587,1.184)
 persiana(2.503,4.43,0x827466)
 ventana(7.312,2.003,1.413,1.619)
 if(d.detalle)for(let j=0;j<12;j++)c(.349+j*.686,3.562,-8.847,.046,.069,6.421,0xd5a377)
}

export const rioChapa59=[
 vivienda({osm:674911845,x:-1693.6,z:-1321.2,h:6.24,filas:2,pisos:2,frentePropio:0,t:0xe0d3bb,
  p:[[13.7,-4.1],[0.3,-14.2],[-13.8,4.1],[-0.3,14.3]]},
  '59-139','Casa del cerramiento azul','Carrera 59 #85-139',
  'Chapa azul, puerta, zócalo de piedra y vegetación en fotos del anuncio. Ubicación probable. Fachada detrás del cierre y cubierta estimadas.',
  [9.07,9.96,12.969,1.423],[-8,30,9],chapa),
 vivienda({osm:674911846,x:-1675.4,z:-1309.6,h:6.24,altura:9.36,filas:2,pisos:3,frentePropio:1,t:tiza,medianeras:[3],
  p:[[3.7,8.8],[9.5,-1.5],[-3.7,-8.8],[-9.4,1.5]]},
  '59-125','Casa del remate oscuro','Carrera 59 cerca de 85-125',
  'El nivel alto blanco con cubierta oscura se reconoce desde la 57. Atribución probable. Frente oculto y dimensiones del retiro por verificar.',
  [4.45,6.593,15.879,3.193],[18,21,16],azotea),
 vivienda({osm:674911848,x:-1665.9,z:-1297.4,h:6,filas:2,pisos:0,frentePropio:1,t:marfil,
  p:[[-1.8,11.8],[9.6,-7.1],[1.7,-11.9],[-9.7,7.1]]},
  '59-103','Casa del ala larga','Carrera 59 cerca de 85-103',
  'Planta de 9,24 por 22,1 m al lado del remate oscuro. La foto aérea no separa su cubierta. Acceso, pisos y color pendientes.',
  [5.61,4.979,15.861,2.574],[14,24,10],alaLarga),
 vivienda({osm:674911860,x:-1665.4,z:-1369,h:6,filas:2,pisos:0,frentePropio:6,t:0xddd6cb,
  p:[[14.5,-3.4],[6.9,-9],[5.1,-6.6],[-2.8,-12.4],[-13.1,1.5],[-9.3,4.3],[-10.8,6.3],[0.9,14.9]]},
  '59-154','Casa de los dos entrantes','Carrera 59 cerca de 85-154',
  'La planta conserva los entrantes delantero y posterior. Las copas ocultan el límite del techo. Dos plantas estimadas sin foto del frente.',
  [10.624,7.487,10.728,2.717],[-6,26,11],entrantes),
 vivienda({osm:674911861,x:-1652.2,z:-1356.9,h:6.24,filas:2,pisos:2,frentePropio:3,t:0xe8dfd0,
  p:[[-3.8,11.3],[10,-6.7],[3.7,-11.5],[-10.1,6.6]]},
  '59-116','Frente angosto de dos niveles','Carrera 59 cerca de 85-116',
  'Dos pisos del inventario frente al 85-125. La proyección en Duville coincide con el borde de la torre. Ventanas y aleros provisionales.',
  [2.941,3.87,9.386,2.96],[16,23,8],vanoAlto),
 vivienda({osm:675205035,x:-1630,z:-1350.6,h:6,filas:2,pisos:0,frentePropio:1,t:0xe3dac9,
  p:[[-9.2,1.6],[-13.7,9.8],[-0.8,16.7],[8.5,-0.4],[6.5,-1.4],[10.6,-9],[12.6,-8],[13.6,-9.9],[0.7,-16.8]]},
  '59-104','Casa del recorte lateral','Carrera 59 cerca de 85-104',
  'El recorte del ala al fondo corresponde a la planta. No se pudo separar la cubierta de sus vecinas. Acceso y pisos por verificar.',
  [8.342,6.882,12.193,3.071],[-6,30,12],recorte),
 vivienda({osm:674747701,x:-1641.9,z:-1398.6,h:6.24,filas:2,pisos:2,frentePropio:2,t:0xe1d9c8,
  p:[[-13.9,7.2],[-2.9,15.2],[13.8,-7.2],[2.8,-15.3]]},
  '59b-129','Casa junto a la cumbrera','Carrera 59B cerca de 85-129',
  'Punto del Distrito en la planta de dos niveles. Borde gris entre copas en la vista de grupo, sin poder atribuir el tono a un solo techo.',
  [8.064,6.519,9.535,2.12],[17,27,12],larga129),
 vivienda({osm:675002167,x:-1652.4,z:-1379.1,h:3.33,filas:1,pisos:0,frentePropio:0,t:0xdbcaae,
  p:[[4.9,-0.8],[-0.7,-4.9],[-4.9,0.8],[0.7,4.9]]},
  'fondo-129','Pieza del patio entre carreras','Patio entre carreras 59 y 59B',
  'Planta interior de unos 7 m de lado. Se desconoce el uso y si comparte acceso con otra casa. Vanos y altura estimados.',
  [3.941,3.249,2.693,1.688],[8,15,3],escuadra),
 vivienda({osm:674747709,x:-1565.8,z:-1416.1,h:3.33,filas:1,pisos:0,frentePropio:0,t:0xddd6c7,
  p:[[-6.5,3.7],[1.1,7.4],[6.6,-3.8],[-1.1,-7.5]]},
  '59b-88','Frente junto al patio de teja','Carrera 59B cerca de 85-88',
  'La teja de la casa vecina tapa la proyección del frente. Solo se confirma la planta de 8,45 m. Acabados y altura provisionales.',
  [3.661,4.541,14.945,1.79],[13,20,10],frente88)
]
