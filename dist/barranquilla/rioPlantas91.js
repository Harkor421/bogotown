// Calle 91 y carrera 59, Altos de Riomar. Plantas de OpenStreetMap.
// Los vanos y los colores siguen siendo aproximados. Ver rioPlantas91.md.
const {PI,sin,cos,atan2,hypot}=Math
const punto=([x,z,a],u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
const blanco=0xeee6d6,marfil=0xe7d6bd,gris=0x8d8c87,aire=0x50636c,
     vidrio=0x354c57,sombra=0x474445,aluminio=0xbbbbb6,caoba=0x805142
const curva=[-2075.5,-1670.4,0.859]
const curvaP=[[6.06,-0.47],[9.67,-0.42],[9.68,0.5],[12.15,0.61],[12.26,-4.77],
 [9.86,-4.8],[10,-11.53],[-11.2,-11.6],[-11.58,-0.71],[-12.29,-0.62],
 [-11.82,4.52],[-10.58,6.88],[-9.38,7.96],[-8.06,9.33],[-6.39,10.66],
 [-3.55,11.65],[-0.64,11.51],[2.01,10.29],[4.01,8.17],[4.46,6.85],
 [5.86,7.1],[7.33,6.35],[8.01,4.84],[7.7,3.26],[6.58,2.12],
 [6.16,2.08]]
const escuadra=[-2019.5,-1683.3,0.69]
const escuadraP=[[-16.86,14.61],[16.96,14.64],[16.89,-0.2],[2.39,-0.23],[2.29,-14.71],
 [-16.97,-14.78]]
const fondo=[-2105.7,-1681.7,0.916]
const fondoP=[[-6.46,5.21],[4.3,5.27],[4.22,3.19],[6.5,3.21],[6.56,-2.13],
 [4.2,-2.09],[4.23,-4.01],[-0.12,-3.94],[-0.08,-5.36],[-6.5,-5.35]]
const anexo=[-2097.5,-1673,0.871]
const anexoP=[[-3.99,5.97],[4.17,6.04],[4.07,-6.04],[-4.09,-6.1]]

// Un contorno por planta y marcos orientados por segmento. Las alas de la
// curva y los quiebres del costado permanecen dentro de su parcela.
function base(d,p,P,h,c){
 d.orientar(...p)
 d.superficie(0,-1.083,0,'Contorno de la calle 91',T=>{
  const forma=new T.Shape()
  P.forEach(([x,z],k)=>k?forma.lineTo(x,-z):forma.moveTo(x,-z))
  forma.closePath()
  const geometria=new T.ExtrudeGeometry(forma,{depth:h+1.083,bevelEnabled:false})
  geometria.rotateX(-PI/2)
  return {geometria}
 },c)
 const sentido=Math.sign(P.reduce((s,[x,z],i)=>s+x*P[(i+1)%P.length][1]-z*P[(i+1)%P.length][0],0))
 const b=(x,y,z,w,h,f,t,a=0)=>d.caja(x,y,z,w,h,f,a,t)
 function cara(i){
  const [x,z]=P[i],[u,v]=P[(i+1)%P.length],l=hypot(u-x,v-z),a=atan2(z-v,u-x)
  const muro=(r,y,o,w,h,f,t)=>b(x+r*cos(a)-sentido*o*sin(a),y,z-r*sin(a)-sentido*o*cos(a),w,h,f,t,a)
  function ventana(r,y,w,h,t=aire,c=aluminio){
   muro(r,y,.017,w+.116,h+.114,.068,c)
   muro(r,y,.057,w,h,.031,t)
   if(!d.detalle)return
   muro(r,y,.079,.042,h,.037,c)
   muro(r,y-h/2-.059,.046,w+.204,.085,.187,c)
  }
  function puerta(r,y,w,h){
   muro(r,y,.026,w+.12,h+.092,.073,sombra)
   muro(r,y,.074,w,h,.049,caoba)
   if(!d.detalle)return
   muro(r,y,.101,.038,h,.032,sombra)
   muro(r+.17,y-.1,.124,.032,.298,.045,aluminio)
  }
  function banda(y,h,f,c){muro(l/2,y,0,l+.023,h,f,c)}
  return {l,muro,ventana,puerta,banda}
 }
 for(let i=0;i<P.length;i++){
  const {banda}=cara(i)
  banda(h-.068,.151,.194,blanco)
  if(d.detalle)banda(-.221,1.254,.069,gris)
 }
 return {cara,b}
}

function dibujarCurva(d){
 const {cara,b}=base(d,curva,curvaP,6.24,marfil)
 for(let i=10;i<24;i++){
  const {l,banda,ventana}=cara(i)
  banda(3.176,.194,.258,blanco)
  if(l<1.555)continue
  for(const y of [1.736,4.769])ventana(l/2,y,l-.462,1.379,i>17?vidrio:aire,blanco)
 }
 for(let i=0;i<2;i++){
  const y=1.762+3.012*i
  for(const r of [3.224,8.112,13.047,17.65])cara(6).ventana(r,y,1.991,1.344)
  for(const r of [2.236,6.625])cara(7).ventana(r,y,1.623,1.362)
  cara(5).ventana(3.658,y,2.629,1.391,vidrio,blanco)
  cara(9).ventana(2.522,y,2.12,1.312)
 }
 cara(3).puerta(2.719,1.498,1.676,2.369)
 cara(3).ventana(2.719,4.73,2.124,1.455,vidrio,blanco)
 cara(3).muro(2.719,2.803,.728,2.678,.137,1.551,blanco)
 for(let k=0;k<4;k++)cara(3).muro(2.719,-.024-k*.158,.223+.356*k,2.483,.654,.388,gris)
 for(const z of [-4.106,-.251])b(12.182,3.05,z,.249,6.128,.253,blanco)
 for(const x of [13.773,14.931,16.097,17.261,18.421])d.mata(x,-.04-.029*x,1.717,.934,x*.747,0x54724a)
 d.orientar()
}

function dibujarEscuadra(d){
 const {cara}=base(d,escuadra,escuadraP,8,0xd6b298)
 for(const i of [0,1,2,3,4,5]){
  const {l,muro,ventana,puerta,banda}=cara(i)
  const n=[9,4,4,4,5,7][i]
  banda(3.81,.14,.229,marfil)
  for(let j=0;j<n;j++){
   const r=l*(j+.5)/n
   if(!i&&j===6){
    puerta(r,1.568,1.983,2.581)
    muro(r,3.006,.654,2.83,.142,1.403,blanco)
   }else ventana(r,1.914,1.816,1.639,j%2?aire:vidrio)
   ventana(r,5.668,1.932,1.814,aire,blanco)
  }
  if(i===0)for(const j of [2,5,7])muro(l*j/n,4.037,.054,.287,7.811,.255,marfil)
 }
 for(let k=0;k<5;k++)cara(0).muro(24.426,-.198-k*.146,.248+.329*k,2.693,.946,.343,gris)
 d.adoquin(7.586,18.924,2.728,5.091,0xac8e7b)
 d.orientar()
 for(const x of [-10.338,-5.084,1.293,13.491])d.arbol(...punto(escuadra,x,18.103),5.43+.81*cos(x),'arbol')
}

function dibujarFondo(d){
 const {cara}=base(d,fondo,fondoP,6.24,0xddc9b2)
 for(const i of [3,6,8,9])cara(i).banda(3.239,.141,.208,blanco)
 for(const y of [1.761,4.693]){
  for(const r of [2.137,8.333])cara(9).ventana(r,y,1.785,1.271,vidrio,blanco)
  cara(3).ventana(2.721,y,1.533,1.292)
  cara(6).ventana(2.173,y,1.609,1.314)
  cara(8).ventana(3.527,y,2.025,1.312)
 }
 cara(9).puerta(5.447,1.536,1.39,2.398)
 cara(9).ventana(5.447,4.708,1.435,1.316,aire,blanco)
 d.orientar()
}

function dibujarAnexo(d){
 const {cara}=base(d,anexo,anexoP,3.33,0xbebaac)
 for(const i of [1,3]){
  for(const r of [1.832,6.094,10.149])cara(i).ventana(r,2.209,2.112,.669,vidrio)
  for(const r of [3.962,8.17])cara(i).muro(r,1.531,.024,.187,3.256,.178,gris)
 }
 cara(0).ventana(4.154,2.157,2.002,.586)
 d.orientar()
}

function sitio(id,n,dir,osm,p,h,pisosJuego,ancho,dibujar,camara,vista,alcance){
 const [X,Z,A]=p,[u,v,i,j,elevacion]=camara,[x,z]=punto(p,u,v)
 const [nombre,r,y,s,k,l,inclinacion,campo]=vista,[a,b]=punto(p,r,s)
 return {id:'riomar-'+id,n,dir:dir+' · Altos de Riomar',x,z,a:atan2(i-u,v-j)-A,elevacion,radio:103,
  ocultar:[[X,Z]],dibujar,fuente:'https://www.openstreetmap.org/way/'+osm,alturaJuego:h,pisosJuego,alcance,
  edificio:{x:X,z:Z,h,ancho,nombre:n,encuadre:.462},
  perspectivas:[{vista:'planta',nombre,origen:[X,Z],ojo:[a,y,b],rumbo:atan2(k-r,s-l)-A,inclinacion,campo}]}
}
export const rioPlantas91=[
 sitio('curva-59','Doble curva de la 59','Carrera 59 entre las calles 91 y 94',674644021,curva,6.24,2,24.55,
  dibujarCurva,[22.653,14.007,6.013,3.279,-.079],
  ['Los dos arcos en planta',14.493,16.165,19.126,-.9,1.015,.549,65],
  'Dos niveles y dos tramos curvos cartografiados. Sin foto de la fachada. El acceso y los materiales son estimaciones.'),
 sitio('escuadra-91','Edificio en escuadra','Calle 91 frente al tramo de la carrera 59',674644022,escuadra,8,0,33.84,
  dibujarEscuadra,[9.127,25.763,4.184,14.59,-.154],
  ['Frente y ala posterior',22.016,19.17,22.916,-.382,-.416,.454,72],
  'Forma en L en planta. Ocho metros de referencia del juego. Se desconocen los pisos, el color y la placa exacta.'),
 sitio('fondo-58','Volumen escalonado','Costado interior de la carrera 58 cerca de la 91',674728106,fondo,6.24,2,13.08,
  dibujarFondo,[-9.061,-7.444,-6.462,-.768,-.143],
  ['Quiebres del costado',-9.128,12.429,-8.17,.093,-.274,.632,61],
  'Dos plantas del mapa con varios salientes. Sin foto de los huecos y sin identificación del predio.'),
 sitio('anexo-58','Anexo del giro de la 58','Costado interior de la carrera 58 junto al giro',674728107,anexo,3.33,0,12.16,
  dibujarAnexo,[-7.178,7.332,-4.061,1.468,-.021],
  ['El pasaje junto al anexo',-7.66,7.652,7.834,-.754,-.534,.455,71],
  'Rectángulo de unos ocho por doce metros. Altura del juego sin confirmar. Se desconocen el uso y la relación con la planta vecina.')
]
