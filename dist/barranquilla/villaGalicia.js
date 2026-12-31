// Torres de Galicia, calle 105. Ver norte/villaGalicia.md.
// Eje X de fachada hacia la carrera 50. Cada bloque toma su propia cota.
const A=-2.01,cs=Math.cos(A),sn=Math.sin(A)
const arena=0xf0d9ad,cal=0xf0eadc,gris=0xb1b8be,teja=0xa8523c
const perfil=0xece9df,sombra=0x302d2a,tierra=0x584039,piedra=0xd0c5b2
const vidrio=0x30444f,hoja=0x456237
const tramos=[
 // Planta, eje de la hendidura, ancho, medianera posterior, frente, fondo del hueco.
 [[-3889.1,-1479.2],-1.18,19.55,-4.78,4.46,-.61,0x9e4b36],
 [[-3908.2,-1449.4],-1.21,22.46,-6.02,5.84,-2.37,teja],
 [[-3872.3,-1514.9],.09,21.98,-6.37,5.39,3.72,0xb2553b]
]
const punto=([x,z],u,v)=>[x+u*cs+v*sn,z-u*sn+v*cs]
// Once franjas altas sobre el portal en el alzado de la 51B.
// Los pies de las otras dos torres quedan detrás de la galería comercial.
const bandas=11,base=3.68,paso=3.12,alto=38.34

function placa(g){
 g.fillStyle='#e9e1d1';g.fillRect(0,0,1024,128)
 g.textAlign='center';g.textBaseline='middle';g.font='bold 83px Georgia'
 g.fillStyle='#fbf7ec';g.fillText('TORRES DE GALICIA',515,59,990)
 g.fillStyle='#847a6a';g.fillText('TORRES DE GALICIA',511,64,990)
}

// El testero del lado de la 51B alterna una pareja de ventanas con
// una suelta. Se reutilizan los dos tipos de piso por separado.
function nivel(c,cerca,t,j,par){
 const [,e,w,atras,z,f,color]=t,b=w/2
 c(0,.103,(atras+f)/2,w+.13,.212,f-atras+.14,cal)
 // Franja curva entre las dos alas. En el bloque ancho da al frente,
 // en los otros dos se ve desde la calle al mirar dentro del retranqueo.
 c(e,1.759,f+.051,4.37,2.41,.13,0x28343c)
 for(let k=-2;k<=2;k++){
  const v=f+.29-k*k*.064
  c(e+k*.884,1.014,v,.902,1.948,.287,j===2?gris:cal)
  c(e+k*.884,3.005,v,.905,.253,.303,cal)
  if(cerca)c(e+k*.875,2.455,f+.138,.035,.912,.042,sombra)
 }
 for(const s of [-1,1]){
  const borde=e+s*2.302,largo=b-s*borde,u=borde+s*largo/2
  const centro=borde+s*(largo-.877)*.5,an=Math.min(2.894,largo-2.37)
  const anchoClaro=j===2?1.727:1.349
  // Pilastras continuas de ladrillo, franja clara a cada lado y
  // balcón de poco vuelo con montantes oscuros y borde blanco.
  c(u,1.54,(z+f)/2-.776,largo,3.152,z-f+.079,color)
  c(borde+s*.636,1.56,(f+z)*.5,1.274,paso,z-f+.26,color)
  c(s*(b-anchoClaro/2),1.56,z-.85,anchoClaro,paso,1.747,arena)
  for(const lado of [-1,1]){
   const inicio=lado<0?borde:centro+s*an*.5,fin=lado>0?s*(b-anchoClaro):centro-s*an*.5
   c((inicio+fin)/2,1.56,z-.339,Math.abs(fin-inicio),paso,.847,color)
  }
  c(centro,.266,z-.338,an+.026,.534,.844,color)
  c(centro,2.848,z-.337,an+.028,.544,.842,color)
  c(centro,1.543,z-.482,an+.025,2.16,.108,vidrio)
  c(centro,.543,z-.048,an+.263,.178,.978,perfil)
  c(centro,1.243,z+.234,an+.05,.081,.082,sombra)
  for(const k of [-1,0,1]){
   c(centro+k*.329*an,1.559,z-.402,.061,2.031,.095,perfil)
   c(centro+k*.499*an,.914,z+.231,.054,.671,.061,sombra)
  }
  if(cerca){
   c(centro+s*an*.242,1.537,z-.344,an*.336,1.93,.041,par?0x968577:0x6d7476)
   c(centro+s*an*.394,1.539,z-.314,.079,1.951,.041,0xcdc2b2)
   c(centro,.97,z+.234,an,.043,.065,sombra)
   for(const k of [-1,1])c(centro+k*.25*an,.91,z+.232,.037,.65,.042,sombra)
  }
  // Las vistas desde La Ría muestran el retorno de la cara amarilla
  // hacia la 50 y una banda clara saliente con pequeños vanos.
  c(s*(b+.046),1.56,(atras+z)*.5,.172,paso,z-atras,arena)
  c(s*(b+.174),1.56,z-1.171,.43,paso,2.42,j===1?cal:0xdecbb1)
  const vanos=[[z-1.152,1.157,.422],[atras+1.716,1.223,.168]]
  if(par)vanos.push([atras+3.316,1.222,.168],[z-4.671,.58,.168])
  else vanos.push([z-4.651,.541,.168])
  for(const [v,l,x] of vanos){
   c(s*(b+x),1.744,v,.096,l<.66?.662:1.206,l,vidrio)
   if(cerca){
    c(s*(b+x+.069),l<.66?1.387:1.113,v,.172,.096,l+.164,cal)
    if(l>.66)c(s*(b+x+.058),1.753,v,.05,1.194,.051,perfil)
   }
  }
  for(const k of [.214,.642]){
   c(s*b*k,1.623,atras-.059,2.542,1.687,.096,0x34454c)
   c(s*b*k,.785,atras-.133,2.688,.104,.201,piedra)
   if(cerca)c(s*b*k,1.665,atras-.137,.051,1.681,.062,perfil)
  }
 }
}

