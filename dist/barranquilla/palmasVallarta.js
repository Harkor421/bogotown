// Palmas del Río · Vallarta. Ver las fuentes y la identificación parcial de
// los cuerpos en source/barranquilla/norte/palmasVallarta.md.
// Plantas de © colaboradores de OpenStreetMap, por orden de identificador.
const {cos,sin,hypot,atan2,PI}=Math
const A=-.538,C=cos(A),S=sin(A),D=7.16,H=33.24,P=3.12
const arena=0xc3a98c,cal=0xeae9e3,ceniza=0xb8b9b5,claro=0xd5bfa5,tabaco=0x886c59
const negro=0x29272a,vidrio=[0x29373b,0x586365,0x38454b,0x727c80,0x303537,0x484c4c]
const anclas=[[-2869.9,-2346.7],[-2834.1,-2326],[-2791.2,-2366.3],[-2825.7,-2387.9]]
const plantas=[
 // 1301849663
 [[-2878.9,-2366.8],[-2884.9,-2357],[-2876.4,-2351.9],[-2878.7,-2348.1],[-2886.1,-2352.5],[-2890.9,-2344.6],[-2878.1,-2337],[-2875.5,-2341.4],[-2872.6,-2339.7],[-2875.1,-2335.6],[-2861.7,-2327.6],[-2857.6,-2334.5],[-2864.6,-2338.7],[-2862,-2343],[-2853.9,-2338.1],[-2847.8,-2348.2]],
 // 1301849664
 [[-2843.2,-2346.1],[-2849.2,-2336.3],[-2840.7,-2331.3],[-2843,-2327.4],[-2850.4,-2331.8],[-2855.2,-2324],[-2842.4,-2316.4],[-2839.8,-2320.7],[-2836.9,-2319],[-2839.4,-2314.9],[-2826.1,-2307],[-2821.9,-2313.9],[-2828.9,-2318.1],[-2826.4,-2322.3],[-2818.2,-2317.5],[-2812.1,-2327.5]],
 // 1301849665
 [[-2800.3,-2386.4],[-2806.2,-2376.6],[-2797.7,-2371.6],[-2800.1,-2367.7],[-2807.4,-2372.1],[-2812.2,-2364.3],[-2799.5,-2356.7],[-2796.8,-2361.1],[-2794,-2359.4],[-2796.4,-2355.2],[-2783.1,-2347.3],[-2778.9,-2354.2],[-2785.9,-2358.4],[-2783.4,-2362.6],[-2775.2,-2357.8],[-2769.2,-2367.8]],
 // 1301849666
 [[-2834.8,-2408],[-2840.7,-2398.2],[-2832.3,-2393.2],[-2834.6,-2389.3],[-2841.9,-2393.7],[-2846.7,-2385.9],[-2834,-2378.3],[-2831.3,-2382.6],[-2828.5,-2380.9],[-2831,-2376.8],[-2817.6,-2368.8],[-2813.4,-2375.8],[-2820.5,-2380],[-2817.9,-2384.2],[-2809.8,-2379.4],[-2803.7,-2389.4]]
]
export function puntoVallarta(u,v){return [-2830.2+C*u+S*v,-2356.8-S*u+C*v]}
const local=([x,z])=>[(x+2830.2)*C-(z+2356.8)*S,(x+2830.2)*S+(z+2356.8)*C]
const [U,V]=[40.91,2.02],origen=puntoVallarta(U,V)
const a=atan2(1,.307),s=sin(a),c=cos(a)
const portal=(x,z)=>[39.42+x*c+s*z,V-x*s+c*z]
const frente=[[29.31,43.48],[29.48,35.53],portal(-30,0),portal(31,0),[52.8,-43.52]]
const trasera=[[-32.19,-44.23],[-62.21,43.78]]
const cubierta=[...frente,...trasera]
const base=[...frente.slice(0,3),portal(-9.38,0),portal(-9.38,-4.1),portal(9.38,-4.1),
 portal(9.38,0),...frente.slice(3),...trasera]
