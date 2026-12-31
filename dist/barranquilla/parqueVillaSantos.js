// Sector de la cancha del parque Villa Santos. Las longitudes están en metros.
// El eje U sigue el lado largo del polígono de OSM. V apunta hacia la 49D.
const {sin,cos,max,min,abs,hypot,PI,atan2}=Math
const X=-3675.1,Z=-1190.5,A=-.435,C=cos(A),S=sin(A)
const parque=680648928,azul=0x204c8e,hueso=0xf4eee1,plata=0xbabec0,piedra=0xc9b99e
const juegos=[-41.4,4.6]
export function puntoVilla(u,v){return [X+u*C+v*S,Z-u*S+v*C]}
const plano=(x,z)=>[(x-X)*C-(z-Z)*S,(x-X)*S+(z-Z)*C]
const decimos=p=>p.flatMap(q=>puntoVilla(...q).map(t=>Math.round(10*t)))

// Los nodos de dos metros del terreno se funden hacia las vías. Cada
// plataforma tiene una cota propia y los caminos siguen el relieve.
export function nivelarVillaSantos(cota){
 const nodos=[]
 for(const [u,v,w,f,borde,nivel] of [[0,0,17.6,11.75,7.85,cota(...puntoVilla(-14,0))],
  [...juegos,12.2,9.9,5.1,cota(...puntoVilla(...juegos))]]){
  const [a,b]=puntoVilla(u,v),r=hypot(w,f)+borde
  for(let x=2*Math.floor((a-r)/2);x<a+r;x+=2)for(let z=2*Math.floor((b-r)/2);z<b+r;z+=2){
   const [m,n]=plano(x,z),t=hypot(max(0,abs(m-u)-w),max(0,abs(n-v)-f))/borde
   if(t>=1)continue
   nodos.push([x,z,Math.round(1000*(nivel+(cota(x,z)-nivel)*t*t*(3-2*t)))])
  }
 }
 return nodos
}

export function crearParqueVilla(){
 const contorno=[[30,-34],[30,21.3],[-35,21.3],[-57,29],[-77,36],[-81,1],[-32,-28.8],[-17,-34.6]]
 const area=Math.round(abs(contorno.reduce((a,[x,z],i)=>{
  const [u,v]=contorno[(i+1)%contorno.length]
  return a+x*v-u*z
 },0))/2)
 const sendas=[
  [[-82,3],[-63,17],[-54,17],[-29,17],[-20,14],[-16.8,10.45],[17,10.45],[30,16]],
  [[-46,27],[-46,17]],[[0,22],[0,10.45]],[[23,21],[17,10.45],[17,-10.6],[25,-21],[29,-34]],
  [[30,-8],[17,-10.6],[-17,-10.6],[-17,10.45]],[[.6,-35],[.6,-10.6]],
  [[-26,-31],[-26,-10],[-26,17]],[[-58,-9],[-55,-7],[-26,-10],[-17,-10.6]],
  [[-55,-7],[-55,17]],[[-16.8,10.45],[-19,16],[-23,22]]
 ]
 return [parque,'Parque Villa Santos',decimos(contorno),[...puntoVilla(-16.85,10.8),X,Z],
  puntoVilla(30,16),[['pitch','multi',X,Z,18,29.8,PI/2+A,parque]],sendas.map(decimos),area]
}

export function vistasVilla(){
 const vista=(vista,nombre,u,v,h,a,inclinacion,campo,encuadre,origen=[X,Z])=>{
  const [x,z]=puntoVilla(u,v)
  return {vista,nombre,origen,ojo:[x,h,z],rumbo:a-A,inclinacion,campo,encuadre}
 }
 return [vista('cancha','Desde el sendero de la 49D',-24.289,19.682,1.525,.86955,-.11032,39.835,500/920.46),
  vista('tablero','Arco y tablero',-6.45,-3.2,1.62,-2.05,-.049,52,.645),
  vista('juegos','Juegos infantiles',-48.55,15.8,1.65,.51,.082,51,.79,puntoVilla(...juegos)),
  vista('barrio','Manzana frente al parque',-3,-12,7.3,PI+.12,.112,53,.81)]
}

