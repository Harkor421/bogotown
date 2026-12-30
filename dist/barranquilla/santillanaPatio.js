// Santillana Club House, 99 entre 56 y 57. Contraste entre planta,
// cartografía y galerías de Davivienda y Bienco en norte/santillanaPatio.md.
import {cota} from './terreno.js'
import {ejeSantillana,puntoSantillana as punto,nivelPatio} from './santillanaSuelo.js'

const {sin,cos,PI,atan2,hypot,ceil}=Math
const lados=[-1,1],blanco=0xf4f0e7,piedra=0xdad0bf,base=0xb8a88e,acero=0xb8c9ce,
 madera=0x57352a,cafe=0x734633,azul=0x224b7f,cielo=0x1585b6,rojo=0xbe3c33,sol=0xf0b339
const mayor=[[19.98,-28.66],[28.03,-28.66],[28.03,-44.27],[18.65,-44.27],
 [18.65,-36.14],[18.69,-35.34],[18.97,-34.29],[19.48,-33.11],
 [19.83,-32.25],[20.06,-31.37],[20.19,-30.41],[20.17,-29.56]]
const menor=[[16.78,-23.38],[28.03,-23.38],[28.03,-28.24],[19.98,-28.24],
 [19.69,-27.53],[19.27,-26.86],[18.71,-26.25],[17.18,-25.06],[16.78,-24.62]]
