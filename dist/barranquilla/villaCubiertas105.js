// Dos cubiertas inmediatamente al este de las casas de villaTejas106.js.
// La vista de GHL solo documenta las partes altas. Véase norte/villaCubiertas105.md.
const {atan2,sin,cos,hypot}=Math
const A=1.13,C=cos(A),S=sin(A)
const punto=([x,z],u,v)=>[x+C*u+S*v,z-S*u+C*v]
const marfil=0xe7e3dd,blanco=0xf4f1ec,cal=0xdcd8d2,ceniza=0x999b9a,
 metal=0x757979,carbon=0x393b40,vidrio=0x495257,acero=0x656c70,
 vino=0x923340,borde=0x622732,piedra=0xbeb9af
const fuente='https://res.cloudinary.com/logicaghl/image/upload/v1688588281/home_horizontal_h5_L_Hj_Z2_abbca7c999.jpg'

function piezas(d){
 const b=(x,y,z,w,h,l,t)=>d.caja(x,y,z,w,h,l,0,t)
 function ventana(x,y,z,w,h,n,t=marfil){
  b(x,y,z,w+.18,h+.17,.137,t)
  b(x,y,z+.084,w,h,.078,vidrio)
  b(x,y-h/2-.051,z+.097,w+.257,.084,.214,blanco)
  if(!d.detalle)return
  for(let i=1;i<n;i++)b(x+w*(i/n-.5),y,z+.143,.048,h,.044,metal)
  b(x,y+h*.231,z+.145,w,.039,.046,t)
  b(x-w*.256,y,z+.126,w*.477,h*.921,.012,0x516167)
 }
 function porton(x,z,w){
  b(x,1.637,z,w+.351,2.856,.228,cal)
  b(x,1.598,z+.143,w,2.573,.126,acero)
  if(d.detalle){
   for(let i=0;i<17;i++)b(x,.407+i*.144,z+.223,w-.06,.036,.049,metal)
   for(const k of [-1,1])b(x+k*w*.48,1.604,z+.25,.059,2.53,.044,carbon)
  }
 }
 function entrada(x,z){
  b(x,1.598,z,1.774,2.713,.12,blanco)
  b(x,1.587,z+.076,1.516,2.479,.138,carbon)
  b(x+.495,1.801,z+.161,.39,2.006,.111,vidrio)
  b(x,.139,z+.369,2.002,.532,.774,piedra)
  if(d.detalle){
   b(x+.071,1.431,z+.183,.038,.548,.055,ceniza)
   for(let j=0;j<8;j++)b(x-.447,.632+j*.273,z+.159,.557,.232,.041,0x6d5a4a)
  }
 }
 function chapa(x,y,z,w,l,t,perfil,n){
  b(x,y-.091,z,w,.152,l,t)
  for(const k of [-1,1]){
   b(x+k*w*.497,y-.075,z,.109,.214,l+.115,perfil)
   b(x,y-.082,z+k*l*.498,w,.201,.107,perfil)
  }
  if(d.detalle)for(let i=1;i<n;i++)b(x+w*(i/n-.5),y-.008,z,.057,.061,l-.092,perfil)
 }
 return {b,ventana,porton,entrada,chapa}
}

function gris(d){
 const {b,ventana,porton,entrada,chapa}=piezas(d)
 b(0,2.701,-.014,11.144,6.821,7.836,marfil)
 // Terraza abierta delante de la cubierta gris, con un pretil recortado.
 b(0,6.141,.011,11.184,.184,7.911,ceniza)
 b(0,7.563,-.893,11.129,2.874,6.066,cal)
 b(-5.458,6.794,3.016,.217,1.282,1.811,blanco)
 b(5.438,6.695,3.009,.214,1.173,1.804,blanco)
 for(const [x,w,h] of [[-4.219,2.647,1.087],[.804,1.041,1.477],[4.846,1.39,1.148]]){
  b(x,6.172+h*.5,3.877,w,h,.184,marfil)
  b(x,6.189+h,3.879,w+.071,.092,.243,blanco)
 }
 for(const [x,w] of [[-1.307,3.178],[2.747,2.832]]){
  b(x,7.192,3.864,w,.084,.09,carbon)
  d.verja(x,6.69,3.864,w,1,.054,0,acero)
 }
 // Banda oscura, ventanas altas y juntas longitudinales visibles en el zoom.
 b(0,8.927,2.172,11.035,.32,.131,carbon)
 for(const [x,w] of [[-3.598,1.375],[-1.507,.909],[.159,1.364],[3.713,1.992]])
  ventana(x,8.212,2.17,w,1.062,2,cal)
 chapa(0,9.326,-.809,11.364,6.493,ceniza,acero,6)
 for(const k of [-1,1])b(k*5.5,9.112,-.877,.149,.414,6.242,marfil)
 if(d.detalle){
  b(-5.369,8.812,2.437,.38,.785,.385,marfil)
  b(-5.369,9.233,2.437,.413,.099,.432,acero)
  for(let i=-8;i<=8;i++)b(i*.642,9.315,-.842,.036,.037,6.229,0xb1b2b2)
 }
 // Distribución probable de las dos plantas tapadas por el primer plano.
 b(0,3.26,4.019,11.224,.191,.512,blanco)
 for(const x of [-3.41,0,3.41])ventana(x,4.659,3.946,2.331,1.798,3)
 porton(-3.27,3.948,3.457)
 entrada(.027,3.946)
 ventana(3.552,1.882,3.957,2.377,1.375,3)
}

