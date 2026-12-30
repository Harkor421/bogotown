import {plantasVisibles,acabadoLejano,volumenesLejanos} from '../../../dist/barranquilla/horizonte.js'
import assert from 'node:assert/strict'
import * as T from '../../../dist/three.module.min.js'
import {acabadoMarquesina,acabadoPiscina,acabadoLocal,relojPiscina,luzVidrios} from '../../../dist/barranquilla/vidrios.js'

function inyectar(acabado){
 const material=acabado(new T.MeshLambertMaterial())
 const s={...T.ShaderLib.lambert,uniforms:{}}
 material.onBeforeCompile(s)
 assert.equal(s.fragmentShader.match(/#include <opaque_fragment>/g)?.length,1)
 assert.equal(s.vertexShader.match(/#include <project_vertex>/g)?.length,1)
 return s
}

const agua=inyectar(acabadoPiscina),pared=inyectar(acabadoLocal)
assert.ok(agua.vertexShader.includes('qvPuntoAgua='))
assert.ok(agua.fragmentShader.includes('vaso=aguaQV(diffuseColor.rgb)'))
assert.ok(agua.fragmentShader.includes('qvZona.w>1.5'))
assert.ok(pared.fragmentShader.includes('mix(vidrio,ahumado,baranda)'))
assert.ok(pared.fragmentShader.includes('luzJ*solNorte'))
for(const etapa of [pared.vertexShader,pared.fragmentShader]){
 assert.equal(etapa.match(/uniform sampler2D qvTechos;/g)?.length,1)
 assert.equal(etapa.match(/vec4 mapaQV\(vec3 p\)/g)?.length,1)
 assert.ok(etapa.includes('varying vec4 claseYPatio;'))
}
assert.ok(pared.vertexShader.includes('obstruccionQV(frentePos,frenteNormal)'))
assert.ok(pared.vertexShader.includes('claveQV(b)==origen'))
assert.ok(pared.vertexShader.includes('qvZona.w<1.5'))
assert.ok(!pared.fragmentShader.includes('vecinoQV('))
assert.ok(pared.fragmentShader.includes('claseYPatio.y*solNorte'))
assert.equal(agua.uniforms.qvTechos,pared.uniforms.qvTechos)
assert.equal(agua.uniforms.qvDiaAgua,pared.uniforms.solNorte)
assert.equal(agua.uniforms.qvSol,pared.uniforms.qvSol)
relojPiscina(7.12)
luzVidrios(.38,.81)
assert.equal(agua.uniforms.qvHoraAgua.value,7.12)
assert.equal(agua.uniforms.qvDiaAgua.value,.38)
assert.equal(pared.uniforms.ocasoNorte.value,.81)
assert.ok(!pared.uniforms.qvHoraAgua)
console.log('Material de agua y acabados de balcones con luz y reflejos compartidos')

// Un módulo de piso mantiene la información de cada vano. La escala
// de la segunda torre no debe cambiar ni el color ni el centro local.
import {tallerUrbano} from '../../../dist/barranquilla/tallerUrbano.js'
const celda=tallerUrbano(0,0,true)
const modulo=c=>{
 c(3,.91,-.73,2.045,1.18,.072,0x4a7785)
 c(-1,1,0,.208,2.97,.26,0xe6d5b9)
}
for(const [y,escala] of [[2,1],[5,.965]])celda.planta('prueba',12,y,14,0,escala,modulo)
const pisos=celda.terminar().getObjectByName('Pisos de vivienda')
assert.equal(pisos.count,2)
assert.equal(pisos.material.defines.PLANTA_QV,1)
const {position,color,medidasQV,posicionQV}=pisos.geometry.attributes
assert.equal(position.count,48)
assert.ok(medidasQV.array.every(v=>v>0))
for(let i=0;i<position.count;i++){
 const origen=position.getX(i)-posicionQV.getX(i)
 assert.ok(Math.abs(origen-(i<24?3:-1))<.0001)
 assert.ok(Math.abs(medidasQV.getZ(i)-(i<24?.072:.26))<.0001)
 assert.equal(color.getZ(i)>color.getX(i),i<24)
}
const alzado={...T.ShaderLib.lambert,uniforms:{}}
pisos.material.onBeforeCompile(alzado)
assert.ok(alzado.vertexShader.includes('tam*=medidasQV;'))
assert.ok(alzado.vertexShader.includes('frenteLocal=posicionQV*tam;'))
assert.ok(alzado.vertexShader.includes('color.rgb*instanceColor'))
console.log('Dos niveles comparten el molde sin perder posición local, medidas ni tono de los vanos')

const luces=inyectar(acabadoMarquesina)
assert.ok(luces.vertexShader.includes('posicionPortal=position.xz*metrosPortal'))
assert.ok(luces.fragmentShader.includes('if(inferiorPortal>.9)'))
assert.ok(!luces.fragmentShader.includes('texture2D('))
luzVidrios(0,0);assert.equal(luces.uniforms.diaPortal.value,0)
luzVidrios(1,0);assert.equal(luces.uniforms.diaPortal.value,1)
for(const cerca of [true,false]){
 const u=tallerUrbano(0,0,cerca)
 u.cieloRaso(6,3.09,12,8,.12,3.87,0xeee8dd)
 u.cieloRaso(30,3.45,17,7,.1,4.36,0xeee8dd,.75)
 const grupo=u.terminar()
 const m=grupo.getObjectByName(cerca?'Cielo raso con luminarias':'Cerramientos y mobiliario')
 assert.equal(m.count,2)
 assert.ok(m.receiveShadow&&m.instanceMatrix.array.every(Number.isFinite))
 assert.equal(m.material.customProgramCacheKey()==='marquesina-qv-1',cerca)
}
console.log('Luminarias de acceso al anochecer en un solo lote por celda, sin focos móviles')

// Un vano con voladizo y un vano idéntico fuera del voladizo.
// El vuelo debe ser constante a lo ancho y la separación menor arriba.
{
 const taller=tallerUrbano(0,0,true)
 taller.planta('ensayo-vuelo',4,0,4,0,1,c=>{
  c(0,1.3,0,2,2.4,.1,0x395969)
  c(0,2.69,.795,2.72,.2,1.81,0xeae6d7)
  c(4,1.3,0,2,2.4,.1,0x395969)
 })
 taller.bajoMarquesina(4,1.55,4,2.56,3.1,.15,0x403737)
 const grupo=taller.terminar()
 const paño=grupo.getObjectByName('Pared bajo marquesina')
 assert.equal(paño.material.defines.PORTAL_QV,1)
 const piso=grupo.getObjectByName('Pisos de vivienda')
 const {normal,vueloQV,posicionQV}=piso.geometry.attributes
 assert.equal(vueloQV.count,normal.count)
 let iluminados=0
 for(let i=0;i<normal.count;i++){
  if(i<24&&normal.getZ(i)>.9){
   iluminados++
   assert.ok(Math.abs(vueloQV.getX(i)-1.65)<.001)
   assert.ok(Math.abs(vueloQV.getY(i)+posicionQV.getY(i)-1.29)<.001)
  }else assert.equal(vueloQV.getX(i),0)
 }
 assert.equal(iluminados,4)
 assert.ok(alzado.vertexShader.includes('attribute vec2 vueloQV;'))
 assert.ok(alzado.fragmentShader.includes('sombraV=vueloF/'))
 assert.ok(alzado.fragmentShader.includes('nocheP=1.-smoothstep'))
 console.log('La losa ocluye el vidrio inferior y deja libre el vano contiguo')
}

// El hastial de dos aguas recorre todo el ancho. No sustituir la
// geometría de los techos a cuatro aguas del resto de la ciudad.
for(const cerca of [false,true]){
 const d=tallerUrbano(0,0,cerca)
 d.tejado(30,4,30,8,1.15,10,0xad5a48,true)
 d.tejado(18,4,18,8,1.15,10,0xad5a48)
 const grupo=d.terminar(),par=grupo.getObjectByName('Cubiertas de dos aguas')
 const clasico=grupo.getObjectByName('Tejados')
 assert.equal(par.count,1)
 assert.equal(clasico.count,1)
 for(const [tejado,mitad] of [[par,.5],[clasico,.17]]){
  const {position,normal}=tejado.geometry.attributes
  const remate=[]
  for(let i=0;i<position.count;i++){
   assert.ok(Math.abs(new T.Vector3().fromBufferAttribute(normal,i).length()-1)<.001)
   if(position.getY(i)>.99)remate.push(position.getX(i))
  }
  assert.ok(Math.abs(Math.max(...remate)-mitad)<.0001&&Math.abs(Math.min(...remate)+mitad)<.0001)
 }
}
console.log('Cumbreras de dos y cuatro aguas a ambas distancias')

const cuboLejano=new T.BoxGeometry(),matLejano=acabadoLejano(new T.MeshLambertMaterial())
const bloques=[
 {h:55.752,pisosVisuales:17,pisos:18,semilla:915617},
 {h:6.24,pisos:2,semilla:218941},
 {h:20.06,pisosVisuales:7,pisos:6,semilla:771639},
 {h:16,pisos:18,semilla:13},
 {h:17,tipo:'bodega'},{h:26,porteria:true}
]
const mallaLejana=volumenesLejanos(T,cuboLejano,matLejano,bloques)
assert.equal(mallaLejana.geometry.attributes.position,cuboLejano.attributes.position)
assert.equal(mallaLejana.geometry.index,cuboLejano.index)
const atributo=mallaLejana.geometry.attributes.ritmoLejano
assert.equal(atributo.isInstancedBufferAttribute,true)
assert.equal(atributo.array.byteLength,bloques.length*2)
assert.deepEqual(bloques.map((b,i)=>atributo.getX(i)),[17,0,7,5,0,0])
assert.equal(plantasVisibles({h:12.48}),4)
assert.notEqual(atributo.getY(0),atributo.getY(2))
const fachadaLejana=inyectar(()=>matLejano)
assert.ok(fachadaLejana.vertexShader.includes('attribute vec2 ritmoLejano;'))
assert.ok(fachadaLejana.fragmentShader.includes('fwidth(bandaLejana.xy)'))
assert.ok(fachadaLejana.fragmentShader.indexOf('outgoingLight=mix')<fachadaLejana.fragmentShader.indexOf('#include <fog_fragment>'))
matLejano.userData.anochecer.value=.91
assert.equal(fachadaLejana.uniforms.nocheLejana.value,.91)
console.log('Torres distantes · paños por planta y variación nocturna')

{
 const s=pared.fragmentShader
 const paso=s.indexOf('pasoLosaQV=fwidth(frenteLocal.xz)')
 assert.ok(paso>0&&paso<s.indexOf('if(pared.y>.985'))
 assert.equal(s.match(/capaLosa\*visibleLosa/g)?.length,1)
 // No añadir lecturas de textura a los materiales horizontales.
 const bloque=s.slice(paso,s.indexOf('if(pared.y<-.7)',paso))
 assert.ok(bloque.includes('tamCara.xz*.5')&&!bloque.includes('texture'))
 // A distancia la mezcla debe converger al material de la malla.
 const atenuacion=px=>Math.min(1,.016/Math.max(.001,px*.57))
 assert.ok(atenuacion(.005)===1&&atenuacion(.13)<.22)
 assert.ok(atenuacion(.61)<.047)
 console.log('Losas y azoteas · escala local y atenuación de juntas')
}

// Vanos sueltos en el frente y el costado de una casa girada. Las
// medidas se guardan en metros relativos a su propia cara exterior.
{
 const construir=detalle=>{
  const d=tallerUrbano(0,0,detalle)
  d.orientar(119,113,1.047)
  const ventana=(x,z,w,f)=>d.caja(x,2,z,w,2,f,0,0x385970)
  ventana(0,0,2,.1)
  ventana(6,0,.1,2)
  ventana(12,0,2,.1)
  ventana(18,0,2,.1)
  ventana(24,0,2,.1)
  // Techo en +Z con una separación de 20 cm sobre el marco.
  d.caja(0,3.3,.65,2.8,.2,1.5,0,0xd1c6b3)
  // Techo en -X y falso voladizo en +X, demasiado lejos de la pared.
  d.cieloRaso(5.25,3.2,0,1.5,.2,2.8,0xefe6c6)
  d.caja(7.37,3.2,0,1.5,.2,2.8,0,0xefe6c6)
  // La placa del piso siguiente excede el alcance, otra solo pasa por
  // una esquina. La última ventana queda protegida por los dos lados.
  d.caja(12,6,.61,2.5,.19,1.6,0,0xd1c6b3)
  d.caja(19.5,3.2,.61,2.5,.19,1.6,0,0xd1c6b3)
  d.caja(24,3.2,0,2.5,.2,2.5,0,0xd1c6b3)
  return d.terminar().getObjectByName('Cerramientos y mobiliario')
 }
 const cerca=construir(true),lejos=construir(false)
 const a=cerca.geometry.getAttribute('alerosQV')
 assert.ok(a.isInstancedBufferAttribute&&a.normalized)
 assert.equal(a.array.byteLength,4*cerca.count)
 assert.equal(lejos.geometry.getAttribute('alerosQV'),undefined)
 assert.ok(Math.abs(a.getX(0)*3.23-1.35)<.008)
 assert.ok(Math.abs(a.getY(0)*1.18-.2)<.003)
 assert.equal(a.getZ(0),0)
 assert.equal(a.getX(1),0)
 assert.ok(Math.abs(a.getZ(1)*3.23-1.45)<.008)
 assert.ok(Math.abs(a.getW(1)*1.18-.1)<.003)
 assert.ok(a.array.slice(8,16).every(v=>v===0))
 assert.ok(a.getX(4)>.3&&a.getZ(4)>.3)
 assert.equal(cerca.material.defines.ALEROS_QV,1)
 const s={...T.ShaderLib.lambert,uniforms:{}}
 cerca.material.onBeforeCompile(s)
 assert.ok(s.vertexShader.includes('attribute vec4 alerosQV;'))
 assert.ok(s.fragmentShader.includes('defined(PLANTA_QV) || defined(ALEROS_QV)'))
 let propias=0,comunes=0
 const comun=()=>comunes++
 cerca.geometry.addEventListener('dispose',()=>propias++)
 lejos.geometry.addEventListener('dispose',comun)
 cerca.dispose()
 lejos.dispose()
 lejos.geometry.removeEventListener('dispose',comun)
 assert.equal(propias,1)
 assert.equal(comunes,0)
 console.log('Aleros · orientaciones opuestas, cubiertas altas, paso libre y liberación de la geometría')
}

// El vidrio transparente utiliza el mismo mapa de cubiertas que el opaco.
// Al mirar de frente, hay que poder ver el interior construido.
{
 const t=tallerUrbano(0,0,true)
 t.cristalClaro(4,1.8,6,2.5,3,.038,0xa8c9cb)
 const g=t.terminar().children.find(m=>m.material.transparent)
 assert.ok(g&&g.material.depthWrite===false&&!g.castShadow)
 const s={...T.ShaderLib.lambert,uniforms:{}}
 g.material.onBeforeCompile(s)
 assert.equal(s.fragmentShader.match(/#include <opaque_fragment>/g)?.length,1)
 assert.equal(s.vertexShader.match(/#include <project_vertex>/g)?.length,1)
 assert.equal(s.fragmentShader.match(/uniform sampler2D qvTechos;/g)?.length,1)
 assert.equal(s.uniforms.qvTechos,pared.uniforms.qvTechos)
 assert.ok(s.vertexShader.includes('instanceMatrix*pvQV'))
 assert.ok(s.fragmentShader.includes('qvZona.w>1.5&&largoQV<66.'))
 assert.ok(s.fragmentShader.includes('diffuseColor.a=clamp(opacity'))
 luzVidrios(.68,.1)
 assert.equal(s.uniforms.claridadQV.value,.68)
 luzVidrios(1,0)
 for(const dia of [0,.5,1]){
  let anterior=0
  for(let i=0;i<=50;i++){
   const c=1-i/50,f=.041+.959*(1-c)**5
   const a=g.material.opacity*(.41+.15*dia)+.642*f
   assert.ok(a>=anterior&&a<.85)
   if(!i)assert.ok(a<.215)
   anterior=a
  }
 }
}

// Las juntas deben ocupar la misma fracción de pared a distintas
// distancias. Se simulan desplazamientos entre la retícula y los píxeles.
assert.ok(pared.fragmentShader.includes('visibleL.x*=visibleL.y'))
assert.ok(pared.fragmentShader.includes('mezclaL=vec3(1.53,1.35,1.21)*luzBarro'))
for(const frecuencia of [3.68,10.8])for(const paso of [.001,.003,.009,.018,.04,.096,.19,.36]){
 const media=.009*frecuencia
 const t=Math.max(0,Math.min(1,(paso*frecuencia-.28)/.55))
 const mezclar=t*t*(3-2*t)
 let suma=0
 for(let j=0;j<4096;j++){
  const local=(j+.5)/4096
  const metros=Math.min(local,1-local)/frecuencia
  const cobertura=Math.max(0,Math.min(1,.009/paso,(.0045+.5*paso-metros)/paso))
  const junta=media*mezclar+cobertura*(1-mezclar)
  assert.ok(Number.isFinite(junta)&&junta>=0&&junta<=1)
  suma+=junta
 }
 assert.ok(Math.abs(suma/4096-media)<.0001)
}
