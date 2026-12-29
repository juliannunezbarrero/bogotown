// Cabina de carro en primera persona. El ancho, el techo, el capó, las filas y la parte de atrás salen de la ficha del modelo
// (autos/indice.json) y el color, de su pintura: un carro nuevo no necesita nada aquí. El tablero depende del tipo de carro.
import {cuerpo} from './cabinaBus.js'
import {modeloPersona} from './modelosPersonas.js'
import {datosAuto} from './autosReales.js'
import {mergeGeometries} from './BufferGeometryUtils.js'
const {max,min,abs,floor,sin,cos,PI}=Math
// Las manos están hechas para el puesto del bus: todo se arma en esas coordenadas y se corre hasta el carro.
const OJO_BUS=[-.62,2.37,-4.62],TIMON={x:-.62,y:2.085,z:-4.90,r:.232,tubo:.0145,c:.80}
// Por tipo: techo sobre los ojos, capó bajo los ojos, puesto del conductor entre los ejes (z), filas de atrás, forma del tablero.
const TIPOS={
 micro:{techo:.33,capo:-.55,z:0,filas:1,tablero:'sencillo'},
 hatch:{techo:.32,capo:-.54,z:0,filas:1,tablero:'curvo'},
 sedan:{techo:.30,capo:-.54,z:0,filas:1,tablero:'curvo'},
 crossover:{techo:.35,capo:-.48,z:0,filas:1,tablero:'pantalla'},
 suv:{techo:.38,capo:-.45,z:0,filas:1,tablero:'robusto'},
 pickup:{techo:.36,capo:-.43,z:-.12,filas:1,tablero:'recto'},
 van:{techo:.46,capo:-.60,z:-.45,filas:2,tablero:'furgon'},
 camion:{techo:.44,capo:null,z:-1.1,filas:0,tablero:'furgon'},
 deportivo:{techo:.26,capo:-.50,z:.15,filas:0,tablero:'deportivo'}
}
const TELAS=[0x2a2d33,0x3a342e,0x4a4640,0x25282c,0x33383f,0x54483a,0x5c5a55]
// Acentos discretos para que dos modelos del mismo tipo no salgan iguales.
const ACENTOS=[0xb8bcc0,0x8b9096,0x6e5a44,0x2f3338,0x9a8f7c]
// Los de carga no llevan bancas; el camión tiene la cabina adelante de todo.
const CARGA=new Set(['kangoo','ducato','n300']),CAMION=new Set(['nhr'])
export function medidasDe(q){
 const f=datosAuto(q.real),tipo=q.sport?'deportivo':CAMION.has(q.real)?'camion':TIPOS[f?.estilo]?f.estilo:q.suv?'suv':'sedan',t=TIPOS[tipo]
 const [[,,z0],[,alto,z1]]=f?.caja??[[0,0,-2.15],[0,1.5,2.15]],medio=max(.62,min(.92,(f?f.ejes[0]:.76)+.06))
 // El piso queda 1,28 m bajo los ojos: más bajos que esto, la calle se metería por el tapete.
 const ojo=[-medio*.44,max(1.34,min(1.9,alto-.24)),max(t.z,z0+1.12)]
 let n=0;for(const c of String(q.real??tipo))n=(n*31+c.charCodeAt(0))>>>0
 return {tipo,...t,medio,ojo,frente:z0-ojo[2],fondo:min(tipo==='camion'?.85:tipo==='pickup'?1.35:9,z1-ojo[2]),cola:z1-ojo[2],
  filas:CARGA.has(q.real)?0:t.filas,tela:TELAS[n%7],acento:ACENTOS[floor(n/7)%5],rejillas:n%3,tope:tipo==='deportivo'?260:tipo==='micro'||tipo==='camion'?160:tipo==='van'?180:220}
}
export function cabinaCarro({T,scene,mats,persona,compilar=async()=>{}}){
 let viva=null,auto=null
 // La pintura de dos tonos viene empacada (autosReales.js).
 const colorDe=q=>{const c=q.pintura?.color;if(!c)return 0x7d8894;if(c.r<2)return c.getHex();const k=v=>((floor(v/2)-1)/31)**2;return new T.Color(k(c.r),k(c.g),k(c.b)).getHex()}
 function armar(q){
  const M=medidasDe(q),raiz=new T.Group(),dentro=new T.Group();raiz.add(dentro)
  dentro.position.set(M.ojo[0]-OJO_BUS[0],M.ojo[1]-OJO_BUS[1],M.ojo[2]-OJO_BUS[2])
  const mat=(c,brillo=15)=>new T.MeshPhongMaterial({color:c,shininess:brillo,specular:0x111111})
  const negro=mat(0x15171a),tablero=mat(M.tipo==='deportivo'?0x1d1f22:0x33373c),gris=mat(0x6b7077),acento=mat(M.acento,40),pintura=mat(colorDe(q),60),tapete=mat(0x1f2124),tela=mat(M.tela),forro=mat(0x8d8b85),espejo=mat(0xcfe0ea),pantalla=mat(0x1d5f86)
  // Todo se mide desde los ojos: x derecha, y arriba, −z al frente. Las piezas se funden por material.
  const lotes=new Map(),m4=new T.Matrix4(),qt=new T.Quaternion(),e=new T.Euler(),v=new T.Vector3(),uno=new T.Vector3(1,1,1)
  const pon=(m,g,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{g.applyMatrix4(m4.compose(v.set(OJO_BUS[0]+x,OJO_BUS[1]+y,OJO_BUS[2]+z),qt.setFromEuler(e.set(rx,ry,rz)),uno));if(!lotes.has(m))lotes.set(m,[]);lotes.get(m).push(g)}
  const caja=(m,x,y,z,w,h,d,rx,ry,rz)=>pon(m,new T.BoxGeometry(w,h,d),x,y,z,rx,ry,rz)
  const tubo=(m,p,r)=>pon(m,new T.TubeGeometry(new T.CatmullRomCurve3(p.map(a=>new T.Vector3(...a))),max(1,(p.length-1)*7),r,8))
  const disco=(m,x,y,z,r,h=.01)=>pon(m,new T.CylinderGeometry(r,r,h,24),x,y,z,PI/2)
  const c=-M.ojo[0],I=c-M.medio,D=c+M.medio,A=2*M.medio,H=M.techo,F=M.fondo,med=c+.02
  // Capó con el color del carro, hasta donde llega el modelo.
  if(M.capo!==null){
   const l=max(.25,-M.frente-.92),z=-.92-l/2,y=M.capo-.03*l
   caja(pintura,c,y,z,A*.94,.06,l,-.06)
   if(M.tipo==='pickup'||M.tipo==='suv')for(const s of [-1,1])caja(pintura,c+s*M.medio*.55,y+.035,z,.16,.04,l*.94,-.06)
   else if(M.tipo==='deportivo'){caja(pintura,c,y+.035,z,.34,.05,l*.9,-.06);for(const s of [-1,1])caja(negro,c+s*.30,y+.035,z+.1,.10,.012,.30,-.06)}
   else for(const s of [-1,1])tubo(pintura,[[c+s*M.medio*.62,y+.045,-.95],[c+s*M.medio*.45,y+.01-.03*l,-.92-l]],.02)
  }
  // Tablero según el tipo.
  const relojes=(ancho,alto)=>tubo(negro,[[-ancho,-.37,-.58],[-ancho*.7,-.37+alto*.8,-.60],[0,-.37+alto,-.61],[ancho*.7,-.37+alto*.8,-.60],[ancho,-.37,-.58]],.018)
  const cuerpoTablero=(y,h,d,z=-.72)=>caja(tablero,c,y,z,A-.10,h,d)
  let rejillaY=-.44
  if(M.tablero==='sencillo'){
   cuerpoTablero(-.47,.15,.30);tubo(negro,[[I+.08,-.385,-.60],[D-.08,-.385,-.60]],.018);relojes(.17,.11)
   caja(pintura,D-.30,-.445,-.566,.40,.05,.006);caja(negro,med,-.455,-.565,.19,.10,.02);for(const s of [-1,0,1])disco(gris,med+s*.055,-.53,-.555,.018,.02)
  }else if(M.tablero==='curvo'){
   cuerpoTablero(-.46,.17,.30);tubo(negro,[[I+.06,-.39,-.58],[0,-.37,-.59],[med,-.35,-.62],[D-.25,-.37,-.60],[D-.06,-.39,-.58]],.024);relojes(.21,.13)
   caja(acento,c+.15,-.445,-.566,A-.55,.012,.006);caja(negro,med,-.37,-.57,.24,.13,.03,-.18);caja(pantalla,med,-.37,-.552,.21,.10,.004,-.18)
  }else if(M.tablero==='pantalla'){
   cuerpoTablero(-.46,.15,.32);tubo(tablero,[[I+.06,-.37,-.60],[D-.06,-.37,-.60]],.03);relojes(.20,.12)
   caja(negro,med,-.29,-.60,.30,.17,.018,-.10);caja(pantalla,med,-.29,-.589,.275,.145,.004,-.10);caja(acento,c,-.40,-.566,A-.14,.010,.006)
  }else if(M.tablero==='robusto'){
   cuerpoTablero(-.45,.20,.34);tubo(tablero,[[I+.06,-.35,-.60],[D-.06,-.35,-.60]],.038);relojes(.22,.12)
   caja(gris,med,-.44,-.555,.30,.22,.02);caja(negro,med,-.385,-.54,.25,.12,.01);caja(pantalla,med,-.385,-.533,.22,.095,.004);for(const s of [-1,1])disco(acento,med+s*.09,-.50,-.54,.026,.02)
   tubo(gris,[[D-.42,-.38,-.55],[D-.40,-.38,-.51],[D-.18,-.38,-.51],[D-.16,-.38,-.55]],.014)
  }else if(M.tablero==='recto'){
   cuerpoTablero(-.44,.22,.30);caja(negro,c,-.33,-.68,A-.12,.02,.24);caja(negro,0,-.31,-.60,.42,.12,.04,-.12)
   caja(gris,med,-.43,-.565,.28,.24,.02);caja(pantalla,med,-.37,-.552,.20,.085,.004);for(const s of [-1,0,1])disco(negro,med+s*.075,-.49,-.548,.024,.02)
   caja(acento,D-.32,-.42,-.566,.34,.10,.008);tubo(negro,[[D-.13,-.02,-.62],[D-.13,.18,-.50]],.014)
  }else if(M.tablero==='furgon'){
   cuerpoTablero(-.48,.18,.46,-.80);caja(tablero,c,-.385,-.92,A-.10,.02,.34);relojes(.20,.10)
   caja(gris,med,-.52,-.555,.26,.30,.04);caja(negro,med,-.43,-.53,.20,.07,.006);for(const s of [-1,0,1])disco(negro,med+s*.065,-.55,-.53,.02,.02)
   caja(negro,D-.32,-.40,-.62,.42,.03,.16);tubo(negro,[[med-.02,-.60,-.50],[med-.05,-.44,-.44]],.012);pon(negro,new T.SphereGeometry(.03,16,10),med-.05,-.43,-.435)
  }else{
   cuerpoTablero(-.47,.15,.30);tubo(tablero,[[I+.06,-.40,-.58],[0,-.36,-.60],[med,-.38,-.62],[D-.06,-.42,-.58]],.028);relojes(.19,.12)
   caja(negro,med,-.44,-.565,.26,.13,.02,-.15);caja(pantalla,med,-.44,-.553,.22,.075,.004,-.15);caja(pintura,c+.12,-.485,-.566,A-.55,.014,.008);for(const s of [-1,0,1])disco(gris,med+s*.07,-.535,-.55,.016,.02)
   rejillaY=-.45
  }
  const xs=M.tablero==='furgon'?[I+.14,D-.14]:[I+.14,med-.20,med+.20,D-.16]
  for(const x of xs){
   if(M.rejillas===1||M.tipo==='deportivo'||M.tipo==='micro'){disco(acento,x,rejillaY,-.563,.042,.008);disco(negro,x,rejillaY,-.558,.034,.008)}
   else{const w=M.rejillas?.11:.13,h=M.rejillas?.09:.06;caja(acento,x,rejillaY,-.566,w,h,.008);for(let i=-1;i<2;i++)caja(negro,x,rejillaY+i*h*.26,-.560,w-.015,.007,.006)}
  }
  // Consola y palanca. En los furgones la palanca va en el tablero.
  if(M.tablero!=='furgon'){
   const w=M.tipo==='suv'||M.tipo==='crossover'?.27:M.tipo==='micro'?.15:.21
   caja(tablero,med,-.68,-.46,w,.14,.56);caja(gris,med,-.605,-.44,w-.07,.01,.40);tubo(acento,[[med,-.60,-.48],[med,-.49,-.45]],.012);pon(negro,new T.SphereGeometry(.033,18,12),med,-.475,-.447)
   if(M.tipo==='suv'||M.tipo==='pickup'||M.tipo==='crossover')caja(tela,med,-.58,.02,w-.02,.10,.34);else tubo(negro,[[med,-.60,-.20],[med,-.54,.02]],.013)
  }
  // Parales, techo, parasoles y retrovisor. En los altos el parabrisas es más parado.
  const pz=M.tablero==='furgon'||M.tipo==='pickup'?-.55:-.40,pie=M.tablero==='furgon'?-1.0:-.90
  for(const x of [I,D])tubo(tablero,[[x+.02*Math.sign(c-x),-.38,pie],[x+.10*Math.sign(c-x),H-.03,pz]],.038)
  caja(forro,c,H,pz+.04,A-.14,.05,.14);caja(forro,c,H+.03,(F+pz)/2,A-.08,.04,F-pz)
  for(const x of [0,2*c])caja(forro,x,H-.045,pz+.10,.40,.012,.13,.25)
  if(M.tipo!=='camion'){caja(negro,c,H-.13,pz-.12,.24,.07,.03,0,-.25);tubo(negro,[[c,H-.02,pz-.02],[c,H-.10,pz-.12]],.008);caja(espejo,c-.004,H-.13,pz-.103,.215,.052,.004,0,-.25)}
  // Puertas con manija y descansabrazos; espejos de afuera, altos en los de carga.
  const alto=M.tipo==='van'||M.tipo==='camion'||M.tipo==='pickup'
  for(const [x,s] of [[I,1],[D,-1]]){
   caja(tablero,x,-.83,(F-.93)/2,.05,.92,F+.93);tubo(gris,[[x,-.37,-.86],[x,-.37,F-.05]],.024)
   caja(tela,x+s*.03,-.60,-.10,.03,.22,.70);caja(tablero,x+s*.06,-.52,-.10,.07,.04,.42);caja(acento,x+s*.045,-.45,-.42,.02,.025,.11)
   const h=alto?.17:.11,w=alto?.12:.17;caja(pintura,x-s*.17,alto?-.17:-.25,-.82,w,h,.08,0,s*.35);caja(espejo,x-s*.17,alto?-.17:-.25,-.775,w-.03,h-.025,.006,0,s*.35)
   for(let z=.42;z<F-.1;z+=.86)caja(tablero,x,.0,z,.06,2*H+.1<.8?.76:H+.40,.08)
   tubo(forro,[[x,H,pz],[x,H+.01,F]],.03)
  }
  // Piso, pared del motor y pedales.
  caja(tapete,c,-1.28,(F-.95)/2,A,.04,F+.95);caja(tablero,c,-.89,-.93,A,.82,.04)
  for(const [x,h,w] of [[-.14,.10,.10],[.07,.10,.10],[.22,.17,.07]]){caja(gris,x,-1.12,-.31,w,h,.022,-.62);caja(negro,x,-1.19,-.37,.022,.022,.18,.55)}
  // Sillas y bancas, las que quepan.
  const silla=x=>{const k=M.tipo==='deportivo'?.10:0;caja(tela,x,-.56,.45,.44,.66,.13,.10);if(k)for(const s of [-1,1])caja(pintura,x+s*.2,-.55,.40,.05,.52,.16,.10);caja(tela,x,-.11,.52,.24,.17,.09);caja(tela,x,-.97,.16,.46,.14,.46)}
  silla(0);silla(2*c)
  let ult=.3;for(let i=0;i<M.filas&&ult+.82<F-.12;i++){ult+=.82;caja(tela,c,-.93,ult-.18,A-.16,.18,.44);caja(tela,c,-.60,ult+.06,A-.16,.62,.13,.12);for(const s of [-1,1])caja(tela,c+s*M.medio*.5,-.20,ult+.11,.24,.15,.09)}
  // Fondo: vidrio trasero abierto y, según el tipo, baúl, platón o pared de carga.
  if(M.tipo==='camion'||M.filas===0&&M.tipo==='van')caja(tablero,c,-.40,min(F,.95),A,1.7,.05)
  else{
   caja(tablero,c,-.80,F-.03,A,.90,.05)
   const baul=M.cola-F
   if(M.tipo==='pickup'){const l=max(.6,M.cola-F);caja(pintura,c,-.98,F+l/2,A,.05,l);for(const x of [I,D])caja(pintura,x,-.68,F+l/2,.07,.60,l);caja(pintura,c,-.68,F+l,A,.60,.07);tubo(negro,[[I+.05,-.35,F+.12],[I+.12,H-.02,F+.12],[D-.12,H-.02,F+.12],[D-.05,-.35,F+.12]],.03)}
   else{caja(negro,c,-.38,F-.16,A-.08,.03,.30);if(M.tipo==='sedan'||M.tipo==='deportivo')caja(pintura,c,-.40,F+.02,A*.94,.05,.24);if(baul<.05)caja(forro,c,H-.03,F-.04,A-.1,.10,.07)}
  }
  for(const [m,l] of lotes){const g=mergeGeometries(l);for(const o of l)o.dispose();dentro.add(new T.Mesh(g,m))}
  // Velocímetro: esfera pintada y aguja, con la escala del tipo de carro.
  const en=(o,x,y,z)=>{o.position.set(OJO_BUS[0]+x,OJO_BUS[1]+y,OJO_BUS[2]+z);dentro.add(o);return o}
  const lienzo=document.createElement('canvas');lienzo.width=lienzo.height=256
  const d=lienzo.getContext('2d'),vivo=M.tipo==='deportivo'?'#ff5a3c':'#f1f3f2';d.fillStyle='#0d0f11';d.beginPath();d.arc(128,128,126,0,7);d.fill()
  d.fillStyle=vivo;d.font='600 21px Arial';d.textAlign='center';d.textBaseline='middle'
  for(let k=0;k<=M.tope;k+=20){const t=(225-k/M.tope*270)*PI/180;d.fillText(String(k),128+cos(t)*98,128-sin(t)*98)}
  d.fillText('km/h',128,188)
  const mapa=new T.CanvasTexture(lienzo);mapa.colorSpace=T.SRGBColorSpace
  en(new T.Mesh(new T.PlaneGeometry(.14,.14),new T.MeshBasicMaterial({map:mapa,transparent:true})),0,-.315,-.538)
  const aguja=new T.Group();en(aguja,0,-.315,-.533)
  const punta=new T.Mesh(new T.BoxGeometry(.004,.055,.002),new T.MeshBasicMaterial({color:0xff6a2a}));punta.position.y=.024;aguja.add(punta)
  // Timón: el aro es el de las manos; los radios y la tapa cambian con el tipo.
  const base=new T.Group(),timon=new T.Group();base.position.set(TIMON.x,TIMON.y,TIMON.z);base.rotation.x=-TIMON.c;base.add(timon);dentro.add(base)
  timon.add(new T.Mesh(new T.TorusGeometry(TIMON.r,TIMON.tubo*1.25,14,72),negro))
  const radios=M.tablero==='sencillo'||M.tipo==='camion'?[0,PI]:M.tipo==='suv'||M.tipo==='pickup'?[.12,PI-.12,-PI/2-.35,-PI/2+.35]:[0,PI,-PI/2]
  for(const f of radios){const r=new T.Mesh(new T.BoxGeometry(TIMON.r,.034,.014),M.tipo==='deportivo'?acento:tablero);r.position.set(cos(f)*TIMON.r/2,sin(f)*TIMON.r/2,-.008);r.rotation.z=f;timon.add(r)}
  const tapa=new T.Mesh(new T.CylinderGeometry(.062,.07,.03,M.tipo==='pickup'||M.tipo==='suv'?6:32),tablero);tapa.rotation.x=PI/2;timon.add(tapa)
  const aro=new T.Mesh(new T.TorusGeometry(.028,.003,8,32),acento);aro.position.z=.018;timon.add(aro)
  return {raiz,dentro,timon,aguja,M,cuerpo:null}
 }
 function soltar(){
  if(!viva)return
  scene.remove(viva.raiz);viva.raiz.traverse(m=>{if(m.isMesh){m.geometry.dispose();if(!m.isSkinnedMesh)m.material.map?.dispose();m.material.dispose()}})
  viva=null;auto=null
 }
 function crear(q){
  viva=armar(q);auto=q;scene.add(viva.raiz)
  const propia=viva,marcar=g=>g.traverse(m=>{if(m.isMesh)mats.marcarActor?.(m.material)})
  marcar(propia.raiz)
  modeloPersona(persona()).then(async m=>{if(viva!==propia)return;const c=cuerpo(T,m);c.posar(0);marcar(c.g);await compilar(c.g).catch(()=>{});if(viva===propia){propia.cuerpo=c;propia.dentro.add(c.g)}}).catch(e=>console.warn('Manos del carro',e))
 }
 const ojo=new T.Vector3()
 return {
  // q: el carro mientras se mira desde el puesto; null fuera de esa vista. Deja la cámara en los ojos del conductor.
  actualizar(q,p,camara){
   if(!q){soltar();return}
   if(q!==auto){soltar();crear(q)}
   const {raiz,timon,aguja,M}=viva
   aguja.rotation.z=(225-min(M.tope,abs(p.v||0)*3.6)/M.tope*270-90)*PI/180
   raiz.position.copy(q.obj.position);raiz.quaternion.copy(q.obj.quaternion)
   camara?.position.copy(ojo.fromArray(M.ojo)).applyQuaternion(q.obj.quaternion).add(q.obj.position)
   const giro=1.35*max(-1,min(1,p.steer||0));timon.rotation.z=-giro;viva.cuerpo?.posar(-giro)
  },
  soltar
 }
}
