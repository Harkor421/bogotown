import {cota} from './terreno.js'
// Banco de la República. Capa 310, registro 7573. Véase BANCO_REPUBLICA.md.
export const bancoRepublica=681680382
// 28 vértices ordenados en sentido horario, a un centímetro para el cálculo.
const p=Float32Array.of(
 1619.93,1414.14,1559.9,1396.32,1569.28,1413.17,1570.73,1413.52,
 1567.14,1425.65,1553.61,1421.64,1550.52,1431.63,1549.05,1431.17,
 1543.32,1450.36,1544.73,1450.83,1541.77,1460.49,1551.33,1463.44,
 1549.93,1468.22,1569.06,1474.25,1570.59,1469.42,1588.81,1475.21,
 1589.88,1477.02,1595.89,1478.85,1596.97,1480.66,1602.57,1482.47,
 1616.37,1437.24,1610.93,1435.57,1609.03,1436.44,1602.89,1434.58,
 1601.09,1435.44,1597.18,1434.28,1600.86,1422.37,1602.63,1422.84
)
const H=26.8,h=13.25,alturaPaso=11.62
const anillo=indices=>Float32Array.from(indices.flatMap(i=>[p[2*i],p[2*i+1]]))
const alto=anillo([0,1,2,3,26,27]),paso=anillo([3,4,25,26])
const bajo=anillo(Array.from({length:22},(_,i)=>i+4))
const niveles=[{desde:4,y:alturaPaso,h,anillos:[alto,bajo]},{desde:5,y:h,h:H,anillos:[alto]}]
const nombre='Banco de la República'
export const vistaBanco={id:'banrep',osm:bancoRepublica,n:nombre,dir:'Carrera 46 con calle 45',x:1663.82,z:1419.05,
 a:Math.atan2(1597-1663.82,1419.05-1426),elevacion:-.139,aPie:true,mirar:{x:1597,z:1426},contorno:p,
 edificio:{x:1581,z:1440,h:H,y:.5,ancho:73,nombre}}
export function plantaBanco(b,silueta){
 Object.assign(b,{x:1581,z:1440,w:66.4,d:72.2,a:-.28856,pisos:7,h:H,y:.5,frente:0,
  ficha:{...b.ficha,nombre},planta310:7573,retranqueos:niveles})
 if(!silueta)b.huella=p
}
// Mármol blanco picado, zócalos ocres y carpintería oscura. El muro de una
// banda de ventanas se interrumpe para mostrar el espesor real de las jambas.
const marfil=0xf8f6ec,piedra=0xe0d4bc,crema=0xdec79f,plata=0xb9b7ae,
 cristal=0x384047,bronce=0x55483c,sombra=0x242529,barro=0xb76f4c
