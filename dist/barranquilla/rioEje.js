// Calle 94, de la carrera 51B al frente del patinódromo.
// La comparación de fotos y de placas está en norte/rioEje.md.
const {sin,cos,PI}=Math
const cal=0xf5f3ed,nieve=0xf8f8f6,marfil=0xe8e5da,pizarra=0x444249,
      plata=0xb9bfbe,grafito=0x323136,vidrio=0x3e5259,arena=0xcabeaf

function detalle(d){
 const c=(x,y,z,w,h,f,t,a=0)=>d.caja(x,y,z,w,h,f,a,t)
 function ventana(x,y,z,w,h,n,tono=vidrio,perfil=plata){
  c(x,y,z,w,h,.082,tono)
  if(!d.detalle)return
  for(let k=0;k<=n;k++)c(x+w*(k/n-.5),y,z+.058,.046,h,.049,perfil)
  for(const s of [-1,1])c(x,y+s*h/2,z+.06,w+.056,.051,.053,perfil)
 }
 function seto(x,y,z,w,t){
  const n=Math.ceil(w*(d.detalle?4:1.22))
  for(let i=0;i<n;i++){
   d.esfera(x+w*((i+.5)/n-.5),y+.047*cos(i*2.17),z+.039*sin(i*4.06),.74*w/n,.153+.056*sin(i),.285,i%3?t:0x73893f)
  }
 }
 function arboles(x,z,a,lista){
  d.orientar()
  for(const [u,v,h,tipo='palma'] of lista)d.arbol(x+cos(a)*u+sin(a)*v,z-sin(a)*u+cos(a)*v,h,tipo)
 }
 return {c,ventana,seto,arboles}
}

