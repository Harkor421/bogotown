// Dos frentes sobre el costado impar de la carrera 49C, entre la 98 y la 99.
// Alcance de la foto y contradicciones de nomenclatura en norte/villa49C98.md.
import {cota} from './terreno.js'
const {cos,sin,atan2}=Math
const X=-3382.15,Z=-916.4,A=2.69265,C=cos(A),S=sin(A)
const mapa=(u,v)=>[X+C*u+S*v,Z-S*u+C*v]
const nivel=(u,v)=>cota(...mapa(u,v))-cota(X,Z)
const limite=(a,b,z,f)=>[...mapa(a,z),...mapa(a,f),...mapa(b,f),...mapa(b,z)]
const arena=0xe5d4ad,crema=0xf0dfb9,cal=0xf3efe4,gris=0xc9c6bb,
 metal=0x474138,marfil=0xcfc9b4,vidrio=0x574f48,miel=0xa38d72,
 terracota=0xb96751,sombra=0x382e26
const fuente='https://evendo.com/locations/colombia/barranquilla/villa-santos/shop/tienda-mercadito-de-villa-santos'

function taller(d){
 d.orientar(X,Z,A)
 const b=(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
 function ventanal(x,y,z,w,h,tinte,n){
  b(x,y,z,w+.12,h+.12,.126,metal)
  b(x,y,z+.057,w,h,.068,tinte)
  b(x,y-h/2-.086,z+.017,w+.24,.124,.227,crema)
  if(d.detalle){
   for(const s of [-1,1]){
    b(x+s*w*.5,y,z+.112,.057,h+.136,.082,metal)
    b(x,y+s*h*.5,z+.109,w,.051,.077,metal)
   }
   for(let i=1;i<n;i++)b(x+w*(i/n-.5),y,z+.118,.054,h,.062,metal)
   if(tinte===miel||tinte===0x998770)
    d.perfiles(x,y,z+.087,w-.026,h-.06,.017,8,true,0xb39f83)
   else b(x,y+.29*h,z+.122,w,.043,.043,metal)
  }
 }
 function reja(a,m,y,z,h,color,n){
  const w=(m-a)/n
  for(let j=0;j<n;j++){
   const x=a+w*(j+.5)
   b(x,y+.086,z,w,.079,.079,color)
   b(x,y+h-.055,z,w,.081,.084,color)
   b(x-w/2,y+h/2,z,.067,h,.071,color)
   if(d.detalle)d.perfiles(x,y+h/2,z,w-.081,h-.073,.044,22,false,color)
   else for(let i=1;i<6;i++)b(x+w*(i/6-.5),y+h/2,z,.051,h-.086,.042,color)
  }
  b(m,y+h/2,z,.065,h,.076,color)
 }
 return {b,ventanal,reja}
}

// Copa de poda casi circular con bifurcación visible desde la calzada.
function copa(d,x,z,h,r){
 const y=nivel(x,z),f=h-r
 d.tronco(x,y+.54*f,z,.16,.13,f*1.16,0x65503b)
 for(const k of [-1,1])d.viga(x,y+.57*f,z,x+k*r*.517,y+f,z+k*.13,.085,0x4d3d30)
 d.esfera(x,y+f,z,r,r*.936,r*.961,0x395a2d)
 if(!d.detalle)return
 for(let i=0;i<19;i++){
  const a=i*2.39996,v=(i-9)/12,t=r*.68*Math.sqrt(1-v*v)
  d.esfera(x+t*cos(a),y+f+r*v*.81,z+t*sin(a),r*.39,r*.387,r*.412,
   [0x486a35,0x577636,0x395435,0x476131][i%4])
 }
}
// Poste de hormigón y las dos reservas de cable visibles a la izquierda.
// Las acometidas terminan en este frente sin prolongar una red inventada.
function poste(d,b){
 const x=-1.006,z=5.795,y=nivel(x,z)
 d.tronco(x,y+4.177,z,.168,.133,8.748,0x9f9c91)
 if(!d.detalle)return
 const cable=0x302f31
 // Flecha entre los dos extremos visibles de la foto.
 for(const [a,m,h,w] of [[-5.84,10.03,5.027,4.354],[-5.84,10.038,4.818,4.071],[-5.84,10.27,4.413,4.001]]){
  const punto=t=>[a+t*(m-a),y+h+(w-h)*t-.868*t*(1-t),z-.26*t]
  for(let j=0;j<9;j++)d.viga(...punto(j/9),...punto((j+1)/9),.019,cable)
 }
 for(const h of [3.692,4.772,5.013,6.61,7.787]){
  d.tronco(x,y+h,z,.176,.175,.084,metal)
 }
 for(const [u,h,r] of [[-.226,4.91,.253],[.324,3.972,.237],[.398,4.94,.174]]){
  const punto=t=>[x+u+r*cos(t),y+h+r*sin(t),z+.136]
  for(let i=0;i<14;i++)d.viga(...punto(i*Math.PI/7),...punto((i+1)*Math.PI/7),.034,cable)
  d.viga(...punto(1.574),x,y+h+r+.143,z+.131,.022,cable)
 }
 for(const [u,h,t] of [[-6.897,5.028,5.153],[.861,3.992,5.013],[6.317,4.659,4.784]]){
  const punto=a=>[x+a*(u-x),y+t+a*(h-y-t)-.54*a*(1-a),z*(1-a)+.189*a]
  for(let i=0;i<5;i++)d.viga(...punto(i/5),...punto((i+1)/5),.014,cable)
  b(u,h,.081,.089,.117,.243,metal)
 }
}
// La proyección de referencia está en villa49C98.md. El punto de
// llegada a pie se conserva en el andén para que la foto sea opcional.
const foto49={vista:'foto',nombre:'Dos casas y el portón desde la 49C',origen:[X,Z],
 ojo:[mapa(4.3166,14.18887)[0],3.06885,mapa(4.3166,14.18887)[1]],
 rumbo:-A-.02849,inclinacion:.16376,campo:59.82376,encuadre:278/483.22497}

function casas(d){
 const {b,ventanal,reja}=taller(d)
 // El plano inferior retrocede bajo la viga amarilla. Entre los dos
 // cuerpos sobresale un paño blanco por encima de la cornisa.
 b(0,2.547,-7.629,15.083,7.387,12.813,arena)
 b(0,4.83,-.677,15.113,2.719,1.128,crema)
 b(0,3.791,-.687,15.14,.493,1.245,crema)
 b(0,3.538,-.659,15.119,.037,1.212,0x947d5e)
 b(0,4.346,-.111,15.124,.173,.175,arena)
 b(0,6.273,-7.065,15.182,.158,13.97,gris)
 b(0,6.362,-.097,15.16,.139,.206,crema)
 b(.022,5.433,-.072,2.067,3.291,.181,cal)
 b(.022,7.119,-.132,2.189,.124,.376,gris)
 b(.022,3.814,-.046,2.169,.293,.393,cal)
 b(.014,1.689,-.556,.944,3.876,.847,crema)
 b(.014,1.689,-.106,.548,3.842,.051,arena)
 for(const s of [-1,1]){
  b(s*7.301,1.802,-.652,.494,3.579,1.164,crema)
  b(s*3.812,1.7,-.915,6.611,3.871,.631,s===1?crema:0xd1c09c)
  b(s*3.824,.053,-.776,6.635,.296,.896,gris)
  b(s*4.364,6.435,-1.921,1.161,.423,1.942,arena)
  b(s*4.364,6.634,-1.921,1.236,.102,1.997,gris)
  ventanal(s*2.131,5.319,-.111,1.984,1.061,s<0?vidrio:miel,2)
  ventanal(s*5.35,5.171,-.103,2.396,1.138,s<0?miel:vidrio,3)
  const u=s*5.784
  b(u,1.276,-.568,1.382,2.441,.163,sombra)
  b(u,1.286,-.492,1.166,2.312,.088,0x735744)
  b(u,.137,-.177,1.663,.205,.85,terracota)
  if(d.detalle){
   b(u,1.585,-.447,.828,1.324,.058,vidrio)
   b(u+s*.491,1.211,-.418,.037,.251,.07,marfil)
   b(u-s*1.041,2.282,-.489,.221,.217,.231,metal)
  }
  for(const t of [1.79,4.94]){
   for(const v of [-3.557,-8.054,-11.631]){
    b(s*7.545,t,v,.071,1.373,1.729,vidrio)
    if(d.detalle)b(s*7.607,t,v,.067,1.401,.056,metal)
   }
   b(s*3.863,t,-14.061,2.623,1.332,.114,vidrio)
  }
 }
 ventanal(2.531,2.736,-.574,3.067,1.386,0x998770,4)
 ventanal(-2.546,2.677,-.575,3.177,1.408,sombra,3)
 // Hoja abierta en el extremo izquierdo de la ventana oscura.
 b(-2.861,5.253,.011,.596,.886,.043,0x252929)
 if(d.detalle)for(let i=0;i<5;i++)b(-2.861,4.833+i*.155,.049,.578,.032,.058,0x47484a)
 const z=4.006
 reja(-5.84,4.563,-.138,z,2.125,marfil,4)
 reja(4.563,5.608,-.138,z,2.122,marfil,1)
 for(const a of [-7.894,.036,5.798,8.28])b(a,.874,z,.31,2.401,.319,crema)
 for(const [a,m] of [[-7.767,-5.84],[5.888,8.238]]){
  b((a+m)/2,.096,z,m-a,.986,.229,crema)
  reja(a,m,.543,z,1.458,marfil,1)
 }
 b(2.292,1.975,z+.046,5.026,.099,.074,marfil)
 d.adoquin(.025,1.99,15.54,3.528,0xb77865)
 if(d.detalle){
  let a=-7.714
  for(const u of [-5.51,-2.374,.762,3.898,5.823,7.579]){
   const w=u-a-.069
   d.adoquin(a+w/2,6.121,w,4.379,0xac7867)
   d.adoquin(u,6.121,.138,4.379,0xb75543)
   a=u+.069
  }
 }
 // Jardinera del árbol junto al límite entre los dos portones.
 const u=7.831,v=5.928,f=3.169,w=1.874,t=nivel(u,v)
 b(u,t+.035,v,w,.461,f,marfil)
 b(u,t+.251,v,w-.177,.066,f-.198,0x62553f)
 if(d.detalle){
  // La jardinera se ensancha a la izquierda hacia el pie del árbol.
  // Los paños bajos descienden con el andén. Se deja a la vista el tronco.
  for(let j=0;j<10;j++){
   const m=(j+.5)/10,x=u-.932-.708*(1-m*m),r=v-f/2+f*m
   const a=Math.atan(1.416*m/f)
   d.caja(x,t+.05,r,.098,.48,.361,a,0xcac2ad)
   b((u-.859+x)/2,t+.232,r,u-.859-x,.062,.317,0x706148)
   if(j%3!==1)d.mata(x+.24,t+.265,r,.151+.035*(j%3),m,0x4d682b)
  }
  for(let j=0;j<12;j++)b(u-.842+j*.153,t-.083,v+f/2+.008,.054,.103+.068*Math.cos(j),.015,0xa09889)
  for(let j=0;j<7;j++){
   const a=-.82+.19*j
   d.viga(7.14,t+.31,5.879,7.14+Math.sin(a)*.75,t+2.781,5.879+.584*Math.cos(4*a),.076,0x40362a)
  }
  for(let j=0;j<8;j++){
   const x=.55+j*.238
   b(x,4.01,.027,.04,.135,.037,0xd5c19d)
  }
 }
 copa(d,7.14,5.879,6.41,2.007)
 copa(d,-1.794,2.317,3.577,1.522)
 copa(d,-5.888,3.123,7.319,2.31)
 poste(d,b)
 d.orientar()
}

function vecina(d){
 const {b,ventanal,reja}=taller(d)
 // El segundo frente empieza 2,36 m más atrás en la misma alineación.
 // Se interpretan los vanos fuera del extremo derecho fotografiado.
 const y=nivel(16,-2.365)
 b(17.131,y+2.341,-9.94,15.141,7.451,13.569,arena)
 b(17.138,y+4.716,-2.78,15.167,2.691,.821,crema)
 b(17.138,y+3.401,-2.77,15.201,.301,.884,gris)
 b(17.138,y+6.132,-9.574,15.242,.162,14.404,crema)
 b(17.138,y+6.399,-2.479,15.213,.403,.174,crema)
 for(const s of [-1,1]){
  const x=17.129+s*3.773
  ventanal(x+s*.292,y+4.779,-2.359,2.722,1.406,vidrio,3)
  ventanal(x+s*1.821,y+1.693,-3.144,2.311,1.483,vidrio,3)
  b(x-s*1.235,y+1.176,-3.128,1.288,2.473,.131,metal)
  b(x-s*1.235,y+1.206,-3.066,1.136,2.316,.116,0x63594a)
  b(x-s*1.235,y+.045,-2.908,1.408,.245,.691,marfil)
  b(x+s*3.52,y+1.503,-2.773,.46,3.518,.796,cal)
  for(const h of [1.744,4.75]){
   b(x,y+h,-16.741,2.833,1.226,.088,vidrio)
   for(const u of [-6.256,-12.38])b(x+s*3.824,y+h,u,.077,1.288,2.345,vidrio)
  }
 }
 // Pantalla alta con ranuras rectangulares junto al árbol de la medianera.
 b(17.134,y+3.119,-4.994,.51,8.613,5.612,crema)
 b(17.134,y+7.459,-4.994,.548,.096,5.638,cal)
 for(let j=0;j<3;j++)b(17.134,y+6.293+j*.195,-2.174,.345,.086,.031,metal)
 const z=3.721
 reja(8.325,11.162,-.433,z,2.408,metal,1)
 reja(11.298,12.547,-.433,z,2.403,metal,1)
 b(9.771,.614,z+.021,2.784,.068,.102,metal)
 b(11.907,.682,z+.021,1.264,.067,.112,metal)
 reja(12.741,19.619,1.161,z,1.759,metal,3)
 b(16.164,.382,z,6.989,1.691,.264,cal)
 b(16.164,1.19,z,6.994,.092,.353,gris)
 reja(19.886,25.045,-.285,z,2.192,metal,2)
 for(const u of [11.233,12.664,19.756,25.135])
  b(u,u===12.664||u===19.756?1.213:.844,z,.216,u===12.664||u===19.756?3.486:2.486,.295,cal)
 for(const x of [9.867,11.901,21.627,23.639])d.adoquin(x,2.662,2.015,10.971,terracota)
 if(d.detalle){
  for(const x of [13.073,19.376]){
   b(x,.033,2,.409,.32,2.5,gris)
   b(x,.233,2,.451,.124,2.525,cal)
   for(let k=0;k<4;k++)d.mata(x,.254,1.219+.506*k,.635,k,0x768d49)
  }
  for(const x of [13.697,14.89,16.091,17.273,18.593])d.mata(x,1.014,3.023,1.544,x,0x4a602c)
 }
 d.orientar()
}

function vista(u,v,m,n,ancla){
 const [x,z]=mapa(u,v),[a,b]=mapa(m,n)
 return {x,z,a:atan2(a-x,z-b),elevacion:-.178,radio:108,fuente,alto:2.59,
  pisosJuego:2,ocultar:[ancla]}
}

export const villa49C98=[
 {id:'villa-49c-crema',n:'Casas crema de la 49C',dir:'Carrera 49C entre calles 98 y 99',
  alcance:'Frente de dos plantas en la acera impar · dirección y extremos por confirmar',
  ...vista(1.78,17.677,3.844,0,[-3385.2,-910]),alturaJuego:6.431,
  solidos:[limite(-8.044,8.425,3.851,4.161),limite(6.894,8.768,4.34,7.513),limite(-1.174,-.838,5.627,5.963)],perspectivas:[foto49],dibujar:casas},
 {id:'villa-49c-reja',n:'Portón oscuro de la 49C',dir:'Carrera 49C hacia la calle 99',
  alcance:'Extremo de la foto de las casas crema · portón oscuro, murete y reja. Resto estimado',
  ...vista(11.664,9.227,10.087,-2.366,[-3401.7,-915.2]),alturaJuego:6.601,
  solidos:[limite(8.368,25.238,3.57,3.87)],perspectivas:[foto49],dibujar:vecina}
]
