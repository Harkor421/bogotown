// Vehículos y peatones de Barranquilla. Metros, suelo en 0, frente hacia -Z.
// Las piezas se hornean juntas una sola vez. Las copias comparten los búferes.
const talleres = new WeakMap();
const negro = 0x10151d, caucho = 0x24292f, cromo = 0xb4c3cc, luz = 0xe5fbff;
const cristal = 0x1a3447, cielo = 0x508097, rojo = 0xf61d29, crema = 0xf4f2df;
const PI = Math.PI;
const etiquetas = [
  ['BAQ • 024','#fdfcf7','#0d1721','BARRANQUILLA'],
  ['BAQ • 086','#ffbd0c','#0a131a','BARRANQUILLA'],
  ['TAXI','#f9f6d8','#10151c'],
  ['TRANSMETRO','#122947','#ffffff'],
  ['JOE ARROYO','#101820','#ffb541'],
  ['HK-064','#f4f4f0','#213b63'],
  ['QYT • 087','#fbfcf4','#15191a','BARRANQUILLA'],
  ['BARRANQUILLA','#122947','#f5f6f7']
];

function taller(T) {
  if (talleres.has(T)) return talleres.get(T);
  let mapa = null;
  if (typeof document !== 'undefined') {
    const lienzo = document.createElement('canvas');
    lienzo.width = 512;
    lienzo.height = etiquetas.length * 128;
    const ctx = lienzo.getContext('2d');
    if (ctx) {
      ctx.textAlign = 'center';
      etiquetas.forEach(([texto, fondo, tinta, ciudad], i) => {
        ctx.save();
        ctx.translate(0, i*128);
        ctx.fillStyle = fondo;
        ctx.fillRect(0,0,512,128);
        ctx.fillStyle = tinta;
        if (ciudad) {
          ctx.strokeStyle = tinta;
          ctx.lineWidth = 5;
          ctx.strokeRect(7,6,498,116);
          ctx.font = '900 25px Arial, sans-serif';
          ctx.fillText(ciudad,256,114,412);
          for (const x of [28,484]) {
            ctx.beginPath();ctx.arc(x,17,4,0,PI*2);ctx.fill();
          }
        }
        ctx.font = '900 98px Arial, sans-serif';
        ctx.fillText(texto,256,ciudad?86:99,466);
        ctx.restore();
      });
      mapa = new T.CanvasTexture(lienzo);
      mapa.colorSpace = T.SRGBColorSpace;
      mapa.anisotropy = 4;
    }
  }
  const comun = {side:T.DoubleSide,vertexColors:true};
  const datos = {
    pintura: new T.MeshStandardMaterial({...comun,roughness:.35,metalness:.12}),
    letrero: new T.MeshBasicMaterial({...comun,map:mapa}),
    luz: new T.MeshBasicMaterial(comun),
    modelos: new Map(), acabados: new Map()
  };
  talleres.set(T,datos);
  return datos;
}

const resta = (a,b) => [a[0]-b[0],a[1]-b[1],a[2]-b[2]];
const cruz = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unidad = a => {const n = Math.hypot(...a) || 1; return a.map(v=>v/n)};
const interpolar = (a,b,f) => a.map((v,i)=>v+(b[i]-v)*f);
function lote(T) {
  const paleta = new Map();
  const mallas = {};
  function cara(c,a,b,d,e,modo='pintura',etiqueta=-1) {
    const datos = mallas[modo] ??= {p:[],c:[],i:[],uv:[]};
    const base = datos.p.length/3;
    const rgb = Array.isArray(c) ? c : [c,c,c,c];
    datos.p.push(...a,...b,...d);
    for(let i=0;i<(e?4:3);i++){
      const tono=rgb[i];
      if (!paleta.has(tono)) paleta.set(tono,new T.Color(tono).toArray());
      datos.c.push(...paleta.get(tono));
    }
    datos.i.push(base,base+1,base+2);
    if (e) {
      datos.p.push(...e);
      datos.i.push(base,base+2,base+3);
    }
    if (etiqueta>=0) {
      const u = 1-(etiqueta+.02)/etiquetas.length, v = 1-(etiqueta+.98)/etiquetas.length;
      datos.uv.push(.006,u,.994,u,.994,v,.006,v);
    }
  }
  // Panel vertical rotado sobre el eje Y. El frente de lectura apunta a +Z.
  function cartel(i,x,y,z,w,h,giro=0) {
    const dx=Math.cos(giro)*w/2,dz=-Math.sin(giro)*w/2;
    cara(0xffffff,[x-dx,y+h/2,z-dz],[x+dx,y+h/2,z+dz],[x+dx,y-h/2,z+dz],[x-dx,y-h/2,z-dz],'letrero',i);
  }
  function caja(c,x,y,z,w,h,l,modo='pintura') {
    const a=x-w/2,b=x+w/2,d=y-h/2,e=y+h/2,f=z-l/2,g=z+l/2;
    const A=[a,d,f],B=[b,d,f],C=[b,e,f],D=[a,e,f];
    const E=[a,d,g],F=[b,d,g],G=[b,e,g],H=[a,e,g];
    cara(c,A,D,C,B,modo); cara(c,E,F,G,H,modo);
    cara(c,A,E,H,D,modo); cara(c,F,B,C,G,modo);
    cara(c,D,H,G,C,modo); cara(c,A,B,F,E,modo);
  }
  // Une secciones consecutivas. Permite colorear cada banda de la carrocería.
  function forrar(secciones,c,tapas=true) {
    for(let j=0;j<secciones.length-1;j++) {
      const a=secciones[j], b=secciones[j+1];
      for(let i=0;i<a.length;i++) {
        const k=(i+1)%a.length;
        cara(typeof c==='function'?c(i,j):c,a[i],a[k],b[k],b[i]);
      }
    }
    if (tapas) for(const borde of [secciones[0],secciones.at(-1)]) {
      for(let i=1;i<borde.length-1;i++) cara(typeof c==='function'?c(-1,0):c,borde[0],borde[i],borde[i+1]);
    }
  }
  function tubo(c,a,b,r,caras=8,r2=r,tapas=true) {
    const eje=unidad(resta(b,a));
    const u=unidad(cruz(eje,Math.abs(eje[1])>.8?[1,0,0]:[0,1,0])),v=cruz(eje,u);
    const aro=(q,radio)=>Array.from({length:caras},(_,i)=>{
      const t=i*PI*2/caras;
      return q.map((p,k)=>p+radio*(u[k]*Math.cos(t)+v[k]*Math.sin(t)));
    });
    forrar([aro(a,r),aro(b,r2)],c,tapas);
  }
  function bola(c,x,y,z,rx,ry,rz,n=9) {
    // El último anillo es plano para evitar polos degenerados.
    const secciones=[-.95,-.62,.04,.71,.97].map(f=>Array.from({length:n},(_,i)=>{
      const t=i*PI*2/n, escala=Math.sqrt(1-f*f);
      return [x+Math.cos(t)*rx*escala,y+f*ry,z+Math.sin(t)*rz*escala];
    }));
    forrar(secciones,c);
  }
  function grupo() {
    const g = new T.Group();
    for (const [tipo,d] of Object.entries(mallas)) {
      const geo = new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(d.p,3));
      geo.setAttribute('color',new T.Float32BufferAttribute(d.c,3));
      if (d.uv.length) geo.setAttribute('uv',new T.Float32BufferAttribute(d.uv,2));
      geo.setIndex(d.i);
      geo.computeVertexNormals();
      geo.computeBoundingSphere();
      const m = new T.Mesh(geo,taller(T)[tipo]);
      m.name=tipo;
      m.castShadow = m.receiveShadow = tipo==='pintura';
      g.add(m);
    }
    return g;
  }
  return {cara,caja,forrar,tubo,bola,cartel,grupo};
}

