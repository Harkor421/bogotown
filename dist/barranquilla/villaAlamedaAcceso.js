// Alameda Towers, carrera 47. La recepción y la piscina están en la
// plataforma de la entrada, bajo las primeras líneas de balcones.
// Origen en el eje de la torre oriental. +v apunta a la 47.
const ref=[-3775.33,-982.98],a=-.551
const {sin,cos,PI}=Math
const punto=(u,v)=>[ref[0]+cos(a)*u+sin(a)*v,ref[1]-sin(a)*u+cos(a)*v]
const agua=1.411,sala=.323
const negro=0x26282b,metal=0xa6acac,marfil=0xf3edde,claro=0xe6d6ba,gres=0xa3553f
function vista(vista,nombre,y,u,h,v,giro,inclinacion,f,pequena=false){
 const [x,z]=punto(u,v)
 return {vista,nombre,origen:ref,ojo:[x,y+h,z],rumbo:Math.atan2(sin(giro-a),cos(giro-a)),inclinacion,
  campo:360/PI*Math.atan((pequena?72:267)/f),encuadre:(pequena?68:367)/f}
}
export const miradasTowers=[
 vista('vestibulo','Sala de espera y recepción',sala,-12.69546,1.3969,13.87982,0.75652,0.04005,451.53512),
 vista('salida','Puertas hacia la carrera 47',sala,-9.18955,1.25438,5.90576,3.14229,-0.09914,79.49322,true),
 vista('piscina','Piscina frente a la 47',agua,15.65098,1.37919,3.18691,-2.47642,0.03587,502.19853),
 vista('pasarela','Desde la piscina de adultos',agua,-3.8065,1.62866,2.53107,2.47703,-0.03937,417.57005),
 vista('sombrillas','Desde el vaso infantil',agua,16.30441,1.68605,2.64153,-2.49907,0.02786,410.26665)
]
const rect=(u,v,x,z)=>[...punto(u,v),...punto(x,v),...punto(x,z),...punto(u,z)]
export const baseTowers=[rect(-17.21,.009,16.981,14.136),rect(-16.492,14.136,-4.791,16.023)]

// Dos toldos de ocho paños. El pie negro queda desplazado hacia el
// extremo. En los dos sentidos se ve el brazo sobre el centro de la lona.
function toldo(d,x,z,u,v){
 const y=agua+2.186
 d.caja(x,agua+.044,z,.608,.073,.56,0,negro)
 d.viga(x,agua,z,x,y-.148,z,.028,negro)
 d.viga(x,y-.18,z,u,y+.052,v,.023,negro)
 d.viga(x,y-.584,z,.46*x+.54*u,y-.087,.46*z+.54*v,.017,negro)
 d.superficie(u,y,v,'Alameda · parasol',T=>{
  const g=new T.ConeGeometry(1.196,.345,8,1,true)
  g.translate(0,-.1725,0)
  return {geometria:g}
 },claro)
 if(d.detalle)for(let k=0;k<8;k++)d.viga(u,y-.018,v,u+1.192*sin(k*PI/4),y-.364,v+1.192*cos(k*PI/4),.012,metal)
}

