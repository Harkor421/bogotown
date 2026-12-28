import {alzado47,edificio47,visitas47} from './cruce47.js'
// Calle 53, carrera 50 y dos tramos de las carreras 53 y 54. Ver FRENTES_CENTRO.md.
// El frente se describe desde el borde izquierdo mirando la fachada desde la calle.
const local=785627055,balcon=785627053,garaje=785627054,escalera=779915967
const quiosco=779915968,mesas=779915969,fiesta=779915972,farmacia=793478626
const lubricantes=783602268,casa=783602269,taller=793496030
const edificios=new Map([
 [local,[4.58,0]],[balcon,[6.94,0]],[garaje,[7.17,0]],[escalera,[10.46,3]],
 [quiosco,[10.46,1]],[mesas,[10.46,1]],[fiesta,[9.36,1]],
 [farmacia,[7.06,1]],[lubricantes,[4.98,3]],[casa,[4.66,3]],[taller,[4.7,2]]
])
export const edificioCentro=id=>edificios.get(id)||edificio47(id)
export const visitasCentro=[
 ...visitas47,
 ['techno',local,'Techno Accesorios · 2018',1205.5,1025.9,-.04,-.075,'Carrera 50 con calle 53',189328035],
 ['balcon-50',balcon,'Balcón de la carrera 50',1223.8,1032.7,-.021,-.144,'Carrera 50 con calle 50B',189328019],
 ['porton-50',garaje,'Pasaje de la carrera 50',1233.4,1029.4,.05,-.14,'Carrera 50 #50B-104',189328016],
 ['calle-53',escalera,'Pasaje comercial de la calle 53 · 2018',1187.03,997.36,1.51,-.226,'Calle 53 con carrera 50',189328066],
 ['terraza-52',quiosco,'Terraza de la carrera 52 · 2018',1206.2,969.8,3.055,-.205,'Calle 53 con carrera 52',189328084],
 ['carnaval-52',fiesta,'Mural de Carnaval · 2018',1218.8,963,2.79,-.19,'Carrera 52',189328090],
 ['biosanar',farmacia,'Droguería Biosanar Uno',1410.6,800.9,.625,-.12,'Carrera 53 #48-154, local 2',189328412],
 ['lubrialf',lubricantes,'Lubrialf',1616.7,676.2,2.735,-.054,'Carrera 54 #47-73',189328608],
 ['casa-54',casa,'Casa de la carrera 54',1630.8,671.5,2.73,-.076,'Carrera 54 #47-59',189328614],
 ['hermanos-mercado',taller,'Ingeniería Automotriz Hermanos Mercado · 2018',1487.8,726.2,2.84,-.077,'Carrera 54 #48-103',189328515]
]
export const otrosFrentes=[
 ['checho',local,'Checho · 2018',1210.72,1025.12,.427,-.055,'Carrera 50',189328027],
 ['peluquero',local,'El Palacio del Peluquero · 2018',1191.6,1011.4,1.43,-.056,'Calle 53',189328059]
]
const marfil=0xfff6df,blanco=0xfafafa,ladrillo=0xad604a,sombra=0x262739,
 plata=0xc6c3bc,vidrio=0x35454e,rojo=0xb31c31,granate=0x7f2d33,oro=0xfbc942,
 madera=0x743922,negro=0x17191e,menta=0x92bd91
