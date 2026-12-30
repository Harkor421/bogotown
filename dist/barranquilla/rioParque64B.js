// Carrera 64B frente a Puerta del Sol. Plantas de © colaboradores de
// OpenStreetMap (ODbL). Fotos y reservas en norte/rioParque64B.md.
const {atan2,cos,sin}=Math
const crema=0xebddce,cal=0xedeadf,arena=0xdabe98,oro=0xb89769,sepia=0x947456,
 humo=0x473b3a,bronce=0x302624,vidrio=0x4d5058,cielo=0x637584,hierro=0x242427,
 gris=0xc1c1ba,cemento=0xa2a19e,plomo=0x676567,blanco=0xdfded7,sombra=0x343d49
const lados=[-1,1]
const parque=[-2208.1,-2078.9,-.37],vecino=[-2173.9,-2063.7,-.35]

function taller(d,o){
 d.orientar(...o)
 const c=(x,y,z,w,h,l,t,r=0)=>d.caja(x,y,z,w,h,l,r,t)
 function cuerpo(x1,x2,z1,z2,h,t,techo){
  const x=(x1+x2)/2,z=(z1+z2)/2,w=x2-x1,l=z2-z1
  c(x,h*.5-.696,z,w,h+1.392,l,t)
  c(x,h+.082,z,w+.137,.164,l+.153,cal)
  c(x,h+.187,z,w-.06,.058,l-.053,techo)
 }
 function ventana(x,y,z,w,h,s,t){
  c(x,y,z,w,h,.093,sombra)
  c(x,y,z+s*.061,w-.123,h-.12,.04,t)
  if(!d.detalle)return
  d.perfiles(x,y,z+s*.087,w-.054,h-.04,.032,2,false,hierro)
  c(x,y-h/2,z+.057*s,w+.14,.064,.197,blanco)
  c(x,y+.26*h,z+s*.088,w-.107,.04,.027,plomo)
 }
 function testero(x,z,s,n,separacion,tono,base,paso){
  for(let j=0;j<n;j++){
   const v=z+separacion*(j-(n-1)*.5)
   for(let p=0;p<4;p++){
    const y=base+p*paso
    c(x,y,v,.079,1.224,1.081,sombra)
    c(x+s*.057,y,v,.046,1.093,.943,(j+p)%3?tono:vidrio)
    if(d.detalle){
     c(x+s*.088,y,v,.039,1.097,.044,hierro)
     c(x+s*.045,y-.635,v,.207,.093,1.167,blanco)
    }
   }
  }
 }
 return {c,cuerpo,ventana,testero}
}

