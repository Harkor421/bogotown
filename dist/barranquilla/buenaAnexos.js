// Altos de Bonavista. Planta general del proyecto y encaje en la huella
// OSM 682830839 documentados en source/barranquilla/norte/buenaAnexos.md.
// El módulo no modifica los accesos del conjunto ni las torres de Brizo.
const {sin,cos,PI,atan2,hypot}=Math
const salon=[-2657.95,-1986.45,-.288]
const marfil=0xf4f1e9,sombra=0x414641,aluminio=0xb1bcb9
const arena=0xd7ba93,rojo=0xbd2023,teca=0xaa7546,gris=0x827f79
const pares=[-1,1],nivel=.672
const sitio=(u,v)=>{
 const [x,z,a]=salon
 return [x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
}
const vaso=[[11.07,7.02],[16.71,10.48],[24.14,-2.19],[18.5,-5.65],
 [17.51,-4.64],[14.95,-6.17],[12.87,-3.07],[15.42,-1.36]]
const solido=Float32Array.from(vaso.flatMap(p=>sitio(...p)))
function edificio(d,b){
 // El plano muestra el salón principal hacia la terraza y un cuerpo
 // pequeño detrás. Los huecos, acabados y alturas son interpretaciones.
 b(0,-.4,0,12.42,2.07,12.21,arena)
 b(0,.58,0,12.39,.171,12.17,0xbc9977)
 b(1.97,2.32,.62,7.98,3.52,9.54,marfil)
 b(-3.76,2.08,-2.57,3.58,3.15,3.16,0xe5dfd3)
 b(-3.76,3.76,-2.57,3.85,.213,3.46,marfil)
 b(-3.83,2.85,-.981,2.2,.667,.101,0x58727b)
 b(1.94,4.12,.62,8.61,.34,10.16,marfil)
 b(1.94,4.29,.62,8.07,.094,9.58,0xaaa499)
 b(6.057,2.15,.62,.28,3.01,8.73,sombra)
 for(let j=0;j<6;j++){
  const v=.62+1.417*(j-2.5)
  const c=[0x47747a,0x65878d,0x36595f,0x335960,0x5f7c86,0x80a1a3][j]
  b(6.199,2.25,v,.084,2.77,1.366,c)
  if(d.detalle)b(6.265,2.23,v-.707,.069,2.84,.057,aluminio)
 }
 for(const s of pares){
  const z=.62+s*4.79
  b(6.05,2.31,.62+s*4.46,.366,3.31,.568,marfil)
  b(1.99,2.43,z,6.82,2.33,.125,0x4a6974)
  b(1.99,1.17,z,7.13,.146,.33,marfil)
  if(!d.detalle)continue
  for(let j=-2;j<=2;j++)b(1.99+1.11*j,2.43,z+s*.063,.071,2.34,.092,aluminio)
  b(1.99,3.037,z+s*.074,6.87,.061,.08,aluminio)
  b(6.35,1.87,.62+s*.166,.059,.854,.049,marfil)
  b(-3.71,2.32,-2.53+1.61*s,2.02,.79,.084,0x60828a)
 }
 if(d.detalle){
  b(6.269,3.028,.62,.074,.068,8.52,aluminio)
  b(6.28,.763,.62,.299,.143,8.49,0xc6b8a5)
  for(let i=0;i<4;i++)b(-3.66,.372-i*.113,6.27+i*.365,2.31,.348,.373,0xd2bd9e)
 }
}
function contorno(g){
 g.beginPath()
 vaso.forEach(([u,v],j)=>j?g.lineTo(u,v):g.moveTo(u,v))
 g.closePath()
}
function mosaico(g,W,H){
 g.scale(W/20.46,H/20.6)
 g.translate(-6.21,7.91)
 g.fillStyle='#b78b67';g.fillRect(6.21,-7.91,20.46,20.6)
 const colores=['#d1aa84','#e5c59c','#deb88f','#d8b58b','#dbb48b']
 for(let j=0;j<51;j++)for(let k=0;k<50;k++){
  g.fillStyle=colores[(j*j+3*k+Math.floor(j/3))%5]
  g.fillRect(6.21+.417*k,-7.91+.413*j,.398,.396)
 }
 g.save()
 contorno(g);g.clip()
 const agua=g.createLinearGradient(14,-5,19,9)
 agua.addColorStop(0,'#6acbc8');agua.addColorStop(.39,'#208da6')
 agua.addColorStop(.72,'#359fbb');agua.addColorStop(1,'#53c6cd')
 g.fillStyle=agua;g.fillRect(10,-7,15,19)
 // Las juntas del mosaico siguen el eje del vaso, girado con respecto
 // a la terraza. Los reflejos se mantienen estables al mover la cámara.
 g.save();g.translate(17.61,2.47);g.rotate(.54)
 g.beginPath()
 for(let j=-55;j<=55;j++){
  const u=j*.185
  g.moveTo(-10,u);g.lineTo(10,u);g.moveTo(u,-10);g.lineTo(u,10)
 }
 g.strokeStyle='rgba(206,249,249,.28)';g.lineWidth=.012;g.stroke()
 g.restore()
 g.beginPath()
 for(let i=0;i<68;i++)for(let j=0;j<88;j++){
  const x=10+.18*j,z=-7+.273*i
  const u=x+.121*sin(z*4.2+x*2.3),v=z+.084*cos(x*4-z*3.4)+.041*sin(x*6+z*2)
  if(j===0)g.moveTo(u,v)
  else g.lineTo(u,v)
 }
 for(let j=0;j<44;j++)for(let i=0;i<100;i++){
  const x=10+.36*j,z=-7+.19*i
  const u=x+.075*sin(z*5.6+x*3.8)+.05*cos(z*3+x*6),v=z+.081*cos(x*4-z*3.4)
  if(i===0)g.moveTo(u,v)
  else g.lineTo(u,v)
 }
 g.strokeStyle='rgba(198,251,248,.13)';g.lineWidth=.079;g.stroke()
 g.strokeStyle='rgba(239,255,252,.26)';g.lineWidth=.017;g.stroke()
 contorno(g);g.lineWidth=.41;g.strokeStyle='#19597096';g.stroke()
 g.restore()
}
function piscina(d,b){
 b(16.44,-.32,2.39,20.46,1.97,20.6,arena)
 if(d.detalle)d.losa(16.44,nivel,2.39,20.46,20.6,mosaico,true)
 else{
  b(17.71,nivel-.027,2.415,6.64,.084,14.69,0x2c9faa,-.54)
  b(15.21,nivel-.016,-3.746,3.06,.073,3.73,0x56babf,-.54)
 }
 for(let j=0;j<vaso.length;j++){
  const [x,z]=vaso[j],[X,Z]=vaso[(j+1)%vaso.length]
  const l=hypot(X-x,Z-z),a=atan2(z-Z,X-x),c=cos(a),s=sin(a)
  const n=d.detalle?Math.ceil(l/.64):1
  for(let i=0;i<n;i++){
   const u=l*(i+.5)/n
   b(x+c*u+s*.117,nivel+.032,z-s*u+c*.117,l/n-.009,.083,.277,i%3?0xead6b6:0xe6cdab,a)
  }
  if(!d.detalle||j!==1&&j!==6)continue
  const p=(u,h,v)=>[x+u*c+v*s,nivel+h,z-u*s+v*c]
  for(const lado of pares){
   const u=l*.5+lado*.309
   d.tronco(...p(u,.241,.429),.036,.036,.55,aluminio)
   d.tronco(...p(u,.241,-.242),.036,.036,.55,aluminio)
   const arco=t=>p(u,.503+.327*sin(t),.094+.336*cos(t))
   for(let k=0;k<10;k++)d.viga(...arco(k*PI/10),...arco((k+1)*PI/10),.034,aluminio)
  }
 }
}
function mesa(d,b,x,z){
 d.tronco(x,1.97,z,.044,.044,2.76,teca)
 d.tronco(x,3.097,z,1.568,.28,.497,rojo)
 d.tronco(x,2.836,z,1.568,1.568,.097,0xa91d23)
 d.tronco(x,1.39,z,.544,.544,.075,teca)
 if(!d.detalle)return
 d.tronco(x,3.365,z,.255,.069,.095,0xb41d24)
 for(let j=0;j<8;j++){
  const a=PI*(j+.5)/4
  d.viga(x,3.266,z,x+cos(a)*1.533,2.759,z+sin(a)*1.533,.018,0x70452b)
 }
 for(const s of pares)for(const r of pares){
  const a=atan2(s,r),u=x+s*.662,v=z+r*.662
  b(u,1.109,v,.51,.068,.46,teca,a)
  for(const k of pares){
   b(u+k*cos(a)*.213,.911,v-k*sin(a)*.213,.048,.479,.287,0x88542f,a)
   b(u+s*.147,1.414+k*.088,v+r*.147,.501,.116,.053,teca,a)
  }
 }
}
function tumbona(d,b,x,z){
 b(x,.975,z,.762,.155,1.837,teca,-.54)
 if(!d.detalle)return
 for(let j=0;j<9;j++){
  const v=(j-4)*.216
  b(x-.514*v,1.071+Math.max(0,v-.18)*.89,z+.858*v,.804,.084,.196,0xe7cda8,-.54)
 }
 for(const s of pares){
  const u=x+.274*s,v=z+.164*s
  b(u,.837,v,.087,.294,1.193,teca,-.54)
  d.viga(u,1.07,v,u-.476,1.67,v+.796,.045,teca)
 }
}
function dibujar(d){
 d.orientar(...salon)
 const b=(x,y,z,w,h,f,t,a=0)=>d.caja(x,y,z,w,h,f,a,t)
 edificio(d,b)
 piscina(d,b)
 for(const p of [[8.82,-2.73],[11.63,-1.56],[9.54,.79]])mesa(d,b,...p)
 for(const p of [[10.84,8.889],[11.879,9.524],[12.915,10.156],[13.952,10.791]])tumbona(d,b,...p)
 // Palmeras del borde exterior. Sus raíces toman la cota del terreno.
 d.orientar()
 for(const [x,z,h] of [[27.46,-4.77,6.94],[28.71,-1.17,7.83],[26.82,5.12,6.68],[23.67,13.92,7.43],[17.14,14.87,5.96],[6.23,-9.04,6.73]]){
  d.arbol(...sitio(x,z),h,'palma')
 }
}
const [x,z]=sitio(25.31,7.73),[X,Z]=sitio(5.95,-1.13)
export const buenaAnexos=[{
 id:'buena-bonavista-salon',n:'Altos de Bonavista · Salón y piscina',dir:'Calle 99 #58-112',
 x,z,a:atan2(X-x,z-Z),elevacion:.076,aPie:true,radio:99,
 fuente:'https://image3.slideserve.com/6495905/slide6-l.jpg',
 alcance:'Planta y perspectiva de proyecto',alturaJuego:4.34,pisosJuego:1,
 ocultar:[salon.slice(0,2)],solidos:[solido],alto:.85,dibujar
}]
