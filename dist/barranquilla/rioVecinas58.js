// Dos frentes de la calle 91 vistos desde la misma cuadra. Las imágenes
// de referencia, el límite del barrio y las hipótesis están en rioVecinas58.md.
const {sin,cos,PI}=Math
const marfil=0xf3eede, piedra=0xd7c59d, claro=0xefdcb1, acero=0xbec1b9,
      sombra=0x333c41, humo=0x465760, celeste=0x6896b6, hueso=0xe7dcc2
const fuente='https://saesas.gov.co/transparencia-y-acceso-a-la-informacion-publica/5-tramites-y-servicios/arriendos/arrendamientos/apt-42a-fmi-040-105129'

function piezas(d){
 const c=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
 // Los extremos de cada prisma se miden sobre los quiebres de la planta.
 function ala(x0,x1,z0,z1,h,t){
  const w=x1-x0,f=z1-z0,x=(x0+x1)/2,z=(z0+z1)/2
  c(x,(h-1.1)/2,z,w,h+1.1,f,t)
  c(x,h-.052,z+f*.5+.026,w-.013,.104,.058,marfil)
 }
 function vano(x,y,z,w,h,n,t=humo,m=marfil){
  c(x,y,z,w,h,.108,t)
  if(!d.detalle)return
  for(let j=0;j<=n;j++)c(x+w*(j/n-.5),y,z+.064,.043,h,.032,m)
  for(const s of [-1,1])c(x,y+s*h*.5,z+.066,w+.076,.058,.044,m)
  c(x,y-h*.5-.042,z+.117,w+.093,.086,.252,hueso)
 }
 return {c,ala,vano}
}

