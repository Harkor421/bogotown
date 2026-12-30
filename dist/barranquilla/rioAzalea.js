// Azalea · referencia de PROYECTO. Las dos vistas del arquitecto son
// renders. Falta cotejar el edificio construido. Véase norte/rioAzalea.md.
const X=-2256.2,Z=-1937.3,A=-.443,base=4.927,paso=2.929,H=base+9*paso+.247
const {sin,cos,atan2}=Math
const punto=(x,z)=>[X+x*cos(A)+z*sin(A),Z-x*sin(A)+z*cos(A)]
const teja=0xb17050,barro=0xa86346,ocre=0xbf8159,sombra=0x884b38
const cal=0xf2f1e9,aluminio=0xe1e4dc,vidrio=0x295956,agua=0x43877d
const humo=0x274c48,gris=0xaaa49a,arena=0xc3b293,madera=0x86553a

// Los ocho paños centrales llevan una división horizontal. Los laterales
// son puertas retiradas, detrás de los antepechos de vidrio.
function ventanal(c,x,y,z,w,h,n,fondo,palillo,cerca){
 c(x,y,z,w,h,.077,fondo)
 for(const s of [-1,1]){
  c(x,y+s*(h-.031)*.5,z+.055,w,.039,.04,aluminio)
  c(x+s*(w-.031)*.5,y,z+.054,.038,h,.042,aluminio)
 }
 for(let k=1;k<n;k++)c(x+(k/n-.5)*w,y,z+.063,.032,h,.038,aluminio)
 if(palillo)c(x,y,z+.078,w,.038,.034,aluminio)
 if(cerca){
  c(x,y-h*.5,z+.025,w+.032,.057,.161,cal)
  c(x+w*.319,y,z+.049,.011,h-.059,.009,0x7a968b)
 }
}
function baranda(c,x,y,z,w,f,cerca){
 c(x,y,z,w,.912,.059,agua)
 c(x,y+.458,z,w,.034,.061,0xb2cbbe)
 for(const s of [-1,1]){
  c(x+s*(w-.043)*.5,y,z-f*.5,.052,.911,f,agua)
  c(x+s*(w-.043)*.5,y+.459,z-f*.5,.048,.036,f,aluminio)
 }
 if(cerca){
  const n=Math.ceil(w/1.122)
  for(let i=1;i<n;i++)c(x+(i/n-.5)*w,y,z+.037,.022,.911,.022,0x4c7165)
 }
}
function vanoCostado(c,s,y,z,w,h,n,cerca){
 c(s*5.481,y,z,.07,h+.091,w+.091,sombra)
 c(s*5.524,y,z,.058,h,w,vidrio)
 for(const u of [-1,1])c(s*5.577,y+u*(h-.011)*.5,z,.054,.042,w+.054,aluminio)
 if(cerca){
  for(let i=0;i<=n;i++)c(s*5.576,y,z+(i/n-.5)*w,.043,h,.037,aluminio)
  c(s*5.587,y+.168,z,.052,.044,w,aluminio)
 }
}
function laterales(c,cerca,alto=false){
 for(const s of [-1,1]){
  c(s*5.419,.168,-.703,.112,.332,28.956,barro)
  if(alto){
   vanoCostado(c,s,1.539,9.813,4.17,1.863,4,cerca)
   vanoCostado(c,s,1.539,3.718,5.443,1.863,6,cerca)
  }else{
   for(const z of [6.914,8.261,9.608])vanoCostado(c,s,1.622,z,.899,1.671,2,cerca)
   for(const z of [3.599,-3.024])vanoCostado(c,s,1.618,z,1.46,1.589,2,cerca)
  }
  for(const z of [-8.965,-11.159])vanoCostado(c,s,1.676,z,1.536,1.351,2,cerca)
  if(cerca)for(const x of [1.473,3.867]){
   c(s*x,1.624,-15.401,1.367,1.532,.078,vidrio)
   c(s*x,1.627,-15.447,.041,1.532,.035,aluminio)
   c(s*x,.857,-15.462,1.452,.062,.177,arena)
  }
 }
}
function comun(c,cerca){
 laterales(c,cerca)
 for(const s of [-1,1]){
  // La cristalera es saliente y las esquinas de los balcones
  // retroceden hasta el ladrillo del costado.
  const x=s*3.449
  c(x,1.462,14.538,.071,2.383,1.517,vidrio)
  c(x,1.478,14.545,.106,.046,1.512,cal)
  c(x,1.482,14.173,.113,2.374,.046,aluminio)
  c(s*1.749,.152,14.494,3.446,.298,1.756,barro)
  c(s*1.749,2.803,14.502,3.446,.245,1.744,teja)
  ventanal(c,s*1.779,1.489,15.317,3.337,2.387,4,vidrio,true,cerca)
  c(s*4.506,.077,14.531,2.086,.152,1.725,cal)
  ventanal(c,s*4.409,1.254,13.774,1.738,2.224,2,humo,false,cerca)
  baranda(c,s*4.505,.615,15.353,2.073,1.469,cerca)
  if(cerca){
   c(s*1.756,.317,15.392,3.456,.026,.041,ocre)
   c(s*1.756,2.684,15.385,3.45,.032,.036,sombra)
  }
 }
}
function remate(d,c){
 // Último par de niveles. El primero tiene balcón continuo, el
 // segundo dos voladizos independientes bajo la visera superior.
 for(let j=0;j<2;j++){
  const y=base+(7+j)*paso
  const b=(x,h,z,w,a,f,t)=>c(x,y+h,z,w,a,f,t)
  laterales(b,d.detalle,j===0)
  for(const s of [-1,1]){
   ventanal(b,s*2.623,1.471,13.784,5.086,2.507,6,vidrio,true,d.detalle)
   const x=j?s*3.793:s*2.808,w=j?3.349:5.364
   b(x,.083,14.561,w,.16,1.775,j?ocre:teja)
   baranda(b,x,.619,15.404,w-.039,1.628,d.detalle)
  }
 }
 c(0,H-.122,5.81,11.238,.243,19.718,cal)
 c(0,H-.167,-9.644,10.903,.331,11.461,barro)
 c(0,(base+H)*.5,14.598,.209,H-base,2.091,cal)
}
function torre(d,c){
 c(0,(base+H-.241)*.5,-.783,10.912,H-base-.241,29.146,teja)
 for(let j=0;j<7;j++)d.planta('riomar-azalea',0,base+j*paso,0,0,1,
  emitir=>comun(emitir,d.detalle))
 remate(d,c)
 // Macetas que se distinguen en los balcones del primero, cuarto y sexto.
 for(const [s,i] of [[1,0],[-1,3],[1,5]]){
  const x=s*4.751,y=base+i*paso+.172
  c(x,y+.149,14.122,.509,.307,.422,arena)
  d.esfera(x,y+.677,14.122,.314,.437,.302,0x385c2a)
  if(d.detalle)for(let k=0;k<8;k++)d.mata(x,y+.334,14.146,.815,k*2.4,0x57833f)
 }
}