// Mezcla de pigmentos para el borde iluminado y las sombras del esmalte.
function mezclar(a,b,f) {
  const canal=i=>Math.round(((a>>i)&255)*(1-f)+((b>>i)&255)*f);
  return canal(16)*65536+canal(8)*256+canal(0);
}

// Las dos máscaras se comparten entre los carros. Los cuatro parches de
// contacto son más oscuros que la sombra difusa bajo la carrocería.
function acabados(T,taxi) {
  const cache=taller(T).acabados;
  if(cache.has(taxi))return cache.get(taxi);
  const grupo=new T.Group(),l=taxi?1.94:2.27,w=taxi?.866:.963;
  const eje=taxi?1.217:1.386;
  function mascara(an,al,valor) {
    const bytes=new Uint8Array(an*al*4).fill(255);
    for(let j=0;j<al;j++)for(let i=0;i<an;i++){
      const a=valor(Math.abs(2*(i+.5)/an-1),Math.abs(2*(j+.5)/al-1));
      bytes[(j*an+i)*4+3]=Math.round(255*Math.max(0,Math.min(1,a)));
    }
    const mapa=new T.DataTexture(bytes,an,al);
    mapa.magFilter=mapa.minFilter=T.LinearFilter;
    mapa.needsUpdate=true;
    return mapa;
  }
  const sombra=mascara(96,192,(x,z)=>{
    const rueda=Math.exp(-(((x-.793)/.145)**2+((z-eje/(l+.043))/.108)**2));
    const chasis=Math.max(0,1-(x/.978)**4-z**6);
    const borde=Math.min(1,(1-x)*11,(1-z)*11);
    return borde*(.68*Math.sqrt(chasis)+.63*rueda);
  });
  const plano=new T.Mesh(new T.PlaneGeometry(w*2.26,2*(l+.043)).rotateX(-PI/2),
    new T.MeshBasicMaterial({map:sombra,transparent:true,depthWrite:false,color:0x080919,polygonOffset:true,polygonOffsetFactor:-1}));
  plano.name='contacto';
  plano.position.y=.003;
  grupo.add(plano);
  // Halo tenue en torno a las guías de luz, visible sobre todo al atardecer.
  const emision=mascara(192,48,(x,y)=>{
    const u=taxi?.686:.64, ancho=taxi?.173:.239;
    const distancia=Math.max(0,Math.abs(x-u)-ancho);
    const d=(distancia/.093)**2+(y/.486)**2;
    return .32*Math.exp(-d*1.8)+.12*Math.exp(-d*.67);
  });
  const faros=new T.Mesh(new T.PlaneGeometry(taxi?1.65:1.84,.296),
    new T.MeshBasicMaterial({map:emision,transparent:true,depthWrite:false,color:0xff1329,blending:T.AdditiveBlending}));
  faros.position.set(0,taxi?.793:.682,l+.061);
  faros.name='reflejo de las luces';
  grupo.add(faros);
  cache.set(taxi,grupo);
  return grupo;
}

function rueda(q,x,y,z,ancho,bus=false,deportivo=false) {
  if(q.separar)return q.separar(x,y,z,ancho,bus,deportivo)
  const s=Math.sign(x), r=y;
  const parte=(c,d,f,radio,n=16)=>q.tubo(c,[x+s*d,y,z],[x+s*f,y,z],radio,n);
  const a=ancho/2;
  parte(0x101117,-a,a*.84,r,24);
  q.tubo(0x21232a,[x+s*a*.836,y,z],[x+s*a,y,z],r,24,r*.911,false);
  parte(0x191b24,a-.005,a+.003,r*.917,24);
  parte(deportivo?0xece6cd:cromo,a+.003,a+.01,r*(deportivo?.756:.694),20);
  parte(deportivo?0x282332:0x394450,a+.011,a+.015,r*(deportivo?.685:.607),20);
  const n = bus ? 8 : deportivo?10:6;
  for(let i=0;i<n;i++) {
    const t=i*2*PI/n, d=x+s*(a+.017);
    const p=(f,dt)=>[d,y+r*f*Math.sin(t+dt),z+r*f*Math.cos(t+dt)];
    if(deportivo){
      q.cara([0xbfb5ab,0xe7d69f,0xfff9df,0x9a988e],p(.17,-.23),p(.678,.05),p(.678,.342),p(.17,.17));
      q.cara(0x7b797a,p(.17,-.23),p(.678,-.04),p(.678,.05),p(.17,-.13));
    }else q.cara(bus?0x93a4af:0xd6dee1,p(.15,-.45),p(.64,-.26),p(.64,.04),p(.15,.46));
  }
  parte(bus?cromo:0x737e89,a+.015,a+.027,r*(bus?.37:.193),10);
  if(!bus)parte(deportivo?0xecba55:negro,a+.027,a+.032,r*.112,9);
}

