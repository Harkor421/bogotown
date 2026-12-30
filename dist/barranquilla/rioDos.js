// +Z mira a la calle. Documentación y referencias en norte/rioDos.md.
const {atan2,cos,sin,PI}=Math
const blanco=0xfdf9f2,marfil=0xefe8d6,arena=0xcfb593,caramelo=0xb17a49,
  sombra=0x2c4055,vidrio=0x548193,acero=0xaebdc0,negro=0x232528,azul=0x426994
const lados=[-1,1]

function base(d,x,z,a){
  d.orientar(x,z,a)
  const c=(u,y,v,w,h,f,color,r=0)=>d.caja(u,y,v,w,h,f,r,color)
  function placa(u,y,v,w,h,t,color,fuente='600 96px sans-serif'){
    d.panel(u,y,v,0,w,h,'riomar2-'+t,g=>{
      g.fillStyle=color;g.textAlign='center';g.textBaseline='middle';g.font=fuente
      const s=Math.min(6,962/(g.measureText(t).width||960))
      g.scale(s,1);g.fillText(t,512/s,66)
    })
  }
  function ventanal(u,y,v,w,h,n,tono=sombra,perfil=negro){
    c(u,y,v,w,h,.111,tono)
    if(!d.detalle)return
    for(let i=0;i<=n;i++){
      const X=u+w*(i/n-.5)
      c(X,y,v+.064,.083,h+.026,.074,perfil)
      if(i<n)c(X+.09,y,v+.057,.072,h-.02,.016,acero)
    }
    for(const s of lados)c(u,y+s*h*.5,v+.067,w+.045,.09,.08,perfil)
  }
  function baranda(u,y,v,w,color=negro){
    c(u,y+.985,v,w,.085,.081,color)
    if(!d.detalle)return
    c(u,y+.174,v,w,.052,.074,color)
    const n=Math.ceil(w/1.25)
    for(let k=0;k<=n;k++)c(u+(k/n-.5)*w,y+.498,v,.054,.976,.075,color)
  }
  function matas(u,y,v,w){
    c(u,y+.21,v,w,.414,.628,negro)
    if(!d.detalle){c(u,y+.56,v,w-.04,.49,.496,0x507234);return}
    const n=Math.ceil(w*2)
    for(let i=0;i<n;i++){
      d.esfera(u+w*((i+.5)/n-.5),y+.525,v,.34,.26+.132*sin(i*4.21),.324,i%4?0x467235:0x71993d)
    }
  }
  return {c,placa,ventanal,baranda,matas}
}

