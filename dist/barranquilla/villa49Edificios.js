// Villa Santos. Edificio Elisa. Plantas 707107784 y 707107783,
// © colaboradores de OpenStreetMap. Ver norte/villa49Edificios.md.
import {cota} from './terreno.js'
const {cos,sin,atan2}=Math
const X=-4105.2,Z=-1422.4,A=1.128
const cal=0xeeeae3,frio=0xd4d1cd,blanco=0xf6f5ef,acero=0x918c82,
 terracota=0xb35039,sombra=0x403933,oscuro=0x303237,vidrio=0x67838c
const mundo=(u,v)=>[X+u*cos(A)+v*sin(A),Z-u*sin(A)+v*cos(A)]
const base=.51,nivel=3.045,patio=base+3*nivel,remate=base+4*nivel
const lote=[[-4108.3,-1415.8],[-4102.1,-1429]]

// Terraza de la torre 2, foto 6 de la ficha. El mostrador queda a
// la derecha al mirar desde la vivienda hacia la calle 107 y Alpha.
function terraza(d,b){
 const y=patio
 b(-7.27,y-.058,5.18,12.61,.154,10.77,0xead5bf)
 if(d.detalle)d.planta('elisa-baldosas',-7.27,y,5.18,0,1,c=>{
  const tonos=[0xb85647,0xc46554,0xb45344,0xb85e4d,0xc27160,0xbf5c4f]
  const w=12.56/24,f=10.68/20
  for(let i=0;i<24;i++)for(let j=0;j<20;j++)
   c((i-11.5)*w,.013,(j-9.5)*f,w-.017,.034,f-.017,tonos[(i*i+5*j+3*i*j)%6])
 })
 else b(-7.27,y+.012,5.18,12.56,.036,10.68,terracota)
 for(const [u,z,w,f] of [[-7.27,10.53,12.65,.208],[-1.032,5.16,.19,10.82],[-13.5,7.32,.187,6.41]]){
  b(u,y+.392,z,w,.792,f,cal)
  b(u,y+.826,z,w+.112,.079,f+.114,acero)
  if(d.detalle)b(u,y+.091,z,w+.056,.14,f+.056,terracota)
 }
 // Nicho en U contra el peto. El tablero y la esquina del muro
 // se ven desde la calle incluso a distancia.
 for(const x of [-8.16,-5.97])b(x,y+.685,9.864,.169,1.377,1.116,frio)
 b(-7.065,y+1.083,10.51,2.256,.568,.192,cal)
 b(-7.065,y+1.405,9.872,2.472,.083,1.281,acero)
 b(-11.82,y+.558,3.42,3.445,1.117,.756,0xa04b35)
 b(-11.82,y+1.175,3.42,3.618,.124,.92,0x8e7963)
 if(!d.detalle)return
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){
  const color=[0x988c87,0xa69985,0x736767,0x695552][(i+3*j)%4]
  b(-5.88,y+.799+i*.157,9.447+j*.279,.036,.15,.272,color)
 }
 for(let i=0;i<10;i++)b(-11.82,y+.092+i*.107,3.032,3.432,.013,.013,0xc5886c)
 for(let j=0;j<4;j++){
  const x=-12.66+j*.53
  d.tronco(x,y+1.398,3.44,.192,.129,.322,oscuro)
  for(let i=0;i<5;i++)d.mata(x,y+1.541,3.44,.25+.12*((j+i)%3),1.32*i,0x4a652c)
 }
 b(-3.2,y+.527,10.35,.135,.125,.176,acero)
 b(-3.2,y+.484,10.293,.092,.122,.071,frio)
}

