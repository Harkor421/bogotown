// Carrera 48, Villa Santos. Catastro distrital (CC BY-SA 4.0), geometrías
// adaptadas del levantamiento carrera48. Nombres e identificadores OSM.
// Ver source/barranquilla/norte/villa47.md y, para el balcón de Maxxis,
// source/barranquilla/norte/villaVecinos.md.
import {terraza48} from './villaCubiertas48.js'
import {cota} from './terreno.js'
const {sin,cos,atan2,min,max}=Math
const H=28.08,arena=0xdbcab3,miel=0xc48055,rojo=0xad593f,marfil=0xf2ebdc,
 marco=0xbbc2bb,metal=0x414843,vidrio=0x516978,oscuro=0x293e4b,piedra=0xcdbca4

// El borde que da a la carrera define +Z, incluso al otro lado de la vía.
function planta(planta310,placa105,p){
 const a=atan2(p[1]-p[3],p[2]-p[0]),c=cos(a),s=sin(a),u=[],v=[]
 for(let i=0;i<p.length;i+=2){
  u.push(p[i]*c-p[i+1]*s)
  v.push(p[i]*s+p[i+1]*c)
 }
 const w=max(...u)-min(...u),d=max(...v)-min(...v)
 const U=min(...u)+w/2,V=min(...v)+d/2
 return {planta310,placa105,x:U*c+V*s,z:V*c-U*s,w,d,a,frente:0,huella:Float32Array.from(p)}
}
const lan=planta(201333,432626,[-3747.103,-1027.558,-3732.054,-1020.811,-3722.065,-1043.077,-3737.125,-1049.825])
const zak=planta(24826,432622,[-3865.396,-1035.633,-3847.397,-1035.401,-3847.703,-1055.4,-3861.702,-1055.19,-3861.484,-1040.688,-3865.484,-1040.633])
const maxx=planta(199844,430618,[-3618.602,-943.668,-3622.176,-945.471,-3622.307,-945.205,-3625.433,-946.787,-3628.93,-939.874,-3629.203,-940.017,-3631.913,-934.664,-3631.651,-934.531,-3635.148,-927.617,-3632.034,-926.036,-3632.165,-925.759,-3628.602,-923.956,-3628.46,-924.222,-3625.334,-922.64,-3621.837,-929.553,-3621.564,-929.42,-3618.854,-934.774,-3619.127,-934.907,-3615.619,-941.82,-3618.744,-943.402])
const torres=new Map([[751892510,lan],[751884087,zak],[751570670,maxx]])
const casas=[
 planta(23847,451535,[-3602.165,-932.606,-3607.138,-934.962,-3607.499,-934.276,-3608.012,-934.531,-3608.438,-933.624,-3614.602,-920.273,-3608.919,-917.551,-3602.908,-930.969]),
 planta(23847,451535,[-3607.684,-935.25,-3612.646,-937.628,-3613.05,-936.942,-3613.498,-937.152,-3620.285,-922.994,-3614.602,-920.273,-3608.438,-933.624,-3608.012,-934.531])
]
export function ajustarVilla47(lista,lejos,silueta){
 let sustituido=false
 for(const b of lista){
  const q=torres.get(b.osm)
  if(!q)continue
  const {huella,...base}=q
  Object.assign(b,base,{pisos:9,h:H,tipo:'torre'})
  if(!silueta)b.huella=huella
  if(q===maxx)sustituido=true
 }
 // El contorno anterior de Maxxis llega hasta el predio del #99-107.
 if(!sustituido||lejos||lista.some(b=>b.catastro===23847))return
 for(const [i,{huella,...base}] of casas.entries()){
  const b={...base,catastro:23847,pieza:i+1,pisos:2,tipo:'casa',h:6.24,semilla:23847+i}
  if(!silueta)b.huella=huella
  lista.push(b)
 }
}

