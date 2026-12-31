// Juegos de 2014 en el parque de la 51B. La posición entre canchas es
// una hipótesis. Fotografías y métodos en norte/juegos51B.md.
import {rombosVilla} from './parqueVillaSantos.js'
const X=-3275.27143,Z=-1227.52561,A=1.56272
const {sin,cos,PI,min,max,hypot,atan2,abs}=Math,C=cos(A),S=sin(A)
const azul=0x1939ad,mar=0x112585,rojo=0x93222d,metal=0xbbc3c6,crema=0xe4e1cf
export const puntoJuegos51=(u,v)=>[X+C*u+S*v,Z-S*u+C*v]
const local=(x,z)=>[(x-X)*C-(z-Z)*S,(x-X)*S+(z-Z)*C]
const reja=[[-8.48,7.33],[-5.73,7.33],[-2.99,7.33],[-0.22,7.33],[2.15,6.98],[4.26,5.7],[5.72,3.59],[6.82,1.21],[6.82,-1.64],[6.82,-4.89],[6.82,-6.58],[4.15,-6.58],[1.45,-6.58],[-1.18,-6.58],[-3.71,-6.58],[-6.1,-6.58],[-8.48,-6.58],[-8.48,-4.29],[-8.48,-2.01],[-8.48,0.25],[-8.48,2.61],[-8.48,4.96]]
const segmentos=reja.flatMap(([u,v],i)=>{
 // Paso entre la zona blanda y los aparatos amarillos.
 if(i===11)return []
 const [x,z]=reja[(i+1)%reja.length]
 return [[u,v,x-u,z-v,hypot(x-u,z-v)]]
})
export function escenasJuegos51(){
 function vista(vista,nombre,u,v,h,a,inclinacion,campo,encuadre){
  const [x,z]=puntoJuegos51(u,v)
  return {vista,nombre,origen:[X,Z],ojo:[x,h,z],rumbo:a-A,inclinacion,campo,encuadre}
 }
 return [
  vista('toboganes','Juegos de la 51B',-10.03336,10.77577,2.21684,.7915865,.127657,36.5964,.58736),
  vista('escalera','Torre y escalera de aros',17.75943,.7364,4.11303,5.019529,.156853,47.5035,.7324),
  vista('gimnasio','Gimnasio al aire libre',4.91,-7.921,1.64,-.584,.11,49,.765)
 ]
}
export function nivelarJuegos51(cota){
 const r=[],nivel=cota(X,Z)-.19
 for(let x=-3298;x<-3248;x+=2)for(let z=-1248;z<-1213;z+=2){
  const [u,v]=local(x,z),h=cota(x,z)-nivel
  // Dejar el borde del lado de la carrera 51 libre de ajustes.
  const d=hypot(max(0,abs(u+.834)-9.384),max(0,abs(v-.9035)-8.5035))*.091
  const k=min(1,max(0,(u+9.37)/2.21))
  if(k&&abs(h)>d)r.push([x,z,Math.round(1000*(nivel+h+k*(Math.sign(h)*d-h)))])
 }
 return r
}
export function bloqueaJuegos51(x,z,r,y){
 if(abs(x-X)>19+r||abs(z-Z)>18+r||y>5.16)return false
 const [u,v]=local(x,z)
 if(y<1.06)for(const [a,b,h,k,l] of segmentos){
  const t=max(0,min(1,((u-a)*h+(v-b)*k)/(l*l)))
  if(hypot(u-a-h*t,v-b-k*t)<r+.061)return true
 }
 for(const [a,b] of faroles)if(hypot(u-a,v-b)<r+.112)return true
 if(y<2.59)for(const v0 of [-4.26,-1.41,1.47])for(const a of [-6.15,-3.85]){
  if(hypot(u-a,v-v0)<r+.092)return true
 }
 if(y<2.95&&u>-.65-r&&u<4.42+r&&v>-3.25-r&&v<3.78+r)return true
 if(y<1.35&&hypot(u-.99,v-4.52)<r+.89)return true
 if(y<2.13)for(const [a,b,t] of aparatos){
  if(abs(cos(t)*(u-a)-sin(t)*(v-b))<r+1.16&&abs(sin(t)*(u-a)+cos(t)*(v-b))<r+.25)return true
 }
 if(y<.52&&abs(u+6.739)<r+.27&&abs(v+12)<r+1.34)return true
 return false
}
export function pintarJuegos51(g){
 g.save();g.translate(X,Z);g.rotate(-A)
 g.fillStyle='#c59b83';g.fillRect(-9.71,-8.67,18.16,17.42)
 g.fillStyle='#968273';g.fillRect(-7.1,-16.97,11.72,9.16)
 g.fillStyle='#d1aa8c'
 for(let j=0;j<220;j++)g.fillRect(-6.95+11.4*abs(sin(294*j)), -16.87+8.71*abs(sin(j*227)),.125,.086)
 g.beginPath()
 for(const [u,v] of reja)g.lineTo(u,v)
 g.closePath();g.fillStyle='#609e45';g.fill();g.clip()
 g.beginPath()
 g.moveTo(-8,-5.87);g.lineTo(2.52,-5.87);g.quadraticCurveTo(6.29,-5.94,6.26,-1.04)
 g.lineTo(6.24,.91);g.quadraticCurveTo(6.3,4.64,1.52,5.06)
 g.lineTo(-4.81,6.2);g.quadraticCurveTo(-8.42,6.46,-8,-5.87)
 g.fillStyle='#303444';g.fill()
 const colores=['#d3a973','#ca6350','#7a9255']
 for(const [u,v,r,i] of [[-2.65,4.04,1.61,0],[-1.1,-1.26,1.06,0],[-2.26,1,.65,2],
  [4.12,-.24,.54,0],[3.74,1.41,.67,1],[2.93,-2.66,.62,1],[.94,1.27,.43,1],[-6.88,1.42,.47,2],[1.88,3.95,.51,2]]){
  g.beginPath();g.fillStyle=colores[i];g.arc(u,v,r,0,2*PI);g.fill()
 }
 g.lineCap='round';g.lineWidth=.56;g.strokeStyle='#ca6b50'
 for(const v of [-3.75,-1.3,1.13]){
  g.beginPath();g.moveTo(-6.19,v);g.lineTo(-3.84,v);g.stroke()
 }
 g.restore()
}

