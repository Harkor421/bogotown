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
    const armar={zoo,ventana,aleta,catedral,estadio,aduana,puente,romelio,abajo,'san-nicolas':sanNicolas,estacion}[id];
    if(!armar) throw new RangeError('Hito desconocido: '+id);
    armar(piezas);
  }
  piezas.finalizar();
  const volumen={
    zoo:[4.9,3.5,5.9],romelio:[56.2,63.2,12.7],abajo:[16.45,11.12,19.6],
    'san-nicolas':[13.1,30.55,14.5],estacion:[7.72,57.76,5.6]
  }[id];
  if(volumen)grupo.userData.bloqueo=(x,z,r=0,y=0)=>{
    const dx=x-grupo.position.x,dz=z-grupo.position.z;
    if(abs(dx)>90+r||abs(dz)>90+r)return false;
    const c=cos(grupo.rotation.y),s=sin(grupo.rotation.y);
    const u=abs(dx*c-dz*s),v=dx*s+dz*c;
    if(id==='san-nicolas'&&y>=14.5)
      return y<35&&(abs(u-9.62)<2.85+r&&abs(v-26.92)<3.17+r||u<3+r&&abs(v+19)<3+r&&y<23);
    if(id==='romelio'){
      // La cabecera sur es más angosta. La Calle 72 pasa junto a esa esquina.
      const lateral=u<volumen[0]+r&&abs(v)<53+r&&y<volumen[2];
      const norte=u<34+r&&v< -53+r&&v> -76-r&&y<16;
      const sur=u<43+r&&v>53-r&&v<60+r&&y<12.9;
      return lateral||norte||sur;
    }
    if(id==='estacion'&&y<4.4)return u<6.41+r&&abs(v)<53+r;
    return y<volumen[2]&&u<volumen[0]+r&&abs(v)<volumen[1]+r;
  };
  grupo.userData.iluminar=noche=>{
    for(let i=0;i<luces.length;i++){
      const entrada=luces[i];
      entrada[0].emissiveIntensity=(entrada[1]>2 ? .45 : .055)+noche*entrada[1];
    }
  };
  return grupo;
}


// Rótulos de los accesos, trazados con el mismo material emisivo que las luminarias.
function rotulo(cara,texto,x,y,z,ancho,color=marfil) {
  const glifos={A:'25755',B:'65656',C:'34443',D:'65556',E:'74647',F:'74644',
    G:'34553',H:'55755',I:'72227',J:'71152',L:'44447',M:'57755',N:'57555',
    O:'25552',P:'65644',Q:'25573',R:'65655',S:'34216',T:'72222',U:'55552',
    V:'55552',Y:'55222',Z:'71247',0:'75557',1:'26227',2:'71747',3:'71717',4:'55711'};
  const d=ancho/(4*texto.length-1);
  Array.from(texto).forEach((letra,i)=>{
    const filas=glifos[letra];if(!filas)return;
    for(let j=0;j<5;j++)for(let k=0;k<3;k++){
      if(!(Number(filas[j])&(4>>k)))continue;
      const u=x-ancho/2+(4*i+k)*d,v=y+(1.5-j)*d;
      cara(color,[[u,v,z],[u+d,v,z],[u+d,v+d,z],[u,v+d,z]],'led');
    }
  });
}

