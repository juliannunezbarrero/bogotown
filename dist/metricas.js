// Tiempo transcurrido en el bucle principal. Incluye esperas del controlador
// y excluye trabajo de otros hilos. No equivale al uso de CPU del sistema.
import {tr,region} from './idioma.js'
export function resumenCarga(ms,cuadros,memoria=performance.memory){
 const bytes=memoria?.usedJSHeapSize
 const tiempo=cuadros>0?tr('Hilo principal {n} ms',{n:(ms/cuadros).toFixed(1).replace('.',region==='es-CO'?',':'.')}):''
 const heap=Number.isFinite(bytes)&&bytes>0?'JS ≈ '+Math.round(bytes/1048576)+' MiB':''
 return [tiempo,heap].filter(Boolean).join(' · ')
}
