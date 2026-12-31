// Palmas del Río. Cartografía de © colaboradores de OpenStreetMap.
// Véanse las fotos de Select y el ajuste de cámara en palmasSelect.md.
import {portales} from './porterias.js'

const {sin,cos}=Math
const torres=[
 [682888723,-3035.6,-1907,-0.03142,
  [[-21.5,5],[-3.8,5.7],[-3.9,9.2],[1.6,9.3],[1.7,6.1],[21.1,6.7],[21.7,-8.7],[-13.3,-9.8],[-13.4,-7.4],[-20.6,-7.7]]],
 [674921339,-3080.1,-1919.1,-0.21931,
  [[-19,-7.7],[-21.1,-8.2],[-23.1,0.7],[-2.1,5.3],[-2.9,8.9],[6.7,11.1],[7.4,7.9],[20.6,10.8],[23.3,-1.2],[14.8,-3.1],[15.4,-6.1],[-17.8,-13.5]]],
 [674921342,-3158.3,-1848.7,0.29913,
  [[-17.8,1.9],[-20.1,2.6],[-18.3,8.4],[-16,7.6],[-15.4,9.6],[0.2,4.7],[0.9,7],[9.1,4.5],[8.4,2.2],[20.5,-1.5],[19.3,-5.3],[16.8,-4.6],[14.6,-11.7],[-18.8,-1.4]]],
 [674921343,-3086.3,-1858.2,0.30101,
  [[-17.8,1.8],[-20.2,2.6],[-18.4,8.3],[-16,7.6],[-15.4,9.5],[0.1,4.7],[0.8,7],[9.1,4.5],[8.4,2.2],[20.4,-1.6],[19.2,-5.4],[16.8,-4.6],[14.6,-11.8],[-18.9,-1.4]]],
 [674921345,-3129.4,-1882.8,0.30184,
  [[-17.7,2.2],[-20,2.9],[-18.2,8.7],[-15.9,8],[-15.3,9.9],[0.3,5.1],[1,7.4],[9.2,4.8],[8.5,2.5],[20.6,-1.2],[19.4,-5],[17,-4.2],[14.7,-11.4],[12.3,-10.6],[12,-11.4],[-15.3,-2.9],[-15.1,-2.2],[-18.7,-1.1]]],
 [683336619,-3120.1,-1836.9,0.34804,[[14.5,-11],[-18.3,0.9],[-14.6,11],[18.2,-0.9]]],
 [674921341,-3154.1,-1878,-1.26988,[[-1,5],[3.6,3.6],[0.9,-5.1],[-3.7,-3.7]]]
]

const adriatico=0x47616d,gris=0x5b6870,marfil=0xede9df,blanco=0xf8f6e8
const piedra=0xc29b7d,arena=0xdcc6a9,bronce=0x493f39,perla=0xbec8c9
const seleccion=0xe3d6c4,bali=0xd5b294
const tonos=[0x426472,0x354d5a,0x608087,0x526772,0x637f89,0x495f6d,0x6e8389]
const cristal=(j,k)=>tonos[(5*j+3*k+49)%7]
const paralelo=(x,z,a,w,l)=>Float32Array.from([-1,1].flatMap(s=>[-s,s].flatMap(k=>
 [x+cos(a)*k*w*.5+sin(a)*s*l*.5,z-sin(a)*k*w*.5+cos(a)*s*l*.5])))

function cuerpo(d,[id,x,z,a,p],h,tono){
 // Extruir en los ejes del mapa mantiene los quiebres de la planta.
 d.orientar(x,z)
 d.superficie(0,0,0,'palmas · '+id,T=>{
  const s=new T.Shape()
  p.forEach(([u,v],i)=>i?s.lineTo(u,-v):s.moveTo(u,-v))
  s.closePath()
  const geometria=new T.ExtrudeGeometry(s,{depth:h+3,bevelEnabled:false})
  return {geometria:geometria.rotateX(-Math.PI/2).translate(0,-3,0)}
 },tono)
 d.orientar(x,z,a)
 return (u,y,v,w,l,f,c)=>d.caja(u,y,v,w,l,f,0,c)
}

function testero(b,x,z,y,w,s,j){
 b(x,y+1.51,z,.225,1.32,w,cristal(j,s))
 b(x+s*.071,y+1.48,z,.114,1.47,.093,perla)
}

