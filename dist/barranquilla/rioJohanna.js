// Colegio Sister Johanna, antes Fundemabu. La foto permite reconstruir
// el acceso elevado, la reja y el aviso. La implantación del patio y
// los demás alzados son aproximados. Ver norte/rioJohanna.md.
const X=-1187.1,Z=-1274.4,A=-2.303,P=12.837
const {PI,sin,cos,atan2}=Math
const punto=(u,v)=>[X+u*cos(A)+v*sin(A),Z-u*sin(A)+v*cos(A)]
const cal=0xf0eee3,marfil=0xe5e2d7,bloque=0xdbd9cc,hierro=0x272527,
 piedra=0xc1b49d,tierra=0x624732,piso=0x9c543b,hoja=0x325d31,
 ocre=0xc26b3d,tinta=0x202e69,perfil=0x466559

// Los dos paneles verticales y la pintura del patio comparten un
// lienzo. Se dibujan aquí sin incorporar píxeles de las referencias.
function senal(g){
 const azul='#232e72',cielo='#218edd'
 g.fillStyle=azul
 g.fillRect(0,0,448,556)
 g.fillStyle='#f4f3e8'
 g.beginPath();g.ellipse(224,273,208,261,-.076,0,PI*2);g.fill()
 g.lineWidth=8;g.strokeStyle=azul
 g.beginPath();g.arc(221,121,96,0,PI*2);g.stroke()
 // Medallón de las dos figuras.
 g.fillStyle=azul
 g.beginPath()
 g.moveTo(141,167);g.bezierCurveTo(106,87,181,27,236,100)
 g.lineTo(226,107);g.quadraticCurveTo(219,134,183,133)
 g.quadraticCurveTo(206,153,230,130)
 g.bezierCurveTo(226,158,200,148,215,216)
 g.quadraticCurveTo(170,213,141,167);g.fill()
 g.fillStyle=cielo
 g.beginPath();g.arc(262,140,23,0,PI*2);g.fill()
 g.beginPath();g.moveTo(250,157);g.lineTo(231,150);g.lineTo(245,174)
 g.lineTo(239,214);g.quadraticCurveTo(269,210,287,188)
 g.lineTo(275,158);g.fill()
 g.textAlign='center';g.textBaseline='middle'
 for(const [t,y,n,c] of [['C O L E G I O',255,32,cielo],['SISTER',307,57,azul],
  ['JOHANNA',368,57,azul],['Antes  Fundemabu',461,23,azul]]){
  g.fillStyle=c;g.font='bold '+n+'px Arial,sans-serif';g.fillText(t,223,y,353)
 }
 // Pequeño aviso azul de la jamba derecha.
 g.fillStyle='#158ed3';g.fillRect(468,0,252,168)
 g.fillStyle='#ffcc2b';g.beginPath();g.arc(512,49,25,0,PI*2);g.fill()
 g.fillStyle='#f5eee1';g.fillRect(555,38,126,10);g.fillRect(551,106,117,9)
 g.fillStyle='#ffca16';g.fillRect(648,66,34,31)
}
function jardinPintado(g){
 // Composición propia con flores y colores de la jornada Rotary Pinta.
 g.save();g.translate(0,576)
 g.fillStyle='#32b7d8';g.fillRect(0,0,1024,448)
 g.strokeStyle='#3d284a';g.lineWidth=4
 for(let i=0;i<12;i++){
  const x=21+86*i,y=172+126*cos(2.266*i)
  g.fillStyle=i%2?'#328645':'#a7c841'
  g.beginPath();g.moveTo(x,472)
  g.bezierCurveTo(x-49,415,x-74,y+55,x,y)
  g.quadraticCurveTo(x+74,y+134,x,472);g.fill();g.stroke()
  g.fillStyle=['#f4cf1d','#9d68cf','#f26929','#e54033'][i%4]
  for(let j=0;j<5;j++){
   const t=j*PI*.4+i
   g.beginPath();g.ellipse(x+48*cos(t),y+48*sin(t),55,27,t,0,PI*2);g.fill();g.stroke()
  }
  g.fillStyle='#ffac27';g.beginPath();g.arc(x,y,21,0,PI*2);g.fill();g.stroke()
 }
 g.fillStyle='#4641396b'
 for(let i=0;i<12;i++){
  g.fillRect(0,i*41,1024,1.8)
  for(let x=(i%2)*41;x<1024;x+=82)g.fillRect(x,i*41,1.6,41)
 }
 g.restore()
}
function paneles(T){
 const lienzo=document.createElement('canvas')
 lienzo.width=lienzo.height=1024
 const g=lienzo.getContext('2d')
 senal(g);jardinPintado(g)
 const map=new T.CanvasTexture(lienzo)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const pos=[],uv=[],idx=[]
 function panel(x,y,z,w,h,u,v,m,n,r=0){
  const a=pos.length/3
  for(const [s,t] of [[0,0],[1,0],[1,1],[0,1]]){
   const dx=w*(s-.5)
   pos.push(x+cos(r)*dx,y+h*(t-.5),z-sin(r)*dx)
   uv.push((u+2+s*(m-4))/1024,1-(v+2+(1-t)*(n-4))/1024)
  }
  idx.push(a,a+1,a+2,a,a+2,a+3)
 }
 panel(P+2.986,2.383,15.827,1.395,1.748,0,0,448,556)
 panel(P+1.679,2.742,15.912,.313,.206,468,0,252,168)
 panel(-8.543,1.284,6.268,5.973,2.612,0,576,1024,448,-PI/2)
 const geometria=new T.BufferGeometry()
 geometria.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geometria.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geometria.setIndex(idx);geometria.computeVertexNormals()
 return {geometria,map}
}
function placa(g){
 g.fillStyle='#413a34';g.fillRect(0,0,1024,128)
 g.strokeStyle='#ebede2';g.lineWidth=6;g.strokeRect(9,7,1006,114)
 g.fillStyle='#edeae0';g.textAlign='center';g.textBaseline='middle'
 g.save();g.translate(512,64);g.scale(2.221,1)
 g.font='bold 101px Georgia,serif';g.fillText('59B - 48',0,2,403)
 g.restore()
}

