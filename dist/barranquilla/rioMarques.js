// Marqués de Riomar. Plantas © colaboradores de OpenStreetMap, ODbL.
// Referencias y límites de las vistas en source/barranquilla/norte/rioMarques.md.
import {cota} from './terreno.js'

const X=-1924.8,Z=-1613.9,A=2.427,H=33.21
const {cos,sin,atan2,hypot,PI}=Math
const eje=14.485,base=3.71,paso=(H-base)/11
const cobre=0xb66c4c,arcilla=0xa96044,ladrillo=0xbf7758,marfil=0xede2c9,
 blanco=0xf2eee5,aluminio=0xd4d2c9,acero=0x949794,oscuro=0x393d3a
const vidrios=[0x527c7a,0x558683,0x6c928e,0x779592,0x427573,0x4a7978,0x527675]
function punto(x,z){return [X+x*cos(A)+z*sin(A),Z-x*sin(A)+z*cos(A)]}

function ventana(d,b,x,y,z,w,h,t,barrotes=false){
 b(x,y,z,w,h,.122,aluminio)
 b(x,y,z+.068,w-.119,h-.118,.047,t)
 if(!d.detalle)return
 b(x,y,z+.119,.049,h-.082,.037,blanco)
 if(barrotes){
  d.perfiles(x,y,z+.151,w-.246,h-.122,.03,5,false,blanco)
  for(const v of [-.5,.5]){
   d.perfiles(x+w*v*.402,y,z+.171,w*.285,h-.114,.031,3,false,aluminio)
   b(x+v*w*.302,y+v*h*.287,z+.196,w*.371,.051,.038,blanco)
  }
 }
}

// La losa blanca, el antepecho de vidrio y el pasamanos comparten un
// mismo arco. Cada paño termina en una junta sobre la curva.
function galeria(d,b,x,y,z,w,i){
 const n=d.detalle?6:3
 const borde=t=>z+1.62-.54*t*t
 const tono=vidrios[(i+4)%7]
 b(x,y+.179,z+.56,w,.56,1.123,marfil)
 if(y+paso>H-.01)b(x,H-.081,z+.561,w,.214,1.125,marfil)
 for(let k=0;k<n;k++){
  const m=2*k/n-1,p=2*(k+1)/n-1
  const a=x+m*w/2,c=x+p*w/2,u=borde(m),v=borde(p)
  const t=atan2(u-v,c-a),l=hypot(c-a,v-u),X=(a+c)/2,Z=(u+v)/2
  d.caja(X-.435*sin(t),y+.179,Z-.435*cos(t),l+.018,.568,.872,t,marfil)
  d.caja(X,y+.794,Z,l+.006,.689,.078,t,tono)
  if(y+paso>H-.01)d.caja(X-.435*sin(t),H-.077,Z-.435*cos(t),l+.018,.234,.872,t,marfil)
  if(!d.detalle)continue
  d.caja(X,y+1.153,Z,l+.045,.058,.09,t,blanco)
  d.caja(X,y+.098,Z+.013,l+.013,.013,.021,t,0xc4b8a2)
  if(k%2===0)b(a,y+.793,u,.046,.701,.093,oscuro)
 }
 b(x+w/2,y+.793,borde(1),.051,.701,.092,oscuro)
 b(x,y+1.456,z+.541,.197,2.899,1.181,arcilla)
 for(const s of [-1,1]){
  ventana(d,b,x+s*w*.251,y+1.38,z,w*.439,2.494,vidrios[(i+s+6)%7])
  if(!d.detalle)continue
  b(x+s*.499*w,y+.79,z+.547,.064,.721,1.08,tono)
  b(x+s*.499*w,y+1.155,z+.546,.08,.062,1.094,blanco)
  d.tronco(x+s*w*.224,y+paso-.118,z+.823,.067,.067,.033,0xf9e7c5)
 }
}
// Retornos que se ven a la derecha de Turkana desde Forest 59.
// La placa superior y las dos bandas de borde se mantienen separadas.
function espalda(d,b){
 const y=(H-1.08)*.5
 b(-8.723,y,-12.593,6.817,H+1.08,.101,blanco)
 b(-5.816,y,-12.693,1.634,H+1.09,.183,ladrillo)
 b(-6.683,y,-12.628,.136,H+1.094,.053,arcilla)
 b(-2.039,y,-3.594,3.963,H+1.08,.102,blanco)
 b(.357,y,-3.675,1.648,H+1.08,.181,arcilla)
 b(3.119,y,1.117,3.905,H+1.08,.121,blanco)
 b(5.172,y,1.049,.672,H+1.08,.208,cobre)
 for(let j=0;j<11;j++){
  const h=base+j*paso
  for(const [u,v,w,a] of [[-8.839,-12.655,1.865,1.19],[-11.465,-12.651,.856,1.19],
    [-2.566,-3.673,1.412,1.232],[2.799,1.056,2.732,1.48]]){
   b(u,h+1.667,v,w,a,.106,aluminio)
   b(u,h+1.672,v-.067,w-.113,a-.118,.069,vidrios[(j+(u<0?2:0))%7])
   if(!d.detalle)continue
   b(u,h+1.659,v-.112,.057,a,.051,blanco)
   if(w>2.1)for(const s of [-1,1])b(u+s*w*.25,h+1.656,v-.11,.057,a,.053,blanco)
   b(u,h+1.633-a*.5,v-.113,w+.066,.064,.113,marfil)
  }
 }
 // El cuerpo técnico por encima de la terraza, y su antena fina.
 b(-2.067,H+1.922,-1.673,4.838,3.864,4.721,blanco)
 b(-2.067,H+3.899,-1.673,5.167,.138,5.043,marfil)
 b(-2.067,H+3.779,-4.183,5.114,.09,.047,0x605e5b)
 if(d.detalle){
  d.tronco(-2.189,H+4.763,-.857,.039,.029,1.768,acero)
  for(const z of [-2.61,-.84])b(.389,H+1.601,z,.085,1.492,.831,0x51605d)
 }
}

