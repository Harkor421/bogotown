import {alzadoMarisol} from './villaMarisol.js'
import {alzadoIpanema} from './ipanema.js'
import {luzPatio,reflejoLocal,uniformesReflejos} from './reflejoLocal.js'
import {vanosNorte} from './vanosNorte.js'
import {detalleRiomar} from './casasRiomar.js'
import {alzadoPorteria} from './porteriaFirenze.js'
import {alzadoMirador} from './miradorCaribe.js'
import {alzadoFirenze} from './firenze.js'
import {alzadoPlaza} from './miramarPlaza.js'
import {vestirSucursal} from './sucursalesCalle.js'
import {alzadoMakro} from './makro.js'
import {alzadoBanco,bancoRepublica} from './bancoRepublica.js'
import {alzadoLadera} from './alzadoLadera.js'
import {cota,pasoBorde} from './terreno.js'
import {materialPlacas,mallaPlacas} from './placas.js'
import {detalleCasa,materialVisto,paredVista} from './casas.js'
import {dosAguas} from './cubiertas.js'
import {crearRosario,alturaRosario} from './rosario.js'
import {alzadoCentro,edificioCentro} from './frentesCentro.js'
import {alzadoBarrioAbajo,alturaBarrioAbajo} from './barrioAbajo.js'
import {crearMuseoCaribe} from './museoCaribe.js'
import {alzadoOficina} from './oficinas.js'
import {formatoTienda,supermercado} from './supermercados.js'
import {crearAduana} from './aduana.js'
import {crearParqueaderoVilla} from './parqueaderoVilla.js'
import {crearIbis} from './ibis.js'
import {crearPlazaIntendencia} from './plazaIntendencia.js'
import {crearHotelesColombia,alturaHotel} from './hotelesColombia.js'
import {crearAmericano} from './americano.js'
import {crearVillaCountry} from './villaCountry.js'
import {crearMiramar} from './miramar.js'
import {crearHotel} from './hampton.js'
import {crearOtros,alturaOtro} from './masCentros.js'
import {esTorre,crearTorres} from './torres.js'
import {crearUnico} from './unico.js'
import {alturaCentro,revestir} from './calle30.js'
import {paleta,rotulos} from './avisos.js'
import {crearLocales,esLocal} from './locales.js'
// El atlas y las mallas se dibujan aquí, sin bajar fotos, modelos ni fuentes.
// 32 paños de 512 × 256. El borde de 8 px evita que se mezclen en los mipmaps.
const ANCHO = 496, ALTO = 240;
const PINTURAS = ['#a5dccc','#ffe2b6','#f1e9d8','#efabab','#95d3d3','#f7dfcb'];
const ZOCALOS = ['#40867d','#b86b53','#798d96','#a35062','#397987','#ad755d'];
// Los paños identifican la actividad. Cada rótulo procede de una ficha real.
const INTERIORES = [
 ['#76234f','#ff74bc','#48ffea'],['#125766','#58ffdc','#a7f4ff'],
 ['#853849','#ffc578','#ff73b2'],['#31385f','#ffd666','#ff7a53'],
 ['#136967','#ffdf80','#71ffdf'],['#2c275b','#54ecff','#ff5c96'],
 ['#306145','#beff74','#ffdb6e'],['#543a80','#ff86d4','#66ecff']
]
const ESCAPARATE = new Map(Object.entries({
 convenience:14,supermarket:14,kiosk:14,pharmacy:15,chemist:15,bakery:16,
 hardware:17,doityourself:17,fast_food:18,cafe:18,restaurant:18,
 hairdresser:19,greengrocer:20,florist:20,ice_cream:21
}))

function dados(semilla) {
  let estado = semilla | 0;
  return () => {
    estado = (estado + 0x6d2b79f5) | 0;
    let v = Math.imul(estado ^ estado >>> 15, 1 | estado);
    v ^= v + Math.imul(v ^ v >>> 7, 61 | v);
    return ((v ^ v >>> 14) >>> 0) / 4294967296;
  };
}

