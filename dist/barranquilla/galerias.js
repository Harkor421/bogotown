// Edificios con plano por nivel y cámara interior independiente.
import {iniciosVilla,nivelesVilla} from './planoVilla.js'
import {galeriaVilla,miniVilla} from './galeriaVilla.js'
import {iniciosBuenavista2,nivelesBuenavista2} from './planoBuenavista2.js'
import {galeriaBuenavista2,miniBuenavista2} from './galeriaBuenavista2.js'
export const galerias=new Map([
 ['villa-country',{n:'Villa Country',crear:galeriaVilla,mini:miniVilla,inicios:iniciosVilla,niveles:nivelesVilla,
  salida:{x:-672.34,z:-413.6,a:.347,elevacion:-.06}}],
 ['buenavista-2',{n:'Buenavista II',crear:galeriaBuenavista2,mini:miniBuenavista2,inicios:iniciosBuenavista2,niveles:nivelesBuenavista2}]
])
