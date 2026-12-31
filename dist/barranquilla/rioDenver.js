// Carrera 52C #92-50. Las vistas de interior siguen el anuncio de
// hospedaje. Falta fotografiar la fachada. Véase rioDenver.md.
import {destinoPlanta} from './plantasNorte.js'

const X=-2505.2,Z=-1327.7,A=Math.atan2(-1,14.6),C=Math.cos(A),S=Math.sin(A)
const p=[[2.3,14.1],[15.9,15.1],[16.3,8.8],[20.7,9.1],[22.2,-12.4],[12.7,-13],[12.4,-8.5],[8.1,-8.8],[8.5,-13.4],[7.2,-13.5],[7.3,-14.6],[-6.2,-15.5],[-6.5,-11.7],[-11,-12],[-10.7,-16.2],[-20.1,-16.8],[-21.6,4.8],[-20.1,5],[-19.8,1.3],[-15,1.7],[-15.2,4.6],[-14.3,4.7],[-14.5,7.7],[-20.8,7.2],[-21.3,13.9],[-6.7,14.9],[-6.1,6.2],[-4,6.4],[-3.2,-4.3],[2.4,-3.9],[1.6,7.7],[2.8,7.8]]
const punto=(u,v)=>[X+C*u+S*v,Z-S*u+C*v]
const blanco=0xf6f3ed,crema=0xe8dcca,cal=0xe0dacf,tela=0xd6c8b3,vidrio=0x72868a,
 gris=0x989996,piso=0xe7dcbc,fondo=0x52555c,metal=0x99999f,negro=0x232524,
 cedro=0x8c5537,roble=0xb08a5c,caoba=0x793717,bronce=0xb38c42,hoja=0x53714e

