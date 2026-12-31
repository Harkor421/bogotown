// El edificio de la curva entre la 49D y la 98A sustituye las piezas
// anteriores del lote. Ver norte/villaGaia.md para la proyección, la
// distinción con Torre de Gala y los detalles tomados del proyecto.
const {sin,cos,atan2,hypot}=Math
const X=-3346.4,Z=-997.45,A=-2.81,C=cos(A),S=sin(A)
const punto=(u,v)=>[X+u*C+v*S,Z-u*S+v*C]
const ocultar=[[-3357.4,-1000.3],[-3345,-1001],[-3333.9,-1008.9],[-3357.8,-987.6]]
const arena=0xe5ded0,crema=0xece7dd,marfil=0xf3f0e9,blanco=0xf0f2ee,
 piedra=0xb1a598,tierra=0x946d57,cafe=0x674c40,metal=0xa9b5bf,
 cristal=0x73919e,vidrio=0x475964,sombra=0x2e3e49,verde=0x486954
const inicio=5.86,paso=3.09,H=inicio+8*paso
// Tramos del frente de los pisos altos de izquierda a derecha.
// Los dos tramos de retorno cierran las terrazas de la derecha.
const curva=[[-13.36,12.24],[-9.82,11.13],[-8.36,10.78],[-4.22,10],
 [.29,9.64],[3.8,9.68],[7.44,9.96],[10.63,10.52],[16.02,11.83]]
const base=[[-17.83,-12.36],[-17.83,12.46],[-10.38,10.64],[-2.14,9.74],
 [6.14,9.91],[16.63,11.69],[16.63,-12.36]]
