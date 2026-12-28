import {textoPlaca} from './placas.js'
// Dos tipos de frente observados en la carrera 52 y las calles 42 y 47.
// Las proporciones son interpretaciones. Ver CASAS.md para las fotos utilizadas.
// El origen local coincide con la mitad del frente. +z apunta a la calle.
const {min,max,abs}=Math
const cal=0xfffaed,yeso=0xede6d6,hierro=0x393534,oscuro=0x323131
const bandas=[0x288f87,0x9b4e39,0x627c86,0x903543,0x27b3af,0xa85f43]
const zocalos=[0,0,0xb7ac9b,0xd7c5b6,0xa18671,0xede6da]
const acotar=(x,a,b)=>min(b,max(a,x))

// La clase de muro municipal solo es visible si Catastro declara que no
// hay revestimiento. Los códigos 3, 4 y 5 son madera, prefabricado y
// bloque/ladrillo. La clase mixta no permite deducir el color del ladrillo.
export function materialVisto(b){
 const m=b.ficha?.material
 if(m)return m==='wood'?3:m==='cement_block'?5:0
 const v=b.materiales
 return v?.[4]===1&&v[2]>=3&&v[2]<=5?v[2]:0
}
// Los paños opacos 1 y 2 no tienen iluminación nocturna. Se recorta el
// remate horizontal del 1 para sugerir juntas de tablas o paneles de concreto.
export function paredVista(plano,b,tipo,l,h,tint){
 const tono=b.ficha?.color?tint:tipo===3?0xcc986c:tipo===4?0xe1dfd7:0xe3cabe
 const bloques=tipo===5
 const n=Math.max(1,Math.round(l/(bloques?1.68:tipo===3?.76:5.2)))
 plano(-l*.5,-.1,0,l,0,0,0,h+.1,0,bloques?2:1,n,bloques?(h+.1)/.42:.73,tono,.75,0,bloques?0:.12)
}

