// Dos alzados de la 56 leídos desde la acera y desde la torre 1 de Duville.
// Plantas © colaboradores de OpenStreetMap, ODbL.
// Correspondencias y reservas en source/barranquilla/norte/rioLinea56.md.
const {atan2,cos,sin}=Math
const malbec=[-1399.7,-943.4,-.426],lalique=[-1431.9,-953.6,-.426]
const foto='https://www.holcim.com.co/sites/colombia/files/images/IDS-2012-Holcim.pdf#page=45'
const barro=0xb45739,azul=0x496874,lino=0xe7dec9,crema=0xe2c6a1,cafe=0x82432f,
 cal=0xeae9e5,nube=0xdedad8,blanco=0xf1efe8,gris=0x9a9996,aluminio=0xb8bbba,
 menta=0x78a6a1,verde=0x528481,humo=0x394957,hierro=0x373537,sombra=0x262932,
 oliva=0x506734,hoja=0x698944
const punto=([x,z,a],u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]

function taller(d,o){
 d.orientar(...o)
 const c=(x,y,z,w,h,f,t,a=0)=>d.caja(x,y,z,w,h,f,a,t)
 function vano(x,y,z,w,h,t,n=3,s=1,marco=aluminio){
  c(x,y,z,w,h,.099,marco)
  c(x,y,z+s*.049,w-.122,h-.134,.058,t)
  if(!d.detalle)return
  d.cristalClaro(x,y,z+s*.09,w-.118,h-.119,.031,t)
  d.perfiles(x,y,z+s*.126,w-.117,h-.12,.056,n,false,marco)
  c(x,y+h*.269,z+s*.121,w-.085,.046,.049,marco)
  c(x,y-h*.5,z+s*.049,w+.08,.079,.207,marco)
 }
 function petos(w,f,h,t){
  c(0,h+.023,0,w-.119,.086,f-.12,gris)
  for(const s of [-1,1]){
   c(s*(w-.13)*.5,h+.179,0,.134,.369,f,t)
   c(0,h+.181,s*(f-.13)*.5,w-.23,.363,.134,t)
  }
 }
 function jardin(x,z,w,y){
  c(x,y-.615,z,w,1.184,1.216,nube)
  c(x,y-.026,z,w+.071,.104,1.247,cal)
  const n=Math.ceil(w/1.11)
  for(let i=0;i<n;i++){
   const u=x+w*((i+.5)/n-.5)
   d.esfera(u,y+.315,z,.738,.434,.591,i%2?hoja:oliva)
   if(d.detalle){
    d.mata(u,y+.339,z+.244,.652+.115*cos(x-i),i+x,0x789541)
    d.racimo(u,y+.684,z+.195,.324,i-x,0xb04a64)
   }
  }
 }
 function ingreso(x,z,w,y){
  vano(x,y+1.359,z,w,2.738,humo)
  d.cieloRaso(x,y+2.851,z+.813,w+.576,.199,1.885,cal)
  if(d.detalle)for(const s of [-1,1])
   c(x+s*.156,y+1.175,z+.217,.049,.963,.06,aluminio)
 }
 return {c,vano,petos,jardin,ingreso}
}