const area=p=>Float32Array.from(p.flatMap(([x,z])=>puntoVallarta(x,z)))
const bloque=(d,p,y,h,color,nombre)=>{
 const [u,v]=p[0]
 d.superficie(u-U,y,v-V,nombre,T=>{
  const f=new T.Shape()
  for(const [i,[x,z]] of p.entries())f[i?'lineTo':'moveTo'](x-u,v-z)
  f.closePath()
  const geometria=new T.ExtrudeGeometry(f,{depth:h,bevelEnabled:false})
  geometria.rotateX(-PI*.5)
  return {geometria}
 },color)
}
// Ejes de cada tramo del contorno, con la normal exterior en +z.
function tramo([x,z],[u,v]){
 const l=hypot(u-x,v-z),m=(u-x)/l,n=(v-z)/l
 return {l,g:atan2(-n,m),p:(t,k=0)=>[x+m*t-n*k,z+n*t+m*k]}
}
function en(d,{g,p}){
 return (t,y,k,w,h,f,color,acabado)=>{
  const [u,v]=p(t,k)
  d.caja(u-U,y,v-V,w,h,f,g,color,acabado)
 }
}
function torre(d,j){
 const p=plantas[j].map(local)
 const muros=p.map((q,i)=>tramo(q,p[(i+1)%p.length]))
 const planta=[]
 for(const [i,m] of muros.entries()){
  const {l,p}=m,b=en(d,m)
  planta.push(p(0))
  const huecos=i===5?[l-4.32]:i===9?[4.32]:i===15?[l*.323,l*.677]:[]
  const w=i===15?5.49:5.32
  // Cada columna de balcones queda dentro de su planta. Los quiebres
  // también se ven en el corte de los costados y en la cara inferior.
  for(const x of huecos){
   const a=x-w/2,f=x+w/2
   planta.push(p(a),p(a,-1.47),p(f,-1.47),p(f))
   for(let k=0;k<8;k++){
    const y=D+P*k
    b(x,y+1.42,-1.43,w-.18,2.61,.13,vidrio[(j+k+1)%3])
    b(x,y+.048,-.707,w+.02,.226,1.59,cal)
    if(j<2){
     b(x,y+.662,-.098,w,.781,.115,0x314247)
     b(x,y+.198,-.089,w,.372,.209,cal)
    }else b(x,y+.516,-.098,w,.826,.204,k===0?tabaco:cal)
    b(x,y+1.083,-.109,w,.081,.085,negro)
    if(!d.detalle)continue
    for(const h of [-1,0,1])b(x+h*1.159,y+1.43,-1.343,.064,2.59,.058,negro)
    for(const h of [-1,1])b(x+h*1.53,y+.977,-.11,.04,.171,.043,negro)
    if((k+j)%4===1&&i!==15){
     const [u,v]=p(x+1.88,-.693)
     b(x+1.88,y+.472,-.69,.482,.65,.604,0x9b7663)
     d.mata(u-U,y+.77,v-V,.595,k,0x526738)
    }
   }
  }
  // El zócalo oscuro deja una franja clara bajo el segundo nivel.
  if(!huecos.length)b(l/2,D+1.36,.009,l,2.72,.057,0x746255)
  b(l/2,D+P-.228,.072,l+.07,.532,.243,cal)
  if(i===5||i===9||i===15){
   b(l/2,H-.63,-.586,l+.114,1.26,1.556,cal)
   if(i!==15){
    const x=i===5?.449:l-.449
    b(x,(D+H)/2,.096,.936,H-D,.308,cal)
    const t=i===5?l-.747:.747
    b(t,(D+H)/2,.075,1.3,H-D,.307,tabaco)
   }
  }
  if(i===4||i===10||i===0||i===14){
   const e=i===4||i===14?l-1.56:1.56
   b(e,(D+H+2.09)/2,.053,3.18,H-D-2.09,.21,cal)
   b(l*.5,H-.418,-.031,l,.855,.184,(i===4||i===10)?arena:cal)
  }
  if(i===6||i===8)continue
  // x, ancho y altura de los paños. Las caras a la 64A y al patio
  // concentran los ventanales y las franjas horizontales de aluminio.
  const bandas=i===5?[[4.51,5.28,2.59]]:i===9?[[l-4.68,5.29,2.59]]:
   i===15?[[4.05,4.51,2.43],[l*.5,3.71,1.94],[l-4.07,4.51,2.43]]:
   i===4||i===14?[[1.374,1.95,2.47]]:i===10||i===0?[[l-1.44,1.985,2.47]]:
   i===7?[[l/2,l-.27,1.58]]:i===2||i===12?[[l*.51,1.62,1.63]]:
   [[l*.29,1.96,1.94],[l*.732,2.25,2.35]]
  for(let k=0;k<8;k++)for(const [x,w,h] of bandas){
   const y=D+k*P+1.472
   const n=(i+j+k*5+Math.floor(x))%vidrio.length
   b(x,y,.045,w+.121,h+.128,.09,negro)
   b(x,y,.106,w,h,.067,vidrio[n])
   if(!d.detalle||h<1.99)continue
   b(x,y,.15,.067,h,.057,negro)
   b(x,y-.682,.157,w,.058,.071,negro)
   if(w>3){
    for(const t of [-1,1])b(x+t*w*.254,y,.152,.069,h,.052,negro)
    if(n===2||n===3)for(let t=0;t<4;t++)b(x,y+h/2-.129-t*.135,.157,w-.023,.071,.048,ceniza)
   }
  }
 }
 bloque(d,planta,D-.16,H-D-1.02,arena,'Vallarta · torre '+(1301849663+j))
 bloque(d,p,H-1.205,1.157,0xdedbd4,'Remate de azotea')
 if(j===2){
  // En la foto, un marco oscuro cubre las dos primeras plantas
  // de la fachada que mira al parque infantil.
  d.caja(28.14-U,D+6.28,-14.704-V,17.14,.82,.72,0,negro)
  d.caja(28.14-U,D+3.039,-14.716-V,17.38,.4,2.471,0,cal)
  for(const x of [19.921,25.09,31.19,36.359]){
   d.caja(x-U,D+3.032,-14.704-V,.609,6.079,.762,0,negro)
   d.caja(x-U,D+1.49,-14.304-V,.389,2.956,.123,0,claro)
  }
  d.caja(28.14-U,D+1.486,-16.717-V,6.297,2.988,.27,0,vidrio[0])
  for(const x of [26.927,28.14,29.353])d.caja(x-U,D+1.485,-16.535-V,.064,2.966,.108,0,negro)
 }
 const [x,z]=local(anclas[j])
 d.caja(x-U,H+.589,z-V,5.41,1.374,4.39,0,cal)
 d.caja(x-U,H+1.277,z-V,5.83,.118,4.73,0,ceniza)
 if(d.detalle){
  d.caja(x-U-.77,H+.679,z-V+2.196,1.11,1.246,.1,tabaco)
  d.viga(x-U+1.19,H+.006,z-V+.57,x-U+1.19,H+2.23,z-V+.57,.038,ceniza)
 }
}

