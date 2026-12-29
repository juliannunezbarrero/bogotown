// Cabina de los buses urbanos (zonales y dual de la Séptima) vista desde el puesto: timón, manos, pantallas,
// validador y salón. Hermana de cabinaTM.js. Los buses del SITP traen ruta y destino en `q.bus`, pero no un
// recorrido: la próxima parada es el paradero que sigue sobre la vía por la que va el jugador.
import {cuerpo} from './cabinaBus.js'
import {modeloPersona} from './modelosPersonas.js'
import {mergeGeometries} from './BufferGeometryUtils.js'
const {max,min,round,floor,abs,hypot,sin,cos,PI}=Math
// Las manos vienen del bus intermunicipal: todo se mide desde sus ojos y luego se centra en la cámara.
const O=[-.62,2.37,-4.62],TIMON={x:0,y:-.285,z:-.28,r:.232,c:.80}
// Fondo del salón y puertas de atrás, en metros detrás del conductor. Salen de `bus.puertas` y `caja` en autos/indice.json.
const FICHAS={
 buseta:{largo:6.9,derecha:[5.5],izquierda:[]},
 padron:{largo:11.4,derecha:[5.2,9.5],izquierda:[]},
 padrongnv:{largo:11.4,derecha:[5.8,10.3],izquierda:[]},
 dual:{largo:11.4,derecha:[5.2,9.5],izquierda:[3.6,5.0]}
}

// ---- Próxima parada ------------------------------------------------------------------------------------------------
// Refugios de la Carrera 15 en el núcleo hecho a mano (barrio.js): no están en las celdas.
const NUCLEO=[[102.28,-86.6],[102.28,-190.6]]
const PASADA=10,conNombre=/^(Avenida|Autopista|Calle|Carrera|Diagonal|Transversal) /
const corto=n=>n.replace(/^Avenida (?=Calle|Carrera)/,'')
// Tramo más cercano a (x,z) entre los que acepta `vale(nombre,u,v)`: [distancia, nombre, u, v, x, z del pie].
function tramoCercano(datos,x,z,vale){
 let mejor=null,lejos=Infinity
 for(const d of datos)for(const via of d[0]){
  if(!conNombre.test(via[2]))continue
  const l=via[3]
  for(let i=1;i<l.length;i++){
   const [a,b]=l[i-1],dx=l[i][0]-a,dz=l[i][1]-b,L=hypot(dx,dz)
   if(L<.05)continue
   const t=max(0,min(1,((x-a)*dx+(z-b)*dz)/(L*L))),X=a+dx*t,Z=b+dz*t,e=hypot(x-X,z-Z)
   if(e<lejos&&vale(via[2],dx/L,dz/L)){lejos=e;mejor=[e,corto(via[2]),dx/L,dz/L,X,Z]}
  }
 }
 return mejor
}
// Vía de cada paradero. Se calcula una vez por celda.
const porCelda=new WeakMap()
const ubicar=(datos,x,z)=>{const s=tramoCercano(datos,x,z,()=>true);return s&&s[0]<25?{x,z,via:s[1],u:s[2],v:s[3],dx:x-s[4],dz:z-s[5]}:null}
function paraderosDe(d){
 let l=porCelda.get(d)
 if(!l)porCelda.set(d,l=(d[5]??[]).filter(n=>n[0]===2).map(n=>ubicar([d],n[1],n[2])).filter(Boolean))
 return l
}
// Paradero que sigue desde (x,z) con rumbo `a`: {via, cruce, falta} o null. `puerta`: metros de la puerta delante del
// centro del bus. Solo cuentan los del costado derecho, que es por donde se sube.
export function proximoParadero(datos,x,z,a,puerta=0){
 if(!datos?.length)return null
 const u=sin(a),v=-cos(a),voy=tramoCercano(datos,x,z,(n,s,t)=>abs(s*u+t*v)>.8)
 if(!voy||voy[0]>16)return null
 let mejor=null,falta=Infinity
 const mirar=q=>{
  if(q?.via!==voy[1])return
  const f=(q.x-x)*u+(q.z-z)*v-puerta
  if(f<-PASADA||f>=falta)return
  const k=q.u*u+q.v*v<0?-1:1
  if(q.dz*q.u*k-q.dx*q.v*k<=0)return
  falta=f;mejor=q
 }
 for(const d of datos)paraderosDe(d).forEach(mirar)
 if(abs(x-95)<30&&z>-420&&z<200)for(const [X,Z] of NUCLEO)mirar(ubicar(datos,X,Z))
 if(!mejor)return null
 // Se nombra por la calle que cruza más cerca, como en la placa de la esquina.
 const c=tramoCercano(datos,mejor.x,mejor.z,(n,s,t)=>corto(n)!==mejor.via&&abs(s*mejor.u+t*mejor.v)<.6)
 return {via:mejor.via,cruce:c&&c[0]<140?c[1]:null,falta:max(0,falta)}
}
// Lo que dicen las pantallas. Sin un paradero adelante se anuncia el destino, que siempre es cierto.
export function rutaSITP(q,p,datos){
 const {ruta,destino,puerta}=q.bus,codigo=ruta||'SITP',s=proximoParadero(datos,p.x,p.z,p.a,puerta)
 if(!s)return {codigo,destino,titulo:'Destino',parada:destino||'En servicio',pie:''}
 const llego=s.falta<PASADA&&abs(p.v||0)<1.5
 return {codigo,destino,titulo:llego?'Paradero':'Próxima parada',parada:s.cruce??s.via,
  pie:(s.cruce?s.via:'')+(llego?'':(s.cruce?' · ':'')+'a '+max(1,round(s.falta/50))*50+' m')}
}

