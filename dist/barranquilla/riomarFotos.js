// Intervenciones por predio de Riomar y Altos de Riomar. Las referencias
// visuales y los alcances de cada fachada se listan en riomarFotos.md.
const {atan2,cos,sin,PI,tan,hypot}=Math
const marfil=0xf8f3e6,hueso=0xe8deca,gris=0x9a9c9a,grafito=0x242b30,
  nogal=0x86513d,laton=0xd9b470,arena=0xcbad90,niebla=0xc1cbcc,luz=0xffe7ae,
  cielo=0x709ead,sombra=0x2b4354,turquesa=0x73acb2,cal=0xfffefa
const lados=[-1,1]

// +Z mira a la calle. Cota fija de la fachada para que las molduras de la
// puerta permanezcan enrasadas aun cuando el edificio pasa entre celdas.
function predio(d,x,z,a){
  d.orientar(x,z,a)
  const c=(u,y,v,w,h,f,color,r=0)=>d.caja(u,y,v,w,h,f,r,color)
  const cuerpo=(u,v,w,h,f,color)=>c(u,h/2-.7,v,w,h+1.4,f,color)
  function paño(u,y,v,w,h,div,color,marco=grafito,filas=1){
    c(u,y,v,w,h,.13,color)
    if(!d.detalle)return
    for(let i=0;i<=div;i++)c(u+(i/div-.5)*w,y,v+.088,.06,h+.05,.072,marco)
    for(let j=0;j<=filas;j++)c(u,y+(j/filas-.5)*h,v+.083,w,.061,.078,marco)
    for(let i=0;i<div;i++){
      const xx=u+w*(i/div-.5)+.11
      c(xx,y,v+.069,.109,h-.09,.014,0xabc5c6)
    }
  }
  function placa(u,y,v,w,h,t,color='#20222a',fuente='600 98px sans-serif',a=0){
    d.panel(u,y,v,a,w,h,'rio-'+t,(g)=>{
      g.fillStyle=color;g.textAlign='center';g.textBaseline='middle';g.font=fuente
      g.fillText(t,512,67,980)
    })
  }
  function jardin(u,v,w,color,alto=.64){
    c(u,alto*.5-.28,v,w,alto+.56,.82,color)
    c(u,alto+.012,v,w+.047,.084,.88,hueso)
    c(u,alto+.09,v,w-.076,.121,.719,0x43312c)
    if(!d.detalle){c(u,alto+.35,v,w,.57,.61,0x557e46);return}
    const n=Math.ceil(w/.451)
    for(let i=0;i<n;i++){
      const xx=u+w*((i+.5)/n-.5)
      d.esfera(xx,alto+.223,v,.366,.303+.074*sin(i*7),.339,i%3?0x477538:0x789240)
      if(i%4===2)d.esfera(xx+.077,alto+.415,v+.173,.13,.14,.13,0xe25b46)
    }
  }
  function escalera(u,v,w,pasos,altura,fondo,color){
    for(let i=0;i<pasos;i++){
      const h=altura*(pasos-i)/pasos,Z=v+fondo*(i+.5)
      c(u,h*.5-.26,Z,w,h+.52,fondo+.03,color)
      if(d.detalle)c(u,h-.015,Z,w+.03,.053,fondo+.087,hueso)
    }
  }
  function planta(u,v,h){
    d.tronco(u,.3,v,.321,.29,.67,0x7f5a45)
    d.tronco(u,.606,v,.355,.35,.09,arena)
    if(d.detalle)for(let i=0;i<10;i++){
      const b=i*2.4,r=.49+.06*sin(i)
      d.viga(u,.49,v,u+sin(b)*r,h+.22*cos(i*3),v+cos(b)*r,.067,i%3?0x456839:0x75903d)
    }
  }
  return {c,cuerpo,paño,placa,jardin,escalera,planta}
}