function marbella(d){
 const {c,ala,vano}=piezas(d)
 const X=-1874.1,Z=-1770.7,A=.7588,H=13.33
 d.orientar(X,Z,A)
 // El frente se quiebra a catorce metros del centro. La calle no es paralela.
 ala(-29.34,-14.18,-3.24,11.73,H,0xe4c98d)
 ala(-14.18,29.65,-1.03,9.86,H,0xe8d4a6)
 ala(-24.02,-18.89,-6.23,-3.24,H,0xe3ca97)
 ala(-18.89,-13.36,-4.68,-3.24,H,claro)
 ala(-.42,5.51,-2.99,-1.03,H,claro)
 ala(15.18,26.07,-6.39,-1.03,H,claro)
 ala(17.82,28.29,-12.03,-6.39,H,0xe1cc9e)
 for(const [x,w,z] of [[-21.76,15.16,11.73],[7.735,43.83,9.86]]){
  c(x,H-.172,z+.073,w,.273,.211,0xc5d0ce)
  c(x,.297,z+.137,w,1.738,.288,0xccae7a)
 }
 // La hilera de la derecha se ve oblicuamente en la foto de DVP.
 // Las tres ventanas completas y la cuarta baranda sirven de escala.
 // En el extremo opuesto se prolonga solo la familia de vanos de la SAE.
 function mirador(u,z,piso,w=2.603){
  const y=.97+piso*3.12
  c(u,y+1.317,z+.028,w,2.633,.113,0x505051)
  c(u,y-.086,z+.248,w+.105,.158,.51,piedra)
  c(u,y+.829,z+.135,w,.182,.263,0xe6dfd2)
  c(u,y+.773,z+.395,w,.063,.079,acero)
  if(!d.detalle)return
  d.perfiles(u,y+.36,z+.386,w,.767,.052,22,false,acero)
  d.perfiles(u,y+1.761,z+.121,w,1.563,.049,3,false,0xb3aba1)
  if(piso<2)d.perfiles(u,y+1.808,z+.258,w,1.616,.034,22,false,0x656765)
  c(u,y+.971,z+.259,w+.032,.097,.515,hueso)
  for(const k of [-1,1])c(u+k*(w/2-.031),y+1.324,z+.223,.088,2.664,.489,claro)
 }
 for(const [x,z] of [[-25.27,11.73],[-17.926,11.73],[-10.72,9.86],[-3.644,9.86],[16.62,9.86]]){
  for(let j=0;j<4;j++)mirador(x,z,j)
  c(x,.592,z+.178,5.907,.361,.332,0x574d42)
 }
 // Entrantes claros de cada costado del paso alto.
 for(const [u,z] of [[-22.06,11.73],[-7.461,9.86],[1.052,9.86],[9.472,9.86]]){
  const alto=u>0?1:0
  for(let j=alto;j<4;j++){
   const y=3.12*j+.811
   c(u,y+.475,z+.321,3.553,.996,.616,piedra)
   c(u,y+.536,z+.645,3.132,.729,.046,0xcac7bf)
   c(u,y+1.811,z+.15,3.186,1.505,.151,sombra)
   c(u,y+1.003,z+.442,3.283,.146,.957,marfil)
   if(d.detalle){
    d.perfiles(u,y+1.763,z+.761,3.023,1.477,.05,22,false,0x999b9b)
    d.perfiles(u,y+1.802,z+.259,3.079,1.528,.065,3,false,acero)
   }
   for(const k of [-1,1])c(u+k*1.603,y+1.747,z+.351,.205,1.492,.773,claro)
  }
  if(u>0){
   c(u,2.343,z+.124,2.864,1.419,.129,humo)
   if(d.detalle)d.perfiles(u,2.373,z+.216,2.878,1.443,.043,3,false,marfil)
  }
 }
 for(const x of [4.784,6.663]){
  for(let j=1;j<=3;j++){
   const y=3.12*j+1.197
   c(x,y+.198,10.01,1.175,.391,.184,0x535350)
   if(d.detalle)d.perfiles(x,y+.213,10.154,1.165,.429,.053,5,false,acero)
  }
 }
 for(const [x,w] of [[-13.803,.53],[-5.42,.53],[2.913,.55],[12.11,.589]]){
  c(x,6.561,10.018,w,13.191,.491,0xe0c288)
 }
 // Abertura estrecha, pared de servicio y zócalo de parqueaderos.
 c(21.376,7.832,9.921,2.688,10.754,.131,0x483e31)
 for(const k of [-1,1])c(21.376+k*1.419,7.827,10.062,.197,10.855,.433,0xceb88d)
 for(let j=0;j<4;j++){
  const y=1.515+3.12*j
  if(j){
   c(21.003,y-1.363,10.076,1.911,.119,.367,0xb6a076)
   c(21.04,y-.524,10.161,1.93,.067,.076,acero)
   if(d.detalle)d.perfiles(21.04,y-.903,10.14,1.856,.755,.055,22,false,acero)
   c(28.932,y-.067,9.958,1.342,.756,.169,marfil)
   c(28.932,y-.077,10.068,1.217,.567,.109,sombra)
   if(d.detalle)d.perfiles(28.932,y-.08,10.15,1.264,.574,.056,5,false,acero)
  }
 }
 c(24.036,.488,9.948,7.495,2.542,.152,0x2c2b28)
 c(24.041,.363,10.134,1.034,2.798,.338,0xa99f8a)
 c(24.633,2.091,10.281,8.786,.663,.899,0xbca777)
 for(const x of [21.977,26.013]){
  c(x,.507,10.113,2.849,2.217,.064,sombra)
  if(d.detalle)d.perfiles(x,.521,10.189,2.821,2.243,.067,22,false,0x84817b)
 }
 // La vista oblicua de la SAE da el testero opuesto.
 for(let j=0;j<4;j++)for(const s of [-1,1]){
  const x=s>0?29.706:-29.401
  for(const z of [1.9,6.52]){
   const y=1.938+j*3.12
   d.caja(x,y,z,2.057,1.544,.134,PI/2,humo)
   if(!d.detalle)continue
   for(const i of [-1,0,1])c(x+s*.082,y,z+1.014*i,.041,1.64,.048,marfil)
   c(x+s*.091,y-.809,z,.28,.117,2.234,hueso)
  }
 }
 // Jardín aterrazado y placa en el tramo en que se abre el retiro.
 const tierra=0x9a8154
 for(const [x,z,w,f,t] of [[-6.49,12.11,13.35,3.396,.63],[2.219,13.43,4.011,6.021,.305],[13.13,13.53,7.03,6.236,.102],[17.848,13.426,2.093,6.022,-.162]]){
  c(x,t-.602,z,w,1.194,f,tierra)
  c(x,t,z,w,.073,f,0x91934f)
  c(x,t-.386,z+f*.5,w,.978,.213,0xb79360)
  c(x,t+.12,z+f*.5,w+.045,.087,.263,0xd9be8f)
 }
 for(const [x,z,y,w] of [[-8,12.86,.64,4.5],[1.9,13.93,.329,3.051],[13.1,13.57,.135,5.97],[18.122,14.33,-.172,1.17]]){
  for(let k=0;k<(d.detalle?14:3);k++){
   const u=x+w*(k/(d.detalle?13:2)-.5)
   d.esfera(u,y+.216+.094*sin(k),z+.179*cos(k),d.detalle ? .921 : 1.86,.66+.172*cos(4*k),.689,k%3?0x5b7932:0x849547)
  }
 }
 // En la foto de A Construir se lee 64-41 en el canto del dintel.
 for(let i=0;i<7;i++)c(6.111,.871-.179*i,13.184+.19*i,3.263,.215,5.421+.357*i,0xd0b990)
 c(6.075,2.123,10.106,2.765,2.368,.21,0x33322f)
 if(d.detalle)d.perfiles(6.075,2.118,10.287,2.747,2.312,.063,22,false,0x747679)
 for(const x of [4.449,7.687]){
  c(x,1.653,10.939,.507,3.272,1.898,claro)
  c(x,.632,14.262,.227,.856,4.799,piedra)
 }
 c(6.047,3.178,11.737,4.073,.572,3.639,claro)
 c(6.047,3.469,11.665,4.117,.086,3.832,0xaba89d)
 c(6.792,2.875,12.714,.284,.066,.244,0xffedd9)
 d.panel(6.043,3.181,13.568,0,1.017,.291,'marbella-placa',g=>{
  g.textAlign='center'
  g.fillStyle='#393836'
  g.font='bold 113px sans-serif'
  g.fillText('64-41',512,112,986)
 })
 d.adoquin(6.111,17.481,3.281,1.266,0xb7a993)
 c(12.704,.756,15.659,4.98,1.487,.391,0xf3ead2)
 d.panel(12.704,.797,15.876,0,4.461,.781,'marbella-91',g=>{
  g.textAlign='center';g.fillStyle='#443d36';g.font='bold 61px sans-serif'
  g.fillText('UNIDAD RESIDENCIAL',512,55,989)
  g.font='bold 67px sans-serif';g.fillText('M A R B E L L A',512,119,773)
 })
 d.orientar()
 for(const [u,v,h] of [[-10.49,12.35,5.33],[.32,14.69,5.93],[17.79,15.45,5.32],[28.942,14.279,7.12]]){
  d.arbol(X+u*cos(A)+v*sin(A),Z-u*sin(A)+v*cos(A),h,'arbol')
 }
}

