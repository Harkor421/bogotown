// Prueba sin red, sin navegadores y sin dependencias externas.
// node source/barranquilla/prueba_sala.mjs
import assert from 'node:assert/strict'
import {EventEmitter,once} from 'node:events'
import {Writable} from 'node:stream'
import {crearServidor} from './servidor.mjs'

const servidor=crearServidor()
const host='127.0.0.1:8000'
async function pedir(url,metodo='GET'){
 const datos=[],headers={}
 const res=new Writable({write(b,_,terminar){datos.push(b);terminar()}})
 res.status=200
 res.setHeader=(k,v)=>{headers[k]=v}
 res.writeHead=(c,h)=>{res.status=c;Object.assign(headers,h)}
 const fin=once(res,'finish')
 servidor.emit('request',{method:metodo,url,headers:{host},socket:{localPort:8000}},res)
 await fin
 return {status:res.status,headers,texto:Buffer.concat(datos).toString()}
}

assert.equal((await pedir('/')).headers.Location,'/barranquilla/')
assert.match((await pedir('/barranquilla/')).texto,/<meta name="barranquilla-sala" content="local">/)
assert.match((await pedir('/barranquilla/sala.js')).headers['Content-Type'],/javascript/)
assert.equal((await pedir('/barranquilla/sala.js','HEAD')).texto,'')
assert.equal((await pedir('/barranquilla/','POST')).status,405)
assert.equal((await pedir('/archivo-inexistente.js')).status,404)

function conectar(){
 const s=new EventEmitter()
 const mensajes=[],otros=[]
 Object.assign(s,{
  localPort:8000,writable:true,writableLength:0,setTimeout(){},setNoDelay(){},
  end(){this.writable=false;this.emit('close')},
  write(b){
   if(typeof b==='string'){otros.push(b);return true}
   if((b[0]&15)===1)mensajes.push(JSON.parse(b.subarray(b[1]===126?4:2).toString()))
   return true
  }
 })
 servidor.emit('upgrade',{url:'/barranquilla/sala',socket:s,method:'GET',headers:{
  host,origin:'http://'+host,upgrade:'websocket','sec-websocket-version':'13',
  'sec-websocket-key':'dGhlIHNhbXBsZSBub25jZQ=='
 }},s,Buffer.alloc(0))
 assert.match(otros[0],/101 Switching Protocols/)
 function enviar(m){
  const json=Buffer.from(JSON.stringify(m)),n=json.length,enc=Buffer.alloc(n<126?2:4)
  enc[0]=129;enc[1]=128|(n<126?n:126)
  if(n>=126)enc.writeUInt16BE(n,2)
  const mascara=Buffer.from([17,20,61,91])
  for(let i=0;i<n;i++)json[i]^=mascara[i&3]
  const paquete=Buffer.concat([enc,mascara,json])
  s.emit('data',paquete.subarray(0,3))
  s.emit('data',paquete.subarray(3))
 }
 return {mensajes,enviar,s}
}

const a=conectar(),b=conectar(),c=conectar()
a.enviar({accion:'entrar',codigo:'BRISA',alias:'María'})
b.enviar({accion:'entrar',codigo:'BRISA',alias:'Luis'})
c.enviar({accion:'entrar',codigo:'PLAYA',alias:'Pedro'})
assert.equal(a.mensajes[0].accion,'listo')
assert.equal(a.mensajes.at(-1).alias,'Luis')
assert.equal(b.mensajes.at(-1).alias,'María')
const estado={tipo:'taxi',x:500,y:.04,z:-6325,a:1.3,v:8.5,color:0xf1a200}
a.enviar({accion:'estado',...estado})
assert.deepEqual(b.mensajes.at(-1),{accion:'estado',...estado,id:a.mensajes[0].id,alias:'María'})
const texto='¿Damos una vuelta por el Malecón? '.repeat(4)
b.enviar({accion:'chat',texto})
assert.equal(a.mensajes.at(-1).texto,texto.trim())
assert.equal(c.mensajes.length,1)
b.enviar({accion:'salir'})
assert.equal(a.mensajes.at(-1).accion,'salir')
a.enviar({accion:'salir'});c.enviar({accion:'salir'})
assert.ok(!a.s.writable&&!b.s.writable&&!c.s.writable)
console.log('Barranquilla · HTTP, salas, posiciones, chat y salida correctos')
