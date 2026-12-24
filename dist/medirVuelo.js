// Sobrevuelo guionizado de ?avioneta=medir. Guaymaral → Calle 100 → Centro.
// Los resultados se quedan en pantalla y en window.resultadoVuelo.
const {sin,cos,atan2,hypot,abs,min,max,exp,floor,PI}=Math
const clip=(x,a,b)=>min(b,max(a,x)),giro=a=>atan2(sin(a),cos(a))
export const RUTA=[[-8047,-12663],[-74,-1134],[1705,8959]]
export const CRUCERO=55,CRUCERO_ALTO=200
// Seguimiento de un punto 450 m adelante, con viraje de 6°/s como mucho.
export function piloto(suelo,ruta=RUTA,desde=0,largo=Infinity,ALTO=CRUCERO_ALTO){
 const tramos=ruta.slice(1).map((b,i)=>{const a=ruta[i],l=hypot(b[0]-a[0],b[1]-a[1]);return {a,l,u:(b[0]-a[0])/l,v:(b[1]-a[1])/l}})
 const total=tramos.reduce((s,t)=>s+t.l,0)
 const punto=s=>{let t=tramos[0];for(t of tramos){if(s<=t.l)break;s-=t.l}if(s>t.l)s=t.l;return [t.a[0]+t.u*s,t.a[1]+t.v*s]}
 desde=clip(desde,0,total-600)
 const final=min(total,desde+largo)
 const q={total,desde,final,s:desde,fin:false,salida:punto(desde),
  iniciar(e){
   const [x,z]=q.salida,[X,Z]=punto(desde+50),u=X-x,v=Z-z
   Object.assign(e,{x,z,a:atan2(u,-v),y:suelo(x,z)+ALTO,u:CRUCERO,w:0,gas:.7,tierra:false,cabeceo:.03,alabeo:0,toque:null})
   q.s=desde;q.fin=false
  },
  paso(e,dt){
   if(q.fin)return
   q.s+=CRUCERO*dt
   const [X,Z]=punto(min(total,q.s+450))
   const falta=q.s+450<total?giro(atan2(X-e.x,-(Z-e.z))-e.a):0
   const r=clip(falta*.5,-.105,.105)
   e.a=giro(e.a+r*dt);e.alabeo+=(Math.atan(r*CRUCERO/9.81)-e.alabeo)*(1-exp(-dt*2))
   e.u=CRUCERO;e.x+=sin(e.a)*e.u*dt;e.z-=cos(e.a)*e.u*dt
   // Mantener 200 m sobre lo más alto de los siguientes 600 m.
   let piso=-1e9
   for(const d of [0,150,300,450,600])piso=max(piso,suelo(e.x+sin(e.a)*d,e.z-cos(e.a)*d))
   e.w=clip((piso+ALTO-e.y)*.25,-4,4);e.y+=e.w*dt;e.toque=null
   if(q.s>=final)q.fin=true
  }}
 return q
}
// Medir las mallas de sector que faltan dentro de los 215 m. En vuelo
// queda el relieve de respaldo, pero allí no hay suelo de detalle.
const anillo=[[0,0]]
for(const r of [55,110,160,205])for(let i=0,n=r>100?16:8;i<n;i++)anillo.push([r*cos(2*PI*i/n),r*sin(2*PI*i/n)])
export function huecos(x,z,hay){
 const faltan=anillo.filter(([a,b])=>!hay(floor((x+a+128)/256),floor((z+b+243)/256)))
 return faltan.map(([a,b])=>[x+a,z+b])
}
export const percentil=(lista,q)=>{
 if(!lista.length)return null
 const s=Float64Array.from(lista).sort();return Math.round(100*s[Math.max(0,Math.ceil(q*s.length)-1)])/100
}
export function medidor({T,scene,camera,renderer,altura,c,tablero,vida,ruta:q}){
 c.piloto=q;q.iniciar(c.e)
 const info=renderer.info;info.autoReset=false
 const cuadros=[],trabajos=[],triangulos=[],llamadas=[],faltantes=new Map(),porTramo=new Map()
 let previo=0,arranque=0,tiempo=0,conHueco=0,visible=0,debajo=0,area=0,siguiente=0,estado=[],acabado=false,oculto=0,inicio=0
 const activos=new Set(),v=new T.Vector3()
 const visibilidad=()=>{previo=0}
 document.addEventListener('visibilitychange',visibilidad)
 function terminar(){
  acabado=true;info.autoReset=true
  document.removeEventListener('visibilitychange',visibilidad)
 }
 function revisar(){
  activos.clear()
  for(const o of scene.children){const m=/^Sector (-?\d+_-?\d+) · /.exec(o.name);if(m&&o.visible)activos.add(m[1])}
  const lista=huecos(camera.position.x,camera.position.z,(i,j)=>activos.has(i+'_'+j))
  for(const [x,z] of lista){const k=floor((x+128)/256)+'_'+floor((z+243)/256);faltantes.set(k,(faltantes.get(k)||0)+1)}
  estado=[lista.length/anillo.length,
   lista.some(([x,z])=>{v.set(x,altura(x,z),z).project(camera);return v.z<1&&abs(v.x)<1&&abs(v.y)<1}),
   !activos.has(floor((c.x+128)/256)+'_'+floor((c.z+243)/256))]
 }
 function resultado(){
  const seg=n=>Math.round(1000*n/tiempo)/10,total=cuadros.reduce((a,b)=>a+b,0)
  return {vida,km:[q.desde/1000,Math.round(q.s)/1000],equipo:navigator.userAgent,pantalla:renderer.domElement.width+'×'+renderer.domElement.height,dpr:renderer.getPixelRatio(),
   segundos:Math.round(tiempo/1000),completo:q.fin,cuadros:cuadros.length,fps:Math.round(10000*cuadros.length/total)/10,
   msCuadro:{p50:percentil(cuadros,.5),p95:percentil(cuadros,.95),p99:percentil(cuadros,.99),max:percentil(cuadros,1)},
   bajo30:Math.round(1000*cuadros.filter(d=>d>34).reduce((a,b)=>a+b,0)/total)/10,
   msHilo:{p50:percentil(trabajos,.5),p95:percentil(trabajos,.95),p99:percentil(trabajos,.99)},
   triangulos:{p50:percentil(triangulos,.5),p95:percentil(triangulos,.95),max:percentil(triangulos,1)},
   llamadas:{p50:percentil(llamadas,.5),p95:percentil(llamadas,.95)},
   huecos:{tiempo:seg(conHueco),enPantalla:seg(visible),bajoElAvion:seg(debajo),areaMedia:seg(area)},
   tramos:[...porTramo].map(([km,l])=>({km,fps:Math.round(10000*l.length/l.reduce((a,b)=>a+b,0))/10,p95:percentil(l,.95)})),
   faltantes:[...faltantes].sort((a,b)=>b[1]-a[1]).slice(0,12),pausasOculto:oculto}
 }
 function mostrar(r){
  tablero.style.whiteSpace='pre-wrap'
  tablero.textContent=(r.completo?'MEDICIÓN TERMINADA':'MEDICIÓN')+' · calle '+(vida?'activa':'apagada')+'\n'+
   'Cuadros por segundo: '+r.fps+'\nms por cuadro p50/p95/p99: '+r.msCuadro.p50+' / '+r.msCuadro.p95+' / '+r.msCuadro.p99+
   '\nTiempo bajo 30 cps: '+r.bajo30+' %\nms del hilo p50/p95: '+r.msHilo.p50+' / '+r.msHilo.p95+
   '\nTriángulos p50/p95: '+Math.round(r.triangulos.p50/1e3)+' mil / '+Math.round(r.triangulos.p95/1e3)+' mil'+
   '\nSin detalle: '+r.huecos.tiempo+' % del tiempo · en pantalla '+r.huecos.enPantalla+' %\nLienzo '+r.pantalla
 }
 return {
  get fin(){return acabado},
  cancelar(){terminar();c.piloto=null;window.resultadoVuelo=null;tablero.textContent=''},
  // Se llama al terminar de dibujar. El intervalo entre cuadros incluye la GPU.
  cuadro(ahora,trabajo){
   const tri=info.render.triangles,lla=info.render.calls
   info.reset()
   if(acabado)return
   if(document.hidden){previo=0;oculto++;return}
   arranque||=ahora
   const d=previo?ahora-previo:0;previo=ahora
   // Los dos primeros segundos son la llegada de los sectores en la salida.
   if(!d||ahora-arranque<2000)return
   inicio||=ahora
   tiempo+=d;cuadros.push(d);trabajos.push(trabajo);triangulos.push(tri);llamadas.push(lla)
   const km=2*floor(q.s/2000);let l=porTramo.get(km);if(!l)porTramo.set(km,l=[]);l.push(d)
   if(ahora>=siguiente){siguiente=ahora+100;revisar()}
   if(estado[0])conHueco+=d
   if(estado[1])visible+=d
   if(estado[2])debajo+=d
   area+=d*(estado[0]||0)
   if(q.fin){terminar();const r=resultado();window.resultadoVuelo=r;mostrar(r)}
  },
  get parcial(){return tiempo?resultado():null},
  get progreso(){return (q.s-q.desde)/(q.final-q.desde)}
 }
}
