// Americano. Planta de las doce construcciones de la carrera 38.
// Créditos y decisiones de escala en AMERICANO.md.
import {emblema,proporcionMarca} from './marcas.js'
import {taller,textura} from './buenavista.js'
function lote(catastro,pisos,x,z,w,d,a,h,huella){
 return {catastro,pieza:1,tipo:'comercio',pisos,semilla:catastro,frente:0,x,z,w,d,a,h,huella}
}
export const americano=lote(278795,1,-1477.65,1646.34,118.12,108.83,2.85684,15.7,[
  -1442.7,1650.8,-1455.1,1647.3,-1453.3,1641.3,-1480.5,1633.7,-1480.0,1631.8,-1497.8,1626.8,
  -1500.1,1634.8,-1500.8,1634.6,-1491.7,1603.6,-1496.6,1602.2,-1496.3,1601.1,-1505.0,1598.7,
  -1501.9,1588.1,-1499.8,1588.7,-1498.3,1583.6,-1519.1,1577.7,-1549.62,1681.97,-1447.85,1710.47,
  -1438.2,1687.65,-1414.17,1639.7,-1433.1,1634.3,-1434.5,1639.0,-1437.8,1638.1,-1439.4,1643.7,
  -1440.6,1643.4,
 ])
export const americanos=[americano,
 lote(56213,3,-1466.32,1594.87,28.71,10.55,2.87167,14.36,[
  -1456.2,1592.2,-1476.9,1586.5,-1477.2,1587.5,-1478.9,1587.0,-1481.0,1594.1,-1479.5,1596.7,
  -1454.2,1603.7,-1451.1,1593.7,-1455.5,1592.5,-1455.8,1593.6,-1456.6,1593.4,
 ]),
 lote(56212,2,-1427.88,1606.38,31.74,17.89,2.87111,13.82,[
  -1410.2,1602.0,-1440.9,1594.5,-1442.5,1599.7,-1440.4,1602.2,-1441.8,1606.8,-1437.5,1613.0,
  -1415.5,1619.1,
 ]),
 lote(278793,1,-1483.90,1583.90,8.02,5.41,2.86329,10.48,[
  -1479.3,1582.4,-1487.0,1580.2,-1488.5,1585.4,-1482.1,1587.2,-1480.5,1586.2,
 ]),
 lote(278794,1,-1492.95,1581.50,7.74,5.44,2.87418,10.48,[
  -1488.5,1579.9,-1495.8,1577.9,-1497.4,1583.1,-1490.1,1585.1,
 ]),
 lote(278790,1,-1449.35,1599.20,4.68,5.74,2.85850,13.85,[
  -1452.4,1601.3,-1447.9,1602.6,-1446.3,1597.1,-1450.8,1595.9,
 ]),
 lote(278791,1,-1495.95,1592.90,9.53,10.64,2.86199,10.2,[
  -1502.0,1596.7,-1492.9,1599.2,-1489.9,1589.1,-1499.1,1586.6,
 ]),
 lote(278792,1,-1472.60,1606.60,24.18,10.86,2.87087,9.76,[
  -1485.7,1608.6,-1471.7,1612.1,-1471.6,1611.7,-1468.8,1612.4,-1466.0,1610.9,-1466.8,1613.6,
  -1462.5,1614.8,-1459.5,1604.6,-1482.2,1598.3,
 ]),
 lote(278789,1,-1468.00,1626.50,37.52,9.90,2.86807,9.31,[
  -1487.4,1626.2,-1451.4,1636.3,-1448.6,1626.8,-1484.6,1616.7,
 ]),
 lote(278788,1,-1476.05,1614.85,34.00,5.00,2.87017,9.66,[
  -1493.1,1612.7,-1460.4,1621.6,-1459.0,1617.0,-1491.7,1607.9,
 ]),
 lote(278787,1,-1450.25,1620.35,4.37,9.70,2.87898,9.23,[
  -1453.6,1624.4,-1449.4,1625.6,-1446.9,1616.3,-1451.1,1615.1,
 ]),
 lote(56261,1,-1435.90,1620.81,8.83,4.81,2.86617,9.23,[
  -1440.8,1621.9,-1432.4,1624.3,-1431.0,1619.7,-1439.5,1617.3,
 ]),
]

