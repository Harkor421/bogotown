// Mallorca, carrera 56 junto a la calle 87. Croquis y ajuste en rioMallorca.md.
// La foto de la terraza se compara desde la vista «mallorca» de la vecina Ibiza.
const {cos,sin,atan2,PI}=Math
const X=-1961.3,Z=-1263.2,A=.891
const punto=(u,v)=>[X+u*cos(A)+v*sin(A),Z-u*sin(A)+v*cos(A)]
const arena=0xe5d0ad,claro=0xeddaaf,cal=0xf5ead5,piedra=0xd9c4a7,
 loseta=0xdbcdbf,junta=0xafa397,gris=0x5d605d,metal=0x292523,vidrio=0x4f666c,
 reflejo=0x7b9ba7,azul=0x273b62,luz=0xe7be75

function mallorca(d){
 d.orientar(X,Z,A)
 const c=(x,y,z,w,h,f,t,a=0)=>d.caja(x,y,z,w,h,f,a,t)
 // El reparto de las tres cajas en la parte larga de la planta es aproximado.
 for(const [j,v] of [-13.723,-.045,13.633].entries()){
  c(-3.527,4.167,v,4.859,10.58,13.552,arena)
  c(6.451,5.678,v,15.104,13.604,13.552,arena)
  c(6.39,12.483,v,15.379,.154,13.651,cal)
  c(4.041,9.48,v,20.092,.138,13.663,cal)
  c(12.389,12.588,v,2.86,.106,13.454,piedra)
  c(4.097,.166,v,20.155,1.268,13.615,piedra)
  for(const s of [-1,1]){
   const z=v+3.316*s
   for(let k=0;k<4;k++){
    const y=1.875+k*3.079
    c(14.036,y,z,.184,1.579,3.111,vidrio)
    c(14.021,y+.266,z+s*2.346,.146,.835,1.048,gris)
    if(d.detalle){
     c(14.125,y-.854,z,.274,.129,3.236,cal)
     for(const dz of [-.788,0,.788])c(14.142,y,z+dz,.06,1.616,.083,metal)
    }
    const b=k<3?-5.994:-1.152
    if(k===0&&j===0&&s===1)continue
    if(k<3&&z>0)continue
    c(b,y,z,.143,k===3?2.184:1.706,3.683,vidrio)
    c(b-.076,y-.958,z,.25,.127,3.806,cal)
    if(d.detalle){
     d.cristalClaro(b-.107,y,z,.037,k===3?2.057:1.643,3.61,reflejo)
     for(const m of [-1.147,0,1.147])c(b-.15,y,z+m,.086,k===3?2.179:1.706,.054,metal)
     if(k===2||k===3)c(b-.166,y+.876,z,.154,.176,3.776,gris)
    }
   }
  }
 }
 for(const s of [-1,1])for(const u of [1.295,5.128,9.037,12.41]){
  for(let j=0;j<4;j++){
   const y=1.96+j*3.063,z=s*20.494
   c(u,y,z,2.276,1.628,.117,vidrio)
   if(d.detalle){
    c(u,y-.846,z+s*.052,2.464,.126,.227,cal)
    d.cristalClaro(u,y,z+s*.073,2.229,1.585,.034,reflejo)
    d.perfiles(u,y,z+s*.118,2.277,1.588,.045,2,false,gris)
   }
  }
 }
 // La L se ensancha junto a Ibiza. Se estima baja la parte que queda bajo la visual.
 c(-9.821,2.718,10.189,8.237,7.036,19.986,piedra)
 c(-9.876,6.311,10.192,8.325,.185,20.057,cal)
 c(-8.411,6.45,13.517,3.515,.122,11.838,loseta)
 for(const v of [2.245,6.414,10.581,14.752,18.174]){
  for(const y of [1.774,4.639]){
   c(-13.984,y,v,.161,1.323,2.445,vidrio)
   if(d.detalle){
    c(-14.076,y,v,.051,1.387,.083,metal)
    c(-14.009,y-.754,v,.292,.13,2.572,cal)
   }
  }
 }
 for(const x of [-11.98,-8.323])for(const y of [1.801,4.717]){
  c(x,y,.146,2.631,1.431,.181,vidrio)
  if(d.detalle)d.perfiles(x,y,.032,2.653,1.413,.036,3,false,gris)
 }

 // Terraza vista desde el interior. El tramo de muro termina en un pasamanos de sección rectangular.
 function baranda(x,z,l,giro){
  const w=giro?.168:l,f=giro?l:.168
  c(x,9.963,z,w,.743,f,claro)
  c(x,10.358,z,w+.026,.047,f+.026,cal)
  c(x,10.567,z,giro?.054:l,.065,giro?l:.054,metal)
  const n=Math.ceil(l/1.53)
  for(let k=0;k<n;k++){
   const a=(k+.5)*l/n-l*.5,u=x+(giro?0:a),v=z+(giro?a:0)
   c(u,10.462,v,.06,.206,.059,metal)
   if(d.detalle)c(u,10.383,v,.127,.028,.121,gris)
  }
 }
 const tramos=[[-15.422,9.677],[-3.896,7.423],[6.515,12.531],[16.536,7.122]]
 for(const [v,l] of tramos){
  c(-2.981,9.575,v,4.047,.079,l,loseta)
  baranda(-4.923,v,l,true)
  for(const s of [-1,1])baranda(-3.012,v+s*l*.5,3.971,false)
 }
 c(-3.036,9.566,-9.083,4.001,.084,2.976,arena)
 c(-3.315,11.022,.109,4.406,2.967,.251,arena)
 c(-3.317,12.495,.111,4.424,.142,.286,cal)
 if(d.detalle){
  // Juntas en las baldosas claras y pequeños granos en la parte que se ve desde la cámara.
  for(let i=0;i<8;i++)c(-4.712+i*.512,9.618,-15.376,.009,.012,9.43,junta)
  for(let j=0;j<18;j++)c(-2.989,9.618,-19.901+j*.523,3.717,.012,.009,junta)
  for(let k=0;k<86;k++){
   const u=-4.765+(k*.4873)%2.736,v=-13.598+(k*.3811)%2.92
   c(u,9.622,v,.013+.008*sin(k),.012,.019,k%2?junta:cal,k*.85)
  }
 }
 function toldo(x,z,w,l,h){
  c(x,h,z,w,.069,l,azul)
  for(const s of [-1,1]){
   c(x+s*w*.492,h-.044,z,.047,.061,l,metal)
   c(x,h-.044,z+s*l*.491,w,.062,.049,metal)
  }
  if(d.detalle){
   d.viga(x-w*.5,h-.047,z+l*.5,x+w*.5,h-.047,z-l*.5,.031,gris)
   c(x-w*.48,h-.172,z+l*.48,.039,.347,.039,metal)
  }
 }
 toldo(-2.585,-13.704,3.196,7.992,11.993)
 c(-2.712,11.061,-6.536,3.442,2.997,.149,arena)
 c(-2.709,12.546,-6.536,3.497,.14,.202,cal)
 toldo(-2.778,6.049,3.331,5.969,12.061)
 // Acceso orientativo en el primer tramo de la carrera 56, junto al final de la 87.
 c(-6.022,1.763,-9.419,.239,2.633,4.323,metal)
 c(-6.154,1.752,-9.421,.109,2.417,4.114,vidrio)
 for(const v of [-11.278,-10.356,-9.419,-8.481,-7.549])c(-6.248,1.798,v,.103,2.518,.074,gris)
 c(-7.536,3.239,-9.421,3.633,.294,6.312,cal)
 c(-7.485,3.036,-9.426,3.533,.146,6.155,gris)
 for(const v of [-12.311,-6.526]){
  c(-8.977,1.683,v,.269,2.838,.26,piedra)
  if(d.detalle)c(-9.094,1.762,v,.073,2.63,.153,metal)
 }
 c(-8.867,.514,-9.415,6.243,.485,5.746,piedra)
 for(let j=0;j<3;j++)c(-11.994-j*.393,.578-.096*j,-9.413,.457,.268,5.738,cal)
 for(const v of [-14.639,-4.003]){
  c(-9.006,.611,v,5.767,.938,1.298,piedra)
  for(let n=0;n<7;n++){
   const u=-11.37+n*.798
   d.esfera(u,1.203,v,.48,.336,.527,0x597146)
   if(d.detalle)d.mata(u,1.219,v,.951+.22*cos(n),n,0x6c884e)
  }
 }
 if(d.detalle){
  for(const v of [-9.677,-9.153])c(-6.321,1.828,v,.065,.648,.045,luz)
  for(const v of [-10.53,-8.31])c(-8.248,2.936,v,.245,.074,.245,luz)
 }
 d.orientar()
}

