// Sunset View, carrera 49E. Los tramos siguen las cuerdas de la planta
// 814815363. Todas las plantas se nivelan con una misma cota de referencia.
import {cota} from './terreno.js'
const ancla=[-3361,-1107.5],H=34.32
const blanco=0xedeae1,marco=0xcad0ce,acero=0x687781,vidrio=0x3c5466,
 arcilla=0xbf694e,miel=0xc6a749,carbon=0x44454d,sombra=0x243445
const frente=[
 [-3383.6,-1091.4,-3371.7,-1096.7,17.76,arcilla],
 [-3372.9,-1099.4,-3365.8,-1101.5,16.19,carbon],
 [-3365.8,-1101.5,-3357.9,-1102.5,16.37,blanco],
 [-3357.9,-1102.5,-3351,-1102.7,16.44,0xb6917d],
 [-3351,-1102.7,-3343,-1101.5,16.31,blanco],
 [-3342.4,-1102.9,-3338,-1101.3,15.23,0xe2dccc]
]
const trasera=[
 [-3391.2,-1108],[-3379.3,-1113.7],[-3369.5,-1117],
 [-3362,-1119],[-3353,-1119.2],[-3342.6,-1118.2],[-3332.4,-1115.5]
]
function tramo(d,x,z,X,Z){
 const u=(x+X)*.5,v=(z+Z)*.5,t=Math.atan2(z-Z,X-x),w=Math.hypot(Z-z,X-x)
 const y0=cota(...ancla)-cota(u,v)
 d.orientar(u,v,t)
 const b=(x,y,z,w,h,p,c)=>d.caja(x,y+y0,z,w,h,p,0,c)
 function vano(x,y,z,w,h,n,c=vidrio){
  b(x,y,z,w,h,.1,c)
  if(!d.detalle)return
  for(let k=0;k<=n;k++)b(x+(k/n-.5)*w,y,z+.06,.049,h,.065,marco)
  b(x,y-h*.5,z+.064,w+.11,.07,.15,marco)
  b(x,y+h*.5,z+.053,w+.11,.07,.103,marco)
 }
 return {w,b,vano,y0}
}
// El lado corto que mira a la 99 comparte muro con el balcón de atrás.
// Las coordenadas se refieren al primer tramo de la cara cóncava.
function testero(d,b,w){
 const u=-w*.5
 b(u-.071,H*.5+1.962,-10.82,.156,H-3.92,6.96,0xe6e9e7)
 b(u-.074,H+.176,-9.41,.246,.46,17.37,carbon)
 for(let i=0;i<10;i++){
  const y=3.92+i*3.04
  for(const [v,an,al] of [[-2.76,1.21,1.36],[-6.59,.71,.79],[-10.63,1.94,2.04],[-13.72,.63,.76]]){
   b(u-.106,y+1.63,v,.198,al,an,(i===5||i===7)&&an>1.5?0x65869d:vidrio)
   if(!d.detalle)continue
   b(u-.214,y+1.62-al*.5,v,.168,.083,an+.14,marco)
   if(an>1.5){
    b(u-.209,y+1.63,v,.062,al,.059,marco)
    b(u-.216,y+2.13,v,.064,.047,an,marco)
   }
  }
 }
}
// Anuncio 60775d54. Una sola planta de referencia en el tramo de las
// terrazas, sin repetir la distribución interior en el resto de la torre.
const vivienda=6,rasante=3.92+vivienda*3.04
function estratos(b,u,z,w,f,t){
 const bajo=rasante+.069,sobre=rasante+2.966
 b(u,bajo*.5-1,z,w,bajo+2,f,t)
 b(u,(sobre+H)*.5,z,w,H-sobre,f,t)
}
function apartamento(d,{b,y0}){
 // Ejes desde el paño interior de la corredera.
 // x crece hacia el muro de ladrillo y z hacia la cocina.
 const caja=(x,y,z,w,h,f,t)=>b(1.06-x,rasante+y,-1.15-z,w,h,f,t)
 const base=y0+rasante
 const cristal=(x,y,z,w,h,f,t)=>d.cristalClaro(1.06-x,base+y,-1.15-z,w,h,f,t)
 const claro=0xf3f3ed,aluminio=0xb0bbb9,marfil=0xded7c8,roble=0xcfb89a,
  madera=0xbaa889,panel=0x1d262c,acento=0xa46045,loza=0x586575
 const piso=.146
 caja(3.808,.074,4.859,7.729,.144,9.931,marfil)
 caja(3.804,2.904,3.907,7.752,.188,11.912,claro)
 caja(.044,1.464,4.877,.13,2.788,9.837,claro)
 caja(7.205,1.463,4.966,.156,2.785,9.844,claro)
 caja(4.401,1.47,4.87,.179,2.792,9.833,claro)
 caja(3.803,1.455,9.65,7.649,2.811,.36,claro)
 caja(3.819,piso,-1.069,7.47,.037,1.99,loza)
 // Dos hojas por corredera. Se dejan libres las vistas a la calle.
 caja(.71,1.486,-.023,1.36,2.733,.176,claro)
 caja(4.302,1.486,-.023,.94,2.733,.176,claro)
 caja(7.327,1.486,-.023,.658,2.733,.176,claro)
 caja(3.841,2.709,-.021,7.667,.242,.179,claro)
 for(const [x,w] of [[2.612,2.462],[5.889,2.266]]){
  const marco=(u,v)=>caja(u,1.36,v,.051,2.412,.048,aluminio)
  for(const y of [.183,2.551])caja(x,y,0,w,.049,.103,aluminio)
  for(const k of [-1,1]){
   marco(x+k*w*.49,0)
   marco(x+k*.012,k*.025)
   if(d.detalle)cristal(x+k*w*.246,1.364,k*.026,w*.467,2.316,.014,0x8eb3c1)
  }
  caja(x+.053,1.114,.071,.039,.297,.05,metalPuerta)
 }
 // Cuadro vegetal del balcón en la foto 3. La posición vertical del
 // apartamento es una estimación. La orientación del muro es local.
 caja(7.567,1.487,-1.062,.185,2.748,2.098,0xb46a4e)
 caja(7.437,1.704,-1.044,.109,.615,1.012,0x214b37)
 if(d.detalle){
  d.planta('view-juntas',1.06,base,-1.15,0,1,p=>{
   for(let j=0;j<16;j++)p(-3.802,.147,-.327-.601*j,7.497,.003,.006,0xc5bdad)
   for(let i=0;i<12;i++)p(-.41-.601*i,.148,-4.777,.005,.003,9.448,0xc5bdad)
   for(let j=0;j<5;j++)p(-3.824,.167,.196+.408*j,7.323,.003,.009,0x7b838f)
   for(let i=0;i<18;i++)p(-.237-.409*i,.167,1.03,.008,.003,1.896,0x7b838f)
   for(let i=0;i<31;i++){
    p(-7.466,.211+i*.085,1.076,.008,.009,1.939,0xcc9178)
    for(let j=0;j<6;j++)p(-7.466,.253+i*.085,.166+.327*j+.159*(i%2),.007,.078,.008,0xb77a60)
   }
  })
  for(let i=0;i<7;i++)for(let j=0;j<4;j++){
   const k=Math.sin(7*i+13*j),y=base+1.487+.139*j+.031*k,v=.292-.134*i-.023*Math.cos(i+j*7)
   d.esfera(-6.323+.021*k,y,v,.089,.091+.026*k,.108,[0x2f7345,0x274936,0x587847][(i+j)%3])
   if((i+j*3)%5===0)d.racimo(-6.236,y,v,.087,i*2.1,j%2?0xb24b56:0xc09775)
  }
 }
 // Remates bajos y paño de entrada al corredor.
 for(const x of [.127,4.295,4.512,7.109])caja(x,.205,4.706,.036,.12,9.411,0xbcb8a9)
 caja(2.622,.207,.082,2.564,.098,.135,aluminio)
 caja(.359,1.482,2.196,.541,2.79,4.315,claro)
 caja(.648,.211,2.197,.051,.131,4.313,0xbdb4a4)
 caja(.185,1.418,4.993,.068,2.526,1.116,roble)
 caja(.497,2.598,4.964,.823,.471,1.248,claro)
 caja(.779,2.438,2.734,.335,.319,1.225,0xf8faf7)
 caja(.949,2.336,2.734,.031,.052,1.064,0x455361)
 caja(.947,2.505,2.734,.026,.018,1.109,0xd2d6d6)
 if(d.detalle){
  for(const x of [.687,4.295]){
   caja(x,.506,3.762,.034,.126,.109,0xf0f1eb)
   caja(x,.513,3.762,.038,.051,.043,0xa9aeac)
  }
  for(const z of [.44,.776])caja(.637,.506,z,.027,.126,.109,0xd7dbd2)
  caja(4.621,1.287,.072,.121,.133,.034,0xc2c6bf)
  for(const [u,v] of [[2.196,1.876],[5.532,2.443],[1.889,-.927],[5.732,-.844],[2.163,6.83]])
   d.tronco(1.06-u,base+2.803,-1.15-v,.096,.096,.02,0xfff3d8)
 }
 // Barra de granito oscuro y cocina en U de las fotos 4, 5, 7 y 8.
 const granito=0x151b20,vidrioHumo=0x78898b,alacena=0xd6c9b4
 const frente=(x,y,z,w,h,t)=>caja(x,y,z,w,h,.045,t)
 caja(1.301,1.474,7.405,.151,2.748,3.976,claro)
 for(const y of [2.413,2.061])caja(1.751,y,7.975,.82,.049,.479,alacena)
 caja(2.788,1.483,8.313,3.139,2.721,.146,claro)
 caja(2.943,.615,5.753,2.639,.863,.572,claro)
 caja(2.936,1.042,5.743,2.744,.073,.735,granito)
 caja(1.603,.6,5.743,.087,.883,.736,granito)
 caja(3.916,.59,7.001,.661,.865,2.419,madera)
 caja(3.927,1.042,7.017,.772,.075,2.433,granito)
 caja(3.214,.603,7.924,2.063,.851,.602,madera)
 caja(3.188,1.043,7.911,2.136,.071,.685,granito)
 caja(4.272,1.372,6.987,.052,.717,2.451,granito)
 caja(3.225,1.372,8.214,2.117,.712,.064,granito)
 // Campana y módulos altos, dos vidrios verticalmente superpuestos.
 caja(3.058,2.081,8.025,1.918,.735,.397,alacena)
 caja(4.071,2.078,7.175,.405,.744,2.072,alacena)
 frente(3.068,2.084,7.731,.611,.695,alacena)
 frente(3.068,1.754,7.721,.713,.13,panel)
 frente(3.068,1.803,7.711,.731,.03,metalPuerta)
 frente(3.068,.621,7.605,.657,.676,panel)
 frente(3.068,.606,7.578,.551,.419,0x292e34)
 if(!d.detalle)return
 for(const k of [-1,1]){
  caja(3.837,2.075+k*.169,6.995,.053,.316,.752,0xe9dfcd)
  caja(3.808,2.075+k*.169,6.995,.024,.234,.649,vidrioHumo)
  cristal(3.79,2.075+k*.169,6.995,.012,.242,.66,0x95acb2)
  caja(3.851,2.074,6.994+k*.639,.046,.69,.49,alacena)
  caja(3.57,.64,6.91+k*.256,.044,.717,.497,alacena)
  frente(3.068+k*.57,.626,7.605,.454,.746,alacena)
  frente(3.074+k*.581,2.072,7.798,.492,.695,alacena)
  frente(3.068+k*.199,.906,7.566,.058,.056,aluminio)
  for(const z of [7.784,8.046]){
   d.tronco(1.06-(3.068+k*.151),base+1.102,-1.15-z,.101,.101,.051,panel)
   d.tronco(1.06-(3.068+k*.151),base+1.142,-1.15-z,.059,.059,.038,metalPuerta)
  }
 }
 caja(3.068,.809,7.518,.519,.037,.072,aluminio)
 for(let i=0;i<3;i++){
  caja(3.569,.366+i*.237,6.386,.043,.226,.491,alacena)
  caja(3.554,.425+i*.237,6.386,.037,.021,.288,metalPuerta)
  caja(2.025,.279+i*.305,5.75,.757,.037,.559,alacena)
 }
 caja(3.904,1.094,6.94,.438,.032,.676,aluminio)
 caja(3.912,1.111,6.94,.376,.025,.579,vidrioHumo)
 caja(4.186,1.244,6.948,.042,.321,.041,aluminio)
 caja(4.06,1.404,6.948,.288,.048,.043,aluminio)
 caja(3.923,1.362,6.948,.049,.128,.048,aluminio)
 for(let j=0;j<4;j++)caja(1.05,1.447,5.263-.214*j,.078,2.707,.092,roble)
}
const metalPuerta=0x69737b
function tomaInterior(vista,nombre,x,y,z,u,h,v,campo){
 const [[x1,z1],[x2,z2]]=trasera,t=Math.atan2(z2-z1,x1-x2),C=Math.cos(t),S=Math.sin(t)
 const punto=(x,z)=>[(x1+x2)/2+C*(1.06-x)-S*(1.15+z),(z1+z2)/2-S*(1.06-x)-C*(1.15+z)]
 const [X,Z]=punto(x,z),[U,V]=punto(u,v)
 return {vista,nombre,origen:ancla, ojo:[X,rasante+y,Z],campo,
  rumbo:Math.atan2(U-X,Z-V),inclinacion:Math.atan2(y-h,Math.hypot(U-X,Z-V))}
}
function balconesPatio(d,{b,vano,w,y0}){
 // Unos siete metros y medio de terraza entre el paño de ladrillo
 // y el blanco. El cerramiento de vidrio queda detrás del canto.
 const l=-w*.5,r=1.06,m=(l+r)*.5,an=r-l
 b(0,1.23,-1.53,w+.093,5.39,3.15,arcilla)
 b((r-l)*.5,H*.5+1.96,-1.535,-l-r+.036,H-3.92,3.155,arcilla)
 estratos(b,m,-2.183,an+.05,1.935,0x887364)
 b(r+.03,H*.5+1.96,.09,.21,H-3.92,.57,arcilla)
 b(0,H+.189,-1.141,w+.159,.526,4.471,carbon)
 b(m,H-.313,.769,an,.648,.34,arcilla)
 for(let i=0;i<10;i++){
  const y=3.92+i*3.04
  if(i===vivienda)apartamento(d,{b,y0})
  else vano(m-.021,y+1.409,-1.153,an-1.017,2.466,5,i%4===1?vidrio:sombra)
  vano(3.76,y+1.741,.1,1.04,1.398,1,i%3?vidrio:sombra)
  b(m,y,-.173,an+.105,.254,2.333,blanco)
  d.cristalClaro(m,y0+y+.639,.854,an-.128,1.033,.054,0x6d8995)
  b(m,y+1.179,.861,an-.084,.068,.085,marco)
  if(!d.detalle)continue
  for(let k=0;k<=7;k++)b(l+.066+k*(an-.132)/7,y+.641,.887,.043,1.069,.052,marco)
  b(m,y-.127,-.19,an-.031,.058,1.608,0xa89a82)
  b(3.88,y,.068,5.377,.039,.046,0xa65440)
  if(i===vivienda)continue
  d.cristalClaro(l+.079,y0+y+.637,-.104,.057,1.035,1.911,0x567587)
  b(l+.079,y+1.179,-.105,.085,.067,1.918,marco)
 }
}
function torre(d){
 for(const [j,[x,z,X,Z,f,c]] of frente.entries()){
  const {w,b,vano}=tramo(d,x,z,X,Z)
  // La planta se ensancha hacia la cara convexa. Un núcleo más ancho
  // completa cada junta por detrás de la piel de las viviendas.
  const retranqueo=j===0?1.29:0,fondo=j===0?16.84:f
  if(j===0){
   // Se vacía la banda de una sola planta sin cambiar la altura de
   // la torre ni el retorno de ladrillo del testero.
   estratos(b,0,-(fondo+retranqueo)/2,w+.12,fondo-retranqueo,c)
   estratos(b,0,-fondo*.56,w,fondo*.821,c)
   b(0,rasante+1.5,-3.912,w+.1,2.946,5.311,c)
   b(-3.837,rasante+1.5,-11.438,5.316,2.946,10.824,c)
  }else{
   b(0,H/2-1,-fondo/2,w+.12,H+2,fondo,c)
   b(0,H/2-1,-fondo*.56,w+(j===5?0:2.62),H+2,fondo*.821,c)
  }
  b(0,H+.19,-f*.5,w+.29,.38,f+.39,j===0?carbon:blanco)
  if(j===0){
   testero(d,b,w)
   b(-2.19,H*.5+1.96,-.65,8.76,H-3.92,1.42,arcilla)
   b(0,1.22,-.62,w,5.51,1.39,0xa8573e)
   for(const u of [-4.47,.12,4.42])vano(u,2.3,.121,2.59,1.31,2,sombra)
  }
  if(j===1)b(0,H*.5+.75,.075,w-.09,H-1.51,.17,carbon)
  if(j===3&&d.detalle){
   for(let i=0;i<35;i++){
    b((i-17)*.19,8.25,.082,.071,9.04,.135,i%2?0x99725b:0x9b745e)
    b((i-17)*.19,25.61,.082,.071,17.36,.135,i%2?0x99725b:0x9b745e)
   }
  }
  if(j===5){
   b(-w*.5+.45,H*.5,.72,.98,H,1.54,blanco)
   b(0,1.47,.62,w,4.87,1.69,arcilla)
  }
  for(let i=0;i<10;i++){
   const y=3.92+i*3.04
   if(j===0){
    // Ala de ladrillo, ventanas verticales y balcones con retorno.
    for(const a of [-5.31,.17])vano(a,y+1.57,.104,1.12,1.9,1,i%4?vidrio:sombra)
    vano(4.33,y+1.37,-1.228,3.91,2.46,3,sombra)
    b(4.33,y,-.422,4.34,.33,1.94,blanco)
    b(4.33,y+.63,.493,4.23,.93,.066,0x618093)
    b(4.33,y+1.14,.493,4.31,.051,.081,marco)
    if(d.detalle){
     for(let k=-2;k<=2;k++)b(4.33+k*1.057,y+.64,.532,.056,.99,.046,marco)
     b(6.45,y+.64,-.354,.054,.97,1.73,0x556f82)
     b(-2.2,y+.018,.07,8.73,.04,.028,0xa8523b)
    }
   }else if(j===2||j===4){
    const derecha=j===4
    if(derecha&&i%3===1)b(.08,y+.67,.065,w-.49,1.34,.139,miel)
    vano(0,y+1.96,.137,w-1.47,1.41,derecha?4:5,i%4===(derecha?3:1)?sombra:vidrio)
    if(d.detalle){
     b(0,y,.065,w-.03,.046,.092,0xa6998a)
     b((derecha?1:-1)*w*.48,y+1.52,.131,.22,3.04,.33,blanco)
    }
   }else if(j===3&&i===3){
    vano(0,y+1.7,.128,w-1.18,1.98,4,sombra)
    b(0,y+.33,.127,w-.06,.69,.27,miel)
   }
   if(j===5)for(let k=0;k<3;k++)b(w*.5+.083,y+1.56,-3.77-k*4.37,.113,1.52,1.76,vidrio)
  }
 }
 for(let j=0;j<trasera.length-1;j++){
  const panel=tramo(d,...trasera[j+1],...trasera[j])
  if(j===0){balconesPatio(d,panel);continue}
  const {w,b}=panel
  if(j<=3){
   // Extremo de ladrillo visto junto a las tumbonas y las bandas que
   // alternan debajo de las ventanas corridas del patio.
   const ladrillo=j===1
   b(0,H*.5-1,-1.54,w+.087,H+2,3.14,ladrillo?arcilla:blanco)
   b(0,H+.167,-1.45,w+.135,.337,3.31,ladrillo?0xa85a42:marco)
   const c=ladrillo?1.82:0,an=ladrillo?w*.47:w-.69
   if(ladrillo)b(-w*.5+1.48,H*.5+1.96,.066,2.971,H-3.92,.135,0xb55539)
   for(let i=0;i<10;i++){
    const y=3.92+i*3.04
    panel.vano(c,y+1.918,.17,an,1.281,ladrillo?3:6,i%4===1?0x405661:0x273c4c)
    const tono=i%4===1?(j===2?miel:0xafa06d):i%3===1?0xcbcac3:0xe1dfd6
    b(c,y+.622,.13,an+.148,1.23,.169,tono)
    if(!d.detalle)continue
    if((3*i+j)%5===0)b(c+an*.239,y+1.918,.232,an*.158,1.142,.031,i%2?0xd3b893:0xbecbd2)
    if(ladrillo)b(-w*.29,y+.035,.142,.384*w,.049,.024,0xa4523e)
    b(c,y+.018,.228,an+.14,.044,.088,0xa8a197)
   }
   continue
  }
  b(0,H*.5-1,-1.54,w+.087,H+2,3.14,blanco)
  b(0,H+.19,-1.45,w+.13,.38,3.33,blanco)
  for(let i=0;i<10;i++){
   const y=3.92+i*3.04
   for(const s of [-1,1])b(s*w*.239,y+1.76,.197,w*.262,1.45,.127,vidrio)
   if(d.detalle)b(0,y,.161,w,.137,.19,0xd6d2c6)
  }
 }
}
function acceso(d){
 const {b,y0,vano}=tramo(d,-3365.8,-1101.5,-3351,-1102.7)
 b(-.81,1.59,.162,13.03,4.43,.76,0x524942)
 vano(-1.13,1.94,.594,10.79,3.26,8,sombra)
 b(5.66,1.66,1.04,1.16,4.36,1.89,0x8f705d)
 b(-1.81,3.898,1.82,14.82,.27,4.06,blanco)
 b(-1.81,3.72,1.73,14.64,.092,3.81,acero)
 for(const u of [-6.39,2.73]){
  d.viga(u,3.97+y0,3.65,u,6.82+y0,.14,.042,acero)
  b(u,6.8,.21,.143,.22,.23,acero)
 }
 for(let i=0;i<4;i++)b(-3.74,.012-.116*i,1+i*.71,5.15,1.27,.76,0xd5c7b4)
 // Cerramiento bajo de láminas blancas, interrumpido frente a los escalones.
 for(const [x,w] of [[5.57,12.91],[-8.56,3.85]]){
  b(x,.11,3.49,w,1.37,.271,0x948b83)
  b(x,1.11,3.49,w,.78,.071,0x8e8982)
  if(d.detalle)for(let u=x-w/2;u<x+w/2;u+=.19)b(u,1.134,3.604,.133,.953,.155,blanco)
 }
 b(-10.21,.31,2.19,4.65,1.62,1.61,0x65615c)
 b(-10.21,1.27,2.19,4.53,.41,1.56,0x385530)
 if(d.detalle)for(let i=0;i<13;i++)d.esfera(-12.24+i*.335,y0+1.52+.12*Math.sin(i*2),2.14,.42,.41,.61,0x456334)
 b(-6.36,H+1.09,-9.6,7.88,2.17,5.11,0xbeb8ab)
 d.arbol(12.29,2.93,7.4,'arbol')
 d.orientar()
}

