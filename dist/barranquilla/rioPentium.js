// Carrera 59. Una planta con muesca posterior y dos parejas de balcones.
// Fotos de la SAE y controles de dirección en norte/rioPentium.md.
const {cos,sin,PI,atan2,hypot}=Math
const X=-1872.6,Z=-1487.4,A=2.58936,C=cos(A),S=sin(A)
const punto=(u,v)=>[X+C*u+S*v,Z-S*u+C*v]
const arcilla=0xb06045,ladrillo=0xad543f,oscuro=0x874433,
 piedra=0xcbb59d,crema=0xe7d8c1,granito=0xbca995,gris=0x948678,
 perla=0xe6e2d9,hierro=0xb1a99c,vidrio=0x496378,sombra=0x353033
const vano=-10.84,reja=16.09,alzada=2.692
const fuente='https://saesas.gov.co/index.php/files/9ecd2a2f-884e-4eb9-a67a-3bfe1ed7255f/9ecd2f5c-71d8-4d74-8f28-9d35d386ee80/images-3.png?size=original'

function edificio(d,b){
 // La planta se corta 2,6 m en el ángulo izquierdo del fondo.
 for(const [i,j,p,q] of [[-16.32,18.96,-10.82,9.44],[-18.99,-16.32,.09,9.45]]){
  const x=(i+j)/2,z=(p+q)/2,w=j-i,f=q-p
  b(x,-.065,z,w,3.242,f,oscuro)
  b(x,10.035,z,w,16.975,f,arcilla)
  b(x,18.47,z,w,.328,f,piedra)
 }
 b(.016,18.641,5.444,37.99,.158,11.11,gris)
 b(1.313,18.635,-5.501,35.41,.17,10.81,gris)
 b(.05,18.71,10.879,38.036,.154,.269,crema)
 b(1.337,18.7,-10.825,35.396,.159,.211,crema)
 // Coronación por delante de las hileras de balcones.
 for(const s of [-1,1]){
  b(s*9.604,17.958,10.061,18.622,1.391,1.274,ladrillo)
  b(s*9.597,18.624,10.22,18.83,.195,1.642,crema)
  b(s*8.72,18.53,10.161,3.531,1.144,1.46,piedra)
  b(s*8.72,19.114,10.164,3.589,.133,1.513,crema)
  // Dos pilares estriados, separados por un canal oscuro.
  b(s*8.72,9.147,10.167,3.25,18.877,1.067,gris)
  for(const e of [-1,1]){
   const x=s*8.72+e*.873
   b(x,9.224,10.696,1.586,18.33,.39,granito)
   d.perfiles(x,9.191,10.921,1.526,18.274,.104,22,false,piedra)
   for(const r of [-1,1])b(x+r*.763,9.131,10.925,.091,18.18,.156,crema)
   b(x,17.588,10.842,1.719,.279,.428,crema)
   b(x,1.078,10.823,1.636,.312,.483,piedra)
  }
 }
 // El zócalo recoge el desnivel de la acera. El acceso peatonal
 // queda en el extremo ajardinado de la reja junto a la rampa.
 b(0,.313,9.887,37.87,2.421,.917,oscuro)
 b(vano-.736,.48,10.421,1.898,2.151,.303,sombra)
 for(const s of [-1,1]){
  b(vano-.736+s*.42,.427,10.603,.787,2.038,.085,vidrio)
  b(vano-.736+s*.993,.501,10.575,.189,2.411,.442,granito)
  b(vano-.736+s*.067,.468,10.672,.05,.546,.055,perla)
 }
 b(vano-.736,1.67,10.752,2.345,.192,.823,piedra)
 b(-16.481,.353,10.384,3.891,2.327,.234,sombra)
 d.perfiles(-16.481,.305,10.538,3.725,2.04,.146,22,false,hierro)
 b(-16.465,1.555,10.564,4.218,.186,.621,granito)
 // Cuatro paños de ventanas enmarcadas, incluidos los dos del centro.
 // Se conserva la hendidura vertical de la fachada entre las dos alas.
 for(const x of [-15.946,-2.35,2.35,15.946]){
  const w=Math.abs(x)>9?5.95:4.079
  b(x,9.441,9.692,w,16.181,.605,ladrillo)
  for(const s of [-1,1]){
   b(x+s*1.306,9.526,10.141,.429,16.25,.328,arcilla)
   if(d.detalle)b(x+s*1.055,9.482,10.164,.075,16.196,.363,crema)
  }
  for(let j=0;j<6;j++){
   const y=1.525+j*alzada
   d.planta('pentium-ventana',x,y,10,0,1,caja=>{
    caja(0,1.491,.047,2.068,1.685,.135,vidrio)
    caja(0,.443,.139,2.297,.531,.34,piedra)
    caja(0,.761,.239,2.43,.151,.545,crema)
    caja(0,2.511,.083,2.209,.296,.228,piedra)
    if(!d.detalle)return
    caja(0,1.612,.137,.048,1.56,.057,hierro)
    caja(0,2.107,.144,2.067,.048,.046,perla)
    caja(0,.236,.248,2.35,.059,.312,gris)
    caja(0,.43,.321,2.123,.304,.067,granito)
    caja(0,2.42,.221,2.276,.065,.257,crema)
   })
   d.dintel(x,y+2.302,10.168,2.084,.283,.112,0,crema)
  }
 }
 for(const centro of [-8.72,8.72])for(const s of [-1,1]){
  const x=centro+s*2.856
  b(x,9.634,9.489,2.431,16.221,.168,oscuro)
  for(let j=0;j<6;j++){
   const y=1.525+alzada*j
   b(x,y+1.124,9.602,2.159,2.265,.113,0x37474d)
   if(d.detalle)b(x,y+1.141,9.693,.053,2.209,.089,perla)
   d.balcon(x,y,9.583,2.393,1.066,piedra)
   d.dintel(x,y+2.247,10.319,2.39,.651,.399,0,crema)
   if(!d.detalle)continue
   // Faldón en seis cuerdas bajo el canto ondulado de la losa.
   let u=x-1.196,v=10.562
   for(let k=1;k<=6;k++){
    const a=x-1.196+k*2.392/6,f=10.562+.374*sin(PI*k/6)**2
    d.caja((a+u)/2,y-.308,(v+f)/2,.065+hypot(a-u,f-v),.288,.145,atan2(v-f,a-u),granito)
    u=a;v=f
   }
  }
 }
 // Los costados y la fachada al patio son estimaciones sin foto.
 for(let j=0;j<6;j++){
  const y=3.012+j*alzada
  for(const x of [-14,-10.139,-7.52,-3.82,-1.26,2.297,5.222,9.422,12.278,16.101]){
   b(x,y,-10.865,1.876,1.348,.12,vidrio)
   if(d.detalle)b(x,y-.734,-10.94,2.008,.119,.243,piedra)
  }
  for(const s of [-1,1])for(const z of [-8.61,-5.18,-2.248,2.17,5.304,8.243]){
   const x=s<0?(z<0?-16.374:-19.038):19.011
   b(x,y,z,.131,1.374,1.574,vidrio)
   if(d.detalle)b(x+s*.061,y-.752,z,.263,.139,1.751,piedra)
  }
 }
}