// Fotos 1 y 2. El cristal llega hasta la esquina. La faja de losa en
// curva se adelanta a los paños de vidrio y deja la junta bajo la ventana.
function mirador(d,c,x,v,w,indice){
 const f=.573,l=w-.097,n=d.detalle?7:3
 for(let p=0;p<4;p++){
  const y=1.72+p*2.956,g=(p+indice)%3?vidrio:humo
  c(x,y+1.537,v+.198,w,2.861,.424,bronce)
  c(x,y+1.864,v+.435,l,1.925,.078,g)
  c(x,y+.44,v+.34,w+.116,.88,.788,arena)
  if(d.detalle){
   for(const s of lados){
    c(x+s*w*.5,y+1.857,v+.214,.066,1.917,.334,g)
    c(x+s*(w*.5-.013),y+1.829,v+.47,.063,2.026,.073,bronce)
   }
   if((p+2*indice)%4)c(x-l*.223,y+1.861,v+.48,l*.446,1.924,.024,(indice+p)%2?0x9e8e83:0x695854)
   c(x,y+2.762,v+.497,w,.071,.061,bronce)
   d.perfiles(x,y+1.825,v+.495,w-.064,1.971,.043,3,false,bronce)
   if(!p&&indice%2)d.perfiles(x,y+1.81,v+.535,w-.054,1.89,.027,22,false,hierro)
  }
  for(let j=0;j<n;j++){
   const k=j/n*2-1,b=k+2/n,u=x+w*.378*(k+b)*.5,
    z=v+.781-.101*(k*k+b*b),r=atan2(.202*(b*b-k*k),w*.756/n),
    ancho=w*.756/n/cos(r)+.015
   c(u,y+.43,z-.071,ancho,.918,.198,arena,r)
   if(d.detalle)c(u,y+.279,z+.031,ancho,.026,.021,sepia,r)
  }
 }
 c(x,13.533,v+.261,w+.117,.211,.746,arena)
}
function entrada(d,c,x,z,w){
 // Núcleo retranqueado con barandas de tres tubos y machones bicolores.
 c(x,7.545,z+.016,w,11.793,.082,humo)
 for(const s of lados)c(x+s*(w*.5-.269),7.6,z+.938,.61,11.924,2.046,crema)
 for(let j=0;j<4;j++){
  const y=1.706+j*2.956
  c(x,y+.067,z+.934,w,.167,2.04,arena)
  for(const s of lados)c(x+s*(w*.5-.25),y+.405,z+.981,.682,.994,2.134,arena)
  if(!j){
   c(x,y+1.299,z+.093,w-.93,2.512,.12,bronce)
   c(x,y+1.363,z+.157,w-1.16,2.231,.04,vidrio)
   c(x,y+1.337,z+.197,.074,2.368,.074,oro)
  }else{
   for(const dy of [.386,.712,1.029])c(x,y+dy,z+1.733,w-1.004,.078,.087,plomo)
   if(d.detalle)for(const s of lados)c(x+s*(w*.5-.717),y+.607,z+1.718,.065,1.025,.064,hierro)
  }
 }
 for(let j=0;j<4;j++){
  const y=1.739-j*.147
  c(x,y*.5,12.64+j*.388,w-.05,y,.391,sepia)
  c(x,y,12.644+j*.388,w+.034,.049,.397,0xa76448)
 }
 c(x,1.147,14.938,w+.031,.315,1.923,0x985941)
 for(const s of lados){
  d.viga(x+s*(w*.5-.086),2.669,12.472,x+s*(w*.5-.086),2.067,14.101,.026,hierro)
  for(const [y,v] of [[2.67,12.471],[2.069,14.101]])d.viga(x+s*(w*.5-.086),y-.781,v,x+s*(w*.5-.086),y,v,.025,hierro)
 }
}
function reja(d,c,x1,x2,v){
 const n=Math.ceil((x2-x1)/3.272),a=(x2-x1)/n
 c((x1+x2)/2,.425,v,x2-x1,1.927,.214,oro)
 for(let j=0;j<=n;j++){
  const u=x1+j*a
  c(u,1.976,v,.26,2.345,.311,arena)
  c(u,3.164,v,.311,.094,.373,plomo)
  if(j===n)break
  for(const y of [1.431,2.834,3.023])c(u+a/2,y,v,a,.061,.07,hierro)
  if(!d.detalle){c(u+a/2,2.198,v,.043,1.506,.043,hierro);continue}
  d.perfiles(u+a/2,2.244,v,a-.324,1.725,.034,22,false,hierro)
  for(let k=0;k<22;k+=2)d.esfera(u+.162+(a-.324)*k/21,3.137,v,.07,.137,.07,hierro)
 }
}
function juegos(d,c){
 // Foto 3. Pórtico, columpios suspendidos y pavimento verde bajo lona.
 const x=-22.495,z=5.562,t=0x6b4c3c
 c(x,.125,z,5.82,1.735,6.01,oro)
 c(x,1.01,z,5.784,.087,5.977,0x67803e)
 d.tejado(x,4.246,z,6.113,.672,6.002,t,true)
 for(const s of lados){
  c(x,4.219,z+s*2.974,6.125,.158,.081,t)
  d.viga(x,4.879,z+s*2.979,x+2.997,4.275,z+s*2.979,.026,oro)
  d.viga(x,4.879,z+s*2.979,x-2.997,4.275,z+s*2.979,.026,oro)
  for(const v of [-2.727,2.727])d.viga(x+s*2.671,.987,z+v,x+s*2.671,4.283,z+v,.076,plomo)
  d.viga(x-2.697,4.193,z+s*2.729,x+2.697,4.193,z+s*2.729,.049,oro)
  c(x+s*.635,1.587,z,.639,.083,.365,0x637840)
  for(const u of [-.282,.282])for(const v of [-.15,.15])
   d.viga(x+s*.635+u,1.587,z+v,x+s*.635+u,4.107,z,.014,gris)
 }
 d.viga(x-2.801,4.121,z,x+2.801,4.121,z,.05,plomo)
 // Verja lateral junto al toldo.
 c(-25.586,.206,9.457,.23,1.934,14.831,oro)
 c(-25.586,1.173,9.457,.271,.083,14.831,gris)
 for(const y of [1.32,2.682,2.921])c(-25.586,y,9.457,.068,.056,14.831,hierro)
 for(let j=0;j<=6;j++)c(-25.583,1.722,2.055+j*2.466,.276,2.652,.269,arena)
 if(d.detalle)for(let j=0;j<99;j++)c(-25.586,2.115,2.114+j*.15,.041,1.878,.042,hierro)
 reja(d,c,-25.579,-19.264,2.041)
 c(x-.946,1.467,z-2.072,2.364,.108,.592,humo)
 for(let j=0;j<3;j++)c(x-.946,1.67+j*.176,z-2.351,2.364,.14,.069,humo)
 for(const s of lados){
  c(x-.946+s*.947,1.231,z-2.072,.105,.428,.515,hierro)
  c(x+1.774+s*.551,1.689,z+.894,.115,1.35,.113,0x273744)
 }
 for(let j=0;j<4;j++)c(x+1.774,1.308+j*.297,z+.901,1.209,.116,.129,j%2?0x38434a:0x624035)
 if(d.detalle)for(const s of lados)d.mata(x+1.774+s*.618,1.089,z-1.579,1.337,s*1.53,0x617738)
}
function altos(d){
 const {c,cuerpo,ventana,testero}=taller(d,parque),h=13.54
 // Frente en tres alas con dos pasos estrechos. El ala oriental
 // continúa hacia la 64C y llega hasta el costado de Bambú 94.
 cuerpo(-19.15,-14.12,-1.266,9.447,h,crema,gris)
 cuerpo(-14.12,-10.73,3.345,6.217,h-.031,arena,cemento)
 cuerpo(-10.73,-7.193,-2.036,9.449,h-.013,crema,blanco)
 cuerpo(-7.193,7.925,-2.036,7.807,h,crema,gris)
 cuerpo(7.925,8.332,2.8,7.807,h-.021,crema,gris)
 cuerpo(8.332,11.15,2.8,5.437,h,arena,cemento)
 cuerpo(10.231,11.15,-10.05,2.8,h-.016,arena,gris)
 cuerpo(11.15,19.24,-10.05,9.376,h,crema,cemento)
 // Pretiles de las tres alas y dos franjas de cubierta escalonadas.
 for(const [a,b,z] of [[-19.15,-14.12,-1.266],[-10.73,7.925,-2.036],[10.231,19.24,-10.05]]){
  c((a+b)/2,h+.34,z,b-a,.324,.179,cal)
  c((a+b)/2,h+.517,z,b-a+.054,.056,.209,crema)
 }
 c(19.197,h+.326,-.326,.171,.36,19.279,crema)
 c(-18.868,h+.276,4.066,.256,.273,10.679,cal)
 c(15.397,h+.238,1.735,6.571,.045,4.97,gris)
 c(-2.869,h+.238,2.826,6.52,.044,3.174,blanco)
 if(d.detalle){
  for(const u of [12.641,13.795,14.941])c(u,h+.267,-6.61,.074,.122,4.12,plomo)
  for(const s of lados){
   c(16.042+s*1.196,h+.447,-7.339,1.617,.449,1.331,crema)
   c(16.042+s*1.196,h+.687,-7.339,1.392,.056,1.156,plomo)
  }
 }
 c(-12.406,h+1.082,4.799,3.14,1.77,2.562,oro)
 c(-12.406,h+2.025,4.799,3.406,.163,2.863,cal)
 c(10.567,h+1.16,4.065,3.632,1.89,2.412,arena)
 c(10.567,h+2.164,4.065,3.908,.154,2.608,cal)
 for(const [u,v,w] of [[-15.56,9.447,2.304],[-9.054,9.449,2.649],[-5.086,7.807,3.267],
  [-1.419,7.807,3.185],[2.268,7.807,3.17],[5.915,7.807,3.233],[13.39,9.376,3.161],[17.134,9.376,3.143]]){
  mirador(d,c,u,v,w,Math.round(u+20))
 }
 for(const [u,v,w] of [[-12.425,6.217,3.397],[9.741,5.437,2.818]])entrada(d,c,u,v,w)
 for(const [u,v,w] of [[-16.64,9.54,5.025],[-8.959,9.555,3.524],[.57,7.944,15.534],[15.194,9.478,8.077]]){
  c(u,1.01,v,w,1.646,.975,oro)
  c(u,1.848,v,w+.053,.067,1.012,arena)
 }
 for(let p=0;p<4;p++){
  for(const u of [-17.035,-9.273,-5.77,-2.023,1.734,5.475,12.989,16.86])
   ventana(u,3.392+p*2.956,u<-11?-1.266:u>10?-10.05:-2.036,1.613,1.405,-1,p%2?vidrio:cielo)
 }
 testero(19.24,-6.69,1,2,1.397,humo,3.372,2.956)
 testero(19.24,4.715,1,2,2.116,vidrio,3.372,2.956)
 testero(-19.15,1.473,-1,2,1.631,vidrio,3.372,2.956)
 c(.579,1.196,11,39.99,.947,3.033,0xa65f46)
 c(.579,1.679,11,39.99,.064,3.05,0xbe8261)
 for(const [a,b] of [[-20.22,-14.195],[-10.647,8.254],[11.236,20.558]]){
  const x=(a+b)/2
  c(x,.712,13.53,b-a,1.973,2.343,oro)
  c(x,1.691,13.53,b-a+.094,.089,2.411,gris)
  c(x,1.754,13.53,b-a-.126,.079,2.224,0x6d8b3c)
  c(x,.989,15.707,b-a,.427,2.007,0x9e674e)
  if(!d.detalle)continue
  for(let j=0;j<4;j++){
   const u=a+.617+j*.51
   d.esfera(u,2.013,13.12,.728,.717,.654,j%2?0x527231:0x5e742d)
   d.mata(u,1.828,13.686,.549+j*.05,.4*j,0x76843d)
  }
  const u=b-.932
  d.viga(u,1.736,13.264,u,3.635,13.264,.054,hierro)
  d.esfera(u,3.72,13.264,.305,.305,.305,cal)
  c(u,1.902,13.264,.303,.346,.306,sepia)
 }
 reja(d,c,-25.592,20.733,16.869)
 juegos(d,c)
 d.orientar()
}

