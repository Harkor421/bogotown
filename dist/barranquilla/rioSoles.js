// Los Tres Soles, Altos de Riomar. Ajuste al contorno de OpenStreetMap 674166746.
// El reparto de fachada, las dos vitrinas y la posición del apartamento se
// estimaron para la visita. Fotografías de las estancias en rioSoles.md.
const {PI,sin,cos,atan2}=Math
const X=-1797.7,Z=-1900.7,A=-.4859
const punto=(x,z)=>[X+x*cos(A)+z*sin(A),Z-x*sin(A)+z*cos(A)]
const cal=0xf1ece5,marfil=0xeae0cc,crema=0xe1d4c0,tela=0xd7d2c6,blanco=0xfcf9ef,
      azul=0x2e4659,metal=0xc8c8bc,mosca=0x373638,madera=0x4f372d,verde=0x4f685e,
      mar=0x3d8589,rosa=0xc48d9f,acero=0xafb6b3,cristal=0x515f66
const suelo=.172

function exterior(d,b){
 // Frente de 24,6 m a la 64C. El costado oriental mira a la 91.
 b(-.026,-.563,-.044,24.53,1.37,29.283,crema)
 b(-.026,7.747,-.044,24.53,9.466,29.283,marfil,0,'lavado')
 b(-4.548,1.485,-.038,15.457,3.096,29.279,marfil)
 b(7.717,1.459,5.104,9.057,3.133,18.993,marfil)
 // Todos los paneles en el plano de la cara. El origen es su centro.
 function cara(x,z,a,l){
  function c(u,y,v,w,h,f,t,acabado){b(x+cos(a)*u+sin(a)*v,y,z-sin(a)*u+cos(a)*v,w,h,f,t,a,acabado)}
  function ventana(u,y,w,h,balcon=false){
   c(u,y,.045,w+.122,h+.143,.137,crema)
   c(u,y,.136,w,h,.058,cristal)
   c(u,y,.183,.061,h,.043,madera)
   if(d.detalle)for(const s of [-1,1])c(u+s*w*.376,y,.18,.034,h,.049,madera)
   if(!balcon)return
   c(u,y-1.114,.443,w+.542,.197,1.09,marfil)
   c(u,y-.702,.915,w+.463,.734,.129,crema, 'lavado')
   c(u,y-.196,.917,w+.492,.066,.119,acero)
   for(const s of [-1,1]){
    c(u+s*(w+.325)*.5,y-.706,.447,.135,.754,.884,crema)
    c(u+s*(w+.325)*.5,y-.2,.447,.072,.074,.864,metal)
    c(u+s*(w+.325)*.5,y-.271,.92,.062,.317,.062,acero)
   }
  }
  for(let j=1;j<=4;j++)c(0,j*3.12-.104,.048,l,.169,.214,crema)
  return {c,ventana}
 }
 const f=cara(0,14.598,0,24.53),este=cara(12.24,0,PI/2,29.286),
       jardin=cara(0,-14.686,PI,24.536),oeste=cara(-12.292,0,-PI/2,29.279)
 for(let j=1;j<4;j++){
  const y=j*3.12+1.754
  for(const s of [-1,1]){
   f.ventana(s*9.734,y,2.672,1.576)
   f.ventana(s*4.934,y-.133,3.478,2.156,true)
   f.ventana(s*1.221,y,.917,1.422)
   for(const lateral of [este,oeste]){
    lateral.ventana(s*12.062,y,3.115,1.557)
    lateral.ventana(s*7.456,y,2.468,1.397)
    lateral.ventana(s*2.78,y-.135,3.152,2.161,true)
   }
   jardin.ventana(s*9.456,y,3.704,1.619)
   jardin.ventana(s*5.226,y+.51,1.836,.468)
   jardin.ventana(s*1.715,y,2.115,1.433)
  }
 }
 for(const m of [-11.042,-6.771,-2.632,1.409,5.678,10.843])oeste.ventana(m,1.74,2.33,1.385)
 for(const m of [1.675,5.14,9.421])jardin.ventana(m,1.74,2.339,1.421)
 for(const m of [-11.042,-6.771,-2.632,1.409])este.ventana(m,1.74,2.33,1.391)
 for(const m of [-9.652,-5.231])f.ventana(m,1.749,2.575,1.397)
 // Dos locales en la esquina. Se evita atribuirles una marca de hoy.
 for(const u of [4.911,9.545]){
  f.c(u,1.409,.074,4.313,2.601,.169,metal)
  f.c(u,1.409,.183,4.146,2.436,.062,verde)
  for(let i=-1;i<=1;i++)f.c(u+i*1.023,1.394,.248,.076,2.478,.076,metal)
  f.c(u,2.838,.451,4.432,.227,1.04,crema)
 }
 const c=f.c
 c(-.206,1.484,.094,3.844,2.73,.224,crema)
 c(-.206,1.457,.239,3.512,2.425,.137,madera)
 c(-.206,1.452,.353,3.399,2.301,.11,cristal)
 for(const i of [-1,0,1])c(-.206+.928*i,1.455,.45,.086,2.341,.109,madera)
 c(-.206,2.857,.671,4.217,.222,1.518,marfil)
 for(const s of [-1,1]){
  c(-.206+s*.136,1.337,.533,.037,.475,.069,acero)
  c(-.206+s*1.977,1.032,.923,.189,3.433,.197,crema)
 }
 for(let j=0;j<3;j++)c(-.206,-.45-j*.167,.469+j*.423,3.698,1.35,.435,crema)
}

