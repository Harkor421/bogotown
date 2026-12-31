// Manzana entre 64 y 65. Los patios de iluminación se conservan abiertos.
// Las ocho plantas de OSM se enlazan de forma independiente al inventario.
const torres=[
 [1301849682,-2833.8,-2204.2,-0.387833,[[16,16.8],[19,9.5],[10,5.8],[11,3.5],[20.6,7.4],[23.8,-0.5],[-16.7,-17],[-19.6,-9.9],[-6.9,-4.7],[-8.2,-1.5],[-20.9,-6.7],[-23.9,0.5]]],
 [1301849683,-2790.4,-2188.4,-0.234281,[[18.4,14.1],[20.3,6.5],[10.8,4.2],[11.4,1.8],[21.5,4.2],[23.5,-4.1],[-19,-14.4],[-20.9,-6.9],[-7.5,-3.6],[-8.3,-0.3],[-21.7,-3.5],[-23.5,4.1]]],
 [1301849684,-2743.4,-2182.2,0.030149,[[21.6,8.8],[21.3,0.9],[11.6,1.2],[11.6,-1.3],[21.9,-1.6],[21.6,-10.2],[-22.1,-8.8],[-21.9,-1.1],[-8.1,-1.5],[-8,1.9],[-21.7,2.3],[-21.5,10.1]]],
 [1301849685,-2696.7,-2191.9,0.368843,[[23.2,1.2],[20.4,-6.2],[11.3,-2.7],[10.4,-5],[20.1,-8.8],[16.9,-16.7],[-23.9,-1],[-21.1,6.2],[-8.2,1.3],[-6.9,4.5],[-19.8,9.4],[-16.9,16.7]]],
 [1301849681,-2635.2,-2279.3,-0.433538,[[15.2,17.5],[18.6,10.3],[9.8,6.3],[10.8,4],[20.2,8.3],[23.8,0.6],[-15.8,-17.8],[-19.1,-10.8],[-6.6,-5],[-8.1,-1.9],[-20.6,-7.7],[-23.9,-0.6]]],
 [679342346,-2678.4,-2292.2,-0.219672,[[18.7,13.9],[20.4,6.2],[10.9,4.1],[11.5,1.6],[21.6,3.9],[23.5,-4.5],[-19.3,-14],[-21,-6.5],[-7.5,-3.4],[-8.3,-0.1],[-21.7,-3.1],[-23.4,4.5]]],
 [1301849680,-2726.8,-2293.2,0.208682,[[23.6,4.7],[21.9,-3.2],[11,-0.9],[10.6,-3.1],[21.1,-5.3],[19.3,-13.8],[-23.6,-4.7],[-22.2,1.9],[-8.8,-0.9],[-7.4,5.9],[-20,8.5],[-18.9,13.7]]],
 [696277615,-2771.6,-2280.2,0.374102,[[24.1,0.7],[21.1,-6.8],[10.8,-2.7],[9.9,-4.8],[20,-8.8],[16.8,-16.8],[-24,-0.8],[-21.6,5.5],[-8.8,0.5],[-6.3,7],[-18.3,11.7],[-16.4,16.6]]]
]
const {sin,cos,PI}=Math
const arena=0xd0a792,tiza=0xf1efe9,azul=0x44616c,gris=0x8a898a,aluminio=0xc4c5bd,
 sombra=0x514943,perfil=0x464242,madera=0x855a43,ocre=0xbf937b