function torre(d,t,j){
 const [origen,e,w,atras,z,f,color]=t
 d.orientar(...origen,A)
 const b=(u,y,v,a,h,l,c)=>d.caja(u,y,v,a,h,l,0,c)
 b(0,alto*.5-1,(atras+f)/2-.07,w,alto+2,f-atras-.14,cal)
 for(let i=0;i<bandas;i++){
  const y=base+i*paso
  d.planta('villa-galicia-'+j+'-'+(i%2),0,y,0,0,1,emitir=>nivel(emitir,d.detalle,t,j,i%2===0))
  if(!d.detalle)continue
  if((i+2*j)%3===0){
   const s=(i+j)%2===0?-1:1,x=e+s*(2.302+(w/2-s*e-3.179)*.5)
   b(x,y+.817,z+.064,.889,.382,.399,0x934f3c)
   for(let k=-1;k<=1;k++)d.mata(x+k*.272,y+.99,z+.064,.736-k*.103,i+2*k,hoja)
  }
 }
 for(const s of [-1,1]){
  const l=w/2-2.226-e*s,u=s*(w-l)/2
  b(u,1.19,(z+f)*.5-.309,l,5.152,z-f-.071,color)
  b(u,1.771,z-.32,l-.775,2.817,.128,vidrio)
  for(let n=-2;n<=2;n++)b(u+n*(l-.788)/4,1.749,z-.23,.083,2.911,.112,perfil)
  if(d.detalle)d.verja(u,1.674,z-.094,l-.704,2.793,.08,0,perfil)
  b(u,alto-.184,(z+f)*.5,l+.135,.366,z-f+.692,cal)
  b(u,alto+.062,z+.176,l,.321,.16,color)
 }
 b(0,alto+.057,atras+.061,w,.312,.149,piedra)
 const nucleo=j===1?e+3.15:e,h=j===0?1.82:2.791
 b(nucleo,alto+h/2-.075,atras+2.169,4.648,h+.15,3.671,j===1?cal:arena)
 b(nucleo,alto+h+.056,atras+2.169,4.846,.123,3.846,cal)
 if(j===1)b(nucleo,alto+1.095,atras+4.031,.723,.643,.084,vidrio)
 // Vestíbulo alineado con el quiebre frontal. Franjas de sombra bajo el voladizo.
 b(e,1.485,f+.012,4.442,3.881,.28,sombra)
 d.bajoMarquesina(e,1.67,z-.472,4.537,3.896,.138,vidrio)
 for(let k=-2;k<=2;k++)b(e+k*1.108,1.74,z-.353,.073,3.543,.103,perfil)
 b(e,3.351,z+1.269,8.738,.548,3.944,cal)
 d.cieloRaso(e,3.039,z+1.48,7.672,.091,3.291,piedra)
 if(j===0)d.panel(e,3.339,z+3.255,0,4.284,.523,'torres-de-galicia',placa)
 if(d.detalle){
  for(const s of [-1,1]){
   b(e+s*.159,1.446,z-.241,.052,.626,.066,0xdcd9cc)
  }
 }
 // La cota de la 105 está por debajo del vestíbulo.
 const recorrido=j===1?4.73:7.22
 // Adoquín inclinado siguiendo el terreno desde la losa hasta el andén.
 const fin=[17.914,13.121,17.914][j],inicio=z+recorrido-.84
 d.adoquin(e,(inicio+fin)/2,5.887,fin-inicio,0xcbbea9)
 for(const s of [-1,1]){
  d.adoquin(e+s*3.006,(inicio+fin)/2,.141,fin-inicio,0xa78e79)
  const l=fin-z-3.19
  for(let h=0;h<4;h++){
   const v=z+3.096+(h+.5)*l*.25,y=-.045*v
   b(e+s*3.527,y-.097,v,.882,.457,l*.251,0xaa9e87)
   d.esfera(e+s*3.527,y+.267,v,.45,.386,l*.155,0x547936)
   if(d.detalle)d.mata(e+s*3.574,y+.139,v,.747+.199*Math.cos(v),v,hoja)
  }
 }
 for(let i=0;i<4;i++){
  const largo=recorrido*(1-i*.25)
  b(e,-.814+i*.124,z-.529+largo/2,5.694-i*.124,1.105,largo,cal)
  b(e,-.237+i*.124,z-.54+largo,5.706-i*.124,.053,.226,piedra)
 }
 for(const s of [-1,1]){
  const cx=e+s*5.192
  b(cx,-.214,z+1.219,4.218,1.327,2.823,cal)
  b(cx,.429,z+1.227,3.969,.106,2.585,tierra)
  for(let n=-2;n<=2;n++){
   d.mata(cx+n*.686,.48,z+2.041,.86+.154*Math.cos(n+j),s*n,hoja)
   if(d.detalle)d.esfera(cx+n*.692,.957+.124*Math.sin(2*n+j),z+2.241,.193,.128,.234,(j+n)%2?0xc9466f:0xf5deb1)
  }
  if(s<0||j===2)d.arbol(cx,.939+z,8.391+j*.651,'palma')
 }
}

