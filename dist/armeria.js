// Armería con mostrador y vitrinas. Con E se abre la tienda para
// comprar las armas del catálogo y paquetes de munición con la plata de las misiones.
import {puntoMini} from './personajes.js'
import {arsenal,ARMAS,CALIBRES,CHALECO,pesos} from './arsenal.js'
import {tr} from './idioma.js'
import {doble,glifo,segun} from './leyendas.js'

// Una armería por zona. Todas venden lo mismo.
const LOCALES=[
 {nombre:'Don Jairo',modelo:2,persona:'obrero01',x:103.86,z:-186.65},            // Chicó, carrera 15
 {nombre:'Don Efraín',modelo:2,persona:'hombre20',x:91.1,z:1534.9},            // Unilago
 {nombre:'El Costeño',modelo:0,persona:'hombre17',x:283.5,z:-3478.5},          // Calle 127
 {nombre:'Don Rigoberto',modelo:2,persona:'hombre07',x:400.3,z:3347.9},        // Chapinero, Lourdes
 {nombre:'El Paisa',modelo:0,persona:'hombre05',x:1758.1,z:8914.1},            // La Candelaria
 {nombre:'Don Álvaro',modelo:2,persona:'hombre03',x:-87,z:11474},              // Restrepo
 {nombre:'El Mocho',modelo:0,persona:'hombre04',x:-7022.1,z:10950.4},          // Kennedy
 {nombre:'Don Saúl',modelo:2,persona:'hombre12',x:-6330.7,z:-4722.3},          // Suba
 {nombre:'El Boyaco',modelo:0,persona:'obrero01',x:-8774.2,z:4944.5}           // Fontibón
]
const NARANJA=0xff6a2b

