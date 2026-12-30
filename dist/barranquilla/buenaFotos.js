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

// Dos prismas de ladrillo sobre ejes oblicuos. La barra vertical de
// ventanas de las escaleras baja hasta el acceso acristalado.
function balTorres(d,t){
 const {b,ventana,terraza,remate,alta}=obra(d,t)
 const h=3.04,H=20*h+3.67,f=t[3]
 b(0,H/2-1,0,38.34,H+2,f*2,ladrillo)
 b(0,H/2,-.41,4.16,H+3.47,f*2+.94,cobre)
 b(0,H/2,f+.38,2.33,H+1,.89,0x486c71)
 b(0,H/2,f+.855,.11,H+1,.093,cal)
 for(const s of lados){
  b(s*1.33,H/2,f+.46,.53,H+2.5,.97,0xce825d)
  b(s*12.24,H/2,f+.34,1.38,H+.88,.88,0x9e4839)
  b(s*18.87,H/2,f+.59,.61,H+.48,1.23,ladrillo)
  b(s*16.62,H/2,-f-.24,.83,H+.65,.72,ladrillo)
 }
 for(let i=0;i<20;i++){
  const y=3.67+i*h
  b(0,y,f+.848,2.31,.48,.102,estuco)
  for(const s of lados){
   ventana(s*4.14,y+1.42,f,2.39,1.55,tono(i,s),i<6)
   ventana(s*8.38,y+1.48,f,3.36,1.88,tono(i+2,s),i<6)
   ventana(s*15.94,y+1.2,f,5.41,2.42,tono(i+3,s))
   terraza(s*15.8,y,f,5.53,1.34,arena,0x8b806e)
   ventana(s*10.45,y+1.48,-f,9.36,1.72,tono(i,s+4))
   if(alta){
    ventana(s*3.55,y+1.41,-f,2.23,1.53,tono(i+1,s))
    b(s*19.18,y+1.46,-.53,.12,1.32,1.43,tono(i,s))
    b(s*7.29,y+.59,f+.05,7.99,.12,.177,cobre)
   }
  }
 }
 remate(H,38.34,2*f,0xa34e40)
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
 [-3164.8,-1572.9,-1.539],[0,13.4,6.24,-5,-.373],
 [[-3142.7,-1544.8,-1.818,5.94],[-3133.8,-1607.4,-2.447,6.42]],balTorres,balAcceso)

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
 pPal,[-4.46,14.52,-2.45,-2.03,-.181],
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
     b(r*w/2,y+1.35,s*10,.12,1.72,4.74,tono(i,r))
     ventana(r*10.36,y+1.36,s*15.1,1.37,1.42,tono(i+1,r))
    }
   }
  }
  remate(H,w,9.6,estuco,0,s*9.76)
 }
 b(0,H+.53,0,9.56,2.34,8.33,gris)
}
function porAcceso(d,p){
 const {b,placa,gradas,jardin,lobby,alta}=obra(d,p)
 b(.12,2.5,-6.84,16.78,6.65,4.84,cal)
 lobby(14.44,1.16,-4.37,4.1)
 b(-1.55,4.85,-2.71,11.63,.41,6.24,cal)
 gradas(-1.58,-.26,8.81,8)
 b(-1.58,.41,-3.69,9.49,1.6,1.79,estuco)
 for(const s of lados){
  d.tronco(-1.55+s*4.55,2.16,-1.21,.24,.24,5.01,arena)
  jardin(11.67*s,-1.97,6,6.51)
 }
 b(5.59,.92,-2.55,5,2.72,3.12,arena)
 placa('PORTOBELO',5.59,1.82,-.96,4.49)
 placa('CALLE 99   58 - 99',5.59,1.26,-.96,3.08)
 if(!alta)return
 for(let i=0;i<12;i++)b(-6.86+i*1.23,4.45,-4.18,.076,2.08,.21,aluminio)
 for(const x of [-5.1,-2.66,-.22,2.22])b(x,4.619,-1.16,.23,.069,.23,0xffefbc)
}
const pPor=[-2758,-2045,1.06]
const portobelo=visita('portobelo','Portobelo','Calle 99 #58-99',696277616,pPor,[-7,28,1,-11,-.365],
 [[-2782.2,-2064.8,-.432,33],[-2833.1,-2083.7,-.414,36.4],[-2886.5,-2101.5,-.494,35.6]],
 porTorres,porAcceso,[rect(pPor,0,-6,16.61,4.04),rect(pPor,5.59,-2.55,5,3.12)])