function valenti(d){
 const {c,cuerpo,ventana,testero}=taller(d,vecino),h=12.48
 cuerpo(-10.336,10.212,-9.823,9.733,h,blanco,cemento)
 // El dron deja ver un pretil bajo, un cuerpo central retirado y un
 // pequeño remate oscuro. Las franjas se sitúan sobre los dos lados vistos.
 for(const s of lados){
  c(-.062,h+.372,s*9.752-.045,20.584,.376,.144,gris)
  c(s*10.227-.062,h+.365,-.038,.14,.357,19.389,gris)
  c(s*10.227-.062,h+.575,-.038,.148,.068,19.561,blanco)
 }
 if(d.detalle){
  for(const s of lados){
   c(s*6.566,h+.252,-4.281,4.764,.074,4.688,0x989897)
   c(s*7.965,h+.292,1.777,.12,.157,15.34,gris)
   c(s*8.483,h+.506,-7.966,.679,.643,.753,cemento)
  }
 }
 c(.31,h+1.397,-.105,5.991,2.43,6.184,gris)
 c(.31,h+2.651,-.105,6.316,.177,6.419,cal)
 c(.31,h+2.756,-.105,6.037,.062,6.213,plomo)
 c(3.555,h+1.046,3.28,1.936,1.736,2.154,blanco)
 c(3.555,h+1.959,3.28,2.078,.129,2.216,cemento)
 c(.296,h+1.787,-3.22,3.543,.748,.088,sombra)
 for(const s of lados){
  testero(s>0?10.212:-10.336,-5.857,s,2,2.317,cielo,2.489,2.952)
  testero(s>0?10.212:-10.336,4.956,s,2,2.463,vidrio,2.489,2.952)
  c(s>0?10.273:-10.394,6.372,-.195,.147,12.179,2.025,gris)
  for(let j=0;j<4;j++)c(s>0?10.363:-10.491,2.497+j*2.952,-.195,.092,.811,.751,sombra)
  // Hacia Villa Tívoli se ven dos bandas anchas divididas, entre
  // dos filas de ventanas verticales a cada lado.
  c(2.533*s,6.686,-9.851,4.885,11.471,.087,gris)
  c(7.958*s,6.743,-9.879,3.104,11.365,.128,0xd3d3cd)
  for(let p=0;p<4;p++){
   const y=2.429+p*2.952
   ventana(2.533*s,y,-9.923,4.293,1.037,-1,p%3?0x34424c:sombra)
   c(2.533*s,y,-10.023,.159,1.06,.123,gris)
   c(2.533*s,y-.631,-9.931,4.735,.113,.286,blanco)
   for(const u of [6.965,9.013])ventana(s*u,y,-9.949,.784,1.296,-1,vidrio)
  }
  c(s*4.073,6.648,9.848,3.735,11.659,.251,gris)
  for(let p=0;p<4;p++){
   const y=2.443+p*2.952
   ventana(s*8.003,y,9.739,1.834,1.274,1,vidrio)
   ventana(s*4.074,y,10.004,3.167,1.663,1,cielo)
   c(s*4.073,y-.97,10.068,3.872,.169,.783,cal)
   if(p)c(s*4.073,y-.73,10.354,3.736,.287,.124,gris)
   if(p&&d.detalle){
    d.perfiles(s*4.073,y-.263,10.359,3.596,.623,.038,22,false,plomo)
    c(s*4.073,y+.061,10.359,3.668,.053,.088,plomo)
   }
  }
 }
 for(let p=1;p<4;p++)ventana(0,2.451+p*2.952,9.733,1.427,1.094,1,vidrio)
 ventana(0,2.286,9.743,2.811,2.583,1,vidrio)
 c(0,3.802,10.892,4.288,.279,2.445,gris)
 c(0,.399,12.631,3.897,1.083,5.864,cemento)
 for(const s of lados){
  c(s*6.241,.457,13.745,8.425,1.364,3.924,cemento)
  c(s*6.241,1.16,13.745,8.283,.076,3.799,0x617632)
  if(d.detalle)for(let j=0;j<8;j++){
   const u=s*(2.91+j*.92)
   d.mata(u,1.201,14.411,.704+.169*sin(u),u,0x72823d)
   d.esfera(u,1.536,13.212,.876,.784,.891,j%2?0x637b35:0x526431)
  }
 }
 d.orientar()
}

