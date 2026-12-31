// Palm Avenue, calle 99. Fuente y límites en source/barranquilla/norte/palmAvenue.md.
const {sin,cos}=Math
const torres=[[-2888.1,-1858.8,-.25,32.3,11.6],[-2944.7,-1863.8,0,38.2,14.1]]
const entrada=[-2879.3893641,-1823.8595865,.9942507658]
const pares=[-1,1],salmon=0xd18a65,tierra=0xa75b43,coral=0xc47754,canto=0xd99b77
const arena=0xe8c5a2,cal=0xf8edd8,perfil=0xb7b7ac,pizarra=0x383a39,hierro=0x54443c
const vidrio=[0x516a79,0x77969b,0x5b797e,0x6b868f,0x3b5963,0x476579,0x698695]
const caja=d=>(x,y,z,w,h,f,c,a=0)=>d.caja(x,y,z,w,h,f,a,c)
// Cada par [fin de tramo, fondo] se mide desde el centro de su torre.
// Los dos contornos se leen en X creciente. El primero mira al acceso.
// Se promedian las diferencias de centímetros en los muros casi paralelos.
const perfilesPalm=[
 [
  [[-11.5,5.94],[-4.41,4.2],[-1.34,5.69],[4.83,4.77],[6.92,5.62],[10.7,4.05],[16.03,5.32]],
  [[-2.77,5.3],[-.89,3.1],[2.76,5.42],[4.66,3.27],[10.68,5.93],[14.45,5.28],[16.03,4.42]]
 ],[
  [[-13.5,6.85],[-5.7,4.7],[-2.3,6.7],[4.4,5.9],[6.8,6.9],[13.3,5.3],[19.1,7]],
  [[-3.6,7.1],[-1.5,3.4],[2.5,5.9],[4.6,3.4],[11.3,6.3],[15.4,5.4],[19.1,4.7]]
 ]
]
// Ventana doble con antepecho claro entre vanos. La envolvente de
// ladrillo llega hasta el recorte de las dos hojas. Se retrasa el cristal
// para que el dintel le haga sombra al pasar el sol sobre la terraza.
function testeroHotel(d,b,x,inicio,alto,techo){
 const z=.34
 b(x-.049,techo+.213,0,.161,.426,13.986,coral)
 b(x-.078,techo+.444,0,.203,.059,14.036,0x8b624f)
 if(d.detalle){
  // Tapa del peto, paño retrasado y los perfiles que asoman en cubierta.
  b(x+3.784,techo+.677,1.07,1.31,.554,4.262,0x978579)
  b(x+3.77,techo+.958,1.07,1.55,.068,4.334,0xc5b098)
  for(const v of [-5.702,-.817,4.479]){
   b(x+.331,techo+.739,v,.025,.839,.027,0x76706d)
   b(x+.331,techo+1.191,v,.041,.069,.041,0xa0978c)
  }
 }
 for(let k=0;k<20;k++){
  const y=inicio+k*alto,h=y+1.572
  // El paño claro ocupa el espacio entre ventanas. Se interrumpe antes de la coronación.
  if(k)b(x-.057,y+.046,z,.116,alto-1.258,1.758,0xe7bda2)
  if(!d.detalle){
   b(x-.056,h,z,.118,1.221,1.575,vidrio[(k+2)%7])
   continue
  }
  // Abertura dividida, bisel, vierteaguas, pequeño canal de sombra y marco.
  d.planta('palm-oeste-biseles',x,h,z,0,1,c=>{
   for(const s of pares){
    c(-.057,0,s*.834,.134,1.296,.108,0xc88461)
    c(-.089,0,s*.771,.055,1.214,.043,0x9d9b99)
    c(-.087,s*.585,0,.051,.046,1.571,0xb1afaa)
   }
   c(-.092,0,0,.059,1.204,.057,0xaba7a1)
   c(-.088,-.635,0,.214,.063,1.763,0xe7d5c4)
   c(-.111,-.683,0,.141,.029,1.725,0x9a7261)
   c(-.073,.628,0,.167,.064,1.698,0xab7764)
  })
  // El ritmo de las hojas se mantiene aunque cambie su luminosidad.
  for(const s of pares)b(x-.035,h,z+s*.389,.065,1.136,.747,vidrio[(k*3+(s<0?2:1))%7])
 }
}
// Desde la 99C asoman las alas de ladrillo y una pareja de surcos
// oscuros. Se leen las bandas en altura. Los parteluces son aproximados.
function bandaParque(d,j,i,x,y,z,l,vuelo=0){
 d.planta('palm-57-'+j+'-'+i,x,y,z,0,1,g=>{
  if(vuelo){
   const fondo=vuelo-.061
   g(0,2.739,-.085,l-.022,.222,.25,0x754636)
   g(0,1.162,-fondo,l-.143,.112,.098,0x743c34)
   if(!d.detalle)return
   for(const s of pares){
    g(s*(l*.5-.066),1.603,-fondo*.5,.143,3.046,fondo,0xae654d)
    g(s*(l*.5-.129),1.587,-.203,.056,2.267,.061,pizarra)
   }
   g(0,1.811,-.118,l-.43,.039,.06,perfil)
   return
  }
  const ext=j?.062:.029
  g(0,.844,-.096,l-.313,.162,.262,canto)
  g(0,2.219,-.059,l-.236,.143,.221,0xbe7654)
  if(!d.detalle)return
  const n=l>10?4:l>5.48?2:1
  for(let k=0;k<n;k++){
   const e=(k-(n-1)*.5)*l*(n===4?.237:.476)
   const w=l*(n===4?.174:n===2?.353:.648)
   g(e,2.091+ext,-.087,w+.031,.064,.104,0x674d42)
   g(e,1.572,-.078,.068,1.118,.086,perfil)
   for(const s of pares)g(e+s*(w*.5-.012),1.564,-.075,.053,1.131,.078,hierro)
  }
 })
}

