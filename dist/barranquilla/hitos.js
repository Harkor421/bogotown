// Barranquilla · modelos paramétricos originales. Metros, Y hacia arriba, frente +Z.
// La geometría se agrupa por acabado, sin una llamada de dibujo por pieza.
const { PI, sin, cos, sqrt, abs, min, max } = Math;
const TAU = PI * 2;
const marfil = 0xfff5df, claro = 0xecebe2, metal = 0x88929c, sombra = 0x394857;
const mezclar = (a,b,t) => a.map((x,i)=>x+(b[i]-x)*t);
const radial = (a,r,h,z=r) => [cos(a)*r,h,sin(a)*z];

function taller(T, grupo, luces) {
  const lotes = new Map(), colores = new Map();
  const seleccionar = (tipo='obra') => {
    if (!lotes.has(tipo)) lotes.set(tipo,{p:[], c:[], i:[]});
    return lotes.get(tipo);
  };
  function cara(color, puntos, tipo) {
    const {p,c,i}=seleccionar(tipo);
    const base=p.length/3;
    if (!colores.has(color)) colores.set(color,new T.Color(color));
    const {r,g,b}=colores.get(color);
    for (const v of puntos) { p.push(...v); c.push(r,g,b); }
    for (let n=1;n<puntos.length-1;n++) i.push(base,base+n,base+n+1);
  }
  function caja(x,y,z,an,al,fo,color,tipo) {
    const a=x-an/2,b=x+an/2,h=y-al/2,k=y+al/2,m=z-fo/2,n=z+fo/2;
    const A=[a,h,m],B=[b,h,m],C=[b,h,n],D=[a,h,n],E=[a,k,m],F=[b,k,m],G=[b,k,n],H=[a,k,n];
    cara(color,[A,B,C,D],tipo); cara(color,[H,G,F,E],tipo);
    cara(color,[D,C,G,H],tipo); cara(color,[B,A,E,F],tipo);
    cara(color,[C,B,F,G],tipo); cara(color,[A,D,H,E],tipo);
  }
  // Viga rectangular con eje longitudinal entre a y b.
  function viga(a,b,an,color,al=an,tipo) {
    const dir=new T.Vector3().subVectors(new T.Vector3(...b),new T.Vector3(...a)).normalize();
    const lado=new T.Vector3(0,1,0);
    if (abs(dir.y)>.9999) lado.set(0,0,1);
    lado.cross(dir).normalize();
    const alto=new T.Vector3().crossVectors(dir,lado).multiplyScalar(al/2);
    lado.multiplyScalar(an/2);
    const v=(p,h,k)=>[p[0]+lado.x*h+alto.x*k,p[1]+lado.y*h+alto.y*k,p[2]+lado.z*h+alto.z*k];
    const extremos=[a,b].map(p=>[v(p,-1,-1),v(p,1,-1),v(p,1,1),v(p,-1,1)]);
    const [A,B]=extremos;
    for(let j=0;j<4;j++){const k=(j+1)%4;cara(color,[A[j],A[k],B[k],B[j]],tipo);}
    cara(color,[...A].reverse(),tipo);cara(color,B,tipo);
  }
  function disco(r,y,color,n=80,interior=0,inicio=0,fin=TAU,tipo) {
    for (let i=0;i<n;i++) {
      const a=inicio+(fin-inicio)*i/n,b=inicio+(fin-inicio)*(i+1)/n;
      const puntos=[radial(a,interior,y),radial(b,r,y),radial(a,r,y)];
      if(interior) puntos.splice(1,0,radial(b,interior,y));
      cara(color,puntos,tipo);
    }
  }
  function finalizar() {
    for(const [tipo,{p,c,i}] of lotes) {
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(p,3));
      geo.setAttribute('color',new T.Float32BufferAttribute(c,3));
      geo.setIndex(i);geo.computeVertexNormals();geo.computeBoundingSphere();
      const brillo=tipo==='cristal'||tipo==='espejo';
      const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,
        roughness:brillo ? .23 : .84, metalness:brillo ? .14 : .015});
      if (tipo!=='obra') {
        luces.push([mat, tipo==='led' ? 2.6 : tipo==='espejo' ? .25 : .83]);
        mat.emissive.setHex(0xffffff);
        mat.emissiveIntensity=tipo==='led' ? .45 : .055;
        // El color de la luz nocturna sigue el de cada panel, sin texturas externas.
        mat.onBeforeCompile = shader=>{
          shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',
            '#include <emissivemap_fragment>\n totalEmissiveRadiance *= vColor.rgb;');
          if (tipo==='espejo') {
            shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_maps>', `
              #include <normal_fragment_maps>
              vec3 direccion = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix);
              float horizonte = smoothstep(-0.024,0.016,direccion.y);
              vec3 cielo = mix(vec3(1.28,1.19,1.08),vec3(0.17,0.43,0.76),smoothstep(0.0,0.65,direccion.y));
              vec3 suelo = mix(vec3(0.60,0.53,0.46),vec3(0.105,0.19,0.16),smoothstep(-.26,-.025,direccion.y));
              diffuseColor.rgb *= mix(suelo,cielo,horizonte);
            `);
          }
        };
        mat.customProgramCacheKey=()=>tipo;
      }
      const malla=new T.Mesh(geo,mat);
      malla.name=grupo.name+' · '+tipo;
      malla.receiveShadow=true;malla.castShadow=tipo!=='led';grupo.add(malla);
    }
    lotes.clear();
  }
  return {cara,caja,viga,disco,finalizar};
}

// Recorte de una placa contra un plano en coordenadas locales. Permite tener
// paneles de tamaños constantes aun en remates inclinados y jambas curvas.
function recortar(poligono,distancia) {
  const salida=[];
  for(let i=0;i<poligono.length;i++) {
    const a=poligono[i], b=poligono[(i+1)%poligono.length];
    const da=distancia(a), db=distancia(b);
    if(da>=0) salida.push(a);
    if(da*db<0) salida.push(mezclar(a,b,da/(da-db)));
  }
  return salida;
}

function ventana({cara,caja,viga,disco}) {
  // Isla de la glorieta. Jardines ondulados separados por franjas de concreto.
  disco(44,.078,0xf0b52f,112);
  disco(43.72,.088,0x597636,112);
  disco(42.1,.097,0xded3ba,112);
  for(const s of [-1,1]) {
    const inicio=x=>8.4+.014*(x+7)*(x+7)+1.6*sin(x*.145);
    const fin=x=>sqrt(max(0,42**2-x*x));
    for (let i=-40;i<40;i++) {
      const a=i,b=i+1;
      if(fin(a)<inicio(a)||fin(b)<inicio(b))continue;
      const vert=(x,z)=>[s*x,.11,s*z];
      cara(0x73924b,[vert(a,inicio(a)),vert(b,inicio(b)),vert(b,fin(b)),vert(a,fin(a))]);
    }
    for (let i=-32;i<=24;i+=6) {
      const a=inicio(i),b=fin(i);
      if(b<a)continue;
      for (let j=0;j<12;j++) {
        const punto=t=>[s*(i+2*t),.13+sin(t*PI)**2*(.16+.14*cos(t*TAU*2)),s*(a+(b-a)*t)];
        viga(punto(j/12),punto((j+1)/12),.95,0xd3c3aa,.095);
      }
    }
    for (let i=7;i<40;i+=2.4) {
      const z=fin(i);
      const h=min(z,inicio(i));
      if(h>5) viga([s*i,.12,s*3],[s*(i+.7),.12,s*(h-.3)],.35,0xb79880,.016);
    }
    for (let i=0;i<4;i++)for(let j=0;j<4;j++)
      caja(s*(13+i*2.7),.35,s*(5+j*2.5),.85,.51,.85,0x908a82);
  }
  // Asta y cuadrilonga del Distrito a un costado de la plazoleta.
  caja(-25,1.12,-5,2.6,2.12,2.6,0xbfc4c1);
  caja(-25,17.56,-5,.26,35,.26,metal);
  const tela=(u,v,z=0)=>[-25-u*10,34.7-v*6.1-.51*u+.19*sin(u*7),-5+.84*sin(8*u+.36*v)+z];
  for(let i=0;i<18;i++)for(let j=0;j<12;j++){
    const x=min(i,17-i),y=min(j,11-j);
    const tono=x<3||y<2?0xd62b37:x<6||y<4?0xffcf27:0x058550;
    cara(tono,[tela(i/18,j/12),tela((i+1)/18,j/12),tela((i+1)/18,(j+1)/12),tela(i/18,(j+1)/12)]);
  }
  for(const lado of [-.06,.06])for(let i=0;i<16;i++){
    const punta=j=>tela(.5+cos(PI*j/8)*(j%2?.043:.087),.5+sin(PI*j/8)*(j%2?.07:.14),lado);
    cara(marfil,[tela(.5,.5,lado),punta(i),punta(i+1)]);
  }
  // Dos pantallas de 47 m con colores invertidos y bordes exteriores divergentes.
  // 20 filas, vanos de 4 × 4 paneles y un único pasaje continuo entre los paños.
  const paleta=[0x092351,0x0b398e,0x0958af,0x008fd4,0x22b6df,0x69d5cd,
    0x008f70,0x57b64e,0x94cd20,0xe9e824,0xffd309,0xffa20a,0xff7512,0xff4814,0xf52918,0xd00826];
  const paso=1.28, fila=2.34, minY=.18, limite=3.84;
  const borde=y=>-3.84-5.1*y/46.8;
  const techo=x=>42.1-.55*x;
  const zExterior=y=>4.1-.013*y,zInterior=y=>1.55-.03*y;
  const pintar=(i,j,s)=>{
    let t=.79*j-.62*i-.8+1.65*sin(7.8*i+3.11*j)+1.3*cos(j*34.37-i*1.81);
    if(s<0) t=14.8-t;
    return paleta[max(0,min(15,Math.round(t)))];
  };
  for(const s of [1,-1]) {
    for(let j=0;j<20;j++) {
      const y0=fila*j,y1=y0+fila;
      for(let i=-7;i<3;i++) {
        if(j>=13&&j<17&&i>=-2&&i<2)continue;
        const x0=paso*i,x1=x0+paso;
        let panel=recortar([[x0,y0],[x1,y0],[x1,y1],[x0,y1]],([x,y])=>x-borde(y));
        panel=recortar(panel,([x,y])=>techo(x)-y);
        if(panel.length<3)continue;
        for(const z of [zExterior,zInterior]) {
          const caraPanel=panel.map(([x,y])=>[s*x,y+minY,s*z(y)]);
          cara(pintar(i,j,s),caraPanel,'cristal');
          if(z===zExterior) {
            const arista=(x,y)=>[s*x,y+minY,s*(z(y)+.018)];
            if(x1<=limite&&x1>=borde(y0)&&y0<techo(x1)){
              const fin=min(y1,techo(x1));
              cara(0x3e4b56,[arista(x1-.026,y0),arista(x1,y0),arista(x1,fin),arista(x1-.026,fin)]);
            }
            if(y0<techo(x1)&&x1>borde(y0)){
              const ini=max(x0,borde(y0));
              cara(0x384956,[arista(ini,y0),arista(x1,y0),arista(x1,y0+.023),arista(ini,y0+.023)]);
            }
          }
        }
      }
      for(const lado of [borde,()=>limite]){
        const y=min(y1,techo(lado(y1)));
        if(y<=y0)continue;
        const v=(h,k)=>[s*lado(h),h+minY,s*(zInterior(h)+(zExterior(h)-zInterior(h))*k)];
        for(let k=0;k<2;k++) cara(pintar(lado(y0)/paso+k,j,s),
          [v(y0,k/2),v(y0,(k+1)/2),v(y,(k+1)/2),v(y,k/2)],'cristal');
      }
    }
    const x=-3.84-(5.1/46.8)*(42.1+.55*3.84)/(1-.55*5.1/46.8);
    const remate=(u,z)=>[s*u,techo(u)+minY,s*z(techo(u))];
    cara(metal,[remate(x,zInterior),remate(x,zExterior),remate(limite,zExterior),remate(limite,zInterior)]);
    viga([s*x,46.8,s*1.75],[s*x,47.6,s*1.75],.048,metal);
  }
  const a=paso*2,b=fila*13+minY,c=fila*17+minY;
  for(const s of [-1,1]){
    caja(s*(a+.024),(b+c)/2,0,.054,c-b,7.42,0xe3dbce);
    const p=(h,f)=>[s*a,h,f*(zExterior(h-minY)+.03)];
    for(const f of [1,-1])viga(p(b,f),p(c,f),.10,marfil,.10,'led');
    for (let j=0;j<4;j++) {
      const h=b+j*fila;
      caja(s*(a-.004),h,0,.015,.025,7.33,metal);
    }
  }
  for(const h of [b,c]){
    caja(0,h,0,2*a,.08,zExterior(h-minY)*2+.1,marfil);
    for(const s of [-1,1])caja(0,h,s*(zExterior(h-minY)+.055),2*a,.11,.08,marfil,'led');
  }
}

function aleta({cara,caja,viga,disco}) {
  disco(27,.078,0x58773b,96);
  disco(24.8,.09,0x215895,108);
  for (let j=0;j<18;j++) {
    const a=j*PI/9,b=a+PI/9;
    disco(24.8,.11,j%2===0?0xb73b3b:claro,8,19.9,a+.011,b-.011);
    if (j%2===0) {
      const [x,,z]=radial(a+PI/18,22.7,0);
      for(let k=0;k<5;k++){
        const f=TAU*k/5;
        cara(marfil,[[x+cos(f)*.83,.126,z+sin(f)*.83],[x+cos(f+2.51)*.83,.126,z+sin(f+2.51)*.83],
          [x+cos(f+3.77)*.83,.126,z+sin(f+3.77)*.83]]);
      }
    }
  }
  for(const r of [19.9,17.6,15.3,13.1])disco(r,.108,r===13.1?0xdcd6c9:0xcfc9b5,96,r===13.1?0:r-1.18);
  for(let i=0;i<14;i++) {
    const [x,,z]=radial(TAU*i/14,10.3,.13);
    if(abs(z)<2)continue;
    caja(x,.395,z,.74,.56,.74,0x5c5956);
    caja(x,.69,z,.7,.035,.7,0xffdfab,'led');
  }
  // El vano se estrecha hacia la izquierda con dos curvaturas distintas.
  const izq=h=>-8.05+sin(PI*h/24.5)*.87;
  const der=h=>7.85-15.90*(1-sqrt(max(0,1-(h/24.5)**2)));
  const remate=x=>29.8+.25*x;
  const profundidad=1.39;
  for(let j=0;j<15;j++){
    const h=j*2.2,k=h+2.2;
    const alturas=[h,k];
    if(h<24.5&&k>24.5)alturas.splice(1,0,24.5);
    for(let p=1;p<alturas.length;p++){
      const a=alturas[p-1],b=alturas[p];
      const tramos=a>=24.5?[[-12,-12,12,12]]:[[-12,-12,izq(a),izq(b)],[der(a),der(b),12,12]];
      for(const [x0,x1,u0,u1] of tramos){
        for(let i=-12;i<12;i++){
          let panel=[[i,a],[i+1,a],[i+1,b],[i,b]];
          panel=recortar(panel,([x,y])=>x-x0-(x1-x0)*(y-a)/(b-a));
          panel=recortar(panel,([x,y])=>u0+(u1-u0)*(y-a)/(b-a)-x);
          panel=recortar(panel,([x,y])=>remate(x)-y);
          if(panel.length<3)continue;
          const tono=[0xa0b5c0,0x94abc1,0xabbfd0,0x9cb3cb,0x9cb3cb][(i+24+(j*i+36*j)*7)%5];
          for(const s of [1,-1]){
            const c=s*profundidad;
            cara(tono,panel.map(([x,y])=>[x,y+.12,c]),'espejo');
            const arista=(x,y)=>[x,y+.12,c+s*.018];
            for(let k=0;k<panel.length;k++){
              const [x,y]=panel[k], [u,v]=panel[(k+1)%panel.length];
              if(x===u&&y<v)cara(sombra,[arista(x,y),arista(x+.025,y),arista(u+.025,v),arista(u,v)]);
              if(y===v&&x<u)cara(sombra,[arista(x,y),arista(x,y+.032),arista(u,v+.032),arista(u,v)]);
            }
          }
        }
        for(const [x,u] of [[x0,x1],[u0,u1]]){
          if(a>=remate(x))continue;
          const m=min(b,remate(u));
          cara(0xb9c9d5,[[x,a+.12,-profundidad],[x,a+.12,profundidad],[u,m+.12,profundidad],[u,m+.12,-profundidad]],'espejo');
          if(abs(x)<12)for(const s of [-1,1])viga([x,a+.12,s*1.39],[u,m+.12,s*1.39],.074,s===1?0x79c8ff:0xff5858,.075,'led');
        }
      }
    }
  }
  viga([-12,26.94,0],[12,32.94,0],2.82,metal,.14);
}

function rueda(T,grupo,luces,{caja,viga}) {
  const centro=34.3, n=44;
  caja(0,.46,0,35,.92,19.6,0xaba6a1);
  caja(0,1.12,0,28,.42,15.8,claro);
  for(let lado of [-1,1]){
    for(let s of [-1,1]){
      viga([s*15,.4,lado*8],[0,centro,lado*3.8],1.04,claro,1.4);
      viga([s*8,.4,lado*6],[0,centro,lado*3.8],.54,marfil);
      caja(s*15,1,lado*8,2.55,2.1,2.55,marfil);
      viga([s*15,.4,lado*8.62],[0,centro,lado*4.5],.105,0x8bcdff,.12,'led');
    }
    for(let i=0;i<3;i++)caja(0,1.27-i*.36,lado*(8+i*.54),15,.38,.6,0xd1cbc0);
  }
  viga([0,centro,-5],[0,centro,5],2.4,claro);
  const aro=new T.Group();
  aro.name='Luna del Río';aro.position.y=centro;grupo.add(aro);
  const a=taller(T,aro,luces);
  const p=(i,r,z)=>[cos(TAU*i/n)*r,sin(TAU*i/n)*r,z];
  for(let s of [-1,1]){
    const z=s*1.95;
    for(let i=0;i<n;i++){
      a.viga(p(i,32,z),p(i+1,32,z),.22,claro,.31);
      a.viga(p(i,29,z),p(i+1,29,z),.22,claro,.31);
      a.viga(p(i,29,z),p(i,32,z),.13,claro);
      a.viga(p(i,29,z),p(i+1,32,z),.096,claro);
      a.viga(p(i,32,z+s*.14),p(i+1,32,z+s*.14),.136,0xb6deff,.13,'led');
      if(i%2===0) {
        a.viga(p(i,1,z),p(i,29,z),.226,claro);
        a.viga(p(i,1,z),p(i,29,z+s*.18),.093,0xffdfb4,.108,'led');
        for(const k of [-1,1])a.viga(p(i,14,z),p(i+k,29,z),.089,claro);
      }
      if(s===1)a.viga(p(i,31,-1.95),p(i,31,1.95),.21,claro);
    }
    a.caja(0,0,z,2.9,2.9,1,claro);
  }
  a.finalizar();
  // Una sola instancia por cabina conserva la vertical mientras gira la rueda.
  const prototipo=new T.Group(),b=taller(T,prototipo,luces);
  b.caja(0,.74,0,.21,1.48,.21,metal);
  b.caja(0,-.68,0,2.88,1.87,2.35,0x244862);
  b.caja(0,-1.55,0,2.94,.42,2.47,claro);
  b.caja(0,.25,0,2.95,.24,2.47,marfil);
  for(let s of [-1,1]) {
    for(let u of [-1,1]) b.caja(s*1.4,-.68,u*1.175,.105,1.84,.095,claro);
    b.caja(0,-.68,s*1.175,.09,1.84,.095,metal);
    b.caja(0,-.19,s*1.18,2.83,.22,.035,0x47708d);
  }
  b.finalizar();
  const m=prototipo.children[0];
  const cabinas=new T.InstancedMesh(m.geometry,m.material,n);
  cabinas.name='Cabinas';cabinas.castShadow=true;cabinas.receiveShadow=true;
  cabinas.instanceMatrix.setUsage(T.DynamicDrawUsage);
  cabinas.boundingSphere=new T.Sphere(new T.Vector3(0,centro,0),35);
  grupo.add(cabinas);
  const matriz=new T.Matrix4();
  grupo.userData.actualizar=seg=>{
    const ang=seg*TAU/162;
    aro.rotation.z=ang;
    for(let j=0;j<n;j++) {
      const t=ang+j*TAU/n;
      cabinas.setMatrixAt(j,matriz.makeTranslation(31*cos(t),centro+31*sin(t),0));
    }
    cabinas.instanceMatrix.needsUpdate=true;
  };
  grupo.userData.actualizar(0);
}

function catedral({caja,cara,viga}) {
  const piedra=0xdbcdb2,arenisca=0xe9e0cb;
  // Planta acampanada. El cuerpo central remata en una cresta de 38 metros.
  const ancho=t=>17.4+13.9*t**1.8;
  const z=t=>-47+85*t;
  const alto=t=>21.5+10.4*t;
  const vert=(t,s,y)=>[s*ancho(t),y,z(t)];
  for(let i=0;i<15;i++) {
    const a=i/15,b=(i+1)/15;
    for(const s of [-1,1]) {
      cara(arenisca,[vert(a,s,.1),vert(b,s,.1),vert(b,s,alto(b)),vert(a,s,alto(a))]);
      cara(0xb4aea2,[vert(a,s,alto(a)),vert(b,s,alto(b)),vert(b,0,alto(b)+6.1),vert(a,0,alto(a)+6.1)]);
      viga(vert(a,s,alto(a)),vert(a,0,alto(a)+6.1),.25,claro);
      const h=alto(a)-2;
      viga(vert(a,s,0),vert(a,s,alto(a)),.76,piedra,1.12);
      for(let j=1;j<=3;j++) {
        const t=a+j/60;
        viga(vert(t,s,6.2),vert(t,s,h),.24,0x31545e,1.03,'cristal');
        viga(vert(t,s*1.01,6.1),vert(t,s*1.01,h),.54,marfil,.21);
      }
    }
  }
  for (const t of [0,1]) {
    const h=alto(t);
    cara(arenisca,[vert(t,-1,0),vert(t,1,0),vert(t,1,h),vert(t,-1,h)]);
    cara(0x344453,[vert(t,-1,h),vert(t,1,h),vert(t,0,h+6.1)]);
    for(const s of [-1,1]) {
      viga(vert(t,s,h),vert(t,0,h+6.1),.44,claro);
      const n=t===1?12:7;
      for(let i=0;i<n;i++) {
        const a=vert(t,i*s/n,h),b=vert(t,(i+1)*s/n,h);
        const c=vert(t,(i+1)*s/n,h+6.1*(1-(i+1)/n));
        viga(a,c,.085,metal);if(i<n-1)viga(c,b,.085,metal);
      }
    }
  }
  // Los siete vitrales facetados se elevan sobre el pórtico curvo.
  const frente=x=>40.95-.00286*x*x;
  const punto=(x,y,extra=0)=>[x,y,frente(x)+extra];
  for(let i=-4;i<4;i++){
    const a=i*7.86,b=(i+1)*7.86;
    cara(arenisca,[punto(a,6),punto(b,6),punto(b,31.95),punto(a,31.95)]);
    viga(punto(a,6.17,1.9),punto(b,6.17,1.9),4.2,piedra,.74);
    viga(punto(a,6.51,4),punto(b,6.51,4),.2,marfil,.26);
    viga(punto(a,31.99),punto(b,31.99),.48,piedra,.29);
    caja(a,3.35,frente(a)+2.61,.5,5.64,.53,marfil);
    caja(a,31.97,frente(a)+.4,.53,.18,.58,0xffcc7c,'led');
  }
  caja(31.44,3.35,frente(31.44)+2.61,.5,5.64,.53,marfil);
  for(let i=-3;i<=3;i++) {
    const x=i*7.08,h=24.2-.21*abs(i)**1.65;
    const A=punto(x-3.54,h-.4,.46),B=punto(x,h+1.72,1.93),C=punto(x+3.54,h-.4,.46),D=punto(x,8.37,.5);
    for(const [l,r] of [[A,B],[B,C]]) {
      cara(0x234755,[l,r,D],'cristal');
      viga(l,r,.16,marfil);viga(l,D,.105,marfil);viga(D,r,.11,marfil);
      for(let j=1;j<7;j++) {
        const t=j/7;
        viga(mezclar(l,r,t),mezclar(D,r,t),.043,0xb9bcae);
        viga(mezclar(r,l,t),mezclar(D,l,t),.043,0xb9bcae);
      }
    }
    const P=punto(x-3.54,6.34,1.36),Q=punto(x+3.54,6.34,1.36);
    cara(marfil,[A,D,P]);cara(0xf6edd7,[P,D,Q]);cara(marfil,[D,C,Q]);
    caja(x,3.56,38.18,5.8,4.42,.25,0x50423a);
    for(let j=-2;j<=2;j++)caja(x+.97*j,3.56,38.35,.065,4.42,.076,0xab844d);
  }
  for(let i=0;i<9;i++)caja(0,.08+(9-i)*.072,44+i*.61,67.4,(9-i)*.144,.64,piedra);
  caja(0,.71,40.8,66,1.39,5.8,0xc8bba5);
  caja(0,10.5,-47.72,35.5,21.1,2.4,arenisca);
}

function estadio({cara,viga,caja,disco}) {
  // Tribunas y cubierta ovalada con cerchas exteriores. Graderías bicolor.
  const rojo=0xc63440,azul=0x3963a4,acero=0x9eabb5;
  const p=(i,r,h)=>radial(i*TAU/72,r,h,r+20);
  function banda(i,r0,h0,r1,h1,color,tipo) {
    cara(color,[p(i,r0,h0),p(i+1,r0,h0),p(i+1,r1,h1),p(i,r1,h1)],tipo);
  }
  for(let i=0;i<72;i++){
    banda(i,0,.081,102,.081,0xb6b1a5);
    banda(i,0,.109,45,.109,0x519155);
    banda(i,45,.116,56,.116,0x528bad);
    for(let j=0;j<5;j++)banda(i,45+j*2,.124,45.1+j*2,.124,0xd4dae1);
    banda(i,56,.1,56,2.36,0x849197);
    const grada=i%2===0?0x275398:azul;
    banda(i,56,2.36,72,11.6,grada);banda(i,72,11.6,72,16.4,sombra);
    banda(i,72,16.4,73,16.4,claro);
    const patron=Math.floor(i/3)%2?rojo:claro;
    banda(i,73,16.4,93,29.8,patron);
    for(let j=1;j<7;j++){
      const t=j/7;
      banda(i,56+16*t,2.38+9.24*t,56.28+16*t,2.58+9.24*t,0x3d6ebb);
      banda(i,73+20*t,16.45+13.4*t,73.3+20*t,16.64+13.4*t,patron===rojo?0xad2334:0xbfbfc1);
    }
    if(i%3===0) {
      viga(p(i,56,2.49),p(i,72,11.73),1.28,claro,.2);
      viga(p(i,73,16.53),p(i,93,29.93),1.19,claro,.2);
    }
    banda(i,93,29.8,95,30.2,claro);banda(i,95,30.2,95,3.1,sombra);
    banda(i,95,3.1,79,.08,0x65707b);
    for(let j=1;j<=3;j++) {
      banda(i,96,7.8*j,96,7.8*j+.91,0xd6d8ce);
      banda(i,95,7.8*j,96,7.8*j,0x9ba6a7);
    }
    banda(i,97,31,75,34.1,i%3===0?0xe6e4dc:0xd0d4d5);
    banda(i,75,34.1,75,33.59,marfil,'led');
    viga(p(i,102,.12),p(i,96,34),1.12,claro,1.42);
    viga(p(i,96,34),p(i,75,34.4),.41,acero);
    viga(p(i,96,34),p(i,87,32.8),.38,acero);
    viga(p(i,96,34),p(i+1,96,34),.41,acero);
    if(i%4===0)viga(p(i,102,.12),p(i+1,97,23.5),.58,metal);
  }
  // Césped, áreas y arcos.
  for(let j=0;j<14;j++)caja(0,.118,(j-6.5)*7.5,68,.035,7.5,j%2?0x5c9f54:0x519451);
  caja(0,.154,0,68,.02,.21,marfil);disco(9.15,.172,marfil,48,8.95);
  for(let s of [-1,1]) {
    caja(s*34,.157,0,.22,.025,105,marfil);caja(0,.155,s*52.5,68,.025,.21,marfil);
    for(const [w,d] of [[40.32,16.5],[18.32,5.5]]) {
      for(let k of [-1,1])caja(k*w/2,.16,s*(52.5-d/2),.19,.02,d,marfil);
      caja(0,.16,s*(52.5-d),w,.02,.19,marfil);
    }
    for(let k of [-1,1])caja(k*3.66,1.36,s*52.5,.18,2.44,.18,claro);
    caja(0,2.58,s*52.5,7.5,.16,.17,claro);
    caja(0,27,s*109.3,17,7.9,.78,0x23394b);
    for(let k of [-1,1]){
      const x=62*k,z=94*s;
      for(let j=0;j<5;j++) {
        caja(x,1+j*4,z,22,.97,20,metal);
        caja(x,2.32+j*4,z,16,3.76,16,j%2?rojo:azul);
        caja(x,3.89+j*4,z,16.3,.88,16.3,claro);
      }
    }
  }
}

function aduana({caja,viga,cara}) {
  const ocre=0xf2ae35,mostaza=0xe79a24,caoba=0x392e2a;
  caja(0,7,0,81.2,14,21.8,ocre);
  caja(0,14.2,0,82,.66,22.6,marfil);
  caja(0,14.57,0,80,.18,20.6,metal);
  caja(0,14.83,0,67,.25,3.4,0xb6c5cb);
  for(let lado of [-1,1]){
    const z=lado*10.94;
    for(const h of [.42,6.68,7.1,12.69,13.74])caja(0,h,z,81.5,.27,.52,marfil);
    for(let i=-7;i<=7;i++) {
      const x=i*5.29;
      for(const j of [0,1]) {
        const y=3.51+j*6.21;
        caja(x,y,z,2.67,4.48,.24,marfil);
        caja(x,y,z+lado*.15,2.31,4.22,.19,caoba);
        caja(x,y+.28,z+lado*.27,1.98,3.49,.08,0x2b4351,'cristal');
        caja(x,y,z+lado*.36,.13,4.14,.12,caoba);
        caja(x,y+1.08,z+lado*.36,2.24,.12,.12,caoba);
        caja(x,y-2.22,z+lado*.28,2.95,.23,.59,marfil);
        caja(x,y+2.24,z+lado*.29,2.93,.19,.64,claro);
        if(j===1)caja(x,y+1.77,z+lado*.53,2.53,.21,1.1,0x4d443b);
      }
      if(abs(i)<2) {
        caja(x,3.1,z+lado*.5,2.85,5.08,.35,caoba);
        caja(x,3.2,z+lado*.7,.09,4.96,.06,0xb08548);
      }
    }
    for(let i=-8;i<8;i++){
      const x=(i+.5)*5.29;
      const fondo=lado===-1||abs(x)<9?13.32:11.36;
      const alto=abs(x)<9?12.65:lado===-1?6.45:12.1;
      caja(x,alto/2,lado*fondo,.82,alto,.86,mostaza);
      for(const h of [.61,alto-.23])caja(x,h,lado*fondo,1.14,.48,1.12,marfil);
      if(lado===-1&&i<7){
        for(let j=0;j<8;j++){
          const punto=t=>[x+.4+4.49*t,5.1+1.15*sin(t*PI),-13.32];
          const a=punto(j/8),b=punto((j+1)/8);
          cara(ocre,[a,b,[b[0],6.7,-13.32],[a[0],6.7,-13.32]]);
          viga(a,b,.27,marfil,.23);
        }
      }
    }
    if(lado===-1)caja(0,6.71,-12.2,81.4,.42,3.16,marfil);
    const f=13.74*lado;
    cara(ocre,[[-9,13.48,f],[9,13.48,f],[0,17.59,f]]);
    caja(0,13.67,lado*12.29,18.9,.61,3.1,marfil);
    for(let s of [-1,1])viga([s*9.4,13.74,f],[0,17.64,f],.52,marfil,.52);
  }
}

function puente({caja,viga}) {
  // Tramo central, 380 m de luz y dos pilonos de 80 m sobre el tablero.
  caja(0,-.5025,0,1000,1.135,38.1,0x646b73);
  caja(0,.45,0,1000,.88,4.15,0x999d98);
  for(let s of [-1,1]) {
    caja(0,.19,s*16.44,1000,.25,5.12,0xb7b5aa);
    caja(0,.345,s*15.38,1000,.074,2.52,0x669e96);
    caja(0,.59,s*13.95,1000,1.06,.51,0xd0ccc1);
    caja(0,1.32,s*18.8,1000,.13,.16,claro);
    caja(0,.76,s*18.8,1000,.084,.11,metal);
    for(let i=-49;i<=49;i++) {
      caja(10*i,.84,s*18.8,.121,1.15,.142,metal);
      for(const d of [6,9.76])caja(10*i,.092,s*d,4.86,.024,.14,marfil);
    }
    for(const d of [2.6,13.22])caja(0,.095,s*d,1000,.022,.17,d<4?0xf9cb4b:claro);
    for(let i=-12;i<=12;i++) {
      const x=i*40;
      viga([x,.2,s*14],[x,9.8,s*13.4],.17,metal);
      viga([x,9.8,s*13.4],[x,10.72,s*11.72],.15,metal);
      caja(x,10.73,s*11.32,.51,.14,1.22,marfil,'led');
    }
    const x=190*s;
    caja(x,40,0,6.2,80,4.29,0xbab5a9);
    for(const k of [-1,1]) {
      caja(x,43,2.18*k,1.14,66,.12,0x727575);
      caja(x+2.94*k,40,0,.54,80,4.86,0xb2a99a);
      for(let j=0;j<19;j++){
        const anclaje=x+k*(34+8.42*j);
        const alto=30+2.59*j;
        viga([x+3*k,alto,0],[anclaje,.81,0],.28,claro);
        caja(anclaje,1.26,0,1.35,1.46,1.25,metal);
      }
      caja(x+3.19*k,79.12,0,.29,.4,.6,0xff713f,'led');
    }
  }
}

export function crearHito(T,id) {
  const grupo=new T.Group(), luces=[];
  grupo.name=id;
  const piezas=taller(T,grupo,luces);
  if(id==='rueda')rueda(T,grupo,luces,piezas);
  else {
    const armar={ventana,aleta,catedral,estadio,aduana,puente}[id];
    if(!armar) throw new RangeError('Hito desconocido: '+id);
    armar(piezas);
  }
  piezas.finalizar();
  grupo.userData.iluminar=noche=>{
    for(let i=0;i<luces.length;i++){
      const entrada=luces[i];
      entrada[0].emissiveIntensity=(entrada[1]>2 ? .45 : .055)+noche*entrada[1];
    }
  };
  return grupo;
}

