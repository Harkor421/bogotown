// Villa Santos. Contornos © colaboradores de OpenStreetMap. Solo el
// costado de la 101C se contrasta en foto. Ver norte/villaEntreCalles.md.
import {destinoPlanta} from './plantasNorte.js'

const {sin,cos,atan2,hypot}=Math
const callejero='https://miciudad.barranquilla.gov.co/server/rest/services/catastro/datosabiertos/MapServer/105'
const foto='https://www.ciencuadras.com/inmueble/lote-en-venta-en-otros-barranquilla-3273741'
const directorio='https://www.google.com/maps/search/?api=1&query=Vita+3+Barranquilla&query_place_id=ChIJyZUNMAAt9I4R5MsqvASnXcA'

const arena={x:-3707.4,z:-1373.7,filas:4,h:12.48,t:0xdcc8aa,ancho:16.23,frente:0,salida:.669,
 p:[[3.2,10.6],[10.5,-3.9],[-3.1,-10.7],[-10.4,3.8]]}
const retiro={x:-3729,z:-1383.9,filas:2,h:6.24,t:0xe2ddd1,ancho:16.23,frente:2,salida:.793,
 p:[[3.1,10.6],[10.4,-3.9],[-3.2,-10.7],[-10.5,3.8]]}
const tres={x:-3709.9,z:-1357.4,filas:3,h:9.36,t:0xe9e4d8,ancho:8.45,acceso:0,
 p:[[2.6,6.1],[6.5,-1.4],[-2.7,-6.2],[-6.6,1.3]]}
const fondo={x:-3827.4,z:-1325.2,filas:4,h:12.48,t:0xebe3d9,ancho:7.203,acceso:1,
 p:[[9.5,.5],[-6.5,-7],[-9.6,-.5],[6.4,7]]}
const par={x:-3821.8,z:-1338.5,filas:2,h:6.24,t:0xdac7b6,ancho:16.33,frente:1,salida:.843,
 p:[[8.9,-5],[-2.2,-9.9],[-8.9,5],[2.2,9.9]]}
const ultima={x:-3814.2,z:-1355,filas:2,h:6.24,t:0xe7dfcc,ancho:16.34,frente:1,salida:.669,
 p:[[8.9,-5],[-2.1,-9.9],[-8.9,5],[2.2,10]]}
const vita={x:-3777.1,z:-1048.1,filas:4,h:12.48,t:0xe4d8c8,ancho:9.205,acceso:0,
 p:[[-5,12.1],[4.2,12.3],[4.9,-12.1],[-4.3,-12.4]]}

function lado(q,i){
 const [x,z]=q.p[i],[u,v]=q.p[(i+1)%q.p.length]
 return {x:q.x+(x+u)/2,z:q.z+(z+v)/2,a:atan2(z-v,u-x),w:hypot(v-z,u-x)}
}

// Acabado generado para la medianera, con variación del revoque bajo
// el pretil. Las marcas no reproducen daños ni detalles de una foto.
function revoque(T,ancho,h){
 const c=document.createElement('canvas')
 c.width=256;c.height=192
 const g=c.getContext('2d')
 g.fillStyle='#d3bc99'
 g.fillRect(0,0,256,192)
 let semilla=5622
 const azar=()=>{semilla=semilla*16807%2147483647;return semilla/2147483647}
 for(let i=0;i<256;i++){
  g.fillStyle='rgba(103,76,44,.055)'
  g.fillRect(i,0,1,5+azar()*16)
  if(i%18===1)g.fillRect(i,0,1.51,19+azar()*60)
  g.fillStyle='rgba(123,94,61,.045)'
  g.fillRect(i,173-azar()*9,1,32)
 }
 for(let k=0;k<3300;k++){
  g.fillStyle=k%2?'rgba(100,73,52,.059)':'rgba(255,253,238,.083)'
  g.fillRect(azar()*256,azar()*192,1+azar()*6,1+azar()*3)
 }
 const map=new T.CanvasTexture(c)
 map.colorSpace=T.SRGBColorSpace
 return {geometria:new T.PlaneGeometry(ancho,h),map}
}
function medianera(d,q){
 const {x,z,a,w}=lado(q,1)
 d.orientar(q.x,q.z,a)
 const r=(x-q.x)*sin(a)+(z-q.z)*cos(a),t=(x-q.x)*cos(a)-(z-q.z)*sin(a)
 if(d.detalle)d.superficie(t,6.17,r+.026,'Medianera sobre el parqueadero',T=>revoque(T,w-.024,11.99))
 d.caja(t,12.287,r+.043,w,.267,.186,0,0xbda98d)
 d.caja(t,12.449,r+.085,w+.061,.081,.263,0,0xe4d2b7)
 d.caja(t+.277,2.986,r+.051,w-.563,.252,.126,0,0xbca488)
 for(const u of [-.493,.483])d.caja(t+u*w,6.159,r+.066,.196,12.242,.143,0,0xc9b899)
 // La copa tapa el extremo izquierdo de la foto del estacionamiento.
 d.orientar()
 d.arbol(-3696.664,-1378.694,11.68,'copa')
}

