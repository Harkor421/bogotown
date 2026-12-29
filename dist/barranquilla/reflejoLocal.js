// Campo local de cubiertas. Un texel corresponde a 62,5 cm. Los primeros
// dos canales guardan la cota de la azotea a intervalos de 1/128 m.
// El azul describe el tono de la pared y el alfa distingue cada volumen.
import * as T from '../three.module.min.js'
import {cota} from './terreno.js'
const N=512,L=320,escala=N/L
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
function raster(datos,baseX,baseZ,b,volumen){
 const p=b.huella,n=p?.length
 if(!n||n<6)return
 let a=Infinity,d=-Infinity,e=Infinity,f=-Infinity
 for(let j=0;j<n;j+=2){
  a=min(a,p[j]);d=max(d,p[j]);e=min(e,p[j+1]);f=max(f,p[j+1])
 }
 if(a>=baseX+L||d<baseX||e>=baseZ+L||f<baseZ)return
 const h=cota(b.x,b.z)+(b.y||0)+(volumen?.[0]||b.h)
 if(!Number.isFinite(h))return
 const altura=max(1,min(65535,round((h+32)*128)))
 const semilla=((b.osm||b.catastro||b.semilla||1)%251+251)%251+1
 const c=volumen?.[1]||b.ficha?.color
 const mat=typeof c==='number'?min(255,max(0,97+((c>>16)&255)-(c&255))):78+semilla%73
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
    datos[k]=altura>>8;datos[k+1]=altura&255;datos[k+2]=mat;datos[k+3]=semilla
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
   datos=new Uint8Array(N*N*4)
   tex=new T.DataTexture(datos,N,N,T.RGBAFormat,T.UnsignedByteType)
   tex.name='Quilla Vice · cubiertas del entorno'
   tex.magFilter=tex.minFilter=T.NearestFilter
   tex.generateMipmaps=false
   mapa.value=tex
  }
  zona.value.set(x,z,1/L,nivel)
  if(!sucio)return
  datos.fill(0)
  for(const [k,lista] of visibles){
   const alturas=red.manzanas.get(k)?.volumenesNorte
   for(const b of lista)raster(datos,x,z,b,alturas?.get(b.osm))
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
  return textureLod(qvTechos,t,0.);
 }
`
// Se calcula en los vértices del muro. El raster de alturas y su origen son
// los del vidrio. No se reserva otra textura ni se dibuja otra pasada.
export const luzPatio=`${cubiertasQV}
 float vecinoQV(vec3 p,vec2 delta,float origen){
  vec4 b=mapaQV(p+vec3(delta.x,0.,delta.y));
  if(b.a==0.||b.a==origen)return 0.;
  return smoothstep(.035,1.41,(cotaQV(b)-p.y)/length(delta));
 }
 float obstruccionQV(vec3 p,vec3 normalF){
  if(qvZona.w<1.5||abs(normalF.y)>.29||dot(normalF.xz,normalF.xz)<.01)return 0.;
  float radio=distance(cameraPosition,p);
  if(radio>=74.)return 0.;
  vec2 frente=normalize(normalF.xz);
  float origen=mapaQV(p-vec3(frente.x,0.,frente.y)*1.34).a;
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
 vec3 habitacionQV(vec2 uv,vec2 vano,vec2 fuga,float semilla,float dia){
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
  float pliegue=.79+.18*cos(velo.x*47.+.31*sin(velo.y*2.7));
  color=mix(luz*color,vec3(.92,.875,.81)*pliegue,tela*.81);
  float noche=mix(.014,.55,step(.53,semilla));
  vec3 luzInterior=mix(vec3(1.,.571,.266)*noche,vec3(.125,.139,.153),dia);
  return color*luzInterior;
 }
 // El reflejo sale del punto del cristal. El primer volumen se excluye
 // cuando la ventana está hundida en su propio muro. Refinar el primer
 // cruce para reducir el escalón angular en el borde de la cubierta.
 vec3 vidrioQV(vec3 p,vec3 r,vec3 previo,float di){
  float d=distance(p,cameraPosition);
  if(qvZona.w<.5||d>106.||di<.02)return previo;
  float h=max(r.y,0.);
  vec3 cielo=mix(vec3(.86,.87,.75),vec3(.071,.31,.72),pow(h,.56));
  vec3 rojo=mix(vec3(1.27,.52,.207),vec3(.99,.173,.32),smoothstep(0.,.235,h));
  rojo=mix(rojo,vec3(.22,.132,.51),smoothstep(.137,.55,h));
  rojo=mix(rojo,vec3(.021,.067,.27),smoothstep(.43,.98,h));
  cielo=mix(cielo,rojo,qvTarde);
  vec3 sol=normalize(mix(qvSol,vec3(-.115,.16,-.98),qvTarde)+vec3(.0001));
  float a=max(0.,dot(sol,r));
  cielo+=vec3(1.,.61,.24)*(.28*pow(a,26.)+1.34*pow(a,420.)+1.72*smoothstep(.998,.999,a));
  vec3 color=mix(vec3(.127,.114,.097),cielo,smoothstep(-.082,.018,r.y));
  float origen=mapaQV(p+1.45*r).a;
  float anterior=1.45;
  for(int i=0;i<17;i++){
   if(i==13&&qvZona.w<1.5)break;
   float s=float(i),t=3.05+s*(1.68+.36*s);
   vec3 q=p+t*r;
   vec4 b=mapaQV(q);
   if(b.a!=origen)origen=0.;
   if(b.a>0.&&origen==0.&&cotaQV(b)>q.y){
    for(int j=0;j<3;j++){
     float medio=.5*(anterior+t);
     vec3 m=p+medio*r;
     vec4 c=mapaQV(m);
     if(c.a==b.a&&cotaQV(c)>m.y)t=medio;
     else anterior=medio;
    }
    q=p+t*r;
    float alto=cotaQV(b)-q.y;
    vec2 panel=fract(vec2(dot(q.xz,vec2(.329,.313)),alto*.319));
    float ventana=smoothstep(.12,.22,panel.x)*(1.-smoothstep(.79,.88,panel.x));
    ventana*=smoothstep(.17,.24,panel.y)*(1.-smoothstep(.72,.81,panel.y));
    vec3 fachada=mix(vec3(.51,.52,.54),vec3(.54,.233,.104),smoothstep(.42,.91,b.b));
    fachada*=.48+.32*b.a;
    fachada=mix(fachada,vec3(.047,.096,.139),ventana*.83);
    fachada*=.7+.3*smoothstep(.02,.14,panel.y);
    color=mix(color,fachada,(1.-.56*smoothstep(59.,126.,t))*smoothstep(.0,.47,alto));
    break;
   }
   anterior=t;
  }
  return mix(previo,color,(1.-smoothstep(55.,106.,d))*smoothstep(.02,.55,di));
 }
`
