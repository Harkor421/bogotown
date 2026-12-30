// Villa Santos · los dos lados de la calle 98 al llegar a la 51B.
// Plantas © colaboradores de OpenStreetMap. Referencias en villaEsquinas98.md.
import {cota} from './terreno.js'
const {PI,cos,sin,tan,atan2}=Math
const blanco=0xf3efe7,estucado=0xdfd5ca,crema=0xebdfd7,piedra=0xb6aaa0,
 aluminio=0xc8cbca,hierro=0x302e2e,espejo=0x587585,oscuro=0x344753

// Los dos ejes Z locales salen a la 51B. La 98 queda a la derecha de Essencell
// y a la izquierda de la tienda. Cada antejardín sigue su propia pendiente.
function esquina(id,n,dir,fuente,alcance,[X,Z,A],ancho,h,[u,v,i,j,elevacion],dibujar){
 const C=cos(A),S=sin(A),mundo=(x,z)=>[X+x*C+z*S,Z-x*S+z*C]
 const [x,z]=mundo(u,v),[a,b]=mundo(i,j)
 return {id:'villa-'+id,n,dir,fuente,alcance,x,z,a:atan2(a-x,z-b),elevacion,
  radio:118,ocultar:[[X,Z]],alturaJuego:h,pisosJuego:2,
  edificio:{x:X,z:Z,h,ancho,encuadre:.54,nombre:n},
  dibujar(d){
   const y=cota(X,Z),suelo=(u,v)=>cota(...mundo(u,v))-y
   const arbol=(u,v,h,t)=>{d.orientar(...mundo(u,v));d.arbol(0,0,h,t);d.orientar(X,Z,A)}
   d.orientar(X,Z,A)
   dibujar(d,(u,h,v,w,k,f,c,t=0)=>d.caja(u,h,v,w,k,f,t,c),suelo,arbol)
   d.orientar()
  }}
}

function letrasClinica(g){
 g.textAlign='center'
 g.font='bold 105px Georgia,serif';g.fillStyle='#555457'
 g.fillText('ESSENCELL',515,91,999)
 g.fillStyle='#dbdedd';g.fillText('ESSENCELL',511,86,999)
 g.font='bold 22px Arial';g.fillStyle='#545358'
 g.fillText('CENTRO REGENERATIVO CELULAR',530,121,849)
}

