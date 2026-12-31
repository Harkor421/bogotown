// Carrera 58 entre calles 85 y 86, sus fondos y las esquinas de la 59.
// Huellas de © colaboradores de OpenStreetMap. Ver rioEsquina58.md.
import {cota} from './terreno.js'
import {destinoPlanta} from './plantasNorte.js'

const {cos,sin,hypot,atan2}=Math
const tiza=0xf1f0eb,perfil=0x353639,marfil=0xdedacf,gris=0x797f82,
 vidrio=0x4c656a,piedra=0xb6aa93,cedro=0x805132,aluminio=0xb9bbbc,ocre=0xc7966e
const patio='https://inmuebles.mlsbarranquilla.com/listing/Barranquilla-AT/CARRERA-58-85-216/23wu4?locale=es_CO'

export function viviendaDeRiomar(q,id,n,dir,nota,calle,planta,detalle){
 const {x,z,p,h,frentePropio:j}=q
 const [a,b]=p[j],[k,l]=p[(j+1)%p.length]
 const w=hypot(k-a,l-b),g=atan2(b-l,k-a),C=cos(g),S=sin(g)
 const m=a*C-b*S,r=a*S+b*C
 const punto=(u,v)=>[x+a+C*u+S*v,z+b-S*u+C*v]
 const [salida,frente,zAcera,alto]=calle
 const llegada=punto(salida,zAcera)
 const [X,Z]=punto(frente,.106)
 const [U,V]=punto(planta[0],planta[2])
 const fuente=detalle===costado?patio:q.fuente||'https://www.openstreetmap.org/way/'+q.osm
 const t=destinoPlanta({...q,ancho:w},'riomar-'+id,n,dir+' · Riomar',fuente,nota,
  llegada,[X,Z],[U,planta[1],V])
 t.pisosJuego=q.pisos
 t.edificio.h=t.alturaJuego=q.altura||h
 t.elevacion=atan2(cota(...llegada)+1.65-cota(x,z)-alto,hypot(t.x-X,t.z-Z))
 t.perspectivas[0].inclinacion=atan2(planta[1]-t.alturaJuego*.766,hypot(U-x,V-z))
 if(detalle===costado){
  // Mismo punto de observación que la vista piscina de la casa de las aletas.
  const [o,s]=[-1765.5458,-1353.5465],[a,b]=punto(-3.21,-18.531)
  t.perspectivas.push({vista:'costado',nombre:'Sobre el muro vecino',origen:[-1773.8,-1341.4],
   ojo:[o,1.565,s],rumbo:atan2(a-o,s-b),inclinacion:-.203,campo:34})
 }
 if(q.interior){
  t.ocultar=[punto(...q.interior)]
  // La planta en L de la 57 tiene su centro del inventario fuera del contorno.
  const [i,j]=t.ocultar[0],v=t.perspectivas[0]
  v.rumbo=atan2(i-U,V-j)
  v.inclinacion=atan2(planta[1]-t.alturaJuego*.865,hypot(U-i,V-j))
 }
 if(q.vuelo){
  // Misma línea visual del dron a menor distancia, sin atravesar la torre.
  // Los últimos seis valores son la mira local, fracción, campo y número de foto.
  const [D,E,F,u,y,v,f,campo,foto]=q.vuelo
  const [i,j]=punto(u,v),dx=(D-i)*f,dz=(E-j)*f,dy=(F-cota(x,z)-y)*f
  t.perspectivas.push({vista:'vuelo',nombre:'Desde Arte 57 · toma '+foto,
   ojo:[i+dx,dy+y,j+dz],origen:[x,z],rumbo:atan2(-dx,dz),
   inclinacion:atan2(dy,hypot(dx,dz)),campo})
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
  detalle({d,c,w,m,r,punto,puerta,alero,ventana:vidrioFrente,jardin,persiana,suelo})
  d.orientar()
 }}
}