// Planta con nave diagonal. Los tangentes del frente forman la rotonda,
// el alero y los cuatro peldaños concéntricos sobre el atrio.
function espiritu(d){
  const {c,cuerpo,paño,jardin}=predio(d,-2547.25,-1633.14,-2.85)
  const caliza=0xf0e9d8,hierro=0x323435
  cuerpo(0,-12.48,14.48,8.26,21.15,caliza)
  cuerpo(1.51,-23.13,24.53,8.07,22.46,caliza)
  c(3.53,2.93,-27.79,30.94,9.26,22.31,caliza,.634)
  c(3.53,7.607,-27.79,31.39,.22,22.86,hueso,.634)
  c(12.11,2.86,-19.05,10.54,8.69,13.2,caliza,.09)
  c(-18.61,2.32,-16.32,23.81,7.21,10.08,hueso,.39)
  c(-26.44,1.77,-9.96,8.44,6.26,14.26,caliza,-.296)
  c(-26.44,5.17,-9.96,8.79,.62,14.31,arena,-.296)
  for(const s of lados){
    c(s*10.54,3.28,-8.51,12.09,9.26,.72,caliza,s*.794)
    c(s*5.38,3.25,1.26,5.02,9.19,.64,caliza,-s*.759)
    cuerpo(s*6.96,-.47,.63,7.81,7.69,caliza)
    if(d.detalle)for(let i=0;i<12;i++){
      c(s*(3.976+.279*i),7.79+.031*i,1.09+.26*i,.48,.11+.061*i,.66,caliza,-s*.754)
    }
  }
  const n=d.detalle?25:13
  function arco(r,centro,y,altura,prof,angulo,color,piezas=n){
    for(let i=0;i<piezas;i++){
      const a=((i+.5)/piezas-.5)*angulo,w=2*(r+prof/2)*tan(angulo*.5/piezas)+.014
      c(sin(a)*r,y,centro+cos(a)*r,w,altura,prof,color,a)
    }
  }
  arco(3.92,-1.01,4.58,11.51,.46,PI,marfil)
  d.tronco(0,10.33,-1.01,4.067,4.067,.187,hueso)
  for(const s of lados){
    cuerpo(s*1.17,2.53,2.17,12.11,1.86,marfil)
    for(let i=0;i<9;i++)c(s*(.207+i*.237),12.07+i*.018,2.53,.251,.164+.036*i,1.86,marfil)
    c(s*.119,14.01,3.553,.049,3.81,.075,hierro)
    c(s*1.978,2.13,3.88,.581,4.59,1.21,caliza)
    c(s*1.556,2.022,2.994,.73,3.39,1.13,hueso)
    jardin(3.33*s,2.49,2.27,caliza,.972)
    // Ventanas estrechas sobre el arco de la nave.
    const a=s*.85
    for(let i=0;i<6;i++){
      c(3.24*s,1.54+i*.907,1.833,1.46,.909,.171,[0x295f86,0x307858,0x365891,0x833d3a,0x224b68,0x608364][i],a)
      if(d.detalle)c(3.31*s,1.98+i*.907,1.885,1.48,.053,.06,hierro,a)
    }
    for(const k of lados)d.viga(s*3.28+k*.492,6.53,1.89-s*k*.548,s*3.28,7.286,1.89,.088,hierro)
  }
  c(0,11.287,3.56,.218,2.82,.226,hierro)
  c(0,15.037,3.56,1.712,.231,.123,hierro)
  c(0,13.54,3.56,.058,3.37,.059,hierro)
  paño(0,1.958,3.544,2.84,2.87,2,sombra,hierro)
  c(0,3.408,3.611,3.07,.18,.16,gris)
  for(const s of lados)d.viga(s*.127,1.19,3.73,s*.127,2.13,3.73,.023,niebla)
  // Paños emplomados con remate en punta. El color pertenece a la malla,
  // no se toma la textura de la foto de referencia.
  const tonos=[0x284e6d,0x365d81,0xa25a4a,0x6d7d87,0x647454,0x28385d]
  for(let i=-5;i<=5;i++){
    const superior=8.44-Math.abs(i)*.211
    c(i*.261,(superior+4.38)/2,3.534,.261,superior-4.38,.132,tonos[(i+6)%6])
    if(d.detalle)for(let j=0;j<6;j++){
      const y=4.79+j*.58
      if(y+.278>superior)break
      c(i*.261,y,3.618,.249,.559,.043,tonos[(i*3+j+21)%6])
    }
  }
  for(let i=-2;i<=2;i++)c(i*.551,6.114,3.669,.039,3.111,.036,hierro)
  for(let i=0;i<3;i++)c(0,5.04+i*.987,3.66,2.68,.05,.063,hierro)
  for(const s of lados)d.viga(s*1.43,7.236,3.67,0,8.529,3.67,.091,hierro)
  if(d.detalle){
    d.esfera(-.05,7.379,3.687,.208,.254,.046,0xd7a680)
    d.viga(-.18,5.566,3.69,.008,6.96,3.69,.384,0xbdd5db)
    for(const s of lados)d.viga(.01,6.73,3.689,.766*s,7.19,3.689,.118,0xbdd5db)
  }
  arco(5.27,-1.061,4.49,.71,2.71,2.074,marfil)
  arco(6.626,-1.061,4.853,.078,.119,2.074,hueso)
  for(let k=0;k<4;k++){
    const y=.567-k*.16
    arco(7.21+.377*k,-2.938,y-.561,1.11,2.49,1.798,k%2?arena:0xc4b198)
    if(d.detalle)arco(8.449+.377*k,-2.938,y,.046,.14,1.798,hueso)
  }
  c(0,-.071,3.346,12.26,1.192,1.97,arena)
  for(const s of lados){
    c(s*7.421,.311,3.042,.198,1.211,3.86,hueso)
    d.viga(s*7.419,1.463,1.36,s*7.419,.882,5.69,.046,niebla)
    d.arbol(17*s,-3,7.66,'copa')
    d.arbol(20*s,-2.81,9.34,'palma')
  }
  d.orientar()
}

