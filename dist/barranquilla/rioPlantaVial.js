import {destinoPlanta} from './plantasNorte.js'

const {hypot,round,max,min,atan2}=Math
const claro=0xeee8db,marfil=0xe6dcce,piedra=0xbfac99,celosia=0xb7b2a6
const sombra=0x4e5a59,bronce=0x56544b,vidrio=0x647c7e

function frente(d,q,r,estilo){
 const i=q.frentePropio,[x,z]=q.p[i],[u,v]=q.p[(i+1)%q.p.length]
 const w=hypot(u-x,v-z),a=atan2(z-v,u-x),c=(u-x)/w,s=(z-v)/w
 const b=(t,y,k,l,h,f,tono,acabado)=>d.caja((x+u)*.5+c*t+s*k,y,(z+v)*.5-s*t+c*k,l,h,f,a,tono,acabado)
 // El fondo coincide con el borde de la planta. Se mantienen libres
 // las paredes que dan a menos de medio metro de otra construcción.
 const n=max(1,round(w/(estilo===2?3.28:4.33))),paso=w/n,dy=q.h/q.filas
 const junta=estilo===0?claro:estilo===1?piedra:estilo===2?celosia:marfil
 // Zócalo continuo sobre la base. La primera hilada puede quedar
 // parcialmente enterrada donde la acera está en pendiente.
 const bajo=q.filas===1
 const borde=bajo?.728:.358
 b(0,(borde-.918)/2,.047,w,borde+.918,.116,piedra,bajo?(estilo%2?'lajas':'lavado'):undefined)
 if(d.detalle){
  b(0,borde+.021,.074,w,.047,.144,claro)
  b(0,borde-.036,.099,w,.038,.066,bronce)
 }
 // La imposta queda por detrás de la visera. El goterón continuo
 // separa la sombra de la losa de la banda de remate.
 if(bajo){
  b(0,q.h-.296,.068,w,.384,.182,junta)
  if(d.detalle)b(0,q.h-.429,.165,w,.035,.027,bronce)
 }
 b(0,q.h-.04,.082,w+.024,.188,.218,junta)
 for(let j=0;j<q.filas;j++){
  const y=dy*j
  const vuelo=estilo===1?.441:estilo===2?.293:.211
  if(j&&estilo!==3)b(0,y+.041,.071,w,.159,.181,junta)
  if(estilo===1||estilo===2)b(0,y+dy-.242,vuelo*.45,w-.073,.094,vuelo,claro)
  for(let k=0;k<n;k++){
   const t=(k+.5)*paso-w*.5
   const bajo=r||j===0&&estilo===2
   const l=min(3.187,paso*(bajo?.651:estilo===1?.692:.573))
   const h=bajo?min(1.027,dy*.34):min(1.962,dy*.564)
   const centro=y+min(dy-.439-h*.5,bajo?dy*.665:dy*.528)
   const marco=estilo===3?bronce:junta
   b(t,centro,.043,l+.229,h+.224,.138,marco)
   b(t,centro,.128,l+.063,h+.066,.06,bronce)
   const hojas=l>2.29?3:l>1.057?2:1
   for(let m=0;m<hojas;m++){
    const p=t+(m+.5-hojas*.5)*l/hojas
    b(p,centro,.157,l/hojas-.041,h,.051,(k*5+j*3+m+estilo)%4===0?sombra:vidrio)
   }
   if(!d.detalle)continue
   b(t,centro-h*.5-.078,.136,l+.262,.081,.318,claro)
   if(estilo===3||!j&&!r){
    const ancho=l+.112,arriba=centro+h*.5
    b(t,arriba+.063,.194,ancho+.13,.078,.402,claro)
    if(estilo===3){
     b(t,centro+.312*h,.189,l,.041,.055,bronce)
     for(const e of [-1,1])b(t+e*(ancho*.5+.047),centro,.111,.071,h+.136,.277,marfil)
    }
   }
   if(r){
    for(let m=0;m<4;m++)b(t,centro+(m-1.5)*h/4,.199,l,.052,.124,celosia)
   }else if(!j&&estilo===0){
    const g=max(3,round(l/.264))
    for(let m=1;m<g;m++)b(t+l*(m/g-.5),centro,.247,.028,h+.081,.043,bronce)
   }
  }
 }
}
function contieneCentro(p){
 let dentro=false
 for(let i=0;i<p.length;i++){
  const [x,z]=p[i],[u,v]=p[(i+1)%p.length]
  if((z>0)!==(v>0)&&x+(u-x)*z/(z-v)>0)dentro=!dentro
 }
 return dentro
}
export function piezaVial([codigo,id,via,placa,x,z,h,pisos,t,p,i,medianeras,calle,mira,vuelo,barrio='Altos de Riomar']){
 const [x0,z0]=p[i],[x1,z1]=p[(i+1)%p.length]
 const ancho=hypot(x0-x1,z0-z1),aux=h<4&&ancho<6
 const q={x,z,h,p,t,filas:pisos||max(1,round(h/3.12)),ancho,frentePropio:i,medianeras}
 const cat=codigo[0]==='c',num=codigo.slice(1)
 const fuente=cat?'https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/310':'https://www.openstreetmap.org/way/'+num
 const nombre=placa?via+' · referencia '+placa:(aux?'Anexo':'Volumen')+' hacia la '+via.split(' ')[1]+' · '+num.slice(-4)
 const dir=via+(placa?' cerca del '+placa:'')+' · '+barrio
 const alcance=(cat?'Planta de Catastro. ':'Planta de OpenStreetMap. ')+(pisos?'Niveles según el mapa. ':'Altura provisional. ')+(placa?'Placa próxima por comprobar. ':'')+'Fachadas, cubierta y acceso pendientes de foto.'
 const v=destinoPlanta(q,id,nombre,dir,fuente,alcance,calle,mira,vuelo)
 // En las plantas cóncavas el punto central puede estar en el patio.
 const [u,w]=p[i], [r,s]=p[(i+1)%p.length]
 if(!contieneCentro(p)){
  const X=x+(u+r)*.5+(s-w)*.18/ancho,Z=z+(w+s)*.5-(r-u)*.18/ancho
  v.ocultar=[[X,Z]]
  const cam=v.perspectivas[0],[a,y,b]=cam.ojo
  // Trasladar también la cámara para conservar la distancia horizontal.
  cam.ojo=[a+X-x,y,b+Z-z]
  cam.inclinacion=atan2(y-h*.88,hypot(a-x,b-z))
 }
 v.pisosJuego=pisos
 const cuerpo=v.dibujar
 v.dibujar=d=>{
  cuerpo(d)
  d.orientar(x,z,0)
  frente(d,q,aux,(p.length+Number(num)+pisos)%4)
  d.orientar()
 }
 return v
}

