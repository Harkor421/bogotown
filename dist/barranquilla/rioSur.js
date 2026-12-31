// Altos de Riomar. El eje local +Z mira a la vía. Ver las referencias y
// las medidas pendientes en source/barranquilla/norte/rioSur.md.
const {sin,cos,atan2,PI,hypot}=Math
const humo=0x453f43,metal=0x302e30,cristal=0x3e5165,azul=0x2c4058,
      marfil=0xfdf9ee,arena=0xd0c2ac,blanco=0xf3f0e8,crema=0xeee1c4

function herramientas(d){
 const caja=(x,y,z,w,h,l,c,a=0)=>d.caja(x,y,z,w,h,l,a,c)
 function ventana(x,y,z,w,h,n,c=cristal){
  caja(x,y,z,w,h,.128,c)
  if(!d.detalle)return
  for(let i=0;i<=n;i++)caja(x+w*(i/n-.5),y,z+.077,.048,h,.055,humo)
  for(const s of [-1,1])caja(x,y+s*h*.5,z+.077,w+.06,.052,.056,metal)
 }
 // La carpintería de los costados es aproximada. Los frentes quedan
 // libres para las galerías retranqueadas y las ventanas en esquina.
 function costados(w,z,y,lados=[-1,1]){
  for(const s of lados)for(const p of [-9.37,-6.02,-.57,4.01,7.05]){
   const l=p>0?1.94:1.48
   caja(s*(w+.027),y,p,.089,1.55,l,p<0?azul:cristal)
   if(!d.detalle)continue
   caja(s*(w+.086),y,p,.06,1.566,.057,humo)
   caja(s*(w+.072),y-.779,p,.16,.086,l+.16,arena)
  }
  for(const s of lados)caja(s*w*.54,y,z-.027,2.606,1.54,.106,cristal)
 }
 function jardin(x,z,w,y){
  caja(x,y-.52,z,w,1.04,.645,arena)
  if(!d.detalle)return
  const n=Math.ceil(w*3.9)
  for(let k=0;k<n;k++){
   const u=x+w*((k+.5)/n-.5)
   d.esfera(u,y+.133,z,.219,.198+.048*sin(k*19.5),.281,k%3?0x497035:0x81954c)
  }
 }
 return {caja,ventana,costados,jardin}
}

