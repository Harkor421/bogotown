// Una casa entre las placas 144 y 154 de la 54. Véase rioArcos54.md.
// En los ejes del patio, el origen está en el pilar de ladrillo rojo.
const A=-.47005,C=Math.cos(A),S=Math.sin(A),X=-2436.2,Z=-1472.2
const sitio=(u,v)=>[X+C*u+S*v,Z-S*u+C*v]
const patio=(u,v)=>sitio(u+2.68,v+7.218)
const cal=0xf5f2eb,rojo=0x993f2c,teja=0xbb5d43,verde=0x4a8178,
 vidrio=0x546667,acero=0x949997,piso=0xcfc1a8,forja=0x484946
function ladrillos(g,w,h){
 g.fillStyle='#c59175';g.fillRect(0,0,w,h)
 const l=w/56,m=h/24
 for(let j=0;j<24;j++)for(let k=0;k<56;k++){
  g.fillStyle=['#994632','#a34e39','#b46148','#a4553c'][(j*k+j+k)%4]
  g.fillRect(k*l+1,j*m+1,l-2,m-2)
 }
 for(const x of [.616,.871]){
  g.fillStyle='#c4b4a3';g.fillRect(w*(x-.03),0,w*.06,h)
  for(let k=0;k<2400;k++){
   g.fillStyle=k%2?'#988978':'#e6dacc'
   g.fillRect(w*(x-.03+.06*((k*137)%491)/491),h*((k*107)%691)/691,3,2)
  }
 }
}
function reja(d,x,y,z,w,h){
 if(!d.detalle)return
 // Dos familias de diagonales cortadas en el marco de la ventana.
 for(const s of [-1,1])for(let j=-6;j<=6;j++){
  const q=.297*j,a=Math.max(-w/2,-h/2-q),b=Math.min(w/2,h/2-q)
  if(b>a)d.viga(x+a,y+s*(a+q),z,x+b,y+s*(b+q),z,.012,forja)
 }
}
function izquierda(d,b){
 // Se respeta el quiebre de la planta superior en retranqueos.bin.
 for(const [p,y,h] of [
  [[[-10.63,9.33],[-3.46,-9.46],[-.83,-9.44],[-.83,9.33]],-1,4.31],
  [[[-6.97,.21],[-9.63,7.3],[-4.48,7.47],[-4.56,8.63],[-.73,8.77],[-.73,-.18],[2.28,-.38],[2.1,-9.28],[-2.51,-9.28]],3.31,2.93]
 ]){
  d.superficie(0,y,0,'Quiebres de la casa contigua',T=>{
   const s=new T.Shape()
   p.forEach(([u,v],i)=>i?s.lineTo(u,-v):s.moveTo(u,-v));s.closePath()
   return {geometria:new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false}).rotateX(-Math.PI/2)}
  },cal)
 }
 b(-6.92,1.748,9.343,3.412,2.237,.123,0xb8b2a9)
 b(-3.758,1.806,9.406,1.148,2.321,.196,0x543d32)
 b(-7.067,4.749,7.477,2.032,1.39,.217,vidrio)
 b(-2.754,4.697,8.783,1.833,1.425,.145,0x304347)
 b(-2.702,5.853,8.817,3.242,.263,.263)
 if(d.detalle){
  b(-2.753,4.696,8.878,.077,1.463,.043)
  for(const y of [4.499,5.034])b(-2.752,y,8.886,1.878,.057,.056)
  for(const x of [-8.32,-7.48,-6.64,-5.8,-4.96])b(x,5.64,8.01,.134,.133,1.1)
  b(-6.64,5.64,8.52,3.435,.121,.128)
 }
}
function casa(d){
 d.orientar(X,Z,A)
 const b=(x,y,z,w,h,l,c=cal,a=0,m)=>d.caja(x,y,z,w,h,l,a,c,m)
 izquierda(d,b)
 // Extremo hacia el 144 y cuerpo bajo que une las dos alas.
 b(8.333,1.239,-.024,4.121,4.511,18.688,0xe9e4d6)
 b(8.469,1.752,9.335,2.934,2.31,.097,0xd8d7cd)
 b(8.332,3.498,9.512,4.122,.25,.403)
 b(2.718,1.199,-5.097,7.147,4.49,8.602,cal)
 d.orientar(...patio(0,0),A)
 // La calle sube 60 cm sobre la cota central.
 // La cota del pilar sube 0,457 m sobre la cota del edificio.
 const suelo=.2454
 const c=(x,y,z,...p)=>b(x,y+suelo,z,...p)
 c(.055,-.345,-1.384,7.162,.706,11.639,rojo)
 c(.047,2.77,-3.819,7.141,.317,8.162)
 c(.047,4.181,-3.543,7.141,2.714,7.595,cal)
 c(.118,5.49,-.063,7.31,.192,.933,0xe0dcd6)
 // Vano alto con retícula en rombo y respiradero de la izquierda.
 c(.984,4.343,.276,2.576,1.493,.087,0x464947)
 c(.984,4.344,.338,2.469,1.358,.078,vidrio)
 c(.984,4.344,.426,.059,1.429,.051,acero)
 c(-2.608,4.454,.275,.435,.823,.097,0x5b5d58)
 reja(d,.984,suelo+4.344,.419,2.47,1.366)
 if(d.detalle)for(let j=0;j<9;j++)c(-2.608,4.104+j*.087,.334,.446,.031,.041,acero)
 // Techo de la terraza, arco lateral y apoyo forrado en ladrillo.
 c(.003,1.015,.032,.364,2.057,.397,rojo)
 d.dintel(-1.759,suelo+2.36,.087,3.179,.702,.332,0,cal)
 d.dintel(.013,suelo+2.347,-.891,1.482,.718,.353,Math.PI/2,cal)
 c(1.883,2.563,.142,3.495,.341,.23)
 d.panel(-1.141,suelo+2.882,.294,0,.612,.218,'54-150',g=>{
  g.fillStyle='#464540';g.font='bold 112px serif';g.textAlign='center'
  g.scale(2.1,1);g.fillText('91-150',244,106)
 })
 if(d.detalle){
  for(let j=1;j<18;j++){
   c(.003,.116*j,.032,.372,.008,.409,0xcda099)
   for(const s of [-1,1])c(j%2?.063:-.063,.116*j-.058,.032+s*.2,.009,.114,.009,0xcda099)
  }
  c(3.172,3.497,.395,.487,.387,.297,0xd2cebc)
  for(let j=0;j<5;j++)c(3.172,3.407+j*.049,.547,.396,.018,.027,0x746d62)
  c(.005,2.337,-1.64,.261,.259,.118,0xd4cdc0)
  c(.005,2.337,-1.571,.172,.171,.036,0x3a3938)
 }
 // Los dos huecos hacia la terraza se ven desde la sala y desde fuera.
 for(const [x,w] of [[-3.217,.616],[-.765,.271],[.754,.297],[3.248,.735]])
  c(x,1.33,-1.768,w,2.687,.18)
 c(.047,2.439,-1.763,7.154,.405,.187)
 d.dintel(-.013,suelo+2.091,-1.766,1.241,.576,.177,0,cal)
 for(const x of [-1.908,1.9]){
  c(x,.233,-1.772,2.035,.461,.186)
  c(x,2.152,-1.775,2.042,.244,.186)
  for(const y of [.485,2.018])c(x,y,-1.772,2.095,.06,.221,acero)
  c(x,1.244,-1.671,.056,1.522,.059,acero)
  c(x,1.263,-1.822,2.037,1.562,.05,verde)
  reja(d,x,suelo+1.244,-1.656,2.026,1.49)
  reja(d,x,suelo+1.244,-1.864,2.026,1.49)
 }
 // La hoja interior queda abierta contra el paño contiguo.
 d.ventanaArco(.669,suelo+1.159,-2.323,1.053,2.252,.083,0x6b3124,Math.PI/2)
 c(.055,.011,-4.852,7.036,.044,6.112,piso)
 c(.057,.067,-1.572,1.257,.079,.228,0xe0d6c4)
 c(.038,1.274,-7.935,7.125,2.736,.189)
 for(const x of [-3.471,3.53])c(x,1.274,-4.882,.123,2.734,6.118)
 if(d.detalle){
  for(let j=0;j<9;j++)c(.017,.035,-2.114-j*.667,6.989,.006,.019,0xeee4cd)
  for(let j=0;j<10;j++)c(-3.033+j*.674,.036,-4.853,.015,.007,5.927,0xeee4cd)
  // Estancia contigua y puerta de cuarterones de vidrio.
  c(.662,2.436,-3.566,.146,.395,3.619)
  c(.664,1.271,-5.536,.171,2.571,.384)
  c(.662,1.19,-6.187,.096,2.283,.948,vidrio)
  for(let i=0;i<4;i++)c(.582,1.157,-5.702-i*.317,.061,2.183,.051,0x543324)
  for(let i=0;i<6;i++)c(.584,.111+i*.418,-6.177,.068,.054,.958,0x543324)
  c(.651,2.417,-6.751,.171,.416,2.244)
  c(.622,1.138,-7.304,.129,2.27,1.353)
  for(const x of [-3.378,3.437])c(x,.108,-4.868,.052,.144,6.019,0xa4927b)
  c(1.452,2.532,-2.537,.122,.066,.143,forja)
 }
 // Jardín, dos arcos bajos y dos paños rectangulares junto al portón.
 c(.043,-.066,1.348,7.225,.132,6.136,0xac6046)
 d.losa(.04,suelo+.017,1.318,7.107,5.989,ladrillos)
 for(const s of [-1,1]){
  const x=s<0?-3.476:3.572
  c(x,1.24,-.795,.155,2.475,1.919)
  c(x,.225,2.279,.159,.474,4.316)
  c(x,2.145,2.279,.161,.535,4.317)
  for(const z of [.23,2.289,4.321])c(x,1.185,z,.164,1.773,.445)
  if(s<0)for(const z of [1.236,3.312]){
   d.dintel(x,suelo+1.758,z,1.669,.504,.168,Math.PI/2,cal)
   for(let j=0;j<5;j++)c(x,.594+j*.249,z,.088,.086,1.656,acero)
  }
  else for(const z of [1.254,3.304])d.verja(x,suelo+1.186,z,1.679,1.481,.062,Math.PI/2,acero)
  c(x,2.427,2.242,.373,.113,4.494,teja)
  if(d.detalle)for(let j=0;j<23;j++)d.viga(x-.184,suelo+2.481,.09+j*.194,x+.184,suelo+2.481,.09+j*.194,.081,teja)
 }
 c(-3.106,.199,2.146,.706,.386,4.064)
 c(-3.104,.409,2.129,.744,.085,4.098,teja)
 c(-3.104,.452,2.129,.552,.022,3.849,0x513d33)
 if(d.detalle)for(let i=0;i<8;i++)d.mata(-3.074,suelo+.476,.363+.503*i,.354,.826*i,i%2?0x486337:0x709646)
 c(.134,1.279,4.358,.206,2.548,.236,rojo)
 c(-1.702,.124,4.351,3.476,.273,.199)
 for(const x of [-1.695,1.877]){
  for(const y of [.226,2.269])c(x,y,4.351,3.393,.105,.1,0xbbb6ab)
  for(let i=0;i<=16;i++)c(x-1.651+i*.206,1.242,4.348,.034,2.115,.057,acero)
 }
 d.tejado(1.875,suelo+2.316,4.354,3.881,.458,1.12,teja,true)
 if(d.detalle){
  for(let j=0;j<20;j++){
   const x=.112+j*.184
   for(const k of [-1,1])d.viga(x,suelo+2.316,4.354+.537*k,x,suelo+2.763,4.354,.048,teja)
  }
 }
 d.orientar()
 d.arbol(...patio(-2.54,4.832),6.36)
}