// La sala blanca está entre la puerta del apartamento y el comedor.
// La foto junto a la mesa permite contar las seis hojas de la ventana.
function estancia(d,c){
 const marco=madera
 c(7.709,.007,-9.534,9.087,.068,10.224,0xe5ddce)
 c(7.707,2.765,-9.549,9.122,.207,10.269,blanco)
 c(3.223,1.373,-9.541,.16,2.795,10.25,cal)
 c(7.701,1.338,-4.414,8.872,2.723,.147,cal)
 c(7.649,1.336,-9.26,.146,2.718,3.851,cal)
 c(7.649,1.336,-5.21,.146,2.718,1.751,cal)
 c(7.649,2.502,-6.701,.146,.487,1.283,cal)
 c(5.418,1.329,-8.936,4.57,2.702,.144,cal)
 c(7.65,1.312,-7.363,.077,2.484,.077,crema)
 c(7.65,2.237,-6.7,.147,.073,1.291,crema)
 c(7.651,1.166,-6.071,.14,2.281,.083,crema)
 c(7.649,1.334,-13.745,.146,2.719,1.875,cal)
 c(7.649,2.469,-12.028,.146,.487,1.694,cal)
 c(7.649,1.121,-11.187,.187,2.284,.08,crema)
 c(7.649,1.121,-12.823,.187,2.284,.08,crema)
 c(7.649,2.241,-12.007,.187,.103,1.713,crema)
 c(12.138,.984,-12.095,.153,1.988,5.106,cal)
 c(12.138,2.58,-12.1,.153,.236,5.109,cal)
 c(12.138,1.345,-6.994,.153,2.718,5.215,cal)
 c(12.138,2.155,-14.006,.152,.732,1.352,cal)
 for(const z of [-13.983,-11.573,-9.624])c(12.138,2.217,z,.153,.523,.095,marco)
 c(9.911,.322,-14.57,4.607,.657,.17,cal)
 c(9.911,2.544,-14.57,4.607,.352,.17,cal)
 for(const x of [7.961,11.861])c(x,1.442,-14.569,.668,2.146,.176,cal)
 for(const y of [.693,2.345])c(9.91,y,-14.578,3.34,.063,.119,marco)
 for(const dx of [-1.621,-.997,-.616,0,.616,.997,1.621])c(9.91+dx,1.513,-14.575,.036,1.711,.108,marco)
 if(d.detalle){
  d.cristalClaro(9.911,suelo+1.52,-14.633,3.286,1.657,.016,0xd7e0de)
  d.cristalClaro(12.17,suelo+2.204,-11.409,.02,.446,3.789,0xc0cdcb)
  for(let j=0;j<4;j++)for(let k=0;k<3;k++)c(8.15+j*1.146,.044,-13.847+k*3.023,.19,.015,.19,0x766d67)
 }
 for(const z of [-7.624,-12.07]){
  d.tronco(9.882,suelo+2.644,z,.24,.24,.056,acero)
  d.redondo(9.882,suelo+2.56,z,.218,.105,.218,blanco)
  if(d.detalle)for(let i=0;i<11;i++){
   let a=i*PI*2/11
   d.redondo(9.882+.164*cos(a),suelo+2.512,z+.164*sin(a),.023,.096,.023,metal)
  }
 }
 // Frutero en la pared izquierda y ramas visibles junto a la ventana.
 c(7.764,1.574,-10.374,.059,.715,1.152,crema)
 c(7.811,1.574,-10.374,.058,.619,1.069,0xc3b794)
 if(d.detalle){
  for(const s of [-1,1])for(let i=0;i<3;i++)d.esfera(7.842,suelo+1.551+.115*s,-10.64+i*.239,.029,.114,.123,0xceb558)
  d.tronco(8.299,suelo+.447,-14.012,.228,.191,.739,cal)
  d.tronco(8.304,suelo+1.135,-14.012,.035,.032,1.018,madera)
  for(let i=0;i<21;i++)d.mata(8.303+.153*cos(i),suelo+1.458+.282*sin(3.225*i),-14.012+.159*sin(i),.413,i*2.542,verde)
 }
 // Cómoda, mesa acristalada, seis sillas en blanco y un ventilador de pie.
 c(8.023,.452,-11.247,.498,.804,2.416,crema)
 c(8.012,.87,-11.247,.522,.062,2.473,blanco)
 for(let k=0;k<4;k++){
  c(8.272,.46,-10.379-.577*k,.049,.695,.556,cal)
  c(8.318,.608,-10.379-.577*k,.037,.043,.129,acero)
 }
 d.tronco(8.025,suelo+1.099,-12.205,.115,.072,.37,metal)
 if(d.detalle)for(let i=0;i<13;i++)d.mata(8.025,suelo+1.214,-12.205,.417+i%3*.061,2.31*i,verde)
 c(10.806,.774,-11.662,1.002,.04,2.176,0x9eb2ac)
 for(const s of [-1,1]){
  c(10.806,.402,-11.662+.701*s,.816,.702,.126,cal)
  c(10.806,.108,-11.662+.701*s,.91,.121,.299,cal)
 }
 function silla(x,z,a){
  d.cojin(x,suelo+.481,z,.254,.065,.253,tela,a)
  d.cojin(x+.214*sin(a),suelo+.742,z+.214*cos(a),.247,.19,.041,crema,a)
  for(const s of [-1,1]){
   const u=x+s*.203*cos(a),v=z-s*.203*sin(a)
   c(u+.205*sin(a),.503,v+.205*cos(a),.039,.912,.043,crema,a)
   c(u-.194*sin(a),.246,v-.194*cos(a),.038,.457,.043,crema,a)
  }
  c(x+.214*sin(a),.951,z+.214*cos(a),.498,.067,.078,crema,a)
 }
 for(const s of [-1,1]){
  silla(10.806,-11.662+s*1.27,s===1?0:PI)
  for(const t of [-1,1])silla(10.806+.733*s,-11.662+t*.571,s*PI/2)
  if(d.detalle)for(const t of [-1,1])d.tronco(10.806+.311*s,suelo+.818,-11.662+t*.571,.124,.12,.031,azul)
 }
 d.tronco(10.806,suelo+.86,-11.662,.081,.063,.133,blanco)
 d.esfera(10.806,suelo+.974,-11.662,.107,.073,.161,verde)
 d.tronco(11.752,suelo+.099,-9.408,.241,.229,.098,tela)
 d.tronco(11.752,suelo+.678,-9.408,.027,.026,1.169,metal)
 d.redondo(11.752,suelo+1.246,-9.408,.239,.239,.084,metal,-.669)
 d.redondo(11.681,suelo+1.246,-9.339,.063,.063,.039,cal,-.669)
 // Sillones estampados y sofá en retorno.
 function sofa(x,z,a,n){
  for(let j=0;j<n;j++){
   const u=x+(j-(n-1)/2)*.733*cos(a),v=z-(j-(n-1)/2)*.733*sin(a)
   c(u,.197,v,.744,.297,.777,tela,a)
   d.cojin(u,suelo+.393,v,.374,.125,.392,blanco,a)
   d.cojin(u+.317*sin(a),suelo+.632,v+.317*cos(a),.376,.414,.104,cal,a)
   const s=u+.203*sin(a),t=v+.203*cos(a)
   d.cojin(s,suelo+.712,t,.242,.237,.085,j===1?mar:cal,a)
   if(d.detalle&&j!==1)for(let m=-2;m<=2;m++)for(let k=-1;k<=1;k++){
    const i=.067*m,o=.067+.018*cos(k*1.204)*cos(m*.611)
    d.esfera(s+i*cos(a)-o*sin(a),suelo+.711+.093*k,t-i*sin(a)-o*cos(a),.023,.024,.021,(k+m)%2?mar:azul)
   }
  }
 }
 sofa(11.623,-7.525,PI/2,3)
 sofa(10.536,-6.021,0,2)
 sofa(10.223,-9.083,PI,1)
 sofa(11.107,-9.083,PI,1)
 c(10.475,.444,-7.565,1.071,.058,1.174,metal)
 for(const s of [-1,1])c(10.475,.247,-7.565+s*.465,.935,.387,.108,cal)
 d.tronco(10.49,suelo+.589,-7.551,.125,.087,.226,blanco)
 if(d.detalle)for(let j=0;j<9;j++)d.esfera(10.49+.086*cos(j*2),suelo+.767+.166*sin(j*4),-7.551+.088*sin(j*2),.058,.055,.048,j%2?mar:azul)
 // Ramo enmarcado en la pared derecha.
 c(12.051,1.53,-7.542,.068,1.041,1.628,crema)
 c(12.001,1.53,-7.542,.062,.882,1.422,0xa99e8b)
 if(d.detalle)for(let j=0;j<18;j++)d.esfera(11.965,1.506+suelo+.245*cos(j*2.95),-7.542+.401*sin(j*5.048),.023,.091,.133,[verde,rosa,cal][j%3])
}

