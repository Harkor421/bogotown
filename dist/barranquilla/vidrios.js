// Materiales de fachada a escala métrica. La textura se ancla al plano de
// cada pared. El vidrio simula cielo y edificios cercanos según el ángulo.
const dia={value:1},tarde={value:.5}
export function luzVidrios(d,t){dia.value=d;tarde.value=t}
export function acabadoLocal(material,soloVidrio=false){
 material.customProgramCacheKey=()=>soloVidrio?'panos-buenavista':'frente-urbano'
 material.onBeforeCompile=s=>{
  s.uniforms.solNorte=dia
  s.uniforms.ocasoNorte=tarde
  const varian='varying vec3 frentePos; varying vec3 frenteNormal; varying vec3 frenteLocal; varying float frenteClase;\n'
  s.vertexShader=varian+s.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   vec4 pf=vec4(transformed,1.);
   vec3 nf=normal;
   frenteClase=1.;
   frenteLocal=position;
   #ifdef USE_INSTANCING
    pf=instanceMatrix*pf;
    nf=normalize(mat3(instanceMatrix)*normal);
    vec3 tam=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
    frenteLocal=position*tam;
    vec3 tinta=instanceColor;
    bool pano=tinta.b>tinta.r*1.22 && tinta.b>tinta.g*.93 && tinta.b>.045 && tam.y>.37 && max(tam.x,tam.z)>.41;
    bool ladrillo=tinta.r>tinta.g*1.92 && tinta.r<.66 && tinta.g>tinta.b*1.18 && tam.y>.36;
    frenteClase=pano?1.:(ladrillo?2.:0.);
   #endif
   frentePos=(modelMatrix*pf).xyz;
   frenteNormal=normalize(mat3(modelMatrix)*nf);
  `)
  s.fragmentShader=varian+`
   uniform float solNorte;
   uniform float ocasoNorte;
   float semillaFrente(vec2 v){vec3 p=fract(v.xyx*vec3(.1031,.103,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
  `+s.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 dirF=normalize(frentePos-cameraPosition);
   vec3 pared=normalize(frenteNormal);
   vec2 perfil=vec2(dot(frentePos.xz,vec2(pared.z,-pared.x)),frentePos.y);
   float escalaF=max(fwidth(perfil.x),fwidth(perfil.y));
   float ruidoF=semillaFrente(floor(perfil*59.))-.5;
   if(abs(pared.y)<.3){
    if(frenteClase>.5&&frenteClase<1.5){
     vec3 reflejo=reflect(dirF,pared);
     float frente=abs(dot(dirF,pared));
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
     vec3 reflejado=mix(cielo,edificios,linea);
     float persiana=step(.72,panel)*(.84+.16*cos(perfil.x*41.));
     float factor=clamp(.22+.65*pow(1.-frente,3.)+.044*panel,0.,.86);
     vec3 vidrio=outgoingLight*.68+reflejado*factor*vec3(.47,.76,.94)*(.16+.84*solNorte);
     vidrio+=vec3(.058,.062,.063)*persiana*(.21+.79*solNorte);
     float encendida=step(.71,semillaFrente(floor(perfil*vec2(.26,.3))));
     vidrio+=vec3(.78,.402,.164)*encendida*(1.-solNorte)*(.32+panel*.33);
     outgoingLight=vidrio;
    }else if(frenteClase>1.5){
     vec2 bal=perfil*vec2(3.68,10.8);
     bal.x+=.5*mod(floor(bal.y),2.);
     vec2 costura=abs(fract(bal)-.5);
     float mezcla=smoothstep(.1,.28,escalaF);
     float ladrillo=semillaFrente(floor(bal));
     float junta=smoothstep(.425,.47,costura.y)+smoothstep(.458,.496,costura.x);
     outgoingLight*=1.+(1.-mezcla)*((ladrillo-.5)*.28+junta*.19+ruidoF*.09-.053);
    }else{
     // Estuco y juntas sutiles. Atenuar antes de que el detalle sea subpíxel.
     float cerca=1.-smoothstep(.029,.09,escalaF);
     float marcas=semillaFrente(floor(perfil*vec2(21.,2.5)));
     outgoingLight*=1.+cerca*(ruidoF*.069+(marcas-.5)*.025);
    }
   }
   #include <opaque_fragment>
  `)
 }
 return material
}
