// Huellas de los cinco anexos sin foto de fachada en Buenavista.
// © colaboradores de OpenStreetMap, ODbL. Ver norte/buenaPlantas.md.
// Cada par está en metros de juego. Las fachadas son provisionales.
const {hypot,atan2,cos,sin}=Math
const palm=['Palm Avenue','Calle 99 #56-41',0xd18a65,0xe8c5a2]
const castellana=['La Castellana','Carrera 52 #98-105',0xf2d59e,0xfff2d8]
const vizcaya=['Vizcaya','Carrera 52 #98-187',0xe8d8b8,0xf5ebd6]
const piezas=[
 [palm,'palm-acceso','Junto a la entrada',1366735820,-2891.1,-1832.5,
  [-2893.1,-1837.4,-2897.2,-1830.5,-2890.7,-1825.1,-2884.1,-1834.9],
  [-2900.1,-1832.5],0,'Planta trapezoidal hacia la calle 99. Separada de la caseta junto al portón.'],
 [palm,'palm-cancha','Junto a la cancha',682947246,-2950.4,-1818.3,
  [-2952.4,-1811.8,-2945.6,-1813.5,-2948.4,-1824.8,-2955.2,-1823.1],
  [-2941.4,-1818.3],1,'Pieza al sur de la cancha. La mención de un salón social en la inspección no determina su ubicación.'],
 [castellana,'castellana-chaflan','Anexo en chaflán',677161647,-3283.6,-1361,
  [-3287,-1358.9,-3280.3,-1358.8,-3284.8,-1363.2,-3287,-1363.2],
  [-3288.1,-1368.8],2,'El lado diagonal sigue la planta de la esquina. Falta comprobar si comparte cubierta con el cuerpo contiguo.'],
 [castellana,'castellana-lindero','Junto al lindero',677161648,-3284,-1356,
  [-3281,-1353.4,-3281,-1358.7,-3287,-1358.7,-3287.1,-1353.4],
  [-3284,-1347],3,'Pieza rectangular contigua al chaflán. El pabellón de la piscina está en el otro extremo.'],
 [vizcaya,'vizcaya-anexo','Anexo entre el patio y las casas',677169765,-3384,-1329.3,
  [-3377.3,-1323.8,-3375.5,-1331.2,-3390.7,-1334.7,-3392.4,-1327.4],
  [-3394.4,-1335.3],1,'Su lado largo sigue el eje de la terraza de las piscinas. La distribución del frente hacia el agua es tentativa.']
]
// El orden de los cuatro puntos da la normal exterior en +Z local.
// Los muros se desplazan hacia dentro para no invadir el paso vecino.
function anexo(d,pieza){
 const [[,,tono,marfil],,,,x,z,p,,frente]=pieza
 const canto=0x786958,h=3.33
 d.orientar(x,z)
 d.superficie(0,h-.209,0,'Azotea · '+pieza[3],T=>{
  const geometria=new T.BufferGeometry(),v=[]
  for(let i=0;i<p.length;i+=2)v.push(p[i]-x,0,p[i+1]-z)
  geometria.setAttribute('position',new T.Float32BufferAttribute(v,3))
  geometria.setIndex([0,1,2,0,2,3])
  geometria.computeVertexNormals()
  return {geometria}
 })
 for(let i=0;i<4;i++){
  const j=i*2,k=(j+2)%8,dx=p[k]-p[j],dz=p[k+1]-p[j+1]
  const w=hypot(dx,dz),a=atan2(-dz,dx),C=cos(a),S=sin(a)
  const u=p[j]+dx*.5-x,v=p[j+1]+dz*.5-z
  function b(l,y,f,ancho,alto,fondo,color){
   d.caja(u+l*C+f*S,y,v-l*S+f*C,ancho,alto,fondo,a,color)
  }
  b(0,.626,-.101,w,5.166,.202,tono)
  b(0,-.656,-.108,w+.014,2.021,.234,canto)
  b(0,3.255,-.093,w+.03,.15,.241,marfil)
  // Los dos paños que se miran a diez centímetros se dejan ciegos.
  if((pieza[3]===677161647&&i===0)||(pieza[3]===677161648&&i===1))continue
  b(0,2.914,-.054,w,.146,.173,marfil)
  if(d.detalle){
   b(0,3.023,-.038,w,.023,.13,canto)
   b(0,.382,-.056,w,.083,.167,marfil)
   for(const s of [-1,1])b((w*.5-.14)*s,1.637,-.065,.186,2.46,.193,marfil)
  }
  if(i===frente){
   const n=Math.max(1,Math.floor((w-.64)/2.34)),paso=(w-.68)/n
   for(let t=0;t<n;t++){
    const a0=paso*(t-(n-1)*.5),ancho=paso-.33
    b(a0,1.674,.018,ancho,1.673,.061,0x4a5f66)
    b(a0,.814,.043,ancho+.118,.105,.147,marfil)
    if(d.detalle){
     for(const s of [-1,0,1])b(a0+s*(ancho-.058)*.5,1.681,.065,.059,1.714,.042,marfil)
     b(a0,2.313,.063,ancho,.046,.061,marfil)
    }
   }
  }
 }
 d.orientar()
}
export const buenaPlantas=piezas.map(r=>{
 const [[nombre,dir],id,titulo,osm,u,v,,[x,z],,nota]=r
 const n=nombre+' · '+titulo
 const [X,Z]=id==='castellana-chaflan'?[-3283.8,-1358.5]:[u,v]
 return {id:'buena-'+id,n,dir,fuente:'https://www.openstreetmap.org/way/'+osm,
  x,z,a:atan2(u-x,z-v),radio:106,elevacion:.021,alturaJuego:3.33,pisosJuego:1,
  ocultar:[[u,v]],dibujar:d=>anexo(d,r),
  alcance:nota+' Solo planta. Un nivel, acabados y vanos estimados. Falta una foto del anexo.',
  perspectivas:[{vista:'planta',nombre:'Contorno y entorno',origen:[u,v],
   ojo:[x,14.2,z],rumbo:atan2(X-x,z-Z),inclinacion:atan2(12,hypot(X-x,Z-z)),campo:67}]}
})
