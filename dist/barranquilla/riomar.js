// Barrio Riomar. Fondos, cuerpos y accesos en metros, a partir de las
// plantas locales y las referencias de source/barranquilla/norte/RIOMAR.md.
const {PI,cos,sin,atan2,hypot}=Math
const tiza=0xf5f1e5,caliza=0xe6d6bd,duna=0xd0ad8a,madera=0x824536,arcilla=0xa26249,
  acero=0x58646d,gris=0x93a0aa,plata=0xd3dddf,tinta=0x24333b,azul=0x395767,
  agua=0x6aabb2,sol=0xffe8a9
const vidrios=[0x40717c,0x538797,0x426977,0x36586b,0x79a2a4,0x508c95,0x6b999f]

// +Z mira a la calle. Anclar cada torre a su propia cota evita que el
// desnivel del terreno desarme una ventana al cruzar el límite de celda.
function frente(d,x,z,a){
  d.orientar(x,z,a)
  const fino=d.detalle!==false
  const c=(u,y,v,w,h,f,color,giro=0)=>d.caja(u,y,v,w,h,f,giro,color)
  const linea=(x,y,z,X,Y,Z,r,color)=>d.viga(x,y,z,X,Y,Z,r,color)
  function paneles(u,y,v,w,h,n,color,perfil=plata){
    c(u,y,v,w,h,.13,color)
    if(!fino)return
    for(let i=0;i<=n;i++)c(u+w*(i/n-.5),y,v+.089,.068,h,.078,perfil)
    c(u,y+h*.5,v+.073,w,.067,.09,perfil)
    c(u,y-h*.5,v+.073,w,.067,.09,perfil)
  }
  function maceta(u,v,w){
    c(u,.094,v,w,.7,.78,caliza)
    c(u,.43,v,w+.055,.078,.82,tiza)
    c(u,.48,v,w-.146,.052,.67,0x4c3d34)
    const n=Math.max(3,Math.floor(w/.39))
    if(!fino){ c(u,.726,v,w-.12,.51,.625,0x608a44);return }
    for(let i=0;i<n;i++){
      const xx=u+w*((i+.5)/n-.5)
      d.esfera(xx,.65,v,.3,.225+(i%3)*.042,.29,i%3?0x608441:0x8da835)
      if(i%3===2)d.esfera(xx+.078,.811,v+.08,.254,.233,.192,0x994f64)
    }
  }
  function bajo(u,v,w,h,color,fondo){
    c(u,(h-.93)/2,v,w,h+.93,fondo,color)
  }
  return {c,linea,paneles,maceta,bajo,fino}
}

// Rótulo corpóreo sobre chapa perforada. Trazos en unidades de altura de letra.
const trazos={
  D:[[[0,0],[0,1],[.33,1],[.55,.93],[.68,.76],[.71,.48],[.65,.22],[.51,.07],[.32,0],[0,0]],.72],
  u:[[[0,.67],[0,.23],[.06,.075],[.18,.016],[.32,.016],[.48,.11],[.53,.26],[.53,.67]],.54],
  v:[[[0,.66],[.275,.01],[.55,.66]],.55],
  i:[[[0,.66],[0,0]],.05],
  l:[[[0,1],[0,0]],.05],
  e:[[[.066,.235],[.57,.431],[.5,.594],[.367,.67],[.21,.663],[.075,.56],[.031,.31],[.091,.131],[.205,.021],[.39,.016],[.54,.142]],.58],
  a:[[[.54,.103],[.38,.012],[.19,.024],[.045,.161],[.013,.369],[.057,.548],[.196,.665],[.382,.658],[.54,.523],[.54,.661],[.54,0]],.55],
  c:[[[.54,.55],[.389,.657],[.193,.65],[.057,.53],[.014,.339],[.052,.154],[.196,.021],[.389,.011],[.534,.12]],.54]
}
function nombre(d,t,u,y,v,alto,palabra){
  const ancho=palabra.split('').reduce((s,k)=>s+trazos[k][1]+.19,-.19)
  let x=u-ancho*alto*.5
  for(const letra of palabra){
    const [p,w]=trazos[letra]
    for(let i=1;i<p.length;i++){
      const [a,b]=p[i-1],[c,f]=p[i]
      t.linea(x+a*alto,y+b*alto,v,x+c*alto,y+f*alto,v,.033*alto,tiza)
    }
    if(letra==='i')d.esfera(x,y+.89*alto,v,.042,.047,.042,tiza)
    x+=(w+.19)*alto
  }
}

