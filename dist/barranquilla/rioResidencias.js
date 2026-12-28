// Altos de Riomar. Los ejes parten de los vértices de las plantas del mapa.
// Las dos etapas de Puerta del Sol comparten piscina y acceso. Aquí se
// representa el segundo frente, sin duplicar la portería de rioDos.
const {cos,sin,atan2,abs,hypot,PI}=Math
const marfil=0xfff7e9,arena=0xeac3a5,arcilla=0xc47c5a,teja=0xb75d39,
  metal=0x282425,caoba=0x4b2a21,azul=0x416478,oscuro=0x293f54
const puntos=[
  [-2133,-1963.4,-.514,[
    [-21.9,5.5],[-21.3,5.5],[-21.3,4],[-18.7,4],[-18.7,3.1],[-16.4,3.1],
    [-16.4,1.2],[-9.5,1.2],[-9.5,3.7],[-12.4,3.7],[-12.4,12.2],[-4.1,12.2],
    [-4.1,10],[1.7,10],[1.7,12.2],[9.4,12.2],[9.4,10],[11.6,10],
    [11.6,3],[7.8,3],[7.8,1.1],[13.3,1.1],[13.3,2.3],[17.1,2.3],
    [17.1,3.7],[21,3.7],[21,2],[25.4,2],[25.4,-2.7],[20.4,-2.7],
    [20.4,-6.6],[25,-6.6],[25,-12.5],[18.5,-12.5],[18.5,-10],[15,-10],
    [15,-6.2],[8.4,-6.2],[8.4,-7.6],[4.1,-7.6],[4.1,-5.8],[.5,-5.8],
    [.5,-2.7],[-4.4,-2.7],[-4.4,-6.7],[-8.8,-6.7],[-8.8,-3.7],[-14.4,-3.7],
    [-14.4,-5.2],[-18.7,-5.2],[-18.7,-10],[-21.8,-10],[-21.8,-11.5],
    [-22.7,-11.5],[-22.7,-9.7],[-25.6,-9.7],[-25.6,-4.8],[-20.3,-4.8],
    [-20.3,-.4],[-25.5,-.4],[-25.5,4.5],[-21.9,4.5]]],
  [-2108.1,-1987.4,-.484,[
    [7.35,2.6],[7.35,-3.3],[-.4,-3.3],[-.4,-1.65],[-4.1,-1.65],[-4.1,-.7],
    [-7.4,-.7],[-7.4,3.4],[2.8,3.4],[2.8,2.6]]],
  [-2110.1,-1979.2,-.484,[
    [-2.3,2],[-2.3,4.2],[7.7,4.2],[7.7,-2.5],[.2,-2.5],[.2,-4.25],
    [-7.65,-4.25],[-7.65,-1.3],[-5.6,-1.3],[-5.6,2]]],
  [-2098.3,-1971.4,-.484,[
    [5.3,7.55],[5.3,1.9],[.65,1.9],[.65,-1.8],[5.3,-1.8],[5.3,-7.7],
    [-5.4,-7.7],[-5.4,7.55]]]
]
// Cada franja termina en un retranqueo, incluidos los dos patios abiertos.
function bandas(p){
  const vs=[...new Set(p.map(q=>q[1]))].sort((a,b)=>a-b),cajas=[]
  for(let j=1;j<vs.length;j++){
    const v=(vs[j]+vs[j-1])*.5,us=[]
    for(let i=0;i<p.length;i++){
      const [u,z]=p[i],Z=p[(i+1)%p.length][1]
      if((z>v)!==(Z>v))us.push(u)
    }
    us.sort((a,b)=>a-b)
    for(let i=1;i<us.length;i+=2)cajas.push([(us[i-1]+us[i])*.5,v,us[i]-us[i-1],vs[j]-vs[j-1]])
  }
  return cajas
}
const plantas=puntos.map(([x,z,a,p])=>({x,z,a,p,tramos:bandas(p)}))
function frenteSol(d){
  const h=12.48
  for(const {x,z,a,p,tramos} of plantas){
    d.orientar(x,z,a)
    for(const [u,v,w,l] of tramos){
      d.caja(u,h*.5-.71,v,w,h+1.42,l,0,0xe3a782)
      d.caja(u,h+.088,v,w,.176,l,0,arena)
    }
    for(let i=0;i<p.length;i++){
      const [u,v]=p[i],[U,V]=p[(i+1)%p.length],r=atan2(v-V,U-u),l=hypot(U-u,V-v)
      const c=(m,y,n,w,H,f,t)=>d.caja((u+U)*.5+cos(r)*m+sin(r)*n,y,(v+V)*.5-sin(r)*m+cos(r)*n,w,H,f,r,t)
      c(0,h+.112,.087,l+.29,.28,.36,marfil)
      c(0,h+.333,.109,l+.34,.169,.4,teja)
      if(l<2.21)continue
      const largo=l>=5.55,num=Math.max(1,Math.round(l/3.77)),paso=l/num
      if(largo)c(-l/2+.281,h*.5-.4,.071,.562,h+.8,.208,arcilla)
      for(let k=0;k<num;k++){
        const sala=largo&&k===num-1,w=paso*(sala?.787:.614),H=sala?2.1:1.477
        const m=paso*(k+.5)-l*.5
        if(sala)c(m,h*.5-.54,.043,paso-.118,h+1.08,.16,arena)
        for(let j=0;j<4;j++){
          const y=j*3.12+(sala?1.655:1.924),f=sala?.127:.032
          c(m,y,f,w,H,.109,(i+k+j)%3?oscuro:azul)
          c(m,y-H*.5-.087,f+.059,w+.269,.175,.353,marfil)
          if(!d.detalle)continue
          c(m,y+H*.5+.088,f+.093,w+.327,.192,.413,marfil)
          const n=sala?3:2
          for(let b=0;b<=n;b++)c(m+w*(b/n-.5),y,f+.083,.068,H,.066,metal)
          if(sala){
            c(m,y-.728,f+.089,w,.077,.079,metal)
            // Paneles de cortina vistos desde el interior de la sala.
            if((i+j)%4)c(m+w*.414,y,f+.056,w*.153,H-.048,.012,0xc6b9ab)
          }
        }
      }
    }
    d.caja(-1.29,h+.794,.05,2.747,1.286,2.044,0,arcilla)
    d.caja(-1.29,h+1.476,.05,3.11,.169,2.39,0,marfil)
  }
  // Pabellón vecino a la piscina y cubierta longitudinal del parqueadero.
  for(const [x,z,a,w,l,altura] of [[-2138.2,-1992.4,-.471,16.29,7.56,3.33],[-2166.6,-1980,1.08,29.47,4.62,3.12]]){
    d.orientar(x,z,a)
    d.caja(0,altura-.109,0,w,.235,l,0,marfil)
    d.tejado(0,altura,0,w+.33,.838,l+.35,teja)
    const n=Math.round(w/3.21)
    for(let j=0;j<=n;j++){
      const u=w*(j/n-.5)
      for(const s of [-1,1])d.caja(u,altura/2-.306,s*(l/2-.2),.267,altura+.61,.267,0,arena)
      if(j===n)continue
      if(w<20)d.caja(u+.5*w/n,1.134,0,w/n,3.777,.336,0,arcilla)
      else if(j%3===1)d.estacionado(u+.5*w/n,0,PI,j%2?0x869dad:0xe0d6cd)
    }
  }
  d.orientar()
  for(const [x,z] of [[-2160,-1969],[-2117,-1946],[-2092,-1957],[-2081,-1951]]){
    d.arbol(x,z,6.92+.83*sin(x),'palma')
    if(d.detalle)for(let j=-2;j<=2;j++)d.esfera(x+.769*j,.392,z+.355*j,.568,.575,.55,0x588143)
  }
}

