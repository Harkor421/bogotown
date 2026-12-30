// El Encanto, carrera 53 #90B-42. Véase rioAnexosEncanto.md.
import {puntoEncanto} from './rioEncantoPatio.js'
const {PI,sin,cos,atan2,hypot}=Math,A=atan2(.8,.6)
const cal=0xf3ead7,coral=0xe0af9e,barro=0xb05e47,marco=0xf7f4e9,metal=0x929e9d
// Espejo de agua en metros. Se conserva el polígono del mapa incluso a distancia.
export const vasoEncanto=[[-1.06,-4.58],[-4.98,-4.14],[-6.94,-2.92],[-9.04,-1.22],
 [-9.42,1.44],[-8.18,3.26],[-6.5,5],[-4.72,6.04],[-1.7,6.4],[8.9,6.2],
 [11.02,4.36],[11.96,2.78],[12.62,.16],[11.6,-2.2],[9.92,-4.44]]
function baldosas(g,W,H){
 let semilla=717
 const azar=()=>((semilla=Math.imul(1664525,semilla)+1013904223>>>0)/4294967296)
 g.save()
 g.scale(W/25.6,H/14.72)
 g.translate(11.2,6.56)
 g.fillStyle='#ad9a81'
 g.fillRect(-12,-7,27,16)
 const tonos=['#d6c4a7','#dbc9ac','#e2d2b7','#e1d1b4','#d9c6a7','#decdaf']
 for(let j=-11;j<=12;j++)for(let i=-18;i<=22;i++){
  g.fillStyle=tonos[Math.floor(azar()*6)]
  g.fillRect(i*.64,j*.64,.625,.623)
 }
 g.beginPath()
 for(const [x,z] of vasoEncanto)g.lineTo(x,z)
 g.closePath()
 g.lineJoin='round'
 g.lineWidth=.929;g.strokeStyle='#efdfc3';g.stroke()
 g.lineWidth=.103;g.strokeStyle='#4d807e';g.stroke()
 g.clip()
 const agua=g.createLinearGradient(-8,1.2,11,1)
 for(const [p,c] of [[0,'#92d8c8'],[.23,'#55c5c3'],[.57,'#2ea8b5'],[1,'#147f9d']])agua.addColorStop(p,c)
 g.fillStyle=agua;g.fillRect(-12,-7,27,16)
 // La cuadrícula y los escalones van por debajo del reflejo animado de vidrios.js.
 g.strokeStyle='rgba(240,255,247,.14)';g.lineWidth=.014;g.beginPath()
 for(let i=-40;i<=53;i++){
  g.moveTo(i*.25,-5);g.lineTo(i*.25,7)
  if(i>=-20&&i<=26){g.moveTo(-10,i*.25);g.lineTo(13,i*.25)}
 }
 g.stroke()
 for(let j=0;j<4;j++){
  g.fillStyle='rgba(185,240,225,.16)';g.fillRect(-10,-3,3.19-.39*j,8)
  g.fillStyle='rgba(40,126,132,.45)';g.fillRect(-6.81-.39*j,-3,.053,8)
 }
 g.lineWidth=.041;g.strokeStyle='rgba(223,255,241,.21)'
 for(let j=0;j<1000;j++){
  const x=-9.6+22.4*azar(),z=-4.61+11.3*azar(),r=.065+azar()*.218
  g.beginPath();g.ellipse(x,z,r*1.68,r,-.31,azar()*PI,PI*(1.16+azar()*.71));g.stroke()
 }
 g.restore()
}
function piscina(d){
 d.orientar(-2271,-1374,A)
 d.caja(1.6,-.079,.8,25.6,.225,14.72,0,0xd9c6a7)
 if(d.detalle)d.losa(1.6,.066,.8,25.6,14.72,baldosas,true)
 else d.superficie(0,.06,0,'El Encanto · espejo de agua',T=>{
  const forma=new T.Shape(vasoEncanto.map(([x,z])=>new T.Vector2(x,-z)))
  return {geometria:new T.ShapeGeometry(forma).rotateX(-PI/2)}
 },0x3899a8)
 for(const [k,[x,z]] of vasoEncanto.entries()){
  const [X,Z]=vasoEncanto[(k+1)%vasoEncanto.length],a=atan2(z-Z,X-x),l=hypot(X-x,Z-z)
  d.caja((x+X)/2+.154*sin(a),.063,(z+Z)/2+.154*cos(a),l+.126,.145,.306,a,cal)
 }
 if(!d.detalle)return
 for(const u of [2.17,8.09]){
  const v=-4.58+.14*(u+1.06)/10.98
  for(const x of [u-.271,u+.271]){
   d.viga(x,.13,v-.451,x,.719,v-.451,.025,metal)
   d.viga(x,.074,v+.195,x,.719,v+.195,.025,metal)
   const punto=a=>[x,.719+sin(a)*.233,v-.128+cos(a)*.323]
   for(let j=0;j<9;j++)d.viga(...punto(j*PI/9),...punto((j+1)*PI/9),.025,metal)
  }
 }
 // Canaleta de rebose por el lado largo y remates de las juntas.
 for(const v of [-5.522,7.253]){
  d.planta('encanto-canaleta',3.94,.073,v,0,1,b=>{
   b(0,0,0,9.8,.011,.131,0x998d7b)
   for(let j=-82;j<=82;j++)b(j*.059,.008,0,.038,.012,.135,cal)
  })
 }
}

