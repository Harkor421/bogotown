import {emblema} from './marcas.js'
// Villa Country, Barranquilla. Contornos de la Gerencia de Gestión Catastral.
// Hitos y escala de las fotos de Tenco y Corev. Véase VILLA_COUNTRY.md.
import {taller,textura} from './buenavista.js'

function lote(catastro,x,z,w,d,a,h,huella){
 return {catastro,pieza:1,tipo:'comercio',pisos:4,semilla:catastro,frente:0,x,z,w,d,a,h,huella}
}
export const villaCountry=lote(40527,-683.01,-468.85,100,95.7,-0.33,21.8,[
  -696.5,-425.0,-658.9,-411.4,-655.7,-420.7,-647.7,-417.8,-630.7,-467.4,-637.4,-472.3,
  -636.7,-474.4,-639.0,-476.5,-665.5,-496.0,-665.9,-495.3,-670.3,-496.9,-669.8,-500.5,
  -677.9,-506.4,-678.3,-505.1,-710.9,-529.0,-719.8,-515.8,-719.3,-515.5,-720.3,-513.8,
  -715.4,-509.9,-714.2,-511.7,-695.8,-498.3,-695.3,-495.3,-696.0,-491.2,-699.1,-482.4,
  -689.5,-480.2,-689.7,-479.5,-681.0,-476.8,-682.3,-473.3,-679.6,-472.3,-682.8,-463.4,
  -685.9,-464.5,-685.3,-466.2,-691.0,-468.3,-693.9,-460.2,-689.2,-458.5,-691.7,-451.5,
  -687.7,-449.7,-696.1,-452.8,-695.7,-455.2,-702.1,-457.5,-708.2,-440.3,-736.4,-451.3,
  -739.1,-443.5,-733.0,-436.7,-697.2,-423.1,
 ])
export const villas=[villaCountry,
 lote(40525,-718.60,-474.01,24,27.7,-1.91,14.4,[
  -727.0,-489.6,-735.6,-467.2,-710.2,-458.4,-701.6,-480.8,
 ]),
 lote(40524,-690.42,-472.81,12,3,1.23,16,[
  -689.8,-479.0,-693.8,-467.7,-692.1,-467.0,-689.8,-473.6,-688.7,-473.2,-687.7,-476.0,
  -688.1,-476.2,-687.4,-478.1,
 ]),
 lote(40526,-694.79,-460.75,11.16,3,1.23,16,[
  -694.3,-466.5,-698.04,-456.17,-695.66,-455.31,-693.5,-459.8,-694.7,-460.2,-692.6,-465.9,
 ])
]

const blanco=0xfffdf6,marfil=0xe7d9c1,hueso=0xddd2bd,piedra=0xb8a189,
 acero=0xc4cdd2,gris=0x879099,grafito=0x343c42,sombra=0x232e31,
 carmin=0xbc1630,rojo=0xe32138,granate=0x831125
const {sin,cos,PI}=Math
function materiales(T){
 const mate=(map=null)=>new T.MeshLambertMaterial({map,side:T.DoubleSide,vertexColors:true})
 // El emblema se comparte entre todos los frentes. El taller de
 // Buenavista aplica UV 0..1 al tipo "marca" y cada 4 m al tipo "ladrillo".
 const marca=mate(textura(T,1024,512,g=>{
  if(emblema(g,'villa',0,0,1024,512))return
  g.textAlign='center';g.fillStyle='#fffdf8';g.shadowColor='#321621';g.shadowBlur=9
  g.shadowOffsetX=9;g.shadowOffsetY=11;g.font='bold italic 215px Georgia, serif'
  g.fillText('Villa',508,190,840)
  g.font='bold italic 271px Georgia, serif';g.fillText('Country',507,430,983)
 }))
 marca.alphaTest=.27;marca.emissiveMap=marca.map;marca.emissive.setHex(0x848484)
 const tamiz=mate(textura(T,256,256,g=>{
  g.fillStyle='#9ba5ac';g.fillRect(0,0,256,256)
  for(let y=0;y<256;y+=4){
   g.fillStyle='#686f75';g.fillRect(0,y,256,1.25)
   g.fillStyle='#d1d9dd';g.fillRect(0,y+3,256,.93)
  }
 }))
 const luz=mate();luz.emissive.setHex(0xffefb5)
 return {base:mate(),marca,ladrillo:tamiz,luz}
}