// La envolvente que queda por debajo de la terraza es estimada.
// Las ventanas anchas y los marcos claros se basan en la galería interior.
function bloque(d,b,u,w,segundo){
 const lado=segundo?1:-1
 const alto=segundo?patio:remate
 b(u,(remate-1.4)/2,segundo?-5.212:0,w,remate+1.4,segundo?10.526:20.95,cal)
 if(segundo)b(u,(alto-1.4)/2,5.254,w,alto+1.36,10.442,cal)
 if(segundo){
  b(u,remate,-5.34,w+.155,.185,10.776,frio)
  b(-12.84,patio+1.409,2.087,1.338,2.871,4.06,cal)
  b(-12.03,patio+2.912,2.061,3.014,.284,4.252,blanco)
  b(-12.149,patio+1.58,1.444,.091,1.512,2.463,vidrio)
  b(-8.12,patio+1.258,.084,5.39,2.442,.118,vidrio)
  for(let j=0;j<=4;j++)b(-10.8+1.34*j,patio+1.253,.154,.08,2.483,.074,blanco)
  b(-3.057,patio+1.628,.089,2.821,1.408,.09,vidrio)
  b(-3.057,patio+1.628,.147,.068,1.454,.071,blanco)
 }else{
  b(u,remate,0,w+.12,.184,21.25,frio)
  b(u,remate+.179,10.402,w,.325,.173,cal)
 }
 for(let i=0;i<4;i++){
  const y=base+i*nivel
  if(i>0&&!(segundo&&i===3)){
   for(const signo of [-1,1]){
    const x=u+signo*w*.226,t=i%2?vidrio:0x566f77
    b(x,y+1.599,10.478,w*.339,1.64,.127,frio)
    b(x,y+1.58,10.56,w*.321,1.494,.061,t)
    b(x,y+.811,10.56,w*.34,.08,.21,blanco)
    if(d.detalle){
     for(const s of [-1,1]){
      b(x+s*w*.054,y+1.58,10.606,.063,1.49,.045,blanco)
      b(x+s*w*.166,y+1.61,10.558,.119,1.682,.245,blanco)
     }
     if(signo===1&&i===1||!segundo&&i===2&&signo<0)
      b(x-w*.106,y+1.582,10.597,w*.103,1.474,.015,0x9aabae)
    }
   }
   b(u,y-.095,10.519,w+.067,.159,.213,frio)
  }
  for(const s of [-1,1]){
   const x=u+s*w*.247
   b(x,y+1.598,-10.536-(segundo&&i===3 ? .138 : 0),2.687,1.426,.151,vidrio)
   if(d.detalle)b(x,y+1.598,-10.625-(segundo&&i===3 ? .138 : 0),.071,1.445,.061,blanco)
   for(const z of [-7.11,-3.062,1.039,6.99]){
    if(segundo&&i===3&&z>0)continue
    const borde=u+s*w*.5
    b(borde+s*.024,y+1.62,z,.096,1.341,1.715,i%2===1&&z>0?0x7a939d:vidrio)
    if(d.detalle){
     b(borde+s*.093,y+1.62,z,.066,1.38,.083,blanco)
     b(borde+s*.076,y+.92,z,.214,.082,1.866,frio)
    }
   }
  }
 }
 const entrada=u+lado*(w*.5-1.735),garaje=u-lado*1.703
 b(entrada,base+1.191,10.525,2.455,2.42,.18,oscuro)
 b(entrada,base+1.143,10.63,2.209,2.233,.074,vidrio)
 b(entrada,base+1.143,10.683,.089,2.284,.077,acero)
 b(garaje,1.513,10.529,5.452,2.673,.164,oscuro)
 b(garaje,2.925,10.713,5.807,.17,.497,frio)
 d.verja(garaje,1.542,10.659,5.318,2.48,.086,0,acero)
 b(entrada,base*.5-.35,11.255,3.204,base+.7,1.636,frio)
 b(entrada,.075,12.248,3.232,.595,.425,acero)
}

// El paso común queda en el intervalo de 2,2 m entre las plantas.
function elisa(d){
 d.orientar(X,Z,A)
 const b=(u,y,v,w,h,f,t)=>d.caja(u,y,v,w,h,f,0,t)
 bloque(d,b,-7.25,12.54,true)
 bloque(d,b,7.274,11.666,false)
 terraza(d,b)
 const suelo=cota(...mundo(.21,13.34))-cota(X,Z)
 b(.215,suelo-.37,11.713,2.366,.758,3.778,0xc8b5a2)
 b(.215,3.241,11.192,8.677,.335,2.868,blanco)
 b(.215,3.246,12.614,8.691,.173,.092,0x9e563d)
 for(const u of [-1.212,1.646]){
  b(u,1.328,12.086,.419,3.505,.532,0xa6523a)
  if(d.detalle)for(let i=0;i<20;i++)b(u,.335+i*.135,12.36,.414,.014,.026,0xc6816e)
 }
 b(.219,2.636,12.119,2.818,.782,.294,sombra)
 d.panel(.219,2.638,12.283,0,2.38,.51,'villa-elisa',g=>{
  g.fillStyle='#f3eadb'
  g.font='500 97px system-ui'
  g.textAlign='center'
  g.textBaseline='middle'
  g.fillText('ELISA',512,65,921)
 })
 d.orientar()
}
const [x,z]=mundo(-4.7,20.9),[u,v]=mundo(-1.68,10.5)
export const villa49Edificios=[{
 id:'villa-elisa',n:'Edificio Elisa',dir:'Calle 107 #49E-45',
 fuente:'https://colombia.mercad.net/aviso/edificio-elisa-apartamento-en-venta-en-villa-santos-barranquilla',
 alcance:'Terraza de torre 2 según foto · acceso, fachadas y otra torre estimados',
 x,z,a:atan2(u-x,z-v),elevacion:-.228,radio:114,ocultar:lote,
 perspectivas:[{vista:'terraza',nombre:'Desde la terraza de Elisa',origen:[X,Z],
  ojo:[-4106,patio+1.56,-1419.46],rumbo:Math.PI/2+1.03,inclinacion:.008}],
 pisosJuego:4,alturaJuego:12.69,dibujar:elisa
}]
