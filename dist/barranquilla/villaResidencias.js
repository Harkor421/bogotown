// Carrera 47 y calle 101B, Villa Santos. Cada alzado se orienta con el
// borde de su propia planta. El eje local +Z mira hacia el andén.
import {alaPiso3,vistasPiso3} from './villaSalaBanus.js'
import {cota} from './terreno.js'
const {cos,sin,atan2}=Math
const marfil=0xf1eee4,piedra=0xcebda7,vidrio=0x4e6877,oscuro=0x263c48,
 aluminio=0xadb9b7,arcilla=0xbe7450,blanco=0xf3efe6,plomo=0x4a4944
function construir(d,x,z,a){
 d.orientar(x,z,a)
 const C=cos(a),S=sin(a)
 const piso=(u,v)=>cota(x+C*u+S*v,z-S*u+C*v)-cota(x,z)
 const b=(u,y,v,w,h,f,t=marfil)=>d.caja(u,y,v,w,h,f,0,t)
 function cristal(u,y,v,w,h,n,t=vidrio){
  b(u,y,v,w,h,.11,t)
  if(!d.detalle)return
  for(let j=1;j<n;j++)b(u+w*(j/n-.5),y,v+.067,.048,h,.046,aluminio)
  b(u,y-h*.5,v+.046,w+.07,.054,.14,aluminio)
 }
 function panel(u,y,v,w,n,t='#f7f3e7',tipo='500'){
  d.panel(u,y,v,0,w,w*.137,'vs3-'+n,g=>{
   g.textAlign='center';g.textBaseline='middle'
   g.font=tipo+' 106px system-ui';g.fillStyle=t;g.fillText(n,512,65,989)
  })
 }
 function jardin(u,v,w,y,color){
  b(u,y-.71,v,w,1.39,.73,0xab9d8e)
  b(u,y+.008,v,w+.06,.09,.8,0xddd1b9)
  b(u,y+.17,v,w-.09,.35,.67,0x4d6a30)
  if(!d.detalle)return
  for(let i=.15;i<w;i+=.29){
   const s=u+i-w*.5,h=y+.32+.095*cos(i*6.2)
   d.esfera(s,h,v,.24,.24,.37,i%1<.41?0x516b35:0x355427)
   if(i%1<.68)d.esfera(s,h+.135,v+.19,.096,.083,.124,color)
  }
 }
 function escalera(u,v,w,y,n,p=.35){
  const h=(y-piso(u,v+n*p))/n
  for(let j=0;j<n;j++){
   const t=y-h*j
   b(u,t-1,v+(j+.5)*p,w,2,p+.009,0xd2c1ab)
   if(d.detalle)b(u,t-.011,v+(j+1)*p,w,.026,.033,0xf3e4cf)
  }
 }
 function baranda(u,y,v,w,n,color){
  b(u,y+.52,v,w,.99,.068,color)
  if(!d.detalle)return
  b(u,y+1.05,v,w+.08,.055,.09,aluminio)
  for(let i=0;i<=n;i++)b(u+w*(i/n-.5),y+.54,v+.04,.047,1.04,.044,aluminio)
 }
 return {b,cristal,jardin,escalera,panel,baranda,piso}
}