function pintarAtlas(T) {
  function lienzo(lado) {
    const c = typeof document !== 'undefined'
      ? document.createElement('canvas') : new OffscreenCanvas(lado, lado);
    c.width = c.height = lado;
    return c.getContext('2d', {alpha:lado===2048});
  }
  const p = lienzo(2048), luz = lienzo(1024);
  // El alfa del color se dedica al pulido. Se comienza opaco incluso
  // en los bordes de los recortes. La emisión conserva su lienzo opaco.
  p.fillStyle='#ffffff'
  p.fillRect(0,0,2048,2048)
  const azar = dados(8019), grano=dados(380953);
  const uno = lista => lista[(azar()*lista.length)|0];
  function rect(x,y,w,h,color,ctx=p) {
    ctx.fillStyle = color;
    ctx.fillRect(x,y,w,h);
  }
  function degradar(x,y,w,h,colores,horizontal=false,ctx=p) {
    const d = ctx.createLinearGradient(x,y,horizontal?x+w:x,horizontal?y:y+h);
    colores.forEach((c,i) => d.addColorStop(i/(colores.length-1),c));
    rect(x,y,w,h,d,ctx);
  }
  function circulo(x,y,r,c,ctx=p) {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(x,y,r,0,Math.PI*2);
    ctx.fill();
  }
  // Las penumbras se hornean en la misma textura de las ventanas.
  function resplandor(x,y,rx,ry,color) {
    luz.save();
    luz.translate(x,y);luz.scale(rx,ry);
    const d=luz.createRadialGradient(0,0,0,0,0,1);
    d.addColorStop(0,color+'cb'); d.addColorStop(.42,color+'50'); d.addColorStop(1,color+'00');
    rect(-1,-1,2,2,d,luz);
    luz.restore();
  }
  // El vidrio, sus perfiles y sus persianas comparten una sola textura.
  // El color del paño se mantiene. La carpintería opaca que pintamos
  // después anula la reflectancia precisamente donde cubre el vidrio.
  function pulido(x,y,w,h,cantidad){
    p.save()
    p.globalCompositeOperation='destination-out'
    rect(x,y,w,h,'rgba(0,0,0,'+cantidad+')')
    p.restore()
  }
  function veta(x,y,w,h){
    for(let k=0;k<18;k++){
      const a=x+grano()*w
      rect(a,y+grano()*h*.26,.55+grano()*.82,h*(.45+grano()*.24),k%2?'#21140b28':'#e9c99824')
    }
  }
  function mancha(x,y,w,h,alpha=.15){
    degradar(x,y,w,h,['rgba(46,37,28,0)','rgba(46,37,28,'+alpha+')'])
    for(let i=0;i<Math.ceil(w/9);i++){
      const b=grano()*w
      const k=h*(.03+grano()*.78)
      rect(x+b,y+h-k,Math.min(w-b,grano()*5+.3),k,'#5534180e')
    }
  }
  function sombra(x,y,w,h,alpha=.47) {
    degradar(x,y,w,h,['rgba(21,18,19,'+alpha+')','rgba(38,24,15,0)']);
  }
  function listones(x,y,w,h,separacion,madera=false) {
    for (let j=y; j<y+h-2; j+=separacion) {
      rect(x,j,w,1,madera?'#ffe2b04f':'#ffffff87');
      rect(x,j+separacion-2,w,2,madera?'#321e1bd6':'#242e3882');
    }
  }
  function ladrillos(x,y,w,h,base) {
    rect(x,y,w,h,base);
    for(let j=0; j<h; j+=10) {
      rect(x,y+j,w,1,'#faefcf6e');
      for(let i=(j%20?15:0); i<w; i+=30) {
        rect(x+i,y+j,1,10,'#fbf3daa1');
        const a=Math.min(29,w-i)
        rect(x+i,y+j+1,a,8,uno(['#22160d14','#fff0c810','#0b0c1109','#160f0b1c']))
        rect(x+i+1,y+j+1,a-.8,.65,'#ffe4ba47')
        rect(x+i+1,y+j+8.5,a-.8,.63,'#411f1637')
        if(grano()>.73)rect(x+i+2,y+j+2,a*.49,1.37,'#5c312325')
      }
    }
  }
  function reja(x,y,w,h,tono='#e7e4dc',paso=11) {
    for(let i=x+paso; i<x+w-2; i+=paso) {
      rect(i+1,y+2,2,h,'#191c24b0');
      rect(i,y,2,h,tono);
    }
    for(const j of [y+2,y+h*.49,y+h-5]) {
      rect(x,j+2,w,3,'#15212baa');
      rect(x,j,w,3,tono);
    }
  }
  function ventana(x,y,w,h,cuerpos=2,protegida=false,vidrio=false) {
    const marco = vidrio?'#374551':'#edebe2';
    rect(x-5,y-5,w+10,h+12,'#22313561');
    rect(x-3,y-3,w+6,h+6,marco);
    sombra(x-4,y+h+5,w+8,10,.38);
    const paso=w/cuerpos;
    for(let i=0; i<cuerpos; i++) {
      const X=x+i*paso, W=paso-2;
      let reflejo = vidrio?uno(['#78a9bf','#85b5c4','#aad1dc']):uno(['#628190','#60838f','#91acb0']);
      degradar(X,y,W,h,[reflejo,vidrio?'#527a8f':'#3b525d','#1b2d34','#38444b']);
      let abierto=0,persiana=0;
      if(azar()>.47) {
        abierto = azar()*.75+.18;
        rect(X,y,W*abierto,h,'#c2b9a972');
        for(let b=1;b<W*abierto-3;b+=6) rect(X+b,y,3,h,'#f2ead733');
      }
      if(azar()>.7) {
        persiana=h*(.22+azar()*.6);
        rect(X,y,W,persiana,'#cccac0');
        listones(X,y,W,persiana,5);
      }
      if(azar()>.22) {
        const tono=uno(['#ffdd94','#b6e6eb','#ffba7c','#ffcf9a']);
        degradar(X+1,y+3,W-2,h-5,[tono,'#bd8464','#5a3c36','#251f22'],false,luz);
        if(abierto){
          rect(X+1,y+3,W*abierto,h-5,'#442c2c70',luz);
          for(let b=2;b<W*abierto-3;b+=7)rect(X+b,y+3,2,h-6,'#311c2066',luz);
        }
        if(persiana){
          rect(X,y,W,persiana,'#1015278f',luz);
          for(let b=2;b<persiana;b+=6)rect(X,y+b,W,2,'#110e1b85',luz);
        }
        if(i%3===1&&h>66){
          // Una lámpara suspendida y el perfil del sofá detrás del cristal.
          rect(X+W*.63,y+3,2,h*.21,'#2a232b',luz);
          resplandor(X+W*.63,y+h*.22,W*.42,h*.31,tono);
          rect(X+W*.51,y+h*.22,W*.24,4,'#fff0c4',luz);
          rect(X+W*.2,y+h*.74,W*.77,h*.23,'#251f247f',luz);
        }
      }
      // La sombra en las jambas se desvanece hacia el centro.
      degradar(X,y,Math.min(6,W*.18),h,['#0d1c28a6','#111e2d00'],true)
      rect(X,y+h-3,W,3,'#17243776')
      pulido(X+1,y+.6,W-1.5,h-1.5,vidrio ? .69 : .45)
      rect(X,y,2,h,'#15253299');
      rect(X+W,y,2,h,marco);
      rect(X+W-.5,y,.6,h,'#f1fffc77')
      sombra(X,y,W,15,.49);
    }
    if(protegida) {
      reja(x-1,y,w+2,h,'#dad9ce',10);
      for(let j=9;j<w;j+=10)rect(x+j,y,2,h,'#101423bf',luz);
      rect(x,y+h*.49,w,3,'#101423bf',luz);
    }
    if(!vidrio) {
      rect(x-7,y+h+2,w+14,5,'#f3f0e7');
      rect(x-7,y+h+7,w+14,2,'#65594d78');
    }
  }
  function aire(x,y) {
    rect(x+3,y+5,44,29,'#221c1282');
    rect(x,y,44,29,'#b2b8b7');
    rect(x,y,43,26,'#e0ded4');
    circulo(x+14,y+13,11,'#51575a');
    for(let i=0;i<7;i++) rect(x+3,y+4+i*3,22,1,'#b4bab7');
    circulo(x+14,y+13,3,'#b7bcb9');
    rect(x+30,y+4,10,4,'#657f8d');
    rect(x+30,y+10,9,2,'#bbbdb9');
  }
  function mata(x,y,escala=1) {
    p.save();
    p.translate(x,y);
    p.scale(escala,escala);
    rect(-12,-19,24,19,'#98543c');
    rect(-14,-22,28,5,'#c47b4f');
    for(let i=0;i<20;i++) {
      p.fillStyle=uno(['#304a30','#52763c','#7da456','#678246','#9ab957']);
      p.beginPath();
      p.ellipse(azar()*34-17,-21-azar()*25,3+azar()*3,6+azar()*8,azar()*2.6-1.3,0,Math.PI*2);
      p.fill();
    }
    p.restore();
  }
  function casa(i) {
    const c=PINTURAS[i], z=ZOCALOS[i], rejaOscura=i%2?'#484e50':'#eeede1';
    rect(-8,-8,512,256,c);
    rect(0,183,ANCHO,57,z);
    rect(0,179,ANCHO,4,'#fffaf0');
    rect(0,224,ANCHO,16,'#868583');
    if(i===2||i===5) ladrillos(0,22,163,199,i===2?'#a77c58':'#b38b67');
    // Garaje, vano retranqueado y portón.
    rect(14,47,169,180,'#4f4e47');
    rect(20,54,157,170,i%2?'#7a553c':'#d2d3cb');
    listones(20,54,157,167,8,Boolean(i%2));
    rect(19,62,158,26,'#28343a');
    reja(19,61,158,28,rejaOscura,12);
    rect(97,54,3,170,'#232a31a8');
    sombra(17,53,164,23);
    rect(190,52,84,175,'#554f45');
    rect(195,58,73,166,i%3===1?'#6e4c35':'#534038');
    listones(195,58,73,160,13,true);
    rect(201,64,61,32,'#233540');
    reja(201,64,61,32,'#b9bcaf');
    rect(255,131,3,33,'#efe8d4');
    rect(256,133,1,33,'#fcfcfa');
    rect(274,82,24,12,'#214657');

    // Cierres y desgaste en la zona que se reutiliza en las casas 3D.
    for(const a of [25,102])veta(a,94,69,122)
    for(const a of [20,171])for(const b of [101,157,200]){
      rect(a,b,6,9,'#323434');rect(a+1,b+1,4,6,'#929491')
    }
    for(const a of [92,102]){
      rect(a,141,4,21,'#151e27');rect(a,142,1.6,17,'#b1b7af')
    }
    mancha(20,190,157,32)
    veta(196,99,69,121)
    for(const a of [199,230]){
      rect(a,104,30,103,'#271f1b57')
      rect(a+1,106,27,100,'#d59f672e')
      rect(a+2,107,24,98,'#291b14a6')
      rect(a+3,109,22,95,i%3===1?'#794f34':'#594034')
      veta(a+4,110,19,93)
    }
    rect(252,138,10,30,'#292720')
    rect(253,139,8,26,'#a99166')
    circulo(256.5,147,3.91,'#423b33')
    circulo(256,146,2.68,'#e7d4ae')
    rect(256,155,1.37,4.46,'#1f211f')
    // Citófono, pulsador y rejilla, sin números de puerta inventados.
    rect(278,124,12,21,'#615f53')
    rect(279,125,10,18,'#b0aea3')
    for(let j=0;j<4;j++)rect(281,127+2*j,6,.84,'#383e40')
    circulo(284,139,1.88,'#2d393b')
    ventana(309,65,150,91,3,true);
    if(i%3===0) aire(408,24);
    if(i%3===1) {
      rect(298,153,174,52,'#e8dcc2');
      for(let j=0;j<5;j++) mata(319+j*31,168,.75);
      rect(298,159,175,10,'#f8f3dc');
    } else {
      mata(309,222,1.3);
      mata(452,223,.88);
    }
    for(const X of [0,182,480]) {
      rect(X,21,12,206,'#f8f1dd');
      rect(X+12,22,4,206,'#53331d3f');
    }
    rect(-8,0,512,21,'#faf8ee');
    rect(-8,16,512,5,z);
    sombra(-8,21,512,38,.54);
    rect(185,221,92,6,'#cfcbc0');
    rect(179,228,102,6,'#e1ded6');
    rect(207,40,26,5,'#fffad8');
    resplandor(220,50,71,83,'#ffb25b');
    rect(207,40,26,5,'#ffe4a0',luz);
    if(i%2)degradar(204,65,56,28,['#d49350','#654737'],false,luz);
  }
  function tienda(i) {
    const [fondo,letra,acento]=INTERIORES[i];
    rect(-8,-8,512,256,'#ddd5c5');
    rect(0,168,ANCHO,68,fondo);
    rect(22,65,452,160,'#202529');
    for(let a=0;a<3;a++) {
      if(a===1) continue;
      const inicio=26+a*151;
      for(let f=0;f<5;f++) {
        const Y=97+f*22;
        for(let j=0;j<14;j++) {
          const h=azar()*10+7;
          rect(inicio+10*j,Y-h,8,h,uno(['#9f5331','#cb9a47','#bdada0','#945744','#5c8758','#567385']));
        }
        rect(inicio,Y,139,3,'#e4d4ae');
        rect(inicio,Y+3,139,4,'#17171a');
      }
      rect(inicio,77,139,129,'#354d5975');
      degradar(inicio+2,76,134,122,[acento,'#95654a','#4d3028'],false,luz);
      for(let j=0;j<3;j++) {
        rect(inicio+j*46,78,3,127,'#9daba9');
        rect(inicio+j*46,78,3,127,'black',luz);
      }
      rect(inicio,172,138,49,fondo);
      rect(inicio,172,138,49,'black',luz);
      // La vitrina se distingue por el producto, incluso con el aviso fuera de cuadro.
      if(i===2||i===4||i===6){
        rect(inicio+2,86,135,85,'#4d342c');
        rect(inicio+2,86,135,85,'#382226',luz);
        for(let f=0;f<3;f++){
          const y=103+f*26;
          rect(inicio+2,y+7,135,4,'#deba8a');
          rect(inicio+2,y+7,135,3,'#ae7954',luz);
          for(let j=0;j<6;j++){
            const x=inicio+13+j*22;
            const color=i===6?['#b1cc48','#e75642','#f79b27'][f]:(i===2?'#e0a459':'#df933f');
            for(const ctx of [p,luz]){
              ctx.fillStyle=ctx===p?color:color+'a6';
              ctx.beginPath();ctx.ellipse(x,y,9,i===2?5:8,-.29,0,Math.PI*2);ctx.fill();
            }
          }
        }
      }
      if(i===5||i===7){
        degradar(inicio+2,81,135,90,['#a6d3d8','#526f88','#263143']);
        degradar(inicio+2,81,135,90,[acento,'#542d55','#29233e'],false,luz);
        for(const ctx of [p,luz]){
          const x=inicio+68;
          if(i===5){
            rect(x-39,96,78,51,'#262138',ctx);
            rect(x-35,100,70,43,'#64a8b8',ctx);
            rect(x-19,127,38,30,'#4b2432',ctx);
            rect(x-4,157,8,14,'#242737',ctx);
            for(const l of [-32,27])rect(x+l,101,4,38,'#ffe1bb',ctx);
          }else{
            for(const [j,c] of ['#ff9766','#68eadf','#fb89bd'].entries()){
              circulo(x-29+j*29,123,14,c,ctx);
              rect(x-42+j*29,137,27,9,'#f9ca84',ctx);
            }
            rect(x-50,146,100,7,letra,ctx);
          }
        }
      }
      if(i===1&&a===0){
        resplandor(inicio+69,131,62,47,'#43ffd2');
        for(const ctx of [p,luz]){
          rect(inicio+40,122,58,17,'#91ffe4',ctx);
          rect(inicio+60,102,17,57,'#91ffe4',ctx);
        }
      }
      // Vidrio delante de los productos y marcos oscuros independientes.
      pulido(inicio+1,78,137,93,.49)
      for(let j=0;j<3;j++){
        rect(inicio+46*j,78,2.4,94,'#37484c')
        rect(inicio+46*j+1,78,.9,94,'#a7b8b8')
      }
      rect(inicio,167,138,3,'#c8cdc9')
      rect(inicio,170,138,2,'#323d40')
      if(i===6) for(let k=0;k<4;k++) mata(inicio+17+k*31,207,.75);
    }
    rect(170,78,6,148,'#ece5d8');
    rect(320,78,6,148,'#ece5d8');
    degradar(176,80,144,141,['#473f37','#192125','#1c2022','#796d5d']);
    rect(180,83,136,129,'#593414',luz);
    rect(187,87,124,4,'#e2e4db');
    resplandor(248,95,83,91,acento);
    rect(187,87,124,4,'#fffbd4',luz);
    // Local visto a través de una doble puerta. El pavimento converge
    // hacia el mostrador. Las baldosas siguen visibles al anochecer.
    for(const ctx of [p,luz]){
      const dia=ctx===p
      degradar(178,163,140,58,dia?['#413c36','#85796b','#a99277']:['#49392e','#755036','#211d17'],false,ctx)
      for(const a of [177,201,224,248,272,295,318]){
        for(let j=0;j<15;j++){
          const x=248+(a-248)*(.28+j*.048)
          rect(x,162+j*4,1.44,4.2,'#302d2a69',ctx)
        }
      }
      for(const y of [164,168,175,185,201,218])rect(178,y,141,1.3,'#37322d96',ctx)
      rect(188,125,83,39,dia?'#3e3028':'#392321',ctx)
      rect(190,130,79,29,dia?'#76513a':'#483124',ctx)
      for(let k=0;k<8;k++)rect(194+k*10,130,1.3,29,'#2019157c',ctx)
      rect(184,123,90,4,dia?'#c2b69c':'#e5b97c',ctx)
      rect(205,114,20,9,'#1e2828',ctx)
      rect(207,115,16,5,dia?'#3c605c':'#70b3a0',ctx)
      for(const x of [197,246,292]){
        rect(x,92,1.6,14,'#201e1a',ctx)
        rect(x-6,105,13,5,dia?fondo:'#ead19f',ctx)
        rect(x-4,110,9,1.8,'#ffe8ae',ctx)
      }
    }
    rect(178,92,141,130,'#1935423e')
    pulido(179,93,138,128,.58)
    for(const a of [178,247,315]){
      rect(a,91,3.6,131,'#42494b')
      rect(a,91,1.14,131,'#dce3db')
      rect(a,91,3.6,131,'#11171f',luz)
    }
    for(const a of [238,256]){
      rect(a,143,3.38,31,'#d4d5ca')
      rect(a+2,143,1.12,31,'#434d51')
      rect(a,143,3.38,31,'#18232b',luz)
    }
    rect(167,222,161,6,'#cac6b9');
    rect(0,0,ANCHO,70,'#dad7d0');
    sombra(0,70,ANCHO,45,.71);
    for(let j=0;j<6;j++) {
      rect(j*3,74,1,144,'#62676a');
      rect(ANCHO-j*3,74,1,144,'#62676a');
    }
  }
  function lobby(i) {
    if(i===22) ladrillos(-8,-8,512,256,'#a7745d');
    else rect(-8,-8,512,256,'#dddcd2');
    rect(55,26,386,204,'#46515a');
    ventana(64,38,367,181,7,false,true);
    // Guarda horizontal esmerilada y franjas de señalización del paño.
    rect(66,142,362,14,'#c3d5d499')
    rect(66,159,362,2,'#eeefe58e')
    rect(198,33,103,192,'#6c7778');
    ventana(204,44,91,174,2,false,true);
    rect(244,114,3,49,'#e4dfcf');
    rect(254,114,3,49,'#e4dfcf');
    for(const x of [41,306,438]) {
      rect(x,25,18,205,'#e6e1d4');
      rect(x+18,25,5,205,'#5a615d70');
    }
    rect(60,169,125,56,'#c4c2b8');
    for(let m=0;m<4;m++) mata(76+m*30,185,.92);
    rect(59,174,126,8,'#eae8dc');
    rect(-8,0,512,26,'#f5f1e7');
    sombra(-8,26,512,48,.7);
    const acento=i===22?'#ffbd83':'#67eddb';
    rect(62,172,122,53,'#120e16',luz);
    for(const X of [50,315,447]){
      rect(X-8,25,18,205,'#121525',luz);
      resplandor(X,72,37,82,acento);
      rect(X-2,41,4,48,acento,luz);
      rect(X-2,41,4,48,'#fff9e1');
    }
    rect(199,29,102,4,acento,luz);
    rect(244,114,3,49,'#282633',luz);
    rect(254,114,3,49,'#282633',luz);
  }
  function superior(i) {
    rect(-8,-8,512,256,i===27?'#d1c6b3':'#eeeae0');
    if(i===25) ladrillos(-8,-8,512,256,'#bd846b');
    if(i===30 || i===26) {
      ventana(3,2,490,215,6,false,true);
      rect(0,217,ANCHO,23,i===30?'#586777':'#e6e6dc');
      if(i===26) {
        for(const x of [0,240,480]) rect(x,0,17,ALTO,'#f7f5ee');
        rect(0,208,ANCHO,17,'#f7f5ee');
      }
    } else if(i===28 || i===29) {
      ventana(26,21,445,198,6,false,true);
      if(i===29) {
        rect(0,0,115,ALTO,'#8b674e');
        rect(0,0,115,ALTO,'black',luz);
        for(let x=4;x<114;x+=8) rect(x,1,2,ALTO,'#61422d');
      }
      mata(440,219,1.8);
      rect(4,146,488,72,'#6aafb7a6');
      rect(4,146,488,72,'#24374ab0',luz);
      reja(4,143,488,77,'#c6d4d3',82);
      rect(-8,218,512,22,'#e8e8de');
      rect(-8,217,512,4,'#fffdf4');
      sombra(0,0,ANCHO,72,.68);
    } else {
      if(i===27) {
        rect(0,0,197,240,'#646971');
        listones(0,0,197,240,13);
      }
      ventana(30,45,142,113,2,i===24);
      ventana(252,45,208,113,3,i===24);
      if(i===24 || i===25) aire(187,136);
      if(i===31) {
        rect(11,19,469,12,'#fbf8ed');
        sombra(11,31,469,32);
      }
      rect(0,222,ANCHO,18,i===25?'#956348':'#ebeae5');
      rect(0,221,ANCHO,3,'#ffffffaa');
    }
    sombra(0,0,ANCHO,19,.36);
  }
  function acabado(i) {
    if(i===0) {
      // La primera celda guarda revoque de grano fino. Los identificadores
      // 0 y 32 siguen devolviendo blanco en el shader para colores macizos.
      rect(-8,-8,512,256,'#faf9f7')
      for(let j=0;j<5100;j++){
        const u=grano()*496,v=grano()*240
        rect(u,v,grano()*1.8+.6,grano()*1.5+.6,j%2?'#ffffff7f':'#6547362d')
      }
      for(let j=0;j<46;j++)sombra(492*grano(),0,1+grano()*3,7+grano()*62,.061)
      sombra(0,0,496,15,.145)
      mancha(0,189,496,51,.174)
      return
    }
    if(i===7){
      // Lámina ondulada neutra para las categorías mixtas del registro municipal.
      rect(-8,-8,512,256,'#c3bab0')
      for(let j=-8;j<504;j+=16)
        degradar(j,-8,16,256,['#999594','#d4d0c9','#d2cdc7','#a5a39c'],true)
      for(let j=0;j<240;j+=80){
        rect(-8,j,512,3,'#261f1838')
        for(let x=5;x<496;x+=80)circulo(x,j+8,1.75,'#574e4c')
      }
      return
    }
    rect(-8,-8,512,256,'#dddcd3');
    if(i===1) {
      for(let j=0;j<4;j++) {
        rect(j*124,0,2,ALTO,'#5b5e612e');
        rect(j*124+2,0,2,ALTO,'#ffffff36');
      }
      for(let j=0;j<16;j++){
        const a=14+31*j
        const u=a+grano()*8
        sombra(u,0,2+grano()*3,15+grano()*99,.14)
        for(const b of [20,207]){
          circulo(a,b,1.56,'#f0ebdf')
          circulo(a,b-.62,1.36,'#837e7690')
        }
      }
      mancha(0,187,496,39,.19)
      rect(0,225,ANCHO,15,'#898e8a');
      sombra(0,0,ANCHO,25,.31);
    } else if(i===2) {
      rect(-8,-8,512,256,'#b5b3ab');
      for(let j=0;j<4;j++)
        for(let k=0;k<2;k++) {
          rect(j*124,k*120,124,120,'#928c82');
          rect(j*124+1,k*120+1,122,118,uno(['#bfbdb4','#c4c2bb','#b7b5af']));
        }
    } else if(i===3 || i===4) {
      const teja = i===3, paso=teja?18:12;
      for(let j=-8;j<504;j+=paso)
        degradar(j,-8,paso,256,teja?['#9d4a2e','#db8c62','#b45e3a','#793c2b']:['#afb7b8','#d4dbdc','#c6c8c6','#727e87'],true);
      for(let k=0;k<240;k+=teja?27:109) {
        rect(-8,k,512,2,'#27100855');
        rect(-8,k+2,512,1,'#fdfada80');
      }
    } else if(i===5) {
      rect(0,173,ANCHO,67,'#777f80');
      rect(24,34,448,202,'#657e91');
      listones(24,33,448,201,7);
      rect(24,35,448,13,'#1e343e');
      reja(24,36,448,12,'#6d7884',19);
      for(const x of [8,473]) {
        rect(x,34,15,204,'#424337');
        for(let j=117;j<230;j+=19) rect(x,j,15,9,'#f4bf41');
      }
      sombra(14,27,467,41,.59);
    } else {
      for(let j=0;j<ANCHO;j+=8) {
        rect(j,0,3,ALTO,'#8793984f');
        rect(j+3,0,2,ALTO,'#ffffff66');
      }
      ventana(38,35,420,34,9);
      rect(0,154,ANCHO,86,'#a2a5a1');
      rect(0,164,ANCHO,6,'#d9d5cb');
    }
  }
  // Una sola pasada por paño. Las luces comparten UV a mitad de resolución.
  for(let i=0;i<32;i++) {
    for(const ctx of [p,luz]) {
      ctx.save();
      if(ctx===luz) ctx.scale(.5,.5);
      ctx.translate(512*(i%4)+8,256*(i>>2)+8);
      ctx.beginPath();
      ctx.rect(-8,-8,512,256);
      ctx.clip();
    }
    if(i<8) acabado(i);
    else if(i<14) casa(i-8);
    else if(i<22) tienda(i-14);
    else if(i<24) lobby(i);
    else superior(i);
    if(i!==0) {
      // Microtextura: poros del pañete, escurridos y suciedad bajo las cornisas.
      for(let n=0;n<475;n++) {
        const w=1+azar()*3;
        rect(azar()*496,azar()*240,w,1+azar()*2,azar()<.5?'#1519210d':'#ffffff1a');
      }
      if(i>4) {
        for(let n=0;n<20;n++) sombra(azar()*496,0,2+azar()*12,20+azar()*90,.045);
        degradar(0,207,ANCHO,34,['#29201a00','#29201a14','#221b1652']);
      }
    }
    p.restore(); luz.restore();
  }
  function textura(ctx) {
    const t = new T.CanvasTexture(ctx.canvas);
    t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }
  return {map:textura(p),emissiveMap:textura(luz)};
}

