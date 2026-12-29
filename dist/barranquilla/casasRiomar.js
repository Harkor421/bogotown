import {textoPlaca} from './placas.js'
// Frentes de vivienda en Riomar, Altos de Riomar y Villa Santos. El eje +Z mira a la calle.
// Todo queda hacia dentro de la huella original. Las fotos y los límites
// de cada interpretación se especifican en casasRiomar.md.
const {min,max,abs,ceil}=Math
const lados=[-1,1],tiza=0xfffdf6,hueso=0xf6f1e4,marco=0x332f2d,
  nogal=0x52352b,acero=0xc4c5bd,blanco=0xffffff,oscuro=0x20262a
const acotar=(x,a,b)=>max(a,min(x,b))

// Reduce el fondo si otra arista entra en la franja del balcón. Proyectar
// sobre el frente evita suponer que las huellas son ortogonales o convexas.
function retiro(b,l,B){
  const p=b.huella,j=b.frente*2
  let libre=min(.48,l*.079)
  if(!p)return libre
  if(!Number.isInteger(j)||j<0||j>=p.length||p.length<6||p.length%2||b.huecos?.length)return 0
  const k=(j+2)%p.length,dx=(p[k]-p[j])/l,dz=(p[k+1]-p[j+1])/l
  if(abs(dx*dx+dz*dz-1)>.001)return 0
  let u=l*.5,v=0
  for(let i=(k+2)%p.length;i!==k;i=(i+2)%p.length){
    const x=p[i]-p[j],z=p[i+1]-p[j+1],U=x*dx+z*dz-l*.5,V=x*dz-z*dx
    if(max(u,U)>=-B&&min(u,U)<=B){
      const t=abs(U-u)<1e-7?0:acotar((-B-u)/(U-u),0,1)
      const T=abs(U-u)<1e-7?1:acotar((B-u)/(U-u),0,1)
      const m=v+t*(V-v),n=v+T*(V-v)
      if(max(m,n)>=0)libre=min(libre,min(m,n)-.017)
    }
    u=U;v=V
  }
  return libre
}

