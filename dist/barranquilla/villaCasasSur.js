// Calle 96A con la carrera 46. Fuentes y alcance en norte/villaCasasSur.md.
// +Z mira hacia el eje de la 96A desde cada acera. Los dos frentes se
// componen por separado para no invertir las escaleras ni las porterías.
const {atan2,PI,sin,cos}=Math
const mel=[-3280.6,-714.7,1.068],tik=[-3243.1,-686,1.068-PI]
const teja=0xb96047,cobre=0xbd6b4f,ladrillo=0xc97957,
 cal=0xf4f2e9,yeso=0xe6e2d9,marfil=0xd9cbbb,metal=0x989997,acero=0x626767,
 perfil=0x353d40,vidrio=0x48616a,reflejo=0x647c83,oscuro=0x29393c

function taller(d,origen){
 d.orientar(...origen)
 const b=(x,y,z,w,h,l,c,a=0)=>d.caja(x,y,z,w,h,l,a,c)
 function jardin(x,y,z,w,l){
  b(x,y,z,w,.396,l,0x984e3b)
  b(x,y+.213,z,w+.05,.067,l+.053,teja)
  b(x,y+.263,z,w-.126,.083,l-.156,0x455b2b)
  const n=Math.ceil(Math.max(w,l)/(d.detalle ? .232 : .547))
  for(let i=0;i<n;i++){
   const u=(i+.5)/n-.5
   d.esfera(x+(w>l?w*u:.121*sin(i)),y+.347+.097*sin(1.742*i),z+(l>w?l*u:.093*cos(i)),
    .263,.214,.262,i%2?0x557432:0x375527)
  }
 }
 // Tendeles finos solo a nivel de la calle para evitar parpadeos en altura.
 function hiladas(x,y,z,w,n,c){
  if(!d.detalle)return
  for(let j=0;j<n;j++)d.perfiles(x,y+.608*j,z,w,.532,.012,8,true,c)
 }
 function balcon(x,y,z,w,c=0x557780){
  b(x,y+.542,z,w,.983,.062,c)
  b(x,y+1.053,z,w+.048,.061,.071,acero)
  d.perfiles(x,y+.538,z+.041,w,1.037,.042,3,false,metal)
 }
 return {b,jardin,hiladas,balcon}
}

