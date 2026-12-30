// Alto Prado, esquina de la 82 con la 59B. La vista lateral y las plantas
// se documentan por separado en source/barranquilla/norte/rioAltoPrado.md.
// Plantas y contorno © colaboradores de OpenStreetMap, ODbL.
const {atan2,cos,sin,PI}=Math
const carrera=[-1233.5,-1215,2.752],interior=[-1239.5,-1203.1,2.713]
const tramo='https://www.elheraldo.co/judicial/2023/05/23/reportan-fuerte-accidente-en-el-norte-de-barranquilla-1002823/'
const contorno='https://www.openstreetmap.org/way/1238736615'
const hueso=0xe8e4d7,perla=0xd6d0c2,tierra=0xb6a99a,arena=0xc8bca8,
 alfeizar=0xbdb8ac,perfil=0x504b48,metal=0x343539,
 humo=0x45545a,vidrio=0x576970,aluminio=0x8c9190,verde=0x36552e,
 suelo=0xb3a796,cemento=0xa79f94
const signos=[-1,1]
const punto=([x,z,a],u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]

function taller(d,o){
 d.orientar(...o)
 const c=(x,y,z,w,h,f,t,a=0)=>d.caja(x,y,z,w,h,f,a,t)
 function ventana(x,y,z,w,h,s=1,t=humo){
  c(x,y,z,w,h,.081,perfil)
  d.cristalClaro(x,y,z+s*.052,w-.125,h-.119,.041,t)
  if(!d.detalle)return
  d.perfiles(x,y,z+s*.095,w-.118,h-.08,.035,3,false,aluminio)
  c(x,y+h*.297,z+s*.106,w-.105,.035,.04,perfil)
  c(x,y-h*.5,z+s*.045,w+.171,.086,.201,alfeizar)
 }
 function extremo(x,y,z,w,h,s){
  c(x,y,z,.084,h,w,perfil)
  d.cristalClaro(x+s*.054,y,z,.039,h-.123,w-.111,s<0?vidrio:humo)
  if(!d.detalle)return
  c(x+s*.094,y,z,.036,h-.081,.034,aluminio)
  c(x+s*.092,y+h*.325,z,.046,.035,w-.071,perfil)
  c(x+s*.064,y-h*.5,z,.214,.087,w+.12,alfeizar)
 }
 function cubierta(w,f,h){
  c(0,h+.013,0,w,.109,f,cemento)
  for(const s of signos){
   c(0,h+.182,s*(f/2-.077),w,.344,.158,hueso)
   c(s*(w/2-.076),h+.178,0,.159,.348,f-.157,hueso)
  }
  if(d.detalle)for(let i=1;i<12;i++)c(w*(i/12-.5),h+.075,0,.032,.021,f-.341,alfeizar)
 }
 return {c,ventana,extremo,cubierta}
}