function piscina(d,c,pintar){
 const b=(x,y,z,w,h,l,t=marfil)=>c(x,y+agua,z,w,h,l,t)
 // Una superficie continua de apoyo. Las dos láminas de agua quedan
 // encajadas por debajo del borde y a los lados de cinco pasos de piedra.
 b(6.422,-1.642,6.555,21.118,3.122,15.079,gres)
 b(6.422,-.075,6.555,21.119,.044,15.082,claro)
 const atras=5.372,frente=11.318,v=(atras+frente)/2
 for(const [u,t] of [[-3.97,8.324],[9.939,16.546]]){
  const w=t-u,l=frente-atras
  b((u+t)/2,-.044,v,w,.036,l,0x219cc0)
  d.losa((u+t)/2,agua-.021,v,w,l,pintar,true)
 }
 b(6.42,-.009,2.223,21.054,.069,6.298)
 b(6.42,-.008,12.726,21.054,.069,2.815)
 b(16.759,-.011,v,.426,.069,5.949)
 b(-4.057,-.011,v,.177,.069,5.949)
 for(let i=0;i<5;i++)b(9.132,.007,atras+(i+.5)*1.1892,1.621,.101,1.15)
 // Muro y reja miran la 47. El extremo de poniente oculta el pie
 // del parasol en la vista desde dentro del vestíbulo.
 b(-1.641,1.439,14.032,5.021,2.882,.176,negro)
 b(8.879,.319,14.032,16.046,.647,.173,gres)
 b(8.879,.634,14.032,16.121,.071,.197,claro)
 b(8.879,1.963,14.032,16.104,.049,.046,metal)
 for(let i=0;i<6;i++){
  const x=2.196+2.675*i
  d.verja(x,agua+1.311,14.032,2.675,1.34,.072,0,metal)
  if(!d.detalle)for(let k=-2;k<=2;k++)b(x+k*.535,1.316,14.032,.042,1.33,.05,metal)
 }
 b(16.887,.964,8.024,.174,2.044,12.165,gres)
 b(16.805,1.073,12.967,.041,1.803,2.113,0xccac85)
 for(const z of [6.222,9.276])b(16.788,1.243,z,.069,.268,1.778,claro)
 // La hilera de seis tumbonas se interrumpe en las dos materas.
 for(const [x,z] of [[5.88,13.082],[13.77,13.118],[-1.226,13.377]]){
  d.tronco(x,agua+.29,z,.332,.27,.557,0xb96543)
  d.tronco(x,agua+.571,z,.352,.352,.073,0xb86240)
  if(d.detalle)d.mata(x,agua+.56,z,.784,x,0x518338)
  else d.esfera(x,agua+.794,z,.414,.298,.424,0x5a7b41)
 }
 for(let i=0;i<6;i++)d.planta('alameda-camastro',-.401+i*2.458,agua,12.748,0,1,c=>{
  c(0,.276,-.362,.659,.137,1.331,marfil)
  for(const x of [-.275,.275])for(const z of [-.771,.287])c(x,.154,z,.054,.263,.069,negro)
  for(let j=0;j<6;j++)c(0,.286+j*.067,.312+j*.096,.661,.142,.121,marfil)
  c(.781,.211,.054,.446,.294,.408,0x43352d)
 })
 toldo(d,-3.514,13.316,-2.69,12.694)
 toldo(d,16.278,13.418,15.622,12.409)
 if(!d.detalle)return
 for(let i=0;i<6;i++)b(-1.635,.203+i*.471,13.937,5.01,.021,.022,metal)
 for(let i=0;i<2;i++){
  const x=i?7.458:-.659
  for(const s of [-1,1]){
   const u=x+s*.257
   for(let j=0;j<8;j++){
    const m=j*PI/8,n=m+PI/8
    d.viga(u,agua+.345+.245*sin(m),5.396+.32*cos(m),u,agua+.345+.245*sin(n),5.396+.32*cos(n),.027,metal)
   }
   for(const z of [5.076,5.716])b(u,.146,z,.058,.427,.058,metal)
  }
 }
 for(let j=0;j<26;j++)b(-3.815+j*.81,.027,2.257,.012,.006,6.167,0xc8bdae)
 for(let j=0;j<7;j++)b(6.318,.027,.148+j*.811,20.947,.006,.012,0xc8bdae)
}

