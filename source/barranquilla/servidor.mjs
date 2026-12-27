// Servidor de desarrollo para la expansión. Por defecto escucha solo en este
// equipo. --lan lo abre a la red local de confianza, sin cuentas ni historial.
// node source/barranquilla/servidor.mjs [puerto] [--lan]
import {createServer} from 'node:http'
import {networkInterfaces} from 'node:os'
import {createHash,randomUUID} from 'node:crypto'
import {createReadStream,realpathSync,statSync} from 'node:fs'
import {extname,resolve,sep} from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {TextDecoder} from 'node:util'

const raiz=realpathSync(fileURLToPath(new URL('../../dist/',import.meta.url)))
const formatos=new Map(Object.entries({
 '.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.html':'text/html; charset=utf-8',
 '.bin':'application/octet-stream','.txt':'text/plain; charset=utf-8','.json':'application/json',
 '.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.ico':'image/x-icon'
}))
const rutaSocket='/barranquilla/sala'
const utf8=new TextDecoder('utf-8',{fatal:true})
const tipos=new Set(['pie','auto','taxi','moto','bici','bus','avion'])
const esCodigo=s=>typeof s==='string'&&/^[A-Z0-9_-]{1,16}$/.test(s)
const esAlias=s=>typeof s==='string'&&/^[\p{L}\p{N} _.\-]{1,20}$/u.test(s)&&s.trim().length>0
const sinControles=s=>s.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g,'').trim()
const numero=(x,maximo)=>Number.isFinite(x)&&Math.abs(x)<=maximo
function posicion(m){
 if(!tipos.has(m.tipo)||!numero(m.x,24000)||!numero(m.z,24000)||!numero(m.y,5000)||
    !numero(m.a,7)||!numero(m.v,400)||!Number.isInteger(m.color)||m.color<0||m.color>0xffffff)return null
 return {tipo:m.tipo,x:m.x,y:m.y,z:m.z,a:m.a,v:m.v,color:m.color}
}
function direcciones(){
 const ips=new Set(['127.0.0.1','localhost'])
 for(const info of Object.values(networkInterfaces()).flat()){
  const a=info.address
  if(info.family==='IPv4'&&/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(a))ips.add(a)
 }
 return ips
}

// Solo se exponen extensiones estáticas de dist. La ruta canónica también
// debe quedar dentro de dist, incluso si hay un enlace simbólico.
function servir(req,res){
 res.setHeader('X-Content-Type-Options','nosniff')
 res.setHeader('Referrer-Policy','no-referrer')
 res.setHeader('Cache-Control','no-cache')
 const error=c=>{res.writeHead(c);res.end()}
 if(!['GET','HEAD'].includes(req.method))return error(405)
 let ruta
 try{ruta=decodeURIComponent(req.url.split('?')[0])}catch{return error(400)}
 if(!ruta.startsWith('/')||ruta.includes('\\')||ruta.includes('\0')||ruta.split('/').some(p=>p.startsWith('.')))return error(404)
 if(ruta==='/'||ruta==='/barranquilla'){
  res.writeHead(302,{Location:'/barranquilla/'});res.end();return
 }
 if(ruta.endsWith('/'))ruta+='index.html'
 let archivo,info
 try{
  archivo=realpathSync(resolve(raiz,'.'+ruta))
  if(!archivo.startsWith(raiz+sep)||!formatos.has(extname(archivo)))return error(404)
  info=statSync(archivo)
 }catch{return error(404)}
 if(!info.isFile())return error(404)
 res.setHeader('Content-Type',formatos.get(extname(archivo)))
 // Esta marca activa WebSocket solo aquí. Una copia estática nunca sondea
 // puertos ni crea conexiones a otras máquinas.
 const marca=ruta==='/barranquilla/index.html'?'\n<meta name="barranquilla-sala" content="local">':''
 if(!marca)res.setHeader('Content-Length',info.size)
 if(req.method==='HEAD'){res.end();return}
 const flujo=createReadStream(archivo)
 res.on('close',()=>flujo.destroy())
 flujo.on('error',()=>res.destroy())
 if(!marca){flujo.pipe(res);return}
 let html=''
 flujo.setEncoding('utf8').on('data',d=>{html+=d})
 flujo.on('end',()=>res.end(html.replace('<head>','<head>'+marca)))
}

// El protocolo se limita a mensajes JSON pequeños, de texto, sin extensiones
// ni compresión. Los identificadores de red los genera el servidor.
function trama(datos,op=1){
 const cuerpo=Buffer.isBuffer(datos)?datos:Buffer.from(datos)
 const n=cuerpo.length,enc=Buffer.alloc(n<126?2:4)
 enc[0]=128|op
 enc[1]=n<126?n:126
 if(n>=126)enc.writeUInt16BE(n,2)
 return Buffer.concat([enc,cuerpo])
}

