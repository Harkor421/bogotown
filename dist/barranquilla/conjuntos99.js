import {casa14,fotosCasa14} from './vizcayaCasa.js'
import {cota} from './terreno.js'
// Datos en metros. Centro, normal hacia la vía interna, ancho, fondo y OSM.
// El acceso y las hileras son independientes del eje de la calle pública.
const vizcaya=[
 [-3346.3,-1372.1,-0.02454,12.1,14,677161636],
 [-3331.3,-1369.2,-0.02454,12.9,13,677161637],
 [-3314.6,-1367.8,-0.01227,14.3,13.5,677161638],
 [-3347.8,-1346,3.05569,10.9,12.4,677161639],
 [-3349.2,-1330.6,-1.6567,14.2,11.2,677161640],
 [-3350.9,-1315.1,-1.61988,13.6,10.8,677161641],
 [-3351.9,-1300.9,-1.6198800000000002,11.9,12.3,677161642],
 [-3324.2,-1344,1.50944,12.8,11.3,677161643],
 [-3326.9,-1328.7,1.52171,13.7,13.6,677161644],
 [-3328,-1313,1.49717,12.1,13.2,677161645],
 [-3329.8,-1299.2,1.52171,13,13.1,677161646],
 [-3295.9,-1358,-1.63216,18,12,677161649],
 [-3298,-1341,-1.63216,12,11.3,677161650],
 [-3300.1,-1325.8,-1.61988,13.6,11.9,677161651],
 [-3301.8,-1310.2,-1.58307,13.6,11,677161652],
 [-3302.6,-1296,-1.59534,12.5,11.7,677161653],
 [-3406.6,-1359,1.12901,12.1,13.1,677169732],
 [-3412.6,-1345.3,1.12901,11.9,12.5,677169734],
 [-3419.6,-1332.3,1.14128,13.4,12.3,677169736],
 [-3424.8,-1318.4,1.14128,11.6,12.9,677169738],
 [-3447.2,-1324.9,-2.01258,16.1,13.1,677169740],
 [-3440,-1340.4,-2.02485,11,11.9,677169742],
 [-3433.7,-1353.1,-2.03713,12.4,12,677169744],
 [-3428.3,-1366.2,-2.06167,11.9,11.8,677169746],
 [-3465,-1347.3,1.12901,12.5,10.8,677169748],
 [-3459.9,-1361,1.11674,11.5,11.7,677169750],
 [-3452.4,-1374.2,1.09219,12.6,11.4,677169752],
 [-3442.3,-1390.2,0.52769,11.1,12.7,677169754],
 [-3424.6,-1393.8,-0.51542,14,11.5,677169756],
 [-3409.1,-1387.5,-0.4786,12.8,13.5,677169758],
 [-3395.3,-1384.9,-.40496,11.3,12.5,677169762],
 [-3360.9,-1374.9,-0.15953,12.2,13.1,677169763],
 [-3403.6,-1310.2,2.9207,12.3,13.6,677169767],
 [-3389.4,-1307.4,3.01887,11.2,13.6,677169769],
 [-3373.7,-1305.1,3.10478,13.6,12.4,677169771]
]
const alameda=[
 [-2417,-2183,2.79798,6.3,13.3,675045988],
 [-2545.3,-2116.2,2.79798,6.3,13.3,675166425],
 [-2498.1,-2099.4,2.79798,6.3,13.2,675166426],
 [-2533.5,-2112,2.79798,6.3,13.3,675166427],
 [-2539.4,-2114.1,2.79798,6.3,13.3,675166428],
 [-2521.7,-2107.8,2.79798,6.3,13.3,675166429],
 [-2527.6,-2109.9,2.79798,6.3,13.3,675166430],
 [-2509.9,-2103.6,2.79798,6.3,13.2,675166431],
 [-2515.8,-2105.7,2.79798,6.3,13.3,675166432],
 [-2504,-2101.5,2.79798,6.3,13.2,675166433],
 [-2528.5,-2130.9,-0.34361,6.3,13.3,675166434],
 [-2481.3,-2114.2,-0.34361,6.3,13.2,675166435],
 [-2516.7,-2126.7,-0.34361,6.3,13.3,675166436],
 [-2522.6,-2128.8,-0.34361,6.3,13.3,675166437],
 [-2504.9,-2122.5,-0.34361,6.3,13.3,675166438],
 [-2510.8,-2124.6,-0.34361,6.3,13.3,675166439],
 [-2493.1,-2118.4,-0.34361,6.3,13.2,675166440],
 [-2499,-2120.5,-0.34361,6.3,13.2,675166441],
 [-2487.2,-2116.3,-0.34361,6.3,13.2,675166442],
 [-2471.2,-2127.3,2.79798,6.3,13.2,675166444],
 [-2494.9,-2135.7,2.79798,6.5,13.3,675166447],
 [-2500.6,-2137.7,2.82252,5.9,13.3,675166448],
 [-2483,-2131.5,2.79798,6.3,13.2,675166449],
 [-2488.9,-2133.6,2.79798,6.3,13.2,675166450],
 [-2477.1,-2129.4,2.79798,6.3,13.2,675166451],
 [-2456.5,-2142,-0.33134,5.8,13.2,675166453],
 [-2491.7,-2153.8,-0.33134,6.4,13.2,675166454],
 [-2480.3,-2150,-0.33134,6.9,13.2,675166456],
 [-2486.1,-2151.9,-0.33134,5.5,13.2,675166457],
 [-2468.6,-2146.1,-0.33134,6.7,13.2,675166459],
 [-2474.4,-2148,-0.33134,5.6,13.2,675166460],
 [-2462.3,-2143.9,-0.33134,6.5,13.1,675166461],
 [-2474.9,-2186.9,-0.33134,6.1,13.1,675166471],
 [-2427.8,-2170.2,-0.34361,6.3,13.3,675166472],
 [-2463.2,-2182.8,-0.34361,6.3,13.2,675166473],
 [-2469.1,-2184.8,-0.33134,6.4,13.2,675166474],
 [-2451.4,-2178.6,-0.34361,6.3,13.3,675166475],
 [-2457.3,-2180.7,-0.34361,6.3,13.2,675166476],
 [-2439.6,-2174.4,-0.34361,6.3,13.3,675166477],
 [-2445.5,-2176.5,-0.34361,6.3,13.3,675166478],
 [-2433.7,-2172.3,-0.34361,6.3,13.3,675166479],
 [-2464.2,-2199.8,2.79798,6.3,13.2,675166480],
 [-2458.3,-2197.7,2.79798,6.3,13.2,675166481],
 [-2452.4,-2195.6,2.79798,6.3,13.2,675166482],
 [-2446.5,-2193.5,2.79798,6.3,13.2,675166483],
 [-2440.6,-2191.3,2.79798,6.3,13.2,675166484],
 [-2434.7,-2189.2,2.79798,6.3,13.2,675166485],
 [-2428.8,-2187.1,2.79798,6.3,13.2,675166486],
 [-2423,-2185.1,2.79798,6.3,13.3,675166487],
 [-2445.8,-2157.3,2.81025,5.8,13.2,679345619],
 [-2487.2,-2171.2,2.82252,6.3,13,679345620],
 [-2481,-2169.1,2.81025,6.3,13.1,679345621],
 [-2475.4,-2167.2,2.81025,5.4,13.1,679345622],
 [-2469.6,-2165.3,2.81025,7,13.1,679345623],
 [-2457.9,-2161.3,2.81025,6.7,13.2,679345624],
 [-2451.6,-2159.2,2.81025,6.5,13.1,679345625],
 [-2463.7,-2163.3,2.81025,5.6,13.1,679345626],
 [-2498,-2156.1,-0.33134,6.3,13,679345627],
 [-2511.9,-2141.4,2.82252,6,13.2,679345628],
 [-2506.3,-2139.5,2.82252,6,13.3,679345629]
]
const {PI,cos,sin}=Math
const marfil=0xfff6e6,arena=0xd6b183,sombra=0x58493b,teja=0xb65c3c,barro=0x904329,hojas=0x577439
const cristal=[0x396568,0x4b777e,0x42696f,0x65878a,0x537178]
const caja=d=>(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
// La fachada de calle de la casa junto a la portería se ve de frente
// desde el exterior. Conservamos el giro de la casa y el acceso por dentro.
function calleVizcaya(d,w,f,vidrio){
 const b=caja(d),l=w*.5,v=-f*.5
 for(const u of [-.318,0,.318]){
  const m=u*w,an=.224*w
  d.ventanaArco(m,4.64,v,an+.228,2.136,.208,marfil,PI)
  d.ventanaArco(m,4.64,v-.115,an,1.921,.082,vidrio,PI)
  if(!d.detalle)continue
  b(m,3.666,v-.128,an+.328,.102,.314,marfil)
  for(let j=-1;j<=1;j++)b(m+j*an/4,4.619,v-.169,.049,1.867-Math.abs(j)*.069,.057,marfil)
  b(m,5.246,v-.17,an,.051,.056,marfil)
  b(m,4.366,v-.17,an,.043,.054,marfil)
 }
 for(const s of [-1,1]){
  if(d.detalle)for(let i=0;i<7;i++)b(s*(l-.271),3.38+i*.408,v-.047,i%2?.403:.54,.372,.168,marfil)
 }
 if(!d.detalle)return
 // Vigas sobre el alero y bocas de las tejas hacia la calle.
 for(let i=-29;i<=29;i++){
  const u=i*(w+.438)/58
  d.viga(u,6.355,v-.388,u,6.44,v+.086,.078,i%5?0xac5d40:0x884932)
 }
}
// La foto de la hilera sitúa el garaje a la derecha, visto desde la vía
// interior. Aleros corridos en el primer nivel y dos cuerpos salientes arriba.
// Referencia de la casa 14. Su número no se atribuye a una planta.
// Estas dos parejas de hileras disponen de al menos 9 m entre testeros.
// La terraza ocupa 4,38 m de fondo y deja pasar la mediana entre patios.
const enHilera=id=>(id>=677161640&&id<=677161646)||(id>=677169732&&id<=677169752)
const patiosVizcaya=vizcaya.filter(p=>enHilera(p[5]))
function puntoPatio([x,z,a,w,f],u,v){
 const t=v-f*.5
 return [x+u*cos(a)+t*sin(a),z-u*sin(a)+t*cos(a)]
}
const limitesPatio=patiosVizcaya.flatMap(p=>{
 const rect=(u,v,U,V)=>[...puntoPatio(p,u,v),...puntoPatio(p,U,v),...puntoPatio(p,U,V),...puntoPatio(p,u,V)]
 return [rect(-4.781,-.01,-4.608,-4.313),rect(4.608,-.01,4.781,-4.313),
  rect(-4.79,-4.377,4.79,-4.231),rect(-3.78,-4.225,2.093,-3.731),
  rect(-.647,-2.273,-.41,-2.008)]
})
// Evitar centenares de instancias por planta. Los relieves y las
// carpinterías de la parte frontal conservan su profundidad.
function esquinaVizcaya(b){
 for(let i=0;i<6;i++){
  const an=i%2?.248:.371
  b(-an*.44,3.835+i*.409,0,an,.379,.164,marfil)
 }
}
function montantesVizcaya(b){
 for(const y of [4.606,5.405])b(0,y,-.001,1,.041,.041,marfil)
 for(let j=-2;j<=2;j++)b(j/6,4.742-.02*j*j,0,.014,1.884-.041*j*j,.016,marfil)
}
const hierro=0x322f2d,roble=0x72452d
function patioBase(b,detalle){
 // Gres claro bajo la galería y franja rojiza hacia la jardinera.
 b(0,-.457,-1.194,9.47,.911,2.396,0xe1d6c6)
 b(0,-.462,-3.381,9.478,.918,1.982,0xb88974)
 for(const s of [-1,1]){
  b(s*4.695,.884,-2.157,.162,2.647,4.31,0xeee9dc)
  b(s*4.695,2.207,-2.157,.201,.073,4.321,marfil)
 }
 b(0,.789,-4.293,9.49,2.617,.157,0xe5e2d9)
 b(0,2.127,-4.293,9.538,.074,.177,marfil)
 b(-4.592,1.379,-2.179,.084,.051,4.157,0xccbdab)
 b(-4.619,2.248,-1.173,.11,.043,2.26,hierro)
 b(-4.598,2.424,-1.173,.11,.051,2.26,hierro)
 b(-4.591,1.77,-2.47,.072,.912,.047,marfil)
 b(-4.581,1.71,-.189,.063,1.041,.051,marfil)
 b(1.32,1.284,-.232,2.015,2.583,.505,0xefe6d9)
 b(1.32,1.071,-.509,1.983,2.083,.072,0x42585b)
 b(1.32,.107,-.531,2.021,.183,.122,marfil)
 b(-2.744,.808,-.103,1.613,.088,.349,marfil)
 b(0,2.369,-2.143,9.327,.087,.099,hierro)
 b(0,2.553,-2.143,9.327,.073,.087,hierro)
 for(let i=0;i<10;i++){
  b(0,2.925-i*.038,-.122-i*.239,9.287,.073,.246,i%3?0x9b7048:0xb18555)
 }
 if(!detalle)return
 // Guías y junta central de las hojas correderas.
 for(const u of [.337,.832,1.328,1.819,2.315])b(u,1.087,-.554,.052,2.127,.059,marfil)
 for(const y of [.223,1.056,2.112])b(1.321,y,-.559,2.013,.052,.062,marfil)
 for(const u of [.361,2.28])b(u,1.111,-.603,.035,.361,.068,0xb0aa91)
 b(-2.745,1.405,-.103,.051,1.132,.049,marfil)
 b(-2.745,1.761,-.119,1.439,.053,.046,marfil)
 for(const s of [-1,1]){
  b(s*4.613,2.561,-1.083,.074,.096,2.021,hierro)
  b(s*4.613,2.701,-1.083,.072,.078,2.021,hierro)
 }
 for(let j=0;j<15;j++)b(j*.635-4.44,.001,-1.183,.013,.011,2.354,0xb7a895)
 for(let j=1;j<=3;j++)b(0,.001,-.609*j,9.261,.012,.013,0xb7a895)
 for(let j=0;j<28;j++)b(j*.341-4.602,.001,-3.28,.011,.012,1.764,0xa2725d)
 for(let j=0;j<5;j++)b(0,.001,-2.492-.341*j,9.26,.012,.011,0xa2725d)
}
function patioCercano(b){patioBase(b,true)}
function patioLejano(b){patioBase(b,false)}
// El asador solo se reproduce en la vista de ejemplo. La foto no
// permite situarlo con precisión dentro de la vivienda.
function asadorVizcaya(d,v,h){
 const ladrillo=0xb04f32,grafito=0x373433,canto=0xcd6a46
 function tramo(x,z,a,tipo){
  const b=(u,y,t,w,l,f,c)=>d.caja(x+u*cos(a)+t*sin(a),h+y,z-u*sin(a)+t*cos(a)-v,w,l,f,a,c)
  const ancho=tipo?1.034:.941
  b(0,.431,0,ancho,.871,.523,ladrillo)
  b(0,.893,0,ancho+.011,.066,.569,canto)
  b(0,.401,.269,ancho-.125,.682,.03,grafito)
  if(!tipo){
   b(0,1.372,-.141,.941,.997,.273,ladrillo)
   b(0,1.354,.012,.798,.914,.054,0x1d1a19)
   for(const k of [-1,1])b(.432*k,1.374,.122,.094,.975,.335,ladrillo)
   b(0,1.845,.022,.973,.107,.601,canto)
   b(0,.736,.297,.744,.217,.046,0x1c1919)
   if(!d.detalle)return
   for(let i=0;i<5;i++)b(.429,.978+i*.157,.294,.079,.008,.011,0xdd9c72)
  }else if(tipo<0){
   b(0,.935,.066,.571,.041,.347,0xa7b0ac)
   b(0,.955,.066,.471,.016,.267,0x737e7e)
   b(0,1.044,-.123,.027,.247,.024,0x9ca7a6)
   b(0,1.155,-.051,.025,.028,.163,0xaeb8b3)
  }else b(0,.928,.031,.647,.037,.386,grafito)
  if(d.detalle)for(let i=-6;i<=6;i++)b(i*.057,.329,.291,.009,.512,.017,0x54514c)
 }
 tramo(3.032,-3.941,0,-1)
 tramo(3.964,-3.561,-PI/4,0)
 tramo(4.34,-2.76,-PI/2,1)
}
function galeriaVizcaya(d,v,suelo,id){
 let h=-2
 for(const u of [-4.78,0,4.78])for(const t of [-4.38,-2.19,0])h=Math.max(h,suelo(u,t-v)+.042)
 if(id===muestraPatio[5])asadorVizcaya(d,v,h)
 d.planta('vizcaya-terraza',0,h,-v,0,1,d.detalle?patioCercano:patioLejano)
 for(const u of [-4.458,-.528,4.394]){
  d.tronco(u,h+1.237,-v-2.143,.115,.115,2.483,marfil)
  if(!d.detalle)continue
  for(const [r,y] of [[.142,.064],[.147,2.372],[.175,2.469]])
   d.tronco(u,h+y,-v-2.143,r,r,.109,0xeee4d4)
 }
 if(id!==muestraPatio[5]){
  d.ventanaArco(-2.744,h+1.406,-v-.017,1.501,1.177,.09,marfil,PI)
  d.ventanaArco(-2.744,h+1.409,-v-.066,1.346,1.057,.062,0x53615e,PI)
 }
 for(const s of [-1,1]){
  d.caja(1.32+s*1.146,h+1.099,-v-.275,.579,2.076,.063,-s*.998,0x627374)
  if(!d.detalle)continue
  d.caja(1.32+s*1.146,h+1.064,-v-.308,.584,.05,.063,-s*.998,marfil)
  if(id!==muestraPatio[5])d.viga(-2.744,h+1.788,-v-.124,-2.744+s*.369,h+1.917,-v-.126,.018,marfil)
 }
 if(!d.detalle)return
 // Dinteles triangulados, cabios y jardinera baja de contorno ondulado.
 for(let i=-4;i<=4;i++)d.viga(i*1.108,h+2.867,-v-.025,i*1.108,h+2.505,-v-2.288,.067,roble)
 for(let i=0;i<6;i++)d.viga(-4.575,h+(i%2?2.251:2.426),-.098-v-i*.354,-4.575,h+(i%2?2.426:2.251),-.452-v-i*.354,.026,hierro)
 for(let j=0;j<9;j++)d.viga(j*1.006-4.536,h+(j%2?2.374:2.553),-v-2.14,(j+1)*1.006-4.536,h+(j%2?2.553:2.374),-v-2.14,.032,hierro)
 const curva=i=>-v-3.827+.131*cos(.965*i)
 for(let j=0;j<8;j++){
  const u=-3.787+j*.735,z=curva(j),Z=curva(j+1)
  const t=(z+Z)*.5
  d.caja(u+.3675,h+.201,(t-v-4.219)*.5,.736,.39,t+v+4.219,0,0x944430)
  d.viga(u,h+.413,z,u+.735,h+.413,Z,.057,marfil)
 }
}
const muestraPatio=patiosVizcaya.find(p=>p[5]===677161641)
limitesPatio.push([...puntoPatio(muestraPatio,2.487,-4.216),...puntoPatio(muestraPatio,4.612,-4.216),
 ...puntoPatio(muestraPatio,4.612,-2.226),...puntoPatio(muestraPatio,4.04,-2.226),
 ...puntoPatio(muestraPatio,3.362,-3.641),...puntoPatio(muestraPatio,2.487,-3.641)])
const [ojoX,ojoZ]=puntoPatio(muestraPatio,3.667,-1.655)
const [finX,finZ]=puntoPatio(muestraPatio,-4.562,-1.162)
// El contorno redondeado separa las dos hileras de adoquín del jardín.
// Una sola superficie sigue la pendiente de la parcela hasta la celosía.
function cespedEsquina(T,v,suelo){
 const xyz=[],uv=[],indices=[]
 const vertice=(x,t,h,u,w)=>{
  xyz.push(x,suelo(x,v+t)+h,v+t)
  uv.push(u,w)
  return xyz.length/3-1
 }
 const franjas=[]
 // Arcos de radios distintos junto a la cochera y a la bocacalle.
 for(let i=0;i<=36;i++){
  const t=-11.27+i*12.43/36
  const a=6.865-Math.sqrt(Math.max(0,.876**2-Math.max(0,t-.284)**2))
  const b=9.047+Math.sqrt(Math.max(0,1.782**2-Math.max(0,t+.622)**2))
  const fila=[]
  for(let j=0;j<=12;j++){
   const x=a+(b-a)*j/12
   fila.push(vertice(x,t,.115,.06+.937*(x-5.98)/4.87,.003+.994*i/36))
   if(i&&j){
    const p=franjas[i-1][j-1],q=fila[j-1]
    indices.push(p,q,q+1,p,q+1,p+1)
   }
  }
  franjas.push(fila)
 }
 const borde=franjas.map(f=>f[0]).concat(franjas[36].slice(1),franjas.slice(0,36).reverse().map(f=>f[12]))
 for(let i=0;i<borde.length;i++){
  const j=borde[i]*3,a=borde[Math.max(0,i-1)]*3,b=borde[Math.min(i+1,borde.length-1)]*3
  const dx=xyz[b]-xyz[a],dz=xyz[b+2]-xyz[a+2],l=Math.hypot(dx,dz)
  const x=xyz[j],t=xyz[j+2]-v
  for(const [m,[an,h]] of [[0,.116],[.094,.116],[.094,-.035]].entries()){
   const k=vertice(x-dz*an/l,t+dx*an/l,h,.015,m*.42+.08)
   if(i&&m)indices.push(k-4,k-3,k,k-4,k,k-1)
  }
 }
 const geometria=new T.BufferGeometry()
 geometria.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 geometria.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geometria.setIndex(indices)
 geometria.computeVertexNormals()
 const px=new Uint8Array(128*256*4)
 let semilla=732
 for(let i=0;i<128*256;i++){
  semilla=(1664525*semilla+1013904223)>>>0
  const x=i%128,z=i>>7,n=(semilla/4294967296-.5)*45+7*cos(.05*z+.11*x)+6*sin(.23*z-.173*x)
  if(x<6)px.set([181+n*.26,176+n*.26,158+n*.26,255],4*i)
  else px.set([134+n,137+n,71+n*.75,255],4*i)
 }
 const map=new T.DataTexture(px,128,256)
 map.colorSpace=T.SRGBColorSpace;map.generateMipmaps=true
 map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;map.needsUpdate=true
 return {geometria,map}
}
// Esquina interior de las fotos 3 a 6 de Mercad. La 732 da al eje
// de cuatro casas junto a la piscina. El número de puerta no está
// contrastado en una planta parcelaria y no se pinta en la pared.
const esquinaInterior=vizcaya.find(p=>p[5]===677169732)
const enEsquina=(u,t)=>puntoPatio(esquinaInterior,u,t+esquinaInterior[4])
const arbolesJardin=[[7.73,-.56,5.91],[9.08,-7.76,4.78]]
const limitesEsquina=[...arbolesJardin.map(([u,t])=>[u,t,.31,.31]),[7.423,-11.37,1.446,.082]].map(([u,t,r,b])=>
 [...enEsquina(u-r,t-b),...enEsquina(u+r,t-b),...enEsquina(u+r,t+b),...enEsquina(u-r,t+b)])
function biciGaraje(d,v,suelo){
 const X=1.353,Z=v-2.035,tinta=0x2c2526,cromo=0xaca59b
 const y=suelo(X,Z)+.08
 const barra=(s,h,u,k,r,c)=>d.viga(X,y+h,Z+s,X,y+k,Z+u,r,c)
 for(const e of [-.525,.525]){
  for(let i=0;i<18;i++){
   const a=PI*i/9,b=a+PI/9,t=e+.334*cos(a),h=.334*(1+sin(a))
   barra(t,h,e+.334*cos(b),.334*(1+sin(b)),.031,tinta)
   if(i%2===0)barra(e,.334,t,h,.006,cromo)
  }
  d.viga(X-.064,y+.334,Z+e,X+.064,y+.334,Z+e,.038,cromo)
 }
 // Dos triángulos del cuadro, horquilla, sillín y manillar.
 for(const [s,h,u,k] of [[-.525,.334,-.103,.326],[-.525,.334,-.197,.696],
  [-.103,.326,-.221,.914],[-.103,.326,.321,.734],[-.197,.696,.321,.806],
  [.525,.334,.321,.747],[.321,.704,.322,.946]])barra(s,h,u,k,.023,hierro)
 d.esfera(X,y+.931,Z-.216,.081,.039,.152,tinta)
 d.viga(X-.269,y+.966,Z+.349,X+.269,y+.966,Z+.349,.024,tinta)
 d.esfera(X,y+.341,Z-.097,.053,.088,.088,0x534842)
}
function jardinEsquina(d,v,suelo){
 const b=caja(d)
 for(const [u,t,H] of arbolesJardin){
  const z=v+t,y=suelo(u,z),s=H/5.91
  d.tronco(u,y+1.441*s,z,.178*s,.126*s,3.15*s,0x684f39)
  d.esfera(u,y+3.98*s,z,2.423*s,2.047*s,2.17*s,0x3e5829)
  if(!d.detalle)continue
  for(let i=0;i<7;i++){
   const a=i*PI*2/7,c=cos(a),r=sin(a),p=u+1.306*c*s,q=z+1.242*r*s
   d.viga(u,y+1.68*s,z,p,y+2.834*s,q,.067*s,0x5f4830)
   d.esfera(p,y+(3.196+i%3*.38)*s,q,1.435*s,1.373*s,1.294*s,[0x536c35,0x435d32,0x485f23][i%3])
  }
  if(t<-2)continue
  for(let i=0;i<16;i++){
   const a=i*PI/8,c=cos(a),r=sin(a),p=u+.806*c,q=z+.812*r
   d.esfera(p,suelo(p,q)+.16,q,.152,.095+i%3*.018,.159,i%2?0xc2b39e:0xdfd7ba)
   if(i%2===0)d.mata(u+.438*c,y+.113,z+.406*r,.431+.055*(i%3),a,0x48622e)
  }
  // Vegetación colgante en torno al tronco.
  for(let i=0;i<7;i++){
   const a=i*PI*2/7,l=.673+i%3*.274
   d.esfera(u+.272*cos(a),y+2.447-l*.755,z+.27*sin(a),.126,l,.139,0x71804b)
  }
 }
 const h=suelo(7.43,v-11.37)
 b(7.423,h+.593,v-11.37,2.892,1.476,.164,marfil)
 if(!d.detalle)return
 d.superficie(8,0,v-4,'Vizcaya · Jardín de la esquina',T=>{
  const piso=cespedEsquina(T,v,suelo)
  piso.geometria.translate(-8,0,4-v)
  return piso
 })
 d.verja(7.423,h+1.705,v-11.37,2.843,.748,.048,0,marfil)
 for(const y of [1.331,2.097])b(7.423,h+y,v-11.37,2.899,.071,.081,marfil)
 const y=suelo(8.11,v-5.456)
 d.tronco(8.11,y+.157,v-5.456,.071,.071,.39,hierro)
 d.tronco(8.11,y+.619,v-5.456,.064,.064,.536,marfil)
 // Bajantes y canalón bajo la cubierta. En el garaje la luminaria
 // empotrada queda a ras del plafón.
 d.tronco(6.096,1.586,v-5.017,.05,.05,2.76,0xb3a38b)
 b(6.13,3.151,v-7.153,.106,.115,4.313,0xeee0c7)
 b(0,3.072,v+.281,12.396,.168,.14,marfil)
 d.tronco(3.267,2.868,v-1.845,.099,.099,.03,0xf0e6ce)
 for(let i=-40;i<=40;i++){
  const x=i*.153,l=Math.min(.85,(6.251-Math.abs(x))*.362)
  d.viga(x,3.155,v+.326,x,3.155+.42*l,v+.326-l,.073,i%3?0xb56846:0xa35738)
 }
 biciGaraje(d,v,suelo)
}
// Copas pequeñas y gemelas. Una sola malla de hojas con dos caras
// para conservar las curvas sin instanciar cada hoja por separado.
function copasRetorno(T){
 const puntos=[]
 const cara=(a,b,c)=>puntos.push(...a,...b,...c,...c,...b,...a)
 for(const s of [-1,1])for(let j=0;j<14;j++){
  const p=j*2.399+s,x=sin(p),z=cos(p),r=1.18+.52*sin(j*2.17)+.28
  const y=5.681+s*.692,caida=2.31+.51*cos(p*3)
  const sitio=(t,v=0,h=0)=>[.818*s+x*t*r-z*v,y+2.136*t-caida*t*t-h,.354*s+z*t*r+x*v]
  for(let i=0;i<10;i++){
   const t=i*.1,c=.174*sin(.058+PI*t)
   const a=sitio(t),b=sitio(t+.1)
   for(const k of [-1,1]){
    const u=sitio(t+.071,k*c,c*.814)
    cara(a,b,u)
    if(i<9)cara(b,u,sitio(t+.168,k*c*.765,c*1.128))
   }
  }
 }
 const geometria=new T.BufferGeometry()
 geometria.setAttribute('position',new T.Float32BufferAttribute(puntos,3))
 geometria.computeVertexNormals()
 return {geometria}
}

// El final visible en la tercera toma de Mercad. U decrece desde la
// casa de esquina hasta la curva y V cruza la vía hacia el ventanal.
// Las coordenadas se refieren al centro de la 732.
const enRetorno=(u,v)=>enEsquina(u,v-esquinaInterior[4]*.5)
const retorno=[[-46.224,11.741,.124,3.842],[-42.76,12.544,.233,.233],
 [-42.42,9.516,.218,.218],[-33.906,22.868,.222,.222],
 [-36.212,16.975,.113,1.409],[-41.229,15.573,5.016,.11]]
const limitesRetorno=retorno.map(([u,v,s,t])=>
 [...enRetorno(u-s,v-t),...enRetorno(u+s,v-t),...enRetorno(u+s,v+t),...enRetorno(u-s,v+t)])
const vecina=vizcaya.find(p=>p[5]===677169734)
const plaza734=(u,v)=>puntoPatio(vecina,3.584+u,vecina[4]-.677+v)
// El fondo del carro ya queda dentro de la colisión de la casa 734.
limitesRetorno.push([...plaza734(-.936,.778),...plaza734(.936,.778),
 ...plaza734(.936,2.121),...plaza734(-.936,2.121)])

function fondoHilera(d){
 // La celosía deja ver el jardín por los huecos. El ala maciza termina
 // frente al árbol del lindero, antes del costado de la última vivienda.
 const a=esquinaInterior[2]
 const b=caja(d)
 for(const k of [0,5]){
  const [u,v,r,t]=retorno[k],l=2*Math.max(r,t)
  d.orientar(...enRetorno(u,v),a+(k===0?PI/2:0))
  b(0,.519,0,l,2.49,.217,marfil)
  b(0,1.797,0,l+.012,.098,.244,marfil)
 }
 d.orientar(...enRetorno(...retorno[4]),a+PI/2)
 b(0,-.086,0,2.818,.943,.193,marfil)
 b(0,1.499,0,2.819,.094,.211,marfil)
 for(const x of [-1.369,0,1.369])b(x,.924,0,.085,1.126,.198,marfil)
 if(d.detalle)for(let i=-7;i<=7;i++){
  const t=i*.247
  for(const s of [-1,1]){
   const l=Math.max(-1.341,t-.532),h=Math.min(1.341,t+.532)
   d.viga(l,.922+s*(l-t),s*.017,h,.922+s*(h-t),s*.017,.033,marfil)
  }
 }
 d.orientar(...enRetorno(...retorno[1]),a)
 d.tronco(0,5.233,0,.219,.081,11.177,0x6c5542)
 for(let j=0;j<8;j++){
  const r=1.821-j*.198
  d.esfera(0,2.511+j*1.312,0,r,1.569,r*.862,j%2?0x293e2b:0x223528)
  if(d.detalle)for(let i=0;i<5;i++){
   const p=i*PI*.4+.64*j
   d.esfera(r*.74*sin(p),2.192+j*1.312,r*.61*cos(p),r*.448,.619,r*.391,
    [0x3b5132,0x34492f,0x253e2e][(i+j)%3])
  }
 }
 // Dos troncos de la palmera junto al ciprés y una copa baja en la curva.
 d.orientar(...enRetorno(...retorno[2]),a)
 for(const s of [-1,1]){
  const u=.818*s,v=.354*s,h=5.681+s*.692
  d.viga(0,-.188,0,u,h,v,.091,0x645343)
  if(!d.detalle)d.esfera(u,h+.271,v,1.22,.641,1.212,0x536936)
 }
 if(d.detalle)d.superficie(0,0,0,'Vizcaya · Palmeras en el giro',copasRetorno,0x506a2c)
 d.orientar(...enRetorno(...retorno[3]),a)
 d.tronco(0,1.416,0,.207,.137,3.222,0x695541)
 d.esfera(0,4.181,0,2.411,1.718,2.861,0x40552a)
 if(d.detalle)for(let j=0;j<9;j++){
  const p=j*2*PI/9,x=1.871*sin(p),z=2.58*cos(p)
  d.viga(0,1.252,0,x,3.675,z,.071,0x624e3c)
  d.esfera(x,3.744+j%3*.435,z,1.475,1.037,1.711,j%2?0x4d6431:0x345027)
 }
 if(d.detalle)for(let j=0;j<8;j++){
  const u=.876+.126*cos(j*1.41),v=j*.498-1.852
  d.mata(u,-.043,v,.694+.282*cos(1.5*j),j*2.287,j%2?0x628138:0x557532)
 }
 d.orientar()
 // El automóvil gris queda en el garaje siguiente al de la bicicleta.
 d.estacionado(...plaza734(0,0),vecina[2]+PI,0x646b70,null,false,.956)
}

function marcosMirador(b){
 for(const k of [-1,1])b(k*.5,1.216,.048,.023,2.032,.078,marfil)
 b(0,1.206,.051,1,.047,.055,marfil)
 for(const j of [-1,0,1])b(j*.25,1.216,.051,.02,2.032,.054,marfil)
}
function crucetaServicio(b){
 b(0,1.691,.13,.045,.658,.052,marfil)
 b(0,1.869,.131,1,.043,.053,marfil)
}
function puertaServicio(b){
 b(0,1.066,-.03,.997,2.138,.155,marfil)
 b(0,1.066,.064,.799,1.954,.051,0x977f6d)
 b(0,1.066,.112,.827,.048,.052,marfil)
}

// En el extremo de la curva aparece el ventanal a la derecha del
// observador. El árbol tapa la entrada. Se estima el garaje a la izquierda.
function frenteRetorno(d,w,v,p,suelo,estuco){
 const b=caja(d),m=2.386,t=v-.404
 b(2.521,.86,v-2.373,7.107,4.28,3.94,estuco)
 b(-w*.5+.289,.824,v-.189,.373,4.317,.404,estuco)
 b(2.524,p-.616,v-.598,7.11,1.232,1.497,0xa25337)
 b(.459,p+.024,v-.143,1.918,.152,.815,0xede1ce)
 b(.294,p+1.195,t,1.297,2.226,.135,marfil)
 // En el paño oscuro se distinguen cuatro luces con perfiles blancos.
 b(m,p+1.144,t+.026,1.82,1.619,.151,marfil)
 b(m,p+1.144,t+.111,1.719,1.502,.079,0x394e50)
 b(m,p+.342,t+.114,1.978,.117,.331,0xece5d4)
 const h=suelo(-3.895,v-4.316)+.07
 b(-3.853,h+1.086,v-4.316,1.024,2.149,.153,marfil)
 d.adoquin(-3.47,v-1.127,4.579,6.21,0xb06343)
 if(!d.detalle)return
 for(let i=-1;i<=1;i++)b(m+i*.424,p+1.144,t+.168,.044,1.506,.051,marfil)
 b(m,p+1.334,t+.164,1.722,.041,.053,marfil)
 b(-.163,p+1.202,t+.08,.048,.48,.068,0x886647)
 b(.629,p+1.208,t+.076,.414,1.936,.031,0x5f706d)
 for(let j=0;j<4;j++)d.adoquin(.459,v+.672+j*.492,1.105,.434,0xb1734f)
 for(const u of [-5.174,-2.307]){
  d.ventanaArco(u,h+1.669,v-4.276,1.059,.732,.088,marfil)
  d.ventanaArco(u,h+1.669,v-4.201,.948,.628,.082,0x35434a)
  b(u,h+1.665,v-4.141,.043,.59,.047,marfil)
 }
}

// Testero del extremo de la 51B, en la foto de la cancha. El ancho de
// la ranura y el intervalo entre casa y tapia son estimaciones.
function testero51(d,b,l,v){
 b(l-.036,4.61,-.503,.111,3.022,2*v-1.14,0xe9e7df)
 b(l+.08,6.081,-.451,.461,.145,2*v-.376,marfil)
 b(l+.25,6.237,-.451,.175,.137,2*v-.376,0xb96947)
 b(l+.032,5.233,2.205,.068,.451,1.976,0x373837)
 if(d.detalle){
  b(l+.095,5.012,2.205,.183,.089,2.148,0xbbaf9d)
  b(l+.084,5.255,2.205,.047,.399,.041,0x585854)
 }
}
function remate51(d){
 // Remate sobre el muro existente de sectores, desde la esquina
 // compartida con La Castellana hasta el cambio de paño.
 d.orientar(-3297.4,-1282.8,-.1128)
 const b=caja(d)
 b(-5.596,1.976,-.026,11.192,1.852,.242,0xcebaa1)
 b(-5.596,2.92,-.026,11.192,.138,.291,0xb69779)
 b(-.136,2.191,-.183,.274,1.581,.454,0xb59d87)
 b(-.273,3.53,-3.517,.271,3.548,6.667,0xe8e5db)
 b(-.273,5.34,-3.517,.35,.085,6.7,marfil)
 d.orientar()
}
function casona(d,[x,z,a,w,f,id]){
 d.orientar(x,z,a)
 const b=caja(d),l=w*.5,v=f*.5,vidrio=cristal[id%5]
 const estuco=[0xe1c4a6,0xdcbfa3,0xe2c7ad,0xe4cbb4][id%4]
 const base=cota(x,z),c=cos(a),s=sin(a)
 const suelo=(u,t)=>cota(x+c*u+s*t,z-s*u+c*t)-base
 // Umbral nivelado en el frente. El piso del garaje sigue la pendiente.
 const giro=id===677169767
 const p=giro?Math.max(suelo(.439*w,v),suelo(-.04*w,v))+.112:Math.max(suelo(-.439*w,v),suelo(.04*w,v))+.112
 const fondo=v-4.316,h=suelo(.339*w,fondo)+.084
 const muestra=id===muestraPatio[5]
 if(muestra)casa14(d,v,estuco)
 else b(0,.86,-2.16,w-.16,4.28,f-4.32,estuco)
 if(giro)frenteRetorno(d,w,v,p,suelo,estuco)
 else{
  b(-.205*w,.86,v-2.373,.577*w,4.28,3.94,estuco)
  b(l-.289,.824,v-.189,.373,4.317,.404,estuco)
 }
 if(muestra){
  b(0,3.007,3.338,w+.21,.263,4.507,marfil)
  b(0,3.007,-v-.051,w+.21,.263,.242,marfil)
 }else b(0,3.007,0,w+.21,.263,f+.334,marfil)
 d.tejado(0,3.131,v-1.189,w+.413,.624,2.976,teja)
 // Los paños exteriores se adelantan respecto a la ventana central.
 b(0,muestra?4.793:4.603,-.509,w-.154,muestra?2.783:3.163,f-1.125,estuco)
 b(0,6.186,-.477,w+.294,.196,f-.589,marfil)
 d.tejado(0,6.278,-.393,w+.613,1.317,f-.189,id%2?teja:0xb4583d)
 const claro=[0x789c9e,0x87a9a3,0x799c96,0x86a59e,0x91afad][id%5]
 for(const lado of [-1,0,1]){
  const m=lado*.313*w,an=w*(lado?.249:.176),t=v-(lado?.298:1.067)
  if(lado){
   b(m,4.645,t-.436,.354*w,3.067,.872,estuco)
   b(m,6.18,t-.382,.38*w,.203,1.34,marfil)
   d.tejado(m,6.275,t-.524,.383*w,.337,1.773,teja)
  }
  d.ventanaArco(m,4.744,t,an+.107,2.021,.121,marfil)
  d.ventanaArco(m,4.746,t+.066,an,1.908,.079,claro)
  if(!d.detalle)continue
  b(m,3.759,t+.104,an+.219,.093,.284,marfil)
  d.planta('vizcaya-montantes',m,0,t+.118,0,an,montantesVizcaya)
  for(const k of [-1,1])d.viga(m,5.405,t+.121,m+k*.275*an,5.61,t+.121,.018,marfil)
  if(lado)for(const k of [-1,1])d.planta('vizcaya-esquina',m+k*.177*w,0,t+.036,k<0?PI:0,1,esquinaVizcaya)
 }
 const daALaCalle=id===677169762||id===677169763
 if(id===esquinaInterior[5])jardinEsquina(d,v,suelo)
 if(enHilera(id))galeriaVizcaya(d,v,suelo,id)
 if(daALaCalle)calleVizcaya(d,w,f,vidrio)
 if(id===677161653)testero51(d,b,l,v)
 for(const y of [1.67,4.72]){
  if(y<2?!enHilera(id):!daALaCalle)for(const u of [-.26,.244])b(w*u,y,-v,w*.19,1.65,.08,vidrio)
  for(const k of [-1,1])if(k<0||id!==esquinaInterior[5]&&id!==677161653)b(k*(l-.053),y,-.21*f,.099,1.69,f*.24,vidrio)
 }
 if(giro)return
 // Ventanal del salón formado por un frente plano y dos retornos oblicuos.
 const m=-.337*w,an=.193*w,r=v-.101
 b(m,p+1.216,r,an,2.018,.092,claro)
 b(m,p+.196,r-.172,an+.664,.113,.529,marfil)
 for(const k of [-1,1]){
  d.caja(m+k*(an/2+.135),p+1.216,r-.145,.403,2.018,.087,k*.824,claro)
  if(d.detalle){
   d.caja(m+k*(an/2+.15),p+1.206,r-.117,.412,.047,.053,k*.824,marfil)
  }
 }
 // Porche de gres, puerta blanca y costado acristalado.
 b(-.206*w,p-.613,v-.596,.577*w,1.226,1.505,0xa25337)
 b(-.071*w,p+.054,v-.102,.273*w,.122,.788,0xe4d6c0)
 b(-.116*w,p+1.166,v-.366,1.143,2.118,.113,marfil)
 b(-.116*w+.781,p+1.168,v-.364,.396,2.109,.117,0x466060)
 d.adoquin(.292*w,v-1.896,.411*w,4.576,0xad5736)
 if(!d.detalle)return
 d.planta('vizcaya-mirador',m,p,r,0,an,marcosMirador)
 b(-.116*w+.439,p+1.171,v-.274,.053,.335,.069,0x846b4d)
 b(-.116*w+.781,p+.787,v-.292,.399,.094,.063,marfil)
 b(.03*w,2.402,v-.268,.112,.261,.185,0x926b47)
 d.tronco(.03*w,2.314,v-.161,.093,.059,.171,0xffedbe)
 // Huecos y acceso de servicio al fondo del garaje abierto.
 d.planta('vizcaya-servicio',.34*w,h,fondo,0,1,puertaServicio)
 for(const k of [.186,.438]){
  const u=k*w,an=w*(k<.2?.089:.066)
  d.ventanaArco(u,h+1.687,fondo,an+.124,.795,.136,marfil)
  d.ventanaArco(u,h+1.696,fondo+.077,an,.659,.085,0x334342)
  d.planta('vizcaya-cruceta',u,h,fondo,0,an,crucetaServicio)
 }
 // Losas de entrada y adoquín en la prolongación del garaje.
 const peldaño=-.071*w
 b(peldaño,p-.247,v+.319,.273*w,.49,.412,0xa25a3f)
 for(let i=0;i<3;i++)d.adoquin(peldaño,v+.732+.412*i,.971,.362,0xae5f40)
 d.adoquin(.292*w,v+1.146,.411*w,1.521,0xada08d)
 // Baliza a dos tonos detrás de la franja de césped.
 const baliza=suelo(-.202*w,v+.602)
 d.tronco(-.202*w,baliza+.182,v+.602,.067,.067,.439,0x353735)
 d.tronco(-.202*w,baliza+.666,v+.602,.062,.062,.543,0xf0ebda)
}
// Portería. El andén desciende frente a la garita. Las dos franjas de
// adoquín siguen la pendiente del mapa, la fuente tiene una base nivelada.
const ejePuerta=2.92525424
const enPuerta=(u,v)=>[-3375.7+cos(ejePuerta)*(u+4.659)+sin(ejePuerta)*v,
 -1383.7-sin(ejePuerta)*(u+4.659)+cos(ejePuerta)*v]
const jardinVizcaya=[[-1.88,.26],[1.88,.26],[1.88,5.38],[1.6,6],[.97,6.43],[0,6.56],[-.97,6.43],[-1.6,6],[-1.88,5.38]].flatMap(([x,z])=>enPuerta(x,z))
const ojoPortal=enPuerta(.61,12.84),miraPortal=enPuerta(2.125,0)
function bordeVizcaya(d){
 const b=caja(d)
 // Cuerpo de fachada que une la garita con la vivienda a la derecha.
 // El plano opaco da al patio, los arcos de esa casa quedan más arriba.
 b(8.541,1.485,-.218,1.747,6.49,1.038,arena)
 b(8.541,4.782,-.218,1.907,.177,1.276,marfil)
 d.tejado(8.541,4.854,-.218,2.075,.4,1.452,teja)
 b(8.512,1.254,2.32,.295,4.047,4.479,arena)
 // El lindero baja hacia la calle. El remate sigue el quiebre del patio.
 for(const [x,z,an,l] of [[7.933,4.552,1.24,.27],[7.403,6.605,.268,4.223]]){
  b(x,.602,z,an,2.64,l,arena)
  b(x,1.952,z,an+.101,.126,l+.102,0xb69971)
  if(d.detalle)for(const y of [.136,.871,1.606])b(x,y,z,an+.015,.024,l+.016,0xb29271)
 }
 b(8.512,3.284,2.32,.433,.105,4.595,0xb1906b)
 b(11.739,1.25,4.516,6.748,4.056,.294,arena)
 b(11.739,3.306,4.516,6.86,.138,.399,0xb1906b)
 d.ventanaArco(8.464,4.002,.331,.715,.983,.075,marfil)
 d.ventanaArco(8.464,4.002,.371,.574,.863,.042,0x355156)
 if(!d.detalle)return
 for(let y=.136;y<3.165;y+=.735){
  b(8.353,y,2.329,.039,.023,4.524,0xae895f)
  b(11.739,y,4.675,6.735,.021,.032,0xb79872)
 }
 b(8.464,4.012,.409,.043,.856,.038,marfil)
 b(8.464,4.199,.409,.593,.046,.039,marfil)
 for(const x of [8.569,14.904])b(x,1.25,4.502,.44,4.104,.485,arena)
 // Los arbustos ocultan el pie del muro, no los vanos del segundo piso.
 for(let i=0;i<14;i++){
  const x=8.991+i*.469
  d.esfera(x,-.176,4.98,.419,.477+.08*cos(i),.413,i%2?hojas:0x395431)
  if(i>7||i<3)d.esfera(x,.056,4.947,.226,.204,.246,i%3?0x8e2346:0xd25383)
 }
}
function fuenteVizcaya(d){
 const b=caja(d),piedra=0xb69f7a,claro=0xe3d6c1,verde=0x718645
 // Jardinera con frente redondeado y el descanso de la escalera en el medio.
 for(const s of [-1,1]){
  b(s*1.306,-.115,3.066,1.134,.854,5.34,arena)
  b(s*1.306,.345,3.066,1.123,.067,5.34,verde)
  b(s*1.863,.352,2.97,.123,.155,5.27,claro)
  b(s*.746,.37,4.51,.116,.113,2.536,claro)
 }
 b(0,-.141,1.825,1.56,.9,2.86,arena)
 b(0,.347,1.825,1.56,.102,2.86,verde)
 b(0,.364,3.249,1.551,.121,.111,claro)
 b(0,.105,3.315,1.397,.436,.047,0x2d2820)
 for(let k=0;k<4;k++)b(0,-.234+k*.095,3.518+.343*k,1.49,.162,.359,0x978574)
 b(0,-.132,5.355,1.49,.495,.96,arena)
 b(0,.189,5.355,1.49,.155,1.043,verde)
 const n=d.detalle?23:10
 for(let i=0;i<n;i++){
  const t=PI*((i+.5)/n-.5),r=1.866
  const a=Math.atan2(.925*sin(t),r*cos(t))
  const x=r*sin(t),z=5.58+.925*cos(t),l=PI/n*Math.hypot(r*cos(t),.925*sin(t))+.032
  d.caja(x,-.176,z,l,.926,.296,a,arena)
  d.caja(x,.301,z,l,.112,.303,a,claro)
  d.caja(x*.918,.299,z-.206,l,.084,.681,a,verde)
 }
 // Tazas, basamento estriado y copa superior. El agua es un disco de color.
 d.tronco(0,.436,1.917,.579,.503,.129,claro)
 d.tronco(0,.608,1.917,.302,.189,.334,piedra)
 for(const [y,r] of [[.944,.603],[1.437,.418]]){
  d.tronco(0,y-.121,1.917,r*.548,r*.445,.199,piedra)
  d.tronco(0,y-.045,1.917,r*.796,r*.763,.087,piedra)
  d.tronco(0,y+.014,1.917,r,r,.083,claro)
  d.tronco(0,y+.057,1.917,r*.898,r*.898,.01,0x78908c)
  if(d.detalle)for(let i=0;i<15;i++){
   const a=PI*i/7.5
   d.viga(.28*r*sin(a),y-.274,1.917+.28*r*cos(a),.922*r*sin(a),y,1.917+.922*r*cos(a),.031,0xd7c4a7)
  }
 }
 d.tronco(0,1.166,1.917,.109,.098,.387,piedra)
 if(!d.detalle)return
 for(let i=0;i<17;i++){
  const a=PI*i/8.5
  d.viga(.302*sin(a),.47,1.917+.302*cos(a),.192*sin(a),.814,1.917+.192*cos(a),.03,claro)
 }
 for(let i=0;i<38;i++){
  const s=i%2?-1:1,v=.684+(i>>1)*.159,x=s*(1.496+.095*cos(i))
  d.esfera(x,.463,v,.322,.212+.107*sin(i),.317,i%3?0x45662d:0x733946)
  if(i%5<3){
   d.esfera(x-.071,.632,v,.121,.086,.105,i%4?0xd13b93:0xe967a1)
   d.esfera(x+.132,.608,v+.093,.068,.049,.072,0xf6d8d3)
  }
 }
}
function accesoVizcaya(d){
 // Dos tramos de reja y un cuerpo central bajo la huella 677169760.
 // El eje local X crece hacia el poniente. La cámara mira desde la 52.
 d.orientar(...enPuerta(0,0),ejePuerta)
 const b=caja(d),u=0,blanco=0xfcf8ee
 for(const x of [-4.659,4.659]){
  d.adoquin(x,6.745,4.887,14.86,0xdccfb7)
  for(const s of [-1,1])d.adoquin(x+s*2.523,6.745,.162,14.86,0xb97254)
 }
 d.adoquin(0,7.168,4.879,14.84,0xd6c7b2)
 // Las jambas a ambos lados descansan sobre un borde verde.
 for(const s of [-1,1]){
  const x=s*7.897
  b(x,-.41,2.64,.926,.699,5.34,0x66763d)
  for(let k=-3;k<=3;k++){
   d.esfera(x,.148,2.638+k*.682,.448,.373,.476,k%2?0x475831:0x60713d)
   if(d.detalle)d.esfera(x+.049,.383,2.666+k*.682,.209,.164,.184,k%2?0xb73b83:0xc37a99)
  }
 }
 d.arbol(-11.67,3.9,8.4,'palma')
 d.arbol(17.114,5.34,6.88,'palma')
 bordeVizcaya(d)
 b(u,1.235,-2.32,3.52,3.7,5.06,arena)
 b(u,2.932,-2.32,3.79,.26,5.32,marfil)
 b(u,3.114,-2.32,4.08,.167,5.58,barro)
 d.tejado(u,3.18,-2.32,4.25,.645,5.77,teja)
 b(u,1.813,.244,3.114,1.162,.136,0x263d44)
 b(u,1.192,.316,3.331,.121,.364,marfil)
 for(const s of [-1,1]){
  b(u+1.766*s,1.806,-1.626,.118,1.151,3.51,0x2b4248)
  b(u+1.77*s,1.18,-1.626,.31,.152,3.61,marfil)
  for(const k of [-1,1])b(u+s*1.487,1.395,-2.25+k*2.428,.369,3,.337,marfil)
 }
 const placa=(g)=>{
  g.fillStyle='#4a382b'
  g.textAlign='center';g.textBaseline='middle';g.font='bold 100px Georgia'
  g.fillText('98 - 187',518,71)
  g.fillStyle='#efe4cf';g.fillText('98 - 187',512,63)
 }
 d.panel(u,2.659,.246,0,1.935,.293,'vizcaya-placa',placa)
 // Dos portones para coches y, entre el izquierdo y el puesto de
 // vigilancia, un tercer vano más estrecho con puerta de una sola hoja.
 b(0,4.146,-1.42,15.578,1.192,1.223,arena)
 b(0,4.771,-1.42,15.851,.188,1.612,blanco)
 d.tejado(0,4.845,-1.42,16.101,.512,1.991,teja)
 for(const [x,an] of [[-7.608,.41],[-3.209,.448],[-1.842,.316],[1.963,.552],[7.543,.493]]){
  b(x,1.546,-1.421,an,4.163,1.221,arena)
 }
 // A la izquierda, el muro detrás de las palmas llega hasta la casa
 // vecina. A la derecha se conservan el quiebre y el ventanuco de la toma oblicua.
 b(-11.265,1.812,-1.216,7.029,4.222,.342,arena)
 b(-11.265,3.958,-1.216,7.075,.113,.436,0xb69971)
 b(8.548,1.934,-.912,1.829,4.741,.695,arena)
 if(d.detalle){
  for(let y=.689;y<3.78;y+=.732)b(-11.265,y,-1.034,7.024,.024,.034,0xbc9c75)
  for(let i=0;i<13;i++){
   const u=-14.251+i*.486
   d.esfera(u,.554,-.468,.346,.211,.352,i%2?hojas:0x394937)
  }
 }
 // El corredor peatonal y los portones comparten una línea de arcos.
 // Las alturas de los barrotes bajan al acercarse al extremo de cada hoja.
 for(const [x,an,paso] of [[-5.418,3.97,false],[-2.493,.984,true],[4.768,5.056,false]]){
  const n=paso?8:(d.detalle?34:11),m=paso?4:(d.detalle?13:7)
  const y=-.036*x+.074,r=an*.5-.041,t=paso?.117:.239
  const altura=j=>y+2.16-t*j*j
  const arco=j=>3.556-(paso?.143:.826)*j*j-(paso?.589:0)
  for(let i=-n;i<=n;i++){
   const j=i/n,alto=arco(j)
   b(x+j*r,(alto+3.617)/2,-1.42,an/(2*n)+.005,3.617-alto,1.219,arena)
   if(i<n&&d.detalle)d.viga(x+j*r,alto,-.823,x+(i+1)*r/n,arco((i+1)/n),-.823,.048,arena)
  }
  // Dos travesaños interiores y una curva continua en la coronación.
  for(const h of [.155,1.228])b(x,y+h,-.861,r*2,.061,.075,blanco)
  for(let i=-m;i<=m;i++){
   const j=i/m,a=altura(j),ancho=Math.abs(i)===m||(!i&&!paso)?.084:.038
   b(x+j*r,(a+y+.046)/2,-.861,ancho,a-y-.046,.066,blanco)
   if(i<m)d.viga(x+j*r,a,-.861,x+(i+1)*r/m,altura((i+1)/m),-.861,.036,blanco)
  }
  if(!d.detalle)continue
  for(const h of [.392,1.714])b(x,y+h,-.839,r*2,.03,.043,blanco)
  b(x-.092,y+1.23,-.801,.189,.123,.061,0xefe5d1)
  if(!paso){
   for(const k of [-1,1]){
    b(x+k*.058,y+1.082,-.821,.043,2.078,.05,blanco)
    for(const h of [.293,1.74])b(x+k*r,y+h,-.831,.152,.112,.126,0xeadfc7)
   }
  }
 }
 fuenteVizcaya(d)
 if(!d.detalle)return
 // Cristal oscuro de una pieza. Menos reflejo debajo del alero.
 for(const k of [-1,1])b(k*1.53,1.808,.326,.082,1.193,.054,blanco)
 b(0,2.359,.327,3.102,.093,.043,0x162d35)
 b(0,1.234,.429,3.422,.074,.239,0x7b6651)
 b(-1.927,2.387,.201,.429,.045,.071,0x4c3f38)
 d.viga(-2.068,2.391,.201,-2.068,2.173,.201,.019,0x493b36)
 d.esfera(-2.068,2.039,.203,.237,.148,.05,0x272629)
 // Faroles sobre los dos arcos grandes y luminaria de la placa.
 for(const [x,y,z,r] of [[0,2.948,.389,.55],[-5.418,4.244,-.576,1],[4.768,4.244,-.576,1]]){
  b(x,y,z-.148,.058*r,.154*r,.314,0x725b43)
  d.tronco(x,y-.117*r,z,.166*r,.105*r,.277*r,0xffefc8)
  d.tronco(x,y+.061*r,z,.201*r,.043*r,.126*r,0xb49671)
  d.tronco(x,y-.309*r,z,.099*r,.029*r,.167*r,0x957049)
  for(const k of [-1,1])d.viga(x+k*.154*r,y+.039*r,z+.042,x+k*.112*r,y-.248*r,z+.042,.019,0xa18467)
 }
 for(const [y,z,n] of [[3.195,.577,11],[4.854,-.429,43]]){
  for(let i=-n;i<=n;i++){
   const x=i*.184
   d.viga(x,y,z,x,y+.088,z-.168,.072,i%3?0x91452d:0xb56943)
  }
 }
}

// Ventanas de la habitación y del estudio en la galería de TBR.
// Se alterna la altura de los travesaños en cada hueco de la reja.
// Una sola geometría cambia de ancho según la planta de cada vivienda.
function celosiaAlameda(caja){
 for(const s of [-1,1]){
  caja(.495*s,0,0,.035,1.806,.088,marfil)
  caja(0,.867*s,0,1.018,.068,.088,marfil)
 }
 for(let i=1;i<8;i++){
  caja(i/8-.5,0,.004,i===4?.027:.013,1.687,.036,marfil)
 }
 for(let i=0;i<8;i++){
  const a=i%2?.203:0
  for(let y=-.614+a;y<.818;y+=.411)
   caja((i+.5)/8-.5,y,.007,.121,.026,.034,marfil)
 }
}

// Segundo ejemplo de patio cerrado. Las puertas de lamas son perpendiculares
// al zócalo de piedra. La jardinera se apoya en la pared posterior.
function patioPiedra(b){
 const piedra=[0xb19677,0xd6c1a8,0xc4ad91,0xb6a088,0xc5b69b]
 for(let i=0;i<12;i++){
  const a=i%2?.38:.64
  b(-1.44+a*1.45,.138+i*.19,.211,2.898*a,.184,.075,piedra[i%5])
  b(.01+a*1.45,.138+i*.19,.211,2.898*(1-a),.184,.075,piedra[(2*i+1)%5])
 }
 b(.012,.202,.448,2.889,.397,.411,0x2e3233)
 b(.012,.399,.452,2.916,.053,.431,0x51504b)
 b(1.491,1.162,1.165,.107,2.32,1.821,marfil)
 for(let i=0;i<21;i++)b(1.426,.165+i*.098,1.164,.046,.067,1.651,0xbcbeb8)
 for(const z of [.29,1.163,2.038])b(1.411,1.166,z,.068,2.327,.083,marfil)
}

// Los siete testeros miran hacia la calle 98. Las fotos de Coninsa
// muestran la sucesión de aleros cortos y la cumbrera a lo largo de la fila.
const extremos98=new Set([675166426,675166435,675166444,675166453,
 679345619,675166472,675045988])
function cubiertaHilera(d,b,id,a,w,fondo,u){
 const t=[0xc16f4c,0xc36545,0xbb6244,0xcb7049][id%4],z=fondo+3.053
 // El faldón trasero no tapa el patio de luz y el delantero se prolonga
 // sólo encima de los dos cuerpos que sobresalen del plano de los cuartos.
 d.tejado(0,8.954,z,w+.071,1.163,6.737,t,true)
 d.tejado(u(3.939),8.947,fondo+6.266,w*.691,.658,3.678,t,true)
 if(d.detalle){
  b(0,10.102,z,w-.039,.128,.159,0xb55f40)
  b(u(3.925),8.861,fondo+8.044,.698*w,.159,.135,0xf2ede6)
 }
 if(!extremos98.has(id))return
 const s=Math.sign(cos(a)),lado=s*(w*.5+.022)
 // El hastial ciego forma un paño continuo hasta la cornisa del garaje.
 d.tejado(lado,8.923,z,.089,1.097,6.407,0xf3eee4,true)
 b(lado,5.822,z,.099,6.151,6.165,0xf4f2ea)
 b(lado,2.821,fondo+5.412,.136,.159,10.601,0xdbd9d3)
 if(!d.detalle)return
 b(lado,8.855,z,.192,.197,6.612,marfil)
 for(const h of [-1,1])d.viga(lado,10.095,z,lado,8.944,z+h*3.34,.063,t)
 b(lado+s*.081,4.439,fondo+.11,.088,8.789,.09,0xbabbb6)
 b(lado+s*.098,.398,fondo+.11,.109,.645,.11,0xa29c90)
}

// La vivienda del anuncio tiene un número, pero falta su ubicación
// en la hilera. Estas dos vistas son ejemplos, sin numeración en el mapa.
const casaMuestra=alameda.find(p=>p[5]===675166483)
function tomaCasa(vista,nombre,u,v,h,X,Z,inclinacion,campo,encuadre){
 const [x,z]=puntoPatio(casaMuestra,u,v),[m,n]=puntoPatio(casaMuestra,X,Z)
 return {vista,nombre,origen:casaMuestra.slice(0,2),ojo:[x,h,z],
  rumbo:Math.atan2(m-x,z-n),inclinacion,campo,encuadre}
}
// El comedor mira hacia el patio de luz. La planta conserva su perímetro,
// con la sala abierta en los últimos metros bajo el segundo nivel.
function comedorAlameda(d,b,fondo,puerta,w){
 const crema=0xf7e1cd,blanco=0xfff6ee,cuero=0x563832,laton=0xb39164,metal=0x473e39
 const ancho=w-.084,z=fondo+1.92
 const plano=(x,y,z,w,h,l,c)=>d.bajoMarquesina(x,y,z,w,h,l,c)
 b(0,.97,(puerta+fondo+3.824)*.5,w-.084,3.581,puerta-fondo-3.824,crema)
 b(0,-.295,z,ancho,.938,3.867,0xdbbc9c)
 plano(0,2.726,z,ancho,.164,3.867,blanco)
 for(const x of [-1.936,1.849])plano(x,1.361,z,.113,2.688,3.852,crema)
 for(const s of [-1,1]){
  b(s*2.452,1.063,z,1.284,3.466,3.867,crema)
  plano(s*1.598,1.361,fondo,.554,2.688,.143,crema)
  b(s*1.327,1.395,fondo,.079,2.496,.121,metal)
 }
 d.cristalClaro(.428,1.38,fondo-.037,1.763,2.367,.045,0xafd3cd)
 plano(0,2.554,fondo,2.856,.131,.146,crema)
 for(const x of [-.523,-.438])b(x,1.364,fondo,.052,2.346,.087,metal)
 b(0,.191,fondo,2.883,.051,.151,metal)
 // Palma en maceta alta, puerta de vidrio desplazada y perfiles oscuros.
 d.tronco(.361,.447,fondo-.662,.285,.215,.541,0x674331)
 for(let j=0;j<5;j++){
  const a=j*1.257
  d.viga(.36,.654,fondo-.653,.36+.341*cos(a),1.563+.223*sin(a),fondo-.653+.283*sin(a),.016,0x7b8146)
  d.mata(.36+.283*cos(a),1.254+.196*sin(a),fondo-.653+.237*sin(a),1.05,a,0x5a7635)
 }
 d.tronco(1.479,.313,fondo+.384,.223,.184,.285,0x835a46)
 d.mata(1.482,.448,fondo+.392,1.262,1.97,0x43562b)
 // Espejo biselado sobre la pared derecha. El vidrio es una aproximación
 // tonal para evitar una segunda cámara de reflejo en el recorrido móvil.
 plano(1.774,1.657,z-.562,.052,1.07,1.694,0xadaeaa)
 b(1.736,1.654,z-.562,.034,.901,1.532,0x707c79)
 for(const s of [-1,1]){
  b(1.715,1.657+s*.491,z-.562,.025,.078,1.676,0xb7b6ae)
  b(1.715,1.657,z-.562+s*.802,.025,.893,.069,0x989c97)
 }
 // Lámparas cilíndricas a tres alturas, suspendidas sobre la mesa.
 const centro=.058,m=z-.055
 for(let i=-1;i<=1;i++){
  const x=centro+.428*i,y=1.893-.184*i
  d.tronco(x,(2.66+y)*.5,m,.009,.009,2.66-y,laton)
  d.tronco(x,y,m,.17,.169,.141,0xffebc4)
  for(const h of [-.072,.072])d.tronco(x,y+h,m,.172,.172,.012,laton)
  for(let j=0;j<10;j++){
   const a=.6283*j
   d.tronco(x+.169*cos(a),y,m+.169*sin(a),.006,.006,.133,0xe1b891)
  }
 }
 d.cristalClaro(centro,.949,m,1.894,.042,1.057,0xa7b9aa)
 for(const s of [-1,1]){
  b(centro+s*.684,.55,m,.184,.765,.734,0x745143)
  b(centro+s*.684,.918,m,.23,.048,.781,0xc59878)
  for(const k of [-1,1]){
   const x=centro+s*.494,t=m+k*.324
   b(x,.599,m+k*.741,.541,.109,.474,cuero)
   b(x,.847,m+k*.973,.544,.598,.109,cuero)
   for(const u of [-.208,.208])for(const v of [-.165,.165])
    b(x+u,.363,m+k*.741+v,.041,.405,.041,metal)
   plano(x,.976,t,.487,.014,.368,0xcaa483)
   d.tronco(x,.994,t,.154,.146,.022,blanco)
   d.tronco(x,1.023,t,.103,.087,.041,crema)
   b(x-.185,.993,t,.016,.015,.237,0xb8b5ac)
  }
  const x=centro+s*.751
  d.tronco(x,.992,m,.083,.096,.037,laton)
  d.tronco(x,1.085,m,.019,.033,.162,0xd4c6aa)
  d.tronco(x,1.179,m,.049,.035,.037,laton)
  d.tronco(x,1.311,m,.029,.031,.227,blanco)
 }
}
function patioLabores(d,b,v){
 // Toma lateral desde la corredera. Lavadero y torre de lavado bajo
 // la cubierta de listones. Se mantiene libre el vano del patio.
 const blanco=0xeeeae1,acero=0x919797,gris=0x495358,azul=0x303943
 const pared=-v+1.949
 b(-2.382,1.331,-v+1.962,1.216,2.538,.16,blanco)
 b(-2.361,.732,-v+1.854,1.187,1.074,.055,0xd7d4ca)
 d.cristalClaro(-1.734,1.377,-v+1.872,.031,2.35,.116,0xb8d3cf)
 for(const x of [-1.734,-1.771])b(x,1.412,-v+1.82,.045,2.395,.045,0x9d9c93)
 b(-2.579,.621,-v+.680,.68,.913,.722,blanco)
 b(-2.579,1.554,-v+.680,.68,.926,.722,0xe0e1de)
 for(const y of [.586,1.529]){
  b(-2.224,y+.315,-v+.682,.036,.14,.714,0xd2d1c8)
  for(let j=0;j<6;j++)b(-2.196,y+.331,-v+.919-j*.048,.018,.026,.023,j%2?gris:acero)
  d.viga(-2.237,y,-v+.682,-2.197,y,-v+.682,.288,acero)
  d.viga(-2.196,y,-v+.682,-2.177,y,-v+.682,.249,gris)
  d.viga(-2.176,y,-v+.682,-2.153,y,-v+.682,.221,azul)
  for(let j=0;j<18;j++){
   const a=j*PI/9
   d.viga(-2.191,y+.277*cos(a),-v+.682+.277*sin(a),-2.191,y+.277*cos(a+PI/9),-v+.682+.277*sin(a+PI/9),.026,acero)
  }
  b(-2.19,y+.326,-v+.523,.054,.079,.082,acero)
 }
 b(-2.611,.878,-v+1.515,.608,.201,.654,blanco)
 b(-2.611,.978,-v+1.515,.474,.023,.544,0xb4b5af)
 b(-2.874,1.218,-v+1.401,.039,.279,.025,gris)
 b(-2.813,1.359,-v+1.401,.151,.039,.028,acero)
 b(-2.859,1.94,-v+1.493,.209,.507,.399,blanco)
 b(-2.742,1.801,-v+1.500,.035,.082,.294,gris)
 d.tronco(-2.541,.559,-v+1.503,.053,.052,.485,0xc1c1bc)
 for(const s of [-1,1]){
  d.viga(-2.578,1.909,-v+1.123,-2.578+s*.18,1.827,-v+1.123,.009,acero)
  d.viga(-2.578+s*.18,1.827,-v+1.123,-2.578,1.819,-v+1.123,.009,acero)
 }
 d.tronco(-2.578,1.972,-v+1.123,.009,.009,.138,acero)
 for(const z of [1.398,1.533,1.625])d.tronco(-2.852,1.465,-v+z,.018,.018,.443,0xb4a079)
 for(const k of [0,1,2])d.tronco(-2.058,1.355,pared-1.657-.058*k,.018,.023,2.371,k===2?gris:acero)
}
// En la toma de la carrera 65 los techos claros avanzan hacia
// los vehículos en batería. En el modelo terminan antes del carril.
const viseras65=new Set([675166480,675166481,675166482,675166483,675166484,675166485,675166486])
function visera(d,w,calle,id){
 const armazon=0x706a60,gris=id===675166483
 d.planta(gris?'alameda-visera65-gris':'alameda-visera65',0,3.055,calle,0,(w-.175)/6,b=>{
  for(let j=0;j<15;j++){
   b(0,-.022*j,.128+j*.227,5.937,.084,.24,gris?0xb0aba1:0xf1f0e8)
  }
  for(const u of [-2.886,2.886]){
   b(u,-.367,3.411,.138,.137,.121,armazon)
   for(let k=0;k<4;k++)b(u,-.079*k-.12,.434+.852*k,.114,.132,.868,armazon)
  }
  b(0,-.352,3.417,6,.154,.104,0xd8d6cb)
 })
 if(!d.detalle)return
 for(const s of [-1,1]){
  const x=s*(w*.5-.223)
  d.viga(x,2.054,calle-.128,x,2.816,calle+1.646,.054,armazon)
  d.viga(x,2.966,calle-.081,x,2.628,calle+3.401,.041,armazon)
 }
}

// El frente alto tiene tres paños con dos cambios de profundidad.
// Medidas y límites de la extrapolación en norte/conjuntos99.md.
function hilera(d,[x,z,a,w,f,id]){
 d.orientar(x,z,a)
 const b=caja(d),v=f*.5,vidrio=cristal[id%5],metal=0x464344,teca=0x794c33
 const muro=[0xf3efe8,0xf4f1ea,0xe9e4d6,0xeee7da][id%4]
 // La galería no identifica la hilera. Se alternan los dos patios como
 // variación visual, sin fijar la casa de la foto en un lote determinado.
 const piedra=id%5===1,muestra=id===casaMuestra[5]&&d.detalle
 const fondo=-v+2.121,calle=v-.036,puerta=calle-4.871
 const escala=(w-.062)/6,origen=-3*escala
 const u=t=>origen+t*escala
 const frentes=[[0,1.83,6.05],[1.83,3.70,7.8],[3.7,6,7.05]]
 // La planta baja se retranquea para el garaje. Dos planos a escuadra
 // dejan la entrada bajo la parte más saliente de la sala de televisión.
 if(muestra)comedorAlameda(d,b,fondo,puerta,w)
 else b(0,.961,(fondo+puerta)/2,w-.084,3.59,puerta-fondo,muro)
 b(u(4.865),1.289,puerta+.339,2.218*escala,2.804,.754,marfil)
 b(u(4.55),1.364,puerta+.755,1.069,2.395,.122,teca)
 b(u(5.44),1.653,puerta+.757,.59,1.726,.126,vidrio)
 b(u(1.856),1.384,puerta+.045,3.243*escala,2.404,.099,0x41424a)
 for(const s of [-1,1])b(s*(w*.5-.105),1.035,(calle+puerta)/2,.159,3.374,4.883,marfil)
 // Cuerpos de dos plantas y cornisas que doblan sobre los retranqueos.
 for(const [ini,fin,l] of frentes){
  const ancho=(fin-ini)*escala,centro=u((ini+fin)/2),cara=fondo+l
  const medio=fondo+l/2,central=ini===1.83,der=fin===6
  b(centro,5.799,medio,ancho+.002,5.966,l,central?marfil:muro)
  b(centro,8.865,medio,ancho+.023,.197,l+.332,0xeee4d2)
  for(let j=0;j<2;j++){
   const alto=der&&j?2.243:1.725,y=4.271+2.878*j-(alto-1.725)*.47
   const W=ancho*(central?.65:der?.804:.706)
   b(centro,y,cara+.041,W,alto,.088,vidrio)
   if(!d.detalle)continue
   if(!j)d.planta('alameda-reja',centro,y,cara+.131,0,W,celosiaAlameda)
   else d.perfiles(centro,y,cara+.105,W-.051,alto,.052,3,false,marfil)
   b(centro,y-alto*.5,cara+.068,W+.113,.071,.192,0xd0c4b2)
  }
  if(d.detalle){
   b(centro,8.722,cara+.077,ancho+.009,.102,.241,marfil)
   b(centro,5.778,cara+.027,ancho,.067,.068,0xd3bfa3)
  }
 }
 // Balcón del tercer piso a la derecha, protegido por el machón central.
 const bx=u(4.85),bz=fondo+7.05,bw=escala*2.3
 b(bx,5.858,bz+.433,bw,.197,1.003,marfil)
 b(bx,6.239,bz+.872,bw,.606,.129,muro)
 b(bx,6.965,bz+.881,bw,.061,.074,metal)
 b(u(5.93),6.464,bz+.469,.102,1.114,.895,marfil)
 // Los dos cupos de la lámina quedan bajo la placa delantera.
 b(0,2.777,(puerta+calle)/2,w-.048,.219,calle-puerta+.134,marfil)
 b(u(1.84),2.927,calle,3.659*escala,.19,.122,0x745e4f)
 if(!viseras65.has(id))b(u(4.85),3.217,calle-.229,2.286*escala,.779,.146,muro)
 if(!viseras65.has(id))b(u(4.85),3.623,calle-.223,2.326*escala,.082,.206,marfil)
 // Patio de luz continuo en las medianeras. El remate delantero se
 // recorta para que los huecos de la sala miren a cielo abierto.
 b(0,1.132,-v+.095,w-.037,3.636,.14,muro)
 // Dos ventanas de los dormitorios sobre el patio según la planta del
 // segundo piso y el alero con teja visto desde la habitación de enfrente.
 if(!muestra)b(0,1.421,fondo-.043,w*.626,2.43,.073,piedra?0x679f94:vidrio)
 for(const s of [-1,1]){
  b(s*w*.231,4.271,fondo-.037,w*.286,1.728,.078,vidrio)
  if(d.detalle)d.planta('alameda-reja',s*w*.231,4.271,fondo-.122,PI,w*.286,celosiaAlameda)
 }
 b(0,7.19,fondo-.054,w*.488,1.488,.095,vidrio)
 if(viseras65.has(id))visera(d,w,calle,id)
 cubiertaHilera(d,b,id,a,w,fondo,u)
 if(!d.detalle)return
 b(0,8.714,fondo-.056,w-.069,.128,.257,marfil)
 d.perfiles(0,7.19,fondo-.119,w*.492,1.512,.042,3,false,marfil)
 b(0,5.808,fondo-.078,w-.019,.148,.191,marfil)
 d.perfiles(bx,6.745,bz+.879,bw-.068,.424,.045,5,false,metal)
 b(u(5.014),1.26,puerta+.842,.038,.478,.046,0xc8c0ad)
 b(u(4.54),2.661,puerta+1.757,.46,.045,.24,0xffedcc)
 d.perfiles(u(1.856),1.384,puerta+.113,3.11*escala,2.365,.042,3,false,metal)
 d.adoquin(0,calle-2.457,w-.154,5.18,0xbca996,.084)
 for(const s of [-1,1]){
  const lado=s*(.5*w-.149)
  b(lado,1.27,-v+1.115,.102,3.562,2.073,muro)
  b(lado,1.545,calle+.028,.163,.251,.062,0x504941)
  b(lado,1.555,calle+.068,.109,.119,.023,0xffe2b3)
 }
 // Correderas a escuadra en los dos ejemplos fotografiados.
 d.adoquin(0,-v+1.129,w-.194,1.997,piedra?0xd8cebc:0xc68e5c,.169)
 if(muestra)patioLabores(d,b,v)
 else b(-w*.274,1.421,fondo-.537,.053,2.421,1.072,piedra?0x639b90:0x49656b)
 if(!muestra)d.perfiles(0,1.421,fondo-.099,w*.62,2.429,.045,3,false,piedra?marfil:metal)
 if(!muestra)b(-w*.274,1.421,fondo-1.049,.061,2.421,.068,piedra?marfil:metal)
 if(piedra){
  d.planta('alameda-patio-piedra',0,.182,-v,0,escala,patioPiedra)
  d.mata(-.429,.582,-v+.445,.388,1.81,0x446438)
 }else{
  d.perfiles(.106*w,2.817,-v+1.112,w*.741,.095,1.976,5,false,marfil)
  if(!muestra)d.tronco(.31*w,.401,-v+.584,.261,.209,.466,0x744a32)
  if(!muestra)d.mata(.31*w,.578,-v+.586,1.686,id*.3,0x577133)
 }
 const sitio=u(5.595)
 if(id%3){
  d.tronco(sitio,.431,calle-.338,.241,.182,.657,0x915532)
  d.mata(sitio,.722,calle-.333,.915+.136*cos(id),id*.12,0x637b32)
 }
 if(id%4===0||id%7===1){
  const tono=[0xb4c1c3,0xf9f7ed,0x4a505a,0x892729,0x20395d][id%5]
  d.estacionado(u(1.365),calle-2.333,(id%3===0?PI:0)+.007*sin(id),tono,.113)
 }
 if(id%5===0||id%7===2){
  b(bx,6.709,bz+.905,bw*.627,.214,.264,0x876149)
  for(let j=-1;j<=1;j++)d.mata(bx+j*.427,6.791,bz+.905,.574,.92*j,0x60772b)
 }
 b(u(.127),4.392,fondo+6.144,.091,8.837,.123,0xbeb4a4)
}

// Fila exterior paralela a la carrera 65. La orientación de la vía interna
// procede de los dos vértices consecutivos que atraviesan el aparcamiento.
const ejeVisitas=[-2417,-2183,-.34361]
function visitas(u,v){
 const [x,z,a]=ejeVisitas
 return [x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
}
const calleVisitas=u=>-14-(u+54.2)*1.3/61.3
const puestos=Array.from({length:16},(_,i)=>{
 const u=-48.6+i*2.733
 return [u,calleVisitas(u)-5.904]
})
const estacionados=[[1,0x4e565c],[2,0xf5f3ed],[6,0x764b40],
 [9,0xf2f1ee],[10,0x415263],[14,0xbabfc3]]
const plazasOcupadas=estacionados.map(([i])=>{
 const [u,v]=puestos[i]
 return [visitas(u-.971,v-2.235),visitas(u+.971,v-2.235),
  visitas(u+.971,v+2.235),visitas(u-.971,v+2.235)].flat()
})
function parqueoVisitas(d){
 if(!d.detalle)return
 const a=ejeVisitas[2]
 // Cada módulo sigue la cota de su plaza para salvar la pendiente
 // de la calle. La franja de adoquines alcanza el borde de la vía.
 for(const [u,v] of puestos){
  d.orientar(...visitas(u,v),a)
  d.adoquin(0,.359,2.662,6.616,0xba7459)
  d.adoquin(1.362,.329,.087,6.684,0xf2dfc3)
  d.caja(0,.158,-2.333,1.761,.177,.175,0,0xd1b26b)
  d.caja(0,.157,-3.026,2.747,.234,.176,0,0xd6d3c4)
  d.mata(.073,.063,-3.872,.991,u,0x54703e)
 }
 d.orientar()
 for(const [i,tono] of estacionados){
  const [u,v]=puestos[i]
  d.estacionado(...visitas(u,v),a+(i%2?0:PI),tono,null,true)
 }
}
const puntos=gr=>gr.map(([x,z])=>[x,z])
export const conjuntos99=[
 {
  id:'buena-vizcaya',n:'Conjunto Residencial Vizcaya',dir:'Carrera 52 #98-187 · Paseo de la Castellana',
  alias:'Paseo de la Castellana',residenciaPropia:490951148,
  fuente:'https://rossanaulloque.com/propiedad/9285013',alcance:'Acceso y variante de la casa 14 de Vizcaya. Se desconocen su ubicación en el conjunto y la distribución exacta.',
  x:-3375.544,z:-1405.668,a:Math.atan2(-4.705,-20.935),elevacion:-.057,radio:190,
  solidos:[jardinVizcaya,...limitesPatio,...limitesEsquina,...limitesRetorno],alto:1.51,
  perspectivas:fotosCasa14(muestraPatio),
  ocultar:[...puntos(vizcaya),[-3380.9,-1382]],
  dibujar(d){
   for(const p of vizcaya)casona(d,p)
   remate51(d)
   fondoHilera(d)
   accesoVizcaya(d)
   d.orientar()
  }
 },
 {
  id:'buena-vizcaya-fuente',n:'Vizcaya · Fuente y portería',dir:'Carrera 52 #98-187',
  fuente:'https://rossanaulloque.com/propiedad/9285013',alcance:'Acceso y casa de referencia',
  x:ojoPortal[0],z:ojoPortal[1],a:Math.atan2(miraPortal[0]-ojoPortal[0],ojoPortal[1]-miraPortal[1]),
  elevacion:.009,edificio:{encuadre:.657,x:-3380.25,z:-1384.7,h:5,ancho:15.5,nombre:'Vizcaya'}
 },
 {
  id:'buena-vizcaya-esquina',n:'Vizcaya · Jardín de esquina',dir:'Carrera 52 #98-187 · Vía interna',
  fuente:'https://colombia.mercad.net/aviso/venta-casa-en-paseo-de-la-castellana',
  alcance:'Jardín, garaje e hilera según cuatro fotografías. Ubicación de referencia dentro del conjunto',
  x:-3389.157,z:-1365.639,a:-1.96601,elevacion:-.046,
  edificio:{encuadre:.712,x:-3406.6,z:-1359,h:7.6,ancho:12.1,nombre:'Vizcaya'}
 },
 {
  id:'buena-vizcaya-hilera',radio:108,n:'Vizcaya · Hilera de casas',dir:'Carrera 52 #98-187 · Vía interna',
  fuente:'https://colombia.mercad.net/aviso/venta-casa-en-paseo-de-la-castellana',
  alcance:'Lectura de la hilera interior hacia el extremo de la calle. Correspondencia de cada casa estimada',
  x:-3388.095,z:-1363.272,a:-2.29607,elevacion:-.058,
  perspectivas:[
   {vista:'remate',nombre:'Extremo de la hilera desde la curva',
    origen:[-3387.173,-1363.738],ojo:[-3387.173,1.289,-1363.738],
    rumbo:-2.305265,inclinacion:-.06689,campo:52.47,encuadre:.6575},
   {vista:'retorno',nombre:'Ventanal junto a la celosía',
    origen:[-3402.715,-1326.174],ojo:[-3402.715,1.65,-1326.174],
    rumbo:-2.948844,inclinacion:.02236,campo:49,encuadre:.687}
  ],
  edificio:{encuadre:.704,x:-3406.6,z:-1359,h:7.6,ancho:12.1,nombre:'Vizcaya'}
 },
 {
  id:'buena-vizcaya-patio',n:'Vizcaya · Patio de referencia',dir:'Carrera 52 #98-187 · Interior del conjunto',
  fuente:'https://saesas.gov.co/transparencia-y-acceso-a-la-informacion-publica/5-tramites-y-servicios/arriendos/arrendamientos/casa-040-383961',
  alcance:'Variante inspirada en el patio de la casa 14. Se desconoce la ubicación de esa casa dentro del conjunto',
  x:ojoX,z:ojoZ,a:Math.atan2(finX-ojoX,ojoZ-finZ),elevacion:.014
 },
 {
  id:'buena-alameda-casas',n:'Casas de Alameda Campestre',dir:'Carrera 64 #98-90 · Vía interna',
  fuente:'https://colombia.slideprop.com/venta/casa/atlantico/barranquilla/id-3717552.php',
  alcance:'Cubiertas y testeros según tres vistas. Fachadas, patios y comedor de referencia. La casa fotografiada no está localizada en una hilera concreta',
  x:-2547.1,z:-2129.2,a:2.294,elevacion:-.181,radio:205,pisosJuego:3,alturaJuego:10.166,
  perspectivas:[
   {vista:'interior',nombre:'Vía interna',origen:[-2547.1,-2129.2],
    ojo:[-2547.1,1.65,-2129.2],rumbo:2.294,inclinacion:-.181,campo:47,encuadre:.67},
   {vista:'cubiertas',nombre:'Cubiertas desde la calle 98',origen:[-2457.037,-2160.153],
    ojo:[-2396.824,20.27,-2115.572],rumbo:-.839,inclinacion:.209,campo:41,encuadre:.695},
   {vista:'balcon-98',nombre:'Extremos de las hileras',origen:[-2374.3,-2085.4],
    ojo:[-2391.394,23.39,-2096.056],rumbo:-.89,inclinacion:.181,campo:46,encuadre:.816},
   tomaCasa('comedor','Comedor y patio de referencia',-.689,5.581,1.579,.364,2.216,.063,56,.61),
   tomaCasa('lavadero','Patio de labores de referencia',-.655,1.134,1.502,-2.613,1.132,.119,55,.605),
   {vista:'visitantes',nombre:'Casas de la carrera 65',origen:[-2434.983,-2206.948],
    ojo:[-2434.983,1.73,-2206.948],rumbo:-2.218,inclinacion:-.198,campo:51,encuadre:.799},
   {vista:'estacionamiento',nombre:'Parqueo de visitas',origen:[-2416.388,-2193.614],
    ojo:[-2416.388,6.296,-2193.614],rumbo:-.89205,inclinacion:.169,campo:46,encuadre:.691}
  ],
  solidos:plazasOcupadas,alto:1.48,
  ocultar:puntos(alameda),
  dibujar(d){for(const p of alameda)hilera(d,p);d.orientar();parqueoVisitas(d)}
 }
]
