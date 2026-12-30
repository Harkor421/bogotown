// Carrera 49C entre las calles 102 y 106. Fuentes en norte/villaHuesca.md.
// © colaboradores de OpenStreetMap. Metros respecto a cada centro de planta.
// Alzados provisionales. No usar estas estimaciones como referencia fotográfica.
const {hypot,cos,sin,atan2,PI}=Math
const gris=0xb6b4a9,aluminio=0xc3c9c5,vidrio=0x536971,cal=0xeee9dd,yeso=0xefece3
const huesca={osm:751899945,x:-3951.5,z:-1121.2,n:4,color:yeso,calle:7,
 p:[[1.3,14],[2.8,11.4],[0.4,10.1],[4.8,2.3],[7.1,3.6],[10.4,-2.4],[11,-2.1],[13.3,-6.1],[0.1,-13.3],[-1.8,-9.9],[-3.7,-11],[-7.2,-4.7],[-5.1,-3.6],[-9.4,4.2],[-11.5,3],[-13.2,6.1]]}
const comercio={osm:751899923,x:-4046.6,z:-1180.2,n:3,color:cal,calle:3,
 p:[[-6.3,-8.3],[-10.4,-0.9],[6.3,8.2],[10.4,0.8]]}
const fondo={osm:751899922,x:-4055.9,z:-1168.6,n:3,color:cal,calle:-1,
 p:[[-2.4,-7.8],[-7.9,2.1],[2.5,7.8],[7.9,-2.1]]}

function volumen(T,q){
 const contorno=new T.Shape()
 for(const [j,[u,v]] of q.p.entries())contorno[j?'lineTo':'moveTo'](u,-v)
 contorno.closePath()
 const geometria=new T.ExtrudeGeometry(contorno,{depth:q.n*3.12+1,bevelEnabled:false})
 geometria.rotateX(-PI*.5).translate(0,-1,0)
 return {geometria}
}

function hueco(c,fino){
 c(0,.015,.021,1.056,1.619,.124,aluminio)
 c(0,.019,.084,1,1.497,.101,vidrio)
 if(!fino)return
 c(.241,.027,.153,.421,1.378,.046,0x688187)
 c(0,.026,.172,.027,1.47,.066,0xe6e2d6)
 c(0,.419,.172,1.019,.036,.041,aluminio)
 c(0,-.8,.084,1.116,.076,.298,0xe2dccc)
 c(0,-.849,.167,1.067,.031,.071,0x8f938e)
}

function lado(d,q,j){
 const [u,v]=q.p[j],[m,n]=q.p[(j+1)%q.p.length]
 const w=hypot(u-m,v-n),a=atan2(v-n,m-u),C=cos(a),S=sin(a)
 const punto=(x,z)=>[(u+m)/2+x*C+z*S,(v+n)/2-x*S+z*C]
 function b(x,y,z,l,h,f,t){
  const [p,k]=punto(x,z)
  d.caja(p,y,k,l,h,f,a,t)
 }
 b(0,q.n*3.12-.066,.024,w+.054,.132,.153,0xe8e3d5)
 b(0,-.072,.011,w,1.152,.084,gris)
 if(w<3.3)return
 const frontal=q.calle===j
 const cant=Math.max(1,Math.round(w/(q===huesca?3.639:4.079)))
 for(let piso=frontal?1:0;piso<q.n;piso++){
  for(let k=0;k<cant;k++){
   const [x,z]=punto(w*((k+.5)/cant-.5),0)
   d.planta('49c-huesca-vano',x,1.712+3.12*piso,z,a,Math.min(w/cant*.601,2.459),c=>hueco(c,d.detalle))
  }
 }
 if(!frontal)return
 const piedra=0xd7d0bf,marco=0x464f50
 function puerta(x,l){
  b(x,1.579,.051,l+.177,2.673,.152,piedra)
  b(x,1.606,.173,l,2.527,.155,0x36464b)
  if(!d.detalle)return
  const [X,Z]=punto(x,.329)
  d.cristalClaro(X,1.608,Z,l-.012,2.501,.033,0x95aca9,a)
  for(const s of [-1,1]){
   b(x+l*s/2,1.613,.332,.081,2.55,.12,marco)
   b(x+s*.129,1.501,.414,.031,.658,.049,aluminio)
  }
  b(x,1.604,.332,.055,2.54,.114,marco)
  b(x,2.368,.342,l,.059,.103,marco)
 }
 if(q===comercio){
  // Dos locales. La puerta y la ventana se orientan hacia la carrera.
  for(const s of [-1,1]){
   const x=s*5.923
   puerta(x-s*1.693,1.312)
   b(x+.634*s,1.715,.061,3.073,1.922,.17,aluminio)
   b(x+.634*s,1.715,.167,2.934,1.802,.128,vidrio)
   b(x+.634*s,.748,.158,3.214,.1,.376,piedra)
   if(d.detalle)for(const i of [-1,1])b(x+.634*s+i*.487,1.724,.253,.05,1.84,.061,marco)
   b(s*2.768,1.564,.105,.365,3.137,.378,piedra)
  }
  puerta(.016,2.291)
  b(0,3.078,.359,17.531,.172,.802,cal)
 }else{
  puerta(-2.327,2.827)
  b(-2.277,3.011,.426,5.643,.237,1.014,piedra)
  b(3.608,1.441,.089,3.513,2.854,.203,marco)
  if(d.detalle)for(let k=0;k<16;k++)b(3.608,.357+k*.155,.214,3.417,.111,.061,0xa2a49e)
  for(const u of [-5.691,.405])b(u,1.61,.085,.891,2.977,.205,piedra)
 }
 if(d.detalle){
  for(let j=0;j<4;j++){
   const [x,z]=punto(0,.458+j*.558)
   d.caja(x,.047-j*.029,z,w-.24,.531,.554,a,0xd3cdbf)
  }
 }
}

