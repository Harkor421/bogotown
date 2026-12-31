// IASD Peniel del Norte, Villa Santos. Geometría propia a partir de
// la galería de la Asociación del Atlántico y del contorno de
// © colaboradores de OpenStreetMap. Alcance en norte/villaPeniel.md.
const {cos,sin,atan2,hypot,PI}=Math
const X=-3802.5,Z=-1470.1,A=1.094043,nivel=.622
const salon=[[-9.451,9.158],[3.247,8.902],[9.66,-.037],[9.451,-9.158],[-9.866,-8.86]]
const cal=0xf4f3ed,perla=0xe0dfdb,marfil=0xece2ce,acero=0x373235,
 madera=0x844322,plata=0xb7b9b8,otono=0xca955a,verde=0x20514c,
 dorado=0xb7aa86,negro=0x1b2023,suelo=0xd9d6cd
const mundo=(x,z)=>[X+cos(A)*x+sin(A)*z,Z-sin(A)*x+cos(A)*z]
function vista(x,y,z,a,b,c){
 const [u,v]=mundo(x,z)
 return {origen:[X,Z],ojo:[u,y+nivel,v],rumbo:atan2(sin(a-A),cos(a-A)),inclinacion:b,campo:c}
}
function solera(d,p,y,h,t,nombre){
 d.superficie(0,nivel+y,0,nombre,T=>{
  const s=new T.Shape()
  for(const [i,[x,z]] of p.entries())s[i?'lineTo':'moveTo'](x,-z)
  s.closePath()
  const geometria=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false})
  geometria.rotateX(-PI/2)
  if(nombre==='Tarima'||nombre==='Planta de Peniel'){
   // El brillo se atenúa fuera del vano izquierdo que mira a la tarima.
   return {geometria,terrazo:true,vanosEsquina:[[19.32,18.18],[-6.75,.23,-5.7,2.74],[-20,0,-19,0]]}
  }
  return {geometria}
 },t)
}
function silla(d,x,y,z,a){
 d.planta('peniel-silla',x,y+nivel,z,a,1,b=>{
  b(0,.453,0,.493,.083,.459,verde)
  b(0,.697,.214,.489,.414,.082,verde)
  if(!d.detalle)return
  for(const s of [-.195,.195]){
   for(const t of [-.177,.183])b(s,.213,t,.028,.416,.035,dorado)
   b(s,.384,0,.029,.031,.429,dorado)
   b(s,.616,.263,.026,.452,.022,dorado)
  }
  b(0,.835,.263,.388,.026,.022,dorado)
  b(0,.746,.259,.112,.036,.014,madera)
 })
}
function gradas(d,b){
 // Dos alas a 45 grados. Los asientos miran a la tarima.
 for(const lado of [-1,1]){
  const a=lado*PI/4
  for(let k=0;k<6;k++){
   const z=-2.63+.89*k
   for(let i=0;i<4;i++)silla(d,lado*(1.134+i*.524),.075,z,0)
  }
  for(let k=0;k<5;k++){
   for(let i=0;i<[4,6,7,7,7][k];i++)
    silla(d,lado*(3.517+.371*i),.075,-2.283+1.267*k-.371*i,a)
  }
  for(let k=0;k<2;k++){
   for(let i=0;i<6;i++)
    silla(d,lado*(3.59+.371*i+k*.642),3.052+k*.194,3.748-.371*i+k*.642,a)
   for(let i=0;i<4;i++)silla(d,lado*(1.16+i*.524),3.052+k*.194,3.862+.907*k,0)
  }
  for(let i=0;i<4;i++)silla(d,lado*(.268+.524*i),.303,-6.174,PI)
 }
 for(const s of [-1,1]){
  b(2.081*s,.035,-.302,2.382,.08,5.859,0xe6e1d8)
  solera(d,[[3.272,-2.504],[4.708,-3.94],[6.231,-2.417],[6.231,.606],[3.861,2.976],[3.272,2.625]].map(([x,z])=>[s*x,z]),0,.075,0xe6e1d8,'Platea lateral')
  b(2.046*s,3.145,4.791,2.464,.186,.955,perla)
  b(5.161*s,3.145,3.448,3.041,.186,.955,perla,s*PI/4)
 }
 for(let j=0;j<23;j++)b(0,.006,-3.068+.33*j,1.43,.013,.061,0xa6a394)
}

