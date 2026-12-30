// Villa Santos. Esquinas de la carrera 50 y altura de la calle 109.
// Plantas © colaboradores de OpenStreetMap. Ver norte/villaTorres50.md.
import {cota} from './terreno.js'

const cal=0xece7dc,perla=0xd8d3c8,canela=0xb58461,arena=0xd5ae87,
 gris=0x858078,carbon=0x413f3c,acero=0x686965,vidrio=0x506974
const {atan2,sin,cos}=Math
const delfoz=[-4073.3,-1484.3,2.6748],esquina=[-4098,-1493.4,2.6998],casas=[-4167.8,-1511.3,-2.0126]
const planta=3.12,azotea=7*planta

function punto([x,z,a],u,v){return [x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]}
function visita(base,u,v,frente,elevacion){
 const [x,z]=punto(base,u,v),[X,Z]=punto(base,0,frente)
 return {x,z,a:atan2(X-x,z-Z),elevacion,radio:116,ocultar:[base.slice(0,2)]}
}
function caja(d,base){
 d.orientar(...base)
 return (u,y,v,w,h,f,t)=>d.caja(u,y,v,w,h,f,0,t)
}
// Los dos volúmenes se distinguen desde La Ría. Las divisiones de los
// paños del fondo se estiman. El costado junto a la 108 es casi ciego.
function cuerpo(d,b,w,f,tono){
 const h=azotea,fachada=f-1.34
 b(0,h/2-.53,-.67,2*w,h+1.06,2*f-1.34,cal)
 for(const s of [-1,1]){
  b(s*(w-.186),h/2-.47,-.018,.39,h+.94,2*f-.058,tono)
  b(s*(w-.13),h+.178,-.016,.274,.38,2*f-.036,tono)
 }
 b(0,h-.084,0,2*w+.078,.186,2*f+.052,perla)
 b(0,h+.186,-f+.097,2*w,.374,.193,cal)
 for(let i=0;i<7;i++){
  const y=i*planta+1.63
  for(const k of [-.71,-.29,.29,.71]){
   const x=w*k
   b(x,y,-f-.026,2.422,1.308,.126,(i+Math.sign(x))%3?vidrio:0x78929a)
   if(d.detalle){
    b(x,y,-f-.113,.067,1.332,.067,cal)
    b(x,y-.694,-f-.083,2.591,.105,.23,perla)
   }
  }
  for(const s of [-1,1])for(const v of [-f*.47,f*.357]){
   if(tono===arena&&s>0&&(v<0||i!==5&&i!==1))continue
   b(s*(w+.047),y,v,.122,1.326,2.031,vidrio)
   if(d.detalle)b(s*(w+.129),y,v,.055,1.35,.086,cal)
  }
 }
 // La entrada y los balcones están retranqueados de la losa de cubierta.
 b(0,1.415,fachada+.131,2*w-.747,3.39,.281,perla)
 d.cieloRaso(0,3.047,f-.369,2*w-.372,.146,1.836,cal)
}
function ventanal(d,b,x,y,v,w,t){
 b(x,y,v,w,2.218,.108,t)
 d.perfiles(x,y,v+.091,w,2.237,.076,5,false,cal)
 if(d.detalle)b(x,y+.878,v+.087,w,.047,.05,cal)
}
function antepecho(d,b,x,y,v,w){
 b(x,y+.944,v,w,.075,.085,acero)
 b(x,y+.158,v,w,.099,.108,acero)
 if(!d.detalle)return
 d.perfiles(x,y+.53,v,w,.902,.053,5,false,acero)
 d.cristalClaro(x,y+.54,v-.035,w-.047,.741,.027,0x91b7c3)
}
function acceso(d,b,f,w,h,n){
 const v=f-1.02
 for(const s of [-1,1]){
  const x=s*w*.329
  b(x,1.551,v,w*.208,1.645,.125,vidrio)
  b(x,.709,v+.077,w*.225,.092,.234,cal)
  d.perfiles(x,1.555,v+.104,w*.203,1.638,.061,5,false,perla)
  d.perfiles(x,1.555,v+.108,w*.203,1.638,.062,3,true,perla)
 }
 b(0,1.435,v,4.568,2.814,.155,carbon)
 b(0,1.493,v+.092,4.213,2.218,.083,0x82a7af)
 d.perfiles(0,1.493,v+.158,4.176,2.23,.113,5,false,cal)
 b(0,1.507,v+.169,.091,2.184,.145,perla)
 b(0,2.621,v+.19,4.451,.175,.376,cal)
 b(0,h-.55,f-.104,4.956,1.106,1.814,perla)
 for(let i=0;i<n;i++)b(0,h-.629-.132*i,f+.984+.36*i,4.85,1.002,.364,cal)
 if(d.detalle){
  for(const s of [-1,1]){
   b(.173*s,1.338,v+.241,.04,.55,.064,gris)
   b(2.56*s,2.026,v+.173,.194,.461,.147,0xffedbe)
  }
 }
}
// Planta 703270632. Dos bandas de balcones profundos entre los macizos.
// El techo deja libre el lado de césped con una pérgola hacia la 107.
function torre107(d){
 const b=caja(d,delfoz)
 cuerpo(d,b,10.58,6.73,canela)
 acceso(d,b,6.73,20.61,.374,3)
 for(const s of [-1,1]){
  const centro=3.413*s
  b(8.378*s,12.521,5.97,4.341,18.868,1.465,canela)
  b(10.444*s,12.449,6.703,.201,18.756,.124,arena)
  b(.359*s,12.454,6.028,.696,18.858,1.48,0x6b5241)
  for(let i=1;i<7;i++){
   const y=i*planta
   b(s*3.427,y,6.245,6.724,.194,1.818,perla)
   b(s*5.314,y-.016,6.773,10.513,.109,.164,cal)
   b(s*6.177,y+1.557,6.203,.192,3.077,1.572,arena)
   ventanal(d,b,centro,y+1.288,5.459,5.043,(i+s)%3?vidrio:0x81959c)
   antepecho(d,b,centro,y+.081,7.048,5.415)
   if(d.detalle){
    b(centro,y+2.586,5.681,5.302,.154,.601,gris)
    b(centro,y-.026,7.155,5.556,.091,.063,cal)
    if((i+s)%4===0)b(centro-.738*s,y+1.315,5.533,1.286,2.087,.034,0xb0b6ab)
   }
  }
 }
 const y=azotea
 b(0,y+.247,6.68,21.145,.487,.177,canela)
 b(4.371,y+1.367,-1.018,9.772,2.724,7.883,perla)
 b(4.371,y+2.78,-1.018,10.125,.157,8.238,cal)
 b(3.758,y+1.371,2.952,6.323,2.174,.127,vidrio)
 d.perfiles(3.758,y+1.371,3.049,6.323,2.179,.061,5,false,acero)
 b(-5.464,y+.062,1.814,9.545,.097,9.204,0x789451)
 for(const x of [-8.992,-3.672])for(const v of [-.43,3.213])b(x,y+1.22,v,.164,2.408,.164,cal)
 b(-6.332,y+2.438,1.394,5.716,.152,4.023,cal)
 if(d.detalle)for(let i=0;i<11;i++)b(-9.041+i*.541,y+2.562,1.391,.129,.147,4.154,perla)
 d.orientar()
}
// Planta 703270634. La banda marrón termina antes de las dos últimas
// hileras, donde la fachada vuelve a atravesar todo el ancho.
function torre108(d){
 const b=caja(d,esquina)
 cuerpo(d,b,9.766,5.942,arena)
 acceso(d,b,5.942,19.321,.514,5)
 const bronce=0x695344
 b(-3.514,9.337,5.538,3.631,12.569,1.83,bronce)
 if(d.detalle)for(let i=0;i<15;i++)b(-5.192+.242*i,9.353,6.49,.111,12.52,.096,0x584637)
 for(let i=1;i<7;i++){
  const y=i*planta
  const tramos=i<5?[[-7.433,4.096],[3.918,11.216]]:[[0,18.942]]
  for(const [x,w] of tramos){
   b(x,y+.019,5.57,w,.197,2.043,perla)
   b(x,y+.218,6.473,w,.392,.279,arena)
   b(x,y+2.838,6.269,w,.411,.694,0xbe9269)
   const n=Math.ceil(w/5.71)
   for(let k=0;k<n;k++){
    const u=x-w/2+(k+.5)*w/n
    ventanal(d,b,u,y+1.384,4.684,w/n-.109,(i+k)%3?0x3e585c:0x75888c)
    if(i===6){
     b(u,y+1.488,6.397,w/n-.054,2.217,.133,0x78949c)
     d.perfiles(u,y+1.488,6.483,w/n,2.237,.1,5,false,acero)
    }else antepecho(d,b,u,y+.201,6.468,w/n)
   }
   if(d.detalle)b(x,y-.172,6.528,w,.248,.157,cal)
  }
 }
 const y=azotea
 b(0,y+.298,5.914,19.527,.611,.263,arena)
 b(-1.785,y+1.349,-.446,12.384,2.728,6.273,bronce)
 b(-1.785,y+2.769,-.446,12.751,.198,6.602,cal)
 b(-1.785,y+1.45,2.716,11.304,1.887,.119,carbon)
 d.perfiles(-1.785,y+1.45,2.801,11.304,1.892,.107,5,false,perla)
 // Jardines escalonados siguiendo las cotas. El césped lateral de
 // la 108 deja paso entre el jardín y el borde de la calzada.
 for(const [x,v,w,f] of [[-5.975,8.724,6.828,3.945],[6.018,8.724,6.926,3.945],
  [12.716,3.88,4.637,11.483],[16.313,-.352,2.286,5.413]]){
  const alto=cota(...punto(esquina,x,v))-cota(esquina[0],esquina[1])+.398
  b(x,alto-.499,v,w,.998,f,cal)
  b(x,alto+.021,v,w-.272,.097,f-.282,0x769448)
  if(!d.detalle)continue
  for(let j=-2;j<=2;j++){
   const u=x+w*.132*j,z=v+.266*f
   for(let i=0;i<4;i++)d.mata(u,alto+.066,z,.48+.093*((i+j+3)%3),1.53*i+.317*j,0x496527)
  }
 }
 d.orientar()
}
// Planta 624212971. Volumen de referencia para la silueta de la 109.
// Los huecos y las dos crujías son aproximaciones. Sin rótulo ni placa.
function baja109(d){
 const b=caja(d,casas)
 b(0,2.572,-.036,15.223,7.325,22.154,0xe1d8ca)
 b(0,6.214,-.036,15.468,.203,22.413,cal)
 b(0,6.431,11.044,15.4,.29,.205,perla)
 for(const s of [-1,1]){
  const u=s*4.561
  b(s*3.794,3.095,11.61,7.574,.218,1.823,cal)
  b(s*1.513,1.348,11.109,1.418,2.576,.203,carbon)
  b(s*1.513,1.345,11.228,1.169,2.337,.072,0x835e43)
  b(u,1.358,11.109,4.317,2.566,.192,acero)
  d.perfiles(u,1.352,11.242,4.293,2.518,.115,8,true,perla)
  ventanal(d,b,u,4.41,11.098,3.672,vidrio)
  antepecho(d,b,s*3.79,3.181,12.407,7.323)
  for(const y of [1.667,4.769]){
   b(u,y,-11.177,3.168,1.233,.161,vidrio)
   for(const v of [-7.821,-3.22,2.718,7.66])b(s*7.667,y,v,.148,1.281,1.701,vidrio)
  }
 }
 b(0,4.687,11.716,.149,3.051,1.616,perla)
 d.orientar()
}
const fuente='https://static-resources-elementor.mirai.com/wp-content/uploads/sites/2300/home-slide-ubicacion-1.webp'
const [cx,cz]=punto(delfoz,1.6,61),[tx,tz]=punto(delfoz,13,3.6)
export const villaTorres50=[{
 id:'villa-delfoz',n:'Edificio Delfoz',dir:'Carrera 50 #107-15',fuente,
 alcance:'Frente de la 107 y terraza desde la foto del hotel · asignación por dirección, pisos y accesos estimados',
 ...visita(delfoz,-4.238,24.35,6.7,-.366),pisosJuego:7,alturaJuego:azotea,dibujar:torre107,
 perspectivas:[{vista:'esquinas',nombre:'Las dos esquinas desde la carrera 50',origen:delfoz.slice(0,2),
  ojo:[cx,31,cz],rumbo:atan2(tx-cx,cz-tz),inclinacion:.347,campo:58}]
},{
 id:'villa-balcones-108',n:'Balcones de la 108',dir:'Carrera 50 con calle 108',fuente,
 alcance:'Fachada, jardín y casetón a partir de la vista nocturna · sin nombre confirmado, alturas estimadas',
 ...visita(esquina,5.778,23.667,5.951,-.352),pisosJuego:7,alturaJuego:azotea,dibujar:torre108
},{
 id:'villa-baja-109',n:'Viviendas de la 109',dir:'Calle 109 entre carreras 49E y 50',
 fuente:'https://es.scribd.com/doc/51437511/CLASIFICADOSWEB2403',
 alcance:'Dos pisos estimados por comparación de siluetas · planta sin foto específica ni nombre confirmado',
 ...visita(casas,5.675,28.43,11,-.099),pisosJuego:2,alturaJuego:6.24,dibujar:baja109
}]