// Grandes ventanales y logias del costado de la 99C, desde el parque.
// En la segunda torre el machón central y las terrazas cambian de lado.
function terrazas(d,b,j,y,o,v,c,ancho,contraste){
 b(o,y+1.373,v,ancho-.43,2.588,.192,cristal(j,c))
 b(o,y+1.212,v-1.383,ancho-.148,.894,.112,0x577575)
 d.planta('select-voladizo-'+ancho,o,y,v,0,1,g=>{
  g(0,.11,-.704,ancho,.263,1.63,marfil)
  g(0,1.691,-1.391,ancho,.064,.078,perla)
  if(!d.detalle)return
  for(let i=-2;i<=2;i++){
   g(ancho*.167*i,1.36,-.113,.081,2.547,.094,bronce)
   g(ancho*.167*i,1.24,-1.447,.046,.891,.054,perla)
  }
 })
 b(o,y+.444,v-1.411,ancho-.105,.517,.161,contraste)
}

function select(d,i){
 const h=61.31,otra=i===1
 const b=cuerpo(d,torres[i],h,seleccion)
 const frente=otra?6.14:6.08,fondo=otra?-9.32:-9.44
 const x=otra?3.94:-.863,c=otra?9.72:5.48
 b(x,h*.5+1.04,9.341,c,h-.65,.413,piedra)
 b(otra?-3.393:1.426,h*.5,fondo-.231,6.652,h+1.21,.381,piedra)
 for(const lado of [-1,1]){
  b((otra?-3.43:1.448)+lado*3.351,h*.5,fondo-.37,.503,h+1.22,1.481,blanco)
 }
 for(let j=0;j<17;j++){
  const y=6.4+j*3.23
  // Cara de llegada. Ventanas a ambos lados del núcleo de piedra.
  for(const lado of [-1,1]){
   const largo=otra?(lado<0?21.12:13.234):(lado<0?17.39:18.97)
   const u=x+lado*(c/2+largo/2)
   const z=frente+(lado<0?-.153:0)
   b(u+lado*.302*largo,y+1.54,z,largo*.393,3.237,.298,piedra)
   b(u-lado*.203*largo,y+1.54,z,largo*.581,3.237,.287,marfil)
   b(u-lado*.275*largo,y+1.566,z+.163,largo*.364,1.282,.162,cristal(j,lado))
   b(u+lado*.299*largo,y+1.566,z+.168,largo*.348,1.277,.151,cristal(j,lado+3))
   b(u+lado*.011*largo,y+1.622,z+.167,largo*.137,1.381,.156,gris)
   b(u+lado*.011*largo,y+1.271,z+.259,largo*.144,.708,.08,perla)
   if(d.detalle){
    d.planta('select-carpinteria-'+i+'-'+lado,u,y,z,0,1,g=>{
     for(const k of [-.275,.299]){
      const l=lado*largo*k
      for(let m=-1;m<=1;m++)g(l+m*.085*largo,1.566,.284,.06,1.356,.071,perla)
      g(l,.88,.225,.375*largo,.088,.286,arena)
     }
     for(let m=0;m<6;m++)g(lado*.011*largo,1.026+.103*m,.313,largo*.138,.035,.066,marfil)
    })
   }
  }
  for(const lado of [-1,1]){
   const u=otra?[-12.83,5.97][+(lado===1)]:[-7.83,10.737][+(lado===1)]
   terrazas(d,b,j,y,u,fondo,lado,otra?12.16:11.01,j%5?arena:marfil)
  }
  b(otra?-3.092:1.243,y+1.568,fondo-.494,3.386,1.581,.184,cristal(j,7))
  for(const lado of [-1,1]){
   const px=otra?(lado<0?-22.381:22.48):(lado<0?-21.158:21.39)
   testero(b,px,-.946,y,3.297,lado,j)
   if(d.detalle){
    d.planta('select-lateral-'+lado,px,y,-.946,0,1,g=>{
     g(lado*.016,.791,0,.307,.119,3.552,arena)
     for(const l of [-1,1])g(lado*.125,1.491,l*.939,.079,1.317,.052,perla)
    })
   }
  }
 }
 for(const u of otra?[-18.876,-6.11,12.027]:[-13.36,3.623,16.208]){
  b(u,33.95,fondo-.458,.678,55.56,1.913,blanco)
 }
 const w=otra?44.76:42.18
 for(const lado of [-1,1]){
  const [u,t]=otra?(lado<0?[-21.184,-3.431]:[18.126,-6.28]):(lado<0?[-17.241,-7.035]:[18.782,-9.381])
  const ancho=otra?(lado<0?2.12:8.664):(lado<0?7.193:4.916)
  b(u,h*.5,t-.108,ancho,h,.271,marfil)
  b(u+lado*(ancho*.5-.26),h*.5,t-.241,.491,h,.709,piedra)
  for(let j=0;j<17;j++){
   b(u-lado*.149,7.89+j*3.23,t-.312,ancho*.527,1.618,.214,cristal(j,lado+1))
  }
 }
 b(0,h+.035,-.383,w+.19,.327,13.41,marfil)
 b(otra?-3.469:1.411,h+.082,fondo+.319,otra?33.571:30.532,.302,3.428,blanco)
 b(x+.418,h+1.06,-.7,9.331,2.158,9.262,arena)
 b(x+.418,h+2.206,-.7,9.732,.22,9.721,marfil)
 // Base de terrazas, paño antracita y paso de vehículos.
 b(otra?-3.429:1.449,4.066,-9.473,otra?31.917:29.57,4.731,.517,gris)
 b(otra?-3.429:1.449,6.121,-9.954,otra?32.281:30.02,.351,1.83,blanco)
 for(let k=-2;k<=2;k++)b((otra?-3.429:1.449)+k*6.758,3.784,-10.13,.734,5.216,.836,arena)
 if(otra)return
 b(4.73,4.295,9.548,13.04,4.241,.512,0x223137)
 b(1.55,6.071,11.746,20.781,.397,5.692,0x48525a)
 for(let i=0;i<8;i++){
  d.tronco(10.9+1.01*sin(i*.221),4.134,9.472+i*.568,.082,.082,4.171,bronce)
  b(11.06+1.01*sin(i*.221),4.041,9.522+i*.568,.215,3.524,.56,adriatico)
 }
 for(const u of [-7.293,-1.977,2.244,9.733]){
  b(u,4.051,11.068,.48,4.389,.543,gris)
  b(u+.138,4.201,9.823,.077,3.248,.151,perla)
 }
 for(let i=0;i<8;i++)b(-.566+i*1.401,4.075,9.883,1.346,3.437,.104,cristal(i,3))
}