function roto(g,u=0,v=0){
 g.save();g.translate(...puntoVilla(u,v));g.rotate(-A)
}
function disco(g,u,v,r,c){
 g.fillStyle=c;g.beginPath();g.arc(u,v,r,0,PI*2);g.fill()
}
export function pintarCanchaVilla(g){
 roto(g)
 pintarPistaMultiple(g)
 g.restore()
}
export function pintarPistaMultiple(g){
 g.fillStyle='#bb5953';g.fillRect(-14.9,-9,29.8,18)
 g.fillStyle='#466e9e';g.fillRect(-13.1,-7.38,26.2,14.76)
 g.lineWidth=.119;g.strokeStyle='#f5e8c9'
 g.strokeRect(-13.1,-7.38,26.2,14.76)
 g.beginPath();g.moveTo(0,-7.38);g.lineTo(0,7.38);g.stroke()
 disco(g,0,0,1.83,'#bc614d');g.stroke()
 for(const s of [-1,1]){
  g.fillStyle='#bc614d';g.fillRect(13.05*s,-2.35,-5.76*s,4.7)
  g.strokeRect(13.05*s,-2.35,-5.76*s,4.7)
  g.beginPath();g.arc(7.29*s,0,1.81,0,2*PI);g.stroke()
  const a=s===1?PI:0
  g.beginPath();g.arc(11.1*s,0,6.37,a-PI/2,a+PI/2);g.stroke()
  for(const j of [-1,1])g.strokeRect(12.075*s-.99,j*6.37,1.98,.012)
 }
}
export function pintarJuegosVilla(g){
 roto(g,...juegos)
 g.fillStyle='#57924a';g.fillRect(-10.8,-8.35,21.6,16.7)
 g.fillStyle='#374452';g.fillRect(-9.35,-6.9,18.7,13.8)
 for(const [x,z,r,c] of [[3,3.7,2.24,0],[-2,-3,1.54,0],[-7.6,5,.66,1],[0,2,.71,1],[7,2,.94,1],[2,0,.69,2],[6,-4,1.16,0]]){
  disco(g,x,z,r,['#d5af84','#879d59','#bd6949'][c])
 }
 for(let i=-1;i<=1;i++){
  g.beginPath();g.lineWidth=.85;g.lineCap='round';g.strokeStyle='#c47658'
  g.moveTo(-6.6,2.65*i);g.lineTo(-3.68,2.65*i);g.stroke()
 }
 g.restore()
}
export function barreraVilla(x,z,r,y){
 if(abs(x-X)>73+r||abs(z-Z)>61+r||y>4.1)return false
 let [u,v]=plano(x,z),a=abs(u),b=abs(v)
 if(y<3.12&&abs(a-14.99)<.145+r&&b<8.57+r)return true
 if(y<2.08&&a>13-r&&a<14.68+r&&abs(b-1.5)<.054+r)return true
 const m=abs(u-juegos[0]),n=abs(v-juegos[1])
 return y<1&&(abs(m-10.8)<.05+r&&n<8.35+r||
  abs(n-8.35)<.05+r&&m<10.8+r&&(v<juegos[1]||m>1.2-r))
}

// Tejido diagonal con recorte en los cuatro bordes. Una geometría por
// cerramiento evita crear un material o una instancia por cada alambre.
export function rombosVilla(d,x,z,w,h,base,horizontal=false){
 if(!d.detalle)return
 d.superficie(x,base,z,'Eslabones de la malla',T=>{
  const vertices=[],indices=[],paso=h>2?.157:.124
  for(const s of [-1,1])for(let a=-h;a<w;a+=paso){
   const m=max(0,-a),n=min(h,w-a)
   if(n-m<.012)continue
   const i=vertices.length/3
   for(const b of [m,n])for(const t of [-.005,.005]){
    const u=(b+a-w/2+t)*s
    if(horizontal)vertices.push(u,b,0)
    else vertices.push(0,b,u)
   }
   indices.push(i,i+1,i+2,i+2,i+1,i+3,i+2,i+1,i,i+3,i+1,i+2)
  }
  const geometria=new T.BufferGeometry()
  geometria.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geometria.setIndex(indices)
  const caras=geometria.toNonIndexed()
  caras.computeVertexNormals()
  return {geometria:caras}
 },0x354359)
}

