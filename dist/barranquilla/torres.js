// Alzados particulares del norte de Barranquilla. Las plantas y la altura
// exterior llegan en el lote de OSM. Ver las referencias de TORRES.md.
const perfiles=new Map([
 [1379020112,{pisos:42,remate:5.4,nombre:'The Icon',frente:0,muro:0xe0d6c2}],
 [1379020113,{pisos:43,remate:3.5,nombre:'Mirage 57',frente:0,muro:0xb2593c}],
 [1379020114,{pisos:46,remate:3.9,nombre:'Torre Luxe',frente:0,muro:0xd1c6b6}],
 [1379020115,{pisos:39,remate:3.6,nombre:'Grattacielo',frente:3,muro:0xb56f54}]
])
export const esTorre=id=>perfiles.has(id)

const hueso=0xe8dfcc,crema=0xd4bb99,claro=0xf4f0df,ocre=0xaa6543,
 grafito=0x313840,montante=0x516268,verde=0x42717b,azul=0x41616c,vidrio=0x6a959b

export function crearTorres(T){
 const muro=new T.MeshLambertMaterial({vertexColors:true,flatShading:true})
 const luz=new T.MeshBasicMaterial({color:0x507078})
 const paleta=new Map()
 function rgb(hex){
  if(!paleta.has(hex))paleta.set(hex,new T.Color(hex).toArray())
  return paleta.get(hex)
 }
 const dia=new T.Color(0x507078),tarde=new T.Color(0xffcc85)
 crear.hora=h=>{
  const noche=Math.max(0,Math.min(1,(Math.abs(h-12)-5.4)/1.6))
  luz.color.copy(dia).lerp(tarde,noche*noche*(3-2*noche))
 }
 return crear

 function crear(lotes,detalle=true){
  const g=new T.Group()
  g.name='Barranquilla · torres'
  const p=[],col=[],ind=[],lum=[],encendidas=[]
  // El marco de cada lado se calcula en metros. El parámetro d es la
  // distancia al plano de la fachada, positiva hacia la calle.
  let x,z,dx,dz,L,j,piso,H,entre,alto
  function lado(a,i){
   const k=i*2,b=(k+2)%a.length
   x=a[k];z=a[k+1];dx=a[b]-x;dz=a[b+1]-z
   L=Math.hypot(dx,dz);dx/=L;dz/=L
  }
  function punto(u,y,d,c,lista=p){
   lista.push(x+dx*u-dz*d,y,z+dz*u+dx*d)
   if(lista===p)col.push(...rgb(c))
  }
  function rect(u,y,d,w,h,c,ventana=false){
   const pos=ventana?lum:p,indices=ventana?encendidas:ind
   const n=pos.length/3
   punto(u,y,d,c,pos);punto(u+w,y,d,c,pos)
   punto(u+w,y+h,d,c,pos);punto(u,y+h,d,c,pos)
   indices.push(n,n+1,n+2,n,n+2,n+3)
  }
  function vuelo(u,y,w,h,d,c){
   if(!detalle){
    rect(u,y,d,w,h,c)
    return
   }
   const n=p.length/3
   for(const a of [d,0]){
    punto(u,y,a,c);punto(u+w,y,a,c)
    punto(u+w,y+h,a,c);punto(u,y+h,a,c)
   }
   // El frente, los dos testeros, la cara superior y el intradós.
   ind.push(n,n+1,n+2,n,n+2,n+3, n+1,n+5,n+6,n+1,n+6,n+2,
    n+4,n,n+3,n+4,n+3,n+7, n+3,n+2,n+6,n+3,n+6,n+7,n+4,n+5,n+1,n+4,n+1,n)
  }
  function paño(u,y,w,h,c=azul,n=2,continuo=false){
   const d=continuo?.123:.042
   const luzInterior=(piso*7+j*13+Math.round(u*3))%19===3
   rect(u,y,d,w,h,c,luzInterior)
   if(!detalle)return
   // El dintel corta la luz en el borde superior de cada ventana.
   rect(u,y+h*.84,d+.012,w,h*.16,continuo?verde:grafito)
   if(!continuo)rect(u,y,d+.014,w,.065,montante)
   const grosor=continuo?.052:.074
   for(let k=1;k<n;k++)rect(u+w*k/n-grosor*.5,y,d+.027,grosor,h,montante)
  }
  function terraza(u,y,w,d,c,baranda=0x65888b){
   vuelo(u,y,w,.29,d,c)
   rect(u,y+.29,d-.045,w,.83,baranda)
   if(!detalle)return
   rect(u,y+1.105,d-.024,w,.063,grafito)
   const n=Math.ceil(w/2.17)
   for(let i=0;i<n;i++)rect(u+i*w/n,y+.29,d-.03,.032,.82,montante)
  }
  function ingreso(frente,c){
   const h=entre*2
   if(frente){
    const w=L*.59,u=L*.205
    paño(u,.06,w,h-1,0x31616a,6,true)
    rect(u,h*.48,.164,w,.18,grafito)
    vuelo(u-.7,h*.5,w+1.4,.31,1.85,c)
    const door=Math.min(3.78,w*.64)
    rect((L-door)*.5,.035,.172,door,h*.5-.035,0x233a45)
    if(detalle){
     rect(L*.5-.036,.05,.182,.072,h*.5-.05,0xb7c2be)
     for(const d of [-.145,.105])rect(L*.5+d,.9,.191,.04,.69,claro)
     for(const d of [u-.61,u+w+.13])vuelo(d,-.06,.48,h-.35,.64,c)
     for(let i=0;i<9;i++)rect(u+w*i/9+.15,h*.5+.06,1.863,.33,.078,0xffedc4,true)
    }
   }else{
    paño(.13*L,.62,.74*L,h*.39,verde,5)
    paño(.13*L,h*.54,.74*L,h*.34,azul,5)
   }
   vuelo(0,h-.29,L,.29,.38,c)
  }
  function icon(y){
   const agrupar=piso<13?3:piso<21?4:piso<29?3:5
   const division=[5,8,13,16,20,23,25,29,33,37,41].includes(piso)
   if(j===1||j===3){
    // Medianeras marfil con un vacío vertical partido por las losas.
    const u=(piso<=11?.28:piso<21?.36:piso<30?.45:.365)*L
    const w=L*(piso<13?.29:.26)
    if(division){
     paño(.006*L,y,.988*L,entre-.16,azul,8)
     vuelo(0,y-.02,L,.17,.42,hueso)
    }else{
     paño(u,y,w,entre,0x303f43,2)
     vuelo(u,y,w,.17,.2,crema)
     if(piso>12&&piso<31&&piso%agrupar!==1)paño(.007*L,y+.11,L*.14,entre-.26,verde,2)
     if(detalle)rect(u,y+1.04,.1,w,.05,grafito)
    }
    if(division||piso===alto-1)vuelo(0,y+entre-.18,L,.18,.52,claro)
   }else{
    // Dos frentes acristalados y bandas que envuelven los bloques de pisos.
    paño(.025*L,y+.12,.95*L,entre-.21,piso%4===1?0x4b6a70:0x324954,8)
    terraza(.012*L,y,.976*L,division?1.38:.99,division?claro:hueso,0x425b62)
    const t=(piso<13?.52:piso<25?.59:.64)*L
    vuelo(t,y,.53,entre,1.04,hueso)
    if(detalle)vuelo(.13*L,y,.27,entre,.86,0xb6a891)
   }
  }
  function mirage(y){
   const superior=piso>=31
   if(j===0||j===2){
    // Machones de ladrillo y dos tramos de balcón a cada lado de la
    // columna central. Los tres niveles altos tienen vuelos más cortos.
    const fin=superior?.25:.33
    paño(.146*L,y+.42,.095*L,entre-.77,0x4c767a,2)
    paño(.27*L,y+.16,.124*L,entre-.31,verde,2)
    paño(.49*L,y+.16,.075*L,entre-.31,0x335362,1)
    paño(.67*L,y+.14,.32*L,entre-.29,0x355461,4)
    terraza(.25*L,y,.145*L,1.07,claro)
    terraza(.484*L,y,.091*L,.89,claro)
    terraza((1-fin)*L,y,L*fin,1.22,claro)
    if(detalle){
     rect(.62*L,y,.075,.046*L,entre,0x3f4240)
     for(let i=1;i<9;i++)rect(.62*L,y+i*entre/9,.083,.046*L,.085,0x97938a)
    }
   }else{
    const derecha=j===3,ancho=superior?.16:.24
    const inicio=derecha?.095:.335
    for(let i=0;i<3;i++){
     const u=(inicio+i*.163)*L
     paño(u,y+entre*.31,.12*L,entre*.43,i%2?verde:0x497d83,2)
    }
    const a=derecha?1-ancho:0
    paño(L*a,y+.12,L*ancho,entre-.24,0x38848d,3,true)
    if(!superior||piso%2===1)terraza(L*a,y,L*ancho,superior?.82:1.28,claro)
    if(superior){
     vuelo(derecha?.003*L:.975*L,y,.023*L,entre,.85,ocre)
     if(piso%2===0)vuelo(derecha?0:L*.61,y,.39*L,.265,1.22,ocre)
    }
   }
   if(piso===alto-1){
    paño(.016*L,y+.14,.968*L,entre-.44,0x3d6872,7,true)
    vuelo(0,y+entre-.33,L,.38,1.03,ocre)
   }
  }
  function luxe(y){
   const par=Math.floor((piso-2)/2)
   const ancho=(par%2===0?1.47:1.02)
   if(j===0||j===2){
    const cambio=(piso-2)%2===0
    paño(.008*L,y+.12,.984*L,entre-.23,0x35434b,7)
    // El canto de cada par de losas forma un marco que alterna de lado.
    terraza(0,y,L,ancho,claro,0x748589)
    if(cambio){
     const u=((par+j/2)%2?0:L-.48)
     vuelo(u,y,.48,entre+.27,ancho+.008,claro)
     rect(u,y,ancho+.024,.112,entre+.28,grafito)
    }
    rect(0,y+.25,ancho+.012,L,.115,grafito)
    if(detalle){
     rect(.035*L,y+entre-.13,.078,L*.93,.13,0xa9a299)
     if(cambio)for(let k=0;k<7;k++)rect((k+.28)*L/7,y+.069,ancho+.018,.15,.048,0xf5e6be,true)
    }
   }else{
    const borde=L*(par%2===0?.205:.165)
    paño(.35,y+.12,borde-.41,entre-.25,azul,3)
    paño(L-borde,y+.12,borde-.41,entre-.25,azul,3)
    for(const k of [.245,.416,.543,.712])paño(L*k,y+.45,.076*L,entre-.78,0x374754,2)
    for(const u of [0,L-borde])terraza(u,y,borde,ancho*.81,claro)
    if(detalle)for(const k of [.357,.664])vuelo(L*k,y,.22,entre,.27,crema)
   }
  }
  function gratti(y){
   if(j===3||j===5){
    // El paño central de vidrio reaparece al subir. En la zona media
    // los dinteles y las losas atraviesan todo el frente.
    const central=piso<11||piso>=29
    paño(.011*L,y+.15,.31*L,entre-.29,0x36535c,4)
    terraza(0,y,.335*L,1.18,hueso,0x526a78)
    if(central){
     paño(.338*L,y,.333*L,entre,piso%3===1?0x46777d:0x659497,6,true)
     vuelo(.666*L,y,.027*L,entre,.26,crema)
     if(piso===10||piso===29)vuelo(.33*L,y,.362*L,.32,.32,crema)
    }else{
     paño(.332*L,y+.22,.414*L,entre-.48,0x536c72,5)
     vuelo(.33*L,y,.67*L,.294,.63,hueso)
    }
    paño(.777*L,y+.32,.165*L,entre-.58,0x38636a,2)
    if(central)vuelo(.7*L,y,.3*L,.292,.77,hueso)
    if(piso>=29)terraza(L*.827,y,L*.173,1.03,hueso)
   }else{
    if(L<8){
     paño(.21*L,y+.9,.45*L,entre*.44,azul,2)
    }else{
     for(const u of [.11,.47,.71])paño(u*L,y+.68,L*.13,entre*.47,0x354f57,2)
     if(piso>=29)vuelo(.525*L,y,.475*L,.22,.42,hueso)
    }
   }
  }
  function tapa(a,y,c){
   const v=[],n=p.length/3
   for(let k=0;k<a.length;k+=2){
    v.push(new T.Vector2(a[k],a[k+1]))
    p.push(a[k],y,a[k+1]);col.push(...rgb(c))
   }
   for(const [i,j,k] of T.ShapeUtils.triangulateShape(v,[]))ind.push(n+i,n+k,n+j)
  }
  function azotea(a,b,techo){
   const icono=b.osm===1379020112,mirador=b.osm===1379020113
   const c=icono?0x9b8b72:mirador?0x9b4a32:b.osm===1379020114?hueso:0x945644
   const f=icono?.415:mirador?.664:.54,torreta=[]
   let cx=0,cz=0
   for(let k=0;k<a.length;k+=2){cx+=a[k];cz+=a[k+1]}
   cx*=2/a.length;cz*=2/a.length
   for(let k=0;k<a.length;k+=2){
    torreta.push(cx+(a[k]-cx)*f,cz+(a[k+1]-cz)*f)
   }
   tapa(a,techo-.01,0xb6b5ac)
   for(let k=0;k<a.length/2;k++){
    lado(a,k)
    vuelo(0,techo-.29,L,.3,.34,icono?claro:c)
    lado(torreta,k)
    rect(0,techo-.02,0,L,H-techo+.02,c)
    if(detalle){
     rect(L*.25,techo+.6,.05,L*.5,1.06,0x5b5851)
     for(let q=0;q<6;q++)rect(L*.25,techo+.65+.18*q,.06,L*.5,.046,crema)
     vuelo(0,H-.13,L,.13,.14,c)
    }
   }
   tapa(torreta,H,c)
  }
  for(const b of lotes){
   const perfil=perfiles.get(b.osm),a=b.huella
   if(!perfil||!a||a.length<6||!(b.h>10))continue
   H=b.h;alto=perfil.pisos
   const techo=H-perfil.remate
   entre=techo/alto
   const dibujar=({1379020112:icon,1379020113:mirage,1379020114:luxe,1379020115:gratti})[b.osm]
   // Identificar el primer frente por la orientación de la calle para
   // que el orden inicial de los vértices de la fuente sea indiferente.
   const [nx,nz]=({1379020112:[.79,.62],1379020113:[-.31,.95],
    1379020114:[.38,-.92],1379020115:[-.3,.95]})[b.osm]
   let inicio=0,mejor=-2
   for(let k=0;k<a.length/2;k++){
    lado(a,k)
    const valor=dx*nz-dz*nx-(b.osm===1379020115&&L>9?.15:0)
    if(valor>mejor){mejor=valor;inicio=k}
   }
   for(j=0;j<a.length/2;j++){
    lado(a,(inicio+j)%(a.length/2))
    if(!(L>.2))continue
    rect(0,-.1,0,L,techo+.1,perfil.muro)
    piso=0
    ingreso(j===perfil.frente,b.osm===1379020113?0x874732:hueso)
    for(piso=2;piso<alto;piso++)dibujar(piso*entre)
   }
   azotea(a,b,techo)
   g.userData[perfil.nombre]={altura:H,pisos:alto}
  }
  for(const [pos,indices,material] of [[p,ind,muro],[lum,encendidas,luz]]){
   if(!indices.length)continue
   const geo=new T.BufferGeometry()
   geo.setIndex(indices)
   geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
   if(material===muro){
    geo.setAttribute('color',new T.Float32BufferAttribute(col,3))
    geo.computeVertexNormals()
   }
   const m=new T.Mesh(geo,material)
   m.name=material===muro?'Barranquilla · alzados de torres':'Barranquilla · ventanas de torres'
   m.castShadow=detalle&&material===muro;m.receiveShadow=material===muro
   g.add(m)
  }
  return g
 }
}
