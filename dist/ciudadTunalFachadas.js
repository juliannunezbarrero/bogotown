// Fachadas de los conjuntos de Ciudad Tunal: cada uno lleva su ladrillo, sus cuerpos y sus ventanas en columna, no la receta de casas
// de barrio que tienen las cuadras de alrededor. Aquí van sólo los muros: el tejado y el patio son de ciudadTunal.js y la reja, de
// source/predios/cerramientos/ciudadTunal.json.
// Cómo es cada conjunto se miró en las fotos de calle de Mapillary (rbolivar, junio y julio de 2026, CC BY-SA 4.0): ninguna entra al
// juego. De Bolívar y de Cesar no hay foto cercana: llevan el ladrillo de sus vecinos. Qué predio es de cuál: ciudadTunalConjuntos.js.
import {conjuntos,celdas} from './ciudadTunalConjuntos.js'
const {abs,min,max,floor,round,hypot}=Math
const ANDEN=.16,PISO1=2.72,PISO=2.5,ANTEPECHO=.32,TAPA=.08
const nivel=j=>j?ANDEN+PISO1+(j-1)*PISO:ANDEN
const revuelve=(...v)=>{let h=2166136261;for(const e of v)h=Math.imul(h^floor(e),16777619);h^=h>>>15;h=Math.imul(h,2246822519);return((h^h>>>13)>>>0)/4294967296}
// ---------- Muros ----------
const naranja=['co_salmon','#fff0dc'],salmon=['co_salmon','#ffffff'],rosado=['co_salmon','#ffe9e4'],rojizo=['tolete','#f0dcd0'],cafe=['tolete','#c9aa98'],claro=['co_arena','#ffffff']
const piedra=['laja','#a6a8a8'],concreto=['panete','#b7b4ab'],oscuro=['panete','#56575a']
// ---------- Ventanas: de 1,6 m y de 2,3 m, con marco claro ----------
const media=['co_v0','co_v6','co_v9','co_v0'],ancha=['co_v1','co_v7','co_v1'],negra=['co_v4']
// Un cuerpo es una franja de piso a techo: w, ancho en metros; m, su muro (si no, el del conjunto); v, su ventana en cada piso (sin ella
// es ciego) y a, lo que mide; s, cuánto sale; p, color del antepecho entre ventana y ventana; marco, recuadro de color; punta, remata en
// punta; fijo, punto fijo, con la puerta abajo; tubo, bajante a un lado. Los cuerpos se repiten a lo largo de cada fachada.
const ladrillo=(muro,mas={})=>({muro,serie:[{w:3.3,v:ancha,a:2.3,s:.22},{w:2.4,v:media,a:1.3,tubo:1},{w:3.3,v:ancha,a:2.3,s:.22},{w:2.2,v:media,a:.8,fijo:1}],...mas})
const condado=(muro,mas={},otro={})=>({muro,punta:'#76895b',culata:{m:muro,v:media,a:1.3,punta:1},
 serie:[{w:3.6,v:ancha,a:2.1,s:.55,punta:1,...mas},{w:1.7,m:['panete','#c98a6c'],v:media,a:1.1,...mas},{w:3.8,m:piedra,v:media,a:1.4,s:.12,tubo:1,...otro},{w:1.7,m:['panete','#c98a6c'],v:media,a:1.1,fijo:1,...mas}]})
