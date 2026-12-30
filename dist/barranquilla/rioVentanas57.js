// Dos alzados parciales vistos desde Canoa, sobre la carrera 57.
// Atribución por perspectiva, no por rótulo. Ver norte/rioVentanas57.md.
const X=-2215.4,Z=-1632.4,A=-.649
const {sin,cos,atan2}=Math
function punto(x,z,U=X,V=Z){return [U+x*cos(A)+z*sin(A),V-x*sin(A)+z*cos(A)]}
const sal=0xe4e3da,cal=0xf4f1e5,yeso=0xd4cdbc,cemento=0xa79f90,
 aluminio=0xd0d6d2,marco=0x5c6d71,piedra=0x928778,tierra=0x473727,
 ladrillo=0xc9906f,arena=0xd8a580,carbon=0x353f42,gris=0x6a7476
const referencia='https://tuvivienda.co/wp-content/uploads/2026/10/214465-271286-1098803916092911.jpeg'

// Hiladas a soga con media pieza de desplazamiento. Se repite la misma
// carta de tonos en los cuatro paños y en la vuelta del costado derecho.
function aparejo(T,y,h){
 const l=document.createElement('canvas')
 l.width=512
 l.height=256
 const g=l.getContext('2d'),paleta=['#c58e70','#d59d73','#cda07f','#c4997c',
 '#c58d67','#d7a785','#c99571','#d8a380','#c6936d']
 g.fillStyle='#aa9078'
 g.fillRect(0,0,512,256)
 for(let i=0;i<12;i++)for(let j=-1;j<8;j++){
  const a=(j+(i%2)*.5)*64,b=i*256/12,t=i*7+j*11+i*j
  g.fillStyle=paleta[(t+54)%9]
  g.fillRect(a+1,b+1,62,19.65)
  g.fillStyle='#f1c49b'
  g.fillRect(a+1.4,b+1.1,61.6,1.3)
  g.fillStyle='#b57d5c'
  g.fillRect(a+1.4,b+19,61.6,1.55)
 }
 const map=new T.CanvasTexture(l),pos=[],uv=[],idx=[]
 map.wrapS=map.wrapT=T.RepeatWrapping
 map.colorSpace=T.SRGBColorSpace
 map.anisotropy=4
 function paño(x,z,w,f){
  const k=pos.length/3
  for(const [i,j] of [[0,0],[1,0],[1,1],[0,1]]){
   pos.push(x+w*i,y+j*h,z+f*i)
   uv.push((x-z+i*(w-f))/1.904,h*j/.954)
  }
  idx.push(k,k+1,k+2,k,k+2,k+3)
 }
 paño(-7.031,12.347,14.062,0)
 paño(7.047,12.338,0,-24.668)
 const geometria=new T.BufferGeometry()
 geometria.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geometria.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geometria.setIndex(idx)
 geometria.computeVertexNormals()
 return {geometria,map}
}

function vano(b,x,y,z,w,h,n,vidrio,cerca,travesaño=false){
 b(x,y,z,w+.07,h+.07,.073,marco)
 b(x,y,z+.044,w,h,.054,vidrio)
 if(travesaño)b(x,y-.047,z+.091,w,.048,.059,sal)
 for(let i=1;i<n;i++)b(x+(i/n-.5)*w,y,z+.094,.043,h,.051,aluminio)
 if(cerca){
  for(const s of [-1,1]){
   b(x+s*w*.5,y,z+.094,.047,h,.056,sal)
   b(x,y+s*.5*h,z+.095,w+.079,.051,.052,sal)
  }
  b(x,y-.5*h-.036,z+.072,w+.137,.058,.199,aluminio)
 }
}

function costado(b,s,x,y,z,w,h,cerca){
 b(s*x,y,z,.079,h+.13,w+.13,carbon)
 b(s*(x+.049),y,z,.055,h,w,0x476573)
 if(cerca){
  b(s*(x+.092),y,z,.037,h,.046,aluminio)
  b(s*(x+.065),y-h*.5,z,.146,.049,w+.088,aluminio)
 }
}

// El paño menor solo tiene montante vertical. El mayor lleva también
// una división horizontal y un peto mucho más corto que el otro.
function pisoAzure(b,cerca){
 for(const s of [-1,1]){
  vano(b,s*2.088,1.511,12.367,3.619,2.212,3,0x57a1b6,cerca,true)
  vano(b,s*5.386,1.694,12.369,1.906,1.207,2,0x5b96a5,cerca)
  costado(b,s,7.067,1.732,9.952,.95,.936,cerca)
  costado(b,s,7.067,1.474,4.926,2.073,1.437,cerca)
  costado(b,s,7.067,1.86,-1.291,.905,.693,cerca)
  costado(b,s,7.067,1.615,-8.844,2.071,1.262,cerca)
  for(const x of [1.929,5.117]){
   b(s*x,1.575,-12.351,2.284,1.453,.091,0x447188)
   if(cerca)b(s*x,1.575,-12.42,.041,1.453,.053,aluminio)
  }
 }
}