// El centro de la tercera planta cae en el patio. El ancla queda en su puente.
portobelo.ocultar[2]=[-2882,-2099]

// Allegro. Núcleo de ladrillo a la vista, balcones corridos con
// antepechos blancos y un vano alto de ventanas pequeñas en la medianera.
function aleTorres(d,t){
 const {b,ventana,terraza,remate,alta}=obra(d,t)
 const H=58.47,w=t[3],f=t[4],l=t[5]
 b(0,H/2-1,f-l/2,w,H+2,l,0xb3674f)
 b(t[6],H/2-1,-l/2,w+2*t[6],H+2,2*f-l,cobre)
 b(-w*.38,H/2,f-.15,w*.24,H+1.93,1.03,ladrillo)
 b(.11*w,H/2,f-.42,.72*w,H,1.51,cal)
 for(const x of [-.259,-.105,.472])b(x*w,H/2,f+.76,.65,H+1.06,1.72,cal)
 for(let i=0;i<18;i++){
  const y=3.52+i*3.04
  ventana(-.38*w,y+1.54,f+.41,1.58,1.36,tono(i,0))
  for(const [x,a] of [[-.18,.127],[.181,.536]]){
   ventana(w*x,y+1.14,f+.35,w*a,2.34,tono(i,x<0?3:4))
   terraza(w*x,y,f+.33,w*a,1.56,cal,0x688185)
   b(w*x,y+.15,f+1.86,w*a,.53,.19,cal)
  }
  for(const s of lados){
   ventana(s*(w*.2+t[6]*.42)+t[6],y+1.45,-f,11.17,1.61,tono(i,s))
   b(s*w/2,y+1.4,f-4,.14,1.29,1.76,tono(i,s))
   if(alta&&s===1)for(let j=0;j<4;j++)b((-1+j*4.63),y+1.37,f+.42,.126,2.46,.13,aluminio)
  }
 }
 remate(H,w,l,cal,0,f-l/2)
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
 [[-2992.4,-1982.7,.035,40.52,9.24,9.07,-2.79],[-2946.3,-1977.1,-.31,40.4,9.31,8.54,3.58]],aleTorres,aleAcceso)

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

