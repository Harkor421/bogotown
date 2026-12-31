// Calle 94, entre las carreras 59B y 64. Sin foto de fachada.
// Planta de OpenStreetMap. Indicios y límites en norte/rioLafayette.md.
import {destinoPlanta} from './plantasNorte.js'
const {sin,cos,hypot,atan2}=Math
const ficha={
 x:-2134.1,z:-1894.2,t:0xe1d6c4,h:9.36,filas:3,frentePropio:19,medianeras:[0,3,4,5,6,9,12,13,14,16],ancho:hypot(39.7,37.7),
 p:[[26.1,-12.4],[13.7,-25.3],[6,-18],[9.5,-14.4],[12.1,-16.8],[13.9,-14.9],
    [10,-11.2],[5.7,-13.5],[.3,-3],[2.8,-.1],[-.2,2.8],[-2.3,.6],[-4.2,2.4],
    [-7.4,-1],[-9.9,1.4],[-6.7,4.8],[-8.4,6.4],[-10.6,4.6],[-20.7,18],[-13.6,25.3]]
}
const a=atan2(37.7,39.7),c=cos(a),s=sin(a),u=6.25*c-6.45*s,v=6.25*s+6.45*c
const punto=(x,z)=>[ficha.x+(x+u)*c+(z+v)*s,ficha.z-(x+u)*s+(z+v)*c]
const fuente='https://ayuda.puntoscolombia.com/hubfs/puntos-pay/Convenios-Activos-Facturas-por-Convenio-Puntos-Pay.pdf#page=246'
const [arribaX,arribaZ]=punto(-26,36)
const casa=destinoPlanta(ficha,'riomar-lafayette','Edificio Lafayette','Calle 94 #59B-31 · Altos de Riomar',
 fuente,'Ubicación por la placa y el marcador. Un anuncio cita el tercer piso. Sin foto, se estiman los huecos, los ingresos y la altura total.',
 punto(-8.34,11.48),punto(-.15,0),[arribaX,34.28,arribaZ])
// El centro cae en una hendidura del fondo. El punto de sustitución se
// desplaza hacia el interior del frente sin mover la extrusión.
casa.ocultar=[punto(0,-4.2)]
const dibujaPlanta=casa.dibujar
casa.dibujar=d=>{
 dibujaPlanta(d)
 d.orientar(ficha.x,ficha.z,a)
 const b=(x,y,z,w,h,f,t)=>d.caja(x+u,y,z+v,w,h,f,0,t)
 const blanco=0xf1eee3,arena=0xc3b09a,aluminio=0xc1c2b9,gris=0x45565b,vidrio=0x536e75
 b(0,9.37,.046,ficha.ancho+.036,.219,.278,blanco)
 b(0,-.36,.013,ficha.ancho,1.517,.121,arena)
 // Los siete tramos sirven para ajustar el ritmo al frente largo.
 // No se asignan puertas, límites de vivienda ni números individuales.
 const ancho=ficha.ancho/7
 for(let i=-3;i<=3;i++){
  const x=ancho*i
  if(i!==3)b(x+ancho*.5,4.354,.049,.311,9.935,.181,arena)
  for(let j=0;j<3;j++){
   const h=3.12*j
   if(!i&&!j)continue
   const lado=i<0?-1:1
   for(const [k,w,alto] of [[1.38,2.985,1.757],[-1.935,1.372,1.423]]){
    const m=x+k*lado,y=h+2.459-alto*.5
    b(m,y,.045,w+.176,alto+.182,.118,arena)
    b(m,y,.128,w,alto,.131,(j+i)%3?vidrio:gris)
    b(m,y-alto*.5,.182,w+.269,.104,.306,blanco)
    if(d.detalle)d.perfiles(m+u,y,v+.205,w,alto,.047,w>2?3:2,w>2,aluminio)
   }
   if(j>0)b(x,h+.053,.057,ancho-.053,.148,.167,blanco)
  }
 }
 // La pared corta hacia la 64 queda ciega junto a la planta 674393510.
 // Las bandas y los vanos se detienen antes de los bordes de los patios.
 for(const i of ficha.medianeras){
  const [x,z]=ficha.p[i],[p,r]=ficha.p[i+1]
  const cx=(x+p)/2,cz=(z+r)/2,w=hypot(p-x,r-z),borde=atan2(z-r,p-x)-a
  const l=c*cx-s*cz-u,m=s*cx+c*cz-v
  const pano=(dx,y,dz,an,al,f,t)=>{
   const x=l+dx*cos(borde)+dz*sin(borde),z=m-dx*sin(borde)+dz*cos(borde)
   d.caja(x+u,y,z+v,an,al,f,borde,t)
  }
  pano(0,9.373,0,w+.023,.161,.137,blanco)
  if(i===0)for(const k of [-6.355,6.507]){
   for(let j=0;j<3;j++){
    pano(k,1.736+3.12*j,.039,1.571,1.469,.114,gris)
    if(d.detalle)pano(k,1.02+3.12*j,.097,1.732,.092,.148,blanco)
   }
  }
  if(i===9||i===13)for(let j=0;j<3;j++){
   pano(0,2+3.12*j,.059,1.467,.876,.137,vidrio)
   if(d.detalle)pano(0,2+3.12*j,.133,.053,.914,.053,aluminio)
  }
 }
 // Acceso a la calle en el eje del cuerpo central. Su posición es provisional.
 b(0,1.227,.115,2.741,2.462,.201,gris)
 b(0,2.543,.825,4.79,.236,1.783,blanco)
 for(const k of [-1,1]){
  b(k*1.705,1.088,.159,.529,2.849,.376,arena)
  b(k*2.882,1.54,.085,1.014,1.639,.133,vidrio)
  b(k*2.881,.708,.105,1.246,.086,.274,blanco)
  if(d.detalle){
   b(k*1.244,1.177,.224,.084,2.492,.071,aluminio)
   b(k*.123,1.213,.288,.046,.671,.071,aluminio)
  }
 }
 b(0,1.186,.234,.058,2.465,.063,aluminio)
 b(0,.018,1.422,3.391,.147,2.905,arena)
 d.orientar()
}
export const rioLafayette=[casa]
