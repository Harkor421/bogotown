// Los dos lados de la calle 109 frente a Santoral. Referencias en
// norte/villaFrente50.md. Plantas de © colaboradores de OpenStreetMap.
// Las fotos muestran el remate y parte de la terraza. Los accesos se estiman.
import {cota} from './terreno.js'
const {cos,sin,atan2,PI}=Math
const cal=0xf4f1ea,hueso=0xe8e2d6,arena=0xdac8b3,teja=0xb86247,
 plata=0xc4c5c1,cemento=0x9d9e98,grafito=0x545d60,vidrio=0x4b6268,
 oscuro=0x373f43,madera=0x815944
// Centro, normal, ancho y fondo. Los dos últimos cuerpos miran a vías distintas.
const frentes=[
 [707107797,-4159.4,-1525.6,2.676435,24.82,13.46],
 [707107807,-4203.7,-1541.7,2.710996,18.5,13.64],
 [707107806,-4216.3,-1547.6,2.691951,7.007,11.99],
 [707107808,-4209,-1528.1,1.114466,13.698,18.875]
]
const punto=([,x,z,a],u,v)=>[x+cos(a)*u+sin(a)*v,z-sin(a)*u+cos(a)*v]
function vivienda(d,p){
 const [id,x,z,a,w,k]=p
 const l=-w*.5,r=w*.5,f=k*.5
 const base=cota(x,z),nivel=(u,v)=>cota(...punto(p,u,v))-base
 const b=(u,y,v,m,h,e,t,s)=>d.caja(u,y,v,m,h,e,0,t,s)
 d.orientar(x,z,a)
 function vano(u,y,v,m,h=1.39){
  b(u,y,v+.019,m,h,.067,oscuro)
  b(u,y,v+.06,m-.092,h-.11,.04,vidrio)
  d.perfiles(u,y,v+.096,m-.107,h-.118,.054,m>3.24?5:3,false,plata)
  if(d.detalle)b(u,y-h*.5-.047,v+.077,m+.12,.086,.21,cal)
 }
 function ingreso(u,m){
  const y=nivel(u,f+.382)
  b(u,y+1.145,f+.032,m+.28,2.325,.174,grafito)
  b(u,y+1.098,f+.129,m,2.216,.052,madera)
  b(u,y+2.325,f+.226,m+.449,.137,.51,cal)
  b(u,y-.026,f+.189,m+.21,.217,.444,plata)
  if(d.detalle){
   b(u+.343*m,y+1.137,f+.201,.074,.447,.102,plata)
   b(u,y+2.062,f+.162,m-.056,.226,.04,oscuro)
  }
 }
 function frente(tono,alto){
  b(0,(alto-1.28)*.5,0,w,alto+1.28,k,tono)
  b(0,3.081,f+.024,w,.16,.127,cal)
 }
 function plano(y,t){
  b(0,y-.185,0,w,.37,k,t)
  b(0,y-.129,0,w-.42,.309,k-.42,cemento)
 }
 // Fila de huecos oscuros entre el dintel y el antepecho de la terraza.
 function terraza(u,v,m,y,h,viga){
  const frente=v+1.417
  b(u,y+.083,v+.736,m+.243,.166,1.492,hueso)
  b(u,y+.455,frente,m+.187,.687,.146,cal)
  b(u,y+h-.144,v+.742,m+.28,.288,1.533,viga)
  for(const s of [-1,1]){
   b(u+s*(m/2-.041),y+h/2,frente-.051,.238,h,.217,cal)
   b(u+s*(m/2-.064),y+.456,v+.722,.181,.724,1.434,cal)
  }
  for(const s of [-.3,0,.3]){
   vano(u+s*m,y+h*.52,v,m*.279,h-.697)
   if(s)b(u+s*m*.5,y+h/2,frente-.114,.159,h-.088,.162,cal)
  }
  if(d.detalle){
   b(u,y+.983,frente,m,.053,.057,grafito)
   for(let i=-6;i<=6;i++)b(u+i*m/13,y+.882,frente,.039,.222,.04,grafito)
  }
 }
 if(id===707107797){
  // Cubierta gris y esquina blanca. El borde alto retorna hacia la 109.
  frente(hueso,6.157)
  ingreso(6.23,1.41)
  for(const u of [-9.224,-5.098,-.712,3.088,9.66]){
   vano(u,1.643,f,2.461)
   vano(u,4.646,f,2.815,1.561)
  }
  b(0,6.168,0,w+.092,.235,k+.115,cal)
  b(-7.722,7.616,0,9.376,2.834,k,cal)
  b(4.688,7.61,-.801,15.444,2.827,k-1.602,hueso)
  for(const u of [-10.066,-5.602])vano(u,7.675,f,2.907)
  terraza(4.706,f-1.602,15.1,6.158,2.958,cal)
  b(0,9.077,0,w+.108,.311,k+.099,cal)
  b(0,9.292,0,w-.032,.136,k-.009,grafito)
  if(d.detalle)for(let i=-5;i<=5;i++)b(i*2.19,9.359,0,.056,.015,k-.048,cemento)
  d.orientar(x,z,a+PI/2)
  for(const u of [-3.856,.301,4.231])for(const y of [1.49,4.648])vano(u,y,r,2.324)
  vano(-2.432,7.637,r,3.514,1.757)
  vano(2.583,7.652,r,2.837,1.796)
  b(0,6.223,r+.068,k,.251,.184,cal)
 }else if(id===707107807){
  // La teja cubre solo parte de la losa. Al fondo se distingue otra
  // superficie clara, de la casa que da hacia el solar de la 109.
  frente(arena,3.06)
  b(0,4.401,-.769,w,2.704,k-1.538,arena)
  ingreso(-7.211,1.396)
  for(const u of [-3.858,.317,4.363,7.617])vano(u,1.446,f,u>7?1.892:2.483)
  terraza(.15,f-1.538,13.337,3.053,2.715,arena)
  for(const u of [-8.071,8.113])vano(u,4.452,f-1.538,1.553)
  b(0,5.831,0,w,.222,k,plata)
  b(0,5.974,0,w-.26,.083,k-.29,cemento)
  d.tejado(.313,5.992,3.306,14.844,.806,6.814,teja)
  d.orientar(x,z,a-PI/2)
  for(const u of [-4.167,-.638,3.623]){
   vano(u,1.47,r,2.375)
   vano(u,4.44,r,2.236)
  }
  b(0,3.084,r+.044,k,.192,.19,cal)
 }else if(id===707107806){
  frente(hueso,5.87)
  ingreso(-1.534,1.238)
  vano(1.468,1.635,f,2.461)
  vano(.123,4.623,f,4.372,1.561)
  b(-2.983,3.027,f+.087,.346,5.926,.18,plata)
  plano(6.214,hueso)
 }else{
  frente(cal,5.87)
  ingreso(.354,1.517)
  for(const u of [-4.079,4.054]){
   vano(u,1.493,f,2.689)
   vano(u,4.57,f,3.911,1.446)
  }
  b(.354,4.376,f+.054,1.393,2.67,.188,arena)
  plano(6.214,cal)
 }
}
function tramo(id,n,dir,nums,ini,vistas,alcance){
 const plantas=nums.map(i=>frentes[i]),p=plantas[0]
 const [u,v,s,t,elevacion]=ini,[x,z]=punto(p,u,v),[a,b]=punto(p,s,t)
 return {
  id:'villa-'+id,n,dir:dir+' · Villa Santos',radio:117,x,z,a:atan2(a-x,z-b),elevacion,
  ocultar:plantas.map(t=>t.slice(1,3)),alcance,
  fuente:nums[0]===3?'https://www.openstreetmap.org/way/707107808':
   'https://www.constructorabolivar.com/avance-de-obra/barranquilla/castellana-51',
  perspectivas:vistas.map(([vista,nombre,U,V,h,S,D,y,campo])=>{
   const [cx,cz]=punto(p,U,V),[tx,tz]=punto(p,S,D)
   return {vista,nombre,origen:p.slice(1,3),ojo:[cx,h,cz],
    rumbo:atan2(tx-cx,cz-tz),inclinacion:atan2(h-y,Math.hypot(tx-cx,tz-cz)),campo}
  }),
  dibujar(d){for(const p of plantas)vivienda(d,p);d.orientar()}
 }
}
export const villaFrente50=[
 tramo('terraza-108','Balcón blanco frente a Santoral','Carrera 50 entre calles 108 y 109',[0],
  [16.76,8.36,5.27,6.723,-.168],[
   ['balcon','Paños en sombra',12.08,16.31,10.885,4.151,6.306,7.656,60],
   ['cubierta','Desde Villa Santoral',13.812,56.127,26.353,1.127,1.424,8.171,33]
  ],'Detalle probable de la terraza y la cubierta gris. El arbolado tapa buena parte de los bajos.'),
 tramo('teja-109','Terraza bajo la teja','Carrera 50 entre calles 109 y 110',[1,2],
  [-12.691,10.228,-5.191,6.811,-.184],[
   ['esquina','La esquina hacia la 109',-15.311,15.316,9.141,-1.263,5.915,4.861,55],
   ['losa','Terraza y volumen vecino',6.643,35.612,19.534,2.838,1.653,5.833,47]
  ],'Parte alta de la esquina según tres vistas oblicuas. El volumen angosto contiguo y los accesos se estiman.'),
 tramo('retorno-109','Casa junto al solar','Calle 109 hacia la carrera 50',[3],
  [-.051,13.665,.289,9.437,-.104],[
   ['fondo','Los dos cuerpos de esquina',3.286,20.074,16.085,.868,1.448,4.471,64]
  ],'Pieza independiente hacia la 109. Posición y altura según el mapa. La fachada está pendiente de foto.')
]
