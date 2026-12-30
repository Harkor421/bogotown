// Contornos de © colaboradores de OpenStreetMap. Ver plantasNorte.md.
// Alzados provisionales, sin rótulos ni fotos atribuidas a estas plantas.
const {sin,cos,hypot,atan2,PI}=Math
const gala={x:-3375.1,z:-992,p:[[8,-10.2],[-3.2,-10.6],[-3.5,-2.2],[-7.5,-2.4],[-7.9,10.3],[7.3,10.8]],h:12.48,filas:4,t:0xe4dbcc}
const pravia={x:-3855.6,z:-1133.6,p:[[2.7,12.4],[6.6,-9],[1.7,-11.5],[-0.6,-1.5],[-2.6,-1.9],[-2.8,-0.7],[-4.5,-1.1],[-5.9,5.3],[-6.6,5.4],[-7.7,10.1]],h:21.84,filas:7,t:0xe9e7df}
const samp={x:-2259.2,z:-1894.4,p:[[7.5,9.2],[11.9,-0.9],[-7.6,-9.2],[-11.9,0.9]],h:6,filas:2,t:0xded9ca}
const fondo={x:-2269.4,z:-1874.5,p:[[-5.3,7],[-2.5,0.5],[0.7,1.9],[-2.1,8.3],[8.4,12.8],[14.7,-1.8],[7,-5.1],[7.4,-6.1],[-0.9,-9.6],[-1.3,-8.6],[-8.9,-11.9],[-15.2,2.8]],h:15.6,filas:5,t:0xdfd2c2}
const piedra=0xb9ada1,marco=0xd4d3cb,agua=0x597078,humo=0x4a565b,cal=0xf1eee3
function extruir(T,p,h,corte){
 const figura=new T.Shape()
 for(const [i,[x,z]] of p.entries())figura[i?'lineTo':'moveTo'](x,-z)
 figura.closePath()
 const geometria=new T.ExtrudeGeometry(figura,{depth:h+1.65,bevelEnabled:false})
 geometria.rotateX(-PI*.5).translate(0,-1.65,0)
 // Se sustituye un tramo completo por un paño con un vano practicable.
 // Se localiza el segmento en la planta, sin suponer un orden de triángulos
 // de la extrusión. Las caras horizontales conservan la planta completa.
 if(corte!=null){
  const a=p[corte],b=p[(corte+1)%p.length]
  const pos=geometria.attributes.position,indices=[]
  function extremo(j){
   return [a,b].some(([x,z])=>hypot(pos.getX(j)-x,pos.getZ(j)-z)<.0001)
  }
  let quitados=0
  for(let j=0;j<pos.count;j+=3){
   if(extremo(j)&&extremo(j+1)&&extremo(j+2))quitados++
   else indices.push(j,j+1,j+2)
  }
  if(quitados!==2)throw Error('Vano de terraza fuera de la planta')
  geometria.clearGroups()
  geometria.setIndex(indices)
 }
 return {geometria}
}
function pared(d,q,i){
 const [x,z]=q.p[i],[u,v]=q.p[(i+1)%q.p.length]
 const w=hypot(u-x,v-z),a=atan2(z-v,u-x),C=cos(a),S=sin(a)
 function b(t,y,k,l,h,f,color){
  d.caja((x+u)*.5+C*t+S*k,y,(z+v)*.5-S*t+C*k,l,h,f,a,color)
 }
 const g=q===gala,pr=q===pravia,sa=q===samp
 const ingreso=(q.frente===i)||(g&&i===0)||(pr&&i===6)||(sa&&i===1)||(q===fondo&&i===7)
 const altura=q.h/q.filas
 // Las cornisas siguen incluso los tramos cortos de la escalera.
 b(0,q.h+.014,.008,w+.041,.199,.196,cal)
 b(0,-.308,.011,w,1.452,.094,piedra)
 if(w<2.79)return
 const modulos=g?[3,2,1,3,4,5][i]:pr?(i===0?5:i===9?3:i===2?2:1):Math.max(1,Math.round(w/4.33))
 const ancho=w/modulos
 const hueco=(t,y,l,h,alto,tono)=>{
  b(t,y,.032,l+.176,h+.19,.114,alto?0xbbb8af:0xa5a69f)
  b(t,y,.117,l,h,.067,tono)
  if(!d.detalle)return
  b(t,y,.169,.043,h,.063,marco)
  b(t,y-h*.5,.117,l+.167,.072,.249,cal)
  if(alto)b(t,y+h*.237,.161,l,.046,.05,marco)
 }
 // La separación entre huecos se ajusta por tramo. No se atraviesan
 // las medianeras más próximas de la 59B ni el retranqueo de Gala.
 const corto=(g&&i===2)||(q===fondo&&[0,1,2].includes(i))
 for(let j=ingreso?1:0;j<q.filas;j++){
  const y=j*altura
  if(!corto&&(pr||g&&i===0))b(0,y+.217,.052,w,.131,.152,pr?0xb7b7ae:cal)
  for(let k=0;k<modulos;k++){
   const t=ancho*(k+.5)-w*.5
   const esAlto=pr&&(i===6||i===1||i===9&&k===1)
   const l=corto?.67:esAlto?2.143:Math.min(ancho*(sa?.592:.468),2.022)
   const galeria=q.frente===i&&j>0&&(k===0||k===modulos-1)
   if(galeria){
    const largo=Math.min(3.473,ancho-.108),salida=q.salida
    hueco(t,y+1.48,largo-.22,2.35,true,(k+j)%3?agua:humo)
    b(t,y+.106,salida*.5,largo,.22,salida,cal)
    b(t,y+1.199,salida-.077,largo,.057,.081,humo)
    if(d.detalle){
     for(const s of [-1,1]){
      b(t+s*(largo*.5-.038),y+.718,salida*.5,.084,1.141,salida,marco)
     }
     d.cristalClaro((x+u)*.5+C*t+S*(salida-.091),y+.699,(z+v)*.5-S*t+C*(salida-.091),largo-.205,.86,.051,0x82a1ad,a)
     b(t,y+.699,salida-.051,.047,.934,.059,marco)
    }else b(t,y+.702,salida-.061,largo-.139,.875,.057,agua)
    continue
   }
   const h=corto?.677:esAlto?2.115:sa?1.398:1.573
   hueco(t,y+(corto?2.036:esAlto?1.532:1.713),l,h,esAlto,(j+3*k+i)%4===0?humo:agua)
   if(d.detalle&&g&&!corto&&i!==5){
    b(t,y+2.594,.128,l+.31,.092,.277,piedra)
    for(const s of [-1,1])b(t+s*l*.38,y+2.502,.126,.074,.114,.169,marco)
   }
   if(d.detalle&&esAlto){
    for(const r of [.534,1.44])b(t,y+r,.318,l+.232,.045,.044,humo)
    for(const s of [-1,1])b(t+s*(l+.188)*.5,y+.991,.314,.037,.947,.061,humo)
    d.cristalClaro((x+u)*.5+C*t+S*.29,y+.989,(z+v)*.5-S*t+C*.29,l+.151,.874,.03,0x93afb5,a)
   }
  }
 }
 if(!ingreso)return
 const puerta=q.frente===i?2.297:g?1.739:sa?-.849:pr?.378:0,anchoP=pr?2.055:1.81
 hueco(puerta,1.509,anchoP,2.523,true,0x31464b)
 b(puerta,2.893,.509,anchoP+1.41,.193,1.177,cal)
 for(const s of [-1,1]){
  b(puerta+s*(anchoP*.5+.318),1.023,.188,.433,3.577,.427,piedra)
  if(d.detalle)b(puerta+s*.124,1.526,.211,.042,.683,.044,0xb7b6ab)
 }
 if(g||sa||q.frente===i){
  const t=q.frente===i?-2.715:g?-2.342:5.822,L=q.frente===i?4.349:g?4.222:4.983
  b(t,1.35,.08,L,2.786,.191,0x5b5954)
  if(d.detalle)for(let j=0;j<17;j++)b(t,.213+.147*j,.204,L-.152,.115,.043,0x83837c)
 }
 if(sa)hueco(-6.341,1.604,3.818,1.559,false,agua)
 if(pr)hueco(-2.07,1.737,1.111,1.315,false,agua)
}
export function destinoPlanta(q,id,n,dir,fuente,alcance,calle,mira,alturas){
 const [x,z]=calle,[a,b]=mira,[u,y,v]=alturas
 const rumbo=atan2(a-x,z-b),elevacion=-atan2(q.h*.329-1.23,hypot(a-x,b-z))
 return {id,n,dir,fuente,alcance,x,z,a:rumbo,elevacion,radio:148,
  ocultar:[[q.x,q.z]],alturaJuego:q.h,pisosJuego:q===samp?0:q.filas,
  edificio:{x:q.x,z:q.z,h:q.h,ancho:q.ancho??(q===pravia?10:19),encuadre:.47,nombre:n},
  perspectivas:[{vista:'planta',nombre:'Planta y retiros',origen:[q.x,q.z],ojo:[u,y,v],
   rumbo:atan2(q.x-u,v-q.z),inclinacion:atan2(y-q.h*.657,hypot(u-q.x,v-q.z)),campo:53}],
  dibujar(d){
   d.orientar(q.x,q.z,0)
   d.superficie(0,0,0,id+' · planta',T=>extruir(T,q.p,q.h,q.corte),q.t)
   for(let i=0;i<q.p.length;i++)if(i!==q.frentePropio&&!q.medianeras?.includes(i))pared(d,q,i)
   d.orientar()
  }}
}

