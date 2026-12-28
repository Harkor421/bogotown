// Cartografía interior aproximada sobre la vía OSM 211551494.
// Coordenadas en píxeles de cada lámina de referencia. Los dos primeros
// vértices son el frente público, orientado con normal (-dz, dx) al pasillo.
// La lista de excepciones y los enlaces de contraste están en BUENAVISTA2.md.
import {ocupa} from './huellas.js'
export const nivelesBuenavista2=['P1','P2','P3','P4']
export const giro=.98689273,origen=[-3115.844,-1519.204]
const {cos,sin,atan2,hypot,min,max}=Math,c=cos(giro),s=sin(giro)
export function visitaBuenavista2(planta,x,z,a=0){
 return {recinto:'buenavista-2',planta,x:origen[0]+c*x+s*z,z:origen[1]-s*x+c*z,a:a-giro,elevacion:-.055}
}
export function localBuenavista2(x,z){
 const u=x-origen[0],v=z-origen[1]
 return [c*u-s*v,s*u+c*v]
}
const ejes=[[411,231,1],[400,215,1.075],[415,188,1.112],[421,280,1.03]]
function metros(i,p){
 const [x,z,k]=ejes[i]
 return p.map((v,j)=>.287297*((v-(j%2?z:x))*k+(j%2?23:-49)))
}
const grafito=0x16191e,azul=0x1a3858,marfil=0x655141,rosa=0xb35267,bronce=0x815532,rojo=0xbe1b25
const comunes='unidad agrupada en el plano',subdiv='división aproximada',pin='isla señalada en el plano'
// Número publicado, nombre, ficha del directorio, color, exposición, excepción.
const datos=[[],[],[],[]]
const agregar=(i,p,...ficha)=>datos[i].push([p,...ficha])
function fila(i,limites,locales,invertida=false){
 locales.forEach((f,j)=>{
  const [a,b,A,B]=limites[j],[x,y,X,Y]=limites[j+1]
  agregar(i,invertida?[x,y,a,b,A,B,X,Y]:[a,b,x,y,X,Y,A,B],...f)
 })
}
const isla=(i,x,z,n,nom,ref,color,modo='isla')=>agregar(i,[x+5.5,z-5.5,x-5.5,z-5.5,x-5.5,z+5.5,x+5.5,z+5.5],n,nom,ref,color,modo,pin)
agregar(0,[419,287,396,219,379,220,320,130,202,214,84,255,78,235,62,241,78,344,216,349,236,327,386,327,421,314],'101','Jumbo','jumbo',0x5e891a,'market')
fila(0,[[433,246,421,207],[450,240,438,201],[469,233,456,195],[507,220,495,181],[526,213,514,174],[565,199,553,160],[605,185,593,145],[642,173,629,132],[666,167,653,124],[683,164,669,118],[700,161,686,112],[724,158,707,104],[744,155,726,96],[786,149,764,79]],[
 ['102','Mont Blanc','mont-blanc',grafito,'reloj'],['103','Onda de Mar','onda-de-mar',0x1c6462],
 ['104–105','Desigual','desigual',grafito,'moda',subdiv],['106','Agua Bendita','agua-bendita',rosa,'moda',subdiv],
 ['107–108','ATIK','atik',azul],['109–110','Psycho Bunny','psycho-bunny',0x0a283e],
 ['111–112','BOSS','boss',grafito],['113','Mario Hernández','mario-hernandez',bronce,'reloj'],
 ['114','Samsonite','samsonite',azul,'maletas',subdiv],['115','Penguin','penguin',0x25416b,'moda',subdiv],
 ['116'],['117','Bimba y Lola','bimba-y-lola',grafito,'reloj',subdiv],['118–119']
])
agregar(0,[786,149,801,213,849,196,839,106,825,53,764,79],'120')
agregar(0,[849,199,708,249,696,275,704,313,822,313,840,306,848,289],'121','Zara','zara',grafito,'moda','ficha de dos niveles')
fila(0,[[476,287,482,306],[526,269,538,306],[582,249,601,306],[602,242,622,305]],[
 ['126–127','Basics Kids','basic-kids',0xa93458],['123–125','Adidas Originals','adidas-originals',grafito,'zapatos'],['122']
],true)

