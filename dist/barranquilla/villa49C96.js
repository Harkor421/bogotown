// Villa Santos. Plantas © colaboradores de OpenStreetMap, ODbL.
// Frente de Laura Patricia basado en foto, parcela probable.
// En las otras cuatro plantas se estiman los vanos y materiales.
// Fuentes y discrepancias de dirección en norte/villa49C96.md.
const {sin,cos,PI,atan2}=Math,h=12.48
const solares=[
 // x, z, orientación, ancho, punto inicial (u,v), punto en planta (u,v), muro, cerco
 [-3174.4,-927.6,-.445187,32.473,-2.417,21.636,0,-5.37,0xdec4a0,0x966d54],
 [-3203.6,-941.9,-.443938,22.825,.02,21.778,3.672,5.191,0xd6d1c7,0x938578],
 [-3278.4,-826.2,2.680396,15.491,-1.712,25.831,-1.595,3.393,0xd2d2cc,0x565e61],
 [-3353.7,-857.8,1.120807,25.728,-3.096,20.776,0,0,0xe0d3bc,0x9f7d63],
 [-3464,-906.5,-2.01475,21.29,-1.05,18.652,5.231,1.992,0xe2d9c7,0xa17d67]
]
const punto=([x,z,A],u,v)=>[x+u*cos(A)+v*sin(A),z-u*sin(A)+v*cos(A)]
const cal=0xeee7da,metal=0x353e41,aluminio=0xabb0ad,piso=0xbba993
const reflejos=[0x52636c,0x575b5d,0x384756,0x786d61,0x3d505b]
// Laura Patricia. Origen del alzado en el centro de la puerta.
// El panel está en la cara del antepecho, fuera de la piedra de fondo.
function acceso98(d,serie,hueco){
 const u=-3.096,v=5.978,piedra=0xab9f93,bronce=0xae946d,barro=0xb56b46
 const b=(x,y,z,w,l,f,c)=>d.caja(u+x,y,v+z,w,l,f,0,c,
  c===piedra||c===0x976e58||c===0x986e54?'lavado':undefined)
 // Paño de juntas claras y arco metálico con abanico sobre el paso.
 b(-.0765,1.973,-.16,3.685,3.166,.32,0x976e58)
 b(0,1.868,.032,1.324,2.429,.065,0x2a2423)
 for(const x of [-.62,.62])b(x,1.869,.087,.046,2.428,.061,bronce)
 for(const x of [-.48,.48])b(x,1.654,.084,.069,2.026,.068,bronce)
 for(const y of [1.68,2.642])b(0,y,.089,1.242,.053,.065,bronce)
 b(0,3.505,.412,3.983,.148,.879,cal)
 b(4.082,1.976,-.207,4.632,3.155,.189,0x986e54)
 hueco(u+4.952,v-.112,2.14,1.769,1.658,0x3e352e,3)
 b(0,3.247,.029,.446,.129,.056,bronce)
 if(d.detalle){
  for(const y of [1.592,2.648])for(const [x,w] of [[-1.296,1.245],[1.22,1.09]])b(x,y,.01,w,.023,.022,0xc1a28b)
  for(const x of [-.676,.676,1.619])b(x,2.05,.01,.021,2.74,.023,0xc1a28b)
  b(-.837,2.088,.047,.103,.174,.081,cal)
  b(-.837,2.121,.1,.072,.048,.027,metal)
  const arco=a=>[u+.533*cos(a),2.647+.405*sin(a),v+.12]
  for(let k=0;k<16;k++)d.viga(...arco(PI*k/16),...arco(PI*(k+1)/16),.016,bronce)
  for(const k of [1,2,3])d.viga(u,2.647,v+.12,...arco(k*PI/4),.014,bronce)
 }
 // A la izquierda del arco, terraza amarilla con jardinera y antepecho.
 b(-3.914,1.977,-.184,3.99,3.166,.246,0xe0ab58)
 hueco(u-3.053,v-.06,2.186,1.351,1.673,0x302928,3)
 b(-3.899,.677,.534,3.449,.531,1.363,piedra)
 b(-3.899,1.191,1.099,3.449,.521,.231,piedra)
 function baranda(x,y,z,w,n){
  b(x,y-.039,z,w+.061,.079,.186,cal)
  b(x,y+.65,z,w+.108,.088,.203,cal)
  if(d.detalle)for(let k=0;k<n;k++)d.balaustre(u+x+w*((k+.5)/n-.5),y,v+z,.149,.606,cal)
  else for(let j=0;j<6;j++)b(x+w*(j/5-.5),y+.303,z,.086,.607,.094,cal)
 }
 baranda(-3.899,1.451,1.099,3.449,14)
 // Tres pisos de terrazas. El antepecho con el nombre es más alto.
 for(let k=0;k<3;k++){
  const y=4.423+2.866*k,m=k?.426:.826
  for(const [x,w] of [[-.4345,2.577],[4.959,2.731]]){
   hueco(u+x,v-.306,y+.638,w-.179,2.116,k===0?0x55453b:0x514947,3)
   baranda(x,y,1.156,w,12)
  }
  for(const [x,w] of k?[[-.566,3.156],[4.924,3.04]]:[[2.15,8.588]]){
   b(x,y-m*.5,.454,w,m,1.592,piedra)
   b(x,y-m-.042,.451,w-.02,.084,1.566,cal)
  }
  b(-2.954,y+.223,.671,1.62,.196,2.058,piedra)
  b(-2.954,y-.127-m*.5,.671,1.62,m-.254,2.058,piedra)
  // Las dos ranuras descansan sobre un respaldo en sombra.
  b(-2.954,y-.064,.572,1.62,.408,1.862,0x514339)
  for(const x of [-3.577,-2.331])b(x,y-.066,1.598,.374,.409,.204,piedra)
  b(-2.954,y-.064,1.598,.909,.081,.204,piedra)
 }
 b(-4.191,7.913,.417,.854,8.953,1.49,0xad664d)
 b(.913,12.337,.506,11.062,.191,1.652,cal)
 // Ventanal de escalera con montantes oscuros y hojas de ventilación.
 for(const x of [.99,3.414])b(x,8.323,.486,.213,7.951,1.503,0x968b7d)
 for(let k=0;k<4;k++){
  const y=5.417+1.987*k
  d.cristalClaro(u+2.214,y,v+1.204,2.06,1.977,.092,k%2?0x536a95:0x465984)
  for(const x of [1.177,1.575,2.855,3.252])b(x,y,1.274,.038,1.986,.051,metal)
  b(2.214,y-.98,1.271,2.11,.041,.052,metal)
  b(2.214,y,1.271,2.11,.034,.052,metal)
  if(d.detalle&&k>0){
   const x=k===2?3.052:1.376
   b(x,y-.047,1.312,.355,.919,.036,0x383e46)
   for(const s of [-1,1])d.viga(u+x+s*.173,y-.507,v+1.344,u+x+s*.173,y+.433,v+1.612,.021,aluminio)
   b(x,y+.433,1.612,.395,.045,.045,aluminio)
   for(let j=0;j<6;j++)b(x,y-.43+j*.157,1.367+j*.044,.335,.159,.036,0x6b7894)
  }
 }
 d.panel(u-.435,4.007,v+1.264,0,2.149,.342,'villa-laura-patricia',g=>{
  g.font='italic 109px Georgia, serif'
  g.textBaseline='middle'
  g.textAlign='center'
  g.fillStyle='#594536'
  g.fillText('Laura Patricia',516,69,994)
  g.fillStyle='#e7d7bc'
  g.fillText('Laura Patricia',510,63,994)
 })
 // Acceso embaldosado y dos jardineras. El paso central queda libre.
 b(-.032,.379,.921,3.758,.55,1.907,0xd1bda9)
 b(-.032,.328,3.157,3.758,.49,2.563,0xb96b48)
 d.adoquin(u-.032,v+3.157,3.757,2.56,0xbd714d,.587,true)
 for(const [x,w] of [[-4.178,4.425],[2.51,1.223]]){
  b(x,.509,1.779,w,.853,1.058,barro)
  b(x,.969,1.779,w+.099,.089,1.156,piedra)
  b(x,1.019,1.779,w-.174,.058,.854,0x5d4534)
  for(let k=0;k<Math.round(w/.49);k++)d.mata(u+x-w*.5+.188+k*.489,1.043,v+1.779,.552+(k%3)*.112,k,0x546c31)
 }
 d.arbol(u-5.694,v+3.817,6.914)
 d.arbol(u+4.925,v+3.81,5.114,'palma')
 serie(u-7.248,v-.306,2.337)
 serie(u+7.328,v-.306,1.364,1.278,0,2)
}

