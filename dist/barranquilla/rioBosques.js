// Altos de Riomar · Bosques del Norte. El disco de OSM coincide con
// el juego de la plaza, según el plano ADI (2018) y las vistas de campo.
// Consultar norte/rioBosques.md para el ajuste e incertidumbre.
const {PI,sin,cos,atan2,hypot}=Math
const X=-2469.7,Z=-1574.4,A=PI-.349
const punto=(u,v)=>[X+u*cos(A)+v*sin(A),Z-u*sin(A)+v*cos(A)]
const sol=0xffb31d,mora=0x8349a2,uva=0x703685,rosa=0xdc4967,melon=0xe57428,
 cal=0xffebb7,crema=0xe8c884,verde=0x43bd64,hoja=0x2f994d,mar=0x2051bf,
 cielo=0x3088db,azul=0x203f79,gris=0x444456,humo=0x313039,red=0x293047,
 plata=0xadb6bd,arena=0xd8cdac

// Una sola geometría para los toboganes, bocas, vueltas y tramos de túnel.
// Un atlas de colores planos evita una llamada de dibujo por cada sección.
function conductos(T,cerca){
 const pos=[],uv=[],tonos=[]
 const caras=cerca?16:9
 function color(t){
  if(!tonos.includes(t))tonos.push(t)
  return (tonos.indexOf(t)+.5)/16
 }
 function cara(a,b,c,d,t){
  const u=color(t)
  pos.push(...a,...b,...c,...a,...c,...d)
  for(let k=0;k<6;k++)uv.push(u,.5)
 }
 // El eje de la sección sigue la tangente de la curva horizontal.
 // La boca se abre gradualmente y deja ver el canal por dentro.
 function manga(f,n){
  let previo
  for(let i=0;i<=n;i++){
   const t=i/n,[x,y,z,r,abierto,tono]=f(t)
   const a=f(t-.0001),b=f(t+.0001),dx=b[0]-a[0],dz=b[2]-a[2]
   const l=hypot(dx,dz),p=[],q=[]
   for(let k=0;k<=caras;k++){
    const ang=abierto+(2*PI-2*abierto)*k/caras
    const aro=h=>[x+h*sin(ang)*dz/l,y+h*cos(ang),z-h*sin(ang)*dx/l]
    p.push(aro(r));q.push(aro(r-.051))
   }
   if(previo){
    const [u,v]=previo
    for(let j=0;j<caras;j++){
     cara(u[j],p[j],p[j+1],u[j+1],tono)
     cara(v[j+1],q[j+1],q[j],v[j],tono)
    }
    if(abierto>0){
     cara(u[0],v[0],q[0],p[0],tono)
     cara(u[caras],p[caras],q[caras],v[caras],tono)
    }
   }
   if(i===0||i===n)for(let j=0;j<caras;j++){
    if(i)cara(p[j],q[j],q[j+1],p[j+1],tono)
    else cara(p[j],p[j+1],q[j+1],q[j],tono)
   }
   previo=[p,q]
  }
 }
 const suave=t=>t*t*(3-2*t)
 manga(t=>[.69-.84*suave(t),2.404-1.588*suave(t),1.349+3.881*t,
  .584+.054*Math.cos(8*PI*t)**8,1.678*Math.max(0,(t-.75)*4),
  t>.66?mar:t>.265?verde:melon],cerca?24:12)
 manga(t=>[-3.257+3.061*t,1.688,.648,.528+.051*Math.cos(8*PI*t)**8,
  0,[rosa,mora,melon,mar,rosa,sol,mora,rosa][Math.min(7,Math.floor(8.01*t))]],cerca?32:16)
 manga(t=>[-3.257+3.061*t,2.643,-1.491,.522,0,t<.5?mora:verde],4)
 manga(t=>[-4.776-1.942*t,1.652-.982*suave(t),.836+2.352*t,
  .446,1.729,t>.323?cielo:rosa],cerca?12:5)
 manga(t=>[2.356+.574*t,1.944-1.263*suave(t),-1.404-3.427*t,
  .417,1.923,verde],cerca?12:5)
 manga(t=>{
  const a=-.04+PI*1.782*t
  return [4.056+1.104*sin(a),2.668-1.95*suave(t),1.342-1.104*cos(a),
   .515,1.522,t<.526?melon:sol]
 },cerca?26:13)
 const c=document.createElement('canvas')
 c.width=256;c.height=16
 const g=c.getContext('2d')
 tonos.forEach((t,i)=>{
  g.fillStyle='#'+t.toString(16).padStart(6,'0')
  g.fillRect(i*16,0,16,16)
 })
 const map=new T.CanvasTexture(c)
 map.colorSpace=T.SRGBColorSpace
 map.magFilter=map.minFilter=T.NearestFilter
 map.generateMipmaps=false
 const geometria=new T.BufferGeometry()
 geometria.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geometria.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geometria.computeVertexNormals()
 return {geometria,map}
}