function acceso(d,t,z,vivace){
  const {c,linea,paneles,maceta,fino}=t
  c(-5.54,2.1,z,9.44,5.3,.46,caliza)
  c(-5.47,1.99,z+.355,8.57,1.99,.262,vivace?arcilla:madera)
  paneles(2.7,1.78,z,7.5,4.15,6,agua)
  c(3.12,3.82,z+(vivace?1.95:.72),22.4,.38,vivace?5.2:2.7,plata)
  c(3.12,3.621,z+(vivace?1.96:.73),22.1,.047,vivace?5.09:2.59,0xb29d8e)
  for(const s of [-1,1])c(2.7+s*.19,1.62,z+.16,.044,1,.055,tiza)
  maceta(-5.74,z+.93,9)
  maceta(7.44,z+1.63,2.07)
  if(!fino)return
  for(let i=0;i<9;i++)c(-5.54,-.11+.57*i,z+.237,9.28,.014,.018,duna)
  for(let i=0;i<10;i++)c(-6.7+i*2.17,3.572,z+(vivace?2.12:1.24),1.65,.059,.106,sol)
  // Tiras de microperforado en los extremos de la placa de acero patinable.
  for(const s of [-1,1]){
    for(let i=0;i<7;i++){
      c(-5.47+s*(3.64+(i%3)*.1),1.27+i*.219,z+.497,.67,.035,.026,0x623728)
    }
  }
  nombre(d,t,-5.47,1.72,z+.534,vivace?1.026:.909,vivace?'vivace':'Duville')
  if(!vivace)d.aviso(-5.47,z+.527,0,'Carrera 59B · 84-100',1.35,3.6)
  for(let i=0;i<5;i++)c(2.6,.135,z+.43+i*(vivace?.694:.37),4.7,.069,.231,0xe8e1d3)
  if(!vivace){
    c(3.52,5.3,z+.21,8.45,2.57,1.04,plata)
    for(let i=0;i<22;i++)for(let j=0;j<4;j++){
      const u=(i*11+j*17)%7
      if(u===3)continue
      c(-.39+i*.366,4.44+j*.555+u*.09,z+.74,.132,.056,.02,gris)
    }
  }
}

// Los tres edificios de Duville tienen entrantes de distinta profundidad.
// f es la línea de fachada a izquierda y derecha de los balcones centrales.
const plantasDuville=[
  [-1381.34,-1320.27,-.453,6.47,6.23,-6.24,6.39,8.19],
  [-1337.17,-1315.52,.016,6.18,5.01,-6.35,10.08,8.53],
  [-1294.57,-1329.09,.743,6.67,3.86,-6.6,5.73,8.46]
]
const plantasVivace=[
  [-1281.35,-1286.04,-.428,9.46,9.94,-9.61,9.61,10.18],
  [-1236.27,-1297.28,.719,9.53,9.48,-9.67,9.67,9.52]
]

