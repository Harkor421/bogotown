// Carrera 57 #82-83. Planta © colaboradores de OpenStreetMap, ODbL.
// Fotografías y alcance de la reconstrucción en source/barranquilla/norte/rioLaurens.md.
const {sin,cos,atan2}=Math
const X=-1373.5,Z=-965.9,A=2.78
const ladrillo=0xba7153,claro=0xce8968,junta=0x995337,marfil=0xeae5d9,
 piedra=0xbdb9aa,acero=0xb5c1c3,gris=0x78858a,perfil=0x384044,azul=0x466575,
 sombra=0x2b3f47,arena=0xcebf9d,lima=0x719345,oliva=0x3c632f
const arranque=4.8,entre=3.03,niveles=21,techo=arranque+entre*niveles
const tonos=[0x527889,0x5f7e8d,0x436777,0x69919c,0x5b7480,0x446273]

function balcones(d,b,s,k,y){
 const x=s*4.681,alto=entre-.207
 // Los balcones quedan entre la pantalla central y las ventanas de esquina.
 // El muro de vidrio de la izquierda baja hasta el acceso y ocupa el primer vano.
 if(k||s>0){
  b(x,y+entre/2,8.494,5.298,alto,.152,perfil)
  b(x,y+entre/2,8.594,5.123,alto-.147,.061,tonos[(k*5+s+1)%6])
  d.perfiles(x,y+entre/2,8.65,5.159,alto,.071,5,false,acero)
  b(x,y+.12,9.63,5.367,.23,2.317,marfil)
  b(x,y+.212,10.733,5.359,.522,.219,k%2?ladrillo:claro)
  b(x,y+.826,10.73,5.284,.715,.063,0x476776)
  b(x,y+1.204,10.734,5.354,.052,.099,acero)
  d.perfiles(x,y+.827,10.777,5.192,.713,.029,5,false,gris)
  if(d.detalle){
   b(x,y+.478,10.743,5.32,.064,.226,junta)
   b(x,y+.047,10.82,5.31,.068,.089,marfil)
   if((k*7+s+2)%8===1){
    b(x+s*1.203,y+.452,9.218,1.424,.483,.453,arena)
    d.esfera(x+s*1.231,y+.843,9.227,.807,.282,.304,oliva)
   }
  }
 }
 // El paño lateral de ladrillo gira en la esquina. Los dos costados de
 // cada ventanal tienen tres hojas apiladas, como en la foto de Templados.
 const u=s*10.137,v=y+1.678,t=tonos[(k*7+3+s)%6]
 b(u,v,10.612,5.271,1.623,.113,acero)
 b(u,v,10.68,5.171,1.508,.073,t)
 b(s*12.738,v,10.189,.154,1.611,.949,acero)
 b(s*12.832,v,10.192,.067,1.477,.835,t)
 if(d.detalle){
  for(const j of [-1,1]){
   b(u+j*1.997,v,10.722,.051,1.502,.054,acero)
   d.perfiles(u+j*2.307,v,10.731,.568,1.48,.047,3,true,acero)
  }
  b(u,v,10.727,.058,1.507,.061,acero)
  b(u,v+.891,10.586,5.341,.127,.296,junta)
  if((k+s+1)%5===0){
   b(u-.991,v+.114,10.722,1.938,1.254,.021,0xa6afb0)
   d.perfiles(u-.991,v+.111,10.741,1.945,1.249,.03,8,true,0xd3d8d6)
  }
 }
}

