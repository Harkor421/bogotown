import {cota} from './terreno.js'
// Carrera 49D. Ver villaRebeca.md para las referencias y la calibración.
const X=-3190,Z=-1030.2,A=-.4815,C=Math.cos(A),S=Math.sin(A)
const {sin,cos,atan2,hypot,PI}=Math
const cal=0xeee7d6,arena=0xd5c8ab,ladrillo=0xa15e4c,rojo=0x915445,
 claro=0xcfc5ab,carbon=0x28292e,marco=0x43332e,sombra=0x483432,vidrio=0x384653,
 gris=0xa2a097,teja=0xa7634f,cesped=0x698046
const mundo=(u,v)=>[X+C*u+S*v,Z-S*u+C*v]
const vista=(vista,nombre,x,y,z,u,h,v,campo,encuadre)=>{
 const [a,b]=mundo(x,z)
 return {vista,nombre,origen:[X,Z],ojo:[a,y,b],rumbo:atan2(u-x,z-v)-A,
  inclinacion:atan2(y-h,hypot(u-x,z-v)),campo,encuadre}
}
function fachada(d){
 const b=(x,y,z,w,h,l,c)=>d.caja(x,y,z,w,h,l,0,c)
 // Delante del patio la masa se abre para la sala del segundo nivel.
 b(0,5.24,5.553,23.718,14.48,11.866,ladrillo)
 b(-10.151,5.24,-6.019,3.514,14.48,11.26,ladrillo)
 b(8.533,5.24,-6.017,3.97,14.48,11.256,arena)
 b(-.922,1.045,-6.019,14.945,6.09,11.26,rojo)
 b(-.922,9.615,-6.019,14.945,5.73,11.26,arena)
 b(-.921,5.363,-11.46,14.953,2.816,.374,arena)
 b(0,1.107,11.533,24.035,5.582,.26,ladrillo)
 b(-.15,8.2,11.503,23.438,8.58,.248,ladrillo)
 b(.04,3.863,11.747,23.897,.139,.581,claro)
 // El lado derecho no repite los huecos de la izquierda.
 for(const [x,w] of [[-8.89,2.146],[-5.212,2.016],[1.992,.881],[5.331,2.233],[8.927,2.219]]){
  b(x,8.213,11.711,w,8.508,.244,cal)
  if(d.detalle){
   for(const s of [-1,1])b(x+w*.483*s,8.234,11.847,.056,8.46,.06,arena)
   for(const y of [6.674,9.363,11.687])b(x,y,11.842,w-.065,.026,.037,claro)
  }
 }
 function hueco(x,y,w,h,claroFondo,cajon,reja=false,toldo=false){
  const z=claroFondo?11.848:11.651
  b(x,y,z,w+.116,h+.117,.1,marco)
  b(x,y,z+.065,w,h,.079,((x+y)*10|0)%3?vidrio:0x394452)
  if(cajon){
   b(x,y-h*.5-.243,z+.25,w+.346,.48,.578,cal)
   b(x,y-h*.5-.041,z+.272,w+.431,.077,.643,0xf8efda)
   b(x,y-h*.5-.016,z+.264,w+.277,.049,.405,0x766957)
   if(d.detalle)b(x,y-h*.5-.474,z+.237,w+.349,.045,.563,arena)
  }
  if(toldo)b(x,y+h*.5+.121,z+.119,w+.308,.094,.475,cal)
  if(!d.detalle)return
  b(x,y,z+.126,.048,h,.054,carbon)
  b(x,y+h*.5,z+.102,w+.064,.063,.074,carbon)
  b(x,y-h*.5,z+.094,w+.048,.063,.083,carbon)
  if(reja){
   for(let i=-5;i<=5;i++)b(x+i*w/11,y,z+.168,.028,h+.072,.036,0x26282a)
   for(const s of [-1,1])b(x,y+h*s*.286,z+.17,w+.068,.026,.039,carbon)
  }
 }
 for(let i=0;i<3;i++){
  const y=5.835+2.458*i
  hueco(-8.92,y,1.352,i===2?.544:.862,true,true,i===1)
  hueco(-5.374,y+.078,.65,.389,true,false)
  hueco(-2.915,y,1.383,.848,false,true,i===1)
  hueco(-1.391,y,1.276,.897,false,false,false,true)
  hueco(5.346,y+.061,.922,.412,true,false)
  hueco(8.916,y,1.45,i===2?.563:.893,true,true,i<2)
 }
 hueco(4.133,8.352,.85,.418,false,false)
 for(let x of [-8.856,1.04,8.665])hueco(x,3.216,1.265,.831,false,true)
 hueco(-11.089,3.243,.928,.916,false,false)
 hueco(3.363,3.599,.665,.29,false,false)
 for(const s of [-1,1]){
  const x=s*11.12
  // Retornos abiertos, con el parapeto de ladrillo por delante del vidrio.
  for(let j=0;j<3;j++){
   const y=4.103+2.591*j
   b(x,y+1.074,11.654,1.638,1.878,.1,carbon)
   b(x,y+1.18,11.743,1.492,1.694,.093,0x465059)
   b(x,y+.461,12.088,1.66,1.058,.36,ladrillo)
   b(x,y+.096,11.939,1.806,.218,.805,cal)
   b(x,y+1.019,12.099,1.695,.084,.413,claro)
   if(d.detalle){
    b(x+s*.736,y+1.518,11.891,.091,1.192,.091,marco)
    b(x-s*.713,y+1.377,11.999,.149,1.44,.686,cal)
    b(x+s*.778,y+.501,11.748,.145,.942,.754,rojo)
   }
  }
  b(x,11.839,12.012,1.637,1.266,.41,ladrillo)
  b(x,11.179,11.954,1.705,.104,.765,cal)
 }
 // Dos coronaciones diferentes, la cercha clara y el techo azul oscuro.
 b(-5.984,12.55,8.535,10.732,.162,6.129,arena)
 b(-5.984,13.722,11.452,9.486,.124,.148,cal)
 for(let j=0;j<8;j++){
  const x=-10.635+j*1.329
  b(x,13.122,11.44,.114,1.174,.165,claro)
  if(d.detalle&&j!==7)for(const s of [-1,1])
   d.viga(x+.664,12.589,11.44,x+.664+s*.536,13.698,11.44,.045,gris)
 }
 b(5.013,13.556,8.124,9.491,.143,6.864,0x345056)
 b(5.013,13.607,11.55,9.498,.09,.109,0x537478)
 for(let i=-3;i<=3;i++)b(5.013+i*1.526,13.039,11.496,.061,1.12,.07,gris)
 for(const s of [-1,1]){
  const u=s<0?-11.94:11.948
  b(u,8.21,5.204,.188,8.479,12.461,arena)
  b(u,8.28,2.181,.245,8.381,3.095,ladrillo)
  for(let i=0;i<4;i++)for(let z of [5.631,8.416]){
   const y=3.191+2.493*i
   b(u+s*.139,y,z,.135,1.302,2.543,marco)
   b(u+s*.211,y,z,.064,1.19,2.422,vidrio)
   if(d.detalle)b(u+s*.257,y,z,.059,1.193,.046,carbon)
  }
 }
 for(let j=0;j<4;j++)for(let x of [-10.01,-6.472,-3.032,.35,4.135,8.223]){
  const y=3.011+2.49*j
  b(x,y,-11.661,1.944,1.354,.135,marco)
  b(x,y,-11.747,1.819,1.213,.063,vidrio)
  if(d.detalle)b(x,y-.66,-11.768,2.096,.089,.311,cal)
 }
}