// Cotas relativas a la torre. El vaso se dibuja con la misma textura
// que la playa, de modo que el reflejo no se extienda sobre el piso seco.
const ejeAgua=Math.PI+.135,centroAgua=[-3363,-1118.4]
function borde(g){
 g.beginPath()
 g.moveTo(-10.53,1.96)
 g.quadraticCurveTo(-9.49,1.68,-7.03,1.53)
 g.lineTo(-7.03,5.03)
 g.quadraticCurveTo(-8.36,5.04,-10.53,5.32)
 g.closePath()
 g.moveTo(-4.85,1.58)
 g.bezierCurveTo(-.1,1.94,4.15,1.96,8.92,1.14)
 g.lineTo(8.92,6.21)
 g.bezierCurveTo(5.88,6.61,1.84,6.29,-2.69,5.73)
 g.lineTo(-4.85,5.16)
 g.closePath()
}
function mosaicos(g,w,h){
 g.scale(w/27,h/8.4)
 g.translate(13.5,-.5)
 g.fillStyle='#b3a398'
 g.fillRect(-13.5,.5,27,8.4)
 for(let i=-30;i<30;i++)for(let j=1;j<=19;j++){
  const t=Math.sin(i*107+j*37)
  g.fillStyle=t<-.58?'#e2d7c5':t>.56?'#f1e6d5':'#ebdecd'
  g.fillRect(i*.45+.008,j*.45+.008,.434,.434)
 }
 // Franja oscura de laja junto al cerramiento. Se escalonan las juntas.
 for(let j=0;j<5;j++)for(let i=-40;i<40;i++){
  g.fillStyle=['#995643','#a4624f','#995a51','#905b4b'][(i+3*j)&3]
  g.fillRect(i*.35+(j%2)*.175,7.016+j*.178,.335,.166)
 }
 borde(g)
 for(const [t,c] of [[.492,'#b49d83'],[.449,'#fff7e8'],[.137,'#447d91']]){
  g.lineWidth=t;g.strokeStyle=c;g.stroke()
 }
 g.save()
 g.clip()
 const agua=g.createLinearGradient(0,1,0,6.8)
 for(const [v,c] of [[0,'#1785a9'],[.23,'#23b8ce'],[.62,'#50d7e7'],[1,'#1c94b6']])agua.addColorStop(v,c)
 g.fillStyle=agua
 g.fillRect(-12,1,22,6)
 g.strokeStyle='rgba(11,75,118,.29)'
 g.lineWidth=.011
 g.beginPath()
 for(let i=-90;i<80;i++){g.moveTo(.125*i,1);g.lineTo(.125*i,7)}
 for(let j=8;j<=56;j++){g.moveTo(-11,.125*j);g.lineTo(10,.125*j)}
 g.stroke()
 for(let i of [-9.45,-4.05,.76,6.74]){
  const luz=g.createRadialGradient(i,4.72,.03,i,4.72,1.84)
  luz.addColorStop(0,'rgba(213,255,255,.65)')
  luz.addColorStop(1,'rgba(164,245,255,0)')
  g.fillStyle=luz;g.fillRect(i-2,2.72,4,4)
 }
 g.restore()
}
function patioAgua(d){
 const [X,Z]=centroAgua
 const y0=cota(...ancla)-cota(X,Z),nivel=3.92+y0
 d.orientar(X,Z,ejeAgua)
 const b=(x,y,z,w,h,f,c,a=0)=>d.caja(x,nivel+y,z,w,h,f,a,c)
 const v=(x,y,z,u,h,t,r,c)=>d.viga(x,nivel+y,z,u,nivel+h,t,r,c)
 const piedra=0xded1bf,negro=0x34343b
 b(0,-2.69,3.13,27.01,5.33,11.56,0xb3a699)
 b(0,-.243,3.13,27.06,.458,11.61,piedra)
 // La cámara distante conserva el perfil de los dos vasos.
 if(d.detalle)d.losa(0,3.92+y0,4.7,27,8.4,mosaicos,true)
 else{
  b(-8.78,-.0082,3.44,3.6,.01,3.42,0x44bed0)
  b(2.04,-.0082,3.82,13.78,.01,4.48,0x36a5bb)
 }
 // Ventilación sobre el zócalo y pretil del jardín.
 for(const x of [-10.8,-5.4,0,5.4,10.8]){
  b(x,-1.24,8.921,4.86,1.12,.047,negro)
  if(d.detalle)for(let j=0;j<7;j++)b(x,-1.73+j*.154,8.964,4.88,.088,.088,acero)
  b(x,.19,8.56,5.4,.394,.668,0x8f6c5b)
  b(x,.39,8.56,5.38,.06,.721,piedra)
  b(x,.448,8.56,5.27,.064,.52,0x584332)
  if(d.detalle)for(let j=-3;j<=3;j++)d.esfera(x+j*.71,nivel+.63,8.56,.445,.264+.083*Math.sin(x+j),.34,j%2?0x486237:0x637640)
 }
 for(const x of [-13.32,13.32]){
  b(x,.494,3.7,.283,1.019,10.285,0x987c6c)
  b(x,1.034,3.7,.317,.06,10.335,piedra)
 }
 for(const z of [7.98,8.16]){
  b(.02,1.028,z,26.45,.036,.041,acero)
  if(d.detalle)for(let j=-10;j<=10;j++)b(j*1.313,.523,z,.043,1.04,.051,marco)
 }
 if(!d.detalle){d.orientar();return}
 d.cristalClaro(0,nivel+.541,8.015,26.47,.938,.039,0x8caab6)
 // Cubiertas oscuras bajas junto a un paño de la fachada.
 for(const [x,w,z,a] of [[-9.77,3.786,.021,-.139],[2.68,6.54,.487,.107]]){
  b(x,.813,z,w,1.67,1.43,0x866353,a)
  b(x,1.688,z,w+.087,.14,1.474,negro,a)
 }
 for(const [x,z] of [[-7.08,3.316],[-4.79,3.343]]){
  b(x,.044,z,.17,.089,3.867,0x455f6a)
  for(let j=-1;j<=1;j++)b(x,.492,z+j*1.835,.051,.984,.055,marco)
  b(x,.979,z,.057,.044,3.74,acero)
  d.cristalClaro(x,nivel+.496,z,.04,.851,3.617,0x52849a)
 }
 for(let i=-2;i<=2;i++)b(-5.945+i*.414,.053,3.298,.406,.087,3.65,0xd7cebc)
 // Dos tumbonas al otro extremo, con respaldo inclinado y patas cortas.
 for(let z of [3.64,4.797]){
  const x=10.91
  b(x,.314,z,1.51,.088,.704,negro)
  b(x,.374,z,1.48,.069,.674,0x60636b)
  for(const lado of [-.326,.326]){
   const w=z+lado
   for(const t of [-.6,.6])b(x+t,.156,w,.042,.306,.047,acero)
   v(x+.6,.309,w,x+1.056,.974,w,.029,acero)
  }
  for(let k=0;k<8;k++)b(x+.625+k*.058,.38+k*.083,z,.102,.115,.625,0x4d515b)
 }
 for(let z of [2.05,2.635]){
  v(8.59,.029,z,8.59,.7,z,.029,marco)
  v(8.59,.7,z,8.694,.798,z,.029,marco)
  v(8.694,.798,z,9.095,.798,z,.029,marco)
  v(9.095,.798,z,9.157,.704,z,.029,marco)
  v(9.157,.705,z,9.157,0,z,.029,marco)
 }
 d.orientar()
}

