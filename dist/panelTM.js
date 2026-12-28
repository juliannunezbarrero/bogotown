// Lo que ve quien maneja un turno de TransMilenio (conductorTM.js): el tablero con la parada que sigue, la regla para
// arrimar el bus al andén y la marca en el piso donde debe quedar.
import {tr} from './idioma.js'
import {pesos} from './arsenal.js'
import {NIVELES} from './peligroTM.js'
const {abs,max,min}=Math
const COLORES=['#7ddf8a','#cfd8dc','#ffcc4d','#ff6b5c']
export const reloj=s=>(s<0?'-':'')+Math.floor(abs(s)/60)+':'+String(Math.floor(abs(s)%60)).padStart(2,'0')
const limpio=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c])

export function panelTM({hud,opcion}){
 const estilo=document.createElement('style')
 estilo.textContent=`#turnoTM{position:absolute;right:max(22px,env(safe-area-inset-right));top:calc(var(--top) + 96px);width:min(300px,60vw);box-sizing:border-box;
  background:#1a0a0ce0;border:1px solid #ff6b5c80;border-radius:16px;padding:12px 15px;text-align:left;box-shadow:0 3px 13px #0005;font-size:14px;line-height:1.35;color:#fff}
  #turnoTM .ruta{display:flex;align-items:center;gap:8px;font-weight:700;white-space:nowrap}
  #turnoTM .ruta b{background:#d5202b;border-radius:6px;padding:1px 7px;font-size:15px}
  #turnoTM .ruta span{overflow:hidden;text-overflow:ellipsis;flex:1}#turnoTM .ruta i{font-style:normal;font-size:12px;opacity:.8}
  #turnoTM .parada{margin-top:7px;font-size:16px;font-weight:700}#turnoTM .riesgo{font-size:12px;font-weight:700}
  #turnoTM .obj{margin-top:2px;font-size:13px}#turnoTM .meta{display:flex;justify-content:space-between;gap:8px;margin-top:6px;font-size:12px;font-variant-numeric:tabular-nums}
  #turnoTM .apurado{color:#ff8a7a;font-weight:700}
  #turnoTM .animo{display:flex;align-items:center;gap:7px;margin-top:6px;font-size:12px}
  #turnoTM .animo u{flex:1;height:7px;border-radius:4px;background:#0006;overflow:hidden;text-decoration:none}#turnoTM .animo u i{display:block;height:100%;border-radius:4px}
  #turnoTM .evento{margin:9px -7px -4px;padding:8px 9px;border-radius:10px;background:#ffffff14;font-size:13px}
  #turnoTM .evento.alerta{background:#c81e2be6}#turnoTM .evento b{display:block}
  #turnoTM .ops{display:flex;gap:6px;margin-top:6px}
  #turnoTM .ops button{flex:1;pointer-events:auto;font:600 12px system-ui;color:#fff;background:#ffffff26;border:1px solid #ffffff59;border-radius:9px;padding:6px 4px;min-height:30px;cursor:pointer}
  #turnoTM.fin{text-align:center}#turnoTM.fin .estrellas{font-size:27px;letter-spacing:4px;color:#ffd54d;margin:4px 0}#turnoTM.fin .total{font-size:22px;font-weight:800;color:#7dff9b}
  #turnoTM.fin .lista{display:grid;grid-template-columns:1fr auto;text-align:left;gap:2px 10px;margin-top:7px;font-size:12.5px}#turnoTM.fin .lista span:nth-child(even){text-align:right;font-variant-numeric:tabular-nums}
  #andenTM{position:absolute;left:50%;bottom:calc(var(--bot) + 92px);transform:translateX(-50%);width:min(340px,58vw);text-align:center;font-size:13px;font-weight:700;color:#fff;text-shadow:0 1px 3px #000c;pointer-events:none}
  #andenTM .regla{position:relative;height:13px;margin-top:5px;border-radius:7px;background:#0b1518c7;border:1px solid #ffffff59;overflow:hidden}
  #andenTM .regla i{position:absolute;top:0;bottom:0;background:#4cd96499}#andenTM .regla i.justo{background:#4cd964}
  #andenTM .regla b{position:absolute;top:-1px;bottom:-1px;width:4px;margin-left:-2px;border-radius:2px;background:#fff}
  #hud:has(#estrellas:not([hidden])) #turnoTM{top:calc(var(--top) + 122px)}
  #hud:has(#turnoTM:not([hidden])) :is(#trabajo,#mision){display:none}
  @media(pointer:coarse),(max-width:730px){
   #turnoTM{right:var(--mx);top:calc(var(--top) + 132px);width:min(250px,calc(100vw - 166px));font-size:12px;padding:8px 10px}
   #turnoTM .parada{font-size:14px;margin-top:4px}#turnoTM .obj,#turnoTM .evento{font-size:12px}#andenTM{bottom:calc(var(--bot) + 150px)}
   #hud:has(#estrellas:not([hidden])) #turnoTM{top:calc(var(--top) + 156px)}
   #hud:has(#enLinea:not([hidden])) #turnoTM,#hud:has(#lectura:not([hidden])) #turnoTM{display:none}}
  @media(pointer:coarse) and (max-height:480px){#turnoTM{top:calc(var(--top) + 48px);right:calc(var(--mx) + 122px);width:226px}#turnoTM .riesgo,#turnoTM .animo{display:none}#andenTM{bottom:calc(var(--bot) + 20px)}}`
 document.head.appendChild(estilo)
 const panel=document.createElement('div'),anden=document.createElement('div')
 panel.id='turnoTM';anden.id='andenTM';panel.hidden=anden.hidden=true
 panel.setAttribute('role','status')
 anden.innerHTML='<span></span><div class="regla"><i></i><i class="justo"></i><b></b></div>'
 hud.append(panel,anden)
 panel.addEventListener('click',e=>{const b=e.target.closest('button');if(b){e.stopPropagation();b.blur();opcion(+b.dataset.n)}})
 const texto=anden.querySelector('span'),aguja=anden.querySelector('b'),[bien,justo]=anden.querySelectorAll('i')
 // La regla va de 40 m antes a 12 m después del punto exacto.
 const ANTES=40,LUEGO=12,en=m=>100*(ANTES-m)/(ANTES+LUEGO)
 for(const [i,m] of [[bien,4],[justo,1.5]]){i.style.left=en(m)+'%';i.style.width=en(-m)-en(m)+'%'}
 let ultimo='',visible=false
 function mostrar(html,fin=false){
  if(html===ultimo)return
  ultimo=html;panel.innerHTML=html;panel.hidden=!html;panel.classList.toggle('fin',fin)
 }
 return {
  turno(s){
   const e=s.evento,color=s.animo>60?'#4cd964':s.animo>30?'#ffcc33':'#ff4d3d'
   const ops=e?.opciones?`<div class="ops">${e.opciones.map((o,i)=>`<button data-n="${i+1}">${i+1} · ${tr(o)}${i===0&&e.opciones.precio?' '+pesos(e.opciones.precio):''}</button>`).join('')}</div>`:''
   mostrar(`<div class="ruta"><b>${limpio(s.ruta||'TM')}</b><span>${limpio(s.destino)}</span><i>${s.i+1}/${s.n}</i></div>
    <div class="parada">${limpio(s.parada)}</div><div class="riesgo" style="color:${COLORES[s.peligro]}">${s.peligro>2?'⚠ ':''}${tr(NIVELES[s.peligro])}</div>
    <div class="obj">${s.objetivo}</div>
    <div class="meta"><span>${s.falta==null?'':s.falta<1000?s.falta+' m':(s.falta/1000).toFixed(1)+' km'}</span>${s.resta==null?'':`<span class="${s.resta<=10?'apurado':''}">⏱ ${reloj(s.resta)}</span>`}<span>${pesos(s.plata)}</span></div>
    <div class="animo">${s.animo>60?'😊':s.animo>30?'😐':'😡'}<u><i style="width:${s.animo}%;background:${color}"></i></u>${s.nota??''}</div>
    ${e?`<div class="evento${e.alerta?' alerta':''}"><b>${e.icono} ${e.titulo}</b>${limpio(e.texto)}${ops}</div>`:''}`)
  },
  regla(falta,leyenda){
   const ver=falta!=null
   if(ver!==visible){visible=ver;anden.hidden=!ver}
   if(!ver)return
   aguja.style.left=max(0,min(100,en(falta)))+'%'
   if(texto.textContent!==leyenda)texto.textContent=leyenda
  },
  resumen(r){
   mostrar(`<b>${r.titulo}</b><div class="estrellas">${'★'.repeat(r.estrellas)+'☆'.repeat(5-r.estrellas)}</div><div class="total">+${pesos(r.total)}</div>
    <div class="lista">${r.lineas.map(([a,b])=>`<span>${a}</span><span>${b}</span>`).join('')}</div>${r.nota?`<div class="obj" style="margin-top:8px">${r.nota}</div>`:''}`,true)
  },
  ocultar(){mostrar('');this.regla(null)}
 }
}