function juegos(d){
 const b=(x,y,z,w,h,f,c,a=0)=>d.caja(x,y,z,w,h,f,a,c)
 // Dos vanos del columpio entre tres caballetes.
 for(const z of [-4.26,-1.41,1.47])for(const x of [-6.15,-3.85])
  d.viga(x,-.04,z,-5,2.36,z,.044,metal)
 d.viga(-5,2.36,-4.29,-5,2.36,1.51,.051,metal)
 for(const z of [-2.826,.019]){
  b(-5,.396,z,.35,.079,.599,0x353c45)
  for(const s of [-1,1]){
   d.viga(-5,.41,z+s*.261,-5,2.36,z+s*.359,.012,metal)
   d.tronco(-5,2.325,z+s*.359,.064,.065,.14,azul)
  }
 }
 // Sube y baja delante de la torre.
 d.tronco(-2.68,.19,5.26,.183,.142,.409,metal)
 d.viga(-2.68,.407,4.12,-2.68,.366,6.4,.057,metal)
 for(const z of [4.13,6.39]){
  b(-2.68,.463,z,.249,.104,.337,mar)
  d.viga(-2.68,.411,z,-2.68,.694,z,.024,metal)
  d.viga(-2.794,.694,z,-2.566,.694,z,.025,mar)
 }
 // Niveles y pasamanos de la torre.
 for(const [x,z,h] of [[3.2,2.67,1.858],[2.824,-.047,1.638],[1.46,.024,1.063]]){
  b(x,h-.087,z,1.394,.165,1.329,mar)
  for(const a of [-1,1]){
   d.viga(x+.664*a,-.06,z-.617,x+.664*a,h+1.141,z-.617,.045,rojo)
   d.viga(x+.664*a,-.06,z+.617,x+.664*a,h+1.141,z+.617,.045,rojo)
   if(x===2.824||x===3.2&&a>0)d.viga(x+.664*a,h+1.084,z-.617,x+.664*a,h+1.084,z+.617,.059,azul)
   if(d.detalle&&x===3.2&&a<0){
    d.viga(x-.664,h+.986,z+.59*a,x+.664,h+.986,z+.59*a,.049,azul)
    for(let j=-2;j<=2;j++)d.viga(x+j*.253,h,z+.59*a,x+j*.253,h+.986,z+.59*a,.036,azul)
   }
  }
 }
 d.superficie(2.51,2.607,2.696,'Boca azul del tobogán doble',T=>({
  geometria:new T.TorusGeometry(.646,.098,7,15,PI).rotateY(-PI/2).rotateY(.741)
 }),azul)
 // Tubo para gatear. Otra salida gira hacia el tramo de menor altura.
 d.superficie(2.686,2.121,0,'Pasadizo de la torre',T=>{
  const puntos=[[.391,.282,2.063],[.394,.27,1.47],[.191,.119,.743],[-.367,.105,.26],[-1.212,-.504,.096]]
  return {geometria:new T.TubeGeometry(new T.CatmullRomCurve3(puntos.map(p=>new T.Vector3(...p))),20,.488,15)}
 },mar)
 function bajada(puntos,w){
  // Sección transversal abierta. El fondo de la canaleta y ambos
  // cantos conservan su espesor durante el giro.
  const [x,h,z]=puntos[0]
  d.superficie(x,h,z,'Canaleta azul',T=>{
   const linea=new T.CatmullRomCurve3(puntos.map(([u,y,v])=>new T.Vector3(u-x,y-h,v-z)))
   const seccion=[[-w,.193],[-w,.014],[-w*.828,-.061],[w*.828,-.061],[w,.014],[w,.193],
    [w-.056,.193],[w-.067,.054],[.74*w,.011],[-.74*w,.011],[-w+.067,.054],[-w+.056,.193]]
   const p=[],indices=[],n=seccion.length,pasos=d.detalle?18:8
   for(let i=0;i<=pasos;i++){
    const t=i/pasos,q=linea.getPoint(t),v=linea.getTangent(t),l=hypot(v.x,v.z)
    for(let j=0;j<n;j++){
     const [a,b]=seccion[j]
     p.push(q.x+a*v.z/l,q.y+b,q.z-a*v.x/l)
     if(i<pasos){
      const m=i*n+j,o=i*n+(j+1)%n
      indices.push(m,o,m+n,o,o+n,m+n)
     }
    }
   }
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(indices)
   const geometria=g.toNonIndexed()
   geometria.computeVertexNormals()
   return {geometria}
  },azul)
  const [u,y,v]=puntos[puntos.length-1]
  d.tronco(u,y*.5,v,.044,.038,y,metal)
 }
 for(const a of [-.217,.217])bajada([[2.921+a,1.846,2.905+a],[2.606+a,1.804,3.22+a],
  [1.645+a,.54,4.192+a],[1.279+a,.293,4.545+a],[.919+a,.268,4.855+a]],.219)
 bajada([[1.418,1.04,.241],[1.278,1.02,.495],[1.397,.425,.991],[1.263,.252,1.246],[.921,.224,1.387]],.254)
 bajada([[2.823,1.617,-.335],[2.851,1.472,-.753],[2.873,.479,-1.974],[2.91,.261,-2.3],[2.934,.24,-2.666]],.318)
 for(let j=0;j<6;j++)b(.058+j*.208,.089*(j+1),-.092,.21,.178*(j+1),.694,0x606b84)
 for(const s of [-1,1]){
  d.viga(.043,.185,s*.372,.043,1.028,s*.372,.031,rojo)
  d.viga(.043,1.028,s*.372,1.276,1.91,s*.372,.031,metal)
 }
 // Escalera de aros y bajada helicoidal vistas desde el lado del gimnasio.
 d.viga(3.669,0,-.175,3.494,1.68,-.152,.039,metal)
 for(let j=0;j<5;j++){
  d.superficie(3.677-j*.038,.15+j*.304,-.174,'Peldaño de aros',T=>({
   geometria:new T.TorusGeometry(.289,.021,4,13).rotateX(PI/2)
  }),metal)
 }
 d.superficie(3.73,0,1.419,'Tubo de espiral',T=>{
  const puntos=[]
  for(let j=0;j<=38;j++){
   const a=4*PI*j/38
   puntos.push(new T.Vector3(.211*cos(a),j*2.11/38,.211*sin(a)))
  }
  return {geometria:new T.TubeGeometry(new T.CatmullRomCurve3(puntos),43,.113,6)}
 },azul)
 d.viga(3.73,0,1.419,3.73,2.77,1.419,.046,rojo)
 d.viga(3.73,2.77,1.419,3.48,2.77,.597,.037,metal)
}

