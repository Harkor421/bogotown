import {patioCastelo50,balconCastelo50,vistasCastelo50} from './villaCastelo50.js'
import {santoralMuestra,reversoGarita,vistasSantoral} from './villaSantoralCasa.js'
import {cota} from './terreno.js'
// Villa Santos. El trazado y las alturas varían de una fila a otra.
// Referencias fotográficas de la zona y límites en villasPatios.md.
// [x,z,rumbo del frente,ancho,fondo,pisos,identificador de la pieza].
// El valor 0 indica una garita central entre los dos carriles de servicio.
const santoral=[
 [-4148.1,-1557.4,-1.93895,8.2,13.1,2,675053652],
 [-4164.1,-1567,-0.3927,3.2,3.7,0,675053156],
 [-4176,-1574.3,1.17809,7.3,10.9,2,676321485],
 [-4187,-1579.6,-0.44179,6.9,13.1,2,676321487],
 [-4194,-1583.4,-0.42951,7.7,12.2,3,676321494],
 [-4209.9,-1590.8,-0.44179,8.8,11.9,3,676321488],
 [-4201.7,-1587.1,-0.42951,8.6,12,3,676321492],
 [-4219.4,-1595.4,-0.44179,11.7,11.5,3,676321490],
 [-4143.6,-1567,-1.93895,8.1,13.2,2,675053653],
 [-4173.2,-1580.9,1.16583,7.3,11,2,676321483],
 [-4170.3,-1587.6,1.16583,7.3,11,2,676321482],
 [-4217.8,-1610.5,-2.00031,9,10.7,3,676321505],
 [-4204.3,-1604.9,1.14128,8.9,10.7,3,676321498],
 [-4139.1,-1576.9,-1.93895,8.1,13.1,2,675053654],
 [-4181.6,-1598.4,-1.9635,10.7,15.1,3,624138779],
 [-4167.3,-1594.2,1.1781,7.3,11.3,2,676321480],
 [-4213.9,-1618.5,-1.98804,8.9,11.1,3,676321507],
 [-4200.4,-1612.9,1.14128,8.9,11,3,676321496],
 [-4134.7,-1586.1,-1.93895,8.1,13.1,2,675053655],
 [-4210.2,-1626.6,-2.00031,8.9,11.2,3,676321509],
 [-4196.7,-1621,1.15355,8.9,11.1,3,676321501],
 [-4130.3,-1595.8,-1.93895,8.2,13.1,2,675053656],
 [-4206.4,-1634.7,-1.98804,8.9,11.3,3,624138763],
 [-4193.7,-1629.4,1.15355,8.9,12.9,3,676321503],
 [-4125.9,-1605.3,-1.93895,8.1,13.2,2,675053657],
 [-4154.2,-1624.6,1.11674,13.6,16.1,1,624138767],
 [-4201.4,-1648.6,-0.09817,9.3,11.8,2,676312366],
 [-4122,-1613.5,-1.93895,8.1,13.1,3,624138777],
 [-4191.1,-1646.9,-0.09817,10.6,13.1,3,624138765],
 [-4180.3,-1644.9,-0.0859,9.9,12.6,2,676312371],
 [-4170.4,-1644,-0.0859,10,12.6,2,676312370],
 [-4147.7,-1636.6,1.53398,7.1,11.8,2,675053155],
 [-4198.8,-1659.8,-1.6567,9.7,11.7,2,676312368],
 [-4160.4,-1643.2,-0.0859,9.9,12.6,2,676312369],
 [-4118.4,-1628.3,-1.60761,10.4,14.5,2,675053158],
 [-4187.6,-1660.8,3.05569,9.1,9.4,2,676312375],
 [-4147.4,-1643.8,1.53398,7.2,11.7,2,676312378],
 [-4178.5,-1659.9,3.05569,9.1,9.4,2,676312374],
 [-4169.4,-1659.1,3.05569,9.2,9.3,2,676312373],
 [-4147.1,-1650.9,1.53398,7.1,11.7,2,676312377],
 [-4160.3,-1658.4,3.05569,9.2,9.3,2,676312372],
 [-4116.7,-1639.7,-1.59534,10.4,14.5,2,675053159],
 [-4146.8,-1658,1.53398,7.1,11.8,2,676312376],
 [-4115.4,-1651,-1.59534,10.4,14.5,3,624138775]
]
const castelo=[
 [-4120.1,-1541.7,-0.45406,5.1,6.9,0,707107811],
 [-4131.4,-1549.8,1.12901,10.2,15.5,2,624138783],
 [-4106,-1539,-2.01258,7.8,13.6,3,676311798],
 [-4102.6,-1546,-2.01258,7.7,13.4,3,676311799],
 [-4126.8,-1560.2,1.12901,12.6,16.1,2,676311641],
 [-4099.5,-1553.3,-2.02485,7.6,12.7,3,676311624],
 [-4122.2,-1570.7,1.12901,10.3,15.5,2,676311640],
 [-4096,-1560.7,-2.02485,7.6,12.7,3,676311625],
 [-4118.1,-1580.1,1.11674,10.3,14.7,2,676311639],
 [-4091.8,-1567.9,-2.02485,7.6,12.8,3,676311626],
 [-4087.9,-1575.5,-2.02485,7.7,12.7,3,676311627],
 [-4113.8,-1589.4,1.12901,10.4,14.4,2,676311638],
 [-4084.5,-1583.3,-1.9635,7.5,12.8,3,676311628],
 [-4109.4,-1598.7,1.12901,10.3,14.4,2,676311637],
 [-4081,-1591.2,-2.01258,7.7,12.1,3,676311629],
 [-4105,-1607.9,1.11674,10.3,14.4,2,676311636],
 [-4077.9,-1599,-2.0494,7.7,12.1,3,676311630],
 [-4100.7,-1617.6,1.1781,11.7,14.3,2,676311635],
 [-4074.9,-1606.1,-2.03713,7.3,12.1,3,676311631],
 [-4071,-1612.7,-2.02485,7.7,11.4,3,676311632],
 [-4099,-1628.3,1.49717,7.2,14.3,3,676311642],
 [-4067.6,-1619.6,-2.02485,7.6,11.4,3,676311633],
 [-4098.5,-1635.5,1.49717,7.2,14.3,3,676311643],
 [-4097.9,-1642.7,1.49717,7.2,14.3,3,676311644],
 [-4063.4,-1626.6,-2.03713,7.6,11.4,3,676311634],
 [-4097.3,-1649.9,1.49717,7.2,14.3,3,624138781],
 [-4056,-1639.1,-.51,8.5,10.4,1,624138786]
]
const blanco=0xf6f4ee,arena=0xe4ceae,crema=0xf2e7d4,teja=0xb45d40,
 barro=0x994931,ladrillo=0xcd8558,gris=0x7b7771,metal=0xe6e8e3,
 sombra=0x2f3639,vidrio=0x53727a,madera=0x733f2c,verde=0x3e612d
const {cos,PI}=Math

function base(d,x,z,a){
 d.orientar(x,z,a)
 return (u,y,v,w,h,f,t=blanco)=>d.caja(u,y,v,w,h,f,0,t)
}

function garita(d,b,w,f,s){
 const v=f*.5
 const retranqueo=s?.36:0
 if(s)reversoGarita(d,b)
 b(retranqueo/2,-.38,0,w-retranqueo,2.98,f,s?arena:crema)
 b(retranqueo/2,1.86,0,w-retranqueo-.07,1.55,f-.07,vidrio)
 b(0,2.71,0,w+.42,.22,f+.51)
 d.tejado(0,2.8,0,w+.62,.97,f+.76,s?teja:barro)
 for(const k of [-1,1]){
  if(s&&k===-1)continue
  b(k*(w*.5-.133),1.86,0,.2,1.61,.213)
  for(const j of [-1,1])b(k*(w*.5-.13),1.87,j*(v-.13),.27,1.61,.27)
 }
 if(!d.detalle)return
 b(retranqueo/2,1.1,0,w-retranqueo+.17,.081,f+.16,gris)
 b(retranqueo/2,2.56,0,w-retranqueo+.18,.08,f+.21,sombra)
 for(const k of [-1,1])b(k*w*.188,1.82,v,.051,1.49,.083,metal)
 b(retranqueo/2,1.56,v,w-retranqueo,.074,.083,metal)
}

