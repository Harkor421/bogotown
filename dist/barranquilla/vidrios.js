import {luzPatio,reflejoLocal,uniformesReflejos} from './reflejoLocal.js'
// Materiales de fachada a escala métrica. La textura se ancla al plano de
// cada pared. El vidrio simula cielo y edificios cercanos según el ángulo.
const dia={value:1},tarde={value:.5}
export function luzVidrios(d,t){dia.value=d;tarde.value=t}
// Piso pulido para una esquina con dos vanos ortogonales. El rectángulo
// de cada abertura se describe en metros en la pared -X o -Z. Se calcula
// el cruce de la vista reflejada con el primer muro, sin cámara auxiliar.
export function acabadoPulido(material,terrazo=false,reticula=false){
 if(reticula==='corredera')material.defines={...material.defines,QV_CORREDERA:1}
 else if(reticula==='doble')material.defines={...material.defines,QV_DOBLE:1}
 else if(reticula)material.defines={...material.defines,QV_RETICULA:1}
 if(terrazo)material.defines={...material.defines,QV_TERRAZO:1}
 material.customProgramCacheKey=()=>reticula==='corredera'?'pulido-corredera-qv-1':reticula==='doble'?'pulido-doble-qv-1':reticula?'pulido-reticula-qv-1':terrazo?'pulido-terrazo-qv-1':'pulido-esquina-qv-1'
 material.onBeforeCompile=s=>{
  s.uniforms.diaPulido=dia
  s.uniforms.tardePulido=tarde
  const datos=`
   varying vec3 dirPulido;
   varying vec2 pisoUV;
   varying vec2 bordePiso;
   varying vec4 vanoIzq;
   varying vec4 vanoDer;
  `
  s.vertexShader=datos+`
   attribute vec4 puertaX;
   attribute vec4 puertaZ;
   attribute vec2 tamPiso;
  `+s.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   vec3 desde=(modelMatrix*vec4(position,1.)).xyz-cameraPosition;
   dirPulido=vec3(dot(desde,modelMatrix[0].xyz),-desde.y,dot(desde,modelMatrix[2].xyz));
   pisoUV=position.xz;
   #ifdef QV_RETICULA
    // La ventana está en la pared de Z positiva de la casa.
    pisoUV=-pisoUV;
    dirPulido.xz=-dirPulido.xz;
   #endif
   bordePiso=tamPiso*.5;
   vanoIzq=puertaX;
   vanoDer=puertaZ;
  `)
  s.fragmentShader=datos+'uniform float diaPulido; uniform float tardePulido;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 rPiso=normalize(dirPulido);
   vec2 inicioPiso=pisoUV+bordePiso;
   vec2 avance=inicioPiso/max(-rPiso.xz,vec2(.0002));
   bool izquierda=avance.x<avance.y;
   float distanciaPiso=min(min(avance.x,avance.y),65.);
   vec3 golpe=vec3(pisoUV.x,0.,pisoUV.y)+distanciaPiso*rPiso;
   vec2 muestra=vec2(izquierda?golpe.z:golpe.x,golpe.y);
   vec4 vanoP=izquierda?vanoIzq:vanoDer;
   #ifdef QV_DOBLE
    // Dos ventanas de 60 cm, separadas por 44 cm de pared, más la lateral.
    if(izquierda){
     if(muestra.x<.5*(vanoIzq.x+vanoIzq.z))vanoP.z=vanoP.x+.598;
     else vanoP.x=vanoP.z-.604;
    }
   #endif
   vec2 limitesP=min(muestra-vanoP.xy,vanoP.zw-muestra);
   float blandoP=.019+.017*distanciaPiso+.43*min(.1,length(fwidth(muestra)));
   float claroP=smoothstep(-blandoP,blandoP,min(limitesP.x,limitesP.y));
   float centroP=.5*(vanoP.x+vanoP.z);
   float perfilP=smoothstep(.022-blandoP,.022+blandoP,abs(muestra.x-centroP));
   float bandaP=izquierda?1.08:1.226;
   perfilP*=smoothstep(.025-blandoP,.025+blandoP,abs(muestra.y-bandaP));
   #ifdef QV_RETICULA
    // En la casa de Quintas, puertaX guarda columnas, filas, altura y paso
    // de la baranda. Solo entra luz desde el frente, nunca por la medianera.
    vec2 moduloP=(vanoDer.zw-vanoDer.xy)/max(vec2(1.),vanoIzq.xy);
    vec2 faseP=abs(fract((muestra-vanoDer.xy)/moduloP+.5)-.5)*moduloP;
    vec2 pliegueP=min(vec2(.061),.011+.39*fwidth(muestra)+.004*distanciaPiso);
    vec2 vidrioP=smoothstep(vec2(.014)-pliegueP,vec2(.014)+pliegueP,faseP);
    claroP=izquierda?0.:claroP;
    perfilP=vidrioP.x*vidrioP.y;
    // El antepecho y el pasamanos interrumpen el reflejo bajo del balcón.
    float balaP=abs(fract((muestra.x-vanoDer.x)/max(vanoIzq.w,.01)+.5)-.5)*vanoIzq.w;
    float libreP=smoothstep(.015-pliegueP.x,.053+pliegueP.x,balaP);
    float pasoP=smoothstep(vanoIzq.z-.024-blandoP,vanoIzq.z+.024+blandoP,muestra.y);
    perfilP*=mix(1.,mix(libreP,1.,pasoP),step(.1,vanoIzq.z));
    perfilP*=smoothstep(.045-blandoP,.045+blandoP,abs(muestra.y-vanoIzq.z));
   #endif
   #ifdef QV_DOBLE
    // Los seis vidrios y la separación entre ventanas se reflejan en la piedra.
    float pasoDoble=min(.049,.006+.006*distanciaPiso+.286*length(fwidth(muestra)));
    float travesanoDoble=min(abs(muestra.y-1.13),abs(muestra.y-1.55));
    perfilP=smoothstep(.016-pasoDoble,.016+pasoDoble,min(abs(muestra.x-centroP),travesanoDoble));
   #endif
   // Juntas finas y variación discreta del tono de baldosa.
   vec2 anchoP=max(fwidth(inicioPiso),vec2(.0002));
   #ifdef QV_DOBLE
    vec2 moduloPiso=vec2(.604,.311);
    float filaDoble=floor(inicioPiso.y/moduloPiso.y);
    vec2 colocacionP=inicioPiso+vec2(.302*mod(filaDoble,2.),0.);
    vec2 juntaP=abs(fract(colocacionP/moduloPiso+.5)-.5)*moduloPiso;
   #else
    vec2 juntaP=abs(fract(inicioPiso/.596+.5)-.5)*.596;
   #endif
   vec2 lienzoP=smoothstep(vec2(.001)-anchoP*.72,vec2(.002)+anchoP*.72,juntaP);
   float celdaP=fract(dot(floor(inicioPiso/.596),vec2(.7149,.5983)));
   float juntasP=mix(1.,lienzoP.x*lienzoP.y,1.-smoothstep(.006,.054,length(anchoP)));
   vec2 cantoP=bordePiso-abs(pisoUV);
   float aoP=1.-.41*exp(-8.*max(0.,min(cantoP.x,cantoP.y)));
   float desgasteP=.95+.045*celdaP-.21*(1.-juntasP);
   #ifdef QV_DOBLE
    vec2 numeroP=floor(colocacionP/moduloPiso);
    float tonoDoble=fract(dot(numeroP,vec2(.431,.629))+.169*numeroP.x*numeroP.y);
    vec2 posDoble=colocacionP+vec2(16.21,36.719)*tonoDoble;
    float surcoDoble=dot(posDoble,vec2(18.4,36.6))+.84*sin(posDoble.x*18.4)+.18*sin(posDoble.y*67.);
    float venaDoble=smoothstep(.82,.998,sin(surcoDoble+.54*sin(posDoble.x*41.)));
    desgasteP=(.807+.245*tonoDoble-.047*venaDoble*(1.-smoothstep(.003,.042,length(anchoP))))*(.922+.078*juntasP);
   #endif
   // Fragmentos de piedra de varios milímetros y pérdida de contraste
   // al reducirse su tamaño aparente por debajo de un píxel.
   #ifdef QV_TERRAZO
    vec2 celdaT=inicioPiso*41.;
    vec2 indiceT=floor(celdaT);
    vec3 semT=fract(vec3(indiceT.xyx)*vec3(.1031,.1030,.0973));
    semT+=dot(semT,semT.yzx+33.33);
    vec3 azarT=fract((semT.xxy+semT.yzz)*semT.zyx);
    vec2 localT=fract(celdaT)-.22-.56*azarT.xy;
    localT.x+=localT.y*(azarT.y-.5);
    float radioT=.044+.177*azarT.z;
    float escalaT=clamp(length(anchoP)*15.,.012,.45);
    float piedraT=1.-smoothstep(radioT-escalaT,radioT+escalaT,length(localT));
    float visibleT=1.-smoothstep(.006,.027,length(anchoP));
    desgasteP*=mix(.974,1.-piedraT*(.13+.53*azarT.x),visibleT);
    if(izquierda){
     float barraT=abs(fract(muestra.x+.5)-.5);
     perfilP=smoothstep(.022-blandoP,.022+blandoP,barraT);
    }
   #endif
   vec3 luzP=mix(vec3(.63,.81,1.),vec3(1.,.665,.403),clamp(tardePulido,0.,1.));
   float brilloP=.085+.218*pow(1.-abs(rPiso.y),3.);
   #ifdef QV_RETICULA
    brilloP=.35+.39*pow(1.-abs(rPiso.y),2.);
    luzP=mix(vec3(.93,.97,1.),vec3(1.,.77,.55),clamp(tardePulido,0.,1.));
   #endif
   #ifdef QV_DOBLE
    brilloP=.252+.421*pow(1.-abs(rPiso.y),2.);
    luzP=mix(vec3(.854,.932,1.),vec3(1.,.801,.668),clamp(tardePulido,0.,1.));
   #endif
   #ifdef QV_CORREDERA
    // Prolongar el rayo hasta el perfil del balcón. El eje del paño
    // exterior no coincide con el parteluz de la hoja corredera.
    float avanceB=.938/max(.0003,-rPiso.z);
    vec2 balconB=muestra+avanceB*rPiso.xy;
    vec2 pasoB=min(balconB-vec2(vanoDer.x,.205),vec2(vanoDer.z,2.69)-balconB);
    float libreB=smoothstep(-blandoP,blandoP,min(pasoB.x,pasoB.y));
    float pasamanosB=smoothstep(.022-blandoP,.022+blandoP,abs(balconB.y-1.125));
    float marcoB=min(abs(muestra.x-vanoIzq.x),abs(muestra.x-vanoIzq.y));
    float pliegueB=1.-smoothstep(.46-blandoP,.46+blandoP,abs(muestra.x-vanoIzq.z));
    float cortinaB=pliegueB*(.813+.054*cos(123.*muestra.x)*(1.-smoothstep(.014,.05,blandoP)));
    perfilP=smoothstep(.026-blandoP,.026+blandoP,marcoB)*(1.-cortinaB)*pasamanosB;
    claroP*=izquierda||rPiso.z>=0.?0.:libreB;
    float rasanteB=1.-min(1.,abs(rPiso.y));
    brilloP=.278+.435*rasanteB*rasanteB;
    luzP=mix(vec3(.79,.924,1.),vec3(1.,.752,.506),clamp(tardePulido,0.,1.));
    luzP*=mix(vec3(.63,.764,.828),vec3(1.),smoothstep(.982,1.213,balconB.y));
    luzP=mix(luzP,vec3(.98,.764,.556),pliegueB*.86);
    // Sombra de contacto de la barra y de los dos lados del vano.
    vec2 islaB=max(abs(inicioPiso-vec2(3.077,4.632))-vec2(1.4615,.3925),vec2(0.));
    float retiroB=min(inicioPiso.x,4.548-inicioPiso.x);
    float paredB=mix(1.,.724+.276*smoothstep(.0,.37,abs(retiroB)),1.-smoothstep(2.24,2.49,inicioPiso.y));
    aoP*=paredB*(1.-.37*exp(-9.*length(islaB)));
    // Las hojas solo iluminan el pavimento que queda delante de la barra.
    claroP*=1.-smoothstep(4.19,4.26,inicioPiso.y)*smoothstep(1.54,1.63,inicioPiso.x);
    vec2 manchaB=inicioPiso+2.701*rPiso.xz/max(.04,rPiso.y);
    float radioB=.054+min(.13,.46*length(fwidth(manchaB)));
    vec2 uB=manchaB-vec2(2.868,1.213);
    vec2 vB=manchaB-vec2(4.835,3.125);
    vec2 wB=manchaB-vec2(3.107,2.772);
    vec2 aB=manchaB-vec2(1.936,2.319);
    float focosB=min(min(dot(uB,uB),dot(vB,vB)),min(dot(wB,wB),dot(aB,aB)));
    float luzB=.59*exp(-focosB/(radioB*radioB));
    outgoingLight+=vec3(1.,.926,.794)*luzB;
   #endif
   float abiertoP=claroP*(.19+.81*perfilP)*(.67+.33*smoothstep(.52,1.76,muestra.y));
   outgoingLight=outgoingLight*desgasteP*aoP+
    luzP*diaPulido*(.019+brilloP*abiertoP)*aoP*juntasP;
   #include <opaque_fragment>
  `)
 }
 return material
}

