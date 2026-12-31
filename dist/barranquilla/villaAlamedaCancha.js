// Patio de Alameda 100-46. El replanteo sigue las lamas detrás de la
// torre oriental y el límite con Villa Marisol. Ver villaAlamedaCancha.md.
const {sin,cos,PI}=Math
const ref=[-3710.795,-943.921,-.480762]
const lugar=(u,v)=>[ref[0]+cos(ref[2])*u+sin(ref[2])*v,ref[1]-sin(ref[2])*u+cos(ref[2])*v]
const y=1.5343,cx=7.3214,cz=-39.3853,r=3.1072,w=1.4802
export const vistaCancha100=(()=>{
 const [x,z]=lugar(12.27146,-40.77731)
 return {vista:'minifutbol',nombre:'Minifútbol entre las torres y las casas',origen:ref.slice(0,2),
  ojo:[x,2.43935,z],rumbo:-1.97708-ref[2],inclinacion:.03216,campo:360/PI*Math.atan(256/486.621),encuadre:.756}
})()
export const baseCancha100=[...lugar(1.806,-41.134),...lugar(15.469,-41.134),
 ...lugar(15.469,-37.392),...lugar(1.806,-37.392)]

const blanco=0xf0ecdc,ladrillo=0xad6148,metal=0xdbd6ca,verde=0x537537
function arco(d,s){
 const x=cx+s*r,atras=x+s*.362
 const varilla=(x0,y0,z0,x1,y1,z1,e=.013,t=blanco)=>d.viga(x0,y+y0,cz+z0,x1,y+y1,cz+z1,e,t)
 for(const v of [-.4724,.4724]){
  varilla(x,0,v,x,.5902,v)
  varilla(x,.59,v,atras,.485,v)
  varilla(atras,.485,v,atras,0,v)
  varilla(x,.014,v,atras,.014,v)
  if(d.detalle){
   for(let i=1;i<5;i++)varilla(x+s*.0724*i,.01,v,x+s*.0724*i,.584-i*.021,v,.003)
   for(let i=1;i<7;i++)varilla(x,.082*i,v,atras,.07*i,v,.003)
  }
 }
 varilla(x,.59,-.4724,x,.59,.4724)
 varilla(atras,.485,-.4724,atras,.485,.4724)
 varilla(atras,.011,-.4724,atras,.011,.4724)
 if(!d.detalle)return
 for(let k=-6;k<=6;k++){
  const v=k*.071
  varilla(atras,.011,v,atras,.482,v,.003)
  varilla(atras,.482,v,x,.584,v,.003)
 }
 for(let i=1;i<=6;i++)varilla(atras,.071*i,-.4724,atras,.071*i,.4724,.003)
 for(let i=1;i<5;i++)varilla(x+s*.0724*i,.584-i*.021,-.4724,x+s*.0724*i,.584-i*.021,.4724,.003)
}

export function cancha100(d,c){
 // El cuerpo de la torre permanece en su planta. El pequeño patio
 // ocupa solo la franja libre delante del muro con lamas.
 const b=(x,h,z,l,t,a,m=blanco)=>c(x,y+h,z,l,t,a,m)
 b(8.637,-.993,-39.329,13.663,1.936,3.594,ladrillo)
 b(8.641,-.025,-39.327,13.65,.05,3.598,verde)
 for(let k=0;k<18;k++)b(2.195+k*.745,.002,-39.324,.694,.007,3.593,k%2?0x537d38:0x577c39)
 for(const s of [-1,1]){
  b(cx,.01,cz+s*w,2*r,.009,.035)
  b(cx+s*r,.011,cz,.034,.012,2*w)
  for(const j of [-1,1])b(cx+s*(r-.322),.012,cz+j*.733,.641,.012,.031)
  b(cx+s*(r-.642),.012,cz,.031,.013,1.482)
  arco(d,s)
 }
 b(cx,.01,cz,.025,.012,w*2)
 for(let j=0;j<24;j++){
  const a=j*PI/12,t=(j+1)*PI/12
  d.viga(cx+.381*cos(a),y+.011,cz+.381*sin(a),cx+.381*cos(t),y+.011,cz+.381*sin(t),.014,blanco)
 }
 // Zócalo, grada junto al arco del fondo y dos paños de reja.
 b(2.92,.071,-39.279,1.674,.166,3.767,0x928675)
 b(2.538,.18,-39.285,.822,.088,3.741,verde)
 for(const [x,z,a,l,n] of [[8.625,-41.039,0,13.64,6],[1.923,-39.242,PI/2,3.731,2]]){
  const rect=(h,k,f,t)=>d.caja(x,y+h,z,l,k,f,a,t)
  rect(.297,.63,.154,ladrillo)
  rect(.597,.062,.181,metal)
  rect(1.684,.043,.052,metal)
  for(let k=0;k<n;k++){
   const u=(k+.5-n/2)*l/n,m=x+cos(a)*u,v=z-sin(a)*u
   d.verja(m,y+1.153,v,l/n,1.062,.057,a,blanco)
   if(!d.detalle)for(let j=-2;j<=2;j++){
    const g=j*l/(n*5)
    b(m+g*cos(a),1.166,v-g*sin(a),.031,1.069,.031)
   }
  }
 }
 d.tronco(2.648,y+1.371,-40.921,.038,.038,2.706,metal)
 d.esfera(2.648,y+2.764,-40.921,.114,.117,.112,blanco)
 // Las franjas de rejilla y los paños de mampostería sustituyen a
 // las lamas preliminares. Un dintel claro recoge las luces empotradas.
 for(const [x,l] of [[3.563,6.121],[9.199,3.949],[12.886,2.15]]){
  b(x,1.468,-37.626,l,1.627,.132,0x48565b)
  b(x,.307,-37.621,l,.713,.138,ladrillo)
  if(d.detalle)for(let j=0;j<14;j++)b(x,.714+j*.117,-37.709,l,.074,.067,0xbfc7c3)
 }
 for(const x of [.481,6.899,11.49,14.112])b(x,.981,-37.627,.457,2.69,.317,ladrillo)
 b(7.156,2.222,-37.917,14.298,.173,1.095)
 if(d.detalle)for(let k=0;k<7;k++)b(.993+1.99*k,2.128,-38.187,.088,.035,.098,0xffecc4)
}
