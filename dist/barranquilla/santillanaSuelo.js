// Eje de las torres de Santillana. El agua y el solado se apoyan sobre
// una terraza dentro del predio. La cancha tiene su propio basamento.
export const ejeSantillana=[-2838.711,-1814.281,-1.963495]
const [x,z,a]=ejeSantillana,c=Math.cos(a),s=Math.sin(a)
export const puntoSantillana=(u,v)=>[x+c*u+s*v,z-s*u+c*v]
export const nivelPatio=cota=>cota(...puntoSantillana(22,-33))
export function nivelarSantillana(cota){
 const nodos=[],nivel=nivelPatio(cota)
 const rampa=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
 for(let X=-2840;X<=-2778;X+=2)for(let Z=-1810;Z<=-1758;Z+=2){
  const u=(X-x)*c-(Z-z)*s,v=(X-x)*s+(Z-z)*c
  // El acceso interior se curva hacia la cancha. Mantener su cota
  // y la del andén de la 56 incluso en las juntas de la malla de 2 m.
  const oeste=Math.max(6.5,8.52-.39*(v+52.8),3.9-.08*v)
  if(u<=oeste||u>=33.48||v>=-17||v<=-69)continue
  const patio=Math.min((33.48-u)/2.11,(-17-v)/1.92,(v+54)/4.15)
  const juegos=Math.min((22.6-u)/3.1,(v+69)/3.28)
  const t=rampa(Math.min((u-oeste)/Math.max(1.06,12.48-oeste),(-17-v)/1.92,Math.max(patio,juegos)))
  if(!t)continue
  const origen=cota(X,Z)
  nodos.push([X,Z,Math.round(1000*(origen+(nivel-origen)*t))])
 }
 return nodos
}