function atril(d,b){
 // Doble peldaño de terrazo y atril de madera. El panel es liso.
 const tarima=(ancho,z,f)=>[[-ancho,-8.062],[-ancho,z-f],[-ancho+f,z],[ancho-f,z],[ancho,z-f],[ancho,-8.062]]
 solera(d,tarima(4.875,-3.82,1.26),0,.15,perla,'Peldaño')
 solera(d,tarima(4.585,-4.148,1.17),.15,.15,marfil,'Tarima')
 b(0,.854,-4.799,.503,1.108,.399,madera)
 b(0,.897,-4.591,.466,.97,.025,0xcbd3d0)
 b(0,1.41,-4.799,.571,.03,.424,0x733617)
 for(const s of [-1,1]){
  b(1.72*s,.17,-3.633,.418,.332,.317,negro,-s*.134)
  b(1.71*s,.066,-3.44,.448,.131,.13,acero,-s*.134)
  b(2.827*s,3.337,-6.64,.478,6.074,.504,cal)
  b(2.827*s,.604,-6.64,.599,.609,.628,perla)
  for(const y of [.323,.879,.944,5.56,5.657])b(2.827*s,y,-6.64,.646,.061,.667,cal)
  d.perfiles(2.827*s,3.256,-6.376,.327,4.546,.034,5,false,perla)
 }
 b(0,3.336,-7.633,5.277,6.07,.274,cal)
 b(0,1.264,-7.463,5.143,1.926,.104,0x936f4f,0,'lajas')
 for(const s of [-1,1]){
  b(2.196*s,2.466,-7.463,.754,.48,.104,0x936f4f,0,'lajas')
  b(2.196*s,2.761,-7.463,.762,.087,.187,perla)
  b(1.81*s,2.513,-7.463,.069,.509,.175,cal)
 }
 b(0,.514,-6.997,5.187,.427,.618,cal)
 for(let k=0;k<4;k++)for(let j=k;j<10-k;j++){
  const x=(j-4.5)*.38+.132*sin(j+3*k)
  d.redondo(x,nivel+.829+.288*k,-6.97-k*.053,.3,.178,.249,
   [0x916b49,0xb99675,0xccaf83,0x9d815c][(j+k)%4],j*.7)
 }
 for(const s of [-1,1]){
  d.mata(2.009*s,nivel+.719,-6.945,.92,s,0x3b692a)
  d.mata(.528*s,nivel+1.615,-7.087,.55,s,0x4d762a)
 }
 for(let j=0;j<17;j++)d.mata(-2.424+j*.303,nivel+.72,-6.752,.237,j,0x779332)
 b(0,3.421,-6.958,2.428,1.424,.046,negro)
 b(0,3.423,-6.929,2.375,1.365,.02,perla)
}

function galeria(d,b){
 const tramos=[[-5.5,-3.52],[-5.5,.62],[-2.95,3.17],[2.95,3.17],[5.5,.62],[5.5,-3.52]]
 const planta=[...tramos,[9.419,-3.52],[9.423,-.161],[3.102,8.67],[-9.237,8.924],[-9.543,-3.52]]
 solera(d,planta,2.841,.211,cal,'Galería')
 for(let i=1;i<tramos.length;i++){
  const [x,z]=tramos[i-1],[u,v]=tramos[i]
  const w=hypot(u-x,v-z),a=atan2(z-v,u-x),n=Math.round(w/.176)
  const tramo=(t,y,l,h,f,c)=>b(x+t*cos(a),y,z-t*sin(a),l,h,f,c,a)
  tramo(w/2,2.778,w+.079,.287,.21,cal)
  tramo(w/2,2.955,w+.073,.044,.238,perla)
  tramo(w/2,3.958,w+.054,.036,.063,madera)
  if(!d.detalle)continue
  tramo(w/2,3.126,w,.019,.019,negro)
  for(let j=0;j<=n;j++){
   const k=j*w/n
   if(j===n&&i<5)continue
   tramo(k,3.498,.014,.892,.014,negro)
   if(j%6===2){
    for(const s of [-1,1]){
     // Rombos y remates curvos en la reja de la galería.
     const p=(t,y)=>[x+(k+t*s)*cos(a),nivel+y,z-(k+t*s)*sin(a)]
     const forma=[[.056,3.769],[.058,3.84],[0,3.738],[.08,3.576],[0,3.31]]
     for(let l=1;l<forma.length;l++)d.viga(...p(...forma[l-1]),...p(...forma[l]),.008,negro)
    }
   }
  }
 }
 b(0,3.026,3.031,1.122,.673,.066,negro)
 b(0,3.027,2.988,1.057,.603,.026,0xb3bfd4)
 for(const s of [-1,1]){
  b(3.217*s,1.32,5.597,3.569,2.643,.184,cal)
  b(3.217*s,2.71,5.597,3.591,.218,.322,perla)
  d.redondo(2.632*s,nivel+2.095,5.442,.235,.235,.049,plata)
  d.redondo(2.632*s,nivel+2.095,5.39,.064,.064,.04,perla)
  b(1.425*s,1.35,5.577,.076,2.7,.099,acero)
  b(1.036*s,1.347,5.614,.747,2.674,.019,0xc1b29e)
  b(.71*s,1.179,5.548,.019,.552,.027,plata)
  b(6.12*s,1.313,2.65,.17,2.647,2.036,cal,s*PI/4)
  b(7.527*s,1.319,-.451,.176,2.64,3.386,cal)
  b(7.414*s,1.255,-.401,.092,2.322,2.621,acero)
  b(7.353*s,1.292,-.401,.044,2.163,2.52,0xb69d88)
  for(const z of [-1.1,-.32,.394])b(7.324*s,1.256,z,.057,2.264,.041,acero)
 }
}

