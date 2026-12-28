// Catedral Metropolitana María Reina. Frente +Z mirando a la Plaza de la Paz.
// El eje en (1050.3,1281.9) gira 1.282 rad. Catastro 310, objeto 17324.
// CATEDRAL.md explica el ajuste a la nave visitable y el estado del campanario.
const {abs,cos,sin,hypot,min,max,floor}=Math
const marfil=0xeee6d8,ala=0xfffdf8,caliza=0xe9e0d0,claro=0xede8dd,arena=0xdac8b1,
 laton=0xb89460,piedra=0xc8b095,pardo=0xad8f73,nogal=0x553329,sombra=0x332a28,
 acero=0x7c8180,rejilla=0xe2e2db,aluminio=0xacada9,vidrio=0x26303c
const tonos=[0x1f2a39,0x2e3d52,0x363243,0x26394d,0x253436,0x242b33,0x364351]
const lados=[-1,1],plaza=1.92,balcon=8.32,alero=32.45,radio=28.1
const interp=(p,q,t)=>p.map((v,i)=>v+(q[i]-v)*t)
const borde=x=>48.82-.006715*x*x
const muro=x=>borde(x)-3.92
const alto=z=>28.15+4.3*min(1,max(0,(z+35)/71))
const postes=[-27.72,-21.56,-15.4,-9.24,-3.08,3.08,9.24,15.4,21.56,27.72]
const luces=[[-32.8,59.9],[-17.4,59.9],[17.4,59.9],[31.4,59.9],[-34.4,30.4],[35.2,37.3]]
// El intradós de la envolvente deja íntegra la sala existente de 32 por 70 m.
const abside=[[16.6,-31],[16.48,-35.2],[14.15,-38.88],[11.02,-41.68],[8.84,-43.75],
 [6.37,-45.45],[3.65,-46.74],[.75,-47.58],[-2.25,-47.95],[-5.44,-46.95],
 [-8.41,-45.43],[-11.1,-43.43],[-13.41,-41.04],[-15.28,-38.28],[-16.66,-35.26],[-17.51,-32.05],[-17.82,-28.76]]
const flancos=[
 [[-17.82,-28.76],[-20.9,-18.27],[-26.4,1.48],[-21.57,2.83],[-26.59,20.11],[-21.8,21.5],[-radio,muro(radio)]],
 [[16.6,-31],[19.08,-19.35],[25.48,1.92],[21.45,3.13],[25.66,18.14],[21.61,19.28],[radio,muro(radio)]]]
const alas=[
 {p:[[-29.81,-8.84],[-46.7,-13.81],[-36.47,-50.4],[-19.2,-45.33]],h:8.46},
 {p:[[19.04,-37.3],[34.43,-41.65],[40.78,-20.06],[25.3,-15.99]],h:8.58},
 {p:[[-17.82,-28.76],[-23.57,-30.45],[-26.67,-19.91],[-20.9,-18.27]],h:5.36},
 {p:[[16.6,-31],[20.4,-32.08],[23.87,-20.78],[19.08,-19.35]],h:5.36}]
