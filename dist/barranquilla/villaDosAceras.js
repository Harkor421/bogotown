// Villa Santos, carrera 48 entre calles 98 y 99.
// Plantas de © colaboradores de OpenStreetMap, ODbL.
// El límite fotografiado de la vecina de C2 se explica en norte/villaDosAceras.md.
import {cota} from './terreno.js'
const {sin,cos,atan2,PI}=Math
const X=-3421.6,Z=-834.6,A=PI-atan2(7.1,14.7),C=cos(A),S=sin(A)
const mundo=(u,v)=>[X+C*u+S*v,Z-S*u+C*v]
const alzado=(u,v)=>cota(...mundo(u,v))-cota(X,Z)
const cal=0xf1ede3,crema=0xe8d7b9,piedra=0xb6aaa0,sombra=0x8f857c,arena=0xdbc4a2,
 barro=0xb77454,metal=0x474d50,vidrio=0x586b72,claro=0x708998,madera=0x785941,
 forja=0x262728,blanco=0xecece7

// Últimas cifras de la vía OSM, centro en el marco de C2, altura,
// tono estimado y rectángulos de cada cuerpo en su propio marco.
// En la acera de los pares se gira el alzado media vuelta.
const casas=[
 [63,17.573,-2.935,3.12,blanco,[[-7.537,7.469,-7.715,7.804]]],
 [62,33.797,7.664,6.24,crema,[[-7.067,.285,-5.369,5.323],[.285,7.144,-3.572,5.323]]],
 [61,33.863,-3.696,6.24,arena,[[-6.614,1.734,-1.264,3.779],[1.734,6.619,-3.744,3.779]]],
 [60,51.401,5.713,6.24,arena,[[-6.978,7.021,-5.188,5.278]]],
 [59,49.635,-5.761,3.33,crema,[[-5.48,5.613,-5.367,5.413]]],
 [84,-32.214,39.991,3.12,arena,[[-7.223,7.09,-2.752,2.705]]],
 [76,-31.447,52.614,3.12,cal,[[-6.195,6.216,-7.2,7.245]]],
 [85,-16.831,46.776,6.24,crema,[[-7.268,3.139,-11.516,11.51],[3.139,7.277,-11.516,6.982]]],
 [81,.689,47.642,6.24,cal,[[-7.313,-1.65,-9.833,9.887],[-1.65,1.354,-7.095,9.887],[1.354,7.307,-7.095,7.909]]],
 [82,12.276,50.708,3.12,piedra,[[-2.728,2.661,-6.999,6.976]]],
 [83,19.744,50.766,3.12,crema,[[-3.691,3.689,-8.341,8.452]]],
 [80,33.382,47.732,9.36,arena,[[-7.135,7.133,-7.558,7.67]]],
 [93,50.604,44.301,6.24,cal,[[-7.089,3.213,-7.294,7.268],[3.213,7.162,-4.669,7.268]]]
]
function pieza(d,[id,U,V,h,c,planos]){
 const [x,z]=mundo(U,V),a=V>30?A-PI:A
 const girar=(i=0)=>d.orientar(x,z,a+PI*i/2)
 const b=(u,y,v,w,r,f,t)=>d.caja(u,y,v,w,r,f,0,t)
 const nivel=(u,v)=>cota(x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a))-cota(x,z)
 girar()
 for(const [l,r,g,f] of planos){
  const w=r-l,k=f-g,m=(l+r)*.5,n=(g+f)*.5
  b(m,(h-1.428)*.5,n,w,h+1.116,k,c)
  b(m,h-.105,n,w-.018,.102,k-.019,cal)
  b(m,h-.027,n,w-.056,.054,k-.056,0xafa99f)
 }
 function ventana(u,y,v,w,r=1.246,t=vidrio){
  const s=Math.sign(v)
  b(u,y,v+s*.029,w,r,.068,metal)
  b(u,y,v+s*.069,w-.086,r-.087,.051,t)
  d.perfiles(u,y,v+s*.111,w-.078,r-.08,.045,w>2.632?5:w>1.2?3:2,false,blanco)
  if(d.detalle)b(u,y-r*.5-.034,v+s*.107,w+.081,.088,.219,cal)
 }
 function puerta(u,v,w,t=madera){
  const y=nivel(u,v)+.092
  b(u,y+1.153,v+.056,w+.177,2.434,.151,piedra)
  b(u,y+1.125,v+.166,w,2.294,.091,t)
  b(u,y+2.408,v+.219,w+.419,.168,.528,cal)
  b(u,y-.128,v+.359,w+.312,.278,.743,sombra)
  if(d.detalle){
   b(u,y+1.985,v+.228,w-.103,.306,.039,vidrio)
   b(u+.35*w,y+1.107,v+.271,.048,.516,.088,cal)
  }
 }
 function garaje(u,v,w){
  const y=nivel(u,v)+.055
  b(u,y+1.097,v+.029,w,2.425,.103,metal)
  b(u,y+1.096,v+.108,w-.121,2.273,.067,0xb2aaa2)
  b(u,y+2.396,v+.238,w+.223,.186,.559,cal)
  d.perfiles(u,y+1.116,v+.169,w-.098,2.295,.056,8,true,sombra)
 }
 const [, ,G,F]=planos[0]
 switch(id){
  case 63:
   // Sólo se ha visto parte del muro blanco tras la reja.
   puerta(-2.948,F,1.413,metal)
   ventana(-5.387,1.402,F,1.977)
   ventana(.132,1.426,F,2.219)
   garaje(4.563,F,3.794)
   b(-2.531,2.674,F+.089,9.831,.141,.257,cal)
   for(const n of [-4.955,-.093,4.774])ventana(n,1.431,G,2.591)
   return
  case 62:
   puerta(-1.784,F,1.346)
   garaje(3.526,F,4.161)
   ventana(-4.824,1.473,F,2.217)
   for(const n of [-4.671,-.159,4.218])ventana(n,4.579,F,2.931,1.522,claro)
   b(-2.85,3.216,F+.149,8.036,.166,.411,barro)
   ventana(-3.415,4.587,G,2.248)
   ventana(3.772,4.587,-3.572,1.878)
   break
  case 61:
   for(const n of [-4.371,.044,4.568])ventana(n,4.662,F,1.841)
   ventana(-2.638,4.598,G,2.33)
   ventana(4.103,4.598,-3.744,2.34)
   return
  case 60:
   puerta(1.383,F,1.6,metal)
   garaje(-3.624,F,4.327)
   ventana(4.659,1.653,F,2.444)
   for(const n of [-4.867,-1.524,2.02,5.161])ventana(n,4.57,F,2.168,1.392)
   b(-.055,3.084,F+.088,13.934,.197,.266,piedra)
   for(const n of [-3.442,2.377])ventana(n,4.534,G,2.331)
   break
  case 59:
   for(const n of [-3.536,-.062,3.409])ventana(n,1.367,G,1.86)
   girar(1)
   puerta(.219,5.613,1.258)
   return
  case 84:
   puerta(-1.553,F,1.399)
   ventana(-4.715,1.683,F,2.855)
   garaje(3.446,F,4.933)
   return
  case 76:
   for(const n of [-4.184,.028,4.274])ventana(n,1.715,F,2.11)
   return
  case 85:
   puerta(.397,F,1.548)
   ventana(-4.11,1.646,F,3.411)
   garaje(5.202,6.982,3.454)
   for(const n of [-5.126,-1.747,1.47])ventana(n,4.683,F,2.129,1.312)
   ventana(5.209,4.683,6.982,2.51)
   b(-2.064,3.24,F+.176,10.37,.186,.487,cal)
   for(const n of [-4.81,.258,4.819])ventana(n,4.646,G,2.406)
   girar(1)
   ventana(-9.206,4.637,3.139,2.118)
   break
  case 81:
   puerta(3.716,7.909,1.452)
   ventana(5.923,1.666,7.909,1.779)
   garaje(-4.147,F,4.377)
   ventana(-.225,1.641,F,1.552)
   for(const n of [-5.211,-1.184])ventana(n,4.641,F,2.74)
   ventana(4.316,4.641,7.909,3.228,1.612)
   b(-2.979,3.207,F+.149,8.58,.139,.427,piedra)
   ventana(-4.539,4.578,G,2.413)
   for(const n of [.587,4.929])ventana(n,4.578,-7.095,2.213)
   break
  case 82:
   puerta(-1.319,F,1.251)
   ventana(1.016,1.608,F,1.86)
   ventana(-.072,1.494,G,2.394)
   return
  case 83:
   puerta(1.574,F,1.514,metal)
   ventana(-1.327,1.699,F,2.837)
   for(const n of [-1.738,1.776])ventana(n,1.649,G,1.917)
   return
  case 80:
   // Punto distrital y sede administrativa. La distribución de los
   // vanos se propone sin logotipo hasta ver la fachada de la 48.
   puerta(-.012,F,2.313,vidrio)
   for(const n of [-4.381,4.301]){
    ventana(n,1.646,F,3.661,1.606)
    for(const y of [4.746,7.787])ventana(n,y,F,4.301,1.851,claro)
   }
   for(const y of [4.746,7.787])ventana(0,y,F,1.76,2.169)
   for(const n of [-1.622,1.622])b(n,4.48,F+.142,.313,9.093,.412,piedra)
   for(const y of [3.286,6.289])b(.005,y,F+.089,13.993,.121,.245,cal)
   for(const y of [1.634,4.632,7.747])for(const n of [-4.585,0,4.585])ventana(n,y,G,2.195)
   for(const s of [-1,1]){
    girar(s)
    for(const y of [4.681,7.763])for(const n of [-5.337,-1.681,1.836,5.36])ventana(n,y,7.134,1.721)
   }
   return
  case 93:
   puerta(-1.459,F,1.227)
   ventana(-4.772,1.571,F,2.641)
   garaje(3.242,F,4.987)
   for(const n of [-4.788,-.568,4.659])ventana(n,4.591,F,2.859,1.451,claro)
   ventana(-2.063,4.546,G,3.062)
   ventana(5.174,4.546,-4.669,2.281)
   break
 }
 for(const s of [-1,1]){
  girar(s)
  const f=s>0?planos[planos.length-1][1]:-planos[0][0]
  for(const n of [-2.311,2.151])ventana(n,4.624,f,2.176)
 }
}

