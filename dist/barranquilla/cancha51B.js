import {escenasJuegos51,bloqueaJuegos51,dibujarJuegos51,pintarJuegos51,nivelarJuegos51} from './juegos51B.js'
// Parque Villa Santos, franja junto a la 51B. Véase norte/cancha51B.md.
// La capa base conserva el cuadrilátero de juego, sin identificador de OSM.
// Esta clave es local y se usa únicamente en la lista de parques.
import {porticoVilla,pintarPistaMultiple} from './parqueVillaSantos.js'
const {sin,cos,abs,hypot,min,max,PI}=Math
const X=-3320.9,Z=-1242.5,A=.07272,C=cos(A),S=sin(A)
const plata=0xc2c1b7,marfil=0xf5f2e8,piedra=0xbdb19d
export const idCancha51B=-510098
export const punto51B=(u,v)=>[X+C*u+S*v,Z-S*u+C*v]
const plano=(x,z)=>[(x-X)*C-(z-Z)*S,(x-X)*S+(z-Z)*C]
const decimos=p=>p.flatMap(([u,v])=>punto51B(u,v).map(n=>Math.round(10*n)))
export function hayCancha51B(red){
 return red.areas?.get(-13005)?.some(({t,p})=>t===3&&p.length===10&&
  abs((p[0]+p[4])*.5-X)<.1&&abs((p[1]+p[5])*.5-Z)<.1)
}
export function crearCancha51B(){
 const borde=[[-26,-19.25],[-17.8,-18.3],[23,-9.85],[57,-2.6],[58,31.8],[49,28.79],[42.1,28.57],[34,33.1],[23,31],[23,15],[0,18],[-17,22],[-26,22]]
 const area=Math.round(abs(borde.reduce((s,[x,z],i)=>{
  const [u,v]=borde[(i+1)%borde.length]
  return s+x*v-z*u
 },0))/2)
 // Los ejes de los caminos ya existen en vias*.bin.
 return [idCancha51B,'Villa Santos · cancha de la 51B',decimos(borde),
  [...punto51B(-16.55,12.73),X,Z],punto51B(-17.5,-26.4),
  [['pitch','multi',X,Z,16.44,30.28,PI/2+A,idCancha51B]],[],area]
}
export function vistasCancha51B(){
 function vista(vista,nombre,u,v,h,a,b,campo,encuadre){
  const [x,z]=punto51B(u,v)
  return {vista,nombre,origen:[X,Z],ojo:[x,h,z],rumbo:a-A,inclinacion:b,campo,encuadre}
 }
 return [
  vista('balcones','Cancha y Balcones del Parque',-21.31244,17.03691,1.77449,.849574,-.12201,46.9471,.65107),
  vista('canasta','Bajo la canasta',5.54,2.36,1.62,1.216,-.185,57,.727),
  vista('banca','Jardín junto al sendero',-18.8,18.71,1.57,.86783,.19425,51,.78),
  ...escenasJuegos51()
 ]
}
export function nivelarCancha51B(cota){
 const nodos=[],nivel=cota(X-5.65,Z)
 for(let x=-3382;x<=-3276;x+=2)for(let z=-1276;z<=-1206;z+=2){
  const [u,v]=plano(x,z)
  // Rampa de transición acotada desde el borde de la placa. Se
  // conserva la cota original en cuanto entra en el margen.
  const r=hypot(max(0,abs(u)-17.25),max(0,abs(v)-10.37))
  const h=cota(x,z)-nivel,dh=r*.091
  // Franja de transición antes del borde sur de la 51B.
  const t=min(1,max(0,(v+18.14-.17*u-.029*min(0,u))/4.4))
  if(t>0&&abs(h)>dh)nodos.push([x,z,Math.round(1000*(nivel+h+t*(Math.sign(h)*dh-h)))])
 }
 return nodos.concat(nivelarJuegos51(cota))
}
export function pintarCancha51B(g){
 g.save()
 g.translate(X,Z);g.rotate(-A)
 g.fillStyle='#c8b393';g.fillRect(-16.21,-9.58,32.42,20.84)
 g.fillStyle='#d9c8b0';g.fillRect(-21.4,10.26,11.2,7.01)
 g.fillStyle='#7b9647';g.fillRect(-13.08,9.06,11.02,1.77)
 g.scale(30.28/29.8,16.44/18)
 pintarPistaMultiple(g)
 g.restore()
 pintarJuegos51(g)
}
const trasera=u=>-15+.2*(u+18)
export function barrera51B(x,z,r,y){
 if(bloqueaJuegos51(x,z,r,y))return true
 if(abs(X-x)>26+r||abs(Z-z)>20+r||y>3.14)return false
 const [u,v]=plano(x,z),a=abs(u)
 if(y<3.12&&abs(a-14.95)<r+.142&&abs(v)<r+8.21)return true
 if(y<2.08&&a>12.76-r&&a<14.69+r&&abs(abs(v)-1.5)<.056+r)return true
 if(y<1.9&&u> -14-r&&u<7.56+r&&v>=trasera(u)-r-.11&&v<=-8.97+r)return true
 if(y<.91&&abs(u+14.41-.124*(v-14.99))<.31+r&&abs(v-14.99)<1.29+r)return true
 if(y<1.15&&hypot(u+12.63,v-9.46)<.23+r)return true
 return hypot(u+1.86,v-9.87)<r+.41||hypot(u+18.75,v-10.64)<r+.46
}

