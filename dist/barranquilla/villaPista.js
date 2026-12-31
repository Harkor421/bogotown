// El patinódromo de Villa Santos no comparte planta con la pista de
// Bosques del Norte. Referencias y límites en norte/villaPista.md.
import {pistaVilla,puntoPista,interior,exterior,recta} from './pistaVillaTerreno.js'
import {cota} from './terreno.js'
const {PI,sin,cos,atan2,hypot,max}=Math
const blanco=0xf3f2ec,humo=0xcdcbc2,acero=0xa5b4ba,metal=0x434d57,
 cielo=0x64abc8,mar=0x266592,cristal=0x556977,arena=0xb49778,
 piedra=0x9b9b96,verde=0x577336,ocre=0xc97642,crema=0xe4d6b7
const [X,Z,A]=pistaVilla
const largo=recta/2
function altura(u,v){return cota(...puntoPista(u,v))-cota(X,Z)}
function caja(d){return (x,y,z,w,h,l,c,a=0)=>d.caja(x,y,z,w,h,l,a,c)}

// La línea interior mide dos rectas de 60 m más dos semicírculos.
// La demarcación y el borde de seguridad comparten el plano de la pista.
function pista(T,detalle){
 const R=exterior+.37,n=detalle?64:28
 const puntos=[0,0,0],uv=[.5,.5],indices=[]
 for(const s of [1,-1])for(let j=0;j<=n;j++){
  const a=PI*j/n-PI/2,x=s*(largo+R*cos(a)),z=s*R*sin(a)
  puntos.push(x,0,z)
  uv.push(.5+x/(2*(largo+R)),.5-z/(2*R))
 }
 for(let k=1;k<=2*n+2;k++)indices.push(0,k%(2*n+2)+1,k)
 const geometria=new T.BufferGeometry()
 geometria.setAttribute('position',new T.Float32BufferAttribute(puntos,3))
 geometria.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geometria.setIndex(indices);geometria.computeVertexNormals()
 const c=document.createElement('canvas')
 c.width=detalle?2048:512;c.height=detalle?896:224
 const g=c.getContext('2d')
 g.translate(c.width/2,c.height/2);g.scale(c.width/(2*(largo+R)),c.height/(2*R))
 function ovalo(r,color){
  g.fillStyle=color;g.beginPath()
  g.arc(largo,0,r,-PI/2,PI/2);g.arc(-largo,0,r,PI/2,PI*1.5)
  g.closePath();g.fill()
 }
 g.fillStyle='#c6c1b7';g.fillRect(-50,-20,100,40)
 ovalo(exterior,'#4299bd');ovalo(interior,'#f0d2a1')
 ovalo(interior-.3,'#b05253');ovalo(interior-.78,'#fbf4e4')
 ovalo(interior-.935,'#b05253')
 g.fillStyle='#fff9e7'
 for(const s of [-1,1]){
  const x=s*18.6,z=s>0?interior:-exterior
  g.fillRect(x,z,.118,6);g.fillRect(x+.566,z,.117,6)
  for(let j=0;j<16;j++)g.fillRect(x,z+j*.38,.64,.057)
 }
 g.textBaseline='middle';g.textAlign='center'
 g.font='bold 3.48px Arial,sans-serif';g.fillText('BARRANQUILLA',3.27,1,25)
 g.font='bold 1.56px Arial,sans-serif';g.fillText('ALCALDÍA DE',-3.39,-1.58,11.1)
 // Emblema simplificado del centro, dibujado en el plano.
 for(let j=0;j<12;j++){
  g.beginPath();g.arc(-13.08+2.34*cos(PI*j/6),2.34*sin(PI*j/6),.477,0,2*PI);g.fill()
 }
 g.strokeStyle='#fff9e7';g.lineWidth=.26
 g.beginPath();g.arc(-13.08,0,1.766,0,2*PI);g.stroke()
 for(const j of [-1,0,1])g.fillRect(-13.291+j*.738,-.935,.413,1.829)
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
 return {geometria,map}
}