// Teselas triangulares reunidas en una sola malla. Se excluye el hueco
// de ventilación y se conservan los tonos vistos en la fotografía.
function mosaico(d){
 if(!d.detalle)return
 d.superficie(5.44,suelo,-14.452,'Sala de cocina de Los Tres Soles',T=>{
  const colores=[0x453d36,0x7284ae,0xc19d56,0xb0ac9f,0x355281,0xe2c684,0xe3e2d1,0xf9e9dd]
     .map(c=>new T.Color(c)),p=[],rgb=[]
  let n=245715
  const azar=()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296)
  function triangulo(a,b,c){
   const color=colores[Math.floor(azar()*colores.length)]
   for(const v of [a,b,c]){
    p.push(...v)
    rgb.push(color.r,color.g,color.b)
   }
  }
  function paño(x,y,z,nx,ny,dx,dy,dz=0){
   for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
    const u=x+i*dx,v=y+j*dy,w=z+i*dz,t=.24+.55*azar()
    const a=[u,v,w],b=[u+dx,v,w+dz],c=[u+dx,v+dy,w+dz],e=[u,v+dy,w]
    const f=[u+t*dx,v+(.23+azar()*.54)*dy,w+t*dz]
    triangulo(a,b,f)
    triangulo(b,c,f)
    triangulo(c,e,f)
    triangulo(e,a,f)
   }
  }
  paño(-2.13,.043,0,34,15,.125,.122)
  paño(.116,1.872,0,16,6,.125,.129)
  paño(2.097,.042,0,15,14,0,.126,.115)
  const geometria=new T.BufferGeometry()
  geometria.setAttribute('position',new T.Float32BufferAttribute(p,3))
  geometria.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  geometria.computeVertexNormals()
  return {geometria,coloresPropios:true}
 })
}
function cocina(d,c){
 c(5.398,.938,-14.569,4.419,1.862,.161,0xc2b896)
 c(6.581,2.193,-14.569,2.054,.735,.161,0xc2b896)
 c(5.397,2.613,-14.569,4.419,.148,.161,cal)
 mosaico(d)
 for(const x of [3.628,4.375,5.126]){
  c(x,2.21,-14.568,.747,.737,.146,blanco)
  d.redondo(x,suelo+2.193,-14.464,.326,.307,.015,0x9db5bf)
  if(d.detalle)for(const s of [-1,1])d.viga(x-.293,suelo+2.211-.276*s,-14.432,x+.293,suelo+2.211+.276*s,-14.432,.034,blanco)
 }
 // Marco calado de la puerta que comunica con el comedor.
 const a=-1.073,px=7.61,pz=-11.179
 function liston(u,y,w,h){c(px+u*sin(a),y,pz-u*cos(a),w,h,.072,mosca,PI/2-a)}
 for(const x of [0,.377,.754,1.131])liston(x,1.136,.049,2.188)
 for(let j=0;j<=8;j++)liston(.564,.061+.269*j,1.153,.043)
 c(3.631,.482,-11.481,.666,.871,3.625,cal)
 c(3.665,.942,-11.476,.761,.078,3.684,metal)
 c(3.723,.988,-11.314,.507,.044,.794,acero)
 c(4.004,.51,-11.308,.079,.648,.799,crema)
 c(4.075,.731,-11.308,.074,.045,.765,mosca)
 for(const s of [-1,1])for(const t of [-1,1])d.tronco(3.718+s*.113,suelo+1.022,-11.318+t*.193,.092,.091,.038,mosca)
 for(let i=0;i<3;i++)c(4.026,1.272+.518*i,-12.296,1.414,.052,.288,cal)
 c(4.723,1.75,-12.321,.063,1.629,.292,blanco)
 c(7.526,2.242,-13.633,.035,.572,1.553,metal)
 c(7.506,2.27,-13.626,.032,.494,1.409,0xd5d78c)
 c(7.479,2.27,-13.626,.04,.494,.044,mosca)
 c(7.171,1.021,-13.596,.568,.056,1.676,cal)
 c(6.449,1.024,-14.125,.916,.049,.571,cal)
 c(6.596,1.221,-14.116,.631,.334,.483,mosca)
 c(6.563,1.227,-13.868,.493,.251,.034,azul)
 d.tronco(7.017,suelo+.371,-13.182,.213,.169,.657,0x154da6)
 d.tronco(7.017,suelo+.723,-13.182,.229,.224,.066,mosca)
 c(5.429,.771,-13.341,1.186,.061,.984,cal)
 c(5.429,.685,-13.341,1.208,.167,.988,blanco)
 d.tronco(5.449,suelo+.855,-13.339,.18,.179,.069,crema)
 for(const s of [-1,1]){
  for(const t of [-1,1]){
   c(5.429+s*.471,.364,-13.341+t*.417,.069,.688,.058,madera)
   c(5.429+s*.898,.237,-13.341+t*.184,.041,.401,.046,mosca)
  }
  c(5.429+s*.774,.453,-13.341,.43,.062,.444,mosca)
  c(5.429+s*.933,.675,-13.341,.078,.421,.444,madera)
 }
}

