// Villa Castelo. Reconstrucción probable del extremo de la carrera 50.
// Cinco vistas y límites de identificación en norte/villaCastelo50.md.
const A=1.11879114,X=-4101.02981,Z=-1527.96425,piso=.192
const {cos,sin,atan2}=Math
const yeso=0xeeeae2,cal=0xfffdf5,ceniza=0xb4b1aa,gris=0x949ba0,cemento=0xa3a7a9,
 ceramica=0xe1d8ce,aluminio=0xe5e5de,alero=0xf2eee6,carbon=0x253034,agua=0x147f94,
 madera=0x53382c,hoja=0x58793c,mar=0x4074ae,turquesa=0x3493b4
const vista=(id,nombre,u,h,v,a,b,campo)=>({
 vista:id,nombre,origen:[X,Z],ojo:[X+u*cos(A)+v*sin(A),piso+h,Z-u*sin(A)+v*cos(A)],
 rumbo:atan2(sin(a-A),cos(a-A)),inclinacion:b,campo,encuadre:.46
})
export const vistasCastelo50=[
 vista('esquina-50','Piscina de esquina · posición probable',3.076,1.926,-4.729,-2.238,.299,92),
 vista('patio-50','Patio hacia la carrera 50',13.037,1.73,-1.953,-1.763,.218,90),
 vista('paso-50','Porche de la esquina',1.286,1.468,-12.266,3.144,.221,86),
 vista('sky-50','Sky Collection desde el patio',1.419,1.669,-2.097,1.879,.346,91),
 vista('balcon-50','Balcón hacia la hilera de enfrente',6.324,4.314,-16.667,.107,-.015,53)
]

// Un solo plano de agua bajo las piezas de la orilla. La jardinera
// cuadrada y la baldosa de la esquina forman el quiebre del vaso.
function vaso(d,b){
 b(1.89,-.378,-3.17,3.89,.716,6.43,ceramica)
 b(3.054,-.164,-3.933,1.828,.327,5.143,ceramica)
 b(.182,-.136,-3.846,.534,.271,4.899,ceramica)
 b(1.864,-.165,-6.297,3.771,.327,.374,ceramica)
 b(2.544,-.162,-.073,2.389,.328,.322,ceramica)
 b(3.581,-.166,-.761,.503,.332,1.257,ceramica)
 if(!d.detalle){
  b(1.296,-.031,-3.81,1.684,.011,4.589,agua)
  b(2.334,-.031,-.838,1.94,.012,1.004,agua)
  return
 }
 d.losa(1.89,piso-.015,-3.168,2.902,5.914,(g,W,H)=>{
  g.scale(W/2.902,H/5.914)
  const grad=g.createLinearGradient(.1,.42,1.654,5.406)
  grad.addColorStop(0,'#6bbcca')
  grad.addColorStop(.28,'#157989')
  grad.addColorStop(.73,'#137b8b')
  grad.addColorStop(1,'#2593a2')
  g.fillStyle=grad;g.fillRect(0,0,2.902,5.914)
  g.fillStyle='#599fb3';g.fillRect(0,0,2.902,1.17)
  g.fillStyle='#316e89';g.fillRect(1.668,.322,.953,.678)
  g.fillStyle='#78b2c7';g.fillRect(2.641,0,.265,1.16)
  // Repisa en L y contrahuella de mosaico más oscuro.
  g.fillStyle='#56a4c1';g.fillRect(0,5.388,1.724,.527);g.fillRect(0,1.148,.352,4.35)
  g.fillStyle='#164e74';g.fillRect(.351,1.15,.068,4.216);g.fillRect(.349,5.298,1.363,.091)
  for(let i=0;i<139;i++)for(let j=0;j<68;j++){
   const t=(i*13+j*29+i*j+((j*j+i)%11))%17
   g.fillStyle=t<5?'rgba(221,250,255,.24)':t>11?'rgba(3,36,81,.31)':'rgba(8,67,96,.14)'
   g.fillRect(.04268*j,.04255*i,.037,.036)
  }
 },true)
 // Desagüe de la terraza y juntas de las losas claras.
 for(const z of [-2.31,-3.97,-5.63])b(3.015,.003,z,1.71,.004,.008,0xbeb8ac)
 b(2.957,.006,-3.967,.14,.01,.14,gris)
 for(let j=-2;j<=2;j++)b(2.957+j*.019,.013,-3.967,.008,.006,.091,carbon)
}

