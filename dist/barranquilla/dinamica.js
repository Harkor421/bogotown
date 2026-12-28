import {rasante,cota} from './terreno.js'
import {rodar,cotaVial} from './suspension.js'
import {limites} from './geografia.js'
const {abs,sin,cos,min,max,hypot,PI}=Math
const cifras={taxi:[43,7,2.68,.9],auto:[69,11,2.69,.98],bus:[28,3.2,6.4,1.3],moto:[52,10,1.8,.46],bici:[12,3.8,1.3,.39]}
export const cercaDe=(a,b)=>hypot(a.x-b.x,a.z-b.z)
export const acotar=(x,a,b)=>min(b,max(a,x))
export function acortar(a){return Math.atan2(sin(a),cos(a))}
export function mover(p,dt,k,entorno,trafico,avisar){
 const gas=(k.KeyW||0)-(k.KeyS||0),giro=(k.KeyD||0)-(k.KeyA||0),freno=k.Space,antes=p.v
 const avion=p.tipo==='avion',pie=p.tipo==='pie'
 const x0=p.x,z0=p.z
 let r=.33,x=p.x,z=p.z,a=p.a
 if(pie){
  const avance=k.ShiftLeft||k.ShiftRight?6.9:3.25,m=avance/max(1,hypot(gas,giro))
  p.v=hypot(gas,giro)*m;p.salto-=18*dt
  const piso=p.suelo?.(p.x,p.z,p.piso)??cotaVial(p.x,p.z)
  p.piso=piso;p.y=max(piso,p.y+p.salto*dt);if(p.y===piso)p.salto=freno?6.7:0
  a+=((k.ArrowRight||0)-(k.ArrowLeft||0))*dt*1.9
  if(p.v>0)p.cuerpo=a+Math.atan2(giro,gas)
  x+=(gas*sin(a)+giro*cos(a))*m*dt;z+=(-gas*cos(a)+giro*sin(a))*m*dt
 }else if(avion){
  p.v=acotar(p.v+(gas*18-(freno?38:0)-1.1)*dt,0,95)
  p.inclinacion+=(giro*.43-p.inclinacion)*min(1,dt*3)
  a+=giro*dt*(p.y>2?.53:min(.84,p.v*.08))
  const elevar=k.ArrowUp||k.KeyQ,descender=k.ArrowDown||k.KeyZ
  const ang=elevar?.42:descender?-.35:p.v<19?-.24:p.y<23&&gas>0?.29:0
  p.cabeceo+=((p.v>18||ang<0?ang:0)-p.cabeceo)*min(1,dt*3)
  p.y=acotar(p.y+p.v*sin(p.cabeceo)*dt-(p.v<15?5:0)*dt,0,1250)
  x+=sin(a)*p.v*dt;z-=cos(a)*p.v*dt;r=1.8
 }else{
  const [tope,acc,entre,radio]=cifras[p.tipo];r=radio
  const pendiente=rasante(x,z,a,3)
  p.v+=gas*(gas*p.v<0?15:acc)*dt
  if(gas||abs(p.v)>.06)p.v-=dt*9.81*pendiente/Math.sqrt(1+pendiente*pendiente)
  p.v-=Math.sign(p.v)*min(abs(p.v),dt*((freno?23:gas?.24:1.25)+.0025*p.v*p.v))
  p.v=acotar(p.v,-min(12,tope*.4),tope)
  p.giro+=(giro-p.giro)*min(1,dt*8)
  const giroMax=(p.tipo==='bus'?.66:.55)/(1+.0058*p.v*p.v)
  a+=p.v*dt*Math.tan(p.giro*giroMax)/entre*(freno?1.48:1)
  x+=sin(a)*p.v*dt;z-=cos(a)*p.v*dt
 }
 const bloqueado=(u,v)=>u<limites[0]||v<limites[1]||u>limites[2]||v>limites[3]||
   entorno.bloqueo(u,v,r,p.y,p.tipo)||(p.y<2&&trafico.choque(u,v,r))
 const frente=pie||avion?0:Math.sign(p.v)*(p.tipo==='bus'?4.65:p.tipo==='moto'||p.tipo==='bici'?.45:1.12)
 if(bloqueado(x,z)||(frente&&bloqueado(x+sin(a)*frente,z-cos(a)*frente))){
  if(pie){
   if(!bloqueado(x,p.z))p.x=x
   else if(!bloqueado(p.x,z))p.z=z
   p.a=acortar(a)
  }else if(avion&&p.y>1){p.a=a;p.v=max(0,p.v-20*dt);p.y+=min(1,dt*20)}
  else{p.v=abs(antes)>2?-antes*.18:0;if(abs(antes)>8)avisar('golpe')}
 }else{
  if(avion&&p.y>0)p.y=max(0,p.y+cota(x0,z0)-cota(x,z))
  p.x=x;p.z=z;p.a=acortar(a)
 }
 if(!pie&&!avion)rodar(p,dt,x0,z0,true)
}
export function efectos(){
 let audio,motor,volumen,activo=false
 function tono(f,d,tipo,g){
  if(!activo)return
  const o=audio.createOscillator(),v=audio.createGain(),t=audio.currentTime
  o.type=tipo;o.frequency.value=f;v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.0001,t+d)
  o.connect(v).connect(audio.destination);o.start();o.stop(t+d+.01)
 }
 return {
  alternar(){
   if(!audio){
    audio=new AudioContext();motor=audio.createOscillator();motor.type='sawtooth';volumen=audio.createGain();volumen.gain.value=0
    const filtro=audio.createBiquadFilter();filtro.frequency.value=215
    motor.connect(filtro).connect(volumen).connect(audio.destination);motor.start()
   }
   activo=!activo;if(activo)audio.resume();else audio.suspend()
   return activo
  },
  pito(tipo){tono(tipo==='bici'?1050:390,.31,'square',.04);tono(tipo==='bici'?1680:510,.36,'sine',.065)},
  golpe(){tono(57,.22,'triangle',.23)},
  actualizar(p,pausa){
   if(!activo)return
   const t=audio.currentTime
   motor.frequency.setTargetAtTime(36+abs(p.v)*(p.tipo==='moto'?4:2.7),t,.1)
   volumen.gain.setTargetAtTime(pausa||p.tipo==='pie'||p.tipo==='bici'?0:.024+min(.04,abs(p.v)*.0015),t,.07)
  }
 }
}