function castillo(d,c){
 d.superficie(0,0,0,'Túneles de Bosques del Norte',T=>conductos(T,d.detalle))
 const cubo=(x,z,h)=>c(x,h-.08,z,1.594,.156,1.567,gris)
 function torre(x,z,y,tapa){
  cubo(x,z,y)
  for(const s of [-1,1])for(const v of [-1,1]){
   d.tronco(x+s*.74,2.305,z+v*.74,.083,.083,4.619,sol)
   if(d.detalle)for(const h of [.252,y,3.319,4.316])
    d.tronco(x+s*.74,h,z+v*.74,.109,.109,.094,h<.4?azul:crema)
  }
  if(tapa){
   d.tronco(x,4.932,z,1.372,.196,.648,tapa)
   d.tronco(x,4.611,z,1.371,1.371,.102,tapa)
   d.tronco(x,5.302,z,.164,.152,.235,tapa)
   if(d.detalle)for(let k=0;k<8;k++){
    const a=PI*.25*k
    d.viga(x+.281*sin(a),5.263,z+.281*cos(a),x+1.376*sin(a),4.652,z+1.376*cos(a),.036,tapa===rosa?0xff8058:sol)
   }
  }else{
   for(const s of [-1,1])for(let j=0;j<9;j++){
    const p=i=>[x+.706*s,4.571+.689*sin(i*PI/9),z+.789*cos(i*PI/9)]
    d.viga(...p(j),...p(j+1),.096,s>0?melon:mora)
    if(d.detalle&&s>0)d.viga(x-.672,p(j)[1],p(j)[2],x+.662,p(j)[1],p(j)[2],.145,j<4?mora:sol)
   }
  }
 }
 torre(-3.995,.622,1.205,melon)
 torre(-3.995,-1.488,2.114,rosa)
 torre(.543,.619,1.856,rosa)
 torre(.543,-1.488,2.114,0)
 torre(2.401,-.655,2.136,0)
 // Paneles marfil, ojos de buey y pasarelas.
 for(const [x,z,h] of [[-.14,1.408,3.729],[1.183,1.408,3.729],
   [-4.009,1.436,3.212],[.543,-2.264,3.363],[-3.988,-2.264,3.341]]){
  c(x,h,z,x<-.19||z<0?1.346:.593,.753,.093,cal)
  d.viga(x,h,z-.091,x,h,z+.091,.125,humo)
 }
 c(.543,2.976,1.409,1.336,.663,.107,cal)
 d.viga(.225,2.977,1.429,.225,2.977,1.492,.389,crema)
 d.viga(.225,2.977,1.493,.225,2.977,1.593,.321,0x657483)
 c(-1.722,2.358,-1.49,3.482,.132,1.453,crema)
 c(-1.722,3.534,-.764,3.191,.811,.127,cal)
 c(-1.722,3.534,-2.216,3.191,.811,.127,cal)
 c(-3.99,1.998,-.443,1.574,.147,.672,gris)
 c(.544,1.977,-.443,1.574,.147,.672,gris)
 c(1.477,2.024,-.33,.462,.149,.948,gris)
 c(3.419,2.074,.217,1.069,.129,1.104,gris)
 c(3.521,2.568,-.313,.963,.819,.101,mar)
 d.tronco(3.809,2.578,-.316,.065,.065,1.018,sol)
 d.tronco(4.056,1.519,1.342,.077,.077,2.986,azul)
 for(const x of [2.16,2.67])d.tronco(x,.898,.889,.072,.072,1.797,azul)
 if(!d.detalle)return
 for(const [x,z,y] of [[.533,.619,1.856],[2.401,-.655,2.135],[-3.995,.619,1.205]]){
  for(let j=0;j<=4;j++){
   const u=x-.568+j*.284
   d.tronco(u,3.557,z+.727,.043,.043,.974,cal)
  }
  c(x,4.025,z+.727,1.452,.129,.092,crema)
  if(x>2)for(let j=0;j<5;j++)c(x+.72,y+.102+j*.141,z-.253,.106,.142,.569,mar)
 }
 for(let j=0;j<=5;j++){
  const y=.387+j*.159,z=-.281-j*.307
  c(-5.18,y,z,.873,.126,.331,j%2?verde:hoja)
  for(const s of [-1,1])d.tronco(-5.18+s*.428,(y+.434)*.5,z,.035,.035,y+.609,mar)
 }
 for(const s of [-1,1])d.viga(-5.18+s*.428,1.094,-.27,-5.18+s*.428,1.887,-1.809,.046,mar)
 for(const x of [-4.723,-3.254]){
  c(x,1.632,-.443,.083,.479,.766,sol)
  d.viga(x,1.638,-.349,x,1.638,-2.223,.049,sol)
 }
}

