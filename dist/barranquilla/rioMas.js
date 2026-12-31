// Dos edificios de esquina y de medianera. +Z apunta a la carrera de acceso.
// Fuentes, medidas y límites en source/barranquilla/norte/rioMas.md.
const {PI,cos,sin,atan2,hypot}=Math
const blanco=0xfbf9f4,marmol=0xe9dfcb,caliza=0xc8b99e,bronce=0x504940,
      inox=0xb9c2c1,vidrio=0x47637a,negro=0x202535,azul=0x374f67

function fachada(d,x,z,a){
  d.orientar(x,z,a)
  const caja=(u,y,v,w,h,l,t,r=0)=>d.caja(u,y,v,w,h,l,r,t)
  function ventana(u,y,v,w,h,n,color=vidrio,borde=inox){
    caja(u,y,v,w,h,.125,color)
    if(!d.detalle)return
    for(let j=0;j<=n;j++)caja(u+w*(j/n-.5),y,v+.087,.071,h,.066,borde)
    for(const s of [-1,1])caja(u,y+s*h*.5,v+.082,w+.07,.073,.065,borde)
  }
  function seto(x,z,w){
    caja(x,.284,z,w,.849,.684,caliza)
    if(!d.detalle)return
    const n=Math.ceil(w*3.3)
    for(let k=0;k<n;k++){
      const p=x+w*((k+.5)/n-.5),h=.26+.122*sin(17*k)
      d.esfera(p,.703,z,.264,h,.293,k%3?0x63782b:0x697847)
    }
  }
  // Cada perfil sigue una curva en planta. Las tangentes del borde
  // exterior y de la baranda coinciden con la línea de la losa.
  function tramo(u,v,U,V){
    const r=atan2(v-V,U-u),w=hypot(U-u,V-v),x=(u+U)*.5,z=(v+V)*.5
    return (y,h,l,t,offset=0,margen=.031)=>
      caja(x+sin(r)*offset,y,z+cos(r)*offset,w+margen,h,l,t,r)
  }
  return {caja,ventana,seto,tramo}
}

