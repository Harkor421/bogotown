// Entrada de la 53 cerca del 91-88. Foto de Issa Saieh desde el interior,
// incluida en la ficha rioDuplex53.md. No se duplica en la vivienda vecina.
const X=-2437.5,Z=-1389.7,A=Math.atan2(-4,7.6),C=Math.cos(A),S=Math.sin(A)
const par=(u,v)=>[X+C*u+S*v,Z-S*u+C*v]
const cal=0xf7f3eb,piso=0xe1d9ce,marfil=0xece6de,caoba=0x663b30,
 madera=0x714236,ladrillo=0xba7756,bronce=0x60453c

function volumen(d,nombre,p,y,h,t){
 d.superficie(0,y,0,nombre,T=>{
  const s=new T.Shape()
  p.forEach(([x,z],i)=>i?s.lineTo(x,-z):s.moveTo(x,-z))
  s.closePath()
  return {geometria:new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false}).rotateX(-Math.PI/2)}
 },t)
}

// Dos mosaicos pequeños dibujados aquí. El color de la arcilla es
// aproximado. El grano claro del piso se distingue en la vista interior.
function acabado(d,x,y,z,w,h,suelo){
 d.superficie(x,y,z,suelo?'Baldosas claras':'Paño de ladrillo',T=>{
  const datos=new Uint8Array(128*128*4)
  const ladrillos=[0xad6a4a,0xb67457,0xa56144,0xbd8161,0xb16e53]
  for(let i=0;i<128;i++)for(let j=0;j<128;j++){
   const fila=i>>3,u=j+16*(fila%2),k=4*(128*i+j)
   const grano=(37*i*j+7*i+41*j*j+101*j)%197
   const tono=suelo?(i%64===0||j%64===0?0xc5bbaf:grano<8?0xb4aaa1:grano<22?0xf1ebe4:0xe3ded3):
    (i%8===0||u%32===0?0xd3b499:ladrillos[(fila*fila+7*(u>>5))%5])
   datos[k]=tono>>16;datos[k+1]=tono>>8;datos[k+2]=tono;datos[k+3]=255
  }
  const map=new T.DataTexture(datos,128,128)
  map.generateMipmaps=true
  map.magFilter=T.LinearFilter
  map.minFilter=T.LinearMipmapLinearFilter
  map.needsUpdate=true
  map.wrapS=map.wrapT=T.RepeatWrapping
  const l=suelo?1.439:1.216
  map.repeat.set(w/l,h/l)
  map.colorSpace=T.SRGBColorSpace
  const geometria=new T.PlaneGeometry(w,h)
  if(suelo)geometria.rotateX(-Math.PI/2)
  return {geometria,map}
 })
}

