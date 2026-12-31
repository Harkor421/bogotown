import {idCancha51B,crearCancha51B,hayCancha51B,vistasCancha51B,dibujarCancha51B,pintarCancha51B,barrera51B} from './cancha51B.js'
import {crearParqueVilla,vistasVilla,dibujarVillaSantos,barreraVilla,pintarJuegosVilla} from './parqueVillaSantos.js'
import {pintarRaquetas} from './buenaMas.js'
import {dentroPlaza} from './plazaParque.js'
// El plano de un parque, la geometría de sus objetos y la ruta al acceso
// son capas independientes. No convertir el centroide en un destino de carro.
import {ocupa} from './huellas.js'
import {tallerUrbano} from './tallerUrbano.js'
import {parquesPropios,decorarParque,llegadasParque} from './parquesArte.js'
import {portales,dibujarPorteria} from './porterias.js'
import {paraAuto} from './restricciones.js'
import {tr} from '../idioma.js'

const {floor,min,max,hypot,cos,sin,atan2,ceil,PI}=Math
const nombres=new Map([[idCancha51B,'villa-51b'],[680648928,'villa-santos'],[97854569,'venezuela'],[101010097,'sagrado-corazon'],[113970711,'electrificadora'],[211551633,'bosques-del-norte'],[227412930,'santander'],[341281657,'fundadores'],[374224418,'washington'],[405245832,'la-castellana'],[561419756,'suri-salcedo'],[1056494561,'miramar']])
const clave=(x,z)=>floor(x/256)*1000+floor(z/256)
const metros=p=>Float32Array.from(p,t=>t*.1)
function agregar(m,k,v){let a=m.get(k);if(!a)m.set(k,a=[]);a.push(v)}
function caja(p){
 let x=Infinity,z=Infinity,X=-Infinity,Z=-Infinity
 for(let k=0;k<p.length;k+=2){x=min(x,p[k]);X=max(X,p[k]);z=min(z,p[k+1]);Z=max(Z,p[k+1])}
 return {x,z,X,Z}
}
function indice(m,v,p,margen){
 const {x,z,X,Z}=caja(p)
 for(let i=floor((x-margen)/256);i<=floor((X+margen)/256);i++)
 for(let j=floor((z-margen)/256);j<=floor((Z+margen)/256);j++)agregar(m,i*1000+j,v)
}
function distancia(x,z,a,b,c,d){
 const u=c-a,v=d-b,l=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)))
 return (x-a-u*l)**2+(z-b-v*l)**2
}
function publica(red,x,z,r=0){
 for(const s of red.calles.get(clave(x,z))||[]){
  if(!paraAuto(s)&&!s.soloBus)continue
  if(distancia(x,z,s.a.x,s.a.z,s.b.x,s.b.z)<(s.an*.5+r)**2)return true
 }
 return false
}
function proyectar(p,x,z){
 let d=Infinity,o
 for(let i=2;i<p.length;i+=2){
  const a=p[i-2],b=p[i-1],u=p[i]-a,v=p[i+1]-b,l=hypot(u,v)
  if(l<.05)continue
  const t=max(0,min(1,((x-a)*u+(z-b)*v)/(l*l))),X=a+u*t,Z=b+v*t,r=hypot(x-X,z-Z)
  if(d<r-.03||absMismo(d,r)&&l<o.l)continue
  d=r
  let ang=atan2(-v,u)
  if(ocupa(p,X+sin(ang)*.38,Z+cos(ang)*.38,0))ang+=PI
  o={x:X,z:Z,a:ang,l,d}
 }
 return o
}
function absMismo(a,b){return Math.abs(a-b)<.03}
function entrada(q,puntos){
 const propio={1159178233:[-1384.77,-1312.91,24],1159178234:[-1449.56,-1341.66,31],1159178235:[-1285.59,-1276.63,28]}[q.residencia]
 if(propio)return {...proyectar(q.contorno,propio[0],propio[1]),ancho:propio[2],indicada:true}
 const manual=portales[q.residencia]
 let e
 if(manual)e=proyectar(q.contorno,manual.x,manual.z)
 else{
  let puntaje=Infinity
  for(const [x,z,n] of puntos){
   const p=hypot(q.x-x,q.z-z)+(n?0:5)
   if(p<puntaje){e=proyectar(q.contorno,x,z);puntaje=p}
  }
  if(!e)e=proyectar(q.contorno,q.x,q.z)
 }
 e.ancho=manual?.ancho||min(7.4,max(2.9,e.l*.68))
 e.indicada=!!puntos.length||!!manual
 return e
}
function muro(d,s){
 const {x,z,X,Z,h,frente,malla}=s
 const l=hypot(X-x,Z-z),a=atan2(z-Z,X-x)
 const n=ceil(l/(d.detalle?3.05:6)),u=(X-x)/n,v=(Z-z)/n
 const cal=s.santillana?0xf0cd97:frente?0xf0dfc3:0xd2bb9f,base=s.santillana?0xb06448:frente?0xb98764:0xba9e88
 for(let i=0;i<n;i++){
  const m=x+u*(i+.5),b=z+v*(i+.5),w=l/n+.026
  if(!d.detalle){
   d.caja(m,h*.42,b,w,h+.45,.18,a,malla?0x58726b:cal)
   continue
  }
  const y=malla?.46:h
  d.caja(m,y*.5-.21,b,w,y+.42,.21,a,cal)
  d.caja(m,y-.038,b,w,.094,.271,a,base)
  d.caja(m-u*.5,h*.5-.12,b-v*.5,.244,h+.32,.242,a,base)
  if(s.santillana){
   // Paños blancos, pilastras de terracota y albardilla clara en la 57.
   const arriba=h+.16
   d.caja(m,.49,b,w,.073,.282,a,0xf1e5d2)
   d.caja(m-u*.5,h*.5+.075,b-v*.5,.263,h+.294,.295,a,base)
   d.caja(m-u*.5,h+.263,b-v*.5,.296,.091,.335,a,0xf3eadb)
   for(const r of [.587,arriba-.243,arriba])d.caja(m,r,b,w,.042,.047,a,0xf5eee2)
   d.verja(m,(arriba+.516)/2,b,w-.232,arriba-.37,.032,a,0xf2e9dd)
   continue
  }
  if(malla){
   for(const r of [.61,h-.065])d.caja(m,r,b,w,.055,.07,a,0x425455)
   const barras=ceil(w/.19)
   for(let j=0;j<barras;j++){
    const t=(j+.5)/barras-.5
    d.caja(m+u*t,(y+h)/2,b+v*t,.036,h-y,.038,a,0x354849)
   }
  }
 }
}
function garita(d,q){
 const e=q.puerta,id=q.residencia,w=e.ancho
 if(id===968843054||id===948301982)return
 d.orientar(e.x,e.z,e.a)
 if(!d.detalle||!dibujarPorteria(id,d,w)){
  const p=w/2
  d.caja(0,1.05,-.08,w,2.32,.13,0,0x455253)
  if(d.detalle){
   const n=ceil(w/.18)
   for(let i=0;i<n;i++)d.caja((i+.5)*w/n-p,1.07,.01,.044,2.25,.065,0,0x849799)
   for(const y of [.22,1.48,2.19])d.caja(0,y,.04,w,.075,.085,0,0x2e3f44)
   for(const lado of [-1,1])d.caja(p*lado,1.23,-.05,.32,3.08,.53,0,0xc8a27d)
   d.caja(0,2.72,-.54,w+.58,.3,1.42,0,0xe7d6be)
   d.caja(0,2.955,-.54,w+.75,.19,1.55,0,0x795647)
   if(e.indicada&&w>4.8){
    d.caja(1.03-p,1.23,-1.2,2.04,2.8,2.59,0,0xd0ac88)
    d.caja(1.05-p,1.63,.15,1.75,1.07,.1,0,0x3c6470)
    d.caja(1.04-p,1.62,.24,.05,1.07,.069,0,0xaabbab)
    d.caja(1.02-p,2.71,-1.23,2.4,.24,3.1,0,0xe6dcc3)
   }
   d.aviso(0,.2,0,q.n.replace(/^Conjunto (Residencial )?/i,'').toUpperCase(),2.64,min(w,4.65))
  }
 }
 d.orientar()
}
function equipar(d,q){
 if(q.parque===405245846)return
 if(q.parque>=405245832&&q.parque<=405245838||q.parque===1155645882||q.parque===1301851298)return
 if(q.propio){decorarParque(q.parque,d);return}
 const [x,z]=[q.x,q.z]
 for(const [tipo,deporte,u,v,w,h,a] of q.objetos){
  if(tipo==='bench'){d.banca(u,v,a);continue}
  if(tipo==='fountain'){
   d.tronco(u,.32,v,1.53,1.48,.79,0xd3caba);d.tronco(u,.73,v,1.28,1.28,.04,0x57b7c4);continue
  }
  d.orientar(u,v,a)
  if(tipo==='pitch'&&w>3&&h>6){
   if(/soccer|futsal|multi/.test(deporte)){
    const r=min(w*.18,3.66),alto=min(2.43,r*.48+1.34)
    for(const s of [-1,1]){
     const m=s*h*.45
     for(const t of [-r,r])d.viga(t,0,m,t,alto,m,.078,0xf6eddb)
     d.viga(-r,alto,m,r,alto,m,.079,0xf6eddb)
     for(let t=-r;t<=r;t+=.41)d.viga(t,0,m+.8*s,t,alto,m,.017,0xc8d6cf)
    }
   }
   if(/basketball|multi/.test(deporte)){
    for(const s of [-1,1]){
     const m=s*h*.44
     d.tronco(0,1.77,m,.093,.083,3.54,0x385464);d.caja(0,3.44,m-s*.47,1.76,1.07,.1,0,0xe4e2cf)
     d.caja(0,3.14,m-s*.7,.49,.065,.45,0,0xe96239)
    }
   }
   if(/tennis|volleyball/.test(deporte)){
    const alto=deporte==='tennis'?1:2.45
    for(const t of [-.46,.46])d.tronco(w*t,alto*.5,0,.064,.06,alto+.12,0x1c6b53)
    for(let y=alto-.8;y<alto+.05;y+=.1)d.caja(0,y,0,w*.92,.023,.024,0,0xe3dfd5)
   }
  }
  if(tipo==='playground'||tipo==='fitness_station'){
   const rojo=0xe24c35
   for(const s of [-1,1])for(const t of [-1,1])d.viga(1.5*s,0,1.16*t,1.5*s,2.34,0,.09,0xffaa1f)
   d.viga(-1.72,2.34,0,1.72,2.34,0,.1,rojo)
   if(tipo==='playground')for(const u of [-.72,.72]){
    for(const s of [-.24,.24])d.viga(u+s,.51,0,u+s,2.34,0,.025,0x475556)
    d.caja(u,.48,0,.62,.115,.32,0,0x1a95ac)
   }
  }
  d.orientar()
 }
 // Elegir bordes de senderos para mobiliario estimado, nunca en el eje.
 let cupo=min(13,ceil(q.area/1800)),paso=0
 for(const p of q.senderos)for(let j=2;j<p.length&&cupo;j+=2){
  const a=p[j-2],b=p[j-1],u=p[j]-a,v=p[j+1]-b,l=hypot(u,v)
  if(l<10)continue
  const X=a+u*.5-v*2.4/l,Z=b+v*.5+u*2.4/l
  if(hypot(X-x,Z-z)<5||!ocupa(q.contorno,X,Z,0))continue
  if(q.objetos.some(o=>o[0]==='pitch'&&hypot(X-o[2],Z-o[3])<o[4]*.58))continue
  if(paso++%2)d.banca(X,Z,atan2(-v,u)+PI)
  else d.farol(X,Z)
  cupo--
 }
 if(q.rotulo){
  const [m,n,a]=q.rotulo
  d.aviso(m,n,a,q.n)
 }
}
export function prepararSectores(red,datos){
 const muros=new Map,barrios=new Map,zonas=new Map,parques=new Map,limites=new Map
 const mapa=new Map(),res=new Map(Array.from(red.residencias.values(),v=>[v.residencia,v]))
 // Tramos de cerramiento incluidos en las porterías dibujadas a mano.
 // Los portones siguen siendo privados y conservan el límite de colisión.
 const frentesDobles=new Map([
  [1001167148,[-28,19]],[1001167147,[-12,12]],
  [490951148,[-3,12.5]],[666393505,[-10.05,8.9]],[1159069170,[-11.63,8.9]],
  [732229805,[-3.15,9.09]],[732229806,[-4.56,8.2]],[670850177,[-6.98,4.04]],
  [677562762,[-9.48,3.81]],[1001167144,[-3.83,8.15]],[697896845,[-6.94,4.02]]
 ])
 for(const [osm,grado,tipo,puntos,lineas] of datos.limites){
  const q=res.get(osm)
  if(!q)continue
  const e=entrada(q,puntos)
  q.puerta=e;q.grado=grado
  indice(barrios,q,q.contorno,14)
  if(portales[osm]&&osm!==968843054){
   q.vistaAcceso={x:q.x,z:q.z,a:atan2(e.x-q.x,q.z-e.z)}
  }
  for(const t of lineas){
   const p=metros(t)
   for(let j=2;j<p.length;j+=2){
    const x=p[j-2],z=p[j-1],X=p[j],Z=p[j+1],l=hypot(X-x,Z-z)
    if(l<.025)continue
    const n=ceil(l/3.05),u=(X-x)/n,v=(Z-z)/n
    const h=grado===2?1.52:2.02
    for(let b=0;b<n;b++){
     const m=x+(b+.5)*u,f=z+(b+.5)*v
     if(publica(red,m,f,.46))continue
     const dx=m-e.x,dz=f-e.z,dist=hypot(dx,dz)
     const hueco=Math.abs(dx*cos(e.a)-dz*sin(e.a))<e.ancho*.5&&Math.abs(dx*sin(e.a)+dz*cos(e.a))<2.6
     const frente=dist<24
     const s={x:x+b*u,z:z+b*v,X:x+(b+1)*u,Z:z+(b+1)*v,h,frente,malla:tipo==='fence'||grado===2||frente}
     if(osm===677562762){s.santillana=true;s.malla=true}
     indice(limites,s,[s.x,s.z,s.X,s.Z],2.4)
     // La pared con juntas de Vizcaya se prolonga hasta el giro de la
     // entrada. Se conserva la colisión del borde y se omite la reja superpuesta.
     if(osm===490951148){
      const lado=dx*cos(e.a)-dz*sin(e.a),fondo=dx*sin(e.a)+dz*cos(e.a)
      if(lado>11.43&&lado<12.32&&fondo>=0&&fondo<8.7)continue
     }
     // La fachada de la 49C entre Mykonos y Skorpio tiene cerramiento
     // propio de extremo a extremo. Se conserva el límite privado ya
     // registrado, incluidas las otras tres caras de cada lote.
     if(osm===1002707837||osm===1002707838){
      const frente=.903*(f+1041.2)-.429*(m+3559)
      if(Math.abs(frente)<.42&&Math.abs(u)>Math.abs(v))continue
     }
     // El acceso de Bijao cruza la esquina en diagonal.
     if(osm===1002707834&&(m+3608.8)*-.889+(f+1348.3)*-.457>10.9)continue
     // La reja y el basamento de Central Park tienen su propio borde.
     // El límite privado sigue activo, sin el segundo paño a través del sótano.
     if(osm===696277613&&m>-2790.5&&m< -2757&&Math.abs(f+2170.24-(m+2771.9)*.276)<1.4)continue
     const tramo=frentesDobles.get(osm)
     if(tramo){
      const eje=dx*cos(e.a)-dz*sin(e.a)
      if(eje>=tramo[0]&&eje<=tramo[1]&&Math.abs(dx*sin(e.a)+dz*cos(e.a))<1.41)continue
     }
     if(hueco||osm>=1159178233&&osm<=1159178235&&dist<e.ancho*.5||osm===968843054&&m>=-3881&&m<=-3844&&Math.abs(f-84.2-(m+3880)*.068)<4||osm===948301982&&f> -559)continue
     indice(muros,s,[s.x,s.z,s.X,s.Z],.01)
    }
   }
  }
 }
 for(const q of red.residencias.values())indice(mapa,q,q.contorno,0)
 const cancha=red.suelos?.get(-15005)?.some(t=>t.osm===680648928)
 const cancha51=hayCancha51B(red)
 const lista=datos.parques.slice()
 if(cancha&&!lista.some(t=>t[0]===680648928))lista.push(crearParqueVilla())
 if(cancha51&&!lista.some(t=>t[0]===idCancha51B))lista.push(crearCancha51B())
 for(const [osm,n,p,inicio,acceso,objetos,sendas,area] of lista){
  const contorno=metros(p),[x,z,X,Z]=llegadasParque[osm]||inicio,id='parque-'+(nombres.get(osm)||osm)
  const r=caja(contorno),calle=red.cerca(acceso[0],acceso[1],1,250)||red.cerca(x,z,1,1400)||red.cerca(x,z,1,3000)
  const q={id,n:n||tr('Parque')+' · '+red.barrio(x,z),parque:osm,contorno,objetos,senderos:sendas.map(metros),
   x,z,a:atan2(X-x,z-Z),aPie:true,elevacion:-.035,area,propio:parquesPropios.includes(osm),calle,
   edificio:{x:(r.x+r.X)*.5,z:(r.z+r.Z)*.5,h:12,ancho:max(r.X-r.x,r.Z-r.z),nombre:n||tr('Parque')}}
  if(osm===idCancha51B){q.propio=true;q.perspectivas=vistasCancha51B();q.radio=112}
  if(osm===680648928){q.propio=true;q.perspectivas=vistasVilla();q.radio=160}
  q.dir=red.barrio(x,z)+' · '+area.toLocaleString('es-CO')+' m²'
  if(n&&area>370&&!q.propio){
   const e=proyectar(contorno,...acceso)
   const u=e.x-2.2*sin(e.a),v=e.z-2.2*cos(e.a)
   if(ocupa(contorno,u,v,0)&&!publica(red,u,v,2)&&hypot(x-u,z-v)>3)q.rotulo=[u,v,e.a]
  }
  parques.set(id,q)
  indice(zonas,q,contorno,12);indice(mapa,q,contorno,0)
 }
 function crear(i,j,detalle){
  const k=i*1000+j
  const frentes=red.frentesNorte?.get(k)
  if(!barrios.has(k)&&!zonas.has(k)&&!muros.has(k)&&!frentes)return
  const d=tallerUrbano(i,j,detalle)
  for(const s of muros.get(k)||[])muro(d,s)
  for(const q of barrios.get(k)||[])if(!q.accesoPropio)garita(d,q)
  for(const q of zonas.get(k)||[]){
   if(q.parque===680648928)dibujarVillaSantos(d)
   else if(q.parque===idCancha51B)dibujarCancha51B(d)
   else if(detalle)equipar(d,q)
  }
  if(frentes)for(const q of frentes){d.orientar();q.dibujar(d)}
  return d.terminar()
 }
 function en(x,z,soloParque=false){
  const lista=(soloParque?zonas:mapa).get(clave(x,z))
  if(lista)for(const q of lista)if(ocupa(q.contorno,x,z,0))return q
 }
 function bloqueo(x,z,r,y=0,tipo){
  if(red.solidosNorte?.(x,z,r,y))return true
  if(tipo&&tipo!=='pie'&&y<5.1&&dentroPlaza(x,z))return true
  if(cancha51&&barrera51B(x,z,r,y))return true
  if(cancha&&barreraVilla(x,z,r,y))return true
  if(y>3.1)return false
  const k=clave(x,z),bordes=limites.get(k)
  if(bordes)for(const b of bordes)if(y<b.h&&distancia(x,z,b.x,b.z,b.X,b.Z)<(r+.11)**2)return true
  if(tipo&&tipo!=='pie'&&tipo!=='bici'&&y<1.1){
   if(publica(red,x,z,.36))return false
   if(en(x,z)?.interiorPeatonal)return true
   const q=en(x,z,true)
   if(q)return true
   for(const s of red.calles.get(k)||[])if(s.privado&&!s.soloBus&&s.barrera&&distancia(x,z,s.a.x,s.a.z,s.b.x,s.b.z)<(max(1,s.an*.5)+.25)**2)return true
  }
  return false
 }
 function textura(g,k,trazar){
  for(const q of zonas.get(k)||[]){
   g.beginPath();trazar(g,q.contorno);g.fillStyle=q.parque%2?'#84a54e':'#81a353';g.fill()
   g.save();g.clip()
   g.lineJoin=g.lineCap='round'
   for(const p of q.senderos){
    g.beginPath();g.moveTo(p[0],p[1])
    for(let j=2;j<p.length;j+=2)g.lineTo(p[j],p[j+1])
    g.strokeStyle='#cfb285';g.lineWidth=2.72;g.stroke()
    g.strokeStyle='#ead2ab';g.lineWidth=2.23;g.stroke()
   }
   if(q.parque===idCancha51B)pintarCancha51B(g)
   if(q.parque===680648928)pintarJuegosVilla(g)
   if(q.parque===405245846)pintarRaquetas(g,q.objetos)
   g.restore()
  }
 }
 red.parques=parques
 red.sectores={crear,bloqueo,en,textura,mapa,zonas,limites}
 return red.sectores
}