function dibujar(d,i){
 const [x,z,A,,,,,,color,borde]=solares[i]
 const girar=(k=0)=>d.orientar(x,z,A+k*PI/2)
 const b=(u,y,v,w,l,f,c)=>d.caja(u,y,v,w,l,f,0,c)
 // Cada rectángulo llega a su propio borde de cubierta. Los huecos
 // entre las alas no se cierran con forjados ni cubiertas comunes.
 function bloque(a,c,g,f,t=color){
  const u=(a+c)/2,v=(g+f)/2,w=c-a,l=f-g
  b(u,5.546,v,w,13.292,l,t)
  b(u,12.316,v,w,.248,l,borde)
  b(u,12.46,v,w-.053,.04,l-.053,0xbcb8af)
 }
 function hueco(u,v,y,w,l,c,n=3){
  b(u,y,v+.024,w,l,.068,metal)
  b(u,y,v+.069,w-.074,l-.091,.046,c)
  if(!d.detalle)return
  d.perfiles(u,y,v+.118,w-.066,l-.092,.041,n,false,aluminio)
  if(y<2.7&&i!==2)d.cuadricula(u,y,v+.174,w-.043,l-.071,0x7b7870)
  else d.cristalClaro(u,y,v+.147,w-.11,l-.106,.04,0x7d8990)
  b(u,y-.5*l-.039,v+.091,w+.083,.078,.18,cal)
 }
 function serie(u,v,w,l=1.3,inicio=0,n=3){
  for(let j=inicio;j<4;j++){
   const y=1.979+3.019*j+(i===0?.161:0)
   hueco(u,v,y,w,l,reflejos[(Math.round(Math.abs(u)*4)+2*j+i)%5],n)
  }
 }
 function puerta(u,v,cota,w){
  b(u,cota+1.158,v+.027,w+.423,2.48,.093,borde)
  b(u,cota+1.122,v+.116,w,2.231,.099,metal)
  b(u,cota+1.146,v+.197,w-.138,2.017,.097,0x494344)
  d.perfiles(u,cota+1.146,v+.272,w-.19,1.976,.046,3,false,aluminio)
  b(u,cota+2.45,v+.527,w+.588,.139,1.111,cal)
  b(u,cota-.114,v+.375,w+.484,.229,.795,piso)
  if(d.detalle)b(u-.093,cota+1.163,v+.319,.047,.766,.065,cal)
 }
 function patio(u,v,w,f,y,c){
  b(u,y-.56,v,w,1.12,f,c)
  if(d.detalle)d.adoquin(u,v,w,f,c,y+.012,true)
 }
 girar()
 if(i===0){
  // La U abre a la 49C. En la consulta de Invías figura al menos
  // un garaje en semisótano. Posición del vado pendiente de imagen.
  bloque(-16.215,16.258,-11.383,.092)
  bloque(-16.215,-5.787,.092,11.404)
  bloque(6.088,16.258,.092,11.522)
  for(const [f,u] of [[11.404,-11.039],[11.522,11.167]]){
   for(const a of [-3.136,3.136])serie(u+a,f,1.693)
   serie(u,f,2.853,1.354,0,5)
   for(const y of [3.51,6.529,9.548])b(u,y,f+.091,9.982,.126,.227,cal)
  }
  serie(3.601,.092,2.167,1.373,1)
  serie(-1.682,.092,1.581,1.47,1)
  serie(-4.118,.092,1.454,1.47,1)
  puerta(3.601,.092,.45,1.772)
  b(-2.417,.562,.163,4.591,1.829,.151,0x2a2725)
  b(-2.417,1.544,.288,4.831,.18,.614,borde)
  for(let k=0;k<12;k++){
   const y=-.081+.029*k
   b(-2.417,y-.451,.837+k*1.39,4.217,.902,1.391,0x43403e+k*0x060606)
   for(const a of [-4.607,-.227])b(a,y-.1,.837+k*1.39,.153,.753,1.391,piso)
  }
  patio(3.068,7.873,5.61,14.193,.427,0xb5997c)
  for(const s of [-1,1]){
   girar(-s)
   for(const f of [2.318,5.82,9.153])serie(s*f,s===1?-6.088:-5.787,1.71)
   girar(s)
   for(const f of [-8.437,-3.358,2.814,7.696])serie(s*f,s===1?16.258:16.215,2.044)
  }
  girar(2)
  for(const u of [-13.353,-9.371,-5.17,-1.44,2.466,6.513,10.62,14.33])serie(u,11.383,1.947)
 }else if(i===1){
  // Mantener el entrante del testero derecho y las dos cotas de fondo.
  bloque(-11.505,-5.961,-5.585,4.228)
  bloque(-5.961,-1.217,-2.28,3.554)
  bloque(-8.861,-3.532,4.228,5.334)
  bloque(-5.961,-3.532,3.554,4.228)
  bloque(-1.217,1.564,-2.28,8.788)
  bloque(1.096,1.564,8.788,10.947)
  bloque(1.564,9.497,-10.943,10.947)
  bloque(9.497,11.32,-10.943,-1.406)
  bloque(9.497,11.32,2.196,10.947)
  for(const u of [3.582,8.578])serie(u,10.947,3.018,1.563,0,5)
  b(6.062,6.23,10.936,.527,12.231,.167,borde)
  serie(.02,8.788,1.23,1.764,1,2)
  puerta(.02,8.788,.253,1.353)
  for(const u of [-7.504,-4.927])serie(u,5.334,1.699)
  serie(-10.107,4.228,1.292)
  serie(-2.412,3.554,1.217,1.046,0,2)
  girar(1)
  for(const u of [-8.244,-4.277,3.977,7.787])serie(u,11.32,1.842)
  serie(-.322,9.497,1.33)
  girar(-1)
  for(const u of [-3.23,.991])serie(u,11.505,1.939)
  for(const u of [-8.471,-4.085])serie(u,-1.564,1.617)
  for(const u of [5.623,7.682])serie(u,1.217,1.049,1.235,0,2)
  girar(2)
  for(const u of [-8.731,-4.222])serie(u,10.943,2.072)
  serie(8.861,5.585,2.242)
  for(const u of [1.12,4.059])serie(u,2.28,1.512)
 }else if(i===2){
  // Placa comercial frente al retorno de la carrera 48.
  bloque(-7.737,7.754,-11.516,-2.356)
  bloque(-7.737,3.969,-2.356,11.556)
  for(const u of [-5.508,-1.712,2.079])serie(u,11.556,2.934,1.734,1,5)
  for(const u of [-5.508,2.079])hueco(u,11.556,1.424,2.948,2.282,0x495b62,3)
  puerta(-1.712,11.556,.135,2.237)
  for(const u of [-3.657,.193])b(u,6.322,11.673,.185,12.151,.289,borde)
  for(const y of [3.065,6.166,9.269])b(-1.882,y,11.778,11.658,.185,.513,borde)
  serie(5.853,-2.356,1.623)
  girar(1)
  for(const u of [-8.583,-4.627,-.383])serie(u,3.969,1.971)
  for(const u of [4.996,8.74])serie(u,7.754,1.724)
  girar(-1)
  for(const u of [-8.909,-3.336,1.142,5.328,8.59])serie(u,7.737,2.021)
  girar(2)
  for(const u of [-5.597,-1.486,2.412,5.648])serie(u,11.516,1.924)
 }else if(i===3){
  // El perfil [4,1] no proporciona anillos superiores. La planta
  // conserva el quiebre de 1,63 m en el frente de la calle 98.
  bloque(-12.87,5.189,-7.201,5.672)
  bloque(5.189,12.858,-7.201,7.302,0xd0b29a)
  serie(9.019,7.302,3.592,1.669,0,5)
  acceso98(d,serie,hueco)
  for(const s of [-1,1]){
   girar(s)
   for(const u of [-3.023,2.747])serie(u,s===1?12.858:12.87,2.399)
  }
  girar(2)
  for(const u of [-10.472,-6.069,-1.872,1.748,5.662,10.107])serie(u,7.201,1.787)
 }else{
  // Tajamares. El patio entra por la 99. La pared corta del
  // extremo derecho se orienta hacia la carrera 48.
  bloque(-10.623,-5.465,-5.802,5.814)
  bloque(-5.465,-5.112,-5.802,6.441)
  bloque(-5.112,-3.044,-6.511,6.441)
  bloque(-3.044,-1.981,-6.511,.56)
  bloque(-1.981,.893,-5.802,.56)
  bloque(.893,2.423,-5.802,6.441)
  bloque(2.423,5.447,-6.364,6.441)
  bloque(5.447,10.667,-5.802,5.907)
  serie(-8.103,5.814,2.581)
  serie(7.912,5.907,2.581)
  serie(-4.213,6.441,1.321,1.176,0,2)
  serie(3.151,6.441,2.655)
  serie(-1.05,.56,1.66,1.402,1)
  puerta(-1.05,.56,.207,1.517)
  patio(-1.05,3.952,3.613,5.22,.264,0xc1af9a)
  for(const s of [-1,1]){
   girar(-s)
   serie(s*3.549,s===1?-.893:-3.044,1.31)
   girar(s)
   for(const u of [-3.663,.021,3.488])serie(u,s===1?10.667:10.623,1.991)
  }
  girar(2)
  for(const u of [-8.084,-.131,7.679])serie(u,5.802,2.137)
  serie(-3.932,6.364,1.811)
  serie(3.612,6.511,1.811)
 }
 d.orientar()
}

