// Calle 98 frente a Buenavista. El origen es la puerta bajo la marquesina.
// Medidas en metros. +Z hacia la Calle 98, -X hacia la Carrera 52C.
const {sin,cos,PI,atan2}=Math
const X=-2951.4,Z=-1427.4,A=-2.007604745
const arcilla=0xb66b52,terracota=0xaa5c47,sombra=0x874638,claro=0xd39a75
const cal=0xffedcb,piedra=0xe2c9a4,marco=0xe8eeea,bronce=0xb99260
const hoja=0x496739,oscuro=0x26333b,agua=0x1378be,verde=0x649044,techo=0x687273

// Distintas fachadas comparten cota aunque el lote cae hacia la piscina.
function frente(d,x,z,a=0){
 const c=cos(a),s=sin(a),u=(i,j)=>x+i*c+j*s,v=(i,j)=>z-i*s+j*c
 return {
  detalle:d.detalle,
  caja(i,y,j,w,h,f,t,b=0){d.caja(u(i,j),y,v(i,j),w,h,f,a+b,t)},
  viga(i,y,j,I,Y,J,r,t){d.viga(u(i,j),y,v(i,j),u(I,J),Y,v(I,J),r,t)},
  aviso(i,y,j,t,w){d.aviso(u(i,j),v(i,j),a,t,y,w)}
 }
}

// El ventanal es de dos alturas. La luneta superior tiene dintel curvo,
// clave, jambas de piedra y un paño de vidrio más oscuro que el de abajo.
function arco(f,x,r=1.59){
 const {caja:b,viga:v}=f
 b(x,4.5,.04,r*2+.29,7.25,.14,piedra)
 b(x,3.04,.135,r*2,3.72,.066,0x41777f)
 b(x,7.47,.136,r*2,1.53,.069,0x295366)
 b(x,1.08,.17,r*2+.5,.18,.33,cal)
 if(!f.detalle)return
 for(const s of [-1,1])b(x+s*(r+.073),4.64,.148,.147,7.15,.114,cal)
 for(const y of [1.24,3.02,4.9,6.56,8.19])b(x,y,.186,r*2,.071,.064,marco)
 for(const [y,h] of [[3,3.69],[7.38,1.56]])b(x,y,.182,.068,h,.06,marco)
 b(x,5.69,.123,r*2-.22,1.18,.08,0xefdbb9)
 const n=12
 for(let k=0;k<n;k++){
  const l=PI*k/n,m=PI*(k+1)/n,h=r*sin((l+m)/2)
  b(x+r*(cos(l)+cos(m))*.5,8.13+h*.5,.085,r*(cos(l)-cos(m))+.012,h+.08,.158,0x284957)
  v(x+r*cos(l),8.14+r*sin(l),.162,x+r*cos(m),8.14+r*sin(m),.162,.142,cal)
 }
 b(x,8.18+r,.17,.4,.45,.262,piedra)
}

