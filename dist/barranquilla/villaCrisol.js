// Villa Santos. La ubicación del marcador de El Crisol se documenta
// en norte/villaCrisol.md. Los seis contornos son de © colaboradores
// de OpenStreetMap, ODbL. Sin atribuir la casa anunciada a una planta.
const {PI,sin,cos,atan2}=Math
const A=2.6836,C=cos(A),S=sin(A),cal=0xeee8dc,arena=0xe4c9a6,piedra=0xb7ada2,
 albero=0xd8ae80,azul=0x58717c,madera=0x805b46,metal=0x515759
// OSM, centro, límites en el plano local, altura y tono estimado.
const piezas=[
 [751642926,-3254.6,-828.9,-6.147,6.061,-3.89,3.823,3.12,cal],
 [751642925,-3257.5,-822.2,-4.159,4.092,-2.977,3.086,3.12,arena],
 [751642923,-3259.7,-816.9,-2.303,2.326,-2.766,2.701,3.12,cal],
 [751642924,-3256.2,-809,-14.403,14.423,-2.795,2.718,6,arena],
 [751642927,-3244,-812.8,-3.869,3.936,-5.501,5.591,3.12,albero],
 [751642928,-3238.8,-821.2,-5.523,5.454,-4.157,4.159,3.12,cal]
]
function cuerpo(d,[id,x,z,l,r,g,f,h,c]){
 const ancho=r-l,fondo=f-g,u=(l+r)*.5,v=(g+f)*.5
 const b=(a,y,e,w,m,k,tono)=>d.caja(a,y,e,w,m,k,0,tono)
 const girar=(s=0)=>d.orientar(x,z,A+s*PI/2)
 function ventana(a,y,e,w,m=1.121){
  const s=Math.sign(e)
  b(a,y,e+s*.021,w,m,.067,metal)
  b(a,y,e+s*.066,w-.094,m-.096,.043,azul)
  d.perfiles(a,y,e+s*.108,w-.075,m-.062,.047,w>2.591?5:3,false,cal)
  if(d.detalle)b(a,y-m*.5-.024,e+s*.079,w+.073,.073,.163,piedra)
 }
 function paso(a,y,e,w){
  b(a,y+1.167,e+.041,w+.177,2.392,.126,piedra)
  b(a,y+1.134,e+.123,w,2.266,.087,madera)
  b(a,y+2.423,e+.233,w+.308,.139,.53,cal)
  b(a,y-.117,e+.217,w+.354,.289,.492,piedra)
  if(d.detalle){
   b(a,y+2.051,e+.176,w-.074,.229,.026,metal)
   b(a+.381*w,y+1.097,e+.21,.056,.432,.081,cal)
  }
 }
 girar()
 if(id===751642924){
  b(u,.732,v,ancho,4.098,fondo,c)
  b(u,4.3135,v-.113,ancho,3.065,fondo-.226,c)
 }else b(u,(h-1.481)/2,v,ancho,h+1.153,fondo,c)
 b(u,h-.113,v,ancho-.039,.102,fondo-.031,piedra)
 b(u,h-.031,v,ancho-.098,.062,fondo-.101,0xbeb8ac)
 if(id===751642926){
  // Cuatro cuerpos se escalonan por el eje de este frente.
  paso(-3.733,.315,f,1.27)
  ventana(-.661,1.573,f,2.36,1.348)
  b(3.396,.887,f+.022,3.759,2.524,.086,metal)
  d.perfiles(3.396,.887,f+.081,3.711,2.454,.061,8,true,piedra)
  b(3.396,2.254,f+.161,4.114,.211,.398,arena)
  b(-2.233,2.878,f+.11,7.817,.136,.302,arena)
  for(const s of [-1,1]){
   girar(s)
   for(const t of [-1.921,1.818])ventana(t,1.473-s*.343,s>0?r:-l,1.547)
  }
 }else if(id===751642924){
  // Sólo hay 6 m provisionales para la barra posterior. Se evitan
  // puertas frente al estrechamiento ocupado por el cuerpo 923.
  paso(-.403,-.083,f,1.483)
  for(const [a,y] of [[-11.996,2.023],[-7.38,1.896],[-3.679,1.691],[2.18,1.459],[11.919,.812]])ventana(a,y,f,2.183)
  for(const a of [-12.238,-8.135,-4.028,.12,4.113,8.316,12.319]){
   ventana(a,4.457,f-.226,2.013,1.369)
   ventana(a,4.416,g,1.892)
  }
  b(u,3.088,f-.123,ancho-.076,.113,.219,cal)
 }else if(id===751642928){
  paso(2.467,-.226,f,1.479)
  for(const a of [-3.811,-.626])ventana(a,1.694-.083*a,f,2.119)
  b(-2.178,2.692,f+.092,5.893,.148,.256,arena)
  girar(1)
  for(const a of [-2.192,1.815])ventana(a,1.26,r,1.822)
 }else{
  // Ventanas laterales hacia el patio. No se atraviesan medianeras.
  const s=id===751642927?1:-1
  girar(s)
  const e=s>0?r:-l
  if(s>0)paso(2.974,-.193,e,1.174)
  for(const t of s>0?[-3.735,-.176]:[-1.348,1.343])ventana(t,1.607-s*.192,e,s>0?2.136:1.339)
  girar(-s)
  ventana(0,1.595+s*.11,s>0?-l:r,1.876)
 }
}
const [,X,Z]=piezas[0]
const punto=(u,v)=>[X+C*u+S*v,Z-S*u+C*v]
function toma(vista,nombre,u,v,h,a,b,y,campo){
 const [x,z]=punto(u,v),[m,n]=punto(a,b)
 return {vista,nombre,ojo:[x,h,z],origen:[X,Z],rumbo:atan2(m-x,z-n),campo,
  inclinacion:atan2(h-y,Math.hypot(x-m,z-n))}
}
const [x,z]=punto(-3.214,12.248)
export const villaCrisol=[{
 id:'villa-sector-crisol',n:'Sector de El Crisol',dir:'Carrera 48 entre calles 96A y 98 · Villa Santos',
 x,z,a:-A,elevacion:-.04,radio:137,ocultar:piezas.map(p=>p.slice(1,3)),
 fuente:'https://www.metrocuadrado.com/inmueble/arriendo-casa-barranquilla-villa-santos-3-habitaciones-3-banos-1-garajes/16396-M6818303',
 alcance:'Marcador de El Crisol sobre el frente. Seis contornos, cinco de un piso. Límites del conjunto y alzados sin verificar.',
 perspectivas:[
  toma('frentes','Dos frentes hacia la 48',-7.361,19.446,6.187,-3.267,3.793,1.642,66),
  toma('patio','Espacio entre los cuerpos',-9.241,.167,2.831,-9.873,-15.493,3.788,69),
  toma('planta','Retiros y cuerpo posterior',-7.888,10.519,32.174,-7.454,-14.364,2.09,58)
 ],dibujar(d){for(const p of piezas)cuerpo(d,p);d.orientar()}
}]
