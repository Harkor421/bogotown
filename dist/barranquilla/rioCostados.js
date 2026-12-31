// Dos edificios de cinco pisos cerca de Dinamarca y Monticello.
// Se separan los detalles observados de los paños inferidos en
// source/barranquilla/norte/rioCostados.md.
const {sin,cos,atan2,PI}=Math
const ubicar=(X,Z,A)=>(x,z)=>[X+x*cos(A)+z*sin(A),Z-x*sin(A)+z*cos(A)]
const metal=0x373837,humo=0x445055,aluminio=0xc6c4ba,blanco=0xeeeade
function toma(p,x,z,u,v,elevacion){
 const [a,b]=p(x,z),[m,n]=p(u,v)
 return {x:a,z:b,a:atan2(m-a,b-n),elevacion,radio:126}
}
function fachada(d){
 const c=(x,y,z,w,h,f,t,a=0)=>d.caja(x,y,z,w,h,f,a,t)
 // Un módulo reutilizable por formato. Los perfiles quedan dentro de la
 // misma geometría para las plantas que se repiten en la torre.
 function vano(x,y,z,w,h,n,a=0){
  d.planta('rio-costados-'+w+'-'+h+'-'+n,x,y,z,a,1,emitir=>{
   emitir(0,0,0,w+.15,h+.16,.111,0x948a7d)
   emitir(0,0,.058,w,h,.048,humo)
   emitir(0,-h*.5-.034,.064,w+.224,.09,.188,blanco)
   if(!d.detalle)return
   for(const s of [-1,1])emitir(0,s*h*.494,.092,w+.069,.047,.046,aluminio)
   for(let j=0;j<=n;j++)
    emitir(w*(j/n-.5),0,.084,j&&j<n?.034:.046,h,.061,aluminio)
   for(let j=0;j<n;j++)emitir(w*((j+.5)/n-.5),.007,.087,w/n-.061,h-.069,.019,
    j%2?0x4c5b61:0x56666b)
  })
 }
 function jardin(x,z,w,y,f){
  c(x,y-.396,z,w,.777,f,0xb1a695)
  c(x,y+.026,z,w+.073,.082,f+.054,0xc8beb1)
  c(x,y+.076,z,w-.118,.034,f-.093,0x6f5535)
  const n=Math.ceil(Math.max(w,f)/(d.detalle?.579:1.044))
  for(let j=0;j<n;j++){
   const u=x+(w>f?w*((j+.5)/n-.5):.103*sin(2*j)),v=z+(w>f?.142*sin(j*4.816):f*((j+.5)/n-.5))
   d.mata(u,.089+y,v,.527+.144*(j%3),j*.764,j%2?0x689039:0x496e30)
   if(d.detalle)d.mata(u-.111,.089+y,v+.112,.252+.09*(j%3),1.934*j,0x7e9c42)
  }
 }
 function andador(x,z,w,l,y,t){
  c(x,y-.385,z,w,.741,l,0x786f65)
  if(!d.detalle)return
  const n=Math.ceil(w/.64),m=Math.ceil(l/.569)
  for(let i=0;i<n;i++)for(let j=0;j<m;j++)
   c(x+w*((i+.5)/n-.5),y-.011,z+l*((j+.5)/m-.5),w/n-.013,.032,l/m-.013,t[(i*j+i+3*j)%t.length])
 }
 return {c,vano,jardin,andador}
}

