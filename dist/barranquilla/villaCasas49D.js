// Carrera 49D de Villa Santos. Alzados de patio en la panorámica de
// La Ría, documentados en norte/villaCasas49D.md. Plantas 1244655639
// y 751899948, © colaboradores de OpenStreetMap.
const eje=-.4418
const tiza=0xf4f3ec,cal=0xeaeae4,hueso=0xe7e5da,gris=0x888881,
 sombra=0x383833,aluminio=0xb0b5b2,azul=0x55717b,madera=0x805440,acero=0x514f47
const fuente='https://cdn2.infocasas.com.uy/repo/img/69cbd11281ee8_infocdn__2dd80556-ddb0-4c7d-aa9d-76ab73c17e24.jpeg'

// La cumbrera va de la calle al patio. Los dos extremos se cierran con
// hastiales verticales. Las franjas de los dos faldones se agrupan en una malla.
function cubierta(d,id,x,y,z,w,h,f,clara){
 const color=clara?0x948c81:0x525866
 d.planta(id+'-hastial',x,y,z,0,1,b=>{
  const n=d.detalle?30:14,t=w*.5/n
  for(const s of [-1,1])for(let i=0;i<n;i++){
   const u=s*t*(i+.5),a=h*(1-(i+.5)/n)
   b(u,a*.5-.032,0,t+.005,a+.065,f,tiza)
   b(u,a+.048,0,t+.008,h/n+.076,f+.36,color)
  }
  b(0,h+.093,0,.219,.153,f+.418,color)
 })
 for(const s of [-1,1]){
  for(const t of [-1,1])d.viga(x,y+h+.078,z+t*(f*.5+.19),x+s*w*.5,y+.078,z+t*(f*.5+.19),.103,tiza)
  d.caja(x+s*w*.5,y-.034,z,.145,.16,f+.376,0,aluminio)
  if(d.detalle)for(let i=0;i<7;i++){
   const u=x+s*(i+.5)*w/14
   const a=y+h*(1-(i+.5)/7)+.118
   d.viga(u,a,z-f*.5-.146,u,a,z+f*.5+.146,.036,clara?0xaca393:0x686e79)
  }
 }
}

