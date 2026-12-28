// Coordenadas del eje del acceso, en metros. El perímetro se recorta antes
// de dibujar el frente. Para la procedencia, ver conjuntos/PORTERIAS.md.
export const portales={
 701496877:{x:-3844.2,z:-490.2,ancho:10.4},
 701496878:{x:-3964.3,z:-381.5,ancho:12.5},
 701496883:{x:-3826,z:-601.5,ancho:13},
 948301993:{x:-3733.7,z:-383.7,ancho:10},
 975501698:{x:-3744.9,z:-704.5,ancho:11},
 // Siena. Se incluyen los diez metros de vitrina a la izquierda
 // del eje vehicular, que está cinco metros a la derecha del centro.
 839491676:{x:-4105.02,z:-926.1,ancho:17.5},
 1301147833:{x:-4164.8,z:-1013.5,ancho:14.4},
 // Firenze. La fachada con ambos vanos está en porteriaFirenze.js.
 968843054:{x:-3864.05,z:88.93,ancho:11.9}
}

const cal=0xf6f2e5,marfil=0xe5dbc5,metal=0xb4c1bf,aluminio=0xd6dcd7,
 hierro=0x42484b,pizarra=0x30383d,cristal=0x355063,reflejo=0x567887,
 terracota=0xb05c45,barro=0x8d4736,ocre=0xe4b65d,arena=0xe3c48e,
 mostaza=0xffc029,azul=0x386582,verde=0x436735

