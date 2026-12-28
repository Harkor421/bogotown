// Buenavista y el borde de Palmas del Río. Fuentes, alturas y límites de
// interpretación en source/barranquilla/norte/buenaFotos.md.
const {sin,cos,PI,atan2}=Math
const cal=0xf7f3e9,estuco=0xe0d9ca,arena=0xc7af94,gris=0xa8a6a0,basalto=0x625a54
const noche=0x273337,aluminio=0xb9c4c2,ladrillo=0xad5442,cobre=0xc17154,agua=0x60858f
const vidrio=[0x49717e,0x395663,0x789496,0x6b8d97,0x314e61,0x778c90,0x507484]
const tono=(p,j)=>vidrio[(p*5+j*3+27)%vidrio.length]
const lados=[-1,1]
const punto=([x,z,a],u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
const rect=(p,x,z,w,f)=>Float32Array.from(lados.flatMap(s=>[-s,s].flatMap(t=>punto(p,x+t*w/2,z+s*f/2))))

// Cada edificio conserva su propia cota, incluidos los paños en los
// costados. Las ventanas y terrazas se parametrizan desde el plano exterior.
function obra(d,p){
 d.orientar(...p)
 const b=(x,y,z,w,h,f,c,a=0)=>d.caja(x,y,z,w,h,f,a,c)
 const alta=d.detalle
 function ventana(x,y,z,w,h,c,marco=false){
  b(x,y,z,w,h,.105,c)
  if(alta&&marco){
   b(x,y,z+Math.sign(z)*.062,.077,h,.065,aluminio)
   b(x,y-h/2,z,w+.18,.097,.28,estuco)
  }
 }
 function terraza(x,y,z,w,l,c,barra=agua){
  const s=Math.sign(z),v=z+s*l
  b(x,y,z+s*l*.46,w,.245,l+.23,c)
  b(x,y+.61,v-s*.083,w-.095,.965,.102,barra)
  if(!alta)return
  b(x,y+1.114,v-s*.083,w,.07,.123,aluminio)
  for(const r of lados)b(x+r*(w/2-.09),y+.605,z+s*l*.5,.104,.967,l-.09,barra)
  if(y<22){
   const n=Math.ceil(w/1.52)
   for(let j=1;j<n;j++)b(x+w*(j/n-.5),y+.61,v-.016*s,.051,1,.062,noche)
   if(sin(y+x*3)> .32){
    b(x+w*.28,y+.34,z+s*.61,.51,.47,.51,basalto)
    d.esfera(x+w*.28,y+.84,z+s*.61,.42,.49,.4,0x567538)
   }
  }
 }
 function remate(y,w,f,c,x=0,z=0){
  b(x,y+.14,z,w+.41,.29,f+.42,c)
  b(x,y+.34,z,w-.35,.16,f-.38,gris)
  if(alta)for(const s of lados){
   b(x+s*(w*.5-.07),y+.52,z,.18,.58,f,c)
   b(x,y+.52,z+s*(f*.5-.07),w,.58,.18,c)
  }
 }
 function placa(t,x,y,z,w,oscura=false,serif=false){
  d.panel(x,y,z,0,w,w*.155,'bv-'+t,g=>{
   g.textAlign='center';g.textBaseline='middle'
   g.font=(serif?'bold 96px Georgia':'bold 93px Arial')
   g.fillStyle=oscura?'#e2dfd3':'#171b18'
   g.fillText(t,512,66,992)
  })
 }
 function jardin(x,z,l,h){
  b(x,.06,z,l,.52,1.39,0x7b835b)
  if(!alta)return
  for(let i=0;i<l;i++){
   d.esfera(x+i+.5-l*.5,.55,z,.72,.49+.12*cos(i),.68,i%2?0x638433:0x47702d)
   if(i%2)d.esfera(x+i+.45-l*.5,.88,z+.32,.16,.12,.17,0xd65848)
  }
  d.arbol(x,z,h,'palma')
 }
 function lobby(w,y,z,h,x=0){
  b(x,y+h*.5-.48,z-1.16,w,h+.96,2.22,noche)
  const n=Math.ceil(w/1.45)
  for(let i=0;i<n;i++){
   const u=x+w*((i+.5)/n-.5)
   b(u,y+h*.5,z,w/n-.057,h,.11,i===0||i===n-1?agua:0x395969)
   if(alta)b(u-w/(2*n),y+h*.5,z+.044,.053,h,.092,aluminio)
  }
  if(!alta)return
  b(x,y+h*.75,z+.08,w,.066,.086,aluminio)
  for(const s of lados)b(x+s*.175,y+1.24,z+.127,.049,.72,.071,cal)
 }
 function gradas(x,z,w,n){
  for(let i=0;i<n;i++)b(x,i*.15/2-.27,z-i*.36,w,.84+i*.15,.38,estuco)
  if(!alta)return
  for(const s of lados){
   const X=x+s*(w/2-.18)
   for(let i=0;i<n;i+=3)d.tronco(X,.57+.15*i,z-i*.36,.031,.031,.96,aluminio)
   d.viga(X,1.05,z,X,1.05+.15*n,z-.36*n,.043,aluminio)
  }
 }
 return {b,ventana,terraza,remate,placa,jardin,lobby,gradas,alta}
}
const fuentes={
 "balcones": "https://inmobiliarianicasia.com/get-pdf/9395585",
 "palmetto": "https://www.fincaraiz.com.co/arriendo/apartamentos/urbanizacion-palmetto-towers/riomar/barranquilla",
 "portobelo": "https://obycon.com/portfolio/portobelo/",
 "murano": "https://talentoinmobiliario.com/project/murano-etapa-2/",
 "allegro": "https://www.templadosa.com/portfolio_item/allegro/",
 "brizzo": "https://www.expedia.com/Barranquilla-Hotels-Cozy-Apartment-By-Buena-Vista-Shopping-Mall.h34758245.Hotel-Information",
 "alameda": "https://www.bluradio.com/regiones/caribe/detectan-12-casos-de-hurto-de-energia-en-conjunto-residencial-en-el-norte-de-barranquilla-rg10"
}
function visita(id,n,dir,residenciaPropia,p,cam,torres,edificio,porteria,solidos){
 const [u,v,k,h,elevacion]=cam,[x,z]=punto(p,u,v),[X,Z]=punto(p,k,h)
 return {id:'buena-'+id,n,dir,fuente:fuentes[id],residenciaPropia,x,z,a:atan2(X-x,z-Z),elevacion,
  radio:225,ocultar:torres.map(t=>t.slice(0,2)),solidos:solidos||[rect(p,0,-1.89,7.1,2.7)],alto:5,
  dibujar(d){
   for(const t of torres)edificio(d,t)
   porteria(d,p)
   d.orientar()
  }}
}

// Dos prismas de ladrillo sobre ejes oblicuos. La barra vertical de
// ventanas de las escaleras baja hasta el acceso acristalado.
function balTorres(d,t){
 const {b,ventana,terraza,remate,alta}=obra(d,t)
 const h=3.04,H=20*h+3.67,f=t[3]
 b(0,H/2-1,0,38.34,H+2,f*2,ladrillo)
 b(0,H/2,-.41,4.16,H+3.47,f*2+.94,cobre)
 b(0,H/2,f+.38,2.33,H+1,.89,0x486c71)
 for(const s of lados){
  b(s*1.33,H/2,f+.46,.53,H+2.5,.97,0xce825d)
  b(s*12.24,H/2,f+.34,1.38,H+.88,.88,0x9e4839)
  b(s*18.87,H/2,f+.59,.61,H+.48,1.23,ladrillo)
  b(s*16.62,H/2,-f-.24,.83,H+.65,.72,ladrillo)
 }
 for(let i=0;i<20;i++){
  const y=3.67+i*h
  b(0,y,f+.848,2.31,.48,.102,estuco)
  for(const s of lados){
   ventana(s*4.14,y+1.42,f,2.39,1.55,tono(i,s),i<6)
   ventana(s*8.38,y+1.48,f,3.36,1.88,tono(i+2,s),i<6)
   ventana(s*15.94,y+1.2,f,5.41,2.42,tono(i+3,s))
   terraza(s*15.8,y,f,5.53,1.34,ladrillo,0x547478)
   ventana(s*10.45,y+1.48,-f,9.36,1.72,tono(i,s+4))
   if(alta){
    ventana(s*3.55,y+1.41,-f,2.23,1.53,tono(i+1,s))
    b(s*19.18,y+1.46,-.53,.12,1.32,1.43,tono(i,s))
    b(s*7.29,y+.59,f+.05,7.99,.12,.177,cobre)
   }
  }
 }
 remate(H,38.34,2*f,0xa34e40)
}
function balAcceso(d,p){
 const {b,lobby,jardin,placa,alta}=obra(d,p)
 b(0,1.62,-2.1,8.3,4.23,3.15,ladrillo)
 lobby(6.81,.08,-.48,2.96)
 for(const s of lados){
  b(s*5.12,.59,-1.92,2.18,2.03,2.58,cobre)
  b(s*5.12,1.65,-1.92,2.22,.13,2.62,ladrillo)
  jardin(s*9.13,-2.41,5,6.55)
 }
 b(0,3.63,-2.83,9.3,.24,5.82,ladrillo)
 placa('BALCONES DEL PARQUE',0,3.34,-.493,6.28,true)
 if(alta)for(const s of lados){
  b(s*3.49,1.5,-.38,.095,3.06,.096,aluminio)
  for(let j=0;j<5;j++)b(s*5.14,.15+j*.31,-.601,2.13,.049,.12,ladrillo)
 }
}
const balcones=visita('balcones','Balcones del Parque','Calle 99A #52-160',683336617,
 [-3164.8,-1572.9,-1.539],[0,13.4,6.24,-5,-.373],
 [[-3142.7,-1544.8,-1.818,5.94],[-3133.8,-1607.4,-2.447,6.42]],balTorres,balAcceso)

// Palmetto tiene dos planos en T. Los flancos de estuco blanco sobresalen
// del núcleo ocre y los balcones envuelven los dos bordes de la cara corta.
function palTorres(d,t){
 const {b,remate,ventana,terraza,alta}=obra(d,t)
 const H=57.6
 b(0,H*.5-1,-7.56,33.34,H+2,11.08,estuco)
 b(-1,H*.5-1,5.39,16.39,H+2,14.95,cal)
 b(-1,H*.5-.54,12.91,9.24,H+1.95,.79,0xa18d78)
 for(const s of lados){
  b(-1+4.51*s,H*.5,13.27,.41,H+1.42,1.12,arena)
  b(15.16*s,H*.5,-2.13,2.68,H+1.4,.87,arena)
  b(-1+s*8.19,H*.5,3.03,.28,H+1.24,3.33,0x9b907f)
 }
 for(let i=0;i<18;i++){
  const y=3.54+i*3
  ventana(-1,y+1.35,13.32,7.97,1.44,tono(i,1),i<8)
  for(const s of lados){
   const x=-1+s*6.54
   ventana(x,y+1.17,12.9,3.62,2.34,tono(i,s+3))
   terraza(x,y,12.9,3.73,1.62,cal,0x536e76)
   ventana(s*11.27,y+1.4,-2.01,3.39,1.64,tono(i+3,s))
   ventana(s*8.49,y+1.38,-13.15,13.52,1.73,tono(i+4,s))
   b(-1+s*8.195,y+1.38,8.2,.11,1.84,5.8,tono(i,s))
   if(alta){
    b(s*16.67,y+1.38,-8.3,.12,1.64,6.92,tono(i,s+7))
    b(-1+s*1.99,y+1.36,13.41,.11,1.48,.11,arena)
    b(x,y,13.4,3.86,.44,2.24,cal)
   }
  }
 }
 remate(H,33.34,11.08,estuco,0,-7.55)
 remate(H,16.41,15,cal,-1,5.43)
 b(-1,H+1.14,-3,7.51,2.24,8.3,arena)
}
function palAcceso(d,p){
 const {b,jardin,lobby,placa,alta}=obra(d,p)
 b(0,1.87,-5.17,22.14,5.13,6.94,0x726357)
 lobby(7.3,0,-1.64,3.5)
 b(0,4.51,-4,22.59,.36,6.77,0xa59180)
 b(0,5.27,-6.64,15.72,1.42,3.36,arena)
 b(0,3.86,-.88,17.2,.39,.67,cal)
 for(const s of lados){
  d.tronco(s*7.99,1.66,-.88,.254,.254,4.19,cal)
  jardin(s*12.17,-2.34,5,6.77)
  if(alta)for(let j=0;j<22;j++)b(s*(14.64+j*.17),1.02,-.68,.068,2.27,.084,noche)
 }
 placa('PALMETTO TOWERS',0,5.26,-4.918,7.47,false,true)
 if(!alta)return
 for(let j=-9;j<=9;j++)b(j*.84,3.78,-2.11,.193,.28,2.22,cal)
 for(let i=0;i<=14;i++)for(const s of lados)b(s*7.41,.2+i*.21,-1.672,7.22,.127,.134,i%2?0x7c7266:0x8f7f6c)
 for(let i=0;i<10;i++)b(0,.21+i*.18,-1.38,7.1,.065,.084,aluminio)
}
const palmetto=visita('palmetto','Palmetto Towers','Carrera 57 #99-60',521570725,
 [-2915,-1908,-.36],[0,16.5,4,-13,-.327],
 [[-2892.4,-1955.8,-.47],[-2839.5,-1928,-.47]],palTorres,palAcceso,
 [rect([-2915,-1908,-.36],0,-5.07,22,7)])

export const buenaFotos=[balcones,palmetto]

// Portobelo. La cara larga de las alas queda paralela a la carrera,
// con un puente de circulación retranqueado en el centro de cada H.
function porTorres(d,t){
 const {b,ventana,terraza,remate,alta}=obra(d,t)
 const w=t[3],H=51.3
 b(0,H*.5-1,0,10.3,H+2,12.9,gris)
 for(const s of lados){
  b(0,H*.5-1,s*9.76,w,H+2,9.61,estuco)
  b(-1,H*.5,s*14.59,2.47,H+1.07,.87,basalto)
  b(0,H*.5,s*14.39,17.03,H+.23,.61,0x847d72)
  for(const r of lados){
   b(10.46*r,H*.5,s*14.74,3.8,H+.41,.67,arena)
   b(8.72*r,H*.5,s*15.02,.74,H+1.11,1.54,cal)
  }
  for(let i=0;i<16;i++){
   const y=3.19+i*3
   for(const r of lados){
    ventana(r*4.62,y+1.29,s*14.73,6.26,2.45,tono(i,r+s))
    terraza(r*4.64,y,s*14.72,6.72,1.51,gris,0x4d6368)
    ventana(r*(w/2-2.11),y+1.44,s*14.6,2.52,1.61,tono(i+2,r),i<5)
    if(alta){
     b(r*w/2,y+1.35,s*10,.12,1.72,4.74,tono(i,r))
     ventana(r*10.36,y+1.36,s*15.1,1.37,1.42,tono(i+1,r))
    }
   }
  }
  remate(H,w,9.6,estuco,0,s*9.76)
 }
 b(0,H+.53,0,9.56,2.34,8.33,gris)
}
function porAcceso(d,p){
 const {b,placa,gradas,jardin,lobby,alta}=obra(d,p)
 b(.12,2.5,-6.84,16.78,6.65,4.84,cal)
 lobby(14.44,1.16,-4.37,4.1)
 b(-1.55,4.85,-2.71,11.63,.41,6.24,cal)
 gradas(-1.58,-.26,8.81,8)
 b(-1.58,.41,-3.69,9.49,1.6,1.79,estuco)
 for(const s of lados){
  d.tronco(-1.55+s*4.55,2.16,-1.21,.24,.24,5.01,arena)
  jardin(11.67*s,-1.97,6,6.51)
 }
 b(5.59,.92,-2.55,5,2.72,3.12,arena)
 placa('PORTOBELO',5.59,1.82,-.96,4.49)
 placa('CALLE 99   58 - 99',5.59,1.26,-.96,3.08)
 if(!alta)return
 for(let i=0;i<12;i++)b(-6.86+i*1.23,4.45,-4.18,.076,2.08,.21,aluminio)
 for(const x of [-5.1,-2.66,-.22,2.22])b(x,4.619,-1.16,.23,.069,.23,0xffefbc)
}
const pPor=[-2758,-2045,1.06]
const portobelo=visita('portobelo','Portobelo','Calle 99 #58-99',696277616,pPor,[-7,28,1,-11,-.365],
 [[-2782.2,-2064.8,-.432,33],[-2833.1,-2083.7,-.414,36.4],[-2886.5,-2101.5,-.494,35.6]],
 porTorres,porAcceso,[rect(pPor,0,-6,16.61,4.04),rect(pPor,5.59,-2.55,5,3.12)])

portobelo.ocultar[2]=[-2882,-2099]

// Allegro. Núcleo de ladrillo a la vista, balcones corridos con
// antepechos blancos y un vano alto de ventanas pequeñas en la medianera.
function aleTorres(d,t){
 const {b,ventana,terraza,remate,alta}=obra(d,t)
 const H=58.47,w=t[3],f=t[4],l=t[5]
 b(0,H/2-1,f-l/2,w,H+2,l,0xb3674f)
 b(t[6],H/2-1,-l/2,w+2*t[6],H+2,2*f-l,cobre)
 b(-w*.38,H/2,f-.15,w*.24,H+1.93,1.03,ladrillo)
 b(.11*w,H/2,f-.42,.72*w,H,1.51,cal)
 for(const x of [-.259,-.105,.472])b(x*w,H/2,f+.76,.65,H+1.06,1.72,cal)
 for(let i=0;i<18;i++){
  const y=3.52+i*3.04
  ventana(-.38*w,y+1.54,f+.41,1.58,1.36,tono(i,0))
  for(const [x,a] of [[-.18,.127],[.181,.536]]){
   ventana(w*x,y+1.14,f+.35,w*a,2.34,tono(i,x<0?3:4))
   terraza(w*x,y,f+.33,w*a,1.56,cal,0x688185)
   b(w*x,y+.15,f+1.86,w*a,.53,.19,cal)
  }
  for(const s of lados){
   ventana(s*(w*.2+t[6]*.42)+t[6],y+1.45,-f,11.17,1.61,tono(i,s))
   b(s*w/2,y+1.4,f-4,.14,1.29,1.76,tono(i,s))
   if(alta&&s===1)for(let j=0;j<4;j++)b((-1+j*4.63),y+1.37,f+.42,.126,2.46,.13,aluminio)
  }
 }
 remate(H,w,l,cal,0,f-l/2)
 b(0,H+1.22,-.98,8.59,2.46,6.76,ladrillo)
}
function aleAcceso(d,p){
 const {b,lobby,placa,jardin,alta}=obra(d,p)
 b(1.33,1.66,-2.93,12,4.14,4,ladrillo)
 lobby(7.27,.07,-.92,3.29)
 b(.12,3.55,-2.3,11.45,.4,4.71,cal)
 b(5.61,1.4,-.89,3.68,3.36,.24,0xa55b42)
 placa('ALLEGRO',5.59,1.95,-.736,3.36,true,true)
 for(const s of lados){
  jardin(s*9.64,-3.3,4.5,6.8)
  if(alta)for(let i=0;i<7;i++)b(s*(4.47+.216*i),1.32,-.3,.091,3.08,.21,cal)
 }
}
const allegro=visita('allegro','Edificio Allegro','Carrera 57 #99-196',1270139178,
 [-3010.2,-1957.6,-.5166],[-1,14.4,4,-6,-.392],
 [[-2992.4,-1982.7,.035,40.52,9.24,9.07,-2.79],[-2946.3,-1977.1,-.31,40.4,9.31,8.54,3.58]],aleTorres,aleAcceso)
buenaFotos.push(portobelo,allegro)

// Murano. Dos barras de la L tienen una arista en común en la cartografía.
// Mantener el zócalo independiente de las tres torres.
function murTorres(d,t){
 const {b,ventana,terraza,remate,alta}=obra(d,t)
 const H=53.17,w=t[3],f=t[4],l=w/2
 b(0,H/2-1,0,w,H+2,2*f,0xcfb696)
 for(const s of lados){
  b(s*(l-3.17),H/2,f,6.34,H+.4,.68,0xbca080)
  b(s*(l-1.41),H/2,f+.38,1.31,H+1.39,.75,0x7e766c)
  b(s*l,H/2,f*.52,.39,H+.5,2.18,0xb39b7a)
  b(s*(l-.43),H/2,f+.415,.64,H+.52,.83,cal)
  for(let i=0;i<16;i++){
   const y=4.4+i*3.04
   ventana(s*(l-4.08),y+1.43,f+.4,2.83,1.44,tono(i,s),i<7)
   ventana(s*l/2,y+1.4,-f,l-2.91,1.69,tono(i,s+2))
   b(s*l,y+1.37,-.19,.158,1.42,2.63,tono(i,s))
   if(alta)b(s*l,y+1.49,-f*.71,.15,1.28,1.24,tono(i,s+4))
  }
 }
 for(let i=0;i<16;i++){
  const y=4.4+i*3.04
  ventana(0,y+1.31,f,w-12.71,2.42,tono(i,1))
  terraza(0,y,f,w-12.7,1.14,0xc9b090,0x7b8985)
  if(alta)for(let j=-1;j<2;j++)b(j*(w-12.7)/4,y+1.23,f+.115,.112,2.46,.17,cal)
 }
 b(0,1.27,f, w,4.89,.81,basalto)
 b(0,4.05,f,w+.63,.43,2.83,estuco)
 remate(H,w,2*f,0xc8b196)
}
function murAcceso(d,p){
 const {b,lobby,placa,jardin,alta}=obra(d,p)
 b(0,1.37,-3.38,15.06,3.93,4.05,0x8d8071)
 lobby(8.2,.07,-1.31,3.1)
 b(.33,3.17,-1.99,15.96,.31,3.7,estuco)
 placa('MURANO',0,3.26,-.094,5.63)
 for(const s of lados){
  jardin(9.38*s,-2.66,3,5.8)
  if(alta)for(let i=0;i<12;i++)b(s*(4.44+i*.23),1.61,-1.16,.097,3.07,.29,arena)
 }
}
const murano=visita('murano','Murano','Carrera 58 #99-46',696277617,
 [-2827,-1958,-.476],[-12,11,0,-7,-.363],
 [[-2891.8,-2007.8,-.466,32.53,5.88],[-2839.79,-1985.31,-.46,57.88,9.97],[-2808.23,-1999.24,1.11,32.76,6.78]],murTorres,murAcceso)
// La pieza de la L se sustituye una sola vez.
murano.ocultar.pop()

// Brizzo. La marquesina tiene dos lucernarios abiertos con lamas.
// Las esquinas naranjas enmarcan la sucesión de balcones blancos.
function briTorres(d,t){
 const {b,ventana,terraza,remate,alta}=obra(d,t)
 const H=50.17
 b(2.5,H/2-1,0,11,H+2,8.1,gris)
 for(const s of lados){
  b(0,H/2-1,s*6.72,30.51,H+2,7.61,cal)
  b(-9.05,H/2,s*10.64,2.4,H+1.09,.69,cobre)
  b(10.74,H/2,s*10.58,1.81,H+.62,.46,0xce7853)
  for(let i=0;i<15;i++){
   const y=4.42+i*3.04
   for(const r of lados){
    ventana(r*12.94,y+1.46,s*10.56,2.54,1.57,tono(i,r+s),i<5)
    if(alta)b(15.22*r,y+1.47,s*6.72,.144,1.57,3.55,tono(i+1,s+r))
   }
   ventana(-3.07,y+1.18,s*10.57,8.92,2.33,tono(i,s+3))
   terraza(-3.06,y,s*10.58,9.06,1.37,cal,0x789592)
   ventana(5.38,y+1.36,s*10.55,7.98,1.57,tono(i,s))
   if(alta)b(5.37,y+1.37,s*10.64,.16,1.63,.18,cal)
  }
  remate(H,30.5,7.61,cal,0,s*6.72)
 }
}
function briAcceso(d,p){
 const {b,placa,lobby,jardin,alta}=obra(d,p)
 b(0,2.54,-7,24,6.38,4.04,0xe6e8e6)
 b(0,1.05,-4.94,22.13,3.51,.16,noche)
 lobby(8.9,0,-4.78,2.83)
 b(-4.8,2.81,-4.7,1.24,6.28,.21,cobre)
 b(0,4.04,-4.85,21.3,1.97,.79,cal)
 placa('BRIZZO',0,3.82,-4.392,3.04)
 for(const r of lados){
  b(r*10.36,2.67,-.72,.41,6.74,.49,cal)
  b(0,5.72,-3.66+r*2.57,21.31,.62,1.56,cal)
  jardin(12.94*r,-2.84,4.26,8.03)
 }
 for(let j=-1;j<2;j++)b(9.26*j,5.72,-3.66,2.78,.61,3.61,cal)
 for(const s of lados){
  const x=s*4.63
  for(let i=0;i<20;i++){
   const a=i*PI*.1
   b(x+2.97*cos(a),5.68,-3.66+1.74*sin(a),.99,.57,.17,0xa0a5a3,atan2(1.74*cos(a),2.97*sin(a)))
  }
  for(let i=-8;i<=8;i++){
   const h=1.73*Math.sqrt(1-(i*.35/2.97)**2)
   b(x+i*.35,5.71,-3.66,.093,.18,h*2,basalto)
   for(const r of lados)b(x+i*.35,5.72,-3.66+r*(1.78+h)/2,.356,.56,1.8-h,cal)
  }
  if(alta)for(let i=0;i<3;i++)b(x+i-.97,.77,-4.18,.29,1.67,.29,gris)
 }
}
const pBri=[-2707.85,-2017.5,4.14362]
const brizzo=visita('brizzo','Brizzo','Calle 99 #58-46',677562758,pBri,[-7,26,2.31,-5,-.283],
 [[-2699.7,-1921.2,2.7],[-2650.8,-1950.5,2.84],[-2732.7,-1936.8,2.7]],briTorres,briAcceso,
 [rect(pBri,0,-6.97,23.76,4.14)])

// Alameda conserva la altura OSM del bloque de ocho niveles y sus
// viviendas adosadas vecinas. El último tramo retrocede 5,9 metros.
function alaTorres(d,t){
 const {b,ventana,terraza,remate,alta}=obra(d,t)
 for(const [x,w,f,n] of [[-7.65,88.63,8.08,4],[44.37,15.35,2.22,1]]){
  b(x,11.6,(f-8)/2,w,27.09,f+8,0xe8d29e)
  for(let j=0;j<n;j++){
   const m=x+w*((j+.5)/n-.5),k=w/n
   for(const s of lados){
    b(m+k*.41*s,12.49,f+.17,k*.18,25.16,.64,0xe5c485)
    for(let i=0;i<8;i++){
     const y=.57+3.06*i
     ventana(m+k*.41*s,y+1.43,f+.52,k*.114,1.58,tono(i,j+s),i<5)
    }
   }
   for(let i=0;i<8;i++){
    const y=.57+3.06*i
    ventana(m,y+1.22,f,k*.61,2.38,tono(i,j))
    terraza(m,y,f,k*.62,1.38,cal,0x849893)
    ventana(m,y+1.46,-8,k*.78,1.75,tono(i+2,j))
    if(alta)b(m,y+1.33,f+.14,.21,2.6,.24,cal)
   }
  }
  remate(25.16,w,f+8,estuco,x,(f-8)/2)
 }
}
function alaAcceso(d,p){
 const {b,placa,jardin,lobby}=obra(d,p)
 b(0,1.36,-2.63,8,3.92,3.33,arena)
 lobby(6.52,0,-.95,2.94)
 b(0,3.1,-2.11,12.3,.68,4.47,estuco)
 b(0,3.55,-2.11,12.67,.23,4.74,0x854c35)
 placa('ALAMEDA CAMPESTRE',0,3.05,.162,5.11,false,true)
 for(const s of lados){
  jardin(s*9.31,-3.52,5,7.61)
  d.tronco(s*5.32,1.41,-.46,.176,.176,3.26,cal)
 }
}
const alameda=visita('alameda','Alameda Campestre','Carrera 64 #98-90',677562759,
 [-2573.79,-2114.51,5.93],[4,19,-3,-8,-.245],
 [[-2550.2,-2162.6,.759]],alaTorres,alaAcceso)
buenaFotos.push(murano,brizzo,alameda)
