// Enlaza el umbral y las losetas. Las huellas y vías proceden del mapa, el despiece es aproximado.
import {edificioCentro} from './frentesCentro.js'
import {alturaBarrioAbajo} from './barrioAbajo.js'

const {hypot,abs,max,min}=Math
export function entradas(m,lista,red){
 for(const b of lista){
  const zona=edificioCentro(b.osm)||alturaBarrioAbajo(b.osm)
  if(!zona&&!b.numeracion&&!b.ficha?.nombre)continue
  if(b.especial||b.parcela||!b.huella||b.oficina)continue
  const p=b.huella
  const frente=b.frente
  const lados=b.osm===785627055?[0,3]:b.osm===793478626||b.osm===794730854?[0,1]:b.osm===779915968||b.osm===794730844?[1,2]:[frente]
  for(const lado of lados){
   const j=lado*2,k=(j+2)%p.length,x=p[j],z=p[j+1]
   const l=hypot(p[k]-x,p[k+1]-z)
   if(l<2.8||l>33)continue
   const dx=(p[k]-x)/l,dz=(p[k+1]-z)/l
   const estrecho=!zona&&!b.censo&&!b.ficha?.nombre&&b.tipo==='casa'
   const ancho=estrecho?min(l*.67,1.85):l
   const centro=estrecho?max(ancho/2,min(l-ancho/2,b.numeracion[4]*.1)):l/2
   // Solo se ocupa parte de la franja entre fachada y sardinel de la misma calzada.
   const X=x+dx*centro,Z=z+dz*centro
   const c=red.cerca(X,Z,1,22)
   if(!c||((c.z-Z)*dx-(c.x-X)*dz)<.8*c.d)continue
   const fondo=c.d-c.s.an*.5-1.38
   if(fondo<.32||fondo>(zona?14:9.6))continue
   const n=zona?Math.ceil(ancho/1.08):1
   const punto=(a,t,y)=>[x+dx*a-dz*t,y,z+dz*a+dx*t]
   const colorBase=zona&&(b.osm===783602268||b.osm===783602269||b.osm===793496030)?0xaf7763:0xcabfb0
   function borde(a){
    const v=a-centro
    const d=fondo-v*(dx*c.s.dx+dz*c.s.dz)*(-dz*c.s.dx+dx*c.s.dz)
    return max(0,min(fondo+1.25,d))
   }
   for(let i=0;i<n;i++){
    const izq=centro-ancho*.5+ancho*i/n,der=izq+ancho/n-.021
    const d=borde(izq),e=borde(der)
    if(zona){
     const t=punto((izq+der)/2,(d+e)/2,.059),c2=red.cerca(t[0],t[2],1,10)
     if(c2&&c2.d<c2.s.an*.5+.2)continue
    }
    const y=.047+.001*(b.osm%9)
    const baldosas=zona?max(1,Math.ceil(fondo/1.25)):1
    for(let r=0;r<baldosas;r++){
     const a=r/baldosas,f=(r+1)/baldosas
     const color=colorBase-0x010101*((r+i*2)%4)*3
     m.cuadro(punto(izq,d*a,y),punto(izq,d*f-.016,y),punto(der,e*f-.016,y),punto(der,e*a,y),color)
    }
   }
  }
 }
}
