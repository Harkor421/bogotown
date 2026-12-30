import {casa,marfil,nieve,alum,acero} from './villaCasas49C.js'
const {sin,cos,PI}=Math

// Los paños bajos del espejo interceptan la línea de vista a la réplica
// invertida. Las colchonetas se apoyan en el piso, a ambos lados del plano.
function nenane({d,u,v,caja:B,bola:E,barra:L,cristal:G,suelo}){
 const coral=0xe97971,sol=0xf8da4d,rosa=0xe45485,cielo=0x4e9dbf
 const azul=0x107a93,lila=0x886499,lima=0x95bc37,cedro=0x6f4231
 const espejo=-8.481
 function estrella(x,y,z,r,c){
  const p=i=>[x+r*(i%2?.514:1)*sin(i*PI/5),y+r*(i%2?.514:1)*cos(i*PI/5),z]
  for(let k=0;k<10;k++)L(...p(k),...p(k+1),.033,c)
 }
 // Aula de motricidad. El borde de aluminio deja el espejo por debajo
 // de las estrellas. El acceso en madera tiene dos recuadros y relieve.
 suelo(4.305,.271,-8.47,7.993,6.472)
 B(4.292,3.01,-8.462,8.036,.094,6.467,cedro)
 for(const x of [.357,8.258])B(x,1.61,-8.503,.108,2.886,6.554,marfil)
 for(const x of [1.061,7.038])B(x,1.598,espejo,x<2?1.402:2.395,2.882,.147,nieve)
 B(3.777,2.336,espejo,4.66,1.383,.17,nieve)
 B(3.777,.361,espejo,4.655,.218,.158,marfil)
 for(const h of [.479,1.644])B(3.796,h,espejo,4.617,.046,.089,acero)
 for(const x of [1.721,5.882])B(x,1.063,espejo,.052,1.164,.085,acero)
 G(3.802,1.071,espejo,4.157,1.101,.022,0xc3c4b0)
 for(const [x,c] of [[2.773,coral],[4.589,sol]])estrella(x,1.897,espejo+.101,.206,c)
 for(const s of [-1,1])E(5.692+.106*s,1.775,espejo+.108,.142,.173,.018,coral)
 for(let k=0;k<6;k++)B(5.696,1.675-.031*k,espejo+.112,.349-k*.056,.041,.029,coral)
 B(6.59,1.524,espejo+.102,1.159,2.357,.162,cedro)
 B(6.587,1.516,espejo+.193,1.043,2.304,.051,0xc99e82)
 for(const x of [6.365,6.814]){
  B(x,1.708,espejo+.229,.392,1.312,.038,0xd6af92)
  B(x,1.708,espejo+.256,.323,1.243,.029,0xc3997f)
 }
 B(6.585,.764,espejo+.232,.856,.434,.051,0xd9ae91)
 B(6.585,.764,espejo+.269,.806,.364,.034,0xc3997f)
 E(6.217,1.424,espejo+.327,.056,.051,.067,0x836242)
 B(6.662,.316,espejo+.799,2.473,.081,1.267,0xc91c68)
 B(7.619,1.544,espejo+.097,.899,2.55,.077,0x8bb5be)
 for(const s of [-1,1]){
  const V=h=>espejo+s*h
  B(4.278,1.6,V(3.161),7.918,2.768,.13,s===1?marfil:0xe9dfd0)
  B(4.039,.31,V(.831),3.686,.063,1.315,s===1?0x9dc235:0x95b92f)
  B(4.039,.314,V(.831),3.647,.088,1.271,s===1?0xa6c63f:0x9dbf36)
  B(2.079,.442,V(2.575),2.991,.322,.958,azul)
  B(2.069,.617,V(2.579),2.991,.058,.941,0x1989a5)
  const colores=[rosa,0x0da4aa,lima,0xc23862,0xe08138,0x0b899c]
  for(const [j,c] of colores.entries()){
   const x=.901+j*.441
   B(x,.862,V(2.768),.393,.421,.211,c,s*.43*sin(j*3.4))
   d.cojin(u+x,.856,v+V(2.747),.239,.219,.196,c,s*.43*sin(j*3.4))
  }
  B(2.766,.535,V(1.815),3.313,.069,.252,cedro)
  for(const x of [1.285,4.254])B(x,.414,V(1.807),.185,.232,.276,lila)
  for(const [x,c] of [[.968,sol],[3.945,cielo]])estrella(x,1.017,V(3.059),.196,c)
  for(const [i,c] of [azul,sol,lila,lima,coral,rosa].entries()){
   B(4.816+.253*i,.738,V(2.942),.184,.871,.152,c)
   E(4.816+.253*i,1.173,V(2.943),.091,.088,.076,c)
  }
 }
 if(d.detalle){
  for(let i=0;i<13;i++)B(.565+i*.604,2.949,-8.472,.048,.036,6.374,0x502e23)
  for(let i=0;i<8;i++)B(1.921+.519*i,.397,espejo+.084,.011,.091,.014,acero)
 }

 // Sala de juego. El puesto de mercado se sitúa a la derecha
 // de la unión entre los dos paños de cortinas.
 suelo(4.368,3.249,-8.319,7.726,6.082)
 B(4.367,6.067,-8.327,7.739,.165,6.112,nieve)
 for(const x of [.574,8.122])B(x,4.65,-8.286,.136,2.798,6.061,nieve)
 for(const z of [-11.277,-5.336])B(4.357,4.648,z,7.716,2.808,.153,marfil)
 for(const [x,tono,tela] of [[2.608,cielo,0xcadfe4],[5.156,rosa,0xf9d8d9]]){
  B(x,4.632,-11.18,2.542,2.677,.079,tela)
  B(x,4.637,-11.112,1.669,2.329,.084,0xe0e9e3)
  for(const p of [-.814,.032,.82])B(x+p,4.635,-11.055,.092,2.419,.109,nieve)
  for(const h of [3.473,5.177,5.822])B(x,h,-11.047,1.731,.078,.108,nieve)
  B(x+.425,4.318,-11.051,.058,1.717,.074,nieve)
  for(const k of [-1,1]){
   L(x+.827*k,5.975,-10.991,x+1.166*k,4.814,-10.991,.052,tono)
   L(x+1.166*k,4.814,-10.991,x+.849*k,3.389,-10.991,.052,tono)
   for(let j=0;j<5;j++)E(x+1.021*k,3.675+.474*j,-11.081,.076,.067,.033,j%2?sol:tono)
  }
 }
 // Toldillo a dos aguas con borde ondulado.
 for(const x of [4.521,6.191])for(const z of [-10.295,-9.546])B(x,4.193,z,.094,1.831,.096,x<5?azul:lila)
 B(5.352,3.793,-9.914,1.812,.73,.737,0xf1ae51)
 B(5.354,4.166,-9.917,1.926,.099,.855,0x58a894)
 for(const x of [4.906,5.793])B(x,3.809,-9.531,.769,.581,.061,0xe68951)
 for(let j=0;j<7;j++){
  const x=4.472+.296*j
  E(x,5.046,-9.45,.189,.108,.101,0xe69f28)
  E(x,4.319,-9.774,.116,.123,.109,j%2?0xd46032:0x829256)
 }
 d.tejado(5.35+u,5.436,-9.924+v,2.127,.664,1.023,0xe7a62d,true)
 B(5.335,5.082,-9.934,2.038,.117,1.042,0xd6902f)
 B(6.97,4.649,-10.864,.41,2.78,.356,azul)
 B(7.639,4.624,-11.097,.818,2.435,.137,0xf4f4de)
 B(3.662,3.618,-8.492,3.965,.092,.414,0x3888a9)
 for(const x of [1.836,3.662,5.486]){
  B(x,3.461,-8.5,.052,.367,.244,alum)
  B(x,3.534,-8.492,.115,.052,.434,alum)
 }
}