// Interior parcial. Cotas y disposición relativas dentro del contorno estimadas.
function recepcionMed(d,c,marca){
 const pardo=0x714632,negro=0x2a2525,dorado=0xbe9450,gris=0xa5a09a
 c(-.976,-.344,-.64,9.649,1.244,14.441,marfil)
 // Hueco de la escalera. El forjado se apoya en la caja de la izquierda.
 c(-2.356,3.115,-.64,6.889,.257,14.441,cal)
 c(3.751,3.115,-.64,.195,.257,14.441,cal)
 c(2.371,3.115,-5.878,2.565,.257,3.965,cal)
 c(2.371,3.115,3.162,2.565,.257,6.837,cal)
 for(const x of [-5.732,3.778])c(x,3.216,-.64,.139,5.961,14.441,0xf0f2ef)
 c(-.976,3.231,-7.792,9.649,5.986,.135,0xf0f2ef)
 c(-.976,4.629,6.515,9.649,3.093,.131,marfil)
 for(const [x,w] of [[-4.657,2.226],[1.294,5.075]])c(x,1.654,6.508,w,2.802,.157,marfil)
 c(-2.399,1.656,6.483,.018,2.684,.195,plata)
 d.cristalClaro(-2.955,1.502,7.638,1.053,2.209,.046,0x859fa4)
 c(-2.416,1.519,7.697,.029,2.279,.043,pizarra)
 c(-2.53,1.533,7.758,.032,.526,.066,plata)
 d.panel(-2.962,1.499,7.673,0,1.018,.156,'med-suites-94',marca)
 c(-1.253,1.61,.036,4.338,2.802,.149,gris)
 c(-4.906,1.55,-1.769,1.664,2.588,.18,0x957051)
 c(-4.875,1.495,-1.666,1.332,2.365,.075,vidrio)
 c(.894,1.65,1.741,.188,2.75,3.601,marfil)
 c(.171,1.65,5.062,.141,2.752,3.165,cal)
 c(.544,1.65,3.51,.831,2.752,.149,cal)
 // Frente blanco, curva de la esquina y sobre oscuro.
 c(-1.527,.826,1.876,2.485,1.069,.852,nieve)
 c(-1.532,.349,1.872,2.518,.127,.89,pizarra)
 c(-1.531,1.397,1.879,2.631,.079,.993,pardo)
 for(const [y,h,r,col] of [[.814,1.051,.422,nieve],[.351,.129,.44,pizarra],[1.397,.079,.495,pardo]])d.tronco(-2.781,y,1.876,r,r,h,col)
 c(-1.569,2.074,.132,1.814,.698,.052,negro)
 d.panel(-1.569,2.08,.169,0,1.454,.508,'med-grupo',g=>{
  g.textAlign='center';g.fillStyle='#eee7de';g.font='bold 106px sans-serif';g.fillText('Grupo MED',512,101,976)
 })
 for(const [y,l,h,t] of [[.982,1.321,.362,'MED'],[.647,1.566,.237,'SUITES 94']]){
  d.panel(-1.411,y,2.309,0,l,h,'mostrador-'+t,g=>{
   g.fillStyle='#b5a682';g.font='bold 109px sans-serif';g.textAlign='center';g.fillText(t,512,103,1016)
  })
 }
 c(-2.664,1.715,1.901,.469,.314,.054,negro,-.199)
 c(-2.653,1.568,1.954,.054,.284,.057,negro)
 c(-2.654,1.453,1.972,.286,.034,.237,negro)
 c(-3.396,1.62,.061,.262,2.716,.224,gris)
 d.tronco(-3.403,1.61,.059,.122,.122,2.733,gris)
 c(.008,1.951,5.1,.121,1.036,1.591,dorado)
 c(-.066,1.942,5.103,.046,.926,1.462,0xb9c5c0)
 d.cojin(-.408,.682,5.055,.419,.113,1.123,0xdecaba)
 d.cojin(-.117,.994,5.055,.115,.382,1.151,0xe7d4c2)
 for(const z of [3.976,6.127])c(-.419,.729,z,.793,.421,.156,0xe4d8c7)
 c(.311,1.214,.816,.773,1.847,.784,0x944924)
 c(.311,1.31,1.224,.686,1.436,.041,vidrio)
 d.redondo(-.294,.539,3.306,.081,.247,.087,0xf16420)
 if(d.detalle){
  for(const z of [1.669,4.887])d.tronco(-1.887,2.952,z,.113,.113,.054,0xffedc6)
  for(let j=0;j<4;j++){
   c(.311,.655+.296*j,1.253,.669,.027,.024,plata)
   for(let k=0;k<5;k++)d.tronco(.066+.118*k,.773+.296*j,1.278,.037,.032,.192,[0x8ea7a8,0xa34a28,0x5f8a56][(j+k)%3])
  }
  for(let j=0;j<4;j++)c(.326,.343+.054*j,1.222,.618,.031,.027,negro)
  d.cristalClaro(.311,1.308,1.328,.66,1.416,.021,0x9bb7c5)
  c(-.28,.811,3.306,.12,.055,.063,grafito)
  for(let j=0;j<4;j++)d.redondo(-.239,1.147,4.317+.462*j,.027,.036,.031,arena)
 }
 // Escalera y jardín de piedras visibles al otro lado del vestíbulo.
 c(2.458,.263,-3.16,2.532,.117,5.537,0xc6b7a2)
 c(3.613,1.588,-3.357,.131,2.637,5.288,0xa79982)
 c(2.259,1.498,-5.969,2.861,2.508,.127,0x3e663c)
 // Dos tramos de ocho contrahuellas con una meseta al fondo.
 for(let i=0;i<16;i++){
  const x=i<8?1.692:2.956,v=-.468-.327*Math.min(i,15-i),y=.365+.18525*i
  c(x,y,v,1.204,.19,.351,marfil)
  c(x,y+.064,v,1.216,.068,.353,cal)
  if(i%4===0||i===7||i===15)d.tronco(x+(i<8?.59:-.59),y+.527,v,.033,.033,.934,plata)
 }
 c(2.324,1.662,-3.392,2.473,.196,1.012,cal)
 for(const y of [.28,.58,.958]){
  d.viga(2.282,.365+y,-.468,2.282,1.662+y,-2.757,.026,plata)
  d.viga(2.366,1.847+y,-2.757,2.366,3.144+y,-.468,.026,plata)
 }

 c(2.371,3.707,-3.866,2.566,.993,.135,cal)
 c(1.725,3.711,-.346,1.34,.982,.123,cal)
 c(2.323,3.711,-2.124,.128,.982,3.578,cal)
 for(let i=0;i<8;i++){
  d.mata(2.446+.462*sin(i*4.48),.331,-1.258-i*.594,.715+.3*sin(i+1),i,i%3?0x408337:0x7a9838)
 }
 for(let j=0;j<4;j++)c(2.886,.429+j*.247,-5.448,.613-j*.07,.259,.694-j*.064,0x7d6951)
 if(d.detalle){
  for(let i=0;i<32;i++)d.esfera(2.468+sin(i*2.418)*.782,.338,-3.074+cos(.881*i)*2.45,.101,.099,.086,i%3?0xb9aa8e:cal)
 }
}

