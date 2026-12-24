// Arnés v2: ejecuta un edificio generado con las piezas del juego y lo revisa por código.
// Uso: node revisar.mjs <respuesta del modelo (.md o .js)> <salida.json> [ancho de referencia] [fondo de referencia]
// La salida trae las caras (para dibujar), conteos y la lista de fallos que se le devuelven al modelo.
import {readFileSync,writeFileSync,mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {pathToFileURL} from 'node:url'
// Con un quinto argumento (pisos de Catastro) exige además que quepa en el lote y que la altura no sea un disparate.
const [entrada,salida,refAncho,refFondo,refPisos]=process.argv.slice(2)
export const TOPE_TRIANGULOS=12000,TOPE_LLAMADAS=3000
const texto=readFileSync(entrada,'utf8')
const m=texto.match(/```(?:js|javascript)?\s*\n([\s\S]*?)```/)
const codigo=(m?m[1]:texto).trim()
const r={bytes:codigo.length,caras:[],fallos:[],notas:[],llamadas:0,invalidas:0,medidas:null,avisos:[],piezas:{}}
const Q=r.caras
const num=a=>a.every(v=>typeof v==='number'&&isFinite(v))
let primeraInvalida=null
const mal=(nombre,args)=>{r.invalidas++;primeraInvalida??=nombre+'('+args.map(a=>typeof a==='number'?+a.toFixed(2):JSON.stringify(a)).join(', ').slice(0,120)+')'}
const cuenta=n=>{r.llamadas++;r.piezas[n]=(r.piezas[n]||0)+1}
// Hacia afuera y ejes de cada cara: frente mira a la calle (-z), fondo (+z), izq (-x), der (+x).
const CARAS={frente:{eje:2,s:-1},fondo:{eje:2,s:1},izq:{eje:0,s:-1},der:{eje:0,s:1}}
const P=(lado,a,y,p)=>CARAS[lado].eje===2?[a,y,p]:[p,y,a]
const plano=(lado,a0,a1,y0,y1,p,mat,c)=>{
 const {eje,s}=CARAS[lado],n=[0,0,0];n[eje]=s
 Q.push({p:[P(lado,a0,y0,p),P(lado,a0,y1,p),P(lado,a1,y1,p),P(lado,a1,y0,p)],n,m:mat,c})
}
const fuera=(lado,p,d)=>p+CARAS[lado].s*d
const ord=(a,b)=>[Math.min(a,b),Math.max(a,b)]
const api={
 caja(x0,x1,y0,y1,z0,z1,mat,c){
  cuenta('caja');if(!num([x0,x1,y0,y1,z0,z1,c]))return mal('caja',[...arguments])
  ;[x0,x1]=ord(x0,x1);[y0,y1]=ord(y0,y1);[z0,z1]=ord(z0,z1)
  plano('frente',x0,x1,y0,y1,z0,mat,c);plano('fondo',x0,x1,y0,y1,z1,mat,c)
  plano('izq',z0,z1,y0,y1,x0,mat,c);plano('der',z0,z1,y0,y1,x1,mat,c)
  Q.push({p:[[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]],n:[0,1,0],m:mat,c})
 },
 pano(lado,a0,a1,y0,y1,p,mat,c){
  cuenta('pano');if(!CARAS[lado]||!num([a0,a1,y0,y1,p,c]))return mal('pano',[...arguments])
  ;[a0,a1]=ord(a0,a1);[y0,y1]=ord(y0,y1);plano(lado,a0,a1,y0,y1,p,mat,c)
 },
 techo(x0,x1,z0,z1,y,mat,c){
  cuenta('techo');if(!num([x0,x1,z0,z1,y,c]))return mal('techo',[...arguments])
  ;[x0,x1]=ord(x0,x1);[z0,z1]=ord(z0,z1);Q.push({p:[[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1]],n:[0,1,0],m:mat,c})
 },
 inclinado(x0,x1,y0,z0,y1,z1,mat,c){
  cuenta('inclinado');if(!num([x0,x1,y0,z0,y1,z1,c]))return mal('inclinado',[...arguments])
  Q.push({p:[[x0,y0,z0],[x1,y0,z0],[x1,y1,z1],[x0,y1,z1]],n:null,m:mat,c})
 },
 cuad(a,b,c4,d,mat,c,opciones){
  cuenta('cuad');const pts=[a,b,c4,d]
  if(!pts.every(q=>Array.isArray(q)&&q.length===3&&num(q))||!num([c]))return mal('cuad',[...arguments])
  // Una normal explícita permite emitir solo la cara exterior de un muro oblicuo.
  const n=opciones?.normal??null
  if(n!==null&&(!Array.isArray(n)||n.length!==3||!num(n)||Math.abs(Math.hypot(...n)-1)>.001))return mal('cuad',[...arguments])
  Q.push({p:pts.map(q=>[...q]),n,m:mat,c})
 },
 ventana(lado,a0,a1,y0,y1,p,o={}){
  cuenta('ventana');if(!CARAS[lado]||!num([a0,a1,y0,y1,p]))return mal('ventana',[...arguments])
  ;[a0,a1]=ord(a0,a1);[y0,y1]=ord(y0,y1)
  const {vidrio=0x2b3a44,marco=0x1d1f21,grosor=.07,saliente=.06,nx=1,ny=1}=o||{}
  if(!num([vidrio,marco,grosor,saliente,nx,ny]))return mal('ventana',[...arguments])
  const g=Math.max(.02,Math.min(grosor,(a1-a0)/4,(y1-y0)/4)),pv=fuera(lado,p,.015),pm=fuera(lado,p,Math.max(.02,saliente))
  plano(lado,a0,a1,y0,y1,pv,'vidrio',vidrio)
  // Marco: frente de cada barra y sus dos cantos, sin tapas.
  const {eje}=CARAS[lado]
  const canto=(a,ya,yb,haciaA)=>{const n=[0,0,0];n[eje===2?0:2]=haciaA;Q.push({p:[P(lado,a,ya,pv),P(lado,a,yb,pv),P(lado,a,yb,pm),P(lado,a,ya,pm)],n,m:'metal',c:marco})}
  const tapa=(y,aa,ab,haciaY)=>Q.push({p:[P(lado,aa,y,pv),P(lado,ab,y,pv),P(lado,ab,y,pm),P(lado,aa,y,pm)],n:[0,haciaY,0],m:'metal',c:marco})
  plano(lado,a0,a0+g,y0,y1,pm,'metal',marco);canto(a0,y0,y1,-1);canto(a0+g,y0,y1,1)
  plano(lado,a1-g,a1,y0,y1,pm,'metal',marco);canto(a1-g,y0,y1,-1);canto(a1,y0,y1,1)
  plano(lado,a0+g,a1-g,y1-g,y1,pm,'metal',marco);tapa(y1,a0,a1,1);tapa(y1-g,a0+g,a1-g,-1)
  plano(lado,a0+g,a1-g,y0,y0+g,pm,'metal',marco);tapa(y0,a0,a1,-1);tapa(y0+g,a0+g,a1-g,1)
  const pd=fuera(lado,p,.03),h=g*.55
  for(let i=1;i<Math.min(12,Math.round(nx));i++){const a=a0+(a1-a0)*i/Math.round(nx);plano(lado,a-h/2,a+h/2,y0+g,y1-g,pd,'metal',marco)}
  for(let j=1;j<Math.min(12,Math.round(ny));j++){const y=y0+(y1-y0)*j/Math.round(ny);plano(lado,a0+g,a1-g,y-h/2,y+h/2,pd,'metal',marco)}
 },
 baranda(lado,a0,a1,y,p,o={}){
  cuenta('baranda');if(!CARAS[lado]||!num([a0,a1,y,p]))return mal('baranda',[...arguments])
  ;[a0,a1]=ord(a0,a1)
  const {alto=1.05,color=0x25282b,vidrio=null,cada=.9}=o||{}
  if(!num([alto,color,cada]))return mal('baranda',[...arguments])
  plano(lado,a0,a1,y+alto-.05,y+alto,p,'metal',color)
  if(typeof vidrio==='number')plano(lado,a0,a1,y+.05,y+alto-.06,p,'vidrio',vidrio)
  else{const k=Math.max(1,Math.min(60,Math.round((a1-a0)/Math.max(.25,cada))));for(let i=0;i<=k;i++){const a=a0+(a1-a0)*i/k;plano(lado,a-.02,a+.02,y,y+alto-.05,p,'metal',color)}}
 },
 aviso(lado,a0,a1,y0,y1,p,txt,o={}){
  cuenta('aviso');if(!CARAS[lado]||!num([a0,a1,y0,y1,p]))return mal('aviso',[...arguments])
  ;[a0,a1]=ord(a0,a1);[y0,y1]=ord(y0,y1)
  const {fondo=0x1b1b1b,tinta=0xffffff}=o||{}
  if(!num([fondo,tinta]))return mal('aviso',[...arguments])
  plano(lado,a0,a1,y0,y1,p,'liso',fondo);r.avisos.push({lado,a0,a1,y0,y1,p,texto:String(txt??'').slice(0,40),fondo,tinta})
 },
 rejilla(a0,a1,y0,y1,nx,ny,fn,o={}){
  cuenta('rejilla');if(!num([a0,a1,y0,y1,nx,ny])||typeof fn!=='function')return mal('rejilla',[a0,a1,y0,y1,nx,ny])
  const {margenX=0,margenY=0}=o||{};nx=Math.max(1,Math.min(200,Math.round(nx)));ny=Math.max(1,Math.min(200,Math.round(ny)))
  const w=(a1-a0)/nx,h=(y1-y0)/ny
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)fn(a0+i*w+margenX,a0+(i+1)*w-margenX,y0+j*h+margenY,y0+(j+1)*h-margenY,i,j)
 }
}
const limpio=codigo.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\/\/.*$/gm,'').replace(/'[^'\n]*'|"[^"\n]*"|`[^`]*`/g,'')
const prohibido=limpio.match(/\b(fetch|require|document|window|globalThis|eval|Function|XMLHttpRequest|WebSocket|process)\s*[.(\[]|\bimport\s*\(|\bimport\s+[\w{*]|Math\.random|\bDate\b/)
if(!codigo)r.fallos.push('The reply contained no code.')
else if(prohibido)r.fallos.push(`The module uses something that is not allowed (${prohibido[0].trim()}). Use only the building API and plain deterministic JavaScript.`)
else if(!/export\s+default/.test(codigo))r.fallos.push('The module has no `export default function edificio`.')
else try{
 const dir=mkdtempSync(tmpdir()+'/arnes-'),f=dir+'/m.mjs'
 let mod;try{writeFileSync(f,codigo);mod=await import(pathToFileURL(f))}finally{rmSync(dir,{recursive:true,force:true})}
 r.medidas=mod.medidas??null
 mod.default(api)
}catch(e){r.fallos.push('The module threw an error when executed: '+String(e.message).slice(0,200))}
r.triangulos=Q.length*2
const md=r.medidas
if(Q.length){
 const lim=i=>[Math.min(...Q.map(q=>Math.min(...q.p.map(v=>v[i])))),Math.max(...Q.map(q=>Math.max(...q.p.map(v=>v[i]))))]
 r.limites={x:lim(0),y:lim(1),z:lim(2)}
}
if(!r.fallos.length){
 const f1=v=>+v.toFixed(1)
 if(!md||!num([md.ancho,md.fondo,md.alto])||md.ancho<=0||md.fondo<=0||md.alto<=0)r.fallos.push('`medidas` is missing or is not three positive numbers {ancho, fondo, alto}.')
 if(!Q.length)r.fallos.push('The module drew nothing.')
 if(r.invalidas)r.fallos.push(`${r.invalidas} call(s) had invalid arguments and were ignored (first one: ${primeraInvalida}). Check argument order, the cara name and that every number is finite.`)
 if(r.llamadas>TOPE_LLAMADAS)r.fallos.push(`Too many calls: ${r.llamadas}, the limit is ${TOPE_LLAMADAS}.`)
 if(r.triangulos>TOPE_TRIANGULOS)r.fallos.push(`Too heavy: ${r.triangulos} triangles, the limit is ${TOPE_TRIANGULOS}. Simplify: fewer mullions and frame parts, use ventana() with small nx/ny, do not model what cannot be seen from the street.`)
 if(Q.length&&md&&num([md.ancho,md.fondo,md.alto])){
  const L=r.limites,t=1.6,fx=[]
  if(L.x[0]<-t||L.x[1]>md.ancho+t)fx.push(`x spans ${f1(L.x[0])}..${f1(L.x[1])} but medidas.ancho is ${md.ancho}`)
  if(L.z[0]<-t||L.z[1]>md.fondo+t)fx.push(`z spans ${f1(L.z[0])}..${f1(L.z[1])} but medidas.fondo is ${md.fondo}`)
  if(L.y[0]<-.6||L.y[1]>md.alto+3.5)fx.push(`y spans ${f1(L.y[0])}..${f1(L.y[1])} but medidas.alto is ${md.alto}`)
  if(fx.length)r.fallos.push('Geometry lies outside the declared size: '+fx.join('; ')+'. Either the geometry is misplaced or medidas is wrong.')
  if(refPisos){
   const W=+refAncho,F=+refFondo,p=+refPisos,bajo=Math.max(2.5,p*1.4),alto=p*5+6
   if(L.x[0]<-1||L.x[1]>W+1||L.z[0]<-1.6||L.z[1]>F+1)r.fallos.push(`The building does not fit its lot (${W} x ${F} m): it spans x ${f1(L.x[0])}..${f1(L.x[1])} and z ${f1(L.z[0])}..${f1(L.z[1])}, so it would run into the neighbours or the sidewalk.`)
   // La altura no se le devuelve al modelo: la recorta justo hasta el límite. Queda como duda para revisar el predio.
   if(L.y[1]<bajo||L.y[1]>alto)(r.dudas??=[]).push(`The height (${f1(L.y[1])} m) looks wrong: count the storeys in the photos again; something between ${f1(bajo)} and ${f1(alto)} m is expected.`)
  }
  if(L.y[0]>.6)r.fallos.push(`The building does not reach the ground: its lowest point is at y = ${f1(L.y[0])}.`)
  if(L.x[1]-L.x[0]<md.ancho*.75||L.z[1]-L.z[0]<md.fondo*.6)r.fallos.push(`The geometry only covers x ${f1(L.x[0])}..${f1(L.x[1])} and z ${f1(L.z[0])}..${f1(L.z[1])}, much less than medidas (${md.ancho} x ${md.fondo}).`)
  // Vidrio a la vista en el frente y en al menos un costado.
  const area=q=>{const [a,b,c]=q.p;const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-b[0],c[1]-b[1],c[2]-b[2]];return Math.hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0])}
  const vid=(e,s)=>Q.filter(q=>q.m==='vidrio'&&q.n&&q.n[e]*s>0).reduce((t,q)=>t+area(q)*Math.abs(q.n[e]),0)
  // Fachadas curvas: los vidrios hechos con cuad no traen normal; cuentan si miran a la calle y están en la mitad delantera.
  const curvo=Q.filter(q=>q.m==='vidrio'&&!q.n).reduce((t,q)=>{const [a,b,c]=q.p,u=b.map((v,i)=>v-a[i]),v=c.map((w,i)=>w-b[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n)||1,z=q.p.reduce((t,w)=>t+w[2],0)/4;return t+(Math.abs(n[2]/l)>.35&&z<md.fondo/2?area(q)*Math.abs(n[2]/l):0)},0)
  r.vidrio={frente:f1(vid(2,-1)+curvo),izq:f1(vid(0,-1)),der:f1(vid(0,1)),fondo:f1(vid(2,1))}
  if(r.vidrio.frente<.04*md.ancho*md.alto)r.fallos.push(`The main facade has almost no glass (${r.vidrio.frente} m2 of 'vidrio' facing the street). Windows must be 'vidrio' panes or ventana() calls on cara 'frente'.`)
  // Partes sueltas: grupos de caras que no tocan al resto del edificio.
  const caja=Q.map(q=>[0,1,2].flatMap(i=>[Math.min(...q.p.map(v=>v[i]))-.22,Math.max(...q.p.map(v=>v[i]))+.22]))
  const padre=Q.map((_,i)=>i),raiz=i=>{while(padre[i]!==i)i=padre[i]=padre[padre[i]];return i}
  const C=3,celdas=new Map()
  caja.forEach((b,i)=>{for(let x=Math.floor(b[0]/C);x<=Math.floor(b[1]/C);x++)for(let y=Math.floor(b[2]/C);y<=Math.floor(b[3]/C);y++)for(let z=Math.floor(b[4]/C);z<=Math.floor(b[5]/C);z++){
   const k=x+','+y+','+z,l=celdas.get(k);if(!l){celdas.set(k,[i]);continue}
   for(const j of l){const d=caja[j];if(b[0]<=d[1]&&d[0]<=b[1]&&b[2]<=d[3]&&d[2]<=b[3]&&b[4]<=d[5]&&d[4]<=b[5]){const a=raiz(i),e=raiz(j);if(a!==e)padre[a]=e}}
   if(l.length<400)l.push(i)}})
  const grupos=new Map();Q.forEach((q,i)=>{const k=raiz(i);if(!grupos.has(k))grupos.set(k,[]);grupos.get(k).push(i)})
  const lista=[...grupos.values()].sort((a,b)=>b.length-a.length),sueltos=[]
  for(const g of lista.slice(1)){
   const a=g.reduce((t,i)=>t+area(Q[i]),0);if(a<1.5)continue
   const b=[0,2,4].map(k=>f1(Math.min(...g.map(i=>caja[i][k]))+.22)),e=[1,3,5].map(k=>f1(Math.max(...g.map(i=>caja[i][k]))-.22))
   sueltos.push(`${g.length} faces around x ${b[0]}..${e[0]}, y ${b[1]}..${e[1]}, z ${b[2]}..${e[2]}`)
  }
  r.sueltos=sueltos.length
  if(sueltos.length)r.fallos.push(`${sueltos.length} group(s) of geometry float detached from the building: ${sueltos.slice(0,4).join(' | ')}. Attach them to the volume they belong to or remove them.`)
 }
 if(md&&refAncho&&num([md.ancho,md.fondo])){
  r.errorAncho=Math.round((md.ancho/+refAncho-1)*100);r.errorFondo=Math.round((md.fondo/+refFondo-1)*100)
 }
}
r.ok=!r.fallos.length
writeFileSync(salida,JSON.stringify(r))
console.log(entrada.split('/').pop(),r.ok?'PASA':'FALLA('+r.fallos.length+')',`${r.llamadas} llamadas, ${r.triangulos} tri, medidas ${JSON.stringify(md)}`,r.ok?'':'\n  - '+r.fallos.join('\n  - ').slice(0,700))