// Las fotos de la 50 muestran las hojas blancas con un travesaño
// en zigzag. El nombre está en el muro a la derecha del ingreso.
function portadaSantoral(d){
 const b=base(d,-4164.6,-1555.9,-.419139)
 const piedra=0xe9d3ad,sillar=0xe1c6a4,laton=0xd8b377,
       hierro=0x353335,cal=0xf0f0e9,cobre=0xa95e47
 for(const x of [0,-7.21]){
  d.adoquin(x,3.037,4.798,7.54,0x858281)
  for(const s of [-1,1]){
   const u=x+1.191*s
   d.adoquin(x+2.477*s,3.037,.151,7.54,0xd5c6aa)
   for(const y of [.144,.789,1.99])b(u,y,.144,2.371,.068,.101,cal)
   for(const j of [-1,1])b(u+j*1.146,1.147,.124,.089,2.094,.114,cal)
   if(!d.detalle)continue
   for(let j=1;j<13;j++){
    const v=u+(j-6.5)*.181
    b(v,1.041,.118,.046,1.803,.05,cal)
    if(j%2===0)b(v,2.071,.118,.049,.204,.056,cal)
    if(j<12)d.viga(v,j%2?1.814:1.324,.161,v+.181,j%2?1.324:1.814,.161,.038,cal)
   }
   for(const y of [.533,1.842])b(u+1.123*s,y,.199,.148,.054,.051,gris)
  }
 }
 // Pilarado de piedra con farol y remates en planos escalonados.
 for(const [x,w] of [[-9.807,.456],[-3.606,2.391],[2.963,1.212],[6.579,.483],[8.639,.563]]){
  b(x,.806,-.013,w,3.394,.758,piedra)
  b(x,2.514,-.021,w+.086,.103,.862,crema)
  b(x,2.606,-.015,w+.159,.086,.941,sillar)
  if(!d.detalle)continue
  for(let j=0;j<6;j++)b(x,.259+j*.39,.371,w,.011,.024,0xc2a889)
  b(x,2.157,.448,.238,.449,.082,hierro)
  b(x,2.194,.596,.219,.329,.211,0xffeac0)
  for(const j of [-1,1])b(x+.109*j,2.195,.696,.021,.354,.022,hierro)
  for(const y of [1.997,2.374])b(x,y,.558,.292,.052,.289,hierro)
  d.tejado(x,2.411,.554,.352,.143,.316,hierro)
 }
 b(-3.612,1.245,.411,.224,.329,.063,0x3d4341)
 b(-3.612,1.316,.447,.161,.085,.029,0x151c1a)
 // Entre el paño terracota y el último pilar se ve una celosía.
 b(4.941,.787,-.04,2.847,2.724,.518,cobre)
 b(4.947,2.187,-.043,2.888,.099,.597,0xb57c5d)
 b(7.58,.41,-.087,1.576,1.524,.582,arena)
 b(7.562,1.726,-.092,1.741,1.111,.308,0x60533c)
 if(d.detalle){
  for(let j=-3;j<=3;j++){
   const u=7.56+j*.257
   d.viga(u-.12,1.26,.112,u+.12,1.711,.112,.029,arena)
   d.viga(u+.12,1.711,.112,u-.12,2.164,.112,.029,arena)
   d.viga(u+.12,1.26,.112,u-.12,1.711,.112,.029,arena)
   d.viga(u-.12,1.711,.112,u+.12,2.164,.112,.029,arena)
  }
  // Insignia de color latón. La forma fina no se distingue en la miniatura.
  for(const s of [-1,1]){
   d.viga(4.933,1.507,.267,4.933+.35*s,1.701,.267,.039,laton)
   d.viga(4.933+.35*s,1.701,.267,4.933,1.923,.267,.039,laton)
  }
  d.panel(4.935,1.712,.283,0,.482,.344,'santoral-inicial',g=>{
   g.textAlign='center';g.textBaseline='middle';g.fillStyle='#f5d494'
   g.font='italic 115px Georgia,serif';g.fillText('S',512,65,993)
  })
  d.panel(4.946,1.139,.257,0,2.265,.366,'santoral-frente',g=>{
   g.textAlign='center';g.textBaseline='middle';g.font='600 108px Georgia,serif'
   g.fillStyle='#643422';g.fillText('Santoral',516,71,992)
   g.fillStyle='#e6c795';g.fillText('Santoral',512,65,992)
  })
 }
 b(6.216,-.264,.917,5.248,.869,1.452,piedra)
 b(6.213,.162,.915,5.035,.075,1.288,0x695c42)
 for(const x of [3.914,4.498,5.378,5.984,6.567,7.705,8.15]){
  d.esfera(x,.318,.754,.433,.262,.398,0x416131)
  if(!d.detalle)continue
  for(let j=0;j<8;j++)d.mata(x,.214,.949,.475+.209*cos(j+3*x),j*PI/4,j%2?0x6f8a37:0x3d6d33)
 }
 d.arbol(6.983,-1.91,7.032,'almendro')
 d.arbol(2.134,-1.935,5.368,'palma')
 d.arbol(-12.689,-1.289,6.59,'almendro')
}

function entradaCastelo(d){
 const b=base(d,-4118.4,-1534.5,-.447135)
 const otro=-8.77,tono=crema,acero=0x435054
 // Las vías de entrada y salida figuran por separado en el mapa.
 for(const eje of [0,otro]){
  d.adoquin(eje,3.037,4.798,7.54,0xb59883)
  for(const lado of [-1,1])d.adoquin(eje+lado*2.478,3.037,.151,7.54,0xd6c7ac)
  for(const k of [-1,1]){
   const u=eje+k*2.609
   b(u,.47,-.094,.455,3.576,.637,tono)
   b(u,2.285,-.094,.55,.13,.726)
   b(u,.348,-.094,.5,.545,.703,ladrillo)
  }
  for(const u of [-2.38,0,2.38])b(u+eje,1.191,.11,.077,2.03,.105,acero)
  for(const h of [.226,1.091,2.122])b(eje,h,.119,4.83,.063,.101,acero)
  if(!d.detalle)continue
  for(let i=1;i<28;i++){
   if(i===14)continue
   const u=eje+(i-14)*.17
   b(u,1.181,.11,.034,1.894,.044,acero)
   if(i%2===0)d.tronco(u,2.209,.11,.04,.009,.129,acero)
  }
 }
 // Rótulos orientativos. No se dispone de una foto frontal del nombre.
 b(5.711,.475,0,5.83,3.236,.663,tono)
 b(5.711,2.114,0,5.95,.169,.866)
 b(5.711,.681,.352,5.71,1.298,.081,ladrillo)
 b(5.711,1.333,.38,5.73,.097,.113)
 b(8.77,.474,0,.451,3.579,.773,tono)
 b(8.77,2.287,0,.532,.126,.906)
 if(d.detalle){
  d.panel(5.751,1.729,.37,0,4.735,.581,'castelo-nombre',g=>{
   g.textAlign='center';g.textBaseline='middle';g.fillStyle='#3d3126'
   g.font='600 99px Georgia,serif'
   g.fillText('VILLA CASTELO',512,69,988)
  })
  d.panel(5.751,1.121,.427,0,2.591,.346,'castelo-dir',g=>{
   g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fffcf2'
   g.font='600 102px system-ui'
   g.fillText('50 · 107-40',512,68,976)
  })
 }
 for(const [x,v,h] of [[8.2,-1.64,6.21],[3.62,-1.53,5.38],[otro-3.52,-1.21,6.32]])
  d.arbol(x,v,h,'palma')
 b(5.714,-.319,.969,5.767,1.072,.837)
 b(5.714,.216,.969,5.545,.113,.708,verde)
 if(d.detalle)for(let j=0;j<15;j++){
  const u=3.179+.356*j
  d.esfera(u,.359,.947,.305,.225+.112*cos(3*j),.331,j%3?verde:0x759034)
  if(j%3===1)d.esfera(u,.629,.929,.142,.132,.135,0xe5af4b)
 }
}

// Dos variantes de las hileras de dúplex. Las fotos muestran el lado interior
// de los vanos, sin identificar números de casa. Ver villasPatios.md.
const filaCastelo=new Set([676311639,676311638,676311637,676311636])

function entradaSantoral(d,b,w,v){
 // La foto mira hacia la calle. Al mirar desde fuera, la puerta queda
 // a la derecha de las dos ventanas estrechas.
 const puerta=w*.388,tono=0xd8be9e
 b(puerta,1.249,v+.037,1.207,2.338,.113,0xa99a85)
 b(puerta,1.229,v+.108,1.097,2.263,.084,tono)
 b(puerta,.042,v+.352,1.45,.263,.694,arena)
 for(const u of [w*.149,w*.249]){
  d.ventanaArco(u,1.561,v+.048,.752,1.824,.105,blanco)
  d.ventanaArco(u,1.554,v+.119,.668,1.707,.068,vidrio)
  if(!d.detalle)continue
  b(u,.676,v+.137,.818,.079,.279,blanco)
  for(const k of [-1,0,1])b(u+k*.165,1.547,v+.18,.025,1.592,.025,metal)
  for(const h of [1.205,1.775])b(u,h,v+.184,.686,.029,.029,metal)
 }
 if(!d.detalle)return
 b(puerta-.429,1.198,v+.174,.088,.301,.059,sombra)
 b(puerta-.367,1.214,v+.212,.172,.041,.039,sombra)
 b(puerta-.426,.938,v+.184,.063,.092,.045,sombra)
 b(puerta,2.651,v+.342,w*.2,.153,1.269,blanco)
 b(puerta,2.563,v+.441,.142,.038,.134,0xffe6b7)
 d.tejado(puerta,2.726,v+.341,w*.206,.336,1.367,teja)
}

function patioCastelo(d,b,w,v){
 // Dos paños correderos hacia el patio. El primer piso mira hacia -Z.
 for(const lado of [-1,1]){
  const u=lado*w*.214,ancho=w*.37
  b(u,1.392,-v-.025,ancho,2.551,.093,metal)
  b(u,1.378,-v-.092,ancho-.15,2.431,.073,0x6d8b91)
  b(u,1.377,-v-.146,.063,2.465,.06,metal)
  if(!d.detalle)continue
  b(u,.123,-v-.164,ancho+.087,.093,.271,blanco)
  b(u,2.664,-v-.122,ancho+.131,.091,.215,blanco)
  b(u+lado*.086,1.243,-v-.178,.031,.234,.034,sombra)
 }
 // Vista desde el estudio. Ventana de dos hojas con protección horizontal.
 b(0,4.513,-v-.036,2.307,1.371,.106,metal)
 b(0,4.513,-v-.111,2.205,1.26,.076,vidrio)
 b(0,4.513,-v-.171,.054,1.297,.051,metal)
 if(!d.detalle)return
 for(const h of [4.171,4.496,4.821])b(0,h,-v-.216,2.217,.029,.033,metal)
 b(0,3.826,-v-.142,2.397,.075,.229,blanco)
}

