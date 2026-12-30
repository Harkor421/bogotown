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
function balconesPatio(d,{b,vano,w,y0}){
 // Unos siete metros y medio de terraza entre el paño de ladrillo
 // y el blanco. El cerramiento de vidrio queda detrás del canto.
 const l=-w*.5,r=1.06,m=(l+r)*.5,an=r-l
 b(0,1.23,-1.53,w+.093,5.39,3.15,arcilla)
 b((r-l)*.5,H*.5+1.96,-1.535,-l-r+.036,H-3.92,3.155,arcilla)
 b(m,H*.5+1.96,-2.183,an+.05,H-3.92,1.935,0x887364)
 b(r+.03,H*.5+1.96,.09,.21,H-3.92,.57,arcilla)
 b(0,H+.189,-1.141,w+.159,.526,4.471,carbon)
 b(m,H-.313,.769,an,.648,.34,arcilla)
 for(let i=0;i<10;i++){
  const y=3.92+i*3.04
  vano(m-.021,y+1.409,-1.153,an-1.017,2.466,5,i%4===1?vidrio:sombra)
  vano(3.76,y+1.741,.1,1.04,1.398,1,i%3?vidrio:sombra)
  b(m,y,-.173,an+.105,.254,2.333,blanco)
  d.cristalClaro(m,y0+y+.639,.854,an-.128,1.033,.054,0x6d8995)
  b(m,y+1.179,.861,an-.084,.068,.085,marco)
  if(!d.detalle)continue
  for(let k=0;k<=7;k++)b(l+.066+k*(an-.132)/7,y+.641,.887,.043,1.069,.052,marco)
  b(m,y-.127,-.19,an-.031,.058,1.608,0xa89a82)
  b(3.88,y,.068,5.377,.039,.046,0xa65440)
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
  b(0,H/2-1,-(fondo+retranqueo)/2,w+.12,H+2,fondo-retranqueo,c)
  b(0,H/2-1,-fondo*.56,w+(j===0||j===5?0:2.62),H+2,fondo*.821,c)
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
export const villaMas=[{
 id:'villa-sunset-view',n:'Sunset View',dir:'Carrera 49E #98A-52',
 fuente:'https://hotelandplace.com/es/hotel/acogedor-apartamento-en-exclusivo-barrio-de-barranquilla',
 alcance:'Acceso en la 49E. Testero de la 99 y extremo de los balcones de atrás por posición.',
 perspectivas:[{vista:'patio',nombre:'Balcones hacia la calle 99',origen:ancla,
  ojo:[-3425.7,20.46,-1125.85],rumbo:Math.atan2(38.65,-15.86),inclinacion:.019,campo:48}],
 x:-3349,z:-1084,a:Math.atan2(-12,18),elevacion:-.319,radio:116,
 ocultar:[ancla],dibujar(d){torre(d);acceso(d)}
}]
