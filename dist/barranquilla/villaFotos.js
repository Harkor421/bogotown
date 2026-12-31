// Villa Santos. +Z apunta a la acera y el origen está en el borde de cada
// planta. Los puntos de ocultación son interiores a los contornos de OSM.
import {vaso49C,cubierta49C} from './villaPareja.js'
import {villa48Norte} from './villa48Norte.js'
import {cota} from './terreno.js'
const marfil=0xf4efe6,caliza=0xe4d6ba,piedra=0xb29986,gres=0xb26243,
 acero=0xa8b3b5,grafito=0x35383e,oscuro=0x243037,cristal=0x51717b,
 agua=0x63959d,sombra=0x3c5058,blanco=0xf5f6f5
const {atan2,cos}=Math

function obra(d,x,z,a){
 d.orientar(x,z,a)
 const detalle=d.detalle
 const X=(u,v)=>x+cos(a)*u+Math.sin(a)*v,Z=(u,v)=>z-Math.sin(a)*u+cos(a)*v
 const nivel=(u,v)=>cota(X(u,v),Z(u,v))-cota(x,z)
 function arbol(u,v,h,t){
  d.orientar()
  d.arbol(X(u,v),Z(u,v),h,t)
  d.orientar(x,z,a)
 }
 const c=(u,y,v,w,h,f,t)=>d.caja(u,y,v,w,h,f,0,t)
 function nombre(u,y,v,w,t,color='#fff9eb'){
  d.panel(u,y,v,0,w,w*.137,'villa-'+t,(g)=>{
   g.textAlign='center';g.textBaseline='middle'
   g.font='500 90px system-ui';g.fillStyle=color
   g.fillText(t.split('').join(' '),512,66,995)
  })
 }
 function vidrio(u,y,v,w,h,t=cristal,p=1){
  c(u,y,v,w,h,.11,t)
  if(detalle)for(let i=1;i<p;i++)c(u+w*(i/p-.5),y,v+.064,.046,h,.045,acero)
 }
 function balcon(u,y,v,w,t=marfil,baranda=agua,f=1.13){
  c(u,y,v+f*.47,w,.29,f+.17,t)
  if(!detalle)return
  if(baranda)c(u,y+.61,v+f,w-.08,.92,.052,baranda)
  else for(let k=0;k<3;k++)c(u,y+.31+k*.24,v+f,w,.037,.045,grafito)
  c(u,y+1.13,v+f,w,.055,.072,baranda?acero:grafito)
  d.perfiles(u,y+.64,v+f,w-.1,1.04,.058,2,false,baranda?acero:grafito)
 }
 function cuerpo(u,v,w,f,h,t){
  c(u,h*.5-1.6,v-f*.5,w,h+3.2,f,t)
  c(u,h+.16,v-f*.5,w+.08,.32,f+.08,marfil)
 }
 // Las medianeras se modulan por piso. De lejos quedan solo los vanos
 // frontales, la silueta y los retranqueos de cada torre.
 function laterales(u,v,w,f,p,t=3.04,b=5,traseras=true){
  for(let i=0;i<p;i++){
   const y=b+i*t+1.69
   for(const s of [-1,1]){
    c(u+s*w*.5,y,v-f*.28,.12,1.47,2.45,cristal)
    if(detalle)c(u+s*w*.5,y,v-f*.72,.12,1.65,3.42,i%4?cristal:sombra)
   }
   if(detalle&&traseras)for(const s of [-1,1])c(u+s*w*.28,y,v-f,w*.22,1.6,.12,cristal)
  }
 }
 function escalinata(u,v,w,h,n,huella=.35,t=caliza){
  const l=n*huella
  if(!detalle)c(u,h*.35,v+l*.5,w,h+.3,l,t)
  else for(let i=0;i<n;i++){
   const alto=h*(1-i/n)
   c(u,alto*.5-.33,v+(i+.5)*huella,w,alto+.66,huella+.004,t)
  }
 }
 function jardin(u,v,w,h=.56){
  h+=nivel(u,v)
  c(u,h*.5-1.72,v,w,h+3.44,.79,piedra)
  c(u,h+.13,v,w-.12,.28,.69,0x4b6b31)
  if(detalle)for(let i=.27;i<w;i+=.44){
   d.esfera(u+i-w*.5,h+.22,v,.32,.28+.14*cos(i*4),.39,i%2<1?0x6e8b36:0x315939)
   if(i%2<.47)d.esfera(u+i-w*.5,h+.37,v+.28,.11,.08,.105,0xd87447)
  }
 }
 return {c,nombre,vidrio,balcon,cuerpo,laterales,escalinata,jardin,arbol,nivel}
}
// Revestimiento de la planta baja de Luxor. Las lajas no repiten un
// mosaico de imagen. Cada hilada alterna longitud, canto, matiz y relieve.
function lajasLuxor(T){
 const xyz=[],rgb=[],indices=[]
 let semilla=352
 const azar=()=>{semilla=(Math.imul(1664525,semilla)+1013904223)|0;return (semilla>>>0)/4294967296}
 const tintes=[0xc3b09d,0xb7a291,0xe1c9b6,0xdbc6b5,0xa8998d,0xc5b6a9,0xcdb5a4]
 function paño(izq,der,pie,alto,z){
  for(let y=pie;y<alto-.016;){
   const h=Math.min(alto-y,.052+azar()*.071)
   for(let u=izq;u<der-.014;){
    const w=Math.min(der-u,.116+azar()*.372)
    const s=z+.014+azar()*.035,d=s+.011*(azar()-.5)
    const i=xyz.length/3,x=u+.005,a=u+w-.004,b=y+.004,k=y+h-.003
    const tono=new T.Color(tintes[Math.floor(azar()*tintes.length)])
    xyz.push(x,b,s,a,b,d,a,k,d,x,k,s,x,b,z,a,b,z,a,k,z,x,k,z)
    for(const t of [1,.87,.96,1.047,.52,.52,.64,.64])rgb.push(tono.r*t,tono.g*t,tono.b*t)
    for(const j of [0,1,2,0,2,3,1,5,6,1,6,2,2,6,7,2,7,3,3,7,4,3,4,0,0,4,5,0,5,1])indices.push(i+j)
    u+=w
   }
   y+=h
  }
 }
 paño(3.858,7.945,1.454,3.94,-1.022)
 paño(6.007,6.833,5.479,8.18,.199)
 paño(-8.78,-4.824,4.73,8.178,.14)
 paño(2.575,7.95,.07,.524,.174)
 const geometria=new T.BufferGeometry()
 geometria.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 geometria.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 geometria.setIndex(indices);geometria.computeVertexNormals()
 return {geometria,coloresPropios:true}
}

function placaLuxor(g){
 const metal=g.createLinearGradient(0,0,1024,128)
 metal.addColorStop(0,'#817b75');metal.addColorStop(.27,'#dcd9d3')
 metal.addColorStop(.68,'#aaa7a1');metal.addColorStop(1,'#e8ded6')
 g.fillStyle=metal;g.fillRect(0,0,1024,128)
 g.save();g.scale(1024/75,128/105);g.fillStyle='#312c29'
 g.textAlign='left';g.textBaseline='middle'
 g.font='bold 5.6px sans-serif';g.fillText('E D I F I C I O',12,9)
 g.font='600 9.2px sans-serif'
 for(let i=0;i<5;i++)g.fillText('LUXOR'[i],57,21+14*i)
 g.font='5.4px sans-serif';g.fillText('CALLE 106   No. 49E - 59',6,96,65)
 for(const dx of [8,19,30])for(let i=0;i<6;i++)for(let j=0;j<4;j++){
  if(dx===19&&i<2||dx===30&&i<1)continue
  g.fillRect(dx+2.25*j,65+i*2.81,1.02,1.52)
 }
 g.restore()
}

function frenteLuxor(d,c,nombre,arbol){
 const cal=0xeddfcc,marron=0x937965
 c(0,1.598,-1.241,20.32,5.103,.346,cal)
 c(0,4.571,-.424,20.459,1.014,1.471,marfil)
 c(6.115,4.85,.209,7.458,1.572,.21,0xddd7ce)
 c(-2.57,4.603,.195,9.911,.971,.217,marfil)
 for(const [x,w,t] of [[-6.78,3.06,0x2d6154],[-2.715,4.09,0x214538],[1.19,2.78,0x17543e]]){
  c(x,2.701,-1.05,w+.086,2.53,.08,oscuro)
  d.cristalClaro(x,2.71,-1.024,w,2.42,.048,t)
  c(x,1.437,-.975,w+.109,.126,.214,marfil)
  if(d.detalle)d.perfiles(x,2.705,-.992,w-.048,2.383,.022,x===-2.715?3:2,false,grafito)
 }
 // La banda de piedra no tapa la placa metálica de la izquierda.
 c(5.901,2.698,-1.056,4.087,2.495,.067,marron)
 c(3.26,2.716,-1.021,.795,1.092,.081,0x786f65)
 d.panel(3.26,2.716,-.974,0,.75,1.046,'Luxor · placa',placaLuxor)
 nombre(5.93,2.728,-.935,2.346,'LUXOR','#ebe9e5')
 nombre(5.624,3.17,-.935,1.371,'EDIFICIO','#ebe9e5')
 // Nueve escalones suben de la acera al umbral. La franja de terreno
 // entre edificio y calzada mide apenas 3 m en el mapa del juego.
 for(let i=0;i<(d.detalle?9:3);i++){
  const n=d.detalle?i:i*3+1
  const h=1.438-.1575*n,l=d.detalle?.308:.924
  c(-2.83,h*.5-.187,-1.01+(i+.5)*l,4,h+.374,l,0xede3d8)
  if(d.detalle)c(-2.83,h-.031,-1.01+(i+1)*l,4.018,.057,.065,0xfff8ee)
 }
 for(const x of [-6.69,1.21]){
  c(x,.445,-.815,3.56,1.368,.345,0xac9986)
  c(x,1.168,-.792,3.599,.087,.434,marfil)
  c(x,.98,.001,3.56,.122,1.371,caliza)
  c(x,-.061,.277,3.55,.469,1.834,0x6d8741)
 }
 c(5.262,.024,-.332,5.405,.982,1.021,marron)
 c(5.262,.498,-.311,5.424,.061,1.056,caliza)
 c(6.139,-.036,1.188,7.139,.393,1.994,0x7f8286)
 c(-.33,.053,2.407,19.629,.251,.79,0xc1b9a7)
 for(const x of [2.986,4.181,6.234,7.429]){
  c(x,.224,.592,.717,.103,.171,0xe3aa18)
  if(d.detalle)for(let i of [-1,1])c(x+.155*i,.226,.592,.111,.108,.177,0x202120)
 }
 for(let i=0;i<3;i++){
  const u=-9.8+.534*i
  c(u,.71-i*.12,1.308-i*.702,.56,2.278-i*.223,.96,0x69584c)
  c(u,1.864-i*.23,1.308-i*.702,.61,.092,1.023,marfil)
 }
 arbol(3.576,2.211,10.89,'palma')
 arbol(-8.612,2.249,7.5,'copa')
 if(!d.detalle)return
 d.superficie(0,0,0,'Luxor · lajas del acceso',lajasLuxor)
 c(6.011,.993,-.364,4.109,.073,.626,caliza)
 for(let i=0;i<12;i++){
  const x=3.017+.381*i
  d.esfera(x,.889,-.365,.327,.408+cos(4*i)*.071,.358,i%2?0x517331:0x32572e)
  for(let j=0;j<2;j++)d.esfera(x-.121+.173*j,.964+.193*cos(i+j),-.026,.081,.062,.08,i%3?0xd55332:0xe7834d)
 }
 for(const x of [-7.657,-6.736,1.604,3.615]){
  d.esfera(x,.456,1.744,.591,.424,.581,0x526d36)
  d.esfera(x+.125,.778,1.724,.12,.067,.152,0xd54a27)
 }
 c(8.882,2.88,-1.02,1.378,1.09,.115,grafito)
 d.perfiles(8.882,2.88,-.954,1.366,1.005,.128,8,true,0xb8ada4)
 for(let i=1;i<=4;i++)c(-2.548,4.184+i*.174,.307,9.826,.009,.018,0xc8bcab)
}