// Vista desde Arbebla. El testero a +X y el retorno al fondo pertenecen
// al segundo cuerpo. Los dos quiebres de la planta siguen siendo visibles.
function testero91(d,b){
 const y=(H-.931)/2
 const hueso=0xf6f2e9
 // Paños sin ventanas y banda de las perforaciones de servicio.
 for(const [x,z,f] of [[32.725,3.584,1.212],[33.987,-1.942,3.122],[32.167,-8.738,4.647]]){
  b(x,y,z,.175,H+.931,f,hueso)
  b(x,H+.828,z,.174,1.687,f,blanco)
  b(x,H+1.716,z,.221,.112,f+.076,acero)
 }
 // Los vanos del costado estrecho y la vuelta de la esquina.
 for(const [x,w] of [[25.957,4.623],[18.483,3.039]]){
  b(x,y,-11.221,w,H+.934,.147,hueso)
  b(x,H+.784,-11.224,w,1.623,.166,hueso)
  b(x,H+1.621,-11.291,w+.064,.115,.192,acero)
 }
 for(let j=0;j<11;j++){
  const h=base+j*paso
  for(const z of [5.427,7.139])b(32.769,h+1.595,z,.115,.852,.554,oscuro)
  for(const z of [-8.352,-9.634]){
   b(32.274,h+1.624,z,.117,.475,.441,0x535658)
   if(d.detalle)b(32.329,h+1.336,z,.161,.057,.552,aluminio)
  }
  for(const [x,w] of [[30.789,1.424],[27.304,1.187],[23.985,.827],[18.351,2.314]]){
   b(x,h+1.606,-11.341,w,1.318,.149,aluminio)
   b(x,h+1.613,-11.421,w-.136,1.184,.042,vidrios[(j+3)%7])
   if(d.detalle)b(x,h+1.609,-11.476,.066,1.312,.065,blanco)
  }
 }
 // La fotografía muestra recortes de distinta altura en la cornisa.
 b(30.856,H+1.342,-8.624,2.627,2.693,4.996,blanco)
 b(30.878,H+2.731,-8.641,2.752,.136,5.121,acero)
 b(32.148,H+1.219,-.131,1.719,2.439,4.937,ladrillo)
 b(32.171,H+2.462,-.123,1.777,.134,5.062,marfil)
}

