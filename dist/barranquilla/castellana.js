// Parques a partir de la carrera 58. Igual base topográfica que paseo99.js.
// Referencias y límites del levantamiento en source/barranquilla/norte/CASTELLANA.md
const {sin,cos,hypot,atan2,PI,ceil}=Math
const A=atan2(.833,.553),C=cos(A),S=sin(A)
const p=(u,v)=>[-2999.25+C*u+S*v,-1606.3-S*u+C*v]
const cal=0xf6efe1,gris=0xb7b6a6,hierro=0x36474b,mar=0x2b9ca6,oro=0xffbd27
const mora=0x864890,mango=0xef6734,limon=0x8fba32,arena=0xdab977,rojo=0xe24329

// Las piezas largas (bordes, redes y recubrimientos) siguen la rasante local.
function base(d,x,z,a){
 const c=cos(a),s=sin(a),xz=(u,v)=>[x+c*u+s*v,z-s*u+c*v]
 const xyz=(u,h,v)=>[x+c*u+s*v,h,z-s*u+c*v]
 function b(u,h,v,w,y,k,color,r=0){d.caja(...xyz(u,h,v),w,y,k,a+r,color)}
 function t(u,h,v,r,y,color){d.tronco(...xyz(u,h,v),r,r,y,color)}
 function l(u,y,v,i,j,k,r,color){d.viga(...xyz(u,y,v),...xyz(i,j,k),r,color)}
 function e(u,y,v,w,h,f,color){d.esfera(...xyz(u,y,v),w,h,f,color)}
 function losa(u,v,w,h,color){
  const paso=d.detalle?2.42:4.28,m=ceil(w/paso),n=ceil(h/paso)
  for(let i=0;i<m;i++)for(let j=0;j<n;j++)
   b(u+((i+.5)/m-.5)*w,-.034,v+((j+.5)/n-.5)*h,w/m+.005,.181,h/n+.005,color)
 }
 return {d,b,t,l,e,losa,xz,a}
}
const local=(d,u,v,r=0)=>base(d,...p(u,v),A+r)