const acceso={p:portal,g:a}
function plataforma(d){
 // La losa tiene su propia huella. El retranqueo central deja pasar
 // al peatón hasta la mampara, sin extender el suelo a la calzada.
 bloque(d,base,-2.8,D+2.51,0x494443,'Estacionamiento bajo la terraza')
 bloque(d,cubierta,D-.395,.393,0xd9c9b0,'Terraza de Vallarta')
 for(let k=0;k<cubierta.length;k++){
  const m=tramo(cubierta[k],cubierta[(k+1)%cubierta.length]),b=en(d,m),l=m.l
  b(l/2,D+.337,-.098,l+.013,.691,.271,arena)
  b(l/2,D+.739,-.098,l+.014,.126,.368,cal)
  if(k===2)continue
  b(l/2,D-1.462,.07,l,2.984,.264,arena)
  b(l/2,D-1.057,.21,l,.912,.057,ceniza)
  if(d.detalle)for(let n=.5;n<l-.35;n+=1.142)b(n,D-1.057,.244,.029,.91,.056,tabaco)
  for(let n=2.24;n<l-.3;n+=5.804)b(n,D-4.588,.154,.747,4.127,.586,0x9a826c)
 }
 const b=en(d,acceso)
 // Doble banda clara de ventilación a cada lado de la portería.
 for(const t of [-1,1]){
  const extremo=t<0?-30:31,ancho=Math.abs(extremo)-9.31,x=extremo-t*ancho/2
  b(x,5.449,.079,ancho,3.431,.246,arena)
  b(x,5.528,.227,ancho,1.07,.069,ceniza)
  for(let i=0;i<5;i++)b(x,5.063+i*.235,.273,ancho,.044,.04,cal)
  for(let i=0;i<4;i++)b(t*(10.14+i*5.611),1.11,.046,.719,5.568,.662,arena)
  b(9.39*t,3.56,.433,.552,8.783,1.028,negro)
  b(9.3*t,1.491,-1.97,.521,4.926,4.15,tabaco)
  b(9.26*t,4.128,-1.98,.694,.339,4.724,ceniza)
  b(5.21*t,1.461,-3.984,7.36,3.535,.13,vidrio[0])
  b(1.59*t,1.479,-3.845,.163,3.583,.27,ceniza)
  for(let j=0;j<7;j++)b(t*(1.91+j*1.011),1.616,-3.887,.064,3.258,.082,negro)
  for(let j=0;j<5;j++){
   const u=t*(11.51+j*3.496)
   b(u,.213,1.127,3.45,1.553,.742,0x596f40)
   if(!d.detalle)continue
   for(let n=-2;n<=2;n++){
    const [x,z]=portal(u+n*.618,1.065+.135*cos(j+n))
    d.mata(x-U,.807,z-V,.67+.12*cos(n),j,0x4e692a)
   }
  }
 }
 b(0,5.467,-.016,18.59,3.398,.24,claro)
 b(0,6.96,.164,19.334,.192,.829,cal)
 b(0,7.722,.317,19.334,.359,1.081,negro)
 b(0,7.382,.13,18.342,.354,.207,tabaco)
 b(0,3.586,-1.857,18.8,.47,4.372,tabaco)
 b(0,1.508,-3.984,3.058,3.48,.14,0x4d5756)
 b(0,1.52,-3.801,.054,3.459,.093,negro)
 if(d.detalle){
  for(let i=-3;i<=3;i++){
   const [x,z]=portal(i*2.23,-1.88)
   d.cieloRaso(x-U,3.331,z-V,2.19,.072,3.613,0xb8ad9e,a)
  }
  const [x,z]=portal(0,.186)
  d.panel(x-U,5.412,z-V,a,7.31,1.025,'vallarta-99c',g=>{
   g.textAlign='center';g.textBaseline='middle';g.fillStyle='#22211e'
   g.font='bold 114px Georgia';g.fillText('VALLARTA',512,67,926)
   g.beginPath();g.moveTo(177,108);g.bezierCurveTo(410,131,451,86,531,93)
   g.bezierCurveTo(622,101,657,134,881,102);g.strokeStyle='#354e54';g.lineWidth=6;g.stroke()
  })
 }
}
// Se distinguen el césped, dos superficies azules, una roja, las
// cubiertas amarillas y los soportes oscuros. La posición es aproximada.
function juegos(d){
 const b=(x,y,z,w,h,l,c,a=0)=>d.caja(x-U,D+y,z-V,w,h,l,a,c)
 const tubo=(x,y,z,u,h,v,r,c)=>d.viga(x-U,D+y,z-V,u-U,D+h,v-V,r,c)
 const rojo=0xb44223,dorado=0xe39111,azul=0x27749a
 b(29.09,.017,3.16,12.349,.046,20.84,0x74853d)
 for(const [x,z,w,l,c] of [[31.27,8.89,3.67,4.87,azul],[31.37,9.89,2.95,2.85,rojo],[32.93,1.31,1.38,1.58,azul]]){
  d.esfera(x-U,D+.053,z-V,w,.011,l,c)
 }
 for(const z of [7.711,9.348]){
  b(31.61,1.171,z,1.51,.156,1.648,rojo)
  for(const k of [-1,1])for(const t of [-1,1])
   tubo(31.61+k*.665,.06,z+t*.701,31.61+k*.665,2.632,z+t*.701,.05,negro)
  d.tronco(31.61-U,D+2.908,z-V,1.186,.081,.788,dorado)
 }
 for(const k of [-1,1]){
  tubo(32.21,1.228,7.711+k*.309,34.09,.473,7.711+k*.309,.105,dorado)
  tubo(34.09,.473,7.711+k*.309,34.462,.385,7.711+k*.309,.101,dorado)
  tubo(30.982,.038,10+k*.232,29.67,1.971,10+k*.232,.054,negro)
  tubo(29.67,1.971,10+k*.232,28.29,.038,10+k*.232,.054,negro)
 }
 tubo(34.462,.338,7.711,32.161,1.113,7.711,.274,rojo)
 tubo(33.11,.098,1.32,33.11,1.247,1.32,.084,negro)
 tubo(32.69,1.05,1.32,33.53,1.05,1.32,.056,dorado)
 b(21.427,1.576,4.882,7.202,3.15,9.683,cal)
 b(21.427,3.243,4.882,7.657,.212,9.894,ceniza)
 b(22.433,1.313,-.012,4.425,2.553,.147,vidrio[1])
 for(const x of [20.915,22.433,23.951])b(x,1.315,-.128,.084,2.619,.079,negro)
}


