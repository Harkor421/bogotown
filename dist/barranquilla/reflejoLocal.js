import {claveVolumenNorte} from './volumenesNorte.js'
// Campo local de cubiertas. Un texel corresponde a 62,5 cm. Los primeros
// dos canales guardan la cota de la azotea a intervalos de 1/128 m.
// Azul y alfa identifican el edificio. Las últimas dos filas guardan
// el color, la altura entre losas y el eje de su planta. Un solo sampler.
import * as T from '../three.module.min.js'
import {cota} from './terreno.js'
const N=512,L=320,escala=N/L,filas=N+2
const zona={value:new T.Vector4()},mapa={value:null}
const direccion={value:new T.Vector3()},hora={value:0}
const u={qvTechos:mapa,qvZona:zona,qvSol:direccion,qvTarde:hora}
const {max,min,round,floor,ceil}=Math
export function luzReflejos(dir,h){
 direccion.value.copy(dir)
 const t=x=>{x=max(0,min(1,x));return x*x*(3-2*x)}
 hora.value=t((h-15)/2.7)*(1-t((h-18)/1.8))
}
export function uniformesReflejos(destino){Object.assign(destino,u)}
function raster(datos,baseX,baseZ,b,volumen,tabla){
 const p=b.huella,n=p?.length
 if(!n||n<6)return
 let a=Infinity,d=-Infinity,e=Infinity,f=-Infinity,ux=1,uz=0,largo2=0
 for(let j=0;j<n;j+=2){
  a=min(a,p[j]);d=max(d,p[j]);e=min(e,p[j+1]);f=max(f,p[j+1])
  const k=(j+2)%n,dx=p[k]-p[j],dz=p[k+1]-p[j+1],l=dx*dx+dz*dz
  if(l>largo2){largo2=l;ux=dx;uz=dz}
 }
 if(a>=baseX+L||d<baseX||e>=baseZ+L||f<baseZ)return
 const h=cota(b.x,b.z)+(b.y||0)+(volumen?.[0]||b.h)
 if(!Number.isFinite(h))return
 const altura=max(1,min(65535,round((h+32)*128)))
 const semilla=((b.osm||b.catastro||b.semilla||1)%251+251)%251+1
 const c=volumen?.[1]||b.ficha?.color
 let mat=typeof c==='number'?min(255,max(0,97+((c>>16)&255)-(c&255))):78+semilla%73
 // 510 referencias locales. En manzanas muy densas se conserva el
 // material aproximado para las plantas restantes sin pisar la tabla.
 let clave=semilla
 if(tabla.usados<510){
  const i=tabla.usados++,k=4*((N+floor(i/255))*N+2*(i%255))
  mat=i<255?0:1
  clave=i%255+1
  const t=typeof c==='number'?c:[0xcebfac,0xc79778,0xd4d3ca,0xc7b6a6,0xaa6c54][semilla%5]
  const pisos=volumen?.[2]||b.pisosVisuales||b.pisos
  const paso=pisos>0?(volumen?.[0]||b.h)/pisos:3.12
  datos[k]=t>>16;datos[k+1]=(t>>8)&255;datos[k+2]=t&255
  datos[k+3]=round(40*max(2.3,min(5.8,paso)))
  // Un giro de 90° conserva la retícula. Usar el lado mayor como eje
  // y cuantizar solo un cuadrante para mantener el alineado a distancia.
  if(ux*uz<0){const temp=ux;ux=uz;uz=temp}
  const escalaEje=255/Math.hypot(ux,uz)
  datos[k+4]=round(Math.abs(ux)*escalaEje);datos[k+5]=round(Math.abs(uz)*escalaEje)
  datos[k+6]=semilla;datos[k+7]=min(255,pisos||0)
 }else mat=max(2,mat)
 const x=[],fin=min(N,ceil((f-baseZ)*escala-.5))
 for(let j=max(0,ceil((e-baseZ)*escala-.5));j<fin;j++){
  const z=baseZ+(j+.5)/escala
  x.length=0
  for(let i=0,k=n-2;i<n;k=i,i+=2){
   if((p[i+1]>z)!==(p[k+1]>z))
    x.push((p[i]+(p[k]-p[i])*(z-p[i+1])/(p[k+1]-p[i+1])-baseX)*escala)
  }
  if(x.length===2){if(x[1]<x[0])x.reverse()}else x.sort((a,b)=>a-b)
  for(let i=1;i<x.length;i+=2){
   const finX=min(N,ceil(x[i]-.5))
   let t=max(0,ceil(x[i-1]-.5))
   for(let k=(j*N+t)*4;t<finX;t++,k+=4){
    if(datos[k]*256+datos[k+1]>=altura)continue
    datos[k]=altura>>8;datos[k+1]=altura&255;datos[k+2]=mat;datos[k+3]=clave
   }
  }
 }
}
export function campoReflejos(red){
 let x,z,datos,tex
 const visibles=new Map()
 function actualizar(p,activos,nivel){
  if(!nivel||p.y>90){
   zona.value.w=0
   if(tex){tex.dispose();mapa.value=tex=datos=null;visibles.clear();x=z=undefined}
   return
  }
  const X=round(p.x/40)*40-L/2,Z=round(p.z/40)*40-L/2
  let sucio=x!==X||z!==Z
  if(sucio)visibles.clear()
  x=X;z=Z
  // Reutilizar las listas de colisión ya decodificadas. Las nuevas
  // celdas se incorporan cuando se termina de crear su geometría.
  for(let i=floor((x-80)/256);i<=floor((x+L+80)/256);i++)
  for(let j=floor((z-80)/256);j<=floor((z+L+80)/256);j++){
   const k=i*1000+j,lista=activos.get(k)?.userData.lista
   if(visibles.get(k)===lista)continue
   sucio=true
   if(lista)visibles.set(k,lista);else visibles.delete(k)
  }
  if(!tex){
   datos=new Uint8Array(N*filas*4)
   tex=new T.DataTexture(datos,N,filas,T.RGBAFormat,T.UnsignedByteType)
   tex.name='Quilla Vice · cubiertas del entorno'
   tex.magFilter=tex.minFilter=T.NearestFilter
   tex.generateMipmaps=false
   mapa.value=tex
  }
  zona.value.set(x,z,1/L,nivel)
  if(!sucio)return
  datos.fill(0)
  const tabla={usados:0}
  for(const [k,lista] of visibles){
   const alturas=red.manzanas.get(k)?.volumenesNorte
   for(const b of lista)raster(datos,x,z,b,alturas?.get(claveVolumenNorte(b)),tabla)
  }
  tex.needsUpdate=true
 }
 return actualizar
}
const cubiertasQV=`
 uniform sampler2D qvTechos;
 uniform vec4 qvZona;
 float cotaQV(vec4 b){return dot(b.rg,vec2(65280.,255.))/128.-32.;}
 vec4 mapaQV(vec3 p){
  vec2 t=(p.xz-qvZona.xy)*qvZona.z;
  if(any(lessThan(t,vec2(0.)))||any(greaterThanEqual(t,vec2(1.))))return vec4(0.);
  return textureLod(qvTechos,t*vec2(1.,512./514.),0.);
 }
 float claveQV(vec4 b){
  return dot(b.ba,vec2(256.,1.));
 }
`
// Se calcula en los vértices del muro. El raster de alturas y su origen son
// los del vidrio. No se reserva otra textura ni se dibuja otra pasada.
export const luzPatio=`${cubiertasQV}
 float vecinoQV(vec3 p,vec2 delta,float origen){
  vec4 b=mapaQV(p+vec3(delta.x,0.,delta.y));
  if(b.a==0.||claveQV(b)==origen)return 0.;
  return smoothstep(.035,1.41,(cotaQV(b)-p.y)/length(delta));
 }
 float obstruccionQV(vec3 p,vec3 normalF){
  if(qvZona.w<1.5||abs(normalF.y)>.29||dot(normalF.xz,normalF.xz)<.01)return 0.;
  float radio=distance(cameraPosition,p);
  if(radio>=74.)return 0.;
  vec2 frente=normalize(normalF.xz);
  float origen=claveQV(mapaQV(p-vec3(frente.x,0.,frente.y)*1.34));
  vec2 lado=vec2(frente.y,-frente.x);
  float cielo=0.;
  for(int i=-1;i<=1;i++){
   vec2 r=normalize(frente+float(i)*.91*lado);
   float tapado=max(vecinoQV(p,4.5*r,origen),vecinoQV(p,10.5*r,origen));
   tapado=max(tapado,vecinoQV(p,22.5*r,origen));
   cielo+=tapado*(i==0?.44:.28);
  }
  return cielo*(1.-smoothstep(47.,74.,radio));
 }
`
export const reflejoLocal=`${cubiertasQV}
 uniform vec3 qvSol;
 uniform float qvTarde;
 // Intersección analítica con una habitación detrás del vidrio. La ventana
 // y los objetos se miden en metros. El mobiliario solo sugiere profundidad.
 vec3 habitacionQV(vec2 uv,vec2 vano,vec2 fuga,float semilla,float dia,
                   vec3 fachada,float hojas,float pixel,float accesoLuz){
  vec2 p=(uv-.5)*vano;
  vec2 mitad=max(vano*.5+vec2(.54,.22),vec2(1.57,1.36));
  float largo=2.72+semilla*1.56;
  vec2 signo=mix(vec2(-1.),vec2(1.),step(vec2(0.),fuga));
  vec2 t=(mitad-p*signo)/max(abs(fuga),vec2(.001));
  float fin=min(largo,min(t.x,t.y));
  vec2 q=p+fin*fuga;
  vec2 borde=mitad-abs(q);
  float pared=step(largo,min(t.x,t.y));
  float piso=step(t.y,min(t.x,largo))*(1.-step(0.,fuga.y));
  float sombra=mix(min(max(borde.x,borde.y),largo-fin),min(borde.x,borde.y),pared);
  float luz=.42+.34*pared+.24*smoothstep(-1.24,.91,q.y);
  luz*=.56+.44*smoothstep(.0,.48,sombra);
  // Proyectar hacia el sol desde el primer plano que corta el rayo.
  // Las jambas del vano y la barra entre hojas dan sombra dentro del
  // cuarto. El haz se ensancha con la profundidad y con el píxel.
  float caraSol=dot(qvSol,fachada);
  float diurno=dia*smoothstep(.024,.29,caraSol)*smoothstep(.018,.116,qvSol.y);
  vec2 solInterior=vec2(dot(qvSol.xz,vec2(fachada.z,-fachada.x)),qvSol.y);
  vec2 cruce=q+fin*solInterior/max(.12,caraSol);
  float difusion=.017+.012*fin+pixel*1.16;
  vec2 pasoLuz=.5*vano-abs(cruce);
  float haz=smoothstep(-difusion,difusion,min(pasoLuz.x,pasoLuz.y));
  float tramo=vano.x/max(1.,hojas);
  float junta=abs(mod(cruce.x+vano.x*.5+tramo*.5,tramo)-tramo*.5);
  float travesano=1.-smoothstep(.0,.02+difusion,junta);
  haz*=1.-travesano*min(1.,.038/difusion);
  // Techo y suelo reciben luz de forma distinta. El plano lateral
  // depende del sentido de fuga. La cortina queda delante de la luz.
  float recibe=mix(max(0.,-sign(fuga.x)*solInterior.x),max(0.,caraSol),pared);
  recibe=mix(recibe,max(0.,-sign(fuga.y)*solInterior.y),step(t.y,min(t.x,largo)));
  float rayo=haz*diurno*recibe*accesoLuz;
  luz+=rayo*(1.67-.49*step(.25,semilla));
  vec3 color=mix(vec3(.93,.87,.77),vec3(.34,.233,.167),piso);
  // Cuadro sobre la pared del fondo, en una parte de las habitaciones.
  vec2 lienzo=abs(q-vec2(semilla*1.12-.55,.26));
  float marco=max(lienzo.x-.59,lienzo.y-.345);
  color=mix(color,mix(vec3(.18,.30,.29),vec3(.065,.051,.037),smoothstep(-.056,-.027,marco)),
   pared*step(.27,semilla)*(1.-smoothstep(-.012,.011,marco)));
  // Cortina interior junto al marco y respaldo de un sillón en otro plano.
  vec2 silla=p+fuga*(largo-.79);
  float m=max(abs(silla.x+.32-semilla)-.92,abs(silla.y+.925)-.466);
  color=mix(color,vec3(.28,.216,.184),step(largo-.79,fin)*(1.-smoothstep(-.02,.018,m)));
  vec2 velo=p+fuga*.143;
  float ancho=abs(velo.x)/vano.x;
  float tela=smoothstep(.31,.345,ancho+semilla*.084)*step(.25,semilla);
  float pliegue=.79+.18*cos(velo.x*47.+.31*sin(velo.y*2.7))*(1.-smoothstep(.029,.068,pixel));
  color=mix(luz*color,vec3(.92,.875,.81)*pliegue,tela*.81);
  // La cara interior del muro se descubre al mirar en diagonal. La
  // profundidad de la jamba es independiente de la de la habitación.
  vec2 bordeHueco=abs(p+fuga*.168)-vano*.5;
  float marcoInterior=smoothstep(-pixel-.006,pixel+.006,max(bordeHueco.x,bordeHueco.y));
  float tira=1.-smoothstep(0.,.137,max(bordeHueco.x,bordeHueco.y));
  vec3 canto=mix(vec3(.164,.154,.131),vec3(.58,.557,.513),tira);
  color=mix(color,canto,marcoInterior*.91);
  float noche=mix(.014,.55,step(.53,semilla));
  vec3 luzInterior=mix(vec3(1.,.571,.266)*noche,vec3(.125,.139,.153),dia);
  return color*luzInterior;
 }
 // El reflejo sale del punto del cristal. El primer volumen se excluye
 // cuando la ventana está hundida en su propio muro. Refinar el primer
 // cruce para reducir el escalón angular en el borde de la cubierta.
 // En la tarde, el reflejo anaranjado se concentra en torno al sol.
 // El vidrio de la cara opuesta sigue reflejando la bóveda fría.
 vec3 solVidrioQV(){
  return normalize(mix(qvSol,vec3(-.115,.16,-.98),qvTarde)+vec3(.0001));
 }
 float calidezQV(vec3 r){
  float hacia=dot(solVidrioQV(),r);
  return .135+.865*smoothstep(-.12,.88,hacia);
 }
 vec3 vidrioQV(vec3 p,vec3 r,vec3 previo,float di){
  float d=distance(p,cameraPosition);
  if(qvZona.w<.5||d>106.||di<.02)return previo;
  float h=max(r.y,0.);
  vec3 cielo=mix(vec3(.86,.87,.75),vec3(.071,.31,.72),pow(h,.56));
  vec3 rojo=mix(vec3(1.27,.52,.207),vec3(.99,.173,.32),smoothstep(0.,.235,h));
  rojo=mix(rojo,vec3(.22,.132,.51),smoothstep(.137,.55,h));
  rojo=mix(rojo,vec3(.021,.067,.27),smoothstep(.43,.98,h));
  vec3 opuesto=mix(vec3(.57,.68,.74),vec3(.051,.154,.322),smoothstep(.012,.57,h));
  cielo=mix(cielo,mix(opuesto,rojo,calidezQV(r)),qvTarde);
  vec3 sol=solVidrioQV();
  float a=max(0.,dot(sol,r));
  cielo+=vec3(1.,.61,.24)*(.28*pow(a,26.)+1.34*pow(a,420.)+1.72*smoothstep(.998,.999,a));
  vec3 color=mix(vec3(.127,.114,.097),cielo,smoothstep(-.082,.018,r.y));
  float origen=claveQV(mapaQV(p+1.45*r));
  float anterior=1.45;
  for(int i=0;i<17;i++){
   if(i==13&&qvZona.w<1.5)break;
   float s=float(i),t=3.05+s*(1.68+.36*s);
   vec3 q=p+t*r;
   vec4 b=mapaQV(q);
   if(claveQV(b)!=origen)origen=0.;
   if(b.a>0.&&origen==0.&&cotaQV(b)>q.y){
    for(int j=0;j<3;j++){
     float medio=.5*(anterior+t);
     vec3 m=p+medio*r;
     vec4 c=mapaQV(m);
     if(claveQV(c)==claveQV(b)&&cotaQV(c)>m.y)t=medio;
     else anterior=medio;
    }
    q=p+t*r;
    float alto=cotaQV(b)-q.y;
    vec2 eje=vec2(1.,0.);
    float paso=3.12,azar=b.a;
    vec3 tono=mix(vec3(.51,.52,.54),vec3(.54,.233,.104),smoothstep(.42,.91,b.b));
    float casa=0.;
    if(b.b<1.5/255.){
     int fila=int(round(b.b*255.));
     int col=2*(int(round(b.a*255.))-1);
     vec4 muro=texelFetch(qvTechos,ivec2(col,512+fila),0);
     vec4 planta=texelFetch(qvTechos,ivec2(col+1,512+fila),0);
     tono=muro.rgb*muro.rgb;
     paso=max(2.3,muro.a*6.375);
     eje=normalize(planta.rg);
     azar=planta.b;
     casa=1.-smoothstep(2.5,4.5,planta.a*255.);
    }
    // Retícula continua en las esquinas, alineada con los dos ejes
    // principales. El origen en la cubierta mantiene la última losa.
    vec2 lateral=vec2(-eje.y,eje.x);
    float horizontal=dot(q.xz,eje+lateral);
    vec2 plantaUV=vec2(horizontal/(2.91+azar*.55),alto/paso);
    vec2 panel=fract(plantaUV);
    float ancho=mix(.34,.244,casa);
    float vidrioX=1.-smoothstep(ancho-.048,ancho+.042,abs(panel.x-.5));
    float vidrioY=smoothstep(.13,.21,panel.y)*(1.-smoothstep(.7,.81,panel.y));
    float montante=1.-smoothstep(.0,.042,abs(panel.x-.5));
    float persiana=fract(dot(floor(plantaUV),vec2(.38197,.7347))+azar);
    float losa=1.-smoothstep(.015,.072,min(panel.y,1.-panel.y));
    float penumbra=1.-smoothstep(.07,.28,panel.y);
    vec3 fachada=tono*(.67+.12*azar)*(1.-.3*penumbra);
    vec3 vidrio=mix(vec3(.032,.064,.09),vec3(.173,.228,.264),persiana);
    vidrio=mix(vidrio,tono*.55,.59*montante);
    fachada=mix(fachada,vidrio,vidrioX*vidrioY);
    fachada=mix(fachada,vec3(.54,.523,.484),.41*losa*(1.-casa));
    color=mix(color,fachada,(1.-.56*smoothstep(59.,126.,t))*smoothstep(.0,.47,alto));
    break;
   }
   anterior=t;
  }
  return mix(previo,color,(1.-smoothstep(55.,106.,d))*smoothstep(.02,.55,di));
 }
`