export function porticoVilla(d,s,eje=14.99,poste=13.05,tablero=11.4,paso=2.86){
 const x=eje*s,g=poste*s,p=tablero*s,l=3*paso
 d.caja(x,.105,0,.27,.43,2*l+.04,0,piedra,'lavado')
 for(let i=-3;i<=3;i++)d.viga(x,.23,i*paso,x,3.12,i*paso,.061,azul)
 for(const y of [.335,1.71,3.1])d.viga(x,y,-l,x,y,l,.043,azul)
 rombosVilla(d,x,0,2*l,2.75,.335)
 for(const t of [-1,1]){
  const v=1.5*t
  d.viga(g,0,v,g,2.04,v,.045,hueso)
  d.viga(g,.039,v,14.64*s,.039,v,.039,hueso)
  d.viga(14.64*s,.039,v,14.03*s,2.04,v,.04,hueso)
  d.viga(14.03*s,2.04,v,g,2.04,v,.04,hueso)
  d.viga(14.03*s,2.04,v,p,3.58,.82*t,.041,hueso)
  d.viga(g,2.04,v,p,3.58,.82*t,.041,hueso)
  d.viga(13.41*s,2.03,.79*t,p,2.91,.14*t,.044,hueso)
  d.viga(p,2.79,.865*t,p,3.76,.865*t,.031,hueso)
  if(d.detalle){
   if(t>0)for(let i=-5;i<=5;i++)d.viga(p,2.79,.137*i,p,3.76,.137*i,.023,0xe1dcd0)
   d.caja(p-.046*s,3.24,.31*t,.022,.427,.028,0,0xdfe1d6)
  }
 }
 for(const m of [g,14.03*s])d.viga(m,2.04,-1.5,m,2.04,1.5,.046,hueso)
 d.viga(14.64*s,.04,-1.5,14.64*s,.04,1.5,.043,hueso)
 for(const y of [2.79,3.76])d.viga(p,y,-.89,p,y,.89,.038,hueso)
 if(d.detalle){
  d.caja(p-.048*s,3.447,0,.022,.029,.651,0,0xdfe1d6)
  d.viga(p,3.05,0,p-s*.14,3.05,0,.026,0x6e4b35)
  d.superficie(p-s*.343,3.05,0,'Aro del tablero',T=>({
   geometria:new T.TorusGeometry(.229,.019,6,28).rotateX(PI/2)
  }),0x9f452d)
  for(let i=0;i<12;i++){
   const a=i*PI/6,b=a+.174
   d.viga(p-s*.343+.225*sin(a),3.05,.225*cos(a),p-s*.343+.143*sin(b),2.72,.143*cos(b),.006,0xf0ecdf)
  }
 }
}

