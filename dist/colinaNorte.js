// Colina Campestre norte y occidente: conjuntos de la Calle 147 a la 153, a los dos lados de la Avenida Boyacá.
// Las piezas (torre, cerca, portería, juegos) son las de colina.js; aquí van los tipos vistos en estas calles, las cubiertas a dos
// aguas y el dibujo por celda. Ficha por predio en source/colinaNorte/fichas.py.
import {torres,cierres,porterias,asfaltos,adoquines,parques,cupos,arboles} from './colinaNorteDatos.js'
import {tipos,torre,cerca,porteria,estilosCierre,juegos,alturaPiso} from './colina.js'
import {pieles} from './casasPieles.js'
import {prepararFamilias,materialesFamilia,hayLamina} from './casasPopulares.js'
import {prepararCelda as prepararRejas} from './cerramientos.js'
import {cupo} from './cupos.js'
const {hypot,min,round,abs,atan2}=Math
export const celdasColinaNorte=[...new Set([torres,cierres,asfaltos,arboles].flatMap(Object.keys))]
let pedido
export function prepararCelda(){return pedido??=Promise.all([prepararFamilias(['','-media']),prepararRejas()]).catch(e=>{pedido=null;console.warn(e)})}
// Sin las láminas, el predio se queda con el generador común.
export const sustituye=(id,celda)=>!!torres[celda]?.[id]&&hayLamina('-media')
export const parqueaderos=[{id:'predio.colinaNorte',cupos:cupos.map(([x,z,a],i)=>cupo(x,z,a,{ocupado:(i*29+round(abs(x+z)))%23<15}))}]
export function arboladoOnce(id,d){
 for(const a of arboles[id]??[])if(!d[3].some(([x,z])=>(x-a[0])**2+(z-a[1])**2<9))d[3].push([...a])
 if(!d[2].some(z=>z[3]==='colinaNorte'))for(const [l,piso] of [[asfaltos,'asfalto'],[adoquines,'colina']])for(const r of l[id]??[]){const p=[];for(let i=0;i<r.length;i+=2)p.push([r[i],r[i+1]]);d[2].push([5,p,piso,'colinaNorte'])}
}
export function murosInstitucionales(id,rect){
 for(const [,x,z,X,Z] of cierres[id]??[])rect((x+X)/2,(z+Z)/2,hypot(X-x,Z-z),.3,atan2(Z-z,X-x),0,false)
 for(const [,x,z,u,v,caseta] of porterias[id]??[])if(caseta)rect(x+u*5-v*2.6,z+v*5+u*2.6,2.6,2.6,atan2(v,u),0,false)
}
// --- Tipos de torre de estas calles (columnas como en colina.js) ---
const verdoso='#7e8072',crema='#dccda3',concreto='#b4b2a9',losa='#d9d3c6',humo='#5a5d60',cafe='#8a7362'
const v=(w,pieza,ancho,y=.85,alto=1.45,o={})=>({w,v:[pieza,ancho,y,alto],...o}),bal=(w,pieza,ancho,b,o={})=>({w,v:[pieza,ancho,.06,2.2],b,...o})
Object.assign(tipos,{
 n_cantabria:{cubierta:'#a5877c',muro:'#a85f45',dos:[verdoso,9],largo:[v(3,'me_u0',2.3,.8,1.4),v(2.4,'me_u0',2,.8,1.4,{p:verdoso}),v(2.6,'me_s0',1.5,.8,1.4),v(2.2,'me_s0',1.5,.8,1.4,{p:verdoso})],corto:[v(3,'me_u0',2,.8,1.4),v(2.6,'me_s0',1.4)],pretil:.7},
 n_versalles:{aguas:1,muro:'#a65a43',largo:[v(3.4,'me_u0',2.7,.85,1.35,{p:verdoso}),v(2.7,'me_s0',1.5,.85,1.35)],corto:[v(4,'me_s0',1.3)],pretil:.5,cornisa:[.18,.16,'#4d5047']},
 n_miro:{muro:'#a9613f',punta:'#9a9a94',largo:[v(2.4,'me_s0',1.3),v(2.5,'me_s0',1.5),bal(3.6,'me_u3',2.9,{o:1.1,c:concreto}),v(1.7,'me_s2',.7,1.1,1),v(2.5,'me_s0',1.5),v(2.4,'me_s0',1.3)],corto:[v(3,'me_s0',1.3)],pretil:1},
 n_mondrian:{muro:'#aa5a3b',largo:[v(2,'me_s0',1.2),v(2.2,'me_s0',1.3),bal(5.4,'me_u3',4.4,{o:1.4,c:'#c3bfb4'}),v(1.7,'me_s2',.7,1,1.1)],corto:[v(2.8,'me_s0',1.4),v(2,'me_s2',.7,1,1.1)],pretil:1.1},
 n_torrescol:{muro:'#ad6b50',largo:[v(2.6,'me_u0',1.9),bal(2.9,'me_u3',2.2,{o:.9,c:'#a5644a',m:1}),v(2.2,'me_s0',1.3),v(2.6,'me_u0',1.9,.85,1.45,{o:.5})],corto:[v(3,'me_s0',1.4)],pretil:.3,faldon:'me_tejaRoja',atico:'#84888b'},
 n_rossetti:{muro:'#b05c3e',dos:['#8b8c88',12],largo:[v(2.5,'me_s0',1.6),v(2.8,'me_u0',2.1,.8,1.5,{p:'#8b8c88'}),v(2.5,'me_s0',1.6),bal(3,'me_u3',2.3,{o:.8,c:losa})],corto:[v(2.8,'me_s0',1.5)],pretil:1},
 n_luar:{muro:'#aa9d8c',largo:[v(3.2,'me_u0',2.6,.75,1.6),v(1.7,'me_s0',1.1,.75,1.6,{p:'#6e5c4e'}),bal(3.3,'me_u3',2.6,{o:.9,c:humo}),bal(3.3,'me_u3',2.6,{o:.9,c:humo}),v(1.7,'me_s0',1.1,.75,1.6,{p:'#6e5c4e'})],corto:[v(3,'me_s0',1.5)],pretil:1.2},
 n_sirena:{aguas:1,muro:'#b0623f',largo:[v(2.8,'me_u0',2,.8,1.4),v(2.4,'me_s0',1.3,.8,1.4,{o:.6}),v(2.2,'me_s2',.7,1,1.1)],corto:[v(4.4,'me_s0',1.2)],pretil:.2,faldon:'me_tejaRoja'},
 n_oficina:{cubierta:'#e2e2de',muro:'#8d9396',largo:[v(3,'me_u3',2.8,.35,2.2)],corto:[v(3,'me_u3',2.8,.35,2.2)],pretil:1,cornisa:[.2,.35,'#c9ccca'],base:'locales'},
 n_klimt:{muro:'#a8694a',largo:[v(1.8,'me_s2',.6,1.1,.8),bal(3.3,'me_u3',2.6,{o:1,c:'#aaa79d'}),v(2.7,'me_u0',2),v(2.3,'me_s0',1.5)],corto:[v(3,'me_u0',1.9),v(2.2,'me_s2',.6,1.1,.8)],pretil:1.1},
 n_real:{aguas:1,muro:'#a9654f',largo:[v(4.2,'me_u0',3.3,.8,1.35,{o:.32}),v(1.7,'me_s0',1,.35,1.85,{p:'#9a5a46'}),v(1.7,'me_s0',1,.35,1.85,{p:'#9a5a46'})],corto:[v(4.2,'me_s0',1.3)],pretil:.7,cornisa:[.1,.1,'#c9b79c']},
 n_mazuren:{muro:'#bb7b52',largo:[v(3.1,'me_u0',1.9),v(2.7,'me_s0',1.6,.85,1.45,{o:.45}),bal(3,'me_u3',2.2,{o:.35,c:'#a45a4c'},{p:'#a55f4a'}),v(2.4,'me_s0',1.3)],corto:[v(3.6,'me_s0',1.3)],pretil:.7},
 n_aletas:{cubierta:'#b9b6ae',muro:'#a96247',dos:['#cbc5b8',9],largo:[v(2,'me_s0',1.3,.8,1.5,{p:'#cbc5b8'}),{w:1.5,o:.5},bal(3.1,'me_u3',2.4,{o:1,c:humo}),v(2.2,'me_s0',1.4,.8,1.5,{p:'#cbc5b8'})],corto:[v(3.2,'me_s0',1.3)],pretil:1.1},
 n_verde:{aguas:1,cubierta:'#7f9a86',muro:'#b26a42',largo:[v(3,'me_s1',1.5),v(2.6,'me_s2',.8,1,1.2)],corto:[v(7,'me_s2',.8,1,1.2)],pretil:0,cumbrera:'#7f9a86'},
 n_montecarlo:{aguas:1,muro:'#a4543c',largo:[v(2.5,'me_s0',1.4),v(2.6,'me_s0',1.2,.75,1.45,{p:crema,o:.2,pico:1}),v(2.5,'me_s0',1.4),v(1.6,'me_s2',.7,1,1)],corto:[v(4.5,'me_s0',1.2)],pretil:.4,chimenea:'#8f4a37'},
 n_reserva:{muro:'#b37058',largo:[v(3,'me_u0',2.2,.8,1.4,{o:.4}),v(2.4,'me_s0',1.5)],corto:[v(2.8,'me_u0',1.9)],pretil:1},
 n_alcazar:{muro:'#ad694e',dos:['#9ea09a',11],largo:[v(2.6,'me_s0',1.5),v(2.6,'me_u0',2.1,.7,1.65,{p:'#9ea09a',o:.35}),bal(3.3,'me_u3',2.6,{o:.9,c:'#c4b9a8'}),v(2.2,'me_s0',1.3)],corto:[v(2.9,'me_s0',1.4)],pretil:1},
 n_pinar:{muro:'#ab6c50',largo:[v(2.7,'me_u0',2),bal(3.5,'me_u3',2.8,{o:1.1,c:losa}),v(2.2,'me_s0',1.3),v(1.7,'me_s2',.7,1,1)],corto:[v(2.8,'me_s0',1.4)],pretil:1,atico:'#9c6249'},
 n_sevilla:{muro:'#a35339',largo:[v(2.3,'me_s0',1.2),v(2.3,'me_u3',1.7,.3,2.2,{p:'#8d5140',o:.35}),bal(4,'me_u3',3.3,{o:1,c:'#b8afa2'}),{w:1,o:.6}],corto:[v(3,'me_s0',1.3)],pretil:.9,sube:1,buitron:'#a35339'},
 n_blanca:{cubierta:'#dedcd6',muro:'#d3cec2',largo:[v(2.7,'me_u0',2),bal(3.2,'me_u3',2.5,{o:.9,c:'#c9c4b8'}),v(2.3,'me_s0',1.4)],corto:[v(2.9,'me_s0',1.4)],pretil:1},
 n_guayacan:{muro:'#ab5a3c',largo:[bal(5.6,'me_u3',4.8,{o:1.4,c:losa}),v(2.5,'me_u0',2),v(1.7,'me_s0',1),v(2.5,'me_u0',2)],corto:[v(2.8,'me_u0',2,.8,1.45,{p:'#a39c90'}),v(2.4,'me_s0',1.3)],pretil:1.1},
 n_montanar:{muro:'#a85238',dos:['#83847e',13],largo:[v(2.2,'me_s0',1.5),v(2,'me_s0',1.5,.85,1.45,{p:'#7f817b'}),bal(3,'me_u3',2.3,{o:.7,c:'#8e8f89'}),v(2.4,'me_s0',1.5),v(2,'me_s0',1.4,.85,1.45,{p:'#7f817b'})],corto:[v(2.6,'me_s0',1.5)],pretil:1},
 n_ebano:{muro:'#80695a',largo:[v(2,'me_s0',1.2),v(2.2,'me_s0',1.4),bal(2.8,'me_u3',2.2,{o:.9,c:humo}),bal(2.8,'me_u3',2.2,{o:.9,c:humo}),v(2.4,'me_u0',1.9)],corto:[v(2.8,'me_s0',1.4)],pretil:1.1},
 n_arenas:{muro:'#98948d',dos:['#a99a84',8],largo:[v(2.8,'me_u0',2.2,.5,1.9),v(2.8,'me_u0',2.2,.5,1.9,{p:'#6f6c69'}),v(2,'me_s0',1.3,.8,1.5,{p:'#ab9a80',o:.4})],corto:[v(2.8,'me_s0',1.5)],pretil:1.1},
 n_veramonte:{cubierta:'#3f5f98',muro:cafe,largo:[v(2,'me_s0',1.55,.8,1.35,{o:.6}),v(2,'me_s0',1.55,.8,1.35,{o:.6}),v(1.8,'me_s0',1.5,.35,1.9,{p:'#6b5d55'}),bal(3.6,'me_u3',3,{o:.25,c:'#5c5049'},{p:'#6b5d55'}),v(1.8,'me_s0',1.5,.35,1.9,{p:'#6b5d55'})],corto:[v(3,'me_s0',1.5)],pretil:.8},
 n_granada:{muro:'#cbbda3',dos:['#b5714d',10],largo:[v(2.8,'me_u0',2.1,.85,1.4,{p:'#b5714d'}),v(2.2,'me_s0',1.3),bal(2.5,'me_s0',1.7,{o:.8,c:'#bdb19b'})],corto:[v(3.2,'me_s0',1.4,.85,1.45,{p:'#b5714d'}),v(3,'me_s0',1.3)],pretil:.8},
 n_curva:{muro:'#a45639',largo:[v(2.4,'me_s0',1.4),bal(3.8,'me_u3',2.9,{o:1.2,c:'#c0b7a9',curvo:1}),v(2.4,'me_u0',1.8),v(1.8,'me_s2',.7,1,1)],corto:[v(3,'me_u0',1.9)],pretil:.6,faldon:'me_tejaRoja'},
 n_limonar:{muro:'#a9502f',largo:[v(2.6,'me_s0',1.5,.9,1.3),v(2.6,'me_s2',.9,.9,1.3)],corto:[v(3,'me_s0',1.4,.9,1.3)],pretil:.7,buitron:'#a9502f'},
 n_mall:{muro:'#77695c',largo:[v(4.6,'me_u3',4.3,.35,2)],corto:[v(4.6,'me_u3',3.4,.35,2)],pretil:.9,cornisa:[.5,.25,'#4b4c4d'],base:'locales'}
})
tipos.n_mazurenGris={...tipos.n_mazuren,aguas:1,cubierta:'#8d959a',pretil:0,cumbrera:'#8d959a'}
// Detalle pieza por pieza hasta este piso; más arriba, las ventanas van pintadas columna por columna. Menos en las cuadras cargadas.
const fino={'-16_-20':3,'-15_-22':3,'-19_-22':4,'-19_-21':5,'-13_-20':6}
Object.assign(estilosCierre,{
 n_machones:{h:.45,m:'#a9654a',r:'#1d1f21',R:1.9,s:1.75,cada:6.5},n_murete:{h:.6,m:'#ab6a4a',r:'#1d1f21',R:2.1,cada:9},n_verja:{h:.15,m:'#a7a59c',r:'#1d1f21',R:2.6},
 n_calado:{h:1.4,m:'#ab6c50',r:'#1d1f21',R:2.5},n_plinto:{h:.35,m:'#94623f',r:'#232527',R:2.3},n_arena:{h:.7,m:'#a99c8b',r:'#2a2b2c',R:2.4},n_obra:{h:2.3,m:'#8698a8'}
})
// Machones de ladrillo cada tantos metros, contados a lo largo de todo el lindero: cuatro caras y sin fondo.
function machones(b,l,T){
 let falta=1
 for(const [estilo,x,z,X,Z] of l){
  const e=estilosCierre[estilo],L=hypot(X-x,Z-z);if(!e.cada||L<.6)continue
  const u=(X-x)/L,v=(Z-z)/L,c=new T.Color(e.m),h=e.R+.1,q=.24
  let s=falta;for(;s<L-.25;s+=e.cada){
   const P=(a,y,o)=>[x+u*(s+a)+v*o,y,z+v*(s+a)-u*o],cara=(a,o,A,O)=>b.face('ladrilloFoto',[P(a,-.3,o),P(a,h,o),P(A,h,O),P(A,-.3,O)],c,[0,0,0,h/3,.16,h/3,.16,0])
   cara(-q,q,q,q);cara(q,-q,-q,-q);cara(q,q,q,-q);cara(-q,-q,-q,q);b.face('solid',[P(-q,h,q),P(-q,h,-q),P(q,h,-q),P(q,h,q)],c,[0,0,0,1,1,1,1,0])
  }
  falta=s-L
 }
}
// Chimeneas de Montecarlo: ducto de ladrillo con remate oscuro, una cada tres casas por el lado largo.
function chimeneas(b,[clave,,cuerpos],altura,T){
 const c=tipos[clave].chimenea;if(!c)return
 const r=cuerpos[0][2];let piso=0;for(let i=0;i<r.length;i+=2)piso+=altura(r[i],r[i+1])*2/r.length
 const y=piso+.12+alturaPiso(cuerpos[0][1])
 for(let i=0;i<r.length;i+=2){
  const x=r[i],z=r[i+1],X=r[(i+2)%r.length],Z=r[(i+3)%r.length],L=hypot(X-x,Z-z),u=(X-x)/L,v=(Z-z)/L;if(L<9)continue
  for(let s=4;s<L-3;s+=13){const px=x+u*s-v*.8,pz=z+v*s+u*.8,h=altura(px,pz),g=atan2(v,u);b.box('ladrilloFoto',new T.Color(c),px,y+.75-h,pz,.9,1.4,.6,g);b.box('solid',new T.Color('#2b2c2e'),px,y+1.75-h,pz,.3,.7,.3,g)}
 }
}
// Cubierta a dos aguas sobre los rectángulos de la huella: teja verde de Mazurén II o gris de Mazurén XXII.
function dosAguas(b,n,[clave,{techos=[]},cuerpos],altura,T){
 const st=tipos[clave];if(!st.cumbrera)return
 const r=cuerpos[0][2],rgb=c=>new T.Color(c),cT=rgb(st.cumbrera),cM=rgb(st.muro),E=pieles.teja[1]
 let piso=0;for(let i=0;i<r.length;i+=2)piso+=altura(r[i],r[i+1])*2/r.length
 const y1=piso+.12+alturaPiso(cuerpos[0][1]),pon=(m,p,c,uv)=>b.face(m,p.map(([x,y,z])=>[x,y-altura(x,z),z]),c,uv)
 for(const [x,z,u,v,A,B] of techos){
  const giro=B>A,[a,c,U,W]=giro?[B,A,-v,u]:[A,B,u,v],e=.35,h=min(c*.42,2.6),k=h/c,X=a+.2,Q=(s,t,y)=>[x+U*s-W*t,y1+.06+y,z+W*s+U*t]
  for(const s of [-1,1]){
   pon('urbano',[Q(-X*s,-(c+e)*s,-e*k),Q(-X*s,0,h),Q(X*s,0,h),Q(X*s,-(c+e)*s,-e*k)],cT,[0,-9,0,-8,2*X/E,-8,2*X/E,-9])
   pon(n<2?'urbano':'ladrilloFoto',[Q(a*s,-c*s,-.05),Q(a*s,0,h-.05),Q(a*s,c*s,-.05)],cM,n<2?[0,-2,0,-2,0,-2]:[0,0,c/3,h/3,2*c/3,0])
  }
 }
}
export function* dibujar(b,t,n,d,altura,T,mats){
 if(!hayLamina('-media'))return
 materialesFamilia(T,mats)
 for(const [id,f] of Object.entries(torres[t.id]??{})){torre(b,n,id,[f[0],{...f[1],fino:fino[t.id]??8},f[2]],altura,T,mats);dosAguas(b,n,f,altura,T);if(n===2)chimeneas(b,f,altura,T);yield}
 if(n===2)for(const j of parques[t.id]??[])juegos(b,...j,T)
 let k=0;for(const l of cierres[t.id]??[]){cerca(b,n,l,T,mats);if(++k%12===0)yield}
 if(n===2)machones(b,cierres[t.id]??[],T)
 for(const p of porterias[t.id]??[])porteria(b,n,p,T,mats)
}