// Franjas estrechas de ladrillo bajo los cornisamentos vistas desde la calle.
function cornisa(f,w){
 const b=f.caja
 b(0,10.56,.15,w+.28,.11,.42,piedra)
 b(0,10.83,.18,w+.4,.31,.52,cal)
 if(!f.detalle)return
 b(0,10.19,.04,w,.22,.09,sombra)
 for(let k=-w/2+.2;k<w/2;k+=.395)b(k,10.37,.12,.165,.29,.19,piedra)
 for(let i=0;i<47;i++){
  const y=i*.211+.17
  b(0,y,.006,w,.016,.014,i%3?0xc9896b:0xdb9d78)
 }
}
function ventana(f,x,y,w,k,detalle){
 const b=f.caja
 const vidrio=[0x567d86,0xb0cdd1,0x708f99,0x45717b,0x537782,0x94b8b9,0x2f566a,0x88a9ae]
 if(!f.detalle){b(x,y,.04,w,1.4,.123,vidrio[(k+2)%8]);return}
 b(x,y,.07,w+.293,1.623,.167,piedra)
 b(x,y,.165,w,1.37,.08,k%19===5?0xffda9d:vidrio[k%8])
 if(!detalle)return
 b(x,y-.803,.168,w+.425,.122,.355,cal)
 b(x-w*.158,y,.222,.066,1.37,.058,marco)
 if(w>2.58)b(x+w*.203,y,.22,.069,1.37,.058,marco)
 if(k%4===1)b(x-w*.312,y,.208,w*.306,1.36,.022,0xc8d3c8)
}
function pisos(f,patron,detalle=true){
 for(let j=0;j<9;j++)for(let i=0;i<patron.length;i++){
  const [x,w]=patron[i]
  ventana(f,x,12.33+3.34*j,w,29*i+17*j+5,detalle)
 }
}
function remate(f,w){
 const b=f.caja
 for(const s of [-1,1]){
  b(s*(w/2-.153),24.82,.08,.214,27.75,.16,piedra)
  if(f.detalle)for(let k=0;k<50;k++)b(s*(w/2-.24),11.15+.55*k,.118,.38,.278,.123,cal)
 }
 b(0,38.68,.14,w+.33,.36,.44,piedra)
 b(0,39.04,.21,w+.49,.22,.61,cal)
}
function giratorio(d){
 // La fachada circular vuela sobre el patio. Anillo por cuerdas tangentes,
 // con dos fajas de losa y ventanería entre ellas.
 const cx=14.25,cz=-18.96,R=10.67,n=d.detalle?36:18,ancho=2*R*Math.tan(PI/n)
 const b=frente(d,cx,cz).caja
 b(0,41.58,0,12.85,5.1,13.4,terracota)
 for(let i=0;i<n;i++){
  const a=2*PI*i/n,f=frente(d,cx+R*sin(a),cz+R*cos(a),a)
  f.caja(0,43.8,-.85,ancho+.04,4.02,1.75,i%4?0x315962:0x457278)
  f.caja(0,42.23,-.086,ancho+.08,.88,.54,0xc48a63)
  f.caja(0,45.36,.004,ancho+.08,1.34,.46,piedra)
  f.caja(0,45.88,-.87,ancho+.06,.235,1.95,techo)
  f.caja(0,41.97,-.82,ancho+.06,.19,1.97,piedra)
  if(d.detalle){
   f.caja(0,43.71,.061,.084,2.38,.1,bronce)
   for(const y of [42.73,44.8,46.01])f.caja(0,y,.17,ancho+.095,.125,.235,cal)
  }
 }
 d.tronco(cx,45.78,cz,10.6,10.6,.27,techo)
 d.tronco(cx,41.95,cz,10.7,10.7,.24,piedra)
 b(0,48.06,0,10.8,4.26,9.12,terracota)
 b(0,50.18,0,11.08,.25,9.42,claro)
 b(0,50.34,0,10.6,.095,8.93,techo)
 if(d.detalle){
  for(let i=0;i<5;i++)b(0,46.22+i*.163,4.58,10.7,.073,.13,oscuro)
  d.tronco(cx+3.3,52.94,cz+2,.044,.044,5.45,marco)
 }
}
function torrePrincipal(d){
 const b=frente(d,0,0).caja
 // Planta en L, con el zócalo retranqueado y la torre sobre voladizo.
 b(-1.1,3.13,-22.13,54,15.3,40.75,arcilla)
 b(12.13,3.13,-53.25,27.6,15.3,21.54,terracota)
 b(6.65,3.14,-.9,38.5,15.32,1.97,terracota)
 b(-20.34,10.56,-.856,15.54,.62,1.852,piedra)
 b(-1,24.86,-11.31,54.22,28.21,22.75,arcilla)
 b(-1,38.97,-11.31,54.33,.297,22.87,cal)
 b(-1,39.132,-11.31,53.82,.08,22.38,0x738d56)
 b(-1,10.82,-32.57,54.54,.34,20.25,cal)
 b(-1,11.021,-32.55,53.75,.132,19.56,verde)
 b(12.17,10.9,-53.18,27.7,.35,21.71,piedra)
 b(12.17,11.101,-53.17,27.13,.11,21.22,verde)
 const esquina=frente(d,-28.1,-22.13,-PI/2)
 cornisa(esquina,40.73)
 for(let j=0;j<6;j++)arco(esquina,-16.82+6.71*j)
 const entrada=frente(d,-20.36,-1.75)
 for(const i of [-5.15,0,5.15])arco(entrada,i,1.47)
 for(let j=0;j<8;j++){
  b(-20.4,-.115+j*.069,1.51-j*.401,14.42,.52+j*.138,.43,terracota)
  if(d.detalle)b(-20.4,.134+j*.138,1.715-j*.401,14.46,.052,.091,claro)
 }
 // Quiebres de piedra y juntas de la pilastra que recibe el voladizo.
 b(-27.97,5.27,-1.87,.26,10.36,.33,piedra)
 if(d.detalle){
  for(let j=0;j<18;j++)b(-27.93,.52+.55*j,-1.84,.441,.291,.41,cal)
  for(let j=0;j<44;j++)b(-20.48,.75+j*.211,-1.728,14.64,.017,.017,0xd99874)
 }
 const oeste=frente(d,-28.11,-11.31,-PI/2)
 remate(oeste,22.75)
 pisos(oeste,[[-8.15,2.08],[-3.32,2.07],[-1.07,1.75],[3.11,1.99],[6.08,2.34]])
 pisos(frente(d,26.11,-11.31,PI/2),[[-7,2.4],[-1.4,2.12],[1.4,2.03],[7,2.37]],false)
 // Paños salientes de la fachada a Buenavista y volumen redondeado del vestíbulo.
 for(const [x,w,n,z] of [[-19.81,16.59,4,.065],[-4.26,12.58,3,1.18],[15.74,20.6,5,.113]]){
  if(z>.07)b(x,24.74,z-.79,w,27.94,1.58,terracota)
  const f=frente(d,x,z)
  remate(f,w)
  pisos(f,Array.from({length:n},(_,i)=>[(i-(n-1)/2)*w/n,2.13]))
 }
 const centro=frente(d,1.46,-.56)
 for(let i=-4;i<=4;i++){
  const a=i*.285
  centro.caja(3.82*sin(a),23.29,3.82*cos(a)-1.07,1.34,31.12,1.58,arcilla,a)
  centro.caja(3.82*sin(a),38.95,3.82*cos(a)-1.04,1.42,.37,1.96,cal,a)
  centro.caja(3.82*sin(a),7.78,3.82*cos(a)-1.04,1.38,.15,1.83,piedra,a)
 }
 const patio=frente(d,-1,-22.69,PI)
 pisos(patio,Array.from({length:11},(_,j)=>[(j-5)*4.72,2.26]),false)
 for(const x of [-10,0,10])patio.caja(x,24.62,.22,.87,27.72,.5,terracota)
 const alero=frente(d,-20,-42.52,PI)
 for(const x of [-5.7,0,5.7]){
  ventana(alero,x,7.87,2.26,2,true)
  alero.caja(x,2.84,.11,5.2,4.66,.21,0x35535a)
 }
 const lado=frente(d,-1.67,-53.4,-PI/2)
 for(const x of [-8,-2.65,2.65,8])for(const y of [3.04,7.86])ventana(lado,x,y,2.84,2,false)
 // Ático, terraza verde y frente acristalado bajo El Giratorio.
 b(-5.04,40.86,-11.44,41.08,3.41,19.39,terracota)
 b(-5.04,42.59,-11.44,41.19,.18,19.47,verde)
 const atico=frente(d,-25.58,-11.44,-PI/2)
 atico.caja(0,40.1,.067,18.93,1.33,.16,0x4b949c)
 atico.caja(0,40.82,.12,19.15,.12,.22,cal)
 if(d.detalle)for(let i=-5;i<=5;i++)atico.caja(i*1.76,40.13,.17,.065,1.4,.067,marco)
 atico.aviso(0,41.72,.096,'DANN CARLTON',5.92)
 terraza(d)
 giratorio(d)
}

