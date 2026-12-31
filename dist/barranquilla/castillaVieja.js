// Manzana de Castilla Vieja en Villa Santos. Ver castillaVieja.md.
// Sufijo 751607xxx en OSM, centro x/z, orientación del frente, ancho,
// fondo y fondo estimado del antejardín hasta el lindero o el patio común.
import {paneles} from './villaCubiertas48.js'
import {vistaCalle98} from './villaCincuenta.js'
const casas=[
 [577,-3234.8,-1144.7,2.68753,9.6,8.9,2.75],
 [578,-3221.7,-1142.4,1.10447,15.2,10.4,2.46],
 [579,-3213.1,-1156.7,1.10447,11.6,9.3,2.57],
 [580,-3208.2,-1166.1,1.10447,7.5,9.3,2.69],
 [581,-3219.2,-1170.9,2.67526,10.1,7.1,2.63],
 [582,-3223.8,-1164.1,-2.03713,7.1,8.9,1.67],
 [583,-3227.8,-1157.5,-2.02485,6.8,8,1.68],
 [585,-3237,-1165.7,-0.46633,6.7,11,3.29],
 [586,-3244.5,-1169.1,-0.46633,5.7,10.9,3.39],
 [587,-3251.6,-1172.3,-0.46633,6.5,11,3.34],
 [588,-3232.8,-1176.9,2.68753,6.4,10.2,2.61],
 [589,-3239.8,-1179.6,2.67526,6.4,9.4,2.93],
 // Contorno del extremo hacia la 98B. Altura y vanos estimados por vecindad.
 [590,-3247.2,-1182.8,2.67659,6.72,9.87,2.86]
]
const pares=[-1,1],cal=0xfff8e8,marfil=0xeee5cd,arena=0xe0cfae
const ocre=0xd1a353,hierro=0x393734,metal=0x6f6352
const muros=[0xf6f0dd,0xeee8d9,0xf9edd2,0xf5e8cd]
const tejas=[0xb8573e,0xb35c46,0xc65d39]
const ventanas=[0x3b5863,0x506d71,0x42535d,0x5e777e,0x485f62,0x65808b]
const madera=[0x603325,0x61412c,0x573228]
const caja=d=>(x,y,z,w,h,f,c,a=0)=>d.caja(x,y,z,w,h,f,a,c)

