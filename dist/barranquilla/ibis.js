// ibis budget Barranquilla, vía OSM 697040425. Ver IBIS.md.
// El vestíbulo es geometría real en el mismo espacio que el alzado.
import {taller,textura} from './buenavista.js'

const blanco=0xffffff,marfil=0xf8f4e8,arena=0xcebca7,ocre=0xb19776,
 borde=0x9e8a72,granito=0x756e69,metal=0xbbc4ca,negro=0x162832,
 azul=0x074da2,turquesa=0x2184c4,lamas=0x203548,roble=0xd9ae79,
 pino=0xefd2a4,maiz=0xf8bc19,azulSillon=0x305078
const {sin,cos,PI}=Math

function materiales(T){
 const mate=(map=null)=>new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true,map})
 const ladrillo=mate(textura(T,512,512,g=>{
  // Juntas corridas de la fábrica cerámica clara. La modulación se repite
  // cada cuatro metros en los dos ejes mediante los UV del taller.
  g.fillStyle='#a69c91';g.fillRect(0,0,512,512)
  const tonos=['#f9f6ed','#f4f1e8','#fffdf7','#ece8df','#f1ede4']
  for(let j=0;j<64;j++)for(let i=-1;i<16;i++){
   const a=(i+.5*(j%2))*32
   g.fillStyle=tonos[Math.abs(i*7+i*j+j*3)%5]
   g.fillRect(a,j*8,31.26,7.21)
  }
 }))
 const rotulo=mate(textura(T,1024,1024,g=>{
  g.textAlign='center';g.textBaseline='middle';g.fillStyle='#ffffff'
  g.font='bold 201px Arial';g.fillText('ibis budget',512,132,982)
  g.font='bold 135px Arial';g.fillText('ibis',512,325,773)
  g.font='100px Arial';g.fillText('budget',512,448,826)
  g.font='bold 149px Arial';g.fillText('RECEPCIÓN',512,644,973)
  g.font='bold 222px Arial';g.fillText('@',512,880,327)
 }))
 rotulo.alphaTest=.28;rotulo.emissiveMap=rotulo.map;rotulo.emissive.setHex(0x123055)
 const led=mate();led.emissive.setHex(0xffecc3)
 const neon=mate();neon.emissive.setHex(0x145de8)
 const sala=mate();sala.emissive.setHex(0x1d1714)
 return {base:mate(),ladrillo,rotulo,sala,led,neon}
}
function texto(t,f,fila,a,b,h,k,d,color){
 const {p}=f,v=1-.25*fila
 t.cara(color,[p(a,h,d),p(b,h,d),p(b,k,d),p(a,k,d)],'rotulo',
   [.002,v-.248,.998,v-.248,.998,v-.002,.002,v-.002])
}
function rejilla(f,a,b,h,k,d,detalle){
 f.panel(a,b,h,k,d,0x0d1a25)
 const paso=detalle?.12:.27
 for(let y=h+.07;y<k-.045;y+=paso){
  f.panel(a,b,y,y+.059,d+.051,lamas)
  if(detalle)f.panel(a,b,y+.05,y+.064,d+.068,0x4e667a)
 }
}
function habitaciones(t,f,y0,y1,detalle,derecha){
 const {caja,panel,l}=f
 const paso=(y1-y0)/7,ancho=(l-.93)/14
 panel(0,l,y0,y1,0,ocre,'ladrillo')
 for(const a of [0,l-.52]){
  caja(a,a+.52,y0,y1,-.02,.42,arena)
  panel(a,a+.52,y0,y1,.448,marfil,'ladrillo')
 }
 // Dos tipos de paño, con los huecos desplazados en los pisos de esquina.
 for(let j=0;j<7;j++){
  const y=y0+j*paso
  caja(.52,l-.52,y,y+.125,-.012,.36,borde)
  for(let m=0;m<14;m++){
   const i=derecha?m:13-m
   const u=.545+m*ancho+.68+((j===5||j===3||j===0)&&i%3===1?.39:0)
   const a=u-.648,b=u+.648,k=y+paso
   panel(a,b,y+.124,k,.019,0xefe5d3,'ladrillo')
   const h=y+.74,H=y+1.91
   panel(a-.024,b+.024,h-.047,H+.045,.045,negro)
   panel(a+.046,b-.046,h,H,.067,[0x6899a8,0x74bfcd,0x679eaa,0x87c7cd,0x517383][(i*3+j)%5])
   if(detalle){
    for(let n=1;n<=6;n++)panel(a+n*.18,a+n*.18+.015,h+.042,H-.036,.085,0x9ac9cc)
    caja(a-.017,b+.017,h-.052,h+.029,.05,.123,metal)
    caja(a-.017,b+.017,H+.024,H+.089,.048,.125,borde)
   }
  }
 }
 caja(.49,l-.49,y1-.131,y1,-.013,.46,borde)
}
function testero(t,f,y0,y1,detalle,frente){
 const {l,panel,caja}=f,u=l*.476
 panel(0,l,y0,y1,0,0xe8e2d5,'ladrillo')
 caja(u-1.02,u+1.02,y0+1.12,y1-1.14,.01,.15,ocre)
 rejilla(f,u-.88,u+.88,y0+1.25,y1-1.27,.17,detalle)
 if(!frente)return
 caja(1.67,5.19,y1-5.45,y1-2.18,.021,.27,0x075091)
 texto(t,f,1,.24,6.62,y1-5.33,y1-2.29,.29,blanco)
}
function suelo(t,p,a,b,d,e,y,color,tipo='sala'){
 t.cara(color,[p(a,y,d),p(b,y,d),p(b,y,e),p(a,y,e)],tipo)
}
function mueble(f,a,b,y,h,d,e,color){
 f.caja(a,b,y,h,d,e,color,'sala')
 f.panel(a,b,y,h,d,color,'sala')
}
function vestíbulo(t,f,detalle){
 const {p,panel}=f
 // Espacio retranqueado de recepción. Con mostrador a la izquierda y
 // asientos a la derecha permanece visible entre las dos hojas de cristal.
 const muro=(x,z,Z,color)=>t.cara(color,[p(x,0,z),p(x,0,Z),p(x,3.15,Z),p(x,3.15,z)],'sala')
 muro(7.14,-.02,-13.02,marfil)
 muro(14.6,-.02,-13.02,marfil)
 panel(7.14,14.6,.01,3.18,-13.02,0xd7cabc,'sala')
 suelo(t,p,7.14,14.6,-13.02,.16,.057,pino)
 suelo(t,p,7.14,14.6,-13.02,.05,3.123,blanco)
 if(detalle)for(let i=0;i<32;i++){
  const x=7.17+i*.23
  suelo(t,p,x,x+.009,-13,0,.061,0xb8997b)
 }
 const colores=[0x025d9b,0x0d779d,0x146b9a,0x7fbd4a,0xf2be41,0xe9e5df]
 for(let j=0;j<16;j++)for(let i=0;i<6;i++){
  const x=8.6+i*.75,z=-.07-j*.78,encendido=(j%4===1&&i%3===1)
  const c=j<5?(i+j)%3:(i+2*j)%6
  suelo(t,p,x,x+.726,z-.755,z,3.104,encendido?blanco:colores[c],encendido?'led':'sala')
 }
 for(const x of [8.5,13.15])suelo(t,p,x,x+.042,-12.6,-.1,3.088,blanco,'neon')
 // Mostrador de madera clara y zócalo oscuro.
 mueble(f,8.07,9.56,.06,.216,-6.24,-2.08,negro)
 mueble(f,8.02,9.64,.216,1.059,-6.28,-2.04,roble)
 mueble(f,7.99,9.71,1.059,1.156,-6.32,-1.97,pino)
 for(const d of [-3.06,-5.02]){
  mueble(f,8.71,8.87,1.15,1.35,d-.052,d+.043,negro)
  mueble(f,8.78,8.87,1.28,1.64,d-.262,d+.263,negro)
 }
 const pared=t.fachada([p(7.14,0,0)[0],p(7.14,0,0)[2]],[p(7.14,0,-13)[0],p(7.14,0,-13)[2]])
 texto(t,pared,2,1.18,4.04,1.67,2.31,.037,azul)
 texto(t,pared,3,4.82,7.38,1.4,2.48,.049,turquesa)
 // Panel de ascensores y una zona de trabajo en el fondo.
 pared.panel(7.65,10.43,.057,2.78,.035,maiz,'sala')
 for(const a of [8.06,8.96])pared.panel(a,a+.87,.06,2.26,.052,0xe3cc82,'sala')
 mueble(f,7.27,8.28,.06,1.03,-7.43,-5.84,roble)
 panel(7.18,14.59,1.1,2.73,-12.94,0x526c7f,'sala')
 if(!detalle)return
 for(const [u,d,color] of [[12.92,-3.21,maiz],[12.92,-5.81,azulSillon],[10.17,-10.6,azulSillon],[12.32,-10.6,azulSillon]]){
  mueble(f,u-.59,u+.59,.07,.24,d-.61,d+.53,ocre)
  mueble(f,u-.65,u+.65,.24,.56,d-.68,d+.58,color)
  mueble(f,u-.65,u+.65,.56,1.13,d-.68,d-.43,color)
  for(const a of [u-.65,u+.48])mueble(f,a,a+.17,.52,.86,d-.45,d+.57,color)
 }
 for(const [x,d] of [[12.94,-4.48],[11.12,-9.43]]){
  mueble(f,x-.058,x+.058,.08,.64,d-.058,d+.058,negro)
  mueble(f,x-.52,x+.52,.64,.71,d-.33,d+.33,blanco)
  mueble(f,x-.09,x+.09,.71,.87,d-.09,d+.09,maiz)
 }
 for(let i=0;i<4;i++){
  const a=10.05+i*.59
  panel(a,a+.56,.07,1.7,-12.91,[turquesa,maiz,0x9cc451,0x8abfd3][i],'sala')
 }
}
function entrada(t,f,detalle){
 const {p,panel,caja,l}=f
 panel(0,7.14,0,3.35,0,negro)
 panel(14.6,l,0,3.35,0,negro)
 rejilla(f,.05,6.94,.04,2.93,.082,detalle)
 rejilla(f,14.71,l-.08,.04,2.93,.082,detalle)
 caja(6.92,7.17,.02,3.11,-.11,.29,marfil)
 caja(14.54,14.82,.02,3.11,-.11,.29,marfil)
 panel(0,l,3.06,3.46,.02,grisClaro)
 caja(.21,l-.39,3.01,3.29,.016,1.67,metal)
 panel(.22,l-.4,3.015,3.278,1.69,azul,'neon')
 caja(4.75,10.68,3.28,4.57,.095,.33,negro)
 caja(6.76,8.24,3.28,4.71,.29,.56,azul)
 texto(t,f,1,6.01,9.01,3.33,4.67,.599,blanco)
 for(let i=0;i<17;i++)suelo(t,p,.73+i,.855+i,.81,.969,2.989,blanco,'led')
 // Tabique bajo de la garita y perfiles de las puertas correderas.
 caja(12.41,14.61,0,1.19,0,.67,marfil)
 caja(12.39,14.64,1.17,1.23,0,.71,metal)
 for(const u of [7.17,8.17,11.35,12.44,14.5])caja(u,u+.037,.05,2.99,-.02,.082,metal)
 caja(7.14,12.39,2.59,2.73,-.04,.18,metal)
 for(const u of [8.18,11.35])caja(u,u+.044,.8,1.42,.063,.161,grisClaro)
 vestíbulo(t,f,detalle)
}
const grisClaro=0xa4a7a5
function palma(t,f,u,detalle){
 const {p,caja}=f
 caja(u-1.01,u+1.01,.02,.32,.23,1.69,arena)
 caja(u-.96,u+.96,.32,.65,.28,1.58,0x456331)
 const H=4.89+.42*cos(u*3)
 const tronco=(i,y,r)=>p(u+.27*y/H+r*cos(PI*i/3),y,1.03+r*sin(PI*i/3))
 for(let i=0;i<6;i++)t.cara(0x88715c,[tronco(i,.58,.159),tronco(i+1,.58,.159),tronco(i+1,H,.115),tronco(i,H,.115)])
 for(let j=0;j<(detalle?14:7);j++){
  const a=u+j*2.4,L=1.67+.29*cos(j*1.7),h=.77*sin(a*3)
  function hoja(k,s){
   const v=.33*sin(PI*k)*s
   return p(u+.27+L*k*cos(a)-v*sin(a),H+1.12*sin(k*PI)+k*(h-.72)-.09*Math.abs(s),
    Math.max(.53,1.03+L*k*sin(a)+v*cos(a)))
  }
  const n=detalle?5:3
  for(let i=0;i<n;i++)for(const s of [-1,1])t.cara([0x617c32,0x305528,0x789438][j%3],
   [hoja(i/n,0),hoja((i+1)/n,0),hoja((i+1)/n,s),hoja(i/n,s)])
 }
}
function construir(t,b,p,detalle){
 const fr=b.frente??2,r=[0,1,2,3].map(i=>p[(i+fr)%4])
 const [f,derecha,fondo,izquierda]=r.map((v,i)=>t.fachada(v,r[(i+1)%4]))
 const altura=b.h,remate=altura-1.42,y=3.41
 entrada(t,f,detalle)
 testero(t,f,y,remate,detalle,true)
 testero(t,fondo,y,remate,detalle,false)
 fondo.panel(0,fondo.l,-.12,y,0,arena,'ladrillo')
 for(const q of [derecha,izquierda]){
  const esDerecha=q===derecha
  q.panel(0,q.l,-.12,y,0,arena,'ladrillo')
  for(let a=1.06;a<q.l-3.3;a+=6.61)rejilla(q,a,a+3.14,.27,2.88,.04,detalle)
  habitaciones(t,q,y,remate,detalle,esDerecha)
 }
 // Signo volumétrico superior en azul sobre la cara longitudinal.
 texto(t,derecha,0,.77,12.19,remate-.02,altura,.09,azul)
 for(const a of [1.26,5.57,10.84])derecha.caja(a,a+.075,remate-.09,altura-.41,-.29,-.23,grisClaro)
 for(const u of [1.52,5.68])palma(t,derecha,u,detalle)
 t.planta(p,remate-.037,grisClaro)
 t.planta(p,y-.11,granito)
 if(detalle){
  for(let j=0;j<3;j++){
   const u=4.73+2.83*j
   f.caja(u,u+1.71,remate-.18,remate+.79,-31.5,-28.05,metal)
   f.panel(u,u+1.71,remate-.18,remate+.79,-31.5,metal)
   rejilla(f,u+.13,u+1.48,remate+.09,remate+.68,-27.99,true)
  }
 }
}
export function crearIbis(T){
 let mats
 return (lote,detalle=true)=>{
  const g=new T.Group(),v=lote.huella
  if(lote.osm!==697040425||v?.length!==8)return g
  g.name='ibis budget Barranquilla · Carrera 50'
  const t=taller(T,g,mats??=materiales(T)),p=[]
  for(let i=0;i<v.length;i+=2)p.push([v[i],v[i+1]])
  construir(t,lote,p,detalle)
  t.cerrar()
  if(!detalle)for(const m of g.children)m.castShadow=false
  return g
 }
}