// El frente de Carmen Adriana termina en un entrante de unos 4 × 2,4 m.
// En ese vano se encaja el único detalle fotografiado de la portería.
const Xc=-2346.5,Zc=-1734.2,Ac=2.795,pc=ubicar(Xc,Zc,Ac)
function carmen(d){
 d.orientar(Xc,Zc,Ac)
 const {c,vano,jardin,andador}=fachada(d)
 const crema=0xdecfb5,tabaco=0xb1916f,marco=0x413d35,pilastra=0xbb9f82
 c(.042,6.983,-1.616,15.104,16.241,18.48,crema)
 c(-2.041,6.971,9.245,11.023,16.248,3.242,crema)
 c(3.872,1.04,8.033,.584,3.768,.859,pilastra)
 c(6.663,1.04,8.023,2.044,3.768,.868,pilastra)
 c(5.568,8.968,8.026,4.116,12.297,.892,crema)
 c(5.544,2.743,8.018,4.087,.375,.934,pilastra)
 // Hoja doble de perfiles anchos. Se ve la claridad del pasillo entre
 // travesaños. La segunda reja se sitúa a la derecha sobre el antepecho.
 c(4.881,1.031,7.708,1.527,2.423,.079,0xc8beb2)
 c(4.879,.952,7.769,1.379,2.207,.049,0xabb3aa)
 c(4.894,.692,7.817,1.351,1.14,.026,0x747e7e)
 for(let j=0;j<4;j++)c(4.866,.236+j*.139,7.922-j*.055,1.288,.084,.166,0xbcb4a6)
 c(4.884,2.374,7.921,1.546,.142,.619,blanco)
 for(const x of [4.153,4.885,5.597])c(x,1.029,8.47,.077,2.532,.079,metal)
 for(let j=0;j<9;j++){
  c(4.871,-.149+j*.293,8.454,1.516,.119,.083,marco)
  if(d.detalle)c(4.871,-.183+j*.293,8.498,1.506,.014,.021,0x827560)
 }
 c(4.879,2.286,8.449,1.613,.151,.125,marco)
 c(4.791,.803,8.557,.083,.205,.112,0x9a845e)
 c(6.841,1.435,8.495,1.105,1.027,.138,0x716854)
 c(6.843,1.433,8.572,1.002,.958,.081,0xd0c9ac)
 d.perfiles(6.843,1.435,8.661,1.043,.997,.041,5,false,metal)
 d.perfiles(6.843,1.435,8.668,1.043,.997,.04,3,true,metal)
 for(const s of [-1,1]){
  c(6.842+s*.542,1.432,8.638,.058,1.065,.073,marco)
  c(6.842,1.432+s*.526,8.638,1.123,.056,.074,marco)
 }
 if(d.detalle)for(let j=0;j<3;j++){
  const x=6.484+j*.354
  for(const s of [-1,1])for(const t of [-1,1])
   d.viga(x+s*.109,1.426,8.691,x,1.426+t*.209,8.691,.015,metal)
 }
 c(4.877,-.235,8.834,1.635,.538,1.139,0x625548)
 d.cieloRaso(5.577,2.424,8.945,3.991,.102,1.288,0xdbc9ad)
 c(5.578,2.522,8.986,4.259,.142,1.341,tabaco)
 // Los otros vanos y los laterales no aparecen en la toma nocturna.
 for(let k=0;k<5;k++){
  const y=1.501+k*3.12
  for(const x of [-5.953,-2.177,1.674])vano(x,y,10.911,2.46,1.379,3)
  if(k)vano(5.395,y,8.491,2.047,1.419,2)
  for(const z of [-7.514,-3.284,2.394,5.782]){
   vano(-7.551,y,z,1.649,1.237,2,-PI/2)
   vano(7.661,y,z,1.649,1.237,2,PI/2)
  }
  for(const x of [-5.115,-1.795,1.813,5.422])vano(x,y,-10.904,1.649,1.237,2,PI)
  c(-2.041,y+1.189,10.913,11.098,.063,.119,0xc8b697)
 }
 for(const x of [-7.434,-4.161,-.315,3.311])
  c(x,7.5,10.955,.207,15.101,.219,0xc1a98a)
 for(const x of [-7.135,-6.011,-4.881,-3.282,-2.159,-1.027,.541,1.695,2.834])
  d.perfiles(x,1.501,11.044,1.081,1.367,.035,5,false,marco)
 c(.022,15.176,-1.631,15.497,.17,18.794,blanco)
 c(-2.014,15.176,9.337,11.367,.17,3.664,blanco)
 c(5.619,15.176,8.198,4.213,.17,1.211,blanco)
 for(const [x,z,w] of [[-2.003,10.833,11.168],[5.612,8.485,4.169],[.02,-10.852,15.132]])
  c(x,15.416,z,w,.368,.138,crema)
 for(const [x,z,l] of [[-7.537,0,21.802],[7.591,-1.205,19.503],[3.502,9.666,2.391]])
  c(x,15.415,z,.137,.368,l,crema)
 // El plano de la vía queda 1,2 m por debajo de la base del lote.
 const piedra=[0x907961,0x7f6c59,0x947964,0x886e57]
 andador(4.869,10.482,1.963,2.733,.01,piedra)
 for(let k=0;k<5;k++)
  c(4.869,-.436-k*.151,12.093+k*.368,2.121,.596,.369,k%2?0x827261:0x8c7964)
 andador(4.869,17.093,2.161,6.794,-.747,piedra)
 for(let k=0;k<2;k++)c(4.869,-1.09-k*.116,20.689+k*.331,2.194,.365,.351,tabaco)
 for(const x of [3.869,5.857]){
  d.viga(x,.857,11.901,x,.115,13.677,.031,metal)
  for(const [y,z] of [[.416,11.904],[-.316,13.68]])c(x,y,z,.044,.929,.049,metal)
 }
 jardin(-2.028,11.72,10.918,-.049,1.097)
 jardin(1.874,18.842,3.293,-.555,1.194)
 jardin(6.889,15.301,1.467,-.409,6.119)
 d.orientar()
 d.arbol(...pc(-5.342,17.715),6.36,'copa')
}