function entrada(d){
 const b=(x,y,z,w,h,l,c)=>d.caja(x,y,z,w,h,l,0,c)
 // En la malla de terreno no se puede excavar un sótano. El umbral llega
 // hasta la cota de cada extremo y la entrada se representa en sombra.
 for(const x of [-7.46,5.986]){
  const y=x<0?-.51:.622
  b(x,.87,11.743,2.917,2.037,.182,carbon)
  b(x,1.917,11.827,3.214,.134,.173,sombra)
  for(let i=-2;i<=2;i++)b(x+.516*i,.854,11.858,.056,1.912,.123,gris)
  for(let j=0;j<9;j++)b(x,.113+j*.21,11.855,2.911,.047,.071,gris)
  for(let i=0;i<8;i++){
   const z=12.095+i*.664
   b(x,y+.06+i*.026,z,2.921,.224,.677,0x918a7e)
   for(const s of [-1,1]){
    b(x+s*1.542,y-.21,z,.173,1.473-i*.058,.671,ladrillo)
    b(x+s*1.542,y+.553-i*.029,z,.19,.072,.672,arena)
   }
   if(d.detalle)for(let j=-1;j<=1;j++)b(x,y+.184+i*.026,z+j*.188,2.918,.018,.044,0x766e66)
  }
 }
 b(-2.347,1.047,11.79,2.301,2.364,.211,0x302929)
 b(-2.347,1.03,11.94,1.674,2.125,.125,0x232222)
 b(-2.347,2.255,12.182,2.231,.232,1.148,arena)
 for(let s of [-1,1]){
  b(-2.347+s*.966,1.027,12.023,.202,2.489,.539,cal)
  if(d.detalle)b(-2.347+s*.083,.912,12.038,.047,.647,.065,gris)
 }
 for(let i=0;i<7;i++)b(-2.274,-.265+i*.064,12.758+.648*i,1.861,.607,.662,0x9e7963)
 for(let [x,w,y] of [[-4.807,1.941,.442],[1.491,5.314,1.021],[-10.538,2.824,.146],[9.69,3.746,1.234]]){
  b(x,y-.895,14.014,w,1.713,4.518,ladrillo)
  b(x,y-.016,14.041,w+.068,.139,4.531,arena)
  b(x,y+.045,14.058,w-.169,.084,4.265,cesped)
 }
 for(let j=0;j<16;j++){
  const x=-5.404+.608*j
  b(x,.077+x*.064,16.857,.594,.391,1.077,teja)
  if(d.detalle)for(let k=0;k<2;k++)b(x,.283+x*.064,16.591+.527*k,.586,.032,.511,(j+k)%2?0xb16c58:teja)
 }
 // Ficus recortado y pequeño jardín a los pies de la palma.
 d.viga(-3.531,.38,13.94,-3.198,2.466,13.627,.137,0x604f39)
 for(let i=-1;i<=1;i++)d.viga(-3.221,1.827,13.624,-3.112+i*1.222,2.995,13.637,.066,0x66513d)
 // Agrupar volúmenes pequeños bajo el perfil de la poda. La palma es
 // de menor porte que las palmeras de las vías principales.
 const hojas=[0x476b2a,0x546f32,0x42602c,0x587933,0x4a6530]
 for(let i=0;i<9;i++)for(let j=0;j<3;j++){
  const x=-5.534+i*.555,z=13.023+j*.51,r=sin(7*i+3*j)
  d.esfera(x,3.142+.121*r,z,.595+.041*r,.847+.084*r,.639,hojas[(i+2*j)%5])
  if(d.detalle){
   d.mata(x,3.618+.164*r,z+.29,.811,i*.728+j,hojas[(i+2*j+2)%5])
   d.mata(x,2.712+.157*r,z+.34,.784,i*.946+j,hojas[(i+j)%5])
   for(let k=0;k<3;k++)d.esfera(x+.153*cos(i-k),3.61-.362*k+.168*r,z+.418+.19*sin(3*i-j+k),.356,.389,.349,hojas[(i+2*j+k)%5])
  }
 }
 d.arbol(3.187,13.445,5.226,'palma')
 for(let j=0;j<12;j++){
  const x=1.064+j*.203,z=13.577+.286*cos(j*4)
  d.esfera(x,1.289,z,.323,.304+.073*sin(j),.422,hojas[(j+1)%5])
  d.mata(x,1.294,z,.738+.076*sin(j),j*.916,0x425d34)
 }
 if(!d.detalle)return
 b(-1.17,2.357,11.769,.198,.415,.168,carbon)
 for(let i=0;i<3;i++)b(-1.17,2.279+i*.102,11.869,.114,.055,.057,0xdeceaf)
 b(-4.784,.558,14.687,1.343,.126,.781,0x556b37)
 d.bajoMarquesina(-2.347,2.113,12.137,2.011,.042,.854,claro,0)
}

