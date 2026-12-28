import {claveMarca,emblema,proporcionMarca} from './marcas.js'
// Colores, insignias y rótulos de negocios identificados.
// El texto procede del edificio o de un único comercio dentro del contorno.
export function paleta(nombre){
 const n=nombre.toLowerCase()
 if(/^(tiendas? )?ara\b/.test(n))return [0xf36c21,0xffcb28,'#ffffff']
 if(/^(tiendas? )?d1\b/.test(n))return [0xce202e,0xffffff,'#ffffff']
 if(/ol[ií]mpica|^sao\b/.test(n))return [0xce1b2b,0x163c79,'#ffffff']
 if(n.includes('dollarcity'))return [0x176137,0xf9d92f,'#ffe854']
 if(n.includes('bancolombia'))return [0xf6ce32,0x151518,'#16181a']
 if(n.includes('davivienda'))return [0xc81729,0xfcfaf6,'#ffffff']
 if(n.includes('bbva'))return [0x102d59,0x3999d2,'#ffffff']
 if(n.includes('éxito'))return [0xffd824,0x202325,'#161617']
 if(n.includes('carulla'))return [0x427824,0xb5c840,'#ffffff']
 if(n.includes('farmatodo'))return [0x133771,0x31b5bc,'#ffffff']
 return [0x253d46,0xd3ad77,'#fff6e3']
}
export function rotulos(T,grupo,avisos){
 // Un atlas local por manzana activa. Las texturas se descartan con la celda.
 for(let inicio=0;inicio<avisos.length;inicio+=64){
  const bloque=avisos.slice(inicio,inicio+64),cols=Math.min(4,bloque.length),filas=Math.ceil(bloque.length/cols)
  const c=document.createElement('canvas');c.width=512*cols;c.height=112*filas
  const g=c.getContext('2d'),pos=[],uv=[],ind=[]
  g.textAlign='center';g.textBaseline='middle'
  for(const [i,{x,z,dx,dz,w,y,h,nombre,colores,expandir,tipografia}] of bloque.entries()){
   const u=(i%cols)*512,v=Math.floor(i/cols)*112
   if(colores[0]!=null){g.fillStyle='#'+colores[0].toString(16).padStart(6,'0');g.fillRect(u,v,512,112)}
   g.fillStyle=colores[2]
   const px=Math.min(86,Math.max(36,Math.round(w/h*12)))
   g.font=tipografia?tipografia+' '+px+'px Arial, sans-serif':'800 '+px+'px Arial, sans-serif'
   const ancho=Math.max(1,g.measureText(nombre).width)
   const largo=expandir?w:Math.min(w,h*ancho/px*1.04)
   const clave=claveMarca(nombre),ratio=proporcionMarca(clave)
   let tinta=Math.min(504,Math.ceil(ancho*1.13+10))
   if(ratio){
    const proporcion=Math.min(w/h,ratio*1.07)
    tinta=Math.min(500,Math.ceil(proporcion*104))
    g.save();g.translate(u+256,v+4);g.scale(tinta/(104*proporcion),1)
    emblema(g,clave,-52*proporcion,0,104*proporcion,104)
    g.restore()
   }else g.fillText(nombre,u+256,v+58,458)
   const longitud=ratio?Math.min(w,h*ratio*1.07):largo
   const a=pos.length/3,X=dx*longitud*.5,Z=dz*longitud*.5
   pos.push(x-X,y,z-Z,x+X,y,z+Z,x+X,y+h,z+Z,x-X,y+h,z-Z)
   const U=(u+256-tinta/2)/c.width,V=1-(v+4)/c.height,A=tinta/c.width,B=104/c.height
   uv.push(U,V-B,U+A,V-B,U+A,V,U,V)
   ind.push(a,a+1,a+2,a,a+2,a+3)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ind)
  const mapa=new T.CanvasTexture(c);mapa.colorSpace=T.SRGBColorSpace;mapa.anisotropy=4
  const mat=new T.MeshBasicMaterial({map:mapa,alphaTest:.32})
  const m=new T.Mesh(geo,mat);m.name='Barranquilla · rótulos';m.userData.rotulos=true
  grupo.add(m)
 }
}
