import {R,radioCopas} from './nivelGrafico.js'
import {sereno} from './luzDelDia.js'
const HOY={espejos:6,exacto:250,hasta:0,vuelo:0,nitidez:100,tamano:43,cerros:0,ciudad:0,puentes:0,semaforos:0,arboles:0,bruma:0,cargar:530,medio:214,fino:88,armado:1,autos:42,autosVidrio:42,sombraAutos:23,parqueados:164,copas:476}
const NUEVO={...R},MAXIMO={...NUEVO,espejos:48,exacto:1500,hasta:1000,tamano:15,cargar:1500,medio:1500,fino:500,armado:6,autos:250,autosVidrio:220,sombraAutos:150,parqueados:400,copas:1500}
// Los del juego. Lo que mueva después queda guardado en el navegador.
const MIOS={...R}
const CLAVE='bogota.sliders'
const barras=[['cargar','Edificios cargados hasta',400,1500,50,' m'],['medio','Edificio de verdad desde',100,1500,2,' m'],['fino','Detalle completo desde (y árbol con ramas)',50,600,2,' m'],['armado','Rapidez para armarlos',1,6,1,'×'],['autos','Carros completos hasta',42,250,2,' m'],['parqueados','Carros parqueados hasta',50,400,2,' m'],['copas','Árboles con volumen hasta (luego, planos)',100,1500,2,' m'],['sombraAutos','Sombra de carros y gente hasta',15,150,1,' m'],['autosVidrio','Carros en los vidrios hasta',20,220,2,' m'],['espejos','Número de espejos',1,48,1,''],['exacto','Edificios con reflejo real hasta',50,1500,50,' m'],['hasta','Refleja hasta (a pie y en carro)',0,1000,50,' m'],['vuelo','Refleja hasta (volando)',0,1000,50,' m'],['nitidez','Nitidez de cada espejo',25,200,5,' %'],['tamano','Tamaño mínimo para tener espejo',10,200,1,' px']]
const piezas=[['cerros','Cerros'],['ciudad','Ciudad lejana'],['arboles','Árboles lejanos'],['puentes','Puentes y viaductos'],['semaforos','Semáforos'],['bruma','Bruma'],['marcar','Marcar espejos'],['turnos','Espejos por turnos (tecla 9)']]
export function sliders({ciudad,renderer,espejos,ir,soltar}){
 const d=document.createElement('div'),st=document.createElement('style')
 st.textContent='#sl{position:fixed;right:14px;top:14px;z-index:99999;width:290px;max-height:94vh;overflow:auto;background:#10141ae8;color:#fff;font:13px/1.35 system-ui;padding:12px 14px;border-radius:10px;pointer-events:auto;user-select:none}#sl *{box-sizing:border-box}#sl label{display:block;margin:7px 0 0}#sl label b{float:right;font-weight:600}#sl input[type=range]{width:100%;margin:3px 0 0;accent-color:#ffc52e}#sl button{all:unset;cursor:pointer;background:#ffffff22;border-radius:6px;padding:6px 9px;margin:6px 5px 0 0;font-size:12px}#sl button:hover{background:#ffffff44}#sl .p{display:inline-block;width:48%;margin-top:6px}#sl #ms{font-size:22px;font-weight:700}#sl.c>:not(:first-child){display:none}'
 document.head.append(st);d.id='sl';d.innerHTML='<div><span id=ms>…</span> <small id=ds></small></div>'
 const ver={};let midiendo=false
 Object.assign(R,MIOS);try{Object.assign(R,JSON.parse(localStorage.getItem(CLAVE)||'{}'))}catch{}
 const aplicar=()=>{for(const [k,,,,,s] of barras){ver[k].i.value=R[k];ver[k].b.textContent=(k==='hasta'||k==='vuelo')&&!R[k]||k==='autos'&&R[k]===42?'como hoy':R[k]+s}if(R.medio>R.cargar)ver.medio.b.textContent=R.cargar+' m (tope: cargados)';for(const [k] of piezas)ver[k].i.checked=!!R[k];radioCopas.value=R.copas;try{if(!midiendo)localStorage.setItem(CLAVE,JSON.stringify(R))}catch{}sereno.value[0]=R.exacto;sereno.value[1]=R.exacto*1.8}
 for(const [k,t,a,b,s] of barras){const l=document.createElement('label'),v=document.createElement('b'),i=document.createElement('input');i.type='range';i.min=a;i.max=b;i.step=s;l.append(t,v,i);i.oninput=()=>{R[k]=+i.value;aplicar()};i.onchange=()=>i.blur();ver[k]={i,b:v};d.append(l)}
 for(const [k,t] of piezas){const l=document.createElement('label'),i=document.createElement('input');l.className='p';i.type='checkbox';l.append(i,' '+t);i.onchange=()=>{R[k]=+i.checked;aplicar();i.blur()};ver[k]={i};d.append(l)}
 const boton=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>{b.blur();f()};d.append(b)}
 boton('Mis valores',()=>{Object.assign(R,MIOS);aplicar()});boton('Como hoy',()=>{Object.assign(R,HOY);aplicar()});boton('Todo al máximo',()=>{Object.assign(R,MAXIMO);aplicar()})
 boton('Ferrari, Autopista con 103',ir)
 // Quita una cosa a la vez de lo que esté puesto y dice cuánto se gana, en este mismo sitio.
 const informe=document.createElement('pre');informe.style.cssText='white-space:pre-wrap;font:12px/1.5 ui-monospace,Menlo,monospace;margin:8px 0 0;user-select:text'
 const cuadros=n=>new Promise(r=>{const t=[];const f=q=>{t.push(q);t.length>n?r((q-t[0])/n):requestAnimationFrame(f)};requestAnimationFrame(f)})
 const probar=async(c,previo=45)=>{Object.assign(R,c);aplicar();await cuadros(previo);if('cargar'in c||'fino'in c)for(let k=0;k<60&&!ciudad.listo(9999);k++)await cuadros(20);return cuadros(80)}
 async function pesar(){
  if(midiendo)return;midiendo=true
  const antes={...R},filas=[],escribe=x=>informe.textContent=x
  const casos=[['Espejos: '+antes.espejos+' a '+Math.ceil(antes.espejos/2),{espejos:Math.ceil(antes.espejos/2)}],['Espejos: '+antes.espejos+' a 6',{espejos:6}],['Tamaño mínimo a 43 px',{tamano:43}],['Reflejo real hasta 250 m',{exacto:250}],['Refleja hasta: como hoy',{hasta:0}],['Nitidez al 60 %',{nitidez:60}],['Sin cerros, ciudad, puentes',{cerros:0,ciudad:0,puentes:0,semaforos:0,arboles:0}],['Carros completos: como hoy',{autos:42}],['Sombra de carros: 23 m',{sombraAutos:23}],['Árboles con volumen a 476 m',{copas:476}],['Parqueados a 164 m',{parqueados:164}],['Detalle completo a 88 m',{fino:88}],['Edificios: todo como hoy',{fino:88,medio:214,cargar:530}]]
  try{
   escribe('Midiendo… no te muevas');let base=await probar({},30)
   for(const [n,c] of casos){escribe('Midiendo '+n+'…');const con=await probar(c);const otra=await probar(antes);filas.push([n,(base+otra)/2-con,con]);base=otra}
   filas.sort((a,b)=>b[1]-a[1])
   escribe('Ahora: '+base.toFixed(1)+' ms por cuadro\nLo que se gana al quitar cada cosa:\n'+filas.map(([n,g])=>(g>0?'-':'+')+Math.abs(g).toFixed(1).padStart(4)+' ms  '+n).join('\n'))
  }finally{Object.assign(R,antes);aplicar();midiendo=false}
 }
 boton('¿Qué pesa más? (1 min)',pesar);d.append(informe)
 const nota=document.createElement('small');nota.style.cssText='display:block;margin-top:8px;opacity:.75';nota.textContent='Tecla 0: suelta el ratón, y esconde o muestra este panel.';d.append(nota)
 for(const e of ['pointerdown','mousedown','click','wheel','keydown'])d.addEventListener(e,x=>x.stopPropagation())
 // Letrero corto al alternar: se compara sin quitar la vista de la calle.
 const aviso=document.createElement('div');aviso.style.cssText='position:fixed;left:50%;top:18%;transform:translateX(-50%);z-index:99999;background:#000c;color:#ffc52e;font:700 22px system-ui;padding:10px 18px;border-radius:9px;display:none;pointer-events:none';document.body.append(aviso)
 let apagar=0
 addEventListener('keydown',e=>{if(e.code!=='Digit9'||e.repeat)return;e.stopImmediatePropagation();R.turnos=+!R.turnos;aplicar();aviso.textContent=R.turnos?'Espejos por turnos':'Todos en cada cuadro';aviso.style.display='block';clearTimeout(apagar);apagar=setTimeout(()=>aviso.style.display='none',1300)},true)
 addEventListener('keydown',e=>{if(e.code==='Digit0'&&!e.repeat){e.stopImmediatePropagation();if(document.pointerLockElement)soltar();else d.classList.toggle('c')}},true)
 document.body.append(d);aplicar()
 // Un marco sobre cada fachada que tiene espejo en este momento, con lo que ocupa en pantalla.
 const lienzo=document.createElement('canvas'),x=lienzo.getContext('2d');lienzo.style.cssText='position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:99998';document.body.append(lienzo)
 const marcar=()=>{
  lienzo.hidden=!R.marcar;if(!R.marcar)return
  const W=lienzo.width=innerWidth,H=lienzo.height=innerHeight,c=espejos.camara,V=c.position.clone();x.font='600 12px system-ui';x.lineWidth=2
  for(const p of espejos.paredes()){const f=p.f;if(!f||p.peso<.05)continue
   const q=[[f.l,f.b],[f.r,f.b],[f.r,f.h],[f.l,f.h]].map(([t,y])=>{V.set(f.z*t-f.c*f.x,y,-f.x*t-f.c*f.z).project(c);return [(V.x+1)*W/2,(1-V.y)*H/2,V.z]})
   if(q.some(v=>!(Math.abs(v[0])<4e3&&Math.abs(v[1])<4e3)))continue
   x.strokeStyle='#ffc52e';x.beginPath();for(const v of q)x.lineTo(v[0],v[1]);x.closePath();x.stroke()
   const m=q.reduce((s,v)=>[s[0]+v[0]/4,s[1]+v[1]/4],[0,0]),t=Math.round(p.alcance)+' m';x.fillStyle='#000b';x.fillRect(m[0]-22,m[1]-9,44,18);x.fillStyle='#ffc52e';x.textAlign='center';x.fillText(t,m[0],m[1]+4)}}
 const L=[];let a=0,u=0
 const paso=t=>{marcar();if(a)L.push(t-a);a=t;if(L.length>90)L.shift()
  if(t-u>400&&L.length>20){u=t;const o=[...L].sort((x,y)=>x-y),m=o[o.length>>1];d.querySelector('#ms').textContent=Math.round(1000/m)+' cuadros/s';d.querySelector('#ds').textContent=m.toFixed(1)+' ms · peor '+o[Math.floor(o.length*.95)].toFixed(0)+' ms · '+espejos.peso.value.filter(v=>v>.05).length+' espejos en uso · '+ciudad.activos.size+' cuadras'+(/30 FPS/.test(document.querySelector('#ahorro')?.textContent)?' · OJO: tope de 30 por ahorro de batería':'')+(ciudad.listo(9999)?'':', armando…')}
  requestAnimationFrame(paso)}
 requestAnimationFrame(paso)
 globalThis.slidersR={MIOS,pesar,informe,R,aplicar,HOY,NUEVO,MAXIMO,ir}
}
