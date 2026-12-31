import {cota} from './terreno.js'
import {clave,lotes} from './geografia.js'
import {silueta} from './retranqueos.js'
import {acabadoLejano,volumenesLejanos} from './horizonte.js'

// Plano de masas del norte a partir de los cuerpos del modelo de calle.
// Se evalúa solo al cargar el mapa. No hay una segunda copia de las plantas.
// El signo identifica los edificios sin retícula de ventanas a distancia.
const perfiles=new Map([
 ['ghl-collection',1],['ghl-barranquilla',1],['villa-alameda-towers',1],
 ['buena-palm-avenue',1],['buena-bonavista',1],
 ['riomar-lunique',1],['riomar-american-golf',1],['villa-torre-gaia',1],
 ['plaza-del-parque',-1],['buena-homecenter',-1],['buena-constructor',-1],
 ['buena-alkosto',-1],['villa-santa-teresita',-1],['riomar-marymount',-1]
])
const omitir=()=>{}
function edificiosLejanos(red){
 const celdas=new Map(),incluidos=new Set()
 const {sin,cos,floor,min,max}=Math
 for(const [id,tipo] of perfiles){
  const q=red.norte?.get(id)
  if(!q?.dibujar)continue
  let X=0,Z=0,A=0,C=1,S=0
  const semilla=((q.x*10|0)*73856093^(q.z*10|0)*19349663)>>>0
  function orientar(x=0,z=0,a=0){X=x;Z=z;A=a;C=cos(a);S=sin(a)}
  function caja(u,y,v,w,h,d,a,tonoNorte){
   // Conservar las alas, losas de cubierta y paños grandes. Se descartan
   // ventanas individuales, tablillas y piezas que nunca superan un píxel.
   if(!(max(w,d)>4&&min(w,d)>=1.1&&(h>2.1||h>.16&&w*d>158||id==='buena-palm-avenue'&&h>1.4&&y>60)))return
   const x=X+C*u+S*v,z=Z-S*u+C*v,k=clave(x,z)
   if(!celdas.has(k))celdas.set(k,{i:floor(x/256),j:floor(z/256),bloques:[]})
   const alto=y+h/2-max(0,y-h/2)
   // Una zapata puede descender varios metros por la ladera. Solo el
   // tramo que queda al aire contribuye al número visible de hileras.
   const filas=tipo>0&&alto>11.9&&min(w,d)>3?Math.round(alto/3.12):0
   celdas.get(k).bloques.push({x,z,w,h,d,a:A+a,y:y-h/2,baseX:X,baseZ:Z,tonoNorte,semilla,filas,id})
   incluidos.add(q)
  }
  // Estos elementos no modifican el contorno de los edificios seleccionados.
  q.dibujar({detalle:false,orientar,caja,ventanaArco:omitir,planta:omitir,
   superficie:omitir,cojin:omitir,losa:omitir,balaustre:omitir,esfera:omitir,adoquin:omitir,perfiles:omitir,panel:omitir,aviso:omitir,arbol:omitir,farol:omitir,tronco:omitir,viga:omitir,
   mata:omitir,bajoMarquesina:omitir,cieloRaso:omitir,cristalClaro:omitir,verja:omitir,tejado:omitir})
 }
 const generico=b=>b.osm!==682902319&&!incluidos.has(red.modeloNorte?.(b))
 return {celdas,generico,incluidos}
}

// El nivel cero aún usa el plano de masas de estos sitios. Cuando la
// manzana recibe detalle de calle se oculta el tramo completo en bloque.
function mostrarTramo(tramo,grupo,visible,basico=false){
 const {inst,original}=grupo,ini=tramo.inicio*16,fin=ini+tramo.n*16
 const limite=visible?fin:basico?ini+tramo.propios*16:ini
 for(let j=ini+13;j<fin;j+=16)inst.instanceMatrix.array[j]=j<limite?original[j]:-500
 inst.instanceMatrix.needsUpdate=true
}

export function crearHorizonte(T,red,escena){
 const cubo=new T.BoxGeometry(),pintura=acabadoLejano(new T.MeshLambertMaterial())
 const matriz=new T.Matrix4(),color=new T.Color()
 const siluetas=new Map,porCelda=new Map
 const perfiles=edificiosLejanos(red)
 function agregar(k,m,bloques,propios){
  if(!bloques.length)return
  const grupo=Math.floor(m.i/4)*1000+Math.floor(m.j/4)
  if(!siluetas.has(grupo))siluetas.set(grupo,[])
  const lote=siluetas.get(grupo)
  porCelda.set(k,{grupo,inicio:lote.length,n:bloques.length,propios})
  lote.push(...bloques)
 }
 for(const [k,m] of red.manzanas){
  const especiales=perfiles.celdas.get(k)?.bloques
  const comunes=lotes(m,true,true).filter(b=>(b.h>12||b.w>27)&&perfiles.generico(b)).flatMap(silueta)
  agregar(k,m,especiales?[...especiales,...comunes]:comunes,especiales?.length||0)
 }
 for(const [k,m] of perfiles.celdas)if(!red.manzanas.has(k))agregar(k,m,m.bloques,m.bloques.length)
 for(const [id,edificios] of siluetas){
  const inst=volumenesLejanos(T,cubo,pintura,edificios)
  edificios.forEach((b,i)=>{
   const margen=b.filas===undefined ? .88 : 1
   matriz.makeRotationY(b.a).scale(new T.Vector3(b.w*margen,b.h,b.d*margen)).setPosition(b.x,cota(b.baseX??b.x,b.baseZ??b.z)+(b.baseY||0)+(b.y||0)+b.h*.5,b.z)
   inst.setMatrixAt(i,matriz);inst.setColorAt(i,color.set(b.tonoNorte??[0xb4a697,0xc9bcb1,0xa4acb2,0xcead8e][b.semilla%4]))
  })
  escena.add(inst)
  siluetas.set(id,{inst,original:inst.instanceMatrix.array.slice()})
 }
 // Oculta la caja lejana solo cuando la celda de detalle está lista.
 function sustituir(k,visible,basico=false){
  const tramo=porCelda.get(k)
  if(tramo)mostrarTramo(tramo,siluetas.get(tramo.grupo),visible,basico)
 }
 return {perfiles,pintura,siluetas,porCelda,sustituir}
}
