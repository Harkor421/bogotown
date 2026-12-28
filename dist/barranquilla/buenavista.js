import {acabadoLocal} from './vidrios.js'
import {emblema} from './marcas.js'
// Centro Comercial Buenavista I y II. Plantas y pasarela sobre la Calle 99
// a partir de las vías 48959779, 211551494 y 1088946872 de OpenStreetMap.
const {sin,cos,PI,hypot,ceil,min,max,abs}=Math
const travertino=0xf3e2c7,acero=0x83919a,madera=0xaa543c,oscuro=0x273440
const luz=0xffedbf,marfil=0xfff8e8
function plantas(){
 const uno=[
  [-2984.8,-1439.5],[-3045.7,-1349.6],[-3110,-1388.5],[-3035.8,-1493.4],[-3033.7,-1496.6],
  [-3031.1,-1500.5],[-3028,-1505.2],[-3002.2,-1544.2],[-3002.8,-1549.9],[-2999.1,-1550.3],
  [-2997.7,-1554.1],[-2996.3,-1555.9],[-2993.8,-1558.5],[-2988.9,-1559.9],[-2983.1,-1558.9],
  [-2979.3,-1556.2],[-2977.5,-1552.9],[-2973.5,-1553.9],[-2972.4,-1550.9],[-2966.9,-1550.5],
  [-2960.6,-1547.2],[-2956.3,-1543.1],[-2952.8,-1536.4],[-2948,-1536.6],[-2947.7,-1532.5],
  [-2942.8,-1530.6],[-2938.7,-1526.2],[-2938.1,-1522.1],[-2938.4,-1517.6],[-2940.8,-1514.9],
  [-2943.6,-1512.8],[-2943.1,-1508.9],[-2949.9,-1507.9],[-2968.6,-1476.9],[-2988.6,-1445.7]
 ]
 const dos=[
  [-3032.5,-1599.2],[-3044.5,-1607.6],[-3058.1,-1616.2],[-3066.9,-1621.1],[-3071.2,-1623],
  [-3075.6,-1624.4],[-3078.3,-1625.2],[-3093.5,-1629.5],[-3125,-1499.2],[-3155.9,-1497.7],
  [-3155.3,-1456.2],[-3172.6,-1406.9],[-3157.7,-1400.1],[-3144,-1423],[-3139.2,-1425.9],
  [-3100.2,-1485.3],[-3097.9,-1495.9],[-3095.7,-1496],[-3093.2,-1497],[-3091.7,-1498.2],
  [-3090.3,-1500.3],[-3089.7,-1502.8],[-3089.8,-1504.9],[-3086.6,-1505.8],[-3066,-1539.3],
  [-3064.6,-1541.6],[-3062.3,-1547.6],[-3057.6,-1559.9]
 ]
 const puente=[
  [-3066,-1539.3],[-3033.7,-1496.6],[-3031.1,-1500.5],[-3028,-1505.2],[-3062.3,-1547.6],
  [-3064.6,-1541.6]
 ]
 // El bordillo de las dos vías de servicio se aproxima a la huella original.
 // Se retranquea el cerramiento en ese tramo para que quede libre la calzada.
 for(let j=0;j<=7;j++){dos[j][0]-=1.8;dos[j][1]+=4}
 uno[1][1]-=1.7;uno[2][1]-=1.7;uno[30][0]-=2;uno[31][0]-=2
 return [uno,dos,puente]
}
export function textura(T,w,h,pintar){
 if(typeof document==='undefined')return null
 const lienzo=document.createElement('canvas')
 lienzo.width=w;lienzo.height=h
 const g=lienzo.getContext('2d')
 if(!g)return null
 pintar(g)
 const m=new T.CanvasTexture(lienzo);m.colorSpace=T.SRGBColorSpace
 m.wrapS=m.wrapT=T.RepeatWrapping;m.anisotropy=4
 return m
}
function acabados(T){
 const mate=(map=null)=>new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,map})
 const ladrillo=mate(textura(T,512,512,g=>{
  g.fillStyle='#b67d61';g.fillRect(0,0,512,512)
  for(let j=0;j<32;j++)for(let i=-1;i<12;i++){
   const x=512*(i+.5*(j%2))/12,y=16*j
   g.fillStyle=['#bd6448','#bf6546','#be6345','#b45940','#b96247'][abs(13*i+17*j+i*j)%5]
   g.fillRect(x,y,41.51,14.91);g.fillStyle='#fbc6a425';g.fillRect(x,y,42,1)
  }
 }))
 const marca=mate(textura(T,1024,256,g=>{
  if(emblema(g,'buenavista',0,0,1024,256))return
  g.textAlign='center';g.textBaseline='middle'
  g.strokeStyle='#fff9ec';g.lineWidth=6;g.fillStyle='#fff9ec'
  g.beginPath();g.arc(782,121,104,PI+.09,2*PI+.17);g.stroke()
  g.font='154px sans-serif';g.fillText('Buenavista',512,151,960)
 }))
 marca.alphaTest=.22;marca.emissiveMap=marca.map;marca.emissive.setHex(0xffffff)
 const vidrio=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.17,metalness:.18})
 acabadoLocal(vidrio,true)
 vidrio.emissive.setHex(0xffc381)
 const led=mate();led.emissive.setHex(0xffecc7)
 return {base:mate(),led,vidrio,ladrillo,marca}
}
export function taller(T,grupo,mats){
 const lotes=new Map(),tintas=new Map()
 function cara(color,puntos,tipo='base',uv){
  if(!lotes.has(tipo))lotes.set(tipo,{p:[],c:[],i:[],u:[]})
  const {p,c,i,u}=lotes.get(tipo),n=p.length/3
  if(!tintas.has(color))tintas.set(color,new T.Color(color))
  const t=tintas.get(color)
  for(const v of puntos){p.push(...v);c.push(t.r,t.g,t.b)}
  if(uv)u.push(...uv)
  for(let j=2;j<puntos.length;j++)i.push(n,n+j-1,n+j)
 }
 function planta(poly,y,color){
  const v=poly.map(([x,z])=>new T.Vector2(x,z))
  for(const ids of T.ShapeUtils.triangulateShape(v,[]))
   cara(color,ids.map(k=>[v[k].x,y,v[k].y]))
 }
 function fachada([x,z],[u,v]){
  const l=hypot(u-x,v-z),c=(u-x)/l,s=(v-z)/l
  const p=(q,y,d=0)=>[x+c*q-s*d,y,z+s*q+c*d]
  function panel(a,b,h,k,d,color,tipo){
   let uv
   if(tipo==='ladrillo')uv=[0,0,(b-a)/4,0,(b-a)/4,(k-h)/4,0,(k-h)/4]
   if(tipo==='marca')uv=[.001,.002,.999,.002,.999,.998,.001,.998]
   cara(color,[p(a,h,d),p(b,h,d),p(b,k,d),p(a,k,d)],tipo,uv)
  }
  function caja(a,b,h,k,d,f,color,tipo){
   panel(a,b,h,k,f,color,tipo)
   cara(color,[p(a,h,d),p(b,h,d),p(b,h,f),p(a,h,f)],tipo)
   cara(color,[p(a,k,f),p(b,k,f),p(b,k,d),p(a,k,d)],tipo)
   for(const x of [a,b])cara(color,[p(x,h,d),p(x,h,f),p(x,k,f),p(x,k,d)],tipo)
  }
  return {p,l,panel,caja}
 }
 function cerrar(){
  for(const [tipo,{p,c,i,u}] of lotes){
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(p,3))
   g.setAttribute('color',new T.Float32BufferAttribute(c,3))
   if(u.length)g.setAttribute('uv',new T.Float32BufferAttribute(u,2))
   g.setIndex(i);g.computeVertexNormals();g.computeBoundingSphere()
   const m=new T.Mesh(g,mats[tipo])
   m.name=grupo.name+' · '+tipo
   m.castShadow=tipo==='base'||tipo==='ladrillo';m.receiveShadow=true;grupo.add(m)
  }
  lotes.clear()
 }
 return {cara,planta,fachada,cerrar}
}