function principal(d){
 const {c,ventana,extremo,cubierta}=taller(d,carrera)
 // Entrantes entre machones y losas con cara oscura por debajo.
 c(0,5.732,-.804,40.28,13.496,9.747,perla)
 for(const x of [-18.534,0,18.534]){
  const ancho=x?3.211:4.248
  c(x,5.706,4.764,ancho,13.47,1.711,hueso)
  c(x,6.145,5.629,.94,12.523,.052,tierra)
 }
 for(let i=0;i<4;i++){
  const y=i*3.12
  d.cieloRaso(0,y+3.021,4.851,40.322,.188,1.795,hueso)
  c(0,y+3.051,5.709,40.36,.251,.155,i===3?hueso:perla)
  c(0,y+2.904,5.642,40.289,.049,.105,perfil)
  for(const s of signos){
   ventana(s*18.534,y+1.676,5.667,1.164,1.744,1,humo)
   ventana(s*1.087,y+1.796,5.638,1.05,1.486,1,vidrio)
   if(d.detalle)for(const x of [s*18.534,s*1.087])
    d.verja(x,y+1.739,5.801,1.183,1.885,.035,0,metal)
   // Dos secciones separadas por un pilar delgado y barandilla de barrotes.
   c(s*9.501,y+1.444,4.837,.274,2.956,1.739,hueso)
   for(const [k,u] of [5.803,13.233].entries()){
    const x=s*u
    c(x,y+1.474,4.084,6.936,2.894,.097,tierra)
    c(x,y+1.384,4.155,5.78,2.515,.091,perfil)
    d.cristalClaro(x,y+1.357,4.217,5.673,2.404,.05,(s>0)===(k===0)?vidrio:humo)
    c(x,y+.16,5.471,7.232,.227,.272,alfeizar)
    c(x,y+1.226,5.554,7.265,.059,.077,metal)
    for(const l of [-2.696,0,2.696])c(x+l,y+.743,5.552,.044,.98,.058,metal)
    if(!d.detalle)continue
    d.verja(x-1.79,y+.739,5.551,3.565,.922,.031,0,metal)
    d.verja(x+1.79,y+.739,5.551,3.565,.922,.031,0,metal)
    d.perfiles(x,y+1.385,4.262,5.646,2.422,.039,5,false,perfil)
    c(x,y+2.195,4.285,5.657,.048,.051,metal)
    if((i+k+(s>0?1:0))%3===1){
     for(let j=0;j<17;j++)c(x-2.758+j*.216,y+1.168,4.305,.222,2.012,.024,
      j%2?0xccc4ab:0xdbd6bf)
    }
    if((i+k+s+2)%4===0){
     c(x+s*2.891,y+.371,4.939,.725,.484,.641,0x935d49)
     d.mata(x+s*2.891,y+.534,4.939,.82,s*u,0x547442)
    }
   }
   for(const u of [2.978,7.322,12.215,16.978])
    ventana(s*u,y+1.852,-5.689,2.061,1.467,-1)
   c(s*20.151,y+3.039,0,.075,.129,11.386,hueso)
   c(s*20.156,y+2.947,0,.067,.029,11.387,tierra)
   for(const z of [-3.742,-.537,2.674]){
    if(i===0&&s<0&&z===2.674)continue
    extremo(s*20.149,y+1.687,z,1.382,1.687,s)
   }
  }
  c(0,y+3.041,-5.699,40.311,.174,.131,hueso)
 }
 c(0,-.251,4.792,40.31,.938,1.74,cemento)
 cubierta(40.291,11.346,12.48)
 entrada(d,c,extremo)
 jardin(d,c)
 d.orientar()
}

function entrada(d,c,extremo){
 // El extremo de la 82 queda a algo más de dos metros del lindero.
 // Marco en la propia fachada, sin garita en medio del andén.
 const m=-PI*.5
 extremo(-20.179,1.397,2.674,2.539,2.475,-1)
 d.cieloRaso(-21.221,2.863,2.674,2.562,.198,3.757,hueso)
 c(-22.435,2.859,2.674,.186,.355,3.815,arena)
 for(const s of signos){
  c(-22.268,1.317,2.674+s*1.684,.293,3.163,.187,arena)
  c(-20.335,1.371,2.674+s*.177,.082,.73,.047,aluminio)
 }
 c(-22.512,2.842,2.674,.073,.338,3.101,metal)
 d.aviso(-22.556,2.674,m,'ALTO PRADO',2.837,2.53)
 d.adoquin(-23.55,2.674,6.726,3.403,suelo)
 d.adoquin(-23.163,-.09,5.245,1.795,cemento)
 d.adoquin(-23.143,5.43,5.209,1.76,cemento)
 if(d.detalle)for(let i=0;i<3;i++)c(-20.35-i*.345,.091-i*.079,2.674,.371,.171,2.909,alfeizar)
 for(const [z,f] of [[-3.385,8.161],[5.411,2.021]]){
  c(-22.488,.003,z,.198,.781,f,cemento)
  c(-22.491,1.895,z,.124,.107,f,metal)
  d.verja(-22.492,1.113,z,f,1.487,.055,m,metal)
 }
 // El paso hacia el espacio entre bloques queda libre.
 d.adoquin(-23.057,-7.994,7.532,2.281,cemento)
}