// En la vista aérea de GHL se distinguen seis traseras de Santoral
// detrás de la fila con arcos de Castelo. Las medianeras dan el ritmo.
// Los índices cuentan desde la carrera 50, no son números de casa.
const vistaPatio=[675053652,675053653,675053654,675053655,675053656,675053657]
const vistaFrente=[624138783,676311641,676311640,676311639,676311638,676311637,676311636]
const cal=0xf5f0e5,marfil=0xebe5d9,agua=0x479a9e,azul=0x285861
const terracotas=[0xc16b4b,0xbf6445,0xb96145,0xc87151,0xbe674a,0xb85e42,0xc76b4b]
function dosAguas(d,b,w,f,i,s){
 const ancho=s?[9.57,10.53,10.42,10.33,10.36,9.17][i]:w+.101
 const h=s?1.627:1.877,l=f+.733
 const tono=terracotas[s?5-i:i],x=s&&i===0?-.531:0
 b(x,6.037,0,ancho,.177,l-.087,cal)
 d.tejado(x,6.121,0,ancho,h,l,tono,true)
 if(!d.detalle)return
 // Remate de cumbrera y tapajuntas claros en las uniones visibles.
 d.viga(x-ancho*.5,6.141+h,0,x+ancho*.5,6.141+h,0,.089,tono)
 if(s||i===2||i===3||i===4)for(const lado of [-1,1]){
  const u=x+(s?-1:1)*ancho*.494
  d.viga(u,6.147,l*.5*lado,u,6.159+h,0,.087,s?marfil:cal)
 }
}

function ventanaPatio(d,b,x,y,z,w,h,t){
 b(x,y,z,w+.147,h+.124,.133,cal)
 d.cristalClaro(x,y,z+.077,w,h,.061,t)
 if(!d.detalle)return
 b(x,y,z+.121,.051,h,.051,metal)
 b(x,y+h*.243,z+.122,w,.045,.042,metal)
 b(x,y-h*.5-.048,z+.046,w+.165,.073,.291,marfil)
}

function dorsoSantoral(d,b,w,v,i){
 // Segundo nivel por el lado contiguo a Castelo. El primer nivel
 // queda tras otras cubiertas y conserva la tipología de zona.
 const vidrio=i%3?0x485459:0x596b70
 for(const k of [-1,1]){
  const u=w*(k*.237+(i===2?.032:0))
  const l=w*(k<0?.202:.255)
  b(u,4.607,-v-.038,l+.17,1.492,.122,cal)
  d.cristalClaro(u,4.605,-v-.107,l,1.327,.049,vidrio)
  if(!d.detalle)continue
  b(u,4.605,-v-.142,.054,1.335,.046,metal)
  b(u,3.906,-v-.113,l+.192,.086,.268,marfil)
  if(k===1)b(u,4.983,-v-.144,l,.048,.043,metal)
 }
 b(0,2.951,-v-.039,w,.157,.194,marfil)
 if(d.detalle){
  b(0,1.538,-v-.045,w*.364,1.366,.134,vidrio)
  b(0,1.538,-v-.138,.058,1.368,.054,metal)
 }
}

function frenteCastelo(d,b,w,v,i,x,z,a){
 const mirador=i===2||i===3||i===6
 const lado=i===3||i===6?-1:1
 const u=lado*w*(mirador?.231:.124),fondo=mirador?1.145:.762
 const l=mirador?3.245:2.311,ala=-lado*w*.213
 const t=i===3?0x7bb9b2:agua
 // En la imagen cada grupo de ventanas comparte un alero con la casa
 // vecina. El color fuerte se concentra en los tres miradores altos.
 b(ala,1.231,v+.025,w*.453,2.57,.211,0x776e62)
 b(ala,1.159,v+.123,w*.427,2.374,.097,i===1?0xc5c1b5:0xaaa396)
 b(ala,2.631,v+.365,w*.477,.253,1.043,cal)
 b(u,1.308,v+.032,1.363,2.588,.145,sombra)
 b(u,1.294,v+.115,1.076,2.479,.086,madera)
 for(const k of [-1,1]){
  const j=u+k*(l*.5-.126)
  b(j,1.361,v+fondo-.185,.258,2.879,.354,cal)
  b(j,.28,v+fondo-.185,.316,.796,.41,marfil)
 }
 d.dintel(u,2.472,v+fondo-.186,l-.496,.771,.352,0,cal)
 b(u,2.897,v+fondo*.47,l+.193,.185,fondo+.146,cal)
 ventanaPatio(d,b,ala,4.551,v+.057,w*.232,1.317,mirador?0x8eabad:0x5c7277)
 if(mirador){
  b(u,4.462,v+.337,l,2.969,.756,t)
  d.ventanaArco(u,4.534,v+.749,l-.337,2.514,.103,cal)
  d.ventanaArco(u,4.491,v+.826,l-.546,2.372,.098,azul)
  b(u,3.306,v+.901,l-.127,.583,.155,t)
  b(u,3.641,v+.93,l-.101,.099,.176,cal)
  // El frontón es perpendicular a la cumbrera de la hilera.
  for(const k of [-1,1]){
   const j=u+k*(l*.5-.124)
   b(j,4.526,v+.827,.215,3.037,.317,cal)
   d.viga(u,6.573,v+1.041,u+k*(l*.5+.196),5.973,v+1.041,.137,cal)
  }
  d.orientar(x,z,a+PI*.5)
  d.tejado(-v-.053,5.97,u,2.12,.689,l+.423,terracotas[i],true)
  d.orientar(x,z,a)
  if(d.detalle){
   for(const k of [-1,1])b(u+k*.468,4.557,v+.901,.059,2.019,.057,metal)
   b(u,4.832,v+.902,l-.561,.061,.066,metal)
  }
 }else{
  // Cuerpos blancos de menor vuelo, con un hueco estrecho junto al paño ancho.
  b(u,4.435,v+.315,l,2.877,.792,cal)
  if(i===0){
   // Ventana estrecha de la fila opuesta al balcón de la esquina.
   d.ventanaArco(u,4.526,v+.731,.998,1.779,.132,cal)
   d.ventanaArco(u,4.471,v+.814,.801,1.536,.11,0x577d86)
   b(u,4.617,v+.887,.805,.059,.071,cal)
   b(u,3.672,v+.871,.963,.087,.122,cal)
  }else ventanaPatio(d,b,u,4.588,v+.714,.831,1.472,0x44575e)
  d.tejado(u,2.967,v+.527,l+.388,.491,1.422,terracotas[i])
  d.tejado(u,5.854,v+.414,l+.398,.532,1.552,terracotas[i])
 }
 if(!d.detalle)return
 for(let j=1;j<=4;j++)b(ala,j*.479,v+.181,w*.421,.027,.028,gris)
 b(u,1.129,v+.173,.076,.235,.048,0xb29455)
 b(u,.057,v+.511,1.951,.209,1.145,marfil)
 b(ala,3.154,v+.192,w*.468,.094,.487,cal)
 // Setos interrumpidos junto al paso de ingreso.
 const borde=lado*(w*.5-.752)
 b(borde,.041,v+.529,1.236,.573,.981,marfil)
 for(const k of [-1,0,1])d.esfera(borde+k*.401,.536,v+.525,.309,.383,.358,k?0x476333:0x628337)
}

// Dos tramos del jardín longitudinal de Castelo. El hueco central
// coincide con el primer paso transversal entre las dos calzadas.
function jardinCastelo(d){
 const b=base(d,-4107.5,-1566.7,1.129)
 for(const u of [-21,-10,8,19,27,35])d.arbol(u,.188,4.895+.966*cos(u),u===-10||u===27?'palma':'almendro')
 if(!d.detalle)return
 for(const [x,w] of [[-13.6,19.36],[20,32.43]]){
  b(x,-.118,.034,w,.414,2.437,marfil)
  b(x,.098,.034,w-.22,.078,2.228,0x667841)
  const n=Math.ceil(w*.62)
  for(let i=0;i<n;i++){
   const u=x+((i+.5)/n-.5)*w
   d.esfera(u,.374,.577*cos(i*4.21),.853,.548+.161*cos(i),.641,i%3?0x426636:0x688440)
   if(i%3!==2)d.mata(u,.201,-.362,1.042+.31*cos(i*1.71),i*1.752,0x52813e)
  }
 }
}