function torre(d,p,j){
 const [X,Z,a,w,f]=p
 d.orientar(X,Z,a)
 const b=caja(d),alta=d.detalle
 const alto=3.04,inicio=4.15,techo=inicio+20*alto
 // El borde más bajo de la segunda torre está 1,42 m bajo el centro.
 const extremo=perfilesPalm[j][0].at(-1)[0],base=j?1.742:1.233
 // El remate corresponde al eje alto de cada torre.
 b(.863,techo+.41,0,w*.114,1.44,f-.81,salmon)
 b(.863,techo+1.18,0,w*.114+.21,.16,f-.66,canto)
 function ventana(x,y,z,an,h,r,t){
  b(x,y,z,an,h,.126,vidrio[t%vidrio.length])
  if(!alta)return
  b(x,y-h*.5-.034,z+r*.047,an+.129,.084,.214,arena)
  if(y<26&&an>1.75)for(const m of pares)
   b(x+m*an*.165,y,z+r*.074,.051,h,.059,perfil)
 }
 for(const r of pares){
  const tramos=perfilesPalm[j][r>0?0:1]
  let ini=-extremo
  for(const [i,[fin,fondo]] of tramos.entries()){
   const x=(ini+fin)/2,l=fin-ini,z=r*fondo
   const hueco=r>0?(i===1||i===5):(i===1||i===3)
   const retranqueo=hueco?Math.min(tramos[i-1][1],tramos[i+1][1])-fondo:0
   // La unión entre las mitades va por dentro del volumen, a Z=0.
   b(x,(techo-base)*.5,z*.5,l,techo+base,fondo,hueco?tierra:salmon)
   b(x,techo+.174,z-r*.109,l,.469,.229,coral)
   b(x,techo+.441,z-r*.101,l,.091,.298,canto)
   if(l>3.63&&!hueco){
    b(x,1.82,z+r*.03,l-.118,4.211,.181,arena)
    b(x,1.93,z+r*.138,l*.817,3.26,.124,vidrio[4])
    b(x,3.829,z+r*.18,l-.084,.236,.605,cal)
    if(alta)for(let m=1;m<=4;m++)b(x+(m-2.5)*l*.165,1.94,z+r*.21,.067,3.34,.071,perfil)
   }
   for(let k=0;k<20;k++){
    const y=inicio+k*alto,t=(5*k+2*i+j+(r+1)*2)%7
    if(r<0&&!hueco&&l>3.58)bandaParque(d,j,i,x,y,z,l)
    if(hueco){
     // La losa avanza dentro del retranqueo sin atravesar el machón.
     const vuelo=Math.min(1.48,retranqueo-.064),an=Math.min(1.929,l-.069)
     const lado=i===1?-1:1,u=x+lado*(l-an)*.5
     if(r<0)bandaParque(d,j,i,x,y,z,l,vuelo)
     b(u,y+1.29,z+r*.028,an*.84,2.294,.104,vidrio[t])
     b(u,y+.057,z+r*(vuelo*.5),an,.179,vuelo,arena)
     b(u,y+.586,z+r*(vuelo-.068),an,.916,.128,coral)
     if(l-an>1.1){
      const v=x-lado*an*.5
      if(l-an>3.9)for(const m of pares)
       ventana(v+m*.231*(l-an),y+1.573,z,.357*(l-an),1.142,r,t+m+3)
      else ventana(v,y+1.573,z,.697*(l-an),1.142,r,t+3)
     }
     if(alta){
      b(u,y+1.075,z+r*(vuelo-.068),an,.078,.147,perfil)
      b(u,y+1.344,z+r*.102,.067,2.367,.068,perfil)
     }
    }else if(l>10){
     for(let n=0;n<4;n++)ventana(x+(n-1.5)*l*.237,y+1.579,z,l*.174,1.122,r,t+n)
    }else if(l>5.48){
     for(const m of pares)ventana(x+m*l*.238,y+1.587,z,l*.353,1.143,r,t+m+3)
    }else if(l<=2.49)ventana(x,y+1.609,z,l*.395,.889,r,t)
    else ventana(x,y+1.57,z,l*.648,1.153,r,t+1)
   }
   ini=fin
  }
 }
 // La foto desde el Crowne Plaza muestra una sola banda clara de
 // ventanas dobles en el testero occidental de la torre de la 57.
 // Se mantiene la estimación anterior donde no llega esa visual.
 for(const s of pares){
  if(j===1&&s===-1){
   testeroHotel(d,b,-extremo,inicio,alto,techo)
   continue
  }
  b(s*(extremo+.012),techo*.5,-.54,.071,techo,f*.217,tierra)
  for(let k=0;k<20;k++){
   const y=inicio+k*alto
   b(s*(extremo+.046),y+1.53,-.52,.116,1.107,f*.155,vidrio[(k+j+1)%7])
   b(s*(extremo+.038),y+1.573,2.67,.107,.946,f*.118,vidrio[(k+j+3)%7])
   if(alta){
    b(s*(extremo+.073),y+.928,-.534,.224,.087,f*.172,arena)
    b(s*(extremo+.071),y+1.051,2.67,.196,.083,f*.137,arena)
   }
  }
 }
 d.orientar()
}

