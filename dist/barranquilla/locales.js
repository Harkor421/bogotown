// Plantas de Barranquilla. © Gerencia de Gestión Catastral, Distrito de
// Barranquilla, CC BY-SA 4.0. Capa 305, proyección al plano del juego, unión
// de unidades contiguas y simplificación de aristas. Ver FUENTES.md.
// Los índices de planta determinan los escalonamientos, no la altura en m.
const calle93=[-2951.65,-581.37, -2952.95,-578.12, -2954.47,-578.88,
 -2967.81,-549.03, -2957.47,-544.23, -2942.85,-577.29]
const prado=[-1356.16,-463.86, -1358.37,-457.53, -1359.78,-458.05,
 -1363.27,-448.68, -1347.17,-442.65, -1346.61,-444.05, -1341.62,-441.98, -1336.36,-456.56]
const pradoAlto=[...prado.slice(0,12),-1341.32,-458.39]
const carrera43=[-567.57,1075.51, -580.60,1098.60, -570.18,1104.56,
 -559.81,1086.18, -561.54,1085.19, -558.89,1080.48]
const carrera43Alto=[-570.22,1080.22, -577.40,1092.94, -570.46,1096.91,
 -568.49,1093.43, -565.02,1095.41, -559.81,1086.18]
const carrera53=[-2893.42,-1512.92, -2896.92,-1503.02, -2863.91,-1491.36,
 -2860.02,-1502.39, -2885.95,-1511.55, -2886.35,-1510.42]
// Fin de los datos catastrales. El resto son componentes originales del juego.
const modelos=new Map([
 [560799554,{planta:calle93,h:7.4}],
 [697282349,{planta:prado,h:7.8}],
 [797518270,{planta:carrera43,h:8.8}],
 [1275816989,{planta:carrera53,h:6.1}],
 [691271621,{h:5.1}]
])
export const esLocal=id=>modelos.has(id)
export const alturaLocal=id=>modelos.get(id)?.h
export function huellaLocal(id){
 const p=modelos.get(id)?.planta
 if(p)return new Float32Array(p)
}

const blanco=0xf5f1e7,negro=0x242630,metal=0x485056,rojo=0xc12329,ocre=0xffbc22
import {emblema,proporcionMarca} from './marcas.js'
// Atlas de los rótulos de los restaurantes.
function rotulos(T){
 const c=document.createElement('canvas')
 c.width=1024;c.height=512
 const g=c.getContext('2d')
 g.textAlign='center';g.textBaseline='middle'
 ;['McDonald’s','McCafé','AutoMac','24 h'].forEach((s,i)=>{
  if(i===0&&emblema(g,'mcdonalds',86,3,133,121,null)){
   g.fillStyle='#fffaf5';g.font='bold 111px Arial,sans-serif'
   g.fillText(s,608,68,751);return
  }
  if(i===1&&emblema(g,'mccafe',331,131,362,122))return
  g.font=i===1?'italic bold 107px Georgia,serif':'bold 110px Arial,sans-serif'
  g.fillStyle=i===3?'#ffcb39':'#fffbf2'
  g.fillText(s,512,66+128*i,994)
 })
 const mapa=new T.CanvasTexture(c)
 mapa.colorSpace=T.SRGBColorSpace;mapa.anisotropy=4
 return new T.MeshBasicMaterial({map:mapa,alphaTest:.32})
}

