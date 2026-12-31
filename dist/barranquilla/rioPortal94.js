// Carrera 52B y calle 94. El ángulo de la foto y la duda sobre la placa
// de Spartivento se detallan en rioPortal94.md.
import {destinoPlanta} from './plantasNorte.js'

const {sin,cos,atan2}=Math
const X=-2633.8,Z=-1220.6,A=atan2(2.2,-18.3),C=cos(A),S=sin(A)
const local=(x,z)=>[X+x*C+z*S,Z-x*S+z*C]
const cal=0xf2eee2,marfil=0xf3e9d6,piedra=0xc2b29c,crema=0xe8ddc8,
 hierro=0x2d3130,gris=0x656964,vidrio=0x48636a,grama=0x637c45,verde=0x72c9b8

function portal(d){
 d.orientar(X,Z,A)
 const c=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
 // El sendero asciende desde la vía. El último escalón se une a la reja.
 for(const [z,y,l] of [[19.893,-.151,3.897],[17.783,.014,.424],[17.397,.177,.421],[16.928,.339,.611],[13.347,.342,6.634]]){
  c(-1.836,y-.419,z,1.734,.839,l,crema)
  c(-1.836,y+.017,z,1.766,.038,l+.01,cal)
 }
 for(const [x,w] of [[-4.183,2.951],[.874,3.557]]){
  c(x,-.115,14.147,w,.87,5.484,grama)
  c(x,.257,16.685,w,.229,.357,cal)
 }
 d.adoquin(.917,19.483,3.473,4.667,grama)
 d.adoquin(-4.638,19.487,3.582,4.693,grama)
 d.arbol(-4.06,14.981,4.86,'palma')
 c(.92,.107,17.146,3.554,.712,.511,marfil)
 for(let k=0;k<10;k++){
  const x=-.538+.291*k,z=18.782+.098*cos(k*3.1)
  d.mata(x,-.125,z,.651+.132*sin(k*1.314),k,0x774331)
  if(d.detalle)for(const s of [-1,0,1])
   d.mata(x+s*.069,-.117,z+.162*s,.484+.179*cos(k*.716+s),k*2.17+s,s>0?0x8b513c:0x67382f)
 }
 for(let k=0;k<5;k++)d.mata(.131+k*.502,.326,13.786,.518+.098*sin(k*2.43),k,0x41653e)
 // Zócalo, pilastras claras con coronación, lanzas y franja aguamarina.
 c(4.912,.103,16.918,4.568,.678,.267,cal)
 c(-6.516,.042,16.918,7.597,.727,.267,marfil)
 for(const x of [-10.186,-6.745,-2.818,-.877,2.574,5.264,7.277]){
  c(x,1.009,16.918,.337,2.794,.347,marfil)
  c(x,2.388,16.918,.392,.129,.388,piedra)
  c(x,2.476,16.918,.434,.072,.439,cal)
 }
 for(const [a,b] of [[-10.052,-6.846],[-6.599,-2.909],[-2.697,-.995],[-.73,2.438],[2.714,5.106],[5.413,7.142]]){
  const n=Math.round((b-a)/.167),m=(a+b)/2
  for(const y of [.475,.698,2.172])c(m,y,16.93,b-a,.042,.052,hierro)
  if(!d.detalle){d.caja(m,1.371,16.93,b-a,1.761,.044,0,gris);continue}
  for(let k=0;k<=n;k++){
   const x=a+(b-a)*k/n
   c(x,1.395,16.93,.034,1.922,.042,hierro)
   d.tronco(x,2.383,16.93,.03,.012,.117,hierro)
  }
 }
 for(const x of [3.802,3.991]){
  c(x,1.488,15.313,.203,2.861,.411,cal)
  c(x,1.491,15.529,.079,2.833,.073,verde)
 }
 c(3.893,2.914,15.588,.53,.102,1.269,cal)
 // Los vanos altos protegidos aparecen detrás del cerramiento. La
 // posición de la puerta del edificio y los pisos altos es aproximada.
 c(-1.839,1.619,10.046,1.864,2.544,.201,cal)
 c(-1.839,1.637,10.174,1.637,2.403,.075,vidrio)
 for(const u of [-2.603,-1.839,-1.075])c(u,1.641,10.234,.048,2.397,.073,gris)
 c(-1.829,2.961,10.774,2.381,.188,1.816,cal)
 for(const x of [-8.844,-5.315,.925,4.239,6.194]){
  c(x,1.826,9.996,1.844,1.84,.178,crema)
  c(x,1.826,10.14,1.657,1.685,.137,vidrio)
  d.verja(x,1.826,10.248,1.658,1.682,.06,0,cal)
  c(x,.955,10.196,1.889,.086,.313,marfil)
 }
 for(let i=1;i<=3;i++){
  const y=3.12*i
  c(-1.482,y+.106,10.071,18.524,.146,.378,cal)
  for(let j=0;j<4;j++){
   const x=-8.385+4.607*j
   c(x,y+1.68,10.006,2.326,1.794,.131,marfil)
   c(x,y+1.68,10.115,2.122,1.615,.092,vidrio)
   c(x,y+1.68,10.19,.042,1.617,.066,cal)
   c(x,y+2.65,10.164,2.713,.159,.645,cal)
   if(d.detalle)for(const s of [-1,1])c(x+s*.848,y+2.421,10.118,.069,.31,.398,piedra)
  }
 }
 c(-1.493,12.419,10.028,18.565,.163,.431,cal)
 d.orientar()
}