// El vaso común de Castelo es la planta 624138788 en suelos.bin.
// El patio de la 50 tiene otras referencias y un vaso propio en villaCastelo50.js.
function piscinaCastelo(d){
 if(!d.detalle)return
 const b=base(d,-4070.7,-1647.35,-.454)
 b(0,-.036,0,12,.374,9.4,0xcbbb9f)
 d.losa(0,.157,0,11.98,9.38,(g,W,H)=>{
  g.scale(W/11.98,H/9.38);g.translate(5.99,4.69)
  g.fillStyle='#ebdfcc';g.fillRect(-6,-4.7,12,9.4)
  g.beginPath()
  for(let i=-9;i<=9;i++){
   g.moveTo(.637*i,-4.7);g.lineTo(.637*i,4.7)
   g.moveTo(-6,.637*i);g.lineTo(6,.637*i)
  }
  g.lineWidth=.019;g.strokeStyle='#cdbca8';g.stroke()
  g.beginPath()
  g.moveTo(-4.127,3.628);g.lineTo(-4.069,-2.410);g.lineTo(4.607,-2.415)
  g.lineTo(4.176,.577);g.lineTo(2.541,3.155);g.closePath()
  g.lineJoin='round';g.lineWidth=.744;g.strokeStyle='#fff6e5';g.stroke()
  g.lineWidth=.126;g.strokeStyle='#56b9cd';g.stroke()
  const grad=g.createLinearGradient(1,-2,-2,3)
  grad.addColorStop(0,'#1396b5');grad.addColorStop(.57,'#48bdd1');grad.addColorStop(1,'#188dab')
  g.fillStyle=grad;g.fill()
 },true)
 for(const [u,v,h] of [[-4.38,-5.116,6.48],[-1.117,-5.147,7.05],[2.856,-5.07,6.19]]){
  d.arbol(u,v,h,'palma')
  for(const s of [-1,1])d.mata(u+s*.456,.013,v,.996,h+s,0x516f39)
 }
 for(const u of [-3.535,-2.933]){
  d.viga(u,.032,-2.827,u,.857,-2.827,.031,metal)
  d.viga(u,.857,-2.827,u,.913,-2.349,.031,metal)
  d.viga(u,.913,-2.349,u,.128,-2.198,.031,metal)
 }
 b(0,.247,-5.717,12.418,.791,.323,crema)
}

// En la foto tomada durante la construcción de Castellana 51 se
// distinguen trece cubiertas de teja sobre muros blancos frente al patio.
const filaHotel=new Set([676311798,676311799,676311624,676311625,676311626,676311627,
 676311628,676311629,676311630,676311631,676311632,676311633,676311634])
// Centro local sobre el faldón, ancho, profundidad, columnas y filas.
// La posición se aproxima por tramos de la hilera, no por dirección postal.
const paneles=new Map([
 [676311633,[.11,2.716,3.77,4.08,4,2]],
 [676311632,[.42,2.612,4.44,3.92,4,2]],
 [676311631,[.02,2.673,4.54,4.06,4,2]],
 [676311630,[-.35,2.717,4.21,4.06,4,2]],
 [676311627,[-.14,2.874,4.18,3.71,4,2]],
 [676311625,[-.33,2.703,4.51,3.59,4,2]],
 [676311624,[.26,2.632,4.24,3.54,4,2]],
 [676311636,[-.88,3.162,6.91,4.857,6,3]],
 [676311641,[-.47,2.836,4.57,4.08,4,2]],
 [676312372,[-13.592,1.911,5.849,3.289,5,2]],
 [676312373,[-4.639,-2.314,6.693,2.414,6,1]],
 [676312376,[10.98,2.56,4.765,3.481,4,2]],
 [676321492,[6.49,-3.584,6.614,3.754,6,2]]
])

function mallaPaneles(T,grupos){
 // Una textura de módulo solar y una malla por conjunto y celda.
 const W=64,H=96,pixeles=new Uint8Array(W*H*4)
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const marco=x<2||x>=W-2||y<2||y>=H-2
  const luz=(y%12===0||x%11===0?19:0)+Math.floor(13*y/H)
  pixeles.set(marco?[142,151,157,255]:[26+luz,39+luz,63+luz,255],(y*W+x)*4)
 }
 const map=new T.DataTexture(pixeles,W,H,T.RGBAFormat)
 map.colorSpace=T.SRGBColorSpace;map.generateMipmaps=true;map.anisotropy=4
 map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;map.needsUpdate=true
 const xyz=[],uv=[],idx=[]
 for(const {x,y,z,a,l,h,id} of grupos){
  const [u,v,b,f,n,m]=paneles.get(id)
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){
   const inicio=xyz.length/3
   for(const [s,t] of [[0,0],[0,1],[1,1],[1,0]]){
    const X=u+b*((i+s)/n-.5),Z=v+f*((j+t)/m-.5)
    xyz.push(x+cos(a)*X+Math.sin(a)*Z,y+h*(1-2*Math.abs(Z)/l)+.076,z-Math.sin(a)*X+cos(a)*Z)
    uv.push(s,t)
   }
   idx.push(inicio,inicio+1,inicio+2,inicio,inicio+2,inicio+3)
  }
 }
 const geometria=new T.BufferGeometry()
 geometria.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 geometria.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geometria.setIndex(idx);geometria.computeVertexNormals()
 return {geometria,map}
}

function dibujarPaneles(d,techos){
 d.orientar()
 const grupos=new Map()
 for(const t of techos){
  const clave=Math.floor(t.x/256)*1000+Math.floor(t.z/256)
  if(!grupos.has(clave))grupos.set(clave,[])
  grupos.get(clave).push(t)
 }
 for(const g of grupos.values()){
  // Anclaje al centro de la primera casa. El relieve de las demás
  // se fija al de su tejado, independientemente de la cámara.
  const {x,z}=g[0]
  d.orientar(x,z)
  d.superficie(0,0,0,'Villa Santos · paneles solares',T=>mallaPaneles(T,g.map(p=>({
   ...p,x:p.x-x,z:p.z-z,y:cota(p.x,p.z)-cota(x,z)+p.y
  }))))
 }
 d.orientar()
}

function piscinaSantoral(d){
 if(!d.detalle)return
 // Los seis vértices coinciden con la silueta de suelos.bin 624138769.
 // La losa se dibuja sobre el mismo vaso y solo a corta distancia.
 const b=base(d,-4170.65,-1617.65,-.459)
 b(1.545,-.048,.694,17.928,.388,10.732,0xd8c9b3)
 d.losa(1.545,.152,.694,17.91,10.712,(g,W,H)=>{
  g.scale(W/17.91,H/10.712);g.translate(7.41,4.662)
  g.fillStyle='#e3d7c6';g.fillRect(-7.41,-4.662,17.91,10.712)
  g.strokeStyle='#cdbaa7';g.lineWidth=.013
  for(let i=-12;i<=17;i++){
   g.beginPath();g.moveTo(.625*i,-4.67);g.lineTo(.625*i,6.06);g.stroke()
   g.beginPath();g.moveTo(-7.42,.625*i);g.lineTo(10.51,.625*i);g.stroke()
  }
  g.beginPath()
  const p=[[6.24,.32],[4.64,-3.13],[-.15,-1.99],[-3.99,-2.55],[-5.57,1.25],[.94,4.05]]
  for(const [i,[x,z]] of p.entries()){
   if(i)g.lineTo(x,z)
   else g.moveTo(x,z)
  }
  g.closePath();g.lineJoin='round'
  g.strokeStyle='#faf6e9';g.lineWidth=.847;g.stroke()
  g.strokeStyle='#82ccde';g.lineWidth=.184;g.stroke()
  g.save();g.clip()
  const agua=g.createLinearGradient(-4.4,-2,3.24,3.57)
  agua.addColorStop(0,'#187dbe');agua.addColorStop(.49,'#28adc9');agua.addColorStop(1,'#216fa7')
  g.fillStyle=agua;g.fillRect(-7,-4.21,14,9)
  g.restore()
  // El vaso redondo se distingue al otro lado de la pasarela clara.
  g.beginPath();g.arc(7.733,3.372,2.094,0,2*PI);g.closePath()
  g.lineWidth=.747;g.strokeStyle='#faf6e9';g.stroke()
  g.fillStyle='#3496bc';g.fill()
  g.lineWidth=.128;g.strokeStyle='#6ac5d6';g.stroke()
 },true)
 for(const [x,z,h] of [[-8.341,-2.646,6.72],[-7.89,2.869,5.39],[3.068,-5.701,6.12]]){
  d.arbol(x,z,h,'palma')
  for(let i=-2;i<=2;i++)d.mata(x+i*.412,.018,z,1.192-.041*i,i*.987,0x597637)
 }
}

// El chaflán aparente del extremo de la 51B son dos planos distintos
// de la cartografía. Conservar el escalón de 1,7 m en las dos plantas.
function esquina51B(d){
 d.tejado(0,6.154,.034,10.007,1.153,12.049,0xc47354)
 d.planta('santoral-368',0,0,0,0,1,b=>{
  b(-1.997,2.21,.013,5.615,7.573,11.593,0xeee3d6)
  b(2.839,2.21,.895,4.029,7.573,9.911,0xf2e6da)
  b(0,6.062,.034,9.914,.195,11.947,cal)
  b(-4.793,2.952,0,.658,.187,11.572,cal)
  for(const v of [-2.887,.046,2.961]){
   b(-4.825,4.512,v,.114,1.271,2.271,0x575f60)
   b(-4.827,1.424,v,.133,2.618,2.475,0x51473d)
   if(!d.detalle)continue
   b(-4.88,3.837,v,.223,.092,2.397,cal)
   b(-4.89,4.865,v,.041,.052,2.269,cal)
   for(const s of [-1,1])b(-4.896,4.504,v+s*.444,.045,1.278,.047,metal)
  }
  if(!d.detalle)return
  for(const u of [-2.578,.146,2.872]){
   b(u,4.418,5.856,1.847,1.417,.082,0x5f7172)
   b(u,1.424,5.85,1.72,1.689,.107,0x6d6358)
  }
  for(const v of [-4.341,-1.424,1.458,4.406])b(-4.977,1.326,v,.414,3.148,.231,marfil)
  b(2.684,4.503,-4.132,2.146,1.391,.125,0x537079)
  b(2.706,1.33,-4.136,2.694,2.419,.132,0x5b4f47)
  b(2.914,2.755,-4.69,3.97,.092,1.468,0xb57455)
  b(-2.018,5.831,-5.828,5.517,.274,.132,marfil)
 })
}

