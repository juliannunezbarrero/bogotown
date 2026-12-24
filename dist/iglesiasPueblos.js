// Iglesias de los pueblos que la ciudad se tragó, cada una con su plaza y los frentes que la rodean.
// El sitio está en iglesiasPueblosDatos.js; las piezas clásicas, en patrimonioCentroPiezas.js.
import {PIEDRA,LAD,frente,en,girado,enMarco,azar,tono,rect,arco,medioPunto,taller,abecedario,letrero} from './patrimonioCentroPiezas.js'
import {pueblos} from './iglesiasPueblosDatos.js'
import {tools} from './parquesSalitre.js'
import {cargarPagina} from './relieve.js'
const {hypot,cos,sin,PI,abs,max,min,round,floor,ceil,atan2}=Math
const L=[-1,1],PISO=.285
const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
export const marcoDe=c=>{const w=frente(...c.f);if(c.retiro)w.o=en(w,0,-c.retiro);return w}
const lista=Object.values(pueblos)
const hoja=(w,t0,t1,s0,s1)=>[en(w,t0,s0),en(w,t1,s0),en(w,t1,s1),en(w,t0,s1)]
export function dentro(r,x,z){
 let d=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}
 return d
}
// Astas de bandera en fila: [desde, hasta, cuántas].
const astas=p=>{if(!p.astas)return [];const [a,b,n]=p.astas;return Array.from({length:n},(_,i)=>[0,1].map(e=>a[e]+(b[e]-a[e])*i/(n-1)))}
// ---------- Qué reemplaza y contra qué se choca ----------
export const restos=c=>c.restos??(c.resto?[c.resto]:[])
const cuerpoDe=c=>{const w=marcoDe(c);return hoja(w,-w.l/2,w.l/2,-c.fondo,0)}
const huellas=new Map(),propios={},sueltos=[]
for(const p of lista){
 const i=p.iglesia
 if(i.id){(propios[i.celda]??=new Set).add(i.id);const w=marcoDe(i);huellas.set(i.id,(i.cuerpos??[[-w.l/2,w.l/2,-i.largo,0]]).map(q=>hoja(w,...q)))}
 for(const m of p.mas??[]){(propios[m.celda]??=new Set).add(m.id);huellas.set(m.id,m.anillos)}
 for(const c of p.casas){
  for(const [k,id] of (c.ids??[]).entries()){(propios[c.celda]??=new Set).add(id);huellas.set(id,k?[]:[cuerpoDe(c),...restos(c)])}
  if(!c.ids)sueltos.push([c.celda,c])
 }
}
export const celdasPueblos=[...new Set(lista.flatMap(p=>[p.iglesia.celda,...p.casas.map(c=>c.celda),...p.plaza.map(celdaDe),...(p.celdas??[])]))]
export const prediosPueblos=[...huellas.keys()]
export const sustituye=(id,celda)=>propios[celda]?.has(id)??false
export const huellasNacional=id=>huellas.get(id)
const giro=w=>atan2(w.d[1],w.d[0])
export function murosInstitucionales(id,poner){
 const pon=(w,t0,t1,s0,s1)=>poner(...en(w,(t0+t1)/2,(s0+s1)/2),t1-t0,s1-s0,giro(w))
 for(const [celda,c] of sueltos)if(celda===id){const w=marcoDe(c);pon(w,-w.l/2,w.l/2,-c.fondo,0)}
 for(const p of lista){
  for(const r of p.rejas??(p.reja?[p.reja]:[]))if(celdaDe(r[0])===id){const w=frente(r[0],r[1]);pon(w,-w.l/2,w.l/2,-.12,.12)}
  for(const [x,z] of [...p.faroles,...p.bolardos??[]])if(celdaDe([x,z])===id)poner(x,z,.3,.3,0)
  for(const [x,z,a] of p.bancas)if(celdaDe([x,z])===id)poner(x,z,1.8,.5,a)
  for(const [x,z,r] of p.materas??[])if(celdaDe([x,z])===id)poner(x,z,r*1.7,r*1.7,0)
  if(p.quiosco&&p.iglesia.celda===id){const w=marcoDe(p.iglesia);for(let i=0;i<6;i++){const v=giro(w)+i*PI/3,o=en(w,...p.quiosco);poner(o[0]+cos(v)*2.03,o[1]+sin(v)*2.03,.55,.55,v)}}
  if(p.monumento&&celdaDe(p.monumento)===id)poner(p.monumento[0],p.monumento[1],4.2,1.9,p.monumento[2])
  for(const o of astas(p))if(celdaDe(o)===id)poner(o[0],o[1],1.2,.7,0)
  for(const [x,z,r] of p.alcorques??[])if(celdaDe([x,z])===id)poner(x,z,r*1.75,r*1.75,0)
  for(const [a,b,s0,s1] of p.macizos??[])if(celdaDe(a)===id){const w=frente(a,b);pon(w,-w.l/2,w.l/2,s0,s1)}
 }
}
export async function prepararCelda(id){
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180))))
}
// La plaza deja de ser un potrero: su zona queda sólo para el mapa y los árboles se corren de lo construido.
export function arboladoOnce(id,d){
 for(const p of lista){
  if(!p.plaza.some(q=>celdaDe(q)===id)&&!celdasPueblos.includes(id))continue
  const adentro=q=>dentro(p.plaza,...q)||p.plaza.some((a,i)=>{const b=p.plaza[(i+1)%p.plaza.length],w=frente(a,b),[t,e]=enMarco(w,...q);return abs(e)<2.2&&abs(t)<w.l/2+2})
  // Los senderos y plazoletas viejos quedan debajo del ladrillo: sólo para el mapa.
  for(const z of d[2])if(z[0]>=4&&z[0]<=8&&z[2]!=='mapa'&&z[1].every(adentro)){z[2]='mapa';if(z[0]===4)z[0]=5}
  for(const z of d[2])if(z[0]<=2&&z[2]!=='mapa'&&z[1].length>2){
   const c=[0,1].map(k=>z[1].reduce((s,q)=>s+q[k],0)/z[1].length)
   if(dentro(p.plaza,...c)&&z[1].every(q=>dentro(p.plaza,...q)||hypot(q[0]-c[0],q[1]-c[1])<130)){z[0]=5;z[2]='mapa'}
  }
  const libres=[...p.casas.map(cuerpoDe),...huellas.get(p.iglesia.id)??[],...(p.mas??[]).flatMap(m=>m.anillos)]
  d[3]=d[3].filter(([x,z])=>!libres.some(r=>dentro(r,x,z))&&!(p.talados??[]).some(q=>hypot(q[0]-x,q[1]-z)<.8))
  for(const a of p.sembrados??[])if(celdaDe(a)===id&&!d[3].some(q=>hypot(q[0]-a[0],q[1]-a[1])<1))d[3].push([...a])
 }
}

