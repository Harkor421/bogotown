// Carrera 49D. Comparación con la galería de Sales 18116 en villaPatio49D.md.
// Contornos de © colaboradores de OpenStreetMap, compartidos con villaEntreCarreras.
import {cota} from './terreno.js'
import {destinoPlanta} from './plantasNorte.js'

const {atan2,cos,sin,hypot,PI}=Math
const marfil=0xf6efe4,blanco=0xf5f5ef,arena=0xd4ccb9,teja=0xa55139,
 hierro=0x302e32,vidrio=0x394e57,caoba=0x693a2d,gres=0xb46a50
const fuente='https://www.sales.com.co/inmueble-venta/casa-conjunto-en-venta-en-barranquilla/18116'
// El muro gira junto a la puerta lateral para seguir el quiebre de la calzada.
const X=-3724.56,Z=-1177.2,A=3.12
const local=(x,z)=>[X+x*cos(A)+z*sin(A),Z-x*sin(A)+z*cos(A)]
const quiebre=local(-3.607,-.09),giro=2.728
const lado=(x,z)=>[quiebre[0]+x*cos(giro)+z*sin(giro),quiebre[1]-x*sin(giro)+z*cos(giro)]
const caja=d=>(x,y,z,w,h,f,c=marfil)=>d.caja(x,y,z,w,h,f,0,c)

// Eje horizontal a lo largo del segmento i y normal hacia el exterior.
function pared(d,q,i){
 const [x,z]=q.p[i],[u,v]=q.p[(i+1)%q.p.length]
 const w=hypot(u-x,v-z),a=atan2(z-v,u-x)
 const cx=q.x+.5*(x+u),cz=q.z+.5*(z+v),b=caja(d)
 const y=cota(q.x,q.z)-cota(cx,cz)
 const girar=()=>d.orientar(cx,cz,a)
 girar()
 return {w,y,a,girar,b:(x,h,z,l,t,f,c)=>b(x,h+y,z,l,t,f,c),
  punto:(t,k)=>[cx+cos(a)*t+sin(a)*k,cz-sin(a)*t+cos(a)*k]}
}

function arco(d,x,y,z,w,h,t=vidrio){
 d.ventanaArco(x,y,z,w+.173,h+.161,.133,blanco)
 d.ventanaArco(x,y,z+.066,w,h,.085,t)
 d.cuadricula(x,y,z+.124,w,h,blanco)
 d.dintel(x,y+h*.442,z+.118,w+.25,.196,.12,0,marfil)
}