function cuartoMed(d,c){
 const nogal=0x70452b,tela=0xceb293
 c(-.976,6.098,-.64,9.649,.162,14.441,nogal)
 c(-1.369,4.719,-5.861,5.002,2.901,.149,0xaaa6a3)
 c(-3.798,4.702,-3.829,.162,2.912,4.196,cal)
 c(1.011,4.702,-3.829,.173,2.912,4.19,cal)
 c(-1.869,4.702,-1.831,4.011,2.912,.155,cal)
 c(.562,4.702,-1.831,.864,2.912,.119,nogal)
 c(.859,4.252,-1.899,.098,.167,.051,plata)
 c(-1.072,3.458,-4.596,1.724,.365,2.12,0x3f3530)
 d.cojin(-1.072,3.791,-4.596,.871,.177,1.068,nieve)
 c(-1.072,3.975,-3.977,1.748,.032,.49,0x258c9d)
 for(const s of [-1,1]){
  c(-1.072+s*.863,3.811,-3.98,.042,.339,.496,0x238799)
  d.cojin(-1.072+s*.405,4.037,-5.266,.385,.129,.244,cal)
  c(-1.072+s*1.124,3.989,-5.699,.622,1.463,.089,nogal)
  c(-1.072,4.386+s*.172,-5.677,1.719,.329,.137,tela)
 }
 c(-1.072,5.084,-5.686,1.073,.703,.116,nogal)
 c(-1.072,5.084,-5.616,.999,.637,.061,marfil)
 c(-3.452,4.609,-4.201,.548,2.684,2.568,0x733a21)
 d.tronco(.492,3.591,-4.933,.074,.074,.672,nogal)
 d.tronco(.492,3.952,-4.933,.386,.386,.065,nogal)
 d.cojin(.463,3.699,-5.493,.246,.081,.271,0x69938a)
 d.cojin(.463,3.993,-5.672,.264,.359,.072,0x7b9b92)
 for(const s of [-1,1]){
  c(.463+s*.194,3.482,-5.426,.05,.467,.051,nogal)
  c(.463+s*.232,3.849,-5.651,.045,1.106,.052,0xab8350)
 }
 if(!d.detalle)return
 for(let j=0;j<4;j++){
  const z=-5.113+.607*j
  c(-3.151,4.578,z,.076,2.534,.578,0x71351f)
  c(-3.071,4.546,z+.211,.038,.293,.023,plata)
  for(let k=0;k<9;k++)c(-3.09,4.734+k*.054,z,.043,.024,.438,0x492619)
 }
 for(let i=0;i<15;i++){
  const z=-5.758+i*.276
  c(-1.401,6.008,z,4.721,.024,.011,0x472619)
 }
 for(let j=0;j<12;j++){
  const u=-1.49+.076*j,y=5.063+.198*sin(3.85*j)
  d.viga(-1.044,4.835,-5.56,u,y,-5.56,.006,nogal)
  d.redondo(u,y,-5.546,.032,.054,.015,j%3?0xa48152:0xa44225)
 }
}

