// Calle 94 · recreación del portal 51B-96 en la época de King George.
// Huellas de © colaboradores de OpenStreetMap. Ver rioKingGeorge.md.
import {destinoPlanta} from './plantasNorte.js'

const {sin,cos,atan2,hypot}=Math
const x=-2680.9,z=-1141.2,a=atan2(-12.4,-6.7),C=cos(a),S=sin(a)
const cal=0xf5f1ec,negro=0x272528,marfil=0xe1dbd3,gris=0x616068,oro=0xcc9b57,teja=0x932e37
const eje=4.18
const hotel={x,z,p:[[-13.9,.6],[7.2,11.8],[13.9,-.6],[-7.2,-11.8]],
 filas:2,h:6,t:0xe4ddd6,ancho:14.094,corte:3,frentePropio:3}
const fondo={x:-2690.6,z:-1125.5,h:6.24,filas:2,t:0xdcd4c7,ancho:6.12,
 p:[[6.3,.4],[.6,-3.3],[-1.2,-.5],[-4.8,-2.9],[-6.3,-.5],[2.9,5.6]]}

// El cero longitudinal del vestíbulo coincide con el eje del vano.
function mundo(u,v){
 return [x+(eje+u)*C+v*S,z-(eje+u)*S+v*C]
}
function cam(vista,nombre,u,y,v,r,b,k,campo){
 const [X,Z]=mundo(u,v),[U,V]=mundo(r,k)
 return {vista,nombre,origen:[x,z],ojo:[X,y,Z],rumbo:atan2(U-X,Z-V),
  inclinacion:atan2(y-b,hypot(U-X,Z-V)),campo}
}
function corona(d,b){
 for(const k of [-1,0,1]){
  d.redondo(eje+k*.257,4.167,11.994,.241,.254,.055,0x453135)
  d.redondo(eje+k*.257,4.167,12.024,.218,.228,.053,oro)
  d.redondo(eje+k*.257,4.167,12.052,.185,.198,.051,k?0x6a3539:teja)
 }
 b(0,3.944,12.056,.742,.172,.089,oro)
 b(0,3.853,12.051,.794,.04,.128,negro)
 b(0,3.902,12.082,.751,.04,.109,0x84363d)
 b(0,4.271,12.107,.036,.357,.032,oro)
 d.redondo(eje,4.465,12.076,.071,.073,.044,oro)
 if(!d.detalle)return
 for(let j=-6;j<=6;j++)d.esfera(eje+j*.062,3.997-.089*(j/6)**2,12.131,.019,.019,.015,0xf5d7a2)
 for(let i=-1;i<=1;i+=2)for(let j=0;j<5;j++)d.esfera(eje+i*(.309-.036*j),4.039+.077*j,12.098,.013,.014,.014,oro)
}
function placa(d){
 d.panel(eje+.061,3.583,11.985,0,1.807,.376,'king-george-aparta',g=>{
  g.fillStyle='#363135';g.font='106px Georgia,serif';g.fillText('King',134,96,403)
  g.font='52px Georgia,serif';g.fillText('Apartaestudios',550,62,472)
 })
 d.panel(eje-.066,3.265,11.985,0,2.003,.422,'king-george-suites',g=>{
  g.fillStyle='#302832';g.font='92px Georgia,serif';g.fillText('George Suites',11,89,999)
  g.font='28px Georgia,serif';g.fillText('solo privilegios',647,121,339)
 })
 d.panel(eje,2.715,11.985,0,.497,.105,'king-george-96',g=>{
  g.textAlign='center';g.fillStyle='#49383d';g.font='bold 113px sans-serif';g.fillText('51B-96',512,103,1007)
 })
 d.panel(eje-.613,1.839,12.044,0,1.019,.197,'king-george-cristal',g=>{
  g.fillStyle='#f0cf98';g.font='104px Georgia,serif';g.fillText('King George Suites',6,92,1010)
 })
}

