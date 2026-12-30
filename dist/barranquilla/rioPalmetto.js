// Calle 90 y carrera 56. Planta y alturas, pendientes de fotos de los alzados.
// Véase rioPalmetto.md. El edificio largo queda independiente hasta conocer su adscripción.
const {sin,cos,atan2}=Math
const frente=[-2105,-1295,.931],gemelo=[-2118.5,-1276.4,.926],
 posterior=[-2101.9,-1278.8,.936],esquina=[-2087.5,-1309.3,.953]
const cal=0xe9e4d8,arena=0xd7c6aa,banda=0xb3a99c,marco=0x524c45,claro=0xf3efe4,
 fondo=0xd1cabb,acento=0x98644f,ocre=0xdccab4,tierra=0xb4866b,terraza=0xb8b3a8,
 aluminio=0x726f67,verde=0x567341,lima=0x749656
const punto=([x,z,a],u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
const dos=o=>o.slice(0,2)
const tonos=[0x3b515a,0x475e65,0x5e767d,0x34474e,0x627373,0x506268]

// Cada pieza sigue la cota de su propia huella. Los cuatro frentes mantienen la
// crujía real. En los huecos se estima una carpintería común de los años ochenta.
function taller(d,o){
 d.orientar(...o)
 const c=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
 function masa(x,z,w,f,t,techo=claro){
  c(x,5.694,z,w,13.572,f,t)
  c(x,.073,z,w+.066,1.646,f+.068,banda)
  c(x,12.509,z,w+.217,.155,f+.224,techo)
  c(x,12.608,z,w-.232,.067,f-.232,terraza)
  if(!d.detalle)return
  for(const s of [-1,1]){
   c(x,12.693,z+s*(f*.5-.026),w,.254,.103,techo)
   c(x+s*(w*.5-.029),12.697,z,.102,.25,f,techo)
  }
 }
 // Huecos ortogonales, con retornos de jambas en las caras expuestas.
 function vano(x,y,z,w,h,s,indice,lateral=false,visera=false){
  function parte(u,v,r,L,H,F,t){
   if(lateral)c(x+s*r,y+v,z+u,F,H,L,t)
   else c(x+u,y+v,z+s*r,L,H,F,t)
  }
  parte(0,0,.042,w+.203,h+.219,.107,marco)
  parte(0,0,.109,w,h,.052,tonos[indice%tonos.length])
  parte(0,-h*.5-.113,.129,w+.358,.14,.32,claro)
  if(visera)parte(0,h*.5+.233,.241,w+.55,.133,.527,cal)
  if(!d.detalle)return
  const r=w>2.05?3:2
  for(let i=1;i<r;i++)parte(w*(i/r-.5),0,.192,.052,h+.082,.069,aluminio)
  for(const i of [-1,1])parte(i*(w*.5+.087),0,.118,.079,h+.153,.265,cal)
  parte(0,h*.281,.174,w,.046,.065,aluminio)
  if(lateral)d.cristalClaro(x+s*.147,y,z,.016,h-.045,w-.053,0x8fb6bf)
  else d.cristalClaro(x,y,z+s*.147,w-.053,h-.045,.016,0x8fb6bf)
  if(indice%4===2){
   const lado=indice%8===2?1:-1
   parte(lado*w*.397,-h*.12,.14,w*.176,h*.717,.008,0xc1b59e)
  }
 }
 function jardin(x,z,n,b){
  c(x,b-.378,z,n,1.212,1.023,arena)
  c(x,b+.193,z,n+.124,.151,1.137,claro)
  c(x,b+.276,z,n-.201,.037,.902,0x5d4c39)
  for(let i=0;i<n-.45;i+=.537){
   const u=x-n*.5+i+.326
   d.esfera(u,b+.428,z,.362,.256,.381,verde)
   if(d.detalle)d.mata(u,b+.369,z,.672+.167*sin(i*8.1),i*3,lima)
  }
 }
 return {c,masa,vano,jardin}
}

function palmetto(d){
 for(const [i,o] of [frente,gemelo].entries()){
  const {c,masa,vano,jardin}=taller(d,o)
  const w=i?16.963:17.116,f=12.034,l=f*.5,s=i?1:-1
  masa(0,0,w,f,cal)
  // Dos alas de ancho semejante, con la banda de circulación hacia la abertura central.
  c(s*6.023,6.502,-l,3.061,11.736,.272,arena)
  c(s*7.613,6.073,-l,.388,12.513,.342,banda)
  for(let j=0;j<4;j++){
   const y=1.986+j*3.027
   for(const [k,u] of [-6.24,-2.017,1.977].entries()){
    if(!j&&k===1)continue
    vano(u*s,y,-l,k===1?2.843:2.212,k===1?1.772:1.61,-1,k+j*4+i,false,k===1)
   }
   for(const [k,t] of [-4.02,-.355,3.402].entries()){
    vano(-s*w*.5,y,t,1.93,1.474,-s,j+2*k+i,true)
    if(j||k!==0)vano(s*w*.5,y,t,1.533,1.383,s,j+3*k+i,true)
   }
   if(!j)continue
   c(s*6.066,y-.237,-l-.184,1.676,1.836,.106,marco)
   const n=d.detalle?9:3
   for(let k=0;k<n;k++)c(s*6.064,y-1.003+1.563*k/(n-1),-l-.308,1.853,d.detalle?.089:.21,.201,cal)
  }
  // Sobre el pasillo trasero hay huecos altos en lugar de falsos balcones.
  for(const u of [-6.102,-2.014,2.014,6.102])for(let j=0;j<4;j++){
   c(u,j*3.01+2.499,l,1.931,.643,.123,marco)
   if(d.detalle)c(u,j*3.01+2.5,l+.076,1.807,.509,.036,tonos[j])
  }
  const a=-s*2.017
  c(a,1.868,-l-.086,3.032,2.836,.259,marco)
  c(a,1.811,-l-.234,2.758,2.542,.097,tonos[1])
  c(a,3.395,-l-1.041,4.298,.221,2.403,arena)
  c(a,3.231,-l-1.083,4.103,.126,2.242,claro)
  c(a,.214,-l-1.251,3.848,.94,2.629,banda)
  c(a,.307,-l-2.784,3.917,.501,.523,arena)
  if(d.detalle)for(let j=0;j<6;j++)c(a-1.407+j*.566,.69,-l-1.36,.013,.021,2.26,aluminio)
  if(d.detalle){
   for(const u of [-1.283,-.781,0,.781,1.283])c(a+u,1.809,-l-.326,.07,2.594,.079,aluminio)
   for(const u of [-.112,.112]){
    c(a+u,1.702,-l-.404,.058,.675,.086,claro)
    c(a+u*8.8,3.128,-l-1.124,.284,.069,.289,0xebc781)
   }
  }
  jardin(6.167*s,-8.181,3.661,.586)
  jardin(-6.364*s,-8.177,3.56,.713)
 }
 d.orientar()
}

function cuerpoPosterior(d){
 const {c,masa,vano}=taller(d,posterior)
 // Un solo cuerpo en planta. Junta de cubierta en el eje entre las dos alas delanteras.
 masa(0,0,46.75,9.139,fondo,cal)
 c(0,12.676,0,.136,.076,9.045,banda)
 for(const s of [-1,1]){
  const x=s*11.699
  c(x,6.805,4.593,2.982,11.238,.308,banda)
  for(let j=0;j<4;j++){
   const y=1.973+3.042*j
   for(const [i,u] of [-9.14,-5.622,-2.898,2.898,5.622,9.14].entries()){
    const ancho=i%3===1?1.053:i===0||i===5?2.464:1.663
    vano(x+u,y,4.569,ancho,1.534,1,j+2*i)
    c(x+u,y+.504,-4.58,ancho-.202,.848,.132,marco)
    if(d.detalle)c(x+u,y+.506,-4.662,ancho-.317,.721,.042,tonos[i])
   }
   if(j)for(const a of [-.801,-.253,.253,.801])c(x+a,y,4.777,.304,1.666,.126,marco)
   for(const k of [-2.388,1.392])vano(s*23.377,y,k,1.563,1.52,s,j+2,true)
  }
  c(x,1.602,4.709,2.266,2.924,.2,marco)
 }
 c(0,6.454,4.572,.11,12.29,.102,aluminio)
 // El claro central se prolonga hasta la cara anterior de la barra.
 c(-.229,1.789,-4.651,3.222,2.917,.243,marco)
 c(-.239,1.684,-4.802,2.881,2.512,.11,tonos[2])
 c(-.224,3.362,-5.238,4.149,.241,1.377,claro)
 if(d.detalle)for(const a of [-1.151,-.203,.762])c(a,1.674,-4.892,.064,2.512,.061,aluminio)
 d.orientar()
}

function montecarlo(d){
 const {c,masa,vano}=taller(d,esquina)
 // Se conservan la muesca de la 90 y los dos retranqueos opuestos en el cuerpo de unión.
 masa(-3.311,-7.032,10.143,8.921,ocre)
 masa(4.936,-6.55,3.163,10.045,ocre)
 masa(2.564,-6.066,1.665,6.846,tierra)
 masa(.203,7.215,16.151,8.653,ocre)
 masa(-1.688,2.257,6.801,1.318,tierra)
 masa(3.37,.664,3.009,4.511,acento)
 c(1.808,5.681,.139,.245,13.587,5.583,tierra)
 c(2.673,5.677,-2.078,1.725,13.592,1.257,tierra)
 for(let j=0;j<4;j++){
  const y=2.012+j*3.011
  for(const [k,v] of [-9.254,-5.911,-3.276,4.691,7.644,10.013].entries()){
   const u=k<3?6.518:8.278
   vano(u,y,v,k===0?2.735:1.546,1.648,1,j+k,true,k===0||k===3)
   vano(k<3?-8.384:-7.875,y,v,1.403,1.318,-1,j+2*k,true)
  }
  for(const [k,x] of [-6.082,-2.977,.173,4.891].entries()){
   vano(x,y,k===3?-11.572:-11.492,k===3?1.517:1.986,1.605,-1,j+k,false,k===1)
   vano(x,y,11.542,1.761,1.476,1,k+j)
  }
  if(j)for(let k=0;k<4;k++)c(4.926,y,-.508+k*.736,.148,1.949,.322,marco)
  c(2.574,y,-9.539,.766,1.363,.111,marco)
 }
 c(5.013,1.741,.605,.239,2.797,3.239,marco)
 c(5.19,1.677,.6,.137,2.545,3.013,tonos[3])
 c(6.866,3.324,.565,4.094,.219,3.731,cal)
 c(7.121,3.151,.569,3.479,.135,3.604,tierra)
 c(7.019,-.284,.539,4.155,1.121,3.546,banda)
 c(9.304,-.179,.542,.511,.568,3.634,ocre)
 c(9.728,-.289,.542,.432,.471,3.692,banda)
 if(d.detalle)for(const v of [-.73,-.062,.587,1.238,1.88])c(5.292,1.689,v,.077,2.531,.063,aluminio)
 d.orientar()
}

function vista(o,vista,nombre,u,h,v,a,b,inclinacion,campo){
 const [x,z]=punto(o,u,v),[i,j]=punto(o,a,b)
 return {vista,nombre,origen:dos(o),ojo:[x,h,z],rumbo:atan2(i-x,z-j),inclinacion,campo}
}
function destino(o,id,n,dir,u,v,a,b,elevacion,ancho,dibujar,ocultar,fuente,alcance,perspectivas){
 const [x,z]=punto(o,u,v),[i,j]=punto(o,a,b)
 return {id,n,dir,x,z,a:atan2(i-x,z-j),radio:176,elevacion,dibujar,ocultar,fuente,alcance,perspectivas,
  alturaJuego:12.48,pisosJuego:4,alto:o===frente?13.36:12.83,edificio:{x:ocultar[0][0],z:ocultar[0][1],h:12.48,ancho,nombre:n,encuadre:.483}}
}
export const rioPalmetto=[
 destino(frente,'riomar-palmetto','Edificio Palmetto','Calle 90 #53-86 · Riomar',
  -5.791,-17.331,1.836,-6.014,-.297,17.2,palmetto,[dos(frente),dos(gemelo)],
  'https://valortotal.com.co/edificio/barranquilla/calle-90-53-86',
  'Dos bloques de cuatro pisos según la ficha. Ubicación probable de las dos alas. Puertas, ventanas y acabados estimados. Falta foto de la fachada.',
  [vista(gemelo,'ala','Ala hacia la carrera 53',-5.624,3.142,-19.855,-1.998,-6.121,-.186,54),
   vista(frente,'bloques','Dos alas hacia la calle 90',-24.04,19.378,-36.736,-11.167,-1.863,.331,49)]),
 destino(posterior,'riomar-barra-90','Cuerpo posterior de la calle 90','Entre la calle 90 y la 89 · Riomar',
  -.586,-29.586,-.23,-4.701,-.115,46.86,cuerpoPosterior,[dos(posterior)],
  'https://www.openstreetmap.org/way/675457857',
  'Planta de cuatro pisos al fondo de las alas gemelas. No se ha confirmado si pertenece a Palmetto. Alzados estimados y pendientes de foto.',
  [vista(posterior,'fondo','Cara hacia la calle 89',-10.792,22.168,35.904,-1.014,4.255,.456,51),
   vista(posterior,'planta','Pasos entre las tres plantas',-2.853,52.817,-14.494,-.656,-5.794,1.37,56)]),
 destino(esquina,'riomar-montecarlo','Edificio Montecarlo','Carrera 56 #89-41 · Riomar',
  25.61,1.503,5.033,.611,-.181,23.31,montecarlo,[punto(esquina,-3.7,3.35)],
  'https://www.google.com/maps/search/?api=1&query=Edificio%20Montecarlo%2C%20Barranquilla&query_place_id=ChIJG8-Ufokt9I4RoPqqD_Yg0iA',
  'Identificación probable por la placa y la ubicación en la carrera 56. Planta escalonada de cuatro pisos. Ingreso y alzados pendientes de verificación fotográfica.',
  [vista(esquina,'esquina','Esquina con la 90',23.807,6.428,-21.861,.155,-5.192,.059,54),
   vista(esquina,'retiros','Entrantes de la planta',-18.194,31.578,-8.021,-.023,-.158,.934,53)])
]
