import {reflejarSala} from './reflejoSala.js'
import {medirAleros,medirJambas} from './aleros.js'
// Instancias por celda y una única lámina de texto para todos los letreros cercanos.
import {brilloPavimento,acabadoArcilla,acabadoGranito,acabadoPulido,acabadoTransparente,acabadoLocal,acabadoPiscina,acabadoMarquesina} from './vidrios.js'
import * as T from '../three.module.min.js'
import {cota,cabeceoVial,peralte} from './terreno.js'
import {crearVehiculo} from './vehiculos.js'
const {sin,cos,PI,min,max,hypot}=Math
const color=new T.Color(),arriba=new T.Vector3(0,1,0)
const material=new T.MeshLambertMaterial({flatShading:true})
const arcillaExterior=acabadoArcilla(new T.MeshLambertMaterial({color:0xb8553c}))
const granitoExpuesto=acabadoGranito(new T.MeshLambertMaterial({color:0xd9d6c9}))
const pulido=acabadoPulido(new T.MeshLambertMaterial({color:0xd9ceba}))
const pulidoCorredera=acabadoPulido(new T.MeshLambertMaterial({color:0xe3ded3}),false,'corredera')
const pulidoDoble=acabadoPulido(new T.MeshLambertMaterial({color:0xd6c8b0}),false,'doble')
const pulidoReticula=acabadoPulido(new T.MeshLambertMaterial({color:0xe3dfd2}),false,true)
const pulidoSala=reflejarSala(acabadoPulido(new T.MeshLambertMaterial({color:0xdad7d0})))
const pulidoTerrazo=acabadoPulido(new T.MeshLambertMaterial({color:0xe6d6be}),true)
// Los paños de planta irregular tienen una arista por cada lado de la
// extrusión. Guardar el largo real y el apoyo de sus dos esquinas. Así
// el zócalo sigue el desnivel del andén sin repetir una textura por triángulo.
function vestirContorno(g,x,y,z,c,s,ladrillo=false){
 const opciones=g.parameters?.options
 if(g.type!=='ExtrudeGeometry'||opciones?.bevelEnabled!==false||
   !(opciones.depth>2.25)||(opciones.steps??1)!==1||g.index)return false
 const {position:p,normal:n}=g.attributes
 if(!p.count||p.count%3||!n||p.count>1800)return false
 g.computeBoundingBox()
 const {min:l,max:r}=g.boundingBox,w=r.x-l.x,f=r.z-l.z,h=r.y-l.y
 if(Math.abs(h-opciones.depth)>.003||min(w,f)<2.2)return false
 const a=new Float32Array(p.count*4),apoyos=new Map()
 // Los dos triángulos de cada pared comparten los extremos en planta.
 // Para cada vértice guardamos sus vecinos, sin depender de la orientación
 // del anillo, de la diagonal de la cara o del orden de las paredes.
 const adyacentes=new Map(),caras=[]
 function enlazar(u,v){
  if(!adyacentes.has(u.key))adyacentes.set(u.key,new Map())
  adyacentes.get(u.key).set(v.key,v)
 }
 for(let i=0;i<p.count;i+=3){
  const nx=n.getX(i),nz=n.getZ(i),ny=n.getY(i)
  if(Math.abs(ny)>.999){
   for(let j=i;j<i+3;j++){
    a[4*j]=(l.x+r.x)*.5;a[4*j+1]=(l.z+r.z)*.5
    a[4*j+2]=w;a[4*j+3]=f
   }
   continue
  }
  if(Math.abs(ny)>.001||nx*nx+nz*nz<.999)return false
  let iz=Infinity,de=-Infinity
  for(let j=i;j<i+3;j++){
   const u=p.getX(j)*nz-p.getZ(j)*nx
   iz=min(iz,u);de=max(de,u)
  }
  if(de-iz<.001)return false
  let ini,fin
  for(let j=i;j<i+3;j++){
   const u=p.getX(j),v=p.getZ(j),punto={u,v,key:u+','+v}
   if(u*nz-v*nx<(iz+de)*.5)ini=punto
   else fin=punto
  }
  enlazar(ini,fin)
  enlazar(fin,ini)
  caras.push({i,ini,fin,nx,nz})
  for(let j=i;j<i+3;j++){
   const u=p.getX(j),v=p.getZ(j),id=u+','+v
   if(!apoyos.has(id))apoyos.set(id,cota(x+c*u+s*v,z-s*u+c*v)-y)
   a[j*4]=u*nz-v*nx-(iz+de)*.5
   a[j*4+1]=de-iz;a[j*4+2]=r.y;a[j*4+3]=apoyos.get(id)
  }
 }
 // Solo un retorno que sobresale hacia el observador tapa el cielo.
 // Longitudes de los dos retornos en metros, sin nuevas llamadas de dibujo.
 const esquina=new Float32Array(p.count*3)
 for(const {i,ini,fin,nx,nz} of caras){
  function vuelo(t,otro){
   let l=0
   for(const vecino of adyacentes.get(t.key).values()){
    if(vecino.key===otro.key)continue
    const x=vecino.u-t.u,z=vecino.v-t.v
    const alto=x*nx+z*nz
    if(alto>.015)l=max(l,min(5,alto)*alto/max(.001,hypot(x,z)))
   }
   return l
  }
  const iz=vuelo(ini,fin),de=vuelo(fin,ini)
  for(let j=i;j<i+3;j++){
   esquina[j*3]=iz
   esquina[j*3+1]=de
   esquina[j*3+2]=ladrillo?1:0
  }
 }
 g.setAttribute('retornoQV',new T.BufferAttribute(esquina,3))
 g.setAttribute('panoQV',new T.BufferAttribute(a,4))
 return true
}
const contornoCerca=acabadoLocal(new T.MeshLambertMaterial({flatShading:true,vertexColors:true}))
contornoCerca.defines={CONTORNO_QV:1}
contornoCerca.customProgramCacheKey=()=>'patio-contorno-2'
const macizo=new T.MeshLambertMaterial({flatShading:true,vertexColors:true})
// Setos recortados del separador. Se comparte el material e iluminan las
// hojas hacia la copa, con variación por planta de la misma especie.
const vidrioClaro=acabadoTransparente(new T.MeshLambertMaterial({transparent:true,opacity:.32,depthWrite:false}))
const seto=new T.MeshLambertMaterial()
seto.customProgramCacheKey=()=>'hoja-bulevar'
seto.onBeforeCompile=s=>{
 const vars='varying vec3 hojaP; varying float alturaHoja;\n'
 s.vertexShader=vars+s.vertexShader.replace('#include <begin_vertex>',`
  #include <begin_vertex>
  vec3 posPlanta=instanceMatrix[3].xyz;
  float brote=sin(dot(floor(position*18.),vec3(7.4,5.8,1.3))+posPlanta.x*2.);
  transformed*=1.+brote*.085;
  hojaP=(instanceMatrix*vec4(transformed,1.)).xyz;
  alturaHoja=position.y;
 `)
 s.fragmentShader=vars+`
  float semillaHoja(vec3 p){
   vec3 q=fract(p*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);
  }
 `+s.fragmentShader.replace('#include <color_fragment>',`
  #include <color_fragment>
  float grado=1.-smoothstep(.025,.14,length(fwidth(hojaP)));
  vec3 eje=hojaP*vec3(29.,39.,29.);
  float grupo=semillaHoja(floor(hojaP*7.4));
  float mota=semillaHoja(floor(eje));
  float brillo=mix(.89, .36+.88*mota+.52*grupo,grado);
  diffuseColor.rgb*=brillo*(.84+.41*alturaHoja);
  diffuseColor.rgb+=vec3(.12,.104,.022)*step(.88,mota)*grado;
 `)
}
const marquesina=acabadoMarquesina(new T.MeshLambertMaterial({flatShading:true}))
const superficies=acabadoLocal(new T.MeshLambertMaterial({flatShading:true}))
// Cubierta con cuatro faldones. La cumbrera sigue el eje largo local X.
// Un paño de arco rebajado sirve tanto de marco como de vidrio interior.
function cubierta(){
 const a=[-.5,0,-.5],b=[.5,0,-.5],c=[.5,0,.5],d=[-.5,0,.5]
 const e=[-.17,1,0],f=[.17,1,0]
 const puntos=[a,e,b,e,f,b,b,f,c,c,f,d,d,f,e,d,e,a,a,b,c,a,c,d]
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(puntos.flat(),3))
 geo.computeVertexNormals()
 return geo
}
// Dos faldones planos y dos hastiales. La cumbrera recorre el eje X
// completo y la cara inferior cierra el vuelo de los aleros.
function dosAguas(){
 const a=[-.5,0,-.5],b=[.5,0,-.5],c=[.5,0,.5],d=[-.5,0,.5]
 const e=[-.5,1,0],f=[.5,1,0]
 const puntos=[a,e,b,e,f,b,b,f,c,c,f,d,d,f,e,d,e,a,a,b,c,a,c,d]
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(puntos.flat(),3))
 geo.computeVertexNormals()
 return geo
}
function arco(){
 const s=new T.Shape()
 s.moveTo(-.5,-.5);s.lineTo(.5,-.5);s.lineTo(.5,.341)
 s.quadraticCurveTo(0,.659,-.5,.341);s.closePath()
 return new T.ExtrudeGeometry(s,{depth:1,curveSegments:9,bevelEnabled:false}).translate(0,0,-.5)
}
const teja=new T.MeshLambertMaterial({flatShading:true})
teja.customProgramCacheKey=()=>'teja-curva-v4'
teja.onBeforeCompile=s=>{
 const vars='varying vec3 tejaP; varying vec3 tejaN; varying vec2 tejaRampa;\n'
 s.vertexShader=vars+s.vertexShader.replace('#include <project_vertex>',`
  #include <project_vertex>
  // Las medidas siguen la pendiente en metros. El escalado de cada
  // vivienda cambia la normal de los faldones, incluso en un mismo lote.
  mat3 ejesT=mat3(instanceMatrix);
  tejaP=ejesT*transformed;
  vec3 escalasT=vec3(length(ejesT[0]),length(ejesT[1]),length(ejesT[2]));
  vec3 normalT=normal/max(escalasT,vec3(.0001));
  float senoT=length(normalT.xz)/max(length(normalT),.00001);
  tejaN=ejesT*vec3(normal.x,0.,normal.z);
  tejaN/=max(.00001,length(tejaN));
  tejaN.y=step(.025,normal.y);
  tejaRampa=vec2(tejaP.y,escalasT.y-tejaP.y)/max(.004,senoT);
 `)
 s.fragmentShader=vars+s.fragmentShader.replace('#include <color_fragment>',`
  #include <color_fragment>
  vec2 tc=vec2(dot(tejaP.xz,vec2(tejaN.z,-tejaN.x))/.184,-tejaRampa.x/.364);
  float detalleT=tejaN.y*(1.-smoothstep(.23,.91,max(fwidth(tc.x),fwidth(tc.y))));
  float relieveT=tejaN.y*(1.-smoothstep(.12,.58,max(fwidth(tc.x),fwidth(tc.y))));
  float polvo=fract(sin(dot(floor(tc),vec2(127.1,311.7)))*43758.5453);
  float faseT=tc.x*6.283185-.69;
  float lomo=cos(faseT);
  float junta=smoothstep(.0,.117,fract(tc.y));
  float tramo=dot(tejaP.xz,vec2(tejaN.z,-tejaN.x));
  float mancha=sin(tramo*1.3+sin(tc.y*.47))*sin(tc.y*.35+tramo*.49);
  float contraste=(.90+.21*polvo+.081*lomo)*(.73+.27*junta);
  // Caballete redondeado con juntas transversales y labio junto al canal.
  float difT=min(.31,.006+.62*fwidth(tejaRampa.y));
  float tapaT=(1.-smoothstep(.104-difT,.104+difT,tejaRampa.y))*relieveT;
  float fisuraT=smoothstep(.004,.055,abs(fract(tramo/.398+.5)-.5));
  float bordeT=1.-smoothstep(.035,.215,tejaRampa.x);
  contraste=mix(contraste,1.107-.25*(1.-fisuraT),tapaT);
  contraste*=1.-bordeT*(.087+.129*polvo);
  diffuseColor.rgb*=mix(1.,contraste,detalleT)*(1.+.061*mancha*tejaN.y);
  diffuseColor.gb*=1.+.039*mancha*tejaN.y+(polvo-.5)*detalleT*vec2(.11,.16);
 `).replace('#include <normal_fragment_begin>',`
  #include <normal_fragment_begin>
  // La curvatura responde al sol del juego. Las caras inferiores y
  // los hastiales conservan su normal plana, igual que a distancia.
  vec3 transversalT=mat3(viewMatrix)*vec3(tejaN.z,0.,-tejaN.x);
  vec3 aleroT=cross(normal,transversalT);
  float labioT=smoothstep(.0,.048,fract(tc.y))*(1.-smoothstep(.048,.129,fract(tc.y)));
  vec3 curvaT=.376*sin(faseT)*transversalT+.185*labioT*aleroT;
  vec3 radioT=mat3(viewMatrix)*vec3(tejaN.x,0.,tejaN.z);
  curvaT=mix(curvaT,radioT*(.748*smoothstep(0.,.108,tejaRampa.y)-.126),tapaT);
  normal=normalize(normal+relieveT*curvaT);
 `)
}
// El aparejo y el desgaste se mantienen a escala real al variar el ancho
// del acceso. Se atenúan las juntas que ocupan menos de un píxel.
function materialPatio(cuadros,trenzado=false){
 const piso=new T.MeshLambertMaterial({flatShading:true})
 piso.customProgramCacheKey=()=>trenzado?'adoquin-trenzado-1':cuadros?'baldosa-patio-v2':'adoquin-v2'
 piso.onBeforeCompile=s=>{
  const vars='varying vec2 patioUV; varying vec2 limitePatio;\n'
  s.vertexShader=vars+s.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   vec2 tamPatio=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[2].xyz));
   limitePatio=tamPatio*.5;
   patioUV=position.xz*tamPatio;
  `)
  s.fragmentShader=vars+`
   float moteado(vec2 p){
    vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);
   }
  `+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 tamB=${cuadros?'vec2(.302,.302)':'vec2(.288,.144)'};
   vec2 uvB=(patioUV+limitePatio)/tamB;
   vec2 huellaB=max(fwidth(patioUV),vec2(.0003));
   float pixelB=max(huellaB.x,huellaB.y);
   ${trenzado?`
   vec2 cajaB=floor((patioUV+limitePatio)/.288);
   bool giroB=mod(cajaB.x+cajaB.y,2.)>.5;
   if(giroB)tamB=tamB.yx;
   uvB=(patioUV+limitePatio)/tamB;
   `:cuadros?'':'uvB.x+=mod(floor(uvB.y),2.)*.5;'}
   vec2 celdaB=floor(uvB);
   ${trenzado?'celdaB+=cajaB*vec2(3.,5.);':''}
   vec2 recorteB=fract(uvB)-.5;
   vec2 separacionB=(.5-abs(recorteB))*tamB;
   vec2 juntasB=1.-smoothstep(vec2(.001),vec2(.004)+huellaB*.54,separacionB);
   juntasB*=min(vec2(1.),vec2(.006)/huellaB);
   float juntaB=juntasB.x+(1.-juntasB.x)*juntasB.y;
   // El canto de arcilla y el mortero tienen anchos distintos.
   vec2 perfilB=1.-smoothstep(vec2(.002),vec2(.008)+huellaB*.57,separacionB);
   float cantoB=dot(perfilB*sign(recorteB),vec2(.046,-.079))*(1.-smoothstep(.001,.026,pixelB));
   float indiceB=moteado(celdaB+vec2(31.,46.));
   float calB=moteado(celdaB.yx+vec2(7.,2.));
   float granoB=(moteado(floor(patioUV*147.))-.5)*(1.-smoothstep(.002,.017,pixelB));
   float visibleB=1.-smoothstep(.29,1.16,max(huellaB.x/tamB.x,huellaB.y/tamB.y));
   vec3 terracotaB=vec3(.84+indiceB*.32);
   // Alternancia de arcilla y losas más grises en las entradas.
   terracotaB*=mix(vec3(1.069,.949,.891),vec3(.886,1.15,1.249),smoothstep(.45,.925,calB));
   vec3 colorB=terracotaB*(1.+.124*granoB+cantoB);
   colorB=mix(colorB,vec3(.563,.582,.603),juntaB);
   vec2 margenB=limitePatio-abs(patioUV);
   float bordeB=1.-.116*exp(-min(margenB.x,margenB.y)*11.);
   diffuseColor.rgb*=mix(vec3(.973),colorB*bordeB,visibleB);
  `)
  if(trenzado)brilloPavimento(s)
 }
 return piso
}
const baldosa=materialPatio(false),cuadrosPatio=materialPatio(true),trenzado=materialPatio(false,true)
// Balcón de El Encanto. La silueta, la losa y los balaustres comparten
// una sola geometría por distancia. El origen coincide con el vano del piso.
function balconClasico(detalle){
 const xyz=[],idx=[]
 function vert(x,y,z){xyz.push(x,y,z);return xyz.length/3-1}
 function cara(a,b,c,d){idx.push(a,b,c,a,c,d)}
 const ancho=1.688,vuelo=x=>.923+.351*cos(x*PI/(ancho*2))**2
 const n=detalle?14:6
 // Cada segmento se recorre en sentido horario mirando desde arriba.
 function cinta(y0,y1,anchoBarra,extra=0){
  let i
  for(let j=0;j<=n;j++){
   const x=(j/n*2-1)*ancho,z=vuelo(x)+extra,fondo=anchoBarra?z-anchoBarra:-.072
   i=vert(x,y0,z)
   vert(x,y1,z);vert(x,y1,fondo);vert(x,y0,fondo)
   if(!j)cara(i,i+1,i+2,i+3)
   if(j)for(let t=0;t<4;t++)cara(i-4+t,i+t,i+(t+1)%4,i-4+(t+1)%4)
  }
  cara(i,i+3,i+2,i+1)
  if(anchoBarra)for(const s of [-1,1]){
   const x=s*(ancho-anchoBarra*.5),z=vuelo(ancho)-anchoBarra+extra
   const a=vert(x-anchoBarra*.5,y0,-.06)
   vert(x-anchoBarra*.5,y1,-.06);vert(x+anchoBarra*.5,y1,-.06);vert(x+anchoBarra*.5,y0,-.06)
   for(const i of [0,1,2,3])vert(x+(i>1?1:-1)*anchoBarra*.5,i===1||i===2?y1:y0,z)
   for(let t=0;t<4;t++)cara(a+t,a+4+t,a+4+(t+1)%4,a+(t+1)%4)
  }
 }
 cinta(-.192,.014,0)
 cinta(.01,.228,.152,-.027)
 cinta(.884,1.014,.168,-.013)
 if(detalle){
  cinta(-.082,.011,0,.047)
  cinta(.197,.268,.173,-.008)
  function balaustre(x,z){
   for(const [h,r] of [[.26,.071],[.381,.084],[.669,.037],[.799,.061],[.9,.052]]){
    const i=vert(x-r,h,z+r);vert(x+r,h,z+r);vert(x+r,h,z-r);vert(x-r,h,z-r)
    if(h>.26)for(let t=0;t<4;t++)cara(i-4+t,i-4+(t+1)%4,i+(t+1)%4,i+t)
   }
  }
  for(let j=-7;j<=7;j++){
   const x=j*.228
   balaustre(x,vuelo(x)-.094)
  }
  for(const s of [-1,1])for(let i=0;i<4;i++)balaustre(s*1.596,.096+.187*i)
 }
 const m=new T.BufferGeometry()
 m.setAttribute('position',new T.Float32BufferAttribute(xyz,3));m.setIndex(idx);m.computeVertexNormals()
 return m
}
// La carpintería de cada ventanal repite tres montantes y dos travesaños.
// Se agrupa para evitar cinco matrices por ventana. Las medidas de los
// montantes se normalizan con respecto a un vano de 3,4 por 2,35 metros.
// El ancho y el alto de una serie se miden de centro a centro en el
// eje de repetición. Se conserva cada perfil en 3D con una matriz por paño.
function reticula(n=0,horizontal=false,espesor=0){
 const geo=new T.BoxGeometry(),p=geo.attributes.position,xyz=[],indices=[]
 function pieza(x,y,z,w,h,t){
  const base=xyz.length/3
  for(let i=0;i<p.count;i++)xyz.push(x+w*p.getX(i),y+h*p.getY(i),z+t*p.getZ(i))
  for(const i of geo.index.array)indices.push(base+i)
 }
 if(!n){
  for(const x of [-.25,0,.25])pieza(x,-.026,0,.015,.922,.044)
  for(const y of [-.139,.182])pieza(0,y,.004,1,.02,.048)
 }else for(let j=0;j<n;j++){
  const eje=j/(n-1)-.5,t=espesor/(n-1)
  if(horizontal)pieza(0,eje,0,1,t,1)
  else pieza(eje,0,0,t,1,1)
 }
 geo.dispose()
 const m=new T.BufferGeometry()
 m.setAttribute('position',new T.Float32BufferAttribute(xyz,3));m.setIndex(indices);m.computeVertexNormals()
 return m
}
// Una roseta comparte una sola matriz entre sus doce hojas. La nervadura
// se eleva entre las dos mitades y la punta se curva hacia el exterior.
function roseta(){
 const xyz=[],idx=[],rgb=[]
 for(let i=0;i<12;i++){
  const a=i*2.4,l=.648+.176*cos(i*1.877),r=.37+.194*sin(i*3.733),b=xyz.length/3
  for(const [j,[t,u,w]] of [[.018,0,.008],[.27,.59,.063],[.68,1,.108],[1,.783,.001]].entries()){
   for(let k=-1;k<=1;k++){
    const x=t*r,z=w*k,y=l*u+(!k?w*.398:0)+z*cos(a)*.338
    xyz.push(x*cos(a)-z*sin(a),y,z*cos(a)+x*sin(a))
    const v=(k===0?1.22:.926)*(.402+.71*t+.145*cos(i*1.1))
    rgb.push(v*(.69+.5*t),v,v*.86)
   }
   if(j)for(let k=0;k<2;k++){
    const n=b+(j-1)*3+k
    idx.push(n,n+1,n+3,n+3,n+1,n+4)
   }
  }
 }
 const m=new T.BufferGeometry()
 m.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 m.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 m.setIndex(idx);m.computeVertexNormals()
 return m
}
// Trinitaria. Tres brácteas plegadas alrededor de cada flor clara.
// La variación queda en el molde, con rotación y color por racimo.
function trinitaria(){
 const xyz=[],idx=[],rgb=[]
 for(let i=0;i<13;i++){
  const a=2.4*i,y=1-(i+.5)*2/13,r=Math.sqrt(1-y*y)
  const normal=new T.Vector3(r*cos(a),y,r*sin(a))
  const u=new T.Vector3(-sin(a),0,cos(a)),v=normal.clone().cross(u)
  const centro=normal.clone().multiplyScalar(.238+.061*sin(i*3.552))
  function punto(t,p,l,tono){
   const q=centro.clone().addScaledVector(normal,l).addScaledVector(u,t).addScaledVector(v,p)
   xyz.push(q.x,q.y,q.z);rgb.push(...tono)
   return xyz.length/3-1
  }
  for(let k=0;k<3;k++){
   const rot=a+k*2*PI/3,tinte=.85+.21*sin(i*4.53+k)
   const vert=(t,p,l,b)=>punto(t*cos(rot)-p*sin(rot),t*sin(rot)+p*cos(rot),l,[tinte*b,b*(.76+.22*cos(i)),b*(1.09+.17*sin(k))])
   const n=vert(0,0,0,.53)
   vert(.088,-.069,.094,.9);vert(.207,0,.129,1.39)
   vert(.088,.069,.094,.95);vert(.106,0,.071,1.09)
   idx.push(n,n+1,n+4,n+1,n+2,n+4,n+4,n+2,n+3,n+4,n+3,n)
  }
  // El centro recibe algo del tinte de las hojas exteriores.
  const flor=[1.22,7.6,1.95],n=punto(0,.025,.097,flor)
  punto(-.023,-.011,.097,flor);punto(.023,-.011,.097,flor)
  idx.push(n,n+1,n+2)
 }
 const m=new T.BufferGeometry()
 m.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 m.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 m.setIndex(idx);m.computeVertexNormals()
 return m
}
const follaje=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})
// Voladizo con intradós curvo. El vacío por debajo del arco queda libre.
function dintelCurvo(){
 const curva=new T.Shape()
 curva.moveTo(-.5,.5);curva.lineTo(.5,.5);curva.lineTo(.5,-.5)
 curva.quadraticCurveTo(0,.974,-.5,-.5);curva.closePath()
 return new T.ExtrudeGeometry(curva,{depth:1,curveSegments:12,bevelEnabled:false}).translate(0,0,-.5)
}
// Las once plantas repetidas de cada torre comparten geometría. Se
// preservan las medidas de cada vano para los reflejos y las sombras.
const plantas=new Map()
const bajoAlero=acabadoLocal(new T.MeshLambertMaterial({flatShading:true}))
bajoAlero.defines={ALEROS_QV:1}
const gravilla=acabadoLocal(new T.MeshLambertMaterial({flatShading:true}))
gravilla.defines={ALEROS_QV:1,GRAVILLA_QV:1}
gravilla.customProgramCacheKey=()=>'agregados-y-chapa-3'
const plantaCerca=acabadoLocal(new T.MeshLambertMaterial({vertexColors:true,flatShading:true}))
plantaCerca.defines={PLANTA_QV:1}
plantaCerca.customProgramCacheKey=()=>'planta-qv-2'
const iluminado=acabadoLocal(new T.MeshLambertMaterial({flatShading:true}))
iluminado.defines={PORTAL_QV:1}
iluminado.customProgramCacheKey=()=>'portal-qv-1'
const plantaLejos=new T.MeshLambertMaterial({vertexColors:true,flatShading:true})
// La cara debajo de un balcón pierde una parte del cielo. En cada
// molde se buscan solo las losas que cruzan el plano de la pared.
// Se guardan el vuelo y la distancia al dintel sobre cada vértice.
function vuelosDePlanta(piezas,p,n){
 const atributo=new Float32Array(piezas.length*p.count*2)
 const losas=piezas.filter(b=>b.h>=.073&&b.h<=.51&&b.w>=.38&&b.f>=.38)
 const salida=(b,eje,signo)=>{
  const enX=eje==='x',lado=enX?'z':'x',an=enX?'f':'w',largo=enX?'w':'f'
  if(b.h<.46||b[an]<.38)return
  const frente=b[eje]*signo+b[largo]/2
  let mayor=0,vuelo=0,base=0
  for(const l of losas){
   if(l===b)continue
   const y=l.y-l.h/2
   if(y<b.y+b.h*.18||y>b.y+b.h*.5+1.12)continue
   const inicio=l[eje]*signo-l[largo]/2
   const fondo=inicio+l[largo]-frente
   if(inicio>frente+.245||fondo<.135)continue
   const cruce=Math.min(b[lado]+b[an]/2,l[lado]+l[an]/2)-Math.max(b[lado]-b[an]/2,l[lado]-l[an]/2)
   if(cruce<b[an]*.52)continue
   const alcance=Math.min(3.23,fondo)*cruce/b[an],peso=alcance/(.3+y-b.y)
   if(peso>mayor){mayor=peso;vuelo=alcance;base=y}
  }
  if(vuelo>0)return [vuelo,base]
 }
 for(let j=0;j<piezas.length;j++){
  const b=piezas[j],caras=[salida(b,'x',1),salida(b,'x',-1),salida(b,'z',1),salida(b,'z',-1)]
  for(let i=0;i<p.count;i++){
   const x=n.getX(i),z=n.getZ(i),c=caras[x>0?0:x<0?1:z>0?2:z<0?3:4]
   if(!c)continue
   const k=2*(p.count*j+i)
   atributo[k]=c[0]
   atributo[k+1]=Math.max(0,c[1]-b.y-p.getY(i)*b.h)
  }
 }
 return new T.BufferAttribute(atributo,2)
}

