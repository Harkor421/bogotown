// Dos casas frente a la carrera 50. Véase norte/villaTejas106.md.
// La fachada visible en primer plano de la foto de GHL es la del sur.
// Geometría de base © colaboradores de OpenStreetMap.
const {sin,cos,atan2,PI}=Math
const A=-.451,esquina=[-3967,-1466.2],vecina=[-3952.4,-1466.5]
const blanco=0xf4f1ea,estuco=0xeae6dd,cal=0xf8f6ec,teja=0xaa5032,barro=0xb86140,
 sombra=0x363939,vidrio=0x506269,arena=0xd0b897,hierro=0x464746,metal=0xd7d7cf
const foto='https://res.cloudinary.com/logicaghl/image/upload/v1688588281/home_horizontal_h5_L_Hj_Z2_abbca7c999.jpg'

function frente(d,origen){
 d.orientar(...origen,A)
 const b=(u,y,v,w,h,l,t=blanco)=>d.caja(u,y,v,w,h,l,0,t)
 function ventana(u,y,v,w,h,n=2,t=vidrio){
  b(u,y,v,w+.177,h+.142,.097,cal)
  d.cristalClaro(u,y,v+.085,w,h,.083,t)
  if(!d.detalle)return
  for(let i=1;i<n;i++)b(u+w*(i/n-.5),y,v+.139,.047,h,.045,metal)
  b(u,y+h*.247,v+.143,w,.039,.058,metal)
  b(u,y-h*.5-.088,v+.11,w+.265,.113,.264,blanco)
 }
 function reja(u,y,v,w,h,t){
  for(const k of [-1,1]){
   b(u,y+k*h*.5,v,w,.065,.091,t)
   b(u+k*w*.5,y,v,.097,h,.111,t)
  }
  d.verja(u,y,v,w,h,.058,0,t)
 }
 function fronton(u,y,v,w,h,l){
  // Los aguilones pequeños cortan en perpendicular la cubierta principal.
  d.orientar(...origen,A+PI*.5)
  d.tejado(-v,y-.043,u,l+.071,h-.057,w-.072,cal,true)
  d.tejado(-v,y,u,l,h,w,barro,true)
  d.orientar(...origen,A)
  const z=v+l*.5
  for(const k of [-1,1]){
   d.viga(u,y+h,z,u+k*w*.5,y,z,.097,cal)
   if(d.detalle)d.viga(u,y+h+.062,z+.036,u+k*w*.5,y+.062,z+.036,.066,teja)
  }
 }
 function jardinera(u,v,w){
  b(u,-.056,v,w,.923,.837,arena)
  b(u,.425,v,w+.088,.096,.893,cal)
  b(u,.477,v,w-.096,.047,.633,0x715039)
  for(let i=0,n=Math.ceil(w/.51);i<n;i++){
   const x=u+w*((i+.5)/n-.5)
   d.esfera(x,.649,v,.327,.247+.107*sin(i),.314,i%2?0x516f36:0x66813f)
   if(d.detalle)d.mata(x,.469,v,.821+.223*cos(i),i*1.772,0x4d712d)
  }
 }
 return {b,ventana,reja,fronton,jardinera}
}

function casaEsquina(d){
 const {b,ventana,reja,jardinera}=frente(d,esquina)
 // La cubierta de la esquina baja sobre una banda de teja. En el centro
 // quedan una escotadura, un hueco de lado y una cubierta oscura listonada.
 b(-.026,.692,-.024,10.524,4.439,15.377,estuco)
 b(-1.967,4.396,-.037,6.641,3.079,15.332)
 b(3.296,4.398,-.564,3.776,3.068,11.297)
 b(4.199,4.366,6.286,1.951,3.087,2.554)
 b(.46,5.992,-.117,9.431,.217,8.432,sombra)
 b(-1.98,5.923,4.856,6.81,.216,5.962,cal)
 d.tejado(-1.984,6.021,4.863,7.186,1.152,6.176,teja)
 d.tejado(4.171,5.889,6.371,2.199,.693,2.796,barro)
 d.tejado(-.011,5.927,-5.367,10.571,1.081,4.903,teja)
 b(3.289,5.955,-.137,3.879,.174,8.921,hierro)
 if(d.detalle){
  for(let i=-5;i<=5;i++)b(1.761,6.084,.343+i*.758,6.845,.088,.084,0x8f918d)
  for(const x of [-1.573,.024,1.539,3.303,5.077])b(x,6.154,.341,.079,.112,8.179,metal)
  for(const z of [.202,3.281])b(3.291,6.113,z,3.412,.089,.315,0x697274)
 }
 // Al frente sur se ven dos hojas con divisiones horizontales.
 ventana(-2.451,4.497,7.673,2.243,1.517,2,0x35434c)
 ventana(4.283,4.437,7.562,1.212,.944,2,0x48514f)
 b(1.391,4.579,7.014,.086,.969,.637,vidrio)
 b(2.237,4.512,5.119,1.631,1.449,.144,sombra)
 reja(2.326,3.546,7.669,1.931,1.125,blanco)
 b(-1.982,2.977,7.769,6.801,.211,.685,cal)
 d.tejado(-1.951,3.068,7.768,6.879,.391,.854,barro,true)
 ventana(-2.514,1.528,7.699,2.536,1.409,3)
 ventana(3.161,1.46,7.695,2.134,1.317)
 if(d.detalle){
  for(const y of [3.913,4.299,4.724])b(-2.452,y,7.843,2.267,.037,.042,metal)
  for(const z of [-2.41,1.422]){
   b(-4.569,6.197,z,1.32,1.043,1.422,estuco)
   b(-4.548,6.805,z,1.428,.213,1.498,sombra)
   for(let i=-3;i<=3;i++)b(-4.583+.164*i,6.503,z+.723,.034,.479,.039,metal)
  }
 }
 // El acceso de la placa de la 106 queda en la cara opuesta al fotógrafo.
 d.orientar(...esquina,A-PI*.5)
 b(-2.241,1.193,5.316,4.516,2.491,.114,0x9c9587)
 for(const y of [1.067,4.397])ventana(4.823,y,5.32,2.273,1.295)
 b(1.211,1.194,5.336,1.343,2.44,.096,0x725441)
 b(.947,2.556,5.747,2.074,.192,1.216,cal)
 d.tejado(.957,2.631,5.73,2.253,.49,1.391,barro)
 if(d.detalle)for(let i=1;i<11;i++)b(-2.233,.216*i,5.409,4.39,.042,.048,metal)
 jardinera(4.783,6.021,3.777)
 d.orientar(...esquina,A+PI)
 for(const h of [1.372,4.361])ventana(2.567,h,7.714,2.429,1.238)
 d.orientar(...esquina,A)
 jardinera(-2.491,8.521,4.931)
 d.orientar()
}