function aro({b,l,t,d},v,s){
 t(0,1.73,v+s*1.34,.098,3.67,hierro)
 l(0,2.46,v+s*1.34,0,3.34,v,.086,hierro)
 l(0,3.42,v+s*1.34,0,3.42,v,.09,hierro)
 b(0,3.47,v,1.84,1.12,.096,cal)
 b(0,3.36,v-.06*s,.68,.52,.032,mango)
 b(0,3.36,v-.083*s,.57,.406,.024,cal)
 if(!d.detalle)return
 const k=v-s*.36
 l(0,3.05,v,0,3.05,v-s*.18,.041,rojo)
 for(let i=0;i<10;i++){
  const a=PI*i/5,c=a+PI/5
  l(.235*cos(a),3.05,k+.235*sin(a),.235*cos(c),3.05,k+.235*sin(c),.027,rojo)
  l(.235*cos(a),3.04,k+.235*sin(a),.137*cos(c),2.66,k+.137*sin(c),.011,cal)
 }
}
function futbol(f){
 const {b,l,t,d}=f
 for(const s of [-1,1]){
  const v=s*16.16
  for(const i of [-1.56,1.56]){
   t(i,1,v,.073,2.09,cal)
   l(i,2,v,i,1.9,v+s*.67,.046,cal)
   l(i,1.9,v+s*.67,i,0,v+s*1.06,.049,cal)
  }
  l(-1.56,2.02,v,1.56,2.02,v,.076,cal)
  l(-1.56,1.9,v+s*.67,1.56,1.9,v+s*.67,.046,cal)
  if(d.detalle){
   for(let i=-7;i<=7;i++)l(.21*i,1.9,v+s*.67,.21*i,.045,v+s*1.06,.014,gris)
   for(let j=1;j<=8;j++)l(-1.56,.21*j,v+s*(1.06-.043*j),1.56,.21*j,v+s*(1.06-.043*j),.014,gris)
  }
  aro(f,15.82*s,s)
  // Paños de contención con acceso lateral libre.
  for(let q=-3;q<=3;q++)t(q*3.17,1.89,17.97*s,.06,3.95,hierro)
  for(const y of [.2,1.76,3.78])l(-9.52,y,17.97*s,9.52,y,17.97*s,.032,hierro)
  if(d.detalle)for(let q=-26;q<=26;q++)l(q*.36,.2,17.97*s,q*.36,3.78,17.97*s,.013,0x647e73)
  for(const u of [-9.61,9.61])b(u,.018,v,.11,.15,3.39,cal)
 }
}
function voley(f){
 const {b,t,l,losa,d}=f
 losa(0,0,16.29,22.34,arena)
 for(const s of [-1,1]){
  t(s*5,1.25,0,.079,2.67,cal)
  t(s*5,.84,0,.143,1.76,mar)
  l(s*4,.097,-8,s*4,.097,8,.054,0x35658d)
  l(-4,.097,s*8,4,.097,s*8,.054,0x35658d)
 }
 for(const h of [1.42,2.43])l(-5,h,0,5,h,0,.041,cal)
 if(!d.detalle)return
 for(let i=1;i<7;i++)l(-4.5,1.42+.144*i,0,4.5,1.42+.144*i,0,.015,hierro)
 for(let i=-23;i<=23;i++)l(.194*i,1.42,0,.194*i,2.43,0,.014,hierro)
 for(const s of [-1,1]){
  b(s*4.5,1.93,0,.1,1.07,.082,cal)
  for(let i=0;i<7;i++)t(s*4.44,2.53+i*.102,0,.026,.109,i%2?cal:rojo)
 }
}
function mediaCancha(f,color){
 const {b,l,losa,d}=f
 losa(0,0,13.8,11,color)
 aro(f,-3.77,-1)
 if(!d.detalle)return
 for(const s of [-1,1]){
  l(-6.44,.09,4.89*s,6.44,.09,4.89*s,.057,cal)
  l(6.44*s,.09,-4.89,6.44*s,.09,4.89,.057,cal)
  l(s*2.14,.09,-4.89,s*2.14,.09,.4,.052,cal)
 }
 l(-2.14,.09,.4,2.14,.09,.4,.054,cal)
 for(let i=0;i<22;i++){
  const a=i*PI/22,c=a+PI/22
  l(6.17*cos(a),.09,-3.42+6.17*sin(a),6.17*cos(c),.09,-3.42+6.17*sin(c),.052,cal)
 }
 for(let i=-2;i<=2;i++)b(i*2.56,.021,-5.61,2.54,.25,.22,gris)
}
function barras({l,t,b,d},color){
 for(const u of [-1.31,1.31])for(let v=-3;v<=3;v+=2){
  t(u,1.27,v,.093,2.66,color)
  t(u,2.64,v,.109,.12,hierro)
  if(d.detalle)t(u,.16,v,.154,.34,hierro)
 }
 for(let v=-3;v<=3;v+=.4)l(-1.31,2.51,v,1.31,2.51,v,.041,hierro)
 for(const u of [-1.31,1.31])l(u,2.51,-3,u,2.51,3,.058,hierro)
 for(const u of [2.41,3.08]){
  for(const v of [-1.39,1.39])t(u,.64,v,.068,1.34,color)
  b(u,1.27,0,.09,.09,2.95,hierro)
 }
}
function columpio({t,b,l,d}){
 for(const s of [-1,1]){
  const x=s*2.26
  for(const v of [-1.6,1.6])l(x,.019,v,x,2.64,0,.087,oro)
  if(d.detalle)l(x,1.14,-.91,x,1.14,.91,.043,mango)
 }
 l(-2.46,2.63,0,2.46,2.63,0,.11,mango)
 for(const u of [-.96,.96]){
  b(u,.58,0,.81,.121,.42,mora)
  for(const x of [u-.35,u+.35]){
   t(x,1.61,0,.023,2.07,hierro)
   t(x,2.54,0,.071,.15,limon)
  }
 }
}
function juegos({t,b,l,e,d}){
 for(const u of [-.97,.97])for(const v of [-.92,.92]){
  t(u,1.47,v,.093,3.05,limon)
  e(u,3.01,v,.132,.114,.132,mango)
 }
 b(0,1.43,0,2.13,.134,1.99,mora)
 for(const u of [-.97,.97]){
  b(u,2.48,0,.084,.08,1.94,oro)
  for(let j=-3;j<=3;j++)t(u,1.98,j*.232,.035,.98,mar)
 }
 for(let j=0;j<5;j++)b(0,.22+.26*j,-2.14+.236*j,1.01,.134,.29,mar)
 for(const u of [-.49,.49]){
  l(u,.9,-2.14,u,2.27,-.84,.063,oro)
  t(u,.47,-2.14,.05,.91,oro)
 }
 if(!d.detalle){
  l(0,1.5,.9,0,.32,3.65,.36,mango)
  return
 }
 for(let i=-4;i<=4;i++){
  const u=i*.118,c=i===-4||i===4?oro:mango,r=c===oro?.118:.094
  l(u,1.51,.84,u,.38,3.14,r,c)
  l(u,.38,3.14,u,.32,3.77,r,c)
 }
 for(const u of [-.88,.88])l(u,2.91,-.93,u,2.91,.93,.064,mora)
 for(let j=-2;j<=2;j++)l(-.88,2.91,j*.39,.88,2.91,j*.39,.037,mar)
}
function mesa({b}){
 b(0,.798,0,2.06,.113,.874,0xd5ccba)
 for(const u of [-.72,.72])b(u,.358,0,.172,.88,.64,gris)
 for(const s of [-1,1]){
  b(0,.46,.98*s,2.11,.125,.424,cal)
  for(const u of [-.75,.75])b(u,.21,.98*s,.228,.54,.35,gris)
 }
}
function jardineras({d,b,e},color){
 b(0,.21,0,4.6,.61,1.42,gris)
 b(0,.528,0,4.44,.06,1.25,0x634e3c)
 if(!d.detalle){b(0,.68,0,4.34,.41,1.26,color);return}
 for(let i=-3;i<=3;i++){
  e(i*.615,.67,0,.49,.326,.53,color)
  for(const s of [-1,1])e(i*.615+.13*s,.922,.19*s,.124,.084,.132,i%2?oro:0xaf3b68)
 }
}
function tapiz({d,e,l},n){
 if(!d.detalle)return
 for(let j=0;j<n;j++){
  const u=.645*(j-(n-1)*.5)
  e(u,.26,.06*sin(j),.52,.36,.56,[0x468046,0x548540,0x45693b][j%3])
  e(u-.14,.54,-.13,.163,.148,.123,j%4?0xf2ab38:0xc35242)
  e(u+.13,.51,.19,.106,.15,.113,0xf8d06f)
  if(j%4===1)for(let k=-2;k<=2;k++)l(u,.05,0,u+.29*k,.89-.091*k*k,.31*sin(k),.055,0x829634)
 }
}
function recorrido(d,arboles,bancos,luces){
 for(const [u,v,h] of arboles)d.arbol(...p(u,v),h||7.6+1.4*cos(u),h?'palma':'copa')
 if(!d.detalle)return
 for(const [u,v,a] of bancos)d.banca(...p(u,v),A+a)
 for(const [u,v] of luces){
  const f=local(d,u,v)
  f.t(0,2.62,0,.087,5.53,0x8a928f)
  for(const s of [-1,1]){
   f.l(0,4.5,0,.72*s,5.39,0,.054,0x78837f)
   f.l(.72*s,5.39,0,1.32*s,5.61,0,.054,0x78837f)
   f.b(1.51*s,5.61,0,.73,.13,.281,hierro)
   f.b(1.51*s,5.53,0,.56,.052,.19,cal)
  }
 }
}
function laCastellana(d){
 futbol(base(d,-2642.7,-2162.65,-.04454))
 voley(base(d,-2621.65,-2164.45,3.03836))
 // Dos zonas de juego recortadas por la curva del circuito.
 juegos(local(d,565.4,-10.68,.14))
 columpio(local(d,567.31,-16.41,.69))
 juegos(local(d,615.3,1.78,-.36))
 columpio(local(d,612.28,5.31,-.26))
 barras(local(d,620,4.96,.17),mar)
 tapiz(local(d,580.38,-9.75,1.32),9)
 tapiz(local(d,600.2,-13.7,1.64),12)
 tapiz(local(d,611.25,-7.23,1.08),7)
 tapiz(local(d,633.26,-8.55,-.64),10)
 tapiz(local(d,665.29,14.51,-.51),10)
 // Los senderos y el anillo de 37 m permanecen transitables.
 recorrido(d,[
  [404,-13],[414,-4],[425,-4,8],[439,-5],[453,-12],[464,-6],[471,-24],[478,-19,8],[490,-23],[503,-16],[510,-22],[522,-26],
  [533,-19],[537,-5,8.2],[550,-23],[551,-7],[558,-29],[564,-30,7],[580,-19],[586,-14],[590,-23],[599,-20],[599,-6],
  [608,-30],[618,-23],[627,-28],[633,-1],[634,-20],[644,-26],[649,-30],[685,-24],[691,-11,8],
  [696,12],[709,20,8],[721,-21],[736,-19],[747,22],[765,24],[773,19],[777,9],[765,-8],
  [763,39,7.1],[722,31,7.7],[704,28],[676,24],[651,21],[632,11,7.5],[591,9]
 ],[[430,-10,PI],[506,-2.8,PI],[546,-9.6,PI],[575.62,-9,1.39],[598,-27,PI],[630,-5,-1.3],[653,11,PI],[693,18,PI],[718,-20,0],[767,29,PI]],
 [[415,-14],[441,-14],[473,-8],[501,-10],[530,-12],[555,-14],[583,-27],[593,1.1],[618,-19],[633,7],[656,15],[677,-24],[686,19],[726,26],[757,32],[777,1],[752,-19],[711,-25]])
}
function palmas(d){
 // Eje del parque de la carrera 64. Dos medias canchas, plazoleta y barras.
 mediaCancha(local(d,554.6,-63.9,.28),0x4a9189)
 mediaCancha(local(d,574.1,-88.7,.28),0x4a9189)
 barras(local(d,544.9,-170.4,.29),mango)
 barras(local(d,540.4,-186.8,.29),mar)
 for(const [u,v,r] of [[566,-54,.14],[580,-58,.29],[541,-140,.31],[531,-173,.31]])jardineras(local(d,u,v,r),0x749434)
 recorrido(d,[[559,-52,8],[587,-64,8],[568,-72],[548,-77],[553,-83],[570,-103],[566,-113,8],[555,-121],[540,-106],[542,-97],[541,-130],[549,-147,8],[558,-136],[537,-153],[535,-162],[526,-185],[531,-193,8],[525,-203],[520,-213]],
 [[569,-59,PI],[550,-89,1.29],[554,-109,-1.32],[554,-140,-1.66],[533,-185,1.26],[520,-204,-1.24]],
 [[579,-57],[562,-79],[556,-95],[550,-118],[548,-142],[549,-164],[537,-191],[528,-218]])
}
// Realismo Mágico. La curva de la senda 1415088182 marca el fondo
// del escenario. Las bancas suben hacia las copas existentes.
function teatrin(d){
 const {b,l,losa}=local(d,886.1,26,.23)
 losa(0,-.71,13.2,8.52,0xd9ccb7)
 for(const s of [-1,1]){
  b(5.94*s,.21,-3.88,1.32,.43,1.05,gris)
  b(5.94*s,.43,-3.88,1.41,.109,1.13,cal)
 }
 for(let i=0;i<6;i++){
  if(!d.detalle&&i%2)continue
  const r=7.7+i*1.68
  for(let j=-7;j<=7;j++){
   const a=j*.111,h=.41+i*.097
   const u=sin(a)*r,v=-cos(a)*r
   if(j===0){
    b(u,h*.21,v,r*.109,h*.49,.85,0xbcae99)
    b(u,h*.38,v-.71,r*.109,h*.8,.68,0xc6bba6)
   }else{
    b(u,h*.5-.071,v,r*.111+.03,h+.121,.531,0xab9b84,-a)
    if(d.detalle)b(u,h,v,r*.111+.052,.108,.635,0xe8dcc2,-a)
   }
  }
 }
 for(const s of [-1,1])l(1.29*s,.65,-7.77,1.75*s,1.19,-15.9,.043,gris)
 for(const s of [-1,1])for(const j of [0,1,2])l((1.29+j*.23)*s,.03,-7.77-4.07*j,(1.29+j*.23)*s,.65+.27*j,-7.77-4.07*j,.043,gris)
}
// Obra gráfica original de paisaje caribeño en expositores metálicos.
// Se modela por capas de color, sin copiar las obras de las exposiciones.
function panel({b,t,e,l},j){
 for(const s of [-1,1])t(s*.84,1.34,0,.039,2.86,hierro)
 b(0,1.52,0,1.65,2.43,.094,hierro)
 for(const s of [-1,1]){
  b(0,1.59,.061*s,1.49,2.05,.036,j%2?0xe68f6c:0x73b7c7)
  e((j%3-1)*.28,2.16,.097*s,.256,.256,.036,j%2?0xffcc66:0xffebc4)
  b(0,1.02,.088*s,1.49,.9,.023,j%2?0x494876:0x457776)
  for(let n=0;n<5;n++)b(.268*sin(j+n*2.3),.74+n*.125,.109*s,.15+.24*(n%3),.042,.026,j%2?0xdca592:0x94c0ab)
  if(j%3===1){
   // Bote y vela en el plano del río.
   b(.14,1.19,.128*s,.61,.062,.025,0x422f34)
   b(.15,1.5,.152*s,.024,.64,.019,cal)
   for(let q=0;q<8;q++)b(.17+.015*q,1.69-.056*q,.148*s,.04+.03*q,.066,.018,cal)
  }else if(j%3===0){
   l(-.521,.594,.129*s,-.46,1.74,.129*s,.044,0x453433)
   for(let q=-3;q<=3;q++)l(-.46,1.74,.153*s,-.426+q*.084,1.88-.026*q*q,.153*s,.039,0x274b45)
  }
  for(let n=0;n<3;n++){
   const u=sin(j+n*2.48)*.46,v=1.72+.14*n
   for(const m of [-1,1])l(u,v,.161*s,u+.085*m,v+.058,.161*s,.019,hierro)
  }
 }
}
function realismo(d){
 teatrin(d)
 // Recinto infantil 1365869927. El dibujo del caucho enlaza los juegos.
 const f=local(d,825.83,40.86,-.11)
 for(let i=-2;i<=2;i++){
  const w=[12,16.5,18.7,19.4,13.5][i+2]
  f.losa(0,i*2.84,w,2.64,i%2?0xea782c:0xe5b641)
  if(i<2)f.b(0,.05,i*2.84+1.42,w,.092,.184,cal)
 }
 juegos(local(d,824.6,37.5,-.63))
 columpio(local(d,831.6,43.3,-.27))
 for(const [u,v] of [[820.3,42.7],[824,45.2],[829.4,37.54]]){
  const {t,e,b}=local(d,u,v)
  t(0,.34,0,.076,.63,hierro)
  for(let j=0;j<4;j++)t(0,.18+j*.101,0,.122,.058,gris)
  b(0,.629,0,.58,.136,.51,mora)
  e(.441,.82,0,.26,.38,.131,mora)
  e(.501,.995,0,.083,.083,.173,cal)
  b(.37,.947,0,.11,.084,.6,oro)
 }
 if(d.detalle)for(let j=0;j<4;j++){
  const a=j*.455
  for(let i=0;i<10;i++){
   const u=i*PI/10,v=(i+1)*PI/10
   f.l(-6.06+.78*cos(u),.137+.76*sin(u),a-3,-6.06+.78*cos(v),.137+.76*sin(v),a-3,.056,mango)
  }
 }
 if(d.detalle){
  // Setos claros y hojas altas separan la galería del corredor paralelo.
  for(let j=0;j<5;j++){
   tapiz(local(d,831.5+j*6.5,-3.28+j*5.02,-.659),10)
   tapiz(local(d,834.96+j*6.43,-7.25+j*4.98,-.659),6)
  }
  for(const [u,v] of [[832.7,-1.64],[841.7,5.73],[853.6,14.98],[862.3,22.4],[850.46,1.52],[860.29,9.29]])d.arbol(...p(u,v),8.16+.64*sin(v),'copa')
  // Galería al borde del sendero de piedra y mesas de picnic.
  for(let j=0;j<6;j++)panel(local(d,832.12+j*6.43,-9.58+j*4.98,-1.334),j)
  for(const [u,v,a] of [[846,16,.74],[860,29,.72],[869,38,.71],[884,47,.21],[911,33,.4],[916,41,1.49]]){
   const f=local(d,u,v,a)
   f.losa(0,0,3.92,3.55,0xc9c2b0)
   mesa(f)
  }
 }
 recorrido(d,[
  [812,4],[815,13],[815,22],[819,7,8],[834,10],[844,10],[850,1],[843,-6],[854,-5],[859,9],[867,5],[872,11],[878,7],
  [884,4],[893,4],[898,.6],[903,-6],[915,-5],[918,12],[914.4,20],[909,18],[905,27],[904,43],[894,48],[879,44],
  [870,32],[868,48],[856,48],[846,39],[837.4,17.6],[850,27],[813,45],[841,51]
 ],[[819,4,1.01],[854,7.7,2.57],[869,28,PI],[892,41,PI],[896,-1,-.75],[915,26,-.4]],
 [[812,17],[823,30.5],[837.5,29],[834,48],[852,17],[877,26],[900,21],[912,36],[913,8],[881,-6],[859,1]])
}
function pistaInfantil(f){
 const {l,losa,d}=f
 losa(0,0,18.6,15.4,0xc99170)
 if(!d.detalle)return
 // Óvalo con centro libre para las vueltas de los patinadores.
 for(const s of [-1,1])for(const r of [3.98,6.91]){
  l(-2.05,.08,r*s,2.05,.08,r*s,.073,cal)
  for(let i=0;i<22;i++){
   const a=PI*i/22,c=PI*(i+1)/22
   const t=2.05*s
   l(t+s*r*sin(a),.08,r*cos(a),t+s*r*sin(c),.08,r*cos(c),.073,cal)
  }
 }
}
function aromaticas(d){
 // Pista, cancha, calistenia y juegos a los lados del sendero herbal.
 pistaInfantil(local(d,1025.36,-7.89,.084))
 const f=local(d,981.06,-6.65,.124)
 f.losa(0,0,17.82,16.49,0x517e80)
 for(const s of [-1,1]){
  aro(f,6.36*s,s)
  f.l(-8.02,.09,7.51*s,8.02,.09,7.51*s,.079,cal)
  f.l(8.02*s,.09,-7.51,8.02*s,.09,7.51,.079,cal)
  f.l(s*2.16,.09,-7.51,s*2.16,.09,-2.83,.062,cal)
  f.l(-2.16,.09,s*2.83,2.16,.09,s*2.83,.062,cal)
  f.l(s*2.16,.09,7.51,s*2.16,.09,2.83,.062,cal)
 }
 f.l(-8.02,.09,0,8.02,.09,0,.061,cal)
 for(let i=0;i<16;i++){
  const a=i*PI/8,c=a+PI/8
  f.l(1.76*cos(a),.09,1.76*sin(a),1.76*cos(c),.09,1.76*sin(c),.056,cal)
 }
 juegos(local(d,998.24,-9.23,.17))
 columpio(local(d,1002.66,-13.25,.05))
 barras(local(d,1026.4,10.2,-.18),oro)
 // Eras en pequeños grupos, separadas por los caminos cartografiados.
 for(const [i,[u,v,r]] of [[975,23.4,.6],[978.9,19.98,.56],[986,25.1,.9],[991.28,14.86,.61],[993.95,13.45,.5],
  [1001.31,5.18,.51],[1006.3,8.95,-.68],[1002.52,18.19,.43],[1010,14.41,.57],[1013.1,20.82,.57],[1008.44,24.33,.55],
  [1003.85,28.53,.71],[1011.27,29.58,.51]].entries()){
  const g=local(d,u,v,r)
  jardineras(g,[0x6a8f40,0x3a7841,0x829b59,0x336344][i%4])
  g.t(0,.76,.54,.031,1.21,hierro)
  g.b(0,1.24,.54,.51,.23,.05,0x3b5e59)
  g.b(0,1.28,.573,.31,.025,.015,cal)
 }
 for(const [u,v] of [[963,16],[969,37.8],[986,36.15],[1017,30]]){
  mesa(local(d,u,v,.16))
 }
 recorrido(d,[[960,-10],[969,-9],[969,2],[975,10],[981,8],[989,5],[995,-14],[1006,-23],[1011,-16],[1026,-25],[1034.5,5,8],[1033,10],[1030,22],[1018,25],[1001,35],[984,38],[979,31],[964,33],[962,23],[961,5]],
 [[975,15,.73],[996,.08,PI],[1009,-1.85,-1.36],[1032,4,PI],[1005,31,.41],[979,37,0]],
 [[965,-2],[976,-12],[990,1],[1005,-6],[1015,-11],[1024,3],[1033,17],[994,17],[976,31],[963,26]])
}
function vista(id,n,dir,u,v,m,k,dibujar,radio){
 const [x,z]=p(u,v),[X,Z]=p(m,k)
 return {id,n,dir,x,z,a:atan2(X-x,z-Z),elevacion:-.054,dibujar,radio}
}
export const castellana=[
 vista('castellana-99','Paseo de la Castellana','Calle 99 · Carreras 58 a 65',605.97,-2.05,620,1.21,d=>{laCastellana(d);palmas(d)},315),
 vista('realismo-99','Realismo Mágico · Galería','Calle 99 · Carreras 65 y 65A',834.8,-4.36,848.94,4.19,d=>{realismo(d);aromaticas(d)},210)
]