// ---- Cabina --------------------------------------------------------------------------------------------------------
export function cabinaSITP({T,scene,mats,persona,compilar=async()=>{}}){
 let viva=null,bus=null
 function pantalla(w,h){
  const c=document.createElement('canvas');c.width=w;c.height=h
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
  return {g:c.getContext('2d'),t,m:new T.MeshBasicMaterial({map:t})}
 }
 function letrero(g,texto,x,y,f,color,ancho=g.canvas.width-28){g.fillStyle=color;g.font=f;g.textAlign='center';g.textBaseline='middle';g.fillText(texto,x,y,ancho)}
 function armar(q){
  const dual=q.bus.servicio==='dual',{largo,derecha,izquierda}=FICHAS[q.real]??FICHAS.padron
  const raiz=new T.Group(),dentro=new T.Group();raiz.add(dentro);dentro.position.set(-O[0],-O[1],-O[2])
  const mat=c=>new T.MeshPhongMaterial({color:c,shininess:15,specular:0x111111})
  const negro=mat(0x15171a),tablero=mat(0x33373c),gris=mat(0x8b9096),claro=mat(0xc4c8ca),piso=mat(0x4b5055),amarillo=mat(0xd9ae1e)
  const marca=mat(dual?0x8f1a22:0x00506f),silla=mat(dual?0x9c2b30:0x2a5a96)
  // Las piezas fijas se funden en una malla por material: la cabina entera son unas quince llamadas de dibujo.
  const lotes=new Map(),m4=new T.Matrix4(),giro3=new T.Quaternion(),e=new T.Euler(),lugar=new T.Vector3(),uno=new T.Vector3(1,1,1)
  const pon=(m,g,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{g.applyMatrix4(m4.compose(lugar.set(O[0]+x,O[1]+y,O[2]+z),giro3.setFromEuler(e.set(rx,ry,rz)),uno));if(!lotes.has(m))lotes.set(m,[]);lotes.get(m).push(g)}
  const caja=(m,x,y,z,w,h,d,rx,ry,rz)=>pon(m,new T.BoxGeometry(w,h,d),x,y,z,rx,ry,rz)
  const tubo=(m,a,b,r,lados=8)=>pon(m,new T.TubeGeometry(new T.LineCurve3(new T.Vector3(...a),new T.Vector3(...b)),1,r,lados))
  const plano=(m,x,y,z,w,h,rx=0,ry=0)=>{const o=new T.Mesh(new T.PlaneGeometry(w,h),m);o.position.set(O[0]+x,O[1]+y,O[2]+z);o.rotation.set(rx,ry,0);dentro.add(o)}
  // Tablero, parales, marco del parabrisas, limpiaparabrisas y frente bajo.
  caja(tablero,.32,-.56,-.80,2.45,.26,.42);caja(marca,.32,-.45,-1.02,2.45,.05,.05)
  for(const x of [-.90,1.54])tubo(negro,[x,-.45,-1.05],[x,.62,-.80],.045)
  caja(tablero,.32,.66,-.78,2.50,.10,.30);caja(tablero,.32,-.93,-1.03,2.45,.74,.05)
  for(const x of [-.30,.75])tubo(negro,[x,-.43,-1.05],[x+.52,-.34,-1.045],.008,6)
  for(const x of [-.92,1.56])caja(tablero,x,-.92,-.40,.05,.74,1.30)
  // Parasol y espejo para ver el salón.
  caja(negro,-.12,.47,-.76,.86,.17,.015,.18);caja(negro,.62,.42,-.74,.34,.13,.03,.22);caja(claro,.62,.42,-.722,.31,.10,.006,.22)
  // Pedales, donde quedan los pies del personaje.
  for(const [x,h,w] of [[.04,.11,.11],[.22,.18,.08]]){caja(gris,x,-1.12,-.31,w,h,.022,-.62);caja(negro,x,-1.19,-.37,.022,.022,.18,.55)}
  // Ventana del conductor y mampara a su espalda.
  tubo(negro,[-.92,-.40,-.95],[-.92,-.40,.30],.04);tubo(negro,[-.92,-.40,-.52],[-.92,.62,-.52],.018)
  caja(tablero,-.22,-.80,.62,1.36,.96,.04);tubo(amarillo,[.47,-1.29,.62],[.47,.70,.62],.02);tubo(amarillo,[-.90,.10,.62],[.47,.10,.62],.016)
  // Puerta delantera, siempre a la derecha, con su escalón y pasamanos.
  for(const z of [-.75,-.30,.15])tubo(negro,[1.55,-1.30,z],[1.55,.60,z],.025)
  caja(amarillo,1.18,-1.255,-.30,.03,.012,.90);tubo(amarillo,[1.40,-1.10,.22],[1.40,-.10,.22],.018)
  // Pantallas: ruta a la derecha, estado junto al timón y letrero arriba.
  const ruta=pantalla(512,320),estado=pantalla(512,256),arriba=pantalla(1024,128)
  // Se vuelven a pintar: en celular no se les vacía el lienzo al subirlas (soltar.js).
  for(const s of [ruta,estado,arriba])s.t.userData.repinta=true
  caja(negro,.62,-.29,-.68,.40,.265,.04,-.20,-.32);plano(ruta.m,.613,-.289,-.655,.37,.231,-.20,-.32)
  caja(negro,0,-.35,-.66,.30,.16,.03,-.30);plano(estado.m,0,-.345,-.643,.27,.135,-.30)
  caja(negro,.32,.55,-.70,1.00,.14,.04);plano(arriba.m,.32,.55,-.678,.96,.12)
  // Botonera en una sola lámina.
  const botones=[['PUERTA 1','#2f7d43'],[derecha.length>1?'PUERTAS 2-3':'PUERTA 2','#2f7d43'],[dual?'P. IZQUIERDA':'RAMPA','#1d5fae'],['LUCES','#8a7a1d'],['PARQUEO','#8a5a1d'],['EMERGENCIA','#a3221b']]
  const b=pantalla(384,256);b.g.fillStyle='#24272b';b.g.fillRect(0,0,384,256)
  botones.forEach(([n,c],i)=>{const x=(i%3)*128,y=floor(i/3)*128;b.g.fillStyle=c;b.g.fillRect(x+8,y+10,112,108);letrero(b.g,n,x+64,y+64,'700 20px Arial','#fff',102)})
  caja(tablero,-.615,-.38,-.63,.30,.20,.03,-.35,.35);plano(b.m,-.609,-.372,-.612,.27,.17,-.35,.35)
  // Validador junto a la puerta y, en los zonales, el torniquete que sigue.
  tubo(amarillo,[1.02,-1.30,-.62],[1.02,-.45,-.62],.022);caja(marca,1.02,-.36,-.62,.16,.22,.08,0,-.35)
  const w=pantalla(256,256);w.g.fillStyle='#0d1b2a';w.g.fillRect(0,0,256,256);letrero(w.g,'Acerque su',128,85,'700 38px Arial','#fff');letrero(w.g,'tarjeta',128,135,'700 38px Arial','#fff');w.g.fillStyle='#59d06d';w.g.fillRect(48,186,160,14)
  plano(w.m,1.005,-.34,-.577,.12,.12,0,-.35)
  if(!dual){
   caja(gris,.66,-.86,.95,.16,.86,.34);caja(marca,.66,-.42,.95,.18,.03,.36)
   for(const f of [PI/2,PI/2+2.0944,PI/2-2.0944])tubo(claro,[.74,-.62,.95],[1.18,-.62+.26*cos(f),.95+.26*sin(f)],.017)
   tubo(amarillo,[1.26,-1.29,.95],[1.26,-.35,.95],.02);tubo(amarillo,[1.26,-.35,.95],[1.53,-.35,.95],.02)
  }
  // Salón: piso, costados con sus puertas, ventanas, techo, sillas y fondo.
  const Z0=.25,centro=(Z0+largo)/2,fondo=largo-Z0,VANO=.62
  caja(piso,.32,-1.29,(largo-1.5)/2,2.50,.05,largo+1.5);caja(claro,.32,.71,(largo-1)/2,2.52,.05,largo+1)
  for(const [x,puertas] of [[-.92,izquierda],[1.56,derecha]]){
   let z=Z0
   for(const d of [...puertas,Infinity]){
    const hasta=min(d-VANO,largo)
    if(hasta>z+.05)caja(marca,x,-.92,(z+hasta)/2,.05,.74,hasta-z)
    z=d+VANO
   }
   caja(gris,x,.60,centro,.06,.20,fondo)
   for(let k=Z0+.6;k<largo;k+=1.22)if(!puertas.some(d=>abs(d-k)<VANO+.05))caja(negro,x,.02,k,.06,1.16,.08)
   for(const d of puertas){for(const k of [-VANO,0,VANO])tubo(negro,[x,-1.27,d+k],[x,.52,d+k],.028);caja(amarillo,x-.22*Math.sign(x),-1.262,d,.03,.008,1.2)}
  }
  for(let z=1.9;z<largo-.4;z+=.86)for(const x of [-.66,-.22,.86,1.30]){
   if((x<0?izquierda:derecha).some(d=>abs(d-z)<1.0))continue
   caja(silla,x,-.86,z,.41,.08,.40);caja(silla,x,-.52,z+.22,.41,.62,.06,.08);caja(negro,x,-1.09,z+.04,.05,.38,.05);tubo(amarillo,[x-.15,-.19,z+.25],[x+.15,-.19,z+.25],.012,6)
  }
  for(const x of [.04,.60]){tubo(amarillo,[x,.52,1.2],[x,.52,largo-.3],.017);for(let z=1.6;z<largo-.5;z+=.62){caja(negro,x,.44,z,.022,.15,.012);caja(negro,x,.35,z,.10,.022,.022)}}
  for(let z=2.3;z<largo-.6;z+=1.72)tubo(amarillo,[z%3<1.5?.04:.60,-1.27,z],[z%3<1.5?.04:.60,.69,z],.018)
  caja(marca,.32,-.92,largo,2.50,.74,.06);caja(gris,.32,.55,largo,2.50,.30,.06)
  // Silla del conductor.
  caja(silla,0,-.56,.44,.46,.70,.13,.10);caja(silla,0,-.99,.15,.46,.12,.44)
  for(const [m,l] of lotes){const g=mergeGeometries(l);for(const o of l)o.dispose();dentro.add(new T.Mesh(g,m))}
  // Timón.
  const base=new T.Group(),timon=new T.Group();base.position.set(O[0]+TIMON.x,O[1]+TIMON.y,O[2]+TIMON.z);base.rotation.x=-TIMON.c;dentro.add(base);base.add(timon)
  timon.add(new T.Mesh(new T.TorusGeometry(TIMON.r,.018,14,64),negro))
  for(const f of [0,PI,-PI/2]){const r=new T.Mesh(new T.BoxGeometry(TIMON.r,.036,.014),tablero);r.position.set(cos(f)*TIMON.r/2,sin(f)*TIMON.r/2,-.008);r.rotation.z=f;timon.add(r)}
  const tapa=new T.Mesh(new T.CylinderGeometry(.065,.072,.03,32),tablero);tapa.rotation.x=PI/2;timon.add(tapa)
  // Se repintan solo cuando cambia lo que dicen.
  let previo=''
  function anunciar({codigo,destino,titulo,parada,pie}){
   const clave=[codigo,destino,titulo,parada,pie].join('|')
   if(clave===previo)return
   previo=clave
   const g=ruta.g;g.fillStyle='#0d1b2a';g.fillRect(0,0,512,320);g.fillStyle=dual?'#b3202a':'#00658e';g.fillRect(0,0,512,96)
   letrero(g,codigo+'  '+destino,256,50,'700 46px Arial','#fff')
   letrero(g,titulo,256,136,'30px Arial','#9adfff');letrero(g,parada,256,200,'700 62px Arial','#fff');letrero(g,pie,256,272,'34px Arial','#59d06d')
   const l=arriba.g;l.fillStyle='#08090a';l.fillRect(0,0,1024,128)
   letrero(l,codigo+'  '+destino.toUpperCase(),512,68,'700 76px monospace','#ffb000')
   ruta.t.needsUpdate=arriba.t.needsUpdate=true
  }
  return {raiz,dentro,timon,estado,anunciar,cuerpo:null,kmh:-1,x:Infinity,z:0,a:0,quieto:null,cuando:0}
 }
 function soltar(){
  if(!viva)return
  scene.remove(viva.raiz);viva.raiz.traverse(m=>{if(m.isMesh){m.geometry.dispose();if(!m.isSkinnedMesh)m.material.map?.dispose();m.material.dispose()}})
  viva=null;bus=null
 }
 function crear(q){
  viva=armar(q);bus=q;scene.add(viva.raiz)
  const propia=viva,marcar=g=>g.traverse(m=>{if(m.isMesh)mats.marcarActor?.(m.material)})
  marcar(propia.raiz)
  modeloPersona(persona()).then(async m=>{if(viva!==propia)return;const c=cuerpo(T,m);c.posar(0);marcar(c.g);await compilar(c.g).catch(()=>{});if(viva===propia){propia.cuerpo=c;propia.dentro.add(c.g)}}).catch(e=>console.warn('Manos del bus',e))
 }
 return {
  // q: el bus mientras se mira desde el puesto; null fuera de esa vista. datos(): celdas cercanas de la ciudad.
  actualizar(q,p,camara,datos){
   if(!q?.bus||q.tm||q.bus.ojo){soltar();return}
   if(q!==bus)soltar()
   if(!viva)crear(q)
   const {raiz,timon,estado}=viva,quieto=abs(p.v||0)<1.5
   raiz.position.copy(camara.position);raiz.rotation.y=-p.a
   const giro=1.35*max(-1,min(1,p.steer||0));timon.rotation.z=-giro;viva.cuerpo?.posar(-giro)
   // El paradero se busca cada 4 m, al girar o al frenar: no hace falta en cada cuadro.
   const ahora=performance.now()
   if(hypot(p.x-viva.x,p.z-viva.z)>4||abs(p.a-viva.a)>.2||quieto!==viva.quieto||ahora-viva.cuando>1000){
    Object.assign(viva,{x:p.x,z:p.z,a:p.a,quieto,cuando:ahora});viva.anunciar(rutaSITP(q,p,datos?.()))
   }
   const kmh=round(abs(p.v||0)*3.6)
   if(kmh!==viva.kmh){
    viva.kmh=kmh;const g=estado.g;g.fillStyle='#0d0f11';g.fillRect(0,0,512,256)
    letrero(g,String(kmh),256,110,'700 130px Arial','#fff');letrero(g,'km/h',256,215,'34px Arial','#63d2ff')
    estado.t.needsUpdate=true
   }
  },
  soltar
 }
}
