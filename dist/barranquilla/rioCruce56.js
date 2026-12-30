// Cruce de la carrera 56 con la calle 94. Estudio de plantas y volumen.
// Acabados a partir del entorno. Sin fotografías propias de estos frentes.
// Para la relación entre las direcciones y las plantas véase rioCruce56.md.
const {sin,cos,atan2,hypot,PI}=Math
const H=12.48,cal=0xeee9dc,aluminio=0xb7b7ae,hierro=0x454243,arena=0xcbb898,
      canto=0x9f9690,barro=0xa6674b,oscuro=0x263338
const plantas=[
 // Centro, giro, tono orientativo y contorno en metros del juego.
 [[-2401.1,-1636.2],-.336,0xe5daca,[[6.31,13.06],[6.31,-12.97],[-6.27,-12.97],[-6.27,13.06]]],
 [[-2381.1,-1629.1],-.336,0xece5d7,[[7.29,14.98],[7.29,-14.71],[1.75,-14.71],[1.75,-12.57],[-1.64,-12.57],[-1.64,-14.96],[-7.33,-14.96],[-7.33,14.98]]],
 [[-2362.3,-1619.6],-.336,0xe9decd,[[3.07,13.65],[9.01,-13.63],[-9.01,-13.63],[-9.01,13.65]]],
 [[-2334,-1600.9],-.539,0xe3d8ca,[[7.79,10.91],[7.79,-.17],[4.42,-.17],[4.42,-2.75],[7.88,-2.75],[7.88,-11.02],[-2.17,-11.02],[-2.17,-5.97],[-5.61,-5.97],[-5.61,1.08],[-7.89,1.08],[-7.89,10.91]]]
]
function masa(d,c,k){
 const [,,color,p]=plantas[k]
 const volumen=(l,r,m,n)=>c((l+r)*.5,H*.5-.976,(m+n)*.5,r-l,H+1.952,n-m,color)
 if(!k)volumen(-6.27,6.31,-12.97,13.06)
 if(k===1){
  volumen(-7.33,7.29,-12.57,14.98)
  volumen(-7.33,-1.64,-14.96,-12.57)
  volumen(1.75,7.29,-14.71,-12.57)
 }
 if(k===2){
  volumen(-9.01,3.07,-13.63,13.65)
  // El costado de la calle 94 es oblicuo. Se cierra con un prisma
  // triangular en lugar de ocupar el vacío de la esquina con una caja.
  d.superficie(0,-1.952,0,'Tanaya · ala de la calle 94',T=>{
   const s=new T.Shape()
   s.moveTo(3.07,-13.65);s.lineTo(9.01,13.63);s.lineTo(3.07,13.63);s.closePath()
   const geometria=new T.ExtrudeGeometry(s,{depth:H+1.952,bevelEnabled:false})
   return {geometria:geometria.rotateX(-PI*.5)}
  },color)
 }
 if(k===3){
  volumen(-7.89,7.79,1.08,10.91)
  volumen(-5.61,7.79,-.17,1.08)
  volumen(-5.61,4.42,-2.75,-.17)
  volumen(-5.61,7.88,-5.97,-2.75)
  volumen(-2.17,7.88,-11.02,-5.97)
 }
 for(let j=0;j<p.length;j++){
  const [x,z]=p[j],[u,v]=p[(j+1)%p.length],a=atan2(z-v,u-x)
  const w=hypot(u-x,v-z),m=(x+u)*.5,n=(z+v)*.5
  c(m,H+.112,n,w+.091,.285,.17,cal,a)
  c(m,.031,n,w,.878,.095,canto,a)
  if(d.detalle){
   c(m,H+.272,n,w+.137,.063,.223,arena,a)
   c(m,.452,n,w+.068,.077,.135,cal,a)
  }
 }
}
// Se define una coordenada de ancho y otra de vuelo en cada fachada.
// Así las jambas de Tanaya se orientan en la misma diagonal que el muro.
function cara(d,c,x,z,a,k){
 const m=cos(a),n=sin(a)
 const pieza=(u,h,v,w,b,f,t)=>c(x+m*u+n*v,h,z-n*u+m*v,w,b,f,t,a)
 function hueco(u,y,w,h,j){
  const marco=k===1||k===3?aluminio:hierro
  const vidrio=[0x35464e,0x555b5d,0x324247,0x434344,0x515454][j%5]
  pieza(u,y,.028,w+.12,h+.114,.103,marco)
  pieza(u,y,.101,w,h,.052,vidrio)
  if(w>2.8){
   const ala=k===1 ? .342 : .212
   pieza(u,y+.5*h+.107,ala*.5,w+.376,.127,ala,cal)
   if(d.detalle)pieza(u,y+.5*h+.032,ala-.056,w+.307,.026,.054,canto)
  }
  if(!d.detalle)return
  const num=Math.ceil(w/1.18)
  if(k===0||k===2)pieza(u,y+.5*h-.284,.141,w,.038,.052,marco)
  if(w>2.342&&y<2.5&&k!==1){
   const r=Math.round(w/.178)
   for(let i=0;i<r;i++)pieza(u+w*((i+.5)/r-.5),y,.197,.021,h+.058,.024,hierro)
   for(let i of [-1,1])pieza(u,y+i*.383,.202,w+.109,.022,.04,hierro)
  }
  for(let r=1;r<num;r++)pieza(u+w*(r/num-.5),y,.134,.045,h,.047,marco)
  pieza(u,y-.5*h-.081,.093,w+.178,.078,.231,cal)
  d.cristalClaro(x+m*u+n*.162,y,z-n*u+m*.162,w-.018,h-.021,.017,0x96abad,a)
 }
 function fila(u,w,serie,ini=0,h=1.42){
  for(let i=ini;i<4;i++)hueco(u,1.945+3.12*i,w,h,i*2+serie)
 }
 function puerta(u,t,prof){
  hueco(u,1.348,1.797,2.29,4)
  pieza(u,2.653,prof*.5,3.248,.211,prof,t)
  pieza(u,-.162,prof*.5,2.526,.644,prof+.145,canto)
  for(const s of [-1,1]){
   pieza(u+s*1.156,1.327,.18,.286,2.465,.362,t)
   pieza(u+s*.087,1.355,.192,.042,.386,.063,aluminio)
   if(d.detalle){
    pieza(u+s*1.156,1.674,.397,.149,.346,.084,hierro)
    pieza(u+s*1.156,1.674,.441,.096,.24,.045,cal)
    for(let j=0;j<6;j++)pieza(u+s*(.121+j*.149),1.346,.198,.024,2.285,.036,hierro)
   }
  }
  if(d.detalle)for(const h of [.4,2.194])pieza(u,h,.216,1.761,.038,.062,hierro)
 }
 function matera(u,w,t,f=.356){
  pieza(u,.038,f,w,.848,.588,t)
  pieza(u,.442,f,w+.094,.119,.679,cal)
  pieza(u,.51,f,w-.094,.035,.497,0x74604f)
  const count=Math.ceil(w/.46)
  for(let i=0;i<count;i++){
   const l=u+w*((i+.5)/count-.5),v=f+.081*sin(i*3.71)
   d.mata(x+m*l+n*v,.492,z-n*l+m*v,.39+.45*sin(i+k)**2,i*2.35,i%2?0x627944:0x455d38)
  }
 }
 return {pieza,hueco,fila,puerta,matera}
}
function dibujar(d,k){
 const [o,a]=plantas[k]
 d.orientar(...o,a)
 const c=(x,y,z,w,h,f,t,g=0)=>d.caja(x,y,z,w,h,f,g,t)
 const pared=(x,z,g=0)=>cara(d,c,x,z,g,k)
 masa(d,c,k)
 if(k===0){
  const f=pared(0,13.06)
  f.puerta(.004,arena,1.933)
  for(let i=1;i<4;i++){
   const y=1.202+3.12*i
   f.hueco(.004,y,1.067,1.63,i)
   for(const s of [-1,1])f.pieza(.724*s,y+.321,.089,.174,3.116,.201,cal)
   for(let t=0;t<3;t++)f.pieza(.004,y-.946-.186*t,.137,1.276,.117,.136,0x9b775e)
  }
  for(const s of [-1,1]){
   f.fila(3.447*s,3.136,s+2)
   f.matera(3.457*s,3.396,arena)
   const p=pared(6.29*s+.02,0,s*PI*.5)
   for(const u of [-10.24,-4.438,2.356,8.682])p.fila(u,u<0?1.823:2.457,Math.round(u+13))
   pared(0,-12.97,PI).fila(3.358*s,2.67,s+2)
  }
 }
 if(k===1){
  const f=pared(0,14.98)
  f.puerta(-1.583,cal,2.016)
  // La oferta menciona terraza y zonas verdes. Ubicación estimada.
  c(.632,-.106,16.236,11.196,.404,2.491,canto)
  f.matera(-4.577,3.782,canto,1.387)
  f.matera(3.312,4.458,canto,2.061)
  if(d.detalle)for(let j=0;j<13;j++){
   const x=-4.534+.855*j
   for(let t=0;t<3;t++)c(x,.106,15.446+t*.806,.834,.041,.787,(j+t)%4?0xc4b9a5:0xd7cbb7)
  }
  f.fila(3.148,4.476,1,0,1.739)
  f.fila(-4.559,2.428,3)
  f.fila(-1.608,1.368,2,1,1.788)
  for(const s of [-1,1])f.pieza(-1.608+s*.962,7.636,.122,.229,9.429,.266,cal)
  if(d.detalle){
   for(const x of [-5.749,-3.121,1.619,4.874]){
    d.racimo(x,.975,x<0?16.38:17.054,.297,0,x<0?0xab5165:0xa34372)
   }
  }
  for(const s of [-1,1]){
   const p=pared(7.31*s-.02,0,s*PI*.5)
   for(const u of [-11.458,-6.648,-1.828,4.184,10.612])p.fila(u,Math.abs(u)<7?1.609:2.845,Math.round(u+14))
   pared(s*4.469,s<0?-14.96:-14.71,PI).fila(0,2.825,s+1)
  }
  pared(0,-12.57,PI).fila(0,1.069,1)
 }
 if(k===2){
  const g=atan2(27.28,5.94)
  const f=pared(6.04,.01,g)
  f.puerta(-3.679,arena,1.443)
  f.matera(-8.672,4.575,arena)
  for(const s of [-1,1])f.pieza(-3.66+s*.95,7.422,.083,.207,9.723,.188,cal)
  f.matera(1.22,4.673,arena)
  for(const u of [-11.673,-7.393,-3.621,1.564,6.853,11.373]){
   const puerta=Math.abs(u+3.62)<.1
   f.fila(u,puerta?1.238:2.499,Math.round(19+u),puerta?1:0)
  }
  const p=pared(-9.01,0,-PI*.5)
  for(const u of [-10.311,-3.249,3.461,10.131])p.fila(u,2.274,Math.round(u+15))
  const frente=pared(0,13.65)
  frente.fila(-6.166,2.998,3)
  frente.fila(-.412,3.582,1)
  for(const u of [-6.048,0,6.152])pared(0,-13.63,PI).fila(u,2.634,Math.round(7+u))
 }
 if(k===3){
  const f=pared(0,10.91)
  f.puerta(1.662,cal,.87)
  for(let j=1;j<4;j++)f.pieza(1.698,j*3.12+.925,.131,1.952,.332,.269,cal)
  f.fila(-4.382,3.643,1)
  f.fila(1.69,1.723,3,1)
  f.fila(5.176,2.656,2)
  for(const u of [-4.208,5.344])f.matera(u,3.215,barro)
  for(const [x,z,w,dir] of [[7.79,7.914,2.674,1],[7.79,2.608,1.925,1],[7.88,-7.049,2.869,1],
   [-7.89,6.385,3.296,-1],[-5.61,-2.414,1.96,-1],[-2.17,-8.412,1.266,-1]]){
   pared(x,z,dir*PI*.5).fila(0,w,Math.round(14+z))
  }
  for(const x of [.32,5.333])pared(x,-11.02,PI).fila(0,2.877,Math.round(x))
  pared(4.42,-1.513,PI*.5).fila(0,1.054,4)
 }
 d.orientar()
}