export const estilos={
 'Condado Santa Lucia I':condado(naranja,{},{w:2.3,a:1.1,punta:1,s:.4}),
 'Condado Santa Lucia II':condado(rojizo,{},{v:ancha,a:1.9}),
 'Condado Santa Lucia III':condado(rojizo,{p:'#cdbf9c'},{v:null}),
 // Ladrillo liso, punto fijo de concreto y recuadros azules en las ventanas pequeñas.
 'San Bartolomé':{muro:naranja,culata:{m:naranja,v:media,a:1.1,marco:'#2f4a78'},serie:[{w:3.1,v:media,a:1.2,marco:'#2f4a78'},{w:3.3,v:media,a:1.6},{w:2.6,m:concreto,v:media,a:1,fijo:1,s:.1},{w:3.3,v:media,a:1.6}]},
 'Tunal Reservado I':{muro:naranja,culata:{m:naranja,v:media,a:1.4},serie:[{w:3.2,v:media,a:1.6},{w:3.4,v:media,a:1.6,s:.3},{w:2.2,v:media,a:.8,fijo:1}]},
 'Tunal Reservado II':{muro:['co_salmon','#f6dccb'],culata:{m:['co_salmon','#f6dccb'],v:media,a:1.4},serie:[{w:3.2,v:media,a:1.6},{w:3.4,v:media,a:1.6,s:.3},{w:2.2,v:media,a:.8,fijo:1}]},
 'Parque Real 1':{muro:rojizo,culata:{m:rojizo,v:media,a:1.4},serie:[{w:3.3,v:ancha,a:2.2},{w:2.2,m:['panete','#6d5a4e'],v:media,a:1.2,fijo:1},{w:3.3,v:ancha,a:2.2,s:.2}]},
 // Antepechos mostaza entre ventana y ventana, y culata clara.
 'Parque Real 2':{muro:cafe,culata:{m:claro},serie:[{w:3.5,v:negra,a:2.6,p:'#b98a35'},{w:1.5,s:.25},{w:3.5,v:negra,a:2.6,p:'#b98a35'},{w:1.9,v:media,a:.8,fijo:1}]},
 'Risaralda':{...ladrillo(naranja),punta:'#3f6f5c',culata:{m:naranja,v:media,a:.9,punta:1}},
 // Ocre con cuerpos vinotinto.
 'Meta':{muro:['panete','#c99c4c'],serie:[{w:3.4,m:['panete','#74322f'],v:ancha,a:2.4,s:.3},{w:2.6,v:media,a:1.1,tubo:1},{w:3.4,m:['panete','#74322f'],v:ancha,a:2.4,s:.3},{w:2.2,v:media,a:.8,fijo:1}]},
 // Crema con cuerpos café oscuro.
 'Atlántico':{muro:['panete','#d4c5a0'],culata:{m:['panete','#d4c5a0'],v:media,a:1.4},serie:[{w:3.4,v:media,a:1.6},{w:2.6,m:['panete','#5a3a30'],v:media,a:1.3,s:.25},{w:3.4,v:media,a:1.6},{w:2.2,m:['panete','#5a3a30'],v:media,a:.9,fijo:1}]},
 // Gris claro con cuerpos gris oscuro.
 'Huila':{muro:['panete','#cfcfcb'],serie:[{w:3.4,m:oscuro,v:ancha,a:2.4,s:.35},{w:3,v:media,a:1.1,tubo:1},{w:3.4,m:oscuro,v:ancha,a:2.4,s:.35},{w:2.2,v:media,a:.8,fijo:1}]},
 // Ladrillo con cuerpos grises de piso a techo.
 'Chocó':{muro:naranja,serie:[{w:3.3,m:concreto,v:ancha,a:2.3,s:.3},{w:2.8,v:media,a:1.1,tubo:1},{w:3.3,m:concreto,v:ancha,a:2.3,s:.3},{w:2.2,v:media,a:.8,fijo:1}]},
 'Cauca':{muro:rojizo,culata:{m:['panete','#8c8c89']},serie:[{w:3.4,v:ancha,a:2.3,s:.25},{w:1.8,m:['panete','#7b3530'],v:media,a:.9},{w:2.2,m:['panete','#77787a'],v:media,a:1},{w:1.8,m:['panete','#7b3530'],v:media,a:.9,fijo:1}]},
 // La placa de concreto a la vista en cada piso.
 'Antioquia':{...ladrillo(salmon),placa:'gris'},
 'Caldas':{muro:rosado,placa:'gris',culata:{m:rosado},serie:[{w:3.2,v:ancha,a:2.3},{w:2.7,v:media,a:1.6},{w:3.2,v:ancha,a:2.3},{w:2.2,v:media,a:.8,fijo:1}]},
 'Boyacá':ladrillo(rojizo,{serie:[{w:3.6,v:ancha,a:2.3,s:.5},{w:2.6,v:media,a:1.1,fijo:1}]}),
 'Nariño':ladrillo(salmon),'Quindío':ladrillo(salmon,{serie:[{w:3.4,v:negra,a:2.2,s:.35},{w:2.6,v:media,a:1.1},{w:3.4,v:negra,a:2.2,s:.35},{w:2.2,v:media,a:.8,fijo:1}]}),
 'Guajira A':ladrillo(naranja),'Guajira B':ladrillo(rosado,{serie:[{w:3.3,v:ancha,a:2.4,s:.45},{w:1.9,v:media,a:.7},{w:3.3,v:ancha,a:2.4,s:.45},{w:1.9,v:media,a:.7,fijo:1}]}),
 'Norte de Santander':ladrillo(naranja),'Magdalena':ladrillo(naranja),'Cundinamarca':ladrillo(naranja,{serie:[{w:3.4,v:media,a:1.6,s:.4},{w:2.4,m:['panete','#8d6350'],v:media,a:1.1},{w:3.4,v:media,a:1.6,s:.4},{w:2.2,v:media,a:.8,fijo:1}]}),
 'Córdoba':ladrillo(rojizo),'Caquetá':ladrillo(rosado),'Cesar':ladrillo(rojizo),'Bolívar':ladrillo(salmon)
}
const de=new Map()
for(const [nombre,l] of Object.entries(conjuntos)){let id=0;for(const d of l)de.set(id+=d,nombre)}
/** El conjunto de un predio, o undefined. */
export const conjuntoTunal=id=>de.get(id)
/** Color del triángulo que cierra el tejado en las dos puntas (ciudadTunal.js): el del muro si es pintado. */
export const hastialTunal=id=>{const [m,c]=estilos[de.get(id)]?.muro??[];return m==='panete'?c:'#985b49'}
// ---------- Medidas de cada planta: qué lados son culata, cuáles quedan metidos bajo el alero y el ancho del bloque ----------
const medidas=new WeakMap()
function medir(p){
 let M=medidas.get(p);if(M)return M
 const g=p[3],N=g.length,lados=g.map(([x,z],i)=>{const [X,Z]=g[(i+1)%N],L=hypot(X-x,Z-z)||1e-6;return [(X-x)/L,(Z-z)/L,L]}),culatas=new Set(),metidos=new Set()
 let area=0,largo=0
 for(let i=0;i<N;i++){const [x,z]=g[i],[X,Z]=g[(i+1)%N];area+=(x*Z-X*z)/2;largo+=lados[i][2]}
 const giro=(a,b)=>lados[a][0]*lados[b][1]-lados[a][1]*lados[b][0],signo=area<0?-1:1
 for(let i=0;i<N;i++){
  const [u,v,L]=lados[i],a=(i+N-1)%N,b=(i+1)%N,[x,z]=g[i]
  // Culata: la punta de una barra, con esquina hacia afuera a los dos lados y un muro largo detrás de cada una.
  if(L>5.2&&L<15&&giro(a,i)*signo>.5&&giro(i,b)*signo>.5&&max(lados[a][2],lados[b][2])>4)culatas.add(i)
  for(const [X,Z] of g){const s=(X-x)*u+(Z-z)*v,o=(X-x)*v-(Z-z)*u;if(s>-4&&s<L+4&&o>.3&&o<1.8){metidos.add(i);break}}
 }
 medidas.set(p,M={area:abs(area),ancho:2*abs(area)/largo,culatas,metidos});return M
}
function vestir(q,{pisos,predio}){
 const nombre=de.get(predio[0]),e=estilos[nombre];if(!e)return false
 const [m,c]=e.muro
 Object.assign(q,{tipo:'bloque',bajo:e.muro,alto:e.muro,muro:e.muro,placa:pisos>1&&e.placa||'ninguna',abajo:c,fuerte:c,vuelo:0,zocalo:null,techo:'eternit',lona:'#8a8b86',alerito:false,cobertizo:false,comercio:0,recerco:null,
  uso:.96,sucio:m==='panete'?.84:.9,tu:{e,id:predio[0],M:medir(predio)}})
 return true
}
// ---------- Remate en punta: el triángulo al frente y dos aguas que mueren en el tejado ----------
function punta({P,q,col,plano,b,techo},a,e,o,[m,c],teja){
 // No sube más que la cumbrera del bloque.
 const W=e-a,h=min(1.5,W*.42,q.tu.M.ancho*.25-.3);if(h<.5)return
 const y=techo+ANTEPECHO+TAPA,s=(a+e)/2,t=min(3.2,q.tu.M.ancho*.4),C=col(teja),L4=[0,0,0,1,1,1,1,0]
 plano(m,[P(a,y,o),P(s,y+h,o),P(e,y,o)],col(c),[-a,y,-s,y+h,-e,y])
 b.face('solid',[P(a-.12,y-.06,o+.14),P(a-.12,y-.06,-t),P(s,y+h+.04,-t),P(s,y+h+.04,o+.14)],C,L4)
 b.face('solid',[P(e+.12,y-.06,-t),P(e+.12,y-.06,o+.14),P(s,y+h+.04,o+.14),P(s,y+h+.04,-t)],C.clone().multiplyScalar(.9),L4)
}
// ---------- Un cuerpo, de s0 a s1 ----------
function cuerpo(f,k,s0,s1,sale){
 const {n,q,P,H,poner,cara,losa,col,plano,pisos,techo,andenEn,lejos,altura,x,z,u,v,piso}=f,{e,id}=q.tu,muro=k.m??e.muro,o=sale?k.s??0:0,W=s1-s0,s=(s0+s1)/2,tope=techo+ANTEPECHO,paso=n===2?.012:n===1?.03:.07
 // Baja hasta el suelo en la punta más honda, como el muro de atrás.
 const pie=min(0,...[s0,s1].map(t=>altura(x+u*t+v*o,z+v*t-u*o)-piso))-.25,frente=o||(k.m?paso:0)
 if(frente)cara(muro[0],col(muro[1]),s0,s1,pie,tope,frente)
 if(o>.05&&n){
  const C=col(muro[1]).multiplyScalar(.9);for(const [t,a,g] of [[s0,0,o],[s1,o,0]])plano(muro[0],[P(t,pie,a),P(t,tope,a),P(t,tope,g),P(t,pie,g)],C,[a,pie,a,tope,g,tope,g,pie])
  plano('cemento',[P(s0,tope,o),P(s0,tope,0),P(s1,tope,0),P(s1,tope,o)],col('#cfcabf'),[s0,0,s0,o,s1,o,s1,0]);if(o>.3)f.choca(s0,s1,0,o)
 }
 if(!n)return
 const O=frente+lejos
 if(k.p)cara('panete',col(k.p),s-min(k.a+.1,W-.1)/2,s+min(k.a+.1,W-.1)/2,nivel(0)+.25,tope-.45,frente+paso)
 for(let j=0;j<pisos;j++){
  const y=nivel(j)
  if(!j&&k.fijo){
   const Y=ANDEN+andenEn(s);poner('co_p0',s,Y,O+.012,min(1.6,W-.3),min(2.35,PISO1-andenEn(s)-.2))
   if(n===2)losa(s-min(1.05,W/2),s+min(1.05,W/2),2.62,.12,O+.6,col('#d2cdc2'),'cemento');continue
  }
  if(!k.v)continue
  const w=min(k.a,W-.35),h=w<1.05?1.05:1.32,pieza=k.v[floor(revuelve(id,f.i*31+s0*3,j)*k.v.length)],Y=y+(w<1.05?1.05:.86);if(w<.5)continue
  if(k.marco)cara('solid',col(k.marco),s-w/2-.13,s+w/2+.13,Y-.13,Y+h+.13,O-paso*.4)
  poner(pieza,s,Y,O+(k.p?paso:0)+.004,w,h)
 }
 // Bajante de aguas lluvias.
 if(n===2&&k.tubo)cara('solid',col('#dcdad2'),s0+.1,s0+.2,pie,tope-.1,O+.03)
 // Por fuera del alero, para que el tejado no lo tape.
 if(k.punta&&f.libre&&!f.metido){const m=min(W/2,2.6);punta(f,s-m,s+m,max(.5,frente),muro,e.punta)}
}
function frente(c){
 const {q,n,L,i,b,pisos,poner,cara,losa,col,lejos,andenEn,vecino,x,z,u,v,id}=c,{e,M}=q.tu,f={...c,metido:M.metidos.has(i)}
 // Portería o salón: una planta, con vidrio ancho y la puerta en el lado mayor.
 if(pisos===1){
  if(!n)return
  const m=max(1,round(L/3.4)),g=L/m,puerta=c.principal?floor(m/2):-1
  for(let k=0;k<m;k++){const s=(k+.5)*g,Y=ANDEN+andenEn(s);if(k===puerta)poner('co_p0',s,Y,lejos,min(1.6,g-.2));else if(g>1.3)poner('co_v7',s,Y+.8,lejos,min(2.3,g-.5))}
  return
 }
 const culata=M.culatas.has(i)
 // Lo que sale del muro no puede quedar sobre la calle ni dentro del bloque de al lado.
 const sale=!culata&&L>4&&[.1,.5,.9].every(t=>{const X=x+u*L*t,Z=z+v*L*t;return !q.enVia(X+v*.75,Z-u*.75)&&!vecino(X+v*1.1,Z-u*1.1,id)});f.libre=sale
 if(!n){// A lo lejos: los cuerpos de otro color y una hilera de ventanas por piso.
  if(L>4&&!(culata&&!e.culata?.v)){const m=max(1,round(L/12));for(let j=0;j<pisos;j++)for(let k=0;k<m;k++)poner('bco_l0',(k+.5)*L/m,nivel(j)+.85,lejos,L/m,1.3)}
 }
 if(culata){
  const k=e.culata??{};if(!n&&!k.m)return
  if(k.m&&(k.m!==e.muro))cuerpo(f,{m:k.m},0,L,false)
  if(n&&k.v)for(const s of L>9?[L*.28,L*.72]:[L/2])cuerpo(f,{v:k.v,a:k.a,marco:k.marco,m:k.m===e.muro?undefined:k.m},s-1.2,s+1.2,false)
  if(n&&k.punta&&!f.metido)punta(f,max(.05,L/2-2.6),min(L-.05,L/2+2.6),.5,k.m,e.punta)
  return
 }
 const l=e.serie,T=l.reduce((s,k)=>s+k.w,0)
 // Los dientes de la planta son un solo cuerpo: el que mejor le queda por ancho.
 if(L<T*.62){
  if(L<1.5)return
  const k=l.filter(k=>!k.fijo).reduce((a,k)=>abs(k.w-L)<abs(a.w-L)?k:a);if(L<k.w*1.7)return cuerpo(f,{...k,tubo:0},0,L,sale&&L<k.w*1.25&&!M.metidos.has(i))
 }
 let quedan=[],suma=0;for(let k=e.punta&&l[0].punta?2*floor(revuelve(q.tu.id,i)*2):floor(revuelve(q.tu.id,i)*l.length);quedan.length<60&&(suma+l[k%l.length].w*.5<L||!quedan.length);k++){quedan.push(l[k%l.length]);suma+=l[k%l.length].w}
 const g=L/suma;let s=0
 for(const k of quedan){const w=k.w*g;if(n||k.m||k.s>.3)cuerpo(f,k,s,s+w,sale);s+=w}
}
// Sólo la placa: el tejado lo pone ciudadTunal.js. Sin tanque ni cuarto de terraza, que lo atravesaban.
function placa({b,T,ring,H,techo,plano,col}){
 const C=col('#8a8b86');for(const t of T.ShapeUtils.triangulateShape(ring.map(([x,z])=>new T.Vector2(x,z)),[])){
  const p=t.map(i=>[ring[i][0],H(techo),ring[i][1]]);if((p[1][0]-p[0][0])*(p[2][2]-p[0][2])-(p[1][2]-p[0][2])*(p[2][0]-p[0][0])>0)p.reverse();plano('eternit',p,C,p.flatMap(e=>[e[0],e[2]]))
 }
}
// ---------- Enganche con la receta de la celda: fuera de los conjuntos no cambia nada ----------
const mias=new Set(celdas),hechas=new Map()
export function recetaTunal(celda,B){
 if(!B||!mias.has(celda))return B
 if(!hechas.has(B))hechas.set(B,{...B,familia:[...new Set([B.familia??'','-conjuntos'].flat())],
  vestir(q,o){if(!vestir(q,o))B.vestir?.call(this,q,o)},
  frente(c){if(!c.q.tu)return B.frente?.call(this,c);frente(c);return true},
  casa(c){if(!c.q.tu)return B.casa?.call(this,c);placa(c);return true}})
 return hechas.get(B)
}
