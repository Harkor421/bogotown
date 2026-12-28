// Museo del Caribe, Barranquilla. OSM 790712093. Ver MUSEO_CARIBE.md.
// La altura se estima con los seis pisos de la construcción 42313 y la
// fotografía frontal 32487544. El eje +z se abre a la plaza Mario Santo Domingo.
import {taller} from './buenavista.js'
export const alturaMuseo=25.4
const {sin,cos,abs,hypot,min,max}=Math
const ocre=0xb8a78d,tiza=0xf1eada,cemento=0xd2c4a9,claro=0xeee8db,
 negro=0x1e2021,metal=0x7d7971,carbon=0x282824,madera=0x634c3d,
 vidrio=0x2a4347,aluminio=0xc2c1b8,techo=0xa5a093,cal=0xf4f1e9
const cantera=[0xdbcdb0,0xc7bda6,0xd4c6ab,0xc6b9a1,0xd6c9ac,0xccc1a6,
 0xc9c0ae,0xe4d5b6,0xc9c1a9,0xcac3b3,0xc8bba6,0xc5bda8,0xcfbda5,0xe0d2ba]
const base=3.18,izq=-14.4,der=10.08,plano=16.28,fondo=-17.91
const bancos=[[-8.8,20.9],[6.36,21.7],[-5.64,26.34],[10.45,26.17],
 [-9.05,31.7],[3.27,32.02]]
const pilares=[[-11.86,13.55,.82,.97],[4.09,13.54,.67,.68],[9.41,12.3,.85,.88]]
const paso=[[izq,-15.88],[-8.77,-15.88],[-8.77,fondo],[9.43,fondo],
 [9.84,6.87],[-7.82,6.87],[-7.82,6.11],[izq,6.11]]
const angulo=1.3867186322486196
function ejes(b){
 const a=b.a??angulo,c=cos(a),s=sin(a)
 const p=(x,y,z)=>[b.x+x*c+z*s,y,b.z-x*s+z*c]
 return {c,s,p,pl:(x,z)=>[b.x+x*c+z*s,b.z-x*s+z*c]}
}
function toca(p,x,z,r){
 let interior=false
 for(let i=0,j=p.length-1;i<p.length;j=i++){
  const [u,v]=p[j],[a,b]=p[i],dx=a-u,dz=b-v
  if((v>z)!==(b>z)&&x<u+dx*(z-v)/dz)interior=!interior
  const t=min(1,max(0,((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz||1)))
  if((x-u-t*dx)**2+(z-v-t*dz)**2<=r*r)return true
 }
 return interior
}
export function ocupaMuseoCaribe(b,x,z,r=0,y=0){
 if(y>alturaMuseo||b.osm!==790712093)return false
 const a=b.a??angulo,c=cos(a),s=sin(a),dx=x-b.x,dz=z-b.z
 const u=c*dx-s*dz,v=s*dx+c*dz
 const pieza=(x,z,w,d)=>abs(u-x)<w*.5+r&&abs(v-z)<d*.5+r
 if(y<.58)for(const p of bancos)if(pieza(...p,3.72,.67))return true
 if(y<1.43&&pieza(-13.38,25.95,.31,18.78))return true
 if(y>=base-.16){
  return u>=izq-r&&u<=der+r&&v>=fondo-r&&v<=plano+r||
   y>=13.19&&y<=17.47&&pieza(10.83,-8.02,1.74,3.74)
 }
 if(toca(paso,u,v,r))return true
 for(const p of pilares)if(pieza(...p))return true
 // El corredor de paso OSM atraviesa la planta baja con z local entre 8.45 y 8.85.
 if(pieza(-9.03,12.74,5.55,5.47)||pieza(8.02,11.81,3.41,3.64))return true
 return pieza(.03,10.06,6.04,.15)
}
function acabados(T){
 const base=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})
 const cristal=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.26,metalness:.18})
 return {base,cristal}
}
// Letras de trazo propias. El nombre identifica el edificio sin reproducir su logotipo.
const letras={
 M:['0a0056a0aa'],U:['00082a8aa8a0'],S:['a02002032585a7a88a0a'],
 E:['a0000aaa','0585'],O:['2080a2a88a2a080220'],D:['000a7aa8a27000'],
 L:['000aaa'],C:['a02002082aaa'],A:['0a50aa','2686'],R:['0a0070a2a47505','55aa'],
 I:['00a0','505a','0aaa'],B:['000a7aa8a67505','0070a2a475']}