function torres(d,b){
 // Contornos locales de las dos huellas. La primera envuelve la
 // esquina de la calle 90 y la segunda tiene dos escalones al costado.
 const paños=[
  [-12.10,-4,-12.55,12.37,cobre],[-4,1.18,-3.55,12.35,ladrillo],
  [1.18,2.39,1.17,12.35,arcilla],[2.39,7.3,1.17,9.81,cobre],
  [7.3,12.08,1.17,12.35,cobre],
  [16.94,27.77,-11.17,9.67,cobre],[27.77,32.71,-4.61,8.17,arcilla],
  [27.77,32.13,-11.15,-4.61,cobre],[32.71,33.95,-4.61,1.97,ladrillo]
 ]
 for(const [a,c,u,v,t] of paños){
  const x=(a+c)/2,z=(u+v)/2,w=c-a,l=v-u
  b(x,(H-.976)/2,z,w,H+.976,l,t)
  b(x,H+.323,z,w+.019,.664,l+.015,t)
  b(x,H+.696,z,w+.138,.096,l+.121,marfil)
 }
 // Voladizo de la entrada bajo el vano que queda entre los dos cuerpos.
 b(eje,5.913,10.51,4.932,.392,4.489,marfil)
 b(eje,7.263,10.247,4.921,2.356,4.418,arcilla)
 ventana(d,b,eje,7.398,12.451,2.647,1.747,0x628481)
 b(eje,6.403,12.491,2.715,.896,.202,blanco)
 for(const [x,z,w,f] of [[-4.776,4.342,5.334,4.213],[24.383,-2.817,4.773,4.883]]){
  b(x,H+.93,z,w,1.862,f,cobre)
  b(x,H+1.905,z,w+.427,.121,f+.336,marfil)
 }
 // Las dos bandas de balcón se alinean con el retranqueo de la
 // esquina y el paño continuo de la segunda torre, respectivamente.
 for(let j=0;j<11;j++){
  const y=base+j*paso,t=vidrios[(j*5+2)%7]
  galeria(d,b,4.842,y,9.826,4.786,j)
  galeria(d,b,22.584,y,9.686,5.311,j+3)
  for(const [x,z,w] of [[-10.794,12.387,1.468],[-7.773,12.373,2.255],[-2.71,12.382,2.247],
   [1.284,12.368,1.689],[8.367,12.366,1.653],[10.867,12.374,1.469],
   [18.218,9.692,1.838],[26.448,9.679,2.061],[30.311,8.18,2.742]]){
   ventana(d,b,x,y+1.712,z,w,1.283,t)
   if(x===1.284||x===8.367||x===18.218||x===26.448){
    b(x,y+.37,z+.168,w+.216,.994,.392,blanco)
    d.perfiles(x,y+1.103,z+.29,w+.114,.406,.059,8,true,acero)
   }
  }
  // Retranqueo blanco, cristal alto y retornos cortos en la ochava.
  ventana(d,b,-5.24,y+1.697,12.391,1.816,1.844,vidrios[(3*j+1)%7])
  b(-5.239,y+.447,12.472,1.921,1.121,.188,blanco)
  if(d.detalle)b(-5.241,y+.805,12.577,1.924,.034,.033,0xc9c2b9)
  const retorno=(x,z,s,w,h=1.273)=>{
   b(x,y+1.595,z,.123,h,w,aluminio)
   b(x+s*.077,y+1.594,z,.058,h-.119,w-.13,t)
   if(d.detalle)b(x+s*.125,y+1.599,z,.049,h-.089,.049,blanco)
  }
  for(const z of [-10.3,-6.493,-2.867,2.044,6.231,10.611])retorno(-12.12,z,-1,2.142)
  b(8.923,y+1.615,1.153,2.211,1.327,.121,aluminio)
  b(8.923,y+1.616,1.074,2.086,1.196,.064,vidrios[(j*3+6)%7])
  if(d.detalle)b(8.923,y+1.617,1.03,.049,1.244,.056,blanco)
 }
}

