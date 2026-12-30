// La Castellana · fotografías de referencia del conjunto. Ver source/barranquilla/norte/laCastellana.md.
// ID OSM, x, z, normal de acceso al circuito privado (+Z), ancho, fondo,
// jardín posterior, retiro frontal y recortes izquierdo, derecho y de fondo.
const casas=[
 [677161632,-3191.2,-1382.2,1.22718,18.9,15.4,14.4,1.6,0,8.3,5.6],
 [677161633,-3198.4,-1361.7,1.1781,18.3,15.9,13.9,2.19,4.1,2.8,2.4],
 [677161634,-3204.1,-1342.1,1.20264,16.5,15,14,1.81,3.8,0,3.64],
 [677161635,-3211.1,-1322.8,1.19037,18.9,16.6,14,0.72],
 [677161654,-3271.8,-1343.2,1.54625,14.7,17.3,7.65,0.6,0,5.6,2.49],
 [677161655,-3274.4,-1327.2,1.53398,15.2,15.5,8.2,2.43],
 [677161656,-3275.7,-1310.7,1.52171,14.8,15.2,8.6,3.23],
 [677161657,-3277.4,-1295,1.53398,12.7,14.9,8.9,4.19],
 [677161658,-3249,-1293,3.03115,13.6,16.2,7.2,4.31,4.7,0,2],
 [677161659,-3232.8,-1290.5,3.0066,14.6,16,8,3.63,4.8,0,2.2],
 [677161660,-3216.9,-1287.6,2.95751,14.4,16.7,8,2.84,4.7,0,2.99],
 [677161661,-3201.8,-1282.5,2.8348,13.4,15.7,6.9,4.88],
 [683448795,-3165.2,-1300.5,-1.9635,15.1,15.4,11.3,3.2],
 [683448796,-3171.6,-1285.7,-1.97577,15.3,15.2,11.6,4.66],
 [683448798,-3158.8,-1314.8,-1.9635,15,15.3,10.9,3.48],
 [683448799,-3152.6,-1329.3,-1.97577,15.1,15.3,10.5,3.4],
 [683448800,-3139.9,-1354.8,-0.40497,15.1,15.9,7.5,5.13],
 [683448801,-3155.2,-1361.3,-0.3927,15.2,15.9,7.4,4.72],
 [683448802,-3170.9,-1367.7,-0.40497,15.1,16,7.4,3.99],
 [683448797,-3177.2,-1271,-1.98804,15.4,15.1,8.4,5.09]
]
const puerta=[-3176.6,-1388.3,2.750601125]
const crema=0xfff5de,moldura=0xf5e5c7,sombra=0x997d5e,teca=0x81523a
const muro=[0xf7df9a,0xf2d491,0xf8dc96,0xf4d591],baldosa=0xce9879
const teja=[0xb95837,0xbd613d,0xc36740,0xb95636]
const cristal=[0x58727a,0x527980,0x709299,0x446372,0x66878a,0x446572,0x78979b]
const pares=[-1,1]
const caja=d=>(x,y,z,w,h,f,c,a=0)=>d.caja(x,y,z,w,h,f,a,c)

