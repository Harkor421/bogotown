// Calle 102 y calle 101C desde la carrera 51B. Ver norte/villaLatitud.md.
// Cartografía © colaboradores de OpenStreetMap. Coordenadas de villaRosa.
import {cota} from './terreno.js'
const {cos,sin,atan2,hypot,PI}=Math,A=atan2(31.2,69.9),C=cos(A),S=sin(A)
const sitio=(u,v)=>[-3708.6+C*u+S*v,-1325.8+S*u-C*v]
const cal=0xf1f1eb,perla=0xe3e4df,gris=0xb7b8b3,sombra=0x939594,yeso=0xeeeae0,
 aluminio=0x666d70,antracita=0x363d40,pino=0x315947,poste=0x526661,
 verde=0x2d8b79,jade=0x448f7c,agua=0x68afa5,vidrio=0x44757a,oscuro=0x2d5057
function borde([u,v],[a,b]){
 const w=hypot(a-u,b-v),du=(a-u)/w,dv=(b-v)/w,ang=atan2(dv,du)-A
 const p=(x,z=0)=>sitio(u+x*du+z*dv,v+x*dv-z*du)
 return {p,w,ang,rect:(x,z,a,b)=>[...p(x,z),...p(a,z),...p(a,b),...p(x,b)]}
}
const lat=borde([-70.4,74.4],[-69.6,88])
const lugar=lat.p(lat.w/2,-7.27)
// En la foto de la 101C se distingue la franja de vidrio verde a la
// izquierda y una serie de ventanas cortas a la derecha.
function latitud(d){
 const b=(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
 d.orientar(...lugar,lat.ang)
 const f=7.27
 b(.01,8.06,-.195,13.595,18.18,14.149,perla)
 b(6.117,7.87,-9.41,1.034,18.56,4.426,perla)
 b(-2.253,8.045,-9.54,2.748,18.21,4.55,perla)
 for(const s of [-1,1]){
  b(s*6.738,8.36,6.674,.242,17.846,1.237,cal)
  b(s*6.658,17.432,0,.319,.674,14.725,cal)
  for(const k of [1,2,3,4]){
   const y=3.62+(k-1)*3.387
   for(const j of [-4.8,-.57,3.923]){
    b(s*6.84,y+1.525,j,.101,1.476,2.37,j<0?vidrio:oscuro)
    b(s*6.934,y+.745,j,.285,.135,2.593,cal)
    if(d.detalle){
     b(s*6.905,y+1.515,j,.083,1.48,.077,gris)
     b(s*6.923,y+2.267,j,.222,.11,2.527,cal)
    }
   }
  }
 }
 b(0,17.146,0,13.933,.213,14.84,cal)
 b(0,17.486,f-.068,13.821,.674,.273,cal)
 b(0,17.453,-f+.013,13.795,.614,.221,cal)
 // Tres locales al pie de la torre. La distribución de las entradas
 // debajo de las ramas es aproximada.
 for(const x of [-4.431,-.015,4.402]){
  b(x,1.417,f-.163,4.256,2.971,.113,oscuro)
  b(x,3.196,f-.091,4.411,.599,.29,perla)
  for(const k of [-1,1])b(x+k*2.116,1.548,f,.21,3.457,.611,cal)
  if(d.detalle){
   for(const u of [-1.31,-.26,.74])b(x+u,1.471,f-.066,.064,2.884,.076,aluminio)
   for(const u of [.648,.826])b(x+u,1.305,f+.004,.024,.594,.07,perla)
   b(x,2.432,f-.043,4.041,.084,.097,aluminio)
   b(x,.126,f+.344,4.179,.344,1.178,gris)
  }
 }
 b(0,3.499,f+.486,13.948,.234,1.657,cal)
 for(let i=0;i<4;i++){
  const y=3.602+i*3.386
  // Carpintería esquinera y visera continua por cada nivel.
  b(-4.082,y+1.58,f+.047,4.969,2.821,.177,i%2?verde:jade)
  b(-6.925,y+1.58,f-1.034,.113,2.702,2.167,jade)
  b(-4.136,y+.076,f+.063,5.414,.362,.643,cal)
  b(-4.138,y+3.097,f+.167,5.575,.219,.825,cal)
  b(.122,y+1.563,f-.026,3.466,3.456,.382,cal)
  b(4.033,y+1.954,f-.092,4.668,1.481,.302,i===2?vidrio:oscuro)
  b(4.092,y+1.167,f+.005,4.838,.122,.339,gris)
  b(4.022,y+.568,f-.061,4.868,1.092,.298,perla)
  for(const x of [2.977,4.279,5.451])b(x,y+1.945,f+.086,.132,1.499,.195,cal)
  if(d.detalle){
   for(let k=0;k<4;k++){
    const x=-6.508+k*1.22
    d.cristalClaro(x+.558,y+1.609,f+.151,1.178,2.62,.058,[verde,agua,jade,verde][(k+i)%4])
    b(x,y+1.58,f+.211,.061,2.85,.056,gris)
   }
   b(-4.12,y+1.177,f+.215,4.977,.087,.079,gris)
   b(-4.12,y+2.513,f+.219,4.977,.06,.057,aluminio)
   for(const k of [2.37,3.588,4.836,5.941])b(k,y+1.958,f+.087,.035,1.477,.069,aluminio)
   b(4.066,y+2.425,f+.099,4.756,.046,.072,gris)
  }
  b(0,y+1.508,-f-.031,13.127,1.273,.131,vidrio)
  for(const k of [-5.5,-3.8,-.73,2.166,5.22])b(k,y+1.508,-f-.142,.335,1.376,.209,perla)
 }
 // Casetón con escalón y dos grupos de mástiles. Las antenas quedan
 // visibles también a media distancia para conservar su silueta.
 b(-.778,18.647,-1.051,5.496,3.028,5.984,gris)
 b(-.813,20.164,-1.002,5.831,.19,6.377,cal)
 b(-.631,19.223,1.971,3.967,.772,.117,sombra)
 if(d.detalle)d.perfiles(-.631,19.217,2.061,3.96,.706,.083,8,true,perla)
 for(const [x,z,h,ang] of [[-4.254,3.764,5.545,.25],[2.92,1.9,5.793,1.61],[5.217,-3.475,4.054,-.7]]){
  const ini=17.255
  b(x,17.615,z,1.131,.713,1.168,sombra)
  d.viga(x,ini,z,x,ini+h,z,.081,aluminio)
  for(let j=0;j<3;j++){
   const a=ang+j*PI*2/3,dx=sin(a),dz=cos(a)
   const X=x+.739*dx,Z=z+.739*dz,Y=ini+h-1.251-(j%2)*.472
   d.caja(X,Y,Z,.399,1.698,.204,a,j===0?cal:gris)
   if(!d.detalle)continue
   for(const k of [-1,1])d.viga(x,Y+k*.517,z,X,Y+k*.517,Z,.036,aluminio)
   d.viga(x,ini+.841,z,x+dx*1.567,ini+.064,z+dz*1.567,.048,aluminio)
   d.viga(x,ini+h-1,z,x+dx*2.435,ini+.011,z+dz*2.435,.011,antracita)
  }
 }
 d.orientar()
}

// La envolvente de la esquina sigue los diez vértices del mapa, incluido
// el corte en diagonal frente a la 51B y los tres retranqueos traseros.
const lateral=borde([-25.6,57.4],[-26.4,84.5]),frente=borde([-26.4,84.5],[-51.6,88.6])
const local=lateral.p(lateral.w/2)
const A1=[-25.98,84.29],A2=[-4.72,80.891],A3=[-4.38,55.227],A4=[-25.065,54.991]
const rejas=[borde(A1,A2),borde(A2,A3),borde(A3,A4)]
const tramos=[[0,0,rejas[0].w],[1,0,6.61],[1,11.793,rejas[1].w],[2,0,rejas[2].w]]
const vallas=tramos.map(([i,a,b])=>rejas[i].rect(a,-.061,b,.061))
const hileras=[[-22.813,-18.476,57.552,81.561],[-16.963,-12.295,56.971,79.733],
 [-10.549,-5.525,57.414,68.427],[-10.67,-5.37,75.477,79.894]]
for(const [a,b,u,v] of hileras)vallas.push([...sitio(a,u),...sitio(a,v),...sitio(b,v),...sitio(b,u)])
function cuerpo(d){
 const b=(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
 const ref=cota(...local)
 d.orientar(...local,lateral.ang)
 b(.012,2.593,-5.52,27.115,7.787,11.1,cal)
 b(2.692,2.589,-12.49,21.674,7.774,2.914,perla)
 b(7.508,2.581,-16.595,12.121,7.77,5.443,perla)
 b(9.803,2.585,-22.161,7.606,7.733,5.761,perla)
 // Pieza triangular bajo el borde de la azotea.
 d.superficie(0,0,0,'Casa de la 51B · chaflán',T=>{
  const s=new T.Shape()
  s.moveTo(13.535,0);s.lineTo(18.409,25.07);s.lineTo(13.535,25.07);s.closePath()
  const geometria=new T.ExtrudeGeometry(s,{depth:7.72,bevelEnabled:false}).rotateX(-PI/2).translate(0,-1.276,0)
  const colores=[],c=new T.Color(perla)
  for(let j=0;j<geometria.attributes.position.count;j++)colores.push(c.r,c.g,c.b)
  geometria.setAttribute('color',new T.Float32BufferAttribute(colores,3))
  return {geometria}
 })
 b(0,6.476,-.462,27.338,.23,1.951,perla)
 b(0,6.312,.074,27.166,.113,.464,sombra)
 b(-4.393,5.118,-.013,7.452,2.977,.461,cal)
 b(-4.025,6.728,-.138,8.156,.471,1.321,yeso)
 b(-3.918,6.971,-.223,8.267,.118,1.563,perla)
 b(2.111,3.197,.159,22.534,.223,1.061,gris)
 // Ventanas independientes y una banda de sombra en la zona retranqueada.
 for(const [j,x] of [-11.702,-8.59,-1.945,2.397,6.159,10.679].entries()){
  const w=j<2?1.232:1.658,z=j===2?.289:.099
  b(x,4.882,z,w,.895,.132,j===4?aluminio:oscuro)
  b(x,4.372,z+.034,w+.222,.149,.287,perla)
  if(d.detalle){
   for(const u of [-1,0,1])b(x+u*w*.482,4.883,z+.077,.049,.947,.058,gris)
   b(x,5.157,z+.085,w,.044,.053,gris)
  }
 }
 for(let k=0;k<8;k++){
  b(-11.294+k*3.27,1.588,.063,2.758,1.894,.122,k%3?aluminio:vidrio)
  if(d.detalle)b(-11.294+k*3.27,1.631,.158,.093,1.92,.087,perla)
 }
 for(const x of [-6.112,-2.378,.117])b(x,3.134,.49,.303,6.55,.697,cal)
 if(d.detalle){
  for(const x of [-6.51,.818,5.422]){
   b(x,3.931,.514,1.012,.682,.532,gris)
   b(x-.148,3.953,.802,.573,.506,.051,aluminio)
   d.perfiles(x-.147,3.949,.837,.567,.493,.04,8,true,perla)
   for(const s of [-1,1])b(x+s*.387,3.543,.331,.056,.086,.722,antracita)
   d.viga(x+.413,3.815,.65,x+.726,4.148,.089,.043,gris)
  }
  for(let j=0;j<10;j++)b(-6.079+j*.539,2.942,.87,.076,1.51,1.593,aluminio)
 }
 for(const [a,w,z] of [[-13.251,4.64,-11.191],[-7.934,9.258,-13.981],[1.54,4.33,-19.368],[6.172,11.734,-25.093]]){
  const x=a+w*.5
  for(const y of [1.598,4.878])d.caja(x,y,z,w*.65,1.09,.121,0,vidrio)
 }
 d.orientar(...frente.p(0),frente.ang)
 const y=ref-cota(...frente.p(0))
 b(12.779,6.578+y,.069,25.977,.466,.526,cal)
 b(12.787,6.243+y,.031,25.715,.154,.266,gris)
 for(const x of [3.06,7.16,11.47,15.66,19.883,23.358]){
  b(x,4.545+y,.013,2.069,1.258,.147,aluminio)
  b(x,1.865+y,.029,2.68,2.684,.149,vidrio)
  if(d.detalle)for(const u of [-.46,.46])b(x+u,1.837+y,.157,.089,2.766,.128,gris)
 }
 b(13.157,3.496+y,.634,24.732,.219,1.76,perla)
 d.orientar()
}

function parqueadero(d){
 for(const [j,a,b] of tramos){
  const q=rejas[j],n=Math.ceil((b-a)/2.856),w=(b-a)/n
  for(let i=0;i<n;i++){
   const origen=q.p(a+w*(i+.5))
   d.orientar(...origen,q.ang)
   d.caja(-w/2,1.093,0,.081,2.484,.085,0,poste)
   if(i===n-1)d.caja(w/2,1.093,0,.083,2.481,.081,0,poste)
   for(const y of [.211,2.175])d.caja(0,y,0,w,.054,.062,0,pino)
   d.caja(0,.011,0,w+.002,.251,.168,0,gris)
   if(!d.detalle)continue
   const h0=cota(...origen),a0=cota(...q.p(a+w*i))-h0,a1=cota(...q.p(a+w*(i+1)))-h0
   // Tejido romboidal. El arranque sigue la pendiente entre los postes.
   for(const k of [-1,1])for(let r=-1.942;r<w;r+=.193){
    const l=Math.max(r,0),u=Math.min(r+1.942,w)
    if(u-l<.022)continue
    const m=k*(l-w*.5),n=k*(u-w*.5)
    const h=x=>.207+a0+(a1-a0)*(.5+x/w)
    d.viga(m,h(m)+l-r,0,n,h(n)+u-r,0,.0097,pino)
   }
  }
 }
 d.orientar(...sitio(-15.176,67.987),-A)
 d.adoquin(0,0,20.872,25.746,0xb3a999)
 d.adoquin(2.929,-13.53,14.858,1.198,0xb3a999)
 d.adoquin(-6.011,-14.389,8.56,2.849,0xb3a999)
 if(d.detalle){
  const tonos=[0xd4d8d9,0x526576,0xa3abad,0xf2f4f1,0x313f47,0x899396,0xe4e0d9,0x701f2c]
  for(const [i,[a,b,u,v]] of hileras.entries()){
   const n=[9,8,4,2][i],x=15.176+(a+b)/2
   for(let k=0;k<n;k++){
    const z=67.987-u-(k+.5)*(v-u)/n
    d.estacionado(x+.117*sin(k),z,.5*PI*(k%3===1?1:-1)+.047*cos(k+i),tonos[(k*3+i)%8],null,(k+i)%3!==0,.954)
   }
  }
  d.adoquin(10.901,-3.744,1.513,5.162,0xb6a48e)
 }
 // Franja ajardinada por fuera de la malla y paseo de losetas.
 const q=rejas[0]
 for(let j=0;j<10;j++){
  const m=(j+.5)*q.w/10,w=q.w/10
  d.orientar(...q.p(m),q.ang)
  d.adoquin(0,-3.006,w+.02,1.944,j%3?0xb5aea5:0xbea498)
  if(d.detalle){
   const t=cota(...q.p(m))
   for(let i=-3;i<=3;i++){
    const x=w*i/7,y=cota(...q.p(m+x,-3.247))-t
    d.caja(x,y+.065,-3.247,w/7-.006,.027,.311,0,0xd1aa60)
    for(const k of [-1,0,1])d.caja(x,y+.081,-3.247+k*.077,w/7-.011,.016,.034,0,0xdcb873)
   }
  }
  for(const r of [-1,1]){
   const x=r*.49+.229*cos(j),z=-.996+.278*sin(2*j+r)
   d.esfera(x,.314,z,.68,.43+.17*cos(j+r),.713,j%3?0x587636:0x647e40)
   if(d.detalle){
    d.mata(x,.156,z,.838,j+.243,0x446632)
    if(j%2)d.racimo(x,.711,z,.293,r*1.82,0xc85e45)
   }
  }
 }
 d.orientar()
 for(const u of [-33.558,-45.221])d.arbol(...sitio(u,84.622-.153*(u+26)+2.281),7.335,'hoja')
 d.orientar()
}
const fuente='https://www.ciencuadras.com/inmueble/lote-en-venta-en-otros-barranquilla-3273741'
function toma(vista,nombre,u,v,a,b,h,inclinacion,campo){
 const [x,z]=sitio(u,v),[p,q]=sitio(a,b)
 return {vista,nombre,origen:[x,z],ojo:[x,h,z],rumbo:atan2(p-x,z-q),inclinacion,campo,encuadre:.64}
}
function acceso(t){
 return {x:t.ojo[0],z:t.ojo[2],a:t.rumbo,elevacion:t.inclinacion,radio:157}
}
const fachada=toma('vidrios','Vidrios de la 102',-54.04,76.772,-70.028,81.65,1.761,-.35,67.5)
const malla=toma('malla','Parqueadero de la 101C',2.049,85.444,-27,76.55,1.645,-.064,52)
export const villaLatitud=[{
 id:'villa-latitud',n:'Edificio Latitud',dir:'Calle 102 #50-75',fuente,
 ...acceso(fachada),ocultar:[lugar],alturaJuego:17.15,pisosJuego:5,dibujar:latitud,
 alcance:'Franja de vidrio verde y equipos de cubierta según dos vistas de la 51B · locales y vanos posteriores estimados',
 perspectivas:[fachada,toma('antenas','Cubierta y antenas',-54.251,92.154,-73.598,81.74,16.352,-.029,43)]
},{
 id:'villa-esquina-101c',n:'Esquina de la 101C',dir:'Carrera 51B entre calles 101C y 102',fuente,
 ...acceso(malla),ocultar:[sitio(-35,71.2)],alturaJuego:6.4865,pisosJuego:2,
 alto:2.32,solidos:vallas,altosSolidos:[2.22,2.22,2.22,2.22,1.45,1.45,1.45,1.45],
 alcance:'Costado blanco sobre el parqueadero, ventanas, aires y malla · fachada a la 51B y uso actual sin confirmar',
 perspectivas:[malla,toma('lateral','Costado blanco',1.244,67,-25.75,71.26,2.158,-.068,39),
  toma('acera','Desde el andén de la 51B',6.559,89.96,-34.231,68.423,2.008,-.03566,51.7)],
 dibujar(d){cuerpo(d);parqueadero(d)}
}]
