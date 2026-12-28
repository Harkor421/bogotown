// Render de los recursos identificados en source/barranquilla/marcas.
// Los originales se conservan intactos. La máscara se calcula una sola vez.
const logos=new Map()
const {min,max,round}=Math
function luminancia(r,g,b){return .2126*r+.7152*g+.0722*b}
function leerTinta(k,img){
 const ancho=img.naturalWidth,alto=img.naturalHeight
 const escala=k==='makro'?600/max(ancho,alto):min(1,600/max(ancho,alto))
 const w=max(1,round(ancho*escala)),h=max(1,round(alto*escala))
 const mapa=document.createElement('canvas')
 mapa.width=w;mapa.height=h
 const g=mapa.getContext('2d',{willReadFrequently:true})
 if(k==='dollarcity'&&ancho===400)g.drawImage(img,124,23,272,66,0,0,272,66)
 else g.drawImage(img,0,0,w,h)
 const trama=g.getImageData(0,0,w,h),p=trama.data
 const W=k==='dollarcity'&&ancho===400?272:w,H=W===w?h:66
 const esquinas=[0,W-1,w*(H-1),w*(H-1)+W-1]
 const [r,g0,b]=p
 const diferencia=i=>max(Math.abs(r-p[4*i]),Math.abs(g0-p[4*i+1]),Math.abs(b-p[4*i+2]))
 const uniforme=esquinas.every(i=>p[4*i+3]>247&&diferencia(i)<24)
 // Solo el color uniforme comunicado con un borde se vuelve transparente.
 // Las reservas interiores del logotipo conservan su tinta, incluso blanca.
 if(uniforme){
  const visto=new Uint8Array(w*h),pila=new Int32Array(w*h)
  let n=0
  const poner=i=>{if(!visto[i]){visto[i]=1;pila[n++]=i}}
  for(let x=0;x<W;x++){poner(x);poner(w*(H-1)+x)}
  for(let y=0;y<H;y++){poner(w*y);poner(w*y+W-1)}
  while(n){
   const i=pila[--n],j=4*i,d=diferencia(i)
   if(d>68)continue
   const a=max(0,(d-22)/46)
   p[j+3]=round(a*p[j+3])
   if(a>0){
    p[j]=r+(p[j]-r)/a;p[j+1]=g0+(p[j+1]-g0)/a;p[j+2]=b+(p[j+2]-b)/a
   }
   if(d>36)continue
   const x=i%w
   if(x>0)poner(i-1)
   if(x+1<W)poner(i+1)
   if(i>=w)poner(i-w)
   if(i+w<w*H)poner(i+w)
  }
  g.putImageData(trama,0,0)
 }
 let l=W,t=H,u=0,v=0,suma=0,total=0
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const i=(y*w+x)*4
  if(p[i+3]<100)continue
  l=min(x,l);t=min(y,t);u=max(u,x);v=max(v,y)
  suma+=luminancia(p[i],p[i+1],p[i+2]);total++
 }
 if(!total)return
 // Los SVG con transparencia propia se mantienen vectoriales al dibujarlos.
 if(k!=='makro'&&!uniforme&&img.src.startsWith('data:image/svg'))return {img,u:0,v:0,w:ancho,h:alto,tinta:suma/total}
 l=max(0,l-1);t=max(0,t-1)
 return {img:mapa,u:l,v:t,w:min(W,u+2)-l,h:min(H,v+2)-t,tinta:suma/total}
}
export async function cargarMarcas(archivo){
 if(typeof Image==='undefined')return
 const fuentes=await archivo('marcas').catch(()=>({}))
 await Promise.all(Object.entries(fuentes).map(async ([k,url])=>{
  if(!/^data:image\/(?:svg\+xml|png|webp|jpeg);base64,/.test(url))return
  const img=new Image()
  img.src=url
  try{
   await img.decode()
   const dibujo=leerTinta(k,img)
   if(dibujo)logos.set(k,dibujo)
  }catch{ /* Si el archivo falla se conserva el aviso de texto. */ }
 }))
}
export function claveMarca(n='',catalogo=logos){
 const nombre=String(n||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’]/g,'').trim()
 if(/^(?:tiendas? )?ara\b/.test(nombre))return 'ara'
 if(/^(?:tiendas? )?d1\b/.test(nombre))return 'd1'
 if(/^(?:(?:superalmacen(?:es)?|supertiendas?|supermercado|drogueria) )?olimpica\b/.test(nombre))return 'olimpica'
 if(/^parque alegra$/.test(nombre))return 'alegra'
 if(/^dollar ?city\b/.test(nombre))return 'dollarcity'
 if(/^(?:postres )?mc ?donalds\b/.test(nombre))return 'mcdonalds'
 const tienda=nombre.split(' · ')[0].replace(/[^a-z0-9]/g,'')
 const clave=tienda==='dunkindonuts'?'dunkin':tienda
 if(/^(kfc|jumbo|totto|zara|hm|adidasoriginals|adidas|burgerking|subway|levis|dunkin|boss)$/.test(clave))return clave
 if(catalogo.has(clave))return clave
 const m=/^(farmatodo|davivienda|bancolombia|exito|mallplaza|mccafe)\b/.exec(nombre)
 return m?.[1]
}
// Se cambia el acabado del paño completo cuando la tinta se confunde con el muro.
export function acabadoMarca(n,color){
 const k=claveMarca(n),t=logos.get(k)?.tinta
 if(t===undefined)return color
 const c=parseInt(color.slice(1),16),l=luminancia(c>>16,(c>>8)&255,c&255)
 if(k==='mcdonalds'||k==='dollarcity'||k==='olimpica')return color
 if(k==='smartfit')return t>155?'#252628':'#f3f1e9'
 if(Math.abs(t-l)<88)return t<145?'#faf7f1':'#242629'
 return color
}
export function proporcionMarca(k){
 const f=logos.get(k)
 return f?f.w/f.h:0
}
export function emblema(g,k,x,y,w,h,fondo=null,margen=.935){
 const f=logos.get(k)
 if(!f||!g.drawImage)return false
 const s=Math.min(w/f.w,h/f.h)*margen
 g.save()
 g.shadowColor='transparent';g.shadowBlur=0
 if(fondo){g.fillStyle=fondo;g.fillRect(x,y,w,h)}
 const X=x+(w-f.w*s)/2,Y=y+(h-f.h*s)/2
 // Filete delgado solo alrededor de la tinta en los muros con poco contraste.
 const ribete={villa:'#fff9ea',unico:'#123352',buenavista:'#302431',alegra:'#fff6df',portal:'#fff8ea',jumbo:'#fff8e6'}[k]
 if(ribete&&h>=98){
  g.shadowColor=ribete;g.shadowBlur=0
  const radio=max(1,h*.009)
  for(let i=0;i<8;i++){
   g.shadowOffsetX=radio*Math.cos(i*Math.PI/4);g.shadowOffsetY=radio*Math.sin(i*Math.PI/4)
   if(f.img.tagName==='CANVAS')g.drawImage(f.img,f.u,f.v,f.w,f.h,X,Y,f.w*s,f.h*s)
   else g.drawImage(f.img,X,Y,f.w*s,f.h*s)
  }
  g.shadowColor='transparent';g.shadowOffsetX=0;g.shadowOffsetY=0
 }
 if(f.img.tagName==='CANVAS')g.drawImage(f.img,f.u,f.v,f.w,f.h,X,Y,f.w*s,f.h*s)
 else g.drawImage(f.img,X,Y,f.w*s,f.h*s)
 g.restore()
 return true
}
// Los arcos y el nombre se leen juntos. En recintos estrechos se mantiene el número del módulo.
export function marcaLocal(g,n,x,y,w,h,escala=1){
 const k=claveMarca(n)
 if(!k||!logos.has(k))return false
 // Compensa el cambio de proporción entre la celda del atlas y la fachada.
 g.save()
 g.translate(x+w*.5,y);g.scale(1/escala,1)
 w*=escala;x=-w*.5;y=0
 if(k!=='mcdonalds'){
  const ancho=Math.min(w,h*(proporcionMarca(k)+.55))
  const ok=emblema(g,k,-ancho*.5,0,ancho,h)
  g.restore()
  return ok
 }
 const l=Math.min(w*.21,h*1.12)
 emblema(g,k,x+w*.05,y,l,h,null,.82)
 g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle'
 g.font='bold '+Math.round(h*.63)+'px Arial,sans-serif'
 g.fillText(n,x+w*.5+l*.5,y+h*.55,w*.81-l)
 g.restore()
 return true
}