function toma(i,vista,nombre,u,v,y,a,b,alto,campo){
 const o=solares[i],[x,z]=punto(o,u,v),[X,Z]=punto(o,a,b)
 return {vista,nombre,origen:o.slice(0,2),ojo:[x,y,z],rumbo:atan2(X-x,z-Z),
  inclinacion:atan2(y-alto,Math.hypot(x-X,z-Z)),campo}
}
function destino(i,id,n,dir,fuente,alcance,otra){
 const lot=solares[i],[X,Z,A,ancho,u,v,U,V]=lot,[x,z]=punto(lot,u,v)
 return {id:'villa-'+id,n,dir:dir+' · Villa Santos',x,z,a:-A,elevacion:-.194,radio:146,
  alturaJuego:h,pisosJuego:4,ocultar:[punto(lot,U,V)],
  edificio:{x:X,z:Z,h,ancho,nombre:n,encuadre:.52},
  perspectivas:[toma(i,'planta','Contorno y retiros',0,v,32.261,U,V,h-.87,64),otra],
  fuente,alcance:i===3?alcance:alcance+' Fachada sin foto. Alturas, accesos, acabados y vanos estimados.',
  dibujar(d){dibujar(d,i)}}
}
export const villa49C96=[
 destino(0,'linda-vista-2','Linda Vista 2','Carrera 49C #96A-16',
  'https://valortotal.com.co/edificio/barranquilla/carrera-49c-96a-16',
  'Nombre probable y cuatro pisos registrados. Garaje en semisótano documentado, vado aproximado.',
  toma(0,'patio','Apertura hacia la 49C',4.812,21.735,5.273,-2.417,.21,1.015,55)),
 destino(1,'escalonado-49c','Frente escalonado de la 49C','Carrera 49C entre 96A y 98',
  'https://www.openstreetmap.org/way/751615020',
  'La posición y la dirección del marcador Luisa María discrepan. Identidad pendiente.',
  toma(1,'escalones','Cuerpos a distinta profundidad',-12.149,19.355,9.179,-.18,8.72,5.926,55)),
 destino(2,'comercio-96a-65','Local del retorno de la 48','Carrera 48 #96A-65',
  'https://valortotal.com.co/propiedad/barranquilla/carrera-48-96a-65',
  'Uso comercial según la ficha. El área publicada no confirma cuatro plantas completas.',
  toma(2,'lateral','Entrante lateral',10.717,10.016,13.638,3.89,4.132,6.287,64)),
 destino(3,'saliente-98','Laura Patricia · ubicación probable','Calle 98 entre carreras 48 y 49C',
  'https://cdn2.infocasas.com.uy/repo/img/66e31bb17919c_infocdn__kx4j20qbqsmtr0bdxgrvruwbnrcm5iam9em6dzpxjpg.jpg',
  'Acceso, balaustres, jardín, nombre y franja acristalada según foto. Asociación de parcela probable, placa incierta. Costados, fondo y medidas estimados.',
  toma(3,'saliente','Quiebre del frente',-10.626,10.234,8.39,6.593,7.249,6.388,53)),
 destino(4,'tajamares-99','Tajamares de Villa Santos','Calle 99 #48-16',
  'https://www.mineducacion.gov.co/1780/articles-397373_pdf.pdf#page=4',
  'Nombre y dirección documentados. Asociación probable con la única planta compatible de cuatro pisos.',
  toma(4,'costado','Costado de la carrera 48',16.372,13.172,7.179,10.53,2.695,4.572,58))
]

const lote98=solares[3],[x98,z98]=punto(lote98,-3.096+2.003,5.978+5.685)
villa49C96[3].perspectivas.push({vista:'balcones',nombre:'Arco y balaustres',origen:lote98.slice(0,2),
 ojo:[x98,1.768,z98],rumbo:-lote98[2]-.60963,inclinacion:-.43598,campo:84.68})
