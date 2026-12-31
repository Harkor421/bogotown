// Riomar. Cuatro plantas de 74 a 75 m² entre la 53 y los pabellones.
// La foto de El Heraldo identifica el tipo de quiosco del patio, sin
// determinar qué posición muestra. Ver rioQuioscos.md.
const {hypot,atan2,sin,cos,PI,abs}=Math
const A=PI/2+.468,C=cos(A),S=sin(A)
const verde=0x81b839,azul=0x1294cc,rojo=0xcf492d,sol=0xf2c834
const postes=[
 [-1,-1,sol],[0,-1,verde],[1,-1,sol],[1,0,rojo],
 [1,1,verde],[0,1,rojo],[-1,1,azul],[-1,0,sol]
]
const fuente='https://www.elheraldo.co/resizer/v2/QDZGCLRJGNBQBPW6FCHPTW3LJA.jpeg?auth=fcb7392c9bc5e3871077269b7fae9a74419127989d686215543dc4bbbfc69af2&height=675&quality=70&smart=true&width=1200'
const base=[[-1941.6,-971.3,4.158,4.496],[-1951.6,-981.9,4.154,4.473],
 [-1964.5,-986.4,4.164,4.511],[-1958.4,-997.6,4.158,4.496]]
function mundo(x,z,u,v){
 return [x+C*u+S*v,z-S*u+C*v]
}
function lamina(T,u,v,detalle){
 // Las ondas nacen en el alero y se cierran en las limatesas.
 // El faldón se quiebra en la última cuarta parte del vuelo.
 const pos=[],col=[],color=new T.Color()
 const cara=(a,b,c,t,k=1)=>{
  pos.push(...a,...b,...c)
  const rgb=color.setHex(t).multiplyScalar(k).toArray()
  col.push(...rgb,...rgb,...rgb)
 }
 const X=u+.024,Z=v+.044,H=6.62,Y=3.33
 const esquinas=[[-X,-Z],[X,-Z],[X,Z],[-X,Z]]
 for(let i=0;i<4;i++){
  const [x,z]=esquinas[i],[r,s]=esquinas[(i+1)%4],n=detalle?4*Math.round(hypot(x-r,z-s)/.207):4
  const punto=(j,k)=>{
   const a=j/n,t=k===0?1:k===1?.724:0
   const onda=detalle ? .021*(1-cos(PI*j*.5)):0
   return [(x+a*(r-x))*t,(k===0?Y:k===1?3.926:H)+onda*t,(z+a*(s-z))*t]
  }
  for(let j=0;j<n;j++){
   const a=punto(j,0),b=punto(j+1,0),c=punto(j,1),d=punto(j+1,1),e=punto(j,2)
   const tono=i%2?0x6cb8d9:0x84c5e7
   cara(a,c,b,tono);cara(c,d,b,tono);cara(c,e,d,tono)
   // La cara interior, mate, se ve entre las vigas de madera.
   if(detalle){
    cara(a,b,c,0x979fa3);cara(c,b,d,0x899598);cara(c,d,e,0x929d9f)
   }
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('color',new T.Float32BufferAttribute(col,3))
 g.computeVertexNormals()
 return {geometria:g,coloresPropios:true}
}
function pabellon(d,[x,z,X,Z],id){
 d.orientar(x,z,A)
 const b=(u,y,v,w,h,l,t)=>d.caja(u,y,v,w,h,l,0,t)
 const madera=0xbb7026,teja=0xb66244,piedra=0xec9a77
 const I=X-.697,J=Z-.819
 b(0,-.247,0,2*X,.838,2*Z,teja)
 b(0,.171,0,2*X-.043,.027,2*Z-.043,0xc37651)
 b(0,-.105,Z+.134,2*X+.24,.382,.277,piedra)
 b(X+.124,-.105,0,.252,.382,2*Z+.04,piedra)
 for(const [i,j,t] of postes){
  b(i*I,1.527,j*J,.314,2.712,.316,t)
  if(d.detalle){
   b(i*I,.219,j*J,.337,.078,.342,0x9a4f38)
   b(i*I,2.787,j*J,.348,.09,.347,t)
  }
 }
 for(const signo of [-1,1]){
  b(signo*I,3.021,0,.241,.437,2*J+.756,madera)
  b(0,3.021,signo*J,2*I+.805,.437,.236,madera)
  b(signo*X,3.274,0,.119,.135,2*Z+.092,0x4498bf)
  b(0,3.274,signo*Z,2*X+.093,.135,.116,0x4498bf)
 }
 d.superficie(0,0,0,'Lámina azul · '+id,T=>lamina(T,X,Z,d.detalle))
 for(const i of [-1,1])for(const j of [-1,1]){
  const u=i*(X+.024),v=j*(Z+.044)
  d.viga(u,3.377,v,u*.724,3.967,v*.724,.087,0x69b6dc)
  d.viga(u*.724,3.967,v*.724,0,6.655,0,.089,0x68afd5)
 }
 if(d.detalle){
  for(let i=-4;i<=4;i++)b(i*I/4,3.154,0,.068,.087,2*Z-.035,0x88542f)
  for(let i=-3;i<=3;i++)b(0,3.077,i*J/4,2*I,.093,.083,0xa96734)
  d.tronco(0,2.964,0,.041,.041,.29,0x485559)
  for(let i=0;i<3;i++){
   const a=i*2*PI/3
   d.caja(.382*cos(a),2.842,-.382*sin(a),.731,.047,.126,a,0xe6d9b6)
  }
  for(let i=-9;i<=9;i++){
   b(0,.185,i*.421,2*X-.08,.002,.009,0xa05b46)
   b(i*.412,.185,0,.008,.002,2*Z-.046,0xa05b46)
  }
 }
 d.orientar()
}

function juegos(d){
 const [X,Z]=base[0]
 d.orientar(X,Z,A)
 const goma=0xce6948,baranda=0xf4dc42,poste=0x0b999c
 // Caucho pigmentado sobre la explanada. Cada disco tiene espesor.
 d.tronco(6.551,-.435,12.23,4.153,4.153,.552,0xdfa65c)
 d.tronco(6.288,-.346,12.465,3.674,3.674,.399,goma)
 d.tronco(6.536,-.281,12.409,2.161,2.161,.294,0x3890ae)
 const a=-.303,B=cos(a),D=sin(a)
 const p=(u,h,v)=>[6.755+B*u+D*v,h,12.387-D*u+B*v]
 const b=(u,h,v,w,t,l,c)=>d.caja(...p(u,h,v),w,t,l,a,c)
 const r=(u,h,v,r,t,c)=>d.tronco(...p(u,h,v),r,r,t,c)
 const l=(i,j,t,c)=>d.viga(...p(...i),...p(...j),t,c)
 b(0,1.168,0,1.369,.153,1.414,0x475658)
 for(const i of [-1,1])for(const j of [-1,1]){
  r(i*.605,1.617,j*.576,.066,3.518,poste)
  for(const h of [1.132,2.56,3.275])r(i*.605,h,j*.576,.079,.057,0xedf3da)
 }
 b(0,3.451,.351,1.638,.153,.991,0xe8a22d)
 b(0,3.451,-.351,1.638,.153,.991,0xe8a22d)
 // Dos aguas y frente arqueado en el extremo que mira a la cámara.
 for(const i of [-1,1]){
  for(let j=0;j<5;j++){
   const m=j*.16
   b(0,4.217-.9*m,i*(m+.08),1.69,.193,.179,0xf5b847)
  }
  if(d.detalle&&i===1)for(let j=0;j<16;j++){
   const arco=j=>[.822,3.31+.588*sin(PI*j/16),.726*cos(PI*j/16)]
   l(arco(j),arco(j+1),.087,0xffd371)
  }
 }
 for(const s of [-1,1]){
  // Peldaños de acceso y pasamanos de tubo.
  l([.654,2.122,s*.494],[2.121,.638,s*.494],.038,baranda)
  l([2.121,.638,s*.494],[2.121,-.153,s*.494],.04,baranda)
  l([.52,2.12,s*.494],[.52,1.194,s*.494],.04,baranda)
  for(let k=0;k<4;k++){
   const q=.823+k*.293
   l([q,1.213-k*.293,s*.494],[q,1.912-k*.293,s*.494],.03,baranda)
  }
 }
 for(let i=0;i<6;i++)b(.726+i*.271,1.022-i*.215,0,.296,.094,1.054,0x555e56)
 // El tobogán se aplana antes de tocar el piso.
 for(let i=0;i<12;i++){
  const tramo=(s,k)=>[s,1.227-(.5-.5*cos(PI*k/12))*1.241,.628+k*.217]
  const j=tramo(0,i),k=tramo(0,i+1)
  b(0,(j[1]+k[1])*.5-.039,(j[2]+k[2])*.5,.74,.17,.229,0xe5553d)
  for(const s of [-.399,.399]){
   const e=tramo(s,i),f=tramo(s,i+1)
   e[1]+=.109;f[1]+=.109;l(e,f,.102,0xd03523)
  }
 }
 b(.003,1.832,-.591,1.029,1.167,.113,0xd44835)
 // Aro de salida y guardas sobre la plataforma.
 if(d.detalle){
  const arco=j=>[.509*cos(PI*j/14),1.642+.543*sin(PI*j/14),.613]
  for(let j=0;j<14;j++)l(arco(j),arco(j+1),.098,0xd94432)
  for(const i of [-1,1])l([i*.509,1.259,.613],[i*.509,1.642,.613],.098,0xd94432)
 }
 for(const s of [-1,1])r(-2.163,1.196,s*.584,.066,2.671,poste)
 b(-1.478,1.093,0,1.57,.148,1.25,0xecaa45)
 for(const s of [-1,1]){
  b(-1.399,2.197,s*.575,1.452,.068,.068,baranda)
  if(d.detalle)for(let j=0;j<6;j++)r(-2.006+j*.217,1.659,s*.575,.023,1.061,baranda)
 }
 d.orientar()
 for(const [u,v,h] of [[5.47,.98,6.04],[5.95,1.071,5.14],[1.74,12.91,7.18],[3.419,16.528,5.617],[9.846,3.723,7.58]]){
  d.arbol(...mundo(X,Z,u,v),h,'palma')
 }
}

function quiosco([x,z,w,f],j){
 const punto=(u,v)=>mundo(x,z,u,v)
 const [X,Z]=punto(1.723,5.914),[U,V]=punto(0,f-.819)
 const id=743457534+j
 function vista(vista,nombre,u,h,v,r,inclinacion,campo){
  const [X,Z]=punto(u,v)
  return {vista,nombre,origen:[x,z],ojo:[X,h,Z],rumbo:r-A,inclinacion,campo}
 }
 const tomas=[vista('cubierta','Cubierta y apoyos',6.441,11.156,6.377,-.792,.669,58),
  vista('bajo','Bajo la cubierta',-2.575,1.713,2.694,.955,-.214,71)]
 if(j===0)tomas.push(vista('juegos','Tobogán y patio',14.364772,1.819089,13.811078,-1.118407,.044457,360/PI*Math.atan(281.5/705.015)))
 return {id:'riomar-biffi-quiosco-'+(j+1),n:'Patio del Biffi · Quiosco '+(j+1),dir:'Entre la carrera 53 y el colegio · Riomar',
  x:X,z:Z,a:atan2(U-X,Z-V),elevacion:-.16,ocultar:[[x,z]],radio:110,
  alturaJuego:6.744,pisosJuego:1,
  edificio:{x,z,h:6.744,ancho:w*2,encuadre:.61,nombre:'Quiosco del patio'},
  dibujar(d){pabellon(d,base[j],id);if(!j)juegos(d)},
  pasoCubierto(X,Z,r){
   const u=C*(X-x)-S*(Z-z),v=S*(X-x)+C*(Z-z)
   return !postes.some(([i,k])=>abs(u-i*(w-.697))<.158+r&&abs(v-k*(f-.819))<.158+r)
  },
  fuente,perspectivas:tomas,
  alcance:'Cubierta celeste y postes según la foto del patio. Los cuatro rectángulos comparten la referencia. Ubicación del quiosco fotografiado y de los juegos por verificar.'}
}
export const rioQuioscos=base.map(quiosco)
