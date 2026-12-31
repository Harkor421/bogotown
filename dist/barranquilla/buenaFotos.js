import {instalarPiscinaPalmetto} from './palmettoPatio.js'
import {instalarPlazoleta} from './brizoPlazoleta.js'
// Buenavista y el borde de Palmas del Río. Fuentes, alturas y límites de
// interpretación en source/barranquilla/norte/buenaFotos.md.
import {portales} from './porterias.js'
const {sin,cos,PI,atan2}=Math
const cal=0xf7f3e9,estuco=0xe0d9ca,arena=0xc7af94,gris=0xa8a6a0,basalto=0x625a54
const noche=0x273337,aluminio=0xb9c4c2,ladrillo=0xad5442,cobre=0xc17154,agua=0x60858f
const vidrio=[0x49717e,0x395663,0x789496,0x6b8d97,0x314e61,0x778c90,0x507484]
const tono=(p,j)=>vidrio[(p*5+j*3+27)%vidrio.length]
const lados=[-1,1]
const punto=([x,z,a],u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
const rect=(p,x,z,w,f)=>Float32Array.from(lados.flatMap(s=>[-s,s].flatMap(t=>punto(p,x+t*w/2,z+s*f/2))))

// Cada edificio conserva su propia cota, incluidos los paños en los
// costados. Las ventanas y terrazas se parametrizan desde el plano exterior.
function obra(d,p){
 d.orientar(...p)
 const b=(x,y,z,w,h,f,c,a=0)=>d.caja(x,y,z,w,h,f,a,c)
 const alta=d.detalle
 function ventana(x,y,z,w,h,c,marco=false){
  b(x,y,z,w,h,.105,c)
  if(alta&&marco){
   b(x,y,z+Math.sign(z)*.062,.077,h,.065,aluminio)
   b(x,y-h/2,z,w+.18,.097,.28,estuco)
  }
 }
 function terraza(x,y,z,w,l,c,barra=agua){
  const s=Math.sign(z),v=z+s*l
  b(x,y,z+s*l*.46,w,.245,l+.23,c)
  b(x,y+.61,v-s*.083,w-.095,.965,.102,barra)
  if(!alta)return
  b(x,y+1.114,v-s*.083,w,.07,.123,aluminio)
  for(const r of lados)b(x+r*(w/2-.09),y+.605,z+s*l*.5,.104,.967,l-.09,barra)
  if(y<22){
   const n=Math.ceil(w/1.52)
   for(let j=1;j<n;j++)b(x+w*(j/n-.5),y+.61,v-.016*s,.051,1,.062,noche)
   if(sin(y+x*3)> .32){
    b(x+w*.28,y+.34,z+s*.61,.51,.47,.51,basalto)
    d.esfera(x+w*.28,y+.84,z+s*.61,.42,.49,.4,0x567538)
   }
  }
 }
 function remate(y,w,f,c,x=0,z=0){
  b(x,y+.14,z,w+.41,.29,f+.42,c)
  b(x,y+.34,z,w-.35,.16,f-.38,gris)
  if(alta)for(const s of lados){
   b(x+s*(w*.5-.07),y+.52,z,.18,.58,f,c)
   b(x,y+.52,z+s*(f*.5-.07),w,.58,.18,c)
  }
 }
 function placa(t,x,y,z,w,oscura=false,serif=false){
  d.panel(x,y,z,0,w,w*.155,'bv-'+t,g=>{
   g.textAlign='center';g.textBaseline='middle'
   g.font=(serif?'bold 96px Georgia':'bold 93px Arial')
   g.fillStyle=oscura?'#e2dfd3':'#171b18'
   g.fillText(t,512,66,992)
  })
 }
 function jardin(x,z,l,h){
  b(x,.06,z,l,.52,1.39,0x7b835b)
  if(!alta)return
  for(let i=0;i<l;i++){
   d.esfera(x+i+.5-l*.5,.55,z,.72,.49+.12*cos(i),.68,i%2?0x638433:0x47702d)
   if(i%2)d.esfera(x+i+.45-l*.5,.88,z+.32,.16,.12,.17,0xd65848)
  }
  d.arbol(x,z,h,'palma')
 }
 function lobby(w,y,z,h,x=0){
  b(x,y+h*.5-.48,z-1.16,w,h+.96,2.22,noche)
  const n=Math.ceil(w/1.45)
  for(let i=0;i<n;i++){
   const u=x+w*((i+.5)/n-.5)
   b(u,y+h*.5,z,w/n-.057,h,.11,i===0||i===n-1?agua:0x395969)
   if(alta)b(u-w/(2*n),y+h*.5,z+.044,.053,h,.092,aluminio)
  }
  if(!alta)return
  b(x,y+h*.75,z+.08,w,.066,.086,aluminio)
  for(const s of lados)b(x+s*.175,y+1.24,z+.127,.049,.72,.071,cal)
 }
 function gradas(x,z,w,n){
  for(let i=0;i<n;i++)b(x,i*.15/2-.27,z-i*.36,w,.84+i*.15,.38,estuco)
  if(!alta)return
  for(const s of lados){
   const X=x+s*(w/2-.18)
   for(let i=0;i<n;i+=3)d.tronco(X,.57+.15*i,z-i*.36,.031,.031,.96,aluminio)
   d.viga(X,1.05,z,X,1.05+.15*n,z-.36*n,.043,aluminio)
  }
 }
 return {b,ventana,terraza,remate,placa,jardin,lobby,gradas,alta}
}
const fuentes={
 "balcones": "https://images.wasi.co/inmuebles/b_balcones_del_parque_apartament_1755468720-9139_3753.jpeg",
 "palmetto": "https://cdn2.infocasas.com.uy/repo/img/68d6b9f140775_infocdn__gr36522320250926100620jpeg.jpeg",
 "portobelo": "https://obycon.com/portfolio/portobelo/",
 "murano": "https://talentoinmobiliario.com/project/murano-etapa-2/",
 "allegro": "https://www.templadosa.com/portfolio_item/allegro/",
 "brizzo": "https://www-img-cc.s3.amazonaws.com/inmuebles/images/3520337/fb176186757314_plana.jpeg",
 "alameda": "https://caracoltv.brightspotcdn.com/dims4/default/c7d25b9/2147483647/strip/true/crop/1280x720%2B0%2B0/resize/1280x720%21/format/webp/quality/75/?url=https%3A%2F%2Fcaracol-brightspot.s3.us-west-2.amazonaws.com%2F88%2F22%2Fc14c1efb44d5b0d29aaa9cee2e75%2Fconjunto-con-fraudes-de-energia.jpg",
 "toledo": "https://cdn2.infocasas.com.uy/repo/img/69ae241c0ad8d_infocdn__gr71325920260308074324jpeg.jpeg",
 "reserva": "https://cdn2.infocasas.com.uy/repo/img/6aeb554f4acf6_infocdn__lpbe51nvdqp5qh8hyknb6kqn02l2ysv2srumqgifpng.png"
}
function visita(id,n,dir,residenciaPropia,p,cam,torres,edificio,porteria,solidos){
 const [u,v,k,h,elevacion]=cam,[x,z]=punto(p,u,v),[X,Z]=punto(p,k,h)
 return {id:'buena-'+id,n,dir,fuente:fuentes[id],residenciaPropia,x,z,a:atan2(X-x,z-Z),elevacion,
  radio:225,ocultar:torres.map(t=>t.slice(0,2)),solidos:solidos||[rect(p,0,-1.89,7.1,2.7)],alto:5,
  dibujar(d){
   for(const t of torres)edificio(d,t)
   porteria(d,p)
   d.orientar()
  }}
}

// Balcones del Parque. Ajuste conjunto de las dos fachadas y del patio en
// source/barranquilla/norte/balconesParque.md. El paño visto al fondo
// corresponde al testero +x y a la cara −z de la segunda torre.
const balUno=[-3142.7,-1544.8,-1.818,5.94],balDos=[-3133.8,-1607.4,-2.447,6.42]
const balCota=1.48,barroBal=0x9a4b38
function balTorres(d,t){
 const {b,ventana,remate,alta}=obra(d,t)
 const uno=t===balUno,H=64.47,f=t[3],z=f-1.3
 const crema=0xe2bb8a,alba=0xb95f46,barro=0x984934
 b(0,H/2-1,-.65,38.34,H+2,f+z,ladrillo)
 b(.44,H/2,-.75,4.02,H+3.47,f+z+.23,cobre)
 // Los rellanos tienen huecos de dos alturas con un retorno de ladrillo claro.
 b(.44,H/2,z+.165,3.59,H+.64,.51,crema)
 for(const s of lados){
  b(.44+s*1.81,H/2,z+.305,.15,H+.85,.46,alba)
  b(s*12.43,H/2,-f-.26,.72,H+1.05,.68,barro)
  b(s*4.77,H/2,-f-.28,.79,H+.85,.74,barro)
  b(s*19.28,H/2,2.69,.61,H+.69,1.59,barro)
 }
 // Veinte bandas de vivienda por encima del basamento. El nivel inferior
 // se levanta sobre el jardín en el cuerpo con el vestíbulo acristalado.
 const n=20,h=(H-(uno?6.71:3.67))/n
 for(let i=0;i<n;i++){
  const y=H-(n-i)*h
  ventana(.44,y+1.48,z+.421,2.15,2.64,tono(i,3))
  b(.44,y+1.52,z+.487,2.19,.12,.084,estuco)
  if(alta)d.perfiles(.44,y+1.48,z+.486,2.14,2.63,.057,3,false,aluminio)
  for(const s of lados){
   // Voladizo con peto lleno, remate de metal y puerta en sombra.
   const x=.42+s*8.62,ancha=s<0?-5.15:5.45
   ventana(x,y+1.29,z,3.13,2.49,tono(i+1,s),i<5)
   b(x,y,z+.63,3.35,.19,1.45,arena)
   b(x,y+.493,z+1.288,3.32,1.02,.155,crema)
   b(x,y+1.15,z+1.288,3.34,.094,.142,noche)
   ventana((s<0?-2.346:2.976),y+1.46,z,1.09,1.25,tono(i,s))
   ventana(ancha,y+1.46,z,2.21,1.67,tono(i,s+3))
   ventana(.44+s*15.28,y+1.46,z,1.24,1.65,tono(i+4,s))
   // Testero con dos hileras, una tercera retranqueada y un machón ciego.
   b(s*19.179,y+1.47,-.37,.119,1.58,1.49,tono(i+1,s))
   b(s*19.179,y+1.47,4.13,.119,1.61,1.16,tono(i+2,s))
   b(s*19.607,y+1.47,2.69,.089,1.54,1.18,tono(i+3,s))
   ventana(s*15.82,y+1.42,-f,3.62,1.28,tono(i+4,s))
   ventana(s*8.56,y+1.47,-f,5.62,1.77,tono(i+1,s))
   ventana(s*3.33,y+1.42,-f,1.06,1.35,tono(i+3,s))
   if(!alta)continue
   d.perfiles(ancha,y+1.46,z+.063,2.19,1.66,.045,3,false,aluminio)
   b(ancha,y+1.13,z+.069,2.22,.057,.056,aluminio)
   d.perfiles(s*8.56,y+1.47,-f-.06,5.61,1.76,.05,5,false,aluminio)
   b(s*19.228,y+1.35,-.37,.074,.081,1.5,aluminio)
   b(s*19.652,y+1.35,2.69,.047,.081,1.17,aluminio)
   for(const k of lados){
    b(x+k*1.582,y+.48,z+.638,.132,1.02,1.29,crema)
    b(x+k*1.582,y+1.123,z+.638,.087,.088,1.29,noche)
   }
  }
 }
 remate(H,38.34,2*f,0xa34e40)
 if(uno)balVestibulo(d,b)
}

function balVestibulo(d,b){
 const suelo=balCota,rojo=0xad573f,acero=0xcad0c8,hoja=0x4c712d
 // Basamento en L, con el lateral acristalado visto desde el sendero.
 b(-7.35,.42,10.15,23.7,2.09,11.5,rojo)
 b(11.85,.41,8.0,14.7,2.12,7.2,rojo)
 b(15.978,.454,11.612,5.87,.433,.071,0x1e2220)
 b(15.978,.71,11.641,5.92,.08,.122,barroBal)
 b(-.103,5.511,7.533,8.631,.619,6.084,rojo)
 b(-.052,4.761,7.294,8.091,.895,5.593,barroBal)
 for(const x of [-4.09,3.947])b(x,3.296,7.533,x<0?.79:.529,4.79,6.084,rojo)
 b(.005,4.321,10.146,7.358,.092,.193,acero)
 b(-.167,2.82,5.012,7.49,3.4,.23,0x53675b)
 b(-.13,1.44,7.47,7.39,.166,5.85,0xb2b59f)
 for(let j=0;j<4;j++){
  const u=[-2.376,-.5,.566,2.366][j],w=[2.61,1.084,.99,2.593][j]
  d.cristalClaro(u,2.89,10.146,w,2.76,.045,0x4d796e)
 }
 for(const x of [-.116,.239])d.tronco(x,2.6,10.25,.032,.032,.974,acero)
 // Patio bajo el vuelo a la izquierda. La cubierta metálica continúa en
 // dirección a la segunda torre, hasta donde la deja ver el muro.
 b(-11.66,1.873,11.59,14.68,.952,.21,rojo)
 b(-4.196,1.91,12.795,.206,1.018,5.123,rojo)
 b(-11.67,1.901,15.212,14.76,1.005,.211,rojo)
 b(-18.94,1.902,13.402,.221,.994,3.883,rojo)
 b(-11.72,3.439,9.218,14.84,.167,2.8,gris)
 b(-11.72,3.342,9.219,14.83,.069,2.8,noche)
 for(let k=0;k<4;k++)b(-5.185-k*4.31,2.382,9.844,.107,1.9,.108,gris)
 for(const x of [-16,-10,-6])b(x,2.411,4.69,2.47,1.93,.178,0x385559)
 for(let i=0;i<6;i++){
  const u=5.73+i*2.43
  d.cristalClaro(u,2.178,11.512,2.405,1.436,.049,0x62827d)
  b(u-1.212,2.167,11.514,.063,1.456,.051,0x364944)
 }
 b(11.85,2.91,11.514,14.71,.069,.079,0x2e4644)
 // El ángulo que aparece en la primera imagen queda despejado. En el otro
 // extremo la franja de césped sigue la curva del sendero del jardín.
 b(.092,1.686,15.792,8.694,.461,.246,rojo)
 b(4.327,1.705,13.692,.311,.468,4.307,rojo)
 for(let i=0;i<10;i++)d.esfera(-3.61+i*.82,1.977,15.73,.56,.318,.411,hoja)
 for(let i=0;i<11;i++)d.esfera(-18.167+i*1.224,2.089,11.128,.868,.37,.48,hoja)
 for(const [x,z,h] of [[8.67,12.48,2.31],[9.72,12.529,2.69],[10.62,12.312,2.27]]){
  d.tronco(x,h*.46,z,.097,.081,h*.92,0x987950)
  for(let i=0;i<6;i++)d.racimo(x,h*.82,z,.86,i*PI/3,hoja)
 }
 balSenda(d,b)
 if(!d.detalle)return
 // Junta del piso claro y la curva de gravilla delante del acceso.
 d.adoquin(-11.502,13.413,14.26,3.421,0xcfc1aa,suelo+.01)
 d.caja(.079,1.474,13.173,8.307,.049,5.333,0,0xaa9278,'lavado')
 for(let k=-2;k<=2;k++)for(let j=0;j<3;j++){
  const x=k*1.36-.09,z=11.131+j*1.31
  if((j===0&&Math.abs(k)===2)||(j===2&&k===2))continue
  b(x,1.493,z,1.346,.046,1.296,0xdcd7ca)
 }
 for(let i=0;i<24;i++){
  const x=.792+i*.761,z=i<5?15.58:11.026
  d.mata(x,suelo,z,.589+.171*cos(i),i,hoja)
 }
 b(-.2,2.857,5.423,5.824,2.792,.112,0x664b32)
 for(let j=0;j<32;j++)b(-2.944+j*.178,2.859,5.51,.104,2.74,.12,0x8d6843)
 for(const x of [-1.067,1.067]){
  b(x,2.873,10.168,.029,2.775,.057,0x384b47)
  for(const h of [2.167,3.043])b(x<0?-.116:.239,h,10.213,.055,.053,.087,acero)
 }
 d.panel(2.18,2.774,10.191,0,1.858,.526,'balcones-vidrio',g=>{
  g.font='italic 59px Georgia';g.textAlign='center';g.fillStyle='#e2ece5'
  g.fillText('Balcones',402,58,644)
  g.fillText('del Parque',606,118,765)
 })
}
function balSenda(d,b){
 const n=18
 for(let j=0;j<n;j++){
  const t=j/n,r=(j+1)/n
  const x=23-29*t,z=14.588+4.992*t-.752*sin(t*2*PI)
  const x1=23-29*r,z1=14.588+4.992*r-.752*sin(r*2*PI)
  const a=atan2(z1-z,x-x1),w=Math.hypot(x1-x,z1-z)
  b((x+x1)/2,.034,(z+z1)/2,w+.051,.073,1.41,0xd6d0bc,a)
  for(const s of lados){
   const u=(x+x1)/2+s*.87*sin(a),v=(z+z1)/2+s*.87*cos(a)
   b(u,.026,v,w+.082,.126,.112,arena,a)
   if(d.detalle)for(const k of lados)d.esfera(u+k*.414,.201,v-k*.414*sin(a),.54,.26,.258,s<0?0x6f8735:0x456b32)
  }
 }
}
function balAcceso(d,p){
 const {b,lobby,jardin,placa,alta}=obra(d,p)
 b(0,1.62,-2.1,8.3,4.23,3.15,ladrillo)
 lobby(6.81,.08,-.48,2.96)
 for(const s of lados){
  b(s*5.12,.59,-1.92,2.18,2.03,2.58,cobre)
  b(s*5.12,1.65,-1.92,2.22,.13,2.62,ladrillo)
  jardin(s*9.13,-2.41,5,6.55)
 }
 b(0,3.63,-2.83,9.3,.24,5.82,ladrillo)
 placa('Balcones del Parque',1.74,1.71,-.388,2.77,true,true)
 if(alta)for(const s of lados){
  b(s*3.49,1.5,-.38,.095,3.06,.096,aluminio)
  for(let j=0;j<5;j++)b(s*5.14,.15+j*.31,-.601,2.13,.049,.12,ladrillo)
 }
}
const balcones=visita('balcones','Balcones del Parque','Calle 99A #52-160',683336617,
 [-3164.8,-1572.9,-1.539],[0,13.4,6.24,-5,-.345],[balUno,balDos],balTorres,balAcceso)
balcones.solidos.push(
 rect(balUno,-7.35,10.15,23.7,11.5),rect(balUno,11.85,8,14.7,7.2),
 rect(balUno,-.103,7.533,8.631,6.084))
balcones.alto=5.83
balcones.altosSolidos=[5,2.41,2.95,5.83]
function vistaBal(vista,nombre,u,h,v,a,inclinacion,f){
 const [x,z]=punto(balUno,u,v)
 return {vista,nombre,origen:balUno.slice(0,2),ojo:[x,h,z],rumbo:a-balUno[2],inclinacion,
  campo:360/PI*Math.atan(208/f),encuadre:277.5/f}
}
balcones.perspectivas=[
 vistaBal('vestibulo','Vestíbulo de ladrillo',3.4702,balCota+1.7485,15.3689,-.82384,-.320065,206.4876),
 vistaBal('sendero','Jardín y testero',22.0681,1.9705,14.6021,-1.45167,-.24444,272.8654),
 vistaBal('cristal','Puertas de vidrio',1.084,balCota+1.65,15.103,0,.012,284)
]

// Palmetto. El retranqueo frente al retorno de la carrera 57 identifica
// la portería. Las dos torres están giradas unos 2,3 grados respecto a ella.
function palTorres(d,t){
 const {b,remate,ventana,terraza,alta}=obra(d,t)
 const H=57.6,tierra=0xaa8b70,marco=0xf0eee9,sombra=0x5b524b
 b(0,H*.5-1,-7.56,33.34,H+2,11.08,estuco)
 b(-1,H*.5-1,5.39,16.39,H+2,14.95,cal)
 b(-1,H*.5-.54,12.91,9.24,H+1.95,.79,tierra)
 for(const s of lados){
  b(-1+4.51*s,H*.5,13.27,.41,H+1.42,1.12,arena)
  b(15.16*s,H*.5,-2.13,2.68,H+1.4,.87,arena)
  b(-1+s*8.19,H*.5,3.03,.28,H+1.24,3.33,0x9b907f)
 }
 for(let i=0;i<18;i++){
  const y=3.54+i*3
  // Dos ventanas dobles retranqueadas. El montante claro del centro
  // tiene más ancho que las uniones entre las hojas de cada pareja.
  b(-1,y+1.337,13.34,8.27,1.643,.112,sombra)
  for(const s of lados){
   const x=-1+s*6.54,u=-1+s*2.136
   b(u,y+1.33,13.412,3.407,1.33,.066,tono(i+2,s))
   b(u,y+1.323,13.469,.077,1.371,.097,aluminio)
   ventana(x,y+1.17,12.9,3.62,2.34,tono(i,s+3))
   if(s===t[3])terraza(x,y,12.9,3.73,1.62,cal,0x536e76)
   ventana(s*11.27,y+1.4,-2.01,3.39,1.64,tono(i+3,s))
   ventana(s*8.49,y+1.38,-13.15,13.52,1.73,tono(i+4,s))
   b(-1+s*8.195,y+1.38,8.2,.11,1.84,5.8,tono(i,s))
   if(alta){
    b(s*16.67,y+1.38,-8.3,.12,1.64,6.92,tono(i,s+7))
    if(s===t[3])b(x,y,13.4,3.86,.44,2.24,cal)
    else {
     b(x,y+1.18,13.005,.14,2.34,.121,cal)
     b(x,y+1.157,13.021,3.627,.064,.083,aluminio)
    }
   }
  }
  b(-1,y+1.341,13.465,.77,1.64,.121,marco)
  if(alta){
   b(-1,y+.55,13.42,8.38,.081,.294,0xc29d7f)
   b(-1,y+2.176,13.441,8.38,.106,.234,0x82674f)
   for(const s of lados)b(-1+4.512*s,y+.015,13.854,.48,.094,.083,basalto)
  }
  // Logia secundaria entre cada testero y el ala posterior.
  const j=-t[3],u=-1+j*10.277
  terraza(u,y,.001,3.65,1.15,cal,0x779197)
  b(u,y+1.2,-1.93,3.73,2.41,.193,tono(i+2,j))
  b(u,y,-.943,3.729,.231,2.11,cal)
  if(alta)b(u,y+.142,1.121,3.774,.441,.143,cal)
 }
 b(-1+t[3]*6.54,H-.046,13.527,3.953,.319,1.778,marco)
 b(-1-t[3]*12.174,H*.5,-.378,.73,H+1.024,3.341,cal)
 // Paño junto a la terraza, dintel blanco y zócalo oscuro.
 b(-1,1.49,13.4,8.255,3.4,.176,0x293d46)
 b(-1,3.372,13.53,8.61,.457,.37,marco)
 if(alta){
  d.perfiles(-1,1.76,13.54,8.141,3.034,.118,5,false,0x202c32)
  b(-1,1.697,13.53,8.32,.107,.167,0x202c32)
  b(-1,3.492,13.762,8.306,.157,.12,marco)
 }
 remate(H,33.34,11.08,estuco,0,-7.55)
 remate(H,16.41,15,cal,-1,5.43)
 b(-1,H+1.14,-3,7.51,2.24,8.3,arena)
}
function palAcceso(d,p){
 const {b,jardin,lobby,placa,alta}=obra(d,p)
 const roca=0x5d554e,marron=0xbb9976
 b(0,1.48,-3.84,20.34,5.05,3.72,0x423c35)
 lobby(7.16,0,-1.824,3.49,-.65)
 b(-7.08,1.52,-1.496,6.094,4.507,2.249,roca)
 b(7.436,1.42,-1.658,5.44,4.312,2.029,roca)
 b(0,3.778,-3.587,20.45,.463,3.49,cal)
 b(0,3.833,-.213,20.454,.227,.428,cal)
 for(const s of lados)b(s*8.557,3.763,-1.087,3.31,.441,1.699,cal)
 b(0,3.518,-.229,20.486,.399,.526,roca)
 // Ventanas del segundo cuerpo en sombra bajo el borde de ladrillo.
 b(2.038,4.769,-3.874,11.796,1.682,3.48,cal)
 b(2.038,5.366,-3.852,12.194,.676,3.818,marron)
 for(const s of [-1,0,1])b(2.041+3.674*s,4.478,-2.094,2.741,.911,.171,0x4e4d4a)
 for(const x of [-.023,4.53])d.tronco(x,1.619,-.59,.303,.303,4.086,cal)
 for(const s of lados){
  jardin(s*10.862,-1.67,3.68,5.73)
  if(alta)d.perfiles(s*11.216,1.092,-.176,4.052,2.35,.081,22,false,basalto)
 }
 placa('PALMETTO',-5.66,1.884,-.204,2.55,true,true)
 placa('T O W E R S',-5.66,1.617,-.204,1.732,true)
 if(!alta)return
 for(let i=0;i<22;i++){
  b(-6.475+i*.627,3.369,-1.073,.137,.219,1.552,cal)
  b(-7.083,.116+i*.146,-.338,6.063,.047,.151,i%2?0x70665d:0x514840)
  b(7.467,.119+i*.144,-.612,5.32,.057,.132,i%3?0x635c53:0x4e4740)
 }
 for(const s of lados){
  b(2.047+s*5.942,4.62,-2.064,.317,1.256,.364,marron)
  d.viga(-5.66,2.595,-.19,-5.66+s*.316,2.369,-.19,.029,estuco)
  d.viga(-5.66,2.927,-.19,-5.66+s*.102,2.863,-.19,.045,estuco)
 }
 // Celosía corta junto a la columna derecha.
 for(let i=0;i<9;i++)b(5.985,.208+i*.156,-.172,2.194,.093,.135,arena)
 for(const s of lados)b(5.985+s*.978,.746,-.268,.09,1.49,.082,arena)
 b(-.61,1.943,-1.698,7.184,.08,.081,0x242521)
}
const pPal=[-2886,-1902.9,-.42902941]
const palmetto=visita('palmetto','Palmetto Towers','Carrera 57 #99-60',521570725,
 pPal,[-4.46,14.52,-6.12,-2.03,-.132],
 [[-2892.4,-1955.8,-.47,-1],[-2839.5,-1928,-.47,1]],palTorres,palAcceso,
 [rect(pPal,0,-3.78,20.4,3.88),rect(pPal,-7.08,-1.12,6.16,1.58),rect(pPal,7.42,-1.21,5.49,1.27)])
portales[521570725]={x:pPal[0],z:pPal[1],ancho:20.68}
instalarPiscinaPalmetto(palmetto)

// Portobelo. La cara larga de las alas queda paralela a la carrera,
// con un puente de circulación retranqueado en el centro de cada H.
function porTorres(d,t){
 const {b,ventana,terraza,remate,alta}=obra(d,t)
 const w=t[3],H=51.3
 b(0,H*.5-1,0,10.3,H+2,12.9,gris)
 for(const s of lados){
  b(0,H*.5-1,s*9.76,w,H+2,9.61,estuco)
  b(-1,H*.5,s*14.59,2.47,H+1.07,.87,basalto)
  b(0,H*.5,s*14.39,17.03,H+.23,.61,0x847d72)
  for(const r of lados){
   b(10.46*r,H*.5,s*14.74,3.8,H+.41,.67,arena)
   b(8.72*r,H*.5,s*15.02,.74,H+1.11,1.54,cal)
  }
  for(let i=0;i<16;i++){
   const y=3.19+i*3
   for(const r of lados){
    ventana(r*4.62,y+1.29,s*14.73,6.26,2.45,tono(i,r+s))
    terraza(r*4.64,y,s*14.72,6.72,1.51,gris,0x4d6368)
    ventana(r*(w/2-2.11),y+1.44,s*14.6,2.52,1.61,tono(i+2,r),i<5)
    if(alta){
     ventana(r*10.36,y+1.36,s*15.1,1.37,1.42,tono(i+1,r))
    }
   }
  }
  // El testero que asoma tras la entrada muestra un vano separado
  // del balcón corto. Se repite por simetría en los otros testeros.
  for(const r of lados){
   const x=r*w/2
   for(let i=0;i<16;i++){
    const y=3.19+i*3
    b(x,y+1.53,s*12.4,.11,1.72,1.54,tono(i+3,r))
    b(x,y+1.32,s*6.94,.11,2.54,2.43,tono(i+1,s))
    b(x+.616*r,y,s*7.69,1.39,.202,3.312,cal)
    b(x+1.239*r,y+.577,s*7.69,.095,1.029,3.26,0x617b84)
    if(!alta)continue
    b(x+.65*r,y+.584,s*9.286,1.33,1.04,.155,estuco)
    b(x+1.274*r,y+1.136,s*7.69,.11,.07,3.31,aluminio)
    b(x+.077*r,y+1.535,s*12.52,.071,1.742,.059,cal)
    if(i<8){
     b(x+.114*r,y+.617,s*12.4,.292,.086,1.78,cal)
     b(x+.07*r,y+1.335,s*6.74,.071,2.605,.081,cal)
    }
   }
  }
  remate(H,w,9.6,estuco,0,s*9.76)
 }
 b(0,H+.53,0,9.56,2.34,8.33,gris)
}
// El eje del acceso pasa entre las dos columnas. La cota de las
// gradas se toma en el borde alto de la acera, en pendiente.
function porAcceso(d,p){
 const {b,alta}=obra(d,p)
 const piedra=0xc7b9a7,acero=0x969894,blanco=0xf0e8df,marfil=0xe9e1d8
 const V=.19,h=4.33+V,m=1.65+V
 const bar=(x,y,z,u,v,w,r=.026)=>d.viga(x,y,z,u,v,w,r,acero)
 // El vestíbulo se eleva por detrás de la visera, con aletas
 // blancas y un acceso de vehículos separado a la izquierda.
 b(.42,2.87,-10.12,15.36,8.04,1.3,marfil)
 b(.42,m-.98,-6.53,15.36,1.96,6.48,piedra)
 b(.42,6.864,-7.83,15.36,1.044,3.54,blanco)
 for(const x of [-6.99,7.836])b(x,3.27,-7.82,.53,8.23,3.52,blanco)
 b(.42,4.07,-9.36,14.29,4.55,.16,0x484540)
 b(-11.25,3.79,-7.38,8.04,.57,5.35,0xcbbcac)
 b(-15.04,1.38,-7.42,.47,4.48,5.16,marfil)
 b(-11.213,1.31,-10.03,7.31,4.37,.36,noche)
 b(-11.14,.99,-5.61,6.88,.051,.067,0xd7d4c9)
 b(-14.035,.925,-5.61,1.08,.063,.072,0xc33b29)
 // Paños con reflejos y un fondo retranqueado. El pasillo y el
 // mobiliario detrás de los vidrios son estimaciones.
 for(let i=0;i<10;i++){
  const x=.42+(i-4.5)*1.427
  if(alta)d.cristalClaro(x,m+2.245,-6.571,1.392,4.49,.036,i%3?0x738489:0x54717a)
  else b(x,m+2.245,-6.571,1.397,4.49,.034,i%3?0x526066:0x55696f)
  b(x-.713,m+2.25,-6.52,.05,4.51,.101,acero)
 }
 for(const y of [2.83,3,4.39])b(.42,y,-6.516,14.298,.057,.105,acero)
 b(0,h+.299,-2.05,7.44,.598,12.9,cal)
 d.cieloRaso(0,h+.03,-2.05,7.38,.067,12.81,0xc7b9a7)
 for(const x of [-3.132,3.132])d.tronco(x,h/2-.11,-2.959,.241,.241,h+.22,0xc0af9e)
 for(const x of [-6.194,6.83])d.tronco(x,m+2.251,-6.26,.194,.194,4.502,marfil)
 for(let i=0;i<10;i++){
  const y=V+.165*(i+1)
  b(-1.09,y*.5-.28,-.178-i*.33,7.54,y+.56,.355,i%2?0xcfc2b1:0xccc0af)
  if(alta)b(-1.09,y-.036,-.009-i*.33,7.54,.071,.05,0xe4dacc)
 }
 // Placa al pie de la jardinera y muro lateral de contención.
 b(4.781,1.014,-2.572,3.206,1.768,2.2,0xbda38c)
 b(4.754,.23,-1.16,3.828,.533,.701,marfil)
 b(4.736,.494,-1.14,3.528,.035,.483,0x64574a)
 b(2.927,.723,-2.22,.475,2.26,2.46,blanco)
 b(8.569,.581,-4.695,4.188,2.49,3.259,marfil)
 d.cristalClaro(8.569,m+.631,-3.105,4.177,1.29,.049,0x7d8d93)
 bar(6.48,m+1.29,-3.105,10.658,m+1.29,-3.105,.034)
 for(const [t,y,w] of [['PORTOBELO',1.585,2.54],['Calle 99 No. 58 - 99',1.237,2.521]]){
  d.panel(4.781,y,-1.443,0,w,w*.153,'por99-'+t,g=>{
   g.textAlign='center';g.textBaseline='middle'
   g.fillStyle='#151519';g.font=t==='PORTOBELO'?'900 126px Arial':'bold 96px Arial';g.fillText(t,512,68,988)
  })
 }
 // Dos franjas de plantas bajas con baldosa entre ellas. Se dejan
 // libres la calzada, el paso a las puertas y el acceso vehicular.
 b(.97,-.404,1.44,14.86,1.015,3.97,piedra)
 d.adoquin(-1.125,1.26,8.34,2.54,0xb8b1a6,V-.03)
 for(const z of [4.08,5.13]){
  b(-2.79,-.38,z,11,.794,.604,0x958e70)
  if(alta)for(let i=0;i<32;i++)d.mata(-8.13+i*.344,.021,z,.31+.066*cos(i*1.2),2.43*i,i%2?0x5e752e:0x41602a)
  else for(let i=0;i<9;i++)d.esfera(-7.735+i*1.21,.137,z,.764,.13+.032*cos(i),.365,0x41602a)
 }
 if(!alta)return
 for(const x of [-4.81,.13,2.63]){
  bar(x,V+.942,0,x,m+.942,-3.3,.032)
  for(const i of [0,3,6,9]){
   const y=V+.165*i
   bar(x,y,-.33*i,x,y+.944,-.33*i,.023)
  }
  bar(x,m+.942,-3.3,x,m+.942,-5.311)
 }
 for(const x of [-2.03,.46,3.01])for(const z of [3.135,-.09,-3.45])
  d.bajoMarquesina(x,h-.016,z,1.106,.031,.134,0xe8e4ce)
 for(let i=0;i<12;i++)b(5.77,5.28+i*.089,-6.17,3.51,.041,.178,acero)
 for(const x of [-2.4,.42,3.31]){
  d.tronco(x,5.406,-7.15,.02,.02,1.78,basalto)
  d.racimo(x,4.211,-7.15,.31,0,0xf3dfbc)
 }
 for(const x of [1.674,2.021])bar(x,m+1.04,-6.399,x,m+1.735,-6.399)
 for(const x of [-4.22,4.888]){
  b(x,2.213,-8.247,2.039,.664,.839,0x826c53)
  b(x,2.679,-8.247,2.128,.267,.839,0xe4d6bf)
 }
 for(let i=0;i<22;i++)d.mata(3.019+.161*i,.496,-1.131+.098*cos(i),.29+.095*cos(i*1.91),i*2.471,i%3?0x899443:0x48622d)
 for(const x of [7.927,9.514]){
  b(x,.807,-3.051,.196,.518,.047,0xb4aca4)
  b(x,1.027,-3.04,.206,.112,.056,0x5c5654)
 }
}
const pPor=[-2772.08778,-2028.95226,1.106]
const portobelo=visita('portobelo','Portobelo','Calle 99 #58-99',696277616,pPor,[2.79,13.34,1.63,-1.9,-.045],
 [[-2782.2,-2064.8,-.432,33],[-2833.1,-2083.7,-.414,36.4],[-2886.5,-2101.5,-.494,35.6]],
 porTorres,porAcceso,[rect(pPor,.42,-8.42,15.36,4.72),rect(pPor,4.781,-2.57,3.21,2.2),rect(pPor,8.57,-4.69,4.19,3.26),rect(pPor,-15.04,-7.42,.47,5.16),rect(pPor,-11.213,-10.03,7.31,.36)])
portobelo.alto=7.39
portobelo.altosSolidos=[7.39,1.898,1.826,4.075,4.075]
portobelo.alcance='Entrada peatonal, placa y dos torres desde la 99. Ubicación longitudinal aproximada. Los accesos de las otras dos torres están pendientes de foto.'
portobelo.perspectivas=[
 {vista:'escalinata',nombre:'Portobelo desde la calle 99',origen:pPor.slice(0,2),ojo:[punto(pPor,3.0551,15.3388)[0],1.668,punto(pPor,3.0551,15.3388)[1]],rumbo:-1.188613,inclinacion:-.071149,alabeo:-.017942,campo:360/PI*Math.atan(375/949.7791),encuadre:500/949.7791},
 {vista:'letras',nombre:'Jardinera y placa',origen:pPor.slice(0,2),ojo:[punto(pPor,4.89,5.9)[0],1.73,punto(pPor,4.89,5.9)[1]],rumbo:-1.121,inclinacion:.05,alabeo:0,campo:64,encuadre:.263}
]

// El centro de la tercera planta cae en el patio. El ancla queda en su puente.
portobelo.ocultar[2]=[-2882,-2099]

// Las dos L de Allegro tienen los quiebres enfrentados. Las dos aristas
// largas de una misma torre tampoco son perfectamente paralelas.
const huellasAllegro={
 682888722:[[-20.7,-8.7],[-20,10.1],[20.7,8.7],[20.3,-0.3],[14.8,-0.1],[14.5,-10]],
 682888721:[[-20.1,-5.1],[-22.8,3.1],[16.3,15],[22.4,-2.2],[-10.4,-14.1],[-14.5,-4]]
}
function aleArista(d,t,i){
 const p=huellasAllegro[t[2]],[u,v]=p[i],[w,h]=p[(i+1)%p.length]
 const a=atan2(v-h,w-u),x=(u+w)*.5,z=(v+h)*.5
 d.orientar(t[0],t[1],a)
 return [x*cos(a)-z*sin(a),x*sin(a)+z*cos(a),Math.hypot(h-v,w-u),a]
}

// Ángulo interior en ladrillo de la foto de Templado. Cada cara de la
// escuadra sigue su arista, incluidas las ranuras de la esquina corta.
function aleQuiebre(d,t,s,i,H){
 const [x,z,l]=aleArista(d,t,i)
 const corto=l<6,capas=corto?2:1
 d.caja(x,H*.5,z+.06,l,H+.11,.148,0,i===4?0xb0644d:0xb86b52)
 d.caja(x,H+.135,z,l+.045,.29,.489,0,cobre)
 if(i===(s===1?2:0))return
 for(let j=0;j<18;j++){
  const y=5.012+j*3.04
  for(let k=0;k<capas;k++){
   const u=x-s*(corto?(k?-1:1)*l*.279:i===4?l*.363:.061)
   const an=i===4?1.046:corto?1.517:1.752,h=k||i===4?.566:1.31
   d.caja(u,y,z+.149,an,h,.117,0,tono(j,k+i))
   if(d.detalle)d.planta('allegro-ventana-'+an+'-'+h,u,y,z+.21,0,1,b=>{
    b(0,.004,.008,.058,h+.003,.062,aluminio)
    b(0,-h*.5-.041,-.025,an+.122,.081,.214,0x815749)
   })
  }
 }
}

// Fondo de la aérea de la 99C. En los cuerpos de 35 m se distingue un
// hueco central entre paños blancos y dos fajas laterales más cortas.
function aleParque(d,t,s,H){
 const [x,z,l]=aleArista(d,t,s===1?5:3)
 const b=(u,y,v,w,h,f,c)=>d.caja(x+s*u,y,z+v,w,h,f,0,c)
 b(0,H*.5,.043,l,H,.144,0xb3684d)
 b(-1.694,30.97,.163,17.623,55.01,.192,0x968f87)
 for(const u of [-11.067,7.628])b(u,31.068,.812,1.163,55.55,1.86,cal)
 b(13.328,31.029,.572,.386,55.41,1.213,cal)
 b(-16.472,31.046,.552,.491,55.21,1.223,cal)
 b(-1.716,H+.128,.621,19.832,.367,2.34,cal)
 b(-1.664,1.247,.042,17.774,4.09,.336,noche)
 b(-1.664,3.273,.716,18.561,.251,1.799,gris)
 for(let i=0;i<18;i++){
  const y=3.52+i*3.04
  b(-1.725,y+1.404,.278,17.455,2.622,.158,tono(i,2))
  b(-1.722,y+.847,1.612,17.478,.896,.084,0x718b8d)
  b(10.62,y+1.562,.128,4.496,1.861,.137,tono(i,1))
  b(-13.978,y+1.53,.133,4.257,1.884,.137,tono(i,3))
  b(7.641,y+1.48,1.749,.699,.454,.137,tono(i,5))
  d.planta('allegro-parque-'+s,x,y,z,0,1,c=>{
   const f=(u,y,v,w,h,l,r)=>c(s*u,y,v,w,h,l,r)
   f(-1.72,.192,.842,17.759,.43,1.844,cal)
   f(-1.721,1.311,1.625,17.521,.075,.127,aluminio)
   f(-13.938,.286,.617,4.496,.568,1.274,cal)
   f(10.619,.297,.603,5.046,.592,1.253,cal)
   if(!d.detalle)return
   for(let j=-5;j<=5;j++){
    const u=-1.718+j*1.514
    f(u,1.553,.389,.063,2.368,.071,aluminio)
    f(u,.842,1.669,.041,.852,.063,noche)
   }
   for(const u of [-13.976,10.62]){
    for(const k of lados)f(u+k*.727,1.543,.214,.067,1.976,.074,aluminio)
    f(u,2.56,.149,4.581,.113,.331,estuco)
   }
   f(7.648,1.481,1.831,.039,.445,.056,aluminio)
  })
 }
}

function aleTorres(d,t){
 const H=58.47,p=huellasAllegro[t[2]],s=t[2]===682888722?1:-1
 d.orientar(t[0],t[1])
 d.superficie(0,0,0,'Allegro · '+t[2],T=>{
  const planta=new T.Shape()
  p.forEach(([x,z],i)=>i?planta.lineTo(x,-z):planta.moveTo(x,-z))
  planta.closePath()
  const g=new T.ExtrudeGeometry(planta,{depth:H+2,bevelEnabled:false})
  return {geometria:g.rotateX(-PI/2).translate(0,-2,0),ladrillo:true}
 },0xb36a54)
 aleParque(d,t,s,H)
 for(const i of [0,2,4,s===1?3:5])aleQuiebre(d,t,s,i,H)
 const [m,f,w,a]=aleArista(d,t,1)
 const {b,ventana,terraza,remate,alta}=obra(d,[t[0],t[1],a])
 b(m-w*.38,H/2,f-.15,w*.24,H+1.93,1.03,ladrillo)
 b(m+.11*w,H/2,f-.42,.72*w,H,1.51,cal)
 for(const x of [-.259,-.105,.472])b(m+x*w,H/2,f+.76,.65,H+1.06,1.72,cal)
 for(let i=0;i<18;i++){
  const y=3.52+i*3.04
  ventana(m-.38*w,y+1.54,f+.41,1.58,1.36,tono(i,0))
  for(const [x,a] of [[-.18,.127],[.181,.536]]){
   ventana(m+w*x,y+1.14,f+.35,w*a,2.34,tono(i,x<0?3:4))
   terraza(m+w*x,y,f+.33,w*a,1.56,cal,0x688185)
   b(m+w*x,y+.15,f+1.86,w*a,.53,.19,cal)
  }
  if(alta)for(let j=0;j<4;j++)b(m-1+j*4.63,y+1.37,f+.42,.126,2.46,.13,aluminio)
 }
 const l=s===1?9.031:8.444
 remate(H,w,l,cal,m,f-l/2)
 b(0,H+1.22,-.98,8.59,2.46,6.76,ladrillo)
}
function aleAcceso(d,p){
 const {b,lobby,placa,jardin,alta}=obra(d,p)
 b(1.33,1.66,-2.93,12,4.14,4,ladrillo)
 lobby(7.27,.07,-.92,3.29)
 b(.12,3.55,-2.3,11.45,.4,4.71,cal)
 b(5.61,1.4,-.89,3.68,3.36,.24,0xa55b42)
 placa('ALLEGRO',5.59,1.95,-.736,3.36,true,true)
 for(const s of lados){
  jardin(s*9.64,-3.3,4.5,6.8)
  if(alta)for(let i=0;i<7;i++)b(s*((s>0?7.61:4.47)+.216*i),1.32,-.3,.091,3.08,.21,cal)
 }
}
const allegro=visita('allegro','Edificio Allegro','Carrera 57 #99-196',1270139178,
 [-3010.2,-1957.6,-.5166],[-1,14.4,4,-6,-.392],
 [[-2992.4,-1982.7,682888722],[-2946.3,-1977.1,682888721]],aleTorres,aleAcceso)
allegro.perspectivas=[
 {vista:'parque',nombre:'Dos fachadas hacia la calle 99C',origen:allegro.ocultar[0],
  ojo:[-3012.462,32.89,-2076.01],rumbo:2.789,inclinacion:.054,campo:53,encuadre:.669},
 {vista:'angulo',nombre:'Quiebre del ladrillo',origen:allegro.ocultar[0],
  ojo:[-2962,3.38,-2005.4],rumbo:-2.442,inclinacion:-.619,campo:71.5,encuadre:.478}
]

// Murano. Dos barras de la L tienen una arista en común en la cartografía.
// Mantener el zócalo independiente de las tres torres.
function murTorres(d,t){
 const {b,ventana,terraza,remate,alta}=obra(d,t)
 const H=53.17,w=t[3],f=t[4],l=w/2
 b(0,H/2-1,0,w,H+2,2*f,0xcfb696)
 for(const s of lados){
  b(s*(l-3.17),H/2,f,6.34,H+.4,.68,0xbca080)
  b(s*(l-1.41),H/2,f+.38,1.31,H+1.39,.75,0x7e766c)
  b(s*l,H/2,f*.52,.39,H+.5,2.18,0xb39b7a)
  b(s*(l-.43),H/2,f+.415,.64,H+.52,.83,cal)
  for(let i=0;i<16;i++){
   const y=4.4+i*3.04
   ventana(s*(l-4.08),y+1.43,f+.4,2.83,1.44,tono(i,s),i<7)
   ventana(s*l/2,y+1.4,-f,l-2.91,1.69,tono(i,s+2))
   b(s*l,y+1.37,-.19,.158,1.42,2.63,tono(i,s))
   if(alta)b(s*l,y+1.49,-f*.71,.15,1.28,1.24,tono(i,s+4))
  }
 }
 for(let i=0;i<16;i++){
  const y=4.4+i*3.04
  const n=w>40?4:2,m=(w-12.7)/n
  for(let j=0;j<n;j++){
   const x=(j-(n-1)/2)*m
   ventana(x,y+1.31,f,m-.66,2.42,tono(i,j))
   terraza(x,y,f,m-.63,1.14,0xc9b090,0x5d807c)
   b(x,y+.36,f+1.11,m-.61,.62,.11,arena)
   if(i===0&&j)b(x-m*.5,H*.5+1.91,f+.42,.62,H-3.23,1.59,0xa29685)
  }
 }
 b(0,1.27,f, w,4.89,.81,basalto)
 b(0,4.05,f,w+.63,.43,2.83,estuco)
 b(0,4.61,f+1.28,w+.51,.67,.11,0x487d7f)
 if(alta)for(let i=-14;i<=14;i++)b(i*.245,1.7,f+.65,.086,3.44,.255,0x85604e)
 remate(H,w,2*f,0xc8b196)
}
function murAcceso(d,p){
 const {b,lobby,placa,jardin,alta}=obra(d,p)
 b(0,1.37,-3.38,15.06,3.93,4.05,0x8d8071)
 lobby(8.2,.07,-1.31,3.1)
 b(.33,3.17,-1.99,15.96,.31,3.7,estuco)
 placa('MURANO',0,3.26,-.094,5.63)
 for(const s of lados){
  jardin(9.38*s,-2.66,3,5.8)
  if(alta)for(let i=0;i<12;i++)b(s*(4.44+i*.23),1.61,-1.16,.097,3.07,.29,arena)
 }
}
const murano=visita('murano','Murano','Carrera 58 #99-46',696277617,
 [-2827,-1958,-.476],[-12,11,0,-7,-.363],
 [[-2891.8,-2007.8,-.466,32.53,5.88],[-2839.79,-1985.31,-.46,57.88,9.97],[-2808.23,-1999.24,1.11,32.76,6.78]],murTorres,murAcceso)
// La pieza de la L se sustituye una sola vez.
murano.ocultar.pop()

// Brizo. La marquesina tiene dos lucernarios abiertos con lamas.
// Las esquinas naranjas enmarcan la sucesión de balcones blancos.
// El balcón es una referencia visual del conjunto. La fotografía no
// identifica la unidad. Se conserva el ritmo del resto de la fachada.
function balconBrizo(d,b,y){
 const marfil=0xe4dfd8,antracita=0x282934,cojin=0x494555
 // Losa y murete opaco con pasamanos redondo y paño transparente.
 b(-3.06,y,-11.262,9.06,.245,1.539,cal)
 b(-3.06,y+.378,-11.94,9.024,.592,.147,marfil)
 b(-3.06,y+.68,-11.931,9.046,.043,.169,aluminio)
 d.cristalClaro(-3.06,y+.922,-11.942,9.008,.473,.033,0x9fb5c1)
 b(-3.06,y+1.178,-11.941,9.051,.042,.056,aluminio)
 if(!d.detalle)return
 d.viga(-7.537,y+1.18,-11.938,1.408,y+1.18,-11.938,.03,aluminio)
 b(-3.173,y+1.463,-11.246,.09,2.918,1.385,marfil)
 b(-3.227,y+1.468,-11.92,.086,2.918,.087,aluminio)
 b(-3.361,y+1.458,-10.665,.085,2.812,.079,aluminio)
 b(-3.352,y+.139,-11.277,.117,.029,1.199,arena)
 d.cieloRaso(-5.443,y+2.869,-11.302,4.275,.057,1.316,marfil)
 for(let i=0;i<7;i++)for(let j=0;j<2;j++)
  b(-3.638-i*.594,y+.126,-11.042-j*.551,.589,.017,.545,0xd0c8be)
 // Dos butacas de respaldo curvo con cojines y una mesa redonda.
 for(const [x,a] of [[-3.868,-.47],[-4.965,.29]]){
  const z=-11.169,r=.316
  d.tronco(x,y+.388,z,.293,.281,.397,antracita)
  d.tronco(x,y+.586,z,.295,.295,.069,cojin)
  for(let j=0;j<=12;j++){
   const t=a+(j-6)*.287,u=x+sin(t)*r,v=z+cos(t)*r
   const al=.487-.194*(Math.abs(j-6)/6)**2
   b(u,y+.538+al/2,v,.115,al,.059,antracita,t)
   d.viga(u,y+.578,v,u+.017*sin(t),y+.545+al,v+.017*cos(t),.013,0x524d52)
  }
  b(x,y+.662,z,.307,.047,.29,x< -4?0x705f6f:0x746b86,a)
 }
 d.tronco(-4.406,y+.393,-11.54,.188,.171,.462,antracita)
 d.tronco(-4.406,y+.632,-11.54,.246,.246,.058,0x5c514a)
 d.tronco(-4.406,y+.667,-11.54,.226,.226,.017,0x7a8991)
 // Asador esférico junto al borde izquierdo.
 const x=-5.926,z=-11.592
 for(let i=0;i<3;i++){
  const a=i*2*PI/3
  d.viga(x+.241*sin(a),y+.154,z+.241*cos(a),x+.128*sin(a),y+.648,z+.128*cos(a),.018,aluminio)
 }
 d.esfera(x,y+.762,z,.267,.219,.267,antracita)
 d.tronco(x,y+.76,z,.269,.269,.042,0x151720)
 b(x,y+1.006,z,.171,.037,.049,noche)
 for(const r of lados)b(x+r*.061,y+.97,z,.019,.076,.024,noche)
}

// Desde la 98 la hoja exterior del lado izquierdo retrocede 2,6 m.
// Los dos tramos no tienen la misma profundidad. En el costado opuesto
// la hoja interior se adelanta, como ocurre en el frente de la 99.
function testero98(b,alta){
 const arcilla=0xcd7953,rojo=0xba6949,canto=0xe6d8c2
 b(-12.633,24.31,-8.57,.334,52.62,3.873,rojo)
 b(-12.69,24.48,-10.403,.234,52.96,.266,canto)
 b(-14.111,24.31,-4.575,3.298,52.62,3.998,arcilla)
 b(-15.488,24.31,8.83,.604,52.62,3.38,rojo)
 b(-16.118,24.31,5.014,2.144,52.62,4.212,arcilla)
 // Ranuras verticales en las vueltas de ladrillo, con tramos
 // oscuros entre los cantos cortos de los forjados.
 b(-14.218,25.11,-6.596,2.774,49.66,.063,0x473a34)
 b(-16.448,25.11,7.137,1.29,49.66,.097,0x483931)
 b(-4.827,27.52,0,3.706,46.6,5.6,0x81796f)
 for(const s of lados)b(-10.416,25.048,s*2.914,9.728,49.92,.129,0x9e9181)
 // Ocho travesaños visibles en la ranura. Los dos de abajo quedan
 // a una planta, los siguientes cada dos plantas.
 for(const i of [0,1,3,5,7,9,11,13])b(-7.912,5.73+3.04*i,0,.576,.436,5.94,0xd0c7b6)
 for(let i=0;i<15;i++){
  const y=4.42+3.04*i
  b(-14.199,y,-6.658,2.802,.436,.086,canto)
  b(-16.462,y,7.197,1.327,.448,.074,canto)
  for(const s of lados){
   b(-12.02,y+2.09,s*2.84,1.98,.432,.089,0x454441)
   if(!alta)continue
   b(-9.399,y+2.09,s*2.84,1.92,.432,.089,0x534e48)
   b(-7.445,y+2.09,s*2.84,.94,.432,.089,0x4c473f)
  }
  if(!alta)continue
  b(-14.383,y+1.427,-6.663,.091,2.631,.133,aluminio)
  b(-16.373,y+1.428,7.191,.084,2.653,.127,aluminio)
 }
}
function briTorres(d,t){
 const {b,ventana,terraza,remate,alta}=obra(d,t)
 const H=50.17,calle98=t[2]<PI
 if(calle98)testero98(b,alta)
 // Dos testeros se ven completos desde la otra acera de la calle 99.
 // Se conserva la ranura vertical entre las alas. En el extremo junto
 // a la reja la segunda hoja de arcilla sobresale de la primera.
 const ciego=s=>t[2]>PI&&s===-1||t[2]===2.84&&s===1
 for(const s of lados)if(ciego(s)){
  b(14.832,24.815,s*6.737,1.921,51.648,7.62,0xce8058)
  b(16.395,24.815,s*4.836,2.179,51.65,3.879,0xbb6f4c)
  b(15.71,24.883,s*8.593,.326,51.43,3.823,0xd1845e)
  if(alta){
   b(15.875,25.107,s*6.913,.072,50.864,.141,0xa05e43)
   b(15.901,25.107,s*10.44,.13,50.87,.193,0xe49b72)
   for(let j=0;j<15;j++)b(15.876,4.41+3.04*j,s*8.611,.017,.028,3.501,0xbc7856)
  }
 }
 b(2.5,H/2-1,0,11,H+2,8.1,gris)
 for(const s of lados){
  const corte=calle98&&s===-1?2.621:0
  b(corte*.5,H/2-1,s*6.72,30.51-corte,H+2,7.61,cal)
  b(-9.05,H/2,s*10.64,2.4,H+1.09,.69,cobre)
  b(10.74,H/2,s*10.58,1.81,H+.62,.46,0xce7853)
  // En la plaza se ven piezas de ladrillo que giran sobre los extremos
  // de las alas. Entre ambas queda el paño de ventanas apaisadas.
  for(const j of lados){
   if(calle98&&j===-1)continue
   b(j*15.359,H*.5,s*9.464,.686,H+.341,2.093,cobre)
   b(j*15.381,H*.5,s*3.864,.791,H+.347,1.776,0xca805b)
   if(alta)b(j*15.357,2.429,s*6.674,.323,3.854,3.337,agua)
  }
  for(let i=0;i<15;i++){
   const y=4.42+i*3.04
   for(const r of lados){
    if(r===-1&&corte)ventana(-11.467,y+1.46,s*10.56,1.751,1.57,tono(i,r+s),i<5)
    else ventana(r*12.94,y+1.46,s*10.56,2.54,1.57,tono(i,r+s),i<5)
    if(r===-1&&calle98)continue
    if(r===1&&ciego(s))continue
    b(15.291*r,y+1.47,s*6.593,.144,1.57,3.55,tono(i+1,s+r))
    if(alta){
     b(15.385*r,y+1.46,s*6.62,.067,1.551,.068,aluminio)
     b(15.391*r,y+1.46,s*7.902,.067,1.551,.062,aluminio)
     b(15.389*r,y+.663,s*6.589,.096,.091,3.609,estuco)
    }
   }
   // Dos logias por vano, separadas hasta el borde de la losa.
   ventana(-3.07,y+1.18,s*10.57,8.92,2.33,tono(i,s+3))
   const balcon=t[2]>PI&&i===5&&s===-1
   if(balcon)balconBrizo(d,b,y)
   else terraza(-3.06,y,s*10.58,9.06,1.37,cal,0x789592)
   b(-3.214,y+1.506,s*11.218,.206,2.969,1.443,cal)
   if(!balcon)b(-3.064,y+.289,s*11.912,9.087,.571,.173,cal)
   ventana(4.497,y+1.36,s*10.55,5.715,1.57,tono(i,s))
   ventana(8.514,y+1.618,s*10.577,1.146,.508,tono(i+1,s))
   if(alta){
    d.perfiles(4.496,y+1.369,s*10.613,5.643,1.577,.045,5,false,aluminio)
    for(const r of lados){
     const u=r<0?-5.414:-.865
     d.perfiles(u,y+1.24,s*10.634,4.146,2.292,.073,3,false,aluminio)
     if(!balcon)b(u,y+.677,s*11.973,4.188,.044,.073,aluminio)
    }
    d.perfiles(8.501,y+1.62,s*10.639,1.154,.49,.045,3,false,aluminio)
    d.perfiles(-7.103,y+.973,s*11.957,.756,.922,.062,8,true,gris)
   }
  }
  // La visera de planta baja recorre el zócalo acristalado de la plaza.
  b(.092+corte*.5,3.928,s*11.416,28.484-corte,.196,1.994,estuco)
  b(.036+corte*.5,2.081,s*10.569,25.634-corte,2.995,.124,0x3d5f64)
  if(alta)for(let k=corte?-7:-9;k<=9;k++)b(k*1.398,2.074,s*10.684,.079,3.062,.162,aluminio)
  remate(H,30.5-corte,7.61,cal,corte*.5,s*6.72)
 }
}
// La segunda vista enseña un tercer óculo detrás de las palmas.
// La perforación atraviesa toda la losa, incluida la cara inferior.
// Las tapas extruidas son horizontales y no reciben acabado de muro.
const huecosBrizo=[-5.819,.323,6.465]
const radioBrizo=2.396
function marquesinaBrizo(d,b){
 const r=radioBrizo
 d.superficie(0,6.198,0,'Brizo · tres lucernarios',T=>{
  const s=new T.Shape()
  s.moveTo(-14.67,-2.061);s.lineTo(11.52,-2.061)
  s.lineTo(11.52,4.503);s.lineTo(-14.67,4.503);s.closePath()
  for(const x of huecosBrizo){
   const h=new T.Path()
   h.absarc(x,0.835,r,0,2*PI,true)
   s.holes.push(h)
  }
  const geometria=new T.ExtrudeGeometry(s,{depth:.613,curveSegments:d.detalle?24:12,bevelEnabled:false}).rotateX(-PI/2)
  return {geometria}
 },0xe6e0d6)
 for(const x of huecosBrizo){
  for(let i=-4;i<=4;i++){
   const z=i*.515,h=Math.sqrt(r*r-z*z)
   b(x,6.469,-0.835+z,h*2+.014,.159,.094,0x625446)
  }
  if(!d.detalle)continue
  for(let i=0;i<36;i++){
   const a=(i+.5)*PI/18
   b(x+r*cos(a),6.199,-0.835+r*sin(a),.428,.081,.104,0x847d70,PI/2-a)
  }
 }
 // Canto ancho a la derecha sobre tres apoyos redondos, de frente
 // al carril, y pantalla de arcilla en el lado de las palmeras.
 b(10.928,4.563,1.48,1.195,4.123,1.157,0xe5dfd4)
 b(11.366,4.594,-1.738,.307,3.976,5.284,0xe8e1d5)
 b(10.923,2.771,-1.205,1.196,.417,6.444,0xddd4c8)
 for(const z of [1.662,.879,.096]){
  d.tronco(10.947,1.311,z,.178,.178,2.774,0xd6d3c9)
  b(10.953,2.451,z,.573,.297,.61,0xd7d3cb)
 }
 for(const x of [-13.796,-13.04,-12.284])d.tronco(x,3.11,1.512,.154,.154,6.392,0xe1dbcd)
 b(-5.87,2.857,-5.184,4.554,6.743,2.511,0xc07551)
 b(-3.754,2.937,-4.866,.384,6.596,1.835,0xbd704c)
 if(d.detalle){
  b(-3.504,2.255,-4.313,.141,4.582,.268,0x342522)
  b(10.931,5.657,2.074,1.173,.027,.027,0xbfbab1)
  for(const z of [-2.537,-1.72,-.903,-.086])b(11.532,4.245,z,.025,3.147,.017,0xb2a992)
  for(const u of [-8.991,-2.763,3.391,9.739]){
   b(u,6.166,-1.015,.244,.042,.244,0x9a9084)
   b(u,6.141,-1.014,.193,.028,.19,0xffefd1)
  }
 }
}
function andenesBrizo(d,p){
 // Coordenadas de la portería en el sistema de la planta 682830838.
 const {b,alta}=obra(d,p)
 const suelo=.698
 b(23.777,suelo+1.31,5.216,1.677,2.613,.22,0x6b594c)
 b(23.761,suelo+1.304,5.339,1.499,2.447,.076,0xbabbb3)
 b(23.76,suelo+2.694,5.225,1.826,.157,.316,0x735444)
 if(alta)for(let i=0;i<4;i++)d.perfiles(23.784,suelo+.393+.602*i,5.409,1.443,.526,.047,8,true,0x8d8d87)
 for(let j=0;j<6;j++){
  const u=26.881+4.404*j,h=suelo+.147*j
  b(u,h-.12,5.008,4.411,1.293,.32,0xa0917e)
  b(u,h+.54,5.004,4.421,.078,.394,0xd4c9b4)
  b(u,h+1.49,4.969,4.379,1.899,.06,0x524c44)
  if(alta){
   d.perfiles(u,h+1.493,5.107,4.376,1.889,.157,22,false,0xe3dacb)
   b(u-2.142,h+1.508,5.103,.129,1.99,.131,0x8b7b6b)
  }else for(let k=-4;k<=4;k++)b(u+k*.49,h+1.49,5.08,.126,1.869,.174,0xd0cabc)
 }
 // El césped termina antes del borde de la calzada 13623.
 for(let j=0;j<6;j++){
  const x=25.34+4.416*j,h=suelo+.148*j
  b(x,h-.326,7.166+.131*j,4.437,.62,3.797+.262*j,0x657243)
  if(alta){
   b(x,h+.011,9.095+.262*j,4.426,.104,.149,0xc7c1b0)
   if(j===2||j===5)d.arbol(x,7.529,6.041+(j%3)*.326)
  }
 }
 if(!alta)return
 for(let j=0;j<8;j++){
  const u=12.581+j*1.031
  b(u,.603+.029*j,5.898,.552,.037,1.084,0xe2dfcb,-.194)
 }
}
function briAcceso(d,p){
 const [X,Z]=punto(p,10.964,0)
 const {b,placa,lobby,alta}=obra(d,[X,Z,p[2]])
 // La planta escuadrada de la caseta se queda donde estaba. Se desplaza
 // el eje del letrero con respecto a ella por el cruce de las dos fotos.
 b(-8.821,2.149,-7.01,29.547,6.299,4.038,0xe1dcd4)
 b(-1.294,1.002,-4.957,13.714,3.435,.177,noche)
 lobby(8.94,0,-4.781,2.824,-.117)
 b(1.298,3.764,-4.86,9.446,2.005,.79,cal)
 b(1.299,3.297,-4.454,9.437,.014,.036,0xb5b0a8)
 placa('BRIZO',0,3.813,-4.392,1.819)
 placa('CALLE 99 No. 58-46',0,3.12,-4.392,2.68)
 for(const i of [-1,1]){
  const c=i<0?0x609852:0x0e7179,x=i*.182
  for(let j=-5;j<5;j++){
   const t=k=>[x+.129*k,4.333+.219*sin(k*.501),-4.362+.017*i]
   d.viga(...t(j),...t(j+1),.067,c)
  }
 }
 b(5.119,.257,-3.79,5.213,1.39,1.217,0xb9ac99)
 b(5.129,1.839,-4.068,5.169,1.785,.292,0x324646)
 b(5.123,2.838,-3.851,5.344,.31,.72,0xbeb9ac)
 for(const y of [1.01,2.68])b(5.128,y,-3.793,5.24,.071,.229,gris)
 d.cristalClaro(5.127,1.842,-3.851,5.09,1.609,.061,0x62867f)
 // Jardín de la separación de carriles, pivote de lectura y reflector.
 b(6.706,.134,4.502,1.349,.474,4.437,estuco)
 b(6.703,.316,4.474,1.194,.193,4.338,0x738443)
 b(6.836,.764,5.997,.173,1.527,.181,0x1f2a2a)
 if(alta){
  b(6.839,1.297,6.109,.224,.334,.115,0x343b39)
  b(6.848,1.316,6.175,.158,.148,.032,aluminio)
  b(7.146,.494,6.019,.273,.179,.23,basalto)
  b(7.151,.565,6.111,.213,.137,.056,cal)
  for(let j=0;j<11;j++)for(const s of lados)d.esfera(6.701+s*.306,.46+.043*cos(j*1.32),2.613+j*.354,.359,.277,.324,
   j%3?0x9cac45:0xa3ad5b)
  for(const x of [3.54,5.46]){

   b(x,.65,-2.66,1.902,.15,.55,estuco)
   for(const s of lados)b(x+.81*s,.31,-2.66,.199,.75,.526,gris)
  }
  d.perfiles(-1.177,.781,-4.121,6.014,1.162,.089,8,true,0x654635)
  for(let j=0;j<4;j++)d.perfiles(-9.213,.709+1.306*j,-4.121,1.792,1.142,.105,8,true,0xab9885)
 }
 for(let j=0;j<3;j++){
  const x=-12.751+j*2.872,z=3.093+.42*j
  b(x,-.124,z,2.881,.442,4.416,0x596839)
  if(alta){
   d.arbol(x,z,6.888+1.36*cos(2.642*j),'palma')
   for(let k=0;k<5;k++)d.esfera(x-.941+.453*k,.376,z+1.98,.51,.239,.399,0x92a340)
  }
 }
 marquesinaBrizo(d,b)
 andenesBrizo(d,p)
}
// La manzana comparte el contorno OSM con Altos de Bonavista.
// La caseta larga 682830838 corresponde al acceso 58-46. La caseta
// corta 682826417 queda a otros 63 m y se dibuja en buenaDos.js.
const pBri=[-2732.4544,-1974.1821,4.2705]
// La vía de servicio y la cancela peatonal de cada conjunto se mantienen
// separadas. El cerramiento intermedio se repone en buenaDos.js.
portales[677562758]={x:-2718.3526,z:-2001.07,ancho:89.12}
// El cuello de 682830845 queda al lado opuesto de los otros dos.
// Se invierte el alzado con el núcleo y las logias, sin mover su centro.
const brizzo=visita('brizzo','Brizo','Calle 99 #58-46',677562758,pBri,[15.621,23.919,10.962,-4.4,-.084],
 [[-2699.7,-1921.2,2.7],[-2650.8,-1950.5,2.84],[-2732.7,-1936.8,2.7+PI]],briTorres,briAcceso,
 [rect(pBri,1.355,-7.014,29.265,4.121)])

const [bx,bz]=punto([-2732.7,-1936.8,2.7+PI],-5.948,-10.844)
brizzo.perspectivas=[
 {vista:'balcon',nombre:'Balcón hacia Bonavista',origen:[-2732.7,-1936.8],
  ojo:[bx,21.051,bz],rumbo:64.83*PI/180,inclinacion:-.008,campo:86}
]

instalarPlazoleta(brizzo)
for(const [x,z,w,l,h] of [
 [21.953,5.197,1.787,.268,2.758],[37.911,5.043,26.478,.307,2.569],
 [21.897,.721,.516,2.213,2.788],[17.67,4.502,1.349,4.437,.5],
 [15.699,-3.299,5.236,2.311,2.991],[5.094,-5.184,4.554,2.511,5.716]
]){
 brizzo.solidos.push(rect(pBri,x,z,w,l))
 brizzo.altosSolidos.push(h)
}
function vistaBrizo(vista,nombre,u,h,v,a,inclinacion,campo){
 const [x,z]=punto(pBri,u,v)
 return {vista,nombre,origen:pBri.slice(0,2),ojo:[x,h,z],rumbo:a-pBri[2],inclinacion,campo}
}
brizzo.perspectivas.push(
 vistaBrizo('calle-99','Brizo desde la otra acera',37.661965,3.066835,27.14594,-.544463,.037970,64.00866),
 vistaBrizo('lucernarios','Tres lucernarios y caseta',22.789,1.768,11.764,-.79104,-.272392,70.019),
 vistaBrizo('reja','Reja y testero de ladrillo',30.29,2.583,12.844,-.285,-.279,64),
 {vista:'calle-98',nombre:'Testeros de Brizo desde la calle 98',
  origen:[-2605.852091,-1919.894282],ojo:[-2605.852091,1.6616923,-1919.894282],
  rumbo:-1.261,inclinacion:-.323125,campo:69.936178})


// La rampa del patio termina en la esquina que deja libre la torre.
// La foto enseña el cerramiento lateral y el pasillo hasta el núcleo
// ciego. Se conservan las ocho plantas del modelo y el contorno OSM.
// Los vanos del extremo que asoma sobre la portería se distinguen en
// la foto diurna. El resto de la crujía se mantiene como aproximación.
function alaFrente(d,b,alta){
 const crema=0xf4dda1,miel=0xe5c47e,marco=0xeeeae0,blanco=0xf6f4ed,
       ocre=0xd6c19a,azul=0x587479
 b(-44.646,12.287,7.847,8.387,27.106,1.194,crema)
 b(-50.36,12.218,7.387,3.21,26.464,.354,0xdfd5c2)
 b(-51.88,12.218,7.621,.17,26.464,1.041,marco)
 b(-48.798,12.391,7.764,.147,26.65,1.472,miel)
 b(-44.646,25.857,7.888,8.465,.089,1.258,ocre)
 // Bandas corridas con pasamanos claros y antepecho macizo.
 for(let i=0;i<8;i++){
  const y=.7643+i*3.0383
  d.planta('alameda-bulevar-'+(i%2),-48.84,y,8.444,0,1,c=>{
   // Galería a la izquierda, remetida tras la baranda de tres tablas.
   c(-1.539,1.55,-.817,2.837,2.042,.157,i%2?0x62605a:0x71675c)
   c(-1.553,0,-.708,3.119,.232,.819,blanco)
   for(const h of [.184,.435,.697])c(-1.555,h,-.308,3.053,.128,.083,marco)
   c(-1.555,.952,-.306,3.053,.067,.082,blanco)
   for(const u of [-2.866,-.362])c(u,.523,-.298,.074,1.029,.089,marco)
   for(const u of [2.609,6.389]){
    // La banda conserva dos ritmos. Solo la hoja inferior es fija.
    const w=u<4?2.329:1.932
    c(u,1.676,.09,w+.136,1.612,.081,ocre)
    c(u,1.676,.126,w,1.513,.065,u>4?(i%2?0x49656b:0x99b6b4):(i%2?0x9dbcb8:0x8aafa9))
    c(u,.899,.147,w+.17,.079,.207,marco)
    c(u,2.465,.146,w+.119,.048,.154,marco)
    if(alta){
     for(const t of [-1,0,1])c(u+t*(w/2-.014),1.674,.179,.038,1.561,.059,marco)
     c(u,1.218,.173,w,.047,.06,marco)
     if(u>4&&i%2)c(u-.411,1.854,.163,.769,1.173,.022,0x384344)
    }
   }
   if(alta){
    c(4.16,.088,.012,8.362,.024,.019,miel)
    c(5.22,1.496,.013,.024,3.011,.021,miel)
   }
  })
  for(let j=0;j<2;j++){
   const l=j?-30.151:-40.453,r=j?-19.4:-30.151,x=(l+r)*.5,w=r-l
   d.planta('alameda-pareja-'+j+'-'+(i%2),x,y,8.04,0,1,c=>{
    c(0,.008,.474,w,.188,2.216,marco)
    c(0,.246,1.477,w,.282,.201,blanco)
    c(0,1.023,1.53,w,.062,.084,marco)
    c(0,1.429,-.632,w-.038,2.772,.237,0xe5decf)
    for(const t of lados){
     const u=t*w*.25,k=t<0?i%2:j
     c(u,1.381,-.472,w*.417,2.399,.142,k?0x54797a:0x465859)
     c(u-t*.874,1.419,-.381,1.004,2.368,.04,k?0x96aba7:0x6f8581)
     if(alta){
      for(let a=-2;a<=2;a++)c(u+a*w*.101,1.422,-.349,.049,2.381,.053,marco)
      c(u,.976,-.342,w*.408,.029,.068,marco)
     }
    }
    // Los tabiques finos separan dos pares de ventanales.
    c(0,1.531,.408,.298,3.032,2.282,marco)
    for(const t of lados)c((w*.5-.093)*t,1.531,.286,.184,3.031,2.166,blanco)
    for(let a=0;a<=8;a++)c(w*(a/8-.5),.711,1.552,.044,.736,.058,marco)
    if(!alta)c(0,.704,1.49,w-.08,.61,.061,azul)
   })
   if(alta){
    d.cristalClaro(x,y+.692,9.528,w-.201,.617,.026,0xbad8da)
    if((i===3&&j===1)||(i===1&&!j)){
     for(let k=0;k<3;k++){
      b(x-2.81+k*.577,y+.311,8.78,.418,.46,.398,0xb8916f)
      d.mata(x-2.79+k*.577,y+.542,8.804,.638+i*.069,k*.897,0x478247)
     }
    }
   }
  }
 }
 b(-29.922,25.067,8.582,21.119,.214,2.094,blanco)
 b(-29.922,25.318,9.397,21.119,.382,.342,marco)
 b(-29.21,25.648,8.646,8.264,.783,1.597,marco)
 b(-29.21,26.055,8.686,8.434,.122,1.714,blanco)
 b(-19.257,12.644,8.391,.383,25.532,1.644,crema)
}
function alaTorres(d,t){
 const {b,ventana,terraza,remate,alta}=obra(d,t)
 const blanco=0xf2efe8,marfil=0xe5d3a1,sombra=0x938e80,humo=0x537775
 const principal=0xece9e0
 b(-35.6825,11.6,-.381,32.565,27.08,15.238,principal)
 b(8.6325,11.6,.04,56.065,27.08,16.08,principal)
 alaFrente(d,b,alta)
 remate(25.16,88.63,16.08,estuco,-7.65,.04)
 // El cuerpo bajo la galería queda 1,44 m por detrás de la baranda.
 b(44.37,11.6,-3.613,15.35,27.08,8.774,0xd0c4ad)
 b(38.904,11.6,1.414,4.521,27.08,1.703,marfil)
 b(50.167,11.6,1.573,3.787,27.08,2.043,principal)
 remate(25.16,15.35,10.22,estuco,44.37,-2.89)
 // Los otros tramos de la fachada y el reverso se estiman.
 for(let j=0;j<3;j++){
  const k=56.065/3,m=-19.4+k*(j+.5)
  for(const s of lados){
   const u=m+k*.41*s
   b(u,12.476,8.197,k*.18,25.17,.638,blanco)
   for(let i=0;i<8;i++){
    const y=.57+3.06*i
    ventana(u,y+1.43,8.539,3.182,1.913,i%3?humo:0x689097)
    if(alta){
     d.perfiles(u,y+1.43,8.633,3.193,1.921,.057,5,false,blanco)
     b(u,y+.842,8.637,3.225,.045,.068,blanco)
     b(u,y+2.437,8.544,3.301,.07,.276,0xcac4bb)
    }
   }
  }
  for(let i=0;i<8;i++){
   const y=.57+3.06*i
   ventana(m,y+1.22,8.08,k*.61,2.38,tono(i,j))
   terraza(m,y,8.08,k*.62,1.38,cal,0x789599)
   // Antepecho blanco y pasamanos sobre el vidrio del balcón.
   b(m,y+.266,9.357,k*.62,.426,.204,blanco)

   if(alta){
    b(m,y+1.33,8.227,.21,2.6,.24,cal)
    for(const s of lados){
     b(m+s*3.128,y+1.258,8.217,1.417,2.562,.296,blanco)
     d.perfiles(m+s*4.883,y+1.284,8.197,3.194,2.358,.044,3,false,blanco)
    }
   }
  }
 }
 for(let j=0;j<4;j++)for(let i=0;i<8;i++)
  ventana(-51.965+22.1575*(j+.5),2.03+3.06*i,-8,17.28285,1.75,tono(i+2,j))
 // Aberturas de esquina, canto de concreto, corredor con tres tubos,
 // puertas de servicio y máquinas de aire a distintas alturas.
 for(let j=0;j<8;j++){
  const y=-.104+j*3.113
  b(36.857,y+1.541,5.908,.327,3.147,4.442,blanco)
  b(37.171,y+1.566,4.604,.368,3.119,1.361,blanco)
  b(37.492,y+1.521,3.017,1.171,3.116,1.429,marfil)
  b(36.951,y+1.671,7.441,.266,1.922,1.293,j===0?0x5e898a:0x405d5e)
  b(37.016,y+.672,7.396,.367,.252,1.497,blanco)
  b(37.008,y+2.672,7.411,.348,.148,1.458,blanco)
  b(37.093,y+1.645,8.042,.063,1.982,.067,blanco)
  b(40.567,y+1.55,2.298,1.097,3.117,.244,blanco)
  if(!j)continue
  d.planta('alameda-servicio-'+j%2,44.718,y,1.637,0,1,c=>{
   c(0,.014,0,7.237,.226,1.953,blanco)
   c(-.258,1.313,-.809,2.329,1.734,.12,j%2?humo:0x759699)
   c(-2.647,1.138,-.797,1.063,2.193,.149,0x635f58)
   c(2.418,1.175,-.794,1.144,2.147,.138,0x81776b)
   for(const h of [.401,.734,1.069])c(0,h,.908,7.178,.056,.062,blanco)
   for(let k=-2;k<=2;k++)c(k*1.657,.561,.914,.052,1.093,.058,blanco)
   if(!alta)return
   for(let k=-1;k<=1;k++)c(-.258+k*1.163,1.298,-.719,.063,1.788,.059,blanco)
   c(-.258,1.454,-.702,2.363,.057,.074,blanco)
   for(const s of lados){
    const u=s<0?-1.994:1.518,v=j%2&&s<0?1.934:.592
    c(u,v,-.482,.841,.578,.575,0xe0ddd4)
    c(u-.11,v,-.186,.474,.459,.038,0x52605e)
    for(let l=-2;l<=2;l++)c(u-.11,v+l*.08,-.159,.493,.025,.029,0xadb4ad)
    c(u+.337,v,-.152,.089,.257,.033,sombra)
   }
  })
 }
 // Registros blancos de planta baja, al lado de la zona de juegos.
 for(let i=0;i<5;i++){
  const x=41.991+i*1.376
  b(x,1.094,.93,1.338,2.514,.263,blanco)
  if(alta)d.perfiles(x,1.178,1.083,1.133,2.112,.079,8,true,0xb5b2a9)
 }
 // Testero blanco con juntas horizontales y dos registros laterales.
 if(alta){
  for(let j=0;j<36;j++)b(50.158,.382+j*.681,2.603,3.752,.013,.03,0xbebdb5)
  for(let j=0;j<8;j++){
   b(38.974,1.821+j*3.113,2.273,1.979,.028,.028,0xd6c392)
   for(const x of [48.25,48.62])b(x,1.946+j*3.113,1.365,.104,.31,.417,gris)
  }
 }
}
// El monolito y la reja están a la izquierda del pabellón de recepción.
// El acceso con arco y ventanas se dibuja una sola vez en buenaEste.js.
// Dos carriles atraviesan el tramo de la cerca que reemplaza este frente.
const ejeAlameda=[-2573.79,-2114.51,5.93]
const [xAlameda,zAlameda]=punto(ejeAlameda,6.278,0)
portales[677562759]={x:xAlameda,z:zAlameda,ancho:33.5}
// Junto a la cerca se lee el nombre de frente aunque el plano de
// los barrotes se ve oblicuo. La profundidad del jardín se estima.
const pared64=[...punto(ejeAlameda,-8.71,2.681),ejeAlameda[2]+1.035]
function alaAcceso(d,p){
 const {b,alta}=obra(d,p)
 const musgo=0x536f37
 {
  const {b,placa}=obra(d,pared64)
  d.ventanaArco(0,.641,-.056,4.402,2.546,.512,0xbfa06e)
  d.ventanaArco(0,.598,.017,4.224,2.427,.539,0xe2c592)
  b(0,.115,-.013,4.604,.427,.923,0xc3a779)
  placa('Alameda',0,.957,.341,2.615,false,true)
  placa('Campestre',0,.647,.341,1.794,false,true)
  b(0,1.45,.312,.37,.353,.053,0xf1e5c5)
  if(alta){
   for(const i of lados){
    d.viga(0,1.352,.361,.134*i,1.569,.361,.025,basalto)
    b(i*1.994,.951,.319,.066,1.274,.065,0xc9af85)
    b(i*2.213,.756,0,.241,1.663,.495,arena)
   }
  }
  d.orientar(...p)
 }
 // Palmeras delante del testero y seto entre la cerca y el muro.
 for(const [x,z,h] of [[-17.54,-1.528,11.3],[-15.649,-2.517,12.172],[-11.126,-1.358,10.784]])
  d.arbol(x,z,h,'palma')
 for(let i=0;i<9;i++){
  const x=-9.934+i*.581
  d.esfera(x,.574,.161,.531,.546,.454,i%2?0x467347:0x52733b)
  if(alta)d.mata(x,.549,.259,.69+.13*sin(i),i*.78,0x69923c)
 }
 // Tramos macizos cortos y barrotes del lado del jardín. Se deja libre
 // el carril que desemboca en la calle frente al monolito.
 for(const [u,l] of [[-7.291,6.42],[6.385,4.39]]){
  b(u,-.055,-.405,l,.581,.288,estuco)
  for(const y of [.31,1.83])b(u,y,-.405,l,.058,.102,cal)
  for(const s of lados)b(u+s*(l*.5-.045),.823,-.405,.126,2.356,.139,cal)
  const n=Math.ceil(l/(alta?.151:.45))
  for(let j=1;j<n;j++)b(u+l*(j/n-.5),1.055,-.413,.052,1.547,.055,cal)
 }
 for(const [u,w] of [[-4.712,1.144],[6.362,4.161]]){
  b(u,.193,.089,w,.658,.688,musgo)
  if(alta)for(let j=.154;j<w;j+=.285)
   d.esfera(u-w*.5+j,.561+.059*sin(j*12),.097,.233,.208,.382,cos(j*8)<0?0x385e35:musgo)
 }
 for(const u of [4.463,7.909]){
  d.tronco(u,1.155,.124,.056,.056,2.843,cal)
  d.tronco(u,2.541,.124,.278,.075,.127,cal)
  d.esfera(u,2.439,.124,.112,.135,.119,0xf0e9b7)
 }
 d.arbol(5.145,-1.827,5.713,'palma')
 d.arbol(5.75,-1.797,4.446,'palma')
}
const alameda=visita('alameda','Alameda Campestre','Carrera 64 #98-90',677562759,
 ejeAlameda,[4,19,-10,-8,-.176],
 [[-2550.2,-2162.6,.759]],alaTorres,alaAcceso,
 [rect(pared64,0,-.056,4.579,.607),rect(ejeAlameda,-7.291,-.405,6.42,.288),rect(ejeAlameda,6.385,-.405,4.39,.29)])


alameda.alcance='Galería, dos columnas de ventanas y balcones sobre la entrada según foto. Costado de la rampa contrastado. El resto del bloque se aproxima.'
alameda.perspectivas=[
 {vista:'bulevar',nombre:'Galería y balcones de la entrada',origen:[-2550.2,-2162.6],
  ojo:[-2562.19917,2.90351,-2096.34839],rumbo:-.678915,inclinacion:-.072128,
  campo:59.01927,alabeo:-.006239,horizonte:.285044,encuadre:.81},
 {vista:'vanos',nombre:'Ventanales del bloque amarillo',origen:[-2550.2,-2162.6],
  ojo:[-2562.19917,2.90351,-2096.34839],rumbo:-.314206,inclinacion:-.318721,
  campo:51,alabeo:0,encuadre:.23}
]

// El número de la fachada de Toledo identifica la carrera 58. Se recorta
// el muro aquí en vez de usar la llegada automática por la calle 99.
function tolTorres(d,t){
 const {b,ventana,terraza,remate,alta}=obra(d,t)
 const h=52.62
 b(0,h*.5-1,0,25.02,h+2,23.05,0xd8c7b3)
 for(const s of lados){
  for(const x of [-11.97,-4.33,4.33,11.97])b(x,h*.5,11.91*s,.94,h+1.13,1.57,cal)
  b(0,h*.5,11.69*s,6.43,h+2,.66,0x968679)
  for(let i=0;i<16;i++){
   const y=4.06+3.03*i
   ventana(0,y+1.46,s*12.04,3.75,1.41,tono(i,s+5),i<6)
   for(const r of lados){
    ventana(8.16*r,y+1.23,11.59*s,6.53,2.43,tono(i,r+s))
    terraza(8.16*r,y,11.57*s,6.64,1.47,cal)
    b(12.52*s,y+1.32,6.1*r,.154,1.69,6,tono(i,r))
    if(alta)b(12.58*s,y+1.32,6.1*r,.18,1.71,.155,cal)
   }
  }
 }
 remate(h,25.02,23.05,cal)
 b(0,h+.74,0,8.54,2.71,6.6,0xdbc4a8)
}
function tolAcceso(d,p){
 const {b,lobby,placa,jardin,alta}=obra(d,p)
 b(-1.3,3.5,-6.13,11.52,8.32,4.79,cal)
 b(-1.98,6.02,-3.71,10.27,3.78,.64,0xccc6bd)
 // En la foto hay tres vanos distintos. La puerta está flanqueada
 // por la ventana alta del control y la placa de numeración.
 lobby(2.23,.99,-3.65,3.18,-.675)
 b(-3.927,3.366,-3.654,3.818,.932,.157,0x366276)
 b(1.704,2.543,-3.631,1.238,3.087,.18,0x37596b)
 b(5.031,2.596,-3.737,2.203,3.095,.299,0x3c5f6b)
 b(-1.76,6.16,-3.34,7.31,1.99,.15,0x416b7d)
 b(-1.76,4.11,-3.41,10.58,.2,1.39,cal)
 b(3.249,2.708,-4.37,1.749,6.593,1.47,basalto)
 b(.77,2.41,-3.47,.68,3.21,.29,cal)
 placa('CRA. 58',.77,2.93,-3.279,.61)
 placa('98 - 71',.77,2.78,-3.279,.61)
 // Seis huellas anchas, nariz oscura y baranda doble solo a la derecha.
 for(let i=0;i<6;i++){
  const y=.166*(i+1),v=-.877-.416*i
  b(-.624,y*.5-.27,v,4.573,y+.54,.423,cal)
  b(-.624,y-.017,v,4.592,.048,.428,basalto)
 }
 if(alta){
  for(const u of [1.637,2.651]){
   for(const i of [0,3,6])d.tronco(u,.573+i*.157,-.791-i*.419,.033,.034,.876,aluminio)
   for(const y of [.644,1.012])d.viga(u,y,-.79,u,y+.945,-3.306,.043,aluminio)
  }
  for(let j=0;j<8;j++)
   b(2.13,-.251+.065*j,-.602-.327*j,.974,.521+.13*j,.344,gris)
  for(const u of [-5.851,-3.819,-1.997,1.101,2.317])
   b(u,3.356,-3.559,.064,.933,.059,cal)
  b(1.717,3.44,-3.531,1.192,.071,.052,cal)
  for(const x of [-2.483,1.364]){
   d.tronco(x,1.221,-3.146,.198,.127,.448,aluminio)
   d.esfera(x,1.664,-3.145,.247,.386,.24,0x608338)
  }
 }
 b(-.63,.26,-3.45,5.76,1.58,.94,estuco)
 b(-4.62,1.34,-1.84,2.93,3.15,.47,noche)
 placa('T O L E D O',-4.62,1.46,-1.554,2.58,true,true)
 b(-4.62,2.25,-1.55,.64,.852,.056,0xd5aa79)
 if(alta){
  // Escudo dorado de Toledo. Trazo de la T sobre la placa.
  b(-4.629,2.457,-1.507,.532,.044,.052,cal)
  d.viga(-4.816,1.953,-1.507,-4.517,2.608,-1.507,.027,cal)
  b(-4.619,2.953,-1.827,3.25,.115,.669,arena)
  for(let j=-2;j<=2;j++){
   const x=-4.49+.528*j
   d.esfera(x,.374,-.917,.514,.397,.496,j%2?0x3d6033:0x537c40)
   if(j%2)d.esfera(x,.679,-.829,.103,.098,.122,0xcf6558)
  }
 }
 b(7.48,3.73,-4.59,5.45,.28,6.31,cal)
 jardin(-7.43,-2.76,3,6.47)
 jardin(10.48,-2.96,3,7.78)
 if(!alta)return
 for(const x of [-6.09,-3.12])b(x,1.31,-1.83,.27,3.43,.78,arena)
 for(let i=-2;i<=2;i++)b(-1.76+1.23*i,6.16,-3.23,.074,2.03,.089,aluminio)
 for(let i=0;i<8;i++)b(5.36+i*.64,3.83,-1.28,.208,.24,1.38,cal)
 // Placas de piedra de distintas longitudes con juntas alternadas.
 for(let i=0;i<27;i++){
  const h=.221+.211*i,w=.782+.268*sin(i*1.95)
  b(2.393+w*.5,h,-3.603,w,.196,.089,i%2?0x9f8471:0x866f63)
  b(3.261+w*.5,h,-3.604,1.677-w,.194,.093,i%3?0x897669:0x775d52)
 }
}
const pTol=[-2740.45,-1905.67,2.70818]
// El generador de perímetros consulta esta tabla antes de crear las mallas.
portales[677562760]={x:pTol[0],z:pTol[1],ancho:17}
const toledo=visita('toledo','Toledo','Carrera 58 #98-71',677562760,pTol,[-4,13.3,-1.64,-3,-.202],
 [[-2763.8,-1891.2,2.703],[-2716.4,-1869.6,2.703]],tolTorres,tolAcceso,[rect(pTol,-1.3,-6.16,11.48,4.82)])

// Anclas, giro, ancho, fondo y sentido de fachada por planta. Los últimos
// tres polígonos (962–964) corresponden a los anexos junto a la entrada.
const parcelas=[
 [-3342.2,-1508.4,-0.012,11.1,16.4,1],
 [-3327.8,-1506.2,-0.012,11.2,16.4,1],
 [-3314.4,-1504.6,-0.012,11.2,16.4,1],
 [-3300.9,-1502.7,-0.012,11.1,16.4,1],
 [-3288.2,-1500.5,-0.012,11.2,16.4,1],
 [-3275.4,-1498.3,-0.012,11.1,16.4,1],
 [-3261.9,-1496.1,-0.012,11.2,16.5,1],
 [-3249.1,-1494.1,-0.012,11.2,16.4,1],
 [-3236.7,-1491,-0.012,11.2,16.5,1],
 [-3222.4,-1489.5,-0.012,11.2,16.4,1],
 [-3331,-1482.2,-0.012,11.3,15.3,-1],
 [-3316.9,-1480.1,-0.012,11.1,15.6,-1],
 [-3302.8,-1478.2,-0.012,10.3,15,-1],
 [-3289.4,-1476,-0.012,10.3,14.9,-1],
 [-3276.3,-1473.6,-0.012,10.4,14.9,-1],
 [-3263.1,-1471.6,-0.012,10.4,15,-1],
 [-3250,-1469.5,-0.012,10.4,15,-1],
 [-3236.5,-1466.9,-0.012,10.4,14.9,-1],
 [-3224.1,-1465.3,-0.012,10.3,14.9,-1],
 [-3338.8,-1459.7,-0.012,11.2,16.5,1],
 [-3326,-1458,-0.012,11.1,16.4,1],
 [-3311.8,-1456.3,-0.012,11.2,16.5,1],
 [-3298.1,-1454.1,-0.012,11.1,16.4,1],
 [-3284.7,-1452.1,-0.012,11.1,16.4,1],
 [-3271.7,-1449.8,-0.012,11.1,16.5,1],
 [-3258.1,-1447.9,-0.012,11.1,16.4,1],
 [-3244.9,-1445.8,-0.012,11.1,16.4,1],
 [-3231.5,-1443.3,-0.012,11.1,16.4,1],
 [-3343.2,-1438.2,0,10.3,15,-1],
 [-3328.4,-1434.7,-0.012,10.4,15,-1],
 [-3314.9,-1432.6,-0.012,10.4,14.9,-1],
 [-3301.5,-1430.9,-0.012,10.4,15,-1],
 [-3287.5,-1428.6,-0.012,10.4,14.9,-1],
 [-3274.6,-1426.4,-0.012,10.4,15,-1],
 [-3261.8,-1424.5,-0.012,10.4,15,-1],
 [-3248.5,-1421.6,-0.012,10.3,14.9,-1],
 [-3234.5,-1420.1,-0.012,10.3,14.9,-1],
 [-3384.6,-1514,-0.025,12.6,16.1,1],
 [-3370.6,-1511.7,-0.025,13.6,16.5,1],
 [-3355.8,-1510.9,-0.025,12.7,14.6,1],
 [-3395.8,-1490.3,0,14.4,15.9,-1],
 [-3381.1,-1488.7,0,12.6,14.4,-1],
 [-3366.6,-1486.7,0,12.1,15.7,-1],
 [-3404,-1469.1,-0.012,11.7,14.3,1],
 [-3390.1,-1467,-0.012,12.2,14.9,1],
 [-3376,-1465.1,0.012,11.4,15.1,1]
].map(([x,z,a,w,f,s],i)=>[x,z,a+(s<0?PI:0),w,f/2,i])

// El saliente del garaje se lee en las esquinas de cada huella, en el
// eje local de la fachada. Los cuerpos de la última manzana son distintos.
const testeros=[
 [-3.52,3.56,3.43],[-2.6,5.15,3.47],
 [-3.73,4.1,4.63],[-4.16,3.8,3.68],[-3.6,3.5,2.53],
 [-4.5,5,4.3],[-3.1,6.27,4.5],[-2.6,6.04,4.7],
 [-3.48,5.78,6.29],[-4.1,6.05,5],[-1.92,5.61,2.83]
]
function perfil(i){
 if(i>=37)return testeros[i-35]
 if(i===10)return [-3.1,5.6,3.62]
 if(i===11)return [-3,5.47,3.87]
 return testeros[i<10||i>=19&&i<=27?0:1]
}
// En varios fondos de saco la polilínea de la vía particular atraviesa
// la planta OSM. Recortar el vuelo y la solera antes del borde del carril.
const retranqueos={8:1.23,27:.38,28:2.36,29:.65,30:.16,31:.16}
function alero(i,f){return f-(retranqueos[i]||0)}
const blanco=0xf3f3f0,perla=0xe6e6e4,vano=0x697775,piso=0xc8b596
function casa(d,t){
 const {b,alta}=obra(d,t)
 const [,,,w,fondo,i]=t,[iz,de,r]=perfil(i),g=de-iz,x=(iz+de)/2,f=alero(i,fondo)
 const lado=i<10||i>=19&&i<=27||i>=37&&i<=39?1:-1
 const u=lado*(w*.5-.99),z=-fondo-.04,entrada=i===43?f:r
 // Muro común, garaje seccional a la sombra de la ventana corrida y
 // parapeto de balcón opaco. La puerta lateral queda al fondo del paso.
 b(0,2.41,(r-fondo)*.5,w-.08,7.62,r+fondo,blanco)
 if(i===43)b(-4.64,2.65,6.68,2.32,7.14,.82,blanco)
 b(x,1.07,(r+f)*.5-.18,g,4.08,f-r-.31,perla)
 const puerta=Math.min(6.31,g-.83)
 b(x,1.28,f-.32,puerta+.13,2.88,.095,basalto)
 b(x,1.26,f-.251,puerta,2.811,.082,0xd8d7d0)
 b(x,4.46,(r+f)*.5-.45,g,2.97,f-r-.84,blanco)
 b(x,4.54,f-.86,g-.46,2.44,.13,tono(i,4))
 b(x,3.6,f-.34,g+.08,1.29,.99,blanco)
 b(x,5.8,f-.39,g,.94,1.03,blanco)
 for(const s of lados)b(x+s*(g/2-.131),3.04,f-.476,.283,6.38,.846,blanco)
 b(u,1.49,entrada+.051,1.6,2.42,.132,vano)
 b(u,4.44,entrada+.034,1.45,1.62,.11,tono(i,1))
 // Planta superior retranqueada. La ventanería posterior es visible
 // también desde la carrera 52 por encima del cerramiento blanco.
 const largo=w*.762
 b(0,7.35,-1.67,largo,2.88,7.65,perla)
 b(0,8.85,-1.67,largo+.24,.38,7.91,blanco)
 b(0,7.54,-5.52,largo-.93,1.68,.128,tono(i,2))
 b(0,7.47,2.18,largo-.93,1.77,.128,tono(i,0))
 b(0,6.21,z,w,.37,.261,blanco)
 const span=(w-2.32)/2
 for(const s of lados){
  const p=s*(span/2+.16)
  b(p,4.67,z,span,2.47,.102,tono(i+2,s))
  b(p,1.36,z,span,2.81,.143,tono(i+4,s))
 }
 if(i!==28)b(0,2.98,z-.38,w-.98,.13,1.1,0x146568)
 if(!alta)return
 if(!(i in retranqueos)){
  const l=i>=4&&i<=13||i>=24&&i<=34||i>=40&&i<=42?.44:1.83
  d.adoquin(x,f+l*.5-.12,puerta+.36,l,piso)
 }
 for(let j=0;j<4;j++)b(x,.38+j*.598,f-.201,puerta-.04,.029,.047,0xa7a69e)
 for(let j=1;j<5;j++)b(x+(j/5-.5)*(g-.46),4.79,f-.756,.075,1.99,.123,perla)
 for(let j=0;j<3;j++){
  b(u,.08-j*.139,entrada+.25+j*.37,1.77,.5,.386,arena)
  for(const p of [-5.614,2.271])b(largo*.212*(j-1),7.49,p,.072,1.87,.08,blanco)
 }
 for(let j=0;j<12;j++)b(u,.47+j*.193,entrada+.136,1.54,.041,.045,perla)
 b(u-lado*.566,1.39,entrada+.193,.052,.78,.095,aluminio)
 for(const s of lados){
  b(u+s*.79,1.51,entrada+.14,.092,2.44,.096,blanco)
  const p=s*(span/2+.16)
  for(const t of lados)b(p+t*span/6,3,z-.093,.061,5.94,.061,perla)
  for(const h of [.88,1.81,4.02,4.67,5.27])b(p,h,z-.106,span,.056,.071,perla)
  b(s*(w/2-.045),4.85,r-2.06,.114,1.61,1.86,tono(i+1,s))
  b(s*(w/2-.047),1.98,r-2.01,.117,1.12,1.96,tono(i+3,s))
  b(s*(w/2-.1),6.35,(r-fondo)*.5,.154,.47,fondo+r,blanco)
 }
 if(i!==28){
  b(0,2.89,z-.94,w-.98,.21,.089,0x00575a)
  b(0,-.15,z-.53,w-.93,.441,1.35,0xad6750)
 }
 // La vegetación queda en el retranqueo, fuera de la calzada interior.
 if(i!==43){
  const l=lado===1?iz-.53:iz-.42
  if(l> -w/2+.16)for(let k=0;k<2;k++)d.esfera(l,.58+k*.7,f-.81,.34,.72-.1*k,.34,k?0x406534:0x355928)
 }
}

// A la izquierda de la entrada se ve el extremo del bloque blanco.
// La foto tomada desde los vasos muestra su otro frente. A la derecha
// el anexo toca el patio de la casa 052, detrás de las letras de piedra.
const anexos=[
 [-3380.88,-1441.16,-.075,10.08,10.19],
 [-3371.10,-1438.85,-.064,6.14,10.34],
 [-3349.16,-1427.16,-.015,6.94,7.15]
]
function anexo(d,t){
 const {b,alta}=obra(d,t),[,,,w,f]=t
 const r=t===anexos[2],h=r?6.78:6.35
 b(0,h*.5-.68,0,w,h+1.36,f,blanco)
 b(0,h-.18,0,w+.12,.47,f+.09,perla)
 b(0,h+.02,0,w-.45,.187,f-.48,gris)
 if(r)b(-1.31,h-.2,1.27,4.39,.98,4.49,blanco)
 for(const s of lados){
  b(s*(w*.5-.012),4.64,.35,.122,1.75,f*.63,tono(3,s))
  b(s*(w*.5-.047),1.55,.35,.179,2.48,f*.64,0x374a50)
  b(0,4.64,s*f*.5,w*.7,1.74,.091,s===1?0x768486:0x4d656b)
  if(!alta)continue
  for(let i=-1;i<=1;i++){
   b(s*(w*.5+.044),4.64,.35+i*f*.159,.11,1.76,.096,blanco)
   b(w*.171*i,4.64,s*(f*.5+.055),.094,1.76,.108,blanco)
  }
  b(s*(w*.5+.05),3.59,.35,.28,.28,f*.69,perla)
  b(0,3.59,s*(f*.5+.054),w*.73,.28,.24,perla)
 }
 if(alta&&r){
  for(let j=-1;j<=1;j++)b(0,4.64+j*.36,f*.5+.107,w*.7,.044,.056,perla)
 }
}

const pRes=[-3366.14,-1425.28,-.179]
const acceso=punto(pRes,4.12,0)
// Ambas calzadas y la placa lateral sustituyen el tramo de malla genérica.
portales[490951145]={x:acceso[0],z:acceso[1],ancho:33.6}
function resAcceso(d,p){
 piscinaRes(d)
 const {b,alta}=obra(d,p),roca=0xb39d87,madera=0xa39484
 // Pórtico alto abierto en la salida y parte baja sobre el segundo paso.
 b(-3.02,3.27,-2.84,.68,8.2,5.79,blanco)
 b(3.66,7.15,-2.85,14.03,1.53,5.81,blanco)
 b(3.68,7.02,.088,13.08,1.19,.092,0xd3c5ba)
 b(6.55,4.88,-2.79,8.27,3.18,5.61,blanco)
 b(3.93,5.16,.053,2.58,3.9,.17,madera)
 b(10.27,1.54,-2.85,.82,4.66,5.84,roca)
 b(3.79,.56,-2.75,2.81,2.08,5.55,roca)
 b(3.79,2.33,-2.77,2.77,1.52,5.34,0x253438)
 b(3.77,3.17,-2.79,3.23,.29,6.02,perla)
 for(const x of [2.43,3.84,5.13]){
  b(x,2.38,.002,.097,1.56,.163,noche)
  if(alta)b(x,2.86,.05,.089,.043,.233,aluminio)
 }
 for(const [x,w] of [[-.14,5.09],[7.51,4.65]]){
  const h=x>0?.49:0
  for(const y of [.18,1.46,2.12])b(x,h+y,-2.12,w,.086,.103,perla)
  for(const s of lados)b(x+s*(w*.5-.05),h+1.14,-2.12,.114,2.12,.109,blanco)
  if(alta)for(let j=1;j<24;j++)b(x+w*(j/24-.5),h+1.15,-2.12,.045,1.94,.054,aluminio)
 }
 // Jardinera central, palmera y pavimento a la pendiente de carrera 52.
 b(3.85,.08,.83,2.84,.81,1.62,roca)
 d.arbol(3.93,.82,7.9,'palma')
 for(const s of lados){
  d.esfera(3.86+s*.49,.87,1.05,.77,.71,.71,0x467128)
  b(3.85+s*1.395,.19,.87,.145,.63,1.69,piso)
 }
 d.esfera(3.8,1.42,.84,.8,.78,.67,0x3d6021)
 d.adoquin(3.59,2.41,13.2,4.67,0xd4be9c)
 d.adoquin(14.69,3.25,8.78,5.66,0xcbb69c)
 b(-7.38,1.19,-.095,8.2,3.54,.402,blanco)
 b(-7.41,2.97,-.107,8.26,.158,.571,perla)
 b(10.95,1.76,-.12,1.54,3.27,.34,perla)
 b(13.85,2.46,-.024,4.28,4.23,.49,roca)
 b(18.32,2.15,-.157,4.68,3.75,.46,blanco)
 b(18.32,4.12,-.14,4.74,.27,.629,perla)
 b(10.92,.64,.39,1.35,.49,1.11,roca)
 d.esfera(11.03,2.59,.32,.364,1.94,.397,0x294d2a)
 if(!alta)return
 // Aparejo irregular en relieve. Se limita al muro de la placa y el pilar.
 const rocas=[0xbfa991,0x9a846f,0xcebdaa,0xb19c86,0xaf937c]
 for(let i=0;i<21;i++){
  const l=.38+.22*sin(3.44*i)
  for(let j=0;j<6;j++){
   const a=j?j-1+l:0,f=j===5?5:j+l
   b(11.71+(a+f)*.428,1.05+i*.17,.235+.015*cos(j*3+i),(f-a)*.856-.027,.151,.096,rocas[(i*3+j)%5])
  }
  b(10.27,.61+i*.136,.078,.82,.119,.126,rocas[(2*i)%5])
 }
 for(const [texto,y,w] of [['RESERVA DE',3.04,2.37],['SAN BERNARDO',2.55,3.13],['CARRERA 52 #99A-168',1.92,3.39]]){
  d.panel(13.84,y,.333,0,w,w*.155,'reserva-'+texto,g=>{
   g.textAlign='center';g.textBaseline='middle'
   g.font='bold 93px Arial'
   g.fillStyle='#645345';g.fillText(texto,518,73,995)
   g.fillStyle='#231e1a';g.fillText(texto,512,64,995)
  })
 }
 for(let j=0;j<=8;j++)b(16.14+.54*j,2.16,.099,.088,3.55,.21,perla)
 for(let j=0;j<10;j++)b(3.85,j*.092+.39,.02,2.68,.079,.097,rocas[j%5])
 for(let j=0;j<3;j++)b(10.85+.34*j,1.08,.58,.39,.63,.35,0x607636)
 for(const s of lados){
  b(s*.83,1.1,.3,.135,2.36,.131,aluminio)
  b(s*.83,1.34,.3,.171,.43,.172,0xb55839)
 }
}

// Los tres vasos no tienen contorno propio en suelos.bin. La posición
// es una aproximación en el claro entre el bloque occidental y la calle.
const terrazaRes=[...punto(pRes,-32.88,-11.75),pRes[2]]
const vasosRes=[
 [2.48,-.46,8.58,3.95,'#139ebc'],
 [4.05,3.72,4.79,3.66,'#4cbfcd'],
 [-4.67,-.26,3.97,3.72,'#219ab5']
]
function sueloRes(g,W,H){
 g.scale(W/17.1,H/12.3);g.translate(8.55,6.15)
 g.fillStyle='#ad9679';g.fillRect(-8.55,-6.15,17.1,12.3)
 for(let i=-10;i<10;i++)for(let j=-27;j<27;j++){
  g.fillStyle=['#dcc6a6','#e1c9aa','#d7c4a7','#dfcab3'][(i*7+j*3+312)&3]
  g.fillRect(i+.46*(j&1),j*.25,.991,.24)
 }
 for(const [x,z,w,f,tinte] of vasosRes){
  g.save()
  g.translate(x,z)
  const agua=g.createLinearGradient(-w*.5,-f*.5,w*.5,f*.5)
  agua.addColorStop(0,'#136989');agua.addColorStop(.34,tinte);agua.addColorStop(1,'#67d3dc')
  g.fillStyle=agua
  g.beginPath();g.rect(-w*.5,-f*.5,w,f);g.fill();g.clip()
  g.strokeStyle='#155979';g.lineWidth=.182;g.stroke()
  g.beginPath()
  for(let s=-f*.5;s<f*.5;s+=.197){
   g.moveTo(-w*.5,s)
   for(let u=-w*.5;u<w*.5+.1;u+=.064)g.lineTo(u,s+.086*sin(u*5+s*9)+.034*cos(u*12+s*3))
  }
  for(let s=-w*.5;s<w*.5;s+=.316){
   g.moveTo(s,-f*.5)
   for(let v=-f*.5;v<f*.5+.1;v+=.067)g.lineTo(s+.104*cos(v*4+s*5),v)
  }
  g.strokeStyle='rgba(218,254,243,.31)';g.lineWidth=.017;g.stroke()
  g.restore()
 }
}
function piscinaRes(d){
 const {b,alta}=obra(d,terrazaRes)
 b(0,.05,0,17.1,1.71,12.3,piso)
 if(alta)d.losa(0,.917,0,17.1,12.3,sueloRes,true)
 else for(const [x,z,w,f] of vasosRes)b(x,.909,z,w,.041,f,0x36aebf)
 b(0,2.02,6,17.12,2.39,.28,blanco)
 b(4.06,2.04,5.82,5.74,2.46,.164,0xbaaa93)
 b(4.06,2.69,5.66,4.9,.09,.26,aluminio)
 // Bastidores de madera, toldos de lamas y tumbonas.
 for(const [x,z] of [[-3.85,4.42],[4.38,-4.37],[-3.18,-4.37]]){
  for(const s of lados)for(const r of lados)b(x+s*1.61,2.12,z+r*1.12,.113,2.48,.113,0x9e7148)
  for(const r of lados)b(x,3.39,z+r*1.12,3.51,.12,.138,0x896547)
  if(!alta){b(x,3.41,z,3.47,.075,2.28,0xb69069);continue}
  for(let j=-10;j<=10;j++)b(x+.161*j,3.46,z,.088,.087,2.42,0xb08b64)
  for(let j=0;j<13;j++)b(x-1.61,1.16+j*.166,z,.071,.111,2.23,0xa57b56)
  for(const s of lados){
   b(x+.53*s,1.21,z,.59,.121,1.88,0x867566)
   b(x+.53*s,1.44,z+.79,.58,.42,.11,basalto)
  }
 }
 if(!alta)return
 for(const [x,z] of [[-.96,1.66],[-4.81,-2.25],[5,-2.61]])for(const s of lados){
  d.tronco(x+s*.346,1.138,z,.035,.035,.52,aluminio)
  d.tronco(x+s*.346,1.138,z+.326,.035,.035,.52,aluminio)
  d.viga(x+s*.346,1.389,z,x+s*.346,1.389,z+.326,.035,aluminio)
 }
 for(let i=-7;i<=7;i++)d.tronco(i*1.13,1.44,-6,.031,.031,1.06,aluminio)
 b(0,1.99,-6,17.02,.079,.076,aluminio)
}

function edificar(d,t){
 if(t.length===6)casa(d,t)
 else anexo(d,t)
}
const reserva=visita('reserva','Reserva de San Bernardo','Carrera 52 #99A-168',490951145,
 pRes,[7.15,29.2,8.02,.14,-.07],parcelas.concat(anexos),edificar,resAcceso,[
  rect(pRes,3.61,-.05,13.87,.59),rect(pRes,3.82,-2.15,2.86,7.54),
  rect(pRes,-3,-2.86,.73,5.72),rect(pRes,10.28,-2.86,.84,5.73),
  rect(terrazaRes,0,0,17.1,12.3)
 ])
export const buenaFotos=[balcones,palmetto,portobelo,allegro,murano,brizzo,alameda,toledo,reserva]