// Dos vuelos de distinta profundidad. El listón verde gira en la esquina
// de la losa. Sobre ésta hay una celosía de hojas y dos cordones de borde.
function valleReal(d){
 d.orientar(-2337.2,-1699,-.3835)
 const {caja,ventana,costados,jardin}=herramientas(d)
 const piedra=0xd7c8ae,verde=0x547762,menta=0x91a28a,terracota=0xaf5943
 caja(0,7.9,-1.484,10.14,17.8,22.72,crema)
 caja(-3.851,7.94,11.22,2.472,17.92,2.793,piedra)
 caja(3.015,7.861,10.919,.74,17.77,2.222,piedra)
 caja(5,7.818,10.104,.16,17.636,.675,crema)
 // Encuentro redondeado del muro pétreo con la ventana del mirador.
 d.tronco(-2.618,8.26,12.34,.279,.279,17.322,piedra)
 if(d.detalle){
  for(let j=0;j<18;j++){
   const y=1.017+j*.898
   caja(-3.845,y,12.621,2.465,.017,.014,0xb8aa93)
   caja(-3.845+(j%2?.388:-.33),y+.446,12.622,.016,.884,.016,0xc2b298)
   caja(3.014,y,12.039,.734,.018,.014,0xb8aa93)
  }
 }
 function vuelo(x,p,w,f,y,ultimo,calado=true){
  const radio=.344,b=x+w-radio
  caja(x+(w-radio)*.5,y,(p+f)*.5,w-radio,.31,p-f,crema)
  caja(b+radio*.5,y,(p+f-radio)*.5,radio,.309,p-f-radio,crema)
  const puntos=[[x,p],[b,p]],n=d.detalle?5:2
  for(let j=1;j<=n;j++){
   const t=PI*j/(2*n)
   puntos.push([b+radio*sin(t),p-radio*(1-cos(t))])
  }
  puntos.push([x+w,f])
  for(let i=1;i<puntos.length;i++){
   const [u,v]=puntos[i-1],[U,V]=puntos[i],a=atan2(v-V,U-u),l=hypot(U-u,V-v)
   function perfil(h,r,t,c,o=0){
    caja((u+U)/2+o*sin(a),y+h,(v+V)/2+o*cos(a),l+.021,r,t,c,a)
   }
   perfil(.034,ultimo?.493:.244,.149,crema,-.054)
   perfil(ultimo?.225:-.13,.124,.155,ultimo?arena:verde,-.033)
   if(d.detalle&&!ultimo)perfil(-.209,.056,.127,menta,-.036)
   if(ultimo||!calado)continue
   perfil(.864,.105,.125,marfil,-.076)
   perfil(.215,.104,.114,marfil,-.076)
   if(!d.detalle)perfil(.538,.255,.084,marfil,-.074)
  }
  if(ultimo||!calado||!d.detalle)return
  const nFlores=Math.round((w-radio)/.536),paso=(w-radio)/nFlores
  for(let m=0;m<nFlores;m++){
   const centro=x+(m+.5)*paso
   d.esfera(centro,y+.539,p-.079,.098,.092,.065,marfil)
   for(const s of [-1,1])for(const t of [-1,1]){
    const u=centro+s*paso*.442,v=y+.54+t*.278
    d.viga(centro,y+.54,p-.083,u,v,p-.083,.042,marfil)
    d.viga(centro+s*paso*.369,y+.544+t*.046,p-.081,u,v,p-.081,.035,marfil)
   }
  }
  for(let i=.18;i<p-f-.22;i+=.281)caja(x+w-.078,y+.542,p-i,.081,.626,.069,marfil)
 }
 for(let j=0;j<=4;j++){
  const y=4.62+j*2.988
  vuelo(-2.597,12.708,2.998,9.82,y,j===4,false)
  vuelo(.259,12.335,2.478,9.84,y,j===4)
  vuelo(3.328,11.316,1.733,9.83,y,j===4)
  if(j===4)break
  costados(5.07,-12.844,y+1.568)
  caja(-1.12,y+1.469,10.825,2.853,2.869,2.039,crema)
  ventana(-1.086,y+1.446,11.916,2.829,2.338,4,j%3?0x3b3c42:0x3e4653)
  caja(.335,y+1.462,10.967,.116,2.334,1.864,azul)
  ventana(1.559,y+1.46,9.93,1.933,2.515,2,azul)
  ventana(4.172,y+1.461,9.93,1.229,2.52,2,cristal)
  if(d.detalle){
   for(const h of [.461,.811])caja(-1.055,y+h,12.282,2.813,.04,.041,metal)
   for(const u of [-2.356,-.984,.267])caja(u,y+.5,12.286,.041,.77,.04,metal)
  }
 }
 caja(-.22,16.931,-1.46,9.799,.305,22.536,crema)
 caja(.497,17.624,-3.069,3.48,1.214,4.855,arena)
 // Vestíbulo alto sobre el talud, escalinata y puerta de reja negra.
 ventana(.075,3.192,9.938,4.49,2.481,5,azul)
 caja(.526,1.259,11.299,4.25,1.647,3.17,terracota)
 caja(3.713,1.052,14.089,3.9,1.572,5.815,0x849449)
 for(let k=0;k<7;k++){
  const y=1.988-k*.155
  caja(.54,y-.629,13.021+k*.395,2.436,1.258,.397,terracota)
  if(d.detalle)caja(.54,y-.011,13.207+k*.395,2.456,.041,.058,0xe0b789)
 }
 d.adoquin(.549,17.966,2.471,4.836,terracota)
 d.adoquin(-3.461,16.955,5.05,7.56,0xd0b8a0)
 jardin(-3.527,13.225,3.678,1.514)
 jardin(4.044,17.915,4.215,1.417)
 for(const [x,w,y] of [[.54,2.565,.867],[4.034,4.31,1.413]]){
  caja(x,y+1.922,17.882,w,.065,.069,metal)
  caja(x,y+.08,17.882,w,.074,.069,metal)
  if(!d.detalle)continue
  const n=Math.ceil(w/.165)
  for(let i=0;i<=n;i++)caja(x+w*(i/n-.5),y+.994,17.882,.032,1.926,.037,metal)
 }
 caja(-.827,1.561,17.889,.17,2.743,.17,metal)
 if(d.detalle){
  caja(-.826,2.33,18.019,.171,.305,.104,0x272528)
  for(let k=0;k<4;k++)caja(-.824,2.372-.043*k,18.076,.074,.016,.015,arena)
 }
 // Copas podadas en la línea del andén. No atraviesan el acceso peatonal.
 for(const x of [-5.123,-1.627,4.009]){
  d.tronco(x,2.311,19.297,.126,.101,3.102,0x624834)
  for(let k=-1;k<=1;k++)d.esfera(x+k*.674,3.994,19.297,1.049,.735,.888,k?0x415e2e:0x476b31)
 }
 d.orientar()
}