function luxor(d){
 const {c,nombre,vidrio,balcon,cuerpo,laterales,arbol}=obra(d,-4036.56,-1400.32,1.118)
 cuerpo(0,-1.16,20.32,18.14,29.2,caliza)
 laterales(0,-1.16,20.32,18.14,8,3,5.2)
 c(-7.22,17.2,-.55,5.85,24,1.35,piedra)
 c(6.35,17.2,-.56,7.55,24,1.33,0xc3bfb4)
 c(6.42,17.2,.15,.84,24,.115,piedra)
 for(let i=0;i<8;i++){
  const y=5.2+i*3
  vidrio(-.86,y+1.3,-1.12,6.74,2.39,i%4?cristal:sombra,4)
  balcon(-.86,y,-1.15,6.85,marfil,agua,1.32)
  c(-.86,y+.25,-.02,6.84,.43,.29,marfil)
  for(const u of [4.52,8.35])vidrio(u,y+1.58,.13,2.64,1.52,cristal,2)
  if(d.detalle)for(let j=0;j<5;j++)c(-7.22,y+.33+j*.59,.14,5.83,.035,.05,0x98826d)
 }
 c(-2,30.2,-9,5,1.93,6,marfil)
 frenteLuxor(d,c,nombre,arbol)
}
// Desde la carrera 49C se ve el testero detrás del portón de Villa
// Valentina. Las piezas del mismo piso se agrupan en una sola malla.
function fondoOnix(d,c){
 const ladrillo=0xc48166,marco=0xe3dfd9
 c(4.833,18.515,-21.547,6.896,27.044,.498,ladrillo)
 c(-5.515,18.502,-21.748,2.417,27.024,.917,ladrillo)
 c(-1.479,18.522,-21.368,5.676,27.062,.174,0xf6f5ed)
 for(let i=0;i<9;i++){
  const superior=i>=6
  d.planta('onix-fondo-'+(superior?'vidrio':'muro'),0,5+3*i,-21.31,0,1,b=>{
   function vano(x,y,z,w,h,tono){
    b(x,y,z,w,h,.097,tono)
    if(d.detalle&&w>.81){
     b(x,y,z-.067,.046,h,.042,acero)
     b(x,y-h*.5,z-.026,w+.054,.074,.118,marco)
    }
   }
   vano(6.827,1.692,-.532,1.794,1.175,cristal)
   vano(2.457,1.74,-.544,.511,.456,oscuro)
   if(superior){
    b(-1.184,1.492,-.358,4.771,2.993,.467,0x669395)
    b(-1.194,.041,-.614,4.804,.102,.062,marco)
    if(d.detalle)for(let j=-1;j<=1;j++)b(-1.164+j*1.214,1.487,-.633,.066,2.916,.058,marco)
   }else{
    vano(.191,1.582,-.182,1.817,1.289,cristal)
    vano(-2.216,1.954,-.171,.552,.314,oscuro)
    vano(-3.799,1.571,-.191,1.039,1.302,oscuro)
    b(1.706,1.604,-.679,.938,1.584,.286,ladrillo)
    b(1.777,.701,-.647,.974,.279,.303,0xaa7159)
   }
   // El extremo de la baranda aparece entre el muro y el lateral.
   b(-7.019,.064,-.474,1.172,.187,.977,marfil)
   b(-6.992,1.494,-.065,.563,2.543,.164,oscuro)
   if(d.detalle)for(const h of [.391,.691,.992])b(-7.091,h,-.889,.973,.05,.061,grafito)
  })
 }
}

function onix(d){
 const {c,nombre,vidrio,balcon,cuerpo,laterales,escalinata,jardin,arbol,nivel}=obra(d,-3831.85,-1036.1,0)
 cuerpo(.52,-1.13,15.58,20.18,32,marfil)
 laterales(.52,-1.13,15.58,20.18,9,3,5,false)
 fondoOnix(d,c)
 // La caja blanca del último dúplex abraza la ranura vertical.
 for(const u of [-4.45,5.72])c(u,18.44,-.58,5.16,26.85,1.16,gres)
 c(-6.85,18.35,-10,2.84,27.24,1.62,0x954a36)
 c(-7.51,18.35,-11.13,.36,27.24,.69,oscuro)
 c(-.21,31.14,.025,11.51,2.12,.61,marfil)
 for(const s of [-1,1])c(-.21+s*5.12,28.34,.03,1.28,5.1,.58,marfil)
 for(let i=0;i<9;i++){
  const y=5+i*3
  if(i<8)vidrio(5.96,y+1.58,.025,2.95,1.4,i%3?cristal:sombra,2)
  vidrio(.72,y+1.32,-1.065,4.4,2.43,cristal,3)
  balcon(.67,y,-1.09,4.8,marfil,0x435e66)
  vidrio(-6.24,y+1.96,.038,1.59,1.54,sombra,2)
  c(-7.03,y+1.96,-.9,.13,1.54,1.91,sombra)
  c(-7.68,y,-5.65,1.99,.28,7.83,marfil)
  if(d.detalle){
   c(-7.33,y+1.37,-5.29,.18,2.38,4.64,cristal)
   for(const j of [.37,.65,.91,1.17])c(-8.62,y+j,-5.65,.045,.043,7.8,grafito)
   for(const j of [-9.46,-5.67,-1.84])c(-8.62,y+.64,j,.056,1.09,.06,grafito)
  }
 }
 c(-4.57,3,-.51,5.14,3.65,.95,0x524944)
 nombre(-4.57,3,.016,4.1,'ONIX 48','#d9ceba')
 vidrio(1,3,-1,5.5,3.55,oscuro,3)
 c(1,1,-.53,5.55,1.3,1.36,piedra)
 escalinata(1,.16,5,1.65,10,.32,piedra)
 for(const u of [-1.34,3.34])d.viga(u,2.66,.16,u,1,3.42,.041,acero)
 for(const u of [-4.42,5.92])jardin(u,.72,4.69,1.43)
 arbol(-5.39,2,3.8,'palma')
}
// Dos proyectos vecinos del mismo promotor. El primero remata con grandes
// marcos alrededor de los dúplex y la segunda pareja tiene pérgolas abiertas.
// Trasera de Alameda Towers, al otro lado de la manzana del acceso de la 47.
// Tres lados de la parcela 1244655648. Se sigue la rasante del terreno.
// En cada paño la tapia conserva el mismo nivel hasta el siguiente salto.
const fondoAlameda=[[-3746.5,-1002.2],[-3777.6,-1011.4],[-3811.5,-1015.2],[-3829.6,-1017]]
const tramosAlameda=fondoAlameda.slice(1).map(([u,v],i)=>{
 const [x,z]=fondoAlameda[i],a=u-x,b=v-z,l=Math.hypot(a,b)
 const punto=(t,d)=>[x+t*a+d*b/l,z+t*b-d*a/l]
 return {punto,l,giro:atan2(-b,a),poligono:[...punto(0,.033),...punto(1,.033),...punto(1,.304),...punto(0,.304)]}
})
function cercaAlameda(d){
 const metal=0xf7f5ed,ladrillo=0xd0886b,cemento=0xa89c87
 d.orientar()
 for(const {punto,l,giro} of tramosAlameda){
  const n=Math.round(l/3.17),w=l/n
  for(let k=0;k<n;k++){
   const [x,z]=punto((k+.5)/n,.168)
   d.orientar(x,z,giro)
   d.planta('alameda-muro-48',0,0,0,0,w,c=>{
    c(0,.212,0,1.005,1.501,.267,ladrillo)
    c(0,.994,0,1.004,.089,.312,cemento)
    c(0,2.192,0,1.003,.047,.068,metal)
    if(!d.detalle){
     for(let j=0;j<9;j++)c((j-4)/9,1.62,0,.018,1.234,.067,metal)
     return
    }
    for(let j=0;j<8;j++)c(0,.158+j*.102,.135,.996,.009,.012,0xd2997f)
    for(let j=0;j<22;j++)c((j-10.5)/22,1.642,0,.016,1.252,.057,metal)
    c(0,1.159,-.013,1.005,.045,.067,metal)
    c(-.496,1.839,-.067,.016,1.73,.043,acero)
    for(let j=0;j<3;j++)c(0,2.391+.142*j,-.062,1.001,.013,.018,0x7c7062)
   })
  }
 }
 // El paño bajo de bloques calados y las plantas se distinguen en la
 // abertura entre torres. No se interpreta el interior detrás de la tapia.
 const {c,nivel,arbol}=obra(d,-3781.8375,-1011.875,3.029964)
 // El cambio de revestimiento se observa sobre las rejillas. La pantalla
 // queda entre los dos cuerpos, por debajo de sus primeras ventanas.
 c(-2.265,1.361,-4.793,5.316,5.841,.274,0xc7876c)
 c(7.804,1.763,-4.795,14.852,6.73,.273,marfil)
 c(2.232,2.195,-4.651,13.454,.191,.062,ladrillo)
 c(-2.314,3.598,-4.646,1.512,.797,.066,sombra)
 if(d.detalle)d.perfiles(-2.314,3.598,-4.602,1.506,.795,.076,3,false,acero)
 for(let i=0;i<7;i++){
  const u=-3.238+3.027*i,y=nivel(u,-2.725)
  d.planta('alameda-celosia-48',u,y,-2.725,0,1,b=>{
   b(0,.542,0,3.033,2.401,.188,marfil)
   b(-1.43,1.692,0,.167,1.66,.226,marfil)
   for(let j=0;j<4;j++)b(0,1.741+j*.232,0,3.032,.081,.198,marfil)
   if(d.detalle)for(let j=0;j<12;j++)b(-1.287+j*.235,2.086,0,.083,.669,.206,blanco)
  })
 }
 for(let j=0;j<13;j++)d.esfera(6.867+.547*j,nivel(6.867+.547*j,-1.017)+.909,-1.017,.657,.635+.169*cos(j),.478,j%2?0x526b36:0x415e2c)
 arbol(11.759,-1.712,4.926,'palma')
 // Adoquines y alcorques solo en el tramo del primer plano de la foto.
 for(let k=-5;k<11;k++){
  const u=k*1.613,v=1.013,y=nivel(u,v)
  c(u,y-.111,v,1.614,.344,1.501,k%3?0xa39b8b:0xab9f8a)
  d.planta('alameda-tierra-48',u,nivel(u,2.763),2.763,0,1,b=>{
   b(0,-.116,0,1.614,.286,1.997,0xb8aa98)
   if(d.detalle)for(let i=0;i<14;i++)b(.708*cos(2.41*i),.031,.907*cos(1.7*i),.073,.012,.048,i%2?0xcebaa4:0x977d69)
  })
  c(u,nivel(u,3.841)-.098,3.841,1.616,.344,.19,cemento)
 }
 for(const [u,v,h] of [[-2.397,2.619,6.226],[3.073,2.592,6.231]])arbol(u,v,h,'copa')
 d.tronco(8.655,nivel(8.655,1.363)+3.681,1.363,.129,.102,7.617,0x8e8674)
 d.orientar()
}
// Torre oriental, detrás de la tapia de la carrera 48. Se ven cinco
// líneas de balcones en la foto tomada desde Lanzerotti 2. Los pisos
// superiores prolongan ese ritmo, sin atribuirles ventanas concretas.
function traseraTowers(d,c){
 const ladrillo=0xb15e46,hueso=0xefe6db
 for(let i=0;i<15;i++){
  const y=4.7+3*i
  d.planta('alameda-towers-patio',0,y,-21.81,Math.PI,1,b=>{
   for(const u of [-11.064,-7.573,-4.029]){
    b(u,1.488,.057,1.256,1.619,.132,cristal)
    if(d.detalle){
     b(u,1.492,.124,.046,1.631,.036,acero)
     b(u,1.99,.123,1.262,.047,.044,acero)
    }
   }
   b(-5.978,1.615,.038,.561,.536,.103,sombra)
   b(-1.817,1.69,.045,1.354,1.41,.101,oscuro)
   b(11.219,1.491,.037,1.915,1.549,.122,cristal)
   b(4.301,1.431,.347,.393,3.178,.781,ladrillo)
   for(const u of [1.641,7.081]){
    b(u,1.361,.066,4.653,2.388,.172,sombra)
    if(!d.detalle)continue
    for(const k of [-1.073,.018,1.112])b(u+k,1.414,.158,.052,2.347,.042,acero)
    b(u,1.929,.158,4.553,.04,.048,acero)
   }
   b(4.457,.086,.591,10.792,.273,1.295,hueso)
   b(4.464,.228,1.134,10.833,.513,.243,hueso)
   b(4.461,1.214,1.155,10.823,.062,.071,acero)
   if(!d.detalle)return
   for(let j=0;j<9;j++)b(-.876+1.329*j,.846,1.149,.037,.776,.036,acero)
   b(4.463,.516,1.153,10.782,.039,.061,acero)
  })
  d.cristalClaro(-4.466,y+.839,-22.953,10.682,.715,.053,0x608388)
 }
 c(-4.507,2.533,-21.874,10.739,2.717,.153,cristal)
 c(-4.503,1.277,-22.371,10.864,.479,1.314,blanco)
 c(-4.508,2.253,-22.952,10.837,.072,.054,acero)
 d.cristalClaro(-4.45,1.875,-22.936,10.764,.673,.053,0x62897e)
 for(const u of [-8.355,-5.199,-2.088])c(u,2.527,-21.968,.161,2.739,.046,ladrillo)
 for(const u of [2.36,6.519,10.106])c(u,2.414,-21.883,1.143,1.151,.166,sombra)
}

