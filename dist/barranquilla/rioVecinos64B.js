import {delimitar,dibujarRecinto} from './recintosNorte.js'

// Segundo paso sin salida de la 64B. La foto de referencia muestra el
// patio vecino. Hasta distinguir ambos accesos se evita ponerle su rótulo.
const {sin,cos}=Math
const X=-2110.1,Z=-2047.9,A=-.46782
const punto=(x,z)=>[X+x*cos(A)+z*sin(A),Z-x*sin(A)+z*cos(A)]
const segmento=(x,z,u,v)=>[...punto(x,z),...punto(u,v)]
const frente=27.02,fondo=-27.383,medianera=6.74
const recinto=delimitar(-642094108,
 Float32Array.from([...segmento(-24.51,fondo,medianera,fondo),...segmento(medianera,frente,-25.49,frente)]),
 [segmento(-9.291,frente,-9.225,-23.84)],
 [segmento(-25.49,frente,-11.748,frente),segmento(-6.834,frente,medianera,frente)],
 // El muro a la derecha ya lo construye el recinto de Villa Margarita II.
 [segmento(-24.51,fondo,-25.49,frente),segmento(-24.51,fondo,medianera,fondo)])

// Centro de huella, giro del frente, largo, semiancho y extremo a calle.
const hileras=[
 [X,Z,-2.034446,48.034,5.818,1],
 [-2127.6,-2055.2,1.084496,48.02,5.696,-1]
]
const estuco=0xeee4ce,cal=0xf6f1e6,marco=0x383131,vidrio=0x475659
const yeso=[estuco,0xe1d8c4,0xeee7d6,0xe2d8c8]
const hojas=[0x456529,0x57773c,0x304f29,0x729449]
const caja=d=>(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)

function ventana(d,x,y,z,w,h,i,reja){
 const c=caja(d)
 c(x,y,z,w,h,.092,vidrio)
 c(x,y-h*.5-.062,z+.045,w+.101,.123,.219,cal)
 if(!d.detalle)return
 for(let k=0;k<4;k++){
  const u=x+(.25*k-.375)*w
  const b=.562+.284*sin(i*1.138+k*.931)
  c(u,y+h*(1-b)*.5,z+.047,w*.25-.048,b*h,.026,i%3?0x9d978a:0x877f77)
 }
 d.perfiles(x,y,z+.085,w,h,.049,5,false,marco)
 for(const s of [-1,1])c(x,y+s*h*.5,z+.089,w+.072,.059,.052,marco)
 if(reja){
  for(const s of [-1,1])d.perfiles(x+w*.25*s,y,z+.126,w*.412,h,.041,5,false,marco)
  d.perfiles(x,y,z+.148,w,h,.04,8,true,marco)
 }
}

function jardin(d,x,z,i){
 const c=caja(d)
 c(x,-.03,z,3.961,.879,.736,0xb4ae9e)
 c(x,.418,z,3.832,.038,.615,0x6d5442)
 for(let k=0;k<8;k++){
  const v=i*3+k
  d.mata(x-1.652+.469*k,.43,z+.08*sin(v),.523+.189*sin(v*1.33),v*.744,hojas[v%4])
 }
 if(!d.detalle)return
 if(i%3===1){
  d.tronco(x+1.446,1.019,z,.048,.04,1.199,0x675344)
  for(let k=0;k<4;k++)d.esfera(x+1.446+.062*sin(k),1.211+.371*k,z,.267,.442,.273,hojas[(i+k)%4])
 }
 for(let j=0;j<11;j++)d.esfera(x-.966+j*.077,.69+.078*cos(j*1.991),z+.224,.071,.059,.066,i%3?0xd47970:0xe6be73)
}