// Pista ovalada y cuarto de servicio en la terraza detrás del vaso central.
function terraza(d){
 const f=frente(d,15.41,-53.31,-PI/2),b=f.caja
 b(0,12.88,0,13.64,3.46,6.03,terracota)
 b(0,14.62,0,13.89,.164,6.27,piedra)
 b(0,14.74,0,13.61,.114,6.05,0x3f7648)
 for(let i=-2;i<=2;i++)ventana(f,i*2.65,12.7,1.27,i+5,false)
 for(const s of [-1,1]){
  b(0,11.19,s*5.1,10.71,.083,1.24,0x1384b0)
  const n=d.detalle?16:8
  for(let i=0;i<n;i++){
   const a=(i+.5)*PI/n
   b(s*(5.34+5.1*sin(a)),11.19,5.1*cos(a),36.3/n,.083,1.22,0x1384b0,s*a)
  }
 }
 if(!d.detalle)return
 for(let i=0;i<5;i++){
  const x=11.79+i*2.64
  d.tronco(x,11.78,-38.61,1.055,1.055,1.31,techo)
  d.tronco(x,12.49,-38.61,.85,.85,.16,oscuro)
  d.tronco(x,12.63,-38.61,.18,.18,.15,marco)
 }
 for(let i=0;i<6;i++)b((i-2.5)*2.83,11.54,9.39,.84,.725,1.46,marco)
}