function costado51B(d,id){
 const alta=id===624138765,h=alta?9.171:6.122,w=alta?10.579:9.286,f=alta?12.999:11.712
 d.tejado(0,h,0,w+.271,alta?1.465:1.151,f+.428,alta?0xb86a4c:0xbf7055)
 d.planta('santoral-costado-'+id,0,0,0,0,1,b=>{
  b(0,h*.5-1.085,0,w,h+1.855,f,alta?marfil:0xe8ddcc)
  b(0,h-.132,0,w+.178,.268,f+.319,cal)
  for(const u of [-.227*w,.227*w]){
   b(u,1.383,f*.5,w*.388,2.709,.229,u<0?0x6c5646:0xe7dbcc)
   for(let i=1;i<(alta?3:2);i++){
    b(u,1.482+i*3,f*.5,w*.261,1.443,.185,0x537172)
    if(d.detalle)b(u,1.482+i*3,f*.5+.107,.077,1.45,.049,metal)
   }
  }
  if(!alta){
   for(const v of [-2.884,.17,3.216]){
    b(-4.648,4.558,v,.11,1.428,1.864,0x4a6561)
    if(d.detalle)b(-4.742,3.811,v,.256,.115,2.007,cal)
   }
  }else{
   b(.208,7.272,-f*.5,5.297,1.375,.124,0x51433e)
   if(d.detalle)for(const u of [-1,0,1])b(.203+u*1.313,7.255,-f*.5-.115,.075,1.362,.059,cal)
  }
  if(d.detalle)b(0,2.795,f*.5+.046,w-.11,.201,.943,cal)
 })
}

// Cubierta aislada junto al vaso. La foto de GHL deja ver el paño
// lateral claro y la sombra del alero. El uso del interior se desconoce.
function lateralAgua(d){
 const u=-2.657,v=-.896,w=9.268,l=13.892
 d.tejado(u,5.489,v,w,1.445,l,0xc97052)
 d.tejado(4.247,3.241,.026,5.117,.698,15.714,0xb86546)
 d.planta('santoral-lateral-agua',0,0,0,0,1,b=>{
  b(u,1.902,v,8.109,7.037,12.679,0xecd4ba)
  b(u,5.354,v,9.024,.277,13.645,cal)
  b(4.102,.723,.026,4.773,4.97,15.076,marfil)
  b(4.13,3.184,.026,4.898,.139,15.408,cal)
  b(u,2.454,5.497,7.891,4.967,.273,0xd6b69d)
  b(u,1.649,5.671,2.463,2.786,.194,0x583c36)
  for(const z of [-5.364,-2.391,.582,3.555]){
   b(-6.686,2.165,z,.114,3.419,2.645,0x5f5750)
   if(!d.detalle)continue
   for(const s of [-1,1])b(-6.76,2.117,z+.647*s,.095,3.304,1.243,0x547071)
   b(-6.83,3.007,z,.061,.064,2.681,arena)
  }
  for(let i=0;i<=4;i++)b(-6.863,1.847,-6.85+2.973*i,.532,6.879,.315,marfil)
  if(!d.detalle)return
  b(-6.88,.137,v,.868,.384,12.617,0xcdac89)
  b(u,1.673,5.782,.077,2.702,.036,0xaa8165)
  b(u,3.16,5.698,2.71,.122,.515,marfil)
  for(const z of [-5.046,-.617,4.175])b(6.517,1.691,z,.081,1.577,2.017,0x507375)
  for(const s of [-1,1]){
   b(u,5.46,v+6.913*s,9.189,.089,.105,barro)
   b(u+4.6*s,5.46,v,.105,.089,13.779,barro)
  }
 })
}

// Pieza 779, separada por árboles de la otra orilla. Los huecos
// inferiores y el portón son provisionales, como en las casas vecinas.
function alOtroLado(d){
 d.tejado(0,9.127,0,11.208,1.125,15.363,0xc47958)
 d.planta('santoral-junto-arboles',0,0,0,0,1,b=>{
  b(0,3.44,0,10.693,11.124,15.01,0xf2e4d5)
  b(0,9,0,11.04,.256,15.206,marfil)
  b(-2.262,1.273,7.549,4.682,2.526,.172,0x6d5950)
  b(1.405,1.234,7.578,1.386,2.473,.221,0x885743)
  for(const h of [4.516,7.436]){
   for(const x of [-2.971,1.698])b(x,h,7.549,2.527,1.696,.168,0x567375)
   for(const z of [-5.54,-1.819,1.986,5.647]){
    b(-5.37,h,z,.095,1.592,1.823,0x5c7173)
    if(d.detalle){
     b(-5.454,h,z,.111,1.627,.065,cal)
     b(-5.423,h-.831,z,.25,.087,2.024,marfil)
    }
   }
  }
  if(!d.detalle)return
  b(0,2.898,7.61,10.805,.162,.502,marfil)
  for(const x of [-4.59,0,4.59])b(x,5.613,7.548,.347,6.513,.272,0xedd6c0)
  for(const s of [-1,1]){
   b(s*5.552,9.114,0,.097,.075,15.16,barro)
   b(0,9.114,s*7.609,11.133,.075,.098,barro)
  }
 })
}

// En las dos vistas desde Castellana 51 se distingue un tejado bajo,
// separado de la hilera. Las palmas ocultan casi todo el nivel inferior.
function anexoCastelo(d,b){
 const teja=0xc56a49,remate=0xd17652
 b(0,1.098,0,7.52,3.564,9.53,marfil)
 b(0,2.837,0,8.332,.207,10.264,cal)
 d.tejado(0,2.936,0,8.575,1.196,10.473,teja)
 // Las dos palmas están junto al lindero que da a la 51B.
 d.arbol(.761,-6.555,9.197,'palma')
 d.arbol(-2.432,-6.633,8.741,'palma')
 if(!d.detalle)return
 const cumbrera=10.473*.17
 d.viga(0,4.158,-cumbrera,0,4.158,cumbrera,.092,remate)
 for(const k of [-1,1]){
  for(const i of [-1,1])
   d.viga(0,4.142,k*cumbrera,4.29*i,2.952,5.235*k,.074,remate)
  b(0,2.931,5.137*k,8.373,.078,.102,barro)
  b(4.176*k,2.931,0,.089,.078,10.257,barro)
 }
 // El paño al pie de la teja se lee claro desde la vía. Los retranqueos
 // y los montantes en sombra del lado del jardín son aproximados.
 b(0,.039,0,7.893,.731,9.782,0xc8b79c)
 for(const z of [-3,0,3]){
  d.bajoMarquesina(-3.814,1.569,z,.137,2.269,2.611,0x496163)
  b(-3.891,1.562,z,.06,2.28,.073,metal)
  b(-3.885,2.266,z,.055,.064,2.629,metal)
 }
 for(const z of [-4.5,-1.5,1.5,4.5])b(-3.893,1.248,z,.321,3.021,.34,cal)
 b(-4.256,-.059,0,.805,.729,9.508,0xdfceb7)
 for(const z of [-3.39,2.994]){
  d.esfera(-4.994,.368,z,.578,.476,.959,verde)
  d.mata(-5.367,.135,z-.384,1.196,z,0x6e8d3e)
 }
}

// Testero de la pieza 676311634. Un vano corto arriba y una franja
// oscura junto al extremo de la cumbrera se ven sobre la teja baja.
function testeroCastelo(d,b,w){
 const u=-w*.5
 b(u-.047,6.875,-3.331,.119,1.312,1.596,cal)
 b(u-.129,6.958,-3.331,.07,1.072,1.348,0x374856)
 b(u-.047,7.678,.237,.12,2.583,.483,0x475462)
 if(!d.detalle)return
 b(u-.162,6.311,-3.331,.316,.109,1.747,cal)
 b(u-.184,6.962,-3.336,.059,1.071,.054,metal)
 b(u-.127,7.609,.243,.072,2.471,.053,gris)
}

// En las dos fotos de Castellana 51 se reconoce la misma cubierta larga
// que dobla junto a la hilera de miradores. Las cuatro huellas de la 51B
// son contiguas y comparten orientación. Ver villaCastelo51B.md.
const hilera51B=new Set([676311642,676311643,676311644,624138781])
function cubierta51B(d){
 const b=base(d,-4098.175,-1639.1,1.49717)
 const ancho=29.46,fondo=15.03,h=1.947,y=9.158,teja=0xd17556
 b(0,9.052,0,ancho-.066,.241,fondo-.078,cal)
 d.tejado(0,y,0,ancho,h,fondo,teja)
 if(!d.detalle)return
 // Las limatesas confluyen en los extremos de la cumbrera del taller.
 const c=.17*ancho
 d.viga(-c,y+h,0,c,y+h,0,.078,0xc66548)
 for(const k of [-1,1]){
  for(const j of [-1,1])d.viga(k*ancho/2,y,j*fondo/2,k*c,y+h,0,.074,0xc66548)
  b(0,8.935,k*7.244,ancho-.614,.119,.257,marfil)
 }
}

