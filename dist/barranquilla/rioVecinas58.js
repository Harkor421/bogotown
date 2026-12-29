// Dos frentes de la calle 91 vistos desde la misma cuadra. Las imágenes
// de referencia, el límite del barrio y las hipótesis están en rioVecinas58.md.
const {sin,cos,PI}=Math
const marfil=0xf3eede, piedra=0xd7c59d, claro=0xefdcb1, acero=0xbec1b9,
      sombra=0x333c41, humo=0x465760, celeste=0x6896b6, hueso=0xe7dcc2
const fuente='https://saesas.gov.co/transparencia-y-acceso-a-la-informacion-publica/5-tramites-y-servicios/arriendos/arrendamientos/apt-42a-fmi-040-105129'

function piezas(d){
 const c=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
 // Los extremos de cada prisma se miden sobre los quiebres de la planta.
 function ala(x0,x1,z0,z1,h,t){
  const w=x1-x0,f=z1-z0,x=(x0+x1)/2,z=(z0+z1)/2
  c(x,(h-1.1)/2,z,w,h+1.1,f,t)
  c(x,h-.052,z+f*.5+.026,w-.013,.104,.058,marfil)
 }
 function vano(x,y,z,w,h,n,t=humo,m=marfil){
  c(x,y,z,w,h,.108,t)
  if(!d.detalle)return
  for(let j=0;j<=n;j++)c(x+w*(j/n-.5),y,z+.064,.043,h,.032,m)
  for(const s of [-1,1])c(x,y+s*h*.5,z+.066,w+.076,.058,.044,m)
  c(x,y-h*.5-.042,z+.117,w+.093,.086,.252,hueso)
 }
 return {c,ala,vano}
}

function marbella(d){
 const {c,ala,vano}=piezas(d)
 const X=-1874.1,Z=-1770.7,A=.7588,H=10.44
 d.orientar(X,Z,A)
 // El frente se quiebra a catorce metros del centro. La calle no es paralela.
 ala(-29.34,-14.18,-3.24,11.73,H,0xe4c98d)
 ala(-14.18,29.65,-1.03,9.86,H,0xe8d4a6)
 ala(-24.02,-18.89,-6.23,-3.24,H,0xe3ca97)
 ala(-18.89,-13.36,-4.68,-3.24,H,claro)
 ala(-.42,5.51,-2.99,-1.03,H,claro)
 ala(15.18,26.07,-6.39,-1.03,H,claro)
 ala(17.82,28.29,-12.03,-6.39,H,0xe1cc9e)
 for(const [x,w,z] of [[-21.76,15.16,11.73],[7.735,43.83,9.86]]){
  c(x,H-.172,z+.073,w,.273,.211,0xc5d0ce)
  c(x,.297,z+.137,w,1.738,.288,0xccae7a)
 }
 for(const [x,w,z] of [[-21.76,14.9,11.73],[-6.98,14.25,9.86],[7.57,14.5,9.86],[22.23,14.54,9.86]]){
  for(const s of [-1,1]){
   // Ventana profunda protegida por barrotes verticales al borde de la losa.
   const u=x+s*w*.281,f=s>0?3.45:3.93
   for(const p of [-1,1])c(u+p*(f*.5+.434),5.706,z+.205,.87,9.179,.5,claro)
   for(let j=0;j<3;j++){
    const b=1.146+j*3.012
    vano(u,b+1.466,z+.044,f,2.14,4,(j+s)%2?humo:0x53626c,acero)
    c(u,b+.215,z+.217,f,.431,.534,piedra)
    c(u,b+1.215,z+.444,f,.064,.083,0x5a5c54)
    c(u,b+2.814,z+.194,f,.447,.498,claro)
    if(d.detalle){
     c(u,b+.467,z+.445,f,.047,.067,sombra)
     d.perfiles(u,b+.843,z+.451,f,.751,.037,22,false,0x434649)
    }
   }
  }
  c(x,5.709,z+.207,2.579,9.169,.528,0xe4c483)
  if(d.detalle)for(let j=0;j<3;j++){
   if(j===0&&x===7.57)continue
   const b=1.16+3.012*j
   vano(x,b+1.602,z+.51,1.498,1.621,2,0x46525d)
   c(x,b+.64,z+.546,1.93,.217,.37,claro)
  }
 }
 // La vista oblicua desde la esquina prolonga el ritmo de los huecos.
 for(let j=0;j<3;j++)for(const s of [-1,1]){
  const x=s>0?29.706:-29.401
  for(const z of [1.9,6.52]){
   const y=2.771+j*3.012
   d.caja(x,y,z,2.057,1.544,.134,PI/2,humo)
   if(!d.detalle)continue
   for(const i of [-1,0,1])c(x+s*.082,y,z+1.014*i,.041,1.64,.048,marfil)
   c(x+s*.091,y-.809,z,.28,.117,2.234,hueso)
  }
 }
 // Jardín aterrazado y placa en el tramo en que se abre el retiro.
 const tierra=0x9a8154
 for(const [x,z,w,f,t] of [[-6.49,12.11,13.35,3.396,.63],[3.04,13.43,5.635,6.021,.305],[13.13,13.53,7.03,6.236,.102],[22.86,13.406,12.366,5.994,-.117]]){
  c(x,t-.602,z,w,1.194,f,tierra)
  c(x,t,z,w,.073,f,0x91934f)
  c(x,t-.386,z+f*.5,w,.978,.213,0xb79360)
  c(x,t+.12,z+f*.5,w+.045,.087,.263,0xd9be8f)
 }
 for(const [x,z,y,w] of [[-8,12.86,.64,4.5],[1.9,13.93,.329,3.134],[13.1,13.57,.135,5.97],[22.99,14.33,-.072,7.35]]){
  for(let k=0;k<(d.detalle?14:3);k++){
   const u=x+w*(k/(d.detalle?13:2)-.5)
   d.esfera(u,y+.216+.094*sin(k),z+.179*cos(k),d.detalle ? .921 : 1.86,.66+.172*cos(4*k),.689,k%3?0x5b7932:0x849547)
  }
 }
 for(let i=0;i<8;i++)c(7.757,1.096-.187*i,13.154+.166*i,3.706,.213,5.44+.328*i,0xd0b990)
 c(7.77,2.297,10.576,2.778,2.439,.125,0x344044)
 if(d.detalle)for(const x of [6.42,7.77,9.12])c(x,2.3,10.671,.06,2.406,.065,acero)
 d.adoquin(7.752,17.758,3.718,1.066,0xb7a993)
 c(12.704,.756,15.659,4.98,1.487,.391,0xf3ead2)
 d.panel(12.704,.797,15.876,0,4.461,.781,'marbella-91',g=>{
  g.textAlign='center';g.fillStyle='#443d36';g.font='bold 61px sans-serif'
  g.fillText('UNIDAD RESIDENCIAL',512,55,989)
  g.font='bold 67px sans-serif';g.fillText('M A R B E L L A',512,119,773)
 })
 d.orientar()
 for(const [u,v,h] of [[-10.49,12.35,5.33],[.32,14.69,5.93],[17.28,15.45,6.14],[25.14,14.48,7.53]]){
  d.arbol(X+u*cos(A)+v*sin(A),Z-u*sin(A)+v*cos(A),h,'arbol')
 }
}