export function detalleRiomar(b,l,pisos,bajo,plano,caja,tint,pared,inscribir){
  const f=b.ficha||{},mat=b.materiales,num=b.numeracion
  const villa=b.bajaNorte==='Villa Santos'
  if((b.tipo!=='casa'&&!(b.tipo==='edificio'&&b.bajaNorte&&b.relieveNorte))||b.censo||b.especial||b.retranqueos||f.nombre||f.giro||
     num?.[6]||!(l>=4.65&&l<=24.5)||!(bajo>=2.55&&bajo<=4.8)||
     !(pisos===1||pisos===2)||pared!==1||mat?.[4]||
     f.material&&f.material!=='plaster'&&f.material!=='concrete')return false
  const H=bajo*pisos,L=l*.5,borde=min(.44,.056*l),B=L-borde
  const d=retiro(b,l,B)
  if(!(d>.236))return false
  const id=b.osm??b.catastro??b.semilla??1
  const m=Math.imul(id^((b.semilla||0)>>>5),0x9e3779b1)>>>0,r=(m^(m>>>16))>>>0
  const alto=pisos===2,cubiertaLibre=!f.techo&&!f.colorTecho&&!mat?.[1]
  const textura=f.material==='concrete'?1:33
  const teja=cubiertaLibre&&(!villa||r%3===0)&&(alto?r%5===1||r%5===3:r%5===2)
  const pintura=f.color?tint:[tiza,hueso,0xf8f3ec,0xf5f5ef,0xeee9db][(r>>>9)%5]
  const hierro=villa&&r&4?0xf4f2ea:teja?marco:r&16?0xa5a696:0x383c3a
  const encintado=!f.material&&!f.color&&!alto&&!teja&&(r&12)===4
  const z=t=>(t-1)*d
  // t = 0 corresponde al fondo de la galería y t = 1 al límite predial.
  function cara(x,y,t,w,h,c,ao=1,n=0,u=1,v=1){
    plano(x-w*.5,y,z(t),w,0,0,0,h,0,n,u,v,c,ao)
  }
  function recorte(x,y,t,w,h,n,u,v,du,dv,c=blanco,ao=.91){
    plano(x-w*.5,y,z(t),w,0,0,0,h,0,n,du/496,dv/240,c,ao,u/496,1-(v+dv)/240)
  }
  function losa(x,y,t,w,h,c){
    caja(x,y,z(t*.5),w,h,d*t,c,0,true)
  }
  function retorno(x,y,t,h,s,c){
    plano(x,y,z(s>0?t:0),0,0,s>0?-t*d:t*d,0,h,0,0,1,1,c,.63)
  }
  function alero(x,y,w){
    const n=max(2,ceil(w/1.69))
    plano(x-w/2,y,0,w,0,0,0,.128,-d,3,w/4.38,.234,blanco)
    cara(x,y-.067,1,w,.069,0xc58054,.88,3,w/4.38,.052)
    plano(x-w/2,y+.059,-d,w,0,0,0,-.126,d,0,1,1,nogal,.72)
    for(let i=0;i<n;i++){
      const u=x+w*((i+.5)/n-.5)
      plano(u-.064,y-.429,z(.146),.128,0,0,0,.378,d*.726,0,1,1,marco,.84)
      cara(u,y-.102,.911,.157,.109,marco)
    }
  }
  function reja(x,y,t,w,h,c,paso){
    const n=acotar(ceil(w/paso),3,21)
    for(let i=0;i<=n;i++)cara(x+(w-.041)*(i/n-.5),y,t,.041,h,c,.78)
    for(const v of [.08,.911])cara(x,y+h*v,t+.012,w,.045,c)
  }
  // Las hojas individuales sobre la matera comparten los colores del
  // atlas. Se alterna su inclinación para evitar una tira plana de verde.
  function jardin(x,w){
    losa(x,.035,.81,w,.266,hueso)
    cara(x,.285,.844,w+.037,.064,tiza)
    const n=acotar(ceil(w/.478),2,7)
    for(let i=0;i<n;i++){
      const u=x+w*((i+.5)/n-.5),a=(r>>>(i*3))&7,h=.273+.022*a
      for(let k=-1;k<=1;k++){
        const t=.61+.051*k+.016*(i%2)
        plano(u-.072,.316,z(t),.144,0,0,k*.13,k?h*.73:h,.039,0,1,1,
          [0x477338,0x799342,0x507937][(i+1+k)%3],.45)
      }
    }
  }
  function ventana(x,w,arriba,ancha=false,conJardin=true){
    const bajoV=arriba?bajo:0,y=bajoV+(arriba?.792:.692)
    const h=dintel+bajoV-y,dist=ancha?.108:.073
    if(encintado&&!arriba){
      // Ladrillo bajo los dos lados del cerco blanco.
      const n=ceil(w/3.9),fila=(dintel+.179)/5
      for(let j=0;j<5;j++)for(let i=0;i<n;i++)recorte(x+(w+.233)*((i+.5)/n-.5),.019+j*fila,.045,
        (w+.233)/n,fila,25,2,14,492,22)
    }
    cara(x,y-.056,dist,w+.138,h+.122,arriba?hierro:acero,.76)
    if(ancha&&w>2.43)recorte(x,y,dist+.032,w,h,30,6,5,406,208,0xcedfe2)
    else if(w>1.54)recorte(x,y,dist+.032,w,h,arriba||teja?31:24,252,45,207,112)
    else recorte(x,y,dist+.032,w,h,31,30,45,141,112)
    for(const s of lados)cara(x+s*(w*.5+.041),y-.048,.215,.065,h+.112,tiza,.8)
    losa(x,y-.097,.344,w+.211,.088,pintura)
    if(!arriba&&teja&&conJardin)reja(x,y,.328,w,h,marco,.193)
    if(!arriba&&w>1.02&&!encintado&&conJardin)jardin(x,w-.036)
  }
  function garaje(x,w){
    cara(x,0,.045,w+.197,dintel+.093,oscuro,.71)
    const mixto=alto&&!teja&&(!villa||r&2)
    if(mixto){
      // Casetones claros sobre un zócalo de tablones oscuros.
      const y=dintel*.44,n=acotar(ceil(w/.853),3,7)
      recorte(x,.009,.095,w,y,29,4,12,103,173,0xb99984)
      for(let j=1;j<3;j++)cara(x,j*y/3,.119,w,.023,marco,.77)
      cara(x,y,.088,w,dintel-y,0xbdb6a7,.84)
      for(let i=0;i<n;i++)for(let j=0;j<2;j++){
        const u=x+w*((i+.5)/n-.5),h=(dintel-y)/2
        cara(u,y+j*h+.019,.124,w/n-.041,h-.038,pintura,.84)
        cara(u,y+j*h+.096,.161,w/n-.183,h-.19,0xe6e3da,.98)
      }
    }else{
      for(const s of lados)recorte(x+s*w*.249,.025,.081,w*.499,dintel-.046,9,
        20,54,157,167,teja?0x90776c:0xede0cb)
      cara(x,0,.115,.066,dintel,marco)
      if(!teja&&(r&32))reja(x,.022,.863,w,dintel-.012,hierro,.211)
    }
    for(const s of lados)cara(x+s*(w*.5+.052),.014,.251,.093,dintel+.068,pintura,.64)
    if(!alto&&teja&&bajo-dintel>.777)alero(x,dintel+.34,w+.268)
  }

  // Cornisas, vigas y paredes no comparten la máscara de emisión del
  // vidrio. El paño 33 es el revoque fino y el 1 el concreto.
  cara(0,-.111,0,B*2,H+.111,pintura,.73,textura,max(1,Math.round(B/2.71)),pisos)
  for(const s of lados){
    cara(s*(B+borde*.5),-.111,1,borde,H+.111,pintura,.82,textura,.097,pisos)
    retorno(s*B,-.111,1,H+.111,-s,pintura)
  }
  plano(-B,.021,0,2*B,0,0,0,0,-d,2,B/1.08,.365,0xd4cdc2)
  if(teja)alero(0,H-.128,B*2)
  else losa(0,H-.165,1,B*2,.165,pintura)

  // El indicio de numeración solo se usa si corresponde a este frente.
  const placa=num?.[5]===1&&num[1]===(b.frenteAnterior??b.frente)&&Number.isFinite(num[4])&&num[4]>=0&&num[4]*.1<=l
  const ancho=acotar(l*.108,.968,1.431),limite=B-ancho/2-.185
  const puerta=placa?acotar(num[4]*.1-L,-limite,limite):
    (r&1?1:-1)*min(l*(l<7?.227:.107),limite)
  const lado=puerta>0?-1:1,dintel=acotar(bajo*.747,2.083,2.633)
  const vano=acotar(dintel-.319,1.951,2.253)
  cara(puerta,.024,.052,ancho+.198,dintel+.073,marco,.75)
  recorte(puerta,.058,.097,ancho,vano-.03,9,195,59,73,164)
  if(dintel>vano+.12)recorte(puerta,vano+.035,.103,ancho,dintel-vano-.035,31,31,46,139,66)
  cara(puerta+ancho*.366,.827,.157,.038,.465,0xd9b679)
  losa(puerta,.021,.897,ancho+.209,.075,0xe7decd)
  if(!alto&&(r&2))reja(puerta,.099,.753,ancho,dintel-.107,hierro,.163)
  // La luz de cortesía usa los mismos UV y ciclo de noche de la ciudad.
  recorte(puerta,dintel+.061,.24,.337,.071,9,206,39,28,7)
  const n=placa&&textoPlaca(num[2])
  if(n&&inscribir){
    const y=dintel-.276,paso=min(.078,.624/n.length)
    cara(puerta,y-.022,.926,paso*n.length+.087,.178,hueso)
    cara(puerta,y-.009,.95,paso*n.length+.064,.153,0x183046)
    inscribir(puerta,y,z(.977),n,paso)
  }
  let tieneGaraje=false
  for(const s of lados){
    const inicio=s*puerta+ancho*.5+.183
    let fin=B-.159
    if(s===lado&&fin-inicio>2.68&&(alto||l>8.4||r&4)){
      const w=min(fin-inicio,fin-inicio>=4.48?5.384:3.528)
      garaje(s*(fin-w*.5),w)
      fin-=w+.317
      tieneGaraje=true
    }
    const disponible=fin-inicio
    if(disponible<.819)continue
    const vanos=ceil(disponible/4.75),paso=disponible/vanos
    for(let i=0;i<vanos;i++){
      const w=min(paso*.919,3.914)
      ventana(s*(inicio+paso*(i+.5)),w,false,!teja&&!!(r&128),i===0)
    }
  }

  // Cerco modular de Villa Santos. Los dos postes dejan libre el acceso, y
  // el zócalo de mampostería solo ocupa el lado contrario al parqueadero.
  if(villa&&l>7.2&&d>.31){
    const porton=acotar(dintel*.796,1.79,2.113),pilastra=.174
    for(const s of lados){
      const inicio=s*puerta+ancho*.5+.216,fin=B-.094
      if(fin-inicio<.532)continue
      const cantidad=ceil((fin-inicio)/3.417)
      const paso=(fin-inicio)/cantidad
      const base=s===lado&&tieneGaraje?.042:.387
      for(let i=0;i<cantidad;i++){
        const u=s*(inicio+paso*(i+.5))
        if(base>.1)cara(u,.03,.914,paso-.017,base,pintura,.88,textura)
        reja(u,base,.946,paso-.074,porton-base,hierro,.163)
        // Remates de horquilla, como en el paño alto de la carrera 47.
        if(r&64){
          const n=acotar(ceil((paso-.074)/.163),3,21)
          for(let j=0;j<=n;j++){
            const x=u+(paso-.115)*(j/n-.5)
            plano(x-.016,porton,z(.946),.032,0,0,0,.122,.014,0,1,1,hierro)
          }
        }
        cara(s*(inicio+paso*i),.006,.981,.069,porton+.076,hierro)
      }
      const x=s*inicio
      losa(x,0,.982,pilastra,porton+.211,pintura)
      losa(x,porton+.211,.99,pilastra+.096,.091,tiza)
    }
    if(alto&&!teja&&tieneGaraje&&l>10&&(r&1)){
      const w=min(5.91,B-lado*puerta-ancho*.5-.511)
      if(w>1.31){
        const x=lado*(B-w/2-.12)
        losa(x,bajo-.387,.931,w,.137,0x304876)
        cara(x,bajo-.433,.968,w,.115,0x1e3860)
      }
    }
  }
  if(!alto){
    // Visera de las casas bajas de Altos de Riomar.
    if(!teja&&bajo-dintel>.551){
      const y=bajo-.416
      losa(0,y,.815,B*2,.12,pintura)
      cara(0,y-.044,.805,B*2,.046,0xafa897,.59)
    }
    return true
  }

  const balcon=teja?-lado:lado
  const panel=acotar(B*(teja?.28:.397),.61,2.738)
  const separador=-balcon*B*(tieneGaraje?.178:.063)
  const x1=balcon*separador+panel/2+.018
  const x2=-balcon*separador+panel/2+.158
  const w=B-x1,centro=balcon*(x1+w*.5),altoVidrio=min(dintel,bajo-.832)
  // Los vanos del segundo piso quedan a la sombra de la losa de cubierta.
  losa(0,bajo-.164,.872,B*2,.163,pintura)
  cara(centro,bajo,.053,w,bajo-.228,teja?0x948a7a:0x968e85,.62)
  const puertaVidrio=min(w-.269,5.568)
  recorte(centro,bajo+.089,.113,puertaVidrio,altoVidrio,26,18,7,457,194,0xe0e4de)
  for(const s of lados)cara(centro+s*(puertaVidrio*.5+.024),bajo+.084,.156,.045,altoVidrio,marco)
  losa(centro,bajo-.173,1,w,.226,tiza)
  const riel=teja?marco:acero
  for(const h of teja?[.119,.895,1.041]:[.101,.383,.694,1.031]){
    cara(centro,bajo+h,.971,w,.047,riel,.62)
    for(const s of lados)retorno(centro+s*w*.5,bajo+h,.96,.047,s,riel)
  }
  const barrotes=acotar(ceil(w/(teja?.199:1.35)),2,21)
  for(let i=0;i<=barrotes;i++)cara(centro+(w-.067)*(i/barrotes-.5),bajo+.052,.943,.061,1.025,riel,.61)
  if(!teja&&!f.material&&!f.color){
    // Revestimiento gris sobre la junta de los dos volúmenes superiores.
    const anchoP=panel-.02
    cara(separador,bajo,.793,anchoP,bajo-.165,r&512?0x75777c:0x827e79,.71,2,
      max(.5,anchoP/2.51),1.97)
    for(const s of lados)retorno(separador+s*anchoP/2,bajo,.793,bajo-.165,s,0x676662)
    if(anchoP>1.11&&(r&1024))for(let i=-1;i<=1;i++)
      caja(separador+i*anchoP*.281,bajo+.055,z(.883),.119,bajo-.225,d*.173,tiza)
  }
  const anchoR=B-.15-x2
  if(anchoR>.634){
    const cantidad=ceil(anchoR/4.264),paso=anchoR/cantidad
    for(let i=0;i<cantidad;i++)
      ventana(-balcon*(x2+paso*(i+.5)),min(paso*.898,teja?2.24:3.474),true)
  }
  return true
}
