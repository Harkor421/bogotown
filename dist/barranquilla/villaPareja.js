// Villa Santos. Mykonos y el alzado de las dos torres hacia la 49D.
// El origen corresponde a la huella 751540777. +Z mira a la carrera 49C.
// Referencias, límites y comprobación desde el patinódromo en villaPareja.md.
import {cota} from './terreno.js'

const X=-3574.2,Z=-1080.6,A=-.444
const {sin,cos,atan2,PI,sqrt}=Math
const punto=(u,v)=>[X+cos(A)*u+sin(A)*v,Z-sin(A)*u+cos(A)*v]
const frente=0xf0f1ef,hueso=0xe3e6e3,humo=0xc7cdd0,vidrio=0x50666f,
 baranda=0x587d7d,sombra=0x354652,metal=0x889698,aluminio=0xdde0dc

// Elementos que se ven separados en la foto del balcón de Sunset.
// En cada predio las alturas se expresan respecto al origen de su torre.
export function vaso49C(d,x,y,z,w,l){
 d.caja(x,y-.091,z,w+.398,.177,l+.398,0,0xe6d5b6)
 d.caja(x,y+.016,z,w,.062,l,0,0x2086ab)
 d.losa(x,y+.053,z,w,l,(g,a,b)=>{
  const f=g.createLinearGradient(0,0,0,b)
  f.addColorStop(0,'#307f9e');f.addColorStop(.47,'#5fc5d6');f.addColorStop(1,'#348eac')
  g.fillStyle=f;g.fillRect(0,0,a,b)
  g.lineWidth=2;g.strokeStyle='rgba(208,246,255,.36)'
  for(let i=0;i<241;i++){
   const u=a*(.5+.496*cos(i*1.717)),v=b*(.5+.472*sin(i*2.398))
   g.beginPath();g.moveTo(u,v);g.quadraticCurveTo(u+16,v+5,u+32,v-2);g.stroke()
  }
 },true)
 for(const s of [-1,1]){
  d.caja(x+s*(w+.21)/2,y+.063,z,.212,.133,l+.412,0,frente)
  d.caja(x,y+.061,z+s*(l+.21)/2,w,.137,.212,0,frente)
 }
}