function antesala(d,b){
 // La recepción ocupa la abertura del cuerpo. Un tabique al fondo
 // evita atribuir al resto de la planta una distribución de habitaciones.
 b(.055,.325,8.293,3.466,.174,7.467,0x2b2b30)
 b(.04,1.647,4.587,3.526,2.698,.161,cal)
 b(.018,2.913,8.131,3.491,.187,7.201,cal)
 for(const s of [-1,1]){
  b(s*1.722,1.692,8.229,.166,2.653,7.236,cal)
  b(s*1.621,.474,8.23,.046,.126,7.221,negro)
 }
 b(-1.19,.918,8.094,.89,1.082,2.934,marfil)
 b(-1.17,1.486,8.091,1.008,.068,3.083,0x413e3a)
 b(-1.636,1.843,8.304,.058,.847,.981,0x5b4438)
 b(-1.594,1.843,8.304,.037,.758,.884,0xb5a37d)
 b(.017,2.035,4.709,1.369,.646,.069,0x663f2f)
 b(.017,2.035,4.754,1.296,.574,.039,marfil)
 b(.017,2.035,4.784,1.155,.474,.03,0xa87c56)
 for(const s of [-1,1]){
  const u=s*.749
  d.cojin(eje+u,.818,5.087,.359,.095,.309,0x8f9497)
  d.cojin(eje+u,1.126,4.832,.356,.348,.072,0x85898d)
  for(const v of [4.88,5.293])for(const t of [-1,1])b(u+t*.26,.59,v,.051,.369,.057,negro)
 }
 d.cojin(eje+1.285,.777,9.46,.309,.145,.967,gris)
 d.cojin(eje+1.553,1.106,9.456,.071,.422,.976,gris)
 for(const v of [8.511,10.421])b(1.289,.832,v,.653,.534,.124,gris)
 b(1.257,.757,10.953,.676,.694,.697,0xe5dcca)
 b(1.257,1.119,10.953,.69,.073,.708,negro)
 d.redondo(eje+1.284,1.306,10.953,.098,.19,.101,0xb71f2b)
 if(!d.detalle)return
 for(const v of [5.268,7.482,9.696,11.352])b(.07,2.8,v,.25,.034,.248,0xffedbf)
 for(const v of [4.884,5.657,6.43,7.203,7.976,8.749,9.522,10.295,11.068]){
  b(.038,.414,v,3.26,.005,.013,0x49484b)
 }
 for(const u of [-.779,0,.779])b(u,.414,8.301,.011,.006,7.31,0x49484b)
 for(const v of [8.974,9.893])d.cojin(eje+1.397,1.09,v,.11,.194,.234,v<9?0x9a883e:0x648988,.09)
 b(-1.216,1.679,8.593,.085,.359,.533,negro,.135)
 b(-1.147,1.525,8.549,.267,.041,.277,negro)
 for(let j=0;j<9;j++){
  d.viga(eje+1.282,1.355,10.954,eje+1.282+sin(j)*.133,1.672+j*.027,10.954+cos(j)*.119,.006,0x6e422d)
  d.redondo(eje+1.282+sin(j)*.14,1.672+j*.027,10.954+cos(j)*.119,.054,.083,.065,j%2?0xad3846:0xa77265)
 }
 for(let j=0;j<12;j++)b(-.51+j*.093,2.013+.066*sin(j),4.809,.072,.203+.09*cos(2*j),.022,j%3?0x795639:0xbea870)
}

