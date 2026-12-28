// Calle 47 y carrera 53. Secuencia de kaartcam del 5 de febrero de 2018.
// Posiciones y fuentes en CRUCE_47.md. Las dos esquinas conservan la huella OSM.
const tienda=794730854,pescado=794730844
const perfiles=new Map([[tienda,[6.24,1]],[pescado,[3.12,1]]])
export const edificio47=id=>perfiles.get(id)
export const visitas47=[
 ['tienda-53',tienda,'Tienda La 53 · 2018',1657.9,805.2,-1.014,-.174,'Carrera 53 #47-02',189328800],
 ['bendicion',pescado,'La Bendición de Dios · 2018',1655.25,813.27,-2.259,.002,'Calle 47 con carrera 53',189328827]
]
const cal=0xfffefa,hueso=0xf3ebe2,fondo=0x202024,gris=0x8d8d86,
 rojo=0xa1372a,vino=0x872831,verde=0x92d967,azul=0x1babbf,acero=0xbebebc
export function alzado47(b,detalle,marco,plano,caja,techo,avisos){
 if(!perfiles.has(b.osm))return false
 const esTienda=b.osm===tienda,p=b.huella,H=b.h
 if(p?.length!==(esTienda?12:8))return false
 let x,z,dx,dz,l
 function lado(i){
  const a=i*2,k=(a+2)%p.length
  x=p[a];z=p[a+1];l=Math.hypot(p[k]-x,p[k+1]-z)
  dx=(p[k]-x)/l;dz=(p[k+1]-z)/l
  marco(x,z,dx,dz)
 }
 const pan=(u,y,w,h,c,d=.024,m=0)=>plano(u-w*.5,y,d,w,0,0,0,h,0,m,1,1,c,.84)
 const viga=(u,y,w,h,d,c,k=0)=>caja(u,y,k+d*.5,w,h,d,c,0,true)
 function texto(nombre,u,y,w,h,color,d=.12){
  avisos.push({nombre,x:x+u*dx-d*dz,z:z+u*dz+d*dx,dx,dz,y,w,h,
   colores:[null,0,color],expandir:true})
 }
 function reja(u,y,w,h,c,d=.114){
  const n=Math.round(w/.164)
  for(let j=0;j<=n;j++)pan(u+w*(j/n-.5),y,.025,h,c,d)
  for(let k=0;k<=3;k++)pan(u,y+(h-.03)*k/3,w,.03,c,d+.004)
 }
 function ventana(u,y,w,h,c=cal,barrotes=false){
  pan(u,y-.044,w+.109,h+.098,c,.047)
  plano(u-w*.5,y,.064,w,0,0,0,h,0,31,207/496,112/240,0xdde6dc,.69,252/496,83/240)
  if(detalle){
   viga(u,y-.09,w+.147,.085,.163,c)
   if(barrotes)reja(u,y,w,h,c)
  }
 }
 function diagonales(a,b){
  const h=1.22,y=.179
  pan((a+b)*.5,y,b-a,h,vino,.031)
  if(!detalle)return
  for(const s of [-1,1])for(let k=a-h;k<b;k+=.365){
   const m=Math.max(a,k),n=Math.min(b,k+h)
   if(n-m<.03)continue
   plano(m,y+(s<0?h-m+k:m-k),.046,n-m,s*(n-m),0,0,.021,0,0,1,1,0xe7bb9b)
  }
 }
 function ventas(u,w,frontal){
  const y=.179
  pan(u,y,w,2.60,fondo,.051)
  if(detalle){
   const colores=[0x7ca37a,0xc15334,0xe8c479,0xd8e2d3,0x397ca2,0xa38f8f]
   for(let k=0;k<3;k++){
    pan(u,1.006+k*.284,w*.89,.032,0x625049,.063)
    for(let j=0;j<8;j++)pan(u+w*(j-3.5)*.106,1.039+k*.284,w*.074,
      .11+((j+2*k)%4)*.032,colores[(j+3*k)%6],.07)
   }
   viga(u,.193,w*.93,.748,.174,frontal?0xb94350:0x4e6466)
   pan(u,.31,w*.81,.42,frontal?0xd66468:0x728283,.18)
   pan(u,.705,w*.8,.031,hueso,.186)
   viga(u,.911,w*.95,.069,.207,acero)
  }
  for(const s of [-1,1])viga(u+w*s*.5,.17,.072,2.601,.107,acero)
  pan(u,1.975,w,.805,0xede2d4,.085)
  if(detalle)for(let j=0;j<10;j++)pan(u,2.0+.078*j,w,.014,0x979082,.092)
  pan(u,1.954,w,.048,gris,.1)
 }
 function tiendaFrente(){
  const tramos=[[0,1.614],[3.981,7.272],[9.605,11.29],[14.945,l]]
  for(const [a,b] of tramos)diagonales(a,b)
  ventas(2.8,2.359,false);ventas(8.439,2.339,true)
  // Franja blanca y verde entre las dos persianas. El toldo deja ver las vitrinas.
  viga(5.598,2.282,3.607,.629,.114,cal)
  pan(5.598,2.287,3.615,.067,0x176e4a,.128)
  texto('TIENDA',5.26,2.356,2.28,.544,'#922637',.136)
  pan(6.956,2.425,.729,.339,0x2e3e32,.135)
  texto('LA 53',6.956,2.447,.67,.295,'#fff8e7',.146)
  if(detalle){
   pan(4.704,1.646,.464,.639,rojo,.083)
   for(let k=0;k<4;k++)pan(4.704,1.733+k*.118,.327,.066,cal,.091)
  }
  pan(13.12,.159,3.601,2.64,0x3f3129,.044)
  for(let k=0;k<3;k++){
   const u=11.94+1.185*k
   viga(u,.158,1.154,2.102,.067,cal)
   if(detalle)for(let j=0;j<16;j++)pan(u,.252+.122*j,1.121,.012,0xc7c3bb,.088)
  }
  texto('LA 53',13.12,2.297,1.69,.395,'#e4cc95')
  // El paño de la izquierda sobresale. A la derecha queda la balaustrada.
  viga(l/2,2.921,l,.236,.817,cal)
  viga(2.434,3.15,4.869,2.927,.453,0xfcfaf5)
  plano(.776,4.187,.465,3.481,0,0,0,1.336,0,26,.889,.792,0xffebaf,.78,.045,.123)
  viga(7.33,3.15,4.938,2.91,.19,cal)
  for(const u of [5.658,7.211,8.745]){
   pan(u,4.821,.781,.624,0xa2a19a,.203)
   pan(u,4.872,.704,.523,0x415251,.218)
   pan(u,4.872,.052,.523,hueso,.226)
  }
  viga(10.269,3.161,.937,2.913,.575,cal)
  ventana(13.082,3.432,3.58,2.095)
  viga(13.058,3.109,4.68,.644,.821,cal)
  viga(13.058,4.426,4.68,.123,.155,hueso,.689)
  for(let j=0;j<14;j++){
   const u=10.856+j*.337
   viga(u,3.732,.079,.709,.088,cal,.71)
   if(detalle)for(const y of [3.774,4.288])viga(u,y,.148,.092,.156,hueso,.676)
  }
  viga(l*.5,H-.186,l,.186,.894,cal)
  if(detalle){
   for(const u of [2.8,8.439,13.12])viga(u,2.884,.353,.041,.189,0x626562,.302)
   for(const u of [2.8,8.439])viga(u,.039,2.396,.142,.264,0xbf7a61)
  }
 }
 function tiendaCostado(){
  diagonales(0,1.287);diagonales(3.704,7.18);diagonales(9.9,l)
  ventas(8.536,2.691,false)
  viga(2.48,.124,2.314,2.531,.066,0xf4e8d7)
  if(detalle)for(let j=0;j<26;j++)pan(2.48,.21+j*.09,2.269,.014,gris,.079)
  viga(l*.5,2.921,l,.236,.45,cal)
  ventana(4.26,4.165,2.106,1.245)
  ventana(9.605,4.165,2.87,1.245)
  viga(l*.5,H-.173,l,.173,.593,cal)
 }
 function puerta(u,w,c){
  pan(u,.075,w+.115,2.25,c,.058)
  pan(u,.112,w,2.15,c===cal?0xd9d7d5:0x252322,.065)
  if(detalle){
   reja(u,.113,w,2.15,c)
   for(let k=1;k<8;k++)pan(u,.113+k*.266,w,.021,c,.119)
   pan(u+w*.347,1.019,.10,.231,gris,.124)
  }
  viga(u,.016,w+.165,.115,.18,0xb9997a)
 }
 function celosia(u){
  pan(u,2.46,.748,.236,cal,.031)
  for(let k=0;k<4;k++)pan(u+(k-1.5)*.174,2.502,.135,.147,0x3c4143,.048)
  if(detalle)for(let k=0;k<4;k++)for(const s of [-1,1])
   plano(u+(k-1.5)*.174-.073,2.563-.067*s,.056,.146,.13*s,0,0,.024,0,0,1,1,cal)
 }
 function pescaderia(){
  // La vivienda azul y la esquina verde comparten la cara de la calle 47.
  const ancho=5.747
  pan(ancho/2,0,ancho,H,azul,.015)
  ventana(1.131,1.094,1.079,1.079,cal,true)
  puerta(3.079,1.061,cal)
  ventana(4.732,1.062,1.36,1.165,cal,true)
  for(const u of [3.079,4.732])celosia(u)
  puerta(6.59,1.047,0x181b1a)
  if(detalle){
   for(const s of [-1,1])for(const t of [-1,1])
    plano(1.131,1.63+t*.312,.139,s*.264,-t*.312,0,0,.033*s,0,0,1,1,cal)
   viga(5.759,2.22,.169,.279,.13,0x958b74)
   viga(7.495,2.435,.142,.248,.11,0x95927f)
  }
  const u=l-.817
  pan(u,.188,1.548,2.54,0xfffce9,.054)
  pan(u,.188,1.548,.146,rojo,.064)
  texto('DISTRIBUIDORA',u,2.497,1.417,.198,'#232d35')
  texto('LA BENDICIÓN DE DIOS',u,2.232,1.493,.251,'#a53429')
  texto('PESCADO DE MAR',u,1.989,1.337,.193,'#25363a')
  for(const [i,r] of ['CHIVO    JUREL    CERDO','COJINÚA     POLLO','SIERRA    PECHUGA','RÓBALO     FILETE','PARGO ROJO    QUESO','SÁBALO     SUERO','MOJARRA'].entries())
   texto(r,u,1.764-i*.2,1.348,.185,'#9e3b2a')
  viga(l/2,H-.158,l,.157,.391,cal)
  pan(l/2,H-.064,l,.064,gris,.398,7)
 }
 for(let i=0;i<p.length/2;i++){
  lado(i)
  pan(l/2,-.109,l,H+.109,esTienda?cal:i===2||i===1?verde:azul,0)
  pan(l/2,0,l,.164,esTienda?0x8f6255:0x63877b,.01)
 }
 techo(b,esTienda?2:7,esTienda?0xddd8d0:0xbcb3a9)
 lado(1)
 if(esTienda){
  tiendaFrente()
  lado(0);tiendaCostado()
 }else{
  pescaderia()
  lado(2)
  ventana(l*.341,1.224,1.211,.905,fondo,true)
  ventana(l*.79,1.224,1.24,.905,fondo,true)
  puerta(l*.576,1.002,fondo)
  viga(l/2,H-.158,l,.157,.391,cal)
 }
 return true
}