function letrero(t,P){
 let x=-12.34
 const y=6.51
 for(const letra of 'MUSEO DEL CARIBE'){
  if(letra===' '){x+=.236;continue}
  const w=letra==='I'?.255:letra==='M'?.63:.492
  for(const trazo of letras[letra]){
   const pos=i=>[x+parseInt(trazo[i],11)*w/10,y+.73-parseInt(trazo[i+1],11)*.073]
   for(let i=2;i<trazo.length;i+=2){
    const [a,b]=pos(i-2),[c,d]=pos(i),l=hypot(c-a,d-b)
    if(l===0)continue
    const u=.044*(b-d)/l,v=.044*(c-a)/l
    const esquinas=[[a+u,b+v],[c+u,d+v],[c-u,d-v],[a-u,b-v]]
    t.cara(negro,esquinas.map(([x,y])=>P(x,y,.108)))
    const A=esquinas[0],B=esquinas[1]
    t.cara(0x524838,[P(...A,.014),P(...B,.014),P(...B,.108),P(...A,.108)])
   }
  }
  x+=w+.144
 }
}
function edificar(t,b,detalle){
 const {p,pl}=ejes(b),H=alturaMuseo
 const F=t.fachada(pl(0,plano),pl(1,plano))
 const R=t.fachada(pl(der,plano),pl(der,plano-1))
 const L=t.fachada(pl(izq,fondo),pl(izq,fondo+1))
 const B=t.fachada(pl(der,fondo),pl(der-1,fondo))
 const {cara}=t
 const horizontal=(a,z,u,v,y,c)=>cara(c,[p(a,y,z),p(u,y,z),p(u,y,v),p(a,y,v)])
 const caja=(x,X,y,Y,z,Z,c)=>{
  F.caja(x,X,y,Y,z-plano,Z-plano,c)
  F.panel(x,X,y,Y,z-plano,c)
 }
 const barra=(a,b,tamano,c)=>{
  const [x,y,z]=a,[X,Y,Z]=b
  const n=hypot(X-x,Z-z),h=hypot(n,Y-y),r=tamano*.5
  if(n<.001||h<.001)return
  const s=(Z-z)/n,w=(X-x)/n,k=(Y-y)/h
  const punto=([a,b,d],u,v)=>p(a+r*(u*s-v*w*k),b+r*v*n/h,d-r*(u*w+v*s*k))
  const [m,o]=[a,b].map(q=>[punto(q,1,1),punto(q,-1,1),punto(q,-1,-1),punto(q,1,-1)])
  for(let j=0;j<4;j++){const i=(j+1)%4;cara(c,[m[j],m[i],o[i],o[j]])}
  cara(c,m);cara(c,o)
 }
 // Despiece propio de piedra clara, con juntas alternadas y variación tonal.
 let estado=790712093
 const azar=()=>((estado=Math.imul(1664525,estado)+1013904223|0)>>>0)/4294967296
 function piedra(f,a,A,y,Y,d=0){
  const m=f.p
  f.panel(a,A,y,Y,d,detalle?0xb8ae99:0xcfbfa4)
  if(!detalle)return
  let j=0
  for(let k=y;k<Y-.01;j++){
   const h=min(Y,k+.373+azar()*.134)
   for(let x=a;x<A-.012;){
    const X=min(A,x+(x===a&&j%2?.38:.79)+.46*azar())
    const t=cantera[Math.floor(azar()*cantera.length)]
    if(X-x>.019&&h-k>.019)cara(t,[m(x+.006,k+.006,d+.014),m(X-.006,k+.006,d+.014),
     m(X-.006,h-.006,d+.014),m(x+.006,h-.006,d+.014)])
    x=X
   }
   k=h
  }
 }
 function parasol(f,a,A,y,Y,d){
  f.panel(a,A,y,Y,d,0x172021,'cristal')
  for(let x=a+.46;x<A-.06;x+=1.32)f.panel(x-.035,x+.035,y,Y,d+.043,acero)
  for(let h=y+.05;h<Y-.016;h+=detalle?.196:.41){
   const k=min(Y,h+(detalle?.102:.24))
   f.panel(a,A,h,k,d+.148,carbon)
   if(detalle)cara(0x5e5950,[f.p(a,k,d+.148),f.p(A,k,d+.148),f.p(A,k+.035,d+.056),f.p(a,k+.035,d+.056)])
  }
 }
 function cubo(){
  // Paño exento, sin cerrar el tajo de luz superior entre las dos hojas.
  const a=1.48,A=3.84,d=plano-fondo,w=der-izq
  for(const [x,X,y,Y] of [[izq,a,base,H],[a,A,base,6.92],[A,der,base,H]]){
   caja(x,X,y,Y,plano-.59,plano-.026,ocre);piedra(F,x,X,y,Y)
   if(Y===H)caja(x-.01,X+.01,H-.106,H,plano-.89,plano+.048,carbon)
  }
  parasol(F,a-.72,A+.72,6.84,H-2.45,-3.29)
  for(const y of [10.14,14.07,17.8,21.48])caja(a-.03,A+.03,y,y+.128,plano-2.23,plano-1.76,metal)
  for(const [y,h] of [[14.14,.42],[21.36,.35],[22.88,.23],[23.92,.17],[24.78,.16]])
   caja(a-.02,A+.02,y,y+h,plano-.83,plano-.51,aluminio)
  caja(a+.91,A,20.11,21.43,plano-1.94,plano-.81,cemento)
  caja(izq,der,base-.118,base+.015,plano-5.18,plano+.024,arena)
  letrero(t,F.p)
  // Muro opuesto al parque y costado de la avenida.
  piedra(B,0,w,base,H)
  piedra(L,0,d,base,H)
  for(const f of [B,L])f.caja(0,f===B?w:d,H-.126,H,-.42,.018,metal)
  // Testero norte. El marco profundo deja ver las vigas y la segunda piel de lamas.
  const V=d-1.18
  piedra(R,0,d,H-1.31,H)
  piedra(R,V,d,base,H-1.31)
  R.caja(0,V,H-1.37,H-1.28,-6.12,-.018,cemento)
  R.caja(V,d,base,H-1.32,-6.12,-.016,ocre)
  piedra(R,0,.58,base,H-1.31)
  R.caja(0,d,H-.121,H,-.39,.034,carbon)
  parasol(R,6.68,V,base,H-1.32,-.96)
  parasol(F,3.29,der-.82,base,H-1.48,-6.66)
  for(const y of [5.67,9.57,13.49,17.41,21.33]){
   barra([der-.71,y,plano-.38],[der-.71,y,plano-6.79],.175,aluminio)
   if(y===9.57||y===17.41)barra([der-.73,y,plano-.47],[der-.73,y+3.89,plano-6.75],.184,claro)
  }
  const inicio=13.25,fin=30.93
  piedra(R,inicio,16.31,base,21.58,-.429)
  piedra(R,17.83,fin,base,21.58,-.429)
  piedra(R,16.31,17.83,19.83,21.58,-.429)
  piedra(R,16.31,17.83,base,4.37,-.429)
  R.caja(inicio,fin,21.54,21.69,-.94,-.41,arena)
  R.caja(inicio,inicio+.112,base,21.54,-.9,-.4,ocre)
  for(const y of [7.85,11.71,15.61])R.caja(16.31,17.83,y,y+.19,-.82,-.47,arena)
  // Mirador encajado en el lienzo de piedra. Perfil claro y hueco en sombra.
  R.caja(22.35,25.98,13.19,17.47,-.49,1.54,cal)
  R.panel(24.72,25.61,13.55,17.18,1.556,negro)
  R.panel(24.85,25.54,13.72,17.02,1.57,vidrio,'cristal')
  horizontal(izq,fondo,der,plano-.64,base,0x988c78)
  horizontal(izq,fondo,der,plano-3.53,H-.23,techo)
  caja(izq,izq+.37,H-.38,H,fondo,plano,arena)
  caja(izq,der,H-.38,H,fondo,fondo+.27,cemento)
  caja(izq,der,H-.38,H,plano-3.55,plano-3.34,arena)
  for(const x of [izq,a+.08,A+.15,der-.41])caja(x,x+.25,H-.55,H-.18,plano-3.43,plano-.49,metal)
 }
 function entrada(){
  // El vano de acceso está hundido bajo el voladizo. Se mantiene el paso
  // transversal entre el volumen catastral y las pantallas de la entrada.
  for(let i=0;i<paso.length;i++){
   const a=paso[i],b=paso[(i+1)%paso.length]
   const f=t.fachada(pl(...a),pl(...b))
   f.panel(0,f.l,0,base,0,arena)
   if(f.l>9){
    f.panel(.46,f.l-.46,.93,2.84,.04,vidrio,'cristal')
    for(let u=.48;u<f.l-.27;u+=1.19)f.panel(u,u+.058,.93,2.84,.095,aluminio)
   }
  }
  for(const [x,z,w,d] of pilares)caja(x-w/2,x+w/2,0,base,z-d/2,z+d/2,0x978e80)
  caja(-11.79,-6.25,0,base,10.03,15.45,arena)
  caja(6.32,9.71,0,base,10.04,13.61,arena)
  parasol(F,-8.26,-6.17,.06,base,-.796)
  parasol(F,6.31,9.76,.07,base,-2.58)
  const f=t.fachada(pl(0,10.06),pl(1,10.06))
  f.panel(-3,3,.04,base,.007,vidrio,'cristal')
  for(let i=0;i<6;i++){
   const x=i-3
   f.panel(x,.97+x,.14,2.69,.03,[0x2a3538,0x2c3a3c,0x3a4745][i%3],'cristal')
   f.caja(x,x+.061,.05,base,.044,.11,negro)
   f.panel(x+.1,x+.95,.86,.92,.077,tiza)
  }
  for(const x of [-.09,.126])f.caja(x,x+.04,.74,1.49,.08,.193,aluminio)
  f.caja(-3,3,2.67,2.75,0,.12,carbon)
  horizontal(izq,7,der,plano,.056,0x968b7c)
  for(let j=0;j<4;j++){
   const x=-10.24+5.65*j
   caja(x,x+.82,base-.174,base-.092,13.19,13.42,claro)
  }
 }
 function tarima(){
  const x=-13.43,X=14.72,z=plano,Z=35.4
  horizontal(x,z,X,Z,.063,0x695744)
  for(let i=0;i<76;i++){
   const y=z+(Z-z)*i/76,f=z+(Z-z)*(i+1)/76
   for(let a=x;a<X-.01;){
    const b=min(X,a+4.16+azar()*3.1)
    horizontal(a,y,b-.015,f-.008,.071,[0x9a8069,0x90745d,0x9e8268,0xb0957b,0x8b715b][i%5])
    a=b
   }
  }
  caja(-13.54,-13.22,.012,1.43,16.56,35.34,arena)
  for(let i=0;i<14;i++){
   const a=16.56+1.34*i
   caja(-13.21,-13.18,.16,1.32,a,a+1.31,cantera[(i*5+1)%cantera.length])
  }
  for(const [x,z] of bancos){
   for(const s of [-1,1])caja(x+s*1.29-.081,x+s*1.29+.081,.063,.47,z-.26,z+.26,carbon)
   caja(x-1.8,x+1.8,.36,.452,z-.284,z+.284,negro)
   for(let j=0;j<4;j++)caja(x-1.86,x+1.86,.451,.535,z-.33+.17*j,z-.185+.17*j,madera)
  }
 }
 const arena=0xd8c9b0,acero=0x686863
 cubo();entrada();tarima()
}
export function crearMuseoCaribe(T){
 let materiales
 return (lote,detalle=true)=>{
  const g=new T.Group()
  if(lote.osm!==790712093)return g
  g.name='Museo del Caribe · Plaza Mario Santo Domingo'
  const t=taller(T,g,materiales??=acabados(T))
  edificar(t,lote,detalle);t.cerrar()
  if(!detalle)for(const m of g.children)m.castShadow=false
  return g
 }
}
