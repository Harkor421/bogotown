// Piscinas de Buenavista. Datos de suelos.bin en decímetros del juego.
// © colaboradores de OpenStreetMap, ODbL. Ver norte/buenaPatios.md.
// Se omite el último vértice repetido de cada contorno.
const vasos=new Map([
 [1244655626,[-33915,-13399,-33914,-13383,-33902,-13365,-33886,-13363,-33862,-13371,-33846,-13378,-33832,-13373,-33824,-13390,-33811,-13404,-33804,-13412,-33804,-13434,-33817,-13442,-33838,-13442,-33862,-13443,-33889,-13437,-33910,-13423]],
 [1244655627,[-33768,-13387,-33775,-13393,-33784,-13396,-33794,-13396,-33803,-13393,-33810,-13387,-33815,-13380,-33817,-13371,-33816,-13362,-33813,-13354,-33807,-13348,-33799,-13343,-33790,-13341,-33782,-13342,-33773,-13346,-33767,-13352,-33763,-13361,-33761,-13370,-33763,-13379]],
 [1244655635,[-31889,-13285,-31878,-13264,-31849,-13248,-31809,-13244,-31795,-13259,-31806,-13277,-31819,-13293,-31813,-13307,-31837,-13316,-31853,-13307,-31860,-13303,-31870,-13306]],
 [1275818921,[-25154,-22070,-25086,-21988,-24960,-22099,-25042,-22178]]
])
const {sin,cos,atan2,hypot,PI,min,max,ceil}=Math
const piedra=0xd4bf9e,marfil=0xf2e6cd,perfil=0xb6c8cd,gris=0x556262,
      metal=0xd0d9df,sombra=0x685843
