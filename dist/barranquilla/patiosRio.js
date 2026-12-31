// Villa Santos. Posiciones y polígonos de OSM, acabados estimados a partir de
// fotos del barrio. Véanse referencias, alturas y límites en norte/patiosRio.md.
// x y z originales para el índice, centro del volumen, giro hacia la vía privada,
// ancho, fondo, módulos de fachada y plantas. La fila 8 de Petrópolis tiene patio.
const petro=[
  [-3461,-1249.9,-3460.94,-1249.82,2.6249,10.12,11.92,1,2],
  [-3473.8,-1256.4,-3473.85,-1256.45,2.62845,14.46,10.79,2,1],
  [-3489.3,-1263.6,-3489.31,-1263.63,2.60346,15.02,10.77,2,1],
  [-3503.1,-1270.1,-3503.04,-1270.09,2.71597,8.23,10.11,1,1],
  [-3439.8,-1265.2,-3439.87,-1265.21,-0.29206,15.98,10.25,2,1],
  [-3457,-1271.4,-3457.03,-1271.46,-0.39479,15.6,10.75,2,1],
  [-3470.4,-1276.8,-3470.39,-1276.8,-0.43663,6.62,9.48,1,1],
  [-3476.9,-1281.1,-3476.97,-1281.14,-0.45661,6.35,10.33,1,1],
  [-3485,-1286.9,-3484.95,-1286.87,-0.46883,8.63,12.82,1,2],
  [-3495.3,-1288.6,-3495.3,-1288.65,-0.44752,8.32,8.1,1,1]
]
const rincon=[
  [-3394.5,-1255.9,-3394.43,-1255.95,0.06657,9.02,6.92,1,1],
  [-3402.4,-1257,-3402.42,-1257,0.01754,5.7,8.3,1,1],
  [-3409.4,-1258.7,-3409.43,-1258.75,0.01695,5.9,9.8,1,1],
  [-3424.2,-1259.8,-3424.21,-1259.85,-0.24124,12.98,7.42,2,1],
  [-3375.7,-1243.9,-3375.75,-1243.9,-3.08245,15.23,11.72,2,1],
  [-3387.3,-1241.9,-3387.26,-1241.9,-3.04049,6.94,13.76,1,1],
  [-3408.5,-1239.9,-3408.62,-1239.95,-3.07502,6.01,14.34,1,1],
  [-3394.4,-1242.5,-3394.5,-1242.5,-3.07029,7.02,11.34,1,1],
  [-3401.7,-1240.5,-3401.69,-1240.45,-3.06383,7.72,14.34,1,1]
]
const blanco=0xf9f5e9, marfil=0xe9e2ce, coral=0xe4a087, barro=0xb1664b, cedro=0x834b29,
  hoja=0x457541, bronce=0x4e4135, azul=0x416671, fondo=0x263d40, laton=0xdcb578
const lados=[-1,1]
function piezas(d){
  const c=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
  function matas(x,z,w,t){
    c(x,.085,z,w,.35,.54,marfil)
    c(x,.283,z,w-.06,.08,.48,0x644735)
    const n=d.detalle?Math.ceil(w/.5):1
    for(let j=0;j<n;j++){
      const u=x+w*((j+.5)/n-.5),a=Math.sin(u*7)
      d.esfera(u,.53+.072*a,z,w/n*.62,.34,.28,j%2?hoja:0x648941)
      if(d.detalle&&j%2===0)d.esfera(u+.11,.82+.068*a,z+.087,.107,.09,.118,t)
    }
  }
  function ventana(x,y,z,w,h,s,tono,barrotes=false){
    c(x,y,z,w,h,.103,tono)
    if(!d.detalle)return
    c(x,y-h*.5,z+s*.06,w+.18,.115,.24,blanco)
    c(x,y+h*.5,z+s*.055,w+.14,.079,.162,marfil)
    for(const u of [-.5,0,.5])c(x+u*w,y,z+s*.072,.062,h,.07,blanco)
    if(barrotes){
      const n=Math.ceil(w/.28)
      for(let j=1;j<n;j++)c(x+w*(j/n-.5),y,z+s*.144,.032,h,.032,blanco)
      for(const k of lados)c(x,y+k*h*.296,z+s*.152,w+.046,.038,.032,blanco)
    }
  }
  function reja(x,z,w,h){
    const n=Math.ceil(w/(d.detalle ? .147 : .39))
    for(let i=0;i<=n;i++){
      const u=x+w*(i/n-.5)
      c(u,h*.5,z,.042,h-.11,.049,blanco)
      if(d.detalle)d.tronco(u,h-.016,z,.043,.006,.144,marfil)
    }
    for(const y of [.156,.93,h-.26])c(x,y,z+.034,w+.08,.07,.072,marfil)
  }
  function aviso(x,y,z,w,h,n,t,font){
    d.panel(x,y,z,0,w,h,'patios-'+n,g=>{
      g.fillStyle=t;g.textAlign='center';g.textBaseline='middle';g.font=font
      const s=949/Math.max(1,g.measureText(n).width)
      g.scale(s,1);g.fillText(n,512/s,69)
    })
  }
  return {c,matas,ventana,reja,aviso}
}