function vivienda(d){
 // Ejes medidos desde la pared lisa del salón y el centro del pasillo.
 // Cota del piso tercero. No se infieren los otros 36 apartamentos.
 const h=6.41
 const c=(x,y,z,w,g,l,t=blanco,a=0)=>d.caja(x+4,y+h,z,w,g,l,a,t)
 const f=(x,y,z,w,g,l,t,a=0)=>d.cojin(x+4,y+h,z,w*.5,g*.5,l*.5,t,a)
 const r=(x,y,z,b,g,t)=>d.tronco(x+4,y+h,z,b,b,g,t)
 const v=(x,y,z,u,b,l,w,t)=>d.viga(x+4,y+h,z,u+4,b+h,l,w,t)
 const pared=(x,z,w,l,t)=>{
  c(x,1.351,z,w,2.709,l,t)
  c(x,.057,z,w+.025,.12,l+.025,0xbdb6a4)
 }
 c(5,-.069,0,10.11,.132,7.3,piso)
 c(5,2.744,0,10.11,.136,7.3,blanco)
 pared(0,0,.117,7.304,gris)
 pared(5,-3.6,10,.108,fondo)
 pared(.175,3.6,.345,.111,gris)
 pared(5.693,3.6,8.668,.111,0xbaab9b)
 pared(10,0,.121,7.296,gris)
 pared(3.728,-2.057,.107,3.134,gris)
 pared(3.727,1.134,.107,1.187,gris)
 pared(6.838,2.053,.126,3.05,gris)
 pared(6.838,-1.911,.126,3.377,gris)
 pared(5.29,.536,3.216,.102,gris)
 pared(4.19,-.539,1,.104,gris)
 pared(6.171,-.539,1.318,.104,gris)
 pared(8.424,-.27,3.16,.105,gris)
 // Madera, zócalos y tapete de círculos del recibidor.
 c(.877,2.486,3.598,1.168,.457,.134,gris)
 for(const x of [.337,1.384])c(x,1.141,3.595,.103,2.299,.181,cedro)
 c(.837,2.254,3.598,1.139,.09,.199,cedro)
 c(.399,1.102,3.98,.068,2.194,.951,caoba,.114)
 c(.432,1.108,4.135,.042,2.001,.661,cedro,.114)
 for(const y of [.521,1.536])c(.48,y,4.039,.023,.863,.656,caoba,.114)
 c(.912,.014,3.343,.887,.026,.437,0x464442)
 for(let i=0;i<5;i++)for(let j=0;j<2;j++)
  r(.552+.178*i,.032,3.243+.174*j,.082,.014,(i+j)%2?bronce:crema)
 // Tramo del recibidor que se distingue por la hoja abierta.
 c(.856,-.092,4.441,2.527,.141,1.869,piso)
 for(const x of [-.353,2.059])c(x,1.298,4.449,.141,2.711,1.832,gris)
 c(.856,2.691,4.442,2.527,.138,1.865,gris)
 for(const [x,z] of [[1.674,1.926],[1.88,-1.411],[5.137,.021],[5.902,2.147],[8.121,-1.822],[8.231,1.512]])
  r(x,2.661,z,.115,.041,0xfff9d6)

 if(!d.detalle)return
 // Comedor y salón en un mismo eje, con el espejo junto a la cocina.
 c(1.722,.798,1.782,1.116,.09,1.817,blanco)
 for(const e of [-1,1])for(const l of [-1,1])
  c(1.722+.436*e,.387,1.783+.704*l,.104,.751,.109,roble)
 c(1.72,.85,1.782,.42,.012,1.799,0xb5a897)
 for(let j=0;j<6;j++){
  const a=j<2?Math.PI*j:Math.PI*(j%2?-.5:.5),s=Math.sin(a),b=Math.cos(a)
  const x=1.722+(j<2?0:s*.734),z=1.784+(j<2?1.028*b:j<4?.421:-.421)
  f(x,.479,z,.498,.098,.483,tela,a)
  c(x+s*.227,.732,z+b*.227,.504,.551,.102,0xcabcaa,a)
  for(const u of [-.178,.178])for(const l of [-.18,.18])
   c(x+b*u+s*l,.216,z-s*u+b*l,.04,.439,.04,roble,a)
 }
 for(const z of [1.46,2.053]){
  r(1.72,.873,z,.081,.043,bronce)
  r(1.72,.932,z,.063,.086,blanco)
  r(1.72,.997,z,.067,.053,bronce)
 }
 // Tres bandas del marco negro. El vidrio se representa sin reflejo.
 c(3.652,1.436,1.127,.067,2.153,1.018,0xaaa79b)
 for(const z of [.636,.755,1.489,1.615])c(3.611,1.437,z,.044,2.211,.032,negro)
 for(const y of [.354,.55,1.597,2.337,2.521])c(3.613,y,1.121,.04,.032,1.01,negro)
 for(const [x,z,a] of [[.566,-1.968,Math.PI*.5],[.561,-.962,Math.PI*.5],[.587,-.178,0],[1.58,-.178,0],[2.62,-.178,0]]){
  const s=Math.sin(a),b=Math.cos(a)
  f(x,.207,z,1.048,.315,.873,0xafa28e,a)
  f(x,.437,z,1.04,.238,.868,tela,a)
  f(x-s*.322,.683,z+b*.322,1.044,.591,.262,tela,a)
 }
 for(const [x,z] of [[.54,-2.253],[.556,-.662],[2.489,-.243]])
  f(x,.734,z,.379,.398,.175,crema,.42)
 c(1.814,.376,-1.68,1.295,.099,.707,0xc5d8d4)
 for(const j of [-1,1])c(1.81+.382*j,.167,-1.68,.092,.344,.509,roble)
 r(1.519,.53,-1.721,.077,.239,bronce)
 c(2.027,.451,-1.574,.174,.036,.192,negro)
 c(1.76,.273,-3.169,2.613,.347,.537,cal)
 c(1.711,1.378,-3.429,2.422,1.719,.164,0xbdafa0)
 c(1.78,1.437,-3.311,1.803,1.028,.069,negro)
 c(1.788,1.437,-3.27,1.74,.967,.029,0x344255)
 for(const x of [.352,3.025])for(const y of [.66,1.13,1.6,2.069])c(x,y,-3.249,.491,.041,.358,cal)
 for(const z of [-2.374,-1.221]){
  c(3.654,1.509,z,.056,1.146,.777,cal)
  for(let j=0;j<7;j++)v(3.612,1.865,z-.29+.083*j,3.62,1.278+.167*Math.sin(j),z-.131+.053*j,.027,j%3?negro:bronce)
 }
 // Ventilador negro de pie en el rincón.
 r(3.217,.038,-2.857,.219,.075,negro)
 r(3.217,.636,-2.857,.029,1.171,negro)
 v(3.222,1.233,-2.934,3.222,1.233,-2.785,.084,negro)
 for(let j=0;j<23;j++){
  const a=j*Math.PI*2/23,b=(j+1)*Math.PI*2/23
  const x=t=>3.219+.304*Math.cos(t),y=t=>1.232+.304*Math.sin(t)
  v(x(a),y(a),-2.821,x(b),y(b),-2.821,.013,negro)
  v(x(a),y(a),-2.821,3.218,1.231,-2.772,.007,negro)
 }
 c(.213,2.283,1.371,.303,.338,1.051,blanco)
 c(.371,2.171,1.363,.026,.068,.906,gris)
 // Cocina en L con piedra oscura, fregadero y columna de hornos.
 for(let i=0;i<4;i++){
  const z=1.083+.591*i
  c(6.407,.462,z,.611,.82,.579,cal)
  c(6.091,.487,z,.054,.763,.576,blanco)
  if(i!==1)c(6.527,2.098,z,.411,.886,.579,blanco)
 }
 c(6.387,.898,1.961,.711,.053,2.416,negro)
 c(6.393,.921,1.658,.453,.027,.959,negro)
 for(const j of [-1,1])for(const k of [-1,1])r(6.362+k*.13,.942,1.657+j*.216,.097,.031,metal)
 c(6.51,2.127,1.68,.413,.914,.379,metal)
 c(6.347,1.669,1.669,.677,.057,.809,gris)
 for(let i=0;i<4;i++)c(4.184+.586*i,.457,.94,.579,.853,.665,blanco)
 c(4.976,.894,.946,2.308,.06,.716,negro)
 c(5.214,.937,.949,.849,.038,.493,metal)
 c(5.214,.959,.949,.658,.026,.39,gris)
 r(5.22,1.097,.722,.019,.351,metal)
 v(5.22,1.262,.722,5.22,1.262,.921,.019,metal)
 for(let j=0;j<4;j++)c(4.651+.458*j,2.107,.826,.449,.909,.458,blanco)
 c(4.162,1.001,.958,.621,2.032,.693,0x767b7e)
 c(4.159,1.449,1.31,.609,.039,.017,negro)
 c(6.351,1.167,2.603,.695,2.269,.648,blanco)
 for(const y of [.902,1.491]){
  c(5.994,y,2.603,.038,.49,.606,negro)
  c(5.971,y+.137,2.603,.048,.038,.514,metal)
 }
 c(5.833,1.823,3.507,1.28,1.384,.057,vidrio)
 c(5.831,2.012,3.465,1.277,.916,.039,blanco)
 c(5.77,.471,3.216,.628,.917,.581,gris)
 c(5.772,.945,3.215,.642,.044,.602,negro)
 // Pasillo, tres espejos circulares y habitación con dos camas verdes.
 for(const z of [.411,-.19])c(6.817,1.129,z,.169,2.253,.071,blanco)
 c(6.813,2.442,.151,.165,.471,.734,blanco)
 for(let i=0;i<3;i++){
  const x=4.378+.738*i,y=1.528+.127*(i%2)
  for(const e of [-1,1])v(x,2.071,.471,x+e*.151,y+.116,.442,.008,caoba)
  v(x,y,.461,x,y,.429,.189,negro)
  v(x,y,.429,x,y,.417,.17,0x969791)
 }
 c(7.815,1.022,-.202,.78,2.097,.076,blanco)
 c(4.216,1.113,-.516,.869,2.207,.112,cal)
 c(5.094,1.126,-.638,.823,2.244,.103,blanco)
 {
  const z=-2.197
  c(9.631,1.316,z,.529,2.607,3.011,0xddd7c7)
  c(9.345,1.478,z-1.038,.051,1.732,.911,gris)
  for(let i=0;i<4;i++){
   c(9.347,1.337,z-.349+.504*i,.092,2.402,.482,cal)
   c(9.287,1.173,z-.425+.504*i,.038,.026,.173,gris)
  }
  c(8.711,2.281,z-1.447,.942,.348,.298,blanco)
 }
 {
  const x=8.037,z=-2.014,w=1.576,t=crema
  c(x,.246,z,w,.415,1.969,roble)
  c(x,.637,z-.994,w+.013,1.048,.148,roble)
  for(let j=0;j<7;j++)f(x-w*.423+w*j*.141,.796,z-.914,.133*w,.646,.095,tela)
  f(x,.526,z,w,.173,1.932,t)
  for(const s of [-1,1])f(x+.374*s,.763,z-.663,.705,.39,.296,cal)
  for(let j=0;j<17;j++)c(x,.617,z-.481+.074*j,1.374,.008,.014,0xb4a88d)
  for(const u of [7.043,9.061]){
   c(u,.312,-2.749,.36,.584,.464,roble)
   for(let k=0;k<3;k++)c(u,.159+.151*k,-2.504,.324,.139,.044,0xc89f71)
   for(const i of [-1,1])v(u+.09*i,.603,-2.728,u,.884,-2.732,.018,bronce)
   r(u,.976,-2.728,.156,.205,fondo)
  }
  c(x,.366,z+.995,w,.5,.091,roble)
 }
 c(8.417,1.315,3.26,2.986,2.606,.537,cal)
 c(9.445,1.485,2.966,.91,1.728,.056,gris)
 for(let i=0;i<4;i++){
  c(7.225+i*.493,1.326,2.949,.479,2.404,.083,blanco)
  c(7.312+i*.493,1.18,2.88,.138,.025,.039,metal)
 }
 c(9.732,2.321,2.312,.288,.317,.949,blanco)
 for(const z of [.452,2.112]){
  c(8.813,.247,z,1.944,.416,1.013,roble)
  c(9.835,.639,z,.144,1.057,1.059,roble)
  for(let i=-3;i<=3;i++)f(9.74,.805,z+.134*i,.099,.683,.135,tela)
  f(8.816,.511,z,1.935,.203,1.022,hoja)
  f(9.433,.727,z,.291,.327,.725,blanco)
  f(9.24,.678,z,.219,.257,.542,tela)
  c(7.787,.316,z,.103,.5,1.055,roble)
 }
 c(9.554,.252,1.277,.557,.524,.53,roble)
 r(9.51,.687,1.275,.021,.386,bronce)
 r(9.51,.876,1.275,.137,.239,blanco)
 c(7.08,.444,2.404,.388,.879,.991,roble)
}