// El tobogán del fondo y el arco de los columpios se ven entre la
// ventana de la torre y las rejas. La foto del patio aporta el resto.
function juegosTowers(d,c,arbol){
 const pasto=0x488640,rojo=0xba3932,oro=0xe5b523,azul=0x286895,barro=0xb16b51,claro=0xd5cebd
 const v=(x,y,z,a,b,f,r,t)=>d.viga(x,y,z,a,b,f,r,t)
 const piso=(x1,x2,z,y)=>{
  const u=(x1+x2)/2,w=x2-x1,l=-21.91-z
  c(u,(y-.884)*.5,z+l*.5,w,y+.884,l,barro)
  c(u,y+.015,z+l*.5,w,.044,l,pasto)
 }
 piso(-4.571,1.125,-25.985,.456)
 piso(1.121,5.948,-27.591,1.031)
 piso(5.94,12.401,-28.992,1.623)
 for(const [u,y,z,l] of [[1.134,.449,-24.021,1.711],[5.949,1.035,-25.189,1.949]]){
  for(let k=0;k<3;k++)c(u-.855+.319*k,y+.094*k,z,.353,.183+.187*k,l,pasto)
  c(u-.095,y+.163,z-l*.5-.149,.279,1.156,.264,barro)
 }
 // Banco corrido bajo las jardineras, y dos tramos de tres gradas.
 c(-1.584,.894,-22.704,5.226,.916,.213,barro)
 c(-1.573,.846,-22.981,5.196,.129,.412,claro)
 c(3.517,1.429,-22.572,4.81,1.163,.226,barro)
 c(3.529,1.897,-22.599,4.908,.209,.536,claro)
 c(2.453,1.398,-26.379,2.657,.806,1.992,barro)
 c(2.454,1.816,-26.386,2.676,.096,2.044,claro)
 if(d.detalle){
  for(let i=0;i<10;i++){
   const x=1.358+i*.47
   c(x,2.119,-22.635,.431,.24,.396,grafito)
   d.mata(x,2.213,-22.635,.641+.138*cos(i),i,0x5e8136)
  }
  for(let k=0;k<4;k++)for(let j=0;j<2;j++)d.mata(1.491+.62*k,1.864,-26.836+.934*j,.618,1.71*k,0x577d37)
  for(let k=0;k<6;k++)c(-1.551,.508+.136*k,-22.814,5.177,.016,.033,0xcb9475)
 }
 // Columpios, tubos curvados en las cabeceras y tres bandas negras.
 for(const z of [-25.638,-23.273]){
  let x=-2.147,h=2.324
  for(const lado of [-1,1])v(-1.658+.489*lado,.489,z,-1.658+.489*lado,h,z,.037,rojo)
  for(let i=1;i<=8;i++){
   const u=-1.658-.489*cos(i*Math.PI/8),y=2.324+.469*Math.sin(i*Math.PI/8)
   v(x,h,z,u,y,z,.038,rojo)
   x=u;h=y
  }
 }
 v(-1.658,2.784,-25.681,-1.658,2.784,-23.232,.046,oro)
 for(const z of [-25.218,-24.459,-23.701]){
  for(const a of [-1,1]){
   v(-1.658,1.114,z+.212*a,-1.658,2.754,z+.237*a,.011,acero)
   v(-1.658,1.114,z+.212*a,-1.658,.982,z+.093*a,.027,grafito)
  }
  c(-1.658,.984,z,.223,.048,.236,grafito)
 }
 // Pasarela, techos de color y bajada curva hacia el lindero.
 for(const [u,z,t] of [[8.146,-27.004,rojo],[10.816,-23.438,azul]]){
  c(u,2.529,z,1.037,.126,1.056,azul)
  for(const x of [-.502,.502])for(const w of [-.496,.496])d.tronco(u+x,2.998,z+w,.028,.028,2.733,rojo)
  d.tejado(u,4.367,z,1.345,.474,1.324,t)
 }
 c(9.456,2.511,-25.427,3.499,.112,1.048,azul)
 for(const x of [8.146,10.817])c(x,2.526,-25.348,1.001,.12,2.821,azul)
 for(const z of [-25.935,-24.946]){
  c(9.482,3.232,z,2.862,.047,.047,oro)
  if(d.detalle)for(let k=0;k<19;k++)c(8.105+k*.15,2.877,z,.032,.654,.034,oro)
 }
 // La superficie amarilla se inclina entre dos pasamanos bajos.
 for(let k=0;k<7;k++){
  const z=-27.476-.178*k,y=2.533-.137*k
  if(!d.detalle)c(8.148,y,z,.656,.162,.225,oro)
  else for(let i=-4;i<=4;i++){
   const p=8.148+i*.081
   const h=t=>2.482-.74*(1-Math.cos(t*Math.PI/7))*.5
   v(p,h(k),z,p,h(k+1),z-.184,.053,oro)
   if(Math.abs(i)===4)v(p,h(k)+.094,z,p,h(k+1)+.094,z-.184,.06,oro)
  }
 }
 c(8.146,1.714,-28.739,.73,.15,.451,oro)
 for(let k=0;k<5;k++)c(7.582-k*.228,2.498-.187*k,-25.351,.26,.192,.856,k%2?oro:azul)
 c(12.271,2.132,-25.371,.169,4.003,7.737,marfil)
 for(const z of [-23.849,-27.214]){
  c(12.154,3.778,z,.096,.176,.186,grafito)
  c(12.099,3.772,z,.068,.102,.114,0xffe1a3)
 }
 if(d.detalle)for(let k=0;k<10;k++){
  const x=-3.842+k*.438
  c(x,1.491,-22.772,.383,.294,.354,grafito)
  d.mata(x,1.624,-22.772,.359+.158*Math.sin(x)**2,x,0x638346)
 }
 arbol(10.553,-28.69,5.478,'copa')
 arbol(-8.26,-24.372,5.07,'copa')
}

// Remate de Alameda Towers sobre el patio de la 48. La terraza
// de Sunset permite distinguir el marco superior y la franja lateral.
function remateTowers(d,c){
 const ladrillo=0xad6046,sepia=0x92503b,hueso=0xf4eddf
 c(12.687,25.069,-11.304,.164,49.317,20.614,ladrillo)
 c(12.865,24.626,-13.416,.278,48.619,1.916,0x97543b)
 c(12.812,24.552,-16.451,.216,48.311,.657,sepia)
 for(let j=0;j<15;j++){
  const y=4.713+j*3
  d.planta('towers-banda-48',12.776,y,0,Math.PI/2,1,b=>{
   b(11.934,1.591,.166,1.138,1.49,.227,oscuro)
   b(14.512,1.393,.199,1.221,2.242,.23,sombra)
   b(14.461,.12,.411,1.793,.493,.828,hueso)
   b(14.428,1.109,.749,1.621,.069,.093,acero)
   b(17.172,1.529,.071,1.233,1.516,.157,cristal)
   if(d.detalle){
    b(14.426,.784,.764,1.58,.521,.041,0x536567)
    b(17.172,1.728,.167,1.217,.053,.056,acero)
    b(11.929,1.177,.294,1.199,.059,.069,acero)
    for(const x of [13.64,15.203])b(x,.754,.733,.043,.714,.046,acero)
   }
  })
 }
 // El rectángulo claro dobla sobre el lateral, por encima del
 // antepecho de las dos últimas filas. El ancho de cada vano se estima.
 c(12.996,46.899,-19.118,.691,6.595,5.931,hueso)
 c(12.977,46.841,-3.465,.681,6.48,5.71,hueso)
 for(const h of [43.644,50.089])c(1.917,h,-22.597,22.377,.516,1.793,hueso)
 for(const u of [-8.943,-5.56,-.486,4.198,9.179])c(u,46.924,-22.909,.427,6.549,1.138,hueso)
 // El extremo del marco contiene dos huecos en sombra, uno por planta.
 for(const u of [9.34,12.819])c(u,46.858,-22.497,.682,6.892,1.934,hueso)
 for(const y of [45.184,48.396]){
  c(11.084,y,-22.011,2.938,2.863,.267,oscuro)
  c(11.061,y-.946,-23.07,2.815,.788,.119,0x536567)
  if(d.detalle){
   c(11.045,y,-22.25,.072,2.801,.083,acero)
   c(11.061,y-.531,-23.164,2.92,.063,.064,marfil)
  }
 }
 c(11.071,46.825,-22.588,3.118,.427,1.798,hueso)
 for(const y of [45.206,48.315]){
  c(6.957,y,-22.192,3.837,2.57,.203,oscuro)
  c(-2.949,y,-22.259,3.963,2.431,.198,sombra)
  if(d.detalle)for(const u of [5.766,7.513,-2.676])c(u,y,-22.412,.064,2.425,.076,acero)
 }
 c(6.825,46.765,-22.764,4.912,.285,1.411,hueso)
 c(1.118,51.118,-13.141,9.185,2.9,6.554,ladrillo)
 c(3.311,52.938,-12.762,6.251,1.703,5.327,0xb16846)
 for(const x of [2.437,4.094])c(x,52.822,-15.471,1.239,.647,.093,0x663a2d)
}