// Bariloche. El remate es un arco de poca flecha sobre una cornisa recta.
// Los calados de ambos balcones dejan pasar la luz entre las diagonales.
// Los balcones que miran al hotel se ven desde dos extremos de la calle 94.
// +Z es la calle, -X el patio de Med Suites. El frente de cada antepecho
// sigue un arco rebajado con el pasamanos a la misma distancia del borde.
function balconesHotel(d,caja,y,j){
 const lateral=0x92948d,base=0xdedace
 caja(-4.232,y+1.423,-.987,.084,3.012,24.317,lateral)
 for(const [z,w] of [[-5.48,.683],[-3.04,1.637],[.927,.69],[5.613,1.084]]){
  caja(-4.305,y+1.637,z,.073,w<1?1.48:.56,w,metal)
  if(d.detalle)caja(-4.341,y+1.632,z,.037,w<1?1.48:.561,.026,humo)
 }
 for(const [z,w] of [[-7.919,2.016],[-1.255,2.34],[3.223,2.59],[8.178,2.154]]){
  caja(-4.316,y+1.26,z,.128,2.621,w-.217,azul)
  caja(-4.815,y-.076,z,1.242,.239,w,base)
  caja(-4.631,y+.267,z-.486*w,.804,.59,.102,blanco)
  const n=d.detalle?5:3,r=1.6*w,delta=2*Math.asin(.49*w/r)/n
  for(let i=0;i<n;i++){
   const a=(i+.5-n*.5)*delta
   const x=-5.262-r*(cos(a)-cos(delta*n*.5)),v=z+r*sin(a),l=r*delta+.016
   caja(x,y+.087,v,.116,.584,l,marfil,a)
   caja(x+.02,y+1.063,v,.071,.039,l,humo,a)
   if(d.detalle){
    d.cristalClaro(x+.043,y+.694,v,.038,.662,l-.009,0x8aa1ae,a)
    if(i%2===0)caja(x+.015,y+.707,v,.037,.69,.029,humo)
   }
  }
  for(const s of [-1,1]){
   caja(-4.791,y+.075,z+s*w*.49,1.036,.571,.081,marfil)
   caja(-4.785,y+1.061,z+s*w*.49,1.058,.043,.04,humo)
   d.cristalClaro(-4.786,y+.69,z+s*w*.49,1.031,.68,.04,0x889ca6)
  }
  if(j===3)caja(-4.82,y+2.853,z,1.279,.474,w,marfil)
 }
 // Hueco de servicio y caja de aire en el paño del fondo.
 if(j===0||j===1){
  caja(-4.631,y+.427,-5.478,.662,.604,.739,0xcac6bd)
  d.redondo(-4.976,y+.427,-5.478,.041,.234,.227,0x83857e)
 }
 // En el testero trasero se distingue una baranda calada junto a la esquina.
 caja(-3.104,y+1.467,-13.192,1.884,2.534,.078,azul)
 caja(-3.128,y+.063,-13.578,2.227,.412,.853,marfil)
 caja(-3.128,y+.902,-13.941,2.227,.142,.121,marfil)
 for(const s of [-1,1])caja(-3.1+s*1.03,y+.596,-13.941,.164,.671,.124,marfil)
 if(d.detalle)for(let k=0;k<7;k++){
  const u=-4.056+k*.275
  for(const s of [-1,1])d.viga(u,y+.535+s*.24,-13.939,u+.277,y+.535-s*.24,-13.939,.025,marfil)
 }
}