// Vidrio curvo con bandas de color interpolado, como el reflejo del cielo y
// el horizonte del río. La curvatura varía entre la luneta y el parabrisas.
function parabrisas(q,alto,bajo,detras,taxi) {
  const borde=[-1,-.925,-.62,-.24,0,.24,.62,.925,1];
  const franjas=[0,.035,.136,.24,.49,.64,.695,.78,.95,1];
  const colores=[0x122233,0x20384e,0x345b76,0x517f98,0x3c647b,0x36566a,0x345062,0x20394a,0x112333,0x0b1925];
  const punto=(u,t,dist=0)=>{
    const x=u*(alto[2][0]+(bajo[2][0]-alto[2][0])*t);
    const y=alto[2][1]+(bajo[2][1]-alto[2][1])*t;
    const z=alto[2][2]+(bajo[2][2]-alto[2][2])*t;
    const curva=1-u*u;
    return [x,y+.036*curva+.033*curva*Math.sin(t*PI)+dist,z+(detras?1:-1)*curva*.047*Math.sin(t*PI)];
  };
  const color=(x,i)=>{
    const base=mezclar(colores[i],0x071726,.48*x*x*x*x);
    const brillo=.13*Math.exp(-(((x+.38)/.4)**2+((franjas[i]-.37)/.225)**2));
    return mezclar(base,taxi?0x9ceaff:0xf8bfd7,brillo);
  };
  for(let j=0;j<franjas.length-1;j++)for(let i=0;i<borde.length-1;i++){
    const u=borde[i],v=borde[i+1],a=franjas[j],b=franjas[j+1];
    q.cara([color(u,j),color(v,j),color(v,j+1),color(u,j+1)],punto(u,a),punto(v,a),punto(v,b),punto(u,b));
  }
  for(const t of [0,1])for(let i=0;i<borde.length-1;i++){
    const a=borde[i],b=borde[i+1],f=t===0?.033:.965;
    q.cara(negro,punto(a,t,.003),punto(b,t,.003),punto(b,f,.003),punto(a,f,.003));
  }
  if(detras){
    // Hilos del desempañador, ligeramente cobrizos.
    for(let j=0;j<6;j++)for(let i=1;i<borde.length-2;i++){
      const a=borde[i],b=borde[i+1],t=.21+j*.123;
      q.cara(0x4c4c55,punto(a,t,.004),punto(b,t,.004),punto(b,t+.004,.004),punto(a,t+.004,.004));
    }
  }
}

