// Terraza hacia la calle 100. El eje local X va de la baranda a la pared.
// El borde de la losa parte de la novena repetición del volumen de Sunset.
const ancho=2.548,fondo=10.507
function mosaico(T){
 const canvas=document.createElement('canvas')
 canvas.width=512;canvas.height=2048
 const g=canvas.getContext('2d')
 g.fillStyle='#83664b';g.fillRect(0,0,512,2048)
 const paleta=['#cfac88','#c4a080','#caa88c','#d0b397','#d8ba98','#ba9672','#b4977c']
 let seed=71265
 const r=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
 for(let i=0;i<6;i++)for(let j=0;j<24;j++){
  const x=i*512/6,y=j*512/6
  g.save();g.translate(x+512/12,y+512/12)
  if((i+j)%2)g.rotate(Math.PI/2)
  g.translate(-512/12,-512/12)
  for(let k=0;k<6;k++){
   const v=k*512/36
   g.fillStyle=paleta[Math.floor(r()*paleta.length)]
   g.fillRect(1,v+.86,83.42,13.96)
   for(let n=0;n<8;n++){
    const a=v+1.61+11.74*r(),u=1.5+r()*36
    g.strokeStyle=n%3?'rgba(64,39,22,.15)':'rgba(253,229,187,.34)'
    g.lineWidth=.33+.92*r();g.beginPath();g.moveTo(u,a)
    g.bezierCurveTo(u+8,a+2*r(),65,a-2*r(),83-r()*23,a);g.stroke()
   }
  }
  g.restore()
 }
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return {geometria:new T.PlaneGeometry(ancho,fondo).rotateX(-Math.PI/2),map}
}