// La cámara de la foto de Orsomarso mira desde la acera opuesta. Las
// caras en detalle se dibujan en la misma lámina que el rótulo del acceso.
function listones(g){
 g.fillStyle='#92533c';g.fillRect(0,0,1024,128)
 const tierras=['#b85e3d','#af6147','#a85b40','#b0674a','#a45439','#ad5939','#b96147','#b36442']
 for(let i=0;i<171;i++)for(let j=-1;j<=5;j++){
  const k=(i*17+(j+3)*11+i*i*(j+3))%tierras.length,y=j*25+(i%2)*12.5
  g.fillStyle=tierras[k]
  g.fillRect(i*6+.35,y+.24,5.54,24.18)
  g.fillStyle='#c3755241'
  g.fillRect(i*6+.5,y+.44,.64,23.53)
 }
}
function letrasOrsomarso(g){
 g.font='bold 102px Georgia,serif'
 g.textAlign='center';g.textBaseline='middle'
 g.fillStyle='#57392a';g.fillText('ORSOMARSO',513,70,978)
 g.fillStyle='#cba879';g.fillText('ORSOMARSO',512,64,978)
}

// Las hojas caen desde un nervio curvo. Se agrupan las seis copas
// de esta foto en una malla de bajo coste para el nivel cercano.
function plumas(T,palmas){
 const p=[],rgb=[],idx=[],tono=new T.Color()
 for(const [u,v,h,r] of palmas){
  const y=(v>20?-.429:1.013)+h
  for(let j=0;j<11;j++){
   const a=j*2.399+u,c=cos(a),s=sin(a),l=.98+.46*sin(j*5.46+v)
   const subida=.39+.236*sin(j*4+u),caida=.461+.301*cos(3*j)
   for(let k=0;k<10;k++){
    const t=(k+.5)*.1,x=u+r+l*t*c,z=v+l*t*s
    const base=y+subida*sin(t*2.874)-caida*t*t
    const f=.191*sin(t*2.7)+.034
    for(const lado of [-1,1]){
     tono.set([0x627845,0x426134,0x3d5a2d,0x738544][(k+j+(lado+1))%4])
     const o=p.length/3
     for(const [m,n] of [[-.067,0],[.084,0],[.226,.924],[.144,1]]){
      p.push(x+c*m*l-s*n*f*lado,base-n*f*1.386+m*(subida*2.874*cos(t*2.874)-2*caida*t),z+s*m*l+c*n*f*lado)
      rgb.push(tono.r,tono.g,tono.b)
     }
     idx.push(o,o+1,o+2,o,o+2,o+3)
     for(let j=0;j<12;j++){
      p.push(p[o*3+j]);rgb.push(rgb[o*3+j])
     }
     idx.push(o+4,o+6,o+5,o+4,o+7,o+6)
    }
   }
  }
 }
 const geometria=new T.BufferGeometry()
 geometria.setAttribute('position',new T.Float32BufferAttribute(p,3))
 geometria.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 geometria.setIndex(idx)
 geometria.computeVertexNormals()
 return {geometria,coloresPropios:true}
}