// El apartamento es una reconstrucción parcial. La posición dentro de la
// planta y la planta del patio de luz son estimaciones, ver la ficha.
function sala(d){
 const blanco=0xf1e9d7,hueso=0xfff7e8,metal=0x65584a,oscuro=0x4b3021
 const b=(x,y,z,w,h,l,c)=>d.caja(x,4.128+y,z,w,h,l,0,c)
 b(2.499,2.609,-4.556,7.627,.115,7.985,blanco)
 b(6.391,1.301,-4.566,.187,2.665,8.291,blanco)
 b(2.565,1.246,-.418,7.898,2.713,.211,cal)
 b(-1.293,.449,-4.551,.154,.901,7.957,blanco)
 b(-1.293,2.444,-4.551,.154,.246,7.957,blanco)
 for(let z of [-8.066,-1.042])b(-1.293,1.59,z,.167,1.524,.938,blanco)
 for(let s of [-1,1]){
  b(-1.178,1.62,-4.551+s*3.064,.144,1.427,.129,marco)
  b(-1.171,1.62+s*.709,-4.551,.145,.071,6.234,marco)
 }
 for(let i=-2;i<=2;i++)b(-1.217,1.62,-4.551+i, .081,1.407,.043,carbon)
 d.cristalClaro(-1.27,5.74,-4.551,.033,1.352,6.099,0xbed5d8)
 // El ventanal da al patio y a los equipos que se ven del otro lado.
 b(-6.164,1.377,-4.836,.248,2.899,8.781,arena)
 b(-6.011,2.475,-4.836,.091,.668,8.81,ladrillo)
 for(let z of [-7.81,-4.893,-1.979]){
  b(-5.948,1.531,z,.069,1.349,2.353,marco)
  b(-5.901,1.528,z,.054,1.234,2.214,vidrio)
  b(-5.839,1.537,z,.067,1.297,.048,marco)
  b(-5.798,2.184,z+1.152,.434,.459,.839,cal)
  b(-5.567,2.17,z+1.069,.036,.331,.46,gris)
  for(let i=0;i<7;i++)b(-5.537,2.046+i*.043,z+1.056,.02,.018,.427,carbon)
 }
 for(let s of [-1,1])for(let j=0;j<12;j++){
  const x=-1.01+.046*sin(j*1.587)
  b(x,1.201,-4.54+s*(3.359-j*.052),.075,2.316,.069,j%2?0xfffcf2:0xeee6d6)
 }
 for(let y of [.056,2.44]){
  b(6.262,y,-4.566,.062,.126,7.977,hueso)
  b(-1.178,y,-4.56,.069,.126,7.976,hueso)
 }
 // Paso de arco rebajado y lateral estriado.
 const xc=3.112
 for(const [x,w] of [[.518,3.88],[5.124,2.71]]){
  b(x,1.279,-8.571,w,2.623,.164,blanco)
  b(x,.068,-8.462,w,.127,.105,hueso)
  b(x,2.452,-8.441,w,.142,.136,hueso)
 }
 b(xc,2.426,-8.574,1.41,.398,.201,blanco)
 d.dintel(xc,6.207,-8.575,1.317,.533,.22,0,hueso)
 for(let s of [-1,1]){
  b(xc+s*.665,.931,-8.439,.099,1.862,.136,hueso)
  b(xc+s*.721,.938,-8.398,.034,1.882,.053,cal)
 }
 for(let k=0;k<2;k++)for(let i=0;i<22;i++){
  const P=j=>[xc+(.667+k*.046)*cos(PI*j/22),5.974+(.406+k*.043)*sin(PI*j/22),-8.397]
  d.viga(...P(i),...P(i+1),.041,hueso)
 }
 b(1.548,1.277,-8.33,.494,2.548,.381,blanco)
 for(let j=-4;j<=4;j++)b(1.548+j*.049,1.207,-8.107,.028,2.157,.061,hueso)
 for(let y of [.086,2.384,2.457])b(1.548,y,-8.318,.594,.108,.517,hueso)
 for(let x of [.799,4.937]){
  b(x,2.155,-8.469,.478,.216,.06,0x938d82)
  for(let j=0;j<12;j++)b(x-.219+j*.04,2.155,-8.428,.019,.19,.063,marco)
 }
 b(xc,2.321,-9.928,1.763,.181,2.625,oscuro)
 b(xc,-.033,-9.928,1.666,.064,2.817,cal)
 for(let s of [-1,1])b(xc+s*.779,1.092,-9.908,.133,2.203,2.712,0x77503a)
 b(xc,1.127,-11.227,1.361,2.262,.081,0xbba688)
 b(4.997,1.077,-8.392,1.064,2.154,.102,0x754c32)
 b(4.997,1.077,-8.311,.924,1.998,.071,0x85543a)
 b(4.655,.976,-8.248,.153,.06,.061,metal)
 // Consola del muro y dos ventiladores de cuatro aspas.
 b(.187,.778,-7.915,1.385,.098,.431,oscuro)
 for(const s of [-1,1])for(const t of [-1,1]){
  const z=-7.915+t*.165
  d.viga(.187+.612*s,4.866,z,.187+.563*s,4.146,z,.034,oscuro)
 }
 for(const z of [-2.552,-5.938]){
  d.tronco(.851,6.574,z,.034,.034,.231,metal)
  d.tronco(.851,6.401,z,.142,.132,.151,metal)
  for(let i=0;i<4;i++){
   let a=i*PI*.5+.323
   d.caja(.851+.397*cos(a),6.402,z-.397*sin(a),.577,.028,.116,a,0x423629)
  }
 }
 for(let x of [3.709,5.201]){
  d.tronco(x,6.638,-4.226,.176,.173,.056,hueso)
  d.tronco(x,6.582,-4.226,.118,.133,.084,metal)
  d.esfera(x,6.511,-4.226,.163,.132,.163,0xffe6b9)
 }
 d.superficie(2.514,4.128,-4.536,'La Rebeca · terrazo',T=>({
  geometria:new T.PlaneGeometry(7.64,8.053).rotateX(-PI*.5),
  vanosEsquina:[[7.64,8.053],[-3.075,.934,3.054,2.301],[.003,.002,1.247,2.16]],terrazo:true
 }))
}