export function crearLocales(T){
 const pared=new T.MeshLambertMaterial({vertexColors:true,flatShading:true})
 const luz=new T.MeshBasicMaterial({vertexColors:true})
 const colores=new Map()
 let letreros
 function color(c){
  if(!colores.has(c))colores.set(c,new T.Color(c).toArray())
  return colores.get(c)
 }
 return function crear(lotes,detalle=true){
  const grupo=new T.Group()
  grupo.name='Barranquilla · locales de calle'
  const partes=Array.from({length:3},()=>({p:[],i:[],c:[],uv:[]}))
  const [obra,avisos,lamparas]=partes
  // Cada cara se construye en su marco tangente (u, y, distancia al muro).
  let x,z,dx,dz,L
  function cara(p,k,j=(k+1)%(p.length/2)){
   x=p[k*2];z=p[k*2+1]
   dx=p[j*2]-x;dz=p[j*2+1]-z
   L=Math.hypot(dx,dz);dx/=L;dz/=L
  }
  function vertice(m,u,y,d,c){
   m.p.push(x+dx*u-dz*d,y,z+dz*u+dx*d)
   if(m!==avisos)m.c.push(...color(c))
  }
  function frente(u,y,d,w,h,c,m=obra){
   const n=m.p.length/3
   vertice(m,u,y,d,c);vertice(m,u+w,y,d,c)
   vertice(m,u+w,y+h,d,c);vertice(m,u,y+h,d,c)
   m.i.push(n,n+1,n+2,n,n+2,n+3)
  }
  function caja(u,y,d,w,h,b,c){
   const n=obra.p.length/3
   for(const v of [d+b/2,d-b/2]){
    vertice(obra,u-w/2,y,v,c);vertice(obra,u+w/2,y,v,c)
    vertice(obra,u+w/2,y+h,v,c);vertice(obra,u-w/2,y+h,v,c)
   }
   for(const [a,b,c,d] of [[0,1,2,3],[5,4,7,6],[1,5,6,2],[4,0,3,7],[3,2,6,7],[4,5,1,0]])
    obra.i.push(n+a,n+b,n+c,n+a,n+c,n+d)
  }
  function anuncio(u,y,w,h,i=0,d=.24){
   // El atlas dedica más espacio horizontal que el ancho de los glifos.
   const k=i===1&&proporcionMarca('mccafe')?2.06:[1,1.6,1.96,3.85][i]
   frente(u-w*k/2,y,d,w*k,h,blanco,avisos)
   const v=1-i/4
   avisos.uv.push(0,v-.248,1,v-.248,1,v-.002,0,v-.002)
  }
  // Muros con cubierta plana triangulada. La planta está orientada con el
  // interior a la derecha, de modo que el exterior mira hacia la calle.
  function volumen(p,y,h,c){
   const puntos=[]
   for(let k=0;k<p.length/2;k++){
    cara(p,k);frente(0,y,0,L,h-y,c)
    puntos.push(new T.Vector2(x,z))
    if(detalle)caja(L/2,h-.08,0,L+.035,.08,.13,0xb5b2aa)
   }
   const f=obra.p.length/3
   for(const v of puntos){obra.p.push(v.x,h-.04,v.y);obra.c.push(...color(0xd9d7cf))}
   for(const [a,b,c] of T.ShapeUtils.triangulateShape(puntos,[]))obra.i.push(f+a,f+c,f+b)
  }
  function vidrio(u,y,w,h,n,puerta=-1,separacion=0){
   const X=x,Z=z
   x-=separacion*dz;z+=separacion*dx
   const a=w/n
   frente(u,y,.029,w,h,0x1e282b)
   for(let i=0;i<n;i++){
    const inicio=u+a*i+.048
    frente(inicio,y+.09,.042,a-.096,h-.18,i%2?0x466875:0x355560)
    if(!detalle)continue
    frente(inicio,y+h*.53,.052,a-.096,h*.32,i%2?0x688998:0x597885)
    frente(inicio,y+h*.27,.053,a-.096,h*.18,0x273c41)
    frente(inicio,y+h*.73,.063,a-.096,.045,metal)
    frente(inicio+a*.18,y+h*.78,.067,a*.53,.035,0xffe6a2,lamparas)
    caja(inicio-.047,y,.074,.074,h,.08,negro)
    if(i===puerta){
     caja(inicio+a*.5-.04,y,.102,.054,h,.06,negro)
     for(const d of [-.13,.13])caja(inicio+a*.5-.04+d,y+.82,.158,.041,.5,.07,blanco)
    }else caja(inicio+a*.5-.045,y,.12,a-.052,.09,.24,metal)
   }
   x=X;z=Z
  }
  function marquesina(u,y,w,b,c=blanco){
   caja(u,y,b*.47,w,.18,b,c)
   if(!detalle)return
   caja(u,y-.035,b*.87,w*.985,.045,.055,metal)
   for(let k=u-w/2+.8;k<u+w/2-.32;k+=1.85){
    caja(k,y-.085,b*.44,.045,.09,b*.94,metal)
    frente(k+.4,y+.035,b*.97+.012,.29,.055,0xffe4a9,lamparas)
   }
  }
  function ventanilla(u){
   caja(u,.08,.05,1.93,3.15,.13,0x8d2726)
   frente(u-.79,1.09,.13,1.58,1.1,negro)
   for(let i=0;i<2;i++)frente(u-.737+i*.764,1.14,.141,.71,1,0x2c3940)
   if(!detalle)return
   caja(u,.93,.25,1.78,.16,.51,0xa4a9a2)
   caja(u,2.64,.21,.42,.36,.22,metal)
   frente(u-.18,2.67,.33,.36,.25,0xffefcd,lamparas)
  }
  function equipos(u,d,h,n){
   if(!detalle)return
   for(let i=0;i<n;i++){
    caja(u+i*1.11,h-.04,d,.91,.66,1.19,0xabaea7)
    caja(u+i*1.11,h+.61,d,.97,.05,1.26,0xe3e2d9)
    caja(u+i*1.11,h+.66,d,.68,.023,.74,0x505452)
    for(let a=-2;a<=2;a++)caja(u+i*1.11+a*.115,h+.69,d,.019,.022,.74,0xaeb4b3)
   }
  }
  function piedra(u,y,w,h){
   caja(u,y,.063,w,h,.11,0x777974)
   if(detalle)for(let j=1;j<h/.17;j++)frente(u-w/2,y+j*.17,.123,w,.025,0x545b5b)
  }
  function sede93(){
   const p=calle93
   volumen(p,-.1,4.92,0xe3dcca)
   cara(p,3)
   caja(L/2,0,-2.2,L,7.13,4.4,0xf1e9d8)
   caja(L/2,0,.14,L,7.13,.23,rojo)
   vidrio(2.06,.01,L-4.12,4.86,3,1,.26)
   caja(L/2,2.56,.37,L-4.16,.72,.12,0xa8a7a0)
   anuncio(L/2,5.38,9.48,1.04,0,.29)
   // El remate superior es un arco muy tendido sobre la entrada de la 46.
   for(let j=0;j<22;j++){
    const t=(j+.5)/22
    frente(L*t-L/44,7.14+.11*4*t*(1-t),.14,L/22+.009,.15,ocre,lamparas)
   }
   cara(p,4)
   caja(2.17,4.91,-.13,4.4,2.22,.26,0xe0d7bc)
   vidrio(.15,.23,2.39,4.82,1,-1,.14)
   frente(.89,5.52,.09,3.2,1.13,negro);anuncio(2.44,5.58,2.2,1,3)
   piedra(9.31,.05,9.53,5.07)
   anuncio(9.31,3.73,10.6,1.06)
   vidrio(4.98,.33,8.56,2.54,5,2,.124)
   marquesina(9.3,2.94,9.54,1.22)
   ventanilla(18.19);ventanilla(27.9)
   frente(16.6,3.57,.15,5.49,1.11,0x8d2523)
   anuncio(19.36,3.62,5.3,1,2)
   marquesina(22.8,3.24,18.2,.87,metal)
   equipos(21,-4.4,4.92,3)
   cara(p,2)
   vidrio(L-11.8,.39,11.4,2.63,6)
   marquesina(L-6.18,3.15,11.97,1.14)
  }
  function sedePrado(){
   const p=prado,a=pradoAlto
   volumen(p,-.1,3.79,0xbaa583);volumen(a,3.74,7.8,0xc7b493)
   cara(p,3)
   vidrio(.28,.06,L-.56,3.13,7,2)
   marquesina(L*.5,3.25,L+.32,1.44)
   caja(L/2,3.78,.05,L,.31,.29,0x51352d)
   vidrio(.32,4.13,L-.64,2.34,7)
   frente(.22,6.5,.073,L-.44,1.24,0x484845)
   anuncio(L*.5,6.62,11.1,1.1)
   cara(p,2)
   piedra(L/2,3.75,L,4.05)
   vidrio(.28,.23,L-.56,2.78,5,1)
   marquesina(L*.5,3.05,L+.26,1.05)
   anuncio(L*.5,5,10,1.03)
   cara(p,0)
   vidrio(.24,.29,L-.48,2.71,3)
   vidrio(.24,4.02,L-.48,2.53,3)
   cara(p,7)
   frente(.02,0,.01,L-.04,.51,0x492d23)
   piedra(14.03,.005,8,3.83)
   ventanilla(3.18);ventanilla(12.72)
   marquesina(L*.5,3.29,L+.6,1.25,0xb6b6aa)
   cara(a,6)
   piedra(L-4.03,3.76,8.06,4.04)
   anuncio(L-4,4.74,9.75,1)
   equipos(1,-6,7.8,3)
   cara(p,6)
   vidrio(1.5,.3,L-3,2.28,6)
  }
  function sede43(){
   const p=carrera43,a=carrera43Alto
   volumen(p,-.1,3.79,negro);volumen(a,3.74,8.67,negro)
   // Hacia la 43 hay una terraza cubierta con dos soportes oscuros y
   // un gran marco blanco. La planta alta retrocede respecto al acceso.
   cara(p,5)
   vidrio(.37,.1,L-.74,3.31,5,3)
   marquesina(L/2,3.47,L+1.21,1.7)
   caja(L/2,3.41,1.62,L+1.23,.57,.24,blanco)
   for(const u of [.73,L-.73])caja(u,0,.21,.16,3.47,.19,negro)
   cara(a,5)
   vidrio(.25,4.07,L-.5,2.41,5)
   marquesina(L/2,6.59,L+1,.64)
   anuncio(L*.68,7.29,6.4,.79)
   equipos(2.1,-6.3,8.67,3)
   cara(p,2)
   vidrio(1.68,.11,L-2.15,3.15,8,5)
   marquesina(L/2,3.4,L+.5,1.04)
   caja(L-1.32,0,.18,2.16,8.8,.4,rojo)
   anuncio(L-1.32,6.97,3,.44,0,.41)
   cara(a,4)
   vidrio(.41,4.01,L-2.91,2.46,4)
   marquesina((L-2.03)/2,6.6,L-2.02,.61)
   anuncio((L-1.7)/2,7.36,8,.88)
   cara(p,0)
   ventanilla(8.45);ventanilla(16.25)
   marquesina(12.45,3.26,13.58,1.2)
   cara(a,0)
   vidrio(2.5,4.08,L-4.28,2.45,5)
   cara(p,1)
   vidrio(.2,.29,L-.4,2.64,5)
  }
  function sede53(){
   const p=carrera53
   volumen(p,-.1,6.1,negro)
   cara(p,0)
   vidrio(.21,.11,L-.42,3.1,5,2)
   marquesina(L/2,3.32,L+1.1,2.38)
   anuncio(L*.5,4.36,10.75,1.12)
   caja(L-.35,0,.06,.61,6.1,.34,rojo)
   cara(p,1)
   caja(.17,.05,.18,.39,6,.42,rojo)
   vidrio(.54,.43,6.92,2.62,3)
   vidrio(7.66,.065,1.69,2.94,1,0)
   vidrio(9.55,.51,6.46,2.49,2)
   caja(13.09,.16,.131,6.83,.34,.31,blanco)
   caja(16.39,.16,.131,.33,3.21,.31,blanco)
   caja(7.99,3.06,.152,17.12,.36,.33,blanco)
   marquesina(3.39,3.22,8.14,1.08)
   marquesina(8.54,3.18,3.18,1.65)
   anuncio(19.45,1.41,4.77,1.05,1)
   caja(L-2.53,.1,.07,2.28,3.02,.18,0x363942)
   marquesina(L-2.53,3.17,2.44,1.1,negro)
   for(const k of [L-3.58,L-1.49])caja(k,.1,.13,.105,3.1,.17,rojo)
   equipos(17.1,-3.86,6.1,4)
   if(detalle){
    caja(22.39,6.04,-5.8,3.85,1.1,2.67,0xc0c1b9)
    for(const k of [21.61,23.17])caja(k,7.14,-5.8,1.1,.053,1.1,metal)
    // Tres campos separados por el pasillo técnico visible desde arriba.
    for(const [u,d,n,m] of [[1,-8.67,6,6],[9.1,-8.05,6,5],[27.5,-8.66,2,6]]){
     caja(u+n*.6,6.08,d+m*.59,n*1.2+.06,.12,m*1.18+.06,0xb5c3cf)
     for(let i=0;i<n;i++)for(let j=0;j<m;j++){
      if(u===1&&i<2&&j===0)continue
      caja(u+.6+i*1.2,6.19,d+.59+j*1.18,1.15,.045,1.13,(i+j)%3===1?0x2f4257:0x384862)
     }
    }
   }
   cara(p,3)
   ventanilla(5.9);ventanilla(13)
   marquesina(9.43,3.25,11.71,1.15,metal)
   vidrio(L-8.85,.37,8.55,2.66,4)
   anuncio(L-5.5,4.31,10.18,1.11)
   cara(p,5)
   vidrio(.17,.37,L-.41,2.7,3)
   marquesina(L/2,3.25,L+.57,.98)
  }
  function soledad(p){
   // Local cerrado según prensa local. Conservar su escala sin atribuir
   // vigencia comercial ni representar una marca nueva sin referencias.
   volumen(p,-.1,5.1,0xc7bfb1)
   for(let i=0;i<p.length/2;i++){
    cara(p,i)
    if(L>20&&dx<0){
     vidrio(1.45,.29,L*.57,2.74,7)
     marquesina(L*.5,3.23,L-.65,1.15,0x5e6160)
     frente(L*.68,.04,.12,L*.24,2.89,metal)
     if(detalle)for(let j=1;j<22;j++)frente(L*.68,.13*j,.135,L*.24,.024,0x757978)
    }
    if(L>20&&dx>0)equipos(8,-4.3,5.1,3)
   }
  }
  for(const b of lotes){
   if(b.osm===560799554)sede93()
   else if(b.osm===697282349)sedePrado()
   else if(b.osm===797518270)sede43()
   else if(b.osm===1275816989)sede53()
   else if(b.osm===691271621){
    // Vía 691271621, © OpenStreetMap contributors (ODbL), si el nivel
    // de detalle distante omite la planta de esta construcción.
    const p=b.huella?.length>=6?b.huella:[2292.7,8156.4,2261.8,8168.1,2257.3,8156.4,2288.2,8144.6]
    let area=0
    for(let i=0;i<p.length;i+=2){
     const j=(i+2)%p.length
     area+=p[i]*p[j+1]-p[j]*p[i+1]
    }
    if(area<0)soledad(p)
    else{
     const inversa=[]
     for(let i=p.length-2;i>=0;i-=2)inversa.push(p[i],p[i+1])
     soledad(inversa)
    }
   }
  }
  for(const m of partes){
   if(!m.i.length)continue
   const g=new T.BufferGeometry()
   g.setIndex(m.i);g.setAttribute('position',new T.Float32BufferAttribute(m.p,3))
   if(m===avisos)g.setAttribute('uv',new T.Float32BufferAttribute(m.uv,2))
   else g.setAttribute('color',new T.Float32BufferAttribute(m.c,3))
   if(m===obra)g.computeVertexNormals()
   const mat=m===obra?pared:m===lamparas?luz:(letreros??=rotulos(T))
   const mesh=new T.Mesh(g,mat)
   mesh.castShadow=detalle&&m===obra;mesh.receiveShadow=m===obra
   mesh.name=m===obra?'Arquitectura del local':m===avisos?'Rótulos del local':'Luces del local'
   grupo.add(mesh)
  }
  return grupo
 }
}