export const villaMas=[{
 id:'villa-sunset-view',n:'Sunset View',dir:'Carrera 49E #98A-52',
 fuente:'https://hotelandplace.com/es/hotel/acogedor-apartamento-en-exclusivo-barrio-de-barranquilla',
 alcance:'Acceso en la 49E. Testero y balcones de la 99 por posición. Piscina doble y ventanas según foto nocturna. Interior y terraza del anuncio de venta. Posición y altura aproximadas.',
 perspectivas:[{vista:'patio',nombre:'Balcones hacia la calle 99',origen:ancla,
  ojo:[-3425.7,20.46,-1125.85],rumbo:Math.atan2(38.65,-15.86),inclinacion:.019,campo:48},
  {vista:'piscina',nombre:'Piscinas desde arriba',origen:ancla,
   ojo:[-3346.961,20.407,-1126.219],rumbo:-1.96762,inclinacion:.46195,campo:83.72},
  {vista:'puente',nombre:'Pasarela entre los vasos',origen:ancla,
   ojo:[-3354.676,5.53,-1126.211],rumbo:-1.993,inclinacion:.174,campo:56},
  {vista:'ventanas',nombre:'Franjas de color del patio',origen:ancla,
   ojo:[-3362.944,5.56,-1124.675],rumbo:-2.327,inclinacion:-.518,campo:75},
  tomaInterior('sala-view','Sala y balcón',3.743,1.52,5.313,1.093,1.022,.143,58),
  tomaInterior('terraza-view','Muro de ladrillo y jardín vertical',4.774,1.519,2.531,6.141,1.241,-.211,59),
  tomaInterior('cocina-view','Cocina y barra',2.902,1.648,4.411,2.831,1.223,7.786,56)],
 x:-3349,z:-1084,a:Math.atan2(-12,18),elevacion:-.319,radio:116,
 ocultar:[ancla],alto:4.48,
 solidos:[[[-13.5,-2.45],[13.5,-2.45],[13.5,8.91],[-13.5,8.91]].flatMap(([u,v])=>[
  centroAgua[0]+u*Math.cos(ejeAgua)+v*Math.sin(ejeAgua),
  centroAgua[1]-u*Math.sin(ejeAgua)+v*Math.cos(ejeAgua)])],
 dibujar(d){torre(d);acceso(d);patioAgua(d)}
}]