// El tramo legible en la foto empieza a continuación del listonado
// blanco de la casa 2 y termina junto al pilar con globo. No se
// prolonga el cierre al resto del solar sin otra foto del número 77.
const l=8.816,r=16.641,V=17.866
function reja(d){
 d.orientar(X,Z,A)
 const p=(r-l)/4
 for(let i=0;i<4;i++){
  const u=l+p*(i+.5),y=alzado(u,V)
  d.caja(u,y+.086,V,p,.603,.185,0,blanco)
  d.caja(u,y+.405,V,p,.078,.224,0,piedra)
  d.caja(u,y+2.052,V,p,.091,.104,0,forja)
  d.caja(u,y+.587,V,p,.055,.094,0,forja)
  if(d.detalle){
   d.verja(u,y+1.244,V,p-.041,1.636,.046,0,forja)
   d.caja(u,y+1.982,V+.033,p,.054,.061,0,forja)
   d.caja(u,y+.144,V+.098,p,.265,.033,0,0xf4f1ea)
   d.caja(u,y+.36,V+.112,p,.025,.033,0,blanco)
  }
  else for(let k=1;k<5;k++)d.caja(u+p*(k/5-.5),y+1.249,V,.042,1.653,.048,0,forja)
 }
 for(let j=0;j<5;j++){
  const u=l+p*j,y=alzado(u,V)
  d.caja(u,y+1.209,V,.084,1.773,.109,0,forja)
  if(d.detalle)d.caja(u,y+2.127,V,.125,.068,.145,0,forja)
 }
 const y=alzado(r,V)
 d.caja(r,y+1.042,V,.246,2.353,.269,0,blanco)
 d.caja(r,y+2.257,V,.362,.11,.361,0,cal)
 d.esfera(r,y+2.494,V,.188,.188,.188,blanco)
 for(const [u,v,h] of [[9.938,15.863,5.948],[13.832,15.37,5.29],[11.349,19.728,4.963]]){
  const [x,z]=mundo(u,v)
  d.orientar(x,z,A)
  d.arbol(0,0,h,'palma')
 }
 d.orientar(X,Z,A)
 const t=alzado(11.394,19.762)
 d.caja(11.394,t+.02,19.762,4.666,.247,1.934,0,piedra)
 d.caja(11.394,t+.141,19.762,4.52,.08,1.782,0,0x597747)
 if(d.detalle)for(const s of [-1,1]){
  d.caja(11.394+s*2.251,t+.142,19.762,.109,.102,1.932,0,blanco)
  d.caja(11.394,t+.142,19.762+s*.894,4.498,.102,.114,0,blanco)
 }
}
function toma(vista,nombre,u,v,y,a,b,h,campo){
 const [x,z]=mundo(u,v),[m,n]=mundo(a,b)
 return {vista,nombre,origen:[X,Z],ojo:[x,y,z],rumbo:atan2(m-x,z-n),
  inclinacion:atan2(y-h,Math.hypot(x-m,z-n)),campo}
}
function lugar(id,n,dir,ids,u,v,m,k,perspectivas,alcance,fuente){
 const [x,z]=mundo(u,v),[a,b]=mundo(m,k)
 return {id:'villa-'+id,n,dir:'Carrera 48 '+dir,x,z,a:atan2(a-x,z-b),elevacion:ids[0]===9?.058:-.078,radio:142,
  fuente:fuente||'https://www.openstreetmap.org/way/7516300'+casas[ids[0]][0],
  alcance,perspectivas,ocultar:ids.map(j=>mundo(casas[j][1],casas[j][2])),
  dibujar(d){
   for(const i of ids)pieza(d,casas[i])
   if(ids.includes(0))reja(d)
   d.orientar()
  }
 }
}
const probable='Posición de las placas según el Distrito. Fachadas y accesos estimados.'
const [ox,oz]=mundo(1.534,24.132)
const valla=lugar('reja-48-77','Reja junto a las casas gemelas','cerca del #98-77',[0],
 14.245,20.796,13.585,17.865,[
  {vista:'vecina',nombre:'Desde la casa 2',ojo:[ox,1.3,oz],origen:[X,Z],rumbo:.285714-A,inclinacion:.121588,campo:89.278},
  toma('reja','Zócalo y farol',19.711,24.911,1.189,14.635,17.84,.626,54),
  toma('retiro','La casa de un piso',22.175,17.625,4.719,17.815,4.88,1.612,53)
 ],'La foto confirma un tramo de reja negra, zócalo blanco, palmas y un pilar junto a C2. Frente de la casa estimado.',
 'https://www.ciencuadras.com/inmueble/casa-en-venta-en-villa-santos-barranquilla-3162519')
