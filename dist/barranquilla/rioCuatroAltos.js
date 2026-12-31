// Altos de Riomar, cuatro plantas según el mapa. Las plantas provienen de
// OpenStreetMap. Los alzados son provisionales y se omiten placas y logos.
// Las correspondencias con los directorios están en rioCuatroAltos.md.
const {PI,sin,cos,atan2,hypot}=Math
const H=12.48,paso=H/4
const marfil=0xefe5d4,gris=0x98958e,aluminio=0xbec1be,vidrio=0x425c68,
      noche=0x2f424e,madera=0x825a45,bronce=0x745f52
const punto=([x,z,a],u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
const monica=[-2099.5,-1805.2,2.509146]
const marques=[-2108.2,-1863.3,-.700864]
const rocas=[-2085.8,-1888.5,2.399644]
const vina=[-2177,-1709.5,-.678507]
const juntoLuz=[-1895.8,-1655.6,1.00295]

// El frente se orienta según cada arista de la huella en sentido horario.
// Cada vista de planta conserva los retranqueos y los entrantes del mapa.
function cuerpo(d,p,P,color){
 d.orientar(...p)
 d.superficie(0,-1.241,0,'Contorno de cuatro plantas',T=>{
  const forma=new T.Shape()
  P.forEach(([x,z],i)=>i?forma.lineTo(x,-z):forma.moveTo(x,-z))
  forma.closePath()
  const geometria=new T.ExtrudeGeometry(forma,{depth:H+1.241,bevelEnabled:false})
  geometria.rotateX(-PI/2)
  return {geometria}
 },color)
 function cara(i){
  const [x,z]=P[i],[u,v]=P[(i+1)%P.length]
  const l=hypot(u-x,v-z),a=atan2(z-v,u-x)
  function caja(r,y,o,w,h,f,c){
   d.caja(x+r*cos(a)+o*sin(a),y,z-r*sin(a)+o*cos(a),w,h,f,a,c)
  }
  function banda(y,h,f,c){caja(l/2,y,0,l+.018,h,f,c)}
  function ventana(r,y,w,h,c=vidrio,marco=aluminio){
   caja(r,y,.025,w+.109,h+.123,.073,marco)
   caja(r,y,.072,w,h,.042,c)
   if(!d.detalle)return
   const n=w>2.314?3:2
   for(let j=1;j<n;j++)caja(r+w*(j/n-.5),y,.109,.048,h,.042,marco)
   caja(r,y-h/2-.069,.088,w+.173,.089,.218,marco)
  }
  function serie(n,w,offset=0,h=1.34){
   for(let k=0;k<4;k++)for(let j=0;j<n;j++)
    ventana(l*(j+.5)/n+offset,1.821+k*paso,w,h,(j+2*k)%3?noche:vidrio)
  }
  function portal(r,y,w,n,f=.442){
   caja(r,y+1.123,.059,w+.252,2.414,.132,bronce)
   caja(r,y+1.108,.139,w,2.251,.074,noche)
   caja(r,y+1.105,.189,.057,2.231,.053,aluminio)
   caja(r,y+2.505,.794,w+.956,.155,1.714,marfil)
   if(d.detalle)for(const s of [-1,1]){
    caja(r+s*.124,y+1.131,.251,.037,.578,.046,aluminio)
    caja(r+s*(w+.274)*.5,y+1.161,.146,.126,2.414,.311,madera)
   }
   for(let j=0;j<=n;j++){
    const h=y-j*.155
    caja(r,h-.463,.234+j*f,w+.596,.923,f+.063,gris)
    if(d.detalle)caja(r,h+.012,.236+j*f,w+.621,.032,f+.012,marfil)
   }
  }
  return {l,caja,banda,ventana,serie,portal}
 }
 for(let i=0;i<P.length;i++){
  const a=cara(i)
  a.banda(H-.078,.157,.248,marfil)
  if(d.detalle)a.banda(-.267,1.251,.113,gris)
 }
 return cara
}

function jardin(d,x,z,w,y){
 d.caja(x,y-.361,z,w,.842,.912,0,0xb09b82)
 d.caja(x,y+.071,z,w-.212,.041,.743,0,0x59452d)
 const n=Math.ceil(w/.587)
 for(let j=0;j<n;j++){
  const a=j*2.338,x0=x+w*((j+.5)/n-.5)
  d.esfera(x0,y+.214,z,.258,.231,.264,j%2?0x536d3b:0x496732)
  if(d.detalle)for(let k=0;k<4;k++)
   d.mata(x0,y+.165,z,.521+.134*sin(a+k),a+1.577*k,k%2?0x66834d:0x4d773b)
 }
}

function dibujarMonica(d){
 const cara=cuerpo(d,monica,[[-9.02,-8.76],[-9.1,8.9],[9,8.9],[9.16,-8.82]],0xdbccb1)
 const a=cara(1)
 for(const i of [0,2,3])cara(i).serie(i===3?5:4,i===3?1.436:1.882)
 for(let k=0;k<4;k++){
  const h=k*paso
  if(k)a.banda(h+.095,.173,.362,marfil)
  for(const u of [2.015,5.802,12.299,16.086])
   a.ventana(u,h+1.665,2.368,1.543,u>8?vidrio:noche,marfil)
  if(k)a.ventana(9.05,h+1.514,1.489,1.918,vidrio,bronce)
 }
 for(const u of [7.596,10.505])a.caja(u,6.146,.12,.29,12.39,.325,bronce)
 a.portal(9.05,.107,1.753,4)
 d.adoquin(-.051,14.412,2.337,6.498,0xc6b59e)
 for(const s of [-1,1])jardin(d,4.874*s,11.183,4.282,-.012)
 d.orientar()
}

function dibujarMarques(d){
 const cara=cuerpo(d,marques,[[9.54,-13.81],[-7.34,-13.82],[-7.38,-6.73],[-6.31,-6.71],
  [-6.37,-1.04],[-9.42,-1.08],[-9.62,13.87],[-1.25,13.87],[-1.24,10.47],[9.4,10.52]],0xd4b593)
 // Dos orientaciones de la esquina. La fachada corta sobresale 3,4 m.
 const ala=cara(6),fondo=cara(8)
 for(const [i,n,w] of [[0,4,2.044],[1,2,1.61],[3,1,1.427],[5,3,2.542],[9,6,1.864]])
  cara(i).serie(n,w)
 for(let k=0;k<4;k++){
  const h=k*paso
  if(k)for(const i of [5,6,7,8])cara(i).banda(h+.049,.164,.44,marfil)
  for(const u of [2.303,6.06])ala.ventana(u,h+1.591,2.994,1.593,noche,marfil)
  for(const u of [1.742,8.898])fondo.ventana(u,h+1.768,1.779,1.361)
  if(k)fondo.ventana(5.298,h+1.983,2.317,.863,vidrio,bronce)
  cara(7).ventana(1.699,h+2.03,1.111,.719)
 }
 fondo.portal(5.298,.54,1.992,1)
 d.adoquin(4.066,14.364,2.57,5.613,0xb9a489)
 jardin(d,-5.866,15.663,5.427,.85)
 d.orientar()
}

function dibujarRocas(d){
 const cara=cuerpo(d,rocas,[[-7.75,-12.16],[-7.85,-.13],[-1.9,-.15],[-2.01,12.16],
  [7.75,12.16],[7.89,-12.11]],0xe3d7c4)
 const a=cara(3),b=cara(4)
 // Se respetan el codo de la planta y la ranura que lo separa del vecino.
 cara(0).serie(3,1.508)
 cara(1).serie(1,1.288,0,.698)
 cara(2).serie(2,1.017,0,.716)
 cara(5).serie(4,1.631)
 for(let k=0;k<4;k++){
  const h=k*paso
  a.ventana(2.507,h+1.653,3.514,1.481,noche,bronce)
  if(k)a.ventana(7.319,h+1.653,3.256,1.481,vidrio,bronce)
  a.caja(2.508,h+.709,.109,3.863,.229,.285,gris)
  for(const u of [2.755,6.916,12.126,17.342,21.826])
   b.ventana(u,h+1.771,u===12.126?1.033:2.022,u===12.126 ? .719 : 1.501)
 }
 a.caja(4.951,6.201,.084,.381,12.446,.35,marfil)
 a.portal(7.319,.035,1.831,5,.34)
 jardin(d,.408,13.993,3.591,-.182)
 d.orientar()
}

function dibujarVina(d){
 const cara=cuerpo(d,vina,[[-8.37,13.68],[8.2,13.68],[8.37,-13.68],[-8.2,-13.68]],0xddbea2)
 const a=cara(0)
 for(const i of [1,3])cara(i).serie(6,1.652)
 cara(2).serie(4,2.003)
 for(let k=0;k<4;k++){
  const h=k*paso
  for(const u of [2.073,5.583,10.99,14.497]){
   const borde=u<4||u>13
   a.ventana(u,h+1.734,borde?2.196:1.737,borde?1.573:1.385,vidrio,marfil)
   if(borde)a.caja(u,h+2.639,.147,2.467,.079,.422,marfil)
  }
  if(k)a.ventana(8.284,h+1.593,1.236,1.751,noche,bronce)
 }
 for(const r of [3.874,7.047,9.52,12.694])a.caja(r,6.16,.109,.203,12.46,.352,marfil)
 a.portal(8.284,.392,1.694,1)
 d.adoquin(-.084,18.201,2.345,6.935,0xb8af9f)
 for(const s of [-1,1])jardin(d,s*4.941,16.056,4.186,.55)
 d.orientar()
}

function dibujarJuntoLuz(d){
 const cara=cuerpo(d,juntoLuz,[[-6.94,-9.21],[-6.79,9.07],[6.97,9.07],[6.76,-9.3]],0xe6d9bd)
 const a=cara(1)
 for(const i of [0,2])cara(i).serie(4,1.612)
 cara(3).serie(3,2.237)
 for(let k=0;k<4;k++){
  const h=k*paso
  for(const r of [1.722,5.171,8.62,12.069]){
   if(!k&&r===5.171)continue
   const corto=r===5.171||r===8.62
   a.ventana(r,h+1.684,corto?1.529:2.413,corto?1.138:1.669,corto?vidrio:noche,bronce)
   if(corto)a.caja(r,h+.875,.079,1.676,.164,.237,gris)
  }
  if(k)a.banda(h+.02,.133,.281,marfil)
 }
 a.portal(5.171,.169,1.684,2)
 d.adoquin(-1.62,12.086,2.324,2.861,0xb3a596)
 jardin(d,2.945,10.716,4.507,.115)
 d.orientar()
}

function sitio(id,n,dir,osm,p,ancho,dibujar,camara,vista,alcance){
 const [X,Z,A]=p,[u,v,i,j,elevacion=-.241]=camara,[x,z]=punto(p,u,v)
 const [nombre,r,y,s,k,l,inclinacion,campo]=vista,[a,b]=punto(p,r,s)
 return {id:'riomar-'+id,n,dir:dir+' · Altos de Riomar',x,z,a:atan2(i-u,v-j)-A,elevacion,radio:116,
  ocultar:[[X,Z]],dibujar,fuente:'https://www.openstreetmap.org/way/'+osm,alturaJuego:H,pisosJuego:4,alcance,
  edificio:{x:X,z:Z,h:H,ancho,nombre:n,encuadre:.492},
  perspectivas:[{vista:'planta',nombre,origen:[X,Z],ojo:[a,y,b],rumbo:atan2(k-r,s-l)-A,inclinacion,campo}]}
}

export const rioCuatroAltos=[
 sitio('cuadrilatero-59b','Cuatro pisos junto a Carolina','Carrera 59B, entre las calles 91 y 94',674608765,monica,18.18,
  dibujarMonica,[-5.774,26.297,-.123,8.9],['Planta y separación lateral',-18.39,25.233,22.4,0,.1,.532,56],
  'Posible edificio Mónica. El punto del directorio y la placa distrital caen en dos predios distintos. Alzado estimado sin foto.'),
 sitio('escalonado-59b','Esquina de la 59B y la 94','Carrera 59B junto a la calle 94',674308876,marques,19.16,
  dibujarMarques,[-7.432,27.661,.496,13.12],['Escalones de la planta',-26.161,28.074,25.586,-1.26,.314,.536,59],
  'Posible El Gran Marqués. Los dos frentes y el retranqueo provienen del mapa. Acceso y ventanas estimados sin foto.'),
 sitio('las-rocas-64','Edificio Las Rocas','Carrera 64 #91-239',674308875,rocas,15.74,
  dibujarRocas,[8.41,22.927,3.099,12.156,-.338],['Frente estrecho y ala de fondo',24.167,29.731,23.381,.214,-.283,.572,56],
  'Planta en L y cuatro niveles. Placa de directorio junto al marcador de Las Rocas. Alzado y entrada estimados sin foto.'),
 sitio('vina-del-mar-58','Viña del Mar','Carrera 58 #91-124',674612039,vina,16.57,
  dibujarVina,[-6.372,30.479,-.107,13.68],['Planta alargada de la 58',-21.823,26.992,29.537,0,.27,.467,54],
  'Dirección documentada por el Distrito. Huella probable por alineación sobre la 58. Acabados y vanos provisionales sin foto.'),
 sitio('vecino-luz','Cuatro pisos junto al edificio Luz','Calle 90 entre las carreras 59B y 64',674643117,juntoLuz,13.76,
  dibujarJuntoLuz,[-5.926,21.563,-1.628,9.067,-.295],['Dos costados de la planta',-15.953,21.15,21.712,-.187,-.016,.483,58],
  'Cuatro niveles en el mapa. Sin foto ni dirección verificada. Ventanas, acceso y materiales aproximados.')
]