// La planta que mira al agua tiene un saliente al sureste.
// Los huecos, alturas y materiales de los tres cuerpos son estimados.
const centros=[[-2252.2,-1398.1],[-2254.7,-1419.5],[-2217.9,-1389.8]]
function cuerpo(d,w,f,n){
 const h=n===2?5.167:2.738,l=w*.5,v=f*.5
 const caja=(x,y,z,b,a,p,c)=>d.caja(x,y,z,b,a,p,0,c)
 caja(0,h*.5-.22,0,w,h+.44,f,coral)
 caja(0,-.092,0,w+.124,.621,f+.117,0xb28f77)
 caja(0,h-.119,0,w+.37,.231,f+.37,cal)
 d.tejado(0,h-.011,0,w+.423,n===2?.844:.598,f+.437,barro)
 if(n===2){
  caja(-1.402,2.413,4.473,5.759,5.579,3.021,0xdfaa99)
  caja(-1.402,5.004,4.495,6.028,.214,3.297,cal)
  d.tejado(-1.402,5.112,4.484,6.102,.621,3.331,barro)
  caja(0,2.714,0,w+.177,.18,f+.155,cal)
 }
 // Fachada lateral, orientada hacia la piscina y la zona verde.
 for(const s of [-1,1]){
  for(let j=0;j<n;j++){
   const z=v*.46,y=j*2.503+1.472
   for(const k of [-1,1]){
    const puerta=k===-1&&!j&&s===-1
    const altura=puerta?2.301:1.463,centro=puerta?1.155:y
    caja(s*(l+.016),centro,k*z,.057,altura,1.464,puerta?0x50483f:0x394852)
    if(!d.detalle)continue
    if(!puerta)d.cristalClaro(s*(l+.051),centro,k*z,.013,altura,1.427,0xa0c1c3)
    for(let a=-1;a<=1;a++)caja(s*(l+.073),centro,k*z+a*.733,.091,altura+.042,.052,marco)
    for(const a of [-1,1])caja(s*(l+.084),centro+a*altura*.5,k*z,.186,.083,1.577,cal)
    if(puerta)caja(s*(l+.119),.968,k*z+.124,.071,.352,.052,metal)
   }
  }
 }
 for(let j=0;j<n;j++)for(const s of [-1,1]){
  const columnas=n===2?7:2
  for(let i=0;i<columnas;i++){
   let u=w*((i+.5)/columnas-.5),y=1.556+2.511*j,t=s*v
   if(n===2&&s===1&&u>=-4.85&&u<1.94){t=5.983;u=-3.241+(i-1)*1.821}
   caja(u,y,t+s*.022,1.23,1.262,.083,0x415059)
   if(d.detalle){
    caja(u,y,t+s*.076,.047,1.271,.072,marco)
    caja(u,y+.329,t+s*.081,1.282,.044,.066,marco)
    caja(u,y-.648,t+s*.084,1.404,.094,.34,cal)
    caja(u,y+.697,t+s*.084,1.462,.114,.374,cal)
   }
  }
 }
}
function anexos(d){
 piscina(d)
 d.orientar(...puntoEncanto(30.595,-.91),A-.022)
 cuerpo(d,15.272,6.014,2)
 d.bajoMarquesina(-8.498,2.595,0,1.957,.156,5.967,cal)
 for(const s of [-1,1]){
  d.caja(-9.291,1.117,s*2.72,.228,2.879,.23,0,cal)
  if(d.detalle){
   d.caja(-9.29,.311,s*2.72,.355,.684,.351,0,0xb18367)
   d.caja(-9.29,2.424,s*2.72,.383,.209,.382,0,coral)
  }
 }
 d.orientar(...centros[1],atan2(4,3.1))
 cuerpo(d,5.055,9.454,1)
 d.orientar(...centros[2],atan2(3.2,2.1))
 cuerpo(d,3.803,3.902,1)
 d.orientar()
}
const [x,z]=puntoEncanto(17.43,-.161)
function vista(id,nombre,u,v,altura,i,j,y,campo){
 const [x,z]=puntoEncanto(u,v),[X,Z]=puntoEncanto(i,j)
 return {vista:id,nombre,origen:[-2271,-1374],ojo:[x,altura,z],
  rumbo:atan2(X-x,z-Z),inclinacion:atan2(altura-y,hypot(X-x,Z-z)),campo}
}
export const rioAnexosEncanto=[{
 id:'riomar-encanto-piscina',n:'El Encanto · piscina y anexos',
 dir:'Carrera 53 #90B-42 · Altos de Riomar',x,z,a:PI/2-A,radio:153,aPie:true,
 elevacion:-.092,ocultar:centros,fuente:'https://www.openstreetmap.org/way/1002762020',
 alcance:'La piscina y los tres cuerpos vecinos siguen sus plantas del mapa. Las galerías del conjunto no confirman la forma de las fachadas de estos anexos. Ventanas, techos, colores y escalas del agua estimados.',
 perspectivas:[vista('piscina','Desde el extremo del andén',14.065,1.042,1.693,3.05,.44,.067,67),
  vista('patio','Entre los dos bloques',-14.95,-9.332,9.074,5.501,.212,.066,57),
  vista('alero','Pórtico junto al agua',15.91,5.92,1.681,23.11,.332,2.22,61)],
 dibujar:anexos
}]