function toma(vista,nombre,x,h,z,a,inclinacion,campo){
 const [u,v]=patio(x,z)
 return {vista,nombre,origen:[X,Z],ojo:[u,h+.702,v],rumbo:a-A,inclinacion,campo}
}
const [x,z]=patio(-1,7)
// Únicamente la parte baja se distingue al fondo de la segunda toma.
const B=2.735,X2=-2443.8,Z2=-1437.1
function enfrente(d){
 d.orientar(X2,Z2,B)
 const b=(x,y,z,w,h,l,c=cal)=>d.caja(x,y,z,w,h,l,0,c)
 b(.006,2.615,.001,12.873,7.091,8.95,0xf4f4ed)
 b(.005,6.098,.002,12.903,.284,9.056)
 b(-.001,.007,7.547,12.93,.307,6.264,0xd5d0c3)
 // Banda de color entre la planta baja y el piso alto.
 for(const x of [-3.78,2.563]){
  b(x,2.561,4.509,2.046,.865,.112,0xc25c40)
  b(x,3.065,4.562,2.357,.146,.353)
  b(x,1.142,4.504,2.118,1.99,.104,0xa4a7a1)
  b(x,1.131,4.561,.079,2.02,.083)
  b(x,4.52,4.501,2.164,1.542,.108,0x637476)
  b(x,4.514,4.561,.078,1.59,.073)
  b(x,3.742,4.557,2.201,.117,.215)
  for(const lado of [-1,1])b(x+lado*1.105,1.569,4.56,.116,3.041,.253)
 }
 b(-.669,1.223,4.495,1.134,2.155,.137,0x77716a)
 for(let j=0;j<5;j++){
  const x=-6.358+j*3.184
  b(x,1.034,10.649,.185,2.188,.181)
  if(j===4)break
  b(x+1.592,.209,10.652,3.09,.298,.207)
  b(x+1.592,2.022,10.644,3.096,.102,.106)
  d.verja(x+1.59,1.175,10.651,3.035,1.647,.054,0,0xe2e2d9)
 }
 d.orientar()
}
export const rioArcos54=[{
 id:'riomar-54-91-150',n:'Casa de los arcos · 91-150',dir:'Carrera 54 #91-150 · Altos de Riomar',
 x,z,a:-.021-A,radio:105,elevacion:-.184,alto:6.29,alturaJuego:6.24,pisosJuego:2,
 edificio:{x:X,z:Z,h:6.24,ancho:20.98,nombre:'Arcos de la 54',encuadre:.46},
 ocultar:[[X,Z]],fuente:'https://co.inmuebles.eu.org/propiedad/3464829-casa-en-arriendo-en-andalucia-barranquilla',
 alcance:'Placa y dúplex central según fotos. Entrada, terraza, sala y arco. El mapa reúne otras dos placas, con alzados por confirmar.',
 perspectivas:[
  toma('arcos','Placa y arcos blancos',.707,1.51,4.166,-.4211,.048,94.71),
  toma('porton','Terraza y acera opuesta',-3.18,1.55,-.378,2.216,-.00649,90.72),
  toma('sala','Sala hacia la entrada',-2.872,1.427,-6.721,2.599,.018,66)
 ],
 solidos:[[-3.544,1.97,-3.544,4.514,3.71,4.514,3.71,1.97].flatMap((x,j,p)=>j%2?[]:patio(x,p[j+1]))],
 altosSolidos:[2.77],dibujar:casa
},{
 id:'riomar-54-franja',n:'Paño anaranjado · carrera 54',dir:'Carrera 54 · frente al 91-150',
 x:X2+15.79*Math.sin(B),z:Z2+15.79*Math.cos(B),a:-B,radio:94,elevacion:-.113,
 alto:6.24,alturaJuego:6.24,pisosJuego:2,
 edificio:{x:X2,z:Z2,h:6.24,ancho:12.87,nombre:'Paño anaranjado',encuadre:.48},
 ocultar:[[X2,Z2]],fuente:'https://co.inmuebles.eu.org/propiedad/3464829-casa-en-arriendo-en-andalucia-barranquilla',
 alcance:'En el contraplano de 91-150 se distinguen la reja blanca y parte de una franja de color. Planta alta, accesos y repetición aproximados.',
 perspectivas:[toma('contraplano','Desde el patio de enfrente',-3.18,1.55,-.378,2.865,.017,46)],
 solidos:[[-6.454,10.534,6.465,10.534,6.465,10.763,-6.454,10.763].flatMap((x,j,p)=>
  j%2?[]:[X2+x*Math.cos(B)+p[j+1]*Math.sin(B),Z2-x*Math.sin(B)+p[j+1]*Math.cos(B)])],
 altosSolidos:[2.16],dibujar:enfrente
}]
