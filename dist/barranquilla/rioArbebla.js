// Carrera 59 #91-11. La terraza del dúplex mira hacia el costado de Golán.
// La correspondencia entre las piezas, las fotos y la mira están en rioArbebla.md.
const {sin,cos,atan2,PI}=Math
const X=-2080.3,Z=-1634.9,A=.695
const P=(u,v)=>[X+(22.57+u)*cos(A)+(7.75+v)*sin(A),Z-(22.57+u)*sin(A)+(7.75+v)*cos(A)]
const marfil=0xeee6d0,arena=0xd6b598,melocoton=0xe7cdb8,cacao=0xaa6643,gris=0x908578,
 blanco=0xf8f7ee,puerta=0x293439,vidrio=0x42535f,hierro=0x373a39,plata=0xbcbeb6,
 verde=0x467136,agave=0x578064
const rumbo=2.070938,origen=[X,Z]
const foto='https://q-xx.bstatic.com/xdata/images/hotel/max750/550777769.jpg?k=f55c1bae3516256f3fa0683533797084aa53a27f472eaa16a03e6a6a517d0397&o='

function terraza(d){
 // Coordenadas desde el ojo de la terraza. La pared del fondo y el retorno
 // a mano derecha siguen el encuadre de la foto. La superficie es parcial.
 d.orientar(X,Z,-rumbo)
 const U=-7.828496,V=-2.838184,H=12.553
 const c=(x,y,z,w,h,f,t,a=0)=>d.caja(U+x,H+y,V+z,w,h,f,a,t)
 const g=(x,y,z,u,v,w,r,t)=>d.viga(U+x,H+y,V+z,U+u,H+v,V+w,r,t)
 const loza=0xeeeae0,sombra=0x999182
 c(-.67,-.059,-3.016,6.219,.114,5.615,0xae5038)
 d.adoquin(U-.67,V-3.016,6.21,5.61,0xb65d47,H,true)
 c(-.673,.35,-5.759,6.419,.823,.205,marfil)
 c(-.673,.773,-5.749,6.443,.089,.249,sombra)
 c(2.351,.334,-2.949,.215,.869,5.522,marfil)
 c(2.343,.773,-2.95,.255,.096,5.521,sombra)
 for(const x of [-1.019,2.342]){
  c(x,.371,-5.657,.153,.766,.373,marfil)
  c(x,.789,-5.637,.199,.092,.417,sombra)
 }
 // Las patas de las sillas se abren al suelo. El arco también sigue
 // siendo visible en la versión intermedia.
 function silla(x,z,a){
  const p=(i,y,j)=>[x+i*cos(a)+j*sin(a),y,z-i*sin(a)+j*cos(a)]
  const tubo=(i,y,j,k,h,l,r)=>g(...p(i,y,j),...p(k,h,l),r,loza)
  if(d.detalle)d.cojin(U+x,H+.436,V+z,.228,.024,.219,loza,a)
  else c(x,.436,z,.455,.047,.437,loza,a)
  for(const s of [-1,1]){
   for(const t of [-1,1])tubo(.237*s,.012,.202*t,.186*s,.436,.177*t,.027)
   tubo(.22*s,.44,.178,.229*s,.596,.199,.022)
   tubo(.229*s,.596,.199,.23*s,.62,.147,.021)
   tubo(.23*s,.62,.147,.23*s,.618,-.09,.021)
   tubo(.23*s,.618,-.09,.238*s,.667,-.192,.021)
   tubo(.197*s,.436,-.187,.243*s,.72,-.244,.026)
  }
  let prev=[-.243,.72,-.244]
  for(let i=1;i<=10;i++){
   const q=i*PI/10,pt=[-.243*cos(q),.72+.139*sin(q),-.244-.042*sin(q)]
   tubo(...prev,...pt,.024)
   prev=pt
  }
  // Sillas distintas en el mismo juego de terraza. Las de los extremos
  // tienen espaldar calado con remate de arco y las otras llevan listones.
  if(Math.abs(a)>1&&Math.abs(a)<2&&d.detalle){
   d.superficie(U+x,H,V+z,'Arbebla · rombos del espaldar',T=>{
    const p=new T.Shape()
    p.moveTo(-.128,.438)
    p.lineTo(.128,.438)
    p.lineTo(.157,.823)
    p.quadraticCurveTo(0,.88,-.157,.823)
    p.closePath()
    for(let j=0;j<15;j++)for(let i=-5;i<=5;i++){
     const u=(i+.5*(j%2))*.032,h=.48+.023*j
     if(Math.abs(u)>.099+j*.002)continue
     const o=new T.Path()
     o.moveTo(u-.009,h)
     o.lineTo(u,h-.009)
     o.lineTo(u+.009,h)
     o.lineTo(u,h+.009)
     o.closePath()
     p.holes.push(o)
    }
    const geometria=new T.ExtrudeGeometry(p,{depth:.014,bevelEnabled:false,curveSegments:5})
    const pts=geometria.attributes.position
    for(let i=0;i<pts.count;i++){
     const u=pts.getX(i),h=pts.getY(i)
     pts.setZ(i,pts.getZ(i)-.204-.21*(h-.44)+.4*u*u)
    }
    geometria.rotateY(a)
    geometria.computeVertexNormals()
    return {geometria}
   },loza)
  }else{
   for(const s of [-1,1]){
    tubo(.085*s,.449,-.199,.151*s,.811,-.266,.021)
    tubo(.085*s,.449,-.199,.021*s,.44,-.196,.019)
   }
  }
 }
 c(-.363,.711,-2.625,1.017,.079,.823,loza,-.132)
 for(const s of [-1,1])for(const t of [-1,1])
  c(-.363+.432*s-.046*t,.332,-2.625+.057*s+.321*t,.072,.702,.078,loza,-.132)
 silla(-.987,-2.561,1.364)
 silla(-.141,-3.173,.141)
 silla(.287,-2.584,-1.281)
 silla(-.611,-1.937,-2.97)
 // Suculentas y macetas junto al parapeto.
 for(const [x,y,z,r,h,t,color] of [
  [-.613,0,-5.212,.192,.295,0xb57250,verde],[.246,0,-5.265,.25,.374,cacao,verde],
  [.788,0,-5.197,.193,.328,0xe1c5a2,0x7b9954],[1.406,0,-4.581,.285,.422,cacao,0x5b7435],
  [1.208,0,-2.94,.27,.413,0x9b5839,0x697637],[2.33,.814,-5.326,.175,.281,0xad593e,verde],
  [2.345,.814,-4.446,.162,.248,cacao,agave]
 ]){
  if(d.detalle){
   d.superficie(U+x,H+y,V+z,'Arbebla · matera de barro',T=>{
    const forma=[[.014,.005],[r*.726,.005],[r*.769,.041],[r*.977,h-.063],
     [r*1.039,h-.051],[r*1.041,h-.009],[r*1.01,h+.003],[r*.912,h+.003],[r*.9,h-.051]]
    return {geometria:new T.LatheGeometry(forma.map(([a,b])=>new T.Vector2(a,b)),18)}
   },t)
   d.tronco(U+x,H+y+h-.037,V+z,r*.92,r*.92,.032,0x412c23)
  }else d.tronco(U+x,H+y+h*.5,V+z,r,r*.87,h,t)
  if(d.detalle&&z>=-4.6&&y===0){
   // Las hojas rígidas de la jardinera derecha suben en punta y
   // tienen un filete claro a ambos lados de un nervio más oscuro.
   d.superficie(U+x,H+y+h-.023,V+z,'Arbebla · sansevieria',T=>{
    const pos=[],co=[],ind=[]
    for(let i=0;i<23;i++){
     const a=2.39996*i,R=r*Math.sqrt(i/27),l=h*(2.176-.692*R/r+.318*sin(i*7.8))
     const j=pos.length/3
     for(let k=0;k<=6;k++){
      const v=k/6,w=.041*(1-v**5)+.0002,b=a+.54*v
      for(const m of [-1,-.77,0,.77,1]){
       const s=R*(1+v*v*1.26)+.011*(1-Math.abs(m))
       pos.push(s*cos(a)-m*w*sin(b),v*l,s*sin(a)+m*w*cos(b))
       co.push(...new T.Color(Math.abs(m)===1?0xc4b958:!m?0x324923:i%2?0x596e36:0x778142).toArray())
      }
      if(k)for(let o=0;o<4;o++){
       const l=j+k*5+o
       ind.push(l-5,l,l+1,l-5,l+1,l-4,l-5,l+1,l,l-5,l-4,l+1)
      }
     }
    }
    const geometria=new T.BufferGeometry()
    geometria.setAttribute('position',new T.Float32BufferAttribute(pos,3))
    geometria.setAttribute('color',new T.Float32BufferAttribute(co,3))
    geometria.setIndex(ind)
    const doble=geometria.toNonIndexed()
    doble.computeVertexNormals()
    return {geometria:doble,coloresPropios:true}
   })
  }else d.mata(U+x,H+y+h,V+z,h*(z<-5?1.16:1.472),z,color)
  if(z<-5&&x>0&&x<1&&d.detalle)d.racimo(U+x,H+y+h*1.819,V+z,.258,.369,0xc65039)
 }
 d.orientar()
}