// Patio detrás del cuerpo de la calle 94. El eje +Z vuelve a la entrada.
// Se deja libre la esquina hacia la planta retranqueada de la izquierda.
function patioMed(d,c){
 const piso=.219,teja=0xbd5e3a,muro=0xe9e2e1,poste=0x8c898f
 // El damero tiene color por cara y recibe la sombra del kiosco.
 c(.386,-.188,-15.812,14.759,.806,15.548,0xcd8555)
 d.superficie(.386,piso,-15.812,'Med 94 · damero',T=>{
  const geometria=new T.PlaneGeometry(14.759,15.548,38,40).rotateX(-PI/2).toNonIndexed()
  const rgb=[],tono=new T.Color()
  for(let j=0;j<40;j++)for(let i=0;i<38;i++){
   tono.set((i+j)%2?0xc1623c:0xf6c785).multiplyScalar(.988+.04*cos(201*j+56*i))
   for(let n=0;n<6;n++)rgb.push(tono.r,tono.g,tono.b)
  }
  geometria.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  return {geometria,coloresPropios:true}
 })
 for(const s of [-1,1]){
  const x=.386+7.308*s
  c(x,1.436,-15.786,.158,4.119,15.582,muro)
  c(x,3.542,-15.786,.205,.121,15.61,marfil)
  for(const z of [-9.223,-13.651,-18.409,-23.427]){
   c(x-s*.109,1.879,z,.252,3.427,.331,poste)
   c(x-s*.25,3.242,z,.126,.178,.269,grafito)
  }
 }
 c(.386,1.421,-23.529,14.71,4.147,.157,muro)
 c(.386,3.538,-23.529,14.724,.105,.239,poste)
 for(const x of [-6.748,-1.975,2.75,7.478])c(x,1.88,-23.367,.319,3.417,.284,poste)
 // Entre el hotel y Bariloche queda una hilada de ladrillo sobre la tapia.
 c(7.732,3.896,-15.71,.145,.708,15.352,teja)
 if(d.detalle){
  for(let j=0;j<4;j++)c(7.654,3.643+.165*j,-15.677,.028,.014,15.27,arena)
  for(let j=0;j<7;j++)c(7.622,3.885,-8.453-2.412*j,.102,.713,.139,poste)
 }
 for(const [x,z] of [[7.057,-10.715],[7.057,-15.037],[7.057,-21.405],[-5.237,-22.963],[-.39,-22.963],[4.464,-22.963]]){
  c(x,piso+.174,z,.735,.351,.609,poste)
  d.mata(x,piso+.344,z,.859,x+z,0x657c2a)
 }
 if(d.detalle)for(const [x,z] of [[-1.958,-14.438],[1.129,-10.543]]){
  c(x,piso+.006,z,.345,.018,.342,poste)
  for(let j=0;j<5;j++)c(x+.058*(j-2),piso+.019,z,.029,.013,.286,grafito)
 }
 // Cuatro pilares, base redonda y cuatro faldones con la misma cumbrera.
 const X=3.581,Z=-18.683,angulo=.231,W=2.977,F=1.911
 const punto=(u,v)=>[X+cos(angulo)*u+sin(angulo)*v,Z+cos(angulo)*v-sin(angulo)*u]
 const liston=(u,y,v,w,h,f,tono)=>{
  const [x,z]=punto(u,v)
  c(x,y,z,w,h,f,tono,angulo)
 }
 d.tronco(X,.301,Z,3.055,3.055,.174,0x81705f)
 for(const s of [-1,1])for(const r of [-1,1]){
  liston(s*2.397,1.498,r*1.351,.167,2.298,.17,0x868078)
 }
 for(const s of [-1,1]){
  liston(s*(W-.308),2.614,0,.149,.176,2*F-.568,0x705849)
  liston(0,2.614,s*(F-.308),2*W-.568,.176,.149,0x705849)
 }
 liston(0,2.69,0,2*W-.616,.126,2*F-.617,marfil)
 d.superficie(X,2.721,Z,'Med 94 · cubierta de cuatro aguas',T=>{
  const s=[[-W,0,-F],[-W,0,F],[W,0,F],[W,0,-F]]
  const geom=new T.BufferGeometry(),p=[]
  for(let k=0;k<4;k++){
   p.push(...s[k],...s[(k+1)%4],0,.833,0)
   p.push(...s[(k+1)%4],...s[k],0,.833,0)
  }
  geom.setAttribute('position',new T.Float32BufferAttribute(p,3))
  geom.rotateY(angulo)
  geom.computeVertexNormals()
  return {geometria:geom}
 },teja)
 for(const s of [-1,1])for(const r of [-1,1]){
  const [x,z]=punto(s*W,r*F)
  d.viga(x,2.724,z,X,3.567,Z,.052,0x993f24)
 }
 if(d.detalle)for(let i=1;i<9;i++){
  const w=i*W/9,f=i*F/9,y=3.56-.833*i/9
  for(const s of [-1,1]){
   liston(s*w,y,0,.028,.025,2*f,0xbd5029)
   liston(0,y,s*f,2*w,.025,.028,0xbd5029)
  }
 }
 function mesa(u,v,y,n){
  const acero=0xb9b7ad
  d.tronco(u,y+.365,v,.052,.052,.727,acero)
  d.tronco(u,y+.748,v,.496,.495,.069,acero)
  for(let j=0;j<n;j++){
   const a=j*PI*2/n+.369,s=sin(a),m=cos(a)
   c(u+.65*s,y+.428,v+.65*m,.414,.073,.427,grafito,a)
   c(u+.856*s,y+.624,v+.856*m,.411,.419,.079,0x282b2a,a)
   if(d.detalle)for(const r of [-1,1]){
    d.viga(u+.672*s+.136*r*m,y+.426,v+.672*m-.136*r*s,
     u+.718*s+.179*r*m,y+.008,v+.718*m-.179*r*s,.022,acero)
    d.viga(u+.503*s+.165*r*m,y+.426,v+.503*m-.165*r*s,
     u+.464*s+.172*r*m,y+.008,v+.464*m-.172*r*s,.021,acero)
    c(u+.691*s+.193*r*m,y+.589,v+.691*m-.193*r*s,.026,.029,.332,acero,a)
   }
  }
 }
 mesa(...punto(-1.061,0),.39,4)
 mesa(...punto(1.111,0),.39,3)
 mesa(-4.523,-10.446,piso,2)
 mesa(-1.646,-9.745,piso,2)
 mesa(2.949,-10.285,piso,2)
 if(d.detalle){
  const [x,z]=punto(-1.061,0)
  // Desayuno bajo el quiosco. Pocillos, vasos de jugo y platos sobre acero.
  for(const s of [-1,1]){
   d.tronco(x+.213*s,1.184,z,.159,.159,.026,nieve)
   d.tronco(x+.157*s,1.246,z+.303,.046,.046,.141,0xf2a726)
   for(let j=0;j<6;j++)c(x+.226*s+.075*sin(j),1.218,z+.084*cos(j),.074,.044,.061,j%2?0xf1942a:0xdeb04c,.69*j)
   d.tronco(x+.157*s,1.187,z-.276,.105,.105,.024,nieve)
   d.tronco(x+.157*s,1.252,z-.276,.058,.061,.112,nieve)
   d.tronco(x+.157*s,1.311,z-.276,.052,.052,.006,0xb9855d)
   c(x+.226*s,1.247,z-.276,.045,.06,.019,nieve)
   c(x-.069,1.208+.021*s,z+.129,.133,.033,.134,0xd29a49,.19*s)
  }
  const [u,v]=punto(1.111,0)
  d.tronco(u,1.251,v,.082,.069,.155,nieve)
  d.mata(u,1.33,v,.353,8,0x668045)
 }
 // Pared posterior con dos accesos, cuatro rejas y faldón ligero.
 c(.074,1.605,-7.895,11.631,3.219,.125,0xc1bdbc)
 c(.074,4.539,-7.913,11.631,2.772,.133,cal)
 c(.05,5.989,-8.051,11.982,.152,.504,teja)
 c(4.838,5.056,-7.627,2.071,2.026,.59,cal)
 c(4.851,6.167,-7.514,1.324,.081,1.376,cal)
 c(4.722,6.136,-8.099,2.394,.392,.709,cal)
 d.tronco(4.851,6.479,-7.341,.417,.417,.542,grafito)
 for(const x of [-.297,4.931]){
  c(x,1.365,-7.994,1.285,2.339,.084,0x574338)
  c(x+.118,1.365,-8.06,.958,2.262,.077,0x2e2724)
  c(x-.519,1.365,-8.272,.066,2.267,.487,arena,-.231)
 }
 for(const [x,y,w,h] of [[-2.268,1.903,1.161,.976],[2.883,1.967,1.529,1.073],[.639,4.647,1.267,.972],[3.502,4.664,.799,1.082]]){
  c(x,y,-8.008,w,h,.086,vidrio)
  for(const r of [-1,1])c(x,y+r*h*.5,-8.067,w+.066,.071,.097,nieve)
  const n=Math.round(w/.177)
  for(let i=0;i<=n;i++)c(x+(i/n-.5)*w,y,-8.08,.047,h,.061,nieve)
 }
 c(-.696,4.404,-8.207,.863,.675,.417,marfil)
 d.redondo(-.726,4.4,-8.437,.226,.226,.039,0x908d83)
 c(.084,2.96,-8.593,11.919,.116,1.406,0xc6c7bd)
 c(.084,2.855,-9.262,11.949,.093,.089,teja)
 if(d.detalle)for(let j=0;j<61;j++){
  const x=-5.721+.194*j
  d.viga(x,2.937,-9.303,x,3.258,-7.891,.098,0xd2cfc1)
 }
}

