// Del Mar Center. Las dos torres que miran a la calle 85, piezas independientes
// del mismo objeto multiparte. Fuentes, simplificación y cotas en HAMPTON.md.
import {taller,textura} from './buenavista.js'

export const hotel={
 x:-2190.91,z:-578.03,w:20.3,d:30.91,a:1.123,h:41.8,frente:0,
 tipo:'torre',catastro:40423,pieza:2,pisos:12,semilla:404232,
 huella:[-2181.4,-562.2,-2178.2,-568.7,-2180,-569.6,-2179.4,-570.8,-2180.6,-571.3,
 -2177.5,-577.7,-2184.6,-581.1,-2182.7,-585.2,-2190.4,-588.9,-2192.3,-584.8,
 -2199.4,-588.2,-2199.7,-587.6,-2202.2,-588.8,-2205,-582.9,-2203.7,-582.3,
 -2204.2,-581.2,-2206,-582.1,-2209.2,-575.5]
}
export const hoteles=[hotel,{
 x:-2177.71,z:-604.87,w:19.5,d:31.58,a:1.123,h:32.65,frente:0,
 tipo:'torre',catastro:40423,pieza:3,pisos:9,semilla:404233,
 huella:[-2171.3,-591,-2167.5,-598.9,-2166.1,-598.2,-2165.3,-600,-2163,-598.9,
 -2159.2,-606.8,-2187.7,-620.4,-2191.4,-612.7,-2189.1,-611.6,-2190,-609.8,
 -2188.7,-609,-2192.4,-601.3,-2185,-597.7,-2181.4,-605.9,-2178.6,-604.5,
 -2178.9,-603.9,-2179.4,-604.1,-2182.2,-598.1,-2180,-597,-2180.5,-595.7]
}]

const blanco=0xfaf7ed,arena=0xdac6af,gris=0xc2c7c6,tostado=0xb39372,
 sombra=0x38383a,bronce=0x504a46,cristal=0x42716f