// El frente mira a +z. Las cotas son relativas al suelo local.
// Los postes llegan bajo rasante para absorber el desnivel del andén.
export function dibujarPorteria(osm,d,ancho=portales[osm]?.ancho){
 const r=ancho/2
 const caja=(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
 const pilar=(x,z,w,f,h,c)=>caja(x,(h-.36)/2,z,w,h+.36,f,c)
 function hojas(izq,der,z,h,c,vertical=false){
  const a=(der-izq)/2
  for(let j=0;j<2;j++){
   const x=izq+a*(j+.5)
   for(const t of [-1,1])caja(x+t*(a/2-.05),h/2+.06,z,.09,h,.11,c)
   for(const y of [.14,h])caja(x,y,z,a-.07,.105,.105,c)
   if(vertical){
    const n=Math.ceil(a/.23)
    for(let i=1;i<n;i++)caja(x-a/2+i*a/n,h/2+.07,z,.041,h-.16,.058,c)
    caja(x,.52,z-.028,a-.12,.065,.079,c)
   }else{
    for(let i=1;i<8;i++){
     const y=.14+(h-.14)*i/8
     d.viga(x-a/2+.05,y,z,x+a/2-.05,y,z,.034,c)
    }
    caja(x,h/2+.09,z-.023,.055,h-.19,.067,c)
   }
   for(const y of [.34,h-.21])caja(x+(j?1:-1)*(a/2-.068),y,z+.052,.12,.15,.078,hierro)
  }
 }
 function vidrio(x,y,z,w,h,n,perfil){
  caja(x,y,z,w,h,.115,perfil)
  const a=(w-.08)/n
  for(let j=0;j<n;j++){
   const u=x-w/2+.04+a*(j+.5)
   caja(u,y,z+.056,a-.062,h-.11,.072,j%3===1?reflejo:cristal)
   caja(u,y+h*.32,z+.103,a-.058,.046,.046,perfil)
  }
  caja(x,y-h/2-.047,z,w+.14,.097,.28,marfil)
 }
 function jardinera(x,z,w){
  caja(x,.16,z,w,.48,.57,marfil)
  caja(x,.39,z,w+.06,.079,.62,cal)
  caja(x,.43,z,w-.14,.05,.46,0x493d2d)
  const n=Math.ceil(w/.41)
  for(let i=0;i<n;i++){
   const u=x+w*((i+.5)/n-.5)
   d.esfera(u,.56+.05*(i%2),z,.31,.32,.23,i%3?verde:0x61913f)
   d.esfera(u-.09,.68,z+.1,.17,.21,.15,i%3?0x8bab46:0x87a450)
  }
 }
 function imposta(x,z,w,f,y,c){
  caja(x,y-.14,z,w-.16,.25,f-.19,c)
  caja(x,y+.042,z,w,.105,f,cal)
 }
 function banda(x,z,w){
  const n=Math.ceil(w/.43)
  for(let j=0;j<n;j++)caja(x+w*((j+.5)/n-.5),.076,z,w/n,.122,.33,j%2?mostaza:pizarra)
 }
 function puerta(x,z,w){
  vidrio(x,1.23,z,w,2.38,2,aluminio)
  for(const t of [-1,1])caja(x+t*.106,1.11,z+.15,.042,.58,.054,metal)
 }
 switch(+osm){
  case 701496877:{
   // Barcelona. El pórtico de hormigón ya lo lleva el alzado de la
   // pieza 41306. Las hojas se recogen detrás del plano de sus jambas.
   hojas(-4.08,4.08,-.25,2.08,aluminio)
   for(const t of [-1,1]){
    pilar(t*4.08,-.31,.123,.18,2.21,metal)
    // Pasamanos de los tramos de rampa que se alejan de las columnas.
    const x=t*(r-.17)
    for(let j=0;j<3;j++)pilar(x,-.14-1.53*j,.071,.071,1.04,metal)
    for(let j=0;j<4;j++)d.viga(x,.34+.23*j,-.14,x,.34+.23*j,-3.2,.035,aluminio)
   }
   banda(0,-1.35,7.82)
   for(let j=0;j<2;j++)caja(0,.063,-2.38-1.65*j,.108,.056,.94,mostaza)
   // Disco amarillo del límite interno. El eje original de las columnas
   // es ligeramente oblicuo a la tangente de la cerca.
   const x=3.86,z=.22
   pilar(x,z,.061,.063,2.39,hierro)
   d.esfera(x,2.34,z,.24,.24,.043,pizarra)
   d.esfera(x,2.34,z+.033,.22,.22,.03,mostaza)
   caja(x-.07,2.34,z+.066,.033,.17,.021,pizarra)
   for(const t of [-1,1]){
    caja(x+.06+t*.048,2.34,z+.066,.027,.15,.021,pizarra)
    caja(x+.06,2.34+t*.075,z+.066,.098,.027,.021,pizarra)
   }
   break
  }
  case 701496878:{
   // Tarragona. Recepción baja, líneas crema y sombra de la pérgola.
   const m=r-4.78,x=(m+r)/2
   pilar(-r+.23,-.38,.45,.67,2.61,arena)
   caja(-r+.23,2.66,-.38,.55,.13,.77,cal)
   hojas(-r+.41,m,-.19,2.13,cal,true)
   pilar(x,-2.14,4.78,2.91,3.05,marfil)
   pilar(m+.22,-.46,.45,.87,3.11,arena)
   pilar(r-.25,-.46,.49,.87,3.11,arena)
   vidrio(m+1.48,1.62,-.65,2.08,1.42,3,hierro)
   puerta(r-1.36,-.64,1.51)
   caja(m+1.48,.51,-.51,2.09,.85,.34,ocre)
   for(let j=0;j<5;j++)caja(m+1.48,.22+.14*j,-.32,2.06,.033,.061,arena)
   imposta(x-.18,-1.89,5.21,3.98,3.17,arena)
   caja(x,3.56,-.46,4.48,.62,.59,cal)
   d.aviso(x,-.13,0,'TARRAGONA',3.55,3.59)
   for(let j=0;j<8;j++)caja(x-2.03+j*.58,3.34,-2.06,.16,.19,2.41,arena)
   jardinera(m+1.47,-.22,1.99)
   banda((-r+.41+m)/2,-1.15,r-.48+m)
   break
  }
  case 701496883:{
   // Brisas. Mirando desde la transversal, volumen alto de mampostería
   // a la derecha y paños claros entre las dos pilastras de ladrillo.
   const m=r-5.94,x=m+2.97
   pilar(-r+.16,-.27,.32,.44,2.32,terracota)
   caja(-r+.16,2.36,-.27,.44,.093,.56,cal)
   hojas(-r+.3,m,-.2,2.2,cal,true)
   pilar(x,-2.4,5.92,2.93,6.05,barro)
   for(const [u,w] of [[m+.38,.77],[r-.96,1.92]]){
    pilar(u,-.58,w,1.06,6.09,terracota)
    for(let i=0;i<15;i++){
     const y=.27+i*.38
     caja(u,y,-.042,w,.022,.036,0x934832)
     caja(u+(i%2 ? .15 : -.15),y+.078,-.039,.21,.085,.038,0xbf7253)
    }
   }
   const a=m+2.4
   vidrio(a,4.93,-.78,3.31,1.22,4,aluminio)
   puerta(a+.52,-.78,2.07)
   vidrio(a-1.05,1.59,-.78,1.06,1.58,2,metal)
   caja(a,3.45,-.5,3.34,1.76,1.02,marfil)
   caja(a,2.92,-.024,3.33,.71,.16,0xe7ba5c)
   caja(a,3.78,-.023,3.32,.98,.16,0xe8dab9)
   for(const y of [2.55,3.28,4.3,5.59])caja(a,y,-.31,3.36,.101,.83,cal)
   caja(a,5.82,-.39,3.33,.42,.63,marfil)
   imposta(x,-1.86,6.36,4.16,6.16,marfil)
   // Seto bajo y paño de reja a la derecha del paso peatonal.
   jardinera(r-.9,-.113,1.74)
   for(let i=0;i<7;i++)caja(r-1.71+i*.25,1.44,-.016,.049,1.99,.06,cal)
   for(const y of [.8,2.31])caja(r-.96,y,-.009,1.82,.052,.066,cal)
   d.aviso(a,.101,0,'BRISAS DEL MAR',3.76,2.79)
   break
  }
  case 948301993:{
   // Horizontes. El azul de las franjas sube por el testero izquierdo.
   const m=-r+3.92,x=-r+1.96
   pilar(x,-2.03,3.69,2.98,3.39,cal)
   pilar(-r+.31,-.37,.53,.64,4.17,azul)
   pilar(m-.21,-.37,.41,.65,3.52,cal)
   pilar(r-.16,-.3,.32,.55,2.44,azul)
   puerta(-r+1.33,-.47,1.38)
   vidrio(m-1.16,1.68,-.47,1.49,1.55,2,metal)
   for(let j=0;j<4;j++)caja(m-1.16,.32+.14*j,-.47,1.49,.087,.31,azul)
   caja(x+.117,2.84,-.31,3.47,.61,.48,azul)
   imposta(x+.27,-1.83,4.43,3.9,3.4,cal)
   for(let j=0;j<3;j++)caja(-r+.3,3.55+j*.18,-.036,.49,.066,.065,cal)
   d.aviso(x+.125,-.031,0,'HORIZONTES DE MIRAMAR',2.83,3.12)
   hojas(m,r-.29,-.25,2.21,metal)
   jardinera(m-1.18,-.2,1.45)
   break
  }
  case 975501698:{
   // Montreal. Ladrillo a la vista, dintel blanco y perfilería gris.
   const m=r-4.36,x=m+2.18
   pilar(-r+.19,-.35,.38,.63,2.39,terracota)
   caja(-r+.19,2.43,-.35,.45,.13,.71,cal)
   hojas(-r+.35,m,-.24,2.16,metal,true)
   pilar(x,-1.94,4.36,2.69,3.23,terracota)
   for(const u of [m+.29,r-.29]){
    pilar(u,-.48,.58,.87,3.71,terracota)
    for(let j=0;j<11;j++)caja(u,.19+j*.32,-.033,.58,.019,.044,barro)
    caja(u,3.78,-.48,.66,.14,.95,cal)
   }
   puerta(m+1.34,-.49,1.5)
   vidrio(r-1.37,1.67,-.49,1.58,1.45,3,hierro)
   caja(r-1.36,.82,-.43,1.62,.081,.44,cal)
   caja(x,2.86,-.28,3.25,.79,.43,cal)
   d.aviso(x,-.018,0,'TORRES DE MONTREAL',2.85,2.95)
   imposta(x-.21,-1.57,4.83,3.47,3.42,marfil)
   jardinera(r-1.36,-.23,1.51)
   break
  }
  case 839491676:{
   // Siena. Placa pétrea corrida con junta desfasada, zócalo de grava
   // clara y pasillo rojo entre dos cajones de vegetación.
   const piedra=0xd9b99a,piedraOscura=0xb99370,miel=0xbf8544
   const m=r-7.16,x=(m-r)/2,w=m+r
   pilar(x,-1.98,w,.4,4.02,piedraOscura)
   for(const u of [-r+.29,m-.29]){
    pilar(u,-1.12,.58,1.89,4.08,piedra)
    for(let j=1;j<15;j++)caja(u,.25*j,-.17,.57,.023,.029,piedraOscura)
   }
   vidrio(x-2.12,1.49,-1.56,4.95,2.96,5,metal)
   vidrio(x+3.47,1.49,-1.56,2.29,2.96,2,metal)
   puerta(x+1.34,-1.54,1.94)
   vidrio(x+1.34,2.72,-1.54,1.94,.54,2,metal)
   caja(x,3.51,-1.03,w-.85,1.15,1.55,miel)
   caja(x,3.84,-.21,w,.79,.19,piedra)
   for(let j=0;j<4;j++){
    caja(x,3.47+.19*j,-.106,w,.017,.019,piedraOscura)
    for(let k=0;k<6;k++)caja(x-4.75+k*1.64+(j%2)*.62,3.56+.19*j,-.106,.022,.16,.019,piedraOscura)
   }
   d.aviso(x-2.4,-.063,0,'Siena',3.84,2.42)
   caja(x+1.36,.063,-.79,2.97,.116,1.59,0xae5848)
   for(const [u,l] of [[x-2.63,4.84],[x+3.75,1.61]]){
    caja(u,.045,-.74,l,.15,1.39,cal)
    for(let j=0;j<Math.ceil(l/.56);j++){
     const t=u+l*((j+.5)/Math.ceil(l/.56)-.5)
     d.esfera(t,.45,-1.05,.38,.47,.35,j%2?verde:0x63844b)
    }
    // Palmeras del acceso, con frondas cortas a ambos lados del cristal.
    d.tronco(u,2.26,-.47,.18,.11,4.65,0x8b725a)
    for(let j=0;j<7;j++){
     const a=2*Math.PI*j/7,dx=Math.cos(a),dz=Math.sin(a)
     d.viga(u,4.52,-.47,u+dx,4.92,-.47+dz,.087,verde)
     const hoja=j%2?0x527640:verde
     d.caja(u+.92*dx,4.85,-.47+.92*dz,1.17,.122,.41,-a,hoja)
     d.viga(u+1.44*dx,4.86,-.47+1.44*dz,u+1.91*dx,4.26+(j%2)*.29,-.47+1.91*dz,.124,hoja)
    }
   }
   pilar(r-.23,-.96,.46,1.55,3.35,cal)
   hojas(m,r-.42,-1.13,2.18,hierro,true)
   caja((m+r)/2,3.26,-.99,r-m,.57,1.67,cal)
   break
  }
  case 1301147833:{
   // Florencia. La segunda planta acristalada cruza el vano de coches.
   // El fondo en sombra es opaco. Los bolardos delimitan los dos carriles.
   const w=7.18
   pilar(0,-1.42,w,.28,2.67,0x1e2428)
   for(const t of [-1,1]){
    pilar(t*3.78,-.68,.45,1.24,6.09,cal)
    pilar(t*(r-.18),-.68,.36,1.24,6.09,cal)
    const u=t*5.42
    pilar(u,-1.53,2.86,.18,6.07,marfil)
    vidrio(u,4.64,-.46,2.86,1.71,3,aluminio)
    if(t<0)puerta(u,-.84,2.78)
    else vidrio(u,1.52,-.84,2.77,1.9,3,aluminio)
    for(let j=0;j<7;j++){
     const x=t*(3.17+.044*j)
     caja(x,1.27,-1.08,.031,2.51,.39,metal)
    }
   }
   caja(0,3.07,-.63,2*r,1.19,1.21,cal)
   caja(0,5.8,-.63,2*r,.52,1.21,cal)
   vidrio(0,4.64,-.42,w,1.71,6,aluminio)
   d.aviso(0,.018,0,'FLORENCIA',3.3,4.46)
   d.aviso(0,.018,0,'APARTAMENTOS',2.81,3.26)
   for(let j=0;j<5;j++){
    const z=-.08-j*.27
    d.tronco(0,.4,z,.065,.05,.84,0xc03d32)
    for(const y of [.48,.69])d.tronco(0,y,z,.064,.064,.095,cal)
   }
   for(const t of [-1,1]){
    const u=1.52*t
    d.esfera(u,2.59,.018,.122,.122,.039,t===1?0x388658:0xcb5d41)
    caja(u,2.59,.067,.028,.15,.018,cal)
    for(const j of [-1,1])d.viga(u,2.59+t*.072,.067,u+j*.052,2.59+t*.02,.067,.014,cal)
   }
   break
  }
  default:return false
 }
 return true
}