function vista(vista,nombre,x,y,z,angulo,inclinacion,campo){
 const [u,v]=local(x,z)
 return {vista,nombre,origen:[X,Z],ojo:[u,y,v],rumbo:angulo-A,inclinacion,campo}
}

function pieza(q,id,n,dir,calle,mira,alta,alcance,dibujo,foto=''){
 const ficha=destinoPlanta(q,'riomar-'+id,n,dir+' · Altos de Riomar',
  foto||'https://www.openstreetmap.org/way/'+q.osm,alcance,calle,mira,alta)
 const base=ficha.dibujar
 ficha.radio=102
 ficha.elevacion=q.filas===4?-.288:-.272
 ficha.dibujar=d=>{base(d);dibujo(d)}
 return ficha
}
const spartivento=pieza({
 osm:683749142,x:X,z:Z,p:[[-7.3,-3.7],[-10.4,-4],[-10.9,0],[-9.4,0.1],[-9.6,1.9],[-4.9,2.5],[-5.2,4.7],[0.1,5.3],[-0.1,7.1],[4.8,7.7],[4.5,10.5],[9.5,11.1],[11.8,-8.6],[-6.5,-10.8]],frentePropio:12,h:12.48,filas:4,t:0xeee2d0,ancho:18.43
},'spartivento','Spartivento · ubicación probable','Carrera 52B con calle 94',
 local(-1.84,25.341),local(-1.82,16.98),[-2622.28,33.755,-1246.816],
 'Reja, dos gradas, pilastras, seto y franja aguamarina según foto de 2017. Placa y alzados superiores por confirmar.',
 portal,'https://www.elheraldo.co/resizer/v2/OXRLMW6IZBDOPILGGEWU2R2OE4.jpg?auth=86226547ca6f37c800b3cf4b5c5c3a2f5d60705a98e3d753e1b6151855b8c614&height=675&quality=70&smart=true&width=1200')
spartivento.elevacion=-.212
spartivento.perspectivas.push(
 vista('jardin','Jardín y cerco de lanzas',-1.201,1.357,23.685,.267,.109,33),
 vista('costado','Pilastras hacia la esquina',5.805,1.735,23.567,-.608,.055,43))
spartivento.solidos=[[[-10.343,17.066],[7.471,17.066],[7.471,16.761],[-10.343,16.761]].flatMap(p=>local(...p))]
spartivento.altosSolidos=[2.513]

function remates(d){
 d.orientar(-2652,-1189.9,atan2(-6.9,-4.4))
 for(let i=0;i<4;i++){
  const y=3.12*i
  for(const x of [.132,4.224]){
   d.caja(x,y+2.691,12.451,2.693,.145,.508,0,marfil)
   d.caja(x,y+.831,12.358,2.293,.116,.313,0,piedra)
   if(d.detalle)for(let j=0;j<5;j++)d.caja(x,y+2.547-.094*j,12.526,2.038,.044,.138,0,cal)
  }
 }
 d.orientar()
}

function recta(d){
 d.orientar(-2564,-1178.3)
 for(const x of [-2.438,2.438]){
  for(let i=0;i<3;i++){
   const y=i*3.12
   d.caja(x,y+2.709,11.651,3.19,.176,.726,0,marfil)
   for(const s of [-1,1])d.caja(x+s*1.168,y+1.741,11.531,.119,1.896,.374,0,piedra)
  }
  d.verja(x,1.702,11.636,2.112,1.681,.073,0,gris)
 }
 d.orientar()
}

export const rioPortal94=[
 spartivento,
 pieza({osm:683749148,x:-2652,z:-1189.9,p:[[13.7,1.4],[2.4,-5.9],[1.8,-4.9],[-1.8,-7.2],[-2.7,-5.9],[-6.1,-8.1],[-7,-6.7],[-9.3,-8.2],[-13.7,-1.3],[6.8,11.9]],
  h:12.48,filas:4,t:0xe1d6c4,ancho:8.18},'94-escalonada','Ala escalonada de la calle 94','Calle 94 entre carreras 52 y 52B',
  [-2678.332,-1192.686],[-2663.5,-1194.65],[-2674.944,33.115,-1198.053],
  'Cuatro plantas con tres retranqueos en el costado. Sin fotografía de la fachada ni identificación de la puerta.',remates),
 pieza({osm:683751269,x:-2564,z:-1178.3,p:[ [4.9,11.4],[4.9,-11.5],[-4.9,-11.5],[-4.9,11.4] ],
  h:9.36,filas:3,t:0xebdecb,ancho:9.8,medianeras:[0,2]},'52-92-34','Tres niveles en la 52','Carrera 52 · cerca del 92-34',
  [-2562.337,-1155.153],[-2564,-1166.9],[-2566.769,28.331,-1157.33],
  'Placa cercana y tres pisos en el mapa. Medianeras ciegas y alzado provisional, pendiente de foto.',recta)
]