function vestibulo(d,c,nombre,jardin){
 const b=(x,y,z,w,h,l,t=marfil)=>c(x,y+sala,z,w,h,l,t)
 const m=(x,y,z,w,h,l,t)=>d.cojin(x,y+sala,z,w,h,l,t)
 const cx=-10.706
 b(cx,-1.003,6.581,13.052,1.976,15.383,0xba9c7b)
 b(cx,-.026,6.583,13.053,.047,15.384,0xb4a693)
 b(cx,3.761,6.843,13.063,.522,14.634)
 b(cx,3.564,14.67,13.071,.731,1.67,0xac9477)
 // El texto, documentado en el directorio, conserva la función de
 // orientación en el mapa. El dibujo y el tamaño son interpretaciones.
 nombre(cx,3.889,15.513,5.118,'ALAMEDA TOWERS')
 b(-10.132,-.195,14.324,6.774,.346,.381,0xa49889)
 for(let i=0;i<6;i++)b(-10.133,-.514-i*.182,14.636+i*.251,6.744,.61,.255,0x968a79)
 for(const x of [-15.031,-5.603])jardin(x,15.098,2.338,.794)
 for(const x of [-15.755,-14.272,-12.799,-11.026,-9.206,-7.607,-5.958,-4.348]){
  b(x,1.616,14.195,.057,3.231,.088,negro)
 }
 for(const h of [.066,2.834,3.167])b(-10.05,h,14.186,11.424,.064,.083,negro)
 for(const [x,w]of [[-13.39,4.631],[-6.76,4.793]])d.cristalClaro(x,1.462,14.208,w,2.731,.036,0x85b2ba)
 // A través del paño abierto central se ven los acabados desde la calle.
 b(-16.473,1.641,14.166,1.438,3.286,.157,gres)
 b(-17.144,1.526,7.221,.146,4.122,14.165,0xbbac99)
 b(-15.871,1.726,11.793,.224,3.553,4.852,0x8e7d6d)
 b(-10.699,1.603,.19,13.045,4.281,.275,marfil)

 // El hueco se construye una sola vez y se ve desde ambos lados.
 // La cota inferior interior coincide con el alféizar en la piscina.
 for(const [z,t] of [[.211,6.75],[9.331,14.142]]){
  b(-4.22,1.933,(z+t)/2,.166,4.083,t-z,negro)
 }
 b(-4.22,.745,8.04,.166,1.49,2.585,negro)
 b(-4.22,3.332,8.04,.166,1.176,2.585,negro)
 d.cristalClaro(-4.22,2.116,8.04,.029,1.25,2.58,0x66bbd3)
 for(const z of [6.75,9.331])b(-4.22,2.116,z,.216,1.317,.057,metal)
 for(const y of [1.492,2.745])b(-4.22,y,8.04,.216,.056,2.671,metal)
 for(const [z,t]of [[.413,6.717],[9.361,14.121]])for(let j=0;j<6;j++)b(-4.127,1.291+.471*j,(z+t)/2,.027,.022,t-z,metal)

 // Descanso elevado, escaleras de la izquierda y rampa flanqueada
 // por muros de ladrillo. Se corta en el pasillo de los ascensores.
 b(-10.726,.399,.697,12.916,.825,1.14,gres)
 b(-6.738,.411,3.294,4.588,.826,4.707,gres)
 b(-6.752,.835,3.294,4.616,.082,4.714,claro)
 b(-6.865,.079,5.656,4.433,.118,.045,negro)
 for(let i=0;i<5;i++)b(-13.781,.075+i*.081,2.713-i*.322,6.528,.163+i*.162,.34,negro)
 for(let i=0;i<20;i++)b(-9.809,.403-i*.021,1.224+i*.213,1.48,.818-i*.042,.218,claro)
 for(const x of [-10.543,-9.044])b(x,.431,3.298,.193,.918,4.737,gres)
 b(-10.842,.451,1.326,.709,.906,.218,gres)
 for(const h of [1.024,1.252,1.496,1.738]){
  b(-9.029,h,3.231,.034,.042,4.71,metal)
  b(-7.192,h,5.635,3.781,.042,.037,metal)
 }
 for(const z of [1.332,3.12,5.622])b(-9.034,1.313,z,.052,.902,.051,metal)
 for(const x of [-7.383,-5.45])b(x,1.313,5.642,.052,.902,.051,metal)
 for(const z of [4.108,10.221])d.tronco(-5.138,sala+1.755,z,.253,.253,3.527,marfil)

 // Frente en crema con zócalo negro y emblema circular. El color de
 // los sectores del emblema es aproximado. No se infiere una marca.
 b(-5.625,.578,11.598,.715,1.11,3.238,negro)
 b(-5.977,.564,11.579,.067,.691,2.981,0xe6d4af)
 b(-5.658,1.092,11.579,.793,.161,3.304,0x18171a)
 b(-5.997,.108,11.596,.109,.187,3.251,0x151617)
 d.viga(-6.044,sala+.562,11.594,-6.008,sala+.562,11.594,.171,negro)
 // Sofá en L, mesa sobre alfombra y cojines.
 for(const [x,z,w,l]of [[-6.764,6.998,2.629,.774],[-5.793,8.535,.765,2.439]]){
  m(x,.142,z,w,.193,l,marfil)
  m(x,.293,z,w,.147,l,0xe9e1d4)
 }
 m(-6.761,.481,6.657,2.711,.489,.205,marfil)
 m(-5.471,.516,8.426,.205,.465,2.723,marfil)
 m(-8.041,.363,6.994,.191,.627,.791,marfil)
 m(-5.754,.374,9.731,.764,.611,.162,marfil)
 b(-7.156,.021,8.536,2.081,.039,1.581,0xa49985)
 b(-7.162,.163,8.534,1.136,.27,.927,0x767064)
 b(-7.162,.326,8.534,1.192,.052,.945,0xbda780)
 if(!d.detalle)return

 d.superficie(-10.712,sala+.009,7.248,'Piso de galería',T=>({
  geometria:new T.PlaneGeometry(12.719,13.886).rotateX(-PI/2),
  vanosEsquina:[[12.719,13.886],[.795,1.492,8.04-7.248,2.58],[-4.984,.12,5.953,2.805]]
 }))
 for(const [x,z,t] of [[-7.672,6.964,0x7b8490],[-6.445,6.892,0xc2c1c2],[-5.763,9.291,0x726456]])m(x,.56,z,.363,.39,.298,t)
 for(const z of [10.325,11.116,11.984,12.837])b(-6.038,.997,z,.065,.031,.05,0xffe6ae)
 for(let i=0;i<10;i++){
  const q=i*PI/5
  d.viga(-6.049,sala+.56,11.594,-6.054,sala+.56+.136*sin(q),11.594+.136*cos(q),.012,[0xa9b237,0xc49038,0x984540,0x47687a,0x487957][i%5])
 }

 // Fachaleta de la pared junto a la piscina y fondo de la segunda
 // sala. Los segmentos se cortan alrededor de la ventana.
 for(const [x,z,w]of [[-4.312,.411,6.29],[-4.312,9.385,4.771],[-15.749,9.391,4.733],[-4.312,6.702,2.679]]){
  for(let k=0;k<5;k++){
   const h=.061+k*.689
   if(z===6.702&&(k===2||k===3))continue
   d.planta('alameda-piedra-'+w,x,h+sala,z+w/2,PI/2,1,b=>{
    for(let j=0;j<9;j++)for(let l=0;l<19;l++){
     const paso=w/19
     b(-w/2+(l+.5)*paso,j*.077,0,paso-.006,.071,.051+.012*cos(l*9+j),[0x806c57,0x594f46,0xd4c8ab,0x958573,0xb7a48f,0x494441][(13*l+7*j+l*j)%6])
    }
   })
  }
 }
 // Cajillo luminoso con dos rectángulos de focos.
 for(const [x,z,w,t]of [[-8.204,8.362,6.523,9.295],[-8.642,8.689,3.214,4.754]]){
  for(const s of [-1,1]){
   b(x+s*w/2,3.391,z,.373,.225,t+.347,marfil)
   b(x+s*(w/2-.147),3.265,z,.092,.043,t,0xffe9bd)
   b(x,3.389,z+s*t/2,w,.218,.373,marfil)
   b(x,3.265,z+s*(t/2-.147),w-.271,.043,.09,0xffe9bd)
   for(let i=1;i<6;i++)d.tronco(x+s*w/2,sala+3.265,z+t*(i/6-.5),.051,.051,.038,0xfff9da)
  }
 }
}

export function portalTowers(d,c,nombre,jardin,pintar){
 piscina(d,c,pintar)
 vestibulo(d,c,nombre,jardin)
}
