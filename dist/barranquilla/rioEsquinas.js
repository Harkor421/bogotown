// Tres edificios de cuatro pisos, Altos de Riomar. Se conservan las
// plantas de OpenStreetMap y las entradas independientes. Ver las series
// de garajes de Invías, p. 122, y las diferencias de placa en rioEsquinas.md.
const {PI,sin,cos,atan2,hypot}=Math
const H=12.48,paso=H/4,marfil=0xf2eadf,metal=0xa69f94,vidrio=0x435a64,
      gris=0x84796b,noche=0x364650,madera=0x654832,bronce=0x76604c
const punto=([x,z,a],u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)]
const garajes=[-1825,-1911.1,-.478572],entrante=[-2007.8,-1978.1,-.651322],
      patios=[-2216.7,-1920.7,-.43334]

function alzado(d,p,P,t){
 d.orientar(...p)
 d.superficie(0,-1.18,0,'Contorno de esquina',T=>{
  const forma=new T.Shape()
  P.forEach(([x,z],j)=>j?forma.lineTo(x,-z):forma.moveTo(x,-z))
  forma.closePath()
  const geometria=new T.ExtrudeGeometry(forma,{depth:H+1.18,bevelEnabled:false})
  geometria.rotateX(-PI/2)
  return {geometria}
 },t)
 function cara(i){
  const [x,z]=P[i],[u,v]=P[(i+1)%P.length],l=hypot(u-x,v-z),a=atan2(z-v,u-x)
  const c=(r,y,o,w,h,f,k,acabado)=>d.caja(x+r*cos(a)+o*sin(a),y,z-r*sin(a)+o*cos(a),w,h,f,a,k,acabado)
  function ventana(r,y,w,h,g=vidrio,k=marfil){
   c(r,y,.027,w+.127,h+.115,.11,k)
   c(r,y,.096,w,h,.054,g)
   if(!d.detalle)return
   const n=w>2.14?3:2
   for(let j=1;j<n;j++)c(r+(j/n-.5)*w,y,.135,.044,h,.029,k)
   c(r,y-h/2-.066,.126,w+.229,.087,.275,k)
  }
  function serie(n,w,h=1.437,y=1.714){
   for(let j=0;j<n;j++)for(let piso=0;piso<4;piso++)ventana((j+.5)*l/n,y+piso*paso,w,h,(piso+2*j)%3?vidrio:noche)
  }
  function puerta(r,y,w,n,dist){
   c(r,y+1.144,.083,w+.197,2.413,.211,madera)
   c(r,y+1.148,.227,w,2.254,.112,noche)
   c(r,y+1.149,.311,.069,2.306,.066,metal)
   c(r,y+2.453,dist*.5,w+.531,.157,dist+.138,marfil)
   if(d.detalle)for(const s of [-1,1])c(r+s*.114,y+1.131,.363,.039,.584,.058,metal)
   for(let j=0;j<n;j++){
    c(r,y-.626-.153*j,.237+.411*j,w+.412,1.246,.427,gris)
    if(d.detalle)c(r,y+.002-.153*j,.237+.411*j,w+.413,.024,.409,marfil)
   }
  }
  function banda(y,h,f,k){c(l/2,y,.027,l,.171*h,f,k)}
  return {l,c,ventana,serie,puerta,banda}
 }
 for(let i=0;i<P.length;i++)cara(i).banda(H-.086,1,.205,marfil)
 return cara
}

function dibujarGarajes(d){
 const cara=alzado(d,garajes,[[-12.75,3.01],[-6.17,3.09],[-6.18,5.24],[-2.25,5.22],
  [-2.34,8.31],[12.65,8.31],[12.8,-8.33],[-12.6,-8.44]],0xe7d8bf)
 // El volumen menor se retira 5,3 m respecto al frente más largo.
 // Hueco de semisótano en el entrante. No se excava la calle.
 const a=cara(4),g=cara(0)
 g.c(3.281,.481,.084,4.817,1.718,.191,bronce)
 g.c(3.281,.454,.213,4.633,1.613,.078,noche)
 if(d.detalle)for(let j=0;j<16;j++)g.c(1.068+j*.294,.468,.27,.076,1.594,.043,metal)
 g.c(3.281,1.379,.383,5.147,.161,.954,marfil)
 for(const [i,n,w] of [[5,4,2.176],[6,6,1.939],[7,3,2.113]])cara(i).serie(n,w)
 cara(2).serie(1,1.576,.998,2.201)
 for(let k=0;k<4;k++){
  const h=k*paso
  if(k){
   for(const i of [0,2,4,7])cara(i).banda(h+.012,1,.26,marfil)
   a.ventana(11.982,h+1.612,2.37,1.671,noche,bronce)
  }
  for(const r of [1.688,4.871])g.ventana(r,h+2.055,2.058,.921)
  for(const r of [2.697,7.589])a.ventana(r,h+1.773,3.446,1.654)
  cara(3).ventana(1.493,h+2.177,1.157,.659,noche,metal)
 }
 for(const r of [10.361,13.706])a.c(r,6.145,.096,.216,12.459,.359,0xb99b7e,'lavado')
 a.puerta(11.982,.46,2.04,4,1.216)
 d.orientar()
}

