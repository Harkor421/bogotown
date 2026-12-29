import assert from 'node:assert/strict'
import * as T from '../../../dist/three.module.min.js'
import {acabadoPiscina,acabadoLocal,relojPiscina,luzVidrios} from '../../../dist/barranquilla/vidrios.js'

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
 assert.ok(etapa.includes('varying vec2 claseYPatio;'))
}
assert.ok(pared.vertexShader.includes('obstruccionQV(frentePos,frenteNormal)'))
assert.ok(pared.vertexShader.includes('b.a==origen'))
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