function casa(d,p){
 const [id,X,Z,a,w,f,patio,retiro,izq=0,der=0,corte=0]=p
 d.orientar(X,Z,a)
 const b=caja(d),alta=d.detalle,u=muro[id%4],t=teja[id%4]
 // El recorte del primer solar junto al ramal oeste deja libre
 // la curva de la vía. Se conserva el límite del patio trasero.
 const ajuste=id===677161654?1.23:0
 const lateral=w*.5,atras=.16-f*.5,frente=-atras-ajuste
 const diagonal=id===677161632
 // La primera casa deja libre el chaflán junto a la entrada. Las siguientes
 // conservan los retranqueos de la huella, incluidos los de un solo lado.
 const lado=id%2?1:-1
 const i=corte?izq:lado===1?w*.318:0
 const j=corte?der:lado===1?0:w*.318
 const x=(i-j)*.5,an=w-i-j-.37,r=corte||1.27,z=frente-r
 const alto=6.29,ala=6.44
 b(0,2.69,-(r+ajuste)*.5,w-.42,7.2,f-.32-r-ajuste,u)
 b(x,2.785,frente-r*.5-.18,an,7.31,r+.36,u)
 b(0,alto-.01,-(r+ajuste)*.5,w+.14,.224,f+.54-r-ajuste,crema)
 b(x,ala-.01,frente-r*.5-.62,an+.52,.223,r+2.11,crema)
 d.tejado(0,alto+.096,-(r+ajuste)*.5,w+.2,1.73,f+.67-r-ajuste,t)
 d.tejado(x,ala+.096,frente-r*.5-1.57,an+.63,1.06,r+4.08,t)
 // El chaflán se aproxima con tres gradas y una fascia sobre el borde real.
 if(diagonal){
  for(let n=0;n<3;n++){
   const h=(3-n)*r/4
   b(lateral-der+(n+.5)*der/4,2.73,z+h*.5,der/4,7.09,h,u)
  }
  const oblicua=Math.atan2(r,der),l=Math.hypot(r,der)
  b(lateral-der*.5-.09,2.7,frente-r*.5-.06,l,7.17,.21,u,oblicua)
  b(lateral-der*.5-.03,alto-.02,frente-r*.5,l+.1,.22,.67,crema,oblicua)
  for(let m=0;m<12;m++){
   const largo=der*(1-m/12)+.13
   b(lateral-der+largo*.5-.03,alto-.024,z+(m+.5)*r/12,largo,.197,r/12+.026,t)
  }
  const arco=(offset,y,w,h,c)=>d.ventanaArco(lateral-der*.5-.09+Math.sin(oblicua)*offset,y,
   frente-r*.5-.06+Math.cos(oblicua)*offset,w,h,.111,c,oblicua)
  for(const y of [1.731,4.83]){
   arco(.146,y,2.38,1.92,crema)
   arco(.218,y,2.154,1.714,cristal[1])
   if(alta)b(lateral-der*.5+.073,y,frente-r*.5+.174,.063,1.72,.057,crema,oblicua)
  }
 }
 // Ventanas con marco y cristal separados para recibir luz y reflejos.
 let v=id%7
 function ventana(cx,y,cz,l,h,normal=1,arco=true){
  const pieza=(yy,offset,ancho,altura,espesor,color)=>{
   if(arco)d.ventanaArco(cx,yy,cz+offset*normal,ancho,altura,espesor,color)
   else b(cx,yy,cz+offset*normal,ancho,altura,espesor,color)
  }
  pieza(y,.046,l+.24,h+.23,.156,crema)
  pieza(y,.127,l,h,.064,cristal[v++%7])
  if(!alta)return
  const z1=cz+.178*normal
  b(cx,y-h*.5-.089,cz+.133*normal,l+.38,.118,.355,moldura)
  b(cx,y,z1,.065,h+.013,.057,crema)
  b(cx,y+h*.29,z1,l+.014,.052,.064,crema)
  if(l>2.1)for(const s of pares)b(cx+s*l*.264,y-.043,z1,.052,h-.078,.045,crema)
 }
 for(const s of pares){
  const ancho=s<0?i:j
  const cx=s*(lateral-ancho*.5)
  if(ancho>1&&!(diagonal&&s>0)){
   ventana(cx,4.82,z,ancho*.57,1.66)
   ventana(cx,1.7,z,ancho*.521,1.6,1,false)
   b(cx,.535,z-.042,ancho-.44,.98,.167,0xd2a26c)
   b(cx,1.06,z,ancho-.34,.105,.21,crema)
  }
  // Luz lateral alta. Se mantiene por dentro de los linderos de la hilera.
  b(s*(lateral-.184),4.69,-f*.154,.104,1.25,1.54,crema)
  b(s*(lateral-.12),4.69,-f*.154,.055,1.04,1.32,cristal[(v+1)%7])
  if(alta)b(s*(lateral-.08),4.69,-f*.154,.048,1.05,.051,crema)
 }
 // En la foto del estanque el garaje de la vivienda de enfrente está
 // a la derecha y el acceso tiene dos hojas claras con arco superior.
 const garage=x-lado*an*.217,acceso=x+lado*an*.283
 const porton=Math.min(5.34,an*.47),luz=Math.min(3.157,an*.282)
 ventana(garage,4.824,frente,Math.min(2.43,porton*.58),1.863)
 b(garage,1.302,frente+.049,porton+.33,2.757,.16,crema)
 b(garage,1.249,frente+.136,porton,2.503,.081,0xe8e4df)
 b(garage,2.971,frente+.214,porton+.574,.574,.729,u)
 b(garage,3.273,frente+.254,porton+.661,.133,.798,crema)
 d.tejado(garage,3.338,frente+.075,porton+.758,.403,1.521,t)
 for(let i=0;i<4;i++)b(garage+porton*(i-1.5)*.241,2.283,frente+.193,porton*.205,.184,.048,0x484940)
 // Vano alto con imposta, celosía de la sobrepuerta y jambas laterales.
 d.ventanaArco(acceso,2.681,frente+.078,luz+.478,4.88,.17,crema)
 d.ventanaArco(acceso,2.634,frente+.168,luz+.213,4.642,.068,0xcfad72)
 d.ventanaArco(acceso,3.655,frente+.222,luz*.807,1.758,.056,crema)
 d.ventanaArco(acceso,3.646,frente+.263,luz*.747,1.614,.058,0x3c4951)
 b(acceso,1.579,frente+.215,luz*.817,2.499,.184,0xf6f1ea)
 b(acceso,2.812,frente+.299,luz*.838,.141,.17,crema)
 b(acceso,3.643,frente+.309,.063,1.577,.071,crema)
 b(acceso,5.331,frente+.351,luz+.792,.214,.83,crema)
 d.tejado(acceso,5.446,frente-.128,luz+.981,.482,1.923,t)
 b(garage,-.159,frente+retiro*.5,porton+.407,.493,retiro+.25,baldosa)
 const fondo=Math.min(1.33,retiro*.814)
 for(let j=0;j<3;j++){
  const l=fondo*(1-j*.229)
  b(acceso,.119*j-.075,frente+l*.5,luz+.214-j*.059,.385,l,0xe1c19d)
 }
 if(alta){
  for(let m=1;m<=6;m++)b(garage,m*.336,frente+.189,porton,.024,.03,0xb2a98f)
  b(garage,1.238,frente+.196,.044,2.48,.064,moldura)
  b(acceso,1.59,frente+.318,.022,2.426,.026,sombra)
  b(acceso,4.021,frente+.314,luz*.734,.053,.061,crema)
  b(acceso,5.082,frente+.198,.22,.228,.213,moldura)
  for(const s of pares){
   d.viga(acceso,4.031,frente+.329,acceso+s*luz*.242,4.292,frente+.329,.029,crema)
   b(acceso+s*.068,1.407,frente+.347,.046,.462,.078,0x735b42)
   b(acceso+s*luz*.201,3.59,frente+.31,.047,1.447,.059,crema)
   b(acceso+s*(luz*.5+.172),2.33,frente+.189,.226,4.443,.29,u)
   const u1=garage+s*(porton*.5+.184)
   b(u1,2.523,frente+.276,.149,.374,.158,0x4e4036)
   b(u1,2.541,frente+.371,.131,.159,.074,0xffedbf)
   const maceta=acceso+s*(luz*.5-.101),v=frente+fondo*.795
   d.tronco(maceta,.208,v,.188,.133,.171,crema)
   d.tronco(maceta,.422,v,.149,.094,.319,moldura)
   d.esfera(maceta,.609,v,.274,.187,.274,moldura)
   d.tronco(maceta,.726,v,.291,.273,.088,crema)
   d.esfera(maceta,.806,v,.212,.139,.231,0x6d8037)
  }
  // Juntas claras de las esquinas, visibles sobre el amarillo pálido.
  for(let i=0;i<10;i++)b(x+lado*(an*.5-.142),.53+.549*i,frente+.101,.284+.143*(i%2),.514,.171,0xf1e5ce)
  const n=Math.floor((retiro-fondo)/.566)
  for(let i=0;i<n;i++)b(acceso,.097,frente+fondo+.281+i*.567,1.164,.103,.348,0xd6b493)
 }
 // La terraza y los arcos del jardín quedan al opuesto de la calle interna.
 for(let k=-1;k<=1;k++){
  ventana(k*w*.31,4.792,atras,w*.172,1.75,-1)
  ventana(k*w*.31,1.608,atras,w*.218,2.52,-1,k!==1)
 }
 b(0,3.172,atras-.32,w-.6,.179,1.197,moldura)
 b(0,-.142,atras-.759,w-.7,.614,1.72,0xdab692)
 b(0,-.264,atras-patio*.5,w-.94,.68,patio,0x699141)
 b(0,.631,atras-patio,w-1.17,2.513,.348,0x993f38)
 const planta=.315*w*lado
 d.arbol(planta,atras-patio+1.69,4.7+id%5*.348,'palma')
 if(id===677161634){
  d.arbol(-5.482,frente+1.148,4.728,'palma')
  d.arbol(-7.383,frente-.417,6.67)
 }else if(retiro>2.21)d.arbol(x<0?w*.364:-w*.364,frente+retiro*.519,3.44+id%4*.37)
 if(alta){
  b(0,.17,atras-1.593,w-.76,.045,.105,crema)
  for(const s of pares){
   b(s*(lateral-.72),.509,atras-patio*.5,.27,2.12,patio,0x637b3d)
   b(s*w*.155,2.44,atras-.212,.161,.282,.17,0x403b35)
   d.tronco(s*w*.401,.445,atras-.6,.352,.31,.59,0x5b4d3d)
   d.esfera(s*w*.401,1.101,atras-.6,.416,.638,.423,0x557536)
  }
  if(retiro>2)for(const s of [-1,0,1])
   d.esfera((x<0?w*.365:-w*.365)+s*.671,.437,frente+.78,.543,.414,.476,s===0?0x873e35:0x6e8932)
 }
 d.orientar()
}

