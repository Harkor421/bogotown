// Aberdeen · calle 94 #59-56. Foto y posición en norte/rioAberdeen.md.
// El giro se tomó del lado largo del edificio, oblicuo respecto a la calle.
const X=-2137.3,Z=-1825.3,A=-2.204
const {sin,cos,atan2}=Math
const punto=(x,z)=>[X+x*cos(A)+z*sin(A),Z-x*sin(A)+z*cos(A)]
const cimiento=3.733,paso=3.108,H=cimiento+3*paso+.205
const crema=0xede2c8,marfil=0xf3ead7,arena=0xd8c7a9,vino=0x974143,rosa=0xb3595e
const terracota=0x96463e,granate=0x763739,metal=0xcaccca,blanco=0xf2f3ef
const vidrio=0x273942,bronce=0x593232,oscuro=0x302829

function ventana(c,x,y,z,w,h,n,tono,cerca){
 c(x,y,z,w,h,.088,bronce)
 c(x,y,z+.052,w-.123,h-.104,.057,tono)
 c(x,y-h*.5,z+.041,w+.041,.082,.164,arena)
 for(let i=1;i<n;i++)c(x+w*(i/n-.5),y,z+.091,.072,h-.056,.07,bronce)
 if(!cerca)return
 for(const s of [-1,1]){
  c(x+s*w*.491,y,z+.077,.049,h,.067,bronce)
  c(x,y+s*h*.488,z+.081,w,.045,.05,bronce)
 }
 if(n>=3){
  c(x-w*.339,y,z+.087,w*.21,h-.134,.023,0x687076)
  c(x-w*.393,y,z+.103,.094,h-.143,.021,0x998f83)
 }
}

// El molde reúne los paños repetidos de los tres pisos sobre el acceso.
// Las esquinas crema llevan rendijas altas justo debajo del forjado.
function vivienda(c,cerca){
 c(0,.096,5.833,20.523,.218,2.167,marfil)
 c(0,3.001,5.782,20.43,.211,2.028,crema)
 c(.031,1.546,5.805,1.693,3.105,2.098,crema)
 for(const s of [-1,1]){
  // Sobre el jardín, el peto cambia de altura junto al hueco de las barras.
  ventana(c,s*3.207,1.533,4.861,4.328,2.606,4,s<0?0x35424e:0x232d39,cerca)
  c(s*3.307,.509,6.79,4.875,.596,.235,rosa)
  c(s*4.402,1.217,6.783,2.707,.85,.227,rosa)
  c(s*5.65,1.558,5.842,.211,2.721,2.063,crema)
  for(const y of [.927,1.327])
   c(s*1.971,y,6.777,2.293,.117,.137,marfil)
  c(s*4.397,1.662,6.793,2.756,.075,.266,0xca7776)
  if(cerca){
   c(s*3.269,.269,6.914,4.758,.047,.038,vino)
   c(s*1.904,1.112,6.741,.078,.543,.088,crema)
   c(s*3.178,.23,5.81,4.408,.047,1.665,arena)
  }
  // Dos ranuras con carpintería oscura y muro continuo por debajo.
  c(s*7.882,1.157,5.797,4.33,2.185,2.083,crema)
  c(s*7.882,2.972,5.804,4.326,.277,2.076,crema)
  for(const x of [5.806,7.97,9.992])
   c(s*x,2.524,5.804,x===7.97?.637:.173,.728,2.077,crema)
  for(const x of [6.781,9.073]){
   c(s*x,2.535,5.921,1.832,.598,1.164,0x342b26)
   if(cerca)c(s*x,2.533,6.519,.06,.547,.057,bronce)
  }
  // La esquina lateral roja queda retirada respecto al paño crema.
  ventana(c,s*11.424,1.577,4.839,1.795,2.375,2,vidrio,cerca)
  c(s*11.361,.214,5.112,2.593,.422,.701,vino)
  c(s*10.239,1.602,5.126,.436,3.161,.672,vino)
  c(s*12.456,1.602,4.964,.383,3.161,.406,vino)
  for(let i=0;i<3;i++){
   const z=-4.459+i*3.59
   c(s*12.626,1.512,z,.089,1.729,2.297,vidrio)
   c(s*12.713,.643,z,.213,.096,2.424,arena)
   if(cerca)for(const k of [-1,0,1])
    c(s*12.697,1.495,z+1.138*k,.072,1.739,.045,bronce)
  }
  for(const u of [2.144,6.063,10.413]){
   c(s*u,1.495,-6.839,2.651,1.58,.078,0x354149)
   c(s*u,.716,-6.906,2.833,.108,.154,arena)
   if(cerca)c(s*u,1.519,-6.903,.043,1.58,.058,bronce)
  }
 }
}
function edificio(d,c){
 c(0,(H-1.08)*.5,-.992,25.222,H+1.08,11.603,crema)
 c(0,1.396,4.272,25.304,4.677,1.257,vino)
 c(0,1.326,4.327,2.996,4.393,1.194,granate)
 ventana(c,0,2.305,4.954,2.511,2.572,2,0x1b2225,d.detalle)
 for(const s of [-1,1]){
  c(s*1.566,1.494,4.833,.352,4.367,1.104,terracota)
  c(s*6.967,1.41,4.899,10.545,4.562,.281,vino)
  for(const x of [5.98,9.614])
   ventana(c,s*x,2.747,5.054,1.831,1.178,2,0x292e2f,d.detalle)
  if(d.detalle){
   for(let j=0;j<16;j++)c(s*9.614-.832+.111*j,2.729,5.189,.027,1.162,.034,oscuro)
   for(const y of [2.262,3.225])c(s*9.614,y,5.189,1.787,.034,.035,oscuro)
   c(s*.061,2.222,5.107,.033,.483,.055,metal)
  }
 }
 for(let j=0;j<3;j++)d.planta('riomar-aberdeen',0,cimiento+j*paso,0,0,1,
  emitir=>vivienda(emitir,d.detalle))
 c(0,H-.102,-.797,25.453,.19,12.272,marfil)
 c(0,H-.106,6.115,20.23,.189,1.634,marfil)
}