export const plantasNorte=[
 destinoPlanta(gala,'villa-gala','Torre de Gala · por confirmar','Carrera 49D #98A-25',
  'https://valortotal.com.co/edificio/barranquilla/torre-de-gala',
  'Planta de seis esquinas. Diez apartamentos en cuatro pisos. Un directorio indica Margarita en la misma dirección. Ingreso y fachadas estimados, sin foto.',
  [-3372.45,-1012.15],[-3372.7,-1002.4],[-3390.381,29.781,-1019.341]),
 destinoPlanta(pravia,'villa-pravia-102','Pravia 102','Calle 102 #49C-18',
  'https://barranquilla.gov.co/espaciopublico/personeria-juridica-propiedad-horizontal',
  'Placa según la resolución de 2019. Planta escalonada de siete niveles según el mapa. Acceso y fachadas estimados, sin foto.',
  [-3870.36,-1136.17],[-3860.8,-1131.5],[-3873.91,39.118,-1115.49]),
 destinoPlanta(samp,'riomar-sampdoria','Sampdoria · acceso probable','Carrera 59B #94-111',
  'https://www.google.com/maps/search/?api=1&query=Edificio%20Sampdoria&query_place_id=ChIJ1784_gst9I4RdMF3g-oJKjI',
  'El marcador cae en el cuerpo de la carrera 59B. Se conservan los seis metros del mapa. Altura, frente, vínculo con el fondo y uso de la planta baja por comprobar.',
  [-2252.73,-1910.89],[-2257.05,-1899.45],[-2232.13,24.201,-1909.943]),
 destinoPlanta(fondo,'riomar-fondo-59b','Bloque interior de la 59B','Carrera 59B entre calles 94 y 96',
  'https://www.openstreetmap.org/way/674610331',
  'Cinco plantas y retranqueos del mapa. Sin foto. Se desconoce si comparte acceso con Sampdoria. El nombre, la altura en metros y la posición de la entrada son provisionales.',
  [-2272.59,-1916.64],[-2279.361,-1883.759],[-2286.347,33.184,-1900.498])
]