// La galería retrocede tras la marquesina de Dulcerna y se adelanta en la
// esquina opuesta. La azotea y el parqueadero comparten los ejes del catastro.
function meridiem(d){
  const {c,placa,ventanal,baranda,matas}=base(d,-1276,-1181,-1.983)
  const piedra=0xe1c39c,bronce=0xb9834d
  c(-13.715,4.14,-11.97,19.39,11.32,21.04,piedra)
  c(6.46,4.14,-10.21,18.18,11.32,17.97,arena)
  c(-3.39,4.14,-9.29,2.18,11.32,15.92,marfil)
  c(-3.926,.184,1.825,38.99,2.342,7.88,piedra)
  c(-16.46,5.59,.12,13.95,8.41,3.84,arena)
  c(9.22,5.591,2.203,6.56,8.406,7.59,marfil)
  // El primer vano de la izquierda es un portón de lamas bajo el local.
  c(-16.423,1.005,4.51,13.895,4.195,2.69,negro)
  if(d.detalle)for(let i=0;i<37;i++)c(-16.423,-.472+i*.091,5.887,13.602,.042,.076,0x464342)
  c(-16.423,3.148,5.985,13.97,1.27,.37,0x332c29)
  placa(-16.423,3.129,6.195,9.11,.96,'D U L C E R N A','#f5d39b','500 102px Georgia,serif')
  c(-16.405,4.39,2.111,13.54,1.614,.163,sombra)
  for(let j=0;j<2;j++){
    const y=1.345+4.28*j
    for(const [u,v,w,n] of [[-16.45,2.082,13.84,7],[-1.74,-1.164,15.33,9],[9.177,6.038,6.436,4]]){
      if(u<-9&&!j)continue
      ventanal(u,y+1.905,v,w,3.782,n,j?0x263a4b:0x394e61)
      const f=u<-9?3.757:u>5?.635:3.74
      c(u,y-.087,v+f*.5,w+.135,.297,f,marfil)
      c(u,y+.147,v+f,w+.109,.506,.263,bronce)
      c(u,y+.411,v+f,w+.21,.096,.29,piedra)
      c(u,y+3.946,v+f*.5,w+.137,.344,f+.27,piedra)
      c(u,y+3.923,v+f+.13,w+.235,.39,.258,bronce)
      if(d.detalle){
        for(let i=0;i<n;i++)d.tronco(u+w*((i+.5)/n-.5),y+3.751,v+f*.738,.099,.099,.052,0xffecb6)
      }
      if(j)baranda(u,y+.339,v+f-.083,w)
    }
    for(const u of [-9.566,-4.24,.964,5.9]){
      c(u,y+1.954,2.269,.537,4.191,.656,piedra)
      c(u,y+3.61,2.269,.859,.304,.812,marfil)
    }
    if(j){
      matas(-16.439,y+.21,5.211,12.56)
      matas(-5.871,y+.19,1.974,5.983)
      matas(3.674,y+.19,1.974,3.73)
    }
  }
  c(-1.708,5.328,2.924,5.88,.948,.214,marfil)
  placa(-1.708,5.309,3.048,3.21,.847,'M O L A','#963d37')
  // Escalinata central hacia el interior y antepechos con jardineras.
  for(let i=0;i<8;i++){
    const h=(8-i)*.169
    c(-1.962,h*.5-.423,5.982+i*.339,6.76,h+.85,.358,piedra)
    if(d.detalle)c(-1.962,h-.021,5.982+i*.339,6.81,.059,.401,marfil)
  }
  for(const u of [-7.502,3.704]){
    baranda(u,1.366,5.676,4.001)
    matas(u,1.383,5.388,3.97)
  }
  c(13.98,5.081,2.597,3.208,12.221,8.293,piedra)
  c(13.98,11.254,2.597,3.326,.192,8.39,marfil)
  if(d.detalle)for(let i=0;i<17;i++){
    c(13.98,1.08+.595*i,6.75,3.177,.018,.021,arena)
    c(13.203+i%2*1.54,1.387+.595*i,6.751,.018,.587,.022,arena)
  }
  placa(13.959,8.541,6.782,1.427,1.739,'M','#352d27','italic 700 117px serif')
  placa(13.959,7.455,6.783,2.879,.509,'Le Meridiem','#352d27','600 104px Georgia,serif')
  matas(9.237,.523,7.167,5.858)
  d.orientar()
}