// Se repite una celda del atlas dentro del shader, sin una malla por ventana.
// textureGrad usa las derivadas anteriores a fract: las uniones quedan nítidas.
function materialCompartido(T) {
  const mat = new T.MeshLambertMaterial({
    ...pintarAtlas(T), vertexColors:true, emissive:0xffffff, emissiveIntensity:0
  });
  mat.name = 'Barranquilla · fachadas';
  // El atlas guarda color y brillo. El campo de cubiertas se comparte con las torres.
  const hora={value:new T.Vector2(1,0)}
  mat.userData.cieloBAQ=hora
  mat.customProgramCacheKey=()=> 'fachadas-baq-vidrio-6'
  mat.onBeforeCompile = programa => {
    uniformesReflejos(programa.uniforms)
    programa.uniforms.cieloBAQ=hora
    programa.vertexShader = luzPatio + 'attribute vec2 panoBAQ; varying vec2 vPanoBAQ; varying float patioBAQ;\n'
      + programa.vertexShader.replace('#include <uv_vertex>',
        '#include <uv_vertex>\n vPanoBAQ = panoBAQ;\n patioBAQ = obstruccionQV((modelMatrix*vec4(position,1.)).xyz,mat3(modelMatrix)*normal);');
    programa.fragmentShader = reflejoLocal + 'uniform vec2 cieloBAQ; varying vec2 vPanoBAQ; varying float patioBAQ;\n' + programa.fragmentShader
      .replace('#include <map_fragment>', `
        float numeroBAQ = floor(vPanoBAQ.x + .5);
        vec2 moduloBAQ = numeroBAQ >= 32. ? vec2(0.) : vec2(mod(numeroBAQ, 4.0), floor(numeroBAQ * .25));
        vec2 escalaBAQ = vec2(496., 240.) / 2048.;
        vec2 origenBAQ = vec2(moduloBAQ.x * .25, .875 - moduloBAQ.y * .125) + vec2(8./2048.);
        vec2 interiorBAQ=fract(vMapUv);
        if(numeroBAQ>=24. && numeroBAQ<=31.){
          // Invertir únicamente las celdas de vivienda, nunca un letrero.
          float reflejar=step(.5,fract(dot(floor(vMapUv),vec2(.689,.398))+vPanoBAQ.y*.037));
          interiorBAQ.x=mix(interiorBAQ.x,1.-interiorBAQ.x,reflejar);
        }
        vec2 atlasBAQ = origenBAQ + interiorBAQ * escalaBAQ;
        vec2 dxBAQ = dFdx(vMapUv) * escalaBAQ, dyBAQ = dFdy(vMapUv) * escalaBAQ;
        vec4 muestraBAQ = textureGrad(map, atlasBAQ, dxBAQ, dyBAQ);
        if(numeroBAQ!=0. && numeroBAQ!=32. && numeroBAQ<34.) diffuseColor.rgb *= muestraBAQ.rgb;
        float brilloBAQ = numeroBAQ==35. ? .61 : max(0.,1.0-muestraBAQ.a);

      `)
      .replace('#include <emissivemap_fragment>', `
        vec2 piezaBAQ = floor(vMapUv);
        float azarBAQ = fract(dot(piezaBAQ, vec2(.673, .417)) + piezaBAQ.x * piezaBAQ.y * .131 + vPanoBAQ.y * .073);
        float ventanaBAQ = numeroBAQ >= 24. ? smoothstep(.18, .68, azarBAQ) : .92;
        vec3 iluminacionBAQ = textureGrad(emissiveMap, atlasBAQ, dxBAQ, dyBAQ).rgb;
        float rotuloBAQ = (numeroBAQ >= 14. && numeroBAQ < 22.) ? smoothstep(.685,.74,fract(vMapUv.y)) : 0.;
        if(numeroBAQ == 32.) {
          totalEmissiveRadiance = diffuseColor.rgb * (.45 + 1.15 * totalEmissiveRadiance);
        } else if(numeroBAQ>=34.){
          totalEmissiveRadiance = vec3(0.);
        } else {
          totalEmissiveRadiance = iluminacionBAQ * (ventanaBAQ * totalEmissiveRadiance + .43 * rotuloBAQ);
        }
      `)
      .replace('#include <opaque_fragment>', `
        if(numeroBAQ!=32. && numeroBAQ!=35. && patioBAQ>.001){
          float solM=max(0.,dot(inverseTransformDirection(normal,viewMatrix),qvSol));
          float sombraM=patioBAQ*cieloBAQ.x*(1.-.63*solM);
          outgoingLight*=vec3(1.)-sombraM*vec3(.225,.196,.156);
        }
        // Los marcos, las cubiertas y los rótulos no usan el reflejo.
        // El cálculo se atenúa a distancia y comparte la luz del reloj.
        if(brilloBAQ>.046 && vViewPosition.z<290.){
          vec3 vistaBAQ = normalize(vViewPosition);
          vec3 rayoBAQ = inverseTransformDirection(reflect(-vistaBAQ,normal),viewMatrix);
          float frenteBAQ = 1.-clamp(dot(vistaBAQ,normal),0.,1.);
          float giroBAQ = rayoBAQ.x*4.89 + rayoBAQ.z*7.11;
          float sectorBAQ = floor(giroBAQ);
          float semillaBAQ = fract(sectorBAQ*.713 + vPanoBAQ.y*.067);
          float perfilBAQ = .025 + .176*semillaBAQ;
          float reflejoBAQ = smoothstep(perfilBAQ-.017,perfilBAQ+.017,rayoBAQ.y);
          float alturaBAQ = smoothstep(.025,.67,rayoBAQ.y);
          vec3 cieloFachada = mix(vec3(.59,.78,.94),vec3(.075,.29,.59),alturaBAQ);
          cieloFachada = mix(cieloFachada,mix(vec3(1.,.43,.23),vec3(.15,.18,.49),alturaBAQ),cieloBAQ.y*calidezQV(rayoBAQ));
          vec3 ciudadBAQ = vec3(.067,.115,.13)*(.52+.51*semillaBAQ);
          // El plano de fondo se desplaza con la dirección del observador.
          // Compartimos la máscara de pulido para dejar los marcos opacos.
          if(numeroBAQ>=22. && numeroBAQ<32. && vViewPosition.z<103.){
            vec3 normalM=inverseTransformDirection(normal,viewMatrix);
            vec3 vistaM=inverseTransformDirection(vistaBAQ,viewMatrix);
            float lado=dot(vistaM.xz,vec2(normalM.z,-normalM.x));
            vec2 fuga=vec2(lado,vistaM.y)/max(.285,1.-frenteBAQ);
            vec2 fondo=fract(vMapUv*vec2(2.,1.))-fuga*vec2(.31,.36);
            vec2 distV=min(fondo,1.-fondo);
            float sala=smoothstep(-.11,.19,min(distV.x,distV.y));
            float alto=smoothstep(.89,1.13,fondo.y);
            float detalle=1.-smoothstep(38.,103.,vViewPosition.z);
            float velo=step(.63,azarBAQ)*smoothstep(.28,.49,abs(fondo.x-.5));
            float pliegue=.7+.24*cos(fondo.x*114.);
            vec3 cuarto=vec3(.041,.049,.058)*sala+vec3(.07,.062,.055)*alto;
            cuarto+=vec3(.081,.077,.072)*velo*pliegue;
            outgoingLight+=brilloBAQ*detalle*cieloBAQ.x*(cuarto-.24*outgoingLight);
            vec2 calle=fract(vec2(giroBAQ*7.71,rayoBAQ.y*53.));
            ciudadBAQ*=.73+.5*step(.31,calle.x)*step(.42,calle.y);
          }
          vec3 posicionBAQ=cameraPosition-inverseTransformDirection(vistaBAQ,viewMatrix)*length(vViewPosition);
          vec3 entornoBAQ = vidrioQV(posicionBAQ,rayoBAQ,mix(ciudadBAQ,cieloFachada,reflejoBAQ),cieloBAQ.x);
          if(numeroBAQ==35. && qvZona.w>.5 && vViewPosition.z<40. && diffuseColor.r<.31){
            vec3 n=inverseTransformDirection(normal,viewMatrix);
            vec3 d=inverseTransformDirection(-vistaBAQ,viewMatrix);
            vec2 medidas=vec2(floor((vPanoBAQ.y+.5)/16.)*.25,mod(floor(vPanoBAQ.y+.5),16.)*.2);
            vec2 pendiente=vec2(dot(d.xz,vec2(n.z,-n.x)),d.y)/max(.18,1.-frenteBAQ);
            vec2 coord=clamp(vMapUv,0.,1.);
            vec2 orilla=min(coord,1.-coord)*medidas;
            vec3 centro=posicionBAQ-vec3(n.z,0.,-n.x)*(coord.x-.5)*medidas.x;
            float semilla=fract(dot(floor(vec2(centro.x+centro.z,centro.y-(coord.y-.5)*medidas.y)*1.5+.5),vec2(.389,.718)));
            float pixelSala=clamp(vViewPosition.z*.0017,.001,.082);
            vec3 sala=habitacionQV(coord,max(medidas,vec2(.12)),pendiente,semilla,cieloBAQ.x,
             n,1.,pixelSala,1.);
            sala*=.46+.54*smoothstep(.0,.092,min(orilla.x,orilla.y));
            outgoingLight=mix(outgoingLight,sala,.77*(1.-smoothstep(20.,40.,vViewPosition.z)));
          }
          float fresnelBAQ = .173 + .59*frenteBAQ*frenteBAQ*frenteBAQ;
          float cercaBAQ = 1.-smoothstep(130.,290.,vViewPosition.z);
          float kBAQ = brilloBAQ*fresnelBAQ*cercaBAQ*(.08+.92*cieloBAQ.x);
          outgoingLight = mix(outgoingLight,entornoBAQ*vec3(.69,.86,1.),kBAQ);
        }
        #include <opaque_fragment>
      `);
  };
  return mat;
}