// Dos predios colindantes en la carrera 52. Las placas que se leen en
// las fotografías son los identificadores visibles desde la calle.
function boutique(d){
  const {c,cuerpo,paño,jardin,placa,escalera}=predio(d,-2652.52,-1134.75,2.974)
  cuerpo(3.17,-8.39,16.48,6.36,15.81,hueso)
  cuerpo(.1,-6.52,9.87,11.63,12.02,marfil)
  c(-2.43,7.49,.14,4.827,7.87,1.314,cal)
  c(1.893,9.61,.077,4.443,3.86,1.158,marfil)
  c(-2.507,1.714,-.44,4.66,3.706,.366,grafito)
  for(let i=0;i<27;i++)c(-2.51,.078+i*.13,-.223,4.61,.044,.077,0x7f7771)
  paño(2.533,4.528,-.328,3.42,6.956,3,0x46687a,grafito,4)
  for(const s of lados){
    c(2.533+s*.15,2.27,-.166,.036,1.021,.078,niebla)
    c(2.533+s*1.933,4.384,-.123,.41,8.44,1.11,cal)
  }
  c(2.44,8.029,.62,4.76,.32,2.37,cal)
  paño(-2.67,5.941,.882,3.91,2.196,3,0xb69772)
  paño(-2.511,9.849,.892,3.29,1.423,2,sombra)
  paño(.411,9.34,.817,.892,3.62,1,0x556d71)
  paño(3.062,9.46,.717,2.12,1.779,2,sombra)
  c(.013,6.644,1.069,.89,5.43,.697,niebla)
  c(.101,7.066,1.436,.405,.689,.049,grafito)
  c(3.069,11.04,1.148,3.463,.204,1.768,marfil)
  c(.244,2.411,-.017,1.13,2.378,.876,marfil)
  placa(.255,2.649,.448,1.001,.353,'92111','black','800 119px sans-serif')
  for(let i=0;i<5;i++)c(-4.18+i,3.53,.201,.194,.037,.223,luz)
  escalera(2.488,-.15,3.77,7,1.14,.386,0xb38863)
  jardin(-.04,1.722,1.265,gris,.718)
  jardin(4.993,1.35,1.172,gris,1.27)
  d.esfera(-.1,1.279,1.688,.672,.692,.597,0x4c7141)
  for(let i=0;i<3;i++)paño(8.217,1.68+i*1.887,-.438,4.73,1.01,4,sombra,marfil)
  c(8.21,6.31,-8.41,6.49,.38,16.012,0x9b573d)
  d.orientar()
}
function nico(d){
  const {c,cuerpo,paño,jardin,placa,escalera}=predio(d,-2636.72,-1133.51,-3.126)
  cuerpo(-3.206,-7.684,17.29,6.31,14.91,hueso)
  cuerpo(-.18,-7.321,9.63,7.86,13.471,marfil)
  paño(-2.292,1.941,-.161,2.31,2.483,2,0x507480,niebla)
  c(-3.938,1.924,-.164,1.023,3.877,.187,nogal)
  for(let i=0;i<3;i++)placa(-3.939,2.731-i*.376,-.044,.86,.428,['92','—','99'][i],'#152328','900 112px sans-serif')
  for(const u of [1.309,3.892]){
    c(u,1.267,-.173,2.256,2.633,.168,0xd9dede)
    if(d.detalle)for(let i=0;i<11;i++)c(u,.2+i*.217,-.068,2.256,.024,.05,0xb6c2c1)
  }
  for(const [u,w,tope] of [[-2.482,4.333,7.89],[1.959,4.168,7.012]]){
    const h=tope-3.623
    paño(u,3.93+h*.44,-.151,w-.58,h-.93,3,u>0?turquesa:sombra,niebla)
    c(u,tope,.681,w+.21,.19,2.398,nogal)
    c(u,3.594,.649,w+.074,.41,2.31,0xbf8265)
    c(u,4.26,1.681,w,.989,.063,0x8ababc)
    if(d.detalle){
      c(u,4.762,1.682,w,.054,.083,niebla)
      for(let i=-2;i<=2;i++)c(u+i*w*.231,4.243,1.729,.038,1.012,.052,gris)
      for(let i=0;i<13;i++)c(u+w*(i/13-.461),tope-.101,.865,.196,.01,1.686,0x9e6344)
    }
    for(const s of lados)c(u+s*w*.494,h*.5+3.56,.679,.212,h+.19,2.27,marfil)
  }
  c(4.53,3.23,.044,1.503,6.661,1.46,marfil)
  c(-8.37,6.373,-7.478,7.046,.221,15.287,0xae583a)
  for(let j=0;j<2;j++)paño(-8.39,1.81+3.11*j,-.131,4.891,1.633,6,sombra,nogal)
  escalera(-2.567,-.1,3.344,5,.824,.486,gris)
  for(const u of [-.743,-4.432])d.viga(u,1.633,.011,u,.89,2.577,.036,gris)
  jardin(.022,2.578,1.48,0xb7745c,.382)
  d.esfera(0,.835,2.442,.747,.745,.681,0x628b3e)
  d.arbol(-6.79,2.91,6.87,'palma')
  d.orientar()
}