// En los frentes de menos de diez metros se reserva el zaguán entero
// en la planta de acceso. Los niveles superiores conservan su modulación.
function zaguan(d,q,w,r,t){
 const b=(x,y,z,l,h,f,c)=>d.caja(t+x,y,r+z,l,h,f,0,c)
 const m=w*.23
 b(-m,1.302,.078,w*.412,2.789,.198,0x5d5c5a)
 b(m,1.321,.064,2.063,2.838,.189,0xaca08c)
 b(m,1.332,.197,1.658,2.657,.16,0x4c5653)
 b(.024,2.877,.524,w-.264,.199,1.084,0xeeeae0)
 if(d.detalle){
  for(let j=0;j<14;j++)b(-m,.137+j*.179,.207,w*.401,.119,.084,0x85827c)
  for(const s of [-1,1])b(m+.109*s,1.242,.342,.034,.793,.043,0xe2d9ca)
  b(m,1.268,.297,.054,2.642,.062,0xc5bcaa)
 }
 for(let j=1;j<q.filas;j++){
  const y=q.h*j/q.filas
  b(0,y+.241,.217,w-.062,.187,.511,0xefeadd)
  if(q===tres||!d.detalle)continue
  const u=q===vita?m:-m
  b(u,y+1.356,.431,w*.393,.055,.062,0x636461)
  d.cristalClaro(t+u,y+1.127,r+.414,w*.387,.425,.053,0x899c9c)
  for(const s of [-1,1])b(u+s*w*.193,y+.901,.42,.037,.919,.043,0x636461)
 }
}
function acceso(d,q,ladoCasa,l){
 const {x,z,a,w}=ladoCasa
 const u=(x-q.x)*cos(a)-(z-q.z)*sin(a),v=(x-q.x)*sin(a)+(z-q.z)*cos(a)
 d.orientar(q.x,q.z,a)
 const angosto=q.acceso!=null
 if(angosto)zaguan(d,q,w,v,u)
 const puerta=angosto?w*.23:2.297,garaje=angosto?-puerta:-2.715
 d.adoquin(u+puerta,v+l*.5,1.775,l,0xc1b5a2)
 d.adoquin(u+garaje,v+l*.5,angosto?w*.426:4.451,l,0xb2aaa0)
 if(!angosto){
  const m=q===par||q===retiro?-5.842:5.279
  d.orientar(x+m*cos(a)+1.082*sin(a),z-m*sin(a)+1.082*cos(a),a)
  d.caja(0,.083,0,1.186,.558,1.842,0,0xaea28f)
  d.caja(0,.391,0,1.264,.11,1.908,0,0xe4decc)
  for(const t of [-.63,0,.63])d.mata(0,.411,t,.97+.086*sin(8*t),t,0x477144)
 }
 d.orientar()
}

function ficha(q,id,n,dir,fuente,alcance,calle,mira,alta,l){
 const base=destinoPlanta(q,id,n,dir,fuente,alcance,calle,mira,alta)
 const f=lado(q,q.frente??q.acceso),ciega=lado(arena,1).a
 if(q===fondo)base.elevacion=-.324
 return {...base,dibujar(d){
  base.dibujar({...d,caja(x,y,z,w,h,p,a,c){
   if(q===arena&&a===ciega)return
   if(q.acceso!=null&&a===f.a&&y>0&&y<3)return
   d.caja(x,y,z,w,h,p,a,c)
  }})
  if(q===arena)medianera(d,q)
  acceso(d,q,f,l)
 }}
}

const lateral=ficha(arena,'villa-101c-arena','Medianera de la calle 101C','Calle 101C #50-37 · probable',foto,
 'Paño color arena visto desde la 51B · frente, ventanas y acceso estimados',
 [-3688.351,-1358.185],[-3699.045,-1370.086],[-3692.023,29.47,-1374.831],5.33)
lateral.perspectivas.push({
 vista:'costado',nombre:'Sobre el parqueadero de la 51B',
 origen:[-3665.944,-1405.275],ojo:[-3665.944,1.749,-1405.275],
 rumbo:-2.1444,inclinacion:-.094,campo:30,encuadre:.354
})
export const villaEntreCalles=[
 lateral,
 ficha(tres,'villa-101c-tres','Frente angosto de la calle 101C','Calle 101C #50-21 · probable',callejero,
  'Tres plantas en el mapa · entrada y ventanas estimadas, sin fotografía',
  [-3694.728,-1344.744],[-3706.55,-1355.526],[-3702.632,20.451,-1350.754],3.637),
 ficha(retiro,'villa-102-retiro','Casa de la 102 junto a la 50','Calle 102 #50-38 · probable',callejero,
  'Dos pisos en el mapa · retiro aproximado y frente por contrastar en foto',
  [-3748.589,-1396.716],[-3736.425,-1386.322],[-3743.6,22.24,-1386.081],4.995),
 ficha(fondo,'villa-103-fondo','Bloque angosto de la calle 103','Calle 103 junto al #49E-70',callejero,
  'Cuatro pisos en el mapa · placa probable y alzados pendientes de foto',
  [-3849.634,-1329.483],[-3833.636,-1329.263],[-3839.121,25.7,-1324.681],2.827),
 ficha(par,'villa-103-90','Casa de la calle 103','Calle 103 #49E-90 · probable',callejero,
  'Dos niveles en el mapa · sin fotografía de fachada, uso por confirmar',
  [-3841.251,-1350.539],[-3827.567,-1342.248],[-3833.918,22.947,-1338.499],5.222),
 ficha(ultima,'villa-103-50','Casa junto a la carrera 50','Calle 103 antes de la carrera 50',callejero,
  'Dos pisos en el mapa · ubicación de la placa ambigua, frente sin foto',
  [-3832.228,-1369.657],[-3820.244,-1359.056],[-3823.027,22.73,-1362.306],5.337),
 ficha(vita,'villa-vita-3','Vita 3 · probable','Carrera 48 #100-124 · probable',directorio,
  'Marcador junto al frente de cuatro pisos · reparto interior y acceso por verificar en foto',
  [-3773.506,-1019.235],[-3777.707,-1035.83],[-3784.556,28.617,-1029.181],5.61)
]
