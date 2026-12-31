// Villa Santos · la 49C al cruce de la 102.
// Contornos de © colaboradores de OpenStreetMap. Ver villaLote49C.md
// para las caras contrastadas desde el solar y la corrección de la 924.
import {cota} from './terreno.js'
const {sin,cos,hypot,atan2,PI}=Math
const P={
 82:[751884082,-3899.4,-1097.8,2.621585,3.33,
  [[-2.9085,-7.0923],[-2.9583,7.1097],[2.9085,7.0923],[2.9086,-7.1965]]],
 924:[751899924,-4035.6,-1166.3,2.639577,6,
  [[5.2946,13.1783],[5.312,-13.1827],[-5.1588,-13.1388],[-5.1762,13.2222]]],
 943:[751899943,-3975.4,-1124.8,2.640731,6,
  [[9.9094,-1.8905],[5.1209,-1.8912],[5.1401,-4.9799],[-4.6604,-4.973],[-4.6796,-1.8844],[-9.9151,-1.8685],[-9.9222,3.9496],[-5.4052,3.8709],[-5.4513,5.0362],[-1.4689,5.0222],[-1.5105,3.9049],[0.9078,3.9492],[0.9014,4.9787],[5.1553,5.0441],[5.1137,3.9268],[9.9022,3.9276]]],
 944:[751899944,-3974,-1140.1,2.635693,3.33,
  [[4.407,-5.871],[-4.3638,-5.8135],[-4.407,5.871],[4.3638,5.8135]]],
 950:[751899950,-3947.6,-1178.3,-0.442773,6.24,
  [[-7.1917,12.3746],[7.1254,12.2262],[7.1488,-12.4649],[-7.1207,-12.4497]]],
 951:[751899951,-3961.6,-1185.6,-0.442785,6.24,
  [[4.6142,12.5315],[4.6467,-12.6067],[-4.6571,-12.6219],[-4.6467,12.6067]]],
 955:[751899955,-4027.2,-1218.5,-0.442844,6.24,
  [[6.5961,7.6073],[6.646,-7.6897],[1.3234,-7.7109],[1.3487,-4.624],[-6.6137,-4.6107],[-6.646,7.6897]]],
 62:[751918062,-3923.5,-1164.9,-0.447464,6,
  [[6.7102,13.7504],[6.7514,-13.6667],[3.1272,-13.5912],[3.1306,-8.2686],[-6.7537,-8.2944],[-6.7081,13.7569]]],
 89:[751884089,-3794.6,-1075.9,3.176666,6,
  [[-9.957,-9.9553],[-9.9553,9.957],[10.057,9.9588],[10.0552,-9.9535]]],
 506:[751892506,-3760.9,-1082.2,3.038823,6.24,
  [[5.6758,-8.3262],[-5.578,-8.2714],[-5.5866,8.2165],[5.6775,8.2611]]]
}
// La huella original se mete en la calzada. Se desplaza solo el frente.
for(const i of [0,3])P[924][5][i][1]-=3
const cal=0xf4f1e9,arena=0xe3d4bd,hueso=0xeae6d9,perla=0xdcded9,hierro=0x414b4f,
 gris=0xbdbab1,vidrio=0x5c8085,humo=0x446469,roble=0x865939,teja=0xb9684d
const mundo=([,x,z,a],s,t)=>[x+cos(a)*s+sin(a)*t,z-sin(a)*s+cos(a)*t]

function volumen(d,id,q,h,c){
 d.superficie(0,-1.12,0,id+' · planta',T=>{
  const p=new T.Shape()
  for(const [j,[u,v]] of q[5].entries())p[j?'lineTo':'moveTo'](u,-v)
  p.closePath()
  const geometria=new T.ExtrudeGeometry(p,{depth:h+1.12,bevelEnabled:false})
  geometria.rotateX(-PI/2)
  return {geometria}
 },c)
}