// La cara lateral asoma sobre el muro de la piscina. La carpintería y los
// paramentos que miran a la vía quedan como estimación independiente.
function costado({d,c,m,r,ventana,alero,puerta,persiana,jardin}){
 c(-2.994,3.03,-12.411,.245,6.076,14.653,tiza)
 c(-3.212,5.96,-12.407,.732,.17,14.813,piedra)
 c(-2.941,3.126,-12.41,.276,.178,14.535,marfil)
 for(const z of [-17.898,-15.875,-10.081,-7.934]){
  c(-3.139,4.475,z,.065,1.453,1.491,perfil)
  c(-3.181,4.47,z,.05,1.291,1.351,0x52645a)
  if(d.detalle){
   c(-3.225,4.46,z,.047,1.33,.052,aluminio)
   c(-3.224,3.753,z,.216,.112,1.659,marfil)
  }
 }
 d.tejado(m+3.268,6.089,r-12.433,13.514,.954,14.964,0xc79976)
 c(3.244,6.069,-19.827,13.295,.109,.289,0xad795c)
 c(-3.389,6.108,-12.483,.268,.152,14.88,0x996344)
 persiana(2.463,4.484,marfil)
 puerta(5.981,1.519)
 ventana(9.286,1.796,3.029)
 for(const x of [2.647,8.666])ventana(x,4.622,3.867,1.624)
 alero(5.834,3.011,11.554,1.102)
 jardin(9.217,3.771,.979)
}

function doble({d,c,w,m,r,puerta,ventana,alero,persiana,jardin}){
 persiana(2.482,4.292,0x958779)
 puerta(6.432,1.692)
 alero(w/2,3.057,w,1.165)
 ventana(2.503,4.591,3.594,1.438)
 ventana(6.395,4.716,1.662)
 // Frente paralelo en el segundo retranqueo.
 c(-6.382,3.071,-4.552,12.431,.225,1.792,tiza)
 c(-6.474,2.964,-3.688,12.312,.158,.1,cedro)
 for(const x of [-12.018,-7.613,-1.621]){
  c(x,1.403,-3.972,.244,3.11,.242,tiza)
  c(x,.265,-3.969,.352,1.051,.353,piedra)
 }
 for(const x of [-10.21,-5.329])jardin(x,3.848,-2.671)
 if(d.detalle)for(let k=0;k<8;k++)d.adoquin(m-1.279,r-3.209+.976*k,1.474,.902,piedra)
}

function ancha({c,w,puerta,alero,ventana,jardin,persiana}){
 persiana(3.565,5.416,0xebebe8)
 puerta(8.413,1.986)
 for(const x of [13.098,18.91]){
  ventana(x,1.67,4.237,1.628,0x3b585f)
  jardin(x,4.54,.918)
 }
 alero(11.273,3.013,w-.25,1.474)
 for(const x of [4.513,12.646,19.132])ventana(x,4.412,5.189,1.619)
 c(11.333,6.103,-12.602,w-.489,.231,24.755,0xd4d3cc)
 c(4.597,6.448,-4.293,8.318,.662,2.982,0x999c99)
 c(4.625,6.821,-4.323,8.457,.128,3.172,marfil)
}

function angosta({d,c,w,m,r,puerta,alero,ventana,jardin,persiana}){
 persiana(7.76,4.036,0xac9887)
 puerta(2.002,1.522)
 alero(3.774,3.162,7.224,1.627)
 ventana(4.124,1.841,1.399)
 ventana(8.721,4.727,2.024,1.238)
 ventana(3.881,4.663,5.425,2.438)
 c(3.811,3.783,1.576,7.342,.912,.163,tiza)
 c(3.811,4.274,1.57,7.413,.097,.202,0x9a775c)
 for(const x of [.226,7.391])c(x,3.79,.771,.149,.949,1.548,tiza)
 d.tejado(m+w*.5,6.245,r-14.44,w-.075,1.05,16.788,0xc77c55)
 jardin(4.331,1.591,1.803)
}

function palmeras({d,c,w,m,r,puerta,alero,ventana,jardin,persiana}){
 persiana(2.603,4.609,marfil)
 puerta(6.409,1.524,0x7c4934)
 alero(5.035,3.025,w,1.216)
 ventana(8.75,1.887,1.749,1.428)
 jardin(8.592,2.128,1.251)
 ventana(2.811,4.741,3.529,1.441)
 ventana(7.619,4.741,2.854,1.454)
 c(5.065,6.202,.438,10.232,.147,1.185,tiza)
 d.tejado(m+5.045,6.259,r-3.591,10.258,.926,8.962,0xc08361)
 if(d.detalle){
  c(5.071,6.187,1.034,10.245,.194,.128,0x9d6042)
  for(let i=0;i<38;i++)c(.167+i*.264,6.257,1.099,.118,.112,.18,0xd5946d)
 }
}