agregar(1,[406,267,383,200,370,204,317,121,210,197,136,216,98,235,108,298,377,301,409,289],'','Jumbo','jumbo',0x5e891a,'market','solo plano en esta planta')
fila(1,[[420,227,409,192],[436,221,425,186],[453,215,442,180],[470,208,459,174],[505,196,494,161],[541,183,529,148],[558,177,546,142],[612,160,599,123],[630,156,618,117],[667,150,653,104],[743,141,722,76]],[
 ['202','GMO','gmo',0x233e5b,'reloj'],['203','Gaes','gaes',0x09817a,'reloj'],
 ['204','Scala Joyería','scala-joyeria',marfil,'reloj'],['205–206','Review','review-2',grafito],
 ['207–208'],['209','Laura V','laura-v',0xb15c64],
 ['210–211','Faces','faces',grafito,'reloj',comunes],['213','Calzacosta Sport','calzacosta-sport-2',0x213554,'zapatos'],
 ['214–215','Diesel','diesel',rojo],['216–219','Oysho','oysho',marfil]
])
fila(1,[[748,132,739,104],[772,125,762,97],[795,118,785,89]],[
 ['220A','KL','kl',grafito],['220','BSHOES','bshoes',bronce,'zapatos']
])
agregar(1,[720,211,669,230,658,255,667,288,754,288,754,239,732,247],'221','Zara','zara',grafito,'moda','ficha de dos niveles')
agregar(1,[797,186,720,211,732,247,754,239,754,282,771,288,790,279,797,259],'221A')
fila(1,[[464,263,469,282],[486,255,494,282],[503,249,513,282],[520,243,533,282],[537,237,552,282],[555,231,571,282],[573,224,591,281]],[
 ['227','Fotopromoción','fotopromocion',0x2e4d71,'reloj'],['226'],['225','Silidubai / Monastery','silidubai-monastery',grafito],
 ['224','oBoticário','oboticario',0x216a56,'reloj'],['223','MIC','2827-2',rojo],['222','Inkanta','inkanta',grafito,'reloj']
],true)
isla(1,446,239,'EAC 8','Crunchies','crunchies',rosa)
isla(1,601,262,'EAC 10','Limonada Frappe','limonada-frappe',0x647723)
isla(1,649,260,'EAC 11','Momo Tea','momo-tea',0x673c55)
isla(1,663,206,'EAC 7','Monarca Oro Laminado','monarca-oro-laminado',marfil,'joyas')

agregar(2,[300,279,300,182,258,182,258,163,99,215,107,279],'333','Panamericana','panamericana',0xcc4e1e,'libros')
agregar(2,[306,217,336,217,336,137,306,137],'331')
agregar(2,[336,217,367,217,367,160,375,155,352,114,336,125],'330','Puro Cuero','puro-cuero',bronce,'maletas')
agregar(2,[367,217,397,217,412,212,403,176,390,180,375,155,367,160],'329','Davivienda','davivienda',rojo,'banco')
fila(2,[[434,202,424,166],[449,196,439,161],[465,190,454,155],[481,185,470,149],[497,179,486,143],[513,173,502,137],[529,167,518,131],[545,161,534,125],[561,155,550,119],[595,143,584,106],[611,137,600,100],[628,132,616,94],[645,127,632,88],[662,123,648,82],[679,120,664,76],[696,117,681,69],[732,114,713,46]],[
 ['302','Cromantic','cromantic',grafito,'reloj'],['303'],['304','Renzo Bambino','renzo-bambino',0x4a7393],
 ['305','MPM','mpm',grafito],['306','HMP','hmp',marfil],['307','Carlos Nieto','carlos-nieto',grafito],
 ['308','Azulu','azulu',0x804033],['309','Time Square','time-square',grafito,'reloj'],['310–311'],
 ['312','Mac Cosmetic','mac-cosmetic',grafito,'reloj'],['313'],['314','Fajas M&D','fajas-md',0x844256],
 ['315','Steve Madden','steve-madden',grafito,'zapatos'],['316','Coccole','coccole',azul],
 ['317','Patprimo','patprimo',0x1d3557],['319','Atmos','atmos',grafito,'moda',comunes]
])
agregar(2,[728,76,746,139,780,126,771,60],'320','Yoyoso','yoyoso',0x467571,'market')
agregar(2,[746,139,756,175,781,165,780,126],'320A','Punto Blanco','punto-blanco',grafito)
agregar(2,[755,172,716,185,737,257,750,266,765,264,779,249,781,165,756,175],'321','Pepe Ganga','pepe-ganga',rojo,'market')
agregar(2,[716,185,683,198,701,266,742,266,745,263,737,257],'321A–321B','GEF','gef',grafito)
agregar(2,[683,198,663,206,683,277,702,277,701,266],'321C','Tigo','tigo',0x114692,'banco')
agregar(2,[663,206,653,231,664,277,683,277],'321D','Mac Center','mac-center',grafito,'banco')
fila(2,[[465,244,468,277],[480,238,492,277],[496,232,508,277],[512,226,525,277],[527,221,543,277],[543,215,562,277],[562,207,581,277]],[
 ['328','Esika','esika',rosa,'reloj'],['327','Week','week',grafito],['326','ZEISS Visión Center by Ocula Optical','zeiss-vision-center-by-ocula-optical',azul,'reloj'],
 ['325','Petit Bowtique','petit-bowtique',0xa15967],['324','Offcorss','off-corss',0x1f2d42],
 ['322–323','Basics Shoes','basic-shoes',0x5b3843,'zapatos']
],true)
isla(2,636,253,'EAC 1','Café Buenavista','cafe-buenavista',marfil)
agregar(2,[399,255,390,242,380,254,390,266],'EAC 335','Juan Valdez','juan-valdez',0x8d2a2b,'isla',pin)

