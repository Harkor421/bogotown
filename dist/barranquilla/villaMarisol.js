// Carrera 48 #100-71, Villa Santos. Fuentes, método y límites en miramar/VILLA_MARISOL.md.
import {cota} from './terreno.js'
const {abs,max,min,ceil,hypot,atan2,cos,sin,PI}=Math
const X=-3726.1,Z=-983.9,C=-.90704989,S=-.42102316
const mundo=(u,v)=>[X+u*C-v*S,Z+u*S+v*C]
const local=(x,z)=>[(x-X)*C+(z-Z)*S,(z-Z)*C-(x-X)*S]
const nivel=(u,v)=>cota(...mundo(u,v))
const planta=p=>Float32Array.from(p.flatMap(([u,v])=>mundo(u,v)))
function anillo(p){
 const a=[]
 for(let i=0;i<p.length;i+=2)a.push([p[i]*.01,p[i+1]*.01])
 return a
}
// Cada par: OSM, construcción 310, viviendas 305, huella baja anterior,
// envolvente y dos plantas bajas en centímetros en los ejes de la parcela.
const bloques=[
 [1244655652,24112,220921,220922,522482,
  [-1940,1031,-1941,1091,-1491,1097,-1485,648,-1436,648,-1438,78,-1588,76,-1585,-154,-1446,-152,-1434,-1022,-2314,-1034,-2330,1026],
  [-1587,-24,-2327,-34,-2330,1026,-1570,1036,-1558,106,-1588,106],
  [-2227,-32,-1587,-24,-1585,-154,-1555,-154,-1539,-963,-2209,-972]],
 [1244655651,24113,220923,220924,220923,
  [-302,1033,-305,-1027,-1184,-1021,-1179,-152,-1039,-152,-1038,78,-1188,78,-1195,648,-1144,648,-1141,1098,-691,1095,-692,1036],
  [-1038,-22,-1038,108,-1068,108,-1067,918,-397,913,-398,-27],
  [-1070,-152,-1040,-152,-1038,-22,-398,-27,-410,-967,-1080,-962]],
 [751892513,23984,220925,220926,220925,
  [689,1034,688,1094,1138,1095,1140,645,1190,645,1182,76,1032,74,1034,-156,1172,-155,1176,-1025,296,-1028,298,1032],
  [392,-28,394,912,1064,915,1062,105,1032,105,1032,-25],
  [392,-28,1032,-25,1033,-155,1063,-155,1071,-965,401,-968]],
 [751892512,23985,220927,220928,220927,
  [2377,1020,2356,-1040,1475,-1026,1489,-157,1629,-159,1632,72,1482,73,1481,643,1531,643,1538,1093,1988,1086,1987,1025],
  [1602,101,1610,911,2280,901,2271,-39,1631,-29,1632,101],
  [1598,-158,1628,-159,1631,-29,2271,-39,2251,-979,1581,-968]],
]
const fichas=new Map()
for(const [i,[osm,id,a,b,anterior,superior,A,B]] of bloques.entries()){
 const p=anillo(superior),u=p.map(q=>q[0]),v=p.map(q=>q[1])
 const [x,z]=mundo((max(...u)+min(...u))/2,(max(...v)+min(...v))/2)
 fichas.set(osm,{marisol:i+1,planta310:id,viviendas305:[a,b],anterior305:anterior,
  x,z,w:max(...u)-min(...u),d:max(...v)-min(...v),a:atan2(-S,C),huella:planta(p),
  frente:i%2?9:1,bajosMarisol:[planta(anillo(A)),planta(anillo(B))]})
}
const patio=s=>nivel(s<0?-24.5:11.48,8.3)+2.58
export function prepararMarisol(b,silueta){
 const f=fichas.get(b.osm)
 if(!f)return
 Object.assign(b,f)
 b.y=patio(b.marisol<=2?-1:1)+.24-cota(b.x,b.z)
 if(silueta)delete b.huella
}
const linde=u=>14.815-.0319*u
// Las dos palmas y el árbol junto a la entrada se ven en la fachada.
export const arbolesMarisol=[[.04,16.12,.415,1.13,0],[6.96,16.3,.78,1.03,1],[12.03,15.84,.765,1.01,1]].map(([u,v,...r])=>[...mundo(u,v),...r])
export function reservaMarisol(x,z){
 const [u,v]=local(x,z)
 return abs(u)<25.72&&v<19.67&&v> -12.69
}
const escalones=s=>s>0?13:25
const arranque=1.55,fin=10.48
function escalera(s,x){
 const n=escalones(s),t=min(1,max(0,(x-arranque)/(fin-arranque))),a=nivel(s*arranque,10.7)+.07
 return a+(patio(s)-a)*ceil(t*n)/n
}
// La pasarela se dibuja sobre el relieve. Solo el peatón recibe su cota.
// El plano de los garajes queda cerrado a la circulación.
export function pisoMarisol(x,z){
 if(abs(x-X)>31||abs(z-Z)>27)return 0
 const [u,v]=local(x,z),a=abs(u),s=u<0?-1:1
 if(v>12.02||v< -11.68||a>24.65)return 0
 const h=v>=9.29&&a>=arranque&&a<fin?escalera(s,a):
  (a>=fin||a>=2.95&&v<9.29)?patio(s):0
 return max(0,h-cota(x,z))
}
export function bordeMarisol(x,z,r,y){
 if(abs(x-X)>32+r||abs(z-Z)>29+r||y>11.5)return false
 const [u,v]=local(x,z),w=abs(u)
 if(v< -13.1-r||v>16+r||w>26+r)return false
 if(y<3.38){
  if(u<2.58+r&&v>14.43-r&&y<2.48){
   // Proyección de la hoja abierta, al margen del recorrido.
   const t=min(1.795,max(0,(2.046-u)*.743+(v-linde(5.895)-.159)*.6693))
   if(hypot(u-2.046+.743*t,v-linde(5.895)-.159-.6693*t)<r+.049)return true
  }
  for(const [a,b] of arbolesMarisol)if(hypot(x-a,z-b)<r+.16)return true
  if(abs(v-linde(u))<r+.088&&u> -24.32-r&&u<25.5+r&&(u<2.01+r||u>4.16-r))return true
  if(u>4.16-r&&u<7.63+r&&v>12.86-r&&v<14.67+r)return true
 }
 if(y>9)return false
 if(abs(v+11.48)<r+.1&&w<24.55+r||abs(w-24.4)<r+.12&&v<12+r&&v> -11.55-r)return true
 // Bordes de la pasarela y parapetos de las dos escaleras.
 if(abs(v-11.95)<r+.065&&w>arranque-r&&w<24.42+r)return true
 if(abs(v-9.32)<r+.048&&w>arranque-r&&w<fin+r)return true
 if(abs(w-2.96)<r+.08&&v<9.33+r&&v> -11.54-r)return true
 // Bancos de los dos patios y jardineras fijas en sus cabeceras.
 if(abs(w-13.22)<1.02+r&&abs(v+8.76)<.28+r)return true
 if(abs(u-11.12)<.28+r&&abs(v-5.98)<1.02+r)return true
 return false
}

