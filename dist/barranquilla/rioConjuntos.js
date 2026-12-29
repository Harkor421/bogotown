import {recintoCasas,dibujarRecinto} from './recintosNorte.js'
// Dos predios de la carrera 59. El nivel sector del conjunto impide
// confundir sus acabados aproximados con fotos de las doce viviendas.
const {PI,cos,sin}=Math
const cal=0xf7f5eb,marfil=0xebe9de,aluminio=0xafb8b7,
      humo=0x566976,carpinteria=0x433934

function piezas(d){
 const c=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
 function ventana(x,y,z,w,h,n,t=humo,m=aluminio){
  c(x,y,z,w,h,.077,t)
  if(!d.detalle)return
  for(let k=0;k<=n;k++)c(x+w*(k/n-.5),y,z+.053,.046,h,.038,m)
  for(const s of [-1,1])c(x,y+s*h/2,z+.057,w+.053,.058,.046,m)
 }
 function seto(x,y,z,w){
  const n=Math.ceil(w*(d.detalle?3.56:1.46))
  for(let i=0;i<n;i++){
   const u=x+w*((i+.5)/n-.5)
   d.esfera(u,y+.054*cos(5.326*u),z+.063*sin(2.611*i),.773*w/n,.301,.367,i%3?0x55783c:0x69903d)
   if(d.detalle&&i%4===2)for(let k=0;k<5;k++){
    d.esfera(u+.107*cos(k*4.021),y+.165+.103*sin(k*.931),z+.246+.108*sin(k*4.021),.058,.052,.053,k%3?0xd85464:0xee7993)
   }
  }
 }
 return {c,ventana,seto}
}

// Centros de cada huella en orden desde la calle al fondo de cada hilera.
// No son números de puerta. El escalón entre cubiertas sigue la cota local.
const hileras=[
 [[-2347.4,-1867.9],[-2344.8,-1874.6],[-2342.2,-1881.3],[-2339.7,-1888]],
 [[-2327.8,-1861.7],[-2325.3,-1868.4],[-2322.7,-1875.1],[-2320.2,-1881.8]],
 [[-2307.8,-1854.8],[-2305.2,-1861.4],[-2302.7,-1868.2],[-2300.1,-1874.8]]
]
const eje=-.359
const patio59=recintoCasas(-590094138,[-2325.3,-1868.4,eje],[-26.83,27.614,-20.086,16.818],
 [[-10.204,3.79],[10.619,3.79]],
 [[-10.204,16.818,-10.204,-15.544],[10.619,16.818,10.619,-15.544]])

function casas(d){
 dibujarRecinto(d,patio59.cerramiento)
 const {c,ventana,seto}=piezas(d)
 for(let i=0;i<hileras.length;i++){
  const s=i===2?-1:1
  for(let j=0;j<hileras[i].length;j++){
   const [X,Z]=hileras[i][j]
   d.orientar(X,Z,eje+s*PI/2)
   // Dos plantas en aproximadamente 74 m² de suelo. Los porches se
   // recortan dentro del contorno, sin ocupar las franjas entre hileras.
   c(0,2.606,-.435,7.021,7.268,9.352,marfil)
   c(1.971,2.593,4.635,3.077,7.255,.909,cal)
   c(-2.931,2.581,4.624,1.166,7.251,.908,cal)
   c(-.958,.004,4.718,2.839,.677,1.052,0xb69782)
   c(-.966,.205,5.457,1.729,.261,.446,0xb48775)
   c(-.961,.029,5.815,1.823,.259,.318,0xa97c6a)
   c(-.965,1.455,4.278,1.147,2.252,.111,carpinteria)
   c(-.963,2.686,4.683,1.634,.124,1.072,cal)
   c(-.973,3.19,4.669,2.849,.237,.927,cal)
   c(-.976,4.416,4.296,1.162,2.217,.132,0x464748)
   c(-.965,5.64,4.671,1.536,.126,1.056,cal)
   for(const y of [1.682,4.667]){
    ventana(1.839,y,5.108,1.661,1.326,3,j%2?0x6c818d:humo)
    c(1.812,y-.701,5.173,1.832,.092,.235,cal)
    c(-1.349,y,-5.14,1.573,1.172,.092,humo)
    c(1.364,y+.329,-5.145,1.058,.567,.102,0x708791)
   }
   for(const y of [3.176,6.147])c(0,y,4.991,7.046,.138,.287,cal)
   c(0,6.162,-.11,7.059,.118,10.361,cal)
   c(-.961,4.279,5.087,2.877,.106,.116,cal)
   for(const k of [-1,0,1])c(-.961+1.371*k,3.748,5.082,.086,1.011,.103,cal)
   if(d.detalle){
    // Barandas blancas en aspa, como referencia de tipología del sector.
    for(const u of [-1.646,-.276])for(const t of [-1,1]){
     d.viga(u-.655*t,3.322,5.078,u+.655*t,4.229,5.078,.038,cal)
    }
    c(-.477,1.403,4.349,.045,.281,.058,aluminio)
    for(const y of [2.442,5.316])c(-1.926,y,4.296,.073,.329,.075,0x8a7556)
    for(const y of [3.314,5.995])c(1.968,y,5.107,3.062,.035,.049,0xc9c9be)
   }
   // Solo las caras libres llevan ventanas en los extremos de las hileras.
   if(j===0||j===3){
    const extremo=j===0?-s:s
    for(const y of [1.682,4.667]){
     for(const z of [-2.36,1.818]){
      c(extremo*3.533,y,z,.097,1.248,1.634,humo)
      c(extremo*3.591,y-.663,z,.167,.114,1.792,cal)
      if(d.detalle)for(const t of [-.284,.284])c(extremo*3.598,y,z+t,.037,1.261,.052,aluminio)
     }
    }
   }
   d.adoquin(-.964,7.35,1.512,2.784,0xb5755c)
   seto(1.917,.331,5.946,2.349)
  }
 }
 // Zonas libres entre las casas. Los senderos y los jardines son
 // interpretativos. No se añaden vías públicas ni usos de áreas comunes.
 const X=-2325.3,Z=-1868.4
 d.orientar(X,Z,eje)
 for(const u of [-10.204,10.619]){
  d.adoquin(u,1.387,3.792,33.861,0xac705e)
  for(const z of [-11.958,-4.389,3.187,10.754]){
   d.adoquin(u+2.859,z,1.745,5.561,0x66864c)
  }
 }
 d.orientar()
 for(const [u,v,h] of [[-7.497,10.82,6.199],[-7.416,-3.481,7.521],[13.358,8.73,6.816],[13.31,-6.439,7.727]]){
  d.arbol(X+cos(eje)*u+sin(eje)*v,Z-sin(eje)*u+cos(eje)*v,h,'palma')
 }
}