// Coordenadas de alzado. El ancho útil y el encuentro con el suelo
// se calculan para cada tramo por separado, incluidos los entrantes.
function lado(d,q,i){
 const p=q[5],[u,v]=p[i],[m,n]=p[(i+1)%p.length]
 const a=atan2(v-n,m-u),C=cos(a),S=sin(a),w=hypot(m-u,n-v)
 const donde=(x,z)=>[(u+m)*.5+x*C+z*S,(v+n)*.5-x*S+z*C]
 const suelo=(x,z)=>cota(...mundo(q,...donde(x,z)))-cota(q[1],q[2])
 function b(x,y,z,l,h,f,c,t){
  const [r,s]=donde(x,z)
  d.caja(r,y,s,l,h,f,a,c,t)
 }
 function ventana(x,y,l,h,c=vidrio,z=0){
  b(x,y,z+.036,l+.134,h+.158,.115,cal)
  b(x,y,z+.115,l,h,.055,c)
  if(!d.detalle)return
  b(x,y,z+.16,.053,h,.049,perla)
  b(x,y+h*.27,z+.162,l,.047,.052,perla)
  b(x,y-h*.5-.071,z+.107,l+.218,.086,.278,gris)
 }
 function puerta(x,l,c,garaje=false){
  const r=suelo(x,.826)+.091,h=garaje?2.205:2.167
  b(x,r+h*.5,.042,l+.123,h+.163,.125,hierro)
  b(x,r+h*.5,.125,l,h,.072,c)
  const t=r+h+.147,f=q[0]===751899944?.656:1
  b(x,t,.413*f,l+.277,.148,.909*f,cal)
  b(x,r-.19,.336*f,l+.122,.388,.787*f,gris)
  if(d.detalle){
   if(garaje){
    for(let j=1;j<6;j++)b(x,r+h*j/6,.169,l,.023,.022,gris)
   }else{
    for(const s of [-.36,.36])b(x+l*s,r+h*.5,.177,.035,h-.064,.041,roble)
    b(x+.29*l,r+1.137,.22,.029,.47,.06,perla)
   }
  }
 }
 function jardin(x,l,z=.81){
  const y=suelo(x,z)
  b(x,y-.023,z,l,.613,.83,gris)
  b(x,y+.29,z,l+.074,.058,.88,cal)
  b(x,y+.321,z,l-.095,.044,.679,0x7c593e)
  const m=Math.max(2,Math.round(l/.596))
  for(let j=0;j<m;j++){
   const u=x+l*((j+.5)/m-.5),[r,s]=donde(u,z)
   d.mata(r,y+.314,s,.528+.126*Math.abs(sin(j*3.61)),a+j*.73,j%2?0x657d3c:0x477644)
  }
 }
 function balcon(x,y,l,f=.671){
  b(x,y,.45*f,l,.159,f*1.115,cal)
  b(x,y+1.053,f,l,.057,.065,hierro)
  b(x,y+.167,f,l,.056,.066,hierro)
  for(const s of [-1,1]){
   b(x+s*(l*.5-.043),y+.576,f,.067,1.047,.079,hierro)
   b(x+s*(l*.5-.043),y+1.054,f*.5,.061,.049,f,hierro)
  }
  if(d.detalle){
   const [r,t]=donde(x,f)
   d.verja(r,y+.598,t,l-.076,.894,.041,a,hierro)
  }
 }
 return {w,b,ventana,puerta,jardin,balcon}
}

function fondo(d,q,frentes,medianeras=[]){
 const h=q[0]===751899943?5.73:q[4]
 for(let j=0;j<q[5].length;j++){
  if(medianeras.includes(j)||frentes.includes(j))continue
  const {w,b,ventana}=lado(d,q,j)
  if(w<1.28)continue
  b(0,h-.138,.005,w-.106,.165,.145,cal)
  if(w<2.91)continue
  b(0,-.221,.012,w-.112,1.174,.075,gris)
  const n=Math.max(1,Math.round(w/4.39))
  for(let i=0;i<n;i++)for(let f=0;f<Math.round(h/3.12);f++){
   const x=w*((i+.5)/n-.5)
   ventana(x,1.869+f*3,Math.min(1.835,.36*w/n),1.205,(i+f+j)%3?vidrio:humo)
  }
 }
}


// Placa CL/sector KR 49C 102-64. Los sólidos dejan libre la abertura
// y no absorben las dos plantas vecinas en la misma dirección.
const lote=[null,-3944.8,-1156,-.443]
const sitio=(u,v)=>mundo(lote,u,v)
const origen=sitio(0,0),ojo=sitio(-.58,3.04)
const muro=[
 [-5.107,-2.26,-5.876,-5.632,2.724],
 [-2.26,-1.884,-5.948,-5.553,2.786],
 [1.258,1.648,-5.948,-5.553,2.656],
 [1.648,8.607,-5.876,-5.632,2.588],
 [-5.114,-4.887,-6.46,-5.797,2.726],
 [-4.837,8.491,-33.41,-33.12,3.588]
]
const rect=([l,r,a,b])=>[...sitio(l,a),...sitio(r,a),...sitio(r,b),...sitio(l,b)]