const marfil=0xf5f2e9,hueso=0xe1dcd2,blanco=0xffffff,metal=0xc7ccca,gris=0x8d9496,
 andén=0xb5aca4,piedra=0x887d75,vidrio=0x355956,negro=0x1d2b32,ocre=0x98523c,
 sombra=0x533126,azul=0x0c3b8e,verde=0x219049
const {sin,cos,PI}=Math
function materiales(T){
 const mate=(map=null)=>new T.MeshLambertMaterial({map,side:T.DoubleSide,vertexColors:true})
 const ladrillo=mate(textura(T,512,512,g=>{
  g.fillStyle='#c28b74';g.fillRect(0,0,512,512)
  const tonos=['#b86545','#bf6d50','#bd7259','#a96147','#b16143','#c27453']
  for(let j=0;j<48;j++)for(let i=-1;i<16;i++){
   g.fillStyle=tonos[Math.abs((i*11+j*j+i*j*3)%6)]
   g.fillRect((i+.5*(j%2))*32,512*j/48,31,9.95)
  }
 }))
 const marca=mate(textura(T,1024,1024,g=>{
  g.textAlign='center';g.textBaseline='middle'
  g.shadowBlur=4;g.shadowOffsetX=4;g.shadowOffsetY=6;g.shadowColor='#22243277'
  g.fillStyle='#b52c38';g.font='bold 52px Arial';g.fillText('CENTRO COMERCIAL',512,68,850)
  g.fillStyle='#132e68';g.font='900 155px Arial';g.fillText('AMERICANO',512,168,975)
  g.fillStyle='#fff';g.font='bold 216px Arial'
  if(!emblema(g,'jumbo',0,260,1024,248))g.fillText('JUMBO',512,388,914)
  g.font='bold 151px Arial';g.fillText('ENTRADA 1',512,647,941)
  g.font='bold 95px Arial';g.fillText('PARQUEADERO',512,902,981)
 }))
 marca.alphaTest=.3;marca.emissiveMap=marca.map;marca.emissive.setHex(0x5c5c5c)
 const luz=mate();luz.emissive.setHex(0xfff0cd)
 return {base:mate(),marca,ladrillo,luz}
}
function cartel(t,f,i,a,b,h,k,d){
 const {p}=f,v=1-i*.25
 const u=i===1&&proporcionMarca('jumbo')?.5-.5*.244*(b-a)/(k-h):.002
 t.cara(blanco,[p(a,h,d),p(b,h,d),p(b,k,d),p(a,k,d)],'marca',
  [u,v-.247,1-u,v-.247,1-u,v-.003,u,v-.003])
}
function escaparate(f,a,b,h,k,n,d,detalle){
 const paso=(b-a)/n
 f.panel(a,b,h,k,d,negro)
 for(let j=0;j<n;j++){
  const u=a+j*paso
  f.panel(u+.032,u+paso-.036,h+.05,k-.052,d+.021,[0x305552,0x365c58,0x436865,0x4a716d][j%4])
  if(detalle){
   f.panel(u+.052,u+paso-.055,h+(k-h)*.54,k-.095,d+.041,0x66968e)
   f.caja(u,u+.057,h,k,d+.03,d+.123,metal)
  }
 }
 f.panel(a,b,h+(k-h)*.5,h+(k-h)*.5+.06,d+.135,metal)
}
function tramo(t,p,q,g,color){
 // Pasamanos y travesaños con el recorrido inclinado de las escaleras.
 const mover=(a,h,d)=>[a[0]+d*g,a[1]+h*g,a[2]]
 for(const v of [-1,1]){
  t.cara(color,[mover(p,-1,v),mover(q,-1,v),mover(q,1,v),mover(p,1,v)])
  t.cara(color,[mover(p,v,-1),mover(q,v,-1),mover(q,v,1),mover(p,v,1)])
 }
}
function acceso(t,f,detalle){
 const {p,panel,caja,l}=f
 panel(0,l,0,14.36,.016,marfil)
 for(const u of [.12,l-3.58]){
  caja(u,u+3.46,.1,14.35,.01,.37,marfil)
  if(detalle)for(let j=1;j<22;j++)panel(u,u+3.46,j*.649,j*.649+.028,.39,0xc8c4bb)
 }
 caja(3.83,l-3.82,7.37,14.35,.015,.73,marfil)
 for(let j=0;j<10;j++)panel(3.83,l-3.82,7.81+j*.638,7.84+j*.638,.751,0xd2cbc0)
 caja(3.62,l-3.6,7.21,7.48,.01,.82,hueso)
 caja(3.64,l-3.6,7.4,7.66,.52,.95,marfil)
 caja(3.8,l-3.8,14.14,14.36,-.15,.89,hueso)
 cartel(t,f,0,4.91,16.79,9.12,12.92,.798)
 if(detalle){
  for(const u of [4.98,10.46,16.04]){
   caja(u,u+.44,14.03,14.24,.77,1.13,gris)
   panel(u+.02,u+.4,14.055,14.17,1.146,blanco,'luz')
  }
 }
 // Acceso desplazado a la derecha sobre seis contrahuellas y dos bandas de vidrio.
 escaparate(f,7.09,17.54,.91,3.65,6,.07,detalle)
 escaparate(f,7.09,17.54,4.07,6.42,4,.07,detalle)
 caja(7.04,17.62,3.64,4.09,.03,.31,marfil)
 caja(4.15,6.76,3.5,7.22,.016,.139,hueso)
 for(const y of [2.13,2.34])panel(7.1,17.51,y,y+.114,.235,0x7aa49b)
 for(const x of [12.14,12.34])caja(x,x+.039,1.7,2.5,.222,.304,metal)
 caja(7,18.24,.01,.94,0,1.45,andén)
 for(let j=0;j<6;j++)caja(8.59,18.24,0,.93-j*.15,1.42,1.74+j*.326,j%2?0x998e85:0x9f948c)
 for(const x of [13.07,18.09]){
  for(let j=0;j<3;j++)caja(x,x+.04,.87-.383*j,1.91-.383*j,1.58+j*.841,1.62+j*.841,metal)
  for(const h of [1.91,1.62])tramo(t,p(x,h,1.59),p(x,h-.765,3.28),.033,metal)
 }
 // Plano de la rampa paralela al muro en el lado izquierdo.
 t.cara(andén,[p(-1.34,.09,.42),p(8.62,.946,.42),p(8.62,.946,1.79),p(-1.34,.09,1.79)])
 t.cara(piedra,[p(-1.34,0,1.79),p(8.62,0,1.79),p(8.62,.946,1.79),p(-1.34,.09,1.79)])
 if(detalle){
  for(let j=0;j<=6;j++){
   const u=-1.34+j*1.63,y=.09+j*.14
   caja(u,u+.04,y,y+.9,1.72,1.76,metal)
  }
  for(const h of [.99,.66,.38])tramo(t,p(-1.34,h,1.75),p(8.61,h+.86,1.75),.027,metal)
 }
 jardin(t,f,4.54,2.62,3.67,detalle)
 jardin(t,f,19.68,2.36,2.47,detalle,4.68)
}
function jardin(t,f,u,d,w,detalle,H=0){
 const {caja,panel,p}=f
 caja(u-w/2,u+w/2,.013,.56,d-.51,d+.53,piedra)
 panel(u-w/2,u+w/2,.013,.56,d-.51,piedra)
 caja(u-w/2+.06,u+w/2-.06,.54,.86,d-.45,d+.48,0x50763d)
 panel(u-w/2+.06,u+w/2-.06,.54,.86,d-.45,0x50763d)
 if(!H)return
 const base=(i,y,r)=>p(u+r*cos(PI*i/3)+.38*y/H,y,d+r*sin(PI*i/3))
 for(let j=0;j<6;j++)t.cara(0x79614b,[base(j,.44,.157),base(j+1,.44,.157),base(j+1,H,.092),base(j,H,.092)])
 for(let i=0;i<(detalle?13:8);i++){
  const a=i*2.4,len=1.31+.26*sin(i*.75)
  const v=(k,n)=>p(u+.38+len*k*cos(a)+n*.29*sin(k*PI)*sin(a),H+.41*cos(i*4)*k+1.18*sin(PI*k)-k*.69,d+len*k*sin(a)-n*.29*sin(k*PI)*cos(a))
  for(let j=0;j<4;j++)for(const n of [-1,1])t.cara([0x4e7239,0x718535,0x354e29][i%3],[v(j/4,0),v((j+1)/4,0),v((j+1)/4,n),v(j/4,n)])
 }
}
function alaJumbo(t,f,detalle){
 const {p,caja,panel}=f
 // El ala de ladrillo se eleva sobre el paso entre las unidades comerciales.
 // El espacio inferior entre piezas sigue libre para el peatón.
 const a=17.1,b=47.02
 panel(a,b,4.07,13.82,.065,blanco,'ladrillo')
 panel(a,b,4.07,13.82,-.54,ocre)
 for(const u of [a,b])t.cara(ocre,[p(u,4.07,.065),p(u,4.07,-.54),p(u,13.82,-.54),p(u,13.82,.065)])
 caja(a,b,13.61,13.81,-.56,.31,sombra)
 caja(a,b,4.06,4.25,-.56,.31,ocre)
 panel(a,31.6,.1,4.07,.065,blanco,'ladrillo')
 caja(31.5,31.66,0,4.08,-.06,.13,sombra)
 caja(46.57,46.93,0,4.1,-.84,.14,ocre)
 caja(a,b,7.24,7.49,.04,.36,ocre)
 caja(a+.12,a+.43,.1,13.61,.04,.26,ocre)
 caja(b-.48,b-.14,4.14,13.61,.04,.26,ocre)
 caja(29.6,36.74,8.59,11.72,.075,.51,verde)
 cartel(t,f,1,29.74,36.6,8.9,11.38,.55)
 escaparate(f,.18,16.49,.37,5.33,8,.069,detalle)
 escaparate(f,.18,16.49,5.89,10.11,8,.069,detalle)
 jardin(t,f,15.56,1.42,3.8,detalle,5.1)
 jardin(t,f,25.29,1.52,10,detalle,4.88)
}
function garaje(t,f,detalle){
 const {p,caja,panel}=f
 const a=-3.55,b=18.0
 panel(a,b,3.68,10.46,.045,blanco,'ladrillo')
 panel(a,b,3.68,10.45,-.4,ocre)
 caja(a,b,10.29,10.48,-.45,.19,sombra)
 caja(a,b,3.53,3.77,-.45,.25,ocre)
 caja(-.74,6.12,4.28,5.59,.05,.28,azul)
 cartel(t,f,2,-.51,5.97,4.39,5.51,.32)
 caja(.34,6.97,.04,3.51,.02,.13,negro)
 panel(.54,6.72,.045,2.95,.16,0x15191d)
 cartel(t,f,3,.79,6.56,2.84,3.44,.17)
 if(detalle){
  for(let j=0;j<14;j++)panel(.49+j*.45,.72+j*.45,2.67,2.79,.19,0xfac442)
  for(const u of [.55,6.57])caja(u,u+.18,.04,.87,.14,.37,0xf2aa19)
 }
}
function cubiertas(t,detalle){
 const f=t.fachada([-1410.2,1602],[-1510.2,1574.1]),{p,caja,panel}=f
 // La vista aérea muestra una techumbre continua entre cuerpos bajos.
 // Este plano elevado cubre los intersticios entre las unidades de planta
 // baja. Deja libres los corredores y no genera un lote de colisión extra.
 const contorno=[[1.1,-4.1],[87.28,-4.1],[87.28,-23.9],[79.4,-23.9],[79.4,-57.2],[1.1,-57.2]]
 const techo=contorno.map(([u,d])=>{const [x,,z]=p(u,0,d);return [x,z]})
 t.planta(techo,8.84,0xbebbb2)
 t.planta(techo,8.48,0x837768)
 for(let i=0;i<techo.length;i++){
  const r=t.fachada(techo[i],techo[(i+1)%techo.length])
  r.panel(0,r.l,8.48,8.84,0,gris)
 }
 if(detalle){
  for(let q=0;q<6;q++){
   const u=3.45+3.38*q
   caja(u,u+2.72,8.86,9.06,-33.05,-21.67,gris)
   t.cara(0x869f9e,[p(u+.12,9.09,-32.86),p(u+2.6,9.09,-32.86),p(u+2.6,9.09,-21.82),p(u+.12,9.09,-21.82)])
  }
 }
 // Los dos espacios documentados de segunda planta se solapan en el
 // catastro. Se modelan como un único volumen alto tras el estacionamiento.
 const q=[[78.97,-23],[110.93,-23],[110.93,-61.46],[99.03,-61.46],[99.03,-69.12],[79.11,-69.12]]
 const poly=q.map(([u,d])=>{const [x,,z]=p(u,0,d);return [x,z]})
 for(let i=0;i<poly.length;i++){
  const v=t.fachada(poly[i],poly[(i+1)%poly.length])
  v.panel(0,v.l,8.91,15.68,0,blanco,'ladrillo')
  v.caja(0,v.l,15.55,15.7,-.19,.13,gris)
 }
 t.planta(poly,15.63,0xd3cec4)
 // 260 paneles en dos conjuntos de diez filas por trece columnas.
 for(let banco=0;banco<2;banco++){
  const u=14+banco*34
  if(!detalle){caja(u,u+28.04,9.29,9.58,-87,-74.2,0x253d55);continue}
  for(let y=0;y<10;y++){
   const d=-74.2-1.28*y
   caja(u,u+28.04,9.28,9.42,d-1.21,d,metal)
   for(let x=0;x<13;x++){
    const a=u+2.155*x+.036,b=a+2.073
    t.cara(y%2?0x294665:0x233e55,[p(a,9.45,d-.025),p(b,9.45,d-.025),p(b,9.69,d-1.18),p(a,9.69,d-1.18)])
    panel(a,b,9.43,9.69,d-1.18,gris)
   }
  }
 }
 for(let j=0;j<7;j++){
  const u=38+j*3.97
  caja(u,u+2.69,9.21,10.81,-59.42,-57.35,metal)
  panel(u,u+2.69,9.21,10.81,-59.42,metal)
  if(detalle)for(let k=0;k<9;k++)panel(u+.18,u+2.47,9.47+.127*k,9.54+.127*k,-57.32,gris)
 }
}
function construir(t,b,p,detalle){
 const id=b.catastro,base=id===278795,h=base?9.32:b.h
 t.planta(p,h-.062,0xc3beb7)
 for(let i=0;i<p.length;i++){
  const f=t.fachada(p[i],p[(i+1)%p.length]),{l,panel,caja}=f
  const opaco=(base&&i!==14)||id===278794||id===278793||id===278790
  if(opaco)panel(0,l,-.12,h,0,blanco,'ladrillo')
  else panel(0,l,-.12,h,0,marfil)
  if(l>.63){
   panel(.04,l-.04,h-.14,h,.016,gris)
   panel(.04,l-.04,0,.34,.014,opaco?sombra:hueso)
  }
  if(base&&i===14){
   escaparate(f,.22,l-.26,.42,4.18,9,.04,detalle)
   escaparate(f,.22,l-.26,4.76,8.78,9,.04,detalle)
  }
  if(base&&i===15&&detalle)for(let j=6;j<l-9;j+=14)panel(j,j+6,5.08,6.01,.021,gris)
  if(!i){
   if(id===56213)acceso(t,f,detalle)
   if(id===56212)alaJumbo(t,f,detalle)
   if(id===278793)garaje(t,f,detalle)
  }
  if(id===56212&&i===6)escaparate(f,.17,l-.12,.38,4.36,7,.063,detalle)
  if(!base&&id!==56213&&id!==56212&&id!==278793&&id!==278794&&l>8.92){
   escaparate(f,.29,l-.31,.29,3.11,Math.round(l/2),.036,detalle)
   if(detalle)caja(.16,l-.16,3.09,3.21,0,.45,gris)
  }
 }
 if(base)cubiertas(t,detalle)
}
export function crearAmericano(T){
 let mats
 return (lote,detalle=true)=>{
  const b=americanos.find(v=>v.catastro===lote.catastro),g=new T.Group()
  if(!b)return g
  g.name='Americano · '+b.catastro
  const t=taller(T,g,mats??=materiales(T)),p=[]
  for(let i=0;i<b.huella.length;i+=2)p.push(b.huella.slice(i,i+2))
  construir(t,b,p,detalle);t.cerrar()
  if(!detalle)for(const m of g.children)m.castShadow=false
  return g
 }
}
