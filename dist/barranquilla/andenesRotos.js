// Carrera 52, Barrio Abajo. Perfiles modelados a partir de fotos de kaartcam
// (2018) y tramos de OSM 107368462. Ver ANDENES.md. Distancias en metros.
const {hypot,abs,max,min}=Math
const paneles=[]
const material=[0x999081,0x7e7568,0x786750,0x645340,0x9e8d79,0xb19d81]
// Divisiones de la arista: distancia longitudinal, retranqueo y altura en cm,
// posición del encuentro y cota tras el desconchado, también en cm.
const datos=[
 [16474,4,1272.4,952.4,1295.2,945.8,-.22,189328118,[
  [-45,0,7.8,12,8],[-34,1,7.7,13,8],[-29,5,4,16,7.5],[-23,6,3.4,18,6.4],
  [-20,12,2.5,20,4.3],[-18,-5,8.7,14,8.6],[-5,-6,9.8,16,8.5],[6,-8,10.6,15,9.1],
  [12,-6,8.5,14,8.8],[15,10,2.9,17,4.3],[22,9,3.2,18,6.8],[28,4,5.4,14,7.4],
  [33,2,5.1,15,8],[37,0,7.8,13,8],[45,0,7.8,12,8]
 ]],
 [16475,6,1295.2,945.8,1333.5,933,-.36,189328135,[
  [-51,0,7.8,12,8],[-41,1,7.2,13,8],[-37,2,5.8,15,7.1],[-31,4,6.1,15,6.8],
  [-24,6,4.2,16,6.9],[-16,5,4.5,17,5.4],[-11,7,3.4,17,5.8],[-5,5,4.1,13,5],
  [1,6,3,18,5.7],[7,4,4.4,14,5],[11,2,6,13,6.4],[17,5,4.2,14,6.8],
  [21,4,5.4,15,7],[25,1,6.5,14,7.6],[29,0,7.8,12,8],[36,0,7.8,12,8]
 ]],
 [16477,9,1391.2,917.4,1465.4,917.7,-.785,189328283,[
  [-58,0,7.8,12,8],[-47,0,7.8,10,8],[-39,2,6.6,12,7],[-33,2,5.5,10,7.2],
  [-28,3,4.7,14,7.4],[-20,2,5.4,12,7],[-14,3,3.8,12,6.3],[-8,4,4.5,12,7.2],
  [-3,4,3.8,13,6.6],[5,6,4.1,15,7.2],[11,4,5.1,13,7],[17,2,6,10,7.4],
  [21,3,5.7,13,7.5],[27,1,6.2,11,7.9],[36,0,7.8,12,8],[48,0,7.8,12,8]
 ]]
]
function crear([id,b,x,z,X,Z,centro,ref,cortes]){
 const l=hypot(X-x,Z-z),dx=(X-x)/l,dz=(Z-z)/l,paso=l/Math.ceil(l/3.14)
 const u0=paso*(b+.5),v0=3+.285,w=(paso-.025)*.5
 const cx=x+dx*u0-dz*v0,cz=z+dz*u0+dx*v0
 const punto=([u,v,h])=>[cx+dx*u-dz*v,h,cz+dz*u+dx*v]
 const caras=[],tri=[]
 const suelo=(a,b,c,d,color)=>{
  caras.push([punto(a),punto(b),punto(c),punto(d),color])
  tri.push([a,b,c],[a,c,d])
 }
 const vertical=(a,b,c,d,color)=>caras.push([punto(a),punto(b),punto(c),punto(d),color])
 const ladrillo=ref===189328283,mixto=ref===189328135
 const perfil=[[-w,0,.078,.12,.08],...cortes.map(([u,f,y,r,h])=>[centro+u/100,f/100,y/100,r/100,h/100]),[w,0,.078,.12,.08]]
 const corte=([u,f,y,r,h])=>[[u,f,0],[u,f,y],[u,r,h],[u,.22,.082]]
 const tonos=[0x864034,0x984f3d,0x9a5545,0x874437,0x9f6047]
 for(let k=1;k<perfil.length;k++){
  const [o,a,b,c]=corte(perfil[k-1]),[O,A,B,C]=corte(perfil[k])
  const intacto=a[1]===0&&A[1]===0
  const rojo=ladrillo||mixto&&a[0]>centro+.1
  const cemento=rojo?0xb1a18b:0xbbb6ab
  const agregado=material[(k*7+id)%material.length]
  const suelto=id===16474&&k>=7&&k<=9
  const base=suelto?0x908578:intacto?cemento:agregado
  vertical(o,O,A,a,intacto&&rojo?(mixto?0x78332f:0xb1a286):base)
  suelo(a,b,B,A,suelto?0xb1a799:intacto?(rojo?tonos[k%5]:0xccc6bb):agregado)
  suelo(b,c,C,B,rojo?tonos[(k+1)%5]:intacto?0xd2ccc1:0xa49985)
 }
 // La zona posterior enlaza a la misma cota que el andén normal.
 const plano=(u,v,U,V,y,t,color)=>suelo([u,v,y],[u,V,t],[U,V,t],[U,v,y],color)
 const limite=mixto?centro+.23:-w
 if(!ladrillo){
  const hasta=mixto?limite:w
  plano(-w,.22,hasta,.31,.082,.078,0xbab3a6)
  plano(-w,.31,hasta,2.21,.078,.078,0xc4b9ac)
 }
 if(mixto||ladrillo){
  // Piezas rojas con juntas claras, moduladas dentro del ancho disponible.
  const n=Math.max(2,Math.round((w-limite)/.323)),paso=(w-limite)/n,fila=(2.21-.22)/6
  plano(limite,.22,w,2.21,.082,.078,0xc1ad93)
  for(let j=0;j<6;j++)for(let i=0;i<n;i++){
   const a=limite+paso*i+.014,b=.22+fila*j+.014
   const h=v=>.086-.004*(v-.22)/1.99
   plano(a,b,a+paso-.028,b+fila-.028,h(b),h(b+fila-.028),tonos[(i+2*j)%5])
  }
 }
 return {id,b,cx,cz,dx,dz,w,caras,tri}
}
for(const r of datos)paneles.push(crear(r))
export const tramoRoto=(id,lado,b)=>lado===1&&(id===16474&&b===4||id===16475&&b===6||id===16477&&b===9)
export function andenesRotos(m,i,j){
 if(i!==5||j!==3)return
 for(const p of paneles)for(const c of p.caras)m.cuadro(...c)
}
// Misma diagonal A-C de m.cuadro. Devuelve la superficie de estos tres
// paños, o cero fuera de ellos. Una grieta puede quedar por debajo de 7,8 cm.
export function alturaAnden(x,z){
 if(x<1283||x>1424||z<919||z>956)return 0
 let y=0
 for(const p of paneles){
  const X=x-p.cx,Z=z-p.cz,u=X*p.dx+Z*p.dz,v=Z*p.dx-X*p.dz
  if(abs(u)>p.w||v<-.081||v>2.21)continue
  for(const [a,b,c] of p.tri){
   const i=b[0]-a[0],j=b[1]-a[1],k=c[0]-a[0],l=c[1]-a[1],D=i*l-k*j
   const s=((u-a[0])*l-(v-a[1])*k)/D,t=((v-a[1])*i-(u-a[0])*j)/D
   if(s>=-1e-7&&t>=-1e-7&&s+t<=1.0000001)y=max(y,a[2]+s*(b[2]-a[2])+t*(c[2]-a[2]))
  }
 }
 return y
}
