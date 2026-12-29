// Cabina del articulado de TransMilenio vista desde el puesto: timón, manos, botonera, salón y pantallas con la ruta,
// el destino y la parada que sigue. La de los buses urbanos es cabinaSITP.js.
import {cuerpo} from './cabinaBus.js'
import {modeloPersona} from './modelosPersonas.js'
import {servicio} from './marchaTM.js'
import {mergeGeometries} from './BufferGeometryUtils.js'
const {max,min,round,abs,hypot,PI}=Math
// Las manos vienen del bus intermunicipal: todo se mide desde sus ojos y luego se centra en la cámara.
const O=[-.62,2.37,-4.62],TIMON={x:0,y:-.285,z:-.28,r:.232,c:.80}
// Mientras el jugador maneja, la flota no mueve `q.d` ni `q.indice` (flotaTM.js): el avance por el recorrido
// se mide aquí con la posición del bus. No se escribe en `q`, que vuelve a su servicio donde lo dejó.
const FUERA=45,PASADA=12,avances=new WeakMap()
// Punto del recorrido más cercano entre las distancias `desde` y `hasta`: [distancia al eje, metros recorridos].
function proyectar(r,x,z,desde=0,hasta=r.largo){
 const {puntos,acumulada}=r;let lejos=Infinity,d=0
 for(let i=1;i<puntos.length;i++){
  if(acumulada[i]<desde)continue
  if(acumulada[i-1]>hasta)break
  const [a,b]=puntos[i-1],u=puntos[i][0]-a,v=puntos[i][1]-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1))),l=hypot(a+u*t-x,b+v*t-z)
  if(l<lejos){lejos=l;d=acumulada[i-1]+t*(acumulada[i]-acumulada[i-1])}
 }
 return [lejos,d]
}
// Ruta, destino y parada que debe mostrar la cabina de un articulado manejado desde (x,z).
export function rutaTM(q,x,z){
 let e=avances.get(q)
 // Bus recién tomado, o que volvió a su servicio desde la última vez: vale lo que diga la flota.
 if(!e||e.origen!==q.r||e.d0!==q.d){
  const r=servicio(q);e={origen:q.r,d0:q.d,r,d:r===q.r?q.d:0};avances.set(q,e)
 }
 // Primero cerca de donde iba, para no saltar a otro tramo que pase al lado; si no, en toda la ruta.
 let [lejos,d]=proyectar(e.r,x,z,e.d-80,e.d+250)
 if(lejos>FUERA)[lejos,d]=proyectar(e.r,x,z)
 // Fuera de la troncal se conserva la última parada anunciada.
 if(lejos<=FUERA)e.d=d
 // Pasada la última parada, el mismo bus sale de vuelta con la ruta que sigue.
 if(e.r.continuo&&e.d>e.r.paradas.at(-1).d+PASADA){e.r=e.r.siguiente;e.d=0}
 const s=e.r.paradas.find(s=>s.d+PASADA>=e.d)
 return {codigo:e.r.ruta,destino:e.r.destino,titulo:!s?'Fin del recorrido':lejos<=FUERA&&abs(s.d-e.d)<=PASADA?'Estación':'Próxima parada',parada:s?.nombre??e.r.destino}
}

