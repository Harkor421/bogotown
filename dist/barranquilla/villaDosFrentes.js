// Calle 103 a 105 · Villa Santos. Plantas © colaboradores de OpenStreetMap.
// Silver Tower se identifica por la placa distrital, el cruce y un
// marcador aproximado. Ver referencias y límites en norte/villaDosFrentes.md.
import {cota} from './terreno.js'
const {cos,sin,atan2,PI}=Math
const cal=0xf0eee8,perla=0xe4e0d6,crema=0xe7d6c0,arena=0xd1c4b4,
 cemento=0xb8b5af,marco=0x524f49,sombra=0x38444b,cristal=0x586f7a,
 madera=0x916c51,piedra=0xd7cec6
// Centro, normal al frente, ancho, fondo, altura, acabado y desplazamiento
// del acceso. La numeración no se usa como posición exacta de la puerta.
const plantas=[
 [751936423,-3900.2,-1399,2.717982,7.971,12.258,6.24,crema,1.998],
 [751936424,-3908.6,-1402.4,2.716375,7.341,12.977,6.24,perla,-1.966],
 [751936425,-3911.6,-1383.6,1.148589,14.493,18.848,9.36,cal,-1.836],
 [751936426,-3932.8,-1394.2,-1.995005,15.056,9.769,6.24,arena,-5.167],
 [751936427,-3940.3,-1372.9,-1.991987,8.782,13.488,6.24,piedra,2.505],
 [751936428,-3936.8,-1381.5,-1.993176,7.267,13.728,6.24,perla,-1.955],
 [751936429,-3951.7,-1344.3,-1.994722,13.829,13.842,6.24,cal,4.03],
 [751936430,-3946.1,-1362,-1.991633,13.771,12.899,6.24,crema,3.97],
 [751936431,-3921,-1367.9,1.147878,17.413,12.174,9.36,perla,-1.014],
 [751936434,-3882.6,-1288.7,1.150114,9.443,5.686,3.33,piedra,-1.863],
 [751936435,-3905.5,-1296.3,-0.424908,22.8,15.869,6.24,cal,2.631],
 [751936437,-3942,-1315.1,1.147381,10.441,14.161,35.28,perla,-0.869]
]
const punto=([,x,z,a],u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
function casa(d,p){
 const [id,x,z,A,w,k,H,tono,ingreso]=p,n=id%1000,r=w/2
 const f=({423:6.082,424:6.488,425:9.34,426:4.812,427:6.671,428:6.803,429:6.981,
  430:6.427,431:6.067,434:2.861})[n]??k/2
 const suelo=(u,v)=>cota(...punto(p,u,v))-cota(x,z)
 const b=(u,y,v,m,h,s,t)=>d.caja(u,y,v,m,h,s,0,t)
 d.orientar(x,z,A)
 function ala(a,c,g,t,color=cemento){
  const u=(a+c)/2,v=(g+t)/2,m=c-a,s=t-g
  const base=Math.min(-1.278,suelo(a,g)-.23,suelo(c,g)-.23,suelo(a,t)-.23,suelo(c,t)-.23)
  b(u,(H-.149+base)/2,v,m,H-.149-base,s,tono)
  b(u,H-.112,v,m,.074,s,piedra)
  b(u,H-.0375,v,m-.013,.075,s-.014,color)
 }
 function vano(u,y,v,m,h=1.349){
  b(u,y,v+.036,m,h,.109,marco)
  b(u,y,v+.092,m-.089,h-.113,.036,cristal)
  d.perfiles(u,y,v+.144,m-.061,h-.097,.067,m>2.75?5:3,false,perla)
  if(d.detalle)b(u,y-h/2-.044,v+.112,m+.215,.094,.247,piedra)
 }
 function entrada(u,m){
  const h=suelo(u,f+.26)
  b(u,h+1.103,f+.034,m+.147,2.273,.132,marco)
  b(u,h+1.063,f+.112,m,2.156,.055,madera)
  b(u,h+2.273,f+.266,m+.574,.156,.622,cal)
  b(u,h-.054,f+.233,m+.28,.211,.577,cemento)
  if(d.detalle){
   b(u+m*.317,h+1.067,f+.164,.038,.35,.067,cemento)
   b(u,h+1.956,f+.152,m-.13,.229,.037,sombra)
  }
 }
 function pares(u,m){
  vano(u,suelo(u,f)+1.513,f,m)
  for(let y=H-1.559;y>3.6;y-=3.08)vano(u,y,f,m+.105,1.42)
 }
 function friso(u,y,m,v=f){
  b(u,y,v+.085,m,.159,.248,perla)
  if(d.detalle)b(u,y-.068,v+.17,m-.094,.061,.135,cemento)
 }
 // Partir por los quiebres evita cerrar el patio posterior de la 435.
 if(n===435){
  ala(-11.305,11.432,-4.832,6.404)
  ala(-11.291,-3.386,-7.897,-4.832)
  ala(4.409,11.442,-7.918,-4.832)
  ala(-7.622,-.298,6.404,7.881)
 }else if(n===425){
  ala(-7.244,7.177,-5.945,9.34)
  ala(-7.271,2.737,-9.446,-5.945)
 }else if(n===423)ala(-4.051,3.873,-6.112,6.082)
 else if(n===424)ala(-3.671,3.625,-6.467,6.488)
 else if(n===434)ala(-4.746,4.674,-2.779,2.861)
 else if(n===437){
  b(0,16.122,0,w,34.874,k,tono)
  b(0,33.601,0,w+.181,.084,k+.161,cemento)
 }else if(n===426)ala(-7.494,7.544,-4.945,4.812)
 else if(n===427)ala(-4.361,4.411,-6.803,6.671)
 else if(n===428)ala(-3.645,3.604,-6.894,6.803)
 else if(n===429)ala(-6.939,6.844,-6.828,6.981)
 else if(n===430)ala(-6.803,6.914,-6.422,6.427)
 else ala(-8.661,8.727,-6.041,6.067)
 if(n===437){
  // Planta de 10,44 × 14,16 m. El frente de la 104 mira a Caminos.
  // Altura y entrada provisionales, sin rotular una portería no comprobada.
  entrada(ingreso,1.609)
  vano(-3.461,1.766,f,1.972,1.86)
  vano(2.744,1.734,f,3.294,2.062)
  b(-.824,2.824,f+.449,4.724,.232,1.05,cal)
  b(-2.945,1.211,f+.698,.172,3.086,.214,cemento)
  b(1.295,1.211,f+.698,.172,3.086,.214,cemento)
  b(0,3.298,f+.047,w+.223,.462,.343,cal)
  b(-1.233,18.439,f+.052,1.424,29.91,.124,cemento)
  // Una geometría compartida contiene los vanos de las cuatro caras.
  function nivel(caja){
   function ventana(u,v,m,giro,extra=0,color=cristal){
    const X=Math.sin(giro),Z=Math.cos(giro)
    const pieza=(y,p,w,h,s,t)=>caja(u+X*(p+extra),y,v+Z*(p+extra),
     Math.abs(X)>.5?s:w,h,Math.abs(X)>.5?w:s,t)
    pieza(0,.052,m,1.421,.113,color)
    if(d.detalle){
     pieza(-.719,.098,m+.165,.083,.237,piedra)
     pieza(0,.123,.046,1.406,.051,perla)
    }
   }
   ventana(-3.581,f,1.958,0)
   ventana(-1.237,f,.816,0,.115,sombra)
   ventana(1.179,f,2.269,0)
   ventana(3.883,f,1.337,0)
   caja(2.47,-1.321,f+.085,5.388,.159,.248,perla)
   if(d.detalle)caja(2.47,-1.389,f+.17,5.294,.061,.135,cemento)
   for(const t of [-3.296,-.352,3.178])ventana(-t,-f,1.848,PI)
   for(const lado of [1])for(const t of [-5.423,-2.686,.817,4.465])
    ventana(lado*r,-t,t>2?2.746:1.274,lado*PI/2,.071)
  }
  for(let i=0;i<10;i++)d.planta('villa-silver-104',0,4.914+i*3.001,0,0,1,nivel)
  // Costado probable desde La Ría. La banda oscura y los huecos
  // estrechos se ven en la parte alta. La base queda detrás del pasamanos.
  d.orientar(x,z,A-PI/2)
  const marfil=0xf1efea,hielo=0xe7edf0,azul=0x435d6a
  b(-6.433,18.447,r+.072,1.295,30.11,.164,marfil)
  b(.144,18.447,r+.095,1.38,30.11,.218,hielo)
  b(5.828,18.447,r+.091,2.503,30.11,.197,marfil)
  for(let j=0;j<10;j++){
   const piso=3.425+3.001*j
   d.planta('silver-49e-'+(j%2),0,piso,r,0,1,c=>{
    c(-3.324,.013,.517,4.942,.182,1.225,marfil)
    c(-3.324,1.412,.041,4.691,2.566,.109,j%2?azul:0x50717b)
    c(-3.324,1.445,.124,1.241,2.342,.054,0x81949b)
    c(-3.324,.287,1.047,4.865,.401,.141,hielo)
    c(-3.324,1.034,1.075,4.896,.065,.063,perla)
    for(const t of [-1,1]){
     c(-3.324+t*2.389,1.482,.547,.167,2.974,1.098,marfil)
     c(-3.324+t*.79,.76,1.073,.047,.553,.061,cal)
    }
    if(!d.detalle)c(-3.324,.75,1.014,4.616,.539,.052,0x769196)
    // Pilares medianeros y dos vanos bajo alero a la derecha.
    c(-.6,1.503,.339,.468,3.004,.724,perla)
    c(2.883,1.536,.08,3.596,1.69,.218,cemento)
    c(2.884,1.537,.192,3.522,1.567,.042,cristal)
    c(2.887,.721,.287,3.831,.169,.685,hielo)
    c(2.887,2.356,.197,3.847,.11,.444,marfil)
    c(2.718,1.485,.223,.393,1.703,.193,marfil)
    if(!d.detalle)return
    for(const t of [-1,1]){
     c(-3.324+t*.615,1.392,.196,.041,2.496,.048,cemento)
     c(2.894+t*.991,1.529,.23,.04,1.605,.061,perla)
    }
    c(-3.324,2.841,.344,4.59,.029,.611,0x6c7575)
    c(2.884,1.256,.233,3.536,.039,.05,marfil)
   })
   if(d.detalle)d.cristalClaro(-3.324,piso+.735,r+1.018,4.637,.528,.016,0x8ab1b7)
  }
  b(-3.324,33.499,r+.448,5.041,.194,1.39,marfil)
  b(2.623,33.544,r+.252,4.713,.157,.609,hielo)
  {
   const lado=1
   d.orientar(x,z,A+lado*PI/2)
   b(-lado*.834,18.506,r+.049,2.146,29.846,.128,piedra)
   friso(.037,3.323,14.113,r)
   friso(.037,33.471,14.113,r)
  }
  d.orientar(x,z,A)
  b(.042,34.105,-.611,5.264,2.272,5.857,perla)
  b(.042,35.226,-.611,5.436,.108,6.002,cal)
  return
 }
 if(n!==435)entrada(ingreso,1.287)
 if(n===423){
  pares(-1.396,3.013)
  vano(2.101,4.867,f,1.679)
  d.orientar(x,z,A-PI/2)
  for(const u of [-3.529,1.477])vano(u,4.757,r,1.743)
 }else if(n===424){
  pares(1.358,2.809)
  vano(-1.834,4.731,f,1.44)
  friso(-.132,3.247,6.587)
 }else if(n===425){
  pares(-4.917,2.477)
  pares(1.431,2.761)
  pares(4.986,2.361)
  for(const y of [4.721,7.813])vano(-1.866,y,f,1.283)
  friso(3.152,3.295,7.24)
  d.orientar(x,z,A+PI/2)
  for(const u of [-6.475,-1.241,3.494])
   for(const y of [2.118,4.914,7.864])vano(u,y,7.177,1.996)
  vano(7.669,7.911,2.737,1.511)
 }else if(n===426){
  for(const u of [-2.179,1.061,4.867])pares(u,2.453)
  vano(-5.228,4.621,f,1.616)
  friso(-1.349,3.214,11.402)
 }else if(n===427){
  pares(-1.858,3.429)
  vano(2.188,4.669,f,2.531)
  friso(-1.91,3.21,4.164)
 }else if(n===428){
  pares(1.213,2.691)
  vano(-1.908,4.627,f,1.407,1.077)
 }else if(n===429){
  pares(-4.708,2.666)
  pares(-.825,3.355)
  vano(3.682,4.542,f,3.131)
  friso(3.723,3.235,4.669)
  d.orientar(x,z,A+PI/2)
  vano(3.242,4.704,r,2.166)
 }else if(n===430){
  pares(-4.217,3.222)
  pares(.096,2.561)
  vano(4.137,4.762,f,1.634)
  friso(-2.848,3.107,7.302)
 }else if(n===431){
  pares(-6.849,1.896)
  pares(-3.685,2.024)
  pares(2.599,2.88)
  pares(6.43,2.535)
  for(const y of [4.698,7.84])vano(-.978,y,f,1.008)
  for(const y of [3.276,6.129])friso(4.431,y,8.168)
 }else if(n===434){
  pares(1.454,3.449)
  friso(-.343,2.873,8.605)
  d.orientar(x,z,A-PI/2)
  vano(.345,1.608,r,2.368,1.168)
 }else{
  // El ala que avanza 1,5 m y los dos costados de la planta quebrada
  // conservan sus propios planos de vanos.
  for(const u of [-9.488,5.787,9.185]){
   vano(u,suelo(u,6.436)+1.444,6.404,1.852)
   vano(u,4.679,6.404,2.137)
  }
  vano(2.548,4.645,6.404,1.561)
  for(const u of [-5.585,-2.485]){
   vano(u,suelo(u,7.882)+1.47,7.881,2.023)
   vano(u,4.635,7.881,2.301)
  }
  friso(-3.856,3.131,7.321,7.881)
  const h=suelo(ingreso,6.4)
  b(ingreso,h+1.073,6.445,1.308,2.298,.132,marco)
  b(ingreso,h+1.038,6.522,1.181,2.164,.059,madera)
  friso(ingreso,h+2.388,2.355,6.536)
  d.orientar(x,z,A-PI/2)
  for(const u of [-5.213,-1.561,3.063]){
   vano(u,4.476,11.305,2.223)
   vano(u,1.38,11.305,1.975)
  }
  d.orientar(x,z,A+PI)
  for(const u of [-1.905,1.921])vano(u,4.789,4.832,2.341)
 }
}
function tramo(id,n,via,indices,ini,tomas,nota){
 const grupo=indices.map(i=>plantas[i]),p=grupo[0]
 const [u,v,s,t,elevacion]=ini,[x,z]=punto(p,u,v),[a,b]=punto(p,s,t)
 return {
  id:'villa-'+id,n,dir:via+' · Villa Santos',x,z,a:atan2(a-x,z-b),elevacion,radio:135,
  fuente:id==='silver-tower'?'https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2024/08/res-0184-2011.pdf#page=2':
   'https://www.openstreetmap.org/way/'+p[0],
  ocultar:grupo.map(r=>r.slice(1,3)),alcance:nota+' Fachadas a la calle estimadas.',
  ...(grupo.length===1?{alturaJuego:p[6],pisosJuego:id==='silver-tower'?11:Math.round(p[6]/3.12)}:{}),
  ...(id==='silver-tower'?{edificio:{x:p[1],z:p[2],h:p[6],ancho:14.161,encuadre:.48,nombre:n}}:{}),
  perspectivas:tomas.map(([vista,nombre,u,v,h,s,t,y,campo])=>{
   const [a,b]=punto(p,u,v),[x,z]=punto(p,s,t)
   return {vista,nombre,origen:p.slice(1,3),ojo:[a,h,b],rumbo:atan2(x-a,b-z),
    inclinacion:atan2(h-y,Math.hypot(x-a,z-b)),campo}
  }),
  dibujar(d){for(const p of grupo)casa(d,p);d.orientar()}
 }
}
export const villaDosFrentes=[
 tramo('silver-tower','Silver Tower','Calle 104 #49E-09',[11],
  [-3.112,20.39,-.773,7.02,-.209],[
   ['esquina','Esquina de la 49E',-16.188,18.964,9.652,-2.311,2.661,15.564,81],
   ['calle','Frente hacia la 104',-.034,27.314,16.221,0,6.934,17.682,86],
   ['costado','Balcones hacia La Ría',-36.014,-18.261,24.851,-5.22,-1.003,19.379,51],
   ['baranda','Balcones de la esquina',-15.83,-6.828,15.834,-5.22,-3.28,18.862,62],
   ['torre','Desde la 49E',-30.12,3.07,17.74,-4.852,.785,17.491,77]
  ],'Costado probable hacia La Ría. Posición y once niveles estimados por dirección, marcador y piso del anuncio.'),
 tramo('103-nueve','Planta baja junto a Equus','Calle 103 cerca del #49E-9',[9],
  [-1.855,14.687,-1.746,2.978,-.039],[
   ['costado','Entre la 49E y Equus',-8.835,10.122,6.549,-1.243,1.793,1.954,56]
  ],'Dirección probable. Número de pisos sin confirmar.'),
 tramo('esquina-104','Planta escalonada de la esquina','Carrera 49E con calle 104',[10],
  [1.979,13.592,2.388,6.472,-.145],[
   ['esquina','Retorno de la 104',-17.723,18.792,8.355,-6.328,5.696,3.439,64],
   ['patio','Entrante al fondo',.271,-11.137,17.562,.315,-1.621,5.881,72]
  ],'Dos pisos y entrante de 7,79 m al fondo. No hay prueba de un conjunto ni de su nombre.'),
 tramo('104-tres','Dos volúmenes de tres niveles','Calle 104 entre carreras 49E y 50',[2,8],
  [-2.315,19.442,-1.811,9.401,-.235],[
   ['planta','Esquina retirada',11.958,6.471,17.214,4.136,-4.582,6.913,69],
   ['segundo','Frente de 17 metros',-16.571,17.688,7.487,-19.243,4.096,4.496,67]
  ],'La placa 49E-89 indica el orden. El remate de tejas de la foto se conserva en la casa contigua.'),
 tramo('50-estrechas','Dos frentes de la carrera 50','Carrera 50 entre calles 104 y 105',[0,1],
  [1.245,11.282,1.969,6.154,-.179],[
   ['par','Dos casas hacia la 50',3.996,17.873,6.543,3.619,5.826,3.604,60],
   ['derecha','Segunda casa',6.751,12.682,3.864,7.171,6.177,3.137,61]
  ],'Dos pisos y anchos distintos. Se preserva la separación entre las dos plantas.'),
 tramo('105-estrechas','Los tres frentes hacia la 50','Calle 105 entre carreras 49E y 50',[5,3,4],
  [-2.118,15.619,-1.962,6.89,-.177],[
   ['ancha','Frente de 15 metros',-12.523,19.103,6.311,-13.118,6.592,3.338,62],
   ['doble','El par de casas estrechas',5.457,18.912,7.562,6.155,5.731,3.361,67]
  ],'La planta más ancha queda próxima a la referencia de placa 49E-90.'),
 tramo('105-pareja','Las dos casas junto a los balaustres','Calle 105 cerca de la 49E',[6,7],
  [3.746,16.672,4.037,6.887,-.139],[
   ['primera','Hacia la referencia 49E-30',8.765,19.646,8.073,1.034,3.97,3.117,59],
   ['segunda','Hacia la referencia 49E-50',-14.041,16.137,6.461,-17.917,7.094,3.101,72]
  ],'Numeración aproximada y diferentes retiros según el plano.')
]