// Museo del Carnaval. La profundidad ondulante de cada aleta produce el
// cambio de color al caminar desde la esquina de la avenida hacia la entrada.
function abajo({caja,cara,viga}) {
  // Carrera 54, desde la esquina de 49B hasta la casona de la calle 50.
  // La huella conjunta conserva el frente del museo y la Casa del Carnaval.
  const piedra=0xded2bc,carbon=0x24242b,marco=0x303236,ocre=0xe2a332;
  const colores=[0xce1927,0xff561f,0xffba00,0x1863bc,0x0ba05e,0x092e79,0x2f5fab,0xfd3925];
  const cx=-6.14,fin=3.78;
  const redondo=(x,y,z,w,h,r,c,tipo,n=18)=>{
    const p=[];
    for(let i=0;i<n;i++)p.push([x+w*cos(i*TAU/n),y+h*sin(i*TAU/n),z+r*sin(i*TAU/n)]);
    cara(c,p,tipo);
  };
  const columna=(x,z)=>{
    for(let j=0;j<18;j++){
      const p=(i,y)=>[x+.39*cos(i*TAU/18),y,z+.39*sin(i*TAU/18)];
      cara(j%5===1?0xd3c6ad:piedra,[p(j,.64),p(j,4.54),p(j+1,4.54),p(j+1,.64)]);
    }
  };
  for(let i=0;i<5;i++)caja(cx,.077+.142*i,.06,21.74-.49*i,.16,24.68-.61*i,claro);
  caja(cx,8.93,-5.55,19.79,17.28,10.8,claro);
  caja(cx,10.92,4.67,19.72,12.76,10.22,carbon);
  caja(cx,2.51,2.12,17.33,3.81,8.62,0x56646b,'espejo');
  caja(cx,4.63,.04,19.94,.33,21.6,carbon);
  caja(cx,17.5,-.18,19.91,.26,21.37,marfil);
  caja(3.82,8.83,-.4,.41,17.6,21.17,claro);
  caja(-15.94,9.18,-4.13,.4,17.83,5.88,claro);
  caja(-16.19,9.03,-4.13,.14,16.86,5.04,0x92adbe,'espejo');
  for(let i=0;i<8;i++)caja(-16.32,1.12+2.17*i,-4.13,.12,.089,5.04,marco);
  for(const x of [-14.52,-5.49,2.33])columna(x,9.36);
  columna(-14.52,1.17);
  for(let i=0;i<12;i++){
    const x=-15.45+1.72*i;
    caja(x,4.38,4.77,.13,.19,12.03,marco);
    caja(x,2.57,6.48,.065,3.77,.14,marco);
    if(i%2===0)caja(x+.62,4.19,8.14,1.31,.067,.17,0xffedc6,'led');
  }
  for(let k=0;k<5;k++)caja(cx,4.39,10.47-2.56*k,19.74,.18,.11,marco);
  caja(cx,4.16,7.14,19.11,.079,.09,0xab2223);
  caja(cx,3.48,6.56,17.38,.096,.09,carbon);
  for(let i=0;i<36;i++)caja(-14.6+i*.48,3.91,6.58,.438,.73,.045,colores[i%8],'espejo');
  for(let i=0;i<3;i++)caja(-3.56+1.36*i,2.16,6.65,.07,2.78,.15,metal);
  for(const s of [-1,1])caja(-2.2+s*.11,1.95,6.78,.046,.96,.068,claro);
  // Módulos de policarbonato. Las dos caras del pliegue toman colores
  // distintos y dejan ver la siguiente lama al cambiar el punto de vista.
  function celosia(n,lado){
    const ancho=lado?11.76:19.98,paso=ancho/n;
    for(let i=0;i<n;i++){
      const color=colores[(i*3+(lado?2:0))%8],otro=colores[(i*3+3)%8];
      const p=(j,l)=>{
        const f=j/40,onda=sin(f*PI*8)*(i%2?1:-1);
        const u=paso*(i+(l?(l+1)/2:.48+.43*onda));
        const d=l?0:.9+.23*onda,y=4.78+12.8*f;
        return lado?[-16.02-d,y,10.06-u]:[u-16.04,y,10.08+d];
      };
      for(let j=0;j<40;j++){
        const A=p(j,0),B=p(j+1,0);
        cara(color,[p(j,-1),A,B,p(j+1,-1)],'cristal');
        cara(otro,[A,p(j,1),p(j+1,1),B],'cristal');
      }
    }
  }
  celosia(39,false);celosia(23,true);
  // Terraza superior abierta. Se distingue el cielo entre los perfiles.
  for(const x of [-14,-6.2,2])for(const z of [-8,0,7.12])caja(x,18.51,z,.115,2.22,.115,carbon);
  for(const z of [-8,0,7.12])caja(cx,19.47,z,18.93,.16,.16,carbon);
  for(let i=0;i<52;i++)caja(-15.48+i*.365,19.62,-.35,.148,.16,17.72,0x674538);
  for(let i=0;i<13;i++)caja(-15.25+i*1.51,18.12,8.27,.047,1.04,.09,metal);
  caja(cx,18.66,8.28,18.42,.07,.081,metal);
  // Distintivo vertical de la medianera, con las letras bajo las ondas.
  for(let i=0;i<8;i++)for(let j=0;j<14;j++){
    const p=(t,w)=>[4.14,13.48+t*.213,8.87-i*.49-.077*sin(t*.92)-w];
    cara(colores[i],[p(j,0),p(j,.36),p(j+1,.36),p(j+1,0)],'cristal');
  }
  const lateral=(c,p)=>cara(c,p.map(([x,y,z])=>[z,y,6.96-x]));
  rotulo(lateral,'MUSEO DEL',0,13,4.15,4.02,carbon);
  rotulo(lateral,'CARNAVAL',0,12.26,4.15,4.02,carbon);
  rotulo(lateral,'DE BARRANQUILLA',0,11.72,4.15,4.05,carbon);
  // Carroza de exposición, inspirada en la foto de la entrada. La corona,
  // las flores y los dos tambores se dibujan en planos de relieve separados.
  const x=-10.04;
  caja(x,1.1,7.24,4.12,.71,1.15,carbon);
  redondo(x,2.52,7.87,1.2,1.64,0,0xc93825);
  redondo(x,2.73,7.89,.782,.858,0,0xf2b597);
  redondo(x,2.36,7.94,.232,.148,0,0xd52736);
  for(const s of [-1,1]){
    redondo(x+s*.312,2.89,7.93,.223,.134,0,marfil);
    redondo(x+s*.312,2.89,7.95,.102,.113,0,0x175573);
    viga([x+s*.09,3.09,7.94],[x+s*.61,3.18,7.94],.048,0x2c9abe);
    const u=x+s*1.46;
    cara(0xd34926,[[u-.42,1.49,7.83],[u+.42,1.49,7.83],[u+.56,2.49,7.83],[u-.56,2.49,7.83]]);
    for(let j=0;j<7;j++)viga([u-.49+j*.154,2.41,7.94],[u-.39+j*.128,1.5,7.94],.033,marfil);
    caja(u,2.46,7.9,1.31,.12,.27,0xffda65);
    for(let j=0;j<6;j++)redondo(u+.28*cos(j*PI/3),1.39+.28*sin(j*PI/3),8.01,.205,.181,0,0xff6e51);
    redondo(u,1.39,8.07,.13,.13,0,0xffb31a);
  }
  for(let i=0;i<5;i++)cara(0xf1bc40,[[x-.85+i*.34,3.39,8],[x-.51+i*.34,3.39,8],[x-.68+i*.34,3.89+.25*cos((i-2)*1.1),8]]);
  caja(-6.58,1.7,7.26,1.03,1.97,.24,0xde2a39);
  caja(-6.58,2.29,7.39,.92,.47,.031,0x275583);
  for(let j=0;j<6;j++)caja(-6.58,1.95-.131*j,7.394,.75-.12*(j%2),.032,.023,marfil);
  // Casa del Carnaval. Rejas de hierro, zócalo ocre y cubierta de tejas.
  const arcilla=0xa46045;
  caja(10.16,3.03,-.46,12.28,6.06,21.26,ocre);
  caja(10.16,.74,-.46,12.42,1.48,21.39,0xb2752b);
  caja(10.16,5.82,-.46,12.51,.54,21.5,marfil);
  caja(10.16,6.16,-.46,12.73,.18,21.64,0x734934);
  for(const x of [4.16,16.18])caja(x,3.68,10.23,.31,4.58,.21,marfil);
  const A=[3.89,6.22,10.41],B=[16.57,6.22,10.41],D=[3.89,6.22,-11.41],E=[16.57,6.22,-11.41],
    G=[10.18,7.99,4.29],J=[10.18,7.99,-5.32];
  cara(arcilla,[A,B,G]);cara(arcilla,[A,G,J,D]);cara(arcilla,[B,E,J,G]);cara(arcilla,[D,J,E]);
  for(let i=0;i<16;i++){
    const t=i/16;
    viga(mezclar(A,G,t),mezclar(B,G,t),.089,0x8e4932);
    viga(mezclar(B,G,t),mezclar(E,J,t),.089,0x905036);
  }
  const reja=(u,lado,puerta=false)=>{
    const w=puerta?1.84:1.05,h=puerta?3.68:2.63,y=puerta?1.84:3.52;
    const f=(x,y,d,w,h,l,c,t)=>lado?caja(16.32+d,y,-u-x,l,h,w,c,t):caja(u+x,y,10.19+d,w,h,l,c,t);
    f(0,y,.054,w+.36,h+.39,.16,marfil);
    f(0,y,.163,w,h,.086,0x272a21,'espejo');
    f(0,y+h/2+.22,.19,w+.55,.14,.38,marfil);
    f(0,y-h/2-.081,.183,w+.43,.14,.37,marfil);
    for(let i=-3;i<=3;i++)f(w*i/7,y,.282,.037,h+.04,.053,0x75562a);
    for(let i=-1;i<=1;i++)f(0,y+i*h*.425,.284,w,.059,.071,0xa57b40);
  };
  reja(5.75,false,true);
  for(const x of [8.38,10.49,12.56,14.61])reja(x,false);
  for(let j=0;j<7;j++)reja(-6.96+j*2.71,true);
  for(const u of [-7.97,-2.19,3.64,8.79]){
    caja(16.52,4.74,u,.26,.13,.17,carbon);
    caja(16.72,4.54,u,.196,.37,.19,0xffd999,'led');
    caja(16.72,4.76,u,.27,.09,.27,carbon);
  }
  // Mural geométrico de máscaras en el paño de la esquina.
  caja(16.35,3.67,9.15,.17,3.74,1.88,claro);
  caja(16.46,3.67,9.15,.1,3.31,1.58,0x488dbc);
  for(let i=0;i<6;i++){
    const p=(u,v)=>[16.55+i*.01,2.61+v+(i>>1)*.87,9.15+(i%2?-.37:.37)+u];
    cara(colores[(i+1)%8],[p(-.31,.26),p(.31,.26),p(.23,-.15),p(.081,-.46),p(-.086,-.46),p(-.23,-.15)]);
    for(const s of [-1,1])cara(marfil,[p(s*.261,.097),p(s*.053,.077),p(s*.135,-.052)].map(([x,y,z])=>[x+.012,y,z]));
  }
  for(let i=0;i<13;i++){
    const u=4.54+i*.194;
    cara(colores[(i+3)%8],[[u,4.28,10.32],[u+.193,4.28,10.32],[u+.323,5.36,10.32],[u+.13,5.36,10.32]]);
  }
  for(const x of [-13.71,-11.93,-2.26,.04]){
    caja(x,.084,13.37,1.93,.17,1.53,0x678044);
    const p=(a,r,y)=>[x+r*cos(a),y,13.37+r*sin(a)];
    viga(p(0,0,.15),p(0,0,1.43),.115,0x816146);
    for(let i=0;i<11;i++){
      const a=i*2.4;
      for(let j=0;j<4;j++){
        const q=(t,k)=>p(a+k*.16,t*1.03,1.44+t*1.55-t*t*(1.65+.48*sin(i)));
        cara(i%2?0x7e9d41:0x55833a,[q(j/4,-1),q(j/4,1),q((j+1)/4,1),q((j+1)/4,-1)]);
      }
    }
  }
}