function escalinata(d,c){
 const y=1.018
 // Huella cerámica rojiza de borde estriado y juntas claras.
 for(let i=0;i<5;i++){
  const h=y-i*.157,z=15.818+i*.376
  c(P,h-.589,z,3.391,1.178,.384,piso)
  if(!d.detalle)continue
  c(P,h-.007,z+.172,3.395,.028,.031,0xc58c70)
  for(let j=1;j<10;j++)c(P+(j-5)*.338,h+.002,z,.009,.009,.364,0xd7ae92)
  for(let j=0;j<3;j++)c(P,h+.002,z+.072+j*.032,3.384,.006,.009,0x804935)
 }
 for(const s of [-1,1]){
  const x=P+s*1.654
  d.viga(x,1.934,15.796,x,1.268,17.56,.041,cal)
  for(let j=0;j<12;j++){
   const h=1.934-j*.06
   c(x,h-.487,15.802+j*.159,.039,.976,.044,cal)
  }
  c(x,1.20,15.77,.104,1.487,.109,cal)
 }
 d.adoquin(P,19.226,3.464,3.359,0xb9a997,.396)
}
function portal(d,c){
 // Puerta de tablones altos, fondo en sombra y un tramo abierto.
 c(P,2.476,14.873,3.394,3.127,.338,0x292326)
 c(P-.273,2.166,15.109,1.354,2.274,.283,0x12161b)
 for(const [x,w] of [[-1.211,.638],[.965,1.116],[0,3.055]]){
  const y=x?2.145:3.667,h=x?2.267:.773
  c(P+x,y,15.559,w,h,.146,0x7c3d27)
  if(d.detalle){
   const n=Math.round(w/.263)
   for(let j=0;j<n;j++)c(P+x+w*((j+.5)/n-.5),y,15.649,w/n-.018,h-.019,.042,
    [0xaa5130,0xbc5930,0xad4e2e,0x9e4526][j%4])
  }
 }
 for(const s of [-1,1]){
  c(P+s*1.669,2.355,15.621,.288,3.983,.494,cal)
  c(P+s*1.498,2.536,15.735,.082,3.122,.083,hierro)
 }
 c(P,4.25,15.472,3.623,.389,.699,cal)
 c(P,3.279,15.734,3.045,.073,.094,hierro)
 // La retícula está por delante de la puerta. El vano de la izquierda
 // y su hoja entreabierta dejan ver el vestíbulo oscuro.
 c(P+.413,2.15,15.742,.056,2.32,.077,hierro)
 c(P-.908,2.15,15.75,.054,2.32,.077,hierro)
 if(d.detalle){
  for(let j=-7;j<=7;j++){
   const x=j*.189,abierto=x>-.89&&x<-.257
   c(P+x,abierto?3.654:2.532,15.734,.021,abierto?.746:3.009,.026,hierro)
  }
  for(let j=0;j<=15;j++){
   const y=1.017+j*.197
   if(j>=12)c(P,y,15.737,2.994,.022,.025,hierro)
   else for(const [x,w] of [[-1.20,.57],[.605,1.757]])c(P+x,y,15.737,w,.022,.025,hierro)
  }
  for(const x of [-.166,.572])c(P+x,2.823,15.758,.248,.258,.043,hierro)
  c(P-.96,2.13,15.873,.423,2.224,.047,0x363238,1.195)
 }
 c(P,3.826,15.797,.394,.112,.028,hierro)
 d.panel(P,3.826,15.818,0,.392,.109,'sister-johanna-placa',placa)
 c(P+2.986,2.383,15.776,1.403,1.759,.078,tinta)
 c(P+1.679,2.742,15.885,.322,.216,.032,0x208dbd)
 if(d.detalle)d.superficie(0,0,0,'Señales y jardín pintado de Sister Johanna',paneles)
 escalinata(d,c)
}