function trebol(d){
 const {c,ala,vano}=piezas(d)
 const X=-1823.4,Z=-1754,A=-2.053,H=12.48
 d.orientar(X,Z,A)
 // Se conservan el recodo del lado norte y la separación entre los vecinos.
 ala(-14.51,-4.49,-4.28,2.08,H,claro)
 ala(-4.49,3.93,-9.78,3.06,H,0xe7d5ae)
 ala(3.93,13.32,-7.29,-.33,H,claro)
 ala(-1.58,5.98,3.06,7.39,H,0xe9d6ab)
 ala(-1.58,11.49,7.39,14.04,H,claro)
 c(8.791,5.968,3.53,5.395,13.008,7.516,0xf0deb4)
 c(8.78,H-.088,3.541,5.449,.176,7.559,marfil)
 c(8.758,6.111,7.345,5.419,12.341,.137,hueso)
 // Banda azul y vanos de servicio sobre el costado que da a la portería.
 c(11.554,6.08,8.589,.168,12.57,1.419,celeste)
 c(11.55,H-.113,7.059,.159,.187,14.08,marfil)
 for(let i=0;i<4;i++){
  const y=1.754+i*3.025
  for(const [u,z,w] of [[-11.35,2.121,3.17],[-6.75,2.121,2.31],[1.538,14.082,3.323],[8.206,14.082,3.343]]){
   vano(u,y,z,w,1.534,3,i%2?0x435460:0x395062,marfil)
  }
  for(const z of [4.29,11.88]){
   c(11.535,y,z,.081,.903,.681,sombra)
   if(d.detalle)for(let j=0;j<3;j++)c(11.6,y-.305+.225*j,z,.087,.068,.81,acero)
  }
  if(d.detalle)for(const t of [-1,1]){
   d.caja(-14.559,y,-1.072+t*1.597,1.582,1.376,.146,PI/2,humo)
   c(-14.665,y,-1.072+t*1.597,.048,1.39,.055,acero)
  }
 }
 c(5.067,6.024,14.103,1.41,12.547,.171,celeste)
 // El dintel sobresale del vidrio. La posición a lo largo del paso es estimada.
 const u=15.393
 c(u,.442,12.814,7.492,2.077,6.35,hueso)
 c(u,2.645,11.634,7.238,2.472,4.411,0x414a47)
 c(u,2.705,13.94,4.584,2.466,.098,0x283939)
 for(const s of [-1,1]){
  c(u+s*2.412,2.651,14.12,.401,2.538,1.044,0xd6bd92)
  c(u+s*2.976,2.118,13.928,.706,1.571,.135,0xf7eed7)
  c(u+s*3.014,3.366,13.917,.817,.899,.134,0x506465)
 }
 c(u,3.967,13.439,7.533,.194,5.886,0xf7f4eb)
 c(u,4.64,13.691,7.523,1.199,5.316,celeste)
 c(u,5.263,13.712,7.638,.073,5.433,0x476d83)
 c(u,4.481,16.358,7.472,.023,.033,0x486f90)
 d.panel(u,4.605,16.393,0,2.681,.695,'trebol-64-58',g=>{
  g.textAlign='center'
  for(const k of [1,0]){
   g.fillStyle=k?'#304654':'#eed9a7'
   g.font='bold 66px serif';g.fillText('E L  T R E B O L',512+5*k,66+4*k,962)
   g.font='bold 43px sans-serif';g.fillText('64-58',512+4*k,117+3*k,394)
  }
 })
 c(u,1.497,14.997,5.952,.175,2.121,marfil)
 for(let i=0;i<5;i++)c(u,1.374-i*.152,16.184+i*.367,5.827,.181,.372,i%2?hueso:marfil)
 if(d.detalle){
  for(const x of [-1.787,.004,1.812])d.tronco(u+x,3.854,15.591,.143,.143,.033,0xfff0cc)
  for(const x of [-2.197,-.863,.859,2.193])c(u+x,2.641,14.009,.026,2.358,.028,0x849792)
  for(let i=0;i<5;i++)c(u,1.431-.152*i,16.371+i*.367,5.829,.024,.019,0xb7aa90)
  for(const s of [-1,1]){
   c(u+s*.193,2.622,14.071,.039,.678,.08,acero)
   c(u+s*.193,2.624,14.127,.051,.695,.055,marfil)
   // Costuras del mármol y barandas de tubo a ambos lados de las gradas.
   const x=u+2.71*s
   for(const [z,b] of [[14.682,1.58],[15.952,1.58],[16.948,1.077],[17.887,.781]])c(x,b+.438,z,.061,.882,.068,acero)
   for(const h of [.212,.522,.874]){
    d.viga(x,1.58+h,14.291,x,1.58+h,15.952,.035,acero)
    d.viga(x,1.58+h,15.952,x,.771+h,17.978,.035,acero)
   }
  }
 }
 d.adoquin(u,22.417,5.795,9.057,0xb5a991)
 d.orientar()
}

