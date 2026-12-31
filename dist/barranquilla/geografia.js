import {claveVolumenNorte} from './volumenesNorte.js'
import {plantaCasaCujavante} from './pistaVillaTerreno.js'
import {ajustarVilla47} from './villa47.js'
import {plantaOlimpica,olimpicaVilla} from './villaTiendas.js'
import {prepararMarisol} from './villaMarisol.js'
import {prepararIpanema} from './ipanema.js'
import {perfilBuro51} from './rioCalle.js'
import {prepararMovilidad} from './movilidad.js'
import {prepararTransito} from './transito.js'
import {agruparViviendas,prepararNorte} from './norte.js'
import {prepararSectores} from './sectores.js'
import {clasificarRestricciones,paraAuto,paraPeaton} from './restricciones.js'
import {prepararPorteria} from './porteriaFirenze.js'
import {prepararMirador} from './miradorCaribe.js'
import {prepararFirenze} from './firenze.js'
import {vasoFirenze} from './patioFirenze.js'
import {alturaPlaza,prepararPlaza} from './miramarPlaza.js'
import {instalarSucursales,asociarSucursal} from './sucursalesCalle.js'
import {bancoRepublica,plantaBanco} from './bancoRepublica.js'
import {aplicarCalificaciones} from './calificaciones535.js'
import {prepararResidencias} from './residencias.js'
import {apoyoMiramar,instalarMiramar,pisosDelConjunto} from './laderas.js'
import {edificioCentro} from './frentesCentro.js'
import {alturaMuseo} from './museoCaribe.js'
import {alturaOficina,oficina} from './oficinas.js'
import {alturaBarrioAbajo,plantaBarrioAbajo} from './barrioAbajo.js'
import {alturaRosario} from './rosario.js'
import {olimpica93} from './supermercados.js'
import {complejoAduana} from './aduana.js'
import {parqueaderoVilla} from './parqueaderoVilla.js'
import {frentesOverture} from './frentesOverture.js'
import {plantasAltas} from './retranqueos.js'
import {alturaHotel} from './hotelesColombia.js'
import {intendencia} from './intendencia.js'
import {americanos} from './americano.js'
import {villas} from './villaCountry.js'
import {miramar} from './miramar.js'
import {hoteles} from './hampton.js'
import {indiceSuelos} from './suelos.js'
import {alturaOtro} from './masCentros.js'
import {indiceBarrios} from './barrios.js'
import {alturaCentro} from './calle30.js'
import {contorno,leerHuellas,ajustarPlanta} from './huellas.js'
import {esLocal,alturaLocal,huellaLocal} from './locales.js'
import {esViva} from './viva.js'
import {esPortal} from './portal.js'
// Origen 11° N, 74.8° O. +x al oriente, +z al sur, distancias en metros.
export const limites=[-10280,-8620,7800,14000]
export const miradorLuna={x:1360.5,z:-1539.5,a:-.46}
export const lugares=[
 ['ventana','Ventana al Mundo',-3434.7,-3668.2,-.5,9,[-3457.6,-3567.58]],
 ['rueda','Luna del Río',1293.7,-1674.1,.81,29,[1344,-1521.4]],
 ['aleta','Aleta del Tiburón',2979,186,.81,11,[2880,100]],
 ['catedral','Catedral María Reina',1050.3,1281.9,1.282,48,[1134,1307]],
 ['estadio','Estadio Metropolitano',-56,8081,0,105,[118,8279]],
 ['puente','Puente Pumarejo',4770,5493,.012,0,[4250,5509]],
 ['aduana','Antigua Aduana',2310.04,1283.565,0,0,[2232.3,1359.8]],
 ['malecon','Gran Malecón',399.35,-2583.74],['prado','Hotel El Prado',6,173,.231,12,[10.1,203.8]],['abajo','Museo del Carnaval',1346.2,791.9,-2.936,14,[1312,772.2]],
 ['buenavista','Buenavista',-3047.3,-1522.6,0,1,[-3005,-1616]],
 ['mallplaza','Mallplaza Buenavista',-3001.8,-1641.7,0,7,[-2979,-1581.3]],
 ['viva','Centro Comercial Viva',-2399,-905.9,0,16,[-2448,-901.1]],
 ['portal','Portal del Prado',1219.55,1057.6,-2.21,20,[1186.4,1030]],
 ['san-nicolas','Plaza de San Nicolás',2409.1,2196.3,1.369,14,[2543,2227]],['estacion','Estación Joe Arroyo',-849.3,586.3,-.527,7.8,[-913.2,655.9]],
 ['zoo','Zoológico de Barranquilla',147.6,-1257.7,-2.21,5,[119,-1248]],['romelio','Estadio Romelio Martínez',-742.8,685.2,.149,54,[-658.5,731.9]],
 ['mallorquin','Ecoparque Ciénaga de Mallorquín',-5352.19,-3841.63,0,0,[-4737.7,-3504.3]],['pista','Aeropuerto Ernesto Cortissoz',1264,13187]
]
export const clave=(x,z)=>Math.floor(x/256)*1000+Math.floor(z/256)
export function celdas(x,z,r,fn){
 for(let i=Math.floor((x-r)/256);i<=Math.floor((x+r)/256);i++)
 for(let j=Math.floor((z-r)/256);j<=Math.floor((z+r)/256);j++)fn(i*1000+j,i,j)
}
// Estaciones que se modelan por separado. Las cajas se identifican por
// el centro del rectángulo de cada edificio en la fuente OSM.
const estaciones=[[-290.2,807.5],[411.6,1047.8],[1234.9,1281.6],[1482.1,1968.7],
 [1332.6,2509.5],[1064.1,3447.8],[687.5,4363.2],[393.1,4974.4],[26.6,5865.2],[43.4,6423.8]]