function cerramiento(d,b){
 // Letras gris piedra sobre el dintel, fondo del mismo color en los cantos.
 b(vano,1.961,reja-.044,3.546,.495,.443,perla)
 b(vano,1.609,reja-.055,3.438,.224,.39,piedra)
 b(vano,2.242,reja-.037,3.729,.106,.548,crema)
 d.panel(vano,1.966,reja+.193,0,3.19,.411,'pentium-letras',g=>{
  g.fillStyle='#8a7b63';g.font='103px Georgia,serif'
  g.textAlign='center';g.textBaseline='middle'
  Array.from('PENTIUM').forEach((c,i)=>g.fillText(c,146+122*i,69))
 })
 for(const s of [-1,1]){
  b(vano+s*1.499,.346,reja,.395,2.525,.437,granito)
  b(vano+s*1.486,1.572,reja,.485,.174,.518,crema)
  b(vano+s*1.492,.366,reja+.228,.307,2.304,.055,piedra)
 }
 d.adoquin(vano,14.002,2.546,5.621,0xd6c1aa)
 d.adoquin(-16.532,15.572,4.359,9.812,gris)
 const jardin=-13.664
 b(jardin,-.397,16.437,2.457,1.257,.865,granito)
 b(jardin,.235,16.437,2.511,.089,.928,piedra)
 for(let k=0;k<7;k++){
  const x=jardin-.957+.319*k,h=.438+.153*cos(5*k)
  d.mata(x,.242,16.51,h,3.1*k,0x577442)
  d.racimo(x,.289,16.619,h*.97,3.1*k,[0xa93c8c,0xe37993,0xeee1be][k%3])
 }
 // Paños rectos en el jardín de entrada. El centro se deja practicable.
 b(-13.627,-.029,reja,2.309,.747,.214,granito)
 d.verja(-13.627,.991,reja,2.291,1.96,.047,0,hierro)
 for(const y of [.191,.71,1.873])b(-13.627,y,reja,2.339,.066,.099,hierro)
 // Zócalo cóncavo bajo cada paño de reja del patio.
 const inicio=-9.337,ancho=2.555
 for(let j=0;j<=11;j++){
  const x=inicio+j*ancho
  if(j){
   b(x,.241,reja,.198,3.253,.242,granito)
   b(x,1.924,reja,.264,.136,.303,crema)
  }
  if(j===11)break
  const u=x+ancho*.5
  b(u,-.457,reja,ancho-.06,1.833,.166,granito)
  d.verja(u,1.134,reja,ancho-.229,1.492,.061,0,hierro)
  for(const y of [1.098,1.782])b(u,y,reja,ancho-.121,.067,.092,hierro)
  if(!d.detalle)continue
  // Tramos cortos de borde claro en la curva inferior de la verja.
  for(let m=0;m<9;m++){
   const t=(m-4)/4,a=t*t*.522+.037,r=u+t*.261
   b(r,.441+a*.5,reja,.268,a,.188,piedra)
   b(r,.463+a,reja,.277,.066,.216,crema)
  }
 }
 // Palmera tras la piscina y dos en la franja verde de la acera.
 for(const [x,z,h] of [[10.325,13.611,5.41],[4.267,20.187,8.12],[14.623,20.224,7.24]])
  d.arbol(x,z,h,'palma')
}