function carro(q,corto,c,servicio=corto) {
  const {caja,cara,tubo,forrar,cartel} = q;
  const l=corto?1.94:2.27, w=corto?.866:.963, h=corto?.946:.805;
  const techo=corto?1.51:1.285, eje=corto?1.217:1.386, r=corto?.293:.337;
  const laca=mezclar(c,0xe5fffb,.21),perla=mezclar(c,0xffffff,.485);
  const bajo=mezclar(c,0x101529,.32),sombra=mezclar(c,0x170e25,.54);
  const acento=((c>>16)&255)>182?0xffdc8d:0xff8a98;
  // Carrocería de hombros anchos, umbrales recogidos y baúl con esquinas
  // redondeadas. El último tramo deja ver la banda de los neumáticos.
  const perfiles=corto?
   [[-1,.736,.763],[-.971,.875,.828],[-.902,.95,.898],[-.788,.99,.945],[-.622,1,.987],[-.38,.986,1.008],
    [.08,.988,1.009],[.39,1,1.019],[.655,1.009,1.044],[.802,.996,1.052],[.89,.965,1.05],[.944,.929,1.027],[.982,.858,1.002],[1,.763,.971]]:
   [[-1,.77,.739],[-.963,.905,.807],[-.89,.983,.856],[-.71,1,.964],[-.614,1.008,.995],[-.38,.967,1.015],
    [.08,.971,1.016],[.37,1,1.028],[.56,1.029,1.05],[.677,1.029,1.063],[.842,1.003,1.062],[.916,.988,1.057],
    [.963,.963,1.048],[.991,.908,1.037],[1,.819,1.021]];
  const costillas=perfiles.map(([z,an,al])=>{
    const a=w*an,b=h*al,p=l*z;
    const margen=Math.abs(z)>.83?.037:.005;
    const mitad=[[0,.142],[.711,.142],[.83,.221+margen],[.919,b*.484],[.959,b*.71],
     [.974,b*.82],[.965,b*.891],[.947,b*.934],[.919,b*.964],[.842,b*.992],[.613,b+.009],[0,b+.019]];
    return [...mitad.map(([x,y])=>[a*x,y,p]),...mitad.slice(1,-1).reverse().map(([x,y])=>[-a*x,y,p])];
  });
  const bandas=[negro,caucho,sombra,bajo,c,c,c,laca,laca,c,c];
  forrar(costillas,(i,j)=>{
    if(i<0)return c;
    const k=i>10?21-i:i;
    const base=bandas[k];
    if(k===5)return [base,laca,laca,base];
    if(k===7)return [laca,perla,perla,laca];
    if(k===9)return [laca,base,base,laca];
    return base;
  });
  caja(negro,0,.153,0,1.33,.077,l*1.68);
  // El invernadero se curva hacia el centro de la cubierta.
  const p=corto?[-1.113,-.378,.161,.836,1.527]:[-1.293,-.362,.081,.538,1.56];
  const marco=[
    [p[0],w*.835,h*.983,h*1.015,w*.81],
    [p[1],w*.877,h*1.005,techo-.097,w*(corto?.719:.716)],
    [p[2],w*.901,h*1.019,techo-.042,w*.746],
    [p[3],w*.884,h*1.032,techo-.073,w*(corto?.694:.656)],
    [p[4],w*.806,h*1.053,h*1.069,w*(corto?.789:.766)]
  ];
  const nodos=marco.map(([z,x,y,t,u])=>[[-x,y,z],[x,y,z],[u,t,z],[0,t+.036,z],[-u,t,z]]);
  for(let i=0;i<4;i++) {
    const a=nodos[i],b=nodos[i+1];
    cara(negro,a[0],a[1],b[1],b[0]);
    for(const [inf,sup] of [[1,2],[0,4]]){
      cara([0x132334,0x14273b,0x47738a,0x345a76],a[inf],b[inf],b[sup],a[sup]);
    }
  }
  for(const i of [1,2]){
    const a=nodos[i],b=nodos[i+1];
    const v=(q,u)=>[u*q[2][0],q[2][1]+.036*(1-u*u),q[2][2]];
    const cortes=[-1,-.934,-.858,-.53,0,.53,.858,.934,1];
    for(let j=0;j<cortes.length-1;j++){
      const u=cortes[j],t=cortes[j+1],tono=o=>Math.abs(o)>.86?laca:c;
      cara([tono(u),tono(t),tono(t),tono(u)],v(a,u),v(a,t),v(b,t),v(b,u));
    }
  }
  parabrisas(q,nodos[1],nodos[0],false,corto);
  parabrisas(q,nodos[3],nodos[4],true,corto);
  for (const s of [-1,1]) {
    const inf=s<0?0:1,sup=s<0?4:2;
    // Montantes y reflejos desaturados del cielo sobre las ventanas.
    for(let i=0;i<4;i++) {
      const a=nodos[i][inf],b=nodos[i+1][inf],d=nodos[i][sup],e=nodos[i+1][sup];
      tubo(c,a,b,.025,5);
      tubo(c,d,e,.034,6);
      if(i>0) tubo(i===2?negro:c,a,d,i===2?.036:.048,6);
      const punto=(t,f)=>{const v=interpolar(interpolar(a,b,t),interpolar(d,e,t),f);v[0]+=s*.006;return v};
      if(i===1||i===2)cara([0x31576c,0x28485d,0x4b788f,0x56859a],punto(.08,.68),punto(.96,.58),punto(.96,.825),punto(.08,.92));
    }
    const a=nodos[0][sup],b=nodos[1][sup],d=nodos[3][sup],e=nodos[4][sup];
    tubo(negro,a,b,.017,5); tubo(c,d,e,corto?.048:.055,7);
    tubo(c,nodos[3][inf],nodos[4][sup],corto?.05:.062,7);
    cara([c,laca,c,bajo],d,e,nodos[4][inf],interpolar(nodos[3][inf],nodos[4][inf],corto?.49:.43));
    // Espejo bicolor y junta de puertas.
    tubo(negro,[s*w*.88,h+.045,-.69],[s*(w+.037),h+.097,-.67],.034,6);
    q.bola(c,s*(w+.064),h+.102,-.671,.108,.057,.089);
    caja(cristal,s*(w+.07),h+.102,-.599,.135,.067,.013);
    caja(caucho,s*w*.951,.207,0,.052,.084,1.78);
    if(corto) {
      caja(negro,s*w*.948,.765,-.06,.02,.03,.139);
      caja(negro,s*w*.97,.779,.809,.018,.03,.133);
      tubo(servicio?0xc38b00:sombra,[s*w*.953,.297,.087],[s*w*.958,.908,.138],.008,4);
      // Distintivo municipal en la puerta, separado del volumen.
      if(servicio){
        caja(crema,s*w*.967,.611,.433,.012,.199,.449);
        cartel(0,s*w*.978,.613,.433,.437,.186,s*PI/2);
      }
    } else {
      cara(negro,[s*w*.95,.245,.22],[s*w,.294,.866],[s*w,.64,.815],[s*w*.966,.531,.54]);
      caja(negro,s*w*.963,.695,.201,.015,.024,.163);
      // Dos líneas finas siguen la cintura del cupé, rematadas en coral.
      for(let i=1;i<costillas.length-1;i++){
        const a=costillas[i][5],b=costillas[i+1][5];
        const v=(q,t)=>[s*(q[0]+.005),q[1]+t,q[2]];
        cara(acento,v(a,-.017),v(b,-.017),v(b,-.005),v(a,-.005));
        cara(0xffe6ba,v(a,.002),v(b,.002),v(b,.009),v(a,.009));
      }
      for(let i=0;i<3;i++){
        const z=.49+i*.09;
        cara(bajo,[s*w*.973,.317,z],[s*w*.99,.334,z+.037],[s*w*.999,.551,z+.122],[s*w*.988,.542,z+.084]);
      }
    }
    // Paso de rueda por encima de cada neumático.
    for(const z of [-eje,eje]) {
      const centro=s*(w-(corto?.079:.094));
      rueda(q,centro,r,z,corto?.234:.277,false,!corto);
      const vertice=(i,radio,x)=>[s*x,r+Math.sin(i*PI/12)*radio,z+Math.cos(i*PI/12)*radio];
      for(let i=0;i<12;i++){
        cara(negro,vertice(i,r*.91,w-.014),vertice(i+1,r*.91,w-.014),vertice(i+1,r+.024,w+.009),vertice(i,r+.024,w+.009));
        cara(c,vertice(i,r+.023,w+.009),vertice(i+1,r+.023,w+.009),vertice(i+1,r+.069,w-.016),vertice(i,r+.069,w-.016));
        cara(laca,vertice(i,r+.069,w-.016),vertice(i+1,r+.069,w-.016),vertice(i+1,r+.096,w-.077),vertice(i,r+.096,w-.077));
      }
    }
  }
  // Faros delanteros, placa, parrilla y difusor.
  caja(caucho,0,.334,-l,1.135,.206,.023);
  caja(negro,0,.209,-l+.024,1.45,.051,.099);
  for(let j=0;j<3;j++) caja(0x444d52,0,.27+j*.062,-l-.014,1.076,.012,.009);
  const placa=corto?.514:.441;
  caja(negro,0,placa,l+.004,.439,.203,.029);
  cartel(servicio?0:1,0,placa,l+.021,.385,.174);
  cartel(servicio?0:1,0,.345,-l-.024,.372,.168,PI);
  caja(0x252332,0,placa+.109,l+.023,.385,.023,.044);
  for(const s of [-1,1])caja(0xfff5cc,s*.123,placa+.098,l+.04,.064,.012,.011,'luz');
  if(corto){
    caja(0x162332,0,.739,l+.013,1.12,.061,.023);
    caja(cromo,0,.746,l+.023,1.117,.015,.019);
    caja(negro,0,.257,l-.011,1.17,.085,.074);
  }else{
    // Franja de cristal ahumado, guías de luz con dos retornos laterales
    // y una insignia de dos piezas en el centro del panel.
    caja(0x171524,0,.673,l+.012,1.523,.205,.029);
    caja(0x2b2639,0,.761,l+.029,1.507,.016,.012);
    caja(0xcddde3,0,.783,l+.021,1.46,.009,.018);
    caja(negro,0,.254,l+.002,1.295,.147,.067);
    for(let i=-3;i<=3;i++)caja(0x36303b,i*.116,.241,l+.036,.021,.122,.034);
    for(const z of [1.617,1.675,1.733,1.791,1.849]){
      caja(0x141b29,0,.878,z,1.181,.012,.035);
      caja(bajo,0,.888,z+.015,1.191,.012,.015);
    }
  }
  for(const s of [-1,1]) {
    const frente=(x,y,z)=>[s*x,y,-l+z];
    cara(caucho,frente(.365,.495,-.012),frente(.723,.463,-.008),frente(w*.897,.65,.13),frente(.413,.618,-.009));
    cara(luz,frente(.425,.53,-.018),frente(.705,.507,-.014),frente(w*.86,.632,.098),frente(.436,.586,-.016),'luz');
    tubo(cromo,[s*.398,.551,-l-.017],[s*.674,.53,-l-.016],.014,5);
    if(corto) {
      const v=(x,y,z)=>[s*x,y,l+z];
      cara([0x370d1a,0x65152b,0x9a1d36,0x480f1f],v(.345,.697,.032),v(.667,.702,.032),v(.651,.881,.031),v(.33,.839,.032));
      cara(0x6b1025,v(.66,.704,.032),v(.778,.718,-.101),v(.784,.89,-.162),v(.646,.881,.032));
      cara(rojo,v(.364,.766,.037),v(.655,.773,.037),v(.644,.857,.037),v(.344,.824,.037),'luz');
      cara(0xff3840,v(.642,.774,.039),v(.772,.795,-.108),v(.781,.868,-.137),v(.64,.858,.039),'luz');
      cara(0xff9283,v(.367,.802,.04),v(.635,.819,.04),v(.636,.843,.04),v(.369,.817,.04),'luz');
      caja(0xffd7b8,s*.504,.733,l+.041,.236,.029,.013,'luz');
      caja(0xe03138,s*.539,.355,l+.011,.16,.024,.027);
    } else {
      const v=(x,y,z=.039)=>[s*x,y,l+z];
      const banda=(a,b,d,e,c,modo='luz')=>cara(c,v(...a),v(...b),v(...d),v(...e),modo);
      banda([.743,.583,.027],[.897,.613,-.151],[.903,.776,-.164],[.742,.773,.029],0x201c2b,'pintura');
      banda([.148,.622],[.715,.622],[.73,.747],[.094,.747],0xa0081f);
      banda([.11,.693,.041],[.725,.693,.041],[.729,.737,.041],[.095,.737,.041],0xff142b);
      banda([.121,.704,.043],[.72,.704,.043],[.72,.721,.043],[.115,.721,.043],0xff7164);
      banda([.153,.613,.043],[.718,.613,.043],[.72,.64,.043],[.142,.64,.043],0xff2335);
      banda([.702,.62,.044],[.722,.62,.044],[.731,.735,.044],[.707,.735,.044],0xff5751);
      banda([.72,.679,.04],[.893,.692,-.15],[.895,.743,-.15],[.72,.737,.04],0xff2c38);
      for(let j=0;j<6;j++)caja(0x331529,s*(.259+j*.074),.666,l+.04,.047,.042,.007);
      banda([.005,.627,.045],[.079,.704,.045],[.068,.732,.045],[0,.674,.045],0xffdeb1);
      caja(0x612135,s*.55,.408,l+.014,.217,.034,.027);
      caja(0xd53549,s*.55,.409,l+.03,.184,.012,.01,'luz');
      // Extremos de parachoque y labios del difusor, separados de las ruedas.
      cara([bajo,c,c,bajo],v(.675,.323,.018),v(.821,.371,-.088),v(.851,.557,-.114),v(.717,.548,.025));
      caja(0x0f1421,s*.531,.257,l+.03,.286,.131,.041);
      caja(acento,s*.495,.339,l+.031,.431,.009,.013);
    }
    if(!corto||s===1){
      const x=s*(corto?.502:.539),radio=corto?.055:.066;
      tubo(0x858590,[x,.249,l-.089],[x,.249,l+.064],radio,12);
      tubo(0xdfded7,[x,.249,l+.064],[x,.249,l+.071],radio,12);
      tubo(0x11121b,[x,.249,l+.071],[x,.249,l+.074],radio*.786,12);
    }
  }
  caja(0xe73537,0,techo-.073,p[3]+.074,.34,.023,.027,'luz');
  if (corto) {
    caja(cromo,0,.746,l+.039,.096,.048,.019);
    if(servicio){
      caja(negro,0,techo+.004,.096,.54,.038,.286);
      caja(crema,0,techo+.085,.096,.494,.137,.233);
      cartel(2,0,techo+.085,.214,.435,.131);
      cartel(2,0,techo+.085,-.022,.435,.131,PI);
    }
    tubo(negro,[0,techo-.055,.776],[0,techo+.123,.918],.011,5);
    for(const s of [-1,1])tubo(c,[0,.955,1.882],[s*.61,.931,1.853],.018,6);
  } else {
    // Alerón bajo con extremos barridos, perfil de ala y filete color coral.
    for(const s of [-1,1]){
      cara(negro,[s*.535,.861,1.945],[s*.535,.86,2.091],[s*.535,.979,2.18],[s*.535,.956,2.053]);
      const tramos=[[0,.971,2.189],[.54,.979,2.182],[.739,.987,2.132],[.846,.958,2.011]];
      const forma=tramos.map(([x,y,z])=>[[s*x,y-.034,z-.168],[s*x,y+.006,z-.146],[s*x,y+.022,z],
        [s*x,y+.01,z+.012],[s*x,y-.021,z+.012],[s*x,y-.036,z-.083]]);
      forrar(forma,i=>[bajo,laca,c,negro,bajo,negro][i]??c);
      for(let j=0;j<forma.length-1;j++){
        const a=forma[j],b=forma[j+1];
        const f=v=>[v[0],v[1]+.005,v[2]+.002];
        cara(acento,f(a[3]),f(b[3]),f(interpolar(b[3],b[4],.25)),f(interpolar(a[3],a[4],.25)),'luz');
      }
    }
  }
}