function arbebla(d){
 // +X hacia la 59. +Z hacia la 91. Conservamos el cuerpo largo y los
 // retranqueos de los dos salientes, con una unión y un retorno estimados.
 d.orientar(X,Z,A)
 const b=(x,y,z,w,h,f,t,a=0)=>d.caja(x+22.57,y,z+7.75,w,h,f,a,t)
 const f=(u,y,v,w,h,l,t)=>b(10.918+v,y,-3.982-u,l,h,w,t)
 const vid=(x,y,z,w,h,t,n=2)=>{
  f(x,y,z,w,h,.113,t)
  if(!d.detalle)return
  for(let k=0;k<=n;k++)f(x+w*(k/n-.5),y,z+.079,.048,h,.056,plata)
  for(const s of [-1,1])f(x,y+s*h*.5,z+.08,w+.077,.046,.066,plata)
 }
 b(-22.57,5.341,-7.75,35.002,14.278,15.471,melocoton)
 b(-22.57,12.41,-7.75,35.189,.138,15.632,gris)
 b(-.012,5.343,.94,8.445,14.274,2.619,melocoton)
 b(2.792,5.343,-1.324,2.741,14.274,1.884,melocoton)
 b(7.749,5.332,-6.012,6.306,14.296,7.486,melocoton)
 b(7.694,5.318,-.061,6.448,14.324,4.477,melocoton)
 b(4.34,5.34,.831,.891,14.266,2.429,cacao)
 b(-.161,5.321,-5.947,9.941,14.242,7.461,arena)
 b(-1.978,5.326,-1.291,7.128,14.303,1.827,melocoton)
 b(2.996,12.443,-3.838,15.986,.137,12.245,gris)
 b(2.81,12.723,-3.869,15.172,.573,11.608,melocoton)
 b(2.81,13.006,-3.862,15.193,.096,11.676,gris)
 // Las dos pilas de balcones se leen por sus petos claros recortados.
 // El borde de la izquierda sobresale unos dos metros más que la
 // planta anterior, con el retorno en el espacio libre ante la escalera.
 f(-7.053,5.342,-2.133,1.958,14.273,4.313,melocoton)
 f(-7.053,12.417,-2.133,1.981,.141,4.362,gris)
 f(-.978,7.142,-.081,14.099,10.655,.193,melocoton)
 f(-.977,.062,.002,14.098,3.697,.082,0xb59776)
 for(let i=0;i<3;i++){
  const y=1.767+i*3.211
  for(const x of [-5.591,.764])vid(x,y+2.66,.063,.802,.396,puerta)
  for(const x of [-2.144,4.725]){
   f(x,y+.053,.503,2.442,.192,1.261,marfil)
   vid(x+.187,y+1.208,.091,1.593,2.379,vidrio,3)
   f(x+.406,y+.625,1.04,1.392,1.183,.235,cacao)
   f(x+1.007,y+.607,.562,.208,1.167,1.034,cacao)
   f(x-.54,y+.648,1.193,1.462,.947,.308,marfil)
   f(x-.514,y+1.174,1.194,1.532,.115,.367,gris)
   f(x-.296,y+.683,1.353,.366,.359,.042,puerta)
   if(d.detalle){
    f(x-.316,y+.678,1.381,.032,.349,.026,hierro)
    f(x+.443,y+1.241,1.052,1.473,.063,.309,gris)
    f(x+1.012,y+1.856,.413,.139,1.295,.649,marfil)
   }
  }
 }
 // Acceso acristalado, escalones y muretes quebrados. El semisótano
 // se indica por su desembocadura en sombra. El terreno no se perfora.
 vid(3.202,.508,.096,2.916,2.247,puerta,4)
 for(const u of [1.771,2.352,3.171,4.055,4.62])f(u,.517,.225,.111,2.231,.122,blanco)
 f(3.206,1.581,.222,3.061,.128,.137,blanco)
 for(const x of [-4.814,-3.311,.453]){
  vid(x,.973,.086,x<0?.982:1.624,1.451,puerta)
  if(d.detalle)for(let j=1;j<8;j++)f(x,.193+j*.188,.211,x<0?1.026:1.678,.018,.039,hierro)
 }
 f(3.06,-.737,.844,3.717,.228,1.767,gris)
 for(let j=0;j<5;j++){
  const y=-.728-j*.142
  f(3.06,y-.143,1.812+.372*j,3.858,.307,.408,marfil)
  for(const x of [1.018,5.098]){
   f(x,y-.044,1.81+.372*j,.239,1.27,.419,marfil)
   f(x,y+.619,1.81+.372*j,.263,.103,.425,gris)
  }
 }
 for(const x of [1.025,5.104])f(x,-.489,.751,.232,1.456,1.644,marfil)
 f(-.187,-.965,.128,1.968,.836,.148,puerta)
 f(-1.314,-.847,1.667,.202,1.284,3.232,marfil)
 f(3.104,1.736,.231,5.79,.116,.574,marfil)
 d.adoquin(42.388,.733,11.496,3.892,0xbcb09e)
 d.adoquin(42.482,4.246,11.65,2.109,0x84807a)
 for(const [x,z,w,l] of [[16.371,-.658,7.355,3.713],[16.937,-11.683,8.082,4.249]]){
  b(x,-1.356,z,w,.481,l,0x61794a)
  for(let j=0;j<9;j++){
   const u=x+(j/8-.5)*(w-.707),v=z+sin(j*7)*.412
   d.esfera(22.57+u,-.841,7.75+v,.734,.428,.582,j%2?verde:0x385d32)
   d.mata(22.57+u,-1.078,7.75+v+.581,.965+.191*sin(j),j*.538,agave)
   if(d.detalle&&j%3===1)d.racimo(22.57+u,-.533,7.75+v,.398,.65,0xc8432b)
  }
 }
 // El paño largo, la medianera y el testero opuesto quedan por comprobar.
 for(let j=0;j<4;j++){
  const y=.98+j*3.214
  for(const s of [-1,1]){
   const z=s>0?.026:-15.525
   for(const x of [-38.26,-35.889,-32.801,-28.689,-25.233,-19.61,-16.182,-12.778,-9.625,-6.908]){
    b(x,y,z,1.61,1.415,.132,vidrio)
    if(d.detalle)b(x,y,z+s*.085,.058,1.429,.043,plata)
   }
   for(const x of [-3.189,.208,3.318,6.723,9.603])b(x,y,s>0?2.217:-9.732,1.562,1.326,.139,vidrio)
  }
  for(const z of [-1.804,-4.813,-10.797,-13.741])b(-40.114,y,z,.133,1.542,1.783,vidrio)
 }
 for(const x of [-32.341,-21.661,-10.937]){
  b(x,5.824,.168,1.128,13.333,.38,arena)
  b(x,5.81,-15.636,1.129,13.341,.412,arena)
 }
 d.orientar()
 for(const [u,v,h] of [[15.792,2.653,7.191],[19.7,-12.413,8.224],[13.76,-11.246,4.295]])
  d.arbol(...P(u,v),h,'palma')
 terraza(d)
}

