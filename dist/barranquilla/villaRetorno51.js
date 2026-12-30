// Calle 96A y retorno de la 51. Ver villaRetorno51.md para la evidencia por pieza.
import {destinoPlanta} from './plantasNorte.js'
const {sin,cos,atan2,hypot}=Math
const cal=0xf3f0e6,aluminio=0xb5b8b3,marco=0x445353,oscuro=0x27383a,piedra=0xbcad99,madera=0x795543
// La planta se mantiene como un polígono, incluso en los dos entrantes.
// Los ejes locales de la fachada se proyectan sobre su arista exacta.
function borde(q,i){
 const [x,z]=q.p[i],[u,v]=q.p[(i+1)%q.p.length]
 const a=atan2(z-v,u-x)
 return [q.x+(x+u)*.5,q.z+(z+v)*.5,a,hypot(x-u,z-v)]
}
function frente(d,q){
 const [x,z,a,w]=borde(q,q.frentePropio)
 const C=cos(a),S=sin(a)
 // Los cuatro paños de las casas interiores dan a diferentes retiros.
 const retiro=q.tipo==='retirada',curva=q.tipo==='curva',alta=q.tipo==='larga',
  local=q.tipo==='local',baja=q.tipo==='baja',esquina=q.tipo==='esquina',gris=q.tipo==='gris'
 const textura=gris||alta?cal:curva||baja?0xd6c6b5:0xe6e2d9
 const filas=q.filas,altura=q.h/filas
 // Orientación a nivel de finca para no introducir saltos de cota entre muros.
 const pieza=(t,y,k,l,h,f,c)=>d.caja(x-q.x+t*C+k*S,y,z-q.z+k*C-t*S,l,h,f,a,c)
 function ventana(t,y,an,al,tono,vuelo=0){
  pieza(t,y,vuelo+.078,an+.209,al+.161,.115,marco)
  pieza(t,y,vuelo+.15,an,al,.051,tono)
  pieza(t,y-al*.5-.069,vuelo+.147,an+.342,.085,.313,textura)
  if(!d.detalle)return
  const hojas=Math.max(2,Math.round(an/1.02))
  for(let j=1;j<hojas;j++)pieza(t+an*(j/hojas-.5),y,vuelo+.196,.041,al,.043,aluminio)
  pieza(t,y+al*.289,vuelo+.193,an,.039,.04,aluminio)
  pieza(t,y+al*.5+.13,vuelo+.139,an+.37,.074,.27,cal)
 }
 const n=local?2:retiro?4:gris?5:Math.max(2,Math.round(w/4))
 const l=w/n,puerta=retiro||curva?0:alta||local?1:Math.floor((n-1)*.5)
 pieza(0,.061,.026,w,.57,.107,piedra)
 pieza(0,q.h-.175,.07,w,.214,.215,textura)
 for(let j=0;j<filas;j++){
  const y=j*altura
  const galeria=j===1&&(curva||q.tipo==='doble'||esquina)
  if(j)pieza(0,y+.06,.08,w,.174,.235,cal)
  for(let i=0;i<n;i++){
   const t=l*(i+.5)-w*.5
   if(!j&&i===puerta){
    const ancho=local?1.95:1.49
    ventana(t,1.324,ancho,2.46,local?0x425b61:oscuro)
    pieza(t,.037,.397,ancho+.823,.132,.814,piedra)
    pieza(t,2.846,.484,Math.min(l-.02,ancho+1.53),.186,1.006,textura)
    if(d.detalle){
     for(const s of [-1,1]){
      pieza(t+s*.108,1.235,.249,.037,.649,.084,aluminio)
      pieza(t+s*(ancho*.5+.277),1.225,.192,.192,3.078,.403,piedra)
     }
     if(!local)for(let v=0;v<5;v++)pieza(t+.14+.122*v,1.251,.201,.075,2.214,.054,madera)
    }
   }else if(!j&&!local&&(i===(puerta?0:n-1))&&!baja&&q.tipo!=='patio'){
    pieza(t,1.184,.061,l-.284,2.612,.126,marco)
    if(d.detalle){
     for(let u=0;u<14;u++)pieza(t,.155+u*.167,.147,l-.391,.134,.055,gris?0x929891:0x887565)
     pieza(t,1.31,.179,.055,2.397,.049,marco)
    }
   }else{
    const largo=local?l-.38:galeria?l-.54:alta?l-.92:l*.586
    const h=local?2.372:galeria?2.29:baja?1.124:1.481
    ventana(t,y+(local||galeria?1.44:1.727),largo,h,(i+j)%3?0x546e74:0x465a60)
    if(d.detalle&&alta&&i===0)for(let k=-3;k<=3;k++)pieza(t+k*.383,y+1.687,.34,.082,2.175,.399,0xd6c6af)
   }
  }
  if(galeria){
   const k=curva?.749:1.006
   pieza(0,y+.122,k*.5,w-.148,.197,k,cal)
   pieza(0,y+1.161,k-.05,w-.198,.061,.067,marco)
   for(let i=0;i<=n;i++)pieza((w-.31)*(i/n-.5),y+.617,k-.05,.064,1.013,.071,marco)
   if(d.detalle){
    const r=k-.084
    d.cristalClaro(x-q.x+S*r,y+.654,z-q.z+C*r,w-.312,.806,.034,0x91a9ae,a)
    for(let s of [-1,1])pieza(s*(w*.5-.154),y+1.457,.354,.133,2.687,.736,cal)
   }else pieza(0,y+.67,k-.093,w-.31,.855,.052,0x739297)
  }
 }
 if(local||baja){
  pieza(0,q.h-.361,.634,w-.066,.151,1.337,cal)
  if(d.detalle)for(let j=0;j<23;j++)pieza((j/22-.5)*(w-.143),q.h-.224,.677,.071,.125,1.31,baja?aluminio:piedra)
 }
}
// Cubierta galvanizada de dos pendientes. El paño del patio se interrumpe
// en la escotadura central, dejando los aleros laterales a distinta profundidad.
function chapa(d,q){
 const ang=-.47,X=cos(ang),Z=sin(ang),h=q.h+.196
 const punto=(u,v,y)=>[u*X+v*Z,h+y,v*X-u*Z]
 d.superficie(0,0,0,'Retorno de la 51 · cubierta gris',T=>{
  const pos=[],color=[]
  function triangulo(a,b,c,t){
   pos.push(...a,...b,...c)
   const rgb=new T.Color(t)
   for(let i=0;i<3;i++)color.push(rgb.r,rgb.g,rgb.b)
  }
  const tonos=[0xb1ada4,0xa6a69e,0xb5b5aa,0xb2afa7,0xb7b6af,0xa19e98,0xbcbcb2,0xabaea5]
  for(const s of [-1,1]){
   const carriles=d.detalle?88:12
   for(let i=0;i<carriles;i++){
    const u=18.23*(i/carriles-.5),v=u+18.23/carriles
    const largo=t=>s<0?-7.48:((u+v)*.5>-6.04&&(u+v)*.5<4.55?5.57+(t+6.08)*.058:7.39)
    const panel=Math.floor(i*22/carriles)
    const tono=tonos[(panel*3+(s+1))%8]
    const franja=(a,b,arriba,abajo,t)=>{
     const p=punto(a,0,1.428+arriba),r=punto(b,0,1.428+abajo)
     const j=punto(a,largo(a),1.428-Math.abs(largo(a))*.191+arriba)
     const k=punto(b,largo(b),1.428-Math.abs(largo(b))*.191+abajo)
     if(s>0){triangulo(p,j,k,t);triangulo(p,k,r,t)}
     else{triangulo(p,k,j,t);triangulo(p,r,k,t)}
    }
    const l=d.detalle?.039:0
    franja(u,(u+v)/2,0,l,tono)
    franja((u+v)/2,v,l,0,tono)
   }
  }
  for(let s of [-1,1]){
   const p=punto(8.91*s,-7.23,0),r=punto(8.91*s,7.21,0),c=punto(8.91*s,0,1.433)
   if(s<0)triangulo(p,r,c,0xe8e2d8)
   else triangulo(p,c,r,0xe8e2d8)
  }
  const geometria=new T.BufferGeometry()
  geometria.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geometria.setAttribute('color',new T.Float32BufferAttribute(color,3))
  geometria.computeVertexNormals()
  return {geometria,coloresPropios:true}
 })
 d.viga(...punto(-9.144,0,1.435),...punto(9.144,0,1.435),.138,0xc2beb4)
 for(const [u,v,f,g] of [[-9.127,-7.48,9.127,-7.48],[-9.127,7.39,-6.04,7.39],[4.55,7.39,9.127,7.39],[-6.04,5.57,4.55,6.18]]){
  const canal=(x,z)=>punto(x,z,1.41-Math.abs(z)*.191)
  d.viga(...canal(u,v),...canal(f,g),.119,0x9c9a91)
 }
 if(d.detalle){
  for(const [u,v] of [[-8.68,-7.5],[8.65,7.4]])d.viga(...punto(u,v,0),...punto(u,v,-h+.135),.105,0xa5a49c)
  for(let i=0;i<6;i++){
   let u=2.3+i*.621
   d.viga(...punto(u,3.2,.859),...punto(u,5.54,.411),.068,0xe5e2d8)
  }
 }
}
function crear(q,id,n,dir,fuente,nota,calle,mira,ojo){
 const o=destinoPlanta(q,id,n,dir,fuente,nota,calle,mira,ojo)
 if(q.tipo==='gris')o.perspectivas.push({vista:'laminas',nombre:'Faldón hacia The Point',origen:[q.x,q.z],ojo:[-3081.8,14.84,-1094.2],rumbo:-.801,inclinacion:.495,campo:53})
 return {...o,dibujar(d){
  o.dibujar(d)
  d.orientar(q.x,q.z,0)
  frente(d,q)
  if(q.tipo==='gris')chapa(d,q)
  d.orientar()
 }}
}

