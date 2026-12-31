// Bio Banús, planta tercera. Sala y cocina del anuncio 1664423.
// Ubicación provisional en la cara hacia la 49C. Ver villaResidencias.md.
const x=10.08,y=7.238,z=-8.076,altura=2.749
const blanco=0xf4f2ea,roble=0xb4a284,perla=0xeae9e2,vidrio=0x709BA0,
 gris=0x9da4a6,acero=0x798483,oscuro=0x22292c,arena=0xded1b3,
 caliza=0xe3ded3,grafito=0x474541,aluminio=0xb9c0bc

export function vistasPiso3(punto){
 const toma=(vista,nombre,u,h,v,a,inclinacion,campo)=>{
  const [X,Z]=punto(x+u,z+v)
  return {vista,nombre,origen:[-3999,-1110.5],ojo:[X,y+h,Z],
   rumbo:a+.499,inclinacion,campo}
 }
 return [
  toma('sala','Piso 3 · sala de referencia',.45,1.1523,.3245,2.35821,.00655,72.219),
  toma('corredera','Piso 3 · ventanal',3.5797,1.1124,4.0306,-.6871,-.01134,72.063),
  toma('hacia-49c','Piso 3 · hacia la 49C',.5061,1.0094,4.3313,.75824,-.00469,68.524),
  toma('cocina','Piso 3 · cocina abierta',2.3435,1.4621,2.4108,-3.11036,.04768,73.159),
  toma('balcon-49c','Cubiertas · posición estimada',1.761,1.361,-.307,.179,.131,42)
 ]
}

// Mantener las caras originales de la torre salvo el vano, en el lado
// trasero. El vacío está confinado entre dos losas a la misma cota.
export function alaPiso3(d,b,piedra){
 const caja=(x0,x1,y0,y1,z0,z1)=>b((x0+x1)/2,(y0+y1)/2,(z0+z1)/2,x1-x0,y1-y0,z1-z0,piedra)
 const alto=y+altura
 caja(2.6,15.94,-2,y,-9.045,7.345)
 caja(2.6,15.94,alto,49.25,-9.045,7.345)
 caja(2.6,x,y,alto,-9.045,7.345)
 caja(x,15.94,y,alto,-1.139,7.345)
 b(6.87,y+1.49,-9.076,3.51,1.567,.106,oscuro)
 b(15.04,y+1.49,-9.076,1.062,1.567,.106,oscuro)
 const c=(u,h,v,w,l,f,t)=>b(x+u,y+h,z+v,w,l,f,t)
 const vara=(u,h,v,r,l,q,t,color)=>d.viga(x+u,y+h,z+v,x+r,y+l,z+q,t,color)
 const paño=(u,h,v,w,l,t)=>{if(d.detalle)d.cristalClaro(x+u,y+h,z+v,w,l,.014,t)}
 // Dos puertas visibles al fondo del pasillo. No se reconstruyen
 // dormitorios ni la distribución de las habitaciones que quedan fuera.
 // Los dos ejes de ventana y el centro de la cortina se dan desde
 // el centro de la losa. La baranda está 93,8 cm detrás de las hojas.
 if(d.detalle)d.superficie(x+2.927,y+.012,z+3.474,'Sala de Bio Banús · porcelanato',T=>({
  geometria:new T.PlaneGeometry(5.854,6.948).rotateX(-Math.PI*.5),
  vanosEsquina:[[5.854,6.948],[-1.165,-.016,.388,0],[-2.373,.087,1.057,2.633],'corredera']
 }))
 d.planta('banus-sala-3',x,y,z,0,1,a=>{
  if(!d.detalle)a(2.927,.006,3.474,5.854,.012,6.95,caliza)
  a(2.927,altura-.012,3.474,5.854,.024,6.95,blanco)
  a(.018,1.367,2.407,.036,2.734,4.843,blanco)
  a(.199,1.367,4.802,.433,2.734,.054,blanco)
  a(.405,1.367,5.839,.036,2.734,2.087,perla)
  a(4.579,1.367,.835,.062,2.734,2.981,blanco)
  a(5.201,1.367,2.87,1.283,2.734,.094,blanco)
  a(5.816,1.367,3,.087,2.734,7.93,blanco)
  a(5.208,1.367,5.9,.079,2.734,1.924,perla)
  a(4.57,1.367,5.575,.065,2.734,2.721,perla)
  a(4.874,1.367,4.257,.567,2.734,.08,blanco)
  a(3.06,1.367,6.902,5.378,2.734,.068,blanco)
  for(const [u,w] of [[.256,.509],[4.903,1.738]])a(u,1.365,-.467,w,2.73,1.008,blanco)
  a(5.014,1.058,2.923,.8,2.114,.045,roble)
  a(5.011,1.051,2.95,.727,2.045,.035,0x746956)
  a(4.873,1.064,4.193,.621,2.106,.049,grafito)
  a(4.872,1.04,4.157,.551,2.023,.032,0xb2c4bc)
  a(4.842,1.055,4.027,.075,2.11,.456,roble)
  a(4.801,1.02,4.035,.047,2.025,.394,0x7c8b7e)
  a(4.704,2.135,4.171,.305,.085,.075,roble)
  if(!d.detalle)return
  for(const [u,h,v,w] of [[0,.075,2.417,4.778],[4.543,.075,1.464,2.892],[.398,.075,5.808,2.019]])
   a(u+.038*(u===0?1:-.2),h,v,.024,.127,w,0xbfb7a6)
  for(const [v,h,u] of [[1.236,1.097,0],[1.044,1.097,0],[1.245,.293,0],[1.056,.293,0],
    [2.998,.293,0],[.289,.296,0],[2.416,.294,4.548],[2.291,.294,4.548]]){
   a(u||.037,h,v,.021,.077,.125,gris)
   a(u?u-.013:.051,h,v,.022,.046,.088,oscuro)
  }
 })
 // Balcón y correderas. Los cristales se omiten a resolución media
 // para dejar abierto el campo hacia las cubiertas vecinas.
 for(const u of [.527,1.762,2.911,4.011])c(u,1.359,.004,.054,2.703,.064,aluminio)
 for(const h of [.058,2.685])c(2.269,h,0,3.509,.081,.105,aluminio)
 paño(2.267,1.359,-.017,3.441,2.565,0xadbdb9)
 c(2.27,.036,-.46,3.517,.072,.901,0xadb5ad)
 c(2.27,.132,-.908,3.537,.176,.084,acero)
 c(2.27,1.137,-.938,3.521,.045,.053,oscuro)
 paño(2.27,.665,-.935,3.501,.919,vidrio)
 c(2.268,.672,-.939,.013,.936,.022,gris)
 for(let i=0;i<(d.detalle?20:6);i++){
  const p=i/(d.detalle?19:5),l=2.644+.055*Math.cos(i*8)
  c(2.839+p*.953,2.695-l*.5,.146+.026*Math.cos(Math.PI*i),d.detalle?.073:.151,l,.064,
   i%2?0xc9b998:0xddcfb3)
 }
 c(.32,1.092,.046,.083,.114,.054,grafito)
 c(.197,1.092,.046,.083,.114,.054,grafito)
 c(2.272,2.68,.122,4.123,.045,.06,gris)
 cocina(d,c,vara)
}