// Fachada de la lámina comercial. Dos alturas en recepción, pérgola
// junto a la terraza y balcones retraídos entre montantes color miel.
function wynwood(d){
  const {c,placa,ventanal,baranda,matas}=base(d,-1382.96,-1275.2,2.736)
  const miel=0xc69364,lino=0xf4e1c4,madera=0x89563b
  c(0,12.25,-1.517,41.04,27.67,14.638,miel)
  c(13.275,12.25,6.412,14.49,27.67,1.244,miel)
  c(0,1.767,6.134,40.9,4.794,.9,arena)
  c(-16.436,1.169,6.703,7.96,4.152,.314,negro)
  if(d.detalle)for(let i=0;i<31;i++)c(-16.436,-.236+i*.106,6.877,7.93,.046,.064,0x504541)
  ventanal(-6.463,2.218,6.61,11.61,3.943,8)
  ventanal(2.882,2.275,6.65,6.794,3.807,4,vidrio)
  ventanal(13.264,2.421,7.112,13.63,3.502,8)
  c(-8.197,2.084,7.178,7.485,4.337,.276,lino)
  if(d.detalle)for(let i=0;i<29;i++)c(-11.697+i*.25,2.097,7.395,.148,4.27,.243,madera)
  c(-8.196,2.153,7.553,6.391,1.021,.139,marfil)
  placa(-8.196,2.15,7.649,5.838,.641,'W Y N W O O D','#2c211d','500 103px sans-serif')
  c(1.493,4.013,8.482,9.36,.453,3.781,lino)
  c(1.513,3.748,8.519,9.29,.12,3.74,madera)
  for(const u of [-2.873,5.824])c(u,1.679,9.792,.309,4.185,.298,miel)
  for(let i=0;i<4;i++){
    const h=(4-i)*.173
    c(1.555,h*.5-.237,7.528+i*.402,6.33,h+.474,.418,marfil)
  }
  for(let i=0;i<7;i++){
    const y=4.291+i*3.072
    c(0,y,-.802,41.346,.239,16.176,lino)
    c(13.311,y,7.899,14.58,.239,1.9,lino)
    for(const [u,v,w] of [[-13.83,5.848,6.016],[-4.334,5.848,5.923],[3.727,5.848,4.487],[13.84,7.094,6.981]]){
      ventanal(u,y+1.445,v,w,2.55,3,(i+Math.round(u))%3?sombra:vidrio,acero)
      const f=!i&&u<-6?3.293:1.731
      c(u,y,v+f/2,w+.471,.32,f,lino)
      c(u,y+.199,v+f-.138,w+.238,.17,.282,arena)
      baranda(u,y+.201,v+f-.062,w+.208,0x655649)
      if(!i||(i===4&&u<0))matas(u,y+.23,v+f-.48,w*.614)
      if(d.detalle)for(const s of lados)c(u+s*w*.508,y+.72,v+f*.506,.071,.954,f*.93,acero)
    }
    for(const s of lados){
      for(const u of [8.865,18.732]){
        const v=s>0?7.091:5.848
        ventanal(u*s,y+1.486,v,2.271,2.293,2,vidrio,0x76584b)
      }
      c(20.539*s,y+1.5,-1.685,.126,2.302,9.112,vidrio)
      if(d.detalle)for(let j=-2;j<3;j++)c(20.613*s,y+1.5,j*1.842-1.685,.081,2.375,.086,marfil)
      c(10.2*s,y+1.452,-8.887,16.82,2.053,.121,vidrio)
    }
  }
  for(const u of [-20.352,-16.979,-10.617,-7.418,-1.134,1.134,7.418,10.143,17.489,20.352])
    c(u,15.243,u>7?7.306:6.29,.427,21.921,1.029,miel)
  c(0,25.982,-.668,41.589,.449,16.974,lino)
  c(13.262,25.982,8.152,14.873,.45,1.679,lino)
  c(1.218,27.114,-3.409,7.224,2.322,6.342,miel)
  matas(-12.317,26.168,6.83,12.048)
  matas(11.317,26.168,6.83,12.048)
  matas(13.795,.822,8.157,13.169)
  for(const u of [-11.981,-4.456,7.123,19.251])d.arbol(u,9.518,7.966+.784*cos(u),'palma')
  d.orientar()
}