// Las imágenes 6 y 8 muestran el paso de doble altura. La 9, el vacío
// vertical iluminado. La posición del vacío tras la puerta es estimada.
function patioBanus(d,b){
 const crema=0xe9dfc8,bisel=0xb99975,bronce=0x49372c,ceniza=0x645147
 // Vano continuo entre las dos alas, abierto al cielo.
 for(const s of [-1,1]){
  if(s>0)alaPiso3(d,b,piedra)
  else b(9.27*s,23.625,-.85,13.34,51.25,16.39,piedra)
  b(9.27*s,49.54,-.58,13.6,.58,16.99,0xe3d9c6)
 }
 b(0,23.625,-5.151,5.21,51.25,7.788,piedra)
 b(0,27.905,6.469,5.21,42.69,1.752,piedra)
 b(0,49.54,-5.176,5.2,.58,7.79,crema)
 b(0,49.54,6.727,5.2,.58,2.303,crema)
 b(0,50.38,-4.97,8.46,2.19,5.67,piedra)
 b(0,-.441,3.144,5.19,2.745,8.883,0xc6af90)
 for(const s of [-1,1]){
  b(2.523*s,25.22,2.137,.154,48.49,6.801,crema)
  b(2.478*s,3.72,6.484,.216,5.74,1.892,bronce)
  b(2.32*s,2.126,5.713,.182,2.34,.165,bronce)
 }
 // Pasarelas sucesivas al fondo de la foto 9. Mantener abierto el
 // centro permite ver las plantas superiores desde el interior.
 for(let i=0;i<15;i++){
  const h=3.5+i*3.05
  b(0,h+.125,-.165,4.91,.25,2.12,crema)
  b(0,h+.683,.862,4.907,.932,.115,0xd4c3a2)
  b(0,h+1.185,.862,4.907,.068,.154,bisel)
  if(!d.detalle)continue
  d.cieloRaso(0,h-.042,-.12,4.881,.076,1.994,crema)
  for(const s of [-1,1]){
   d.planta('banus-aplique',s*2.424,h+1.492,3.116,s<0?Math.PI/2:-Math.PI/2,1,c=>{
    c(0,0,0,.286,.192,.112,bronce)
    c(0,.097,.042,.254,.059,.18,0xfff0bd)
    c(0,-.097,.042,.254,.059,.18,0xffe1a2)
    c(-1.531,0,-.047,1.071,2.269,.156,ceniza)
    c(-1.531,0,.011,.936,2.142,.071,bronce)
   })
   b(2.412*s,h+1.47,4.95,.098,3.069,.377,bisel)
   b(2.381*s,h+1.47,5.037,.074,3.069,.06,0x473532)
  }
 }
 // Pórtico retranqueado. El vidrio permite ver las puertas del fondo.
 for(const s of [-1,1]){
  d.cristalClaro(s*1.094,2.26,6.69,2.124,2.619,.041,0x99b5af)
  for(const t of [.035,2.213])b(t*s,2.26,6.717,.067,2.673,.083,bronce)
  if(d.detalle){
   b(.187*s,2.117,6.794,.031,.739,.048,0xe6d5ae)
   for(const y of [1.79,2.438])b(.187*s,y,6.769,.042,.05,.101,bronce)
   d.bajoMarquesina(2.342*s,3.74,7.429,.302,5.65,1.82,0xa38363)
  }
 }
 b(0,3.648,6.719,4.512,.181,.284,bronce)
 d.cristalClaro(0,5.167,6.677,4.443,2.912,.053,0x809796)
 d.cieloRaso(0,6.45,7.264,4.937,.143,3.372,0xe1d3bc)
 b(0,3.491,-1.169,4.909,5.12,.129,0x6a5140)
 b(.235,2.194,-.99,1.481,2.511,.155,0xb28a62)
 b(0,6.61,10.33,6.49,.21,5.33,plomo)
 if(!d.detalle)return
 for(let i=-9;i<=9;i++)b(i*.323,6.44,10.1,.302,.18,5.02,i%3===0?0x674631:0x815639)
 for(const u of [-3.22,3.22])d.viga(u,6.65,12.91,u,8.09,9.14,.038,plomo)
 for(const y of [.979,3.526])b(0,y,6.715,4.487,.063,.063,bronce)
 for(let i=-3;i<4;i++)b(i*.67,.951,4.285,.011,.029,5.555,bisel)
 for(let j=0;j<11;j++)b(0,.95,1.116+j*.63,4.781,.029,.011,bisel)
}