agregar(3,[425,340,404,263,389,269,335,177,226,261,68,307,78,378,394,378,428,365],'401','Spinning Center Club','spinning-center-club',grafito,'gym')
fila(3,[[444,293,432,251],[495,274,484,232],[512,268,501,226],[530,261,519,219],[548,254,537,212],[565,248,554,206],[583,241,572,199],[601,233,590,192],[619,226,608,184],[637,219,626,176]],[
 ['402–404','BBVA','bbva',0x0b3775,'banco'],['405','Senda Natural','senda-natural',0x376332,'market'],
 ['406','Europiel','europiel',0x256076,'banco'],['407'],['408','South Beach Womens','south-beach-womens',rosa],
 ['409','Comodísimos','comodisimos-2',azul,'cama'],['410'],['411','Fájate','fajate',marfil,'moda',subdiv],['412']
])
fila(3,[[643,214,634,185],[657,209,648,180],[671,204,662,175],[709,189,698,155],[745,175,734,137]],[
 ['412A','Subway','subway',0x007347,'comida'],['412B'],['413','Frisby','frisby',0xa32024,'comida'],['414','Nena Lella','nena-lella',0x9c3232,'comida']
])
fila(3,[[749,157,810,134],[761,197,823,174],[770,231,824,210],[783,276,827,258]],[
 ['415'],['416A'],['416','Teriyaki','teriyaki',0x3b2825,'comida']
])
fila(3,[[688,315,697,373],[741,294,761,360],[757,287,778,360],[827,258,825,360]],[
 ['418'],['418A','Crepes & Waffles','crepes-waffles-2',0x443124,'comida'],['417']
],true)
agregar(3,[623,373,599,289,581,296,603,373],'419 / 419A / 419B','Urban Pizzería','urban-pizzeria',rojo,'comida')
agregar(3,[581,296,528,317,544,373,603,373],'420–422','Burger King','burger-king',0xb22a21,'comida')
fila(3,[[480,336,482,373],[496,329,507,373],[512,323,524,373],[528,317,544,373]],[['424'],['425'],['423']],true)
isla(3,468,304,'Isla','Salvaje Acaí','salvaje-acai',0x703557)