function apartamentos(d,planta,j,vivace){
  const [x,z,a,izq,der,desde,hasta,saliente]=planta
  const t=frente(d,x,z,a),{c,paneles,bajo,fino}=t
  const nivel=3.12,n=16,base=4.18,h=base+n*nivel
  const ancho=vivace?40.84:37.66,tras=vivace?-8.88:-6.13
  const centro=(desde+hasta)/2,w=hasta-desde,fondo=saliente-(vivace?2.09:2.31)
  bajo(centro,(tras+fondo)/2,w,h,caliza,fondo-tras)
  for(const s of [-1,1]){
    const l=s<0?izq:der,e=s<0?desde:hasta
    const u=(e+s*ancho/2)*.5,b=Math.abs(ancho*.5-s*e)
    bajo(u,(tras+l)*.5,b+.07,h,vivace?0xe7d9bc:0xe9dfcb,l-tras)
    c(u,h*.51,l+.019,b*.72,h*.962,.106,azul)
    c(u,h*.51,tras-.19,b*.77,h*.962,.23,0x56737a)
    if(!vivace){
      bajo(s*(ancho*.5-2.29),tras-.78,4.64,h+.22,duna,2.34)
    }
    c(s*(ancho*.5+.031),h*.508,tras+3.32,.125,h*.958,1.37,azul)
    for(let i=0;i<n;i++){
      const y=base+i*nivel,vidrio=vidrios[(i*3+(s<0?2:3)+j)%7]
      c(u,y+.44,l+.092,b*.77,.87,.121,tiza)
      c(u,y+1.92,l+.101,b*.715,1.94,.064,vidrio)
      c(u,y+.25,tras-.323,b*.79,.52,.11,caliza)
      if(fino){
        c(u,y+1.89,l+.148,.066,2.11,.052,plata)
        c(u+b*.19,y+1.89,l+.148,.063,2.11,.052,plata)
        c(s*(ancho*.5+.101),y+.36,tras+3.32,.066,.72,1.53,caliza)
      }
    }
  }
  for(let i=0;i<n;i++){
    const y=base+i*nivel
    c(centro,y+.24,(fondo+saliente)*.5,w,.45,saliente-fondo+.24,tiza)
    c(centro,y+1.66,fondo+.04,w-.19,2.74,.139,vidrios[(i+3*j+1)%7])
    c(centro,y+.954,saliente-.087,w-.12,.781,.084,0x73a6ab)
    if(fino){
      c(centro,y+1.39,saliente-.087,w,.064,.078,plata)
      for(const s of [-1,1]){
        c(centro+s*w*.245,y+1.62,fondo+.156,.093,2.74,.081,plata)
        c(centro+s*w*.245,y+.94,saliente-.03,.057,.837,.056,plata)
      }
      if(i%4===j){
        c(centro-3.55,y+.679,saliente-.571,1.7,.43,.56,0x9a715b)
        d.esfera(centro-3.55,y+1.11,saliente-.571,1,.46,.43,0x48623e)
      }
    }
  }
  c(0,h+.134,(saliente+tras)*.5,ancho+.5,.42,saliente-tras+.5,tiza)
  c(0,h+1.44,-2.1,8,2.48,5.3,caliza)
  c(0,h+2.74,-2.1,8.55,.24,5.66,tiza)
  if(j===0)acceso(d,t,saliente+.18,vivace)
  else paneles(centro,1.81,fondo+.06,w-.28,4.08,7,agua)
}

function duville(d){
  plantasDuville.forEach((p,i)=>apartamentos(d,p,i,false))
  const {maceta}=frente(d,-1381.34,-1320.27,-.453)
  maceta(-14.69,7.64,6.67)
  d.arbol(-16.5,8.77,6.6,'palma')
  d.arbol(17.69,9.1,7.83,'palma')
  d.orientar()
}
function vivace(d){
  plantasVivace.forEach((p,i)=>apartamentos(d,p,i,true))
  const {maceta,c}=frente(d,-1281.35,-1286.04,-.428)
  maceta(16.84,11.29,6.34)
  d.arbol(18.18,12.74,8.66,'copa')
  c(11.87,1.01,11.61,5.6,2.06,.097,acero)
  for(let i=0;i<10;i++)c(11.87,.17+i*.199,11.68,5.65,.053,.069,gris)
  d.orientar()
}