// Una cubierta por cada fila. Se conservan los vanos libres del parqueadero.
// Los coches son siluetas de contexto, sin identificar vehículos concretos.
export function cubierta49C(d,x,y,z,n,coches){
 const paso=2.687
 for(let j=0;j<n;j++){
  const u=x+(j-(n-1)*.5)*paso
  d.planta('cubierta-49c',u,y,z,0,1,b=>{
   b(0,2.581,0,paso+.005,.132,4.827,frente)
   b(0,2.463,1.982,paso+.005,.129,.104,metal)
   b(0,2.463,-1.982,paso+.005,.129,.104,metal)
   b(1.302,1.254,-1.921,.079,2.525,.078,metal)
   if(d.detalle)b(1.306,.012,.633,.052,.021,4.512,frente)
  })
  if(!d.detalle||!coches.includes(j))continue
  d.planta('estacion-49c-'+j%2,u,y,z+.374,0,1,b=>{
   const c=j%2?0x898d91:0xd8dbdc
   b(0,.534,0,1.756,.719,4.091,c)
   b(0,1.144,-.161,1.628,.514,2.206,0x374049)
   b(0,1.406,-.183,1.621,.095,2.047,c)
   for(const s of [-1,1]){
    b(s*.631,.688,2.059,.429,.131,.049,0xefe9d8)
    for(const t of [-1,1])b(s*.761,.227,t*1.247,.302,.417,.553,0x26272b)
   }
  })
 }
 d.caja(x-paso*n*.5+.042,y+1.254,z-1.921,.079,2.525,.078,0,metal)
}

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
  if(t>0)b(x,y,9.514,4.43,1.123,.153,humo)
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
 // Hay una referencia para cada cara. En la 49C (t = +1) los
 // paños horizontales ocupan casi todo el ancho bajo los círculos.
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
    b(u,y,t*9.551,t>0?4.126:1.808,1.188,.084,vidrio)
    if(t>0&&d.detalle)for(const a of [-1,1])b(u+a*1.073,y,9.614,.041,1.216,.058,aluminio)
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
 // Lado 49C. La terraza se eleva sobre el sótano. El muro lateral
 // absorbe el desnivel sin inclinar ni la lámina ni los automóviles.
 const piso=4.161
 b(0,1.559,8.745,48.855,5.311,1.504,hueso)
 for(let i=-4;i<=4;i++){
  const x=5.386*i
  b(x,2.557,9.527,4.998,3.153,.153,vidrio)
  for(const j of [-1,0,1])b(x+j*1.23,2.571,9.63,.067,3.165,.059,aluminio)
 }
 b(.809,.518,17.122,54.526,7.106,14.972,hueso)
 b(.809,piso-.053,17.122,54.535,.106,14.981,0xc2b7a7)
 b(-11.492,piso+.031,16.658,29.926,.072,14.025,0xe4d7bd)
 // Mykonos, vaso 1002707835. A la derecha hay una fila cubierta y,
 // entre la torre y la medianera, una zona verde con juegos.
 vaso49C(d,-6.324,piso+.08,20.116,12.202,3.987)
 for(let i=0;i<4;i++)d.planta('tumbona-mykonos',-10.728+i*2.092,piso+.079,15.912,0,1,b=>{
  b(0,.213,0,.717,.198,1.986,0x9d8669)
  b(0,.374,-.668,.72,.26,.718,0x81715b)
 })
 cubierta49C(d,15.176,piso,13.234,7,[0,1,4,5,6])
 b(27.348,1.925,10.672,3.186,4.365,19.361,hueso)
 b(27.35,piso+.039,10.672,3.107,.114,19.366,0x76935d)
 for(const z of [8.752,9.938])for(const x of [26.485,27.687])b(x,piso+.97,z,.087,1.915,.087,metal)
 b(27.086,piso+1.933,9.345,1.611,.26,1.561,0xd96b4f)
 b(27.086,piso+.913,9.345,1.356,.144,1.34,0xeea844)
 for(let i=-2;i<=2;i++)d.viga(27.086+.196*i,piso+.873,9.911,27.086+.196*i,piso+.182,11.587,.153,0xf5b638)
 // Caseta central de cubierta plana, escalones de la acera y dos
 // marquesinas con franjas de sombra en el borde del cerramiento.
 b(3.798,2.221,23.397,7.173,5.871,9.985,hueso)
 b(4.03,5.313,23.482,7.956,.397,10.634,frente)
 b(4.027,5.561,23.484,7.809,.113,10.424,0xbdb7a7)
 b(3.751,2.442,28.416,6.548,3.35,.141,sombra)
 for(let i=-2;i<=2;i++)b(3.751+i*1.245,2.498,28.507,.089,3.313,.077,metal)
 for(let i=0;i<5;i++)b(3.582,.842-i*.091,28.511+i*.312,4.624,.513+i*.036,.323,0xb7a998)
 for(const [x,w] of [[-11.753,22.231],[15.235,15.249]]){
  b(x,3.927,25.923,w,.209,2.828,frente)
  if(d.detalle)for(let i=0;i<w/.617-1;i++)b(x-w*.5+.453+.617*i,4.071,25.973,.106,.144,2.717,humo)
 }
 // La línea de verja une los dos vértices frontales de la parcela
 // 1002707837. Los paneles cortos se adaptan a la pendiente.
 const borde=x=>29.36-(x+28.89)*.31/59.54
 function reja(l,r){
  const n=Math.ceil((r-l)/3.2),w=(r-l)/n
  for(let j=0;j<n;j++){
   const x=l+w*(j+.5),z=borde(x),y=rasante(x,z)
   b(x,y+.084,z-.241,w+.005,1.31,.458,hueso)
   b(x,y+.738,z-.231,w+.01,.089,.522,frente)
   if(d.detalle)d.verja(x,y+1.346,z-.214,w,1.122,.053,0,metal)
   b(x,y+1.93,z-.214,w,.068,.088,metal)
   b(x,y+.219,z+.297,w-.02,.648,.587,0x5d783d)
  }
 }
 reja(-28.89,-.536)
 reja(6.999,16.99)
 reja(22.729,30.65)
 b(19.858,2.866,borde(19.858)-.183,5.802,2.584,.134,aluminio)
 for(let i=0;i<7;i++)b(19.858,2.043+i*.308,borde(19.858)-.11,5.802,.074,.076,humo)
 for(const x of [-1.753,1.114,6.445,16.883,22.951]){
  const z=borde(x)-1.782
  d.orientar(...punto(x,z),A);d.arbol(0,0,x<2?4.667:3.916,'palma')
 }
 d.orientar(X,Z,A)
 const z=borde(9.63)-.474,p=rasante(9.63,z)
 b(9.63,p+.841,z,5.242,3.373,.79,humo)
 b(9.63,p+1.502,z+.424,4.936,1.612,.091,0x435057)
 d.panel(9.63,p+1.809,z+.487,0,4.571,.604,'nombre-mykonos',g=>{
  g.textAlign='center';g.textBaseline='middle';g.font='500 98px system-ui'
  g.fillStyle='#f6f5ed';g.fillText('M Y K O N O S',512,64,982)
 })
 d.panel(9.63,p+1.147,z+.487,0,2.58,.36,'placa-mykonos',g=>{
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
  alcance:'Dos alzados, piscina y parqueadero desde Sunset 100 · rótulo y alturas estimados',
  ...camara(3.747,43.416,6.339,20.292,-.28),radio:154,
  ocultar:[[X,Z]],residenciaPropia:1002707837,pisosJuego:11,alturaJuego:37.34,
  edificio:{x:X,z:Z,h:37.34,ancho:49.2,encuadre:.557,nombre:'Mykonos'},
  dibujar:mykonos},
 {id:'villa-mykonos-49d',n:'Mykonos · Balcones',dir:'Carrera 49D',fuente,
  alcance:'Cara posterior · vanos circulares y terrazas',...camara(26.26,-26.914,8.15,-9.55,-.558)},
 {id:'villa-skorpio-49d',n:'Skorpio · Balcones',dir:'Carrera 49D',fuente,
  alcance:'Cara posterior · marcos grises y terrazas',...camara(33.89,-26.577,52.38,-10.8,-.58)}
]