function molde(emitir){
 const {position:p,normal:n}=formas[0].attributes,xyz=[],indices=[],normales=[],rgb=[],tam=[],local=[]
 const tono=new T.Color(),piezas=[]
 emitir((x,y,z,w,h,f,c)=>{
  piezas.push({x,y,z,w,h,f})
  const base=xyz.length/3
  tono.set(c)
  for(let i=0;i<p.count;i++){
   const u=p.getX(i)*w,v=p.getY(i)*h,l=p.getZ(i)*f
   xyz.push(x+u,y+v,z+l);local.push(u,v,l)
   normales.push(n.getX(i),n.getY(i),n.getZ(i))
   rgb.push(tono.r,tono.g,tono.b);tam.push(w,h,f)
  }
  for(const i of formas[0].index.array)indices.push(base+i)
 })
 const geo=new T.BufferGeometry()
 for(const [nombre,datos] of [['position',xyz],['normal',normales],['color',rgb],['medidasQV',tam],['posicionQV',local]])
  geo.setAttribute(nombre,new T.Float32BufferAttribute(datos,3))
 geo.setAttribute('vueloQV',vuelosDePlanta(piezas,p,n))
 geo.setIndex(indices)
 return geo
}
// Perfil de revolución de los balaustres de la 48 y la 49E.
// Una malla compartida por las filas y los retornos del balcón.
const piedraTorneada=new T.MeshLambertMaterial()
function balaustreTorneado(){
 const perfil=[[0,0],[.5,0],[.5,.051],[.43,.067],[.375,.089],[.421,.154],
  [.459,.231],[.456,.289],[.426,.364],[.322,.478],[.264,.589],[.24,.674],
  [.272,.752],[.357,.82],[.416,.851],[.427,.881],[.365,.906],[.5,.936],[.5,1],[0,1]]
 return new T.LatheGeometry(perfil.map(([r,h])=>new T.Vector2(r,h)),10)
}
const formas=[new T.BoxGeometry(),new T.SphereGeometry(1,8,5),new T.CylinderGeometry(1,1,1,7),new T.CylinderGeometry(.22,1,1,8),new T.CylinderGeometry(.66,1,1,8),cubierta(),arco()]
formas.push(formas[0],balconClasico(true),balconClasico(false),reticula(),
 reticula(3,false,.037),reticula(5,false,.031),reticula(3,true,.14),
 reticula(8,true,.264),reticula(22,false,.203),reticula(2,false,.011),roseta(),dintelCurvo(),formas[0],formas[0],formas[0],dosAguas(),balaustreTorneado(),trinitaria(),formas[0])

