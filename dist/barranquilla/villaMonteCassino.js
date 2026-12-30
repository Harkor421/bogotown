// Monte Cassino en la esquina de la 99 con la 49D. El fragmento
// visible hacia la pista se detalla en norte/villaMonteCassino.md.
// Planta y alineación © colaboradores de OpenStreetMap.
const {cos,sin,PI,atan2}=Math
const X=-3463,Z=-1028.2,A=-2.044648,C=cos(A),S=sin(A)
const punto=(u,v)=>[X+u*C+v*S,Z-u*S+v*C]
const cal=0xe7dfc9,crema=0xe6d7b5,tostado=0xad8768,arenisca=0xc4a88b,
 cafe=0x775748,vidrio=0x435059,hierro=0x414042,marfil=0xebe6d9

function dibujar(d){
 d.orientar(X,Z,A)
 const c=(x,y,z,w,h,l,t)=>d.caja(x,y,z,w,h,l,0,t)
 // +Z a la calle 99. El costado de la 49D está a la izquierda.
 c(0,-.688,0,20.648,1.523,13.127,0x9e9585)
 c(0,8.031,-.765,20.627,15.929,11.58,cal)
 c(-5.794,7.846,5.782,9.035,15.648,1.521,crema)
 c(.001,7.85,5.81,2.539,15.652,1.577,cafe)
 c(7.483,7.846,5.783,5.661,15.647,1.519,arenisca)
 c(0,15.796,0,20.684,.408,13.196,marfil)
 c(-5.772,15.329,6.559,9.112,.721,.153,cafe)
 c(.021,15.128,6.614,2.62,1.036,.137,tostado)
 // En la fotografía se ven paños estrechos de sombra sobre fondo
 // crema. El ventanal del lado opuesto se interpreta como terraza.
 function ventana(x,y,z,a,w){
  d.planta('villa-cassino-ventana',x,y,z,a,w,b=>{
   b(0,0,.009,1,1.635,.084,hierro)
   b(0,0,.053,.956,1.54,.038,vidrio)
   b(0,-.861,.072,1.124,.132,.298,marfil)
   if(!d.detalle)return
   b(-.248,0,.102,.429,1.474,.049,0x627177)
   b(0,0,.128,.028,1.551,.055,0x9a9690)
   b(0,.333,.136,.977,.066,.059,0x9a9690)
   b(0,.89,.099,1.115,.175,.357,crema)
  })
 }
 for(let i=0;i<4;i++){
  const y=3.18+i*3.093
  for(const t of [-8.73,-6.37,-3.364])ventana(t,y+1.611,6.548,0,t===-3.364?1.792:1.495)
  ventana(-.039,y+1.68,6.601,0,1.246)
  ventana(6.457,y+1.618,6.552,0,1.68)
  c(2.959,y+.03,5.846,3.483,.258,1.667,marfil)
  c(2.959,y+1.27,5.058,3.308,2.456,.154,0x383b37)
  c(2.959,y+.501,6.54,3.47,.739,.156,arenisca)
  c(2.959,y+1.088,6.583,3.436,.065,.116,hierro)
  if(d.detalle){
   for(const t of [-1,1]){
    c(2.959+t*.771,y+1.341,5.161,1.49,2.07,.055,t>0?0x57615e:vidrio)
    c(2.959+t*1.651,y+.989,6.575,.073,.237,.079,hierro)
    c(2.959+t*1.631,y+1.501,6.516,.126,2.848,.18,tostado)
   }
   c(2.959,y+.886,6.526,3.412,.089,.221,marfil)
  }
  // Los costados y la parte oculta siguen la altura de la misma crujía.
  for(const lado of [-1,1])for(const v of [-4.08,.111,3.63])ventana(lado*10.318,y+1.595,v,lado*PI/2,1.592)
  for(const u of [-8,-4.18,-.04,4.16,7.91])ventana(u,y+1.593,-6.563,PI,1.64)
 }
 c(2.959,15.62,5.808,3.498,.361,1.814,cal)
 c(2.959,2.911,5.804,3.448,.406,1.58,cal)
 // Las copas ocultan la planta baja en la toma. No se asigna letrero.
 c(2.959,1.369,5.144,3.151,2.692,.17,vidrio)
 c(2.959,1.42,5.266,.052,2.693,.101,marfil)
 c(-6.269,1.299,6.567,5.713,2.577,.138,hierro)
 c(2.97,2.828,6.88,4.151,.206,1.342,marfil)
 c(2.963,-.637,7.17,3.614,1.35,1.262,0xc3b29b)
 c(2.963,-.78,8.062,3.868,1.324,.54,0xb49f8e)
 c(2.963,-.949,8.616,4.034,1.322,.58,0xb49f8e)
 c(2.963,-1.128,9.161,4.211,1.329,.55,0xb49f8e)
 c(2.963,-1.302,9.687,4.348,1.325,.55,0xb49f8e)
 if(d.detalle){
  for(let j=0;j<17;j++)c(-6.269,.13+.143*j,6.668,5.682,.102,.046,cafe)
  for(const s of [-1,1]){
   c(2.959+s*.108,1.162,5.365,.048,.679,.066,marfil)
   d.viga(2.963+s*1.761,.904,7.432,2.963+s*1.981,.229,9.76,.041,hierro)
   for(const [u,y,v] of [[1.761,.904,7.432],[1.981,.229,9.76]])c(2.963+s*u,y-.439,v,.076,.908,.076,hierro)
  }
 }
 d.orientar()
}
const [x,z]=punto(-.67,10.984),[u,v]=punto(1.218,6.562)
const [x1,z1]=punto(-10.64,23.551),[u1,v1]=punto(-.948,6.54)
export const villaMonteCassino=[{
 id:'villa-monte-cassino',n:'Monte Cassino',dir:'Calle 99 #49C-14 · Villa Santos',
 x,z,a:atan2(u-x,z-v),elevacion:-.313,radio:135,alturaJuego:16,pisosJuego:5,
 edificio:{x:X,z:Z,h:16,ancho:20.69,encuadre:.546,nombre:'Monte Cassino'},
 fuente:'https://cdn2.infocasas.com.uy/repo/img/682de8e278eb4_infocdn__ysp6dwcbdxvwdnvupykh6xekmixgqth20jdamihnjpg.jpg',
 alcance:'Detalle probable en la vista de la pista. Colores, número de niveles, planta baja y costados estimados.',
 ocultar:[[X,Z]],dibujar,
 perspectivas:[{vista:'superiores',nombre:'Vanos y terrazas de los pisos altos',origen:[X,Z],
  ojo:[x1,12.171,z1],rumbo:atan2(u1-x1,z1-v1),inclinacion:.058,campo:52}]
}]