export function crearServidor({lan=false}={}){
 const ips=lan?direcciones():new Set(['127.0.0.1','localhost'])
 const salas=new Map(),conexiones=new Set()
 function permitido(req){
  const h=req.headers.host||''
  return [...ips].some(ip=>h===ip+':'+req.socket.localPort||req.socket.localPort===80&&h===ip)
 }
 const servidor=createServer((req,res)=>{
  if(!permitido(req)){res.writeHead(403);res.end();return}
  servir(req,res)
 })
 servidor.maxConnections=96
 servidor.requestTimeout=10000
 servidor.headersTimeout=8000
 function mandar(c,b){
  if(c.socket.destroyed||!c.socket.writable)return
  if(c.socket.writableLength>65536){c.socket.destroy();return}
  c.socket.write(b)
 }
 function difundir(c,m){
  const b=trama(JSON.stringify({...m,id:c.id,alias:c.alias}))
  for(const otro of c.sala)if(otro!==c)mandar(otro,b)
 }
 function quitar(c){
  if(!conexiones.delete(c))return
  if(!c.sala)return
  c.sala.delete(c)
  if(!c.sala.size)salas.delete(c.codigo)
  else difundir(c,{accion:'salir'})
  c.sala=null
 }
 function terminar(c,codigo=1000){
  if(!conexiones.has(c))return
  quitar(c)
  const b=Buffer.alloc(2);b.writeUInt16BE(codigo)
  c.socket.end(trama(b,8))
  c.socket.setTimeout(500,()=>c.socket.destroy())
 }
 function procesar(c,m){
  if(!m||typeof m!=='object'||Array.isArray(m))return terminar(c,1008)
  const ahora=Date.now()
  if(!c.sala){
   if(m.accion!=='entrar'||!esCodigo(m.codigo)||!esAlias(m.alias))return terminar(c,1008)
   const sala=salas.get(m.codigo)||new Set()
   if(sala.size>=12)return terminar(c,1013)
   c.sala=sala;c.codigo=m.codigo;c.alias=m.alias.trim()
   salas.set(c.codigo,sala)
   mandar(c,trama(JSON.stringify({accion:'listo',id:c.id})))
   for(const o of sala)mandar(c,trama(JSON.stringify({accion:'entrar',alias:o.alias,id:o.id,...o.ultima})))
   sala.add(c)
   difundir(c,{accion:'entrar'})
   return
  }
  if(m.accion==='salir')return terminar(c)
  if(m.accion==='estado'){
   if(ahora-c.ultimoEstado<47)return
   const e=posicion(m)
   if(!e)return terminar(c,1008)
   c.ultimoEstado=ahora;c.ultima=e
   difundir(c,{accion:'estado',...e})
  }else if(m.accion==='chat'&&typeof m.texto==='string'&&m.texto.length<=180){
   if(ahora-c.ultimoChat<380)return
   const texto=sinControles(m.texto)
   c.ultimoChat=ahora
   if(texto)difundir(c,{accion:'chat',texto})
  }
 }
 function leer(c,trozo){
  if(!conexiones.has(c))return
  if(trozo.length+c.datos.length>16384)return terminar(c,1009)
  c.datos=Buffer.concat([c.datos,trozo])
  while(c.datos.length>=2&&conexiones.has(c)){
   const d=c.datos,op=d[0]&15
   if((d[0]&240)!==128||!(d[1]&128)||![1,8,9,10].includes(op))return terminar(c,1002)
   let n=d[1]&127,inicio=2
   if(n===127||op>=8&&n>125)return terminar(c,1009)
   if(n===126){
    if(d.length<4)return
    n=d.readUInt16BE(2);inicio=4
    if(n<126||n>1600)return terminar(c,1009)
   }
   if(d.length<inicio+4+n)return
   const ahora=Date.now()
   if(ahora-c.inicio>=1000){c.inicio=ahora;c.cuenta=0}
   if(++c.cuenta>40)return terminar(c,1008)
   const b=d.subarray(inicio+4,inicio+4+n)
   for(let i=0;i<n;i++)b[i]^=d[inicio+(i&3)]
   c.datos=d.subarray(inicio+4+n)
   if(op===8)return terminar(c)
   if(op===9){mandar(c,trama(b,10));continue}
   if(op===10)continue
   try{procesar(c,JSON.parse(utf8.decode(b)))}catch{return terminar(c,1007)}
  }
 }
 servidor.on('upgrade',(req,socket,resto)=>{
  const h=req.headers,llave=h['sec-websocket-key']
  if(!permitido(req)||req.url!==rutaSocket||req.method!=='GET'||h.origin!=='http://'+h.host||
    h.upgrade?.toLowerCase()!=='websocket'||h['sec-websocket-version']!=='13'||
    typeof llave!=='string'||!/^[a-zA-Z0-9+/]{22}==$/.test(llave)||conexiones.size>=48){
   socket.end('HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n');return
  }
  const respuesta=createHash('sha1').update(llave+'258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64')
  socket.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: '+respuesta+'\r\n\r\n')
  const c={socket,id:randomUUID(),datos:Buffer.alloc(0),sala:null,ultimoEstado:0,ultimoChat:0,inicio:Date.now(),cuenta:0}
  conexiones.add(c)
  socket.setNoDelay(true)
  socket.setTimeout(25000,()=>socket.destroy())
  socket.on('close',()=>quitar(c))
  socket.on('end',()=>socket.end())
  socket.on('error',()=>socket.destroy())
  socket.on('data',d=>leer(c,d))
  if(resto.length)leer(c,resto)
 })
 return servidor
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const argumentos=process.argv.slice(2),lan=argumentos.includes('--lan')
 const puerto=Number(argumentos.find(a=>a!=='--lan')??8000)
 if(!Number.isInteger(puerto)||puerto<1||puerto>65535||argumentos.filter(a=>a!=='--lan').length>1){
  console.error('Uso: node source/barranquilla/servidor.mjs [puerto] [--lan]')
  process.exitCode=1
 }else{
  const servidor=crearServidor({lan})
  servidor.on('error',e=>{console.error('No se pudo iniciar el servidor local.',e.code);process.exitCode=1})
  servidor.listen(puerto,lan?'0.0.0.0':'127.0.0.1',()=>{
   console.log('Barranquilla · http://127.0.0.1:'+puerto+'/barranquilla/')
   if(lan){
    console.log('Sala sin autenticación ni cifrado. Usa solo una red local de confianza.')
    for(const ip of direcciones())if(ip!=='localhost'&&ip!=='127.0.0.1')console.log('Red local · http://'+ip+':'+puerto+'/barranquilla/')
   }
  })
 }
}