// En Plaza 59 el local de la esquina vuelve sobre la cara perpendicular.
// Los cristales terminan detrás de la perfilería y las sillas de la terraza.
function epoca(d){
  const {c,cuerpo,paño,placa,planta,jardin}=predio(d,-1337.15,-1152.95,.897)
  const azul=0x224574,tinta=0x162f57,miel=0xae865a
  cuerpo(-.88,-4.033,21.46,5.78,7.61,marfil)
  cuerpo(-.31,-10.806,9.891,5.78,8.09,marfil)
  c(-15.414,2.171,-6.227,8.59,7.25,15.02,marfil,.267)
  c(6.13,2.23,-8.173,3.713,7.1,16.112,hueso,-.242)
  c(-.946,5.876,-3.77,21.965,.229,8.96,hueso)
  paño(3.62,2.28,-.099,11.74,3.975,8,0x6794a4,niebla)
  paño(-6.47,2.19,-.118,7.24,3.767,5,0x547683,gris)
  for(const u of [-10.29,-2.549,9.549])c(u,2.316,.09,.477,4.944,.55,marfil)
  c(3.522,4.796,.348,12.38,1.147,.193,azul)
  placa(3.563,4.789,.462,5.48,1.067,'É P O C A','#ffe7ae','500 107px Georgia,serif')
  placa(-.187,4.779,.462,3.11,.495,'SPECIALTY COFFEE','#fff6dd')
  placa(7.531,4.776,.462,3.11,.495,'ALL DAY CAFÉ','#fff6dd')
  for(const s of lados){
    c(3.522,4.796+s*.513,.457,12.291,.028,.027,marfil)
    c(3.522+s*6.11,4.796,.457,.028,1.029,.027,marfil)
    c(3.51+s*.161,1.759,.091,.036,.828,.063,laton)
  }
  // Retorno del rótulo y persianas de listones orientales.
  c(9.822,4.794,-3.671,.169,1.132,7.987,tinta)
  c(9.797,2.438,-3.483,.187,3.2,7.33,0x50778b)
  placa(9.938,4.829,-2.884,5.42,1.011,'É P O C A','#ffe7ae','500 107px Georgia,serif',PI/2)
  if(d.detalle)for(let i=0;i<19;i++)c(9.939,1.107+i*.149,-3.478,.089,.071,7.31,miel)
  c(2.057,5.52,1.662,15.704,.219,4.771,marfil)
  c(2.057,5.378,1.846,15.694,.072,4.231,0xd1c3ae)
  // Pavimento, bombillas esféricas y mesas de la galería.
  c(3.472,-.33,1.96,13.19,1.182,3.919,gris)
  if(d.detalle){
    for(let j=0;j<4;j++)for(let i=0;i<13;i++)c(i-2.5,.267,j+.47,.995,.032,.957,(i+j)%2?hueso:niebla)
    for(let i=0;i<9;i++){
      c(i*1.643-4.46,5.307,3.116,.16,.063,.151,luz)
      if(i%2===0){
        const u=-1.69+i*1.299
        c(u,3.951,.483,.031,.643,.03,nogal)
        d.esfera(u,3.516,.48,.179,.18,.183,luz)
      }
    }
    for(const u of [-.358,1.359,6.087,7.795]){
      const v=2.104
      d.tronco(u,1.071,v,.461,.461,.081,nogal)
      d.tronco(u,.662,v,.045,.045,.742,grafito)
      for(const s of lados){
        c(u,.748,v+s*.732,.52,.08,.514,miel)
        c(u,1.053,v+s*.955,.53,.323,.056,nogal)
        for(const k of lados){
          c(u+k*.22,.732,v+s*.965,.045,.883,.051,grafito)
          c(u+k*.22,.513,v+s*.542,.045,.431,.043,grafito)
        }
      }
    }
    planta(-1.91,1.117,2.34);planta(8.978,.883,2.42)
    c(1.734,1.001,3.144,.761,1.253,.064,nogal)
    c(1.733,1.008,3.187,.68,1.099,.049,grafito)
    placa(1.731,1.262,3.229,.596,.32,'CAFÉ','#fff3cf')
    for(let i=0;i<6;i++)c(1.723,1.042-.082*i,3.217,.38+.12*cos(i),.021,.021,marfil)
  }
  jardin(-3.377,.677,2.359,marfil,.568)
  d.orientar()
}