export const villaRetorno51=[
 crear({x:-3095.4,z:-1106.6,h:6.24,filas:2,t:0xe5dfd2,tipo:'gris',ancho:18,frentePropio:7,
  p:[[-4.6,-10.5],[-11.2,2.4],[-8.765,3.641],[-7.825,2.03],[1.369,7.393],[0.735,8.48],[4.7,10.5],[11.3,-2.4]]},
  'villa-51-cubierta','Casa de la cubierta gris','Carrera 51 · frente al retorno',
  'https://martinezangulo.com/proyectos/edificio-the-point/',
  'La toma aérea permite distinguir parte del tejado detrás de The Point. Su pendiente, el acceso hacia la 51 y las ventanas se estiman.',
  [-3093.6,-1129],[-3092.15,-1113.1],[-3084,24,-1133]),
 crear({x:-3059.2,z:-1121,h:6.24,filas:2,t:0xeadfcf,tipo:'retirada',ancho:15,frentePropio:0,
  p:[[2.2,9.5],[9.1,-3.7],[-2.3,-9.6],[-9.2,3.6]]},
  'villa-96a-retiro','Casa detrás del 50-75','Calle 96A · entre 50-59 y 50-91',
  'https://www.openstreetmap.org/way/683450966',
  'Dos pisos en la planta del fondo. No consta si la construcción que queda por delante comparte el predio. Acceso y fachada estimados.',
  [-3046.8,-1105.9],[-3056.2,-1112.84],[-3039,22,-1102]),
 crear({x:-3044.1,z:-1119,h:3.33,filas:1,t:0xe3e3dc,tipo:'local',ancho:8,frentePropio:1,
  p:[[-6.2,1],[2.3,5.9],[6.3,-1],[-2.2,-5.9]]},
  'villa-96a-75','Local del 50-75','Calle 96A #50-75',
  'https://loqal.com.co/profesional/sastreria-doria-barranquilla-70733',
  'La placa cae en el cuerpo pequeño y coincide con el directorio de Sastrería Doria. Frente comercial provisional. Sin foto del local.',
  [-3032.9,-1117.4],[-3039.6,-1116.9],[-3028,13,-1107]),
 crear({x:-3047.1,z:-1135.1,h:9.36,filas:3,t:0xebe7db,tipo:'larga',ancho:9,frentePropio:0,
  p:[[10.2,11.5],[14.1,3.8],[7,0.3],[8.4,-2.4],[-10.3,-11.5],[-15.5,-1.1]]},
  'villa-96a-91','Edificio del 50-91','Calle 96A #50-91',
  'https://www.planetacolombia.com/estetic-laser-y-cia-ltda-F1709C10313D0',
  'Tres plantas con un entrante hacia la esquina. Los directorios enlazan la dirección con Estetic Láser. Uso actual, colores y vanos pendientes de verificar.',
  [-3028,-1125.5],[-3034.8,-1127.8],[-3029,29,-1156]),
 crear({x:-3040.7,z:-1147.9,h:6,filas:2,t:0xd8cbb5,tipo:'esquina',ancho:12,frentePropio:0,
  p:[[8,10.3],[13.1,-0.6],[-8,-10.4],[-13.1,0.6]]},
  'villa-96a-51b','Esquina de la 96A y la 51B','Calle 96A · costado de la carrera 51B',
  'https://www.openstreetmap.org/way/683450968',
  'Contorno de la esquina y altura provisional de seis metros. Dos filas de ventanas estimadas. Sin placa confirmada.',
  [-3017.6,-1138.5],[-3029.7,-1143.9],[-3018,26,-1159]),
 crear({x:-3064.6,z:-1148.3,h:6.24,filas:2,t:0xeee9de,tipo:'patio',ancho:8,frentePropio:3,
  p:[[1.2,5.6],[5.2,-2.4],[-1.2,-5.6],[-5.2,2.4]]},
  'villa-51-interior','Cuerpo interior junto al retorno','Entre la carrera 51 y la carrera 51B',
  'https://www.openstreetmap.org/way/674131275',
  'Dos niveles en la planta más pequeña del interior. No se ha identificado el acceso a la vía ni la relación con los vecinos.',
  [-3073.4,-1138.4],[-3066.36,-1145.5],[-3083,19,-1140]),
 crear({x:-3057.1,z:-1156.7,h:3.33,filas:1,t:0xe2dbcd,tipo:'baja',ancho:11,frentePropio:1,
  p:[[2.8,7],[7.3,-2],[-2.9,-7],[-7.4,1.9]]},
  'villa-51b-baja','Cubierta baja hacia la 51B','Carrera 51B · antes de la calle 96A',
  'https://www.openstreetmap.org/way/674131276',
  'Planta de la 51B sin conteo de pisos. Se conserva la altura provisional de una planta y el retiro frente al andén.',
  [-3049.8,-1175.71],[-3054.55,-1161.17],[-3036,20,-1164]),
 crear({x:-3068.6,z:-1162.7,h:6.24,filas:2,t:0xe3d1be,tipo:'doble',ancho:13,frentePropio:1,
  p:[[3.4,7.1],[7.8,-1.5],[-3.5,-7.2],[-7.9,1.5]]},
  'villa-51b-par','Casa de dos pisos de la 51B','Carrera 51B · junto a la cubierta baja',
  'https://www.openstreetmap.org/way/674131277',
  'Dos niveles y planta del mapa sobre el costado de la 51B. La terraza superior y la entrada son aproximadas.',
  [-3059.9,-1181.7],[-3066.35,-1167.14],[-3052,24,-1182]),
 crear({x:-3074.3,z:-1153.6,h:6.24,filas:2,t:0xe9e7dc,tipo:'curva',ancho:13,frentePropio:3,
  p:[[4.1,6.5],[7.8,-0.7],[-4.1,-6.6],[-7.8,0.6]]},
  'villa-51-retorno','Casa del extremo del retorno','Carrera 51 · extremo de la curva',
  'https://www.openstreetmap.org/way/674131278',
  'Dos pisos en la planta más próxima a la curva. Sin confirmación del acceso, de las ventanas ni de una posible portería compartida.',
  [-3089.3,-1138.9],[-3076.3,-1149.64],[-3091,22,-1140]),
]