// Cinco plantas rectangulares con el giro independiente de la que
// enfrenta la esquina. Se mantienen las alturas de las huellas de OpenStreetMap.
const laureles=[
  [-2628.7,-1088.5,.2332,24.7,8],[-2598.7,-1086.5,.2332,24.9,8],
  [-2610.5,-1059.1,.2332,24.7,10],[-2621.4,-1030.5,.2454,24.8,8],
  [-2656.1,-1035.9,.2332,24.9,8]
]
function celosia(g,rombos){
  // Rombos y barrotes en una lámina alfa. Los pasamanos se hacen en 3D.
  g.strokeStyle='#eae9e3';g.lineWidth=rombos?4:8;g.beginPath()
  for(let i=-3;i<28;i++){
    const x=i*42
    g.moveTo(x,0);g.lineTo(x+(rombos?84:0),128)
    if(rombos){g.moveTo(x,0);g.lineTo(x-84,128)}
  }
  g.stroke()
}
function losLaureles(d){
  for(const [x,z,a,w,n] of laureles){
    const {c}=base(d,x,z,a),h=n*3.12
    c(0,h*.5-.723,0,w,h+1.446,15.579,0xe6e4da)
    c(0,h+.143,0,w+.159,.287,18.04,marfil)
    c(0,h+.961,0,6.489,1.764,6.863,blanco)
    for(const s of lados){
      c(3.263*s,h*.5,s*8.298,.529,h,1.238,blanco)
      c(0,h*.5,7.893*s,4.886,h,.322,0xd6caaf)
      c(s*(w*.5-.242),h*.5,0,.557,h,17.64,blanco)
      for(let i=0;i<n;i++){
        const y=.238+i*3.12
        c(0,y+.474,s*8.076,4.91,.187,.118,marfil)
        c(0,y+1.827,s*8.082,2.484,1.311,.169,vidrio)
        for(const l of lados){
          const u=7.803*l
          c(u,y+1.52,s*7.847,7.47,2.331,.171,(i+s+l)%3?0x455663:vidrio)
          c(u,y,s*8.353,8.601,.371,1.424,azul)
          if(!d.detalle)continue
          for(const k of [-1,0,1])c(u+1.833*k,y+1.56,s*7.978,.093,2.419,.117,acero)
          c(u,y+1.233,s*9.003,8.477,.088,.109,blanco)
          c(u,y+.22,s*9.003,8.477,.086,.099,blanco)
          c(u,y+.751,s*9.003,.082,1.03,.091,blanco)
          d.panel(u,y+.723,s*9.008,s===1?0:PI,8.383,1.041,'laurel-barras',g=>celosia(g,false))
          if(i<2)d.panel(u,y+1.57,s*8.027,s===1?0:PI,7.461,2.281,'laurel-rombos',g=>celosia(g,true))
          if(i%4===2&&s*l>0){
            c(u-2.772,y+.434,s*8.563,1.603,.483,.523,0x9d6d45)
            d.esfera(u-2.772,y+.731,s*8.542,.831,.378,.382,0x587645)
          }
        }
        // Las ventanas laterales son visibles al entrar por calle 92.
        for(const v of [-5.444,-2.147,2.147,5.444]){
          c(s*(w/2+.086),y+1.701,v,.133,1.632,2.66,i%3?sombra:vidrio)
          if(!d.detalle)continue
          c(s*(w/2+.173),y+.863,v,.256,.114,2.766,marfil)
          c(s*(w/2+.163),y+1.699,v,.096,1.697,.083,acero)
          if(i<2)d.panel(s*(w/2+.217),y+1.7,v,s*PI/2,2.671,1.628,'laurel-rombos',g=>celosia(g,true))
        }
      }
    }
  }
  const {c,placa,matas}=base(d,-2563.3,-1101,1.109)
  c(-6.736,1.169,.219,4.292,3.157,.537,blanco)
  c(-6.736,2.808,.214,4.417,.213,.634,azul)
  placa(-6.736,1.91,.516,3.972,.612,'Los Laureles','#345384','italic 600 107px serif')
  matas(-6.741,.191,.852,4.143)
  c(-1.974,3.201,-1.683,5.865,.483,3.753,blanco)
  c(-1.97,3.425,-1.661,5.993,.141,3.903,azul)
  for(const u of [-4.594,.692])c(u,1.354,-.266,.331,3.479,.439,blanco)
  for(const y of [.196,1.065,2.244])c(-1.95,y,-.056,5.119,.105,.107,azul)
  for(let i=0;i<27;i++)c(-4.448+i*.193,1.217,-.046,.073,2.283,.079,blanco)
  d.orientar()
  // Revestir el límite ya existente de calle 92 y su curva hacia la
  // carrera 51B. Cada tramo pequeño sigue la pendiente del terreno.
  for(const [x,z,X,Z] of [[-2565.514,-1096.555,-2614.3,-998.6],[-2614.3,-998.6,-2630.5,-1006]]){
    const a=atan2(z-Z,X-x)+PI,l=Math.hypot(X-x,Z-z),n=Math.ceil(l/2.985),w=l/n
    for(let i=0;i<n;i++){
      const u=x+(X-x)*(i+.5)/n,v=z+(Z-z)*(i+.5)/n
      d.caja(u,1.003,v,w+.021,2.242,.299,a,blanco)
      d.caja(u,2.176,v,w+.069,.139,.362,a,azul)
      if(!d.detalle)continue
      d.caja(u,1.018,v,w+.017,.085,.327,a,azul)
      d.caja(u,2.519,v,w+.021,.062,.049,a,blanco)
      d.panel(u,2.399,v,a,w,.409,'laurel-barras',g=>celosia(g,false))
      d.caja(u+.5*w*cos(a),1.051,v-.5*w*sin(a),.182,2.586,.376,a,blanco)
    }
  }
  for(const [x,z] of [[-2611.7,-1073.2],[-2622,-1043.69],[-2640.1,-1053.81]]){
    d.arbol(x,z,8.732,'copa')
    for(let i=0;i<5;i++)d.esfera(x+i-1.96,.431,z+.826,.59,.58+.271*sin(i),.573,i%2?0x63863d:0x7b9a48)
  }
}