function essencell(d,b,suelo,arbol){
 b(-1.64,3.3,-.115,6.77,9.06,12.59,crema)
 b(3.195,3.3,-1.244,3.022,9.06,10.332,crema)
 b(-1.615,7.859,-.115,6.836,.139,12.73,blanco)
 b(3.165,7.859,-1.244,3.26,.139,10.43,blanco)
 // Esquina de cristal de doble altura entre las dos fachadas.
 const px=1.685,pz=3.848,r=2.82,m=d.detalle?14:6,paso=PI/(2*m)
 d.tronco(px,3.28,pz,2.46,2.46,8.85,estucado)
 for(let i=0;i<m;i++){
  const t=paso*(i+.5),u=px+r*sin(t),v=pz+r*cos(t),w=2*r*tan(paso/2)
  const segmento=(y,h,f,c,o=0)=>b(u+o*sin(t),y,v+o*cos(t),w*(1+o/r)+.012,h,f,c,t)
  segmento(-.147,2.17,.73,crema)
  segmento(4.034,6.326,.142,i<m*.5?oscuro:espejo)
  segmento(7.655,1.128,.48,crema)
  segmento(8.248,.143,.55,blanco)
  if(!d.detalle)continue
  segmento(4.122,.021,.041,0x29373c,.079)
  if(i%2===0)b(px+(r+.091)*sin(i*paso),4.023,pz+(r+.091)*cos(i*paso),.027,6.225,.055,0x475257,i*paso)
 }
 // Cuerpo saliente curvo suspendido sobre la entrada de la calle 98.
 const rz=-2.694,radio=1.991,k=d.detalle?18:8,dt=PI/k
 d.tronco(4.684,6.123,rz,1.794,1.794,4.155,crema)
 for(let i=0;i<k;i++){
  const t=dt*(i+.5),w=2*radio*tan(dt*.5)
  function arco(y,h,f,c,o=0){
   b(4.684+(radio+o)*sin(t),y,rz+(radio+o)*cos(t),w*(1+o/radio)+.018,h,f,c,t)
  }
  arco(8.251,.141,.37,blanco)
  if(Math.abs(t-PI/2)<.539){
   arco(4.585,1.204,.484,crema)
   arco(6.097,1.891,.129,espejo,-.138)
   arco(7.626,1.151,.484,crema)
  }else arco(6.093,4.221,.487,crema)
 }
 // Marcos y puertas de la calle 98, de izquierda a derecha.
 b(4.778,2.407,-2.68,.138,3.126,3.42,oscuro)
 b(4.801,4.826,-5.412,.207,4.103,1.44,espejo)
 b(4.789,2.258,.128,.175,2.685,1.072,espejo)
 b(4.761,2.068,2.685,.139,2.153,.98,espejo)
 b(4.972,5.213,1.452,.662,3.181,4.169,estucado)
 d.panel(5.314,5.265,1.48,PI/2,3.02,.532,'essencell-98',letrasClinica)
 b(4.967,2.431,-2.658,.073,3.126,.045,aluminio)
 b(4.934,3.63,-2.657,.075,.063,3.491,aluminio)
 b(4.962,4.826,-5.411,.083,4.142,.035,hierro)
 for(const s of [-1,1]){
  b(4.923,4.827,-5.412+s*.829,.415,4.442,.198,blanco)
  b(4.918,4.827+s*2.15,-5.412,.42,.17,1.65,blanco)
  b(4.925,2.418,-2.68+s*1.689,.214,3.164,.17,blanco)
  b(5.018,2.025,-2.68+s*.161,.073,.779,.059,aluminio)
 }
 // Terraza y pasamanos de acero. Tramo recto y retorno de cuarto de círculo.
 b(6.333,-.536,.339,3.536,2.9,9.783,crema)
 b(5.491,-.55,-4.925,1.835,2.93,1.02,crema)
 d.tronco(6.358,-.528,-3.725,1.767,1.767,2.878,crema)
 const borde=[]
 for(let j=0;j<9;j++){
  const altura=.914-(j+1)*.173
  b(6.572+j*.352,altura*.5-.85,-5.38,.359,altura+1.7,1.594,piedra)
 }
 for(let j=0;j<=5;j++){
  const a=(j/5-1)*PI*.5
  borde.push([6.29+1.758*cos(a),-3.372+1.759*sin(a)])
 }
 for(let j=1;j<=6;j++)borde.push([8.048,-3.372+j*1.393])
 for(let j=0;j<borde.length;j++){
  const [x,z]=borde[j]
  if(j%2===1||!j)d.tronco(x,1.416,z,.039,.039,1.09,aluminio)
  if(!j)continue
  const [u,v]=borde[j-1]
  for(let i=0;i<(d.detalle?4:1);i++){
   const h=1.951-i*.263
   d.viga(x,h,z,u,h,v,i ? .014 : .035,aluminio)
  }
 }
 // Frente sobre la 51B con acceso en sombra junto a las palmas.
 b(-1.333,5.383,6.368,4.964,3.508,.865,estucado)
 d.panel(-1.079,5.298,6.818,0,2.975,.526,'essencell-51b',letrasClinica)
 b(-1.699,2.215,6.244,2.636,2.843,.165,oscuro)
 b(-1.65,2.222,6.343,.075,2.816,.071,aluminio)
 b(-4.249,3.844,6.246,.914,5.598,.15,oscuro)
 b(1.154,2.059,6.273,.744,2.473,.246,hierro)
 b(-1.586,3.395,6.893,3.908,.489,1.603,crema)
 b(-.47,-.416,7.719,8.386,2.622,3.581,piedra)
 for(let j=0;j<4;j++)b(-1.953,-.277,9.642+j*.32,3.114,2.013-j*.192,.326,piedra)
 d.adoquin(.478,12.428,10.513,5.919,0xa59f94)
 d.adoquin(12.516,-.535,7.921,13.741,0xa29a90)
 for(const [x,z,h]of [[.814,10.48,7.95],[2.201,10.889,5.72]]){
  b(x,suelo(x,z)+.138,z,1.178,.359,1.485,estucado)
  arbol(x,z,h,'palma')
 }
}

// En el frente se deja visible el conjunto de exhibición tras el escaparate.
// La foto interior muestra sofá en L, dos pufs, dos butacas y tapete geométrico.
function sala(d,b){
 const pino=0x705441,tela=0xb8a799,petroleo=0x5a8ba2
 b(.61,.853,4.316,7.64,.084,4.72,0xb9b3ac)
 b(.52,.911,4.329,4.925,.042,3.004,0x9f8b78)
 for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++)
  b(.52+i*.968,.938,4.325+j*.943,.617,.012,.617,(i+j)%2?0xd6cbc1:0x726459,PI/4)
 b(.474,1.135,2.568,4.067,.472,1.076,tela)
 b(.471,1.547,2.178,4.142,.716,.29,0xab9c8e)
 b(2.094,1.136,3.814,.944,.468,1.476,tela)
 b(2.473,1.543,3.792,.227,.654,1.489,0xab9c8e)
 for(let j=-1;j<3;j++){
  b(.033+j,1.421,2.698,.986,.159,.781,0xd8cec4)
  b(.031+j,1.677,2.406,.972,.481,.201,0xc2b3a4)
 }
 for(const x of [-1.001,1.902])b(x,1.695,2.579,.535,.422,.214,0x555250,.11)
 for(const x of [-1.542,-.547]){
  b(x,1.251,5.199,.718,.218,.74,0xebe9e3)
  b(x,1.598,5.519,.718,.586,.185,0xd0cbc2)
  for(const s of [-1,1]){
   b(x+s*.367,1.476,5.18,.055,.078,.753,pino)
   for(const k of [-1,1])b(x+s*.367,1.19,5.18+k*.335,.051,.619,.05,pino)
  }
 }
 b(.421,1.14,4.166,1.373,.366,.721,pino)
 b(.421,1.343,4.166,1.526,.059,.809,0x586568)
 b(.61,1.391,4.012,.266,.058,.352,0x254162,.32)
 for(const x of [1.423,2.141])d.tronco(x,1.18,4.914,.332,.332,.505,petroleo)
}