function torre(d,b){
 // Flancos y núcleo de los ascensores. El retranqueo de los dos salones
 // permite que la losa y el antepecho proyecten sombra sobre las correderas.
 const alto=techo-arranque,y=arranque+alto/2
 b(0,y,-1.142,25.446,alto,19.15,ladrillo)
 b(0,y,9.664,3.984,alto,2.581,piedra)
 for(const s of [-1,1]){
  b(s*1.943,y+.31,10.987,.266,alto+.672,.749,marfil)
  b(s*9.995,y,9.454,5.443,alto,2.229,ladrillo)
 }
 for(let k=0;k<niveles;k++){
  const p=arranque+entre*k,v=p+1.56
  b(0,v,10.99,1.973,.462,.122,perfil)
  if(d.detalle){
   b(0,v,11.064,1.811,.358,.043,sombra)
   b(0,v,11.092,.053,.411,.048,acero)
  }
  for(const s of [-1,1]){
   balcones(d,b,s,k,p)
   // El costado derecho muestra pares de vanos y huecos de servicio.
   for(const [z,w,h] of [[6.12,2.19,1.539],[2.38,1.34,.582],[-1.52,1.86,1.421],[-5.73,1.174,.607],[-8.802,1.965,1.411]]){
    if(!d.detalle&&h<1)continue
    const u=v+(h<1?.27:0)
    b(s*12.756,u,z,.108,h,w,azul)
    if(d.detalle){
     b(s*12.819,u-h/2,z,.153,.064,w+.146,piedra)
     if(w>1.6)b(s*12.819,u,z,.059,h,.057,acero)
    }
   }
   for(const x of [2.77,7.229,10.79]){
    b(s*x,v,-10.752,x<5?2.155:2.829,1.42,.087,azul)
    d.perfiles(s*x,v,-10.802,x<5?2.148:2.773,1.423,.045,3,false,gris)
   }
  }
 }
 b(0,techo,0,25.568,.257,21.493,marfil)
 b(0,techo+.819,-1.465,5.249,1.539,6.863,piedra)
 b(0,techo+1.61,-1.465,5.401,.185,7.034,marfil)
 for(const s of [-1,1]){
  b(0,techo+.282,s*10.655,25.552,.627,.192,ladrillo)
  b(s*12.698,techo+.292,0,.171,.624,21.194,ladrillo)
  if(d.detalle)for(let j=0;j<3;j++){
   const u=s*(4.619+1.503*j)
   b(u,techo+.513,-5.573,1.155,.873,1.451,0x999c95)
   d.tronco(u,techo+.968,-5.573,.452,.445,.053,gris)
  }
 }
}

function acceso(d,b){
 b(0,2.142,-2.443,25.425,5.263,16.535,ladrillo)
 b(-10.041,2.116,7.913,5.332,5.277,4.244,ladrillo)
 b(10.049,2.148,7.844,5.326,5.284,4.107,ladrillo)
 b(0,.36,8.853,15.127,1.056,6.477,marfil)
 b(-4.731,6.295,7.104,5.27,3.105,2.637,ladrillo)
 for(const [x,h,z,n] of [[-4.729,6.903,8.642,5],[4.742,3.874,9.752,5],[.006,3.317,8.296,3]]){
  const w=h<3.5?3.683:5.199,y=.888+h/2
  b(x,y,z,w,h,.149,perfil)
  b(x,y,z+.087,w-.126,h-.124,.075,sombra)
  d.perfiles(x,y,z+.138,w-.049,h,.066,n,false,gris)
  if(d.detalle){
   b(x,.904,z+.16,w,.084,.093,acero)
   if(h>5)b(x,4.656,z+.164,w,.074,.081,acero)
  }
 }
 for(const s of [-1,1]){
  b(s*1.973,2.77,8.154,.244,4.087,4.908,ladrillo)
  b(s*7.315,2.619,8.091,.231,4.342,4.754,ladrillo)
  b(s*.147,2.252,8.529,.051,.821,.061,acero)
 }
 b(0,4.368,9.664,3.882,.927,2.559,piedra)
 b(-4.675,7.791,9.617,5.268,.212,2.269,marfil)
 // Escalera descentrada, pasamanos y bordes de ladrillo que siguen
 // el contorno de la plazoleta de llegada.
 b(-.29,.827,11.295,4.026,.125,2.393,marfil)
 for(let k=0;k<7;k++){
  const y=.889-k*.156,v=12.64+k*.32
  b(-.29,y-.139,v,4.046,.267,.338,piedra)
  b(-.29,y-.014,v+.018,4.078,.048,.354,marfil)
 }
 d.viga(-1.781,1.878,12.422,-1.781,.817,14.707,.031,gris)
 for(const k of [0,3,6])b(-1.78,1.327-k*.156,12.651+k*.323,.047,.974,.048,gris)
 d.adoquin(.13,18.674,21.326,8.974,0x81898a)
 d.adoquin(.434,24.464,12.593,2.691,0xb4aa96)
 // Los setos bajos y la palma dejan libre el acceso peatonal.
 for(const [x,z,w,f,h] of [[-7.494,11.932,10.195,2.052,.923],[7.279,11.475,10.957,2.682,.925],
                           [9.842,16.828,5.453,4.558,.362],[8.717,21.774,2.91,1.756,-.103],[-6.433,21.571,3.167,2.14,-.099]]){
  const t=h>0?ladrillo:marfil
  b(x,(h-.556)/2,z,w,h+.556,f,t)
  b(x,h+.058,z,w+.089,.137,f+.096,h>0?claro:piedra)
  b(x,h+.157,z,w-.264,.104,f-.273,oliva)
  if(d.detalle)for(let j=0;j<Math.floor(w/.61);j++){
   const u=x-w/2+.493+j*.614,v=z+.197*sin(j*3.45)
   d.esfera(u,h+.247,v,.418,.159+.133*cos(j*.81)**2,.491,j%2?oliva:lima)
  }
 }
 d.arbol(-6.31,21.679,7.859,'palma')
 if(d.detalle)for(const x of [7.143,9.554,11.44]){
  b(x,.274,13.013,.307,.567,.302,gris)
  b(x,.408,13.028,.343,.118,.348,marfil)
  b(x,.529,13.017,.394,.116,.391,perfil)
 }
}