function frenteOrsomarso(d,c){
 const ladrillo=0xb36143,arcilla=0xa65239,coral=0xe1ceb2,piedra=0xbcae9d,
  grafito=0x322f30,bronce=0x57403a,sombra=0x282827,verde=0x58703b
 // El paño de ladrillo llega hasta detrás de los dos machones de coralina.
 const z=12.823
 c(0,7.902,12.776,13.192,14.25,.092,ladrillo)
 for(let k=0;k<9;k++)
  d.panel(0,1.5667+k*1.581,12.831,0,13.162,1.583,'riomar-orsomarso-arcilla',listones,true)
 for(const [x,w] of [[1.152,2.227],[5.527,1.953]]){
  d.caja(x,8.342,13.181,w,14.393,.79,0,coral,'lavado')
  c(x,15.465,13.203,w+.166,.17,.923,0x948879)
  c(x,15.565,13.205,w+.278,.065,1.007,0xb6aca2)
  if(d.detalle){
   for(let k=0;k<24;k++)c(x,1.504+k*.591,13.582,w,.009,.011,piedra)
   for(const s of [-1,1])c(x+s*w*.169,8.337,13.584,.012,14.086,.013,piedra)
  }
 }
 // La luz central sube un poco más que el ático de ladrillo de la izquierda.
 c(-3.284,15.092,12.827,6.62,.133,.362,0x8c8174)
 c(3.429,15.147,12.897,2.317,.121,.452,0x8c8174)
 function ventana(x,b,w,h,curva,color){
  const y=b+h/2
  if(curva){
   d.ventanaArco(x,y,z+.068,w+.116,h+.139,.134,arcilla)
   d.ventanaArco(x,y,z+.115,w,h,.105,grafito)
   d.ventanaArco(x,y,z+.162,w-.083,h-.082,.059,color)
   c(x,b+h*.626,z+.213,w-.036,.045,.05,grafito)
  }else{
   c(x,y,z+.073,w+.113,h+.092,.133,bronce)
   c(x,y,z+.151,w,h,.056,color)
  }
  c(x,b-.049,z+.14,w+.133,.089,.263,piedra)
  if(!d.detalle)return
  const n=w>1.6?3:2,r=curva ? .624 : 1
  for(let j=1;j<n;j++)c(x+w*(j/n-.5),b+h*r*.5,z+.215,.042,h*r,.062,grafito)
  if(b<3||curva&&n>2)d.perfiles(x,b+.391,z+.256,w,.779,.03,22,false,metal)
 }
 // Cinco hiladas, incluida la de la vivienda al lado de las escaleras.
 for(let k=0;k<5;k++){
  const y=1.975+2.612*k
  ventana(-1.421,y,1.978,k===4?1.579:1.511,k===4,
   [0x41433b,0x988373,0xb0a08f,0x484749,0x746760][k])
  for(const x of [2.819,3.934])
   ventana(x,y+.281,.846,k===4?1.021:1.176,k===4,
    [0x3a3a3a,0x605356,0x525055,0x877f7b,0x97918c][k])
  if(k===2||k===4){
   for(const x of [-5.139,-4.073])ventana(x,y+.328,.663,.937,true,k===2?0x586561:0x706661)
   c(-4.594,y+.194,13.028,1.937,.103,.29,0x877963)
  }
 }
 // Balcones alternos. Las esquinas del frente se recortan en diagonal.
 const tramos=[[-6.13,12.846,-5.318,14.006],[-5.318,14.006,-4.082,14.006],[-4.082,14.006,-3.269,12.846]]
 for(const y of [3.759,8.928]){
  c(-4.701,y+1.269,12.906,2.311,1.953,.116,sombra)
  c(-4.701,y+1.186,12.994,2.129,1.746,.098,0x374345)
  for(let j=0;j<3;j++)c(-4.701,y+2.204+.11*j,12.922,2.294-.267*j,.119,.23,bronce)
  c(-4.701,y+.17,13.362,1.345,.391,1.298,coral)
  for(const [x,v,u,r] of tramos){
   const a=atan2(v-r,u-x),w=Math.hypot(u-x,r-v),t=(x+u)*.5,f=(v+r)*.5
   c(t,y+.166,f,w+.037,.449,.136,coral,a)
   for(const h of [.433,1.209])c(t,y+h,f,w+.035,.059,.06,metal,a)
   const n=d.detalle?Math.round(w/.127):3
   for(let j=0;j<n;j++)c(x+(u-x)*j/n,y+.82,v+(r-v)*j/n,.033,.81,.031,grafito,a)
  }
  for(const s of [-1,1]){
   c(-4.701+s*.587,y+1.192,13.063,.052,1.716,.052,grafito)
   c(-4.701+s*1.423,y+.821,12.846,.081,.868,.049,metal)
   // Relleno escalonado de la losa detrás de la cara oblicua.
   for(let j=0;j<6;j++)c(-4.701+s*(.689+.128*j),y+.146,13.319-.095*j,.139,.349,1.04-.182*j,coral)
  }
 }
 // El acceso y el garaje están al extremo izquierdo, bajo el primer balcón.
 c(-4.994,2.526,12.928,3.196,2.548,.185,sombra)
 c(-4.89,2.418,13.051,1.834,2.161,.079,0x30312e)
 c(-4.901,2.426,13.112,.068,2.157,.062,bronce)
 c(-3.073,2.435,13.182,1.624,2.935,.632,ladrillo)
 d.panel(-3.241,3.293,13.508,0,1.281,.211,'riomar-orsomarso-letras',letrasOrsomarso)
 c(-4.984,3.708,13.554,3.133,.236,1.728,coral)
 for(const t of [13.407,14.237]){
  d.tronco(-6.277,2.448,t,.213,.192,2.123,coral)
  for(const h of [1.451,3.531])d.tronco(-6.277,h,t,.287,.28,.114,piedra)
 }
 // El descanso y diez contrahuellas absorben la diferencia con la acera.
 c(-4.543,.281,14.537,3.023,2.039,3.613,piedra)
 for(let j=0;j<10;j++){
  const v=16.533+.365*j,y=1.265-j*.163
  c(-4.52,y-.53,v,2.938,1.053,.367,0xdac9b5)
  c(-4.52,y-.022,v+.167,2.954,.056,.043,blanco)
 }
 c(-6.158,.344,16.242,.343,1.964,5.765,piedra)
 c(-6.161,1.356,16.222,.492,.087,5.802,coral)
 c(-6.163,.072,19.623,.353,1.457,1.363,piedra)
 c(-7.374,.352,14.779,2.071,1.811,.473,grafito)
 d.perfiles(-7.362,.292,15.038,2.045,1.844,.048,22,false,metal)
 c(-7.38,1.362,14.394,2.19,.226,1.332,coral)
 // Andén rojo, jardín alto y hileras de palmas del frente.
 c(-4.52,-.518,21.708,3.144,.295,3.123,0xb36950)
 c(.091,-.619,21.181,13.322,.317,1.209,0xbd7656)
 c(1.872,.104,16.662,9.811,1.662,6.031,0xcfae98)
 c(1.872,.949,19.686,9.912,.118,.191,coral)
 c(1.862,.967,16.546,9.722,.091,5.961,verde)
 if(d.detalle){
  for(let j=0;j<8;j++)c(-4.52,-.365,20.227+j*.396,3.146,.009,.022,coral)
  for(let j=0;j<8;j++)c(-6.039+j*.421,-.363,21.701,.017,.009,3.125,coral)
  for(let j=0;j<11;j++){
   const u=-2.581+.857*j
   d.mata(u,1.018,14.063,.592+.056*sin(j),j*3.151,0x495828)
   d.mata(u+.217,1.008,14.181,.419,j,0x718231)
  }
 }
 // Señal visible en la franja verde. El texto de la placa es ilegible.
 d.tronco(-1.188,.612,22.518,.027,.027,2.939,aluminio)
 c(-1.188,1.443,22.518,.484,.181,.036,blanco,.911)
 d.panel(-1.158,1.884,22.541,.911,.622,.622,'riomar-orsomarso-senal',g=>{
  g.save();g.scale(8,1)
  g.beginPath();g.arc(64,64,62,0,2*PI)
  g.fillStyle='#f4f1e7';g.fill()
  g.fillStyle='#1b2028';g.font='bold 85px sans-serif'
  g.fillText('P',38,94)
  g.beginPath();g.arc(64,64,53,0,2*PI)
  g.moveTo(26,26);g.lineTo(102,102)
  g.lineWidth=10;g.strokeStyle='#b42a28';g.stroke();g.restore()
 })
 // Palmeras propias de esta toma. Bases y alturas estimadas sobre el césped.
 const palmas=[[-.783,16.214,5.131,-.556],[.05,16.718,4.491,-.389],
    [2.378,16.614,5.488,.237],[4.18,17.218,4.819,-.61],[5.696,16.248,5.677,.283],[-1.077,22.285,3.415,-.217]]
 if(d.detalle)d.superficie(0,0,0,'Orsomarso · seis palmas',T=>plumas(T,palmas))
 for(const [u,v,h,r] of palmas){
  const bajo=v>20?-.429:1.013
  d.viga(u,bajo,v,u+r,bajo+h,v,.079,0x8b7b65)
  if(d.detalle)continue
  for(let j=0;j<5;j++){
   const a=2*PI*j/5+r
   const t=u+r+cos(a)*.81,m=v+sin(a)*.81
   d.viga(u+r,bajo+h,v,t,bajo+h+.331,m,.064,j%2?verde:0x415c32)
   d.viga(t,bajo+h+.331,m,t+cos(a)*.502,bajo+h-.714,m+sin(a)*.502,.11,j%2?0x4e682c:0x345730)
  }
 }
}

