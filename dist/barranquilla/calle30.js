// Los puntos de partida son las esquinas de las huellas OSM orientadas en sentido horario.
// Cada tramo usa la abscisa local del frente, su cota y la distancia a la pared.
const blanco=0xf3f0e8,metal=0xa3a9ab,vidrio=0x344d59,oscuro=0x21303a
export const alturaCentro=id=>id===237856375?10.5:id===1058210444?22:0
export function revestir(b,detalle,marco,plano,caja,avisos){
 const p=b.huella,h=b.h
 let x,z,dx,dz,L
 function lado(j){
  const k=(2*j+2)%p.length
  x=p[j*2];z=p[j*2+1];dx=p[k]-x;dz=p[k+1]-z
  L=Math.hypot(dx,dz);dx/=L;dz/=L
  marco(x,z,dx,dz)
 }
 function rotulo(n,u,y,w,alto,d,letra='#fff'){
  avisos.push({x:x+dx*u-dz*d,z:z+dz*u+dx*d,dx,dz,w,y,h:alto,nombre:n,colores:[null,0,letra]})
 }
 function vidrioCorrido(u,y,w,alto,d,n){
  plano(u,y,d,w,0,0,0,alto,0,0,1,1,vidrio,.46)
  for(let i=0;i<n;i++){
   const l=w/n
   plano(u+l*i+.065,y+alto*.53,d+.025,l-.12,0,0,0,alto*.44,0,0,1,1,i%3===1?0x728b99:0x5e7c8b,.6)
   if(detalle){
    caja(u+l*i,y,d+.06,.082,alto,.09,metal)
    plano(u+l*i+.18,y+alto*.71,d+.06,l*.54,0,0,0,.045,0,32,1,1,0xfbc882)
   }
  }
  caja(u+w,y,d+.06,.09,alto,.09,metal)
  caja(u+w/2,y+alto*.51,d+.067,w,.086,.11,blanco)
 }
 function acceso(u,d){
  const w=28.4
  caja(u,0,d-.3,w,14.6,1,0xd6dad9)
  for(let j=1;j<21;j++){
   plano(u-w/2,j*.7,d+.212,w,0,0,0,.035,0,0,1,1,0xaaaead)
  }
  for(const signo of [-1,1])caja(u+signo*5.4,0,d+.32,1.8,14.7,.79,blanco)
  vidrioCorrido(u-4.54,.04,9.08,5.19,d+.26,8)
  for(const s of [-1,1])caja(u+s*1.18,.03,d+.41,2.34,2.64,.17,oscuro)
  caja(u,5.28,d+.79,9.4,.19,1.54,blanco,0,true)
  rotulo('panorama',u,9.55,9,1.63,d+.24,'#25242f')
  rotulo('Centro Comercial',u,8.83,6.5,.69,d+.24,'#36434a')
  if(detalle){
   for(const s of [-1,1]){
    caja(u+s*8.5,h,-4,10.2,4.14,8,metal)
    caja(u+s*9,14.62,-4.1,4,1.23,3.5,blanco,4)
    for(let k=0;k<3;k++)caja(u+s*9-1.1+k*1.1,15.85,-4.1,.88,.05,1.65,oscuro)
   }
  }
 }
 function panorama(){
  for(let j=0;j<p.length/2;j++){
   lado(j)
   const curva=j>=8&&j<=12
   plano(0,-.1,0,L,0,0,0,h+.1,0,0,1,1,curva?blanco:0xb27156,.69)
   caja(L/2,h-.42,0,L+.07,.49,.42,blanco)
   if(curva)vidrioCorrido(.25,.44,L-.5,5.95,.06,Math.ceil(L/1.72))
   if(j===5){
    caja(L*.5,1,.15,L*.66,8.46,.4,0xffd91e)
    rotulo('éxito',L*.5,3.41,15,4.75,.41,'#191919')
   }
   if(j===15)acceso(L/2,0)
  }
  lado(7)
  acceso(43,0)
  // Plazoleta, cancha junto a la entrada y dos hileras de paneles solares.
  plano(0,.025,10,L,0,0,0,0,-10,2,15,2,0xe3d3c1)
  if(!detalle)return
  for(const u of [32,61]){
   caja(u,.03,3,5.5,.42,1.7,0x998b79)
   caja(u,.45,3,5.1,.46,1.35,0x526434)
  }
  for(const d of [24.6,41.6])for(const u of [30,63]){
   caja(u,3.35,d,29,.14,10.6,metal,0,true)
   for(let i=0;i<6;i++){
    const a=u-12.4+i*4.95
    caja(a,0,d,.18,3.48,.27,oscuro)
    caja(a,3.18,d,.13,.19,10.31,metal)
    for(let j=0;j<3;j++)caja(a,j*.26+.1,d,.19,.11,.28,0xffc337)
    for(const signo of [1,-1])plano(a,.046,d+signo*2.5+2.27,.096,0,0,0,0,-4.54,0,1,1,blanco)
   }
   for(let i=0;i<23;i++)for(let j=0;j<6;j++)
    plano(u-14.42+i*1.255,3.51,d+5.23-j*1.746,1.219,0,0,0,0,-1.70,0,1,1,(i+j)%5?0x2a4257:0x354659)
  }
  plano(1,.052,13,27,0,0,0,0,-12,0,1,1,0x48714c)
  for(const d of [1,13]){
   caja(14.5,.07,d,27,.86,.12,0xba4f25)
   caja(14.5,5.24,d,27,.08,.08,metal)
   for(let j=0;j<=5;j++)caja(1+j*5.4,0,d,.067,5.28,.067,metal)
  }
  for(let j=0;j<=5;j++)caja(1+j*5.4,5.24,7,.08,.07,12,metal)
  plano(14.45,.066,13,.12,0,0,0,0,-12,0,1,1,blanco)
 }
 function alegra(){
  const tonos=[0xe6ab50,0xe3a356,0xd9944c,0xd7843e,0xcd6740,0xc75542,0xbc4139,0xb83531]
  function esquina(u){
   // El gran paño gris retorna hacia la calle lateral bajo la esquina roja.
   for(let i=0;i<20;i++){
    const w=18-i*.52,y=4.72+i*.71
    plano(u-w,y,.83,w,0,0,0,.72,0,0,1,1,0x93969c,.93)
   }
   for(const y of [8.65,13.12,17.5]){
    vidrioCorrido(u-10.8,y,10.8,1.24,.87,6)
    caja(u-5.4,y-.16,1,10.8,.16,.52,blanco)
   }
   caja(u-20.35,12.64,1.14,21,3.84,.72,0x46484b)
   plano(u-30.1,12.71,1.53,1.18,0,0,0,3.71,0,0,1,1,0x9eca45)
   rotulo('falabella',u-19.6,12.85,18,3.52,1.55)
   for(const [cx,cy,r] of [[u-18.9,8.65,2.68],[u-20.12,7.95,1.91],[u-19.3,8,1.4]]){
    for(let i=0;i<28;i++){
     const a=Math.PI*i/14,b=a+Math.PI/14
     const x=Math.cos(a),y=Math.sin(a),X=Math.cos(b),Y=Math.sin(b)
     plano(cx+r*x,cy+r*y,1.262,(X-x)*r,(Y-y)*r,0,-x*.41,-y*.41,0,0,1,1,blanco)
    }
   }
  }
  for(let j=0;j<p.length/2;j++){
   lado(j)
   const abierto=j===1||j===12||j===0||j===2
   plano(0,-.12,0,L,0,0,0,h+.12,0,1,Math.round(L/9)||1,3,0xcfc4b8)
   if(!abierto)continue
   if(j===2){
    caja(L/2,4.74,.38,L,16.93,.86,0xc8c4bc)
    vidrioCorrido(0,0,L,4.68,.06,Math.ceil(L/3.2))
    for(const y of [8.65,13.12,17.5])vidrioCorrido(0,y,15,1.24,.86,8)
    for(const u of [20,45,70])caja(u,5.23,.89,22,14.4,.24,blanco)
    continue
   }
   const n=Math.ceil(L/3.4)
   vidrioCorrido(0,0,L,4.7,.05,n)
   for(let a=0;a<n;a++){
    const ancho=L/n,u=a*ancho
    if(j===1&&u>77&&u<103){
     vidrioCorrido(u,5,ancho,15,.15,2)
     continue
    }
    const filas=detalle?12:5
    for(let v=0;v<filas;v++){
     const col=Math.min(7,Math.max(0,Math.floor((j===12?.12:j===1?a/n:.87)*7)+((v*11+a*3+a*v)%4)-1))
     const y=4.7+(h-4.7)*v/filas
     plano(u,y,.78,ancho+.007,0,0,0,(h-4.7)/filas+.007,0,0,1,1,tonos[col])
    }
   }
   caja(L/2,4.61,.51,L,.22,1.3,blanco,0,true)
   if(j===1||j===12){
    const centros=j===1?[37,141]:[47]
    for(const c of centros){
     for(let v=0;v<10;v++){
      const w=16+v*13%23
      caja(c+v%4*2.35-3,9+v*.75,.935,w,.4,.4,oscuro)
      if(v%3===1)plano(c-w*.33,9.25+v*.75,1.144,w*.64,0,0,0,.09,0,32,1,1,0xffdb90)
     }
    }
    if(j===1){
     for(const u of [79,87,95,103])caja(u,0,2.54,.64,19.8,.64,blanco)
     for(const y of [5.2,11.7,19.8])caja(91,y,2.35,27,.68,5.34,blanco,0,true)
     esquina(L)
     rotulo('Parque Alegra',L-33,18.6,45,4.3,1.32)
     caja(L-36,18.25,.89,42,.12,.15,blanco)
     // Vitrinas y marquesina de la planta baja. Las entradas secundarias siguen pendientes de medición.
     plano(0,.029,7.35,L,0,0,0,0,-7.35,2,24,1,0xeee8df)
     for(let a=0;a<20;a++){
      const u=4+a*9.8
      caja(u,0,.58,.45,4.53,.83,blanco)
      if(detalle){
       for(let j=0;j<4;j++)plano(u+.48+j*2.31,3.59,.15,1.97,0,0,0,.81,0,32,1,1,a%3===0?0xffd28d:0xfde2c6)
       caja(u+4.8,4.43,1.63,9.8,.23,3.35,0xccc1ac,0,true)
       for(const h of [1.4,4.5,7.6])caja(u+h,4.33,2.72,1.85,.08,.25,0xfff1ca)
      }
     }
     for(const u of jardineras){
      caja(u,0,4.3,7.2,.37,1.7,0x9b917d)
      caja(u,.37,4.3,6.99,.55,1.6,0x566835)
      for(let i=0;i<10;i++)caja(u-3+i*.65,.91,4.3,.61,.08+(i*4%7)*.04,1.36,i%3?0x698338:0x849645)
     }
    }
   }
  }
 }
 if(b.osm===237856375)panorama()
 if(b.osm===1058210444)alegra()
}

