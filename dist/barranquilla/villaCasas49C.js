// Carrera 49C. Coordenadas en metros a partir de la esquina izquierda
// de cada frente. Huellas de © colaboradores de OpenStreetMap, ODbL.
import {destinoPlanta} from './plantasNorte.js'
import {entrada} from './villaCalle102.js'
const {atan2,cos,sin,hypot,PI}=Math
const marfil=0xf3efe5,nieve=0xfefcf2,alum=0x2d2628,acero=0xbcbab5
function casa(q,id,n,dir,fuente,alcance,calle,arriba,acera,s,detalle,vistas){
 const i=q.frentePropio,[x,z]=q.p[i],[a,b]=q.p[(i+1)%q.p.length]
 const w=hypot(a-x,b-z),g=atan2(z-b,a-x),C=cos(g),S=sin(g)
 const u=x*C-z*S,v=x*S+z*C
 const punto=(m,r)=>[q.x+x+m*C+r*S,q.z+z-m*S+r*C]
 const mira=punto(w*(.5-(w<9?.245:.057)*s),.2)
 const t=destinoPlanta(q,'villa-'+id,n,dir,fuente,alcance,calle,mira,arriba)
 t.pisosJuego=q.pisos
 for(const [vista,nombre,m,h,r,dx,dz,inclinacion,campo] of vistas||[]){
  const [X,Z]=punto(m,r)
  t.perspectivas.push({vista,nombre,origen:[q.x,q.z],ojo:[X,h,Z],rumbo:atan2(dx-m,r-dz)-g,inclinacion,campo})
 }
 return {...t,dibujar(d){
  t.dibujar(d)
  if(!q.portada)entrada(d,q,acera,s)
  if(!detalle)return
  d.orientar(q.x,q.z,g)
  const caja=(x,y,z,w,h,l,c,a=0)=>d.caja(x+u,y,z+v,w,h,l,a,c)
  const bola=(x,y,z,w,h,l,c)=>d.redondo(x+u,y,z+v,w,h,l,c)
  const barra=(x,y,z,a,b,r,e,c)=>d.viga(x+u,y,z+v,a+u,b,r+v,e,c)
  const cristal=(x,y,z,w,h,l,c)=>d.detalle&&d.cristalClaro(x+u,y,z+v,w,h,l,c)
  const suelo=(X,Y,Z,w,f,terrazo=false,luz=[0,0,0,0])=>{
   caja(X,Y-.038,Z,w,.072,f,0xded4c0)
   if(d.detalle)d.superficie(u+X,Y,v+Z,'Piso · '+id,T=>({
    geometria:new T.PlaneGeometry(w,f).rotateX(-PI/2),terrazo,
    vanosEsquina:[[w,f],luz,[0,0,0,0]]
   }))
  }
  detalle({d,u,v,caja,bola,barra,cristal,suelo})
  d.orientar()
 }}
}

export {casa,marfil,nieve,alum,acero}