// Hilera junto a la carrera 51. La fotografía de 2018 muestra cuatro
// techos sucesivos. La partición bajo las cubiertas no está documentada.
function techosPista(d,c,j,w,l,h){
 const cal=0xf0e2c9,aluminio=0xc4c1b4,plomo=0x666563
 const ancho=w+.147,fondo=l+.115
 const canal=(x,z,ancho,y=h+.23)=>c(x,y,z,ancho,.11,.119,cal)
 if(j===0||j===3){
  const subida=j===0?1.304:1.02
  d.tejado(0,h+.13,0,ancho,subida,fondo,j===0?0xa85e4d:0x925141,true)
  canal(0,0,ancho,h+subida+.137)
  for(const t of lados)canal(0,t*(fondo*.5-.044),ancho,h+.13)
  if(j===0){
   // La cubierta baja sobresale hacia la 51. Su extremo quedaba
   // empotrado en el segundo piso, sin vuelo visible desde la curva.
   const z=-fondo*.5-.831
   d.tejado(-1.706,3.034,z,5.968,.461,2.061,0xa05949)
   c(-1.706,2.938,z,5.986,.234,2.099,cal)
   c(-1.706,3.061,z-1.036,6.023,.198,.118,0x884636)
   for(const x of [-4.533,1.073]){
    c(x,1.346,z-.873,.178,3.063,.186,blanco)
    c(x,.291,z-.873,.289,.784,.296,0xc98d6c)
   }
   // Bajo el alero superior se recorta un remate claro y escalonado.
   c(-.168,5.866,-fondo*.5-.118,ancho-.31,.206,.277,cal)
   c(-3.432,6.252,-fondo*.5+.697,2.472,.461,1.819,0x9e5644)
   // Costado hacia la caseta. El remate claro contrasta con la
   // cubierta. Solo se distingue un vano oscuro junto a la calle interna.
   const x=-w*.5
   d.tejado(-ancho*.5-.012,h+.119,0,.039,subida-.09,fondo-.293,cal,true)
   c(x-.091,6.124,-.018,.244,.217,l+.064,cal)
   c(x-.029,4.859,3.598,.093,1.162,1.944,0x37403d)
   c(x-.113,4.258,3.598,.235,.132,2.188,blanco)
   c(x-.084,5.485,3.598,.167,.101,2.067,cal)
   // El alero visible de costado queda separado del de la carrera 51.
   const a=x-.586
   c(a,2.921,1.17,1.257,.143,5.868,cal)
   d.tejado(a,2.99,1.17,1.386,.362,5.893,0x955045)
   c(a-.671,2.979,1.17,.103,.104,5.923,0x813f35)
   c(x-.113,6.356,-1.759,.328,.173,1.936,0x914539)
   for(const z of [-1.423,3.763])c(a-.492,1.353,z,.145,3.038,.145,blanco)
   if(d.detalle){
    for(const z of [2.64,3.598,4.556])c(x-.086,4.859,z,.06,1.167,.056,cal)
    for(let k=0;k<12;k++)c(a-.619,3.04,-1.376+k*.452,.121,.024,.039,0xb67260)
    for(let k=0;k<15;k++)c(-4.404+k*.386,3.187,z-.824,.059,.047,.371,0xbb7154)
    for(let j=0;j<=12;j++)c(-4.746+.786*j,5.701,-fondo*.5-.121,.124,.146,.336,blanco)
   }
  }
 }else{
  // Faldón antiguo y paño de lámina en el costado del parque. Una
  // estructura de perfiles claros cubre la ampliación de la segunda casa.
  const mitad=j===1?.56:.7
  const x0=-ancho*(1-mitad)*.5,x1=mitad*ancho*.5
  const a=ancho*mitad,b=ancho-a
  if(j===1){
   d.tejado(x1,h+.156,0,b,.65,fondo,0x915b49,true)
   canal(x1,0,b,h+.812)
  }else{
   c(x1,h+.199,0,b,.199,fondo,0x948d78)
   c(x1,h+.322,1.42,b-.34,.066,1.531,0xb4b4a8)
  }
  c(x0,h+.172,0,a,.128,fondo,j===1?0x8c7870:0x727069)
  if(j===1){
   for(const s of lados)c(x0,h+.556,s*(fondo*.5-.077),a,.708,.108,0xb5ac94)
   d.cristalClaro(x0,h+.87,0,a,.068,fondo,0xabc2be)
   for(let i=0;i<=7;i++)canal(x0,(i-3.5)*(fondo-.13)/7,a,h+.918)
   for(let n=0;n<=4;n++)c(x0+(n-2)*(a-.115)/4,h+.905,0,.106,.13,fondo,cal)
   for(const x of [-.43,0,.43])c(x0+a*x,h+.571,0,.089,.632,.088,aluminio)
  }else{
   c(x0-.313,h+.345,-1.163,1.378,.201,1.461,cal)
   c(x0-.313,h+.445,-1.163,1.081,.033,1.022,0xc7c5b2)
   c(x0,h+.334,fondo*.263,a,.179,.142,plomo)
  }
  canal(x0,-fondo*.5+.042,a);canal(x0,fondo*.5-.042,a)
  if(d.detalle){
   const m=Math.floor(a/.172)
   d.planta('lamina-petro-'+j,x0,h+.248,0,0,1,bloque=>{
    for(let k=0;k<m;k++)bloque(((k+.5)/m-.5)*a,0,0,.055,.024,fondo-.18,k%5?0x8c8276:0xa59d90)
   })
  }
 }
}

