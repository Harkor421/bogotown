// Plantas de © colaboradores de OpenStreetMap. Ver rioTorres56y58.md.
// El frente local se dirige al semieje +Z. Las elevaciones son estimadas.
const {atan2,hypot,sin,cos}=Math
const cal=0xedece3,perfil=0x484e50,aluminio=0xc3c5bf,base=0xafa699
const vidrio=[0x597079,0x435760,0x7a8a8b,0x64777d,0x495c66]
function torre(id,n,dir,fuente,alcance,X,Z,A,w,l,p,t,x,z){
 const h=3.12*p,r=l*.5,m=w*.5,proa=X+sin(A)*r,frente=Z+cos(A)*r
 const a=atan2(proa-x,z-frente),dist=hypot(x-proa,z-frente)
 const elite=w<12&&p===9,tarr=w>12
 const cam=(vista,nombre,u,y,v,yt,campo)=>{
  const U=X+u*cos(A)+v*sin(A),V=Z-u*sin(A)+v*cos(A)
  return {vista,nombre,origen:[X,Z],ojo:[U,y,V],rumbo:atan2(-u*cos(A)-(v-r)*sin(A),-u*sin(A)+(v-r)*cos(A)),inclinacion:atan2(y-yt,hypot(u,v-r)),campo}
 }
 return {id,n,dir,fuente,alcance,x,z,a,elevacion:-atan2(3.59,dist),radio:142,ocultar:[[X,Z]],
  pisosJuego:p,alturaJuego:h,edificio:{x:X,z:Z,h,ancho:w,encuadre:.48,nombre:n},
  perspectivas:[cam('calle','Desde la carrera',-4.17,1.67,r+dist,4.66,69),
   cam('planta','Torre y costado',tarr?-22:20,h+16,r+22,h*.576,68)],
  dibujar(d){
   d.orientar(X,Z,A)
   const b=(x,y,z,w,h,f,c)=>d.caja(x,y,z,w,h,f,0,c)
   b(0,(h-1.2)*.5,0,w,h+1.2,l,t)
   b(0,-.232,0,w+.19,1.38,l+.17,base)
   b(0,h-.107,0,w+.448,.219,l+.456,cal)
   b(0,h+.073,0,w-.49,.149,l-.53,0xadaba5)
   for(const s of [-1,1]){
    b(s*(m-.086),h+.236,0,.164,.49,l,cal)
    b(0,h+.236,s*(r-.084),w,.49,.165,cal)
   }
   const c=tarr?5.32:elite?3.47:3.72
   const vanos=tarr?[-5.73,-2.93,0,2.93,5.73]:elite?[-3.72,2.89]:[-2.52,2.52]
   // Los retranqueos y los paños de los balcones se componen a escala local.
   for(let j=1;j<p;j++){
    const y=j*3.12
    for(const [i,u] of vanos.entries()){
     const terraza=tarr?Math.abs(u)===2.93:elite?i===1:i===0
     const L=terraza?c*.69:Math.abs(u)<.01?.97:1.81
     const Y=y+(terraza?1.34:1.711),H=terraza?2.318:1.427
     b(u,Y,r+.061,L+.178,H+.202,.102,perfil)
     b(u,Y,r+.132,L,H,.061,vidrio[(j*j+i*3)%5])
     if(d.detalle){
      b(u,Y,r+.189,.048,H,.067,aluminio)
      b(u,Y+H*.269,r+.181,L,.041,.042,aluminio)
      if(!terraza)b(u,Y-H*.5,r+.151,L+.196,.093,.339,cal)
     }
     if(terraza){
      const B=tarr?4.218:elite?4.705:3.456
      b(u,y+.094,r+.541,B,.206,1.168,cal)
      b(u,y+1.197,r+1.053,B,.07,.07,perfil)
      if(d.detalle){
       d.cristalClaro(u,y+.668,r+1.024,B-.08,.892,.045,0x98b5b8,0)
       for(let k=-1;k<=1;k++)b(u+k*(B*.5-.055),y+.679,r+1.057,.056,1.031,.06,perfil)
       for(const s of [-1,1])b(u+s*(B*.5-.055),y+1.197,r+.61,.06,.064,.944,perfil)
      }else b(u,y+.69,r+1.019,B-.111,.838,.053,0x739599)
     }
    }
    for(const s of [-1,1]){
     b(s*w*.231,y+1.7,-r-.063,1.946,1.483,.128,vidrio[(j+2+s)%5])
     const num=tarr?5:elite?6:4
     for(let i=0;i<num;i++){
      const v=(i+.5-num*.5)*(l-1.47)/num
      const corto=elite?i===2:!tarr&&i===1
      const L=corto?.912:1.991,H=corto?.681:1.51,Y=y+(corto?2.041:1.61)
      b(s*(m+.04),Y,v,.107,H,L,vidrio[(j+3*i+s+2)%5])
      if(d.detalle){
       b(s*(m+.123),Y,v,.067,H,.058,aluminio)
       b(s*(m+.071),Y-H*.5,v,.234,.092,L+.158,cal)
      }
     }
    }
   }
   const puerta=tarr?0:elite?2.41:-1.944
   b(puerta,1.405,r+.067,3.926,2.768,.149,perfil)
   b(puerta,1.451,r+.16,3.757,2.457,.059,0x3a565a)
   for(const s of [-1,1])b(puerta+s*2.188,1.534,r+.373,.473,3.146,.763,base)
   b(puerta,3.001,r+.808,5.25,.239,1.829,cal)
   if(d.detalle){
    for(const u of [-.904,0,.904])b(puerta+u,1.46,r+.212,.062,2.463,.076,aluminio)
    for(const s of [-1,1])b(puerta+s*.115,1.242,r+.289,.044,.73,.044,aluminio)
    for(let k=0;k<5;k++)b(puerta-1.5+.75*k,2.87,r+1.48,.162,.069,.162,0xffdfab)
   }
   for(const u of (tarr?[-5.07,5.07]:[elite?-2.459:2.081])){
    const L=tarr?4.46:3.746
    b(u,1.363,r+.104,L,2.806,.241,perfil)
    if(d.detalle)for(let j=0;j<17;j++)b(u,.195+.145*j,r+.246,L-.161,.115,.061,0x757771)
   }
   d.orientar()
  }}
}
export const rioTorres56y58=[
 torre('riomar-elite-58','Élite 58','Carrera 58 #94-40','https://www.barranquilla.gov.co/wp-content/uploads/dlm_uploads/2024/09/res-0089-2010.pdf#page=2',
  'Nueve niveles en planta de once metros de frente. Placa de la resolución distrital, distinta de la del directorio. Acabados y balcones estimados sin foto.',
  -2287.3,-1765.4,atan2(-3.5,10.5),11.01,30.53,9,0xe3ded3,-2295.05,-1742.865),
 torre('riomar-tarragona','Tarragona','Carrera 58 #91-84','https://www.google.com/maps/search/?api=1&query=Tarragona%20Riomar&query_place_id=ChIJ0TXkC7Et9I4RxSmlKmF6jlQ',
  'Se conserva la planta de nueve pisos en la 58. Sin foto del sitio, se estimaron ventanales, antepechos y acceso.',
  -2143.2,-1684.6,atan2(-10,12),15.62,26.83,9,0xe8e3da,-2159.126,-1664.488),
 torre('riomar-laurens','Laurens · por confirmar','Carrera 56 #82-42','https://www.google.com/maps/search/?api=1&query=Edificio%20Laurens&query_place_id=ChIJo1X-IO0t9I4RDrScrHyBLYg',
  'Torre de trece pisos y frente estrecho sobre la 56. El directorio indica Laurens. También aparece St. Laurent. Falta foto del frente, alzados estimados.',
  -1357.9,-924.8,atan2(-3.65,8.1),8.87,21.57,13,0xddd4c6,-1368.553,-901.189)
]
