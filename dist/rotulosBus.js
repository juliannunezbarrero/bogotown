// Rótulos de los buses del SITP en la textura de la placa (bandas en texturaBus).
// En cars.js: para un bus, decal(q.num,false,'bus',q.bus) usa lienzo(256,Math.round(256*texturaBus.alto))
// con la misma escala k=2/3 y pinta solo la placa (sin aviso ni tinta); antes de textura(g) llama
// pintarBus(g,g.canvas.width,g.canvas.height,bus), que pinta rutero y costado, y usa alphaTest .5.
// Malla: partes.placa=placasTaxi(base.real,texturaBus.corte) une las placas con meta.rotulo.
import {texturaBus} from './autosReales.js'
import {trazar} from './letraTM.js'
const sistema={zonal:'TransMiZonal',dual:'TransMilenio',alimentador:'TransMilenio'}
const letra='"Arial Narrow","Roboto Condensed",Arial'
// Dibuja en unidades de un lienzo de 256 de ancho, sea cual sea el tamaño real.
export function pintarBus(c,ancho,alto,{servicio='zonal',ruta='',destino='',numero=''}={}){
 const s=ancho/256,H=alto/s,banda=([v0,v1])=>[(1-v1)*H,(v1-v0)*H]
 c.save();c.setTransform(s,0,0,s,0,0);c.textAlign='center';c.textBaseline='middle'
 // Rutero de LED ámbar: la ruta en su recuadro a la izquierda y el destino.
 // El recuadro de la ruta cabe solo en un rutero lateral corto (rotulos.mjs).
 let [y,h]=banda(texturaBus.rutero)
 c.fillStyle='#060606';c.fillRect(0,y-2,256,h+4)
 c.fillStyle='#ffb000';c.shadowColor='#ff7a00';c.shadowBlur=2*s
 // El intermunicipal no lleva ruta: el destino ocupa todo el rutero.
 if(ruta){c.font=`bold 33px ${letra}`;c.fillText(ruta,46,y+h/2+1,82)}
 c.font=`bold 27px ${letra}`;c.fillText(destino.toUpperCase(),ruta?185:128,y+h/2+1,ruta?134:236)
 c.shadowBlur=0
 // Rejilla de los diodos, suave para no apagar las letras de lejos.
 c.fillStyle='rgba(0,0,0,.22)'
 for(let x=0;x<256;x+=3)c.fillRect(x,y,1,h)
 for(let j=0;j<h;j+=3)c.fillRect(0,y+j,256,1)
 // Costado sobre fondo transparente: el sistema en blanco y el número interno debajo.
 ;[y,h]=banda(texturaBus.costado)
 c.fillStyle='#ffffff'
 const nombre=sistema[servicio]??sistema.zonal
 // El de la troncal lleva su propia letra (letraTM.js).
 if(nombre==='TransMilenio'&&c.bezierCurveTo)trazar(c,nombre,128,y+34,31,14,1.15)
 else{c.font=`bold 41px ${letra}`;c.fillText(nombre,128,y+20,248)}
 c.font=`bold 25px ${letra}`;c.fillText(numero,128,y+50,200)
 c.restore()
}