// Una pared de respaldo detrás del perímetro comercial. El resto del contorno
// y las islas derivan de los mismos polígonos que las vitrinas y el minimapa.
const respaldos=[
 [389,220,422,207,765,79,825,53,849,196,849,279,837,311,705,313,622,305,480,306,419,315],
 [377,202,410,193,723,76,772,58,795,118,797,186,797,259,776,288,666,288,590,281,469,282,403,290],
 [275,196,306,181,344,162,382,176,424,166,713,46,755,30,780,126,781,236,758,265,664,277,583,277,467,277,300,279],
 [395,267,433,251,625,176,636,186,737,136,801,108,827,258,825,360,699,373,482,373,420,365]
]
export const bordesBuenavista2=respaldos.map((q,i)=>metros(i,q))
function elipse(x,z,w,d){
 return Array.from({length:20},(_,j)=>[x+w*cos(j*Math.PI/10),z+d*sin(j*Math.PI/10)]).flat()
}
const patio=(x,z,w,d)=>[elipse(x,z,w,d),'patio']
const nucleo=(x,z,r=5)=>[[x+r,z-r,x-r,z-r,x-r,z+r,x+r,z+r],'ascensor']
const esc=(x,z)=>[[x+8,z+8,x+2,z-12,x-8,z-8,x-2,z+12],'escalera']
const mesa=(x,z)=>[[x-4,z-4,x+4,z-4,x+4,z+4,x-4,z+4],'mesa']
const maceta=(x,z)=>[elipse(x,z,2.8,2.8),'maceta']
const servicios=[
 [esc(412,232),nucleo(450,300,9),nucleo(658,273),esc(637,289),esc(681,289),maceta(628,292),maceta(473,278),maceta(787,178)],
 [esc(400,215),nucleo(439,278,9),patio(498,226,19,15),esc(542,209),esc(591,226),esc(628,214),nucleo(609,215),patio(703,180,22,22)],
 [esc(415,188),nucleo(442,257,9),patio(503,205,16,12),esc(540,190),nucleo(618,203),patio(627,226,14,14),patio(688,157,19,19)],
 [esc(421,280),nucleo(453,349,9),patio(535,287,21,16),esc(577,267),nucleo(646,282),patio(676,245,23,23),mesa(641,340),mesa(655,340),mesa(669,340),mesa(641,356),mesa(655,356),mesa(669,356),mesa(715,277),mesa(729,271),mesa(743,266),maceta(682,314),maceta(711,262)]
]
export const instalacionesBuenavista2=servicios.map((lista,i)=>lista.map(([p,tipo])=>({p:metros(i,p),tipo})))
export const salasBuenavista2=datos.map((filas,i)=>filas.map(([pixeles,numero,n,ref,color=grafito,tipo='moda',estado='ficha y plano'],j)=>{
 const p=metros(i,pixeles),[x,z,u,v]=p,ancho=hypot(u-x,v-z),dx=(u-x)/ancho,dz=(v-z)/ancho
 return {p,pixeles,numero,n,ref,color,tipo,estado,j,dx,dz,ancho,cx:(x+u)/2,cz:(z+v)/2}
}))
const bloques=salasBuenavista2.map((l,i)=>l.concat(instalacionesBuenavista2[i]))
function fuera(p,x,z,r){
 if(!ocupa(p,x,z,0))return true
 if(!r)return false
 for(let a=p.length-2,b=0;b<p.length;a=b,b+=2){
  const X=p[a]-x,Z=p[a+1]-z,dx=p[b]-p[a],dz=p[b+1]-p[a+1]
  const k=max(0,min(1,-(X*dx+Z*dz)/(dx*dx+dz*dz)))
  if((X+k*dx)**2+(Z+k*dz)**2<r*r)return true
 }
 return false
}
export function bloqueadoBuenavista2(i,x,z,r=0){
 return fuera(bordesBuenavista2[i],x,z,r)||bloques[i].some(b=>ocupa(b.p,x,z,r))
}
// Siempre antes del primer obstáculo y con holgura al girar.
for(const [i,salas] of salasBuenavista2.entries())for(const b of salas){
 if(!b.n)continue
 const {dx,dz,cx,cz,ancho}=b
 const ideal=min(7.3,max(4,ancho*.7))
 let mejor=-Infinity
 for(const giro of [0,.27,-.27,.55,-.55,.83,-.83]){
  const a=atan2(dz,dx)+giro
  for(let d=.25;d<=ideal+.001;d+=.25){
   const x=cx-sin(a)*d,z=cz+cos(a)*d
   if(bloqueadoBuenavista2(i,x,z,.055))break
   if(d>=1&&d-2.1*Math.abs(giro)>mejor&&!bloqueadoBuenavista2(i,x,z,.95)){
    mejor=d-2.1*Math.abs(giro)
    b.puesto=visitaBuenavista2(i+1,x,z,a)
   }
  }
 }
}
export const iniciosBuenavista2=[[669,219,-1.55],[449,257,1.26],[595,242,.98],[654,325,.46]].map(([x,z,a],i)=>visitaBuenavista2(i+1,...metros(i,[x,z]),a))
export function tiendasBuenavista2(){
 return salasBuenavista2.flatMap((salas,i)=>salas.filter(b=>b.n).map(({n,numero,puesto,estado,ref})=>({
  id:'buenavista-2',n:n+' · Buenavista II · '+nivelesBuenavista2[i]+(numero?' · '+numero:''),puesto,estado,
  alias:numero.replace(/–/g,'-'),fuente:'https://ccbuenavista.com/experiencia/'+ref+'/'
 })))
}