function materiales(T){
 const mate=(map=null)=>new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true,map})
 const cartel=mate(textura(T,768,256,g=>{
  g.font='italic 700 156px Georgia, serif';g.textAlign='center'
  g.shadowOffsetX=6;g.shadowOffsetY=7;g.shadowColor='#322727';g.shadowBlur=4
  g.fillStyle='#a42130';g.fillText('Hampton',380,146,724)
  g.fillStyle='#132840';g.font='bold 60px Arial';g.fillText('by Hilton',563,223,302)
 }))
 cartel.alphaTest=.31;cartel.emissiveMap=cartel.map;cartel.emissive.setHex(0x515151)
 const luz=mate();luz.emissive.setHex(0xffcf84)
 return {base:mate(),marca:cartel,luz}
}
function nombre(f,y,d){
 const ancho=Math.min(f.l-.14,7.15)
 f.panel((f.l-ancho)/2,(f.l+ancho)/2,y,y+ancho/3,d,blanco,'marca')
}
function vidriera(f,a,b,h,k,d,detalle){
 const n=Math.max(1,Math.round((b-a)/1.36)),paso=(b-a)/n
 f.panel(a,b,h,k,d,0x283d41)
 if(!detalle){f.panel(a+.04,b-.04,h+.08,k-.08,d+.02,cristal);return}
 for(let j=0;j<n;j++){
  const u=a+j*paso
  f.panel(u+.04,u+paso-.03,h+.05,k-.05,d+.026,[0x436564,0x527674,0x4a7278,0x638487][j%4])
  f.panel(u+.04,u+paso-.03,h+(k-h)*.67,k-.05,d+.043,0x8ba8a9)
  f.caja(u,u+.045,h,k,d,d+.07,bronce)
 }
}
function marquesina(t,f){
 // La parte suspendida entre ambas torres conserva paso libre a ras de suelo.
 const {caja,panel,p}=f
 caja(12,26.9,5.25,5.59,-4.1,4.48,blanco)
 panel(12,26.9,5.25,5.59,-4.1,blanco)
 caja(12,26.9,5.19,5.25,-4.1,4.49,bronce)
 for(let a=12.65;a<26.8;a+=2.22)for(const d of [-1.8,1.1,3.55])
  t.cara(blanco,[p(a,5.16,d),p(a+.28,5.16,d),p(a+.28,5.16,d+.3),p(a,5.16,d+.3)],'luz')
 for(let a=0;a<11.61;a+=.86)caja(a,a+.16,8.12,8.37,-3.37,1.24,blanco)
 caja(0,12,8.11,8.41,1.14,1.36,arena)
}
function alzado(t,f,i,principal,alto,detalle){
 const {caja,panel,l}=f
 const frente=i===0||i===4,centro=i===2
 const ventanal=principal?(i===17||i===5||i===9):(i===5||i===11||i===19)
 const tono=frente||centro?arena:ventanal?blanco:0xe8dfd0
 panel(0,l,-.13,alto,0,tono)
 if(l>.94){
  vidriera(f,.075,l-.075,.07,3.98,.02,detalle)
  vidriera(f,.075,l-.075,4.12,7.79,.02,detalle)
  caja(0,l,3.89,4.19,.01,.18,gris)
  caja(0,l,7.68,8.47,.01,.23,tono)
  if(detalle&&l>4){
   panel(0,l,5.1,5.17,.093,gris)
   panel(0,l,2.54,2.61,.094,gris)
  }
 }
 if(frente&&detalle)for(let y=8.65;y<alto-.2;y+=.59)panel(0,l,y,y+.021,.021,0xbca996)
 const niveles=principal?10:7,paso=(alto-9.25)/niveles
 for(let j=0;j<niveles;j++){
  const y=8.47+j*paso
  if(centro){
   vidriera(f,0,l,y,y+paso,.02,detalle)
   caja(0,l,y,y+.64,.12,.36,0x537675)
   if(detalle)panel(l*.51,l*.74,y+paso-.5,y+paso-.43,.13,blanco,'luz')
  }else if(ventanal){
   vidriera(f,.22,l-.22,y+.77,y+2.65,.023,detalle)
   caja(.05,l-.05,y+.53,y+.8,.02,.29,blanco)
   if(detalle){
    const n=Math.round(l/3.85)
    for(let m=1;m<n;m++)panel(m*l/n-.07,m*l/n+.07,y+.77,y+2.66,.108,0xe6dace)
   }
  }else if(frente&&!principal&&i===4){
   vidriera(f,l*.37,l*.73,y+1.52,y+2.28,.047,detalle)
  }else if(!frente&&l>5.3){
   vidriera(f,l*.29,l*.72,y+.81,y+2.6,.024,detalle)
  }
 }
 if(principal&&i===0){nombre(f,alto-3.19,.085);nombre(f,4.34,.117);marquesina(t,f)}
 if(principal&&i===17)for(const a of [.37,l-1.14])caja(a,a+.73,8.38,alto-.18,0,.26,arena)
 caja(0,l,alto-.19,alto,-.12,.11,tono)
}
export function crearHotel(T){
 let mats
 return (lote,detalle=true)=>{
  const g=new T.Group(),b=hoteles.find(v=>v.pieza===lote.pieza)
  if(!b||lote.catastro!==40423)return g
  const principal=b.pieza===2,p=[]
  g.name=principal?'Hampton by Hilton Barranquilla':'Del Mar Center · Torre de consultorios'
  const t=taller(T,g,mats??=materiales(T))
  for(let i=0;i<b.huella.length;i+=2)p.push(b.huella.slice(i,i+2))
  for(let i=0;i<p.length;i++)alzado(t,t.fachada(p[i],p[(i+1)%p.length]),i,principal,b.h,detalle)
  t.planta(p,b.h-.07,0xb7b5ab)
  t.cerrar()
  for(const m of g.children)if(!detalle)m.castShadow=false
  return g
 }
}
