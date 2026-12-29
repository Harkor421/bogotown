// Riomar, calle 90. Ver norte/rioJardines.md para ubicación y límites.
import {cota} from './terreno.js'
const {sin,cos,atan2,PI}=Math
const cal=0xf5f2e9,yeso=0xeceae3,aluminio=0xc7c6bc,verde=0x4d702f,
 cristal=0x394f5a,hierro=0x352f2b,barro=0xa85032
function local(id,n,dir,p,alto,ancho,desde,mira,elevacion,fuente,alcance,dibujar){
 const [X,Z,A]=p
 const punto=(x,z)=>[X+x*cos(A)+z*sin(A),Z-x*sin(A)+z*cos(A)]
 const [x,z]=punto(...desde),[m,h]=punto(...mira)
 return {id:'riomar-'+id,n,dir,x,z,a:atan2(m-x,z-h),elevacion,radio:114,fuente,alcance,
  edificio:{x:X,z:Z,h:alto,ancho,encuadre:.56,nombre:n},
  ocultar:[[X,Z]],alturaJuego:alto,pisosJuego:1,
  dibujar(d){
   d.orientar(...p)
   const b=(x,y,z,w,h,l,c,a=0)=>d.caja(x,y,z,w,h,l,a,c)
   const nivel=(x,z)=>cota(...punto(x,z))-cota(X,Z)
   function ventana(x,y,z,w,h,num,marco,tono,r=0){
    const pieza=(u,v,t,a,bh,l,c)=>b(x+u*cos(r)+t*sin(r),y+v,z-u*sin(r)+t*cos(r),a,bh,l,c,r)
    pieza(0,0,0,w+.145,h+.144,.123,marco)
    pieza(0,0,.068,w,h,.085,tono)
    if(d.detalle){
     pieza(0,-h*.5-.04,.124,w+.225,.083,.255,marco)
     for(let i=1;i<num;i++)pieza(w*(i/num-.5),0,.131,.055,h,.051,marco)
    }
   }
   dibujar(d,{b,nivel,ventana})
   d.orientar()
  }}
}

function gardenias(d,{b,nivel,ventana}){
 // Muro largo blanco con un solo paño oscuro, antejardín de piedra a la
 // izquierda, porche con teja y celosía de madera. El local no tiene planta alta visible.
 b(0,1.564,-1.257,18.21,4.864,17.405,yeso)
 b(1.343,1.891,8.532,8.434,4.222,2.655,cal)
 b(1.281,4.018,8.516,8.875,.234,3.365,cal)
 b(1.324,4.188,8.811,8.882,.133,2.766,aluminio)
 b(1.311,4.129,10.17,8.89,.046,.174,0x797466)
 ventana(2.554,2.16,9.913,3.103,1.798,2,hierro,0x34434b)
 b(2.551,1.237,10.041,3.482,.119,.401,yeso)
 b(2.555,3.361,10.062,3.773,.13,.502,yeso)
 // Acceso bajo el alero. El retiro mantiene libre la puerta entre jardineras.
 b(-5.975,3.644,8.576,6.361,.22,3.078,0x6f4736)
 d.tejado(-5.974,3.732,8.454,6.766,.764,3.738,barro)
 for(const x of [-8.76,-6.104,-3.18]){
  b(x,2.023,9.861,.258,3.341,.259,0x603e2f)
  b(x,.874,9.861,.395,.539,.425,0x8d5f49)
 }
 ventana(-7.513,2.064,7.521,2.38,1.931,3,hierro,cristal)
 ventana(-4.524,1.943,7.52,2.336,2.503,2,hierro,0x463933)
 b(-4.535,1.938,7.677,.058,2.494,.067,aluminio)
 b(-5.973,.489,8.966,6.461,.417,3.187,0xc9b398)
 b(-5.433,.566,10.817,4.694,.153,.624,0xb4876c)
 b(7.335,3.832,8.754,3.82,.154,3.255,0x634132)
 ventana(7.323,2.181,7.523,2.86,2.48,3,hierro,cristal)
 for(let i=0;i<9;i++)b(5.676+i*.433,3.962,8.858,.121,.187,3.55,barro)
 for(const x of [5.838,8.978])b(x,2.227,10.074,.13,3.337,.141,0x664236)
 // Los laterales y el fondo se mantienen como estimaciones.
 for(const v of [-6.705,-2.435,2.284,5.575])for(const lado of [-1,1])
  ventana(lado*9.113,2.033,v,1.932,1.545,2,aluminio,cristal,lado*PI/2)
 for(const x of [-6.786,-2.369,2.524,6.478])ventana(x,1.873,-9.973,2.788,1.752,3,aluminio,cristal,PI)

 function arriate(x,z,w,alto,flor){
  const y=nivel(x,z)
  b(x,y+.027,z,w,.288,.966,0x97846b)
  b(x,y+.145,z,w-.093,.096,.781,0x4f3928)
  const n=Math.ceil(w*(d.detalle?4.45:1.54))
  for(let i=0;i<n;i++){
   const u=x+w*((i+.5)/n-.5),k=cos(i*2.2)
   const h=alto*(1+.176*k),m=z+.207*sin(i*1.219)
   d.esfera(u,y+h*.407+.152,m,w*.814/n,h*.555,.297,i%2?0x456332:verde)
   if(d.detalle&&flor&&i%3!==1){
    for(let j=0;j<3;j++)d.esfera(u+.131*sin(j*4),y+h*(.793+.109*cos(i*j))+.161,m+.187*cos(j*2),
     .079,.077,.065,j===0?0xe38594:0xb72f57)
   }
  }
 }
 arriate(1.265,10.65,8.203,.394,false)
 arriate(6.411,11.091,1.663,1.168,true)
 arriate(8.642,11.536,1.19,1.399,true)
 arriate(-7.751,11.561,2.517,.672,true)
 d.arbol(-8.39,12.664,6.52,'almendro')
 d.arbol(-2.064,10.989,5.913,'palma')
 d.adoquin(-3.963,12.413,9.612,3.724,0xcfba97)
 d.adoquin(4.807,12.958,7.874,2.454,0xad7159)
 if(!d.detalle)return
 for(let i=0;i<26;i++){
  const x=-8.961+i*.239
  d.viga(x,3.666,10.107,x,3.832,10.074,.066,barro)
 }
 for(let i=0;i<11;i++)b(-8.711+i*.527,3.391,9.849,.047,.289,.166,hierro)
 // Enredadera con ramas que no se superponen al cristal.
 for(let i=0;i<15;i++){
  const y=.69+i*.233,x=5.546+.144*cos(i*.956),u=5.546+.144*cos((i+1)*.956)
  d.viga(x,y,10.03,u,y+.233,10.03,.031,0x694f35)
  for(let j=0;j<3;j++){
   const s=.27*sin(j*2.76+i)
   d.esfera(x+s,y+.097*j,10.085,.138,.112,.124,j===1&&i%2?0xc74671:j===0?verde:0x546f3a)
  }
 }
}
export const rioJardines=[
 local('gardenias','Gardenias Boutique Floral','Calle 90 #53-34',[-2142.6,-1236.6,atan2(-16.2,-11.6)],4.257,18.3,
  [-.81,21.881],[.23,9.294],-.024,'https://www.waze.com/es/live-map/directions/gardenias-boutique-floral-calle-90-53-34-barranquilla?to=place.w.186908782.1868956749.17619850',
  'Muro, abertura y vegetación según dos vistas pequeñas · laterales y cubierta aproximados',gardenias)
]