// Paños de vidrio tintado, travesaños y montantes. La retícula varía
// con la curvatura de la esquina y el ancho de cada frente.
function ventanal(f,a,b,h,k,d,fila){
 const {panel}=f,n=ceil((b-a)/2.57),paso=(b-a)/n
 const bases=[0x426c7a,0x3084a1,0x4793a6,0x304e72]
 for(let j=0;j<n;j++){
  const u=a+j*paso
  panel(u,u+paso,h,k,d,j%4===0?bases[fila]:[0x395f70,0x348099,0x447e95,0x2b4162][fila],'vidrio')
  panel(u,u+.084,h,k,d+.031,acero)
 }
 for(let j=1;j<=2;j++)panel(a,b,h+j*(k-h)/3,h+j*(k-h)/3+.064,d+.042,0x9dadb5)
}
// Acceso de la calle 99. El paño saliente de ladrillo tiene un vano
// central libre sobre las puertas y queda adelantado al vidrio continuo.
function entrada99(t,f){
 const {l,panel,caja,p}=f
 panel(0,l,-1.45,26.9,0,travertino)
 caja(0,l,-1.45,1.05,0,.22,0x90847c)
 for(let i=0;i<4;i++){
  const y=1+i*5.65
  ventanal(f,0,l,y,y+5.57,.09,i)
  caja(0,l,y+5.57,y+5.65,.09,.25,acero)
 }
 // Gaveta granate de la puerta, peto bajo, zócalo oscuro y bandas de piedra.
 function gres(x,X,y,Y,d){
  caja(x,X,y,Y,.12,d,0x964d37)
  panel(x,X,y,Y,d+.03,0xfde2cc,'ladrillo')
  caja(x,X,Y-.09,Y,.12,d+.1,0x78483b)
 }
 gres(.14,12.4,2.12,15,.87)
 gres(12.55,22.95,12.24,23.69,1.83)
 gres(14.47,26.38,2.31,6.09,1.08)
 gres(26.5,35.4,7.31,14.86,.59)
 panel(26.75,35.17,10.27,12.61,.65,marfil,'marca')
 caja(22.95,26.52,1,24,.12,.8,travertino)
 for(const x of [1,12.4,35.45])caja(x-.16,x+.16,1,24,0,.83,travertino)
 for(const y of [6.22,15.13,19.06]){
  caja(26.5,l,y-.69,y+.36,0,.95,travertino)
  panel(26.5,l,y-.68,y-.57,.97,0xc9aa82)
 }
 // Cuatro piezas facetadas de color en el coronamiento.
 for(let j=0;j<4;j++){
  const x=15.5+1.46*j,y=17.43+sin(j*.97)*1.45
  const c=[0xb53848,0xefab32,0x579758,0x4ba4ac][j]
  t.cara(c,[p(x-.72,y,1.94),p(x+.3,y-1.33,1.94),p(x+.8,y+.55,1.94),p(x-.2,y+1.68,1.94)])
  t.cara(0x40312f,[p(x-.72,y,1.945),p(x+.3,y-1.33,1.945),p(x+.03,y+.18,1.96)])
 }
 // Pórtico en sombra, puertas individuales y escalinata en abanico.
 panel(3.4,12.14,.52,5.16,1.08,oscuro)
 caja(2.93,12.42,4.85,5.21,.13,3.62,0x34424d)
 panel(3.33,12.15,4.86,4.94,3.64,luz,'led')
 for(let j=0;j<7;j++){
  const x=3.52+j*1.21
  panel(x,x+1.14,.81,4.04,1.115,0x243945,'vidrio')
  caja(x,x+.07,.7,4,.98,1.16,0xadbbc1)
  caja(x+.18,x+.212,1.84,2.46,1.12,1.25,0xbcb6ae)
 }
 for(let j=0;j<6;j++)caja(2.57+j*.11,13.2-j*.11,-.7,.14*(j+1),0,4.48-.38*j,0xc6b2a3)
 for(let j=0;j<3;j++){
  const x=3.14+j*4.74
  caja(x-.037,x+.037,.1,1.08,4.42,4.49,acero)
  caja(x-.037,x+.037,.84,1.87,2.26,2.34,acero)
  t.cara(acero,[p(x,1.06,4.51),p(x,1.14,4.51),p(x,1.94,2.26),p(x,1.86,2.26)])
 }
 caja(0,l,23.69,26.91,0,.97,travertino)
 panel(0,l,23.74,23.85,1,0xceb997)
 for(let i=1.42;i<l;i+=2.43)panel(i,i+.028,23.7,26.9,.98,0xb6a28b)
}
function bloque(t,pol,segundo){
 const alto=segundo?26.9:25.8
 t.planta(pol,alto,0xc4b9a8)
 for(let i=0;i<pol.length;i++){
  const a=pol[i],b=pol[(i+1)%pol.length]
  const f=segundo?t.fachada(a,b):t.fachada(b,a)
  const {l,caja,panel}=f
  if(segundo&&i===27){entrada99(t,f);continue}
  const calle=segundo?[14,23,27].includes(i):[2,6].includes(i)
  const curva=segundo?(i<=6||i>=16&&i<=22):(i>=7&&i<=31)
  const carga=segundo?i>=7&&i<=13:i===1
  const banda=segundo?1.1:.91
  panel(0,l,-2,alto,0,travertino)
  caja(0,l,0,1.23,0,.15,0x9f998b)
  if(carga){
   panel(0,l,3.37,alto-3.9,.053,0xffffff,'ladrillo')
   for(let j=4;j<l;j+=6)caja(j-.21,j+.21,1,alto-.25,0,.36,travertino)
   for(let j=0;j<4;j++)panel(0,l,1.28+j*5.1,2.86+j*5.1,.11,oscuro)
  }else{
   for(let j=0;j<4;j++){
    const y=1.32+j*5.55
    ventanal(f,0,l,y,y+5.55-banda,.088,j)
    caja(0,l,y+5.55-banda,y+5.55,0,j===3?.7:.26,travertino)
   }
   if((calle||l>30)&&!curva){
    const w=min(20,l*.4),c=calle?l*.51:l*.45
    const tramo=(x,X,y,Y,fondo)=>{
     caja(x,X,y,Y,0,fondo,madera)
     panel(x,X,y,Y,fondo+.012,0xffffff,'ladrillo')
     for(const u of [x,X])caja(u-.22,u+.22,y-.02,Y+.06,0,fondo+.23,marfil)
    }
    tramo(c-w/2,c+w/2,1.06,18.1,.61)
    if(calle||l>68){
     panel(c-w*.464,c+w*.464,10.17,10.17+w*.23,.67,marfil,'marca')
     panel(c-w*.42,c+w*.42,9.71,9.78,.68,luz,'led')
    }
    if(l>55)for(const x of [.15,.83]){
     const u=l*x
     tramo(u-5.13,u+5.13,10.17,22.92,.93)
    }
    for(const x of [1.5,l-1.5])caja(x-.44,x+.44,0,alto,0,.59,travertino)
   }
   if(segundo&&i<=2){
    for(const h of [6.22,15.13,19.06])caja(0,l,h-.69,h+.36,0,1.01,travertino)
    if(i===1){
     caja(0,l,2.04,14.3,.4,.93,madera)
     panel(0,l,2.04,14.3,.96,0xffffff,'ladrillo')
    }
   }
   if(curva&&l>3){
    panel(.08,l-.08,22.96,23.08,.72,luz,'led')
   }
  }
  if(calle){
   const ancho=min(13,l*.23),u=l*.16
   caja(u-ancho/2,u+ancho/2,4.86,5.27,0,2.38,marfil)
   for(let j=-2;j<=2;j++){
    const x=u+j*ancho*.19
    caja(x-.1,x+.1,0,4.88,0,.51,acero)
    panel(x-.66,x+.66,4.52,4.69,.54,luz,'led')
   }
   for(let j=0;j<3;j++)caja(u-ancho/2,u+ancho/2,.04,.2+.15*j,0,2.44-.59*j,0xe3d2ba)
  }
  caja(0,l,23.55,alto,0,.77,travertino)
  panel(0,l,alto-.38,alto-.29,.79,0xbdae94)
  if(l>20)for(let j=1;j<l;j+=3.97)panel(j,j+.04,23.55,alto,.79,0xaea48e)
 }
 // Claraboyas, cubierta técnica y rejillas de ventilación.
 const [x,z]=segundo?[-3068,-1589]:[-2998,-1493],s=.827,c=.563
 const f=t.fachada([x,z],[x-c*100,z+s*100])
 const fin=segundo?50:132
 for(let i=4;i<fin;i+=13.21){
  f.caja(i,i+8.61,alto,alto+1.69,-3.1,3.1,acero)
  f.panel(i+8.61,i,alto,alto+1.69,-3.1,acero)
  t.cara(0x6c98aa,[f.p(i,alto+1.71,-3),f.p(i,alto+1.71,3),f.p(i+8.61,alto+1.71,3),f.p(i+8.61,alto+1.71,-3)],'vidrio')
  for(let j=0;j<5;j++)f.caja(i+j*2.13,i+j*2.13+.11,alto+1.7,alto+1.84,-3,3,marfil)
 }
 const finTecnico=segundo?28:103
 for(let i=6;i<finTecnico;i+=21.4){
  const d=segundo?9.2:14
  f.caja(i,i+12,alto,alto+2.15,d,d+6.37,0xb6ada3)
  f.panel(i+12,i,alto,alto+2.15,d,0xb6ada3)
  for(let k=0;k<3;k++){
   const u=i+2.26+k*3.78
   f.caja(u-1.42,u+1.42,alto+2.1,alto+2.32,d+1.51,d+4.62,oscuro)
   for(let j=0;j<6;j++)f.caja(u-1.37,u+1.37,alto+2.32,alto+2.4,d+1.6+.56*j,d+1.74+.56*j,acero)
  }
 }
}