function trebol(d){
 const {c,ala,vano}=piezas(d)
 const X=-1823.4,Z=-1754,A=-2.053,H=12.48
 d.orientar(X,Z,A)
 // Se conservan el recodo del lado norte y la separación entre los vecinos.
 ala(-14.51,-4.49,-4.28,2.08,H,claro)
 ala(-4.49,3.93,-9.78,3.06,H,0xe7d5ae)
 ala(3.93,13.32,-7.29,-.33,H,claro)
 ala(-1.58,5.98,3.06,7.39,H,0xe9d6ab)
 ala(-1.58,11.49,7.39,14.04,H,claro)
 c(8.791,5.968,3.53,5.395,13.008,7.516,0xf0deb4)
 c(8.78,H-.088,3.541,5.449,.176,7.559,marfil)
 c(8.758,6.111,7.345,5.419,12.341,.137,hueso)
 // Banda azul y vanos de servicio sobre el costado que da a la portería.
 c(11.554,6.08,8.589,.168,12.57,1.419,celeste)
 c(11.55,H-.113,7.059,.159,.187,14.08,marfil)
 for(let i=0;i<4;i++){
  const y=1.754+i*3.025
  for(const [u,z,w] of [[-11.35,2.121,3.17],[-6.75,2.121,2.31],[1.538,14.082,3.323],[8.206,14.082,3.343]]){
   vano(u,y,z,w,1.534,3,i%2?0x435460:0x395062,marfil)
  }
  for(const z of [4.29,11.88]){
   c(11.535,y,z,.081,.903,.681,sombra)
   if(d.detalle)for(let j=0;j<3;j++)c(11.6,y-.305+.225*j,z,.087,.068,.81,acero)
  }
  if(d.detalle)for(const t of [-1,1]){
   d.caja(-14.559,y,-1.072+t*1.597,1.582,1.376,.146,PI/2,humo)
   c(-14.665,y,-1.072+t*1.597,.048,1.39,.055,acero)
  }
 }
 c(5.067,6.024,14.103,1.41,12.547,.171,celeste)
 // El dintel sobresale del vidrio. La posición a lo largo del paso es estimada.
 const u=15.393
 c(u,.442,12.814,7.492,2.077,6.35,hueso)
 c(u,2.645,11.634,7.238,2.472,4.411,0x414a47)
 c(u,2.705,13.94,4.584,2.466,.098,0x283939)
 for(const s of [-1,1]){
  c(u+s*2.412,2.651,14.12,.401,2.538,1.044,0xd6bd92)
  c(u+s*2.976,2.118,13.928,.706,1.571,.135,0xf7eed7)
  c(u+s*3.014,3.366,13.917,.817,.899,.134,0x506465)
 }
 c(u,3.967,13.439,7.533,.194,5.886,0xf7f4eb)
 c(u,4.64,13.691,7.523,1.199,5.316,celeste)
 c(u,5.263,13.712,7.638,.073,5.433,0x476d83)
 c(u,4.481,16.358,7.472,.023,.033,0x486f90)
 d.panel(u,4.605,16.393,0,2.681,.695,'trebol-64-58',g=>{
  g.textAlign='center'
  for(const k of [1,0]){
   g.fillStyle=k?'#304654':'#eed9a7'
   g.font='bold 66px serif';g.fillText('E L  T R E B O L',512+5*k,66+4*k,962)
   g.font='bold 43px sans-serif';g.fillText('64-58',512+4*k,117+3*k,394)
  }
 })
 c(u,1.497,14.997,5.952,.175,2.121,marfil)
 for(let i=0;i<5;i++)c(u,1.374-i*.152,16.184+i*.367,5.827,.181,.372,i%2?hueso:marfil)
 if(d.detalle){
  for(const x of [-1.787,.004,1.812])d.tronco(u+x,3.854,15.591,.143,.143,.033,0xfff0cc)
  for(const x of [-2.197,-.863,.859,2.193])c(u+x,2.641,14.009,.026,2.358,.028,0x849792)
  for(let i=0;i<5;i++)c(u,1.431-.152*i,16.371+i*.367,5.829,.024,.019,0xb7aa90)
  for(const s of [-1,1]){
   c(u+s*.193,2.622,14.071,.039,.678,.08,acero)
   c(u+s*.193,2.624,14.127,.051,.695,.055,marfil)
   // Costuras del mármol y barandas de tubo a ambos lados de las gradas.
   const x=u+2.71*s
   for(const [z,b] of [[14.682,1.58],[15.952,1.58],[16.948,1.077],[17.887,.781]])c(x,b+.438,z,.061,.882,.068,acero)
   for(const h of [.212,.522,.874]){
    d.viga(x,1.58+h,14.291,x,1.58+h,15.952,.035,acero)
    d.viga(x,1.58+h,15.952,x,.771+h,17.978,.035,acero)
   }
  }
 }
 d.adoquin(u,22.417,5.795,9.057,0xb5a991)
 d.orientar()
}