// ---------- Piezas ----------
const teja0='#a4674d'
// Dos aguas a lo largo de t, o cuatro; e: alto del caballete. Con n, la sombra bajo el alero y el remate del caballete.
function tejado(k,w,t0,t1,s0,s1,y,e,c,{vuelo=.5,cuatro=false,muro,mm=PIEDRA}={}){
 const m=(s0+s1)/2,a=(s1-s0)/2,p=e/a,q=cuatro?min(a,(t1-t0)/2-.05):0,A=t0-(cuatro?vuelo:.15),B=t1+(cuatro?vuelo:.15),yb=y-p*vuelo
 for(const [s,g] of [[s1+vuelo,1],[s0-vuelo,-1]])k.hacia(w,'clay',c,[[A,yb,s],[B,yb,s],[cuatro?t1-q:B,y+e,m],[cuatro?t0+q:A,y+e,m]],0,a,g*e)
 if(cuatro)for(const [t,u,g] of [[A,t0+q,-1],[B,t1-q,1]])k.hacia(w,'clay',tono(c,.94),[[t,yb,s0-vuelo],[t,yb,s1+vuelo],[u,y+e,m]],g*e,a,0)
 else if(muro)for(const [t,g] of [[t0,-1],[t1,1]])k.hacia(w,mm,muro,[[t,y,s0],[t,y,s1],[t,y+e,m]],g,0,0)
 if(!k.n)return
 k.hacia(w,'solid','#5a4636',[[t0,y-.12,s1],[t1,y-.12,s1],[t1,yb+.02,s1+vuelo-.04],[t0,yb+.02,s1+vuelo-.04]],0,-1,0)
 k.panel(w,'clay',tono(c,.8),A,B,yb-.1,yb+.03,s1+vuelo)
 k.caja(w,'clay',tono(c,.9),cuatro?t0+q:A,cuatro?t1-q:B,y+e-.05,y+e+.1,m-.13,m+.13)
}
// Puertas, ventanas, balcones y locales sobre el plano de la fachada.
const VANO={p:[1.15,0,2.45],v:[1.1,.95,2.4],b:[1.15,.05,2.4],g:[2.7,0,2.6],l:[2.3,0,2.4],a:[2.1,0,2.9]}
const toldos=['#a8352f','#2f6b4a','#d3a02c','#35618c','#c9c4b6']
function vano(k,w,que,t,y,c,paso,i){
 let [a,y0,y1]=VANO[que];a=min(a,paso*.82);y0+=y;y1+=y
 const x0=t-a/2,x1=t+a/2,cristal=que==='v'&&!c.postigo
 if(!k.n){if(que==='a')k.lamina(w,'solid','#4a4f4c',medioPunto(t,a,y0,y1,4),.05);else k.panel(w,cristal?'glass':'solid',cristal?'#4b555a':c.hoja,x0,x1,y0,y1,.05);return}
 if(que==='a'){
  const p=medioPunto(t,a,y0,y1,8);k.lamina(w,'glass','#47535a',p,.04)
  k.moldura(w,PIEDRA,c.marco,[[x1+.16,y0],...arco(t,y1-a/2,a/2+.16,a/2+.16,0,180,8),[x0-.16,y0]],[[x1,y0],...arco(t,y1-a/2,a/2,a/2,0,180,8),[x0,y0]],0,.09,false,true)
  k.panel(w,'solid',c.hoja,x0,x1,y1-a/2-.05,y1-a/2+.05,.06);k.panel(w,'solid',c.hoja,t-.04,t+.04,y0,y1-.05,.06);return
 }
 if(que==='l'||que==='g'){
  k.panel(w,'solid',i%3&&!c.reja?'#8f8f88':c.hoja,x0,x1,y0,y1,.04);for(let j=1;j<5;j++)k.panel(w,'solid',c.reja?tono(c.hoja,1.5):'#6b6b66',x0,x1,y0+(y1-y0)*j/5-.02,y0+(y1-y0)*j/5+.02,.05)
  if(que==='l'){const g=toldos[floor(azar(t,y,c.f[0][0])*5)];k.hacia(w,'solid',g,[[x0-.1,y1+.45,.05],[x1+.1,y1+.45,.05],[x1+.1,y1,.95],[x0-.1,y1,.95]],0,1,1);k.panel(w,'solid',tono(g,.8),x0-.1,x1+.1,y1-.16,y1,.95)}
  return
 }
 k.panel(w,'solid',c.marco,x0-.12,x1+.12,que==='v'?y0-.12:y0,y1+.12,.03)
 if(cristal){
  k.panel(w,'glass','#4b555a',x0,x1,y0,y1,.05);k.panel(w,'solid',c.hoja,t-.035,t+.035,y0,y1,.065);k.panel(w,'solid',c.hoja,x0,x1,y0+(y1-y0)*.6,y0+(y1-y0)*.6+.06,.065)
  k.panel(w,PIEDRA,c.marco,x0-.2,x1+.2,y0-.2,y0-.1,.1)
 }else{
  k.panel(w,'solid',c.hoja,x0,x1,y0,y1,.05);k.panel(w,'solid',tono(c.hoja,.6),t-.015,t+.015,y0,y1,.06)
  for(const l of L)k.panel(w,'solid',tono(c.hoja,1.25),t+l*a/4-a*.16,t+l*a/4+a*.16,y0+(y1-y0)*.12,y0+(y1-y0)*.88,.058)
 }
 if(que==='b'){
  k.caja(w,'solid','#6b5a48',x0-.35,x1+.35,y0-.17,y0-.03,0,.72);const h=y0+.95
  for(const [p,q] of [[[x0-.33,.7],[x1+.33,.7]],[[x0-.33,.02],[x0-.33,.7]],[[x1+.33,.02],[x1+.33,.7]]]){k.vara(w,c.baranda??'#3a2c22',[p[0],h,p[1]],[q[0],h,q[1]],.03,3)}
  const N=round((a+.66)/.2);for(let j=0;j<=N;j++){const u=x0-.33+(a+.66)*j/N;k.panel(w,'solid',c.baranda??'#3a2c22',u-.018,u+.018,y0-.05,h,.7)}
 }
}
// Casa de pueblo: muros, zócalo, vanos con ritmo, alero y teja. corredor: galería de madera en el piso alto; portico: postes al frente.
// Hasta dónde baja el muro para que en ladera no quede en el aire.
const hondo=(k,w,l,F)=>min(-1.2,...[[-l,0],[l,0],[-l,-F],[l,-F]].map(q=>k.altura(...en(w,...q))-w.y-.5))
function casa(k,c){
 const {n}=k,w0=marcoDe(c),l=w0.l/2,y=k.cota(w0,w0.l,0)+.16,w={...w0,y},{fondo:F,h}=c,m=c.m??PIEDRA,pisos=c.pisos??(c.alto?2:1),alto=h/pisos,atras=c.portico?-1.9:c.corredor?-1.5:0,B=hondo(k,w,l,F)
 const v={...w,o:en(w,0,atras)}
 k.panel(v,m,c.c,-l,l,B,h,0)
 for(const g of L)k.hacia(w,m,tono(c.c,.97),[[g*l,B,-F],[g*l,B,atras],[g*l,h,atras],[g*l,h,-F]],g,0,0)
 k.hacia(w,m,tono(c.c,.92),[[-l,B,-F],[l,B,-F],[l,h,-F],[-l,h,-F]],0,0,-1)
 if(c.teja===null){k.hacia(w,PIEDRA,'#98958c',[[-l,h,-F],[l,h,-F],[l,h,0],[-l,h,0]],0,1,0);if(n)k.caja(w,m,tono(c.c,1.04),-l-.06,l+.06,h-.12,h+.35,-.12,.12)}
 else tejado(k,w,-l,l,-F,0,h,c.caballete??min(3.2,F*.24),c.teja??teja0,{cuatro:c.cub==='cuatro',muro:tono(c.c,.97),mm:m,vuelo:c.muro?.3:.55})
 if(c.zoc)k.panel(v,m,c.zoc[0],-l,l,B,c.zoc[1],.02)
 if(n&&c.franja)k.caja(v,m,c.franja,-l,l,alto-.12,alto+.1,0,.09)
 for(let q=0;q<pisos;q++){
  const r=q?c.alto:c.bajo,N=r.length;if(r==='-')continue
  for(let i=0;i<N;i++)if(r[i]!=='-')vano(k,v,r[i],-l+2*l*(i+.5)/N,q*alto+(q?.1:.02),c,2*l/N,i)
 }
 if(c.mural)mural(k,v,l,c.mural===2?alto*.72:h)
 if(c.columnas)for(let i=0;i<=c.alto.length;i++){const t=-l+.3+(2*l-.6)*i/c.alto.length;if(n)k.caja(w,m,c.columnas,t-.25,t+.25,0,h,0,.45);else k.panel(w,m,c.columnas,t-.25,t+.25,0,h,.3)}
 if(c.portico){
  k.hacia(w,'solid','#54402f',[[-l,h-.1,-1.9],[l,h-.1,-1.9],[l,h-.1,0],[-l,h-.1,0]],0,-1,0);k.hacia(w,PIEDRA,'#a3806c',[[-l,.12,-1.9],[l,.12,-1.9],[l,.12,0],[-l,.12,0]],0,1,0);k.panel(w,PIEDRA,'#8a6b59',-l,l,-1.2,.12,0)
  if(n){k.caja(w,'solid',c.portico,-l,l,h-.3,h-.08,-.2,0);for(let i=0,N=round(2*l/2.9);i<=N;i++){const t=-l+.12+(2*l-.24)*i/N;k.caja(w,'solid',c.portico,t-.09,t+.09,.12,h-.3,-.19,-.01,{fondo:true});k.hacia(w,'solid',c.portico,[[t-.45,h-.3,-.05],[t+.45,h-.3,-.05],[t,h-.75,-.05]],0,0,1)}}
 }
 if(c.corredor){
  const e=c.corredor;k.caja(w,'solid',e,-l,l,alto-.2,alto,-1.5,0,{bajo:true});k.panel(w,'solid',n?e:tono(e,1.3),-l,l,alto+.85,alto+.95,0);if(!n)return
  for(let i=0,N=round(2*l/.28);i<N;i++){const t=-l+2*l*(i+.5)/N;k.panel(w,'solid',e,t-.025,t+.025,alto,alto+.88,-.01)}
  for(let i=0,N=round(2*l/3.1);i<=N;i++){const t=-l+.1+(2*l-.2)*i/N;k.caja(w,'solid',e,t-.08,t+.08,0,h-.1,-.17,-.01,{fondo:true})}
 }
}
// Muro pintado de tramo en tramo: formas de color, sin firmas ni letras.
function mural(k,w,l,h){
 if(!k.n)return
 const N=round(2*l/7),tintas=['#2f7f93','#c65a2e','#d9b23a','#7d4f93','#3f8f5a','#c7cfd4','#9c2f4a','#4a6fb0']
 for(let i=0;i<N;i++){
  const a=-l+2*l*i/N+.25,b=-l+2*l*(i+1)/N-.25,c=(a+b)/2,z=q=>azar(i,q,l),T=q=>tintas[floor(z(q)*8)]
  k.panel(w,'solid',tono(T(1),.5),a,b,.35,h-.35,.03)
  const X=u=>max(a,min(b,u)),Y=v=>max(.4,min(h-.4,v)),D=b-a,que=i%3
  if(que===0){ // Rayos detrás de una figura redonda.
   const g0=z(2),cx=a+D*(.35+.3*z(3));for(let j=0;j<11;j++){const g=g0+j*PI/5.5,q=u=>[X(cx+cos(u)*D*.6),Y(h*.42+sin(u)*h*.62)];k.cara(w,'solid',j%2?'#c9ccc4':T(4),[[cx,h*.42],q(g),q(g+.2)],.04)}
   for(const [r,e] of [[.95,12],[.72,13],[.4,15]])k.lamina(w,'solid',T(e),arco(cx,h*.45,r*.85,r,0,360,11).slice(0,-1),.05+.012*(1-r))
  }else if(que===1){ // Letras de bomba: bloques inclinados que se pisan, con su sombra.
   const N=6;for(let j=0;j<N;j++){const u=a+D*(j+.12)/N,g=D/N*1.05,e=(z(j+3)-.5)*.7,y0=h*.2+z(j+9)*.25,y1=h*.78+z(j+15)*.3;for(const [o,c,f] of [[.1,'#15171f',.04],[0,T(4+j%2),.052]])k.lamina(w,'solid',c,[[u,y0],[u+g*.7,y0-.12],[u+g+e*.3,y0+.35],[u+g*.8,(y0+y1)/2],[u+g+e,y1-.1],[u+g*.3+e,y1+.12],[u-.1+e*.6,y1-.4]].map(([t,y])=>[X(t+o),Y(y-o)]),f)}
  }else for(let j=0;j<13;j++){ // Hojas y pájaros sueltos.
   const u=a+D*z(j+3),v=h*(.2+.62*z(j+17)),g=z(j+31)*2*PI,r=.5+.6*z(j+41),q=(e,d)=>[X(u+cos(g+e)*r*d),Y(v+sin(g+e)*r*d)]
   k.cara(w,'solid',T(j+4),[q(0,1.2),q(.7,.5),q(PI,.8),q(-.7,.5)],.04+j*.002)
  }
 }
}
// Recorta un anillo a la celda: cada una arma sólo su pedazo de plaza.
function recortar(r,id){
 const [i,j]=id.split('_').map(Number)
 for(const [e,v,g] of [[0,i*256-128,1],[0,i*256+128,-1],[1,j*256-243,1],[1,j*256+13,-1]]){
  const s=[];for(let q=0;q<r.length;q++){const a=r[q],b=r[(q+1)%r.length],A=(a[e]-v)*g,B=(b[e]-v)*g;if(A>=0)s.push(a);if(A*B<0){const t=A/(A-B);s.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}
  r=s;if(r.length<3)return []
 }
 return r
}
// Piso pegado al relieve. paso: lado más largo de cada cara.
function* piso(k,s,r,h,c,m,paso){
 const {T,b}=k
 for(const q of T.ShapeUtils.triangulateShape(r.map(p=>new T.Vector2(...p)),[])){
  let t=q.map(i=>r[i]);if((t[1][0]-t[0][0])*(t[2][1]-t[0][1])-(t[1][1]-t[0][1])*(t[2][0]-t[0][0])>0)t.reverse()
  const cola=[t];let u=0
  while(cola.length){
   const p=cola.pop(),d=p.map((a,i)=>hypot(a[0]-p[(i+1)%3][0],a[1]-p[(i+1)%3][1])),j=d.indexOf(max(...d))
   if(d[j]>paso){const A=p[j],B=p[(j+1)%3],C=p[(j+2)%3],M=[(A[0]+B[0])/2,(A[1]+B[1])/2];cola.push([A,M,C],[M,B,C]);continue}
   b.face(m,p.map(a=>[a[0],h+s.cota(a),a[1]]),c,p.flatMap(([x,z])=>m==='grass'?[x%63/6.3,z%63/6.3]:[(x%32)/2,(z%32)/2]))
   if(++u%60===0)yield
  }
 }
}
function borde(k,s,r,h0,h1,c,id,ancho=0,tapa=tono(c,1.1)){
 for(let i=0;i<r.length;i++){
  const a=r[i],b=r[(i+1)%r.length],l=hypot(b[0]-a[0],b[1]-a[1]),N=max(1,ceil(l/8))
  for(let j=0;j<N;j++){
   const p=[0,1].map(e=>a[e]+(b[e]-a[e])*j/N),q=[0,1].map(e=>a[e]+(b[e]-a[e])*(j+1)/N);if(celdaDe([(p[0]+q[0])/2,(p[1]+q[1])/2])!==id)continue
   const w=frente(p,q);w.y=0;const g=dentro(r,...en(w,0,.3))?-1:1,A=k.altura(...p)+s.cota(p),B=k.altura(...q)+s.cota(q),H=w.l/2
   k.hacia(w,PIEDRA,c,[[-H,A+h0,g*ancho],[H,B+h0,g*ancho],[H,B+h1,g*ancho],[-H,A+h1,g*ancho]],0,0,g)
   if(ancho)k.hacia(w,PIEDRA,tapa,[[-H,A+h1,-.02*g],[H,B+h1,-.02*g],[H,B+h1,g*ancho],[-H,A+h1,g*ancho]],0,1,0)
  }
 }
}
// Junta de ladrillo entre losas de forma suelta: una colmena con los vértices corridos.
function juntas(p){
 const g=p.juntas;if(!g)return []
 const r=p.plaza,o=[r[0][0],r[0][1]],l=[],v=(i,j)=>[o[0]+i*g*.866+(azar(i,j)-.5)*g*.5,o[1]+(j*1.5+(i&1?.75:.25)*(j&1?-1:1))*g*.5+(azar(j,i)-.5)*g*.4]
 for(let i=-14;i<15;i++)for(let j=-22;j<23;j++)for(const [a,b] of [[i+1,j],...((i+j)&1?[[i,j+1]]:[])]){const A=v(i,j),B=v(a,b);if(dentro(r,...A)&&dentro(r,...B))l.push([A,B,.3,'#a8705f'])}
 return l
}
// Cerquilla baja de tubo y malla alrededor de un prado.
function cerquilla(k,r,c,id){
 for(let i=0;i<r.length;i++){
  const w={...frente(r[i],r[(i+1)%r.length])},N=max(1,round(w.l/3));if(celdaDe(w.o)!==id)continue
  w.y=0;const y=t=>k.altura(...en(w,t))+PISO
  for(let j=0;j<N;j++){const a=-w.l/2+w.l*j/N,b=a+w.l/N;k.vara(w,c,[a,y(a),0],[a,y(a)+.62,0],.03,4);k.vara(w,c,[a,y(a)+.58,0],[b,y(b)+.58,0],.02,3);k.vara(w,c,[a,y(a)+.3,0],[b,y(b)+.3,0],.012,3)}
 }
}
function* plaza(k,s,p,id){
 const paso=k.n?7.8:k.lejos?40:18,r=recortar(p.plaza,id),B={o:[0,0],d:[1,0],n:[0,1],y:0}
 if(r.length)yield* piso(k,s,r,PISO,p.color,p.material??'pavers',paso)
 for(const [q,c] of p.panos??[]){const e=recortar(q,id);if(e.length&&!k.lejos)yield* piso(k,s,e,PISO+.012,c,'paving',paso)}
 if(k.n)for(const [a,c,l,tinta='#9aa39d'] of [...p.franjas??[],...juntas(p)]){const w=frente(a,c),N=ceil(w.l/8);for(let i=0;i<N;i++){const e=t=>-w.l/2+w.l*t/N,g=recortar(hoja(w,e(i),e(i+1),-l/2,l/2),id);if(g.length)yield* piso(k,s,g,PISO+.02,tinta,'paving',9)}}
 if(!k.lejos)for(const q of p.prados??[]){const e=recortar(q,id);if(!e.length)continue;const [h,tinta,tapa]=p.bordillo??[.12,'#a39c8c'];yield* piso(k,s,e,PISO+h-.07,'#8fbd83','grass',paso);if(k.n||h>.3)borde(k,s,q,PISO-.06,PISO+h,tinta,id,h>.3?.3:.14,tapa);if(k.n){;if(p.cerca)cerquilla(k,q,p.cerca,id)}}
 if(!k.lejos)borde(k,s,p.plaza,-.1,PISO,'#8f8a7d',id)
 yield
 if(k.lejos)return
 const aqui=q=>celdaDe(q)===id,pie=(x,z,a=0)=>({o:[x,z],d:[cos(a),sin(a)],n:[-sin(a),cos(a)],y:k.altura(x,z)+PISO})
 for(const q of p.faroles)if(aqui(q))farol(k,pie(...q,azar(...q)*3),p.farol??'#2d6b4e')
 yield
 if(!k.n)return
 for(const q of p.bancas)if(aqui(q))banca(k,pie(...q),p.banca)
 for(const [x,z] of p.canecas??[])if(aqui([x,z])){const w=pie(x,z);k.revolucion([x,z],w.y,[[.2,.15],[.24,.95],[.27,1],[.02,1.02]],7,'solid','#2f6148');k.vara(w,'#2a4a3a',[0,0,0],[0,.2,0],.04,4)}
 for(const [x,z] of p.bolardos??[])if(aqui([x,z]))k.revolucion([x,z],k.altura(x,z)+PISO-.02,p.bolardo==='piedra'?[[.17,0],[.17,.55],[.19,.6],[.19,.68],[.1,.82],[.01,.85]]:[[.13,0],[.25,.6],[.25,.66],[.02,.67]],7,'solid',p.bolardo==='piedra'?'#77756c':'#2c6a4a')
 yield
 for(const [x,z,R] of p.materas??[])if(aqui([x,z]))matera(k,x,z,R)
 for(const [x,z,R,c] of p.alcorques??[])if(aqui([x,z])){const y=k.altura(x,z)+PISO;k.revolucion([x,z],y,[[R,-.1],[R,.42],[R-.28,.42]],10,PIEDRA,(i,j)=>j?tono(c,1.15):c);k.revolucion([x,z],y,[[R-.28,.36],[.01,.4]],8,'grass','#7fae72')}
 yield
}
// Farol de dos brazos en tubo de hierro.
function farol(k,w,c){
 if(!k.n){k.panel(w,'solid',c,-.07,.07,0,4.6,0);return}
 k.revolucion(w.o,w.y,[[.2,0],[.17,.7],[.09,.8],[.07,4.9],[.1,5],[.02,5.25]],6,'solid',c);k.vara(w,c,[-.85,4.3,0],[.85,4.3,0],.035,4)
 for(const l of L){k.vara(w,c,[0,3.7,0],[l*.6,4.3,0],.025,3);k.revolucion(en(w,l*.85,0),w.y,[[.1,4.18],[.27,4.42],[.29,4.5],[.05,4.66]],7,'solid',j=>j%2?'#d9d6c6':'#cbc8b8')}
}
function banca(k,w,estilo){
 if(estilo==='concreto'){ // Losa pintada sobre dos apoyos.
  const c=azar(...w.o)<.5?'#b43a34':'#33548c';k.caja(w,PIEDRA,c,-.95,.95,.4,.5,-.24,.24,{bajo:true,fondo:true});for(const l of L)k.caja(w,PIEDRA,tono(c,.8),l*.68-.1,l*.68+.1,-.05,.4,-.2,.2,{fondo:true});return
 }
 const m='#7a5133',h='#2e3a35'
 for(let i=0;i<3;i++)k.caja(w,'solid',m,-.88,.88,.42,.46,-.2+i*.16,-.07+i*.16,{bajo:true,fondo:true})
 for(let i=0;i<2;i++)k.caja(w,'solid',m,-.88,.88,.6+i*.17,.72+i*.17,-.3,-.26,{fondo:true})
 for(const l of L){k.caja(w,'solid',h,l*.66-.04,l*.66+.04,-.05,.42,-.22,.24,{fondo:true});k.caja(w,'solid',h,l*.66-.04,l*.66+.04,.42,.9,-.33,-.29,{fondo:true})}
}
// Ruedo de piedra con flores.
function matera(k,x,z,R){
 const y=k.altura(x,z)+PISO;k.revolucion([x,z],y,[[R,0],[R*.96,.32],[R*.8,.34]],10,PIEDRA,i=>i&1?'#a29a86':'#8f8773');k.revolucion([x,z],y,[[R*.8,.32],[.01,.4]],8,'solid','#4d5a35')
 for(let i=0;i<14;i++){const a=i*2.4,r=R*.72*Math.sqrt((i+.5)/14),p=[x+cos(a)*r,z+sin(a)*r];k.revolucion(p,y+.33,[[.02,0],[.2,.22],[.12,.42],[.01,.5]],5,'solid',i%3?'#5c7a42':'#b33a48',{giro:a})}
}
// Muro que se ve por los dos lados, con vanos pasantes (espadañas).
function calado(k,w,c,p,s0,s1,huecos,m=PIEDRA){
 k.relieve(w,m,c,p,s0,s1,huecos);const f={o:en(w,0,s0),d:w.d.map(v=>-v),n:w.n.map(v=>-v),y:w.y},e=q=>q.map(([t,y])=>[-t,y]).reverse()
 k.lamina(f,m,c,e(p),0,huecos.map(e))
}
const campana=(k,w,t,y,s,r)=>{if(!k.n)return;k.revolucion(en(w,t,s),w.y+y,[[r,0],[r*.72,r*.35],[r*.55,r*1.1],[.02,r*1.45]],8,'solid','#4a4334')}
function cruz(k,w,t,y,s,h,c='#3a3c3b'){k.vara(w,c,[t,y,s],[t,y+h,s],.035,4);k.vara(w,c,[t-h*.28,y+h*.66,s],[t+h*.28,y+h*.66,s],.03,4)}
// Cornisa cuadrada alrededor de una torre de medio lado m.
const faja=(k,w,t,s,m,y,h,v,c)=>k.cornisa(w,PIEDRA,c,[[t-m,s-m],[t-m,s+m],[t+m,s+m],[t+m,s-m]],k.n?[[0,y],[v*.4,y+h*.35],[v,y+h*.55],[v,y+h*.9],[-.2,y+h]]:[[0,y],[v,y+h*.6],[-.2,y+h]],true)
const cara=(w,t,s,m,q)=>{const f={...girado(w,t,s,q),y:w.y};f.o=en(f,0,m);return f}

// ---------- Fontibón: catedral de Santiago Apóstol ----------
function* iglesiaFontibon(k,p){
 const {n}=k,w={...frente(...p.iglesia.f),y:0};w.y=k.cota(w,w.l,1)+.17
 const b='#eeece5',o='#c0a67a',O='#a88e64',g='#8f8169',P='#5a201c',H=w.l/2,F=p.iglesia.largo,E=-.45
 // Nave: caballete corrido hacia la torre, como lo muestra el hastial.
 const ej=-.5,ya=4.95,yc=8.35,z0=-F,z1=-.45
 for(const [t,l] of [[-H,-1],[H,1]]){
  k.hacia(w,PIEDRA,b,[[t,-1.6,z0],[t,-1.6,l<0?-4:0],[t,ya,l<0?-4:0],[t,ya,z0]],l,0,0)
  k.hacia(w,'clay',teja0,[[ej,yc,z0-.3],[ej,yc,z1],[t+l*.5,ya-.2,z1],[t+l*.5,ya-.2,z0-.3]],l*3.4,abs(t-ej),0)
 }
 k.hacia(w,PIEDRA,tono(b,.93),[[-H,-1.6,z0],[H,-1.6,z0],[H,ya,z0],[-H,ya,z0]],0,0,-1);k.hacia(w,PIEDRA,tono(b,.93),[[-H,ya,z0],[H,ya,z0],[ej,yc,z0]],0,0,-1)
 if(n){
  k.caja(w,'clay',tono(teja0,.88),ej-.15,ej+.15,yc-.06,yc+.12,z0,z1)
  for(const [t,l] of [[-H,-1],[H,1]]){const f={...girado(w,t,-F/2,l<0?3:1),y:w.y},m=F/2;k.panel(f,PIEDRA,g,-m,m,-1.6,.5,.03);for(let i=0;i<6;i++){const u=-m+2*m*(i+.7)/6.4;k.panel(f,PIEDRA,o,u-.55,u+.55,2.75,4.05,.02);k.panel(f,'glass','#4a5358',u-.42,u+.42,2.9,3.9,.04)}}
 }
 yield
 // Fachada en un solo paño.
 const muro=[[-H,-1.6],[H,-1.6],[8.05,6.55],[4.7,6.55],[4.7,6.65],[3.5,7.1],[E,8.85],[-4.35,7.15],[-H,7.2]]
 const puerta=medioPunto(E,2.3,.02,3.25,n?12:6),alta=rect(E-.8,E+.8,4.95,6.95),nicho=medioPunto(2.72,.68,1.7,3.2,8)
 const reb=(t,a,y0,y1)=>[[t-a/2,y0],[t+a/2,y0],[t+a/2,y1-.22],[t+a*.25,y1],[t-a*.25,y1],[t-a/2,y1-.22]],vent=[-6.45,6.2].map(t=>reb(t,1.5,3.1,5.1))
 k.lamina(w,PIEDRA,b,muro,0,n?[puerta,alta,nicho,...vent]:[])
 if(!n){if(!k.lejos){k.lamina(w,'solid',P,puerta,.05);k.panel(w,PIEDRA,o,E-2.35,E-1.2,0,4.4,.12);k.panel(w,PIEDRA,o,E+1.2,E+2.35,0,4.4,.12);k.panel(w,PIEDRA,o,E-2.35,E+2.35,3.3,4.6,.14);k.panel(w,'glass','#3b3432',E-.8,E+.8,4.95,6.95,.05);for(const q of vent)k.lamina(w,'glass','#4b3634',q,.05)}}
 else{
  for(const l of L)k.caja(w,PIEDRA,g,l<0?-H:E+2.4,l<0?E-2.4:H,-1.6,.5,0,.12)
  // Puerta de dos hojas con clavos dorados.
  k.vano(w,puerta,-.7,0,PIEDRA,o,'solid',P);k.panel(w,'solid',tono(P,.6),E-.02,E+.02,0,3.2,-.68)
  for(const l of L)for(let i=0;i<5;i++)for(let j=0;j<3;j++){const t=E+l*(.25+j*.3),y=.35+i*.5;if(hypot(t-E,max(0,y-2.1))<1.05)k.panel(w,'solid','#b8934a',t-.045,t+.045,y,y+.09,-.67)}
  k.arquivolta(w,PIEDRA,O,E,2.1,1.15,1.45,0,.22)
  for(const l of L){
   for(const [u,a] of [[1.62,.5],[2.12,.42]])k.pilastra(w,E+l*u,a,.02,3.95,0,u<2?.34:.22,o,{cap:.35,estrias:u<2})
   k.relieve(w,PIEDRA,O,[[l*.55,3.62],[l*1.3,3.62],[l*1.3,2.75],[l*1.05,3.2]].map(([a,q])=>[E+a,q]),0,.1)
   // Volutas partidas a los lados de la ventana del coro.
   k.relieve(w,PIEDRA,o,[[.95,4.72],[2.2,4.72],[2.15,5.0],[1.75,5.2],[1.5,5.1],[1.3,5.75],[1.08,6.2],[.95,6.2]].map(([a,q])=>[E+l*a,q]),0,.28)
   k.relieve(w,PIEDRA,O,arco(E+l*1.86,5.05,.24,.24,0,360,8).slice(0,-1),.28,.36)
  }
  k.cornisa(w,PIEDRA,[o,g,o,g,g],[[E-2.4,0],[E-2.4,.34],[E+2.4,.34],[E+2.4,0]],[[0,3.95],[0,4.3],[.12,4.38],[.12,4.48],[.32,4.66],[-.3,4.74]]);k.panel(w,PIEDRA,o,E-1.35,E+1.35,3.62,3.98,.24)
  k.vano(w,alta,-.35,0,PIEDRA,o,'glass','#352a28');k.moldura(w,PIEDRA,o,[[E+1.05,4.8],[E+1.05,7.0],[E+.5,7.28],[E-.5,7.28],[E-1.05,7.0],[E-1.05,4.8]],[[E+.8,4.95],[E+.8,6.95],[E+.4,6.95],[E-.4,6.95],[E-.8,6.95],[E-.8,4.95]],0,.2)
  k.vano(w,nicho,-.4,0,PIEDRA,'#d9d2c0',PIEDRA,'#cfc8b6');k.estatua(w,2.72,-.18,1.78,1.15,'#a79f8c');k.relieve(w,PIEDRA,o,[[2.3,1.7],[3.14,1.7],[2.9,1.45],[2.72,1.25],[2.54,1.45]].reverse(),0,.25)
  yield
  for(const [i,q] of vent.entries()){const t=[-6.45,6.2][i];k.vano(w,q,-.3,0,PIEDRA,'#d9d6cc','solid','#4b2422');for(const u of [-.4,0,.4])k.panel(w,'solid','#241c1a',t+u-.02,t+u+.02,3.1,5.05,-.05);for(let j=1;j<6;j++)k.panel(w,'solid','#241c1a',t-.75,t+.75,3.1+j*.33,3.14+j*.33,-.05);k.caja(w,PIEDRA,g,t-.85,t+.85,3,3.1,0,.1)}
  k.caja(w,PIEDRA,'#c0a070',7,7.8,1.6,2.3,0,.05);k.caja(w,PIEDRA,'#c9b48a',E-3.4,E-2.95,2,2.7,0,.05)
 }
 yield
 // Filete de piedra y remate del hastial.
 for(const [a,c] of [[[-4.35,7.15],[E,8.85]],[[E,8.85],[3.5,7.1]],[[3.5,7.1],[4.7,6.6]]]){k.hacia(w,'clay','#7c5344',[[a[0],a[1]+.12,-.5],[c[0],c[1]+.12,-.5],[c[0],c[1]+.12,.16],[a[0],a[1]+.12,.16]],a[1]-c[1],abs(c[0]-a[0]),0);if(n)k.cara(w,'clay','#7c5344',[[a[0],a[1]-.1],[c[0],c[1]-.1],[c[0],c[1]+.12],[a[0],a[1]+.12]],.16)}
 if(n){k.relieve(w,PIEDRA,g,[[-.75,8.75],[.75,8.75],[.55,9.05],[.2,9.12],[.13,9.5],[0,9.95],[-.13,9.5],[-.2,9.12],[-.55,9.05]].map(([a,y])=>[E+a,y]),-.35,.1)}
 // Torre de tres cuerpos con reloj y media naranja.
 const T0=-H+2.12,S0=-2.12,M=2.12
 for(let q=1;q<4;q++)if(q!==1||n)k.panel(cara(w,T0,S0,M,q),PIEDRA,b,-M,M,q===3?-1.6:4,7.2,0)
 faja(k,w,T0,S0,M,7.1,.22,.12,g)
 const cuerpo=(m,y0,y1,vanos,pil)=>{for(let q=0;q<4;q++){const f=cara(w,T0,S0,m,q);k.lamina(f,PIEDRA,b,rect(-m,m,y0,y1),0,n?vanos:[]);if(!n){if(!k.lejos)for(const v of vanos)k.lamina(f,'solid','#4a4640',v,.04);continue}
  for(const v of vanos)k.vano(f,v,-.45,0,PIEDRA,o,'solid','#3a3733');for(const l of L)k.pilastra(f,l*(m-pil/2),pil,y0,y1,0,.13,o,{estrias:false,cap:.28})}}
 cuerpo(1.98,7.3,10.1,[medioPunto(0,1.05,7.85,9.5,n?8:4)],.62);faja(k,w,T0,S0,1.98,10,.45,.38,g);yield
 if(n)for(let q=0;q<4;q++){const f=cara(w,T0,S0,1.98,q);k.caja(f,PIEDRA,o,-.7,.7,7.65,7.8,0,.14);k.reja(f,[-.5,-.1],[.5,-.1],{y:7.85,alto:.7,paso:.14,c:'#2c2a28',poste:1,punta:0});k.moldura(f,PIEDRA,o,arco(0,8.98,.74,.74,0,180,8),arco(0,8.98,.53,.53,0,180,8),0,.09,false,true)}
 cuerpo(1.88,10.4,12.75,[medioPunto(0,.72,10.85,12.3,n?8:4),...L.map(l=>medioPunto(l*.92,.5,10.85,12.1,n?6:3))],.5);faja(k,w,T0,S0,1.88,12.65,.45,.4,g);if(n)for(let q=0;q<4;q++)campana(k,cara(w,T0,S0,1.88,q),0,11.3,-.2,.27)
 yield
 for(let q=0;q<4;q++){const f=cara(w,T0,S0,1.3,q);k.panel(f,PIEDRA,b,-1.3,1.3,13.1,14.85,0);if(!k.lejos&&q<4)k.reloj(f,0,14,.53,.06,{aro:'#6b5a49'});if(n)for(const l of L){k.pilastra(f,l*1.14,.32,13.1,14.8,0,.1,o,{estrias:false,cap:.2});k.relieve(f,PIEDRA,g,[[l*1.35,13.1],[l*1.95,13.1],[l*1.85,13.5],[l*1.55,13.7],[l*1.45,14.2],[l*1.35,14.2]],-1.4,-1.2)}}
 faja(k,w,T0,S0,1.3,14.75,.3,.28,g);const c=en(w,T0,S0)
 k.revolucion(c,w.y,n?[[1.2,15],[1.18,15.25],[1.02,15.65],[.7,15.98],[.3,16.12],[.01,16.16]]:[[1.2,15],[.85,15.8],[.01,16.15]],n?16:6,PIEDRA,'#dedcd3');if(!k.lejos){k.vara(w,'#2f3133',[T0,16.1,S0],[T0,18.2,S0],.03,4);k.vara(w,'#2f3133',[T0-.45,17.5,S0],[T0+.45,17.5,S0],.025,4)}
 yield
 // Espadaña de piedra, con tres campanas y remate curvo.
 const X=6.37,e0=-1.15,e1=-.05
 k.caja(w,PIEDRA,b,X-1.68,X+1.62,5,6.55,-1.3,0,{fondo:true});k.cornisa(w,PIEDRA,g,[[X-1.68,-1.3],[X-1.68,0],[X+1.62,0],[X+1.62,-1.3]],[[0,6.5],[.12,6.62],[.2,6.85],[.2,6.98],[-.3,7]],true)
 const arcos=[-1,0,1].map(i=>medioPunto(X+i*1.02,.62,7.2,8.45,n?8:4)),uno=medioPunto(X,.6,9.05,10,n?8:4)
 if(k.lejos)k.caja(w,PIEDRA,o,X-1.55,X+1.55,7,9,e0,e1,{fondo:true});else calado(k,w,o,rect(X-1.6,X+1.6,7,8.72),e0,e1,arcos)
 k.cornisa(w,PIEDRA,g,[[X-1.6,e0],[X-1.6,e1],[X+1.6,e1],[X+1.6,e0]],[[0,8.65],[.16,8.8],[.16,8.92],[-.3,8.95]],true)
 if(!k.lejos)calado(k,w,o,[[X-1.12,8.9],[X+1.12,8.9],[X+1.0,10.1],[X+.62,10.28],[X+.4,10.6],[X,10.72],[X-.4,10.6],[X-.62,10.28],[X-1.0,10.1]],e0+.1,e1-.1,[uno])
 if(n){for(const i of [-1,0,1])campana(k,w,X+i*1.02,7.6,-.6,.24);k.hacia(w,PIEDRA,g,[[X-1.3,10.1,-.9],[X+1.3,10.1,-.9],[X+1.3,10.1,.05],[X-1.3,10.1,.05]],0,1,0);k.vara(w,'#2a2b2b',[X,10.7,-.6],[X,12.8,-.6],.03,4);for(const [u,v] of [[0,.5],[.35,.35],[.5,0],[.35,-.35]])k.vara(w,'#2a2b2b',[X-u,11.95-v,-.6],[X+u,11.95+v,-.6],.02,3)}
 yield
 // Reja del jardín, sobre zócalo rojo y con machones de teja.
 if(p.reja&&!k.lejos){
  const f={...frente(...p.reja)},R=f.l/2;f.y=k.cota(f,f.l)+.16;k.caja(f,PIEDRA,'#7a3a2e',-R,R,-.6,.42,-.13,.13,{fondo:true})
  if(!n)k.panel(f,'solid','#5b5f5a',-R,R,1.6,1.7,0)
  for(let i=0;i<=4;i++){const t=-R+.35+(2*R-.7)*i/4;k.caja(f,PIEDRA,b,t-.32,t+.32,-.6,2.35,-.3,.3,{fondo:true});if(n)for(const l of L)k.hacia(f,'clay',teja0,[[t-.45,2.6,0],[t+.45,2.6,0],[t+.45,2.33,l*.45],[t-.45,2.33,l*.45]],0,1,l*.6)
   if(i<4&&n)k.reja(f,[t+.32,0],[-R+.35+(2*R-.7)*(i+1)/4-.32,0],{y:.4,alto:1.45,c:'#23211f',paso:.15,poste:9})}
 }
 yield
}

// ---------- Bosa: San Bernardino ----------
function* iglesiaBosa(k,p){
 const {n}=k,w={...frente(...p.iglesia.f),y:0};w.y=k.cota(w,w.l,1)+.16
 const b='#efede6',r='#7c3a2c',V='#1d3227',H=w.l/2,F=p.iglesia.largo,A=-2.4,t0=-4.2,C=1.42,ya=4.45,yc=7.75,m=H-C
 // Nave con el techo volado sobre el atrio.
 for(const [t,l] of [[t0,-1],[H,1]]){k.hacia(w,PIEDRA,b,[[t,-1.6,-F],[t,-1.6,l>0?-.25:A],[t,ya,l>0?-.25:A],[t,ya,-F]],l,0,0);if(!k.lejos)k.hacia(w,PIEDRA,r,[[t+l*.02,-1.6,-F],[t+l*.02,-1.6,l>0?-.25:A],[t+l*.02,.5,l>0?-.25:A],[t+l*.02,.5,-F]],l,0,0)}
 k.hacia(w,PIEDRA,tono(b,.93),[[t0,-1.6,-F],[H,-1.6,-F],[H,ya,-F],[t0,ya,-F]],0,0,-1);k.hacia(w,PIEDRA,tono(b,.93),[[t0,ya,-F],[H,ya,-F],[C,yc,-F]],0,0,-1)
 const q=(yc-ya)/m,e=.45
 for(const l of L){
  k.hacia(w,'clay',teja0,[[C,yc,-F-.3],[C,yc,.55],[C+l*(m+e),ya-q*e,.55],[C+l*(m+e),ya-q*e,-F-.3]],l*q,1,0)
  if(n){ // Artesón del alero, canes y borde de teja.
   k.hacia(w,'solid','#4b3527',[[C,yc-.14,A],[C,yc-.14,.5],[C+l*(m+e),ya-q*e-.14,.5],[C+l*(m+e),ya-q*e-.14,A]],-l*q,-1,0)
   k.cara(w,'clay',tono(teja0,.8),[[C,yc+.06],[C+l*(m+e),ya-q*e+.06],[C+l*(m+e),ya-q*e-.16],[C,yc-.16]],.55)
   for(let i=0;i<5;i++){const u=.12+i*.21,t=C+l*(m+e)*u,y=yc-(yc-ya+q*e)*u;k.caja(w,'solid','#3c2a1f',t-.08,t+.08,y-.36,y-.15,A,.42,{bajo:true})}
   for(let i=0;i<9;i++){const s=A-1-(F+A-2)*i/8.2;k.caja(w,'solid','#3c2a1f',C+l*(m+.02)-.06,C+l*(m+.02)+.06,ya-.3,ya-.12,s-.09,s+.09,{bajo:true})}
  }
 }
 if(n)k.caja(w,'clay',tono(teja0,.88),C-.15,C+.15,yc-.05,yc+.12,-F,.5)
 yield
 // Fachada al fondo del atrio, con portada, hornacina y farol.
 const puerta=medioPunto(C,1.7,.04,3.25,n?10:5),f={...w,o:en(w,0,A)},nicho=medioPunto(C,.62,4.95,6.05,8)
 k.lamina(f,PIEDRA,b,[[t0,-1.6],[H,-1.6],[H,ya],[C,yc-.12],[t0,ya]],0,n?[puerta,nicho]:[])
 if(!n){if(!k.lejos)k.lamina(f,'solid',V,puerta,.05)}
 else{
  k.vano(f,puerta,-.6,0,PIEDRA,b,'solid',V);k.panel(f,'solid','#0f1b15',C-.02,C+.02,0,3.2,-.57);for(const l of L)for(let i=0;i<4;i++)k.panel(f,'solid',tono(V,1.4),C+l*.42-.28,C+l*.42+.28,.25+i*.58,.68+i*.58,-.57)
  k.arquivolta(f,PIEDRA,tono(b,1.04),C,2.4,.85,1.12,0,.12);for(const l of L){k.caja(f,PIEDRA,b,C+l*1.05-.24,C+l*1.05+.24,0,2.3,0,.1);k.caja(f,PIEDRA,b,C+l*1.05-.36,C+l*1.05+.36,2.28,2.46,0,.18,{bajo:true});k.caja(f,PIEDRA,b,C+l*1.95-.08,C+l*1.95+.08,2.4,4.3,0,.07)}
  k.caja(f,PIEDRA,tono(b,.98),C-2.15,C+2.15,4.3,4.42,0,.2,{bajo:true});k.caja(f,PIEDRA,b,C-2.25,C+2.25,4.42,4.56,0,.3,{bajo:true})
  k.vano(f,nicho,-.3,0,PIEDRA,b,PIEDRA,tono(b,.8));for(const l of L)k.caja(f,PIEDRA,b,C+l*.62-.13,C+l*.62+.13,4.6,6.15,0,.1);k.relieve(f,PIEDRA,b,[[C-1.05,6.15],[C+1.05,6.15],[C+1.05,6.3],[C,6.75],[C-1.05,6.3]],0,.16)
  // Farol colgado y carteleras.
  k.vara(f,'#26241f',[C+2.9,4.3,.05],[C+2.9,4.3,.75],.025,4);k.caja(f,'solid','#2a2822',C+2.74,C+3.06,3.55,4.15,.6,.9,{bajo:true,fondo:true});k.caja(f,'glass','#d9c07a',C+2.77,C+3.03,3.62,4.05,.58,.92)
  for(const t of [-3.3,6.2])k.caja(f,'solid','#4a3626',t-.42,t+.42,1.1,2.3,0,.07,{bajo:true});for(const t of [-3.3,6.2])k.panel(f,'solid','#cfc7b2',t-.34,t+.34,1.18,2.22,.08)
  k.panel(f,PIEDRA,r,t0,C-1,-1.6,.5,.02);k.panel(f,PIEDRA,r,C+1,H,-1.6,.5,.02)
 }
 // Reja del atrio sobre zócalo, abierta frente a la puerta.
 if(!k.lejos)for(const [a,c] of [[t0,C-1.1],[C+1.1,H]]){k.caja(w,PIEDRA,r,a,c,-1,.4,-.14,.1,{fondo:true});if(n)k.reja(w,[a,0],[c,0],{y:.38,alto:1.35,c:'#1f2422',paso:.14,poste:2.2})}
 if(n)k.hacia(w,PIEDRA,'#a58374',[[t0,.12,A],[H,.12,A],[H,.12,.05],[t0,.12,.05]],0,1,0)
 yield
 // Torre-espadaña de tres cuerpos, con veleta de paloma.
 const T0=-H+1.42,S0=-1.42
 const cuerpo=(M,y0,y1,vanos,D=M)=>{const v=vanos.map(([t,a,h0,h1])=>medioPunto(T0+t,a,h0,h1,n?8:4)),s1=S0+D,s0=S0-D
  if(vanos.length&&!k.lejos)calado(k,w,b,rect(T0-M,T0+M,y0,y1),s0,s1,v);else{k.panel(w,PIEDRA,b,T0-M,T0+M,y0,y1,s1);k.hacia(w,PIEDRA,b,[[T0-M,y0,s0],[T0+M,y0,s0],[T0+M,y1,s0],[T0-M,y1,s0]],0,0,-1);for(const l of L)k.hacia(w,PIEDRA,b,[[T0+l*M,y0,s0],[T0+l*M,y0,s1],[T0+l*M,y1,s1],[T0+l*M,y1,s0]],l,0,0)}
  if(!k.lejos){k.cornisa(w,PIEDRA,tono(b,.96),[[T0-M,s0],[T0-M,s1],[T0+M,s1],[T0+M,s0]],[[0,y1-.12],[.14,y1-.02],[.14,y1+.1],[-.4,y1+.12]],true)}else k.tapa(w,PIEDRA,b,[[T0-M,s0],[T0+M,s0],[T0+M,s1],[T0-M,s1]],y1)
  if(n)for(const [i,q] of v.entries()){k.moldura(w,PIEDRA,b,arco(q[0][0]+vanos[i][1]/2,q[3][1],vanos[i][1]/2+.16,vanos[i][1]/2+.16,0,180,8),arco(q[0][0]+vanos[i][1]/2,q[3][1],vanos[i][1]/2,vanos[i][1]/2,0,180,8),s1,s1+.07,false,true);campana(k,w,q[0][0]+vanos[i][1]/2,vanos[i][2]+.55,S0,.24)}}
 cuerpo(1.42,-1.6,5.25,[]);cuerpo(1.36,5.35,7.3,[[-.58,.66,5.5,6.95],[.58,.66,5.5,6.95]],.8);cuerpo(1.02,7.4,9,[[0,.78,7.5,8.75]],.62)
 if(!k.lejos){
  k.panel(w,PIEDRA,r,-H,-H+2.84,-1.6,.5,.02)
  k.relieve(w,PIEDRA,b,[[-.72,9.1],[.72,9.1],[.72,9.55],[.42,9.62],[.3,9.85],[-.3,9.85],[-.42,9.62],[-.72,9.55]].map(([a,y])=>[T0+a,y]),S0-.35,S0+.35);k.hacia(w,PIEDRA,b,[[T0-.72,9.1,S0-.35],[T0+.72,9.1,S0-.35],[T0+.72,9.8,S0-.35],[T0-.72,9.8,S0-.35]],0,0,-1)
 }
 if(n){
  for(const [M,y] of [[1.2,7.42],[.88,9.12]])for(const l of L)k.caja(w,PIEDRA,'#6a5d4c',T0+l*M-.13,T0+l*M+.13,y,y+.3,S0-.2,S0+.2,{fondo:true})
  k.vara(w,'#2a2725',[T0,9.8,S0],[T0,11.5,S0],.025,4);k.vara(w,'#2a2725',[T0-.32,10.5,S0],[T0+.32,10.5,S0],.018,3);k.cara(w,'solid','#a5492c',[[T0-.42,10.95],[T0-.12,10.8],[T0-.12,11.1]],S0);k.revolucion(en(w,T0,S0),w.y+9.82,[[.1,0],[.13,.1],[.01,.24]],6,'solid','#2a2725')
  for(const g of [1,-1])k.hacia(w,'solid','#2a2725',[[T0-.28,11.45,S0+g*.01],[T0+.26,11.5,S0+g*.01],[T0+.1,11.72,S0+g*.01],[T0-.05,11.95,S0+g*.01]],0,0,g)
 }
 yield
 // Concha acústica: muros pintados, dos vanos y techo verde inclinado hacia la calle.
 if(k.lejos)return
 const c={...frente([-9608.8,13294.8],[-9599.6,13299.6]),y:0};c.y=k.cota(c,c.l)+PISO;const l=c.l/2,G='#5e4a5c'
 k.caja(c,PIEDRA,'#8a8c88',-l-.6,l+.6,-.4,.45,-6,1.6,{ct:'#a3a5a1',fondo:true})
 for(const g of L)k.hacia(c,PIEDRA,G,[[g*l,.45,-5.6],[g*l,.45,0],[g*l,4.9,0],[g*l,3.4,-5.6]],g,0,0)
 for(const g of L)k.hacia(c,PIEDRA,tono(G,.8),[[g*(l-.25),.45,-5.6],[g*(l-.25),.45,0],[g*(l-.25),4.9,0],[g*(l-.25),3.4,-5.6]],-g,0,0)
 k.hacia(c,PIEDRA,'#2f6f86',[[-l,-.3,-5.6],[l,-.3,-5.6],[l,3.4,-5.6],[-l,3.4,-5.6]],0,0,-1);k.hacia(c,PIEDRA,'#7a6a86',[[-l,.45,-5.35],[l,.45,-5.35],[l,3.4,-5.35],[-l,3.4,-5.35]],0,0,1)
 if(n){const f={o:en(c,0,-5.6),d:c.d.map(v=>-v),n:c.n.map(v=>-v),y:c.y};mural(k,f,l,3.2);k.relieve(c,PIEDRA,'#3f86a0',[[-l,4.1],[l,4.1],[l,4.9],[-l,4.9]],-.3,.05);for(const g of L)k.caja(c,PIEDRA,G,g*(l-.35)-.35,g*(l-.35)+.35,.45,4.2,-.4,.02,{fondo:true})}
 k.hacia(c,'solid','#7f9c86',[[-l-.5,5,.6],[l+.5,5,.6],[l+.5,3.4,-6.1],[-l-.5,3.4,-6.1]],0,1,-.2);k.hacia(c,'solid','#4e5a52',[[-l-.5,4.9,.6],[l+.5,4.9,.6],[l+.5,3.3,-6.1],[-l-.5,3.3,-6.1]],0,-1,.2)
 k.panel(c,'solid','#6d8a75',-l-.5,l+.5,4.85,5.05,.6)
 yield
}

// ---------- Engativá: San Lorenzo ----------
function* iglesiaEngativa(k,p){
 const {n}=k,w={...marcoDe(p.iglesia),y:0};w.y=k.cota(w,w.l,2)+.17
 const b='#ddd7c6',R='#9a3a3c',Z='#7a5746',H=w.l/2,F=p.iglesia.largo,C=1.2,ya=5.2,yc=7.9,T0=-3.7,M=1.45,S0=-1.45+.25
 for(const [t,l] of [[-H,-1],[H,1]]){
  k.hacia(w,PIEDRA,b,[[t,-1.6,-F],[t,-1.6,0],[t,ya-.6*(l<0),0],[t,ya-.6*(l<0),-F]],l,0,0);if(!k.lejos)k.hacia(w,PIEDRA,Z,[[t+l*.03,-1.6,-F],[t+l*.03,-1.6,0],[t+l*.03,1.2,0],[t+l*.03,1.2,-F]],l,0,0)
  const y=ya-.6*(l<0)-.15;k.hacia(w,'clay','#6f655f',[[C,yc,-F-.2],[C,yc,.15],[t+l*.35,y,.15],[t+l*.35,y,-F-.2]],l*2.7,abs(t-C),0)
  if(n){const f={...girado(w,t,-F/2,l<0?3:1),y:w.y};for(let i=0;i<5;i++){const u=-F/2+F*(i+.6)/5.2,q=medioPunto(u,1,2.4,4.3,6);k.lamina(f,'glass','#59666b',q,.03);k.moldura(f,PIEDRA,R,arco(u,3.8,.66,.66,0,180,6),arco(u,3.8,.5,.5,0,180,6),0,.05,false,true);k.caja(f,PIEDRA,R,u-F/10.4-.2,u-F/10.4+.2,1.2,ya-.7,0,.12)}}
 }
 k.hacia(w,PIEDRA,b,[[-H,-1.6,-F],[H,-1.6,-F],[H,ya,-F],[-H,ya-.6,-F]],0,0,-1);k.hacia(w,PIEDRA,b,[[-H,ya-.6,-F],[H,ya,-F],[C,yc,-F]],0,0,-1)
 yield
 const puerta=medioPunto(2.3,1.55,.03,2.85,n?10:5),vent=[-1.25,5].map(t=>medioPunto(t,.8,3.5,5.1,8))
 k.lamina(w,PIEDRA,b,[[-H,-1.6],[H,-1.6],[H,ya],[C,yc],[-H,ya-.6]],0,n?[puerta,...vent]:[])
 if(!n){if(!k.lejos){k.lamina(w,'solid','#3f3a33',puerta,.05);for(const q of vent)k.lamina(w,'glass','#5b686d',q,.05);k.panel(w,PIEDRA,Z,-H,1.5,-1.6,1.2,.04);k.panel(w,PIEDRA,Z,3.1,H,-1.6,1.2,.04)}}
 else{
  for(const [a,c] of [[-2.2,1.52],[3.08,H]])k.caja(w,PIEDRA,Z,a,c,-1.6,1.2,0,.09)
  k.vano(w,puerta,-.5,0,PIEDRA,R,'solid','#4b4338');k.reja(w,[1.55,-.2],[3.05,-.2],{y:0,alto:2.3,paso:.16,c:'#8d8467',poste:.75,punta:0});k.moldura(w,PIEDRA,R,arco(2.3,2.07,.98,.98,0,180,8),arco(2.3,2.07,.78,.78,0,180,8),0,.06,false,true)
  for(const [i,q] of vent.entries()){const t=[-1.25,5][i];k.vano(w,q,-.3,0,PIEDRA,b,'glass','#5b686d');for(const u of [-.2,0,.2])k.panel(w,'solid','#e4e1d6',t+u-.018,t+u+.018,3.5,5,-.1);for(let j=1;j<5;j++)k.panel(w,'solid','#e4e1d6',t-.4,t+.4,3.5+j*.3,3.535+j*.3,-.1);k.caja(w,PIEDRA,R,t-.55,t+.55,3.36,3.5,0,.1,{bajo:true})}
  k.caja(w,PIEDRA,R,-2.2,H,5.35,5.58,0,.09,{bajo:true});k.caja(w,PIEDRA,R,H-.42,H,1.2,5.35,0,.1)
  for(const [a,c] of [[[-H,ya-.6],[C,yc]],[[C,yc],[H,ya]]])k.cara(w,PIEDRA,R,[[a[0],a[1]-.16],[c[0],c[1]-.16],[c[0],c[1]+.1],[a[0],a[1]+.1]],.12)
  cruz(k,w,C,yc,-.1,1.1,'#d9d4c4');k.caja(w,PIEDRA,R,-H,-H+.35,1.2,4.6,0,.1);k.caja(w,PIEDRA,Z,-H,T0-M,-1.6,1.2,0,.09)
 }
 yield
 // Torre con nicho, campanario y techo de teja con aguja.
 for(let q=0;q<4;q++){
  const f=cara(w,T0,S0,M,q),fr=q===0||q===3
  const nicho=medioPunto(0,1.25,5.1,7.4,n?10:5),bell=medioPunto(0,1.05,8.7,10.4,n?10:5)
  k.lamina(f,PIEDRA,b,rect(-M,M,q===2?ya:-1.6,11),0,n?[...(fr?[nicho]:[]),bell]:[])
  if(!n){if(!k.lejos){if(fr)k.lamina(f,'solid',tono(b,.8),nicho,.04);k.lamina(f,'solid','#4a443e',bell,.04);k.panel(f,PIEDRA,R,-M,M,8,8.25,.06)}continue}
  k.vano(f,bell,-.5,0,PIEDRA,b,'solid','#4a4640');campana(k,f,0,9.1,-.25,.33);k.moldura(f,PIEDRA,R,arco(0,9.87,.72,.72,0,180,8),arco(0,9.87,.53,.53,0,180,8),0,.06,false,true)
  if(fr){k.vano(f,nicho,-.4,0,PIEDRA,b,PIEDRA,tono(b,.88));k.moldura(f,PIEDRA,R,[[.78,5.05],...arco(0,6.77,.78,.78,0,180,8),[-.78,5.05]],[[.62,5.05],...arco(0,6.77,.62,.62,0,180,8),[-.62,5.05]],0,.08);k.caja(f,PIEDRA,R,-.8,.8,4.95,5.1,0,.12,{bajo:true})}
  for(const l of L)k.caja(f,PIEDRA,R,l<0?-M-.05:M-.42,l<0?-M+.42:M+.05,q===2?ya:1.2,11,0,.1)
  k.caja(f,PIEDRA,R,-M-.18,M+.18,7.95,8.2,0,.2,{bajo:true});k.caja(f,PIEDRA,R,-M-.05,M+.05,4.35,4.55,0,.1,{bajo:true});k.caja(f,PIEDRA,R,-M-.1,M+.1,10.75,11,0,.14,{bajo:true})
  if(q!==2)k.caja(f,PIEDRA,Z,-M-.08,M+.08,-1.6,1.2,0,.14)
  if(q===0){k.panel(f,'glass','#59666b',-.5,.5,2.7,3.65,.03);for(const u of [-.02,.3,-.34])k.panel(f,'solid','#e4e1d6',u-.015,u+.015,2.7,3.65,.045);k.panel(f,'solid','#e4e1d6',-.5,.5,3.15,3.19,.045)}
 }
 const c=en(w,T0,S0),g=giro(w)+PI/4;k.revolucion(c,w.y,n?[[2.5,10.85],[1.35,11.85],[.35,12.5],[.01,12.55]]:[[2.5,10.85],[.01,12.5]],4,'clay',(i,j)=>i&1?teja0:tono(teja0,.93),{giro:g})
 if(!k.lejos)k.revolucion(c,w.y,[[.16,12.4],[.1,13.4],[.01,14.6]],n?6:3,PIEDRA,'#d8d3c5')
 yield
 if(k.lejos)return
 { // Quiosco de seis arcos con teja y la Virgen encima.
  const [t,s]=p.quiosco,o=en(w,t,s),y=k.altura(...o)+.3,r=2.15,ap=r*cos(PI/6),la=r*sin(PI/6),q=giro(w)
  k.revolucion(o,y,[[2.9,2.75],[1.55,3.5],[.5,4.05],[.12,4.15]],n?12:6,'clay',i=>i&1?teja0:tono(teja0,.92),{giro:q});if(n)k.revolucion(o,y,[[2.15,2.72],[2.9,2.72]],12,'solid','#5a4334',{giro:q})
  if(n)k.revolucion(o,y,[[2.92,2.62],[2.95,2.78]],12,PIEDRA,R,{giro:q})
  k.estatua({...w,o,y},0,0,4.1,1.05,'#e6e3da')
  for(let i=0;i<6;i++){
   const a=q+(i+.5)*PI/3,u=[cos(a),sin(a)],f={o:[o[0]+u[0]*ap,o[1]+u[1]*ap],d:[u[1],-u[0]],n:u,y}
   if(!n){k.panel(f,PIEDRA,b,-la,la,2,2.75,0);k.panel(f,PIEDRA,b,-la,-la+.3,0,2,0);continue}
   const arc=[[-la,2.75],[-la,0],[-la+.27,0],...arco(0,1.75,la-.27,.72,180,0,8),[la-.27,0],[la,0],[la,2.75]];calado(k,f,b,arc,-.24,0,[])
   k.moldura(f,PIEDRA,R,arco(0,1.75,la-.18,.81,0,180,8),arco(0,1.75,la-.27,.72,0,180,8),0,.04,false,true)
   const v=q+i*PI/3,e={o:[o[0]+cos(v)*(r-.12),o[1]+sin(v)*(r-.12)],d:[-sin(v),cos(v)],n:[cos(v),sin(v)],y};k.caja(e,PIEDRA,Z,-.3,.3,-.3,.95,-.26,.2,{fondo:true})
  }
 }
 yield
 { // Torre blanca de la parroquia nueva: cuatro láminas de concreto que se abren en puntas.
  const [x,z,a]=p.monumento,f={o:[x,z],d:[cos(a),sin(a)],n:[-sin(a),cos(a)],y:k.altura(x,z)+.2},cl='#d6d6d0'
  for(let i=0;i<4;i++){
   const t=(i-1.5)*.8,h=[12.4,13.6,13.2,12],e=n?[[t-.42,-.4],[t+.42,-.4],[t+.36,h[i]-1.6],[t+.5,h[i]-1.1],[t+.1,h[i]],[t-.1,h[i]],[t-.5,h[i]-1.1],[t-.36,h[i]-1.6]]:[[t-.42,-.4],[t+.42,-.4],[t+.1,h[i]],[t-.1,h[i]]],s=(i&1?.18:-.18)
   if(n)calado(k,f,i&1?cl:tono(cl,.92),e,s-.55,s+.55,[]);else{k.lamina(f,PIEDRA,cl,e,s+.5);k.lamina({...girado(f,0,s-.5,2),y:f.y},PIEDRA,cl,e.map(([u,v])=>[-u,v]).reverse(),0)}
  }
  k.caja(f,PIEDRA,tono(cl,.95),-2.1,2.1,-.5,2.6,-.9,.9,{fondo:true});if(n)k.panel(f,'solid','#5f93b8',-1.7,1.7,1.5,2.2,.92)
 }
 yield
}

// ---------- Usme: San Pedro ----------
const GRADA=.17,HUELLA=.3
function marcoUsme(altura){const p=pueblos.usme,w={...frente(...p.iglesia.f)};w.y=altura(...en(w,-1.2,2))+.5;return w}
function* iglesiaUsme(k,p){
 const {n}=k,w=marcoUsme(k.altura),b='#f1efe9',O='#c08a2c',Z='#8a7862',H=w.l/2,F=p.iglesia.largo,C=1,ya=5,yc=5.95,B=-3,T0=-3,M=1.7,S0=-1.7
 for(const l of L){
  k.hacia(w,PIEDRA,b,[[l*H,B,-F],[l*H,B,0],[l*H,ya,0],[l*H,ya,-F]],l,0,0);if(!k.lejos)k.hacia(w,PIEDRA,Z,[[l*(H+.03),B,-F],[l*(H+.03),B,0],[l*(H+.03),1.1,0],[l*(H+.03),1.1,-F]],l,0,0)
  k.hacia(w,'clay',teja0,[[0,yc+.3,-F-.3],[0,yc+.3,-.45],[l*(H+.45),ya-.15,-.45],[l*(H+.45),ya-.15,-F-.3]],l*1.7,H,0)
  if(n){const f={...girado(w,l*H,-F/2,l<0?3:1),y:w.y};k.panel(f,'clay',tono(teja0,.8),-F/2,F/2,ya-.25,ya-.12,.45);for(let i=0;i<6;i++){const u=-F/2+F*(i+.7)/6.3;k.panel(f,'solid',O,u-.6,u+.6,2.5,4,.03);k.panel(f,'glass','#4b555a',u-.48,u+.48,2.62,3.88,.045);k.panel(f,'solid',O,u-.03,u+.03,2.62,3.88,.06)}}
 }
 k.hacia(w,PIEDRA,b,[[-H,B,-F],[H,B,-F],[H,ya,-F],[-H,ya,-F]],0,0,-1);k.hacia(w,PIEDRA,b,[[-H,ya,-F],[H,ya,-F],[0,yc+.3,-F]],0,0,-1);if(n)k.caja(w,'clay',tono(teja0,.88),-.14,.14,yc+.25,yc+.42,-F,-.5)
 yield
 // Fachada con portada de ladrillo, reloj en marco dorado y San Pedro en el remate.
 const puerta=medioPunto(C,1.75,.03,2.95,n?12:5)
 k.lamina(w,PIEDRA,b,[[-H,B],[H,B],[H,5.5],[C+1,6.55],[C-1,6.55],[-1.3,5.75],[-H,5.75]],0,n?[puerta]:[])
 if(!n){if(!k.lejos){k.panel(w,LAD,'#a96a47',C-1.6,C+1.6,0,3.7,.05);k.lamina(w,'solid',O,puerta,.08);k.panel(w,'solid','#a8863e',C-.65,C+.65,4.35,5.6,.05);k.panel(w,PIEDRA,Z,C+1.6,H,B,1.1,.04)}}
 else{
  k.vano(w,puerta,-.45,0,LAD,'#8f5638','solid',O);k.panel(w,'solid',tono(O,.6),C-.02,C+.02,0,2.9,-.42);for(const l of L)for(let i=0;i<3;i++)k.panel(w,'solid',tono(O,1.12),C+l*.43-.3,C+l*.43+.3,.2+i*.72,.75+i*.72,-.42)
  for(const l of L)k.caja(w,LAD,'#a96a47',l<0?C-1.6:C+.875,l<0?C-.875:C+1.6,0,3.7,0,.1);k.lamina(w,LAD,'#a96a47',[[C-.875,3.7],[C-.875,2.07],...arco(C,2.07,.875,.875,180,0,12).slice(1,-1),[C+.875,2.07],[C+.875,3.7]],.1);k.arquivolta(w,LAD,'#c08560',C,2.07,.9,1.15,.1,.16)
  k.caja(w,PIEDRA,O,C-1.75,C+1.75,3.7,3.9,0,.22,{bajo:true});k.caja(w,PIEDRA,Z,C+1.6,H,B,1.1,0,.08);k.caja(w,PIEDRA,Z,-1.3,C-1.6,B,1.1,0,.08)
  k.relieve(w,'solid','#a8863e',rect(C-.68,C+.68,4.3,5.66),0,.1);k.relieve(w,'solid','#2f4a63',rect(C-.55,C+.55,4.43,5.53),.1,.13);k.reloj(w,C,4.98,.42,.16,{aro:'#cfae5a'})
  for(const [i,j] of [[-1,-1],[1,-1],[-1,1],[1,1]])k.cara(w,'solid','#cfae5a',[[C+i*.5,4.98+j*.5],[C+i*.3,4.98+j*.5],[C+i*.5,4.98+j*.3]],.14)
  for(const l of L){const t=C+l*1.32;k.vara(w,'#26241f',[t,3.35,.1],[t,3.35,.5],.025,4);k.caja(w,'solid','#2a2822',t-.16,t+.16,2.75,3.3,.34,.66,{bajo:true,fondo:true});k.caja(w,'glass','#d9c07a',t-.13,t+.13,2.82,3.2,.32,.68)}
  for(const [a,c] of [[[H,5.5],[C+1,6.55]],[[C-1,6.55],[-1.3,5.75]],[[C+1,6.55],[C-1,6.55]]]){k.hacia(w,PIEDRA,O,[[a[0],a[1]+.12,-.45],[c[0],c[1]+.12,-.45],[c[0],c[1]+.12,.14],[a[0],a[1]+.12,.14]],a[1]<c[1]?.5:a[1]>c[1]?-.5:0,1,0);k.cara(w,PIEDRA,O,[[a[0],a[1]-.05],[c[0],c[1]-.05],[c[0],c[1]+.12],[a[0],a[1]+.12]],.14)}
  k.caja(w,PIEDRA,O,C-.4,C+.4,6.65,7.05,-.55,.1,{fondo:true});k.estatua(w,C,-.22,7.05,1.35,'#b97a45',{brazo:1})
  k.caja(w,'solid',O,H-1.6,H-.4,1.5,2.1,0,.07,{bajo:true})
 }
 yield
 // Torre lisa, campanario y chapitel blanco.
 for(let q=0;q<4;q++){const f=cara(w,T0,S0,M,q);k.panel(f,PIEDRA,b,-M,M,q===2||q===1?ya:B,7.4,0);if(n&&(q===0||q===3))k.caja(f,PIEDRA,Z,-M-.06,M+.06,B,1.1,0,.09)}
 faja(k,w,T0,S0,M,7.3,.42,.22,O);k.tapa(w,PIEDRA,b,[[T0-M,S0-M],[T0+M,S0-M],[T0+M,S0+M],[T0-M,S0+M]],7.7)
 for(let q=0;q<4;q++){const f=cara(w,T0,S0,1.4,q),v=medioPunto(0,.95,8.1,9.95,n?10:4);k.lamina(f,PIEDRA,b,rect(-1.4,1.4,7.6,10.5),0,n?[v]:[]);if(n){k.vano(f,v,-.4,0,PIEDRA,b,'solid','#4a463f');campana(k,f,0,8.7,-.2,.3);k.caja(f,PIEDRA,b,-1.45,-1.05,7.7,10.4,0,.08);k.caja(f,PIEDRA,b,1.05,1.45,7.7,10.4,0,.08)}else if(!k.lejos)k.lamina(f,'solid','#57524a',v,.04)}
 faja(k,w,T0,S0,1.4,10.4,.4,.26,O)
 const c=en(w,T0,S0),g=giro(w)+PI/4;k.revolucion(c,w.y,[[1.85,10.75],[.01,14]],4,PIEDRA,i=>i&1?b:tono(b,.95),{giro:g})
 if(!k.lejos){k.vara(w,'#8c3b2b',[T0,13.8,S0],[T0,15.4,S0],.035,4);k.vara(w,'#8c3b2b',[T0-.4,14.8,S0],[T0+.4,14.8,S0],.03,4)}
 if(n)k.panel(cara(w,T0,S0,M,0),'solid',O,-.7,.7,1.35,1.95,.03)
 yield
 if(k.lejos)return
 // Atrio con sus gradas: cada peldaño es una losa más ancha que la anterior.
 const [t0,t1,s0,s1]=p.atrio,N=n?8:3,r='#a9675a'
 for(let i=0;i<N;i++){const e=i*HUELLA*8/N,y=-i*GRADA*8/N;k.caja(w,PIEDRA,i&1?r:tono(r,.93),t0-e,t1+e,y-GRADA*8/N-(i===N-1?1:0),y,i?s0-1:s0,s1+e,{ct:i?'#b57566':'#a5655a',bajo:false})}
 yield
}
// Piso del atrio de Usme: metros sobre el terreno, o null donde no hay grada.
let alturaDe=null
export function pisoMuelle(x,z){
 if(!alturaDe||x<3250||x>3285||z<23985||z>24010)return null
 const w=marcoUsme(alturaDe),[t,s]=enMarco(w,x,z),[t0,t1,,s1]=pueblos.usme.atrio
 if(s<-.1||t<-1.3&&s<.05)return null
 const e=max(0,t0-t,t-t1,s-s1),h=w.y-ceil(e/HUELLA-1e-6)*GRADA-alturaDe(x,z)
 return e<8*HUELLA&&h>.3?h:null
}

// ---------- Minuto de Dios ----------
function* iglesiaMinuto(k,p){
 const {n}=k,w={...frente(...p.iglesia.f),y:0};w.y=k.cota(w,w.l,1)+.17
 const b='#e9e8e3',t0='#a34a42',H=w.l/2,F=p.iglesia.largo,h=2.95,B=hondo(k,w,H,F),N='#26292a'
 k.panel(w,PIEDRA,b,-H,H,B,h,0);k.hacia(w,PIEDRA,b,[[-H,B,-F],[H,B,-F],[H,h,-F],[-H,h,-F]],0,0,-1)
 for(const l of L)k.hacia(w,PIEDRA,b,[[l*H,B,-F],[l*H,B,0],[l*H,h,0],[l*H,h,-F]],l,0,0)
 tejado(k,w,-H,H,-F,0,h,1.5,t0,{muro:b,vuelo:.75})
 yield
 if(k.lejos)return
 const vent=[[-9.2,1.7,1.75,2.3],[-6.3,2.3,1.75,2.3],[-3,2.7,1.45,2.3],[.35,1.6,1.75,2.3],[9.2,3.6,1.35,2.45]]
 for(const [t,a,y0,y1] of vent){k.panel(w,'glass','#59646a',t-a/2,t+a/2,y0,y1,.04);if(!n)continue
  for(let i=0,M=round(a/.55);i<=M;i++){const u=t-a/2+a*i/M;k.panel(w,'solid','#7d7a70',u-.025,u+.025,y0,y1,.055)}k.panel(w,'solid','#7d7a70',t-a/2,t+a/2,y0-.05,y0,.055);k.panel(w,'solid','#7d7a70',t-a/2,t+a/2,y1,y1+.05,.055)}
 k.panel(w,'solid','#3a3632',3.7,6.7,.05,2.55,.04)
 if(!n)return
 k.reja(w,[3.75,.12],[6.65,.12],{y:0,alto:2.45,paso:.2,c:N,poste:1.45,punta:0})
 for(let i=0;i<=30;i++){const u=-H+2*H*i/30;if(u>3.5&&u<6.9)continue;k.panel(w,PIEDRA,tono(b,.86),u-.02,u+.02,.1,h,.012)}
 for(const t of [-5.1,-1.5,H-3.6])k.vara(w,N,[t,.1,.1],[t,h-.05,.1],.045,4)
 // Muros inclinados de las puntas, eras de lengua de suegra y camino de tableta.
 for(const l of L)k.relieve({...girado(w,l*H,0,l<0?3:1),y:w.y},PIEDRA,b,l<0?[[-.1,B],[1.7,B],[.2,2.9],[-.1,2.9]].map(([a,y])=>[a,y]):[[-1.7,B],[.1,B],[.1,2.9],[-.2,2.9]],-.12,.12)
 for(const [a,c] of [[-H+1,3.4],[7,H-1]]){k.caja(w,PIEDRA,'#c9c7bf',a,c,-.6,.28,.9,1.05,{fondo:true});k.hacia(w,'solid','#54432f',[[a,.2,.05],[c,.2,.05],[c,.2,.9],[a,.2,.9]],0,1,0);for(let i=0,M=round((c-a)/.42);i<M;i++){const t=a+(c-a)*(i+.5)/M,g=.45+.35*azar(i,a);for(const e of L)k.hacia(w,'solid',i&1?'#5f7a4a':'#4c6a40',[[t-.09,.2,.5],[t+.09,.2,.5],[t+e*.16,.2+g,.5+e*.08]],0,.2,1)}}
 k.caja(w,PIEDRA,'#c98a63',3.8,6.6,-.6,.02,0,6.2);for(let i=1;i<14;i++)k.hacia(w,'solid','#a86f50',[[3.8,.028,i*.44],[6.6,.028,i*.44],[6.6,.028,i*.44+.03],[3.8,.028,i*.44+.03]],0,1,0)
 for(const t of [-9,-5.5,-2,1.5,3.6,6.8,10.2])k.vara(w,N,[t,-.4,5.6],[t,1,5.6],.05,5)
 yield
}
// Museo de Arte Contemporáneo: rampa blanca en espiral alrededor de un tambor. Teatro: dos volúmenes verdes de muros inclinados.
function* conjuntoMinuto(k,p){
 const {n}=k,{o,r}=p.museo,b='#edece8',y=max(...[0,1,2,3].map(i=>k.altura(o[0]+r*cos(i*PI/2),o[1]+r*sin(i*PI/2))))+.2,N=n?28:12
 const muro=(R,h0,h1,a0,a1,M)=>k.revolucion(o,y,[[R,h0],[R,h1]],M,PIEDRA,b,{a0,a1}),tapa=(R,R1,h,a0,a1,M)=>k.revolucion(o,y,[[R,h],[R1,h]],M,PIEDRA,'#c9c8c2',{a0,a1})
 k.revolucion(o,y,[[r,-1.6],[r,3.3]],N,PIEDRA,b);k.revolucion(o,y,[[r,3.3],[n?r-.25:.01,3.3],...(n?[[r-.25,2.9],[.01,2.9]]:[])],N,PIEDRA,(i,j)=>j===2?'#bdbcb6':b)
 const S=n?6:3
 for(let j=0;j<S;j++){ // Tramos de la espiral, cada uno más alto y más adentro.
  const g=5.2/S,a0=-2.2+j*g,a1=a0+g,u=j*6/S,R=7.7-u*.5,h=4.5+u*.62,M=n?5:2
  muro(R,2.8,h,a0,a1,M);tapa(R,.01,h,a0,a1,M)
  for(const [a,l] of [[a0,-1],[a1,1]])k.poli(PIEDRA,tono(b,.95),[[o[0],y+2.8,o[1]],[o[0]+cos(a)*R,y+2.8,o[1]+sin(a)*R],[o[0]+cos(a)*R,y+h,o[1]+sin(a)*R],[o[0],y+h,o[1]]],-sin(a)*l,0,cos(a)*l)
  if(n){const c=(a0+a1)/2;for(const e of [-.16,.16]){const v=c+e,f={o:[o[0]+cos(v)*R*.992,o[1]+sin(v)*R*.992],d:[-sin(v),cos(v)],n:[cos(v),sin(v)],y};f.d=[f.n[1],-f.n[0]];k.panel(f,'glass','#39444a',-.22,.22,3.5,h-.6,.05)}}
 }
 k.revolucion(o,y,[[2.5,3],[2.5,8.7],[2.2,8.7],[.01,9.3]],n?16:7,PIEDRA,(i,j)=>j===2?'#8fa0a6':b);yield
 if(n){
  // Nombre sobre el muro bajo, letra por letra, siguiendo la curva.
  const A=abecedario(.15,.13),alto=.42;let s=0;const palabra='MUSEO DE ARTE CONTEMPORANEO',total=[...palabra].reduce((q,l)=>q+(A[l][0]+.16)*alto,0)
  for(const l of palabra){const q=A[l][0]*alto,v=.12+(total/2-s-q/2)/r,f={o:[o[0]+cos(v)*r,o[1]+sin(v)*r],n:[cos(v),sin(v)],d:[sin(v),-cos(v)],y};if(l!==' ')letrero(k,f,A,l,0,2.35,alto,.03,.05,'#2b2d2e');s+=q+.16*alto}
  k.revolucion(o,y,[[r+.06,-.4],[r+.06,.3]],N,LAD,'#a65f49')
  const f={o:[o[0]+r,o[1]],d:[0,-1],n:[1,0],y};for(const [t,a] of [[-1,.95],[1,.95]])k.panel({...f,o:[o[0]+cos(t*.06)*r,o[1]-sin(t*.06)*r]},'glass','#39444a',-a/2,a/2,0,2.1,.12)
 }
 yield
 const w={...frente(...p.teatro),y:0};w.y=k.cota(w,w.l,1)+.17;const H=w.l/2,F=13.6,V='#3c4b41',B=hondo(k,w,H,F)
 for(const [a,c,h,e,s1] of [[-H,-1,7.3,1.5,0],[-1,H,6,0,-1.2]]){
  k.cara(w,'solid',V,[[a,B],[c,B],[c,h-(a<-2?0:.5)],[a+e,h]],s1);k.hacia(w,'solid',tono(V,.8),[[a+e,h,s1],[c,h-(a<-2?0:.5),s1],[c,h-(a<-2?0:.5),-F],[a+e,h,-F]],0,1,0)
  k.hacia(w,'solid',tono(V,.9),[[a,B,-F],[c,B,-F],[c,h-(a<-2?0:.5),-F],[a+e,h,-F]],0,0,-1);k.hacia(w,'solid',V,[[a,B,-F],[a,B,s1],[a+e,h,s1],[a+e,h,-F]],-1,e/h,0);k.hacia(w,'solid',V,[[c,B,-F],[c,B,s1],[c,h-(a<-2?0:.5),s1],[c,h-(a<-2?0:.5),-F]],1,0,0)
  if(n)for(let i=1,M=round((c-a)/1.5);i<M;i++){const t=a+(c-a)*i/M;if(t>a+e)k.panel(w,'solid',tono(V,.82),t-.025,t+.025,0,h-.55,s1+.012)}
 }
 if(!k.lejos){k.panel(w,'glass','#9fb0b3',-14.5,-5,3.4,4.2,.03);k.caja(w,'solid','#2f6b3a',-H+1,H-1,-.4,1.7,2,3.1,{fondo:true,ct:'#3f7f47'})}
 yield
 if(!n)return
 // Astas sobre dados de concreto y escultura de piedra clara.
 const fila=astas(p);for(const [x,z] of fila){const f={o:[x,z],d:[1,0],n:[0,1],y:k.altura(x,z)+PISO};k.relieve(f,PIEDRA,'#aeb0a9',[[-.6,-.1],[.6,-.1],[.5,.35],[.28,.8],[-.28,.8],[-.5,.35]],-.3,.3);k.hacia(f,PIEDRA,'#a2a49d',[[-.6,-.1,-.3],[.6,-.1,-.3],[.28,.8,-.3],[-.28,.8,-.3]],0,0,-1);k.revolucion([x,z],f.y,[[.055,.8],[.035,8.6],[.01,8.65]],5,'solid','#c4c8ca')}
 const [x,z]=[-4801.5,-210],f={o:[x,z],d:[1,0],n:[0,1],y:k.altura(x,z)+PISO};k.revolucion([x,z],f.y,[[1.15,-.05],[1.15,.1],[.8,.12],[.62,1.35],[.01,1.36]],4,PIEDRA,'#9da09a',{giro:PI/4});k.revolucion([x,z],f.y+1.35,[[.38,0],[.42,.5],[.3,.9],[.36,1.4],[.12,1.9],[.01,1.95]],6,PIEDRA,i=>i&1?'#dcdbd4':'#cbcac3',{ex:.7})
 yield
}
const conjuntos={minuto:['-19_0',conjuntoMinuto]}

const iglesias={fontibon:iglesiaFontibon,bosa:iglesiaBosa,engativa:iglesiaEngativa,usme:iglesiaUsme,minuto:iglesiaMinuto}
export function* dibujar(b,t,n,d,altura,T){
 if(!celdasPueblos.includes(t.id))return
 alturaDe=altura
 const k=taller(b,altura,T,n===2?2:0,!n);let s
 for(const [q,p] of Object.entries(pueblos)){
  if(p.iglesia.celda!==t.id&&!p.casas.some(c=>c.celda===t.id)&&!p.plaza.some(v=>celdaDe(v)===t.id)&&!recortar(p.plaza,t.id).length)continue
  s??=tools(b,altura,T,n)
  yield* plaza(k,s,p,t.id)
  if(p.iglesia.celda===t.id)yield* iglesias[q](k,p)
  if(conjuntos[q]?.[0]===t.id)yield* conjuntos[q][1](k,p)
  for(const c of p.casas)if(c.celda===t.id){
   casa(k,c)
   for(const r of restos(c)){const y=max(...r.map(v=>altura(...v)))+.16,w={o:[0,0],d:[1,0],n:[0,1],y},A=r.reduce((z,[a,e],i)=>z+a*r[(i+1)%r.length][1]-e*r[(i+1)%r.length][0],0)>0?[...r].reverse():r;k.cornisa(w,PIEDRA,tono(c.c,.9),A,[[0,-1.6],[0,min(c.h,3)]],true);k.tapa(w,PIEDRA,'#98948a',A,min(c.h,3))}
   yield
  }
 }
}