function cerramiento(d,b){
 b(7.206,1.044,.085,14.635,3.573,.172,yeso)
 b(-.085,.926,-7.675,.176,3.282,15.472,cemento)
 b(-.082,2.516,-7.713,.217,.091,15.592,carbon)
 b(1.866,1.115,-15.38,4.095,3.632,.224,gris)
 b(14.392,1.062,-1.278,.178,3.658,2.892,cemento)
 for(const v of [-3.67,-8.33]){
  b(.017,1.156,v,.324,2.837,.485,cemento)
  b(.027,2.612,v,.426,.081,.598,carbon)
 }
 if(!d.detalle)return
 for(let j=1;j<14;j++)b(7.174,j*.204,-.006,14.211,.008,.011,0xd3d0c9)
 // Faroles de pared con base y dos varillas laterales.
 for(const [u,v,giro] of [[3.916,-.081,false],[6.935,-.081,false],[10.166,-.081,false],[.251,-3.67,true],[.251,-8.33,true]]){
  b(u,1.826,v,.133,.224,.136,0xffedc8)
  for(const y of [1.693,1.965])b(u,y,v,.181,.034,.187,carbon)
  for(const s of [-1,1])b(u+(giro?.069:s*.059),1.824,v+(giro?s*.059:-.066),.019,.264,.019,carbon)
 }
 // Discos de tres azules y repisa escalonada del muro gris.
 for(const [v,h,t] of [[-4.09,.617,0x2762ac],[-4.52,.944,0x173674],[-4.49,1.57,0x97a5db],
  [-4.939,1.836,turquesa],[-5.189,1.178,0x99a8dd],[-5.588,1.518,turquesa],[-6.095,1.766,0x9ec4e6],[-6.099,1.155,0xa2b7df]]){
  d.redondo(.026,piso+h,v,.029,.164,.164,t)
 }
 for(const [v,h] of [[-7.081,.559],[-7.311,1.005],[-7.081,1.45]]){
  b(.176,h,v,.371,.062,.662,mar)
  b(.176,h+.218,v+.304,.368,.452,.058,mar)
  d.esfera(.192,piso+h+.162,v-.119,.11,.126,.118,madera)
 }
 b(.064,.375,-2.404,.081,.618,1.748,0x7099aa)
 b(.078,.702,-2.418,.149,.066,1.931,cal)
 for(let j=0;j<9;j++){
  const z=-1.721-j*.177
  d.redondo(.115,piso+.332+.138*sin(2.07*j),z,.022,.061,.044,j%2?cal:mar)
 }
}

