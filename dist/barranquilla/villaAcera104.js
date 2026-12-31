// Los dos lados de la manzana de Equus. Contornos © colaboradores de
// OpenStreetMap, ODbL. Ver norte/villaAcera104.md para retiros e indicios.
// Sin placas ni fotografías individuales sobre las ventanas o los accesos.
import {cota} from './terreno.js'
import {casa,marfil,acero,alum} from './villaCasas49C.js'
const {cos,sin,hypot,atan2}=Math
const gres=0xb88360,arena=0xc1ad93,madera=0x83604f,hoja=0x547242
// OSM, visita, referencia, mano, fondo del acceso, llegada y planta.
const tramo=[
 [751939633,'103-fondo-49e','Casa del retiro largo','Calle 103 entre Equus y el 49E-89',
  0xead9c1,1,11.137,[-3842.509,-1331.946],-3864,-1341.47,[[-8.1,5.27],[1.2,9.47],[8.1,-5.23],[-1.2,-9.53]]],
 [751939634,'104-cuatro-2','Frente del antejardín central','Calle 104 entre las carreras 49E y 50',
  0xebded1,-1,5.297,[-3895.441,-1358.747],-3880.05,-1351.85,[[-9.05,2.75],[3.75,8.65],[9.05,-2.75],[-3.75,-8.65]]],
 [751939637,'104-cuatro-3','Casa del frente más ancho','Calle 104 hacia la carrera 50',
  0xdfc9ab,1,3.487,[-3888.781,-1373.918],-3874.38,-1367.45,[[-10.82,4.75],[3.38,11.25],[10.78,-4.75],[-3.32,-11.25]]],
 [751939638,'104-cuatro-4','Esquina hacia la 50','Calle 104 con carrera 50',
  0xe9d6c5,-1,3.927,[-3881.503,-1390.497],-3865.98,-1383.55,[[-10.02,1.55],[5.28,8.55],[10.08,-1.55],[-5.32,-8.55]]],
 [753677204,'104-cuatro-1','Casa junto a Caminos de Alcázar','Calle 104 después del 49E-30',
  0xdbd6ce,-1,4.337,[-3903.215,-1341.038],-3890.07,-1335.18,[[-8.03,5.28],[1.17,9.48],[8.07,-5.22],[-1.23,-9.52]]]
]

