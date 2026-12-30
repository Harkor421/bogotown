// Carrera 48 entre las calles 100 y 102. Ver norte/villa48Altos.md.
// Vista parcial junto a Ónix. Sin matrícula, nombre ni portería atribuidos.
const crema=0xe7decb,marfil=0xf6f0df,arena=0xd9ceb8,cal=0xece9e1,
 zocalo=0xb4ac9a,piedra=0xa89b85,gris=0xa8aba6,marco=0x534c44,
 vano=0x3f4240,remate=0x68594a,sombra=0xb5a893
const vidrios=[0x586974,0x718286,0x899592,0x44565d,0x657374,0x929e9a]

// El origen de cada volumen fija la cota de todos sus huecos, incluso
// en la pendiente longitudinal de la carrera 48. El eje +v da a la calle.
function volumen(d,x,z,a){
 d.orientar(x,z,a)
 const b=(u,y,v,w,h,f,c)=>d.caja(u,y,v,w,h,f,0,c)
 function ventanas(u,v,dx,dz,n,pisos,paso,y0=1.64,w=1.72,h=1.4){
  // Huecos inferidos en caras sin registro fotográfico.
  const l=Math.hypot(dx,dz),c=dx/l,s=-dz/l,a=Math.atan2(s,c)
  for(let j=0;j<pisos;j++)for(let i=0;i<n;i++){
   const m=(i+.5)/n,y=y0+j*paso
   const paño=(r,t,b,f,g,color)=>d.caja(u+m*dx+r*s,y+t,v+m*dz+r*c,b,f,g,a,color)
   paño(.023,0,w+.17,h+.17,.08,cal)
   paño(.081,0,w,h,.047,vidrios[(2*i+3*j+n)%6])
   if(!d.detalle)continue
   paño(.094,-h/2-.061,w+.27,.103,.181,gris)
   paño(.111,0,.041,h,.041,cal)
   paño(.11,h*.243,w,.046,.039,cal)
   paño(.083,h/2+.033,w+.173,.059,.111,marco)
  }
 }
 return {b,ventanas}
}

function balaustrada(d){
 const {b,ventanas}=volumen(d,-3806.2,-1047.9,0)
 // 751884086. Ala adelantada junto a Ónix y cuerpo posterior en L.
 // El escalón de unos siete metros se conserva hasta el suelo.
 b(-7.87,4.42,-.75,15.66,11.04,23.16,crema)
 b(7.8,4.42,-3.62,15.68,11.04,17.42,arena)
 b(-7.87,-.09,-.74,15.72,2.12,23.22,zocalo)
 b(7.8,-.09,-3.62,15.71,2.12,17.47,zocalo)
 b(-7.87,9.991,.025,15.72,.131,24.77,gris)
 b(7.8,9.991,-3.62,15.7,.131,17.54,gris)
 // Parapeto de estuco con doble filete oscuro, resalto de esquina
 // y losas de los dos balcones visibles en el lado de Ónix.
 b(-14.51,4.76,11.49,2.38,10.57,1.32,crema)
 b(-7.61,4.65,11.491,3.06,10.79,1.322,crema)
 b(-.97,4.74,11.49,1.86,10.61,1.32,crema)
 b(-7.87,10.272,12.082,15.69,.544,.182,crema)
 b(-7.87,10.569,12.081,15.82,.087,.302,remate)
 for(const u of [-15.605,-.134])b(u,10.199,.051,.163,.457,24.66,crema)
 b(.027,10.225,8.669,.167,.405,7.06,crema)
 b(7.81,10.21,5.001,15.59,.387,.17,arena)
 b(15.506,10.21,-3.584,.171,.387,17.34,arena)
 b(-.076,10.213,-12.231,31.26,.393,.161,arena)
 for(const u of [-11.23,-3.99]){
  // La segunda crujía prolonga el ritmo de la primera. La foto corta
  // la fachada antes de que sea posible contar los vanos completos.
  b(u,10.248,12.226,4.21,.657,.252,crema)
  b(u,10.605,12.231,4.32,.091,.334,remate)
  b(u,9.846,11.59,4.18,.229,1.52,marfil)
  b(u,9.724,12.252,4.28,.057,.266,piedra)
  b(u,.186,11.51,4.18,2.412,1.32,zocalo)
  for(let j=0;j<3;j++){
   const y=1.39+j*2.82
   b(u,y,11.57,4.199,.262,1.52,crema)
   b(u,y+.152,11.576,4.212,.067,1.532,piedra)
   b(u,y+1.45,10.872,3.16,2.44,.11,vano)
   b(u,y+1.45,10.944,2.932,2.31,.057,vidrios[(j+(u<-10?1:3))%6])
   b(u,y+1.45,10.991,.064,2.334,.053,marco)
   if(d.detalle){
    b(u,y+2.497,10.989,2.924,.066,.05,marco)
    for(const s of [-1,1]){
     b(u+s*1.611,y+1.449,10.951,.121,2.54,.182,sombra)
     b(u+s*1.98,y+.609,12.243,.204,.904,.224,marfil)
    }
    b(u,y+2.585,10.996,3.41,.114,.245,marfil)
    b(u,y-.11,12.255,4.176,.083,.233,remate)
   }
   b(u,y+.249,12.24,4.176,.169,.238,marfil)
   b(u,y+1.011,12.241,4.193,.126,.237,marfil)
   if(!d.detalle)b(u,y+.63,12.222,4.1,.68,.097,arena)
   else for(let i=-7;i<=7;i++){
    const x=u+i*.241
    d.tronco(x,y+.63,12.24,.042,.042,.66,marfil)
    d.esfera(x,y+.533,12.24,.083,.176,.083,marfil)
    d.tronco(x,y+.858,12.24,.076,.039,.13,marfil)
    b(x,y+.348,12.24,.144,.107,.144,marfil)
   }
  }
 }
 ventanas(.09,5.09,15.47,0,4,3,2.82,2.766)
 ventanas(15.64,5.09,0,-17.41,4,3,2.82,2.766)
 ventanas(15.6,-12.33,-31.29,0,8,3,2.82,2.766)
 ventanas(-15.7,-12.33,0,19.8,4,3,2.82,2.766)
 ventanas(-.04,11.9,0,-6.7,1,3,2.82,2.766)
 d.orientar()
}

