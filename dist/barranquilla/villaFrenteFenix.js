// Villa Santos, manzana entre las carreras 51 y 51B frente a Fénix.
// Plantas © colaboradores de OpenStreetMap. Ver villaFrenteFenix.md.
import {cota} from './terreno.js'
const {sin,cos,atan2,PI}=Math
const X=-3190.3,Z=-1197,A=-.433
const punto=(u,v)=>[X+u*cos(A)+v*sin(A),Z-u*sin(A)+v*cos(A)]
const blanco=0xf6f5ef,cal=0xe9e9e3,ceniza=0xada9a1,marfil=0xdcdcd3,hierro=0x535454
const teja=0xa24838,gris=0x827e78,verde=0x50703b
// Centro, ancho, fondo, ángulo y sentido del frente de cada huella.
const casas=[
 [-3105.3,-1168.8,13.44,8.34,-.455,1],
 [-3118.4,-1174.9,12.67,8.69,-.46,1],
 [-3100,-1178.3,13.43,9.35,-.459,-1],
 [-3113.2,-1184.7,13.12,9.67,-.458,-1],
 [-3088,-1160.6,14.198,8.437,-.462,1],
 [-3081.7,-1169.1,14.363,8.756,-.46,-1]
]

function casa(d,[x,z,w,f,a,s],i){
 const angulo=a+(s===1?0:PI)
 d.orientar(x,z,angulo)
 const b=(u,y,v,l,h,r,t)=>d.caja(u,y,v,l,h,r,0,t)
 const base=cota(x,z),suelo=(u,v)=>cota(x+cos(angulo)*u+sin(angulo)*v,z-sin(angulo)*u+cos(angulo)*v)-base
 const frente=f*.5,fondo=-frente,fachada=frente-.692
 const tono=[0xf5f4ef,0xeeeae2,0xf5f4f1,0xe7e5df,0xf1f1e8,0xe6e7e4][i]
 const vidrio=[0x374044,0x465352,0x5c696c,0x4b595e,0x3d494b,0x536266][i]
 // El zócalo absorbe el desnivel longitudinal de la cuadra.
 b(0,-.037,-.346,w-.053,1.214,f-.693,ceniza)
 b(0,1.877,-.348,w-.078,2.678,f-.697,tono)
 b(0,3.157,0,w,.198,f,marfil)
 b(0,4.684,-.14,w-.035,2.878,f-.28,tono)
 b(0,6.108,0,w,.149,f,blanco)

 // Vuelos blancos a los lados del vano alto con celosía horizontal.
 for(const signo of [-1,1]){
  const u=signo*w*.25
  const vano=i===0&&signo<0?2.875:i>=4?2.48:2.731
  const retiro=i>=4?-.579:i%2?.109:.28,eje=u-signo*retiro
  const m=w/4-vano/2
  for(const lado of [-1,1]){
   const ancho=m+lado*signo*retiro
   b(eje+lado*(vano+ancho)/2,4.671,frente-.129,ancho,2.837,.265,tono)
  }
  b(eje,3.857,frente-.122,vano,1.212,.24,tono)
  b(eje,5.747,frente-.148,vano,.672,.277,tono)
  b(eje,4.934,frente-.214,vano,.971,.089,hierro)
  b(eje-.009,4.935,frente-.141,vano-.097,.868,.075,vidrio)
  b(eje,4.467,frente+.045,vano+.146,.086,.227,marfil)
  if(d.detalle){
   for(const lado of [-1,1]){
    const m=eje+lado*vano*.25
    d.perfiles(m,4.938,frente-.069,vano/2-.071,.86,.074,8,true,lado<0?ceniza:0xb2b4b3)
    b(m,4.93,frente-.034,.021,.912,.018,gris)
   }
   b(eje,4.935,frente-.051,.062,.953,.088,ceniza)
   b(eje,5.423,frente+.046,vano+.175,.083,.256,blanco)
  }
  // Ventanal corrido abajo. La puerta queda recogida bajo la placa.
  const ancho=w/2-.34,corte=u-signo*(ancho/2-.598)
  b(u,1.836,fachada+.05,ancho,2.537,.101,0x303639)
  b(u,2.973,fachada+.129,ancho,.216,.169,0x282d2e)
  b(u+signo*.558,1.78,fachada+.118,ancho-1.211,2.069,.091,vidrio)
  b(corte,1.778,fachada+.131,1.021,2.348,.089,0x404647)
  b(u+signo*.554,.92,fachada+.226,ancho-1.161,.749,.282,marfil)
  b(u+signo*.554,1.324,fachada+.235,ancho-1.111,.084,.364,blanco)
  if(d.detalle){
   d.perfiles(u+signo*.556,2.094,fachada+.195,ancho-1.124,1.488,.068,5,false,0x242c30)
   b(corte,1.906,fachada+.201,.812,1.832,.068,vidrio)
   b(corte-signo*.352,1.719,fachada+.256,.036,.538,.061,ceniza)
   d.cieloRaso(u,3.05,frente-.28,ancho,.031,.594,marfil)
   b(corte,3.006,frente-.287,.165,.039,.164,0xffebb9)
  }
  // Los vanos menores de la entrecubierta se ven por la franja entre filas.
  b(u,5.296,fondo-.046,2.13,.607,.102,hierro)
  b(u,5.286,fondo-.103,2.003,.538,.039,vidrio)
  if(d.detalle)d.perfiles(u,5.289,fondo-.14,2.052,.572,.066,3,false,marfil)
  b(u,1.937,fondo-.041,1.217,1.517,.093,vidrio)
  if(i>=4&&d.detalle){
   const lateral=signo*(w/2-.066)
   b(lateral,4.914,-1.197,.223,.794,1.463,marfil)
   b(lateral+signo*.112,4.905,-1.197,.112,.644,1.308,vidrio)
   b(lateral+signo*.186,4.925,-1.197,.079,.674,.042,ceniza)
  }

  const inicio=frente+.117,alto=.552
  b(corte,alto-.489,inicio,1.454,.978,.974,ceniza)
  const tierra=suelo(corte,inicio+.881)+.066,h=(alto-tierra)/5
  for(let k=1;k<=4;k++)b(corte,alto-k*h-.522,inicio+.336+k*.269,1.455,1.044,.276,k%2?marfil:cal)
  // Jardinera corrida en la base del ventanal.
  const jardin=u+signo*.653,largo=ancho-1.549
  b(jardin,.173,frente+.321,largo,1.364,.812,cal)
  b(jardin,.846,frente+.321,largo-.153,.058,.664,0x554935)
  const n=d.detalle?8:3
  for(let k=0;k<n;k++){
   const r=jardin+((k+.5)/n-.5)*(largo-.09),t=.225+.048*sin(k*3+i)
   d.esfera(r,.975,frente+.298,largo/n*.561,t,.303,k%2?verde:0x668743)
   if(d.detalle&&(k+i)%3===0)d.racimo(r,1.02,frente+.339,.193,k,0xc45859)
  }
 }

 // Las hileras llevan cumbreras paralelas con bordes blancos y nervaduras.
 const h=6.168,r=.755+.011*(i%2),fin=frente+.031
 d.tejado(0,h,0,w-.054,r,fin*2,gris,true)
 b(0,h+r+.014,0,w-.037,.066,.177,0x938f87)
 for(const signo of [-1,1]){
  b(0,h-.032,signo*fin,w,.166,.076,cal)
  const u=signo*(w/2-.081)
  d.tejado(u,h,0,.158,r+.081,2*fin,cal,true)
  for(const lado of [-1,1])d.viga(u,h+r+.113,0,u,h+.106,lado*fin,.082,blanco)
  if(d.detalle){
   b(u,3.371,frente+.062,.107,5.688,.097,marfil)
   b(u,4.561,fondo-.159,.112,3.334,.121,ceniza)
  }
 }
 if(d.detalle){
  const n=Math.ceil(w/.345)
  for(let k=1;k<n;k++){
   const u=w*(k/n-.5)
   for(const lado of [-1,1])d.viga(u,h+r+.008,0,u,h+.011,lado*fin,.026,k%4===0?0xb4aea5:0xaaa79d)
  }
 }
 if(i===0){
  // Hastial blanco que enmarca el paso rojo visto desde la torre.
  b(-w/2+.081,5.347,0,.161,2.794,f+.074,blanco)
  b(-w/2+.08,6.759,0,.193,.105,f+.138,cal)
 }
}