function envolvente(d){
 d.orientar(X,Z,A)
 // El retiro de los dos frentes es distinto. El patio central queda
 // abierto en toda su profundidad, incluidas las tres muescas del fondo.
 for(const [x,z,w] of [[-12.983,15.323,14.634],[10.07,13.944,13.637]]){
  for(let j=0;j<4;j++){
   const y=j*3.12
   d.caja(x,y+2.756,z+.206,w,.142,.597,0,blanco)
   for(let i=0;i<3;i++){
    const u=x+w*((i+.5)/3-.5)
    d.caja(u,y+.802,z+.132,2.439,.125,.352,0,cal)
    if(d.detalle)for(const s of [-1,1])
     d.caja(u+s*1.151,y+1.707,z+.112,.119,1.935,.333,0,0xcca989)
   }
  }
 }
 for(const [x,z,w] of [[-4.616,6.662,2.013],[2.722,7.643,1.082]]){
  d.caja(x,6.239,z+.069,w,12.468,.276,0,0xd1b298)
  for(let j=0;j<4;j++)d.caja(x,1.632+3.12*j,z+.233,w*.471,1.794,.132,0,vidrio)
 }
 for(const [x,z] of [[-3.939,12.216],[1.948,11.545]]){
  d.caja(x,.126,z,.844,.441,3.139,0,cal)
  d.caja(x,.367,z,.759,.067,3.062,0,0x664a35)
  for(let i=-2;i<=2;i++)d.mata(x,.418,z+.559*i,.659+.095*i,i,0x729347)
 }
 vivienda(d)
 d.orientar()
}