function acceso(d,b){
 const x=eje
 b(x,.155,10.954,4.883,1.338,4.474,arcilla)
 b(x,.883,10.955,4.907,.152,4.5,marfil)
 b(x,3.263,8.878,4.928,5.025,.315,0x254444)
 // Vestíbulo hundido con dos paños de vidrio fijos y doble puerta.
 b(x,4.489,9.228,4.63,2.424,.144,0x54827b)
 for(const s of [-1,1]){
  b(x+s*1.807,2.136,9.227,1.151,2.532,.148,0x346260)
  b(x+s*1.19,2.151,9.237,.154,2.569,.217,oscuro)
  b(x+s*.559,2.115,9.222,1.142,2.248,.136,0x76a29a)
  b(x+s*.114,1.962,9.346,.038,.687,.057,aluminio)
  b(x+s*1.845,3.339,12.177,.834,4.811,.199,marfil)
  d.tronco(x+s*1.847,3.325,12.328,.483,.483,4.818,marfil)
  if(d.detalle)for(let k=1;k<7;k++)d.tronco(x+s*1.847,.921+k*.684,12.328,.49,.49,.027,0xc2b39b)
 }
 for(const [u,v] of [[10.854,12.373],[18.341,9.701]]){
  b(u,3.432,v+.077,2.421,.586,.199,blanco)
 }
 b(x,3.324,9.258,2.566,.227,.242,oscuro)
 b(x,2.093,9.332,.043,2.278,.066,oscuro)
 b(x,2.834,9.337,2.229,.426,.062,0x9fbdb4)
 d.panel(x,2.821,9.375,0,1.111,.197,'marques-placa',g=>{
  g.textAlign='center'
  g.font='500 112px system-ui'
  g.fillStyle='#403c37'
  g.fillText('90 - 45',512,101)
 })
 for(const [u,v,w] of [[-9.564,12.392,2.63],[-5.367,12.384,2.433],[-1.332,12.375,2.464],
  [1.299,12.377,1.566],[8.439,12.372,1.765],[10.957,12.37,1.492],[18.543,9.681,1.991],
  [26.4,9.684,2.153],[30.355,8.182,2.391]]){
  ventana(d,b,u,1.944,v,w,1.557,0x688e87,u>7&&u<27)
 }
 for(const [u,v,w] of [[4.845,9.832,4.66],[22.593,9.695,5.165]]){
  ventana(d,b,u,2.083,v,w,2.574,0x3d6b65,true)
  b(u,.657,v+.568,w+.114,.472,1.111,marfil)
  b(u,1.247,v+1.106,w,.772,.103,0x427875)
  b(u,1.663,v+1.107,w+.115,.071,.13,blanco)
  d.perfiles(u,1.244,v+1.174,w-.067,.787,.056,5,false,blanco)
 }
 for(const z of [-10.056,-6.244,-1.441,2.577,6.232,10.632]){
  b(-12.117,1.934,z,.163,1.562,2.452,aluminio)
  b(-12.203,1.936,z,.057,1.435,2.338,0x426e67)
  b(-12.264,1.932,z,.053,1.453,.049,blanco)
 }
 // Las escaleras se abren a ambos lados de un zócalo de ladrillo,
 // con pasamanos delgados y dos macetas negras en la base central.
 b(x,.113,14.293,3.209,1.649,2.285,cobre)
 for(const s of [-1,1]){
  const u=x+s*2.648
  for(let i=0;i<8;i++){
   const y=.797-.132*i,z=13.338+i*.297
   b(u,y-.381,z,2.182,.758,.326,0xc9b79c)
   b(u,y+.015,z,2.20,.058,.342,marfil)
  }
  for(const v of [-1,1]){
   const p=u+1.045*v
   d.viga(p,1.753,13.14,p,.714,15.511,.034,aluminio)
   for(const i of [0,3,7])b(p,1.238-.129*i,13.339+i*.297,.036,.949,.039,acero)
  }
  d.tronco(x+1.38*s,.043,15.843,.286,.227,.643,oscuro)
  d.tronco(x+1.38*s,.731,15.841,.304,.067,.989,0x5d782f)
 }
 b(x,-.27,15.893,1.291,.388,.523,oscuro)
 d.esfera(x,-.046,15.887,.629,.195,.271,0x5f743b)
 if(d.detalle){
  for(let i=0;i<14;i++){
   const y=-.414+i*.098
   b(x,y,15.445,3.199,.011,.023,0xcc9578)
   for(let k=0;k<8;k++)b(x-1.565+.401*k+(i%2)*.196,y+.052,15.446,.011,.096,.023,0xc4896a)
  }
 }
 for(const u of [8.052,14.485,20.918])d.adoquin(u,19.344,6.429,6.957,0xaf785f)
 d.adoquin(x,15.65,8.152,.403,0x9c725c)
}
function insignia(d,b){
 const x=20.722,z=16.163
 b(x,.439,z,3.834,1.796,.293,cobre)
 if(d.detalle)for(let i=0;i<15;i++)b(x,-.206+i*.108,z+.154,3.811,.014,.02,0xd89c77)
 // Flor de lis de metal del murete bajo el balcón.
 const u=x-1.282
 d.esfera(u,.828,z+.193,.109,.244,.049,acero)
 for(const s of [-1,1]){
  d.esfera(u+s*.181,.677,z+.201,.152,.099,.042,acero)
  d.viga(u+s*.276,.671,z+.213,u+s*.034,.427,z+.213,.039,aluminio)
 }
 d.viga(u,.336,z+.215,u,.664,z+.215,.04,acero)
 b(u,.513,z+.226,.354,.052,.047,aluminio)
 for(const [i,t] of ['Marqués','de Riomar'].entries()){
  d.panel(x+.399,1.028-i*.349,z+.177,0,2.527,.378,'marques-letra-'+i,g=>{
   g.textAlign='center'
   g.font='italic bold 111px Georgia,serif'
   g.fillStyle='#654839'
   g.fillText(t,519,104,987)
   g.fillStyle='#e1dfd6'
   g.fillText(t,513,96,987)
  })
 }
}