// Ojos de buey empotrados. La distribución usa metros de la losa y la
// iluminación del juego. No se crean luces dinámicas por cada bombilla.
export function acabadoMarquesina(material){
 material.customProgramCacheKey=()=>'marquesina-qv-1'
 material.onBeforeCompile=s=>{
  s.uniforms.diaPortal=dia
  const vary='varying vec2 posicionPortal; varying vec2 metrosPortal; varying float inferiorPortal;\n'
  s.vertexShader=vary+s.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   metrosPortal=vec2(1.);
   #ifdef USE_INSTANCING
    metrosPortal=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[2].xyz));
   #endif
   posicionPortal=position.xz*metrosPortal;
   inferiorPortal=max(0.,-normal.y);
  `)
  s.fragmentShader=vary+'uniform float diaPortal;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
   vec2 uvPortal=posicionPortal;
   float suavidad=max(.001,length(fwidth(uvPortal))*.56);
   if(inferiorPortal>.9){
    float nPortal=max(1.,floor(metrosPortal.x/1.33+.5));
    float pasoPortal=metrosPortal.x/nPortal;
    float xPortal=mod(uvPortal.x+.5*metrosPortal.x,pasoPortal)-.5*pasoPortal;
    float fila=metrosPortal.y>2.45 ? abs(uvPortal.y)-metrosPortal.y*.272 : uvPortal.y;
    float rPortal=length(vec2(xPortal,fila));
    float casquillo=1.-smoothstep(.093-suavidad,.106+suavidad,rPortal);
    float foco=1.-smoothstep(.062-suavidad,.076+suavidad,rPortal);
    float lejos=1.-smoothstep(.045,.17,suavidad);
    float intensidad=1.-smoothstep(.08,.78,diaPortal);
    vec3 calida=vec3(1.,.682,.374);
    vec2 cantoPortal=.5*metrosPortal-abs(uvPortal);
    float bordePortal=1.-smoothstep(.0,.165,min(cantoPortal.x,cantoPortal.y));
    outgoingLight*=1.-.19*bordePortal;
    outgoingLight=mix(outgoingLight,vec3(.056,.05,.041),casquillo*lejos);
    outgoingLight+=foco*lejos*mix(vec3(.38,.36,.29),calida*3.21,intensidad);
    outgoingLight+=calida*intensidad*(.064*exp(-2.8*rPortal*rPortal)+.37*exp(-12.*rPortal));
   }
   #include <opaque_fragment>
  `)
 }
 return material
}

