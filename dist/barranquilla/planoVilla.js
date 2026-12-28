// Medidas de circulación aproximadas. Orientación de la Calle 78 y orden relativo
// leídos en las cinco láminas de Villa Country. Ver VILLA_INTERIOR.md.
const {cos,sin,PI}=Math
export const nivelesVilla=['P1','P2','P3','S1','S2']
export const giro=1.225,origen=[-681,-466]
const c=cos(giro),s=sin(giro)
export function visitaVilla(planta,x,z,a=0){
 return {recinto:'villa-country',planta,x:origen[0]+c*x+s*z,z:origen[1]-s*x+c*z,a:a-giro,elevacion:-.055}
}
export function localVilla(x,z){
 const u=x-origen[0],v=z-origen[1]
 return [c*u-s*v,s*u+c*v]
}
export const iniciosVilla=[
 visitaVilla(1,-2,10),visitaVilla(2,18,-2,PI/2),visitaVilla(3,-2,-11.5,-.21),
 visitaVilla(4,13,-5,1.035),visitaVilla(5,0,10)
]
const S=0,O=1,N=2,E=3
// Ficha, nombre, límites de planta, cara pública, color, variante del módulo,
// referencia alternativa del plano cuando la ficha usa otro código.
const plantas=[[
 ['101-102','STIK',-40,-22,-31,-14,E,0x292929],
 ['103','Ser Interior',-40,-14,-31,-7,E,0xd1978d],
 ['107-108','Monarca',-40,8,-32,14,N,0x30312e],
 ['109-110','NAF NAF',-32,8,-24,14,N,0x1f1a18],
 ['111','Dioro',-24,8,-17,14,N,0x84613a],
 ['112-113','Moma Mantra',9,8,16,14,N,0xb58477],
 ['114','MIF',16,8,21,14,N,0x384042],
 ['116','Droguería Inglesa',29,-5,40,4,O,0x066c50],
 ['119','Perfecta',29,-12,40,-5,O,0xbf7c86],
 ['120','Don Bigotes',29,-18,40,-12,O,0x3d2923],
 ['121','Patprimo',29,-24,40,-18,O,0x1a2f4c],
 ['125-128','Fedco',-11,-24,-2,-12,O,0x204166],
 ['129','GMO',-11,-12,-2,-7,O,0x143e67],
 ['130','MAK',-11,-7,-2,-3,O,0x212528],
 ['131-132','Calzacosta',-2,-11,9,-3,E,0x664439],
 ['133-134','Mac Center',-2,-17,9,-11,E,0x242525],
 ['136','Juan Valdez',-2,-24,9,-17,E,0x8e2128,'cafe'],
 ['100 B','Carulla',-40,23,-5,32,N,0x327036],
 ['100 A','Olímpica',-5,23,31,32,N,0xc71829],
 ['100 B-5','Paga Fácil',-40,18,-35,23,N,0x15579e],
 ['100 B-4','Medipiel',-35,18,-30,23,N,0x7d336d],
 ['100 B-3','Sol Verde',-30,18,-25,23,N,0x65823f],
 ['100 B-2','Western Union',-19,18,-14,23,N,0x231f20],
 ['100 B-1','Cafam',-14,18,-8,23,N,0x014683],
 ['100 A-1','SuperGIROS',-4,18,3,23,N,0x075192],
 ['B1','Dunkin’ Donuts',-23,-22,-18,-18,E,0xe45022,'cafe'],
 ['B2','Popsy & Cookie Jaar',-23,0,-18,4,E,0x9a2360,'cafe'],
 ['B3','Panotti',17,-16,21,-12,E,0x87352a,'cafe'],
 ['B4','Odeli',16,-22,20,-18,E,0x567449,'cafe'],
 ['B6','Mr Bono',5,7.5,8,11,N,0xe9811f,'isla'],
 ['B7','Goyurt',12,1,16,4,S,0x02857f,'isla'],
 ['A10','Lalik',-23,-11,-19,-7,E,0x894257,'isla'],
 ['ZC 6','Milagros',-30,-30,-25,-27,S,0xa88552,'isla','ZC 1'],
 ['ZC 7','Cellular Time',-20,-30,-15,-27,S,0x123854,'isla','ZC 2'],
 ['ZC 8','El Perendengue',21,-30,26,-27,S,0x805736,'isla','ZC 4'],
 ['ZC 1','Samsung',-10,0,-4.9,2.9,S,0x103791,'isla','ZC 5'],
 ['ZC 2','McDonald’s',-4.6,0,.7,2.9,S,0xbb101d,'postres','ZC 6'],
 ['ZC 3','Tania Díaz',1,0,6.1,2.9,S,0x965a62,'isla','ZC 7']
],[
 ['202','Dkimy Boutique',-40,-21,-30,-13,E,0x844969],
 ['204','Palatsi',-40,-13,-30,-7,E,0x191919],
 ['205','Optikos Colombia',-40,-7,-30,-1,E,0x013a77],
 ['210A','Joyería Deluxe',-13,6,-8,10,N,0x423220,'isla'],
 ['213-221','Dollarcity',26,-23,40,16,O,0x035935],
 ['222 / 233','Lili Pink',-9,-24,8,-19,N,0xe94789,null,'222-233'],
 ['226-227','Amatista',-9,-19,0,-2,O,0x5d3367],
 ['229','Maka Shoes',0,-8,8,-2,E,0x504139],
 ['230','La Casa del Alma',0,-13,8,-8,E,0x6d9072],
 ['231','Vicky Noriega',0,-19,8,-13,E,0x463d32],
 ['ZC 9','Cellular Time',3,1,8,4,S,0x123854,'isla'],
 ['ZC 10','Arenero Kids',14,3,20,8,S,0x157ca8,'isla']
],[
 ['313A-320','Casino Milano',25,-22,40,17,O,0x732137],
 ['328','Mr Grill',10,-17,18,-11,O,0x332522,'cafe'],
 ['329','Long Hang',10,-23,18,-17,O,0x962a25,'cafe'],
 ['332','Novecento',-1,-30,5,-24,S,0x374434,'cafe'],
 ['333','Chalotte',-6,-30,-1,-24,S,0xca7d89,'cafe'],
 ['334-335','Frisby',-13,-30,-6,-24,S,0xe68c12,'cafe'],
 ['337','Bendito Burrito',-25,-22,-17,-15,E,0x9c351b,'cafe'],
 ['340','TTEC BPO',-40,16,33,32,N,0x04728e],
 ['ZC P3','SUBS',-19,-11,-14,-7,E,0x0a6e38,'isla','ZC 11'],
 ['ZC 12','Mundo de Colores',-9,7,-3,11,N,0x427eaa,'isla']
],[
 ['S-103','Gourmeat',23,-22,34,-14,O,0x653b32],
 ['S-104-105','Los Dibujantes',23,-14,34,-6,O,0x273147],
 ['ZC','Pronto Wash',-27,22,-18,27,N,0x1e6292,'isla']
],[
 ['ZC','Casino Tropicana',-14,-2,16,4,S,0x81233c,null,'S1']
]]
export const salasVilla=plantas.map((filas,i)=>filas.map(([numero,n,x,z,u,v,lado,color,tipo,otro],j)=>{
 const a=lado*PI/2,dx=cos(a),dz=sin(a),ancho=lado%2?v-z:u-x,fondo=lado%2?u-x:v-z
 const cx=(x+u)*.5-dz*fondo*.5,cz=(z+v)*.5+dx*fondo*.5
 const distancia=tipo==='postres'?7.1:n==='Mundo de Colores'?1.9:n==='Carulla'||n==='Olímpica'?4.4:n==='Goyurt'?2.35:
  z===18||n==='Lili Pink'||i===0&&z===8?2.05:n==='TTEC BPO'?2.7:tipo==='isla'?3.85:4.2
 const puesto=visitaVilla(i+1,cx-dz*distancia,cz+dx*distancia,a)
 return {numero,n,x,z,u,v,color,tipo,otro,cx,cz,dx,dz,ancho,fondo,puesto,j}
}))
export function tiendasVilla(){
 return salasVilla.flatMap((salas,i)=>salas.map(({n,numero,otro,puesto})=>({
  id:'villa-country',n:n+' · Villa Country · '+nivelesVilla[i]+' · '+numero,puesto,
  alias:otro||'',estado:otro?'ficha y plano difieren':/Arenero|Gourmeat|Dibujantes|Mundo de Colores/.test(n)||numero==='ZC 9'?'solo plano':'ficha y plano'
 })))
}
