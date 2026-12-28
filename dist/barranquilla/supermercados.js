import {proporcionMarca} from './marcas.js'
// Modelado a partir de fotos de la tienda de la 93 y referencias de las cadenas.
// La coincidencia con una cadena no acredita las dimensiones de cada sucursal.
export const olimpica93=697652579
export function formatoTienda(b){
 if(b.osm===olimpica93)return '93'
 const f=b.ficha
 if(!f?.nombre||!['supermarket','convenience','variety_store'].includes(f.giro))return
 const n=f.nombre.toLowerCase(),p=b.huella,j=b.frente*2,k=(j+2)%p.length
 if(Math.hypot(p[k]-p[j],p[k+1]-p[j+1])<5.5)return
 if(/^(tiendas? )?ara\b/.test(n))return 'ara'
 if(/^(tiendas? )?d1\b/.test(n))return 'd1'
}
// Coordenadas locales sobre el lado visible de la huella, con el origen en el centro.
export function supermercado(formato,l,h,detalle,caja,plano,aviso){
 const blanco=0xfaf8f4,rojo=0xcf1229,gris=0x848892,oscuro=0x282b32,metal=0xc5c8c6
 function panel(x,y,z,w,t,color){plano(x-w/2,y,z,w,0,0,0,t,0,0,1,1,color)}
 function cristales(x,y,z,w,t,n){
  for(let i=0;i<n;i++){
   const u=x-w/2+(i+.5)*w/n
   panel(u,y,z,w/n,t,i%3===1?0x4f6b7e:0x354f62)
   panel(u,y+t*.47,z+.01,w/n,t*.46,i%3===1?0x8098a7:0x637d91)
   if(detalle){
    panel(u-w/n*.5,y,z+.02,.065,t,oscuro)
    panel(u,y+t*.89,z+.025,w/n*.8,.04,blanco)
   }
  }
  panel(x,y,z+.04,w,.08,oscuro)
 }
 if(formato==='93'){
  // Cuerpo comercial de una sola planta con fachada de doble altura.
  panel(0,0,.025,l,h,metal)
  const w=22
  for(let j=0;j<10;j++){
   const ancho=w/10
   panel(-w/2+ancho*(j+.5),0,.08,ancho-.028,h-.075,0xde1f29)
  }
  if(detalle)for(let y=1.3;y<h;y+=1.35)panel(0,y,.10,w,.028,0x932735)
  panel(2.8,.02,.14,12.4,3.14,0x161a23)
  cristales(3.38,.06,.16,6.95,2.46,6)
  caja(.05,0,.28,.53,3.18,.62,metal)
  caja(2,3.1,.29,17.3,5.2,.6,0x777982,0,true)
  cristales(2,4.19,.62,15.8,2.67,9)
  aviso('OLÍMPICA',.83,8.57,11.2,1.69,.15,'#ffffff')
  aviso('Superalmacén',5.44,7.20,5.9,.77,.64,'#ffffff')
  if(!proporcionMarca('olimpica'))for(let i=0;i<3;i++)panel(-5.8+i*.46,8.7+i*.18,.15,.43,.94,i===1?rojo:0x123888)
  for(const s of [-1,1]){
   const ancho=(l-w)/2
   panel(s*(w/2+ancho*.5),0,.075,ancho,h,0xc3c4c4)
   panel(s*(w/2+ancho*.5),h-1.1,.095,ancho,.9,0x50657b)
   if(detalle)for(let x=w*.5+1;x<l*.5;x+=1.61){
    panel(s*x,0,.14,.045,h,gris)
    if(x+1.61<l*.5)panel(s*(x+.55),.1,.11,1.05,h-1.2,0xeae7df)
   }
  }
  if(detalle)for(let i=0;i<5;i++){
   const x=-2.95+i*.46
   caja(x,0,.47,.052,.99,.06,metal)
   caja(x,.92,.47,.54,.07,.08,rojo)
   caja(x,.26,.5,.5,.053,.08,metal)
   for(let y=.54;y<.87;y+=.092)panel(x,y,.53,.5,.036,metal)
  }
  caja(0,h-.1,.19,w+.18,.15,.46,gris)
  return
 }
 const ara=formato==='ara',naranja=0xef6719,w=Math.min(l,ara?21.5:23)
 const fondo=ara?naranja:blanco
 panel(0,0,.024,l,h,fondo)
 const ventana=Math.min(h*.58,3.22),alto=h-ventana
 const puerta=Math.min(w*.34,4.3),x=ara?w*.27:0
 // Paneles de escaparate y puertas correderas, sobre la planta exterior.
 const ancho=ara?w*.46:w*.81,u=ara?-w*.23:0
 plano(u-ancho*.5,.03,.062,ancho,0,0,0,ventana-.03,0,14,Math.max(1,Math.round(ancho/6)),1,0xffffff)
 cristales(x,.04,.093,puerta,ventana-.045,4)
 const num=Math.max(3,Math.round(ancho/2.7))
 if(detalle)for(let i=0;i<=num;i++)caja(u-ancho*.5+i*ancho/num,0,.086,.075,ventana,.11,metal)
 caja(x,ventana-.1,.33,puerta*1.13,.12,.68,ara?gris:rojo,0,true)
 if(ara){
  const subida=Math.min(alto*.42,w*.08),borde=Math.min(.34,h*.05)
  const t=Math.min(alto*.73,1.85),centro=ventana+alto*.42
  const letras=Math.min(w*.34,2.4*t)
  panel(0,centro-t*.45,.09,letras,t,blanco)
  aviso('ara',0,centro-t*.43,letras*.98,t,.122,'#cf1931')
  for(const s of [-1,1]){
   const izq=s<0?-w/2:0
   plano(izq,h-borde-(s<0?subida:0),.125,w/2,-s*subida,0,0,borde,0,0,1,1,metal)
   const a=w*.235,d=s*w*.315,y=ventana+alto*.27
   if(w>7.2){
    panel(d,y,.08,a,alto*.2,blanco)
    panel(d,y+.045,.091,a-.12,alto*.2-.093,gris)
    if(detalle)for(let k=.05;k<alto*.18;k+=.085)panel(d,y+k,.11,a-.12,.022,metal)
   }
  }
  caja(0,.03,.091,l,.29,.105,0x89786c)
 }else{
  const t=Math.min(alto*.91,2.5),centro=ventana+alto*.52
  panel(0,ventana+alto*.24,.069,l,alto*.37,rojo)
  caja(0,centro-t*.48,.123,t*.94,t,.18,rojo)
  if(proporcionMarca('d1'))aviso('D1',0,centro-t*.466,t*.93,t*.94,.24,'#ffffff')
  else{
   aviso('D1',0,centro-t*.30,t*.87,t*.64,.24,'#ffffff')
   aviso('Tiendas',0,centro+t*.23,t*.83,t*.21,.24,'#ffffff')
  }
  panel(0,ventana*.47,.17,ancho,.21,rojo)
  for(const s of [-1,1]){
   caja(s*(w*.45),.01,.096,w*.079,ventana,.162,blanco)
   if(detalle){
    panel(s*w*.27,.70,.18,.7,.80,rojo)
    aviso('D1',s*w*.27,.83,.62,.50,.207,'#fff')
   }
  }
 }
}