// El testero de la 624138781 tiene dos paños oscuros de distinta anchura,
// una faja clara intermedia y un nivel bajo en sombra, sobre apoyos. No
// se conoce la profundidad de los huecos ni su distribución interior.
function testero51B(d,b,w,f){
 const u=w/2,frente=0xf1efea,azulado=0x36545c
 b(0,5.903,0,w,6.194,f,frente)
 b(-.516,.401,0,w-1.032,4.802,f,marfil)
 b(u-.485,-.134,0,1.213,.444,f,0xaaa493)
 b(u-.943,1.409,0,.205,2.751,f-.134,0x354343)
 b(u-.429,2.731,0,1.146,.322,f+.088,cal)
 for(const v of [-6.901,-.815,4.56,6.791])b(u-.16,1.211,v,.416,2.917,.343,cal)
 // Acristalamiento alto, vano menor y abertura en sombra del piso medio.
 for(const [v,y,l,h] of [[.811,7.568,3.021,2.346],[-3.267,7.94,1.571,1.116],[.811,4.643,2.938,2.307]]){
  b(u+.036,y,v,.109,h+.192,l+.186,marfil)
  d.cristalClaro(u+.115,y,v,.074,h,l,azulado)
  if(!d.detalle)continue
  b(u+.178,y,v,.057,h,.066,metal)
  b(u+.157,y-h/2-.052,v,.215,.091,l+.204,cal)
  if(l>2.9)b(u+.171,y+.497,v,.051,.051,l,metal)
 }
 b(u+.181,6.061,.755,.514,.264,3.609,cal)
 b(u+.363,6.423,.755,.118,.521,3.532,frente)
 b(u+.052,6.044,-3.987,.203,.163,6.305,cal)
 if(!d.detalle)return
 b(u+.364,6.706,.755,.165,.074,3.579,marfil)
 b(u+.112,2.874,0,.189,.115,f+.195,frente)
 b(u-.415,2.546,0,.907,.065,f-.118,0xd0c8b9)
 for(const v of [-6.901,-.815,4.56,6.791])b(u-.161,.166,v,.455,.294,.385,marfil)
 for(const v of [-5.943,-3.961,-1.992,.215,2.133,3.857,5.763])
  b(u-.824,1.348,v,.067,2.443,.068,0x70807c)
}

// Los dos corredores son paralelos. Las fotos de mayo y agosto muestran
// una línea de alero continua en cada uno. Se mantiene la junta entre
// casas bajo la misma cumbrera, con cota independiente de la pendiente.
const hileraExterior=[-4173.95,-1659.55,3.05569,37.14,10.274,1.235]
const hileraInterior=[-4170.367,-1644.033,-.0859,30.318,13.36,1.189]
const techoSur=id=>id>=676312372&&id<=676312375
const techoDentro=id=>id>=676312369&&id<=676312371
function galeriasSantoral(d,techos){
 for(const fila of [hileraExterior,hileraInterior]){
  const [x,z,a,w,l,h]=fila,b=base(d,x,z,a)
  const exterior=fila===hileraExterior,y=6.218
  b(0,5.971,0,w-.595,.336,l-.79,0xe6d8c3)
  b(0,y-.102,0,w-.026,.238,l-.053,0xf6f0e6)
  d.tejado(0,y,0,w,h,l,exterior?0xc97454:0xc2664b,true)
  if(!d.detalle)continue
  d.viga(-w/2,y+h,0,w/2,y+h,0,.069,0xaa5036)
  for(const s of [-1,1]){
   b(0,6.067,s*(l*.5-.035),w,.129,.117,0xe8decb)
   d.viga(s*w/2,y,-l/2,s*w/2,y+h,0,.064,0xc36649)
   d.viga(s*w/2,y,l/2,s*w/2,y+h,0,.064,0xc36649)
  }
  if(exterior)for(const id of [676312372,676312373])techos.push({x,z,a,y,l,h,id})
 }
}

// Hacia la carrera se ven vanos horizontales oscuros y viseras de teja
// separados por paños claros. Las divisiones dentro de cada ventana,
// las hojas bajo el voladizo y la profundidad de la galería se estiman.
function galeria51B(d,b,w,f,id){
 const i=id-676312372,v=f*.5
 const estuco=[0xf2e7d7,0xe6ddcc,0xe6ded2,0xf3f0e8][i]
 const marco=0x463933,ocre=0xc67152,luz=0xebe5dc
 // Retiro bajo la planta alta en lugar de un frente macizo.
 b(0,.481,-.612,w-.024,4.872,f-1.224,estuco)
 b(0,4.451,-.017,w-.024,3.082,f-.034,estuco)
 b(0,2.886,v-.525,w-.061,.229,1.643,luz)
 const u=[.63,-.44,.32,.043][i],ancho=i===3?5.82:4.954
 for(const k of [-1,1]){
  b(k*(w*.5-.186),1.034,v-.133,.329,3.739,.419,estuco)
  const x=k*2.037+(i===1?-.186:.073),an=k===1?2.417:2.884
  b(x,4.513,v-.012,an,1.243,.128,0x40575b)
  if(!d.detalle)continue
  b(x,3.856,v+.042,an+.176,.113,.224,luz)
  b(x,5.179,v+.04,an+.128,.114,.186,0xe0d6c4)
  d.perfiles(x,4.514,v+.065,an-.024,1.229,.044,3,false,marco)
  b(x,4.789,v+.063,an,.042,.051,marco)
  b(k*(w/2-.183),.134,v-.134,.388,.511,.494,0xd1b59e)
 }
 b(u,1.347,v-1.204,ancho,2.725,.112,i===3?0x34312c:0x584f45)
 b(u,2.709,v+.204,ancho+.238,.145,1.932,luz)
 d.tejado(u,2.779,v+.215,ancho+.289,.431,2.076,ocre)
 if(!d.detalle)return
 for(const k of [-1,1]){
  b(u+k*(ancho/2-.102),1.13,v+.697,.209,3.14,.21,luz)
  b(k*1.921,4.502,-v,2.215,1.245,.119,vidrio)
 }
 b(u,2.673,v+1.128,ancho+.267,.153,.146,0xab553a)
 b(u,.006,v-.058,ancho+.522,.19,2.392,0xcbbba6)
 const paso=u+(u>0?-1:1)*(ancho/2+.657)
 b(paso,1.102,v-1.211,1.097,2.273,.173,madera)
 b(paso+.352,1.095,v-1.078,.053,.605,.086,metal)
 if(i!==3){
  d.perfiles(u,1.385,v-1.129,ancho-.134,2.596,.054,8,true,0x73645a)
  b(u,1.338,v-1.117,.073,2.667,.064,marco)
 }
}

// Fachadas orientadas al jardín y filas de la parte alta de Santoral.
// [centro, giro, ancho, fondo, altura al alero, vuelo vertical, tono, plantas].
const altosSantoral=[
 [-4171.7,-1584.25,1.15895,29.57,12.012,6.197,1.591,0xc47556,[676321485,676321483,676321482,676321480]],
 [-4198.775,-1617.05,1.1626,35.91,13.533,9.217,1.45,0xc27655,[676321498,676321496,676321501,676321503]],
 [-4212.075,-1622.575,-2.0104,35.979,12.182,9.218,1.327,0xbb694f,[676321505,676321507,676321509,624138763]],
 [-4207.61,-1589.814,-0.439,37.842,12.806,9.216,1.312,0xbe6e52,[676321490,676321488,676321492,676321494]],
 [-4147.25,-1647.325,1.538,28.806,12.517,6.193,1.274,0xbb6a51,[675053155,676312378,676312377,676312376]]
]
const frenteJardin=new Set(altosSantoral[0][8])
const corredorAlto=new Set(altosSantoral[1][8])
const techosAltos=new Set(altosSantoral.flatMap(f=>f[8]))
function tejadosJardin(d,techos){
 for(const [x,z,a,w,l,y,h,t,ids] of altosSantoral){
  const b=base(d,x,z,a)
  b(0,y-.289,0,w-.274,.386,l-.74,marfil)
  b(0,y-.07,0,w-.015,.154,l-.048,cal)
  d.tejado(0,y,0,w,h,l,t,true)
  if(!d.detalle)continue
  for(const id of ids)if(paneles.has(id))techos.push({x,z,a,y,l,h,id})
  d.viga(-w/2,y+h,0,w/2,y+h,0,.074,0xac503b)
  for(const k of [-1,1]){
   b(0,y-.104,k*(l/2-.037),w,.103,.097,0xf2e1ca)
   d.viga(k*w/2,y,-l/2,k*w/2,y+h,0,.064,0xc76c50)
   d.viga(k*w/2,y+h,0,k*w/2,y,l/2,.064,0xc76c50)
  }
 }
}