const id='riomar-denver',n='Edificio Denver'
const fuente='https://hotelesbarranquilla.co/apartment-2-blocks-to-buenavista-location-riomar-barranquilla'
const alcance='Planta y cuatro pisos contrastados. Sala, comedor, cocina y pasillo según el anuncio de un apartamento. Alineación del interior, acceso y fachada estimados.'
const q=destinoPlanta({x:X,z:Z,p,h:12.48,filas:4,t:0xe4d8c8,ancho:41.2},
 id,n,'Carrera 52C #92-50 · Altos de Riomar',fuente,alcance,
 [-2510.447,-1303.041],punto(-.853,-4.071),[-2517.818,46.2,-1297.696])
const base=q.dibujar
q.dibujar=d=>{base(d);envolvente(d)}
q.edificio.encuadre=.62
q.elevacion=-.146
q.radio=117
// El centro geométrico cae en el patio abierto. Identificar el ala oriental.
q.ocultar=[[X+10,Z]]

function foto(vista,nombre,u,y,v,r,inclinacion,campo){
 const [x,z]=punto(4+u,v)
 return {vista,nombre,origen:[X,Z],ojo:[x,6.41+y,z],rumbo:r-A,inclinacion,campo}
}
q.perspectivas.push(
 foto('comedor','Vista del comedor',.81,1.424,3.436,.568,.191,75),
 foto('sala','Sala y sofá en L',3.253,1.493,-3.082,Math.PI+.378,.253,76),
 foto('cocina','Cocina en L',3.769,1.48,2.083,1.544,.188,79),
 foto('pasillo','Pasillo y espejos',4.008,1.483,.084,Math.PI*.5,.18,73),
 foto('camas','Habitación con dos camas',7.116,1.552,.182,2.169,.229,76),
 foto('cuarto','Habitación de pared gris',6.984,1.497,-.531,.739,.153,77),
 foto('recibidor','Recibidor del apartamento',.85,1.465,4.509,.104,.244,73))
export const rioDenver=[q]
