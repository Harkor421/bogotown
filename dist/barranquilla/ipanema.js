// Ipanema, Carrera 48 #99-85. Ver source/barranquilla/miramar/IPANEMA.md.
import {cota} from './terreno.js'
const {abs,min,max,hypot,atan2,sin,cos,PI,ceil}=Math
const X=-3589.4908849,Z=-915.70112414,C=-.8906199,S=-.45474849
const mundo=(u,v)=>[X+C*u-S*v,Z+S*u+C*v]
const local=(x,z)=>[(x-X)*C+(z-Z)*S,(z-Z)*C-(x-X)*S]
const nivel=(u,v)=>cota(...mundo(u,v))
const fichas=new Map(),puertas=[]
// Coordenadas en cm. Las catorce esquinas de cada fila conservan los
// retranqueos de tres viviendas distintas. El portal mira al pasaje común.
for(const [osm,s,planta310,vertices,portales] of [
 [674278658,1,23713,[513,785,754,784,758,1034,1528,1035,1483,-1005,473,-983,503,-555,723,-559,728,-308,488,-303,496,117,736,105,743,355,504,355],[[13,1,1],[9,11,2],[5,7,3]]],
 [674278660,-1,23712,[-722,1024,-726,773,-486,767,-492,336,-732,344,-732,95,-493,98,-500,-322,-739,-319,-743,-569,-522,-573,-508,-1002,-1519,-989,-1491,1051],[[10,8,4],[6,4,5],[2,0,6]]]
]){
 const p=[]
 for(let i=0;i<vertices.length;i+=2)p.push([vertices[i]/100,vertices[i+1]/100])
 const u=p.map(a=>a[0]),v=p.map(a=>a[1])
 const [x,z]=mundo((max(...u)+min(...u))*.5,(max(...v)+min(...v))*.5)
 const aristas=p.map(([u,v],i)=>{
  const [a,b]=p[(i+1)%p.length],L=hypot(a-u,b-v),c=(a-u)/L,d=(b-v)/L
  return {u,v,c,d,L,marco:[...mundo(u,v),c*C-d*S,c*S+d*C]}
 })
 for(const [j,k,n] of portales){
  const f=aristas[j]
  f.casa=n
  aristas[k].lateral=n
  // El vano queda bajo la banda continua del piso superior. La anchura
  // del vidrio y el desembarco dependen de la arista, no de un módulo fijo.
  f.puerta=s===1?.656:f.L-.656
  f.ventana=(f.L+s*1.25)*.5
  f.s=s
  puertas[n-1]=f
 }
 fichas.set(osm,{ipanema:s,x,z,planta310,viviendas305:portales.map(q=>217230+q[2]),
  huella:Float32Array.from(p.flatMap(a=>mundo(...a))),frente:portales[1][0],
  w:max(...u)-min(...u),d:max(...v)-min(...v),a:atan2(-S,C),aristas})
}
const solera=s=>s===1?nivel(5,0)+.19:nivel(-5,0)+1.02
export function prepararIpanema(b){
 const {aristas,...f}=fichas.get(b.osm)
 Object.assign(b,f,{h:6.24,pisos:2,tipo:'casa',y:solera(f.ipanema)-cota(f.x,f.z)})
}
const posicion=(f,x,z)=>[f.u+f.c*x-f.d*z,f.v+f.d*x+f.c*z]
const entrada=(f,t)=>{
 const p=f.s<0?1.86:1.62,h=solera(f.s)
 const a=nivel(...posicion(f,f.puerta,p))+.038
 const n=f.s<0?6:2
 return a+(h-a)*min(n,max(1,n-Math.floor(t*n/p)))/n
}
export function pisoIpanema(x,z){
 if(abs(x-X)>13||abs(z-Z)>14)return 0
 const [u,v]=local(x,z)
 for(const f of puertas){
  const t=(v-f.v)*f.c-(u-f.u)*f.d
  if(t<0||t>(f.s<0?1.86:1.62))continue
  if(abs((u-f.u)*f.c+(v-f.v)*f.d-f.puerta)<.586)return max(0,entrada(f,t)-cota(x,z))
 }
 return 0
}
export const arbolesIpanema=[[-4.18,17.63,.89,1.23],[3.37,-11.27,.59,.93],[-3.26,-11.4,.45,.78]].map(([a,b,...p])=>[...mundo(a,b),...p])
export function reservaIpanema(x,z){
 const [u,v]=local(x,z)
 return abs(u)<17.42&&v<19.85&&v> -12.89
}
export function bordeIpanema(x,z,r,y){
 if(abs(x-X)>25+r||abs(z-Z)>26+r||y>4.8)return false
 const [u,v]=local(x,z)
 if(abs(u)>17+r||v< -13-r||v>19+r)return false
 if(y<3.88&&u>4.27-r&&u<7.56+r&&v>12.99-r&&v<16.29+r)return true
 if(y<3.45){
  if(abs(v-16.28)<.114+r&&(u< -1.73+r||u>4.26-r))return true
  if(v<16.3+r&&abs(abs(u)-16.67)<.11+r)return true
  if(abs(v+12.43)<.092+r||v< -10.16+r&&v> -12.54-r&&abs(u)<5.291+r)return true
  if(abs(u+4.27)<1.26+r&&abs(v-17.63)<.95+r)return true
 }
 if(y<1.44)for(const f of puertas){
  const a=(u-f.u)*f.c+(v-f.v)*f.d,d=(v-f.v)*f.c-(u-f.u)*f.d
  if(d>=-r&&d<(f.casa===2?1.04:.73)+r&&abs(a-f.ventana)<(f.L-1.34)*.5+r)return true
 }
 return false
}
export function portalIpanema(n){
 const f=puertas[n-1],p=posicion(f,f.puerta,0)
 return [...mundo(-1.57*f.s,p[1]+(n===1||n===6?-.6:1.3)),...mundo(...p)]
}
// Un solo patio de seis casas. Los sólidos de la reja y la portería
// se calculan ya en bordeIpanema. Se comparte el contorno para el tráfico.
export function patioIpanema(){
 const esquinas=[[-15.32,-10.42],[15.43,-10.42],[15.43,16.28],[-15.32,16.28]]
 return {residenciaPropia:-4816608,tramosPrivados:[[97410,-3579.9,-938.2,-3590.5,-913.5]],
  cerramiento:{contorno:Float32Array.from(esquinas.flatMap(p=>mundo(...p))),
   paseos:[[...mundo(1.11,15.62),...mundo(-.12,-7.2)]]}}
}
export const visitasIpanema=['ipanema','ipanema-pasaje','ipanema-casa-5','ipanema-balcon']
export function vistaIpanema(id,b){
 const j=b?b.ipanema>0?4:2:visitasIpanema.indexOf(id)
 const [u,v,m,n,elevacion,t]=[
  [-.71,22.7,4.74,14.55,-.071,'Portería'],
  [-.98,12.96,.55,-7.1,.022,'Pasaje de las seis casas'],
  [2.68,-1.73,-5.03,-1.1,-.285,'Casa 5'],
  [-2.35,9.64,5.06,5.58,-.18,'Balcón de esquina'],
  [-3.15,-1.6,4.95,-.97,-.157,'Ventanales y jardinera']
 ][j]
 const [x,z]=mundo(u,v),[a,d]=mundo(m,n)
 return {id,x,z,dir:'Carrera 48 #99-85',n:'Ipanema · '+t,mirar:{x:a,z:d},a:atan2(a-x,z-d),aPie:true,elevacion,
  edificio:{x:b?.x??X,z:b?.z??Z,h:6.24,y:b?.y||0,ancho:b?b.d:34.2,nombre:'Conjunto Ipanema'}}
}
const cal=0xf4f2ed,yeso=0xeeeae3,ceniza=0x716e6b,aluminio=0x8c8781,acero=0x3e4041
const hierro=0x252629,arcilla=0xb06550,piedra=0xbdb7a8,hueso=0xe2dcd0
function hojas(plano,x,y,z,r,h,tipo,n,semilla){
 const paleta=tipo===1?[0x587646,0xb0b861,0x406245,0x7c9b55]:[0x617f40,0x87a552,0x3e663d,0x496833]
 for(let k=0;k<n;k++){
  const a=semilla+2.39996*k,c=cos(a),s=sin(a)
  const l=r*(.69+k%4*.117),t=h*(.57+(3*k%7)*.069)
  const w=min(.085,l*(tipo===1?.22:.397)),m=paleta[k%4]
  const u=x+c*l*.45,v=z+s*l*.45,j=t*(tipo===1?.58:.878)
  const d=sin(a+.53),b=cos(a+.53)
  const U=d*w,V=-b*w
  plano(x,y,z,U*.11,0,V*.11,u-x-U*.5,j,v-z-V*.5,0,1,1,m,.63,0,0,0,U*.89,V*.89)
  plano(u-U*.5,y+j,v-V*.5,U,0,V,l*c*.55+U*.5,t*(tipo===1?.42:-.29),l*s*.55+V*.5,
   0,1,1,paleta[(k+1)%4],.87,0,0,0,-U*.98,-V*.98)
 }
}

