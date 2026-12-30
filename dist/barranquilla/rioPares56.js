// Carrera 56 entre The Grove II y la calle 94. Los nombres y accesos
// compartidos siguen abiertos. Véanse las comparaciones en rioPares56.md.
const {sin,cos,atan2,PI}=Math
const A=-.336,H=12.48,P=3.12
const cal=0xf1ede2,arena=0xdbc5a6,carbon=0x28292e,gris=0xa9a29a,
      bronce=0x654f3e,tabaco=0xa17456,acero=0xc2c6c3,teja=0xb27654
const sae='https://saesas.gov.co/index.php/transparencia-y-acceso-a-la-informacion-publica/5-tramites-y-servicios/arriendos/arrendamientos/apartamento-040-216526'
const parque='https://www.doomos.com.co/propiedad/venta-apartamento-en-riomar-barranquilla-88-m2'
const balcon='https://www.puntopropiedad.com/inmueble/848a-86a6-19a0ead-fcb970ae59cb-7abd'
// Cada planta conserva su par de entrantes. En el último bloque el
// vacío de fachada es 1,6 m más profundo y se desplaza a la izquierda.
// [centro, tono, izq., der., frente, izq. y der. del hueco, fondo del
// hueco, bordes del patio posterior, pared del patio, fondo de las alas]
const plantas=[
 [[-2483.5,-1663.4],0xe8dfc8,-8.57,8.57,13.65,-1.8,3.8,11.52,-2.22,1.16,-9.4,-13.64,-13.67],
 [[-2462.7,-1656.7],0xede1cd,-8.51,8.57,13.63,-1.75,3.8,11.52,-2.13,1.26,-9.44,-13.65,-13.68],
 [[-2444.2,-1649.8],0xe7d8ca,-8.58,8.48,13.74,-1.76,3.74,11.63,-2.22,1.16,-9.4,-13.57,-13.65],
 [[-2422.9,-1641.9],0xede4d6,-7.84,7.93,13.66,-2.87,1.96,9.91,-1.59,1.4,-8.44,-13.39,-13.65]
]
function vano(d,c,x,y,z,w,h,a,tono,marco){
 const f=(u,v,l,b,k,p,t)=>c(x+cos(a)*u+sin(a)*l,y+v,z-sin(a)*u+cos(a)*l,b,k,p,t,a)
 f(0,0,.027,w+.12,h+.106,.075,marco)
 f(0,0,.081,w,h,.042,tono)
 if(!d.detalle)return
 f(0,-h*.5-.077,.069,w+.212,.079,.224,cal)
 const n=w>2.17?3:2
 for(let j=1;j<n;j++)f(w*(j/n-.5),0,.116,.046,h,.051,marco)
 d.cristalClaro(x+.132*sin(a),y,z+.132*cos(a),w-.021,h-.015,.016,0x9eaba8,a)
}
// Red romboidal recortada al paño exacto. Solo se modela en dos
// ejemplos de la hilera, no se impone a todas las viviendas.
function red(d,x,y,z,w,h,p){
 if(!d.detalle)return
 for(const signo of [-1,1]){
  for(let s=p;s<w+h-.003;s+=p){
   const l=Math.max(0,s-h),r=Math.min(w,s)
   d.viga(x+signo*(l-.5*w),y+s-l,z,x+signo*(r-.5*w),y+s-r,z,.008,0xb5b6af)
  }
 }
}
// Una sola interpretación de la galería de vidrio en la oferta del
// #94-84. Se puede retirar sin modificar la planta o el resto de vanos.
function galeria(d,c,x,z){
 const y=P+.251,w=3.92,l=1.183
 c(x,y-.123,z+l*.5,w+.191,.242,l+.043,cal)
 c(x,y+2.691,z+l*.5,w+.165,.182,l+.027,cal)
 vano(d,c,x,y+1.284,z,w-.176,2.54,0,0x355455,acero)
 c(x-w*.5,y+1.306,z+.559,.192,2.612,1.123,0x958067)
 if(d.detalle){
  const tierras=[0x927c64,0xbea480,0xaa8d73,0x725f57,0x886f61]
  for(let f=0;f<22;f++)for(let j=0;j<3;j++){
   const i=j+f*3
   c(x-w*.5+.1,y+.059+.118*f,z+.19+j*.373,.025,.109,.359,tierras[(i+f*f)%5])
  }
  for(let i=0;i<4;i++)d.cristalClaro(x-w*.375+w*i*.25,y+.476,z+l,w*.25-.043,.838,.035,0x6eaa9c)
  d.cristalClaro(x+w*.5,y+.476,z+l*.5,l-.067,.838,.035,0x75a698,PI*.5)
  red(d,x,y,z+l+.039,w,2.59,.173)
 }else c(x,y+.487,z+l,w,.846,.058,0x709693)
 for(let j=0;j<=4;j++)c(x+w*(j/4-.5),y+.502,z+l,.047,1.004,.046,acero)
 for(const h of [.112,1.017]){
  d.viga(x-w*.5,y+h,z+l,x+w*.5,y+h,z+l,.028,acero)
  d.viga(x+w*.5,y+h,z+l,x+w*.5,y+h,z,.028,acero)
 }
 c(x-1.36,y+.13,z+.723,.736,.251,.391,teja)
 for(let i=0;i<4;i++)d.mata(x-1.645+i*.177,y+.241,z+.715,.494+.073*cos(i*4),i*1.74,i%2?0x697744:0x425932)
}
function construir(d,k){
 const [o,piel,L,R,F,a,b,f,m,n,r,U,V]=plantas[k]
 d.orientar(...o,A)
 const c=(x,y,z,w,h,l,t,g=0)=>d.caja(x,y,z,w,h,l,g,t)
 const marco=k<2?bronce:acero
 // Piezas sin solapamientos a lo largo de las dos hendiduras.
 for(const [l,t,u,v] of [[L,R,r,f],[L,a,f,F],[b,R,f,F],[L,m,U,r],[n,R,V,r]]){
  c((l+t)*.5,H*.5-.78,(u+v)*.5,t-l,H+1.56,v-u,piel)
  c((l+t)*.5,H+.076,(u+v)*.5,t-l,.153,v-u,0xc2b9ab)
  if(d.detalle)c((l+t)*.5,.004,(u+v)*.5,t-l+.039,1.42,v-u+.041,gris)
 }
 for(const [x,l,t] of [[L,U,F],[R,V,F]])c(x,H+.173,(l+t)*.5,.185,.361,t-l+.133,cal)
 for(const [l,t,z] of [[L,a,F],[b,R,F],[a,b,f],[L,m,U],[n,R,V],[m,n,r]]){
  c((t+l)*.5,H+.177,z,t-l+.147,.357,.182,cal)
 }
 for(const [x,l,t] of [[a,f,F],[b,f,F],[m,U,r],[n,V,r]])c(x,H+.177,(t+l)*.5,.154,.357,t-l,cal)
 const mitad=(a+b)*.5
 function cristal(i,j){return [0x32454c,0x525b5b,0x393c3e,0x635d55,0x37494e,0x434847][(j*7+i*11+k*5)%6]}
 for(let i=0;i<4;i++){
  const y=i*P+1.934
  for(let j=0;j<2;j++){
   const l=j?b:L,t=j?R:a
   if(k===3&&j===1&&i===1){
    galeria(d,c,(t+l)*.5,F)
   }else{
    const x=(l+t)*.5+[-.131,.188,-.247,.171][k]
    const w=j===1?[2.83,2.649,2.913,3.491][k]:[3.286,3.228,3.351,2.646][k]
    vano(d,c,x,y,F,w,1.416,0,cristal(i,j),marco)
    if(k===2&&i===3&&!j)red(d,x,y-.701,F+.155,w,1.401,.164)
    if(d.detalle&&i===0)for(let g=-6;g<=6;g++)c(x+g*w/13,y,F+.18,.02,1.569,.028,bronce)
   }
   vano(d,c,j?(n+R)*.5:(L+m)*.5,y,j?V:U,2.581,1.447,PI,cristal(i,5-j),marco)
  }
  if(i)vano(d,c,mitad,y-.904,f,1.829,1.989,0,cristal(i,2),marco)
  vano(d,c,(m+n)*.5,y+.058,r,1.345,1.017,PI,cristal(i,3),marco)
  for(const s of [-1,1]){
   const x=s<0?L:R,g=s*PI*.5
   for(let j=0;j<4;j++){
    const z=[-10.1,-4.68,1.388,10.468][j]
    const lamas=j===3&&k<2
    vano(d,c,x,y+(lamas ? .12 : 0),z,lamas?1.745:j===2?1.058:2.257,lamas?1.718:1.327,g,cristal(i,j+2),marco)
    if(!lamas)continue
    // En la foto de The Grove II se distingue el retorno claro y tres
    // listones marrones por debajo del paño de cristal oscuro.
    for(const e of [-1,1])c(x+s*.077,y-.269,z+e*1.079,.267,2.987,.249,cal)
    for(let q=0;q<3;q++){
     const h=y-1.424+.221*q
     c(x+s*.211,h,z,.137,.147,1.956,q===2?tabaco:0x966a4f)
     for(const e of [-1,1])c(x+s*.099,h,z+e*.928,.282,.147,.145,tabaco)
    }
   }
  }
 }
 // Acceso aproximado dentro del hueco de cada planta.
 vano(d,c,mitad,1.359,f,1.851,2.249,0,0x24383b,marco)
 c(mitad,2.746,(F+f)*.5+.177,b-a,.208,F-f+.344,k<2?arena:cal)
 for(const s of [-1,1]){
  c(mitad+s*1.179,1.415,f+.16,.273,2.426,.32,piel)
  c(mitad+s*1.179,1.503,f+.357,.116,.313,.08,bronce)
  c(mitad+s*1.179,1.508,f+.398,.084,.22,.035,cal)
 }
 c(mitad,.044,(F+f)*.5,b-a,.298,F-f,gris)
 c(mitad,-.207,F+.633,2.144,.571,1.269,0xc1b7a8)
 for(const s of [-1,1]){
  c(mitad+s*.08,1.327,f+.181,.042,.367,.043,acero)
  const x=s<0?(a+L)*.5:(b+R)*.5
  c(x,-.236,F+.454,3.282,.971,.854,k===1?arena:k===2?gris:0xb69e88)
  c(x,.249,F+.454,3.196,.056,.784,0x6d5e46)
  c(x,.216,F+.884,3.37,.079,.109,cal)
  for(let j=0;j<6;j++){
   const h=.354+.293*sin(j*4+s+k)**2
   d.mata(x-1.308+j*.522,.26,F+.412+.062*cos(j),h,j*2.41,j%2?0x536d3a:0x72884b)
  }
 }
 if(d.detalle){
  for(const [l,t] of [[L,a],[b,R]]){
   c((l+t)*.5,.723,F+.077,t-l,.081,.154,cal)
   for(let x=l+.573;x<t-.147;x+=.694)c(x,.347,F+.026,.012,.692,.014,0x887f73)
  }
  for(let j=0;j<2;j++)c(mitad-.321+j*.642,2.622,F-.289,.22,.048,.17,0xf8efc7)
  for(let j=0;j<4;j++)c(mitad,-.047,F+.144+j*.317,2.125,.265,.299,0xcfc7ba)
 }
 d.orientar()
}