// Hileras enfrentadas. El espacio de circulación respeta la orientación
// de las dos plantas y el entrante hacia la calle 92.
function jardines(d){
  const a=1.076
  for(const [x,z,l,n,s] of [[-1864.7,-1982.1,63.1,10,-1],[-1878.9,-1986.5,53,8,1]]){
    const ancho=l/n
    for(let i=0;i<n;i++){
      const t=ancho*(i+.5)-l/2,retiro=s===1&&i===4?2.16:0,f=s===1?5.02:5.49
      const fondo=f*2-retiro
      d.orientar(x+t*cos(a),z-t*sin(a),s===1?a:a+PI)
      const c=(m,y,v,w,h,p,color)=>d.caja(m,y,v,w,h,p,0,color)
      c(0,2.45,retiro*.5-.545,ancho,7.1,fondo-1.09,i%3?marfil:0xf2e3d4)
      c(-1.56,2.451,f-.592,ancho-3.328,7.09,1.015,marfil)
      c(0,3.047,f-.573,ancho,.229,1.344,marfil)
      c(0,6.06,retiro*.5,ancho,.179,fondo+.585,caoba)
      d.tejado(0,6.147,retiro*.5,ancho-.014,1.115,fondo+.892,i%3?teja:0xab5438)
      // Paños empotrados del portón, persiana y acceso en sombra.
      c(-1.549,1.32,f-.051,2.717,2.587,.095,caoba)
      c(1.128,1.266,f-1.043,1.215,2.511,.137,caoba)
      c(2.38,1.52,f-1.042,1.036,1.48,.161,azul)
      c(1.493,4.503,f-1.019,2.761,2.43,.151,oscuro)
      c(-1.578,4.65,f-.057,1.991,1.447,.15,azul)
      c(2.944,4.56,f-.526,.312,2.894,1.09,marfil)
      for(const y of [1.753,4.65])for(const m of [-1.64,1.64])
        c(m,y,-f+retiro-.035,1.953,1.445,.106,oscuro)
      for(const y of [3.281,4.109])c(1.474,y,f-.122,2.94,.07,.085,metal)
      for(const e of [-1,1]){
        if((i===0||i===n-1)&&Math.sign(t)*s===e){
          for(const y of [1.684,4.67])for(const p of [-2.395,1.71]){
            c(e*(ancho/2+.038),y,p,.125,1.507,2.106,azul)
            c(e*(ancho/2+.118),y-.819,p,.294,.14,2.286,marfil)
            if(d.detalle)for(let k=-5;k<=5;k++)c(e*(ancho/2+.141),y,p+.191*k,.063,1.49,.053,metal)
          }
        }
      }
      if(!d.detalle)continue
      d.adoquin(1.49,f-.488,3.11,1.33,0xd88548,.121)
      for(let b=0;b<18;b++)c(.04+b*.166,3.696,f-.108,.045,.814,.07,metal)
      for(let b=-5;b<=5;b++)c(-1.579+b*.181,4.649,f+.051,.049,1.448,.061,metal)
      for(let j=0;j<4;j++)for(let k=0;k<4;k++)
        c(-2.552+k*.667,.354+j*.623,f+.01,.614,.553,.063,0x392421)
      for(const m of [-2.87,-.222,2.966])d.viga(m,5.121,f-.25,m,5.997,f+.377,.093,caoba)
      c(2.36,.357,f-.672,1.049,.456,.523,arena)
      d.esfera(2.36,.718,f-.673,.567,.337,.323,0x567a29)
    }
  }
  d.orientar(-1887.9,-1954.1,-.61956)
  const c=(m,y,v,w,h,p,color)=>d.caja(m,y,v,w,h,p,0,color)
  c(0,3.175,-.587,7.793,.287,2.387,marfil)
  d.tejado(0,3.316,-.589,8.205,1.03,2.942,teja)
  c(-2.541,1.154,-.817,2.124,3.811,1.955,marfil)
  c(-2.54,1.83,.193,1.753,1.28,.153,azul)
  c(-2.54,1.173,.246,1.931,.138,.265,caoba)
  for(const u of [-3.64,-1.432,3.64])c(u,1.15,-.039,.29,3.94,.36,marfil)
  for(const y of [.184,1.161,2.289])c(1.096,y,-.007,4.929,.086,.119,metal)
  if(d.detalle){
    for(let j=0;j<29;j++)c(-1.29+j*.17,1.203,-.01,.06,2.202,.081,metal)
    for(let j=0;j<3;j++)c(-3.352+j*.817,1.83,.27,.071,1.284,.083,metal)
    c(-2.615,.287,.33,1.955,.603,.63,arcilla)
    for(let j=-2;j<=2;j++)d.esfera(-2.615+j*.368,.729,.34,.35,.314,.339,0x638336)
  }
  d.orientar()
}