function terrazaBanus(d,b){
 // Foto 11. Una esquina de vidrio con poste oscuro y dos jardineras
 // de baldosa decorada. Se interpreta una esquina libre hacia el barrio.
 const borde=0x333734,arena=0xe4d6bc
 const ceramica=(c,i)=>{
  c(0,0,0,1,.57,.124,arena)
  if(!d.detalle)return
  for(let j=0;j<3;j++)for(let k=0;k<5;k++){
   const t=j*5+k+i,x=-.398+.199*k,y=.185-j*.185
   c(x,y,.067,.19,.177,.018,[0xe6e1cf,0xa9babb,0xd6a87c,0xbbc5bd,0xf4e7d4][(t*7)%5])
   const tono=t%2?0x7b9794:0x9c7250
   c(x,y,.085,t%3?.034:.113,.109,.019,tono)
   c(x,y,.086,.121,.036,.021,tono)
  }
 }
 for(const lado of [0,1]){
  const a=lado?Math.PI/2:0,ex=-15.39,ez=-8.394
  function local(u,v){return lado?[ex+v,ez+u]:[ex+u,ez+v]}
  for(let j=0;j<6;j++){
   const [x,z]=local(.49+j*.971,0)
   d.cristalClaro(x,50.68,z,.963,1.694,.035,0x9ab2b4,a)
   const [p,q]=local(j*.971,0)
   if(j||!lado)b(p,50.7,q,j?.031:.115,1.737,j?.031:.115,borde)
   const [u,v]=local((lado?1.178:.491)+j*.975,.722)
   d.planta('banus-baldosa-'+(j%2),u,50.128,v,a,.975,c=>ceramica(c,j%2))
   if(!d.detalle)continue
   const [i,k]=local((lado?1.178:.491)+j*.975,.41)
   d.caja(i,50.101,k,.978,.491,.562,a,0x614b37)
   for(let n=0;n<3;n++){
    const [m,r]=local((lado?.884:.214)+j*.974+n*.289,.407+sin(j*3.31+n)*.114)
    d.mata(m,50.343,r,.409+.153*cos(n*8.38+j),n+j,n===1?0x9a9735:0x6d8733)
   }
  }
  const [u,v]=local(2.9,0)
  d.caja(u,51.556,v,5.873,.046,.056,a,borde)
  const [i,k]=local(lado?3.62:2.931,.716)
  d.caja(i,50.434,k,5.875,.063,.165,a,arena)
 }
}

// Dos recortes de la misma foto de la carrera 47. Ajustes independientes
// para no desplazar las huellas al compensar la perspectiva de la avenida.
function calle47(stilo){
 const [x,z,a,u,h,v,dir,inclinacion,campo,encuadre]=stilo
  ?[-3967.1,-1094.7,-.509,-9.643,1.655,43.634,.29996,-.21327,37.052,.302]
  :[-3999,-1110.5,-.499,5.576,1.67,54.876,.01682,-.64302,33.969,.393]
 return {vista:'balcones',nombre:stilo?'Balcones dobles hacia la 47':'Marcos del frente hacia la 47',
  origen:[x,z],ojo:[x+u*cos(a)+v*sin(a),h,z-u*sin(a)+v*cos(a)],
  rumbo:dir-a,inclinacion,campo,encuadre}
}

function vistasBanus(){
 const X=-3999,Z=-1110.5,A=-.499
 const punto=(u,v)=>[X+u*cos(A)+v*sin(A),Z-u*sin(A)+v*cos(A)]
 function toma(vista,nombre,u,y,v,m,n,inclinacion,campo){
  const [x,z]=punto(u,v),[dx,dz]=punto(m,n)
  return {vista,nombre,origen:[X,Z],ojo:[x,y,z],rumbo:atan2(dx-x,z-dz),inclinacion,campo}
 }
 return [
  toma('entrada','Acceso desde la carrera 47',-2.68,1.924,17.63,.124,6.719,-.254,57),
  toma('atrio','Patio de luz · distribución estimada',.89,2.579,5.267,-.296,.692,-1.114,74),
  toma('esquina','Terraza · orientación estimada',-12.192,51.314,-5.287,-15.5,-8.45,.2,67),
  calle47(false),...vistasPiso3(punto)
 ]
}

