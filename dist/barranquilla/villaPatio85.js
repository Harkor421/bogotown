// Casas del patio en U de la carrera 49D. Ver villaPatio85.md para
// correspondencia de las tres plantas y calibración desde la vía interna.
// Huellas y accesos de © colaboradores de OpenStreetMap, ODbL.
import {cota} from './terreno.js'
const {atan2,sin,cos,PI}=Math
const a=atan2(116,-220.9),C=cos(a),S=sin(a)
const punto=(u,v)=>[-3846+C*u+S*v,-1186-S*u+C*v]
const cruce=[-3846,-1186,a]
const blanco=0xfbf9f0,luz=0xfffdf8,hueso=0xf0ebde,taupe=0xbca599,
 cal=0xece8da,piedra=0xb8ae9c,tierra=0x985643,bronce=0x342b2a,
 oscuro=0x222323,vidrio=0x445260,madera=0x30282b
const fuente='https://www.puntopropiedad.com/inmueble/122e-c005-19640cf-5b8b392f50bb-7f6b'
function toma(vista,nombre,u,v,h,i,j,inclinacion,campo,encuadre){
 const [x,z]=punto(u,v),[X,Z]=punto(i,j)
 return {vista,nombre,origen:[x,z],ojo:[x,h,z],rumbo:atan2(X-x,z-Z),inclinacion,campo,encuadre}
}
function banda(i,j,k,l){return [...punto(i,k),...punto(j,k),...punto(j,l),...punto(i,l)]}
const cajon=d=>(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
function arco(d,x,y,z,w,h,c,claro=false){
 d.ventanaArco(x,y,z,w+.155,h+.144,.114,luz)
 d.ventanaArco(x,y,z+.048,w,h,.091,bronce)
 d.ventanaArco(x,y,z+.089,w-.11,h-.117,.039,c)
 if(d.detalle){
  d.perfiles(x,y-.071,z+.115,w-.111,h-.31,.036,5,false,oscuro)
  d.perfiles(x,y-.067,z+.119,w-.102,h-.295,.036,claro?3:8,true,oscuro)
 }
}
function porton(d,b,x,z,w,alto=2.459){
 d.ventanaArco(x,alto*.5+.27,z,w,alto,.099,oscuro)
 b(x,1.338,z+.06,w-.087,2.162,.055,madera)
 if(d.detalle){
  for(const s of [-1,1]){
   b(x+s*w*.233,1.342,z+.098,w*.451,2.125,.044,oscuro)
   for(let i=0;i<3;i++)b(x+s*w*.233,.656+i*.698,z+.126,w*.38,.594,.031,0x372f30)
  }
  b(x,1.439,z+.143,.141,.028,.053,piedra)
 }
}
function remate(d,b,x,z,w){
 b(x,6.245,z,w,.143,.28,hueso)
 b(x,6.349,z+.029,w+.082,.072,.348,luz)
 b(x,6.417,z+.043,w+.132,.067,.386,blanco)
}
// Caras en espejo. La casa al oeste de la entrada es la que se ve de frente
// en la foto 1 de Linesco. El segundo piso deja libres los dos balcones.
function gemela(d,oeste){
 const u=oeste?97.406:83.114,v=oeste?-16.486:-15.831
 const giro=oeste?a-PI*.5:a+PI*.5,p=punto(u,v),s=oeste?1:-1
 d.orientar(...p,giro)
 const b=(x,y,z,w,h,f,c)=>d.caja(s*x,y,z,w,h,f,0,c)
 const claro=oeste?blanco:hueso,arena=oeste?taupe:0xb59982
 const alto=cota(...p)
 // Z = 0 en el frente. Dos piezas traseras dejan el balcón abierto.
 b(0,2.534,-7.799,10.55,7.197,9.488,claro)
 b(0,.027,-6.304,10.624,.706,12.5,piedra)
 b(0,.298,-1.51,10.618,.117,3.228,tierra)
 b(-4.127,1.6,-2.047,2.326,2.644,2.266,cal)
 porton(d,b,-4.103,-.898,2.241)
 b(1.931,1.599,-1.929,5.91,2.617,2.524,claro)
 // Tres arcos con hojas cuadriculadas bajo el balcón principal.
 for(let j=0;j<3;j++)arco(d,s*(.384+j*1.32),1.884,-.619,1.222,1.668,j===1?vidrio:0x645e57)
 b(1.719,1.002,-.556,4.089,.102,.313,luz)
 b(1.673,.742,-.621,4.057,.421,.139,arena)
 b(1.716,2.773,-.59,4.051,.124,.245,blanco)
 b(1.712,.612,-.452,4.121,.064,.354,luz)
 // Zaguán retranqueado con tres molduras y hojas oscuras.
 b(-1.788,1.591,-3.041,1.648,2.418,.142,madera)
 b(-1.787,1.541,-2.958,1.364,2.294,.034,vidrio)
 b(-1.76,1.501,-2.935,.074,2.21,.064,bronce)
 b(-1.656,1.478,-2.871,.043,.482,.059,piedra)
 for(const signo of [-1,1]){
  b(-1.786+signo*1.105,1.645,-1.507,.284,2.764,3.159,claro)
  b(-1.786+signo*.664,1.612,-2.908,.085,2.463,.073,bronce)
 }
 for(let k=0;k<3;k++){
  d.dintel(-1.786*s,2.782-k*.097,.051-k*.535,2.413-k*.132,.424,.197,0,k?cal:luz)
  for(const signo of [-1,1])b(-1.786+signo*(1.154-k*.061),1.448,.051-k*.535,.139,2.32,.21,blanco)
 }
 b(-1.783,2.833,-2.207,2.32,.135,1.91,cal)
 b(-1.783,2.753,-1.971,.311,.034,.292,0xd6c7a3)
 b(-1.783,.358,.027,2.386,.068,.463,cal)
 b(0,2.929,-1.474,10.665,.235,3.141,cal)
 b(0,3.071,-1.471,10.735,.065,3.166,luz)
 b(0,3.143,-1.491,10.562,.089,3.13,oeste?0xddd0bc:0xe8d9c3)
 b(-1.783,4.646,-1.399,2.657,3.324,3.088,claro)
 b(-3.063,4.392,-1.479,.133,2.665,3.172,claro)
 d.ventanaArco(-1.784*s,4.98,.174,1.734,.873,.11,luz)
 d.ventanaArco(-1.784*s,4.98,.229,1.565,.677,.062,vidrio)
 b(-1.784,4.961,.263,.067,.614,.052,madera)
 b(-1.784,4.94,.267,1.55,.07,.053,madera)
 b(-1.784,4.582,.211,1.794,.055,.241,luz)
 remate(d,b,-1.781,.149,2.819)
 // Pasillo y galería con piso de gres. Los balcones se miran a través del patio.
 for(const [x,w] of [[-4.204,2.127],[2.393,5.71]]){
  b(x,3.695,.035,w,1.042,.171,arena)
  b(x,4.229,.057,w+.083,.077,.259,luz)
  b(x,3.214,.076,w+.063,.054,.246,luz)
  b(x,4.604,-2.979,w-.23,2.719,.147,bronce)
  b(x,4.506,-2.884,w-.415,2.407,.049,vidrio)
  for(let j=-1;j<=1;j++)b(x+j*(w-.41)*.43,4.532,-2.836,.069,2.392,.057,madera)
 }
 b(2.381,4.682,-1.814,2.524,3.022,2.406,claro)
 arco(d,2.381*s,4.722,-.575,2.468,1.631,0x453f40,true)
 b(2.456,5.91,.091,2.845,.697,.185,arena)
 b(3.766,4.737,.035,.118,1.117,.161,claro)
 d.dintel(2.448*s,5.389,.139,2.778,.42,.185,0,luz)
 b(2.459,5.575,.248,2.866,.051,.064,blanco)
 remate(d,b,2.447,.05,2.866)
 for(const x of [-5.186,5.168]){
  b(x,5.115,.011,.155,1.967,.195,blanco)
  b(x,3.67,-1.404,.16,1.107,2.972,cal)
  if(x<0){
   b(-4.159,3.671,-.078,2.002,1.054,.077,blanco)
   d.dintel(-5.164*s,5.457,-1.489,2.969,.414,.173,PI/2,claro)
  }
  b(x,4.242,-1.408,.179,.074,3.102,blanco)
 }
 d.dintel(s*-4.195,5.447,.019,2.151,.42,.165,0,claro)
 d.dintel(s*4.56,5.444,.018,1.348,.369,.185,0,claro)
 d.dintel(s*5.164,5.457,-1.489,2.969,.414,.173,PI/2,claro)
 b(0,5.819,-1.455,10.593,.459,3.115,claro)
 b(0,6.112,-6.195,10.64,.192,12.683,cal)
 for(const [x,w]of [[-4.205,2.305],[4.591,1.516]])remate(d,b,x,-.024,w)
 // Hastial sobre la cornisa. El caballete avanza desde el fondo.
 const xy=[p[0]-sin(giro)*6.216,p[1]-cos(giro)*6.216]
 d.orientar(...xy,giro+PI/2)
 d.tejado(0,6.143+alto-cota(...xy),.024,12.529,1.289,5.834,claro,true)
 d.orientar(...p,giro)
 if(d.detalle){
  for(let k=0;k<7;k++){
   b(2.392,3.193,-.169-k*.399,5.454,.019,.012,piedra)
   b(-4.125,3.193,-.169-k*.399,1.989,.019,.012,piedra)
  }
  for(let k=0;k<5;k++)b(-4.895+k*.391,3.196,-1.502,.013,.017,2.864,piedra)
  for(let k=0;k<13;k++)b(-.143+k*.404,3.196,-1.502,.013,.017,2.864,piedra)
  // Paños circulares de la galería superior según las fotos 1 y 19.
  d.esfera(-5.267*s,4.868,-3.641,.063,.366,.366,luz)
  d.esfera(-5.306*s,4.868,-3.641,.047,.293,.293,oscuro)
 }
 for(const x of [-5.271,5.271])for(const z of [-5.231,-9.875])for(const y of [1.815,4.658]){
  d.ventanaArco(s*x,y,z,1.629,1.52,.098,cal,PI*.5)
  d.ventanaArco(s*x+Math.sign(x*s)*.067,y,z,1.483,1.4,.05,vidrio,PI*.5)
 }
 for(const x of [-3.727,-.62,2.726])for(const y of [1.785,4.68]){
  b(x,y,-12.544,1.876,1.356,.087,luz)
  b(x,y,-12.596,1.704,1.216,.046,vidrio)
 }
 d.orientar()
}

function trasera(d,b){
 const pared=0xf3f4ed,malla=0x899593
 b(-12.728,3.171,-8.784,12.718,5.674,.075,pared)
 b(-12.728,5.78,-8.859,12.733,.547,.199,blanco)
 b(-12.728,5.491,-8.885,12.728,.052,.139,0xb4b7b1)
 b(-12.263,4.631,-8.846,1.323,1.466,.103,hueso)
 b(-12.263,4.627,-8.915,1.204,1.352,.067,vidrio)
 b(-12.263,4.627,-8.967,.049,1.369,.052,cal)
 b(-12.263,3.924,-8.963,1.371,.082,.303,cal)
 // Pequeño rectángulo oscuro en el faldón. Uso sin determinar.
 b(-14.767,6.566,-7.771,1.163,.392,1.065,0x54473d)
 for(const x of [-8.957,-15.07]){
  b(x,4.731,-9.023,1.042,.829,.478,0xd3d7d4)
  d.redondo(x-.058,4.741,-9.288,.343,.342,.041,0x536060)
  if(!d.detalle)continue
  for(const u of [-.357,.357])b(x+u,4.266,-9.005,.042,.079,.561,malla)
  d.perfiles(x-.058,4.741,-9.324,.604,.48,.021,5,false,malla)
  b(x+.394,4.468,-9.279,.041,.145,.033,malla)
 }
}

// El fondo de 38,4 m es una sola planta en el mapa. Se agrupan tres
// tramos con portones negros y dos óculos sin asignar números de casa.
function hilera(d){
 d.orientar(...punto(88.046,-25.904),a)
 const b=cajon(d)
 b(0,2.41,-5.131,38.229,7.041,7.278,cal)
 b(0,3.037,-.757,38.256,.283,1.687,blanco)
 b(0,.036,-.884,38.23,.75,1.715,piedra)
 b(0,5.985,-4.332,38.401,.232,8.91,hueso)
 b(0,6.138,-.027,38.412,.097,.381,blanco)
 d.tejado(0,6.104,-4.427,38.222,2.016,8.73,0xa4604d,true)
 // Parte posterior del primer tramo, visible a través del 102-64.
 // Ver villaLote49C.md. La galería y el lado del patio se conservan.
 trasera(d,b)
 for(const i of [-1,0,1]){
  const x=i*12.728,s=i<0?1:-1
  const r=x+s*2.598
  b(x+3.223*s,1.564,-1.112,6.17,2.78,.96,blanco)
  for(let j=0;j<2;j++)arco(d,x+s*(2.024+j*1.576),1.839,-.591,1.394,1.776,vidrio)
  b(r,1.004,-.491,3.481,.106,.217,luz)
  b(x+.416*s,1.589,-1.419,1.299,2.465,.207,bronce)
  d.dintel(x+s*.444,2.731,-.544,1.623,.387,.166,0,blanco)
  porton(d,b,x-2.409*s,-1.424,3.902)
  b(x-5.376*s,1.573,-.858,1.233,2.674,1.483,blanco)
  b(x-5.333*s,4.51,-.806,1.755,2.712,1.653,cal)
  d.esfera(x-s*5.34,4.732,.013,.462,.462,.085,luz)
  d.esfera(x-s*5.34,4.732,.069,.398,.398,.064,oscuro)
  b(x+.881*s,3.656,-.02,10.702,1.014,.161,i===0?0xbca99e:0xb89e8a)
  b(x+.881*s,4.194,.014,10.768,.088,.278,blanco)
  b(x+.881*s,3.182,.024,10.789,.058,.231,luz)
  for(const [u,w]of [[-2.485,3.956],[1.188,3.422],[4.598,3.238]]){
   b(x+u*s,5.583,-.036,w-.04,.733,.165,i>0?taupe:cal)
   d.dintel(x+u*s,5.211,.032,w,.422,.198,0,luz)
   b(x+(u-w*.5)*s,4.783,-.037,.109,1.299,.181,blanco)
   arco(d,x+u*s,4.676,-1.481,w*.823,1.729,oscuro,true)
  }
  if(d.detalle){
   b(x-5.337*s,4.731,.147,.73,.039,.022,bronce)
   for(const k of [-1,1]){
    b(x+5.163*k,6.331,-1.317,.082,.541,.084,cal)
   }
   b(x-s*4.483,1.039,-.017,.109,1.76,.106,oscuro)
   d.esfera(x-s*4.483,1.887,-.015,.152,.152,.152,blanco)
  }
  if(i!==-1)for(const j of [-4.22,-.22,3.944])for(const y of [1.826,4.723]){
   b(x+j,y,-8.775,2.064,1.478,.09,luz)
   b(x+j,y,-8.836,1.963,1.358,.047,vidrio)
  }
 }
 d.orientar()
}

// Rejilla de gres con juntas claras y borde achaflanado. La malla sigue
// la pendiente de la carrera y del patio en vez de elevar el pavimento.
function gres(d){
 if(!d.detalle)return
 const u=89.99,v=-15.704,w=15.09,l=20.821,h=cota(-3846,-1186)
 d.superficie(u,0,v,'Patio de gres de la carrera 49D',T=>{
  const lienzo=document.createElement('canvas')
  lienzo.width=768;lienzo.height=1024
  const g=lienzo.getContext('2d')
  g.fillStyle='#d5b69a';g.fillRect(0,0,768,1024)
  const tonos=['#af684f','#a86650','#b16c55','#ae6651','#a3624e']
  for(let j=0;j<52;j++)for(let i=0;i<39;i++){
   g.fillStyle=tonos[(j*13+i*31+(j*i%13))%tonos.length]
   g.fillRect(i*768/39,j*1024/52,18.64,18.69)
  }
  const pasto=(p)=>{
   g.beginPath()
   for(let i=0;i<p.length;i+=2)g[i?'lineTo':'moveTo'](p[i]*768,p[i+1]*1024)
   g.closePath();g.strokeStyle='#d4c6aa';g.lineWidth=14;g.stroke()
   g.fillStyle='#68813f';g.fill()
  }
  pasto([0,0,.25,0,.241,.306,.113,.47,0,.47])
  pasto([1,0,.608,0,.61,.241,.797,.445,1,.46])
  g.strokeStyle='#ceb9a1';g.lineWidth=9
  for(let i=0;i<=5;i++){
   g.beginPath();g.moveTo(92+i*126,699);g.lineTo(218+i*126,848);g.lineTo(92+i*126,997)
   g.lineTo(-34+i*126,848);g.closePath();g.stroke()
  }
  const map=new T.CanvasTexture(lienzo)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const geometria=new T.PlaneGeometry(w,l,12,16).rotateX(-PI/2)
  const p=geometria.getAttribute('position')
  for(let i=0;i<p.count;i++)p.setY(i,cota(...punto(u+p.getX(i),v+p.getZ(i)))-h+.09)
  geometria.computeVertexNormals()
  return {geometria,map}
 })
}
function patio(d){
 d.orientar(...cruce)
 const b=cajon(d),nivel=cota(-3846,-1186),y=(u,v)=>cota(...punto(u,v))-nivel
 gres(d)
 // La caseta queda lateral al ramal de 4,30 m. Las dos hojas están
 // plegadas hacia el patio para poder entrar desde la 49D.
 const x=85.031,z=-5.384,h=y(x,z)
 b(x,h+1.072,z,2.232,2.667,2.369,hueso)
 b(x,h+2.391,z,2.493,.294,2.713,taupe)
 b(x,h+2.578,z,2.562,.088,2.781,blanco)
 b(x+1.116,h+1.388,z,.104,1.053,1.586,0x6f8281)
 b(x,h+1.368,z+1.187,1.681,1.042,.082,vidrio)
 b(x,h+1.308,z-1.193,1.793,1.849,.083,blanco)
 for(const u of [86.17,91.56]){
  const k=y(u,-5.138)
  b(u,k+.945,-5.111,.253,2.355,.266,blanco)
  b(u,k+2.157,-5.111,.307,.109,.331,luz)
  d.verja(u,k+1.064,-6.434,2.534,1.954,.055,PI/2,luz)
  for(const f of [.114,.841,1.819])b(u,k+f,-6.439,.079,.067,2.561,luz)
  for(let i=0;i<4;i++){
   b(u,k+.969,-5.316-i*.592,.082,1.83,.059,blanco)
   d.dintel(u,k+1.921,-5.612-i*.592,.596,.289,.058,PI/2,luz)
  }
 }
 for(const [u,l]of [[77.242,13.241],[100.642,17.91]]){
  for(let j=0;j<6;j++){
   const t=u+l*((j+.5)/6-.5),k=y(t,-4.941)
   b(t,k+.514,-4.941,l/6+.05,1.394,.199,hueso)
   b(t,k+1.855,-4.941,l/6+.066,.101,.231,blanco)
   b(t-l/12,k+1.389,-4.941,.14,1.111,.217,luz)
   if(d.detalle){
    for(let i=0;i<6;i++)for(const s of [-1,1]){
     const a=t+(i-2.5)*l/36
     d.viga(a-s*l/72,k+1.168,-4.942,a+s*l/72,k+1.836,-4.942,.031,blanco)
    }
    for(let i=0;i<4;i++)b(t,k+2.082+i*.176,-4.927,l/6+.024,.012,.014,bronce)
   }
  }
 }
 for(const [u,v] of [[93.492,-13.294],[85.614,-12.668],[79.377,-23.57],[98.727,-23.89]]){
  const k=y(u,v)
  b(u,k+.967,v,.067,1.95,.069,oscuro)
  b(u,k+1.894,v,.139,.11,.139,bronce)
  d.esfera(u,k+2.082,v,.182,.178,.182,luz)
 }
 for(const [u,v] of [[84.98,-10.872],[83.447,-9.373],[98.067,-10.014],[82.578,-6.323],[100.569,-7.172]]){
  const k=y(u,v)
  b(u,k+.244,v,.594,.579,.601,taupe)
  for(let j=0;j<4;j++)d.mata(u,k+.522,v,j%2?.896:1.042,j*1.54,j%2?0x50772d:0x6b9143)
 }
 for(let k=0;k<10;k++){
  const u=99.054+k*.567,v=-6.315
  d.esfera(u,y(u,v)+.602,v,.523,.632,.496,0x507538)
  if(d.detalle)d.racimo(u,y(u,v)+.874,v-.277,.578,k,0xbf5c48)
 }
 d.orientar()
 for(const [u,v,alto,t]of [[83.574,-11.156,3.384,'palma'],[106.262,-6.991,6.248,'arbol'],[78.458,-23.678,4.535,'palma']])d.arbol(...punto(u,v),alto,t)
}

function destino(id,n,ancla,alturaJuego,perspectivas,alcance,dibujar){
 const t=perspectivas[0]
 return {id,n,dir:'Carrera 49D #102-85',fuente,alcance,dibujar,radio:108,pisosJuego:2,alturaJuego,
  x:t.ojo[0],z:t.ojo[2],a:t.rumbo,elevacion:t.inclinacion,perspectivas,ocultar:[ancla]}
}
export const villaPatio85=[
 {...destino('villa-49d-85','Casas de la 49D · Portería y patio',[-3921.4,-1207.3],7.432,[
  toma('casa','Desde la vía interna',94.438,-16.847,1.65,83.126,-15.814,-.173,43,.69),
  toma('porteria','Hacia la portería',95.45,-21.91,1.82,95.45-10*sin(.487),-21.91+10*cos(.487),.027,65.7,.861),
  toma('calle','Acceso desde la carrera 49D',89.9,6.282,1.65,88.83,-10.14,-.072,43,.815)
 ],'Casa junto a la caseta en la foto de la entrada. Costado izquierdo y parte posterior estimados. Dirección probable por la forma del conjunto.',d=>{gemela(d,false);patio(d)}),
 solidos:[banda(83.88,86.162,-6.584,-4.192),banda(86.029,86.317,-7.761,-4.954),
  banda(91.421,91.695,-7.761,-4.954),banda(70.586,83.879,-5.102,-4.782),
  banda(91.681,109.62,-5.102,-4.782)],
 altosSolidos:[2.642,2.23,2.23,1.911,1.911],alto:2.642},
 destino('villa-49d-gemela','Casas de la 49D · Tres arcos',[-3945.5,-1219.6],7.432,[
  toma('fachada','Zaguán y mirador',84.982,-16.35,1.65,97.421,-16.486,-.044,67,.825),
  toma('balcon','Vista desde la segunda planta',99.875,-20.71,4.879,83.133,-19.171,.055,65,.904)
 ],'Arcos, balcón, garaje y sendero según las vistas del anuncio. Número de casa y caras no visibles pendientes.',d=>gemela(d,true)),
 destino('villa-49d-fondo','Casas de la 49D · Galería del fondo',[-3938,-1200.1],8.12,[
  toma('hilera','Galería y óculos',88.628,-6.968,1.65,88.198,-25.931,-.108,55,1.048)
 ],'Arcos, óculos y portones desde el balcón. Trasera probable con teja, ventana y compresores desde la 49C.',hilera)
]