function techo(x,t){
 const arco=max(0,1-(x/32)**2),onda=sin(PI*(x+32)/8)**2
 return [x,8.12+5.2*arco-1.57*t-.86*sin(PI*t)-.789*onda*(1-t),
  20.417+.79*onda*(1-t)+(2.88+13.55*arco)*t]
}
function membrana(T,detalle){
 const n=detalle?96:32,m=detalle?16:6,p=[],ind=[]
 // Las dos caras tienen normales opuestas. No se duplica el material.
 for(const s of [-1,1]){
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
   const k=p.length/3
   p.push(...techo(-32+64*i/n,j/m))
   if(i&&j){
    const a=k-n-2,b=a+1,c=k-1
    if(s<0)ind.push(a,b,c,c,b,k)
    else ind.push(a,c,b,c,k,b)
   }
  }
 }
 const geometria=new T.BufferGeometry()
 geometria.setAttribute('position',new T.Float32BufferAttribute(p,3))
 geometria.setIndex(ind);geometria.computeVertexNormals()
 return {geometria}
}

function baranda(d,b){
 const R=exterior+.26
 function tramo(x,z,X,Z){
  const w=hypot(X-x,Z-z),a=atan2(z-Z,X-x),u=(x+X)/2,v=(z+Z)/2
  b(u,.598,v,w+.019,1.076,.113,blanco,a)
  b(u,.235,v,w+.021,.321,.135,mar,a)
  b(u,1.176,v,w+.021,.073,.144,metal,a)
  if(d.detalle)b(x,.619,z,.078,1.186,.156,acero,a)
 }
 for(const s of [-1,1]){
  for(let k=-largo;k<largo;k+=2)tramo(k,s*R,k+2,s*R)
  for(let i=-16;i<16;i++){
   // Un acceso en cada cabecera permite entrar a pie desde el parque.
   if(i===-1||i===0)continue
   const a=PI*i/32,t=PI*(i+1)/32
   tramo(s*(largo+R*cos(a)),R*sin(a),s*(largo+R*cos(t)),R*sin(t))
  }
 }
}
function tribuna(d,b){
 // Cuatro grupos de veintiséis asientos y diez filas por grupo.
 b(0,.801,25.08,59.83,6.155,8.066,humo)
 for(let k=0;k<10;k++){
  const z=21.858+.75*k,y=4.151+.376*k
  b(0,y-.212,z,59.58,.441,.771,blanco)
  for(const grupo of [-1.5,-.5,.5,1.5]){
   const x=grupo*14.74
   if(!d.detalle)b(x,y+.222,z,13.082,.436,.546,k%3?mar:cielo)
   else for(let j=0;j<26;j++){
    const u=x+(j-12.5)*.505,c=[mar,cielo,blanco,cielo,mar][(j+3*k+3*(grupo+1.5))%5]
    b(u,y+.157,z,.462,.16,.453,c)
    b(u,y+.362,z+.205,.456,.445,.105,c)
   }
  }
  for(const x of [-29.34,-14.74,0,14.74,29.34])b(x,y+.106,z+.17,.937,.173,.377,humo)
 }
 // Las puertas de la zona técnica quedan bajo el primer pasillo.
 for(let j=-7;j<=7;j++){
  b(j*3.861,1.587,21.008,3.348,2.828,.202,j%4?0x385169:cristal)
  if(d.detalle){
   b(j*3.861,1.664,20.868,.067,2.942,.082,aluminio)
   b(j*3.861,2.871,20.864,3.447,.056,.087,aluminio)
  }
 }
 b(0,3.69,20.995,60.45,.333,1.548,blanco)
 for(const y of [4.298,4.84])b(0,y,20.674,58.45,.06,.074,acero)
 for(let x=-29;x<=29;x+=2)b(x,4.419,20.67,.052,.961,.074,acero)
 d.superficie(0,0,0,'Tensomembrana de la tribuna',T=>membrana(T,d.detalle))
 const n=d.detalle?32:16
 for(let i=0;i<n;i++){
  const u=-32+64*i/n,v=-32+64*(i+1)/n
  const [x,y]=techo(u,0),[X,Y]=techo(v,0)
  for(const h of [-.206,-1.340])d.viga(x,y+h,20.272,X,Y+h,20.272,.118,blanco)
  d.viga(x,y-(i%2?.206:1.34),20.272,X,Y-(i%2?1.34:.206),20.272,.086,blanco)
  if(!(i%(n/8))){
   for(let j=0;j<8;j++){
    const [a,h,b]=techo(u,j/8),[c,k,e]=techo(u,(j+1)/8)
    d.viga(a,h-.129,b,c,k-.129,e,.089,blanco)
   }
   const [a,h,b]=techo(u,1)
   d.viga(a,altura(a,b)-.18,b,a,h,b,.186,blanco)
  }
 }
 for(const s of [-1,1]){
  d.viga(s*31.983,-.42,22.12,s*32,8.01,20.257,.299,blanco)
  d.viga(s*31.983,-.42,22.12,s*31.245,6.526,23.36,.223,blanco)
 }
 // Las dos patas de cada soporte se ven separadas en las fotos de
 // las dos curvas. Las bases caen a distinta distancia de la recta.
 for(const [x,z,a] of soportes){
  const h=altura(x,z),u=cos(a),v=sin(a)
  const pieza=(i,y,j,w,l,f,t)=>b(x+i*u+j*v,y,z-i*v+j*u,w,l,f,t,a)
  for(const s of [-1,1]){
   pieza(1.131*s,(h+18.262)/2,0,.317,18.93-h,.406,humo)
   pieza(1.131*s,h+.209,0,.491,.707,.583,0xafa99c)
  }
  for(const y of [2.751,5.846,8.938,12.032,15.128,18.224]){
   pieza(0,y,0,2.827,.297,.442,humo)
   if(d.detalle)pieza(0,y-.143,.181,2.786,.049,.135,0x928d84)
  }
  for(const s of [-1,0,1])pieza(1.184*s,19.553,-.143,.069,2.709,.087,metal)
  for(let j=0;j<3;j++){
   const y=18.781+j*.841
   pieza(0,y-.162,0,2.988,.105,.118,metal)
   for(const k of [-1,0,1]){
    pieza(k*.957,y,.112,.493,.412,.414,metal)
    pieza(k*.957,y,.333,.378,.282,.062,0xfffbe1)
    if(d.detalle)pieza(k*.957,y,-.122,.325,.269,.183,0x353739)
   }
  }
 }
}
const soportes=[[-40.74,-18.77,.468],[32.45,-21.56,-.461]]
const aluminio=0xdce0e1
function cujavante(d){
 d.orientar(X,Z,A)
 d.superficie(0,.062,0,'Óvalo Alex Cujavante',T=>pista(T,d.detalle))
 const b=caja(d)
 baranda(d,b);tribuna(d,b)
 d.orientar()
}

