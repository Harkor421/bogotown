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
 [-4097.3,-1649.9,1.49717,7.2,14.3,3,624138781]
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
 b(0,-.38,0,w,2.98,f,s?arena:crema)
 b(0,1.86,0,w-.07,1.55,f-.07,vidrio)
 b(0,2.71,0,w+.42,.22,f+.51)
 d.tejado(0,2.8,0,w+.62,.97,f+.76,s?teja:barro)
 for(const k of [-1,1]){
  b(k*(w*.5-.133),1.86,0,.2,1.61,.213)
  for(const j of [-1,1])b(k*(w*.5-.13),1.87,j*(v-.13),.27,1.61,.27)
 }
 if(!d.detalle)return
 b(0,1.1,0,w+.17,.081,f+.16,gris)
 b(0,2.56,0,w+.18,.08,f+.21,sombra)
 for(const k of [-1,1])b(k*w*.188,1.82,v,.051,1.49,.083,metal)
 b(0,1.56,v,w,.074,.083,metal)
}

function acceso(d,s){
 const b=s?base(d,-4164.6,-1555.9,-.419139):base(d,-4118.4,-1534.5,-.447135)
 const otro=s?-7.21:-8.77,tono=s?arena:crema,acero=s?metal:0x435054
 // Las vías de entrada y salida figuran por separado en el mapa.
 for(const eje of [0,otro]){
  d.adoquin(eje,3.037,4.798,7.54,s?0xb19a87:0xb59883)
  for(const lado of [-1,1])d.adoquin(eje+lado*2.478,3.037,.151,7.54,0xd6c7ac)
  for(const k of [-1,1]){
   const u=eje+k*2.609
   b(u,.47,-.094,.455,3.576,.637,tono)
   b(u,2.285,-.094,.55,.13,.726)
   b(u,.348,-.094,.5,.545,.703,s?0xb39876:ladrillo)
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
 b(5.711,.681,.352,5.71,1.298,.081,s?0xb69972:ladrillo)
 b(5.711,1.333,.38,5.73,.097,.113)
 b(8.77,.474,0,.451,3.579,.773,tono)
 b(8.77,2.287,0,.532,.126,.906)
 if(d.detalle){
  d.panel(5.751,1.729,.37,0,4.735,.581,s?'santoral-nombre':'castelo-nombre',g=>{
   g.textAlign='center';g.textBaseline='middle';g.fillStyle='#3d3126'
   g.font='600 99px Georgia,serif'
   g.fillText(s?'S A N T O R A L':'VILLA CASTELO',512,69,988)
  })
  d.panel(5.751,1.121,.427,0,2.591,.346,s?'santoral-dir':'castelo-dir',g=>{
   g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fffcf2'
   g.font='600 102px system-ui'
   g.fillText(s?'50 · 107-110':'50 · 107-40',512,68,976)
  })
 }
 for(const [x,v,h] of [[8.2,-1.64,6.21],[3.62,-1.53,5.38],[otro-3.52,-1.21,6.32]])
  d.arbol(x,v,h,'palma')
 b(5.714,-.319,.969,5.767,1.072,.837)
 b(5.714,.216,.969,5.545,.113,.708,verde)
 if(d.detalle)for(let j=0;j<15;j++){
  const u=3.179+.356*j
  d.esfera(u,.359,.947,.305,.225+.112*cos(3*j),.331,j%3?verde:0x759034)
  if(j%3===1)d.esfera(u,.629,.929,.142,.132,.135,s?0xc44947:0xe5af4b)
 }
}

// Dos variantes de las hileras de dúplex. Las fotos muestran el lado interior
// de los vanos, sin identificar números de casa. Ver villasPatios.md.
const filaSantoral=new Set([675053652,675053653,675053654,675053655,675053656,675053657])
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

function casa(d,[x,z,a,w,f,p,id],s){
 const b=base(d,x,z,a)
 if(!p)return garita(d,b,w,f,s)
 const v=f*.5,alto=3*p,tercero=p===3
 const t=tercero?blanco:s?(id%4===1?0xe8deca:crema):(id%3===2?0xf3e9d9:0xefe6d9)
 const faldon=s?(id%4?teja:0xa35539):(id%3?barro:0xa04b35)
 // Los testeros que dan a la 50 quedan muy expuestos en la vista de llegada.
 const calle=[675053652,676321485,676321490,624138783,676311798].includes(id)
 b(0,alto*.5-1,0,w,alto+2,f,t)
 d.tejado(0,alto+.158,0,w+.683,p===1?1.438:1.011,f+.79,faldon)
 b(0,alto+.051,0,w+.58,.241,f+.674)
 if(p===1){
  // Volumen bajo junto al ramal trasero.
  for(const j of [-1,0,1]){
   d.ventanaArco(j*w*.298,1.59,v,w*.256,1.825,.136,vidrio)
   if(d.detalle)b(j*w*.298,1.56,v+.081,.077,1.623,.065)
  }
  return
 }
 const aparca=-w*.201,portal=w*.203,alero=tercero?2.727:2.611
 const entrada=filaSantoral.has(id),patio=filaCastelo.has(id)
 const colorGaraje=tercero?sombra:s?0xf1efdf:0xd7d4cd
 // La crujía sobre el garaje alterna un balcón y un mirador.
 b(aparca,1.257,v,w*.5,2.526,.181,colorGaraje)
 if(!tercero){
  b(aparca,4.46,v,w*.563,2.986,1.345,s?arena:0xc08263)
  d.ventanaArco(aparca,4.622,v+.686,w*.292,1.649,.128,vidrio)
  if(entrada)entradaSantoral(d,b,w,v)
  else d.ventanaArco(portal,1.327,v,w*.198,2.602,.129,sombra)
  if(patio)patioCastelo(d,b,w,v)
  b(portal,4.58,v,w*.181,1.579,.116,vidrio)
 }else{
  b(aparca,4.55,v,w*.582,3.04,1.09,s?ladrillo:0xd69768)
  d.ventanaArco(aparca,4.52,v+.559,w*.296,1.525,.113,vidrio)
  b(portal,1.173,v,w*.141,2.35,.158,madera)
  b(portal,4.512,v,w*.184,1.389,.135,vidrio)
  b(aparca,6.089,v+.415,w*.55,.222,1.16)
  b(aparca,7.288,v,w*.388,2.208,.121,vidrio)
  b(portal,7.461,v,.84,.821,.103,vidrio)
 }
 // Dintel, zócalo de balcón y pórtico. Los elementos finos solo se
 // generan para las celdas próximas al jugador.
 b(aparca,alero,v+.486,w*.565,.281,1.156)
 if(calle){
  for(const k of [-1,1])for(let j=0;j<p;j++){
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
 if(!patio)for(let j=0;j<p;j++)
  b(0,1.491+j*3,-v,w*.284,1.337,.126,vidrio)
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

function destino(s){
 const piezas=s?santoral:castelo
 return {
  id:s?'villa-santoral':'villa-castelo',n:s?'Santoral':'Villa Castelo',
  dir:s?'Carrera 50 #107-110':'Carrera 50 #107-40',
  residenciaPropia:s?666393505:1159069170,
  x:s?-4172.06:-4126.71,z:s?-1545.75:-1524.27,a:s?.733:.768,
  elevacion:-.085,radio:186,alcance:'Referencia del sector',
  fuente:s?'https://finden.com.co/casa-venta-villa-santos-barranquilla/10583723':
   'https://aptologia.com/inmueble/800000302440',
  ocultar:piezas.map(([x,z])=>[x,z]),
  dibujar(d){
   acceso(d,s)
   for(const p of piezas)casa(d,p,s)
   d.orientar()
  }
 }
}
export const villasPatios=[destino(true),destino(false)]