const rect=(x,X,z,Z)=>[...P(x,z),...P(X,z),...P(X,Z),...P(x,Z)]
const [x,z]=P(24.21,-5.783),[u,v]=P(10.971,-6.076)
const [a,b]=P(26.6909,-6.0856),[i,j]=P(-14.247,-7.984)
export const rioArbebla=[{
 id:'riomar-arbebla',n:'Edificio Arbebla',dir:'Carrera 59 #91-11 · Altos de Riomar',
 x,z,a:atan2(u-x,z-v),elevacion:-.315,radio:156,
 fuente:foto,alturaJuego:12.48,pisosJuego:4,dibujar:arbebla,
 alcance:'Entrada y terraza según fotos del dúplex. Agrupación y posición del frente probables. Ático, uniones y costados estimados.',
 ocultar:[origen,[-2058,-1643.4],[-2055.9,-1653]],
 edificio:{x:X,z:Z,h:12.48,ancho:35.2,encuadre:.47,nombre:'Arbebla'},
 solidos:[rect(-5.109,4.824,-9.669,-.292),rect(4.188,10.873,-2.357,2.102),rect(6.669,10.873,2.102,4.031)],
 altosSolidos:[12.48,12.48,12.48],
 perspectivas:[
  {vista:'escalera',nombre:'Entrada y balcones',origen:[a,b],ojo:[a,1.6206,b],rumbo:-2.45933,inclinacion:-.26507,campo:42.134},
  {vista:'terraza',nombre:'Terraza hacia el Golán',origen,ojo:[i,13.969,j],rumbo,inclinacion:.177,campo:47.119}
 ]
}]