export function armeria({hud,say,gente,liberar,alComprar}){
 const estilo=document.createElement('style')
 estilo.textContent=`#tienda{left:50%;top:50%;transform:translate(-50%,-50%);width:min(640px,94vw);max-height:82vh;overflow:auto;pointer-events:auto;
  background:#170e0aef;border:2px solid #ff6a2b;border-radius:18px;padding:16px 18px;box-shadow:0 8px 30px #000a;font-size:14px}
  #tienda header{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin-bottom:8px}
  #tienda h3{margin:0;font-size:18px;color:#ffb08a}#tienda .plata{font-weight:700;color:var(--lime)}
  #tienda p{margin:0 0 10px;opacity:.85}
  #tienda h4{margin:12px 0 6px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;opacity:.7}
  #tienda .fila{display:grid;grid-template-columns:1fr auto auto;gap:10px;align-items:center;padding:6px 0;border-top:1px solid #ffffff14}
  #tienda .fila small{display:block;opacity:.65;font-size:12px}
  #tienda .precio{font-variant-numeric:tabular-nums;opacity:.9}
  #tienda button{padding:6px 13px;border-radius:16px;background:#ff6a2b;color:#fff;font-weight:600;min-width:86px}
  #tienda button:disabled{background:#ffffff1a;color:#fff9;cursor:default}
  #tienda .salir{background:#ffffff26;min-width:0}
  #tienda .fichaArma img{display:block;width:132px;max-width:100%;height:54px;object-fit:contain;background:linear-gradient(135deg,#a2b0c0,#667c87);border-radius:6px;padding:3px;margin-bottom:5px}
  #tienda .fila{grid-template-columns:minmax(0,1fr) auto auto}
  #tienda header{position:sticky;top:-16px;background:#21151a;z-index:1;padding:8px 0}
  @media(max-width:710px){#tienda{font-size:12px;padding:12px}}`
 document.head.appendChild(estilo)
 const tienda=document.createElement('div')
 tienda.id='tienda';tienda.hidden=true
 tienda.addEventListener('pointerdown',e=>e.stopPropagation())
 tienda.addEventListener('click',e=>e.stopPropagation())
 hud.appendChild(tienda)

 let actual=null
 const vendedores=LOCALES.map(d=>gente.crear({...d,local:'armas',fachada:localArmas,color:NARANJA,etiqueta:tr('Entrar a la armería'),alHablar(){abrir(this)}}))
 const panel={get q(){return actual},e:cerrar,raton:true,cerrar(){tienda.hidden=true}}

 function abrir(q){actual=q;pintar();tienda.hidden=false;gente.abrir(panel);liberar?.()}
 function cerrar(){gente.soltar(panel);panel.cerrar()}
 function pintar(){
  const plata=arsenal.plata
  const armas=ARMAS.filter(a=>a.precio).map(a=>{
   const tiene=arsenal.tiene(a.id)
   return `<div class="fila fichaArma"><div><img src="armas/${a.id}.png" alt="" loading="lazy"><b>${tr(a.nombre)}</b><small>${tr(a.tipo)} · ${tr(CALIBRES[a.calibre].nombre)}${a.auto?' · '+tr('automática'):''}</small></div>
    <span class="precio">${tiene?'':pesos(a.precio)}</span>
    <button data-arma="${a.id}" ${tiene||plata<a.precio?'disabled':''}>${tiene?tr('Comprada'):tr('Comprar')}</button></div>`
  }).join('')
  const balas=Object.entries(CALIBRES).map(([k,c])=>{
   const usa=ARMAS.filter(a=>a.calibre===k).map(a=>tr(a.nombre)).join(', ')
   return `<div class="fila"><div><b>${tr(c.nombre)}</b> · ${tr('tienes {n}',{n:arsenal.balas(k)})}<small>${tr('{n} balas',{n:c.paquete})} · ${usa}</small></div>
    <span class="precio">${pesos(c.precio)}</span>
    <button data-balas="${k}" ${plata<c.precio?'disabled':''}>${tr('Comprar')}</button></div>`
  }).join('')
  tienda.innerHTML=`<header><h3>${tr('Armería de {nombre}',{nombre:actual.nombre})}</h3><span class="plata">${pesos(plata)}</span><button class="salir">${doble(tr('Salir (E)'),tr('Salir')+' '+glifo('B'))}</button></header>
   <p>${doble(tr('Cada arma trae un paquete de munición. La 9 mm sirve para la Glock, la Beretta, la Uzi y la MP5. Teclas: 2 armas cortas, 3 largas, Q para rotar.'),tr('Cada arma trae un paquete de munición. La 9 mm sirve para la Glock, la Beretta, la Uzi y la MP5. Con LB cambias de arma.'))}</p>
   <h4>${tr('Protección')}</h4><div class="fila"><div><b>${tr('Chaleco antibalas')}</b>${arsenal.chaleco>0?' · '+tr('{n} %',{n:Math.round(arsenal.chaleco)}):''}<small>${tr('Absorbe el 60 % de cada bala hasta gastarse. Se pierde al caer.')}</small></div>
    <span class="precio">${pesos(CHALECO)}</span>
    <button data-chaleco ${arsenal.chaleco>=100||plata<CHALECO?'disabled':''}>${arsenal.chaleco>=100?tr('Puesto'):tr('Comprar')}</button></div>
   <h4>${tr('Armas')}</h4>${armas}<h4>${tr('Munición')}</h4>${balas}`
  tienda.querySelector('[data-chaleco]').onclick=()=>{
   const error=arsenal.comprarChaleco()
   if(!error)alComprar?.()
   say(error||tr('Chaleco puesto'));pintar()
  }
  tienda.querySelector('.salir').onclick=cerrar
  for(const b of tienda.querySelectorAll('[data-arma]'))b.onclick=()=>{
   const a=ARMAS.find(q=>q.id===b.dataset.arma),error=arsenal.comprar(a.id)
   if(!error)alComprar?.()
   say(error||segun(tr('{arma} comprada · tecla {n} para sacarla',{arma:tr(a.nombre),n:a.clase+1}),tr('{arma} comprada · sácala con LB',{arma:tr(a.nombre)})));pintar()
  }
  for(const b of tienda.querySelectorAll('[data-balas]'))b.onclick=()=>{
   const k=b.dataset.balas,error=arsenal.comprarBalas(k)
   if(!error)alComprar?.()
   say(error||tr('+{n} balas de {calibre}',{n:CALIBRES[k].paquete,calibre:tr(CALIBRES[k].nombre)}));pintar()
  }
 }
 arsenal.alCambiar(()=>{if(!tienda.hidden)pintar()})

 return {
  mini(map,p,scale){for(const q of vendedores)if(Math.hypot(q.x-p.x,q.z-p.z)<600)puntoMini(map,p,q.x,q.z,scale,'#ff6a2b')},
  puntos:()=>vendedores.map(q=>({x:q.x,z:q.z,nombre:tr('Armería de {nombre}',{nombre:q.nombre}),color:'#ff6a2b'}))
 }
}
function localArmas(T){
 const g=new T.Group(),muro=new T.MeshStandardMaterial({color:0x25292f,roughness:.65})
 g.userData.sinPiso=true
 const panel=document.createElement('canvas');panel.width=1024;panel.height=768
 const ctx=panel.getContext('2d')
 const acabado=new T.CanvasTexture(panel);acabado.colorSpace=T.SRGBColorSpace
 ctx.fillStyle='#191f29';ctx.fillRect(0,0,1024,768)
 for(let y=142;y<635;y+=14){ctx.fillStyle='#353b42';ctx.fillRect(0,y,1024,3)}
 ctx.fillStyle='#ff804b';ctx.fillRect(0,126,1024,8)
 ctx.font='900 80px Arial';ctx.textAlign='center';ctx.fillText('ARMERÍA',512,92)
 for(const [i,id] of ['galil','mp5','r870','uzi'].entries()){
  const x=i%2*742,y=185+Math.floor(i/2)*206
  ctx.fillStyle='#a6b4bb';ctx.fillRect(x+8,y,266,147)
  ctx.fillStyle='#565d69';ctx.fillRect(x+7,y+148,268,12)
  const img=new Image()
  img.onload=()=>{ctx.drawImage(img,x+10,y+16,260,113);acabado.needsUpdate=true}
  img.src='armas/'+id+'.png'
 }
 const frente=new T.Mesh(new T.PlaneGeometry(4,3),new T.MeshBasicMaterial({map:acabado}))
 frente.position.set(0,1.5,-.62);g.add(frente)
 const piezas=[]
 function pieza(x,y,z,w,h,d){
  piezas.push(new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z))
 }
 pieza(0,1.5,-1.1,4.13,3.06,.92)
 pieza(0,3.07,-.46,4.35,.14,2.04)
 for(const k of [-2,-.86,.86,2])pieza(k,1.5,-.5,.11,3,.26)
 for(const k of [-1,1])pieza(k*1.44,.34,-.47,1.12,.68,.36)
 pieza(0,.49,-.31,1.73,.98,.63)
 pieza(0,1,-.29,1.86,.08,.71)
 const marcos=new T.InstancedMesh(new T.BoxGeometry(),muro,piezas.length)
 piezas.forEach((m,i)=>marcos.setMatrixAt(i,m));g.add(marcos)
 const luz=new T.Mesh(new T.BoxGeometry(3.86,.035,.09),new T.MeshBasicMaterial({color:0xffdeb4}))
 luz.position.set(0,2.98,.38);g.add(luz)
 return g
}
