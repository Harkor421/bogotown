import {acabadoLejano,volumenesLejanos} from './horizonte.js'
import {bordeMarisol} from './villaMarisol.js'
import {bordeIpanema} from './ipanema.js'
import {campoReflejos,luzReflejos} from './reflejoLocal.js'
import {apoyarMalla,cota,superficie,lejano} from './terreno.js'
import {relieve,fondoLejano,cortesPintura} from './pavimento.js'
import {galerias} from './galerias.js'
import {pintarSuelos} from './suelos.js'
import {obstaculos30} from './calle30.js'
import {ocupaEdificio,silueta} from './retranqueos.js'
import {obstaculoFirenze} from './patioFirenze.js'
import {ocupaPortico} from './laderas.js'
import {tramosAdoquin} from './viasAdoquin.js'
import * as T from '../three.module.min.js'
import {clave,celdas,lotes,lugares} from './geografia.js'
import {plan} from '../planificador.js'
import {R} from '../nivelGrafico.js'
import {crearFachadas} from './fachadas.js'
import {ambientar} from './interiores.js'
import {luzVidrios,relojPiscina} from './vidrios.js'
import {buenavista} from './buenavista.js'
import {mallplaza} from './mallplaza.js'
import {viva} from './viva.js'
import {portal} from './portal.js'
import {prado} from './prado.js'
import {mallorquin} from './mallorquin.js'
import {andenes} from './pasajero.js'
import {aeropuerto} from './aeropuerto.js'
import {crearHito} from './hitos.js'
import {mobiliario} from './mobiliario.js'
const {sin,cos,max,min,hypot,PI}=Math
// Reservar dos tintes para las vías adoquinadas. En el mapa cercano la relación
// azul/verde señala ocho direcciones de junta, con el eje de Miramar como origen.
// El shader cambia la tinta por la piedra antes de iluminar el terreno.
const pavimentos=new Map(tramosAdoquin.map(k=>k<0?[-k-1,2]:[k,1]))
const tintas=[128,134,140,145,151,155,160,165].map(b=>['','rgb(134,116,'+b+')','rgb(162,116,'+b+')'])
function acabado(s,detalle,fondo){
 const f=pavimentos.get(s.id)
 if(!f)return fondo
 if(!detalle)return f===2?'#986e64':'#817973'
 const k=Math.round((Math.atan2(s.dx,s.dz)-.22)*8/Math.PI)&7
 return tintas[k][f]
}
export function lienzo(n,h=n){
 const c=document.createElement('canvas');c.width=n;c.height=h
 return c.getContext('2d')
}
const trazar=(g,p)=>{
 g.moveTo(p[0],p[1])
 for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1])
 g.closePath()
}
function capa(g,areas){
 const tintes=['','#317d89','#84a14e','#609355','#aca79c','#77965c']
 for(const k of [1,5,2,4,3]){
  g.fillStyle=tintes[k]
  for(const {t,p} of areas)if(t===k){g.beginPath();trazar(g,p);g.fill()}
 }
}
function raya(g,s,lateral=0,recorte=0){
 const x=-s.dz*lateral,z=s.dx*lateral
 g.moveTo(s.a.x+x+s.dx*recorte,s.a.z+z+s.dz*recorte)
 g.lineTo(s.b.x+x-s.dx*recorte,s.b.z+z-s.dz*recorte)
}
function pintar(g,red,x,z,l,detalle,lista){
 g.save()
 const escala=g.canvas.width/l
 g.scale(escala,escala);g.translate(-x,-z)
 g.fillStyle='#8d9f54';g.fillRect(x,z,l,l)
 let calles,areas
 if(l===256){
  const k=clave(x,z)
  calles=red.calles.get(k)||[];areas=red.areas.get(k)||[]
 }else{
  calles=red.segmentos;areas=red.base.zonas.map(([t,p])=>({t,p}))
  g.fillStyle='#7e8e51';g.fillRect(x,z,l,l)
  for(const m of red.manzanas.values())if(m.n>5){
   g.fillStyle=m.n>75?'#ad9f8a':'#969675';g.fillRect(m.i*256,m.j*256,256,256)
  }
 }
 const zonas=l===256?red.suelos?.get(clave(x,z)):null
 pintarSuelos(g,zonas,detalle,false,trazar)
 capa(g,areas)
 if(l===256)red.sectores?.textura(g,clave(x,z),trazar)
 pintarSuelos(g,zonas,detalle,true,trazar)
 if(l===256&&x===1536&&z===1280){
  // Atrio de la esquina del Banco de la República, entre las dos alas.
  g.fillStyle='#b8ac97';g.beginPath()
  trazar(g,[1591,1412,1623,1415,1614,1447,1585,1438]);g.fill()
  if(detalle){
   g.save();g.clip();g.translate(1597,1434);g.rotate(.289);g.fillStyle='#a49781'
   for(let d=-27;d<=27;d+=1.65){g.fillRect(d,-28,.036,57);g.fillRect(-28,d,57,.036)}
   g.restore()
  }
 }
 if(l!==256)calles=calles.filter(s=>s.clase>=2)
 else if(lista){
  g.fillStyle='#3a382c40'
  for(const b of lista){
   if(b.parcela){
    g.fillStyle='#988e82';g.beginPath();trazar(g,b.parcela);g.fill();g.fillStyle='#3a382c40'
   }
   if(b.huella){
    g.beginPath();trazar(g,b.huella)
    if(b.huecos)for(const p of b.huecos)trazar(g,p)
    g.fill();continue
   }
   g.save();g.translate(b.x,b.z);g.rotate(-b.a)
   g.fillRect(-b.w/2-.8,-b.d/2-.8,b.w+1.6,b.d+1.6)
   g.restore()
  }
 }
 g.lineCap='round'
 for(const [extra,color] of [[5.8,'#b9afa0'],[1.05,'#e3dcca'],[.55,'#373733'],[0,'#54555a']]){
  if(l!==256&&extra)continue
  for(const s of calles){
   if((s.privado||s.interno||s.peatonal)&&!s.soloBus||!s.clase&&extra!==0||s.clase>=5&&extra!==0)continue
   g.beginPath();raya(g,s);g.lineWidth=s.an+extra
   g.strokeStyle=extra?color:acabado(s,detalle,s.clase===0?'#d4c7ad':s.clase>=5?'#6c6d70':color);g.stroke()
  }
 }
 if(l===256){
  // Las sendas detrás de una intersección no deben tapar el pavimento.
  for(const s of calles)if(!s.soloBus&&(s.privado||s.interno||s.peatonal)){
   const senda=s.peatonal||!s.clase
   g.beginPath();raya(g,s);g.lineWidth=senda?Math.min(2.5,s.an):Math.min(4.6,s.an)
   g.strokeStyle=senda?s.parque?'#ebd5a8':'#c4b8a3':s.recinto?'#b59c86':'#918b84';g.stroke()
  }
  for(const s of calles)if(s.clase&&(s.soloBus||!s.privado&&!s.interno&&!s.peatonal)){
   g.strokeStyle=acabado(s,detalle,s.clase>=5?'#68696c':'#55565a');g.lineWidth=s.an
   g.beginPath();raya(g,s);g.stroke()
  }
 }
 if(detalle){
  // Las rodadas suaves sí se pintan en la textura. Las líneas finas van en 3D.
  g.lineCap='butt';g.lineWidth=.46;g.strokeStyle='#17192719'
  for(const s of calles){
   if((s.privado||s.interno||s.peatonal)&&!s.soloBus||s.clase<2||s.clase>=5||s.l<4)continue
   const n=max(1,Math.round(s.an/3.32))
   g.beginPath()
   for(let j=0;j<n;j++)for(const h of [-.77,.77])raya(g,s,(j+.5)*s.an/n-s.an*.5+h,.65)
   g.stroke()
  }
 }
 g.restore()
}
// Un solo lote de triángulos por celda evita que el filtro de la textura disuelva
// la demarcación. El recorte longitudinal conserva la fase del trazo entre celdas.
const pinturaVial=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1})
function demarcacion(calles,i,j){
 const pos=[],col=[],ix=[],blanco=new T.Color(0xebe6d3),amarillo=new T.Color(0xfac448)
 const cruce=n=>n.salidas.filter(q=>q.clase>=2).length>2
 for(const s of calles){
  if((s.privado||s.interno||s.peatonal)&&!s.soloBus||s.clase<2||s.clase>=5||s.l<1||pavimentos.has(s.id))continue
  const a=cruce(s.a)?4.1:0,b=s.l-(cruce(s.b)?4.1:0)
  if(b-a<1)continue
  const {dx,dz}=s,mitad=s.an*.5,n=max(1,Math.round(s.an/3.32))
  function franja(y,g,color,ini=a,fin=b,tira=0,espacio=0){
   const x=s.a.x-dz*y,z=s.a.z+dx*y
   let lo=ini,hi=fin
   for(const [o,t] of [[i*256-x,dx],[j*256-z,dz]]){
    if(Math.abs(t)<1e-8){if(o>0||o<=-256)return;continue}
    lo=max(lo,t>0?o/t:(o+256)/t);hi=min(hi,t>0?(o+256)/t:o/t)
   }
   if(hi<=lo)return
   const periodo=tira+espacio,ex=dz*g*.5,ez=-dx*g*.5
   for(let u=tira?ini+Math.floor((lo-ini)/periodo)*periodo:lo;u<hi;u+=periodo||s.l+1){
    const q=max(lo,u),r=tira?min(u+tira,hi):hi
    if(r<=q)continue
    for(const [inicio,fin] of cortesPintura(x,z,dx,dz,q,r,g)){
    for(let a=inicio;a<fin;a+=2){
    const b=min(fin,a+2)
    const left=x+dx*a,right=x+dx*b,v=z+dz*a,w=z+dz*b,k=pos.length/3
    pos.push(left+ex,.009,v+ez,left-ex,.009,v-ez,right-ex,.009,w-ez,right+ex,.009,w+ez)
    for(let c=0;c<4;c++)col.push(color.r,color.g,color.b)
    ix.push(k,k+1,k+2,k,k+2,k+3)
    }
    }
   }
  }
  for(const lado of [-1,1])franja(lado*(mitad-.28),.145,lado<0&&s.flags&1?amarillo:blanco)
  {
   for(let carril=1;carril<n;carril++){
    const separador=!(s.flags&1)&&carril*2===n
    franja(carril*s.an/n-mitad,.16,separador?amarillo:blanco,a,b,separador?0:3.6,separador?0:5)
   }
   if(b<s.l&&s.clase>=3&&!(s.flags&4)&&s.l>18){
    for(let u=-mitad+.54;u<mitad-.42;u+=.92)franja(u,.46,blanco,s.l-7.5,s.l-4.5)
    franja(s.flags&1?0:mitad*.5,.95*(s.flags&1?s.an:mitad),blanco,s.l-9,s.l-8.62)
   }
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(col,3))
 geo.setIndex(ix);apoyarMalla(geo);geo.computeVertexNormals()
 const m=new T.Mesh(geo,pinturaVial);m.receiveShadow=true
 return m
}
function textura(ctx,aniso=4){
 const t=new T.CanvasTexture(ctx.canvas)
 t.colorSpace=T.SRGBColorSpace;t.anisotropy=aniso
 return t
}
function suelo(tiempo){
 const g=lienzo(512),img=g.createImageData(512,512)
 // Se conserva el ruido original en rojo. El verde comparte sus mipmaps
 // y anisotropía para un mosaico de 32 x 16 piezas de 14 x 28 cm con bisel.
 let semilla=78982
 for(let i=0;i<img.data.length;i+=4){
  semilla=(Math.imul(semilla,1664525)+1013904223)>>>0
  const v=semilla>>>24
  const x=(i>>2)&511,z=i>>11,fila=x>>4,y=(z+16*(fila&1))&511
  const k=fila*16+(y>>5),mezcla=Math.imul(k+803,0x9e3779b1)
  const tono=(Math.imul(mezcla^(mezcla>>>16),0x85ebca6b)>>>24)-128
  const u=x&15,w=y&31,d=min(u,15-u,w,31-w)
  const borde=d===0?((u===0||w===0) ? .44 : .64):d===1?((u===1||w===1) ? .85 : 1.09):1
  img.data[i]=v;img.data[i+1]=(179+tono*.25+(v-128)*.14)*borde
  // Canal azul para áridos y raíces. Las motas se reducen a gris en la distancia.
  const sem=Math.imul((x>>2)+509*(z>>2),0x85ebca6b)
  const q=Math.imul(sem^(sem>>>16),0xc2b2ae35)>>>24
  img.data[i+2]=min(255,max(0,124+(v-127)*.47+(q-127)*.63+(v>244?52:0)));img.data[i+3]=255
 }
 g.putImageData(img,0,0)
 const ruido=new T.CanvasTexture(g.canvas);ruido.wrapS=ruido.wrapT=T.RepeatWrapping;ruido.anisotropy=4
 return function mapa(tex){
  const m=new T.MeshLambertMaterial({map:tex})
  m.onBeforeCompile=s=>{
   s.uniforms.grano={value:ruido};s.uniforms.t=tiempo
   s.vertexShader='varying vec3 sueloP;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n sueloP=(modelMatrix*vec4(position,1.)).xyz;')
   s.fragmentShader='varying vec3 sueloP;uniform sampler2D grano;uniform float t;\n'+s.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    vec2 p=sueloP.xz;
    float a=texture2D(grano,p*.045).r-.5;
    float b=texture2D(grano,p*.32).r-.5;
    float c=texture2D(grano,p*.0035).r-.5;
    vec3 tinta=diffuseColor.rgb;
    vec2 pasoX=dFdx(p),pasoZ=dFdy(p);
    if(tinta.r>tinta.g*1.19&&tinta.b>tinta.g*1.12){
     float clase=smoothstep(1.46,1.92,tinta.r/tinta.g);
     float rumbo=.22+.39269908*clamp(floor((tinta.b/tinta.g-1.175)/.13),0.,7.);
     float co=cos(rumbo),se=sin(rumbo);
     mat2 baldosas=mat2(co,se,-se,co)/4.48;
     float piedra=textureGrad(grano,baldosas*p,baldosas*pasoX,baldosas*pasoZ).g;
     vec3 tono=mix(vec3(.226,.191,.164),vec3(.329,.184,.147),clase);
     diffuseColor.rgb=tono*piedra*1.6*(1.+.16*a+.10*b+.12*c)*clamp(tinta.g*5.78,.68,1.);
    }else if(diffuseColor.b>diffuseColor.r*2.25&&diffuseColor.g>diffuseColor.r*2.0){
     float w=texture2D(grano,p*vec2(.001,.024)+vec2(t*.001,t*.009)).r;
     float brillo=smoothstep(.68,.95,w+c*.37);
     diffuseColor.rgb=mix(vec3(.043,.225,.225),vec3(.18,.39,.40),w)+brillo*.42;
    }else{
     float distP=1.-smoothstep(.034,.179,max(length(pasoX),length(pasoZ)));
     float fino=textureGrad(grano,p*.159,pasoX*.159,pasoZ*.159).b-.5;
     float veta=textureGrad(grano,p*.024,pasoX*.024,pasoZ*.024).b-.5;
     float brotes=smoothstep(1.12,1.42,tinta.g/max(.005,tinta.r));
     float gris=1.-smoothstep(.025,.083,abs(tinta.r-tinta.b)+abs(tinta.r-tinta.g));
     float piedra=gris*(1.-smoothstep(.22,.44,tinta.r));
     diffuseColor.rgb*=.975+.265*a+.305*b+.16*c+(.49+.28*brotes)*fino*distP+.143*veta;
     diffuseColor.rgb+=vec3(.029,.021,.011)*piedra*smoothstep(.17,.37,fino)*distP;
     diffuseColor.rgb*=1.+brotes*(.22*veta+.14*c);
     diffuseColor.rgb+=vec3(.054,.035,.002)*brotes*max(0.,fino+.2*veta);
    }`)
  }
  return m
 }
}
function cielo(escena,tiempo,sol){
 const mat=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,depthTest:false,
  uniforms:{hora:{value:16},tiempo,dir:{value:sol.position.clone()}},
  vertexShader:`varying vec3 pos;void main(){pos=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 pos;
   uniform float hora,tiempo;uniform vec3 dir;
   float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
   float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
   float fb(vec2 p){
    mat2 r=mat2(1.61,1.21,-1.21,1.61);
    return n(p)*.5+n(p*r)*.25+n(p*r*r)*.125+n(p*r*r*r)*.07+n(p*r*r*r*r)*.045;
   }
   void main(){
    vec3 v=normalize(pos);
    float h=max(v.y,0.),di=clamp(sin((hora-6.)*.261799)*3.+.4,0.,1.);
    float at=pow(clamp(1.-abs(sin((hora-6.)*.261799)),0.,1.),1.7);
    float ocaso=smoothstep(15.,17.7,hora)*(1.-smoothstep(18.,19.8,hora));
    vec3 arriba=mix(vec3(.006,.012,.05),vec3(.075,.34,.75),di);
    vec3 abajo=mix(vec3(.045,.075,.13),vec3(.88,.87,.72),di)+at*vec3(.19,-.27,-.35);
    vec3 co=mix(abajo,arriba,pow(h,.55));
    vec3 crepusculo=mix(vec3(1.34,.52,.191),vec3(1.02,.173,.32),smoothstep(.0,.235,h));
    crepusculo=mix(crepusculo,vec3(.22,.132,.51),smoothstep(.137,.55,h));
    crepusculo=mix(crepusculo,vec3(.021,.067,.27),smoothstep(.43,.98,h));
    co=mix(co,crepusculo,ocaso*.97);
    float a=clamp(dot(v,dir),0.,1.);
    co+=vec3(1.,.66,.3)*(pow(a,12.)*.27+pow(a,110.)*.85+smoothstep(.99968,.9998,a)*2.)*di*(1.-ocaso);
    if(h>.008){
     vec2 uv=v.xz/(h+.055)*1.55+vec2(tiempo*.003,0.);
     float nube=fb(uv*vec2(.77,1.66))+fb(uv*3.)*.18;
     float luz=smoothstep(.52,.79,nube);
     vec3 gc=mix(vec3(.50,.61,.68),vec3(1.14,1.08,.95),luz)*(.11+.89*di);
     vec3 oc=mix(vec3(1.3,.49,.30),vec3(.42,.105,.31),luz)*(.83+.17*di);
     co=mix(co,mix(gc,oc,ocaso),.78*smoothstep(.545,.73,nube)*smoothstep(.008,.12,h));
     float disco=dot(v,normalize(vec3(-.115,.16,-.98)));
     co+=ocaso*(vec3(.42,.21,.062)*pow(max(disco,0.),30.)+vec3(1.,.75,.19)*smoothstep(.99825,.99843,disco)*(.97-luz*.36));
     co+=(1.-di)*step(.9989,hash(floor(v.xz/max(h,.08)*470.)))*.34;
    }
    gl_FragColor=vec4(co,1.);
    #include <colorspace_fragment>
   }`})
 const mesh=new T.Mesh(new T.SphereGeometry(6000,30,18),mat)
 mesh.renderOrder=-20;mesh.frustumCulled=false;escena.add(mesh)
 return mesh
}
export function entorno(escena,red,calidad=1){
 const luz=new T.HemisphereLight(0xd3ecff,0xf2c795,1.7),sol=new T.DirectionalLight(0xffe6bf,2)
 escena.add(luz,sol,sol.target)
 sol.castShadow=true;sol.shadow.mapSize.set(2048,2048)
 Object.assign(sol.shadow.camera,{left:-64,right:64,top:64,bottom:-64,near:1,far:395})
 sol.shadow.normalBias=.021;sol.shadow.bias=-.00009;sol.shadow.radius=2
 const tiempo={value:0},mundo=cielo(escena,tiempo,sol),mg=suelo(tiempo)
 const plano=new T.PlaneGeometry(256,256).rotateX(-PI/2)
 const horizonte=lienzo(3072)
 pintar(horizonte,red,-12800,-11008,27648,false)
 const lejos=new T.Mesh(lejano(T,fondoLejano(T)),mg(textura(horizonte)))
 escena.add(lejos)
 const hitos=lugares.filter(l=>l.length>=6&&l[0]!=='aduana').map(([id,,x,z,a,r])=>{
  const propio={buenavista,prado,mallorquin,mallplaza,viva,portal}[id]
  const h=propio?propio(T,red):crearHito(T,id)
  if(!propio){h.rotation.y=a;h.position.set(x,0,z)}
  ambientar(T,h,id)
  h.position.y+=cota(x,z)
  escena.add(h)
  return {h,x,z,r,id}
 })
 const interiores=new Map(hitos.filter(o=>o.h.userData.interior).map(o=>[o.id,o.h.userData]))
 const plantas=[]
 for(const [id,g] of galerias){
  const h=g.crear(T)
  escena.add(h);interiores.set(id,h.userData);plantas.push(h)
 }
 const recintos=hitos.filter(o=>interiores.has(o.id))
 red.recinto=(x,z)=>recintos.some(o=>Math.abs(x-o.x)<240&&Math.abs(z-o.z)<260&&o.h.userData.dentro(x,z))
 const parque=hitos.find(o=>o.id==='mallorquin').h
 const terminal=aeropuerto(T,red)
 terminal.position.y=cota(2220,12060)
 red.altura=cota
 const estaciones=andenes(T,red)
 escena.add(terminal,estaciones)
 hitos.push({h:terminal,id:'pista',x:2220,z:12060,r:0})
 const fachadas=crearFachadas(T),moviles=mobiliario(red),activos=new Map,cola=[]
 const cubo=new T.BoxGeometry(),pintura=acabadoLejano(new T.MeshLambertMaterial())
 const matriz=new T.Matrix4(),color=new T.Color()
 const siluetas=new Map,porCelda=new Map
 for(const [k,m] of red.manzanas){
  const edificios=lotes(m,true,true).filter(b=>b.h>12||b.w>27).flatMap(silueta)
  if(!edificios.length)continue
  const grupo=Math.floor(m.i/4)*1000+Math.floor(m.j/4)
  if(!siluetas.has(grupo))siluetas.set(grupo,[])
  const lote=siluetas.get(grupo)
  porCelda.set(k,{grupo,inicio:lote.length,n:edificios.length})
  lote.push(...edificios)
 }
 for(const [id,edificios] of siluetas){
  const inst=volumenesLejanos(T,cubo,pintura,edificios)
  edificios.forEach((b,i)=>{
   matriz.makeRotationY(b.a).scale(new T.Vector3(b.w*.88,b.h,b.d*.88)).setPosition(b.x,cota(b.baseX??b.x,b.baseZ??b.z)+(b.baseY||0)+(b.y||0)+b.h*.5,b.z)
   inst.setMatrixAt(i,matriz);inst.setColorAt(i,color.set(b.tonoNorte??[0xb4a697,0xc9bcb1,0xa4acb2,0xcead8e][b.semilla%4]))
  })
  escena.add(inst)
  siluetas.set(id,{inst,original:inst.instanceMatrix.array.slice()})
 }
 // Oculta la caja lejana solo cuando la celda de detalle está lista.
 function sustituir(k,visible){
  const tramo=porCelda.get(k)
  if(!tramo)return
  const {inst,original}=siluetas.get(tramo.grupo)
  const ini=tramo.inicio*16,fin=ini+tramo.n*16
  for(let j=ini+13;j<fin;j+=16)inst.instanceMatrix.array[j]=visible?original[j]:-500
  inst.instanceMatrix.needsUpdate=true
 }
 function liberar(obj){
  sustituir(obj.userData.clave,true)
  escena.remove(obj)
  obj.traverse(o=>{
   if(o.userData.rotulos){o.material.map.dispose();o.material.dispose()}
   if(o.isInstancedMesh)o.dispose();else if(o.geometry&&o.geometry!==plano&&!o.userData.compartida)o.geometry.dispose()})
  obj.userData.mapa?.dispose();obj.userData.mat?.dispose()
 }
 function construir({i,j,k,nivel}){
  const previo=activos.get(k)
  if(previo){liberar(previo);activos.delete(k)}
  const lista=lotes(red.manzanas.get(k),nivel===0),g=new T.Group()
  if(nivel>0){
   const ctx=lienzo(nivel===2?(calidad===2?2048:calidad===0?768:1536):384)
   pintar(ctx,red,i*256,j*256,256,nivel===2,lista)
   const tex=textura(ctx,8),mat=mg(tex),terreno=superficie(T,plano,nivel===2?relieve(T,plano,i,j):plano,i,j)
   mat.vertexColors=!!terreno.attributes.color
   const m=new T.Mesh(terreno,mat)
   m.position.set(i*256+128,0,j*256+128);m.receiveShadow=true
   g.add(m);g.userData.mapa=tex;g.userData.mat=mat
   const sector=red.sectores?.crear(i,j,nivel===2)
   if(sector)g.add(sector)
   if(nivel===2)g.add(moviles.crear(i,j,lista,sector?.userData.vegetacion),demarcacion(red.calles.get(k)||[],i,j))
  }
  const visibles=nivel&&red.reemplazosNorte?.has(k)?red.filtrarNorte(k,lista):lista
  if(visibles.length)g.add(fachadas.crear(visibles,nivel===2))
  sustituir(k,false);g.userData.clave=k;g.userData.nivel=nivel;g.userData.lista=lista;escena.add(g);activos.set(k,g)
 }
 const reflejos=campoReflejos(red)
 let previa='',noche=0
 function actualizar(p,cam,dt,forzar=false){
  for(const h of plantas)h.userData.mostrar(p)
  const interior=plantas.some(h=>h.visible)
  cam.layers.set(interior?1:0)
  if(interior)return
  tiempo.value+=dt;relojPiscina(tiempo.value);mundo.position.copy(cam.position)
  const dx=mundo.material.uniforms.dir.value
  sol.target.position.set(Math.round(p.x),Math.round(cota(p.x,p.z)),Math.round(p.z));sol.position.copy(sol.target.position).addScaledVector(dx,176)
  for(const {h,x,z,id} of hitos){
   h.visible=hypot(p.x-x,p.z-z)<(id==='puente'?3700:2700)
   if(h.visible)h.userData.mostrar?.(p.x,p.z,p.tipo==='pie')
   if(h.visible)h.userData.actualizar?.(tiempo.value)
  }
  moviles.actualizar(tiempo.value,noche)
  const id=Math.round(p.x/45)+'_'+Math.round(p.z/45)+'_'+(p.y>80)
  if(id!==previa||forzar){
   previa=id;cola.length=0
   const solicitadas=new Set
   const lejos=calidad===0?440:calidad===1?670:940
   celdas(p.x,p.z,lejos+190,(k,i,j)=>{
    const d=hypot(max(0,Math.abs(i*256+128-p.x)-128),max(0,Math.abs(j*256+128-p.z)-128))
    if(d>lejos)return
    const nivel=d<(p.y>80?25:calidad===0?68:calidad===1?128:193)?2:d<min(lejos,calidad===0?310:475)?1:0
    if(!nivel&&!red.manzanas.has(k))return
    solicitadas.add(k)
    if(activos.get(k)?.userData.nivel!==nivel)cola.push({k,i,j,d,nivel})
   })
   for(const [k,o] of activos)if(!solicitadas.has(k)){liberar(o);activos.delete(k)}
   cola.sort((a,b)=>b.d-a.d)
  }
  const inicio=performance.now(),presupuesto=forzar?75:plan.turno(4,1)
  while(cola.length&&(performance.now()-inicio<presupuesto||forzar&&cola.at(-1).d<48))construir(cola.pop())
  reflejos(p,activos,calidad)
  plan.gastar(performance.now()-inicio)
 }
 function hora(h){
  const ang=(h-6)*PI/12,di=min(1,max(0,sin(ang)*3+.55))
  noche=1-di
  const at=max(0,1-Math.abs(sin(ang)))**3*di
  pintura.userData.anochecer.value=noche
  luzVidrios(di,at)
  mundo.material.uniforms.hora.value=h
  const ocaso=min(1,max(0,(h-15)/2.5))
  mundo.material.uniforms.dir.value.set(cos(ang),max(.33,sin(ang)),.48).normalize()
   .lerp(new T.Vector3(-.115,.30,-.98),ocaso).normalize()
  luzReflejos(mundo.material.uniforms.dir.value,h)
  sol.color.set(0xffe6c8).lerp(new T.Color(0xff9252),at)
  sol.intensity=di*2.67;luz.intensity=.49+di*1.44
  luz.color.set(0x9084f9).lerp(new T.Color(0xc0dcff),di).lerp(new T.Color(0xb5a5ff),at*.68)
  escena.fog=new T.FogExp2(new T.Color(0x342154).lerp(new T.Color(0xecdeda),di).lerp(new T.Color(0xff9782),at),.00091)
  fachadas.hora(h);moviles.iluminar(noche)
  for(const {h} of hitos)h.userData.iluminar?.(noche)
 }
 function bloqueo(x,z,r,y=0,tipo){
  for(const h of plantas)if(h.visible&&Math.abs(x-h.position.x)<145&&Math.abs(z-h.position.z)<145)return h.userData.bloqueo(x,z,r)
  if(bordeMarisol(x,z,r,y)||bordeIpanema(x,z,r,y))return true
  if(red.sectores?.bloqueo(x,z,r,y,tipo)||obstaculoFirenze(x,z,r,y)||ocupaPortico(x,z,r,y)||obstaculos30(x,z,r,y)||estaciones.userData.bloqueo(x,z,r,y))return true
  if(red.bloqueoRibera?.(x,z,r,y))return true
  if(x>4270&&x<5270){
   const d=Math.abs(z-5493+(x-4770)*.012)
   if(d<19+r){
    if(y<1.12&&(d<2.08+r||Math.abs(d-13.95)<r+.26||d>18.71-r))return true
    if(y<80&&Math.abs(Math.abs(x-4770)-190)<3.3+r&&d<2.3+r)return true
    return false
   }
  }
  if(y<1&&red.agua(x,z)&&!parque.userData.pasarela(x,z,r))return true
  for(const h of hitos)if(h.h.userData.bloqueo?h.h.userData.bloqueo(x,z,r,y):h.r&&y<(h.id==='estadio'?33:48)&&hypot(h.x-x,h.z-z)<h.r+r)return true
  let choca=false
  celdas(x,z,234+r,k=>{
   const a=activos.get(k)?.userData.lista
   if(!a||choca)return
   for(const b of a){
    if(Math.abs(b.x-x)>max(b.w,b.d)+r||Math.abs(b.z-z)>max(b.w,b.d)+r)continue
    const altura=y+cota(x,z)-cota(b.x,b.z)-(b.y||0)
    if(b.h<altura)continue
    const u=x-b.x,v=z-b.z,c=cos(b.a),s=sin(b.a)
    if(b.huella?ocupaEdificio(b,x,z,r,max(0,altura)):Math.abs(u*c-v*s)<b.w*.5+r&&Math.abs(u*s+v*c)<b.d*.5+r){choca=true;return}
   }
  })
  return choca
 }
 return {interiores,actualizar,hora,bloqueo,calidad(c){calidad=c;for(const [,o] of activos)liberar(o);activos.clear();previa=''},get pendientes(){return cola.length}}
}
