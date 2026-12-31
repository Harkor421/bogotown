// La tienda de la 94 según la foto de la sede Barranquilla.
// Contorno de OpenStreetMap 674225238 y registro de medidas en rioDuquesa.md.
const {sin,cos,atan2,PI}=Math
const X=-2572.5,Z=-1332.7,A=atan2(-17.3,-1.2),C=cos(A),S=sin(A)
const pos=(u,v)=>[X+u*C+v*S,Z-u*S+v*C]
const blanco=0xf0eeea,sombra=0xcac9c4,humo=0x646662,metal=0xe0dfdc
const vidrio=0x736963,marfil=0xf6ebd6,laton=0xd0ab71,piedra=0xd3c8b9,cal=0xf8f5ea

function faldon(d,x,y,z,r,c,n){
 // Sección del vestido de vitrina y pliegues abiertos en el ruedo.
 if(!d.detalle){d.tronco(x,y+.528,z,r,.12,1.032,c);return}
 d.superficie(x,y,z,'Vitrina · paños de tela',T=>{
  const perfil=[[r,.018],[r*.976,.091],[r*.789,.39],[.193,.754],[.121,1.048],
   [.143,1.139],[.193,1.242],[.174,1.307],[.047,1.304]]
  const geometria=new T.LatheGeometry(perfil.map(([u,v])=>new T.Vector2(u,v)),60)
  const p=geometria.attributes.position
  for(let i=0;i<p.count;i++){
   const a=atan2(p.getX(i),p.getZ(i)),t=p.getY(i)
   const f=1+(.06*sin(a*12+.784*t+n)+.029*cos(19*a+2*t))*Math.max(0,1-t)
   p.setXYZ(i,p.getX(i)*f,t,.777*p.getZ(i)*f)
  }
  geometria.computeVertexNormals()
  return {geometria}
 },c)
 d.tronco(x,y+1.055,z,.133,.132,.028,n===2?laton:0xe6d6c4)
 d.redondo(x,y+1.32,z,.209,.058,.093,marfil)
 d.tronco(x,y+1.407,z,.061,.061,.187,marfil)
 d.tronco(x,y+1.512,z,.062,.062,.028,laton)
 for(const s of [-1,1])d.viga(x+s*.155,y+1.26,z+.079,x+s*.115,y+1.364,z,.012,c)
}