function acceso(d){
 d.orientar(...puerta)
 const b=caja(d),metal=0x60574b
 // 7,40 m libres entre pilas. La caseta de escala peatonal y los acabados
 // se han estimado. No hay un rótulo verificado de esta entrada.
 for(const s of pares){
  b(3.912*s,1.351,-.389,.424,4.37,.832,muro[1])
  b(3.912*s,.372,-.389,.455,1.456,.905,0xbc9368)
  b(3.912*s,1.138,-.389,.515,.119,.991,crema)
  b(1.85*s,.209,-.332,3.691,.474,.162,metal)
  b(1.85*s,2.291,-.332,3.691,.124,.159,metal)
  b(1.85*s,.654,-.332,3.691,.097,.131,metal)
  b(.049*s,1.28,-.332,.094,2.165,.155,metal)
  const n=d.detalle?22:10
  for(let i=0;i<n;i++)b(3.7*(i+.5)*s/n,1.326,-.348,.078,1.942,.076,metal)
 }
 b(-5.416,.975,-1.608,2.662,4.312,3.224,muro[1])
 b(-5.416,1.921,.019,2.25,1.42,.123,cristal[3])
 b(-4.09,1.921,-1.674,.087,1.42,2.409,cristal[3])
 b(-5.416,1.131,.063,2.518,.119,.548,moldura)
 b(-5.416,3.213,-1.55,3.18,.229,3.922,crema)
 b(-5.416,3.387,-1.55,3.199,.111,3.935,sombra)
 b(0,3.45,-.542,8.42,.211,1.83,moldura)
 b(0,3.614,-.542,8.52,.135,1.931,crema)
 if(d.detalle){
  for(const x of [-6.414,-5.41,-4.426])b(x,1.921,.104,.061,1.426,.066,metal)
  b(-5.403,1.921,.111,2.201,.061,.073,metal)
  b(-5.41,.744,.044,1.138,.383,.104,0x403d37)
  d.panel(-5.41,.744,.119,0,1.018,.275,'castellana-placa',g=>{
   g.textAlign='center';g.textBaseline='middle'
   g.fillStyle='#f8f3df';g.font='bold 99px Arial'
   g.fillText('98 - 105',512,68,983)
  })
 }
 d.orientar()
}