// Fachadas con interior construido y barandas vistas de cerca. El fondo
// ya existe en la escena. Se conserva visible a través del vidrio.
export function acabadoTransparente(material){
 material.customProgramCacheKey=()=>'cristal-transparente-qv-2'
 material.onBeforeCompile=s=>{
  uniformesReflejos(s.uniforms)
  s.uniforms.claridadQV=dia
  const vars='varying vec3 lugarVidrio; varying vec3 normalVidrio; varying vec2 limiteVidrio;\n'
  s.vertexShader=vars+s.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   vec4 pvQV=vec4(transformed,1.);
   vec3 nvQV=normal;
   vec3 tamQV=vec3(1.);
   #ifdef USE_INSTANCING
    pvQV=instanceMatrix*pvQV;
    nvQV=mat3(instanceMatrix)*normal;
    tamQV=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
   #endif
   lugarVidrio=(modelMatrix*pvQV).xyz;
   normalVidrio=normalize(mat3(modelMatrix)*nvQV);
   vec3 eQV=position*tamQV;
   // Distancias con signo al centro, antes de interpolar los vértices.
   limiteVidrio=vec2(abs(normal.x)>.5?eQV.z:eQV.x,eQV.y);
  `)
  s.fragmentShader=vars+reflejoLocal+'uniform float claridadQV;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 ojoQV=lugarVidrio-cameraPosition;
   float largoQV=max(.01,length(ojoQV));
   vec3 dirQV=ojoQV/largoQV;
   vec3 nQV=normalize(normalVidrio);
   float cosenoQV=clamp(abs(dot(nQV,dirQV)),0.,1.);
   float fresnelQV=.041+.959*pow(1.-cosenoQV,5.);
   vec3 rQV=reflect(dirQV,nQV);
   // Ondulación tenue del reflejo sobre un vidrio de gran formato.
   rQV=normalize(rQV+vec3(.0017*sin(limiteVidrio.x*2.4),.0013*sin(limiteVidrio.y*3.2),0.));
   float cieloQV=smoothstep(-.079,.33,rQV.y);
   vec3 ambienteQV=mix(vec3(.057,.081,.086),vec3(.34,.576,.843),cieloQV);
   ambienteQV=mix(ambienteQV,vec3(.85,.335,.232),qvTarde*cieloQV*.72*calidezQV(rQV));
   vec3 reflejadoQV=ambienteQV;
   if(qvZona.w>1.5&&largoQV<66.){
    vec3 localQV=vidrioQV(lugarVidrio,rQV,ambienteQV,claridadQV);
    reflejadoQV=mix(localQV,ambienteQV,smoothstep(48.,66.,largoQV));
   }
   reflejadoQV*=.046+.954*claridadQV;
   float cantoQV=1.-smoothstep(.02,.26,cosenoQV);
   outgoingLight=mix(outgoingLight,reflejadoQV,.46+.49*fresnelQV);
   outgoingLight*=1.-.18*cantoQV;
   diffuseColor.a=clamp(opacity*(.41+.15*claridadQV)+.642*fresnelQV+.071*cantoQV,.12,.89);
   #include <opaque_fragment>
  `)
 }
 return material
}