// El llamador ya ha descartado los modelos individuales y los otros lados.
// Se mantiene la firma de plano, con u0,v0 al final para recortar el atlas.
export function detalleCasa(b,l,pisos,bajo,plano,caja,tint,pared,inscribir){
 const f=b.ficha,mat=b.materiales,acabado=mat?.[4]||0,visto=materialVisto(b)
 if(b.tipo!=='casa'||b.censo||b.especial||b.retranqueos||f?.nombre||f?.giro||
    b.numeracion?.[6]||l<4||l>14||!(pisos===1||pisos===2)||
    !(bajo>=2.55&&bajo<=4.8)||!Number.isFinite(l)||
    (!visto&&(pared!==1||acabado===1||f?.material&&f.material!=='plaster'&&f.material!=='concrete')))return false

 const id=b.osm??b.catastro??b.semilla??1,patron=abs(id)%6
 const mezcla=Math.imul(id^b.semilla,0x9e3779b1)>>>0,clave=mezcla^(mezcla>>>16)
 const H=pisos*bajo,L=l*.5,alto=pisos===2
 const claro=!!(clave&2),marco=claro?cal:hierro
 const frente=b.numeracion
 const medida=frente?.[5]===1&&frente[1]===(b.frenteAnterior??b.frente)?frente[4]*.1:NaN
 const lateral=l<5.5||!!(clave&4)
 const anchoPuerta=min(1.23,.936+.038*(l-4))
 const limite=L-anchoPuerta*.5-.293
 // Se puede orientar la puerta hacia una placa única. La placa no identifica
 // el centro del vano y los bordes siempre necesitan espacio para la jamba.
 let puerta=medida>=0&&medida<=l?acotar(medida-L,-limite,limite):
   (clave&1?1:-1)*(lateral?limite*.82:.064*l)
 if(!Number.isFinite(medida)&&l<5.3&&L+abs(puerta)-anchoPuerta*.5<1.92)puerta=(puerta>0?1:-1)*limite*.68
 const hoja=puerta-anchoPuerta*.5,fin=puerta+anchoPuerta*.5
 const amplio=max(hoja+L,L-fin)
 const porton=l>=6.85&&amplio>3.44&&(amplio>=4.90||min(hoja+L,L-fin)>1.39)&&((clave>>4)&3)===(alto?1:2)
 const dintel=acotar(bajo*(.696+((clave>>>18)&7)*.011),2.06,2.58)
 const respiro=bajo-dintel>.665&&(clave&384)===128
 const zocalo=acabado>=2?zocalos[acabado]:bandas[patron]
 const ladrillo=!f?.material&&!f?.color&&!acabado&&(clave&0x700)===0x300
 const liso=visto||!ladrillo&&(!!f?.color||f?.material||alto&&!(clave&64)||(clave&0x3000)===0x1000)
 const base=acabado>=2?min(.56,bajo*.13):liso?.18:min(.95,bajo*(.2+.036*((clave>>>17)&3)))

 function cara(x,y,z,w,h,c,op=1){
  plano(x-w*.5,y,z,w,0,0,0,h,0,0,1,1,c,op)
 }
 // Todas las aberturas reutilizan el mismo atlas y su máscara de emisión.
 // u y v se miden dentro del paño de 496 × 240, sin contar el margen.
 function recorte(x,y,z,w,h,num,u,v,du,dv,color=0xffffff){
  plano(x-w*.5,y,z,w,0,0,0,h,0,num,du/496,dv/240,color,.94,u/496,1-(v+dv)/240)
 }
 // Aleros y losas. Se dibujan únicamente las caras visibles desde fuera.
 function repisa(x,y,w,h,d,c,volada){
  const a=x-w*.5,e=x+w*.5
  cara(x,y,d,w,h,c,.77)
  plano(a,y+h,d,w,0,0,0,0,-d,0,1,1,c)
  plano(a,y,0,0,0,d,0,h,0,0,1,1,c,.74)
  plano(e,y,d,0,0,-d,0,h,0,0,1,1,c,.74)
  if(volada)plano(a,y,0,w,0,0,0,0,d,0,1,1,yeso,.75)
 }
 function calado(x,w){
  // Dos hileras de bloques abiertos bajo el alero.
  const y=dintel+.119
  cara(x,y,.024,w,.187,oscuro)
  cara(x,y+.078,.031,w,.031,tint)
  const n=acotar(Math.round(w/.244),3,6)
  for(let j=1;j<n;j++)cara(x+w*(j/n-.5),y,.036,.034,.187,tint)
 }
 function ventana(x,w,alta,ancha=false){
  const y=alta?bajo+.861:max(base+.079,dintel-(ancha?1.187:1.351)+.054*((clave>>>20)&3))
  const h=(alta?bajo+dintel:dintel)-y
  // El cerco, los retornos junto a las jambas y la repisa dan profundidad
  // a la reja del atlas. Su posición sigue a la anchura de cada ventana.
  const metal=alta?yeso:marco
  cara(x,y-.05,.025,w+.116,h+.107,metal,.83)
  const integrada=claro||l>8.8
  const n=alta?((x>0)!==!!(clave&0x10000)?25:31):integrada?24:31
  if(!alta&&claro&&w>1.59&&clave&0x4000)
   recorte(x,y,.042,w,h,8+patron,309,65,149,86)
  else if(w>1.65)recorte(x,y,.042,w,h,n,252,45,207,112)
  else recorte(x,y,.042,w,h,n,30,45,141,112)
  if(!alta&&!integrada){
   const cant=min(8,Math.ceil(w/.212))
   for(let i=1;i<cant;i++)cara(x+w*(i/cant-.5),y,.095,.027,h,marco)
   cara(x,y+h*.52,.099,w,.033,marco)
  }
  for(const signo of [-1,1]){
   const a=x+signo*w*.5
   plano(a,y,signo<0?.093:.042,0,0,.051*signo,0,h,0,0,1,1,metal,.69)
   cara(a+signo*.022,y,.093,.047,h,metal,.81)
  }
  cara(x,y-.076,.135,w+.157,.074,alta?yeso:cal,.76)
  plano(x-w*.5-.078,y-.002,.135,w+.157,0,0,0,0,-.12,0,1,1,cal)
  if(respiro&&!alta&&(!alto||l<7.2))calado(x,w*.83)
 }
 // Paño continuo hasta la cubierta. No se abre ningún hueco de colisión.
 if(visto){
  paredVista(plano,b,visto,l,bajo,tint)
  if(alto)plano(-L,bajo,0,l,0,0,0,H-bajo,0,0,1,1,tint,.84)
 }else plano(-L,-.1,0,l,0,0,0,H+.1,0,0,1,1,tint,.755)
 if(ladrillo){
  // Tira maciza de ladrillo de la planta alta del atlas, sin ventanas.
  const n=l>9?2:1
  for(let j=0;j<3;j++)for(let i=0;i<n;i++)
   recorte((i+.5)*l/n-L,j*base/3,.009,l/n,base/3,25,2,16,492,20,0xd8aaa1)
 }else if(acabado>=3){
  plano(-L,0,.009,l,0,0,0,base,0,2,Math.ceil(l/2.1),.5,zocalo,.8)
 }else if(!visto)cara(0,0,.009,l,base,liso&&!acabado?0x8b8580:zocalo,.71)
 if(!liso&&(clave&32))cara(0,base,.012,l,.059,cal)
 // Entrada de madera tras la reja metálica y umbral corto.
 cara(puerta,.045,.026,anchoPuerta+.117,dintel+.022,marco,.81)
 const montante=dintel-.465
 recorte(puerta,.094,.043,anchoPuerta,montante-.094,8+patron,195,135,73,84)
 recorte(puerta,montante,.043,anchoPuerta,.465,claro?24:31,30,60,141,56)
 cara(puerta,montante,.067,anchoPuerta,.068,marco)
 for(let j=0;j<6;j++)cara(hoja+.028+(anchoPuerta-.056)*j/5,.092,.104,.023,dintel-.09,marco,.79)
 for(const v of [.197,1.049,dintel-.076])cara(puerta,v,.11,anchoPuerta,.032,marco)
 if(!claro&&(clave&16)){
  for(const s of [-1,1])for(const t of [-1,1])
   plano(puerta,.035*t+1.13+.151*t,.116,s*.186,-t*.186,0,0,s*.042,0,0,1,1,marco)
 }
 cara(puerta,.012,.146,anchoPuerta+.18,.084,yeso,.73)
 plano(hoja-.09,.096,.146,anchoPuerta+.18,0,0,0,0,-.141,0,1,1,yeso)
 if(inscribir&&Number.isFinite(medida)){
  const n=textoPlaca(frente[2])
  if(n){
   // Sobre el vano salvo si la cornisa o los calados dejan muy poco sitio.
   const y=respiro||bajo-dintel<.43?dintel-.298:dintel+.074
   const paso=min(.079,.61/n.length)
   cara(puerta,y-.019,.12,paso*n.length+.086,.174,cal)
   cara(puerta,y-.009,.124,paso*n.length+.063,.154,0x183046)
   inscribir(puerta,y,.129,n,paso)
  }
 }
 if(respiro)calado(puerta,anchoPuerta)
 if(!alto&&!respiro&&bajo>dintel+.615&&!mat?.[1]&&(clave&0x3800)===0){
  // Pequeño tejaroz sobre la entrada.
  const w=anchoPuerta+.495,y=dintel+.326
  plano(puerta-w/2,y,.322,w,0,0,0,.133,-.322,3,1,.26,0xffffff)
  cara(puerta,y-.063,.322,w,.064,0x943621)
  for(const s of [-1,1])cara(puerta+s*(w*.5-.058),y-.19,.104,.101,.201,cal)
 }
 const ladoPorton=puerta<0?1:-1
 for(const s of [-1,1]){
  let a=s<0?-L:fin,c=s<0?hoja:L
  if(porton&&s===ladoPorton){
   const w=min(3.11,c-a-.46),x=s*(L-.228-w*.5)
   cara(x,0,.027,w+.12,dintel+.071,marco,.87)
   recorte(x,.046,.055,w,dintel-.046,8+patron,20,54,157,167)
   cara(x,.04,.087,.041,dintel-.04,marco)
   if(s<0)a+=w+.38
   else c-=w+.38
  }
  const tramo=c-a
  if(tramo<1.38)continue
  const n=tramo>6.62?2:1
  const paso=tramo/n,w=min(paso-.561,1.36+(paso-1.6)*.235,2.17)-.036*((clave>>>11)&3)
  for(let j=0;j<n;j++)ventana(a+paso*(j+.5),w,false,w>1.9)
 }
 if(alto){
  const balcon=l>5.9&&!!(clave&512)
  const lado=puerta>0?1:-1
  const ancho=min(4.39,l*.52)
  repisa(0,bajo-.157,l,.157,.195,cal,true)
  if(balcon){
   const x=lado*(L-ancho*.5-.131)
   cara(x,bajo,.03,ancho,2.496,0x514d47,.56)
   recorte(x,bajo+.068,.048,ancho-.33,2.28,26,17,6,458,196,0xcdd0ce)
   repisa(x,bajo-.133,ancho+.07,.154,.48,cal,true)
   const material=claro?cal:0x888f91
   for(const y of [.072,.43,.713,.962])cara(x,bajo+y,.458,ancho,.042,material)
   for(const s of [-1,1]){
    const a=x+s*ancho*.5
    for(const y of [.072,.962])plano(a,bajo+y,s>0?.458:.022,0,0,-s*.436,0,.042,0,0,1,1,material)
   }
   const postes=claro?8:4
   for(let k=0;k<=postes;k++)cara(x+(ancho-.06)*(k/postes-.5),bajo+.014,.461,claro?.079:.036,.974,material)
   const tramo=l-ancho-.274
   ventana(-lado*(ancho+.15)*.5,min(2.89,tramo-.51),true)
  }else{
   const n=l<5.2?1:l<10.4?2:3
   for(let k=0;k<n;k++)ventana(-L+l*(k+.5)/n,min(2.59,l/n-.67),true)
  }
 }
 const altoAlero=alto?.163:.126
 const voladizo=alto?.41:acotar(l*.046,.211,.418)
 repisa(0,H-altoAlero,l,altoAlero,voladizo,cal,true)
 if(!alto&&!f?.color&&(clave&0x4100)===0)cara(0,H-.124,voladizo+.004,l,.08,zocalo)
 if((mat?.[1]===2||mat?.[1]===4||!mat?.[1]&&!alto)&&!f?.techo)
  plano(-L,H-.047,voladizo+.009,l,0,0,0,.047,0,7,Math.ceil(l/4.45),.09,0xb2a59a)
 return true
}