function carpinteria(d,b){
 // Zócalo y dos correderas que bordean la casa por la esquina.
 b(8.912,1.327,-2.486,11.041,2.893,.347,gris)
 b(3.763,1.318,-8.634,.422,2.889,12.856,gris)
 b(8.967,2.838,-1.964,11.11,.248,1.399,alero)
 b(3.474,2.824,-7.751,1.216,.201,11.396,alero)
 b(3.367,2.954,-7.751,1.191,.106,11.396,0x974934)
 b(3.535,1.283,-13.916,.624,2.921,1.712,gris)
 b(3.167,1.159,-13.069,.071,2.292,.101,aluminio)
 b(3.311,1.138,-13.063,.328,2.284,.084,0x263c44)
 for(const [a,l] of [[4.196,3.009],[7.421,5.958],[13.561,.802]]){
  b(a+l*.5,1.231,-2.302,l,2.441,.129,0x43616a)
  if(d.detalle){
   d.cristalClaro(a+l*.5,piso+1.231,-2.219,l,2.39,.033,0x87afb3)
   d.perfiles(a+l*.5,piso+1.244,-2.179,l,2.422,.075,l>4?5:3,false,aluminio)
   for(const h of [.053,2.431])b(a+l*.5,h,-2.157,l,.093,.125,cal)
  }
 }
 for(const [v,w,h,y] of [[-4.352,3.628,2.29,1.197],[-8.666,3.91,1.442,1.587]]){
  b(3.527,y,v,.107,h,w,0x344e54)
  if(!d.detalle)continue
  d.cristalClaro(3.449,piso+y,v,.043,h,w,0x84acb1)
  for(const k of [-2,-1,0,1,2])b(3.421,y,v+k*w*.246,.114,h,.057,aluminio)
  for(const s of [-1,1])b(3.431,y+s*h*.49,v,.171,.081,w,aluminio)
 }
 b(3.344,.834,-8.676,.431,.089,4.107,0x515c66)
 b(3.332,.071,-4.398,.486,.142,3.772,ceniza)
 if(!d.detalle)return
 for(const u of [5.136,8.07,11.04,13.501])b(u,2.708,-1.752,.236,.028,.207,0xfffce4)
 for(const v of [-3.87,-6.42,-8.965,-11.53])b(3.233,2.711,v,.243,.031,.214,0xfffce4)
}


// Dos alas de porcelanato con veta clara y el recuadro bajo el comedor.
// Comparten un atlas de 1,5 MiB antes de mipmaps y una sola llamada de dibujo.
function pisoComedor(T){
 const W=1024,H=384,px=new Uint8Array(W*H*4)
 let semilla=727
 const azar=()=>{semilla=Math.imul(1664525,semilla)+1013904223|0;return (semilla>>>0)/4294967296}
 const vetas=Float32Array.from({length:H},()=>azar()*14-7)
 for(let j=0;j<H;j++){
  const z=j<224?2.446*(j+.5)/224:3.73*(j-223.5)/160
  for(let i=0;i<W;i++){
   const x=10.455*(i+.5)/W,f=Math.floor(z/.307)
   const u=(x+f*.736)%1.195,v=z%.307
   const q=4*(j*W+i),onda=Math.sin(x*2.34+f*.752)
   const veta=vetas[j]+3.2*Math.cos(v*134+onda*.384)+2.5*Math.sin(x*3.83+j*.094)
   const canto=u<.012||v<.008?-32:u<.023||v<.019?11:0
   let t=197+veta+15*azar()+canto+6*Math.sin(3*f+Math.floor((x+f*.736)/1.195))
   // Los pequeños cuadrados alternan la orientación de las franjas.
   const a=(x-4.463)/.394,b=(z-.217)/.394
   if(j<224&&a>0&&a<8&&b>0&&b<5){
    const m=Math.floor(a*2),n=Math.floor(b*2),r=(m+n)%2?b:a
    const oscuro=(m+3*n)%4<2
    const raya=Math.cos(r*50.265)
    t=(oscuro?151:193)+(raya>0?17:-13)+16*azar()
    if(Math.min(a%1,b%1)<.028)t=184
   }
   px[q]=t+5;px[q+1]=t;px[q+2]=t-6;px[q+3]=255
  }
 }
 const map=new T.DataTexture(px,W,H,T.RGBAFormat)
 map.colorSpace=T.SRGBColorSpace;map.generateMipmaps=true;map.anisotropy=4
 map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;map.needsUpdate=true
 const geometria=new T.BufferGeometry()
 const puntos=[[3.836,-2.379],[14.291,-2.379],[14.291,-.01],[3.836,-.01],
  [.01,-15.253],[3.655,-15.253],[3.655,-6.512],[.01,-6.512]]
 geometria.setAttribute('position',new T.Float32BufferAttribute(puntos.flatMap(([x,z])=>[x,0,z]),3))
 geometria.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,1,.566,0,.566,
  0,.59,0,.994,.836,.994,.836,.59],2))
 geometria.setIndex([0,2,1,0,3,2,4,6,5,4,7,6]);geometria.computeVertexNormals()
 return {geometria,map}
}