const [X,Z,a]=puerta
export const laCastellana=[{
 id:'buena-la-castellana',n:'Conjunto Residencial La Castellana',dir:'Carrera 52 #98-105',
 alcance:'Casa y piscina de referencia del conjunto',fuente:'https://img.fazwaz.com/eyJidWNrZXQiOiJwcmQtbGlmdWxsY29ubmVjdC1iYWNrZW5kLWIyYi1pbWFnZXMiLCJrZXkiOiJpbmdlc3RlclwvMGI3MmEzODktY2QxMi00MmVkLWIxMmQtZGY5M2YxZmYxNWRkXC83ZWUyMWUxZTQyYWE1ZDUxYTE1Y2I5OWZlNmY3OGEwZTQ5NWZlMmE4NjZiNjVkNTk1Y2NhOTQzMTA5OTJkMjlkLmpwZWciLCJlZGl0cyI6eyJyb3RhdGUiOm51bGx9fQ==',
 residenciaPropia:697896845,x:X+12*Math.sin(a)+4*Math.cos(a),
 z:Z+12*Math.cos(a)-4*Math.sin(a),a:-a-.474,elevacion:-.089,radio:231,
 ocultar:casas.map(([,x,z])=>[x,z]),
 dibujar(d){
  for(const p of casas)casa(d,p)
  acceso(d)
 }
}]
