// Patio de La Castellana, Carrera 52 #98-105. Mismo eje y cota
// que el vaso 1244655635 en buenaPatios.js. Véase buenaPabellon.md.
const {sin,cos,atan2,hypot,ceil}=Math
const origen=[-3184,-1328,-.412],agua=.156
const marfil=0xfff3df,cal=0xe7dac0,maiz=0xf2d79a,banda=0x263c67,vidrio=0x365061
function punto(u,v){
 const [x,z,a]=origen
 return [x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
}
function balaustre(d,x,y,z){
 if(!d.detalle){d.tronco(x,y+.425,z,.068,.066,.797,cal);return}
 d.tronco(x,y+.381,z,.047,.047,.626,cal)
 d.tronco(x,y+.281,z,.091,.056,.249,marfil)
 d.esfera(x,y+.621,z,.086,.097,.086,cal)
 d.tronco(x,y+.731,z,.083,.062,.091,marfil)
}
function peto(d,x,z,X,Z,y){
 const a=atan2(z-Z,X-x),l=hypot(X-x,Z-z),n=ceil(l/.323)
 d.caja((x+X)/2,y+.073,(z+Z)/2,l+.034,.158,.176,a,cal)
 d.caja((x+X)/2,y+.816,(z+Z)/2,l+.052,.116,.209,a,marfil)
 for(let i=0;i<n;i++)balaustre(d,x+i*(X-x)/n,y,z+i*(Z-z)/n)
}
function pabellon(d){
 d.orientar(...origen)
 const b=(x,y,z,w,h,f,c,a=0)=>d.caja(x,y,z,w,h,f,a,c)
 // Las cuatro esquinas corresponden a la huella 683448794. La
 // ventana del extremo y la franja azul se ven desde el agua.
 const x=-.803,z=-11.695,F=-7.16,R=-16.23
 b(x,.452,z,15.9,2.27,9.07,0xd7caab)
 b(x,3.431,z,15.91,3.746,9.07,maiz)
 b(x,5.353,z,16.44,.276,9.56,marfil)
 d.tejado(x,5.486,z,16.609,1.345,9.684,0xb65b3a)
 b(x,4.829,F+.027,15.91,.255,.09,banda)
 b(x,4.668,F+.048,15.913,.067,.082,cal)
 for(const s of [-1,1]){
  b(x+s*7.944,4.83,z,.074,.244,9.107,banda)
  b(x+s*7.979,1.328,z,.086,.283,9.077,cal)
 }
 function ventana(u,y,v,w,h,a){
  const pa=(xx,Y,zz,W,H,D,c)=>b(u+cos(a)*xx+sin(a)*zz,y+Y,v-sin(a)*xx+cos(a)*zz,W,H,D,c,a)
  pa(0,0,.032,w+.249,h+.212,.148,marfil)
  pa(0,0,.118,w,h,.059,vidrio)
  pa(0,-h/2-.084,.151,w+.451,.113,.352,cal)
  if(!d.detalle)return
  for(let j=-2;j<=2;j++)pa(j*w/6,0,.162,.048,h,.056,marfil)
  for(let k=-1;k<=1;k++)pa(0,h*k/4,.168,w,.042,.048,cal)
 }
 for(const u of [-6.051,4.511])ventana(u,3.111,F,3.16,2.076,0)
 for(const u of [-2.309,.828]){
  d.ventanaArco(u,2.987,F+.034,2.936,2.934,.15,cal)
  d.ventanaArco(u,2.964,F+.125,2.556,2.576,.077,vidrio)
  b(u,2.837,F+.181,.075,2.37,.08,marfil)
  b(u,3.616,F+.18,2.529,.076,.089,marfil)
  if(d.detalle)for(const s of [-1,1])b(u+.116*s,2.471,F+.243,.034,.382,.061,0xbaa671)
 }
 // Costados y parte posterior estimados sobre los mismos ejes.
 for(const s of [-1,1]){
  for(const v of [-9.65,-13.83])ventana(x+s*7.956,3.064,v,2.384,1.862,s*Math.PI/2)
  for(const u of [x+s*2.02,x+s*5.6])ventana(u,3.124,R,2.55,1.686,Math.PI)
 }
 // Plataforma comunicada con la curva de mosaico azul. La diferencia
 // de cota se salva con nueve contrahuellas fuera del agua.
 const H=agua+1.474
 b(1.941,.642,-5.669,9.979,1.894,3.028,maiz)
 b(1.941,H-.055,-5.671,10.011,.11,3.052,marfil)
 peto(d,-2.93,-4.217,1.582,-4.217,H)
 peto(d,-2.93,-6.907,-2.93,-4.217,H)
 peto(d,4.141,-4.217,6.795,-4.217,H)
 peto(d,6.795,-4.217,6.795,-5.071,H)
 for(let j=0;j<9;j++){
  const h=agua+1.474*(j+1)/9
  b(9.157-.259*j,h-.496,-6.012,.268,.992,1.823,0xd9c7aa)
  if(d.detalle)b(9.288-.259*j,h-.031,-6.012,.057,.079,1.847,marfil)
 }
 for(const v of [-5.124,-6.907]){
  b(6.928,H+.402,v,.163,.804,.173,cal)
  b(9.271,agua+.431,v,.156,.862,.156,cal)
  d.viga(9.271,agua+.847,v,6.928,H+.793,v,.078,marfil)
 }
 // Perfil abombado que cierra la terraza sobre el vaso. Las teselas
 // quedan separadas por hiladas y filetes en las uniones de los tramos.
 const curva=i=>[1.582+i*.22,-2.88+.641*cos((i-3)*.216)]
 for(let j=0;j<12;j++){
  const [u,v]=curva(j),[U,V]=curva(j+1),l=hypot(U-u,V-v)
  const a=atan2(v-V,U-u),h=(u+U)/2,k=(v+V)/2
  b(h,.688,(k-4.158)/2,.222,1.768,k+4.254,0x8099bc)
  b(h,H-.133,(k-4.158)/2,.228,.267,k+4.281,marfil)
  const az=(x,y,z,w,t,c)=>b(h+x*cos(a)+z*sin(a),y,k-x*sin(a)+z*cos(a),w,t,.029,c,a)
  az(0,.907,.112,l+.051,1.52,j%2?0x758eba:0x8098bf)
  az(0,H+.03,.118,l+.054,.096,cal)
  if(d.detalle){
   for(let i=0;i<4;i++)az((i-1.5)*l/4,.883,.133,.009,1.456,i%2?0xc0c5d1:0x9db0cf)
   for(let i=1;i<23;i++)az(0,agua+i*.063,.132,l+.045,.008,i%3?0xc4cfdb:0x9dafc9)
  }
  if(j%2===0)balaustre(d,u,H,v)
  b(h,H+.815,k,l+.06,.131,.209,marfil,a)
  b(h,H+.089,k,l+.042,.145,.192,cal,a)
 }
 for(const j of [0,12]){
  const [u,v]=curva(j)
  peto(d,u,v,u,-4.142,H)
  const s=j?1:-1,dz=v+4.159
  b(u+s*.014,H/2,(v-4.158)/2,.039,H,dz,0x7b96ba)
  if(d.detalle){
   for(let i=1;i<23;i++)b(u+s*.044,agua+i*.063,(v-4.158)/2,.014,.008,dz,0xc4cfdb)
   for(let i=0;i<dz/.064;i++)b(u+s*.045,.889,v-i*.064,.014,1.464,.008,0xbcc6d3)
  }
 }
 d.arbol(-4.413,-5.776,5.333)
 d.arbol(-9.086,-8.818,4.73,'palma')
 for(const u of [-8.03,2.77]){
  b(u,3.461,F+.131,.124,.165,.306,0x363337)
  d.tronco(u,3.337,F+.274,.131,.129,.251,0xf9e5b5)
  d.tronco(u,3.519,F+.274,.188,.038,.147,0x3d3935)
 }
 d.orientar()
}

const [x,z]=punto(-7.48,4.48),[X,Z]=punto(-1.661,-7.191)
const obstaculo=(u,v,U,V)=>[...punto(u,v),...punto(U,v),...punto(U,V),...punto(u,V)]
export const buenaPabellon=[{
 id:'buena-castellana-anexo',n:'La Castellana · Pabellón',dir:'Carrera 52 #98-105 · Piscina',
 fuente:'https://img.fazwaz.com/eyJidWNrZXQiOiJwcmQtbGlmdWxsY29ubmVjdC1iYWNrZW5kLWIyYi1pbWFnZXMiLCJrZXkiOiJpbmdlc3RlclwvMGI3MmEzODktY2QxMi00MmVkLWIxMmQtZGY5M2YxZmYxNWRkXC8yZjc1MzJlYTQ3MDI0NWNiYTM0NjAzN2IyN2NmYTU0ZjMyNDY2MzViMTliYjkwMzYyMGM2NjIyZWZmOGEyYjZmLmpwZWciLCJlZGl0cyI6eyJyb3RhdGUiOm51bGx9fQ==',
 alcance:'Costado de la piscina · resto del pabellón estimado',
 x,z,a:atan2(X-x,z-Z),elevacion:-.152,radio:102,pisosJuego:1,alturaJuego:6.831,
 ocultar:[[-3180,-1339.1]],dibujar:pabellon,
 solidos:[obstaculo(-3.047,-7.165,6.911,-4.139),obstaculo(6.91,-6.932,9.28,-5.107),
  [...punto(1.576,-4.16),...punto(1.576,-2.259),...punto(2.452,-2.103),
   ...punto(4.253,-3.021),...punto(4.253,-4.16)]],alto:2.73
}]