function vivienda(d,[id,X,Z,a,w,f,jardin]){
 d.orientar(X,Z,a)
 const b=caja(d),detalle=d.detalle,u=muros[id%4]
 const s=id%2?-1:1,mitad=w*.5,frente=f*.5-.147,fondo=-frente
 const balcon=Math.min(3.63,w*.461),paso=s*(mitad-balcon*.5-.47)
 const retranqueo=1.04,plano=frente-retranqueo,canto=w-.388
 const tono=id===578?0xbe704b:id===579?0x79594b:id===580?0xa5463c:tejas[id%3]
 // El piso alto vuela sobre el acceso. La terraza queda a la sombra del alero.
 b(0,2.58,-retranqueo*.5,canto,7.202,f-.294-retranqueo,u)
 b(-s*(balcon+.44)*.5,2.601,frente-.618,canto-balcon-.44,7.171,1.236,u)
 b(s*(mitad-.409),2.641,frente-.553,.421,7.102,1.101,u)
 b(paso,3.118,frente-.471,balcon+.26,.236,1.476,cal)
 b(paso,6.077,frente-.471,balcon+.26,.243,1.372,marfil)
 b(0,6.247,0,w+.056,.218,f+.362,cal)
 d.tejado(0,6.352,0,w+.13,1.08,f+.455,tono,id>=578&&id<=580)
 if(id===578){
  // Seis paños oscuros en el faldón que da a la calle.
  const pendiente=-2*1.08/(f+.455)
  paneles(d,3.612,7.489+pendiente*2.821,2.821,6.621,2.113,pendiente,6,1)
 }
 // Pasamanos ocre y balaustres torneados, también en el pequeño antejardín.
 function balaustrada(x,y,z,l,n){
  b(x,y+.077,z,l,.154,.219,marfil)
  b(x,y+.828,z,l+.06,.122,.23,cal)
  b(x,y+.918,z,l+.098,.076,.256,ocre)
  for(const lado of pares)b(x+lado*(l*.5-.092),y+.407,z,.193,.831,.19,u)
  const total=detalle?n:Math.ceil(n*.57)
  for(let k=1;k<=total;k++){
   const m=x+(k/(total+1)-.5)*(l-.227)
   d.tronco(m,y+.454,z,.049,.049,.686,cal)
   if(detalle){
    d.tronco(m,y+.303,z,.09,.044,.285,marfil)
    d.tronco(m,y+.57,z,.076,.041,.164,cal)
   }
  }
 }
 balaustrada(paso,3.218,frente+.102,balcon,Math.round(balcon/.244))
 let v=id%6
 function ventana(x,y,z,an,h,tipo=0,normal=1){
  const br=ventanas[v++%6]
  b(x,y,z+.034*normal,an+.237,h+.238,.147,tipo===1?ocre:marfil)
  b(x,y,z+.119*normal,an,h,.081,br)
  if(!detalle)return
  const cara=z+.186*normal
  b(x,y-h*.5-.096,z+.099*normal,an+.355,.114,.321,tipo===1?ocre:cal)
  b(x,y,cara,.053,h,.061,metal)
  b(x,y+h*.241,cara,an,.057,.067,metal)
  if(tipo===1){
   for(const r of pares)d.viga(x,y+h*.5+.482,cara,x+r*(an*.5+.148),y+h*.5+.111,cara,.077,ocre)
  }
  if(normal>0&&tipo!==2){
   // Las rejas exteriores dejan ver la carpintería detrás.
   const n=Math.ceil(an/.229)
   for(let j=0;j<=n;j++)b(x+an*(j/n-.5),y,cara+.072,.031,h+.031,.046,hierro)
   for(const r of pares)b(x,y+r*h*.301,cara+.072,an,.043,.053,hierro)
  }
 }
 ventana(paso,4.556,plano,balcon*.746,2.219,2)
 const ancho=canto-balcon-.44,centro=-s*(balcon+.44)*.5
 const amplio=ancho>5.34,garage=ancho>6.56
 const num=amplio?2:1,modulo=ancho/num
 for(let k=0;k<num;k++){
  const x=centro+s*(k-(num-1)*.5)*modulo
  ventana(x,4.615,frente,Math.min(2.228,modulo*.629),1.417)
  if(garage&&k===0){
   b(x,1.268,frente+.043,3.04,2.762,.14,arena)
   b(x,1.196,frente+.13,2.817,2.509,.09,cal)
   b(x,-.168,frente+jardin*.5,3.124,.476,jardin+.069,arena)
   if(detalle)for(let t=1;t<=6;t++)b(x,t*.361,frente+.182,2.796,.027,.034,0xc0b49e)
  }else ventana(x,1.639,frente,Math.min(1.866,modulo*.477),1.348,1)
 }
 // Puerta doble de madera oscura con herrajes de latón.
 const puerta=1.614,m=madera[id%3]
 b(paso,1.35,plano+.061,1.866,2.663,.173,arena)
 b(paso,1.39,plano+.163,puerta,2.387,.086,m)
 b(paso,.003,plano+.499,balcon,.392,1.326,marfil)
 b(paso,-.117,frente+.354,1.97,.418,.691,arena)
 b(paso,-.19,frente+jardin*.5,1.836,.474,jardin+.026,0xdbc7a5)
 if(detalle){
  b(paso,1.401,plano+.222,.032,2.342,.029,hierro)
  for(const r of pares){
   const x=paso+r*.408
   b(x,1.396,plano+.226,.632,2.066,.055,0x512e22)
   b(x,1.642,plano+.273,.069,.766,.046,0xb78040)
   b(x,1.824,plano+.272,.369,.063,.044,0xb78040)
   b(paso+r*.086,1.229,plano+.281,.05,.201,.077,ocre)
   b(paso+r*(balcon*.5-.052),2.351,plano+.186,.104,.283,.15,hierro)
  }
  b(paso,2.965,frente-.532,.261,.048,.269,0xffefbd)
 }
 // Las medianeras se mantienen dentro de cada planta, sin grandes balcones.
 for(const r of pares){
  for(const y of [1.72,4.65]){
   b(r*(mitad-.164),y,-f*.143,.124,1.315,1.48,marfil)
   b(r*(mitad-.097),y,-f*.143,.091,1.106,1.287,ventanas[(id+(y>3?1:0))%6])
   if(detalle)b(r*(mitad-.043),y,-f*.143,.054,1.095,.074,metal)
  }
  ventana(r*w*.221,4.723,fondo,Math.min(2.015,w*.213),1.38,0,-1)
  ventana(r*w*.221,1.701,fondo,Math.min(1.924,w*.211),1.25,0,-1)
 }
 b(0,3.106,fondo-.085,w-.335,.157,.432,marfil)
 const verde=garage?centro+s*modulo*.5:centro
 const l=(garage?modulo:ancho)-.146
 b(verde,-.174,frente+jardin*.5,l,.485,jardin,0x648341)
 if(id%3===1||id===588)balaustrada(verde,.048,frente+jardin-.174,l-.12,Math.round(l/.268))
 if(jardin>2.15&&id!==588)d.arbol(verde,frente+jardin*.59,2.39+id%3*.416,'palma')
 if(detalle){
  for(const r of pares){
   const p=paso+r*(balcon*.5-.277)
   d.tronco(p,.321,frente-.094,.214,.173,.254,0x95543b)
   d.esfera(p,.674,frente-.094,.293,.357,.323,0x547234)
   d.esfera(verde+r*l*.263,.387,frente+.576,.398,.331,.365,0x557034)
  }
  b(verde,.084,frente+jardin-.047,l,.114,.088,arena)
  b(verde-s*l*.487,.083,frente+jardin*.5,.075,.103,jardin,arena)
 }
 d.orientar()
}