// Parte de las carpinterías queda detrás de una película roja en la
// foto. Las variaciones de cortina y el encuentro con la calle se estiman.
function acceso(d,c,w,f,y,tono){
 const cola=f-1.432
 c(0,(y-.9)*.5,-.731,2*w,y+.9,f*2-1.462,cemento)
 c(0,y-.131,f-.413,w*2.01,.264,2.289,tono)
 c(0,y-.23,f+.756,2*w,.058,.074,piedra)
 for(const s of [-1,1]){
  c(s*(w-.378),(y+.45)*.5,f-.472,.721,y-.433,1.974,tono)
  c(s*1.019,(y+.61)*.5,f-.349,.279,y-.615,2.198,tono)
  if(d.detalle)c(s*1.018,y-.688,f+.769,.126,.351,.108,aluminio)
 }
 const g=w-1.912
 vano(c,-(g*.5+1.146),2.14,cola,g,1.914,3,0x3a5a61,d.detalle)
 vano(c,0,2.073,cola+.014,1.921,2.397,2,0x3f555d,d.detalle)
 c(0,.397,f-.384,3.643,1.013,2.571,yeso)
 for(let i=0;i<3;i++)c(0,.506-i*.033,f+1.138+i*.273,3.633,.701,.274,cemento)
 c(1.153+g*.5,2.072,cola+.022,g,2.547,.139,carbon)
 const n=d.detalle?32:10
 for(let i=0;i<n;i++)c(1.168+(i+.5)*(g-.023)/n,2.066,cola+.131,
  d.detalle?.063:.103,2.529,.067,gris)
 for(const h of [1.084,2.107,3.122])c(1.153+g*.5,h,cola+.162,g,.039,.054,gris)
 if(d.detalle)for(const u of [-.097,.097])c(u,1.962,cola+.173,.031,.471,.052,sal)
 c(-(g*.5+1.327),.499,f+1.096,g-.446,1.201,.994,tono)
 c(-(g*.5+1.327),1.105,f+1.096,g-.563,.047,.912,tierra)
 for(let i=0;i<7;i++){
  const x=-1.561-(i+.5)*(g-.457)/7,z=f+1.098+.163*sin(i*1.841)
  d.esfera(x,1.229,z,.331,.206,.252,i%2?0x5a7741:0x629243)
  if(d.detalle)for(let k=0;k<8;k++)d.mata(x,1.17,z,.548+.169*sin(i+k),k*2.4,0x698843)
 }
}

function torreAzure(d){
 d.orientar(X,Z,A)
 const c=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
 const H=28.08,base=3.882,paso=2.994
 acceso(d,c,7.032,12.334,base,ladrillo)
 c(0,(H+base)*.5,0,14.069,H-base,24.672,ladrillo)
 for(const s of [-1,1]){
  c(s*6.794,(base+H)*.5,12.399,.087,H-base,.094,cal)
  c(s*6.926,(base+H)*.5,12.406,.144,H-base,.14,aluminio)
 }
 for(let j=0;j<8;j++){
  const y=base+j*paso
  d.planta('riomar-azure-nivel',0,y,0,0,1,b=>pisoAzure(b,d.detalle))
  if(d.detalle){
   // Cortinas a distintas alturas en los paños altos.
   const s=j%3?1:-1,h=.17+.104*((j*5)%6)
   c(2.088*s,y+2.591-h*.5,12.446,1.141,h,.012,j%2?0x94a9a2:0x7f9c9c)
  }
 }
 if(d.detalle)d.superficie(0,0,0,'Ladrillo de Azure',T=>aparejo(T,base,H-base))
 c(0,H-.07,0,14.173,.144,24.732,arena)
 for(const s of [-1,1]){
  c(s*6.995,H+.237,0,.112,.479,24.592,ladrillo)
  c(0,H+.238,s*12.242,13.928,.481,.096,arena)
 }
 d.orientar()
}
const [x,z]=punto(5.699,26.582),[u,v]=punto(1.06,12.39)
const azure={
 id:'riomar-azure',n:'Edificio Azure',dir:'Carrera 57 #91-82 · Altos de Riomar',
 x,z,a:atan2(u-x,z-v),elevacion:-.377,radio:115,
 fuente:referencia,alcance:'Ventanas turquesa y ladrillo visibles desde Canoa. Identificación por la cuadra y el número de pisos. Acceso y parte izquierda estimados',
 edificio:{x:X,z:Z,h:28.08,ancho:14.07,encuadre:.56,nombre:'Edificio Azure'},
 pisosJuego:9,alturaJuego:28.08,ocultar:[[X,Z]],dibujar:torreAzure
}


// Casa que asoma a la izquierda en la fotografía de calle de Canoa.
// La cámara se desplaza al lado de Canoa para mostrar el muro común
// de la toma. Se conserva la planta de dos niveles de la distribución.
const U=-2215.7,V=-1566.7,B=2.45
const casa=(x,z)=>[U+x*cos(B)+z*sin(B),V-x*sin(B)+z*cos(B)]

