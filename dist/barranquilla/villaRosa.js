// Villa Rosa. Referencias de las tres calles en norte/villaRosa.md.
// Coordenadas en metros desde la esquina de la carrera 50 con la 101C.
// u sigue la carrera 50 hacia la 101B. v sube hacia la 51B.
import {cota} from './terreno.js'
const {cos,sin,atan2,hypot,PI,abs,max,min}=Math
const A=Math.atan2(31.2,69.9),C=cos(A),S=sin(A)
const lugar=(u,v)=>[-3708.6+C*u+S*v,-1325.8+S*u-C*v]
const cal=0xf2f0e8,hueso=0xe6e4d8,crema=0xd9d3c3,piedra=0xbcb6a5,
 tierra=0x95836a,hierro=0x343633,carbon=0x232321,hoja=0x425e29,
 hojaSol=0x6c8039,olivo=0x4e6e32,esmeralda=0x355734
const a=[6.85,6.24],b=[6.85,77.21],c=[54.813,71.025],d=[54.14,55.407],
 e=[30.728,56.19],f=[30.112,35.47],g=[38.52,35.16],h=[37.56,5.42]
const tramos=[[a,h],[h,g],[g,f],[f,e],[e,d],[d,c],[c,b],[b,a]]
// El ángulo y la cota se evalúan en el mismo sentido que los paños.
function eje(inicio,fin){
 const dx=fin[0]-inicio[0],dz=fin[1]-inicio[1],l=hypot(dx,dz)
 const angulo=atan2(dz,dx)-A
 const p=(m,r=0)=>lugar(inicio[0]+(dx*m+dz*r)/l,inicio[1]+(dz*m-dx*r)/l)
 const rect=(u,v,w,t)=>[...p(u,v),...p(w,v),...p(w,t),...p(u,t)]
 return {p,l,angulo,rect}
}
const ejes=tramos.map(t=>eje(...t))
const frente=ejes[5],jardin=ejes[7],via=ejes[6]
const solidos=ejes.slice(1,7).map(q=>q.rect(0,-.134,q.l,.134))
solidos.push(jardin.rect(0,-.15,59.83,.15),jardin.rect(59.83,-.074,70.91,.074),
 ejes[0].rect(0,-.08,16,.08),ejes[0].rect(16,-.122,ejes[0].l,.122))

// Dintel de piedra con dos apoyos rectos y una luz más alta en el centro.
function dintel(T){
 const curva=new T.Shape()
 curva.moveTo(-2.688,2.322)
 curva.lineTo(-1.337,2.322)
 curva.quadraticCurveTo(0,3.066,1.337,2.322)
 curva.lineTo(2.688,2.322)
 curva.lineTo(2.688,2.781)
 curva.lineTo(1.521,2.781)
 curva.lineTo(0,3.392)
 curva.lineTo(-1.521,2.781)
 curva.lineTo(-2.688,2.781)
 curva.closePath()
 const geometria=new T.ExtrudeGeometry(curva,{depth:.314,curveSegments:16,bevelSegments:2,bevelSize:.022,bevelThickness:.023})
 geometria.translate(0,0,-.157)
 return {geometria}
}