// Intercambiador Joe Arroyo. La cubierta vuela sobre los andenes laterales,
// con acceso peatonal por el extremo sur y pórticos azules en A.
function estacion({caja,cara,viga}) {
  const azul=0x222365,amarillo=0xffd82d,vidrio=0x294456,acero=0x788593;
  caja(0,.51,-1,15.82,1.02,109,0xa7a8a4);
  caja(0,1.037,-1,15.88,.08,109,claro);
  for(let i=0;i<7;i++)caja(0,(7-i)*.073,53.76+i*.56,15.48,(7-i)*.146,.61,claro);
  for(const s of [-1,1]){
    caja(s*7.71,1.096,-1,.19,.05,108.6,amarillo);
    caja(s*4.84,2.44,-2,.13,2.75,96,vidrio,'cristal');
    caja(s*4.93,3.93,-2,.25,.47,96,azul);
    caja(s*4.93,4.22,-2,.27,.16,96,amarillo);
    caja(s*8.47,4.96,0,.23,.35,116.24,amarillo);
    for(let i=-8;i<8;i++) {
      const z=6*i+1.13;
      caja(s*4.96,2.61,z,.16,3.16,.16,acero);
      caja(s*5.01,2.64,z-1.54,.17,2.86,2.86,0x477082,'cristal');
      caja(s*5.14,2.64,z-1.54,.15,2.86,.1,acero);
      caja(s*5.09,2.24,z-2.95,.1,.13,5.86,amarillo);
      caja(s*6.38,4.53,z,.16,.09,2.38,marfil,'led');
    }
    for(let i=-9;i<=9;i++){
      const z=6.03*i;
      viga([s*2.14,.96,z],[0,5.98,z],.26,azul,.38);
      viga([0,5.73,z],[s*8.52,4.89,z],.15,acero,.29);
      viga([s*.48,4.43,z],[s*8.41,4.77,z],.11,acero,.14);
      if(i%2===0)viga([s*2.12,4.44,z],[s*5.19,5.16,z],.09,acero);
    }
    for(let j=0;j<64;j++){
      const z=-58.16+j*1.8175;
      cara(j%2?0xd1d4db:0xeeeae1,[[0,5.89,z],[s*8.5,5.09,z],[s*8.5,5.09,z+1.82],[0,5.89,z+1.82]]);
    }
    for(const f of [-1,1]){
      const z=58.11*f;
      viga([0,5.81,z],[s*8.55,5.02,z],.14,amarillo,.35);
      viga([s*3.4,.2,z*.964],[0,6.49,z*.964],.54,azul,.82);
      caja(s*5.61,2.2,49*f,2.05,3.46,5.6,amarillo);
      caja(s*5.61,2.7,51.85*f,1.78,1.47,.11,vidrio,'cristal');
      caja(s*4.2,1.62,52.66*f,.22,1.25,.47,acero);
      caja(s*3.51,1.67,52.66*f,1.19,.12,.12,amarillo);
    }
  }
  caja(0,3.85,53.33,8.84,1.1,.24,azul);
  rotulo(cara,'JOE ARROYO',0,3.85,53.47,6.35);
  const x=5.15;
  caja(x,4.53,56.67,4.21,8.42,.62,azul);
  caja(x,3.83,57.01,3.36,6.39,.09,amarillo);
  rotulo(cara,'TRANSMETRO',x,8.12,57.02,3.67);
  rotulo(cara,'JOE ARROYO',x,7.48,57.02,3.31,amarillo);
  for(let i=0;i<4;i++) {
    const u=x-1.21+.8*i,c=[0x00aead,0xe63560,0x1f4e95,0x19965a][i];
    caja(u,3.78,57.08,.61,5.98,.05,c,'cristal');
    for(let j=0;j<6;j++)caja(u,1.42+.91*j,57.13,.37,.37,.035,j%2?amarillo:claro);
  }
}

