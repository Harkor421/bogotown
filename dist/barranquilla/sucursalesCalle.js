// Huellas concretas de Barranquilla. Criterios, excepciones y fuentes en SUCURSALES_CALLE.md.
// OSM y Overture Maps Foundation, Meta y DAC. El catálogo de uso personal sigue siendo opcional.
import {acabadoMarca} from './marcas.js'
// Huella, celda, referencias de presencia (nodo OSM negativo, vía positiva, GERS texto),
// borde anterior a patios, vista en dm, longitud en dm, marca, giro, rótulo, dirección,
// barrio, desplazamiento aparente en el paño y modo de composición.
export const frentesCalle=[
  [677255068,9025,[-6341494363],8,24286,64321,392,"olimpica","supermarket","Super Almacén Olímpica","Boulevard Simón Bolívar","Simon Bolivar",0,""],
 [697087744,-6002,[-6431829411],3,-14546,-4564,411,"bbva","bank","BBVA · Smart Office","Carrera 51B #80-42","Alto Prado",4,"local"],
 [697025096,-9003,[-7611210684],3,-20716,-7131,161,"bbva","bank","BBVA · Torres de Calabria","Carrera 51B con calle 85","San Vicente",3.6,"local"],
 [675447224,-11018,[-11725250023],0,-26549,-43375,67,"ara","supermarket","Ara","Carrera 82 (Vía 40) #106-08","Las Flores",0,""],
 [780625177,-3000,[-11989201955],1,-5632,1619,212,"kfc","fast_food","KFC · Acqua","Carrera 50 #74-13","El Prado",0,""],
 [787100802,-2001,[-13373206360],2,-3835,-1737,186,"davivienda","bank","Davivienda","Avenida 11 de Noviembre","El Prado",0,"local"],
 [679835877,-3001,[-13547366122],3,-4903,-1184,311,"ara","supermarket","Ara","Carrera 53 #74-181","El Prado",0,""],
 [685839779,2023,[-14106452050],0,5856,59843,273,"d1","supermarket","D1","Carrera 8 #38B-51","La Magdalena",2.2,"local"],
 [1577244812,-18004,[-14363310726,-14363310727,1577244815],1,-45172,-7567,91,"miramarplaza","mall","D1 y Farmatodo · Miramar Plaza","Transversal 44 #104-530","Miramar",0,"doble"],
 [338010134,-7002,[338010134],5,-16397,-3842,413,"carulla","supermarket","Carulla de la 82","Calle 82 #50-71","Alto Prado",0,""],
 [674203761,-7007,[674203761],0,-15595,-17165,356,"carulla","supermarket","Carulla de la 86","Carrera 64C #86-20","Andalucia",0,""],
 [686351048,-8010,[686351048],0,-17774,-23418,452,"olimpica","supermarket","Super Almacén Olímpica Villa Carolina","Calle 93 #71-49","Villa Carolina",0,"ancla"],
 [694123076,-2002,[694123076],2,-2969,-4170,1634,"jumbo","supermarket","Jumbo Altos del Prado","Carrera 56 #75-155","Alto Prado",0,"ancla"],
 [698196616,-7999,[1213685540],2,-18598,3234,219,"olimpica","supermarket","Olímpica","Carrera 43","Ciudad Jardin",0,""],
 [1425617468,-30014,[1425617468,963997179],10,-75229,-35886,91,"olimpica","supermarket","Olímpica","Vista lateral · Calle 19","Corregimiento La Playa",0,"lateral"],
 [697284350,-6002,["b994a1df-cf74-4310-b931-6253b4b53c41"],2,-14620,-4570,162,"farmatodo","pharmacy","Farmatodo · Alto Prado","Carrera 51B #80-65","Alto Prado",2,""],
 [674318844,-6008,["d1284065-57a8-458a-825b-6117203b57d4"],2,-14795,-19578,65,"farmatodo","pharmacy","Farmatodo · Villa Carolina","Carrera 65 #86-125","Andalucia",0,""],
 [698847975,-4001,["7bbb77f7-7285-4183-9fa3-57faca24fc13"],1,-9338,-2637,235,"pepeganga","department_store","Pepe Ganga · Alto Prado","Carrera 51B #76-163","Alto Prado",-1.1,"local"],
 [779960492,-2000,["f92f9f5b-8b2a-4aab-8edf-7d22f2663103"],2,-3045,1291,184,"dollarcity","variety_store","Dollarcity · Prado Calle 72","Carrera 53 #72-10","El Prado",0,""],
 [776233145,5018,["57966f43-f2a4-433a-91ee-cb935abfd0ea"],2,14415,47462,238,"ara","supermarket","Tiendas Ara","Carrera 20 #30-73","Boyaca",0,""],
 [561665012,6006,[-5415611956],7,16059,15745,258,"bancolombia","bank","Bancolombia","Avenida Calle 45","El Rosario",0,"previo"],
 [697408877,-7002,[-6431828461],2,-16122,-4426,256,"davivienda","bank","Davivienda","Calle 82 #51-26","Alto Prado",0,"previo"],
 [787939161,-6001,[-8579488621],2,-14798,-877,268,"mrbono","bakery","Mr Bono","Calle 80","Alto Prado",0,"previo"],
 [698372416,-9002,[-8613101428],1,-20347,-3130,123,"subway","fast_food","Subway","Calle 84","San Vicente",0,"previo"],
 [788130779,-4998,[-11273520663],1,-10990,7020,236,"farmatodo","pharmacy","Farmatodo","Calle 75","El Porvenir",0,"previo"],
 [697652567,-12002,[-11686369971],0,-30046,-4212,320,"kfc","fast_food","KFC","","El Tabor",0,"previo"],
 [679835878,-3001,[-12726048727],3,-5771,-620,148,"bancolombia","bank","Bancolombia","Carrera 52","El Prado",0,"previo"],
 [776566700,10008,[-13103965571],1,26947,21214,292,"olimpica","supermarket","Olímpica","Avenida Calle 30","Centro",0,"previo"],
 [699515989,-4002,[-13373191716],0,-8132,-4603,205,"bancolombia","bank","Bancolombia","Calle 78","Villa Country",0,"previo"],
 [212883986,3023,[212883986],7,9073,59629,135,"olimpica","supermarket","Olímpica de la 8","Carrera 8 36B","La Magdalena",0,"previo"],
 [411829516,-2992,[411829516],1,-5082,21674,494,"olimpica","supermarket","Olímpica","Calle 68 32-04","Nueva Granada",0,"previo"],
 [445125344,1006,[445125344],6,2546,15647,293,"olimpica","supermarket","Olímpica","Calle 61","El Recreo",0,"previo"],
 [453085579,-11007,[453085579],0,-27377,-17347,308,"olimpica","supermarket","Olímpica","Carrera 56 96-179","Altos Del Limon",0,"previo"],
 [458598000,3020,[458598000],2,8988,52474,770,"olimpica","supermarket","Olímpica de la 14","Carrera 14 36B","La Union",0,"previo"],
 [521571221,-14990,[521571221],0,-37991,27514,272,"olimpica","supermarket","Olímpica de la 27","Carrera 27 106-14","El Eden I",0,"previo"],
 [543966031,3013,[543966031],2,10454,34242,848,"exito","supermarket","Exito Murillo","Avenida Murillo","San Isidro",0,"previo"],
 [544437787,-4994,[544437787],0,-12691,16561,945,"exito","department_store","Éxito","Calle 72","Olaya",0,"previo"],
 [549495248,-3997,[549495248],7,-8763,9607,308,"olimpica","supermarket","Olímpica","Calle 73 41D-17","Las Delicias",0,"previo"],
 [551092258,-2987,[551092258],1,-6176,34739,356,"olimpica","supermarket","Olimpica Cra 21","Carrera 21B","Los Andes",0,"previo"],
 [552837499,-14006,[552837499],1,-35092,-12889,433,"olimpica","supermarket","Olímpica - Villa Santos","Calle 100 51b","Villa Santos",0,"previo"],
 [559965785,-9004,[559965785],4,-22037,-7917,351,"bancodebogota","bank","Banco de Bogotá","Carrera 51B","San Vicente",0,"previo"],
 [561041903,-4001,[561041903],2,-8837,-627,152,"bbva","bank","BBVA","Calle 76","Alto Prado",0,"previo"],
 [561041906,-2001,[561041906],6,-3922,-2344,336,"bancodebogota","bank","Banco de Bogotá","Carrera 54","El Prado",0,"previo"],
 [561377937,-4000,[561377937],2,-9259,504,322,"olimpica","supermarket","Olímpica","Calle 76","Alto Prado",0,"previo"],
 [561419755,-1998,[561419755],0,-3490,6727,133,"drogueriainglesa","pharmacy","Drogueria Inglesa","Carrera 47","Colombia",0,"previo"],
 [561568188,-8003,[561568188],4,-19031,-5632,182,"dunkin","fast_food","Dunkin'","Calle 84 51","San Vicente",0,"previo"],
 [674500263,-2012,[674500263],0,-3693,-28596,225,"olimpica","supermarket","Olímpica -  Vía 40","Vía 40 84-57","San Salvador",0,"previo"],
 [675712613,8008,[675712613],2,22128,22827,835,"exito","department_store","Éxito","Carrera 40 35","Centro",0,"previo"],
 [677481293,9024,[677481293],1,25115,62335,64,"supergiros","lottery","Super Giros","Calle 19 5B","Simon Bolivar",0,"previo"],
 [677851396,-12003,[677851396],2,-29005,-5109,146,"bancolombia","bank","Bancolombia","Avenida Carrera 46","El Poblado",0,"previo"],
 [678851307,-3981,[678851307],0,-9505,51344,257,"dollarcity","variety_store","Dollarcity","Avenida de La Cordialidad 9M-41","El Bosque",0,"previo"],
 [683583666,-6991,[683583666],0,-17760,24848,135,"olimpica","supermarket","Olímpica","Carrera 26B 74C-46","El Silencio",0,"previo"],
 [684049291,-12003,[684049291],1,-30530,-5667,264,"elcorral","fast_food","El Corral","Avenida Carrera 46","El Poblado",0,"previo"],
 [684609009,9021,[684609009],0,24097,54198,161,"olimpica","supermarket","Olimpica - Las Nieves","Carrera 12 23-105","Las Nieves",0,"previo"],
 [686237170,-5007,[686237170],1,-10934,-15705,229,"olimpica","supermarket","Olímpica","Carrera 67","Solaire Norte",0,"previo"],
 [687296895,1026,[687296895],1,4630,68506,237,"olimpica","supermarket","Olímpica","Calle 41B","San Nicolas",0,"previo"],
 [694006135,-12007,[694006135],2,-28795,-15581,174,"subway","fast_food","Subway","Calle 98","Altos Del Limon",0,"previo"],
 [694199678,-6,[694199678],2,1502,-15054,631,"exito","supermarket","Éxito Calle 77","Calle 77B","La Concepcion",0,"previo"],
 [697025102,-9004,[697025102],3,-21239,-7519,240,"olimpica","supermarket","Olímpica","Carrera 51B","San Vicente",0,"previo"],
 [697087737,-6003,[697087737],3,-13472,-5259,266,"elcorral","fast_food","El Corral","Carrera 52","Alto Prado",0,"previo"],
 [697462426,-7002,[697462426],2,-16694,-3383,150,"farmatodo","pharmacy","Farmatodo","Calle 82","Alto Prado",0,"previo"],
 [706158577,2017,[706158577],0,5977,44229,405,"olimpica","supermarket","Olimpica - La 20","Carrera 20 45-56","San Jose",0,"previo"],
 [735424403,999,[735424403],0,3123,-2493,265,"olimpica","supermarket","Olímpica","Calle 72 Calle 72 Carrera 62 Esquina","El Prado",0,"previo"],
 [741725805,-1004,[741725805],3,-2608,-9080,95,"kfc","fast_food","KFC","Calle 77B","La Concepcion",0,"previo"],
 [766498672,-5971,[766498672],0,-14033,76604,181,"olimpica","supermarket","Olímpica - 7 de Abril","Calle 51B 2A-05","7 De Abril",0,"previo"],
 [777095302,4003,[777095302],1,12023,8838,152,"olimpica","supermarket","Olímpica","Carrera 53","Barrio Abajo",0,"previo"],
 [780889924,-14993,[780889924],11,-36792,19044,66,"olimpica","supermarket","Olímpica - Campo Alegre","Carrera 38 102B-15","Las Estrellas",0,"previo"],
 [782366272,16,[782366272],5,1092,43134,219,"kfc","fast_food","KFC","Avenida de La Cordialidad","Cevillar",0,"previo"],
 [786528191,3002,[786528191],1,8634,7485,116,"davivienda","bank","Davivienda","Carrera 54","El Prado",0,"previo"],
 [787511157,-999,[787511157],0,-1371,3991,114,"davivienda","bank","Davivienda","Carrera 52","El Prado",0,"previo"],
 [1002707828,-11005,[1002707828],0,-28167,-10952,451,"carulla","supermarket","Carulla","Carrera 51B 94-95","Altos Del Limon",0,"previo"]
]
const estilos={
 // Leyenda alternativa, fascia, filete, reserva de contraste.
 olimpica:['Olímpica',0xc61631,0x102e70,0xcb1529],
 carulla:['Carulla',0x436932,0xbbd26c,0xfaf9f4],
 exito:['Éxito',0xffd82e,0x25272b,0xffd82e],
 jumbo:['Jumbo',0x538730,0x9dbd42,0xfaf9f2],
 pepeganga:['Pepe Ganga',0x233b67,0xf8bc32,0xfaf7ed],
 dollarcity:['Dollarcity',0x176137,0xf9d931,0x176137],
 farmatodo:['Farmatodo',0x113772,0x29b7b7,0xfafafa],
 drogueriainglesa:['Droguería Inglesa',0x0e7055,0xd73443,0xfafafa],
 d1:['D1',0xc6102e,0xfaf6f4,0xfafafa],
 miramarplaza:['Miramar Plaza',0x333c48,0xb8bbb9,0xfdfbf8],
 bancolombia:['Bancolombia',0xffd744,0x15181a,0xffd744],
 bbva:['BBVA',0x083468,0x24a2d2,0xfafafa],
 davivienda:['Davivienda',0xc6172b,0xfaf7f2,0xfaf7f2],
 bancodebogota:['Banco de Bogotá',0x132e69,0xffcd23,0xfafafa],
 supergiros:['SuperGIROS',0x14417f,0xe23a42,0xf9f9f3],
 kfc:['KFC',0xa81627,0xf9f6f2,0xf9f6f2],
 elcorral:['El Corral',0x34332a,0xc3aa71,0xf8f6e6],
 subway:['Subway',0x087241,0xfcca31,0xf9f6f2],
 mrbono:['Mr Bono',0x9f2628,0xefc65e,0xfaf6e7],
 dunkin:["Dunkin'",0xff791e,0xd51775,0xfafafa]
}
// Los accesos previos, la numeración y los nombres individuales son prioritarios.
export function instalarSucursales(red){
 const porHuella=new Map()
 for(const [osm,celda,fuentes,frente,X,Z,largo,marca,giro,n,dir,barrio,u,modo] of frentesCalle){
  const id='osm_'+celda+'_'+osm,antes=red.accesos.get(osm)
  if(!red.manzanas.get(celda)?.contornos||antes&&(antes.frente!==frente||antes.id!==id))continue
  const acceso=antes||{frente,id,x:X*.1,z:Z*.1,coincide:false}
  porHuella.set(osm,{...acceso,osm,fuentes,largo,marca,giro,n,dir,barrio,u,modo})
  if(!antes)red.accesos.set(osm,acceso)
  for(const fuente of fuentes)if(typeof fuente==='number'&&!red.porSitio.has(fuente))
   red.porSitio.set(fuente,acceso)
 }
 red.sucursalesCalle=porHuella
}
// Invocar después de ajustarPlanta. Un cambio de anillo que mueve la fachada invalida la ficha.
export function asociarSucursal(b,s){
 if(!s||s.osm!==b.osm||b.censo||b.especial||b.oficina||b.parcela||!b.huella||(b.frenteAnterior??b.frente)!==s.frente)return
 const p=b.huella,j=b.frente*2,k=(j+2)%p.length,dx=p[k]-p[j],dz=p[k+1]-p[j+1],l=Math.hypot(dx,dz)
 if(!l||Math.abs(l*10-s.largo)>1)return
 const a=s.x-(p[j]+p[k])/2,c=s.z-(p[j+1]+p[k+1])/2
 if((-a*dz+c*dx)/l<4.3||Math.abs((a*dx+c*dz)/l)>.17)return
 if(!b.ficha?.nombre)b.ficha={...b.ficha,nombre:s.n,giro:s.giro}
 b.sucursal=s
}
// Reutiliza las entradas cartográficas. Solo añade un destino si la fuente no tenía ficha.
export function buscarSucursales(red,destinos,comercios){
 const indice=new Map()
 for(const q of comercios)if(!q.id&&(q.osm||q.overture))indice.set(q.osm||q.overture,q)
 for(const s of red.sucursalesCalle.values()){
  const hallados=s.fuentes.map(f=>indice.get(f)).filter(Boolean)
  // Las dos tiendas de Miramar comparten la misma visita pero conservan ambos puntos.
  if(!hallados.length){
   const q={n:s.n,x:s.x,z:s.z}
   if(typeof s.fuentes[0]==='string')q.overture=s.fuentes[0]
   else q.osm=s.fuentes[0]
   destinos.push(q);comercios.push(q);hallados.push(q)
  }
  for(const q of hallados){
   if(s.modo==='doble'&&q.osm<0)q.n+=' · Miramar Plaza'
   else if(s.modo!=='doble')q.n=s.n
   q.dir=s.dir||q.dir
   q.barrio=s.barrio
   q.visitaCalle=s.id
  }
 }
}
// Volúmenes en el sistema de la fachada. Todos los avisos reciben la cota de planta() una vez.
export function vestirSucursal(s,l,h,detalle,caja,plano,avisos,cx,cz,cos,sin){
 if(!s||h<1.8||l<3.5||s.marca==='ara')return false
 const [nombre,fondo,filete,base]=estilos[s.marca]
 const {min,max,round}=Math
 const banco=s.giro==='bank',ancla=s.modo==='ancla',doble=s.modo==='doble'
 const venta=s.giro==='supermarket'||s.giro==='department_store'
 const ancho=min(l-2*Math.abs(s.u)-.08,s.modo==='local'?(banco?8.3:12):ancla?25:venta?23:banco?12:15)
 if(ancho<3)return false
 const u=s.u,alto=min(venta?1.72:1.38,h*.305,max(.63,ancho*.18)),y=h-alto-.03
 function frente(x,y,z,w,h,c){plano(x-w*.5,y,z,w,0,0,0,h,0,0,1,1,c)}
 function reserva(k,x,w){
  const leyenda=estilos[k][0],hex='#'+base.toString(16).padStart(6,'0')
  const color=parseInt(acabadoMarca(leyenda,hex).slice(1),16)
  const tinta=((color>>16)*.21+(color>>8&255)*.72+(color&255)*.07)>138?'#17212a':'#fffaf2'
  caja(x,y+.025,.192,w,alto-.045,.079,color,0,true)
  avisos.push({x:cx+cos*x+sin*.256,z:cz-sin*x+cos*.256,dx:cos,dz:-sin,
   w:w*.95,y:y+.055,h:alto-.105,nombre:leyenda,colores:[null,0,tinta]})
 }
 caja(u,y,.086,ancho,alto,.17,fondo)
 frente(u,y-.085,.178,ancho,.096,filete)
 if(doble){
  reserva('d1',u-ancho*.33,ancho*.245)
  reserva('farmatodo',u+ancho*.14,ancho*.64)
 }else reserva(s.marca,u,min(ancho*.82,alto*(s.marca==='d1'?1.16:s.marca==='kfc'?2.9:7.2)))
 if(!detalle)return true
 // El directorio compartido y el lateral no atribuyen una entrada a cada marca.
 if(doble||s.modo==='lateral')return true
 const pie=.018,altoVidrio=y-.13-pie
 const n=max(2,min(12,round(ancho/1.73))),m=ancho/n
 const tono=banco?0x334e60:0x364954
 frente(u,pie,.048,ancho,altoVidrio,tono)
 for(let i=0;i<n;i++){
  const x=u+(i+.5-n*.5)*m
  frente(x,pie+altoVidrio*.49,.058,m-.05,altoVidrio*.45,i%3?0x607887:0x536975)
  frente(x,pie+altoVidrio*.39,.067,m-.048,.058,filete)
  if(i)frente(x-m/2,pie,.079,.055,altoVidrio,0xc2c8c6)
 }
 for(const signo of [-1,1]){
  caja(u+signo*(ancho/2-.095),pie,.099,.19,altoVidrio+.04,.2,banco?0x9ca8ae:fondo)
  if(s.marca==='kfc')for(let i=0;i<3;i++)frente(u+signo*(ancho*.5-.20-.44*i),y,.18,.21,alto,0xfcfaf7)
 }
 const marquesina=min(ancho-.06,banco?5.4:8.4)
 if(y>2.23){
  caja(u,y-.165,.33,marquesina,.088,.68,fondo,0,true)
  frente(u,y-.158,.683,marquesina,.045,filete)
 }
 if(altoVidrio>1.32)for(const lado of [-1,1])caja(u+lado*.117,.82,.124,.038,.43,.055,0xd1d3ce)
 return true
}