function towers(d){
 cercaAlameda(d)
 for(const oeste of [true,false]){
  const {c,nombre,vidrio,balcon,cuerpo,laterales,escalinata,jardin,arbol,nivel}=oeste?
   obra(d,-3812.8,-988.16,-.551):obra(d,-3775.33,-982.98,-.551)
  const ladrillo=0xae5e41,claro=0xe7d1ab
  if(oeste){
   cuerpo(-.18,-3.01,24.18,13.18,49.7,ladrillo)
   cuerpo(-14.77,-4.24,4.95,10.32,43.21,ladrillo)
   cuerpo(12.01,-.07,10.57,19.21,49.7,ladrillo)
   laterales(12.01,-.07,10.57,19.21,15,3,4.7)
  }else{
   cuerpo(0,-1.06,25.21,20.75,49.7,ladrillo)
   for(let j=0;j<15;j++){
    const y=6.383+3*j
    c(-12.635,y,-6.888,.129,1.47,2.45,cristal)
    if(d.detalle)c(-12.636,y,-16.006,.124,1.651,3.423,sombra)
   }
   remateTowers(d,c)
   traseraTowers(d,c)
   juegosTowers(d,c,arbol)
  }
  const u=oeste?.42:-3.57,v=oeste?-2.87:-.93
  c(u,26.75,v,6.24,54.22,3.11,ladrillo)
  if(oeste)c(-2.17,25.21,-1.38,4.42,50.86,.53,claro)
  // Cada modulación frontal se comparte en todos los pisos iguales.
  // Esto libera instancias para el patio sin simplificar la fachada.
  for(let i=0;i<15;i++){
   const y=4.7+3*i,tono=i%4?cristal:sombra,ala=i%3?cristal:sombra
   d.planta('alameda-47-'+(oeste?'o':'e')+tono+'-'+ala,0,y,0,0,1,b=>{
    const vano=(x,h,z,w,k,t)=>{
     b(x,h,z,w,k,.11,t)
     if(d.detalle)b(x,h,z+.064,.046,k,.045,acero)
    }
    vano(u+(oeste?1.19:0),1.47,v+1.59,1.49,1.56,tono)
    if(oeste){
     b(-2.4,1.61,-1.07,.4,.62,.11,sombra)
     vano(-8.31,1.49,-2.975,2.14,1.68,sombra)
     vano(9.04,1.24,-.017,3.78,2.36,cristal)
     vano(13.51,1.48,-.02,2.06,1.66,cristal)
    }else{
     for(const [m,w] of [[-8.09,3.01],[1.85,4.31]])vano(m,1.22,-1,w-.17,2.34,ala)
     for(const m of [5.6,9.73])vano(m,1.46,-1.005,1.97,1.72,cristal)
     if(d.detalle)b(7.61,1.49,-1.005,.52,.57,.11,sombra)
    }
   })
   if(oeste)balcon(9.05,y,-.03,4.1,claro,0x526f77)
   else for(const [m,w] of [[-8.09,3.01],[1.85,4.31]])balcon(m,y,-1.01,w,claro,0x55747b,1.19)
  }
  for(const [m,w,b] of oeste?[[11.97,10.26,1.27],[-9.26,5.42,-2.7]]:[[-9.42,6.45,.39],[6.03,12.79,.39]]){
   for(const y of [43.71,49.94])c(m,y,b,w,.73,1.36,claro)
   for(const s of [-1,1])c(m+s*(w*.5-.34),46.83,b,.68,6.26,1.36,claro)
   c(m+w*.17,48.08,b-.59,w*.42,2.93,.51,0x674e43)
   vidrio(m+w*.17,48.1,b-.28,w*.31,1.81,sombra,2)
  }
  const m=oeste?11.92:0,b=oeste?0:-1
  vidrio(m,2.7,b+.02,9.4,3.42,sombra,5)
  c(m,4.43,b+1.31,10.65,.43,3.21,claro)
  escalinata(m,b+.19,6.05,1.05,6)
  for(const s of [-1,1]){
   c(m+s*4.75,2.08,b+2.3,.36,4.51,.36,ladrillo)
   jardin(m+s*3.93,b+2.11,1.63,.87)
  }
  jardin(oeste?4.86:-7.25,1.67,4.13,.63)
  if(!oeste){
   c(8.24,2.29,-.78,7.26,2.86,.51,ladrillo)
   nombre(8.24,2.34,-.51,6.96,'ALAMEDA TOWERS')
  }
 }
}
// Alameda 100-46 · La torre de la 100 mira al vaso 1002707839.
// Los dos ejes tienen un desfase de 3,35 grados. Ver villaFotos.md.
const torre100=[-3710.795,-943.921,-.480762],vaso100=[-3713.75,-939,-.539162]
const punto100=([x,z,a],u,v)=>[x+u*cos(a)+v*Math.sin(a),z-u*Math.sin(a)+v*cos(a)]
const cierres100=[[-8.414,6.93,13.184,7.167],[12.947,-6.411,13.184,6.933],
 [-8.414,-4.614,-7.061,2.805],[-8.414,2.801,-8.163,6.934],[-8.414,-5.667,-5.673,-4.448]]
 .map(([x,z,u,v])=>[[x,z],[u,z],[u,v],[x,v]].flatMap(([r,t])=>punto100(vaso100,r,t)))
const gris100=0x877166,beige100=0xe5d1b1,cristal100=0x416c70

// Paños que miran al conjunto Villa Marisol. En la foto de Sunset
// las sombras se interrumpen en el mismo sitio en cada nivel.
// Las posiciones de las divisiones más finas son aproximadas.
// Las dos alas comparten el nivel de losa sobre la base del salón.
const paso100=3.32,altura100=5.15+15*paso100
function patios100(d,c,oriental){
 const fondo=oriental?-37.382:-16.094
 const p=15,H=altura100,ladrillo=0xad6148,hueso=0xe4d4c0
 const claro=0xddd0b7,aluminio=0x949b98
 for(let j=0;j<p;j++){
  const y=5.15+paso100*j
  const luz=j%4,amplio=oriental||j>p-5
  d.planta('patio-100-'+(oriental?'este':'oeste')+'-'+luz+'-'+amplio,0,y,fondo,0,1,b=>{
   function hueco(u,w,h,t,s=.068){
    b(u,1.487,-s,w,h,.136,t)
    if(d.detalle){
     b(u,1.511,-s-.081,.063,h,.047,aluminio)
     b(u,1.487-h*.5,-s-.112,w+.073,.058,.226,claro)
    }
   }
   function balcon(u,w,f,t){
    // La losa queda por delante del vidrio, entre las jambas rojas.
    const cristal=luz===1?0x506a6b:luz===3?0x40575f:0x293c40
    b(u,1.43,-.073,w-.102,2.654,.189,0x302e30)
    b(u,.153,-f*.5,w,.356,f+.133,t)
    b(u,.655,-f+.053,w-.116,.79,.118,0x313c42)
    b(u,1.116,-f+.038,w-.058,.064,.068,aluminio)
    b(u,1.617,-.211,w*.613,1.876,.095,cristal)
    if(!d.detalle)return
    const n=w>4?4:2
    for(let k=0;k<=n;k++){
     const x=u+(k/n-.5)*(w-.107)
     b(x,.699,-f,.047,.803,.06,aluminio)
     b(x,1.519,-.296,.059,2.296,.066,0x393a3a)
    }
    for(const s of [-1,1]){
     b(u+s*(w*.5-.056),.752,-f*.5,.076,.694,f-.037,0x45555b)
     b(u+s*(w*.5-.056),1.11,-f*.5,.07,.059,f-.039,acero)
    }
    if(w>4)b(u,.284,-f-.068,w,.167,.125,hueso)
   }
   if(oriental){
    balcon(3.337,6.784,1.426,hueso)
    balcon(9.118,2.011,1.109,claro)
    balcon(13.016,1.541,.912,claro)
    hueco(11.626,.361,.413,0x653932)
    // Nichos pequeños sobre fondo de ladrillo de las dos crujías.
    b(13.023,-.098,-.654,1.152,.162,.821,claro)
    b(9.108,-.112,-.754,1.514,.191,.917,hueso)
    if(d.detalle){
     b(11.638,1.551,-.187,.041,.388,.043,aluminio)
     b(3.354,1.508,-.312,1.84,2.356,.064,luz===1?0xb9a795:0x6c7573)
     b(4.302,1.51,-.357,.071,2.421,.073,0x463934)
    }
    b(7.293,1.486,-.195,.884,paso100+.001,.435,ladrillo)
   }else{
    balcon(7.762,7.165,1.612,claro)
    if(amplio)balcon(2.118,4.272,1.311,claro)
    else hueco(2.179,3.081,1.912,luz?cristal100:sombra)
    balcon(-3.921,1.915,.957,hueso)
    hueco(-1.363,1.604,1.574,luz?oscuro:cristal100)
    hueco(-7.216,2.462,1.753,luz===2?0x8c9894:0x574d45)
    if(d.detalle)for(const u of [-7.216,-10.297]){
     b(u,1.712,-.252,u===-7.216?2.448:1.356,.046,.064,aluminio)
    }
    hueco(-10.297,1.341,1.682,luz?cristal100:sombra)
    b(11.417,1.521,1.682,.18,2.545,3.572,0x3e4847)
    b(11.759,.117,1.629,1.113,.251,5.744,claro)
    b(12.188,.668,1.662,.065,.81,5.612,0x425356)
    b(11.417,1.459,8.963,.148,1.712,2.677,cristal100)
    b(-11.373,1.588,4.119,.12,1.47,2.45,cristal)
    if(d.detalle)b(-11.373,1.588,10.584,.12,1.65,3.422,sombra)
   }
  })
 }
 if(oriental){
  c(3.321,H-.246,fondo-.778,6.874,.561,1.535,hueso)
  c(9.124,H-.269,fondo-.616,2.122,.516,1.194,hueso)
  c(13.019,H-.265,fondo-.412,1.679,.481,1.146,claro)
  c(14.981,H-1.612,fondo+.824,.665,3.244,2.016,claro)
  c(6.749,2.859,fondo-.142,13.169,3.622,.228,0x28383e)
  // Lamas de ventilación sobre el zócalo, junto al jardín.
  if(d.detalle)for(let i=0;i<13;i++){
   c(9.18,1.622+.221*i,fondo-.308,3.978,.116,.117,0x69594d)
   c(3.689,1.621+.221*i,fondo-.308,5.738,.108,.133,0x516067)
  }
  for(const x of [.481,6.899,11.49,14.112])c(x,2.337,fondo-.249,.469,5.553,.758,ladrillo)
  c(6.676,1.283,fondo-.617,13.464,.329,1.434,0x88644c)
 }else{
  c(6.813,2.527,fondo-.124,8.665,3.825,.186,0x414445)
  for(const u of [2.644,5.533,8.428,11.115])c(u,2.425,fondo-.193,.534,5.427,.532,ladrillo)
  c(5.537,H+.016,fondo-.727,11.773,.543,1.752,hueso)
  c(11.709,H+.036,fondo+1.596,1.329,.478,5.928,claro)
  c(2.734,H+1.114,fondo+3.082,5.118,2.196,5.086,gres)
  c(2.748,H+2.506,fondo+3.145,5.027,.601,4.772,ladrillo)
  c(3.531,H+1.363,fondo+.479,1.418,.891,.228,0x6d4635)
  c(-5.444,H+1.384,fondo+5.024,6.344,2.539,4.474,ladrillo)
  c(-5.418,H+2.687,fondo+4.989,6.564,.219,4.678,0xb9734c)
  c(-5.519,H+.691,fondo+2.769,2.693,1.107,.115,0x68483d)
 }
}