const paleta=[0x385664,0x3c515c,0x6a848a,0x809595,0x4c6470,0x68777b,0x415563,0x547383,0x93a3a2,0x527381,0x34404c]
const vidrio=(a,b)=>paleta[(a*7+b*5+110)%11]
const posicion=(i,u,v)=>{
 const [,x,z,a]=torres[i]
 return [x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
}
function masa(d,i,h,color){
 const [id,x,z,a,p]=torres[i]
 d.orientar(x,z)
 d.superficie(0,0,0,'Patios · '+id,T=>{
  const forma=new T.Shape()
  p.forEach(([u,v],j)=>j?forma.lineTo(u,-v):forma.moveTo(u,-v))
  forma.closePath()
  const g=new T.ExtrudeGeometry(forma,{depth:h+2.5,bevelEnabled:false})
  return {geometria:g.rotateX(-PI/2).translate(0,-2.5,0)}
 },color)
 d.orientar(x,z,a)
 return (x,y,z,w,l,f,c,m)=>d.caja(x,y,z,w,l,f,0,c,m)
}
// Los ventanales del salón ocupan dos hojas anchas y una estrecha.
// El vidrio de la baranda va por delante de la sombra del balcón.
function ventanal(d,b,x,y,z,w,c,j,s=1){
 b(x,y,z,w+.138,1.496,.158,perfil)
 b(x,y+.026,z+s*.082,w,1.328,.074,c)
 if(!d.detalle)return
 b(x,y-.72,z+s*.136,w+.2,.098,.125,aluminio)
 if(w>2.3)d.perfiles(x,y,z+s*.136,w*.94,1.342,.037,3,false,aluminio)
 else b(x,y,z+s*.136,.044,1.352,.04,aluminio)
 if(j%4===1)b(x-.32*w,y+.286,z+s*.139,w*.32,.763,.022,0xaba99f)
}
function terraza(d,b,x,y,z,w,j,c,s=1){
 b(x,y+1.316,z,w,2.65,.17,sombra)
 b(x,y+1.197,z+.112*s,w-.248,2.36,.087,vidrio(j,2+c))
 b(x,y+.031,z+.576*s,w+.12,.219,1.42,c?tiza:gris)
 b(x,y+.632,z+1.218*s,w-.093,.948,.065,vidrio(j*2,5-c))
 if(d.detalle){
  d.perfiles(x,y+1.198,z+.198*s,w-.38,2.329,.06,5,false,aluminio)
  d.perfiles(x,y+.637,z+1.266*s,w-.124,.926,.044,5,false,aluminio)
  b(x,y+1.129,z+1.225*s,w,.049,.13,aluminio)
  b(x,y+2.49,z+.239*s,w-.18,.168,.68,0x665d54)
  for(const u of [-1,1])b(x+u*(w-.068)/2,y+.621,z+.657*s,.065,.99,1.09,0x7b9494)
  if((j+c)%3===2){
   b(x-1.31,y+.365,z+.695*s,.65,.441,.54,madera)
   d.mata(x-1.31,y+.53,z+.695*s,.82,j*.43,0x568047)
  }
 }
}
function cubierta(d,b,h){
 for(const s of [-1,1]){
  b(0,h+.062,s*5.62,43.22,.102,7.44,0xadaba4)
  b(0,h+.187,s*9.34,43.52,.362,.198,0xd9d1c3)
  b(s*6.89,h+.46,-.42,2.92,.919,4.56,arena)
  b(s*6.89,h+.989,-.42,3.18,.14,4.84,tiza)
  if(d.detalle)for(let j=0;j<4;j++){
   b(s*(3.03+j*3.77),h+.46,-5.75,1.428,.72,.922,aluminio)
   d.perfiles(s*(3.03+j*3.77),h+.481,-5.238,1.31,.48,.085,3,true,perfil)
  }
 }
}
function park(d,i,h){
 const b=masa(d,i,h,arena),base=h-25.18
 // Las dos esquinas del paso sobresalen del apoyo en planta baja.
 // En cada una, un testero de arcilla gira y se encuentra con la celosía.
 if(i===1||i===2){
  const s=i===1?1:-1
  b(s*(i===1?21.945:22.255),base+12.55,5.523,i===1?1.734:1.15,25.1,7.8,arena,'lavado')
 }
 for(const s of [-1,1]){
  const lado=s>0?1:-1
  b(s*16.08,base+12.6,9.604,1.868,25.28,.66,tiza)
  b(s*18.364,base+12.44,9.577,2.61,24.88,.23,gris)
  b(s*13.69,base+12.44,9.571,2.66,24.89,.228,gris)
  b(s*12.504,base+12.48,10.149,.364,24.96,1.503,tiza)
  b(s*6.79,base+12.48,10.15,.32,24.96,1.5,tiza)
  b(s*3.979,base+12.36,9.544,1.428,24.734,.216,sombra)
  b(s*10.08,base+11.504,-9.718,.462,23.061,.521,tiza)
  b(s*16.048,base+12.23,-9.73,.59,24.49,.58,tiza)
  b(s*20.84,base*.5,5.582,.603,base,7.827,arena)
  b(s*6.52,base*.5,9.664,.629,base,.874,arena)
  b(s*14.51,base*.5,9.54,14.49,base,.195,sombra)
  if(d.detalle)for(let k=0;k<4;k++)b(s*(9.33+3.28*k),base*.5,9.808,.464,base,.567,arena)
  for(let j=0;j<9;j++){
   const y=base+j*2.754
   ventanal(d,b,s*(s>0?(i===1?21.29:19.94):(i===2?21.154:20.57)),y+1.707,9.558,1.702,vidrio(i*3+j,s),j+i)
   for(const x of [13.78,18.34]){
    const xx=s*x
    b(xx,y+1.68,9.763,2.289,1.561,.159,vidrio(j+i*3,s*(x>15?1:3)))
    b(xx,y+.51,9.813,2.774,.995,.272,gris)
    if(d.detalle){
     d.perfiles(xx,y+.51,9.983,2.765,.919,.069,8,true,0xc1bbb4)
     b(xx,y+1.72,9.864,.064,1.512,.065,aluminio)
    }
   }
   terraza(d,b,s*9.64,y,9.57,5.373,j+i*2,s===1?1:0)
   ventanal(d,b,s*5.722,y+1.68,9.57,1.429,vidrio(i+j,2),j)
   b(s*3.897,y+1.283,9.687,1.078,2.084,.134,vidrio(i+j,3))
   b(s*3.897,y+.454,9.834,1.29,.7,.24,ocre)
   // La fachada de jardín se ve desde el otro recinto.
   terraza(d,b,s*12.998,y,-9.681,5.438,j+i,1,-1)
   for(const x of [3,6.8,18.9])ventanal(d,b,s*x,y+1.67,-9.638,x===3?3.26:1.947,vidrio(j+i,s+Math.floor(x)),j,-1)
   b(s*21.96,y+1.878,-5.832,.286,.523,.654,perfil)
   b(s*21.96,y+1.673,-2.645,.286,1.264,.834,vidrio(j,s))
   if(d.detalle){
    b(s*11.617,y+1.384,.377,.316,1.934,1.38,vidrio(j,1))
    b(s*19.737,y+1.722,1.508,1.943,1.306,.271,vidrio(j,3))
   }
  }
 }
 for(let j=0;j<9;j++){
  const y=base+j*2.754
  ventanal(d,b,.302,y+1.637,9.562,3.995,vidrio(3+j,i),j)
  if(d.detalle){
   b(.31,y+1.078,9.787,4.184,.071,.134,tiza)
   b(.31,y+.927,9.784,4.184,.059,.136,perfil)
  }
 }
 b(0,base+21.996,9.998,25.295,.535,.954,tiza)
 b(0,base+22.528,10.117,25.295,.58,.668,0xb9b4a7)
 b(0,h-.097,9.902,25.27,.297,.879,tiza)
 b(0,base-.179,9.742,43.56,.34,.725,arena)
 cubierta(d,b,h)
 d.orientar()
}

// Portería sobre la 64. El tablero de la galería atraviesa el vacío entre
// las torres. Los pasos peatonal y de vehículos se mantienen separados.
function porticoPark(d){
 const b=(x,y,z,w,h,f,c,m)=>d.caja(x,y,z,w,h,f,0,c,m)
 d.orientar(-2768.43,-2180.68,-.098)
 b(0,20.571,0,7.32,9.172,3.91,0x9f7865,'lavado')
 b(0,15.875,0,7.362,.269,3.98,0x928074)
 b(0,25.165,0,7.403,.25,4.025,tiza)
 d.orientar(-2771.9,-2165.1,-.271)
 // Basamento, sótano en sombra y cuarto de control.
 b(-4.173,.975,-2.695,8.65,3.08,1.06,0x272426)
 b(-4.173,.83,-2.107,8.46,2.488,.074,0x17171b)
 for(const j of [-8.24,-4.23,-.179]){
  b(j,1.331,-.855,.356,3.24,1.78,0xa0816b)
  b(j,1.427,-.026,.28,.113,.15,tiza)
 }
 b(-13.11,1.42,-1,9.576,3.99,2.215,arena,'lavado')
 b(-4.2,2.922,-1.674,8.35,1.397,3.459,0xcea38a,'lavado')
 b(-4.2,3.63,-1.674,8.47,.14,3.53,0x817268)
 b(-4.3,1.322,.091,7.862,.115,.072,tiza)
 if(d.detalle)for(let i=0;i<17;i++)b(-7.875+i*.461,1.324,.137,.199,.096,.024,i%2?0xbb6548:aluminio)
 b(2.03,1.419,-.513,4.298,3.98,1.339,arena,'lavado')
 b(8.349,.876,-.81,9.945,2.316,1.792,ocre,'lavado')
 b(8.349,2.087,-.81,10.031,.121,1.823,0x886d5b)
 b(6.785,2.573,-1.62,7.43,1.136,1.087,arena,'lavado')
 b(5.69,3.058,-2.729,9.773,.741,1.241,arena,'lavado')
 for(const [x,y,z,w] of [[4.82,3.5,-2.6,7.019],[6.73,3.15,-1.544,8.265],[9.132,2.09,-.575,8.48],[-5.48,3.71,-.58,5.223]]){
  b(x,y+.21,z,w,.429,.622,0x3e612d)
  if(d.detalle)for(let i=0;i<w/.385;i++)d.mata(x-w/2+i*.385,y+.155,z,.504+.093*sin(i*1.924),i*.612,i%3?0x698339:0x4d6e2d)
 }
 b(2.915,4.883,-3.517,5.91,2.996,2.778,0x978e80)
 b(2.87,4.786,-2.047,5.51,2.578,.167,0x2d454e)
 b(2.87,6.137,-2.072,5.959,.302,.474,tiza)
 for(const x of [.1,1.48,2.86,4.24,5.62])b(x,4.796,-1.936,.068,2.512,.065,aluminio)
 // Perfiles blancos, viga corrida y lamas diagonales vistas desde abajo.
 for(const z of [0,-1.72,-3.452])b(-.586,6.502,z,32.372,.221,.161,tiza)
 for(const x of [-16.294,-8.975,-1.284,-.141,7.331,12.553,15.52]){
  b(x,4.935,-.251,.155,3.206,.239,tiza)
  b(x,4.934,-3.242,.178,3.204,.229,tiza)
  b(x,6.261,-1.726,.195,.289,3.524,tiza)
 }
 for(let i=0;i<42;i++)b(i*.779-16.545,6.462,-1.719,.067,.112,3.415,aluminio)
 if(d.detalle){
  for(let i=0;i<171;i++)d.caja(-16.125+i*.179,6.463,-1.739,.067,.069,3.64,.382,0xe3e4df)
  for(let i=0;i<21;i++)b(.146+i*.644,3.044,-3.95,.12,.849,2.716,0xcbb198)
  for(let j=0;j<6;j++)b(8.39,.306+j*.284,.098,9.78,.014,.028,0xad836f)
  for(let i=0;i<26;i++)b(-8.605-i*.397,1.393,.159,.062,3.4,.062,perfil)
  b(-13.4,2.43,.158,9.78,.101,.086,perfil)
 }
 if(d.detalle){
  for(let k=0;k<24;k++)b(-16.39+.334*k,3.822,-2.175,.07,.505,1.031,tiza)
  for(let k=0;k<9;k++){
   b(2.03,.474+k*.336,.166,4.293,.012,.027,0xaa816d)
  }
 }
 d.orientar()
}
const desde64={vista:'pergola',nombre:'Sobre la carrera 64',origen:[-2790.4,-2188.4],
 ojo:[-2771.379,1.993,-2137.896],rumbo:-.0317545,inclinacion:-.388304,alabeo:-.0100254,campo:93.93982,encuadre:.804}
function bloque(i,id,n,dir,fuente,alcance,h,x,z,r=85){
 const [osm,u,v]=torres[i]
 return {id,n,dir,fuente,alcance,x,z,a:Math.atan2(u-x,z-v),elevacion:-.265,radio:r,
  alturaJuego:h,pisosJuego:10,tipoJuego:'torre',ocultar:[[u,v]],medidasPorHuella:{[osm]:[h,arena,10]},
  edificio:{x:u,z:v,h,ancho:43.8,nombre:n,encuadre:.504},perspectivas:[]}
}
const nombres=['Esquina de la 99C','Portería','Puente oriental','Lado de la 99']
const foto='https://www.ciencuadras.com/inmueble/apartamento-en-venta-en-conjunto-central-park-barranquilla-3474873'
export const manzana64=nombres.map((nombre,i)=>{
 const [x,z]=[[-2842.4,-2183.42],[-2773.46,-2158.88],[-2741.7,-2150.11],[-2700.2,-2143.63]][i]
 const h=[31.762,31.576,32.334,32.533][i]
 const q=bloque(i,i===1?'buena-central-park':'buena-central-park-'+['occidente','','puente','oriente'][i],
  'Central Park · '+nombre,'Carrera 64 #99-100',foto,
  i===1||i===2?'Fotografía de la carrera 64. Planta en H, puente y paños de ventanas a ambos lados de la pérgola. La posición precisa del puente y las alturas en metros se dedujeron de la perspectiva.':
   i===0?'Posible vista de la esquina desde la piscina de River Palms. El paño de la 64 se basa en las dos torres centrales.':'Ubicación por contorno y certificación de las cuatro torres. Fachada inferida de las dos centrales.',h,x,z,105)
 if(i===0)q.a+=.058
 if(i===2)q.a-=.255
 if(i===1){
  q.residenciaPropia=-6499100
  q.solidos=[Float32Array.from([[-17.986,-3.986],[13.462,-3.986],[13.462,.18],[-17.986,.18]].flatMap(([u,v])=>[
   -2771.9+u*cos(-.271)+v*sin(-.271),-2165.1-u*sin(-.271)+v*cos(-.271)
  ]))]
  q.alto=6.68
  q.a=Math.atan2(-2772.61-x,z+2165.8)
  q.elevacion=-.257
  q.perspectivas.push(desde64,{vista:'rampa',nombre:'Sótano, jardines y control',origen:[x,z],
   ojo:[-2781.457,2.551,-2154.063],rumbo:.566,inclinacion:-.14,campo:59,encuadre:1.052})
 }
 const [px,pz]=posicion(i,i%2?-13:13,32)
 q.perspectivas.push({vista:'logias',nombre:'Balcón y celosía',origen:torres[i].slice(1,3),
  ojo:[px,16.82,pz],rumbo:Math.atan2(torres[i][1]-px,pz-torres[i][2]),inclinacion:-.071,campo:56,encuadre:.914})
 q.dibujar=d=>{park(d,i,h);if(i===1)porticoPark(d)}
 return q
})