function melilla(d){
 const {b,jardin,hiladas,balcon}=taller(d,mel)
 // Vestíbulo acristalado en la esquina con ventana alta sobre el nombre.
 b(-.548,.279,-.181,15.53,1.871,18.884,yeso)
 b(-1.027,2.619,-.155,14.07,2.849,18.339,teja)
 b(-4.679,2.654,9.157,6.779,2.894,.308,0x9f4e39)
 b(-4.717,3.764,9.334,5.847,.406,.073,oscuro)
 hiladas(-4.679,1.532,9.317,6.758,3,0xbf8165)
 for(let i=0;i<5;i++){
  const x=-.548+i*1.386
  b(x,2.634,9.14,1.348,2.788,.117,[vidrio,oscuro,0x202e30,oscuro,vidrio][i])
  if(d.detalle)b(x-.688,2.639,9.226,.046,2.784,.081,metal)
 }
 b(2.216,3.578,9.248,6.977,.058,.069,metal)
 for(const x of [.423,4.066])b(x,2.744,9.251,.059,2.813,.074,metal)
 for(const x of [2.132,2.311])b(x,2.328,9.299,.037,.598,.069,cal)
 b(6.168,2.616,8.966,.993,2.884,.743,teja)
 b(6.083,2.632,4.539,.158,2.792,8.192,oscuro)
 if(d.detalle)for(let j=0;j<6;j++)b(6.185,2.63,.542+j*1.542,.066,2.82,.054,metal)
 b(-.65,4.112,.032,16.754,.288,20.065,cal)
 b(-.656,4.194,10.056,16.781,.273,.102,0xa5533c)
 if(d.detalle){
  d.panel(-4.874,2.866,9.377,0,2.505,.607,'villa-melilla',g=>{
   g.textAlign='center';g.font='italic 108px Georgia'
   g.fillStyle='#472d20';g.fillText('Melilla',516,96)
   g.fillStyle='#e7d4ae';g.fillText('Melilla',512,92)
  })
  for(let j=0;j<7;j++)b(-7.555+j*.942,3.759,9.395,.027,.411,.041,acero)
 }
 // Nueve plantas de vivienda. El lateral derecho se retranquea para
 // que el balcón pueda doblar la esquina sin una columna en la arista.
 b(-.654,17.42,-1.901,16.504,26.472,16.134,teja)
 b(-1.965,17.426,7.389,13.883,26.451,2.621,cobre)
 for(let i=0;i<9;i++){
  const y=4.246+i*2.93,esquina=i===0||i===3||i===4
  b(-.631,y+.094,8.08,16.683,.209,4.106,yeso)
  b(-2.038,y+.391,9.408,13.834,.78,1.431,teja)
  b(-2.036,y+2.833,9.388,13.841,.259,1.486,teja)
  for(let j=0;j<4;j++){
   const x=-7.24+3.443*j,galeria=j===2&&[1,3,5,6].includes(i)
   b(x-1.542,y+1.755,9.366,.342,2.043,1.523,teja)
   if(!galeria)b(x+.173,y+1.751,9.247,3.084,2.017,1.448,teja)
   const z=galeria?8.781:9.991
   b(x+.157,y+1.742,z,3.096,1.991,.065,(i+j)%4===0?reflejo:vidrio)
   if(d.detalle){
    b(x+.152,y+1.741,z+.053,.042,1.988,.054,metal)
    b(x+.155,y+2.706,z+.053,3.093,.041,.056,perfil)
   }
   if(galeria)balcon(x+.162,y+.684,10.021,3.065)
   else{
    b(x+.152,y+1.756,10.087,3.068,.045,.053,acero)
    d.perfiles(x+.152,y+1.278,10.069,3.037,.97,.036,22,false,metal)
   }
  }
  b(4.92,y+1.795,9.396,.321,2.015,1.456,teja)
  if(esquina){
   b(5.024,y+1.483,7.437,.157,2.663,2.531,vidrio)
   b(6.258,y+1.46,6.218,2.562,2.672,.185,oscuro)
   b(6.384,y+.376,9.906,2.653,.758,.432,teja)
   b(7.531,y+.376,8.033,.339,.758,3.745,teja)
   if(d.detalle)b(6.401,y+2.806,8.097,2.55,.097,3.992,marfil)
   balcon(6.347,y+.711,10.056,2.569)
   b(7.589,y+1.218,8.137,.064,.973,3.839,0x5d7b83)
   b(7.585,y+1.761,8.145,.071,.063,3.862,acero)
   for(let j=0;j<3;j++)b(7.631,y+1.206,6.235+1.907*j,.045,1.072,.043,metal)
  }else{
   b(6.347,y+1.484,8.123,2.717,2.957,4.046,teja)
   if(i===1||i>5)b(7.735,y+1.648,8.053,.076,.606,1.206,vidrio)
  }
  for(const z of [-7.491,-4.148,1.371,4.534]){
   b(7.661,y+1.696,z,.144,1.633,2.092,vidrio)
   b(-8.975,y+1.69,z,.142,1.605,2.046,0x536872)
  }
  for(let j=0;j<4;j++)b(-7.192+j*4.246,y+1.736,-10.011,2.442,1.637,.116,vidrio)
 }
 b(7.725,17.48,-1.196,.381,26.552,.625,cobre)
 b(-.633,30.775,.069,16.704,.368,20.168,cal)
 b(-.638,30.997,10.043,16.731,.189,.288,cobre)
 b(-1.321,31.636,-2.585,5.321,1.433,4.229,teja)
 // Antepatio de baldosa a 45 grados y jardinera sobre el semisótano.
 b(-.733,.552,12.467,15.237,1.357,6.578,0xb2a89e)
 b(-.725,1.247,12.472,15.274,.057,6.579,0x854f42)
 b(-.582,1.306,9.931,13.978,.089,1.537,0xcfccc3)
 jardin(6.139,1.403,12.477,.586,5.745)
 jardin(-5.528,1.376,13.073,5.153,4.246)
 b(7.003,.594,11.508,.277,1.591,8.491,teja)
 b(7.021,1.538,11.498,.326,.382,8.504,teja)
 for(let j=0;j<3;j++)b(1.749,1.146-j*.139,15.92+.344*j,5.542,.253,.363,marfil)
 if(d.detalle){
  for(let j=0;j<8;j++)b(-8.251+j*2.076,4.002,9.664,.09,.043,.087,cal)
  for(const s of [-1,1])for(let j=-10;j<=10;j++){
   const k=2.832+.582*j,u=Math.max(-2.86,k-2.517),v=Math.min(5.686,k+2.517)
   if(u<v)d.viga(u,1.279,13.219+s*(u-k),v,1.279,13.219+s*(v-k),.009,0xbd9680)
  }
  for(let j=0;j<17;j++)b(6.146,1.862,10.023+.312*j,.143,.103,.126,j%2?0xba4937:0x668334)
 }
 d.orientar()
}