// Proyectar la puerta de cada planta baja, conservando la orientación del muro.
const ejeEntrada=(i,anterior,L)=>((i%2===0)===anterior)?L-1.34:1.34
export function portalMarisol(n){
 const i=Math.floor((n-1)/2),f=fichas.get(bloques[i][0])
 const p=f.bajosMarisol[(n-1)%2]
 for(let j=0;j<p.length;j+=2){
  const k=(j+2)%p.length,x=p[j],z=p[j+1],dx=p[k]-x,dz=p[k+1]-z,L=hypot(dx,dz)
  if(L<=5||(dx*S-dz*C)*(i%2?-1:1)/L<=.86)continue
  const a=ejeEntrada(i,n%2===1,L),m=x+dx*a/L,t=z+dz*a/L
  const u=i<2?-13.14:13.28
  const [px,pz]=mundo(u+(i%2?-1:1)*(n===7?.57:1.16),n%2?6.06:-5.9)
  return [px,pz,m,t]
 }
}
export const visitasMarisol=['villa-marisol','villa-marisol-banco','villa-marisol-patio','villa-marisol-garajes']
export function vistaMarisol(id,b){
 const i=visitasMarisol.indexOf(id)
 const vistas=[
  [3.07,22.37,3.96,14.65,-.063,'Portería'],
  [14.45,9.53,10.53,3.64,-.117,'Banco y marquesina'],
  [-13.43,6.38,-11.45,-4.36,-.065,'Pasaje de las casas'],
  [15.23,20.87,15.94,9.25,-.202,'Balcones y garajes'],
  [-12.19,8.55,-15.67,3.03,-.115,'Viviendas 1 y 2'],
  [-14.39,5.45,-10.43,-3.14,-.084,'Viviendas 3 y 4'],
  [14.62,8.5,10.71,3.79,-.135,'Viviendas 5 y 6'],
  [12.25,6.62,16.07,-3.56,-.082,'Viviendas 7 y 8']
 ]
 const [u,v,m,n,elevacion,t]=vistas[b?b.marisol+3:i]
 const [x,z]=mundo(u,v),[a,d]=mundo(m,n)
 return {id,x,z,dir:'Carrera 48 #100-71',n:'Villa Marisol · '+t,mirar:{x:a,z:d},a:atan2(a-x,z-d),aPie:true,elevacion,
  edificio:{x:b?.x??X,z:b?.z??Z,h:b?.h??6.24,y:b?.y||0,ancho:b?b.d:49,nombre:'Villa Marisol'}}
}

