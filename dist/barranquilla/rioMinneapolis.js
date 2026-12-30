// Calle 91 #53-176 · ver rioEncantoPatio.md. La cara del bloque mira a
// la cancha, con el eje longitudinal hacia la calle 90B.
const {abs,sin,cos,atan2,PI}=Math
const X=-2229.9,Z=-1453.5,A=atan2(.8,.6)-PI*.5+.026
const arcilla=0xa15e49,sillar=0xc18762,hueso=0xf3ece1,piedra=0xc7a895,
 arena=0xe4be82,almendra=0xdfb97f,cal=0xe6dfd2,aluminio=0xb2aaa2,marco=0x584b43
const vidrio=[0x514542,0x3b4044,0x604e48,0x423d3b]
const H=12.48
function bloque(d){
 d.orientar(X,Z,A)
 const b=(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
 // Basamento y alas de ladrillo a la vista.
 b(0,(H-1.97)*.5,0,29.84,H+1.97,12.489,arcilla)
 b(0,.807,.029,29.922,4.904,12.643,piedra)
 b(0,H-.132,0,29.981,.277,12.572,sillar)
 b(0,H+.024,0,29.478,.071,12.164,0x948f84)
 // En la foto sobresale el casetón de color arena. La banda vertical
 // naranja está detrás, en el extremo opuesto de la cubierta.
 b(-.611,7.582,5.262,6.844,18.236,3.181,arena)
 b(-.613,16.746,5.245,6.979,.193,3.346,0xd3b07a)
 b(5.736,13.744,-3.618,8.874,2.708,3.432,0xcf8463)
 b(8.946,15.169,-3.599,3.626,5.489,3.558,0xc9815f)
 b(8.946,17.921,-3.614,3.857,.137,3.771,0xe5aa80)
 b(8.946,14.207,-1.755,1.567,3.431,.155,marco)
 for(const s of [-1,1])b(s*1.881+5.563,13.862,-1.88,.861,.953,.135,vidrio[1])
 for(let k=0;k<3;k++){
  const y=3.26+3.057*k
  // Ventanas pequeñas, de a dos y a alturas distintas de los balcones.
  for(const [u,w] of [[-12.114,.815],[-10.287,1.386],[7.326,1.448],[9.763,.819]]){
   b(u,y+2.239,6.281,w+.121,.601,.126,0xcc9172)
   b(u,y+2.237,6.356,w,.443,.084,vidrio[(k+1)%4])
   if(d.detalle)b(u,y+1.981,6.377,w+.149,.059,.137,cal)
  }
  b(.368,y+1.53,6.867,2.067,2.794,.078,marco)
  b(.368,y+1.851,6.941,1.872,1.689,.093,arcilla)
  b(.368,y+2.241,7.004,1.804,.804,.071,vidrio[k])
  b(.368,y+.055,6.914,2.086,.171,.273,almendra)
  // Dos grupos de antepechos amarillos, con paños centrales claros.
  for(const [u,w] of [[-6.274,3.672],[4.638,3.429]]){
   b(u,y+1.396,6.324,w-.122,2.556,.193,vidrio[(k+1+(u>0?2:0))%4])
   b(u,y+.052,6.865,w,.215,1.273,hueso)
   b(u,y+.548,7.417,w,.939,.189,arena)
   b(u,y+.644,7.529,w-.61,.641,.066,hueso)
   for(const t of [-1,1])b(u+t*(w*.5-.072),y+.588,6.958,.159,.974,.947,arena)
   if(d.detalle){
    for(const a of [-.58,.58])b(u+a,y+1.394,6.451,.041,2.511,.066,aluminio)
    b(u,y+1.117,7.456,w,.061,.057,marco)
    for(const t of [-1,0,1])b(u+t*(w*.5-.102),y+1.055,7.456,.044,.224,.053,marco)
   }
  }
  for(const s of [-1,1]){
   b(14.939*s,y+1.503,0,.125,3.031,10.515,almendra)
   for(const v of [-3.631,0,3.61]){
    b(s*15.037,y+1.526,v,.169,1.693,1.546,vidrio[k])
    if(d.detalle){
     b(s*15.143,y+1.528,v,.073,1.679,.058,aluminio)
     b(s*15.086,y+.644,v,.279,.112,1.63,hueso)
    }
   }
   for(let j=0;j<4;j++)b(s*(2.044+j*3.527),y+1.599,-6.29,1.908,1.566,.156,vidrio[(j+k)%4])
  }
 }
 // El acceso a la 91 y la cara opuesta se estiman, sin letreros.
 b(-14.992,1.285,.615,.283,3.016,4.21,marco)
 b(-15.176,1.346,.648,.147,2.784,4.038,0x415056)
 b(-15.588,2.935,.66,1.729,.224,5.126,cal)
 for(const t of [-1,1])b(-15.733,1.287,.648+t*2.36,.376,3.25,.343,arena)
 if(d.detalle){
  for(let i=-1;i<=1;i++)b(-15.269,1.318,.649+1.155*i,.052,2.827,.059,aluminio)
  for(const x of [-12.92,-1.07,11.471]){
   b(x,H+.456,.866,1.714,.874,1.158,0x9b9d9b)
   b(x,H+.489,1.481,1.478,.694,.116,0x5f6867)
   for(let j=0;j<6;j++)b(x,H+.198+j*.11,1.561,1.472,.034,.062,0xabb0aa)
  }
 }
 d.orientar()
}
const [x,z]=[-2251.887,-1470.356]
export const rioMinneapolis=[{
 id:'riomar-minneapolis',n:'Minneapolis',dir:'Calle 91 #53-176 · Altos de Riomar',
 x,z,a:atan2(X-x,z-Z),elevacion:-.243,radio:168,ocultar:[[X,Z]],
 alturaJuego:H,pisosJuego:4,edificio:{x:X,z:Z,h:H,ancho:12.49,encuadre:.512,nombre:'Minneapolis'},
 fuente:'https://yandex.com/maps/org/53378877085/',
 alcance:'Paños de ladrillo, remate ocre, ventanillas y balcones vistos desde El Encanto. Atribución por proyección y ubicación. Cuatro niveles estimados. El acceso de la calle 91 no aparece en la foto.',
 perspectivas:[{vista:'costado',nombre:'Balcones sobre la cancha',origen:[X,Z],
  ojo:[-2248.62,9.42,-1423.03],rumbo:atan2(X+2248.62,30.47),inclinacion:.044,campo:51}],
 dibujar:bloque
}]
