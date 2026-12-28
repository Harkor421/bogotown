import {emblema} from './marcas.js'
// Planta del centro comercial y conexión curva sobre la carrera 53.
// OpenStreetMap, vías 742976149 y 1088941142. Las cotas verticales son estimadas.
import {taller,obstaculo,textura} from './buenavista.js'

const planta=[[-2958.9,-1705.4],[-3139,-1788.7],[-3135.3,-1696.5],[-3130.7,-1701.5],
 [-3079,-1685.5],[-3060.6,-1670.2],[-3053.9,-1666.5],[-3001.8,-1641.7]]
const paso=[[-3075.6,-1621],[-3075.8,-1631.6],[-3075.3,-1642.5],[-3073.1,-1650.9],
 [-3070.2,-1657.3],[-3066.7,-1662.6],[-3060.6,-1670.2],[-3053.9,-1666.5],
 [-3060.2,-1659.7],[-3063.8,-1654.4],[-3066.5,-1648],[-3068,-1641.1],
 [-3068.1,-1633.8],[-3066.9,-1618]]
const hielo=0xd2e3dc,marfil=0xd3b89c,grafito=0x384145,aluminio=0xc4c3ba,sol=0xffdfa4
const {cos,sin,ceil}=Math
function acabados(T){
 const mate=map=>new T.MeshLambertMaterial({map:map||null,vertexColors:true,side:T.DoubleSide})
 const jardin=mate(textura(T,1024,256,g=>{
  g.fillStyle='#1f4227';g.fillRect(0,0,1024,256)
  let azar=20
  function r(){azar=(Math.imul(azar,1664525)+1013904223)>>>0;return azar/4294967296}
  const tonos=['#305831','#405c33','#558830','#8fa735','#234825','#729634']
  for(let i=0;i<74000;i++){
   const x=r()*1024,y=r()*256,k=sin(x*.011+cos(y*.019)*2.1)+.7*cos(y*.027+x*.012)+.39*sin(x*.035+y*.03)
   g.fillStyle=tonos[k>.71?3:k>.37?5:k>-.06?2:k>-.6?0:4]
   g.fillRect(x,y,3+r()*5,2+r()*3);g.fillStyle=r()<.4?'#ffff9373':'#030f0a63';g.fillRect(x,y,3,2)
  }
 }))
 const cartel=mate(textura(T,512,512,g=>{
  // Cartel de orientación original. El directorio del centro sitúa El Mercado en el nivel 4.
  g.fillStyle='#17251f';g.fillRect(0,0,512,512)
  for(let i=0;i<1250;i++){
   const x=i*167.7%512,y=i*31.7%512
   if(x>44&&x<468&&y>48&&y<464)continue
   g.fillStyle=['#386c41','#598047','#233b27','#587047'][i%4]
   g.beginPath();g.ellipse(x,y,6,19,cos(i)*1.5,0,2*Math.PI);g.fill()
  }
  g.strokeStyle='#dfc78d';g.lineWidth=3;g.strokeRect(42,45,428,422)
  g.fillStyle='#fff9db';g.textAlign='center';g.font='500 52px system-ui';g.fillText('el mercado',256,150,391)
  g.fillStyle='#ffcd79';g.font='600 32px system-ui';g.fillText('N I V E L',256,231)
  g.font='bold 160px system-ui';g.fillText('4',256,390)
 }))
 function letrero(n,fondo,color){
  const m=mate(textura(T,768,192,g=>{
   g.fillStyle=fondo;g.fillRect(0,0,768,192);g.fillStyle=color
   if(n==='Mallplaza'&&emblema(g,'mallplaza',0,0,768,192,null))return
   g.font=(n==='falabella'?'700 158px':'800 145px')+' system-ui'
   g.textAlign='center';g.textBaseline='middle';g.fillText(n,384,97,726)
  }))
  m.emissive.setHex(0xffffff);m.emissiveMap=m.map;return m
 }
 const led=mate(),cristal=mate()
 led.emissive.setHex(sol);cristal.emissive.setHex(0xffbb6c)
 cartel.emissiveMap=cartel.map;cartel.emissive.setHex(0xffffff)
 return {base:mate(),jardin,cristal,led,cartel,fala:letrero('falabella','#22251f','#e0ed6b'),nombre:letrero('Mallplaza','#fafaf0','#d21952')}
}
export function mallplaza(T){
 const grupo=new T.Group(),m=acabados(T),t=taller(T,grupo,m)
 grupo.name='Mallplaza Buenavista'
 function foto(f,a,b,h,k,d,tipo){
  const p=f.p
  t.cara(0xffffff,[p(a,h,d),p(b,h,d),p(b,k,d),p(a,k,d)],tipo,[.001,.001,.999,.001,.999,.999,.001,.999])
 }
 t.planta(planta,26.3,0xd0c4b8)
 for(let i=0;i<planta.length;i++){
  const f=t.fachada(planta[i],planta[(i+1)%planta.length]),{l,caja,panel}=f
  const frente=i>=6,local=frente?0:1
  panel(0,l,0,26.3,0,marfil)
  caja(0,l,25.92,26.69,0,.19,aluminio)
  if(l<9)continue
  const n=ceil(l/2.3),ancho=l/n
  for(let j=0;j<n;j++){
   const a=j*ancho,b=a+ancho
   if(frente||j%14<6){
    for(let k=0;k<(frente?1:4);k++){
     const y=.12+5.6*k
     panel(a,b,y,y+5.46,.074,[0x416d78,0x457988,0x324f54,0x36576a][(j+3*k)%4],'cristal')
     panel(a,b,y+3.82,y+3.91,.087,aluminio)
     panel(a,a+.106,y,y+5.46,.09,grafito)
    }
   }
   if(local&&j%14===6)caja(a,a+.47,0,26.36,0,.6,0x978170)
   panel(a,b,22.7,22.8,.12,sol,'led')
  }
  if(!frente)continue
  caja(0,l,5.64,17,0,.65,grafito)
  foto(f,0,l,5.7,16.93,.68,'jardin')
  caja(0,l,17,25.74,0,.74,hielo)
  for(let a=0;a<l;a+=4.3)panel(a,a+.045,17,25.74,.75,0x8faaa9)
  for(let y=18;y<26;y+=1.49)panel(0,l,y,y+.034,.76,0x90abaa)
  const u=i===6?l-8.4:8.4
  caja(u-7,u+7,20.4,23.97,.74,1.14,grafito)
  foto(f,u-7,u+7,20.4,23.97,1.16,'fala')
  const v=i===6?11:l-15
  caja(v-7,v+7,16.7,24.51,.74,1.26,0xfffdf0)
  foto(f,v-6.95,v+6.95,17.05,20.64,1.31,'nombre')
  for(let j=0;j<3;j++)caja(v-1.23+j*.94,v-.54+j*.94,21.36,23.06+(j%2)*.66,1.26,1.41,0xdf1350)
  const [a,b]=i===6?[l-9,l]:[0,9]
  caja(a,b,6.76,16.97,.68,1.39,0x272441)
  foto(f,a,b,6.9,16.81,1.42,'cartel')
  caja(0,l,5.16,5.47,.04,1.84,aluminio)
  panel(0,l,5.18,5.25,1.87,sol,'led')
  for(let j=1;j<l;j+=6.75)caja(j,j+.27,0,5.16,.44,.8,aluminio)
 }
 // Lucernarios y equipos de cubierta, visibles al volar.
 const techo=t.fachada(planta[0],planta[1])
 for(let i=0;i<11;i++){
  const u=13+15*i
  for(const z of [-14,-37]){
   techo.caja(u,u+9,26.3,27.84,z,z+7,aluminio)
   techo.panel(u+9,u,26.3,27.84,z,aluminio)
   for(let j=0;j<5;j++)techo.caja(u+j*1.8,u+j*1.8+1.61,27.84,28,z+.3,z+6.7,0x759ba4)
  }
 }
 t.planta(paso,9.38,0x8c7263);t.planta(paso,15.29,0xd0b392)
 for(let i=0;i<paso.length;i++){
  const f=t.fachada(paso[i],paso[(i+1)%paso.length]),{l,caja,panel}=f
  caja(0,l,8.94,9.85,0,.16,0xa2633d)
  caja(0,l,14.73,15.45,0,.16,marfil)
  panel(0,l,9.85,14.73,0,0x497586,'cristal')
  // Las lamas exteriores miran al lado opuesto del recorrido del polígono.
  for(let j=0;j<l;j+=1.09){
   const c=[0xe88a24,0xdc3826,0xf4bf38,0xd55422,0xa82a3c][(i+Math.floor(j*3))%5]
   caja(j,Math.min(l,j+.79),9.85,14.73,0,-.28,c)
   panel(j,Math.min(l,j+.12),9.85,14.73,-.29,0xf9af49)
  }
  for(let u=0;u<l;u+=2.4){
   const v=Math.min(l,u+2.4),Y=u%4.8<2.4?9.87:14.7,H=24.57-Y
   t.cara(0x693628,[f.p(u,Y,-.31),f.p(v,H,-.31),f.p(v+.18,H,-.31),f.p(u+.18,Y,-.31)])
  }
  panel(0,l,9.32,9.43,.18,sol,'led')
 }
 t.cerrar()
 const a=obstaculo(planta,0,26.7),b=obstaculo(paso,8.94,15.45)
 grupo.userData.bloqueo=(x,z,r=.5,y=0)=>a(x,z,r,y)||b(x,z,r,y)
 grupo.userData.iluminar=n=>{
  m.led.emissiveIntensity=.18+2*n;m.cristal.emissiveIntensity=.02+n*.45
  m.fala.emissiveIntensity=m.nombre.emissiveIntensity=.29+1.22*n
  m.cartel.emissiveIntensity=.73+n*.86
 }
 grupo.userData.iluminar(0)
 return grupo
}