function pasaje(d){
 // El pasaje queda entre dos parejas de plantas. La rasante se calcula
 // en cada tramo para que la baldosa no flote al llegar a la reja.
 const x=81.539,z=-13.339
 d.orientar(...punto(x,z),A-.026)
 const base=cota(...punto(x,z))
 const suelo=(u,v)=>cota(...punto(x+u*cos(.026)-v*sin(.026),z+v*cos(.026)+u*sin(.026)))-base
 const b=(u,y,v,l,h,r,t)=>d.caja(u,y,v,l,h,r,0,t)
 for(let j=0;j<5;j++)d.adoquin(.078,-8.499+j*4.469,1.126,4.472,teja)
 d.adoquin(.095,11.944,2.914,1.152,0xab6353)
 d.adoquin(1.708,9.896,2.073,2.824,0xa99278)
 // Sombra del pequeño cobertizo al fondo. Queda abierto hacia las casas.
 b(0,2.581,1.449,1.273,.134,3.682,marfil)
 for(const s of [-1,1]){
  for(const v of [-.324,3.198])b(.578*s,1.25,v,.076,2.803,.08,blanco)
  b(.621*s,2.574,1.449,.079,.219,3.739,blanco)
  if(d.detalle)b(.54*s,.058,7.876,.058,.093,8.823,0xdfad83)
 }
 // Dos paños blancos, puerta alineada con el pasillo y zócalo escalonado.
 for(let j=-4;j<=4;j++){
  const u=j*3.166,v=12.285,y=suelo(u,v)
  if(j)b(u,y-.041,v,3.173,.783,.221,marfil)
  const a=j?.329:.103
  for(const h of [a,1.438])b(u,y+h,v,3.16,.063,.113,blanco)
  for(const lado of [-1,1])b(u+lado*1.54,y+.442,v,.095,2.155,.118,blanco)
  d.verja(u,y+(a+1.438)/2,v,3.044,1.438-a,.083,0,blanco)
  if(!d.detalle)b(u,y+1.082,v,3.142,.08,.081,cal)
 }
 b(.019,suelo(0,12.285)+.727,12.285,.048,1.419,.118,blanco)
 d.orientar()
 // El claro delante del portón es visible desde la torre.
 for(const [u,v,h] of [[58.851,9.994,10.52],[66.748,6.178,11.28],[71.783,8.631,9.93],[92.126,-2.02,6.32]]){
  d.arbol(...punto(u,v),h,'arbol')
 }
 d.arbol(...punto(89.209,-2.286),4.837,'palma')
}