// Orsomarso. La cara larga del lado positivo de X se ve en segundo
// plano detrás del acceso de Dinamarca. Este costado mira a la calle 94.
const Xo=-2172.8,Zo=-1743.9,Ao=2.476,po=ubicar(Xo,Zo,Ao)
function orsomarso(d){
 d.orientar(Xo,Zo,Ao)
 const {c,vano}=fachada(d)
 const arena=0xe4d4b8,ocre=0xb77750,losa=0xd4bfad,vidrio=0x534d4c
 // Retranqueo en el costado de la pila de balcones.
 c(-.741,6.949,.057,11.693,16.167,25.371,arena)
 c(5.805,6.949,3.106,1.437,16.163,19.22,arena)
 c(5.812,6.949,-11.745,1.423,16.166,1.754,arena)
 c(5.803,.973,-8.695,1.439,4.067,4.41,arena)
 // Las losas enfatizan el giro del balcón. Los barrotes y los dos
 // tubos horizontales quedan por delante del ventanal lateral.
 function balcon(y){
  c(5.202,y+1.243,-8.662,.145,2.289,4.144,ocre)
  c(5.302,y+1.146,-8.741,.087,2.132,2.589,vidrio)
  for(const u of [-10.007,-9.176,-8.313,-7.455])c(5.377,y+1.14,u,.061,2.178,.067,metal)
  c(5.986,y,-8.684,1.846,.313,4.346,losa)
  c(6.928,y-.019,-8.684,.096,.322,4.326,blanco)
  for(const z of [-10.8,-6.571])c(6.05,y-.015,z,1.79,.33,.097,blanco)
  if(d.detalle){
   for(let j=0;j<8;j++){
    c(6.98,y-.044,-10.568+j*.516,.019,.089,.072,0xbead9b)
    c(6.98,y+.027,-10.456+j*.516,.019,.062,.127,0xcabbaa)
   }
   for(let j=0;j<=25;j++)c(6.882,y+.617,-10.71+j*.163,.032,.941,.027,metal)
  }
  for(const h of [.268,1.079]){
   c(6.883,y+h,-8.676,.059,.043,4.159,metal)
   for(const s of [-1,1])c(6.127,y+h,-8.676+s*2.038,1.549,.044,.058,metal)
  }
  for(const z of [-10.709,-8.684,-6.634]){
   c(6.876,y+.621,z,.057,.954,.054,metal)
   if(z===-8.684)continue
   for(let i=0;i<6;i++)c(5.601+i*.213,y+.625,z,.028,.948,.028,metal)
  }
 }
 for(let k=0;k<5;k++){
  const y=k*3.12
  if(k)balcon(y-.102)
  // Huecos del costado. Los que siguen hacia la carrera y la cara
  // opuesta se distribuyen por estimación.
  vano(6.563,y+1.589,-1.931,1.568,1.354,2,PI/2)
  vano(6.564,y+1.917,1.529,.898,.791,2,PI/2)
  vano(6.564,y+1.588,5.637,1.568,1.354,2,PI/2)
  vano(6.564,y+1.588,10.064,1.568,1.354,2,PI/2)
  for(let j=0;j<5;j++)vano(-6.626,y+1.577,-9.416+4.832*j,1.734,1.286,2,-PI/2)
  for(const x of [-4.383,-.438,3.834])vano(x,y+1.55,-12.659,2.044,1.268,2,PI)
 }
 frenteOrsomarso(d,c)
 // El cuerpo crema se conserva en las caras sin toma frontal.
 c(.011,15.114,.066,13.556,.206,25.719,blanco)
 c(5.981,15.131,-8.689,1.969,.212,4.433,blanco)
 c(.02,15.396,-12.592,13.238,.408,.154,arena)
 for(const s of [-1,1])c(6.553*s,15.396,-.313,.15,.408,24.459,arena)
 d.orientar()
}
const entrada=po(-4.19443,34.42)
function macizo(u,v,w,f){
 return [...po(u,v),...po(w,v),...po(w,f),...po(u,f)]
}
export const rioCostados=[
 {id:'riomar-carmen-adriana',n:'Edificio Carmen Adriana',dir:'Carrera 58 #94-79 · Altos de Riomar',
  ...toma(pc,2.663,25.554,1.288,9.257,-.291),pisosJuego:5,alturaJuego:15.6,
  ocultar:[[Xc,Zc]],dibujar:carmen,edificio:{x:Xc,z:Zc,h:15.6,ancho:15.43,encuadre:.582,nombre:'Edificio Carmen Adriana'},
  alcance:'Reja de entrada y ventana nocturna. Se conservan los cinco niveles del mapa. Posición del acceso y otras caras estimadas.',
  fuente:'https://www.waze.com/es-419/live-map/directions?from=place.w.186908782.1868956750.15743040'},
 {id:'riomar-orsomarso',n:'Edificio Orsomarso',dir:'Carrera 59 #91-161 · Altos de Riomar',
  ...toma(po,-4.738,30.341,-.462,12.853,-.314),pisosJuego:5,alturaJuego:15.6,
  ocultar:[[Xo,Zo]],dibujar:orsomarso,edificio:{x:Xo,z:Zo,h:15.6,ancho:13.3,encuadre:.576,nombre:'Edificio Orsomarso'},
  solidos:[macizo(-6.327,12.84,-3.013,19.96),macizo(-3.013,12.84,6.784,19.77),macizo(-8.45,14.278,-6.331,15.061)],
  alto:1.811,altosSolidos:[1.539,1.38,1.811],
  perspectivas:[{vista:'frente',nombre:'Escalera y balcones de la carrera 59',origen:[Xo,Zo],
   ojo:[entrada[0],1.001,entrada[1]],rumbo:.151773-Ao,inclinacion:-.20637,campo:52.961}],
  alcance:'Nombre, acceso, balcones alternos, arcos y jardín de la carrera 59 según foto. Costado de la 94 probable. Muro posterior, profundidad de las terrazas y cubierta por verificar.',
  fuente:'https://www-img-cc.s3.amazonaws.com/inmuebles/images/3556537/fc_176417162535_plana.jpeg'}
]