function casa(d,id,[x,z],corta){
 d.orientar(x,z,eje)
 const b=(u,y,v,w,h,f,c)=>d.caja(u,y,v,w,h,f,0,c)
 const ancho=corta?10.16:8.7,patio=corta?6.04:12.88,pared=corta?hueso:cal
 function ventana(u,y,v,w,h,s,tono=azul){
  b(u,y,v,w+.168,h+.168,.119,tiza)
  b(u,y,v+s*.071,w,h,.084,tono)
  b(u,y-h*.5-.091,v+s*.075,w+.246,.112,.251,aluminio)
  if(!d.detalle)return
  b(u,y,v+s*.119,.057,h,.042,tiza)
  b(u,y+h*.24,v+s*.119,w,.042,.043,tiza)
  b(u,y+h*.376,v+s*.117,w*.98,h*.196,.019,0x77959a)
  if(y<3)d.cuadricula(u,y,v+s*.162,w,h,acero)
 }
 function jardin(u,v,w,h){
  b(u,.137,v,w,.63,.72,0xc6b698)
  b(u,.451,v,w-.14,.041,.583,0x6d4939)
  for(let i=0;i<4;i++)d.mata(u+(i-1.5)*w*.229,.441,v,h*(i%2 ? .78 : 1),i*1.73,i%2?0x4e6732:0x667838)
 }

 // El segundo piso queda retirado del borde cartográfico del patio.
 const vuelo=corta?3.26:5.78,alto=patio-vuelo
 b(0,1.189,0,ancho,4.212,patio*2,pared)
 b(0,4.772,-vuelo*.5,ancho,2.996,patio*2-vuelo,pared)
 b(0,.099,0,ancho+.047,.786,patio*2+.056,0xbebbb0)
 b(0,3.301,0,ancho+.184,.161,patio*2+.221,tiza)
 b(0,3.393,patio-vuelo*.5,ancho-.084,.061,vuelo,0xb8ad9b)

 if(!corta){
  // El tejado oscuro emerge del lateral de ladrillo. El par de ventanas
  // está bajo la cumbrera y la planta baja tiene un pequeño alero rojizo.
  cubierta(d,id,0,6.26,2.894,9.006,1.928,8.869,false)
  for(const u of [-1.34,1.36])ventana(u,4.911,alto+.035,1.193,1.378,1,0x485360)
  ventana(2.383,1.935,patio+.041,2.162,1.53,1)
  b(-1.561,1.668,patio+.079,2.884,2.426,.186,sombra)
  b(-1.561,1.731,patio+.18,2.671,2.16,.081,azul)
  d.verja(-1.561,1.725,patio+.275,2.681,2.182,.052,0,tiza)
  d.tejado(-1.528,3.421,patio-1.816,5.478,.606,5.485,0xaa533e)
  for(const u of [-4.281,4.281])b(u,3.512,alto+2.93,.162,.325,5.784,tiza)
  b(2.694,3.505,patio,3.203,.324,.167,tiza)
  b(-1.513,3.068,patio+.38,4.838,.17,1.552,tiza)
  jardin(2.342,patio+.535,3.037,1.32)
  for(const u of [-3.543,.473])b(u,1.462,patio+.916,.217,3.23,.212,tiza)
  d.tejado(0,6.278,-7.341,8.957,1.318,11.802,0xb86146)
 }else{
  // Volumen menor. El aguilón ocupa parte del ancho, junto al paño
  // claro que sobresale al lado de la cumbrera.
  cubierta(d,id,-1.696,6.265,-1.646,6.945,1.397,9.263,true)
  b(3.487,6.622,-1.68,3.266,.713,9.037,tiza)
  b(3.512,7.028,-1.68,3.443,.131,9.222,aluminio)
  for(const u of [3.83,2.545])ventana(u,5.076,alto+.073,.739,.852,1)
  ventana(-1.795,4.734,alto+.035,2.327,1.293,1,0x67777a)
  for(const t of [-1,1])b(t*4.981,3.666,alto+1.625,.186,.632,3.388,tiza)
  b(0,3.661,patio,10.027,.616,.151,tiza)
  b(0,4.011,patio,10.178,.101,.236,aluminio)
  b(-2.926,1.662,patio+.042,1.362,2.435,.154,madera)
  b(-2.986,2.993,patio+.413,3.128,.207,1.282,tiza)
  ventana(.3,1.903,patio+.029,1.555,1.235,1)
  ventana(3.07,1.903,patio+.029,1.671,1.235,1)
  jardin(2.455,patio+.556,4.436,.917)
 }

 // La foto no permite leer placas ni ver el acceso. Se mantienen
 // separados los accesos de cada parcela sin una valla común.
 const s=corta?-1:1,puerta=s*2.467,reja=-s*1.635
 b(0,3.158,-patio-.387,ancho+.24,.274,1.141,tiza)
 b(puerta,1.607,-patio-.038,1.922,2.52,.148,sombra)
 b(puerta,1.595,-patio-.132,1.661,2.333,.104,madera)
 b(reja,1.618,-patio-.048,4.712,2.51,.136,sombra)
 b(reja,1.62,-patio-.121,4.567,2.372,.049,0x777970)
 d.verja(reja,1.62,-patio-.182,4.518,2.323,.063,0,corta?tiza:aluminio)
 for(const t of [-1,1]){
  b(reja+t*2.349,1.427,-patio-.128,.247,3.196,.471,tiza)
  b(reja,1.613+t*1.117,-patio-.192,4.552,.083,.083,tiza)
  ventana(t*(corta?2.645:2.13),4.866,-patio-.043,corta?3.124:2.507,1.496,-1)
  if(d.detalle){
   b(reja+t*.04,1.622,-patio-.204,.064,2.323,.072,tiza)
   b(t*(ancho*.5+.096),3.155,alto-.692,.103,6.095,.102,aluminio)
  }
 }
 if(d.detalle){
  b(puerta+s*.619,1.568,-patio-.246,.054,.513,.062,aluminio)
  for(let j=0;j<6;j++)b(puerta,.66+j*.357,-patio-.201,1.512,.298,.043,0x946452)
  d.adoquin(reja,-patio-.717,4.709,1.404,0xc6bcae)
 }
 b(puerta,.099,-patio-.399,2.229,.646,.772,gris)
 b(puerta,.023,-patio-.926,2.306,.526,.371,aluminio)
 for(const t of [-1,1])for(let k=0;k<(corta?2:4);k++){
  const v=alto-(k+.5)*(patio+alto)/(corta?2:4)
  if(k%2===0){
   b(t*(ancho*.5+.018),1.894,v,.095,1.061,1.626,0x516269)
   b(t*(ancho*.5+.074),1.296,v,.219,.127,1.801,tiza)
   if(d.detalle)d.verja(t*(ancho*.5+.131),1.9,v,1.623,1.061,.062,Math.PI/2,aluminio)
  }
  b(t*(ancho*.5+.027),4.84,v,.086,1.258,1.787,azul)
  if(d.detalle){
   b(t*(ancho*.5+.096),4.84,v,.061,1.262,.057,tiza)
   b(t*(ancho*.5+.076),4.174,v,.176,.098,1.958,tiza)
  }
 }
 d.orientar()
}

function vista(id,n,centro,u,v,alturaJuego,corta,alcance){
 const [m,p]=centro,x=m+u*Math.cos(eje)+v*Math.sin(eje),z=p-u*Math.sin(eje)+v*Math.cos(eje)
 return {id,n,dir:'Carrera 49D · entre las calles 102 y 106',fuente,alcance,
  x,z,a:Math.atan2(m-x,z-p),elevacion:-.262,radio:96,ocultar:[centro],
  pisosJuego:2,alturaJuego,dibujar:d=>casa(d,id,centro,corta)}
}
export const villaCasas49D=[
 vista('villa-49d-hastial','Casa de cubierta oscura en la 49D',[-4000.6,-1239.8],-4.439,21.68,8.36,false,
  'Hastial y par de ventanas del patio según panorámica · acceso, bajos y altura estimados'),
 vista('villa-49d-patio','Casa de patio claro en la 49D',[-3975.2,-1232.1],-3.534,15.25,7.83,true,
  'Paño lateral y cubierta de patio según panorámica · acceso, bajos y posición relativa estimados')
]