const [px,pz]=punto(79.491,5.073)
const [cx,cz]=punto(107.681,15.765),[dx,dz]=punto(107.562,-6.069)
const [x,z]=punto(82.46,13.239),[fx,fz]=punto(86.39,-6.176)
const [bx,bz]=punto(72.924,33.73),[ax,az]=punto(83.102,-34.019)
export const villaFrenteFenix=[{
 id:'villa-casas-frente-fenix',n:'Casas frente a Fénix',dir:'Carrera 51 entre calles 96A y 98 · Villa Santos',
 fuente:'https://cdn2.infocasas.com.uy/repo/img/6aed4a1178f01_infocdn__gr-apartaestudio-villasantos-buen-1791490849-7294-8387jpeg.jpeg',
 alcance:'Cubiertas, pasaje y parte del frente de la 51 · otras caras estimadas',
 x,z,a:atan2(fx-x,z-fz),elevacion:-.094,radio:124,
 ocultar:casas.slice(0,4).map(([x,z])=>[x,z]),pisosJuego:2,alturaJuego:6.93,
 perspectivas:[
  {vista:'fenix',nombre:'La manzana desde Fénix',origen:[-3136.4,-1124.9],ojo:[bx,17.622,bz],
   rumbo:-.222-A,inclinacion:.073,campo:66.942,encuadre:.831},
  {vista:'reja',nombre:'Reja y sendero de entrada',origen:[px,pz],ojo:[px,1.83,pz],
   rumbo:.437-A,inclinacion:-.064,campo:49,encuadre:.764},
  {vista:'segunda-fila',nombre:'Cubiertas desde la 51B',origen:[ax,az],ojo:[ax,11.62,az],
   rumbo:PI+.086-A,inclinacion:.419,campo:53,encuadre:.893}
 ],
 dibujar(d){
  for(let i=0;i<4;i++)casa(d,casas[i],i)
  pasaje(d)
 }
},{
 id:'villa-casas-curva-51',n:'Casas de la curva de la 51',dir:'Retorno de la carrera 51 · Villa Santos',
 fuente:'https://www.openstreetmap.org/way/674131279',
 alcance:'Dos huellas de dos niveles · cubiertas y fachadas estimadas según la hilera contigua',
 x:cx,z:cz,a:atan2(dx-cx,cz-dz),elevacion:-.093,radio:107,
 ocultar:casas.slice(4).map(([x,z])=>[x,z]),pisosJuego:2,alturaJuego:6.93,
 dibujar(d){
  for(let i=4;i<casas.length;i++)casa(d,casas[i],i)
  d.orientar()
 }
}]
