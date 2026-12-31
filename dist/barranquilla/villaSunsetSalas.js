// Sunset View · salas del anuncio de la carrera 49E. La posición de
// estas dos estancias es una hipótesis. Ver norte/villaMas.md.
// +x a la derecha en la foto. z=0 es la cara de la fachada.
const muro=0xe5e5e3,crema=0xd9d2c9,gris=0xbec2c5,acero=0x78858b,
 tubo=0x383c45,negro=0x161a21,caucho=0x262831,metal=0x949fa1,
 blanco=0xf9f8ed,base=.522

export function salasSunset(d,y0,w){
 const altura=base+y0
 // Se mantienen las dos cámaras en ambas calidades. El mobiliario
 // con piezas pequeñas se añade solo en la malla cercana.
 const mampara=0xa65640
 d.planta('sunset-cerramiento',0,altura,0,0,1,c=>{
  c(0,-1.396,-4.646,w,2.694,9.441,mampara)
  c(0,3.302,-4.646,w,.301,9.441,mampara)
  for(const lado of [-1,1])c(lado*(w*.5-.18),1.541,-4.66,.36,3.34,9.444,mampara)
  c(0,1.548,-9.038,w,3.323,.762,muro)
  const vent=[[-2.83,1.016,2.226,2.84],[3.766,1.084,2.287,2.59]]
  let inicio=-w*.5
  for(const [x,y,h,a] of vent){
   const borde=x-a*.5
   c((inicio+borde)/2,1.579,-.045,borde-inicio,3.19,.231,mampara)
   c(x,y*.5-.031,-.045,a+.006,y+.06,.231,mampara)
   c(x,1.677+h/2,-.045,a+.008,3.355-h,.231,mampara)
   for(const n of [-2,-1,0,1,2])c(x+a*n/4,(h+y)/2,.024,n===0?.093:.041,h-y,.179,gris)
   for(const v of [h,y])c(x,v,-.013,a+.056,.047,.24,gris)
   c(x,y-.026,-.088,a+.092,.048,.336,crema)
   inicio=x+a*.5
  }
  c((inicio+w*.5)/2,1.58,-.047,w*.5-inicio,3.18,.23,mampara)
 })
 for(const [u,gym] of [[3.678,false],[-2.83,true]]){
  const x=gym?u:u+.088
  if(d.detalle)d.cristalClaro(x,altura+(gym?1.621:1.685),-.072,
    gym?2.84:2.59,1.16,.024,0xa3d6e4)
  else d.caja(x,altura+(gym?1.621:1.685),-.072,gym?2.84:2.59,1.174,.022,0,acero)
  const viga=(x,y,z,X,Y,Z,r,t)=>d.viga(u-x,altura+y,-z,u-X,altura+Y,-Z,r,t)
  const forma=(x,y,z,t,r,b,h)=>d.tronco(u-x,altura+y,-z,r,b,h,t)
  d.planta(gym?'sunset-gimnasio':'sunset-juegos',u,altura,0,Math.PI,1,c=>{
   const l=gym?-3.08:-1.72,r=gym?3.08:3.048,centro=(l+r)/2
   c(centro,-.073,4.417,r-l,.146,8.53,gym?caucho:crema)
   c(centro,3.186,4.419,r-l,.106,8.53,gym?muro:tubo)
   for(const s of [-1,1]){
    const a=s<0?l:r
    c(a+s*.077,1.56,4.42,.154,3.228,8.54,muro)
    c(a-s*.018,.081,4.416,.056,.151,8.501,gym?tubo:0xb9babb)
   }
   const ventana=gym?0:-.088,y=gym?1.016:1.084,h=gym?2.226:2.287,b=gym?1.42:1.295
   c(centro,y*.5-.008,.199,r-l,y-.013,.076,muro)
   c(centro,(h+3.178)*.5,.199,r-l,3.135-h,.076,muro)
   c((l+ventana-b)/2,(y+h)/2,.19,ventana-b-l,h-y+.114,.085,muro)
   c((r+ventana+b)/2,(y+h)/2,.19,r-ventana-b,h-y+.114,.085,muro)
   if(gym)c(-.056,1.546,.281,.396,3.158,.332,muro)
   if(d.detalle){
    // Juntas de la loseta de caucho y de la baldosa del salón.
    const paso=gym?.301:.562,color=gym?0x101418:0xa8a29e
    for(let i=l+paso;i<r;i+=paso)c(i,.002,4.411,.009,.004,8.43,color)
    for(let i=.23;i<8.65;i+=paso)c(centro,.002,i,r-l,.004,.009,color)
    for(const x of gym?[-1.32,1.37]:[-1.17,1.987]){
     for(const z of [2.06,5.75]){
      const h=gym?2.981:2.811
      c(x,h,z,.198,.065,1.374,gris)
      for(const s of [-1,1]){
       c(x+s*.051,h-.045,z,.042,.038,1.28,blanco)
       c(x,h+.172,z+s*.58,.016,.34,.011,tubo)
      }
     }
    }
   }
   if(gym)gimnasio(c,d.detalle)
   else juegos(c,d.detalle)
  })
  if(!d.detalle)continue
  if(gym)aparatos(viga,forma)
  else{
   for(const x of [-1.36,.154,1.41,2.396])viga(x,3.019,.261,x,3.019,8.32,.029,gris)
   for(const z of [.293,.336,.411])viga(2.713,0,z,2.94,1.448,z,.018,0x674638)
  }
 }
}

