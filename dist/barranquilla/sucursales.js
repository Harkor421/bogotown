import {vistaBanco} from './bancoRepublica.js'
import {visitasPavimento} from './pavimento.js'
import {visitasCentro,otrosFrentes} from './frentesCentro.js'
import {visitasBarrioAbajo} from './barrioAbajo.js'
import {frentesOverture} from './frentesOverture.js'
import {comerciosViva} from './vivaInterior.js'
import {comerciosPortal} from './portalInterior.js'
// Vistas peatonales. El GPS usa la vía cercana, el viaje directo enfoca la puerta.
export const sucursales=[
 ['rosario',793541297,'Iglesia Nuestra Señora del Rosario',1989.241,1538.205,-.752696,-.263],
 ...visitasBarrioAbajo,...visitasCentro,
 ['mcdonalds-93',560799554,'McDonald’s · Calle 93 con carrera 46',-2944.9,-536.7,-.5892],
 ['mcdonalds-prado',697282349,'McDonald’s · Calle 80 con carrera 51B',-1374.9,-441.7,1.1556],
 ['mcdonalds-43',797518270,'McDonald’s · Carrera 43 con calle 70',-548.1,1070.3,-2.174],
 ['mcdonalds-53',1275816989,'McDonald’s y McCafé · Carrera 53',-2902,-1525,2.245],
 ['panorama',237856375,'Centro Comercial Panorama',1620,6006.6,-1.84,-.26],
 ['parque-alegra',743074363,'Parque Alegra',1761.2,6239,.675,-.111],
 ['unico',1089191676,'Centro Comercial Único',-1213.7,1105.8,-1.554,-.15],
 ['the-icon',1379020112,'The Icon',-655.4,-645.8,.222,-.58],
 ['mirage',1379020113,'Mirage 57',-943.3,-849.3,-1.083,-.47],
 ['luxe',1379020114,'Torre Luxe',-1105.2,-796.3,-1.511,-.55],
 ['grattacielo',1379020115,'Grattacielo',-948.9,-952.6,-1.483,-.48],
 ['metrocentro',205720094,'Centro Comercial Metrocentro',105.7,7643,-1.31,-.11],
 ['gran-centro',813548350,'Centro Comercial Gran Centro',-43.7,310.6,3.06,-.12],
 ['villa-country',405109991,'Centro Comercial Villa Country',-667.05,-388.83,-.296,-.279],
 ['parqueadero-villa',1002762012,'Smart Fit · Villa Country · P8 · Parqueadero',-697.48,-522.85,1.289,-.461],
 ['americano',108892005,'Centro Comercial Americano',-1455.65,1560.25,-2.902,-.212],
 ['museo-caribe',790712093,'Museo del Caribe',2401.56,1526.07,-1.38672,-.345],
 ['wtc',682930062,'World Trade Center',-635.3,-389.129,1.264,-.47],
 ['miss-universo',695758843,'Centro Ejecutivo I · Miss Universo',-269.518,-10.915,2.083,-.406],
 ['manzur',206135988,'Torre Manzur',2476.1,1818.2,-.045,-.397],
 ['olimpica-93',697652579,'Superalmacén Olímpica 93',-2963.8,-469,2.015,-.115],
 ['aduana',681681889,'Antigua Aduana',2348,1257.9,-2.1803,-.097],
 ['montoya',111665901,'Estación Montoya',2211.7,1168.8,1.0421,-.212],
 ['tranvia',709853580,'Estación del Tranvía',2212,1155,.606,-.16],
 ['intendencia',676847544,'Antigua Intendencia Fluvial',2656.15,1593.3,-.663,-.222],
 ['miramar',708140558,'Centro Comercial Miramar',-3796,-343,-1.215,-.194],
 ['soledad-30',691271621,'Antiguo McDonald’s · Soledad',2286.6,8130.6,-2.7182]
]
export const porOsm=new Map(sucursales.map(([id,osm,n,x,z,a,elevacion])=>[osm,{id,osm,n,x,z,a,elevacion,aPie:true}]))
for(const [id,osm,n,x,z,a,elevacion,dir,ref] of [...visitasBarrioAbajo,...visitasCentro])Object.assign(porOsm.get(osm),{dir,ref})
porOsm.get(785627055).alias='Tecnoaccesorios La 50'
porOsm.get(779915967).alias='Celuaccesorios, SuperGIROS · 2018'
porOsm.get(793478626).alias='Bio Sanar · Carrera 53 #48-154'
porOsm.get(790712093).alias='Museo Cultural del Caribe'
porOsm.get(697652579).alias='SAO 93'
porOsm.get(697652579).dir='Calle 93 con carrera 45B'
porOsm.get(405109991).dir='Calle 78 #53-70'
porOsm.get(108892005).dir='Carrera 38 #74-61'
porOsm.get(708140558).dir='Transversal 44 #99-115'
porOsm.set(vistaBanco.osm,vistaBanco)
export const porLugar=new Map([...porOsm.values()].map(v=>[v.id,v]))
for(const [id,osm,n,x,z,a,elevacion,dir,ref] of otrosFrentes)porLugar.set(id,{id,osm,n,x,z,a,elevacion,dir,ref,aPie:true})
for(const q of visitasPavimento)porLugar.set(q.id,q)
porLugar.set('buenavista-2',{id:'buenavista-2',n:'Buenavista II',x:-3048.03,z:-1561.69,a:-.987,elevacion:-.22,aPie:true})
porLugar.set('locomotora',{id:'locomotora',n:'Locomotora · Antigua Aduana',x:2225.3,z:1097.2,a:-2.468,elevacion:-.079,aPie:true})
const hampton={id:'hampton',overture:'5d574a0e-c3a8-41a8-b22c-6b085dbf7951',n:'Hampton by Hilton Barranquilla',
 x:-2141.2,z:-587.8,a:-1.856,elevacion:-.354,aPie:true}
export const porOverture=new Map([[hampton.overture,hampton]])
porLugar.set(hampton.id,hampton)
for(const [osm,id,n,x,z,a,elevacion] of [
 [697040425,'ibis','Ibis Budget Barranquilla',-2029.31,-463.25,-.24,-.285],
 [685076676,'summit','Summit Adventure Park',466.2,-1563.7,.656,-.113],
 [732268600,'costa-linda','Hotel Costa Linda',-304.7,634.3,-1.099,-.262],
 [778607867,'barahona','Barahona 72',-493.3,368.3,.545,-.219],
 [674047985,'casa-doris','Restaurante La Casa De Doris',427.6,1172.3,.27,-.09]
]){
 const overture=frentesOverture.find(([via])=>via===osm)[1]
 const q={osm,id,n,x,z,a,elevacion,overture,aPie:true}
 porLugar.set(id,q);porOverture.set(overture,q)
}
// Destinos del directorio. La posición de calle es el acceso al centro.
export const directorio=[
 ...comerciosPortal.map(([numero,n],i)=>['portal',n+' · Portal del Prado · '+numero,i]),
 ...comerciosViva.map(([numero,n],i)=>['viva',n+' · Viva · '+numero,i])
]