function templo(d){
 d.orientar(X,Z,A)
 const b=(x,y,z,w,h,f,c,a=0,t)=>d.caja(x,y+nivel,z,w,h,f,a,c,t)
 solera(d,salon,-1.451,1.451,suelo,'Planta de Peniel')
 solera(d,salon,6.378,.244,perla,'Azotea')
 for(let i=0;i<5;i++){
  const [x,z]=salon[i],[u,v]=salon[(i+1)%5]
  const a=atan2(z-v,u-x),w=hypot(u-x,v-z)
  const lado=(r,y,t,l,h,f,c)=>b(x+r*cos(a)+t*sin(a),y,z-r*sin(a)+t*cos(a),l,h,f,c,a)
  lado(.5*w,3.196,-.113,w,6.413,.22,cal)
  lado(.5*w,3.052,.043,w,.168,.184,perla)
  lado(.5*w,6.632,-.016,w,.265,.257,cal)
  if(i===3)continue
  const vanos=[[1.881,4.665,9.285,11.23],[2.239,5.003,7.72],[1.837,5.574,7.917],[],[2.651,5.272,10.316,14.576]][i]
  for(const r of vanos){
   for(const t of [-.237,.009]){
    lado(r,1.511,t,1.171,2.591,.033,acero)
    const e=t<0?-1:1
    lado(r,1.52,t+e*.024,1.062,2.476,.027,0xe5d2ab)
    lado(r,2.564,t+e*.04,1.058,.367,.018,otono)
    if(!d.detalle)continue
    for(const j of [-.317,0,.317])lado(r+j,1.502,t+e*.056,.021,2.521,.021,negro)
    for(const h of [.473,1.68,2.368])lado(r,h,t+e*.057,1.111,.034,.022,negro)
   }
   lado(r,4.724,.014,1.067,1.682,.046,acero)
   lado(r,4.735,.045,.954,1.543,.024,0xc2b391)
   lado(r,4.733,-.237,1.009,1.603,.035,0xecdfc8)
  }
 }
 b(-2.195,1.413,9.066,2.815,2.814,.193,acero,.02)
 for(const s of [-1,1]){
  b(-2.195+.637*s,1.355,9.178,1.183,2.611,.067,0x68787b,.02)
  b(-2.195+.134*s,1.187,9.248,.034,.66,.055,plata)
 }
 b(-2.152,2.866,9.619,3.571,.152,1.19,cal,.02)
 b(-2.16,-.212,9.508,3.288,.369,.86,suelo,.02)
 if(d.detalle){
  galeria(d,b)
  gradas(d,b)
  atril(d,b)
 }
 d.orientar()
}
const [x,z]=mundo(-1.43,14.932),[u,v]=mundo(-1.902,9.052)
export const villaPeniel=[{
 id:'villa-peniel',n:'Iglesia Peniel del Norte',dir:'Calle 103 #50-97 · Villa Santos',
 fuente:'https://penieldelnorte.asoatlantico.org.co/es/14627/el-atlantico-colombiano-a-una-voz-proclama-lanzatured/',
 alcance:'Tarima, galería y salón según las fotografías de la iglesia. Puerta exterior, altura y orientación de la nave aproximadas.',
 x,z,a:atan2(u-x,z-v),elevacion:-.146,ocultar:[[X,Z]],radio:101,alturaJuego:7.3865,pisosJuego:2,
 perspectivas:[
  {vista:'tarima',nombre:'El atril desde el pasillo',...vista(.096,1.7,.028,.03463,.21895,46.69)},
  {vista:'galeria',nombre:'Asientos y balcón',...vista(2.65,1.9,-4.72,3.795,.091,38.6)},
  {vista:'lateral',nombre:'Tribuna desde el costado',...vista(-5.02,1.72,.855,.874,.093,53)}
 ],
 dibujar:templo
}]