// Mantel curvo sobre el borde de la mesa. El frente tiene un dobladillo
// calado de tela cruda. Un solo objeto comparte luz y sombra entre caras.
function mantel(T){
 const p=[],idx=[],rgb=[],tinta=new T.Color()
 function tira(nivel){
  const [x,y,z]=nivel
  for(let i=0;i<=24;i++){
   const u=i/24,f=Math.sin(u*11*Math.PI)*.009
   p.push(x+z*f,y-.019*z*Math.cos(20*Math.PI*u),1.521*(u-.5))
   tinta.set(i%3?0xd7d3c0:0xe4decf)
   tinta.toArray(rgb,rgb.length)
  }
 }
 const filas=[[-.444,.47,1],[-.429,.676,.6],[-.427,.775,.3],[-.411,.803,.1],[-.373,.811,0],[.422,.811,0]]
 for(const v of filas)tira(v)
 for(let j=0;j<filas.length-1;j++)for(let i=0;i<24;i++){
  const a=j*25+i,b=a+25
  idx.push(a,a+1,b,b,a+1,b+1)
 }
 const geometria=new T.BufferGeometry()
 geometria.setAttribute('position',new T.Float32BufferAttribute(p,3))
 geometria.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 geometria.setIndex(idx);geometria.computeVertexNormals()
 return {geometria,coloresPropios:true}
}
export function penthouse(d,desnivel){
 const Y=32.964+desnivel
 const b=(x,y,z,w,h,f,c)=>d.caja(x,y+Y,z,w,h,f,0,c)
 const v=(x,y,z,a,h,r,l,c)=>d.viga(x,y+Y,z,a,h+Y,r,l,c)
 const sal=0xf1ede4,blanco=0xf2f0e7,arena=0xccc3ae,antracita=0x343735,gris=0x9b9d99
 b(1.263,-.121,-5.21,2.839,.229,10.834,sal)
 b(0,.209,-5.251,.153,.476,10.515,arena)
 b(1.261,.209,-fondo,2.666,.474,.172,sal)
 b(.014,1.219,-5.251,.087,.077,10.515,gris)
 b(1.261,1.219,-fondo,2.643,.083,.084,gris)
 b(ancho+.122,1.472,-4.743,.239,3.008,7.71,blanco)
 b(2.596,1.187,-4.412,.201,2.385,1.617,0x76736a)
 b(2.485,1.154,-4.412,.063,2.263,1.497,0x486060)
 b(1.216,2.934,-4.168,2.724,.153,9.264,sal)
 if(!d.detalle){
  b(0,.821,-5.251,.04,.764,10.486,0x73a6a5)
  b(1.261,.816,-fondo,2.629,.771,.042,0x90acae)
  return
 }
 d.superficie(1.274,Y+.004,-5.253,'Sunset · parquet de terraza',mosaico)
 d.cristalClaro(.004,Y+.826,-5.246,.022,.759,10.486,0x669f9e)
 d.cristalClaro(1.273,Y+.826,-fondo,2.511,.759,.023,0x669f9e)
 for(let i=0;i<=9;i++)b(.003,.812,-i*fondo/9,.029,.779,.032,i%3===0?gris:antracita)
 b(1.181,.814,-fondo,.023,.762,.029,gris)
 b(2.489,.078,-6.895,.066,.161,3.402,arena)
 b(2.416,.032,-4.436,.242,.064,1.634,arena)
 b(2.231,.017,-4.793,.467,.028,.689,antracita)
 // Corredera y reja plegable. Tres hileras de rombos.
 for(let i=0;i<=8;i++){
  const z=-5.155+i*.187
  b(2.429,1.147,z,.032,2.231,.018,i%4?gris:sal)
  if(!i)continue
  for(let j=0;j<3;j++){
   const h=.118+j*.714
   v(2.387,h,z-.187,2.387,h+.592,z,.008,gris)
   v(2.387,h,z,2.387,h+.592,z-.187,.008,gris)
  }
 }
 // Vigas en diagonal debajo del alero. Se conservan los huecos entre ellas.
 b(.051,2.674,-4.024,.193,.347,9.527,0xe5dcc8)
 b(2.471,2.704,-4.182,.193,.348,9.23,arena)
 for(const z of [-.411,-3.275,-6.038,-8.639])
  b(1.243,2.689,z,2.54,.351,.197,0xd7d0c4)
 for(const [z,k] of [[-1.23,-3.257],[-3.41,-5.965],[-8.579,-6.119]]){
  const a=Math.atan2(z-k,2.39)
  d.caja(1.254,Y+2.693,(z+k)*.5,Math.hypot(z-k,2.39),.279,.164,a,arena)
 }
 // Dos faroles y el mueble bajo en el extremo abierto de la terraza.
 for(const z of [-3.014,-6.741]){
  b(2.497,2.236,z,.072,.168,.102,antracita)
  b(2.43,2.22,z,.144,.024,.023,antracita)
  b(2.377,2.119,z,.107,.16,.121,0xf5d798)
  for(const s of [-1,1]){
   b(2.377,2.119+.092*s,z,.131,.029,.149,antracita)
   b(2.328,2.119,z+.058*s,.015,.175,.015,antracita)
  }
 }
 b(2.008,.309,-7.336,.911,.587,1.187,0x363432)
 b(2.006,.629,-7.337,.931,.059,1.236,0x666059)
 for(let j=0;j<5;j++)b(1.553,.11+j*.11,-7.336,.017,.018,1.164,0x252324)
 b(2.042,.761,-2.904,.826,.074,1.501,arena)
 d.superficie(2.047,Y,-2.904,'Sunset · mantel',mantel)
 b(2.048,.616,-2.143,.832,.378,.012,0xded9c7)
 for(const s of [-1,1])for(const j of [-1,1])
  v(2.042+s*.345,.017,-2.904+j*.635,2.042-s*.254,.741,-2.904+j*.635,.026,antracita)
 // Remate redondeado del pasamanos y desagüe del piso.
 v(0,1.228,-.022,0,1.228,-10.504,.048,0xbdbcb5)
 v(0,1.228,-10.504,2.532,1.228,-10.504,.048,0xbdbcb5)
 b(1.267,.011,-4.836,.115,.012,.115,gris)
 for(const x of [-.034,0,.034])b(1.267+x,.019,-4.836,.013,.004,.082,antracita)
}