export function alzadoCentro(b,detalle,marco,plano,caja,techo,avisos){
 if(edificio47(b.osm))return alzado47(b,detalle,marco,plano,caja,techo,avisos)
 const id=b.osm
 if(!edificios.has(id))return false
 const p=b.huella,h=b.h,n=p.length/2
 let l,x,z,dx,dz
 function lado(j){
  const i=2*j,k=(i+2)%p.length
  x=p[i];z=p[i+1]
  l=Math.hypot(p[k]-x,p[k+1]-z)
  dx=(p[k]-x)/l;dz=(p[k+1]-z)/l
  marco(x,z,dx,dz)
 }
 const pan=(u,y,w,a,c,d=.04)=>plano(u-w/2,y,d,w,0,0,0,a,0,0,1,1,c)
 function viga(u,y,w,a,d,c,inicio=.0){caja(u,y,inicio+d/2,w,a,d,c,0,true)}
 function texto(t,u,y,w,a,c='#ffffff',d=.2,expandir=false,tipografia){
  avisos.push({nombre:t,expandir,tipografia,x:x+u*dx-d*dz,z:z+u*dz+d*dx,dx,dz,y,w,h:a,colores:[null,0,c]})
 }
 function rotulo(t,u,y,w,a,c,tinta){
  viga(u,y,w,a,.155,c)
  texto(t,u,y+.065*a,w*.96,.87*a,tinta,.176)
 }
 function reja(u,y,w,a,d,c=negro,paso=.23){
  pan(u,y,w,.055,c,d)
  pan(u,y+a-.062,w,.062,c,d)
  if(detalle){
   const r=Math.ceil(w/paso)
   for(let i=0;i<=r;i++)pan(u-w*.5+w*i/r,y,.031,a,c,d+.003)
   pan(u,y+a*.46,w,.038,c,d+.004)
  }
 }
 function ventana(u,y,w,a,r=false){
  viga(u,y-.06,w+.13,a+.12,.055,marfil)
  pan(u,y,w,a,vidrio,.061)
  if(!detalle)return
  pan(u,y,w*.92,a*.9,0x415666,.064)
  viga(u,y-.12,w+.26,.11,.18,marfil)
  pan(u,y,.067,a,plata,.073)
  pan(u,y+a*.72,w,.056,plata,.073)
  if(r)reja(u,y,w,a,.113)
 }
 function mostrador(u,w,alto,color){
  pan(u,0,w,alto,0x1e1e2b)
  if(!detalle)return
  for(let j=0;j<4;j++){
   const y=.81+j*.42
   pan(u,y,w*.94,.049,plata,.061)
   const r=Math.floor(w/.26)
   for(let i=0;i<r;i++)pan(u+w*((i+.5)/r-.5),y+.048,.17,.215+.055*((j+i)%3),
    [color,0xcf9936,0x9887ac,0x30769e,0x71928f,0x4c4d50][(j*13+i*5+Math.floor(i/3))%6],.064)
  }
  viga(u,.08,w*.96,.65,.164,0x70888f)
  pan(u,.17,w*.90,.46,0x5a707e,.18)
  pan(u,.71,w,.038,plata,.17)
  pan(u,.14,.044,.56,plata,.185)
 }
 function persiana(u,y,w,a,c){
  pan(u,y,w,a,c,.062)
  if(detalle)for(let k=.14;k<a;k+=.125)pan(u,y+k,w,.022,0x372d35,.068)
  for(const f of [-1,1])viga(u+f*w*.5,y,.069,a,.102,plata)
 }
 function escalones(u,w,cantidad,d=.24,a=.143){
  for(let i=0;i<cantidad;i++)viga(u,i*a,w,a,d*(cantidad-i),0xbba692)
 }
 function franjas(){
  for(let i=0;i<6;i++)pan(l/2,.59*i,l,.591,i%2?rojo:oro,.026)
  viga(l/2,3.33,l,.155,1.16,rojo);viga(l/2,3.48,l,.08,1.17,granate)
 }
 for(let i=0;i<n;i++){
  lado(i)
  const color=id===balcon?ladrillo:id===farmacia?menta:id===casa?0xeccf98:id===escalera?0xf9d9b1:marfil
  pan(l/2,-.12,l,h+.12,color,0)
  pan(l/2,0,l,.26,0x82706a,.009)
  if(i!==edificios.get(id)[1]&&id!==quiosco&&id!==mesas)pan(l/2,h-.17,l,.16,0xb9af9d,.013)
 }
 techo(b,[lubricantes,casa].includes(id)?4:2,0xb4afa6)
 lado(edificios.get(id)[1])
 if(id===local){
  // Tres vanos con las vitrinas escalonadas y el letrero continuo en las dos caras.
  for(let i=0;i<3;i++)mostrador(1.96+i*3.27,2.94,2.95,0xd05058)
  for(let i=0;i<=3;i++)viga(.32+i*3.27,0,.31,3.06,.29,blanco)
  for(let i=0;i<3&&detalle;i++)for(let j=0;j<3;j++)pan(1.98+i*3.27,2.77+j*.082,2.26,.03,0x92979b,.066)
  function panel(u,w){
   viga(u,3.03,w,1.55,.56,blanco)
   viga(u,3.01,w,.057,.58,0xc8c4bb)
   texto('TECHNO',u+w*.089,3.82,w*.759,.747,'#174269',.577,true,'italic 600')
   texto('ACCESORIOS',u+w*.089,3.135,w*.755,.622,'#172739',.577,true,'italic 600')
   const v=u-w*.397,r=Math.min(.553,w*.087)
   for(let i=0;i<24;i++){
    const a=Math.PI*2*i/24,b=Math.PI*2*(i+1)/24
    plano(v+r*Math.cos(a),3.83+r*Math.sin(a),.58,
      r*(Math.cos(b)-Math.cos(a)),r*(Math.sin(b)-Math.sin(a)),0,
      -.099*Math.cos(a),-.099*Math.sin(a),0,0,1,1,i<12?0x3595b8:0x253b5b)
   }
   for(let j=0;j<16;j++){
    const t=j/16
    pan(v,3.83+r*(t*1.5-.88),Math.max(.022,t*r*1.66),r*.103,j<9?0x174269:0x2596b4,.603+.0001*j)
   }
  }
  panel(5.23,10.47)
  for(const [u,t,c,letra] of [[12.25,'CARBÓN',0x312326,'#f2a265'],[15.66,'Checho',oro,'#432626']]){
   pan(u,.04,3.02,2.89,sombra)
   rotulo(t,u,2.57,3.30,.96,c,letra)
   if(detalle){pan(u,.17,2.8,.48,0x8a4331,.13);pan(u+1.02,.7,.37,1.5,rojo,.13)}
  }
  if(detalle){
   for(const u of [10.68,12.27,13.81]){
    viga(u,4.072,.052,.084,.96,0x655446)
    plano(u,3.13,.018,0,1.03,.91,.07,0,0,0,1,1,0x554943)
   }
   for(let j=0;j<5;j++){
    viga(16.8,.37+.31*j,.68,.065,.14,0x878484)
    for(let i=0;i<4;i++)pan(16.55+i*.15,.465+.31*j,.094,.197,[0xea8d13,0xbf4122,0xa96e33,0x478866][i],.152)
   }
  }
  viga(12.25,4.15,3.3,.12,.95,0x83745d)
  viga(15.66,3.74,3.3,.15,.53,0xc2d5d0)
  lado(3)
  panel(l-2.08,4.16)
  mostrador(l-2.1,3.79,2.94,0x9f4737)
  for(let k=0;k<2;k++)persiana(1.86+3.58*k,.07,3.32,2.62,0x867980)
  rotulo('El Palacio del Peluquero',3.64,2.86,7.26,1.52,0x492245,'#ffefc7')
  viga(3.64,2.68,7.27,.124,.66,0x352a35)
  for(let i=0;i<3;i++)viga(.74+2.63*i,0,.104,.9,.105,0x24735a,1.04)
 }else if(id===balcon){
  for(let i=0;i<9;i++){
   const w=l/9
   viga(w*(i+.5),.1,w-.045,3.02,.23,i%2?0xbb8e72:0xc49675)
   if(detalle)for(let j=1;j<14;j++)pan(w*(i+.5),.1+.211*j,w-.066,.023,0x9f725b,.243)
  }
  viga(l/2,3.2,l*.81,.19,.72,marfil)
  ventana(4.84,3.5,5.78,2.59)
  reja(4.84,3.45,6.19,.94,.705,0x655f5d,.75)
  for(let j=0;j<3;j++)ventana(9.4,3.83+j*.81,.69,.55)
  viga(l/2,h-.43,l,.43,.57,marfil)
 }else if(id===garaje){
  pan(1.23,0,2.16,2.49,vidrio)
  rotulo('COMIDAS RÁPIDAS',1.25,2.36,2.46,.89,0x8b2823)
  pan(3.22,0,.98,2.32,madera)
  pan(5.98,.02,3.7,4.24,0x211e29)
  for(let i=0;i<9;i++)viga(4.17+i*.42,3.95,.13,.31,1.08,granate)
  escalones(1.26,2.35,2,.23,.12)
  ventana(.73,.26,.85,1.92);ventana(1.67,.26,.86,1.92)
  if(detalle){
   for(let i=0;i<8;i++)pan(4.42+i*.13,1.87+i*.155,.131,2.09-i*.16,0x804639,.104)
   reja(5.11,3.11,1.57,.86,.22,granate,.155)
   for(let j=0;j<5;j++)pan(7.51,1.2+j*.33,.38,.06,plata,.07)
   for(let j=0;j<5;j++)pan(6.1,1.72+j*.28,1.04-j*.12,.033,0x494349,.072)
  }
  ventana(1.34,4.31,1.73,1.68);ventana(5.96,5.73,1.71,.94,true)
  viga(l/2,h-.24,l,.24,.48,marfil)
 }else if(id===escalera){
  for(let k=0;k<2;k++){
   for(const y of [3.63,3.91,6.58])pan(l/2,y+3.32*k,l,.22,ladrillo,.065)
   for(const u of [2.4,6.2,9.87,13.38,17.23]){
    ventana(u,4.56+3.22*k,2.28,1.63,true)
    for(const f of [-1,1])viga(u+f*1.42,4.14+3.2*k,.29,2.48,.204,ladrillo)
   }
  }
  for(let i=0;i<6;i++)pan(1.95,.59*i,3.9,.59,i%2?rojo:oro,.026)
  viga(1.95,3.33,3.9,.155,1.16,rojo)
  pan(2,.05,3.56,2.88,vidrio,.038)
  for(let j=0;j<4;j++)mostrador(5.51+j*2.49,2.33,2.86,0x54968c)
  rotulo('Celuaccesorios',9.16,2.72,9.85,1.04,blanco,'#aa322e')
  viga(9.16,2.66,9.93,.098,.47,marfil)
  escalones(17.48,4.06,5,.212)
  pan(17.45,.715,3.69,2.25,sombra,.06)
  rotulo('SuperGIROS',17.47,2.96,3.93,.82,0x1b517f)
  viga(17.38,6.61,4.96,.182,.84,marfil)
  reja(17.38,6.79,4.81,.91,.81,granate)
  viga(l/2,h-.26,l,.26,.26,ladrillo)
 }else if(id===quiosco||id===mesas||id===fiesta){
  franjas()
  for(const y of [3.7,6.71]){
   pan(l/2,y,l,.29,ladrillo,.075)
   for(let i=0;i<Math.floor(l/3);i++)ventana(1.4+i*3.1,y+.67,1.89,1.72,true)
  }
  viga(l/2,h-.23,l,.23,.32,ladrillo)
  if(id===fiesta){
   pan(5.1,0,9.83,3.63,0x473858,.053)
   for(let i=0;i<11;i++)viga(.79+i*.84,.86,.18,.91,.104,[oro,menta,rojo][i%3])
   rotulo('CARNAVAL 2018',5.1,2.31,9.7,1.18,0x702952,'#ffe747')
   viga(5.1,2.19,9.78,.12,.31,oro)
   for(const x of [.55,4.98,9.66])viga(x,0,.111,3.65,.23,oro)
  }else{
   pan(l/2,.09,l-.52,2.68,0x513a2b,.069)
   for(let i=0;i<Math.floor(l/1.82);i++){
    const u=i*1.79+.98
    viga(u,.81,.92,.075,.68,marfil,.33)
    viga(u,0,.082,.81,.082,plata,.64)
    for(const v of [-.63,.63]){
     viga(u+v,.46,.41,.07,.49,rojo,.36)
     viga(u+v,0,.065,.46,.08,plata,.56)
    }
   }
   reja(l/2,0,l-.16,1,1.12,plata,1.24)
  }
 }else if(id===farmacia){
  for(const j of [0,1]){
   lado(j)
   pan(l/2,0,l,3.18,marfil)
   pan(l/2,.04,l,.55,menta,.049)
   viga(l/2,3.01,l,.21,.91,blanco)
   const cartel=j===1?l/2:l-4.05
   rotulo('DROGUERÍA',cartel-1.99,3.22,3.99,.76,blanco,'#294680')
   rotulo('BIOSANAR',cartel+1.97,3.22,3.96,.76,blanco,'#bc1c30')
   const fin=j===1?0:l
   viga(fin,3.22,.24,.76,.257,blanco,-.08)
   if(j===1){
    mostrador(2.3,3.45,2.98,0x55ba9d)
    ventana(6.67,.99,2.77,1.59,true)
    pan(4.41,0,.17,3.01,menta,.072)
    viga(l/2,4.05,l-.79,.21,.68,menta)
    ventana(2.75,4.23,1.86,2.13)
    ventana(6.29,4.38,1.76,1.69)
    reja(l/2,4.22,l-.81,.89,.668,blanco,.207)
    for(let i=0;i<9;i++)viga(.64+.28*i,2.77,.28,.145,.937,i%2?blanco:menta)
   }else{
    for(const u of [2.66,6.61,10.58]){
     ventana(u,.93,2.32,1.7,true)
     ventana(u,4.45,2.17,1.68)
    }
    reja(6.03,0,11.89,2.96,.661,0x393131,.252)
    for(const v of [.18,5.31,11.85])viga(v,0,.19,3.04,.23,menta,.49)
   }
   viga(l/2,h-.21,l,.21,.32,menta)
  }
 }else if(id===lubricantes){
  pan(l/2,1.79,l,.34,rojo,.051)
  for(let i=0;i<8;i++){
   pan(1.12+i*1.91,4.09,1.11,.29,ladrillo,.05)
   if(detalle)for(let k=0;k<5;k++)pan(.72+i*1.91+k*.2,4.14,.121,.14,granate,.064)
  }
  ventana(2.3,1.12,1.62,1.5,true)
  viga(4.3,.04,1.16,2.36,.196,plata)
  persiana(7.0,.32,2.79,2.40,rojo)
  rotulo('LUBRIALF',7,2.76,3.14,.82,blanco,'#b81821')
  pan(9.46,0,1.39,2.67,madera,.054)
  reja(9.46,0,1.43,2.72,.14,rojo)
  viga(9.46,2.84,1.94,.12,.32,marfil)
  texto('Carrera 54   47 - 73',9.46,3.07,1.82,.26,'#7b2721',.082)
  texto('LUBRICANTES',3.56,3.16,3.46,.29,'#272626',.096)
  for(let i=0;i<2;i++)viga(l-1.17-2.04*i,.03,2.02,3.91,.09,i?0xab1727:0xc52e36)
  if(detalle)for(let i=0;i<8;i++)pan(l-2.16,.32+i*.47,4,.022,granate,.103)
  viga(l/2,h-.22,l,.19,.60,0xc4bdad)
  if(detalle){
   for(let i=.11;i<l;i+=.26)viga(i,h-.136,.082,.051,.66,0x706e66)
   for(let i=0;i<4;i++)pan(2.51,2.92+i*.17,2.06-i*.11,.023,0x694a3d,.058)
   for(let i=0;i<3;i++)pan(4.31,.29+i*.69,.81,.35,0x413c46,.21)
   pan(11.57,.62,.84,1.03,0x182445,.12)
   pan(11.57,1.45,.85,.177,oro,.13)
   pan(11.47,2.52,.64,.95,rojo,.127)
   pan(11.47,3.47,.34,.24,granate,.129)
  }
 }else if(id===casa){
  pan(l/2,.03,l,.82,granate)
  for(const u of [2.09,l-2.06])ventana(u,1.43,2.01,1.74,true)
  pan(l/2,.76,1.33,2.58,madera)
  reja(l/2,.75,1.3,2.62,.134)
  for(const u of [l*.35,l*.65])viga(u,0,.24,3.75,.4,granate)
  escalones(l/2,2.79,5,.21,.15)
  viga(l/2,3.79,l,.29,.54,marfil)
  viga(l/2,h-.21,l,.21,.29,marfil)
 }else if(id===taller){
  pan(l/2,0,l,h,rojo,.06);viga(l/2,h-.32,l,.32,.18,0x1c4075)
  const w=l*.7
  pan(l/2,.19,w,2.61,0x36272a,.065)
  if(detalle)for(let j=0;j<5;j++)viga(l*.21+j*l*.146,.17,.045,2.62,.086,plata)
  rotulo('HERMANOS MERCADO',l/2,2.96,l-.13,.854,0xb7292a)
  texto('INGENIERÍA AUTOMOTRIZ',l/2,3.86,l-.32,.37,'#261917',.099)
  for(const u of [.42,l-.42])for(let i=0;i<3;i++)pan(u-.25+i*.237,1.15+(i%2)*.22,.24,.224,oro,.127)
 }
 return true
}