function bombonier(d){
 const {c,ventana,seto}=piezas(d)
 d.orientar(-2268.3,-1845.9,-.408908)
 const ocre=0xdac09b,teja=0xaa6547,piedra=0xdab898,
       cafe=0x684536,oscuro=0x374046
 c(0,7.09,-.718,12.978,17.02,26.56,ocre)
 c(-.029,9.994,13.125,.657,11.187,1.743,teja)
 for(const s of [-1,1]){
  c(s*5.862,9.989,13.073,1.192,11.164,1.879,teja)
  for(let j=0;j<5;j++){
   const y=1.444+j*2.811
   for(const z of [-11.398,-5.136,-2.732,2.41,7.231,10.894]){
    c(s*6.529,y+1.42,z,.094,1.27,1.777,humo)
    if(d.detalle)c(s*6.584,y+1.426,z,.039,1.26,.053,aluminio)
   }
   for(const x of [1.689,4.742])c(s*x,y+1.5,-14.035,1.995,1.272,.093,humo)
   if(!j)continue
   const x=s*2.788
   ventana(x,y+1.337,12.609,3.828,2.18,4,oscuro,cafe)
   c(x,y,13.219,5.022,.352,1.641,marfil)
   c(x,y+.424,13.872,5.031,.732,.246,ocre)
   c(x,y+.847,13.877,5.064,.119,.297,teja)
   c(x,y+1.094,13.931,5.016,.057,.081,cafe)
   if(d.detalle)for(let k=0;k<=6;k++)c(x+(k-3)*.824,y+.971,13.925,.049,.289,.049,cafe)
  }
 }
 c(0,15.464,13.219,12.985,.253,1.656,marfil)
 // La toma desde la 59 muestra un acceso elevado, jardineras y un
 // pavimento rojizo que se prolonga hasta el andén.
 c(.001,.541,13.329,12.956,2.797,1.944,teja)
 c(.001,1.994,13.349,12.999,.149,1.977,piedra)
 c(.002,4.212,13.141,12.997,.201,1.806,marfil)
 for(const x of [-6.017,-.166,5.852])c(x,3.078,13.115,.688,2.209,1.68,teja)
 ventana(-3.018,3.11,12.611,4.027,1.444,4,oscuro,cafe)
 ventana(2.333,3.104,12.612,3.314,2.067,3,oscuro,cafe)
 for(let k=0;k<6;k++){
  const h=1.834-k*.173,z=14.489+.382*k
  c(2.099,(h+.474)/2,z,3.891,h-.474,.395,teja)
  c(2.098,h+.027,z,3.915,.064,.394,piedra)
 }
 for(const [x,w] of [[-3.112,6.416],[5.282,2.367]]){
  c(x,1.024,15.481,w,1.052,2.334,teja)
  c(x,1.577,15.484,w+.076,.123,2.387,piedra)
  seto(x,1.812,16.027,w-.113)
 }
 d.adoquin(2.096,17.052,3.879,1.423,0xa15b47)
 d.adoquin(-3.094,17.249,6.35,1.173,0x75934f)
 d.adoquin(5.213,17.079,2.258,.803,0x769458)
 d.orientar()
}

export const rioConjuntos=[
 {id:'riomar-altos-59',...patio59,pisosJuego:2,alturaJuego:6.24,n:'Conjunto Residencial Altos de Riomar',dir:'Carrera 59 #94-138 · Altos de Riomar',
  x:-2323.534,z:-1842.153,a:-.023351,elevacion:-.124,radio:123,
  ocultar:hileras.flat(),dibujar:casas,alcance:'Doce plantas localizadas. Altura inferida por área. Fachadas y jardines según fotos del sector, sin verificar casa a casa',
  edificio:{x:-2325.3,z:-1868.4,h:6.24,ancho:52.19,encuadre:.561,nombre:'Conjunto Residencial Altos de Riomar'},
  fuente:'https://valortotal.com.co/edificio/barranquilla/carrera-59-94-138'},
 {id:'riomar-bombonier',pisosJuego:5,n:'Edificio Bombonier',dir:'Carrera 59 #94-82 · Altos de Riomar',
  x:-2273.67,z:-1825.248,a:.24152,elevacion:-.222,radio:113,
  ocultar:[[-2268.3,-1845.9]],dibujar:bombonier,alcance:'Entrada según foto parcial y cinco pisos según registro. Balcones, ventanas y colores estimados',
  edificio:{x:-2268.3,z:-1845.9,h:15.6,ancho:13.07,encuadre:.52,nombre:'Edificio Bombonier'},
  fuente:'https://www.waze.com/es-419/live-map/directions?from=place.w.186908782.1868956750.21744954'}
]