function talud(d){
 const ancho=21.56,paso=ancho/7
 // Junta del murete, talud y cuatro travesaños. El murete termina
 // antes de la senda diagonal, sin cerrarla en la esquina.
 d.caja(-3.22,.197,-9.112,ancho,.664,.277,0,piedra,'lavado')
 d.caja(-3.22,.546,-9.112,ancho+.024,.062,.299,0,0xd5cfbd)
 for(let i=0;i<=7;i++){
  const u=-14+paso*i,v=trasera(u)
  d.viga(u,.685,v,u,1.968,v,.036,plata)
  if(i===7)break
  const x=u+paso,z=trasera(x)
  for(const h of [1.169,1.422,1.675,1.928])d.viga(u,h,v,x,h,z,.027,plata)
  if(d.detalle&&i)d.caja(u,.255,-8.966,.022,.533,.008,0,0x897b65)
 }
 d.superficie(0,0,0,'Talud frente a la carrera 51B',T=>{
  const g=new T.BufferGeometry(),p=[]
  for(const x of [-14,7.56]){
   const v=trasera(x)-.11
   p.push(x,-.2,-9.17,x,.524,-9.17,x,.953,v,x,-.42,v)
  }
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setIndex([0,4,5,0,5,1, 1,5,6,1,6,2, 2,6,7,2,7,3, 0,1,2,0,2,3, 4,7,6,4,6,5])
  const geometria=g.toNonIndexed()
  geometria.computeVertexNormals()
  return {geometria}
 },0x78823e)
 for(let j=0;j<27;j++){
  const x=-13.55+j*.765,z=trasera(x)+.27
  d.mata(x,.84,z,.42+.17*sin(j*2.15),j,0x45642c)
  if(j>=7&&j<=10&&d.detalle)d.racimo(x,1.27,z+.223,.309,j,0xb02767)
 }
}
function sendero(d){
 // Eje corto del respaldo, zona del asiento libre de respaldo y apoyos.
 d.orientar(...punto51B(-14.41,14.99),A-1.447)
 d.caja(0,.407,0,2.54,.139,.484,0,piedra,'lavado')
 d.caja(-.38,.735,-.193,1.45,.284,.102,0,piedra,'lavado')
 for(const x of [-.971,-.106,.968]){
  d.caja(x,.087,0,.168,.512,.416,0,piedra,'lavado')
  if(x<0)d.caja(x,.557,-.21,.076,.259,.087,0,0x777065)
 }
 d.orientar(X,Z,A)
 const gris=0x494842
 d.tronco(-12.63,.45,9.46,.151,.17,.829,gris)
 d.tronco(-12.63,.847,9.46,.181,.187,.032,plata)
 d.tronco(-12.63,.87,9.46,.151,.149,.02,0x252826)
 d.viga(-12.51,0,9.604,-12.51,1.109,9.604,.038,gris)
 d.caja(-12.66,1.059,9.49,.373,.042,.306,-.3,gris)
 d.orientar()
 for(const [x,z,h,p] of [[-1.86,9.87,9.65],[-18.75,10.64,10.6],[8,9.23,8.36],
  [-12.46,-9.84,7.27,1],[2.94,-9.62,7.56,1],[11.46,-9.29,7.51],
  [-6.94,-10.68,5.91],[19.82,-3.62,6.93],[-19.95,-4.9,6.65]]){
  d.arbol(...punto51B(x,z),h,p?'palma':undefined)
 }
 d.orientar(X,Z,A)
 for(let j=0;j<24;j++){
  const x=-12.56+.428*j,z=10.13+.113*cos(j)
  d.mata(x,0,z,.639+.156*sin(j*2.36),j,j%2?0x507733:0x647d34)
  if(j%4===2&&d.detalle)d.racimo(x,.698,z+.212,.132,j,0xe3811e)
 }
 // Luces de la banda del fondo, junto a la hilera de palmas.
 for(const u of [-8.12,6.18]){
  const z=-9.472
  d.tronco(u,.236,z,.109,.074,.521,plata)
  d.viga(u,.09,z,u,7.13,z,.057,plata)
  for(const t of [-1,1]){
   d.viga(u,6.93,z,u+t*.41,7.24,z,.033,plata)
   d.caja(u+t*.49,7.226,z,.57,.088,.229,0,0x858986)
   d.caja(u+t*.49,7.154,z,.496,.058,.199,0,marfil)
  }
 }
}
export function dibujarCancha51B(d){
 d.orientar(X,Z,A)
 for(const s of [-1,1])porticoVilla(d,s,14.95,12.82,11.58,2.73)
 talud(d)
 sendero(d)
 d.orientar()
 dibujarJuegos51(d)
}