// Tejido abierto de las mecedoras. Las varillas, los aros y el patín
// de madera se modelan en la misma malla, sin planos opacos de respaldo.
function mecedoras(T){
 const xyz=[],rgb=[],indices=[]
 const V=(x,y,z)=>new T.Vector3(x,y,z),arriba=V(0,1,0)
 function tubo(p,r,color,n=6){
  const t=new T.Color(color),base=xyz.length/3
  for(let i=0;i<p.length;i++){
   const a=p[i],e=p[Math.min(i+1,p.length-1)].clone().sub(p[Math.max(0,i-1)]).normalize()
   const u=V(0,0,0).crossVectors(e,Math.abs(e.y)>.95?V(1,0,0):arriba).normalize()
   const v=V(0,0,0).crossVectors(e,u)
   for(let j=0;j<n;j++){
    const b=2*Math.PI*j/n
    xyz.push(...a.clone().addScaledVector(u,r*Math.cos(b)).addScaledVector(v,r*Math.sin(b)).toArray())
    rgb.push(t.r,t.g,t.b)
    if(!i)continue
    const l=base+(i-1)*n+j,k=base+(i-1)*n+(j+1)%n
    indices.push(l,k,k+n,l,k+n,l+n)
   }
  }
 }
 for(const x of [5.345,6.543]){
  const aro=(r,h,d,f)=>Array.from({length:33},(_,i)=>{
   const a=i*Math.PI/16
   return V(x+r*Math.cos(a),h+f*Math.sin(a),d+r*.91*Math.sin(a))
  })
  const respaldo=aro(.415,.688,-.667,.275),asiento=aro(.083,.351,-.672,.006)
  tubo(respaldo,.0165,0x295e74,8);tubo(asiento,.016,carbon)
  for(let i=0;i<32;i++){
   const p=asiento[i],q=respaldo[i],u=p.clone().lerp(q,.449);u.y-=.029
   tubo([p,u,q],.0053,i%3?0x267d9d:0x4d9eb9,4)
  }
  for(const signo of [-1,1]){
   const pata=x+signo*.257
   tubo(Array.from({length:15},(_,i)=>V(pata,.037+.064*((i-7)/7)**2,-1.112+i*.064)),.026,0x964e31,8)
   for(const k of [-1,1]){
    const pie=V(pata,.055,-.666+k*.237)
    tubo([pie,V(x+signo*.061,.348,-.67+k*.041)],.014,carbon)
    tubo([pie,V(x+signo*.278,.447,-.67+k*.144)],.011,carbon)
   }
   tubo([V(pata,.447,-.814),V(pata,.442,-.522),V(x+signo*.398,.678,-.667)],.012,carbon)
  }
 }
 const geometria=new T.BufferGeometry()
 geometria.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 geometria.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 geometria.setIndex(indices);geometria.computeVertexNormals()
 return {geometria,coloresPropios:true}
}

function muebles(d,b){
 b(9.079,-.281,-1.176,10.645,.56,2.49,0xd6cebf)
 b(1.865,-.282,-10.927,3.724,.56,8.879,0xcec4b7)
 b(.702,.176,-.738,1.407,.801,1.552,0xa2c4cb)
 b(.692,.571,-.736,1.475,.073,1.611,ceramica)
 b(.692,.612,-.736,1.334,.025,1.452,0x524b36)
 for(const [u,v,h] of [[.481,-.439,3.91],[1.023,-1.052,3.75],[12.178,-.249,3.74],[.576,-9.209,3.898]]){
  d.arbol(u,v,h,'palma')
 }
 if(!d.detalle)return
 d.superficie(0,piso+.008,0,'Castelo · porcelanato del comedor',pisoComedor)
 d.superficie(0,piso,0,'Castelo · mecedoras tejidas',mecedoras)
 // Comedor de ratán y maceta.
 b(9.884,.726,-.974,1.68,.099,.801,madera)
 for(const x of [9.227,10.54])for(const v of [-.688,-1.277])b(x,.345,v,.078,.704,.078,madera)
 for(const x of [8.666,11.079]){
  const s=x<9?-1:1
  b(x,.442,-.971,.497,.086,.484,madera)
  b(x+.224*s,.669,-.971,.066,.475,.477,madera)
  for(const t of [-1,1])b(x,.202,-.973+.204*t,.391,.435,.048,madera)
 }
 d.tronco(9.88,piso+.913,-.92,.132,.132,.271,cal)
 d.esfera(9.88,piso+1.146,-.92,.258,.172,.214,hoja)
 for(const s of [-1,0,1])d.redondo(9.916+.124*s,piso+1.254,-.847,.061,.065,.049,0x9d2934)
 b(.659,.241,-10.879,1.125,.642,2.061,cemento)
 for(const k of [-1,0,1])d.mata(.569,piso+.563,-10.926+.61*k,.988,.936,hoja)
 b(.589,.428,-13.571,.73,.899,1.496,carbon)
 d.redondo(.613,piso+1.04,-13.57,.361,.185,.71,0x92252a)
}

