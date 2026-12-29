// Los códigos locales negativos distinguen los recintos de juego de un
// polígono de conjunto identificado en OpenStreetMap. Los ejes peatonales
// solo se usan para recorrer el modelo. No se añaden calles a la red.
export function recintoCasas(codigo,origen,bordes,pasos,sendas){
 const [X,Z,a]=origen,c=Math.cos(a),s=Math.sin(a)
 const punto=(u,v)=>[X+c*u+s*v,Z-s*u+c*v]
 const linea=([u,v,x,z])=>[...punto(u,v),...punto(x,z)]
 const [i,k,b,f]=bordes
 const contorno=Float32Array.from([...punto(i,b),...punto(k,b),...punto(k,f),...punto(i,f)])
 const frente=[]
 let izq=i
 for(const [centro,ancho] of pasos){
  frente.push([izq,f,centro-ancho/2,f])
  izq=centro+ancho/2
 }
 frente.push([izq,f,k,f])
 const lateral=[[i,b,i,f],[k,b,k,f],[i,b,k,b]]
 return delimitar(codigo,contorno,sendas.map(linea),frente.map(linea),lateral.map(linea))
}

// «recinto» pertenece a los interiores con altura absoluta en juego.js.
// Los cerramientos exteriores siempre siguen la elevación de la calle.
export function delimitar(codigo,contorno,paseos,frente,lateral,alto=1.63){
 const solidos=[...frente,...lateral].map(([x,z,U,V])=>{
  const l=Math.hypot(U-x,V-z),u=(V-z)*.115/l,v=(x-U)*.115/l
  return [x+u,z+v,U+u,V+v,U-u,V-v,x-u,z-v]
 })
 return {residenciaPropia:codigo,solidos,alto,cerramiento:{contorno,paseos,frente,lateral}}
}

export function registrarRecinto(red,q){
 const {residenciaPropia:residencia,n,dir,x,z,a,elevacion,edificio,cerramiento}=q
 const id='residencia-'+residencia
 if(residencia>=0||red.residencias.has(id))throw Error('Código de conjunto ocupado '+id)
 // Conservar la vía de servicio para caminar y excluirla de las rutas
 // de tráfico. Verificar los dos nodos antes de tocar la clasificación.
 for(const [i,x,z,X,Z] of q.tramosPrivados||[]){
  const s=red.segmentos[i]
  if(!s||s.nombre||s.soloBus||s.sinPie||s.b.salidas.length!==1||
    Math.hypot(s.a.x-x,s.a.z-z,s.b.x-X,s.b.z-Z)>.03)
   throw Error('Revisar el acceso de '+q.id+' en el tramo '+i)
  Object.assign(s,{privado:true,interno:true,pasoPie:true,peatonal:true,sinMotor:true,recinto:residencia})
 }
 red.residencias.set(id,{id,n,dir,x,z,a,elevacion,edificio,residencia,
  aPie:true,accesoPropio:true,contorno:cerramiento.contorno,paseos:cerramiento.paseos,
  interiorPeatonal:true,limiteEstimado:true})
}

// El zócalo, las rejas y los tramos de medianera se dibujan por piezas
// cortas para apoyar cada una en el terreno local. En las dos entradas
// queda abierto el ancho del sendero y la vista hacia los porches.
export function dibujarRecinto(d,cerramiento){
 const crema=0xe8e0cd,piedra=0xaba194,verde=0x384e4b
 function borde([x,z,X,Z],reja){
  const largo=Math.hypot(X-x,Z-z),n=Math.ceil(largo/2.81)
  const u=(X-x)/n,v=(Z-z)/n,w=largo/n,a=Math.atan2(z-Z,X-x)
  for(let j=0;j<n;j++){
   const m=x+u*(j+.5),k=z+v*(j+.5)
   d.orientar(m,k,a)
   const h=reja?.428:1.595
   d.caja(0,h*.5-.24,0,w+.025,h+.48,.181,0,crema)
   d.caja(0,h,0,w+.027,.076,.216,0,piedra)
   d.caja(-w*.5,.678,0,.218,1.954,.224,0,crema)
   if(j===n-1)d.caja(w*.5,.678,0,.218,1.954,.224,0,crema)
   if(!reja)continue
   for(const y of [.547,1.534])d.caja(0,y,0,w,.06,.055,0,verde)
   const barras=Math.ceil(w/(d.detalle?.128:.28))
   for(let k=0;k<barras;k++)d.caja(w*((k+.5)/barras-.5),1.013,0,.033,1.196,.042,0,verde)
   if(d.detalle){
    d.caja(-w*.5,1.664,0,.266,.091,.27,0,piedra)
    d.adoquin(0,.401,w,.518,0x789151)
    for(let t=0;t<7;t++)d.esfera(w*((t+.5)/7-.5),.249,.392,w*.118,.238,.278,t%2?0x637e38:0x496032)
   }
  }
 }
 for(const t of cerramiento.lateral)borde(t,false)
 for(const t of cerramiento.frente)borde(t,true)
 d.orientar()
}