// Romelio Martínez, planta abierta al sur y tribuna cubierta al norte.
function romelio({caja,cara,viga,disco}) {
  const cemento=0xc7c5bf,burdeos=0xa04242,azul=0x294772,pizarra=0x192b34;
  caja(0,.04,-10.5,115,.08,127,cemento);
  caja(0,.04,56.75,89,.08,7.5,cemento);
  caja(0,.085,0,78,.08,118,0x498440);
  for(let j=-7;j<7;j++)caja(0,.133,(j+.5)*7.5,68,.025,7.5,j%2?0x62974c:0x548841);
  caja(0,.16,0,68,.02,.18,marfil);disco(9.15,.177,marfil,52,8.97);
  for(const lado of [-1,1]){
    caja(0,.165,lado*52.5,68,.025,.2,marfil);
    caja(lado*34,.165,0,.2,.025,105,marfil);
    for(const [w,d] of [[40.32,16.5],[18.32,5.5]]){
      for(const s of [-1,1])caja(s*w/2,.163,lado*(52.5-d/2),.18,.02,d,marfil);
      caja(0,.163,lado*(52.5-d),w,.02,.18,marfil);
    }
    caja(0,2.6,lado*52.5,7.5,.16,.16,marfil);
    for(const s of [-1,1]){
      caja(s*3.66,1.38,lado*52.5,.16,2.44,.16,claro);
      viga([s*3.66,2.52,lado*52.5],[s*3.66,.19,lado*54.25],.065,claro);
    }
    for(let k=-4;k<=4;k++)viga([k*.86,2.55,lado*52.5],[k*.86,.2,lado*54.25],.022,claro);
    for(let k=0;k<18;k++) {
      const x=lado*(40.3+.91*k),y=1.46+.54*k;
      caja(x,y,0,.93,.6,106,cemento);
      for(let j=-3;j<3;j++){
        const c=lado>0?((j+k)%3?0xe8d7d7:burdeos):((j+k)%4?0x426298:marfil);
        caja(x,y+.41,(j+.5)*17.62,.75,.24,15.92,c);
      }
    }
    caja(lado*56.54,5.54,0,.57,11.08,106,lado>0?0xbab8b0:sombra);
    caja(lado*56.91,10.96,0,.76,.58,107,marfil);
    for(let i=-6;i<=6;i++){
      const z=8.73*i;
      caja(lado*56.28,5.24,z,1.09,10.34,.43,claro);
      viga([lado*56.66,1.12,z],[lado*40.49,1.12,z],.49,metal);
      if(i%2===0)caja(lado*57.14,4.09,z,.27,.18,3.37,0xffd49b,'led');
    }
    for(const s of [-1,1]) {
      const x=lado*42.6,z=55.82*s;
      caja(x,17.19,z,.61,34.22,.61,metal);
      caja(x,34.39,z,6.91,3.48,.53,sombra);
      for(let j=-3;j<=3;j++)for(let i=-1;i<=1;i++)caja(x+.94*j,34.39+i,z-s*.33,.76,.72,.22,0xffeed0,'led');
    }
  }
  for(let k=0;k<17;k++){
    const z=-59.65-.91*k,y=1.17+.49*k;
    caja(0,y,z,65,.53,.92,cemento);
    for(let j=-2;j<=2;j++)caja(j*12.8,y+.37,z,11.83,.22,.67,k%3?0xddd6ce:azul);
  }
  caja(0,4.86,-75.2,65,9.72,1.41,0xb39a7e);
  for(let i=-6;i<=6;i++){
    const x=5.42*i;
    viga([x,.11,-75],[x,14.16,-75],.5,0x856047,.59);
    viga([x,14.14,-75],[x,15.38,-58],.26,0x815231);
    viga([x,10.47,-75],[x,14.8,-63.7],.23,metal);
    if(i<6){
      cara(i%2?0xb18a66:0x9a765d,[[x,14.42,-76],[x+5.43,14.42,-76],[x+5.43,15.63,-57.85],[x,15.63,-57.85]]);
      caja(x+2.7,15.24,-58.47,2.74,.11,.23,marfil,'led');
    }
  }
  caja(0,15.46,-57.92,66,.41,.26,0x744433);
  caja(0,7.44,-76.01,44,3.42,.28,sombra);
  // El texto del muro trasero se lee desde el exterior.
  const reverso=(c,p,t)=>cara(c,p.map(([x,y,z])=>[-x,y,-z]),t);
  rotulo(reverso,'ROMELIO MARTINEZ',0,7.5,76.19,32);
  caja(0,1.4,59.36,79,2.73,.43,claro);
  caja(0,1.37,59.63,31,2.28,.17,pizarra);
  rotulo(cara,'ROMELIO MARTINEZ',0,1.37,59.74,23.9);
  for(const x of [22.37,32.18])caja(x,3.98,59.67,.45,7.96,.43,metal);
  caja(27.29,9.47,59.38,13.7,6.63,.72,pizarra);
  rotulo(cara,'0   0',27.3,9.56,59.78,9.26,0xffd043);
}