// Módulos verticales de vidrio, travesaños, hojas y tiradores en las entradas.
function escaparate(f,a,b,h,k,d,detalle,puerta=false){
 const {panel,caja}=f,n=puerta?6:Math.max(2,Math.round((b-a)/1.83)),paso=(b-a)/n
 panel(a,b,h,k,d,sombra)
 for(let i=0;i<n;i++){
  const v=a+i*paso,j=v+paso
  panel(v+.037,j-.038,h+.06,k-.02,d+.024,[0x3e565d,0x475957,0x354549,0x43626e][i%4])
  if(!detalle)continue
  const m=h+(k-h)*.51
  panel(v+.046,j-.043,m,k-.09,d+.035,i%3?0x758995:0x839798)
  panel(v+.06,j-.06,h+.19,h+.55,d+.041,0x66695d)
  caja(v,v+.07,h,k,d+.025,d+.142,acero)
  if(puerta&&i>1&&i<4)caja(v+.31,v+.345,h+.74,h+1.59,d+.078,d+.205,acero)
 }
 if(k-h>2.8)panel(a,b,h+2.58,h+2.66,d+.153,acero)
 if(puerta){
  caja(a-.07,b+.07,h+2.69,h+2.84,d+.01,d+.68,grafito)
  if(detalle)for(let i=0;i<6;i++)panel(a+i*paso+.16,a+(i+1)*paso-.16,h+2.71,h+2.77,d+.691,blanco,'luz')
 }
}
function malla(f,a,b,h,k,d,detalle){
 f.panel(a,b,h,k,d,blanco,'ladrillo')
 const n=Math.ceil((b-a)/1.96)
 for(let i=0;i<=n;i++){
  const x=a+(b-a-.067)*i/n
  if(detalle)f.caja(x,x+.063,h,k,d-.01,d+.114,acero)
  else f.panel(x,x+.063,h,k,d+.042,acero)
 }
 f.caja(a,b,k-.115,k,d-.21,d+.15,gris)
}
function frenteRojo(f,a,b,h,k,d,detalle){
 f.caja(a,b,h,k,d-.07,d+.005,granate)
 const n=Math.max(3,Math.round((b-a)/1.27))
 for(let i=0;i<n;i++){
  const v=a+(b-a)*i/n,j=a+(b-a)*(i+1)/n
  f.panel(v+.039,j-.039,h+.06,k-.05,d+.035,[carmin,rojo,0xcb192e][i%3])
  if(detalle)f.caja(v,v+.058,h,k,d,d+.095,granate)
 }
}
function escribir(f,a,b,y,d){
 f.panel(a,b,y,y+(b-a)*.5,d,blanco,'marca')
}
function proyectar(f,pares){
 return pares.map(([u,d])=>{const [x,,z]=f.p(u,0,d);return [x,z]})
}
function bloque(t,poly,h,k,color){
 for(let i=0;i<poly.length;i++){
  const f=t.fachada(poly[i],poly[(i+1)%poly.length])
  f.panel(0,f.l,h,k,0,color)
 }
 t.planta(poly,k,0xbabab2)
}
function cubierta(t,f,detalle){
 // Planta de nivel 3 de la unidad 2279 m². Se retranquea el volumen
 // superior respecto de ambas cornisas para conservar los quiebres.
 const trasero=proyectar(f,[[.62,-24],[39,-24],[39,-11.28],[46.5,-11.28],
  [46.1,-54.95],[30.7,-55.92],[20.6,-63.2],[20.6,-35.71],[.62,-35.71]])
 bloque(t,trasero,12,16.9,hueso)
 const alto=proyectar(f,[[1.2,-3.7],[38.84,-3.7],[38.84,-26.4],[1.2,-26.4]])
 bloque(t,alto,12.18,21.47,marfil)
 const q=t.fachada(alto[0],alto[1]),l=q.l
 frenteRojo(q,.24,l-.24,12.27,21.14,.1,detalle)
 q.caja(.02,l-.02,21.03,21.8,-.46,.93,marfil)
 q.panel(.02,l-.02,21.43,21.8,-.46,marfil)
 for(const a of [0,l-.47])q.caja(a,a+.47,12.27,21.25,-.04,.94,marfil)
 escribir(q,21.02,31.63,14.44,.33)
 if(detalle){
  for(let i=0;i<5;i++)q.caja(19.9+i*3.11,19.974+i*3.11,12.28,21.02,.18,.27,carmin)
  const z=t.fachada(alto[1],alto[2])
  for(let i=13;i<21;i+=1.03)z.panel(0,z.l,i,i+.029,.026,piedra)
  // Cuartos de equipos sobre el cuerpo posterior, fuera de la cornisa.
  for(const u of [25,33])bloque(t,proyectar(f,[[u,-40],[u+5,-40],[u+5,-48],[u,-48]]),16.78,18.38,gris)
 }
}
function palma(t,f,a,d,h,detalle){
 const n=detalle?8:5,p=(j,y,r)=>f.p(a+r*cos(2*PI*j/n)+.17*y/h,y,d+r*sin(2*PI*j/n))
 for(let j=0;j<n;j++){
  t.cara(0xf1efe2,[p(j,0,.23),p(j+1,0,.23),p(j+1,1.15,.202),p(j,1.15,.202)])
  t.cara(0x937962,[p(j,1.15,.202),p(j+1,1.15,.202),p(j+1,h,.11),p(j,h,.11)])
 }
 for(let i=0;i<(detalle?13:8);i++){
  const ang=2.4*i+a,len=2.14+.55*sin(4.2*i),nivel=1.26*cos(i*2.1)
  function hoja(k,s){
   const r=k*len,b=s*.36*sin(PI*k)
   return f.p(a+.17+r*cos(ang)+b*sin(ang),h+k*nivel+3.7*k*(1-k)-.89*k*k-.18*Math.abs(s),d+r*sin(ang)-b*cos(ang))
  }
  const tono=[0x446c33,0x7f9638,0x36572b,0x62803e][i%4],m=detalle?5:3
  for(let j=0;j<m;j++)for(const s of [-1,1]){
   const u=j/m,v=(j+1)/m
   t.cara(tono,[hoja(u,0),hoja(v,0),hoja(v,s),hoja(u,s)])
  }
 }
}
function entrada(t,f,detalle){
 const {l,panel,caja}=f
 escaparate(f,.04,l-.04,.02,6.07,.045,detalle)
 for(const c of [5.8,26.6]){
  escaparate(f,c-3.41,c+3.41,.02,2.81,.19,detalle,true)
  frenteRojo(f,c-3.49,c+3.49,2.81,6.07,.22,detalle)
 }
 caja(0,l,6.06,12.27,-.012,.36,gris)
 malla(f,0,l,6.09,12.48,.408,detalle)
 for(const [u,h] of [[1.23,6.26],[11.94,6.63],[18.12,7.72],[32.78,6.55],[37.13,6.98]]){
  palma(t,f,u,2.37,h,detalle)
  caja(u-1.15,u+1.15,.014,.18,1.74,3,piedra)
  panel(u-1.15,u+1.15,.014,.18,1.74,piedra)
  t.cara(0x7b9446,[f.p(u-1.03,.19,1.87),f.p(u+1.03,.19,1.87),f.p(u+1.03,.19,2.87),f.p(u-1.03,.19,2.87)])
 }
 if(detalle)for(const u of [8.15,14.17,24.03,29.39,35.35])caja(u,u+.086,0,.78,4.16,4.25,gris)
}
function lateral(f,detalle){
 const {l,panel,caja}=f,c=l*.45
 panel(0,l,.01,3.33,.035,sombra)
 escaparate(f,c-3.47,c+3.47,.04,3.38,.09,detalle,true)
 caja(0,l,3.24,12.24,0,.85,marfil)
 if(detalle)for(let y=3.96;y<12;y+=.72)panel(.01,l-.01,y,y+.019,.871,0xbeac99)
 frenteRojo(f,c-3.25,c+3.25,3.26,12.32,1,detalle)
 escribir(f,c+4.26,Math.min(c+12.33,l-.21),6.47,.94)
}
function pared(f,h,detalle,material=marfil){
 const {l,panel}=f
 panel(0,l,-.09,h,0,material)
 if(l<2.1)return
 panel(0,l,.01,.62,.014,piedra)
 if(!detalle)return
 for(let a=1.5;a<l;a+=3.24)panel(a,a+.025,.65,h-.17,.018,0xb5ad9d)
 panel(0,l,h-.16,h,.023,acero)
}
function principal(t,p,detalle){
 t.planta(p,12.19,0xbab8ad)
 for(let i=0;i<p.length;i++){
  const f=t.fachada(p[i],p[(i+1)%p.length])
  pared(f,12.24,detalle,i===1||i===2?gris:marfil)
  if(i===0){entrada(t,f,detalle);cubierta(t,f,detalle)}
  if(i===1||i===2)malla(f,0,f.l,1.23,12.47,.095,detalle)
  if(i===3){
   f.panel(.1,f.l-.1,.43,2.61,.046,grafito)
   for(let v=1;v<f.l-1;v+=4.85)f.caja(v,v+.32,.02,2.86,.05,.33,hueso)
  }
  if(i===7)lateral(f,detalle)
  if(i===13||i===43){
   escaparate(f,.06,f.l-.06,.13,4.83,.05,detalle)
   malla(f,0,f.l,4.85,12.31,.097,detalle)
   escaparate(f,13.23,19.66,.03,3.19,.14,detalle,true)
   frenteRojo(f,13.12,19.78,3.17,4.86,.21,detalle)
  }
  if(i===19||i===40){
   escaparate(f,.09,f.l-.09,.26,3.71,.038,detalle)
   escaparate(f,.09,f.l-.09,5.2,8.54,.038,detalle)
  }
 }
}
function anexo(t,p,b,detalle){
 const local=b.catastro===40525
 t.planta(p,b.h-.04,0xc4c0b8)
 for(let i=0;i<p.length;i++){
  const f=t.fachada(p[i],p[(i+1)%p.length])
  pared(f,b.h,detalle,local?marfil:hueso)
  if(!local){
   if(i===0||i===2)for(const y of [3.6,7.4,11.2])f.panel(.24,f.l-.24,y,y+.57,.03,grafito)
   continue
  }
  if(!i)lateral(f,detalle)
  else for(let j=0;j<3;j++)escaparate(f,.21,f.l-.21,.61+j*4.47,3.79+j*4.47,.025,detalle)
 }
}
export function crearVillaCountry(T){
 let mats
 return (lote,detalle=true)=>{
  const b=villas.find(v=>v.catastro===lote.catastro),g=new T.Group()
  if(!b)return g
  g.name='Villa Country · '+b.catastro
  const t=taller(T,g,mats??=materiales(T)),p=[]
  for(let j=0;j<b.huella.length;j+=2)p.push(b.huella.slice(j,j+2))
  if(b===villaCountry)principal(t,p,detalle)
  else anexo(t,p,b,detalle)
  t.cerrar()
  if(!detalle)for(const m of g.children)m.castShadow=false
  return g
 }
}
