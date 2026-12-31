// Calle 86, lado par. Distancias, plantas y comparación de las fotos de
// Coninsa y Duville en source/barranquilla/norte/rioCalle86.md.
const {sin,cos,PI,atan2,hypot}=Math
const poniente=[-1660.5,-1507.8,-2.27129,[
 [-15.3,-11.17],[-15.19,8.36],[-11.64,8.38],[-11.72,6.74],[-1.34,6.63],[-1.34,8.19],
 [2.71,8.18],[2.74,11.16],[9.41,11.16],[9.29,.93],[15.32,.95],[15.22,-11.27]]]
const esquina=[-1643,-1530.5,-2.24554,[[12.73,-10.82],[-12.9,-10.68],[-12.71,10.68],[12.9,10.68]]]
const punto=([x,z,a],u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
const arcilla=0xb8553c,quemado=0x913f32,teja=0xad4b39,aluminio=0xd3d0c4
const humo=0x35515e,sombra=0x263846,marco=0x434543,piedra=0xb2a99a
const pizarra=0x243b5b,azul=0x294f7e,crema=0xdac6ae
// Seis niveles. El zócalo corrige la pendiente y no añade otra planta.
const base=1.14,paso=3.12,H=19.86
function bloque(d,p){
 const [X,Z,A,P]=p
 d.orientar(X,Z,A)
 function extrusion(y,alto,tono,textura){
  d.superficie(0,y,0,'Contorno de la calle 86',T=>{
   const f=new T.Shape()
   P.forEach(([x,z],j)=>j?f.lineTo(x,-z):f.moveTo(x,-z))
   f.closePath()
   const geometria=new T.ExtrudeGeometry(f,{depth:alto,bevelEnabled:false})
   geometria.rotateX(-PI/2)
   return {geometria,arcilla:textura}
  },tono)
 }
 extrusion(-1.09,base+1.091,piedra,false)
 extrusion(base,H-base-.008,undefined,true)
 extrusion(H-.012,.107,0xb4a699,false)
 // Núcleo de color para conservar la misma silueta a distancia.
 d.caja(0,H/2,-1.446,8.022,H,8.039,0,arcilla)
 function cara(i){
  const [x,z]=P[i],[u,v]=P[(i+1)%P.length],a=atan2(z-v,u-x),l=hypot(u-x,v-z)
  function c(r,y,b,w,h,f,t,acabado){
   d.caja(x+r*cos(a)+b*sin(a),y,z-r*sin(a)+b*cos(a),w,h,f,a,t,acabado)
  }
  function vano(r,y,w,h,t=humo){
   c(r,y,.042,w+.167,h+.141,.124,quemado)
   c(r,y,.127,w,h,.057,t)
   c(r,y-h/2-.076,.126,w+.26,.102,.266,0xb6927b)
   if(!d.detalle)return
   const n=Math.ceil(w/.957)
   for(let j=1;j<n;j++)c(r+(j/n-.5)*w,y,.155,.044,h,.039,aluminio)
   c(r,y+h*.235,.164,w,.047,.037,marco)
  }
  function eje(r,w,h=1.411,sube=0,primero=0){
   for(let j=primero;j<6;j++)vano(r,base+paso*j+1.625+sube,w,h,(j+Math.floor(r))%3?humo:sombra)
  }
  function balcon(r,w){
   for(let j=1;j<6;j++){
    const y=base+paso*j
    vano(r,y+1.242,w-.602,2.22,j%2?humo:sombra)
    c(r,y+.123,.633,w,.203,1.349,crema,'lavado')
    c(r,y+.497,1.211,w-.063,.557,.201,teja)
    c(r,y+1.203,1.241,w,.064,.079,marco)
    for(const s of [-1,1]){
     c(r+s*(w-.17)/2,y+.614,.608,.169,.962,1.232,quemado)
     c(r+s*(w-.17)/2,y+1.195,.613,.064,.071,1.252,marco)
    }
    if(d.detalle)for(let k=0;k<=12;k++)c(r+w*(k/12-.5),y+.973,1.237,.029,.434,.038,marco)
   }
   c(r,H-.22,.635,w+.23,.259,1.484,teja)
  }
  return {l,c,vano,eje,balcon}
 }
 P.forEach((_,i)=>{
  const {l,c}=cara(i)
  c(l/2,H+.315,-.022,l,.594,.207,quemado)
  c(l/2,H+.664,-.022,l+.067,.104,.263,0x9d6752)
  if(d.detalle)c(l/2,base-.093,.083,l,.149,.21,0xc1aa97)
 })
 return cara
}
// Remates azules visibles sobre el arbolado. El uso interior se desconoce.
function remate(d,x,z,w,f,alto){
 const y=H+.079
 d.caja(x,y+.61,z,w,1.22,f,0,pizarra)
 d.caja(x,y+.61+alto/2,z,w,alto-1.22,f,0,azul)
 d.caja(x,y+alto-.056,z,w+.189,.126,f+.191,0,pizarra)
 for(const s of [-1,1]){
  d.caja(x+s*w/2,y+alto/2,z,.083,alto,f-.181,0,pizarra)
  d.caja(x,y+alto*.187,z+s*f/2,w+.062,.083,.111,0,pizarra)
  d.caja(x,y+alto*.785,z+s*f/2,w+.062,.083,.111,0,pizarra)
 }
 if(d.detalle)for(let j=1;j<8;j++){
  d.caja(x,y+j*alto/8,z-f/2,w,.051,.052,0,0x365a84)
  d.caja(x-w/2-.042,y+j*alto/8,z,.05,.046,f,0,0x34517b)
 }
}
function portal(d,x,z,esquina){
 const b=(u,y,v,w,h,f,t,acabado)=>d.caja(x+u,y,z+v,w,h,f,0,t,acabado)
 b(0,2.491,.063,4.21,2.833,.196,marco)
 for(const u of [-1.532,-.514,.514,1.532]){
  b(u,2.483,.175,.963,2.623,.091,0x3f5968)
  if(d.detalle)b(u,2.965,.243,.962,.057,.039,aluminio)
 }
 for(const s of [-1,1]){
  b(s*2.165,2.214,1.71,.376,3.839,.431,quemado)
  b(s*.157,2.332,.292,.043,.613,.072,aluminio)
 }
 b(0,4.077,1.037,5.148,.251,2.266,teja)
 b(0,3.932,.99,4.971,.073,2.174,crema)
 const pasos=esquina?7:9
 for(let k=0;k<pasos;k++)b(0,base-1.044-k*.153,.366+k*.404,4.68,2.087,.416,piedra,'lavado')
 for(const s of [-1,1]){
  const u=x+s*2.083
  d.viga(u,base+.918,z+.397,u,base+.918-(pasos-1)*.153,z+.397+(pasos-1)*.404,.041,marco)
  for(let j=0;j<pasos;j+=2)b(s*2.083,base+.451-j*.153,.397+j*.404,.054,.932,.059,marco)
 }
 const inicio=z+.372+pasos*.404
 d.adoquin(x,(inicio+20.48)/2,4.75,20.48-inicio,0xb4aa9b)
}
function seto(d,x,z,w,y){
 d.caja(x,y-.579,z,w,1.128,1.18,0,0xad735b,'lavado')
 d.caja(x,y,z,w-.111,.041,1.024,0,0x584537)
 const n=Math.ceil(w/.54)
 for(let j=0;j<n;j++){
  const u=x+w*((j+.5)/n-.5),alto=.731+.224*sin(7*j+z)
  d.mata(u,y+.026,z,alto,j,0x486b38)
  if(d.detalle)d.mata(u,y+.022,z+.25,alto*.762,j+.756,0x688746)
 }
}
function cuarenta(d){
 const cara=bloque(d,poniente)
 const f=cara(3)
 f.eje(1.656,1.899)
 f.eje(8.782,1.809)
 f.balcon(5.172,3.841)
 portal(d,-6.51,6.73,false)
 cara(1).eje(1.84,1.358)
 cara(5).eje(1.991,1.566)
 const g=cara(7)
 g.eje(1.951,2.178)
 g.eje(4.992,1.626)
 g.c(3.543,10.233,.101,.296,19.621,.327,quemado)
 cara(8).eje(4.884,1.277)
 cara(9).eje(3.006,1.991)
 cara(10).eje(5.192,1.581)
 // Fondo orientado al parque, entre la hendidura y el cuerpo de esquina.
 const t=cara(11)
 for(const r of [2.871,11.412,20.772,27.381])t.eje(r,1.267,1.157)
 for(const r of [5.343,14.749,23.184])t.eje(r,.612,.734,.27)
 for(const r of [8.512,17.558,25.653])t.c(r,10.309,.11,.433,19.976,.344,quemado)
 remate(d,-3.526,-3.147,5.59,5.638,4.548)
 seto(d,-11.66,11.341,4.736,.193)
 seto(d,4.677,14.484,8.575,.561)
 d.orientar()
}
function sesenta(d){
 const cara=bloque(d,esquina),f=cara(2)
 portal(d,.038,10.69,true)
 for(const r of [2.161,8.519,17.129,23.381])f.eje(r,2.039)
 for(const r of [5.441,20.148])f.balcon(r,3.56)
 for(const r of [10.199,15.409])f.c(r,10.487,.183,.466,19.207,.503,quemado)
 f.eje(12.823,2.692,1.728,-.17,1)
 const l=cara(1)
 // Lateral de ladrillo hacia la 64. Se ve el borde alto y un corte oscuro.
 for(const r of [2.628,8.385,13.742,18.715])l.eje(r,1.517,1.243)
 for(const r of [5.577,15.84])l.eje(r,.789,.772,.271)
 l.c(11.381,10.551,.118,.804,19.879,.288,0x713e36)
 for(const r of [10.78,11.99])l.c(r,10.487,.229,.456,20.112,.587,teja)
 const t=cara(0)
 for(const r of [2.68,10.203,16.734,22.947])t.eje(r,1.308,1.316)
 for(const r of [5.039,19.128])t.eje(r,.805,.681,.257)
 t.c(13.267,10.447,.138,.418,19.827,.381,quemado)
 remate(d,3.809,-5.653,5.246,5.641,4.997)
 seto(d,-6.211,15.192,6.418,.21)
 seto(d,7.616,15.41,7.214,.782)
 d.adoquin(-10.015,16.016,2.784,7.959,0xa89883)
 d.orientar()
}
const foto='https://storage.googleapis.com/pao_buket1/coninsa/Inmuebles/fotos/98215/98215F6.jpeg'
function sitio(sufijo,n,p,ancho,dibujar,u,v,tx,tz,techo,alcance){
 const [X,Z,A]=p,[x,z]=punto(p,u,v),[r,y,s]=techo,[a,b]=punto(p,r,s)
 return {id:'riomar-'+sufijo,n,dir:'Calle 86 #59B-'+(p===esquina?'60':'40')+' · Riomar',
  x,z,a:atan2(tx-u,v-tz)-A,elevacion:-.364,radio:228,ocultar:[[X,Z]],dibujar,
  fuente:foto,alturaJuego:H,pisosJuego:6,alcance,
  edificio:{x:X,z:Z,h:H,ancho,nombre:n,encuadre:.529},
  perspectivas:[{vista:'cubierta',nombre:'Volumen azul sobre la azotea',origen:[X,Z],
   ojo:[a,y,b],rumbo:atan2(-r,s)-A,inclinacion:.552,campo:49}]}
}
// No se presupone una portería común ni el nombre del edificio de esquina.
const interior=sitio('helechos-40','Helechos del Parque',poniente,30.62,cuarenta,
 -.531,22.44,-6.498,6.81,[17.872,37.965,-29.651],
 'Nombre probable. Seis pisos y planta escalonada. Cubiertas y paños altos probables desde la 64B. Faltan el acceso y la fachada de la 86.')
const cruce=sitio('esquina-86-60','Edificio de la esquina de la 86',esquina,25.61,sesenta,
 -10.606,21.498,.04,10.683,[-22.743,35.597,-21.761],
 'Seis niveles y placa probable por distancias. Ladrillo y remate azul vistos en grupo desde el parque. Nombre y acceso pendientes.')
const ojo=[-1487,8.159,-1597]
for(const [q,p,u,v] of [[interior,poniente,-3.526,-3.147],[cruce,esquina,3.809,-5.653]]){
 const [x,z]=punto(p,u,v),dx=x-ojo[0],dz=ojo[2]-z
 q.perspectivas.push({vista:'parque',nombre:'Hacia la calle 86 desde la 64B',origen:[ojo[0],ojo[2]],ojo,
  rumbo:atan2(dx,dz),inclinacion:-atan2(21.65,hypot(dx,dz)),campo:30})
}
export const rioCalle86=[interior,cruce]