// Pasarela acristalada. Sólo ocupa la altura del tablero y sus dos niveles,
// conservando libre la vía y el separador inferior.
function conectar(t,poly){
 t.planta(poly,8.92,0x887766);t.planta(poly,15.74,0xb9b3ac)
 for(let i=0;i<poly.length;i++){
  const f=t.fachada(poly[i],poly[(i+1)%poly.length]),{p,l,panel,caja}=f
  caja(0,l,8.92,10.08,0,.26,travertino)
  caja(0,l,14.76,15.74,0,.26,travertino)
  ventanal(f,0,l,10.08,14.76,.04,1)
  if(l>20){
   const n=12
   for(let k=0;k<n;k++){
    const u=l*k/n,v=l*(k+1)/n,h=k%2?14.58:10.16,H=k%2?10.16:14.58
    t.cara(0xe9e4d7,[p(u,h,.21),p(v,H,.21),p(v+.32,H,.21),p(u+.32,h,.21)])
   }
   panel(0,l,9.09,9.19,.28,luz,'led')
   panel(0,l,14.68,14.76,.28,luz,'led')
   for(let j=0;j<8;j++){
    const u=3.9+j*6.31
    t.cara(luz,[p(u,8.9,0),p(u+2.13,8.9,0),p(u+2.13,8.9,-1.8),p(u,8.9,-1.8)],'led')
   }
  }
 }
}
export function obstaculo(poly,bajo,alto){
 const xs=poly.map(p=>p[0]),zs=poly.map(p=>p[1])
 const x0=min(...xs),x1=max(...xs),z0=min(...zs),z1=max(...zs)
 return (x,z,r,y)=>{
  if(x<x0-r||x>x1+r||z<z0-r||z>z1+r||y>alto||y<bajo)return false
  let dentro=false
  for(let i=0,j=poly.length-1;i<poly.length;j=i++){
   const [a,b]=poly[i],[u,v]=poly[j],dx=u-a,dz=v-b
   if((z<b)!==(z<v)&&x<a+(z-b)*dx/dz)dentro=!dentro
   const t=max(0,min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)))
   if((x-a-t*dx)**2+(z-b-t*dz)**2<r*r)return true
  }
  return dentro
 }
}
export function buenavista(T,red){
 const grupo=new T.Group()
 grupo.name='Centro Comercial Buenavista I y II'
 const mats=acabados(T),t=taller(T,grupo,mats)
 const [uno,dos,puente]=plantas()
 bloque(t,uno,false);bloque(t,dos,true);conectar(t,puente);t.cerrar()
 const solidos=[obstaculo(uno,0,26.3),obstaculo(dos,0,27.35),obstaculo(puente,8.26,15.8)]
 grupo.userData.bloqueo=(x,z,r=0,y=0)=>{
  if(x< -3174-r||x> -2936+r||z< -1633-r||z> -1340+r)return false
  return solidos.some(fn=>fn(x,z,r,y))
 }
 grupo.userData.iluminar=noche=>{
  mats.led.emissiveIntensity=.3+2.45*noche
  mats.marca.emissiveIntensity=.31+1.4*noche
  mats.vidrio.emissiveIntensity=.021+.58*noche
 }
 grupo.userData.iluminar(0)
 return grupo
}