function transmetro(q) {
  const azul=0x142e50, {caja,cartel,tubo,cara,forrar}=q;
  forrar([[-6,1.035,.41,3.05],[-5.85,1.214,.334,3.19],[-5.52,1.25,.33,3.254],[5.74,1.25,.33,3.254],[6,1.17,.376,3.185]].map(([z,x,b,t])=>
    [[-x+.115,b,z],[x-.115,b,z],[x,b+.114,z],[x,1.242,z],[x,2.921,z],[x-.054,t-.077,z],
      [x-.165,t,z],[-x+.165,t,z],[-x+.054,t-.077,z],[-x,2.921,z],[-x,1.242,z],[-x,b+.114,z]]),
    i=>(i===3||i===9)?negro:azul);
  caja(0x263747,0,3.321,1.02,1.75,.159,3.63);
  for(let j=0;j<11;j++) caja(negro,0,3.41,j*.131+.936,1.21,.025,.054);
  caja(negro,0,1.985,-6.008,2,.019+1.86,.036);
  caja(0x27546b,0,1.849,-6.031,1.91,1.414,.016);
  cartel(4,0,2.747,-6.032,1.68,.292,PI);
  caja(negro,0,2.243,6.012,2.229,1.191,.052);
  caja(cristal,0,2.12,6.048,2.095,.831,.019);
  cartel(4,0,2.699,6.048,1.21,.208);
  cartel(3,0,1.353,6.02,1.50,.248);
  cartel(6,0,.661,6.022,.446,.174);
  cartel(6,0,.6,-6.032,.412,.163,PI);
  for(let j=0;j<6;j++) caja(negro,0,.885+j*.043,6.015,1.57,.022,.019);
  for(const s of [-1,1]) {
    const x=1.256*s;
    for(let j=0;j<9;j++) {
      const z=-4.988+j*1.249;
      const puerta=(j===0||j===4||j===8);
      if (puerta) {
        caja(negro,x,.896,z,.042,1.109,1.199);
        for(const f of [-1,1]) {
          caja(cristal,s*1.282,1.718,z+f*.287,.014,1.897,.491);
          caja(0x355569,s*1.294,2.471,z+f*.287,.012,.337,.499);
          caja(0xf4bb3a,s*1.296,.789,z+f*.287,.012,.043,.451);
        }
      } else {
        caja(cristal,x,2.128,z,.015,1.329,1.17);
        caja(0x3c6075,x+s*.009,2.53,z,.011,.418,1.17);
        caja(negro,x+s*.016,2.446,z,.014,.021,1.17);
      }
    }
    for(const z of [-3.313,3.523]) rueda(q,s*1.136,.493,z,.277,true);
    for (const z of [-4.66,-1.95,1.63,4.807]) caja(0xf89a31,1.292*s,.641,z,.022,.064,.156,'luz');
    cartel(3,s*1.276,.996,-1.441,1.794,.269,s*PI/2);
    cartel(7,s*1.276,.996,1.735,1.649,.225,s*PI/2);
    for(const [j,color] of [rojo,0xffd243,0x31af78].entries()) caja(color,s*1.272,.692,1.168+j*.418,.023,.059,.406);
    // Retrovisores, limpiabrisas y ópticas.
    tubo(negro,[s*1.16,2.812,-5.884],[s*1.451,2.812,-6.044],.042,6);
    caja(caucho,s*1.45,2.56,-6.079,.192,.498,.132);
    tubo(negro,[s*.213,1.121,-6.054],[s*.688,1.88,-6.054],.017,6);
    tubo(negro,[s*.583,1.531,-6.056],[s*.709,2.32,-6.056],.027,6);
    cara(luz,[s*.677,.726,-6.026],[s*.963,.736,-6.026],[s*1.046,1.137,-6.013],[s*.889,.998,-6.026],'luz');
    caja(caucho,s*.981,1.066,6.024,.206,.706,.042);
    for(let i=0;i<3;i++) caja([rojo,luz,rojo][i],s*.981,.851+i*.228,6.05,.162,.154,.021,'luz');
  }
}