function destino(id,n,o,placa,h,ancho,dibujar,fuente,alcance){
 const [X,Z,a]=o,C=cos(a),S=sin(a),p=(u,v)=>[X+C*u+S*v,Z-S*u+C*v]
 const foto=o===parque,[x,z]=foto?p(-5.65,23.286):p(-5.85,22.174),[r,s]=foto?p(-.177,7.87):p(.213,9.83)
 function vista(vista,nombre,u,v,y,i,j,inclinacion,campo){
  const [x,z]=p(u,v),[r,s]=p(i,j)
  return {vista,nombre,origen:[X,Z],ojo:[x,y,z],rumbo:atan2(r-x,z-s),inclinacion,campo}
 }
 const q={id:'riomar-'+id,n,dir:'Carrera 64B #94-'+placa+' · Altos de Riomar',
  x,z,a:atan2(r-x,z-s),radio:159,elevacion:foto?-.248:-.271,
  // El centro de la U queda fuera de la huella. Se ancla al corredor interior.
  ocultar:[[X,foto?Z+3.3:Z]],edificio:{x:X,z:Z,nombre:n,h,ancho,encuadre:.48},
  alturaJuego:h,pisosJuego:4,alto:h+.219,dibujar,fuente,alcance,
  perspectivas:foto?[
   vista('miradores','Miradores curvos',-8.303,15.247,3.375,1.534,7.792,-.324,55),
   vista('jardin','Jardín y columpios',-21.088,11.479,2.759,-23.13,5.562,.185,54),
   vista('cubierta','Desde Villa Tívoli',23.651,-23.25,28.021,-.97,.423,.461,52)
  ]:[
   vista('costado','Desde Villa Tívoli',18.776,-22.177,15.425,1.245,-4.055,.321,51),
   vista('cubierta','Vista de la azotea',-16.074,-19.292,36.76,0,0,.792,46)
  ]}
 if(foto){
  const rect=(u,U,v,V)=>[...p(u,v),...p(U,v),...p(U,V),...p(u,V)]
  q.solidos=[rect(-25.694,20.831,16.697,17.031),rect(-25.728,-25.432,2.039,16.848),rect(-25.671,-19.22,1.869,2.213)]
  q.altosSolidos=[3.235,3.066,3.235]
 }
 return q
}

const dron='https://blog.coninsa.co/sites/default/files/inline-images/CRH_Mapa%2520Sky96__Mesa%2520de%2520trabajo%25201-1.jpg'
export const rioParque64B=[
 destino('altos-parque','Altos del Parque',parque,178,13.54,38.39,altos,
  'https://www.airpaz.com/es/hotel/apartamento-altos-del-parque.1730035',
  'Miradores curvos, dos tonos, jardín, reja y juegos en tres fotos. Cubierta en la toma aérea. Distribución de los miradores, ubicación del columpio y alto aproximados.'),
 destino('valenti','Valenti · 64B',vecino,160,12.48,20.58,valenti,dron,
  'Asignación probable por la placa de la 64B y la planta. Azotea y dos lados visibles en el dron. Cuatro pisos según el registro de la dirección. Fachada de calle estimada.')
]