function dibujar(t){
 const detalle=t.detalle,oscuro=0x323932
 function orientar(q,m,r=0){t.orientar(...q.p(m,r),q.angulo)}
 const caja=(x,y,z,w,h,f,c)=>t.caja(x,y,z,w,h,f,0,c)
 function pared(q,a,b,n,alto=2.087,poste=true){
  const w=(b-a)/n
  for(let j=0;j<n;j++){
   orientar(q,a+(j+.5)*w)
   caja(0,alto*.5-.279,0,w+.014,alto+.556,.189,hueso)
   caja(0,alto-.02,0,w+.016,.117,.258,cal)
   if(!detalle)continue
   caja(0,.143,0,w,.46,.207,crema)
   for(const y of [.697,alto-.198])caja(0,y,.105,w,.106,.092,cal)
   caja(0,alto-.139,.101,w,.035,.068,piedra)
   caja(0,.619,.112,w,.019,.048,piedra)
  }
  if(poste)for(let i=0;i<=n;i++){
   orientar(q,a+i*w)
   caja(0,.891,0,.256,2.626,.272,cal)
   caja(0,2.199,0,.306,.079,.316,crema)
   if(detalle)caja(0,2.25,0,.273,.032,.284,cal)
  }
 }
 function portal(q,m,nombre){
  orientar(q,m)
  for(const s of [-1,1]){
   caja(s*1.613,.98,0,.649,2.862,.414,cal)
   caja(s*2.262,2.117,0,.789,.441,.288,hueso)
   caja(s*1.614,2.281,0,.725,.135,.489,crema)
   caja(s*1.614,2.347,.001,.784,.071,.54,cal)
   caja(s*.634,.874,-.048,1.254,2.109,.114,carbon)
   caja(s*.634,1.919,-.048,1.267,.09,.151,hierro)
   if(detalle){
    for(let j=0;j<5;j++)caja(s*(.142+j*.242),1.023,.021,.223,1.667,.031,hierro)
    for(const y of [.231,.981,1.747])caja(s*.63,y,.059,1.253,.053,.031,carbon)
    for(let j=0;j<4;j++){
     const x=.095+j*.306
     t.viga(s*x,1.913,0,s*(x+.155),2.077,0,.024,hierro)
     t.viga(s*(x+.155),2.077,0,s*(x+.313),1.913,0,.024,hierro)
    }
    caja(s*.064,1.118,.096,.032,.245,.066,0x847353)
    caja(s*2.099,2.774,0,1.228,.085,.442,crema)
    t.viga(0,3.401,.118,1.519*s,2.791,.118,.074,crema)
   }
  }
  caja(0,1.018,.029,.034,1.89,.078,carbon)
  t.superficie(0,0,0,'Villa Rosa · arco '+(nombre?'101B':'101C'),dintel)
  if(detalle){
   for(let i=-8;i<8;i++){
    const x=i*1.337/8,y=u=>2.675-.374*(u/1.337)**2
    t.viga(x,y(x),.187,x+.167125,y(x+.167125),.187,.038,crema)
   }
   t.adoquin(0,.928,3.567,1.766,0xbcb09d)
   if(nombre)t.panel(0,2.914,.198,0,1.894,.396,'villa-rosa-letras',ctx=>{
    ctx.textAlign='center';ctx.textBaseline='middle'
    ctx.font='bold 67px Georgia,serif'
    for(const [i,letra] of [...'villa rosa'].entries()){
     const x=(i-4.5)/4.5
     ctx.save();ctx.translate(512+401*x,43+39*x*x);ctx.rotate(x*.135)
     ctx.fillStyle='#aba796';ctx.fillText(letra,3,3)
     ctx.fillStyle='#454238';ctx.fillText(letra,0,0);ctx.restore()
    }
   })
  }
 }
 // La malla hacia la calle 101C deja ver el jardín. Los dos sentidos
 // del alambre terminan siempre en el bastidor del tramo.
 function malla(q,a,b){
  const largo=b-a,n=Math.ceil(largo/3.34),w=largo/n,alto=2.18
  for(let j=0;j<n;j++){
   orientar(q,a+(j+.5)*w)
   for(const x of [-w/2,w/2])caja(x,1.037,0,.074,2.362,.074,oscuro)
   for(const y of [.094,2.259])caja(0,y,0,w,.051,.055,oscuro)
   if(!detalle)continue
   for(const signo of [-1,1])for(let k=-alto;k<w;k+=.193){
    const x=max(0,k),r=min(w,k+alto)
    if(r-x<.021)continue
    t.viga((x-w/2)*signo,.079+x-k,0,(r-w/2)*signo,.079+r-k,0,.0095,0x51614d)
   }
  }
 }
 function trinitaria(q,m,l,n,brillo){
  orientar(q,m)
  const color=brillo?[0xcd387a,0xe7549c,0xc93078,0xf27eac]:[0xa75054,0xc55a72,0xd46a77,0xb94263]
  for(let i=0;i<n;i++){
   const x=l*((i+.5)/n-.5),y=2.311+.352*cos(1.34*i)+.184*sin(2.611*i),z=.181+.286*sin(4.187*i)
   t.esfera(x,y,z,.713,.55+.222*cos(i*2.48),.554,i%3?hoja:olivo)
   if(!detalle)continue
   for(let j=0;j<5;j++){
    const fase=i*3.683+j*7.13,u=x+.376*sin(fase),v=z+.461-.151*cos(fase)
    const h=y-.263+.396*sin(4.33*fase)
    t.mata(u,h,v,.449+.193*cos(fase),fase,j%2?hojaSol:esmeralda)
    if(!brillo&&j%3===0)continue
    t.racimo(u,h+.149,v+.143,.516+.107*sin(fase),fase,color[(i+j)%4])
    if(brillo){
     t.racimo(u+.123,h+.063,v+.219,.445,fase+.37,color[(i+j+2)%4])
     if(j%2){
      const l=.332+.544*sin(i*2.149)**2
      t.viga(u,h+.128,v,u-.081,h-l,v-.142,.012,hoja)
      for(let k=0;k<4;k++){
       t.racimo(u-.04+.074*cos(i*k),h-l*k/3,v+.061-.053*k,.405-.047*k,fase+1.74*k,color[(i+j+k)%4])
       t.mata(u-.017,h-l*(k+.6)/3,v-.059*k,.29,fase+k,olivo)
      }
     }
    }
   }
  }
 }
 // La 101B. Dos hojas negras, coronación de obra y lámparas de globo.
 const puerta=frente.l*.476
 pared(frente,0,puerta-1.724,2)
 pared(frente,puerta+1.724,frente.l,2)
 portal(frente,puerta,true)
 for(const m of [.342,frente.l-2.878,frente.l-.174]){
  orientar(frente,m)
  caja(0,1.121,0,.287,2.741,.312,cal)
  caja(0,2.482,0,.376,.122,.416,crema)
  t.esfera(0,2.679,0,.162,.165,.162,0xfaf8e9)
 }
 trinitaria(frente,frente.l-2.13,3.64,5,false)
 trinitaria(frente,1.76,3.21,4,false)
 // Carrera 51B. El alineamiento de palmas queda en la zona verde.
 pared(via,.041,via.l-.023,16)
 trinitaria(via,5.723,10.79,12,false)
 for(let j=0;j<8;j++){
  const m=2.17+6.12*j
  orientar(via,m,3.04+.403*cos(2.94*j))
  t.arbol(0,0,8.91+.847*sin(j*1.96),'palma')
  orientar(via,m,-2.556)
  t.arbol(0,0,7.03+1.16*cos(1.48*j),'copa')
  orientar(via,m,.68)
  for(let i=0;i<7;i++){
   const u=i*.822-2.46
   t.esfera(u,.296+.077*cos(i*j),0,.622,.523,.606,i%3?olivo:hoja)
   if(detalle)t.mata(u,.171,.348,.799+.131*sin(i*1.769),i*1.731,hojaSol)
  }
 }
 // Acceso sobre la 101C. Tapia con trinitarias y portón de malla.
 pared(jardin,0,15.556,5)
 pared(jardin,18.939,33.966,5)
 portal(jardin,17.24,false)
 trinitaria(jardin,10.663,11.826,17,true)
 trinitaria(jardin,17.175,4.922,6,false)
 trinitaria(jardin,21.341,5.192,8,false)
 malla(jardin,33.966,59.83)
 for(const m of [33.996,43.665,46.898,59.784]){
  orientar(jardin,m)
  caja(0,1.047,0,.095,2.592,.095,esmeralda)
 }
 for(const m of [25.934,30.224,35.67,42.632,43.301,50.75]){
  orientar(jardin,m,1.559+.362*cos(m))
  t.arbol(0,0,7.857+1.689*sin(m),'palma')
 }
 for(let j=0;j<28;j++){
  if(j>10&&j<15)continue
  orientar(jardin,34.482+.898*j,.427)
  t.esfera(0,.56,0,.751,.797+.289*cos(1.233*j),.466,j%3?hoja:olivo)
  if(detalle)t.mata(0,.174,.384,1.114+.241*cos(j),j*1.331,hojaSol)
 }
 // Esquina abierta de la 50 y la 101C. Borde bajo de contención.
 for(const [q,x0,x1] of [[jardin,59.83,jardin.l],[ejes[0],0,16]]){
  const n=Math.ceil((x1-x0)/.628),w=(x1-x0)/n
  for(let i=0;i<n;i++){
   orientar(q,x0+w*(i+.5))
   caja(0,.053,0,w+.012,.591,.181,i%3?piedra:tierra)
   if(detalle)caja(0,.366,0,w-.009,.063,.202,i%5?crema:0xb4663e)
  }
 }
 pared(ejes[0],16,ejes[0].l,5)
 for(const i of [1,2,3,4])pared(ejes[i],0,ejes[i].l,Math.ceil(ejes[i].l/3.75),1.981,false)
 for(const [u,v,h,tipo] of [[10,72,9],[11,64,8],[12,57,7],[10.43,52,8],[12.8,43,9],
  [11.74,34,8],[14.26,24,8],[19.2,11,9],[23.6,14,7],[30,14,7],[42,61,9],
  [48,60,7,'palma'],[49,64,10,'palma'],[51,67,8,'palma'],[47,66,7],[35,64,9,'palma']]){
  t.orientar(...lugar(u,v))
  t.arbol(0,0,h,tipo||'copa')
 }
 // La tapia y el follaje ocultan el cuerpo principal. Se conserva la
 // planta de OSM y una altura, sin adjudicarle una entrada interior.
 t.orientar(-3663.4,-1372.1,-A-.046)
 caja(0,1.033,0,15.118,3.917,16.211,cal)
 caja(0,3.004,0,15.541,.231,16.646,hueso)
 for(const s of [-1,1])for(const u of [-4.775,0,4.775]){
  caja(u,1.596,s*8.135,2.707,1.493,.103,0x52645a)
  caja(s*7.568,1.616,u,.117,1.463,2.715,0x576965)
 }
 t.orientar()
}

