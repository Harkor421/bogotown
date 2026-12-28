// Proyección aproximada de la planta urbanística, con origen en el centro
// de cada espacio. U avanza hacia el acceso sur, V hacia las torres bajas.
export const piscinaFirenze={x:-3839.5,z:-8.38,l:20.4,w:6.64}
export const canchaFirenze={x:-3848.78,z:51.64,l:18.6,w:10.6}
const dx=-.036,dz=Math.sqrt(1-dx*dx)
export function localFirenze({x:u,z:v},x,z){
 return [(x-u)*dx+(z-v)*dz,(z-v)*dx-(x-u)*dz]
}
export function vasoFirenze(x,z){
 const f=piscinaFirenze
 if(Math.abs(x-f.x)>4||Math.abs(z-f.z)>11)return false
 const [u,v]=localFirenze(f,x,z)
 return Math.abs(u)<9.52&&Math.abs(v)<2.74&&Math.abs(u+5.5)>.33
}
export function obstaculoFirenze(x,z,r,y){
  if(x< -3857-r||x> -3833+r||z< -19-r||z>62+r)return false
  if(z>30){
   const [u,v]=localFirenze(canchaFirenze,x,z)
   return y<3.7&&Math.abs(Math.abs(u)-8.86)<r+.05&&Math.abs(v)<r+.06
  }
  const [u,v]=localFirenze(piscinaFirenze,x,z)
  return y<.7&&Math.abs(u)<8.86+r&&Math.abs(Math.abs(v)-4.08)<.29+r
}
export function patioFirenze(cota,cy,detalle,marco,plano,caja){
 for(const f of [piscinaFirenze,canchaFirenze]){
  const {x,z,l,w}=f,y=cota(x,z)-cy
  marco(x,z,dx,dz)
  const suelo=(u,v,a,b,t,h)=>plano(u-a/2,y+h,v+b/2,a,0,0,0,0,-b,0,1,1,t)
  const tiza=0xf9f5dc
  suelo(0,0,l,w,f===piscinaFirenze?0xf2e4cb:0x58acb7,.036)
  if(f===piscinaFirenze){
   // Baldosas claras y dos franjas de jardín flanquean los vasos.
   for(const s of [-1,1]){
    suelo(0,3.51*s,l,.62,0xded2b9,.042)
    caja(0,y-.035,4.08*s,17.54,.36,.55,0xd4cbaf)
    if(detalle)for(let j=0;j<38;j++){
     const h=.28+.16*Math.sin(j*3.8)**2
     caja((j-18.5)*.458,y+.292,4.08*s,.45,h,.51,[0x527535,0x68883c,0x7c933e][j%3])
    }
    for(let j=-10;j<=10;j++)suelo(j,3.22*s,.014,.95,0xbeb297,.057)
   }
   for(const [u,a] of [[-7.67,3.69],[2.175,14.69]]){
    suelo(u,0,a,5.48,0x38acdb,.058)
    if(!detalle)continue
    for(const s of [-1,1]){
     suelo(u,s*2.68,a,.09,0x207faa,.071)
     suelo(u+s*(a/2-.046),0,.09,5.46,0x207faa,.072)
    }
    // Líneas de la lámina de agua. No sobresalen hacia el sendero.
    for(let k=0;k<Math.floor(4*a);k++){
     const z=2.35*Math.sin(7.87*k),p=.4*Math.cos(3.52*k)
     suelo(u+p*(a-.66),z,.25+.14*Math.sin(k),.046,0x7ed2e4,.073)
    }
   }
  }else{
   for(const s of [-1,1]){
    suelo(6.6*s,0,4.2,4.1,0xc6684c,.054)
    suelo(8.7*s,0,.096,9.51,tiza,.07)
    suelo(0,4.71*s,17.44,.096,tiza,.072)
    for(const k of [-1,1])suelo(6.6*s,k*2.05,4.25,.085,tiza,.069)
    suelo(4.5*s,0,.085,4.12,tiza,.071)
    if(detalle){
     caja(8.86*s,y,0,.092,3.58,.11,0x555f63)
     caja(8.46*s,y+3.1,0,.85,.095,.08,0x626a6a)
     caja(8.1*s,y+2.87,0,.085,1.01,1.76,0xe8e6db,0,true)
     caja(8.012*s,y+3.235,0,.012,.035,.62,0xcd6534)
     for(const signo of [-1,1])caja(8.012*s,y+3.015,signo*.31,.012,.245,.035,0xcd6534)
     for(let j=0;j<14;j++){
      const a=j*Math.PI/7,b=(j+1)*Math.PI/7
      const u=.239*Math.cos(a),v=.239*Math.sin(a)
      const du=.239*Math.cos(b)-u,dv=.239*Math.sin(b)-v
      plano(7.78*s+u,y+3.03,v,du,0,dv,0,.037,0,0,1,1,0xde6930)
      plano(7.78*s+u,y+3.067,v,du,0,dv,-u*.14,0,-v*.14,0,1,1,0xde6930)
      if(j%2===0)caja(7.78*s+u*.81,y+2.77,v*.81,.019,.26,.018,tiza)
     }
    }
   }
   suelo(0,0,.093,9.44,tiza,.068)
   for(let j=0;j<36;j++){
    const a=j*Math.PI/18,c=Math.cos(a),s=Math.sin(a)
    plano(1.77*c,y+.076,1.77*s,-s*.322,0,c*.322,.099*c,0,.099*s,0,1,1,tiza)
   }
  }
 }
}