export const villaNenane=[
 casa({x:-3412.1,z:-972.5,h:6.24,filas:2,pisos:2,t:0xf2e8cc,ancho:5.5,frentePropio:0,medianeras:[1,3,5],
  p:[[-7,3.8],[-2,6.1],[0.1,1.7],[3.5,3.3],[6.9,-3.9],[-1.5,-7.8]]},
  'nenane-49c','Nenané · Villa Santos','Carrera 49C #98-116',
  'https://nenanekindergarten.edu.co/',
  'Placa y directorio. Dos ambientes con referencia visual de la sede. Sin fotos de la fachada. La ubicación de los salones y el frente son provisionales.',
  [-3422.743,-954.195],[-3426.925,22.979,-961.854],7.5,-1,nenane,[
   ["espejo","Espejo y colchonetas",2.177,1.273,-5.93,4.327,-8.48,0.164,55.6],
   ["tarima","Tarima junto a la puerta",5.497,1.289,-5.721,6.41,-8.42,0.178,53],
   ["banco","El banco y los cojines",3.982,1.501,-8.029,2.183,-5.333,0.252,56],
   ["mercado","Puesto y ventanas",4.722,4.454,-6.185,4.146,-10.961,-0.012,42.5],
   ["cortinas","Ventanas de la sala",1.728,4.387,-7.406,3.152,-11.042,-0.065,54]
  ]),
 casa({x:-3400.1,z:-969.5,h:6,filas:2,pisos:0,t:0xe2d4c1,ancho:7.72,frentePropio:0,medianeras:[1,3],
  p:[[-7.1,8.6],[0.2,11.1],[7.1,-8.7],[-0.2,-11.2]]},
  '49c-104','Casa contigua a Fundanat','Carrera 49C #98-104 · probable',
  'https://www.openstreetmap.org/way/751625235',
  'Planta larga de 7,72 m de frente. Placa en el retiro. Pisos, color y posición de las puertas pendientes de foto.',
  [-3407.325,-948.628],[-3400.002,22.739,-948.404],6.2,1),
 casa({x:-3347.6,z:-969.4,h:6,filas:2,pisos:0,t:0xe2d9ce,ancho:12.58,frentePropio:4,medianeras:[5],
  p:[[5.3,-6.5],[3.3,-6],[2.4,-9.5],[-7.7,-7.9],[-4.7,9.9],[7.7,7.8]]},
  '49c-36','Casa en el giro de la 49C','Carrera 49C #98-36 · probable',
  'https://www.openstreetmap.org/way/751615026',
  'Planta de seis lados y fachada hacia el tramo curvo. Lado de acceso por placa. Pisos y acabados provisionales.',
  [-3344.146,-949.014],[-3351.417,22.739,-950.024],5.44,-1),
 casa({x:-3365.8,z:-967.3,h:6,filas:2,pisos:0,t:0xece6d9,ancho:16.6,frentePropio:5,medianeras:[1,4],
  p:[[8.3,9.6],[8.3,-9.7],[1.4,-9.7],[1.4,-1.6],[-8.3,-1.7],[-8.3,9.5]]},
  '49c-60','Retiro vecino a Gaia','Carrera 49C #98-60 · probable',
  'https://www.openstreetmap.org/way/751625240',
  'Frente ancho de 16,6 m y ala posterior de 6,9 m según el mapa. Intersección con el cerramiento vecino por comprobar. Pisos y alzado aproximados.',
  [-3365.873,-945.62],[-3358.857,22.739,-948.218],7.86,1),
]
