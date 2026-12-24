// Niza (punto 48): las casas de Willy Drews al sur de la 127, los racimos de la Carrera 58 y la 125A con sus patios y
// porterías, Niza VIII con sus techos inclinados, el borde de Las Villas y las casas blancas de teja de Niza Norte. El resto del barrio sale de la receta
// mediaNiza (casasMedia.js). Fichas y trazos: source/niza/datos.py.
// Láminas y pieles de la familia media: ningún material nuevo. El detalle va sólo en el frente; lo demás, en una pieza.
import {casas,pisos,porterias,cercas,tapias,cupos,arboles} from './nizaDatos.js'
import {cupo} from './cupos.js'
import {piezas} from './casasPiezas.js'
import {pieles} from './casasPieles.js'
import {hayLamina,prepararFamilias} from './casasPopulares.js'
const {hypot,max,min,round,floor,abs,atan2,ceil}=Math
const L4=[0,0,0,1,1,1,1,0]
export const celdasNiza=[...new Set([casas,pisos,porterias,cercas,tapias,arboles].flatMap(Object.keys))]
export const prepararCelda=()=>prepararFamilias(['','-media']).catch(e=>console.warn(e))
// Si las láminas del barrio no llegaron, el predio se queda con el generador común.
export const sustituye=(id,celda)=>!!casas[celda]?.[id]&&hayLamina('-media')
const pares=l=>{const o=[];for(let i=0;i<l.length;i+=2)o.push([l[i],l[i+1]]);return o}
// En Niza VIII los patios se pintan sólo de cerca. El mapa de la celda recibe los patios de los racimos y las copas del censo que le faltaban.
export function arboladoOnce(id,d){
 for(const [t,l] of pisos[id]??[]){const r=pares(l);if(!d[2].some(z=>z[1][0]?.[0]===r[0][0]&&z[1][0][1]===r[0][1]))d[2].push([t,r,/_-1[01]$/.test(id)?'patio':'losa'])}
 for(const a of arboles[id]??[])if(!d[3].some(([x,z])=>(x-a[0])**2+(z-a[1])**2<9))d[3].push([...a])
}
// Los carros de los patios los pone, los mueve y los deja robar el sistema de parqueaderos.
export const parqueaderos=cupos.map((l,i)=>({id:'niza.patio'+i,suelo:.17,cupos:l.map(([x,z,a],k)=>cupo(x,z,a,{ocupado:(i*7+k*5)%8<4}))}))
// Portería: caseta a un lado, reja a los dos y el paso de carros abierto.
const paso=([,,,,a,b])=>{const c=b>a?1:-1,g=max(a,b);return {c,caseta:c*(g-.95),abre:c*(g-1.95),libre:-c*min(a,b)}}
export function murosInstitucionales(id,rect){
 if(id==='-16_-10')rect(cancha71[0]-6*eje71[0],cancha71[1]-6*eje71[1],2.9,.6,atan2(-eje71[0],eje71[1]),0,false)
 for(const q of porterias[id]??[]){
  const [x,z,u,v]=q,{c,caseta,abre,libre}=paso(q),g=atan2(v,u);rect(x-v*caseta,z+u*caseta,2,1.9,g)
  // La hoja abierta queda recogida contra el patio.
  rect(x-v*(libre+c*.15)+u*1.5,z+u*(libre+c*.15)+v*1.5,3,.2,g,0,false)
 }
 for(const [x,z,X,Z] of [...cercas[id]??[],...tapias[id]??[]])rect((x+X)/2,(z+Z)/2,hypot(X-x,Z-z),.16,atan2(Z-z,X-x),0,false)
 for(const f of Object.values(casas[id]??{})){const m=murete(f)??villa(f);if(m)for(const [a,e] of m.tramos)rect(m.x+m.u*(a+e)/2+m.v*m.o,m.z+m.v*(a+e)/2-m.u*m.o,e-a,.26,atan2(m.v,m.u),0,false)}
}
// Niza Norte: muro blanco bajo con estacas de madera; en el centro queda la entrada.
function murete([k,,[x,z,u,v,L,D]]){return k==='norte'&&D>3&&L>5?{x,z,u,v,o:min(D-1.4,3.2),tramos:[[.1,L/2-.8],[L/2+.8,L-.1]]}:null}
// Las Villas: el cierre va por dentro del andén; el portón también choca.
function villa([k,,[x,z,u,v,L,D]]){return k==='villas'&&D>4.6&&L>4?{x,z,u,v,o:min(D-3.3,5),tramos:[[0,L]]}:null}
const semillaDe=id=>{let s=Math.imul(id|0,0x9e3779b1)>>>0;return()=>{s=s+0x6d2b79f5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const uvDe=(m,p)=>{const [k,E]=pieles[m];return p.map((v,i)=>i%2?v/E:k*128+64+v/E)}
const hoja=m=>'pielPopular'+(pieles[m][2]??'')
const lamina=(face,nombre,p,c)=>{const [a,g,e,k,,,f='']=piezas[nombre];face('carpinteria'+f,p,c,[e,1-g,e,1-k,a,1-k,a,1-g])}

// De lejos sobran los quiebres de menos de tres metros cuadrados: el contorno pierde sus esquinas menores.
function lejano(ring,lados){
 const r=pares(ring).map((p,i)=>[...p,lados[i]])
 for(;r.length>4;){
  let k=-1,m=3;for(let i=0;i<r.length;i++){const a=r.at(i-1),c=r[i],e=r[(i+1)%r.length],s=abs((c[0]-a[0])*(e[1]-a[1])-(c[1]-a[1])*(e[0]-a[0]))/2;if(s<m&&a[2]!==3&&c[2]!==3){m=s;k=i}}
  if(k<0)break
  r.at(k-1)[2]=max(r.at(k-1)[2],r[k][2]);r.splice(k,1)
 }
 return [r.flatMap(p=>[p[0],p[1]]),r.map(p=>p[2])]
}
function casa(b,n,id,[familia,niveles,[fx,fz,u,v,L,D],techo,cuerpos],altura,T){
 const r=semillaDe(+id),rgb=c=>new T.Color(c),blanco=rgb('#f1efe8'),hueso=rgb('#e4dfd2'),nada=rgb('#ffffff'),oscuro=rgb('#2c2e30'),madera=rgb('#5a3b27')
 const pintada=familia==='norte'||familia==='villas'||familia==='antigua'&&r()<.22||familia==='racimo'&&r()<.06
 const MURO=pintada?'panete':'me_ladrillo',muro=(pintada?rgb(familia==='norte'?'#f3eddc':['#efece4','#d9d8d3','#e9dfc9','#c9cbcb'][floor(r()*(familia==='villas'?4:3))]):rgb(['#ffd9bd','#f6c9ac','#ffe0c0'][floor(r()*3)])).multiplyScalar(.95+r()*.06),sombra=muro.clone().multiplyScalar(.5)
 let hondo=1e9;for(const [l] of cuerpos)for(let i=0;i<l.length;i+=2)hondo=min(hondo,altura(l[i],l[i+1]))
 const piso=altura(fx+u*L/2,fz+v*L/2)+.12,suelo=hondo-piso-.3
 const pon=(m,p,c,uv)=>b.face(m,p.map(([x,y,z])=>[x,y-altura(x,z),z]),c,uv)
 const fondo=(x,z)=>(z-fz)*u-(x-fx)*v
 const tejas=familia==='norte'||techo===1?['teja',rgb(['#ffffff','#f3dcd0','#e2c8ba'][+id%3])]:techo===2?['plancha',rgb('#c9cac6')]:['eternit',rgb(['#b9b6ae','#a8a59d','#c6c3ba'][+id%3])]
 for(const [ring0,lados0,alto,sube,desde] of cuerpos){
  const [ring,lados]=n<2?lejano(ring0,lados0):[ring0,lados0]
  const N=lados.length,cima=(x,z)=>alto+sube*(fondo(x,z)-desde)
  for(let i=0;i<N;i++){
   const c=lados[i],j=(i+1)%N,x=ring[2*i],z=ring[2*i+1],X=ring[2*j],Z=ring[2*j+1],l=hypot(X-x,Z-z);if(c===3||l<.05||n<2&&!c)continue
   const h=cima(x,z),H=cima(X,Z),p=[[x,piso+suelo,z],[x,piso+h,z],[X,piso+H,Z],[X,piso+suelo,Z]]
   if(n<2){
    // Ventanas del sombreador de fachadas (edificios.js).
    const B=max(1,round(l/3.4)),a=(2+(+id%3))*1024+(c===2&&l>2.6&&abs(h-H)<.8?256:512)+128,w=niveles*512+(4+(pintada?2:0))*16+.25;pon('urbano',p,familia==='ocho'&&c===2&&-fondo((x+X)/2,(z+Z)/2)>-2.5&&l>2.4?blanco:muro,[a,w,a,w+niveles,a+B,w+niveles,a+B,w]);continue
   }
   pon(hoja(MURO),p,muro,uvDe(MURO,[0,suelo,0,h,-l,H,-l,suelo]))
   // Ventanas de los lados abiertos que no son el frente: una pieza por vano.
   const s=((x+X)/2-fx)*u+((z+Z)/2-fz)*v,o=-fondo((x+X)/2,(z+Z)/2);if(c<2||l<2.6||abs(o)<.4&&abs(s-L/2)<L/2+.2)continue
   const U=(X-x)/l,V=(Z-z)/l,ciego=!(familia==='norte')&&abs(U*u+V*v)<.6,m=ciego?1:max(1,floor(l/4.6)) // Los costados de ladrillo son casi ciegos.
   for(let k=ciego?1:0;k<niveles;k++)for(let q=0;q<m;q++){
    const e=(q+.5)*l/m,w=min(ciego?1.1:2.1,l/m-1)/2,y=.35+k*2.72+.6;if(y+1.45>min(h,H)-.1||w<.4)continue
    const P=(t,y)=>[x+U*t+V*.03,piso+y,z+V*t-U*.03];lamina(pon,familia==='norte'?'me_u1':ciego?'me_s0':'me_u0',[P(e-w,y),P(e-w,y+1.4),P(e+w,y+1.4),P(e+w,y)],nada)
   }
  }
  const p=pares(ring),[M,C]=tejas
  for(const t of T.ShapeUtils.triangulateShape(p.map(([x,z])=>new T.Vector2(x,z)),[])){
   const g=t.map(i=>p[i]),a=(g[1][0]-g[0][0])*(g[2][1]-g[0][1])-(g[1][1]-g[0][1])*(g[2][0]-g[0][0]);if(abs(a)<.01)continue;if(a>0)g.reverse()
   pon(hoja(M),g.map(([x,z])=>[x,piso+cima(x,z)+.03,z]),C,uvDe(M,g.flatMap(([x,z])=>[(x-fx)*u+(z-fz)*v,fondo(x,z)])))
  }
 }
 if(!n)return
 // --- Frente ---
 const P=(s,y,o=0)=>[fx+u*s+v*o,piso+y,fz+v*s-u*o]
 const pared=(m,c,s0,o0,s1,o1,l,h,H=h)=>{const w=hypot(s1-s0,o1-o0),p=[P(s0,l,o0),P(s0,h,o0),P(s1,H,o1),P(s1,l,o1)];pieles[m]?pon(hoja(m),p,c,uvDe(m,[-s0,l,-s0,h,-s0-w,H,-s0-w,l])):pon(m,p,c,L4)}
 const cara=(m,c,a,e,l,h,o=0)=>pared(m,c,a,o,e,o,l,h)
 const tapa=(c,a,e,y,o0,o1)=>pon('solid',[P(a,y,o1),P(a,y,o0),P(e,y,o0),P(e,y,o1)],c,L4),cielo=(c,a,e,y,o0,o1)=>pon('solid',[P(a,y,o0),P(a,y,o1),P(e,y,o1),P(e,y,o0)],c,L4)
 const poner=(k,a,e,l,h,o)=>lamina(pon,k,[P(a,l,o),P(a,h,o),P(e,h,o),P(e,l,o)],nada)
 let cuarto=floor(r()*50)
 const cristal=(a,e,l,h,o)=>{const k=max(1,round((e-a)/2.4)),i=cuarto+=k;pon('glass',[P(a,l,o),P(a,h,o),P(e,h,o),P(e,l,o)],rgb('#66797f').multiplyScalar(.85+(i*37%11)/30),[i+k,-1024,i+k,-1023,i,-1023,i,-1024])}
 const losa=(c,a,e,y,g,o0,o1)=>{if(n<2)return;cara('solid',c,a,e,y,y+g,o1);tapa(c,a,e,y+g,o0,o1);cielo(sombra,a,e,y,o0,o1);pared('solid',c,a,o0,a,o1,y,y+g);pared('solid',c,e,o1,e,o0,y,y+g)}
 // Volumen que vuela sobre el primer piso: frente, dos costados, cielo raso y tapa.
 const vuelo=(m,c,a,e,l,h,o)=>{if(n<2){cara(m,c,a,e,l,h,.08);return}cara(m,c,a,e,l,h,o);pared(m,c,a,0,a,o,l,h);pared(m,c,e,o,e,0,l,h);cielo(sombra,a,e,l,0,o);tapa(blanco,a,e,h,-.25,o)}
 const seto=(a,e,h,o,w=.6)=>{if(e-a<.5||o-w<0)return;const c=rgb('#e6dc7a'),s=rgb('#a5a05c'),q=(p,k,t)=>pon(hoja('me_seto'),p,k,uvDe('me_seto',t));q([P(a,-.15,o),P(a,h,o),P(e,h,o),P(e,-.15,o)],[s,c,c,s],[-a,0,-a,h,-e,h,-e,0]);q([P(a,h,o),P(a,h,o-w),P(e,h,o-w),P(e,h,o)],c,[a,0,a,w,e,w,e,0])}
 const huella=(a,e,c)=>{if(D<.8)return;const f=min(D,6),N=ceil(f/3);for(let k=0;k<N;k++){const o=-.05+f*(k+1)/N,O=-.05+f*k/N,Q=(s,o)=>[fx+u*s+v*o,.21,fz+v*s-u*o];b.face(hoja('losas'),[Q(a,o),Q(a,O),Q(e,O),Q(e,o)],c,uvDe('losas',[a,o,a,O,e,O,e,o]))}}
 const mata=(k,s,o,w,h)=>{for(const d of [.3,-.3])lamina(pon,k,[P(s-w/2,-.1,o-d),P(s-w/2,h,o-d),P(s+w/2,h,o+d),P(s+w/2,-.1,o+d)],nada)}
 const sale=t=>min(t,max(.12,D-.35)),alza=cuerpos[0][2],lado=+id%2,X=(a,e)=>lado?[a,e]:[L-e,L-a]
 if(L<3.4){if(n===2)poner('me_p1',L/2-.6,L/2+.6,.02,2.15,.04);return}
 if(familia==='racimo'){
  // Garaje blanco bajo una viga de concreto, volumen de ladrillo volado con ventanal y alero blanco.
  const w=min(L-.1,max(3.3,L*.58)),[a,e]=X(.05,w),o=sale(.6),t=alza-.02
  vuelo(MURO,muro,a,e,2.85,t,o);if(n<2)return
  losa(blanco,a-.05,e+.05,2.45,.4,0,o+.1);losa(blanco,a-.1,e+.1,t-.24,.28,-.2,o+.16)
  const g=min(2.8,w-.4),[ga,ge]=X(.25,.25+g);poner(r()<.24?'me_g2':'me_g0',ga,ge,.02,2.35,.05);huella(ga-.1,ge+.1,rgb('#cfcdc6'))
  const [va,ve]=X(.45,w-.15);cristal(va,ve,3.55,5.1,o+.03);cara('solid',r()<.6?blanco:oscuro,va,ve,5.1,5.17,o+.05)
  for(let k=1,m=max(2,round((ve-va)/1.1));k<m;k++){const s=va+(ve-va)*k/m;cara('solid',blanco,s-.03,s+.03,3.55,5.1,o+.05)}
  if(L-w>1.3){const [pa,pe]=X(w+.12,min(L-.1,w+1.3));poner('me_p'+[1,0,3][+id%3],pa,pe,.02,2.2,.04)
   if(L-w>1.6){const [ca,ce]=X(w+.3,L-.3);cara('solid',blanco,ca,ce,3.05,3.6,.04);poner('me_u0',ca,ce,3.6,4.95,.04)}}
  const [sa,se]=X(w+1.4,L-.1);if(L-w>2.2&&D>1){seto(sa,se,.55,min(D-.2,1.5));if(+id%3===0)mata('bme_m1',(sa+se)/2,.55,1.7,1.9)}
 }else if(familia==='ocho'){
  // El techo baja hacia el jardín: del lado del patio la casa es alta, con el cuerpo blanco por encima de la cubierta.
  const w=min(L-.1,max(3.2,L*.55)),[a,e]=X(.05,w),o=sale(.7),t=alza+.55
  if(n<2)return
  vuelo('panete',blanco,a,e,2.5,t,o)
  const g=min(2.7,w-.4),[ga,ge]=X(.25,.25+g);poner('me_g0',ga,ge,.02,2.3,.05);huella(ga-.1,ge+.1,rgb('#d8cdb8'))
  const m=(a+e)/2;poner('me_u0',m-1.15,m+1.15,3.35,4.75,o+.03);losa(hueso,m-1.3,m+1.3,3.2,.12,o,o+.14);poner('me_s0',m-.55,m+.55,6.05,7.2,o+.03)
  if(L-w>1.3){const [pa,pe]=X(w+.12,min(L-.1,w+1.3));poner('me_p'+[1,3,2][+id%3],pa,pe,.02,2.2,.04);const [ca,ce]=X(w+.25,L-.25);poner('me_u0',ca,ce,3.5,4.8,.04);if(alza>7)poner('me_s0',(ca+ce)/2-.5,(ca+ce)/2+.5,6,7,.04)}
  if(L-w>2.2&&D>1){const [sa,se]=X(w+1.4,L-.1);seto(sa,se,.6,min(D-.2,1.5))}
 }else if(familia==='antigua'){
  // Una banda blanca vuela sobre garaje y entrada, con ventana corrida de lado a lado; el resto es ladrillo casi ciego.
  const w=min(L-.1,max(3.6,L*.62)),[a,e]=X(.05,w),o=sale(.8),t=alza+.08
  vuelo('panete',pintada?muro:blanco,a,e,2.6,t,o);if(n<2)return
  cristal(a+.12,e-.12,3.65,4.95,o+.03)
  for(let k=0,m=max(3,round((e-a)/1.05));k<=m;k++){const s=a+.12+(e-a-.24)*k/m;cara('solid',blanco,s-.035,s+.035,3.65,4.95,o+.05)}
  losa(blanco,a-.06,e+.06,t-.12,.16,o-.2,o+.14)
  const g=min(2.8,w*.5),[ga,ge]=X(.2,.2+g);poner(['me_g0','bme_q1','me_g0','me_g2'][+id%4],ga,ge,.02,2.3,.05);huella(ga-.1,ge+.1,rgb('#cfcdc6'))
  if(w-g>1.7){const [ha,he]=X(g+.45,w-.15);if(he-ha>2.6){const [pa,pe]=X(g+.45,g+1.6);poner('me_p'+[1,2,0][+id%3],pa,pe,.02,2.2,.04);const [ca,ce]=X(g+1.8,w-.15);if(ce-ca>.7)poner('me_u0',ca,ce,.75,2.1,.04)}else poner('me_p'+[1,2,0][+id%3],(ha+he)/2-.6,(ha+he)/2+.6,.02,2.2,.04)}
  // Tejadillo de barro sobre la entrada.
  if(+id%5<2&&w-g>1.7){const [ta,te]=X(g+.3,w);pon(hoja('teja'),[P(ta,2.35,o+.55),P(ta,2.62,o),P(te,2.62,o),P(te,2.35,o+.55)],nada,uvDe('teja',[ta,0,ta,.6,te,.6,te,0]))}
  if(L-w>1.5){const m=X(w,L);const s=(m[0]+m[1])/2;cara('solid',blanco,s-.5,s+.5,2.95,3.5,.03);poner('me_s0',s-.5,s+.5,3.5,4.9,.04);if(+id%3)poner('me_s0',s-.5,s+.5,.8,2.1,.04)}
  if(+id%4===1){const s=lado?L-.4:.4,[x,,z]=P(s,0,-.7);b.box('solid',rgb('#94492f'),x,piso+alza+.45-altura(x,z),z,.7,1.5,.9,atan2(v,u))}
  if(D>4.5){const [sa,se]=X(g+.5,L-.4);seto(sa,se,.45,min(1.9,D-3.6))}
 }else if(familia==='villas'){
  // Las Villas: hilera pintada, ventana corrida en el segundo piso y, sobre el andén, muro con portón y tejadillo.
  const t=alza+.12;if(n<2)return
  cara('solid',+id%3?hueso:oscuro,0,L,t-.5,t,.06);losa(blanco,0,L,t-.02,.08,-.2,.12);cara('solid',sombra,0,L,2.62,2.72,.05)
  cristal(.35,L/2-.12,3.5,4.75,.05);cristal(L/2+.12,L-.35,3.5,4.75,.05);for(let k=0,m=max(3,round(L/1.3));k<=m;k++){const s=.35+(L-.7)*k/m;cara('solid',blanco,s-.03,s+.03,3.5,4.75,.07)}
  const g=min(2.8,L*.5),[ga,ge]=X(.25,.25+g),[pa,pe]=X(g+.5,g+1.6),q=villa([familia,0,[fx,fz,u,v,L,D]]);poner('me_p'+(+id%4),pa,pe,.02,2.2,.04);if(L-g>3){const [ca,ce]=X(g+1.85,L-.25);if(ce-ca>.6)poner('me_u0',ca,ce,.8,2.1,.04)}
  if(!q){poner(['me_g1','me_g6','me_g3'][+id%3],ga,ge,.02,2.3,.05);return}
  const Q=(s,y,o)=>[fx+u*s+v*o,y,fz+v*s-u*o],o=q.o,c=muro,W=(m,a,e,l,h)=>b.face(hoja(m),[Q(a,l,o),Q(a,h,o),Q(e,h,o),Q(e,l,o)],c,uvDe(m,[-a,l,-a,h,-e,h,-e,l])),K=(k,a,e,l,h)=>lamina((...f)=>b.face(...f),k,[Q(a,l,o),Q(a,h,o),Q(e,h,o),Q(e,l,o)],nada)
  const [wa,we]=X(.2+g,L);W('panete',wa,we,-.3,.95);K(['bme_r1','bme_r0'][+id%2],wa+.1,we-.1,.95,2.1);K(['bme_q0','bme_q1','me_g6','bme_q0'][+id%4],ga,ge,.02,2.1)
  for(const s of [0,1])b.box('solid',c,...Q(s?L-.12:.12,1.1,o),.26,2.8,.26,atan2(v,u))
  if(+id%3){b.face(hoja('teja'),[Q(0,2.3,o+.35),Q(0,2.62,o-.2),Q(L,2.62,o-.2),Q(L,2.3,o+.35)],nada,uvDe('teja',[0,0,0,.65,L,.65,L,0]))}
  huella(ga-.1,ge+.1,rgb('#cfcdc6'))
 }else{
  // Niza Norte: muro blanco rústico, alero de teja, carpintería de madera y chimenea.
  const o=min(.6,max(.12,D-.1)),pend=cuerpos[0][3],y=alza-pend*o+.03
  pon(hoja('teja'),[P(-.05,y,o),P(-.05,alza+.03,0),P(L+.05,alza+.03,0),P(L+.05,y,o)],tejas[1],uvDe('teja',[0,0,0,o,L,o,L,0]));if(n<2)return
  cielo(madera,0,L,alza-.12,0,o-.05);cara('solid',madera,-.05,L+.05,y-.14,y,o)
  const c=max(1,round(L/3.4)),g=L/c,puerta=floor(r()*c)
  for(let k=0;k<niveles;k++)for(let j=0;j<c;j++){
   const s=(j+.5)*g,w=min(2.2,g-.8)/2,q=.3+k*2.72;if(w<.4)continue
   if(!k&&j===puerta){poner('me_p2',s-.65,s+.65,.02,2.2,.04);continue}
   if(q+2.2>alza)continue
   if(k&&(j+(+id))%3===0){poner('me_u1',s-w,s+w,q-.1,q+2,.04);losa(madera,s-w-.2,s+w+.2,q-.25,.14,0,sale(.9));poner('bme_b0',s-w-.2,s+w+.2,q-.1,q+.8,sale(.9)-.03);continue}
   poner('me_u1',s-w,s+w,q+.6,q+1.95,.04);cara('solid',madera,s-w-.15,s+w+.15,q+1.95,q+2.1,.06)
  }
  if(+id%3){const [x,,z]=P(L*(.2+.6*r()),0,-2.2),h=alza+pend*2.2+.35-altura(x,z)+piso;b.box('solid',blanco,x,h,z,.95,1.7,.7,atan2(v,u));b.box('solid',rgb('#a9583c'),x,h+.93,z,1.15,.14,.9,atan2(v,u))}
  if(D>1.6)for(let k=0;k<3;k++)mata(['bme_m1','bme_m0','bme_m2'][(k+ +id)%3],L*(.12+.38*k),.75,1.7,1.2+.3*r())
  const m=murete([familia,0,[fx,fz,u,v,L,D]]);if(m){
   const Q=(s,y,o)=>[fx+u*s+v*o,y,fz+v*s-u*o]
   for(const [a,e] of m.tramos){
    for(const [d,A,E] of [[.13,a,e],[-.13,e,a]])b.face(hoja('panete'),[Q(A,-.3,m.o+d),Q(A,.75,m.o+d),Q(E,.75,m.o+d),Q(E,-.3,m.o+d)],muro,uvDe('panete',[-A,0,-A,1,-E,1,-E,0]))
    b.face('solid',[Q(a,.75,m.o+.13),Q(a,.75,m.o-.13),Q(e,.75,m.o-.13),Q(e,.75,m.o+.13)],blanco,L4)
    lamina((...f)=>b.face(...f),'bme_r2',[Q(a+.1,.75,m.o),Q(a+.1,1.5,m.o),Q(e-.1,1.5,m.o),Q(e-.1,.75,m.o)],rgb('#8a5a3c'))
   }
  }
 }
}
// --- Portería: caseta de ladrillo con vidrio y losa blanca, reja blanca y una hoja del portón abierta hacia el patio ---
function porteria(b,q,T){
 const [x,z,u,v]=q,{c,caseta,abre,libre}=paso(q),rgb=c=>new T.Color(c),Q=(s,y,o)=>[x-v*s+u*o,y,z+u*s+v*o],nada=rgb('#ffffff'),blanco=rgb('#eceae3')
 const ang=[[-1,-.95],[1,-.95],[1,.95],[-1,.95]].map(([a,o])=>[caseta+a*.95,o]),m=pieles.me_ladrillo
 for(let i=0;i<4;i++){
  const [a,o]=ang[i],[A,O]=ang[(i+1)%4],w=hypot(A-a,O-o),k=(l,h)=>[Q(a,l,o),Q(a,h,o),Q(A,h,O),Q(A,l,O)]
  b.face(hoja('me_ladrillo'),k(-.3,1.1),rgb('#ffd9bd'),uvDe('me_ladrillo',[0,0,0,1.4,w,1.4,w,0]));b.face('glass',k(1.1,2.2),rgb('#50636a'),[2,-1024,2,-1023,0,-1023,0,-1024])
 }
 const [X,,Z]=Q(caseta,0,0),g=atan2(v,u);b.box('solid',blanco,X,2.36,Z,2.4,.32,2.4,g)
 const reja=(...p)=>lamina((...f)=>b.face(...f),'bme_q1',p,nada)
 for(const s of [abre+c*.02,libre+c*.15])b.rod('solid',blanco,Q(s,0,0),Q(s,2.15,0),.07,.07,4)
 reja(Q(libre+c*.15,.08,0),Q(libre+c*.15,2.05,0),Q(libre+c*.15,2.05,3),Q(libre+c*.15,.08,3))
 const t=libre+c*.15+c*3.2;if(c*(abre-t)>.7)reja(Q(t,.08,0),Q(t,2.05,0),Q(abre,2.05,0),Q(abre,.08,0))
}
// Cerca blanca de dos largueros del parque de la Calle 127C.
function cerca(b,[x,z,X,Z],T){
 const L=hypot(X-x,Z-z),u=(X-x)/L,v=(Z-z)/L,N=max(1,round(L/2.4)),c=new T.Color('#eceae3'),g=atan2(v,u)
 for(let k=0;k<=N;k++)b.box('solid',c,x+u*L*k/N,.5,z+v*L*k/N,.16,1.05,.16,g)
 for(let k=0;k<N;k++)for(const y of [.42,.82])for(const s of [.05,-.05]){const Q=(t,h)=>[x+u*L*t/N+v*s,h,z+v*L*t/N-u*s],p=[Q(k,y-.07),Q(k,y+.07),Q(k+1,y+.07),Q(k+1,y-.07)];b.face('solid',s>0?p:p.reverse(),c,L4)}
}
// Cancha pintada sobre el asfalto donde muere la Carrera 71A, con arco y tablero (Cl. 128 Bis B # 71-44).
const eje71=[.149,.989],cancha71=[-4221.4,-2669.5]
function cancha(b,T){
 const [x,z]=cancha71,[p,q]=eje71,c=new T.Color('#e9e7df'),gris=new T.Color('#c9ccca'),Q=(a,e,y)=>[x+q*a+p*e,y,z-p*a+q*e]
 const raya=(a,e,A,E)=>{const l=hypot(A-a,E-e),f=(A-a)/l*.05,g=(E-e)/l*.05;b.face('paint',[Q(a+g,e-f,.215),Q(a-g,e+f,.215),Q(A-g,E+f,.215),Q(A+g,E-f,.215)],c,L4)}
 for(const l of [[-3,-5.5,3,-5.5],[3,-5.5,3,5.5],[3,5.5,-3,5.5],[-3,5.5,-3,-5.5],[-3,0,3,0]])raya(...l)
 for(let k=0;k<12;k++){const a=k*Math.PI/6,e=a+Math.PI/6;raya(1.5*Math.cos(a),1.5*Math.sin(a),1.5*Math.cos(e),1.5*Math.sin(e))}
 const t=(A,B)=>b.rod('steel',gris,A,B,.045,.045,5)
 for(const s of [-1.4,1.4]){t(Q(s,-5.7,.2),Q(s,-5.7,2.1));t(Q(s,-5.7,2.1),Q(s,-6.4,.2))}
 t(Q(-1.4,-5.7,2.1),Q(1.4,-5.7,2.1));t(Q(0,-6.6,.2),Q(0,-6.3,3.5));const [X,,Z]=Q(0,-6.2,0);b.box('solid',c,X,3.3,Z,1.5,.95,.05,atan2(-p,q))
}
// Tapia de ladrillo de un patio trasero; las que dan a un parque llevan la buganvilla de la foto.
function tapia(b,[x,z,X,Z,mata],T){
 const L=hypot(X-x,Z-z),u=(X-x)/L,v=(Z-z)/L,N=ceil(L/7),c=new T.Color('#e0b69c'),Q=(s,y,o)=>[x+u*s+v*o,y,z+v*s-u*o]
 for(let k=0;k<N;k++){
  const a=L*k/N,e=L*(k+1)/N,f=(a,e,o)=>b.face(hoja('me_ladrillo'),[Q(a,-.3,o),Q(a,2.3,o),Q(e,2.3,o),Q(e,-.3,o)],c,uvDe('me_ladrillo',[-a,0,-a,2.6,-e,2.6,-e,0]))
  f(a,e,.1);f(e,a,-.1);b.face('solid',[Q(a,2.3,.1),Q(a,2.3,-.1),Q(e,2.3,-.1),Q(e,2.3,.1)],new T.Color('#b9a99a'),L4)
  if(mata)for(const o of [.3,-.3])lamina((...p)=>b.face(...p),'bme_m1',[Q(a,1.2,o),Q(a,2.95,o),Q(e,2.95,o),Q(e,1.2,o)],new T.Color(k%2?'#ffffff':'#ffc4f0'))
 }
}
export function* dibujar(b,t,n,d,altura,T,mats){
 if(!hayLamina('-media')||!mats['pielPopular-media'])return
 let i=0
 for(const [id,f] of Object.entries(casas[t.id]??{})){casa(b,n,id,f,altura,T);if(++i%3===0)yield}
 if(n<2)return
 for(const q of porterias[t.id]??[])porteria(b,q,T)
 for(const q of cercas[t.id]??[])cerca(b,q,T)
 if(t.id==='-16_-10')cancha(b,T)
 for(const q of tapias[t.id]??[]){tapia(b,q,T);if(++i%24===0)yield}
}