function casaArco(d){
 const {b,ventana,reja,fronton,jardinera}=frente(d,vecina)
 // La parte posterior se retranquea dos veces de acuerdo con la planta.
 b(0,2.174,1.548,14.061,7.522,11.067,estuco)
 b(-.994,2.206,-4.798,11.969,7.479,1.697,estuco)
 b(-3.476,2.205,-6.738,7.092,7.483,2.197,estuco)
 b(-.012,5.987,1.829,14.231,.202,12.011,blanco)
 d.tejado(-.012,5.993,1.835,14.493,2.168,11.807,cal,true)
 d.tejado(-.012,6.079,1.835,14.381,2.194,12.122,teja,true)
 d.tejado(-3.424,5.963,-5.321,7.156,1.353,5.343,barro)
 d.tejado(2.171,5.948,-4.773,5.18,.809,2.362,barro)
 for(const s of [-1,1]){
  const x=4.422*s
  b(x,4.464,7.389,4.822,3.064,1.161,blanco)
  ventana(x-.495*s,4.518,7.979,2.129,2.412,3,s===-1?0x596564:0x4e615e)
  b(x,3.021,7.783,5.037,.222,1.169,cal)
  reja(x-.411*s,3.655,8.339,2.687,1.011,hierro)
  d.tejado(x,6.031,6.414,5.107,.861,3.691,barro)
  ventana(x,1.409,7.098,2.775,1.478,3)
  for(const j of [-1,1])b(x+j*2.072,1.39,7.665,.323,3.121,.392,cal)
 }
 // El arco claro del balcón está rematado por el aguilón central.
 b(.001,3.034,7.654,3.952,.221,1.391,blanco)
 b(.001,4.288,7.109,2.522,2.583,.142,sombra)
 ventana(.001,4.36,7.245,2.082,2.34,3)
 for(const s of [-1,1]){
  b(1.54*s,4.567,8.012,.414,2.928,.492,cal)
  b(1.54*s,5.414,8.025,.577,.154,.581,blanco)
 }
 d.dintel(0,5.494,8.009,2.737,1.069,.438,0,cal)
 fronton(0,5.983,6.695,4.044,1.091,3.371)
 reja(0,3.679,8.223,2.772,1.039,hierro)
 b(0,1.247,7.119,1.672,2.577,.139,0x694532)
 b(0,.076,7.878,2.647,.21,1.603,arena)
 if(d.detalle){
  for(const k of [-1,1]){
   d.tronco(1.362*k,1.51,7.956,.149,.14,2.919,cal)
   b(1.362*k,.238,7.953,.437,.528,.414,arena)
   b(1.362*k,2.816,7.953,.471,.192,.467,cal)
   b(.684*k,1.174,7.214,.064,.316,.086,0xac9266)
  }
  d.orientar(...vecina,A+PI)
  for(const h of [1.481,4.451])ventana(3.289,h,7.892,2.824,1.296)
  d.orientar(...vecina,A+PI*.5)
  for(const z of [-2.109,2.877])ventana(z,4.473,7.039,1.56,1.314)
  d.orientar(...vecina,A)
 }
 for(const k of [-1,1])jardinera(4.041*k,8.723,4.882)
 d.orientar()
}

function ficha(id,n,dir,origen,u,v,h,dibujar){
 const [X,Z]=origen,x=X+u*cos(A)+v*sin(A),z=Z-u*sin(A)+v*cos(A)
 return {id,n,dir,x,z,a:atan2(X-x,z-Z),elevacion:-.188,radio:113,
  fuente:foto,pisosJuego:2,alturaJuego:h,ocultar:[[X,Z]],dibujar,
  alcance:'Planta alta y cubierta según vista aérea · planta baja y fondo estimados'}
}
export const villaTejas106=[
 ficha('villa-tejas-106','Casa de la esquina de la 106','Calle 106 con carrera 50',esquina,-3.073,16.61,7.173,casaEsquina),
 ficha('villa-tejas-50','Casa del arco sobre la 50','Carrera 50 entre calles 105 y 106',vecina,-2.735,23.106,8.273,casaArco)
]