function pieza(d,q){
 d.orientar(q.x,q.z)
 d.superficie(0,0,0,'Planta 49C · '+q.osm,T=>volumen(T,q),q.color)
 for(let j=0;j<q.p.length;j++)lado(d,q,j)
 d.orientar()
}

function ver(vista,nombre,x,h,z,u,v,inclinacion,campo){
 return {vista,nombre,origen:[x,z],ojo:[x,h,z],rumbo:atan2(u-x,z-v),inclinacion,campo}
}
const isabel=ver('locales','Dos locales · posición estimada',-4030.98,1.65,-1191.84,-4044.59,-1183.91,-.195,52)
const portal=ver('acceso','Acceso estimado',-3943.03,1.65,-1146.13,-3944.85,-1130.56,-.249,59)
function sitio(id,n,dir,fuente,residenciaPropia,principal,otra,piezas,alcance){
 const {x,z}=piezas[0],h=piezas[0].n*3.12
 return {id,n,dir,fuente,residenciaPropia,alcance,
  x:principal.ojo[0],z:principal.ojo[2],a:principal.rumbo,elevacion:principal.inclinacion,
  alturaJuego:h,pisosJuego:piezas[0].n,tipoJuego:'edificio',radio:143,
  edificio:{x,z,h,ancho:18,encuadre:.526,nombre:n},perspectivas:[principal,otra],
  ocultar:piezas.map(q=>[q.x,q.z]),dibujar(d){for(const q of piezas)pieza(d,q)}
 }
}
const base='https://valortotal.com.co/edificio/barranquilla/edificio-'
export const villaHuesca=[
 sitio('villa-huesca','Ciudad de Huesca','Carrera 49C #102-57',base+'ciudad-de-huesca',1001167146,portal,
  ver('planta','Entrantes de la planta',-3923.9,29.52,-1138.9,huesca.x,huesca.z,.664,55),[huesca],
  'Cuatro pisos y planta de dieciséis vértices. Acceso, garaje y alzado estimados. Pendiente foto exterior.'),
 sitio('villa-maria-isabel','María Isabel','Carrera 49C #102-169',base+'maria-isabel',1001167142,isabel,
  ver('patio','Separación entre los dos cuerpos',-4076.2,28.1,-1189.74,-4049.46,-1175.03,.614,55),[comercio,fondo],
  'Tres niveles y dos locales según la ficha. Puerta y ventana a la calle documentadas. Reparto entre cuerpos y alzados estimados, sin foto.')
]