const spa=Array.from({length:28},(_,i)=>[17.38+1.32*cos(i*PI/14),-29.73+1.32*sin(i*PI/14)])
const vasos=[mayor,menor,spa]
// La misma curva determina el borde visible y la colisión peatonal.
// Baldosa de piedra con juntas oscuras, borde de granito y reflejos de agua.
function pintar(g,W,H){
 g.save()
 g.scale(W/19.4,H/27);g.translate(-10.6,48)
 g.fillStyle='#a79889';g.fillRect(10.6,-48,19.4,27)
 const tonos=['#dfd5c7','#e3dacc','#ded2c2','#e7ddcd']
 for(let i=0;i<39;i++)for(let j=0;j<54;j++){
  g.fillStyle=tonos[(i*i+j*3+i*j)%4]
  g.fillRect(10.612+i*.5,-47.989+j*.5,.481,.478)
 }
 g.fillStyle='#aca092'
 for(let i=0;i<8;i++)g.fillRect(10.58+i*2.5,-48,.093,27)
 for(let i=0;i<11;i++)g.fillRect(10.6,-47.566+i*2.5,19.4,.125)
 function borde(p){
  g.beginPath()
  for(const [i,v] of p.entries())g[i?'lineTo':'moveTo'](...v)
  g.closePath()
 }
 g.lineJoin='round'
 for(const [color,w] of [['#a59a8e',1.75],['#e5d7c0',1.11]])for(const p of vasos){
  borde(p);g.lineWidth=w;g.strokeStyle=p===spa&&w<1.7?'#f6f5ef':color;g.stroke()
 }
 for(const [i,p] of vasos.entries()){
  g.save();borde(p);g.clip()
  const agua=i===2?g.createRadialGradient(17.38,-29.73,.23,17.38,-29.73,1.32):
   g.createLinearGradient(21,-26,27,-43)
  agua.addColorStop(0,['#47cadd','#a1d9db','#259dbb'][i])
  agua.addColorStop(.55,['#40d3e9','#71b8ca','#96d5db'][i])
  agua.addColorStop(1,['#2cb5d2','#5fbbca','#44b1c6'][i])
  g.fillStyle=agua;g.fillRect(15.65,-45,13,22)
  g.beginPath()
  for(let u=16;u<28.43;u+=.168){g.moveTo(u,-45);g.lineTo(u,-23)}
  for(let v=-45;v<-23;v+=.168){g.moveTo(16,v);g.lineTo(28.43,v)}
  g.strokeStyle='rgba(49,127,157,.23)';g.lineWidth=.012;g.stroke()
  for(const k of lados){
   g.beginPath()
   for(let v=-44.86;v<-23;v+=.238){
    for(let j=0;j<=108;j++){
     const u=15.73+.123*j
     g[j?'lineTo':'moveTo'](u+.12*sin(4*u+2*v),v+.089*cos(4.7*u+k*6*v)+.045*sin(7.1*v+8.1*u))
    }
   }
   g.strokeStyle=i?'rgba(223,255,247,.09)':'rgba(219,255,249,.18)'
   g.lineWidth=.029;g.stroke()
  }
  borde(p)
  for(const [c,w] of [['#004e761d',.55],['#155f868c',.235],['#176378',.124]]){
   g.strokeStyle=c;g.lineWidth=w;g.stroke()
  }
  g.restore()
 }
 g.restore()
}
function piscina(d,h){
 const b=(u,y,v,w,t,l,c)=>d.caja(u,h+y,v,w,t,l,0,c)
 b(20.3,-.925,-34.5,19.4,1.85,27,base)
 if(d.detalle)d.losa(20.3,h+.022,-34.5,19.4,27,pintar,true)
 else{
  b(20.3,.012,-34.5,19.4,.024,27,piedra)
  b(23.35,.036,-37.82,9.36,.024,12.89,0x32bed9)
  b(24,.036,-30.987,8.06,.024,4.72,0x32bed9)
  b(22.77,.036,-25.79,10.51,.024,4.84,0x92d0d6)
  d.tronco(17.38,h+.042,-29.73,1.37,1.37,.041,0x60becb)
 }
 b(23.997,.055,-28.45,8.19,.076,.416,piedra)
 for(const [u,v,k] of [[28.05,-29.52,1],[18.64,-43.08,-1]]){
  for(const s of lados){
   const z=v+.282*s
   let x=u+.623*k,y=.026
   for(let i=1;i<=7;i++){
    const a=i*PI/7,X=u+(.15+.473*cos(a))*k,Y=.026+.591*sin(a)
    d.viga(x,h+y,z,X,h+Y,z,.031,acero);x=X;y=Y
   }
   d.tronco(u+.623*k,h+.056,z,.091,.091,.074,acero)
  }
 }
 for(const u of [25.88,26.77]){
  b(u,.259,-46.28,.653,.092,1.582,madera)
  for(const k of lados){
   b(u+k*.253,.127,-46.28,.067,.238,1.288,madera)
   d.viga(u+k*.283,h+.253,-46.87,u+k*.283,h+.808,-47.32,.043,madera)
  }
  if(d.detalle)for(let i=0;i<8;i++)b(u,.307+i*.067,-46.918-i*.054,.65,.04,.042,cafe)
 }
}
function cerca(d,h,x,z,X,Z){
 const l=hypot(X-x,Z-z),a=atan2(z-Z,X-x),n=ceil(l/2.26)
 for(const y of [.208,1.177])d.caja((x+X)/2,h+y,(z+Z)/2,l,.068,.061,a,blanco)
 for(let i=0;i<=n;i++){
  d.caja(x+(X-x)*i/n,h+.618,z+(Z-z)*i/n,.075,1.212,.076,a,blanco)
  if(i<n)d.verja(x+(X-x)*(i+.5)/n,h+.678,z+(Z-z)*(i+.5)/n,l/n,.977,.031,a,blanco)
 }
}
function pergola(d,h){
 const b=(x,y,z,w,t,f,c=madera)=>d.caja(x,h+y,z,w,t,f,0,c)
 for(const k of lados){
  const u=13.39+k*2.174
  b(u,2.715,-35.59,.182,.231,13.26)
  b(13.39+k*2.634,2.703,-35.59,.124,.117,13.59,blanco)
  for(let i=-2;i<=2;i++){
   const v=-35.59+i*3.149
   b(u,.238,v,.315,.431,.327,0x968979)
   b(u,1.544,v,.16,2.238,.158)
   if(k>0)b(13.39,2.691,v,4.457,.165,.139)
   d.viga(u,h+2.777,v,13.39,h+3.697,v,.101,madera)
   if(d.detalle)d.viga(u,h+2.212,v,u-k*.53,h+2.691,v,.06,madera)
  }
  b(13.39+k*2.631,1.389,-29.48,.082,2.685,.083,blanco)
  // Caballetes de teja curva sobre dos faldones de madera.
  const n=d.detalle?75:33
  for(let j=0;j<n;j++){
   const z=-42.243+j*13.306/(n-1)
   d.viga(13.39,h+3.836,z,13.39+k*2.625,h+2.87,z,d.detalle?.112:.253,
    [0xa6573e,0xb46248,0x9d5038,0xb97056][j%4])
  }
 }
 d.viga(13.39,h+3.876,-42.33,13.39,h+3.876,-28.82,.127,0xb4684b)
 if(!d.detalle)return
 for(const z of [-31.34,-34.45,-37.63]){
  b(13.07,.774,z,1.034,.067,1.047)
  for(const k of lados)for(const j of lados)b(13.07+k*.396,.404,z+j*.387,.062,.686,.066)
  for(const k of lados){
   b(13.07+k*.951,.446,z,.475,.056,.527)
   for(const j of lados){
    const v=z+j*.19
    d.viga(13.07+k*.733,h+.07,v,13.07+k*1.32,h+.94,v,.038,madera)
    d.viga(13.07+k*1.181,h+.07,v,13.07+k*.757,h+.439,v,.035,madera)
   }
   b(13.07+k*1.284,.854,z,.068,.126,.511)
  }
 }
 b(14.01,.288,-40.37,1.855,.388,.847,madera)
 b(14.01,.537,-40.37,1.886,.177,.863,0x305079)
}
function juegos(d,h){
 const b=(x,y,z,w,t,f,c)=>d.caja(x,h+y,z,w,t,f,0,c)
 b(14.874,-1.856,-53.062,9.083,3.723,10.123,0xb87960)
 // El acceso al patio se estrecha junto a la curva de la vía privada.
 b(15.624,-1.856,-59.392,7.583,3.723,2.55,0xb87960)
 b(16.008,-1.856,-62.719,6.814,3.723,4.12,0xb87960)
 b(16.657,-1.856,-65.485,5.518,3.723,1.427,0xb87960)
 b(14.59,-.052,-45.96,7.896,.166,4.076,0xb87960)
 b(15.08,.021,-50.75,5.62,.071,14.012,0x618345)
 for(const s of lados){
  b(15.08+2.817*s,.113,-50.756,.132,.149,14.118,0x9c8b76)
  b(15.08,.117,-50.756+7.004*s,5.746,.165,.117,0x9c8b76)
 }
 b(11.54,.216,-52.683,1.079,.669,9.48,0xd3beac)
 b(11.54,.585,-52.683,1.196,.103,9.591,piedra)
 for(let i=0;i<19;i++)d.mata(11.52,.598+h,-48.29-i*.481,.66+.08*sin(i),i*.89,i%3?0xaca43a:0xbc8535)
 for(const k of lados){
  const x=15.09+k*1.7,col=k===1?cielo:rojo
  b(x,1.314,-48.29,1.186,.145,1.249,madera)
  d.tejado(x,h+2.504,-48.29,1.493,.547,1.416,0xbf5260)
  for(const s of lados)for(const t of lados)b(x+s*.523,1.33,-48.29+t*.546,.116,2.459,.117,madera)
  for(const s of lados){
   b(x+s*.437,1.726,-48.905,.204,.85,.092,sol)
   b(x,2.453,-48.29+s*.572,1.142,.214,.094,sol)
   for(let i=-2;i<=2;i++)b(x+i*.253,2.648,-48.29+s*.572,.148,.184,.096,sol)
   for(const t of lados)b(x+s*.523,.197,-48.29+t*.546,.138,.345,.147,0x2873a1)
  }
  b(x,1.743,-47.73,1.001,.871,.082,cielo)
  b(x,.925,-47.719,1.007,.745,.078,sol)
  b(x+k*.542,1.719,-48.285,.088,.862,1.026,cielo)
  if(k>0)b(x+k*.542,.917,-48.283,.087,.741,1.044,sol)
  else for(let i=0;i<3;i++)b(x+k*.548,.327+i*.307,-48.284,.151,.12,.887,rojo)
  for(let i=0;i<=13;i++){
   const t=i/13,u=-48.94-t*2.07,y=1.356-1.039*t*t*(3-2*t)
   b(x,y,u,.684,.156,.206,col)
   for(const s of lados)b(x+s*.35,y+.073,u,.091,.23,.175,col)
  }
  for(const s of lados)d.viga(15.16+s*.944,h+.094,-53.747+k*1.394,15.16,h+2.56,-53.747+k*1.394,.074,madera)
  for(const s of lados)d.viga(15.16,h+.528,-53.747+k*.662+s*.194,15.16,h+2.567,-53.747+k*.662+s*.194,.014,acero)
  b(15.16,.514,-53.747+k*.662,.33,.076,.493,0x24644e)
 }
 d.viga(13.961,h+1.86,-48.28,16.293,h+1.86,-48.28,.485,0xef902b)
 d.viga(15.16,h+2.572,-52.21,15.16,h+2.572,-55.31,.083,madera)
 // Balancín de resorte visible en primer plano desde el extremo de la cancha.
 if(d.detalle){
  const azulOscuro=0x275573
  b(16.99,.082,-57.012,.439,.063,.416,azulOscuro)
  let prev
  for(let i=0;i<=40;i++){
   const t=i/40,a=PI*10*t
   const p=[17.023-.348*t+.104*cos(a),h+.109+.393*t+.071*cos(a),-57.01+.122*sin(a)]
   if(prev)d.viga(...prev,...p,.02,azulOscuro)
   prev=p
  }
  d.viga(16.441,h+.243,-57.01,16.946,h+.896,-57.01,.098,0x453530)
  for(const [x,y] of [[16.451,.376],[16.579,.625]]){
   d.viga(x,h+y,-57.01,x-.324,h+y+.249,-57.01,.036,acero)
   d.viga(x-.324,h+y+.249,-57.189,x-.324,h+y+.249,-56.831,.038,0x9a4f36)
  }
  // Pisadas en el césped y despiece de la acera de adoquín.
  for(const [u,v] of [[16.09,-56.85],[15.473,-55.93],[15.34,-54.742]]){
   b(u,.095,v,.448,.07,.268,v===-56.85?0x37868f:0x435639)
  }
  for(let j=0;j<73;j++){
   const lo=j<6?13.902:j<22?12.602:j<32?11.834:10.338
   b((lo+19.384)*.5,.016,-66.14+j*.251,19.384-lo,.017,.01,0x9e6852)
  }
  for(let j=0;j<17;j++){
   const u=10.46+j*.541,v=u<11.83?58.119:u<12.602?60.66:u<13.901?64.775:66.193
   b(u,.017,-(v+48)*.5,.011,.018,v-48,0x9e6852)
  }
 }
 for(const [x,z] of [[11.55,-51.7],[18.71,-46.17],[29.74,-45.13],[29.76,-28.24]]){
  d.tronco(x,h+1.778,z,.051,.051,3.496,blanco)
  for(const s of lados){
   d.viga(x,h+3.494,z,x+.372*s,h+3.394,z,.033,blanco)
   d.redondo(x+.364*s,h+3.304,z,.138,.109,.139,blanco)
  }
 }
}
// El borde de la cancha coincide con los lados de c32378. Conservar
// la orientación propia de la pieza, ligeramente oblicua al patio.
const cancha=[-2792.25,-1769.2,-1.9456]
// En la vista desde el costado aparecen las marcas superpuestas de dos
// deportes. La imagen se genera en coordenadas locales de la placa.
function pintarCancha(g,W,H){
 g.scale(W/9.235,H/17.491);g.translate(4.6175,8.7455)
 g.fillStyle='#285495';g.fillRect(-4.62,-8.75,9.24,17.5)
 const blanco='#e9e9db',amarillo='#f1ab2f'
 function linea(c,w,x,z,u,v){
  g.beginPath();g.moveTo(x,z);g.lineTo(u,v);g.strokeStyle=c;g.lineWidth=w;g.stroke()
 }
 function circulo(c,w,x,z,r,desde=0,hasta=2*PI){
  g.beginPath();g.arc(x,z,r,desde,hasta);g.strokeStyle=c;g.lineWidth=w;g.stroke()
 }
 g.fillStyle='#3c575e'
 for(const s of lados){
  g.save();g.scale(1,s)
  g.beginPath();g.arc(0,-8.049,4.16,0,PI)
  g.arc(0,-8.049,2.894,PI,0,true);g.fill()
  circulo(blanco,.081,0,-8.049,4.146,0,PI)
  circulo(amarillo,.091,0,-8.049,2.913,0,PI)
  g.fillRect(-4.62,-8.75,9.24,.706)
  for(const k of lados){
   g.fillRect(k<0?-4.62:4.097,-8.11,.523,8.11)
   linea(amarillo,.092,k*4.062,-8.06,k*4.062,.01)
   linea(blanco,.064,k*1.362,-8.059,k*1.362,-4.74)
   linea(blanco,.065,k*4.372,-8.313,k*4.372,.002)
  }
  linea(blanco,.066,-4.42,-8.319,4.43,-8.319)
  linea(amarillo,.111,-4.079,-8.056,4.079,-8.056)
  linea(blanco,.064,-1.362,-4.741,1.362,-4.741)
  circulo(blanco,.067,0,-4.731,1.178)
  g.restore()
 }
 linea(blanco,.071,-4.38,0,4.38,0)
 circulo(amarillo,.088,0,0,1.239)
 let estado=121
 const r=()=>((estado=Math.imul(1664525,estado)+1013904223)>>>0)/4294967296
 for(let i=0;i<12416;i++){
  g.fillStyle=i%53===0?'#d1d3c579':i%2?'#1a1d2b24':'#cbbfa017'
  g.fillRect(r()*9.24-4.62,r()*17.5-8.75,r()*.043+.008,r()*.067+.01)
 }
}
function deporte(d,nivel){
 const y=nivel-cota(cancha[0],cancha[1])+.526
 d.orientar(...cancha)
 const b=(x,h,z,w,t,f,c,a=0)=>d.caja(x,h+y,z,w,t,f,a,c)
 b(0,-1.918,0,9.239,3.796,17.515,0xc7b6a3)
 b(0,-.015,0,9.235,.06,17.491,0x285495)
 if(d.detalle)d.losa(0,y+.078,0,9.235,17.491,pintarCancha)
 for(const s of lados){
  b(4.102*s,.023,0,.056,.015,16.107,sol)
  b(0,.023,8.053*s,8.237,.015,.053,sol)
  b(0,.024,6.371*s,2.742,.016,3.288,0x427198)
  for(const k of lados){
   b(k*1.364,.038,6.371*s,.052,.018,3.29,blanco)
   b(k*1.438,1.012,7.49*s,.061,1.974,.064,blanco)
   d.viga(k*1.438,y+1.989,s*7.49,k*1.438,y+.039,s*8.049,.029,blanco)
  }
  b(0,.04,4.738*s,2.739,.018,.057,blanco)
  b(0,1.992,7.49*s,2.93,.062,.067,blanco)
  b(0,1.709,8.169*s,.117,3.367,.117,azul)
  b(0,3.249,7.698*s,.087,.076,.986,azul)
  b(0,3.298,7.163*s,1.537,1.058,.089,0xcbd8db)
  b(0,3.298,7.107*s,1.417,.941,.031,0x45516a)
  for(const k of lados){
   b(.299*k,3.144,7.08*s,.032,.406,.046,blanco)
   b(0,3.144+k*.199,7.08*s,.628,.03,.043,blanco)
  }
  if(d.detalle)for(let i=0;i<12;i++){
   const a=i*PI/6,A=a+PI/6
   d.viga(.227*cos(a),y+2.937,6.833*s+.226*sin(a),.227*cos(A),y+2.937,6.833*s+.226*sin(A),.024,rojo)
  }
 }
 b(0,.027,0,8.2,.021,.054,blanco)
 for(const s of lados)for(const lado of [false,true]){
  const l=lado?17.426:9.16,m=lado?8:4,v=lado?4.575*s:8.709*s
  const marco=(u,h,w,t,r,c)=>d.caja(lado?v:u,y+h,lado?u:v,lado?r:w,t,lado?w:r,0,c)
  marco(0,.509,l,.985,.132,0x35363a)
  for(const h of [1.026,2.157,4.092])marco(0,h,l,.048,.071,azul)
  for(let i=0;i<=m;i++){
   const u=l*(i/m-.5)
   marco(u,2.107,.074,4.123,.071,azul)
   if(i===m||!d.detalle)continue
   const a=lado?PI*.5:0,U=u+l/(2*m)
   d.verja(lado?v:U,y+2.559,lado?U:v,l/m,3.069,.016,a,azul)
  }
  if(d.detalle)for(let j=1;j<19;j++)marco(0,.986+j*.167,l,.014,.017,azul)
 }
}
const [xJ,zJ]=punto(14.963,-64.206)
const [x,z]=punto(24.49,-21.5),[X,Z]=punto(19.4122,-53.5628)
const rect=(a,b,c,d)=>[...punto(a,b),...punto(a,d),...punto(c,d),...punto(c,b)]
export const santillanaPatio={
 id:'buena-santillana-piscina',n:'Santillana · Piscina y cancha',dir:'Calle 99 #56-48 · Patio',
 x,z,a:atan2(X-x,z-Z),elevacion:.222,radio:84,
 perspectivas:[
  {vista:'juegos',nombre:'Desde los juegos',origen:punto(22,-33),
   ojo:[xJ,1.654,zJ],
   rumbo:PI-ejeSantillana[2]+.039,inclinacion:.163,campo:59},
  {vista:'terraza',nombre:'Terraza de las piscinas',origen:punto(22,-33),
   ojo:[x,1.938,z],rumbo:atan2(X-x,z-Z),inclinacion:.263,campo:54}
 ],
 fuente:'https://bienesalalcancedetodos.davivienda.com/inmuebles-de-vivienda/apartamentos-000000003652',
 alcance:'Fotos de Davivienda y Bienco, planta de Marval. Medidas estimadas. Uso del basamento sin verificar',
 ocultar:[[-2792.2,-1769.2]],alto:1.24,pisosJuego:0,alturaJuego:4.8,
 solidos:[...vasos.map(p=>p.flatMap(([u,v])=>punto(u,v))),
  [-2798.7,-1776.7,-2802.1,-1768.1,-2785.8,-1761.7,-2782.4,-1770.3],
  rect(29.91,-21,30.04,-48),rect(10.6,-43.84,18.64,-43.98),
  rect(18.51,-43.84,18.64,-47.97),rect(18.53,-48,29.31,-51.45),
  rect(10.38,-47.98,10.59,-58.08),rect(10.42,-58.02,19.39,-58.18),
  rect(11.02,-47.94,12.08,-57.46),rect(12.78,-47.69,17.44,-50.89),
  rect(11.83,-58.132,12.56,-60.65),rect(12.58,-60.65,13.81,-64.74),rect(13.91,-64.76,19.38,-66.16),
  rect(14.15,-52.31,16.17,-55.27),rect(16.113,-56.812,17.158,-57.194),rect(11.79,-30.75,14.34,-31.92),
  rect(11.79,-33.86,14.34,-35.04),rect(11.79,-37.05,14.34,-38.2)],
 dibujar(d){
  const nivel=nivelPatio(cota)+.105,h=nivel-cota(ejeSantillana[0],ejeSantillana[1])
  d.orientar(...ejeSantillana)
  piscina(d,h);pergola(d,h)
  cerca(d,h,29.955,-21,29.955,-48)
  cerca(d,h,10.69,-43.92,18.57,-43.92)
  cerca(d,h,18.57,-43.92,18.57,-48)
  for(let i=0;i<3;i++)d.caja(23.92,h-.782+i*.165,-48.183-i*.344,10.783,1.901,.348,0,piedra)
  d.caja(23.92,h-1.464,-50.421,10.781,3.961,2.794,0,piedra)
  juegos(d,h)
  deporte(d,nivel)
  d.orientar()
 }
}