function herramientas(d,{x,z,a}){
 d.orientar(x,z,a)
 const C=cos(a),S=sin(a),base=cota(x,z)
 const piso=(u,v)=>cota(x+u*C+v*S,z-u*S+v*C)-base
 const b=(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
 function vano(x,y,z,w,h,n=2,t=vidrio){
  b(x,y,z,w,h,.09,t)
  if(!d.detalle)return
  for(let j=1;j<n;j++)b(x+w*(j/n-.5),y,z+.064,.05,h,.05,marco)
  b(x,y-h/2,z+.03,w+.11,.059,.18,piedra)
  b(x,y+h/2,z+.022,w+.05,.048,.09,metal)
 }
 function placa(x,y,z,w,id,t){
  d.panel(x,y,z,0,w,w*.145,'c48-'+id,g=>{
   g.fillStyle=t;g.textAlign='center';g.textBaseline='middle'
   g.font='600 99px system-ui';g.fillText(id,512,64,986)
  })
 }
 function jardin(x,z,w,c){
  const y=piso(x,z)+.61
  b(x,y-.72,z,w,1.44,.82,c)
  b(x,y+.012,z,w+.06,.094,.89,piedra)
  for(let i=.39;i<w;i+=.81){
   const u=x+i-w/2
   d.esfera(u,y+.15,z,.38,.27,.33,0x4a6629)
   if(!d.detalle)continue
   for(let j=0;j<9;j++){
    const a=j*2.4
    d.viga(u,y,z,u+.32*sin(a),y+.56+.126*sin(j),z+.35*cos(a),.049,j%2?0x628137:0x385a20)
   }
  }
 }
 function escalera(x,z,w,y,n){
  const altura=(y-piso(x,z+n*.32))/n
  for(let j=0;j<n;j++){
   const t=y-j*altura,l=z+.32*j
   b(x,t-.78,l+.16,w,1.56,.319,piedra)
   if(d.detalle)b(x,t-.012,l+.308,w+.02,.045,.063,marfil)
  }
 }
 return {b,piso,vano,placa,jardin,escalera}
}

// Foto de Piazza Inmobiliaria. El ala del costado izquierdo solo se
// prolonga cinco metros y deja libre la escotadura de la planta en L.
// Ventanas y paños detrás de las casas de la 49C. La columna
// izquierda cambia de ventanas pequeñas a ventanales corridos.
function fondoZaky(d,b){
 const beige=0xe2ca95,arcilla=0xcf9d78,vidrioClaro=0x72868b
 b(1.745,16.094,-9.792,13.718,24.072,.174,arcilla)
 b(2.212,16.074,-9.944,3.541,24.008,.213,beige)
 for(let j=0;j<8;j++){
  const alto=j>2
  d.planta('zaky-posterior-'+(alto?'alto':'bajo'),0,4.08+j*3,-9.785,0,1,c=>{
   function vano(x,y,z,w,h,n,t){
    c(x,y,z,w,h,.077,t)
    if(!d.detalle||n<2)return
    for(let i=1;i<n;i++)c(x+w*(i/n-.5),y,z-.048,.047,h,.052,marco)
    c(x,y-h*.5,z-.063,w+.028,.049,.14,marco)
   }
   if(alto){
    vano(5.959,1.53,-.122,3.421,1.247,3,vidrioClaro)
    vano(1.858,1.712,-.304,.926,.386,1,metal)
   }else{
    vano(4.811,1.841,-.124,.683,.431,1,metal)
    vano(6.722,1.566,-.127,.965,1.387,2,vidrio)
    vano(2.631,1.559,-.312,2.596,1.457,3,oscuro)
   }
   for(const x of [-.481,-2.358]){
    vano(x,1.612,-.128,1.036,1.866,2,vidrio)
    c(x,.739,-.181,1.063,.352,.128,oscuro)
   }
   c(-4.378,.064,-.604,1.461,.208,1.118,arcilla)
   c(-4.279,1.421,-.137,1.268,2.678,.148,vidrio)
   c(-4.394,.516,-1.117,1.424,.806,.17,arcilla)
   if(d.detalle)c(-4.39,.976,-1.112,1.43,.045,.066,metal)
  })
 }
}

// La foto de la 48 encuadra el testero, el voladizo y el descansillo.
// Ajuste oblicuo y límites en villaZaky.md. H sigue atado a la silueta.
function vistaZaky(vista,nombre,u,y,v,a,inclinacion,campo,encuadre){
 const {x,z}=zak,C=cos(zak.a),S=sin(zak.a)
 return {vista,nombre,origen:[x,z],ojo:[x+C*u+S*v,y,z-S*u+C*v],rumbo:a-zak.a,inclinacion,campo,encuadre}
}
function zaky(d){
 const {b,vano,placa,escalera,piso}=herramientas(d,zak)
 const ocre=0xe6c78d,oro=0xe0bb54,arcilla=0xd08d56,h=5.225,fila=(H-h)/8
 // Del lado izquierdo el vuelo es de 3,50 m. Las dos ventanas
 // pequeñas del testero quedan retrasadas unos 70 cm del canto.
 b(1.76,H/2-1,-.68,13.75,H+2,18.15,miel)
 b(-6.9725,(H+h)*.5,6.61,3.875,H-h,3.4,arcilla)
 b(0,(H+h)*.5,8.46,9.8,H-h,.24,ocre)
 b(.0395,(H+h)*.5,9.21,1.429,H-h,1.58,ocre)
 for(const s of [-1,1]){
  b(6.434*s,(H+h)*.5,9.15,4.952,H-h,1.70,arcilla)
  for(let i=0;i<8;i++){
   const y=h+i*fila
   vano(s*5.5725,y+1.997,10.026,2.053,1.503,2,i%3?vidrio:oscuro)
   const u=s>0?2.354:-2.317,w=s>0?3.202:3.286
   vano(u,y+1.237,8.632,w-.08,2.286,3,oscuro)
   b(u,y+.075,9.235,w+.02,.15,1.53,marfil)
   b(u,y+.533,9.893,w+.014,.828,.207,ocre)
   b(u,y+1.009,9.887,w+.027,.093,.23,piedra)
   b(u,y+fila-.329,9.918,w+.007,.357,.161,ocre)
   if(d.detalle){
    b(u,y+1.197,9.89,w,.039,.04,metal)
    for(const k of [-1,0,1])b(u+k*(w*.5-.05),y+1.11,9.89,.026,.17,.032,metal)
    b(s*5.5725,y+1.744,10.093,2.054,.045,.056,marco)
    b(s*5.5725,y+1.199,10.075,2.131,.075,.17,arcilla)
    const lateral=s*8.922
    b(lateral,y+2.578,9.022,.081,.38,.567,oscuro)
    b(s*8.969,y+2.578,9.022,.047,.39,.041,marco)
    for(let k=0;k<3;k++)b(s===1?8.66:-5.15,y+1.62,2.33-k*4.76,.089,1.45,1.76,vidrio)
    vano(s*.314+.043,y+1.117,10.014,.434,.89,1,oscuro)
   }
  }
 }
 fondoZaky(d,b)
 // El descansillo recorre la puerta y vuelve al muro junto a la caseta.
 const base=1.94,izq=-4.945,inicio=-.455,fin=1.907,borde=11.058
 const w=fin-izq
 d.cieloRaso(0,h-.035,8.26,17.815,.068,3.465,0xf4e7cc)
 b(-.971,2.915,8.29,13.918,4.53,1.181,miel)
 b(-.43,4.689,9.144,10.213,.977,.59,0x57372a)
 b(-2.656,3.09,8.997,3.105,2.31,.225,0x7a4329)
 vano(-2.669,2.994,9.144,2.075,2.10,2,oscuro)
 vano(1.58,3.014,9.192,3.464,1.879,3,oscuro)
 for(const x of [-4.693,-.672,3.918])b(x,3.139,9.283,.521,2.534,.781,miel)
 b(-1.519,1.81,9.985,w,.26,2.146,marfil)
 d.caja(-2.777,.465,10.121,4.593,2.413,1.782,0,0xc2ac8d,'lajas')
 placa(-2.693,1.018,11.032,2.813,'Z A K Y','#4e402d')
 escalera((inicio+fin)/2,borde,fin-inicio,base,7)
 b(-6.63,1.579,8.906,3.816,4.749,1.219,arcilla)
 vano(-7.185,3.308,9.563,1.926,1.794,2,oscuro)
 b(-7.185,4.483,9.622,2.067,.479,.231,0x57372a)
 b(-6.62,1.079,9.565,2.554,.571,.089,0x492c23)
 for(const x of [-8.454,-5.961])b(x,2.582,9.447,.348,5.214,.358,arcilla)
 b(-7.059,.003,11.178,3.781,1.207,1.236,arcilla)
 b(-7.059,.617,11.178,3.812,.053,1.266,0xe1ae79)
 for(const [i,x] of [-8.379,-7.076,-5.806].entries()){
  d.mata(x,.628,11.203,i===1?.915:.796,i*2.31,i===1?0x5c842d:0x678431)
  d.racimo(x,.662,11.205,.793,i*.69,0x3b5a1f)
 }
 // Persianas de acceso y barandal de la rampa lateral.
 b(6.906,2.448,8.65,3.96,5.414,.435,marfil)
 b(6.884,2.59,8.90,3.704,3.596,.128,metal)
 b(5.301,.563,10.092,6.036,1.527,1.958,miel)
 for(let i=0;i<6;i++)d.mata(2.79+i,1.29,10.16,.56+.12*sin(i),i*1.6,0x61843d)
 if(d.detalle){
  for(let i=0;i<14;i++)b(6.89,.958+i*.261,9.02,3.678,.081,.135,marco)
  for(let i=0;i<3;i++)for(let j=0;j<11;j++){
   b(-7.769+j*.229+.082*(i%2),.895+i*.164,9.641,.185,.112,.102,0x241515)
   b(-7.769+j*.229+.082*(i%2),.842+i*.164,9.671,.19,.024,.081,miel)
  }
  for(let j=0;j<6;j++){
   const y=2.037+.157*j
   b((izq+inicio)*.5,y,borde,inicio-izq,.031,.031,marco)
   b(izq,y,10.043,.031,.031,2.03,marco)
  }
  for(let k=0;k<=4;k++)b(izq+(inicio-izq)*k/4,2.377,borde,.052,.901,.05,marco)
  b(izq,2.377,9.981,.049,.899,.049,marco)
  for(const x of [inicio,fin]){
   const finR=piso(x,borde+2.24)
   d.viga(x,2.821,borde,x,finR+.887,borde+2.24,.037,marco)
   b(x,finR+.449,borde+2.24,.045,.91,.045,marco)
  }
  for(const x of [-8.11,-4.56,.127,4.64]){
   b(x,5.116,9.069,.233,.099,.198,0x574835)
   b(x,5.055,9.076,.162,.03,.13,0xffedb7)
  }
  for(let i=0;i<19;i++)d.mata(-8.93+.199*i,piso(-8.93+.199*i,12.091),12.091,.488+.059*sin(i),i,0x623128)
 }
 // Piscina y mampara amarilla visibles en la galería de la azotea.
 b(1.76,H+.074,-.68,13.83,.16,18.22,piedra)
 b(0,H+.089,7.53,17.94,.18,5.05,piedra)
 b(4.82,H+1.36,-5.68,5.92,2.59,6.86,oro)
 b(4.82,H+2.73,-5.68,6.48,.2,7.14,marfil)
 b(-1.86,H+.31,1.88,5.38,.44,8.47,marfil)
 b(-1.86,H+.547,1.88,4.85,.05,7.97,0x459399)
 d.losa(-1.86,H+.584,1.88,4.85,7.97,(g,w,h)=>{
  const fondo=g.createLinearGradient(0,0,w,h)
  fondo.addColorStop(0,'#1c7b86')
  fondo.addColorStop(.71,'#56b6bd')
  fondo.addColorStop(1,'#8ad5cd')
  g.fillStyle=fondo
  g.fillRect(0,0,w,h)
  g.fillStyle='rgba(225,255,254,.21)'
  for(let i=0;i<=41;i++)g.fillRect(w*i/41,0,2.3,h)
  for(let j=0;j<=67;j++)g.fillRect(0,h*j/67,w,.86)
  g.strokeStyle='rgba(21,75,90,.38)'
  g.lineWidth=3
  g.strokeRect(12,4,w-24,h-8)
 },true)
 for(const s of [-1,1]){
  b(-1.86+2.564*s,H+.556,1.88,.262,.068,8.47,marfil)
  b(-1.86,H+.556,1.88+4.111*s,4.872,.068,.24,marfil)
 }
 for(let j=0;j<3;j++){
  b(-1.865,H+.257+.106*j,6.906-j*.299,2.44,.186,.314,0xf4e3bf)
 }
 b(4.801,H+1.326,-2.189,5.389,2.251,.127,oscuro)
 if(d.detalle){
  for(let j=0;j<=4;j++)b(2.11+1.348*j,H+1.334,-2.092,.062,2.264,.084,marco)
  for(let j=0;j<8;j++)b(4.432,H+.177,-1.985+j*1.453,7.873,.016,.013,0x93816d)
 }
 b(0,H+.395,9.84,17.83,.48,.22,oro)
 b(0,H+.994,9.84,17.83,.75,.09,0x8cadb7)
 for(let i=-4;i<=4;i++)b(i*2.2,H+.95,9.84,.091,.92,.14,marfil)
 for(const x of [-5.02,8.53])b(x,H+.62,-2.21,.21,1.05,14.67,oro)
}

// Placas y alturas contrastadas, alzados estimados. Los dos predios tienen
// distinta proporción y escalonamiento, además de sentidos de frente opuestos.
function maxxis(d){
 const {b,vano,piso,escalera,jardin}=herramientas(d,maxx)
 // Tres bandas de ventanas en el testero y paso abierto bajo la losa.
 // Los apoyos quedan metidos respecto al ladrillo. La losa compensa
 // el desnivel transversal del terreno sin tapar las ruedas.
 const forjado=3.83,base=.753
 b(0,(H+forjado)/2,0,3.99,H-forjado,22.1,rojo)
 b(-3.73,(H+forjado)/2,-.37,3.504,H-forjado,20.76,rojo)
 b(-5.633,(H+forjado)/2,0,.345,H-forjado,6,rojo)
 b(3.013,(H+forjado)/2,-.37,2.054,H-forjado,20.76,rojo)
 for(const [u,v,f] of [[5.49,-9.09,3.32],[5.49,-3.556,2.277],[5.805,-2.49,1.036],
  [5.805,2.526,.953],[5.49,3.803,1.754],[5.49,8.89,2.24]]){
  b((u+4)*.5,(H+forjado)*.5,v,u-4,H-forjado,f,rojo)
 }
 b(0,-.083,-.03,11.568,2*base+.166,22.145,0x787778)
 b(0,3.937,-.22,10.98,.215,21.031,rojo)
 b(0,3.94,.015,11.61,.207,5.966,rojo)
 b(0,2.118,5.824,4.163,3.445,10.736,0x7b6154)
 for(const x of [-4.244,0,4.244])for(const z of [-9.228,-3.762,1.67,7.615]){
  b(x,2.299,z,.428,3.137,.529,0xd5cec0)
  b(x,3.764,z,.591,.192,.709,0xbeb7ad)
  b(x,.928,z,.447,.36,.557,0x62564c)
 }
 if(d.detalle){
  for(const x of [-3.769,-1.31,1.31,3.769])b(x,base+.006,-6.431,.091,.013,4.82,0xddd9cc)
  d.estacionado(-2.613,-6.401,0,0x394557,base,true)
  d.estacionado(2.663,-6.196,Math.PI,0x25262b,base)
  d.estacionado(3.53,-.89,0,0xc5c1bb,base,true,.94)
 }
 b(0,H+.26,0,3.99,.53,22.1,rojo)
 b(0,H+.94,-.14,4.25,2.07,4.89,rojo)
 b(0,H+2.04,-.14,4.68,.17,5.12,arena)
 for(const s of [-1,1]){
  b(5.26*s,(H+forjado)/2,10.22,.49,H-forjado,1.1,rojo)
  b(3.51*s,H+.33,10.6,3.04,.68,.24,rojo)
  for(let i=0;i<8;i++){
   const y=4.08+3*i
   vano(s*.85,y+1.66,11.087,1.26,1.43,2,i%3?oscuro:vidrio)
   vano(s*3.47,y+1.22,10.041,2.68,2.26,3,i%2?vidrio:oscuro)
   b(s*3.51,y+.025,10.39,3.11,.21,.79,piedra)
   b(s*3.51,y+.502,10.672,3.11,.79,.221,rojo)
   b(s*3.51,y+.98,10.672,3.11,.098,.114,metal)
   if(s<0)for(const k of [-1,1]){
    b(-5.505,y+1.61,6.218*k,.088,1.47,2.23,vidrio)
    if(d.detalle){
     b(-5.56,y+1.61,6.218*k,.067,1.51,.047,marco)
     b(-5.53,y+.876,6.218*k,.16,.072,2.34,piedra)
     b(-5.84,y+1.68,k*1.63,.116,.77,.93,oscuro)
    }
   }
   if(d.detalle)b(s*3.51,y+.855,10.68,3.12,.084,.29,arena)
  }
 }
 // Al fondo se ven ocho bandas. En las de abajo, los dos huecos
 // contiguos tienen las barandas horizontales más claras.
 for(let i=0;i<8;i++){
  const y=4.08+i*3
  for(const [x,z,w] of [[-3.558,-10.801,1.759],[-.081,-11.098,1.729],[3.581,-10.801,1.899]]){
   const yy=y+1.594,t=i===1&&x>0?oscuro:(i+(x<0?1:0))%4===0?0x799099:0x6e8088
   b(x,yy,z,w+.062,1.316,.084,0x784932)
   b(x,yy,z-.048,w,1.243,.052,t)
   if(!d.detalle)continue
   b(x,yy-.641,z-.067,w+.087,.051,.108,0xb98466)
   b(x,yy+.625,z-.063,w+.035,.044,.084,metal)
   for(let k=-1;k<=1;k++)b(x+k*w*.487,yy,z-.087,.042,1.238,.049,marco)
  }
  // Las jambas tienen fondo real. La abertura central de la planta
  // catastral avanza unos 30 cm respecto a las dos laterales.
  for(const [z,w,x] of [[-5.998,2.728,5.49],[-1.10,1.78,5.805],[1.152,1.856,5.805],[6.218,3.125,5.49]]){
   const mitad=Math.abs(z)<2
   const x0=4.018,a=x-x0,m=(a*.5+x0)
   b(m,y+2.737,z,a,.535,w+.059,rojo)
   b(m,y+.044,z,a,.126,w+.042,0xbe8665)
   if(mitad&&z<0)b(m,y+1.466,0,a,2.985,.46,rojo)
   if(z<0&&!mitad)b(m,y+1.43,-7.342,a,2.859,.275,rojo)
   b(x0+.046,y+1.256,z,.072,2.425,w,i%3?0x536976:0x3b4d57)
   b(x-.093,y+.591,z,.051,.957,w-.039,i===0?0x73685f:0x758c91)
   b(x-.084,y+1.091,z,.084,.067,w,metal)
   if(!d.detalle)continue
   for(let j=0;j<4;j++)b(x0+.132,y+1.273,z+(j/3-.5)*(w-.08),.064,2.378,.058,marco)
   for(const v of [.123,2.424])b(x0+.126,y+v,z,.063,.071,w,marco)
   for(const u of [-.481,.481])b(x-.064,y+.58,z+u*w,.053,1.034,.056,metal)
   b(x-.127,y+.158,z,.197,.103,w-.028,piedra)
   if(i<2)for(let j=0;j<4;j++)b(x-.041,y+.323+j*.186,z,.051,.052,w-.043,marco)
  }
  for(const z of [-7.912,-3.564,3.726,8.42]){
   b(5.509,y+1.984,z,.066,.386,1.024,oscuro)
   if(d.detalle)b(5.552,y+1.772,z,.109,.048,1.082,0xb97455)
  }
 }
 const y=piso(1,11)+.43
 b(0,2.379,11.134,3.41,3.34,.249,metal)
 vano(0,y+1.39,11.281,2.41,2.71,2,oscuro)
 b(0,y+3.09,11.72,5.24,.39,1.96,piedra)
 b(0,y+3.184,12.59,4.03,.61,.29,metal)
 for(const s of [-1,1]){
  b(s*2.34,y+1.25,12.348,.29,3.39,.4,rojo)
  b(s*3.55,1.37,10.18,3.06,3.64,.29,metal)
  if(d.detalle)for(let i=0;i<13;i++)b(s*3.55,.04+.239*i,10.36,3.04,.136,.076,0x766e61)
  jardin(s*2.32,13.14,1.26,rojo)
 }
 b(0,y-.69,11.93,3.25,1.38,1.73,piedra)
 escalera(0,12.81,2.83,y,3)
 d.adoquin(0,15.03,10.93,6.23,0xb98469)
}

// En el extremo derecho de la fachada se reconocen la escalera clara,
// el retorno de vidrio del segundo nivel y el frente de ladrillo que
// aparece en la foto del Boreal. El resto del alzado sigue estimado.
// En el lateral hacia el 100-102 hay dos barandas distintas. Los
// vanos angostos quedan entre ellas, con uno solo de baño por nivel.
function costadoLanzerotti(d,b){
 const pared=0xbd6d51,aluminio=0xd4d2c8
 b(-8.212,13.544,-.534,.094,29.104,23.083,pared)
 b(-8.264,14.112,10.772,.193,27.874,.418,pared)
 b(-8.286,14.087,4.641,.191,27.859,.261,0xac624b)
 b(-8.269,14.112,2.091,.154,27.891,.154,rojo)
 // Las dos fotos cubren el nivel bajo y parte del siguiente.
 // La repetición superior y el último tramo del fondo se infieren.
 for(let i=0;i<8;i++){
  const y=4.08+3*i
  d.planta('lanzerotti-costado-48',-8.263,y,0,-Math.PI/2,1,c=>{
   c(3.201,1.994,.036,.728,.322,.088,oscuro)
   c(5.67,1.205,.05,.788,2.249,.106,rojo)
   c(5.64,1.138,.112,.641,1.929,.033,0x513c36)
   c(5.632,.751,.144,.638,.23,.037,0x312d2e)
   c(8.242,1.344,.051,1.814,1.835,.104,metal)
   c(8.152,1.315,.109,1.597,1.667,.036,0x808581)
   c(8.513,.23,.079,2.517,.55,.169,pared)
   if(!d.detalle)c(8.536,.91,.214,2.424,.526,.057,aluminio)
   c(8.543,2.824,.231,2.568,.123,.496,marfil)
   c(-.584,1.422,.053,2.216,1.643,.093,vidrio)
   c(-.591,.031,.519,3.533,.198,1.12,marfil)
   c(-.593,.251,1.012,3.496,.401,.183,pared)
   c(-.572,1.042,1.026,3.512,.047,.046,marco)
   c(-.586,1.971,.123,2.104,.047,.048,marco)
   for(const z of [-5.347,-9.187])c(z,1.497,.035,1.965,1.361,.113,vidrio)
   if(!d.detalle)return
   c(3.202,1.992,.089,.042,.335,.035,aluminio)
   c(5.633,.761,.151,.599,.047,.045,marfil)
   c(8.103,1.355,.137,.046,1.77,.061,marfil)
   for(let k=0;k<5;k++)c(8.537,.704+.105*k,.251,2.4,.04,.046,0xa7a79e)
   for(const z of [7.341,8.277,9.738])c(z,.914,.255,.038,.624,.046,marco)
   for(const z of [-2.263,-.568,1.073])c(z,.686,1.029,.038,.714,.043,aluminio)
   for(const z of [-1.102,-.065])c(z,1.341,.114,.042,1.475,.041,marfil)
   for(let j=0;j<8;j++)c(-.576+j*.193,.231,1.108,.009,.342,.014,0x985743)
  })
  if(i>0)b(-8.817,y-.013,-.586,1.147,.113,3.578,0xd1bfa9)
  if(d.detalle&&i%3===1)for(let j=0;j<3;j++)
   d.mata(-9.018,y+.218,-1.46+.764*j,.475+.28*(j%2),j,0x59632b)
 }
 // Zócalo oscuro y ventanilla en el testero que da al garaje.
 b(-8.721,2.104,10.434,1.025,4.212,1.082,pared)
 b(-9.248,2.994,10.429,.085,.679,.841,0x44574f)
 b(-8.269,2.294,8.084,.091,1.647,1.323,vidrio)
 b(-8.289,3.247,3.208,.087,.311,.713,oscuro)
}
// Techo de ladrillo y costados que se recortan detrás del Boreal
// desde Sunset 100. La fila de servicio inferior sigue estimada.
function lateralLan(d,b){
 const teja=0xb66749,profundo=0x4c4040,claro=0xbe7955
 b(8.226,14.278,-.594,.154,29.002,23.264,teja)
 b(.036,14.092,-12.164,16.517,28.944,.218,0xb87052)
 b(.029,28.194,-12.317,16.546,.21,.286,0x95543f)
 b(8.297,28.273,-.527,.236,.289,23.542,0xa5614b)
 b(8.339,25.721,-11.397,.127,5.573,.716,0xad6049)
 for(let j=0;j<8;j++){
  const y=4.089+3*j
  const alto=j>=6
  d.planta('lanzerotti-hacia-boreal-'+(alto?j:j%2),8.287,y,0,Math.PI*.5,1,c=>{
   const paños=alto?[[j===7?-5.229:-4.212,2.683],[.911,3.404],[4.638,3.612],[8.718,1.423]]:
    [[-7.731,3.482],[-3.978,2.212],[.081,3.627],[4.074,4.144],[8.562,1.506]]
   for(const [x,w] of paños){
    const t=j%2?profundo:0x554949
    c(x,1.582,.082,w+.219,1.437,.148,0x945540)
    c(x,1.582,.165,w,1.294,.086,t)
    if(!d.detalle)continue
    if(w>2.5)c(x,1.556,.214,.062,1.302,.088,0x795849)
    c(x,.929,.25,w+.14,.087,.224,0x974f34)
   }
   if(!alto){
    c(.694,.242,.337,10.228,.221,.767,claro)
    c(.618,.615,.601,10.164,.684,.233,teja)
    c(-1.904,1.548,.277,.296,2.93,.467,teja)
    c(.676,1.201,.617,10.137,.067,.088,0x68635f)
   }
   if(d.detalle)for(let k=1;k<18;k++){
    c(10.741,.166*k,.114,1.326,.011,.026,0x914631)
    c(-9.786,.166*k,.115,1.389,.011,.026,0x914631)
   }
  })
  d.planta('lanzerotti-trasera-'+(alto?'sobre':'bajo'),0,y,-12.26,Math.PI,1,c=>{
   for(const [x,w,h] of [[-5.712,1.274,.887],[-3.231,1.155,1.019],[-.422,1.127,1.145],[2.054,1.336,.977],[5.166,1.449,1.307]]){
    c(x,1.612,.117,w,h,.139,alto?0x655149:0x64544b)
    if(d.detalle){
     c(x,1.608,.207,.055,h,.043,0x87604f)
     c(x,1.586-.5*h,.181,w+.092,.083,.127,claro)
    }
   }
  })
 }
 b(8.306,28.38,-.711,.19,.481,23.164,teja)
 b(.231,27.847,-11.977,16.357,1.36,.716,teja)
 b(1.323,29.074,3.493,6.643,2.262,6.208,teja)
 b(1.416,30.172,3.476,6.859,.188,6.352,claro)
 b(1.718,31.423,4.232,2.236,2.522,2.092,0xa15b41)
 b(1.718,32.731,4.232,2.436,.118,2.211,claro)
 b(2.529,29.582,-3.289,3.96,.235,6.937,0xc9c5b7)
 for(const u of [.729,4.329])for(const v of [-6.331,-.194])b(u,28.88,v,.256,1.418,.243,claro)
}

function lanzerotti(d){
 const {b,vano,placa,piso,jardin,escalera}=herramientas(d,lan)
 const beige=0xb49b7c,arcilla=0xbc7344,piedraClara=0xe9ddc3
 b(0,H/2-1,-.64,16.42,H+2,23.03,arena)
 b(0,H/2-1,11.42,3.88,H+2,1.54,beige)
 b(0,H+.112,-.06,16.62,.24,24.38,0x9c765f)
 b(-2.47,H+1.13,-3.29,6.11,2.1,6.43,0xb77052)
 b(-2.47,H+2.27,-3.29,6.51,.19,6.89,0xbd7951)
 for(const s of [-1,1]){
  b(s*6.91,15.94,11.41,2.62,24.26,1.56,s>0?arcilla:arena)
  b(s*3.78,H+.43,12.09,3.79,.89,.21,marfil)
  for(let i=0;i<8;i++){
   const y=4.08+i*3
   if(s>0&&i<2){
    // Paño sobre el rellano, con el vidrio de la derecha doblando
    // la esquina y carpintería de aluminio en tres luces.
    b(6.426,y+1.478,12.22,3.633,2.985,.158,arcilla)
    b(6.346,y+1.345,12.362,3.714,1.964,.08,0x615248)
    d.cristalClaro(6.346,y+1.345,12.421,3.723,1.954,.068,0x867865)
    b(8.266,y+1.345,11.626,.087,1.956,1.511,0x605546)
    for(const t of [.335,1.018,2.369])b(6.362,y+t,12.461,3.845,.064,.062,piedraClara)
    for(const u of [4.47,6.357,8.227])b(u,y+1.345,12.459,.057,2.069,.062,piedraClara)
    if(i===1)b(6.337,y+1.024,12.486,3.778,1.197,.04,0xc5c5b8)
   }else vano(s*6.89,y+1.56,12.211,1.83,1.64,2,i%3===1?oscuro:vidrio)
   vano(s*3.791,y+1.22,10.904,3.39,2.31,3,oscuro)
   const w=s>0&&i<2?2.449:3.66,u=s>0&&i<2?3.164:s*3.77
   b(u,y+.034,11.58,w,.219,1.62,marfil)
   b(u,y+.619,12.257,w,.923,.092,0x547480)
   b(u,y+1.105,12.265,w+.05,.058,.097,marco)
   if(d.detalle)for(let k=0;k<4;k++){
    b(u+w*(k/3-.5)*.934,y+.619,12.32,.053,.946,.069,marco)
   }
  }
 }
 for(let i=0;i<8;i++)vano(0,5.69+3*i,12.222,2.85,1.82,3,i%2?vidrio:oscuro)
 costadoLanzerotti(d,b)
 lateralLan(d,b)
 const y=piso(0,12)+.49
 vano(0,y+1.29,12.218,2.96,2.52,3,oscuro)
 b(0,y+2.964,12.84,6.57,.664,2.01,marfil)
 placa(0,y+2.959,13.854,4.36,'LANZEROTTI','#494239')
 b(0,y-.78,13.08,5.11,1.56,1.81,piedra)
 escalera(0,14,3.86,y,3)
 for(const s of [-1,1]){
  if(s===1){
   const pisoAlto=1.806
   b(5.352,1.564,11.467,5.726,4.974,1.193,arcilla)
   if(d.detalle)d.planta('lanzerotti-ladrillo',5.36,pisoAlto,12.073,0,5.709,c=>{
    for(let i=1;i<20;i++)c(0,.099*i,0,1,.01,.013,0xa1643d)
   })
   b(5.384,3.904,12.173,5.757,.222,.773,piedraClara)
   b(7.699,1.849,12.26,.867,4.014,.426,arcilla)
   vano(3.513,pisoAlto+1.013,12.112,1.594,2.103,2,oscuro)
   b(5.439,pisoAlto-.69,12.691,5.576,1.38,1.259,piedraClara)
   escalera(4.811,13.289,4.214,pisoAlto,9)
   b(4.903,3.049,12.109,.456,.138,.041,0x876454)
   b(4.758,2.727,12.106,.253,.155,.04,0x5a7e95)
   if(d.detalle){
    for(let j=0;j<8;j++)d.adoquin(7.636,13.543+j*.334,1.082,.32,0xe0d4bf)
    d.mata(7.591,piso(7.591,14.666),14.666,1.266,1.164,0x537b35)
   }
   d.arbol(7.547,15.183,4.387,'palma')
   continue
  }
  b(s*2.578,1.46,13.43,.32,3.75,.411,beige)
  vano(s*3.91,y+1.31,10.902,3.25,2.41,3,vidrio)
  b(s*6.81,1.56,10.97,2.559,3.02,.221,metal)
  if(d.detalle)for(let j=0;j<13;j++)b(s*(5.591+j*.204),1.68,11.109,.063,2.73,.076,0x93603f)
  jardin(s*3.9,13.91,2.42,beige)
 }
}

// Dos viviendas que comparten medianera y conservan sus cotas individuales.
function pareadas(d){
 for(const [i,q] of casas.entries()){
  const {b,piso,placa,vano,jardin,escalera}=herramientas(d,q)
  const s=i?-1:1,t=i?0xe6c49f:0xece0cd,madera=0x81492c
  b(-.09,2.17,-.782,5.96,8.14,14.79,t)
  // Un único muro entre las casas. Los ejes hacia la calle difieren
  // ligeramente y los dos niveles de cubierta tienen cotas distintas.
  if(i===0)d.caja(3.042,2.041,-.368,.439,8.097,15.714,.00948,arena)
  for(const lado of [-1,1])b(lado*2.638-.12,1.178,7.355,.239,3.978,1.646,t)
  b(-.12,3.25,7.011,5.454,.22,2.41,marfil)
  b(-.12,6.19,7.011,5.67,.18,2.84,marfil)
  b(s*1.23-.12,4.67,7.296,2.97,2.821,1.77,t)
  vano(s*1.23-.12,4.829,8.222,2.08,1.399,3)
  vano(-s*1.19-.12,4.47,6.653,2.04,2.13,2,oscuro)
  b(-s*1.19-.12,3.706,8.102,2.32,.71,.187,t)
  b(-s*1.19-.12,4.155,8.122,2.32,.059,.089,metal)
  b(-s*2.392-.12,4.694,7.383,.21,2.92,1.62,t)
  const y=piso(-s*1.24,8)+.33
  b(-s*1.32-.12,y+1.154,6.694,1.48,2.353,.18,madera)
  b(-s*1.01-.12,y+1.18,6.809,.054,.51,.067,marco)
  b(-s*1.32-.12,y-.47,7.452,1.81,.94,1.676,piedra)
  escalera(-s*1.32-.12,8.293,1.79,y,2)
  b(s*1.18-.12,1.428,7.894,2.914,3.22,.247,metal)
  b(s*1.18-.12,1.42,8.045,2.694,2.67,.107,madera)
  b(-.254*s-.12,1.415,7.393,.326,3.37,1.686,arena)
  d.tejado(-.12,6.24,0,5.976,.693,16.88,i?0xaa533a:0xb86245)
  for(const k of [0,1])b(0,1.59+k*3,-8.201,2.79,1.51,.082,vidrio)
  if(!d.detalle)continue
  for(let j=0;j<12;j++)b(s*1.18-.12,.181+j*.228,8.104,2.677,.026,.037,metal)
  for(const k of [-1,1])b(-s*1.32-.12+k*.756,y+1.154,6.791,.079,2.39,.123,metal)
  b(-s*1.32-.12,y+2.36,6.791,1.57,.083,.125,metal)
  b(-s*1.32-.12,3.127,7.684,.277,.058,.189,0xffefd0)
  jardin(-s*2.49-.12,8.737,.619,t)
  if(i===0)placa(-s*1.32-.12,2.827,6.702,1.19,'99-107','#4d412e')
 }
}

function vista(id,n,numero,fuente,alcance,piezas,u,v,elevacion,dibujar){
 const p=piezas[0],c=cos(p.a),s=sin(p.a)
 const x=p.x+c*u+s*v,z=p.z-s*u+c*v
 const centro=piezas.length>1?(casas[1].x+casas[0].x)/2:p.x
 const fondo=piezas.length>1?(casas[1].z+casas[0].z)/2:p.z
 return {id:'villa-'+id,n,dir:'Carrera 48 #'+numero,fuente,alcance,
  x,z,a:atan2(centro-x,z-fondo),elevacion,radio:104,ocultar:piezas.map(b=>[b.x,b.z]),
  dibujar(d){dibujar(d);d.orientar()}}
}
export const villa47=[
 {...vista('zaky','Edificio Zaky','100-202',
  'https://cl.theinformationspot.com/c/barranquilla/edificio-de-apartamentos/edificio-zaky',
  'Acceso, balcones y azotea. Parte posterior desde Villa Valentina, pisos bajos y medidas estimados.',[zak],-2.07,25.34,-.214,zaky),
  perspectivas:[{vista:'posterior',nombre:'Trasera desde la carrera 49C',origen:[-3840.5,-1082.7],
   ojo:[-3843.95,2.308,-1096.493],rumbo:-2.896,inclinacion:-.402,campo:38,encuadre:.537},
   vistaZaky('voladizo','Desde la jardinera de la 48',-14.250815,1.192383,16.227645,1.189386,-.351426,360/Math.PI*Math.atan(240/434.647234),320/434.647234),
   vistaZaky('acceso','Ventanilla y puerta de madera',1.631,1.738,17.884,-.483,-.138,43,.786),
   vistaZaky('azotea','Piscina de la azotea',-4.246,29.834,8.91,.343,.249,59,.688)]},
 {...vista('lanzerotti','Lanzerotti','100-78',
  'https://cdn2.infocasas.com.uy/repo/img/698cdc5a4c832_infocdn__79a62732-1582-4994-a8da-d46c5801e25e-c2b0de3053687d574c41e9184967840b.jpeg',
  'Escalera y costados hacia Boreal y Lanzerotti 2. Terraza y ladrillo desde Sunset, filas bajas estimadas.',[lan],1.88,24.54,-.29,lanzerotti),
  radio:127,perspectivas:[terraza48(lan.x,lan.z,25.386,'Remate desde Sunset'),{vista:'costado',nombre:'Costado desde Lanzerotti 2',origen:[-3756.64046,-1031.85038],
   ojo:[-3749.877,5.926,-1038.775],rumbo:2.481,inclinacion:.182,campo:84.33,encuadre:.788}]},
 {...vista('maxxis','Edificio Maxxis','99-121',
  'https://cdn2.infocasas.com.uy/repo/img/6a7f6dfb670b0_infocdn__d67e37fc-a319-48dc-aa97-ce9e97e06bbe.jpeg',
  'Balcones laterales, testero y garaje abierto desde Brizza · acceso y remate estimados',[maxx],9.51,26.22,-.28,maxxis),
  perspectivas:[
   {vista:'brizza',nombre:'Desde el balcón de Brizza',origen:[-3661.1,-921],
    ojo:[-3649.554,11.162,-928.85],rumbo:1.335,inclinacion:.0658,campo:94.47},
   {vista:'garaje',nombre:'Parqueaderos y columnas',origen:[maxx.x,maxx.z],
    ojo:[-3634.123,2.477,-918.712],rumbo:Math.PI-maxx.a+.006,inclinacion:.009,campo:63},
   {vista:'ventanas',nombre:'Ventanales del fondo',origen:[maxx.x,maxx.z],
    ojo:[-3635.899,10.462,-918.382],rumbo:Math.PI-maxx.a+.091,inclinacion:-.199,campo:74}
  ]},
 vista('99-107','Viviendas del 99-107','99-107',
  'https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310',
  'Plantas de las casas',casas,2.129,28.38,-.106,pareadas)
]