function dibujar(d){
 d.orientar(X,Z,A)
 const b=(x,y,z,w,h,f,t,a=0,acabado)=>d.caja(x,y,z,w,h,f,a,t,acabado)
 const c=(x,y,z,w,h,f,t,a=0)=>b(x,y+suelo,z,w,h,f,t,a)
 exterior(d,b)
 estancia(d,c)
 cocina(d,c)
 d.orientar()
}
function vista(vista,nombre,u,y,v,a,e,campo,encuadre){
 const [x,z]=punto(u,v)
 return {vista,nombre,origen:[X,Z],ojo:[x,y,z],rumbo:a-A,inclinacion:e,campo,encuadre}
}
const [x,z]=punto(13.417,25.522)
export const rioSoles=[{
 id:'riomar-tres-soles',n:'Edificio Los Tres Soles',dir:'Carrera 64C #91-10 · Altos de Riomar',
 x,z,a:atan2(-13.623,10.924)-A,elevacion:-.251,radio:151,ocultar:[[X,Z]],
 edificio:{x:X,z:Z,h:12.48,ancho:24.61,nombre:'Los Tres Soles',encuadre:.498},
 alturaJuego:12.48,pisosJuego:4,dibujar,
 perspectivas:[
  vista('sala','Sala con sofá en L',9.128,1.472,-4.894,.061,.097,59,.908),
  vista('comedor','Comedor hacia la ventana',9.08,1.48,-9.483,.295,.117,61,1.056),
  vista('cocina','Mosaico en la cocina',4.477,1.551,-10.142,.317,.048,62,.973),
  vista('planta','Esquina de la 91',32.473,29.125,25.663,-.877,.549,54,.664)],
 fuente:'https://habi.co/venta-apartamentos/57729622428/tres-soles-apartamento-venta-altos-riomar-barranquilla',
 alcance:'Edificio de cuatro pisos con dos locales. Sala, comedor y cocina por fotos de una vivienda. Fachada y posición del apartamento por verificar.'
}]
