// Las torres se dibujan por grupos mientras se prepara cada manzana.
// Dos bytes por bloque permiten conservar sus plantas y variar la modulación.
// Los atributos del cubo y el material siguen siendo comunes a toda la ciudad.
export function plantasVisibles(b){
 if(b.filas!==undefined)return b.filas
 if(!(b.h>=12)||b.porteria||b.tipo==='bodega')return 0
 const n=b.pisosVisuales||b.pisos
 // Un bloque con retranqueos puede ocupar solo una parte de la altura total.
 if(Number.isInteger(n)&&n>0&&b.h/n>=2.55&&b.h/n<=5.2)return n
 return Math.round(b.h/3.12)
}
export function volumenesLejanos(T,cubo,material,bloques){
 const g=new T.BufferGeometry()
 g.setIndex(cubo.index)
 for(const k of ['position','uv','normal'])g.setAttribute(k,cubo.attributes[k])
 const datos=new Uint8Array(bloques.length*2)
 for(let i=0;i<bloques.length;i++){
  const b=bloques[i]
  datos[2*i]=Math.min(255,plantasVisibles(b))
  datos[2*i+1]=(b.semilla>>>11)&255
 }
 g.setAttribute('ritmoLejano',new T.InstancedBufferAttribute(datos,2))
 return new T.InstancedMesh(g,material,bloques.length)
}
export function acabadoLejano(material){
 const noche={value:0}
 material.userData.anochecer=noche
 material.customProgramCacheKey=()=>'qv-horizonte-1'
 material.onBeforeCompile=s=>{
  s.uniforms.nocheLejana=noche
  const varying='varying vec4 bandaLejana;\n'
  s.vertexShader=varying+'attribute vec2 ritmoLejano;\n'+s.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   float anchoQV=abs(normal.x)>.5?length(instanceMatrix[2].xyz):length(instanceMatrix[0].xyz);
   float semQV=ritmoLejano.y/256.;
   float columnasQV=max(1.,floor(anchoQV/(2.9+semQV*1.4)+.5));
   float muroQV=(abs(normal.y)<.5&&anchoQV>4.5&&ritmoLejano.x>.5)?1.:0.;
   bandaLejana=vec4(uv*vec2(columnasQV,ritmoLejano.x),semQV,muroQV);
  `)
  s.fragmentShader=varying+`
   uniform float nocheLejana;
   // Una hilera subpíxel tiende al área cubierta. Evita destellos al conducir.
   float franjaQV(float u,float medio,float anchoPixel){
    float a=max(.001,anchoPixel*.55);
    float corte=1.-smoothstep(medio-a,medio+a,abs(fract(u)-.5));
    return mix(corte,medio*2.,smoothstep(.31,.86,anchoPixel));
   }
  `+s.fragmentShader.replace('#include <opaque_fragment>',`
   vec2 pasoQV=fwidth(bandaLejana.xy);
   if(bandaLejana.w>.5){
    vec2 pQV=bandaLejana.xy;
    float sQV=bandaLejana.z;
    float anchoVanoQV=sQV<.42?.33:.426;
    float vanoQV=franjaQV(pQV.x,anchoVanoQV,pasoQV.x)*franjaQV(pQV.y-.034,.308,pasoQV.y);
    float losaQV=franjaQV(pQV.y+.475,.055,pasoQV.y);
    float sombraQV=franjaQV(pQV.y-.41,.076,pasoQV.y);
    float nitidezQV=1.-smoothstep(.23,.65,max(pasoQV.x,pasoQV.y));
    vec2 indiceQV=floor(pQV);
    float cuartoQV=fract(dot(indiceQV,vec2(.319,.713))+sQV*7.+fract(indiceQV.x*indiceQV.y*.137));
    vec3 ambienteQV=mix(vec3(.118,.209,.273),vec3(.014,.023,.048),nocheLejana);
    vec3 cristalQV=mix(outgoingLight*.24,ambienteQV,.68)*mix(.92,.57+cuartoQV*.7,nitidezQV);
    float encendidaQV=mix(.16,step(.84,cuartoQV),nitidezQV);
    cristalQV+=vec3(.73,.395,.163)*nocheLejana*encendidaQV;
    outgoingLight*=1.+losaQV*.19-sombraQV*.28;
    outgoingLight=mix(outgoingLight,cristalQV,vanoQV*.86);
   }
   #include <opaque_fragment>
  `)
 }
 return material
}
