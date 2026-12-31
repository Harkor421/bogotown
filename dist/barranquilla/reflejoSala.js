// El origen en el rincón de la sala y los volúmenes coinciden con
// rioSala59B. El reflejo se resuelve sobre la losa sin cámara adicional.
export function reflejarSala(material){
 const preparar=material.onBeforeCompile
 material.customProgramCacheKey=()=>'piso-sala-59b-1'
 material.onBeforeCompile=shader=>{
  preparar(shader)
  shader.fragmentShader=`
   float mueble59(vec2 p,vec3 r,vec3 lo,vec3 hi){
    vec3 origen=vec3(p.x,0.,p.y);
    vec3 inv=1./mix(vec3(.0001),r,step(vec3(.0001),abs(r)));
    vec3 a=(lo-origen)*inv,b=(hi-origen)*inv;
    vec3 t=min(a,b),u=max(a,b);
    float cerca=max(t.x,max(t.y,t.z)),lejos=min(u.x,min(u.y,u.z));
    float borroso=.05+.048*min(10.,max(0.,cerca));
    return smoothstep(-borroso,borroso,lejos-max(.001,cerca))*(1.-smoothstep(2.7,5.4,cerca));
   }
   float sombra59(vec2 p,vec2 centro,vec2 mitad){
    vec2 d=max(vec2(0.),abs(p-centro)-mitad);
    return exp(-15.*length(d));
   }
  `+shader.fragmentShader
   .replace('float bandaP=izquierda?1.08:1.226;',`
    float bandaP=-1.;
    float ladoV=abs(muestra.x+2.187);
    perfilP=smoothstep(.02-blandoP,.02+blandoP,min(ladoV,abs(muestra.x+.905)));
   `)
   .replace('#include <opaque_fragment>',`
   vec2 u59=inicioPiso;
   float luz59=1.-smoothstep(.04,.092,length(fwidth(u59)));
   if(luz59>.001){
    float mesa59=mueble59(u59,rPiso,vec3(1.99,.07,1.61),vec3(3.36,.409,3.19));
    float sofa59=max(mueble59(u59,rPiso,vec3(.54,.063,.91),vec3(1.64,.621,3.26)),
                     mueble59(u59,rPiso,vec3(1.16,.06,.277),vec3(4.22,.616,1.28)));
    float banco59=mueble59(u59,rPiso,vec3(2.41,.087,3.91),vec3(3.44,.412,4.453));
    float patas59=0.,sillas59=0.;
    for(int i=0;i<2;i++){
     float z59=i==0?3.151:1.97;
     vec3 c59=vec3(4.543,0.,z59);
     sillas59=max(sillas59,mueble59(u59,rPiso,c59+vec3(-.36,.307,-.39),c59+vec3(.36,.491,.39)));
     for(int j=0;j<4;j++){
      vec3 pie59=c59+vec3(j<2?-.35:.35,0.,(j==0||j==2)?-.368:.368);
      patas59=max(patas59,mueble59(u59,rPiso,pie59-vec3(.029,0.,.029),pie59+vec3(.029,.314,.029)));
     }
    }
    float pieMesa59=sombra59(u59,vec2(2.679,2.394),vec2(.612,.717));
    float pieBanco59=sombra59(u59,vec2(2.922,4.171),vec2(.481,.227));
    float ocl59=max(pieMesa59,.63*pieBanco59);
    float oscuro59=max(mesa59,max(.53*sillas59,patas59));
    float claro59=max(sofa59,.81*banco59);
    vec3 reflejo59=mix(outgoingLight,outgoingLight*vec3(.94,.902,.863)+vec3(.04,.036,.031)*diaPulido,claro59*.62);
    reflejo59*=mix(vec3(1.),vec3(.534,.491,.474),oscuro59);
    outgoingLight=mix(outgoingLight,reflejo59*(1.-.48*ocl59),luz59*juntasP);
   }
   #include <opaque_fragment>
  `)
 }
 return material
}