function jardin(d,b){
 const terreno=(x,z)=>cota(...punto(x,z))-cota(X,Z)
 // Zócalos escalonados sobre la pendiente y reja blanca que dobla por la calle 90.
 const reja=(x,z,l,n,lado=false)=>{
  const w=l/n
  for(let i=0;i<n;i++){
   const u=x+(lado?0:(i+.5)*w),v=z+(lado?(i+.5)*w:0),y=terreno(u,v)
   const barra=(a,h,t,g,f,c)=>d.caja(lado?u:u+a,y+h,lado?v+a:v,t,g,f,lado?-PI/2:0,c)
   barra(0,.06,w+.014,.436,.226,cobre)
   barra(-w*.5,1.044,.103,1.863,.125,blanco)
   for(const h of [.531,1.661])barra(0,h,w,.068,.089,blanco)
   if(!lado)d.perfiles(u,y+1.094,v,w-.222,1.655,.053,22,false,blanco)
   else if(d.detalle)for(let j=0;j<19;j++)barra(w*(j/19-.453),1.098,.029,1.66,.043,blanco)
  }
 }
 reja(-14.452,-11.605,27.768,10,true)
 reja(-14.452,16.163,19.139,7)
 reja(22.641,16.163,11.032,4)
 function macizo(x,z,w,h){
  const y=terreno(x,z)
  b(x,y+h*.5-.136,z,w,h+.273,1.096,cobre)
  b(x,y+h+.047,z,w+.048,.097,1.139,ladrillo)
  b(x,y+h+.111,z,w-.076,.072,1.008,0x674a38)
  const n=Math.floor(w/.337)
  for(let i=0;i<n;i++){
   const u=x+((i+.5)/n-.5)*w
   d.esfera(u,y+h+.269,z+(i%3-1)*.105,.277,.225+(i%2)*.063,.276,[0x5e722e,0x506830,0x697e3e][i%3])
   if(d.detalle)d.viga(u,y+h+.186,z+.306,u+.064*sin(i*1.73),y+h+.559+.122*cos(2*i),z+.429,.044,0x8b9844)
  }
 }
 macizo(7.384,15.271,5.33,.436)
 macizo(8.111,14.123,3.875,.856)
 macizo(9.12,13.021,2.085,1.278)
 macizo(20.538,14.769,4.471,.757)
 macizo(20.72,16.847,3.885,.145)
 macizo(25.824,12.787,5.332,.573)
 d.orientar()
 for(const [u,v,h] of [[10.22,18.326,5.117],[18.313,18.871,5.034],[-12.722,18.017,4.554],
  [-8.272,18.012,4.765],[-3.861,18.012,4.314],[.565,18.015,4.636],[-15.863,7.72,4.34],[-15.861,2.075,4.245]]){
  d.arbol(...punto(u,v),h,'palma')
 }
 d.orientar(X,Z,A)
 if(!d.detalle)return
 for(const u of [-9.776,2.741,26.912]){
  const v=15.584,y=terreno(u,v)
  d.tronco(u,y+1.662,v,.066,.055,3.498,blanco)
  d.tronco(u,y+3.351,v,.171,.137,.186,0xf7e2ae)
  d.tronco(u,y+3.51,v,.364,.088,.184,blanco)
  d.tronco(u,y+3.646,v,.058,.055,.106,acero)
 }
}

const [x,z]=punto(20.926,26.61),[u,v]=punto(15.757,11.004)
export const rioMarques=[{
 id:'riomar-marques',n:'Marqués de Riomar',dir:'Carrera 59B #90-45 · Altos de Riomar',
 fuente:'https://grupovpglobal.com/inmobiliaria/',
 alcance:'Acceso, esquina y balcones según fotos · costado posterior desde Forest 59 y testero desde Arbebla. Alturas y remates estimados',
 x,z,a:atan2(u-x,z-v),elevacion:-.211,radio:156,
 ocultar:[[X,Z],[-1944.6,-1630.1]],alturaJuego:H,pisosJuego:12,
 edificio:{x:X,z:Z,h:H,ancho:46.06,encuadre:.53,nombre:'Marqués de Riomar'},
 dibujar(d){
  d.orientar(X,Z,A)
  const b=(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
  torres(d,b)
  espalda(d,b)
  testero91(d,b)
  acceso(d,b)
  insignia(d,b)
  jardin(d,b)
  d.orientar()
 }
}]
