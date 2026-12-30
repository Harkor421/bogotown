// Sant Gervasi, carrera 52. Planta © colaboradores de OpenStreetMap.
// Ocho niveles y programa documentados. Alzado provisional, sin foto.
// Fuentes y alcance de las dimensiones en norte/rioSantGervasi.md.
const {PI,atan2}=Math
const X=-2587.1,Z=-1126.4,H=27.50
const cal=0xe6e4dc,piedra=0xbeb8aa,aluminio=0x646b6a,vidrio=0x5c737e

// Dos vasos independientes como indica el programa. Las medidas y
// posición en la cubierta son una hipótesis, no un plano de obra.
function vaso(d,x,z,w,l){
 const c=(u,h,v,b,f,t)=>d.caja(u,H+h,v,b,.12,f,0,t)
 c(x,.085,z,w+.42,l+.42,0xe1d3bb)
 c(x,.112,z,w,l,0x4eb2b9)
 d.losa(x,H+.178,z,w,l,(g,W,L)=>{
  const agua=g.createLinearGradient(0,0,W,L)
  agua.addColorStop(0,'#78cfc6')
  agua.addColorStop(.55,'#3ba7b8')
  agua.addColorStop(1,'#79c6c6')
  g.fillStyle=agua;g.fillRect(0,0,W,L)
  g.fillStyle='rgba(238,255,255,.16)'
  for(let j=0;j<L;j+=L/Math.round(l*4))g.fillRect(0,j,W,1.3)
  for(let i=0;i<W;i+=W/Math.round(w*4))g.fillRect(i,0,1.7,L)
 },true)
 for(const i of [-1,1]){
  c(x+i*(w/2+.1),.148,z,.2,l,0xf1e7d6)
  c(x,.148,z+i*(l/2+.1),w+.4,.2,0xf1e7d6)
 }
}

function dibujar(d){
 d.orientar(X,Z,PI)
 const c=(x,h,z,w,b,l,t)=>d.caja(x,h,z,w,b,l,0,t)
 // La planta rectangular se orienta con el frente corto hacia la 52.
 // El centro de la huella es la referencia vertical de toda la torre.
 c(0,-.449,0,14.39,1.38,25.68,piedra)
 c(0,2.85,-.98,14.1,5.24,23.44,piedra)
 c(0,5.48,0,14.4,.36,25.68,cal)
 c(0,16.53,0,13.9,21.94,24.98,cal)
 for(const s of [-1,1]){
  c(6.77*s,2.79,11.72,.55,5.25,2.22,cal)
  c(6.78*s,.48,11.74,.617,.54,2.214,piedra)
  c(1.54*s-4.52,1.5,11.98,.34,2.61,1.56,piedra)
 }
 // Vestíbulo de doble altura y vano de estacionamiento independientes.
 c(1.41,2.78,10.789,9.72,5.08,.13,vidrio)
 c(1.41,2.94,10.89,9.74,.12,.151,aluminio)
 c(-4.52,1.51,10.822,3.3,2.52,.12,0x414b4d)
 c(-4.52,4.043,11.69,3.66,2.55,1.87,piedra)
 if(d.detalle){
  for(let i=-4;i<=4;i++)c(1.41+i*1.206,2.78,10.90,.066,5.13,.143,aluminio)
  for(const j of [-1,1]){
   c(1.41+j*.117,1.46,11.016,.036,.86,.054,cal)
   c(1.41+j*3.08,3.681,10.881,2.295,1.22,.037,0x637f8a)
  }
  for(let j=0;j<20;j++)c(-4.52,.307+j*.122,10.91,3.27,.088,.07,aluminio)
  for(let j=0;j<3;j++)c(1.41,-.297-j*.051,13.02+j*.363,3.23,1.04-j*.102,.37,piedra)
  // Descenso de 62 cm hasta el pavimento frente al estacionamiento.
  for(let j=0;j<16;j++)d.adoquin(-4.52,13.055+j*.44,3.64,.447,0xb4b1a9,.214-.039*j)
  d.adoquin(-4.52,20.48,3.64,1.18,0xb4b1a9)
  for(let j=0;j<4;j++){
   d.adoquin(1.41,15.04+j*2.091,2.72,2.048,0xd6cfc1)
  }
 }
 // Los paños sobrios y sin rótulos son de sustitución. Se agrupan en
 // moldes compartidos para no multiplicar las llamadas de dibujo.
 function pano(x,y,z,a,w){
  d.planta('riomar-sant-gervasi-pano',x,y,z,a,w,b=>{
   b(0,0,0,1,1.865,.079,aluminio)
   b(0,0,.046,.947,1.748,.052,vidrio)
   if(!d.detalle)return
   b(.231,0,.082,.445,1.7,.019,0x69838d)
   b(0,0,.104,.019,1.736,.048,aluminio)
   b(0,.52,.112,.95,.047,.053,aluminio)
   b(0,-.953,.064,1.052,.097,.216,piedra)
  })
 }
 for(let j=0;j<7;j++){
  const y=5.66+3.12*j
  c(0,y+2.972,0,14.39,.296,25.67,j===6?piedra:cal)
  for(const s of [-1,1]){
   for(const i of [-1,0,1])pano(i*4.149,y+1.649,s*12.49,s===1?0:PI,i?3.02:2.46)
   for(const v of [-9.66,-5.25,-1.81,3.16,8.845])pano(s*6.95,y+1.63,v,s*PI/2,v===-1.81?1.328:2.32)
  }
 }
 // El peto protege los cuatro bordes, sin elevar un piso ficticio.
 for(const s of [-1,1]){
  c(s*7.08,H+.517,0,.202,1.039,25.66,cal)
  c(0,H+.517,s*12.716,13.96,1.039,.209,cal)
 }
 vaso(d,-2.22,5.77,5.78,9.71)
 vaso(d,3.902,7.92,3.37,4.23)
 d.orientar()
}

export const rioSantGervasi=[{
 id:'riomar-sant-gervasi',n:'Edificio Sant Gervasi',dir:'Carrera 52 #92-43 · Altos de Riomar',
 x:-2585.33,z:-1151.72,a:atan2(X+2585.33,-1151.72-Z),radio:145,elevacion:-.46,
 edificio:{x:X,z:Z,h:H,ancho:14.4,encuadre:.537,nombre:'Sant Gervasi'},
 alturaJuego:H,pisosJuego:8,ocultar:[[X,Z]],dibujar,
 fuente:'https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2023/05/res-0485-2022.pdf#page=2',
 alcance:'Ocho pisos, vestíbulo de doble altura y dos piscinas documentados. Fachada y distribución estimadas, pendientes de foto.',
 perspectivas:[{vista:'cubierta',nombre:'Cubierta estimada',origen:[X,Z],
  ojo:[-2566.4,48,-1151.2],rumbo:atan2(X+2566.4,-1151.2-Z+5.7),inclinacion:.627,campo:52}]
}]