function piscina(d,b){
 // La foto del dossier muestra el borde oscuro, el mosaico de la pared,
 // las tumbonas turquesas y la escalera de tubo. Ubicación trasera estimada.
 b(-2.81,.557,-15.037,19.433,.805,8.811,arena)
 b(-2.81,2.316,-19.333,19.453,2.745,.234,marfil)
 b(-1.962,.978,-14.932,11.842,.061,5.763,0x255983)
 b(-1.962,1.02,-14.932,11.54,.046,5.509,0x319bb0)
 if(!d.detalle)return
 for(const s of [-1,1]){
  b(-1.962,1.05,-14.932+s*2.837,11.871,.087,.081,marfil)
  for(let k=0;k<3;k++){
   const u=-1.984+s*7.562,v=-17.131+k*2.123
   b(u,1.16,v,2.263,.311,1.223,marfil)
   b(u,1.361,v,2.104,.157,1.084,0x1199ac)
   b(u+s*.73,1.469,v,.494,.132,1.093,0x28b4bf)
  }
 }
 for(const z of [-14.967,-14.308]){
  d.viga(3.494,1.071,z,3.494,1.593,z,.037,acero)
  d.viga(3.494,1.593,z,3.633,1.728,z,.037,acero)
  d.viga(3.633,1.728,z,4.234,1.73,z,.036,acero)
  d.viga(4.234,1.73,z,4.42,1.05,z,.036,acero)
 }
 // La franja de losetas diagonales comparte el material de los otros muros.
 for(let i=0;i<7;i++){
  const c=[0x615f58,0x9e9281,0xb59155][i%3]
  for(let k=0;k<10;k++){
   const w=2.427*(k+.5)/10
   b(-11.074+i*2.622+(2.428-w)*.5,1.151+k*.22,-19.178,w,.221,.115,c)
  }
 }
}
function dibujar(d){
 d.orientar(X,Z,A)
 const b=(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
 torre(d,b)
 acceso(d,b)
 piscina(d,b)
 d.orientar()
}

const x=X+cos(A)*5.696+sin(A)*30.087,z=Z-sin(A)*5.696+cos(A)*30.087
export const rioLaurens=[
 {id:'riomar-par-57',n:'Edificio Par 57',dir:'Carrera 57 #82-83 · Riomar',
  x,z,a:atan2(X-x,z-Z),elevacion:-.194,radio:137,ocultar:[[X,Z]],
  pisosJuego:niveles+1,alturaJuego:techo,
  edificio:{x:X,z:Z,h:techo,ancho:25.74,encuadre:.49,nombre:'Edificio Par 57'},
  fuente:'https://strapiolahaus-production.imgix.net/constructores_unidos_IKA_11cf0e06ca.pdf#page=12',
  alcance:'Frente, acceso, costado derecho y piscina según dos galerías · reverso y emplazamiento de piscina estimados',
  dibujar}
]
