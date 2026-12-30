// La losa de la calle 96A y el costado de The Point.
// Ver villaTerraza96.md. Las dos edificaciones se mantienen independientes.
const {cos,sin,atan2}=Math
const A=atan2(19.7,10.5),X=-3079.4,Z=-1089.2
const punto=(u,v)=>[X+u*cos(A)+v*sin(A),Z-u*sin(A)+v*cos(A)]
const [x,z]=punto(.711,20.94)
const ladrillo=0xb57451,cal=0xe4dacc,beige=0xc9b8a5,gris=0x746c69
function terraza(d){
 d.orientar(X,Z,A)
 const b=(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
 // Los antepechos continúan los dos costados de la placa.
 b(.045,1.449,-.769,7.235,4.142,20.731,0xe3d6c5)
 b(.045,3.493,-.043,7.243,.174,22.235,0xcabca4)
 b(.045,3.591,-.043,6.916,.05,21.912,0xe1d2c0)
 for(const s of [-1,1]){
  b(.045+3.53*s,3.958,-.04,.166,.836,22.254,cal)
  b(.045+3.53*s,4.391,-.04,.193,.067,22.282,beige)
  b(.045,3.956,-.04+s*11.019,7.203,.843,.171,cal)
  b(.045,4.395,-.04+s*11.019,7.239,.069,.205,beige)
  b(.045+3.47*s,1.537,10.269,.298,3.811,1.471,s>0?ladrillo:cal)
 }
 b(3.5,1.762,8.93,.304,4.786,4.44,ladrillo)
 b(.04,1.386,9.649,6.823,3.967,.19,0x2f3433)
 b(.04,3.242,10.299,6.941,.405,1.518,0xad9f8f)
 b(.04,.017,10.5,6.974,.171,2.37,0xb4b0a8)
 for(const u of [-3.213,.114,3.221])b(u,1.682,10.842,.164,3.536,.239,gris)
 if(!d.detalle){d.orientar();return}
 for(let j=0;j<19;j++)b(.03,.19+j*.139,10.79,6.319,.121,.064,j%3?0x555755:0x605e57)
 for(let j=0;j<17;j++)b(-2.91+j*.367,2.916,10.771,.023,.387,.052,0x7d7e79)
 // Se ven el piso claro de la placa y pequeños desagües en el perímetro.
 for(let i=0;i<5;i++)b(-2.337+i*1.186,3.621,0,.017,.009,21.674,0xcdbda6)
 for(let j=0;j<18;j++)b(.052,3.62,-10.16+1.198*j,6.807,.008,.018,0xc9b7a3)
 for(const u of [-3.135,3.166])for(const v of [-10.445,9.85]){
  b(u,3.624,v,.227,.021,.218,gris)
  for(let j=-2;j<=2;j++)b(u+.041*j,3.641,v,.019,.016,.207,0xb4a696)
 }
 for(let j=0;j<9;j++)b(3.248,3.793,-9.88+2.465*j,.176,.363,.158,0xede7d9)
 d.orientar()
 // La pendiente de la vía difiere de la cota de la cubierta.
 for(let j=0;j<7;j++){
  d.orientar(...punto(0,11.665+j*1.019),A)
  b(0,-.074,0,6.133,.228,1.018,j%2?0xbab4a8:0xb5afa7)
 }
 d.orientar()
}
const [tx,tz]=punto(-8.032,23.478),[mx,mz]=punto(0,2.725)
export const villaTerraza96=[{
 id:'villa-96a-terraza',n:'Terraza junto a The Point',dir:'Calle 96A · entre el 50-27 y el 50-59',
 x,z,a:-A,elevacion:-.076,radio:131,pisosJuego:1,alturaJuego:4.43,ocultar:[[X,Z]],
 fuente:'https://martinezangulo.com/proyectos/edificio-the-point/',
 alcance:'Cubierta plana clara con antepecho y un vano bajo la placa en la foto aérea de The Point. La altura, el cierre del vano y los paños ocultos son aproximados. Vínculo con la torre sin comprobar.',
 perspectivas:[
  {vista:'terraza',nombre:'Losa y antepecho',origen:[X,Z],ojo:[tx,20.567,tz],rumbo:atan2(mx-tx,tz-mz),inclinacion:.652,campo:54}
 ],dibujar:terraza
}]
export const vueloPoint={vista:'vuelo',nombre:'Terraza sobre la calle 96A',origen:[-3071,-1103.2],
 ojo:[-3063.455,45.673,-1027.563],rumbo:-.13398,inclinacion:.325,campo:44.1,encuadre:.218}