// 751892511. Lado C de la manzana 8. Seis niveles documentados.
// Se usan paños neutros y solo vanos orientativos. Quedan pendientes
// el frente real, la portería y los acabados de este Boreal residencial.
function boreal(d){
 const {b,ventanas}=volumen(d,-3714.1,-1026.6,-.442)
 const paso=3.12,H=paso*6
 b(0,H/2-.65,0,16.18,H+1.3,24.56,0xe0dcd1)
 b(0,-.299,0,16.24,1.79,24.63,gris)
 b(0,H-.076,0,16.27,.19,24.65,cal)
 b(0,H+.041,0,16,.061,24.42,0xa2a5a1)
 for(const s of [-1,1]){
  b(0,H+.16,s*12.233,16.21,.34,.126,cal)
  b(s*8.025,H+.16,0,.126,.34,24.43,cal)
  b(0,H+.363,s*12.234,16.28,.066,.183,gris)
  b(s*8.026,H+.363,0,.183,.066,24.36,gris)
  ventanas(-s*8.075,s*12.28,s*16.15,0,4,6,paso,1.835,2.39,1.64)
  ventanas(s*8.09,s*12.26,0,-s*24.52,6,6,paso,1.835,1.76,1.47)
 }
 d.orientar()
}

export const villa48Altos=[
 {id:'villa-48-balaustres',n:'Balcones junto a Ónix 48',dir:'Carrera 48 · contiguo al 100-174',
  fuente:'https://staticw.s3.amazonaws.com/inmuebles/gr129054420190321105724.jpg',
  alcance:'Foto parcial del borde junto a Ónix · altura estimada, resto del frente y nombre pendientes',
  x:-3819.4,z:-1022.16,a:Math.atan2(4.3,13.69),elevacion:-.246,radio:97,
  alturaJuego:10.651,pisosJuego:3,ocultar:[[-3806.2,-1047.9]],dibujar:balaustrada},
 {id:'villa-boreal',n:'Edificio Boreal',dir:'Carrera 48 #100-56',
  fuente:'https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2021/04/resolucion-n-17215-de-estrato-galindo-polo-asociados.pdf',
  alcance:'Dirección y seis pisos documentados · planta probable, sin fotografía de fachada',
  x:-3739.07,z:-1009.15,a:Math.atan2(18.93,7.03),elevacion:-.418,radio:96,
  alturaJuego:18.72,pisosJuego:6,ocultar:[[-3714.1,-1026.6]],dibujar:boreal}
]