// La isleta se ajusta a la rasante, sin modificar la circulación del retorno.
function isla(d){
 const p=[[-5.34,29.44],[-3.76,27.68],[.47,25.07],[15.823,24.17],[17.67,25.36],
  [17.98,27],[16.17,29.86],[14.42,30.82],[-.25,31.96],[-3.96,31.26]]
 const punto=([u,v],h)=>{
  const [x,z]=mundo(u,v)
  return [u,cota(x,z)-cota(X,Z)+h,v]
 }
 const medio=[6.25,28.364]
 d.superficie(0,0,0,'La Rebeca · separador de la 49D',T=>{
  const a=[],tonos=[]
  function tri(p,q,r,c){
   a.push(...p,...q,...r)
   const rgb=new T.Color(c)
   for(let i=0;i<3;i++)tonos.push(rgb.r,rgb.g,rgb.b)
  }
  const paso=(p,k)=>p.map((x,i)=>x*(1-k)+medio[i]*k)
  for(let i=0;i<p.length;i++){
   const v=p[i],w=p[(i+1)%p.length]
   for(let j=0;j<8;j++){
    const a=paso(v,j/8),b=paso(v,(j+1)/8),c=paso(w,(j+1)/8),r=paso(w,j/8)
    const t=j===0?0x58743a:0x648344
    tri(punto(a,.18),punto(b,.18),punto(r,.18),t)
    if(j<7)tri(punto(r,.18),punto(b,.18),punto(c,.18),t)
   }
   tri(punto(v,-.14),punto(v,.216),punto(w,-.14),gris)
   tri(punto(w,-.14),punto(v,.216),punto(w,.216),gris)
  }
  const geometria=new T.BufferGeometry()
  geometria.setAttribute('position',new T.Float32BufferAttribute(a,3))
  geometria.setAttribute('color',new T.Float32BufferAttribute(tonos,3))
  geometria.computeVertexNormals()
  return {geometria,coloresPropios:true}
 })
 for(let j=0;j<p.length;j++)d.viga(...punto(p[j],.208),...punto(p[(j+1)%p.length],.208),.127,0xddd9c9)
 const [u,h,v]=punto([9.25,27.43],0)
 const rama=(x,y,z,X,Y,Z,r)=>d.viga(u+x,h+y,v+z,u+X,h+Y,v+Z,r,0x6e574a)
 rama(0,0,0,-.27,2.51,.26,.205)
 for(let i=0;i<6;i++){
  const t=i*2.4,x=1.25*cos(t),z=1.57*sin(t),y=4.013+i*.382
  rama(-.27,2.51,.26,x,y,z,.079)
  if(!d.detalle)continue
  for(let j=-1;j<=1;j++){
   const a=t+.672*j,U=x+1.884*cos(a),V=z+1.549*sin(a),H=y+2.778-.717*j
   rama(x,y,z,U,H,V,.037)
   for(let s of [-1,1])rama(U,H,V,U+1.1*cos(a+s),H+1.23,V+.883*sin(a+s),.013)
  }
 }
 d.viga(u,h+.023,v,u-.096,h+.944,v+.096,.211,0xdeddd3)
 if(d.detalle){
  for(let k=0;k<16;k++){
   const a=k*2.4,L=2.17+Math.sin(a*3)*.47,x=L*Math.cos(a),z=L*Math.sin(a),y=3.48+k*.163
   rama(-.27,2.51,.26,x,y,z,.046)
   for(const s of [-1,1]){
    const b=a+.652*s,f=x+1.587*Math.cos(b),p=z+1.765*Math.sin(b)
    rama(x,y,z,f,y+1.343,p,.022)
    for(const j of [-1,1])rama(f,y+1.343,p,f+Math.cos(b+j)*.97,y+2.08,p+Math.sin(b+j)*.85,.012)
   }
  }
 }
 for(let [x,z,altura] of [[3.865,27.148,8.29],[-.53,28.83,7.143],[6.266,27.384,6.965]]){
  const [m,n]=mundo(x,z)
  d.orientar(m,n,A)
  d.arbol(0,0,altura)
 }
 d.orientar(...mundo(10.55,25.97),A)
 d.tronco(0,4.049,0,.095,.068,8.225,0xada38f)
 d.caja(0,7.993,0,.099,.143,1.479,0,0x7c705d)
 for(let z of [-.598,0,.598])d.tronco(0,8.133,z,.076,.081,.211,carbon)
 d.orientar()
}