// Lado de la calle 98 del recinto 686352095. No tiene un muro en
// sectores.bin. A la derecha de la foto, el paso de peatones queda fuera.
const lado98=Math.atan2(48.1,24.5),C=Math.cos(lado98),S=Math.sin(lado98)
const largo=Math.hypot(48.1,24.5)
const punto98=(u,v)=>[-3209.15+u*C+v*S,-1144.15-u*S+v*C]
const origenTapia=punto98(-3.23,11.12)
const cierre98=[
 ...punto98(-largo*.5,-.282),...punto98(largo*.5,-.282),
 ...punto98(largo*.5,0),...punto98(-largo*.5,0)
]
function tapia98(d){
 const n=17,w=largo/n
 for(let j=0;j<n;j++){
  const u=(j-(n-1)*.5)*w
  d.orientar(...punto98(u,-.146),lado98)
  d.planta('castilla-98-tapia',0,0,0,0,1,b=>{
   const cal=0xe6e5dd
   b(0,.335,0,w+.01,1.312,.17,cal)
   b(0,1.924,0,w+.01,.236,.184,cal)
   b(0,2.053,0,w+.032,.079,.232,0xc1c0bf)
   for(const s of pares)b(s*(w*.5-.399),1.402,0,.816,.838,.17,cal)
   if(!d.detalle){b(0,1.412,0,w-1.598,.841,.106,0xb2b9b0);return}
   for(let k=0;k<5;k++)b((k-2)*.249,1.403,0,.077,.896,.142,cal)
   for(let k=0;k<3;k++)b(0,1.173+k*.231,0,1.57,.07,.142,cal)
   b(-w*.5,1.019,0,.141,2.12,.239,0xd4d4cd)
  })
  if(j%2===1)d.arbol(.24,-.776,3.851+.277*(j%5),'frondoso')
 }
 d.orientar()
}