// La placa aparece en tres renglones muy pequeños. No se añaden letras.
function acceso(d){
 d.orientar(X,Z,A)
 const b=caja(d),h=2.291
 b(0,.052,0,4.485,.083,.087,hierro)
 b(0,1.985,0,4.437,.073,.107,hierro)
 b(0,1.812,0,4.437,.041,.081,hierro)
 for(const i of [-1,1]){
  b(i*2.415,.811,0,.478,2.932,.531)
  b(i*2.415,h+.066,0,.584,.129,.622,arena)
  b(i*2.415,h+.15,0,.63,.054,.665)
  d.verja(i*1.09,1.024,0,2.142,1.963,.038,0,hierro)
  b(i*1.083,1.02,0,.041,1.996,.055,hierro)
  b(i*2.15,1.02,0,.046,1.996,.055,hierro)
 }
 b(0,1.022,0,.056,1.982,.071,hierro)
 b(-3.034,1.136,-.032,.793,1.812,.068,0x342f2e)
 d.verja(-3.034,1.136,.018,.715,1.816,.063,0,0x514b45)
 d.tejado(-5.115,2.355,-1.431,4.452,.468,1.947,teja)
 b(-5.115,2.302,-1.431,4.311,.14,1.815)
 b(-3.253,2.302,-.267,1.042,.14,.851)
 b(-3.571,.997,0,.366,2.667,.452)
 b(-3.571,1.537,.347,.293,.391,.254,0x535d62)
 b(3.007,.792,0,.85,2.951,.31)
 for(const [y,w] of [[1.906,.466],[1.713,.438],[1.486,.589]])b(3.198,y,.174,w,.141,.058,0x504842)
 // Paños calados sobre el zócalo de gres.
 for(const [inicio,ancho] of [[-6.68,6.68],[3.415,6.561]]){
  if(inicio<0)d.orientar(...quiebre,giro)
  else d.orientar(X,Z,A)
  const a=ancho/3
  b(inicio+ancho/2,-.112,0,ancho,1.462,.296,0x904532)
  b(inicio+ancho/2,.631,0,ancho,.091,.315)
  b(inicio+ancho/2,2.203,0,ancho,.16,.332)
  for(let j=0;j<4;j++){
   const x=inicio+a*j
   b(x,1.276,0,.255,1.913,.336)
   if(j===3)break
   const w=a-.192
   if(!d.detalle){
    b(x+a/2,1.421,-.051,w,1.453,.123,0x73716b)
    continue
   }
   for(const s of [-1,1])for(let i=-3;i<=7;i++){
    const t=i*.277,r=Math.max(0,-t),k=Math.min(1.405,w-t)
    if(k<=r)continue
    d.viga(x+.096+t+r,1.412+s*(r-.702),0,x+.096+t+k,1.412+s*(k-.702),0,.081,0xadaca4)
   }
  }
 }
 d.adoquin(-.012,-.064,4.293,1.405,0xb64947,undefined,'trenzado')
 d.arbol(7.448,-1.095,5.74,'palma')
 d.arbol(9.162,-1.109,6.319,'palma')
}

// Un hastial de balcón. El eje largo de la teja apunta a la calle.
function balcon(d,e,x,w){
 const {b,y,a,girar,punto}=e
 b(x,2.718,.424,w+.21,.204,.978)
 b(x,2.627,.482,w+.235,.056,.918,caoba)
 arco(d,x,y+3.849,.073,1.579,2.071)
 for(const s of [-1,1]){
  b(x+s*w*.473,4.314,.049,.216,2.968,.302)
  b(x+s*w*.482,3.326,.856,.053,1.069,.056,hierro)
  for(const h of [2.911,3.827])b(x+s*w*.48,h,.451,.043,.042,.828,hierro)
  if(d.detalle)for(let j=0;j<5;j++)b(x+s*w*.482,3.321,.226+.136*j,.021,.929,.026,hierro)
 }
 for(const h of [2.887,3.826])b(x,h,.869,w,.053,.052,hierro)
 d.verja(x,3.35,.863,w-.036,.952,.041,0,hierro)
 // El hueco superior queda retirado respecto al remate blanco.
 b(x,5.686,.448,w,.136,1.17)
 const [u,v]=punto(x,.19)
 d.orientar(u,v,a+PI/2)
 const nivel=5.74+y+cota(...punto(0,0))-cota(u,v)
 d.tejado(0,nivel,0,1.986,.898,w+.345,teja,true)
 // Frente de mortero bajo el triángulo de teja.
 d.tejado(-.629,nivel-.003,0,.826,.817,w+.069,blanco,true)
 const b2=caja(d)
 for(const s of [-1,1]){
  d.viga(-1.047,nivel,s*(w+.32)/2,-1.047,nivel+.913,0,.112,blanco)
  b2(-.766,nivel-.156,s*w*.406,.383,.35,.401)
 }
 girar()
}