function porteria(d){
 d.orientar(...entrada)
 d.adoquin(0,2.36,7.42,5.47,0xb5a694)
 const b=caja(d)
 // El portón cartografiado mide 7,40 m. La cabina queda a un lado.
 for(const s of pares){
  b(s*3.94,1.56,-.48,.46,5.58,1.12,coral)
  b(s*3.94,.29,-.46,.54,1.72,1.19,tierra)
  b(s*1.85,1.11,-.39,3.676,2.35,.132,hierro)
  b(s*1.85,2.28,-.286,3.66,.09,.117,perfil)
  if(d.detalle)for(let i=0;i<11;i++)b(s*1.85,.2+i*.183,-.31,3.646,.1,.09,0x805a41)
 }
 b(0,1.07,-.256,.106,2.54,.081,pizarra)
 b(-5.58,1.14,-1.47,2.81,4.53,3.09,arena)
 b(-5.56,1.99,.092,2.51,1.46,.14,vidrio[4])
 b(-4.163,1.99,-1.48,.12,1.46,2.52,vidrio[5])
 b(-5.56,1.21,.138,2.78,.127,.46,cal)
 b(-5.56,3.38,-1.29,3.44,.224,3.99,cal)
 b(0,4.17,-.65,8.75,1.34,3.23,arena)
 b(0,4.92,-.65,9.08,.183,3.52,cal)
 b(0,3.506,-.65,8.82,.108,3.44,tierra)
 d.panel(0,4.22,1.012,0,6.34,.95,'palm-nombre',g=>{
  g.textAlign='center';g.textBaseline='middle';g.font='bold 91px Georgia'
  g.fillStyle='#48362c';g.fillText('P A L M   A V E N U E',512,68,969)
 })
 if(d.detalle){
  for(const u of [-6.73,-5.56,-4.39])b(u,1.98,.193,.069,1.41,.08,perfil)
  b(-3.53,.64,.71,.11,1.48,.116,pizarra)
  b(-3.53,1.29,.71,.29,.42,.19,hierro)
  b(-3.53,1.35,.821,.17,.13,.061,0x799196)
  for(const u of [-2.7,0,2.7])b(u,3.447,.57,.55,.04,.166,cal)
 }
 for(const x of [-7.89,5.7]){
  b(x,.02,-.76,2.36,1.02,1.54,coral)
  b(x,.55,-.76,2.47,.12,1.67,arena)
  b(x,.67,-.76,2.26,.32,1.42,0x507434)
  d.arbol(x,-.76,x<0?8.1:6.84,'palma')
  if(d.detalle)for(let i=-2;i<=2;i++)d.esfera(x+i*.43,.928,-.31,.358,.31,.35,0x628337)
 }
 d.orientar()
}