export function cabinaTM({T,scene,mats,persona,compilar=async()=>{}}){
 let viva=null,bus=null
 function pantalla(w,h){
  const c=document.createElement('canvas');c.width=w;c.height=h
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace
  return {g:c.getContext('2d'),t,m:new T.MeshBasicMaterial({map:t})}
 }
 function letrero(p,texto,x,y,f,color){p.g.fillStyle=color;p.g.font=f;p.g.textAlign='center';p.g.textBaseline='middle';p.g.fillText(texto,x,y,p.g.canvas.width-28)}
 function armar(){
  const raiz=new T.Group(),dentro=new T.Group();raiz.add(dentro)
  const mat=c=>new T.MeshPhongMaterial({color:c,shininess:15,specular:0x111111})
  const negro=mat(0x15171a),tablero=mat(0x33373c),gris=mat(0x8b9096),marca=mat(0xb3202a),amarillo=mat(0xd9ae1e)
  const en=(o,x,y,z,rx=0,ry=0,rz=0)=>{o.position.set(O[0]+x,O[1]+y,O[2]+z);o.rotation.set(rx,ry,rz);dentro.add(o);return o}
  const caja=(m,x,y,z,w,h,d,rx,ry,rz)=>en(new T.Mesh(new T.BoxGeometry(w,h,d),m),x,y,z,rx,ry,rz)
  const tubo=(m,a,b,r)=>en(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(...a),new T.Vector3(...b)]),2,r,10),m),0,0,0)
  const plano=(m,x,y,z,w,h,rx,ry)=>en(new T.Mesh(new T.PlaneGeometry(w,h),m),x,y,z,rx,ry)
  // Tablero ancho, parales, marco del parabrisas, piso y barandas.
  caja(tablero,.32,-.56,-.80,2.45,.26,.42);caja(marca,.32,-.45,-1.02,2.45,.05,.05)
  for(const x of [-.90,1.54]){tubo(negro,[x,-.45,-1.05],[x,.62,-.80],.045)}
  tubo(negro,[.32,-.45,-1.04],[.32,.55,-.84],.018)
  caja(tablero,.32,.66,-.78,2.50,.10,.30)
  caja(tablero,.32,-1.29,-.40,2.45,.05,2.2)
  // Frente y costados bajos, para que no se vea la calle por debajo.
  caja(tablero,.32,-.93,-1.03,2.45,.74,.05)
  for(const x of [-.92,1.56])caja(tablero,x,-.92,-.40,.05,.74,1.30)
  // Pedales (freno y acelerador), donde quedan los pies del personaje.
  for(const [x,h,w] of [[.04,.11,.11],[.22,.18,.08]]){caja(gris,x,-1.12,-.31,w,h,.022,-.62);caja(negro,x,-1.19,-.37,.022,.022,.18,.55)}
  for(const x of [.55,1.35])tubo(amarillo,[x,-1.30,.05],[x,.70,.05],.022)
  tubo(amarillo,[.55,-.55,.05],[1.35,-.55,.05],.022)
  // Puerta delantera y ventana del conductor.
  for(const z of [-.75,-.30,.15])tubo(negro,[1.55,-1.30,z],[1.55,.60,z],.025)
  tubo(negro,[-.92,-.40,-.95],[-.92,-.40,.30],.04)
  // Pantallas: ruta a la derecha, estado junto al timón y letrero arriba.
  const ruta=pantalla(512,320),estado=pantalla(512,256),arriba=pantalla(1024,128)
  // Se vuelven a pintar: en celular no se les vacía el lienzo al subirlas (soltar.js).
  for(const s of [ruta,estado,arriba])s.t.userData.repinta=true
  caja(negro,.46,-.33,-.66,.36,.24,.04,-.20,-.25);plano(ruta.m,.454,-.329,-.636,.33,.206,-.20,-.25)
  caja(negro,0,-.35,-.66,.30,.16,.03,-.30);plano(estado.m,0,-.345,-.643,.27,.135,-.30)
  caja(negro,.32,.55,-.70,1.00,.14,.04);plano(arriba.m,.32,.55,-.678,.96,.12)
  // Se repintan solo cuando cambia lo que dicen.
  let previo=''
  function anunciar({codigo,destino,titulo,parada}){
   const clave=[codigo,destino,titulo,parada].join('|')
   if(clave===previo)return
   previo=clave
   const g=ruta.g;g.fillStyle='#0d1b2a';g.fillRect(0,0,512,320);g.fillStyle='#b3202a';g.fillRect(0,0,512,96)
   letrero(ruta,codigo+'  '+destino,256,50,'700 46px Arial','#fff')
   letrero(ruta,titulo,256,150,'30px Arial','#9adfff');letrero(ruta,parada,256,210,'700 62px Arial','#fff')
   g.fillStyle='#59d06d';g.fillRect(56,268,400,8);for(const x of [56,156,256,356,456]){g.beginPath();g.arc(x,272,14,0,7);g.fill()}
   arriba.g.fillStyle='#08090a';arriba.g.fillRect(0,0,1024,128)
   letrero(arriba,codigo+'  '+destino.toUpperCase(),512,68,'700 76px monospace','#ffb000')
   ruta.t.needsUpdate=arriba.t.needsUpdate=true
  }
  // Botonera: cada botón con su nombre.
  const botones=[['PUERTA 1','#2f7d43'],['PUERTA 2','#2f7d43'],['RAMPA','#1d5fae'],['LUCES','#8a7a1d'],['PARQUEO','#8a5a1d'],['EMERGENCIA','#a3221b']]
  botones.forEach(([n,c],i)=>{
   const b=pantalla(128,128);b.g.fillStyle=c;b.g.fillRect(0,0,128,128);letrero(b,n,64,64,'700 '+(n.length>8?18:24)+'px Arial','#fff')
   plano(b.m,-.70+(i%3)*.085,-.34-Math.floor(i/3)*.075,-.60,.072,.062,-.35,.35)
  })
  caja(tablero,-.615,-.38,-.63,.30,.20,.03,-.35,.35)
  // Salón del bus: piso, costados, ventanas, techo, sillas y fondo.
  const silla=mat(0x9c2b30)
  caja(tablero,.32,-1.29,3.70,2.50,.05,6.0)
  for(const x of [-.92,1.56]){
   caja(marca,x,-.92,3.45,.05,.74,6.45);caja(gris,x,.62,3.00,.06,.14,7.4)
   for(let z=.6;z<=6.7;z+=1.22)caja(negro,x,.02,z,.06,1.16,.09)
  }
  caja(gris,.32,.71,2.90,2.52,.05,7.7)
  for(let z=1.5;z<=5.9;z+=.9)for(const x of [-.62,-.14,.78,1.26]){caja(silla,x,-.88,z,.42,.08,.40);caja(silla,x,-.56,z+.22,.42,.58,.07);caja(negro,x,-1.10,z+.05,.06,.34,.06)}
  for(const x of [.02,.64])tubo(amarillo,[x,.55,.6],[x,.55,6.4],.018)
  for(const z of [1.9,3.7,5.5])tubo(amarillo,[.02,-1.29,z],[.02,.70,z],.02)
  caja(marca,.32,-.92,6.70,2.50,.74,.06);caja(gris,.32,.55,6.70,2.50,.30,.06)
  caja(silla,0,-.56,.44,.46,.70,.13,.10);caja(silla,0,-.99,.15,.46,.12,.44)
  // Las piezas fijas se funden en una malla por material: eran más de cien llamadas de dibujo.
  const lotes=new Map()
  for(const o of [...dentro.children])if(!o.material.map){o.updateMatrix();o.geometry.applyMatrix4(o.matrix);dentro.remove(o);if(!lotes.has(o.material))lotes.set(o.material,[]);lotes.get(o.material).push(o.geometry)}
  for(const [m,l] of lotes){const g=mergeGeometries(l);for(const o of l)o.dispose();dentro.add(new T.Mesh(g,m))}
  // Timón.
  const base=new T.Group(),timon=new T.Group();en(base,TIMON.x,TIMON.y,TIMON.z,-TIMON.c);base.add(timon)
  timon.add(new T.Mesh(new T.TorusGeometry(TIMON.r,.018,16,80),negro))
  for(const f of [0,PI,-PI/2]){const r=new T.Mesh(new T.BoxGeometry(TIMON.r,.036,.014),tablero);r.position.set(Math.cos(f)*TIMON.r/2,Math.sin(f)*TIMON.r/2,-.008);r.rotation.z=f;timon.add(r)}
  const tapa=new T.Mesh(new T.CylinderGeometry(.065,.072,.03,32),tablero);tapa.rotation.x=PI/2;timon.add(tapa)
  return {raiz,dentro,timon,estado,anunciar,cuerpo:null,kmh:-1}
 }
 function soltar(){
  if(!viva)return
  scene.remove(viva.raiz);viva.raiz.traverse(m=>{if(m.isMesh){m.geometry.dispose();if(!m.isSkinnedMesh)m.material.map?.dispose();m.material.dispose()}})
  viva=null;bus=null
 }
 function crear(q){
  viva=armar();scene.add(viva.raiz)
  const propia=viva,marcar=g=>g.traverse(m=>{if(m.isMesh)mats.marcarActor?.(m.material)})
  marcar(propia.raiz)
  modeloPersona(persona()).then(async m=>{if(viva!==propia)return;const c=cuerpo(T,m);c.posar(0);marcar(c.g);await compilar(c.g).catch(()=>{});if(viva===propia){propia.cuerpo=c;propia.dentro.add(c.g)}}).catch(e=>console.warn('Manos del bus',e))
 }
 return {
  // q: el bus mientras se mira desde el puesto; null fuera de esa vista.
  actualizar(q,p,camara){
   if(!q?.tm){soltar();return}
   if(bus&&q!==bus)soltar()
   if(!viva){crear(q);bus=q}
   const {raiz,dentro,timon,estado,anunciar}=viva
   anunciar(rutaTM(q,p.x,p.z))
   raiz.position.copy(camara.position);raiz.rotation.y=-p.a
   dentro.position.set(-O[0],-O[1],-O[2])
   const giro=1.35*max(-1,min(1,p.steer||0));timon.rotation.z=-giro;viva.cuerpo?.posar(-giro)
   const kmh=round(abs(p.v||0)*3.6)
   if(kmh!==viva.kmh){
    viva.kmh=kmh;estado.g.fillStyle='#0d0f11';estado.g.fillRect(0,0,512,256)
    letrero(estado,String(kmh),256,110,'700 130px Arial','#fff');letrero(estado,'km/h',256,215,'34px Arial','#63d2ff')
    estado.t.needsUpdate=true
   }
  },
  soltar
 }
}