function torrePosterior(d){
 // La otra torre gira 3.36 grados respecto a la primera.
 const a=.0586,x=-4.65,z=-77.06,c=cos(a),s=sin(a)
 const cara=(i,j,g)=>frente(d,x+i*c+j*s,z-i*s+j*c,a+g)
 const b=cara(0,0,0).caja
 b(0,3.1,0,52.8,15.38,22.85,terracota)
 b(0,24.83,0,52.8,28.28,22.85,0xb87154)
 b(0,10.73,0,53.3,.41,23.49,piedra)
 b(0,38.9,0,53.39,.37,23.44,cal)
 b(0,39.12,0,52.75,.12,22.82,0x62843e)
 b(4.8,42.47,0,19.45,6.64,17.92,arcilla)
 b(4.8,45.79,0,19.61,.23,18.11,0xa18571)
 b(4.8,45.93,0,18.43,.16,16.88,techo)
 b(-4.952,41.18,1.18,.125,3.19,9.19,0x387c90)
 b(4.65,41.9,8.984,15.23,3.7,.12,0x487d8e)
 b(12,40.91,-9.01,2.4,2.89,.18,0x426575)
 const corta=cara(-26.4,0,-PI/2)
 for(const x of [-6.67,0,6.67])arco(corta,x,1.37)
 for(const x of [-6.67,0,6.67])corta.caja(x,-1.06,.08,2.6,2.77,.15,0x496379)
 remate(corta,22.87)
 pisos(corta,[[-7.15,2.33],[.14,2.21],[3.66,2.19]],false)
 for(const signo of [-1,1]){
  const f=cara(0,signo*11.435,signo===1?0:PI)
  const ventanas=Array.from({length:11},(_,i)=>[(i-5)*4.28+1.89*signo,2.02])
  pisos(f,ventanas,false)
  if(signo===-1)continue
  f.caja(-23.67,24.73,.087,4.93,27.59,.161,0x864e40)
  for(let i=0;i<9;i++){
   f.caja(-23.67,12.36+i*3.34,.189,4.13,1.32,.11,0x513b37)
   f.caja(-23.67,11.66+i*3.34,.192,4.32,.126,.156,piedra)
  }
  for(let i=0;i<5;i++){
   const x=-22.6+4.75*i
   f.caja(x,2.75,.109,4.42,4.05,.19,0x426269)
   ventana(f,x,7.33,3.12,4,false)
  }
 }
 pisos(cara(26.4,0,PI/2),[[-6,2.13],[-1.25,1.92],[1.25,2.23],[6.3,2.12]],false)
}
function piscina(d){
 const b=frente(d,0,0).caja
 b(-16.5,-1.97,-53.48,30.15,5.01,21.74,0xd1ae87)
 b(-16.6,.585,-53.48,29.93,.13,21.54,0xf2d397)
 b(-30.98,.28,-53.58,1.23,2.28,20.83,piedra)
 b(-31,1.65,-53.58,.19,.59,20.83,0x589090)
 b(-31.23,.69,-53.58,.79,2.37,7.33,piedra)
 b(-31.23,1.891,-53.58,.56,.071,6.88,0x329fab)
 // Vaso acinturado y zona de poca profundidad junto al bloque transversal.
 const n=d.detalle?36:12
 for(let i=0;i<n;i++){
  const t=(i+.5)/n,x=-30.63+25.86*t,r=5.5-.8*cos(4*PI*t)+.62*sin(3*PI*t)
  const ancho=25.86/n+.022
  b(x,.698,-53.9,ancho,.121,r*2+.38,cal)
  b(x,.759,-53.9,ancho,.068,r*2,t>.82?0x2999b0:agua)
 }
 if(!d.detalle)return
 for(let i=0;i<6;i++){
  const x=-27.46+3.76*i
  for(const s of [-1,1]){
   b(x,.86,-53.85+s*8.68,.88,.28,1.79,marco)
   b(x,1.09,-53.85+s*9.28,.87,.45,.45,0xd0e6ee)
  }
 }
 for(const x of [-29.27,-5.54])for(const z of [-62.46,-45.54]){
  d.tronco(x,.98,z,1,.96,.72,0xa97657)
  d.esfera(x,1.5,z,.96,.61,.91,hoja)
 }
}
function portico(d){
 const b=frente(d,0,0).caja
 b(0,4.16,.211,11.37,8.44,.45,0x36515c)
 for(const i of [-5.42,-3.04,3.04,5.42])b(i,4.14,.32,.48,8.33,.58,piedra)
 for(const x of [-2.13,-.692,.692,2.13]){
  b(x,1.82,.466,1.32,3.47,.09,0x4d7a83)
  b(x-.63,1.82,.542,.09,3.52,.09,bronce)
  b(x+.5,1.6,.588,.062,1.06,.06,cal)
 }
 b(0,3.67,.61,5.77,.155,.38,bronce)
 b(0,5.56,5.64,6.23,.36,11.28,0x84654b)
 b(0,5.79,5.67,6.46,.19,11.39,cal)
 b(0,5.918,5.67,6.36,.101,11.24,techo)
 b(0,5.64,11.32,6.32,.67,.11,oscuro)
 d.aviso(0,11.416,0,'DANN CARLTON HOTEL',5.65,5.98)
 for(const s of [-1,1]){
  for(const z of [2.07,10.93]){
   d.tronco(s*2.83,2.58,z,.204,.173,5.83,bronce)
   d.tronco(s*2.83,.27,z,.337,.318,.85,piedra)
  }
  b(s*3.16,5.62,5.69,.189,.412,11.35,bronce)
 }
 if(!d.detalle)return
 for(let j=1;j<=12;j++){
  b(0,5.352,j*.86,6.1,.145,.14,bronce)
  for(const s of [-1,1])b(s*1.33,5.331,j*.86+.32,.19,.126,.22,0xffebbe)
 }
 for(let k=-5;k<=5;k++)b(k*.937,6.4,.514,.055,3.87,.065,cal)
 b(0,4.43,.496,10.91,.138,.108,cal)
 // Dos franjas laterales de ladrillo y pilastras frente a las alas de habitaciones.
 for(let i=0;i<3;i++){
  const f=frente(d,13.54+4.89*i,.102)
  arco(f,0,1.354)
 }
 for(const x of [-12.16,-7.45,7.37,10.74,25.39]){
  b(x,5.32,.207,.572,10.93,.65,cal)
  for(const y of [.66,9.45,10.24])b(x,y,.27,.88,.41,.861,piedra)
 }
}
function jardin(d){
 const b=frente(d,0,0).caja
 // Acceso al sótano en el costado de la Carrera 52C, protegido de la calzada.
 const costado=frente(d,-28.13,-35.1,-PI/2)
 costado.caja(0,-.82,.135,6.19,2.61,.21,0x44515d)
 if(!d.detalle)return
 for(let i=-14;i<=14;i++)costado.caja(i*.2,-.83,.272,.072,2.56,.073,0x7c9298)
 for(const x of [-33,-31.44])for(const z of [-49.3,-56.35,-63.3,-72.23])d.esfera(x,-1.98,z,1.18,1.32,3.61,hoja)
 for(const [x,z,h] of [[-26.9,4.42,6.8],[-21.51,4.63,7.8],[-16.43,3.93,7.23],[-9,2.78,6.7],
    [8.88,3.13,6.28],[12.8,4.07,7.19],[16.3,4.02,7.32],[21.33,3.96,6.13],
    [-32.73,-5.21,6.58],[-33.6,-13.2,6.72],[-33.48,-19.32,5.75],[-32.57,-26.74,6.34]])
  d.arbol(x,z,h,'palma')
 for(const x of [-11.76,-9.74,-7.72,7.72,9.74,11.76,13.78,15.79,17.81,19.83,21.85,23.88]){
  b(x,.27,1.45,2.04,.64,1.08,terracota)
  d.esfera(x,.78,1.41,1.19,.66,.694,hoja)
 }
 for(let j=0;j<19;j++){
  const z=-1.74-j*1.52
  d.esfera(-29.53,.422+j*-.04,z,1.49,.828,1.12,j%3?0x4e7138:0x587f38)
 }
 // Monolito azul y marco de la esquina. Las letras son geometría propia.
 const r=frente(d,-30.28,1.86,-.82)
 r.caja(0,1.21,0,3.31,2.98,.47,cal)
 r.caja(0,1.31,.13,3.1,2.57,.264,terracota)
 r.caja(0,1.76,.332,2.89,1.416,.15,0x182f64)
 r.aviso(.51,1.926,.41,'DANN',1.42)
 r.aviso(.51,1.512,.41,'CARLTON',1.78)
 r.aviso(0,.698,.288,'Calle 98 # 52B-10',2.76)
 r.caja(-1.15,1.736,.431,.125,.797,.1,cal)
 for(let k=0;k<10;k++){
  const a=k*PI/10,q=a+PI/10
  r.viga(-1.15+.63*sin(a),1.744+.379*cos(a),.438,-1.15+.63*sin(q),1.744+.379*cos(q),.438,.054,cal)
 }
 r.caja(-.99,2.235,.423,.486,.07,.075,bronce)
 for(let k=-1;k<=1;k++)r.caja(-.997+.202*k,2.352,.425,.065,.12,.086,cal)
}
function dibujar(d){
 d.orientar(X,Z,A)
 torrePrincipal(d)
 torrePosterior(d)
 piscina(d)
 portico(d)
 jardin(d)
 d.orientar()
}

const x=-2954.59,z=-1479.66
export const corredor=[{
 id:'dann-carlton',n:'Hotel Dann Carlton Barranquilla',dir:'Calle 98 # 52B-10',
 x,z,a:atan2(-2938.35-x,z+1441.21),aPie:true,elevacion:-.37,
 // La cámara y todas las piezas caben en la celda (-12,-6).
 radio:48,
 // Las colisiones de las torres ya vienen con sus plantas. Completar
 // únicamente la plataforma elevada que une los dos zócalos.
 huella:[-2899.52,-1438.05,-2880.04,-1428.96,-2892.69,-1401.86,-2912.18,-1410.95],alto:3.31,
 edificio:{x:-2918.2,z:-1411.91,h:50.34,ancho:90,nombre:'Hotel Dann Carlton Barranquilla'},
 ocultar:[[-2922.7,-1441.59],[-2881.87,-1403.77]],dibujar
}]