function ventana(b,x,y,z,w,h,c=cristal,a=0,n=2){
 const p=cos(a),s=sin(a)
 b(x,y,z,w+.16,h+.16,.132,aluminio,a)
 b(x+.081*s,y,z+.081*p,w,h,.098,c,a)
 for(let j=1;j<n;j++){
  const u=(j/n-.5)*w
  b(x+u*p+.136*s,y,z-u*s+.136*p,.056,h,.064,aluminio,a)
 }
 b(x+.067*s,y-h*.5-.095,z+.067*p,w+.284,.084,.304,blanco,a)
}
function jardin(d,x,y,z,w,f){
 const b=caja(d)
 b(x,y-.218,z,w,.742,f,piedra)
 b(x,y+.191,z,w+.026,.068,f+.033,crema)
 const n=Math.ceil(w/.55)
 for(let i=0;i<n;i++)d.esfera(x+(i+.5-n*.5)*w/n,y+.426,z+.168*sin(i),.408,.256+.064*sin(i),.396,i%2?verde:0x75863a)
}

function casaAgua(d){
 d.orientar(X,Z,A)
 const b=caja(d),p=4.138
 // Muro de contención que sigue la recta de la pista. El agua se sitúa
 // detrás, en la terraza visible entre las dos medianeras.
 b(-15.54,p*.5-1.153,-28.997,19.656,p+2.298,13.93,blanco)
 b(-15.618,2.074,-22.031,19.992,5.03,.473,0x7a8491)
 b(-15.618,4.652,-22.026,20.166,.184,.568,0x686f7b)
 b(-15.001,p+.016,-30.139,17.76,.049,10.456,0x77945a)
 b(-13.02,p+.045,-31.371,10.758,.117,6.648,blanco)
 b(-13.02,p+.121,-31.371,10.128,.068,6.07,0x269ca5)
 if(d.detalle)d.losa(-13.02,p+.16,-31.371,10.135,6.066,(g,W,H)=>{
  g.fillStyle='#24999e';g.fillRect(0,0,W,H)
  g.fillStyle='#446fab';g.fillRect(0,0,W*.31,H)
  g.strokeStyle='rgba(224,255,242,.26)';g.lineWidth=1.56
  for(let k=0;k<30;k++){
   g.beginPath()
   for(let j=0;j<=106;j++){
    const z=H*(k+.5)/30+8.6*sin(j*.5+k)+4.8*cos(j*.8-k)
    if(j)g.lineTo(W*j/106,z);else g.moveTo(0,z)
   }
   g.stroke()
  }
 },true)
 for(const x of [-24.808,-5.349])b(x,p+1.43,-29.02,.325,3.13,13.932,blanco)
 for(let i=0;i<=8;i++)b(-18.55+i*1.459,p+.811,-22.356,.062,1.607,.072,acero)
 b(-12.711,p+1.589,-22.356,11.801,.058,.071,acero)
 // Bajo la pareja de palmas se ve una cubierta clara junto al cierre.
 // La cenital de noviembre la sitúa entre la piscina y la recta.
 b(-15.807,p+2.459,-24.122,6.204,.126,2.926,blanco)
 b(-15.807,p+2.551,-24.122,6.163,.072,2.859,0xd7d4c7)
 for(const x of [-18.791,-12.889]){
  b(x,p+1.138,-22.778,.109,2.481,.121,aluminio)
  b(x,p+1.138,-25.469,.109,2.481,.121,aluminio)
 }
 if(d.detalle){
  for(let j=0;j<=5;j++)b(-18.804+j*1.199,p+2.609,-24.122,.059,.051,2.851,blanco)
  for(let j=0;j<3;j++)b(-20.483,p+.633+j*.219,-24.423,1.894,.117,.079,acero)
  b(-20.483,p+1.292,-24.423,1.894,.075,1.293,0x788997)
  for(const x of [-21.339,-19.627])b(x,p+.655,-24.423,.064,1.316,.068,acero)
 }
 jardin(d,-22.378,p,-25.761,3.417,1.044)
 for(const [u,z,h] of [[-11.336,-24.375,4.128],[-10.069,-24.812,3.723],[-21.981,-26.519,2.989]]){
  d.tronco(u,p+h*.5,z,.142,.092,h+.186,0x8c765e)
  const n=d.detalle?14:6
  for(let j=0;j<n;j++){
   const a=j*2.4,f=1.631+.293*cos(j),k=p+h-.442+.482*sin(j)
   d.viga(u,p+h,z,u+.608*f*sin(a),k+.556,z+.608*f*cos(a),.139,j%2?verde:0x487436)
   d.viga(u+.608*f*sin(a),k+.556,z+.608*f*cos(a),u+f*sin(a),k-.134,z+f*cos(a),.099,j%2?0x607d39:0x396034)
  }
 }
 b(-15.144,p+2.224,-45.096,18.266,8.424,18.722,blanco)
 b(-15.144,p+5.856,-47.83,18.241,3.602,13.21,blanco)
 b(-15.14,p+7.772,-47.522,18.695,.206,14.169,humo)
 // Saliente de dos aguas con ventanal en el hastial, de cara a la pista.
 b(-13.519,p+3.426,-36.486,8.37,4.912,3.953,blanco)
 ventana(b,-13.519,p+4.101,-34.447,6.568,2.718,0x5f777a,0,4)
 ventana(b,-21.214,p+4.649,-35.701,4.15,1.737,metal,0,3)
 for(let j=0;j<12;j++)b(-21.214,p+3.836+j*.145,-35.476,4.273,.062,.119,aluminio)
 b(-13.509,p+3.837,-34.233,6.656,.068,.148,aluminio)
 // La cumbrera va perpendicular a la recta. Las dos aguas se dibujan
 // como faldones continuos sobre el hastial, sin escalones horizontales.
 d.orientar(X,Z,A+PI/2)
 d.tejado(36.71,p+5.856,-13.516,5.315,2.101,9.328,0xd8d8d4,true)
 d.tejado(34.329,p+5.751,-13.516,.571,2.078,9.146,blanco,true)
 d.orientar(X,Z,A)
 for(const s of [-1,1])d.viga(-13.516,p+7.955,-34.004,-13.516+s*4.664,p+5.865,-34.004,.117,blanco)
 for(const x of [-17.566,-9.468])b(x,p+1.715,-34.069,.295,3.636,.291,blanco)
 ventana(b,-13.52,p+1.22,-34.441,7.321,2.224,0x597174,0,5)
 for(let j=0;j<4;j++)ventana(b,-21.826+4.402*j,p+5.532,-54.481,3.097,1.76,cristal,PI)
 b(-15.09,p+3.484,-55.024,17.663,.219,2.091,blanco)
 b(-16.118,p+2.156,-54.51,12.171,2.553,.218,humo)
 for(let k=0;k<15;k++)b(-16.118,p+1.163+.143*k,-54.713,12.14,.051,.203,blanco)
 d.adoquin(-16.11,-58.539,11.437,7.933,0xc9c2b9)
 d.orientar()
}

