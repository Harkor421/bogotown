// Borde de Castilla Vieja. Documentación y límites en norte/villaCastilla.md.
// Plantas del mapa y pisos del registro. Pendientes las fotos del frente,
// de las cubiertas y de la portería. No se define un segundo acceso al recinto.
import {cota} from './terreno.js'
const {cos,sin,atan2,hypot}=Math
const X=-3248,Z=-1163.7,A=-.465,C=cos(A),S=sin(A)
const punto=(u,v)=>[X+C*u+S*v,Z-S*u+C*v]
const cal=0xf1eee6,piedra=0xdfd9cb,sombra=0xada99e,humo=0x55595b,
 gris=0x818784,marco=0xc3c4bd,techo=0xadafa9
const vidrios=[0x516672,0x778484,0x65777a,0x455960,0x869497]

// Lados ortogonales en el plano de la manzana. Se dejan unos 20 cm
// para los salientes dentro de cada contorno. +v apunta a la carrera 50.
const bloques=[
 // 751607584
 [[-3283,-1163.3],[
  [-20.54,5.5],[-30.89,5.5],[-30.89,11.89],[-33.04,11.89],[-33.04,9.98],
  [-36.14,9.98],[-36.14,11.89],[-41.58,11.89],[-41.58,21.51],
  [-29.5,21.51],[-29.5,26.54],[-20.54,26.54]
 ]],
 // 751607591
 [[-3270.2,-1186.4],[
  [-24.53,-20.43],[-24.53,-18.79],[-27.56,-18.79],[-27.56,-14.74],
  [-40.17,-14.74],[-40.17,-5.75],[-29.56,-5.75],[-29.56,-.08],
  [-22.58,-.08],[-22.58,-1.1],[-19.77,-1.1],[-19.77,-20.43]
 ]]
]

// Las franjas de cubierta y los muros se obtienen del mismo contorno.
// Se respetan también los entrantes pequeños que dan al patio entre las L.
function bloque(d,[centro,p]){
 d.orientar(X,Z,A)
 const dy=cota(...centro)-cota(X,Z),paso=3.12,H=4*paso
 const b=(x,y,z,w,h,l,c,a=0)=>d.caja(x,y+dy,z,w,h,l,a,c)
 const niveles=[...new Set(p.map(q=>q[1]))].sort((a,b)=>a-b)
 for(let i=1;i<niveles.length;i++){
  const v=niveles[i-1],f=niveles[i]-v,z=v+f/2
  const cortes=[]
  for(const [k,[u,t]] of p.entries()){
   const e=p[(k+1)%p.length][1]
   if((t>z)!==(e>z))cortes.push(u)
  }
  cortes.sort((a,b)=>a-b)
  for(let j=0;j<cortes.length;j+=2){
   const w=cortes[j+1]-cortes[j],x=cortes[j]+w/2
   b(x,H/2-.5,z,w,H+1,f,piedra)
   b(x,H+.035,z,w,.07,f,gris)
  }
 }
 for(const [k,[x,z]] of p.entries()){
  const [u,v]=p[(k+1)%p.length],l=hypot(u-x,v-z)
  const c=(u-x)/l,s=(z-v)/l,a=atan2(s,c)
  const cara=(t,y,r,w,h,f,color)=>b(x+c*t+s*r,y,z-s*t+c*r,w,h,f,color,a)
  cara(l/2,-.227,.026,l+.034,1.376,.061,sombra)
  cara(l/2,H+.135,.012,l+.045,.403,.141,cal)
  cara(l/2,H+.35,.018,l+.083,.061,.193,marco)
  const n=Math.floor(l/2.65)
  if(!n)continue
  const ancho=l/n,w=Math.min(ancho*.546,2.129)
  // Acabado provisional. Sin numeración, portones ni balcones inventados.
  for(let j=0;j<4;j++){
   const y=j*paso+1.674
   for(let i=0;i<n;i++){
    const m=ancho*(i+.5),vidrio=vidrios[(k+i*3+j*2)%vidrios.length]
    cara(m,y,.024,w+.186,1.584,.073,cal)
    cara(m,y,.077,w,1.395,.043,vidrio)
    if(!d.detalle)continue
    cara(m,y-.754,.081,w+.276,.104,.17,marco)
    cara(m,y+.716,.073,w+.158,.066,.128,humo)
    cara(m,y,.113,.042,1.392,.037,marco)
    cara(m,y+.311,.115,w,.04,.037,marco)
   }
  }
 }
 d.orientar()
}

