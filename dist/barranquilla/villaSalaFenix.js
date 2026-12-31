// Fénix. Un solo apartamento de muestra, sin asignación de unidad.
// U y V fijan la jamba derecha al mirar desde la sala hacia la 51.
const U=5.488,V=5.714,Y=17.28,H=2.624
const muro=0xedece6,suelo=0xd7d4c8,marco=0xafaead,metal=0x7b7d7d,tablero=0x4d3631,
 madera=0x382728,lino=0xd9d6cb,led=0xfff3d9,negro=0x343335,ladrillo=0xa3614c
export function fotosSalaFenix(foto){
 return [
  ['sala','Sala y corredera',2.500321,1.5277,-3.450988,3.833902,.044435,82.50326,1.169767],
  ['cocina','Mesón de la cocina',2.738499,1.452817,-2.315341,-.583423,.203749,82.18432,1.163216],
  ['hacia-51','Balcón hacia la 51B',.055198,1.632333,-2.117773,2.34773,-.004926,78.838853,1.096343],
 ].map(([id,n,x,h,z,...args])=>foto(id,n,U+x,Y+h,V+z,...args))
}

// Se abre una crujía en ambos cuerpos sin desplazar la envolvente.
export function plantaFenix(d,b,base,alto,ala,arcilla,oxido){
 for(const [x,X,z,Z,l,t,c] of [[-11.792,5.3,-9.971,8.831,2.231,1.493,arcilla],[5.3,11.902,-9.6895,5.7215,8.804,-2.348,oxido]]){
  const caja=(i,j,r,s,f,g)=>b((i+j)/2,(r+s)/2,(f+g)/2,j-i,s-r,g-f,c)
  const techo=x<0?alto:ala
  caja(x,X,base,Y-.105,z,Z)
  caja(x,X,Y+H+.105,techo,z,Z)
  caja(x,X,Y-.105,Y+H+.105,z,t)
  caja(x<0?x:l,x<0?l:X,Y-.105,Y+H+.105,t,Z)
 }
 const B=(x,y,z,w,h,f,c,a)=>d.caja(U+x,Y+y,V+z,w,h,f,0,c,a)
 const Viga=(x,y,z,u,v,s,r,c)=>d.viga(U+x,Y+y,V+z,U+u,Y+v,V+s,r,c)
 const cristal=(x,y,z,w,h,f)=>d.detalle&&d.cristalClaro(U+x,Y+y,V+z,w,h,f,0x95bac2)
 const losa=(a,b,f,g)=>{
  B((a+b)/2,-.067,(f+g)/2,b-a,.134,g-f,suelo)
  B((a+b)/2,H+.064,(f+g)/2,b-a,.128,g-f,muro)
 }
 losa(-3.261,-.192,-4.231,4.121)
 losa(-.192,-.017,0,1.449)
 losa(-.192,3.324,-8.065,0)
 losa(-.017,3.902,0,1.61)
 // El dormitorio continúa al otro lado de la puerta. Solo se representa
 // la parte a la vista desde la sala. La profundidad se estima por la huella.
 B(-3.171,H/2,-.064,.186,H,8.367,muro)
 B(-1.613,H/2,-4.156,3.216,H,.158,muro)
 B(-3.065,2.133,-.335,.229,.319,1.068,0xe3e0d7)
 B(-2.941,2.042,-.335,.04,.041,.947,metal)
 B(-1.661,H-.039,-.236,.21,.085,.21,led)
 B(-.109,H/2,.059,.218,H,2.697,muro)
 B(-.284,H/2,2.401,.192,H,2.126,0xefece3)
 B(-.184,H/2,-3.188,.125,H,1.952,muro)
 B(-.081,H-.057,-1.757,.176,.125,1.007,madera)
 for(const z of [-1.288,-2.237])B(-.061,H/2,z,.138,H,.048,madera)
 B(-.57,1.243,-2.195,.888,2.47,.048,madera)
 B(-.952,1.073,-2.147,.091,.029,.141,marco)
 // Corredera de dos hojas, panel enrollado a un lado y respiradero bajo.
 B(1.237,2.56,-.003,2.505,.128,.171,muro)
 B(2.84,H/2,.071,.766,H,.15,muro)
 for(const x of [.017,1.232,2.46])B(x,1.265,.006,.047,2.523,.091,metal)
 for(const y of [.026,2.475])B(1.228,y,.006,2.461,.055,.108,metal)
 for(const x of [.626,1.852])cristal(x,1.251,.015,1.191,2.418,.023)
 B(2.124,1.243,-.051,.689,2.488,.048,0x727270)
 B(1.24,2.531,-.046,2.535,.081,.089,0x777671)
 B(2.795,.287,-.013,.542,.278,.041,metal)
 B(2.795,.287,-.037,.481,.204,.026,negro)
 B(2.795,.287,-.055,.39,.121,.01,marco)
 // La 12 deja ver la celosía clara junto al vidrio del balcón.
 B(1.865,.04,1.497,3.925,.137,.206,0xc3bdb3)
 B(1.874,-.109,1.502,3.946,.214,.278,negro)
 cristal(1.864,.632,1.446,3.87,1.008,.028)
 B(1.874,1.149,1.446,3.943,.042,.092,marco)
 for(const x of [.022,1.974,3.822])B(x,.624,1.446,.028,1.032,.053,marco)
 for(let i=0;i<17;i++)B(2.523,.184+.108*i,.754,.093,.079,1.182,0xcacccb)
 for(const z of [.139,1.353])B(2.523,.968,z,.058,1.934,.047,marco)
 B(3.273,H/2,.113,.964,H,.164,0xbdb9b1)
 B(.019,H/2,.741,.044,H,1.451,ladrillo)
 B(2.441,H-.023,.796,.107,.046,.106,led)
 B(3.639,H/2,.059,.684,H,.107,muro)
 // Pasillo de acceso y resalto del muro lateral.
 B(3.228,H/2,-3.966,.177,H,8.148,muro)
 B(3.089,H/2,-1.589,.11,H,.851,muro)
 B(2.556,H/2,-7.923,1.3,H,.172,muro)
 B(3.14,1.215,-7.173,.036,2.434,1.19,madera)
 B(1.899,H/2,-6.45,.103,H,3.014,muro)
 B(.916,H/2,-5.242,2.032,H,.176,muro)
 B(1.397,H-.024,-1.178,.147,.053,.147,led)
 B(2.55,H-.029,-6.128,.157,.06,.157,led)
 B(1.571,H-.025,-4.358,.155,.05,.155,led)
 B(3.086,1.361,-.019,.125,.085,.022,lino)
 B(3.086,1.362,-.035,.087,.048,.018,marco)
 // Mesón de piedra en cascada, fregadero y grifería.
 const piedra=(x,y,z,w,h,f)=>B(x,y,z,w,h,f,0x988579,'lavado')
 B(.553,.46,-3.491,1.291,.858,.689,tablero)
 B(.554,.076,-3.494,1.23,.102,.641,metal)
 piedra(1.879,.461,-3.471,.052,.924,.782)
 piedra(-.111,1.001,-3.472,.028,.166,.778)
 piedra(.887,.895,-3.155,2.032,.052,.143)
 piedra(.887,.895,-3.756,2.032,.052,.207)
 piedra(.056,.895,-3.44,.355,.052,.426)
 piedra(1.326,.895,-3.44,1.109,.052,.426)
 B(.503,.886,-3.44,.561,.012,.441,metal)
 B(.503,.899,-3.44,.507,.012,.389,0x555758)
 Viga(.205,.912,-3.473,.205,1.189,-3.473,.021,marco)
 Viga(.205,1.189,-3.473,.25,1.246,-3.473,.021,marco)
 Viga(.25,1.246,-3.473,.355,1.246,-3.473,.021,marco)
 Viga(.355,1.246,-3.473,.396,1.201,-3.473,.021,marco)
 B(-.10,1.266,-2.928,.052,.275,.123,0xdad9d3)
 // Armario alto, hornillas, campana y tiradores.
 B(-.362,H/2,-4.55,.48,H,1.205,madera)
 B(.441,.458,-4.951,1.098,.888,.391,tablero)
 piedra(.444,.894,-4.961,1.099,.055,.423)
 piedra(-.101,1.313,-4.918,.042,.792,.511)
 piedra(.446,1.313,-5.138,1.117,.792,.048)
 B(.484,.93,-4.954,.724,.026,.351,negro)
 B(.601,1.893,-4.926,.71,.58,.437,madera)
 B(.679,1.601,-4.883,.76,.082,.573,negro)
 B(1.483,1.986,-4.932,.998,.275,.444,tablero)
 if(!d.detalle)return
 for(let i=0;i<12;i++)B(.048,.101+.18*i,.711,.018,.012,1.412,0xe4c5b2)
 for(let i=0;i<5;i++)B(.048,.293+i*.361,i%2?.61:.934,.018,.17,.012,0xe4c5b2)
 for(let i=0;i<3;i++)B(2.795,.256+i*.032,-.064,.314,.012,.018,negro)
 for(let i=0;i<5;i++)B(.137+i*.593,.001,-4.017,.003,.004,7.997,0x989286)
 for(let i=0;i<13;i++)B(1.477,.001,-.351-i*.593,3.208,.004,.004,0x989286)
 for(const [x,z,w,f] of [[1.563,-.017,3.105,.031],[3.121,-2.696,.035,5.314],[.919,-5.118,2.032,.035],[-.022,-2.74,.028,.69],[-.021,-.624,.029,1.268]])B(x,.042,z,w,.084,f,0xafa58d)
 for(const z of [-4.505,-4.607])B(-.102,1.28,z,.043,.346,.019,marco)
 for(const y of [.685,.48])B(.515,y,-4.718,.269,.029,.049,marco)
 for(const x of [.624,.796])B(x-.172,.328,-4.718,.02,.24,.043,marco)
 B(1.464,1.89,-4.682,.353,.022,.05,marco)
 for(const x of [.278,.678])for(const z of [-4.859,-5.043])d.tronco(U+x,Y+.953,V+z,.065,.072,.022,metal)
}
