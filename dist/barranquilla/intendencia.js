// Antigua Intendencia Fluvial. Planta municipal 19239, redondeada a centímetros.
// Las fachadas largas son diferentes. El pórtico de columnas mira al caño.
// Créditos, fotografías de referencia y criterios en INTENDENCIA.md.
import {taller,textura} from './buenavista.js'
export const intendencia={
 x:2640.67,z:1575.58,w:21.42,d:20.65,a:1.16765,h:12.68,frente:2,
 catastro:19239,pieza:1,pisos:2,tipo:'edificio',semilla:192391,
 huella:[2644.12,1588.35,2647.36,1581.03,2649.20,1581.84,2651.18,1577.15,
  2649.26,1576.33,2652.39,1568.96,2636.28,1562.44,2633.21,1570.15,
  2632,1569.64,2630.37,1573.83,2631.58,1574.31,2628.56,1582.04]
}
const {PI,sin,cos,round}=Math
const cielo=0xb0cdeb,nube=0xf7f5e9,cal=0xfffdf4,piedra=0xd6d4c6,
 hierro=0x283240,gris=0x627689,azul=0x789abe,oscuro=0x2c424f
function materiales(T){
 const mate=(map=null)=>new T.MeshLambertMaterial({map,vertexColors:true,side:T.DoubleSide})
 // Atlas de carpinterías, rejas y respiraderos. Las celdas se dibujan a mano.
 const huecos=mate(textura(T,768,512,g=>{
  for(let j=0;j<3;j++){
   const x=j*256
   for(let b=0;b<6;b++)for(let a=0;a<3;a++){
    g.fillStyle=j===0?'#172632':j===2?(b>3?'#233440':'#1d2b38'):['#465f72','#526e80','#567683','#5c7380','#3a505b','#304557'][b]
    g.fillRect(x+a*86,b*86,86,86)
   }
   g.fillStyle='#354452'
   for(let a=0;a<=3;a++)g.fillRect(x+a*85-4,0,9,512)
   for(let a=0;a<=6;a++)g.fillRect(x,a*85-4,256,9)
   if(j===2){
    g.fillStyle='#1e303e';g.fillRect(x+116,2,21,508)
    g.fillStyle='#987745';g.fillRect(x+144,268,6,26)
   }
   if(j!==1){
    g.fillStyle='#0c161d'
    for(let u=0;u<256;u+=19)g.fillRect(x+u,0,5,512)
    for(let v=0;v<512;v+=42)g.fillRect(x,v,256,3)
   }
  }
  // Franja inferior reservada a una celosía perforada.
  g.fillStyle='#d5d3c7';g.fillRect(0,432,512,80)
  g.fillStyle='#5d6c74'
  for(let i=0;i<12;i++)for(let j=0;j<2;j++){
   const x=i*42+12+20*j,y=450+j*37
   g.beginPath();g.moveTo(x,y-13);g.lineTo(x+10,y);g.lineTo(x,y+13);g.lineTo(x-10,y);g.fill()
  }
 }))
 const teja=mate(textura(T,384,384,g=>{
  g.fillStyle='#873e2a';g.fillRect(0,0,384,384)
  for(let j=0;j<8;j++)for(let i=0;i<12;i++){
   const x=32*i,y=48*j
   g.fillStyle=['#bb6242','#b04a2e','#ad5238','#b75b39'][(i*j+7*i+3*j)%4]
   g.fillRect(x+2,y,29,45)
   g.fillStyle='#db7951';g.fillRect(x+6,y,6,41)
   g.fillStyle='#953b2c';g.fillRect(x+24,y,6,45)
  }
 }))
 return {base:mate(),huecos,teja}
}
function paño(t,f,corto,detalle,rio){
 const {l,p,panel,caja}=f,m=l/2
 const ejes=corto?[l*.155,m,l*.845]:[2.22,6.15,m,l-6.15,l-2.22]
 // Los vidrios se retranquean. Cada tramo de muro deja abierta la jamba
 // para conservar el espesor de los vanos al caminar junto al edificio.
 let previo=0
 const mosaico=(a,b,y,k,d,q)=>{
  const u=q===3?.005:(q+.02)/3,U=q===3?.66:(q+.98)/3
  const v=q===3?.009:.166,V=q===3?.15:.996
  t.cara(0xffffff,[p(a,y,d),p(b,y,d),p(b,k,d),p(a,k,d)],'huecos',[u,v,U,v,U,V,u,V])
 }
 for(const eje of ejes){
  const puerta=eje===m
  const w=puerta?.78:.71,a=eje-w,b=eje+w
  panel(previo,a,0,10.24,0,cielo)
  caja(previo,a,.015,.47,0,.048,nube)
  previo=b
  const bajo=puerta?.08:.48,alto=puerta?5.08:5.69
  panel(a,b,0,bajo,0,nube)
  panel(a,b,3.31,alto,0,cielo)
  panel(a,b,8.34,10.24,0,cielo)
  if(!puerta)caja(a,b,.01,.47,0,.048,nube)
  for(const [y,k,q] of [[bajo,3.31,puerta?2:0],[alto,8.34,puerta?2:1]]){
   mosaico(a,b,y,k,-.195,q)
   for(const i of [a,b])t.cara(azul,[p(i,y),p(i,k),p(i,k,-.197),p(i,y,-.197)])
   t.cara(0x8194a9,[p(a,k),p(b,k),p(b,k,-.197),p(a,k,-.197)])
   t.cara(piedra,[p(a,y),p(b,y),p(b,y,-.197),p(a,y,-.197)])
   if(detalle){
    for(const i of [a+.036,b-.036])caja(i-.036,i+.036,y,k,-.193,-.143,hierro)
    caja(eje-.028,eje+.028,y,k,-.183,-.127,gris)
    if(q===2){
     caja(eje+.07,eje+.155,y+1.04,y+1.295,-.19,-.117,0xd7ac64)
     caja(eje+.085,eje+.14,y+1.061,y+1.27,-.117,-.065,0x9b6b32)
    }
    if(q===1)for(const h of [y+.86,y+1.7])caja(a,b,h,h+.04,-.19,-.142,gris)
   }
  }
  mosaico(a+.01,b-.01,3.59,3.98,.012,3)
  if(!puerta||corto)for(const y of [4.19,8.43,...(puerta?[]:[5.56])]){
   caja(a-.17,b+.17,y,y+.09,0,.24,nube)
   if(detalle)caja(a-.1,b+.1,y-.09,y,.004,.14,piedra)
  }
 }
 panel(previo,l,0,10.24,0,cielo)
 caja(previo,l,.015,.47,0,.048,nube)
 for(const eje of (corto?[.27,l*.321,l*.679,l-.27]:[.27,4.14,m-2.46,m+2.46,l-4.14,l-.27])){
  const borde=eje<1||eje>l-1
  const a=eje-.31,b=eje+.31
  caja(a,b,.01,9.21,0,.078,nube)
  caja(a,b,9.52,10.3,0,.07,nube)
  if(detalle)for(let j=0;j<19;j++){
   const x=borde&&j%2===0?.047:0,y=.48+j*.452
   panel(a-x,b+x,y,y+.439,.089+x*.44,cal)
   panel(a,b,y+.44,y+.452,.088,piedra)
  }
 }
 for(const [y,h,d,c] of [[4.82,.075,.16,piedra],[4.895,.125,.25,nube],[9.02,.13,.15,piedra],
  [9.15,.15,.27,nube],[9.30,.18,.42,cal],[10.21,.13,.13,nube]])caja(-d+.01,l+d-.01,y,y+h,0,d,c)
 if(detalle)for(let x=1.3;x<l-1;x+=2.95)caja(x-.07,x+.07,9.74,9.87,.008,.31,piedra)
 // Salida al balcón entre dos ventanas angostas y los faroles.
 if(!corto){
  for(const lado of [-1,1]){
   const x=m+lado*1.39,w=rio?.16:.36,y=rio?5.43:6.53
   mosaico(x-w,x+w,y,8.33,.014,0)
   if(!rio)caja(x-w-.09,x+w+.09,y-.1,y,.02,.16,nube)
   if(detalle){
    const u=m+lado*1.975
    caja(u-.029,u+.029,7.21,7.4,.01,.063,hierro)
    caja(u-.024,u+.024,7.32,7.38,.04,.372,hierro)
    caja(u-.021,u+.021,7.16,7.32,.30,.35,hierro)
    caja(u-.09,u+.09,6.9,7.19,.23,.45,0xfcebba)
    for(const h of [6.88,7.18])caja(u-.12,u+.12,h,h+.05,.20,.49,hierro)
   }
  }
  caja(m-1.43,m+1.43,9.5,10.45,.01,.085,cielo)
  caja(m-1.51,m+1.51,10.45,10.57,.01,.19,cal)
 }
}
function balcon(t,f,ancho,d,detalle){
 const {caja,p,l}=f,m=l*.5,a=m-ancho*.5,b=m+ancho*.5
 const viga=(x,z,X,Z)=>{
  const n=round(Math.hypot(X-x,Z-z)/.35)
  for(let i=0;i<n;i++){
   const s=(i+.5)/n,u=x+(X-x)*s,v=z+(Z-z)*s
   if(!detalle){caja(u-.068,u+.068,5.16,5.93,v-.07,v+.07,nube);continue}
   // Perfil torneado de las balaustradas.
   const figura=[[.106,5.16],[.061,5.32],[.095,5.49],[.048,5.81],[.091,5.93]]
   for(let j=0;j<6;j++)for(let k=1;k<figura.length;k++){
    const q=(j,[r,y])=>p(u+r*cos(j*PI/3),y,v+r*sin(j*PI/3))
    t.cara(nube,[q(j,figura[k-1]),q(j+1,figura[k-1]),q(j+1,figura[k]),q(j,figura[k])])
   }
  }
 }
 caja(a-.15,b+.15,4.78,5.04,-.05,d+.18,cal)
 caja(a-.04,b+.04,5.04,5.16,-.02,d+.06,nube)
 viga(a+.23,d-.11,b-.23,d-.11)
 caja(a-.04,b+.04,5.93,6.035,d-.27,d+.04,nube)
 f.panel(a-.04,b+.04,5.93,6.035,d-.27,nube)
 for(const u of [a+.13,b-.13]){
  caja(u-.14,u+.14,5.15,5.94,d-.27,d+.016,nube)
  f.panel(u-.14,u+.14,5.15,5.94,d-.27,nube)
  caja(u-.17,u+.17,5.93,6.035,.02,d-.26,cal)
  viga(u,.13,u,d-.27)
  if(d<1.9){
   caja(u-.1,u+.1,4.44,4.79,0,d*.72,piedra)
   caja(u-.17,u+.17,4.65,4.8,0,d-.03,nube)
  }
 }
 if(ancho>4)for(const u of [m-.94,m+.94])caja(u-.11,u+.11,5.16,5.94,d-.26,d,nube)
}
function portico(t,f,rio,detalle){
 const {l,caja,panel,p}=f,m=l*.5,d=rio?2.08:1.27,w=rio?5.1:4.5
 balcon(t,f,w,d,detalle)
 if(!rio){
  // Paño ciego y entrante arriba del zócalo, en el lado de la plaza.
  for(const [a,b] of [[m-w/2,m-1.62],[m+.65,m+w/2]]){
   caja(a,b,.015,4.76,.015,d,cielo)
   caja(a,b,.015,.6,0,d+.046,nube)
  }
  caja(m-w/2,m+w/2,4.39,4.77,.01,d,cielo)
  panel(m+.79,m+1.6,2.02,4.13,d+.018,0x758da6)
  for(const h of [1.94,4.14])caja(m+.7,m+1.69,h,h+.07,d,d+.17,nube)
  return
 }
 for(const lado of [-1,1]){
  const u=m+lado*1.86
  caja(u-.69,u+.69,.01,.69,0,d,nube)
  caja(u-.719,u+.719,.69,.78,0,d+.07,cal)
  panel(u-.54,u+.54,.19,.59,d+.01,azul)
  for(const x of [u-.38,u+.38]){
   for(const [h,k,r,c] of [[.78,.91,.35,nube],[.91,.99,.31,piedra],[.99,3.98,.246,nube],[3.98,4.06,.28,piedra],[4.06,4.19,.335,nube],[4.19,4.29,.37,cal]]){
    const z=d-.32
    caja(x-r,x+r,h,k,z-r,z+r,c);panel(x-r,x+r,h,k,z-r,c)
   }
   if(detalle)for(let i=-2;i<=2;i++){
    const j=x+i*.126
    t.cara(cal,[p(j-.054,4.19,d+.04),p(j+.054,4.19,d+.04),p(j,3.97,d-.013)])
   }
  }
 }
 caja(m-2.52,m+2.52,4.26,4.87,0,d,nube)
 caja(m-2.57,m+2.57,4.24,4.32,0,d+.065,cal)
 for(const [a,b] of [[-2.37,-1.39],[-1.17,1.17],[1.39,2.37]])panel(m+a,m+b,4.41,4.735,d+.012,cielo)
 for(const x of [m-2.52,m+2.52]){
  const u=x+Math.sign(x-m)*.009
  t.cara(cielo,[p(u,4.41,.2),p(u,4.41,d-.19),p(u,4.72,d-.19),p(u,4.72,.2)])
 }
}
function cubierta(t,P){
 const paredes=[P[0],P[5],P[6],P[11]],f=t.fachada(P[0],P[5])
 const y=9.54,h=12.68,A=f.p(8.56,h,-8.53),B=f.p(f.l-8.56,h,-8.53)
 const [a,b,c,d]=paredes.map(([x,z])=>[x,y,z])
 for(const [u,v,w,r] of [[a,b,B,A],[c,d,A,B]])t.cara(0xffffff,[u,v,w,r],'teja',[0,0,8,0,4.8,3.1,3.2,3.1])
 for(const [u,v,w] of [[b,c,B],[d,a,A]])t.cara(0xffffff,[u,v,w],'teja',[0,0,6.7,0,3.36,3.1])
 for(let i=0;i<4;i++){
  const g=t.fachada(paredes[i],paredes[(i+1)%4])
  g.panel(.01,g.l-.01,9.5,10.24,-.118,piedra)
 }
}
export function crearIntendencia(T){
 let mats
 return (lote,detalle=true)=>{
  const grupo=new T.Group(),v=lote.huella,P=[]
  grupo.name='Antigua Intendencia Fluvial'
  for(let i=0;i<v.length;i+=2)P.push([v[i],v[i+1]])
  const t=taller(T,grupo,mats??=materiales(T))
  for(const [i,j,corto] of [[0,5,false],[5,6,true],[6,11,false],[11,0,true]]){
   const f=t.fachada(P[i],P[j])
   paño(t,f,corto,detalle,i===0)
   if(corto)balcon(t,f,2.79,.86,detalle)
   else portico(t,f,i===0,detalle)
  }
  cubierta(t,P);t.cerrar()
  return grupo
 }
}