// Tikay abre la puerta a la derecha de los balcones. El muro volado
// deja libre el rellano de la escalinata, que sube desde la calle.
function tikay(d){
 const {b,jardin,hiladas,balcon}=taller(d,tik)
 b(0,.133,-.528,13.523,1.99,19.734,marfil)
 b(.014,2.405,-.694,12.144,2.661,19.405,cobre)
 b(2.131,2.439,9.063,3.263,2.749,.181,0x263c43)
 for(const x of [.475,3.789])b(x,2.434,9.267,.257,2.82,.945,cal)
 b(2.137,3.687,9.254,3.647,.368,.878,yeso)
 for(let i=0;i<4;i++)b(.639+.993*i,2.195,9.214,.053,2.294,.069,metal)
 b(2.145,3.321,9.197,3.091,.044,.083,metal)
 if(d.detalle){
  for(const x of [2.091,2.216])b(x,2.103,9.297,.042,.634,.062,cal)
  b(.26,2.393,9.198,.181,.314,.106,perfil)
  hiladas(-2.902,1.435,9.016,6.017,4,0xe19c73)
  hiladas(4.973,1.435,9.018,2.037,4,0xe19c73)
 }
 b(.016,3.927,.012,13.812,.403,21.472,yeso)
 b(.023,16.744,-.736,13.596,25.425,19.792,ladrillo)
 // Testeros de ladrillo con huecos pequeños, balcones centrales de losa blanca.
 for(let i=0;i<8;i++){
  const y=4.106+i*3.098
  for(const s of [-1,1]){
   b(4.195*s,y+1.483,9.853,5.262,3.107,1.761,ladrillo)
   b(2.087*s,y+1.478,10.769,.404,.531,.113,oscuro)
   b(5.693*s,y+1.573,10.763,1.994,.702,.118,i%3?vidrio:reflejo)
   if(d.detalle){
    d.perfiles(5.696*s,y+1.566,10.837,1.904,.674,.046,3,false,metal)
    b(5.692*s,y+1.199,10.771,2.105,.058,.192,marfil)
    b(2.071*s,y+1.167,10.803,.556,.067,.197,marfil)
   }
   for(const z of [-8.262,-3.493,2.661,6.587]){
    b(6.831*s,y+1.653,z,.142,1.69,2.164,vidrio)
    if(d.detalle)b(6.927*s,y+1.653,z,.041,1.657,.051,metal)
   }
  }
  b(-.006,y+1.398,9.203,3.095,2.621,.097,i%3===0?oscuro:vidrio)
  b(.028,y+1.372,9.282,.054,2.634,.057,yeso)
  b(-.034,y+.012,9.934,3.179,.277,1.748,cal)
  balcon(-.041,y+.088,10.594,3.018,i%2?0x546f73:0x66818a)
  b(-.01,y+.277,10.658,3.194,.245,.17,yeso)
  for(let j=0;j<3;j++)b(-4.414+j*4.423,y+1.629,-10.694,2.712,1.842,.119,vidrio)
 }
 b(.017,29.006,9.927,13.642,.874,1.719,yeso)
 b(.014,29.438,.009,13.827,.192,21.545,cal)
 b(.073,30.196,-1.638,4.324,1.433,4.891,yeso)
 // Diez contrahuellas de piedra, pasamanos oscuro descentrado y verja
 // sobre el muro lateral. El andén está 0,74 m por debajo del origen.
 b(1.473,.112,10.853,7.87,2.048,3.676,marfil)
 for(let j=0;j<10;j++){
  const z=12.852+.333*j,y=.984-.179*j
  b(2.002,(y-.998)*.5,z,4.967,y+.998,.346,0xc8b79c)
  b(2.003,y,z+.016,5.024,.062,.371,0xe6d4b9)
 }
 b(4.787,.033,14.402,.514,2.178,3.563,0xc4beb1)
 b(4.796,1.179,14.398,.571,.136,3.585,cal)
 d.viga(-.434,2.069,12.611,-.434,.195,16.123,.036,acero)
 for(const j of [0,4,9])b(-.433,1.472-.179*j,12.85+.333*j,.063,.948,.066,acero)
 b(-2.927,-.148,13.814,4.884,1.644,4.783,0xc6c2b6)
 jardin(-2.854,.78,13.76,4.746,4.368)
 b(-2.886,.856,16.036,4.798,.32,.184,yeso)
 for(let j=0;j<3;j++)b(-4.84+2.116*j,.154,16.208,.102,1.58,.097,metal)
 d.perfiles(-2.717,.161,16.215,4.199,1.627,.068,22,false,acero)
 for(const y of [-.46,.857])b(-2.748,y,16.212,4.303,.052,.064,acero)
 for(const y of [1.356,2.74])b(4.963,y,12.413,.064,.064,7.242,acero)
 for(let j=0;j<(d.detalle?40:15);j++)b(4.965,2.071,8.868+j*(d.detalle ? .181 : .505),.048,1.657,.053,acero)
 for(let j=0;j<4;j++){
  const x=-4.475+1.061*j
  d.esfera(x,1.624,14.351,.807,.987,.716,j%2?0x516c33:0x425931)
  if(d.detalle)d.mata(x,1.257,14.358,1.794,j*1.9,j%2?0x5c7c3a:0x46732a)
 }
 d.orientar()
}
function vista([X,Z,A],x,z,u,v,elevacion,alturaJuego,pisosJuego,ancho,nombre){
 const m=X+cos(A)*x+sin(A)*z,l=Z-sin(A)*x+cos(A)*z
 return {n:nombre,x:m,z:l,a:atan2((u-x)*cos(A)+(v-z)*sin(A),(u-x)*sin(A)+(z-v)*cos(A)),
  elevacion,alturaJuego,pisosJuego,radio:111,ocultar:[[X,Z]],
  edificio:{x:X,z:Z,h:alturaJuego,ancho,nombre}}
}
export const villaCasasSur=[
 {id:'villa-melilla',dir:'Calle 96A #46-09',...vista(mel,10,29.2,-1.3,9.6,-.28,30.656,10,16.78,'Edificio Melilla'),
  fuente:'https://cdn2.infocasas.com.uy/repo/img/6a8105c585648_infocdn__102000-1-1783693375jpg.jpg',
  alcance:'Acceso y frente de ladrillo · retiro estimado, fondo y remate aproximados',dibujar:melilla},
 {id:'villa-tikay',dir:'Calle 96A #46-10',...vista(tik,-4.2,28.8,0,10,-.324,29.4565,9,13.76,'Edificio Tikay'),
  fuente:'https://www.somosarango.com/en-venta-tikay',
  alcance:'Escalinata, puerta y balcones · frente par de la calle 96A, costados y fondo aproximados',dibujar:tikay}
]
