// Casa vecina a la izquierda del alojamiento de la calle 96A.
// La visión lateral de la cornisa es parcial. Ver villaTeja96.md.
const {cos,sin,PI,atan2}=Math
const X=-3091.4,Z=-1065.2,A=atan2(11.2,4.9)
const blanco=0xf6f2e8,crema=0xe3daca,vidrio=0x5a6a70,marco=0x686250,
 piedra=0xb4a697,barro=0xc58962,vegeta=0x476a36
const mundo=(x,z)=>[X+x*cos(A)+z*sin(A),Z-x*sin(A)+z*cos(A)]
function casa(d){
 d.orientar(X,Z,A)
 const b=(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
 b(.004,2.245,-.012,12.163,7.99,23.691,blanco)
 // La cara que se ve sobre el garaje del predio de al lado tiene un
 // alero de teja desaturada. El perfil blanco retorna hacia la 96A.
 b(.012,6.112,.032,12.376,.236,23.97,crema)
 b(.026,6.241,.046,12.485,.097,24.05,blanco)
 b(.011,6.338,.068,12.596,.132,24.13,crema)
 d.tejado(.011,6.401,.068,12.648,1.106,24.154,0xc6a493)
 for(let s of [-1,1]){
  b(6.207*s,6.089,.068,.102,.136,24.019,blanco)
  b(6.249*s,6.242,.068,.127,.094,24.073,blanco)
  for(let v of [-9.981,-5.431,-.345,4.715,9.863]){
   const lateral=6.092*s
   for(let y of [1.837,4.722]){
    b(lateral,y,v,.067,1.207,1.819,marco)
    b(6.147*s,y,v,.046,1.084,1.705,vidrio)
    b(6.178*s,y-.632,v,.182,.116,2.094,crema)
    if(d.detalle){
     b(6.178*s,y,v,.039,1.08,.048,blanco)
     b(6.179*s,y+.311,v,.054,.036,1.722,blanco)
    }
   }
  }
  if(!d.detalle)continue
  // Canales y bajante a la esquina sin entrar en el garaje vecino.
  for(let j=0;j<117;j++){
   const v=-11.915+.206*j
   d.viga(s*6.319,6.469,v,s*5.88,6.538,v,.043,j%3?0xc2a08b:0xcfb3a1)
  }
  d.viga(s*6.258,6.401,-11.933,s*6.258,6.401,12.016,.062,blanco)
  d.viga(s*6.132,.117,10.058,s*6.132,6.303,10.058,.052,piedra)
 }
 // Frente estimado. No se traslada la puerta de paneles del hospedaje.
 const ventana=(x,y,z,w,alto,n)=>{
  b(x,y,z,w+.141,alto+.141,.118,marco)
  b(x,y,z+.075,w,alto,.074,vidrio)
  b(x,y-alto*.5-.074,z+.108,w+.328,.111,.309,crema)
  if(!d.detalle)return
  d.perfiles(x,y,z+.136,w,alto,.045,n,false,blanco)
  d.cristalClaro(x,y,z+.155,w-.09,alto-.08,.032,0x91a6a7)
 }
 for(let x of [-4.153,-1.528,1.537,4.188]){
  ventana(x,4.737,11.881,2.077,1.458,3)
  for(let h of [1.646,4.661]){
   b(x,h,-11.879,1.83,1.329,.081,vidrio)
   if(d.detalle)b(x,h,-11.935,.054,1.324,.041,blanco)
  }
 }
 b(3.341,1.286,11.89,4.788,3.009,.134,marco)
 b(3.341,1.258,11.976,4.522,2.915,.101,0x796558)
 d.perfiles(3.341,1.272,12.042,4.562,2.858,.051,8,true,0x655042)
 b(.045,1.429,11.92,1.587,2.673,.181,0x653e30)
 b(.525,1.426,12.034,.056,.584,.061,crema)
 ventana(-3.386,1.683,11.891,3.934,1.973,5)
 b(-2.969,2.971,12.602,6.118,.19,1.717,crema)
 b(-3.008,3.082,12.618,6.245,.075,1.765,blanco)
 for(const x of [-5.651,-.321])b(x,1.253,13.093,.264,3.255,.257,blanco)
 d.adoquin(.057,14.722,1.566,5.366,0xbca794)
 d.adoquin(3.423,14.529,4.613,5.087,0xbda893)
 b(-3.153,-.179,14.155,4.665,1.056,.872,piedra)
 b(-3.153,.381,14.155,4.791,.118,.947,crema)
 for(let i=0;i<11;i++)d.mata(-5.262+i*.414,.442,14.139,.776+.068*cos(i*2),i*2.87,i%2?0x627e37:vegeta)
 d.arbol(-4.461,15.249,5.05,'palma')
 d.orientar()
}
const [x,z]=mundo(-.784,23.551)
const [u,v]=mundo(-.331,11.948)
const [a,b]=mundo(11.476,16.363)
export const villaTeja96=[{
 id:'villa-96a-teja-clara',n:'Casa de la teja clara',dir:'Calle 96A · junto al 50-27',
 x,z,a:atan2(u-x,z-v),elevacion:-.102,radio:121,pisosJuego:2,alturaJuego:6.24,ocultar:[[X,Z]],
 edificio:{x:X,z:Z,h:6.24,ancho:12.22,encuadre:.58,nombre:'Casa de la teja clara'},
 fuente:'https://villasantosapartaestudios.com/img/5.jpg',
 alcance:'Cornisa clara y borde del tejado tras el garaje. Asociación por línea de visión. El frente, los vanos y el jardín son estimados.',
 perspectivas:[{vista:'alero',nombre:'Costado visto desde el acceso vecino',origen:[X,Z],ojo:[a,8.41,b],
  rumbo:atan2(X-a,b-Z),inclinacion:.173,campo:46}],
 dibujar:casa
}]
