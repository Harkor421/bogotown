// Villa Santos. Mykonos y el alzado de las dos torres hacia la 49D.
// El origen corresponde a la huella 751540777. +Z mira a la carrera 49C.
// Referencias, límites y comprobación desde el patinódromo en villaPareja.md.
import {cota} from './terreno.js'

const X=-3574.2,Z=-1080.6,A=-.444
const {sin,cos,atan2,PI,sqrt}=Math
const punto=(u,v)=>[X+cos(A)*u+sin(A)*v,Z-sin(A)*u+cos(A)*v]
const frente=0xf0f1ef,hueso=0xe3e6e3,humo=0xc7cdd0,vidrio=0x50666f,
 baranda=0x587d7d,sombra=0x354652,metal=0x889698,aluminio=0xdde0dc

function mykonos(d){
 d.orientar(X,Z,A)
 const b=(x,y,z,w,h,l,c,a=0)=>d.caja(x,y,z,w,h,l,a,c)
 const base=cota(X,Z),rasante=(u,v)=>cota(...punto(u,v))-base
 const alto=34.6
 // Cuerpo central y alas de ambos extremos. Los retranqueos laterales
 // conservan la garganta de 5,3 m en vez de cerrar toda la planta.
 b(0,15.324,0,40.536,38.548,16.02,frente)
 for(const s of [-1,1]){
  for(const t of [-1,1]){
   b(s*22.886,15.321,t*4.838,5.254,38.546,6.311,hueso)
   b(s*25.408,15.32,t*3.57,.355,38.543,3.71,frente)
  }
  b(s*12.24,35.868,-.68,4.723,2.584,5.791,frente)
  b(s*12.24,37.242,-.68,4.879,.185,5.955,hueso)
  for(let k=0;k<10;k++){
   const y=4.34+3*k
   b(s*20.291,y+1.62,0,.122,1.391,2.082,vidrio)
   for(const t of [-1,1]){
    b(s*25.595,y+1.654,t*3.582,.098,1.366,1.784,vidrio)
    b(s*25.506,y+1.593,t*6.675,.094,1.431,1.222,vidrio)
    if(d.detalle){
     b(s*25.665,y+1.654,t*3.582,.078,1.395,.044,aluminio)
     b(s*25.618,y+.966,t*3.582,.215,.083,1.958,frente)
    }
   }
  }
 }

 // En la cara fotografiada las bandas centrales grises se interrumpen
 // con dos grandes ventanas circulares. Cada hueco se recorta por franjas.
 function ojo(x,y,t){
  const r=1.952,n=d.detalle?40:14
  b(x,y,t*8.298,4.502,r*2+.064,.489,0x818e91)
  for(let j=0;j<n;j++){
   const v=(2*(j+.5)/n-1)*r,u=sqrt(r*r-v*v)
   for(const s of [-1,1])b(x+s*(u+2.247)/2,y+v,t*9.014,2.247-u,2*r/n+.002,1.03,humo)
   const a=2*PI*j/n,c=2*PI*(j+1)/n
   d.viga(x+r*cos(a),y+r*sin(a),t*9.545,x+r*cos(c),y+r*sin(c),t*9.545,d.detalle?.074:.122,aluminio)
  }
  b(x,y,t*8.561,.099,3.935,.076,aluminio)
  b(x,y,t*8.558,3.942,.101,.059,aluminio)
 }
 function terraza(x,y,t,k){
  b(x,y+.037,t*8.775,5.558,.233,1.638,frente)
  b(x,y+1.368,t*8.032,5.484,2.382,.13,k%4?vidrio:sombra)
  b(x,y+.68,t*9.461,5.415,.916,.082,baranda)
  b(x,y+1.179,t*9.487,5.468,.06,.082,metal)
  if(!d.detalle)return
  d.perfiles(x,y+1.367,t*8.119,2.762,2.448,.063,3,false,aluminio)
  d.perfiles(x,y+.671,t*9.526,5.388,1.063,.062,5,false,aluminio)
  b(x,y+2.723,t*8.112,5.492,.301,.217,hueso)
  b(x,y+2.893,t*8.755,.218,.051,.218,metal)
 }
 // La vista documentada es la cara a la carrera 49D (t = −1).
 // En la cara de acceso se prolonga el ritmo de los vanos como aproximación.
 for(const t of [-1,1]){
  b(0,19.376,t*8.828,1.886,30.448,1.698,hueso)
  b(0,34.51,t*8.802,49.365,.365,1.674,frente)
  for(const s of [-1,1]){
   const u=s*12.24
   b(u,17.164,t*8.784,4.49,26.109,1.484,humo)
   ojo(u,32.173,t)
   b(u,34.212,t*8.771,4.495,.234,1.528,humo)
   for(let k=0;k<8;k++){
    const y=5.943+3*k
    b(u,y,t*9.551,1.808,1.188,.084,vidrio)
    if(d.detalle)b(u,y,t*9.619,.05,1.218,.059,aluminio)
   }
   for(const a of [-1,1]){
    const x=u+a*5.001,v=u+a*9.889
    b(v,19.376,t*8.804,4.278,30.421,1.639,frente)
    b(x+a*2.685,19.32,t*8.769,.277,30.697,1.715,hueso)
    for(let k=0;k<10;k++){
     const y=4.34+3*k
     terraza(x,y,t,k)
     b(v,y+1.533,t*9.645,2.279,1.629,.096,k%3?vidrio:sombra)
     if(d.detalle){
      b(v,y+1.535,t*9.726,.057,1.691,.07,aluminio)
      b(v,y+.688,t*9.704,2.525,.077,.246,hueso)
      b(v,y+.967,t*9.867,2.402,.053,.07,metal)
      for(const j of [-1,1])b(v+1.17*j,y+.819,t*9.867,.041,.341,.041,metal)
     }
    }
   }
  }
 }
 // La cota del terreno varía casi cinco metros en el ancho del predio.
 // Las celosías y la tapia posterior siguen el desnivel por módulos.
 for(let j=0;j<16;j++){
  const x=(j-7.5)*3.068,piso=rasante(x,-9.798),h=4.301-piso
  b(x,piso+h*.5-.373,-8.818,3.071,h+.749,1.715,hueso)
  b(x,piso+h*.63,-9.725,2.551,h*.513,.111,sombra)
  if(d.detalle)for(let k=0;k<6;k++)b(x,piso+h*(.398+k*.092),-9.797,2.574,.055,.084,metal)
  const z=-13.754,muro=rasante(x,z)
  b(x,muro+.347,z,3.071,2.419,.354,frente)
  b(x,muro+1.603,z,3.09,.119,.422,humo)
  b(x+1.393,muro+.514,z,.22,2.356,.454,hueso)
 }
 // El portal de la 49C usa la placa del registro. Su diseño es provisional.
 b(0,.306,8.745,48.855,7.955,1.504,hueso)
 for(let i=-4;i<=4;i++){
  const x=5.386*i
  b(x,2.557,9.527,4.998,3.153,.153,vidrio)
  for(const j of [-1,0,1])b(x+j*1.23,2.571,9.63,.067,3.165,.059,aluminio)
  const y=rasante(x,9.923)
  b(x,y-.406,9.69,5.411,2.806,.399,hueso)
 }
 b(-3.393,3.609,11.683,8.892,.471,4.581,frente)
 b(-3.388,3.329,11.531,8.24,.12,4.106,humo)
 for(const j of [-1,1])b(-3.39+j*3.864,1.389,13.44,.413,4.296,.418,frente)
 d.adoquin(-3.383,18.407,6.892,16.913,0xccc5bb)
 d.adoquin(-16.93,19.517,6.335,19.514,0xbbbab1)
 for(let j=0;j<15;j++){
  const x=-26.88+j*3.824,z=27.55,y=rasante(x,z)
  if(x< -21||x> -13&&x< -7||x>1){
   b(x,y+.139,z,3.841,1.611,.46,hueso)
   b(x,y+.995,z,3.855,.108,.595,frente)
   if(d.detalle)d.perfiles(x,y+1.535,z,3.633,.994,.055,22,false,metal)
   b(x,y+2.065,z,3.844,.065,.085,metal)
   b(x,y+.106,z+.644,3.826,.613,.762,0x697947)
  }
 }
 const z=27.625,piso=rasante(4.016,z)
 b(4.016,piso+.741,z,6.651,3.802,.837,humo)
 b(4.016,piso+1.583,z+.455,6.255,1.538,.159,0x435057)
 d.panel(4.016,piso+1.842,z+.56,0,5.393,.691,'nombre-mykonos',g=>{
  g.textAlign='center';g.textBaseline='middle';g.font='500 98px system-ui'
  g.fillStyle='#f6f5ed';g.fillText('M Y K O N O S',512,64,982)
 })
 d.panel(4.016,piso+1.138,z+.566,0,3.308,.419,'placa-mykonos',g=>{
  g.textAlign='center';g.textBaseline='middle';g.font='bold 88px system-ui'
  g.fillStyle='#f6f5ed';g.fillText('99-106',512,64)
 })
 d.orientar()
}