const tipos=['casa','torre','comercio','bodega','edificio']
export function leerLotes(datos,celdas){
 const d=new DataView(datos)
 let k=0
 while(k<d.byteLength){
  const i=d.getInt8(k++),j=d.getInt8(k++),n=d.getUint16(k,true);k+=2
  celdas.set(i*1000+j,{d,k,n,i,j});k+=n*11
 }
 if(k!==d.byteLength)throw Error('Datos de manzana incompletos')
}
// Una planta irregular reducida a un rectángulo puede invadir una calzada.
// Se recorta el lado expuesto y se conserva la pared del fondo. La misma caja
// alimenta fachadas, siluetas, tráfico y colisiones. Cada ajuste se calcula una vez.
function despejar(b,calles){
 if(!calles||b.d<19)return
 const c=Math.cos(b.a),s=Math.sin(b.a)
 for(const via of calles){
  if(via.clase<2||via.clase>4||via.flags&2)continue
  const u=b.x-via.a.x,v=b.z-via.a.z,t=u*via.dx+v*via.dz
  if(t< -b.d*.68||t>via.l+b.d*.68)continue
  // Normal y tangente de la carretera en coordenadas del edificio.
  const a=via.dx*c-via.dz*s,h=via.dx*s+via.dz*c
  const lado=v*via.dx-u*via.dz,d=Math.abs(lado)
  if(d<via.an*.4||d>via.an*.5+(Math.abs(h)*b.w+Math.abs(a)*b.d)*.5+.5)continue
  const inicio=Math.min(0,t),fin=Math.max(0,t-via.l)
  if(Math.max(-inicio,fin)>(Math.abs(a)*b.w+Math.abs(h)*b.d)*.5)continue
  const signo=Math.sign(lado),nx=-h*signo,nz=a*signo
  const penetracion=(Math.abs(nx)*b.w+Math.abs(nz)*b.d)*.5+via.an*.5+.45-d
  if(penetracion<=0)continue
  const reducirX=Math.abs(nx)*b.w>Math.abs(nz)*b.d
  const eje=reducirX?nx:nz,largo=reducirX?b.w:b.d
  const recorte=Math.min(largo*.41,penetracion/Math.abs(eje))
  const mover=Math.sign(eje)*recorte*.5
  if(reducirX){b.x+=c*mover;b.z-=s*mover;b.w-=recorte}
  else{b.x+=s*mover;b.z+=c*mover;b.d-=recorte}
 }
}
// Sustituciones por plantas municipales. Incluye las seis piezas de la Aduana.
// Niveles documentados en norte/villaResidencias.md y rioResidencias.md.
const pisosCorregidos=new Map([[674308877,3],[674308870,4],[674225233,4],[675042879,1],[674747728,6],[674747727,6],[1244655647,2],[674166746,4],[674138033,5],[751936437,11],[707107788,3],[674724393,4],[674724397,4],[846588727,9],[751924502,5],[674644019,4],[751892514,16],[674264149,4],[674264147,4],[751892516,2],[674608758,4],[674744532,4],[675026353,2],[696781445,2],[682514538,4],[674645867,3],[682931723,4],[682931721,4],[675030004,12],[675030003,9],[675042902,4],[683777929,1],[562640474,3],[697240955,3],[697240954,2],[697240953,1],[675176178,4],[675042896,4],[675042892,5],[675042895,4],[674131135,2],[675012497,2],[675012498,1],[675027876,1],[696668467,2],[675043634,5],[751607590,2],[751607553,1],[674747724,2],[674742664,4],[674742674,4],[674644016,5],[751884084,2],[751884085,2],[516502249,4],[697240950,14],[751630092,2],[696644103,14],[751899923,3],[697242600,4],[751892504,7],[751936438,12],[696669999,4],[696668460,4],[751918074,2],[742357234,2],[696668469,4],[696668455,5],[751570671,7],[674278662,6],[751630079,2],[697240432,21],[696644101,22],[697240949,12],[1001167143,3],[751585036,6],[751585168,3],[751585167,1],[1001167149,1],[751884083,1],[516502251,4],[682514536,3],[624212971,2],[703270632,7],[703270634,7],[751625243,2],[674643101,17],[1342572763,4],[1002707833,5],[676318915,16],[677170753,7]])
const sustituidos=new Set([706814153,1002762012,676847544,
 111665901,111665904,681681888,681681889,709853580,782270178,782270179,782270180])