function casas(d,filas,teja){
  const {c,matas,ventana}=piezas(d)
  for(const [j,[,,X,Z,a,w,f,n,p]] of filas.entries()){
    d.orientar(X,Z,a)
    const corte=filas===petro&&j===8?3.51:0
    // Las primeras huellas de Rincón superponen la calzada de 4,30 m.
    // Se recorta el frente de ambas y se conserva la trasera.
    const retiro=filas===rincon?([1.81,.76][j]||0):0
    const ancho=w-.38, fondoCasa=f-corte-retiro-.26, frente=f/2-retiro-.13, atras=-f/2+corte+.13
    const eje=(corte-retiro)*.5, alto=p===2?6.08:2.99, pared=teja?(j%3===1?0xf2c1aa:coral):[marfil,0xede6d4,blanco][j%3]
    const color=teja&&j<4?[0xe2d4b7,0xe4c585,0xb5ae99,0xeee0c2][j]:pared
    // El porche está retranqueado dentro de cada huella, incluso en los
    // extremos de las hileras donde el frente de las casas cambia de ángulo.
    c(0,(alto-.42)*.5,eje-.58,ancho,alto+.42,fondoCasa-1.16,color)
    c(0,.02,frente-.61,ancho,.203,1.22,teja?0xc8876b:0xb87359)
    c(0,alto-.028,eje,ancho+.15,.246,fondoCasa+.104,blanco)
    if(teja){
      if(j<=3)techosPista(d,c,j,ancho,fondoCasa,alto)
      else if(j===4){
        // Hilera opuesta. La foto de abril sugiere piezas claras entre
        // faldones rojizos. El arbolado tapa su encuentro con la portería.
        const a=ancho+.157,l=fondoCasa+.113
        d.tejado(0,alto+.095,eje,a,.743,l,0xa55a55,true)
        for(const [x,w] of [[-.241,.167],[.189,.087]]){
          d.tejado(x*a,alto+.121,eje,a*w,.749,l+.021,0xb9b5af,true)
          c(x*a,alto+.127,eje+l*.5,a*w,.134,.093,0xded3b9)
        }
        c(0,alto+.834,0,a,.11,.119,0x914737)
      }
      else d.tejado(0,alto+.095,eje,ancho+.157,p===2 ? .93 : .73,fondoCasa+.113,j%2?barro:0xa85842)
      c(0,alto-.21,frente-.059,ancho+.097,.133,.163,0x994737)
    }else{
      c(0,alto+.144,eje,ancho,.079,fondoCasa-.09,0xb6aea1)
      for(const s of lados)c(0,alto+.166,eje+s*(fondoCasa/2-.06),ancho+.087,.205,.143,blanco)
    }
    if(corte){
      const ext=ancho-2.54, e=atras-corte*.5
      c(-1.27,(alto-.43)*.5,e,ext,alto+.43,corte,pared)
      c(-1.27,alto-.052,e,ext+.12,.212,corte+.055,blanco)
      d.tejado(-1.27,alto+.052,e,ext+.136,.426,corte+.07,barro)
      for(let k=0;k<p;k++)ventana(-1.27,k*3+1.6,e-corte/2,2.12,1.33,-1,fondo,!k)
    }
    for(let i=0;i<n;i++){
      const m=ancho/n, u=m*(i-(n-1)/2), s=i===1||n===1&&j%2?-1:1
      const puerta=u-s*m*.282, ventanaX=u+s*m*.146, z=frente-1.13
      c(puerta,1.274,z,1.162,2.317,.106,bronce)
      c(puerta,1.252,z+.069,.996,2.246,.054,j%3?cedro:0x66402a)
      ventana(ventanaX,1.638,z,m*.487,1.49,1,j%2?azul:fondo,j%3!==1)
      if(i===0)c(-ancho*.5+.129,1.409,frente-.187,.258,3.086,.297,blanco)
      c(u+m*.5-.129,1.409,frente-.187,.258,3.086,.297,blanco)
      matas(ventanaX,frente-.364,m*.524,teja?0xd35565:0xf2b159)
      if(d.detalle){
        for(let k=1;k<=6;k++)c(puerta,.336+k*.267,z+.107,.854,.026,.021,0x532c21)
        c(puerta+s*.347,1.2,z+.143,.061,.249,.073,laton)
        c(puerta,2.56,z+.284,.332,.063,.47,bronce)
        c(puerta,2.513,z+.314,.241,.048,.287,0xffedb8)
        const baldosas=Math.ceil(m/.54)
        for(let k=1;k<baldosas;k++)c(u+m*(k/baldosas-.5),.125,frente-.59,.014,.014,1.083,0xe2b8a5)
        c(u,.125,frente-.53,m,.014,.016,0xe2b8a5)
      }
      if(p===2){
        c(u,3.039,frente-.594,m,.216,1.232,blanco)
        ventana(u,4.382,z,m*.666,2.27,1,azul)
        c(u,3.374,frente-.111,m,.454,.182,color)
        for(const h of [3.633,4.03])c(u,h,frente-.107,m,.074,.11,blanco)
        for(let k=0;k<=8;k++)c(u+m*(k/8-.5),3.82,frente-.107,.058,.424,.066,blanco)
      }
      if(!corte)for(let k=0;k<p;k++){
        ventana(u-s*m*.163,1.662+k*3,atras-.016,m*.397,1.397,-1,azul,!k)
        ventana(u+s*m*.287,1.991+k*3,atras-.016,m*.224,.714,-1,fondo)
        if(d.detalle)c(u-s*m*.163,2.493+k*3,atras-.061,m*.464,.133,.196,blanco)
      }
    }
    if(d.detalle){
      for(const s of lados){
        c(s*ancho*.5,1.691,eje-.638,.093,1.225,1.783,azul)
        c(s*(ancho*.5+.04),1.053,eje-.638,.154,.105,2.075,blanco)
        c(s*(ancho*.5+.05),1.692,eje-.638,.069,1.286,.066,marfil)
      }
      c(ancho*.5-.081,alto*.5,atras-.06,.092,alto,.092,marfil)
    }
  }
}