function edificioMalbec(d){
 const {c,vano,petos,jardin,ingreso}=taller(d,malbec)
 // Z positivo mira a la carrera. La foto de Holcim enseña el testero +X.
 const alto=68.75
 c(0,alto/2-.53,-.904,15.56,alto+1.06,20.746,barro)
 c(5.035,alto/2-.48,10.38,5.49,alto+.96,1.837,barro)
 c(-7.36,alto/2-.59,10.246,.838,alto+1.18,1.691,cafe)
 c(1.739,alto/2+.27,10.407,.532,alto-.54,2.002,barro)
 c(-5.473,alto/2+.33,9.523,2.934,alto-.66,.147,cafe)
 c(-.963,alto/2,-11.343,3.428,alto,.481,0xab5138)
 petos(15.56,22.58,alto,barro)
 c(-.114,alto+1.537,-2.79,5.83,3.164,6.034,barro)
 c(-.11,alto+3.197,-2.79,6.08,.204,6.273,cafe)
 // Cada planta tiene una fila asimétrica de cuatro huecos en el muro largo.
 for(let i=0;i<20;i++){
  const y=4.15+i*3.23,t=i%4===1?azul:humo
  c(7.797,y+1.554,-.937,.087,1.902,1.134,0x61392d)
  c(7.853,y+1.536,-.937,.05,1.693,.963,i%6?sombra:humo)
  for(const [z,w,h] of [[.483,.769,.427],[-2.484,.877,.826],[-5.21,.895,.816]]){
   c(7.795,y+2.256-h*.49,z,.096,h,w,cafe)
   c(7.849,y+2.256-h*.49,z,.052,h-.092,w-.102,t)
   if(d.detalle)c(7.886,y+2.244-h,z,.099,.074,w+.148,crema)
  }
  if(d.detalle){
   c(7.914,y+.554,-.94,.254,.113,1.318,cafe)
   c(7.905,y+1.349,-.94,.097,.071,1.057,hierro)
   for(let j=-1;j<=1;j++)c(7.899,y+.973,-.94+.288*j,.06,.756,.039,hierro)
  }
  // Vacío de los balcones y columna de ventanas en el extremo de la foto.
  c(-2.638,y,10.39,8.857,.278,2.147,crema)
  c(-2.638,y+.032,11.479,8.953,.35,.122,i<2?lino:crema)
  vano(-1.103,y+1.46,9.492,4.994,2.683,t,5,1,hierro)
  vano(-5.439,y+1.628,9.618,2.104,1.683,azul,2,1,hierro)
  c(-2.639,y+1.178,11.289,8.508,.089,.081,hierro)
  d.cristalClaro(-2.64,y+.668,11.27,8.483,.968,.059,humo)
  if(d.detalle){
   d.perfiles(-2.629,y+.654,11.328,8.445,1.001,.068,5,false,hierro)
   d.cieloRaso(-2.619,y+3.056,10.417,8.224,.074,1.873,lino)
   if(i%6===1){
    c(-5.817,y+.485,10.68,.577,.646,.608,0x8e614b)
    d.esfera(-5.817,y+1.047,10.68,.575,.458,.433,oliva)
   }
  }
  const abierta=i===11||i>=16
  c(4.912,y+.224,11.323,5.338,.553,.131,abierta?crema:lino)
  vano(4.956,y+1.736,11.323,4.923,abierta?2.571:2.028,abierta?sombra:(i%5===1?menta:azul),5,1,abierta?cafe:aluminio)
  for(const s of [-1,1]){
   vano(4.243*s,y+1.646,-11.296,3.821,1.698,t,3,-1,cafe)
   c(-7.789,y+1.769,s*4.977,.083,1.117,1.43,humo)
  }
  vano(-.946,y+1.581,-11.603,1.329,1.583,humo,2,-1,cafe)
 }
 c(-2.432,alto-.126,10.486,9.29,.258,2.036,crema)
 if(d.detalle)for(let j=0;j<122;j++)
  c(-7.355,4.435+j*.527,11.149,.813,.126,.172,0xd8a277)
 ingreso(-2.897,9.722,3.953,.661)
 vano(5.06,2.06,11.357,4.492,2.472,humo)
 d.adoquin(-3.022,15.255,3.966,10.86,0xad8c79)
 d.adoquin(4.328,16.159,5.427,8.987,0xababa2)
 // Cancela blanca, pilares y murete de piezas de terracota al pie de las palmas.
 for(const [x,w] of [[-7.66,4.902],[.753,4.33],[6.795,7.17]]){
  c(x,.401,17.712,w,1.043,.302,cal)
  c(x,2.736,17.712,w,.125,.214,blanco)
  for(const s of [-1,1])c(x+s*(w-.184)*.5,1.495,17.712,.231,2.775,.381,cal)
  d.verja(x,1.82,17.712,w-.267,1.852,.074,0,cal)
 }
 c(3.631,2.923,17.618,13.374,.318,.803,cal)
 for(let i=0;i<4;i++)for(let j=0;j<3;j++)
  c(-6.345+i*.591,1.054+j*.494,18.052,.583,.485,.469,
   [cafe,barro,0x9c472e,0xc86b36][(2*i+3*j)%4])
 jardin(.312,16.253,3.66,.993)
 jardin(-7.31,16.18,2.619,1.218)
 for(const [x,z,h] of [[-7.04,14.6,7.645],[-8.876,16.641,6.335],[1.387,15.813,8.01],[8.463,15.046,6.986]])
  d.arbol(x,z,h,'palma')
 d.orientar()
}

