// La carrera 48 se ve desde las dos alas de Piamonti. El retiro
// central de la planta se mantiene abierto. Ver norte/villaVecinos.md.
import {cota} from './terreno.js'

const {sin,cos,atan2}=Math
const X=-3644.9,Z=-951.5,A=2.6998,C=cos(A),S=sin(A)
const punto=(u,v)=>[X+C*u+S*v,Z-S*u+C*v]
const crema=0xe0d5c1,claro=0xf2e7d4,gris=0x9f9990,ladrillo=0xc96f4c,
 teja=0xa9533a,metal=0x353636,marco=0x9b9895,cristal=0x495860,tinta=0x2c373b

// Testero visto desde el cuarto piso de Brizza. Los extremos se adelantan
// respecto a la franja central. Las diagonales quedan por fuera del vidrio.
function espalda(d,b){
 const yeso=0xe4dfcf,cal=0xf0ede4,marfil=0xeee7d5,gris=0x85827d
 for(const [x,z,w,t] of [[-8.259,-9.905,8.824,yeso],[.609,-8.601,8.934,marfil],[8.909,-9.229,7.747,cal]])
  b(x,6.746,z-.014,w,17.323,.045,t)
 function celosia(x,y,z,w){
  b(x,y+.32,z,w,.637,.043,0x85827a)
  if(!d.detalle)return
  for(const h of [.019,.623])b(x,y+h,z-.041,w,.048,.067,cal)
  const n=4
  for(let j=0;j<n;j++)for(const s of [-1,1]){
   const a=j*w/n+x-w*.5,l=z-.053,u=y+.317
   d.viga(a,u,l,a+w/(n*2),u+s*.291,l,.024,cal)
   d.viga(a+w/n,u,l,a+w/(n*2),u+s*.291,l,.024,cal)
  }
 }
 for(let j=0;j<5;j++){
  const y=.631+3.001*j
  // Vanos altos y ranuras de ventilación.
  for(const [x,z,w] of [[-11.731,-9.972,1.174],[-9.329,-9.972,1.121],
   [-5.159,-9.972,1.211],[-2.856,-8.692,1.314],[3.483,-8.692,1.293],
   [6.482,-9.298,1.184],[9.376,-9.298,1.279]]){
   if(j===4&&x>5)continue
   const vol=x===-5.159||x===6.482
   const f=vol ? .579 : .062,a=z-f,i=x===3.483&&j===0
   if(vol){
    b(x,y+1.428,z-.18,w+.22,2.996,.613,x>0?cal:yeso)
    b(x+Math.sign(x)*(w*.5+.122),y+1.711,z-.343,.055,1.738,.539,tinta)
   }
   b(x,y+1.638,a,w,1.902,.194,j===2&&x<0?0x594e45:tinta)
   if(d.detalle){
    b(x,y+1.638,a-.108,.045,1.911,.048,metal)
    b(x,y+.697,a-.099,w+.104,.079,.235,cal)
   }
   if(i){
    b(x,y+1.088,a-.227,.837,.621,.352,cal)
    if(d.detalle)d.esfera(x+.146,y+1.08,a-.411,.476,.47,.039,0x404846)
   }else if(j===2&&(x===-2.856||x===-5.159)){
    b(x,y+1.009,a-.128,w,.674,.129,yeso)
   }else if(x!==3.483||j===2)celosia(x,y+.743,a-.156,w*.978)
  }
  for(const [x,z,w] of [[-7.387,-9.992,.953],[-4.118,-9.992,.856],[1.684,-8.731,.781],[4.821,-8.731,.947],[12.061,-9.323,.85]])
   b(x,y+2.33,z,w,.355,.137,metal)
  if(d.detalle){
   b(.731,y-.067,-8.649,8.401,.016,.028,0xcac3b9)
   b(-8.26,y-.067,-9.946,8.798,.016,.028,0xcac3b9)
  }
 }
 // Paño alto sobre los vanos del ala de la calle 100 y dos respiraderos.
 b(6.147,13.987,-9.692,2.376,3.653,1.156,0xd9d3c7)
 b(6.147,15.817,-9.695,2.418,.107,1.184,gris)
 for(const x of [10.38,11.658]){
  b(x,13.115,-9.317,1.095,.908,.146,metal)
  if(d.detalle)for(let i=0;i<7;i++)b(x-.456+.152*i,13.114,-9.406,.028,.914,.039,gris)
 }
}