function petropolis(d){
  casas(d,petro,true)
  const {c,matas,ventana,reja,aviso}=piezas(d)
  // Anexo de patio al fondo, frente a la huella 677169718.
  d.orientar(-3467.68,-1284.64,-2.03444)
  c(0,1.24,0,4.59,3.08,5.94,marfil)
  c(0,2.81,0,4.75,.158,6.015,blanco)
  c(-.92,1.17,2.99,1.06,2.334,.09,cedro)
  ventana(.852,1.71,2.97,1.55,.861,1,fondo)
  // Tres polígonos contiguos de acceso. El central cubre la calzada.
  d.orientar(-3446.8,-1249.5,0)
  for(const [x,w] of [[-4.3,2.34],[5.5,4.706]]){
    c(x,1.504,0,w,3.79,3.853,coral)
    ventana(x,1.808,1.944,w-.428,1.436,1,fondo)
    const lateral=x-Math.sign(x)*w*.5
    c(lateral,1.804,0,.071,1.419,2.982,azul)
    c(lateral,1.093,0,.246,.126,3.268,blanco)
    if(d.detalle)for(const dz of lados)c(lateral,1.804,dz*.64,.108,1.467,.062,marfil)
    c(x,3.55,0,w+.082,.328,3.977,blanco)
    d.tejado(x,3.714,0,w+.074,.65,3.968,barro)
  }
  // La pequeña visera junto al testero es una asociación probable.
  // No se prolonga por encima de la calzada ni se cambia el portón.
  c(-4.616,3.152,2.748,2.388,.168,2.121,marfil)
  d.tejado(-4.616,3.235,2.748,2.48,.587,2.215,0x743a47)
  c(-4.616,3.215,3.817,2.472,.088,.109,0x652b39)
  if(d.detalle){
    for(const s of lados)c(-4.616+s*1.121,3.036,2.611,.092,.173,1.549,bronce)
    c(-4.616,3.046,2.638,.447,.065,.151,0xffead6)
  }
  c(0,3.641,0,6.234,.536,3.957,marfil)
  c(0,3.875,.039,6.26,.152,3.932,blanco)
  d.tejado(0,3.945,0,6.263,.813,3.954,0xa14e38)
  if(d.detalle)for(const x of lados)c(x*1.907,3.354,.64,.34,.084,1.55,0xffefb6)
  d.orientar(-3447.8,-1244.5,-.35073)
  reja(0,-.248,5.889,2.293)
  reja(-4.083,-.278,1.622,2.171)
  for(const x of [-5.031,-3.114,3.114,8.264]){
    c(x,1.148,-.27,.335,2.798,.422,coral)
    c(x,2.582,-.27,.447,.135,.511,blanco)
    c(x,.292,-.26,.396,.824,.462,marfil)
  }
  c(5.686,1.082,-.303,4.87,2.688,.325,marfil)
  c(5.686,2.404,-.303,4.952,.132,.476,barro)
  c(5.686,1.632,-.118,4.386,.907,.062,blanco)
  aviso(5.686,1.652,-.073,4.12,.641,'PETRÓPOLIS','#773e2e','bold 99px serif')
  c(-3.113,1.769,-.017,.59,.243,.092,bronce)
  aviso(-3.113,1.77,.046,.532,.194,'98-300','#fffce7','bold 101px sans-serif')
  matas(5.682,.152,4.881,0xcb3356)
  d.arbol(7.767,-2.539,5.61,'palma')
  d.orientar()
}