function casaClara(d){
 d.orientar(U,V,B)
 const c=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
 c(0,.729,-.022,8.637,3.914,26.839,yeso)
 c(0,4.441,-.598,8.622,3.562,25.674,sal)
 c(0,2.729,.045,8.881,.292,27.052,cal)
 c(0,6.091,-.002,8.795,.298,26.986,cal)
 // Cuerpo blanco corrido con dos cajones sobre la banda contigua.
 c(.341,4.424,12.821,8.021,3.251,1.171,cal)
 for(const z of [5.48,8.403]){
  c(4.503,4.804,z,.424,.823,1.309,cal)
  c(4.733,4.788,z,.078,.553,1.105,marco)
  if(d.detalle){
   c(4.774,4.808,z,.036,.501,1.027,0x879398)
   for(const p of [-1,1])c(4.612,4.806+p*.349,z,.381,.126,1.236,cal)
  }
 }
 for(const z of [-9.841,-4.55,.381])for(const h of [1.518,4.645]){
  costado(c,1,4.321,h,z,1.72,1.164,d.detalle)
  costado(c,-1,4.321,h,z+.742,1.323,1.164,d.detalle)
 }
 // Pantalla oscura sobre la cubierta plana. Su fondo queda oculto.
 c(0,6.318,2.814,8.654,.224,20.692,sal)
 c(.116,6.892,6.198,7.316,1.062,7.024,carbon)
 for(let i=0;i<7;i++)c(-3.565+1.229*i,6.89,9.744,.053,1.104,.087,gris)
 for(let i=0;i<6;i++)c(3.789,6.89,2.709+1.392*i,.083,1.142,.063,gris)
 c(.116,7.462,6.198,7.566,.08,7.311,marco)
 vano(c,-.693,4.282,13.426,5.188,1.911,4,0x3d535a,d.detalle)
 c(.02,3.163,13.482,8.782,.591,.161,cal)
 c(-.107,2.703,14.346,8.735,.256,2.098,sal)
 vano(c,2.479,1.043,13.426,1.918,2.452,2,carbon,d.detalle)
 c(-1.243,1.084,13.431,4.871,2.539,.082,carbon)
 for(let j=0;j<14;j++)c(-1.243,-.076+.1768*j,13.488,4.824,.134,.048,0x585957)
 // Encuentro en sombra entre ambas casas. No hay placa legible.
 c(3.672,.869,16.564,.302,3.21,6.209,cal)
 c(3.707,1.518,19.726,.333,4.406,.427,sal)
 c(.199,3.149,19.529,7.278,.22,.613,cal)
 for(const x of [-3.298,3.688])c(x,1.101,19.512,.204,3.965,.212,sal)
 const n=d.detalle?10:3
 for(let k=0;k<n;k++)c(.177,-.491-.039*k*10/n,13.93+(k+.5)*8.951/n,6.812,
  .446,8.959/n,cemento)
 // Barrotes y cerco vegetal contra el zócalo, con la reja separada de
 // la de Canoa. El árbol del predio vecino pertenece a su propio módulo.
 c(4.635,-.723,19.865,1.563,.918,.283,piedra)
 for(let i=0;i<4;i++){
  const u=4.06+.349*i
  c(u,.782,19.857,.04,2.237,.045,carbon)
  d.esfera(u,.307,19.461,.347,.673,.398,0x374b2a)
  if(d.detalle)for(let j=0;j<9;j++)d.mata(u,.632,19.417,.879,j*2.4,0x754043)
 }
 for(const y of [-.334,1.692,1.857])c(1.005,y,19.93,8.768,.054,.058,carbon)
 for(let i=0;i<(d.detalle?57:19);i++){
  const x=-3.324+(d.detalle?.154:.462)*i
  c(x,.742,19.927,d.detalle?.034:.081,2.421,.04,carbon)
 }
 for(const x of [-3.31,-.931,1.438,3.741])c(x,.753,19.979,.087,2.443,.086,marco)
 d.orientar()
}

const [a,b]=casa(8.899,27.846),[m,n]=casa(1.49,11.185)
export const rioVentanas57=[azure,{
 id:'riomar-casa-57-35',n:'Casa blanca junto a Canoa',dir:'Carrera 57 #91-35 · Altos de Riomar',
 x:a,z:b,a:atan2(m-a,b-n),elevacion:-.248,radio:107,
 fuente:'https://tuvivienda.co/wp-content/uploads/2026/10/214465-271286-1786936052420888.jpeg',
 alcance:'Paño blanco, dos salientes y pantalla superior visibles a la izquierda de Canoa. Vanos y acceso aproximados',
 edificio:{x:U,z:V,h:6.24,ancho:8.66,encuadre:.53,nombre:'Casa junto a Canoa'},
 alturaJuego:6.24,pisosJuego:2,ocultar:[[U,V]],dibujar:casaClara
}]