function tienda(d,b,suelo,arbol){
 const ceniza=0x999e9c,gris=0x5d6967,roble=0x826654
 b(.026,2.861,-3.119,11.804,9.281,7.749,ceniza)
 b(.026,-.41,3.799,11.806,2.477,6.306,ceniza)
 b(.026,5.496,3.79,11.813,4.081,6.298,gris)
 b(5.053,2.103,3.701,1.642,2.781,5.974,piedra)
 b(-4.453,2.086,3.816,2.791,2.81,6.241,ceniza)
 b(.023,7.108,.023,12.105,1.115,14.174,0xdfdfd9)
 b(.027,7.679,.03,12.271,.149,14.221,blanco)
 b(.028,6.52,.019,12.182,.109,14.184,0x525451)
 b(4.778,8.212,-3.476,2.172,1.052,5.868,0x8c8880)
 // Vitrina alta sobre la 98 y fachada a la carrera 51B.
 for(let i=0;i<7;i++){
  const z=(i-3)*1.967
  b(-5.92,3.667,z,.162,5.652,1.978,i%2?gris:0x5c6865)
  if(d.detalle)b(-6.013,3.65,z-.983,.087,5.69,.036,hierro)
 }
 b(-6.012,3.088,.019,.059,.054,13.81,hierro)
 for(let i=0;i<6;i++){
  const x=(i-2.5)*1.978
  b(x,4.986,6.927,1.99,3.084,.174,i%3===1?0x536663:gris)
  b(x-.988,3.658,7.031,.057,5.768,.106,0x3a4241)
 }
 b(-4.966,2.164,6.937,1.937,2.843,.098,gris)
 b(5.093,2.126,6.846,1.571,2.824,.081,gris)
 b(-2.59,2.061,6.904,.899,2.518,.171,hierro)
 b(-2.595,2.061,6.998,.753,2.338,.042,0x283638)
 b(.003,3.508,7.021,11.908,.055,.091,hierro)
 b(.039,.671,7.49,11.881,.306,1.409,ceniza)
 if(d.detalle){
  b(1.033,3.431,3.902,6.632,.081,6.152,0xc1b7af)
  for(let i=0;i<6;i++)b(-1.521+i*1.033,3.372,5.011,.229,.071,.172,0xfceecc)
  for(let i=0;i<20;i++)b(-1.855+i*.297,.833,7.491,.282,.044,1.363,roble)
  b(-2.329,1.837,7.019,.058,.532,.067,aluminio)
  b(4.069,2.081,6.061,.34,2.676,1.737,gris)
  sala(d,b)
 }else b(1.04,2.154,6.909,6.281,2.736,.095,gris)
 // El rótulo oscuro ocupa el extremo de la cornisa.
 d.panel(-2.874,7.117,7.128,0,5.302,.836,'home-designers-51b',g=>{
  g.textAlign='center';g.fillStyle='#242727'
  g.font='bold 119px Arial';g.fillText('HD',114,108,196)
  g.font='57px Arial';g.fillText('HOME DESIGNERS',624,77,758)
  g.font='21px Arial';g.fillText('DISEÑO DE INTERIORES',738,110,471)
 })
 for(let j=0;j<3;j++)b(-2.447,.109-j*.058,8.345+j*.318,2.358,1.136-j*.14,.323,piedra)
 d.adoquin(.006,12.175,12.236,8.628,0xa4a19a)
 d.adoquin(-10.082,-.327,7.815,13.781,0xb6b4ac)
 b(-6.981,suelo(-6.981,9.152)+.128,9.152,1.617,.426,1.592,ceniza)
 arbol(-6.981,9.152,6.977,'arbol')
}

export const villaEsquinas98=[
 esquina('essencell','Essencell','Calle 98 #51-60',
  'https://essencell.co/assets/images/real/clinic-exterior.webp',
  'Dos frentes · medidas y fondo aproximados',
  [-3141.5,-1196,atan2(6,-11.5)],10.14,8.32,[23.652,10.554,4.715,1.539,-.195],essencell),
 esquina('home-designers','Home Designers','Carrera 51B con calle 98',
  'https://cl.theinformationspot.com/c/barranquilla/interiorista/home-designers-dise%C3%B1o-de-interiores-y-mobiliario-personalizado',
  'Vitrinas y sala de exhibición · placa y costado sin verificar',
  [-3186.4,-1215.3,atan2(5.98,-12.78)],12.03,7.76,[-9.463,23.607,-.766,6.949,-.127],tienda)
]