function placa(g){
 g.textAlign='center'
 g.textBaseline='middle'
 g.save()
 g.translate(512,0)
 g.scale(2.389,1)
 g.font='bold 94px Arial,sans-serif'
 g.fillStyle='#624737'
 g.fillText('AZALEA',6,72)
 g.fillStyle='#bfc0b5'
 g.fillText('AZALEA',0,64)
 g.restore()
}
// Escalera central, terraza de juego detrás del vidrio y rampa de
// garaje a la izquierda. Las cotas se adaptan a la calle del juego.
function entrada(d,c){
 c(0,1.809,-1.703,8.623,6.211,28.652,barro)
 c(-4.934,1.138,-5.967,1.052,4.444,18.813,teja)
 c(0,4.723,4.533,10.933,.402,18.611,barro)
 d.cieloRaso(0,4.523,13.789,10.942,.072,2.948,cal)
 for(const [x,w] of [[-5.048,.751],[.014,.39],[4.763,1.136]]){
  c(x,1.74,12.788,w,5.645,.741,teja)
 }
 for(const s of [-1,1]){
  ventanal(c,s*2.255,3.27,12.848,3.973,2.401,4,humo,false,d.detalle)
  if(d.detalle)c(-2.225+s*.078,3.129,12.986,.039,.709,.044,aluminio)
 }
 c(6.864,1.51,12.277,3.062,5.618,1.763,barro)
 d.panel(6.378,3.761,13.191,0,2.783,.488,'riomar-azalea',placa)
 c(-2.122,.794,13.776,4.284,2.524,2.025,piedra)
 for(let i=0;i<8;i++){
  const y=1.876-i*.169,z=15.028+i*.395
  c(-2.104,(y-.496)*.5,z,3.902,y+.496,.397,arena)
  c(-2.104,y+.009,z+.017,3.937,.036,.422,piedra)
  if(d.detalle)for(let j=1;j<=4;j++)c(-4.066+j*.781,y+.032,z,.013,.011,.384,gris)
 }
 // Rampa clara y portón de hojas con lamas blancas.
 c(-7.064,.944,13.198,3.843,4.814,.262,teja)
 c(-7.077,1.581,13.359,3.476,2.434,.096,0x50382e)
 for(let i=0;i<5;i++)c(-8.812+i*.871,1.565,13.466,.055,2.457,.056,aluminio)
 for(let i=0;i<19;i++)c(-7.076,.411+i*.132,13.473,3.514,.041,.062,cal)
 c(-8.928,.418,15.384,.183,1.628,4.294,barro)
 const n=d.detalle?32:10
 for(let i=0;i<n;i++){
  const t=(i+.5)/n,z=13.484+t*5.267,h=.368+.162*t
  c(-7.113,h-.374,z,3.493,.749,5.273/n+.003,0xc3c1b9)
 }
}
const piedra=0xd2c3a6
function jardinera(d,c,x,z,w,f,h){
 c(x,h*.5-.267,z,w,h+.534,f,teja)
 c(x,h-.011,z,w-.146,.055,f-.178,0x4c3e2c)
 c(x,h-.06,z+f*.5,w+.056,.152,.179,ocre)
 const n=Math.max(3,Math.round(w/.387))
 for(let j=0;j<n;j++){
  const u=x+w*((j+.5)/n-.5),v=z+f*.5-.188,a=.167+.051*cos(j*2.39)
  d.esfera(u,h+.152,v,.249,a,.213,j%4?0x5b8326:0x7a9b42)
  if(!d.detalle)continue
  for(let i=0;i<9;i++){
   const t=i*.719
   d.mata(u,h+.019,v,.332+.101*cos(t+j),t,0x739737)
   if(j%3!==1)d.esfera(u+.133*cos(t),h+a+.129+.063*sin(t*4),v+.15*sin(t),.041,.043,.042,
    i%3?0xcf4587:0xeb7a91)
  }
  if(j%3===1)for(let i=0;i<7;i++)d.esfera(u+.037*cos(i*2.193),h+.065-i*.091,v+.339,
   .198-i*.016,.121,.142,0x527d2f)
 }
}
function patio(d,c){
 c(3.283,.746,15.103,6.735,2.701,4.586,barro)
 c(3.296,2.082,14.715,6.603,.132,3.643,arena)
 baranda(c,3.22,2.604,16.619,6.543,3.594,d.detalle)
 // Dos pequeñas plataformas de madera y toboganes frente al vestíbulo.
 for(const [x,y] of [[1.629,3.125],[3.189,2.894]]){
  c(x,y,13.837,.947,.122,.955,madera)
  for(const s of [-1,1])for(const k of [-1,1])
   c(x+s*.409,(y+2.639)*.5,13.831+k*.414,.062,y-1.535,.064,0xa27c55)
  d.tejado(x,y+1.158,13.832,1.219,.303,1.186,0xac7e47)
  for(const s of [-1,1])d.viga(x+s*.237,y+.081,14.282,x+s*.237,2.229,15.789,.046,0xb64b44)
  const n=d.detalle?17:6
  for(let j=0;j<n;j++){
   const t=(j+.5)/n
   c(x,y+(2.158-y)*t,14.283+t*1.499,.417,.124,1.53/n+.006,0xbf344b)
  }
 }
 c(2.437,3.013,13.799,.854,.068,.696,arena)
 c(2.416,3.55,14.149,.974,.046,.063,madera)
 if(d.detalle)for(let k=0;k<6;k++)c(2.097+k*.123,3.28,14.149,.043,.571,.042,madera)
 jardinera(d,c,3.287,17.112,6.736,.948,2.019)
 jardinera(d,c,-4.707,15.373,1.307,2.497,2.071)
 jardinera(d,c,-4.739,17.393,1.295,1.622,1.309)
}
const [x,z]=punto(1.077,31.095),[u,v]=punto(.628,14.983)
export const rioAzalea=[{
 id:'riomar-azalea',n:'Edificio Azalea',dir:'Carrera 59B #94-134 · Altos de Riomar',
 x,z,a:atan2(u-x,z-v),elevacion:-.257,radio:121,
 pisosJuego:10,alturaJuego:H,ocultar:[[X,Z]],
 edificio:{x:X,z:Z,h:H,ancho:11.59,encuadre:.51,nombre:'Edificio Azalea'},
 alcance:'Proyecto del arquitecto con balcones verdes y juegos sobre el acceso. Falta fotografía actual del edificio construido',
 fuente:'https://www.christianheinsf.com/single-post/2013/01/01/edificio-azalea',
 dibujar(d){
  d.orientar(X,Z,A)
  const c=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
  torre(d,c)
  entrada(d,c)
  patio(d,c)
  d.orientar()
 }
}]
