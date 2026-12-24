// Mapa de la auditoría de pasos a desnivel: una página suelta con filtros, sin servidor.
//
//   node source/mapa_desniveles.mjs <salida.html>
//
// Lee source/datos/auditoria_desniveles.json (auditar_desniveles.mjs --fijar) y dibuja las avenidas
// de las celdas de fondo.
import {readdirSync,readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
const salida=process.argv[2]
if(!salida)throw Error('Falta el archivo de salida')
const {cruces}=JSON.parse(readFileSync(new URL('datos/auditoria_desniveles.json',import.meta.url)))
const base=new URL('../dist/ciudad/',import.meta.url),fondo=[]
for(const carpeta of ['','urbana/','norte/'])for(const f of readdirSync(new URL(carpeta,base))){
 if(!/^-?\d+_-?\d+\.bin$/.test(f))continue
 for(const [,clase,,p] of JSON.parse(gunzipSync(readFileSync(new URL(carpeta+f,base))))[0])
  if(clase>=2)fondo.push(p.filter((_,i)=>i%3===0||i===p.length-1).map(q=>q.map(n=>Math.round(n/10))).flat())
}
const html=`<!doctype html><html lang="es"><meta charset="utf-8"><title>Pasos a desnivel de Bogotown</title>
<meta name="viewport" content="width=device-width">
<style>
*{box-sizing:border-box}body{margin:0;display:flex;height:100vh;font:14px/1.45 system-ui,sans-serif;color:#1d2327;background:#f3f4f2}
aside{width:340px;flex:none;padding:16px;overflow:auto;background:#fff;border-right:1px solid #d5d8d4}
h1{font-size:18px;margin:0 0 4px}h2{font-size:13px;margin:18px 0 6px}p{margin:0 0 8px;color:#4d565c}
label{display:flex;gap:8px;align-items:center;padding:3px 0;cursor:pointer}label b{margin-left:auto;font-weight:500;font-variant-numeric:tabular-nums}
i{width:12px;height:12px;border-radius:50%;flex:none}canvas{flex:1;min-width:0;cursor:grab;touch-action:none}
#d{border-top:1px solid #d5d8d4;margin-top:16px;padding-top:12px;overflow-wrap:anywhere}#d strong{display:block;font-size:15px}a{color:#0b5c8a}
@media(max-width:700px){body{flex-direction:column}aside{width:auto;max-height:45vh}}
</style>
<aside><h1>Pasos a desnivel</h1><p>Cada punto es un par de vías que se cruza en dos niveles según OSM, comparado con lo que el juego dibuja y deja recorrer. Arrastre y use la rueda; toque un punto para ver el detalle.</p>
<h2>Tipo de cruce</h2><div id="c"></div><h2>Estado</h2><div id="e"></div>
<label><input type="checkbox" id="v"> Sólo los medidos con relieve viejo</label><div id="d">Ningún paso elegido.</div></aside><canvas></canvas>
<script>
const P=${JSON.stringify(cruces).replaceAll('<','\\u003c')},F=${JSON.stringify(fondo)}
const color={'falta':'#d02a2a','al revés':'#7b2fbf','cortado':'#7b2fbf','no se recorre':'#b0409c','loma falsa':'#d9820f','gálibo malo':'#a86400','pendiente absurda':'#e0a800','sin tablero':'#2a78c2','bien':'#2e8b4a'}
const tipos={vial:'Vías',transmilenio:'TransMilenio',servicio:'Accesos y servicio',suelto:'Puentes y túneles sin cruce en OSM',sótano:'Rampas de parqueadero y servicio',agua:'Ríos, canales y quebradas',tren:'Tren',peatonal:'Peatonales y ciclorrutas',obra:'En obra según OSM'}
const activos=new Set(['vial','transmilenio','servicio','suelto']),estados=new Set(Object.keys(color)),$=q=>document.querySelector(q)
const lienzo=$('canvas'),g=lienzo.getContext('2d');let k=.03,ox=0,oy=0,elegido=null
const ve=q=>activos.has(q.cat)&&estados.has(q.estado)&&(!$('#v').checked||q.relieveViejo)
function fila(padre,clave,texto,grupo,c){
 const l=document.createElement('label'),i=document.createElement('input'),b=document.createElement('b');i.type='checkbox';i.checked=grupo.has(clave)
 i.onchange=()=>{i.checked?grupo.add(clave):grupo.delete(clave);contar();pintar()};l.append(i)
 if(c){const s=document.createElement('i');s.style.background=c;l.append(s)}
 l.append(texto,b);b.dataset.k=clave;padre.append(l)
}
for(const t in tipos)fila($('#c'),t,tipos[t],activos)
for(const e in color)fila($('#e'),e,e[0].toUpperCase()+e.slice(1),estados,color[e])
function contar(){
 for(const b of document.querySelectorAll('#c b'))b.textContent=P.filter(q=>q.cat===b.dataset.k).length
 for(const b of document.querySelectorAll('#e b'))b.textContent=P.filter(q=>q.estado===b.dataset.k&&activos.has(q.cat)).length
}
function pintar(){
 const r=devicePixelRatio,w=lienzo.clientWidth,h=lienzo.clientHeight;lienzo.width=w*r;lienzo.height=h*r
 g.setTransform(r,0,0,r,0,0);g.fillStyle='#f3f4f2';g.fillRect(0,0,w,h);g.strokeStyle='#c3c8c2';g.lineWidth=Math.max(.6,k*14);g.beginPath()
 for(const l of F)for(let i=0;i<l.length;i+=2)g[i?'lineTo':'moveTo'](ox+l[i]*k,oy+l[i+1]*k)
 g.stroke()
 const R=Math.min(9,Math.max(3.4,k*60))
 for(const q of [...P].sort((a,b)=>(b.estado==='bien')-(a.estado==='bien')))if(ve(q)){
  g.beginPath();g.arc(ox+q.x*k,oy+q.z*k,q===elegido?R+4:R,0,7);g.fillStyle=color[q.estado];g.fill();g.lineWidth=q===elegido?3:1;g.strokeStyle=q===elegido?'#111':'#fff';g.stroke()
  if(q.relieveViejo&&k>.08){g.beginPath();g.arc(ox+q.x*k,oy+q.z*k,R+3,0,7);g.setLineDash([3,3]);g.strokeStyle='#444';g.stroke();g.setLineDash([])}
 }
}
function detalle(q){
 const d=$('#d');d.textContent='';if(!q){d.textContent='Ningún paso elegido.';return}
 const pon=(t,tag='p')=>{const e=document.createElement(tag);e.textContent=t;d.append(e);return e}
 pon(q.cat==='suelto'||q.cat==='sótano'?q.sup.length?q.arriba+' (puente)':q.abajo+' (túnel)':q.arriba+' sobre '+q.abajo,'strong');pon(Object.entries(q.estados).map(([e,n])=>n+' '+e).join(', ')+' ('+tipos[q.cat].toLowerCase()+')')
 if(q.causa)pon(q.causa);for(const n of q.notas)pon(n)
 if(q.h[0]!=null||q.h[1]!=null)pon('Altura sobre el suelo del juego: arriba '+(q.h[0]??'sin medir')+' m, abajo '+(q.h[1]??'sin medir')+' m')
 pon('Relieve '+q.relieve+(q.relieveViejo?': con relieve viejo, volver a medir':''));pon('x '+q.x+', z '+q.z)
 pon('OSM arriba: '+q.sup.join(', '));pon('OSM abajo: '+q.inf.join(', '))
}
let baja=null
lienzo.onpointerdown=e=>{baja=[e.offsetX,e.offsetY,ox,oy];lienzo.setPointerCapture(e.pointerId)}
lienzo.onpointermove=e=>{if(baja){ox=baja[2]+e.offsetX-baja[0];oy=baja[3]+e.offsetY-baja[1];pintar()}}
lienzo.onpointerup=e=>{
 if(baja&&Math.hypot(e.offsetX-baja[0],e.offsetY-baja[1])<5){
  const c=P.filter(ve).map(q=>[Math.hypot(ox+q.x*k-e.offsetX,oy+q.z*k-e.offsetY),q]).sort((a,b)=>a[0]-b[0])[0]
  elegido=c&&c[0]<14?c[1]:null;detalle(elegido);pintar()
 }
 baja=null
}
lienzo.onwheel=e=>{e.preventDefault();const f=Math.exp(-e.deltaY*.0015),n=Math.min(4,Math.max(.01,k*f));ox=e.offsetX-(e.offsetX-ox)*n/k;oy=e.offsetY-(e.offsetY-oy)*n/k;k=n;pintar()}
$('#v').onchange=pintar;onresize=pintar
{const w=lienzo.clientWidth,h=lienzo.clientHeight;k=Math.min(w/18000,h/32000);ox=w/2+4500*k;oy=h/2-5000*k}
contar();pintar()
</script></html>`
writeFileSync(salida,html)
console.log(cruces.length,'pasos;',Math.round(html.length/1024),'KB')