const REVESTIMIENTO = [0xfff4e2,0xffe3c8,0xc0eee2,0xfff2d9,0xd1eff0,0xffd1d5,0xf4dcd5,0xfffbef];
const CUBIERTA = [0xe8e5e0,0xffebcd,0xe4e6de,0xffdfc4,0xdce5ed];
const NEUTRO = 0xffffff;
const repeticiones = (largo,unidad) => Math.max(1,Math.round(largo/unidad));

export function crearFachadas(T) {
  let numeracion
  const material = materialCompartido(T), colores = new Map(),locales=crearLocales(T),torres=crearTorres(T),unico=crearUnico(T),otros=crearOtros(T);
  const hotelesColombia=crearHotelesColombia(T),ibis=crearIbis(T)
  const museoCaribe=crearMuseoCaribe(T),rosario=crearRosario(T)
  const singulares={aduana:crearAduana(T),intendencia:crearPlazaIntendencia(T),americano:crearAmericano(T),hampton:crearHotel(T),'villa-country':crearVillaCountry(T),miramar:crearMiramar(T),'parqueadero-villa':crearParqueaderoVilla(T)}
  function colorLineal(rgb) {
    let c = colores.get(rgb);
    if (!c) {
      c = new T.Color(rgb).multiplyScalar(255);
      colores.set(rgb,c);
    }
    return c;
  }

  // La luz se regula sin redibujar las fachadas ni regenerar texturas.
  function hora(valor) {
    const horas = ((valor%24)+24)%24;
    torres.hora(horas)
    // Los interiores empiezan a leerse durante la hora dorada.
    const t = Math.max(0, Math.min(1, (Math.abs(horas-12)-4.52)/2.18));
    const noche=t*t*(3-2*t)
    material.emissiveIntensity = 1.34*noche;
    material.userData.cieloBAQ.value.set(1-noche,4*noche*(1-noche))
  }

  function crear(lotes, detalle=true) {
    const grupo = new T.Group(),resumenNorte=grupo.userData;
    grupo.name = detalle?'Barranquilla · manzanas':'Barranquilla · horizonte';
    const avisos=[],placas=[];
    function inscribir(u,y,d,n,paso){
      placas.push([cx+cos*u+sin*d,cy+y,cz-sin*u+cos*d,cos,-sin,n,paso])
    }
    const posiciones=[],normales=[],tintes=[],uv=[],panos=[],indices=[];
    let cx,cz,cy,cos,sin,variacion,ordinario=false;
    // Origen en la esquina inferior izquierda, dos vectores para cada rectángulo.
    function plano(x,y,z, ax,ay,az, bx,by,bz, id, u=1,v=1, color=NEUTRO, oclusion=1, u0=0,v0=0, alabeo=0, du=0, dv=0) {
      // Solo el revoque de planos amplios y verticales de casas comunes
      // usa la textura de grano. Vigas pequeñas, cubiertas y placas quedan lisas.
      if(ordinario&&id===0&&ax>1.83&&by>1.25&&ay===0&&az===0&&bx===0&&bz===0){
        id=33
        u=repeticiones(ax,5.6)
        v=1
      }
      const i=posiciones.length/3;
      const nx=ay*bz-az*by, ny=az*bx-ax*bz, nz=ax*by-ay*bx;
      const l=127/Math.sqrt(nx*nx+ny*ny+nz*nz);
      if(!Number.isFinite(l)) return;
      const X=Math.round(l*(cos*nx+sin*nz)),Y=Math.round(l*ny),Z=Math.round(l*(cos*nz-sin*nx));
      const ox=cx+x*cos+z*sin, oz=cz+z*cos-x*sin, oy=cy+y;
      const ux=ax*cos+az*sin, uz=az*cos-ax*sin, vx=bx*cos+bz*sin, vz=bz*cos-bx*sin;
      posiciones.push(ox,oy,oz, ox+ux,oy+ay,oz+uz, ox+ux+vx+du*cos+dv*sin,oy+ay+by+alabeo,oz+uz+vz+dv*cos-du*sin, ox+vx,oy+by,oz+vz);
      const c=colorLineal(color);
      for(let k=0;k<4;k++) {
        normales.push(X,Y,Z);
        // El material 35 reserva el segundo byte para las dos medidas del
        // vidrio, redondeadas a 25 y 20 cm. No requiere más atributos.
        panos.push(id,id===35?16*Math.max(1,Math.min(15,Math.round(ax*4)))+Math.max(1,Math.min(15,Math.round(by*5))):variacion);
        const f=k<2?oclusion:1;
        tintes.push(Math.round(c.r*f),Math.round(c.g*f),Math.round(c.b*f));
      }
      uv.push(u0,v0,u0+u,v0,u0+u,v0+v,u0,v0+v);
      indices.push(i,i+1,i+2,i,i+2,i+3);
    }
    // Volúmenes auxiliares. La cara inferior solo es visible en marquesinas y balcones.
    function caja(x,y,z,w,h,d,color,techo=0,base=false) {
      const x0=x-w/2,x1=x+w/2,z0=z-d/2,z1=z+d/2;
      plano(x0,y,z1, w,0,0, 0,h,0, 0,1,1,color,.82);
      plano(x1,y,z0,-w,0,0, 0,h,0, 0,1,1,color,.82);
      plano(x0,y,z0, 0,0,d, 0,h,0, 0,1,1,color,.82);
      plano(x1,y,z1, 0,0,-d,0,h,0, 0,1,1,color,.82);
      plano(x0,y+h,z1, w,0,0, 0,0,-d, techo,1,1,color);
      if(base) plano(x0,y,z0, w,0,0, 0,0,d, 0,1,1,0xbcb9ae);
    }
    function techo(b,material,color){
      const huecos=b.huecos?.length?b.huecos:null
      const p=huecos?[...b.huella,...huecos.flatMap(p=>Array.from(p))]:b.huella
      const n=p.length/2,primero=posiciones.length/3,tono=colorLineal(color)
      const ca=Math.cos(b.a||0),sa=Math.sin(b.a||0)
      // Todos los triángulos comparten los vértices del perímetro, incluso en L y U.
      const puntos=[]
      for(let j=0;j<p.length;j+=2){
        const x=p[j],z=p[j+1]
        posiciones.push(x,cy+b.h,z);normales.push(0,b.invertida98?-127:127,0)
        tintes.push(Math.round(tono.r),Math.round(tono.g),Math.round(tono.b))
        panos.push(material,variacion);uv.push(((x-b.x)*ca-(z-b.z)*sa)/9,((x-b.x)*sa+(z-b.z)*ca)/6)
        if(n!==4)puntos.push(new T.Vector2(x,z))
      }
      const cara=(a,c,d)=>{
        const cruz=(p[c*2]-p[a*2])*(p[d*2+1]-p[a*2+1])-(p[c*2+1]-p[a*2+1])*(p[d*2]-p[a*2])
        if(b.invertida98)[c,d]=[d,c]
        if(cruz<0)indices.push(primero+a,primero+c,primero+d)
        if(cruz>0)indices.push(primero+a,primero+d,primero+c)
      }
      if(n===4){
        const lado=(a,c,d)=>(p[c]-p[a])*(p[d+1]-p[a+1])-(p[c+1]-p[a+1])*(p[d]-p[a])
        if(lado(0,2,4)<=0&&lado(0,4,6)<=0){cara(0,1,2);cara(0,2,3)}
        else{cara(1,2,3);cara(1,3,0)}
      }else if(huecos){
        const contorno=puntos.splice(0,b.huella.length/2)
        const patios=huecos.map(h=>puntos.splice(0,h.length/2))
        for(const [a,c,d] of T.ShapeUtils.triangulateShape(contorno,patios))cara(a,c,d)
      }else for(const [a,c,d] of T.ShapeUtils.triangulateShape(puntos,[]))cara(a,c,d)
    }
    function marco(x,z,dx,dz){
      cx=x;cz=z;cos=dx;sin=-dz
    }
    function planta(b,tint,cubierta){
      if(b.ipanema)return alzadoIpanema(b,detalle,marco,plano,caja,techo,cy)
      if(b.marisol)return alzadoMarisol(b,detalle,marco,plano,caja,techo,cy,avisos)
      if(b.porteria)return alzadoPorteria(b,detalle,marco,plano,caja,techo,cy,avisos)
      if(b.miradorCaribe)return alzadoMirador(b,detalle,marco,plano,caja,techo,cy,avisos)
      if(b.firenze)return alzadoFirenze(b,detalle,marco,plano,caja,techo,cy)
      if(b.plazaMiramar)return alzadoPlaza(b,detalle,marco,plano,caja,techo,cy,avisos)
      if(b.osm===624138795)return alzadoMakro(b,detalle,marco,plano,caja,techo,cy,avisos)
      if(b.osm===bancoRepublica)return alzadoBanco(b,detalle,marco,plano,caja,techo,cy)
      if(b.perfil&&b.perfil!=='secuencia'){
        alzadoLadera(b,detalle,marco,plano,caja,techo,cy,avisos,(pieza,y)=>
          dosAguas(T,{...pieza,y:cy+y},3,0xffdfc7,0xf2d5a9,detalle,{posiciones,normales,tintes,uv,panos,indices,variacion,colorLineal}))
        return
      }
      if(alzadoCentro(b,detalle,marco,plano,caja,techo,avisos))return
      if(alzadoBarrioAbajo(b,detalle,marco,plano,caja,techo,avisos))return
      if(b.oficina)return alzadoOficina(b,detalle,marco,plano,caja,techo,avisos)
      if(alturaCentro(b.osm)){
        revestir(b,detalle,marco,plano,caja,avisos)
        techo(b,4,0xf6eee0)
        return
      }
      const p=b.huella,f=b.censo?{giro:'pharmacy',nombre:b.censo[1].replace(/ *\(ANTES.*$/,'')}:(b.ficha||{}),partes=b.retranqueos,h=partes?partes[0].y:b.h
      const nave=b.tipo==='bodega',torre=b.tipo==='torre',casa=b.tipo==='casa'&&!f.nombre
      const formato=formatoTienda(b)
      const pisos=partes?partes[0].desde-1:b.pisos||(nave||formato&&h<=8?1:repeticiones(h,3.2)),bajo=pisos===1?h:h/pisos
      // Las categorías municipales agrupan varios materiales. Prima la etiqueta específica.
      const visto=materialVisto(b),mat=b.materiales,grupo=mat?.[1],muros=mat?.[2],acabado=mat?.[4]
      const ladrillo=f.material==='brick'||(!f.material&&muros===5&&acabado===1)
      const madera=f.material==='wood'||(!f.material&&muros===3&&acabado===1)
      const vidrio=f.material==='glass',metal=f.material==='metal'
      const panel=grupo===2||grupo===4
      const texturaTecho=grupo?(panel?7:grupo===1?1:2):nave||metal?4:2
      if(!f.colorTecho&&grupo)cubierta=[0,0x777575,0xb7bbba,0xcac4bb,0xe9dcd1,0xe1e0db,0xfcf9ef][grupo]
      const alto=vidrio?30:ladrillo?25:torre?((b.osm??b.catastro)%2?28:26):madera?29:24
      const pared=metal?6:ladrillo?25:madera?29:nave?6:1
      const vidrioBajo=f.nombre||b.tipo==='comercio'||vidrio
      const colores=b.censo?[0x216154,0xf1f1f0,'#ffffff']:f.nombre?paleta(f.nombre):null
      const aDosAguas=!partes&&b.ficha?.techo==='gabled'
      for(let j=0;j<p.length;j+=2){
        const k=(j+2)%p.length,dx=p[k]-p[j],dz=p[k+1]-p[j+1],l=Math.hypot(dx,dz)
        if(l<.01)continue
        const frente=b.frente===j/2,principal=frente&&l>1.6
        cx=(p[k]+p[j])*.5;cz=(p[k+1]+p[j+1])*.5;cos=dx/l;sin=-dz/l
        const bajoResidencial=b.bajaNorte&&(casa||b.relieveNorte)&&!formato&&!vidrioBajo&&!nave
        if(detalle&&principal&&bajoResidencial&&
          detalleRiomar(b,l,pisos,bajo,plano,caja,tint,pared,inscribir)){
          resumenNorte.bajasNorte=(resumenNorte.bajasNorte||0)+1
          continue
        }
        if(detalle&&principal&&casa&&!formato){
          if(b.casaRiomar&&detalleRiomar(b,l,pisos,bajo,plano,caja,tint,pared,inscribir))continue
          ordinario=true
          const hecho=detalleCasa(b,l,pisos,bajo,plano,caja,tint,pared,inscribir)
          ordinario=false
          if(hecho)continue
        }
        const bajoId=principal?(nave?5:vidrioBajo?(ESCAPARATE.get(f.giro)??23):ladrillo?22:(casa||bajoResidencial)?8+(b.osm??b.catastro)%6:23):pared
        const tramos=repeticiones(l,nave?13:vidrioBajo?9:7.4)
        const profundo=detalle&&principal&&b.relieveNorte&&!formato&&!partes
        if(visto&&!principal)paredVista(plano,b,visto,l,bajo,tint)
        else if(!(profundo&&vanosNorte(bajoId,l,-.1,bajo+.1,1,tramos,tint,plano)))
          plano(-l/2,-.1,0,l,0,0,0,bajo+.1,0,bajoId,tramos,1,tint,.64)
        const recorte=pisos>1&&profundo&&vanosNorte(alto,l,bajo,bajo,pisos-1,tramos,tint,plano)
        if(pisos>1&&!recorte)plano(-l/2,bajo,0,l,0,0,0,h-bajo,0,l<2.6?1:alto,tramos,pisos-1,tint,.86)
        if(!principal)continue
        if(detalle&&acabado>=2&&!nave&&!vidrioBajo&&!f.material){
          const zocalo=acabado===4?0xa18671:acabado===5?0xede6da:acabado===3?0xd7c5b6:0xb7ac9b
          const altoZ=Math.min(.56,bajo*.13),margen=Math.min(1.05,l*.21)
          for(const s of [-1,1]){
            const ancho=l*.5-margen
            caja(s*(margen+ancho*.5),0,.025,ancho,altoZ,.05,zocalo)
            if(acabado>=3)for(let k=.58;k<ancho;k+=.58)
              caja(s*(margen+k),0,.054,.018,altoZ,.01,0x87786c)
          }
        }
        if(b.sucursal&&vestirSucursal(b.sucursal,l,bajo,detalle,caja,plano,avisos,cx,cz,cos,sin))continue
        if(formato&&bajo>2.1){
          supermercado(formato,l,bajo,detalle,caja,plano,(nombre,u,y,w,h,d,letra)=>{
            avisos.push({x:cx+cos*u+sin*d,z:cz-sin*u+cos*d,dx:cos,dz:-sin,w,y,h,nombre,colores:[null,0,letra]})
          })
          continue
        }
        if(colores){
          const altoAviso=Math.min(bajo*.3,1.52,Math.max(.62,l*.145)),y=bajo-altoAviso
          const ancho=Math.min(14,l*.94)
          caja(0,y,.085,l,altoAviso,.18,colores[0])
          plano(-l/2,y-.105,.181,l,0,0,0,.105,0,0,1,1,colores[1])
          avisos.push({x:cx+sin*.195,z:cz+cos*.195,dx:cos,dz:-sin,w:ancho,
            y:y+.032,h:altoAviso-.065,nombre:f.nombre,colores})
          if(detalle){
            caja(0,y-.17,.45,l*.997,.105,.94,colores[1],0,true)
            for(const lado of [-1,1])caja(lado*(l*.5-.11),0,.10,.22,y-.15,.22,colores[0])
            for(let v=1;v<tramos;v++)caja(l*(v/tramos-.5),0,.055,.14,y-.17,.12,0xe1e1d9)
          }
        }else if(detalle&&!nave){
          caja(0,bajo*.9,.18,l,.12,.42,0xf5f2e7,0,true)
          if(torre&&alto===28)for(let j=1;j<pisos;j++){
            const y=j*bajo
            caja(0,y-.1,.29,l*.96,.15,.6,0xf0ebe3,0,true)
            if(recorte){
              // Los barrotes dejan ver los ventanales detrás del balcón.
              for(const nivel of [.07,.234,.395,.553])
                plano(-l*.48,y+nivel,.592,l*.96,0,0,0,.034,0,0,1,1,0x7a9799,.67)
            }else plano(-l*.48,y,.59,l*.96,0,0,0,.66,0,0,1,1,0x6996a2,.55)
            plano(-l*.48,y+.66,.59,l*.96,0,0,0,.05,0,0,1,1,0xdde6e8)
            if(recorte){
              const postes=tramos*3
              for(let k=0;k<=postes;k++){
                const x=l*.96*(k/postes-.5)
                plano(x-.024,y,.601,.048,0,0,0,.71,0,0,1,1,0xc7cfd0)
                if(!k||k===postes){
                  const s=k===0?1:-1
                  plano(x,y,k?.59:0,0,0,.59*s,0,.66,0,0,1,1,0x64939d,.62)
                  plano(x,y+.66,k?.59:0,0,0,.59*s,0,.05,0,0,1,1,0xdde6e8)
                }
              }
            }
          }
        }
      }
      // Las paredes interiores se orientan hacia el patio. Se prolongan hasta
      // el terreno bajo el muro para cerrar también la cara que da a la loma.
      if(b.huecos)for(const p of b.huecos)for(let j=0;j<p.length;j+=2){
        const k=(j+2)%p.length,x=p[j],z=p[j+1],dx=p[k]-x,dz=p[k+1]-z
        const l=Math.hypot(dx,dz)
        if(l<.01)continue
        marco(x,z,dx/l,dz/l)
        const m=pasoBorde(x,z,dx,dz)
        let pie=Math.min(cy,cota(x,z),cota(p[k],p[k+1]))
        pie=cruce(pie,x,z,dx,dz,x,dx,m)
        pie=cruce(pie,x,z,dx,dz,z,dz,m)
        pie=cruce(pie,x,z,dx,dz,x+z,dx+dz,m)-cy-.22
        plano(0,pie,0,l,0,0,0,-pie,0,0,1,1,0x92877b,.61)
        const ventanas=l>=3.35&&!nave
        plano(0,0,0,l,0,0,0,h,0,ventanas?24:pared,repeticiones(l,7.1),pisos,tint,.6)
        if(detalle)plano(0,h-.13,.013,l,0,0,0,.13,0,0,1,1,0xd1c7af,.82)
      }
      if(aDosAguas){
        const salida={posiciones,normales,tintes,uv,panos,indices,variacion,colorLineal}
        if(!dosAguas(T,{...b,y:cy},grupo?texturaTecho:4,cubierta,tint,detalle,salida))techo(b,texturaTecho,cubierta)
      }else if(partes){
        // Las superficies de las terrazas siguen la planta inmediatamente inferior.
        // Rematar los cantos de las placas expuestas. Los vierteaguas y
        // el acabado son aproximados, se conserva el perímetro medido.
        function canto(p,y){
          if(!detalle||!b.osm)return
          for(let j=0;j<p.length;j+=2){
            const k=(j+2)%p.length,dx=p[k]-p[j],dz=p[k+1]-p[j+1],l=Math.hypot(dx,dz)
            if(l<.23)continue
            marco(p[j],p[j+1],dx/l,dz/l)
            caja(l/2,y-.115,-.043,l,.248,.124,0xddd4c4,0,true)
            plano(0,y-.156,.012,l,0,0,0,.05,0,0,1,1,0x948377)
          }
        }
        techo({...b,h},2,0xc2b9ab)
        canto(p,h)
        for(const seccion of partes)for(const paño of seccion.anillos){
          const rep=seccion.hasta-seccion.desde+1
          for(let j=0;j<paño.length;j+=2){
            const k=(j+2)%paño.length,dx=paño[k]-paño[j],dz=paño[k+1]-paño[j+1]
            const l=Math.hypot(dx,dz)
            if(l<.01)continue
            marco(paño[j],paño[j+1],dx/l,dz/l)
            plano(0,seccion.y,0,l,0,0,0,seccion.h-seccion.y,0,l<2.6?pared:alto,repeticiones(l,7.4),rep,tint,.83)
          }
          const ultimo=seccion.hasta===b.pisos
          if(!ultimo)canto(paño,seccion.h)
          techo({...b,h:seccion.h,huella:paño},ultimo?texturaTecho:2,ultimo?cubierta:0xc2b9ab)
        }
      }else techo(b,texturaTecho,cubierta)
    }
    // Zócalo continuo. Las caras comparten los dos anillos. La cota de la
    // planta se conserva por completo y solo el anillo inferior se ensancha.
    // En terreno.js los triángulos de suelo cambian de plano en las rectas
    // x=8k, z=8k y x+z=8k (2k junto a las piscinas). Se evalúan sus cruces con cada arista para no
    // perder un mínimo que esté entre vértices de una fachada larga.
    function cruce(fondo,x,z,dx,dz,inicio,paso,m){
      if(!paso)return fondo
      const fin=inicio+paso
      for(let s=m*(Math.floor(Math.min(inicio,fin)/m)+1);s<Math.max(inicio,fin);s+=m){
        const f=(s-inicio)/paso
        fondo=Math.min(fondo,cota(x+dx*f,z+dz*f))
      }
      return fondo
    }
    let fondo,area
    function apoyar(b){
      const p=b.huella,n=p?.length
      fondo=cy;area=0
      if(!n||n<6)return
      let superior=-Infinity
      for(let j=0;j<n;j+=2){
        const k=(j+2)%n,x=p[j],z=p[j+1],dx=p[k]-x,dz=p[k+1]-z
        area+=x*dz-z*dx
        const h=cota(x,z)
        superior=Math.max(superior,h)
        fondo=Math.min(fondo,h)
        const m=pasoBorde(x,z,dx,dz)
        fondo=cruce(fondo,x,z,dx,dz,x,dx,m)
        fondo=cruce(fondo,x,z,dx,dz,z,dz,m)
        fondo=cruce(fondo,x,z,dx,dz,x+z,dx+dz,m)
      }
      // Una sola traslación para toda la construcción. El margen se exige
      // en los vértices originales de la planta, sin alterar el terreno.
      if(superior>cy+b.h-1.4)cy=superior-b.h+1.4
    }
    function cimentar(b,especial){
      const p=b.huella,n=p?.length
      if(!n||n<6)return
      // Los muros ordinarios ya llegan a −10 cm bajo su nivel de piso.
      if(cy-fondo<(especial?.004:.075)||!Number.isFinite(fondo))return
      const s=area>0?-1:1
      const primero=posiciones.length/3,color=colorLineal(0x93877b)
      fondo-=.34
      for(let j=0;j<n;j+=2){
        const a=(j+n-2)%n,k=(j+2)%n,x=p[j],z=p[j+1]
        const u=x-p[a],v=z-p[a+1],U=p[k]-x,V=p[k+1]-z
        const anterior=Math.hypot(u,v)||1,proximo=Math.hypot(U,V)||1
        const X=-s*(v/anterior+V/proximo),Z=s*(u/anterior+U/proximo)
        const largo=Math.hypot(X,Z)||1,nx=X/largo,nz=Z/largo
        // Arriba coincide exactamente con el contorno, abajo el pequeño
        // talud evita superponer el zócalo con los muros semienterrados.
        posiciones.push(x+nx*.036,fondo,z+nz*.036, x,cy,z)
        const N=Math.round(127*nx),M=Math.round(127*nz)
        normales.push(N,0,M,N,0,M)
        tintes.push(Math.round(color.r*.68),Math.round(color.g*.68),Math.round(color.b*.68),
                    Math.round(color.r),Math.round(color.g),Math.round(color.b))
        panos.push(0,variacion,0,variacion);uv.push(0,0,0,1)
        const i=primero+j,h=primero+k
        if(s>0)indices.push(i,h,h+1,i,h+1,i+1)
        else indices.push(i,h+1,h,i,i+1,h+1)
      }
      // Las piezas especiales pueden tener soportales y escaleras abiertos.
      if(especial)techo({...b,h:-.005},0,0x9d9084)
    }
    function dibujar(b,tinte,color){
      apoyar(b)
      const inicio=avisos.length
      planta(b,tinte,color)
      for(let j=inicio;j<avisos.length;j++)avisos[j].y+=cy
      if(b.marisol||b.ipanema)return
      cimentar(b,!!(b.osm===bancoRepublica||b.perfil||b.oficina||alturaCentro(b.osm)||alturaBarrioAbajo(b.osm)||edificioCentro(b.osm)))
    }
    // Un único desplazamiento del grupo, incluidos carteles, luces y
    // geometrías instanciadas. Torres y locales conservan el material común.
    function singular(b){
      if(alturaRosario(b.osm))return rosario(b,detalle)
      if(b.osm===790712093)return museoCaribe(b,detalle)
      if(b.especial)return singulares[b.especial](b,detalle)
      if(b.osm===697040425)return ibis(b,detalle)
      if(alturaHotel(b.osm))return hotelesColombia(b,detalle)
      if(alturaOtro(b.osm))return otros(b,detalle)
      if(b.osm===1089191676)return unico(b,detalle)
      if(esTorre(b.osm))return torres([b],detalle)
      if(esLocal(b.osm))return locales([b],detalle)
    }
    for(const lote of lotes) {
      const {x,z,w,d,h,a=0,semilla}=lote
      if(!Number.isFinite(x+z))continue
      // La caja orientada de la huella proporciona el centro que también
      // usan el mapa y las siluetas. lote.y reserva el desplazamiento local.
      cy=cota(x,z)+(lote.y||0)
      const id=lote.osm??lote.catastro??semilla
      variacion=id&255
      const modelo=singular(lote)
      if(modelo){
        apoyar(lote)
        modelo.position.y+=cy
        grupo.add(modelo)
        if(modelo.children.length)cimentar(lote,true)
        continue
      }
      if(!(w>.1 && d>.1 && h>.1 && Number.isFinite(w+d+h+a)))continue
      if(!lote.huella){
        // Compatibilidad con los recortes que aún no incluyen contornos.
        const c=Math.cos(a),s=Math.sin(a),p=[]
        for(const [u,v] of [[-w/2,d/2],[w/2,d/2],[w/2,-d/2],[-w/2,-d/2]])p.push(x+u*c+v*s,z-u*s+v*c)
        dibujar({...lote,huella:p,frente:0,osm:id},REVESTIMIENTO[id%REVESTIMIENTO.length],CUBIERTA[id%CUBIERTA.length])
        continue
      }
      const ficha=lote.ficha
      const tinte=ficha?.color?new T.Color(ficha.color).getHex():REVESTIMIENTO[id%REVESTIMIENTO.length]
      const color=ficha?.colorTecho?new T.Color(ficha.colorTecho).getHex():CUBIERTA[id%CUBIERTA.length]
      dibujar(lote,tinte,color)
    }
    if(indices.length) {
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(posiciones,3));
      geo.setAttribute('normal',new T.Int8BufferAttribute(normales,3,true));
      geo.setAttribute('color',new T.Uint8BufferAttribute(tintes,3,true));
      geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      geo.setAttribute('panoBAQ',new T.Uint8BufferAttribute(panos,2));
      geo.setIndex(indices);
      geo.computeBoundingSphere();
      const malla=new T.Mesh(geo,material);
      malla.castShadow=detalle;
      malla.receiveShadow=detalle;
      malla.name='Barranquilla · edificios';
      grupo.add(malla);
    }
    if(placas.length)grupo.add(mallaPlacas(T,numeracion??=materialPlacas(T),placas))
    if(avisos.length)rotulos(T,grupo,avisos)
    return grupo;
  }
  function liberar() {
    numeracion?.map.dispose();numeracion?.dispose()
    material.map.dispose();
    material.emissiveMap.dispose();
    material.dispose();
  }
  return {crear,hora,liberar};
}
