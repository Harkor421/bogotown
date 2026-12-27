// El atlas y las mallas se dibujan aquí, sin bajar fotos, modelos ni fuentes.
// 32 paños de 512 × 256. El borde de 8 px evita que se mezclen en los mipmaps.
const ANCHO = 496, ALTO = 240;
const PINTURAS = ['#a5dccc','#ffe2b6','#f1e9d8','#efabab','#95d3d3','#f7dfcb'];
const ZOCALOS = ['#40867d','#b86b53','#798d96','#a35062','#397987','#ad755d'];
// Esmalte del aviso, tubo de neón y segundo color en la marquesina.
const NEGOCIOS = [
  ['Tienda La Arenosa', 'VÍVERES   •   ABARROTES   •   HIELO', '#76234f','#ff74bc','#48ffea'],
  ['DROGUERÍA DEL RÍO', 'SERVICIO A DOMICILIO', '#125766','#58ffdc','#a7f4ff'],
  ['Panadería El Prado', 'PANDEBONO    •    CAFÉ    •    DESAYUNOS', '#853849','#ffc578','#ff73b2'],
  ['Ferretería 72', 'PINTURAS   /   HERRAMIENTAS', '#31385f','#ffd666','#ff7a53'],
  ['AREPAS DE HUEVO', 'FRITOS     •     JUGOS NATURALES', '#136967','#ffdf80','#71ffdf'],
  ['BARBERÍA LA 84', 'CORTE     /     BARBA     /     ESTILO', '#2c275b','#54ecff','#ff5c96'],
  ['Fruver del Caribe', 'FRUTAS   Y   VERDURAS', '#306145','#beff74','#ffdb6e'],
  ['La Esquinita', 'HELADOS    •    RASPADOS    •    MALTEADAS', '#543a80','#ff86d4','#66ecff']
];
const BANDEROLAS = ['TIENDA','DROGUERÍA','PAN CALIENTE','FERRETERÍA','FRITOS','BARBERÍA','FRUVER','HELADOS'];
const LUCES = [0x64f9df,0xff78ae,0xffc776,0x76e5f0,0xffb095];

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
    return c.getContext('2d', {alpha:false});
  }
  const p = lienzo(2048), luz = lienzo(1024);
  const azar = dados(8019);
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
  function letras(x,y,tam,texto,color,ancho,estilo='bold',ctx=p) {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = estilo+' '+tam+'px Arial, sans-serif';
    ctx.fillStyle = color;
    ctx.fillText(texto,x,y,ancho);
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
        rect(x+i,y+j+1,Math.min(29,w-i),8,uno(['#22160d14','#fff0c810','#0b0c1109','#160f0b1c']));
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
      rect(X,y,2,h,'#15253299');
      rect(X+W,y,2,h,marco);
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
    letras(286,89,8,(51+i*3)+'–'+(24+i*9),'#fbf8e9',22);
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
  function banderolas(){
    // Ocho avisos en el paño 7. Se ven de perfil al pasar por una cuadra.
    NEGOCIOS.forEach(([, ,fondo,tubo,acento],i)=>{
      const izq=(i%2)*248,arriba=Math.floor(i/2)*60;
      rect(izq,arriba,248,60,'#211b32');
      degradar(izq+4,arriba+4,240,52,['#1d1d32',fondo,'#241e34'],true);
      for(const ctx of [p,luz]){
        ctx.save();
        ctx.shadowColor=acento;ctx.shadowBlur=ctx===p?6:3;
        for(const y of [arriba+7,arriba+50])rect(izq+12,y,224,3,acento,ctx);
        ctx.shadowColor=tubo;
        letras(izq+124,arriba+31,33,BANDEROLAS[i],ctx===p?'#fff5e3':tubo,208,'italic 900',ctx);
        ctx.restore();
      }
    });
  }
  function aviso(i){
    const [nombre,subtitulo,fondo,tubo,acento]=NEGOCIOS[i];
    const estilo = [0,2,6,7].includes(i)?'italic 900':'900';
    degradar(0,0,ANCHO,70,['#22223f',fondo,'#252138']);
    // El halo se pinta de una vez en los dos atlas, sin posprocesado por cuadro.
    for(const ctx of [p,luz]){
      ctx.save();
      ctx.shadowColor=tubo;
      ctx.shadowBlur=ctx===p?11:6;
      letras(248,28,39,nombre,tubo,408,estilo,ctx);
      ctx.shadowBlur=ctx===p?4:2;
      letras(248,27,37,nombre,ctx===p?'#fff4e3':tubo,405,estilo,ctx);
      ctx.shadowColor=acento;
      for(const lado of [-1,1]){
        for(let j=0;j<3;j++){
          const largo=30-j*6;
          rect(lado<0?6:490-largo,19+j*7,largo,3,acento,ctx);
        }
        rect(lado<0?12:390,53,94,2.5,acento,ctx);
      }
      letras(248,55,12,subtitulo,ctx===p?'#fff4dc':acento,264,'bold',ctx);
      ctx.restore();
    }
  }
  function tienda(i) {
    const [, ,fondo,letra,acento]=NEGOCIOS[i];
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
      if(i===6) for(let k=0;k<4;k++) mata(inicio+17+k*31,207,.75);
    }
    rect(170,78,6,148,'#ece5d8');
    rect(320,78,6,148,'#ece5d8');
    degradar(176,80,144,141,['#473f37','#192125','#1c2022','#796d5d']);
    rect(180,83,136,129,'#593414',luz);
    rect(187,87,124,4,'#e2e4db');
    resplandor(248,95,83,91,acento);
    rect(187,87,124,4,'#fffbd4',luz);
    if(i===0||i===5||i===7){
      for(const ctx of [p,luz]){
        rect(197,111,103,33,'#291935',ctx);
        ctx.save();ctx.shadowColor=letra;ctx.shadowBlur=ctx===p?7:4;
        letras(248,129,20,'ABIERTO',letra,94,'italic 900',ctx);
        ctx.restore();
      }
    }
    rect(167,222,161,6,'#cac6b9');
    aviso(i);
    sombra(0,70,ANCHO,45,.71);
    for(let j=0;j<6;j++) {
      rect(j*3,74,1,144,'#62676a');
      rect(ANCHO-j*3,74,1,144,'#62676a');
    }
    if(i%2===0) {
      rect(386,147,62,68,'#f4dfb2');
      rect(390,151,54,60,fondo);
      letras(417,170,12,'¡HOY!',letra,49);
      letras(417,194,15,'$ '+(2+i)+'.000',letra,49);
    }
  }
  function lobby(i) {
    if(i===22) ladrillos(-8,-8,512,256,'#a7745d');
    else rect(-8,-8,512,256,'#dddcd2');
    rect(55,26,386,204,'#46515a');
    ventana(64,38,367,181,7,false,true);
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
    if(i===0) {rect(-8,-8,512,256,'white'); return;}
    if(i===7) {banderolas();return;}
    rect(-8,-8,512,256,'#dddcd3');
    if(i===1) {
      for(let j=0;j<4;j++) {
        rect(j*124,0,2,ALTO,'#5b5e612e');
        rect(j*124+2,0,2,ALTO,'#ffffff36');
      }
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
  mat.onBeforeCompile = programa => {
    programa.vertexShader = 'attribute vec2 panoBAQ; varying vec2 vPanoBAQ;\n'
      + programa.vertexShader.replace('#include <uv_vertex>',
        '#include <uv_vertex>\n vPanoBAQ = panoBAQ;');
    programa.fragmentShader = 'varying vec2 vPanoBAQ;\n' + programa.fragmentShader
      .replace('#include <map_fragment>', `
        float numeroBAQ = floor(vPanoBAQ.x + .5);
        vec2 moduloBAQ = numeroBAQ == 32. ? vec2(0.) : vec2(mod(numeroBAQ, 4.0), floor(numeroBAQ * .25));
        vec2 escalaBAQ = vec2(496., 240.) / 2048.;
        vec2 origenBAQ = vec2(moduloBAQ.x * .25, .875 - moduloBAQ.y * .125) + vec2(8./2048.);
        vec2 atlasBAQ = origenBAQ + fract(vMapUv) * escalaBAQ;
        vec2 dxBAQ = dFdx(vMapUv) * escalaBAQ, dyBAQ = dFdy(vMapUv) * escalaBAQ;
        diffuseColor *= textureGrad(map, atlasBAQ, dxBAQ, dyBAQ);
      `)
      .replace('#include <emissivemap_fragment>', `
        vec2 piezaBAQ = floor(vMapUv);
        float azarBAQ = fract(dot(piezaBAQ, vec2(.673, .417)) + piezaBAQ.x * piezaBAQ.y * .131 + vPanoBAQ.y * .073);
        float ventanaBAQ = numeroBAQ >= 24. ? smoothstep(.18, .68, azarBAQ) : .92;
        vec3 iluminacionBAQ = textureGrad(emissiveMap, atlasBAQ, dxBAQ, dyBAQ).rgb;
        float rotuloBAQ = numeroBAQ == 7. ? 1. : (numeroBAQ >= 14. && numeroBAQ < 22.) ? smoothstep(.685,.74,fract(vMapUv.y)) : 0.;
        if(numeroBAQ == 32.) {
          totalEmissiveRadiance = diffuseColor.rgb * (.45 + 1.15 * totalEmissiveRadiance);
        } else {
          totalEmissiveRadiance = iluminacionBAQ * (ventanaBAQ * totalEmissiveRadiance + .43 * rotuloBAQ);
        }
      `);
  };
  return mat;
}

const TIPOS = ['casa','torre','comercio','bodega','edificio'];
const REVESTIMIENTO = [0xfff4e2,0xffe3c8,0xc0eee2,0xfff2d9,0xd1eff0,0xffd1d5,0xf4dcd5,0xfffbef];
const DETALLE = [0x689f98,0xb77c67,0x6e8393,0xffecd8,0xb57d82,0x72b5b7];
const CUBIERTA = [0xe8e5e0,0xffebcd,0xe4e6de,0xffdfc4,0xdce5ed];
const NEUTRO = 0xffffff;
const repeticiones = (largo,unidad) => Math.max(1,Math.round(largo/unidad));

export function crearFachadas(T) {
  const material = materialCompartido(T), colores = new Map();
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
    // Los interiores empiezan a leerse durante la hora dorada.
    const t = Math.max(0, Math.min(1, (Math.abs(horas-12)-4.52)/2.18));
    material.emissiveIntensity = 1.34*t*t*(3-2*t);
  }

  function crear(lotes, detalle=true) {
    const grupo = new T.Group();
    grupo.name = detalle?'Barranquilla · manzanas':'Barranquilla · horizonte';
    const posiciones=[],normales=[],tintes=[],uv=[],panos=[],indices=[];
    let cx,cz,cy,cos,sin,variacion;
    // Origen en la esquina inferior izquierda, dos vectores para cada rectángulo.
    function plano(x,y,z, ax,ay,az, bx,by,bz, id, u=1,v=1, color=NEUTRO, oclusion=1) {
      const i=posiciones.length/3;
      const nx=ay*bz-az*by, ny=az*bx-ax*bz, nz=ax*by-ay*bx;
      const l=127/Math.sqrt(nx*nx+ny*ny+nz*nz);
      if(!Number.isFinite(l)) return;
      const X=Math.round(l*(cos*nx+sin*nz)),Y=Math.round(l*ny),Z=Math.round(l*(cos*nz-sin*nx));
      const ox=cx+x*cos+z*sin, oz=cz+z*cos-x*sin, oy=cy+y;
      const ux=ax*cos+az*sin, uz=az*cos-ax*sin, vx=bx*cos+bz*sin, vz=bz*cos-bx*sin;
      posiciones.push(ox,oy,oz, ox+ux,oy+ay,oz+uz, ox+ux+vx,oy+ay+by,oz+uz+vz, ox+vx,oy+by,oz+vz);
      const c=colorLineal(color);
      for(let k=0;k<4;k++) {
        normales.push(X,Y,Z);
        panos.push(id,variacion);
        const f=k<2?oclusion:1;
        tintes.push(Math.round(c.r*f),Math.round(c.g*f),Math.round(c.b*f));
      }
      uv.push(0,0,u,0,u,v,0,v);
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
    function banderola(x,y,z,signo,indice){
      const l=1.24,alto=.32;
      const u=(indice%2)*.5,v=.75-Math.floor(indice/2)*.25;
      // Los textos a cada lado se leen en el mismo sentido de izquierda a derecha.
      for(const lado of [-1,1]){
        plano(x+lado*signo*.034,y,z+signo*(lado>0?l:0),0,0,-signo*lado*l,0,alto,0,7);
        const n=uv.length-8;
        for(let b=n;b<n+8;b+=2){
          uv[b]=u+.008+.484*uv[b];uv[b+1]=v+.012+.226*uv[b+1];
        }
      }
      plano(x-signo*.034,y,z+signo*l,signo*.068,0,0,0,alto,0,0,1,1,0x3c3752);
    }
    for(const lote of lotes) {
      const {x,z,w,d,h,a=0,semilla}=lote;
      if(!(w>.1 && d>.1 && h>.1 && Number.isFinite(x+z+w+d+h+a))) continue;
      const tipo=TIPOS[lote.tipo] || lote.tipo;
      const casa=tipo==='casa',torre=tipo==='torre',nave=tipo==='bodega',comercio=tipo==='comercio';
      cx=x; cz=z; cy=lote.y||0; cos=Math.cos(a); sin=Math.sin(a);
      const sem = Number.isFinite(semilla)?semilla:Math.imul(x*10,71173)^Math.imul(z*10,37277);
      const azar=dados(sem),elige=lista=>lista[(azar()*lista.length)|0];
      variacion = (azar()*255)|0;
      const A=w/2,B=d/2;
      const pisos=nave?1:repeticiones(h,torre?3.16:3.38);
      const bajo=pisos===1?h:Math.min(h*.61,h/pisos*1.1);
      const alto=pisos===1?0:(h-bajo)/(pisos-1);
      const tint=elige(REVESTIMIENTO), acento=elige(DETALLE), cubierta=elige(CUBIERTA);
      const frente=casa?8+Math.floor(azar()*6):nave?5:comercio?14+Math.floor(azar()*8):
        torre?elige([22,23]):elige([8,9,10,13,14,16,20,22,23]);
      const costado=nave?6:casa?elige([1,1,24,31]):elige([24,25,27,31,31]);
      const piso=torre?elige([26,27,28,28,29,30,31]):casa?elige([24,24,25,31]):elige([24,25,26,27,28,31]);
      const balcon=torre&&pisos>2&&[27,28,29,31].includes(piso);
      const teja=(casa&&azar()<.57)||nave;
      const colorFrente=frente>=14&&frente<22?NEUTRO:tint;
      // Las huellas geográficas no siempre indican qué costado da a la calle.
      for(const signo of [1,-1]) {
        const n=repeticiones(w,nave?14:torre?12:8.6), m=repeticiones(d,nave?13:8.5);
        if(frente>=14&&frente<22&&n>1&&n<9&&detalle) {
          for(let j=0;j<n;j++) {
            const local=14+(frente-14+j*3)%8;
            plano(signo*(-A+w*j/n),-.12,signo*B, signo*w/n,0,0, 0,bajo+.12,0, local,1,1,NEUTRO,.62);
          }
        } else {
          plano(-signo*A,-.12,signo*B, signo*w,0,0, 0,bajo+.12,0, frente,n,1,colorFrente,.62);
        }
        plano(signo*A,-.12,signo*B, 0,0,-signo*d, 0,bajo+.12,0, costado,m,1,tint,.58);
        if(pisos>1) {
          plano(-signo*A,bajo,signo*B, signo*w,0,0, 0,h-bajo,0, piso,repeticiones(w,8.6),pisos-1,tint,.83);
          plano(signo*A,bajo,signo*B, 0,0,-signo*d, 0,h-bajo,0, torre&&piso===30?30:costado,m,pisos-1,tint,.83);
        }
      }
      if(teja) {
        // Cubierta inclinada con dos aguas. La cumbrera sigue el lado largo.
        const subida=Math.min(nave?2.1:.96,w*.115);
        for(const signo of [1,-1]) {
          plano(signo*(A+.055),h,signo*(B+.06), 0,0,-signo*(d+.12), -signo*(A+.055),subida,0,
            nave?4:3,repeticiones(d,7),repeticiones(A,4),cubierta);
          // Triángulo del hastial: se hace coincidir el último vértice con el ápice.
          plano(-signo*A,h,signo*B, signo*w,0,0, 0,subida,0, 0,1,1,tint);
          const i=posiciones.length;
          for(const j of [i-6,i-3]) {
            posiciones[j]=cx+signo*B*sin;
            posiciones[j+2]=cz+signo*B*cos;
          }
          indices.length-=3;
        }
      } else {
        plano(-A,h,B, w,0,0, 0,0,-d,2,repeticiones(w,10),repeticiones(d,5),cubierta);
      }
      if(!detalle) continue;

      // La calle se lee por los salientes, aun con luz rasante.
      if(!nave) for(const signo of [1,-1]) {
        const tienda=frente>=14&&frente<22;
        const vuelo=tienda?.58:casa?.31:.48;
        const nivel=bajo*(tienda?.68:casa?.915:.88);
        caja(0,nivel,signo*(B+vuelo*.45),w*.992,.125,vuelo,tienda?0xebe2cb:0xf7f5ed,0,true);
        if(tienda) {
          const n=repeticiones(w,8.6),locales=n<9?n:1;
          const tramo=w*.992/locales;
          for(let j=0;j<locales;j++){
            const id=(frente-14+j*3)%8,aviso=NEGOCIOS[id];
            const cenefa=parseInt(aviso[2].slice(1),16),neon=parseInt(aviso[4].slice(1),16);
            const x=signo*(-A*.992+j*tramo), z=signo*(B+vuelo*.95);
            plano(x,nivel-.16,z,signo*tramo,0,0,0,.16,0,0,1,1,cenefa);
            plano(x,nivel-.119,z+signo*.016,signo*tramo,0,0,0,.047,0,32,1,1,neon);
            if(tramo>4.4&&bajo>2.92)banderola(x+signo*.25,nivel+.16,signo*B,signo,id);
          }
        }
        if(balcon) {
          const largo=w*(piso===29?.74:.92), centro=piso===29?w*.105*signo:0;
          for(let k=1;k<pisos;k++) {
            const yl=bajo+(k-1)*alto;
            caja(centro,yl-.12,signo*(B+.31),largo,.18,.65,0xf8f6ed,0,true);
            // Baranda frontal de vidrio ahumado, con un remate metálico.
            const X=centro-signo*largo*.5, Z=signo*(B+.608);
            plano(X,yl+.06,Z,signo*largo,0,0,0,.72,0,0,1,1,0x78a0a9,.38);
            plano(X,yl+.78,Z,signo*largo,0,0,0,.048,0,0,1,1,0xd5d9d9);
          }
        }
        if(torre) {
          const ancho=Math.min(1.18,w*.085);
          caja(signo*(-A+ancho*.53),bajo-.04,signo*(B+.086),ancho,h-bajo+.35,.22,acento);
          // Solo algunas torres llevan una línea de luz en el acceso o en la cornisa.
          if(w>7&&variacion%3!==0){
            const luz=LUCES[variacion%LUCES.length];
            plano(-signo*A*.72,nivel+.033,signo*(B+vuelo*.95+.012),signo*w*.72,0,0,0,.043,0,32,1,1,luz);
            if(pisos>5&&variacion%4===1){
              plano(-signo*A*.96,h+.09,signo*(B*.97+.014),signo*w*.96,0,0,0,.084,0,32,1,1,luz);
            }
          }
        }
      }
      if(!teja) {
        if(torre || h>9) {
          caja(0,h,0,w*.97,.24,d*.97,0xe4dfd2,2);
          caja(-w*.12,h+.24,d*.09,w*.33,Math.min(h*.16,3.05),d*.34,0xd4d1c8,2);
          caja(w*.25,h+.24,-d*.19,w*.23,1.27,d*.22,0xabb3b2,4);
        } else if(azar()<.54 && w>4 && d>4) {
          caja(w*.17,h,-d*.27,1.59,.81,1.13,0xc8c9c1,4);
        }
      }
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
    return grupo;
  }
  function liberar() {
    material.map.dispose();
    material.emissiveMap.dispose();
    material.dispose();
  }
  return {crear,hora,liberar};
}
