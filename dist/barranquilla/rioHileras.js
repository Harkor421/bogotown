import {recintoCasas,dibujarRecinto} from './recintosNorte.js'
// Villa Margarita II. Dos huellas alargadas con el pasillo 96953 entre
// ellas. El rótulo, el acceso y los dos porches visibles están documentados
// en source/barranquilla/norte/rioHileras.md.
const {cos,sin}=Math
const X=-2098.8,Z=-2041.9,A=-.46782
const punto=(x,z)=>[X+x*cos(A)+z*sin(A),Z-x*sin(A)+z*cos(A)]
const caja=d=>(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
const estuco=0xeee4ce,cal=0xf6f2e7,piedra=0xb1a79d,gris=0x99948e,
      vidrio=0x475151,hierro=0x373031,cedro=0x8c4e32
const jardin=[0x436433,0x6d8444,0x315c39,0x809549]
const recinto=recintoCasas(-642094092,[X,Z,A],[-6.051,24.551,-27.643,26.76],
 [[10.09,4.82]],[[10.09,26.76,10.174,-23.93]])
recinto.solidos.push([...punto(12.525,24.87),...punto(16.964,24.87),...punto(16.964,26.81),...punto(12.525,26.81)])
// Orientación hacia el pasillo y dimensiones de las dos tiras construidas.
// Se conserva por separado el giro de cada una, con el extremo más cercano
// a la carrera en positivo para la primera y en negativo para la segunda.
const hileras=[
 [-2081.7,-2035,-2.053296,23.417,5.342,1],
 [X,Z,1.108796,24.147,5.329,-1]
]

function ventana(d,x,y,z,w,h,n,reja=false){
 const c=caja(d)
 c(x,y,z,w,h,.104,vidrio)
 if(!d.detalle)return
 for(let j=0;j<n;j++){
  const u=x+w*((j+.5)/n-.5)
  c(u,y+h*.184,z+.057,w/n-.07,h*.588,.023,j%2?0x807c71:0x918e84)
 }
 for(let j=0;j<=n;j++)c(x+w*(j/n-.5),y,z+.089,.054,h,.059,hierro)
 for(const s of [-1,1])c(x,y+s*h*.5,z+.099,w+.087,.078,.071,hierro)
 if(!reja)return
 d.perfiles(x,y,z+.16,w,h,.041,8,true,hierro)
 for(let j=0;j<n*3+1;j++)c(x+w*(j/(n*3)-.5),y,z+.156,.028,h,.043,hierro)
}

function jardinera(d,x,z,variacion){
 const c=caja(d)
 c(x,.031,z,4.799,.79,.661,0xbab3a1)
 c(x,.431,z,4.657,.036,.571,0x624f36)
 for(let i=0;i<9;i++){
  const h=.19+.089*sin(i*1.913+variacion)
  d.esfera(x-2.093+i*.518,.483+h*.5,z+.059*cos(i),.35,h,.299,jardin[(i+variacion)%4])
 }
 if(!d.detalle)return
 for(const s of [-1,1]){
  const u=x+1.801*s
  for(let j=-2;j<=2;j++)d.viga(u,.472,z,u+j*.126,1.002-.052*j*j,z+j*.037,.065,0x567232)
 }
 const u=x+1.209
 d.tronco(u,1.066,z,.051,.042,1.294,0x6d5037)
 d.esfera(u,1.933,z,.354,1.189,.361,0x3d5f33)
 for(let j=0;j<9;j++)d.esfera(x-1.31+.084*j,.817+.112*sin(j*4),z+.17,.076,.054,.068,j%2?0xc95d62:0xe78d88)
}

function asiento(d,x,z,t){
 const c=caja(d)
 c(x,.661,z,.525,.089,.503,t)
 c(x,.936,z-.211,.481,.512,.079,t)
 for(const s of [-1,1]){
  c(x+s*.241,.808,z,.048,.271,.457,t)
  for(const k of [-1,1])c(x+s*.203,.439,z+.193*k,.051,.389,.056,t)
 }
}

function porche(d,j,largo,f,lado){
 const c=caja(d),izq=lado<0
 const borde=f-.057,tono=j===1?(izq?0xd9d4c8:0xb8afa7):estuco
 // El vuelo del segundo piso da sombra al descansillo y a los vanos bajos.
 c(0,4.612,borde-.772,largo-.027,2.982,1.511,tono)
 c(0,3.058,borde-.787,largo-.039,.183,1.589,cal)
 c(0,6.149,borde-.692,largo-.034,.182,1.447,cal)
 c(-3.553,1.393,borde-.841,5.023,3.153,1.332,estuco)
 c(-3.577,3.324,borde-.016,5.201,.567,.122,gris)
 c(-3.583,3.616,borde+.043,5.214,.039,.066,0x827b74)
 ventana(d,-3.607,1.743,borde-.126,3.436,1.415,4,true)
 ventana(d,-3.639,4.764,borde+.033,3.124,1.535,3)
 ventana(d,2.646,4.807,borde+.042,3.294,1.472,3)
 // Acceso retranqueado con enmarcado de madera.
 c(1.34,1.377,borde-1.487,1.271,2.291,.136,cedro)
 c(1.34,1.357,borde-1.403,1.069,2.223,.055,0x5b3930)
 c(3.101,1.411,borde-.91,.281,3.229,1.238,tono)
 c(5.065,1.407,borde-.768,3.629,3.229,1.376,estuco)
 ventana(d,4.931,1.619,borde-.028,2.982,1.543,3,true)
 c(.973,.004,borde-.63,5.361,.472,1.934,0x9e9b93)
 if(izq){
  c(1.192,.018,borde+.823,5.92,.433,.941,0xa7a7a4)
  jardinera(d,-3.783,borde+.474,j+3)
 }else{
  c(-3.658,.152,borde-.021,4.979,.267,.445,piedra)
 }
 if(!d.detalle)return
 c(1.713,1.284,borde-1.35,.058,.239,.077,0xb49c67)
 c(1.112,2.948,borde-.739,.205,.079,.187,0xf9eacf)
 // Celosía en el frente de labores, basada en la vista desde el lavadero.
 for(let a=0;a<3;a++)for(let i=0;i<4;i++)
  c(-largo*.5+.28+a*.265,1.703+i*.219,borde-1.467,.152,.12,.043,0x9d9886)
 if(izq&&j===0){
  // Los asientos y la buganvilla solo se añaden en el primer porche.
  asiento(d,2.26,borde-.203,cal)
  asiento(d,.253,borde-.218,0x343135)
  for(const x of [3.967,5.526]){
   c(x,.462,borde+.557,.083,.674,.463,hierro)
   c(x,.981,borde+.317,.066,.452,.073,hierro)
  }
  for(const y of [.828,1.011,1.176])c(4.737,y,borde+.306,1.734,.113,.061,0xb54c37)
  c(4.737,.726,borde+.554,1.73,.092,.469,0x965443)
  for(let i=0;i<23;i++){
   const x=-.067+2.911*cos(i*1.72),y=3.661+.372*sin(i*3.99)
   d.esfera(x,y,borde+.372,.44,.236,.316,jardin[i%4])
   d.esfera(x-.103,y+.058,borde+.597,.174,.139,.139,i%2?0xd2364d:0xba294b)
  }
 }else if(izq){
  for(let k=0;k<3;k++){
   const x=-1.642+k*.503,z=borde+.351
   d.tronco(x,.416,z,.236,.186,.513,cal)
   d.esfera(x,.865,z,.229,.334,.238,jardin[k])
  }
 }
 // Aparatos sobre ménsulas, junto a la pared y fuera de la senda.
 if(izq&&j!==1){
  c(6.437,4.043,borde+.153,.854,.57,.391,cal)
  d.perfiles(6.434,4.036,borde+.366,.52,.411,.031,8,true,0x858783)
  c(6.437,3.713,borde+.171,.921,.061,.456,gris)
 }
}

function hilera(d,[x,z,a,l,f,lado]){
 const c=caja(d),paso=2*l/3
 // El desnivel a lo largo de la tira es de casi dos metros. Cada módulo
 // tiene su propia cota. La orientación inicial identifica el frente del patio.
 d.orientar(x,z,a)
 for(let j=0;j<3;j++){
  const u=(1-j)*lado*paso
  d.orientar(x+u*cos(a),z-u*sin(a),a)
  c(0,2.57,-.786,paso-.009,7.34,2*f-1.572,estuco)
  c(0,6.113,-.76,paso-.011,.231,2*f-1.47,0xe0d8c9)
  porche(d,j,paso,f,lado)
  if(j===0){
   const ladoX=lado*paso*.5
   for(const y of [1.646,4.735])for(const v of [-2.192,1.44]){
    d.caja(ladoX+lado*.041,y,v,1.939,1.468,.132,Math.PI*.5,vidrio)
    if(!d.detalle)continue
    for(let i=-4;i<=4;i++)c(ladoX+lado*.152,y,v+.231*i,.061,1.49,.046,hierro)
    c(ladoX+lado*.105,y-.806,v,.262,.127,2.093,cal)
   }
  }
 }
}

function acceso(d){
 const c=caja(d)
 d.orientar(...punto(14.683,26.76),A)
 c(0,-.111,-.916,4.534,.423,2.111,0xaaa89b)
 c(1.107,1.323,-.771,2.295,3.146,1.637,0x928a81)
 c(0,2.897,-.873,4.694,.271,2.331,0xaca89e)
 c(-1.143,1.406,-.081,2.203,2.592,.094,0x4e5b56)
 for(const x of [-2.201,-1.696,-.618,-.062])c(x,1.428,-.023,.031,2.659,.041,0xb1b4a9)
 for(const y of [.145,2.718])c(-1.122,y,-.007,2.277,.083,.061,0xc4c7b8)
 c(-1.681,1.266,.016,.16,.162,.077,0xdcd1ad)
 c(.222,2.044,.068,.123,.128,.049,0xf7f3df)
 d.panel(1.269,2.202,.074,0,1.364,.564,'villa-margarita-ii',g=>{
  g.scale(3,1);g.textAlign='center'
  for(const k of [1,0]){
   g.fillStyle=k?'#544943':'#eee0c8'
   g.font='italic bold 57px "Brush Script MT",cursive'
   g.fillText('Villa',143+k*3,55+k*3,201)
   g.fillText('Margarita',143+k*3,109+k*3,260)
   g.font='bold 52px Georgia,serif'
   g.fillText('II',309+k*3,106+k*3,56)
  }
 })
 c(1.107,2.617,.083,2.28,.201,.109,0xb8ad9c)
 d.panel(.536,2.615,.144,0,.536,.172,'villa-margarita-94-92',g=>{
  g.fillStyle='#262e4c';g.fillRect(0,0,1024,128)
  g.scale(2.5,1);g.textAlign='center';g.fillStyle='#f4f1df'
  g.font='bold 118px sans-serif';g.fillText('94-92',205,107,394)
 })
 d.adoquin(-1.191,1.413,2.173,2.308,0x969698)
 if(d.detalle){
  for(let j=0;j<9;j++){
   const t=j*.454-2.013
   d.esfera(t,.092,-2.213,.199,.257,.161,j%2?0xb1b248:0x85852f)
  }
 }
 d.orientar()
}

function dibujar(d){
 for(const fila of hileras)hilera(d,fila)
 const {lateral,frente}=recinto.cerramiento
 // La portería de vidrio ocupa el arranque del tramo derecho de la reja.
 dibujarRecinto(d,{lateral,frente:[frente[0],[...punto(17.001,26.76),...frente[1].slice(2)]]})
 acceso(d)
 d.orientar(X,Z,A)
 // El pavimento cubre únicamente el paso existente. Las juntas siguen
 // la pendiente del terreno por tramos y las hiladas alternan el arranque.
 if(d.detalle){
  const paso=50.472/112
  for(let i=0;i<112;i++){
   const v=-23.872+(i+.5)*paso,u=10.174-.00165*(v+23.93)
   const t=[0xc1a38a,0xd3b8a4,0xb59e8b,0xc7ad99]
   const n=i%2?6:5
   for(let k=0;k<n;k++){
    const a=k===0?0:(k-(n===6 ? .5 : 0))*.844,b=k===n-1?4.22:(k+1-(n===6 ? .5 : 0))*.844
    d.adoquin(u-2.11+(a+b)*.5,v,b-a-.008,paso-.008,t[(k*7+i*3+i*k)%4])
   }
  }
 }
 d.orientar()
 for(const [x,z,h] of [[-1.371,28.287,6.276],[21.305,28.179,6.833]])
  d.arbol(...punto(x,z),h,'arbol')
}

export const rioHileras=[
 {id:'riomar-villa-margarita',...recinto,tramosPrivados:[[96953,-2104.6,-2008.1,-2078.5,-2059.5]],pisosJuego:2,alturaJuego:6.24,
  n:'Villa Margarita II',dir:'Carrera 64B #94-92 · Altos de Riomar',
  x:-2100.414,z:-2005.985,a:.402,elevacion:-.084,radio:126,
  ocultar:hileras.map(([x,z])=>[x,z]),dibujar,
  alcance:'Portería, paso interior y porches según fotos del conjunto. Repetición de vanos, número de módulos y perímetro aproximados',
  edificio:{x:X,z:Z,h:6.24,ancho:30.602,encuadre:.54,nombre:'Villa Margarita II'},
  fuente:'https://www.fincaraiz.com.co/casa-en-venta-en-altos-de-riomar-barranquilla/193995207'}
]