// L'Unique se representa conforme a la planta de urbanismo publicada.
// La fotografía del proyecto muestra la cara convexa hacia el ingreso
// y los balcones en las fachadas que miran hacia las zonas verdes.
function torreCurva(d,x,z,a,lado){
  const {c,bajo,fino}=frente(d,x,z,a)
  const h=44.24,l=3.09
  bajo(0,0,37,h,0x3b5665,15.68)
  for(const s of [-1,1]){
    bajo(s*18.24,0,1.92,h+.65,duna,17.48)
    bajo(s*17.97,-1.03,.39,h+.68,0x6e4738,18.29)
    bajo(s*11.08,0,2.47,h+.75,0xe9c097,17.12)
    c(s*14.72,h*.5,7.91,4.78,h,.18,0x4e7182)
    c(s*14.72,h*.5,-7.94,4.68,h,.295,0x577a8f)
    if(fino){
      for(const k of [-1,0,1])c(s*14.72+k*1.16,h*.5,8.072,.056,h,.052,acero)
      c(s*19.23,h*.5,2.84,.12,h,.92,tinta)
    }
  }
  // Cinco paños tangentes en el tramo con ventanería corrida.
  const piezas=fino?5:3
  for(let i=0;i<piezas;i++){
    const ang=(i-(piezas-1)*.5)*.698/piezas
    const u=sin(ang)*27.8,v=cos(ang)*27.8-18.41
    const w=2*27.8*Math.tan(.349/piezas)+.061
    c(u,h*.502,v-.62,w,h*.994,1.2,vidrios[(i+3)%7],ang)
    for(let j=0;j<=13;j++){
      c(u,3.68+j*l,v+.049,w,1.13,.278,0xe6be96,ang)
    }
    if(fino){
      c(u,h*.5,v-.012,.071,h,.074,tinta,ang)
      for(let j=0;j<6;j++){
        const y=6.73+j*l*2
        c(u,y+.34,v+.199,w,.019,.038,0xbc9271,ang)
      }
    }
  }
  for(let j=0;j<13;j++){
    const y=4.05+j*l
    for(const s of [-1,1]){
      c(s*14.72,y,8.06,5.14,.52,.18,0xb58a72)
      c(s*14.72,y,-8.13,5.14,.49,.178,0xb58a72)
      c(s*5.35,y,-8.83,9.78,.389,2.63,tiza,-s*.045)
      c(s*5.35,y+.748,-9.86,9.2,.864,.14,0x69979e,-s*.045)
      if(fino)c(s*5.35,y+1.193,-9.86,9.27,.062,.19,plata,-s*.045)
    }
  }
  c(0,h*.5,-8.81,2,h,2.95,0x574644)
  c(lado*3.82,h+.84,-2.15,9.2,1.74,6.1,duna)
  c(0,h+.23,.03,37.45,.36,16.53,caliza)
}

function lUnique(d){
  torreCurva(d,-1440.95,-1361.41,-.028,-1)
  torreCurva(d,-1400.58,-1368.83,.362,1)
  const {c,bajo,maceta,paneles,linea,fino}=frente(d,-1444,-1342,-.413)
  bajo(-10.5,-.41,10.87,3.63,0xdcb691,5.61)
  paneles(-2.96,1.63,2.24,5.06,3.66,4,0x486674,acero)
  c(-10.58,2.08,2.417,8.08,1.35,.109,0xa17961)
  d.aviso(-10.58,2.49,0,'L’ U N I Q U E',2.08,6.19)
  c(1.72,3.76,-.51,29.1,.314,8.98,plata)
  c(1.72,3.52,-.51,28.98,.19,8.62,azul)
  for(const v of [2.22,-3.9]){
    for(const u of [.64,13.75]){
      for(const s of [-1,1])linea(u,-.24,v,u+s*1.62,3.63,v,.174,gris)
    }
  }
  for(const u of [3.86,10.68]){
    bajo(u,-.72,.29,2.3,acero,.35)
    c(u,1.62,-.49,.41,.83,.19,tinta)
    c(u+(u<7?1.57:-1.57),1.12,-.2,3.13,.142,.09,tiza)
  }
  maceta(-10.27,3.39,11.46)
  maceta(17.31,1.72,4.62)
  for(const [u,v,h,t] of [[-23,-2,8,'copa'],[-17,1.95,9,'palma'],[18.24,2.44,10.5,'palma'],[25,-2,8.5,'copa'],[34,1,8.7,'palma']])d.arbol(u,v,h,t)
  if(fino){
    for(let i=0;i<=14;i++)c(-11+i*1.791,3.408,1.718,1.1,.04,.112,sol)
    for(let i=0;i<10;i++)c(-15.42+i*.236,1.76,2.55,.044,3.09,.099,madera)
  }
  // Piscina situada en el extremo nordeste del predio del proyecto.
  const p=frente(d,-1369.77,-1379.35,.401)
  p.c(0,.102,0,19,.42,9.32,caliza)
  p.c(0,.334,0,16.8,.12,5.3,0x3ca4bc)
  for(const s of [-1,1])p.c(0,.399,s*1.19,16.77,.026,.119,0x26798d)
  d.orientar()
}