function trepador(d){
 // Malla trenzada de dos mástiles. Cada línea de nudos se estrecha
 // hacia el collar superior y se vuelve a abrir en la base.
 const centro=10.084
 for(const s of [-1,1]){
  const x=centro+s*2.495
  d.tronco(x,2.473,0,.102,.102,4.976,sol)
  for(const y of [.336,2.904,4.648])d.tronco(x,y,0,.129,.129,.111,gris)
  const nudo=(k,i)=>{
   const a=(k-1.5)*PI/3
   const t=i/6,r=.339+3.019*(1-t)**1.46
   return [x+r*sin(a)*s,.292+4.359*t,r*cos(a)]
  }
  for(let k=0;k<6;k++){
   const n=d.detalle?6:3
   for(let i=0;i<n;i++){
    const p=nudo(k,i*6/n),q=nudo(k,(i+1)*6/n)
    d.viga(...p,...q,.023,red)
    if(!d.detalle)continue
    if(i>0)d.viga(...p,...nudo(k+1,i),.014,red)
    if(k%2===0&&i<5)d.viga(...p,...nudo(k+1,i+1),.016,red)
    d.tronco(p[0],p[1],p[2],.039,.039,.074,plata)
   }
  }
 }
 // Puente de cuerdas y dos aros de paso.
 for(const s of [-1,1]){
  for(let j=0;j<=2;j++)d.viga(centro-2.475,1.906+j*.454,s*.804,centro+2.475,1.906+j*.454,s*.804,.024,red)
  if(d.detalle)for(let j=0;j<=11;j++){
   const x=centro-2.5+j*.454
   d.viga(x,1.906,s*.804,x,2.816,s*.804,.017,red)
   if(s>0)d.viga(x,1.906,-.804,x,1.906,.804,.024,red)
  }
 }
 for(const delta of [-2.494,2.494])for(let j=0;j<8;j++){
  const a=j*PI/4,b=a+PI/4
  d.viga(centro+delta,2.505+.961*sin(a),.961*cos(a),
   centro+delta,2.505+.961*sin(b),.961*cos(b),.042,azul)
 }
}
function pista(d){
 const c=(x,y,z,w,h,l,t)=>d.caja(x,y,z,w,h,l,0,t)
 d.orientar(X,Z,A)
 c(4.189,-.037,0,23.8,.454,15.65,0x5d853c)
 c(-.312,.194,0,12.91,.071,11.702,humo)
 for(let i=0;i<3;i++){
  const x=8.054+i*2.227,z=0
  d.tronco(x,.208+i*.009,z,3.997,3.997,.063,humo)
 }
 for(const [x,z,t] of [[6.511,2.547,sol],[10.273,2.912,rosa],[11.172,-1.692,sol],
  [8.226,-2.243,rosa],[14.165,.905,rosa],[13.614,2.573,sol]]){
  d.tronco(x,.27,z,.371,.371,.024,t)
 }
 castillo(d,c)
 trepador(d)
 // Cerca de malla azul del lado de la 56, abierta en el eje peatonal.
 for(const s of [-1,1]){
  for(let i=0;i<=7;i++){
   const x=4.2+s*(1.329+1.513*i)
   d.tronco(x,.602,7.685,.045,.045,1.073,azul)
   if(i===7)continue
   c(x+s*.756,.947,7.685,1.522,.032,.031,azul)
   c(x+s*.756,.238,7.685,1.522,.032,.031,azul)
   d.verja(x+s*.756,.602,7.685,1.508,.727,.021,0x254652,0)
   if(d.detalle)c(x+s*.756,.537,7.685,1.522,.021,.021,0x254652)
  }
 }
 c(4.2,.091,8.495,2.631,.269,1.467,arena)
 d.orientar()
}
function camara(vista,nombre,u,v,h,s,t,inclinacion,campo){
 const [x,z]=punto(u,v),[a,b]=punto(s,t)
 return {vista,nombre,origen:[X,Z],ojo:[x,h,z],rumbo:atan2(a-x,z-b),inclinacion,campo}
}
const [x,z]=punto(1.839,14.638),[u,v]=punto(.506,.232)
export const rioBosques=[{
 id:'riomar-juegos-bosques',n:'Juegos de Bosques del Norte',dir:'Calle 94 y carrera 56 · Altos de Riomar',
 x,z,a:atan2(u-x,z-v),radio:112,elevacion:-.066,
 tipoJuego:'juegos',pisosJuego:0,alturaJuego:5.42,ocultar:[[X,Z]],dibujar:pista,
 edificio:{x:X,z:Z,h:5.42,ancho:18.07,encuadre:.454,nombre:'Juegos de Bosques del Norte'},
 perspectivas:[
  camara('tubos','Castillo y toboganes',-2.921,10.591,1.723,.583,1.723,-.111,50),
  camara('lazos','Puente de cuerdas',17.006,9.886,1.814,7.589,0,-.022,51),
  camara('juegos','Plaza infantil',5.981,18.892,11.592,3.729,.279,.461,48)
 ],
 alcance:'Juego infantil en el centro del anillo. Tubos, trepador y malla contrastados en fotos. Escala, ejes y límites del caucho aproximados.',
 fuente:'https://pbs.twimg.com/media/FNfQ2LfXMAM3Glf.jpg'
}]

// El anillo de caucho figura como edificio en la capa de huellas. Se
// conserva en el inventario, pero no genera un muro alrededor del parque.
export function lotesConEdificios(k,lotes){
 return k===-10007?lotes.filter(b=>b.osm!==682902319):lotes
}