function dibujarEntrante(d){
 const cara=alzado(d,entrante,[[7.92,10.56],[8.14,-10.6],[-7.12,-10.66],[-7.13,-5.88],[-8.05,-5.94],
  [-8.03,-1.8],[-2.19,-1.72],[-2.19,.92],[-8.03,.84],[-8.13,4.18],[-7.41,4.14],[-7.42,10.56]],0xdcc4a8)
 // Entrada al fondo de la abertura de 2,64 m, hacia la 94.
 const eje=cara(6),lateral=cara(11)
 eje.puerta(1.323,.266,1.54,4,1.873)
 cara(0).serie(5,1.786)
 cara(1).serie(4,1.614)
 for(const i of [5,7])cara(i).serie(2,1.201,.842,2.093)
 for(let k=0;k<4;k++){
  const h=k*paso
  if(k)eje.ventana(1.321,h+1.678,1.473,1.872,noche,bronce)
  for(const [i,w] of [[2,2.811],[4,2.137],[8,1.572],[10,4.23]]){
   const a=cara(i)
   a.ventana(a.l/2,h+1.678,w,1.564,vidrio,bronce)
   a.c(a.l/2,h+2.6,.199,w+.456,.139,.51,marfil)
   if(k)a.banda(h-.085,1.195,.301,marfil)
  }
  for(const r of [2.204,6.086,9.253,13.107])lateral.ventana(r,h+1.709,r<4||r>11?2.478:1.524,1.522)
 }
 for(const u of [4.434,10.892])lateral.c(u,6.183,.119,.351,12.46,.444,0xbd9976,'lavado')
 d.adoquin(-6.13,-.396,4.937,1.957,0xb5a287)
 d.orientar()
}

function dibujarPatios(d){
 const cara=alzado(d,patios,[[-3.6,3.65],[-3.61,9.82],[2.12,9.82],[2.07,11.38],[9.45,11.38],
  [9.49,2.88],[9.65,-11.3],[-9.5,-11.47],[-9.68,3.6]],0xe1cfb1)
 const a=cara(1),frente=cara(3),patio=cara(8)
 for(const [i,n,w] of [[4,2,2.027],[5,3,1.757],[6,5,1.936],[7,4,1.409]])cara(i).serie(n,w)
 cara(0).serie(2,1.334,1.207,1.933)
 for(let k=0;k<4;k++){
  const h=k*paso
  for(const r of [1.572,4.536])patio.ventana(r,h+1.669,1.614,1.369)
  frente.ventana(3.691,h+1.648,4.432,1.621,vidrio,marfil)
  frente.c(3.691,h+.662,.134,5.023,.212,.339,0xb17e67,'lavado')
  if(k){
   a.ventana(2.872,h+1.982,2.452,.956,noche,bronce)
   for(const i of [0,1,2,3])cara(i).banda(h+.012,1,.359,marfil)
  }
 }
 a.puerta(2.872,.299,1.899,4,1.718)
 d.adoquin(-.734,13.916,2.313,4.958,0xb5aa96)
 d.orientar()
}

function sitio(id,n,dir,osm,p,ancho,dibujar,camara,vista,alcance){
 const [X,Z,A]=p,[u,v,i,j,elevacion=-.241]=camara,[x,z]=punto(p,u,v)
 const [nombre,r,y,s,k,l,inclinacion,campo]=vista,[a,b]=punto(p,r,s)
 return {id:'riomar-'+id,n,dir:dir+' · Altos de Riomar',x,z,a:atan2(i-u,v-j)-A,elevacion,radio:116,
  ocultar:[[X,Z]],dibujar,fuente:'https://www.openstreetmap.org/way/'+osm,alturaJuego:H,pisosJuego:4,alcance,
  edificio:{x:X,z:Z,h:H,ancho,nombre:n,encuadre:.492},
  perspectivas:[{vista:'planta',nombre,origen:[X,Z],ojo:[a,y,b],rumbo:atan2(k-r,s-l)-A,inclinacion,campo}]}
}

export const rioEsquinas=[
 sitio('semisotano-64c','Retiro de la 64C','Carrera 64C entre calles 91 y 91A',674166752,garajes,25.49,
  dibujarGarajes,[-15.796,12.36,-7.879,3.065,-0.2361],['Tres paños de la 64C',-18.288,27.621,24.795,.145,-.415,.566,61],
  'Probable #91-36 por la serie de garajes de Invías. Cuatro plantas, semisótano sugerido. Falta verificar fachada, reja y acceso.'),
 sitio('entrante-94','Entrante de la calle 94','Calle 94 entre las carreras 64B y 64C',674308885,entrante,21.22,
  dibujarEntrante,[-20.681,1.338,-2.203,-.387,-.257],['Pasaje y alas de la esquina',-24.213,27.135,18.826,-.617,.065,.58,61],
  'Posibles placas #64B-08 y #64B-18. Se conserva la abertura de 2,64 m sobre la 94. Falta foto de la fachada y la entrada.'),
 sitio('patios-59b','Frente escalonado de la 59B','Carrera 59B entre calles 94 y 96',674610338,patios,19.25,
  dibujarPatios,[-6.322,22.492,-.708,9.947,-.293],['Escalonamiento hacia la 59B',-23.813,24.388,23.556,-1,.043,.515,56],
  'Probable #94-92 por interpolación de las placas de ambos vecinos. Se conservan los retiros de la planta y los cuatro pisos. Alzado sin foto.')
]