function porche(d,i,paso,f,s){
 const c=caja(d),t=yeso[i%4],x=1.621*s
 // El volumen de la planta baja retrocede bajo el vuelo del segundo piso.
 c(0,2.61,-.712,paso-.003,7.26,2*f-1.424,estuco)
 c(0,4.593,f-.725,paso-.005,3.016,1.449,t)
 c(0,6.137,f-.713,paso-.005,.206,1.532,cal)
 c(0,3.052,f-.697,paso-.006,.181,1.614,cal)
 c(x,1.313,f-.771,4.735,3.326,1.422,t)
 c(x,3.326,f+.059,4.74,.549,.175,0xa59f98)
 c(x,3.627,f+.118,4.807,.062,.106,0x938b84)
 ventana(d,x,1.746,f-.023,3.036,1.479,i,true)
 ventana(d,x,4.828,f+.036,2.959,1.494,i+2,false)
 ventana(d,-2.352*s,4.719,f+.038,1.98,1.722,i+1,false)

 // Los porches se emparejan. La caja de cada puerta queda a la sombra.
 c(-3.922*s,1.306,f-.739,.146,3.343,1.474,t)
 c(-1.994*s,1.399,f-1.382,1.366,2.337,.114,0x934f33)
 c(-1.994*s,1.364,f-1.307,1.183,2.246,.06,0x5b382c)
 c(-2.334*s,-.027,f-.615,3.257,.562,1.767,0x9e9a96)
 c(-2.341*s,-.089,f+.516,3.259,.461,.525,0xaba9a4)
 if(i%4!==2)jardin(d,x,f+.447,i)
 else c(x,.069,f+.217,4.336,.297,.642,0xb9b4ac)
 if(!d.detalle)return
 c(-1.578*s,1.304,f-1.245,.079,.194,.073,0xc3a769)
 c(-2.169*s,2.921,f-.721,.169,.097,.171,0xffedbf)
 c(-1.066*s,1.653,f-1.372,.127,.139,.113,0xb3aa93)
 const k=-3.271*s
 d.tronco(k,.451,f-.4,.184,.14,.394,i%2?0x995c40:cal)
 d.mata(k,.633,f-.4,.811,i*.811,hojas[(i+1)%4])
 if(i%3===0){
  c(-.558*s,4.276,f+.184,.823,.61,.436,cal)
  d.perfiles(-.529*s,4.283,f+.414,.556,.437,.028,8,true,0x888684)
  c(-.558*s,3.933,f+.193,.873,.075,.472,0x99928c)
 }
}

function costado(d,lado,paso){
 const c=caja(d),x=lado*paso*.5
 for(const y of [1.722,4.76])for(const v of [-2.357,1.819]){
  d.caja(x+lado*.041,y,v,2.091,1.473,.125,Math.PI*.5,vidrio)
  if(!d.detalle)continue
  for(let k=-4;k<=4;k++)c(x+lado*.123,y,v+.26*k,.052,1.522,.043,marco)
  const filas=y<3?7:1
  for(let k=0;k<=filas;k++)c(x+lado*.132,y+1.488*(k/filas-.5),v,.052,.047,2.108,marco)
  for(let k=-1;k<=1;k++)c(x+lado*.106,y+.172,v+k*.518,.013,1.081,.472,0x938e84)
  c(x+lado*.082,y-.821,v,.245,.115,2.189,cal)
 }
}

function hilera(d,[x,z,a,l,f,lado]){
 const paso=l/6
 d.orientar(x,z,a)
 // El eje pierde 2,6 m desde la calle hasta el último porche. Los seis
 // módulos de cada lado se apoyan en su propia cota.
 for(let j=0;j<6;j++){
  const u=lado*(2.5-j)*paso
  d.orientar(x+u*cos(a),z-u*sin(a),a)
  porche(d,j+(lado<0?7:0),paso,f,j%2?lado:-lado)
  if(!j)costado(d,lado,paso)
 }
}

function dibujar(d){
 for(const h of hileras)hilera(d,h)
 dibujarRecinto(d,recinto.cerramiento)
 if(d.detalle){
  d.orientar(X,Z,A)
  // Adoquines con bordes de otro tono. La base sigue el eje de la vía de
  // servicio y la pendiente de cada hilada en vez de usar una losa plana.
  for(let j=0;j<118;j++){
   const z=-24.08+(j+.5)*.432,x=-9.225-.00129*(z+24.08)
   d.adoquin(x,z,3.746,.431,j%12===0?0xb09383:0xcab39f)
   for(const s of [-1,1])d.adoquin(x+s*1.995,z,.243,.431,0xa68b7b)
  }
  d.orientar()
 }
 for(const [x,z,h] of [[-21.842,28.614,6.735],[2.813,28.415,5.964]])
  d.arbol(...punto(x,z),h,'arbol')
}

export const rioVecinos64B=[
 {id:'riomar-patio-64b',...recinto,tramosPrivados:[[96958,-2133.3,-2022.6,-2107.4,-2073.7]],
  pisosJuego:2,alturaJuego:6.24,n:'Patio de la carrera 64B',
  dir:'Carrera 64B entre calles 94 y 96 · Altos de Riomar',
  x:-2133.3,z:-2022.6,a:.584,elevacion:-.063,radio:126,
  ocultar:hileras.map(([x,z])=>[x,z]),dibujar,
  alcance:'Hileras y vía de servicio cartografiadas. Porches y jardines según fotos del patio vecino. Cerramiento y división en viviendas aproximados',
  edificio:{x:X,z:Z,h:6.24,ancho:32.23,encuadre:.54,nombre:'Patio de la carrera 64B'},
  fuente:'https://www.openstreetmap.org/way/1064228955'}
]
