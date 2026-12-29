import {reflejoLocal,uniformesReflejos} from './reflejoLocal.js'
// Materiales de fachada a escala métrica. La textura se ancla al plano de
// cada pared. El vidrio simula cielo y edificios cercanos según el ángulo.
const dia={value:1},tarde={value:.5}
export function luzVidrios(d,t){dia.value=d;tarde.value=t}
export function acabadoLocal(material,soloVidrio=false){
 material.customProgramCacheKey=()=>soloVidrio?'panos-buenavista-2':'frente-urbano-2'
 material.onBeforeCompile=s=>{
  uniformesReflejos(s.uniforms)
  s.uniforms.solNorte=dia
  s.uniforms.ocasoNorte=tarde
  const varian='varying vec3 frentePos; varying vec3 frenteNormal; varying vec3 frenteLocal; varying float frenteClase; varying vec3 tamCara; varying vec3 localNormal;\n'
  s.vertexShader=varian+s.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   vec4 pf=vec4(transformed,1.);
   vec3 nf=normal;
   frenteClase=1.;
   frenteLocal=position; tamCara=vec3(0.); localNormal=normal;
   #ifdef USE_INSTANCING
    pf=instanceMatrix*pf;
    nf=normalize(mat3(instanceMatrix)*normal);
    vec3 tam=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
    frenteLocal=position*tam; tamCara=tam;
    vec3 tinta=instanceColor;
    bool pano=tinta.b>tinta.r*1.22 && tinta.b>tinta.g*.93 && tinta.b>.045 && tinta.g>tinta.b*.31 && min(tam.x,tam.z)<.55 && tam.y>.37 && max(tam.x,tam.z)>.41;
    bool ladrillo=tinta.r>tinta.g*1.92 && tinta.r<.66 && tinta.g>tinta.b*1.18 && tam.y>.36;
    bool madera=ladrillo&&min(tam.x,tam.z)<.235&&max(tam.x,tam.z)<2.75&&tam.y>1.45&&tam.y<3.4&&tinta.r<.31;
    frenteClase=pano?1.:(madera?3.:(ladrillo?2.:0.));
   #endif
   frentePos=(modelMatrix*pf).xyz;
   frenteNormal=normalize(mat3(modelMatrix)*nf);
  `)
  s.fragmentShader=reflejoLocal+varian+`
   uniform float solNorte;
   uniform float ocasoNorte;
   float semillaFrente(vec2 v){vec3 p=fract(v.xyx*vec3(.1031,.103,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
  `+s.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 dirF=normalize(frentePos-cameraPosition);
   vec3 pared=normalize(frenteNormal);
   vec2 perfil=vec2(dot(frentePos.xz,vec2(pared.z,-pared.x)),frentePos.y);
   float escalaF=max(fwidth(perfil.x),fwidth(perfil.y));
   float ruidoF=semillaFrente(floor(perfil*59.))-.5;
   // Distancias en metros hasta los cuatro bordes del propio paño.
   vec2 tamF=vec2(abs(localNormal.z)*tamCara.x+abs(localNormal.x)*tamCara.z,tamCara.y);
   vec2 locF=vec2(dot(frenteLocal.xz,vec2(localNormal.z,-localNormal.x)),frenteLocal.y);
   vec2 bordeF=max(vec2(0.),.5*tamF-abs(locF));
   float nitido=1.-smoothstep(.033,.16,escalaF);
   float anchoF=max(.001,escalaF);
   float cantoF=min(bordeF.x,bordeF.y);
   float tieneF=step(.15,min(tamF.x,tamF.y));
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
     cielo=mix(cielo,mix(vec3(1.,.48,.33),vec3(.13,.18,.53),smoothstep(.01,.48,altura)),ocasoNorte*.91);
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
     float solV=.16+.84*solNorte;
     vec3 vidrio=mix(outgoingLight*.46,fondo*solV+outgoingLight*.17,queda*.74)
       +reflejado*factor*vec3(.68,.89,1.)*solV;
     float interior=0.;
     if(qvZona.w>.5 && vivienda>.1 && tieneF>.5 && anchoF<.09 && tamF.x<7.){
      interior=vivienda*(1.-smoothstep(.027,.09,anchoF))*smoothstep(.30,.69,frente);
      vec3 sala=habitacionQV(puntoV,luzV,direccion/max(.19,frente),habitacion,solNorte);
      vidrio=mix(vidrio,sala*.72+outgoingLight*.11+reflejado*factor*vec3(.68,.89,1.)*solV,interior);
     }
     vidrio+=vec3(.065,.068,.062)*persiana*(.21+.79*solNorte)*queda;
     float encendida=step(.71,semillaFrente(floor(perfil*vec2(.26,.3))));
     vidrio+=vec3(.78,.402,.164)*encendida*(1.-interior)*(1.-solNorte)*(.32+panel*.33);
     vidrio*=1.-.34*division*queda;
     vidrio*=1.-.52*queda*(1.-smoothstep(.001,.096,cantoF));
     vidrio+=vec3(.057,.068,.073)*queda*(1.-smoothstep(.003,.016,cantoF));
     outgoingLight=vidrio;
    }else if(frenteClase>2.5){
     float veteado=locF.x+.007*sin(locF.y*5.63)+.004*sin(locF.y*1.12+locF.x*9.07);
     float juntaM=abs(fract((locF.y+.5*tamF.y)*5.57)-.5);
     float ranura=smoothstep(.456,.48,juntaM);
     float vetaM=.39*sin(veteado*93.)+.57*cos(veteado*213.)+.41*cos(57.*veteado);
     outgoingLight*=1.+nitido*(.081*vetaM+.063*ruidoF-.27*ranura);
    }else if(frenteClase>1.5){
     vec2 bal=perfil*vec2(3.68,10.8);
     bal.x+=.5*mod(floor(bal.y),2.);
     vec2 costura=abs(fract(bal)-.5);
     float mezcla=smoothstep(.1,.28,escalaF);
     float ladrillo=semillaFrente(floor(bal));
     vec2 eF=fract(bal);
     float junta=smoothstep(.425,.47,costura.y)+smoothstep(.458,.496,costura.x);
     float filo=(smoothstep(.05,.096,eF.y)-smoothstep(.096,.18,eF.y))
      -(smoothstep(.74,.9,eF.y)-smoothstep(.9,.97,eF.y));
     outgoingLight*=1.+filo*.18*(1.-smoothstep(.008,.035,escalaF));
     outgoingLight*=1.+(1.-mezcla)*((ladrillo-.5)*.28+junta*.19+ruidoF*.09-.053);
    }else{
     // Estuco y juntas sutiles. Atenuar antes de que el detalle sea subpíxel.
     float cerca=1.-smoothstep(.029,.09,escalaF);
     float marcas=semillaFrente(floor(perfil*vec2(21.,2.5)));
     float semitono=semillaFrente(floor(perfil*vec2(1.3,.45)));
     float surco=semillaFrente(floor(vec2(perfil.x*8.4,perfil.y*.21)));
     float gotera=(1.-smoothstep(0.,.28+surco*.91,.5*tamF.y-locF.y))*surco;
     float zocalo=1.-smoothstep(.0,.33,locF.y+tamF.y*.5);
     outgoingLight*=1.+cerca*(ruidoF*.092+(marcas-.5)*.032)-tieneF*nitido*(.072*gotera+.119*zocalo);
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
   #include <opaque_fragment>
  `)
 }
 return material
}
