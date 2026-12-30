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
function textura(g,W,H,s,formas,clara){
 const [,,,ancho,fondo,z0,dx=0]=s,b=ancho/2+Math.abs(dx),f=fondo/2+Math.abs(z0)
 g.save()
 g.scale(W/ancho,H/fondo);g.translate(ancho*.5-dx,fondo*.5-z0)
 let semilla=307
 function azar(){semilla=Math.imul(semilla,1664525)+1013904223|0;return (semilla>>>0)/4294967296}
 // Baldosas de piedra y grano fino a lo largo de las juntas.
 g.fillStyle='#ad9b84';g.fillRect(-b,-f,b*2,f*2)
 const paleta=clara?['#ede7d9','#eae3d4','#eee7dc','#f1ede0','#e7e2d5','#efe9da']:['#d6c29e','#d1bb99','#d3bea4','#decaab','#d2bca0','#dac39f']
 for(let i=-b;i<b;i+=.504)for(let j=-f;j<f;j+=.504){
  g.fillStyle=paleta[Math.floor(azar()*6)]
  g.fillRect(i,j,.493,.493)
 }
 for(let i=0;i<6700;i++){
  g.fillStyle=i%2?'rgba(78,63,51,.13)':'rgba(244,235,220,.3)'
  g.fillRect(b*(2*azar()-1),f*(2*azar()-1),.012+.023*azar(),.014)
 }
 if(s===ejeAlameda){
  g.fillStyle='#b8ad97'
  for(let i=-8.983;i<15;i+=2.67)g.fillRect(i,-f,.103,2*f)
  for(let k=-6.963;k<7;k+=2.574)g.fillRect(-b,k,2*b,.105)
 }
 for(const [j,p] of formas.entries()){
  g.save()
  trazado(g,p);g.clip()
  const col=g.createLinearGradient(-b,-f,b,f)
  col.addColorStop(0,'#50b1b9');col.addColorStop(.35,'#278898')
  col.addColorStop(.74,j?'#74c9c9':'#349aaf');col.addColorStop(1,'#5cc5c7')
  g.fillStyle=col;g.fillRect(-b,-f,b*2,f*2)
  if(s===ejeAlameda&&!j){
   g.fillStyle='#244584'
   g.fillRect(-9.02,2.261,18.112,3.923)
  }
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
export function escalera(d,p,i,h){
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
 const formas=ids.map(id=>planta(s,id))
 if(s===ejeAlameda)formas.push(infantil)
 terrazaPiscina(d,s,h,formas,extra)
}
export function terrazaPiscina(d,s,h,formas,extra,clara=false){
 const [x,z,a,w,l,v,u=0]=s
 d.orientar(x,z,a)
 d.caja(u,h-(clara?1.16:.438),v,w,clara?2.307:.863,l,0,piedra)
 d.caja(u,h-.063,v,w+.051,.106,l+.047,0,marfil)
 if(d.detalle)d.losa(u,h,v,w,l,(g,W,H)=>textura(g,W,H,s,formas,clara),true)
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
 // El vaso pequeño elevado está dentro del perímetro 1244655635.
 // Se ve contra el borde del fondo, junto a la escalera de acero.
 escalera(d,p,10,h)
 const n=d.detalle?28:14
 for(let i=0;i<n;i++){
  const a=2*PI*i/n
  const aro=(r,y,t,f,color)=>d.caja(-.266+r*sin(a),h+y,-2.061+r*cos(a),2*r*Math.tan(PI/n)+.034,t,f,a,color)
  aro(1.146,.094,.221,.177,0x214d82)
  aro(1.147,.209,.075,.24,marfil)
  if(d.detalle)aro(1.228,.11,.067,.043,i%2?0x2f4e7e:0x223b6c)
 }
 function balaustrada(x,z,X,Z){
  const a=atan2(z-Z,X-x),l=hypot(X-x,Z-z),n=ceil(l/.376)
  for(const y of [.082,.79])d.caja((x+X)/2,h+y,(z+Z)/2,l+.045,.137,.188,a,marfil)
  for(let i=0;i<n;i++){
   const u=x+i*(X-x)/n,v=z+i*(Z-z)/n
   d.tronco(u,h+.422,v,.057,.057,.633,marfil)
   if(d.detalle){
    d.tronco(u,h+.238,v,.097,.056,.249,marfil)
    d.esfera(u,h+.64,v,.086,.093,.086,piedra)
   }
  }
 }
 balaustrada(-5.611,1.517,-5.611,-1.674)
 balaustrada(-5.611,-1.674,-5.496,-3.877)
 balaustrada(-3.324,-3.891,1.487,-3.891)
 // Foco negro de pie y setos bajos. La vista queda entre las dos matas.
 d.tronco(-5.697,h+1.138,-1.386,.054,.041,2.344,0x313234)
 d.tronco(-5.697,h+2.349,-1.386,.123,.109,.281,marfil)
 d.tronco(-5.697,h+2.56,-1.386,.197,.037,.163,0x272c30)
 for(const [x,z] of [[-5.651,2.907],[3.96,3.28],[5.418,-1.011]]){
  for(const k of [-1,0,1])d.esfera(x+.19*k,h+.331+k*.036,z+.295*k,.469,.482,.458,k?0x58853d:0x436930)
  if(d.detalle)for(let j=0;j<10;j++)d.esfera(x+.46*sin(3*j),h+.571+.188*sin(j),z+.44*cos(5*j),.155,.17,.184,j%3?0x688635:0x365b28)
 }
}
const fotoCastellana='https://img.fazwaz.com/eyJidWNrZXQiOiJwcmQtbGlmdWxsY29ubmVjdC1iYWNrZW5kLWIyYi1pbWFnZXMiLCJrZXkiOiJpbmdlc3RlclwvMGI3MmEzODktY2QxMi00MmVkLWIxMmQtZGY5M2YxZmYxNWRkXC8yZjc1MzJlYTQ3MDI0NWNiYTM0NjAzN2IyN2NmYTU0ZjMyNDY2MzViMTliYjkwMzYyMGM2NjIyZWZmOGEyYjZmLmpwZWciLCJlZGl0cyI6eyJyb3RhdGUiOm51bGx9fQ=='
// La planta cartográfica solo registra el vaso grande. El vaso de niños
// de la fotografía se mantiene aparte del inventario de polígonos OSM.
// +x hacia el anexo y +z hacia la terraza con las sombrillas.
const ejeAlameda=[-2505.95,-2208.3,.74579633,24.12,14.25,-.475,2.5]
const infantil=[[9.172,-4.703],[9.172,3.177],[13.252,3.177],[13.252,-4.703]]
export const patioAlameda={
 eje:ejeAlameda.slice(0,3),infantil:Float32Array.from(infantil.flatMap(p=>punto(ejeAlameda,...p))),
 foto:'https://image.wasi.co/eyJidWNrZXQiOiJzdGF0aWN3Iiwia2V5IjoiaW5tdWVibGVzL2dyMTE1NTk2MTUyMDI2MDgwNjAzMTU1NC5qcGciLCJlZGl0cyI6eyJyZXNpemUiOnsid2lkdGgiOjEyMDAsIndpdGhvdXRFbmxhcmdlbWVudCI6dHJ1ZX0sInRvRm9ybWF0Ijoid2VicCJ9fQ%3D%3D'
}
export function cercaBlanca(d,x,z,X,Z,h){
 const l=hypot(X-x,Z-z),a=atan2(z-Z,X-x),n=ceil(l/2.812)
 for(const y of [.113,1.174])d.caja((x+X)/2,h+y,(z+Z)/2,l,.071,.073,a,0xefeeea)
 for(let j=0;j<=n;j++){
  const u=x+(X-x)*j/n,v=z+(Z-z)*j/n
  d.caja(u,h+.574,v,.106,1.376,.106,a,0xf8f6ed)
  if(j===n||!d.detalle)continue
  const U=u+(X-x)/(2*n),V=v+(Z-z)/(2*n)
  if(d.verja)d.verja(U,h+.647,V,l/n-.115,1.038,.036,a,0xf8f6ed)
  else if(z===Z)d.perfiles(U,h+.647,V,l/n-.115,1.038,.036,22,false,0xf8f6ed)
  else for(let k=1;k<20;k++)d.caja(u,h+.647,v+k*(Z-z)/(20*n),.033,1.038,.033,0,0xf8f6ed)
 }
}
function sombrilla(d,x,z,h){
 // Dos parasoles recogidos, con mesa blanca y pie cuadrado oscuro.
 d.caja(x,h+.049,z,.541,.098,.541,0,0x3a3936)
 d.tronco(x,h+1.37,z,.035,.035,2.707,0x4d4841)
 d.caja(x,h+.767,z,1.048,.047,.792,0,0xe9e9df)
 for(const a of [-1,1])for(const b of [-1,1])
  d.caja(x+.467*a,h+.379,z+.334*b,.045,.775,.041,0,metal)
 d.tronco(x,h+1.964,z,.205,.087,1.564,0xb52032)
 if(d.detalle)for(let j=0;j<8;j++){
  const a=j*PI/4,u=cos(a),v=sin(a)
  d.viga(x+.083*u,h+2.677,z+.083*v,x+.216*u,h+1.193+.11*sin(3*j),z+.216*v,.063,j%2?0x93132a:0xc8323e)
 }
 d.tronco(x,h+2.749,z,.146,.035,.273,0xa21b25)
}
function alameda(d,h,[p]){
 escalera(d,p,0,h)
 escalera(d,p,2,h)
 cercaBlanca(d,-9.308,-7.301,14.217,-7.301,h)
 cercaBlanca(d,-9.308,-7.301,-9.308,2.656,h)
 cercaBlanca(d,14.217,-7.301,14.217,-.937,h)
 cercaBlanca(d,14.217,.758,14.217,11.577,h)
 // La ladera sube hacia la torre. Dos peldaños sostienen el extremo
 // oeste del solado sin alterar la cota del vaso grande.
 const caja=(x,y,z,w,l,c)=>d.caja(x,y-.552,z,w,1.104,l,0,c)
 for(const [a,b,y] of [[-9.535,-5.638,.543],[-5.638,-.879,.372],[-.879,14.532,h]]){
  caja((a+b)/2,y,9.232,b-a,5.169,0xa69983)
  if(d.detalle){
   const n=ceil((b-a)/2.751)
   for(let j=0;j<n;j++)for(let k=0;k<2;k++){
    const x=a+(j+.5)*(b-a)/n,z=7.943+k*2.573
    d.caja(x,y+.011,z,(b-a)/n-.096,.039,2.462,0,(k+j)%2?0xe5d9bd:0xded3bc)
    for(const s of [-1,1])d.caja(x+.298*s,y+.033,z,.013,.012,2.46,0,0xcfc3ad)
    d.caja(x,y+.033,z,(b-a)/n-.102,.012,.017,0,0xcfc3ad)
   }
  }
 }
 sombrilla(d,-5.817,10.138,.579)
 sombrilla(d,7.349,10.221,h+.034)
 d.caja(5.681,h+.072,11.592,16.656,.432,.476,0,0xddd5c1)
 for(let j=0;j<22;j++)d.esfera(-2.364+j*.773,h+.316,11.585,.537,.302+.077*cos(j),.341,j%2?0x4f733d:0x5e793a)
}
function visita(id,n,dir,s,ids,h,cam,extra){
 const [u,v,U,V,elevacion]=cam,[x,z]=punto(s,u,v),[X,Z]=punto(s,U,V)
 return {id:'buena-'+id+'-piscina',n,dir,x,z,a:atan2(X-x,z-Z),elevacion,radio:76,
  alcance:extra===castellana?'Vaso del mapa · borde circular y balaustrada según fotografía':s===ejeAlameda?'Vaso principal del mapa · infantil, terraza y parasoles según fotografía, dimensiones estimadas':'Contorno cartográfico y materiales del sector',
  fuente:extra===castellana?fotoCastellana:s===ejeAlameda?patioAlameda.foto:'https://www.openstreetmap.org/way/'+ids[0],
  ocultar:[],solidos:ids.map(i=>vasos.get(i).map(v=>v*.1)),alto:.72,
  dibujar:d=>conjunto(d,s,ids,h,extra)}
}
export const buenaPatios=[
 visita('vizcaya','Vizcaya · Piscinas','Carrera 52 #98-187 · Patio',
  [-3384,-1339,-.22,17.92,10.93,-.78],[1244655626,1244655627],.178,
  [10.81,-5.76,-.1,0,.164],vizcaya),
 visita('castellana','La Castellana · Piscina','Carrera 52 #98-105 · Patio',
  [-3184,-1328,-.412,11.63,8.16,-.105],[1244655635],.156,
  [8.86,.61,0,-1.911,.219],castellana),
 visita('alameda','Alameda Campestre · Piscina','Carrera 64 #98-90 · Patio',
  ejeAlameda,[1275818921],.218,
  [-9.971,7.933,6.423,2.152,.151],alameda)
]