// La planta del edificio se abre hacia la calle 90. La punta derecha y el
// encuentro de las dos ondas conservan la orientación de la huella 674744528.
function vitra(d){
  const {caja,ventana,seto,tramo}=fachada(d,-2043.3,-1453.6,-.68)
  const h=53.04,y0=6.69,paso=(h-y0)/15
  caja(.22,h*.5-.775,-1.95,35.42,h+1.55,10.67,blanco)
  caja(-15.889,h*.5-.5,3.55,3.18,h+1,1.17,blanco)
  caja(16.889,h*.5-.614,4.321,1.832,h+1.228,2.118,marmol)
  // Fachada de vidrio en dos planos y esquina transparente en el vestíbulo.
  caja(8.91,3.108,4.134,17.32,7.018,1.432,marmol)
  ventana(9.38,3.666,4.914,12.608,5.36,8,0x334857,bronce)
  for(let j=0;j<=9;j++)caja(9.385,.984+j*.594,5.033,12.656,.074,.099,inox)
  caja(15.698,3.655,3.908,.119,5.34,2.052,vidrio)
  if(d.detalle)for(let k=0;k<=9;k++)caja(15.761,.984+k*.594,3.908,.096,.073,2.099,inox)
  for(const u of [1.637,16.678])caja(u,3.161,5.161,u>10?1.848:2.67,6.926,1.12,blanco)
  caja(9.381,.306,5.021,12.659,1.268,.499,caliza)
  if(d.detalle){
    for(let j=0;j<22;j++)caja(3.237+.574*j,.779,5.284,.543,.311,.062,j%2?marmol:caliza)
    for(let k=0;k<2;k++)caja(9.276+k*1.557,2.01,5.063,1.502,2.558,.131,0x5a7378)
    for(const s of [-1,1])caja(10.055+s*.135,1.981,5.182,.049,1.262,.068,inox)
  }
  caja(-6.187,4.951,3.974,13.58,3.277,1.243,marmol)
  ventana(-6.106,2.319,3.508,9.579,2.671,8,azul,bronce)
  caja(-14.861,1.72,4.259,4.927,3.776,.402,bronce)
  if(d.detalle)for(let j=0;j<27;j++)caja(-14.857,.657+j*.109,4.494,4.831,.041,.051,0x796e5d)
  caja(-8.26,3.634,4.74,19.323,.247,2.943,blanco)
  caja(-12.113,2.184,5.298,.459,3.147,.468,blanco)
  // Cubierta sobre el lobby y primer balcón de doble altura.
  for(let j=0;j<15;j++){
    const y=y0+j*paso
    for(const [u,w,n] of [[-9.303,7.822,4],[-1.699,6.283,3],[5.358,6.52,3],[13.789,6.369,4]]){
      ventana(u,y+1.473,3.449,w,2.515,n,(j+Math.floor(u))%4?vidrio:azul)
    }
    // Reverso visible desde Alhambra. Los huecos cortos alternan con
    // ventanas de dos hojas. La pauta se prolonga por encima de la foto.
    for(const [u,w,H] of [
      [-16.433,.74,.742],[-11.233,2.184,1.892],[-9.42,.764,.731],
      [-7.491,2.462,1.417],[-4.368,2.842,1.422],[-1.195,1.86,1.421],
      [2.863,1.714,1.392],[5.171,1.549,1.436],[8.46,2.582,1.494],
      [11.418,1.729,1.402],[14.438,2.877,1.415],[16.837,.86,.764]
    ]){
      const r=y+(H<1?1.901:1.442)
      caja(u,r,-7.324,w,H,.115,H<1?azul:vidrio)
      if(d.detalle&&w>1){
        caja(u,r,-7.397,.074,H,.071,inox)
        caja(u,r-H*.5,-7.395,w+.093,.067,.178,caliza)
      }
    }
    // Galería angosta, paño en sombra, dintel y baranda blanca.
    caja(-14.192,y+1.467,-7.329,2.752,2.429,.135,azul)
    caja(-14.192,y+.071,-7.821,2.863,.171,1.278,marmol)
    caja(-14.192,y+1.015,-8.366,2.825,.066,.083,blanco)
    caja(-14.192,y+.57,-8.339,2.775,.803,.053,0x84969d)
    for(const x of [-15.672,-12.778])caja(x,y+1.529,-7.862,.207,3.096,1.196,blanco)
    if(d.detalle){
      caja(-14.157,y+1.452,-7.437,.079,2.414,.089,inox)
      for(const u of [-15.458,-14.605,-13.705,-12.902])caja(u,y+.55,-8.379,.048,.901,.063,blanco)
    }
    for(const s of [-1,1])for(const p of [-5.5,-2.641,.394]){
      caja(.22+17.737*s,y+1.611,p,.135,1.708,1.996,vidrio)
      if(d.detalle)caja(.22+17.823*s,y+1.608,p,.084,1.744,.068,inox)
    }
    caja(2.611,y+1.51,4.198,.228,3.083,1.696,blanco)
  }
  // Parábola cóncava a la izquierda y convexa a la derecha. Los extremos
  // se unen en el montante blanco, sin superponer dos terrazas planas.
  for(const [u,U,v,V,sag] of [[-14.318,2.73,6.988,5.747,.851],[2.73,17.559,5.747,8.39,-.49]]){
    const n=d.detalle?10:5,p=t=>v+t*(V-v)+4*t*(1-t)*sag,w=(U-u)/n
    for(let i=0;i<n;i++){
      const m=u+i*w,z=p(i/n),Z=p((i+1)/n),borde=tramo(m,z,m+w,Z)
      const fondo=(z+Z)*.5-3.205
      for(let k=0;k<=15;k++){
        const y=y0+k*paso
        caja(m+w*.5,y,3.205+fondo*.5-.154,w+.005,.193,fondo-.307,marmol)
        borde(y,.386,.409,blanco,-.197)
        if(k===15)continue
        borde(y+.645,.922,.092,0x92aab2,-.233)
        borde(y+1.118,.064,.075,inox,-.226)
        if(d.detalle){
          caja(m,y+.657,z-.249,.057,.971,.076,inox)
          borde(y+.235,.117,.153,blanco,-.066)
        }
      }
    }
  }
  caja(2.731,h/2+3.301,5.175,.256,h-y0,1.119,blanco)
  caja(.26,h-.035,-1.917,35.475,.336,10.754,blanco)
  caja(-1.761,h+1.401,-1.874,9.196,2.474,7.316,marmol)
  // Rótulo exento y celosía blanca visibles en el extremo de la esquina.
  caja(14.485,1.454,12.469,4.961,2.102,.297,blanco)
  for(let i=0;i<19;i++)caja(17.088+.158*i,1.43,12.429,.071,2.029,.286,blanco)
  d.panel(14.466,1.595,12.633,0,4.706,1.359,'riomar-vitra-57',g=>{
    g.strokeStyle='#44423e';g.lineWidth=7;g.lineJoin='round';g.lineCap='round'
    for(const a of [[[87,36],[201,112],[301,21]],[[360,55],[360,112]],[[354,22],[357,22]],[[459,19],[459,109]],[[397,46],[540,46]],[[559,108],[559,50],[636,50]],[[620,109],[680,17],[861,76],[777,72],[777,111]]]){
      g.beginPath();g.moveTo(...a[0]);for(const v of a.slice(1))g.lineTo(...v);g.stroke()
    }
    g.fillStyle='#44423e';g.font='47px sans-serif';g.fillText('57',830,114)
  })
  seto(14.5,12.956,4.956)
  seto(13.244,6.479,5.698)
  seto(4.805,6.046,2.917)
  seto(-2.134,11.052,4.197)
  d.adoquin(5.439,10.778,6.269,10.556,0x807d73)
  d.adoquin(-13.857,9.31,6.289,9.612,0x797870)
  for(const [u,v,H] of [[-15.853,11.93,10.051],[-6.876,9.516,6.752],[-4.674,12.469,7.103]])
    d.arbol(u,v,H,'palma')
  d.orientar()
}