const piel=0xb5744f, pantalon=0x263851;
function ciclista(q,moto) {
  const {caja,tubo,bola,cartel}=q;
  const color = moto ? 0xff4423 : 0x09c6ac;
  const r=moto?.302:.334, e=moto?.748:.576;
  for (const z of [-e,e]) {
    // Neumático toroidal, rin y radios.
    const p=(i,radio,x=0)=>[x,r+radio*Math.sin(i*PI/10),z+radio*Math.cos(i*PI/10)];
    const grosor=moto?.064:.023;
    for(let i=0;i<20;i++) {
      tubo(caucho,p(i,r-grosor),p(i+1,r-grosor),grosor,6,grosor,false);
      tubo(cromo,p(i,r-2*grosor),p(i+1,r-2*grosor),.011,4,.011,false);
      if(!moto||i%4===0) tubo(moto?0x616972:cromo,[0,r,z],p(i,r-grosor),moto?.023:.004,4);
    }
    tubo(negro,[-.093,r,z],[.093,r,z],.039);
  }
  for(const s of [-1,1]) {
    const a=s*.086;
    tubo(cromo,[a,r,-e],[a,.888,-.399],.022);
    tubo(caucho,[a,r,e],[a,.316,0],.025);
    tubo(color,[a,r,e],[0,.827,.184],.015);
    tubo(caucho,[0,1.011,-.405],[s*.311,.987,-.398],.023);
    tubo(negro,[s*.183,.989,-.398],[s*.309,.987,-.398],.026);
    if (moto) {
      tubo(caucho,[s*.232,1,-.402],[s*.327,1.143,-.428],.012);
      bola(negro,s*.343,1.157,-.444,.077,.049,.024);
    }
  }
  tubo(negro,[0,1.027,-.4],[0,.7,-.437],.047);
  tubo(color,[0,.714,-.404],[0,.301,0],.033);
  tubo(color,[0,.823,.201],[0,.301,0],.036);
  tubo(color,[0,.771,-.413],[0,.733,.178],.026);
  if(moto) {
    caja(caucho,0,.506,.02,.347,.311,.452);
    for (let i=0;i<5;i++) caja(0x8b969f,0,.436+i*.044,-.083,.379,.019,.248);
    tubo(cromo,[.206,.287,.087],[.206,.428,.79],.062,9,.086);
    bola(color,0,.794,-.174,.235,.165,.318);
    caja(color,0,.759,.492,.348,.158,.577);
    bola(caucho,0,.869,.303,.201,.059,.458);
    caja(negro,0,.673,.76,.262,.155,.073);
    cartel(1,0,.672,.801,.256,.138);
    caja(rojo,0,.798,.793,.22,.062,.028,'luz');
    bola(negro,0,.931,-.502,.17,.144,.146);
    caja(luz,0,.925,-.634,.184,.079,.033,'luz');
  } else {
    bola(negro,0,.863,.221,.114,.043,.153);
    tubo(negro,[-.176,.304,.013],[.176,.304,.013],.014);
    caja(rojo,0,.802,.298,.081,.03,.042,'luz');
  }
  // Conductor adulto con casco y postura propia de cada vehículo.
  const za=moto?.037:-.104;
  tubo(moto?0x202936:0xf4aa16,[0,.937,.202],[0,1.393,za],.161,9,.206);
  tubo(piel,[0,1.401,za],[0,1.548,za-.051],.077);
  bola(piel,0,1.552,za-.066,.116,.152,.139);
  bola(moto?0xe9edf1:0xeb4724,0,1.621,za-.056,.148,moto?.159:.108,.168);
  if(moto) {
    caja(cristal,0,1.6,za-.187,.228,.092,.108);
    caja(negro,0,1.544,za+.076,.232,.04,.082);
  }
  for(const s of [-1,1]) {
    const rodilla=[s*.222,.677,-.115],pie=[s*.183,.324,.058], codo=[s*.248,1.164,za-.163];
    tubo(pantalon,[s*.091,.918,.211],rodilla,.109,7,.083);
    tubo(pantalon,rodilla,pie,.082,7,.055);
    caja(negro,s*.181,.316,.01,.12,.093,.233);
    tubo(moto?0x202936:0xf4aa16,[s*.142,1.366,za],codo,.08,7,.064);
    tubo(moto?0x232835:piel,codo,[s*.236,1.008,-.401],.066,7,.045);
    bola(negro,s*.239,1.009,-.404,.06,.047,.061,6);
  }
}

