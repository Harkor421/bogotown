// Patios interiores de la manzana entre las carreras 59B y 64.
// Plantas de OpenStreetMap, ODbL. Sin foto atribuida a estos tres cuerpos.
const lotes=[
 [-1625.9,-1431.3,-.69949,3.33,5.27,675002176],
 [-1585.7,-1436.7,-.5271,6,10.67,675002179],
 [-1568.2,-1446.1,-.54042,3.33,4.08,675002181]
]
const cal=0xf1eee7,ocre=0xb99373,arena=0xd6c8ac,cinc=0xa69c8d,
 grafito=0x46464a,vidrio=0x596f77,granito=0xb2aaa0
function dibujar(d,i){
 const [X,Z,A,h]=lotes[i]
 d.orientar(X,Z,A)
 const b=(u,y,v,w,a,l,t,m)=>d.caja(u,y,v,w,a,l,0,t,m)
 function cuerpo(l,r,k,f,c){
  const u=(l+r)/2,v=(k+f)/2,w=r-l,a=f-k
  b(u,(h-1.33)/2,v,w,h+.81,a,c)
  b(u,.033,v,w+.019,1.134,a+.011,granito,'lavado')
  b(u,h-.177,v,w+.054,.166,a+.054,cal)
  b(u,h-.051,v,w+.061,.102,a+.061,cinc)
 }
 if(i===0){
  // El vértice de la planta cartográfica pisa el borde de la 59B.
  // El paño y el goterón se detienen antes de la calzada.
  cuerpo(-2.65,2.55,-4.571,3.17,arena)
  b(-.042,1.385,3.237,4.53,2.725,.172,grafito)
  for(const s of [-1,1]){
   const u=-.042+s*1.091
   b(u,1.376,3.341,2.112,2.576,.077,0x70685e)
   b(u,2.264,3.387,1.91,.489,.048,vidrio)
   if(d.detalle){
    d.perfiles(u,1.106,3.394,2.048,1.664,.047,8,true,grafito)
    d.perfiles(u,2.263,3.436,1.914,.512,.046,5,false,grafito)
    b(-.042+s*.139,1.472,3.464,.042,.473,.075,cinc)
   }
  }
  b(-.05,2.929,3.301,5.256,.136,.326,cal)
  for(const z of [-3.285,-.119,1.989]){
   b(2.579,2.169,z,.113,.685,1.492,grafito)
   if(d.detalle)for(let j=-2;j<3;j++)b(2.64,2.173+j*.129,z,.123,.051,1.455,cal)
  }
  for(const s of [-1,1])b(-.05+s*2.506,h+.052,-.688,.163,.173,7.716,cal)
 }else if(i===1){
  // El brazo queda a unos 60 cm de la torre de cuatro niveles.
  // Pared ciega en ese tramo y vanos abiertos al entrante del patio.
  cuerpo(-5.334,5.296,-7.593,1.826,0xe9dccc)
  cuerpo(-.872,5.296,1.826,7.52,0xe9dccc)
  b(-3.058,1.218,1.873,1.426,2.724,.173,grafito)
  b(-3.059,1.228,1.982,1.263,2.5,.078,0x76503e)
  b(-3.058,2.791,2.272,2.501,.167,1.037,cal)
  if(d.detalle)b(-2.609,1.184,2.068,.052,.481,.076,cinc)
  for(const y of [1.781,4.534]){
   if(y>3){
    b(-3.009,y,1.89,3.237,1.706,.166,grafito)
    b(-3.009,y,2,3.084,1.568,.096,vidrio)
    d.perfiles(-3.009,y,2.08,3.147,1.599,.081,3,false,cal)
   }
   for(const z of [-5.161,-1.127,3.288,5.983]){
    const w=z<0?2.29:1.827
    for(const s of [-1,1]){
     const x=s>0?5.296:z<0?-5.334:-.872
     b(x+s*.068,y,z,.148,1.457,w,cal)
     b(x+s*.153,y,z,.048,1.316,w-.149,vidrio)
     if(d.detalle){
      b(x+s*.205,y,z,.063,1.348,.062,grafito)
      b(x+s*.164,y-.762,z,.245,.091,w+.13,granito)
     }
    }
   }
   for(const x of [-3.624,-.488,3.08]){
    b(x,y,-7.679,2.078,1.418,.188,ocre)
    b(x,y,-7.801,1.947,1.299,.092,vidrio)
    if(d.detalle)b(x,y,-7.887,.064,1.329,.091,grafito)
   }
  }
  b(5.374,3.133,-.046,.294,.171,15.126,cal)
  b(5.294,6.119,-.042,.126,.255,15.152,cal)
  b(-.031,6.119,-7.584,10.602,.255,.126,cal)
  b(-5.294,6.119,-2.879,.126,.255,9.429,cal)
  b(-.885,6.119,4.712,.126,.255,5.706,cal)
 }else{
  // Cuerpo estrecho separado tanto de la casa del lado de la 64
  // como de la planta en L. Sin supuesto acceso directo a la calle.
  cuerpo(-1.975,2.083,-3.076,3.108,0xe3e2d7)
  b(.049,1.431,3.159,2.18,2.844,.17,grafito)
  for(const s of [-1,1]){
   const x=.05+s*.502
   b(x,1.412,3.257,.942,2.699,.077,0x6b7977)
   d.perfiles(x,2.233,3.296,.857,.662,.054,8,true,grafito)
   b(x,1.701,3.313,.958,.075,.068,cal)
  }
  b(.062,2.899,3.348,2.851,.161,.661,cal)
  for(const z of [-1.366,1.453]){
   b(-2.024,2.153,z,.146,.865,1.631,grafito)
   b(-2.113,2.142,z,.058,.759,1.517,vidrio)
   if(d.detalle)b(-2.164,2.142,z,.076,.058,1.555,cinc)
  }
  if(d.detalle)for(let k=-5;k<=5;k++)b(.053+k*.367,h+.023,.019,.041,.061,6.213,0xd2cfc2)
 }
 d.orientar()
}
function lugar(i,id,n,dir,alcance,ojo,mirada,patio,vuelo){
 const [X,Z,A,h,ancho,osm]=lotes[i],p=(u,v)=>[X+u*Math.cos(A)+v*Math.sin(A),Z-u*Math.sin(A)+v*Math.cos(A)]
 const [x,z]=p(...ojo),[tx,tz]=p(...mirada)
 function toma(vista,nombre,[u,y,v],x=0,t=0,a=h-.45){
  const [cx,cz]=p(u,v),[dx,dz]=p(x,t)
  return {vista,nombre,origen:[X,Z],ojo:[cx,y,cz],rumbo:Math.atan2(dx-cx,cz-dz),
   inclinacion:Math.atan2(y-a,Math.hypot(dx-cx,dz-cz)),campo:60}
 }
 return {id:'riomar-'+id,n,dir:dir+' · Riomar',x,z,a:Math.atan2(tx-x,z-tz),elevacion:-.083,radio:130,
  alturaJuego:h,pisosJuego:0,ocultar:[[X,Z]],edificio:{x:X,z:Z,h,ancho,encuadre:.482,nombre:n},
  fuente:'https://www.openstreetmap.org/way/'+osm,alcance:alcance+' Sin foto propia. Altura, uso y fachada provisionales.',
  perspectivas:[toma('patio','Costado del patio',patio,...mirada,2.022),toma('planta','Cubierta y linderos',vuelo)],
  dibujar(d){dibujar(d,i)}}
}
export const rioEntrePatios=[
 lugar(0,'corto-59b','Frente corto junto a la terraza','Carrera 59B entre calles 85 y 86',
  'Planta junto al antejardín de la casa del 85-156. Placa pendiente.',[-.026,9.178],[0,3.16],[5.537,3.987,4.841],[7.682,14.76,6.769]),
 lugar(1,'tras-ocre','Patio detrás del edificio ocre','Interior de la manzana de la 59B',
  'Planta en L detrás del bloque de cuatro niveles. Se desconoce si comparten acceso.',[-3.42,6.642],[-3.059,1.871],[-7.57,4.207,5.77],[-9.198,19.275,2.972]),
 lugar(2,'cubierto-64','Anexo entre la 59B y la 64','Interior de la manzana de la 64',
  'Cuerpo de unos cuatro por seis metros. Propiedad y relación con los vecinos por verificar.',[-.064,8.818],[.042,3.113],[-4.984,3.123,4.567],[6.478,12.667,4.768])
]