function zonaInfantil(d){
 d.orientar(...puntoVilla(...juegos),A)
 const rojo=0xaf372d,mar=0x143eb8,goma=0x263344
 function reja(x,z,w,hor){
  const l=hor?w:0,f=hor?0:w,n=Math.ceil(w/2.45)
  for(let i=0;i<=n;i++){
   const u=x+(i/n-.5)*l,v=z+(i/n-.5)*f
   d.viga(u,0,v,u,.97,v,.032,azul)
  }
  d.viga(x-l/2,.95,z-f/2,x+l/2,.95,z+f/2,.032,azul)
  d.caja(x,.073,z,l+.13,.26,f+.13,0,piedra)
  rombosVilla(d,x,z,w,.73,.2,hor)
 }
 for(const t of [-1,1]){
  reja(t*10.8,0,16.7,false)
  reja(t*6,8.35,9.6,true)
 }
 reja(0,-8.35,21.6,true)
 // Pórtico de los columpios.
 for(let i=-3;i<=3;i+=2)for(const t of [-1,1])d.viga(-5+t*1.34,.01,i*1.36,-5,2.57,i*1.36,.039,plata)
 d.viga(-5,2.57,-4.12,-5,2.57,4.12,.058,plata)
 for(let j=-1;j<=1;j++){
  d.redondo(-5,.47,j*2.72,.37,.077,.65,goma)
  for(const t of [-1,1])d.viga(-5,.47,j*2.72+.28*t,-5,2.57,j*2.72+.35*t,.012,plata)
 }
 // Torre doble con dos bajadas paralelas y un tubo en curva.
 for(const [x,z,h] of [[5.3,-2.8,2.12],[1.1,-2.8,1.33]]){
  d.caja(x,h-.064,z,1.82,.16,1.77,0,goma)
  for(const i of [-1,1])for(const j of [-1,1]){
   d.viga(x+.825*i,-.03,z+.825*j,x+.825*i,h+1.01,z+.825*j,.053,rojo)
   if(j===1&&d.detalle)for(let k=-3;k<=3;k++)d.viga(x+.825*i,h,z+.217*k,x+.825*i,h+.93,z+.217*k,.026,mar)
  }
  for(const i of [-1,1])d.viga(x+.825*i,h+.92,z-.825,x+.825*i,h+.92,z+.825,.066,mar)
  d.superficie(x,h+.53,z+.82,'Portal de la torre',T=>({
   geometria:new T.TorusGeometry(.838,.082,6,16,PI)
  }),mar)
 }
 d.superficie(1.1,1.79,-2.8,'Tubo curvo de juegos',T=>{
  const puntos=[[.65,0,0],[1.42,.18,0],[1.92,.73,0],[2.48,.86,0],[3.38,.86,0]]
  const geometria=new T.TubeGeometry(new T.CatmullRomCurve3(puntos.map(p=>new T.Vector3(...p))),20,.54,16,false)
  return {geometria}
 },mar)
 for(const [x,h,l] of [[1.1,1.33,2.47],[5,2.12,3.54],[5.65,2.12,3.54]]){
  d.superficie(x,0,-2,'Tobogán de canal',T=>{
   const molde=new T.Shape()
   molde.moveTo(-.344,.212);molde.lineTo(-.35,.053)
   molde.quadraticCurveTo(-.325,-.03,-.21,-.03)
   molde.lineTo(.21,-.03);molde.quadraticCurveTo(.325,-.03,.35,.053)
   molde.lineTo(.344,.212);molde.lineTo(.271,.212);molde.lineTo(.254,.055)
   molde.lineTo(-.254,.055);molde.lineTo(-.271,.212);molde.closePath()
   const puntos=[[0,h,0],[0,h-.09,l*.19],[x===1.1?.24:0,h*.51,l*.54],[0,.38,l*.87],[0,.34,l]]
   const curva=new T.CatmullRomCurve3(puntos.map(p=>new T.Vector3(...p)))
   // Los cortes siguen la pendiente, con las paredes siempre hacia arriba.
   const geometria=new T.ExtrudeGeometry(molde,{depth:l,steps:18,bevelEnabled:false,curveSegments:4})
   const p=geometria.attributes.position
   for(let i=0;i<p.count;i++){
    const m=curva.getPoint(min(1,p.getZ(i)/l))
    p.setXYZ(i,p.getX(i)+m.x,p.getY(i)+m.y,m.z)
   }
   geometria.computeVertexNormals()
   return {geometria}
  },mar)
  d.viga(x,.02,l-2.3,x,.34,l-2.3,.052,plata)
 }
 for(let j=0;j<7;j++)d.caja(-1.65+.276*j,.176*(j+1),-2.8,.301,.136,.965,0,goma)
 for(const t of [-1,1]){
  const z=-2.8+.46*t
  d.viga(-1.69,0,z,-1.69,.87,z,.034,rojo)
  d.viga(-1.69,.87,z,.23,2.08,z,.032,plata)
 }
 d.tronco(3,.21,3.7,.125,.116,.42,goma)
 d.viga(3,.45,2.36,3,.405,5.04,.072,plata)
 for(const t of [-1,1]){
  d.redondo(3,.496,3.7+t*1.25,.348,.14,.358,goma)
  d.viga(3,.4,3.7+t*.92,3,.78,3.7+t*.92,.032,plata)
  d.viga(2.82,.78,3.7+t*.92,3.18,.78,3.7+t*.92,.04,goma)
 }
}

