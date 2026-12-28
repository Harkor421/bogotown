// Carrera 47 y calle 101B, Villa Santos. Cada alzado se orienta con el
// borde de su propia planta. El eje local +Z mira hacia el andén.
import {cota} from './terreno.js'
const {cos,sin,atan2}=Math
const marfil=0xf1eee4,piedra=0xcebda7,vidrio=0x4e6877,oscuro=0x263c48,
 aluminio=0xadb9b7,arcilla=0xbe7450,blanco=0xf3efe6,plomo=0x4a4944
function construir(d,x,z,a){
 d.orientar(x,z,a)
 const C=cos(a),S=sin(a)
 const piso=(u,v)=>cota(x+C*u+S*v,z-S*u+C*v)-cota(x,z)
 const b=(u,y,v,w,h,f,t=marfil)=>d.caja(u,y,v,w,h,f,0,t)
 function cristal(u,y,v,w,h,n,t=vidrio){
  b(u,y,v,w,h,.11,t)
  if(!d.detalle)return
  for(let j=1;j<n;j++)b(u+w*(j/n-.5),y,v+.067,.048,h,.046,aluminio)
  b(u,y-h*.5,v+.046,w+.07,.054,.14,aluminio)
 }
 function panel(u,y,v,w,n,t='#f7f3e7',tipo='500'){
  d.panel(u,y,v,0,w,w*.137,'vs3-'+n,g=>{
   g.textAlign='center';g.textBaseline='middle'
   g.font=tipo+' 106px system-ui';g.fillStyle=t;g.fillText(n,512,65,989)
  })
 }
 function jardin(u,v,w,y,color){
  b(u,y-.71,v,w,1.39,.73,0xab9d8e)
  b(u,y+.008,v,w+.06,.09,.8,0xddd1b9)
  b(u,y+.17,v,w-.09,.35,.67,0x4d6a30)
  if(!d.detalle)return
  for(let i=.15;i<w;i+=.29){
   const s=u+i-w*.5,h=y+.32+.095*cos(i*6.2)
   d.esfera(s,h,v,.24,.24,.37,i%1<.41?0x516b35:0x355427)
   if(i%1<.68)d.esfera(s,h+.135,v+.19,.096,.083,.124,color)
  }
 }
 function escalera(u,v,w,y,n,p=.35){
  const h=(y-piso(u,v+n*p))/n
  for(let j=0;j<n;j++){
   const t=y-h*j
   b(u,t-1,v+(j+.5)*p,w,2,p+.009,0xd2c1ab)
   if(d.detalle)b(u,t-.011,v+(j+1)*p,w,.026,.033,0xf3e4cf)
  }
 }
 function baranda(u,y,v,w,n,color){
  b(u,y+.52,v,w,.99,.068,color)
  if(!d.detalle)return
  b(u,y+1.05,v,w+.08,.055,.09,aluminio)
  for(let i=0;i<=n;i++)b(u+w*(i/n-.5),y+.54,v+.04,.047,1.04,.044,aluminio)
 }
 return {b,cristal,jardin,escalera,panel,baranda,piso}
}