function portal(d){
 d.orientar(x,z,a)
 const b=(u,y,v,w,h,f,color,r=0)=>d.caja(eje+u,y,v,w,h,f,r,color)
 // El extremo derecho queda a u=2,955 y el izquierdo a u=−11,139.
 b(-6.207,2.402,11.837,9.864,7.2,.214,cal)
 b(2.115,2.402,11.837,1.68,7.2,.214,cal)
 b(0,4.303,11.837,2.55,3.394,.214,cal)
 // Las jambas y la viga cierran el frente excepto en el vano.
 b(0,.007,11.848,2.548,.792,.198,marfil)
 b(0,5.961,11.917,5.841,.155,.267,cal)
 b(-7.023,5.961,11.917,8.239,.155,.267,cal)
 for(const i of [0,1,2]){
  const u=-9.393+3.094*i
  for(const y of [1.892,4.824]){
   b(u,y,11.966,2.067,1.408,.106,0xc4c0b6)
   b(u,y,12.031,1.942,1.287,.047,0x576b70)
   b(u,y,12.078,.043,1.307,.064,cal)
   b(u,y+.797,12.137,2.363,.082,.46,marfil)
  }
 }
 b(0,-.094,13.841,3.555,.957,3.87,0xbaac99)
 b(0,.379,13.817,3.428,.03,3.773,0xd1bfa7)
 for(const s of [-1,1]){
  b(s*1.543,1.649,12.037,.381,3.183,.204,cal)
  b(s*1.729,2.494,13.058,.137,4.446,2.383,cal)
  b(s*1.638,.511,13.138,.047,.286,2.434,negro)
  b(s*1.269,1.512,11.995,.052,2.258,.086,negro)
 }
 b(0,4.692,13.126,3.646,.161,2.646,marfil)
 b(0,4.576,12.165,3.495,.126,.231,0xd4cdc3)
 b(0,4.547,14.374,3.654,.133,.108,0xd2cac1)
 b(0,2.621,11.974,2.6,.042,.092,negro)
 d.cristalClaro(eje-.639,1.503,12.014,1.216,2.176,.043,0x657778,0)
 b(-.019,1.491,12.038,.018,2.162,.036,0x70665c)
 b(-.64,1.568,12.053,1.215,.102,.03,oro)
 b(-.64,1.499,12.056,1.217,.016,.027,negro)
 b(-.062,1.23,12.095,.022,.463,.029,0xccc5b6)
 b(.427,.417,12.218,.548,.038,.324,negro)
 b(-1.231,.627,12.659,.545,.438,.601,marfil)
 d.tronco(eje-1.231,1.185,12.64,.043,.028,1.034,0x886247)
 d.mata(eje-1.231,1.578,12.655,1.051,0,0x5c8444)
 d.mata(eje-1.253,.821,12.692,.652,1.083,0x3a6231)
 d.tronco(eje-.523,.694,12.428,.026,.026,.556,gris)
 d.redondo(eje-.523,.982,12.428,.185,.151,.185,0x8c6651)
 d.mata(eje-.523,1.067,12.428,.736,2.671,0x46642e)
 corona(d,b)
 placa(d)
 antesala(d,b)
 if(d.detalle){
  for(const f of [-1,1]){
   d.viga(eje-.523,1.008,12.428,eje-.523+f*.185,.42,12.435,.012,negro)
   b(-.523+f*.181,.427,12.435,.094,.032,.101,negro)
  }
  for(let k=0;k<8;k++)b(0,.396,12.229+k*.476,3.451,.004,.009,0xaa9b8b)
  for(let k=-3;k<=3;k++)b(k*.486,.396,13.815,.009,.004,3.76,0xaa9b8b)
  b(1.462,1.218,12.241,.158,.59,.184,0x226b5b)
  for(const k of [-1,1]){
   b(k*.952,4.534,12.337,.014,.198,.014,negro)
   d.redondo(eje+k*.952,4.429,12.337,.027,.045,.027,0xf6cc85)
  }
 }
 d.orientar()
}

const suites=destinoPlanta(hotel,'riomar-king-george','King George Suites · acceso histórico',
 'Calle 94 #51B-96 · Altos de Riomar',
 'https://cl.theinformationspot.com/c/barranquilla/hotel/king-george-suites',
 'Placa 51B-96, puerta de cristal, corona y vestíbulo según las fotos. Posición aproximada dentro del frente, sin verificar el uso actual. Altura y demás caras estimadas.',
 mundo(-1.18,25.242),mundo(.237,11.963),[-2704.376,25.375,-1150.98])
const base=suites.dibujar
suites.pisosJuego=0
suites.dibujar=d=>{base(d);portal(d)}
suites.perspectivas.push(
 cam('placa','Corona y placa 51B-96',.189,1.742,16.184,.189,1.742,11.97,74.5),
 cam('recepcion','Vestíbulo desde la puerta',.248,1.817,12.657,.092,1.393,6.437,64),
 cam('sala','Mostrador y espera',-.357,1.676,10.15,.1,1.277,6.24,67))

const vecino=destinoPlanta(fondo,'riomar-94-fondo-med','Pieza de fondo junto a Med Suites',
 'Calle 94 entre las carreras 51B y 52 · Altos de Riomar',
 'https://www.openstreetmap.org/way/683749153',
 'Seis vértices, dos niveles. Alzado provisional. Se conserva el retranqueo tras la zona del muro vegetal, sin atribuir acceso, foto ni vínculo al hotel.',
 [-2705.417,-1148.472],[-2693.7,-1127.331],[-2697.241,21.492,-1132.154])

export const rioKingGeorge=[suites,vecino]