function frenteSantoralJardin(d,b,w,f,id){
 const v=f/2,meridiano=id===676321482
 // Planta alta clara con dos huecos y machones retranqueados entre
 // las viviendas. El volumen de la entrada queda tras las copas.
 b(0,2.873,v+.194,w-.09,.193,.944,cal)
 b(-w*.206,4.51,v+.115,w*.5,2.942,.474,meridiano?0xe7cdb3:0xe9ded4)
 b(0,.938,v,w-.211,1.97,.109,0xc8b7a5)
 for(const k of [-1,1]){
  const u=k*w*.225,l=k<0?2.216:1.56,z=v+(k<0?.382:.038)
  b(u,4.516,z,l+.151,1.657,.115,cal)
  d.cristalClaro(u,4.505,z+.071,l,1.443,.036,meridiano?0x55797e:0x4a626c)
  if(!d.detalle)continue
  b(u,3.742,z+.082,l+.219,.107,.246,marfil)
  d.perfiles(u,4.505,z+.108,l,1.444,.047,k<0?5:3,false,0xf3ecdf)
  b(u,4.806,z+.123,l,.045,.058,marfil)
  b(k*(w/2-.154),1.064,v+.373,.241,3.463,.397,cal)
  b(k*1.69,4.467,-v,1.477,1.202,.125,vidrio)
 }
 b(-1.521,1.255,v+.051,3.584,2.57,.153,0xe3dbcd)
 b(1.628,1.153,v+.091,1.206,2.353,.156,madera)
 d.tejado(-1.5,2.96,v+.284,3.974,.295,1.265,0xb46545)
 if(!d.detalle)return
 d.perfiles(-1.521,1.316,v+.145,3.456,2.255,.036,8,true,0x9f9890)
 b(1.282,1.154,v+.189,.057,.493,.087,metal)
 b(1.619,.041,v+.383,1.894,.129,.824,arena)
}

function casa(d,[x,z,a,w,f,p,id],s,techos){
 if(id===676321485)return santoralMuestra(d,[x,z,a,w,f])
 const i=s?vistaPatio.indexOf(id):vistaFrente.indexOf(id)
 const arco=!s&&i>=0,hotel=filaHotel.has(id)
 if(arco){
  // Retraer la pared respecto a la huella de cubierta para que los
  // salientes no invadan la calzada interior ni el paso transversal.
  const retiro=[1.947,1.783,1.095,.61,.59,1.103,1.857][i]
  x-=Math.sin(a)*retiro*.5;z-=cos(a)*retiro*.5
  f-=retiro
 }
 const b=base(d,x,z,a)
 if(techoSur(id))return galeria51B(d,b,w,f,id)
 if(!p)return garita(d,b,w,f,s)
 if(id===676312368)return esquina51B(d)
 if(id===624138765||id===676312366)return costado51B(d,id)
 if(id===624138767)return lateralAgua(d)
 if(id===624138779)return alOtroLado(d)
 if(id===624138786)return anexoCastelo(d,b)
 const v=f*.5,alto=3*p,tercero=p===3
 const t=i>=0?cal:tercero?blanco:s?(id%4===1?0xe8deca:crema):(id%3===2?0xf3e9d9:0xefe6d9)
 const faldon=s?(id%4?teja:0xa35539):(id%3?barro:0xa04b35)
 // Los testeros que dan a la 50 quedan muy expuestos en la vista de llegada.
 const calle=[675053652,676321485,676321490,624138783,676311798].includes(id)
 if(id===624138781)testero51B(d,b,w,f)
 else b(0,alto*.5-1,0,w,alto+2,f,t)
 if(i>=0)dosAguas(d,b,w,f,i,s)
 else if(id===676311635){
  // Última pieza antes del giro. La foto solo deja leer la cubierta.
  b(0,6.036,0,w+.054,.179,f+.624,cal)
  d.tejado(0,6.121,0,w+.094,1.877,f+.733,0xc96f51,true)
 }else if(!hilera51B.has(id)&&!techoDentro(id)&&!techosAltos.has(id)){
  const dos=hotel||paneles.has(id)
  d.tejado(0,alto+.158,0,w+(dos?0.126:0.683),p===1?1.438:1.011,f+.79,hotel?0xc26848:faldon,dos)
  b(0,alto+.051,0,w+.58,.241,f+.674)
 }
 if(d.detalle&&paneles.has(id)&&!techosAltos.has(id))techos.push({x,z,a,id,
  y:arco?6.121:alto+.158,l:f+(arco?0.733:0.79),h:arco?1.877:1.011})
 if(frenteJardin.has(id))return frenteSantoralJardin(d,b,w,f,id)
 if(p===1){
  // Volumen bajo junto al ramal trasero.
  for(const j of [-1,0,1]){
   d.ventanaArco(j*w*.298,1.59,v,w*.256,1.825,.136,vidrio)
   if(d.detalle)b(j*w*.298,1.56,v+.081,.077,1.623,.065)
  }
  return
 }
 const aparca=-w*.201,portal=w*.203,alero=tercero?2.727:2.611
 const entrada=s&&i>=0,patio=filaCastelo.has(id)
 if(entrada)dorsoSantoral(d,b,w,v,i)
 const colorGaraje=tercero?sombra:s?0xf1efdf:0xd7d4cd
 // La crujía sobre el garaje alterna un balcón y un mirador.
 if(id===676311798)balconCastelo50(d,b,v)
 else if(arco){
  frenteCastelo(d,b,w,v,i,x,z,a)
  if(patio)patioCastelo(d,b,w,v)
 }else{
  b(aparca,1.257,v,w*.5,2.526,.181,colorGaraje)
  if(!tercero){
   b(aparca,4.46,v,w*.563,2.986,1.345,s?arena:0xc08263)
   d.ventanaArco(aparca,4.622,v+.686,w*.292,1.649,.128,vidrio)
   if(entrada)entradaSantoral(d,b,w,v)
   else d.ventanaArco(portal,1.327,v,w*.198,2.602,.129,sombra)
   b(portal,4.58,v,w*.181,1.579,.116,vidrio)
  }else{
   b(aparca,4.55,v,w*.582,3.04,1.09,s?ladrillo:0xd69768)
   d.ventanaArco(aparca,4.52,v+.559,w*.296,1.525,.113,vidrio)
   b(portal,1.173,v,w*.141,2.35,.158,madera)
   b(portal,4.512,v,w*.184,1.389,.135,vidrio)
   b(aparca,6.089,v+.415,w*.55,.222,1.16)
   if(corredorAlto.has(id)){
    b(aparca,7.392,v,w*.412,1.579,.147,0x425960)
    b(aparca,6.573,v+.082,w*.43,.125,.286,marfil)
    if(d.detalle)d.perfiles(aparca,7.392,v+.098,w*.391,1.537,.076,5,false,cal)
   }else b(aparca,7.288,v,w*.388,2.208,.121,vidrio)
   b(portal,7.461,v,.84,.821,.103,vidrio)
  }
  // Dintel, zócalo de balcón y pórtico. Los elementos finos solo se
  // generan para las celdas próximas al jugador.
  if(hotel){
   b(0,alto-.113,v+.094,w-.053,.229,.345,cal)
   b(0,6.109,v+.087,w-.047,.286,.242,cal)
   b(aparca,7.377,v+.149,w*.465,2.048,.148,marfil)
   b(aparca,7.342,v+.248,w*.331,1.527,.082,0x576569)
   if(d.detalle)b(aparca,7.342,v+.304,.065,1.542,.078,cal)
  }
  b(aparca,alero,v+.486,w*.565,.281,1.156)
 }
 if(id===676311634)testeroCastelo(d,b,w)
 if(calle){
  for(const k of [-1,1])for(let j=0;j<p;j++){
   if(id===676311798&&j===0&&k>0)continue
   const u=k*w*.5,h=1.536+j*3
   b(u,h,-f*.129,.124,1.409,2.365,vidrio)
   b(u,h,f*.229,.124,1.278,1.633,vidrio)
   if(!d.detalle)continue
   if(!j){
    b(u+k*.056,.246,0,.171,.55,f,s?arena:0xbc7857)
    d.tejado(u+k*.198,2.461,-f*.129,.916,.341,2.966,faldon)
   }
   if(j===1){
    b(u+k*.053,3.018,0,.181,.133,f,arena)
    b(u+k*.128,3.104,-f*.129,.371,.186,2.843)
    b(u+k*.223,3.654,-f*.129,.187,.926,2.657,s?arena:ladrillo)
    b(u+k*.223,4.124,-f*.129,.221,.075,2.748,crema)
   }
   for(const m of [-.129,.229]){
    b(u+k*.073,h,m*f,.039,1.331,.059)
    b(u+k*.073,h+.244,m*f,.039,.048,m<0?2.352:1.623)
    b(u+k*.073,h-.67,m*f,.136,.092,m<0?2.55:1.75)
   }
  }
 }
 if(!d.detalle)return
 const fachadaPatio=id===676311798||id===676311799
 if(!patio&&!entrada)for(let j=fachadaPatio?1:0;j<p;j++)
  b(0,1.491+j*3,-v,w*.284,1.337,.126,vidrio)
 if(arco||id===676311798)return
 const vuelo=tercero?.638:.763
 for(const j of [-1,0,1])
  b(aparca+j*.078*w,4.527,v+vuelo,.038,1.384,.049,metal)
 b(aparca,4.564,v+vuelo,w*.289,.047,.06,metal)
 b(aparca,3.799,v+vuelo,w*.309,.105,.141)
 b(aparca,2.417,v+.782,w*.563,.133,1.173)
 for(const k of [-1,1])b(aparca+k*w*.267,1.192,v+.661,.213,2.61,.244,t)
 if(tercero){
  // Balcón alto con antepecho calado y acento de teja corrida.
  b(aparca,7.139,v+.931,w*.538,.1,.132)
  for(let j=-3;j<=3;j++)
   b(aparca+j*w*.082,6.598,v+.931,.093,.985,.118)
  d.tejado(aparca,alero+.101,v+.512,w*.583,.382,1.385,barro)
  b(portal,2.622,v+.207,w*.237,.146,.842)
 }else{
  d.tejado(aparca,alero+.102,v+.633,w*.583,.469,1.316,faldon)
  if(!entrada){
   d.tejado(portal,2.829,v+.241,w*.308,.418,1.527,faldon)
   b(portal,1.124,v+.093,w*.126,2.217,.104,madera)
  }
  if(s&&!entrada){
   for(const k of [-1,1]){
    const c=portal+k*w*.115
    d.tronco(c,1.317,v+.541,.112,.108,2.644,blanco)
    b(c,.184,v+.541,.326,.456,.372,arena)
   }
  }else if(!s){
   b(portal,3.098,v+.32,w*.301,.189,.859)
   b(portal,3.954,v+.673,w*.291,.057,.061,sombra)
   for(let j=-2;j<=2;j++)b(portal+j*w*.069,3.571,v+.673,.045,.813,.044,sombra)
  }
  for(let j=0;j<4;j++)b(aparca,.458+j*.519,v+.098,w*.496,.025,.019,gris)
 }
 if(!entrada)b(portal,.082,v+.421,w*.221,.222,.874,s?arena:ladrillo)
 if(!entrada&&(calle||id%4===0)){
  b(w*.395,-.06,v+.355,w*.146,.679,.76)
  d.esfera(w*.394,.491,v+.371,w*.068,.359,.42,verde)
 }
}

