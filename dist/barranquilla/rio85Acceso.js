// Edificio Riomar. Foto frontal y vistas del portón en norte/rio85Acceso.md.
// Las dos plantas giran con la carrera 59 y conservan sus entrantes.
const X=-1624.3,Z=-1291.6,A=2.694,B=-1645.6,D=-1291.4
const {sin,cos,atan2}=Math
const punto=(u,v)=>[X+cos(A)*u+sin(A)*v,Z-sin(A)*u+cos(A)*v]
const crema=0xe8d9be,marfil=0xeee4d2,arena=0xcebea8,losa=0xd9ccb5
const aluminio=0xbab9af,hierro=0x383e3e,madera=0x8b573c,vidrio=0x344443,aceroOscuro=0x262725
const caja=d=>(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
const H=9.54,paso=3.132

function vano(d,c,x,y,z,w,h,tono,hojas=3){
 c(x,y,z,w,h,.077,0x292f2e)
 c(x,y,z+.042,w-.128,h-.117,.048,tono)
 c(x,y-h*.5,z+.065,w+.138,.088,.194,marfil)
 if(!d.detalle)return
 for(let i=0;i<=hojas;i++)
  c(x+w*(i/hojas-.5),y,z+.096,.044,h,.054,aluminio)
 for(const s of [-1,1])c(x,y+s*h*.493,z+.096,w,.054,.054,aluminio)
 // Unas hojas se ven oscuras, en las contiguas se distinguen visillos.
 if(hojas>2){
  c(x-w*.329,y,z+.072,w*.217,h-.133,.029,0x89918c)
  c(x-w*.274,y,z+.089,w*.066,h-.141,.018,0xc1c1af)
 }
}
function fondo(d,c,x,y,z,w){
 c(x,y,z,w,1.396,.114,0x405154)
 c(x,y-.737,z-.025,w+.146,.108,.229,losa)
 d.perfiles(x,y,z-.076,w,1.419,.046,3,false,aluminio)
}
function costado(d,c,x,y,z,w,s){
 c(x,y,z,.088,1.511,w,0x445253)
 c(x+s*.062,y-.795,z,.203,.085,w+.082,arena)
 if(d.detalle)for(const u of [-.48,0,.48])
  c(x+s*.059,y,z+u*w,.071,1.512,.041,aluminio)
}

// Primer bloque. El volumen claro a la izquierda del paño central se ve
// ciego en la foto. La cara orientada al portón es una estimación.
function bloquePrincipal(d){
 d.orientar(X,Z,A)
 const c=caja(d)
 c(-1.513,4.19,-.484,15.416,10.7,13.721,crema)
 c(7.633,4.161,-4.112,2.921,10.722,6.489,arena)
 c(-1.524,H-.136,.007,15.521,.261,14.768,marfil)
 c(7.666,H-.145,-4.103,2.993,.263,6.576,losa)
 for(const [x,w,t] of [[-7.254,3.929,marfil],[-5.141,.351,crema],[-2.851,.273,marfil],[-.783,.326,crema],[2.766,.293,marfil],[5.412,1.579,crema]]){
  c(x,4.297,6.825,w,10.433,1.018,t)
  c(x,4.382,7.342,w*.953,9.78,.061,t)
 }
 for(let j=0;j<3;j++){
  const y=1.694+j*paso
  c(.366,y-1.393,6.827,10.001,.238,1.075,losa)
  c(.366,y+1.459,6.852,10.001,.191,1.111,marfil)
  vano(d,c,-3.912,y+.097,6.395,1.904,2.138,j===1?0x40473e:vidrio)
  vano(d,c,-1.865,y+.097,6.395,1.78,2.138,j===0?0x52625d:vidrio)
  vano(d,c,1.029,y-.081,6.391,2.98,2.349,j===2?0x587171:vidrio,4)
  vano(d,c,3.808,y+.029,6.397,1.432,1.778,0x3a4842,2)
  // Paño de rendijas en el antepecho del primer vano.
  c(-2.864,y-.998,7.168,3.987,.768,.109,arena)
  d.perfiles(-2.864,y-1.003,7.266,3.887,.71,.091,22,false,0xb2a289)
  c(-2.864,y-.571,7.286,4.012,.083,.181,marfil)
  for(const x of [-6.886,-2.93,1.848,5.873])fondo(d,c,x,y,-7.352,2.011)
  for(const z of [-4.675,-.863,4.013])costado(d,c,-9.226,y,z,2.097,-1)
  costado(d,c,6.184,y,2.993,2.139,1)
  costado(d,c,9.081,y,-4.311,1.921,1)
 }
 // Guardaescobas y fachada en sombra.
 c(-1.52,-.011,7.097,15.453,.444,.505,arena)
 c(-7.249,.323,7.386,3.904,.107,.088,losa)
}

function bloqueRetirado(d){
 d.orientar(B,D,A)
 const c=caja(d)
 // Cuerpo largo y ala angosta que avanza hasta el jardín.
 c(-.013,4.191,-2.893,17.766,10.698,19.799,0xe3d4ba)
 c(-7.279,4.151,9.561,3.498,10.746,5.126,crema)
 c(-.024,H-.13,-2.888,17.932,.24,19.924,marfil)
 c(-7.283,H-.149,9.886,3.643,.252,5.91,marfil)
 for(const x of [-8.952,-7.265,-5.626])c(x,4.251,12.422,.217,10.529,.672,marfil)
 for(let j=0;j<3;j++){
  const y=1.576+j*paso
  for(const x of [-8.117,-6.438])
   vano(d,c,x,y,12.132,1.338,2.441,j%2?0x415255:vidrio,2)
  c(-7.279,y-1.431,12.433,3.512,.287,.682,losa)
  for(const x of [-3.866,-.239,3.552,6.854])
   vano(d,c,x,y+.054,7.031,2.184,1.702,j%2?0x344443:0x506262)
  for(const x of [-6.801,-2.889,1.311,5.94])fondo(d,c,x,y,-12.819,2.212)
  for(const s of [-1,1])for(const z of [-9.484,-4.238,1.125,4.971])
   costado(d,c,s*8.875-.011,y,z,2.09,s)
 }
}

function placa(g){
 g.fillStyle='#484642'
 g.fillRect(0,0,1024,128)
 g.textAlign='center';g.textBaseline='middle'
 g.save();g.translate(512,0);g.scale(2.94,1)
 g.fillStyle='#ddd8c9';g.font='600 44px Arial,sans-serif'
 g.fillText('EDIFICIO',0,33)
 g.font='700 51px Arial,sans-serif'
 g.fillText('RIOMAR',0,96)
 g.restore()
}

// El acceso y el paño de letras se ven en Waze. La vista ancha de la 59
// permite continuar el muro claro y sus ranuras entre los árboles.
const reja=11.582
function frente(d){
 d.orientar(X,Z,A)
 const c=caja(d),cal=0xeae7db,tapa=0xd6d1bf,revoque=0xa6a395
 const p=-9.425,t=-14.912,e=24.563
 c(t,.682,reja,.422,2.479,.473,0x4e4b43)
 c(p,.615,reja,1.32,2.324,.492,0x4b4945)
 c(p,1.825,reja,1.422,.096,.592,0xaba393)
 d.panel(p,1.267,reja+.263,0,1.206,.498,'riomar-85-85',placa)
 c(-10.155,.629,reja,.122,2.251,.155,hierro)
 c(-14.593,.629,reja,.113,2.251,.155,hierro)
 for(const y of [-.314,.459,1.369,1.695])c(-12.369,y,reja-.07,4.522,.071,.104,hierro)
 for(let i=0;i<22;i++){
  const x=-14.461+i*.199
  c(x,.708,reja,.123,2.123,.112,i%4?madera:0x965733)
  if(d.detalle){
   c(x-.031,.735,reja+.058,.016,2.048,.01,0xa77455)
   for(const y of [.454,1.375])d.esfera(x,y,reja+.061,.015,.015,.011,aluminio)
  }
 }
 c(-12.367,-.438,reja,4.548,.067,.141,hierro)
 c(p-.498,.848,reja+.272,.116,.219,.061,aceroOscuro)
 // El paseo hacia el fondo se intuye por la reja. Sin conexión vial.
 for(let i=0;i<16;i++){
  const z=11.231-i*.882
  c(-12.349,-.619+i*.031,z,4.269,.352,.897,i%2?0xa7a192:0xada89c)
 }
 const inicio=-8.767,w=e-inicio,x=(inicio+e)*.5
 c(x,.257,reja,w,1.779,.182,cal)
 c(x,-.317,reja+.05,w,.224,.197,revoque)
 c(x,1.634,reja,w+.047,.098,.226,tapa)
 c(x,1.11,reja,w+.046,.087,.217,tapa)
 const n=d.detalle?142:99
 for(let i=0;i<n;i++)
  c(inicio+w*(i+.5)/n,1.377,reja,w*.524/n,.474,.169,cal)
 for(let i=0;i<5;i++){
  const u=inicio+w*(i+.998)/5
  c(u,.55,reja,.176,2.254,.227,cal)
  c(u,1.679,reja,.215,.079,.268,tapa)
 }
 // Andén detrás del césped. Conserva la franja pública entre las raíces.
 for(let i=0;i<30;i++){
  const x=-14.474+i*1.306,y=-.421+.066*sin((x+6)*.09)
  c(x,y-.172,12.448,1.298,.344,1.459,i%4?0xbdb9ae:0xb6b2a6)
  c(x,y-.204,14.194,1.308,.286,2.029,x< -10.06?0xa59f8e:0x83934e)
  if(d.detalle&&x> -9)
   for(let j=0;j<7;j++){
    const u=x+sin(x*.67+j*1.78)*.541,v=14.139+cos(j*1.68+x)*.797
    d.esfera(u,y-.054,v,.058,.021,.034,j%2?0xa29657:0x8c854e)
   }
 }
}
function jardin(d){
 const c=caja(d)
 for(const x of [-7.365,-3.315,3.461,8.517,15.536]){
  d.tronco(x,1.035,9.621,.044,.044,3.126,aceroOscuro)
  d.esfera(x,2.665,9.621,.162,.171,.162,0xfffae9)
 }
 for(const [x,z] of [[-6.848,14.114],[-4.217,14.365],[4.839,14.237],[7.732,14.131],[13.943,14.224],[17.432,14.291]]){
  d.esfera(x,-.253,z,.468,.351,.44,0x476337)
  for(let i=0;i<11;i++){
   const a=i*2.4
   d.mata(x+sin(a)*.302,-.401,z+cos(a)*.25,.462+.25*sin(i)*sin(i),a,i%2?0x536f35:0x709243)
  }
 }
 c(2.188,-.452,10.114,21.09,.332,2.421,0x778844)
 for(let j=0;j<41;j++){
  const x=-8.007+j*.513
  d.esfera(x,.165+.102*sin(x*3),10.471,.482,.612,.556,j%3?0x48662e:0x618138)
  if(d.detalle)d.mata(x,-.104,10.146,1.099+.479*cos(j),x,0x496534)
 }
 // Las bases toman la cota de cada alcorque, no la del bloque principal.
 d.orientar()
 for(const [x,z,h,palma] of [
  [-7.148,14.206,10.418],[-3.982,14.452,12.088],[.926,14.147,10.848,1],
  [2.307,14.186,9.894,1],[7.504,14.245,12.826],[14.146,14.362,10.844],
  [18.873,14.537,9.998],[22.261,14.446,10.055,1],
  [-7.806,9.042,6.482,1],[-5.723,9.031,6.024,1],[4.763,8.989,7.277,1],
  [6.735,9.313,6.116,1],[11.576,8.578,7.831],[21.926,6.156,7.506,1]
 ])d.arbol(...punto(x,z),h,palma?'palma':'copa')
}

function dibujar(d){
 bloquePrincipal(d)
 bloqueRetirado(d)
 frente(d)
 jardin(d)
}

const [x,z]=punto(-5.673,20.984),[u,v]=punto(-6.615,10.492)
export const rio85Acceso=[{
 id:'riomar-edificio-85',n:'Edificio Riomar',dir:'Carrera 59 #85-85 · Riomar',
 x,z,a:atan2(u-x,z-v),elevacion:-.154,radio:129,
 ocultar:[[X,Z],[B,D]],dibujar,
 // Solo se bloquea la línea de la tapia y del portón visible.
 huella:[punto(-15.141,reja-.122),punto(24.67,reja-.122),
         punto(24.67,reja+.122),punto(-15.141,reja+.122)].flat(),alto:2.21,
 pisosJuego:3,alturaJuego:H,
 alcance:'Muro, portón, antejardín y bajos en foto. Altura estimada y segundo bloque pendiente de confirmar',
 edificio:{x:X,z:Z,h:H,ancho:18.36,encuadre:.622,nombre:'Edificio Riomar'},
 fuente:'https://rematandobienes.com/remates-judiciales/apartamento-203-edificio-riomar-carrera-59-85-85-en-barranquilla-atlantico/'
}]