function piamonti(d){
 d.orientar(X,Z,A)
 const b=(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
 const h0=cota(X,Z),piso=(x,z)=>cota(...punto(x,z))-h0
 function ventana(x,y,z,w,h,n=2){
  b(x,y,z,w+.113,h+.103,.112,marco)
  b(x,y,z+.081,w,h,.073,(x+y)%3>1.56?cristal:tinta)
  if(!d.detalle)return
  for(let j=1;j<n;j++)b(x+w*(j/n-.5),y,z+.129,.041,h,.051,marco)
  b(x,y-h*.5-.039,z+.083,w+.125,.077,.231,gris)
 }
 // La parte central del antepecho se remata con una celosía oscura
 // de rombos. A media distancia solo se conserva la orla de ladrillo.
 function balcon(x,y,z,w){
  b(x,y+.048,z+.632,w,.171,1.37,crema)
  b(x,y+.53,z+1.248,w,.826,.179,ladrillo)
  for(const s of [-1,1])b(x+s*(w-.157)*.5,y+.524,z+.578,.157,.861,1.201,teja)
  b(x,y+.957,z+1.254,w+.056,.083,.208,teja)
  b(x,y+1.13,z+1.268,w,.052,.061,metal)
  b(x,y+.564,z+1.35,w*.607,.465,.051,0x866455)
  if(!d.detalle)return
  for(let j=0;j<=6;j++)b(x+.156*w*(j-3),y+1.018,z+1.272,.038,.188,.042,metal)
  for(let j=0;j<5;j++){
   const r=w*.0586,u=x+2*r*(j-2)
   for(const s of [-1,1]){
    d.viga(u-r,y+.566,z+1.389,u,y+.566+s*.209,z+1.389,.014,0xccac8a)
    d.viga(u+r,y+.566,z+1.389,u,y+.566+s*.209,z+1.389,.014,0xccac8a)
   }
  }
 }
 // Planta 674278653 en U. El fondo del patio es nueve metros más
 // profundo que el testero izquierdo. El ala derecha adelanta medio metro.
 for(const [x,z,w,f] of [[-8.259,-.21,8.824,19.391],[.609,-4.302,8.934,8.598],[8.909,.368,7.747,19.193]]){
  b(x,6.808,z,w,17.267,f,crema)
  b(x,15.467,z,w+.032,.152,f+.057,0xb4b9b7)
  b(x,15.647,z+.5*f,w+.067,.293,.163,claro)
  b(x,15.656,z-.5*f,w+.069,.286,.156,crema)
  for(const s of [-1,1])b(x+s*(w-.112)*.5,15.649,z,.153,.287,f,gris)
 }
 // Los dos extremos tienen balcones pequeños hacia el patio. En
 // el último nivel se ensanchan y aparece un alero sobre la ventana.
 for(let j=0;j<5;j++){
  const y=.509+3.001*j
  for(const [x,z,s] of [[-5.825,9.492,-1],[7.089,9.968,1]]){
   ventana(x,y+1.301,z+.05,2.639,2.353,3)
   balcon(x,y,z+.076,j===4?4.179:3.225)
   const u=x+s*3.223
   ventana(u,y+1.719,z+.043,1.528,1.161)
   b(u,y+.878,z+.105,1.647,.447,.158,teja)
   if(j===4){
    b(x,15.372,z+.872,4.727,.164,1.797,ladrillo)
    if(d.detalle)for(let k=0;k<22;k++)b(x-2.255+k*.214,15.243,z+1.319,.087,.094,.927,crema)
   }
   const l=s<0?-3.822:5.003
   for(let k=0;k<2;k++){
    b(l,y+1.572,2.693+4.633*k,.117,1.568,2.691,cristal)
    if(d.detalle)b(l-s*.056,y+1.571,2.692+4.633*k,.058,1.581,.037,marco)
   }
  }
  for(const u of [-1.925,2.571]){
   b(u,y+.694,.088,3.884,1.208,.161,ladrillo)
   ventana(u,y+1.935,.071,3.393,1.163,3)
  }
  for(const s of [-1,1]){
   for(const z of [-7.324,-2.551,2.132,6.318]){
    b(s*12.759,y+1.678,z,.176,1.454,2.186,cristal)
    if(d.detalle)b(s*12.854,y+1.675,z,.071,1.469,.051,marco)
   }
  }
 }
 espalda(d,b)
 for(const x of [-3.717,.301,4.685])b(x,7.926,.212,.312,15.176,.426,claro)
 b(.35,7.928,-.091,8.738,15.233,.267,teja)
 b(.46,2.017,.421,2.07,2.942,.209,tinta)
 // Cubierta junto a Maxxis. Se distinguen la lámina acanalada y un
 // cuerpo arena con remate gris. El uso de este volumen es incierto.
 b(-8.212,15.821,-2.842,6.749,.538,5.29,gris)
 b(-8.212,16.113,-2.841,6.898,.137,5.513,0x737976)
 if(d.detalle)for(let i=0;i<19;i++)b(-8.212,16.202,-5.447+.289*i,6.879,.107,.083,0x9c9f96)
 b(-7.443,16.807,1.672,3.209,2.569,3.087,0xd4b593)
 b(-7.442,18.163,1.666,3.414,.16,3.252,0x858786)
 b(-7.441,18.323,1.667,2.344,.176,2.459,0x696a66)
 // La portería está a la derecha del paso peatonal. El muro inferior
 // baja con la pendiente y deja un portón ancho a la derecha de la caseta.
 d.adoquin(.518,6.647,7.277,12.226,0xbc9072)
 d.adoquin(.616,13.418,2.358,4.674,0xb9856b)
 const q=piso(2.771,13.574)
 b(3.988,q+1.029,12.517,3.815,3.142,2.386,0xdddbce)
 b(2.463,q+2.759,12.846,7.073,.352,2.819,claro)
 b(2.463,q+2.984,12.851,7.163,.121,2.837,gris)
 b(-.895,q+1.204,13.52,.229,3.138,.42,crema)
 b(3.417,q+1.867,13.747,2.401,1.324,.141,0x232d32)
 b(2.031,q+1.865,12.726,.121,1.286,1.869,tinta)
 for(const x of [2.204,3.445,4.645])b(x,q+1.873,13.834,.046,1.349,.081,metal)
 function tramo(x,w,y,h,base){
  if(base)b(x,y-.192,13.592,w+.023,1.417,.243,0xd4d2c6)
  const a=y+(base ? .513 : 0),z=13.59
  for(const u of [.077,h-.26])b(x,a+u,z,w,.056,.061,metal)
  const n=Math.ceil(w/(d.detalle ? .136 : .294))
  for(let j=0;j<=n;j++)b(x+(j/n-.5)*w,a+h*.503,z,.039,h,.046,metal)
 }
 for(let i=0;i<6;i++){
  const x=-11.865+1.978*i
  tramo(x,1.978,piso(x,13.59),1.773,true)
 }
 tramo(.613,2.784,q+.019,2.527,false)
 for(let i=0;i<3;i++){
  const x=7.06+2.217*i
  tramo(x,2.221,piso(x,13.59)-.042,2.184,false)
 }
 for(const x of [5.971,9.232,12.632])b(x,piso(x,13.59)+.958,13.573,.124,2.505,.169,metal)
 for(let i=0;i<13;i++){
  const x=-11.773+i*.61,y=piso(x,14.166)
  d.esfera(x,y+.307,14.189,.499,.49+.073*cos(i),.433,i%2?0x486a2f:0x6a782c)
  if(d.detalle)d.esfera(x+.176,y+.603,14.377,.15,.1,.124,i%2?0xa4362c:0xbe673c)
 }
 // Se orientan de forma independiente para apoyar ambas palmas en la
 // rasante local. La diferencia de cota entre las aceras supera un metro.
 for(const x of [-5.126,8.547]){
  d.orientar(...punto(x,11.73),A)
  d.arbol(0,0,x<0?7.93:8.264,'palma')
 }
 d.orientar()
}

const [px,pz]=punto(-4.61,-22.45)
const [x,z]=punto(-5.9,20.09),[u,v]=punto(.356,8.778)
export const villaVecinos=[{
 id:'villa-piamonti',n:'Edificio Piamonti',dir:'Carrera 48 #99-155',
 fuente:'https://www.ciencuadras.com/inmueble/apartamento-en-arriendo-en-villa-santos-barranquilla-3802616',
 alcance:'Frente sobre la 48 y ventanas del patio desde Brizza · proporciones estimadas',
 x,z,a:atan2(u-x,z-v),radio:108,elevacion:-.303,ocultar:[[X,Z]],pisosJuego:5,alturaJuego:15.8,
 perspectivas:[{vista:'patio',nombre:'Celosías desde Brizza',origen:[X,Z],
  ojo:[px,11.18,pz],rumbo:2.5728-A,inclinacion:.098,campo:78.85,encuadre:.77}],
 edificio:{x:X,z:Z,h:15.8,ancho:25.43,nombre:'Edificio Piamonti'},dibujar:piamonti
}]