// Postes de la cerca que se ve a la izquierda, junto a la 64A.
// Cada tramo se apoya en la rasante del andén, que sube hacia la 100.
function cerca(d){
 for(let i=0;i<=25;i++){
  d.orientar(...puntoVallarta(27.22-i*3.051,45.367),A)
  d.caja(0,.49,0,.256,1.754,.226,0,arena)
  d.caja(0,1.394,0,.343,.108,.324,0,cal)
  if(i===25)continue
  d.caja(-1.523,.114,0,3.058,.478,.143,0,ceniza)
  d.caja(-1.523,.99,0,3.058,.052,.072,0,negro)
  if(d.detalle){
   d.perfiles(-1.523,.653,0,2.837,.727,.038,22,false,negro)
   if(i<19)for(const t of [-2.36,-1.74,-.84])d.mata(t,0,-.695,.827+.209*sin(i+t),i,0x416331)
  }
 }
}

function vista(vista,nombre,[u,y,v],x,h,z,campo){
 const [m,n]=puntoVallarta(u,v)
 return {vista,nombre,origen,ojo:[m,y,n],campo,
  rumbo:atan2(x-u,v-z)-A,inclinacion:atan2(y-h,hypot(x-u,z-v))}
}
const foto=vista('esquina','Torres desde la 64A',[75.02084,34.28102,98.67719],0,7,0,34.05024)
Object.assign(foto,{rumbo:-.63662873-A,inclinacion:.24292879,encuadre:.63926965})
const [x,z]=puntoVallarta(...portal(0,13.598))
const alturas=[28.84,31.65,32.69,29.24]
export const palmasVallarta=[{
 id:'palmas-vallarta',n:'Vallarta',dir:'Calle 99C #64A-45',residenciaPropia:696277614,
 fuente:'https://www.meloyalvarez.com/proyectos/diseno-estructural/torres-de-vallarta',
 alcance:'Tres torres y acceso en foto de obra. Cuarta torre y lados ocultos estimados.',
 x,z,a:atan2(origen[0]-x,z-origen[1]),elevacion:-.213,radio:216,
 ocultar:anclas,solidos:[area(base),...plantas.map(p=>Float32Array.from(p.flat())),
  area([[-49.21,45.231],[27.353,45.231],[27.353,45.511],[-49.21,45.511]])],
 alto:37,altosSolidos:[8.97,...alturas.map(h=>h+1.47),1.46],
 medidasPorHuella:Object.fromEntries(alturas.map((h,i)=>[1301849663+i,[h,arena,8]])),
 perspectivas:[foto,
  vista('cerramiento','Cerca sobre la 64A',[26.1,2.127,51.287],4.297,5.717,43.651,54),
  vista('portal','Entrada por la calle 99C',[53.283,1.364,3.71],39.42,4.337,2.02,48),
  vista('podio','Juegos sobre la portería',[36.054,9.93,-3.39],31.61,9.874,7.711,53),
  vista('patio','Balcones desde la terraza',[1.452,9.01,8.346],26.19,18.971,-15.65,58),
  vista('cubiertas','Cuatro plantas en H',[-7.7,103.4,58.1],-5.67,14.73,-3.67,65)
 ],
 dibujar(d){
  d.orientar(...origen,A)
  plataforma(d)
  for(let i=0;i<4;i++)torre(d,i)
  juegos(d)
  cerca(d)
  d.orientar()
 }
}]
