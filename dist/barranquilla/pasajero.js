// Transmetro. © colaboradores de OpenStreetMap, ODbL, corte del 26/12/2026.
// Relaciones S1 (2382290) y R1 (2382291). Los centros de los andenes se
// proyectan sobre el carril de cada sentido. No son posiciones GPS en vivo.
// Se simulan el horario, las aceleraciones y el tiempo de parada.
const ESTACIONES = [
  ['Joe Arroyo',-832.2,581.8],
  ['Esthercita Forero',-290.25,807.6],
  ['Alfredo Correa de Andréis',411.6,1047.8],
  ['La Catedral',1234.9,1281.6],
  ['La Arenosa',1482.05,1968.7],
  ['Chiquinquirá',1332.65,2509.45],
  ['Atlántico',1064.1,3447.85],
  ['La Veintiuna',687.65,4363.1],
  ['La Catorce',393.05,4974.35],
  ['La Ocho',26.6,5865.15],
  ['Buenos Aires',43.3,6423.85],
  ['Joaquín Barrios Polo',86.55,7413.1],
  ['Pedro Ramayá Beltrán',88.9,8707.15],
  ['Pacho Galán',97.95,9366.25],
  ['Portal de Soledad',-42.25,10252.35]
]
const {hypot,atan2,sin,cos,sqrt,min,max,round}=Math
const clave=n=>round(n.x*10)*1000000+round(n.z*10)
const terminal=ESTACIONES.length-1
// En las bifurcaciones, seleccionar el ramal de la troncal y no los desvíos
// a Barranquillita, cocheras ni rutas alimentadoras. Coordenadas en decímetros.
// Los retornos de cabecera enlazan las dos relaciones con trazas del mismo
// corredor en OSM. En Joe Arroyo es el lazo al sur de la plataforma y en
// Soledad es el enlace interior del portal entre los dos andenes.
const RAMALES=new Map([
  [[-7886,5381],[-7793,5383]],[[16468,14059],[16458,14097]],
  [[-1305,103727],[-1196,103732]],[[-1046,103729],[-813,103459]],
  [[417,101727],[559,101552]],[[16543,14082],[16567,14005]],
  [[16492,13983],[16448,13970]],[[-6260,6211],[-6363,6169]],
  [[-9118,6545],[-9063,6574]]
].map(([[x,z],[u,v]])=>[x*1000000+z,u*1000000+v]))

function corredor(red) {
  const inicio=red.segmentos.find(s=>s.nombre==='Transmetro'&&clave(s.a)===-8322*1000000+5818)?.a
  if(!inicio)throw Error('Falta el andén de salida de Joe Arroyo')
  let previo=null,n=inicio,s=0
  const puntos=[{x:n.x,z:n.z,s}]
  do {
    const opciones=[]
    for(const v of n.salidas) {
      if(v.nombre!=='Transmetro'||(v.flags&1&&v.a!==n))continue
      const q=v.a===n?v.b:v.a
      if(q!==previo)opciones.push(q)
    }
    const elegir=RAMALES.get(clave(n))
    const q=opciones.length===1?opciones[0]:opciones.find(v=>clave(v)===elegir)
    if(!q||puntos.length>1500)throw Error('Se interrumpió la troncal en '+clave(n))
    s+=hypot(q.x-n.x,q.z-n.z)
    puntos.push({x:q.x,z:q.z,s})
    previo=n;n=q
  } while(n!==inicio)
  return puntos
}