const [x,z,a]=entrada
export const palmAvenue=[{
 id:'buena-palm-avenue',n:'Palm Avenue',dir:'Calle 99 #56-41',
 fuente:'https://noesis.uis.edu.co/server/api/core/bitstreams/51f7c9f1-c240-4e0f-a757-841b69a24a0f/content#page=23',
 x:x+14*sin(a),z:z+14*cos(a),a:-a,elevacion:-.169,radio:215,
 perspectivas:[
  {vista:'ventanas',nombre:'Ventanas hacia la terraza',origen:[-2944.7,-1863.8],
   ojo:[-2971.96,59.083,-1857.071],rumbo:.904,inclinacion:-.086,campo:45,encuadre:.341},
  {vista:'desde-santillana',nombre:'Desde el costado de Santillana',origen:[-2845.2,-1787.2],
   ojo:[-2845.2,1.697,-1787.2],rumbo:-.636,inclinacion:-.329,campo:51.4,encuadre:.551},
  {vista:'torres',nombre:'Ambas torres',origen:torres[0].slice(0,2),
  ojo:[-2916.7,36.29,-1749.55],rumbo:-.116,inclinacion:.034,campo:49,encuadre:.637},
  {vista:'bandas',nombre:'Hacia las dos alas desde la 57',origen:torres[1].slice(0,2),
   ojo:[-2996.827,59.07,-1956.03],rumbo:2.568,inclinacion:.247,campo:45.13,encuadre:.661},
  {vista:'entrantes',nombre:'Vista desde la transversal',origen:[-2950.47,-1892.364],
   ojo:[-2950.47,1.754,-1892.364],rumbo:2.918,inclinacion:-.691,campo:74,encuadre:.617}
 ],
 residenciaPropia:670850177,ocultar:torres.map(([X,Z])=>[X,Z]),
 dibujar(d){
  for(const [j,p] of torres.entries())torre(d,p,j)
  porteria(d)
 }
}]