function tomaMarbella(vista,nombre,x,y,z,a,inclinacion,h,f){
 const A=.7588
 return {vista,nombre,origen:[-1874.1,-1770.7],
  ojo:[-1874.1+x*cos(A)+z*sin(A),y,-1770.7-x*sin(A)+z*cos(A)],
  rumbo:a-A,inclinacion,campo:360/PI*Math.atan(h/(2*f))}
}

export const rioVecinas58=[
 {id:'riomar-marbella-91',alturaJuego:13.33,pisosJuego:4,n:'Unidad Residencial Marbella',dir:'Calle 91 #64-41 · Altos de Riomar',
  x:-1849.495,z:-1763.62,a:-.831,elevacion:-.104,radio:146,
  alto:1.88,solidos:[[-1856.048,-1766.506,-1852.434,-1769.933,-1852.166,-1769.65,-1855.78,-1766.223]],
  ocultar:[[-1874.1,-1770.7]],dibujar:marbella,
  perspectivas:[
   tomaMarbella('obra','Cuarta baranda',-.153,14.775,42.577,.7676,.5054,600,740.298),
   tomaMarbella('placa','Dintel de la 91',5.083,2.113,22.932,.10216,-.11297,480,416)
  ],alcance:'Placa 64-41, paños escalonados, jardín y rejas en tres fotos. Cuarta fila parcial. Altura, extremo occidental y fondo estimados.',
  edificio:{x:-1874.1,z:-1770.7,h:13.33,ancho:58.99,encuadre:.487,nombre:'Unidad Residencial Marbella'},fuente},
 {id:'riomar-trebol-91',pisosJuego:4,n:'Edificio El Trébol',dir:'Calle 91 #64-58 · Frente a Altos de Riomar',
  x:-1855.783,z:-1758.548,a:2.339,elevacion:-.166,radio:144,
  // La base de la portería cae al lado de la planta registrada. Se bloquea solo ese rectángulo adicional.
  alto:4.65,solidos:[[-1837.341,-1748.151,-1840.815,-1741.513,-1846.441,-1744.458,-1842.967,-1751.096]],
  ocultar:[[-1825,-1755.5]],dibujar:trebol,alcance:'Placa, vidrio, pilares, gradas y pasamanos según foto. Ubicación del portal dentro del predio y pisos superiores aproximados',
  edificio:{x:-1825,z:-1755.5,h:12.48,ancho:27.83,encuadre:.536,nombre:'Edificio El Trébol'},fuente}
]