// La foto frontal registra las dos torres. El zócalo de dos alturas y los
// paños verticales dejan el paso central de Bio Banús bajo una pérgola.
function banus(d){
 const {b,cristal,panel,escalera,jardin}=construir(d,-3999,-1110.5,-.499)
 const alto=49.25,claro=0xe3d9c6,bronce=0x73523e
 b(0,alto*.5-1,-.85,31.88,alto+2,16.39,piedra)
 b(0,alto+.29,-.58,32.14,.58,16.99,claro)
 b(.64,alto+1.13,-4.23,8.46,2.19,5.67,piedra)
 b(0,27.91,7.63,14.55,42.66,.73,0xb8a995)
 for(const s of [-1,1]){
  // Los dos extremos de la torre no tienen el mismo material.
  const color=s===1?arcilla:piedra
  b(s*14.1,27.9,8.18,3.91,42.7,1.75,color)
  b(s*6.61,27.9,8.42,1.18,42.7,1.36,claro)
  b(s*11.81,27.9,8.12,.72,42.7,1.6,piedra)
  b(s*9.26,27.9,7.39,4.46,42.7,.2,0x927b65)
  for(let i=0;i<14;i++){
   const y=6.55+i*3.05
   cristal(s*14.23,y+1.52,9.081,1.36,1.99,2,i%5?oscuro:vidrio)
   b(s*9.28,y+.021,8.29,4.39,.24,1.73,piedra)
   b(s*9.28,y+.58,9.02,4.35,.94,.192,i%2?0xd2c4ab:0xbca78e)
   b(s*9.28,y+1.11,9.02,4.44,.071,.091,bronce)
   cristal(s*9.28,y+1.32,7.54,3.57,2.39,3,oscuro)
   cristal(s*4.82,y+1.56,8,2.3,1.63,2)
   if(d.detalle){
    for(let k=0;k<3;k++)b(s*15.95,y+1.57,3.3-k*5.02,.104,1.87,1.56,vidrio)
    for(let k=0;k<3;k++)b(s*(3.12+k*4.62),y+1.52,-9.06,3.1,1.71,.11,oscuro)
    b(s*14.11,y,9.056,3.82,.047,.051,0x93775c)
   }
  }
 }
 for(let i=0;i<14;i++){
  const y=6.55+i*3.05
  cristal(0,y+1.42,8.01,6.11,1.78,4,i%3===0?oscuro:vidrio)
 }
 // Ventanas enmarcadas en grupos de dos plantas.
 for(const i of [0,4,8,12]){
  const y=6.55+3.05*i
  for(const s of [-1,1])b(s*3.12,y+3.05,8.74,.53,6.47,1.62,marfil)
  for(const h of [0,3.05,6.1])b(0,y+h+.13,8.74,6.67,.52,1.62,marfil)
  for(const h of [.69,3.74])b(0,y+h,9.31,5.76,1.02,.29,marfil)
 }
 for(const s of [-1,1]){
  b(s*9.59,5.13,8.09,12.74,2.88,1.72,arcilla)
  b(s*9.59,5.57,8.98,12.73,1.47,.13,0xc8ac8f)
  for(let j=0;j<4;j++){
   const u=s*(4.9+j*3.12)
   cristal(u,5.56,9.08,2.74,1.33,3)
   b(u,1.81,7.45,2.91,3.42,.17,oscuro)
   b(u+s*1.41,1.56,8.09,.29,4.29,1.21,claro)
  }
  b(s*2.86,3.25,8.22,.75,6.71,1.81,0xa4937f)
  jardin(s*9.09,11.31,11.91,.66,0xe54732)
 }
 b(0,3.32,7.44,5,6.45,.21,0x332c29)
 cristal(0,2.04,7.62,3.98,2.87,4,oscuro)
 b(0,3.69,7.77,4.16,.33,.42,bronce)
 b(0,6.61,10.33,6.49,.21,5.33,plomo)
 if(d.detalle)for(let i=-9;i<=9;i++)b(i*.323,6.44,10.1,.14,.18,5.02,bronce)
 for(const u of [-3.22,3.22])d.viga(u,6.65,12.91,u,8.09,9.14,.038,plomo)
 escalera(0,8.18,5.16,.93,6,.61)
 b(0,.68,7.85,5.19,.52,.72,0xdfd6c1)
 panel(0,4.53,7.585,3.92,'B I O   B A N Ú S')
 panel(4.55,4.07,9.035,2.32,'102 - 80')
 b(11.06,50.72,5.49,8.41,.19,6.72,plomo)
 for(let i=0;i<=6;i++)b(6.98+1.36*i,50.11,8.74,.116,1.46,.118,plomo)
 d.arbol(-14.65,12.9,5.12,'arbol')
 d.arbol(14.12,12.9,6.11,'arbol')
}

function stilo(d){
 const {b,cristal,panel,jardin,baranda,escalera}=construir(d,-3967.1,-1094.7,-.509)
 b(0,8.75,-.79,15.42,21.5,22.54)
 b(0,1.11,11.22,15.43,5.54,1.85,0x985339)
 b(0,19.74,.11,15.72,.48,24.48)
 b(-1.47,20.36,-3.62,4.65,1.56,5.37,0xd9c09d)
 for(const [u,w,t] of [[-4.67,6.19,marfil],[5.34,4.8,0xd2bda3]]){
  b(u,11.68,11.24,w,15.65,1.65,t)
  for(let i=0;i<5;i++){
   const y=3.9+i*3.12
   cristal(u,y+1.68,12.11,w*.58,1.38,3,i===3?vidrio:oscuro)
   b(u,y+.875,12.17,w*.66,.21,.28,blanco)
   if(d.detalle)b(u,y+.13,12.06,w,.054,.083,0xb2987d)
  }
 }
 for(const u of [-1.54,3.02])b(u,11.71,11.34,.32,15.73,1.95,blanco)
 for(let i=0;i<5;i++){
  const y=3.9+i*3.12
  b(.74,y,11.39,4.83,.31,1.98)
  cristal(.74,y+1.42,10.531,3.77,2.47,3,oscuro)
  baranda(.74,y+.14,12.25,4.22,4,0x659ca0)
  for(const s of [-1,1])for(let j=0;j<4;j++){
   b(s*7.716,y+1.74,6.87-j*4.88,.11,1.49,j%2?1.21:2.4,vidrio)
   if(d.detalle&&s===1)b((j-1.5)*3.72,y+1.74,-12.101,2.37,1.54,.12,oscuro)
  }
 }
 cristal(.62,1.79,12.19,4.46,3.11,5,oscuro)
 b(.62,3.61,13.3,6.33,.38,2.49,blanco)
 b(-4.42,1.89,12.22,4.01,2.09,.28,0x554737)
 panel(-4.42,2.17,12.384,3.93,'S T I L O   K 4 7')
 panel(-4.42,1.42,12.384,2,'102 - 58')
 escalera(.62,12.19,4.88,.52,5,.49)
 jardin(-4.88,13.83,4.97,.36,0xf2ce5d)
 jardin(5.6,13.83,3.88,.63,0xf2ce5d)
 d.arbol(4.29,14.99,4.53,'arbol')
}

