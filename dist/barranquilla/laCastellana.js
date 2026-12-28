// La Castellana · referencia del sector. Ver source/barranquilla/norte/laCastellana.md.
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
const muro=[0xecc584,0xe9c992,0xe8bf80,0xf1d49a],baldosa=0xce9879
const teja=[0xb95837,0xbd613d,0xc36740,0xb95636]
const cristal=[0x58727a,0x527980,0x709299,0x446372,0x66878a,0x446572,0x78979b]
const pares=[-1,1]
const caja=d=>(x,y,z,w,h,f,c,a=0)=>d.caja(x,y,z,w,h,f,a,c)

function casa(d,p){
 const [id,X,Z,a,w,f,patio,retiro,izq=0,der=0,corte=0]=p
 d.orientar(X,Z,a)
 const b=caja(d),alta=d.detalle,u=muro[id%4],t=teja[id%4]
 const lateral=w*.5,frente=f*.5-.16,atras=-frente
 const diagonal=id===677161632
 // La primera casa deja libre el chaflán junto a la entrada. Las siguientes
 // conservan los retranqueos de la huella, incluidos los de un solo lado.
 const lado=id%2?1:-1
 const i=corte?izq:lado===1?w*.318:0
 const j=corte?der:lado===1?0:w*.318
 const x=(i-j)*.5,an=w-i-j-.37,r=corte||1.27,z=frente-r
 const alto=6.29,ala=6.44
 b(0,2.69,-r*.5,w-.42,7.2,f-.32-r,u)
 b(x,2.785,frente-r*.5-.18,an,7.31,r+.36,u)
 b(0,alto-.01,-r*.5,w+.14,.224,f+.54-r,crema)
 b(x,ala-.01,frente-r*.5-.62,an+.52,.223,r+2.11,crema)
 d.tejado(0,alto+.096,-r*.5,w+.2,1.73,f+.67-r,t)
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
 for(const s of pares)ventana(x+s*an*.233,4.86,frente,Math.min(3.1,an*.311),1.83)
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
 const garage=x-lado*an*.164,acceso=x+lado*an*.3
 const porton=Math.min(5.34,an*.598)
 b(garage,1.328,frente+.049,porton+.33,2.749,.16,crema)
 b(garage,1.242,frente+.136,porton,2.49,.081,0xc6b395)
 b(acceso,1.49,frente+.019,1.99,2.814,.141,sombra)
 b(acceso,1.321,frente+.085,1.32,2.394,.128,teca)
 b(acceso,2.696,frente+.113,1.56,.282,.095,cristal[3])
 b(x,3.19,frente+.185,an+.28,.193,.859,crema)
 b(garage,-.159,frente+retiro*.5,porton+.407,.493,retiro+.25,baldosa)
 b(acceso,-.132,frente+retiro*.5,1.67,.47,retiro+.23,0xe1b893)
 if(alta){
  for(let m=1;m<=6;m++)b(garage,m*.353,frente+.189,porton,.029,.03,sombra)
  b(garage,1.238,frente+.196,.074,2.48,.064,moldura)
  b(acceso+lado*.423,1.274,frente+.185,.058,.591,.085,moldura)
  b(acceso,3.034,frente+.202,2.32,.129,1.19,baldosa)
  for(const s of pares){
   b(acceso+s*.813,1.302,frente+.119,.22,2.28,.118,cristal[4])
   const u=x+s*(an*.5-.117)
   b(u,1.906,frente+.212,.159,.391,.186,0x4e4036)
   b(u,1.945,frente+.316,.133,.152,.061,0xffedbf)
   b(u,4.8,frente+.069,.277,3.04,.163,moldura)
  }
  // Molduras de junta horizontal del paño de la escalera.
  for(let y=3.61;y<6.17;y+=.484)b(x,y,frente+.03,an*.118,.025,.065,0xc39767)
 }
 // La terraza y los arcos del jardín quedan al opuesto de la calle interna.
 for(let k=-1;k<=1;k++){
  ventana(k*w*.31,4.792,atras,w*.172,1.75,-1)
  ventana(k*w*.31,1.608,atras,w*.218,2.52,-1,k!==1)
 }
 b(0,3.172,atras-.32,w-.6,.179,1.197,moldura)
 b(0,-.142,atras-.759,w-.7,.614,1.72,0xdab692)
 b(0,-.264,atras-patio*.5,w-.94,.68,patio,0x699141)
 b(0,.631,atras-patio,w-1.17,2.513,.348,0x416532)
 const planta=.315*w*lado
 d.arbol(planta,atras-patio+1.69,4.7+id%5*.348,'palma')
 if(retiro>2.21)d.arbol(x<0?w*.364:-w*.364,frente+retiro*.519,3.44+id%4*.37)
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
 alcance:'Referencia del sector',fuente:'https://mchaileh.com/wp-content/uploads/2026/10/12930_1_1790948395-1.jpg',
 residenciaPropia:697896845,x:X+12*Math.sin(a)+4*Math.cos(a),
 z:Z+12*Math.cos(a)-4*Math.sin(a),a:-a-.474,elevacion:-.089,radio:231,
 ocultar:casas.map(([,x,z])=>[x,z]),
 dibujar(d){
  for(const p of casas)casa(d,p)
  acceso(d)
 }
}]