function vista(vista,nombre,u,h,v,a,b,inclinacion,campo){
 const [x,z]=punto(u,v),[i,j]=punto(a,b)
 return {vista,nombre,origen:[X,Z],ojo:[x,h,z],rumbo:atan2(i-x,z-j),inclinacion,campo}
}
const [x,z]=punto(-16.763,-9.414),[a,b]=punto(-5.98,-9.413)
export const rioMallorca=[{
 id:'riomar-mallorca',n:'Edificio Mallorca',dir:'Carrera 56 #87-06 · Riomar',x,z,
 a:atan2(a-x,z-b),radio:178,elevacion:-.381,ocultar:[[X,Z]],dibujar:mallorca,
 alturaJuego:12.48,pisosJuego:4,alto:12.641,
 edificio:{x:X,z:Z,h:12.48,ancho:41.2,nombre:'Edificio Mallorca',encuadre:.481},
 fuente:'https://lonjaradar.com/f/732590a431cd53a5/d23ab3ae9a523ad926128b0d975645d68fb6e08c.webp',
 alcance:'Cuatro niveles y tres bloques según el registro. Terraza probable con baranda oscura y toldo azul. Entrada, volumen bajo y demás fachadas sin vista directa.',
 perspectivas:[
  vista('terraza','Terraza y pasamanos',-3.339,11.072,-13.812,-4.892,-10.625,.391,54),
  vista('toldo','Toldo y junta de terrazas',-10.929,13.14,-12.732,-3.157,-13.679,.19,49),
  vista('planta','Esquina de la 56 y la 87',-27.891,24.453,-15.1,2.331,-1.095,.506,46)
 ]
}]