function planta100(b,detalle){
 // Los vanos de la esquina dan a dos calles. El segundo grupo
 // mira a la calle 100 a ambos lados de la escalera.
 function vano(x,z,w,h,y,tono,giro=false,partes=2){
  const v=(u,t,l,m,f,r,c)=>giro?b(x+r,t,z-u,f,m,l,c):b(x+u,t,z+r,l,m,f,c)
  v(0,y,w,h,.103,.049,tono)
  if(!detalle)return
  v(0,y-h*.5,w+.082,.049,.159,.064,acero)
  for(let j=1;j<partes;j++)v(w*(j/partes-.5),y,.047,h,.048,.117,acero)
 }
 function terraza(x,z,w,giro){
  const v=(t,u,d,l,h,f,c)=>giro?b(x+d,u,z-t,f,h,l,c):b(x+t,u,z+d,l,h,f,c)
  const t=giro?.984:1.353
  v(0,.036,t*.45,w,.271,t*1.17,beige100)
  vano(x,z,w-.36,2.543,1.431,oscuro,giro,4)
  v(0,.574,t-.046,w-.184,.782,.066,cristal100)
  v(0,.188,t-.026,w,.282,.178,caliza)
  if(!detalle)return
  v(0,.985,t-.018,w-.058,.052,.066,acero)
  for(const u of [-.5,-.245,0,.245,.5])v(u*(w-.138),.626,t,.042,.762,.043,acero)
  for(const s of [-1,1]){
   v(s*w*.49,.564,t*.51,.063,.782,t-.17,agua)
   v(s*w*.49,.976,t*.51,.059,.044,t-.11,acero)
  }
 }
 terraza(1.721,-.15,8.081,false)
 vano(13.372,-.15,1.589,1.747,1.553,agua,false)
 for(const z of [-2.102,-5.441,-9.572,-28.351,-32.817])vano(15.12,z,2.078,1.741,1.54,agua,true)
 terraza(15.12,-13.862,5.392,true)
 terraza(15.12,-22.595,5.126,true)
 terraza(15.12,-35.729,2.544,true)
 vano(15.285,-18.299,.891,.551,1.872,sombra,true,1)
 for(const z of [-11.001,-16.323,-23.04,-29.332,-34.43])b(-.039,1.533,z,.129,1.613,1.941,agua)
 b(-5.799,1.551,-3.822,.172,1.563,3.793,sombra)
}
function torrePiscina100(d){
 const {c:b,cuerpo,vidrio}=obra(d,...torre100)
 const H=altura100
 cuerpo(7.56,-.15,15.12,37.23,H,gres)
 cuerpo(-2.847,-.15,5.694,8.058,H,gres)
 b(15.173,H*.5,-18.278,.233,H,3.258,beige100)
 b(-4.831,H*.5,-.058,1.546,H,.439,beige100)
 b(6.108,H*.5,.168,.784,H,.709,0x77422f)
 b(-2.809,H*.5,.361,.918,H,1.085,0x804831)
 for(let j=0;j<15;j++){
  const y=5.15+paso100*j
  d.planta('alameda-vista-calle-100',0,y,0,0,1,v=>planta100(v,d.detalle))
  if(j>=5&&j%2===1){
   b(10.731,y-.025,-.074,8.927,.247,.388,gris100)
   b(15.195,y-.025,-3.635,.39,.247,7.379,gris100)
  }
 }
 patios100(d,b,true)
 b(10.524,H-.364,-.055,9.361,.729,.569,0xad7656)
 b(1.684,H-.381,.421,8.451,.748,1.711,caliza)
 b(7.527,H+.241,-11.662,14.898,.369,20.635,beige100)
 b(7.866,H+1.793,-16.966,10.875,3.57,8.326,gres)
 b(10.543,H+1.827,-20.474,4.681,3.69,2.714,beige100)
 b(13.391,H+1.696,-18.476,.057,.834,1.416,oscuro)
 // Cristaleras del salón social al pie de los balcones.
 const y=1.71
 vidrio(1.734,y+1.423,-.062,7.526,2.739,0x2c4648,5)
 for(const x of [-4.387,-2.953])vidrio(x,y+1.234,-.059,1.146,2.453,oscuro)
 b(1.703,4.687,.777,8.141,.409,1.999,caliza)
 b(-3.634,3.542,.054,.321,.207,.048,blanco)
 for(const z of [-6.914,-14.027,-22.621,-29.109,-34.818]){
  b(15.131,2.846,z,.135,2.322,3.871,oscuro)
  if(d.detalle)for(const k of [-1,0,1])b(15.224,2.859,z+k*.96,.065,2.319,.048,acero)
 }
 if(!d.detalle)return
 // El remate ligero de la esquina conserva la pérgola de la vista aérea.
 for(const u of [-3.714,4.107])for(const v of [-1.048,-6.986])b(u,H+1.584,v,.156,2.718,.151,0x855134)
 for(const v of [-1.062,-6.961])b(.194,H+2.886,v,8.181,.19,.188,0x704934)
 for(let j=0;j<13;j++)b(-3.854+j*.678,H+3.058,-4.023,.137,.186,6.52,0x945b34)
 b(.181,H+.864,-.581,8.477,.89,.085,agua)
 for(const u of [-1.606,1.913]){
  b(u,H+.552,-3.95,2.784,.458,2.822,marfil)
  b(u,H+.804,-3.95,2.262,.071,2.378,agua)
 }
 for(const u of [-1.455,4.814])b(u,4.441,.642,.174,.066,.178,0xfff7db)
}

function agua100(g,w,h){
 const f=g.createLinearGradient(0,0,w,h)
 f.addColorStop(0,'#1cbad1')
 f.addColorStop(.742,'#1f9abb')
 f.addColorStop(.812,'#69c8cf')
 f.addColorStop(1,'#59b9c7')
 g.fillStyle=f
 g.fillRect(0,0,w,h)
 g.fillStyle='rgba(20,95,128,.22)'
 for(let i=0;i<w;i+=21)g.fillRect(i,0,1.3,h)
 for(let i=0;i<h;i+=26)g.fillRect(0,i,w,1.3)
 g.strokeStyle='rgba(209,255,248,.35)'
 g.lineWidth=1.6
 for(let j=0;j<330;j++){
  const u=w*(.49+.494*cos(j*3.3833)),v=h*(.51+.496*Math.sin(j*2.4551))
  g.beginPath()
  g.moveTo(u,v)
  g.quadraticCurveTo(u+16,v-9*cos(j),u+39,v+1.7)
  g.stroke()
 }
}
function borde100(d){
 const {c:b}=obra(d,...vaso100)
 const y=1.719,piso=0xb8906b,blanquecino=0xf3ebda
 b(2.385,-.255,1.012,21.598,3.746,12.309,0xd5c4a6)
 b(3.881,-.248,-5.968,18.599,3.756,1.792,0xd5c4a6)
 b(2.188,y-.142,0,18.904,.127,5.059,blanquecino)
 b(2.205,y-.107,0,18.008,.119,4.198,0x24abc4)
 d.losa(2.205,y-.025,0,18.008,4.198,agua100,true)
 for(const s of [-1,1]){
  b(2.208,y-.061,s*2.227,18.577,.147,.258,blanquecino)
  b(2.208+s*9.149,y-.061,0,.276,.147,4.481,blanquecino)
 }
 b(7.134,y-.051,0,.693,.172,4.431,blanquecino)
 for(const z of [-1.911,0,1.911])b(7.144,y+.574,z,.067,1.083,.065,acero)
 d.cristalClaro(7.141,y+.564,0,.038,1.006,3.841,agua)
 function reja(u,v,l,a){
  const x=Math.cos(a),z=-Math.sin(a),n=Math.ceil(l/3.271),w=l/n
  for(const [h,k,f,t]of [[-.776,2.741,.24,gres],[.624,.085,.285,beige100],[2.056,.054,.083,marfil]])d.caja(u,y+h,v,l,k,f,a,t)
  for(let j=0;j<n;j++){
   const k=(j-(n-1)*.5)*w
   d.verja(u+k*x,y+1.351,v+k*z,w,1.379,.058,a,blanco)
   if(!d.detalle)for(let m=-1;m<=1;m++)d.caja(u+(k+.91*m)*x,y+1.351,v+(k+.91*m)*z,.057,1.379,.058,a,blanco)
  }
 }
 reja(2.385,7.049,21.595,0)
 reja(13.063,.298,13.682,Math.PI*.5)
 b(-8.286,y+.22,.894,.229,1.892,12.223,gres)
 reja(-8.284,4.931,4.137,Math.PI*.5)
 b(-7.009,y+.614,-4.996,2.961,5.729,1.171,gres)
 b(-7.737,y+1.729,-1.019,1.231,3.503,6.931,0x938d83)
 b(-7.036,y+1.497,-.717,.21,2.32,5.216,sombra)
 b(-7.473,y+3.584,-1.013,2.017,.286,7.254,grafito)
 for(const x of [-4.925,2.351]){
  b(x,y-.014,4.18,1.361,.094,1.347,blanquecino)
  d.arbol(x,4.18,5.821,'palma')
 }
 if(!d.detalle)return
 for(let i=0;i<22;i++)b(2.189,y-.016,2.652+i*.191,18.951,.061,.183,piso)
 for(let i=0;i<3;i++){
  const x=-2.684+i*1.43
  b(x,y+.324,4.637,.746,.096,1.669,0x543d2d)
  for(let j=0;j<7;j++)b(x,y+.366+j*.061,5.493+j*.077,.749,.086,.119,0x735241)
  for(const z of [4.021,5.249])b(x,y+.191,z,.624,.283,.087,acero)
 }
 for(const x of [-4.113,4.271])for(const s of [-1,1]){
  const u=x+s*.251
  for(let j=0;j<8;j++){
   const a=j*Math.PI/8,c=(j+1)*Math.PI/8
   d.viga(u,y+.321+.286*Math.sin(a),-2.227+.286*cos(a),u,y+.321+.286*Math.sin(c),-2.227+.286*cos(c),.036,acero)
  }
  for(const z of [-1.941,-2.513])b(u,y+.119,z,.039,.416,.04,acero)
 }
 for(let j=0;j<17;j++){
  const x=-6.585+j*1.113
  b(x,y+.124,6.601,1.087,.281,.48,beige100)
  d.esfera(x,y+.415,6.587,.637,.319,.293,j%2?0x607537:0x49692d)
 }
}

function vista100(vista,nombre,u,v,h,U,V,inclinacion,campo,encuadre){
 const [x,z]=punto100(vaso100,u,v),[a,b]=punto100(vaso100,U,V)
 return {vista,nombre,origen:vaso100.slice(0,2),ojo:[x,h,z],rumbo:atan2(a-x,z-b),inclinacion,campo,encuadre}
}
// Desde la misma posición que la panorámica de la 48. Se utiliza
// una cámara más cerrada para reconocer el orden de cada galería.
function vistaAlameda48(vista,nombre,x,z,y,encuadre){
 const origen=[-3619.9,-1016.9],ojo=[-3629.318,35.289,-1029.928]
 return {vista,nombre,origen,ojo,rumbo:atan2(x-ojo[0],ojo[2]-z),
  get inclinacion(){return atan2(cota(...origen)+ojo[1]-cota(x,z)-y,Math.hypot(x-ojo[0],z-ojo[2]))},campo:34,encuadre}
}
const vistas100=[
 vista100('piscina','Piscinas y salón social',10.024,5.915,3.328,-.221,-2.717,-.07,62,.831),
 vista100('terraza','Terraza hacia la calle 100',-6.128,-3.568,3.188,6.607,1.686,.079,62,.87),
 vista100('calle-100','Esquina desde la calle 100',29.318,17.574,3.427,9.761,-11.143,-.493,68,.766),
 vista100('torre-100','Torre oriental desde la avenida',78.157,65.31,35.76,3.2,-14.289,.098,38,.41),
 vistaAlameda48('balcones-48','Torre de la 100 desde Sunset',-3687.313,-973.261,26.292,.283),
 vistaAlameda48('patio-48','Torre de la 47 desde Sunset',-3733.917,-959.856,28.254,.347)
]