// San Nicolás de Tolentino. Iglesia de cinco vanos sobre la plaza peatonal.
function sanNicolas({caja,cara,viga}){
  const coral=0xcd6954,rosa=0xe08a68,ocre=0xe8ce9b,crema=0xffefd5;
  const madera=0x522821,vidrio=0x344768,teja=0xb86544,cobre=0x91523a;
  const xy=(x,y,z)=>[x,y,z];
  // Plazoleta, juntas de las losas y bancas a los lados del atrio.
  for(let i=0;i<26;i++)for(let j=0;j<27;j++){
    const x=(i-12.5)*1.35,z=29+j*1.45;
    caja(x,.025,z,1.341,.051,1.442,i%6===1||j%6===1?0xc6a584:[0xe0c6a4,0xdac4a9,0xe8d4b7][(i*29+j*13)%3]);
  }
  for(const s of [-1,1])for(let j=0;j<4;j++){
    const x=s*12.87,z=35.5+j*8;
    for(const a of [-1,1])caja(x,.26,z+a*.85,.61,.46,.22,0x838381);
    for(let k=0;k<5;k++)caja(x+(k-2)*.123,.5,z,.11,.068,2.44,0x904e2b);
    caja(s*15.48,2.46,z,.123,4.92,.123,0x253c3d);
    caja(s*15.48,4.88,z,.41,.37,.41,marfil,'led');
    caja(s*15.48,5.12,z,.59,.11,.59,0x283937);
  }
  // Ventana ojival y arquivoltas en un plano local, reutilizada en fachadas
  // laterales y en los campanarios octogonales.
  function arco(P,x,y,w,h,z,color,marco=ocre){
    const r=w/2,m=y+h-.59*w,p=(s,t,d=0)=>P(x+s*(r+d)*(1-t*t),m+t*(.59*w+d),z+.017);
    cara(color,[P(x-r,y,z),P(x+r,y,z),P(x+r,m,z),P(x-r,m,z)],color===vidrio?'cristal':'obra');
    for(const s of [-1,1]){
      const u=x+s*r;
      cara(marco,[P(u,y,z+.02),P(u+.14*s,y,z+.02),P(u+.14*s,m,z+.02),P(u,m,z+.02)]);
      for(let k=0;k<5;k++){
        const a=k/5,b=(k+1)/5;
        cara(color,[P(x,m,z),p(s,a),p(s,b)],color===vidrio?'cristal':'obra');
        cara(marco,[p(s,a),p(s,b),p(s,b,.14),p(s,a,.14)]);
      }
    }
  }
  function roseton(P,x,y,z,r){
    const p=(j,d,a=0)=>P(x+d*r*cos(j*PI/12),y+d*r*sin(j*PI/12),z+a);
    for(let i=0;i<24;i++){
      cara(i%2?vidrio:0x537092,[P(x,y,z),p(i,1),p(i+1,1)],'cristal');
      cara(crema,[p(i,1),p(i+1,1),p(i+1,1.18),p(i,1.18)]);
      if(i%2===0)cara(marfil,[P(x,y,z+.02),p(i-.16,1,.02),p(i+.16,1,.02)]);
    }
  }
  // Atrio, bandas de piedra, pavimento ocre y bolardos de la plaza.
  caja(0,.046,58.2,43.2,.092,56.8,0xc39075);
  for(let j=-2;j<=2;j++)caja(j*9.4,.108,58.2,.34,.034,56.8,0xecd8bd);
  for(let k=0;k<6;k++)caja(0,.11,34+10*k,43.19,.03,.26,0xe2cfb8);
  for(let i=0;i<3;i++)caja(0,.1+i*.135,31-i*.42,26.32,.22,1.16,ocre);
  for(const s of [-1,1])for(let k=0;k<4;k++){
    const z=39+k*14;
    caja(s*18.19,2.68,z,.16,5.22,.16,sombra);
    caja(s*18.19,5.4,z,.55,.54,.55,0xffdfa8,'led');
    caja(s*17.6,.36,z+3,.63,.5,3.84,0xe9d5bc);
  }
  caja(0,4.96,-1.1,25.48,9.89,57.9,crema);
  caja(0,11,-1,11.84,3.85,56.56,crema);
  for(const s of [-1,1]){
    const lateral=(u,y,d)=>[s*d,y,-s*u];
    caja(12.78*s,9.76,-1.64,.51,.36,56.67,coral);
    caja(12.81*s,.43,-1.64,.51,.67,56.76,rosa);
    cara(teja,[[s*12.58,9.9,-30.1],[s*12.58,9.9,25],[s*5.86,11.33,25],[s*5.86,11.33,-30.1]]);
    cara(teja,[[s*6.08,12.84,-30.1],[s*6.08,12.84,28],[0,14.81,28],[0,14.81,-30.1]]);
    for(let j=0;j<16;j++){
      const x=j*.395;
      viga([s*x,14.85-x*.324,-30],[s*x,14.85-x*.324,25],.062,0xd6815b);
    }
    for(let i=0;i<10;i++){
      const z=-27.39+5.22*i;
      arco(lateral,-s*z,1.61,2.48,5.59,12.78,vidrio,rosa);
      caja(s*12.84,4.69,z-2.61,.34,9.12,.44,rosa);
      caja(s*12.89,4.45,z,.17,4.74,.11,cobre);
      caja(s*12.96,1.51,z,.54,.2,3.18,ocre);
      caja(s*12.9,9.15,z,.13,.13,3.01,0xffd395,'led');
    }
  }
  // Fachada principal y puertas talladas.
  caja(0,7.05,26.45,25.95,14.13,6.05,crema);
  caja(0,13.52,26.5,26.41,.37,6.57,coral);
  caja(0,14.04,26.5,26.66,.23,6.74,rosa);
  for(let i=-2;i<=2;i++){
    const x=i*4.93,central=i===0,exterior=abs(i)===2;
    const inicio=exterior?3.04:.38,h=central?9.13:exterior?6.2:5.67;
    arco(xy,x,inicio,central?3.45:2.12,h,29.512,exterior?vidrio:madera);
    if(abs(i)===1)arco(xy,x,6.8,2.03,2.58,29.56,vidrio);
    for(let j=-2;j<=2;j++)caja(x+j*(central?.56:.34),inicio+.43*h,29.55,.043,.81*h,.069,cobre);
    roseton(xy,x,central?11.04:11.81,29.6,central?.7:.79);
    for(const s of [-1,1]){
      const v=x+s*(central?1.9:1.46);
      caja(v,4.11,29.67,.18,7.73,.34,ocre);
      caja(v,7.95,29.7,.52,.33,.48,marfil);
      for(let j=0;j<6;j++){
        const p=t=>[x+(v-x)*(1-t*t),8.1+2.61*t,29.78];
        viga(p(j/6),p((j+1)/6),.18,ocre);
      }
    }
    if(!central){
      const p=t=>[x+2.19*t,14.16+(1-abs(t))*1.79,29.72];
      for(const s of [-1,1]){
        viga(p(0),p(s),.27,coral);
        cara(crema,[p(0),p(s),[x,14.13,29.72]]);
      }
    }
  }
  for(const x of [-12.48,-7.39,-2.7,2.7,7.39,12.48]){
    caja(x,6.97,29.69,.6,13.31,.61,coral);
    for(const h of [.68,12.87,13.27])caja(x,h,29.77,.94,.32,.86,h<2?coral:ocre);
    caja(x,1.17,30.04,.49,.12,.18,0xffd288,'led');
  }
  for(const s of [-1,1]){
    const p=t=>[s*3.21*(1-t*t),13.44+5.19*t,29.98];
    for(let i=0;i<8;i++){
      const a=p(i/8),b=p((i+1)/8);
      cara(crema,[[0,13.44,29.98],a,b]);
      viga(a,b,.31,coral,.47);
    }
  }
  arco(xy,0,13.47,1.74,3.6,30.03,0xd9c5aa);
  const cruz=(x,y,z,r)=>{
    caja(x,y,z,.12,1.64*r,.12,cobre);caja(x,y+.16*r,z,1.13*r,.11,.12,cobre);
  };
  cruz(0,19.42,29.94,1.12);
  function torre(x,z,base,f){
    const p=(i,h,r)=>[x+sin(i*PI/4)*r*f,base+h*f,z+cos(i*PI/4)*r*f];
    const anillo=(a,b,r,R,c)=>{
      for(let i=0;i<8;i++)cara(c,[p(i-.5,a,r),p(i+.5,a,r),p(i+.5,b,R),p(i-.5,b,R)]);
    };
    anillo(0,10,2.59,2.59,crema);
    anillo(10,15.41,2.36,2.36,crema);
    anillo(15.41,18.73,1.14,1.14,crema);
    anillo(18.73,19.25,1.29,.99,marfil);anillo(19.25,20.1,.99,.15,marfil);
    for(const [h,r] of [[7.1,2.67],[9.97,2.86],[10.48,2.59],[15.3,2.61],[15.8,2.47],[18.64,1.33]]){
      anillo(h,h+.16,r-.25,r,ocre);anillo(h+.16,h+.39,r,r,coral);
    }
    for(let j=0;j<8;j++){
      const a=j*PI/4;
      const P=(u,y,d)=>[x+(sin(a)*d+cos(a)*u)*f,base+y*f,z+(cos(a)*d-sin(a)*u)*f];
      viga(p(j+.5,0,2.58),p(j+.5,10.24,2.58),.29*f,coral);
      viga(p(j+.5,10.23,2.35),p(j+.5,16.79,2.35),.21*f,rosa);
      viga(p(j+.5,15.65,1.14),p(j+.5,18.64,1.14),.14*f,coral);
      if(j%2===0){
        arco(P,0,1.68,1,1.85,2.42,ocre,coral);
        arco(P,0,3.91,1,2.43,2.42,vidrio,coral);
        roseton(P,0,8.61,2.42,.84);
        arco(P,0,10.98,1.08,3.44,2.21,vidrio,coral);
      } else arco(P,0,10.93,.92,3.76,2.21,ocre,coral);
      arco(P,0,16.25,.37,1.78,1.08,vidrio,coral);
    }
    cruz(x,base+20.52*f,z,.64*f);
  }
  for(const s of [-1,1])torre(s*9.66,26.79,14.06,1);
  torre(0,-19,13.52,.52);
  // Contrafachada visible desde la Calle 34.
  const reves=(x,y,d)=>[-x,y,-d];
  for(let j=-2;j<=2;j++){
    arco(reves,j*4.71,2.08,2.2,5.52,30.09,j===0?madera:vidrio,rosa);
    caja(j*4.71+2.26,4.84,-30.09,.36,9.7,.33,rosa);
  }
  caja(0,9.83,-30.21,26,.33,.54,coral);
  cara(crema,[[-6,12.83,-30.07],[0,14.83,-30.07],[6,12.83,-30.07]]);
  caja(0,11.11,-29.52,11.83,3.47,1.08,crema);
  roseton(reves,0,11.68,30.12,1);
}