// Al caminar desde una entrada, elegir la cara que mira a esa calle.
// El lado más largo puede estar detrás de la vivienda, en otra carrera.
function orientarResidencia(b,r){
 const p=b.huella
 let mejor=0,frente
 for(let i=0;i<p.length;i+=2){
  const k=(i+2)%p.length,dx=p[k]-p[i],dz=p[k+1]-p[i+1],l=Math.hypot(dx,dz)
  if(l<3.5)continue
  const u=r.x-(p[k]+p[i])*.5,v=r.z-(p[k+1]+p[i+1])*.5
  const d=Math.hypot(u,v),coseno=(dx*v-dz*u)/(d*l)
  if(coseno<.35||d<2)continue
  const peso=Math.min(l,32)*coseno*coseno/(d+8)
  if(peso>mejor){mejor=peso;frente=i/2}
 }
 if(frente===undefined)return
 b.frente=frente
 b.portalNorte={x:r.x,z:r.z,n:r.n,dir:r.dir}
}
export function lotes(m,lejos=false,silueta=false){
 if(!m)return []
 const {d,n,i,j}=m,lista=[]
 for(let q=0,k=m.k;q<n;q++,k+=11){
  const inicio=m.inicios?.[q],osm=m.contornos?.getUint32(inicio,true)
  if(sustituidos.has(osm)||m.reemplazos?.has(osm))continue
  if(lejos&&(osm===405045357||osm===1002707828)){
   if(osm===405045357)lista.push(...perfilBuro51())
   continue
  }
  const volumen=lejos&&m.volumenesNorte?.get(osm)
  const perfil=volumen?undefined:m.perfiles?.[osm]||m.cuerpos?.[osm]
  const ficha=m.fichas?.[osm],pisos=pisosCorregidos.get(osm)||ficha?.pisos||m.pisos?.[osm]||m.bajos?.[osm]||m.unidades?.[osm]||m.nucleo?.[osm]||perfil?.[0]||m.pisosMiramar?.[osm]||pisosDelConjunto(osm)||m.pisosMargen?.[osm]||m.pisosAltos?.[osm],local=esLocal(osm)
  const antejardin=osm===675003474||osm===696668456
  const h=antejardin?0:osm===674747724?8.934:volumen?volumen[0]:osm===790712093?alturaMuseo:osm===olimpica93?10.65:osm===1089191676?13.4:local?alturaLocal(osm):alturaPlaza(osm)||alturaCentro(osm)||alturaRosario(osm)||edificioCentro(osm)?.[0]||alturaBarrioAbajo(osm)||alturaOtro(osm)||alturaHotel(osm)||alturaOficina(osm)||ficha?.altura||(pisos?pisos*3.12:d.getUint8(k+9)/1.5)
  if(lejos&&h<12&&d.getUint16(k+4,true)<210)continue
  const x=i*256+d.getUint16(k,true)*.1,z=j*256+d.getUint16(k+2,true)*.1,
    w=d.getUint16(k+4,true)*.098,l=d.getUint16(k+6,true)*.098,a=d.getUint8(k+8)*Math.PI/256
  // Sustituimos únicamente los bloques genéricos que cubrían modelos propios.
  if(esViva(x,z)||esPortal(x,z))continue
  if(Math.abs(x+3066.2)+Math.abs(z+1709.9)<1||Math.abs(x+3066.7)+Math.abs(z+1646.4)<1)continue
  if(Math.abs(x+3019)+Math.abs(z+1457)<1||Math.abs(x+3119.1)+Math.abs(z+1513.6)<1||
     Math.abs(x+3047.3)+Math.abs(z+1522.6)<1)continue
  if(Math.abs(x+15.3)+Math.abs(z-122.7)<1||Math.abs(x+3.7)+Math.abs(z-102.1)<1)continue
  if(x> -5510&&x< -4110&&z< -3600&&z> -4000)continue
  if(Math.abs(x-2557)+Math.abs(z-12528.2)<1||Math.abs(x-1878.6)+Math.abs(z-13303.3)<1)continue
  if(Math.abs(x-1346.2)+Math.abs(z-791.9)<1||Math.abs(x-2409.1)+Math.abs(z-2196.3)<1||
    Math.abs(x+849.3)+Math.abs(z-586.3)<1||Math.abs(x+666.9)+Math.abs(z-672)<1)continue
  if(Math.abs(x-438.3)+Math.abs(z+2550.1)<1||Math.abs(x-1200.2)+Math.abs(z+1745.8)<1)continue
  if(l>115&&estaciones.some(([u,v])=>Math.abs(x-u)+Math.abs(z-v)<1))continue
  if(!m.contornos&&m.ajustes?.has(q)){lista.push(m.ajustes.get(q));continue}
  const margen=Math.abs(x+235.9)+Math.abs(z-814.4)<1?.83:1
  const b={x,z,w:w*margen,d:l*margen,h,a,tipo:tipos[d.getUint8(k+10)],semilla:((x*10|0)*73856093^(z*10|0)*19349663)>>>0}
  if(m.contornos){
   if(volumen){
    b.tonoNorte=volumen[1]
    if(volumen[2])b.pisosVisuales=volumen[2]
   }
   b.osm=osm;b.ficha=volumen?{...ficha,color:volumen[1]}:osm===olimpica93?{...ficha,nombre:'Superalmacén Olímpica 93'}:ficha;b.pisos=volumen?Math.round(volumen[0]/3.12):osm===790712093?6:pisos
   // El antejardín de la 59B conserva su planta para consultar la foto.
   // Los únicos obstáculos son la verja y la casa contigua de rioPortadas.
   if(antejardin){b.antejardin=true;b.pisos=0}
   if(perfil)b.retranqueos=plantasAltas(perfil,pisos,h)
   oficina(b)
   if(!silueta){
    b.materiales=m.materiales?.osm.get(osm)
    // Alameda 100-46. Se conserva el entrante posterior y se libera la
    // piscina y el paso junto a la calle 100. Ver norte/villaFotos.md.
    b.huella=osm===751877389
     ?new Float32Array([-3693.7,-976.7,-3707,-951.2,-3712.2,-953.9,-3715.66,-946.63,-3697.32,-937.06,-3680.1,-970.07])
     :plantaBarrioAbajo(osm,contorno(m,inicio))
    const planta=local&&huellaLocal(osm)
    if(planta){b.parcela=b.huella;b.huella=planta}
    const numerada=m.numeros?.get(osm)
    b.frente=osm===790712093||osm===793541297?6:osm===776500749||osm===776500756?3:planta?0:edificioCentro(osm)?.[1]??m.accesos?.get(osm)?.frente??numerada?.[1]??m.contornos.getUint16(inicio+6,true)
    if(numerada){
     b.numeracion=numerada
     if(numerada[6])b.censo=m.censo.get(numerada[6])
    }
    const comercio=m.frentes?.get(osm)
    if(comercio&&!ficha?.nombre&&comercio.frente===b.frente)b.ficha={...ficha,...comercio}
    if(m.patios?.[osm])ajustarPlanta(b,m.patios[osm])
    if(m.sucursalesCalle?.has(osm))asociarSucursal(b,m.sucursalesCalle.get(osm))
   }
   if(b.pisos>=5&&b.tipo!=='bodega'||h>18)b.tipo='torre'
   b.w=w/.98;b.d=l/.98
   if(i===-15&&j===-4)prepararMarisol(b,silueta)
   if(osm===674278658||osm===674278660)prepararIpanema(b)
   if(osm===751602074)plantaCasaCujavante(b,silueta)
   if(osm===olimpicaVilla)plantaOlimpica(b,silueta)
   if(osm===bancoRepublica)plantaBanco(b,silueta)
   if(osm>=684803946&&osm<=684803948)prepararMirador(b,silueta)
   if(osm===1463463004)prepararPorteria(b,silueta)
   if(osm>=1463462996&&osm<=1463463003)prepararFirenze(b,b.huella||contorno(m,inicio))
   if(osm>=1577244812&&osm<=1577244814)prepararPlaza(b,silueta)
   if(m.pisosMiramar?.[osm])b.pisosRevisados=true
   if(osm>=674258131&&osm<=674258140||osm===684556877||osm===684565495||osm>=967883206&&osm<=967883209)apoyoMiramar(b)
  }else if(l>=19){
   despejar(b,m.calles)
   if(!m.ajustes)m.ajustes=new Map
   m.ajustes.set(q,b)
  }
  lista.push(b)
 }
 // Contornos adicionales del distrito, separados de los identificadores OSM.
 if(m.adiciones)for(const [catastro,pisos,u,v,ancho,fondo,angulo,frente,p,pieza] of m.adiciones){
  const volumen=lejos&&m.volumenesNorte?.get(claveVolumenNorte({catastro,pieza}))
  const h=volumen?volumen[0]:pisos*3.12
  if(lejos&&h<12&&ancho<210)continue
  const b={catastro,pieza,pisos,x:u*.1,z:v*.1,w:ancho*.1,d:fondo*.1,a:angulo*Math.PI/256,h,frente,
   tipo:pisos>4?'torre':ancho>125?'edificio':'casa',semilla:catastro>>>0}
  if(volumen){b.tonoNorte=volumen[1];b.pisosVisuales=volumen[2]||pisos}
  if(!silueta){b.huella=Float32Array.from(p,q=>q*.1);b.materiales=m.materiales?.catastro.get(catastro)}
  lista.push(b)
 }
 if(m.singulares)lista.push(...m.singulares)
 if(m.laderas)for(const original of m.laderas){const b={...original};apoyoMiramar(b);lista.push(b)}
 if(m.contornos&&i>=-16&&i<=-14&&j>=-5&&j<=-4)ajustarVilla47(lista,lejos,silueta)
 // Los vanos se modelan en la fachada principal dentro del POT norte.
 // Las casas especiales de Riomar excluyen los predios de conjuntos.
 if(!lejos&&!silueta&&m.barrioNorte)for(const b of lista){
  if(!b.huella||b.ficha?.nombre||b.sucursal||b.censo)continue
  const barrio=m.barrioNorte(b.x,b.z)
  if(!barrio)continue
  if(b.tipo==='torre'||b.tipo==='edificio'||b.tipo==='casa')b.relieveNorte=true
  // Una planta sin clasificación de uso no es evidencia de una vitrina.
  // Para el nivel cercano se conserva la geometría de acceso de la zona
  // sin cambiar el tipo del lote, sus colisiones ni su etiqueta en el mapa.
  if((b.tipo==='edificio'||b.tipo==='casa'&&barrio==='Villa Santos')&&
     !b.ficha?.giro&&!b.oficina&&!b.especial&&!b.retranqueos&&!b.numeracion?.[6]&&
     b.h>=2.55&&b.h<=7.2&&!(b.pisos>2)&&Math.min(b.w,b.d)>=5.3&&
     Math.max(b.w,b.d)<=29&&b.w*b.d<=495&&!m.portalNorte?.(b.x,b.z)?.residencia)
   b.bajaNorte=barrio
  if(b.tipo==='casa'&&m.casaRio?.(b.x,b.z))b.casaRiomar=true
  if(b.relieveNorte&&!b.numeracion&&!m.accesos?.has(b.osm)){
   const r=m.portalNorte?.(b.x,b.z)
   if(r?.residencia&&!r.accesoPropio&&r.puerta&&Math.hypot(r.x-b.x,r.z-b.z)<80)orientarResidencia(b,r)
  }
 }
 return lista
}
function poner(indice,k,p){
 const lista=indice.get(k)
 if(lista)lista.push(p);else indice.set(k,[p])
}
export function redVial(base,vias){
 const calles=new Map, areas=new Map,nodos=new Map,segmentos=[],uniones=new Map
 const nodo=(x,z)=>{
  const k=x*1000000+z
  let n=nodos.get(k)
  if(!n){n={x:x*.1,z:z*.1,salidas:[]};nodos.set(k,n)}
  return n
 }
 for(const [clase,ancho,nombre,flags,p] of vias){
  for(let k=2;k<p.length;k+=2){
   const a=nodo(p[k-2],p[k-1]),b=nodo(p[k],p[k+1]),l=Math.hypot(a.x-b.x,a.z-b.z)
   if(l<.08)continue
   const s={a,b,l,clase,an:ancho*.1,nombre,flags,dx:(b.x-a.x)/l,dz:(b.z-a.z)/l,id:segmentos.length,
    privado:false,interno:false,sinPie:false,pasoPie:false,sinMotor:false,peatonal:clase===0,parque:false,barrera:false,soloBus:false,recinto:0}
   segmentos.push(s);a.salidas.push(s);b.salidas.push(s)
   const r=s.an*.5+6
   for(let i=Math.floor((Math.min(a.x,b.x)-r)/256);i<=Math.floor((Math.max(a.x,b.x)+r)/256);i++)
   for(let j=Math.floor((Math.min(a.z,b.z)-r)/256);j<=Math.floor((Math.max(a.z,b.z)+r)/256);j++)poner(calles,i*1000+j,s)
  }
 }
 for(const [t,p] of base.zonas){
  let u=Infinity,v=Infinity,U=-Infinity,V=-Infinity
  for(let i=0;i<p.length;i+=2){
   p[i]*=.1;p[i+1]*=.1
   u=Math.min(u,p[i]);U=Math.max(U,p[i]);v=Math.min(v,p[i+1]);V=Math.max(V,p[i+1])
  }
  const pol={t,p,u,v,U,V}
  for(let a=Math.floor(u/256);a<=Math.floor(U/256);a++)for(let b=Math.floor(v/256);b<=Math.floor(V/256);b++)poner(areas,a*1000+b,pol)
 }
 function cerca(x,z,minimo=1,limite=300){
  let o=null,mejor=limite
  celdas(x,z,limite,k=>{
   for(const s of calles.get(k)||[]){
    if(s.clase<minimo||s.clase>(minimo>=5?6:4))continue
    if(minimo===0?!paraPeaton(s):minimo<5&&!paraAuto(s))continue
    const l=Math.max(0,Math.min(s.l,(x-s.a.x)*s.dx+(z-s.a.z)*s.dz)),cx=s.a.x+l*s.dx,cz=s.a.z+l*s.dz
    const d=Math.hypot(cx-x,cz-z)
    if(d<mejor){mejor=d;o={x:cx,z:cz,d,s,l,a:Math.atan2(s.dx,-s.dz)}}
   }
  })
  return o
 }
 const delPot=indiceBarrios(base.pot||[])
 const barrio=(x,z)=>{
  const sector=delPot(x,z)
  if(sector)return sector
  let md=Infinity,nombre=''
  for(const [n,u,v] of base.barrios){
   const d=(u*.1-x)**2+(v*.1-z)**2
   if(d<md){md=d;nombre=n}
  }
  return md<1600000?nombre:'Atlántico'
 }
 function inicio(id){
  const [,nombre,x,z,,,pt]=lugares.find(q=>q[0]===id)||lugares[0]
  if(id==='pista')return {x,z,a:.702,nombre}
  const [px,pz]=pt||[x,z],c=cerca(px,pz,2,440)||cerca(px,pz,1,850)
  if(!c)return {x:px,z:pz,a:0,nombre}
  const s=c.s,dir=(s.flags&1)||(x-c.x)*s.dx+(z-c.z)*s.dz>=0?1:-1
  const lado=s.flags&1?0:dir*s.an*.218
  return {x:c.x-s.dz*lado,z:c.z+s.dx*lado,a:c.a+(dir<0?Math.PI:0),nombre}
 }
 function agua(x,z){
  if(vasoFirenze(x,z))return true
  let dentro=false
  for(const {t,p,u,v,U,V} of areas.get(clave(x,z))||[]){
   if((t!==1&&t!==5)||x<u||x>U||z<v||z>V)continue
   let si=false
   for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)
    if((p[i+1]>z)!==(p[j+1]>z)&&x<(p[j]-p[i])*(z-p[i+1])/(p[j+1]-p[i+1])+p[i])si=!si
   if(si){if(t===5)return false;dentro=true}
  }
  if(dentro){const c=cerca(x,z,0,26);if(c&&c.d<c.s.an*.5+1.2)return false}
  return dentro
 }
 for(const [tipo,p] of [['luz',base.luces],['arbol',base.palmas]]){
  for(let i=0;i<p.length;i+=2)poner(uniones,clave(p[i]*.1,p[i+1]*.1),[tipo,p[i]*.1,p[i+1]*.1])
 }
 return clasificarRestricciones({base,vias,calles,areas,segmentos,cerca,barrio,inicio,agua,uniones,nodos})
}
// A* sobre intersecciones reales. Un sentido prohibido nunca se considera una salida.
export function ruta(red,desde,hasta,peaton=false){
 const ancla=p=>{
  const n=red.cerca(p.x,p.z,peaton?0:2,220)||red.cerca(p.x,p.z,peaton?0:1,420)
  return n&&(n.l<n.s.l/2?n.s.a:n.s.b)
 }
 const a=ancla(desde),b=ancla(hasta)
 if(!a||!b)return []
 const pasos=new Map([[a,[0,null]]]),cola=[[0,a]]
 function meter(n,c){
  const f=c+Math.hypot(b.x-n.x,b.z-n.z)
  let i=cola.length
  while(i){let p=(i-1)>>1;if(cola[p][0]<=f)break;cola[i]=cola[p];i=p}
  cola[i]=[f,n]
 }
 while(cola.length){
  const [,n]=cola[0],q=cola.pop()
  if(cola.length){
   let i=0
   while(2*i+1<cola.length){let j=2*i+1;if(j+1<cola.length&&cola[j+1][0]<cola[j][0])j++
    if(q[0]<=cola[j][0])break;cola[i]=cola[j];i=j}
   cola[i]=q
  }
  if(n===b){
   const trazo=[]
   for(let v=b;v;v=pasos.get(v)[1])trazo.push(v)
   return trazo.reverse()
  }
  for(const s of n.salidas){
   if(peaton?!paraPeaton(s):!paraAuto(s)||s.flags&1&&n===s.b)continue
   const v=n===s.a?s.b:s.a,c=pasos.get(n)[0]+s.l*(s.clase===1&&!peaton?1.4:1)
   if(!pasos.has(v)||pasos.get(v)[0]>c){pasos.set(v,[c,n]);meter(v,c)}
  }
 }
 return []
}
// Evita ráfagas de 70 descargas simultáneas. Cada espera por reintento
// deja sitio a la siguiente petición. Las copias embebidas funcionan sin red.
const pendientesMapa=[]
let activasMapa=0
async function turnoMapa(fn){
 if(activasMapa>=8)await new Promise(resolve=>pendientesMapa.push(resolve))
 else activasMapa++
 try{return await fn()}
 finally{
  if(pendientesMapa.length)pendientesMapa.shift()()
  else activasMapa--
 }
}
async function leerMapa(nombre,bytes){
 if(bytes[0]!==31||bytes[1]!==139)throw Error('Mapa incompleto · '+nombre)
 const d=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 return /^(casas|huellas)/.test(nombre)?d:JSON.parse(new TextDecoder().decode(d))
}
export async function archivo(nombre){
 const directo=globalThis.BAQ_DATOS?.[nombre]
 if(directo)return leerMapa(nombre,Uint8Array.from(atob(directo),c=>c.charCodeAt(0)))
 const ruta='./datos/'+encodeURIComponent(nombre)+'.bin'
 // En publicaciones de GitHack solo se admite la copia del mismo commit.
 // Un servidor propio siempre se consulta en su propio origen.
 const sitio=globalThis.location
 const respaldo=sitio?.hostname==='raw.githack.com'&&
  /^\/[\w.-]+\/[\w.-]+\/[a-f0-9]{40}\//i.test(sitio.pathname)
 let causa
 for(let i=0;i<4;i++){
  if(i>0)await new Promise(listo=>setTimeout(listo,180*3**(i-1)))
  const origen=respaldo&&i%2===1
  const url=origen?new URL(ruta,sitio.href).href.replace('https://raw.githack.com/','https://raw.githubusercontent.com/'):ruta
  try{
   return await turnoMapa(async()=>{
    const cancelar=new AbortController(),plazo=setTimeout(()=>cancelar.abort(),18000)
    try{
     const r=await fetch(url,{signal:cancelar.signal,cache:i>1?'reload':'default'})
     if(!r.ok)throw Error('HTTP '+r.status)
     return await leerMapa(nombre,new Uint8Array(await r.arrayBuffer()))
    }finally{clearTimeout(plazo)}
   })
  }catch(error){causa=error}
 }
 throw Error('Mapa incompleto · '+nombre,{cause:causa})
}
export async function cargar(avance){
 const base=await archivo('base'),manzanas=new Map
 const listas=[]
 for(let i=0;i<base.n;i++)listas.push(archivo('vias'+i))
 const plantas=base.huellas?Promise.all([archivo('pisos'),archivo('pisos_bajos'),archivo('pisos_305'),archivo('retranqueos'),archivo('barrios'),archivo('complemento'),archivo('comercios'),archivo('materiales'),archivo('suelos'),archivo('torres_extra'),archivo('adiciones_305'),archivo('accesos'),archivo('fotos'),archivo('secuencias_pendientes'),archivo('numeracion'),archivo('numeros'),archivo('censo'),archivo('pisos_extra'),archivo('miramar'),archivo('residencias'),archivo('patios'),archivo('pisos_margen'),archivo('pisos_altos'),archivo('cuerpos')]):[]
 const casas=Array.from({length:base.parte},async(_,i)=>{
  const [c,h]=await Promise.all([archivo('casas'+i),base.huellas?archivo('huellas'+i):null])
  leerLotes(c,manzanas)
  if(h)leerHuellas(h,manzanas)
 })
 const carreteras=Promise.all(listas).then(partes=>{avance(55);return partes.flat()})
 const [vias,[pisos,bajos,unidades,perfiles,pot,complemento,comercios,acabados,suelos,torresExtra,adiciones305,accesos,fotos,secuencias,numeracion,numeros,censo,nucleo,laderas,residencias,patios,pisosMargen,pisosAltos,cuerpos]]=await Promise.all([carreteras,plantas,...casas])
 base.pot=pot
 const red=redVial(base,vias);red.manzanas=manzanas;red.comercios=comercios||[]
 red.numeracion=numeracion||{}
 red.censo=new Map((censo||[]).map(r=>[r[0],r]))
 red.numeros=new Map((numeros||[]).map(r=>[r[0],r]))
 red.fotos=fotos||[]
 red.secuencias=secuencias||[]
 const imagenes=new Map()
 red.miniaturas=bloque=>{
  if(!imagenes.has(bloque)){
   if(imagenes.size>=5)imagenes.delete(imagenes.keys().next().value)
   imagenes.set(bloque,archivo('miniaturas'+(bloque||'')).catch(e=>{imagenes.delete(bloque);throw e}))
  }
  return imagenes.get(bloque)
 }
 red.suelos=indiceSuelos(suelos||[])
 const americanosModelados=new Set(americanos.map(b=>b.catastro))
 for(const capa of [complemento,torresExtra,adiciones305,residencias?.construcciones])for(const [clave,adiciones] of Object.entries(capa||{})){
  const k=Number(clave),i=Math.round(k/1000),j=k-i*1000
  if(!manzanas.has(k))manzanas.set(k,{n:0,i,j})
  const m=manzanas.get(k)
  const unicas=adiciones.filter(([catastro])=>!americanosModelados.has(catastro))
  m.adiciones=m.adiciones?m.adiciones.concat(unicas):unicas
 }
 // Los modelos municipales ocupan la misma cuadrícula que las plantas OSM.
 const conjuntos={aduana:complejoAduana,intendencia:[intendencia],americano:americanos,hampton:hoteles,'villa-country':villas,miramar:[miramar],'parqueadero-villa':[parqueaderoVilla]}
 for(const [especial,piezas] of Object.entries(conjuntos))for(const pieza of piezas){
  const k=clave(pieza.x,pieza.z)
  if(!manzanas.has(k))manzanas.set(k,{i:Math.floor(pieza.x/256),j:Math.floor(pieza.z/256),n:0})
  const m=manzanas.get(k)
  if(!m.singulares)m.singulares=[]
  m.singulares.push({tipo:'torre',semilla:pieza.catastro+pieza.pieza,...pieza,especial})
 }
 instalarMiramar(red,laderas)
 // Las vistas históricas usaban el eje más próximo, a veces dentro de la propiedad.
 // Mantener el punto de mira pero situar al visitante sobre un tramo de uso público.
 const vistas=(residencias?.lista||[]).map(f=>{
  if(!f[3])return f
  const [k,l]=f[3].split('_').map(Number),s=red.segmentos[k]
  if(paraAuto(s))return f
  const c=red.cerca(s.a.x+s.dx*l*.1,s.a.z+s.dz*l*.1,1,300)
  if(!c)throw Error('Falta una calle pública cerca de '+f[0])
  const copia=f.slice()
  copia[2]=f[2].split(' · ')[0]+' · '+(c.s.nombre||red.barrio(c.x,c.z))
  copia[3]=c.s.id+'_'+Math.round(c.l*10)
  return copia
 })
 red.residencias=prepararResidencias(red,vistas)
 for(const q of red.residencias.values()){
  if(q.n==='Mykonos'&&q.dir==='Carrera 49C #99-96')q.dir='Carrera 49C #99-106'
  if(q.n==='Unided Residencial Bahamas')q.n='Unidad Residencial Bahamas'
 }
 // Cinco cruces revisados por domicilio, unicidad y orientación a la vía.
 // Mantener la base original separada y no sustituir un nombre de OSM.
 const frentes=new Map()
 for(const [osm,overture,giro,frente] of frentesOverture){
  const comercio=red.comercios.find(q=>q[3]===overture)
  if(comercio)frentes.set(osm,{overture,giro,frente,nombre:comercio[0]})
 }
 // Guardar los puntos OSM originales. La posición de visita es independiente.
 red.accesos=new Map()
 red.porSitio=new Map()
 for(const [osm,sitio,frente,u,v,id,coincide] of accesos||[]){
  const q={frente,x:u*.1,z:v*.1,id,coincide:!!coincide}
  red.accesos.set(osm,q);red.porSitio.set(sitio,q)
 }
 instalarSucursales(red)
 const materiales={osm:new Map(),catastro:new Map()}
 for(const fuente of ['osm','catastro'])for(const r of acabados?.[fuente]||[])materiales[fuente].set(r[0],r)
 aplicarCalificaciones(materiales,base.fichas)
 const barrioNorte=indiceBarrios((base.pot||[]).filter(([n])=>['Riomar','Altos De Riomar','Villa Santos','Buenavista'].includes(n)))
 const poligonosRio=indiceBarrios((base.pot||[]).filter(([n])=>n==='Riomar'||n==='Altos De Riomar'))
 const portalNorte=(x,z)=>red.sectores?.en(x,z)
 const casaRio=(x,z)=>!!poligonosRio(x,z)&&!red.sectores?.en(x,z)?.residencia
 for(const [k,m] of manzanas){
  if(m.i>=-21&&m.i<=1&&m.j>=-15&&m.j<=1){m.barrioNorte=barrioNorte;m.portalNorte=portalNorte}
  if(m.i>=-17&&m.i<=1&&m.j>=-13&&m.j<=1)m.casaRio=casaRio
  m.calles=red.calles.get(k);m.fichas=base.fichas;m.pisos=pisos;m.bajos=bajos;m.unidades=unidades;m.perfiles=perfiles;m.materiales=materiales;m.frentes=frentes;m.accesos=red.accesos
  m.sucursalesCalle=red.sucursalesCalle
  m.numeros=red.numeros;m.censo=red.censo;m.nucleo=nucleo;m.patios=patios;m.pisosMargen=pisosMargen;m.pisosAltos=pisosAltos;m.cuerpos=cuerpos
 }
 agruparViviendas(red)
 prepararSectores(red,await archivo('sectores'))
 prepararNorte(red,lotes)
 prepararTransito(red)
 prepararMovilidad(red)
 avance(80);return red
}