function edificioLalique(d){
 const {c,vano,petos,jardin,ingreso}=taller(d,lalique)
 const alto=68.64
 c(0,alto/2-.554,-.475,15.461,alto+1.108,15.253,cal)
 c(-4.808,alto/2-.567,7.635,5.842,alto+1.134,1.108,nube)
 c(7.451,alto/2-.517,7.768,.576,alto+1.034,1.512,blanco)
 c(1.867,alto/2,-8.325,4.618,alto,.566,nube)
 c(-5.938,alto/2,-8.278,1.472,alto,.432,blanco)
 petos(15.482,16.222,alto,cal)
 c(1.633,alto+1.094,-2.81,5.537,2.343,5.116,nube)
 c(1.632,alto+2.322,-2.823,5.763,.154,5.379,blanco)
 // Alzado de vidrio suave. Cinco paños cortos describen la curva que se
 // distingue detrás de Malbec. Las juntas finas solo se ven desde cerca.
 const borde=x=>8.32+1.009*(1-((x-2.741)/4.53)**2)
 for(let j=0;j<5;j++){
  const l=-1.789+j*1.812,r=l+1.812,x=(l+r)/2,z=(borde(l)+borde(r))/2
  const a=atan2(borde(l)-borde(r),1.812),w=1.812/cos(a)
  c(x-.052*sin(a),alto/2+2.034,z-.052*cos(a),w+.057,alto-4.068,.212,blanco,a)
  for(let i=0;i<21;i++){
   const y=3.96+i*3.08
   const t=(i+j)%9===3?verde:(i+j)%13===2?0x9db8af:menta
   c(x+.092*sin(a),y+1.604,z+.092*cos(a),w-.055,1.991,.107,t,a)
   if(d.detalle){
    d.cristalClaro(x+.166*sin(a),y+1.614,z+.166*cos(a),w-.063,1.963,.053,t,a)
    c(x+.193*sin(a),y+2.153,z+.193*cos(a),w-.025,.049,.067,aluminio,a)
    c(x+.119*sin(a),y+.603,z+.119*cos(a),w+.032,.097,.212,blanco,a)
    c(l+.139*sin(a),y+1.607,borde(l)+.139*cos(a),.093,2.015,.142,aluminio,a)
   }
  }
  for(let i=0;i<=21;i++)
   c(x-.385*sin(a),3.96+i*3.08,z-.385*cos(a),w+.06,.239,1.017,blanco,a)
 }
 for(let i=0;i<21;i++){
  const y=3.96+i*3.08,t=i%6===1?azul:humo
  // Desde Duville se ven huecos agrupados a un lado y una franja estrecha al otro.
  vano(1.891,y+1.555,-8.642,3.074,1.704,t,3,-1,nube)
  vano(5.58,y+1.673,-8.143,1.56,1.436,i%4?humo:azul,2,-1)
  vano(-4.035,y+1.681,-8.133,1.53,1.376,t,2,-1,cal)
  c(1.87,y+.537,-8.697,4.546,.34,.207,blanco)
  vano(-4.648,y+1.612,8.219,3.628,1.985,i%4?menta:verde,3,1,cal)
  for(const s of [-1,1]){
   c(7.75*s,y+1.742,-3.585,.097,1.29,1.721,t)
   if(d.detalle){
    c(7.833*s,y+1.742,-3.585,.047,1.304,.049,aluminio)
    c(7.792*s,y+1.033,-3.585,.22,.129,1.869,blanco)
   }
  }
 }
 for(const [x,z,w,h] of [[-1.784,8.238,.476,65.129],[7.129,8.112,.446,65.369]])
  c(x,alto-h*.5,z,w,h,1.157,blanco)
 ingreso(1.275,7.216,4.263,.819)
 vano(-4.649,2.17,8.224,3.871,2.624,verde)
 vano(5.431,2.169,7.221,2.924,2.624,verde)
 d.adoquin(1.359,12.086,4.318,9.711,0xc7c4ba)
 for(const [x,w] of [[-5.251,7.733],[6.745,5.572]]){
  c(x,1.464,14.359,w,2.337,.361,cal)
  c(x,2.66,14.359,w+.125,.126,.498,nube)
  jardin(x,15.165,w-.268,1.329)
 }
 for(const [x,z,h] of [[-7.111,12.657,6.885],[-3.324,12.819,7.756],[5.479,12.759,6.48]])
  d.arbol(x,z,h,'palma')
 d.orientar()
}