export function dibujarVillaSantos(d){
 d.orientar(X,Z,A)
 for(const s of [-1,1])porticoVilla(d,s)
 for(const [u,v] of [[7,-10.83],[-8,-10.9],[11,11],[-13,11]]){
  d.viga(u,0,v,u,4.76,v,.061,plata)
  d.tronco(u,.27,v,.12,.07,.64,plata)
  for(const s of [-1,1]){
   d.viga(u,4.5,v,u+s*.445,4.89,v,.031,plata)
   d.caja(u+s*.495,4.878,v,.64,.066,.265,0,0x868b8a)
   d.caja(u+s*.495,4.835,v,.57,.027,.216,0,hueso)
  }
 }
 d.tronco(-14.74,.5,11.69,.178,.174,.87,0x505745)
 d.tronco(-14.74,1.08,11.88,.228,.215,.042,0x404642)
 d.viga(-14.74,0,11.91,-14.74,1.13,11.91,.034,0x444d4b)
 d.orientar()
 for(const [u,v,rot] of [[-16.49,16.43,-1.47],[-30,18,.07],[9,-13.51,0],[20,-8,1.54],[-61,20,-.21]]){
  d.orientar(...puntoVilla(u,v),A+rot)
  d.caja(0,.42,0,2.39,.159,.52,0,piedra,'lavado')
  d.caja(-.43,.724,-.22,1.46,.294,.102,0,piedra,'lavado')
  for(const m of [-.923,-.021,1.03]){
   d.caja(m,.136,0,.183,.439,.406,0,piedra)
   if(m<0)d.caja(m,.58,-.202,.099,.253,.09,0,0x676154)
  }
 }
 d.orientar()
 for(let j=-3;j<3;j++){
  const [x,z]=puntoVilla(j*4.3,-15.76),[a,b]=puntoVilla((j+1)*4.3,-15.76)
  for(const y of [.21,.48,.76,.98])d.viga(x,y,z,a,y,b,.027,plata)
  d.viga(x,-.08,z,x,1.04,z,.041,plata)
 }
 d.viga(...poste(12.9,-15.76),.041,plata)
 function poste(u,v){const [x,z]=puntoVilla(u,v);return [x,0,z,x,1,z]}
 for(const [u,v,h,p] of [[-12.8,-12.5,7,1],[5.6,-11.91,6.84,1],[12.85,-14.8,6.3],
  [-7.4,-15,7.34],[-14.31,14.92,9.23],[9,15.82,8.78],[-20.85,12.4,8.17],
  [-23,-5,7.37],[19,-1,9.41],[-27,4,8.81],[-52,-6.7,9.87],[-58,1,8.62],[-29,-12,9.12],
  [17,-27,8.8],[-21,-23,8.2],[-15,-27,6.53,1],[-39,19.8,7.65],[-62,24,7.17],[-71,18,8.46],
  [3,-26,7.61],[-6.2,-29.1,6.73],[-54,19,9.46],[21,12,7.1],[25,5,6.69,1]]){
  d.arbol(...puntoVilla(u,v),h,p?'palma':undefined)
 }
 for(const [u,v,n,a] of [[-15.7,12.35,11,0],[-10.4,14,33,1.57],[-11.6,-14.43,23,1.57],[2,-14.43,19,1.57],[-51,14.08,35,1.57]]){
  for(let j=0;j<n;j++){
   const [x,z]=puntoVilla(u+sin(a)*j*.481,v+cos(a)*j*.481)
   const h=.72+.178*sin(j*1.71)
   d.mata(x,0,z,h,j*2.71,j%2?0x688334:0x537333)
   if(j%5===1)d.racimo(x,h*.68,z,.41,j*2.13,v<0?0xc2396e:0xd97126)
  }
 }
 zonaInfantil(d)
 d.orientar()
}