export const rioVecinas58=[
 {id:'riomar-marbella-91',alturaJuego:10.44,pisosJuego:3,n:'Unidad Residencial Marbella',dir:'Calle 91 #64-31 · Altos de Riomar',
  x:-1849.495,z:-1763.62,a:-.831,elevacion:-.104,radio:146,
  alto:1.88,solidos:[[-1856.048,-1766.506,-1852.434,-1769.933,-1852.166,-1769.65,-1855.78,-1766.223]],
  ocultar:[[-1874.1,-1770.7]],dibujar:marbella,alcance:'Vista oblicua desde El Trébol. Rótulo en el jardín y ventanas con baranda. Altura y número de módulos estimados',
  edificio:{x:-1874.1,z:-1770.7,h:10.44,ancho:58.99,encuadre:.487,nombre:'Unidad Residencial Marbella'},fuente},
 {id:'riomar-trebol-91',pisosJuego:4,n:'Edificio El Trébol',dir:'Calle 91 #64-58 · Frente a Altos de Riomar',
  x:-1855.783,z:-1758.548,a:2.339,elevacion:-.166,radio:144,
  // La base de la portería cae al lado de la planta registrada. Se bloquea solo ese rectángulo adicional.
  alto:4.65,solidos:[[-1837.341,-1748.151,-1840.815,-1741.513,-1846.441,-1744.458,-1842.967,-1751.096]],
  ocultar:[[-1825,-1755.5]],dibujar:trebol,alcance:'Placa, vidrio, pilares, gradas y pasamanos según foto. Ubicación del portal dentro del predio y pisos superiores aproximados',
  edificio:{x:-1825,z:-1755.5,h:12.48,ancho:27.83,encuadre:.536,nombre:'Edificio El Trébol'},fuente}
]