// Reservar la deformación de hoja a la vegetación. La pieza tapizada
// conserva una costura más oscura en el ecuador y esquinas recogidas.
function almohadon(){
 const g=new T.SphereGeometry(1,24,16),p=g.attributes.position
 const tonos=new Float32Array(3*p.count)
 const curva=(x,e)=>Math.sign(x)*Math.pow(Math.abs(x),e)
 for(let j=0;j<p.count;j++){
  const x=p.getX(j),y=p.getY(j),z=p.getZ(j)
  const borde=Math.abs(y)<.001,plegue=Math.sin(12*x+8*z)*Math.sin(9*z-2*x)
  const pinza=(1-y*y)*Math.min(1,Math.abs(x*z)*2.16)
  const u=curva(x,.44),v=curva(z,.44)
  const paso=borde?1.024:1-.028*pinza
  p.setXYZ(j,u*paso,curva(y,.82)*(1-.112*pinza+.066*plegue*pinza)+.048*x*z,v*paso)
  const tinte=borde?.746:.961+.034*plegue
  tonos.set([tinte,tinte,tinte],3*j)
 }
 g.setAttribute('color',new T.BufferAttribute(tonos,3))
 g.computeVertexNormals()
 return g
}
const liso=new T.MeshPhongMaterial({shininess:28,specular:0x302c28})
const tejido=new T.MeshLambertMaterial({vertexColors:true})
formas.push(new T.SphereGeometry(1,12,8),almohadon(),formas[0])