function punto(o,u,v){return [o[0]+u*cos(A)+v*sin(A),o[1]-u*sin(A)+v*cos(A)]}
function pieza(k,id,n,num,fuente,alcance,cam,vistas){
 const [o,,l,r]=plantas[k]
 const [u,v,i,j,elevacion]=cam,[x,z]=punto(o,u,v),[X,Z]=punto(o,i,j)
 const perspectivas=vistas.map(([vista,nombre,m,h,p,s,t,inclinacion,campo])=>{
  const [a,b]=punto(o,m,p)
  return {vista,nombre,origen:o.slice(),ojo:[a,h,b],rumbo:atan2(s-m,p-t)-A,inclinacion,campo}
 })
 return {id,n,dir:'Carrera 56 · entorno del #94-'+num+' · Altos de Riomar',x,z,a:atan2(X-x,z-Z),
  elevacion,radio:138,ocultar:[o.slice()],alturaJuego:H,pisosJuego:4,alto:H+.356,
  edificio:{x:o[0],z:o[1],h:H,ancho:r-l,nombre:n,encuadre:.475},
  fuente,alcance,perspectivas,dibujar:d=>construir(d,k)}
}
export const rioPares56=[
 pieza(0,'riomar-56-retorno','Costado junto a The Grove II','124',sae,
  'La vista de la SAE sugiere un lateral crema con lamas bajo el vidrio. Atribución probable. Planta, cuatro pisos y agrupación por cotejo, frente y entrada estimados.',
  [-9.76,25.12,-6.01,13.6,-.304],[
   ['lamas','Costado hacia The Grove II',-13.467,8.513,15.81,-8.56,10.468,-.035,51],
   ['huecos','Dos entrantes de la planta',8.571,30.139,22.761,.345,.187,.711,59]
  ]),
 pieza(1,'riomar-56-pareja','Segundo bloque junto a The Grove II','124',parque,
  'Bloque de planta casi gemela y cuatro niveles. Solo se han visto fotos del sector. Acabados, ventanas y acceso aproximados y relación con la vecina por comprobar.',
  [4.261,25.188,.435,11.534,-.294],[
   ['hacia96','Las dos plantas hacia The Grove II',9.848,15.44,33.271,-8.218,12.089,.351,52]
  ]),
 pieza(2,'riomar-56-ventana','Ventanas frente al parque','84',parque,
  'Los perfiles de aluminio y la malla en rombo toman como referencia un aviso frente al parque. No se conoce el bloque de la foto. Distribución y acceso estimados.',
  [-2.159,25.34,-3.559,13.74,-.331],[
   ['malla','Perfil y malla de protección',-6.721,10.797,17.241,-5.399,13.74,-.103,47]
  ]),
 pieza(3,'riomar-56-galeria','Galería frente a Bosques del Norte','84',balcon,
  'El balcón sigue las fotos de una oferta con esa dirección. Su área difiere del registro y se desconoce el bloque. Forma de planta y cuatro niveles contrastados, demás caras y ubicación del balcón estimadas.',
  [8.916,24.61,3.51,13.627,-.297],[
   ['galeria','Galería de vidrio y lajas',8.877,5.391,18.266,4.88,14.14,.113,45],
   ['patio','El retranqueo hacia el parque',-7.021,24.158,20.425,-.824,9.71,.858,58]
  ])
]