export const rioResidencias=[
  {id:'riomar-sol-64b',n:'Puerta del Sol · Bloques A y B',dir:'Carrera 64B #94-39 · Vista desde la 64',
   x:-2143.1,z:-1943.35,a:atan2(8.45,17.77),elevacion:-.349,radio:152,
   ocultar:[...puntos.map(([x,z])=>[x,z]),[-2138.2,-1992.4],[-2166.6,-1980]],
   dibujar:frenteSol,alcance:'Ventanales del conjunto',
   fuente:'https://cdn2.infocasas.com.uy/repo/img/69ea9ebc2bfb1_infocdn__yjow7mrpvmunk7an9slknkmghihxhjj33tp1ptobjpg.jpg'},
  {id:'riomar-64c-91a',n:'Casas de la 64C · Calle 91A',dir:'Carrera 64C con calle 91A · Altos de Riomar',
   x:-1894.284,z:-1950.121,a:atan2(6.384,3.979),elevacion:-.123,radio:134,residenciaPropia:1241500956,
   ocultar:[[-1864.7,-1982.1],[-1878.9,-1986.5]],dibujar:jardines,alcance:'Referencia del sector',
   fuente:'https://cdn2.infocasas.com.uy/repo/img/6930fd92d6e20_infocdn__gr713252020251029125410jpeg.jpeg'}
]