valla.solidos=[[...mundo(l-.042,V-.125),...mundo(r+.123,V-.125),...mundo(r+.123,V+.125),...mundo(l-.042,V+.125)]]
valla.altosSolidos=[2.207]
valla.alto=2.207
export const villaDosAceras=[
 valla,
 lugar('retranqueo-48-93','Dos cuerpos con quiebre trasero','cerca del #98-93',[1,2],33.482,20.852,33.102,12.983,[
  toma('fondo','Dos entrantes al fondo',26.332,17.284,20.115,34.64,-2.541,2.648,54)
 ],probable),
 lugar('fondo-48-109','Casa y anexo de la 48','cerca del #98-109',[3,4],52.048,20.412,51.015,10.972,[
  toma('anexo','Cuerpo posterior bajo',41.782,14.957,18.213,50.227,-4.093,2.299,57)
 ],'Marcador de alojamiento en el anexo de fondo. '+probable),
 lugar('retiro-48-28','Frente bajo y casa posterior','cerca del #98-28',[5,6],-32.462,28.182,-31.734,37.334,[
  toma('patio','Abertura entre cubiertas',-41.982,34.015,14.128,-32.212,48.768,1.097,66)
 ],probable),
 lugar('escalon-48-44','Casa del entrante lateral','cerca del #98-44',[7],-16.974,28.635,-17.22,35.29,[
  toma('entrante','Ala retranqueada',-24.032,30.682,4.981,-21.343,39.97,1.264,56)
 ],'Un directorio sitúa aquí una casa de eventos. Otra sede publicada. Uso actual sin verificar. '+probable,
 'https://www.nexdu.com/co/barranquilla-atl/empresa/la-marsellesa-casa-de-eventos-272472'),
 lugar('dos-alas-48-60','Casa con dos alas','cerca del #98-60',[8],1.031,28.08,.79,37.839,[
  toma('alas','Escalonamiento de las dos alas',-9.22,28.177,12.354,.379,44,1.307,67)
 ],probable),
 lugar('frentes-48-78','Dos frentes de una planta','cerca del #98-78',[9,10],13.189,28.271,12.143,43.688,[
  toma('dos','Casas de un piso',14.661,32.526,5.206,18.798,42.346,.168,64)
 ],probable),
 lugar('oficina-48-94','Oficinas de la 48','cerca del #98-94',[11],33.608,28.147,33.297,40.113,[
  toma('oficina','Frente y costado',24.957,29.053,4.238,32.981,40.782,1.927,62)
 ],'Tres pisos registrados. Domicilio de empresas documentado. Sin rotulación y con vanos provisionales.',
 'https://gng.com.co/'),
 lugar('quiebre-48-110','Casa con recorte posterior','cerca del #98-110',[12],49.917,28.141,50.308,37.112,[
  toma('planta','Recorte en la parte posterior',60.098,30.885,21.63,49.896,43.018,1.582,56)
 ],probable)
]