const solidos=[base.flatMap(p=>punto(...p))]
function tramo(d,[x,z],[u,v]){
 const a=atan2(z-v,u-x),c=cos(a),s=sin(a),w=hypot(x-u,z-v)
 const m=(x+u)/2,n=(z+v)/2
 function b(t,y,r,an,h,p,col,baranda=false){
  const i=m+t*c+r*s,j=n-t*s+r*c
  if(baranda)d.cristalClaro(i,y,j,an,h,p,col,a)
  else d.caja(i,y,j,an,h,p,a,col)
 }
 function linea(t,y,T,Y,r,g,col){
  d.viga(m+t*c+r*s,y,n-t*s+r*c,m+T*c+r*s,Y,n-T*s+r*c,g,col)
 }
 return {b,linea,w}
}
function podio(d,c){
 c(-.6,2.17,-2.88,34.46,7.38,18.96,piedra)
 for(let j=1;j<=4;j++){
  const {b,linea,w}=tramo(d,base[j],base[j+1])
  b(0,2.17,-3.26,w+.09,7.38,6.45,j===3?cafe:0x725747)
  b(0,5.76,.065,w+.17,.29,.63,marfil)
  // Portón, muro vegetal y paños en la versión del arquitecto.
  if(j===3){
   b(-.64,1.41,.066,4.51,4.13,.164,vidrio)
   b(2.85,2.28,.103,2.39,5.77,.35,verde)
   b(-.63,3.68,.847,5.25,.267,2.03,arena)
   for(let k=0;k<3;k++)b(-.63,-.91-.109*k,.539+k*.55,4.84+k*.28,.95,.66,0xcebeab)
   if(d.detalle){
    for(let k=-2;k<=2;k++)b(-.64+k*1.094,1.43,.166,.059,4.19,.078,metal)
    for(let k=0;k<18;k++)b(2.85+sin(k*4.61)*.74,.02+.288*k,.332,.661,.813,.144,k%2?0x607747:0x426249)
   }
  }else{
   if(j===4)b(.37,1.156,.049,w-1.54,3.54,.113,0x594a43)
   if(d.detalle){
    for(let k=0;k<29;k++)b(0,-.47+.21*k,.129,w,.048,.047,0x886954)
    // Curvas de color arena sobre las lamas horizontales del anteproyecto.
    for(let a=0;a<3;a++){
     const y=t=>1.02+a*1.32+.794*sin(t*.73+a*2.27+j)
     for(let k=0;k<16;k++){
      const u=(k/16-.5)*w,v=u+w/16
      linea(u,y(u),v,y(v),.209,.065,0xd6bd95)
     }
    }
   }
  }
 }
}
function paño(d,L,R,tipo){
 const {b,w}=tramo(d,L,R),h=H-inicio
 if(tipo==='banda'){
  // En la foto de la obra terminada el paño es beige y tiene
  // dos pequeños huecos por piso. El jardín pertenece al render.
  b(0,(H+inicio)*.5,-1.98,w+.045,h,5.126,0xc0a687)
  b(0,H+.421,-1.704,w+.112,.881,4.98,0xbca891)
  for(let i=0;i<8;i++){
   const y=inicio+paso*i+2.037
   for(const s of [-1,1]){
    b(s*.187,y,.627,.279,.447,.123,sombra)
    if(d.detalle)b(s*.187,y-.231,.69,.328,.056,.151,piedra)
   }
  }
  return
 }
 const terraza=tipo==='balcon'
 if(R===curva[8]){
  // El muro del último balcón llega al quiebre sin atravesar el retorno.
  b(0,(H+inicio)*.5,-1.554,w+.068,h,1.408,0x9a9188)
 }else b(0,(H+inicio)/2,-(terraza?3.36:2.52),w+.072,h,5.02,terraza?0xa38d7d:0xcbac8e)
 b(0,H+.432,-1.703,w+.096,.896,5.04,0xb29a83)
 b(0,H+.907,-1.703,w+.157,.083,5.094,crema)
 for(let j=0;j<8;j++){
  const y=inicio+j*paso
  const an=w-(terraza ? .692 : .981),z=terraza?-.805:.048
  b(.012,y+1.503,z,an,terraza?2.492:1.754,.093,j%4===1?vidrio:sombra)
  if(terraza){
   b(0,y,-.017,w+.094,.242,2.02,marfil)
   b(0,y+.431,.856,w+.043,.808,.165,0xf1f0e8)
   b(-w*.5+.113,y+1.513,.057,.219,paso,1.91,crema)
   b(0,y+.927,.883,w-.135,.368,.059,cristal,true)
   b(0,y+1.109,.889,w-.052,.062,.076,metal)
  }
  if(!d.detalle)continue
  if(terraza){
   for(let i=1;i<4;i++)b((i/4-.5)*w,y+.631,.919,.045,1.048,.051,metal)
   b(0,y-.116,-.063,w-.26,.044,1.713,tierra)
  }else b(0,y+.612,.111,an+.246,.097,.23,crema)
  for(let i=-1;i<=1;i++)b(i*an*.451,y+1.5,z+.064,.051,terraza?2.52:1.767,.062,metal)
  if(!terraza)b(.012,y+1.505,z+.076,.052,1.772,.06,metal)
 }
}
// El patio de Sunset View permite distinguir un testero plano con
// grupos de huecos. Se abre hacia atrás, dentro del contorno del podio.
function lateral98A(d){
 const {b,w}=tramo(d,[-17.553,-11.471],[-13.331,10.42])
 b(0,(H+inicio)*.5,-2.278,w+.028,H-inicio,4.585,0xcbb49d)
 b(0,H+.427,-2.047,w+.128,.94,4.496,0xb19c86)
 b(0,H+.929,-2.047,w+.14,.091,4.52,0xe9e3da)
 for(let i=0;i<8;i++){
  const y=inicio+paso*i
  for(const u of [-8.328,-4.52,-.739,2.961,7.268]){
   const a=u>6?2.83:2.377
   b(u,y+1.608,.068,a,1.51,.134,vidrio)
   if(!d.detalle)continue
   b(u,y+.814,.076,a+.184,.089,.214,crema)
   for(const k of [-1,1])b(u+k*a*.176,y+1.608,.161,.049,1.51,.046,marfil)
  }
 }
}
function laterales(d,c){
 lateral98A(d)
 // En la foto aparecen dos pilas de balcones al doblar la esquina.
 paño(d,[15.92,9.84],[15.92,4.65],'balcon')
 paño(d,[15.92,4.65],[15.92,.11],'balcon')
 c(15.93,(H+inicio)*.5,10.84,.42,H-inicio,2.29,crema)
 c(15.37,(H+inicio)*.5,-5.5,1.168,H-inicio,11.32,blanco)
 c(1.052,(H+inicio)*.5,-11.44,28.73,H-inicio,1.363,arena)
 for(let i=0;i<8;i++){
  const y=inicio+i*paso
  for(let j=0;j<6;j++)c(-10.8+j*4.75,y+1.614,-12.16,3.148,1.719,.102,vidrio)
  for(let j=0;j<4;j++){
   if(j<2)c(16.003,y+1.54,-3.13-j*4.05,.111,1.735,2.162,vidrio)
  }
  if(d.detalle){
   c(1.042,y,-12.173,28.67,.129,.207,crema)
  }
 }
}
function cubierta(d,c){
 // Distribución aproximada a partir de las láminas del proyecto.
 c(1.301,H-.099,-1.125,29.793,.397,22.312,crema)
 c(1.344,H+.159,-1.298,28.821,.164,21.159,0xb88c6f)
 c(.623,H+1.62,-3.065,14.921,3.167,8.658,blanco)
 c(.711,H+3.322,-3.068,16.276,.306,9.751,marfil)
 c(.641,H+1.571,1.331,10.599,2.536,.172,vidrio)
 c(.61,H+1.047,1.458,14.908,1.697,.171,0xb8a088)
 for(const x of [-5.436,-4.548,1.936,5.91])c(x,H+2.027,1.588,.362,2.598,.634,arena)
 c(.361,H+.308,5.263,10.81,.166,4.473,0x62afba)
 d.losa(.361,H+.398,5.263,10.78,4.449,(g,w,h)=>{
  g.fillStyle='#54adb9';g.fillRect(0,0,w,h)
  g.fillStyle='#ffffff24'
  for(let i=0;i<w;i+=49)g.fillRect(i,0,2,h)
  for(let i=0;i<h;i+=42)g.fillRect(0,i,w,2)
 },true)
 if(!d.detalle)return
 for(const s of [-1,1]){
  c(.361+s*5.526,H+.326,5.263,.279,.231,4.899,arena)
  c(.361,H+.326,5.263+s*2.346,10.823,.231,.227,arena)
  c(1.306,H+.623,-1.213+s*10.945,29.566,.981,.113,arena)
  c(1.296+s*14.714,H+.627,-1.123,.123,.98,21.867,arena)
 }
 for(let i=0;i<5;i++)c(-4.185+i*2.38,H+1.559,1.454,.091,2.621,.085,metal)
}
function dibujar(d){
 d.orientar(X,Z,A)
 const c=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
 podio(d,c)
 c(.815,(H+inicio)*.5,-2.009,28.078,H-inicio,18.49,crema)
 for(const [j,t] of ['balcon','banda','balcon','balcon','vano','balcon','vano','balcon'].entries())
  paño(d,curva[j],curva[j+1],t)
 laterales(d,c)
 cubierta(d,c)
 d.orientar()
}
const [x,z]=punto(3.7,23.82),[a,b]=punto(1.345,10.05)
const [u,v]=punto(32.86,39.31),[m,n]=punto(5.697,10.21)
const [r,s]=punto(9.86,14.56),[g,h]=punto(.361,5.263)
export const villaGaia=[{
 id:'villa-torre-gaia',n:'Torre de Gaia',dir:'Carrera 49D #98A-09 · Villa Santos',
 x,z,a:atan2(a-x,z-b),elevacion:-.228,radio:141,
 fuente:'https://www.jberingenieria.com/web/media/attachments/2024/05/27/portafolio-cyb-arquitectos-abril-2024_web2.pdf#page=14',
 alcance:'Pisos altos vistos desde Sunset View y la pista. Entrada, planta y cubierta estimadas con imágenes del proyecto.',
 alturaJuego:H+3.475,pisosJuego:10,alto:H+3.475,ocultar,solidos,dibujar,
 edificio:{x:X,z:Z,h:H+3.475,ancho:34.46,nombre:'Torre de Gaia',encuadre:.58},
 perspectivas:[{vista:'curva',nombre:'Balcones en la curva de la 49D',origen:[X,Z],
  ojo:[u,20.31,v],rumbo:atan2(m-u,v-n),inclinacion:.032,campo:53},
 {vista:'azotea',nombre:'Piscina según el proyecto',origen:[X,Z],ojo:[r,H+8.85,s],
  rumbo:atan2(g-r,s-h),inclinacion:atan2(8.452,hypot(g-r,s-h)),campo:56}]
}]
