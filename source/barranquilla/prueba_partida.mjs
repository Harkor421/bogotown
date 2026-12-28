import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {leerPerfil,guardarPerfil,recordar,recuperar} from '../../dist/barranquilla/partida.js'
import {traducirPagina,idioma} from '../../dist/idioma.js'

const iniciales=['sessionStorage','localStorage','document','dispatchEvent'].map(k=>[k,Object.getOwnPropertyDescriptor(globalThis,k)])
const crear=()=>{
 const valores=new Map()
 return {getItem:k=>valores.get(k)??null,setItem:(k,v)=>valores.set(k,v),removeItem:k=>valores.delete(k)}
}
const temporal=crear(),local=crear()
try{
 const sustituir=(k,value)=>Object.defineProperty(globalThis,k,{value,configurable:true,writable:true})
 sustituir('sessionStorage',temporal);sustituir('localStorage',local)
 let avisos=0
 sustituir('dispatchEvent',e=>{if(e.type==='guardar-lugar')avisos++})
 sustituir('document',{documentElement:{}})
 for(const [archivo,via] of [['index.html','./barranquilla/index.html'],['en.html','./barranquilla/index.html'],['barranquilla/index.html','../index.html']]){
  const texto=readFileSync(new URL('../../dist/'+archivo,import.meta.url),'utf8')
  assert.ok(texto.includes('data-ciudad href="'+via+'"'))
  const enlace={href:new URL(via,'https://example.org/dist/'+archivo).href}
  traducirPagina({querySelectorAll:s=>s==='a[data-ciudad]'?[enlace]:[]})
  assert.equal(new URL(enlace.href).searchParams.get('idioma'),idioma)
  enlace.onclick({ctrlKey:true});enlace.onclick({});enlace.target='_blank';enlace.onclick({})
 }
 assert.equal(avisos,3)
 const sesion=new URLSearchParams('idioma=es&lugar=viva&interior=1')
 const idiomaNuevo=new URLSearchParams('idioma=en&lugar=viva&interior=1')
 const portal=new URLSearchParams('idioma=en&lugar=portal&interior=1')
 const raiz=new URLSearchParams('idioma=es')
 const p={x:-2439,z:-900,a:.37,tipo:'pie'}
 const salir=(q,cambio=true)=>recordar(q,2,.05,-.2,17.35,sesion,cambio)
 salir(p)
 const vuelta=recuperar(idiomaNuevo)
 for(const k of ['x','z','a','tipo'])assert.equal(vuelta[k],p[k])
 assert.equal(vuelta.hora,17.35);assert.equal(vuelta.camara,2)
 assert.equal(recuperar(idiomaNuevo),undefined)
 salir({...p,tipo:'pie',piso:5.6});assert.equal(recuperar(idiomaNuevo).piso,5.6)
 const villa={x:-681,z:-465,a:1,tipo:'pie',recinto:'villa-country',planta:3}
 salir(villa);assert.equal(recuperar(idiomaNuevo).planta,3)
 salir({...villa,planta:7});assert.equal(recuperar(idiomaNuevo),undefined)
 salir({...villa,tipo:'auto'});assert.equal(recuperar(idiomaNuevo),undefined)
 salir(p);assert.equal(recuperar(portal),undefined)
 salir(p,false);assert.equal(recuperar(portal),undefined)
 salir({...p,tipo:'auto'},false);assert.equal(recuperar(raiz).tipo,'auto')
 for(const q of [null,{...p,x:1e7},{...p,tipo:'avion'},{...p,a:Infinity}]){
  salir(p);salir(q);assert.equal(recuperar(idiomaNuevo),undefined)
 }
 const ejemplo=leerPerfil(0)
 assert.equal(ejemplo.calidad,0)
 guardarPerfil({...ejemplo,casa:{...p,n:'Viva'},fotos:['viva','viva','sin-sitio'],dinero:17500,hora:19.25})
 const perfil=leerPerfil(1)
 assert.equal(perfil.dinero,17500);assert.equal(perfil.hora,19.25);assert.equal(perfil.casa.n,'Viva')
 assert.deepEqual(perfil.fotos,['viva'])
 local.setItem('quilla-vice.1','{"dinero":"30","viajes":-2,"casa":7,"hora":77,"calidad":99,"fotos":[0]}')
 assert.deepEqual(leerPerfil(0),ejemplo)
 for(const s of [temporal,local])s.getItem=s.setItem=s.removeItem=()=>{throw Error('Sin acceso')}
 assert.deepEqual(leerPerfil(0),ejemplo)
 guardarPerfil(ejemplo);salir(p);assert.equal(recuperar(idiomaNuevo),undefined)
}finally{
 for(const [k,descriptor] of iniciales)if(descriptor)Object.defineProperty(globalThis,k,descriptor);else delete globalThis[k]
}
