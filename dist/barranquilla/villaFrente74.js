// La ventana del 74 da una referencia oblicua de esta franja. El resto
// del alzado es una estimación. Véase norte/villaFrente74.md.
import {destinoPlanta} from './plantasNorte.js'
import {cota} from './terreno.js'
const {sin,cos,atan2}=Math
const casa={x:-3151.75,z:-1051.15,h:6.24,ancho:14.89,filas:2,t:0xefe4d7,
 p:[[-9.35,1.75],[3.85,8.65],[9.35,-1.75],[-3.85,-8.65]],frentePropio:2}
const A=atan2(6.9,-13.2)
const posicion=(x,z)=>[casa.x+x*cos(A)+z*sin(A),casa.z-x*sin(A)+z*cos(A)]
const cotaRel=(x,z)=>cota(...posicion(x,z))-cota(casa.x,casa.z)
const cal=0xf9f6ec,hueso=0xe6d9ca,salmon=0xdd9e7f,metal=0xe3e1d8
function fachada(d){
 const b=(x,y,z,w,h,f,t)=>d.caja(x,y,z,w,h,f,0,t)
 // El tramo observado se proyecta sobre el paño entre los ejes 0 y 3.
 b(1.304,3.225,5.983,3.356,.228,.449,salmon)
 b(1.307,3.368,6.201,3.405,.083,.187,cal)
 b(1.313,3.097,6.092,3.067,.196,.377,0xc09b6c)
 b(1.304,2.079,5.988,3.071,1.896,.239,0x9ea898)
 b(1.313,1.798,6.113,2.954,1.263,.038,0x719388)
 for(const s of [-1,1])b(1.304+s*1.507,2.079,6.138,.113,1.976,.203,cal)
 b(1.304,1.052,6.117,3.248,.131,.322,cal)
 d.verja(1.304,2.069,6.216,2.961,1.976,.183,0,metal)
 for(const y of [1.569,2.218,2.674])b(1.304,y,6.227,2.978,.041,.046,cal)
 // Alas y acceso de posición aproximada, sin letreros o nombres de uso.
 for(const [x,y,w,h] of [[-4.225,4.661,2.968,1.379],[-1.171,4.792,1.354,1.296],
  [4.152,4.774,2.123,1.402],[5.788,1.914,1.947,1.686]]){
  b(x,y,5.954,w+.159,h+.141,.129,hueso)
  b(x,y,6.037,w,h,.069,0x638184)
  b(x,y-h/2-.055,6.096,w+.344,.106,.275,cal)
  d.perfiles(x,y,6.092,w,h,.066,3,false,metal)
 }
 b(-4.547,1.631,5.952,4.561,2.64,.174,0xb2aba1)
 d.perfiles(-4.547,1.672,6.061,4.514,2.418,.148,8,true,metal)
 b(3.879,1.418,5.951,1.229,2.721,.163,0x674336)
 b(3.879,2.877,6.212,1.791,.142,.838,cal)
 b(3.88,-.226,6.543,1.956,.761,1.384,hueso)
 b(3.88,-.363,7.353,1.982,.708,.318,hueso)
 for(let i=0;i<3;i++)b(3.88,-.418-.153*i,7.703+.323*i,1.991,.51,.324,hueso)
 b(0,6.144,5.978,14.971,.189,.42,cal)
 // Cierre bajo el paño verde. La altura y el ritmo de la reja siguen
 // el desnivel. No se extrapola el color salmón al resto del cuerpo.
 const z=12.298
 for(const [x,w,entrada] of [[-6.68,1.209],[-4.207,3.714,true],[-1.016,2.531],[1.417,2.253],[3.393,1.567,true],[5.759,3.046]]){
  const nivel=(x>0&&x<5)?-.407:cotaRel(x,z)
  if(!entrada)b(x,nivel-.209,z,w,.997,.194,hueso)
  const h=entrada?2.012:1.728,y=nivel+2.099-h/2
  b(x,y-h/2,z,w,.092,.138,entrada?metal:cal)
  b(x,y+h/2,z,w,.108,.111,cal)
  b(x,y+h*.212,z,w,.044,.069,metal)
  if(d.detalle)d.verja(x,y,z,w,h,.149,0,cal)
  else for(let i=0;i<6;i++)b(x+w*(i-2.5)/6,y,z,.037,h,.047,cal)
  b(x-w*.5,nivel+.582,z,.126,3.097,.166,metal)
 }
 for(const x of [.334,2.553,4.212])b(x,.622,12.283,.169,2.311,.17,cal)
 b(7.277,cotaRel(7.277,z)+.582,z,.126,3.097,.166,metal)
 b(2.302,1.808,12.139,4.14,.135,.753,salmon)
 b(2.302,1.897,12.122,4.211,.047,.802,cal)
 d.adoquin(-4.251,10.106,3.841,7.742,0xcbb49a)
 d.adoquin(3.467,10.906,1.697,5.913,0xe3d2c0,undefined,true)
}
const casa59=destinoPlanta(casa,'villa-50-franja-59','Casa frente al balcón semicircular',
 'Carrera 50 · cerca del 96A-59',
 'https://cdn2.infocasas.com.uy/repo/img/6a67e8ec338fe_infocdn__psjxlzflgnm1hfacbcrxc9ysxcv4vhd3syfeluvtjpg.jpg',
 'Fragmento probable a través de la ventana del 74. Resto del alzado, retiro y accesos estimados.',
 posicion(4.383,18.865),posicion(1.464,6.154),[-3147.59,17.16,-1076.45])
const [x,z]=posicion(3.472,15.37)
export const villaFrente74=[{...casa59,
 perspectivas:[{vista:'franja-59',nombre:'Detalle probable del paño verde',
  ojo:[x,2.787,z],origen:[casa.x,casa.z],rumbo:atan2(1.308-3.472,15.37-6.216)-A,
  inclinacion:.067,campo:38.92,encuadre:.606},...casa59.perspectivas],
 dibujar(d){
  casa59.dibujar(d)
  d.orientar(casa.x,casa.z,A)
  fachada(d)
  d.orientar()
 }}]