function cocina(d,c,vara){
 // Mesón, cubierta de cocción, lavaplatos, campana y refrigerador.
 c(3.077,.07,4.657,2.816,.133,.737,aluminio)
 c(3.077,.473,4.632,2.923,.712,.785,roble)
 c(3.077,.851,4.628,3.157,.052,.942,arena)
 c(2.122,.882,4.659,.614,.021,.452,acero)
 c(2.122,.895,4.659,.513,.014,.368,0x44565b)
 c(3.004,.887,4.611,.694,.018,.491,oscuro)
 c(3.004,2.272,4.529,.31,.952,.266,acero)
 c(3.004,2.272,4.39,.251,.95,.018,aluminio)
 c(3.004,1.778,4.529,.853,.043,.546,0x384045)
 c(3.004,1.809,4.529,.548,.081,.444,gris)
 c(3.004,1.728,4.525,.448,.054,.385,grafito)
 c(1.424,1.366,6.533,.086,2.721,.615,perla)
 c(1.989,.446,6.522,1.095,.875,.639,roble)
 c(1.982,.896,6.497,1.079,.042,.681,gris)
 c(2.011,1.273,6.802,1.042,.371,.067,acero)
 c(2.011,1.275,6.753,.051,.388,.054,blanco)
 c(2.011,1.78,6.535,1.055,.605,.6,perla)
 c(2.011,1.658,6.213,1.018,.217,.051,0xb0bcb7)
 c(3.032,.954,6.399,.822,1.86,.836,oscuro)
 c(3.032,1.514,5.94,.807,.67,.092,acero)
 c(3.032,.589,5.94,.807,1.111,.092,0x4a5351)
 c(3.946,1.053,6.474,.841,2.088,.763,roble)
 c(3.976,1.037,6.067,.689,.647,.079,grafito)
 c(3.976,.974,6.016,.514,.361,.045,0x172126)
 c(.923,1.073,6.803,.942,2.125,.105,0x292820)
 c(.926,2.397,6.594,.899,.31,.347,perla)
 c(.926,2.273,6.416,.851,.061,.023,grafito)
 c(.503,1.057,6.31,.057,2.128,.951,0x785934)
 c(.558,1.084,5.988,.082,.202,.05,gris)
 if(!d.detalle)return
 for(let i=0;i<24;i++)c(1.68+.121*i,.485,4.235,.014,.713,.013,i%4?0xc0ae94:0xa4937a)
 for(const u of [2.854,3.161])for(const v of [4.477,4.729]){
  c(u,.901,v,.215,.016,.187,gris)
  c(u,.921,v,.175,.029,.154,oscuro)
 }
 for(const v of [4.502,4.617,4.736])c(2.699,.915,v,.029,.031,.039,aluminio)
 for(const u of [2.635,3.427])c(u,.987,5.867,.025,.354,.051,aluminio)
 vara(2.123,.902,4.847,2.123,1.183,4.847,.016,acero)
 for(let i=0;i<9;i++){
  const t=i*Math.PI/9,q=t+Math.PI/9
  vara(2.123,1.184+.112*Math.sin(t),4.738+.11*Math.cos(t),
   2.123,1.184+.112*Math.sin(q),4.738+.11*Math.cos(q),.013,acero)
 }
 // Luz de dos curvas suspendida frente a la barra.
 for(const [u,v] of [[2.868,1.213],[4.835,3.125],[2.912,5.489],[0.957,5.659],[3.107,2.772],[1.936,2.319],[0.815,1.79]]){
  d.tronco(x+u,y+2.719,z+v,.079,.075,.014,0xcac9be)
  d.tronco(x+u,y+2.711,z+v,.06,.061,.007,0xfff9df)
 }
 c(.835,2.715,3.192,.173,.021,.124,acero)
 const aro=t=>[.835+.361*Math.cos(t),2.092+.094*Math.sin(2*t),3.192+.259*Math.sin(2*t)]
 for(let j=0;j<32;j++){
  const p=aro(j*Math.PI/16)
  vara(...p,...aro((j+1)*Math.PI/16),.014,0xfff1cd)
  if(!(j%8))vara(...p,.835,2.708,3.192,.0036,acero)
 }
}