function crujia({d,c,m,r,punto,puerta,ventana,jardin,alero}){
 puerta(12.354,2.262)
 for(const x of [2.593,7.636]){
  ventana(x,1.597,3.901,1.964,0x4b514a)
  jardin(x,3.872,2.673)
 }
 for(const x of [2.729,7.912,12.454,17.628])ventana(x,4.732,3.404,1.497)
 c(17.622,1.527,.062,4.36,3.135,.208,marfil)
 alero(7.639,3.138,14.986,2.034,0xb68468)
 for(const x of [.425,5.271,10.035,14.792])c(x,1.39,1.756,.254,3.382,.241,tiza)
 // El vuelo de Arte 57 muestra el costado de paños blancos y el remate plano.
 c(10.11,6.248,-12.206,20.52,.167,24.618,tiza)
 c(5.101,6.25,-27.562,9.641,.166,7.192,tiza)
 c(10.09,6.317,-12.212,19.832,.054,23.923,0xd6d7d4)
 c(5.113,6.312,-27.64,9.036,.06,6.476,0xdadbd8)
 c(.211,4.658,-22.533,.537,3.171,16.929,tiza)
 for(const z of [-25.081,-26.838,-28.595]){
  c(-.076,4.763,z,.135,1.082,.949,0xb6b6b3)
  c(-.155,4.75,z,.058,.943,.844,0x7b8986)
  if(d.detalle)c(-.199,4.763,z,.041,.95,.062,tiza)
 }
 // Galería sombreada en el extremo. Se estima dónde comienza el voladizo.
 c(-.044,4.581,-20.244,.293,2.824,6.538,0x465152)
 c(-.513,6.103,-20.274,3.289,.322,8.779,tiza)
 c(-1.744,4.631,-17.431,.175,2.957,.183,perfil)
 c(-.716,3.202,-20.283,2.451,.159,8.263,marfil)
 c(.363,4.512,-16.021,.502,3.149,.436,tiza)
 for(const z of [-3.767,-7.715,-11.663]){
  c(.029,1.576,z,.128,1.529,2.464,vidrio)
  c(.028,4.592,z,.128,1.418,2.467,vidrio)
 }
 for(const x of [1.817,4.989,8.16])c(x,6.552,-24.079,.873,.426,1.218,marfil)
 if(d.detalle)for(let k=0;k<6;k++)d.adoquin(m+12.476,r+1.115+k*.958,2.814,.92,piedra)
 d.orientar()
 for(const [a,b,h] of [[-2.823,-28.836,8.718],[-2.303,-30.322,8.003]])d.arbol(...punto(a,b),h,'palma')
}

function anexo({c,w,alero,puerta,ventana}){
 puerta(1.124,1.121,gris)
 ventana(3.614,2.337,2.338,.523,0x689398)
 alero(w/2,3.211,w+.117,.475)
 c(w/2,3.364,-2.86,w+.111,.133,5.901,0xd3d4d3)
}

function estrecha({d,c,w,m,r,ventana,puerta,jardin,alero,persiana}){
 puerta(3.449,1.745)
 persiana(7.483,4.637,0x6d6761)
 ventana(1.398,1.781,1.335)
 ventana(2.549,4.557,3.264,1.85)
 ventana(7.749,4.706,3.772,1.579)
 alero(w*.5,3.046,w,1.104)
 jardin(1.157,1.892,.826)
 c(4.674,3.117,.219,.417,6.235,.556,ocre,'lajas')
 if(d.detalle)for(let k=0;k<8;k++)d.adoquin(m+3.427,r+1.016+k*.76,1.99,.732,piedra)
}

function profunda({d,c,w,m,r,ventana,puerta,jardin,alero}){
 puerta(4.769,1.852)
 for(const x of [2.068,7.602,10.539])ventana(x,1.652,2.28,1.652)
 alero(6.166,3.052,12.201,1.724)
 for(const x of [3.216,9.269])ventana(x,4.641,4.69,1.497,0x416674)
 for(const x of [.391,5.939,12.028])c(x,1.407,1.486,.283,3.155,.283,marfil)
 jardin(8.969,5.436,2.722)
 jardin(1.918,3.136,2.722)
 if(!d.detalle)return
 for(let k=0;k<13;k++)d.adoquin(m+4.731,r+1.101+1.144*k,1.811,1.083,marfil)
 for(let k=0;k<4;k++)jardin(11.791,1.108,4.365+1.824*k)
}