// La escalinata y el apoyo del peatón usan la misma rasante, con el eje
// sobre el testero 27. Se calcula de nuevo si cambia el relieve cargado.
const longitud=Math.hypot(p[0]-p[54],p[1]-p[55])
const ux=(p[0]-p[54])/longitud,uz=(p[1]-p[55])/longitud
const centro=longitud-5.45,x0=p[54]+ux*centro,z0=p[55]+uz*centro
const fondo=4.20,pasos=14,huella=fondo/pasos,umbral=.61
function nivelBase(){return cota(1581,1440)+.5}
function contrahuella(base){
 return (base+umbral-cota(x0-uz*fondo,z0+ux*fondo))/pasos
}
export function escaleraBanco(x,z){
 if(Math.abs(x-x0)>6||Math.abs(z-z0)>6)return 0
 const d=(z-z0)*ux-(x-x0)*uz
 if(d<0||d>=fondo||Math.abs((x-x0)*ux+(z-z0)*uz)>3.25)return 0
 const base=nivelBase()
 return Math.max(0,base+umbral-Math.floor(d/huella)*contrahuella(base)-cota(x,z))
}
export function alzadoBanco(b,detalle,marco,plano,caja,techo,cy=nivelBase()){
 let L
 function eje(i,j=(i+1)%28){
  const x=p[2*i],z=p[2*i+1],dx=p[2*j]-x,dz=p[2*j+1]-z
  L=Math.hypot(dx,dz)
  marco(x,z,dx/L,dz/L)
 }
 function cara(x,y,w,a,color=marfil,d=0,oclusion=.92){
  if(w>.0001&&a>.0001)plano(x,y,d,w,0,0,0,a,0,0,1,1,color,oclusion)
 }
 function hilada(y,a,color=marfil){
  cara(0,y,L,a,color)
  if(detalle&&a>1.5){
   const n=Math.ceil(L/1.16)
   for(let j=1;j<n;j++)cara(j*L/n,y,.011,a,0xddd5c8,.007)
  }
 }
 function hueco(x,y,w,a,v=.44,tono=cristal,div=1){
  if(!detalle){cara(x,y,w,a,tono,.02);return}
  cara(x,y,w,a,tono,-v,.64)
  plano(x,y,.01-v,w,0,0,0,a*.19,0,0,1,1,0x536067,.5)
  // Dos jambas, alféizar y dintel.
  plano(x,y,0,0,0,-v,0,a,0,0,1,1,piedra,.52)
  plano(x+w,y,-v,0,0,v,0,a,0,0,1,1,piedra,.68)
  plano(x,y,0,w,0,0,0,0,-v,0,1,1,marfil)
  plano(x,y+a,-v,w,0,0,0,0,v,0,1,1,0x948c80,.66)
  for(let j=1;j<div;j++)cara(x+w*j/div-.025,y,.05,a,bronce,.02-v)
  if(a>1.35)cara(x,y+a*.76,w,.051,bronce,.024-v)
 }
 function banda(y,a,ini,fin,n,fr=.68,v=.49,div=1){
  const r=(fin-ini)/n,w=r*fr
  let k=0
  for(let j=0;j<n;j++){
   const u=ini+j*r+(r-w)/2
   cara(k,y,u-k,a)
   hueco(u,y,w,a,v,(j*5%7>4)?0x333c42:cristal,div)
   k=u+w
  }
  cara(k,y,L-k,a)
 }
 function zocalo(){
  hilada(-.68,1.18,crema)
  cara(0,.5,L,.11,piedra)
 }
 // Fachada larga a la carrera 46. Soportales y cinco bandas de huecos.
 eje(0)
 zocalo()
 const pasoFr=(L-4.2)/10
 for(let j=0;j<10;j++){
  const x=2.1+j*pasoFr
  cara(x,.61,.76,4.56)
  hueco(x+.76,.61,pasoFr-.76,4.56,1.29,sombra,6)
 }
 cara(0,.61,2.1,4.56);cara(L-2.1,.61,2.1,4.56)
 hilada(5.17,1.17)
 for(let i=0;i<5;i++){
  const y=6.34+i*3.57
  banda(y,1.91,2.06,L-2.06,24,.678,.55,2)
  hilada(y+1.91,1.66)
 }
 hilada(24.19,H-24.19)
 cara(0,H-.11,L,.11,piedra,.014)
 // Testeros biselados. En la fotografía se alternan las ventanas centrales
 // y las de los extremos. El remate del vértice oriental es más alto.
 for(const lado of [1,27]){
  eje(lado)
  const izq=lado===27?L-9.1:.65
  zocalo()
  cara(0,.61,izq,4.56);hueco(izq,.61,7.32,4.56,1.63,sombra,7)
  cara(izq+7.32,.61,L-izq-7.32,4.56)
  hilada(5.17,.85)
  for(let k=0;k<11;k++){
   const y=6.02+1.67*k,a=1.32
   if(k%2)banda(y,a,izq+2.12,izq+5.18,1,.57,.54)
   else{
    const u=izq+.63
    cara(0,y,u,a);hueco(u,y,1.43,a,.54)
    cara(u+1.43,y,3.13,a);hueco(u+4.56,y,1.43,a,.54)
    cara(u+5.99,y,L-u-5.99,a)
   }
   hilada(y+a,.35)
  }
  hilada(24.39,H-24.39)
  const punta=lado===27?L-.32:.32
  caja(punta,0,.06,.64,H+.71,.35,marfil,2)
  if(lado===27){
   const altura=contrahuella(cy),suelo=umbral-altura*pasos-.38
   for(let k=0;k<pasos;k++){
    const nivel=umbral-altura*k,d=(k+.5)*huella
    caja(centro,suelo,d,5.96,nivel-suelo,huella,barro)
    for(const u of [centro-3.12,centro+3.12]){
     caja(u,suelo,d,.28,nivel+.16-suelo,huella,piedra)
     if(detalle&&k%3===0)caja(u,nivel+.16,d,.055,.85,.055,bronce)
    }
   }
   if(detalle)for(const u of [centro-3.12,centro+3.12]){
    // Pasamanos inclinados paralelos a la línea de las narices.
    const y=umbral+1.00+altura*.5,caida=-altura*pasos
    plano(u-.04,y,0,0,caida,fondo,.08,0,0,0,1,1,bronce)
    plano(u+.04,y,0,0,caida,fondo,0,-.08,0,0,1,1,bronce)
    plano(u-.04,y-.08,0,0,caida,fondo,0,.08,0,0,1,1,bronce)
   }
  }
 }
 // Paño retranqueado sobre el conector y retorno trasero.
 for(const i of [2,26]){eje(i);hilada(-.1,H+.1)}
 eje(3,26)
 let y=alturaPaso
 for(let i=0;i<3;i++){
  const v=13.48+3.57*i
  hilada(y,v-y);banda(v,1.91,1.13,L-1.13,12);y=v+1.91
 }
 hilada(y,H-y)
 for(const i of [3,25]){
  eje(i);zocalo()
  hilada(.61,1.95)
  banda(2.56,1.41,.6,L-.6,6,.47)
  hilada(3.97,2.58)
  banda(6.55,2.61,.6,L-.6,6,.56)
  hilada(9.16,alturaPaso-9.16)
 }
 // Cuerpo meridional, con la serie de vanos altos y el pórtico de la esquina.
 for(let j=4;j<=24;j++){
  eje(j);zocalo()
  if(j===19||j===12||j===7){
   const n=j===19?10:4
   banda(.61,3.45,.47,L-.47,n,.76,1.01,6)
   hilada(4.06,1.84)
   banda(5.9,2.46,.62,L-.62,j===19?19:8,.86,.58,2)
   hilada(8.36,h-8.36)
  }else if(j===4||j===14){
   hilada(.61,1.81)
   banda(2.42,1.61,.69,L-.69,Math.round(L/2.6),.62)
   hilada(4.03,2.27)
   banda(6.3,2.18,.69,L-.69,Math.round(L/2.6),.73)
   hilada(8.48,h-8.48)
  }else hilada(.61,h-.61)
  if(detalle)cara(0,h-.145,L,.145,piedra,.024)
 }
 eje(25,4);hilada(alturaPaso,h-alturaPaso)
 for(const [huella,y] of [[alto,H],[paso,alturaPaso],[bajo,h]])techo({...b,huella,h:y},2,0xd5cabc)
 // Petos de las tres piezas y una pequeña salida cubierta al nivel inferior.
 for(const [j,y] of [[0,H],[19,h],[7,h],[12,h],[25,alturaPaso]]){
  eje(j);caja(L*.5,y,-.14,L,.24,.28,marfil,2)
 }
 eje(19);caja(L*.54,h,-24,10.24,1.65,5.16,piedra,2)
 caja(L*.54,h+1.65,-24,10.64,.21,5.55,marfil,2)
}