// La foto frontal registra las dos torres. El zócalo de dos alturas y los
// paños verticales dejan el paso central de Bio Banús bajo una pérgola.
function banus(d){
 const {b,cristal,escalera,jardin}=construir(d,-3999,-1110.5,-.499)
 const claro=0xe3d9c6,bronce=0x73523e
 patioBanus(d,b)
 terrazaBanus(d,b)
 b(0,27.91,7.63,14.55,42.66,.73,0xb8a995)
 for(const s of [-1,1]){
  // Los dos extremos de la torre no tienen el mismo material.
  const color=s===1?arcilla:piedra
  b(s*14.1,27.9,8.18,3.91,42.7,1.75,color)
  b(s*6.61,27.9,8.42,1.18,42.7,1.36,claro)
  b(s*11.81,27.9,8.12,.72,42.7,1.6,piedra)
  b(s*9.26,27.9,7.39,4.46,42.7,.2,0x927b65)
  // Un balcón estrecho en cada lado y un hueco cuadrado por planta
  // en el nervio central. Los perfiles siguen el ritmo de la foto de la 47.
  for(let i=0;i<14;i++){
   const y=6.55+i*3.05
   d.planta('banus-costado-'+s+'-'+(s>0&&!i?'sala':i%3),0,y,0,0,1,c=>{
    const paño=i%3===2?0x47586a:0x293647
    c(s*14.18,1.57,9.08,1.308,1.936,.134,paño)
    c(s*9.28,.084,8.29,4.39,.274,1.73,piedra)
    c(s*9.28,.39,8.998,4.35,.484,.218,0xbba485)
    c(s*9.28,1.183,9.026,4.422,.068,.095,bronce)
    c(s*9.28,1.36,7.547,3.691,2.449,.102,paño)
    c(s*4.757,1.586,8.056,2.331,1.711,.131,paño)
    c(s*6.635,1.65,9.103,.376,.374,.048,0x6f5b44)
    c(s*6.635,1.65,9.133,.246,.264,.031,0x463728)
    if(!d.detalle)return
    c(s*14.11,.024,9.063,3.82,.046,.051,0x957b64)
    c(s*14.18,1.57,9.152,.047,1.949,.058,aluminio)
    c(s*14.18,.582,9.154,1.43,.074,.174,aluminio)
    c(s*4.757,1.586,8.137,.048,1.718,.049,aluminio)
    c(s*4.757,.729,8.148,2.399,.074,.184,piedra)
    // Corredera y antepecho que dejan ver el hueco desde la calle.
    for(const h of [-1,1]){
     c(s*9.28+h*.602,1.361,7.623,.056,2.437,.068,aluminio)
     c(s*9.28+h*.705,.869,9.013,.032,.596,.045,oscuro)
    }
    if(i%3===1)c(s*9.61,1.342,7.634,1.742,2.372,.046,0x94775b)
    for(let j=0;j<(s>0&&!i?1:3);j++)c(s*(3.12+4.62*j),1.52,-9.066,3.1,1.71,.106,oscuro)
   })
   d.cristalClaro(s*9.28,y+.879,9.004,4.318,.56,.041,0x68838e)
  }
  if(d.detalle)for(let i=0;i<14;i++)for(let k=0;k<3;k++)
   b(s*15.95,8.12+i*3.05,3.3-k*5.02,.104,1.87,1.56,vidrio)
 }
 for(let i=0;i<14;i++){
  const y=6.55+i*3.05
  cristal(0,y+1.42,8.01,6.11,1.78,4,i%3===0?oscuro:vidrio)
 }
 // Un marco y un paño lleno por par. El paño acristalado queda
 // visible entre las dos vigas superiores y sobre el borde inferior.
 for(const i of [0,4,8,12]){
  const y=6.55+3.05*i
  for(const s of [-1,1])b(s*3.12,y+3.05,8.74,.53,6.47,1.62,marfil)
  for(const h of [0,6.1])b(0,y+h+.13,8.74,6.67,.52,1.62,marfil)
  b(0,y+3.132,8.531,5.764,.29,1.332,piedra)
  b(0,y+3.613,9.203,5.762,.981,.227,marfil)
  b(0,y+4.145,9.203,5.804,.082,.27,0xb6a688)
  if(d.detalle)b(0,y+4.836,9.117,.086,1.473,.121,aluminio)
 }
 for(const s of [-1,1]){
  b(s*9.59,5.13,8.09,12.74,2.88,1.72,arcilla)
  b(s*9.59,5.57,8.98,12.73,1.47,.13,0xc8ac8f)
  for(let j=0;j<4;j++){
   const u=s*(4.9+j*3.12)
   cristal(u,5.56,9.08,2.74,1.33,3)
   b(u,1.81,7.45,2.91,3.42,.17,oscuro)
   b(u+s*1.41,1.56,8.09,.29,4.29,1.21,claro)
  }
  b(s*2.86,3.25,8.22,.75,6.71,1.81,0xa4937f)
  jardin(s*9.09,11.31,11.91,.66,0xe54732)
 }
 escalera(0,8.18,5.16,.93,6,.61)
 b(0,.667,7.837,5.19,.531,.73,0xdfd6c1)
 b(11.06,50.72,5.49,8.41,.19,6.72,plomo)
 for(let i=0;i<=6;i++)b(6.98+1.36*i,50.11,8.74,.116,1.46,.118,plomo)
 d.arbol(-14.65,12.9,5.12,'arbol')
 d.arbol(14.12,12.9,6.11,'arbol')
}