function entrada(d){
 d.orientar(X,Z,A)
 const c=(x,y,z,w,h,f,t=cal,a=0)=>d.caja(x,y,z,w,h,f,a,t)
 // De la planta baja se vacía el tramo visible desde el pasillo.
 const atras=[[4.285,-5.131],[4.32,-9.39],[-1.9,-9.4],[-1.9,-7.48],[-4.27,-7.47],[-4.29,-5.131]]
 volumen(d,'91-88 · fondo',atras,-.77,4.09,ladrillo)
 volumen(d,'91-88 · nivel superior',[[-4.41,9.44],[4.18,9.44],...atras.slice(1,5)],3.32,2.92,ladrillo)
 // Los muros de los dos costados siguen el leve giro de la planta.
 c(-4.267,1.374,2.155,.154,4.11,14.587,marfil,-.0083)
 c(4.151,1.366,2.155,.159,4.123,14.587,marfil,-.0073)
 // La rasante del pasillo se eleva hasta dejar libres las baldosas
 // en el lado más alto del terreno, junto a la 53.
 c(-.08,0.091,1.273,8.339,.954,12.817,piso)
 c(-.097,0.287,8.751,8.326,1.332,1.369,piso)
 c(-.086,3.311,2.105,8.38,.159,14.451,cal)
 for(let j=0;j<2;j++){
  c(-.055,0.559+j*.192,7.609+.311*j,8.192,.368,.318,marfil)
  c(-.055,0.743+j*.192,7.601+.311*j,8.216,.04,.341,0xd3c8b8)
 }
 // Salón en alto, abierto hacia el pasillo y el descanso de la escalera.
 c(2.128,1.763,2.095,.192,3.018,2.247,cal)
 c(1.638,1.745,.763,.478,3.046,.663,cal)
 c(1.638,0.657,.756,.491,.178,.692,0xc2b6a3)
 c(-1.179,1.743,-.155,.172,3.113,1.012,cal)
 c(-2.649,1.741,-.651,2.917,3.109,.157,cal)
 c(-.827,1.736,.857,.144,3.145,1.215,marfil)
 c(-.758,1.719,.261,.068,3.065,.108,0xbda18c)
 c(-1.162,1.704,.924,.761,3.031,.112,0x998475)
 c(-1.388,1.761,.239,.16,3.086,.133,marfil)
 c(-.491,3.069,4.383,4.316,.322,.221,cal)
 c(3.713,1.767,-.958,.747,3.073,.519,marfil)
 c(-.093,1.701,-5.117,8.325,3.136,.067,marfil)
 // Escalera de peldaños claros y pasamanos de madera hacia la izquierda.
 for(let j=0;j<8;j++){
  const x=-.176-j*.251,h=.178*(j+1)
  c(x,0.565+h*.5,2.898,.254,h,1.082,0xd4c8b8)
  c(x+.018,0.574+h,2.898,.281,.049,1.115,piso)
  if(d.detalle){
   c(x,0.967+h,2.351,.045,.834,.046,madera)
   d.tronco(x,1.007+h,2.351,.047,.032,.393,caoba)
   for(const y of [.759,1.172])c(x,y+h,2.351,.073,.063,.072,madera)
  }
 }
 c(-.106,1.1,2.351,.084,1.067,.091,caoba)
 d.viga(-.104,1.619,2.351,-2.085,3.026,2.351,.078,madera)
 if(d.detalle){
  acabado(d,-.08,.571,1.273,8.337,12.816,true)
  acabado(d,-.097,.956,8.751,8.321,1.367,true)
  acabado(d,-.113,4.78,9.447,8.58,2.901,false)
  acabado(d,-2.687,1.925,9.45,3.437,2.645,false)
  for(const x of [-1.616,-1.455])c(x,2.229,-.743,.085,.143,.036,marfil)
 }
 // Puerta en arco y paño de cuatro hojas con montantes de madera.
 const huecos=[[2.96,1.104,.953,2.712],[.572,3.061,1.363,2.996]]
 const paño=(x,w,y,h)=>c(x,y,9.345,w,h,.193,ladrillo)
 paño(-2.685,3.45,1.279,4.103)
 paño(2.255,.306,1.282,4.1)
 paño(3.85,.678,1.281,4.099)
 paño(.572,3.065,.495,1.735)
 paño(.572,3.06,3.151,.379)
 paño(2.96,1.11,3.301,.084)
 c(-2.697,1.92,9.217,3.428,2.603,.079,cal)
 c(.572,1.145,9.217,3.067,.407,.084,cal)
 c(.572,1.369,9.179,3.179,.098,.267,piso)
 c(.572,3.141,9.176,3.108,.298,.054,cal)
 c(2.953,3.268,9.174,1.161,.091,.048,cal)
 c(2.258,1.918,9.215,.301,2.594,.075,cal)
 c(3.777,1.92,9.211,.562,2.593,.077,cal)
 for(const [x,w,y,h] of huecos){
  for(const s of [-1,1])c(x+s*(w*.5-.022),(y+h)*.5,9.333,.066,h-y+.058,.19,caoba)
 }
 d.dintel(2.96,3.054,9.326,1.104,.695,.231,0,ladrillo)
 d.dintel(2.96,3.052,9.186,1.104,.695,.057,0,marfil)
 for(let j=0;j<11;j++){
  const u=(j/11-.5)*1.094,v=((j+1)/11-.5)*1.094
  const y=x=>2.706+.508*(1-(x/.547)**2)
  d.viga(2.96+u,y(u),9.245,2.96+v,y(v),9.245,.057,caoba)
 }
 // La hoja queda abierta como en la referencia.
 c(3.421,1.981,8.773,.078,2.004,.98,madera,-.104)
 c(2.948,0.955,9.594,1.206,.087,.642,piso)
 c(2.961,.766,9.817,1.239,.169,.224,marfil)
 c(2.961,.563,9.965,1.263,.242,.167,marfil)
 for(let j=0;j<4;j++){
  const x=-.574+j*.764
  c(x,1.408,9.344,.785,.074,.195,caoba)
  c(x-.358,2.243,9.344,.069,1.656,.185,caoba)
  c(x,2.252,9.341,.731,.038,.118,madera)
  c(x,2.237,9.326,.038,1.66,.115,madera)
  d.dintel(x,2.969,9.335,.754,.204,.161,0,caoba)
  d.cristalClaro(x,2.249,9.322,.694,1.587,.023,0x90abb2)
  if(d.detalle)c(x,1.71,9.34,.724,.035,.113,madera)
 }
 // De la planta alta se conocen el contorno y la altura. Los vanos
 // superiores, la textura del ladrillo y la terraza son estimaciones.
 c(-.112,3.297,9.459,8.562,.211,.372,marfil)
 c(-.112,6.167,9.438,8.559,.156,.312,cal)
 for(const x of [-2.866,.566,2.946]){
  const w=x>2?1.26:2.047
  c(x,4.592,9.473,w+.145,1.661,.097,bronce)
  c(x,4.592,9.519,w,1.537,.062,0x576669)
  c(x,3.768,9.584,w+.276,.104,.283,marfil)
  if(d.detalle){
   for(const j of [-1,0,1])c(x+w*j*.239,4.592,9.579,.029,1.525,.057,madera)
   c(x,4.872,9.583,w,.035,.054,madera)
  }
 }
 c(-2.682,2.259,9.464,1.792,1.346,.083,bronce)
 c(-2.682,2.259,9.501,1.663,1.245,.051,0x5d7476)
 if(d.detalle)d.verja(-2.682,2.259,9.56,1.664,1.217,.038,0,caoba)
 d.orientar()
}
function toma(vista,nombre,u,y,v,r,inclinacion,campo){
 const [x,z]=par(u,v)
 return {vista,nombre,origen:[X,Z],ojo:[x,y,z],rumbo:r-A,inclinacion,campo}
}
const [x,z]=par(1.101,17.935)
export const rioDuplex53=[{
 id:'riomar-duplex-53',n:'Dúplex del arco · 91-88',dir:'Carrera 53 · cerca del 91-88 · Altos de Riomar',
 x,z,a:.074-A,elevacion:-.047,radio:94,alto:6.24,alturaJuego:6.24,pisosJuego:2,
 ocultar:[[X,Z]],edificio:{x:X,z:Z,h:6.24,ancho:8.59,nombre:'Dúplex del arco',encuadre:.556},
 fuente:'https://www.ciencuadras.com/inmueble/casa-en-arriendo-en-altos-de-riomar-barranquilla-3776598',
 alcance:'Entrada en arco, cuatro hojas, desnivel de sala y pasamanos según foto interior. Ubicación probable por placa. Ladrillo descrito, planta alta y resto estimados.',
 perspectivas:[
  toma('pasillo','Del pasillo hacia la carrera 53',.034,2.153,-3.613,Math.PI+.056,.191,40.915),
  toma('arcos','Carpintería de la sala',2.372,2.347,4.607,Math.PI+.214,.008,47),
  toma('escalera','Escalones del dúplex',1.177,2.303,.427,Math.PI+.721,.237,59),
  toma('terraza','Entrada desde la terraza',2.962,2.031,12.574,-.019,.07,52)
 ],dibujar:entrada
}]
