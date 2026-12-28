// node ver-cubiertas.cjs /ruta/a/dist [carpeta de capturas]
// Playwright usa exclusivamente archivos locales de la copia de prueba.
const fs=require('node:fs'),{join,resolve,sep,extname}=require('node:path'),assert=require('node:assert/strict')
const {chromium}=require(process.env.PLAYWRIGHT_CORE||join(process.env.HOME,'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright-core'))
const base=resolve(process.argv[2]||'dist'),out=resolve(process.argv[3]||'capturas')
const mime={'.js':'text/javascript','.bin':'application/octet-stream','.css':'text/css','.html':'text/html','.json':'application/json'}
const pruebas=[['eden','osm_-11992_790772237'],['san-carlos','osm_-13972_767249805'],['villa-blanca','osm_1028_683448258',true],['manga','cat_-12986_122086']]
fs.mkdirSync(out,{recursive:true})
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--enable-unsafe-swiftshader','--no-first-run']})
 try{
  for(const [n,calle,movil] of pruebas){
   const p=await b.newPage({locale:'es-CO',viewport:movil?{width:860,height:412}:{width:1280,height:720},hasTouch:!!movil,isMobile:!!movil})
   const errores=[]
   p.on('pageerror',e=>errores.push(e.message))
   p.on('console',m=>{if(m.type()==='error'||/INVALID|Shader Error/.test(m.text()))errores.push(m.text().slice(0,800))})
   await p.route('**/*',async r=>{
    const u=new URL(r.request().url())
    let archivo=resolve(base,'.'+decodeURIComponent(u.pathname))
    if(archivo.endsWith('/barranquilla'))archivo=join(archivo,'index.html')
    if(u.hostname!=='localhost'||!archivo.startsWith(base+sep)||!fs.existsSync(archivo)||!fs.statSync(archivo).isFile())return r.abort()
    return r.fulfill({path:archivo,contentType:mime[extname(archivo)]||'application/octet-stream'})
   })
   const url='http://localhost/barranquilla/?lugar='+calle+'&vista=aerea'
   try{
    await p.goto(url,{waitUntil:'domcontentloaded'})
    await p.locator('#hud').waitFor({state:'visible',timeout:25000})
    await p.waitForFunction(()=>document.querySelector('#sector')?.textContent.trim().length>0)
    await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
    const obs=await p.evaluate(()=>{
     window.dispatchEvent(new Event('guardar-lugar'))
     const {x,z,tipo}=JSON.parse(sessionStorage.getItem('quilla-vice.regreso')||'{}')
     return {x,z,tipo,barrio:document.querySelector('#sector').textContent,calidad:document.querySelector('#calidad').value}
    })
    console.log(n,obs)
    assert.ok(obs.barrio.trim())
    if(movil)assert.equal(obs.calidad,'0')
    await p.screenshot({path:join(out,n+'.jpg'),quality:95})
    assert.deepEqual(errores,[])
   }finally{if(errores.length)console.error(errores.slice(0,3));await p.close()}
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