// Acceso de la Calle 77. El perímetro corresponde a la vía 50548263 de OSM.
// Los jardines y la taquilla son una interpretación de la entrada del parque.
function zoo({caja,cara,viga}){
 const madera=0x744123,rojo=0xa6543d,oliva=0x306249
 caja(0,.035,-3.7,17,.072,21,0xdac6a8)
 for(let i=-7;i<=7;i++)caja(i,.077,-3.3,.025,.008,20,0xb19c84)
 for(const lado of [-1,1]){
  for(const z of [2.5,-3.1]){
   caja(lado*4.1,1.66,z,.49,3.32,.49,0xfbedbd)
   caja(lado*4.1,.4,z,.74,.8,.74,oliva)
  }
  caja(lado*3.3,1.63,-1.75,2.74,3.23,1.95,0xe29835)
  caja(lado*3.3,1.77,-.75,1.62,1.33,.06,0x24414a,'cristal')
  caja(lado*3.3,1.11,-.54,1.92,.14,.46,madera)
  caja(lado*2.02,1.52,-1.04,.17,3.04,.66,oliva)
  for(let i=0;i<31;i++){
   const u=lado*(5.15+i*.89)
   caja(u,1.14,0,.065,2.28,.065,oliva)
   caja(u,.24,0,.92,.48,.28,oliva)
   caja(u,2.3,0,.92,.11,.11,oliva)
  }
 }
 for(const z of [-3.05,2.5])caja(0,3.36,z,10,.4,.43,madera)
 for(let j=-6;j<=6;j++)caja(j*.78,3.32,0,.12,.19,7.55,madera)
 for(let i=0;i<13;i++){
  const r=1-i/13,w=5.91*r,d=4.26*r,y=3.54+i*.18
  caja(0,y,0,2*w,.24,2*d,i%2?rojo:0x904330)
  for(const s of [-1,1])for(let j=-10;j<=10;j++)caja(w*j*.097,y+.08,d*s,.082,.16,.16,0xbd654e)
 }
 for(const a of [-1,1])for(const b of [-1,1])viga([5.9*a,3.52,4.28*b],[0,5.97,0],.16,madera)
 caja(0,3.09,3.26,8.74,.85,.21,oliva)
 rotulo(cara,'ZOO BARRANQUILLA',0,3.11,3.39,7.38,marfil)
 let semilla=538
 const azar=()=>((semilla=Math.imul(semilla,1664525)+1013904223>>>0)/4294967296)
 for(let i=0;i<155;i++){
  const x=(azar()-.5)*71,z=-azar()*161-1.6
  if(abs(x)<6||abs(x)<15&&z>-14)continue
  const alt=3+azar()*8,r=2.8+azar()*3
  caja(x,alt*.46,z,.32,alt,.32,0x69462f)
  for(let k=0;k<12;k++){
   const a=k*PI/6,b=(k+1)*PI/6
   const extremo=u=>[x+r*cos(u),alt+sin(3*u)*.49,z+r*sin(u)]
   const c=[0x397633,0x52934a,0x628e3c,0x215d41,0x7a9c3b][i%5]
   cara(c,[extremo(a),[x,alt+r*.56,z],extremo(b)])
   cara(c,[extremo(b),[x,alt-r*.55,z],extremo(a)])
  }
 }
}