function avioneta(q) {
  const {forrar,caja,tubo,bola,cartel,cara}=q;
  const blanco=0xf2f0e8, azul=0x1757a1, naranja=0xf7522a;
  const cuerpos=[[-3.745,1.18,.291,.288],[-3.33,1.18,.451,.416],[-2.15,1.246,.549,.488],
    [-1.507,1.44,.593,.719],[-.073,1.44,.551,.685],[.757,1.326,.41,.471],
    [3.081,1.446,.156,.209],[3.859,1.484,.083,.115]];
  forrar(cuerpos.map(([z,y,x,h])=>Array.from({length:12},(_,i)=>{
    const a=PI*i/6;return [x*Math.cos(a),y+h*Math.sin(a),z];
  })),(i,j)=>j>=2&&j<=4&&i>=0&&i<=5?(j===2?cielo:cristal):i===6||i===11?azul:i===7||i===10?naranja:blanco);
  for (const s of [-1,1]) {
    const ala=(x,y,z,l,g)=>[[s*x,y,z],[s*x,y+g,z+l*.23],[s*x,y+g*.17,z+l],[s*x,y-g*.42,z+l*.197]];
    forrar([ala(0,2.194,-2.022,1.685,.163),ala(4.972,2.376,-1.862,1.275,.13),
      ala(5.42,2.389,-1.77,.979,.085)],(i,j)=>j===1?naranja:blanco);
    forrar([ala(0,1.516,2.804,1.116,.099),ala(1.847,1.617,3.096,.679,.059)],blanco);
    tubo(blanco,[s*.478,.983,-.452],[s*3.62,2.258,-1.303],.04,6);
    tubo(blanco,[s*.526,1.39,-.886],[s*.526,2.106,-.886],.031,5);
    tubo(cromo,[s*.446,1.007,-.686],[s*.986,.222,-.651],.057,6);
    tubo(negro,[s*.907,.207,-.651],[s*1.058,.207,-.651],.207,16);
    bola(blanco,s*.98,.327,-.66,.117,.113,.337);
    caja(s===1?0x57fa90:rojo,s*5.421,2.402,-1.422,.058,.061,.193,'luz');
    caja(blanco,s*.26,1.578,1.655,.131,.297,1.272);
    cartel(5,s*.332,1.581,1.654,1.24,.265,s*PI/2);
    const x=s*.048;
    cara(blanco,[x,1.512,2.147],[x,1.507,3.868],[x,2.861,3.873],[x,2.801,3.341]);
    cara(azul,[x*1.05,2.41,3.077],[x*1.05,2.463,3.868],[x*1.05,2.76,3.868],[x*1.05,2.702,3.285]);
    cara(naranja,[x*1.05,2.224,2.905],[x*1.05,2.287,3.868],[x*1.05,2.392,3.868],[x*1.05,2.334,3.011]);
  }
  tubo(blanco,[0,2.812,3.356],[0,2.867,3.883],.053,5);
  tubo(cromo,[0,.955,-2.868],[0,.183,-2.918],.041,6);
  tubo(negro,[-.071,.177,-2.916],[.071,.177,-2.916],.177,16);
  tubo(naranja,[0,1.18,-3.741],[0,1.18,-4.036],.245,12,.041);
}