// Sufijo OSM 751607xxx, centro, ancho y fondo visibles de cada cubierta.
// El registro inmobiliario no permite asignar plazas individuales ni probar
// que todas sean de aparcamiento. No se pintan cajones o señales de acceso.
const piezas=[
 [569,-3272.6,-1152.5,4.06,3.36],
 [567,-3267.8,-1150.2,4.92,3.08],
 [570,-3263.2,-1147.8,4.04,3.28],
 [571,-3258.5,-1145.6,4.19,3.6],
 [572,-3254.1,-1143.4,3.46,3.43],
 [573,-3247.6,-1140.5,8.53,3.37],
 [574,-3241.1,-1137.6,3.64,3.05],
 [575,-3236.9,-1135.5,4.19,3.32],
 [576,-3230.3,-1132.3,9.19,3.56]
]
function cubiertas(d){
 for(const [,x,z,w,f] of piezas){
  d.orientar(x,z,A)
  const b=(u,y,v,l,h,r,c)=>d.caja(u,y,v,l,h,r,0,c)
  const n=w>7?2:1
  b(0,3.024,0,w,.138,f,techo)
  b(0,-.153,0,w-.11,.833,f-.11,sombra)
  // Dos apoyos por costado y un pórtico intermedio en los dos tramos largos.
  for(const s of [-1,1]){
   const v=s*(f/2-.159)
   b(0,2.841,v,w-.041,.228,.12,gris)
   for(let j=0;j<=n;j++){
    const u=(j/n-.5)*(w-.352)
    b(u,1.396,v,.134,3.046,.141,humo)
    if(d.detalle){
     b(u,.417,v,.204,.337,.219,marco)
     b(u,2.773,v,.261,.079,.185,marco)
    }
   }
   b(s*(w/2-.098),2.923,0,.082,.193,f-.048,marco)
  }
  // Sombra de las lamas hacia la calle, sin prolongar el cerramiento
  // entre piezas ni invadir el pasillo interior o el andén de la 50.
  const r=f/2-.257
  b(0,.563,r,w-.273,.731,.108,piedra)
  b(0,.945,r,w-.22,.083,.141,cal)
  if(d.detalle){
   for(let j=0;j<9;j++)b(0,1.091+.196*j,r,w-.285,.083,.067,gris)
   const m=Math.ceil(w/.349)
   for(let j=1;j<m;j++)b((j/m-.5)*w,3.101,0,.033,.032,f-.033,marco)
   b(0,3.015,f/2-.042,w,.141,.075,cal)
  }else for(let j=0;j<4;j++)b(0,1.232+.411*j,r,w-.285,.168,.072,gris)
 }
 d.orientar()
}

function vista(u,v,x,z,elevacion){
 const [m,n]=punto(u,v),[a,b]=punto(x,z)
 return {x:m,z:n,a:atan2(a-m,n-b),elevacion,radio:112}
}

export const villaCastilla=[
 {id:'villa-98b-bloques',n:'Bloques de la calle 98B',dir:'Calle 98B #50-48 · ubicación probable',
  fuente:'https://valortotal.com.co/edificio/barranquilla/calle-98b-50-48',
  alcance:'Plantas y cuatro pisos documentados · correspondencia probable, fachadas pendientes de foto',
  ...vista(-45.55,-26.3,-36,-1.8,-.227),alturaJuego:12.86,pisosJuego:4,
  ocultar:bloques.map(([centro])=>centro),dibujar(d){for(const p of bloques)bloque(d,p)}},
 {id:'villa-castilla-cubiertas',n:'Cubiertas de la carrera 50',dir:'Manzana de Castilla Vieja · Villa Santos',
  fuente:'https://valortotal.com.co/edificio/barranquilla/conjunto-castilla-vieja',
  alcance:'Nueve huellas · uso, alturas y materiales pendientes de foto',
  ...vista(38.11,28.62,22.57,21.73,-.014),alturaJuego:3.117,pisosJuego:1,
  ocultar:piezas.map(([,x,z])=>[x,z]),dibujar:cubiertas}
]
