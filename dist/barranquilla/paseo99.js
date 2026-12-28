// Calle 99. El eje u arranca en la 53 y avanza hacia la 58.
// La dirección transversal v positiva da al frente de Plaza del Parque.
const {sin,cos,atan2,PI,hypot,ceil}=Math
const A=atan2(.833,.553),C=cos(A),S=sin(A)
const p=(u,v)=>[-2999.25+C*u+S*v,-1606.3-S*u+C*v]
const claro=0xe3e2d9,acero=0x374146,luz=0xfff6d2,granito=0xb9b2a0
const esquinas=[[113.55,20.55],[118.8,20.55],[118.8,24.55],[113.55,24.55]]
const [x,z]=p(195.3,4.91),[mx,mz]=p(151,-4.12)
// El pequeño CAI se apoya en un único plano. El resto del paseo sigue el
// desnivel longitudinal por pieza, incluidas las hileras de vegetación.
function cai(d){
 const {caja:b,tronco:t}=d
 d.orientar(...p(116.175,22.55),A+PI)
 const blanco=0xf3f1e9,verde=0x115046,vidrio=0x49838a
 b(0,.06,0,6.72,.34,5.58,0,granito)
 b(0,.58,0,5.25,.82,4,0,blanco)
 b(0,.32,0,5.27,.24,4.02,0,0x676d66)
 b(0,1.88,0,5.24,1.8,3.99,0,vidrio)
 b(0,1.85,-1.5,5.25,1.88,1.01,0,blanco)
 b(0,2.87,0,6.5,.26,5.16,0,blanco)
 b(0,3.18,0,6.46,.47,5.12,0,verde)
 if(d.detalle){
  b(0,3.43,0,6.52,.065,5.18,0,blanco)
  for(const y of [.99,1.89,2.68])b(0,y,0,5.35,.075,4.08,0,blanco)
  for(const u of [-2.61,-1.28,0,1.28,2.61])b(u,1.85,2.01,.085,1.84,.09,0,blanco)
  for(const s of [-1,1]){
   b(2.63*s,1.86,.5,.072,1.84,.081,0,blanco)
   b(0,3.31,2.567*s,6.4,.039,.024,0,0xadc644)
   d.aviso(0,2.569*s,s>0?0:PI,'CAI PLAZA DEL PARQUE',3.135,3.17)
   d.aviso(3.243*s,0,s*PI/2,'POLICÍA',3.18,2.28)
   b(2*s,2.73,2.25,.59,.057,.165,0,luz)
   b(2.697*s,1.37,-1.36,.112,2.23,1.04,0,acero)
   b(2.764*s,1.39,-1.36,.037,2.12,.94,0,0xabc0b8)
   b(2.8*s,1.13,-1.05,.065,.22,.044,0,acero)
   for(let j=0;j<6;j++)b(2.79*s,.56+.064*j,-1.36,.016,.022,.71,0,verde)
  }
  t(-2.1,4.26,-1.57,.031,.022,1.76,acero)
  d.aviso(0,2.057,.0,'POLICÍA NACIONAL',.69,2.8)
 }
 d.orientar()
}
function paseo(d){
 const {detalle}=d
 function caja(u,y,v,w,h,f,color,a=0){
  const [X,Z]=p(u,v);d.caja(X,y,Z,w,h,f,A+a,color)
 }
 function poste(u,y,v,r,h,color){
  const [X,Z]=p(u,v);d.tronco(X,y,Z,r,r,h,color)
 }
 function mata(u,y,v,r,h,color){
  const [X,Z]=p(u,v);d.esfera(X,y,Z,r,h,r,color)
 }
 function hilera(i,j,k,l,r=.53,flor=false){
  const a=atan2(j-l,k-i),n=ceil(hypot(k-i,l-j)/(detalle?r*1.51:2.5))
  for(let q=0;q<n;q++){
   const t=(q+.5)/n,u=i+t*(k-i),v=j+t*(l-j)
   if(!detalle){caja(u,.166,v,2.48,.51,r*1.55,0x53703d,a);continue}
   const y=.235+.037*sin(u*3)
   mata(u,y,v,r,.71*r,flor?[0x4e743a,0x59792a,0x5b812d][q%3]:[0x386440,0x4f793f,0x547139][q%3])
   if(flor){
    mata(u+.12,y+.57*r,v-.16,.156,.123,q%3?0xcb3626:0xe96e36)
    if(!(q%3))mata(u-.16,y+.63*r,v+.12,.117,.097,0xf05835)
   }
  }
 }
 // Los vértices se han tomado del borde verde y no de la calzada.
 // Interrumpir el bordillo en los pasos de peatones y en las curvas de la bici.
 function bordillo(i,j,k,l){
  if(!detalle)return
  const largo=hypot(k-i,l-j),n=ceil(largo/2.72),a=atan2(j-l,k-i)
  for(let q=0;q<n;q++){
   const t=(q+.5)/n
   caja(i+t*(k-i),.017,j+t*(l-j),largo/n-.019,.238,.176,q%3?claro:granito,a)
  }
 }
 for(const b of [[17.1,3.1,72,3.1],[17.1,-5.21,102,-5.03],[125.4,-5.46,198,-5.46],
  [126,4.8,168,6.45],[168,6.45,200,6.95],[222,-6.2,301,-6.5],[225,7.1,301,6.38],
  [315,-8.1,379,-14.1],[315,5.4,381,2.6]])bordillo(...b)
 // Los dos retornos a nivel de la carrera 55 se mantienen abiertos.
 const jardines=[
  [19,-1.37,23,-1.42,.56,true],[32,2.23,65,2.23,.49,true],
  [34,.87,60,.87,.5],[77,-3.65,100,-3.65,.71],[83,-2.12,98,-2.12,.48,true],
  [127,-4.25,145,-4.25,.55,true],[129,-3.03,141,-3.03,.53],
  [151,4.97,178,5.65,.56,true],[156,3.59,180,4.11,.66],
  [190,1.18,199,1.05,.49,true],[226,5.97,248,5.78,.58,true],
  [254,-4.81,278,-4.83,.58],[282,5.66,299,5.32,.6,true],
  [319,3.59,344,2.41,.69],[356,.68,376,-.36,.6,true],
  [337,-9.69,352,-11.21,.55,true],[368,-13.38,377,-14.19,.6]]
 for(const h of jardines)hilera(...h)
 // Ciclorrutas 670850178, 682947227, 670850179 y 670850181.
 // Los claros y la alternancia entre costados siguen las diagonales y las eses.
 for(const [i,u,v] of [
  [20,-1.36],[32.7,1.41],[42,.23],[51,.17],[61,.12],[75,-2.9],[85,-2.85],[97,-2.85],
  [130,-3.61],[140,-3.56],[153,3.86],[163,4.32],[173,4.55],[190,1.14],[198,1.07],
  [228,-3.93],[239,5.47],[249,4.64],[261,-3.71],[272,-4.67],[282,4.61],[296,-3.62],
  [320,2.95],[330,2.76],[340,-8.58],[351,.46],[361,.4],[373,-12.74]
 ].map(([u,v],i)=>[i,u,v]))d.arbol(...p(u,v),7.3+sin(i*13.5)*1.12,i%4===2?'palma':'copa')
 // Jardín bajo junto al parqueadero. Reservar la senda a la Alcaldía Local,
 // ambos accesos de vehículos y la visibilidad del CAI.
 for(const b of [[35,19.25,52,19.36],[68,19.49,102,19.75],[122,19.82,149,19.99],[165,20.14,205,20.55]])hilera(...b,.49,true)
 for(const u of [12,23,42,73,89,127,145,166,181,196]){
  d.arbol(...p(u,14.37+.009*u),8.1+.87*sin(u),'palma')
 }
 for(const u of [132,147,164,181,195])d.arbol(...p(u,-15.14),6.7+cos(u),'copa')
 cai(d)
 if(!detalle)return
 // Límites blancos sobre el acabado de los senderos. Se interrumpen en las
 // uniones y se achaflanan en cada cambio de pendiente del circuito.
 function pista(ruta){
  const tramos=[]
  for(let i=2;i<ruta.length;i+=2){
   const u=ruta[i]-ruta[i-2],v=ruta[i+1]-ruta[i-1],h=hypot(u,v)
   tramos.push([-v/h,u/h])
  }
  for(const lado of [-1,1]){
   let i,j
   for(let q=0;q<=tramos.length;q++){
    const [a,b]=tramos[q-1]||tramos[0],[c,s]=tramos[q]||tramos[q-1]
    const f=lado/(1+a*c+b*s)
    const k=ruta[q*2]+(a+c)*f,l=ruta[q*2+1]+(b+s)*f
    if(q){
     const n=ceil(hypot(k-i,l-j)/5)
     let [x,z]=p(i,j)
     for(let m=1;m<=n;m++){
      const [X,Z]=p(i+(k-i)*m/n,j+(l-j)*m/n)
      d.viga(x,.003,z,X,.003,Z,.044,0xfffbe8)
      x=X;z=Z
     }
    }
    i=k;j=l
   }
  }
 }
 pista([17.1,-4.4,31.8,-4.4])
 pista([32,-3.5,24,1.9,17.1,2])
 pista([34.6,-4.4,65.4,-4.1,76.3,2.5,101.6,2.7])
 pista([125.9,2.9,138.6,3.1,151.8,-3.6,178,-2])
 pista([180.8,-2,200.3,-2.2])
 pista([180.7,-1.1,190.2,5.1,201.1,4.6])
 pista([223.2,.9,227.7,.7,232.2,.9,235.7,1.3,239.7,-.4,246.5,-1.2,252.3,.7,256.2,2.2,259.1,3,267.2,2.5,273,-.9,279.6,-2.1,283.9,-1.8,292.4,.9,299,1.1,302.6,.31])
 pista([315.6,-1.98,326.9,-3.9,332.9,-3,339.3,-3.1,351.3,-8.6,361.7,-10.6,368.6,-9.5,375.7,-6.7,380,-4.9])
 // Rosetas en los parterres. Cada hoja sale del centro, con mayor
 // apertura en la base y la cara más clara arriba.
 for(const [u,v] of [[17.8,-1.3],[31.2,2],[65.1,1.2],[78,-2.08],[95,-1.15],[133,-1.13],[145,-3.43],[153,4.31],[162,2.67],[174,3.21],[188,1.03],[193,.84],[196,1.68],[231,4.65],[246,4.31],[280,4.62],[317,1.91],[345,1.72],[367,-1.28]]){
  const [x,z]=p(u,v)
  for(let n=0;n<10;n++){
   const a=n*2.4+u,r=.53-n*.039,h=.36+n*.063
   d.viga(x,.098,z,x+r*cos(a),h,z+r*sin(a),.063,n<5?0x447147:0x88a736)
  }
 }
 // Farolas de brazo recto, con luminarias opuestas y base ensanchada.
 function luminaria(u,v,doble){
  const h=doble?5.8:4.34
  poste(u,.39,v,.116,.92,acero);poste(u,h*.5,v,.079,h,acero)
  for(const s of doble?[-1,1]:[1]){
   caja(u,h-.16,v+.43*s,.11,.13,.97,acero)
   caja(u,h-.15,v+.95*s,.29,.13,.68,acero)
   caja(u,h-.225,v+.95*s,.22,.04,.59,luz)
  }
 }
 for(const [u,v] of [[21.8,-1.23],[46.4,-.52],[80,-1.44],[101,-1.3],[135,-2.03],[168,2.18],[196,.25],[229,4.4],[260,-2.47],[291,4.4],[321,.85],[354,-1.46],[377,-2.1]])luminaria(u,v,true)
 for(const u of [27,69,99,137,175,200])luminaria(u,19.13+.01*u,false)
 // Bancas de concreto y papeleras de listones.
 for(const [u,v] of [[38,-1.1],[55,-1.14],[89,.26],[131,.45],[159,.91],[175,1.09],[233,-2.37],[265,-.52],[288,2.97],[333,.35],[363,-5.2]]){
  caja(u,.487,v,2.28,.132,.57,0xddd8c9)
  for(const t of [-.88,.88])caja(u+t,.21,v,.23,.5,.51,granito)
  if(u%3)continue
  poste(u+1.57,.42,v,.242,.93,acero)
  poste(u+1.57,.9,v,.274,.059,0x213539)
  for(let q=0;q<9;q++){
   const a=q*2*PI/9
   caja(u+1.57+.239*sin(a),.48,v+.239*cos(a),.119,.66,.042,0x916b44,a)
  }
 }
 // Cebras en los pasos cartografiados, placas podotáctiles y bolardos bajos.
 function paso(u,v,du=0){
  const a=atan2(du,7.2)
  for(let n=-3;n<=3;n++)caja(u+sin(a)*n*.97,.02,v+cos(a)*n*.97,2.85,.047,.446,claro,a)
  for(const s of [-1,1]){
   const X=u+s*4.54*sin(a),V=v+s*4.54*cos(a)
   caja(X,.059,V,2.62,.09,.54,0xd6a53a,a)
   for(const t of [-1.71,1.71]){
    poste(X+t,.358,V,.087,.83,acero)
    poste(X+t,.624,V,.089,.065,luz)
   }
  }
 }
 for(const args of [[14.8,9.97],[14.8,-10.4],[105.34,9.45,.16],[121.91,-10.32,-.85],[209.1,11.28,1.74],[204.83,-10.01,1.21]])paso(...args)
 // Bahía de pasajeros de Mallplaza. El acceso queda a ras de la calzada.
 for(let i=0;i<20;i++){
  const u=39+i*2
  caja(u,.008,-15.28,1.994,.056,2.82,i%3?0x898780:0x908e87)
  if(i%2===0)caja(u,.07,-16.54,1.52,.09,.137,0xeec345)
  if(i%3===0){
   poste(u,.368,-16.93,.085,.842,acero)
   poste(u,.603,-16.93,.088,.055,luz)
  }
 }
 for(const [u,v,t] of [[26,14.93,'Carrera 53'],[109,15.27,'Carrera 55'],[201.6,15.99,'Carrera 56'],[298.2,3.73,'Carrera 57'],[376,-11.5,'Carrera 58']]){
  poste(u,1.81,v,.067,3.92,0x6f797d)
  for(const [q,texto] of ['Calle 99',t].entries()){
   const a=q*PI/2,y=3.55-.42*q
   caja(u,y,v,2.32,.41,.095,0x2d4446,a)
   for(const b of [a,a+PI])d.aviso(...p(u+.054*sin(b),v+.054*cos(b)),A+b,texto,y,2.27)
  }
 }
}
export const paseo99=[{
 id:'paseo-99',n:'Bulevar de Buenavista',dir:'Calle 99 · Carreras 53 a 58',
 x,z,a:atan2(mx-x,z-mz),elevacion:-.05,radio:226,
 huella:esquinas.flatMap(q=>p(...q)),alto:3.44,dibujar:paseo
}]