function parque(d){
  casas(d,rincon,false)
  const {c,matas,ventana,reja,aviso}=piezas(d)
  // Quiebre de la vía de acceso al final de la hilera. Caseta estimada en
  // la franja libre al sur, fuera del eje oblicuo que se interna en el predio.
  d.orientar(-3439.6,-1239.6,-1.53922)
  c(6.891,1.312,-2.22,4.271,3.254,3.59,marfil)
  ventana(6.882,1.691,-.394,3.464,1.238,1,azul)
  c(4.73,1.699,-2.227,.092,1.243,2.816,fondo)
  c(4.713,1.046,-2.227,.178,.113,3.012,blanco)
  c(6.789,3.063,-2.115,4.879,.258,3.981,blanco)
  c(6.789,3.224,-2.118,4.756,.088,3.846,0xb5aba2)
  reja(3.843,-.625,1.238,2.224)
  reja(.068,-.627,5.687,2.277)
  for(const x of [-2.947,3.088,4.605,9.077]){
    c(x,1.362,-.644,.28,3.152,.36,blanco)
    c(x,.261,-.644,.319,.761,.423,0xbaa18c)
    if(d.detalle){
      c(x,2.132,-.396,.209,.412,.176,bronce)
      c(x,2.132,-.288,.17,.257,.065,0xffecb5)
    }
  }
  c(.778,3.108,-1.251,7.872,.341,2.348,blanco)
  c(.778,3.317,-1.247,7.786,.077,2.276,0x94806a)
  c(.007,3.068,-.102,5.743,.777,.22,0x295349)
  aviso(.007,3.068,.026,5.455,.623,'Rincón del Parque','#fff4d9','italic bold 105px serif')
  c(4.605,1.606,-.413,.665,.304,.109,bronce)
  aviso(4.605,1.606,-.341,.612,.201,'98-241','#fffcea','bold 101px sans-serif')
  matas(6.933,-.092,3.772,0xe9826a)
  d.arbol(7.634,-5.644,6.71,'palma')
  d.orientar()
}

