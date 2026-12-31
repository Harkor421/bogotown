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
  return {geometria:g.rotateX(-PI/2).translate(0,-2.5,0),ladrillo:true}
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


// La coronación se mantiene a cota casi constante aunque descienda el andén.
// Hay nueve plantas con vivienda sobre el nivel de acceso.
const rosa=0xd6aa9d,gres=0xc9917c,humo=0x41656a,leche=0xf1ede6
function jardin(d,i,h){
 const b=masa(d,i,h,rosa),base=h-27.05
 // Dos franjas de balcón. El antepecho opaco cubre la parte baja del vidrio.
 for(const s of [-1,1]){
  const ancho=s<0?5.87:6.07
  b(s*16.78,base+13.452,9.703,1.59,26.88,.563,leche)
  b(s*15.664,base+13.455,10.17,.644,26.89,1.25,leche)
  b(s*8.782,base+13.275,9.836,.498,26.545,.871,leche)
  b(s*4.005,base+13.239,9.614,1.962,26.411,.233,0x785757)
  b(s*10.293,base+13.162,-9.746,.576,26.32,.55,tiza)
  b(s*16.82,base+13.18,-9.747,1.209,26.341,.51,leche)
  b(s*19.23,base+13.255,-9.616,4.659,26.446,.327,arena)
  b(s*9.9,base/2,9.63,18.945,base,.429,0x453635)
  for(const u of [2.83,8.41,15.888,19.48]){
   b(s*u,base/2,9.903,.421,base,.698,rosa)
   if(d.detalle)for(let k=0;k<4;k++)b(s*(u-3.458+k*.956),base*.44,9.903,.041,base*.872,.056,0x8d7e72)
  }
  for(let j=0;j<9;j++){
   const y=base+j*2.933,a=j+2*i
   // Balcones del jardín, aleros salientes y barandas de vidrio verdoso.
   const u=s*12.107
   b(u,y+1.423,9.624,ancho+.213,2.817,.254,0x604e48)
   b(u,y+1.312,9.786,ancho-.153,2.496,.144,vidrio(a,s+13))
   b(u,y+.044,10.243,ancho+.353,.202,1.595,leche)
   b(u,y+.314,10.982,ancho+.177,.729,.162,leche)
   b(u,y+.994,10.971,ancho+.042,.62,.074,humo)
   if(d.detalle){
    b(u,y+1.329,10.984,ancho+.128,.034,.095,aluminio)
    d.perfiles(u,y+1.246,9.903,ancho-.29,2.406,.047,5,false,perfil)
    d.perfiles(u,y+.982,11.011,ancho-.13,.559,.032,5,false,aluminio)
    for(const k of [-1,1])b(u+k*(ancho+.072)*.5,y+.338,10.386,.106,.687,1.302,leche)
    if((i+j+s)%4===0){
     b(u+1.379,y+.403,10.49,.44,.64,.495,gres)
     d.mata(u+1.379,y+.66,10.49,.746,j,0x427442)
    }
   }
   const banda=(x,w)=>ventanal(d,b,s*x,y+1.602,9.641,w,vidrio(a,s+Math.floor(x)),j+s)
   banda(19.318,1.896);banda(6.59,1.82)
   b(s*4.002,y+1.57,9.773,1.273,1.828,.152,vidrio(j+i,4+s))
   if(d.detalle)b(s*4.002,y+.678,9.914,1.392,.223,.39,ocre)
   terraza(d,b,s*13.587,y,-9.737,5.744,j+i,1,-1)
   b(s*13.587,y+.312,-10.958,5.765,.564,.16,leche)
   ventanal(d,b,s*19.11,y+1.53,-9.866,2.527,vidrio(j+i,s+2),j,-1)
   ventanal(d,b,s*6.282,y+1.53,-9.69,2.18,vidrio(j,6+i+s),j,-1)
   const extremo=s===1?(i<6?21.278:22.145):(i<6?-21.906:-21.289)
   b(extremo,y+1.855,4.825,.249,.544,.563,perfil)
   b(s*21.938,y+1.733,-4.426,.306,.728,.733,perfil)
   b(s*21.963,y+1.829,-7.117,.313,.628,.42,perfil)
   if(d.detalle){
    b(s*17.441,y+1.68,-1.989,2.165,1.637,.414,azul)
    b(s*17.441,y+1.68,1.698,2.165,1.637,.28,azul)
   }
  }
 }
 for(let j=0;j<9;j++){
  const y=base+2.933*j
  ventanal(d,b,.08,y+1.585,9.656,3.883,vidrio(i*2+j,3),j)
  b(.08,y+.899,9.798,4.277,.143,.341,leche)
  b(.08,y+1.213,-9.862,3.918,2.363,.26,0x536e77)
  b(.08,y+.481,-10.024,4.113,.94,.232,gris)
  d.perfiles(.08,y+.47,-10.221,3.98,.858,.091,8,true,aluminio)
 }
 b(0,base-.241,9.821,43.79,.588,.629,rosa)
 b(0,h-.451,10.018,34.758,1.052,1.976,leche)
 b(0,h-.464,-10.046,34.71,1.037,1.981,leche)
 b(0,h+1.711,-.311,10.12,3.469,7.587,rosa,'lavado')
 b(0,h+3.481,-.311,10.36,.157,7.81,arena)
 cubierta(d,b,h)
 d.orientar()
}
function entrada65(d){
 // Calle y eje de llegada cartografiados. Pórtico estimado.
 d.orientar(-2712.1,-2336.1,-.454)
 const b=(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
 b(1.197,3.649,1.719,17.17,.378,5.178,leche)
 b(1.197,3.853,1.719,17.23,.053,5.21,aluminio)
 b(-.417,1.773,1.812,3.498,3.439,3.674,arena)
 b(-.417,2.127,-.049,3.096,1.736,.117,azul)
 b(-.422,2.128,-.121,.057,1.822,.058,aluminio)
 for(const x of [-6.942,1.65,9.42])b(x,1.64,.068,.394,3.734,.621,tiza)
 for(const x of [-4.52,5.51]){
  const w=x>0?7.225:4.352
  b(x,1.485,.853,w,2.862,.177,0x594f43)
  d.verja(x,1.482,.704,w,2.943,.17,0xd4c6aa)
  b(x,1.059,-.264,w,.088,.075,tiza)
 }
 for(const x of [-10.561,13.116]){
  b(x,1.195,.252,6.873,2.761,.723,arena)
  if(d.detalle)for(let i=0;i<13;i++)d.mata(x+i*.493-3,.153,-.637,.95+.203*sin(i),i,.5>sin(i)?0x487536:0x69843a)
 }
 d.orientar()
}

// La ubicación de los vasos sale del ajuste compartido de dos fotografías.
// La cota del deck queda por encima de la rasante en sus cuatro esquinas.
const xPiscina=-2697.9463,zPiscina=-2240.3494,aPiscina=-.39342009
function aguaMosaico(carriles){
 return (g,w,h)=>{
  const fondo=g.createLinearGradient(0,0,w,h)
  fondo.addColorStop(0,'#2badc3')
  fondo.addColorStop(.53,'#56c9d7')
  fondo.addColorStop(1,'#359abd')
  g.fillStyle=fondo;g.fillRect(0,0,w,h)
  let n=375
  for(let i=0;i<w;i+=15)for(let j=0;j<h;j+=10){
   n=16807*n%2147483647
   g.fillStyle=n%2?'rgba(240,254,254,.078)':'rgba(27,114,145,.082)'
   g.fillRect(i,j,14,9)
  }
  if(carriles){
   g.fillStyle='#196987'
   for(const v of [.254,.5,.746]){
    g.fillRect(97,h*v-4,w-194,8)
    for(const u of [97,w-106])g.fillRect(u,h*v-28,9,56)
   }
  }
 }
}
function patio(d){
 const y=1.254,beige=0xe3c6ab,sol=0xfbede1,grava=0x8c7668
 d.orientar(xPiscina,zPiscina,aPiscina)
 const b=(x,h,z,w,l,f,c,m)=>d.caja(x,h+y,z,w,l,f,0,c,m)
 const piso=(x,z,w,f,c,h=0)=>b(x,h-1.64,z,w,3.27,f,c)
 piso(-12.37,-5.68,55.427,26.83,beige)
 piso(-15.804,-22.37,49.44,6.38,0xe8c4a7,.147)
 piso(-6.414,9.412,44.98,3.117,0x788e4b,.052)
 piso(16.366,-5.36,1.98,24.65,0xb3a083,-.28)
 for(const u of [-30,-18,-6,6]){
  b(u,.023,-9.6,7.43,.036,1.808,grava)
  b(u+2.212,.023,-15.752,6.47,.038,2.498,grava)
 }
 for(const u of [-33,-14.752,3.5]){
  b(u,.164,-22.388,7.423,.031,1.787,grava)
  for(const s of [-1,1]){
   b(u,.303,-22.35+s*2.368,8.473,.324,1.204,rosa)
   b(u,.508,-22.35+s*2.368,8.579,.088,1.258,sol)
   b(u,.564,-22.35+s*2.368,8.046,.114,1.002,0x765440)
   for(let i=0;i<13;i++)d.mata(u-3.76+i*.623,y+.567,-22.35+s*2.368,.543+(i%3)*.137,i,0x4c7132)
   for(const k of [-1,1])b(u+5.347*k,.411,-22.35+s*2.438,1.884,.536,.656,leche)
  }
 }
 // Los cantos quedan ligeramente por encima del agua.
 for(const [x,z,w,f,n] of [[0,0,16.53,10.067,1],[-14.004,.79,7.62,8.62,0]]){
  b(x,.022,z,w+1.142,.057,f+1.142,grava)
  b(x,.061,z,w+.458,.068,f+.458,leche)
  b(x,.095,z,w,.015,f,0x49c0d8)
  if(n)for(const s of [-1,0,1])b(x,.107,z+s*2.476,w-1.76,.01,.086,0x276d82)
  d.losa(x,y+.123,z,w,f,aguaMosaico(n),true)
  for(const z0 of [-2.712,-2.106]){
   for(const u of [-.372,.378])d.tronco(x+w/2+u,y+.347,z+z0,.024,.024,.65,aluminio)
   b(x+w/2,.686,z+z0,.809,.054,.049,aluminio)
  }
 }
 for(const [x,z,w] of [[-3.222,6.468,32.23],[-5.849,-6.545,29.105]]){
  b(x,.235,z,w,.44,.146,sol)
  b(x,1.204,z,w,.042,.049,aluminio)
  for(let j=0;j<21;j++){
   const u=x-w/2+(j+.5)*w/21
   d.cristalClaro(u,y+.817,z,w/21-.032,.762,.037,0xaacaca)
   if(d.detalle)b(u-w/42,.779,z,.028,.779,.044,perfil)
  }
 }
 // Pérgola lateral con dos paños abiertos y una cara protegida del sol.
 for(const s of [-1,1]){
  b(2.814,3.206,-13.027+s*2.909,23.517,.284,.175,0xa5967f)
  for(const u of [-8.616,-2.816,3.032,8.74,14.04])b(u,1.596,-13.027+s*2.909,.27,3.19,.265,0xa59885)
 }
 b(2.015,3.364,-13.027,7.487,.121,6.177,grava)
 for(let k=0;k<85;k++)b(-8.866+k*.277,3.421,-13.027,.13,.137,6.012,0xd6c3a5)
 for(let k=0;k<13;k++)b(10.549,.168+k*.213,-16.072,6.914,.105,.088,0xbdab91)
 for(let i=0;i<6;i++){
  const x=-7.133+i*2.951
  b(x,.476,-13,.921,.899,.79,0xb39878)
  b(x,.955,-13,1.481,.074,1.48,0xe4d4bc)
  for(const s of [-1,1]){
   b(x,.279,-13+s*1.156,.574,.55,.491,0x92765c)
   b(x,.743,-13+s*1.379,.566,.499,.075,0xb19978)
  }
 }
 // Bajo pabellón, ventanas al jardín y cuarto técnico a un costado.
 b(-39.015,1.374,-1.676,4.377,3.285,11.352,0xe4d8c8)
 b(-39.015,3.074,-1.676,4.55,.156,11.55,0xf3ebe0)
 for(const z of [-4.637,-.762,2.073])b(-41.236,1.37,z,.159,1.424,1.528,0x617a78)
 b(-41.252,1.146,-1.15,.195,2.29,1.746,0x876e56)
 for(const u of [-38.392,-34.847]){
  b(u,.819,5.396,2.999,1.655,2.792,arena)
  b(u,1.709,5.396,3.047,.15,2.862,leche)
  d.tronco(u,y+1.85,5.396,.606,.606,.224,gris)
 }
 d.orientar()
}

// La cancha verde de arcos y la placa polideportiva se ven al fondo
// de la toma del jardín. Los dos tratamientos y niveles son distintos.
function cancha(d){
 d.orientar(xPiscina,zPiscina,aPiscina)
 const b=(x,h,z,w,l,f,c,a=0)=>d.caja(x,h,z,w,l,f,a,c)
 const claro=0xf0e6d0,arena=0xcfaf8d,malla=0xc3c9bd
 function placa(p,h,c,n){
  d.superficie(0,h,0,n,T=>{
   const s=new T.Shape()
   p.forEach(([u,v],j)=>j?s.lineTo(u,-v):s.moveTo(u,-v))
   s.closePath()
   const g=new T.ExtrudeGeometry(s,{depth:3.14,bevelEnabled:false})
   return {geometria:g.rotateX(-Math.PI/2).translate(0,-3.14,0)}
  },c)
 }
 // El césped se acerca a la curva sin entrar en las torres.
 placa([[-80,8],[-60,-12],[-42,-13],[-39,-6],[-39,7],[13,7],[14,20],[-11,38],[-59,41],[-83,36]],1.943,0x7f9652,'Central · zonas verdes')
 placa([[-59,-16],[-23,-40],[20,-48],[29,-47],[22,-8],[14,4],[-42,4],[-42,-12]],1.151,0xcbb299,'Central · plazoleta')
 placa([[-55,-15],[-22,-37],[16,-42],[16,-19],[-40,-19]],1.305,0xdcb998,'Central · paseo')
 for(const x of [-38.21,-23.3,-8.54,6.29]){
  b(x,1.46,-28.13,8.28,.418,1.352,rosa)
  b(x,1.703,-28.13,8.42,.068,1.48,claro)
  b(x,1.806,-28.13,7.965,.17,1.143,0x76543a)
  for(let k=0;k<16;k++)d.mata(x-3.783+k*.503,1.786,-28.13,.477+.09*(k%3),k*.2,k%3?0x6b8b42:0x4c7a3b)
 }
 // Losa, líneas y vetas de césped. Los arcos son figuras de tres dimensiones.
 function campo(x,z,w,f,deporte){
  const futbol=deporte==='futbol',y=futbol?2.192:2.305
  b(x,y-.155,z,w+.83,.302,f+.83,0xb59c80)
  b(x,y+.031,z,w,.078,f,futbol?0x41683a:0x556650)
  d.losa(x,y+.079,z,w,f,(g,W,H)=>{
   g.fillStyle=futbol?'#365e38':'#505a48';g.fillRect(0,0,W,H)
   if(futbol)for(let k=0;k<13;k+=2){g.fillStyle='#39653a';g.fillRect(W*k/13,0,W/13,H)}
   g.strokeStyle='#f1ecde';g.lineWidth=6;g.strokeRect(39,27,W-78,H-54)
   g.fillStyle=futbol?'#cf7d24':'#7f3738'
   const circulo=(a,rx,ry,l,r)=>{
    g.beginPath();g.ellipse(a,H/2,rx,ry,0,l,r)
    g.fill();g.stroke()
   }
   for(const s of [-1,1]){
    circulo(s<0?39:W-39,W*.163,H*.288,s<0?-PI/2:PI/2,s<0?PI/2:3*PI/2)
    g.strokeRect(s<0?39:W-172,H*.358,133,H*.284)
   }
   circulo(W*.5,161,84,0,PI*2)
   g.beginPath();g.moveTo(W/2,27);g.lineTo(W/2,H-27);g.stroke()
  })
  for(const s of [-1,1]){
   const u=x+s*(w*.5-.474)
   for(const k of [-1,1])b(u,y+1.069,z+k*1.591,.093,2.148,.091,claro)
   b(u,y+2.116,z,.096,.092,3.261,claro)
   if(!futbol){
    b(u+s*.343,y+2.118,z,.115,4.231,.124,gris)
    b(u-s*.164,y+3.726,z,.121,1.106,1.957,leche)
    b(u-s*.427,y+3.417,z,.555,.074,.565,0xba5230)
   }
   if(d.detalle){
    for(let k=0;k<=10;k++)b(u+s*.422,y+1.035,z-1.542+.311*k,.018,2.009,.018,malla)
    for(let k=0;k<7;k++)b(u+s*.411,y+.238+.266*k,z,.026,.023,3.153,malla)
   }
   for(let k=0;k<6;k++)b(x+s*w*.5,y+1.998,z-f/2+f*k/5,.052,4.016,.056,malla)
   b(x+s*w*.5,y+3.98,z,.072,.066,f,malla)
   b(x,y+3.98,z+s*f/2,w,.055,.079,malla)
   for(let k=0;k<7;k++)b(x-w*.5+w*(k+.5)/7,y+1.977,z+s*f/2,.079,4.02,.064,malla)
  }
 }
 campo(-65.68,17.921,28.08,15.78,'futbol')
 campo(-34.282,26.621,28.793,15.375,'placa')
 // Cerramiento del césped y curva del sendero que llega al juego infantil.
 for(let k=0;k<9;k++)d.verja(-48+4.763*k,2.886,8.381,4.769,1.883,.081,0,malla)
 b(-28.9,3.86,8.381,42.863,.089,.078,malla)
 for(const u of [-56.963,-60.821]){
  d.tronco(u,1.952,-.183,4.56,4.56,.14,arena)
  if(d.detalle)for(let k=0;k<22;k++){
   const a=k*PI/22+(u> -59?-.5:.5)*PI
   b(u+4.511*cos(a),2.067,-.183+4.511*sin(a),.072,.145,.673,claro,-a)
  }
 }
 // Refugio amarillo con corredera roja y escalera de huellas cortas.
 for(const u of [-59.889,-58.551])for(const z of [-.678,.516])
  d.tronco(u,3.31,z,.061,.061,2.619,0x27836a)
 b(-59.237,3.239,-.069,1.674,.129,1.498,0xe69527)
 d.tronco(-59.227,4.828,-.078,1.161,.039,.617,0xf2bb37)
 for(const k of [-1,1]){
  d.viga(-59.997,3.246,k*.408,-62.122,2.137,k*.408,.118,0xcb3727)
  d.viga(-58.609,3.243,k*.335,-57.287,2.101,k*.335,.063,0xf3b42a)
 }
 for(let i=0;i<15;i++)b(-60.05-.139*i,3.199-.074*i,-.029,.213,.081,.749,0xe04b31)
 for(let i=0;i<5;i++)b(-58.461+i*.239,3.125-i*.213,-.015,.136,.079,.728,0x38775b)
 for(let j=0;j<13;j++){
  const u=-49.73+j*3.211
  d.mata(u,1.939,9.238,1.027+.091*sin(j),j,j%2?0x608442:0x7c913e)
 }
 for(const [u,v] of [[-46.315,1.302],[-15.436,11.656],[-9.178,16.583],[-16.45,28.735]])d.arbol(u,v,4.97,'palma')
 d.orientar()
}

// Las dos cámaras de balcón conservan el formato de sus fotografías.
const patioA={vista:'jardines',nombre:'Juegos, piscinas y cancha',origen:[-2771.6,-2280.2],
 ojo:[-2787.539,16.90574,-2261.2107],rumbo:1.673664,inclinacion:.036977,alabeo:.0053755,campo:53.722,encuadre:.675297}
const patioB={vista:'piscinas',nombre:'Pérgola y piscinas',origen:[-2726.8,-2293.2],
 ojo:[-2739.876,19.91206,-2273.7521],rumbo:1.996262,inclinacion:.198128,alabeo:.0046643,campo:71.124,encuadre:.536192}
const publicacion='https://www.ciencuadras.com/proyecto-de-vivienda/londono-gomez-sas-central-garden-apartamentos-barranquilla-1552'
const garden=[]
for(let j=0;j<4;j++){
 const i=4+j,[osm,x,z]=torres[i],h=[34.56,33.67,32.49,31.46][j]
 const [X,Z]=[[-2620.2,-2300.7],[-2707.52,-2348.95],[-2745.91,-2366.22],[-2791.4,-2330.33]][j]
 const q=bloque(i,j===1?'buena-central-garden':'buena-central-garden-'+(j+1),
  'Central Garden · Torre '+(j+1),'Carrera 65 #99-109',publicacion,
  'Planta y posición según el plano de las cuatro torres. Costados y frente hacia la plazoleta según fotos de balcón. Ingreso de la 65, colores, altura y distribución por torre aproximados.',h,X,Z,159)
 q.medidasPorHuella[osm][1]=rosa
 if(j===1){
  q.residenciaPropia=696277613
  q.a=Math.atan2(-2712.1-X,Z+2336.1)
  q.perspectivas.push({vista:'entrada',nombre:'Acceso por la 65',origen:[X,Z],
   ojo:[-2707.11,3.874,-2348.21],rumbo:-2.816,inclinacion:-.326,campo:68,encuadre:.89})
 }
 if(j===2)q.perspectivas.push(patioB)
 if(j===3)q.perspectivas.push(patioA)
 const [u,v]=posicion(i,-5.4,32)
 q.perspectivas.push({vista:'balcones',nombre:'Paños del jardín',origen:[x,z],
  ojo:[u,15.753,v],rumbo:Math.atan2(x-u,v-z),inclinacion:-.101,campo:64,encuadre:1.053})
 q.dibujar=d=>{
  jardin(d,i,h)
  if(j===1)entrada65(d)
  if(j===2)patio(d)
  if(j===3)cancha(d)
 }
 garden.push(q)
}
manzana64.push(...garden)