function stilo(d){
 const {b,cristal,panel,jardin,escalera}=construir(d,-3967.1,-1094.7,-.509)
 b(0,8.75,-.79,15.42,21.5,22.54)
 b(0,1.11,11.22,15.43,5.54,1.85,0x985339)
 b(0,19.74,.11,15.832,.48,24.48)
 b(-1.47,20.36,-3.62,4.65,1.56,5.37,0xd9c09d)
 // Foto de Bio Banús, extremo derecho. Tres ejes de ventanas
 // y dos hojas de balcón separadas por un montante de altura completa.
 b(-4.633,11.68,11.24,6.335,15.65,1.65,marfil)
 b(5.686,11.68,11.24,4.412,15.65,1.65,0xe2dbcc)
 b(3.261,11.687,11.628,.846,15.63,1.991,0x665748)
 b(3.793,11.693,11.682,.249,15.631,1.923,blanco)
 b(-1.54,11.71,11.34,.32,15.73,1.95,blanco)
 b(.732,11.71,11.708,.202,15.73,1.261,blanco)
 for(let i=0;i<5;i++){
  const y=3.9+i*3.12
  for(const [u,w] of [[-6.049,1.564],[-2.997,1.366],[5.632,1.593]]){
   cristal(u,y+1.762,12.105,w,1.293,2,i===3?vidrio:oscuro)
   b(u,y+1.075,12.181,w+.179,.134,.292,blanco)
   if(u===-2.997)continue
   b(u,y+.567,12.101,w+.177,.857,.151,0xb79b7f)
   if(d.detalle){
    for(let k=0;k<3;k++)b(u,y+.303+k*.231,12.194,w+.173,.025,.048,0x947b65)
    b(u,y+2.587,12.226,w+.273,.091,.401,blanco)
   }
  }
  b(-4.633,y+.067,12.075,6.335,.093,.081,0xb9ad9d)
  b(.722,y,11.391,4.486,.311,1.98)
  for(const u of [-.38,1.825]){
   cristal(u,y+1.465,10.546,1.883,2.473,2,oscuro)
   d.cristalClaro(u,y+.662,12.231,1.956,.998,.051,0x438487)
   b(u,y+1.179,12.241,1.995,.067,.09,aluminio)
   if(d.detalle)b(u,y+.678,12.258,.045,1.005,.049,aluminio)
  }
  for(const s of [-1,1])for(let j=0;j<4;j++){
   b(s*7.716,y+1.74,6.87-j*4.88,.11,1.49,j%2?1.21:2.4,vidrio)
   if(d.detalle&&s===1)b((j-1.5)*3.72,y+1.74,-12.101,2.37,1.54,.12,oscuro)
  }
 }
 cristal(.62,1.79,12.19,4.46,3.11,5,oscuro)
 b(.62,3.61,13.3,6.33,.38,2.49,blanco)
 b(-4.42,1.89,12.22,4.01,2.09,.28,0x554737)
 panel(-4.42,2.17,12.384,3.93,'S T I L O   K 4 7')
 panel(-4.42,1.42,12.384,2,'102 - 58')
 escalera(.62,12.19,4.88,.52,5,.49)
 jardin(-4.88,13.83,4.97,.36,0xf2ce5d)
 jardin(5.6,13.83,3.88,.63,0xf2ce5d)
 d.arbol(4.29,14.99,4.53,'arbol')
}