// Cada prototipo queda inmutable. Solo cambia la orientación de las partes móviles
// y la visibilidad de las luces. La geometría no se reconstruye al acelerar.
function prototipo(T,tipo,color,articulado) {
  const q=lote(T),neumaticos=[]
  if(articulado)q.separar=(x,y,z,...resto)=>{
    const parte=lote(T)
    rueda(parte,x,y,z,...resto)
    const grupo=parte.grupo()
    for(const hijo of grupo.children)hijo.geometry.translate(-x,-y,-z)
    grupo.name='Neumático '+neumaticos.length
    grupo.position.set(x,y,z)
    grupo.userData.eje=[x,y,z,(z<0?0:2)+(x>0?1:0)]
    neumaticos.push(grupo)
  }
  switch(tipo) {
    case 'bus': transmetro(q); break;
    case 'bici': case 'moto': ciclista(q,tipo==='moto'); break;
    case 'avion': avioneta(q); break;
    case 'compacto': carro(q,true,color,false); break;
    default: carro(q,tipo==='taxi',color);
  }
  const g=q.grupo();
  for(const h of neumaticos)g.add(h)
  if(tipo==='auto'||tipo==='taxi'||tipo==='compacto')g.add(acabados(T,tipo!=='auto').clone());
  if(tipo==='avion') {
    const pala=lote(T);
    pala.caja(negro,0,0,0,.112,2.071,.041);
    for(const s of [-1,1]) pala.caja(0xffbe3d,0,.98*s,0,.118,.097,.049);
    const helice=pala.grupo();
    helice.position.set(0,1.18,-3.854);
    helice.name='hélice';
    g.add(helice);
  } else if (['bus','auto','taxi'].includes(tipo)) {
    const freno=lote(T);
    const [x,y,z]=tipo==='bus'?[.981,1.307,6.07]:tipo==='taxi'?[.5,.795,1.99]:[.462,.663,2.323];
    for (const s of [-1,1]) freno.caja(0xff6751,s*x,y,z,tipo==='bus'?.161:tipo==='taxi'?.266:.436,tipo==='bus'?.151:tipo==='taxi'?.046:.038,.01,'luz');
    const luces=freno.grupo();
    luces.name='freno';
    luces.visible=false;
    g.add(luces);
  }
  return g;
}

function copia(T,clave,crear) {
  const {modelos}=taller(T);
  if(!modelos.has(clave)) modelos.set(clave,crear());
  return modelos.get(clave).clone();
}

export function crearVehiculo(T,tipo='auto',color=0xec4322,articulado=false) {
  const esmalte=tipo==='taxi'?0xffbe07:(tipo==='auto'||tipo==='compacto')?color:0;
  const g=copia(T,'v/'+tipo+'/'+esmalte+(articulado?'/ejes':''),()=>prototipo(T,tipo,esmalte,articulado));
  const ruedas=g.children.filter(o=>o.userData.eje)
  if(ruedas.length)g.userData.apoyo=(estado,distancia)=>{
    for(const rueda of ruedas){
      const [x,y,z,i]=rueda.userData.eje
      rueda.position.y=y+estado.ruedas[i]-estado.y+z*estado.cabeceo-x*estado.balanceo
      rueda.rotation.x=(rueda.rotation.x-distancia/y)%(PI*2)
    }
  }
  g.name=tipo;
  const helice=g.getObjectByName('hélice'),freno=g.getObjectByName('freno');
  g.userData.animar=(fase,velocidad=0,frenando=false)=>{
    if(helice) helice.rotation.z=fase*(16+Math.min(60,Math.abs(velocidad)*1.5));
    if(freno) freno.visible=!!frenando;
  };
  return g;
}

function peaton(T,color) {
  const g=new T.Group(), cuerpo=lote(T);
  const {tubo,bola,caja,forrar}=cuerpo;
  // Camiseta con cuello, pantalón y gorra.
  forrar([[.826,.173,.124],[.995,.157,.119],[1.21,.177,.119],[1.396,.21,.111],[1.466,.128,.086]].map(
    ([y,w,h])=>Array.from({length:10},(_,j)=>[w*Math.cos(j*PI/5),y,h*Math.sin(j*PI/5)])),color);
  tubo(0xe4e1cd,[0,1.427,0],[0,1.472,0],.122,9,.096);
  tubo(piel,[0,1.436,0],[0,1.571,-.011],.077,8);
  bola(piel,0,1.617,-.019,.113,.148,.127);
  bola(0x291d1a,0,1.658,.028,.12,.116,.117);
  bola(0x17324a,0,1.723,-.019,.131,.091,.143);
  caja(0x213c52,0,1.709,-.166,.196,.019,.103);
  caja(0xeadcaa,0,1.751,.114,.079,.024,.012);
  caja(negro,0,1.636,-.136,.177,.039,.021);
  bola(pantalon,0,.834,0,.178,.124,.13);
  for(const s of [-1,1]) bola(piel,s*.113,1.603,-.008,.021,.035,.024,6);
  const torso=cuerpo.grupo();torso.name='torso';g.add(torso);
  for(const s of [-1,1]) {
    const brazo=lote(T);
    brazo.bola(color,0,-.019,0,.081,.087,.089,7);
    brazo.tubo(color,[0,0,0],[s*.03,-.219,.016],.082,8,.072);
    brazo.tubo(piel,[s*.03,-.207,.016],[s*.04,-.34,.022],.061,7,.05);
    brazo.tubo(piel,[s*.04,-.34,.022],[s*.035,-.554,-.078],.053,7,.038);
    brazo.bola(piel,s*.035,-.596,-.092,.042,.069,.049,6);
    const b=brazo.grupo(); b.name='brazo'+s; b.position.set(s*.195,1.373,0);g.add(b);
    const pierna=lote(T);
    pierna.tubo(pantalon,[0,0,0],[0,-.392,-.018],.094,8,.073);
    pierna.bola(pantalon,0,-.386,-.013,.075,.08,.074,7);
    pierna.tubo(pantalon,[0,-.377,-.013],[0,-.733,.013],.072,8,.055);
    pierna.caja(0x253043,0,-.748,-.041,.126,.105,.224);
    pierna.caja(crema,0,-.798,-.052,.13,.035,.252);
    pierna.caja(0xee6128,0,-.751,.073,.103,.022,.012);
    const p=pierna.grupo(); p.name='pierna'+s; p.position.set(s*.088,.8155,0); g.add(p);
  }
  return g;
}

export function crearPersona(T,color=0xf16534) {
  const g=copia(T,'p/'+color,()=>peaton(T,color));
  g.name='peatón';
  const izq=g.getObjectByName('pierna-1'),der=g.getObjectByName('pierna1');
  const bi=g.getObjectByName('brazo-1'), bd=g.getObjectByName('brazo1'),torso=g.getObjectByName('torso');
  g.userData.animar=(fase,velocidad=0)=>{
    const v=Math.min(Math.abs(velocidad),6), peso=Math.min(v/.75,1);
    const paso=Math.sin(fase)*peso*(.351+v*.051);
    const balanceo=Math.abs(Math.sin(fase))*peso*.031;
    izq.rotation.x=paso; der.rotation.x=-paso;
    bi.rotation.x=-paso*.881; bd.rotation.x=paso*.881;
    bi.position.y=bd.position.y=1.373+balanceo;
    torso.position.y=balanceo; torso.rotation.y=paso*.135;
  };
  return g;
}
