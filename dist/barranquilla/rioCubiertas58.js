// Carrera 58 en Riomar. Ver source/barranquilla/norte/rioCubiertas58.md.
// Las placas ubican los predios. Las fotos solo documentan vistas parciales.
const {cos,sin,atan2}=Math
const castello=[-1667.5,-1196.9,2.613903],tejas=[-1524.1,-1138.1,2.712078],
 ala=[-1547.9,-1103.3,-.429515],larga=[-1551,-1154,2.712078]
const cal=0xe7e8e6,humo=0xb1b6bb,piedra=0xb3a898,vidrio=0x3d545d,
 marfil=0xf2ead8,menta=0xd4d7ce,arena=0xc6b496,acero=0x454e50
const punto=([x,z,a],u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
function base(d,l){
 d.orientar(...l)
 return (x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
}
function vano(d,b,x,y,z,w,h,s=1){
 b(x,y,z,w,h,.131,acero)
 b(x,y,z+s*.081,w-.108,h-.108,.046,vidrio)
 if(!d.detalle)return
 b(x,y-h*.5,z+s*.093,w+.128,.083,.237,cal)
 b(x,y,z+s*.123,.043,h-.088,.061,humo)
}
function portal(d,b,x,z,v,ancho,garaje){
 b(x,1.388,z,ancho,2.766,.164,garaje?0x747779:acero)
 if(garaje)d.perfiles(x,1.384,z+.099,ancho-.078,2.645,.048,8,true,humo)
 else{
  b(x,1.314,z+.11,ancho-.194,2.56,.066,vidrio)
  b(x,1.336,z+.17,.086,2.671,.056,cal)
  if(d.detalle)b(x-.193,1.208,z+.217,.056,.544,.062,marfil)
 }
 b(x,2.831,z+.481,ancho+.265,.156,1.165,cal)
 d.adoquin(x,(z+v)/2,ancho,v-z,garaje?0xaaa59b:0xc5bca9)
}
function lateral(d,b,x,y,z,h,f,s){
 b(x,y,z,.106,h,f,acero)
 if(!d.detalle)return
 b(x+.078*s,y,z,.074,h-.112,f-.104,vidrio)
 b(x+.076*s,y-h/2,z,.226,.078,f+.106,cal)
 if(f>1.3)b(x+.125*s,y,z,.051,h-.052,.05,humo)
}
function torre(d){
 const b=base(d,castello)
 b(0,7.523,-.043,14.082,16.154,28.316,cal)
 b(0,.169,-.041,14.143,1.491,28.391,humo)
 // El costado que da al 85-59 ocupa la franja entre el toldo y Casa Grande.
 // Las bandas verticales distinguen la escalera y los paños de ventanas.
 for(const s of [1,-1]){
  const lado=s*7.049
  for(const z of [10.462,1.645,-5.253]){
   b(lado,8.934,z,.207,13.329,.507,0xd4d7d9)
   if(d.detalle)b(lado+s*.126,8.96,z-.312,.067,13.196,.104,humo)
  }
  for(let j=0;j<5;j++){
   const y=1.719+j*3.12
   for(const [z,h,f] of [[12.278,1.405,1.512],[8.307,1.145,.779],
     [6.645,1.145,.778],[3.816,1.606,1.041],[-.165,1.182,1.624],
     [-3.274,1.147,1.617],[-7.721,1.455,1.059],[-10.671,1.316,1.171]]){
    if(!j&&Math.abs(z)>9)continue
    lateral(d,b,lado,y,z,h,f,s)
   }
   if(j){
    b(lado+.242*s,y-.46,4.057,.61,.872,2.623,menta)
    b(lado+.258*s,y-.864,4.057,.675,.119,2.702,humo)
   }
  }
 }
 // Se estiman las dos caras cortas y los accesos ocultos en la toma.
 for(let j=0;j<5;j++)for(const s of [-1,1]){
  const y=1.683+3.12*j,z=14.143*s-.043
  for(const x of [-5.187,-2.428,1.967,4.812]){
   if(!j&&s===1&&x>-4)continue
   vano(d,b,x,y,z,Math.abs(x)>4?2.148:1.646,1.53,s)
  }
  if(j&&s>0)b(.045,y-1.38,z+.056,13.815,.128,.245,menta)
 }
 portal(d,b,-1.386,14.124,24.553,2.969,false)
 portal(d,b,3.949,14.124,24.553,4.274,true)
 // Azotea clara y retranqueada. No se supone otro piso de viviendas.
 b(0,15.627,0,13.842,.13,27.942,humo)
 for(const s of [-1,1]){
  b(7.027*s,15.868,0,.143,.611,28.337,cal)
  b(0,15.87,s*14.114,14.039,.613,.147,cal)
 }
 b(.285,16.576,-2.65,11.163,1.938,11.247,cal)
 b(.242,17.571,-2.639,11.486,.146,11.467,0xc7cbcb)
 for(const z of [-6.482,-4.348,-1.5,.658])lateral(d,b,5.891,16.628,z,.984,1.268,1)
 b(-.091,18.183,-3.438,6.355,1.214,7.379,0xdedfdd)
 for(const s of [-1,1]){
  b(4.637*s,16.509,7.472,.185,1.807,.233,cal)
  b(4.64*s,16.487,4.326,.188,1.767,.241,cal)
 }
 b(0,17.41,5.203,10.351,.151,5.539,humo)
 d.orientar()
}
function casaTeja(d){
 const b=base(d,tejas)
 // El cuerpo hacia la calle se adelanta en dos pasos distintos.
 for(const [x,z,w,f,h] of [[.01,-3.167,18.948,12.083,8.639],[-1.922,4.761,15.076,3.777,8.551],[1.541,7.853,8.101,2.512,8.407]]){
  b(x,h/2-.286,z,w,h+.572,f,marfil)
  b(x,h-.17,z,w+.172,.214,f+.158,arena)
 }
 for(let j=0;j<3;j++){
  const y=1.614+2.775*j
  for(const x of [-7.891,-5.312,0,3.537,7.473]){
   if(j===0&&x<2)continue
   vano(d,b,x,y,x<0?6.659:x<5?9.119:2.878,1.654,1.476)
  }
  for(const x of [-7.557,-4.502,-1.45,1.527,4.335,7.425])
   vano(d,b,x,y,-9.206,1.71,1.494,-1)
  for(const s of [-1,1])for(const z of [-7.114,-3.627,.146])
   lateral(d,b,s*9.496,y,z,1.434,1.763,s)
 }
 portal(d,b,.089,9.125,16.534,2.545,false)
 portal(d,b,-6.192,6.668,16.535,4.694,true)
 // El color y el perfil vienen de la panorámica. Se aproximan las limatesas.
 d.tejado(.006,8.555,-3.088,19.309,1.622,12.573,0xc4744b)
 d.tejado(-1.847,8.471,4.129,15.553,1.102,5.502,0xd7885d)
 d.tejado(1.571,8.349,7.631,8.574,.924,3.594,0xc6794d)
 d.orientar()
}
function viviendaL(d){
 const b=base(d,ala)
 b(0,4.402,4.156,27.704,9.804,9.243,0xe1ddd2)
 b(10.134,4.38,-4.614,7.411,9.769,8.414,0xe0dfd8)
 b(0,9.305,4.164,27.916,.185,9.486,marfil)
 b(10.124,9.271,-4.615,7.603,.179,8.564,cal)
 for(let j=0;j<3;j++){
  const y=1.709+j*3.033
  for(const x of [-11.793,-8.647,-5.497,-1.811,1.337,4.479,7.962,11.338]){
   if(j||x>=1)vano(d,b,x,y,8.788,2.264,1.341)
   if(x<6)vano(d,b,x,y,-.477,2.449,1.369,-1)
   if(x>6)vano(d,b,x,y,-8.83,1.995,1.331,-1)
  }
  for(const z of [-6.738,-3.325,1.334,4.163,7.028]){
   lateral(d,b,13.869,y,z,1.331,1.825,1)
   lateral(d,b,z<0?6.41:-13.864,y,z,1.331,1.825,-1)
  }
  b(-3.661,y-.848,-.545,18.799,.252,.37,piedra)
 }
 portal(d,b,-9.763,8.807,16.214,5.731,true)
 portal(d,b,-1.917,8.807,16.213,2.889,false)
 d.orientar()
}
function volumen(d){
 const b=base(d,larga)
 // Planta y placa. No se puede individualizar la losa entre los árboles.
 b(.015,2.634,.031,34.679,6.531,15.688,menta)
 b(0,5.967,0,34.916,.167,15.921,cal)
 for(const s of [1,-1]){
  for(const y of [1.625,4.507]){
   for(let i=-5;i<=5;i++){
    if(s>0&&y<2&&(Math.abs(i)<2||i<-3))continue
    vano(d,b,i*3.084,y,s*7.859+.031,1.971,1.463,s)
   }
   for(const z of [-5.327,-1.773,1.785,5.34])lateral(d,b,17.341*s,y,z,1.442,1.976,s)
  }
 }
 portal(d,b,-.31,7.907,13.677,3.455,false)
 portal(d,b,-13.846,7.907,13.677,5.621,true)
 d.orientar()
}
const foto='https://urbatichomes.com/wp-content/uploads/2022/02/Duville-T1-Pano1-A.jpg'
function lugar(sitio,d,ancho,h,pisos,n){
 const [x,z]=punto(sitio,0,d),[X,Z,A]=sitio
 return {x,z,a:-A,radio:124,elevacion:-.311,alturaJuego:h,pisosJuego:pisos,ocultar:[[X,Z]],
  edificio:{x:X,z:Z,h,ancho,nombre:n,encuadre:.56},n}
}
function cubierta(sitio,i,j,h,t,v,nombre){
 const [x,z]=punto(sitio,i,j),[u,w]=punto(sitio,0,v)
 return [{vista:'cubierta',nombre,origen:sitio.slice(0,2),ojo:[x,h,z],
  rumbo:atan2(u-x,z-w),inclinacion:Math.atan2(h-t,Math.hypot(i,j-v)),campo:38}]
}
const [x,z]=punto(castello,36,-52),[u,v]=punto(castello,7,0)
export const rioCubiertas58=[
 {...lugar(castello,26.287,14.08,15.6,5,'Edificio Castello'),
  id:'riomar-castello',dir:'Carrera 58 #85-41 · Riomar',dibujar:torre,
  fuente:'https://ddes.co/fotos/arte57-dron1.jpg',
  perspectivas:[{vista:'costado',nombre:'Costado de Castello desde la carrera 57',
   ojo:[x,22.65,z],origen:castello.slice(0,2),rumbo:atan2(u-x,z-v),inclinacion:.219,campo:32}],
  alcance:'Costado claro de cinco niveles y volumen retirado en la azotea, vistos desde Arte 57. Entrada, cara a la 58, proporciones y distribución estimadas.'},
 {...lugar(tejas,18.98,19,10.177,3,'Cubierta terracota de la 58'),
  id:'riomar-cubierta-155',dir:'Carrera 58 cerca del 84-155 · Riomar',dibujar:casaTeja,fuente:foto,
  perspectivas:cubierta(tejas,-31,35,24.2,9.7,-3,'Cubiertas de ambas carreras'),
  alcance:'Cubierta terracota probable entre las copas y planta escalonada. Se estiman los faldones y las cuatro fachadas.'},
 {...lugar(ala,18.17,27.71,9.398,3,'Casa en L de la 57'),
  id:'riomar-ala-118',dir:'Carrera 57 cerca del 84-118 · Riomar',dibujar:viviendaL,fuente:foto,
  perspectivas:cubierta(ala,31,-36,22.46,9.1,3,'Ala posterior de la casa en L'),
  alcance:'Cubierta clara probable y fragmento de la pared posterior desde Duville. Acceso, vanos y caras ocultas estimados.'},
 {...lugar(larga,15.968,34.68,6.051,2,'Casa junto al 84-185'),
  id:'riomar-planta-185',dir:'Carrera 58 cerca del 84-185 · Riomar',dibujar:volumen,
  fuente:'https://www.openstreetmap.org/way/696668467',
  alcance:'Solo planta y numeración cercana. Dos niveles propuestos, sin verificación fotográfica de cubierta o fachada.'}
]