function miradoresMed(){
 const a=-2.12405,X=-2699.5,Z=-1118.1
 const v=(vista,nombre,u,y,f,r,b,k,campo)=>{
  const dx=r-u,dz=k-f
  return {vista,nombre,origen:[X,Z],
   ojo:[X+cos(a)*u+sin(a)*f,y,Z-sin(a)*u+cos(a)*f],
   rumbo:Math.atan2(cos(a)*dx+sin(a)*dz,sin(a)*dx-cos(a)*dz),
   inclinacion:Math.atan2(y-b,Math.hypot(dx,dz)),campo}
 }
 return [
  v('patio','Patio y balcones de Bariloche',-4.892,1.979,-21.383,-4.892+sin(.832),2.005,-21.383+cos(.832),68.85),
  v('quiosco','Mesas y quiosco',-4.922,1.817,-9.846,3.581,1.189,-18.683,57),
  v('desayuno','Bajo la cubierta de teja',1.672,1.697,-17.973,2.548,1.197,-18.454,55),
  v('recepcion','Recepción y asientos',-2.286,1.764,5.274,-.874,1.478,1.411,58),
  v('jardin','Jardín bajo la escalera',2.962,1.49,.627,2.659,1.151,-3.916,63),
  v('cuarto','Habitación con mesa circular',.569,4.862,-2.049,-1.365,4.309,-5.458,55)
 ]
}

