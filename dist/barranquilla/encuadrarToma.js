// Las tomas arquitectónicas pueden tener el horizonte fuera del centro.
// Una fracción positiva equivale a dejar más cielo en el encuadre.
// Funciona como un objetivo descentrable, sin inclinar las verticales.
export function encuadrarToma(cam,campo,toma){
 const mover=toma?.horizonte||0
 const factor=mover?Math.tan(toma.campo*Math.PI/360)/Math.tan(campo*Math.PI/360):1
 const dy=-mover*factor
 const igual=cam.fov===campo
 const activo=cam.view?.enabled
 if(igual&&(mover?activo&&cam.view.offsetY===dy&&cam.view.fullWidth===cam.aspect:!activo))return
 cam.fov=campo
 if(mover)cam.setViewOffset(cam.aspect,1,0,dy,cam.aspect,1)
 else if(activo)cam.clearViewOffset()
 else cam.updateProjectionMatrix()
}
