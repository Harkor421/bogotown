// Esquina de la 94 y la carrera 51B, vista desde Altos de Riomar.
// La cara del rótulo da a +Z y el frente largo de Carulla a -X.
// Fotos, orientación y cotas estimadas en norte/rioCalle.md.
const {PI,sin,cos,atan2,ceil}=Math
const giro=1.01856324, X=-2778.3, Z=-1132.7, eje=-15.88
const hueso=0xeae6dd, losa=0xd2d0c9, claro=0xf4efe6, junta=0xb2aca1,
      acero=0x9b9d9b, plata=0xc6cbc9, fondo=0x202930, oscuro=0x233749,
      panel=0x384e62, cristal=0x6a8693, verde=0x80b035

function movich(d){
  d.orientar(X,Z,giro)
  const c=(u,y,v,w,h,l,t,a=0)=>d.caja(u,y,v,w,h,l,a,t)
  const lados=[-1,1], hotel=26.79
  function letras(x,y,z,a,w,h,n,color,letra='94px sans-serif'){
    d.panel(x,y,z,a,w,h,'b51-'+n,g=>{
      g.fillStyle=color;g.textAlign='center';g.textBaseline='middle';g.font=letra
      const s=956/g.measureText(n).width
      g.scale(s,1);g.fillText(n,512/s,68)
    })
  }
  // Los dos trazos del monograma están en relieve sobre el muro de la calle.
  function marca(x,y,z,a,s){
    if(!d.detalle)return
    const M=cos(a),N=sin(a)
    const U=u=>x+M*u*s,V=u=>z-N*u*s
    for(const k of lados){
      d.viga(U(k*1.09),y-.47*s,V(k*1.09),U(k*.78),y+1.14*s,V(k*.78),.102*s,fondo)
      d.viga(U(k*.78),y+1.14*s,V(k*.78),x,y-.327*s,z,.104*s,fondo)
      d.viga(U(k*.69),y+.421*s,V(k*.69),x,y-.984*s,z,.083*s,0x92723e)
    }
    letras(x,y-1.992*s,z,a,7.42*s,1.607*s,'MOVICH','#172228','500 99px sans-serif')
    letras(x,y-3.217*s,z,a,2.814*s,.836*s,'Buró 51','#1d2020','italic 700 99px serif')
  }
  // Enrejado exterior de lamas. La cara situada detrás se lee entre los
  // perfiles. Se mantienen los cuatro huecos corridos a media distancia.
  function lamas(x,z,a,w){
    const m=cos(a),n=sin(a)
    const franja=(y,r,l,h,f,t)=>c(x+n*r,y,z+m*r,l,h,f,t,a)
    const paso=3.63
    for(let i=0;i<4;i++){
      const y=8.71+i*paso
      franja(y+1.993,0,w,1.721,.117,i===3?oscuro:panel)
      franja(y+1.09,.121,w,.101,.333,plata)
      if(d.detalle){
        for(let j=0;j<11;j++){
          const metal=j%3===0?acero:plata
          franja(y+.147+j*.329,.438,w+.27,.069,.238,metal)
        }
      }else for(let j=0;j<3;j++)franja(y+1.292+.714*j,.35,w,.112,.284,acero)
    }
    if(!d.detalle)return
    const nCol=ceil(w/2.95)
    for(let j=0;j<=nCol;j++){
      const u=(j/nCol-.5)*(w-.086)
      c(x+m*u+n*.269,15.967,z-n*u+m*.269,.084,14.491,.207,acero,a)
    }
  }
  function jardin(x,y,z,w,l){
    c(x,y-.476,z,w,1.22,l,losa)
    c(x,y+.169,z,w-.105,.081,l-.141,0x654d39)
    const n=d.detalle?ceil(w/.713):1
    for(let j=0;j<n;j++){
      const u=x+w*((j+.5)/n-.5)
      d.esfera(u,y+.371+.076*sin(j),z,w*.65/n,.257,l*.46,j%2?0x4f6d30:0x658537)
      if(d.detalle&&j%2===0)d.esfera(u,y+.591,z+l*.23,.206,.111,.19,j%4?0xec9636:0xe4af3a)
    }
  }
  // Locales y vestíbulo de doble altura. El acceso queda bajo el voladizo.
  c(-15.71,3.504,-5.062,37.217,10.04,60.21,oscuro)
  c(19.178,3.157,-20.61,31.127,10.88,28.014,panel)
  c(-15.786,8.419,-.255,39.023,.567,70.61,hueso)
  c(19.329,8.423,-20.71,31.532,.533,29.684,hueso)
  for(const [u,v] of [[-34.58,33.599],[-34.58,18.46],[-34.58,1.266],[-34.58,-16.21],[-34.58,-33.53],[2.555,33.599],[2.555,18.476],[2.555,3.761],[34.1,-6.91]]){
    c(u,3.346,v,.981,9.938,.977,losa)
    if(d.detalle)c(u,7.897,v,1.131,.596,1.087,claro)
  }
  for(const y of [1.843,4.414,7.342]){
    c(-34.395,y,-5.083,.159,.108,60.232,plata)
    c(-15.665,y,25.082,37.254,.105,.156,plata)
    c(19.178,y,-6.566,31.126,.114,.146,plata)
  }
  c(-34.445,5.739,-15.859,.199,.426,36.883,verde)
  c(-34.469,6.622,-15.859,.243,1.229,36.748,0x443124)
  letras(-34.652,6.628,-15.849,-PI/2,7.036,1.971,'Carulla','#efffdf','italic 600 107px serif')
  if(d.detalle){
    for(let i=0;i<27;i++)c(-34.372,4.788,-34.732+i*2.27,.148,6.674,.076,0x53717e)
    for(let i=0;i<17;i++)c(-33.423+i*2.222,4.027,25.143,.082,8.231,.163,acero)
    for(const x of [-32.31,-25.344,.508]){
      c(x,4.81,25.433,3.585,.266,.795,acero)
      for(const j of [-1.563,0,1.563])c(x+j,2.119,25.424,.122,5.068,.237,plata)
      for(const j of lados)c(x+j*.166,1.454,25.574,.056,1.088,.091,0xd3b269)
    }
    for(const x of [-31.61,-26.91,-4.857,.262])for(const z of [28.13,32.665]){
      d.tronco(x,8.125,z,.253,.226,.058,0xffedc8)
    }
  }

  // Planta en L con una huella comercial independiente bajo las oficinas.
  c(-15.791,15.923,-.264,38.732,14.612,70.222,0xc4c3be)
  c(19.253,15.927,-20.497,31.515,14.603,29.687,losa)
  lamas(-35.17,-.226,-PI/2,70.36)
  lamas(-29.434,34.911,0,11.518)
  lamas(-2.312,34.911,0,11.872)
  lamas(3.618,14.798,PI/2,40.366)
  lamas(19.381,-5.615,0,31.032)
  lamas(-.103,-35.411,PI,70.028)
  lamas(35.056,-20.477,PI/2,29.655)
  c(-15.82,23.306,-.224,39.21,.306,70.811,claro)
  c(19.49,23.294,-20.409,31.674,.283,30.065,losa)
  marca(-35.832,21.315,27.79,-PI/2,.812)

  // Remate de piedra clara y junta vertical hundida, abierta hasta la azotea.
  c(eje,11.48,34.831,15.407,26.21,1.293,hueso)
  c(eje,33.737,34.663,15.398,18.419,.332,fondo)
  for(const lado of lados)c(eje+lado*4.178,33.788,35.186,7.064,18.427,1.115,hueso)
  if(d.detalle)for(let y=1.183;y<=42.5;y+=1.556){
    if(y<24.4)c(eje,y,35.489,15.339,.027,.027,junta)
    else for(const lado of lados)c(eje+lado*4.178,y,35.761,7.047,.024,.039,junta)
  }
  marca(eje,7.734,35.632,0,1)
  jardin(eje,.04,35.969,15.24,.778)
  jardin(-32.934,.691,35.445,4.113,1.134)
  d.arbol(-35.884,32.204,8.312,'palma')
  d.arbol(-37.021,28.809,7.275,'palma')

  // Cinco hileras del hotel. Los huecos se alternan sobre paños más oscuros.
  c(eje,25.126,.042,15.146,3.531,68.491,panel)
  c(eje,34.741,.047,15.493,16.301,68.513,claro)
  c(eje,43.035,.034,15.898,.423,69.029,losa)
  for(const lado of lados){
    for(let j=0;j<5;j++){
      const y=hotel+1.627+j*3.25
      for(let i=0;i<13;i++){
        const z=(i-6)*5.093+(j%2?1.233:-1.233)
        if(d.detalle){
          c(eje+lado*7.779,y,z,.106,3.147,2.083,j%2?0xc1beb7:0xd4d1ca)
          c(eje+lado*7.931,y+1.524,z,.398,.097,2.102,claro)
        }
        c(eje+lado*7.839,y+.091,z,.114,1.624,1.956,(i+j)%4?oscuro:cristal)
      }
    }
    c(eje+lado*7.849,26.446,.069,.361,.766,68.546,hueso)
    if(d.detalle)for(let j=0;j<25;j++)c(eje+lado*7.612,24.745,-32.92+j*2.724,.164,2.692,.097,plata)
  }
  c(eje,43.792,-3.421,5.128,1.327,12.613,acero)
  if(d.detalle)for(let i=0;i<6;i++)c(eje,44.491,-8.578+2.063*i,4.54,.131,1.624,fondo)
  // Terraza sobre la carrera 51B, borde de vidrio y piscina longitudinal.
  c(-35.124,24.129,-.169,.129,1.378,69.917,cristal)
  c(-35.121,24.846,-.169,.154,.066,69.939,plata)
  for(const lado of lados)c(-29.388,24.137,lado*34.914,11.443,1.365,.135,cristal)
  c(-31.164,23.593,16.327,5.373,.284,29.382,claro)
  c(-31.164,23.744,16.327,5.105,.055,29.107,0x258da5)
  if(d.detalle){
    for(let i=0;i<5;i++){
      const z=3.647+i*5.932
      d.tronco(-26.148,24.591,z,.049,.042,2.348,acero)
      d.tronco(-26.148,25.911,z,1.682,.277,.39,hueso)
      d.tronco(-26.148,23.915,z,.613,.595,.108,claro)
      d.tronco(-26.148,23.646,z,.111,.105,.492,fondo)
    }
    for(let i=0;i<10;i++){
      const z=-1.549-i*2.343
      c(-30.792,23.754,z,2.269,.297,.968,claro)
      c(-29.896,24.061,z,.472,.395,.946,hueso)
    }
    for(let i=0;i<24;i++)c(-35.128,24.146,-34.633+i*2.978,.175,1.443,.09,plata)
    jardin(-33.627,23.683,-28.803,1.833,7.64)
  }
  d.orientar()
}
const x=-2748.727,z=-1066.319
export const rioCalle=[{
  id:'riomar-buro-51',n:'Movich Buró 51',dir:'Calle 94 #51B-57 · Altos del Limón',
  fuente:'https://pcmejia.com.co/wp-content/uploads/2019/04/Hotel-Movich.jpg',
  ocultar:[[X,Z],[-2804.9,-1115.2]],radio:208,dibujar:movich,
  x,z,a:atan2(X+cos(giro)*eje+sin(giro)*35.63-x,z-Z+sin(giro)*eje-cos(giro)*35.63),elevacion:-.171
}]

// El lote en L rodea el de Carulla. En el horizonte se separan zócalo,
// ala oriental y torre retranqueada para no extruir toda la manzana.
export function perfilBuro51(){
 function volumen(u,v,w,d,h,tonoNorte){
  return {x:X+cos(giro)*u+sin(giro)*v,z:Z-sin(giro)*u+cos(giro)*v,
   w,d,h,a:giro,tonoNorte,tipo:'torre',semilla:405045357,ficha:{color:tonoNorte},pisos:Math.round(h/3.12)}
 }
 return [volumen(-15.82,-.224,39.21,70.811,23.459,0xc4c3be),
  volumen(19.49,-20.409,31.674,30.065,23.436,losa),
  volumen(eje,.034,15.898,69.029,43.247,hueso)]
}
