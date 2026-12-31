// Casa de la carrera 59. Referencias, medidas y límites de la reconstrucción
// en source/barranquilla/norte/rioFlorones.md. Planta OSM 675009984.
const {sin,cos,atan2,PI}=Math
const X=-2296.15,Z=-1818.6,A=atan2(4.8,-14.1),C=cos(A),S=sin(A)
const pos=(u,v)=>[X+u*C+v*S,Z-u*S+v*C]
const blanco=0xf2eeed,gris=0xb5b2ae,hueso=0xd6d0c5,piedra=0xc9af8a
const oscuro=0x31282a,metal=0x403538,cobre=0xae8242,laton=0xe1c183
const sombra=0x524135,toldo=0x1f3042,vidrio=0x374046
function casa(d){
 d.orientar(X,Z,A)
 const b=(x,y,z,w,h,l,c,t)=>d.caja(x,y,z,w,h,l,0,c,t)
 const m=(l,r,f,o,u,v,c,t)=>b((l+r)*.5,(u+v)*.5,(o+f)*.5,r-l,v-u,o-f,c,t)
 const barra=(x,y,z,X,Y,Z,r,c=metal)=>d.viga(x,y,z,X,Y,Z,r,c)
 // La parte alta se apoya en la entrada central. Los dos cuerpos
 // laterales tienen pisos a niveles diferentes, como se ve en las fotos.
 m(-7.319,7.429,-18.696,-2.835,-1.368,7.246,blanco)
 m(-7.41,-1.816,-2.912,.069,-.903,3.581,piedra,'lavado')
 m(-1.816,-1.074,-2.918,.089,-.742,3.57,hueso)
 m(-1.094,.918,-2.937,-1.812,.573,3.449,oscuro)
 m(.867,1.592,-2.874,.071,2.04,3.539,piedra,'lavado')
 m(-1.834,1.587,-2.911,.258,3.352,3.792,hueso)
 m(-7.406,-3.427,-2.907,.936,3.365,7.176,blanco)
 m(-3.444,-2.684,-2.948,.784,3.313,7.396,blanco)
 m(-2.692,1.547,-2.886,1.411,3.862,7.522,blanco)
 m(1.298,1.542,.028,1.461,3.354,4.11,blanco)
 m(1.511,1.863,-2.898,.234,3.111,6.778,vidrio)
 m(1.821,2.49,-2.883,.179,3.223,7.493,oscuro)
 m(1.532,2.51,.179,1.302,7.046,7.555,blanco)
 b(2.055,5.444,.19,.636,2.683,.082,0x3d424e)
 m(2.481,4.716,-2.889,1.392,4.222,7.679,blanco)
 m(2.468,4.745,-2.841,1.436,7.655,7.724,hueso)
 m(-2.734,1.557,-2.834,1.468,7.499,7.558,hueso)
 // Ala izquierda en ménsula con una jardinera de borde blanco.
 m(-7.355,-6.722,.597,2.611,3.68,6.889,blanco)
 m(-6.738,-3.335,.723,2.622,3.624,4.597,blanco)
 m(-6.752,-3.374,.733,2.678,4.608,4.657,gris)
 m(-7.37,-3.368,.818,2.592,6.567,6.872,blanco)
 m(-3.462,-3.317,.72,2.621,4.606,6.598,blanco)
 b(-5.136,5.514,.968,2.918,1.828,.103,vidrio)
 b(-4.442,5.57,1.046,.089,1.868,.141,hueso)
 for(let i=0;i<13;i++)d.mata(-6.49+.228*i,4.647,2.334,.218+.089*sin(i),i,0x768344)
 b(-3.119,5.232,.824,.432,2.112,.082,0x8f8d7e)
 // Aberturas en la piedra y puerta retrasada bajo el voladizo.
 b(-4.993,2.525,.137,2.798,1.043,.116,sombra)
 b(-4.993,2.516,.206,2.706,.937,.035,0x5a4738)
 for(let j=0;j<5;j++)b(-6.322+j*.662,2.518,.245,.035,.983,.043,oscuro)
 b(-.107,2.373,-1.769,1.543,1.93,.119,0x392723)
 b(-.578,2.382,-1.696,.487,1.411,.029,0x796450)
 b(.556,2.314,-1.698,.038,.524,.081,cobre)
 b(1.122,3.153,.116,.354,.164,.047,0x976d53)
 for(const x of [-.962,.318])d.tronco(x,3.833,1.243,.083,.083,.033,0xffebbb)
 // El fondo de la cochera solo se insinúa. La malla se cierra antes del patio.
 m(-.011,6.394,-2.902,-1.33,-.823,2.091,0x322728)
 m(6.033,7.392,-2.921,.338,-.997,3.417,piedra,'lavado')
 m(.12,6.176,-2.917,.199,2.006,2.892,gris)
 m(1.641,6.121,-2.911,1.034,2.924,3.169,gris)
 m(1.664,6.123,.128,.846,3.141,3.295,0x8c8b83)
 m(1.714,6.079,-2.934,-.778,3.151,7.194,blanco)
 b(3.612,3.728,-.719,3.654,1.204,.162,vidrio)
 if(d.detalle)d.cristalClaro(3.613,3.727,-.523,3.556,1.229,.011,0x74959c)
 for(let i=0;i<3;i++)b(2.177+1.391*i,3.581,-.623,.07,1.212,.164,sombra)
 for(let i=0;i<30;i++)d.mata(1.798+i*.146,3.243,.634+.089*sin(i),.44+.089*cos(i),i,0x658158)
 for(const [x,y,w] of [[2.045,6.239,.924],[5.594,4.649,1.793]]){
  const t=x<3?1.392:1.067
  for(let i=0;i<=8;i++){
   const j=i/8
   b(x,y+.457-.574*j,j*t,w,.122,t*.147,toldo)
   if(d.detalle)for(const s of [-1,1])b(x+s*w*.499,y+.495-.574*j,j*t,.017,.031,t*.147,0xadb2af)
  }
  b(x,y-.257,t,w,.295,.061,toldo)
  for(let j=0;j<4;j++)d.redondo(x+w*(j/4-.375),y-.388,t,w*.128,.047,.03,toldo)
 }
 for(const i of [-1,1])for(let k=0;k<5;k++)for(let y of [2.49,5.638]){
  b(i<0?-7.338:7.447,y,-4.427-k*2.992,.076,1.479,1.33,0x65747a)
  if(d.detalle)b(i<0?-7.413:7.515,y-.751,-4.427-k*2.992,.192,.066,1.496,hueso)
 }
 for(let i=0;i<5;i++)for(const y of [2.63,5.73]){
  b(-5.635+i*2.773,y,-18.752,1.698,1.432,.147,0x697c83)
  b(-5.635+i*2.773,y,-18.839,.034,1.451,.046,metal)
 }
 // Cochera de baldosas rojizas, antejardín elevado y escalera central.
 const ladrillo=0xad6046
 for(let i=0;i<16;i++){
  const y=.128-.0173*i,z=.047+i*.479
  b(3.326,y-.354,z,5.29,.708,.489,ladrillo,'lajas')
  if(d.detalle){
   b(3.326,y+.003,z+.228,5.283,.008,.021,0x78443b)
  }
 }
 for(const [u,w] of [[.498,.312],[5.874,.218]])b(u,.004,3.543,w,.518,7.956,gris)
 b(-.226,.729,-.703,1.939,1.416,3.639,hueso)
 for(let j=0;j<10;j++){
  const y=1.435-.158*j
  b(-.218,(y-.731)*.5,1.377+j*.603,1.733,y+.731,.607,hueso)
  b(-.218,y-.033,1.661+j*.603,1.748,.063,.042,0x977765)
 }
 m(-7.362,-1.091,-.285,7.441,-.864,.293,gris)
 m(-7.291,-1.187,.783,7.413,.284,.372,0x6e8848)
 m(-7.324,-2.994,.277,4.049,.366,.916,hueso)
 b(-5.151,.94,2.181,4.273,.069,3.577,0x4f7134)
 b(-2.037,.728,4.023,1.714,.446,1.621,hueso)
 b(-2.037,.968,4.032,1.665,.059,1.562,0x4f672d)
 for(let i=0;i<11;i++){
  const x=-6.8+i*.498
  d.mata(x,x< -3?.95:.98,3.317+.565*sin(2*i),.732+.287*cos(3*i),i,0x435e2f)
 }
 for(let j=0;j<13;j++){
  const a=j*2.411
  const x=.596+.314*cos(a),y=.88+.301*cos(a*3.68),z=5.803+.29*sin(a)
  if(d.detalle)for(let k=0;k<3;k++){
   const xx=x+.139*sin(a*4.22+k),yy=y+.068*k,zz=z+.121*cos(k+a)
   d.redondo(xx,yy,zz,.108,.143,.064,[0xc37c2d,0xebc961,0x9d4421][(k+j)%3],a+k)
  }
  d.mata(x,y-.212,z,.638,a,[0x9b4828,0xe2a33f,0x9f6b26][j%3])
  if(d.detalle)barra(.642,.207,5.866,x,y,z,.014,sombra)
 }
 // Reja sobre el muro y parte móvil sobre el piso del antejardín.
 const z=7.619
 const h=(u)=>-.128-.011*u
 for(const [l,r,y] of [[-7.37,-3.136,1.117],[-3.14,-1.067,.311],[5.147,7.352,.202]]){
  b((l+r)*.5,(y-.983)*.5,z,r-l,y+.983,.299,0xaca8a2,'lajas')
  b((l+r)*.5,y-.036,z,r-l,.071,.352,hueso)
  const n=Math.round((r-l)/.132)
  for(let j=0;j<=n;j++){
   const u=l+(r-l)*j/n
   b(u,(1.742+y)*.5,z,.023,1.742-y,.027,oscuro)
   if(d.detalle)punta(u,z)
  }
  for(const t of [y+.066,1.567,1.717])b((r+l)*.5,t,z,r-l,.036,.042,oscuro)
 }
 function punta(u,w,baja=0){
  d.tronco(u,1.821-baja,w,.032,.011,.113,laton)
  d.redondo(u,1.779-baja,w,.047,.023,.036,cobre)
  d.tronco(u,1.734-baja*.5,w,.018,.018,.067,laton)
 }
 b(-.214,-.432,7.804,1.818,.604,.814,hueso)
 b(3.052,-.512,7.801,4.545,.656,.592,ladrillo)
 for(let i=0;i<6;i++)b(3.048,-.611-.058*i,8.166+.193*i,4.533,.783,.198,0xa15b48)
 b(-.227,-.521,8.425,1.806,.524,.464,hueso)
 b(-.24,-.622,8.891,1.839,.482,.468,hueso)
 const lados=[-1.058,-.168,.727,1.306,1.946,2.624,3.228,3.881,4.417,5.133]
 for(const [j,x] of lados.entries()){
  const y=h(x)
  b(x,(y+1.585)*.5,z,j<3?.081:.102,1.61-y,.083,metal)
  if(j===0)continue
  const l=lados[j-1],w=x-l,m=(l+x)*.5,p=j<3
  for(const yy of [y+.049,1.494])b(m,yy,z,w,.063,.084,metal)
  if(!p){
   b(m,.889,z,w,.027,.056,metal)
   b(m,.293,z,w,.027,.056,metal)
   if(d.detalle)for(let k=0;k<3;k++){
    const s=l+w*(k+.5)/3
    barra(s-w/6,1.559,z,s,1.696,z,.013)
    barra(s,1.696,z,s+w/6,1.559,z,.013)
   }
  }
  const n=p?4:3
  for(let i=1;i<n;i++)b(l+i*w/n,(1.49+y)*.5,z,.021,1.49-y,.024,metal)
 }
 b(2.926,1.692,z,4.453,.041,.077,metal)
 b(2.926,1.563,z,4.453,.034,.077,metal)
 for(let i=0;i<33;i++){
  const x=.743+i*.136
  b(x,1.679,z,.015,.186,.024,metal)
  if(d.detalle)punta(x,z,i===0?.041:0)
 }
 // Volutas, florones y arco de los dos postigos peatonales.
 if(d.detalle){
  function curva(u,v,w,c,n,xy){
   let a=xy(0)
   for(let j=1;j<=n;j++){
    const q=xy(j/n)
    barra(u+a[0],v+a[1],z+.057,u+q[0],v+q[1],z+.057,w,c)
    a=q
   }
  }
  for(let i of [-1,1]){
   const x=-.201+.354*i
   curva(x,.606,.012,metal,36,t=>[.305*cos(t*PI*2),.374*sin(t*PI*2)])
   d.redondo(x,.607,z+.069,.078,.079,.024,cobre)
   for(let j=0;j<12;j++){
    const a=j*PI/6
    d.redondo(x+.088*cos(a),.607+.088*sin(a),z+.051,.037,.038,.013,laton)
   }
   for(let k of [-1,1]){
    barra(x,.963,z+.055,x+.191*k,.579,z+.054,.013)
    curva(x+k*.192,.487,.01,metal,19,t=>[k*.107*t*sin(8.67*t),.084*t*cos(8.67*t)])
    curva(x-k*.176,1.132,.009,metal,22,t=>[k*.184*t*sin(7.56*t),.165*t*cos(7.56*t)])
   }
   for(let k of [-1,1]){
    curva(x+k*.127,.524,.009,metal,16,t=>[k*.119*t*sin(8.43*t),.119*t*cos(8.43*t)])
    curva(x+k*.109,.829,.009,metal,16,t=>[k*.128*t*sin(8.43*t),.119*t*cos(8.43*t)])
    barra(x+k*.148,.322,z+.058,x+k*.241,-.061,z+.058,.014)
   }
   curva(-.168+.077*i,1.834,.012,metal,21,t=>[i*.094*t*sin(8.05*t),.113*t*cos(8.05*t)])
   curva(-.168+.255*i,1.637,.009,metal,23,t=>[i*.132*t*sin(7.9*t),.106*t*cos(7.9*t)])
   curva(-.168,1.559,.012,metal,16,t=>[i*.843*t,.341*(1+cos(t*PI))*.5])
   curva(-.168+.151*i,1.715,.011,metal,24,t=>[i*.173*t*sin(9*t),.171*t*cos(9*t)])
   curva(-.168+.458*i,1.608,.012,metal,19,t=>[i*.108*t*sin(9*t),.101*t*cos(9*t)])
  }
  b(.387,1.488,z+.09,.184,.04,.064,gris)
  barra(.408,1.517,z+.114,.308,1.619,z+.161,.011,gris)
 }
 // Las dos palmeras centrales nacen del mismo cantero en el andén.
 for(const [i,[u,x,v,h]] of [[-4.03,-3.418,8.71,4.151],[-1.65,-1.789,8.748,4.623],[-1.385,-.212,8.779,4.409],[6.644,6.115,7.307,2.89],[6.796,5.529,7.009,2.327]].entries()){
  const bajo=i<3?-.018:.217
  const f=t=>[u+(x-u)*t-.083*sin(t*PI),bajo+(h-bajo)*t,v-.152*t]
  for(let j=0;j<7;j++){
   barra(...f(j/7),...f((j+1)/7),.071-.004*j,0x8e8065)
   if(d.detalle)barra(...f(j/7),...f((j+.057)/7),.078-.004*j,0x645c48)
  }
  if(d.detalle)palmera(d,x,h,v-.152,i)
  else d.esfera(x,h,v-.152,1.126,.557,1.124,0x345b2a)
  if(i<3)d.tronco(u,bajo-.352,v,.392,.392,.65,0xa9a294)
  d.redondo(u,bajo,v,.394,.108,.384,0xc4b9a8)
 }
 d.orientar()
}
function palmera(d,x,y,z,i){
 // Frondas en un solo objeto por copa. Cada par de folíolos sigue el nervio.
 d.superficie(x,y,z,'Palma · frondas',T=>{
  const pt=[],colores=[]
  const tri=(a,b,c,color)=>{
   pt.push(...a,...b,...c,...a,...c,...b)
   for(let i=0;i<6;i++)colores.push(color.r,color.g,color.b)
  }
  const escala=i<3?1:.734
  for(let k=0;k<14;k++){
   const a=k*2.4+i,s=sin(a),c=cos(a),l=escala*(1.572+.227*cos(1.52*k))
   const alto=.27+.062*k
   function p(t,u=0,b=0){
    return [l*(c*t+s*u),l*(t*(alto+1.152-1.26*t)-.704*t*t-b),l*(s*t-c*u)]
   }
   const color=new T.Color([0x3d6337,0x244931,0x41662d,0x3a5a31][(k+i)%4])
   for(let j=0;j<23;j++){
    const t=j/23,f=Math.pow(sin(t*PI),.57),e=t+.041
    tri(p(t,-.012),p(t,.012),p(t+.093),color)
    for(const r of [-1,1]){
     const punta=p(t+.13*f,r*.128*f,.182*f+.037*Math.abs(sin(j*7.71)))
     tri(p(t),p(e),punta,color)
     tri(p(e,-.006*r),p(e+.009),punta,color)
    }
   }
  }
  const geometria=new T.BufferGeometry()
  geometria.setAttribute('position',new T.Float32BufferAttribute(pt,3))
  geometria.setAttribute('color',new T.Float32BufferAttribute(colores,3))
  geometria.computeVertexNormals()
  return {geometria,coloresPropios:true}
 })
}
function toma(vista,nombre,u,h,v,a,inclinacion,campo,encuadre,alabeo=0){
 const [x,z]=pos(u,v)
 return {vista,nombre,origen:[X,Z],ojo:[x,h,z],rumbo:a-A,inclinacion,campo,encuadre,alabeo}
}
const [x,z]=pos(.135,9.681)
export const rioFlorones=[{
 id:'riomar-florones',n:'Casa de los florones · 59',dir:'Carrera 59 #94-93 · Altos de Riomar',
 fuente:'https://www.realtor.com/realestateandhomes-detail/94-93-59-Cra_FL_80001_M91175-29048',
 alcance:'Fachada escalonada, terraza, toldos, palmeras y dos portones según fotos de 2024. Posición probable sobre la huella. Se estiman las pendientes y las caras no visibles.',
 x,z,a:-A+.022,elevacion:-.242,radio:141,
 alturaJuego:7.724,pisosJuego:3,ocultar:[[-2299.2,-1809.8]],
 edificio:{x:-2299.2,z:-1809.8,h:7.724,ancho:14.89,encuadre:.47,nombre:'Casa de los florones'},
 perspectivas:[
  toma('balcon','Fachada completa',2.001,.839,16.801,-.1006,-.1552,360/PI*Math.atan(216/744),480/744,.0035),
  toma('reja','Detalle de la reja',1.01837,.621298,12.607674,-.058617,-.112801,360/PI*Math.atan(286/1056.24655),480/1056.24655,.035654),
  toma('toldos','Jardineras y toldos',5.812,3.398,10.671,-.452,-.138,53,.705)
 ],dibujar:casa
}]
