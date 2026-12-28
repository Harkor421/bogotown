// Modelos de las tres torres. Las plantas altas se simplificaron contra las
// unidades 305 y la base OSM, cerrando los vacíos de circulación interna.
// Las áreas de oficinas, el vidrio y los colores se interpretan en OFICINAS.md.
const wtc=682930062,universo=695758843,manzur=206135988
const vidrio=0x263d50,blanco=0xf1ede4,metal=0xa5aeb2,marfil=0xe8dfce,gris=0x979da1
export const alturaOficina=id=>id===wtc?50.2:0
function tramo(desde,hasta,y,h,p){
 return {desde,hasta,y,h,anillos:[new Float32Array(p)]}
}
const plantas=new Map([
 [wtc,[tramo(2,2,2.72,8.3,[-585.0,-423.7,-598,-399,-598,-391.25,-580,-385.8,-578.79,-385.35,-564.25,-411.75,-565.48,-416.95]),
  tramo(3,15,8.3,50.2,[-584.5,-422.9,-597,-399,-597,-391.8,-580,-386.95,-578.35,-387.15,-564.45,-411.65,-565.62,-416.35])]],
 [universo,[
  tramo(4,6,9.36,18.72,[-209.6,7.8,-226.3,20.4,-213.7,37.1,-197,24.6]),
  tramo(7,18,18.72,56.16,[-209.9,9.9,-224.2,20.7,-213.4,35,-199.1,24.3])]],
 [manzur,[
  tramo(2,8,4.15,25.06,[2463.5,1772.6,2460.65,1781.4,2475.56,1788.54,2477.5,1780,2482.4,1780.6,2480.55,1790.9,2486.4,1793.7,2489.1,1792.7,2497.3,1766.7,2489.1,1764.1]),
  tramo(9,9,25.06,28.08,[2489.1,1764.1,2484.05,1768.2,2482.4,1780.6,2480.55,1790.9,2486.4,1793.7,2489.1,1792.7,2497.3,1766.7])]]
])
export function oficina(b){
 const t=plantas.get(b.osm)
 if(!t)return
 b.oficina=true;b.retranqueos=t
 if(b.osm===wtc)b.pisos=15
}
export function alzadoOficina(b,detalle,marco,plano,caja,techo,avisos){
 const w=b.osm===wtc,m=b.osm===manzur
 const cara=(x,y,z,l,h,c)=>plano(x,y,z,l,0,0,0,h,0,0,1,1,c,.83)
 const inicial=b.retranqueos[0]
 for(const t of [{anillos:[b.huella],y:0,h:inicial.y,desde:1,hasta:inicial.desde-1},...b.retranqueos]){
  const p=t.anillos[0],plantas=t.hasta-t.desde+1,piso=(t.h-t.y)/plantas
  for(let i=0;i<p.length;i+=2){
   const k=(i+2)%p.length,L=Math.hypot(p[k]-p[i],p[k+1]-p[i+1])
   if(L<.01)continue
   const X=p[i],Z=p[i+1],dx=(p[k]-X)/L,dz=(p[k+1]-Z)/L
   marco(X,Z,dx,dz)
   function texto(n,x,y,z,ancho,h,color){
    avisos.push({x:X+x*dx-dz*z,z:Z+x*dz+dx*z,dx,dz,w:ancho,y,h,nombre:n,colores:[null,0,color]})
   }
   const base=!t.y,eje=i/2
   const fachada=w?base?(eje===6||eje===0):eje===0:m?base?eje===0:eje===1:!base&&eje===0
   cara(0,t.y,0,L,t.h-t.y,w?blanco:marfil)
   if(L<2)continue
   if(w&&base){
    cara(0,.02,.035,L,t.h-.04,0xb09f92)
    if(eje===5||eje===6){
     const ancho=5.6,x=L*.56
     cara(x,.02,.061,ancho,2.4,0x333e45)
     for(let k=.16;k<2.4;k+=.15)cara(x,k,.088,ancho,.04,0x545655)
    }
    caja(L/2,t.h-.25,.12,L,.25,.28,blanco,0,true)
    continue
   }
   if(w&&t.desde===2){
    cara(0,t.y+.38,.034,L,t.h-t.y-1,vidrio)
    if(detalle)for(let z=0;z<L;z+=2.15)cara(z,t.y+.4,.06,.087,4.68,metal)
    caja(L/2,t.y+2.71,.09,L,.4,.21,blanco)
    caja(L/2,t.h-.37,.12,L,.42,.27,metal)
    continue
   }
   if(w&&t.desde===3&&eje===2){
    for(let z=t.y+.44;z<t.h-1;z+=piso){
     cara(.4,z,.086,L*.64,piso*.37,vidrio)
     cara(0,z-.21,.086,L,.04,gris)
    }
    continue
   }
   if(m&&base){
    if(L>10){
     cara(.15,.12,.05,L-.3,3.58,vidrio)
     for(let j=0;j<L;j+=2)caja(j,0,.11,.15,3.9,.18,metal)
     if(fachada)texto('FISCALÍA',L*.51,2.4,.23,5,.88,'#f5f4ed')
    }
    continue
   }
   const macizo=m&&((t.desde===2&&[3,4,5].includes(eje))||(t.desde===9&&[1,2,3].includes(eje)))
   if(macizo){
    if(detalle)for(let j=.55;j<L;j+=.55)cara(j,t.y,.023,.025,t.h-t.y,gris)
    if(eje===3&&t.desde===9){
     texto('TORRE',L/2,26.7,.07,3.8,.99,'#332e28')
     texto('MANZUR',L/2,25.76,.07,4.2,.95,'#332e28')
    }
    continue
   }
   for(let j=0;j<plantas;j++){
    const y=t.y+piso*j
    const altura=base?piso*.71:w?piso*.92:m?piso*.82:piso*.53
    const ancho=base?L-.28:L-.08
    const arranque=base?y+.08:y+piso-altura
    const tono=m?0x192936:w?0x344d61:0x243647
    cara((L-ancho)/2,arranque,.018,ancho,altura,tono)
    if(detalle){
     const n=Math.ceil(L/(m?4.4:2.7))
     for(let v=0;v<n;v++){
      const u=(v+.07)*L/n,c=(v+j*2)%5===0?0x708694:w?0x50687e:0x41556a
      cara(u,arranque+altura*.36,.024,L/n*.88,altura*.54,c)
      cara(v*L/n,arranque,.041,.063,altura,metal)
     }
    }
    if(m){
     for(let v=0;v<4;v++)caja((v+.05)*L/4,y,.09,.18,piso,.23,blanco)
     caja(L/2,y,.3,L,.48,.68,marfil,0,true)
    }else if(!w){
     caja(L/2,y,.10,L,piso*.42,.22,marfil)
     cara(0,y+.16,.233,L,.07,gris)
     if(detalle)caja(L/2,y+piso*.4,.17,L,.1,.31,blanco)
    }else caja(L/2,y,.105,L,.17,.26,blanco,0,true)
   }
   if(w&&t.desde===3&&fachada){
    caja(L/2,t.y+1.2,.12,L,2.09,.35,blanco,0,true)
    texto('WORLD TRADE CENTER',L/2,t.y+1.37,.345,L*.78,1.69,'#192024')
   }
   if(!w&&!m&&!base&&fachada){
    const nucleo=L*.245
    caja(L*.5,t.y,.45,nucleo,t.h-t.y,.90,blanco)
    for(const s of [-1,1])caja(L*.5+s*(nucleo*.5+.49),t.y,.33,.89,t.h-t.y,.67,vidrio)
   }
   if(base&&L>10&&detalle){
    const n=Math.ceil(L/5)
    for(let v=0;v<=n;v++)caja(v*(L-.36)/n+.18,0,.17,.34,piso,.33,blanco)
    caja(L/2,piso-.44,.28,L,.34,.64,metal,0,true)
   }
  }
  techo({...b,huella:p,h:t.h},2,0xc7c6bd)
 }
}