function otro(d){
 d.orientar(-3219,-1042.3,-.4041)
 const b=(x,y,z,w,h,l,c)=>d.caja(x,y,z,w,h,l,0,c)
 b(0,5.24,0,22.226,14.48,12.906,0xe6e0ce)
 for(const s of [-1,1]){
  b(0,12.598,s*6.469,22.418,.452,.208,cal)
  b(11.098*s,12.598,0,.211,.452,12.819,cal)
 }
 b(1.051,12.976,-1.237,4.742,1.095,4.122,arena)
 for(let j=0;j<4;j++){
  const y=1.581+3.12*j
  for(let s of [-1,1]){
   for(let i=0;i<6;i++){
    const x=-8.908+i*3.546
    if(!j&&s===1&&i===2){
     b(x,1.416,6.529,2.211,2.794,.222,carbon)
     b(x,2.826,6.953,3.136,.166,1.033,cal)
     continue
    }
    b(x,y,6.485*s,1.479,1.261,.114,marco)
    b(x,y,6.575*s,1.35,1.146,.086,vidrio)
    if(d.detalle)b(x,y,6.646*s,.048,1.148,.074,marco)
   }
   // Tres ejes visibles a la izquierda de la torre de ladrillo.
   for(let z of [-3.936,-.731,2.814]){
    b(s*11.137,y,z,.097,1.199,1.694,carbon)
    b(s*11.213,y,z,.074,1.074,1.563,vidrio)
    if(d.detalle){
     b(s*11.254,y,z,.056,1.082,.038,marco)
     b(s*11.196,y-.611,z,.265,.081,1.788,cal)
    }
   }
  }
 }
 d.orientar()
}
export const villaRebeca=[
 {id:'villa-la-rebeca',n:'Edificio La Rebeca',dir:'Carrera 49D #96A-92',
  fuente:'https://www.properstar.es/vivienda/118611234',
  alcance:'Frente de ladrillo, franjas claras, pasos al garaje y sala según dos galerías. La posición de la sala dentro del edificio, el patio, la parte trasera y las medidas son aproximaciones.',
  x:-3199.27,z:-1009.808,a:.445,elevacion:-.232,radio:135,ocultar:[[X,Z]],alturaJuego:12.48,pisosJuego:4,
  edificio:{x:X,z:Z,h:12.48,ancho:24,encuadre:.52,nombre:'La Rebeca'},
  perspectivas:[
   {vista:'foto',nombre:'Desde la 49D',origen:[X,Z],ojo:[mundo(1.904,22.013)[0],1.833,mundo(1.904,22.013)[1]],rumbo:.458454,inclinacion:-.241391,campo:86.237,encuadre:1.195},
   vista('retorno','La curva de la 49D',21.659,4.203,22.355,1.676,7.39,21.535,82.052,1.06),
   vista('jardin','El jardín de entrada',-1.497,1.617,19.411,-2.22,1.28,11.87,64),
   vista('sala','Sala del segundo piso',3.875,5.567,-1.083,2.045,5.372,-8.437,71,.93),
   vista('ventanal','Ventana al patio',4.099,5.337,-2.875,-.193,5.323,-6.518,74,1.04),
   vista('arco','Paso de la sala',2.31,5.465,-5.391,3.389,5.485,-8.432,58)
  ],
  dibujar(d){
   d.orientar(X,Z,A)
   fachada(d)
   entrada(d)
   if(d.detalle)sala(d)
   isla(d)
   d.orientar()
  }},
 {id:'villa-fondo-rebeca',n:'Edificio claro junto a La Rebeca',dir:'Entre la calle 98 y el retorno de la 49D',
  fuente:'https://www.openstreetmap.org/way/751617076',
  alcance:'Se ve parte del muro claro y sus ventanas detrás de La Rebeca. La atribución del costado es probable. Acceso, remate y caras no visibles por comprobar.',
  x:-3219.628,z:-1023.192,a:-.006,elevacion:-.219,radio:127,ocultar:[[-3219,-1042.3]],alturaJuego:12.48,pisosJuego:4,
  edificio:{x:-3219,z:-1042.3,h:12.48,ancho:22.34,encuadre:.45,nombre:'Edificio del fondo'},
  perspectivas:[vista('costado','Costado desde la 49D',-9.294,7.331,15.959,-20.237,7.787,2.487,48)],
  dibujar:otro}
]