const ids=['villa-galicia','villa-galicia-50','villa-galicia-51b']
function vista(j,n){
 const [o,e]=tramos[j],dist=[28.16,25.144,27.36][j]
 const [x,z]=punto(o,e+[2.53,-1.688,4.07][j],dist),[u,v]=punto(o,e,3.6)
 return {id:ids[j],n,x,z,a:Math.atan2(u-x,z-v),elevacion:j===1?-.389:-.317,
  dir:'Calle 105 #50-58 · Villa Santos',radio:131,
  fuente:'https://www.waze.com/es-419/live-map/directions/torres-de-galicia-calle-105-50-58-barranquilla?to=place.w.186908782.1868825677.15608603',
  alcance:'Frente desde la 106 y costados desde La Ría. Altura estimada por franjas y perspectiva. Distribución interior y pies de dos torres ocultos.'}
}
export const villaGalicia=[{
 // Dos plantas en U tienen el centro fuera del polígono. Anclar en el cuerpo posterior.
 ...vista(0,'Torres de Galicia'),ocultar:tramos.map(t=>punto(t[0],0,t[3]+1.538)),
 pisosJuego:bandas+1,alturaJuego:alto,
 vistasPorHuella:{678023889:ids[1],751951944:ids[2]},
 dibujar(d){tramos.forEach((t,i)=>torre(d,t,i));d.orientar()}
},vista(1,'Torres de Galicia · hacia la 50'),vista(2,'Torres de Galicia · hacia la 51B')]