function patios({c,d,m,r,ventana,persiana,puerta,alero,jardin}){
 puerta(1.652,1.489)
 ventana(4.216,1.768,2.377)
 persiana(7.951,4.281,marfil)
 alero(2.995,3.077,5.804,1.906)
 ventana(3.369,4.707,4.153,1.482)
 ventana(8.268,4.65,2.68,1.461)
 c(2.826,3.675,1.746,5.721,1.002,.172,tiza)
 c(2.826,4.208,1.746,5.805,.106,.21,aluminio)
 jardin(4.36,2.715,1.886)
 if(d.detalle)d.adoquin(m+8.031,r+4.938,4.382,9.227,piedra)
}

function esquina({c,d,m,r,w,puerta,ventana,jardin,alero}){
 ventana(2.591,1.791,3.734)
 puerta(6.011,1.872)
 ventana(9.641,1.791,3.864)
 ventana(2.641,4.562,3.372,1.906)
 ventana(9.436,4.562,3.804,1.906)
 for(let j=0;j<4;j++)c(5.346+.419*j,4.577,.16,.17,2.82,.41,piedra,'lavado')
 alero(w*.5,3.095,w+.046,1.381)
 jardin(9.613,4.423,1.405)
 jardin(2.439,4.12,1.398)
 if(d.detalle)d.adoquin(m+5.971,r+2.61,2.206,4.89,marfil)
}

