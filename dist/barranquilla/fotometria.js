// Profundidad de la cámara real, sin generar una segunda versión de las
// mallas. El mismo revelado sirve para la foto, la vista a pie y el carro.
import * as T from '../three.module.min.js'

const vert=`
 varying vec2 coord;
 void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}
`
export const frag=`
 varying vec2 coord;
 uniform sampler2D colorEscena,profundidad;
 uniform vec2 pixel,escala,centro,planos;
 uniform float muestras;
 float distanciaZ(vec2 uv){
  float d=texture2D(profundidad,uv).r;
  return planos.x*planos.y/(planos.y-d*(planos.y-planos.x));
 }
 vec3 posicion(vec2 uv){
  float z=distanciaZ(uv);
  return vec3((uv*2.-1.+centro)*escala,-1.)*z;
 }
 // Evita derivar la normal a través del borde de otra superficie.
 vec3 eje(vec3 p,vec2 delta){
  vec3 a=posicion(coord+delta)-p;
  vec3 b=p-posicion(coord-delta);
  return abs(a.z)<abs(b.z)?a:b;
 }
 float contacto(vec3 p){
  vec3 N=cross(eje(p,vec2(pixel.x,0.)),eje(p,vec2(0.,pixel.y)));
  N/=max(length(N),.00000001);
  float metro=max(.001,-2.*p.z*escala.y*pixel.y);
  float radio=clamp(-p.z*.092,.62,2.7);
  float alcance=clamp(radio/metro,3.,64.);
  float angulo=6.283185*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  vec2 dir=vec2(cos(angulo),sin(angulo));
  mat2 giro=mat2(-.737369,.67549,-.67549,-.737369);
  float suma=0.;
  for(int i=0;i<16;i++){
   if(float(i)>=muestras)break;
   float t=(float(i)+.65)/muestras;
   vec2 uv=coord+floor(dir*(1.+alcance*t*t)+.5)*pixel;
   vec3 r=posicion(uv)-p;
   float l2=max(dot(r,r),.000001);
   float efecto=max(0.,(dot(N,r)-.007)*inversesqrt(l2)-.075);
   suma+=efecto*(1.-smoothstep(.01,1.,l2/(radio*radio)));
   dir=giro*dir;
  }
  float sombra=suma/muestras;
  return 1.-min(.63,2.68*sombra)*(1.-smoothstep(44.,124.,-p.z));
 }
 void main(){
  vec3 c=texture2D(colorEscena,coord).rgb;
  vec3 p=posicion(coord);
  float luz=1.;
  if(-p.z<124.)luz=contacto(p);
  c*=mix(vec3(.07,.11,.18),vec3(1.),luz);
  // Compresión suave de luces, sin teñir los blancos de la señalización.
  float l=dot(c,vec3(.2126,.7152,.0722));
  c=mix(vec3(l),c,1.045);
  vec3 suave=max(c-vec3(.69),vec3(0.));
  c=min(c,vec3(.69))+.31*(1.-exp(-suave*4.65));
  c*=.882+.204*smoothstep(.045,.59,l);
  vec2 r=coord*2.-1.;
  c*=1.-.088*pow(dot(r,r)*.5,1.65);
  gl_FragColor=vec4(max(c,vec3(0.)),1.);
  #include <colorspace_fragment>
  gl_FragColor.rgb+=(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))-.5)/255.;
 }
`
export function revelado(renderer){
 const medidas=new T.Vector2(),paso=new T.Scene(),camara=new T.OrthographicCamera(-1,1,1,-1,0,2)
 const u={colorEscena:{value:null},profundidad:{value:null},muestras:{value:10}}
 for(const v of ['pixel','escala','centro','planos'])u[v]={value:new T.Vector2()}
 const shader=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:u,vertexShader:vert,fragmentShader:frag})
 const pantalla=new T.Mesh(new T.PlaneGeometry(2,2),shader)
 pantalla.frustumCulled=false;paso.add(pantalla)
 let destino,nivel=0,fallo=false
 function soltar(){
  destino?.dispose();destino=null
  u.colorEscena.value=u.profundidad.value=null
 }
 function dibujar(escena,cam,calidad){
  renderer.getDrawingBufferSize(medidas)
  const w=medidas.x,h=medidas.y
  // Respetar el modo fluido y el presupuesto de memoria de los móviles.
  if(!calidad||fallo||w*h>4800000||w<2||h<2){
   if(destino)soltar()
   renderer.render(escena,cam);return
  }
  if(!destino||destino.width!==w||destino.height!==h||nivel!==calidad){
   soltar();nivel=calidad
   const muestras=Math.min(renderer.capabilities.maxSamples||0,calidad===2&&w*h<2800000?4:2)
   destino=new T.WebGLRenderTarget(w,h,{
    samples:muestras,depthBuffer:true,depthTexture:new T.DepthTexture(w,h,T.UnsignedIntType),
    generateMipmaps:false,colorSpace:T.SRGBColorSpace,stencilBuffer:false
   })
   u.colorEscena.value=destino.texture
   u.profundidad.value=destino.depthTexture
   u.pixel.value.set(1/w,1/h);u.muestras.value=nivel===2?16:10
   renderer.setRenderTarget(destino)
   const gl=renderer.getContext()
   if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE){
    fallo=true;renderer.setRenderTarget(null);soltar();renderer.render(escena,cam);return
   }
  }
  const m=cam.projectionMatrix.elements
  u.escala.value.set(1/m[0],1/m[5]);u.centro.value.set(m[8],m[9])
  u.planos.value.set(cam.near,cam.far)
  renderer.setRenderTarget(destino)
  renderer.render(escena,cam)
  renderer.setRenderTarget(null)
  renderer.render(paso,camara)
 }
 return dibujar
}