function solar(d){
 d.orientar(...origen,lote[3])
 const cemento=0xa5a6a1,junta=0xb39583,oscuro=0x8c4538
 const b=(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
 for(const [i,[l,r,a,v,y]] of muro.entries()){
  const x=(l+r)/2,z=(a+v)/2,w=r-l
  if(i===0||i===3){
   b(x,(y-.685)*.5,z,w,y+.315,v-a,0xad5843)
   b(x,y-.088,z,w,.176,v-a+.047,cemento)
   if(!d.detalle)continue
   const n=Math.round(w/.634)
   for(let j=0;j<8;j++){
    const t=y-.182-j*.321
    b(x,t,v,w,.019,.023,junta)
    for(let h=0;h<=n;h++){
     const u=l+w*(h+.5*(j%2))/n
     if(u>r-.028||u<l+.028)continue
     b(u,t-.161,v,.016,.309,.025,junta)
     if((j+3*h)%7===0&&u-w/n>l-.008)b(u-w/n*.5,t-.162,v,w/n-.032,.282,.013,oscuro)
    }
   }
  }else{
   b(x,(y-.508)*.5,z,w,y+.508,v-a,i===5?0x858984:cemento)
   if(i===5&&d.detalle){
    for(let j=0;j<9;j++){
     const t=y-.044-j*.331
     b(x,t,v,w,.017,.021,0xa1a098)
     for(let k=0;k<17;k++)b(l+(k+.42+.471*(j%2))*w/17,t-.163,v,.014,.307,.02,0xa1a098)
    }
   }
  }
 }
 // Señal circular de prohibición a la izquierda de la entrada.
 const x=-3.321,y=2.920,v=-5.087,rojo=0xa43b41
 b(x,1.328,v,.069,3.336,.072,0xb7bfbb)
 d.redondo(x,y,v+.068,.354,.354,.047,rojo)
 d.redondo(x,y,v+.091,.291,.291,.041,cal)
 if(d.detalle){
  b(x-.09,y,v+.145,.046,.39,.024,hierro)
  b(x+.004,y+.171,v+.145,.207,.053,.024,hierro)
  b(x+.004,y+.012,v+.145,.207,.048,.024,hierro)
  b(x+.09,y+.088,v+.145,.049,.165,.026,hierro)
  d.viga(x-.008,y,v+.146,x+.132,y-.174,v+.146,.032,hierro)
  d.viga(x-.229,y-.226,v+.193,x+.233,y+.231,v+.193,.035,rojo)
  for(let j=0;j<37;j++){
   const u=1.76+5.727*sin(j*22.519),z=-8.447-j*.636
   const h=cota(...sitio(u,z))-cota(...origen)
   d.mata(u,h-.032,z,.284+.319*Math.abs(sin(j*17)),j*.817,j%2?0x7a803e:0x626d37)
  }
 }
 d.orientar()
}

function fichaLote(){
 return {solidos:muro.map(rect),altosSolidos:muro.map(t=>t[4]),alto:3.588}
}

// A la izquierda se distingue la pared en blanco. A la derecha, una
// banda clara de ventanas altas. Las fachadas de calle se estiman.
function medianeras(d,q,i,k){
 const {ventana,b,puerta,jardin,balcon,w}=lado(d,q,i)
 const s=k===950?-1:1
 puerta(4.318*s,3.647,0x8d7a68,true)
 puerta(.896*s,1.389,roble)
 ventana(-3.485*s,1.524,4.181,1.509,humo)
 ventana(-3.461*s,4.609,4.282,1.727)
 ventana(.918*s,4.609,2.314,1.727)
 ventana(4.468*s,4.609,2.672,1.727,humo)
 b(0,q[4]-.156,.225,w-.146,.182,.546,cal)
 if(k===950)balcon(-2.082,3.127,7.67,.67)
 else balcon(4.045,3.08,4.469,.655)
 jardin(-3.365*s,5.389)
 const med=lado(d,q,k===950?1:4)
 med.b(0,q[4]-.123,.03,med.w-.074,.182,.132,cal)
 if(k===62){
  for(const x of [-7.807,-4.541,-1.275,1.991,5.257,8.523]){
   med.ventana(x,5.042,1.874,1.134,0x728283)
  }
 }
}

// Dos depósitos visibles tras la corredera del tercero de Bio Banús.
// Atribución probable. Mantener el cuerpo del edificio en dos niveles.
function cubierta943(d){
 const lamina=0xbeb9ac,pliegue=0xd8d5cb
 const b=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
 d.tejado(0,5.729,1.002,19.806,.471,5.836,lamina,true)
 d.tejado(.16,5.729,-3.437,9.796,.177,3.122,lamina,true)
 for(const u of [-3.456,3.016])b(u,5.796,4.37,3.921,.143,1.199,gris)
 b(-.25,5.903,-3.246,2.966,.087,1.486,cal)
 for(const u of [-.875,.374]){
  d.tronco(u,6.432,-3.251,.449,.449,.965,0x2b83ad)
  d.tronco(u,6.921,-3.251,.462,.462,.064,0x4f9ec1)
  d.tronco(u,6.966,-3.251,.357,.357,.058,0x5ca3bf)
  if(d.detalle)for(const h of [6.001,6.297,6.577,6.826])d.tronco(u,h,-3.251,.465,.465,.034,0x589fbc)
 }
 if(!d.detalle)return
 for(let i=0;i<70;i++){
  const x=-9.783+i*.2834
  d.viga(x,5.742,-1.904,x,6.213,.995,.023,pliegue)
  d.viga(x,6.213,.995,x,5.742,3.886,.023,pliegue)
  if(x>-4.641&&x<5.009)d.viga(x,5.744,-4.981,x,5.917,-3.442,.022,pliegue)
 }
 b(-.217,6.09,-3.758,1.97,.046,.052,perla)
 b(-.253,6.355,-3.825,.048,1.035,.057,cal)
}

function pieza943(d,q){
 cubierta943(d)
 for(const [i,s] of [[6,-1],[14,1]]){
  const {b,ventana}=lado(d,q,i)
  ventana(0,1.773,2.759,1.303)
  ventana(0,4.428,2.686,1.44,humo)
  b(s*1.874,3.163,.064,.31,5.313,.191,cal)
 }
 for(const i of [8,12]){
  const {w,ventana,balcon}=lado(d,q,i)
  ventana(0,1.702,2.844,1.421,humo)
  ventana(0,4.418,2.884,1.707)
  balcon(0,3.099,w-.143,.689)
 }
 const {puerta,ventana}=lado(d,q,10)
 puerta(0,1.458,roble)
 ventana(0,4.627,1.579,1.251,humo)
}

function bajo(d,q,i,k){
 const {b,puerta,ventana,w}=lado(d,q,i)
 const s=k===82?-.836:1
 puerta(2.097*s,1.177,roble)
 ventana(-1.361*s,1.76,k===82?2.374:3.974,1.323,humo)
 b(0,3.201,.118,w-.101,.169,.375,cal)
 if(k===82){
  const retorno=lado(d,q,0)
  for(const x of [-5.017,-1.724,1.692,5.028])retorno.ventana(x,1.684,2.019,1.361)
  retorno.b(0,3.201,.132,14.121,.169,.387,cal)
 }
}

function casa(d,q,i,k){
 const {w,puerta,ventana,b,jardin,balcon}=lado(d,q,i)
 b(0,q[4]-.133,.17,w-.101,.184,.43,cal)
 if(k===89){
  b(.049,3.102,.019,3.582,5.491,.16,arena)
  puerta(.049,1.74,roble)
  puerta(-6.601,4.573,0x8b8177,true)
  ventana(-2.797,1.526,1.733,1.404)
  ventana(-5.847,4.469,5.857,1.764,humo)
  balcon(-5.618,3.093,7.434,.962)
  ventana(.038,4.464,2.149,1.691,humo,.098)
  for(const u of [3.307,5.838,8.369]){
   ventana(u,1.421,1.731,1.582,humo)
   ventana(u,4.473,1.731,1.582)
  }
  jardin(5.717,7.039)
 }else if(k===955){
  puerta(3.91,3.817,0x96867b,true)
  puerta(.366,1.322,roble)
  ventana(-3.577,1.545,3.461,1.593)
  for(const x of [-4.494,-1.204,1.758,4.738])ventana(x,4.54,2.15,1.473,humo)
  balcon(-2.76,3.09,6.448,.747)
  jardin(-3.668,4.492)
 }else{
  const s=k===951?-1:1
  puerta(-.343*s,1.176,k===924?hierro:roble)
  puerta(-2.826*s,2.923,k===506?0x866757:0x79756c,true)
  ventana(2.289*s,1.629,2.802,1.348)
  ventana(-2.102*s,4.417,3.159,1.681,humo)
  ventana(2.351*s,4.437,2.687,1.685)
  if(k===924){
   b(0,3.221,.169,10.079,.196,.416,cal)
  }else{
   balcon(2.074*s,3.005,4.486,.677)
   jardin(2.143*s,3.466)
  }
 }
}

const ficha='https://www.ciencuadras.com/inmueble/lote-en-venta-en-villa-santos-barranquilla-3194171'
function modelo(k,id,n,dir,c,i,x0,z0,alcance){
 const q=P[k],[osm,X,Z,A,h]=q
 const [x,z]=mundo(q,x0,z0)
 const [r,l]=mundo(q,x0*.39-2.26,z0-1.117)
 const [a,b]=mundo(q,-.773,.317)
 const ojos=h+13.903
 const vistas=[{vista:'planta',nombre:'Cubierta y retiros',origen:[X,Z],ojo:[r,ojos,l],
  rumbo:atan2(a-r,l-b),inclinacion:atan2(ojos-h*.76,hypot(a-r,l-b)),campo:61}]
 if(k===62){
  vistas.push({vista:'solar',nombre:'Solar del 102-64',origen,ojo:[ojo[0],57.52-cota(...origen),ojo[1]],
   rumbo:.028-lote[3],inclinacion:.016,campo:30})
 }
 if(k===950){
  const [a,b]=sitio(3.418,2.867),[u,v]=sitio(-5.17,-21.542)
  vistas.push({vista:'costado',nombre:'Medianera desde el solar',origen,ojo:[a,6.815,b],
   rumbo:atan2(u-a,b-v),inclinacion:.145,campo:44})
 }
 return {id,n,dir,fuente:k===943?'https://co.inmuebles.eu.org/propiedad/1664423-apartamento-en-arriendo-en-villa-santos-barranquilla':k===950||k===62?ficha:'https://www.openstreetmap.org/way/'+osm,
  alcance:alcance||'Planta y dirección del frente según el mapa. Acceso, vanos, colores y cubierta pendientes de contraste.',
  x,z,a:atan2(X-x,z-Z)-(k===950||k===62?.079:0),elevacion:-atan2(h*.4-1.626,hypot(x-X,z-Z)),radio:125,
  ocultar:[[X,Z]],alturaJuego:h,pisosJuego:Math.round(h/3.12),perspectivas:vistas,
  ...(k===62?fichaLote():{}),
  ...(k===924?{huella:q[5].flatMap(([u,v])=>mundo(q,u,v))}:{}),
  dibujar(d){
   d.orientar(X,Z,A)
   volumen(d,id,q,k===943?5.73:h,c)
   fondo(d,q,k===943?[6,8,10,12,14]:k===82?[0,1]:[i],
    k===950?[1]:k===62?[4]:k===924?[0]:[])
   if(k===950||k===62)medianeras(d,q,i,k)
   else if(k===943)pieza943(d,q)
   else if(k===82||k===944)bajo(d,q,i,k)
   else casa(d,q,i,k)
   d.orientar()
   if(k===62)solar(d)
  }}
}

const curva='Carrera 49C entre las calles 100 y 102'
const c102='Carrera 49C a partir de la calle 102'
export const villaLote49C=[
 modelo(82,'villa-esquina-baja-102','Esquina baja de la calle 102','Carrera 49C con calle 102',hueso,1,-4.052,8.684),
 modelo(924,'villa-retiro-155','Frente de la 49C hacia María Isabel','Carrera 49C cerca del 102-155',arena,3,-2.437,20.164,
  'El frente se retrasa tres metros respecto de la huella que invade la calzada. Altura y alzado estimados.'),
 modelo(943,'villa-dos-salientes','Casa con dos salientes',c102,perla,10,-6.308,13.51,'Dos tanques y lámina vistos desde Bio Banús. Cubierta probable. No se ve el frente de la casa.'),
 modelo(944,'villa-pabellon-49c','Pabellón junto al bulevar',c102,cal,2,.354,14.728),
 modelo(950,'villa-costado-84','Medianera blanca del 102-64','Carrera 49C cerca del 102-84',0xf6f6f2,0,-3.476,20.318,
  'Pared blanca probable al lado izquierdo de la foto del solar. Dos niveles cartográficos. Frente de calle, vanos y cubierta estimados.'),
 modelo(951,'villa-casa-profunda-49c','Casa profunda de la 49C',c102,hueso,3,2.114,20.579),
 modelo(955,'villa-casa-l-154','Retiro junto a Santa Teresita','Carrera 49C cerca del 102-154',perla,5,-3.843,18.63),
 modelo(62,'villa-solar-64','Casa y solar del bulevar','Carrera 49C entre el 102-54 y el 102-64',cal,5,2.792,20.634,
  'Foto del 102-64. Cierre de ladrillo, postes de concreto, señal y muro del fondo. Atribución parcial del paño claro derecho. Acceso a la casa estimado.'),
 modelo(89,'villa-ancha-cassandra','Frente ancho junto a Cassandra',curva,hueso,1,2.283,15.152),
 modelo(506,'villa-casa-curva-100','Casa del tramo curvo',curva,cal,2,1.518,11.809)
]