// Gaia. El frente mira a la carrera 58 y el lateral izquierdo al K-58.
// El número de balcones se estima a partir de la foto de la obra.
function gaia(d){
  const {caja,ventana,seto,tramo}=fachada(d,-1328.1,-1045.4,2.647)
  const h=37.44,acero=0xc4cbd4,ahumado=0x233249
  caja(0,h*.5-.618,-1.092,9.267,h+1.236,20.516,caliza)
  caja(2.136,h*.5-.45,10.062,4.97,h+.9,1.877,caliza)
  // Fustes continuos de sección redondeada entre los ventanales.
  for(const u of [-4.094,.245,4.275]){
    d.tronco(u,h*.5-.262,10.846,.516,.516,h+1.142,caliza)
    if(d.detalle)for(let i=1;i<12;i++)d.tronco(u,3.12*i,10.846,.522,.522,.032,0x9d8e79)
  }
  for(const s of [-1,1])for(const v of [8.823,3.221,-.972,-6.039,-10.767]){
    d.tronco(s*4.328,h*.5-.283,v,.485,.485,h+1.18,caliza)
  }
  // Cada terraza describe un arco circular entre los dos pilares del frente.
  const n=d.detalle?10:6
  const arco=i=>{
    const t=1.051*(2*i/n-1)
    return [-1.919+2.221*sin(t),9.384+2.221*cos(t)]
  }
  for(let j=0;j<11;j++){
    const y=3.12*(j+1)
    ventana(-1.926,y+1.467,9.212,3.681,2.583,3,negro,bronce)
    ventana(2.252,y+1.532,11.073,3.467,3.079,2,j%4===2?negro:ahumado,negro)
    caja(2.254,y+1.01,11.177,3.452,.071,.065,negro)
    for(let k=0;k<n;k++){
      const [x,z]=arco(k),[X,Z]=arco(k+1),arista=tramo(x,z,X,Z)
      const fondo=(z+Z)*.5-9.132
      caja((x+X)/2,y+.084,9.132+fondo*.5-.103,X-x+.005,.213,fondo-.206,marmol)
      arista(y+.205,.681,.31,blanco,-.148,.076)
      arista(y+1.136,.079,.076,acero,-.116)
      if(!d.detalle)continue
      for(let i=0;i<3;i++)arista(y+.679+.154*i,.036,.049,acero,-.116)
      if(k%3===1)caja(x,y+.824,z-.115,.055,.601,.055,acero)
    }
    if(d.detalle)d.tronco(-1.951,y-.048,10.331,.167,.167,.062,0xffeca9)
    // Dos paños oscuros vistos desde la obra contigua y las ventanas traseras.
    for(const s of [-1,1]){
      for(const [p,w] of [[6.044,4.679],[1.154,3.277],[-3.508,4.198],[-8.388,3.806]]){
        const principal=p>0,H=principal?3.069:1.784
        const altura=y+(principal?1.529:1.589)
        caja(4.683*s,altura,p,.133,H,w,principal?ahumado:azul)
        if(!d.detalle)continue
        for(let k=-1;k<=1;k++)caja(4.768*s,altura,p+.247*w*k,.057,H,.062,negro)
        caja(4.777*s,altura-.476,p,.063,.064,w,negro)
        if(!principal)caja(4.721*s,altura-.969,p,.299,.153,w+.095,marmol)
      }
      caja(2.116*s,y+1.632,-11.402,3.252,1.649,.121,azul)
    }
  }
  caja(.018,h-.099,-1.085,9.539,.293,20.631,blanco)
  caja(2.203,h-.276,10.172,4.386,.553,1.924,blanco)
  caja(-.328,h+1.029,-2.181,4.125,1.964,6.309,caliza)
  caja(-.328,h+2.089,-2.181,4.366,.168,6.548,blanco)
  for(const s of [-1,1])caja(s*4.54,h+.34,-1.023,.079,.695,20.459,negro)
  // La base no está completa en las fotos. Sin rótulo o número especulativo.
  ventana(-1.93,1.339,9.208,3.669,2.636,4,azul,negro)
  ventana(2.247,1.432,11.064,3.413,2.813,3,ahumado,negro)
  for(let k=0;k<5;k++){
    const y=-.123*k
    caja(-1.909,y-.512,11.005+k*.426,3.578,1.038,.449,marmol)
    caja(-1.909,y+.027,11.005+k*.426,3.64,.085,.493,blanco)
  }
  caja(-1.908,2.853,9.905,3.739,.342,1.693,bronce)
  d.adoquin(-1.91,16.229,3.742,6.451,0xab8d79)
  seto(2.394,12.334,3.876)
  seto(2.771,15.331,3.129)
  d.arbol(4.402,16.003,6.773,'palma')
  d.orientar()
}
export const rioMas=[
  {id:'riomar-vitra-57',n:'Vitra 57',dir:'Carrera 57 #90-38 · Altos de Riomar',
   x:-2041.33,z:-1420.52,a:atan2(.47,22.02),elevacion:-.262,radio:175,
   ocultar:[[-2043.3,-1453.6]],dibujar:vitra,
   edificio:{x:-2043.3,z:-1453.6,h:53.04,ancho:35.6,encuadre:.595,nombre:'Vitra 57'},
   fuente:'https://cdn4.fincaraiz.com.co/repo/img/th.outside800x600.697ccea6e8e22_infocdn__107345-1-1769784645-29jpg.jpg'},
  {id:'riomar-gaia-58',n:'Edificio Gaia',dir:'Carrera 58 #82-59 · Riomar',
   x:-1306.75,z:-1065.09,a:atan2(-16.813,-11.177),elevacion:-.389,radio:153,
   ocultar:[[-1328.1,-1045.4]],dibujar:gaia,alcance:'Balcones y ventanales',
   edificio:{x:-1328.1,z:-1045.4,h:37.44,ancho:9.3,encuadre:.425,nombre:'Edificio Gaia'},
   fuente:'https://edificaciondeproyectos.com/portfolio-item/edificio-gaia/'}
]
