// Números sobre las puertas. Una textura compartida de 512 × 512 para toda la ciudad.
// La clave procede de la capa 105. El estilo de la placa es una interpretación.
const caracteres='0123456789-ABCDEFGHIJKLMNOPQRSTUVWXYZ'
export function textoPlaca(clave){
 const n=clave?.split(' ')[2]
 return n&&/^[0-9][A-Z0-9]*-\d{1,3}$/.test(n)&&n.length<=10?n:''
}
export function materialPlacas(T){
 const c=typeof document!=='undefined'?document.createElement('canvas'):new OffscreenCanvas(512,512)
 c.width=c.height=512
 const g=c.getContext('2d',{alpha:false})
 g.fillStyle='#183046'
 g.fillRect(0,0,512,512)
 g.fillStyle='#fff8e7'
 g.font='bold 61px Arial, sans-serif'
 g.textBaseline='middle'
 g.textAlign='center'
 for(let i=0;i<caracteres.length;i++)g.fillText(caracteres[i],i%8*64+32,Math.floor(i/8)*96+51,48)
 const map=new T.CanvasTexture(c)
 map.anisotropy=4;map.colorSpace=T.SRGBColorSpace
 return new T.MeshBasicMaterial({map})
}
export function mallaPlacas(T,material,placas){
 const pos=[],uv=[],indices=[]
 for(const [x,y,z,dx,dz,n,ancho] of placas){
  for(let i=0;i<n.length;i++){
   const k=caracteres.indexOf(n[i]),u=k%8*64+5,v=Math.floor(k/8)*96+7
   const t=ancho*(i-n.length*.5),X=x+t*dx,Z=z+t*dz,a=pos.length/3
   const U=X+ancho*dx,V=Z+ancho*dz
   pos.push(X,y,Z,U,y,V,U,y+.136,V,X,y+.136,Z)
   uv.push(u/512,1-(v+82)/512,(u+54)/512,1-(v+82)/512,(u+54)/512,1-v/512,u/512,1-v/512)
   indices.push(a,a+1,a+2,a,a+2,a+3)
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.setIndex(indices)
 const m=new T.Mesh(geo,material)
 m.name='Barranquilla · numeración de puertas'
 return m
}