export function alzadoIpanema(b,detalle,marco,plano,caja,techo,cy){
 const cara=(x,y,z,w,h,t,id=0)=>plano(x-w*.5,y,z,w,0,0,0,h,0,id,1,1,t,.87)
 const suelo=(x,y,z,w,d,t)=>plano(x-w*.5,y,z+d*.5,w,0,0,0,0,-d,0,1,1,t)
 // La franja baja del paño 25 contiene solo ladrillo. El resto tiene ventanas.
 function ladrillo(x,y,z,w,h,t=0xffdbd3){
  if(!detalle)return cara(x,y,z,w,h,arcilla)
  const n=ceil(w/1.94),m=ceil(h/.43)
  for(let i=0;i<n;i++)for(let j=0;j<m;j++)
   plano(x+(i/n-.5)*w,y+j*h/m,z,w/n,0,0,0,h/m,0,25,180/496,40/240,t,1,264/496,28/240)
 }
 function azulejo(x,y,z,w){
  cara(x,y,z,w,.132,0xd0b191)
  if(!detalle)return
  const n=Math.floor(w/.107)
  for(let k=0;k<n;k++){
   const a=x+((k+.5)/n-.5)*w
   plano(a,y+.021,z+.006,.046,.045,0,-.046,.045,0,0,1,1,0x3e5343)
  }
 }
 function ventana(x,y,z,w,h,n,persiana=false,t=0x596872,barrotes=false){
  const borde=persiana?aluminio:hierro
  cara(x,y-.04,z,w+.09,h+.08,borde)
  cara(x,y,z+.011,w,h,t,35)
  const a=x-w/2,p=w/n
  for(let k=0;k<n;k++){
   const c=a+(k+.5)*p
   if(k)cara(a+k*p,y,z+.045,.043,h,borde)
   if(!detalle)continue
   if(persiana){
    const l=k===2?.62:k===1?.78:.98
    cara(c,y+h*(1-l),z+.022,p-.037,h*l,0x9caea9,35)
    for(let j=1;j<l*6;j++)cara(c,y+h*(1-j/6),z+.031,p-.046,.015,0x748487)
   }else{
    const s=k<n*.5?-1:1,e=k===0||k===n-1?.85:.7
    const m=c+s*p*(1-e)*.5
    cara(m,y+.023,z+.022,p*e-.031,h-.032,n>2?0xbebeb1:0xbab4aa,35)
    for(let j=1;j<6;j++){
     const u=m+p*e*(j/6-.5)
     plano(u,y+.03,z+.032,.032,0,0,s*.025,h-.06,0,0,1,1,j%2?0xa29f99:0xd8d5c8,.79)
    }
   }
  }
  if(detalle){
   caja(x,y+h-.023,z+.04,w+.113,.065,.122,borde)
   caja(x,y-.056,z+.043,w+.112,.072,.119,borde)
   if(barrotes){
    for(let j=1;j<16;j++)cara(a+w*j/16,y,z+.081,.017,h,hierro)
    for(let j=0;j<4;j++)cara(x,y+h*(j+.5)/4,z+.083,w,.019,hierro)
   }
  }
 }
 function puerta(f){
  const q=f.puerta,s=f.s,cinco=f.casa===5,madera=f.casa===2
  cara(q,0,.025,1.081,2.258,madera?0x3b291d:0x353233)
  cara(q,0,.036,.968,2.174,madera?0x8a5232:cinco?hierro:0x554033)
  caja(q,2.54,.241,1.269,.122,.58,yeso,0,true)
  caja(q,2.44,.361,.123,.111,.142,0xe5dbc1)
  if(detalle){
   if(cinco){
    // La placa 5, el pomo corto y las ranuras diagonales son legibles.
    const a=q-.726
    for(const h of [2.277,2.344,2.411])cara(a,h,.081,.087,.016,acero)
    cara(a-.035,2.345,.081,.016,.079,acero)
    cara(a+.035,2.28,.081,.016,.077,acero)
    for(let j=-6;j<16;j++){
     const b=j*.14,k=max(0,-b),p=min(.933,2.138-b)-k
     if(p>.01)plano(q+.474-k,b+k,.05,.012,.012,0,-p,p,0,0,1,1,0x434441)
    }
   }else if(madera){
    for(const h of [.86,1.19])cara(q+.121,h,.054,.71,.069,acero)
    for(let i=0;i<7;i++)cara(q-.38+i*.12,.016,.049,.009,2.15,0x69442d)
    cara(q-.491,.08,.059,.065,2.08,0xc1c8be)
   }
   caja(q-s*.327,madera?.67:1.06,.088,madera?.036:.18,madera?.974:.033,.073,0xc1b9a8)
   caja(q-s*.391,1.048,.069,.046,.113,.039,0x99917d)
  }
  const n=s<0?6:2,p=(s<0?1.86:1.62)/n
  for(let j=0;j<n;j++){
   const z=p*(j+.5),h=entrada(f,z)-cy
   const g=nivel(...posicion(f,q,z))-cy-.179
   caja(q,g,z,1.161,h-g,p+.001,s<0?0xd8d3c9:0x9b9287)
   if(detalle){
    cara(q,h-.026,z+p*.5+.002,1.167,.026,s<0?cal:piedra)
    suelo(q,h+.005,z,1.137,.013,0xbab4ab)
   }
  }
 }
 function jardin(f,y){
  const x=f.ventana,w=f.L-1.34,n=f.casa,z=n===2?1.04:.73
  const h=y+.441
  caja(x,y-.35,z*.5,w,.76,z,cal)
  caja(x,y+.41,z*.5,w+.033,.048,z+.032,n===5?0x64666a:aluminio)
  suelo(x,h+.023,z*.5,w-.169,z-.127,n===5?0xa29482:0x63523e)
  if(!detalle)return
  if(n===5){
   const m=x-w*.34
   cara(m,h+.483,.089,.365,.346,acero)
   for(const i of [-1,1]){
    caja(m+i*.115,h+.016,.142,.043,.704,.042,0x8b7968)
    caja(m+i*.115,h+.018,.143,.074,.377,.087,0xdcccb5)
   }
   caja(m,h+.46,.131,.239,.15,.192,0x918170)
   caja(m,h+.483,.244,.11,.117,.058,0x514a44)
   for(let i=0;i<17;i++)caja(m+.25+.087*i,h+.022,.3+.134*sin(i*2),.066,.035,.063,0xd3c8ae)
   hojas(plano,x,h+.038,.49,.216,.287,0,8,n)
  }else if(n===2||n===3){
   // Palma de varios tallos y frondas arqueadas frente al primer nivel.
   for(let j=-1;j<=1;j++){
    const a=x+j*.448,t=(j===0?2.036:1.276)+.148*j
    caja(a,h+.02,.47,.07,t,.072,0x776446)
    for(let k=0;k<13;k++){
     const ang=k*2.399+j,r=.62+.275*sin(k),p=cos(ang)*r,q=sin(ang)*r
     const v=.4+.172*sin(ang),c=.05*cos(ang),d=.05*sin(ang)
     for(let i=0;i<6;i++){
      const f=i/6,u=a+p*f,b=.47+q*f,l=h+t+f*(v*3-1.6*f)
      const h1=(v*3-3.2*f-1.6/6)/6
      plano(u,l,b,p/6,h1,q/6,-d,.008,c,0,1,1,0x777d32)
      for(const s of [-1,1])plano(u,l,b,p*.134,h1*.8,q*.134,p*.134+d*3.6*s,-.13-.087*f,q*.134-c*3.6*s,
       0,1,1,s===1?0x638046:0x4f692d,.73,0,0,0,-p*.12,-q*.12)
     }
    }
   }
  }else{
   for(let j=-2;j<=2;j++)hojas(plano,x+j*.49,h+.025,.425,.348,.603,0,11,n+j)
   if(n===6){
    const u=x+w*.38
    for(let j=0;j<11;j++){
     const a=u+.14*sin(j),b=h+.212+j*.188
     hojas(plano,a,b,.486,.233,.323,0,6,j)
     for(let k=0;k<4;k++)cara(a+.146*cos(k+j),b+.203+.105*sin(k),.681,.077,.082,k%2?0xa52e43:0xc9555e)
    }
   }
  }
 }
 function frente(f){
  const {L,casa:n,s,ventana:x}=f,q=L*.5,w=L-1.25
  const y=nivel(...posicion(f,x,.456))-cy
  const d=n===5||n===6||n===4?.694:.712
  ladrillo(x,y-.122,.049,w,d-y+.122)
  azulejo(x,d,.058,w)
  if(n===5||n===6||n===3)for(const k of [-1,1]){
   const a=x+k*(w*.5-.066)
   cara(a,y,.077,.13,d-y+.129,0x747876)
   if(detalle)for(let j=0;j<5;j++)cara(a-k*.116,d-j*.39-.1,.077,.116,.195,0x747876)
  }
  ventana(x,.749,.091,min(2.042,w-.368),1.295,n===5?3:2,false,0x3d464e,n===1||n===6)
  puerta(f)
  jardin(f,y)
  caja(q,2.661,.126,L,.344,.295,cal,0,true)
  cara(q,2.977,.019,L,.015,0xc7c6bf)
  if(n===1){
   // Balcón esquinero. Retorno acristalado y antepecho en ladrillo.
   const a=L-1.315
   ventana(a,3.44,.046,2.125,1.847,3)
   caja(a,3.212,.403,2.61,.253,.912,arcilla,0,true)
   ladrillo(a,3.225,.867,2.608,.231)
   caja(a,5.297,.429,2.61,.193,.861,arcilla,0,true)
   for(const u of [a-1.267,a+1.267])caja(u,3.44,.077,.116,1.89,.134,arcilla)
   caja(a,4.288,.813,2.56,.047,.046,acero)
   for(const u of [a-1.262,a+1.262])caja(u,4.288,.434,.044,.047,.793,acero)
   if(detalle){
    for(let i=0;i<20;i++)cara(a-1.256+i*.132,3.443,.816,.022,.855,acero)
    for(const u of [a-1.254,a+1.254])for(let j=0;j<6;j++)caja(u,3.448,.135+j*.12,.018,.847,.021,acero)
    caja(a-.885,3.461,.532,.403,.269,.338,0x9d6346)
    hojas(plano,a-.814,3.687,.564,.547,.448,0,17,1)
    for(let j=0;j<17;j++)cara(a-1.037+.425*sin(j*13),3.753+.16*sin(j),.864,.078,.063,0xb85169)
   }
  }else{
   const m=n===6?L*.64:L-.262,c=n===6?.052+m*.5:q
   ventana(c,4.038,.039,m,1.237,n===6?3:4,n===2,n===3||n===4?0x6e918f:0x484c50)
  }
  const volado=n===1?.964:n===6?.671:.279
  caja(q,5.511,volado*.483,L,.729,volado,cal,0,true)
  caja(q,6.223,volado*.483,L+.039,.039,volado+.017,hueso)
  const puntos=n===5?[.415,1.782,L-.454]:[L-.369]
  for(const a of puntos){
   if(n!==1&&n!==2&&n!==5)continue
   const d=n===5?.287:.167,k=n===5?.142:.245
   caja(a,5.762,volado+d/2-.016,k,.106,d,hueso,0,true)
   cara(a,5.774,volado+d-.012,k-.024,.078,hierro)
  }
 }
 const aristas=fichas.get(b.osm).aristas
 techo(b,2,piedra)
 for(const [j,f] of aristas.entries()){
  const {L,lateral}=f,q=L*.5
  marco(...f.marco)
  const alSol=b.ipanema>0?j===2:j===13
  cara(q,-2.48,0,L,b.h+2.48,alSol?yeso:cal,33)
  if(f.casa){frente(f);continue}
  if(lateral){
   ventana(q,1.063,.046,1.47,1.137,2,false,0x444e51)
   ventana(q,3.909,.041,1.75,1.297,2,false,0x627d81)
   cara(q,4.18,.118,1.81,.052,aluminio)
   caja(q,2.638,.105,L,.436,.226,yeso,0,true)
   continue
  }
  if(alSol){
   if(b.ipanema>0){
    ladrillo(q,-1.875,.016,L,8.115)
    ventana(q,4.031,.075,3.19,.495,2,false,0x3c4143)
   }
   continue
  }
  if(L<3.1){
   const vent=b.ipanema>0&&j===0||b.ipanema<0&&j===1
   if(vent){
    const m=j===1?L-.548:.56
    ventana(m,j===1?4.045:3.442,.058,1.022,j===1?1.224:1.795,1)
    caja(q,5.512,.129,L,.728,.273,cal,0,true)
   }else ladrillo(q,-1.68,.019,L,7.92)
  }
 }
 if(b.ipanema>0)comunes()
 function comunes(){
  const centro=()=>marco(X,Z,C,S)
  centro()
  const y=(u,v)=>nivel(u,v)-cy
  // Los cuatro vértices se apoyan en el terreno. No se toca el perfil de
  // la 48 ni la calzada de servicio en los datos de circulación.
  function banda(u,v,w,d,h,t,m=0){
   const a=y(u,v),b=y(u+w,v),c=y(u,v-d),e=y(u+w,v-d)
   plano(u,a+h,v,w,b-a,0,0,c-a,-d,m,m?180/496:1,m?40/240:1,t,1,264/496,28/240,e-c-b+a)
  }
  function patio(u,v,w,d){
   const n=ceil(w/(detalle?1.92:2.44)),m=ceil(d/(detalle?.514:2.26))
   for(let j=0;j<n;j++)for(let k=0;k<m;k++)
    banda(u+j*w/n,v-k*d/m,w/n,d/m,.047,detalle?0xf7ded6:0xb97561,detalle?25:0)
  }
  patio(-7.8,16.56,15.66,26.96)
  patio(-1.74,21.24,6.12,4.68)
  if(detalle)for(let j=0;j<27;j++){
   const v=16.5-j
   banda(-.085,v,.17,1,.069,0x948979)
   for(const s of [-1,1]){
    const u=s*2.69
    banda(u-.182,v,.364,1,.072,0xb0a493)
    banda(u-.083,v,.166,1,.078,0x423f39)
    for(let k=0;k<7;k++)banda(u-.087,v-k/7,.174,.019,.083,0x999180)
   }
  }
  for(const v of [-6.1,-3.21,1.37,4.08,7.97,11.02,14.58]){
   for(let j=-5;j<5;j++)banda(j,v,1,.116,.073,0xab9c87)
  }
  // Testero blanco y jardinera corrida, con cuatro peldaños centrados.
  const h=y(0,-10.71)
  caja(0,h-2.9,-12.43,33.4,5.99,.166,cal)
  for(const s of [-1,1]){
   const a=s*3.04
   caja(a,h-.85,-11.29,4.43,1.687,1.92,0x9a8270)
   caja(a,h+.834,-11.29,4.491,.074,1.974,hueso)
   suelo(a,h+.923,-11.29,4.25,1.62,0x60543b)
   if(detalle){
    for(let j=1;j<5;j++)cara(a,h+.152*j,-10.316,4.436,.016,0xc5af90)
    for(let j=-3;j<=3;j++)hojas(plano,a+j*.621,h+.923,-10.72,.424,.668,0,11,j)
   }
   for(let j=0;j<10;j++){
    const v=14.85-j*2.85,t=y(s*16.67,v)
    caja(s*16.67,t-.47,v,.168,2.81,2.852,cal)
   }
  }
  for(let j=0;j<5;j++)caja(0,h-.476,-10.325-.323*j,1.658,.64+j*.184,.324,piedra)
  // Cerramiento y puerta de barrotes desplazada a la izquierda. La
  // abertura libre entre los pilares mide casi seis metros.
  function verja(x,z,w,alto,r){
   const g=(r?y(x,z):y(x-w*.5,z))+.133
   const n=ceil(w/(detalle?.173:.323))
   for(const h of [.12,alto-.127])caja(x,g+h,z,w,.059,.067,hierro)
   for(let i=0;i<=n;i++){
    const k=x+w*(i/n-.5)
    if(!r||i===0||i===n)caja(k,g-.119,z,.05,alto+.178,.046,hierro)
    else for(const s of [-1,1])plano(k-s*.021,g-.015,z+s*.019,s*.042,0,0,0,alto+.106,0,0,1,1,hierro)
   }
  }
  for(const s of [-1,1]){
   const a=s===1?7.58:-16.7,b=s===1?16.7:-1.73
   for(let k=0;k<6;k++){
    const w=(b-a)/6,u=a+w*(k+.5),g=y(u,16.28)
    caja(u,g-.46,16.28,w+.004,.955,.169,arcilla)
    verja(u,16.28,w,2.154,true)
   }
  }
  verja(-4.87,16.15,5.936,2.336,false)
  caja(-4.87,y(-7.838,16.15)+2.511,16.15,5.98,.059,.088,hierro)
  for(const a of [-1.83,4.36])caja(a,y(a,16.28)-.18,16.28,.166,2.841,.219,hierro)
  const t=y(-4.27,17.63)
  caja(-4.27,t-.61,17.63,2.52,1.001,1.91,piedra)
  suelo(-4.27,t+.398,17.63,2.375,1.768,0x52402d)
  if(detalle)for(let j=0;j<8;j++)hojas(plano,-4.27+cos(j*.785)*.88,t+.404,17.63+sin(j*.785)*.627,.41,j%2?.967:.65,j%2,19,j)
  const base=y(5.36,16.34)+.12
  caja(5.92,base-.88,14.64,3.281,3.439,3.292,0xc89177)
  cara(5.92,base-.18,16.299,3.281,1.18,0x9c8276)
  ventana(5.92,base+1.024,16.311,2.819,1.18,3,false,0x34424a)
  caja(5.92,base+.959,16.332,3.291,.071,.249,ceniza)
  caja(5.92,base+2.288,16.332,3.312,.136,.191,0x75452f)
  // Frontón triangular con vigas, cumbrera y teja curva de caballete.
  for(const s of [-1,1]){
   const z=14.64+s*1.647
   plano(5.92-1.641*s,base+2.54,z,3.282*s,0,0,1.64*s,.916,0,0,1,1,0x754832,.74,0,0,0,-3.278*s)
   if(detalle)for(let j=-5;j<=5;j++)cara(5.92+j*.274,base+2.543,z+.007,.043,.908-abs(j)*.146,0x5e3826)
   const a=5.92+s*1.917
   plano(a,base+2.411,14.64+1.982*s,0,0,-3.964*s,-1.917*s,1.099,0,3,.851,.542,0xe8cdc3)
   plano(a,base+2.411,14.64-1.982*s,0,0,3.964*s,-1.917*s,1.099,0,0,1,1,0x835d45)
   caja(a,base+2.307,14.64,.093,.114,3.99,0x684b37)
   if(detalle)for(let j=0;j<18;j++){
    const v=12.749+j*.224
    for(const k of [-1,1]){
     const color=k===-1?0xa75a40:0xc6805a
     plano(a,base+2.403+(k<0?0:.078),v+(k<0?-.095:0),0,.078*k*s,.095*s,-1.912*s,1.099,0,0,1,1,color)
    }
   }
  }
  caja(5.92,base+3.469,14.64,.181,.145,4.04,0x93523c)
  // La puerta de madera de la caseta da a la calle interior.
  marco(...mundo(4.26,12.99),-S,C)
  ladrillo(1.65,base-.206,.009,3.299,1.26)
  azulejo(1.65,base+1.013,.023,3.28)
  cara(2.204,base,.047,.978,2.198,0x543624)
  if(detalle)for(let j=0;j<8;j++)plano(1.779+j*.109,base+.055,.052,.097,0,0,0,2.033,0,0,1,1,0x835439)
  caja(2.503,base+.958,.074,.038,.273,.088,aluminio)
  centro()
 }
}