function med(d){
 d.orientar(-2699.5,-1118.1,-2.12405)
 const {c,ventana,seto,arboles}=detalle(d)
 const blanco=0xf0f2ef,granito=0x999e9e,negro=0x272529
 // La segunda planta escala sobre una terraza baja en el extremo derecho.
 recepcionMed(d,c,marca)
 cuartoMed(d,c)
 patioMed(d,c)
 c(4.795,1.647,-.394,2.031,4.932,14.738,cal)
 c(-.963,6.237,-.636,9.728,.102,14.56,nieve)
 c(1.992,5.231,6.788,3.699,2.006,.58,blanco)
 c(-4.463,5.067,6.901,2.514,2.324,.847,blanco)
 ventana(2.954,5.339,7.107,1.596,.575,2,grafito,pizarra)
 ventana(-4.475,5.348,7.366,2.292,.576,2,grafito,pizarra)
 // El vano de la puerta deja ver el interior desde la calle.
 c(-4.627,1.066,7.151,2.189,3.549,1.269,cal)
 c(-1.074,1.177,7.233,.333,3.525,1.321,cal)
 c(-2.306,2.801,7.53,2.641,.286,1.895,nieve)
 c(-2.322,.139,7.34,2.424,.281,1.581,marfil)
 for(const x of [-3.483,-1.278])c(x,1.543,7.714,.108,2.331,.119,grafito)
 c(-2.391,2.643,7.716,2.245,.093,.122,grafito)
 // El paño oscuro de la foto de Carnaval tiene después un cierre blanco.
 c(2.431,1.18,7.177,6.701,3.496,1.192,nieve)
 c(4.853,1.376,7.824,1.157,2.152,.132,marfil)
 c(2.438,2.878,7.847,6.764,.358,.291,pizarra)
 for(const x of [-.864,5.722])c(x,1.529,7.876,.234,2.831,.27,granito)
 if(d.detalle){
  for(let k=0;k<23;k++)c(4.849,.369+.091*k,7.897,1.132,.012,.014,0xc1c4c0)
  for(const y of [.738,1.286,1.832,2.389]){
   c(-.863,y,8.018,.227,.013,.015,0x757975)
   c(5.724,y,8.018,.227,.013,.015,0x757975)
  }
  for(const y of [4.465,5.035,5.705])c(1.981,y,7.086,3.667,.015,.018,0xb9bcba)
  for(const y of [4.465,5.035,5.705])c(-4.489,y,7.336,2.471,.015,.018,0xb9bcba)
 }
 // Tambor convexo sobre el acceso con una banda clara y otra de granito.
 function curva(y,h,r,t){
  const n=d.detalle?21:9
  for(let k=0;k<n;k++){
   const a=PI*((k+.5)/n-.5)
   c(-2.251+sin(a)*r,y,7.249+cos(a)*r,2*r*Math.tan(PI/(2*n))+.02,h,.137,t,a)
  }
 }
 c(-2.216,4.472,7.034,2.256,3.489,.961,blanco)
 curva(4.525,3.342,1.174,blanco)
 curva(3.087,.442,1.196,granito)
 curva(6.186,.126,1.216,nieve)
 d.tronco(-2.251,6.151,7.249,1.182,1.182,.156,marfil)
 c(-.491,4.493,7.478,1.416,3.416,1.819,granito)
 c(-1.133,4.53,7.455,.423,3.354,1.224,granito)
 if(d.detalle){
  for(let j=0;j<6;j++)for(let k=0;k<3;k++){
   c(-.956+k*.463,3.102+j*.549,8.404,.452,.533,.036,[0xb4b6b3,0xaeb1ac,0xa6a9a6][(k+2*j)%3])
  }
 }
 c(2.919,3.353,7.603,5.813,.675,1.301,negro)
 c(2.908,3.991,7.593,5.827,.606,1.319,cal)
 c(2.947,4.295,7.56,5.807,.077,1.484,nieve)
 function marca(g){
  g.fillStyle='#272529';g.fillRect(0,0,1024,128)
  g.fillStyle='#f8f7ee';g.textAlign='left';g.font='bold 104px sans-serif';g.fillText('MED',29,102,244)
  g.font='bold 105px serif';g.fillText('SUITES 94',302,103,694)
 }
 d.panel(2.884,3.352,8.269,0,5.214,.607,'med-suites-94',marca)
 d.panel(2.88,3.994,8.271,0,4.833,.54,'med-calle-94',g=>{
  g.fillStyle='#444347';g.font='bold 105px sans-serif';g.textAlign='center';g.fillText('Calle 94 # 51b-76',512,103,972)
 })
 // El muro vegetal forma un lateral perpendicular al letrero de la fachada.
 c(-5.856,1.193,11.191,.279,3.526,6.651,0x34552f)
 c(-5.806,2.728,11.211,.407,.722,6.721,negro)
 c(-5.767,.267,11.149,.361,.459,6.724,arena)
 d.panel(-5.583,2.748,11.277,PI/2,5.829,.654,'med-suites-94',marca)
 if(d.detalle){
  for(let j=0;j<8;j++)for(let k=0;k<27;k++){
   const z=8.106+.235*k
   d.esfera(-5.667+.023*sin(k+2*j),.591+j*.237,z,.104,.172,.198,
    [0x537f31,0x62923d,0x3d672c,0x78943f][(j*7+k*23+Math.floor(sin(3.6*j+1.93*k)*2)+8)%4])
  }
  d.adoquin(.139,12.643,11.148,8.475,0x909da3)
  for(let j=0;j<5;j++)d.adoquin(-5.306+j*2.704,12.633,.078,8.331,0xe2c774)
  d.adoquin(2.361,8.097,6.727,.673,0x5b5450)
  d.adoquin(-2.428,8.378,2.622,.544,arena)
 }
 seto(5.288,.525,9.102,1.159,0x689241)
 arboles(-2699.5,-1118.1,-2.12405,[[-6.802,15.333,8.519,'arbol'],[5.005,9.161,2.166]])
}