// Firma sobre bloque de piedra, cerramiento metálico y seto del retorno.
const portal=[-3026.093,-1878.489,.443783]
portales[696277619]={x:portal[0],z:portal[1],ancho:13.55}
function llegada(d){
 d.orientar(...portal)
 const b=(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
 b(4.19,.194,-.709,1.793,3.774,.714,piedra)
 b(4.185,1.049,-.34,1.749,2.084,.081,0xd6bd99)
 if(d.detalle)for(let i=1;i<=6;i++)b(4.183,.309*i,-.297,1.724,.008,.006,0xb69b81)
 b(4.177,2.121,-.633,1.858,.085,.746,arena)
 d.panel(4.192,1.204,-.284,0,1.469,.662,'palmas-select',g=>{
  g.textAlign='center';g.textBaseline='middle'
  g.font='107px Georgia';g.fillStyle='#463628'
  g.fillText('S',148,67,160)
  g.font='76px Georgia';g.fillText('E L E C T',584,66,749)
 })
 for(const [u,l] of [[1.13,3.963],[5.913,1.871]]){
  b(u,.082,-.397,l,.417,.191,marfil)
  if(d.detalle)d.verja(u,1.039,-.406,l,1.612,.075,0,perla)
  else b(u,1.028,-.41,l,1.429,.06,gris)
  b(u,1.802,-.424,l,.061,.081,perla)
  for(const s of [-1,1])b(u+s*l*.49,.831,-.398,.102,2.172,.151,marfil)
 }
 for(let j=0;j<16;j++)b(-3.649,-.543-j*.047,-.22-j*.374,5.417,1.13,.387,0xb3aea9)
 for(const u of [-.43,1.133,2.331,5.96,6.562]){
  d.mata(u,.097,-1.302,.924+sin(u)*.168,u,.5>sin(u)?0x65883c:0x436a2a)
 }
}

function torreBali(d,i){
 const h=49.92
 const b=cuerpo(d,torres[i],h,bali)
 const z=i===4?-7.371:-7.003
 for(const s of [-1,1])b(s*9.28,h*.5,z+.371,8.01,h,.783,piedra)
 b(0,h*.5,z,10.67,h+.18,.574,piedra)
 b(0,h*.5,z-.721,5.998,h+.633,1.241,blanco)
 b(0,h+.32,z-.68,6.423,.295,2.014,marfil)
 b(3.042,h*.5,7.168,8.296,h+.32,.474,piedra)
 for(const s of [-1,1]){
  b(s*15.818,h*.5,z+.242,3.082,h+.11,1.103,marfil)
  b(s*13.762,h*.5,z-.207,.918,h+.532,.912,piedra)
  b(s*4.844,h*.5,z-.53,.824,h+.827,1.457,blanco)
  b(s*14.029,h*.5,4.804,2.514,h+.108,.682,marfil)
 }
 for(let j=0;j<15;j++){
  const y=3.87+j*3.07
  for(const s of [-1,1]){
   const u=s*9.28
   b(u,y+1.332,z-.098,7.769,2.426,.176,cristal(j,i+s))
   b(u,y+.894,z-1.134,7.89,1.047,.096,0x658182)
   b(u,y+.207,z-.521,7.955,.42,1.43,marfil)
   b(u,y+1.441,z-1.158,7.973,.068,.108,perla)
   b(s*15.83,y+1.603,z-.376,1.942,1.224,.16,cristal(j,i+s+2))
   b(s*15.83,y+.661,z-.361,1.893,.518,.16,0xb88461)
   b(s*3.694,y+1.531,z-.318,1.306,1.349,.165,cristal(j,i+s+4))
   b(s*11.471,y+1.563,4.884,5.761,1.333,.766,cristal(j,i+s+3))
   testero(b,s*19.963,1.78,y,1.284,s,j)
   if(d.detalle){
    d.planta('bali-barras',u,y,z,0,1,g=>{
     for(let k=-2;k<=2;k++){
      g(k*1.391,.897,-1.189,.042,1.029,.061,perla)
      g(k*1.391,1.337,-.207,.077,2.475,.068,bronce)
     }
     g(0,-.013,-.92,7.816,.064,.28,gris)
    })
   }
  }
  b(3.017,y+1.439,7.479,4.897,1.52,.181,cristal(i,j))
  b(-5.49,y+1.419,4.714,4.248,1.5,.487,cristal(i+1,j))
 }
 b(0,2.12,z-.269,30.14,3.599,.64,0x68584a)
 b(0,2.13,5.004,31.863,3.447,.964,arena)
 b(0,3.625,5.133,32,.331,1.234,marfil)
 b(0,3.679,z-.745,32.478,.269,1.728,arena)
 b(0,49.965,0,35.207,.331,13.99,marfil)
 b(1.44,50.695,-.418,9.979,1.789,9.38,arena)
 b(1.44,51.637,-.418,10.37,.226,9.606,marfil)
}

// Los dos volúmenes interiores no se distinguen en las fotografías.
function auxiliar(d,i,h,w,f){
 const b=cuerpo(d,torres[i],h,0xd1c5b4)
 // Rodapié continuo, juntas de dilatación y tapajuntas de las esquinas.
 b(0,.54,0,w+.09,2.6,f+.09,0xb8aea2)
 // Paños lisos de los testeros y juntas entre módulos.
 for(const lado of [-1,1]){
  b(lado*(w-.074)*.5,(h+1.68)/2,0,.272,h-2.12,f-.27,0xd1c5b4)
  b(0,(h+1.68)/2,lado*(f-.074)*.5,w-.24,h-2.12,.272,0xd1c5b4)
  if(d.detalle)for(let k=-1;k<2;k++)b(w*.264*k,h/2,lado*(f+.22)/2,.055,h-.31,.068,0xb8b2a9)
 }
 if(d.detalle)for(const lado of [-1,1]){
  b(0,1.859,lado*(f+.1)/2,w+.1,.038,.042,0xe0d8ce)
  for(const k of [-1,1])b(k*(w-.12)/2,h/2,lado*(f+.062)/2,.14,h-.25,.094,marfil)
 }
 // Remate neutro. Sin accesos, niveles ni usos asignados.
 b(0,h-.14,0,w,.26,f,arena)
 b(0,h-.041,0,w-.46,.069,f-.46,0x999e9a)
 for(const k of [-1,1]){
  b(0,h-.016,k*(f-.141)*.5,w,.142,.153,marfil)
  b(k*(w-.141)*.5,h-.016,0,.153,.142,f-.285,marfil)
 }
 d.orientar()
}

const pos=i=>torres[i].slice(1,3)
const ficha=(indices,h,c,pisos)=>({
 medidasPorHuella:Object.fromEntries(indices.map(i=>[torres[i][0],[h,c,pisos]])),
 ocultar:indices.map(pos),alturaJuego:h,pisosJuego:pisos
})
const vistaAerea={vista:'panoramica',nombre:'Select y Bali desde la 99C',
 origen:pos(0),ojo:[-3092.9,75.2,-1994.6],rumbo:2.606,
 inclinacion:.415,campo:51,encuadre:.72}

export const palmasSelect=[
 {
  id:'palmas-select',n:'Edificio Select',dir:'Transversal 57 #99-180',
  fuente:'https://apartamento.mercadolibre.com.co/MCO-2952944930-vendo-lujoso-apartamento-edificio-select-barranquilla-300-mt-sombra-_JM',
  alcance:'Dos torres de 18 plantas. Foto del acceso y vista aérea del reverso. Segundo frente estimado.',
  residenciaPropia:696277619,...ficha([0,1],61.31,seleccion,18),
  x:-3020.197,z:-1875.798,a:-portal[2],elevacion:.119,radio:149,
  solidos:[paralelo(-3022.613,-1880.928,portal[2],1.79,.71),
   paralelo(-3025.265,-1879.369,portal[2],3.941,.175),
   paralelo(-3020.931,-1881.383,portal[2],1.854,.175),
   paralelo(-3031.172,-1897.306,-.03142,13.04,.54)],
  altosSolidos:[2.18,1.82,1.82,4.71],alto:4.71,
  perspectivas:[
   {vista:'piedra',nombre:'Piedra y ventanales de la fachada',origen:pos(0),
    ojo:[-3021.182,7.847,-1864.645],rumbo:-.070437,inclinacion:-.300088,campo:60.729,encuadre:.49},
   {vista:'balcones',nombre:'Logias hacia la calle 99C',origen:pos(1),
    ojo:[-3092.2,38.78,-1964.15],rumbo:2.742,inclinacion:.169,campo:66},
   vistaAerea
  ],
  dibujar(d){
   select(d,0)
   select(d,1)
   llegada(d)
   d.orientar()
  }
 },
 {
  id:'palmas-bali',n:'Bali Apartamentos',dir:'Carrera 55 #99B-24 · vista desde la calle 99C',
  fuente:'https://area4.com.co/',
  alcance:'Tres torres con plantas semejantes. El fondo de la foto aérea muestra dos torres y parte de la tercera. Alturas en metros y entrada sin medir.',
  ...ficha([2,3,4],49.92,bali,16),
  x:-3156,z:-1918.3,a:2.499,elevacion:-.388,radio:158,
  perspectivas:[
   {vista:'tres',nombre:'Las tres cubiertas',origen:pos(4),
    ojo:[-3193.21,72.617,-1887.493],rumbo:2.32,inclinacion:.517,campo:57},
   {vista:'franjas',nombre:'Balcones y franjas claras',origen:pos(2),
    ojo:[-3181.628,23.786,-1880.715],rumbo:2.409,inclinacion:-.119,campo:49}
  ],
  dibujar(d){
   for(let i=2;i<5;i++)torreBali(d,i)
   d.orientar()
  }
 },
 {
  id:'palmas-largo',n:'Cuerpo alargado de la transversal 57',
  dir:'Transversal 57 · lado de la carrera 55',fuente:'https://www.openstreetmap.org/way/683336619',
  alcance:'Planta. Altura genérica, sin foto propia ni uso identificado.',
  ...ficha([5],16,0xd1c5b4,0),
  x:-3092.5,z:-1829.55,a:-1.31,elevacion:-.079,radio:65,
  perspectivas:[
   {vista:'largo',nombre:'Borde de la parcela',origen:pos(5),
    ojo:[-3129.01,27.24,-1810.401],rumbo:.241,inclinacion:.577,campo:58}
  ],
  dibujar(d){auxiliar(d,5,16,34.886,10.741)}
 },
 {
  id:'palmas-interior',n:'Anexo interior de la calle 99C',
  dir:'Calle 99C · entre las torres de Bali',fuente:'https://www.openstreetmap.org/way/674921341',
  alcance:'Planta. Altura genérica, sin foto propia ni uso identificado.',
  ...ficha([6],3.33,0xd1c5b4,0),
  x:-3173,z:-1894,a:2.274,elevacion:-.04,radio:42,
  perspectivas:[
   {vista:'anexo',nombre:'Cubierta del anexo',origen:pos(6),
    ojo:[-3163.81,11.403,-1884.619],rumbo:2.164,inclinacion:.682,campo:58}
  ],
  dibujar(d){auxiliar(d,6,3.33,9.08,4.801)}
 }
]
