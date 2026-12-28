// Estacionamientos Villa Country. Sustituye, no se superpone, a la vía
// 1002762012. Planta 26822 y unidad 56430. Fuentes en VILLA_COUNTRY.md.
import {emblema,acabadoMarca} from './marcas.js'
import {taller,textura} from './buenavista.js'
export const parqueaderoVilla={
 x:-665.25,z:-536.05,w:77.9,d:21,a:-.61125,h:25.9,
 catastro:26822,pieza:1,tipo:'comercio',pisos:8,semilla:26822,frente:0,
 huella:[-696.4,-545.3,-645.6,-509.7,-643.1,-508.6,-640.4,-508.4,-637.8,-509.1,
 -635.6,-510.7,-633.5,-514.3,-633.2,-517,-633.9,-519.7,-635.4,-522,-636.4,-522.9,
 -641.9,-525.9,-668.2,-539.4,-664,-547.9,-687.6,-561.1,-690.1,-561.4,-693.3,-560.9,
 -694.7,-560.3,-697.2,-558.3,-698.8,-555.5,-699.4,-552.4,-699,-549.2,-697.5,-546.4]
}
const hormigon=0xcfcac0,gris=0x938f85,sombra=0x373b3c,blanco=0xf9f8f1,
 mostaza=0xf1aa14,vidrio=0x506675,acero=0x91999e,carbon=0x25292b