// Dónde debe quedar el bus: un marco pintado en el carril y, encima, una columna de luz que se ve de lejos.
export function marcaTM({T,scene}){
 const g=new T.Group(),luz=new T.MeshBasicMaterial({color:0xffc93c,transparent:true,opacity:.55,depthWrite:false,side:T.DoubleSide,fog:false})
 const piezas=[]
 // En ejes del bus: la articulación en el origen y el parachoques delantero 10,6 m adelante.
 for(const [x,z,w,l] of [[-1.5,-1.76,.16,17.9],[1.5,-1.76,.16,17.9],[0,-10.75,3.16,.34],[0,7.15,3.16,.16]])piezas.push([x,.06,z,w,l])
 for(const [x,y,z,w,l] of piezas){const m=new T.Mesh(new T.PlaneGeometry(w,l),luz);m.rotation.x=-Math.PI/2;m.position.set(x,y,z);g.add(m)}
 const columna=new T.Mesh(new T.CylinderGeometry(.55,.55,26,16,1,true),new T.MeshBasicMaterial({color:0xffc93c,transparent:true,opacity:.24,depthWrite:false,side:T.DoubleSide,fog:false}))
 columna.position.set(2.1,13,-10.75);g.add(columna)
 g.visible=false;scene.add(g)
 return {
  poner(q,y){g.position.set(q.x,y,q.z);g.rotation.y=-q.a;g.visible=true},
  alto(y){g.position.y=y},
  color(c){luz.color.setHex(c);columna.material.color.setHex(c)},
  brillo(k){columna.material.opacity=k},
  lado(l){columna.position.x=l*2.1},
  quitar(){g.visible=false},get visible(){return g.visible}
 }
}