// Puerta del Sol. Se conservan las plantas y los giros. Para las dos
// cubiertas de la fila cercana a la 64B sin plantas registradas se estima
// la altura con la foto de Coninsa. Ver norte/rioParque64B.md.
const bloquesSol=[
  [-2121.8,-1990.5,2.651,11.1,15.5,2,1.05,-1.2,1],
  [-2184,-1991,2.626,11.9,17.5,4],
  [-2199.6,-1992.6,2.626,11.1,19.9,4],
  [-2149,-2009.2,2.663,12.7,19.2,4],
  [-2163.6,-2015,2.663,11.1,18.6,4,0,-1.5,1.56],
  [-2180.3,-2013.4,2.663,10.3,16.3,4,0.1,-1.6,1.75],
  [-2197.6,-2024.1,2.651,14.1,19.6,4],
  [-2211.3,-2034,2.638,10.5,18.4,4,0,-2.1,1.5],
  [-2212.4,-2001.1,2.638,10.5,18.4,4,0,-2.1,1.5],
  [-2222.8,-2011.7,2.638,10.5,18.4,4,0,-2.1,1.5],
  [-2226.1,-2034.8,2.626,10.6,18.5,4,0,-2.1,1.5]
]
function puertaSol(d){
  const arcilla=0xe6c2a7,terracota=0xb36143,durazno=0xd99d75
  for(const [i,[x,z,a,w,l,n,tope,z0,z1]] of bloquesSol.entries()){
    // Las franjas grises del tejado se distinguen en la hilera próxima.
    // Los remates de la segunda hilera y el de la esquina son claros.
    const franjas=i===1||i===4||i===6||i===7,techo=franjas?0x85878a:0xdfded8
    const {c}=base(d,x,z,a),h=n===2?6:12.48,paso=h/n
    // Siete contornos en C. El centro de tres de ellos cae en su vano,
    // de ahí que se seleccione cada lote 3,12 m hacia el frente.
    const entrante=tope!==undefined
    function ala(u,v,b,f,remate){
      c(u,h/2-.685,v,b,h+1.37,f,arcilla)
      c(u,h+.151,v,b+.163,.299,f+remate,marfil)
      c(u,h+(u ? .369 : .374),v,b+.259,.133,f+remate+.03,techo)
      if(!d.detalle||u)return
      if(franjas){
        for(let j=-4;j<=4;j++)c(j*b*.108,h+.469,v,.135,.061,f+remate-.083,j%3?0xbdbdb9:0x6b6c6e)
      }else{
        c(-b*.261,h+.452,v,b*.19,.035,f*.707,0xc9c6bc)
        c(b*.294,h+.453,v,b*.138,.039,f*.488,0xd2d0ca)
      }
    }
    if(entrante){
      const u=tope/2-w/4,v=(z0+z1)*.5
      ala(0,(z1+l*.5-.972)*.5,w,l*.5-z1-.972,1.939)
      ala(0,(z0-l*.5+.972)*.5,w,l*.5+z0-.972,1.939)
      ala(u,v,w*.5+tope,z1-z0,.019)
      c(tope+.054,h*.539,v,.123,h*.862,z1-z0-.46,sombra)
      for(let j=0;j<n;j++)c(tope+.136,j*paso+.205,v,.306,.139,z1-z0,marfil)
    }else ala(0,0,w,l-1.944,1.999)
    c(-w*.211,h+.866,-1.947,w*.35,.887,l*.209,0xc4b8a8)
    c(-w*.211,h+1.375,-1.947,w*.364,.134,l*.217,marfil)
    for(const s of lados){
      const v=l/2*s
      c(-s*w*.28,h*.5,v-.623*s,w*.439,h,1.079,durazno)
      c(s*(w*.5-.295),h*.5,v-.555*s,.587,h,1.079,marfil)
      c(s*w*.507,h*.5,s>0&&entrante?z1+.855:1.267,.283,h,1.691,durazno)
      for(let j=0;j<n;j++){
        const y=.182+paso*j
        c(-s*w*.286,y+1.67,v,w*.283,1.615,.157,(i+j)%3?0x504a47:sombra)
        // Ventanal de la sala visto desde dentro en la foto de la torre.
        // Antepecho bajo, tres paños negros y travesaño en el tercio inferior.
        c(s*w*.193,y+1.517,v-.912*s,w*.381,2.159,.147,sombra)
        c(s*w*.201,y+.187,v-.588*s,w*.478,.496,.731,marfil)
        c(s*w*.193,y+.941,v-.811*s,w*.381,.071,.086,negro)
        for(const t of (s>0&&entrante?[-.371,-.219,.241,.373]:[-.289,-.098,.231,.373])){
          c(s*w*.502,y+1.598,t*l,.157,1.376,l*.103,(s+j)%3?vidrio:sombra)
          if(d.detalle)c(s*(w/2+.119),y+.884,t*l,.199,.121,l*.116,marfil)
        }
        if(!d.detalle)continue
        c(-s*w*.286,y+.82,v+s*.052,w*.31,.131,.265,marfil)
        c(s*w*.193,y+2.762,v-.569*s,w*.441,.204,.913,marfil)
        c(s*w*.193,y+.593,v-.27*s,w*.464,.058,.074,0x57443a)
        c(-s*w*.286,y+1.631,v+s*.098,.072,1.612,.082,acero)
        for(let i=0;i<4;i++)c(s*w*(.193+.125*(i-1.5)),y+1.52,v-.817*s,.072,2.238,.083,negro)
        for(const b of [.446,2.597])c(s*w*.193,y+b,v-.81*s,w*.38,.074,.089,negro)
        if((j+Math.round(x))%3)c(s*w*.329,y+1.528,v-.827*s,w*.081,2.003,.019,0xc1b7aa)
      }
    }
  }
  const p=base(d,-2134.75,-2004.925,2.7045)
  // El vaso sale del contorno de la piscina. Borde de piedra y peldaños en un extremo.
  p.c(0,-.388,0,13.395,1.071,9.051,terracota)
  p.c(0,.19,0,12.201,.149,8.214,marfil)
  p.c(0,.275,0,11.783,.077,7.757,0x37b7cb)
  for(let i=0;i<3;i++)p.c(4.422,.318+i*.006,2.838+i*.367,2.899,.016,.353,0x58b9c9+0x071113*i)
  if(d.detalle){
    for(let i=-13;i<=13;i++)p.c(i*.496,.149,0,.027,.017,8.949,arena)
    for(let i=-9;i<=9;i++)p.c(0,.15,i*.481,13.347,.017,.029,arena)
    for(const s of lados){
      d.arbol(6.737*s,3.752,6.88,'palma')
      d.farol(6.327*s,-4.18)
      for(let i=0;i<7;i++)p.c(s*2.878,.314,-2.838+i*.786,5.271,.015,.044,0x62bac2)
    }
  }
  const {c,placa,ventanal,matas}=base(d,-2234.7,-2054.7,2.77328)
  c(0,3.193,-1.67,8.393,.376,4.021,marfil)
  c(0,3.451,-1.623,8.591,.227,4.252,terracota)
  c(5.46,1.092,-1.732,3.09,3.959,3.809,arcilla)
  c(5.46,3.191,-1.732,3.237,.265,4.031,marfil)
  ventanal(5.46,1.909,.208,2.483,1.421,3)
  c(-5.77,1.09,.053,4.279,3.074,.548,durazno)
  c(-5.77,2.674,.053,4.35,.169,.692,marfil)
  placa(-5.77,1.919,.347,3.967,.591,'Puerta del Sol','#5a3426','italic 600 112px serif')
  matas(-5.76,.18,.772,4.103)
  for(const s of lados){
    c(3.712*s,1.202,-.244,.532,3.768,.628,marfil)
    c(1.756*s,.649,-.108,3.499,1.579,.069,0x51443e)
    for(const y of [.147,1.45,2.472])c(1.756*s,y,-.046,3.483,.069,.094,negro)
    for(let i=0;i<18;i++)c(s*(.052+i*.191),1.871,-.065,.045,1.188,.057,negro)
  }
  d.orientar()
}