function dibujar(d){
 d.orientar(X,Z,A)
 const b=(x,y,z,w,h,l,c,a=0,t)=>d.caja(x,y,z,w,h,l,a,c,t)
 const pared=(u,v,a,bajo,alto,f,c=blanco)=>b((u+v)*.5,(bajo+alto)*.5,a-f*.5,v-u,alto-bajo,f,c)
 // L que se lee bajo el frente adelantado. El escaparate se hunde detrás de la losa.
 pared(-9.028,8.136,-1.668,-1.6,7.112,4.901)
 pared(-9.028,-.776,.027,-1.61,3.331,1.718)
 pared(-.784,1.928,1.597,-1.352,3.301,3.283)
 pared(1.918,2.134,1.624,-1.35,3.315,3.326)
 pared(5.771,6.255,1.624,-1.342,3.315,3.326)
 pared(2.081,5.832,1.568,-1.369,.465,3.266,piedra)
 pared(2.086,5.828,1.601,3.127,3.431,3.27)
 pared(6.235,8.135,-.832,-1.471,3.32,.876)
 pared(-9.024,-4.807,.347,3.262,7.082,2.035)
 pared(-4.818,.051,3.19,3.258,4.067,4.891)
 pared(-4.818,.051,3.19,5.81,7.307,4.891)
 pared(.013,1.903,3.191,3.303,7.32,4.917)
 pared(1.891,8.186,3.246,3.354,7.484,4.94)
 pared(-4.819,-4.732,3.166,4.053,5.846,4.906)
 pared(-4.756,.05,-1.532,4.055,5.862,.192,0xd0ae8b)
 pared(-1.46,.35,-1.82,7.11,7.658,2.423,sombra)
 for(let i=0;i<2;i++){
  const y=4.019+2.925*i
  pared(1.895,8.166,3.263,y,y+.021,.028,sombra)
 }
 // Paños laterales y franjas de sombra.
 for(const [x,y,z,w,h] of [[-7.882,5.548,.357,1.153,1.388],[2.744,5.752,3.274,1.092,1.534],[-2.63,1.789,.066,2.274,1.67],[.618,1.886,1.624,1.312,1.495]]){
  b(x,y,z,w,h,.093,humo)
  b(x,y,z+.053,w-.054,h-.067,.044,vidrio)
  const n=x<-4?5:2
  for(let k=1;k<n;k++)b(x+w*(k/n-.5),y,z+.082,.023,h,.053,metal)
  b(x,y+h*.5+.031,z+.105,w+.091,.058,.228,blanco)
 }
 for(const s of [-1,1])for(const y of [1.967,5.366])for(const z of [-5.202,-2.748]){
  b(s<0?-9.048:8.188,y,z,.067,1.479,1.168,0x6f7f89)
  b(s<0?-9.121:8.271,y-.763,z,.219,.067,1.24,sombra)
 }
 b(1.345,7.04,-6.582,13.32,.129,.112,sombra)
 for(let i=0;i<5;i++)for(const y of [1.888,5.479]){
  b(-6.8+i*3.277,y,-6.61,1.746,1.43,.127,0x566d76)
  b(-6.8+i*3.277,y,-6.684,.048,1.448,.045,metal)
 }
 // Cristal corrido arriba. Tres vestidos sobre un fondo iluminado.
 for(let i=0;i<3;i++){
  const x=[-3.08,-1.723,-.428][i]
  faldon(d,x,4.072,2.611,[.543,.422,.37][i],i===1?0xfff8f0:0xf8f2df,i)
  d.tronco(x,5.783,2.569,.056,.056,.018,0xffedb8)
  d.tronco(x,5.803,2.569,.088,.088,.014,laton)
  b(x,4.697,-1.419,.764,1.63,.043,0xe9c591)
 }
 for(const x of [-4.745,-.012])b(x,4.944,3.168,.044,1.761,.048,metal)
 b(-4.227,4.768,.372,.676,1.419,.253,0x877158)
 b(-4.227,5.502,.371,.782,.054,.271,sombra)
 if(d.detalle)d.cristalClaro(-2.359,4.935,3.177,4.759,1.722,.019,0xeddfc5)
 else b(-2.359,4.935,1.72,4.759,1.722,.091,0xeac99a)
 b(-2.353,6.329,3.241,4.724,.801,.127,0xe9e8e1)
 b(-2.353,6.329,3.327,4.621,.682,.068,0x7c0d21)
 d.panel(-2.353,6.329,3.372,0,4.612,.664,'duquesa-94',g=>{
  g.fillStyle='#720f24'
  g.fillRect(0,0,1024,128)
  g.textAlign='center'
  g.fillStyle='#f4d099'
  g.font='60px Georgia,serif'
  g.fillText('D U Q U E S A',539,85)
  g.font='12px Georgia,serif'
  g.fillText('I N T E R N A C I O N A L',673,107)
  g.strokeStyle='#ffe0a6'
  g.lineWidth=5
  for(const j of [0,1]){
   const y=28+j*22
   g.beginPath();g.moveTo(207,y);g.lineTo(251,y+26);g.lineTo(294,y)
   g.lineTo(294,y+46);g.lineTo(251,y+21);g.lineTo(207,y+46);g.closePath();g.stroke()
  }
 })
 // La planta baja queda abierta al fondo del estacionamiento.
 b(3.992,1.828,-1.428,3.659,2.766,.137,0xe7b583)
 b(3.079,1.795,-.654,1.737,2.595,.337,0xb28058)
 for(let j=0;j<5;j++){
  b(3.08,.766+.412*j,-.432,1.797,.04,.468,laton)
  for(let i=0;i<4;i++){
   b(2.487+i*.372,.84+.412*j,-.37,.263,.131+.093*sin(i+j),.224,[cal,0xe7b66b,0x916151,0xebc894][(i+j)%4])
  }
 }
 for(let j=0;j<3;j++){
  d.tronco(2.851+j*1.103,3.096,.713,.091,.091,.069,0xffe1a4)
  faldon(d,4.391+.416*j,.608,.214+j*.337,.423,[0xd89152,0xbd432f,0x594b42][j],j)
 }
 b(4.908,.531,.391,1.713,.144,1.495,laton)
 for(const x of [2.125,3.717,5.76])b(x,1.84,1.584,.037,2.662,.05,0x3c3330)
 for(const y of [.479,3.104])b(3.922,y,1.587,3.661,.062,.073,0x564333)
 if(d.detalle)d.cristalClaro(3.941,1.789,1.566,3.637,2.618,.017,0xc8ad8d)
 // Reja de paños horizontales y bolas blancas sobre los pilares.
 const pilares=[-7.249,-5.495,-4.082,-2.432,-.528,2.264]
 for(let i=0;i<pilares.length;i++){
  const x=pilares[i],w=i===4?.474:i===5?.505:.181,z=7.37
  b(x,1.152,z,w,3.43,.342,blanco)
  b(x,2.864,z,w+.071,.057,.401,cal)
  d.esfera(x,2.982,z,.09,.092,.09,0xfffadc)
  if(i===5)continue
  const x2=pilares[i+1],u=(x+x2)*.5
  const j=i===4,an=(x2-x)-(j?.545:w)
  if(!j)b(u,.365,z,an+.112,1.84,.301,blanco)
  const base=j?.527:1.297,h=j?2.07:1.452,f=j?9:8
  for(let k=0;k<=f;k++)b(u,base+h*k/f,z-.078,an+.047,k===f?.071:.105,.072,metal)
  for(const t of [u-an*.5,u+an*.5,...j?[u+.083]:[]])b(t,base+h*.5,z-.076,.067,h,.075,sombra)
 }
 // Peldaños empotrados, machones y junta de baldosa en la explanada.
 for(let i=0;i<3;i++)b(.881,.032+i*.087,7.841-.227*i,2.345,.533,.254,piedra)
 b(.817,.127,4.403,2.446,.672,5.93,piedra)
 b(5.775,.091,4.534,6.771,.725,5.872,0xac7866,0,'lajas')
 if(d.detalle){
  for(let j=1;j<16;j++)b(2.341+j*.417,.458,4.565,.011,.009,5.727,0x875f50)
  for(let j=1;j<14;j++)b(5.79,.457,1.624+j*.413,6.672,.009,.011,0x936a56)
 }
 b(8.871,1.077,3.367,.146,2.782,8.303,blanco)
 b(8.516,.494,3.001,.588,.384,6.932,cal)
 for(let i=0;i<9;i++)d.mata(8.522,.682,.226+i*.742,.385+.124*sin(i),i,0x657337)
 b(7.398,1.364,-.242,1.676,1.837,.109,0x74736a)
 if(d.detalle)for(let i=-4;i<=4;i++){
  for(const k of [-1,1]){
   const l=.816-.094*Math.abs(i)
   d.viga(7.398+.093*i-l,1.354+k*(.093*i+l),-.16,7.398+.093*i+l,1.354+k*(.093*i-l),-.16,.025,blanco)
  }
 }
 d.orientar()
}
const [x,z]=pos(.928,10.025)
function toma(vista,nombre,u,h,v,a,inclinacion,campo,encuadre,alabeo=0){
 const [x,z]=pos(u,v)
 return {vista,nombre,origen:[X,Z],ojo:[x,h,z],rumbo:a-A,inclinacion,campo,encuadre,alabeo}
}
export const rioDuquesa=[{
 id:'riomar-duquesa',n:'Duquesa Internacional',dir:'Calle 94 #52C-14 · Altos de Riomar',
 fuente:'https://www.duquesainternacional.com/',
 alcance:'Vitrinas a dos alturas, portón blanco, baldosas y parqueadero lateral según la foto oficial. Fondo del local y alzados laterales estimados.',
 x,z,a:atan2(-1.457,6.858)-A,elevacion:-.279,radio:133,
 alturaJuego:7.484,pisosJuego:2,ocultar:[[-2570.8,-1333]],
 edificio:{x:-2570.8,z:-1333,h:7.484,ancho:17.25,encuadre:.49,nombre:'Duquesa Internacional'},
 perspectivas:[
  toma('vitrina','Desde la 94',.346531,2.042846,22.047095,.0395247,-.114908,360/PI*Math.atan(500/690.2357),375/690.2357,.006843),
  toma('vestidos','Vitrina alta',-1.7,4.774,7.17,-.126,-.122,44,.812),
  toma('local','Desde el parqueadero',6.21,2.031,6.42,-.463,.034,53,.686)
 ],dibujar
}]