function patinodromo(d){
 d.orientar(-2371.3,-1552.2,-2.297876)
 const {c,ventana,seto,arboles}=detalle(d)
 const blanco=0xf0efea,bronce=0x897d67,madera=0x705249
 // Una sola huella recoge dos frentes. Se reserva el más ancho al 55-40.
 c(-3.472,2.75,-.786,9.427,7.38,10.742,blanco)
 c(-3.459,6.432,-.791,9.562,.108,10.881,nieve)
 c(-4.941,1.191,5.056,6.383,3.548,.948,cal)
 c(-.273,1.204,4.927,2.994,3.506,.716,cal)
 c(-4.944,1.417,5.576,5.881,2.475,.124,nieve)
 c(-4.94,.981,5.655,5.779,1.561,.054,madera)
 c(-1.14,1.493,5.358,1.048,2.511,.171,0x4d3330)
 ventana(.301,1.594,5.338,1.548,2.193,3)
 if(d.detalle){
  for(let k=0;k<6;k++){
   const x=-7.346+k*.958
   c(x,2.174,5.664,.872,.512,.053,0xd8d7d1)
   c(x,2.174,5.698,.774,.433,.043,nieve)
   c(x,.978,5.696,.904,1.389,.037,k%2?0x72544a:0x795a4f)
  }
  for(let k=0;k<16;k++)c(-4.938,.278+k*.093,5.722,5.749,.014,.021,0x5c4338)
  c(-1.407,1.548,5.461,.039,.582,.052,plata)
  for(const y of [1.333,2.183])c(.308,y,5.393,1.558,.049,.041,marfil)
 }
 // Placa centrada sobre la jamba derecha, baranda de cuatro travesaños.
 c(-4.754,2.955,5.417,6.784,.514,1.703,cal)
 c(-2.828,2.88,6.28,.564,.173,.021,cal)
 d.panel(-2.828,2.88,6.297,0,.535,.147,'placa-94-55-40',g=>{
  g.fillStyle='#3c3b36';g.font='bold 119px sans-serif';g.textAlign='center';g.fillText('55 40',512,104,936)
 })
 ventana(-4.431,4.33,4.666,3.825,2.316,3,vidrio)
 c(-7.52,4.411,4.624,1.211,2.524,.128,0x513d36)
 c(-8.046,4.64,5.01,.166,3.443,1.212,nieve)
 c(-4.34,3.122,5.906,5.083,.317,2.47,nieve)
 c(-4.345,6.008,5.953,5.159,.531,2.763,nieve)
 for(const x of [-6.788,-5.201,-3.606,-1.965])d.tronco(x,3.743,7.038,.034,.034,1.013,plata)
 for(const y of [3.421,3.664,3.91,4.203]){
  const r=y===4.203?.04:.017
  d.viga(-6.789,y,7.059,-1.914,y,7.059,r,plata)
  d.viga(-6.789,y,7.059,-6.789,y,4.659,r,plata)
 }
 // Módulo gris de placas cuadradas y paño estrecho con persianas de vidrio.
 c(-1.214,4.774,5.53,2.477,3.697,1.851,pizarra)
 c(.761,4.575,5.123,.908,3.225,1.131,cal)
 ventana(.757,4.638,5.734,.789,2.333,1)
 if(d.detalle){
  for(let j=0;j<6;j++)for(let k=0;k<4;k++){
   c(-2.141+k*.617,3.242+j*.612,6.472,.604,.599,.049,[0x55545c,0x51515b,0x575861][(k+2*j)%3])
  }
  for(let j=0;j<7;j++)c(.762,3.681+j*.319,5.818,.773,.043,.151,plata)
  c(-1.205,6.426,6.554,.302,.197,.136,grafito)
  c(-1.207,6.426,6.641,.251,.139,.056,0xdfdcc8)
  for(const x of [-5.948,-3.771])d.tronco(x,5.731,6.743,.083,.083,.035,marfil)
 }
 // Patio en damero y zócalo blanco de la jardinera del acceso a pie.
 for(let j=0;j<3;j++)for(let k=0;k<3;k++){
  const x=-6.941+k*2.034,z=7.228+j*2.482
  d.adoquin(x,z,1.901,2.346,0xb1aba1)
  d.adoquin(x+.999,z,.127,2.471,0xe2d7c6)
  d.adoquin(x,z+1.222,1.905,.116,0xe6dcc9)
 }
 d.adoquin(-1.046,10.019,1.492,8.639,arena)
 c(.542,.175,8.234,1.51,.715,4.068,nieve)
 c(.528,.536,8.233,1.39,.057,3.92,0x625048)
 seto(.457,.692,9.691,1.22,0x873c4c)
 seto(.449,.815,8.211,1.293,0x4e7035)
 // Reja corrediza color bronce, vano peatonal y paño fijo más estrecho.
 function reja(x,w,n){
  for(const y of [.273,2.197])c(x,y,14.297,w,.094,.094,bronce)
  for(let k=0;k<=n;k++){
   const u=x+w*(k/n-.5)
   c(u,1.239,14.289,k===0||k===n?.087:.044,2.014,.069,bronce)
   if(d.detalle)d.tronco(u,2.336,14.29,.037,.007,.197,bronce)
  }
 }
 reja(-4.936,6.196,21)
 reja(-1.079,1.284,5)
 reja(.469,1.603,6)
 c(-1.058,1.162,14.334,1.188,.108,.067,bronce)
 c(-4.931,2.381,14.308,6.347,.168,.139,bronce)
 c(-8.211,.605,10.042,.155,1.912,8.678,0x975347)
 // La vivienda contigua sólo aparece en el lateral de la vista general.
 // Los huecos no identificables quedan en sombra tras el antepecho calado.
 const vecino=0xe6e6d9
 c(4.963,2.553,-.354,7.349,6.646,11.151,vecino)
 c(4.977,4.519,5.261,7.236,1.834,.162,0x31383b)
 c(4.957,3.301,5.814,7.275,.649,1.369,cal)
 c(4.957,5.927,5.319,7.474,.145,2.46,0x728476)
 for(const x of [1.415,4.974,8.547])c(x,4.758,6.264,.196,2.227,.222,nieve)
 for(const x of [3.227,6.722]){
  ventana(x,4.596,5.393,2.82,1.606,3,0x43524c,cal)
  ventana(x,1.691,5.267,2.883,2.341,3,0x404740,cal)
 }
 c(5.026,.14,14.181,7.432,1.031,.243,marfil)
 c(5.021,1.742,14.174,7.396,.191,.289,cal)
 if(d.detalle){
  for(let j=0;j<3;j++){
   c(5.025,.856+j*.348,14.195,7.348,.074,.231,nieve)
   for(let k=0;k<14;k++)d.esfera(1.536+k*.531,.707+j*.348,14.198,.125,.183,.115,cal)
  }
  for(let j=0;j<28;j++)c(1.464+j*.26,6.029,5.329,.056,.074,2.442,0x596759)
 }
 arboles(-2371.3,-1552.2,-2.297876,[[-7.591,15.266,7.939],[.55,7.523,4.93],[1.562,15.972,5.561],[2.283,15.499,4.892]])
}