// Vitral estilizado: vidrio emplomado y figura formada por perfiles.
// Se dibuja con la geometría local del juego, sin usar una foto en el muro.
function vitral(d,t){
  const {c,linea,fino}=t
  c(0,8.13,15.822,2.61,8.91,.189,azul)
  if(!fino)return
  const tonos=[
    [0x489666,0x8cb462,0x479378,0x7ea252],
    [0x469382,0x74b593,0x97bd5a,0x73a458],
    [0x5c9ebe,0x7ab6ce,0x8cc5d3,0x6ca8c3],
    [0x87c8da,0x96d2d1,0x74b7c5,0x68a5be],
    [0x88c6d1,0x5c9eba,0x90bfae,0x7ab5c7],
    [0x65b3be,0xc5d089,0xf9c353,0xdb7060],
    [0x7cb7b9,0xe9be58,0xfeb933,0xc34c52]
  ]
  for(let f=0;f<7;f++)for(let i=0;i<4;i++){
    c((i-1.5)*.578,4.777+f*1.087,15.946,.554,1.046,.073,tonos[f][i])
  }
  for(let i=-5;i<=5;i++){
    const x=.205*i,y=Math.sqrt(1.24**2-x*x)
    c(x,11.835+y*.5,15.944,.191,y,.069,i<0?0xf1ca4a:0xe98549)
  }
  const p=(x,y,X,Y,r,color)=>linea(x,y,16.047,X,Y,16.047,r,color)
  p(.19,7.48,-.91,5.1,.174,0x1f5487)
  p(.14,7.44,.47,5.12,.19,0x286499)
  p(.42,5.05,.83,5.04,.103,tiza)
  p(-.94,5.01,-.71,4.94,.12,tiza)
  p(.18,7.48,-.16,8.97,.426,tiza)
  d.esfera(-.19,9.49,16.112,.273,.385,.106,0xd89d64)
  p(-.56,9.78,.24,9.78,.095,tinta)
  p(-.23,8.94,.71,9.71,.168,tiza)
  p(.7,9.69,.11,10.39,.129,0xdfaa78)
  p(.11,10.39,-.91,11.94,.041,tinta)
  p(-.91,11.94,-.73,12.16,.074,tinta)
}
function americanGolf(d){
  // El lado corto del volumen mira a la calle 82, no a la carrera 59.
  const t=frente(d,-1257.85,-1121.45,1.24)
  const {c,paneles,linea,maceta,bajo,fino}=t
  bajo(0,-.38,18.91,14.19,0xdfded4,30.67)
  c(0,8.99,15.23,5.33,10.68,1.09,0x646e76)
  c(0,8.57,15.61,3.03,9.42,.27,caliza)
  vitral(d,t)
  c(0,13.67,15.56,3.66,1.83,.91,caliza)
  d.aviso(0,16.031,0,'HOTEL',14.01,2.81)
  d.aviso(0,16.031,0,'AMERICAN',13.45,3.19)
  for(const s of [-1,1]){
    for(const u of [3.54,8.32]){
      for(let j=0;j<3;j++){
        const y=4.42+j*3.04
        c(s*u,y+1.11,15.021,1.65,2.39,.18,0x4a4947)
        c(s*u,y+1.08,15.15,1.46,2.12,.07,0x836b58)
        c(s*u,y,15.54,2.25,.24,1.58,0xe6dfd2)
        c(s*u,y+.811,16.19,2.12,.104,.193,tiza)
        if(fino){
          for(let i=0;i<9;i++)c(s*u+(i-4)*.231,y+.43,16.19,.089,.692,.101,tiza)
        }
        c(s*u,y+2.74,15.35,2.31,.837,1.29,0x727980)
      }
    }
    for(let j=0;j<3;j++){
      const y=5.55+j*3.04
      c(5.87*s,y,14.997,2.14,1.74,.142,azul)
      c(5.87*s,y+.93,15.237,2.37,.57,.58,0x6c7684)
      for(let i=0;i<7;i++)c(9.51*s,y,12.12-i*4.1,.137,1.71,2.33,azul)
    }
    paneles(s*6.88,2.07,15.01,4.16,3.58,4,0x446878,acero)
    maceta(s*5.79,17.81,3.52)
  }
  paneles(0,2.14,15.047,6.76,3.14,6,0x477c80,plata)
  for(let i=0;i<5;i++)c(0,.062+i*.12,18.86-i*.591,8.46,.189+i*.24,.671,caliza)
  for(const s of [-1,1]){
    c(s*3.88,1.988,18.91,.207,4.44,.199,gris)
    for(let k=0;k<7;k++){
      const u=k*.581,v=(k+1)*.581
      const y=n=>4.57-.049*n*n
      linea(u*s,y(u),19.18,v*s,y(v),19.18,.088,tiza)
      linea(u*s,y(u)-.38,19.18,v*s,y(v)-.38,19.18,.081,acero)
      c((u+v)*.5*s,y((u+v)/2)-.216,17.12,.621,.116,4.11,0x717880)
      if(fino){
        linea(u*s,y(u),19.19,u*s,y(u)-.39,19.19,.041,plata)
        linea(u*s,y(u)-.39,19.19,v*s,y(v),19.19,.038,plata)
      }
    }
  }
  // Visera del último nivel sobre apoyos en V.
  c(0,14.33,-.1,19.6,.239,32.37,0x657984)
  c(0,15.42,-.1,19.79,.196,32.79,0x343f4a)
  for(let i=-4;i<=4;i++)for(const s of [-1,1]){
    linea(i*2.156,14.38,15.77,i*2.156+s*.447,15.43,15.77,.052,plata)
  }
  // Asta y jardinera al borde del acceso, dejando libre la entrada peatonal.
  const banderas=[[0xf8c71e,0x285baf,0xc74d42],[0xd13e3d,tiza,0xd13e3d],[0x169571,tiza,0x169571]]
  for(let i=0;i<3;i++){
    const u=-8.42+1.42*i
    d.tronco(u,1.41,18.7,.043,.041,3.17,plata)
    for(let k=0;k<3;k++)c(u+.47,2.83-k*.17,18.68,.97,.189,.04,banderas[i][k])
  }
  d.orientar()
}

// Las ubicaciones del visitante están en la calzada. El ángulo sigue la
// convención de la cámara del juego (hacia -Z), distinta de la del taller.
function vista(id,n,dir,dibujar,ocultar,x,z,X,Z){
  return {id:'riomar-'+id,n,dir,x,z,a:atan2(X-x,z-Z),dibujar,ocultar}
}
export const riomar=[
  vista('duville','Duville','Carrera 59B #84-100 · Riomar',duville,
    plantasDuville.map(p=>p.slice(0,2)),-1383.8,-1303.11,-1384.77,-1312.91),
  vista('vivace','Vivace','Carrera 59B con calle 84 · Riomar',vivace,
    plantasVivace.map(p=>p.slice(0,2)),-1285.85,-1261.71,-1285.59,-1276.63),
  vista('lunique','L’Unique','Carrera 59B #84-184 · Riomar',lUnique,
    [[-1430,-1386],[-1442,-1351],[-1407,-1363],[-1378,-1383]],-1442.4,-1328.2,-1449.56,-1341.66),
  vista('american-golf','Hotel American Golf','Calle 82 #58-41 · Riomar',americanGolf,
    [[-1257.85,-1121.45]],-1233.64,-1109.75,-1242.91,-1116.32)
]