// Altura de la cumbrera sobre el terreno del centro de cada huella.
// Se separan los cuerpos adosados y quedan fuera las palmas y antenas.
const medidasPatios={
 675053652:[7.748,crema,2], 675053156:[3.77,arena,1], 676321485:[7.882,0xf6f3ec,2],
 676321487:[7.169,crema,2], 676321494:[10.597,blanco,3], 676321488:[10.515,blanco,3],
 676321492:[10.557,blanco,3], 676321490:[10.425,blanco,3], 675053653:[7.748,0xe8deca,2],
 676321483:[7.82,crema,2], 676321482:[7.76,crema,2], 676321505:[10.628,blanco,3],
 676321498:[10.755,blanco,3], 675053654:[7.748,crema,2], 624138779:[10.252,0xf2e4d5,3],
 676321480:[7.71,crema,2], 676321507:[10.574,blanco,3], 676321496:[10.692,blanco,3],
 675053655:[7.748,crema,2], 676321509:[10.521,blanco,3], 676321501:[10.65,blanco,3],
 675053656:[7.748,crema,2], 624138763:[10.479,blanco,3], 676321503:[10.612,blanco,3],
 675053657:[7.748,0xe8deca,2], 624138767:[6.934,0xecd4ba,1], 676312366:[7.273,0xe8ddcc,2],
 624138777:[10.169,blanco,3], 624138765:[10.636,marfil,3], 676312371:[7.336,crema,2],
 676312370:[7.407,crema,2], 675053155:[7.463,crema,2], 676312368:[7.307,0xeee3d6,2],
 676312369:[7.481,0xe8deca,2], 675053158:[7.169,crema,2], 676312375:[7.309,0xf3f0e8,2],
 676312378:[7.465,crema,2], 676312374:[7.409,0xe6ded2,2], 676312373:[7.494,0xe6ddcc,2],
 676312377:[7.473,0xe8deca,2], 676312372:[7.58,0xf2e7d7,2], 675053159:[7.169,crema,2],
 676312376:[7.487,crema,2], 624138775:[10.169,blanco,3], 707107811:[3.77,crema,1],
 624138783:[8.004,cal,2], 676311798:[10.169,blanco,3], 676311799:[10.169,blanco,3],
 676311641:[8.004,cal,2], 676311624:[10.169,blanco,3], 676311640:[8.003,cal,2],
 676311625:[10.169,blanco,3], 676311639:[8.002,cal,2], 676311626:[10.169,blanco,3],
 676311627:[10.169,blanco,3], 676311638:[8.002,cal,2], 676311628:[10.169,blanco,3],
 676311637:[8.005,cal,2], 676311629:[10.169,blanco,3], 676311636:[8.009,cal,2],
 676311630:[10.169,blanco,3], 676311635:[7.998,cal,2], 676311631:[10.169,blanco,3],
 676311632:[10.169,blanco,3], 676311642:[11.105,blanco,3], 676311633:[10.169,blanco,3],
 676311643:[11.105,blanco,3], 676311644:[11.105,blanco,3], 676311634:[10.169,blanco,3],
 624138781:[11.105,blanco,3], 624138786:[4.132,marfil,1],
}

function destino(s){
 const piezas=s?santoral:castelo
 return {
  id:s?'villa-santoral':'villa-castelo',n:s?'Santoral':'Villa Castelo',
  dir:s?'Carrera 50 #107-110':'Carrera 50 #107-40',
  residenciaPropia:s?666393505:1159069170,
  x:s?-4172.06:-4126.71,z:s?-1545.75:-1524.27,a:s?.841:.768,
  elevacion:s?-.037:-.085,radio:186,alcance:s?'Portones y placa de la 50, hileras, paneles y piscina. Entrada e interior de una casa de ejemplo con ubicación probable.':'Arcos, paneles, testero de la 51B y piscinas · patio particular probable en la 50 y portería estimada',
  fuente:s?'https://www.waze.com/es-419/live-map/directions/villas-de-santoral-carrera-50-107-110-barranquilla?to=place.w.186908782.1868825677.12318533':
   'https://co.linkedin.com/company/ghl-collection-hotel-barranquilla',
  perspectivas:s?[
   {vista:'piscina',nombre:'Piscina y jardines',origen:[-4170.65,-1617.65],
    ojo:[-4159.9,12.43,-1609.8],rumbo:-.925,inclinacion:.864,campo:61,encuadre:.455},
   {vista:'cubiertas',nombre:'Las dos hileras',origen:[-4140,-1576.9],
    ojo:[-4061.5,31.38,-1545.7],rumbo:-1.07,inclinacion:.393,campo:49},
   {vista:'galeria-51b',nombre:'Ventanales hacia la 51B',origen:[-4178.5,-1659.9],
    ojo:[-4173.528,8.917,-1682.915],rumbo:-2.81268,inclinacion:.225802,campo:39,encuadre:.488},
   {vista:'solares',nombre:'Paneles de las dos hileras',origen:[-4173.95,-1659.55],
    ojo:[-4160.19,36.91,-1696.2],rumbo:-3.140085,inclinacion:.693474,campo:46,encuadre:.562},
   {vista:'esquina-51b',nombre:'Extremo junto a la 51B',origen:[-4198.8,-1659.8],
    ojo:[-4191.78235,12,-1683.41096],rumbo:-2.85269,inclinacion:.293707,campo:41,encuadre:.501},
   {vista:'orilla',nombre:'Teja al borde de la piscina',origen:[-4154.2,-1624.6],
    ojo:[-4175.0255,16,-1612.70955],rumbo:1.08748,inclinacion:.40251,campo:47,encuadre:.525},
   {vista:'cubierta-50',nombre:'Paneles hacia la carrera 50',origen:[-4207.61,-1589.814],
    ojo:[-4194.594,28.727,-1608.182],rumbo:-2.8371,inclinacion:.7881,campo:45,encuadre:.512},
   {vista:'hilera-jardin',nombre:'Casas junto a la portería',origen:[-4170.3,-1587.6],
    ojo:[-4153.23,7.981,-1577.331],rumbo:-1.006,inclinacion:.231,campo:49,encuadre:.568},
   {vista:'patios-altos',nombre:'Hileras al otro lado de la piscina',origen:[-4198.775,-1617.05],
    ojo:[-4163.78,25.2,-1596.371],rumbo:-1.091,inclinacion:.386,campo:42,encuadre:.61},
   ...vistasSantoral(santoral[2])
  ]:[
   {vista:'arcos',nombre:'Miradores de arco',origen:[-4118.1,-1580.1],
    ojo:[-4101.4,4.693,-1571.3],rumbo:-1.036,inclinacion:.054,campo:65},
   {vista:'patio',nombre:'Piscina y palmas',origen:[-4070.7,-1647.35],
    ojo:[-4084,14.91,-1635],rumbo:.822,inclinacion:.681,campo:53,encuadre:.451},
   {vista:'anexo',nombre:'Anexo de la piscina',origen:[-4056,-1639.1],
    ojo:[-4063.20,22.6,-1667.19],rumbo:2.9580,inclinacion:0.5717,campo:41,encuadre:0.48},
   {vista:'testero-51b',nombre:'Costado de la 51B',origen:[-4097.3,-1649.9],
    ojo:[-4104.102,13.801,-1674.038],rumbo:2.81033,inclinacion:.39665,campo:32,encuadre:.451},
   ...vistasCastelo50,
   {vista:'tejados',nombre:'Tejados de la 51B',origen:[-4087.9,-1575.5],
    ojo:[-4123.5,32.91,-1612.65],rumbo:2.373,inclinacion:.463,campo:48,encuadre:.603}
  ],
  medidasPorHuella:Object.fromEntries(piezas.map(p=>[p[6],medidasPatios[p[6]]])),
  ocultar:piezas.map(([x,z])=>[x,z]),
  dibujar(d){
   if(s){portadaSantoral(d);piscinaSantoral(d)}
   else{entradaCastelo(d);jardinCastelo(d);piscinaCastelo(d);cubierta51B(d);patioCastelo50(d)}
   const techos=[]
   if(s){galeriasSantoral(d,techos);tejadosJardin(d,techos)}
   for(const p of piezas)casa(d,p,s,techos)
   dibujarPaneles(d,techos)
  }
 }
}
export const villasPatios=[destino(true),destino(false)]