const {sin,cos,PI}=Math
const niveles=7,paso=3.04,terraza=paso*niveles
function materiales(T){
 const mate=(map=null)=>new T.MeshLambertMaterial({map,side:T.DoubleSide,vertexColors:true})
 const marca=mate(textura(T,1024,256,g=>{
  g.fillStyle=acabadoMarca('Smart Fit','#202426');g.fillRect(0,0,1024,256)
  if(emblema(g,'smartfit',0,0,1024,256))return
  g.fillStyle='#ffffff';g.font='bold 203px Arial';g.fillText('Smart',80,201,610)
  g.fillStyle='#fab719';g.fillText('Fit',717,201,262)
 }))
 marca.emissiveMap=marca.map;marca.emissive.setHex(0x6c6c6c)
 return {base:mate(),marca}
}
function rampa(t,f,u,d,r,signo,detalle){
 // Cinta helicoidal continua. Cada vuelta conecta con el forjado siguiente
 // por la tangente interior, con un parapeto de hormigón en el borde.
 const n=detalle?32:16,radio=r*.34
 function p(j,h,R){
  const a=2*PI*j/n
  return f.p(u+signo*R*cos(a),j*paso/n+h,d+R*sin(a))
 }
 for(let j=0;j<n*niveles;j++){
  const k=j+1
  t.cara(gris,[p(j,0,radio),p(j,0,r),p(k,0,r),p(k,0,radio)])
  t.cara(0x858177,[p(j,-.25,radio),p(j,-.25,r),p(k,-.25,r),p(k,-.25,radio)])
  t.cara(hormigon,[p(j,-.25,r),p(k,-.25,r),p(k,.81,r),p(j,.81,r)])
  t.cara(blanco,[p(j,.78,r),p(k,.78,r),p(k,.81,r-.14),p(j,.81,r-.14)])
  t.cara(0x8c887f,[p(j,0,radio),p(k,0,radio),p(k,paso,radio),p(j,paso,radio)])
  if(detalle&&j%4===0)t.cara(gris,[p(j,-.2,radio),p(j,-.2,r),p(j,-.5,r-.63),p(j,-.61,radio)])
 }
 for(let j=0;j<n;j++){
  const a=j+n*niveles
  const v=(k,R)=>f.p(u+signo*R*cos(k*2*PI/n),terraza+.14,d+R*sin(k*2*PI/n))
  t.cara(0xb9b6ab,[v(a,0),v(a,radio),v(a+1,radio)])
 }
}
function gimnasio(t,p,detalle){
 const h=terraza,H=parqueaderoVilla.h
 t.planta(p,H-.018,0xbdbbb5)
 for(let i=0;i<p.length;i++){
  const f=t.fachada(p[i],p[(i+1)%p.length]),{l,caja,panel}=f
  panel(0,l,h,H,0,carbon)
  const n=Math.round(l/2.1)
  for(let j=0;j<n;j++){
   const a=j*l/n,b=(j+1)*l/n
   panel(a+.047,b-.047,h+.4,H-.58,.035,[vidrio,0x526163,0x37494a,0x5f7076][j%4])
   if(detalle){
    panel(a+.055,b-.055,H-1.52,H-.65,.051,0x849392)
    caja(a,a+.043,h+.37,H-.4,.05,.132,acero)
   }
  }
  caja(0,l,H-.49,H,0,.2,carbon)
  panel(0,l,h+.16,h+.28,.051,mostaza)
  if(!i){
   caja(14.5,27.6,h+.58,H-.42,.17,.4,carbon)
   panel(14.68,27.42,h+.69,H-.55,.421,blanco,'marca')
  }
 }
}
function estacionamientos(t,p,detalle){
 const f=t.fachada(p[0],p[1])
 // Perímetro de la unidad de octavo piso, desde el vértice occidental.
 const g=[[-689.5,-540.2],[-652.4,-514.5],[-643.6,-526.7],[-668.2,-539.4],[-664,-547.9],[-678.5,-556.1]]
 const centro=g.map(a=>a.slice())
 centro[0][0]-=.25;centro[0][1]-=.45
 for(let j=0;j<=niveles;j++)t.planta(centro,j*paso,0x96938d)
 for(let i=0;i<centro.length;i++){
  const q=t.fachada(centro[i],centro[(i+1)%centro.length]),{l,panel,caja}=q
  const n=Math.max(2,Math.round(l/6.1))
  for(let j=0;j<niveles;j++){
   const h=j*paso
   panel(0,l,h,h+paso,-1.45,sombra)
   caja(0,l,h-.15,h+(j===0?.14:.92),-.4,.062,hormigon)
   panel(.01,l,h+paso-.5,h+paso-.14,-.89,0x767978)
   if(detalle&&j>0)panel(0,l,h+.76,h+.86,.081,0xdedbd1)
  }
  for(let m=0;m<n;m++)caja(m*l/n,m*l/n+.33,0,terraza,-.59,.09,gris)
  caja(0,l,terraza-.35,terraza+.12,-.21,.15,hormigon)
  if(!i){
   caja(1.32,7.41,0,terraza,.115,.39,hormigon)
   for(let j=2;j<niveles;j++)panel(1.33,7.42,j*paso+.66,j*paso+1.36,.41,carbon)
   panel(1.39,7.33,.91,2.36,.415,blanco,'marca')
   for(const a of [9.45,35.85]){
    caja(a,a+.33,0,1.17,-.08,.41,mostaza)
    caja(a,a+3.64,.86,.99,.21,.37,blanco)
    for(let j=0;j<4;j++)panel(a+.75*j+.18,a+.75*j+.54,.868,.99,.39,0xba3030)
   }
  }
 }
 rampa(t,f,.97,-9.17,8.12,1,detalle)
 rampa(t,f,61.43,-8.05,7.62,-1,detalle)
 gimnasio(t,g,detalle)
}
export function crearParqueaderoVilla(T){
 let mats
 return (lote,detalle=true)=>{
  const g=new T.Group(),p=[]
  if(lote.catastro!==26822)return g
  g.name='Villa Country · Parqueadero y Smart Fit'
  const t=taller(T,g,mats??=materiales(T)),v=parqueaderoVilla.huella
  for(let j=0;j<v.length;j+=2)p.push(v.slice(j,j+2))
  estacionamientos(t,p,detalle)
  t.cerrar()
  if(!detalle)for(const m of g.children)m.castShadow=false
  return g
 }
}