export function patioCastelo50(d){
 d.orientar(X,Z,A)
 const b=(u,y,v,w,h,f,c)=>d.caja(u,piso+y,v,w,h,f,0,c)
 vaso(d,b)
 cerramiento(d,b)
 carpinteria(d,b)
 muebles(d,b)
 d.orientar()
}

// El lateral abierto mira hacia la carrera 50. Para el acceso y el tercer piso se conserva la altura
// de la hilera, pues la foto solo muestra el balcón del estudio.
export function balconCastelo50(d,b,v){
 b(-1.487,1.251,v,4.494,2.568,.149,0x665f55)
 b(-1.487,1.202,v+.103,4.326,2.361,.096,0xbcb9b1)
 b(2.223,1.281,v+.106,1.48,2.58,.212,madera)
 b(0,2.869,v+.494,7.782,.274,1.249,cal)
 b(-1.647,4.495,v+.426,4.417,2.995,.924,yeso)
 b(-1.542,4.629,v+.916,2.826,1.736,.117,0x455e66)
 b(2.047,4.234,v,2.873,2.454,.162,0x374f55)
 b(3.689,4.423,v+.053,.383,2.957,.231,cal)
 b(2.202,3.012,v+.571,3.35,.133,1.215,ceramica)
 d.cristalClaro(2.163,3.524,v+1.105,3.262,.902,.038,0x73aeb2)
 d.cristalClaro(3.789,3.52,v+.631,.034,.899,.945,0x78adb2)
 b(2.176,3.996,v+1.116,3.309,.061,.078,aluminio)
 b(3.791,3.996,v+.588,.066,.061,1.139,aluminio)
 b(0,5.873,v+.555,7.691,.292,1.313,cal)
 for(const u of [-1.975,1.969])b(u,7.332,v,2.418,1.726,.117,0x52636a)
 if(!d.detalle)return
 for(let j=1;j<5;j++)b(-1.49,.462*j,v+.162,4.299,.025,.019,gris)
 d.perfiles(2.051,4.248,v+.119,2.902,2.461,.08,5,false,aluminio)
 d.perfiles(-1.556,4.591,v+.997,2.814,1.718,.052,3,false,aluminio)
 b(2.062,5.504,v+.165,2.97,.116,.203,aluminio)
 b(2.07,3.105,v+.161,2.931,.068,.239,aluminio)
 for(const u of [.626,3.723])b(u,3.583,v+1.087,.047,1.062,.062,aluminio)
 // Silla de ratán, tejido sobre aros delgados y cojín redondo.
 const u=.98
 d.cojin(u,3.493,v+.562,.289,.081,.237,0xd7b18b)
 for(const k of [-1,1]){
  d.viga(u+k*.247,3.083,v+.319,u-k*.197,3.416,v+.701,.019,carbon)
  d.viga(u+k*.247,3.083,v+.701,u+k*.197,3.438,v+.291,.018,carbon)
 }
 for(let j=-3;j<=3;j++){
  const a=j*.437
  d.viga(u+.222*sin(a),3.488,v+.546-.153*cos(a),u+.301*sin(a),3.741+.251*cos(a),v+.575-.271*cos(a),.015,0xa47450)
 }
}