function alas(d,c){
 // Una planta. La losa del portal sube cuatro peldaños respecto a la
 // acera. Los pabellones bajos siguen el desnivel hacia la carrera 64.
 function cuerpo(a,b,i,j,h,t){
  const x=(a+b)*.5,z=(i+j)*.5,w=b-a,l=j-i
  c(x,h*.5-1,z,w,h+2,l,t)
  c(x,h+.098,z,w+.216,.196,l+.196,cal)
  c(x,h+.211,z,w-.186,.037,l-.178,0x9d9d98)
  for(const s of [-1,1])c(x,h+.239,z+s*(l-.076)*.5,w+.125,.128,.104,marfil)
 }
 cuerpo(-42.249,-16.108,-13.311,-3.981,2.454,bloque)
 cuerpo(-16.174,-8.361,-13.306,.677,2.861,marfil)
 cuerpo(-8.363,28.223,-13.308,14.782,4.106,marfil)
 cuerpo(28.179,38.387,-13.298,.736,4.042,bloque)
 for(const [x1,x2] of [[-8.334,P-1.659],[P+1.659,28.207]]){
  const x=(x1+x2)*.5,w=x2-x1
  c(x,1.633,15.166,w,4.924,1.106,cal)
  if(!d.detalle)continue
  d.planta('sister-johanna-juntas-'+x1,0,0,0,0,1,b=>{
   for(let j=0;j<19;j++){
    const y=.588+j*.184
    b(x,y,15.726,w,.005,.012,0xcfcfc3)
    for(let u=x1+.195*(j%2+1);u<x2;u+=.388){
     if(u>P-5.569&&u<P+5.969)b(u,y+.09,15.726,.005,.177,.011,0xd4d2c4)
    }
   }
  })
 }
 c(9.936,4.157,15.354,36.672,.206,1.302,cal)
 function ventanal(x,y,z,w,r=0){
  d.planta('rio-johanna-ventanal',x,y,z,r,w,b=>{
   b(0,0,0,1,1.41,.102,0x384446)
   b(0,0,.076,.962,1.312,.072,0x607576)
   b(0,-.735,.087,1.067,.106,.247,cal)
   b(0,.761,.203,1.103,.113,.467,cal)
   if(!d.detalle)return
   for(let i=0;i<4;i++)b((i-1.5)*.243,0,.127,.219,1.273,.039,i%2?0x495f64:0x617578)
   for(let i=0;i<=4;i++)b((i-2)*.243,0,.158,.017,1.343,.047,marfil)
   b(0,.316,.155,.989,.041,.041,marfil)
  })
 }
 for(const x of [-6.207,-2.717,.702,4.149,7.562,20.316,23.511,26.388])ventanal(x,2.531,15.781,2.364)
 for(let j=0;j<20;j++){
  const x=-40.186+j*4.031
  ventanal(x,x< -16?.646:x< -9?1.051:2.528,-13.378,2.943,PI)
 }
 for(let i=0;i<6;i++)ventanal(-39.839+4.206*i,.732,-3.919,3.063)
 for(const z of [-10.417,-6.578,-2.744])ventanal(38.427,2.561,z,2.426,PI/2)
 for(const z of [3.676,7.459,11.782])ventanal(28.251,2.599,z,2.914,PI/2)
 c(-8.452,1.275,6.265,.146,2.671,6.017,0x4babb6)
}
function jardinera(d,c,x,y,z,w){
 c(x,y-.422,z,w,.857,1.062,0xa34f3a)
 c(x,y+.014,z,w+.033,.067,1.109,0xac624c)
 c(x,y+.052,z,w-.142,.038,.935,tierra)
 const n=Math.ceil(w/.32)
 for(let i=0;i<n;i++){
  const u=x+w*((i+.5)/n-.5),a=i*1.677,v=z+.23*sin(a),h=.46+.182*cos(a)
  d.esfera(u,y+.228,v,.257,.24,.272,i%2?hoja:0x60743b)
  if(!d.detalle)continue
  d.viga(u,y+.108,v,u+.076,h+y,v,.009,hoja)
  for(let j=0;j<4;j++)d.mata(u,y+.074,v,h-.041,j*2.475+a,j%2?0x497032:hoja)
  if(i%3===1)for(let j=0;j<6;j++)
   d.esfera(u+.078+.047*cos(j),y+h+.031*sin(j),v+.043*sin(j),.043,.046,.04,j%2?0xe05850:0xc72f35)
 }
}
function patio(d,c){
 // El terreno sube hacia la 59B. La franja abierta junto al pabellón
 // occidental deja sitio al patio claro, la piedra y el enmallado.
 c(-22.984,-1.157,7.088,27.674,.898,21.098,0xab9679)
 c(-22.984,-.666,7.087,27.581,.091,21.069,0xcab693)
 c(-9.606,-.631,6.238,2.43,1.117,6.566,0xc3b19a)
 c(-9.634,-.037,6.244,2.461,.086,6.589,verdeCesped)
 for(let i=0;i<9;i++){
  const x=-35.201+i*3.038
  d.planta('rio-johanna-zocalo',x,-.699,17.527,0,.9391,b=>{
   b(0,-.196,0,3.242,1.584,.256,0x776e60)
   b(0,.626,0,3.254,.108,.312,piedra)
   b(-1.595,1.87,0,.063,2.477,.062,perfil)
   b(0,3.082,0,3.236,.059,.062,perfil)
   if(!d.detalle)return
   for(let j=0;j<4;j++)for(let k=0;k<11;k++){
    const u=(k-5)*.289
    b(u,.097+j*.136,-.139,.246+.036*sin(j*3+k),.107+.016*cos(j+k),.059,
     [0xae9e8c,0xc7b99e,0x8e8477,0xa99d8b][(j*2+k)%4])
   }
   for(let j=0;j<=25;j++)b((j-12.5)*.126,1.852,0,.011,2.4,.013,perfil)
   for(let j=0;j<=19;j++)b(0,.704+j*.122,0,3.232,.013,.012,perfil)
  })
 }
 c(-9.388,1.153,17.527,.073,2.478,.067,perfil)
 c(-36.731,-.678,7.006,.236,1.529,21.17,piedra)
 c(-10.863,-.396,6.251,.185,.498,6.724,piedra)
}
const verdeCesped=0x4e6838
function colegio(d){
 d.orientar(X,Z,A)
 const c=(x,y,z,w,h,l,t)=>d.caja(x,y,z,w,h,l,0,t)
 alas(d,c);patio(d,c);portal(d,c)
 jardinera(d,c,P+3.876,.816,16.392,4.291)
 jardinera(d,c,P-3.739,.752,16.453,3.942)
 d.orientar()
 for(const [x,z,h] of [[-33.714,14.927,6.871],[-16.471,14.967,6.736],
  [-4.191,18.535,6.837],[4.594,18.792,6.998],[24.497,18.913,7.654],
  [34.727,7.438,8.626],[22.116,-18.025,6.933],[-24.93,-18.148,6.798]])
  d.arbol(...punto(x,z),h,'copa')
}
function camara(vista,nombre,u,v,h,s,t,inclinacion,campo){
 const [x,z]=punto(u,v),[a,b]=punto(s,t)
 return {vista,nombre,origen:[X,Z],ojo:[x,h,z],rumbo:atan2(a-x,z-b),inclinacion,campo}
}
const [x,z]=punto(12.688,21.371),[u,v]=punto(14.134,15.769)
export const rioJohanna=[{
 id:'riomar-sister-johanna',n:'Colegio Sister Johanna',dir:'Calle 84 #59B-48 · Riomar',
 x,z,a:atan2(u-x,z-v),radio:152,elevacion:-.126,
 pisosJuego:1,alturaJuego:4.45,ocultar:[[X,Z]],dibujar:colegio,
 edificio:{x:X,z:Z,h:4.45,ancho:80.84,encuadre:.602,nombre:'Colegio Sister Johanna'},
 perspectivas:[
  camara('portal','Placa y reja',12.869,19.313,1.433,14.213,15.808,-.245,51),
  camara('patio','Patio y jardín pintado',-17.113,8.616,1.077,-8.531,6.367,.018,46),
  camara('fachada','Frente de la calle 84',3.147,38.635,5.621,9.792,15.775,.128,44)
 ],
 alcance:'Portón, placa, escalinata y jardinera en foto de la sede. Mural reinterpretado. Patio, extremos, cubierta y vanos laterales estimados.',
 fuente:'https://www.marymountbq.edu.co/site/fundacion-ewo/'
}]