const cal=0xf4efe2,yeso=0xeeeae1,marfil=0xf6f3ec,gris=0xbab8ae,piedra=0xd9cbb1
const nogal=0x6d3e2d,madera=0x9b5d36,hierro=0x3e4241,bronce=0x8b7046
const vidrio=0x5c6670,ladrillo=0xaf5842
// Hojas en dos planos, con nervio ascendente y punta que vuelve a caer.
// Los tiestos altos del corredor llevan hojas más estrechas y verticales.
function hojas(plano,x,y,z,r,h,tipo,n,semilla){
 const paleta=tipo===1?[0x587646,0xb0b861,0x406245,0x7c9b55]:[0x617f40,0x87a552,0x3e663d,0x496833]
 for(let k=0;k<n;k++){
  const a=semilla+2.39996*k,c=cos(a),s=sin(a)
  const l=r*(.69+k%4*.117),t=h*(.57+(3*k%7)*.069)
  const w=min(.085,l*(tipo===1?.22:.397)),m=paleta[k%4]
  const u=x+c*l*.45,v=z+s*l*.45,j=t*(tipo===1?.58:.878)
  const d=sin(a+.53),b=cos(a+.53)
  const U=d*w,V=-b*w
  plano(x,y,z,U*.11,0,V*.11,u-x-U*.5,j,v-z-V*.5,0,1,1,m,.63,0,0,0,U*.89,V*.89)
  plano(u-U*.5,y+j,v-V*.5,U,0,V,l*c*.55+U*.5,t*(tipo===1?.42:-.29),l*s*.55+V*.5,
   0,1,1,paleta[(k+1)%4],.87,0,0,0,-U*.98,-V*.98)
 }
}
export function alzadoMarisol(b,detalle,marco,plano,caja,techo,cy,avisos){
 const i=b.marisol-1,s=i<2?-1:1,H=b.h,bajo=2.83,alero=5.71
 const centro=()=>marco(X,Z,C,S)
 const paño=(x,y,z,w,h,t,id=0,a=1,l=1)=>plano(x-w/2,y,z,w,0,0,0,h,0,id,a,l,t,.86)
 const cristal=(x,y,w,h,c=vidrio,persiana=false)=>{
  paño(x,y-.048,.024,w+.094,h+.096,0x655e57)
  paño(x,y,.04,w,h,c,35)
  if(!detalle)return
  paño(x,y,.057,.046,h,marfil)
  caja(x,y-.055,.062,w+.19,.075,.17,marfil)
  if(persiana)for(let m=1;m<12;m++)paño(x,y+h*m/12,.062,w-.05,.034,gris)
  if(!persiana&&y<1.3){
   for(let m=0;m<5;m++)paño(x-w*.45+w*.079*m,y+.016,.062,.051,h-.034,0x4c5663)
   paño(x-w*.25,y+h*.74,.068,w*.46,.027,0x94999c)
  }
 }
 function toldo(x,w){
  // Lona continua, nervios de tubo curvado y ménsulas triangulares.
  const lado=x-w*.5,perfil=t=>2.687-.029*t*t
  for(let j=0;j<4;j++){
   const z=.048+j*.231,y=perfil(j),a=perfil(j+1)-y
   plano(lado,y,z,w,0,0,0,a,.231,0,1,1,0xe3d5b6)
   plano(lado+w,y+.023,z,-w,0,0,0,a,.231,0,1,1,0xf0eddf)
   for(const f of [-.475,0,.475])plano(x+f*w-.022,y-.023,z,.044,0,0,0,a,.231,0,1,1,0x363735)
  }
  caja(x,perfil(4)-.014,.969,w+.036,.069,.053,0x594a3d,0,true)
  for(const t of [-.475,0,.475]){
   const a=x+w*t
   caja(a,2.019,.065,.048,.673,.055,hierro)
   for(const d of [-1,1]){
    plano(a+d*.022,2.047,.079,0,.31,.602,0,.055*d,0,0,1,1,hierro)
    plano(a+d*.022,2.665,.043,0,-.418,.92,0,.049*d,0,0,1,1,hierro)
   }
  }
 }
 function entrada(L,anterior){
  const izquierda=(i%2===0)===anterior,x=ejeEntrada(i,anterior,L)
  const ventana=izquierda?1.98:L-1.98
  const oscura=(i===1&&!anterior)||(i===2&&anterior)
  cristal(ventana,.81,2.22,1.2,oscura?0x888587:0x4c5665,!anterior&&i%2===1)
  paño(x,0,.026,1.28,2.26,0x443229)
  paño(x,.016,.048,1.145,2.14,oscura?0x663923:nogal)
  if(!detalle)return
  for(let j=1;j<=4;j++)paño(x,j*.431,.063,1.067,.023,0x472f21)
  caja(x-.435,.942,.072,.061,.165,.072,oscura?0xbbbab1:bronce)
  caja(x-.367,1.035,.126,.169,.038,.056,0xc4b9a4)
  for(const k of [-1,1])paño(x+k*.59,.015,.071,.042,2.219,0x9a745d)
  paño(x,2.194,.072,1.237,.051,0x9a745d)
  if(anterior&&i===2){
   caja(x+.927,.129,.306,.033,.827,.045,gris)
   caja(x+.927,.912,.154,.037,.051,.349,gris)
  }
  caja(x,-.24,.396,2.14,.131,.804,cal)
  caja(x,-.126,.263,1.96,.131,.546,marfil)
  if(oscura||anterior)toldo(x,2.36)
  caja(ventana,.58,.153,2.39,.17,.316,marfil)
  paño(ventana,.044,.121,2.31,.56,yeso)
  for(let j=0;j<4;j++){
   const a=ventana-.805+.54*j
   caja(a,.76,.149,.405,.14,.225,0xad9171)
   hojas(plano,a,.89,.146,.221,.236,0,5,j+i)
   if((j+i)%3===1)for(let m=0;m<3;m++)paño(a-.071+m*.073,1.03+.033*(m%2),.221,.039,.034,0xd985aa)
  }
 }
 function muro(p,superior,anterior){
  const n=p.length
  for(let j=0;j<n;j+=2){
   const k=(j+2)%n,x=p[j],z=p[j+1],a=p[k]-x,d=p[k+1]-z,L=hypot(a,d)
   marco(x,z,a/L,d/L)
   const frente=(a*C+d*S)/L,lado=(a*S-d*C)/L,u=L*.5
   const patio=lado*(i%2?-1:1)>.86
   const [U,V]=local(x+.5*a,z+.5*d)
   if(!superior){
    paño(u,-.26,0,L,bajo+.26,yeso,33)
    if(patio&&L>5)entrada(L,anterior)
    else if(frente>.89&&L>4.8){
     cristal(u+(i%2?-.56:.56),.88,1.84,1.27)
     if(detalle){
      paño(u,0,.07,L-.5,.63,cal)
      caja(u,.605,.176,L-.45,.084,.36,marfil)
      paño(u+(i%2?1.42:-1.42),1,.067,.42,1.26,0x94a19b)
     }
    }else if(L>4.7&&frente<-.85)cristal(u,1.08,1.58,.84)
    continue
   }
   const piedraFrente=frente>.85&&V>10.52
   paño(u,bajo,0,L,alero-bajo,piedraFrente?piedra:cal,33)
   if(piedraFrente){
    const x=i%2?1.18:L-1.18
    if(detalle){
     for(let j=0;j<13;j++){
      const a=(j+.5)*L/13
      for(let m=0;m<3;m++){
       const h=(m===0?0:m-.25*(j%2))*.95
       paño(a,bajo+h,.013,L/13-.012,m===2?alero-bajo-h-.015:.932,
        [0xe4d8bd,0xe9decb,0xd6cbb4,0xe7dfce][(3*j+m)%4],33)
      }
     }
    }
    paño(x,3.49,.029,1.74,1.79,0x635950)
    paño(x,3.59,.051,1.43,1.54,vidrio,35)
    caja(x,3.425,.155,1.92,.139,.34,piedra)
    caja(x,5.235,.159,1.98,.153,.34,piedra,0,true)
    for(let m=0;m<3;m++)caja(x,3.59+.185*m,.287,2.03,.072,.066,cal)
    if(detalle){
     for(const t of [-.89,.89])caja(x+t,3.49,.125,.118,1.78,.247,piedra)
     paño(x,3.6,.066,.045,1.5,marfil)
    }
   }else if(frente>.86&&L>2.8){
    cristal(u,3.79,1.72,1.12,0x7e8184)
    for(let j=-3;j<=3;j++)paño(u+j*.22,3.73,.12,.1,.43,cal)
    caja(u,4.14,.106,1.91,.08,.14,cal)
   }else if(patio&&L>4.1){
    if(V>7.5){
     const x=i%2?.85:L-.85
     paño(x,3.54,.049,.92,1.61,piedra,33)
     paño(x,3.62,.075,.53,1.32,0xa1a39c)
     if(detalle)for(let j=1;j<6;j++)paño(x,3.62+.213*j,.091,.53,.019,cal)
     for(let j=0;j<3;j++)caja(x,3.59+.185*j,.128,1.36,.067,.078,cal)
    }else if(V>0){
     cristal(i%2?L-1.47:1.47,3.76,1.73,1.21,0x73685c)
     const x=i%2?1.89:L-1.89
     caja(x,2.87,.11,1.27,2.82,.286,cal,0,true)
     paño(x,5.12,.267,.56,.145,0x989589)
    }else{
     cristal(L*.3,3.68,1.68,1.36)
     cristal(L*.72,3.78,1.64,1.26)
    }
   }else if(L>6&&frente<-.9)for(const x of [.26,.74])cristal(x*L,3.84,1.58,1.18)
   if(detalle&&L>1.2)paño(u,bajo+.16,.021,L,.033,0xd6cfc0)
  }
 }
 muro(b.bajosMarisol[0],false,true)
 muro(b.bajosMarisol[1],false,false)
 muro(b.huella,true)
 techo({...b,h:bajo,invertida98:true},0,cal)
 techo({...b,h:alero},0,nogal)
 centro()
 const x=local(b.x,b.z)[0],v0=11.34,v1=-10.76,L=v0-v1,w=b.w*.5+.21
 // El faldón solo se ve desde arriba. Cerramos el vuelo con madera
 // para que el cielo no se transparente desde los patios.
 plano(x-w,alero-.113,v1,w*2,0,0,0,0,L,0,1,1,0x83563e)
 if(detalle)for(let j=1;j<19;j++){
  const a=x-w+2*w*j/19
  plano(a,alero-.12,v1,.024,0,0,0,0,L,0,1,1,0x58372d)
 }
 // Dos aguas con alero de madera y un remate de tejas a lo largo de la cumbrera.
 for(const t of [-1,1]){
  const u=x+t*w
  plano(u,alero,t===1?v1:v0,-t*w,H-alero,0,0,0,t*L,3,1.65,6,0xffe6cb)
  caja(u-.096*t,alero-.137,.5*(v0+v1),.203,.179,L,0x724432)
  if(detalle){
   for(let j=0;j<41;j++){
    const v=(t>0?v0:v1)-t*j*L/41
    // Boca de cada canal de la primera hilada.
    const e=j%4===1?0xa35337:0x99432d
    plano(u+.04*t,alero-.048,v,0,.074,-t*.243,0,.045,0,0,1,1,e)
    plano(u+.04*t,alero+.031,v-t*.243,0,-.074,-t*.258,0,.045,0,0,1,1,0x783629)
   }
  }
 }
 for(const t of [-1,1]){
  const v=t===1?v0:v1
  plano(x-t*w,alero,v,2*t*w,0,0,t*(w-.01),H-alero,0,0,1,1,cal,.87,0,0,0,-2*t*(w-.01))
  caja(x,alero-.109,v,2*w,.137,.142,nogal)
 }
 caja(x,H-.046,.5*(v0+v1),.145,.109,L,0xa55736)
 if(i===1)conjunto(detalle,marco,plano,caja,cy,avisos)
}