function destino(o,id,n,dir,ancho,h,pisosJuego,alto,dibujar,calle,vistas,alcance){
 const [X,Z]=o,[u,v,i,j,elevacion]=calle,[x,z]=punto(o,u,v),[a,b]=punto(o,i,j)
 return {id:'riomar-'+id,n,dir:dir+' · Riomar',
  x,z,a:atan2(a-x,z-b),elevacion,radio:166,ocultar:[[X,Z]],fuente:foto,alcance,
  edificio:{x:X,z:Z,h,ancho,nombre:n,encuadre:.465},
  alturaJuego:h,pisosJuego,alto,dibujar,
  perspectivas:vistas.map(([vista,nombre,u,v,h,i,j,inclinacion,campo])=>{
   const [X1,Z1]=punto(o,u,v),[X2,Z2]=punto(o,i,j)
   return {vista,nombre,origen:[X,Z],ojo:[X1,h,Z1],rumbo:atan2(X2-X1,Z1-Z2),inclinacion,campo}
  })}
}

export const rioLinea56=[
 destino(malbec,'malbec','Edificio Malbec','Carrera 56 #82-88',15.56,68.75,21,72.05,edificioMalbec,
  [12.41,25.729,-1.091,10.779,-.331],[
   ['muro','Testero de ladrillo',29.51,15.221,24.725,6.692,-1.332,-.202,57],
   ['torre','Torre y vecina blanca',41.61,21.22,3.46,-1.917,5.121,-.48,77],
   ['acera','Palmas y cerramiento',-2.735,24.931,2.643,-2.889,13.318,-.056,59]
  ],'La foto de Holcim permite contar veinte filas de vanos en el testero. Balcones y cerramiento visibles en parte. Altura y fondo estimados.'),
 destino(lalique,'lalique','Edificio Lalique','Carrera 56 #82-104',15.46,68.64,22,71.04,edificioLalique,
  [3.825,21.961,1.934,8.53,-.353],[
   ['curva','Vidrio de la esquina',13.178,21.639,31.471,1.769,8.016,-.102,48],
   ['fondo','Alzado hacia la 57',-5.798,-34.143,32.628,.847,-8.047,-.09,66],
   ['acceso','Antepuerta y jardín',1.548,19.356,2.75,1.284,7.216,-.137,61]
  ],'Se ven parte del paño curvo detrás de Malbec y las ventanas posteriores desde Duville. Asignación por secuencia y placa. Frente restante y acceso estimados.')
]