// Tres tramos de tapia en la 51. El encuentro con la esquina de la 98B
// queda fuera. El cierre es parcial y no tapa la llegada por la 51.
const lado51=-Math.atan2(39.1,77.9),u51=4.063
const punto51=(u,v)=>[-3274.8+Math.cos(lado51)*u+Math.sin(lado51)*v,
 -1207.3-Math.sin(lado51)*u+Math.cos(lado51)*v]
const cierre51=[
 ...punto51(.225,.046),...punto51(.46+3*u51,.046),
 ...punto51(.46+3*u51,.342),...punto51(.225,.342)
]
function tapia51(d){
 const yeso=0xf2efeb,calado=0xe6e5dd
 for(let j=0;j<3;j++){
  d.orientar(...punto51(.342+u51*(j+.5),.196),lado51)
  d.planta('castilla-51-tapia',0,0,0,0,1,b=>{
   b(0,.248,0,u51+.02,1.13,.177,yeso)
   b(0,1.836,0,u51+.02,.452,.177,yeso)
   b(0,2.059,0,u51+.024,.079,.24,0xe5e1d8)
   for(const s of pares)b(s*(u51/4+.4275),1.216,0,u51/2-.851,.83,.177,yeso)
   b(0,.826,0,1.794,.054,.212,calado)
   b(0,1.604,0,1.794,.051,.209,calado)
   b(-u51/2,.928,0,.219,2.294,.238,calado)
   if(!d.detalle)b(0,1.217,0,1.72,.74,.089,0xb6bab3)
  })
  if(j===2)d.caja(u51/2,.929,0,.219,2.294,.238,0,calado)
  if(!d.detalle)continue
  // Rombo de 24,6 cm. Recortar las dos familias de diagonales en el marco.
  for(const s of pares)for(let k=-9;k<=9;k++){
   const m=.123*k,a=Math.max(-.86,m-.379),b=Math.min(.86,m+.379)
   d.viga(a,1.215+s*(a-m),0,b,1.215+s*(b-m),0,.022,calado)
  }
 }
 d.orientar()
}

// Punto de llegada estimado de la manzana, sobre la carrera 51.
// La cartografía no identifica una portería ni incluye ejes interiores.
export const castillaVieja=[{
 id:'villa-castilla-vieja',n:'Castilla Vieja',dir:'Villa Santos · Vista desde la carrera 51',
 fuente:'https://www.elheraldo.co/local/2012/10/15/continuan-apagones-en-villa-santos-85522/',
 alcance:'Tres cubiertas de la 98 y calados en la 98 y la 51. Balcones y puertas por referencia del barrio.',
 residenciaPropia:686352095,solidos:[cierre98,cierre51],alto:2.12,
 x:-3224.374847895087,z:-1190.741337733037,a:-2.768168018928385,elevacion:-.112,radio:149,
 perspectivas:[{vista:'extremo',nombre:'Extremo de la hilera',origen:[-3248.185,-1199.303],
   ojo:[-3248.185,9.067,-1199.303],rumbo:2.9351,inclinacion:0.3297,campo:52,encuadre:0.59},
  vistaCalle98('desde-baskonia','Seis paños sobre las tejas',-3217.556,-1144.358,6.717,.305),
  {vista:'tapia-98',nombre:'Tapia y calados de la 98',origen:origenTapia,
   ojo:[origenTapia[0],1.72,origenTapia[1]],rumbo:-lado98,
   inclinacion:.137,campo:58,encuadre:.849},
  {vista:'celosias-51',nombre:'Calados de la carrera 51',origen:[-3266.787,-1216.458],
   ojo:[-3266.787,1.668,-1216.458],rumbo:-2.959,inclinacion:.028,campo:47,encuadre:.568}],
 ocultar:casas.map(([,x,z])=>[x,z]),
 dibujar(d){
  for(const p of casas)vivienda(d,p)
  tapia98(d)
  tapia51(d)
 }
}]
