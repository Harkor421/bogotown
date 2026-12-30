// Carrera 56 #94-146 · dos vistas de la escalera y una de la placa.
// El origen del plano es el centro OSM. La puerta queda 5,17 m a su izquierda.
const {atan2,sin,cos,PI}=Math
const X=-2511.6,Z=-1673.2,A=-atan2(10.1,29.5),C=cos(A),S=sin(A),D=-5.174
const punto=(u,v)=>[X+C*(D+u)+S*v,Z-S*(D+u)+C*v]
const marfil=0xeeeae1,cal=0xf1f1e9,gris=0xc9c9c4,crema=0xe4d9c6,bronce=0x483b36,
 hierro=0x392f2c,metal=0x918c82,acero=0xb6bab8,vidrio=0x455054,oscuro=0x2d3234,
 arena=0xb5967d,ocaso=0x74472c,patio=0x999380,verde=0x718250
const H=15.6
function piedra(d,b,u,y,z,w,h){
 b(u,y,z-.047,w,h,.093,arena)
 if(!d.detalle)return
 // Franjas cortas de lajas de varias profundidades, a matajunta.
 // Cuatro módulos reutilizables para evitar una malla por piedra.
 const cols=Math.max(1,Math.round(w/1.106)),filas=Math.max(1,Math.round(h/1.114))
 for(let j=0;j<filas;j++)for(let i=0;i<cols;i++){
  const variante=(j*7+i*5+Math.floor(j*.5))%4
  const clave='grove-laja-'+variante+'-'+h+'-'+filas
  d.planta(clave,D+u-w/2+(i+.5)*w/cols,y-h/2+(j+.5)*h/filas,z,0,w/cols,c=>{
   const tonos=[0xc2a383,0xad8971,0xb69982,0xcdbca6,0xb9a393,0x967b67,0xcda48b]
   const a=h/filas/9
   for(let l=0;l<9;l++){
    const k=l+variante*11
    const t=.25+.22*sin(k*7.38),r=.731+.134*cos(k*19.97)
    let x=0
    for(const fin of [t,r,1]){
     const f=.011+.02*(.5+.5*sin(k*3.31+fin*5))
     c((x+fin-1)/2,a*(l-4),f*.33,fin-x-.004,a-.009,f,tonos[(k+Math.floor(fin*9))%7])
     x=fin
    }
   }
  })
 }
}
function planta(d,b){
 // Dientes de la medianera izquierda y dos retranqueos traseros.
 // Las piezas de cubierta siguen la misma división sin solapamiento.
 for(const [l,r,p,q] of [
  [-9.12,14.308,-9.151,11.565],[-16.801,-9.12,6.984,11.565],
  [-15.429,-9.12,2.553,6.984],[-13.233,-9.12,-2.212,2.553],
  [-11.349,-9.12,-6.972,-2.212],[-9.12,-1.659,-11.493,-9.151],
  [3.253,14.308,-11.493,-9.151],[14.308,15.593,-11.489,2.25],
  [15.593,16.819,-4.173,2.25]]){
  const u=(l+r)*.5-D,v=(p+q)*.5
  b(u,H*.5-.821,v,r-l,H+1.642,q-p,marfil)
  b(u,H+.044,v,r-l,.102,q-p,0xd4d0c4)
 }
 b(4.517,16.373,-3.723,5.647,1.743,4.912,gris)
 b(4.517,17.287,-3.723,5.948,.158,5.174,cal)
 for(let i=0;i<5;i++){
  const y=i*3.12
  // El retorno a la izquierda de la entrada es visible desde la acera.
  for(const x of [-9.221,-4.784]){
   b(x,y+2.192,11.631,3.845,1.525,.155,i===2?0x67615b:vidrio)
   if(d.detalle)d.perfiles(D+x,y+2.193,11.729,3.854,1.551,.05,3,false,bronce)
   b(x,y+1.362,11.687,3.941,.146,.284,cal)
  }
  for(const [u,v] of [[-11.388,9.353],[-10.389,4.728],[-8.171,.093],[-6.29,-4.727]]){
   b(u,y+1.946,v,.482,1.384,2.594,i===3?0x615955:vidrio)
   if(d.detalle)b(u-.25,y+1.946,v,.057,1.391,.063,bronce)
  }
  for(const [u,v] of [[-1.807,-11.526],[6.029,-9.202],[11.297,-11.53],[16.578,-11.53]]){
   b(u,y+1.654,v,2.481,1.348,.101,vidrio)
   if(d.detalle)b(u,y+1.654,v-.071,.057,1.364,.05,bronce)
  }
  b(19.542,y+2.076,6.074,.138,1.683,5.63,vidrio)
  b(22.031,y+2.071,-1.054,.142,1.731,3.598,vidrio)
  if(!i)continue
  // Solo la primera franja sobre el pórtico tiene foto directa.
  const z=12.652
  b(1.788,y+2.336,12.102,7.035,3.113,1.112,cal)
  b(6.563,y+2.336,11.938,2.515,3.114,.782,arena)
  piedra(d,b,6.562,y+2.336,12.399,2.466,3.115)
  for(const x of [5.951,7.118])b(x,y+2.172,12.449,.597,.347,.056,oscuro)
  b(9.533,y+2.337,12.117,3.409,3.112,1.155,cal)
  for(const x of [.253,4.379]){
   b(x,y+2.623,z+.035,.974,1.62,.117,vidrio)
   b(x,y+1.873,z+.072,1.012,.389,.129,bronce)
   if(d.detalle)for(let k=0;k<3;k++)b(x,y+1.729+.144*k,z+.16,1.023,.069,.061,0x6a5749)
  }
  for(const [x,w] of [[13.044,3.714],[17.101,3.954]]){
   b(x,y+2.219,11.643,w,2.382,.18,vidrio)
   b(x,y+1.296,12.133,w+.054,1.046,1.273,cal)
   b(x,y+1.824,12.144,w+.097,.074,1.345,gris)
   if(d.detalle)d.perfiles(D+x,y+2.313,11.767,w,2.385,.057,3,false,bronce)
  }
 }
 b(4.784,16.341,12.053,13.024,.138,1.343,cal)
}
function escalera(d,b){
 const P=13.82
 // Cinco huellas de mármol se abren hacia el andén. El descansillo
 // superior llega a dos peldaños del vestíbulo y su tercera contrahuella.
 for(let i=0;i<5;i++){
  const alto=1.266-i*.169,w=5.083+i*.437,z=P+.181+i*.359
  b(0,(alto+.109)*.5,z,w,alto-.109,.36,crema)
  if(d.detalle){
   b(0,alto+.014,z,w+.047,.035,.374,marfil)
   b(0,alto-.023,z+.189,w+.041,.032,.026,0xbeb3a5)
  }
 }
 b(0,.745,13.006,5.041,1.034,1.642,crema)
 for(let j=0;j<3;j++){
  const y=1.427+j*.164
  b(0,(y+1.212)*.5,13.137-j*.351,4.347,y-1.212,.363,marfil)
 }
 b(0,1.532,11.922,4.421,.444,.664,crema)
 d.viga(D,.457,15.598,D,1.374,15.598,.033,acero)
 d.viga(D,1.199,P,D,2.182,P,.033,acero)
 for(const y of [1.371,1.105,.848])d.viga(D,y,15.609,D,y+.798,P,.026,acero)
 for(const s of [-1,1]){
  b(s*2.566,2.218,P,.239,2.398,.244,cal)
  b(s*2.566,3.464,P,.397,.089,.387,cal)
  b(s*2.566,3.552,P,.257,.087,.268,gris)
  b(s*2.361,1.656,12.982,.222,.857,1.674,cal)
  b(s*2.491,1.529,13.471,.308,.619,.658,cal)
 }
 b(2.563,2.551,13.967,.132,.286,.093,hierro)
 b(2.554,2.598,14.024,.104,.096,.031,0xeee6cc)
 // Vidrios enchapados, dintel y franjas de laja detrás de la puerta.
 b(.032,2.779,11.634,4.514,2.267,.13,oscuro)
 for(const x of [-1.864,-.821,.793,1.981])b(x,2.801,11.723,.081,2.186,.091,bronce)
 b(.047,3.453,11.714,4.382,.078,.083,bronce)
 piedra(d,b,1.067,2.787,11.821,.43,2.105)
 piedra(d,b,4.919,2.482,11.894,4.936,2.745)
 b(5.223,2.919,11.945,1.893,.516,.084,crema)
 d.panel(D+5.223,2.919,12.007,0,1.866,.503,'grove-ii',g=>{
  g.fillStyle='#e6e1d0';g.fillRect(0,0,1024,128)
  g.fillStyle='#392c23';g.textAlign='center'
  g.save();g.scale(1.86,1)
  g.font='bold 80px Georgia,serif';g.fillText('The Grove II',275,78,507)
  g.font='bold 37px Georgia,serif';g.fillText('9 4  -  1 4 6',274,112)
  g.restore()
 })
 b(8.92,2.647,11.621,2.958,2.523,.109,bronce)
 b(8.98,2.857,11.723,2.919,1.338,.097,oscuro)
 b(10.567,2.598,11.922,.321,2.645,.711,cal)
 b(3.945,3.828,12.244,15.021,.264,1.461,cal)
 if(d.detalle){
  d.perfiles(D+8.946,2.835,11.83,2.926,1.362,.073,5,false,bronce)
  for(let j=0;j<5;j++)d.tronco(D-.784+j*2.797,3.689,12.621,.072,.072,.029,0xe1dca6)
 }
}
function verja(d,b){
 // Paños de forja a ambos lados del portón. El murete gira hacia la acera.
 function tramo(l,r,z,Z,alto,base){
  const w=Math.hypot(r-l,Z-z),a=atan2(z-Z,r-l),n=Math.ceil(w/.228)
  const u=(r+l)/2,v=(z+Z)/2
  if(base>.2)d.caja(D+u,(base-.217)/2,v,w+.014,base+.217,.232,a,cal)
  if(base>0)d.caja(D+u,base+.012,v,w+.082,.07,.292,a,marfil)
  for(const y of [base+.086,alto-.201])d.caja(D+u,y,v,w+.013,.062,.056,a,hierro)
  for(let i=0;i<=n;i+=d.detalle?1:2){
   const x=l+(r-l)*i/n,y=z+(Z-z)*i/n
   b(x,(alto+base)*.5,y,.033,alto-base,.039,hierro)
   if(d.detalle){
    b(x,alto-.086,y,.086,.062,.081,bronce)
    d.tronco(D+x,alto+.011,y,.061,.002,.146,0x685647)
   }
  }
 }
 const P=13.82
 for(const s of [-1,1]){
  tramo(1.139*s,2.463*s,P,P,3.378,1.285)
  tramo(2.672*s,3.472*s,P,15.423,3.171,1.185)
  tramo(3.472*s,9.836*s,15.423,15.423,3.145,1.162)
  b(9.869*s,1.551,15.432,.294,3.427,.297,cal)
  b(9.87*s,3.304,15.435,.389,.149,.388,cal)
  b(s*1.139,2.301,P,.092,2.107,.088,hierro)
  b(s*.57,2.374,P,1.14,.091,.128,bronce)
  b(s*.635,2.266,P,.039,1.984,.04,hierro)
  if(d.detalle){
   // Espirales de las hojas y remate central.
   for(const [u,v,r,f] of [[.379,1.811,.173,1],[.379,2.845,.204,-1],[.249,3.523,.136,1]]){
    let x,y
    for(let j=0;j<=19;j++){
     const q=j/19,rho=r*(.078+.922*q),t=q*PI*2.744
     const X=D+s*(u+rho*cos(t)),Y=v+f*rho*sin(t)
     if(j)d.viga(x,y,P+.027,X,Y,P+.027,.014,hierro)
     x=X;y=Y
    }
   }
   d.viga(D+s*.159,3.491,P,D+s*1.118,3.281,P,.018,hierro)
  }
 }
 b(0,2.447,P,.086,2.379,.091,hierro)
 b(0,3.297,P,2.322,.058,.09,hierro)
 b(0,1.307,P,2.322,.066,.09,hierro)
 tramo(10.028,13.516,15.437,15.437,3.072,.396)
 tramo(13.717,19.399,15.44,15.44,3.062,1.131)
 tramo(-11.556,-10.045,15.44,15.44,3.21,1.218)
 for(const x of [13.627,19.419])b(x,1.641,15.436,.253,3.364,.246,cal)
}
function jardin(d,b){
 // El antejardín está por encima de la acera. Se recorta la entrada
 // lateral para que la tierra no sobresalga bajo la puerta de vehículos.
 for(const [x,w] of [[-7.541,7.901],[6.68,6.091],[16.561,5.491]]){
  b(x,.793,13.446,w,.616,3.691,patio)
  b(x,1.107,13.45,w,.069,3.695,verde)
 }
 b(11.732,.406,13.64,3.424,.167,4.094,patio)
 for(const x of [-7.962,-5.04,8.454,16.667])d.mata(D+x,1.107,12.481,1.821,x,0x496934)
 for(let i=0;i<7;i++)d.mata(D+1.966+i*.261,1.174,12.731,.888+i*.061,i,0x527036)
 d.tronco(D+5.214,1.337,14.192,.136,.218,.437,0xbd744b)
 d.mata(D+5.214,1.434,14.192,.661,0,0x709340)
 if(!d.detalle)return
 b(7.489,1.164,13.755,1.139,.098,.809,0x555450)
 d.racimo(D+5.237,1.951,14.149,.371,0,0xbd4c48)
 // Pavimento exterior de placas rojizas entre juntas anchas de concreto.
 for(let i=-20;i<=33;i++){
  const x=i*.554
  if(x< -11.298||x>19.21)continue
  const [m,n]=punto(x,x< -3.5?15.681+.023*(x-1):15.791)
  d.orientar(m,n,A)
  const z=.017+.008*cos(i)
  d.caja(0,z,0,.477,.052,.316,0,i%3?0xb96e54:0xc9805e)
 }
 d.orientar()
 for(const [u,v,h] of [[10.423,15.789,7.852],[15.214,15.763,9.657],[-10.779,15.102,7.317]]){
  const [x,z]=punto(u,v)
  d.arbol(x,z,h,'palma')
  d.orientar(x,z,A)
  for(let j=0;j<20;j++){
   const a=j*2.399,r=.359+.274*sin(j*.458)**2
   d.viga(0,.066,0,r*cos(a),.467+.254*cos(j*.993),.54*r*sin(a),.037,j%2?0x788254:0x8f9a7d)
  }
  d.orientar()
 }
}
function dibujar(d){
 d.orientar(X,Z,A)
 const b=(x,y,z,w,h,f,c)=>d.caja(D+x,y,z,w,h,f,0,c)
 planta(d,b)
 escalera(d,b)
 verja(d,b)
 jardin(d,b)
 d.orientar()
}
const [x,z]=punto(3.919,21.911),[fx,fz]=punto(4.091,11.986)
function cam(vista,nombre,u,v,h,a,inclinacion,campo){
 const [m,n]=punto(u,v)
 return {vista,nombre,origen:[X,Z],ojo:[m,h,n],rumbo:a-A,inclinacion,campo}
}
const tramo=(u,v,r,t)=>[...punto(u,r),...punto(v,r),...punto(v,t),...punto(u,t)]
export const rioGrove=[
 {id:'riomar-grove-ii',n:'The Grove II',dir:'Carrera 56 #94-146 · Altos de Riomar',x,z,
 a:atan2(fx-x,z-fz),elevacion:-.126,radio:132,alturaJuego:H,pisosJuego:5,
 ocultar:[[X,Z]],edificio:{x:X,z:Z,h:H,ancho:31.18,encuadre:.556,nombre:'The Grove II'},
 solidos:[tramo(-11.576,-3.51,11.58,15.492),tramo(3.541,9.994,11.58,15.492),
  tramo(10,19.43,15.374,15.493),tramo(-2.603,2.604,13.761,13.882),
  tramo(13.633,19.426,11.58,15.362)],alto:3.486,
 fuente:'https://saesas.gov.co/index.php/transparencia-y-acceso-a-la-informacion-publica/5-tramites-y-servicios/arriendos/arrendamientos/apartamento-040-216526',
 alcance:'Dos encuadres de la reja y la escalera, piedra de la portería, placa, vegetación y acera según las fotos de la SAE. Pisos altos, fondo y distribución estimados.',
 perspectivas:[
  cam('portada','Escalera y portón',-2.539613,19.517812,1.93084,.579138,-.007942,49.6369),
  cam('reja','Forja y antejardín',-1.320115,20.23326,1.957,.652236,-.022315,41.1889),
  cam('placa','Lajas y placa 94-146',3.61,15.058,2.498,.186,.027,76.213),
  cam('calle','La 56 hacia la calle 96',6.433,16.747,2.031,-1.734,.054,53.032)
 ],dibujar}
]