const fuente='https://cdn2.infocasas.com.uy/repo/img/682de8e278eb4_infocdn__ysp6dwcbdxvwdnvupykh6xekmixgqth20jdamihnjpg.jpg'
function camara(u,v,p,q,elevacion){
 const [x,z]=punto(u,v),[m,n]=punto(p,q)
 return {x,z,a:atan2(m-x,z-n),elevacion}
}
export const villaPareja=[
 {id:'villa-mykonos',n:'Mykonos',dir:'Carrera 49C #99-106',fuente,
  alcance:'Vista documentada de la carrera 49D · acceso de la 49C aproximado',
  ...camara(-6.562,41.613,2.419,19.85,-.285),radio:154,
  ocultar:[[X,Z]],residenciaPropia:1002707837,pisosJuego:11,alturaJuego:37.34,
  edificio:{x:X,z:Z,h:37.34,ancho:49.2,encuadre:.557,nombre:'Mykonos'},
  dibujar:mykonos},
 {id:'villa-mykonos-49d',n:'Mykonos · Balcones',dir:'Carrera 49D',fuente,
  alcance:'Cara posterior · vanos circulares y terrazas',...camara(26.26,-26.914,8.15,-9.55,-.558)},
 {id:'villa-skorpio-49d',n:'Skorpio · Balcones',dir:'Carrera 49D',fuente,
  alcance:'Cara posterior · marcos grises y terrazas',...camara(33.89,-26.577,52.38,-10.8,-.58)}
]