const faroles=[[5.71,.64],[11.7,-1.92],[-7,-5.5]]
const aparatos=[[1.52,-13.05,.15],[-3.72,-14.87,.097],[1.16,-9.52,-.213],[-3.49,-10.14,-.411]]
function gimnasio(d){
 const amarillo=0xe9af15,rojo=0xa21425,goma=0x272122
 aparatos.forEach(([u,v,a],i)=>{
  d.orientar(...puntoJuegos51(u,v),A+a)
  d.caja(0,.008,0,.55,.088,.56,0,0xc8ae85)
  d.tronco(0,.101,0,.171,.13,.136,goma)
  if(i===0||i===3){
   d.viga(0,.16,0,0,2.055,0,.068,rojo)
   d.viga(-.358,.313,0,.358,.313,0,.045,rojo)
   d.tronco(0,1.94,0,.118,.12,.213,amarillo)
   for(const s of [-1,1]){
    for(const y of [.175,.408])d.viga(.34*s,y,0,.915*s,y,0,.029,amarillo)
    d.viga(.917*s,.058,0,.917*s,.499,0,.033,amarillo)
    d.caja(.935*s,.5,0,.465,.064,.371,0,amarillo)
    d.viga(.71*s,.49,0,.673*s,.937,0,.04,amarillo)
    d.caja(.675*s,.787,0,.06,.29,.281,0,amarillo)
    d.viga(.742*s,.4,0,.321*s,1.719,0,.024,amarillo)
    d.viga(.319*s,1.722,0,1.038*s,1.954,0,.031,amarillo)
    d.viga(1.04*s,1.953,-.189,1.04*s,1.953,.189,.034,goma)
    for(let k=0;k<4;k++){
     const t=k*PI/8,j=t+PI/8
     d.viga(.336*s*sin(t),1.715+.26*cos(t),0,.336*s*sin(j),1.715+.26*cos(j),0,.038,amarillo)
    }
    for(const y of [1.71,.392])d.esfera(s*(y>1?.315:.742),y,.037,.033,.034,.017,goma)
   }
  }else{
   d.viga(0,.151,0,0,.421,0,.066,rojo)
   for(const s of [-1,1]){
    d.viga(0,.272,0,.516*s,.479,0,.051,rojo)
    d.viga(.516*s,.479,0,.579*s,.85,0,.045,amarillo)
    d.viga(.573*s,.863,-.22,.573*s,.863,.22,.032,amarillo)
    d.viga(.553*s,.83,.22,.697*s,1.486,.22,.026,amarillo)
    d.viga(.553*s,.83,-.22,.697*s,1.486,-.22,.026,amarillo)
    for(const t of [-1,1])d.caja(.345*s,.677+s*t*.127,.178*t,.288,.044,.145,0,amarillo)
   }
  }
 })
}
function sendero(d){
 faroles.forEach(([u,v],j)=>{
  d.orientar(...puntoJuegos51(u,v),A)
  const h=j===1?5.082:4.51
  d.tronco(0,.271,0,.099,.081,.607,metal)
  d.viga(0,.021,0,0,h-.604,0,.042,crema)
  for(const t of [-1,1])d.viga(0,h-.68,0,0,h,t*.184,.018,crema)
  d.caja(0,h,0,.234,.096,.461,0,metal)
  d.caja(0,h-.055,0,.188,.035,.411,0,crema)
  if(j===1){
   // Pendón con los anillos de color de la bandera de Barranquilla.
   d.caja(0,3.58,-.327,.029,1.241,.591,0,mar)
   for(const [h,w,c,x] of [[1.146,.53,0xa62034,.017],[.948,.39,0xf2d33d,.022],[.785,.192,0x13784b,.027]])
    d.caja(x,3.58,-.327,.007,h,w,0,c)
   for(const k of [-1,0,1])d.viga(.039,3.58+.067*sin(k),-.327+.067*cos(k),.039,3.58-.067*sin(k),-.327-.067*cos(k),.009,crema)
  }
 })
 d.orientar(X,Z,A)
 for(let j=0;j<20;j++){
  d.mata(-5.52+j*.515,0,8.17+sin(j)*.124,.298,j,0x657c33)
  const z=-5.72+j*.386
  d.mata(8.02+.084*z,0,z,.32,j,0x56732d)
  if(d.detalle)d.mata(8.681+.133*z,0,z+.134,.223,j,0x94ac30)
 }
 d.orientar(...puntoJuegos51(-6.739,-12),A+PI/2)
 d.caja(0,.439,0,2.68,.156,.541,0,0xbab196,'lavado')
 for(const t of [-1,1])d.caja(.994*t,.171,0,.186,.471,.491,0,0xbab196,'lavado')
 d.orientar()
 // En la vista desde la escalera, el tronco de la izquierda queda junto
 // al borde de la malla y la copa se abre sobre las ventanas de la 51.
 for(const [u,v,h] of [[11.74,-6.43,8.21],[7.36,3.812,16.56],[-8.62,-8.426,8.83],[-9.27,-15.22,7.19],[5.47,-16.35,8.79]]){
  d.arbol(...puntoJuegos51(u,v),h)
 }
}
export function dibujarJuegos51(d){
 d.orientar(X,Z,A)
 juegos(d)
 for(const [u,v] of reja)d.viga(u,-.198,v,u,1.032,v,.028,mar)
 for(const [x,z,u,v,l] of segmentos){
  // Se conserva la cota de la zona blanda también en los tramos oblicuos.
  d.orientar(X,Z,A+atan2(-v,u))
  const m=(x*u+z*v)/l+l/2,n=(z*u-x*v)/l
  d.caja(m,.018,n,l,.352,.115,0,0xc7baa2)
  for(const y of [.19,1])d.viga(m-l/2,y,n,m+l/2,y,n,.024,mar)
  rombosVilla(d,m,n,l,.788,.19,true)
 }
 gimnasio(d)
 sendero(d)
}