function conjunto(detalle,marco,plano,caja,cy,avisos){
 const y=(x,z)=>nivel(x,z)-cy
 const col=(a,b,k,t,ancho=.07)=>caja(a,b,k,ancho,t,ancho,hierro)
 const frente=(a,b,c,w,h,t,id=0)=>plano(a-w/2,b,c,w,0,0,0,h,0,id,max(1,w/4),1,t,.85)
 // El paño 25 tiene ventanas en el centro. Se usa únicamente una
 // muestra opaca de 180 × 40 píxeles del ladrillo bajo los cristales.
 const aparejo=(x,g,z,w,h)=>{
  if(!detalle)return
  const n=ceil(w/1.64),m=ceil(h/.38)
  for(let j=0;j<n;j++)for(let k=0;k<m;k++)
   plano(x-w/2+j*w/n,g+k*h/m,z,w/n,0,0,0,h/m,0,25,180/496,40/240,0xffccbb,1,264/496,28/240)
 }
 const maceta=(a,b,c,t=.35,tipo=0)=>{
  const radio=t*.55,alto=tipo===2?.489:tipo===1?.527:.354
  const col=tipo===1?0x998d79:tipo===2?0xb46743:0xbc825b
  for(let i=0;i<8;i++){
   const q=-i*PI/4,k=q-PI/4
   const X=cos(q)*radio,Z=sin(q)*radio,U=cos(k)*radio-X,V=sin(k)*radio-Z
   plano(a+X*.68,b,c+Z*.68,U*.68,0,V*.68,X*.32,alto,Z*.32,0,1,1,col,.659,0,0,0,U*.32,V*.32)
   plano(a+X*1.05,b+alto-.055,c+Z*1.05,U*1.05,0,V*1.05,0,.067,0,0,1,1,col,.9)
  }
  plano(a-t*.47,b+alto,c+t*.47,t*.94,0,0,0,0,-t*.94,0,1,1,0x503729)
  if(tipo===2){
   caja(a,b+alto,c,.061,1.236,.059,0x725239)
   for(let k=0;k<3;k++){
    const u=a+(k-1)*.179,v=c+.127*sin(k*2),h=b+alto+.797+.169*(k%2)
    hojas(plano,u,h,v,.433,.419,0,13,k+.4)
    hojas(plano,u,h+.229,v,.317,.313,0,9,k)
   }
  }else hojas(plano,a,b+alto,c,tipo===1?.215:.365,tipo===1?.751:.529,tipo,12,a+c)
 }
 const losa=(x,z,w,d,h,t)=>plano(x-w/2,h,z+d/2,w,0,0,0,0,-d,0,1,1,t)
 // Baldosa clara en el frente de la garita y pavimento en los garajes.
 // La cota se toma en las cuatro esquinas, sin modificar el perfil vial.
 function andén(a,b,v,w,m,n,h,t){
  const A=y(a,v)+h,B=y(b,w)+h,D=y(a,m)+h
  plano(a,A,v,b-a,B-A,w-v,0,D-A,m-v,0,1,1,t,1,0,0,y(b,n)+h-D-B+A,0,v-w+n-m)
 }
 function banco(a,h,v){
  for(let k=0;k<4;k++)caja(a,h+.449,v-.16+.11*k,1.84,.051,.092,madera)
  for(let k=0;k<4;k++)caja(a,h+.56+.096*k,v-.17-.013*k,1.84,.078,.044,madera)
  for(const x of [a-.75,a+.75]){
   for(const z of [v-.16,v+.15])col(x,h,z,.68,.05)
   caja(x,h+.661,v,.058,.052,.392,hierro)
   col(x,h+.51,v-.21,.39,.049)
  }
 }
 function volver(){marco(X,Z,C,S)}
 volver()
 for(let i=0;i<30;i++){
  const x=-24.31+i*1.661,a=linde(x),b=linde(x+1.661)
  andén(x,x+1.661,a+2.911,b+2.911,a-.151,b-.151,.085,0xcac8bc)
  if(detalle){
   andén(x,x+.025,a+2.909,a+2.909,a-.148,a-.148,.099,0xa9a79a)
   for(let j=1;j<=3;j++)andén(x,x+1.661,a+j*.72,b+j*.72,a+j*.72-.021,b+j*.72-.021,.099,0xafa897)
  }
 }
 andén(-1.52,4.22,15.15,15.01,9.29,9.29,.062,0xcfcbbd)
 andén(4.18,8.31,18.18,18.18,16.69,16.69,.069,0xcbc8bc)
 andén(.76,4.22,18.18,18.18,16.69,16.69,.069,0xcbc8bc)
 for(const s of [-1,1]){
  for(let k=0;k<6;k++){
   const u=s*(10.97+2.249*k),a=min(u,u+2.249*s),b=max(u,u+2.249*s)
   andén(a,b,linde(a)-.127,linde(b)-.127,2.49,2.49,.038,0xa69f91)
  }
  const h=patio(s)-cy
  // Solera elevada sobre la zona de estacionamiento, con descanso y escalera
  // independientes en cada lado. Los niveles siguen el desnivel de la 48.
  caja(13.67*s,h-.277,-1.09,21.42,.277,20.82,cal,0,true)
  caja(17.43*s,h-.277,10.64,13.91,.277,2.66,cal,0,true)
  caja(13.67*s,h-6.1,-5.1,21.42,5.823,12.79,gris)
  caja(7.16*s,h-6.1,5.3,8.39,5.823,8.147,yeso)
  caja(24.26*s,h-6.1,5.42,.23,5.823,8.35,yeso)
  caja(2.97*s,h-.022,-1.09,.12,.872,20.82,yeso)
  caja(13.67*s,h,-11.43,21.42,2.86,.21,ladrillo)
  aparejo(13.67*s,h,-11.312,21.42,2.86)
  caja(24.32*s,h,-.44,.12,1.46,22.2,yeso)
  const n=escalones(s),paso=(fin-arranque)/n
  for(let j=1;j<=n;j++){
   const u=arranque+(j-.5)*paso,a=escalera(s,u)-cy,g=y(s*u,10.71)-.15
   caja(s*u,g,10.64,paso+.002,a-g,2.66,cal)
   for(const v of [9.33,11.934])caja(s*u,g,v,paso+.002,a-g+.32,.127,marfil)
   if(detalle)frente(s*u,a-.036,11.98,paso,.023,gris)
  }
  // La división de plazas se toma de los rectángulos de 305.
  const centros=s<0?[-23.39,-20.81,-18.14,-15.47,-12.86]:[13.75,16.4,19.05,21.62,24.37]
  caja(17.86*s,h-4,2.42,13.03,3.726,.18,0x857b70)
  for(const a of centros){
   const bajo=y(a,4.52)
   frente(a,bajo,2.524,1.91,1.97,0x40342e)
   if(detalle){
    frente(a,bajo+.19,2.54,1.79,1.05,0x593a31)
    frente(a,bajo+1.33,2.54,1.75,.56,0x6b7072)
    caja(a,bajo+.048,3.86,1.73,.131,.222,gris)
   }
  }
  for(const a of [11.43,17.86,24.27]){
   const base=y(a*s,10.04)-.15
   caja(a*s,base,10.03,.338,h-base-.275,.43,cal)
   caja(a*s,h-.45,10.03,.62,.17,.52,marfil)
  }
  for(let j=0;j<15;j++){
   const x=(10.65+.865*j)*s,q=y(x,10.65)
   losa(x,10.65,.884,.187,q+.086,hierro)
   if(detalle)for(let m=-2;m<=2;m++)losa(x+m*.144,10.65,.026,.173,q+.1,gris)
  }
  caja(17.44*s,h,11.9,13.92,.153,.128,marfil)
  for(let m=0;m<7;m++){
   const a=(11.473+1.986*m)*s
   caja(a,h+.153,11.9,1.99,.038,.091,gris)
   caja(a,h+.849,11.9,1.99,.051,.088,hierro)
   col(a-.94*s,h+.16,11.89,.691,.04)
   if(m>2)caja(a,h+.157,11.91,1.95,.483,.154,cal)
  }
  if(!detalle)continue
  // Juntas de baldosa, bancos, tiestos y escalón al fondo de los dos pasos.
  const eje=s<0?-13.17:13.32
  for(let j=0;j<=7;j++)losa(eje-1.99+.565*j,.63,.016,19.15,h+.011,gris)
  for(let j=0;j<34;j++)losa(eje,-8.78+.56*j,4.33,.017,h+.013,gris)
  for(let j=0;j<3;j++)caja(eje,h,-10.367-j*.32,4.92,.13*(j+1),2-j*.64,cal)
  banco(eje,h+.02,-8.76)
  for(const [x,z,t,m]of [[-1.64,-6.5,.364,0],[1.69,-7.68,.288,1],[-1.69,.074,.319,0],[1.81,1.84,.328,1],
   [-1.61,-5.85,.289,0],[1.49,-4.93,.377,1],[1.42,-.64,.407,2]])maceta(eje+x,h+.011,z,t,m)
  maceta(eje,h+.39,-10.89,.51,2)
  for(let m=0;m<3;m++)maceta((13.48+m*.68)*s,h,11.39,.4)
 }
 if(detalle){
  const [x,z]=mundo(11.12,5.98)
  marco(x,z,-S,C)
  banco(0,patio(1)-cy+.019,0)
  const [u,v]=mundo(-11.52,-6.34)
  marco(u,v,S,-C)
  banco(0,patio(-1)-cy+.018,0)
  volver()
 }
 // Garita de ladrillo, ventana cuadrada, portillo a su izquierda y reja gris.
 const x=5.895,z=linde(x),a=y(x,z)
 caja(x,a-.24,z-.866,3.47,2.85,1.8,ladrillo)
 aparejo(x,a-.126,z+.043,3.47,2.74)
 frente(6.74,a+.31,z+.064,1.36,2.16,0xe9dcc4)
 frente(5.028,a+1.04,z+.075,1.29,1.18,0x4c3c35)
 frente(5.028,a+1.12,z+.083,1.155,1.032,0x393533,35)
 caja(5.028,a+1.04,z+.09,1.39,.093,.157,gris)
 caja(4.268,a+1.37,z+.101,.12,.262,.141,cal)
 frente(4.268,a+1.435,z+.173,.084,.148,0x42392c)
 caja(x,a+2.613,z-.88,3.69,.13,2.04,gris)
 const baseAviso=a+2.54,altoAviso=.56,letra=.318
 caja(4.025,baseAviso,z+.017,4.22,altoAviso,.302,0xe7d8c3,0,true)
 caja(1.977,a-.085,z,.168,2.637,.204,ladrillo)
 const [bx,bz]=mundo(4.025,z+.181)
 avisos.push({nombre:'CONJUNTO VILLA MARISOL',x:bx,z:bz,y:baseAviso+(altoAviso-letra)*.5,dx:C,dz:S,w:4.01,h:letra,
  colores:[null,0,'#474743'],tipografia:'600',expandir:true,soloTexto:true})
 // Portillo gris abierto contra la reja del lado izquierdo. El paso
 // entre ambas jambas y su aproximación conservan el recorrido original.
 const [u,v]=mundo(2.046,z+.159),c=-.743,o=.6693
 marco(u,v,C*c-S*o,S*c+C*o)
 const w=1.795
 for(const t of [.045,w-.045])caja(t,a+.145,0,.092,2.318,.079,0x989d9d)
 for(const t of [.141,1.118,2.115,2.403])caja(w/2,a+t,0,w,.079,.094,0xadb1ad)
 for(let k=1;k<10;k++)caja(k*w/10,a+.214,0,.047,2.231,.044,0xa8aeab)
 caja(w-.149,a+1.03,0,.137,.188,.133,0x605c58)
 caja(w-.231,a+1.148,.078,.233,.034,.044,0xbab6a9)
 volver()
 for(const [u,v] of [[-24.23,1.926],[7.612,25.55]]){
  const tramos=ceil((v-u)/3.65)
  for(let j=0;j<tramos;j++){
   const w=(v-u)/tramos,t=u+(j+.5)*w,d=linde(t),g=y(t,d)
   caja(t,g-.181,d,w,.451,.162,ladrillo)
   caja(t-w*.5,g-.142,d,.176,2.729,.208,ladrillo)
   for(const h of [.31,2.092])caja(t,g+h,d,w,.072,.074,gris)
   const N=detalle?20:9
   for(let m=1;m<N;m++){
    const A=t+w*(m/N-.5)
    frente(A,g+.239,d+.018,.045,2.081,gris)
    plano(A+.0225,g+.239,d-.018,-.045,0,0,0,2.081,0,0,1,1,gris)
    if(detalle&&m%3===1)plano(A+.0225,g+.239,d+.018,0,0,-.036,0,2.081,0,0,1,1,0x948d81)
   }
  }
 }
}
