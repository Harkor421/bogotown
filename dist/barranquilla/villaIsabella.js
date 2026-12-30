// Calle 110. Planta 707107809 de © colaboradores de OpenStreetMap.
// Registro, foto de la calle y dos vistas lejanas en norte/villaIsabella.md.
const centro=[-4238.8,-1538.4],A=-1.965
const {sin,cos,atan2,PI}=Math
const punto=(u,v)=>[centro[0]+u*cos(A)+v*sin(A),centro[1]-u*sin(A)+v*cos(A)]
const cal=0xf5f5f2,blanco=0xeeeae5,ladrillo=0xb56247,terracota=0xa04c39,
 vidrio=0x536e78,antracita=0x262f35,plata=0xbac5c7,arena=0xc8bca9
const losa=3.12,alto=16*losa

function letras(g){
 g.textAlign='center'
 g.textBaseline='middle'
 g.fillStyle='#f0eee7'
 g.font='41px sans-serif'
 g.fillText('C O N D O M I N I O',512,32)
 g.font='62px serif'
 g.fillText('I S A B E L L A',512,87)
}

function dibujar(d){
 const b=(x,y,z,w,h,f,c=blanco)=>d.caja(x,y,z,w,h,f,0,c)
 function ventana(x,y,z,w,h,c=vidrio){
  b(x,y,z,w+.149,h+.135,.079,plata)
  b(x,y,z+.052,w,h,.061,c)
  if(!d.detalle)return
  d.cristalClaro(x,y,z+.093,w-.045,h-.053,.032,0x829da6)
  if(w>1.32)b(x,y,z+.125,.048,h,.047,cal)
 }
 function balcon(x,y,w){
  // Hojas retranqueadas con un pasamanos y vidrio al borde de losa.
  ventana(x,y+1.41,6.999,w-.255,2.651,0x354148)
  b(x,y-.087,8.037,w,.228,2.079,cal)
  b(x,y+.063,8.999,w,.147,.12,cal)
  d.cristalClaro(x,y+.566,8.973,w-.056,.923,.067,0x687c82)
  b(x,y+1.054,8.969,w,.061,.073,antracita)
  if(!d.detalle)return
  const n=Math.ceil(w/1.51)
  for(let j=0;j<=n;j++)b(x+(w-.09)*(j/n-.5),y+.568,8.983,.04,.973,.06,antracita)
  b(x,y-.204,8.93,w-.02,.043,.139,arena)
 }

 d.orientar(...centro,A)
 // La base ocupa dos niveles. El vidrio central sube desde la recepción.
 b(0,-.166,0,20.58,1.236,17.559,0xaba8a1)
 b(0,3.19,-.475,20.409,6.272,16.503)
 b(0,28.066,-.901,20.379,43.712,15.74)
 b(-7.033,24.916,7.936,2.613,49.994,2.188,ladrillo)
 b(-.195,27.992,7.933,1.027,43.857,2.179,cal)
 b(1.217,26.297,7.716,1.831,46.579,1.262,0x372f30)
 b(2.304,28.016,7.983,.361,43.762,1.935,cal)
 b(7.41,28.011,7.967,2.544,43.76,1.994,cal)
 b(10.025,28.028,7.962,.342,43.789,1.987,cal)
 for(let i=2;i<16;i++){
  const y=i*losa
  for(const [x,w] of [[-9.301,1.989],[-3.215,5.058],[4.31,3.684]])balcon(x,y,w)
  // Módulo estrecho a la derecha. El antepecho de ladrillo es opaco.
  ventana(9.269,y+1.684,7.029,1.063,2.231,antracita)
  b(9.267,y+.489,8.832,1.228,1.037,.253,ladrillo)
  b(9.259,y-.072,7.979,1.233,.175,1.96,cal)
  b(1.209,y+1.492,8.37,1.816,3.066,.086,i%5===1?0x463d39:0x3e3d43)
  if(!d.detalle)continue
  d.cristalClaro(1.214,y+1.492,8.44,1.815,3.048,.063,0x594e4d)
  b(1.214,y+1.479,8.492,1.823,.059,.052,antracita)
  b(1.21,y-.04,8.497,1.823,.076,.055,antracita)
  b(7.393,y-.265,8.976,2.504,.026,.053,0xcecbc3)
 }
 b(1.21,27.696,8.509,.053,44.388,.05,antracita)
 // Hall y marquesina superior recortada en la foto de la calle.
 b(-9.751,2.973,8.271,.494,6.124,1.845)
 b(-9.073,2.958,7.814,.989,5.748,.118,0x3e4c52)
 b(-2.994,5.373,8.422,5.492,1.53,1.216,cal)
 b(-2.885,2.296,7.868,5.158,4.452,.225,0x253f42)
 b(6.201,3.198,7.966,7.944,5.645,.375,0x483e3b)
 b(1.199,2.199,8.315,1.866,4.231,.239,antracita)
 for(const x of [-.093,2.324,9.942])b(x,2.332,8.338,.512,4.511,1.438,cal)
 b(2.417,4.264,9.734,15.622,.151,3.184,0x566a71)
 d.cieloRaso(2.42,4.164,9.723,15.542,.066,3.14,0x788d94)
 b(2.412,4.237,11.359,15.711,.243,.141,0x82959c)
 if(d.detalle){
  d.cristalClaro(6.093,3.174,8.205,7.727,5.544,.069,0x584f4a)
  for(let j=0;j<5;j++)b(2.608+j*1.79,3.289,8.287,.062,5.406,.063,antracita)
  for(const y of [1.883,3.297,4.432])b(6.158,y,8.296,7.253,.068,.076,antracita)
  for(let j=0;j<8;j++)b(-4.871+j*2.066,4.106,9.737,.066,.129,3.009,antracita)
  d.perfiles(-2.994,2.418,8.011,5.078,4.297,.11,5,false,plata)
 }
 b(-9.359,6.091,8.041,2.029,.27,2.087,cal)
 b(6.216,6.091,8.041,8.192,.27,2.087,cal)
 // Segunda cubierta continua, paso vehicular y vidrio sobre jardinera.
 d.adoquin(-1.653,14.428,6.758,12.449,0xbcb8ae)
 b(-7.509,1.117,16.108,5.763,2.554,.262,cal)
 b(-7.506,2.503,16.105,5.878,.146,.348,cal)
 for(const x of [-4.707,1.025,9.297])b(x,1.702,16.089,.333,3.404,.464,cal)
 b(2.251,3.29,15.514,15.122,.183,1.918,cal)
 b(2.222,3.399,15.515,15.397,.077,2.021,0xdbe1df)
 b(5.143,1.594,16.123,7.936,2.886,.134,0x374f54)
 d.cristalClaro(5.143,1.681,16.236,7.923,2.861,.078,0x608489)
 d.panel(5.167,2.366,16.337,0,6.298,.976,'villa-isabella',letras)
 for(const [x,w,h] of [[-6.01,2.697,1.183],[5.121,7.961,.723]]){
  b(x,h*.5,16.855,w,h,1.053,cal)
  b(x,h+.026,16.862,w-.144,.069,.948,0x534232)
  const n=x<0?5:16
  for(let j=0;j<n;j++){
   const u=x+w*((j+.5)/n-.5)
   d.mata(u,h+.045,16.836,(x<0?1.074:.724)+.121*sin(j*7.38),j*2.23,j%2?0x446733:0x729646)
   if(d.detalle)d.mata(u+.087,h+.052,17.094,.442+.118*cos(j*3.22),j*2.61,0x679036)
  }
 }
 if(d.detalle){
  for(const x of [-4.673,1.027])b(x,1.572,16.392,.2,.366,.138,antracita)
  for(const x of [-3.861,.405])b(x,.55,16.499,.21,.386,2.101,plata)
  for(const x of [1.438,9.042])b(x,1.813,16.263,.085,2.703,.085,plata)
 }
 // El lado derecho tiene bandas verticales de ladrillo y una columna
 // de huecos. Al fondo predomina el blanco en ambas vistas de La Ría.
 d.orientar(...centro,A+PI/2)
 b(1.011,25.003,10.217,15.515,49.694,.162,terracota)
 b(-.882,27.971,10.332,3.502,43.727,.197,cal)
 b(2.369,28.004,10.326,3.053,43.739,.203,blanco)
 for(let i=2;i<16;i++)ventana(2.328,losa*i+1.656,10.439,1.38,1.761,i%4?antracita:vidrio)
 d.orientar(...centro,A+PI)
 b(-4.298,25.036,8.873,2.674,49.617,.258,cal)
 b(5.586,25.009,8.863,2.064,49.702,.211,cal)
 for(let i=1;i<16;i++){
  const y=i*losa+1.584
  ventana(-.624,y,8.808,2.512,1.517,i%3?0x899a9d:0x536b73)
  ventana(2.608,y,8.814,1.261,1.749,i%4?0x3c525b:0xa0aaaa)
  ventana(8.194,y,8.809,1.424,1.454,0x8a9c9f)
  if(d.detalle)ventana(-7.829,y,8.815,1.442,1.252,0xa1aaa8)
 }
 // La cara hacia Palmagua es estimada.
 d.orientar(...centro,A-PI/2)
 b(1.145,24.988,10.212,3.826,49.715,.151,ladrillo)
 for(let i=2;i<16;i++){
  ventana(-4.151,i*losa+1.571,10.218,2.059,1.687,vidrio)
  ventana(4.771,i*losa+1.536,10.218,1.728,1.666,0x718183)
 }
 d.orientar(...centro,A)
 b(0,alto-.113,.063,20.692,.226,18.246,cal)
 for(const s of [-1,1]){
  b(0,alto+.27,s*8.937,20.299,.557,.224)
  b(s*10.115,alto+.27,0,.211,.553,17.783)
 }
 b(-1.008,alto+1.237,.548,7.486,2.483,5.405)
 b(-1.006,alto+2.527,.542,7.774,.164,5.738,cal)
 d.orientar()
}

const [x,z]=punto(3.688,32.891),[u,v]=punto(1.15,8.471)
export const villaIsabella=[{
 id:'villa-isabella',n:'Condominio Isabella',dir:'Calle 110 #49E-72',
 fuente:'https://www.clasf.co/apartamento-en-arriendo-en-barranquilla-villa-santos-en-barranquilla-5694041/',
 alcance:'Fachada y entrada de la calle 110 · ubicación probable, altura y caras ocultas estimadas',
 x,z,a:atan2(u-x,z-v),elevacion:-.334,radio:147,
 ocultar:[centro],alturaJuego:52.529,pisosJuego:16,
 edificio:{x:centro[0],z:centro[1],h:52.529,ancho:20.692,encuadre:.43,nombre:'Condominio Isabella'},
 dibujar
}]