export const rioEsquina58=[
 viviendaDeRiomar({osm:674912679,x:-1759.1,z:-1328.3,h:6,filas:2,pisos:0,frentePropio:6,t:0xf1eee6,medianeras:[3],
  p:[[6.2,4],[4.8,2.8],[10.6,-4],[0.8,-12.2],[-8.7,-1],[-6.4,0.9],[-9.7,4.8],[-0.9,12.3]]},
  '58-200','Casa del patio vecino','Carrera 58 cerca de 85-200',
  'Desde la piscina contigua asoman un muro alto blanco y su alero. Asociación probable por el costado. Frente y altura estimados.',
  [3.664,4.771,16.74,2.219],[-14.75,21,6],costado),
 viviendaDeRiomar({osm:674912677,x:-1790.5,z:-1357.7,h:6.24,filas:2,pisos:2,frentePropio:16,t:0xe8ded1,
  p:[[16.4,-0.5],[9.8,-6],[17.5,-15.2],[6.6,-24.3],[0.6,-17.2],[-0.7,-18.2],[-8.1,-9.4],[-7.4,-8.8],[-9.5,-6.3],[-7.3,-4.5],[-10.2,-1.1],[-7.6,1.1],[-10.1,4.1],[-12.7,1.9],[-17.8,8],[-8.1,16],[-11.5,20.1],[-5.2,25.3]]},
  '58-234','Esquina de los retiros','Carrera 58 con calle 86',
  'Contorno escalonado de dos pisos. Placas próximas en ambas calles, sin separación de predios confirmada. Frentes estimados.',
  [-4.814,2.737,8.152,2.182],[-30,35,6],doble),
 viviendaDeRiomar({osm:674912680,x:-1742.7,z:-1310.7,h:6,filas:2,pisos:0,frentePropio:2,t:0xe8e5da,
  p:[[16.8,-2.9],[-0.9,-16.9],[-16.7,2.9],[1,16.9]]},
  '58-180','Casa del frente ancho','Carrera 58 cerca de 85-180',
  'Planta ancha de 22,6 m. Una placa cae frente al tramo izquierdo y otra más allá del testero derecho. Frente y altura estimados.',
  [4.718,8.923,11.452,2.581],[-13.2,27,9],ancha),
 viviendaDeRiomar({osm:674912681,x:-1721.7,z:-1294.3,h:6.24,filas:2,pisos:2,frentePropio:3,t:0xe3dace,
  p:[[-2.8,12.3],[11.2,-6],[2.8,-12.4],[-11.2,6]]},
  '58-entre','Casa de la terraza angosta','Carrera 58 entre 85-162 y 85-126',
  'Dos plantas en la huella. La vista frontal del dron de Arte 57 muestra tejados entre copas, sin una asignación inequívoca.',
  [2.619,4.53,10.972,2.175],[21,24,11],angosta),
 viviendaDeRiomar({osm:674912682,x:-1706.4,z:-1289.2,h:6.24,filas:2,pisos:2,frentePropio:2,t:0xe9e6de,
  p:[[12.5,-8.4],[4.4,-14.4],[-12.6,8.3],[-4.5,14.3]]},
  '58-126','Casa detrás de las palmeras','Carrera 58 cerca de 85-126',
  'Dos plantas, primer cuerpo angosto junto al frente turquesa. Se estima el tejado según el sector, la copa oculta la fachada.',
  [7.827,4.301,12.266,2.415],[-10,22,12],palmeras),
 viviendaDeRiomar({osm:674912671,x:-1797.9,z:-1284.4,h:6.24,filas:2,pisos:2,frentePropio:3,t:0xecebe6,medianeras:[2],
  fuente:'https://ddes.co/proyecto-arte57/',vuelo:[-1727.96,-1135.218,98.038,-.115,5.381,-25.137,.22,32,3],
  p:[[-5.3,7.2],[-9.5,12.3],[-2.2,18.3],[17.6,-5.6],[2.1,-18.2],[-13.4,0.5]]},
  '58-197','Casa de la crujía larga','Carrera 58 cerca de 85-197',
  'Dos niveles. Remate blanco, alero y costado probable en tres tomas del dron. El paño de calle y los accesos siguen estimados.',
  [9.473,10.927,9.625,2.188],[-11,32,13],crujia),
 viviendaDeRiomar({osm:675452136,x:-1792.1,z:-1304.7,h:3.33,filas:1,pisos:0,frentePropio:2,t:0xf2e9d9,
  p:[[-4,0.6],[0.3,4],[4,-0.5],[-0.2,-4]]},
  '58-anexo','Cuerpo bajo de la carrera 58','Carrera 58 cerca de 85-197',
  'Pieza de planta casi cuadrada junto al andén. Uso y relación con el inmueble posterior sin precisar. Alzado provisional.',
  [3.443,2.478,5.687,1.546],[11,12,6.387],anexo),
 viviendaDeRiomar({osm:674912674,x:-1723.8,z:-1345.8,h:6.24,filas:2,pisos:2,frentePropio:1,t:0xe6e1d7,
  p:[[-3.5,15.1],[12.4,-9.3],[3.5,-15],[-12.3,9.4]]},
  '59-167','Casa estrecha de la carrera 59','Carrera 59 cerca de 85-167',
  'Dos niveles, frente de 10,6 metros y fondo de 29. Se conserva la alineación, sin foto de las aberturas.',
  [5.823,4.264,9.94,2.561],[-8,23,14],estrecha),
 viviendaDeRiomar({osm:674912673,x:-1714.8,z:-1328.2,h:6,filas:2,pisos:0,frentePropio:1,t:0xf0eae1,
  p:[[-1.3,12.1],[11.3,-4.8],[1.2,-12.2],[-11.4,4.7]]},
  '59-151','Casa del retiro profundo','Carrera 59 cerca de 85-151',
  'Huella retirada 25 metros del eje vial. Altura y distribución del frente por comprobar.',
  [6.73,7.626,21.742,2.77],[24,21,12],profunda),
 viviendaDeRiomar({osm:674912676,x:-1757.8,z:-1368.4,h:6,filas:2,pisos:0,frentePropio:1,t:0xefece5,
  p:[[-3.7,13.4],[12.1,-7],[3.8,-13.4],[-12.1,7]]},
  '59-205','Casa junto a los patios','Carrera 59 cerca de 85-205',
  'Planta de 10,5 metros de frente al otro lado de los patios de la 58. Altura y alzado estimados.',
  [2.806,4.447,15.973,2.71],[21,23,14],patios),
 viviendaDeRiomar({osm:675005949,x:-1795.7,z:-1422.6,h:6.24,filas:2,pisos:2,frentePropio:2,t:0xeee8de,
  p:[[-0.8,-10.2],[-9.7,0.1],[0.7,10.1],[9.1,1.5]]},
  '86-esquina-59','Esquina de la calle 86','Calle 86 con carrera 59',
  'Dos pisos en planta. La placa 86-17 de la carrera 59 queda fuera del contorno. Los accesos y acabados se estiman.',
  [4.621,6.152,9.236,2.617],[-7.4,19,8],esquina)
]