function roja(d){
 const {b,ventana,porton,entrada,chapa}=piezas(d)
 // El costado derecho lleva un patio de 3,8 m de ancho abierto hacia el fondo de la tienda.
 for(const [x,z,w,l] of [[-1.907,-.013,13.868,14.659],[6.927,5.09,3.795,4.475],[6.922,-4.569,3.778,5.345]]){
  b(x,1.316,z,w,3.85,l,marfil)
  b(x,3.197,z,w+.026,.182,l+.043,cal)
 }
 b(-1.885,-.067,-.162,13.911,.889,14.264,piedra)
 b(-1.88,4.601,-4.616,13.876,2.837,5.362,marfil)
 b(6.922,4.644,-4.579,3.775,2.835,5.312,cal)
 b(6.923,4.416,5.062,3.78,2.424,4.444,marfil)
 chapa(0,6.2,-4.797,17.737,5.384,0xb7b7b4,ceniza,5)
 b(-8.779,6.081,-4.597,.166,.298,5.47,blanco)
 // Cuerpo intermedio claro, más elevado que el faldón de color vino.
 b(-1.888,4.231,-.354,13.851,2.01,3.291,cal)
 for(const x of [-6.41,-2.174,2.15])ventana(x,4.473,1.321,2.48,1.169,3,cal)
 chapa(-1.871,5.446,-.302,14.096,3.853,ceniza,metal,6)
 b(-1.901,4.224,4.269,13.839,2.026,5.987,marfil)
 d.tejado(-1.927,5.224,4.084,14.286,.797,6.482,vino,true)
 b(-1.936,5.205,7.334,14.309,.171,.147,borde)
 chapa(6.978,5.8,5.065,3.846,4.611,ceniza,metal,4)
 for(const x of [-6.825,-2.312,2.22])ventana(x,4.281,7.27,2.207,1.317,3)
 ventana(6.925,4.429,7.297,2.115,1.426,2)
 b(-.01,3.262,7.386,17.708,.174,.41,blanco)
 for(const x of [-6.36,-2.534])ventana(x,1.845,7.367,2.337,1.433,3)
 entrada(1.482,7.361)
 porton(6.016,7.368,4.135)
 if(d.detalle){
  b(-8.724,4.507,7.261,.213,1.494,.293,cal)
  for(const x of [-8.735,-4.51,.034,4.901])b(x,1.796,7.412,.214,2.84,.324,cal)
  for(let i=0;i<6;i++)b(-8.825,4.718+i*.121,-5.676,.084,.066,1.347,metal)
 }
}

function casa(id,n,dir,p,w,h,pisos,v,o,dibujar,alcance){
 const [x,z]=punto(p,-.947,v),[u,r]=punto(p,.196,o)
 const [ax,az]=punto(p,-14.38,17.29)
 return {id,n,dir:'Calle 105 #50-'+dir+' · Villa Santos',x,z,a:atan2(u-x,z-r),
  elevacion:-atan2(.428*h-1.98,v-o),radio:112,alturaJuego:h,pisosJuego:pisos,
  ocultar:[p],fuente,alcance,
  edificio:{x:p[0],z:p[1],h,ancho:w,encuadre:.54,nombre:n},
  perspectivas:[{vista:'cubierta',nombre:'Vista de la cubierta',origen:p,
   ojo:[ax,h+12.59,az],rumbo:atan2(p[0]-ax,az-p[1]),
   inclinacion:atan2(12.96,hypot(ax-p[0],az-p[1])),campo:49}],
  dibujar(d){d.orientar(...p,A);try{dibujar(d)}finally{d.orientar()}}
 }
}

export const villaCubiertas105=[
 casa('villa-105-cubierta-gris','Terraza y cubierta gris','15',[-3936.8,-1467.9],11.26,9.36,3,10.988,3.997,gris,
  'Cubierta y parte de la terraza por posición en la panorámica de GHL. Fachada baja y dirección estimadas.'),
 casa('villa-105-cubierta-vino','Cubierta roja de la 105','39',[-3932.3,-1485.1],17.81,6.24,2,14.563,7.392,roja,
  'Cubiertas del fondo de la panorámica de GHL. Asignación probable. Los vanos y los accesos se estiman.')
]