// Los paños de fachada comparten una lámina por manzana. La función de
// pintura recibe un lienzo de 1024 × 128 px, independiente de la escala real.
function frentes(filas,grupo,interior=false){
 if(!filas.length)return
 const ids=[...new Map(filas.map(q=>[q[6],q[7]])).entries()]
 const c=document.createElement('canvas')
 c.width=1024;c.height=128*ids.length
 const g=c.getContext('2d'),pos=[],uv=[],idx=[]
 for(const [i,[id,pintar]] of ids.entries()){
  g.save();g.translate(0,i*128);g.beginPath();g.rect(0,0,1024,128);g.clip();pintar(g,id);g.restore()
 }
 for(const [x,y,z,a,w,h,id] of filas){
  const i=ids.findIndex(q=>q[0]===id),j=pos.length/3
  for(const [s,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
   pos.push(x+cos(a)*w*.5*s,y+h*.5*b,z-sin(a)*w*.5*s)
   uv.push(.5+s*.499,1-(i+.5-b*.48)/ids.length)
  }
  idx.push(j,j+1,j+2,j,j+2,j+3)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx)
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 if(interior)geo.computeVertexNormals()
 const m=new T.Mesh(geo,interior?new T.MeshLambertMaterial({map}):new T.MeshBasicMaterial({map,alphaTest:.43}))
 m.name=interior?'Cuadros de interior':'Paños de fachada';m.userData.rotulos=true;grupo.add(m)
}
function rotulos(filas,grupo){
 if(!filas.length)return
 const lienzo=document.createElement('canvas'),n=Math.min(filas.length,32)
 lienzo.width=512;lienzo.height=n*64
 const g=lienzo.getContext('2d')
 g.textAlign='center';g.textBaseline='middle';g.font='bold 36px system-ui'
 const pos=[],uv=[],idx=[]
 for(let i=0;i<n;i++){
  const [x,y,z,a,t,w,h,parque]=filas[i]
  g.fillStyle=parque?'#105447':'#263242';g.fillRect(0,64*i,512,64)
  g.fillStyle=parque?'#d3e46a':'#e8b467';g.fillRect(2,64*i,9,64)
  g.fillStyle='#fffbec';g.fillText(t,259,64*i+32,474)
  const ex=cos(a)*w*.5,ez=-sin(a)*w*.5
  for(const [s,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
   pos.push(x+ex*s,y+h*.5*b,z+ez*s)
   uv.push(.5+s*.499,1-(i+.5-b*.472)/n)
  }
  const j=4*i;idx.push(j,j+1,j+2,j,j+2,j+3)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx)
 const map=new T.CanvasTexture(lienzo);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const letreros=new T.Mesh(geo,new T.MeshBasicMaterial({map}))
 letreros.name='Nombres de los parques y conjuntos';letreros.userData.rotulos=true;grupo.add(letreros)
}
// +Z mira al visitante. En las porterías se fija la cota en el centro del vano.
export function tallerUrbano(i,j,detalle){
 const autos=new Map(),grupo=new T.Group(),filas=[],panos=[],cuadros=[],listas=formas.map(()=>[]),mat=new T.Matrix4()
 grupo.userData.vegetacion=[]
 grupo.name='Espacio público y límites residenciales'
 const q=new T.Quaternion(),u=new T.Vector3(),v=new T.Vector3(),dir=new T.Vector3()
 let X=0,Z=0,A=0,C=1,S=0,fija=null
 function orientar(x=0,z=0,a=0){
  X=x;Z=z;A=a;C=cos(a);S=sin(a);fija=x||z?cota(x,z):null
 }
 function pertenece(x,z){return x>=i*256&&x<(i+1)*256&&z>=j*256&&z<(j+1)*256}
 function anotar(k,x,y,z,w,h,f,a,c){
  const m=X+C*x+S*z,n=Z-S*x+C*z
  if(!pertenece(m,n)||!(w>0&&h>0&&f>0))return
  q.setFromAxisAngle(arriba,a+A);u.set(m,(fija??cota(m,n))+y,n);v.set(w,h,f)
  listas[k].push(mat.compose(u,q,v).clone(),c)
 }
 // Las caras con granito lavado siguen en la tanda de cajas. El
 // atributo se reserva únicamente para celdas cercanas que lo usan.
 const lavados=[],lajas=[],chapas=[]
 function caja(x,y,z,w,h,f,a,c,acabado){
  const n=listas[0].length
  anotar(0,x,y,z,w,h,f,a,c)
  if(detalle&&acabado==='lavado'&&listas[0].length>n)lavados.push(n/2)
  if(detalle&&acabado==='lajas'&&listas[0].length>n)lajas.push(n/2)
  if(detalle&&acabado==='chapa'&&listas[0].length>n)chapas.push(n/2)
 }
 function tejado(x,y,z,w,h,l,c,doble=false){
  if(doble){anotar(22,x,y,z,w,h,l,0,c);return}
  if(w>=l)anotar(5,x,y,z,w,h,l,0,c)
  else anotar(5,x,y,z,l,h,w,PI/2,c)
 }
 function cuadricula(x,y,z,w,h,c){if(detalle)anotar(10,x,y,z,w,h,1,0,c)}
 function perfiles(x,y,z,w,h,f,n,horizontal,c){
  if(!detalle)return
  const k=horizontal?(n===3?13:n===8?14:0):(n===3?11:n===5?12:n===22?15:n===2?16:0)
  if(!k)throw Error('Cantidad de perfiles sin geometría '+n)
  anotar(k,x,y,z,w,h,f,0,c)
 }
 function balaustre(x,y,z,w,h,c){if(detalle)anotar(23,x,y,z,w,h,w,0,c)}
 function balcon(x,y,z,w,f,c){anotar(detalle?8:9,x,y,z,w/3.376,1,f,0,c)}
 function ventanaArco(x,y,z,w,h,l,c,a=0){anotar(6,x,y,z,w,h,l,a,c)}
 const alturas=new Map()
 function planta(id,x,y,z,a,escala,crear){
  const m=X+C*x+S*z,n=Z-S*x+C*z
  if(!pertenece(m,n))return
  const clave=id+(detalle?'_c':'_l')
  if(!plantas.has(clave))plantas.set(clave,molde(crear))
  const geo=plantas.get(clave)
  if(!alturas.has(geo))alturas.set(geo,[])
  q.setFromAxisAngle(arriba,A+a)
  alturas.get(geo).push(mat.compose(u.set(m,(fija??cota(m,n))+y,n),q,v.set(escala,1,1)).clone())
 }
 // Una sola instancia por paño y un lote por celda. Las caras vistas
 // desde dentro se resuelven con el espesor del vidrio, sin doble pasada.
 function cristalClaro(x,y,z,w,h,f,c,a=0){anotar(detalle?21:0,x,y,z,w,h,f,a,c)}
 function bajoMarquesina(x,y,z,w,h,f,c,a=0){anotar(detalle?20:0,x,y,z,w,h,f,a,c)}
 function cieloRaso(x,y,z,w,h,f,c,a=0){anotar(detalle?19:0,x,y,z,w,h,f,a,c)}
 function dintel(x,y,z,w,h,f,a,c){anotar(18,x,y,z,w,h,f,a,c)}
 function verja(x,y,z,w,h,f,a,c){if(detalle)anotar(15,x,y,z,w,h,f,a,c)}
 function racimo(x,y,z,h,a,c){if(detalle)anotar(24,x,y,z,h,h,h,a,c)}
 function mata(x,y,z,h,a,c){
  if(detalle)anotar(17,x,y,z,h,h,h,a,c)
  else esfera(x,y+.4*h,z,.32*h,.384*h,.32*h,c)
 }
 function redondo(x,y,z,w,h,f,c,a=0){anotar(detalle?26:1,x,y,z,w,h,f,a,c)}
 function cojin(x,y,z,w,h,f,c,a=0){anotar(detalle?27:1,x,y,z,w,h,f,a,c)}
 function esfera(x,y,z,w,h,f,c){anotar(1,x,y,z,w,h,f,0,c)}
 function tronco(x,y,z,r,b,h,c){
  if(r<b){caja(x,y,z,b*1.45,h,b*1.45,0,c);return}
  anotar(b<r*.44?3:b<r*.87?4:2,x,y,z,r,h,r,0,c)
 }
 function viga(x,y,z,a,b,f,r,c){
  const m=X+C*x+S*z,n=Z-S*x+C*z,M=X+C*a+S*f,N=Z-S*a+C*f
  const px=(m+M)/2,pz=(n+N)/2
  if(!pertenece(px,pz))return
  y+=fija??cota(m,n);b+=fija??cota(M,N)
  dir.set(M-m,b-y,N-n);const h=dir.length()
  if(h<.001)return
  q.setFromUnitVectors(arriba,dir.normalize())
  listas[2].push(mat.compose(u.set(px,(y+b)*.5,pz),q,v.set(r,h,r)).clone(),c)
 }
 function panel(x,y,z,a,w,h,id,pintar,interior=false){
  const m=X+C*x+S*z,n=Z-S*x+C*z
  if(detalle&&pertenece(m,n))(interior?cuadros:panos).push([m,(fija??cota(m,n))+y,n,A+a,w,h,id,pintar])
 }
 function aviso(x,z,a,t,altura,ancho){
  if(!detalle)return
  const m=X+C*x+S*z,n=Z-S*x+C*z
  if(!pertenece(m,n))return
  const h=altura??1.62,an=ancho??min(5.25,max(2.4,t.length*.159)),al=min(.67,max(.34,an*.139))
  if(!altura){
   for(const s of [-1,1])tronco(x+s*cos(a)*an*.38,h*.5-.12,z-s*sin(a)*an*.38,.051,.051,h+.38,0x283637)
   caja(x,h,z,an+.1,al+.1,.11,a,0x253c37)
  }
  filas.push([m+sin(A+a)*(altura?.02:.064),(fija??cota(m,n))+h,n+cos(A+a)*(altura?.02:.064),A+a,t,an,al,!altura])
 }
 function banca(x,z,a){
  if(!detalle)return
  const m=cos(a),n=sin(a)
  for(const s of [-.73,.73])caja(x+s*m,.201,z-s*n,.11,.57,.51,a,0x4f575a)
  for(const k of [-1,0,1])caja(x+k*.176*n,.498,z+k*.176*m,1.88,.071,.158,a,0xaf6438)
  for(const s of [-.73,.73])caja(x+s*m-.242*n,.73,z-s*n-.242*m,.06,.56,.06,a,0x475158)
  for(const y of [.731,.921])caja(x-.19*n,y,z-.19*m,1.85,.156,.06,a,0xba7741)
 }
 function farol(x,z){
  if(!detalle)return
  tronco(x,1.93,z,.082,.057,4.18,0x263a44)
  tronco(x,4,z,.3,.28,.14,0xfff6cd);tronco(x,4.14,z,.35,.08,.19,0x243a40)
 }
 function arbol(x,z,h,tipo){
  const m=X+C*x+S*z,n=Z-S*x+C*z
  if(detalle){
   if(pertenece(m,n))grupo.userData.vegetacion.push([m,n,h,tipo==='palma',fija??cota(m,n)])
   return
  }
  const palma=tipo==='palma',e=h*(palma?.87:.57)
  tronco(x,e*.5-.15,z,h*.026,h*.017,e+.4,palma?0x976946:0x72543c)
  const verde=sin(x*z)>0?0x517d39:0x366731
  if(!detalle)esfera(x,e,z,h*.31,h*.27,h*.31,verde)
  else if(!palma){
   esfera(x,e+.09*h,z,h*.3,h*.28,h*.32,verde)
   for(let k=0;k<4;k++){
    const a=1.57*k+x
    esfera(x+cos(a)*h*.16,e+.192*h+sin(a)*h*.045,z+sin(a)*h*.16,h*.2,h*.19,h*.21,k%2?verde:0x62853a)
   }
  }else for(let k=0;k<10;k++){
   const a=k*2.4+x,r=h*.16,f=h*(k%2?.94:.86),l=sin(a)*r,g=cos(a)*r
   viga(x,e,z,x+l,f,z+g,.049,0x476729)
   anotar(1,x+l,f,z+g,h*.046,.13,r*1.09,a,k%2?0x618232:0x3b722f)
   viga(x+l*1.77,f,z+g*1.77,x+l*2.1,f-.062*h,z+g*2.1,h*.012,verde)
  }
 }
 // Los autos aparcados comparten carrocería y sombras con el parque móvil.
 // El acceso adopta la inclinación del terreno. Para un garaje nivelado
 // se especifica la misma cota local de la losa y del vehículo.
 function adoquin(x,z,w,l,c,altura,cuadros=false){
  if(!detalle)return
  const m=X+C*x+S*z,n=Z-S*x+C*z
  if(!pertenece(m,n))return
  const y=altura==null?cota(m,n)+.056:(fija??cota(m,n))+altura
  const p=(a,b)=>cota(m+C*a+S*b,n-S*a+C*b)
  const rx=altura==null?Math.atan((p(0,-l*.46)-p(0,l*.46))/(.92*l)):0
  const rz=altura==null?Math.atan((p(w*.46,0)-p(-w*.46,0))/(.92*w)):0
  q.setFromEuler(new T.Euler(rx,A,rz,'YXZ'))
  listas[cuadros==='trenzado'?28:cuadros?25:7].push(mat.compose(u.set(m,y-.087,n),q,v.set(w,.174,l)).clone(),c)
 }
 function estacionado(x,z,a,tono,altura,compacto=false,escala=1){
  const m=X+C*x+S*z,n=Z-S*x+C*z
  if(!detalle||!pertenece(m,n))return
  const o=crearVehiculo(T,compacto?'compacto':'auto',tono)
  if(escala!==1)o.scale.setScalar(escala)
  if(altura==null){
   o.position.set(m,cota(m,n)+.015,n)
   o.rotation.set(cabeceoVial(m,n,-A-a),A+a,peralte(m,n,-A-a),'YXZ')
  }else{
   o.position.set(m,(fija??cota(m,n))+altura,n)
   o.rotation.set(0,A+a,0)
  }
  o.updateMatrixWorld(true)
  o.traverseVisible(p=>{
   if(!p.isMesh)return
   if(!autos.has(p.geometry))autos.set(p.geometry,{p,matrices:[]})
   autos.get(p.geometry).matrices.push(p.matrixWorld)
  })
 }
 // Superficies no planas. Se construyen una sola vez en la celda de su
 // centro. Las texturas propias siguen el ciclo de vida de los rótulos.
 function superficie(x,y,z,nombre,crear,tono){
  const m=X+C*x+S*z,n=Z-S*x+C*z
  if(!pertenece(m,n))return
  const {geometria,map,vanosEsquina,coloresPropios,terrazo,granito,arcilla,ladrillo}=crear(T)
  // Los contornos extruidos conservan el color de fachada del horizonte.
  // Se asigna por vértice para compartir el material entre torres.
  let base=arcilla?arcillaExterior:granito?granitoExpuesto:coloresPropios?macizo:material
  if(!map&&tono!=null){
   const color=new T.Color(tono),cantidad=geometria.attributes.position.count
   const rgb=new Float32Array(3*cantidad)
   for(let i=0;i<cantidad;i++)color.toArray(rgb,3*i)
   geometria.setAttribute('color',new T.BufferAttribute(rgb,3))
   base=detalle&&!vanosEsquina&&vestirContorno(geometria,m,(fija??cota(m,n))+y,n,C,S,ladrillo)?contornoCerca:macizo
  }
  if(vanosEsquina&&detalle){
   const n=geometria.attributes.position.count
   const atributo=(clave,datos)=>{
    const a=new Float32Array(n*datos.length)
    for(let i=0;i<n;i++)a.set(datos,i*datos.length)
    geometria.setAttribute(clave,new T.BufferAttribute(a,datos.length))
   }
   atributo('tamPiso',vanosEsquina[0])
   atributo('puertaX',vanosEsquina[1])
   atributo('puertaZ',vanosEsquina[2])
   base=vanosEsquina[3]==='sala59b'?pulidoSala:vanosEsquina[3]==='corredera'?pulidoCorredera:vanosEsquina[3]==='doble'?pulidoDoble:vanosEsquina[3]==='reticula'?pulidoReticula:terrazo?pulidoTerrazo:pulido
  }
  const p=new T.Mesh(geometria,map?new T.MeshLambertMaterial({map}):base)
  p.position.set(m,(fija??cota(m,n))+y,n);p.rotation.y=A
  p.castShadow=!map;p.receiveShadow=true
  p.userData.rotulos=!!map;p.name=nombre;grupo.add(p)
 }
 function losa(x,y,z,w,l,dibujar,piscina=false){
  const m=X+C*x+S*z,n=Z-S*x+C*z
  if(!detalle||!pertenece(m,n))return
  const c=document.createElement('canvas')
  c.width=2048;c.height=640
  dibujar(c.getContext('2d'),c.width,c.height)
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  const material=piscina?acabadoPiscina(new T.MeshLambertMaterial({map})):new T.MeshBasicMaterial({map})
  const p=new T.Mesh(new T.PlaneGeometry(w,l).rotateX(-PI/2),material)
  p.receiveShadow=piscina
  p.position.set(m,(fija??cota(m,n))+y,n);p.rotation.y=A
  p.userData.rotulos=true;p.name='Piso de galería';grupo.add(p)
 }
 function terminar(){
  for(const [geo,mats] of alturas){
   const o=new T.InstancedMesh(geo,detalle?plantaCerca:plantaLejos,mats.length)
   color.set(0xffffff)
   mats.forEach((m,i)=>{o.setMatrixAt(i,m);o.setColorAt(i,color)})
   o.name='Pisos de vivienda';o.userData.compartida=true
   o.receiveShadow=true;o.castShadow=detalle;grupo.add(o)
  }
  for(const {p,matrices} of autos.values()){
   const o=new T.InstancedMesh(p.geometry,p.material,matrices.length)
   matrices.forEach((m,i)=>o.setMatrixAt(i,m))
   o.name='Parqueo · '+p.name;o.castShadow=p.castShadow;o.receiveShadow=true
   o.userData.compartida=true;grupo.add(o)
  }
  for(let k=0;k<listas.length;k++){
   const a=listas[k];if(!a.length)continue
   const vuelos=k===0&&detalle&&medirAleros(a,listas[19])
   const geo=vuelos?formas[k].clone():formas[k]
   const granular=vuelos&&(lavados.length>0||lajas.length>0||chapas.length>0)
   if(granular){
    const zona=new Uint8Array(a.length/2)
    for(const n of lavados)zona[n]=255
    for(const n of lajas)zona[n]=98
    for(const n of chapas)zona[n]=41
    geo.setAttribute('gravillaQV',new T.InstancedBufferAttribute(zona,1,true))
   }
   if(vuelos){
    geo.setAttribute('alerosQV',new T.InstancedBufferAttribute(vuelos,4,true))
    geo.setAttribute('jambasQV',new T.InstancedBufferAttribute(medirJambas(a),4,true))
   }
   const o=new T.InstancedMesh(geo,granular?gravilla:vuelos?bajoAlero:k===28?trenzado:k===26?liso:k===27?tejido:k===23?piedraTorneada:k===21?vidrioClaro:k===20?iluminado:k===19?marquesina:(k===17||k===24)?follaje:k===7?baldosa:k===25?cuadrosPatio:(k===5||k===22)&&detalle?teja:(k===0||k===6)&&detalle?superficies:k===1&&detalle?seto:material,a.length/2)
   // El entorno libera las instancias al salir de la celda. Solo se
   // desecha la copia privada que lleva este atributo de sombra.
   if(vuelos)o.addEventListener('dispose',()=>geo.dispose())
   o.userData.compartida=!vuelos;o.receiveShadow=true;o.castShadow=detalle&&k!==21
   for(let j=0;j<a.length;j+=2){o.setMatrixAt(j/2,a[j]);o.setColorAt(j/2,color.set(a[j+1]))}
   o.name=['Cerramientos y mobiliario','Copas y esculturas','Tubos y barandas','Rebajes','Troncos','Tejados','Arcos rebajados','Adoquines','Balaustrada curva','Balcón a distancia','Retículas de ventana'][k]||(k===28?'Adoquín trenzado':k===26?'Piezas lisas':k===27?'Cojines':k===25?'Baldosas de patio':k===24?'Flores de trinitaria':k===23?'Balaustres de piedra':k===22?'Cubiertas de dos aguas':k===21?'Cristal claro':k===20?'Pared bajo marquesina':k===19?'Cielo raso con luminarias':k===17?'Hojas de antejardín':k===18?'Dinteles de arco':'Perfiles de fachada')
   grupo.add(o)
  }
  rotulos(filas,grupo);frentes(panos,grupo);frentes(cuadros,grupo,true)
  return grupo
 }
 return {superficie,caja,cristalClaro,bajoMarquesina,cieloRaso,adoquin,tejado,balcon,balaustre,perfiles,cuadricula,ventanaArco,esfera,redondo,cojin,mata,racimo,planta,dintel,verja,viga,tronco,estacionado,losa,panel,aviso,banca,farol,arbol,orientar,terminar,detalle}
}