function casaBlanca(d){
 d.orientar(-3419.4,-1168.9,-2.635)
 const b=caja(d)
 b(-1.527,2.493,-7.441,10.119,11.692,13.134,blanco)
 b(.474,2.371,5.341,14.521,11.688,13.051,blanco)
 b(-8.013,2.461,2.54,2.512,11.579,7.47,humo)
 // El borde que mira a la piscina se retira al encontrar el quiebre
 // de la parcela vecina. El volumen ancho da a la baranda de la recta.
 b(5.886,2.382,3.277,8.16,11.594,7.652,blanco)
 b(6.524,2.382,10.424,9.436,11.594,6.642,blanco)
 // El costado hacia la casa de la piscina se ve en la toma de obra.
 // Par de ranuras altas, goterón corrido y volumen más bajo en el fondo.
 for(const z of [3.385,5.087])ventana(b,10.017,6.459,z,1.268,.459,0x30353b,PI/2,1)
 for(const [x,z,f] of [[10.016,3.289,7.716],[11.287,10.412,6.722]]){
  b(x,5.054,z,.217,.145,f,0xdadbd9)
  b(x,8.322,z,.212,.352,f,blanco)
 }
 b(11.385,4.163,11.989,.087,8.197,.127,humo)
 b(11.397,4.185,12.143,.096,7.562,.089,0xbebdb6)
 ventana(b,10.016,3.881,.619,1.435,1.419,0x474951,PI/2)
 ventana(b,3.574,6.631,-3.276,1.703,1.562,metal,PI/2)
 b(2.494,8.359,-3.249,2.189,.173,2.123,blanco)
 if(d.detalle){
  for(let j=0;j<4;j++)b(11.359,6.112+j*.134,13.083,.119,.066,.976,0x6e7475)
  for(let j=0;j<3;j++)b(11.354,5.484+j*1.063,12.073,.19,.046,.335,acero)
 }
 // Sobre el cierre aparecen cinco huecos de tamaños distintos.
 // El vano alto derecho queda dentro de una caja blanca y una celosía.
 for(const [x,z,y,w,h] of [[-4.173,11.91,4.098,2.822,1.398],[-1.901,11.91,4.492,.899,.802],
   [-.485,11.911,4.492,1.027,.802],[2.916,13.801,4.161,2.476,1.325],[6.953,13.802,3.948,3.938,1.587]]){
  ventana(b,x,y,z,w,h,x>5?0x584946:0x393b41,0,w>2?3:1)
 }
 b(5.876,6.841,13.64,9.281,3.462,1.282,blanco)
 ventana(b,4.262,6.873,14.286,4.903,1.763,0x544748,0,3)
 ventana(b,8.889,6.821,14.286,1.392,1.991,0x363b40)
 b(4.204,6.033,14.429,5.274,.586,.478,blanco)
 b(8.941,6.106,14.544,2.154,.324,.757,blanco)
 b(.027,7.182,13.536,3.412,3.43,1.645,blanco)
 ventana(b,.896,7.199,14.393,.755,.471,0x282c30,0,1)
 b(-4.219,6.853,11.853,5.057,3.02,.621,blanco)
 ventana(b,-4.158,6.809,12.184,4.522,1.88,0x424748,0,3)
 b(-4.223,5.974,12.416,5.057,.721,.603,0xaba39a)
 b(-3.985,7.914,12.434,5.569,.237,.714,humo)
 b(-7.268,4.235,8.815,2.216,3.233,5.378,blanco)
 b(-7.213,5.929,8.878,2.843,.166,5.785,0x595a60)
 ventana(b,-7.199,4.598,11.522,.961,1.141,metal,0,1)
 if(d.detalle){
  for(let j=0;j<10;j++)b(4.264,6.391+.145*j,14.439,4.857,.037,.057,0x968478)
  for(let j=0;j<6;j++)b(6.957,3.333+.251*j,13.958,3.917,.033,.049,0x796c64)
  for(const x of [7.284,7.742])b(x,6.859,14.369,.065,1.823,.154,humo)
  b(-4.251,6.335,12.483,5.047,.077,.535,humo)
  b(-2.657,6.063,12.727,.614,.581,.052,0xbdb5aa)
  d.tronco(-2.662,6.188,12.683,.137,.107,.386,0x81766a)
 }
 b(-.886,8.391,-3.506,8.764,.399,5.76,humo)
 b(2.179,8.391,5.27,14.894,.399,11.792,humo)
 const n=d.detalle?41:12
 for(let j=0;j<n;j++){
  const z=-5.955+17.014*j/n,k=z<-.625
  b(k?-.886:2.179,8.62,z,k?8.825:14.956,.081,.106,0x868483)
 }
 d.tronco(-4.228,9.111,4.992,.712,.7,1.174,metal)
 for(const s of [-1,1]){
  for(const k of [-1,0,1])ventana(b,-1.588+3.338*k,4.694+s*1.629,-14.056,2.316,1.653,cristal,PI)
  ventana(b,s>0?3.556:-6.628,4.762+s*1.547,-8.929,3.573,1.615,cristal,s*PI/2)
 }
 b(-1.473,2.411,-14.27,9.833,1.276,.487,humo)
 b(-1.31,5.546,-15.24,10.48,.248,2.621,blanco)
 d.adoquin(-1.154,-20.945,9.74,13.457,0xbfb7af)
 d.orientar(X,Z,A)
 b(-35.134,2.329,-23.077,19.127,5.685,.432,0x858c98,.074)
 // Tramo claro sobre la parte central del muro, entre la dependencia
 // lateral y el patio. El extremo izquierdo conserva alambre superior.
 for(let j=0;j<39;j++){
  const x=-37.581+j*.302
  b(x,5.704,-23.077-(x+35.134)*.074,.091,1.279,.111,blanco)
 }
 b(-31.838,6.336,-23.321,11.701,.091,.153,blanco,.074)
 if(d.detalle){
  for(let j=0;j<4;j++)b(-43.657+j*1.826,5.503,-22.465-j*.135,.057,.84,.054,metal)
  for(let j=0;j<5;j++)b(-40.912,5.321+j*.142,-22.649,5.706,.027,.032,metal,.074)
 }
 d.orientar()
}

