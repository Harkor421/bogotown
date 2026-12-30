// Frente de la calle 99 #49D-46. La foto de Financar corta el inmueble
// de la derecha. La huella abarca también la proyección de la placa 36.
// Véase norte/villaArcos99.md.
const {atan2,sin,cos,PI}=Math
const X=-3430.6,Z=-1087.4,A=-2.074,C=cos(A),S=sin(A)
const punto=(u,v)=>[X+C*u+S*v,Z-S*u+C*v]
const cal=0xefece2,estuco=0xf8f6ef,arena=0xd2b896,ocre=0xbc9f7d,
 piedra=0xbaa78f,teja=0x716760,terracota=0xa16149,barro=0xb67457,
 sombra=0x292c2e,negro=0x252629,vidrio=0x4c5255,crema=0xe8dfca,
 salmon=0xc88668,hierro=0x454748,metal=0x888881
const fuente='https://images.ciencuadras.com/eyJidWNrZXQiOiJjaWVuY3VhZHJhcy1wcm9kLWltYWdlcy1jYyIsImtleSI6ImlubXVlYmxlcy9pbWFnZXMvMzE5MjYyNy9fX18xNzMzOTMzNzcyMjNfcGxhbmEuanBlZyIsImVkaXRzIjp7InJlc2l6ZSI6eyJ3aWR0aCI6NDAwLCJoZWlnaHQiOjIwMCwiZml0IjoiY292ZXIifX19'

function dibujar(d){
 d.orientar(X,Z,A)
 const b=(x,y,z,w,h,l,t)=>d.caja(x,y,z,w,h,l,0,t)
 const tubo=(x,y,z,u,v,r,g,t=negro)=>d.viga(x,y,z,u,v,r,g,t)
 const ventana=(x,y,z,w,h)=>{
  b(x,y,z,w+.17,h+.143,.168,cal)
  b(x,y,z+.112,w,h,.124,vidrio)
  b(x,y,z+.192,.06,h,.075,negro)
  if(d.detalle)d.verja(x,y,z+.224,w,h,.049,0,negro)
 }
 // El entrante a la izquierda se conserva desde el vértice de la calle.
 b(-9.826,2.132,-2.312,1.907,6.79,13.62,crema)
 b(-1.622,2.131,-.067,14.448,6.825,17.912,cal)
 b(8.165,2.127,-.063,5.116,6.799,17.921,salmon)
 b(.016,5.594,-2.284,21.659,.221,13.724,piedra)
 b(.956,5.579,6.796,19.68,.224,4.78,metal)
 d.tejado(.956,5.64,-.06,20.118,.6,18.786,teja,true)
 // Dos huecos redondeados con rejería sobre un zócalo continuo.
 b(-1.694,4.422,8.959,14.191,2.069,.116,arena)
 b(-1.81,2.49,9.27,14.534,.334,1.108,estuco)
 b(-3.814,3.003,9.286,4.385,.154,.787,estuco)
 b(-7.644,3.682,9.061,2.351,2.066,.229,estuco)
 b(-6.084,3.393,9.055,.807,1.459,.218,estuco)
 b(-.758,3.099,9.055,1.452,.882,.227,estuco)
 const arcos=[-4.889,-2.581]
 if(d.detalle){
  const tonos=[0xc9ab84,0xdac19a,0xead7b0,0xbda17e,0xe0c69f,0xc8b095]
  for(let i=0;i<11;i++)for(let j=0;j<21;j++){
   const x=-6.976+j*.383+(i%2)*.191,y=3.51+.181*i
   if(i<7&&x< -6.275||arcos.some(u=>Math.abs(x-u)<1.164&&y<5.156))continue
   b(x,y,9.036,.368,.167,.068+.021*((i+j)%3),tonos[(i*17+j*13+i*j)%tonos.length])
  }
 }
 for(const x of arcos){
  b(x,3.94,9.122,1.88,1.727,.093,sombra)
  d.dintel(x,4.68,9.258,1.953,1.158,.235,0,arena)
  b(x,3.843,9.204,1.696,1.442,.089,vidrio)
  b(x,3.132,9.402,1.934,.104,.282,estuco)
  for(const s of [-1,1])b(x+s*.924,3.65,9.254,.081,1.108,.156,negro)
  b(x,4.104,9.29,1.871,.074,.12,negro)
  b(x,3.663,9.298,.061,1.073,.102,negro)
  if(d.detalle){
   for(let i=0;i<18;i++){
    const a=PI*i/18,r=a+PI/18
    tubo(x+.92*cos(a),4.101+.858*sin(a),9.408,x+.92*cos(r),4.101+.858*sin(r),9.408,.043)
   }
   for(let j=-5;j<=5;j++){
    const u=j*.151,t=4.088+.843*Math.sqrt(1-(u/.92)**2)
    b(x+u,(3.155+t)/2,9.374,.028,t-3.155,.044,negro)
   }
  }
 }
 b(-3.734,3.543,9.338,.218,.747,.263,cal)
 // El balcón redondeado se distingue entre las palmas a la derecha.
 ventana(1.453,3.986,9.047,2.02,1.671)
 ventana(3.771,3.914,9.05,1.588,2.199)
 b(3.54,2.513,9.661,3.981,.272,1.269,cal)
 for(let j=0;j<8;j++){
  const a=(j-3.5)*.224
  const x=3.536+2.371*sin(a),z=8.167+2.368*cos(a)
  d.caja(x,2.652,z,.575,.176,.366,a,estuco)
  d.caja(x,3.456,z,.584,.096,.082,a,negro)
  b(x,3.054,z,.037,.793,.055,negro)
 }
 // Fascia de piezas angostas y alero que recorre la fachada.
 b(.948,5.477,9.294,20.014,.373,.718,teja)
 b(.949,5.307,9.678,20.022,.075,.072,piedra)
 if(d.detalle)for(let j=0;j<117;j++)
  b(-8.887+.17*j,5.502,9.68,.104,.274,.066,j%4===0?0x9a8b78:0x837364)
 // Garaje hundido y puerta sombreada a su derecha.
 b(-6.004,.661,8.991,4.918,2.625,.165,negro)
 d.dintel(-6.004,2.046,9.286,5.157,.641,.928,0,cal)
 b(-2.241,.728,9.014,1.926,2.69,.219,sombra)
 b(-2.241,.704,9.154,1.426,2.559,.129,0x393431)
 ventana(-.179,1.053,9.03,1.15,1.762)
 ventana(2.48,.886,9.02,2.934,1.927)
 for(const x of [-8.559,-3.451,-1.141,.925,4.566]){
  b(x,.828,9.425,.353,3.011,.469,cal)
  b(x,-.304,9.424,.511,1.199,.519,piedra)
  b(x,.346,9.435,.569,.134,.582,crema)
  b(x,2.163,9.445,.51,.181,.566,estuco)
 }
 if(d.detalle){
  for(let i=0;i<29;i++)b(-8.333+i*.166,.607,9.104,.029,2.461,.056,hierro)
  b(-1.743,.806,9.264,.048,.74,.081,metal)
 }
 for(let j=0;j<4;j++)b(-2.216,-.551-.127*j,9.809+.325*j,1.998,.514,.339,estuco)
 // Franja lateral de ladrillo y acceso del extremo. El deslinde no se conoce.
 b(6.217,2.168,8.984,1.219,6.314,.172,salmon)
 ventana(8.585,3.881,9.02,2.354,1.638)
 b(8.656,.621,9.015,3.591,2.619,.23,0x6b5c52)
 b(8.529,2.234,9.342,4.513,.218,.936,cal)
 d.adoquin(-6.014,11.438,4.949,4.568,terracota)
 d.adoquin(7.311,11.432,6.631,4.68,barro)
 d.adoquin(-2.151,12.472,2.202,2.835,cal)
 // Las hojas del garaje y del portillo se muestran cerradas. Se conserva
 // el paso por el extremo derecho del predio, después del zócalo.
 for(const [x,w] of [[-9.446,1.685],[-6.024,5.039],[-2.28,2.188],[1.284,4.799]]){
  const y=-1.04+.013*(x+4)
  b(x,y+1.039,13.01,w,.066,.076,negro)
  b(x,y+1.908,13.01,w,.074,.071,negro)
  b(x,y+.143,13.01,w,.081,.102,negro)
  if(d.detalle)for(let j=0;j<Math.ceil(w/.151);j++)
   b(x-w*.5+(j+.5)*w/Math.ceil(w/.151),y+1.071,13.014,.03,1.941,.04,negro)
 }
 for(const x of [-10.271,-8.567,-3.465,-1.168,3.69])b(x,-.092,13.016,.097,2.233,.11,negro)
 b(1.233,-.796,13.029,4.741,.579,.314,cal)
 b(1.25,-.464,13.046,4.805,.114,.354,estuco)
 // Jardinera, tendido y poste junto al acceso, sin rótulo legible.
 for(const [u,v,h] of [[-10.536,11.221,8.03],[-.26,12.06,7.047],[.741,11.876,7.79],[2.177,12.033,7.205],[3.184,12.219,4.36]]){
  d.orientar(...punto(u,v),A)
  d.arbol(0,0,h,'palma')
 }
 d.orientar(X,Z,A)
 b(1.531,3.476,13.392,.19,9.221,.191,metal)
 if(d.detalle){
  b(1.521,7.457,13.366,.651,.147,.372,hierro)
  for(const [i,h] of [6.793,7.215,7.791].entries()){
   tubo(-11.186,h+.197,13.382,-5,h-.117,13.382,.016+.004*i)
   tubo(-5,h-.117,13.382,1.53,h,13.382,.016+.004*i)
   tubo(1.53,h,13.382,7.58,h-.16,13.382,.016+.004*i)
   tubo(7.58,h-.16,13.382,12.673,h-.084,13.382,.016+.004*i)
  }
 }
 d.orientar()
}