const puntos=lista=>lista.map(r=>r.slice(0,2))
export const patiosRio=[
  {id:'villa-petropolis',n:'Petrópolis',dir:'Carrera 51 #98-300 · Villa Santos',
    residenciaPropia:732229806,ocultar:[...puntos(petro),[-3467.7,-1284.6],[-3451.1,-1249.5],[-3441.3,-1249.5],[-3446.8,-1249.5]],
    x:-3451.54,z:-1234.9,a:Math.atan2(5.85,8.74),elevacion:-.091,radio:163,dibujar:petropolis,
    perspectivas:[{vista:'cubiertas',nombre:'Cubiertas desde el patinódromo',origen:[-3471.986,-1174.126],
     ojo:[-3453,26.8,-1213.16],rumbo:-.532,inclinacion:.435,campo:48},
     {vista:'alero',nombre:'Alero junto a la curva',origen:[-3471.986,-1174.126],ojo:[-3462.718,14.94,-1215.895],
   rumbo:0.12794,inclinacion:0.30181,campo:36,encuadre:0.457},
     {vista:'visera',nombre:'Testero junto al acceso',origen:[-3460.94,-1249.82],ojo:[-3440.824,16.712,-1228.226],
       rumbo:-.652,inclinacion:.469,campo:33,encuadre:.395}],
    alcance:'Cuatro cubiertas y costado junto al acceso · visera probable, portería estimada',fuente:'https://pbs.twimg.com/media/Df2glTSWkAAwALE.jpg'},
  {id:'villa-rincon-parque',n:'Rincón del Parque',dir:'Carrera 51B #98-241 · Villa Santos',
    residenciaPropia:732229805,ocultar:puntos(rincon),
    x:-3447.58,z:-1236.46,a:Math.atan2(7.98,2.24),elevacion:-.111,radio:167,dibujar:parque,
    alcance:'Referencia del sector',fuente:'https://www.fincaraiz.com.co/casa-en-venta-en-villa-santos-barranquilla/193370779'}
]