function juegos(c,detalle){
 // Ping-pong reglamentario. La red se ve casi de canto desde la puerta.
 const x=.294,z=4.291,p=.272,q=1.847,azul=0x214b7e
 c(-1.239,1.561,5.586,1.031,3.12,.268,muro)
 c(2.935,1.562,3.302,.225,3.103,.282,muro)
 c(x,.702,z,2.74,.098,1.525,0x8e2023)
 c(x,.754,z,2.742,.021,1.528,azul)
 c(x,.836,z,.013,.156,1.81,0x293444)
 c(p,.592,q,2.341,.373,1.302,0x38373e)
 c(p,.797,q,2.358,.064,1.338,0x724c42)
 c(p,.829,q,2.184,.016,1.178,0x916158)
 for(const s of [-1,1])for(const t of [-1,1]){
  c(x+s*.866,.335,z+t*.658,.049,.681,.049,negro)
  c(p+s*.949,.224,q+t*.467,.14,.438,.146,tubo)
 }
 if(!detalle)return
 // Cartela junto a la puerta, vigas vistas y soporte de la pantalla.
 c(-1.134,2.274,5.727,.666,.262,.042,acero)
 c(-1.132,2.273,5.763,.541,.235,.033,crema)
 for(const x of [1.986,4.441,6.867])c(.67,3.014,x,4.747,.201,.244,0x424650)
 for(const y of [1.472,1.824])c(2.981,y,.807,.096,.047,.625,tubo)
 for(const t of [-1,1]){
  c(2.951,1.649,.815+t*.245,.086,.357,.041,tubo)
  c(x+t*1.358,.767,z,.023,.005,1.522,blanco)
  c(x,.767,z+t*.75,2.73,.005,.022,blanco)
  c(x,.761,z+t*.895,.032,.311,.038,acero)
  c(x,.396,z+t*.657,1.722,.035,.041,tubo)
  c(x+t*.861,.226,z,.047,.035,1.292,tubo)
  c(p+t*1.136,.855,q,.081,.069,1.301,tubo)
  c(p,.855,q+t*.621,2.339,.066,.076,tubo)
 }
 c(x,.92,z,.017,.017,1.82,blanco)
 c(x,.767,z,2.735,.006,.008,crema)
}

function gimnasio(c,detalle){
 c(2.846,1.551,2.881,.459,3.112,.633,muro)
 // Banco de pesas y tapizado del asiento en dos cuerpos.
 c(-1.692,.369,4.022,1.728,.129,.409,tubo)
 c(-1.444,.462,4.019,1.199,.083,.4,negro)
 c(-.672,.459,4.018,.292,.091,.401,negro)
 for(const x of [-2.269,-.561]){
  c(x,.047,4.022,.101,.081,.643,metal)
  c(x,.209,4.021,.07,.34,.086,tubo)
 }
 for(const s of [-1,1]){
  c(-2.259,.547,4.021+s*.552,.083,1.065,.086,tubo)
  c(-2.259,.058,4.021+s*.552,.661,.11,.123,negro)
 }
 if(!detalle)return
 // Volantes parcialmente cubiertos, sillines y estribos.
 for(const [x,z] of [[-1.944,1.841],[1.833,.891],[1.738,5.422]]){
  c(x,.261,z,.831,.302,.176,0x384552)
  c(x-.324,.895,z,.254,.076,.204,negro)
  for(const s of [-1,1]){
   c(x+s*.584,.063,z,.077,.114,.491,metal)
   c(x-.085,.258+s*.139,z+s*.143,.233,.038,.114,negro)
  }
  c(x+.416,1.179,z,.063,.112,.212,tubo)
 }
 c(.846,.529,1.038,.048,.916,.042,tubo)
 for(const y of [.146,.536,.922])c(.845,y,1.032,.552,.043,.041,negro)
 c(.847,1.009,1.034,.125,.047,.207,metal)
}
function aparatos(v,forma){
 // La barra y sus discos están alineados con el eje largo de la sala.
 v(-2.265,1.041,2.974,-2.265,1.041,5.048,.028,metal)
 for(const s of [-1,1]){
  const z=4.021+s*.791
  v(-2.265,1.041,z,-2.265,1.041,z+s*.069,.193,negro)
  v(-2.265,1.041,z+s*.069,-2.265,1.041,z+s*.099,.063,metal)
 }
 // Saco, cadenas y cama elástica junto al equipo de cardio.
 forma(2.123,1.306,1.363,negro,.258,.258,1.608)
 forma(2.123,1.976,1.363,tubo,.264,.264,.045)
 for(const s of [-1,1])v(2.123+s*.219,2.108,1.363,2.123,2.508,1.363,.022,tubo)
 v(2.123,2.508,1.363,2.123,3.156,1.363,.018,acero)
 forma(1.811,.166,3.812,0x635457,.575,.575,.109)
 forma(1.811,.223,3.812,caucho,.495,.495,.016)
 for(let i=0;i<6;i++){
  const u=1.811+.51*Math.cos(i*Math.PI/3),z=3.812+.51*Math.sin(i*Math.PI/3)
  forma(u,.073,z,acero,.024,.024,.126)
 }
 for(const [x,z] of [[-1.944,1.841],[1.833,.891],[1.738,5.422]]){
  v(x-.583,.114,z,x+.58,.114,z,.051,metal)
  v(x-.294,.372,z,x-.354,.887,z,.039,acero)
  v(x+.286,.264,z,x+.436,1.176,z,.036,metal)
  v(x+.183,.347,z-.107,x+.183,.347,z+.107,.25,tubo)
  v(x+.183,.347,z+.107,x+.183,.347,z+.132,.183,acero)
  v(x+.409,1.109,z-.245,x+.409,1.109,z+.245,.031,negro)
  for(const s of [-1,1]){
   const h=x>1&&z<2?-.192:.124
   v(x+.411,1.107,z+s*.232,x+.413+h,1.405,z+s*.25,.027,negro)
  }
 }
}