function alameda(d){
 const {c,nombre,vidrio,balcon,cuerpo,escalinata,jardin}=obra(d,-3745.43,-948.28,-.49)
 const fondo=16.1,H=altura100,p=15
 cuerpo(0,-1.4,22.73,fondo-1.4,H,gres)
 const z=-2.45
 c(-5.92,H/2,-1.43,3.57,H,1.65,caliza)
 for(let i=0;i<p;i++){
  const y=5.15+i*paso100
  for(const [u,w,b] of [[-9.44,3.64,-1.43],[-1.55,5.34,-1.43],[9.21,3.93,z]]){
   if(b< -2)c(u,y+1.49,b+.58,4.33,paso100+.01,1.23,gres)
   const v=b< -2?-1.12:b
   vidrio(u,y+1.33,v+.11,w-.39,2.51,i%3?cristal:agua,2)
   balcon(u,y,v,w,caliza,agua)
  }
  vidrio(-5.17,y+1.9,-.56,.76,.53,cristal)
  for(const u of [2.68,5.53])vidrio(u,y+1.58,-1.34,2.36,1.81,agua,2)
  if(i%3===1)for(const s of [-1,1])c(9.21+s*1.91,y+1.55,.04,.25,3.17,.48,caliza)
 }
 patios100(d,c,false)
 c(0,H+.89,-3.5,18.68,1.36,.09,agua)
 c(-5.5,H+1.55,-8.171,6.17,3.1,1.411,marfil)
 if(d.detalle){
  for(const m of [1,8])for(const v of [-5,-10])c(m,H+1.64,v,.18,3.09,.18,0x855134)
  for(let i=0;i<12;i++)c(.7+i*.69,H+3.14,-7.5,.15,.21,6,0x945b34)
  for(const m of [2.6,6.4]){
   c(m,H+.49,-7.5,2.7,.36,2.62,marfil)
   c(m,H+.69,-7.5,2.27,.08,2.24,agua)
  }
 }
 // Dintel corrido y dos pilares de ladrillo. El tramo derecho aloja el rótulo.
 vidrio(1,3.07,-1.31,16.61,3.38,0x345056,7)
 c(1,4.82,-.07,17.61,.55,3.73,0x85715f)
 for(const u of [-2.4,3.79])c(u,2.13,-1.13,.69,5.03,.8,gres)
 escalinata(.69,-1.1,5.38,1.64,10,.34,0x988f81)
 for(const u of [-1.8,.71,3.15])d.viga(u,2.64,-1,u,1.01,2.32,.037,acero)
 for(const u of [-5.28,6.7])jardin(u,.47,6.15,1.14)
 c(9.36,1.21,.41,4.62,3.52,1.31,gres)
 nombre(9.36,2.1,1.09,4.38,'ALAMEDA 100-46')
 if(d.detalle)for(let i=0;i<26;i++)c(7.12+i*.178,3.66,.69,.083,1.54,.18,marfil)
 torrePiscina100(d)
 borde100(d)
}

