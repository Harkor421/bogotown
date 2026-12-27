// Hotel El Prado. El eje del pórtico es distinto del de la piscina.
// Planta simplificada a partir de las huellas OSM 782543574, 1469633862,
// 708823497 y 787501585. Alzados y ornamentos modelados para el juego.
const {PI,sin,cos,abs,hypot,atan2,max}=Math
const marfil=0xfff5dc,cal=0xfffdf4,ocre=0xe8c891,arena=0xf5deb5,
 teja=0xba503b,madera=0x633829,bronce=0x463733,azul=0x193757

export function prado(T,red){
 const hotel=new T.Group(),muros=[],colores=new Map()
 const eje=.231,co=cos(eje),si=sin(eje)
 hotel.name='Hotel El Prado'
 hotel.position.set(6,0,173);hotel.rotation.y=eje
 let x0,z0,c,s
 // Marcos locales para las alas, las galerías y el patio.
 function marco(x=6,z=173,a=eje){
  x0=(x-6)*co-(z-173)*si;z0=(x-6)*si+(z-173)*co
  c=cos(a-eje);s=sin(a-eje)
 }
 function volumen(x,z,w,d,h,y=0){muros.push({x:x0+c*x+s*z,z:z0-s*x+c*z,c,s,w:w/2,d:d/2,h,y})}
 function lote(){
  const v=[],k=[],ind=[]
  function cara(color,...puntos){
   const i=v.length/3
   let rgb=colores.get(color)
   if(!rgb){rgb=new T.Color(color).toArray();colores.set(color,rgb)}
   for(const [x,y,z] of puntos){
    v.push(x0+x*c+z*s,y,z0-x*s+z*c);k.push(...rgb)
   }
   ind.push(i,i+1,i+2)
   if(puntos.length===4)ind.push(i,i+2,i+3)
  }
  function plano(t,x,y,z,w,h){
   cara(t,[x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z])
  }
  function caja(t,x,y,z,w,h,d){
   const a=x-w/2,b=x+w/2,l=y-h/2,u=y+h/2,f=z+d/2,r=z-d/2
   const A=[a,l,f],B=[b,l,f],C=[b,u,f],D=[a,u,f],E=[a,l,r],F=[b,l,r],G=[b,u,r],H=[a,u,r]
   cara(t,A,B,C,D);cara(t,F,E,H,G);cara(t,E,A,D,H)
   cara(t,B,F,G,C);cara(t,D,C,G,H);cara(t,E,F,B,A)
  }
  function malla(nombre,m){
   const geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.Float32BufferAttribute(v,3))
   geo.setAttribute('color',new T.Float32BufferAttribute(k,3))
   geo.setIndex(ind)
   if(!m.isMeshBasicMaterial)geo.computeVertexNormals()
   geo.computeBoundingSphere()
   const obj=new T.Mesh(geo,m);obj.name=nombre
   obj.castShadow=obj.receiveShadow=!m.isMeshBasicMaterial
   hotel.add(obj)
  }
  return {cara,caja,plano,malla}
 }
 const obra=lote(),luz=lote(),{cara,caja,plano}=obra
 function torno(t,x,z,y,h,r,R=r,n=8){
  function punto(a,u,b){return [x+u*cos(a),b,z+u*sin(a)]}
  for(let j=0;j<n;j++){
   const a=2*PI*j/n,b=2*PI*(j+1)/n
   cara(t,punto(a,r,y),punto(a,R,y+h),punto(b,R,y+h),punto(b,r,y))
  }
 }
 function cubierta(x,z,y,w,d,h){
  const l=x-w/2,r=x+w/2,f=z+d/2,u=z-d/2,t=y+h
  const A=[l,y,f],B=[r,y,f],C=[r,y,u],D=[l,y,u]
  const E=[l+w*.21,t,z],F=[r-w*.21,t,z]
  cara(teja,A,B,F,E);cara(0xa74432,C,D,E,F)
  cara(0xcb6549,B,C,F);cara(0xb44d37,D,A,E)
  caja(0xe38558,x,t,z,w*.59,.15,.18)
  for(let i=1;i<=9;i++){
   const q=i/10,b=w*(.5-.21*q)
   for(const lado of [-1,1]){
    const p=z+d*.5*lado*(1-q),m=y+h*q+.01
    cara(0xd47853,[x-b,m,p],[x+b,m,p],[x+b,m+.041,p-.075*lado],[x-b,m+.041,p-.075*lado])
   }
  }
 }
 // Arco de medio punto abierto con intradós, dovelas y clave.
 function arco(x,z,w,arranque,alto,principal=false){
  const r=w/2,an=principal?.39:.19,n=principal?24:10,k=principal?.84:1
  const punto=(j,d,p)=>[x+d*cos(j*PI/n),arranque+d*k*sin(j*PI/n),p]
  for(let j=0;j<n;j++){
   const A=punto(j,r,z),B=punto(j+1,r,z)
   cara(arena,A,B,[B[0],alto,z],[A[0],alto,z])
   cara(ocre,A,punto(j,r,z-.42),punto(j+1,r,z-.42),B)
   const t=principal&&j%2?0xf2e0c6:cal
   cara(t,punto(j,r,z+.06),punto(j,r+an,z+.06),punto(j+1,r+an,z+.06),punto(j+1,r,z+.06))
  }
  caja(marfil,x,arranque+r*k+an*.46,z+.083,an*1.26,an*1.63,.17)
 }
 function ventana(x,y,z,w,h,i){
  plano(marfil,x,y,z,w+.32,h+.32)
  plano(madera,x,y,z+.025,w+.085,h+.085)
  luz.plano(i%3?0x254050:0x475565,x,y,z+.04,w,h)
  plano(ocre,x,y,z+.055,.052,h)
  plano(ocre,x,y+h*.17,z+.06,w,.053)
 }
 // Galerías frontales y del patio, con balaustrada y apliques.
 function galeria(n,paso,x,z,elevada){
  const base=elevada?.56:.12
  for(let i=0;i<=n;i++){
   const u=x+i*paso
   caja(arena,u,3.6,z-.22,.58,6.6,.47)
   for(const y of [base+.38,3.94])caja(cal,u,y,z-.22,.74,.23,.73)
   caja(marfil,u,base+.3,z-.22,.66,.61,.68)
   if(i===n)continue
   const a=u+paso/2
   arco(a,z,paso-.56,4.04,6.9)
   caja(marfil,a,base+.18,z-.18,paso,.29,.3)
   caja(cal,a,base+1.02,z-.18,paso,.13,.35)
   for(let j=1;j<10;j++){
    const q=u+j*paso/10
    plano(cal,q,base+.67,z-.09,.12,.68)
    plano(marfil,q,base+.62,z-.085,.19,.29)
   }
   caja(bronce,u,4.59,z+.17,.34,.59,.33)
   luz.plano(0xffc977,u,4.59,z+.345,.21,.4)
   caja(bronce,u,4.92,z+.17,.45,.09,.44)
  }
  const w=n*paso
  caja(cal,x+w/2,6.91,z-.76,w+.64,.22,2.52)
  caja(ocre,x+w/2,6.71,z-.18,w+.64,.085,.67)
  caja(arena,x+w/2,base*.5,z-1,w+.6,base,2.66)
  volumen(x+w/2,z-.19,w+.44,.42,7)
 }
 // Fachada de acceso y sus dos alas de habitaciones.
 marco()
 caja(arena,0,7.82,-16.35,43,15.64,13)
 volumen(0,-16.35,43,13,17.8)
 caja(ocre,0,3.46,-9.79,42.8,6.92,.16)
 for(const lado of [-1,1]){
  const inicio=lado<0?-21.2:4.4
  galeria(4,4.2,inicio,-7.54,true)
  for(let j=0;j<4;j++){
   const x=inicio+2.1+j*4.2
   ventana(x,3.04,-9.68,2.02,4.19,j)
   // Lonas azules bajo los arcos de la fachada.
   cara(azul,[x-1.13,5.22,-9.56],[x+1.13,5.22,-9.56],[x+1.37,4.57,-8.04],[x-1.37,4.57,-8.04])
   plano(0x203554,x,4.45,-8.04,2.74,.25)
   for(let k=-4;k<=4;k++){
    const u=x+k*.301
    cara(azul,[u-.15,4.33,-8.04],[u,4.23,-8.04],[u+.15,4.33,-8.04])
   }
   for(const y of [9.15,13.14]){
    ventana(x,y,-9.82,1.19,1.85,j)
    caja(cal,x,y-.99,-9.71,1.68,.16,.47)
   }
  }
 }
 for(const y of [7.08,11.1,15.28]){
  caja(marfil,0,y,-16.35,43.65,.28,13.71)
  caja(ocre,0,y-.23,-16.35,43.36,.12,13.42)
 }
 // En el lado del jardín se ve la otra cara del bloque de habitaciones.
 marco(6,173,eje+PI)
 for(let i=-4;i<=4;i++){
  ventana(i*4.29,3.33,22.88,2.37,4.63,i)
  for(const y of [9.15,13.14])ventana(i*4.29,y,22.88,1.41,2.04,i)
 }
 marco()
 cubierta(0,-16.35,15.66,44.3,14.3,2.03)
 caja(marfil,0,10.34,-9.11,8.67,15.01,1.57)
 caja(arena,0,15.79,-8.13,7.83,2.76,.45)
 for(const i of [-1,0,1])ventana(i*1.88,15.85,-7.88,.93,1.66,i)
 for(const lado of [-1,1])caja(cal,lado*4,13.7,-8.01,.44,7.84,.61)
 caja(cal,0,17.57,-9.21,9.24,.42,3.85)
 cubierta(0,-10.18,17.85,9.52,6.2,.87)
 // Pórtico de doble altura, con el eje del acceso vehicular despejado.
 caja(arena,0,4.39,-7.9,8.65,8.78,3.63)
 volumen(0,-7.9,8.65,3.63,10)
 caja(arena,0,8.27,-4.94,8.65,.45,3.58)
 caja(0xb56148,0,.012,-.37,9.45,.024,6.65)
 caja(0xe2b381,0,.019,-.38,8.77,.017,6.09)
 for(let i=0;i<16;i++){
  const p=(j,r)=>[r*cos(j*PI/8),.03,r*sin(j*PI/8)-.38]
  cara(i%2?marfil:0x883d35,p(i,2.44),p(i+1,2.44),p(i+1,2.29),p(i,2.29))
  cara(i%2?0xce8a58:0x9e553c,p(i,i%2?.8:2.22),p(i+1,i%2?2.22:.8),p(0,0))
 }
 for(let i=0;i<5;i++)caja(0xd3b694,0,.066*(i+1),-5.6-.23*i,8.62,.132*(i+1),3.5)
 caja(madera,0,3.03,-6.05,4.88,4.9,.21)
 for(const lado of [-1,1]){
  const x=lado*3.74
  ventana(lado*1.1,3,-5.91,2.02,4.41,0)
  caja(bronce,lado*.24,2.5,-5.78,.077,.91,.11)
  for(const z of [-2.97,2.38]){
   caja(arena,x,4.76,z,1.22,9.52,1.1)
   volumen(x,z,1.22,1.1,9.52)
   for(const [y,w,h] of [[.23,1.53,.44],[.93,1.39,1.11],[1.53,1.49,.15],[4.15,1.39,.13],[4.4,1.51,.22]]){
    caja(marfil,x,y,z,w,h,w-.13)
   }
   for(const l of [-1,1])torno(cal,x+.47*l,z+.54,1.58,2.54,.114,.093)
  }
  caja(arena,x,4.08,-4.79,1.16,8.16,2.78)
  caja(bronce,x,3.83,3.15,.48,.79,.43)
  caja(bronce,x,4.27,3.15,.63,.125,.59)
  luz.plano(0xffe5a6,x,3.83,3.38,.33,.64)
  torno(0xefdbbd,x*1.355,2.24,0,.85,.36,.6)
  torno(cal,x*1.355,2.24,.78,.13,.64,.64)
  torno(marfil,x*1.355,2.24,.19,.11,.45,.45)
  torno(0x357644,x*1.355,2.24,.8,.92,.56,.36)
  torno(0x568a3d,x*1.355,2.24,1.72,.44,.36,.01)
  const xw=6+co*lado*4.32,zw=173-si*lado*4.32
  marco(xw,zw,eje+lado*PI/2)
  arco(.295*lado,0,4.3,4.5,8.11)
  caja(arena,.295*lado,8.7,-.41,6.6,1.78,.85)
  marco()
 }
 arco(0,2.94,6.27,4.5,8.1,true)
 arco(0,-2.4,6.27,4.5,8.1,true)
 caja(arena,0,8.86,2.5,8.7,1.63,.91)
 for(const [y,w,d,h,t] of [[8.15,8.89,6.71,.17,marfil],[9.36,8.99,6.82,.13,marfil],
 [9.61,9.42,7.18,.31,cal],[9.86,9.66,7.49,.19,ocre]]){
  caja(t,0,y,-.32,w,h,d)
 }
 volumen(0,-.32,9.4,7.18,11.2,7.1)
 for(let i=-13;i<=13;i++)caja(marfil,i*.32,9.45,3.12,.19,.19,.27)
 for(const lado of [-1,1]){
  for(let j=0;j<3;j++){
   const u=lado*(2.18+j*.8)
   caja(cal,u,8.8,2.99,.62,.74,.11)
   plano(ocre,u,8.8,3.052,.43,.53)
   cara(cal,[u-.21,8.8,3.064],[u,8.55,3.064],[u+.21,8.8,3.064],[u,9.05,3.064])
  }
  const u=lado*3.23
  for(let j=0;j<8;j++){
   const p=(k,r)=>[u+cos(k*PI/4)*r,7.35+sin(k*PI/4)*r,2.984]
   cara(cal,p(j,.35),p(j+1,.35),p(j+1,.18),p(j,.18))
  }
  plano(marfil,u,7.35,2.989,.17,.17)
 }
 cubierta(0,-.32,9.99,9.69,7.5,1.31)
 for(let j=0;j<3;j++){
  const z=1.41-j*3.09
  caja(bronce,0,7.52,z,.045,1.67,.045)
  torno(bronce,0,z,6.49,.19,.57,.69,12)
  for(let i=0;i<8;i++)luz.caja(0xffe7b1,.62*cos(i*PI/4),6.81,z+.62*sin(i*PI/4),.11,.23,.11)
 }
 // Letras caladas en la azotea y una placa en la cornisa del arco.
 for(const x of [-2,0,2])caja(bronce,x,19.72,-8.5,.045,3.4,.045)
 for(const y of [18.77,20.42])caja(bronce,0,y,-8.53,5.62,.05,.06)
 for(const i of [-2,-1,0,1,2]){
  const x=i*.34,y=7.84
  const p=k=>[x+sin(k*PI/5)*(k%2?.052:.129),y+cos(k*PI/5)*(k%2?.052:.129),3.1]
  for(let j=0;j<10;j++)cara(azul,[x,y,3.1],p(j+1),p(j))
 }
 if(typeof document!=='undefined'){
  const l=document.createElement('canvas')
  l.width=1024;l.height=512
  const g=l.getContext('2d')
  g.fillStyle='#182b3d';g.textAlign='center'
  g.font='bold 163px Georgia,serif';g.fillText('H O T E L',512,185,791)
  g.font='bold 185px Georgia,serif';g.fillText('EL PRADO',512,389,983)
  const textura=new T.CanvasTexture(l)
  textura.colorSpace=T.SRGBColorSpace;textura.anisotropy=4
  const material=new T.MeshBasicMaterial({map:textura,side:T.DoubleSide,alphaTest:.4})
  for(const [y,z,w,h] of [[8.76,3.065,3.81,1.55],[20.07,-8.42,7.93,3.72]]){
   const cartel=new T.Mesh(new T.PlaneGeometry(w,h),material)
   cartel.position.set(0,y,z);cartel.name='Letras del hotel';hotel.add(cartel)
  }
 }
 // Volúmenes del perímetro. La cara interior rodea el jardín con piscina.
 function ala(x,z,X,Z,d,h){
  const ang=atan2(z-Z,X-x),w=hypot(X-x,Z-z)+1.8
  marco((x+X)/2,(z+Z)/2,ang)
  volumen(0,0,w,d,h+1.8)
  caja(arena,0,h*.5,0,w,h,d)
  for(const y of [1,6.33,h-.31])caja(marfil,0,y,0,w+.27,.25,d+.27)
  cubierta(0,0,h+.04,w+1,d+1,1.76)
  const n=Math.max(2,Math.floor(w/4.5)),an=(w-1)/n
  for(const lado of [1,-1]){
   const v=lado*(d/2+.03)
   for(let i=0;i<n;i++){
    const u=an*(i-(n-1)*.5)
    for(const y of [3.48,8.65,12.56]){
     if(y>h-1.33)continue
     plano(marfil,u,y,v,1.51,2.25)
     luz.plano(i%3?0x22455b:0x37485c,u,y,v+.02*lado,1.16,1.93)
     plano(ocre,u,y,v+.04*lado,.078,1.93)
     plano(cal,u,y-.98,v+.06*lado,1.49,.12)
    }
   }
  }
 }
 ala(-82.7,121.3,-12.5,165,13.2,14.76)
 ala(-71.3,134.5,-82.8,151.1,16.3,15.64)
 ala(-84.6,125.2,-17.2,70.1,13.1,15.64)
 ala(-41.6,123.6,-10.4,143.1,12.4,10.65)
 ala(22,151,50.1,106.01,9.8,14.72)
 ala(49.5,113.53,12.5,60.3,13.8,15.62)
 ala(9.2,71.2,27.4,57.5,12.6,10.66)
 ala(-8.7,98.1,2.5,106.2,10.3,6.24)
 // Piscina sobre las cuatro esquinas levantadas del vaso.
 marco(13.225,121.15,-.559)
 caja(0xd2a37d,0,.048,0,27.53,.096,31.55)
 const junta=(x,z,w,d)=>cara(0xa97859,[x-w,.103,z-d],[x-w,.103,z+d],[x+w,.103,z+d],[x+w,.103,z-d])
 for(let j=-52;j<=52;j++){
  const z=.298*j
  for(const lado of [-1,1]){
   junta(lado*9.99,z,3.59,.006)
   if(j>42)junta(0,z*lado,6.36,.006)
  }
 }
 for(let j=-21;j<=21;j++)if(abs(j)>10)junta(j*.612,0,.008,15.75)
 caja(0xf8efe3,0,.14,0,12.72,.15,25.21)
 caja(0x166fa0,0,.222,0,11.98,.063,24.5)
 volumen(0,0,11.9,24.45,.2)
 for(let i=0;i<16;i++){
  const x=-5.88+i*.735,t=i%3?0x28b3d9:0x28b9df
  cara(t,[x,.26,-12],[x,.26,12],[x+.735,.26,12],[x+.735,.26,-12])
  for(let j=0;j<8;j++){
   const z=sin(i*7+j*11)*11.8,u=x+.42*sin(i+j)
   cara(0x93f5ea,[u,.267,z],[u+.43,.267,z-.07],[u+.71,.267,z+.068])
  }
 }
 // El brocal ondulado en la cabecera del vaso, con albardilla blanca.
 for(const lado of [-1,1]){
  const perfil=[[0,.89,12.22],[.42,.81,12.22],[.86,.74,12.22],[1.41,.72,12.22],[1.65,.74,12.24],[1.8,.56,12.29],[2.03,.45,12.37],[2.37,.4,12.48],[2.64,.37,12.49],[3.07,.28,12.5]]
  for(let j=1;j<perfil.length;j++){
   const [x,h,z]=perfil[j-1],[u,t,v]=perfil[j]
   const a=lado*x,b=lado*u
   cara(0x185792,[a,.2,z],[b,.2,v],[b,t,v],[a,h,z])
   cara(0x23698d,[a,.16,z+.33],[b,.16,v+.33],[b,t,v+.33],[a,h,z+.33])
   cara(cal,[a,h,z-.05],[b,t,v-.05],[b,t+.12,v-.05],[a,h+.12,z-.05])
   cara(cal,[a,h+.12,z-.05],[b,t+.12,v-.05],[b,t+.12,v+.39],[a,h+.12,z+.39])
   cara(marfil,[a,h,z+.39],[b,t,v+.39],[b,t+.12,v+.39],[a,h+.12,z+.39])
  }
 }
 volumen(0,12.45,5.25,.43,1.01)
 // Escalerillas de acero inoxidable, a ambos lados de la piscina.
 for(const lado of [-1,1]){
  const z=-8.3*lado
  for(const d of [-.33,.33]){
   const x=lado*5.71,u=lado*6.19
   for(const a of [x,u])torno(0xa3adad,a,z+d,.21,.56,.036)
   caja(0xe7edef,lado*5.95,.79,z+d,.55,.066,.067)
   caja(0x80969a,u,.244,z+d,.16,.07,.16)
  }
  caja(0xc2d5d9,lado*5.71,.31,z,.08,.054,.68)
 }
 for(const lado of [-1,1]){
  for(let j=0;j<8;j++){
   const z=j*3-10.5
   caja(madera,lado*8.28,.29,z,2.14,.32,.78)
   caja(cal,lado*8.28,.53,z,2.13,.16,.79)
   caja(0x2ca8bb,lado*8.65,.64,z,.66,.06,.81)
   caja(cal,lado*9.18,.77,z,.29,.32,.71)
   if(j%2)continue
   const x=lado*9.7
   caja(madera,x,1.51,z+1.39,.06,2.88,.06)
   for(let k=0;k<10;k++){
    const p=n=>[x+1.72*cos(n*.2*PI),2.53,z+1.39+1.72*sin(n*.2*PI)]
    cara(k%2?cal:0x1b8a9d,p(k),p(k+1),[x,3.04,z+1.39])
   }
  }
 }
 // Galería del costado oriental hacia la piscina.
 marco(13.225+13.6*cos(.559),121.15+13.6*sin(.559),-.559-PI/2)
 galeria(7,4.1,-14.35,0,false)
 caja(arena,0,6.9,-3.31,29.35,.22,4.68)
 cubierta(0,-.42,7.04,29.92,2.6,.62)
 caja(arena,0,10.31,-2.41,29.31,6.63,1.54)
 caja(marfil,0,8.22,-1.57,29.58,.21,.42)
 caja(marfil,0,13.47,-1.57,29.61,.32,.52)
 for(let j=-6;j<=6;j++){
  const x=j*2.13
  plano(0x685044,x,9.86,-1.61,1.51,2.03)
  const p=k=>[x+.755*cos(k*PI/8),10.875+.755*sin(k*PI/8),-1.61]
  for(let k=0;k<8;k++)cara(0x685044,[x,10.875,-1.61],p(k),p(k+1))
  arco(x,-1.55,1.51,10.875,13.29)
  caja(cal,x,8.84,-1.53,1.84,.18,.49)
 }
 cubierta(0,-3.17,13.65,29.88,4.6,.88)
 // Galería de fondo, frente a la cabecera y junto al jardín.
 marco(13.225+16.2*sin(.559),121.15-16.2*cos(.559),-.559)
 galeria(6,4.53,-13.59,0,false)
 cubierta(0,-2.03,7.04,28.27,5.7,1.32)
 caja(0xb48a65,0,2.99,-4.46,27.6,5.98,.36)
 volumen(0,-4.46,27.6,.36,6.14)
 for(let i=0;i<6;i++)ventana((i-2.5)*4.53,2.35,-4.24,2.95,4.26,i)
 // Palmeras reales. Las hojas están plegadas sobre su nervadura central.
 function palma(x,z,h){
  volumen(x,z,.48,.48,h)
  torno(cal,x,z,.025,2.4,.35,.27)
  torno(0x9c8771,x,z,2.4,h-3.43,.27,.183)
  torno(0x79923a,x,z,h-1.03,1.08,.19,.26)
  for(let j=0;j<13;j++){
   const a=j*2.4+x,b=cos(a),e=sin(a),l=3.17+.75*sin(j+z)
   const t=[0x29623d,0x598b31,0x247045,0x477f3e][j%4]
   const p=(u,k)=>[x+l*u*b-e*k,h+(j%3-1)*.82*u+u*(1-u)*6.3-u*u*1.48-abs(k)*.5,z+l*u*e+b*k]
   let m=p(0,0),l1=m,l2=m
   for(let i=1;i<=4;i++){
    const u=i/4,w=i===4?0:.48*sin(u*PI),n=p(u,0),a=p(u,-w),b=p(u,w)
    if(i===1){cara(t,m,a,n);cara(t,m,n,b)}
    else if(i===4){cara(t,m,l1,n);cara(t,m,n,l2)}
    else{cara(t,m,l1,a,n);cara(t,m,n,b,l2)}
    m=n;l1=a;l2=b
   }
  }
 }
 marco(13.225,121.15,-.559)
 for(const x of [-11.16,11.16])for(const z of [-12.8,-5.2,3.4,12.2])palma(x,z,13.76+1.45*cos(x+z))
 marco()
 for(const [x,z,h] of [[-15.6,1.9,14],[-9.5,1.31,12.55],[-5.21,.69,15.63],[5.5,.56,14.7],[10.6,1.27,16.82],[16.96,1.51,13.9],[-7.72,10.8,16.9],[6.55,11.91,15.47]]){
  const u=6+x*co+z*si,v=173-x*si+z*co
  const via=red?.cerca?.(u,v,1,7)
  if(via&&via.d<via.s.an*.5+.5)continue
  palma(x,z,h)
 }
 for(const lado of [-1,1]){
  caja(0x719a48,lado*13,.07,-2.41,16,.14,9.53)
  caja(0x3c7938,lado*13,.48,-4.22,15.89,.76,.83)
  for(let j=0;j<21;j++){
   const x=lado*(5.55+j*.74)
   caja(j%3?0x5c9a38:0x438138,x,.89,-4.2,.75,.14+.14*sin(j),.89)
   caja(j%2?0xfd4571:0xff944c,x,1.01,-3.91,.32,.19,.41)
  }
  for(let i=0;i<3;i++){
   const x=lado*(7.51+i*3.91)
   caja(bronce,x,3.24,-3.17,.068,6.48,.068)
   const franjas=i===0?[0xffcd22,0x1140a2,0xc52133]:i===1?[0xed2a39,0xffca29,0x227943]:[marfil,azul,marfil]
   for(let j=0;j<3;j++){
    const y=6.39-[0,.57,.855][j],h=j===0?.57:.285
    const p=(k,b)=>[x+k*lado,y-b-.22*k,-3.17+sin(4*k)*.14]
    for(let k=0;k<1.6;k+=.4)cara(franjas[j],p(k,0),p(k+.4,0),p(k+.4,h),p(k,h))
   }
  }
 }
 const ventanas=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
 obra.malla('Galerías, tejas y jardín',new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))
 luz.malla('Ventanas y luminarias',ventanas)
 // Cabecera de la piscina. Dejamos dos metros de andén frente al visitante.
 const cp=cos(.559),sp=sin(.559)
 hotel.userData.interior={x:13.225-15.48*sp,z:121.15+15.48*cp,a:.559,elevacion:-.032}
 hotel.userData.dentro=(x,z)=>{
  const dx=x-13.225,dz=z-121.15
  return abs(cp*dx+sp*dz)<14.2&&abs(cp*dz-sp*dx)<16.7
 }
 hotel.userData.iluminar=noche=>ventanas.color.setRGB(1+14*noche,1+4.6*noche,1-.25*noche)
 hotel.userData.bloqueo=(x,z,r=0,y=0)=>{
  if(y>19||x< -100-r||x>70+r||z<38-r||z>191+r)return false
  const u=(x-6)*co-(z-173)*si,v=(x-6)*si+(z-173)*co
  for(const m of muros){
   if(y>m.h||y<m.y)continue
   const a=u-m.x,b=v-m.z
   const dx=max(0,abs(a*m.c-b*m.s)-m.w),dz=max(0,abs(a*m.s+b*m.c)-m.d)
   if(dx*dx+dz*dz<=r*r)return true
  }
  return false
 }
 return hotel
}
