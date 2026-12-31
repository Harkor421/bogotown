// Calles 96–99, frente a Buenavista. Se usaron las fotos enlazadas en
// source/barranquilla/norte/buenaDos.md para diseñar volúmenes y materiales.
const {sin,cos,PI,atan2}=Math
const cal=0xf5f5ed,crema=0xeee5ce,acero=0xb9c2c1,antracita=0x353536,sombra=0x242a2a
const vidrios=[0x526e7d,0x375760,0x709096,0x627b89,0x49727b,0x334955]
const pares=[-1,1]
const mundo=([x,z,a],u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
function camara(p,u,v,U,V,elevacion){
 const [x,z]=mundo(p,u,v),[X,Z]=mundo(p,U,V)
 return {x,z,a:atan2(X-x,z-Z),elevacion,radio:200}
}
function taller(d,p){
 d.orientar(...p)
 const alta=d.detalle
 const b=(x,y,z,w,h,f,c,a=0)=>d.caja(x,y,z,w,h,f,a,c)
 function jardin(x,z,w,h=0){
  b(x,.17+h,z,w,.82,.76,0x476532)
  if(alta)for(let j=.4;j<w;j+=.81)
   d.esfera(x+j-w*.5,h+.52,z,.61,.36+.04*sin(j*7),.47,j%2<1?0x778f33:0x4b7627)
 }
 function vidrio(x,y,z,w,h,n,c=0){
  b(x,y,z,w+.05,h+.04,.13,acero)
  if(!alta){b(x,y,z+.06,w-.04,h,.09,vidrios[c%6]);return}
  for(let t=0;t<n;t++)
   b(x+w*((t+.5)/n-.5),y,z+.07,w/n-.06,h-.06,.105,vidrios[(c+t)%6])
 }
 function gradas(x,z,w,h,n,color){
  for(let i=0;i<n;i++){
   const y=(n-i)*h/n
   b(x,(y-.95)*.5,z+i*.32,w,y+.95,.33,color)
  }
  if(!alta)return
  for(const r of pares){
   const u=x+r*(w*.5-.07)
   for(const i of [0,n-1])b(u,h*(1-i/n)+.4,z+i*.32,.054,.88,.064,acero)
   d.viga(u,h+.84,z,u,h/n+.84,z+.32*(n-1),.037,acero)
  }
 }
 return {b,alta,vidrio,jardin,gradas}
}

const altos=[[-2790.5,-1513.3,-.344],[-2786.4,-1524,PI-.344]]
// Cuatro salientes por ala, calculados desde los vértices del contorno.
// Las fachadas se miran en sentidos opuestos, con un corredor entre ellas.
// Cada molde reúne la losa y las tres series de vanos. A distancia
// se conserva el contorno blanco del balcón con menos perfiles.
const nivelesAltos=8,pasoAltos=2.68,aleroAltos=3.06+nivelesAltos*pasoAltos
function balconesAltos(d,k,j,w){
 const y=3.06+k*pasoAltos
 d.planta('altos53-'+(j?'patio':'calle')+'-'+k%2,0,y,0,0,w/21,b=>{
  if(j){
   // En el reverso los huecos quedan separados por franjas claras.
   // La toma oblicua no permite contar barrotes ni ver el antepecho.
   for(const s of pares){
    for(const x of [2.009,8.205]){
     const u=s*x
     b(u,1.19,4.017,2.347,1.558,.136,0xb8b6a8)
     b(u,1.212,4.103,2.177,1.364,.086,vidrios[(k%2)+1])
     if(d.detalle){
      b(u,1.211,4.167,.055,1.37,.038,cal)
      b(u,.484,4.148,2.506,.121,.265,cal)
     }
    }
    b(s*5.538,1.401,4.057,1.073,1.863,.156,0x51514c)
    b(s*5.538,.581,4.173,1.361,.469,.127,cal)
    b(s*4.73,1.178,-4.171,6.449,1.367,.098,vidrios[(k%2)+1])
   }
   return
  }
  for(const [x,l,n] of [[-7.81,3.99,3],[0,8.65,6],[7.81,3.99,3]]){
   const color=vidrios[k%2+Number(x===0)]
   b(x,1.204,4.014,l+.084,2.071,.104,acero)
   b(x,1.201,4.088,l-.02,1.982,.087,color)
   b(x,0,4.357,l+.147,.169,.956,cal)
   b(x,.939,4.776,l+.126,.103,.104,cal)
   if(!d.detalle){b(x,.449,4.751,l,.849,.072,acero);continue}
   for(let i=1;i<n;i++)b(x+l*(i/n-.5),1.208,4.161,.048,1.974,.052,cal)
   {
    const m=3*n
    for(let i=0;i<=m;i++){
     const u=x+l*(i/m-.5)
     b(u,.406,4.768,.052,.737,.071,cal)
     if(i<m){
      const a=l/m
      // Dos escalones forman el arranque del arco de cada barrote.
      b(u,.78,4.768,a*.36,.132,.072,cal)
      b(u,.868,4.768,a*.69,.094,.072,cal)
     }
    }
   }
  }
  for(const s of pares)b(s*4.73,1.178,-4.171,6.449,1.367,.098,vidrios[k%2])
 })
}
function cercaAltos(d){
 const p=altos[0]
 // El eje de acceso inventariado queda libre entre los dos postigos.
 for(let i=0;i<13;i++){
  const x=-51.16+i*7.748
  d.orientar(...mundo(p,x,6.83+x*.0058),p[2])
  d.planta('altos53-cerca',0,0,0,0,1,b=>{
   b(0,.024,0,7.746,1.143,.184,0xb7a36c)
   b(0,.618,0,7.759,.087,.259,cal)
   b(0,1.789,0,7.757,.083,.122,cal)
   for(const u of [-3.874,0]){
    b(u,.834,0,.301,2.357,.292,cal)
    b(u,2.037,0,.389,.102,.387,cal)
   }
   if(d.detalle)for(let k=0;k<39;k++)b((k-19)*.197,1.281,0,.043,1.352,.051,0xdedfd7)
  })
 }
 // Caseta clara bajo dos cubiertas superpuestas y ventilación romboidal.
 d.orientar(...mundo(p,47.401,6.145),p[2])
 const b=(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
 b(0,.073,0,3.628,1.689,1.774,crema)
 b(0,2.326,0,3.682,.208,1.893,crema)
 b(0,1.566,0,3.391,1.316,1.56,sombra)
 for(const s of pares)for(const t of pares)b(1.696*s,1.573,.762*t,.258,1.435,.272,crema)
 d.tejado(0,2.421,.067,4.216,.612,2.233,0xa45342)
 if(!d.detalle)return
 for(const s of pares)b(s*1.474,3.047,-.64,.061,1.098,.068,cal)
 b(0,3.553,-.623,3.197,.092,.986,0x494038)
 function celosia(x,z,w,s){
  const h=1.33
  for(let i=-h;i<w;i+=.238)for(const k of pares){
   const a=Math.max(0,-i),b=Math.min(h,w-i)
   if(b-a<.024)continue
   const u=i+a-w/2,v=i+b-w/2
   d.viga(x+(s?0:u),1.566+k*(a-h/2),z+(s?u:0),
    x+(s?0:v),1.566+k*(b-h/2),z+(s?v:0),.038,cal)
  }
 }
 celosia(0,.846,3.232,false)
 celosia(1.753,0,1.478,true)
}
function vistaAltos(vista,nombre,j,x,h,z,u,y,v,campo,encuadre){
 const p=altos[j],[X,Z]=mundo(p,x,z),[U,V]=mundo(p,u,v)
 return {vista,nombre,origen:p.slice(0,2),ojo:[X,h,Z],rumbo:atan2(U-X,Z-V),
  inclinacion:atan2(h-y,Math.hypot(U-X,V-Z)),campo,encuadre}
}
function parque(d){
 const huecos=[[-38.27,20.90],[-13.03,21.78],[13.29,20.69],[40,21.03]]
 for(const [j,p] of altos.entries()){
  const {b,alta,gradas}=taller(d,p)
  const marfil=0xf1eed9,maiz=j?0xcdb36c:0xd9bb78,azul=0x1947a5
  for(const [i,[u,w]] of huecos.entries()){
   // El terreno baja casi cinco metros. Cada crujía tiene su propia
   // cota y la medianera absorbe el salto entre secciones.
   const x=j?-u:u
   const {b,jardin}=taller(d,[...mundo(p,x,0),p[2]])
   const l=[-52.12,-25.88,.44,26.52][i],r=[-25.88,.44,26.52,52.12][i]
   const m=((l+r)*.5-u)*(j?-1:1)
   const ala=r-l,H=aleroAltos
   b(m,(H-3.816)/2,-1.48,ala,H+3.816,5.35,crema)
   b(m,H,-1.48,ala,.27,5.82,cal)
   b(0,(H-3.816)/2,2.52,w,H+3.816,2.86,marfil)
   b(0,H,2.57,w+.33,.28,3.07,cal)
   d.tejado(m,H+.129,0,ala+.037,1.386,8.901,j?0x993f39:0x87483f,true)
   // Amarillo en el testero y el plano retranqueado del núcleo.
   const lateral=(j?-1:1)*(r-u-2.489)
   b(lateral,H*.5,2.067,4.083,H,1.74,maiz)
   if(j){
    b(lateral,H+2.068,-.176,3.718,3.946,3.526,cal)
    b(lateral,H+4.067,-.176,3.899,.14,3.793,cal)
    if(i===3)b(m-ala*.5,H*.5,-1.544,.181,H,5.265,maiz)
   }
   b(0,1.27,3.96,w-.32,3.55,.16,j?0x6a604f:azul)
   if(alta&&!j){
    for(let y=.23;y<3;y+=.25)b(0,y,4.049,w-.36,.012,.025,0x32609f)
    for(let t=-w*.5+.54;t<w*.5;t+=.54)b(t,1.5,4.044,.017,3,.026,0x3868b5)
   }
   for(const s of [-.48,0,.48])b(s*w,1.41,4.06,.43,3.37,.4,j?cal:0x5ca8b8)
   for(const s of pares)b(s*w*.233,(H+3)/2,4,.81,H-3,.26,maiz)
   for(let k=0;k<nivelesAltos;k++)balconesAltos(d,k,j,w)
   if(!j){
    jardin(0,5.45,w-2.92)
    for(const s of pares)d.arbol(s*6.4,5.23,7.43+.6*sin(i+s),'palma')
   }
  }
  // Portería con reja blanca, placa a dos líneas y peldaños en piedra.
  d.orientar(...mundo(p,j?-53:53,0),p[2])
  b(0,1.26,2.25,4.26,3.81,2.19,marfil)
  b(0,1.61,3.41,3.2,2.67,.18,sombra)
  if(alta)for(let i=-10;i<=10;i++)b(i*.153,1.57,3.53,.05,2.62,.107,cal)
  b(0,2.87,3.57,3.24,.086,.1,cal)
  b(0,3.53,3.63,5.16,1.15,.78,marfil)
  if(!j){
   d.panel(0,3.52,4.053,0,4.88,.88,'ap53',g=>{
    g.textAlign='center';g.textBaseline='middle';g.fillStyle='#523f36'
    g.font='italic 61px Georgia';g.fillText('Conjunto Residencial',512,31,933)
    g.font='bold 58px Arial';g.fillText('A L T O S  D E L  P A R Q U E',512,94,957)
   })
   gradas(0,3.78,3.44,.51,4,0xb5a699)
  }
 }
 cercaAltos(d)
 d.orientar()
}

// Carrera 52. La misma vista permite leer la cubierta clara del centro
// comercial, el alzado completo de Atlantis y las casas a su derecha.
const torre=[-2975.1,-1334.4,-.39],locales=[-2988.6,-1357.4,-.39]
const foto52='https://cf.bstatic.com/xdata/images/hotel/max1024x768/599271991.jpg?hp=1&k=46abb367f348a82f783350579c09a56c6e6d3d78d396885604557d1489145d96&o='
function atlantis(d){
 const {b,alta,vidrio,jardin}=taller(d,torre)
 const gris=0x898884,cemento=0xa8a49c
 b(0,18.3,-1,11.05,40.92,19.6,cal)
 b(-4.95,20.62,9.8,1.17,33.86,2.2,gris)
 b(5.4,22.08,9.72,.27,36.48,2.25,cal)
 b(0,39.94,-.05,11.26,.28,22.45,cal)
 b(0,39.49,-1.08,5.24,2.3,5.99,cemento)
 for(let k=0;k<12;k++){
  const y=4.14+k*2.97
  b(0,y-.1,9.79,11.03,.224,2.35,cal)
  b(-.4,y+.557,10.81,9.87,1.265,.262,gris)
  b(.08,y+1.5,9.91,.183,2.86,2.05,cal)
  b(4.92,y+.26,10.76,.87,.62,.28,cal)
  for(const s of pares){
   vidrio(s*2.16,y+1.32,8.85,3.94,2.39,4,k+(s+1)*2)
   b(s*5.552,y+1.38,-5.71,.149,1.47,4.39,vidrios[(k+3)%6])
   b(s*2.68,y+1.38,-10.81,3.52,1.55,.115,vidrios[(k+1)%6])
  }
  if(!alta)continue
  b(-.42,y+.284,10.95,9.83,.024,.028,0x64615d)
  b(-.42,y+.512,10.95,9.83,.022,.028,0x64615d)
  for(let i=0;i<3;i++)b(4.93,y+.66+i*.19,10.88,.86,.04,.062,acero)
  for(let i=0;i<2;i++){
   b(4.77,y+.9+i*.68,9.38,.78,.63,.46,0xd7d4ca)
   b(4.75,y+.9+i*.68,9.626,.54,.46,.054,0x555451)
   d.esfera(4.75,y+.9+i*.68,9.675,.19,.19,.042,acero)
  }
 }
 // Foto desde el pie de la escalera. El rótulo queda en la franja
 // horizontal del muro izquierdo, con el lector junto a la puerta.
 const piedra=0x222426,umbral=1.89,frente=10.804
 b(-2.222,1.886,9.787,6.606,4.088,2.035,cal)
 b(3.303,.792,9.713,4.46,2.161,2.036,antracita)
 vidrio(-3.027,3.466,frente,4.444,.45,4)
 b(3.299,2.916,10.403,4.446,2.146,.561,sombra)
 for(const [x,w,j] of [[1.362,.476,4],[2.023,.765,0],[3.043,1.181,2],[4.071,.741,1],[4.961,.939,2]]){
  b(x,2.907,10.734,w,2.063,.086,vidrios[j])
  b(x-w*.5-.029,2.901,10.789,.058,2.112,.061,acero)
 }
 b(2.837,3.669,10.793,1.952,.05,.078,acero)
 b(0,3.926,10.439,11.019,.135,1.635,crema)
 b(.009,2.967,10.837,1.89,1.108,.091,cal)
 d.panel(.009,3.084,10.901,0,1.668,.606,'at52',g=>{
  g.textAlign='center';g.textBaseline='middle'
  g.fillStyle='#66635e'
  g.font='bold 71px Georgia';g.fillText('ATLANTIS',512,67,958)
  g.font='italic 44px Georgia';g.fillText('Suites',711,106,511)
  for(let j=0;j<2;j++){
   g.fillStyle=j?'#417ca7':'#164778'
   g.beginPath()
   const y=4+18*j
   g.moveTo(362,y);g.bezierCurveTo(428,y+10,494,y-1,574,y+18)
   g.bezierCurveTo(484,y+24,433,y+27,362,y);g.fill()
  }
 })
 // Diez contrahuellas oscuras y un único pasamanos hacia la izquierda.
 const u=2.646,z=11.324
 b(u,1.041,10.887,3.476,1.697,.567,piedra)
 for(let i=0;i<10;i++){
  const y=umbral-i*.155
  b(u,(y+.084)*.5,z+i*.319,3.474,y-.084,.326,i%2?piedra:0x292b2e)
  if(alta)b(u,y-.018,z+.149+i*.319,3.478,.035,.045,0x676968)
 }
 for(const i of [0,5,9])b(1.027,umbral+.445-i*.155,z+i*.319,.049,.917,.054,acero)
 for(const dy of alta?[.261,.469,.681,.909]:[.909])
  d.viga(1.027,umbral+dy,z,1.027,umbral+dy-1.395,z+2.871,dy>.8?.034:.012,acero)
 b(-2.193,.94,11.393,6.134,1.922,1.108,cal)
 b(-2.191,1.931,11.396,6.211,.099,1.155,crema)
 jardin(-2.217,11.417,5.998,1.664)
 b(4.94,.961,11.208,1.028,1.984,1.117,0xe7d1bb)
 jardin(4.984,11.258,.989,1.654)
 if(alta){
  b(.981,2.861,10.89,.104,.172,.039,antracita)
  b(.985,2.891,10.915,.063,.048,.02,0x5689bf)
  for(const r of pares)b(2.426+.07*r,2.817,10.842,.032,.484,.064,acero)
  for(let i=0;i<4;i++)b(-2.225,2.574+i*.269,10.812,6.531,.012,.014,0xd4d3c9)
  for(let i=0;i<26;i++){
   const x=-4.967+.221*i
   d.esfera(x,2.214+.079*sin(7*i),11.693,.144,.353,.131,i%3?0x667735:0x9ea251)
  }
  for(const x of [-4.443,-1.492,4.949])for(let i=0;i<5;i++)
   d.esfera(x+i*.077,2.217+.062*sin(i),11.781,.089,.071,.125,i%2?0xa773a4:0xbc89b0)
  for(const x of [-2.828,.186,3.142])b(x,3.831,11.048,.127,.065,.131,0xfff2d6)
 }
 // El talud de césped se apoya en el terreno a la derecha de los peldaños.
 d.superficie(5.274,0,13.255,'Jardín de Atlantis',T=>{
  const geometria=new T.BoxGeometry(1.767,1,3.04)
  const p=geometria.attributes.position
  for(let i=0;i<p.count;i++)
   p.setY(i,p.getY(i)>0?1.118-.486*p.getZ(i):.042)
  geometria.computeVertexNormals()
  const texel=new Uint8Array(32*32*4)
  for(let i=0;i<1024;i++){
   const tono=13*sin(i*12.91+sin(i*.43)*32.6)
   texel.set([106+tono,136+tono,66+tono,255],i*4)
  }
  const map=new T.DataTexture(texel,32,32)
  map.colorSpace=T.SRGBColorSpace
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.repeat.set(3,5)
  map.magFilter=T.LinearFilter
  map.needsUpdate=true
  return {geometria,map}
 })
 d.arbol(5.353,12.391,5.971,'palma')
 b(-6.98,1.03,8.82,2.89,3.36,.25,0x99999a)
 if(alta)for(let y=.27;y<2.7;y+=.18)b(-6.98,y,8.977,2.87,.05,.048,acero)
 d.orientar()
}

function luxury(d){
 const {b,alta,vidrio,jardin}=taller(d,locales)
 // Las dos alineaciones no son paralelas. La de la calle 98 converge
 // hacia la medianera trasera. El local de esquina abre a la carrera.
 const negro=0x333335
 const borde=v=>-7.56-.19*v
 for(let j=0;j<10;j++){
  const v=-23.58+5.22*j,x=borde(v)+.5,w=12.41-x
  b(x+w*.5,2.18,v,w,8.04,5.24,0xbebcb5)
  b(x+w*.5,6.25,v,w+.08,.16,5.22,cal)
  if(alta)for(let t=-5;t<=5;t++)b(x+w*.5,6.35,v-.459*t,w,.052,.05,0xd2d0c9)
 }
 // Carrera 52. Vanos bajo el voladizo oscuro y el retorno hacia la 98.
 const canto=0x292b2e,arena=0xb59b7d,metal=0x7f8583
 b(-1.283,2.54,26.161,22.183,6.22,.334,negro)
 b(-.382,2.723,26.346,16.138,4.671,.28,arena)
 vidrio(-.384,2.311,26.516,15.808,3.032,10,1)
 b(-.381,4.184,26.665,15.729,.67,.105,0x942c23)
 for(const y of [3.817,4.545])b(-.383,y,26.706,15.787,.057,.067,0xd1ab77)
 b(-.428,.694,26.684,16.081,.396,.145,arena)
 b(8.772,2.457,26.574,2.69,5.317,.657,arena)
 b(-10.172,2.392,26.542,3.451,5.275,.491,arena)
 b(-1.278,5.92,26.41,22.825,2.24,.93,negro)
 b(-1.031,5.07,27.933,22.544,.316,3.978,antracita)
 b(-1.03,5.524,29.811,22.551,1.015,.263,canto)
 b(-12.154,5.534,27.917,.296,1.031,3.966,canto)
 for(const u of [-11.835,-7.362,.672,9.614]){
  b(u,2.363,29.279,.23,5.256,.226,metal)
  if(alta){
   b(u,.501,29.275,.354,.488,.357,arena)
   b(u,4.774,29.297,.321,.332,.327,canto)
  }
 }
 if(alta){
  for(let i=0;i<5;i++)b(-1.278,5.034+.422*i,26.887,22.814,.039,.066,0x171d1f)
  for(const y of [5.276,5.618,5.927])b(-1.029,y,29.954,22.543,.044,.064,0x485358)
  for(let i=-4;i<=4;i++){
   b(-.384+i*1.582,2.327,26.701,.069,3.038,.066,arena)
   b(-.373+i*1.542,4.876,28.469,.252,.054,.244,0xffedca)
   b(-.382+i*1.58,1.49,26.674,1.281,.543,.038,i%3?0x585448:0x735232)
  }
  for(const u of [-10.645,-9.821,8.068,8.782,9.483]){
   b(u,2.776,26.949,.27,.418,.103,0x92958a)
   b(u,2.736,27.005,.232,.28,.027,0xe1d4b6)
  }
 }
 // La jardinera baja sobre el andén devuelve la esquina. Un segundo
 // seto delimita el pequeño estacionamiento sin invadir su carril.
 b(-1.041,.456,28.893,21.443,.351,3.873,0x967a68)
 b(1.92,.664,30.221,16.512,.651,1.113,0x65493b)
 b(1.92,.974,30.228,16.619,.103,1.203,0x96674f)
 b(1.92,1.16,30.253,16.49,.409,1.083,0x527435)
 b(5.691,1.327,30.245,8.309,.421,1.12,0xd34221)
 if(alta){
  for(let k=0;k<41;k++){
   const u=-6.061+k*.399,r=.281+.049*cos(k)
   d.esfera(u,1.326+.061*sin(k*4),30.249,r,.249,.438,k>18?0xc9431a:0x6d863a)
   d.esfera(u+.059,1.429+.069*cos(9*k),30.427,.201,.157,.224,k>18?(k%3?0xef4923:0xff8319):k%2?0x91a23d:0xd5a82a)
  }
  for(let i=-3;i<=3;i++)b(-1.17+2.946*i,.655,28.391,.037,.06,2.344,arena)
 }
 jardin(-9.534,30.91,5.793,.135)
 d.arbol(-10.428,29.994,5.987,'palma')
 d.arbol(-8.624,30.123,5.338,'palma')
 d.arbol(6.044,28.718,4.901,'palma')
 // Jardín, pedestal del armario y postes de la isleta en el cruce.
 jardin(-24.442,30.72,6.921,-.062)
 b(-25.437,.179,31.417,1.038,.928,.878,0xbdb5a4)
 b(-25.443,1.073,31.398,.744,.918,.439,0xd1d0c6)
 b(-25.433,1.55,31.401,.819,.085,.515,metal)
 if(alta){
  b(-25.453,1.082,31.641,.609,.742,.034,0xc1c1b9)
  b(-25.184,1.117,31.67,.041,.172,.036,negro)
  for(let i=0;i<7;i++){
   const u=-29.114+1.666*i
   d.tronco(u,.296,32.384,.053,.048,1.113,canto)
   d.tronco(u,.765,32.384,.061,.059,.078,metal)
  }
 }
 // Retorno a la carrera 52B. La foto de 2019 sí permite leer
 // los dos avisos. El amarillo se limita a esta cara.
 b(4.837,2.36,-26.256,15.02,5.269,.395,canto)
 b(4.824,5.912,-26.418,15.218,2.217,.643,negro)
 b(4.762,4.821,-27.08,15.364,.161,2.246,canto)
 b(-1.039,2.124,-26.54,3.21,5.312,.659,arena)
 b(3.611,2.026,-26.533,6.046,3.796,.216,0x3b4647)
 b(3.611,4.187,-26.601,6.046,.672,.245,0xefa823)
 b(9.481,2.348,-26.471,5.501,5.258,.231,0x45494a)
 b(3.618,.156,-27.116,6.112,.551,1.917,0xbaac97)
 if(alta){
  for(let i=0;i<5;i++)b(4.84,5.047+.4*i,-26.761,15.276,.041,.064,canto)
  for(let j=-2;j<=2;j++){
   b(3.601+j*1.203,2.076,-26.663,.069,3.534,.07,metal)
   d.tronco(3.61+j*1.124,3.425,-26.776,.16,.092,.152,0xf4dbb3)
  }
  for(const s of pares)b(3.605+.148*s,1.54,-26.724,.047,.817,.065,acero)
  for(let j=0;j<9;j++)b(7.161+j*.572,2.362,-26.61,.345,4.986,.184,0x3b3d40)
 }
 d.panel(-1.024,3.068,-26.899,PI,2.927,.959,'luxury-nombre',g=>{
  g.textAlign='center';g.textBaseline='middle'
  for(const j of [1,0]){
   g.fillStyle=j?'#775e46':'#f3e6d0'
   g.font='85px Georgia,serif';g.fillText('L U X U R Y',512+j*6,52+j*4,951)
   g.font='32px Georgia,serif';g.fillText('P L A Z A',801+j*6,105+j*4,269)
  }
 })
 d.panel(2.645,4.186,-26.768,PI,2.582,.576,'locales-1-2',g=>{
  g.textAlign='center';g.textBaseline='middle';g.font='italic bold 114px Arial'
  g.fillStyle='#fff8e6';g.fillText('Frisby',511,72,892)
  g.fillStyle='#b31921';g.fillText('Frisby',511,68,865)
 })
 // Ocho módulos visibles desde la calle. Los locales 4 y 5 comparten marca.
 const a=-PI/2-.1877
 for(let i=0;i<8;i++){
  const v=22.83-6.5*i,x=borde(v)
  b(x,1.74,v,6.67,5.94,.64,negro,a)
  b(x-.31,2.13,v-.059,6.22,4.23,.112,[0x35413c,0x384542,0x293638][i%3],a)
  if(i!==3&&i!==4)b(x-.941,2.011,v+2.861,.488,5.505,.796,arena,a)
  b(x-.409,.417,v-.082,6.533,.929,.187,0x856a57,a)
  b(x-.16,5.84,v-.035,6.709,2.17,.48,negro,a)
  b(x-1.4,4.72,v-.26,6.67,.16,3.63,negro,a)
  if(alta){
   for(let t=-3;t<=3;t++)b(x+.187*t-.387,2.18,v-.982*t-.071,.06,4.2,.066,0x777465,a)
   for(let k=0;k<4;k++)b(x-.41,5.219+k*.409,v-.092,6.608,.042,.063,0x252525,a)
  }
 }
 const v=22.83-6.5*3.5
 d.panel(borde(v)-.52,5.99,v-.095, a,9.7,1.1,'dl98',g=>{
  g.textAlign='center';g.textBaseline='middle';g.fillStyle='#f6f4ee'
  g.font='bold 98px Arial';g.fillText('D I S L I C O R E S',512,67,968)
 })
 d.orientar()
}

// La cubierta de teja a la derecha de Atlantis corresponde a la primera
// planta contigua de la 52. No se propaga a las demás casas sin fotografía.
// El marco de Atlantis permite cotejar ambas fotos sin depender del
// punto de cámara de las casas. Se conserva el centro original en ocultar.
const casas=[-2943.7,-1326.1,-.388]
const limite52=Float32Array.from([
 [17.52,-17.39],[46.84,-17.39],[46.84,13.57],[10.62,13.57],
 [10.62,-5.96],[17.52,-5.96]
].flatMap(p=>mundo(torre,...p)))
function vistaCasas(vista,nombre,u,y,v,x,h,z,campo,encuadre){
 const [X,Z]=mundo(torre,u,v)
 return {vista,nombre,origen:torre.slice(0,2),ojo:[X,y,Z],campo,encuadre,
  rumbo:atan2(x-u,v-z)-torre[2],inclinacion:atan2(y-h,Math.hypot(x-u,v-z))}
}
function casas52(d){
 const {b,alta,jardin}=taller(d,torre)
 const hueso=0xf3ead6,ocre=0xe8cda5,piedra=0xb6a687,teja=0xd78770
 // Quiebro hacia el lindero del hotel y cuatro tramos de cubierta.
 // Solo se alcanzan a distinguir los dos primeros desde la calle.
 b(32.18,2.86,-4.56,29.32,7.88,25.66,hueso)
 b(14.17,2.73,1.14,6.7,8.04,14.2,hueso)
 b(27.58,6.813,-11.776,20.52,.16,11.715,cal)
 d.tejado(27.58,6.89,-11.776,20.52,1.036,11.715,0xce8871)
 b(42.233,6.841,-11.776,9.43,.24,11.715,cal)
 d.tejado(42.233,6.956,-11.776,9.43,.95,11.715,teja)
 function vano(u,y,v,w,h,n,tinte){
  b(u,y,v,w+.177,h+.156,.12,cal)
  b(u,y,v+.071,w,h,.067,tinte)
  if(!alta)return
  for(let i=1;i<n;i++)b(u+w*(i/n-.5),y,v+.125,.035,h,.044,cal)
  d.perfiles(u,y,v+.119,w,h-.21,.026,3,true,0xd7dedb)
  b(u,y-h*.5-.077,v+.06,w+.268,.084,.235,cal)
 }
 // Dos alas a distinto nivel. El vano largo y la ventanilla inferior
 // se ven en la vista elevada del primer saliente.
 for(let j=0;j<2;j++){
  const x=12.46+17.67*j,H=6.83+j*.445
  b(x+7.414,H-.195,1.258,18.04,.276,14.693,cal)
  d.tejado(x+7.414,H-.057,1.258,18.04,1.323,14.693,j?0xde957d:teja)
  b(x+7.52,H*.5,7.98,17.19,H-.258,1.23,j?hueso:ocre)
  if(j)b(37.843,6.867,1.223,17.628,.418,14.384,hueso)
  b(x+3.786,2.015+j*.143,j?8.456:9,6.98,3.811+j*.391,j?1.216:1.87,hueso)
  for(let i=0;i<2;i++){
   const X=j?(i?33.61:29.32):(i?20.29:14.211)
   const V=j?(i?9.07:9.587):(i?10.94:10.597)
   const largo=!(i||j),h=largo?2.146:1.127
   b(X,H-1.468,V-.852,3.51,2.84,1.712,hueso)
   b(X,H-2.941,V-.612,3.584,.148,1.348,cal)
   b(X,H-.076,V-1.529,3.968,.154,3.561,cal)
   d.tejado(X,H,V-1.529,3.968,.562,3.561,j?0xe19880:0xd7886d)
   vano(X,H-(largo?1.545:1.071),V+.008,largo?1.43:1.247,h,largo?4:3,j?0x465957:0x34474a)
   if(largo)vano(X-.117,3.234,9.959,1.217,.914,2,0x344045)
   if(alta)for(const s of pares)b(X+s*1.668,H-1.495,V+.027,.127,2.714,.078,cal)
  }
  if(!j)b(17.32,5.305,8.61,2.88,2.604,1.481,ocre)
  // El patio y los huecos detrás de los árboles son una aproximación.
  for(const u of j?[8.76,12.034,14.938]:[10.859,14.554])vano(x+u,H-1.329,8.612,1.501,1.575,3,vidrios[(j+Math.round(u))%6])
  b(x+5.695,2.238,9.969,1.072,2.793,.153,0x725339)
  b(x+9.263,3.604,10.93,5.278,.297,4.831,j?piedra:ocre)
  b(x+9.263,3.778,10.93,5.345,.115,4.956,hueso)
  b(x+9.263,1.696,13.253,4.488,3.421,.181,0xded9cd)
  d.perfiles(x+9.263,2.134,13.375,4.51,2.366,.056,8,true,cal)
  for(const s of pares)b(x+9.263+s*2.404,1.666,13.184,.332,3.734,.529,j?hueso:ocre)
  b(x+13.506,1.522,13.342,3.502,3.396,.222,hueso)
  d.verja(x+13.504,3.489,13.326,3.458,.689,.064,0,cal)
  jardin(x+13.1,12.376,3.755,1.738)
  if(alta)for(const u of [8.289,9.798])d.esfera(x+u,3.442,11.988,.166,.044,.166,0xfbeecc)
 }
 // Primer plano de la acera. Paño calado lateral y celosía del tramo
 // de frente, con huecos reales entre las diagonales.
 function celosia(x,z,w,h,giro){
  const y=h+2.76
  for(const [dy,t] of [[-.657,.105],[.652,.119]])
   b(x,y+dy,z,w+.088,t,.145,cal,giro)
  for(const s of [-1,0,1])b(x+s*w/2*cos(giro),y,z-s*w/2*sin(giro),.106,1.332,.165,cal,giro)
  if(!alta){b(x,y,z,w,1.158,.069,0xd5d3c4,giro);return}
  for(const s of pares)for(let t=-w*.5-.59;t<w*.5+.575;t+=.385){
   const a=Math.max(-w*.5,t-.58),c=Math.min(w*.5,t+.58)
   if(c-a<.048)continue
   d.viga(x+a*cos(giro),y+s*(a-t),z-a*sin(giro),x+c*cos(giro),y+s*(c-t),z-c*sin(giro),.038,cal)
  }
 }
 b(10.749,1.451,2.285,.261,4.773,16.49,piedra)
 b(10.749,1.008,11.964,.261,2.505,3.133,0xb2aa92)
 celosia(10.749,12.012,2.933,0,PI/2)
 for(let j=0;j<2;j++){
  const x=10.72+17.67*j,Y=j*.345
  b(x+1.531,1.563+Y,13.421,3.053,3.638,.147,0x8c9da0)
  d.perfiles(x+1.531,2.161+Y,13.521,3.077,2.159,.092,8,true,cal)
  b(x+4.927,1.033+Y,13.421,3.818,2.38,.272,ocre)
  celosia(x+4.927,13.434,3.715,Y,0)
  b(x+8.167,1.671,13.415,2.77,3.611,.265,hueso)
  b(x+8.09,2.145+Y,13.556,1.204,2.26,.062,0xe1e3dc)
  d.perfiles(x+8.09,2.145+Y,13.61,1.2,2.168,.052,8,true,cal)
  d.arbol(x+7.81,14.816,7.461,'palma')
  d.arbol(x+11.261,14.882,5.742,'palma')
  if(alta)jardin(x+8.042,14.202,2.214,.527+Y)
 }
 // Costado alto junto al hotel. Azotea de servicio, tanque y dos
 // condensadores en la franja que queda sobre el cerramiento.
 b(11.38,4.063,1.18,1.866,.135,13.67,cal)
 for(const v of [-3.416,-.561,2.408,5.711,7.755]){
  b(10.789,5.396,v,.162,1.18,.622,0xc8cac6)
  b(10.682,5.396,v,.064,1.078,.515,vidrios[4])
 }
 b(12.952,7.352,1.34,1.37,.879,1.46,0x42758d)
 b(12.952,7.838,1.34,1.447,.097,1.531,0x27475c)
 for(const v of [-4.429,5.657]){
  b(10.479,4.487,v,.588,.789,1.098,0xbac4ca)
  if(alta)d.esfera(10.175,4.492,v,.048,.318,.318,0x59686b)
 }
 // Retorno del lindero de la derecha y patio posterior estimados.
 for(let i=0;i<7;i++){
  const v=-15.156+i*3.505
  b(46.86,5.03,v,.149,1.638,1.288,cal)
  b(46.947,5.03,v,.074,1.473,1.149,vidrios[(i+2)%6])
 }
 for(let i=0;i<8;i++){
  const u=19.737+i*3.495
  b(u,5.196,-17.434,1.375,1.337,.136,cal)
  b(u,5.196,-17.516,1.23,1.207,.083,vidrios[i%6])
 }
 // Paneles oscuros dispuestos en dos faldones. Inclinación paralela
 // al tejado. Las divisiones de las células son estimadas.
 function paneles(x,y,z,w,f,alfa,giro,n){
  d.superficie(x,y,z,'Paneles de la carrera 52',T=>{
   const geometria=new T.BoxGeometry(w,.09,f)
   geometria.rotateX(alfa)
   geometria.rotateY(giro)
   return {geometria}
  },0x324d63)
  if(!alta)return
  const p=(u,v)=>[x+u*cos(giro)+v*sin(giro)*cos(alfa),y+.062-v*sin(alfa),z-u*sin(giro)+v*cos(giro)*cos(alfa)]
  for(let i=0;i<=n;i++){
   const u=w*(i/n-.5)
   d.viga(...p(u,-f/2),...p(u,f/2),.024,acero)
  }
  for(const t of pares){
   d.viga(...p(-w/2,t*f/2),...p(w/2,t*f/2),.026,acero)
   for(const s of pares){
    const [u,h,v]=p(s*w*.389,t*f*.353)
    d.viga(u,h-.072,v,u,h-.739,v,.052,antracita)
   }
  }
 }
 paneles(19.382,7.551,5.24,5.331,2.738,.178,0,4)
 paneles(13.057,7.444,7.397,2.811,1.592,.237,-PI/2,3)
 d.orientar()
}

const esquina=[-3058.8,-1326.6,.963]
function alkosto(d){
 const {b,alta,jardin}=taller(d,esquina)
 const rojo=0xd93128,azul=0x173583,arena=0xc9b28c
 // La nave se estrecha hacia la carrera 51B. Cada tramo sigue el sesgo
 // del lindero. La pared sobre la 52 se gira en la misma esquina.
 const m=1.7646
 for(let i=0;i<17;i++){
  const u=-15.3-5.36*i,L=66.5+(u+13)*.223,V=u< -79?-3.8:0
  b(u,5.94,(V-L)/2-.1,5.39,14.64,L+V-.2,cal)
 }
 for(const [u,w,v] of [[-39.03,78,-.04],[-92.03,26,-3.81]]){
  b(u,2.08,v-.1,w,6.53,.34,arena)
  b(u,9.84,v-.07,w,9.14,.47,cal)
  b(u,12.13,v+.18,w,.66,.093,azul)
  b(u,13.7,v+.18,w,1.32,.093,rojo)
 }
 // Tramo diagonal. Su espesor decrece en el vértice.
 for(let i=0;i<13;i++){
  const l=-(i+.5),prof=-l*5.08
  b(l,6.03,-prof*.5-.14,1.02,14.56,prof,cal)
 }
 function lado(x,y,z,w,h,f,c){b(x*cos(m)+z*sin(m),y,-x*sin(m)+z*cos(m),w,h,f,c,m)}
 lado(33.78,2.02,-.24,67.6,6.78,.47,arena)
 lado(33.78,9.81,-.115,67.6,9.16,.67,cal)
 lado(33.78,12.13,.26,67.6,.67,.167,azul)
 lado(33.78,13.7,.26,67.6,1.32,.167,rojo)
 lado(50,2.31,.045,12,6.14,.25,sombra)
 for(const y of [7.14,10.41]){
  lado(40,y,.22,43.8,1.08,.24,0x635e57)
  if(alta)for(let i=0;i<90;i++)lado(18.23+i*.485,y,.54,.084,1.08,.53,acero)
 }
 lado(12,2.39,.033,5.13,1.91,.144,rojo)
 if(alta)for(let i=0;i<12;i++)lado(12,1.49+i*.162,.115,5.06,.024,.047,0x9e2e1e)
 // Cerramiento de vidrio oscuro y quiebrasoles horizontales a calle 98.
 b(-35.86,4.14,.186,57.13,10.36,.39,sombra)
 for(let k=0;k<19;k++){
  b(-62.86+k*3,3.92,.407,2.92,8.79,.15,vidrios[k%3===0?1:5])
  if(alta)b(-61.36+k*3,4.16,.519,.089,9.33,.187,antracita)
 }
 for(let j=0;j<7;j++)b(-35.86,3.08+j*1.036,.719,57.13,.128,.772,0x595b5b)
 b(-35.86,3.12,1.48,17.01,.185,2.49,acero)
 for(const x of [-43.66,-28.06])b(x,1.45,2.41,.163,3.46,.168,acero)
 lado(8.13,8.52,.395,11.43,4.85,.49,cal)
 lado(8.13,9.37,.649,10.87,2.56,.17,rojo)
 lado(8.13,7.18,.649,10.87,1.54,.17,azul)
 for(const [y,h,t] of [[9.37,2.36,'ALKOSTO'],[7.18,1.34,'multiahorro']])
  d.panel(8.13*cos(m)+.776*sin(m),y,-8.13*sin(m)+.776*cos(m),m,10.52,h,t,g=>{
   g.fillStyle='#fbfbf7';g.textAlign='center';g.textBaseline='middle'
   g.font='900 119px Arial';g.fillText(t,512,67,984)
  })
 jardin(-6.14,1.51,9.77)
 for(const x of [-14.71,-21.14,-51.25,-67.15])d.arbol(x,2.55,5.7,'palma')
 d.orientar()
}

// El contorno 677562758 reúne Brizo y Altos de Bonavista. La planta
// urbanística permite separar las tres torres estrechas de Bonavista.
// Los balcones de la primera miran al acceso de Bonavista. Desde el de
// Brizo se ve el alzado retranqueado con tres travesaños superiores.
const altas=[[-2690.5,-1998.3,PI-.3415],[-2650.4,-2020,PI-.3415],[-2600.9,-2000.3,PI-.3415]]
const portal99=[-2700.929,-2028.327,4.14362]
function torreAlta(d,p,pisos){
 const {b,alta}=taller(d,p)
 const h=3.12*pisos,blanco=0xf3f5ef,frio=0xdfe6e3,verde=0x578c85
 // En la foto desde Brizo las dos alas se separan por una ranura
 // profunda. El núcleo une las plantas por detrás del entrante.
 b(0,h/2-1,2.321,3.32,h+2,7.27,frio)
 b(0,h*.5,6.595,3.187,h+1.52,1.444,blanco)
 for(const s of pares){
  b(s*15.045,h*.5,6.203,5.101,h+.472,.853,blanco)
  b(s*10.377,h*.5,6.178,.538,h+.258,.636,frio)
  b(s*9.603,h/2-1,0,16.004,h+2,11.92,blanco)
  b(s*3.124,h*.5,-6.527,3.046,h+.53,1.346,blanco)
  b(s*16.053,h*.5,-6.516,3.104,h+.464,1.322,blanco)
  b(s*9.603,h+.136,.203,16.204,.332,15.456,blanco)
  b(s*9.611,h+.467,.235,15.759,.343,12.936,frio)
  for(let j=0;j<=3;j++){
   const t=h-3.12*j
   b(s*9.588,t-.118,-6.66,10.41,j?.365:1.096,1.548,blanco)
   if(alta&&j)b(s*9.587,t-.057,-7.466,10.376,.083,.136,frio)
  }
 }
 for(let i=1;i<pisos;i++){
  const y=i*3.12
  b(0,y+1.58,7.357,.214,1.25,.132,0x59686d)
  b(0,y+1.59,-1.356,.789,.767,.124,vidrios[i%6])
  for(const s of pares){
   const cristal=vidrios[(i+2*s+8)%6]
   // Terraza y ventana pequeña horizontal junto a la alcoba exterior.
   b(s*5.769,y+1.337,5.973,7.726,2.467,.115,cristal)
   b(s*5.839,y+.078,6.856,8.694,.284,1.977,blanco)
   b(s*5.839,y+.313,7.736,8.57,.584,.199,blanco)
   b(s*5.839,y+.851,7.749,8.467,.517,.104,verde)
   b(s*11.612,y+1.597,5.981,1.582,.855,.134,cristal)
   b(s*15.038,y+1.531,6.637,4.108,1.845,.133,cristal)
   // Del extremo al centro se ven cinco vanos de ancho desigual.
   // La abertura pequeña y alta va junto a la ventana del extremo.
   // El testero mantiene su parasol en L.
   b(s*15.964,y+1.645,-7.221,1.998,1.657,.106,vidrios[(i+3)%6])
   b(s*13.409,y+1.773,-6.011,.946,.793,.13,0x324046)
   b(s*11.184,y+1.544,-6.016,1.786,1.436,.127,vidrios[(i+s+6)%6])
   b(s*7.938,y+1.517,-6.014,3.065,1.513,.129,vidrios[(3*i+s+6)%6])
   b(s*3.512,y+1.57,-7.259,1.712,1.547,.127,vidrios[(i+4)%6])
   b(s*1.572,y+1.737,-5.457,.108,.765,1.572,vidrios[5])
   b(s*1.572,y+1.737,-2.517,.108,.765,.578,vidrios[5])
   b(s*17.649,y+1.519,-.35,.121,1.509,4.145,cristal)
   b(s*17.68,y+1.547,-3.308,.153,1.139,.838,cristal)
   b(s*17.827,y+2.419,-.964,.777,.281,5.978,blanco)
   if(i>=pisos-3)b(s*15.197,y+.091,7.032,5.022,.526,1.816,blanco)
   if(!alta)continue
   b(s*5.839,y+.618,7.82,8.526,.039,.081,frio)
   b(s*17.869,y+.679,-.967,.623,.145,5.955,frio)
   b(s*17.674,y+1.534,-.537,.128,1.521,.061,cal)
   for(const [x,z,w] of [[3.512,-7.336,1.79],[7.938,-6.107,3.18],[11.184,-6.107,1.87],[15.964,-7.301,2.07]]){
    b(s*x,y+1.547,z,.058,1.582,.067,acero)
    b(s*x,y+.786,z,w,.076,.131,frio)
   }
   b(s*7.938,y+1.207,-6.105,3.063,.054,.071,acero)
   b(s*15.964,y+1.216,-7.308,2.012,.056,.072,acero)
   b(s*5.839,y+1.092,7.763,8.568,.063,.082,acero)
   b(s*10.052,y+.61,6.861,.111,.926,1.791,verde)
   b(s*15.036,y+.592,6.718,4.32,.097,.214,frio)
   b(s*15.041,y+1.535,6.722,.073,1.863,.065,acero)
   b(s*17.753,y+1.586,-2.799,.095,1.751,.089,blanco)
   if(i<8){
    for(const j of [-1,0,1])b(s*5.839+j*2.116,y+.625,7.816,.058,.968,.072,acero)
    for(const j of [-1,1])b(s*5.839+j*1.617,y+1.358,6.054,.076,2.463,.059,acero)
    if((i+s)%3===1){
     b(s*8.838,y+.435,6.951,.768,.527,.719,cal)
     d.esfera(s*8.841,y+.954,6.939,.411,.487,.403,0x507947)
    }
   }
  }
 }
 for(const s of pares){
  b(s*8.548,1.611,6.009,13.641,2.245,.137,vidrios[4])
  b(s*17.632,1.524,.062,.134,2.497,7.287,vidrios[1])
  if(alta)for(let j=0;j<7;j++)b(s*(2.021+2.174*j),1.531,6.156,.134,2.954,.241,cal)
 }
 b(0,h+.175,3.276,3.811,.421,8.93,blanco)
 b(0,h+1.286,2.172,7.347,1.883,6.169,blanco)
 b(0,h+2.312,2.172,7.748,.214,6.351,frio)
}
function bonavista(d){
 // Manual de Amarilo, §3.2. Quince y diecisiete pares de viviendas
 // sobre la base común. Recuento de plantas documentado en buenaDos.md.
 for(const [i,p] of altas.entries())torreAlta(d,p,i?18:16)
 const {b,alta,gradas,jardin,vidrio}=taller(d,portal99)
 const piedra=0x495058,oscuro=0x42454c
 // El vestíbulo se adosa al pabellón existente 682826417.
 b(.19,.393,-5.793,14.444,1.774,2.013,cal)
 vidrio(-2.625,3.201,-5.483,8.619,3.892,6,2)
 b(4.582,3.181,-5.682,5.788,4.167,1.227,sombra)
 b(.094,5.434,-5.014,15.133,.677,3.584,cal)
 b(7.454,2.899,-5.017,.43,5.437,3.356,cal)
 b(-7.287,2.829,-5.55,.387,5.381,2.427,cal)
 b(.168,5.812,-4.979,15.406,.102,3.694,antracita)
 b(-2.281,.625,-4.471,6.656,1.343,2.164,oscuro)
 gradas(-2.31,-3.367,6.609,1.29,8,oscuro)
 b(-7.326,.597,-1.267,4.202,2.557,.73,piedra)
 b(-7.352,1.141,-.879,3.661,1.389,.119,0x303840)
 b(-7.352,1.659,-.91,3.787,.153,.126,piedra)
 // El muro frontal lleva dos franjas de piedra y la placa incrustada.
 if(alta){
  for(const [y,txt] of [[1.423,'A L T O S   D E'],[1.074,'B O N A V I S T A'],[.743,'Calle 99  58 - 112']])
   d.panel(-7.352,y,-.794,0,3.214,.359,'bonavista-'+txt,g=>{
    g.fillStyle='#d7dcd9'
    g.textAlign='center'
    g.textBaseline='middle'
    g.font='italic 700 108px Arial'
    g.fillText(txt,512,67,964)
   })
  for(const k of pares)for(let j=0;j<14;j++){
   const u=-7.323+1.984*k
   b(u,.076+j*.13,-.871,.251,.115,.118,[0x56575a,0x394049,0x63666a][j%3])
  }
  for(let j=0;j<25;j++)b(4.531,1.352+j*.151,-4.956,5.552,.075,.244,acero)
  for(const u of [1.792,3.621,5.557,7.319])b(u,3.173,-4.974,.07,3.96,.172,cal)
  for(const x of [-2.972,-2.606])b(x,2.481,-5.294,.037,.849,.097,acero)
  for(let j=0;j<8;j++)b(-2.318,1.252-j*.161,-3.183+j*.32,6.624,.036,.065,0x626972)
 }else b(4.558,3.152,-4.964,5.691,3.861,.136,0x889498)
 b(4.273,.322,-4.086,6.348,2.047,1.643,cal)
 b(4.422,.655,-3.214,5.517,1.114,.197,0x708480)
 b(4.378,1.387,-3.612,6.587,.151,1.301,cal)
 jardin(8.696,-3.287,3.892)
 jardin(-10.566,-2.19,2.669)
 d.arbol(9.51,-1.556,8.871,'palma')
 d.arbol(-10.93,-1.725,6.973,'palma')
 // La cota aumenta más de un metro entre ambos accesos. Cada segmento
 // de reja toma su altura en el punto medio y conserva la colisión OSM.
 for(let j=0;j<12;j++){
  const p=mundo(portal99,13.354+3.067*j,0)
  const {b}=taller(d,[...p,portal99[2]])
  b(0,.025,0,3.089,.854,.234,cal)
  b(0,1.749,0,3.077,.087,.118,cal)
  b(-1.533,.796,0,.14,2.089,.215,cal)
  if(alta)for(let k=-7;k<=7;k++)b(k*.201,1.09,0,.045,1.351,.054,cal)
  else b(0,1.079,0,3.079,1.329,.14,acero)
  if(j%3===1){
   b(0,.058,-.753,2.937,.568,.911,0x46603b)
   d.arbol(0,-.82,5.941+.143*j,'palma')
  }
 }
 d.orientar()
}

export const buenaDos=[
 {id:'buena-altos-parque',n:'Altos del Parque',dir:'Carrera 53 · Altos del Parque',
  fuente:'https://cf.bstatic.com/xdata/images/hotel/max1024x768/768629670.jpg?k=a2e9e56c01c1c3fcb6c548fc48d521e0bc8e6e6c58e2f7806fad3b40b0f0b9c1&o=',
  residenciaPropia:683340793,...camara(altos[0],60.5,22,52.4,3.63,-.213),
  perspectivas:[
   vistaAltos('balcones','Balcones de la carrera 53',0,54.39,.524,15.967,38,9.67,4.1,69,.792),
   vistaAltos('cubiertas','Ala posterior y cubiertas',1,-82,51.6,83,-11.8,13.96,1.714,43,.804),
   vistaAltos('caseta','Celosía y caseta',0,51.401,.505,14.736,47.055,.393,6.486,46,.61)
  ],
  alcance:'Acceso, balcones y caseta por fotos de calle. Reverso y cubierta por vista aérea de 2016. Alturas y pasos interiores estimados.',
  ocultar:altos.map(([x,z])=>[x,z]),dibujar:parque},
 {id:'buena-atlantis',n:'Atlantis Suites',dir:'Carrera 52 #94-318',fuente:'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/09/8b/13/ce/atlantis-suites.jpg?h=-1&s=1&w=700',
  perspectivas:[{vista:'escalera',nombre:'Escalera de Atlantis Suites',origen:torre.slice(0,2),
   ojo:[mundo(torre,2.528,16.821)[0],1.977,mundo(torre,2.528,16.821)[1]],rumbo:-torre[2],inclinacion:-.047,campo:67,encuadre:.424}],
  ...camara(torre,-2.1,40,0,10.9,-.348),ocultar:[torre.slice(0,2)],dibujar:atlantis},
 {id:'buena-luxury',n:'Luxury Plaza',dir:'Calle 98 #52-12',fuente:foto52,alcance:'Esquina y jardín de la carrera 52',
  perspectivas:[{vista:'jardines',nombre:'Jardines de Luxury Plaza',origen:locales.slice(0,2),
   ojo:[mundo(locales,-23.27,42.581)[0],1.438,mundo(locales,-23.27,42.581)[1]],
   rumbo:-locales[2]+atan2(14.1,18.1),inclinacion:-.129,campo:56,encuadre:.516},
   {vista:'52b',nombre:'Locales de la carrera 52B',origen:locales.slice(0,2),
   ojo:[mundo(locales,-4.61,-47.03)[0],1.39,mundo(locales,-4.61,-47.03)[1]],
   rumbo:-locales[2]+atan2(6.02,-20.5),inclinacion:-.102,campo:59,encuadre:.482}],
  ...camara(locales,-44,16,-8,3,-.025),ocultar:[locales.slice(0,2)],dibujar:luxury},
 {id:'buena-casas52',n:'Casas de la carrera 52',dir:'Junto a Atlantis Suites',fuente:foto52,alcance:'Primer saliente y muro junto a Atlantis',
  perspectivas:[
   vistaCasas('ventanal','Ventanal junto al hotel',7.297,2.219,18.882,14.19,4.797,10.605,53,.441),
   vistaCasas('paneles','Cubiertas y paneles',-.861,13.232,45.953,15.229,6.62,9.153,34,.366),
   vistaCasas('calados','Celosía y costado del jardín',7.781,2.141,17.148,12.826,2.681,13.037,51,.498)
  ],
  ...camara(torre,13.532,27.491,14.192,10.618,-.078),
  ocultar:[casas.slice(0,2)],huella:limite52,alto:8.64,dibujar:casas52},
 {id:'buena-alkosto',n:'Alkosto Buenavista',dir:'Calle 98 #51B-91',fuente:'https://www.coninsa.co/arquitectura/proyectos/productivo-comercio/alkosto-barranquilla/',
  ...camara(esquina,30,18,-1,-2.7,-.127),ocultar:[[-3110.8,-1292.6]],dibujar:alkosto},
 {id:'buena-bonavista',n:'Altos de Bonavista',dir:'Calle 99 #58-112',
  fuente:'https://cdn2.infocasas.com.uy/repo/img/6827858db3071_infocdn__365222320231109024150jpeg.jpeg',
  ...camara(portal99,-5,20,-3.89,-3.3,-.119),ocultar:altas.map(([x,z])=>[x,z]),
  solidos:[Float32Array.from(pares.flatMap(s=>[-s,s].flatMap(t=>mundo(portal99,7.433*t,-5.244+s*1.416))))],
  alto:5.9,dibujar:bonavista}
]