function bariloche(d){
 d.orientar(-2704.7,-1101,-2.135)
 const {caja,ventana,costados,jardin}=herramientas(d)
 const perla=0xe0dcd3,gris=0xc5bfb3,baldosa=0xc8a089
 caja(0,7.3,-1.01,8.419,16.6,24.287,blanco)
 caja(0,9.44,12.017,4.029,12.321,1.935,blanco)
 caja(0,3.246,12.027,8.45,.342,2.399,perla)
 caja(0,15.599,12.093,8.471,.391,2.313,blanco)
 for(let j=0;j<4;j++){
  const y=3.466+j*3
  costados(4.21,-13.154,y+1.496,[1])
  balconesHotel(d,caja,y,j)
  ventana(0,y+1.781,13.011,.968,.338,2,metal)
  if(d.detalle)for(let k=0;k<5;k++){
   caja(0,y+.26+.606*k,12.998,4.042,.019,.038,gris)
  }
  for(const s of [-1,1]){
   const x=s*3.109
   ventana(x,y+1.417,11.184,1.925,2.664,3,j%3?azul:cristal)
   caja(x,y-.101,12.131,2.192,.287,2.139,perla)
   caja(x,y+.1,13.111,2.236,.166,.199,marfil)
   caja(x,y+.942,13.111,2.258,.147,.231,marfil)
   caja(s*4.124,y+.491,12.082,.167,.982,1.955,blanco)
   for(const u of [-1,1])caja(x+u*1.02,y+.533,13.108,.119,.839,.179,marfil)
   if(!d.detalle){
    caja(x,y+.476,13.077,1.983,.463,.101,perla)
    continue
   }
   for(const t of [-1,1])for(let k=0;k<6;k++){
    const u=x-.963+.32*k,v=u+.32
    for(const b of [-1,1]){
     const h=y+.53+b*.172
     d.viga(u,h+t*.173,13.096+t*.021,v,h-t*.173,13.096+t*.021,.035,marfil)
    }
   }
  }
 }
 caja(0,15.923,12.211,4.634,.286,1.923,perla)
 const n=d.detalle?20:6
 for(let j=0;j<n;j++){
  const t=i=>i*2/n-1,h=i=>16.033+.391*(1-t(i)**2)
  d.viga(2.166*t(j),h(j),13.101,2.166*t(j+1),h(j+1),13.101,.091,blanco)
  const alto=h(j+.5)-15.975
  caja(2.166*t(j+.5),15.975+alto*.5,12.996,4.338/n,alto,.144,perla)
 }
 caja(-.716,16.106,-3.187,3.606,1.054,4.465,perla)
 // Pórtico cargado hacia la derecha. Letrero oscuro sobre dintel claro.
 caja(-1.92,1.402,11.979,4.42,3.594,1.937,perla)
 ventana(-2.79,1.869,12.976,1.531,1.969,2,azul)
 ventana(1.738,1.718,11.174,2.861,2.84,3,azul)
 caja(3.779,1.417,12.764,.808,3.785,3.755,perla)
 caja(1.804,3.174,13.851,4.889,.87,1.712,blanco)
 caja(1.808,2.744,14.562,4.891,.082,.334,gris)
 caja(1.681,.104,12.91,3.532,.744,3.606,baldosa)
 caja(1.693,.062,14.931,3.602,.622,.551,arena)
 d.panel(1.827,3.183,14.735,0,2.89,.483,'bariloche-94',g=>{
  g.font='bold 98px Arial';g.fillStyle='#633627';g.textAlign='center'
  g.fillText('BARILOCHE',512,99,934)
 })
 if(d.detalle){
  for(const x of [1.519,1.703])caja(x,1.584,11.299,.054,.666,.066,arena)
  caja(3.943,1.921,14.673,.185,.287,.107,metal)
  for(let k=0;k<14;k++)caja(3.654,1.653,11.44+k*.219,.68,2.88,.08,0xa39381)
 }
 jardin(-2.791,13.721,4.051,.759)
 jardin(-3.19,16.286,3.174,.704)
 d.arbol(-3.904,16.303,6.177,'palma')
 d.adoquin(1.665,18.273,3.569,6.281,baldosa)
 d.orientar()
}

const galeria='https://cl.theinformationspot.com/c/barranquilla/edificio-de-apartamentos/'
export const rioSur=[
 {id:'riomar-valle-real',n:'Edificio Valle Real',dir:'Carrera 57 #94-34 · Altos de Riomar',
  x:-2346.46,z:-1676.05,a:atan2(9.26,22.95),elevacion:-.249,radio:113,
  ocultar:[[-2337.2,-1699]],dibujar:valleReal,alcance:'Frente, balcones y antejardín',
  edificio:{x:-2337.2,z:-1699,h:16.8,ancho:10.25,encuadre:.518,nombre:'Edificio Valle Real'},
  fuente:galeria+'edificio-valle-real'},
 {id:'riomar-bariloche',n:'Edificio Bariloche',dir:'Calle 94 #51B-58 · Altos de Riomar',
  x:-2726.64,z:-1114.89,a:atan2(21.94,-13.89),elevacion:-.246,radio:113,
  ocultar:[[-2704.7,-1101]],dibujar:bariloche,
  perspectivas:[{vista:'balcones',nombre:'Costado desde Med Suites',origen:[-2699.5,-1118.1],
   ojo:[-2680.254,7.01,-1111.962],rumbo:-1.870662,inclinacion:-.094,campo:54}],
  alcance:'Coronación, calados, entrada y balcones hacia el patio de Med',
  edificio:{x:-2704.7,z:-1101,h:15.6,ancho:8.52,encuadre:.493,nombre:'Edificio Bariloche'},
  fuente:galeria+'edificio-bariloche'}
]