function sitio(k,id,n,dir,fuente,alcance,ancho,cam,vistas){
 const [o,A]=plantas[k],punto=(u,v)=>[o[0]+u*cos(A)+v*sin(A),o[1]-u*sin(A)+v*cos(A)]
 const [u,v,i,j,elevacion]=cam,[x,z]=punto(u,v),[X,Z]=punto(i,j)
 const perspectivas=vistas.map(([vista,nombre,m,h,p,s,t,inclinacion,campo])=>{
  const [a,b]=punto(m,p)
  return {vista,nombre,origen:o.slice(),ojo:[a,h,b],rumbo:atan2(s-m,p-t)-A,inclinacion,campo}
 })
 return {id,n,dir:dir+' · Altos de Riomar',x,z,a:atan2(X-x,z-Z),elevacion,radio:138,
  ocultar:[o.slice()],alturaJuego:H,pisosJuego:4,alto:H+.304,
  edificio:{x:o[0],z:o[1],h:H,ancho,nombre:n,encuadre:.459},
  fuente,alcance,perspectivas,dibujar:d=>dibujar(d,k)}
}
export const rioCruce56=[
 sitio(0,'riomar-56-44','Bloque vecino de Romana','Carrera 56 · alrededor del #94-44',
  'https://directorio-empresas.einforma.co/informacion-empresa/opa-desarrollo-sas',
  'Planta rectangular de cuatro niveles. La distancia a la esquina sitúa aquí el #94-44 con probabilidad. Fachadas y ubicación del acceso estimadas. Sin fotografía individual.',
  12.58,[-5.794,26.524,-1.417,13.059,-.294],[
   ['hacia94','Alineación hacia la calle 94',-11.61,14.42,32.18,4.024,10.178,.282,56]
  ]),
 sitio(1,'riomar-56-romana','Romana','Carrera 56 #94-24',
  'https://www.fincaraiz.com.co/apartamento-en-arriendo-en-altos-de-riomar-barranquilla/194407927',
  'Planta de cuatro niveles. La oferta menciona terraza y zonas verdes. Se estiman su posición y el acabado del frente. Falta contrastar las fachadas con una foto del edificio.',
  14.62,[4.622,26.714,1.301,14.95,-.302],[
   ['terraza','Hipótesis de terraza y jardín',-6.492,4.763,23.641,-1.381,15.457,.183,54],
   ['trasera','Entrante de la cubierta',-9.376,26.001,-20.358,.018,-8.622,.901,64]
  ]),
 sitio(2,'riomar-94-tanaya','Tanaya','Calle 94 #56-15',
  'https://www.aptologia.com/edificio/barranquilla/allegro',
  'Esquina y dirección coincidentes. El aviso del 401 sugiere al menos cuatro niveles. Se conservan el trapecio y la orientación de la planta. Huecos y acabados aproximados. Sin foto propia.',
  27.92,[19.283,4.813,6.108,2.411,-.301],[
   ['esquina','Cambio de dirección del muro',14.721,7.496,22.461,2.971,12.972,.063,62],
   ['trapecio','Planta sobre las dos calles',21.854,31.138,7.979,.158,2.331,.742,63]
  ]),
 sitio(3,'riomar-56-opuesto','Frente a Montpellier','Carrera 56 · costado par junto a la calle 94',
  'https://www.openstreetmap.org/way/675042885',
  'Cuatro niveles y retranqueos en ambos costados según la planta. El edificio de enfrente sitúa la manzana. Sin placa ni foto individual. La posición de la puerta y el reparto de vanos son estimados.',
  15.68,[7.337,21.995,1.974,10.892,-.29],[
   ['patios','Patios y escalones en el perímetro',-17.813,25.251,-14.613,-.073,-1.355,.657,55]
  ])
]