// Bijao. Se conocen directamente el acceso, la cara inferior del primer
// balcón y la jardinera. Los niveles altos se estiman a partir del primero.
function bijao(d){
 const {b,cristal,panel,jardin,escalera,baranda}=construir(d,-3608.8,-1348.3,-2.046)
 b(0,10.2,-.84,14.4,24.4,16.14,blanco)
 b(0,22.61,0,14.67,.42,18.11,blanco)
 b(-1.4,23.4,-3.9,5.67,1.98,4.91,0xb7a999)
 b(-1.19,1.98,7.51,7.32,3.46,.58,0x4a706d)
 cristal(-1.29,1.97,7.84,6.97,3.37,4,0x355858)
 b(3.32,1.52,7.64,2.42,4.44,.95,0x988777)
 b(5.85,1.59,7.73,2.69,4.46,1.12,blanco)
 b(5.78,2.01,8.32,1.93,1.79,.1,plomo)
 for(let i=0;i<10;i++)b(5.78,1.22+.174*i,8.4,1.95,.061,.139,aluminio)
 panel(3.35,2.58,8.139,2.21,'B I J A O')
 panel(3.35,2.16,8.139,1.64,'50 - 50')
 escalera(-2.86,7.91,3.63,.59,6,.48)
 b(.64,.03,9.44,.86,1.81,3.05,0x988777)
 jardin(.49,10.62,2.95,.99,0xf6e9c4)
 jardin(3.71,10.35,3.13,.54,0xda387f)
 jardin(-5.96,9.71,1.91,.57,0xf2e5cc)
 if(d.detalle){
  for(let i=0;i<24;i++){
   const u=.48+1.04*cos(i*2.33),y=1.69+.28*sin(i*2.98),v=10.47+.48*sin(i*2.33)
   d.esfera(u,y,v,.39,.32,.39,i%3?0x42602c:0x738641)
   d.esfera(u,y+.24,v+.14,.123,.1,.125,0xfdf0db)
  }
  d.viga(-1.21,1.57,7.98,-1.21,.68,10.67,.042,aluminio)
  for(let j=0;j<3;j++)b(-1.21,1.09-j*.43,8+j*1.31,.055,.94,.054,aluminio)
 }
 for(let i=0;i<6;i++){
  const y=3.8+i*3.1
  for(const s of [-1,1]){
   b(s*3.55,y,8.24,7.24,.36,2.25,blanco)
   cristal(s*3.35,y+1.35,7.282,4.48,2.42,4,0x3c6668)
   baranda(s*3.53,y+.18,9.084,6.78,4,0x58787d)
   b(s*6.98,y+1.57,8.14,.45,3.16,2.04,blanco)
   for(let j=0;j<3;j++){
    b(s*7.218,y+1.55,3.98-j*4.63,.11,1.66,2.01,vidrio)
    if(d.detalle&&j<2)b(s*(1.66+j*3.28),y+1.55,-8.929,2.37,1.71,.11,vidrio)
   }
  }
 }
}

const foto47='https://cl.theinformationspot.com/c/barranquilla/edificio-de-apartamentos/bio-ban%C3%BAs'
function torre(id,n,dir,fuente,residenciaPropia,[u,v,angulo],[lado,distancia,elevacion],modelo,alcance){
 const x=u+cos(angulo)*lado+sin(angulo)*distancia,z=v-sin(angulo)*lado+cos(angulo)*distancia
 return {id:'villa-'+id,n,dir,fuente,residenciaPropia,x,z,elevacion,a:atan2(u-x,z-v),
  radio:115,ocultar:[[u,v]],alcance,dibujar(d){modelo(d);d.orientar()}}
}
export const villaResidencias=[
 {...torre('bio-banus','Bio Banús','Carrera 47 #102-80',foto47,1001167148,
  [-3999,-1110.5,-.499],[2,31,-.375],banus,'Acceso, patio de luz y terraza según la galería. Sala y cocina del piso 3 según fotos del anuncio. Posición provisional de los interiores.'),perspectivas:vistasBanus()},
 {...torre('stilo-k47','Stilo K47','Carrera 47 #102-58',foto47,1001167147,
  [-3967.1,-1094.7,-.509],[-4,29,-.269],stilo,'Balcones de la 47 con nervio central. Puerta y rótulo aproximados.'),perspectivas:[calle47(true)]},
 torre('bijao','Bijao','Calle 101B #50-50',
  'https://www.waze.com/es/live-map/directions/bijao-edificio-calle-101-b-50-50-barranquilla?to=place.w.186908782.1868891213.15897185',
  1002707834,[-3608.8,-1348.3,-2.046],[1,21,-.197],bijao,'Acceso y jardinera')
]