function jardin(d,c){
 // La cara larga sigue al lindero, que se separa de la casa hacia la 84.
 for(let j=0;j<11;j++){
  const x=-20+j*4,z=6.868+.0199*x
  c(x,-.287,z,4.023,.967,.187,cemento,-.0199)
  c(x+.019,1.638,z,4.044,.071,.101,metal,-.0199)
  c(x-1.969,.895,z-.033,.101,1.706,.122,metal)
  d.verja(x,.868,z,3.944,1.463,.039,-.0199,metal)
  if(j%2===0){
   c(x,.89,z,.169,2.725,.192,metal)
   c(x,2.175,z+.098,.596,.108,.351,perfil)
   c(x,2.108,z+.209,.534,.085,.284,0xfff7dc)
  }
  c(x,.17,z+.216,4.014,1.463,.696,0x2f502b,-.0199)
  for(const s of signos){
   d.esfera(x+s*.947,.482,z+.198,1.385,.982,.608,(j+s+1)%3?verde:0x426337)
   if(d.detalle)for(let i=0;i<4;i++)
    d.mata(x+s*(.32+i*.47),.28,z+.61,.986+sin(j*4+i)*.177,i+j,0x4a733e)
  }
 }
 d.orientar()
 for(const [x,z,h] of [[-17.448,10.941,7.249],[5.131,10.303,6.415],[18.671,11.357,8.342]]){
  d.arbol(...punto(carrera,x,z),h,'arbol')
 }
}

function secundario(d){
 // Perfil provisional. Sin foto de esta pieza, no se asignan puertas,
 // números de vivienda, hileras de ventanas ni un segundo conteo de pisos.
 const {c,cubierta}=taller(d,interior)
 c(.05,2.465,0,43.572,7.07,7.757,perla)
 c(.05,5.871,0,43.685,.24,7.857,hueso)
 c(.05,.039,0,43.651,.963,7.806,cemento)
 if(d.detalle)for(const s of signos){
  for(let i=1;i<12;i++)c(43.572*(i/12-.5),3.185,s*3.889,.024,5.329,.026,cemento)
  for(let j=-1;j<=1;j++)c(.05+s*21.796,3.185,j*1.939,.026,5.329,.024,cemento)
 }
 cubierta(43.632,7.814,6)
 // Senda dibujada en el mapa entre (-1219.4,-1193.3) y (-1208.8,-1189.8).
 d.adoquin(-25.024,-.252,6.341,2.128,suelo)
 d.orientar()
}

function destino(o,id,n,dir,fuente,ancho,h,pisosJuego,alto,dibujar,calle,vistas,alcance){
 const [X,Z]=o,[u,v,i,j,elevacion]=calle,[x,z]=punto(o,u,v),[a,b]=punto(o,i,j)
 return {id:'riomar-'+id,n,dir:dir+' · Riomar',
  x,z,a:atan2(a-x,z-b),elevacion,radio:166,ocultar:[[X,Z]],fuente,alcance,
  edificio:{x:X,z:Z,h,ancho,nombre:n,encuadre:.465},
  alturaJuego:h,pisosJuego,alto,dibujar,
  perspectivas:vistas.map(([vista,nombre,u,v,h,i,j,inclinacion,campo])=>{
   const [X1,Z1]=punto(o,u,v),[X2,Z2]=punto(o,i,j)
   return {vista,nombre,origen:[X,Z],ojo:[X1,h,Z1],rumbo:atan2(X2-X1,Z1-Z2),inclinacion,campo}
  })}
}

export const rioAltoPrado=[
 {...destino(carrera,'alto-prado','Edificio Alto Prado','Calle 82 #59-59',tramo,40.33,12.48,4,12.84,principal,
  [-32.273,8.72,-20.143,3.457,-.298],[
   ['balcones','Barandas de la 59B',-8.173,23.874,1.123,-3.752,5.53,-.219,49],
   ['esquina','Hacia la calle 82',-30.374,21.655,6.322,-7.711,3.815,.043,56],
   ['cuadra','Patio y edificio vecino',-44.339,23.513,37.493,1.066,-8.348,.51,46]
  ],'La foto de la 59B muestra parte del costado, la cerca y el seto. Cuatro pisos del mapa. Portada, letrero y vanos completos estimados.'),
  residenciaPropia:1417001797},
 destino(interior,'alto-prado-interior','Alto Prado · bloque interior','Calle 82 #59-59',contorno,43.64,6,0,6.36,secundario,
  [-32.997,10.522,-18.37,-1.734,-.232],[
   ['planta','Longitud del bloque',-47.53,-6.957,21.826,-7.949,-.937,.458,48]
  ],'Solo se distingue la planta cartográfica secundaria. Se conservan los 6 m provisionales del juego. Falta una foto individual de este bloque.')
]