// Foto de la terraza de Elisa. El saliente central rompe la repetición
// de los dos laterales. El remate y las bandas superiores unen los vanos.
function contrafrenteRia(d,c){
 const bronce=0x674639,pilar=0x785440,vidrio=0x44555b,
  filo=0x968b7a,alba=0xdbcdb6
 for(let i=0;i<15;i++){
  const remate=i>=13
  d.planta(remate?'ria-corona':'ria-patio',0,5.41+3*i,0,0,1,b=>{
   for(const [x,z,w] of [[16.96,-20.2,5.165],[2.296,-24.09,5.265],[-12.04,-20.2,5.329]]){
    b(x,1.39,z-.056,w+.423,2.781,.169,oscuro)
    b(x,1.406,z-.149,w-.174,2.503,.077,vidrio)
    b(x,.044,z-.637,w+.548,.223,1.362,filo)
    b(x,.695,z-1.245,w+.127,.972,.071,remate?cristal:0x57666a)
    if(!d.detalle)continue
    b(x,1.216,z-1.259,w+.19,.067,.079,grafito)
    for(const s of [-1,1]){
     b(x+s*w*.172,1.382,z-.219,.084,2.515,.074,acero)
     b(x+s*w*.167,.713,z-1.29,.044,1.024,.04,acero)
     b(x+s*(w*.5+.058),.665,z-.693,.07,1.021,1.181,vidrio)
     b(x+s*(w*.5+.192),1.495,z-.572,.237,3.002,1.212,bronce)
    }
   }
   for(const [x,z] of [[11.495,-20.2],[-2.307,-24.09],[-17.251,-20.2]]){
    b(x,1.531,z-.061,1.796,2.719,.168,bronce)
    b(x,1.537,z-.147,1.461,2.367,.087,remate?cristal:sombra)
    if(d.detalle){
     b(x,1.534,z-.203,.084,2.359,.062,alba)
     b(x,.305,z-.182,1.729,.095,.213,filo)
    }
   }
   if(remate)for(const [x,z,w] of [[14.57,-20.2,13.69],[-.19,-24.09,15.697],[-14.777,-20.2,13.465]]){
    b(x,2.818,z-.236,w,.373,.404,bronce)
    b(x,1.481,z-.023,w-.19,2.839,.111,pilar)
   }
  })
 }
 // Las copas ocultan la base en la toma. La ventilación inferior y
 // los diferentes grados de apertura de las cortinas son estimaciones.
 d.planta('ria-zocalo',0,0,0,0,1,b=>{
  for(const [x,z,w] of [[14.618,-20.2,13.191],[-.19,-22.465,15.147],[-14.741,-20.2,12.845]]){
   b(x,2.109,z-.115,w,6.153,.236,filo)
   b(x,5.32,z-.334,w+.295,.234,.699,alba)
   for(const j of [-1,0,1]){
    const u=x+j*w/3
    b(u,3.505,z-.219,w*.297,1.757,.132,oscuro)
    if(d.detalle)for(let k=0;k<8;k++)b(u,2.763+k*.211,z-.352,w*.298,.077,.18,acero)
   }
  }
 })
 if(d.detalle)for(const [j,x,z,t] of [[3,16.032,-20.2,alba],[11,3.207,-24.09,filo],[6,-12.927,-20.2,acero],[8,17.831,-20.2,filo],[12,-11.111,-20.2,alba]]){
  c(x,6.826+j*3,z-.205,1.597,2.412,.029,t)
 }
 // Los montantes de ladrillo cubren los testeros del volumen central.
 for(const [x,z,w,f] of [[-21.286,-20.22,.527,.641],[21.297,-20.22,.502,.64],[-7.99,-22.226,.516,4.245],[7.571,-22.226,.512,4.24]])
  c(x,27.886,z,w,45.633,f,pilar)
 c(-.19,50.516,-24.148,15.792,.424,.59,bronce)
 c(-.423,52.102,-16.942,4.765,2.867,4.125,alba)
 c(-.433,53.636,-16.942,4.87,.212,4.233,marfil)
}
// La escalera exterior desemboca en una explanada. Una segunda escalera
// a cada lado de la jardinera lleva a la puerta, bajo la marquesina.
function portalRia(d,x,z){
 const {c,nombre,arbol,jardin}=obra(d,x,z,-.519)
 const granito=0x635e5b,gris=0x807a75,crema=0xddd4bd,metal=0xc1c1ba
 // El andén de la 47 se acerca al frente de la torre occidental.
 const v=x<-4100?5.705:6.798
 d.planta('ria-vestibulo',0,0,0,0,1,b=>{
  b(.85,2.09,-1.9,26.44,6.7,4.39,granito)
  b(.85,3.941,.362,26.129,2.453,.112,0x384e50)
  b(.85,5.541,1.56,16.24,.722,4.92,blanco)
  b(.85,2.645,.729,26.563,.223,1.061,gris)
  b(.85,3.938,.43,4.749,2.391,.173,oscuro)
  b(.85,1.956,2.589,5.436,1.5,.418,0x514c46)
  for(const s of [-1,1]){
   const u=.85+s*8,m=.85+s*16.571
   // La segunda toma muestra la prolongación del zócalo de granito
   // bajo las hojas abiertas y una franja triple incrustada en la pared.
   b(m,1.821,-3.531,6.882,6.413,7.744,granito)
   b(m,4.004,.422,6.823,2.581,.128,0x4c6369)
   b(m,2.652,.732,6.982,.187,1.072,gris)
   b(m,5.362,.395,7.047,.326,1.519,marfil)
   b(m,1.614,1.052,6.872,1.795,.714,granito)
   if(d.detalle){
    for(let j=0;j<3;j++)b(m,1.883+j*.106,1.423,6.793,.052,.048,metal)
    for(let j=0;j<6;j++)b(m+s*(j-2.5)*1.117,3.946,.526,.073,2.479,.071,metal)
    for(const k of [-1,1])b(m+s*k*2.464,3.933,.783,.104,2.305,.677,metal)
    b(m,4.012,.499,6.846,.051,.046,acero)
   }
   b(u,1.635,3.573,2.26,1.252,.81,granito)
   b(u,2.309,3.711,2.073,.997,.183,0x6c9287)
   b(.85+s*7.113,3.714,.757,.569,2.914,.66,0x413c38)
   b(.85+s*9.928,1.568,1.123,5.302,1.731,.621,granito)
   if(d.detalle){
    for(let j=0;j<3;j++)b(.85+s*9.99,1.883+j*.106,1.454,5.48,.052,.048,metal)
    for(let j=0;j<6;j++)b(.85+s*(1.245+j*2.081),3.936,.458,.053,2.423,.072,metal)
    for(let j=0;j<4;j++)b(.85+s*(2.242+j*1.99),5.164,1.881,.073,.061,3.391,gris)
   }
   for(let i=0;i<8;i++){
    const alto=2.687-i*.2
    b(.85+s*6.142,alto-.874,1.399+i*.318,1.856,1.748,.323,gris)
   }
   b(.85+s*5.263,1.233,2.564,.13,.682,2.676,granito)
   if(d.detalle)for(const t of [1.37,3.618])b(.85+s*5.279,t>2?1.622:2.948,t,.048,1.082,.049,metal)
  }
  if(!d.detalle)return
  for(const k of [-1,0,1]){
   b(.85,2.932+k*.202,1.238,10.574,.036,.042,acero)
   b(.85+4.921*k,2.928,1.238,.057,.894,.054,acero)
  }
  for(let i=0;i<6;i++)b(.85,5.182,1.042+i*.548,16.163,.041,.023,metal)
 })
 c(.85,.284,(v+.361)*.5,40.095,1.588,v-.351,0xa49b91)
 if(d.detalle)for(let j=0;j<3;j++)c(.85,1.081,v-.978-j*1.519,39.997,.017,.032,0x857772)
 d.planta('ria-escalinata',0,0,v,0,1,b=>{
  for(let i=0;i<8;i++){
   const alto=1.063-i*.161
   b(.85,alto*.5-.372,.154+i*.306,16.898,alto+.744,.314,crema)
  }
  for(const s of [-1,1]){
   const u=.85+s*8.473
   b(u+s*1.384,-.272,1.027,2.816,.967,2.554,0x84754f)
   b(u+s*2.872,-.131,1.139,.149,.802,2.624,gris)
   b(u+s*3.529,-.277,1.081,1.212,.264,2.47,0x594e3b)
   b(u+s*4.223,-.166,1.144,.131,.848,2.647,gris)
   b(u+s*7.701,-.498,1.109,6.849,.844,2.324,0x796c56)
   for(const y of [1.341,1.813])b(u+s*5.596,y,-.045,11.293,.057,.078,metal)
   for(const l of [.075,1.614,3.106,4.969,6.93,8.906,11.144])b(u+s*l,1.467,-.044,.062,.855,.069,metal)
   if(d.detalle){
    b(u+s*2.492,.664,.021,5.092,.785,.062,0x3e3b39)
    for(const l of [.666,2.969])b(u+s*l,.736,.061,.148,.122,.022,0xd9d3bf)
    b(u+s*1.207,2.677,.829,.103,5.338,.109,acero)
    b(u+s*1.212,.215,.808,.239,.35,.251,gris)
   }
  }
 })
 nombre(.85,2.183,2.823,4.93,'LA RÍA')
 c(.85,1.218,3.913,10.125,.329,.617,gris)
 if(d.detalle)for(let j=0;j<23;j++)d.esfera(-3.954+j*.436,1.426+.025*cos(j),3.943,.288,.154,.238,[0x659143,0xabb648,0xb76571,0xe1b897][j%4])
 for(const s of [-1,1]){
  for(const t of [6.11,6.45])d.tronco(.85+s*t,3.188,3,.082,.082,4.212,metal)
  const u=.85+s*8
  nombre(u,2.362,3.83,1.887,'LA RÍA','#182e30')
  jardin(.85+s*3.201,3.299,4.024,1.452)
  jardin(.85+s*10.291,1.919,3.494,1.425)
  arbol(.85+s*2.954,3.208,3.601,'palma')
  arbol(.85+s*10.862,v+1.068,7.12,'copa')
  if(d.detalle){
   for(const y of [.302,.571,.868])d.viga(.85+s*5.282,2.652+y,1.298,.85+s*5.282,1.084+y,3.771,.037,metal)
   d.viga(.85+s*8.422,1.822,v,.85+s*8.422,.545,v+2.431,.045,metal)
  }
 }
 d.viga(.85,1.937,v-.198,.85,.585,v+2.553,.05,metal)
 for(const t of [0,1.212,2.424])c(.85,1.444-t*.519,v+t,.073,.884,.072,metal)
}
function ria(d){
 for(const [x,z] of [[-4110.64,-1156.92],[-4071.13,-1135.59]]){
  const {c,vidrio,cuerpo,laterales}=obra(d,x,z,-.519)
  const arena=0xc49d7b,losa=0xe1d5c0
  cuerpo(0,-7.52,43.03,12.68,50.41,arena)
  // El acceso de servicio hace un quiebre bajo el saliente occidental.
  // El primer nivel se retira 1,625 m. Arriba se mantiene la planta larga.
  c(-.19,1.105,-21.318,15.66,8.61,2.295,arena)
  c(-.19,28.415,-22.13,15.66,46.01,3.92,arena)
  c(-.19,51.58,-22.13,15.74,.32,4,marfil)
  laterales(0,-7.52,43.03,12.68,15,3,5.41,false)
  contrafrenteRia(d,c)
  c(.88,26.3,-3.12,.64,49.18,3.72,0x7f7367)
  for(const s of [-1,1]){
   const u=.85+s*10.87,m=.85+s*3.58
   cuerpo(u,-.32,4.74,7.27,50.41,arena)
   cuerpo(m,-3.88,5.78,3.71,50.41,arena)
   for(let i=0;i<15;i++){
    const y=5.41+i*3
    vidrio(u+s*.8,y+1.52,-.26,1.98,1.66,cristal,2)
    vidrio(m,y+1.32,-3.83,2.76,2.41,sombra,2)
    d.planta('ria-baranda',m,y,-3.86,0,1,b=>{
     b(0,0,.401,4.66,.281,1.032,losa)
     b(0,.354,.841,4.633,.447,.081,0xa9a8a3)
     if(!d.detalle)return
     for(const h of [.612,.866,1.11])b(0,h,.867,4.661,.038,.059,acero)
     for(const t of [-2.269,-.729,.729,2.269])b(t,.863,.866,.038,.588,.049,acero)
    })
    vidrio(.85+s*7.42,y+1.43,-7.46,1.34,1.99,sombra)
    vidrio(s*17.2,y+1.6,-7.46,3.53,1.5,cristal,2)
    if(d.detalle)c(u-s*2.37,y+1.72,-3.56,.094,1.18,1.67,cristal)
   }
  }
  portalRia(d,x,z)
 }
}
function skorpio(d){
 const {c,vidrio,cuerpo,laterales,nivel}=obra(d,-3523.22,-1044.82,-.444)
 cuerpo(0,-2.16,37.62,19.48,35.45,blanco)
 for(const s of [-1,1]){
  const u=s*12.54
  cuerpo(s*21.64,-1.34,5.68,6.39,35.45,blanco)
  cuerpo(s*21.64,-14.91,5.68,6.728,35.45,blanco)
  laterales(s*21.64,-1.34,5.68,6.39,9,3.32,5.57)
  // Fotografía del 99-30. La hendidura entre los dos bloques revela las
  // ventanas del núcleo. Se recortan las alas y quedan dos retornos ciegos.
  c(u,20.201,-1.761,22.684,30.594,.765,blanco)
  c(s*2.27,20.38,-.96,2.192,30.477,.928,blanco)
  c(s*23.383,20.382,-1.196,2.121,30.481,.433,blanco)
  for(const t of [-1,1]){
   const m=u+t*6.632
   c(m,20.961,-.601,1.942,33.634,2.429,0xb2bcc4)
   for(let i=0;i<9;i++){
    const y=5.57+3.32*i,q=u+t*9.069,x=u+t*2.922
    // Nueve repeticiones de cuatro módulos. El molde conserva las
    // medidas de cada perfil y la sombra de las losas en el material.
    d.planta('skorpio-lateral',q,y,0,0,1,b=>{
     b(0,1.511,-1.28,2.689,2.166,.11,cristal)
     b(0,-.031,-.86,3.139,.497,1.245,blanco)
     if(!d.detalle)return
     for(const m of [-.448,.448])b(m,1.511,-1.216,.046,2.166,.045,acero)
     for(let k=0;k<4;k++)b(0,.318+.19*k,-.286,3.114,.042,.068,acero)
     for(const m of [-1.497,-.487,.487,1.497])b(m,.569,-.298,.043,.773,.068,acero)
     b(0,2.703,-1.138,2.794,.106,.327,marfil)
    })
    const tono=(i+2*t+s+4)%4
    d.planta('skorpio-balcon-'+tono,x,y,0,0,1,b=>{
     b(0,1.449,-1.28,5.398,2.603,.11,[agua,cristal,sombra,cristal][tono])
     b(0,0,-.642,5.692,.601,1.677,blanco)
     b(0,.758,.098,5.526,.882,.058,[0x51777b,0x335d62,0x405f64,0x39656a][tono])
     b(0,1.239,.123,5.641,.061,.086,0xb6bebb)
     if(!d.detalle)return
     for(const m of [-1.349,0,1.349])b(m,1.449,-1.216,.046,2.603,.045,acero)
     for(const m of [-2.658,-1.346,0,1.346,2.658])b(m,.753,.135,.052,.946,.051,acero)
    })
    if(d.detalle){
     if(s===-1&&t===1&&i===8){
      for(const a of [1.111,2.182])c(x+a,y+1.87,.063,1.059,2.026,.083,0xd7d6cb)
     }
     if(s===1&&((t===1&&i===8)||(t===-1&&i===6))){
      d.viga(x,y+2.603,-.521,x,y+2.936,-.521,.054,grafito)
      for(let k=0;k<3;k++){
       const a=2.094*k
       d.caja(x+.461*cos(a),y+2.577,-.521-.461*Math.sin(a),.937,.042,.143,a,grafito)
      }
     }
    }
   }
  }
  c(u,37.721,.018,15.244,.755,1.113,0xb2bcc4)
  c(u,20.476,-.47,.449,30.115,1.996,blanco)
  c(u,35.48,-.16,12.18,.507,2.51,blanco)
  c(u,36.51,-7.3,5.04,2.36,5.73,marfil)
  c(u,36.542,-4.39,2.769,1.375,.145,0xcae1e4)
  // El frente fotografiado desde Sunset tiene un ojo en la banda
  // central. El hueco queda abierto para que entre luz entre las vigas.
  d.planta('skorpio-ojo',u,36.542,.084,0,1,b=>{
   const n=d.detalle?24:12,r=.832
   for(let i=0;i<n;i++){
    const y=(2*(i+.5)/n-1)*r,x=Math.sqrt(r*r-y*y)
    for(const s of [-1,1])b(s*(x+1.493)*.5,y,0,1.493-x,r*2/n+.003,.341,0xb2bcc4)
   }
  })
  // A cada lado de la caja de cubierta hay un emparrillado abierto.
  for(const t of [-1,1]){
   c(u+t*1.728,36.506,-1.858,.468,1.927,3.239,blanco)
   if(d.detalle)d.planta('skorpio-pergola',u+t*3.796,37.46,-1.965,0,1,b=>{
    for(let i=-5;i<=5;i++)b(i*.353,0,0,.138,.201,3.792,blanco)
   })
  }
 }
 for(let k=0;k<9;k++){
  const y=5.57+k*3.32
  c(0,y+1.372,-2.054,2.341,3.285,.143,0x67757c)
  c(0,y+1.334,-1.981,1.682,2.328,.109,0x34464b)
  c(0,y+.373,-1.501,2.382,.541,1.273,0x8d979b)
  if(d.detalle)for(let j=0;j<4;j++)c(0,y+.722+j*.138,-.914,2.334,.035,.046,acero)
 }
 // Alzado visible desde el patinódromo. Los dos marcos del lado de la
 // 49D se distinguen en la foto de villaPareja.md. Se conserva el paso
 // entre los volúmenes laterales y la tapa no rebasa la línea del lote.
 for(const s of [-1,1]){
  const u=s*12.28
  c(u,20.1,-21.672,20.92,30.831,.162,blanco)
  // Ventanas pequeñas en la medianera y dos filas en el retranqueo.
  for(let i=0;i<10;i++){
   const y=6.98+3*i
   c(s*24.532,y,-16.255,.111,1.292,1.639,cristal)
   c(s*18.862,y,-11.22,.136,1.573,2.973,sombra)
   if(d.detalle){
    c(s*24.61,y,-16.255,.061,1.326,.054,acero)
    c(s*24.554,y-.698,-16.255,.247,.074,1.789,marfil)
    c(s*18.943,y,-11.22,.088,1.61,.06,acero)
   }
  }
  for(const t of [-1,1]){
   const m=u+t*6.64
   c(m,20.72,-22.452,1.843,34.092,1.569,0xb1babf)
   for(let i=0;i<10;i++){
    const y=5.45+3*i,x=u+t*2.91,v=u+t*9.18
    c(v,y+1.554,-21.818,2.615,2.04,.119,cristal)
    c(v,y,-22.205,3.059,.299,1.153,blanco)
    c(x,y+1.289,-21.818,5.379,2.361,.114,i%3?cristal:agua)
    c(x,y,-22.409,5.702,.292,1.574,blanco)
    c(x,y+.664,-23.105,5.593,.934,.061,0x457474)
    c(x,y+1.166,-23.156,5.64,.057,.074,acero)
    if(d.detalle){
     d.perfiles(v,y+.751,-22.687,2.987,.723,.061,3,true,acero)
     d.perfiles(x,y+.7,-23.146,5.476,.983,.058,5,false,acero)
     d.perfiles(x,y+1.257,-21.894,2.686,2.424,.065,3,false,blanco)
     c(v,y+1.556,-21.904,.051,2.055,.073,blanco)
    }
   }
  }
  c(u,37.591,-22.684,15.113,.621,.957,0xb1babf)
  c(u,20.197,-22.157,.396,30.784,2.051,blanco)
  c(u,35.547,-22.216,12.136,.451,2.122,blanco)
  if(d.detalle)for(let i=0;i<27;i++)c(u-5.882+i*.452,37.523,-21.345,.117,.18,2.284,blanco)
 }
 for(let k=0;k<14;k++){
  const x=(k-6.5)*3.48,h=nivel(x,-24.25)
  c(x,1.021,-22.382,3.486,8.854,1.548,marfil)
  c(x,3.12,-23.222,2.891,1.604,.146,sombra)
  if(d.detalle)d.perfiles(x,3.1285,-23.314,2.926,1.407,.07,8,true,acero)
  c(x,h+.368,-24.476,3.485,2.497,.321,marfil)
  c(x,h+1.632,-24.476,3.489,.071,.39,blanco)
 }
 // El acceso acristalado está a la derecha de la ranura central. A la
 // izquierda, la foto descubre la puerta de garaje y la base del primer piso.
 c(0,.61,-1.052,48.73,9.298,2.021,marfil)
 c(-12.472,3.004,-.027,20.692,3.916,.172,blanco)
 vidrio(-13.876,2.988,.12,5.734,3.951,oscuro,4)
 vidrio(-20.438,2.401,.129,3.317,1.519,cristal,3)
 c(-13.878,2.617,.211,5.732,.094,.098,acero)
 // La vista desde Sunset descubre dos cubiertas de parqueo, a la
 // izquierda, y el vaso menor a la derecha, detrás de la portería.
 const patio=1.447
 c(-11.199,-1.611,7.667,33.696,6.048,14.864,marfil)
 c(-11.199,patio-.019,7.667,33.702,.067,14.873,0xaaa99f)
 cubierta49C(d,-19.476,patio+.019,4.031,5,[0,2,4])
 cubierta49C(d,-2.746,patio+.019,4.031,6,[0,1,2,4])
 c(-28.159,.088,4.322,.231,5.299,21.688,blanco)
 c(-28.159,2.796,4.322,.255,.139,21.721,acero)
 for(let i=0;i<31;i++)d.planta('skorpio-antepecho',-27.65+i*1.058,patio,14.838,0,1,b=>{
  b(0,.536,0,.984,1.064,.175,marfil)
  b(0,1.122,0,1.062,.129,.247,acero)
  if(d.detalle)b(.498,.567,0,.073,1.134,.241,grafito)
 })
 c(16.963,.978,7.872,22.619,3.745,15.423,0xd7d5c6)
 c(16.97,2.884,7.872,22.615,.083,15.446,0xd8c8b0)
 // El vaso 1002707836 está en Skorpio. El largo está en Mykonos.
 vaso49C(d,19.54,2.931,10.637,5.132,4.128)
 c(25.056,3.011,8.734,4.968,.174,13.511,0x66804e)
 c(27.541,3.621,7.885,.312,1.423,15.372,0x4b6d42)
 for(const j of [14.577,22.373]){
  c(j,3.433,10.663,.061,1.003,7.411,0x7ba9ab)
  c(j,3.972,10.663,.077,.071,7.422,acero)
 }
 // La acera de 1002707838 va de u = −30,76 a +30,34, alrededor
 // de v = 18,61. La antigua reja dejaba unos 13 m hasta el lindero.
 const borde=x=>18.64-(x+30.76)*.05/61.1
 const portico=obra(d,-3523.22+Math.sin(-.444)*13.558,-1044.82+cos(-.444)*13.558,-.444)
 const {c:b,nivel:p,vidrio:cristalera}=portico
 b(6.595,1.94,1.855,10.426,5.609,5.956,marfil)
 cristalera(6.649,2.711,4.855,8.134,4.451,oscuro,6)
 b(6.62,4.215,4.928,8.12,.091,.079,acero)
 b(6.852,5.059,2.331,11.119,.883,5.733,blanco)
 b(6.852,4.587,2.395,10.792,.109,5.358,0xbdbdb5)
 for(const s of [-1,1]){
  b(6.84+s*4.42,2.166,4.831,.557,5.099,.701,marfil)
  b(6.205+s*.128,1.944,4.946,.066,1.142,.069,acero)
 }
 portico.escalinata(5.62,4.887,4.436,1.44,5,.494)
 b(9.774,1.653,4.633,3.674,2.29,1.264,marfil)
 cristalera(9.749,2.737,5.288,2.44,1.872,sombra,2)
 for(let j=0;j<2;j++)b(9.743,1.809+j*1.856,5.361,2.448,.055,.091,acero)
 const h=p(14.14,4.48)
 b(14.14,h+1.469,4.47,4.31,3.951,.763,0xb6bcc1)
 b(14.14,h+1.55,4.897,3.325,3.201,.149,0x29313a)
 portico.nombre(14.14,2.596+h,4.995,1.622,'99-30')
 portico.nombre(14.14,1.302+h,4.995,2.887,'Skorpio')
 if(d.detalle){
  for(const s of [-1,1])d.viga(14.14+s*.51,1.738+h,5,14.14,2.283+h,5,.048,0x7caaaf)
  b(14.14,1.776+h,5.021,.987,.066,.046,0x7caaaf)
 }
 for(const [u,v,h] of [[-17,5,11.14],[-12.1,5.88,6.42],[-10.72,6.128,7.975],[2.647,4.83,7.34],[9.51,4.61,6.86],[10.67,5.464,13.46],[14.473,3.87,8.469],[16.624,3.874,7.236],[21.154,5.07,13.178]])portico.arbol(u,v,h,'palma')
 for(const [x,w] of [[-21,6.094],[-15.016,5.909],[-9.848,3.791],[1.226,2.331],[8.951,2.49],[12.69,4.91],[17.571,4.763],[22.036,4.231]])portico.jardin(x,6.697,w,.615)
 for(let k=0;k<6;k++){
  const u=16.832+k*1.285,r=p(u,3.864)
  b(u,r+1.754,3.934,1.303,3.54,1.067,0x3c542e)
  if(d.detalle)for(let y=0;y<5;y++)d.esfera(u+.144*cos(k+y),r+.584+y*.653,4.249,.866,.64,.53,y%2?0x536e40:0x466138)
 }
 for(let j=0;j<26;j++){
  const u=-5.614+j*.235
  b(u,.833,5.016,.125,3.527,.137,0x8e969b)
 }
 for(const y of [-.735,.716,2.458])b(-2.679,y,5.03,6.116,.166,.18,acero)
 b(-2.736,3.049,3.416,7.053,.874,3.505,blanco)
 for(const u of [-6.113,.584])b(u,.942,4.884,.263,4.747,.479,blanco)
 // Reja y seto pegados a las esquinas del polígono. La parte ante el
 // acceso peatonal queda libre para la escalera y el vidrio.
 for(const [a,f] of [[-30.76,-6.169],[.598,1.392],[16.253,30.34]]){
  const n=Math.ceil((f-a)/4.756),w=(f-a)/n
  for(let i=0;i<n;i++){
   const u=a+(i+.5)*w,v=borde(u)-13.558,r=p(u,v)
   b(u,r-.147,v,w+.009,.468,.286,marfil)
   d.verja(u,r+.971,v,w,1.91,.073,0,grafito)
   for(const y of [.107,1.897])b(u,r+y,v,w+.012,.062,.082,grafito)
   if(u>23||u< -24)b(u,r+.659,v-.431,w,.99,.674,0x577643)
  }
 }
}
function sitio(id,n,dir,fuente,[x,z,elevacion],ocultar,modelo,residenciaPropia,objetivo){
 const u=ocultar.reduce((s,p)=>s+p[0],0)/ocultar.length
 const v=ocultar.reduce((s,p)=>s+p[1],0)/ocultar.length
 return {id:'villa-'+id,n,dir,fuente,x,z,elevacion,a:objetivo?atan2(objetivo[0]-x,z-objetivo[1]):atan2(u-x,z-v),radio:id==='alameda-towers'?188:id==='alameda-100'?161:110,ocultar,residenciaPropia,
  dibujar(d){modelo(d);d.orientar()}}
}
export const villaFotos=[
 {...sitio('skorpio','Skorpio','Carrera 49C #99-30',
  'https://cdn2.infocasas.com.uy/repo/img/682de8e278eb4_infocdn__ysp6dwcbdxvwdnvupykh6xekmixgqth20jdamihnjpg.jpg',
  [-3535.341,-1001.784,-.283],[[-3518.2,-1055.3]],skorpio,1002707838,[-3509.932,-1045.332]),pisosJuego:11,alcance:'Balcones de las dos carreras, piscina, doble pérgola, portón y palmas. Dimensiones estimadas.',
  perspectivas:[{vista:'portada',nombre:'Desde la carrera 49C',origen:[-3523.22,-1044.82],
   ojo:[-3536.8303,3.19,-1004.4745],rumbo:.39511,inclinacion:-.30908,campo:52.945}]},
 {...sitio('alameda-towers','Alameda Towers','Carrera 47 #100-144',
  'https://www.impulsourbano.com/statics/images/img/TowersB.jpg',
  [-3790,-947,-.304],[[-3807.8,-996.4],[-3769.6,-992.3]],towers,1244655648,[-3774,-983]),
  solidos:tramosAlameda.map(t=>t.poligono),alto:2.38,
  alcance:'Torres, parque y tapia sobre la 48. Marco blanco desde Sunset. Alturas y paños ocultos estimados.',
  perspectivas:[{vista:'tapias',nombre:'Cerramiento de la 48',origen:[-3781.8375,-1011.875],
   ojo:[-3785.939,2.202,-1019.556],rumbo:3.12196,inclinacion:.02457,campo:70.652,encuadre:.56},
   {vista:'juegos',nombre:'Columpios y tobogán',origen:[-3775.33,-982.98],
    ojo:[-3766.287,2.929,-1005.203],rumbo:2.201,inclinacion:.224,campo:66,encuadre:.873},
   {vista:'vecina',nombre:'Balcones desde Lanzerotti 2',origen:[-3756.64046,-1031.85038],
    ojo:[-3757.736,6.06,-1034.181],rumbo:3.116,inclinacion:.04,campo:59.21,encuadre:.613},
   vistaAlameda48('marco-48','Remate blanco desde Sunset',-3768.412,-1003.324,37.085,.293)]},
 {...sitio('alameda-100','Alameda 100-46','Carrera 47 #100-14',
  'https://www.impulsourbano.com/imagenes/Alameda100-46-exteriores/Alameda_100-46_03.jpg',
  [-3728,-913,-.269],[[-3740.8,-956.4],[-3698.5,-954.8]],alameda,1244655649,[-3741,-951]),
  solidos:cierres100,alto:4.57,
  perspectivas:vistas100,alcance:'Piscina y salón de la 100. Balcones de las dos torres desde Sunset. Planta baja interior estimada.'},
 {...sitio('la-ria','La Ría','Carrera 47 #102-170',
  'https://cdn2.infocasas.com.uy/repo/img/69e28a8807a7c_infocdn__gr35520120260417021354jpeg.jpeg',
  [-4093,-1112,-.291],[[-4104.6,-1167.4],[-4065.1,-1146.1]],ria,1001167141,[-4075,-1139]),
  alcance:'Portal y escalera de la 47, fondo desde Elisa · repetición del acceso estimada',
  perspectivas:[{vista:'acceso',nombre:'Escalera y marquesina',origen:[-4071.13,-1135.59],
   ojo:[-4076.778,2.181,-1123.888],rumbo:.519,inclinacion:.043,campo:94.542,encuadre:.77},
   {vista:'anden',nombre:'Vista lateral de la 47',origen:[-4071.13,-1135.59],
    ojo:[-4084.498,2.039,-1130.975],rumbo:.519,inclinacion:.014,campo:75.024,encuadre:.462}]},
 {...sitio('onix','Ónix 48','Carrera 48 #100-174',
  'https://staticw.s3.amazonaws.com/inmuebles/gr129054420190321105724.jpg',
  [-3846,-1023,-.35],[[-3831.9,-1046.8]],onix),
  alcance:'Esquina de la 48 y parte superior de la trasera desde Villa Valentina. Plantas bajas traseras estimadas.',
  perspectivas:[{vista:'fondo',nombre:'Desde el portón de Villa Valentina',origen:[-3840.5,-1082.7],
   ojo:[-3843.95,2.308,-1096.493],rumbo:2.85,inclinacion:-.456,campo:41,encuadre:.575}]},
 {...sitio('luxor','Luxor','Calle 106 #49E-59 · Villa Santos',
  'https://s3.webcms.dev/biz/59/files/apartamento-en-villa-santos-de-148-m2-sl34j.jpg',
  [-4026,-1415,-.29],[[-4045.2,-1404.5]],luxor,undefined,[-4038,-1405]),
  perspectivas:[{"vista":"escalinata","nombre":"Acceso desde la calle 106","origen":[-4036.56,-1400.32],"ojo":[-4026.352182,1.489803,-1392.294322],"rumbo":-1.054735,"inclinacion":0.0050326,"campo":81.90796,"encuadre":1.1571701},{"vista":"placa","nombre":"Placa y piedra de Luxor","origen":[-4036.56,-1400.32],"ojo":[-4029.589401,1.471113,-1401.925748],"rumbo":-1.2721903,"inclinacion":-0.2019402,"campo":77.27813,"encuadre":0.5997891}],
  alcance:'Acceso de Luxor por dos fotos exteriores y placa de la 106. La profundidad del retiro se adapta al ancho de acera disponible. Laterales y repetición superior estimados.'},
 ...villa48Norte,
]