function seto(d,x,y,z,w,altura){
 const n=Math.ceil(w/(d.detalle?.284:.656)),r=w*.648/n
 for(let i=0;i<n;i++){
  const u=x+(i+.5-n*.5)*w/n,t=.5+.5*sin(i*2.115+x)
  d.esfera(u,y+altura*.45,z+.031*cos(i),r,altura*(.5+t*.064),.368,
   i%4?0x42642a:0x5e792f)
  if(d.detalle)d.mata(u,y+altura*.41,z+.15,.324+t*.239,x+i*2.4,
   i%3?0x608537:0x83a244)
 }
}
function acceso(d,c){
 // Dos tramos blancos. Desde el vestíbulo se baja primero al descanso
 // del jardín. El segundo tramo tiene peldaños junto al plano inclinado.
 c(-.027,.417,6.537,4.73,1.222,3.167,terracota)
 c(-.015,1.084,6.576,4.724,.146,3.159,blanco)
 for(let i=0;i<5;i++){
  const y=1.023-i*.138,z=8.315+i*.357
  c(-.154,y-.328,z,3.138,.65,.371,0xe1dfd7)
  c(-.154,y-.024,z+.009,3.152,.058,.369,blanco)
 }
 for(const x of [-1.649,1.332]){
  d.viga(x,1.987,6.941,x,1.987,8.049,.032,metal)
  d.viga(x,1.987,8.049,x,1.306,9.984,.032,metal)
  d.viga(x,1.987,8.043,x,1.169,8.043,.031,metal)
  d.viga(x,1.307,9.947,x,.348,9.947,.031,metal)
 }
 c(-.156,-.096,10.742,3.183,1.097,1.872,blanco)
 c(1.012,.438,11.621,.914,.196,.164,terracota)
 const n=d.detalle?68:21,desde=11.654,l=3.853
 for(let i=0;i<n;i++){
  const t=i/n,h=.451-.966*t,z=desde+(t+.5/n)*l
  c(-.839,(h-.996)*.5,z,1.224,h+.996,l/n+.016,blanco)
 }
 for(let i=0;i<8;i++){
  const h=.342-i*.12,z=desde+(i+.5)*l/8
  c(.162,(h-.981)*.5,z,.777,h+.981,l/8+.004,0xe5e4dd)
  c(.162,h-.018,z+.014,.785,.052,l/8+.009,blanco)
 }
 c(-.466,-.724,16.482,2.044,.401,1.972,0xd6d4cb)
 d.viga(1.332,1.306,9.984,.512,1.293,9.984,.033,metal)
 d.viga(.512,1.293,9.984,.512,1.293,11.646,.033,metal)
 d.viga(.512,1.293,11.646,.512,.315,15.496,.033,metal)
 for(let i=0;i<=2;i++){
  const z=desde+i*l*.5,h=.441-.483*i
  d.viga(.512,h-.131,z,.512,h+.854,z,.029,metal)
 }
 // Muretes bajos, jardineras de obra a dos alturas y área de césped.
 for(const s of [-1,1]){
  const dx=s<0?-7.16:7.133
  c(dx,.087,5.769,10.428,1.465,1.435,terracota)
  c(dx,.816,5.787,10.568,.083,1.515,0xad5449)
  seto(d,dx,.817,6.096,10.169,.338)
  c(s*3.495,.097,7.069,2.276,1.281,2.248,terracota)
  c(s*3.495,.731,7.071,2.342,.07,2.302,rosa)
  seto(d,s*3.51,.749,7.547,2.234,.294)
 }
 for(const [x,w,z,f] of [[-8.031,12.629,10.592,8.322],[7.95,13.119,10.592,8.322],[-1.588,.267,13.222,3.062],[.973,.84,13.222,3.062]]){
  c(x,-.381,z,w,1.488,f,terracota)
  c(x,.389,z,w-.058,.079,f-.113,0x819d43)
  c(x,.366,z+f*.5,w,.091,.16,0xb36a57)
 }
 // Dos bandas de vegetación separadas por el andén y un paso libre.
 for(const [x,w] of [[-7.737,11.972],[7.306,12.931]]){
  // La banda de césped sigue la pendiente de la calle 94.
  const n=Math.ceil(w/1.409),l=w/n
  for(let j=0;j<n;j++){
   const u=x+l*(j+.5-n*.5),f=2.417+.047*u,y=-.516+.021*u
   c(u,y-.274,14.824+f*.5,l+.003,.548,f,0x779243)
   seto(d,u,y,15.346,l,.576)
   seto(d,u,y,14.461+f,l,.39)
  }
 }
 for(let j=0;j<5;j++){
  const x=4.807+j*.32,z=10.484+sin(2.42*j)*.435
  // Palmas agrupadas en la plataforma del jardín.
  d.arbol(x,z,6.61+j*.617,'palma')
 }
 for(const [x,z,h] of [[-5.517,9.756,7.297],[10.842,11.274,8.382],[-11.441,12.431,6.729]])
  d.arbol(x,z,h,'palma')
 d.orientar()
 for(const [x,z,h,p] of [[-4.211,16.476,11.284],[8.546,16.432,10.631],[12.742,16.503,7.91,1],
  [-11.479,16.483,7.64,1],[-2.336,16.481,5.44,1],[2.433,16.481,4.27,1]])
  d.arbol(...punto(x,z),h,p?'palma':'copa')
}

const [x,z]=punto(-.306,23.338),[u,v]=punto(.022,5.627)
export const rioAberdeen=[{
 id:'riomar-aberdeen',n:'Edificio Aberdeen',dir:'Calle 94 #59-56 · Altos de Riomar',
 x,z,a:atan2(u-x,z-v),elevacion:-.242,radio:114,
 pisosJuego:4,alturaJuego:H,ocultar:[[X,Z]],
 edificio:{x:X,z:Z,h:H,ancho:25.3,encuadre:.528,nombre:'Edificio Aberdeen'},
 alcance:'Balcones, muros crema y rojos, acceso, rampa y palmeras en foto. Altura y extremo izquierdo estimados',
 fuente:'https://rematandobienes.com/remates-judiciales/apartamento-402-calle-94-59-56-edificio-aberdeen-en-barranquilla/',
 dibujar(d){
  d.orientar(X,Z,A)
  const c=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
  edificio(d,c)
  acceso(d,c)
 }
}]