function amaria(d){
  const {c,cuerpo,paño,placa,jardin,escalera}=predio(d,-2505.7,-1436.6,-2.451)
  const menta=0x598780,verde=0x365e57
  cuerpo(0,-9.041,20.56,6.627,17.396,hueso)
  cuerpo(-4.488,-3.329,11.637,6.744,5.786,menta)
  paño(-4.603,1.754,-.227,10.95,2.734,5,0x658588,marfil)
  paño(-4.59,4.961,-.213,10.855,2.014,6,0x345965,niebla)
  for(const u of [-9.923,-5.11,.585])c(u,1.542,.009,.438,3.677,.431,menta)
  c(-4.501,3.463,-.029,11.64,1.078,.736,menta)
  c(-4.501,6.339,.044,11.66,.895,.959,verde)
  for(const u of [-7.292,-1.933])for(const s of lados){
    d.viga(u+2.516*s,5.957,.02,u-2.516*s,3.969,.038,.063,verde)
  }
  c(-4.44,3.578,2.193,12.072,.155,4.624,grafito)
  for(const u of [-9.593,.324]){
    c(u,1.661,4.384,.132,4.161,.138,grafito)
    d.viga(u,3.643,4.437,-4.58,5.856,.184,.041,grafito)
  }
  for(const u of [-7.96,-4.564,-1.224])c(u,3.494,2.439,.117,.057,3.882,luz)
  placa(-4.504,4.037,4.561,6.795,1.013,'amaría','#fffefa','bold 115px Georgia,serif')
  if(d.detalle){
    for(let i=0;i<22;i++)c(-4.42,3.476,.329+i*.191,11.938,.068,.082,0x384240)
    for(let i=0;i<11;i++)c(-9.624+i,2.883,.112,.16,.086,.151,luz)
    for(let i=0;i<3;i++){
      c(-9.817,1.621+i*.086,1.889,.048,.086,3.149,menta)
      c(-4+i*.264,1.752,-.038,.028,.562,.037,niebla)
    }
  }
  jardin(-7.697,3.888,5.184,marfil,.448)
  jardin(-.616,3.864,2.308,marfil,.448)
  for(let i=0;i<20;i++)d.viga(-9.921+i*.232,.617,3.89,-9.921+i*.232+.157*cos(i),1.222+.122*cos(i),3.98,.088,verde)
  // El vecino claro de la derecha y su escalera exterior.
  paño(5.937,4.317,-.261,5.851,1.962,8,sombra,marfil,3)
  c(5.809,5.991,.681,8.68,.32,2.149,marfil)
  escalera(3.837,.011,2.075,12,2.492,.285,gris)
  for(const s of lados){
    d.viga(3.837+s,3.527,.025,3.837+s,1.101,3.377,.052,grafito)
    c(3.837+s,.571,3.384,.074,1.108,.074,grafito)
  }
  d.arbol(-9.211,5.517,6.89,'copa')
  d.orientar()
}