function alaFrontal(d,q,i){
 const e=pared(d,q,i),{b,y,w}=e
 const s=i===7?1:-1,x=s*(w/2-(i===7?3.422:3.126))
 b(0,5.64,.156,w+.382,.162,.517,blanco)
 b(0,5.72,.067,w+.367,.064,.609,caoba)
 d.tejado(0,y+5.746,-2.011,w+.538,.694,4.737,teja)
 balcon(d,e,x,3.129)
 arco(d,x,1.103+y,.075,1.823,1.991)
 b(x,0,.399,2.589,.432,.771,0x8d5446)
 for(let k=-1;k<=1;k++)d.mata(x+.664*k,y+.202,.446,.518,k,0x536342)
 b(x+s*2.131,1.324,.028,1.491,2.66,.141,caoba)
 if(i===7){
  balcon(d,e,-w*.334,2.63)
  b(-w*.315,1.104,.043,2.297,2.572,.123,vidrio)
  d.caja(-1.818,4.256+y,.12,.676,.676,.137,0,blanco)
  for(const a of [-1,1])for(const s of [-1,1])
   d.viga(-1.818,4.256+y+a*.545,.227,-1.818+s*.515,4.256+y,.227,.087,arena)
  b(-1.818,4.26,.195,.431,.427,.118,vidrio)
 }else{
  arco(d,w*.312,y+4.188,.016,1.636,1.445)
  b(w*.311,1.034,.041,2.975,2.705,.142,caoba)
 }
}

function pasillo(d,q){
 for(const i of [0,2]){
  const {b,y,w}=pared(d,q,i)
  const s=i===0?1:-1
  b(0,2.646,.146,w,.472,.325,gres)
  b(0,2.358,.128,w,.122,.352)
  b(0,.075,.029,w,.263,.215,arena)
  b(0,2.885,.124,w,.073,.452)
  b(0,5.611,.163,w,.178,.482)
  d.tejado(0,y+5.727,-1.581,w+.128,.655,3.99,teja)
  for(let j=0;j<3;j++){
   const x=s*w*((j+.5)/3-.5)
   arco(d,x,y+4.16,.016,1.795,1.63)
   b(x,1.104,.029,1.771,2.649,.14,caoba)
   if(j===2&&i===2){
    d.ventanaArco(x,y+1.096,.141,2.806,2.519,.087,0x5d2e1f)
    b(x,1.144,.208,.057,2.292,.071,0x402922)
    if(d.detalle)for(const a of [-1,1])for(let k=0;k<3;k++)
     b(x+a*(.365+k*.416),1.088,.192,.372,1.981,.08,0x75402e)
   }else{
    b(x-.844,1.165,.088,.137,2.685,.116)
    b(x+.844,1.165,.088,.137,2.685,.116)
   }
   b(x+.615,.19,.261,1.214,.349,.461,gres)
   b(x+.615,.36,.262,1.257,.047,.526,blanco)
   d.mata(x+.617,y+.347,.263,.524,j,0x64733c)
   if(d.detalle)d.racimo(x+.312,y+.575,.402,.31,.37,0xb33a46)
  }
 }
 const {b,y}=pared(d,q,1)
 b(0,1.159,.071,2.497,2.373,.131,0xe8dfd5)
 for(let j=0;j<4;j++){
  b(0,.124+j*.551,.141,2.376,.026,.032,arena)
  if(d.detalle)for(let i=-1;i<=1;i++)b(i*.76,.398+j*.55,.145,.661,.428,.036,marfil)
 }
 b(0,2.758,.112,3.145,.797,.976,gres)
 b(0,3.189,.116,3.155,.111,1.015,blanco)
 if(d.detalle)for(let i=-6;i<6;i++)for(const s of [-1,1]){
  const u=i*.267
  d.viga(u,y+2.402,.61,u+s*.679,y+3.112,.61,.014,0xa36147)
 }
 for(let k=0;k<7;k++)d.mata(-1.339+k*.454,y+3.193,.382,.454,k,0x608042)
 b(0,4.39,.032,2.601,2.35,.157,gres)
 arco(d,0,y+4.341,.167,2.014,1.846)
 b(0,5.638,.213,3.287,.141,.554)
 d.tejado(0,y+5.723,-1.619,3.269,.684,3.988,teja)
 for(let i=0;i<6;i++)d.adoquin(.073+.143*i,1.445+i*2.868,2.608+.282*i,2.88,0xaa453d,undefined,'trenzado')
 d.adoquin(.838,20.763,4.685,7.864,0xaa4542,undefined,'trenzado')
}