const vista=(e,m,r)=>e.p(m,r)
const [x,z]=vista(frente,frente.l*.476,10.039)
const [u,v]=vista(frente,frente.l*.476,0)
function toma(clave,nombre,q,m,r,a,h,campo,inclinacion){
 const [x,z]=q.p(m,r),[u,v]=q.p(a)
 return {vista:clave,nombre,origen:[x,z],ojo:[x,h,z],rumbo:atan2(u-x,z-v),inclinacion,campo,encuadre:.66}
}
export const villaRosa=[{
 id:'villa-rosa',n:'Villa Rosa',dir:'Calle 101B y calle 101C entre las carreras 50 y 51B',
 x,z,a:atan2(u-x,z-v),elevacion:-.079,radio:134,
 fuente:'https://www.vivesco.co/el-mejor-lote-para-tu-proyecto-inmobiliario-estrato-5-en-el-barrio-villa-santos-2/',
 alcance:'Portones y tapias según fotos de 2024 · planta interior y vigencia sin confirmar',
 ocultar:[[-3663.4,-1372.1]],alturaJuego:3.12,pisosJuego:1,
 alto:2.622,solidos,altosSolidos:[2,2,2,2,2.622,2.255,2.42,.39,.39,2.255],dibujar,
 perspectivas:[
  toma('arco','Portón de la 101B',frente,frente.l*.493,9.17,frente.l*.476,1.58,42,-.005),
  toma('flores','Trinitarias de la 101C',jardin,7.355,10.87,16.29,1.56,38,-.069),
  toma('palmas','Palmas de la 51B',via,via.l+11.719,10.702,via.l-5.856,1.635,54,-.051),
  toma('malla','Jardín de la 101C',jardin,41.241,10.372,45.718,1.644,47,-.019)
 ]
}]