function vista(id,n,dir,dibujar,ocultar,x,z,X,Z,elevacion,fuente){
  return {id:'riomar-'+id,n,dir,dibujar,ocultar,x,z,a:atan2(X-x,z-Z),elevacion,fuente,radio:165}
}
export const rioDos=[
  vista('meridiem','Le Meridiem · Dulcerna','Calle 84 #59-34 · Riomar',meridiem,[[-1262,-1190],[-1272.9,-1172.4]],-1296,-1183,-1276,-1195,-.12,'https://www.ciencuadras.com/inmueble/local-en-arriendo-en-riomar-barranquilla-3388735'),
  vista('wynwood','Wynwood','Carrera 59B #84-119 · Riomar',wynwood,[[-1383,-1275.2]],-1364,-1296.1,-1373.75,-1280,-.295,'https://cdn2.infocasas.com.uy/repo/img/67649531bd2da_infocdn__7869ccf8-76bf-446f-87e0-8b5c57c23600.jpeg'),
  {...vista('laureles','Los Laureles','Calle 92 #51B-85 · Altos de Riomar',losLaureles,laureles.map(p=>p.slice(0,2)),-2598,-1013.5,-2615,-1030.5,-.237,'https://www.properstar.es/vivienda/122315128'),residenciaPropia:698112562,radio:219},
  {...vista('puerta-sol','Puerta del Sol','Carrera 64 #94-108 · Altos de Riomar',puertaSol,bloquesSol.map(([x,z,a])=>[x+3.12*sin(a),z+3.12*cos(a)]),-2227.52,-2061.67,-2229.2,-2052.94,-.047,'https://co.inmuebles.eu.org/propiedad/2849566-apartamento-en-venta-en-altos-de-riomar-barranquilla'),residenciaPropia:1342572767,radio:267,
    perspectivas:[{vista:'cubiertas',nombre:'Hileras de la carrera 64B',origen:[-2197.6,-2024.1],
      ojo:[-2153.43,39.89,-2039.82],rumbo:atan2(-44.17,-15.72),inclinacion:0.529,campo:49}]}
]