export const rioEje=[
 {id:'riomar-med-94',alturaJuego:6.24,pisosJuego:2,n:'Hotel Med Suites 94',dir:'Calle 94 #51B-76 · Altos de Riomar',
  x:-2717.729,z:-1129.358,a:2.12405,elevacion:-.134,radio:109,
  ocultar:[[-2699.5,-1118.1]],dibujar:med,perspectivas:miradoresMed(),
  alcance:'Entrada y placa 51B-76. Recepción, jardín, habitación, quiosco y patio según fotos, con distribución estimada.',
  edificio:{x:-2699.5,z:-1118.1,h:6.24,ancho:11.877,encuadre:.524,nombre:'Hotel Med Suites 94'},
  fuente:'https://hotelesmed.com.co/hote_med_suites_94'},
 {id:'riomar-casa-55-40',alturaJuego:6.44,pisosJuego:2,n:'Casa del patinódromo',dir:'Calle 94 #55-40 · Altos de Riomar',
  x:-2389.412,z:-1568.314,a:2.297876,elevacion:-.088,radio:111,
  ocultar:[[-2371.3,-1552.2]],dibujar:patinodromo,alcance:'Balcón, placa 55-40, reja, patio y parte del frente contiguo',
  edificio:{x:-2371.3,z:-1552.2,h:6.44,ancho:17.217,encuadre:.527,nombre:'Casa del patinódromo'},
  fuente:'https://co.inmuebles.eu.org/propiedad/1738038-casa-en-venta-en-riomar-barranquilla'}
]