function alzado({caja:b,d,u,v},n,w,s,nivel){
 const puerta=w*(.5-s*.057),porton=w*(.5+s*.274)
 const H=nivel(puerta,.21),Y=nivel(porton,.18)
 const mirador=w*(s===1?.125:w>16?.875:5/6)
 const an=w>16?w/4:w/3
 const l=an*.841
 if(n===633||n===637){
  const f=n===633?2.291:1.115
  // Los pilares dejan libre el acceso junto al costado del portón.
  for(const k of [-1,1]){
   const x=porton+k*2.564
   d.caja(u+x,1.104,v+f,.294,3.437,.284,0,arena,'lajas')
   b(x,2.735,f,.368,.172,.392,marfil)
  }
  b(porton,2.914,f*.519,5.502,.197,f+.348,marfil)
  b(porton,2.796,f+.166,5.478,.061,.102,alum)
  if(d.detalle){
   for(let j=0;j<13;j++)b(porton+(j-6)*.414,2.792,f*.479,.073,.075,f-.167,gres)
  }
 }else{
  b(porton,Y+2.611,.306,3.776,.161,.703,n===204?arena:marfil)
  for(const r of [-1,1])b(porton+r*1.741,Y+1.232,.123,.145,2.724,.302,marfil)
 }
 // Las medianeras próximas conservan la posición de cada extremo.
 const reja=w*(.5-s*.32),luz=Math.min(3.72,w*.239)
 if(n===634||n===638){
  d.caja(u+puerta-s*1.204,H+1.288,v+.233,.377,2.987,.438,0,arena,'lavado')
  const x=mirador+s*an
  for(const k of [-1,1]){
   const dx=x+k*an*.338
   b(dx,4.821,.193,.181,1.811,.417,marfil)
   if(d.detalle)b(dx,4.824,.422,.138,1.752,.083,madera)
  }
  b(x,3.896,.201,an*.721,.157,.471,marfil)
  for(const k of [-1,1])b(reja+k*luz*.383,1.644+H,.264,.295,1.559,.121,gres)
 }else{
  b(mirador,5.918,.591,l+.177,.173,1.238,marfil)
  for(const k of [-1,1]){
   b(mirador+k*l*.467,5.037,.768,.117,1.623,.132,marfil)
   b(mirador+k*l*.467,5.697,.538,.13,.217,.706,arena)
  }
 }
 if(d.detalle){
  d.perfiles(u+reja,1.653+nivel(reja,.048),v+.274,luz-.101,1.41,.056,5,false,n===633?madera:acero)
  const m=puerta+s*1.123
  b(m,H+1.834,.144,.193,.374,.297,alum)
  b(m,H+1.844,.298,.148,.272,.097,0xefd8aa)
 }
 const f=n===633?9.73:n===637?2.804:n===638?3.223:3.792
 const y=nivel(reja,f)+.328,L=luz+.34
 b(reja,y-.455,f,L,.905,.682,n===634?gres:marfil)
 b(reja,y+.025,f,L-.138,.065,.55,0x634638)
 for(let j=0;j<5;j++){
  const x=reja+L*(j-2)*.166
  d.mata(u+x,y+.039,v+f,.526+.156*sin(n+1.927*j),.632*j,j%2?hoja:0x66813f)
 }
 if(n!==633)return
 // El acceso de la 103 queda a más de quince metros del asfalto. El
 // segundo tramo de adoquines se replantea sobre el desnivel del jardín.
 d.adoquin(u+porton,v+12.492,4.817,2.684,0xb5b0a4)
 d.adoquin(u+puerta,v+12.492,1.616,2.684,0xcdbfa9)
 for(const f of [3.092,5.304,7.516]){
  const y=nivel(reja,f)
  b(reja,y-.341,f,L,.718,1.908,0xa59681)
  if(d.detalle){
   b(reja,y+.021,f,L-.104,.094,1.827,0x70904d)
   for(let j=-1;j<=1;j++)d.mata(u+reja+j*.83,.063+y,v+f,.831-.139*j,j,hoja)
  }
 }
}
function vivienda([osm,id,n,dir,t,s,f,calle,x,z,p]){
 const k=osm%1000,i=k===633?1:3
 const [a,b]=p[i],[m,r]=p[(i+1)%4],ancho=hypot(m-a,b-r)
 const A=atan2(b-r,m-a),C=cos(A),S=sin(A)
 const pos=(u,v)=>[x+a+C*u+S*v,z+b-S*u+C*v]
 const [X,Z]=pos(ancho*.792,13.388)
 const q={x,z,p,pisos:2,filas:2,h:6.24,t,ancho,frentePropio:i}
 const fuente='https://www.openstreetmap.org/way/'+osm
 const nota='Dos niveles del mapa. '+(k===638?'Posible frente sobre la 104. ':'')+
  'Accesos, vanos, jardín y materiales estimados. Sin foto propia.'
 const vistas=[]
 if(k===634)vistas.push(['cuatro-104','De la 50 a Caminos de Alcázar',
  1.618,10.448,26.743,ancho*.38,-.329,.282,84.83])
 if(k===633)vistas.push(['retiro-103','La distancia hasta la 103',
  -6.242,9.193,19.975,ancho*.427,.872,.302,59.043])
 if(k===638)vistas.push(['esquina-50','El lateral de la carrera 50',
  -9.979,4.232,7.786,2.724,-1.291,.076,64.823])
 return casa(q,id,n,dir,fuente,nota,calle,[X,20.437,Z],f,s,g=>{
  const nivel=(u,v)=>cota(...pos(u,v))-cota(x,z)
  alzado(g,k,ancho,s,nivel)
 },vistas)
}
export const villaAcera104=tramo.map(vivienda)