function vista(id,n,dir,dibujar,ocultar,x,z,X,Z,elevacion,fuente){
  return {id:'riomar-'+id,n,dir,dibujar,ocultar,x,z,a:atan2(X-x,z-Z),elevacion,fuente,radio:164}
}
export const riomarFotos=[
  vista('espiritu-santo','Parroquia Espíritu Santo','Calle 96 #56-10 · Altos de Riomar',espiritu,[[-2541,-1619]],-2555.32,-1658.09,-2548.2,-1636.5,-.212,'https://www.escuelateologiasje.com/images/_pitagoras_website/slider-portada-parroquia.jpg'),
  vista('epoca','Época · Plaza 59','Calle 84 #58-47 · Riomar',epoca,[[-1339,-1158]],-1318.75,-1148.97,-1334.98,-1155.7,-.094,'https://epocacafe.co/pages/epoca-plaza-59'),
  vista('amaria','Amaría Repostería','Calle 94 #53-44 · Altos de Riomar',amaria,[[-2499.9,-1429.7]],-2509.69,-1448.64,-2503.76,-1441.94,-.168,'https://amaria-reposteria.wheree.com/'),
  vista('boutique-m','Hotel Boutique M','Carrera 52 #92-111 · Altos de Riomar',boutique,[[-2657,-1127.3]],-2644.1,-1153.7,-2652.5,-1134.75,-.193,'https://destinia.com/es/hoteles/america-del-sur/colombia/atlantico/barranquilla/boutique-m/ho-747891'),
  vista('casa-nico','Hotel Casa Nico','Carrera 52 #92-99 · Altos de Riomar',nico,[[-2633.4,-1125.9]],-2632,-1154,-2636.72,-1133.51,-.132,'https://www.booking.com/hotel/co/casa-nico.en-gb.html')
]