const cuerpo=[...abside,...flancos[0].slice(1),...flancos[1].slice(1).reverse()]
const arranque=-35.5,fin=43.74,ancho=9.2,modulo=(fin-arranque)/12
function silla(z,u){
 const m=abs((z-arranque)/modulo%2-1)
 return alto(z)+5.55*(1-u)*m+3.44*u*(1-m)
}
const enfrente=x=>muro(x)+.19
function toca(poly,x,z,r){
 let dentro=false
 for(let i=0,j=poly.length-1;i<poly.length;j=i++){
  const [u,v]=poly[j],[a,b]=poly[i],dx=a-u,dz=b-v
  if((v>z)!==(b>z)&&x<u+dx*(z-v)/dz)dentro=!dentro
  const t=min(1,max(0,((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz||1)))
  if((x-u-t*dx)**2+(z-v-t*dz)**2<=r*r)return true
 }
 return dentro
}
// Desnivel del atrio aplicado a la cámara y al cuerpo del peatón.
export function sueloCatedral(grupo,x,z){
 const dx=x-grupo.position.x,dz=z-grupo.position.z
 if(abs(dx)>82||abs(dz)>82)return 0
 const c=cos(grupo.rotation.y),s=sin(grupo.rotation.y)
 const u=dx*c-dz*s,v=dx*s+dz*c
 if(v<38.6&&abs(u)<=radio)return 0
 const d=min(65.2-v,38.78-u,u+36.35,v-34.22)
 return max(0,min(plaza,Math.ceil(d/.365)*.16))
}
export function bloqueoCatedral(grupo,x,z,r=0,y=0){
 const dx=x-grupo.position.x,dz=z-grupo.position.z
 if(abs(dx)>82+r||abs(dz)>82+r||y>=38)return false
 const c=cos(grupo.rotation.y),s=sin(grupo.rotation.y),u=dx*c-dz*s,v=dx*s+dz*c,w=abs(u)
 if(y<8.59)for(const {p,h} of alas)if(y<h&&toca(p,u,v,r))return true
 if(y<6.3)for(const [a,b] of luces)if(hypot(u-a,v-b)<r+.12)return true
 if(y<balcon+1.15&&w<radio+r&&v>=38-r){
  for(const p of postes)if(abs(u-p)<.34+r&&abs(v-borde(p)+.95)<.34+r)return true
  if(y>=7.63&&v<=borde(u)+r)return true
 }
 if(y<3.45&&abs(v-50.28)<.085+r&&w<27.8+r&&w>4.02-r&&(w<15.84+r||w>21.19-r))return true
 if(w>radio+r+.22||v< -48-r)return false
 if(v>muro(radio)){
  if(w>radio+r||v>enfrente(u)+r)return false
 }else if(!toca(cuerpo,u,v,r))return false
 if(y<=alto(v)+.3)return true
 if(v<arranque-r||v>fin+r||w>ancho+r)return false
 return y<silla(min(fin,max(arranque,v)),min(1,w/ancho))+.14+r
}

export function catedral({caja,cara,viga}){
 const quad=(p,x,X,y,Y,d,c,t)=>cara(c,[p(x,y,d),p(X,y,d),p(X,Y,d),p(x,Y,d)],t)
 function eje(A,B){
  const [x,z]=A,[X,Z]=B,l=hypot(X-x,Z-z),c=(X-x)/l,s=(Z-z)/l
  return {l,p:(u,h,v=0)=>[x+c*u-s*v,h,z+s*u+c*v]}
 }
 function tabla(p,x,X,y,Y,d,D,c,t){
  const a=p(x,y,d),b=p(X,y,d),e=p(x,Y,d),f=p(X,Y,d)
  const A=p(x,y,D),B=p(X,y,D),E=p(x,Y,D),F=p(X,Y,D)
  cara(c,[a,b,f,e],t);cara(c,[A,B,F,E],t);cara(c,[a,e,E,A],t)
  cara(c,[b,f,F,B],t);cara(c,[a,b,B,A],t);cara(c,[e,f,F,E],t)
 }
 function pared(p,l,h,H,color){
  cara(color,[p(0,0),p(l,0),p(l,H),p(0,h)])
  viga(p(0,h),p(l,H),.47,claro,.26)
  viga(p(0,.38),p(l,.38),.19,piedra,.76)
 }
 // Intersección de una familia de rectas con un polígono convexo.
 function rayas(poly,pendiente,paso,pintar){
  const q=poly.map(([x,y])=>x+pendiente*y)
  for(let n=Math.ceil(min(...q)/paso);n<=floor(max(...q)/paso);n++){
   const pts=[],k=n*paso
   for(let i=0,j=poly.length-1;i<poly.length;j=i++)
    if((q[i]>k)!==(q[j]>k))pts.push(interp(poly[i],poly[j],(k-q[i])/(q[j]-q[i])))
   if(pts.length===2&&abs(pts[0][0]-pts[1][0])+abs(pts[0][1]-pts[1][1])>.01)pintar(...pts)
  }
 }
 function puerta(p,x,y,w,h,d){
  quad(p,x-w*.5-.49,x+w*.5+.49,y,y+h+.52,d,pardo)
  quad(p,x-w*.5-.24,x+w*.5+.24,y,y+h+.28,d+.028,arena)
  quad(p,x-w*.5-.12,x+w*.5+.12,y,y+h+.12,d+.051,sombra)
  const n=w>=5?4:2
  for(let i=0;i<n;i++){
   const a=x-w/2+i*w/n,b=a+w/n
   quad(p,a+.026,b-.026,y,y+h,d+.072,nogal)
   for(let j=0;j<4;j++){
    const m=y+.121+(h-.13)*j/4
    quad(p,a+.11,b-.11,m,m+h/4-.18,d+.091,0x411f1a)
    quad(p,a+.142,b-.142,m+.042,m+h/4-.224,d+.109,0x603528)
   }
   const u=i%2?a+.159:b-.159
   viga(p(u,y+.87,d+.15),p(u,y+1.55,d+.15),.048,laton)
  }
 }
 function atrio(){
  // El último escalón termina antes de la franja de estacionamiento de calle 53.
  const x=-31.97,X=34.4,z=38.6,Z=60.82
  caja((x+X)*.5,plaza*.5,(z+Z)*.5,X-x,plaza,Z-z,0x968d81)
  for(let j=0;j<12;j++){
   const h=(12-j)*.16,b=Z+(j+.5)*.365
   const ancho=X-x+2*(j+1)*.365
   caja((x+X)*.5,h*.5,b,ancho,h,.365,0xa7998e)
   caja((x+X)*.5,h,b+.153,ancho,.013,.06,0xcdbfb2)
   for(const s of lados){
    const a=s>0?X:x,e=a+s*(j+.5)*.365
    caja(e,h*.5,(z+Z)*.5,.365,h,Z-z,0xa7998e)
    caja(e+s*.153,h,(z+Z)*.5,.06,.013,Z-z,0xcdbfb2)
    const u=a+s*(j+1)*.365,v=s*radio
    caja((u+v)*.5,h*.5,z-(j+.5)*.365,abs(u-v),h,.365,0xa7998e)
   }
  }
  const marco=[[x,z],[X,z],[X,Z],[x,Z]]
  for(const s of lados)rayas(marco,s,4.22,([a,b],[u,v])=>{
   const e=.184
   cara(0xe6dccc,[[a-e,plaza+.014,b],[u-e,plaza+.014,v],[u+e,plaza+.014,v],[a+e,plaza+.014,b]])
  })
  for(const s of lados){
   for(const [a,b] of [[4.02,15.84],[21.19,27.8]]){
    for(const h of [.14,1.21,1.43])viga([s*a,plaza+h,50.28],[s*b,plaza+h,50.28],.049,aluminio)
    const n=Math.ceil((b-a)/.185)
    for(let i=0;i<=n;i++)caja(s*(a+(b-a)*i/n),plaza+.78,50.28,i%11?.036:.095,1.51,.045,rejilla)
   }
  }
  for(const [a,b] of luces){
   const Y=b>=38.6?min(plaza,Math.ceil((a+36.35)/.365)*.16):b>=34.22?Math.ceil((b-34.22)/.365)*.16:.06
   caja(a,Y+2.09,b,.11,4.18,.11,acero)
   caja(a,Y+4.11,b,.41,.18,.41,0xfff2c8,'led')
   caja(a,Y+4.26,b,.51,.115,.51,acero)
  }
 }
 function ventanal(i){
  const x=i*6.18,w=3.09,y=9.64,Y=23.71,k=25.92
  const A=[-w,Y],B=[0,k],C=[w,Y],D=[0,y]
  const vid=(u,h,d=0)=>[x+u,h,muro(x)-.01343*x*u+.26+(h-y)*.116+d]
  // Bandas de vidrio plegado con plomo diagonal, cada vano tiene su propia retícula.
  for(let j=0;j<14;j++){
   const a=j/14,b=(j+1)/14
   for(const [l,r,o] of [[A,D,1],[D,C,3]]){
    const p=interp(l,B,a),q=interp(l,B,b),m=interp(r,B,a),n=interp(r,B,b)
    cara(tonos[(17+j*o+i)%7],j===13?[vid(...p),vid(...q),vid(...m)]:[vid(...p),vid(...q),vid(...n),vid(...m)],'cristal')
   }
  }
  for(const s of lados){
   rayas([A,B,C,D],s*.416,.892,(a,b)=>viga(vid(...a,.048),vid(...b,.048),.051,aluminio))
   const R=s>0?C:A
   viga(vid(...D,.04),vid(...R,.04),.103,rejilla)
   viga(vid(...B,.04),vid(...R,.04),.17,acero)
   const O=vid(...R),b=vid(...B)
   const H=[x+s*w,Y,muro(x+s*w)+.038],L=[x,k,muro(x)+.038]
   cara(0x988b7b,[b,O,H,L])
   const pie=[x+s*w,balcon,muro(x+s*w)+2.1]
   const mitad=[x,balcon,muro(x)+.26],punta=vid(...D)
   cara(s>0?0xf3f0e9:0xfffefe,[punta,O,pie,mitad])
   if(i===3*s)cara(ala,[[x+s*w,balcon,muro(x+s*w)],pie,O,H])
  }
 }
 function frente(){
  const paredes=(u,h,d=0)=>[u,h,muro(u)+d]
  const patio=(u,h,d=0)=>[u,h,borde(u)+d]
  for(let i=0;i<36;i++){
   const a=-radio+2*radio*i/36,b=-radio+2*radio*(i+1)/36
   quad(paredes,a,b,0,alero,0,marfil)
   quad(paredes,a,b,plaza,balcon,.022,[piedra,0xd4bda2,0xd8c1a6,0xd1b89b][(i*7)%4])
   quad(patio,a,b,balcon-.77,balcon,0,[arena,0xd4c4af,0xd1baa0][i%3])
   for(const h of [balcon-.77,balcon])cara(h===balcon?0xbdb2a2:claro,
    [patio(a,h),patio(b,h),paredes(b,h),paredes(a,h)])
   viga(paredes(a,alero),paredes(b,alero),.55,ala,.21)
   for(const h of [.37,.72,1.05])viga(patio(a,balcon+h,-.12),patio(b,balcon+h,-.12),.046,acero)
   caja(a,balcon+.52,borde(a)-.12,.048,1.08,.048,acero)
  }
  for(const s of lados){
   const x=radio*s
   cara(arena,[patio(x,balcon-.77),patio(x,balcon),paredes(x,balcon),paredes(x,balcon-.77)])
   quad(paredes,x-3.46*s,x-1.7*s,balcon,balcon+2.44,.16,nogal)
  }
  for(const x of postes){
   const z=borde(x)-.95
   caja(x,4.81,z,.64,5.87,.64,0xba9e80)
   caja(x,4.81,z+.33,.13,5.87,.045,arena)
   caja(x,plaza+.21,z,.75,.42,.75,pardo)
   caja(x,7.64,z,.85,.37,.85,piedra)
   caja(x,balcon-.72,z-.85,.95,.34,3.72,arena)
   caja(x,balcon-.81,z+.57,.57,.14,.24,0xffe3a3,'led')
  }
  for(const x of [-18.48,0,18.48]){
   // El pórtico es cóncavo visto desde las hojas de madera.
   const ang=-.01343*x,P=(u,h,d)=>[x+u,h,muro(x)+ang*u+d]
   puerta(P,0,plaza,x===0?5.01:3.12,x===0?4.29:3.89,.078)
  }
  for(let i=-3;i<=3;i++){
   ventanal(i)
   const x=i*6.18
   caja(x,alero-.48,muro(x)+.38,.72,.38,.91,0x918a7e)
   caja(x,alero-.55,muro(x)+.92,.44,.195,.28,0xffeac3,'led')
   for(const k of lados){
    const a=x+k*1.51
    caja(a,balcon+.21,muro(a)+2.05,.91,.25,.36,acero)
    caja(a,balcon+.37,muro(a)+2.05,.75,.09,.31,0xffd290,'led')
   }
  }
 }
 function laterales(){
  for(let k=1;k<abside.length;k++){
   const a=abside[k-1],b=abside[k],{p,l}=eje(a,b),h=alto(a[1]),H=alto(b[1])
   pared(p,l,h,H,caliza)
   cara(0xc0b8ad,[p(0,h),p(l,H),[0,alto(-30),-30]])
   viga(p(0,.1),p(0,h),.128,arena)
  }
  for(const [i,lado] of flancos.entries()){
   const s=lados[i]
   for(let j=0;j<lado.length-1;j++){
    const a=lado[j],b=lado[j+1],{p,l}=eje(a,b)
    const P=(u,y,d=0)=>p(u,y,-s*d),h=alto(a[1]),H=alto(b[1])
    pared(P,l,h,H,caliza)
    const z=j?a[1]:-30
    cara(0xbeb7ad,[P(0,h),P(l,H),[0,H,b[1]],[0,alto(z),z]])
    viga(P(.037,.19,.02),P(.037,h-.3,.02),.23,arena)
    if(j===2||j===4){
     quad(P,0,l,.42,4.83,.038,piedra)
     if(j===2)puerta(P,l/2,.1,2.62,3.74,.093)
     else for(let n=0;n<10;n++)quad(P,.38,l-.38,1+.24*n,1.17+.24*n,.076,acero)
     continue
    }
    // Cuatro grandes vanos por lado, diferenciados de los pliegues de la fachada.
    const ancho=min(8.16,l-1.16),x=(l-ancho)*.5,X=x+ancho
    const y=j===0?5.37:.94,Y=min(h,H)-1.68
    quad(P,x-.23,X+.23,y-.22,Y+.22,.058,0x554943)
    for(let k=0;k<9;k++){
     const a=x+k*ancho/9
     for(let n=0;n<14;n++){
      const b=y+n*(Y-y)/14
      const c=[0x36516b,0x4e3540,0x393335,0x445262,0x293448,0x3e4a5c,0x294953,0x574d43][(j+k*3+n*9+(n*k)%5)%8]
      quad(P,a+.036,a+ancho/9-.036,b+.046,b+(Y-y)/14-.046,.083,c,'cristal')
     }
     quad(P,a-.038,a+.038,y,Y,.112,0x635b52)
    }
    for(let n=0;n<=14;n++){
     const b=y+n*(Y-y)/14
     quad(P,x,X,b-.039,b+.039,.126,acero)
    }
    for(const a of [x-.21,X+.21])tabla(P,a-.14,a+.14,y-.32,Y+.48,.041,.54,arena)
    tabla(P,x-.56,X+.56,Y,Y+.41,.07,.78,caliza)
    if(j===0)tabla(P,x-.34,X+.34,4.96,5.29,.07,.61,arena)
   }
  }
  const z=muro(radio)
  for(let i=-18;i<18;i++){
   const x=radio*i/18,X=radio*(i+1)/18
   const a=[x,alero,z],b=[X,alero,z],c=[X,alero,muro(X)],d=[x,alero,muro(x)]
   cara(0xbeb7ad,i===-18?[a,b,c]:i===17?[a,b,d]:[a,b,c,d])
  }
 }
 function cubierta(){
  // Serie de sillas de montar sobre la franja central de la nave. En las
  // costuras la arista se alterna entre la cumbrera y los bordes luminosos.
  const z=arranque,Z=fin,r=ancho
  for(const s of lados){
   for(let i=0;i<12;i++){
    const punto=(t,u)=>{
     const v=z+modulo*(i+t)
     return [s*r*u,silla(v,u),v]
    }
    for(let k=0;k<6;k++)for(let j=0;j<6;j++){
     const a=k/6,b=(k+1)/6,c=j/6,d=(j+1)/6
     cara(i%2?0xdbd9cf:0xd9d6cb,[punto(a,c),punto(a,d),punto(b,d),punto(b,c)])
    }
    const A=punto(0,1),B=punto(1,1)
    cara(0x7b8c8a,[A,B,i%2?[A[0],alto(A[2]),A[2]]:[B[0],alto(B[2]),B[2]]],'cristal')
    viga(A,B,.11,ala,.105)
   }
  }
  for(const v of [z,Z]){
   const y=alto(v),Y=y+5.55,tri=[[-r,y],[0,Y],[r,y]]
   cara(vidrio,tri.map(([x,h])=>[x,h,v]),'cristal')
   for(const s of lados){
    viga([0,Y-.065,v],[s*r,y,v],.13,claro,.116)
    rayas(tri,s*1.34,1.72,([a,b],[c,d])=>viga([a,b,v+Math.sign(v)*.086],[c,d,v+Math.sign(v)*.086],.069,aluminio))
   }
   viga([0,y,v],[0,Y-.08,v],.117,claro)
  }
 }
 function anexos(){
  for(const [i,{p:q,h}] of alas.entries()){
   const color=i===0?0xdad2c4:caliza
   cara(0xb7b3aa,q.map(([x,z])=>[x,h,z]))
   for(let j=0;j<4;j++){
    const {l,p}=eje(q[j],q[(j+1)%4])
    // Las alas norte y sur son de planta rectangular, enlazadas por un cuerpo bajo.
    pared(p,l,h,h,color)
    if(i>1)continue
    const P=(u,y,d)=>p(u,y,-d)
    if(i===0){
     const n=Math.round(l/3.72)
     tabla(P,0,l,4.01,4.32,0,.21,arena)
     for(let k=0;k<n;k++){
      const a=l*(k+.5)/n
      for(const y of [1.03,5.07]){
       if(y<2&&j===0&&k===2){puerta(P,a,.07,2.36,3.08,.073);continue}
       quad(P,a-1.25,a+1.25,y,y+2.28,.065,vidrio,'cristal')
       quad(P,a-.038,a+.038,y,y+2.28,.1,aluminio)
       quad(P,a-1.25,a+1.25,y+1.79,y+1.87,.121,aluminio)
       tabla(P,a-1.38,a+1.38,y-.159,y,0,.27,arena)
      }
     }
    }else{
     const n=Math.floor(l/1.28)
     for(let k=1;k<n-1;k++){
      const x=k*l/n,w=l/n
      if(j===2&&k===floor(n/2)){puerta(P,x+w*.5,.07,1.92,3.54,.072);continue}
      for(let v=0;v<3;v++){
       const y=1.18+v*2.05
       quad(P,x+.041,x+w-.041,y,y+1.98,.083,tonos[(v+k*3)%7],'cristal')
       quad(P,x+w*.44,x+w*.56,y+.35,y+1.78,.11,0xcdb87a,'cristal')
       quad(P,x+w*.25,x+w*.75,y+1.268,y+1.39,.132,0xe4dbbf,'cristal')
      }
     }
    }
   }
  }
 }
 atrio();frente();laterales();cubierta();anexos()
}