export function acabadoLocal(material,soloVidrio=false){
 material.customProgramCacheKey=()=>soloVidrio?'panos-buenavista-8':'frente-urbano-12'
 material.onBeforeCompile=s=>{
  uniformesReflejos(s.uniforms)
  s.uniforms.solNorte=dia
  s.uniforms.ocasoNorte=tarde
  const varian='varying vec3 frentePos; varying vec3 frenteNormal; varying vec3 frenteLocal; varying vec4 claseYPatio; varying vec3 tamCara; varying vec3 localNormal;\n#define frenteClase claseYPatio.x\n'
  s.vertexShader=`
   #ifdef CONTORNO_QV
    attribute vec4 panoQV;
    attribute vec3 retornoQV;
   #endif
   #ifdef PLANTA_QV
    attribute vec3 medidasQV;
    attribute vec2 vueloQV;
    attribute vec3 posicionQV;
   #elif defined(ALEROS_QV)
    attribute vec4 alerosQV;
    attribute vec4 jambasQV;
    #ifdef GRAVILLA_QV
     attribute float gravillaQV;
    #endif
    varying vec2 resalteQV;
   #endif
  `+luzPatio+varian+s.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   vec4 pf=vec4(transformed,1.);
   vec3 nf=normal;
   frenteClase=1.; claseYPatio.zw=vec2(0.);
   frenteLocal=position; tamCara=vec3(0.); localNormal=normal;
   #ifdef USE_INSTANCING
    pf=instanceMatrix*pf;
    nf=normalize(mat3(instanceMatrix)*normal);
    vec3 tam=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
    #ifdef PLANTA_QV
     frenteLocal=posicionQV*tam;
     claseYPatio.zw=vueloQV*vec2(mix(tam.x,tam.z,abs(normal.z)),tam.y);
     tam*=medidasQV;
     vec3 tinta=color.rgb*instanceColor;
    #else
     frenteLocal=position*tam;
     vec3 tinta=instanceColor;
    #endif
    #ifdef ALEROS_QV
     resalteQV=vec2(0.);
     float ladoAlero=tam.x<tam.z?normal.x:normal.z;
     if(abs(ladoAlero)>.99){
      vec2 bajo=ladoAlero>0.?alerosQV.xy:alerosQV.zw;
      // Al mirar desde atrás, las jambas cambian de lado.
      vec2 jamba=ladoAlero>0.?jambasQV.xy:jambasQV.wz;
      resalteQV=1.76*jamba*jamba;
      claseYPatio.zw=bajo*vec2(3.23,1.18);
      claseYPatio.w+=max(0.,.5*tam.y-frenteLocal.y);
     }
    #endif
    tamCara=tam;
    bool pano=tinta.b>tinta.r*1.22 && tinta.b>tinta.g*.93 && tinta.b>.045 && tinta.g>tinta.b*.31 && min(tam.x,tam.z)<.55 && tam.y>.37 && max(tam.x,tam.z)>.41;
    bool ladrillo=tinta.r>tinta.g*1.92 && tinta.r<.66 && tinta.g>tinta.b*1.18 && tam.y>.36;
    bool madera=ladrillo&&min(tam.x,tam.z)<.235&&max(tam.x,tam.z)<2.75&&tam.y>1.45&&tam.y<3.4&&tinta.r<.31;
    frenteClase=pano?1.:(madera?3.:(ladrillo?2.:0.));
    #ifdef GRAVILLA_QV
     if(gravillaQV>.5)frenteClase=4.;
     else if(gravillaQV>.24)frenteClase=5.;
     else if(gravillaQV>.1)frenteClase=6.;
    #endif
   #endif
   #ifdef CONTORNO_QV
    frenteClase=0.;
    if(abs(normal.y)<.5){
     float altoQV=max(.01,panoQV.z-panoQV.w);
     tamCara=vec3(panoQV.y,altoQV,.01);
     frenteLocal=vec3(panoQV.x,position.y-panoQV.w-.5*altoQV,0.);
     localNormal=vec3(0.,0.,1.);
     claseYPatio.z=position.y-panoQV.w;
     // En una pared de contorno la normal local es (0,0,1).
     // Estos dos canales libres evitan otra interpolación en móviles.
     frenteLocal.z=retornoQV.x;
     claseYPatio.w=retornoQV.y;
     frenteClase=retornoQV.z>.5?2.:0.;
    }else{
     tamCara=vec3(panoQV.z,.126,panoQV.w);
     frenteLocal.xz=position.xz-panoQV.xy;
    }
   #endif
   frentePos=(modelMatrix*pf).xyz;
   frenteNormal=normalize(mat3(modelMatrix)*nf);
   claseYPatio.y=0.;
   #if defined(USE_INSTANCING) || defined(CONTORNO_QV)
    if(frenteClase!=1.&&tamCara.y>.19&&max(tamCara.x,tamCara.z)>.38)
     claseYPatio.y=obstruccionQV(frentePos,frenteNormal);
   #endif
  `)
  s.fragmentShader=reflejoLocal+varian+`
   #ifdef ALEROS_QV
    varying vec2 resalteQV;
   #endif
   uniform float solNorte;
   uniform float ocasoNorte;
   float semillaFrente(vec2 v){vec3 p=fract(v.xyx*vec3(.1031,.103,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
  `+s.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 dirF=normalize(frentePos-cameraPosition);
   vec3 pared=normalize(frenteNormal);
   vec2 perfil=vec2(dot(frentePos.xz,vec2(pared.z,-pared.x)),frentePos.y);
   vec2 pasoPerfil=fwidth(perfil);
   float escalaF=max(pasoPerfil.x,pasoPerfil.y);
   float ruidoF=semillaFrente(floor(perfil*59.))-.5;
   // Distancias en metros hasta los cuatro bordes del propio paño.
   vec2 tamF=vec2(abs(localNormal.z)*tamCara.x+abs(localNormal.x)*tamCara.z,tamCara.y);
   vec2 locF=vec2(dot(frenteLocal.xz,vec2(localNormal.z,-localNormal.x)),frenteLocal.y);
   vec2 bordeF=max(vec2(0.),.5*tamF-abs(locF));
   float nitido=1.-smoothstep(.033,.16,escalaF);
   float anchoF=max(.001,escalaF);
   float cantoF=min(bordeF.x,bordeF.y);
   float tieneF=step(.15,min(tamF.x,tamF.y));
   // En un patio estrecho los pisos inferiores reciben menos cielo.
   // Mantener los brillos directos, los reflejos y la luz de los apartamentos.
   float luzDirectaF=max(0.,dot(pared,qvSol));
   float patioF=claseYPatio.y*solNorte*(1.-.63*luzDirectaF);
   outgoingLight*=vec3(1.)-patioF*vec3(.225,.196,.156);
   #ifdef CONTORNO_QV
    // Ángulo de las paredes laterales en patios en H y esquinas en L.
    // El último nivel recibe más cielo. No oscurecer aristas convexas.
    if(abs(pared.y)<.3){
     vec2 FondoR=vec2(frenteLocal.z,claseYPatio.w);
     vec2 lateralR=max(vec2(.0),.5*tamF.x+vec2(locF.x,-locF.x));
     vec2 baseR=lateralR+vec2(.093+.55*anchoF);
     vec2 vistaR=FondoR/(sqrt(FondoR*FondoR+baseR*baseR)+baseR);
     float arribaR=smoothstep(.0,3.6,.5*tamF.y-locF.y);
     float sumaR=1.-(1.-vistaR.x)*(1.-vistaR.y);
     float cieloR=sumaR*(.48+.52*arribaR)*(.48+.52*solNorte)*(1.-.71*luzDirectaF);
     outgoingLight*=1.-vec3(.385,.346,.302)*cieloR;
    }
   #endif
   // Ángulo de cielo oculto por el balcón de arriba. La interpolación
   // continua evita la banda rígida de sombra en las ventanas de dos hojas.
   float sombraV=0.;
   #if defined(PLANTA_QV) || defined(ALEROS_QV)
    float vueloF=claseYPatio.z;
    sombraV=vueloF/(vueloF+.173+claseYPatio.w*1.24);
    outgoingLight*=1.-sombraV*vec3(.46,.414,.345)*(.52+.48*solNorte);
   #endif
   // Las losas vistas desde las torres usan metros locales. Calcular
   // la huella de píxel antes de bifurcar, incluso en cantos oblicuos.
   vec2 pasoLosaQV=fwidth(frenteLocal.xz);
   float pxLosaQV=max(pasoLosaQV.x,pasoLosaQV.y);
   #ifdef GRAVILLA_QV
   if(frenteClase>4.5&&frenteClase<5.5&&pared.y>.985&&pxLosaQV<.104){
    // Piedra partida del solario. El origen común conserva las juntas
    // entre sólidos adyacentes, incluso sobre las piezas de los peldaños.
    vec2 metroQV=frentePos.xz;
    vec2 pQV=metroQV*6.22;
    vec2 baseQV=floor(pQV);
    vec2 relQV=fract(pQV);
    float primeroQV=8.,segundoQV=8.,tonoQV=.5,tono2QV=.5;
    vec2 biselQV=vec2(0.);
    for(int j=-1;j<=1;j++){
     for(int i=-1;i<=1;i++){
      vec2 celQV=vec2(float(i),float(j));
      vec2 kQV=baseQV+celQV;
      vec2 puntoQV=vec2(semillaFrente(kQV),semillaFrente(kQV+vec2(43.,17.)));
      vec2 haciaQV=celQV+.5+.712*(puntoQV-.5)-relQV;
      float r2QV=dot(haciaQV,haciaQV);
      if(r2QV<primeroQV){
       segundoQV=primeroQV;
       primeroQV=r2QV;
       biselQV=haciaQV;
       tonoQV=semillaFrente(kQV+vec2(75.,42.));
       tono2QV=semillaFrente(kQV.yx+vec2(171.,38.));
      }else segundoQV=min(segundoQV,r2QV);
     }
    }
    float pixelQV=max(.001,pxLosaQV);
    float bordeQV=.081*(segundoQV-primeroQV);
    float juntaQV=(1.-smoothstep(.001,.005+.62*pixelQV,bordeQV))*min(1.,.013/pixelQV);
    float brilloQV=dot(biselQV,qvSol.xz)*.23*solNorte*(1.-smoothstep(.004,.022,bordeQV));
    float brilloPoroQV=semillaFrente(floor(metroQV*143.))-.5;
    vec3 piedraQV=mix(vec3(.61,.566,.559),vec3(1.142,1.124,1.098),tonoQV);
    piedraQV.gb*=1.+vec2(.128,.204)*(tono2QV-.5);
    piedraQV*=1.+brilloQV+brilloPoroQV*.25*(1.-smoothstep(.003,.019,pixelQV));
    vec3 colorQV=mix(piedraQV,vec3(1.119,1.191,1.25),juntaQV);
    outgoingLight*=mix(vec3(.888,.863,.856),colorQV,1.-smoothstep(.036,.104,pixelQV));
   }else
   #endif
   if(pared.y>.985&&min(tamCara.x,tamCara.z)>1.03&&tamCara.y>.048&&pxLosaQV<.61){
    vec3 tintaLosaQV=diffuseColor.rgb;
    bool neutraQV=tintaLosaQV.r>tintaLosaQV.g*.88&&tintaLosaQV.b<tintaLosaQV.r*1.23;
    if(neutraQV){
     vec2 metrosLosa=frenteLocal.xz+tamCara.xz*.5;
     vec2 limiteLosa=max(vec2(0.),tamCara.xz*.5-abs(frenteLocal.xz));
     float menorLosa=min(tamCara.x,tamCara.z);
     float azoteaQV=smoothstep(2.45,4.85,menorLosa);
     // La impermeabilización se dispone en tiras. Los descansos y
     // las terrazas estrechas usan una junta cuadrada más pequeña.
     vec2 piezaLosa=mix(vec2(.566),vec2(1.027,3.87),azoteaQV);
     if(tamCara.x<tamCara.z)piezaLosa=piezaLosa.yx;
     vec2 ptLosa=metrosLosa/piezaLosa;
     vec2 idLosa=floor(ptLosa);
     vec2 juntaLosa=abs(fract(ptLosa+.5)-.5)*piezaLosa;
     vec2 pLosa=max(vec2(.001),pasoLosaQV*.57);
     vec2 sombraLosa=vec2(1.)-smoothstep(vec2(.001),vec2(.009)+pLosa,juntaLosa);
     sombraLosa*=min(vec2(1.),vec2(.016)/pLosa);
     float juntaQV=max(sombraLosa.x,sombraLosa.y);
     float semLosa=semillaFrente(idLosa+floor(frentePos.y*.29));
     float granoLosa=semillaFrente(floor(metrosLosa*64.));
     float bordeLosa=min(limiteLosa.x,limiteLosa.y);
     float penumbraLosa=1.-smoothstep(0.,.34,bordeLosa);
     float desgasteLosa=semillaFrente(floor(metrosLosa*vec2(.67,.44)));
     float polvoLosa=sin(metrosLosa.x*1.47+cos(metrosLosa.y*2.27))*sin(metrosLosa.y*.81);
     float cercaLosa=1.-smoothstep(.021,.08,pxLosaQV);
     float visibleLosa=1.-smoothstep(.09,.61,pxLosaQV);
     float capaLosa=(semLosa-.5)*.092-.278*juntaQV-.134*penumbraLosa
       +azoteaQV*(polvoLosa*.048+(desgasteLosa-.5)*.034)
       +cercaLosa*(.109*(granoLosa-.5)+.069*(1.-smoothstep(.001,.019,bordeLosa)));
     outgoingLight*=1.+capaLosa*visibleLosa;
    }
   }
   if(pared.y<-.7)outgoingLight*=vec3(.58,.62,.72);
   if(abs(pared.y)<.3){
    if(frenteClase>.5&&frenteClase<1.5){
     vec3 reflejo=reflect(dirF,pared);
     float frente=clamp(abs(dot(dirF,pared)),0.,1.);
     float az=atan(reflejo.x,reflejo.z);
     float panel=semillaFrente(floor(perfil*vec2(.54,.28)));
     float altura=reflejo.y+.003*sin(1.37*perfil.x)+.006*(panel-.5);
     float banda=floor(az*8.45);
     float azotea=.019+.23*semillaFrente(vec2(banda,42.));
     vec3 cielo=mix(vec3(.52,.76,.99),vec3(.049,.25,.53),smoothstep(.02,.59,altura));
     cielo=mix(cielo,mix(vec3(1.,.48,.33),vec3(.13,.18,.53),smoothstep(.01,.48,altura)),ocasoNorte*.91*calidezQV(reflejo));
     float linea=1.-smoothstep(azotea-.007,azotea+.007,altura);
     float pisoF=mod(altura*39.,1.);
     float ventana=step(.32,pisoF)*step(.31,fract(az*84.));
     vec3 edificios=vec3(.074,.14,.19)*(.33+ventana*.39+panel*.27);
     vec3 reflejado=vidrioQV(frentePos,normalize(reflejo+vec3(0.,altura-reflejo.y,0.)),mix(cielo,edificios,linea),solNorte);
     // Profundidad aparente de un vano. El marco se queda fijo y la
     // pared del fondo se desplaza con respecto al vidrio al caminar.
     float metros=max(1.,tamF.x)/max(1.,floor(tamF.x/1.55+.5));
     float queda=tieneF*(1.-smoothstep(.063,.17,anchoF));
     vec2 luzV=vec2(metros,min(3.45,max(tamF.y,1.)));
     vec2 vano=(locF+tamF*.5)/luzV;
     float habitacion=semillaFrente(floor(perfil-locF+.5)+floor(vano)*vec2(3.7,5.1));
     vec2 puntoV=fract(vano);
     vec2 direccion=vec2(dot(dirF.xz,vec2(pared.z,-pared.x)),dirF.y);
     vec2 atras=puntoV+.94*direccion/(max(.19,frente)*luzV);
     vec2 distV=min(atras,1.-atras);
     float profundidad=smoothstep(-.12,.04,min(distV.x,distV.y));
     float techo=smoothstep(.94,1.18,atras.y);
     float vivienda=smoothstep(.96,1.23,tamF.y)*(1.-smoothstep(2.21,2.59,tamF.y));
     float velo=vivienda*step(.64,habitacion)*smoothstep(.08,.13,abs(puntoV.x-.5)+.28*habitacion-.145);
     float persiana=velo*(.64+nitido*(.27*cos(locF.x*43.+.46*sin(locF.y*4.))+.07*cos(locF.x*81.)));
     float division=1.-smoothstep(.011,.014+anchoF,min(puntoV.x,1.-puntoV.x)*metros);
     vec3 fondo=mix(vec3(.009,.014,.022),vec3(.085,.068,.049),profundidad);
     fondo+=techo*vec3(.17,.156,.142);
     float cortina=vivienda*smoothstep(.57,.59,habitacion)*smoothstep(.46,.49,atras.y+.37*habitacion);
     fondo+=vec3(.05,.046,.04)*cortina*(.72+.27*sin(atras.y*124.));
     float factor=clamp(.22+.65*pow(1.-frente,3.)+.044*panel,0.,.86);
     factor*=1.-.49*sombraV;
     float solV=.16+.84*solNorte;
     // El tono propio del vidrio se aprecia sobre todo de frente.
     // A ángulos rasantes domina el reflejo en la primera superficie.
     float laminado=smoothstep(.022,.108,diffuseColor.g-diffuseColor.r)
       *(1.-smoothstep(.045,.14,diffuseColor.b-diffuseColor.g));
     vec3 filtroV=mix(vec3(.68,.89,1.),vec3(.35,.86,.805),laminado);
     filtroV=mix(vec3(.96,.985,1.),filtroV,smoothstep(.06,.62,frente));
     vec3 vidrio=mix(outgoingLight*.46,fondo*solV+outgoingLight*.17,queda*.74)
       +reflejado*factor*filtroV*solV;
     float interior=0.;
     if(qvZona.w>.5 && vivienda>.1 && tieneF>.5 && anchoF<.09 && tamF.x<7.){
      interior=vivienda*(1.-smoothstep(.027,.09,anchoF))*smoothstep(.30,.69,frente);
      // Una corredera de varias hojas da a un solo recinto. Los perfiles
      // físicos y su reflejo se mantienen en el plano exterior del cristal.
      float cuartos=1.+step(4.78,tamF.x);
      vec2 vanoSala=vec2(tamF.x/cuartos,tamF.y);
      vec2 uvSala=locF/vanoSala+vec2(cuartos*.5,.5);
      float moduloSala=clamp(floor(uvSala.x),0.,cuartos-1.);
      uvSala.x-=moduloSala;
      float semillaSala=semillaFrente(floor(perfil-locF+.5)+vec2(moduloSala*3.7,0.));
      float hojasSala=max(1.,floor(vanoSala.x/1.55+.5));
      vec3 sala=habitacionQV(uvSala,vanoSala,direccion/max(.19,frente),semillaSala,solNorte,
       pared,hojasSala,anchoF,(1.-.88*sombraV)*(1.-.73*patioF));
      vidrio=mix(vidrio,sala*.72+outgoingLight*.11+reflejado*factor*filtroV*solV,interior);
     }
     vidrio+=vec3(.065,.068,.062)*persiana*(.21+.79*solNorte)*queda*(1.-interior);
     float encendida=step(.71,semillaFrente(floor(perfil*vec2(.26,.3))));
     vidrio+=vec3(.78,.402,.164)*encendida*(1.-interior)*(1.-solNorte)*(.32+panel*.33);
     vidrio*=1.-.34*division*queda;
     vidrio*=1.-.52*queda*(1.-smoothstep(.001,.096,cantoF));
     vidrio+=vec3(.057,.068,.073)*queda*(1.-smoothstep(.003,.016,cantoF));
     // Los paños bajos y finos corresponden a barandas. En ellos se
     // refleja la calle, sin el mobiliario ni la luz de una habitación.
     float baranda=tieneF*step(1.22,tamF.x)*(1.-step(1.22,tamF.y))*(1.-step(.13,min(tamCara.x,tamCara.z)));
     vec3 ahumado=outgoingLight*.32+diffuseColor.rgb*vec3(.138,.285,.261)*solV
       +reflejado*filtroV*(.209+factor*.545)*solV;
     // Juntas y canto pulido en módulos anchos sin añadir mallas.
     // Las líneas se atenúan cuando su espesor es menor que el píxel.
     float juntaV=min(puntoV.x,1.-puntoV.x)*metros;
     float bordeV=1.-smoothstep(.001,.009+anchoF*.56,juntaV);
     float brilloV=1.-smoothstep(.002,.016+anchoF*.48,abs(juntaV-.018));
     float baseV=1.-smoothstep(.016,.18,locF.y+tamF.y*.5);
     ahumado*=1.-.32*(1.-smoothstep(.004,.088,cantoF))*queda;
     ahumado*=1.-(.29*baseV+.41*bordeV*nitido)*queda;
     ahumado+=vec3(.037,.069,.064)*brilloV*nitido*queda*solV;
     outgoingLight=mix(vidrio,ahumado,baranda);
    }else if(frenteClase>3.5&&frenteClase<4.5){
     // Mármol triturado en cemento. Trabajar en el eje local reduce la
     // pérdida de precisión al dibujar fragmentos de menos de un cm.
     vec2 gravaQV=locF*116.;
     float resQV=clamp(escalaF*116.,.018,1.);
     float cercaQV=1.-smoothstep(.35,1.1,resQV);
     float lejosQV=1.-smoothstep(.009,.048,escalaF);
     float moteadoQV=semillaFrente(floor(locF*36.))-.5;
     vec3 patronQV=vec3(1.+.21*moteadoQV*lejosQV);
     if(cercaQV>.001){
      vec2 idQV=floor(gravaQV);
      vec3 semQV=fract(idQV.xyx*vec3(.131,.149,.109));
      semQV+=dot(semQV,semQV.yzx+24.47);
      vec3 azarQV=fract((semQV.xxy+semQV.yzz)*semQV.zyx);
      vec2 dQV=fract(gravaQV)-.5+.247*(azarQV.xy-.5);
      dQV.x+=dQV.y*(azarQV.x-.5)*.77;
      float disQV=max(length(dQV)*.885,max(abs(dQV.x),abs(dQV.y)));
      float tamQV=.135+.293*azarQV.x;
      float chipQV=1.-smoothstep(tamQV-resQV*.46,tamQV+resQV*.46,disQV);
      vec3 piedraQV=mix(vec3(.27,.241,.215),vec3(1.74,1.71,1.63),azarQV.z);
      float bordeQV=dot(dQV,vec2(dot(qvSol.xz,vec2(pared.z,-pared.x)),qvSol.y));
      piedraQV*=1.+.46*solNorte*bordeQV;
      patronQV*=mix(vec3(1.),piedraQV,chipQV*cercaQV);
     }
     outgoingLight*=patronQV;
    }else if(frenteClase>5.5){
     // Chapa de veta vertical. La zona de corte cambia al pasar de una
     // hoja a la siguiente. Las tres escalas se filtran según la huella.
     float vetaU=locF.x+.5*tamF.x;
     float vetaV=locF.y+.5*tamF.y;
     float anchoHoja=max(.09,tamF.x/max(1.,floor(tamF.x/.188+.5)));
     float hoja=floor(vetaU/anchoHoja);
     float tonoH=semillaFrente(vec2(hoja,floor(tamF.x*14.)));
     float fibra=vetaU+tonoH*.3+.0041*sin(vetaV*3.62+tonoH*5.7)
                    +.009*sin(vetaV*1.81+vetaU*6.7)+.0016*cos(vetaV*8.38+vetaU*31.1);
     float lineaH=.072*sin(144.*fibra+1.31*sin(73.*fibra));
     lineaH+=.058*cos(437.*fibra-.87*sin(232.*fibra))*(1.-smoothstep(.003,.012,anchoF));
     lineaH+=.039*sin(1030.*fibra+sin(vetaV*5.71))*(1.-smoothstep(.001,.006,anchoF));
     float junta=abs(fract(vetaU/anchoHoja)-.5)*anchoHoja;
     float bordeH=.092*smoothstep(.5*anchoHoja-.0015-anchoF,.5*anchoHoja+anchoF,junta);
     float oscurecer=.13*(1.-smoothstep(0.,.112,vetaV));
     outgoingLight*=1.-oscurecer+nitido*(.19*(tonoH-.5)-bordeH)
                       +(lineaH+.028*ruidoF)*(1.-smoothstep(.011,.035,anchoF));
    }else if(frenteClase>4.5){
     outgoingLight*=.959;
    }else if(frenteClase>2.5){
     float veteado=locF.x+.007*sin(locF.y*5.63)+.004*sin(locF.y*1.12+locF.x*9.07);
     float juntaM=abs(fract((locF.y+.5*tamF.y)*5.57)-.5);
     float ranura=smoothstep(.456,.48,juntaM);
     float vetaM=.39*sin(veteado*93.)+.57*cos(veteado*213.)+.41*cos(57.*veteado);
     outgoingLight*=1.+nitido*(.081*vetaM+.063*ruidoF-.27*ranura);
    }else if(frenteClase>1.5){
     // Módulo 27,2 × 9,26 cm con junta de 9 mm. Filtrar cada eje en
     // metros antes de combinar las dos juntas reduce los destellos
     // en las hileras al recorrer la calle en diagonal.
     const vec2 frecuenciaL=vec2(3.68,10.8);
     vec2 bal=perfil*frecuenciaL;
     bal.x+=.5*mod(floor(bal.y),2.);
     vec2 eF=fract(bal);
     vec2 metrosL=min(eF,1.-eF)/frecuenciaL;
     vec2 pixelL=max(vec2(.0008),pasoPerfil);
     vec2 cubreL=clamp((.0045+.5*pixelL-metrosL)/pixelL,vec2(0.),vec2(1.));
     cubreL=min(cubreL,.009/pixelL);
     vec2 visibleL=1.-smoothstep(vec2(.28),vec2(.83),pixelL*frecuenciaL);
     visibleL.x*=visibleL.y;
     vec2 surcosL=mix(.009*frecuenciaL,cubreL,visibleL);
     float junta=surcosL.y+(1.-surcosL.y)*surcosL.x;
     float ladrillo=semillaFrente(floor(bal))-.5;
     float granoL=1.-smoothstep(.006,.021,escalaF);
     float cantoJ=1.-smoothstep(.009,.044,escalaF);
     vec2 crestaL=1.-smoothstep(vec2(.0045),vec2(.0125),metrosL);
     vec2 normalJ=sign(eF-.5)*crestaL;
     float luzJ=dot(normalJ,vec2(dot(qvSol.xz,vec2(pared.z,-pared.x)),qvSol.y));
     float relieveL=.176*luzJ*solNorte*(.22+.78*luzDirectaF);
     // Variación de cocción entre piezas. El mortero conserva la
     // iluminación recibida por el paño, incluso bajo un balcón.
     vec3 barroL=outgoingLight*(1.+ladrillo*visibleL.y*vec3(.205,.316,.367)+ruidoF*.091*granoL);
     float luzBarro=dot(barroL,vec3(.299,.587,.114));
     vec3 mezclaL=vec3(1.53,1.35,1.21)*luzBarro;
     outgoingLight=mix(barroL,mezclaL,junta*.83)*(1.+cantoJ*(relieveL-.126*junta));
    }else{
     // Estuco y juntas sutiles. Atenuar antes de que el detalle sea subpíxel.
     float cerca=1.-smoothstep(.029,.09,escalaF);
     float marcas=semillaFrente(floor(perfil*vec2(21.,2.5)));
     float semitono=semillaFrente(floor(perfil*vec2(1.3,.45)));
     float surco=semillaFrente(floor(vec2(perfil.x*8.4,perfil.y*.21)));
     float gotera=(1.-smoothstep(0.,.28+surco*.91,.5*tamF.y-locF.y))*surco;
     float zocalo=1.-smoothstep(.0,.33,locF.y+tamF.y*.5);
     outgoingLight*=1.+cerca*(ruidoF*.092+(marcas-.5)*.032)-tieneF*nitido*(.072*gotera+.119*zocalo);
     #ifdef CONTORNO_QV
      // El pie se oscurece con la altura sobre el terreno y la luz rasante.
      float sueloQV=max(0.,claseYPatio.z);
      float franjaQV=1.-smoothstep(.018,.325+.084*marcas,sueloQV);
      float polvoQV=1.-smoothstep(.051,.64+.067*semitono,sueloQV);
      float rozaduraQV=(.13*franjaQV+.06*polvoQV)*nitido;
      outgoingLight*=1.-vec3(.86,.96,1.)*rozaduraQV;
      float pieQV=(1.-smoothstep(.012,.142+anchoF,sueloQV))*nitido;
      outgoingLight*=1.-pieQV*(.234-.112*luzDirectaF);
     #endif
     // La junta proyecta sombra bajo un vierteaguas, mientras el canto
     // orientado a la luz conserva un pequeño filete brillante.
     vec2 ladoF=sign(locF);
     vec2 solF=vec2(dot(qvSol.xz,vec2(pared.z,-pared.x)),qvSol.y);
     float bisel=dot(ladoF*solF,1.-smoothstep(vec2(.0),vec2(.034),bordeF));
     outgoingLight*=1.+tieneF*nitido*(.16*bisel-.13*exp(-18.*max(0.,tamF.y*.5-locF.y)));
     outgoingLight+=vec3(.047,.04,.027)*(1.-smoothstep(.001,.022,cantoF))*nitido*tieneF*solNorte;
     if(tamF.x>2.9&&tamF.y>1.7&&nitido>.01){
      vec2 uvM=perfil*vec2(.74,.91);
      vec2 tM=fract(uvM);tM=tM*tM*(3.-2.*tM);
      vec2 baseM=floor(uvM);
      float veta=mix(mix(semillaFrente(baseM),semillaFrente(baseM+vec2(1.,0.)),tM.x),
       mix(semillaFrente(baseM+vec2(0.,1.)),semillaFrente(baseM+1.),tM.x),tM.y);
      outgoingLight*=1.+nitido*((veta-.5)*.139+(semitono-.5)*.011);
     }
    }
   }
   #ifdef ALEROS_QV
    // Pérdida de luz lateral por los muros perpendiculares. La anchura
    // del gradiente disminuye con el saliente y se filtra a distancia.
    vec2 distanciaJ=max(vec2(0.),.5*tamF.x+vec2(locF.x,-locF.x));
    vec2 radioJ=.056+.54*resalteQV;
    vec2 pesoJ=resalteQV/(resalteQV+.18+anchoF);
    vec2 oscureceJ=pesoJ*radioJ/(radioJ+distanciaJ*2.68);
    float contactoJ=oscureceJ.x+oscureceJ.y-oscureceJ.x*oscureceJ.y;
    float ambienteJ=(1.-smoothstep(.066,.28,anchoF))*(.43+.57*solNorte);
    outgoingLight*=1.-vec3(.406,.362,.311)*contactoJ*ambienteJ*(1.-.39*sombraV);
   #endif
   #ifdef PORTAL_QV
    if(localNormal.z>.92){
     // Los focos de la marquesina bañan la pared y los tiradores. El
     // diámetro del haz crece con la distancia al borde superior.
     float nocheP=1.-smoothstep(.08,.78,solNorte);
     float descenso=max(0.,tamF.y*.5-locF.y);
     float lucesP=max(1.,floor(tamF.x/1.31+.5));
     float medioP=tamF.x/lucesP;
     float ladoP=mod(locF.x+tamF.x*.5,medioP)-medioP*.5;
     float conoP=ladoP/(.135+.255*descenso);
     float incideP=exp(-1.43*conoP*conoP)/(1.+.82*descenso*descenso);
     vec3 lamparaP=vec3(1.,.63,.294)*nocheP;
     outgoingLight+=lamparaP*(.36*incideP+.13/(1.+descenso))*(diffuseColor.rgb+.077);
     if(frenteClase==1.)outgoingLight+=lamparaP*.094*incideP;
    }
   #endif
   #include <opaque_fragment>
  `)
 }
 return material
}

const tiempoAgua={value:0}
export function relojPiscina(segundos){tiempoAgua.value=segundos}

// El color del atlas separa el agua de la piedra. Se conserva el plano
// original, incluidos el contorno de la piscina y los escalones. Las olas
// deforman las juntas bajo la superficie sin mover las piezas del andén.
export function acabadoPiscina(material){
 material.customProgramCacheKey=()=>'piscina-norte-1'
 material.onBeforeCompile=s=>{
  uniformesReflejos(s.uniforms)
  s.uniforms.qvHoraAgua=tiempoAgua
  s.uniforms.qvDiaAgua=dia
  const vars='varying vec3 qvPuntoAgua;\n'
  s.vertexShader=vars+s.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   qvPuntoAgua=(modelMatrix*vec4(transformed,1.)).xyz;
  `)
  s.fragmentShader=reflejoLocal+vars+`
   uniform float qvHoraAgua;
   uniform float qvDiaAgua;
   float aguaQV(vec3 tinta){
    return smoothstep(.017,.095,min(tinta.g,tinta.b)-tinta.r);
   }
  `+s.fragmentShader.replace('#include <opaque_fragment>',`
   #ifdef USE_MAP
    float vaso=aguaQV(diffuseColor.rgb);
    vec2 pisoAgua=qvPuntoAgua.xz;
    vec2 ojoAgua=fwidth(pisoAgua);
    float cercaAgua=1.-smoothstep(.056,.21,max(ojoAgua.x,ojoAgua.y));
    vec2 pAgua=pisoAgua;
    // Superposición de cuatro ondas cortas con direcciones independientes.
    vec4 ondas=vec4(dot(pAgua,vec2(5.1,2.7)),dot(pAgua,vec2(-3.9,6.1)),
                    dot(pAgua,vec2(12.4,-8.8)),dot(pAgua,vec2(8.3,17.6)))
                  +qvHoraAgua*vec4(1.48,-1.67,2.07,-2.69);
    vec4 crestas=sin(ondas+cos(ondas.yzwx)*.42);
    vec2 pendiente=(crestas.xy*.029+crestas.zw*.017)*cercaAgua;
    // El segundo muestreo solo se mezcla si ambas posiciones caen en agua.
    vec3 fondoAgua=texture2D(map,vMapUv+pendiente*vec2(.056,.091)).rgb;
    if(vaso>.005){
     vec3 ojo=normalize(cameraPosition-qvPuntoAgua);
     vec3 normalAgua=normalize(vec3(pendiente.x,1.,pendiente.y));
     float incidenciaAgua=clamp(dot(ojo,normalAgua),0.,1.);
     float fresnel=.022+.91*pow(1.-incidenciaAgua,5.);
     vec3 rayAgua=reflect(-ojo,normalAgua);
     vec3 cieloAgua=mix(vec3(.73,.82,.91),vec3(.088,.346,.67),clamp(rayAgua.y,0.,1.));
     cieloAgua=mix(cieloAgua,mix(vec3(1.,.58,.35),vec3(.31,.14,.4),smoothstep(.03,.48,rayAgua.y)),qvTarde);
     if(qvZona.w>1.5&&cercaAgua>.16)
      cieloAgua=vidrioQV(qvPuntoAgua,rayAgua,cieloAgua,qvDiaAgua);
     vec3 fondo=mix(diffuseColor.rgb,fondoAgua,.79*aguaQV(fondoAgua)*cercaAgua);
     float destello=pow(clamp(dot(rayAgua,qvSol),0.,1.),238.);
     float redAgua=dot(crestas.xy,crestas.zw);
     float brilloAgua=1.+cercaAgua*(.17*redAgua+.21*smoothstep(1.19,1.82,redAgua));
     vec3 tonoAgua=mix(fondo*brilloAgua,cieloAgua,min(.78,fresnel));
     tonoAgua+=vec3(.98,.79,.53)*destello*.92;
     tonoAgua=tonoAgua*(.095+.9*qvDiaAgua)+vec3(.005,.024,.031)*(1.-qvDiaAgua);
     outgoingLight=mix(outgoingLight,tonoAgua,vaso);
    }
   #endif
   #include <opaque_fragment>
  `)
 }
 return material
}

// Granito lavado de la terraza exterior de la 55. La posición se expresa
// en metros y continúa de una huella de escalón a la siguiente.
export function acabadoGranito(material){
 material.customProgramCacheKey=()=>'granito-55-1'
 material.onBeforeCompile=s=>{
  const datos='varying vec2 pisoG; varying float bordeG;\n'
  s.vertexShader=datos+s.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   pisoG=position.xz;
   bordeG=uv.y;
  `)
  s.fragmentShader=datos+`
   vec3 agregadoG(vec2 punto,float huella){
    vec2 celda=floor(punto);
    vec3 semilla=fract(celda.xyx*vec3(.1031,.103,.0973));
    semilla+=dot(semilla,semilla.yzx+33.33);
    vec3 azar=fract((semilla.xxy+semilla.yzz)*semilla.zyx);
    vec2 d=fract(punto)-.229-.542*azar.xy;
    d.x+=d.y*(azar.x-.45)*1.164;
    d.y*=.697+azar.y*.69;
    float radio=.071+.197*azar.z;
    float piedra=1.-smoothstep(radio-huella,radio+huella,max(length(d)*.82,max(abs(d.x),abs(d.y))));
    vec3 tono=mix(vec3(.133,.117,.108),vec3(.51,.452,.418),azar.y);
    tono=mix(tono,vec3(1.22,1.19,1.125),step(.817,azar.x));
    return mix(vec3(1.),tono,piedra);
   }
  `+s.fragmentShader.replace('#include <opaque_fragment>',`
   vec2 pixelG=fwidth(pisoG);
   float pasoG=max(.0004,max(pixelG.x,pixelG.y));
   vec2 planoG=mat2(.8,.6,-.6,.8)*pisoG;
   vec3 gravilla=agregadoG(planoG*36.,clamp(pasoG*21.,.018,.421));
   vec3 finaG=agregadoG(pisoG*71.+vec2(.254,.371),clamp(pasoG*42.,.018,.421));
   vec3 mezclaG=mix(vec3(.943),gravilla,1.-smoothstep(.005,.024,pasoG));
   mezclaG*=mix(vec3(.968),.37+.63*finaG,1.-smoothstep(.004,.013,pasoG));
   float bordePiedra=1.-smoothstep(.001,.016+pasoG,bordeG);
   outgoingLight*=mezclaG*(1.+.113*bordePiedra*(1.-smoothstep(.006,.04,pasoG)));
   #include <opaque_fragment>
  `)
 }
 return material
}

// Espiga verdadera de rectángulos 2:1 en las dos entradas izquierdas.
// La puerta lateral tiene barro cuadrado. Los tres paños se dibujan juntos.
export function acabadoArcilla(material){
 material.customProgramCacheKey=()=>'acceso-arcilla-1'
 material.onBeforeCompile=s=>{
  const v='varying vec2 metrosPatio; varying float espigaPatio;\n'
  s.vertexShader=v+s.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   metrosPatio=position.xz;
   espigaPatio=uv.x;
  `)
  s.fragmentShader=v+`
   float tintaPatio(vec2 id){
    vec3 r=fract(id.xyx*vec3(.1031,.103,.0973));
    r+=dot(r,r.yzx+33.33);
    return fract((r.x+r.y)*r.z);
   }
  `+s.fragmentShader.replace('#include <opaque_fragment>',`
   vec2 pasoA=max(vec2(.0004),fwidth(metrosPatio));
   float escalaA=max(pasoA.x,pasoA.y);
   vec2 cuentaA=metrosPatio/.342;
   vec2 piezaA=floor(cuentaA),tamA=vec2(1.);
   float ladoA=.342;
   if(espigaPatio>.5){
    ladoA=.137;
    vec2 planoA=metrosPatio+vec2(.09,-5.937);
    cuentaA=.70710678*vec2(planoA.x+planoA.y,planoA.y-planoA.x)/ladoA;
    piezaA=floor(cuentaA);
    // Fases 0 y 1 comparten el ladrillo paralelo al primer eje.
    // La 3 empieza el perpendicular y la 2 es su segunda mitad.
    float faseA=mod(piezaA.x-piezaA.y,4.);
    if(faseA<2.){
     piezaA.x-=faseA;
     tamA.x=2.;
    }else{
     piezaA.y-=3.-faseA;
     tamA.y=2.;
    }
    pasoA=vec2(.70710678*(pasoA.x+pasoA.y));
   }
   vec2 relativoA=cuentaA-piezaA;
   vec2 cantoA=min(relativoA,tamA-relativoA)*ladoA;
   vec2 morteroA=clamp((.0047+.5*pasoA-cantoA)/pasoA,vec2(0.),vec2(1.));
   morteroA=min(morteroA,.0094/pasoA);
   float juntaA=morteroA.x+(1.-morteroA.x)*morteroA.y;
   float luzA=dot(sign(relativoA-tamA*.5)*(1.-smoothstep(vec2(.004),vec2(.011),cantoA)),vec2(.07,-.101));
   float bordeA=luzA*(1.-smoothstep(.002,.021,escalaA));
   float visibleA=1.-smoothstep(.22,.91,escalaA/ladoA);
   float polvoA=(tintaPatio(floor(metrosPatio*169.))-.5)*(1.-smoothstep(.003,.015,escalaA));
   float colorA=tintaPatio(piezaA);
   // Normalizar respecto al color de arcilla de la malla para que la
   // lechada y el ladrillo compartan las sombras y la luz de la escena.
   vec3 barroA=mix(vec3(.76,.678,.649),vec3(1.147,1.327,1.383),colorA);
   barroA*=1.+bordeA+.108*polvoA;
   vec3 finalA=mix(barroA,vec3(1.18,3.42,4.87),juntaA*.91);
   outgoingLight*=mix(vec3(.967,1.186,1.304),finalA,visibleA);
   #include <opaque_fragment>
  `)
 }
 return material
}

// Luz reflejada por el pavimento satinado de una entrada. La posición
// de la fuente se mide desde el centro del paño, en metros. Se refleja
// la ventana lateral del vestíbulo. No requiere otra cámara ni textura.
export function brilloPavimento(s){
 s.uniforms.solAdoquin=dia
 const vary='varying vec3 rayoB; varying float caraB;\n'
 s.vertexShader=vary+s.vertexShader.replace('#include <project_vertex>',`
  #include <project_vertex>
  mat4 mB=modelMatrix*instanceMatrix;
  vec3 vB=cameraPosition-(mB*vec4(transformed,1.)).xyz;
  rayoB=vec3(dot(vB,normalize(mB[0].xyz)),dot(vB,normalize(mB[1].xyz)),dot(vB,normalize(mB[2].xyz)));
  caraB=normal.y;
 `)
 s.fragmentShader=vary+'uniform float solAdoquin;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
  if(caraB>.9){
   vec3 ojoB=normalize(rayoB);
   float detalleB=1.-smoothstep(.017,.104,pixelB);
   vec2 pulsoB=vec2(indiceB,calB)-.5;
   vec2 rugosidadB=detalleB*(.036*pulsoB+.037*perfilB*sign(recorteB)+.007*granoB);
   vec3 norB=normalize(vec3(rugosidadB.x,1.,rugosidadB.y));
   vec3 reboteB=reflect(-ojoB,norB);
   float fresnelB=pow(clamp(1.-dot(norB,ojoB),0.,1.),4.);
   // Intersección de la dirección reflejada y el plano del umbral.
   float pasoB=(-6.46-patioUV.y)/min(-.04,reboteB.z);
   vec2 deltaB=vec2(patioUV.x,0.)+pasoB*reboteB.xy-vec2(-5.98,3.18);
   vec2 difB=max(abs(deltaB)-vec2(2.83,2.52),vec2(0.));
   float luzB=exp(-.42*dot(difB,difB))*(1.-smoothstep(-.29,-.08,reboteB.z));
   float nocheB=1.-smoothstep(.04,.66,solAdoquin);
   float satinadoB=(1.-juntaB*.94)*(.65+.24*indiceB+.15*granoB);
   vec3 reflejoB=mix(vec3(.038,.057,.075),vec3(.21,.314,.45),solAdoquin);
   reflejoB+=luzB*mix(vec3(.152,.153,.139),vec3(.68,.784,.738),nocheB);
   outgoingLight=outgoingLight*(1.-.12*satinadoB)+satinadoB*(.041+.41*fresnelB)*reflejoB;
  }
  #include <opaque_fragment>
 `)
}
