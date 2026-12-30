// Al otro lado de la calle 91. Foto y correspondencia en rioMauro.md.
// Cada origen sigue el centro y el eje del lado largo de su propia planta.
const {cos,sin,atan2,PI}=Math
const sillar=0xc6b199,cafe=0x907865,hueso=0xe6decd,aluminio=0xd6d4c8,
 azul=0x909fad,pizarra=0x586877,plomo=0x6d7d8c,nieve=0xd5dce1,
 hierro=0x3b4040,cristal=[0x373a3c,0x434145,0x414c50,0x535353,0x584f47]
const ficha='https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2023/05/res-0450-2021.pdf#page=2'
const calle='https://yandex.com/maps/org/225911919479/'
function construir(d,q){
 const {X,Z,A,n,w,f,tono}=q
 const gris=n===5,h=+(n*3.12).toFixed(2),cal=gris?nieve:hueso,metal=gris?0x9daab1:aluminio
 const b=(x,y,z,a,o,l,c)=>d.caja(x,y,z,a,o,l,0,c)
 d.orientar(X,Z,A)
 b(0,h*.5-.98,-.519,w,h+1.96,f*2-1.038,tono)
 b(0,.181,-.45,w+.061,3.391,f*2-.79,gris?pizarra:cafe)
 b(0,h+.057,0,w+.157,.185,2*f+.124,cal)
 b(0,h+.166,0,w-.421,.058,2*f-.468,0x96938b)
 // El casetón oscuro de Alexander está retirado y tiene un lateral
 // claro. El de Mauro es más estrecho y se eleva detrás de la losa.
 const cx=gris?-7.428:-1.371,an=gris?7.223:4.835,al=gris?3.654:3.474
 b(cx,h+al/2,1.208,an,al,5.927,gris?pizarra:0xcec8bd)
 b(cx,h+al+.059,1.208,an+.146,.167,6.122,gris?plomo:cal)
 b(cx-an*.5-.06,h+al*.353,1.252,.143,al*.688,5.787,gris?azul:0xb2a799)
 for(const s of [-1,1]){
  b(s*(w*.5-.076),h+.405,0,.205,.631,2*f,cal)
  b(0,h+.412,s*(f-.061),w,.652,.188,cal)
 }
 if(gris){
  // Vertical de hormigón azul entre las dos series de terrazas.
  b(-8.53,7.112,f-.448,1.25,17.494,1.44,plomo)
  b(-4.373,7.131,f-.363,2.103,17.501,1.557,pizarra)
  b(11.654,6.936,f-.53,1.986,17.774,1.293,plomo)
  b(5.019,7.266,f-.42,.75,17.06,1.354,azul)
 }else{
  b(-1.921,5.56,f-.45,2.246,14.808,1.665,cafe)
  b(5.012,5.56,f-.504,.538,14.612,1.395,sillar)
  b(-12.824,5.482,f-.535,1.053,14.46,1.43,cafe)
  b(12.674,5.49,f-.534,1.283,14.558,1.422,cafe)
 }
 const ventanas=gris?[[-10.914,3.106],[-6.669,2.437],[.769,7.876],[8.012,5.195]]:
  [[-9.93,4.702],[-5.327,4.324],[2.012,5.464],[8.61,6.594]]
 for(let i=0;i<n;i++){
  const y=i*3.12,base=y+.157
  b(0,y+3.029,f-.233,w,.198,1.882,gris?azul:hueso)
  for(const [j,[x,l]] of ventanas.entries()){
   const bajo=i===0&&(j===1||j===2)
   const v=cristal[(i*11+j+1)%5],ante=gris?.898:1.113
   b(x,base+1.407,f-.98,l,2.737,.129,v)
   if(!bajo){
    const z=f+(gris?.305:.567)
    b(x,base+ante*.5,z,l+.044,ante,.172,gris?plomo:sillar)
    b(x,base+ante+.051,z,l+.09,.103,.209,cal)
    if(gris)b(x,base+ante+.262,z,l+.057,.055,.069,hierro)
    if(d.detalle){
     b(x,base+ante+.64,f-.886,l,.057,.126,metal)
     d.perfiles(x,base+1.38,f-.841,l,2.733,.057,l>4?5:l>2.85?3:2,false,metal)
     if(gris)for(let t=0;t<=4;t++)b(x+(t/4-.5)*l,base+ante+.166,z,.041,.225,.055,hierro)
     if(!gris&&j>=2)for(let t=1;t<6;t++)b(x+(t/6-.5)*l,base+.535,z+.091,.027,1.02,.028,cafe)
    }
   }else if(d.detalle)d.perfiles(x,base+1.336,f-.846,l,2.708,.075,j+1,false,metal)
  }
  // Ventanas del testero que se ve en escorzo desde el bloque 6.
  for(const s of [-1,1]){
   const u=s*w*.5
   for(const [j,z] of [-4.642,-.431,3.922].entries()){
    b(u+s*.029,base+1.709,z,.097,gris?1.403:1.692,2.312,cristal[(i+j)%5])
    if(d.detalle){
     b(u+s*.102,base+1.71,z,.068,gris?1.404:1.692,.068,metal)
     b(u+s*.091,base+(gris?.978:.821),z,.197,.096,2.468,cal)
    }
   }
   if(gris)b(u+s*.031,y+2.969,0,.146,.283,2*f,plomo)
  }
  for(let t=0;t<5;t++){
   const x=(t-2)*4.688
   b(x,y+1.695,-f-.045,2.354,1.533,.104,cristal[(t+i)%5])
   if(d.detalle)b(x,y+1.695,-f-.121,.056,1.542,.058,aluminio)
  }
 }
 // Los árboles tapan la planta baja. Se omiten rótulos, avisos y números.
 b(-2.115,2.947,f+1.148,5.516,.21,3.152,cal)
 b(-2.115,1.336,f-.153,4.826,2.946,.204,0x384349)
 for(const s of [-1,1]){
  b(-2.115+s*2.547,1.116,f+2.429,.293,3.441,.276,tono)
  b(-2.115+s*1.418,1.31,f+.017,.077,2.971,.149,aluminio)
 }
 const gate=f+3.27
 for(const [l,r] of [[-w/2,-3.677],[-.576,w/2]]){
  b((l+r)*.5,-.189,gate,r-l,1.25,.253,gris?plomo:cafe)
  b((l+r)*.5,1.971,gate,r-l,.088,.118,hierro)
  if(d.detalle){
   const m=Math.ceil((r-l)/.189)
   for(let i=0;i<m;i++)b(l+(i+.5)*(r-l)/m,1.184,gate,.039,1.581,.059,hierro)
  }
  for(let x=l;x<=r;x+=2.672)b(x,.993,gate,.139,2.102,.135,hierro)
 }
 if(d.detalle){
  for(let i=0;i<5;i++)d.mata(3.671+i*1.931,-.051,f+2.142,.937+.217*sin(i),i,0x4f6b3a)
  for(let i=0;i<3;i++){
   const x=4.441+i*1.488
   b(x,h+.414,-1.612,1.279,.785,1.492,0xacaea9)
   b(x,h+.501,-.821,1.097,.578,.084,0x555e5e)
   for(let j=0;j<5;j++)b(x,h+.264+.109*j,-.757,1.063,.033,.076,0x9c9d95)
  }
 }
 d.orientar()
}
function vista(q){
 const {id,nombre,numero,X,Z,A,f,w,n,x,z,fuente}=q
 const h=+(n*3.12).toFixed(2),C=cos(A),S=sin(A),p=(u,v)=>[X+C*u+S*v,Z-S*u+C*v]
 const rumbo=atan2(X-x,z-Z)
 const [px,pz]=p(-w*.42,15.668)
 const cerca=(l,r)=>[...p(l,f+3.145),...p(r,f+3.145),...p(r,f+3.389),...p(l,f+3.389)]
 return {
  id:'riomar-'+id,n:nombre,dir:'Calle 91 #55-'+numero+' · Altos de Riomar',fuente,
  x,z,a:rumbo,elevacion:-.295,radio:170,ocultar:[[X,Z]],alturaJuego:h,pisosJuego:n,
  edificio:{x:X,z:Z,h,ancho:w,nombre,encuadre:.511},
  solidos:[cerca(-w/2,-3.677),cerca(-.576,w/2)],alto:2.05,
  perspectivas:[{vista:'esquina',nombre:'Terrazas sobre la calle 91',origen:[X,Z],ojo:[px,2.24,pz],
    rumbo:atan2(X-px,pz-Z),inclinacion:-.331,campo:68}],
  alcance:q.nota,
  dibujar:d=>construir(d,q)
 }
}
export const rioMauro=[
 vista({id:'mauro',nombre:'Edificio Mauro',numero:21,fuente:ficha,
  X:-2270.9,Z:-1469.8,A:atan2(21.8,15.5),f:8.202,w:26.672,tono:sillar,n:4,
  x:-2259.19,z:-1460.825,
  nota:'Dirección según la Alcaldía. Posible cuerpo arena a la izquierda en la foto desde El Encanto. Altura, acceso y caras ocultas estimados.'}),
 vista({id:'alexander',nombre:'Edificio Alexander',numero:49,fuente:calle,
  X:-2253.6,Z:-1492.8,A:atan2(20.3,15.1),f:7.766,w:25.194,tono:azul,n:5,
  x:-2241.684,z:-1483.664,
  nota:'Probable alzado gris azulado entre Mauro y Minneapolis en la vista desde el bloque 6. Cinco plantas en la cartografía. Entrada y cara posterior sin foto directa.'})
]