// Mismo eje de la arista 7 que se usa para las jardineras, la cancha y las pérgolas.
const jardineras=[32.5,70,111,128,151,170,188]
const largo=Math.hypot(24.3,86.7),tx=-24.3/largo,tz=-86.7/largo
export function obstaculos30(x,z,r,y){
 if(x>1740&&x<1830&&z>6020&&z<6230&&y<1.1){
  const u=(x-1760.2)*.2904+(z-6030.7)*.9569
  const d=(z-6030.7)*.2904-(x-1760.2)*.9569
  if(Math.abs(d-4.3)<.85+r)for(const a of jardineras)if(Math.abs(u-a)<3.6+r)return true
 }
 if(x<1570||x>1680||z<5920||z>6070||y>5.36)return false
 const u=(x-1615.2)*tx+(z-6052.6)*tz,d=(z-6052.6)*tx-(x-1615.2)*tz
 if(y<.92&&Math.abs(d-3)<.85+r&&(Math.abs(u-32)<2.75+r||Math.abs(u-61)<2.75+r))return true
 if(u>1-r&&u<28+r){
  if(y<.94&&(Math.abs(d-1)<.06+r||Math.abs(d-13)<.06+r))return true
  if(y>5.18&&d>1-r&&d<13+r)return true
 }
 if(y<3.5&&(Math.abs(d-24.6)<.15+r||Math.abs(d-41.6)<.15+r))
  for(let i=0;i<6;i++)if(Math.abs(u-17.6-i*4.95)<.12+r||Math.abs(u-50.6-i*4.95)<.12+r)return true
 return false
}