const punto=([x,z,a],u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
function planta([x,z,a],id){
 const p=vasos.get(id),contorno=[]
 for(let j=0;j<p.length;j+=2){
  const u=p[j]*.1-x,v=p[j+1]*.1-z
  contorno.push([u*cos(a)-v*sin(a),v*cos(a)+u*sin(a)])
 }
 return contorno
}
function trazado(g,p){
 g.beginPath()
 for(let j=0;j<p.length;j++)g[j?'lineTo':'moveTo'](...p[j])
 g.closePath()
}
function cuadricula(g,b,f,h,t){
 g.beginPath()
 for(let x=0;x<2*b;x+=h){g.moveTo(x-b,-f);g.lineTo(x-b,f)}
 for(let z=0;z<2*f;z+=h){g.moveTo(-b,z-f);g.lineTo(b,z-f)}
 g.lineWidth=.011;g.strokeStyle=t;g.stroke()
}
// La refracción se aproxima en el lienzo de la losa. Las juntas y los
// reflejos tienen el mismo tamaño en los cuatro vasos, en metros.
function refraccion(g,b,f){
 const ola=(u,v)=>[u+.153*sin(2.6*v+1.57*u)+.031*sin(7.7*v-2.72*u),
  v+.097*cos(2.85*u-1.38*v)+.033*sin(4.7*v+6.13*u)]
 g.save()
 g.globalCompositeOperation='screen'
 g.beginPath()
 for(let z=-f-.5;z<f+.8;z+=.358){
  for(let x=-b-.41;x<b+.7;x+=.079){
   const p=ola(x,z+.078*cos(x*3.58+z*9.15))
   if(x< -b-.4)g.moveTo(...p)
   else g.lineTo(...p)
  }
 }
 for(let x=-b-.4;x<b+.7;x+=.613){
  for(let z=-f-.38;z<f+.53;z+=.072){
   const p=ola(x+.099*sin(z*4.16+x*6.11),z)
   if(z< -f-.37)g.moveTo(...p)
   else g.lineTo(...p)
  }
 }
 g.lineJoin='round'
 g.strokeStyle='rgba(157,243,230,.11)';g.lineWidth=.067;g.stroke()
 g.strokeStyle='rgba(236,255,244,.24)';g.lineWidth=.018;g.stroke()
 g.restore()
}
function textura(g,W,H,s,formas){
 const [,,,ancho,fondo,z0]=s,b=ancho/2,f=fondo/2+Math.abs(z0)
 g.save()
 g.scale(W/ancho,H/fondo);g.translate(b,fondo*.5-z0)
 let semilla=307
 function azar(){semilla=Math.imul(semilla,1664525)+1013904223|0;return (semilla>>>0)/4294967296}
 // Baldosas de piedra y grano fino a lo largo de las juntas.
 g.fillStyle='#ad9b84';g.fillRect(-b,-f,b*2,f*2)
 const paleta=['#d6c29e','#d1bb99','#d3bea4','#decaab','#d2bca0','#dac39f']
 for(let i=-b;i<b;i+=.504)for(let j=-f;j<f;j+=.504){
  g.fillStyle=paleta[Math.floor(azar()*6)]
  g.fillRect(i,j,.493,.493)
 }
 for(let i=0;i<6700;i++){
  g.fillStyle=i%2?'rgba(78,63,51,.13)':'rgba(244,235,220,.3)'
  g.fillRect(b*(2*azar()-1),f*(2*azar()-1),.012+.023*azar(),.014)
 }
 for(const [j,p] of formas.entries()){
  g.save()
  trazado(g,p);g.clip()
  const col=g.createLinearGradient(-b,-f,b,f)
  col.addColorStop(0,'#50b1b9');col.addColorStop(.35,'#278898')
  col.addColorStop(.74,j?'#74c9c9':'#349aaf');col.addColorStop(1,'#5cc5c7')
  g.fillStyle=col;g.fillRect(-b,-f,b*2,f*2)
  cuadricula(g,b,f,.143,'rgba(202,230,217,.18)')
  refraccion(g,b,f)
  for(let i=0;i<1250;i++){
   const x=(2*azar()-1)*b,z=(2*azar()-1)*f
   g.fillStyle=i%2?'rgba(218,255,243,.31)':'rgba(36,81,109,.17)'
   g.fillRect(x,z,.027+azar()*.17,.012+azar()*.017)
  }
  trazado(g,p);g.lineJoin='round'
  g.lineWidth=.576;g.strokeStyle='#174f612d';g.stroke()
  g.lineWidth=.308;g.strokeStyle='#14496399';g.stroke()
  g.lineWidth=.195;g.strokeStyle='#235273';g.stroke()
  g.restore()
 }
 g.restore()
}
// A distancia se mantiene la silueta con franjas cortas. Los puntos de
// corte se emparejan también en las partes cóncavas del vaso mayor.
function superficie(d,p,tono,u){
 let bajo=Infinity,alto=-Infinity
 for(const [,z] of p){bajo=min(bajo,z);alto=max(alto,z)}
 const n=ceil((alto-bajo)/.193),paso=(alto-bajo)/n
 for(let i=0;i<n;i++){
  const z=bajo+paso*(i+.5),cortes=[]
  for(let j=0;j<p.length;j++){
   const [x,v]=p[j],[X,V]=p[(j+1)%p.length]
   if((v>z)!==(V>z))cortes.push(x+(X-x)*(z-v)/(V-v))
  }
  cortes.sort((a,b)=>a-b)
  for(let j=0;j<cortes.length;j+=2){
   const w=cortes[j+1]-cortes[j]
   d.caja(cortes[j]+w/2,u-.051,z,w,.102,paso,0,tono)
  }
 }
}
// La albardilla se divide por la longitud real de cada lado. Se conserva
// el mismo vértice al cerrar el borde decorativo que en el plano del agua.
function borde(d,p,h){
 for(let j=0;j<p.length;j++){
  const [x,z]=p[j],[X,Z]=p[(j+1)%p.length],a=atan2(z-Z,X-x),l=hypot(X-x,Z-z)
  const s=sin(a),c=cos(a)
  const caja=(u,y,v,w,b,f,t)=>d.caja(x+u*c+v*s,h+y,z-u*s+v*c,w,b,f,a,t)
  caja(l*.5,.013,.101,l+.099,.086,.277,piedra)
  if(!d.detalle)continue
  caja(l*.5,.027,-.036,l+.035,.093,.041,0x41616c)
  const n=ceil(l/.56)
  for(let k=0;k<n;k++)caja((k+.5)*l/n,.062,.103,l/n-.012,.055,.274,k%3?marfil:0xe2d5bc)
 }
}
function escalera(d,p,i,h){
 const [x,z]=p[i],[X,Z]=p[(i+1)%p.length],a=atan2(z-Z,X-x),s=sin(a),c=cos(a)
 const pos=(u,v,y)=>[(x+X)/2+u*c+v*s,h+y,(z+Z)/2-u*s+v*c]
 for(const u of [-.324,.324]){
  for(const v of [-.228,.518])d.viga(...pos(u,v,.01),...pos(u,v,.555),.038,perfil)
  d.tronco(...pos(u,.518,.055),.077,.077,.103,gris)
  const t=d.detalle?12:4
  const p=j=>pos(u,.145+.373*cos(PI*j/t),.553+.324*sin(PI*j/t))
  for(let j=0;j<t;j++)d.viga(...p(j),...p(j+1),.036,metal)
 }
 d.caja(...pos(0,-.225,.115),.658,.062,.173,a,perfil)
 if(d.detalle)for(let j=-1;j<=1;j++)d.caja(...pos(0,-.226+j*.05,.148),.599,.011,.017,a,gris)
}
function baranda(d,x,z,X,Z,h){
 const a=atan2(z-Z,X-x),l=hypot(X-x,Z-z),n=ceil(l/1.625)
 const pos=(i,y)=>[x+(X-x)*i/n,h+y,z+(Z-z)*i/n]
 for(let i=0;i<=n;i++){
  d.caja(...pos(i,.54),.053,1.163,.066,a,perfil)
  if(d.detalle){
   d.tronco(...pos(i,.037),.097,.097,.074,gris)
   for(const y of [.243,.851])d.caja(...pos(i,y),.158,.044,.091,a,gris)
  }
 }
 d.viga(...pos(0,1.125),...pos(n,1.125),.042,metal)
 if(d.detalle)for(const y of [.236,.883])d.viga(...pos(0,y),...pos(n,y),.012,perfil)
}
function maceta(d,x,z,h){
 d.tronco(x,h+.326,z,.398,.322,.665,0xe6bc51)
 d.tronco(x,h+.65,z,.426,.419,.111,0xeccc6b)
 d.tronco(x,h+.713,z,.389,.378,.047,sombra)
 for(let i=0;i<9;i++){
  const a=i*2.4,u=sin(a),v=cos(a),y=h+1.368+.15*sin(i)
  d.viga(x,h+.65,z,x+u*.27,y,z+v*.27,.027,0x5c6d36)
  d.esfera(x+.277*u,y,z+.277*v,.178,.19,.182,i%3?0x789043:0x66792c)
  if(d.detalle)for(let j=0;j<4;j++){
   const w=.33+.09*j
   d.esfera(x+w*u,y-.034*j*j,z+w*v,.114,.154,.112,i%2?0x91a351:0x608041)
  }
 }
}
function banca(d,x,z,h){
 const b=(u,y,v,w,t,f,color)=>d.caja(x+u,h+y,z+v,w,t,f,0,color)
 for(const u of [-.614,.614])b(u,.207,0,.15,.46,.548,gris)
 b(0,.461,0,1.747,.117,.608,marfil)
 if(d.detalle)for(let j=-2;j<=2;j++)b(0,.535,.119*j,1.726,.045,.106,0xab7547)
}
function conjunto(d,s,ids,h,extra){
 const [x,z,a,w,l,v]=s,formas=ids.map(id=>planta(s,id))
 d.orientar(x,z,a)
 d.caja(0,h-.438,v,w,.863,l,0,piedra)
 d.caja(0,h-.063,v,w+.051,.106,l+.047,0,marfil)
 if(d.detalle)d.losa(0,h,v,w,l,(g,W,H)=>textura(g,W,H,s,formas),true)
 for(const [j,p] of formas.entries()){
  if(!d.detalle)superficie(d,p,j?0x55b6b9:0x2f8a9c,h)
  borde(d,p,h)
 }
 extra(d,h,formas)
 d.orientar()
}
function vizcaya(d,h,[mayor,menor]){
 escalera(d,mayor,2,h)
 escalera(d,menor,7,h)
 baranda(d,-8.58,4.344,8.59,4.344,h)
 baranda(d,-8.58,4.344,-8.58,-5.964,h)
 baranda(d,-8.58,-5.964,3.662,-5.964,h)
 baranda(d,8.59,4.344,8.59,-2.395,h)
 banca(d,5.823,-3.225,h)
 maceta(d,7.963,-5.415,h)
}
function castellana(d,h,[p]){
 escalera(d,p,1,h)
 baranda(d,-5.467,-3.893,5.527,-3.893,h)
 baranda(d,-5.469,-3.889,-5.469,3.627,h)
 baranda(d,-5.462,3.639,-1.968,3.639,h)
 baranda(d,5.531,-3.89,5.531,.957,h)
 maceta(d,4.981,-3.266,h)
}
function alameda(d,h,[p]){
 escalera(d,p,0,h)
 escalera(d,p,2,h)
 baranda(d,-8.891,-6.469,8.97,-6.469,h)
 baranda(d,8.973,-6.469,8.973,6.131,h)
 baranda(d,8.96,6.134,-6.322,6.134,h)
 baranda(d,-8.895,-6.465,-8.895,.975,h)
}
function visita(id,n,dir,s,ids,h,cam,extra){
 const [u,v,U,V,elevacion]=cam,[x,z]=punto(s,u,v),[X,Z]=punto(s,U,V)
 return {id:'buena-'+id+'-piscina',n,dir,x,z,a:atan2(X-x,z-Z),elevacion,radio:76,
  alcance:'Contorno cartográfico y materiales del sector',
  fuente:'https://www.openstreetmap.org/way/'+ids[0],
  ocultar:[],solidos:ids.map(i=>vasos.get(i).map(v=>v*.1)),alto:.72,
  dibujar:d=>conjunto(d,s,ids,h,extra)}
}
export const buenaPatios=[
 visita('vizcaya','Vizcaya · Piscinas','Carrera 52 #98-187 · Patio',
  [-3384,-1339,-.22,17.92,10.93,-.78],[1244655626,1244655627],.178,
  [10.81,-5.76,-.1,0,.164],vizcaya),
 visita('castellana','La Castellana · Piscina','Carrera 52 #98-105 · Patio',
  [-3184,-1328,-.412,11.63,8.16,-.105],[1244655635],.156,
  [7.07,5.38,0,1.15,.154],castellana),
 visita('alameda','Alameda Campestre · Piscina','Carrera 64 #98-90 · Patio',
  [-2505.95,-2208.3,.74579633,18.61,13.195,-.1],[1275818921],.153,
  [-5.612,8.571,-1.87,0,.174],alameda)
]