export function patio49D(id,n,dir,q,calle,mira,alta){
 const alcance='Alzado probable de dos alas con balcones, calado y patio rojo según Sales 18116. Sin confirmar placa ni nombre.'
 const base=destinoPlanta({...q,h:5.719,t:marfil,medianeras:[0,1,2,3]},'villa-'+id,n,dir,fuente,alcance,calle,mira,alta)
 const borde=[[-3.65,-.154],[9.977,-.154],[9.977,.154],[-3.65,.154]].flatMap(p=>local(...p))
 const lateral=[[-6.68,-.154],[.03,-.154],[.03,.154],[-6.68,.154]].flatMap(p=>lado(...p))
 base.perspectivas.push(
  {vista:'reja',nombre:'Los balcones y la reja',origen:[X,Z],ojo:[-3723.7,1.955,-1184.2],rumbo:-3.015,inclinacion:-.047,campo:91,encuadre:1.099},
  {vista:'garaje',nombre:'El patio de adoquín rojo',origen:[-3729.9,-1153.6],ojo:[-3727.488,1.538,-1161.975],rumbo:-2.879,inclinacion:-.069,campo:63,encuadre:.831}
 )
 base.edificio.h=base.alturaJuego=6.752
 return {...base,solidos:[borde,lateral],altosSolidos:[2.31,2.31],alto:2.31,dibujar(d){
  base.dibujar(d)
  acceso(d)
  alaFrontal(d,q,7)
  alaFrontal(d,q,3)
  pasillo(d,q)
  d.orientar()
 }}
}

// Al fondo de la misma foto se ve el pequeño testero y la fachada larga
// opuesta a la que se fotografió desde Sunset 100. Se conservan los niveles
// equivalentes de la primera estimación y la planta original con entrantes.
export function testero49C(d,q){
 const azul=0x234d83,tinta=0x3c4b5c
 for(const i of [7,0]){
  const {b,w}=pared(d,q,i)
  b(0,24.805,.054,w+.031,.264,.164,blanco)
  const vano=(x,h,l,f,t)=>{
   b(x,h,.044,l+.112,f+.134,.101,blanco)
   b(x,h,.113,l,f,.069,t)
   if(d.detalle&&l>1.18)b(x,h,.151,.047,f,.054,arena)
  }
  for(let j=0;j<8;j++){
   const y=1.651+j*3.064
   if(i===7){
    const an=j===5?3.16:2.416
    vano(-1.802,y+.204,an,1.674,j===5?azul:tinta)
    if(j>0){
     b(-1.802,y-.717,.322,an+.424,.182,.801,blanco)
     b(-1.802,y-.381,.662,an+.313,.664,.137,j===5?azul:0x919aa0)
    }
    vano(2.633,y,1.501,j===5?1.861:1.233,j===5?azul:tinta)
    if(d.detalle&&j>=3){
     b(2.482,y-.968,.198,.941,.467,.406,0xcac6b7)
     b(2.547,y-.947,.409,.513,.367,.043,0x697379)
    }
   }else{
    vano(-w*.379,y,j===5?2.911:.972,j===5?1.719:1.139,j===5?azul:tinta)
    for(const u of [-.062,.116])vano(w*u,y+.093,.623,.709,tinta)
    vano(w*.339,y,1.591,1.868,j>=6?azul:tinta)
    if(j===5)b(-w*.379,y-.884,.174,3.128,.135,.37,blanco)
   }
  }
  if(i===7)b(-3.679,13.97,.094,.341,21.633,.222,blanco)
  else b(w*.349,22.833,.078,1.891,.241,.191,0x4b6575)
 }
 d.orientar()
}