function bloqueOcre(d){
 d.orientar(-3389.9,-1178.5,-2.812)
 const b=caja(d)
 b(-3.61,6.268,-1.243,25.22,17.657,19.636,crema)
 b(11.411,6.259,-7.207,5.497,17.638,7.526,ocre)
 b(12.112,6.273,4.607,6.991,17.636,7.576,crema)
 b(15.93,6.234,2.716,1.118,17.699,3.659,ocre)
 b(-.646,6.412,9.608,9.497,17.436,2.468,ocre)
 // Detrás de la curva hay antepechos opacos. En el paño de color
 // teja la ventana es corrida, sin la franja de balcón de los lados.
 for(const [x,z,w] of [[-11.689,8.614,3.667],[-7.611,8.614,3.513],
   [6.847,8.617,4.077],[13.099,8.449,3.005]]){
  for(let j=0;j<5;j++){
   const y=1.549+j*2.989
   ventana(b,x,y,z,w,1.743,j%2?0x544942:0x48434a,0,3)
   b(x,y-1.011,z+.811,w+.297,1.062,.346,crema)
   b(x,y-1.389,z+.408,w+.304,.251,1.034,crema)
   if(d.detalle){
    b(x,y-.477,z+.825,w+.336,.091,.39,0xf5eed9)
    b(x-w*.47,y+.416,z+.878,.141,1.841,.178,0x8c583d)
    b(x+w*.47,y+.377,z+.878,.139,1.784,.158,0x77452f)
   }
  }
 }
 for(const [x,z,w] of [[-15.028,8.868,1.739],[-4.106,10.987,2.619],
   [3.179,10.934,1.812],[10.118,8.921,2.694],[15.196,8.641,1.213]]){
  b(x,6.688,z,w,16.981,.781,ocre)
 }
 for(let j=0;j<5;j++){
  const y=1.561+j*2.989
  ventana(b,-.394,y,10.917,4.368,1.542,0x533e37,0,4)
  b(-.394,y-.826,10.996,4.719,.181,.376,0x8f4f31)
  if(d.detalle)b(-.327,y+.809,11.014,4.722,.099,.251,0x855133)
 }
 b(-1.538,16.067,7.686,5.753,2.103,5.678,ocre)
 b(9.802,6.691,8.406,3.054,16.956,.971,ocre)
 b(12.956,15.018,8.613,3.518,.487,1.186,crema)
 for(let j=0;j<5;j++){
  const y=1.563+j*2.989
  for(const x of [-12.931,-8.891,-1.551,4.538,10.212])ventana(b,x,y,-11.092,3.394,1.72,0x5f6567,PI,3)
  for(const v of [-8.741,-4.332,.362,5.313])ventana(b,-16.262,y,v,3.198,1.692,cristal,-PI/2,3)
  ventana(b,14.21,y,-7.673,3.21,1.818,metal,PI/2)
  b(-14.86,y+1.238,-11.104,2.784,.437,.658,ocre)
 }
 b(-3.278,15.241,-1.211,25.952,.304,19.893,crema)
 b(-.692,16.163,-3.405,4.877,2.066,4.378,ocre)
 b(1.888,3.203,-12.396,6.477,.342,3.353,blanco)
 b(1.834,1.44,-11.493,5.774,3.18,.986,metal)
 d.orientar()
}

