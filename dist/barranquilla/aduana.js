// Conjunto de la Antigua Aduana. Plantas 305 y 310 de la Gerencia de Gestión
// Catastral de Barranquilla y comprobación con OSM. Ver ADUANA.md.
import {taller,textura} from './buenavista.js'
const {sin,cos,PI,abs,round,max,min,hypot}=Math
const oro=0xe7ad39,maiz=0xf4c145,marfil=0xfdf3d7,cal=0xfffcf2,arena=0xd7be94,
 ocre=0xbb7f26,cafe=0x543326,hierro=0x293337,vidrio=0x1e3037,pino=0x16483f,
 turquesa=0x239489,rojo=0xa33d35,negro=0x15232a,teja=0xc65742,azul=0x18283e
function lote(catastro,pieza,pisos,h,x,z,w,d,a,huella){
 return {catastro,pieza,pisos,h,x,z,w,d,a,frente:0,tipo:'edificio',semilla:catastro*10+pieza,huella}
}
export const complejoAduana=[
 lote(6504,1,2,14.76,2310.04,1283.565,54.75,17.69,-.961608,
  [2287.15,1266.18,2317.64,1309.88,2332.93,1300.95,2302.42,1257.25]),
 lote(6504,2,1,6.04,2263.47,1215.421,111.59,10.35,-1.042145,
  [2230.89,1169.862,2287.15,1266.18,2296.04,1260.98,2239.79,1164.662]),
 lote(6504,3,1,6.04,2333.562,1318.829,32.94,15.92,-.961698,
  [2317.64,1309.88,2336.07,1336.3,2337.41,1336.2,2338.04,1335.26,2339.6,1326.11,
   2343.22,1318.81,2342.81,1318.21,2337.23,1322.1,2325.51,1305.3]),
 lote(7351,4,2,12.93,2230.792,1157.693,21.04,12.14,-1.042139,
  [2220.27,1151.68,2230.86,1169.81,2241.31,1163.71,2233.4,1150.16,2226.14,1148.25]),
 lote(7352,5,2,11.43,2221.67,1138.35,19.84,5.45,-.000505,
  [2211.77,1141.05,2231.57,1141.06,2231.57,1135.65,2211.77,1135.65]),
 lote(7495,6,2,7.08,2218.02,1124.60,12.54,22.15,0,
  [2211.77,1135.65,2218.61,1135.65,2218.61,1133.86,2224.27,1133.86,2224.27,1113.55,2211.77,1113.55])
]
const nombres=['Antigua Aduana','Galería de la Aduana','Ala sur de la Aduana','Estación Montoya','Estación del Tranvía','Caballerizas y locomotora']
function materiales(T){
 const mate=(map=null)=>new T.MeshLambertMaterial({map,vertexColors:true,side:T.DoubleSide})
 const rotulos=mate(textura(T,2048,512,g=>{
  g.textAlign='center';g.textBaseline='middle'
  const texto=(s,x,y,t,w)=>{g.font='bold '+t+'px Georgia,serif';g.fillText(s,x,y,w)}
  g.fillStyle='#fff8eb';g.fillRect(0,256,2048,256)
  g.fillStyle='#10191d';texto('ESTACION  MONTOYA',1024,320,133,1960)
  texto('ESTACION  DEL  TRANVIA',1024,448,122,1960)
  g.fillStyle='#fff8eb';g.shadowColor='#664020';g.shadowBlur=5;g.shadowOffsetY=5
  texto('ADMINISTRACION DE LA ADUANA',1024,63,111,2010)
  texto('A D U A N A',1024,195,117,1010)
 }))
 rotulos.alphaTest=.31
 const ladrillo=mate(textura(T,512,512,g=>{
  g.fillStyle='#a38472';g.fillRect(0,0,512,512)
  for(let j=0;j<41;j++)for(let i=-1;i<16;i++){
   g.fillStyle=['#ceb399','#c7aa90','#d3b599','#c5a694','#c9ab98'][(j*31+i*19+i*j+100)%5]
   g.fillRect(i*32+(j%2)*16,12.49*j,31.2,11.61)
  }
 }))
 const pavimento=mate(textura(T,512,512,g=>{
  g.fillStyle='#af8062';g.fillRect(0,0,512,512)
  for(let j=0;j<16;j++)for(let i=0;i<16;i++){
   for(let k=0;k<2;k++){
    const a=(i+j)%2
    g.fillStyle=['#d6997a','#bb795a','#cf946d','#c58969','#ce8960'][(j*i*19+i*13+j*31+k*23)%5]
    g.fillRect(i*32+16*k*a,j*32+16*k*(1-a),31-16*a,15+16*a)
   }
  }
  g.fillStyle='#dbc4a1';g.fillRect(0,0,12,512);g.fillRect(0,0,512,12)
 }))
 return {base:mate(),rotulos,ladrillo,pavimento}
}
function letrero(t,f,n,x,y,w,h,d){
 const a=x-w/2,b=x+w/2,u=y-h/2,v=y+h/2,p=f.p
 const i=n===1?.256:.001,j=1-i,k=.75-.25*n
 t.cara(0xffffff,[p(a,u,d),p(b,u,d),p(b,v,d),p(a,v,d)],'rotulos',[i,k+.004,j,k+.004,j,k+.246,i,k+.246])
}
function patio(t,poly){
 const uv=([x,z])=>[(x*.573+z*.82)/3.85,(x*.82-z*.573)/3.85]
 for(const tri of t.T.ShapeUtils.triangulateShape(poly.map(q=>new t.T.Vector2(...q)),[])){
  const v=tri.map(i=>poly[i])
  t.cara(0xffffff,v.map(([x,z])=>[x,.024,z]),'pavimento',v.flatMap(uv))
 }
}
function tramo(t,f,x,z,X,Z,y=0){
 const a=f.p(x,y,z),b=f.p(X,y,Z)
 return t.fachada([a[0],a[2]],[b[0],b[2]])
}
function prisma(f,a,b,y,k,d,D,c){
 f.caja(a,b,y,k,d,D,c);f.panel(a,b,y,k,d,c)
}
function cilindro(t,f,x,z,y,h,r,R,c,n=12){
 let q=(j,y,r)=>f.p(x+r*cos(j*2*PI/n),y,z+r*sin(j*2*PI/n))
 for(let j=0;j<n;j++)t.cara(c,[q(j,y,r),q(j+1,y,r),q(j+1,h,R),q(j,h,R)])
 t.cara(c,Array.from({length:n},(_,j)=>q(j,h,R)))
}
function cornisa(f,y,d,h,c=marfil){f.caja(-.017,f.l+.017,y,y+h,.005,d,c)}
function toldo(t,f,x,y,z,w,d,h,tono,borde,detalle){
 const a=x-w/2,b=x+w/2,p=f.p
 t.cara(tono,[p(a,y,z),p(b,y,z),p(b,y-h,z+d),p(a,y-h,z+d)])
 for(const u of [a,b])t.cara(tono,[p(u,y,z),p(u,y-h,z+d),p(u,y-h,z)])
 f.panel(a,b,y-h-(tono===azul?.176:.077),y-h,z+d,borde)
 if(detalle){
  for(const u of [a+.112,b-.112])t.cara(borde,[p(u,y-h,z+d),p(u,y-h-.048,z+d),p(u,y-h-.47,z),p(u,y-h-.392,z)])
  if(tono===rojo)for(let u=a+.1;u<b-.05;u+=.143)t.cara(0xca6251,[p(u,y+.01,z),p(u+.026,y+.01,z),p(u+.026,y-h+.01,z+d),p(u,y-h+.01,z+d)])
 }
}
function ventana(f,x,y,k,w,d,detalle,c=cafe,marco=marfil,puerta=false){
 const {panel,caja}=f,a=x-w/2,b=x+w/2
 caja(a-.112,b+.112,y-.08,k+.12,d,d+.046,marco)
 panel(a,b,y,k,d+.054,c)
 const n=puerta?4:3
 for(let j=0;j<n;j++){
  const u=a+.078+j*(w-.109)/n,v=u+(w-.109)/n-.053
  panel(u,v,y+(puerta?.79:.11),k-.17,d+.062,vidrio)
  if(detalle&&puerta)panel(u,v,y+.15,y+.67,d+.062,c===turquesa?0x116562:0x392620)
 }
 for(const h of [k-.77,...(detalle?[y+(k-y)*.49]:[])])panel(a,b,h,h+.077,d+.078,c)
 if(detalle&&c===cafe)for(let j=1;j<9;j++)panel(a+j*w/9-.012,a+j*w/9+.012,y+.05,k-.047,d+.089,negro)
}
function barandal(t,f,x,w,y,d,detalle,color){
 const a=x-w/2,b=x+w/2
 const r=color===hierro?.022:.048
 for(const h of [y,y+.591])f.caja(a-.024,b+.024,h,h+2*r,d-.061,d+.054,color)
 const n=round(w/(detalle?.161:.254))
 for(let j=0;j<=n;j++){
  const u=a+w*j/n
  f.panel(u-r,u+r,y+.025,y+.604,d,color)
  if(detalle&&color!==hierro)for(const i of [-1,1]){
   const p=f.p
   t.cara(color,[p(u,y+.12,d+.005),p(u+i*r*1.65,y+.28,d+.005),p(u,y+.536,d+.005)])
  }
 }
}
function arco(t,f,a,b,detalle){
 const {p}=f,centro=(a+b)*.5,r=(b-a)*.5,n=detalle?13:6
 // Arcos rebajados de la galería. Cada intradós tiene espesor propio.
 const pt=(j,h,z)=>p(centro+r*cos(PI*j/n),4.65+h+.53*sin(PI*j/n),z)
 for(let i=0;i<n;i++){
  const u=pt(i,0,0),v=pt(i+1,0,0)
  t.cara(maiz,[u,v,[v[0],5.67,v[2]],[u[0],5.67,u[2]]])
  t.cara(ocre,[u,v,pt(i+1,0,-.52),pt(i,0,-.52)])
  t.cara(cal,[pt(i,0,.027),pt(i+1,0,.027),pt(i+1,.073,.027),pt(i,.073,.027)])
  if(detalle){
   const l=pt(i,0,-.52),m=pt(i+1,0,-.52)
   t.cara(oro,[l,m,[m[0],5.68,m[2]],[l[0],5.68,l[2]]])
  }
 }
}
function fronton(t,f,galeria,detalle){
 const {l,caja,p}=f,x=l/2,v=galeria?.07:1.46,r=galeria?5.51:6.11
 const h=galeria?12.72:12.55,k=galeria?14.03:14.76
 const pt=(j,h0,d=0)=>p(x+r*j,(j?h:k)+h0,v+d)
 caja(x-r,x+r,h-.98,h,0,v,oro)
 t.cara(oro,[pt(-1,0),pt(1,0),pt(0,0)])
 for(const j of [-1,1]){
  t.cara(marfil,[pt(j,.023,.11),pt(0,.023,.11),pt(0,-.119,.11),pt(j,-.119,.11)])
  t.cara(marfil,[pt(j,.023,.11),pt(0,.023,.11),pt(0,.023,-v-.34),pt(j,.023,-v-.34)])
  t.cara(ocre,[pt(j,-.132,.045),pt(0,-.132,.045),pt(0,-.222,.045),pt(j,-.222,.045)])
  if(!galeria)t.cara(arena,[pt(j,.02,-v-.34),pt(0,.02,-v-.34),pt(0,h-k,-v-.34)])
 }
 caja(x-r-.083,x+r+.083,h-.148,h-.024,.01,v+.165,cal)
 if(galeria){
  letrero(t,f,1,x,13.183,3.806,.723,v+.132)
  for(const j of [-1,1])caja(x+r*j-.38,x+r*j+.38,12.13,12.85,.01,.194,marfil)
 }else{
  letrero(t,f,0,x,12.012,10.24,.793,v+.083)
  caja(x-r-.129,x+r+.129,11.54,11.68,.01,v+.13,marfil)
  for(const u of [x-5.543,x+5.543]){
   for(let i=0;i<20;i++){
    const g=(i,r)=>p(u+r*cos(i*PI/10),12.032+r*sin(i*PI/10),v+.094)
    t.cara(cal,[g(i,.152),g(i+1,.152),g(i+1,.215),g(i,.215)])
   }
  }
  for(const j of [-1,1,-3,3]){
   const u=x+j*1.798
   prisma(f,u-.75,u+.75,.026,1.44,.11,1.56,oro)
   for(const [a,b,r,R,c] of [[1.44,1.59,.74,.72,marfil],[1.59,1.75,.69,.61,cal],[1.75,4.32,.59,.565,cal],
    [4.32,10.99,.565,.479,0xfcc24d],[10.99,11.32,.494,.67,marfil],[11.32,11.43,.67,.69,cal]])
    cilindro(t,f,u,.836,a,b,r,R,c,detalle?20:9)
   prisma(f,u-.697,u+.697,11.43,11.55,.104,1.586,marfil)
   if(detalle){
    for(let h=0;h<2;h++)prisma(f,u-.673,u+.673,11.18+h*.135,11.25+h*.135,.113,1.556,cal)
    for(let q=0;q<16;q++){
    const a=q*PI/8
    t.cara(0xd4c6a6,[p(u+.592*cos(a),1.76,.836+.592*sin(a)),p(u+.592*cos(a+.046),1.76,.836+.592*sin(a+.046)),p(u+.568*cos(a+.046),4.308,.836+.568*sin(a+.046)),p(u+.568*cos(a),4.308,.836+.568*sin(a))])
    }
   }
  }
  caja(x-1.62,x+1.62,0,.143,0,1.79,arena)
  caja(x-1.53,x+1.53,.143,.258,0,1.45,marfil)
  if(detalle){
   cilindro(t,f,x,-.3,12.8,18.09,.049,.033,hierro,8)
   for(const [a,b,c] of [[17.26,18,0xfbd01e],[16.88,17.26,0x214d96],[16.5,16.88,0xc62838]])
    for(let i=0;i<7;i++){
     const q=(j,h)=>p(x+j*.345,h-j*.033,-.30+.23*sin(j*1.3))
     t.cara(c,[q(i,a),q(i+1,a),q(i+1,b),q(i,b)])
    }
  }
 }
}
function cuerpo(t,P,detalle){
 const frente=t.fachada(P[0],P[1]),patioCentral=t.fachada(P[2],P[3])
 for(const idx of [1,3]){
  const f=t.fachada(P[idx],P[(idx+1)%4]),{l,panel}=f
  panel(0,l,0,12.55,.005,oro)
  for(const x of [l*.174,l*.395,l*.604,l*.826]){
   ventana(f,x,6.69,10.02,1.59,.01,detalle)
   if(detalle)barandal(t,f,x,1.67,6.69,.163,true,cal)
  }
  for(const h of [5.82,10.87,11.73,12.42])cornisa(f,h,.219,.134)
 }
 for(const galeria of [false,true]){
  const f=galeria?patioCentral:frente
  const {l,p,panel,caja}=f,m=l/2,paso=(l-1.04)/15,d=galeria?-2.83:.016
  const volver=z=>[p(.2,.182,z),p(l-.2,.182,z)]
  if(galeria){
   // Porticado hacia la plaza interior y puerta en el eje del frontón.
   panel(.19,l-.1,0,5.66,d,0xd39631)
   panel(0,l,5.648,12.565,0,maiz)
   const [a,b]=volver(d),[c,e]=volver(.45)
   t.cara(marfil,[a,b,e,c])
   t.cara(marfil,[[a[0],5.642,a[2]],[b[0],5.642,b[2]],[e[0],5.642,e[2]],[c[0],5.642,c[2]]])
   caja(.17,l-.13,.015,.18,-.16,.42,0xbc815b)
   caja(.1,l-.1,.02,.083,.42,.76,0xc99871)
  }else{
   panel(0,l,0,12.565,0,0xd9a341)
   panel(m-5.4,m+5.4,10.88,11.69,.074,ocre)
   for(const u of [m-5.394,m-1.798,m+1.798,m+5.394]){
    panel(u-.809,u+.805,1.037,10.98,.051,0xba812c)
    panel(u-.751,u+.754,1.037,10.98,.053,0xc58f36)
   }
  }
  for(let j=0;j<=15;j++){
   const u=.52+paso*j
   if(galeria){
    prisma(f,u-.296,u+.296,.16,5.672,-.528,.029,maiz)
    prisma(f,u-.387,u+.387,.175,.395,-.59,.105,cal)
    prisma(f,u-.39,u+.39,4.44,4.645,-.573,.095,marfil)
    if(j<15)arco(t,f,u+.294,u+paso-.294,detalle)
    caja(u-.3,u+.3,5.646,10.98,0,.08,maiz)
    caja(u-.35,u+.35,5.915,6.259,.06,.151,marfil)
   }else if(abs(u-m)>6){
    caja(u-.309,u+.309,.03,10.88,.015,.202,oro)
    caja(u-.372,u+.372,.068,1.04,.014,.311,oro)
    caja(u-.394,u+.394,1.04,1.15,.044,.364,marfil)
   }
   for(const [y,k,w,z]of [[10.63,10.73,.31,.23],[10.73,10.85,.374,.28],[10.85,10.99,.422,.344]])
    caja(u-w,u+w,y,k,.04,z,marfil)
  }
  for(let j=-7;j<=7;j++){
   const u=m+j*paso,principal=!j,w=principal?2.36:1.54
   const puerta=principal||(!galeria&&abs(j)%2===0)
   ventana(f,u,puerta?(galeria?.185:.142):1.26,puerta&&!principal?3.74:4.72,w,d,detalle,cafe,marfil,puerta)
   if(!galeria&&puerta&&!principal){
    for(let i=-1;i<=1;i++)panel(u+.465*i-.181,u+.465*i+.181,3.94,4.62,.051,negro)
    caja(u-.91,u+.91,4.69,4.79,.04,.129,cal)
   }
   if(!galeria&&detalle)caja(u-.114,u+.114,4.82,5.08,.048,.204,marfil)
   ventana(f,u,6.36,9.68,w,.038,detalle)
   barandal(t,f,u,w+.02,6.36,.179,detalle,marfil)
   toldo(t,f,u,9.56,.132,w+.086,.862,.461,azul,negro,detalle)
   if(principal)for(const i of [-1,1])caja(u+i*.579-.068,u+i*.579+.068,6.36,9.534,.135,.201,oro)
   if(detalle&&galeria&&abs(j)%2===0){
    const x=u+.31
    caja(x-.014,x+.014,4.764,5.64,-1.55,-1.52,hierro)
    cilindro(t,f,x,-1.53,4.505,4.73,.104,.166,0xf9eac5,8)
    cilindro(t,f,x,-1.53,4.73,4.815,.166,.048,hierro,8)
    if(j!==0)banco(f,u,d+.59)
   }
  }
  for(const [y,z,h,c]of [[5.56,.168,.063,arena],[6.05,.14,.102,marfil],[6.16,.22,.079,cal],[10.95,.29,.153,marfil],
   [11.68,.408,.138,cal],[11.826,.529,.127,marfil],[12.49,.205,.093,marfil]])
   cornisa(f,y,z,h,c)
  for(const x of [1.36,l-1.36]){
   caja(x-1.34,x+1.34,12.09,12.78,.014,.239,oro)
   for(const s of [-1,1])caja(x+1.1*s-.185,x+1.1*s+.185,12.035,12.84,.173,.304,cal)
   caja(x-1.34,x+1.34,12.76,12.873,.031,.277,cal)
  }
  fronton(t,f,galeria,detalle)
 }
 t.planta(P,11.93,0xaca99f)
 for(let j=0;j<4;j++){
  const f=t.fachada(P[j],P[(j+1)%4])
  f.panel(0,f.l,11.91,12.534,-.137,arena)
 }
}
function banco(f,u,d){
 for(const i of [-1,1])prisma(f,u+.666*i-.043,u+.666*i+.043,.168,.66,d-.22,d+.22,hierro)
 prisma(f,u-.86,u+.86,.6,.668,d-.228,d+.228,cafe)
 for(const v of [.743,.87,1.01])f.panel(u-.86,u+.86,v,v+.091,d-.195,cafe)
}
function alas(t,P,sur,detalle){
 for(let i=0;i<P.length;i++){
  const f=t.fachada(P[i],P[(i+1)%P.length]),{panel,caja,l}=f
  if((sur&&i===8)||(!sur&&i%2===1))continue
  panel(0,l,0,6.04,0,oro)
  if(l<3)continue
  const n=round(l/(sur?4.34:4.73)),paso=l/n
  for(let k=0;k<n;k++){
   const x=paso*(k+.5),puerta=!sur&&i===2&&(k===0||k===3||k===10||k===21)
   ventana(f,x,puerta?.14:1.02,4.31,paso*(puerta?.54:.613),0,detalle,cafe,marfil,puerta)
   caja(x-paso*.323,x+paso*.323,4.372,4.475,.036,.194,marfil)
   if(detalle)caja(paso*k+.11,paso*k+.31,.04,4.91,.01,.148,marfil)
  }
  for(const y of [4.78,5.02,5.88])cornisa(f,y,.18,.114)
 }
 t.planta(P,6.03,0xc9b694)
}
function balcon(t,f,x,w,detalle){
 const d=.908
 f.caja(x-w/2,x+w/2,5.267,5.397,0,d,negro)
 barandal(t,f,x,w,5.394,d,detalle,hierro)
 for(const u of [x-w/2,x+w/2]){
  const r=tramo(t,f,u,0,u,d)
  barandal(t,r,d/2,d,5.394,0,detalle,hierro)
 }
 if(detalle)for(let j=0,n=Math.ceil(w/1.29);j<=n;j++){
  const x0=x-w/2+j*w/n
  t.cara(hierro,[f.p(x0,4.72,.02),f.p(x0,5.27,.02),f.p(x0,5.27,d-.12)])
 }
 toldo(t,f,x,8.832,.093,w+.084,1,.401,rojo,negro,detalle)
}
function estacion(t,P,tranvia,detalle){
 for(let i=0;i<P.length;i++){
  const f=t.fachada(P[i],P[(i+1)%P.length]),{l,panel,caja,p}=f,m=l*.5
  panel(0,l,0,10.31,0,0xffffff,'ladrillo')
  cornisa(f,9.91,.118,.31,arena)
  for(const x of [.22,l-.22]){
   caja(x-.247,x+.247,.056,10.17,.017,.077,arena)
   if(detalle)for(let k=0;k<23;k+=2)caja(x-.369,x+.369,.168+k*.426,.567+k*.426,.05,.124,0xe9d0a1)
  }
  if(!tranvia&&i===1)continue
  if(tranvia&&i===2)continue
  const lado=tranvia?i!==0:i>=3,plaza=!tranvia&&i===2
  const ejes=lado?[.5]:tranvia?[.165,.36,.652,.84]:plaza?[.274,.61,.818]:[.122,.342,.5,.658,.878]
  for(const a of ejes){
   const x=l*a
   ventana(f,x,5.439,8.423,1.5,.043,detalle,turquesa,arena,true)
   const puerta=tranvia?a<.5:plaza||a===.5
   ventana(f,x,puerta?.026:1.014,3.443,1.446,.043,detalle,turquesa,arena,puerta)
   if(detalle)for(let k=0;k<5;k++)panel(x-.67,x+.67,2.887+.071*k,2.941+.071*k,.138,pino)
  }
  if(lado){
   balcon(t,f,m,2.235,detalle)
   toldo(t,f,m,4.109,.045,2.43,1.09,.566,rojo,pino,detalle)
  }else if(tranvia){
   for(const a of [.2625,.746]){
    balcon(t,f,l*a,6.156,detalle)
    toldo(t,f,l*a,4.1,.045,6.543,1.06,.562,rojo,pino,detalle)
   }
   letrero(t,f,3,l*.2625,4.586,6.544,.603,.144)
  }else if(plaza){
   balcon(t,f,.274*l,2.26,detalle);balcon(t,f,.714*l,5.51,detalle)
   ventana(f,l*.088,.026,3.423,1.009,.026,detalle,turquesa,arena,true)
   ventana(f,l*.925,.066,2.126,1.011,.046,detalle,turquesa,arena,true)
   ventana(f,l*.925,2.369,4.889,1.011,.046,detalle,turquesa,arena)
   toldo(t,f,l*.435,4.04,.045,l*.751,1.184,.59,rojo,pino,detalle)
  }else{
   for(const a of [.122,.5,.878])balcon(t,f,a*l,a===.5?8.573:2.545,detalle)
   toldo(t,f,m,4.062,.045,l-.97,1.176,.589,rojo,pino,detalle)
   letrero(t,f,2,m,4.613,7.61,.608,.174)
   t.cara(0xffffff,[p(m-4.954,10.21),p(m+4.954,10.21),p(m,12.923)],'ladrillo',[0,0,2.4,0,1.2,.702])
   ventana(f,m,10.289,11.622,.938,.031,detalle,turquesa,arena,true)
   barandal(t,f,m,2.06,10.309,.34,detalle,hierro)
   for(const s of [-1,1]){
    const u=m+s*4.975
    t.cara(pino,[p(u,10.24,.374),p(m,12.93,.374),p(m,12.723,.374),p(u,10.037,.374)])
    t.cara(rojo,[p(u,10.24,.378),p(m,12.93,.378),p(m,12.93,-6.067),p(u,10.24,-6.067)])
   }
  }
  if(tranvia){
   cornisa(f,10.217,.248,.182,marfil)
   const n=round(l/3.7)
   for(let j=0;j<=n;j++){
    const x=.19+(l-.38)*j/n
    caja(x-.17,x+.17,10.31,11.336,-.286,.039,arena)
    caja(x-.233,x+.233,11.336,11.431,-.315,.098,marfil)
   }
   barandal(t,f,m,l-.246,10.45,-.045,detalle,hierro)
  }
 }
 if(tranvia){t.planta(P,10.31,0xb89c7b);return}
 // Montoya. Cumbrera corta de teja rojiza y faldón sobre el chaflán.
 const g=t.fachada(P[0],P[1]),L=g.l
 const A=g.p(6.83,12.734,-6.066),B=g.p(L-6.03,12.734,-6.066)
 const V=P.map(([x,z])=>[x,10.218,z])
 for(let i=0;i<5;i++){
  const q=V[i],r=V[(i+1)%5]
  t.cara(teja,i===0?[q,r,B,A]:i===2?[q,r,A,B]:[q,r,i===1?B:A])
  const f=t.fachada(P[i],P[(i+1)%5])
  f.caja(-.23,f.l+.23,10.035,10.24,-.032,.528,pino)
  f.caja(-.23,f.l+.23,10.24,10.31,-.042,.454,rojo)
 }
}
function caballerizas(t,contorno,detalle){
 const P=[[2211.77,1133.86],...contorno.slice(3)]
 const paso=t.fachada(contorno[0],contorno[1])
 paso.caja(0,paso.l,.026,3.22,-1.79,0,arena)
 for(let i=0;i<4;i++){
  const f=t.fachada(P[i],P[(i+1)%4]),{l,p,panel,caja}=f
  panel(0,l,0,7.07,0,0xdfd1af)
  for(const h of [.91,5.895,6.866])cornisa(f,h,.21,.155)
  if(i===0)continue
  const n=i===2?3:5
  for(let q=0;q<n;q++){
   const u=l/n*(q+.5)
   ventana(f,u,1.09,3.601,2.174,.021,detalle,pino,marfil)
   const curva=(j,r,d)=>p(u+cos(j*PI/12)*r,3.624+sin(j*PI/12)*r,d)
   for(let j=0;j<12;j++){
    t.cara(negro,[p(u,3.609,.098),curva(j,1.106,.098),curva(j+1,1.106,.098)])
    t.cara(marfil,[curva(j,1.106,.099),curva(j,1.224,.099),curva(j+1,1.224,.099),curva(j+1,1.106,.099)])
   }
   caja(u+l/(2*n)-.2,u+l/(2*n)+.015,.03,5.966,0,.092,arena)
  }
 }
 t.planta(P,6.923,0xaa978a)
 locomotora(t,detalle)
}
// Locomotora de exposición junto a las Caballerizas. Orientación aproximada.
function locomotora(t,detalle){
 const f=t.fachada([2225.55,1105.14],[2211.55,1105.14]),{p}=f
 const caja=(a,b,y,Y,z,Z,c)=>prisma(f,7+a,7+b,y,Y,z,Z,c)
 patio(t,[[2221.33,1104.07],[2221.33,1106.14],[2225.11,1106.14],[2236.15,1132.35],[2238.44,1129.86],[2226.51,1104.07]])
 caja(-2.79,2.79,.01,.169,-5.34,5.34,arena)
 caja(-2.418,2.418,.159,.308,-4.919,4.919,0xc28063)
 caja(-1.46,1.46,.305,.581,-4.59,4.59,0x70675b)
 for(const lado of [-1,1]){
  caja(.67*lado-.044,.67*lado+.044,.576,.691,-4.59,4.59,negro)
  if(detalle&&lado===1)for(let z=-4.2;z<4.3;z+=.59)caja(-1.06,1.06,.57,.63,z,z+.18,cafe)
  for(const z of [-2.55,-.36,1.33,2.68]){
   const r=z>2?.349:.499
   for(let i=0,n=detalle?16:8;i<n;i++){
    const v=(j,r,d=0)=>p(7+(.83+d)*lado,.70+r+r*sin(j*2*PI/n),z+r*cos(j*2*PI/n))
    t.cara(hierro,[v(i,r),v(i+1,r),v(i+1,r,-.16),v(i,r,-.16)])
    t.cara(negro,[v(i,r),v(i+1,r),v(i,0)])
    if(detalle){
     t.cara(rojo,[v(i,r-.042,.02),v(i+1,r-.042,.02),v(i+1,r-.096,.02),v(i,r-.096,.02)])
     if(!(i%2))t.cara(rojo,[v(i,r-.075,.023),v(i+.29,r-.075,.023),v(i+.34,.073,.023),v(i-.11,.073,.023)])
     t.cara(arena,[v(i,.088,.038),v(i+1,.088,.038),v(i,0,.038)])
    }
    t.cara(arena,[v(i,r,.03),v(i+1,r,.03),v(i+1,r-.047,.03),v(i,r-.047,.03)])
   }
  }
 }
 caja(-.97,.97,1.38,1.76,-3.515,3.59,negro)
 caja(-1.087,1.087,1.113,1.76,3.54,3.72,rojo)
 caja(-1.057,1.057,1.72,2.915,-3.33,-1.086,rojo)
 caja(-1.021,1.021,2.91,3.714,-3.211,-1.218,vidrio)
 for(const lado of [-1,1]){
  if(detalle){
   const X=.96*lado
   caja(X-.047,X+.047,1.049,1.157,-2.57,1.51,0x9d9983)
   caja(X-.133,X+.133,1.02,1.256,1.35,1.88,negro)
   caja(X-.061,X+.061,1.835,1.894,-1.09,2.75,0x69756c)
   for(const z of [-2.55,-.36,1.33])caja(X-.082,X+.082,1.012,1.206,z-.087,z+.087,arena)
  }
  for(const z of [-3.244,-2.22,-1.245])caja(lado-.067,lado+.067,2.85,3.753,z,z+.117,rojo)
  caja(lado-.09,lado+.09,1.97,2.72,-3.034,-1.495,pino)
 }
 caja(-1.223,1.223,3.691,3.854,-3.474,-1.066,rojo)
 const q=(j,z,r)=>p(7+r*cos(j*PI/10),2.408+r*sin(j*PI/10),z)
 for(let i=0;i<20;i++){
  t.cara(i<9?0x36584e:hierro,[q(i,-1.101,.748),q(i+1,-1.101,.748),q(i+1,3.225,.748),q(i,3.225,.748)])
  t.cara(hierro,[p(7,2.408,3.225),q(i,3.225,.748),q(i+1,3.225,.748)])
  t.cara(negro,[p(7,2.408,3.253),q(i,3.253,.546),q(i+1,3.253,.546)])
  if(detalle){
   for(const z of [-.614,1.32,2.96])t.cara(negro,[q(i,z,.754),q(i+1,z,.754),q(i+1,z+.07,.754),q(i,z+.07,.754)])
   if(!(i%2))t.cara(0x89877c,[q(i-.144,3.267,.517),q(i+.147,3.267,.518),q(i,3.267,.448)])
  }
 }
 if(detalle){
  caja(-.302,.326,2.342,2.394,3.236,3.304,hierro)
  caja(-.12,.12,1.246,1.436,3.716,3.921,negro)
  for(const u of [-.89,.89])caja(u-.09,u+.09,1.389,1.554,3.715,3.885,hierro)
  for(let u=-1;u<1.07;u+=.161)caja(u-.017,u+.017,1.641,1.679,3.718,3.731,0xd47354)
 }
 cilindro(t,f,7,2.37,2.97,4.213,.195,.246,negro,13)
 cilindro(t,f,7,2.37,4.21,4.31,.279,.28,hierro,13)
 cilindro(t,f,7,.12,2.996,3.571,.334,.284,pino,13)
 caja(-.224,.224,3.053,3.48,2.763,3.26,rojo)
 caja(-.125,.125,3.128,3.392,3.235,3.298,marfil)
 if(detalle)for(let i=-6;i<=6;i++){
  const u=7+i*.15
  t.cara(hierro,[p(u,1.21,3.694),p(u+.066,1.21,3.694),p(u+.066,.706,4.166),p(u,.706,4.166)])
 }
}
function farol(t,f,x,z){
 cilindro(t,f,x,z,.02,.38,.231,.166,hierro,8)
 cilindro(t,f,x,z,.37,4.436,.082,.053,negro,8)
 for(const q of [-1,1]){
  prisma(f,x-.533,x+.533,3.791,3.869,z-.043,z+.043,hierro)
  const X=x+q*.534
  cilindro(t,f,X,z,3.85,3.98,.067,.158,hierro,9)
  cilindro(t,f,X,z,3.98,4.17,.169,.218,cal,9)
  cilindro(t,f,X,z,4.17,4.343,.218,.086,cal,9)
 }
}
function arbol(t,f,x,z){
 cilindro(t,f,x,z,.14,3.62,.099,.064,cafe,7)
 for(let i=0;i<8;i++){
  const u=i*2.39996,v=3.12+i*.284,k=i===7?.07:1.1+.27*cos(i*2.331)
  const X=x+k*cos(u),Z=z+k*sin(u)
  const p=(j,h,r)=>f.p(X+r*cos(j*PI/3),h+v,Z+r*sin(j*PI/3))
  const q=f.p(x,1.356+.213*i,z)
  t.cara(cafe,[q,f.p(x+.076,1.356+.213*i,z+.076),p(0,.21,.02)])
  for(let j=0;j<6;j++){
   const r=1+.175*cos(3.711*j+i),R=1+.175*cos(3.711*(j+1)+i)
   t.cara([0x477332,0x588339,0x528331,0x79a548][(j+i)%4],[p(j,.018,r),p(j+1,.018,R),p(j+1,.716,R*.7),p(j,.716,r*.7)])
   t.cara(0x76a145,[p(j,.716,r*.7),p(j+1,.716,R*.7),p(j,1.12,0)])
   t.cara(0x38582d,[p(j,.018,r),p(j+1,.018,R),p(j,-.789,0)])
  }
 }
}
function seto(f,a,b,d){
 prisma(f,a,b,.026,.199,d-.491,d+.491,0xbb9c78)
 prisma(f,a+.047,b-.047,.198,.626,d-.431,d+.431,0x385626)
 for(let u=a+.214;u<b-.117;u+=.263){
  const r=.12+.059*sin(u*13)
  prisma(f,u-r,u+r,.53,.724+r,d-.353,d+.356,0x597933)
 }
}
function plazas(t,P,pieza,detalle){
 if(pieza===1){
  patio(t,[[2364.43,1263.96],[2339.41,1233.37],[2327.84,1241.45],[2334.98,1249.42],[2353.3,1272.65],[2353.74,1273.53],
   [2353.81,1274.52],[2353.39,1275.63],[2352.68,1276.32],[2351.97,1276.64],[2350.98,1276.71],[2350.08,1276.42],
   [2349.46,1275.94],[2331.06,1252.63],[2323.66,1244.37],[2303.33,1258.56],[2332.07,1299.72],[2339.33,1294.65],
   [2335.3,1294.73],[2335.21,1291.77],[2342.41,1291.54],[2342.56,1291.66],[2342.59,1292.38],[2362,1278.83]])
  patio(t,[[2274.72,1279.18],[2292.27,1299.82],[2327.35,1342.27],[2336.02,1336.22],[2287.15,1266.18],[2271.82,1276.88]])
  if(!detalle)return
  const f=t.fachada(P[2],P[3])
  for(const [x,z]of [[4.1,18.3],[46.41,10.404]])arbol(t,f,x,z)
  for(const x of [18.61,35.21])for(const z of [11.3,24.6])farol(t,f,x,z)
  for(const [x,z]of [[7.9,5.8],[7.9,12.4],[4.1,18.3],[4.1,24.3],[11.1,8.3],[46.41,10.404],[13.2,19.61],[43.82,20.32]]){
   prisma(f,x-1.17,x+1.17,.025,.13,z-1.17,z+1.17,arena)
   prisma(f,x-1.095,x+1.095,.124,.498,z-1.095,z+1.095,0x4a6735)
   for(let k=0;k<16;k++){
    const a=x+.941*cos(2.398*k),b=z+.961*sin(2.398*k)
    prisma(f,a-.091,a+.091,.489,.563+.076*sin(k),b-.095,b+.095,k%3?0x8a9832:0xe9a92a)
   }
  }
 }
 if(pieza===2)patio(t,[[2226.49,1198.73],[2236.36,1197.96],[2255.98,1233.2],[2253.72,1246.61],[2267.24,1273.25],[2270.51,1275.85],[2287.13,1266.14],[2230.89,1169.862],[2220.53,1175.91]])
 if(pieza===4){
  patio(t,[[2230.89,1169.86],[2239.79,1164.66],[2245.73,1174.83],[2245.96,1174.81],[2262,1141],[2245.3,1122.71],[2232.58,1136.67],[2231.57,1141.06],[2210,1141.06],[2210,1177.88],[2220.53,1175.91]])
  if(detalle){
   const f=t.fachada(P[0],P[1]),g=t.fachada(P[2],P[3])
   for(const u of [1.06,14.38])farol(t,g,u,4.34)
   seto(f,1.96,8.34,2.13);seto(f,12.64,18.42,2.13)
   seto(g,5.83,8.08,1.086)
  }
 }
}
export function crearAduana(T){
 let mats
 return(lote,detalle=true)=>{
  const grupo=new T.Group(),P=[],{pieza,huella}=lote
  grupo.name=nombres[pieza-1]
  const t={...taller(T,grupo,mats??=materiales(T)),T}
  for(let i=0;i<huella.length;i+=2)P.push([huella[i],huella[i+1]])
  if(pieza===1)cuerpo(t,P,detalle)
  if(pieza===2||pieza===3)alas(t,P,pieza===3,detalle)
  if(pieza===4||pieza===5)estacion(t,P,pieza===5,detalle)
  if(pieza===6)caballerizas(t,P,detalle)
  plazas(t,P,pieza,detalle);t.cerrar()
  return grupo
 }
}