function proyectar(puntos,[n,x,z],desde,hasta) {
  let mejor=Infinity,estacion
  for(let i=1;i<puntos.length;i++){
    const a=puntos[i-1],b=puntos[i]
    if(b.s<desde||a.s>hasta)continue
    const dx=b.x-a.x,dz=b.z-a.z
    const f=max(0,min(1,((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz)))
    const X=a.x+dx*f,Z=a.z+dz*f,d=(X-x)**2+(Z-z)**2
    if(d<mejor){
      estacion={n,x:X,z:Z,a:atan2(dx,-dz),s:a.s+(b.s-a.s)*f}
      mejor=d
    }
  }
  if(!estacion||mejor>30*30)throw Error('No se encontró el andén de '+n)
  return estacion
}

// Perfil de velocidad por distancia. La doble pasada respeta los límites de
// aceleración y de frenado antes de los giros y la detención en el andén.
function tramo(puntos,origen,fin){
  const trazado=[origen]
  for(const p of puntos)if(p.s>origen.s+.01&&p.s<fin.s-.01)trazado.push(p)
  trazado.push(fin)
  const muestras=[]
  for(let i=1;i<trazado.length;i++){
    const a=trazado[i-1],b=trazado[i],l=b.s-a.s,k=Math.ceil(l/5)
    const ang=atan2(b.x-a.x,a.z-b.z)
    for(let j=0;j<k;j++){
      const x=a.x+(b.x-a.x)*j/k,z=a.z+(b.z-a.z)*j/k
      const portal=z>10118||x< -765&&z<710
      muestras.push({x,z,s:a.s+l*j/k,a:ang,v:portal?7.1:14.7,t:0})
    }
  }
  muestras.push({x:fin.x,z:fin.z,s:fin.s,a:muestras.at(-1).a,v:0,t:0})
  muestras[0].v=0
  for(let i=1;i<muestras.length-1;i++){
    const p=muestras[i],a=muestras[i-1],b=muestras[i+1]
    const curva=4*Math.abs(sin((p.a-a.a)*.5))/(b.s-a.s)
    p.v=min(p.v,max(2.1,sqrt(1.65/max(.001,curva))),sqrt(a.v*a.v+3.4*(p.s-a.s)))
  }
  for(let i=muestras.length-2;i>0;i--){
    const p=muestras[i],b=muestras[i+1]
    p.v=min(p.v,sqrt(b.v*b.v+4.3*(b.s-p.s)))
  }
  for(let i=1;i<muestras.length;i++){
    const p=muestras[i],a=muestras[i-1]
    p.t=a.t+2*(p.s-a.s)/(p.v+a.v)
  }
  return {trazado,muestras,duracion:muestras.at(-1).t}
}

// Orientar el autobús con la cuerda entre sus dos ejes suaviza los vértices
// sin sacar el centro de su vía original.
function eje(m,i,s,destino){
  s=max(m[0].s,min(m.at(-1).s,s))
  while(i>0&&m[i].s>s)i--
  while(i<m.length-2&&m[i+1].s<s)i++
  const a=m[i],b=m[i+1],f=(s-a.s)/(b.s-a.s)
  destino.x=a.x+f*(b.x-a.x)
  destino.z=a.z+f*(b.z-a.z)
}

/** El ciclo pasa de S1 a R1 en el portal y vuelve a S1 en Joe Arroyo.
 *  paradas[0..14] recorre la ida. paradas[15..27] contiene los andenes
 *  del regreso, con su sentido y posición propios. La posición es en metros.
 *  bajar() cancela el recorrido. El controlador decide dónde poner al peatón.
 */
export function servicio(red){
  const puntos=corredor(red),longitud=puntos.at(-1).s
  const portal=proyectar(puntos,ESTACIONES[terminal],0,longitud)
  const paradas=ESTACIONES.slice(0,terminal).map(q=>proyectar(puntos,q,0,portal.s))
  paradas.push(portal)
  for(let i=terminal-1;i>0;i--)paradas.push(proyectar(puntos,ESTACIONES[i],portal.s,longitud))
  const tramos=paradas.map((p,i)=>{
    const fin=paradas[i+1]||{...paradas[0],s:longitud}
    if(fin.s-p.s<50)throw Error('Andenes desordenados en '+p.n)
    return tramo(puntos,p,fin)
  })
  const frente={},atras={}
  let activo=false,indice=0,espera=0,t=0,k=0,pasajero=null
  function detener(p){
    const q=paradas[indice]
    p.x=q.x;p.z=q.z;p.a=q.a;p.v=0;p.y=0
    p.giro=0;p.cabeceo=0;p.inclinacion=0;p.salto=0
    k=0;t=0
  }
  function abordar(i,p){
    if(!Number.isInteger(i)||!paradas[i]||!p)return false
    pasajero=p;p.tipo='bus';activo=true;indice=i
    detener(p);espera=1.25
    return true
  }
  function bajar(){
    if(pasajero)pasajero.v=0
    pasajero=null;activo=false;espera=0
  }
  function actualizar(dt,p=pasajero){
    if(!activo||!p||!(dt>0)||!Number.isFinite(dt))return
    while(dt>0){
      if(espera>0){
        const h=min(dt,espera)
        dt-=h;espera-=h
        if(dt<=0)return
      }
      const {duracion,muestras:m}=tramos[indice]
      if(t+dt>=duracion){
        dt-=duracion-t
        indice=(indice+1)%paradas.length
        detener(p)
        espera=indice===0||indice===terminal?7:4.5
        continue
      }
      t+=dt
      while(k<m.length-2&&m[k+1].t<=t)k++
      const a=m[k],b=m[k+1],h=t-a.t
      p.v=a.v+(b.v-a.v)*h/(b.t-a.t)
      const s=a.s+(a.v+p.v)*h*.5
      eje(m,k,s,p);eje(m,k,s+3.35,frente);eje(m,k,s-3.35,atras)
      const ang=atan2(frente.x-atras.x,atras.z-frente.z)
      p.a+=atan2(sin(ang-p.a),cos(ang-p.a))
      return
    }
  }
  return {
    paradas,abordar,actualizar,bajar,
    get activo(){return activo},
    get indice(){return indice},
    get espera(){return espera},
    get estacion(){return paradas[indice]},
    get destino(){return paradas[(indice+1)%paradas.length]},
    get linea(){return indice<terminal?'S1':'R1'},
    get trazado(){return tramos[indice].trazado}
  }
}

// Modelos originales de las 13 estaciones sencillas. Se aprovecha la separación
// de los dos sentidos para acotar el ancho del andén. La altura, las entradas,
// los módulos de puertas, la cubierta y los rótulos son aproximaciones visuales.
export function andenes(T,red){
  const grupo=new T.Group(),volumenes=[]
  grupo.name='Transmetro · estaciones de las troncales'
  const {paradas}=servicio(red),cubo=new T.BoxGeometry()
  const metal=new T.MeshLambertMaterial({color:0xffffff})
  const matriz=new T.Matrix4(),escala=new T.Vector3(),color=new T.Color()
  const turquesa=0x0c98a3,aluminio=0xafb9bc,gris=0x606b74,marfil=0xe9e7db
  // Un solo atlas de letreros para todo el corredor.
  let mapa=null
  if(typeof document!=='undefined'){
    const canvas=document.createElement('canvas')
    canvas.width=1024;canvas.height=2048
    const g=canvas.getContext('2d')
    if(g){
      g.fillStyle='#153d48';g.fillRect(0,0,1024,2048)
      g.textBaseline='middle'
      for(let i=1;i<terminal;i++){
        const y=(i-1)*152
        g.fillStyle='#00766d';g.fillRect(0,y,1024,152)
        g.fillStyle='#f7faf0';g.fillRect(0,y+4,1024,5);g.fillRect(0,y+143,1024,5)
        g.fillStyle='#154e72';g.fillRect(22,y+22,110,108)
        g.fillStyle='#fff8e8';g.textAlign='center';g.font='bold 43px Arial,sans-serif'
        g.fillText('S1',77,y+52);g.fillText('R1',77,y+103)
        g.font='bold 85px Arial,sans-serif'
        g.fillText(paradas[i].n,576,y+78,840)
      }
      mapa=new T.CanvasTexture(canvas);mapa.colorSpace=T.SRGBColorSpace;mapa.anisotropy=4
    }
  }
  const placa=new T.MeshLambertMaterial({color:mapa?0xffffff:0x137e79,map:mapa,
    emissive:mapa?0x808080:0x051818,emissiveMap:mapa})
  for(let i=1;i<terminal;i++){
    const a=paradas[i],b=paradas[2*terminal-i]
    const x=(a.x+b.x)/2,z=(a.z+b.z)/2
    const dx=sin(a.a)-sin(b.a),dz=cos(b.a)-cos(a.a)
    const l=hypot(dx,dz),c=dx/l,s=dz/l
    // El eje local X recorre la plataforma y el Z mira al carril de ida.
    const semiancho=min(3.95,max(1.34,hypot(a.x-b.x,a.z-b.z)*.5-2.19)),w=semiancho*2
    const partes=[],v=[],uv=[],ind=[]
    const caja=(X,Y,Z,W,H,D,tono,pendiente=0)=>partes.push([X,Y,Z,W,H,D,tono,pendiente])
    function aviso(X,Y,Z,ancho,h,lado,frente=false){
      const j=v.length/3,mitad=ancho*.5*lado
      const u=frente?0:mitad,d=frente?-mitad:0
      v.push(X-u,Y,Z-d, X+u,Y,Z+d, X+u,Y+h,Z+d, X-u,Y+h,Z-d)
      const arriba=1-((i-1)*152+2)/2048,abajo=arriba-148/2048
      uv.push(.005,abajo,.995,abajo,.995,arriba,.005,arriba)
      ind.push(j,j+1,j+2,j,j+2,j+3)
    }
    // Dársena central y cubierta de aleros finos. Dos rampas simétricas.
    caja(0,.42,0,89,.84,w,0x999b95)
    caja(0,.87,0,89,.06,w,0xdcd5c5)
    caja(0,4.13,0,91,.19,w+.18,gris)
    caja(0,4.26,0,91.15,.12,w+.32,0xc5ccca)
    caja(0,2.18,0,70,2.56,w-.73,0x305461)
    for(const lado of [-1,1]){
      const rampa=-lado*Math.atan(.88/12)
      caja(lado*50.5,.385,0,12.03,.13,w-.08,0xd8d1bc,rampa)
      aviso(lado*44.05,3.39,0,w-.12,min(.59,(w-.12)*.20),lado,true)
      caja(lado*43.88,3.68,0,.17,.64,w-.19,aluminio)
      for(const signo of [-1,1]){
        const lateral=signo*(semiancho-.18)
        caja(lado*50.5,1.48,lateral,12.03,.062,.055,gris,rampa)
        caja(lado*50.5,1.06,lateral,12.03,.035,.044,aluminio,rampa)
        for(let j=0;j<6;j++)caja(lado*(45+j*2.16),1.39-j*.158,lateral,.065,1.11,.061,gris)
      }
      const lateral=lado*semiancho
      caja(0,.917,lateral-lado*.09,88,.034,.126,0xf5b62f)
      caja(0,3.77,lateral-lado*.155,88,.53,.13,0xd6e3df)
      caja(0,3.48,lateral-lado*.155,88,.055,.13,turquesa)
      for(const X of [-33,0,33])aviso(X,3.5,lateral-lado*.067,3.84,.54,lado)
      for(let j=-10;j<=10;j++){
        const X=j*4.22,puerta=j%3===0
        caja(X,2.505,lateral-lado*.235,.13,3.21,.17,turquesa)
        if(j===10||j< -8||j>7)continue
        const vidrio=puerta?0x466f79:(j%2?0x71929c:0x668792)
        caja(X+2.11,2.11,lateral-lado*.34,4.07,2.37,.085,vidrio)
        caja(X+2.11,2.15,lateral-lado*.27,.056,2.43,.082,gris)
        caja(X+2.11,1.88,lateral-lado*.256,4,.105,.075,puerta?0xffc043:marfil)
        if(puerta){
          for(const signo of [-1,1])
            caja(X+2.11+signo*1.14,2.12,lateral-lado*.245,.106,2.44,.089,aluminio)
          caja(X+2.11,3.32,lateral-lado*.25,2.4,.13,.092,turquesa)
        }
      }
    }
    const m=new T.InstancedMesh(cubo,metal,partes.length)
    partes.forEach(([x,y,z,w,h,d,tono,ang],j)=>{
      matriz.makeRotationZ(ang).scale(escala.set(w,h,d)).setPosition(x,y,z)
      m.setMatrixAt(j,matriz);m.setColorAt(j,color.setHex(tono))
    })
    m.userData.compartida=true;m.castShadow=true;m.receiveShadow=true
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(v,3))
    geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    geo.setIndex(ind);geo.computeVertexNormals()
    const estacion=new T.Group()
    estacion.name=a.n;estacion.position.set(x,red.altura?.(x,z)||0,z);estacion.rotation.y=atan2(-s,c)
    estacion.add(m,new T.Mesh(geo,placa));grupo.add(estacion)
    volumenes.push({x,z,c,s,semiancho})
  }
  grupo.userData.bloqueo=(x,z,r=0,y=0)=>{
    if(y>=4.33)return false
    for(const q of volumenes){
      const u=x-q.x,v=z-q.z
      if(Math.abs(u)>58+r||Math.abs(v)>58+r)continue
      const largo=Math.abs(u*q.c+v*q.s),ancho=Math.abs(v*q.c-u*q.s)
      if(ancho>=q.semiancho+r)continue
      if(largo<44.5+r||largo<56.5+r&&y<.9*(56.5+r-largo)/12)return true
    }
    return false
  }
  return grupo
}