function mirador(u,h,v){
 const [x,z]=puntoPista(u,v)
 return [x,h,z]
}
function vista(x,z,u,v,elevacion){
 const [a,b]=puntoPista(x,z),[c,e]=puntoPista(u,v)
 return {x:a,z:b,a:atan2(c-a,b-e),elevacion}
}
// La primera vista coloca al peatón dentro de la pista, las otras tres
// dejan visible el lado de cada predio que se pudo contrastar en las fotos.
const foto='https://barranquilla.gov.co/wp-content/uploads/2022/07/alex-cujavante.jpeg'
const cenital='https://barranquilla.gov.co/wp-content/uploads/2018/11/1dji_0032.jpg'
function cerramientos(){
 const solidos=[]
 const tira=(u,v,x,z,r)=>{
  const l=hypot(x-u,z-v),m=(z-v)*r/l,n=(u-x)*r/l
  solidos.push([...puntoPista(u+m,v+n),...puntoPista(u-m,v-n),
   ...puntoPista(x-m,z-n),...puntoPista(x+m,z+n)])
 }
 tira(-29.91,25.146,29.91,25.146,4.161)
 const R=exterior+.26
 for(const s of [-1,1]){
  tira(-largo,s*R,largo,s*R,.078)
  for(let j=-16;j<16;j++){
   if(j===-1||j===0)continue
   const a=j*PI/32,b=(j+1)*PI/32
   tira(s*(largo+R*cos(a)),R*sin(a),s*(largo+R*cos(b)),R*sin(b),.086)
  }
 }
 for(const [u,v,a] of soportes)for(const s of [-1,1]){
  const x=u+s*1.131*cos(a),z=v-s*1.131*sin(a)
  tira(x-.24*cos(a),z+.24*sin(a),x+.24*cos(a),z-.24*sin(a),.28)
 }
 return solidos
}
export const villaPista=[
 {id:'villa-cujavante',n:'Patinódromo Alex Cujavante',dir:'Calle 98B #50-39',
  ...vista(-32.72,-8.26,3.457,12.769,-.077),radio:167,fuente:cenital,
  alcance:'Óvalo y tribuna · distribución de los asientos y altura estimadas',
  perspectivas:[{vista:'eje',nombre:'La recta desde la 49D',origen:[X,Z],ojo:[-3517.894,21.839,-1133.906],
   rumbo:.85475,inclinacion:.46349,campo:48.476,encuadre:.741},
   {vista:'reflectores',nombre:'Curva de la carrera 50',origen:[X,Z],ojo:mirador(-33.75,2.42,24.82),
    rumbo:2.199,inclinacion:-.075,campo:54.9,encuadre:.695}],
  solidos:cerramientos(),alto:1.28,dibujar:cujavante},
 {id:'villa-pista-patio',n:'Casa de dos aguas',dir:'Calle 99 · detrás del patinódromo',
  ...vista(-19.19,-4.691,-13.716,-34.48,-.219),radio:114,fuente:foto,
  alcance:'Patio, piscina y hastial · acceso y costados estimados',
  perspectivas:[{vista:'terraza',nombre:'Palmas junto a la piscina',origen:[-3471.986,-1174.126],ojo:[-3466.088,16.05,-1164.628],
   rumbo:1.73125,inclinacion:0.32499,campo:41,encuadre:0.53}],
  ocultar:[puntoPista(-14.48,-45.42)],alturaJuego:8.08,pisosJuego:2,dibujar:casaAgua},
 {id:'villa-pista-blanca',n:'Casa blanca del patinódromo',dir:'Calle 99 · Villa Santos',
  ...vista(-24.811,-5.46,-35.091,-24.452,-.293),radio:118,fuente:foto,
  alcance:'Ventanas y muro hacia la pista · frente a la calle estimado',
  perspectivas:[{vista:'costado',nombre:'Ventanas junto a la piscina',origen:[-3471.986,-1174.126],ojo:[-3455.318,12.41,-1167.631],
   rumbo:1.38084,inclinacion:0.10373,campo:40,encuadre:0.61},
   {vista:'postigos',nombre:'Ventanas sobre el muro',origen:[X,Z],ojo:mirador(-34.256,2.397,-2.784),
    rumbo:2.213,inclinacion:-.354,campo:46,encuadre:.449}],
  ocultar:[[-3419.4,-1168.9]],alturaJuego:9.78,pisosJuego:2,dibujar:casaBlanca},
 {id:'villa-pista-ocre',n:'Bloque ocre del patinódromo',dir:'Entorno de la calle 99 y carrera 50',
  ...vista(-40.923,-7.21,-63.47,-42.664,-.281),radio:121,fuente:foto,
  alcance:'Cara hacia la curva · número de pisos y acceso estimados',
  perspectivas:[{vista:'antepechos',nombre:'Antepechos de la curva',origen:[X,Z],ojo:mirador(-48.516,7.326,-13.457),
   rumbo:1.902,inclinacion:-.386,campo:41,encuadre:.481}],
  ocultar:[[-3389.9,-1178.5]],alturaJuego:17.2,pisosJuego:5,dibujar:bloqueOcre}
]