function patio(d,b){
 // Vaso seco visto desde la terraza. Los vértices se dan en el orden
 // de los cinco bordes interiores, comenzando en la esquina recortada.
 const p=[[1.504,14.301],[3.853,11.952],[7.478,11.952],[7.478,15.414],[1.504,15.414]]
 const azulejo=0xbecfda,azul=0x586578,baldosa=0xb76146,borde=0xf1e3ce
 const piso=(i,j,m,n)=>{
  const x=(i+j)*.5,z=(m+n)*.5,w=j-i,f=n-m
  b(x,-.404,z,w,1.611,f,baldosa)
  d.adoquin(x,z,w,f,baldosa,.414,true)
 }
 piso(-4.83,1.504,10.982,15.981)
 piso(7.478,9.04,10.982,15.981)
 piso(1.504,7.478,10.982,11.952)
 piso(1.504,7.478,15.414,15.981)
 b(4.491,-.586,13.683,5.976,.376,3.47,azulejo)
 d.adoquin(4.491,13.683,5.976,3.47,azulejo,-.389,true)
 // El cuadrado girado cubre el chaflán sin solaparse con las otras
 // baldosas a la misma cota. Su mitad interior se esconde bajo el andén.
 d.caja(1.504,.081,11.952,3.321,.631,3.321,PI*.25,baldosa)
 for(const [i,[x,z]] of p.entries()){
  const [r,s]=p[(i+1)%p.length],a=atan2(z-s,r-x),w=hypot(r-x,s-z)
  const muro=(y,h,f,t)=>d.caja((x+r)/2,y,(z+s)/2,w+.037,h,f,a,t)
  muro(-.1,1.028,.122,azulejo)
  muro(.268,.061,.143,azul)
  muro(.422,.074,.236,borde)
  if(d.detalle)for(let k=1;k<w/.305;k++){
   const t=.305*k/w
   d.caja(x+(r-x)*t,-.043,z+(s-z)*t,.008,.708,.126,a,0x9fb0b3)
  }
 }
 for(const x of [-4.73,8.943]){
  d.verja(x,1.267,13.519,4.907,1.71,.04,PI/2,perla)
  for(const y of [.607,1.958])b(x,y,13.524,.091,.077,4.868,perla)
 }
 // Vegetación baja al fondo de la reja transversal.
 b(10.439,-.15,13.659,2.86,.997,4.473,piedra)
 for(const [x,z,h] of [[9.74,11.888,.773],[9.597,14.21,.648],[9.53,15.526,.903]])
  d.mata(x,.341,z,h,x,0x698441)
}

function dibujar(d){
 d.orientar(X,Z,A)
 const b=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
 edificio(d,b)
 cerramiento(d,b)
 patio(d,b)
 d.orientar()
}
const [x,z]=punto(vano,31.68),[u,v]=punto(vano,10.6)
const vista=(vista,nombre,i,j,h,a,inclinacion,campo)=>{
 const [x,z]=punto(i,j)
 return {vista,nombre,origen:[X,Z],ojo:[x,h,z],rumbo:a-A,inclinacion,campo}
}
const bloque=(i,j,p,q)=>[...punto(i,p),...punto(j,p),...punto(j,q),...punto(i,q)]
export const rioPentium=[{
 id:'riomar-pentium',n:'Edificio Pentium',dir:'Carrera 59 #86-111 · Riomar',
 x,z,a:atan2(u-x,z-v),elevacion:-.314,radio:128,alturaJuego:18.72,pisosJuego:6,
 edificio:{x:X,z:Z,h:18.72,ancho:37.92,encuadre:.53,nombre:'Edificio Pentium'},
 fuente,ocultar:[[X,Z]],dibujar,
 solidos:[bloque(-14.97,-12.14,15.87,16.9),bloque(-9.532,18.9,15.959,16.215),
  bloque(-4.85,9.049,10.98,15.958),bloque(9.049,11.867,11.423,15.896)],
 alto:3.46,altosSolidos:[2.878,3.46,1.586,1.477],
 perspectivas:[
  vista('portada','Letrero y balcones de la carrera 59',-18.96,18.356,1.262,1.12361,-.22939,64.49),
  vista('piscina','Patio de la piscina',-1.397,13.542,2.275,1.69886,.15385,74.19)
 ],
 alcance:'Fachada, letrero, barandas y piscina según las fotos de la SAE. Segunda pareja de balcones, distribución del patio, laterales y fondo estimados.'
}]