const [x,z]=punto(-3.637,22.937),[u,v]=punto(-2.371,9.143)
const [i,j]=punto(-1.61,27.16),[m,n]=punto(-1.61,9.02)
const cerco=(a,b,z,r)=>[...punto(a,z-r),...punto(b,z-r),...punto(b,z+r),...punto(a,z+r)]
export const villaArcos99=[{
 id:'villa-99-arcos-piedra',n:'Casa de los arcos de piedra',dir:'Calle 99 #49D-46 · Villa Santos',
 x,z,a:atan2(u-x,z-v),elevacion:-.158,radio:121,alturaJuego:6.24,pisosJuego:2,
 edificio:{x:X,z:Z,h:6.24,ancho:21.6,encuadre:.54,nombre:'Arcos de piedra de la 99'},
 fuente,ocultar:[[X,Z]],dibujar,
 perspectivas:[{vista:'arcos',nombre:'Arcos y garaje de la calle 99',origen:[i,j],ojo:[i,1.62,j],
  rumbo:atan2(m-i,j-n),inclinacion:-.217,campo:31.2,encuadre:.548}],
 solidos:[cerco(-10.312,3.753,13.012,.071),cerco(1.411,1.651,13.391,.117)],
 alto:8.09,altosSolidos:[1.153,8.09],
 alcance:'Frente de dos pisos por anuncio de Financar. La misma planta alcanza la placa 36. Límite del ala derecha y fondo estimados.'
}]