// Bijao. Se conocen directamente el acceso, la cara inferior del primer
// balcón y la jardinera. Los niveles altos se estiman a partir del primero.
function bijao(d){
 const {b,cristal,panel,jardin,escalera,baranda}=construir(d,-3608.8,-1348.3,-2.046)
 b(0,10.2,-.84,14.4,24.4,16.14,blanco)
 b(0,22.61,0,14.67,.42,18.11,blanco)
 b(-1.4,23.4,-3.9,5.67,1.98,4.91,0xb7a999)
 b(-1.19,1.98,7.51,7.32,3.46,.58,0x4a706d)
 cristal(-1.29,1.97,7.84,6.97,3.37,4,0x355858)
 b(3.32,1.52,7.64,2.42,4.44,.95,0x988777)
 b(5.85,1.59,7.73,2.69,4.46,1.12,blanco)
 b(5.78,2.01,8.32,1.93,1.79,.1,plomo)
 for(let i=0;i<10;i++)b(5.78,1.22+.174*i,8.4,1.95,.061,.139,aluminio)
 panel(3.35,2.58,8.139,2.21,'B I J A O')
 panel(3.35,2.16,8.139,1.64,'50 - 50')
 escalera(-2.86,7.91,3.63,.59,6,.48)
 b(.64,.03,9.44,.86,1.81,3.05,0x988777)
 jardin(.49,10.62,2.95,.99,0xf6e9c4)
 jardin(3.71,10.35,3.13,.54,0xda387f)
 jardin(-5.96,9.71,1.91,.57,0xf2e5cc)
 if(d.detalle){
  for(let i=0;i<24;i++){
   const u=.48+1.04*cos(i*2.33),y=1.69+.28*sin(i*2.98),v=10.47+.48*sin(i*2.33)
   d.esfera(u,y,v,.39,.32,.39,i%3?0x42602c:0x738641)
   d.esfera(u,y+.24,v+.14,.123,.1,.125,0xfdf0db)
  }
  d.viga(-1.21,1.57,7.98,-1.21,.68,10.67,.042,aluminio)
  for(let j=0;j<3;j++)b(-1.21,1.09-j*.43,8+j*1.31,.055,.94,.054,aluminio)
 }
 for(let i=0;i<6;i++){
  const y=3.8+i*3.1
  for(const s of [-1,1]){
   b(s*3.55,y,8.24,7.24,.36,2.25,blanco)
   cristal(s*3.35,y+1.35,7.282,4.48,2.42,4,0x3c6668)
   baranda(s*3.53,y+.18,9.084,6.78,4,0x58787d)
   b(s*6.98,y+1.57,8.14,.45,3.16,2.04,blanco)
   for(let j=0;j<3;j++){
    b(s*7.218,y+1.55,3.98-j*4.63,.11,1.66,2.01,vidrio)
    if(d.detalle&&j<2)b(s*(1.66+j*3.28),y+1.55,-8.929,2.37,1.71,.11,vidrio)
   }
  }
 }
}

const foto47='https://cl.theinformationspot.com/c/barranquilla/edificio-de-apartamentos/bio-ban%C3%BAs'
function torre(id,n,dir,fuente,residenciaPropia,[u,v,angulo],[lado,distancia,elevacion],modelo,alcance){
 const x=u+cos(angulo)*lado+sin(angulo)*distancia,z=v-sin(angulo)*lado+cos(angulo)*distancia
 return {id:'villa-'+id,n,dir,fuente,residenciaPropia,x,z,elevacion,a:atan2(u-x,z-v),
  radio:115,ocultar:[[u,v]],alcance,dibujar(d){modelo(d);d.orientar()}}
}
export const villaResidencias=[
 torre('bio-banus','Bio Banús','Carrera 47 #102-80',foto47,1001167148,
  [-3999,-1110.5,-.499],[2,31,-.375],banus),
 torre('stilo-k47','Stilo K47','Carrera 47 #102-58',foto47,1001167147,
  [-3967.1,-1094.7,-.509],[-4,29,-.269],stilo,'Vista desde la carrera 47'),
 torre('bijao','Bijao','Calle 101B #50-50',
  'https://www.waze.com/es/live-map/directions/bijao-edificio-calle-101-b-50-50-barranquilla?to=place.w.186908782.1868891213.15897185',
  1002707834,[-3608.8,-1348.3,-2.046],[1,21,-.197],bijao,'Acceso y jardinera')
]