function briTorres(d,t){
 const {b,ventana,terraza,remate,alta}=obra(d,t)
 const H=50.17
 b(2.5,H/2-1,0,11,H+2,8.1,gris)
 for(const s of lados){
  b(0,H/2-1,s*6.72,30.51,H+2,7.61,cal)
  b(-9.05,H/2,s*10.64,2.4,H+1.09,.69,cobre)
  b(10.74,H/2,s*10.58,1.81,H+.62,.46,0xce7853)
  // En la plaza se ven piezas de ladrillo que giran sobre los extremos
  // de las alas. Entre ambas queda el paño de ventanas apaisadas.
  for(const j of lados){
   b(j*15.359,H*.5,s*9.464,.686,H+.341,2.093,cobre)
   b(j*15.381,H*.5,s*3.864,.791,H+.347,1.776,0xca805b)
   if(alta)b(j*15.357,2.429,s*6.674,.323,3.854,3.337,agua)
  }
  for(let i=0;i<15;i++){
   const y=4.42+i*3.04
   for(const r of lados){
    ventana(r*12.94,y+1.46,s*10.56,2.54,1.57,tono(i,r+s),i<5)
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
  b(.092,3.928,s*11.416,28.484,.196,1.994,estuco)
  b(.036,2.081,s*10.569,25.634,2.995,.124,0x3d5f64)
  if(alta)for(let k=-9;k<=9;k++)b(k*1.398,2.074,s*10.684,.079,3.062,.162,aluminio)
  remate(H,30.5,7.61,cal,0,s*6.72)
 }
}
function briAcceso(d,p){
 const {b,placa,lobby,jardin,alta}=obra(d,p)
 b(0,2.54,-7,24,6.38,4.04,0xe6e8e6)
 b(0,1.05,-4.94,22.13,3.51,.16,noche)
 lobby(8.9,0,-4.78,2.83)
 b(-4.8,2.81,-4.7,1.24,6.28,.21,cobre)
 b(0,4.04,-4.85,21.3,1.97,.79,cal)
 // El nombre de la fachada lleva una sola z. La ficha cartográfica usa «Brizzo».
 placa('BRIZO',0,3.93,-4.392,2.96)
 placa('CALLE 99 No. 58-46',0,3.44,-4.392,2.68)
 for(const s of lados){
  const x=.27*s
  d.viga(x-.32,4.53,-4.35,x+.32,4.81,-4.35,.082,s<0?0x509777:0x00858f)
 }
 b(4.75,.26,-3.79,5.16,1.39,1.21,arena)
 b(4.74,1.66,-4.04,5.13,1.45,.21,0x2c505b)
 // Isla ajardinada, lector y reflector junto al carril fotografiado.
 b(-3.117,.039,1.667,1.459,.403,4.126,estuco)
 b(-3.081,.258,1.636,1.337,.26,3.968,0x738443)
 b(-2.987,.729,3.294,.179,1.472,.192,0x1f2a2a)
 if(alta){
  b(-2.973,1.299,3.428,.232,.333,.113,0x343b39)
  b(-2.981,1.328,3.495,.161,.143,.047,aluminio)
  b(-2.624,.451,3.366,.229,.219,.18,basalto)
  b(-2.619,.469,3.476,.189,.143,.056,cal)
  for(let j=0;j<9;j++){
   for(const s of lados)d.esfera(-3.102+s*.348,.379+.043*cos(j*1.32),.031+j*.356,.367,.274,.346,
    j%3?0x9cac45:0xa3ad5b)
  }
  for(const x of [3.54,5.91]){
   b(x,.65,-2.66,1.67,.15,.55,estuco)
   for(const s of lados)b(x+.67*s,.31,-2.66,.12,.75,.52,gris)
  }
  for(const s of lados){
   for(let i=0;i<3;i++)d.arbol(s*(10.55+i),-1.31-.67*(i%2),6.36+i*.61,'palma')
   for(let i=0;i<11;i++)b(s*5.5,.23+i*.14,-3.46,5.52,.058,.09,0x684734)
  }
 }
 for(const r of lados){
  b(r*10.36,2.67,-.72,.41,6.74,.49,cal)
  b(0,5.72,-3.66+r*2.57,21.31,.62,1.56,cal)
  jardin(12.94*r,-2.84,4.26,8.03)
 }
 for(let j=-1;j<2;j++)b(9.26*j,5.72,-3.66,2.78,.61,3.61,cal)
 for(const s of lados){
  const x=s*4.63
  for(let i=0;i<20;i++){
   const a=i*PI*.1
   b(x+2.97*cos(a),5.68,-3.66+1.74*sin(a),.99,.57,.17,0xa0a5a3,atan2(1.74*cos(a),2.97*sin(a)))
  }
  for(let i=-8;i<=8;i++){
   const h=1.73*Math.sqrt(1-(i*.35/2.97)**2)
   b(x+i*.35,5.71,-3.66,.093,.18,h*2,basalto)
   for(const r of lados)b(x+i*.35,5.72,-3.66+r*(1.78+h)/2,.356,.56,1.8-h,cal)
  }
  if(alta)for(let i=0;i<3;i++)b(x+i-.97,.77,-4.18,.29,1.67,.29,gris)
 }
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
const brizzo=visita('brizzo','Brizo','Calle 99 #58-46',677562758,pBri,[5,24,0,-5,-.093],
 [[-2699.7,-1921.2,2.7],[-2650.8,-1950.5,2.84],[-2732.7,-1936.8,2.7+PI]],briTorres,briAcceso,
 [rect(pBri,0,-6.97,23.76,4.14)])

const [bx,bz]=punto([-2732.7,-1936.8,2.7+PI],-5.948,-10.844)
brizzo.perspectivas=[
 {vista:'balcon',nombre:'Balcón hacia Bonavista',origen:[-2732.7,-1936.8],
  ojo:[bx,21.051,bz],rumbo:64.83*PI/180,inclinacion:-.008,campo:86}
]

instalarPlazoleta(brizzo)

// La rampa del patio termina en la esquina que deja libre la torre.
// La foto enseña el cerramiento lateral y el pasillo hasta el núcleo
// ciego. Se conservan las ocho plantas del modelo y el contorno OSM.
function alaTorres(d,t){
 const {b,ventana,terraza,remate,alta}=obra(d,t)
 const blanco=0xf2efe8,marfil=0xe5d3a1,sombra=0x938e80,humo=0x537775
 const principal=0xece9e0
 b(-7.65,11.6,.04,88.63,27.08,16.08,principal)
 remate(25.16,88.63,16.08,estuco,-7.65,.04)
 // El cuerpo bajo la galería queda 1,44 m por detrás de la baranda.
 b(44.37,11.6,-3.613,15.35,27.08,8.774,0xd0c4ad)
 b(38.904,11.6,1.414,4.521,27.08,1.703,marfil)
 b(50.167,11.6,1.573,3.787,27.08,2.043,principal)
 remate(25.16,15.35,10.22,estuco,44.37,-2.89)
 // Paños de las habitaciones que dan al bulevar y al patio.
 for(let j=0;j<4;j++){
  const k=22.1575,m=-51.965+k*(j+.5)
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
   ventana(m,y+1.46,-8,k*.78,1.75,tono(i+2,j))
   if(alta){
    b(m,y+1.33,8.227,.21,2.6,.24,cal)
    for(const s of lados){
     b(m+s*3.128,y+1.258,8.217,1.417,2.562,.296,blanco)
     d.perfiles(m+s*4.883,y+1.284,8.197,3.194,2.358,.044,3,false,blanco)
    }
   }
  }
 }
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
function alaAcceso(d,p){
 const {b,placa,alta}=obra(d,p)
 const crema=0xe2c592,musgo=0x536f37
 // Muro curvo con una moldura de mayor espesor y un pequeño distintivo.
 d.ventanaArco(-6.61,.641,-.511,4.166,2.657,.595,0xbfa06e)
 d.ventanaArco(-6.61,.62,-.463,3.922,2.551,.576,crema)
 b(-6.61,.034,-.534,4.325,.405,.871,0xc3a779)
 placa('Alameda',-6.61,1.014,-.141,2.825,false,true)
 placa('Campestre',-6.61,.731,-.141,1.914,false,true)
 b(-6.61,1.53,-.136,.318,.327,.086,0xf1e5c5)
 if(alta){
  for(const i of lados){
   d.viga(-6.61,1.438,-.081,-6.61+.134*i,1.641,-.081,.019,basalto)
   b(-6.61+i*1.851,.81,-.148,.081,1.479,.066,0xc9af85)
  }
 }
 // Tramos macizos cortos y barrotes del lado del jardín. Se deja libre
 // el carril que desemboca en la calle frente al monolito.
 for(const [u,l] of [[-9.572,1.856],[-3.565,1.873],[5.994,6.472]]){
  b(u,-.055,-.405,l,.581,.288,estuco)
  for(const y of [.31,1.83])b(u,y,-.405,l,.058,.102,cal)
  for(const s of lados)b(u+s*(l*.5-.045),.823,-.405,.126,2.356,.139,cal)
  const n=Math.ceil(l/(alta?.151:.45))
  for(let j=1;j<n;j++)b(u+l*(j/n-.5),1.055,-.413,.052,1.547,.055,cal)
 }
 for(const [u,w] of [[-3.655,1.284],[5.373,4.785]]){
  b(u,.193,.089,w,.658,.688,musgo)
  if(alta)for(let j=.154;j<w;j+=.285)
   d.esfera(u-w*.5+j,.561+.059*sin(j*12),.097,.233,.208,.382,cos(j*8)<0?0x385e35:musgo)
 }
 for(const u of [3.293,7.909]){
  d.tronco(u,1.155,.124,.056,.056,2.843,cal)
  d.tronco(u,2.541,.124,.278,.075,.127,cal)
  d.esfera(u,2.439,.124,.112,.135,.119,0xf0e9b7)
 }
 d.arbol(5.145,-1.827,5.713,'palma')
 d.arbol(5.75,-1.797,4.446,'palma')
}
const alameda=visita('alameda','Alameda Campestre','Carrera 64 #98-90',677562759,
 ejeAlameda,[4,19,-3,-8,-.245],
 [[-2550.2,-2162.6,.759]],alaTorres,alaAcceso,
 [rect(ejeAlameda,-6.61,-.511,4.166,.595),rect(ejeAlameda,5.994,-.405,6.472,.29)])


alameda.alcance='Costado de la rampa según foto · repetición de vanos y cara al bulevar estimadas'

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
