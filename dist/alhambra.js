// La Alhambra, Malibú y El Batán, de la Diagonal 109 a la 127 y de la Autopista a la Carrera 55: casas en hilera de
// los años setenta, con su cubierta real, portones de reja blanca, muros con caballete de teja y garajes techados.
// Fichas y cierres: source/alhambra/datos.py.
// Láminas y pieles son las de la familia media y los edificios los arma laCabrera.js: ningún material nuevo.
// El detalle va sólo en la fachada a la calle; patios, media distancia y lejos, en una pieza.
import {edificio} from './laCabrera.js'
import {caseta} from './santaAna.js'
import {casas,edificios,familias,muros,cubiertas,tiposCierre,tonos,cierres,porterias,arboles} from './alhambraDatos.js'
import {piezas} from './casasPiezas.js'
import {pieles} from './casasPieles.js'
import {hayLamina} from './casasPopulares.js'
const {hypot,max,min,round,floor,abs,ceil,atan2}=Math
const PISO=2.62,PEND=.42,SUELO=.28,L4=[0,0,0,1,1,1,1,0]
export const celdasAlhambra=[...new Set([casas,edificios,cierres,arboles].flatMap(Object.keys))]
// Si las láminas del barrio no llegaron, el predio se queda con el generador común.
export const sustituye=(id,celda)=>!!(casas[celda]?.[id]||edificios[celda]?.[id])&&hayLamina('-media')
export function arboladoOnce(id,d){
 if(id==='-7_-6')d[2]=d[2].filter(q=>!(q[0]===4&&hypot(q[1][0][0]+1711.4,q[1][0][1]+1669.1)<1))
 for(const a of arboles[id]??[])if(!d[3].some(([x,z])=>(x-a[0])**2+(z-a[1])**2<9))d[3].push([...a])
 // Las jardineras de retiro que trae el mapa quedaban atravesadas en los portones.
 const [i,j]=id.split('_').map(Number),l=cierres[id]
 if(l&&d[8]?.length)d[8]=d[8].filter(([a,c,dx,dz])=>{
  const x=i*256+(a+dx/2)*.01,z=j*256-115+(c+dz/2)*.01
  return !l.some(([,,,,,A,B,C,D])=>{const u=C-A,v=D-B,t=max(0,min(1,((x-A)*u+(z-B)*v)/(u*u+v*v)));return hypot(x-A-u*t,z-B-v*t)<5})
 })
}
// La casa choca con su huella del catastro; aquí, los cierres. Los abiertos dejan pasar hasta la puerta, y la reja baja
// sólo choca donde se dibuja: el garaje y la entrada quedan libres.
export function murosInstitucionales(id,rect){
 for(const [c,x,z,g] of porterias)if(c===id)rect(x,z,2.4,2.4,g,0,false)
 for(const [t,,,entra,lado,x,z,X,Z] of cierres[id]??[]){
  if(t>5)continue
  const L=hypot(X-x,Z-z),[a,e]=entra&&tiposCierre[t]==='baja'?reparto(L,lado).v??[0,0]:[0,L];if(e-a<.1)continue
  const s=(a+e)/2/L;rect(x+(X-x)*s,z+(Z-z)*s,e-a,.3,atan2(Z-z,X-x),0,false)
 }
}
// Cancha de polvo de ladrillo del parque de la Calle 112 (el mapa la traía de asfalto).
const polvo=[[-1711.4,-1669.1],[-1693.8,-1674.3],[-1704,-1708.6],[-1721.6,-1703.4]]
function* parque(b,n,T,altura){
 const c=new T.Color('#b0603c'),blanco=new T.Color('#e8e2d6'),verde=new T.Color('#3f5a45'),[A,B,,D]=polvo,punto=(s,t)=>[A[0]+(B[0]-A[0])*s+(D[0]-A[0])*t,A[1]+(B[1]-A[1])*s+(D[1]-A[1])*t]
 // Superficie pareja entre las cuatro esquinas: el prado se encorva hasta 10 cm y se comía las líneas.
 const [a,e,f,g]=[[0,0],[1,0],[0,1],[1,1]].map(q=>altura(...punto(...q))),Q=(s,t,y)=>{const [x,z]=punto(s,t);return [x,y+(1-t)*(a*(1-s)+e*s)+t*(f*(1-s)+g*s)-altura(x,z),z]}
 const PISO=.42,N=n?6:1;for(let k=0;k<N;k++)b.face('solid',[Q(0,k/N,PISO),Q(1,k/N,PISO),Q(1,(k+1)/N,PISO),Q(0,(k+1)/N,PISO)],c,L4)
 if(n<2)return
 for(const [s,t,S,U] of [[0,0,1,0],[1,0,1,1],[1,1,0,1],[0,1,0,0]])b.face('solid',[Q(S,U,.1),Q(S,U,PISO),Q(s,t,PISO),Q(s,t,.1)],c,L4)
 const raya=(s,t,S,U)=>{const m=Math.ceil((U-t)*6);for(let k=0;k<m;k++){const g=t+(U-t)*k/m,h=t+(U-t)*(k+1)/m,y=PISO+.025;b.face('solid',[Q(s,g,y),Q(S,g,y),Q(S,h,y),Q(s,h,y)],blanco,L4)}}
 for(const s of [.2,.274,.72,.794])raya(s,.17,s+.006,.83);for(const t of [.17,.83])raya(.2,t,.8,t+.003);for(const t of [.32,.68])raya(.274,t,.726,t+.003);raya(.497,.32,.503,.68)
 // Red: cinta blanca, dos parales y tres hilos. Se ve la cancha a través.
 for(const s of [.17,.83])b.rod('steel',verde,Q(s,.5,PISO),Q(s,.5,PISO+1.07),.04,.04,4)
 b.rod('steel',blanco,Q(.17,.5,PISO+1),Q(.83,.5,PISO+1),.035,.035,4);for(const y of [.25,.5,.75])b.rod('steel',verde,Q(.17,.5,PISO+y),Q(.83,.5,PISO+y),.008,.008,3)
 // Malla: parales y dos largueros.
 for(const [s,t,S,U,k] of [[0,0,1,0,4],[1,0,1,1,8],[1,1,0,1,4],[0,1,0,0,8]]){for(let i=0;i<k;i++){const g=i/k;b.rod('steel',verde,Q(s+(S-s)*g,t+(U-t)*g,.25),Q(s+(S-s)*g,t+(U-t)*g,3.2),.035,.035,4)}for(const y of [1.7,3.2])b.rod('steel',verde,Q(s,t,y),Q(S,U,y),.025,.025,4)}
 yield
}
const semillaDe=id=>{let s=Math.imul(id|0,0x9e3779b1)>>>0;return()=>{s=s+0x6d2b79f5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
// Piel sin espejo: u corre al revés de s, porque visto desde la calle s crece hacia la izquierda.
const uvDe=(m,p)=>{const [k,E]=pieles[m];return p.map((v,i)=>i%2?v/E:k*128+64+v/E)}
const hoja=m=>'pielPopular'+(pieles[m][2]??'')
const uvLamina=(k,parte=1)=>{const [a,g,e,l]=piezas[k],i=e-(e-a)*parte;return [e,1-g,e,1-l,i,1-l,i,1-g]}
function recorte(r,g){const o=[];for(let i=0,N=r.length;i<N;i++){const a=r[i],e=r[(i+1)%N],p=g(a),q=g(e);if(p>=0)o.push(a);if(p>=0!==q>=0){const t=p/(p-q);o.push([a[0]+(e[0]-a[0])*t,a[1]+(e[1]-a[1])*t])}}return o}
// Reparto del primer piso entre a y e: portón a un lado, puerta y ventana. Lo comparten la casa y su cierre.
function reparto(L,lado){
 const doble=L>10.2,w=doble?4.6:min(2.7,L*.42),g=[.35,w+.35],p=L>5?[w+.65,w+1.75]:null,v=[(p?p[1]:g[1])+.45,L-.4],o={g,p,v:v[1]-v[0]>.9?v:null}
 if(lado)for(const k in o)if(o[k])o[k]=[L-o[k][1],L-o[k][0]]
 return o
}
// Tramos de cubierta según lo que se entra en el lote: [desde, hasta, alto al empezar, alto al acabar, principal].
function perfil(fam,p,dis){
 const H=p*PISO+.12,k=PEND
 if(fam==='escalon'){const a=3.1+dis*.35,B=PISO+.02;return [[0,a,B,B+a*k,1],[a,a+3.4,H,H+3.4*k,1],[a+3.4,a+6.8,H+3.4*k,H,1],[a+6.8,99,PISO+.15,PISO+.15,0]]}
 if(fam==='placa')return [[0,99,H+.35,H+.35,0]]
 const m=p>1?3.9:4.4;return [[0,m,H,H+m*k,1],[m,2*m,H+m*k,H,1],[2*m,99,p>1&&dis%2?H-.25:PISO+.15,p>1&&dis%2?H-.25:PISO+.15,0]]
}
function casa(b,n,id,[fa,p,mu,color,cu,dis,lado,com,f,cod,dm],cx,cz,altura,T){
 const fam=familias[fa],mat=muros[mu],cub=cubiertas[cu],r=semillaDe(+id),rgb=c=>new T.Color(c),N=dm.length/2,ring=[];for(let i=0;i<N;i++)ring.push([cx+dm[2*i]/10,cz+dm[2*i+1]/10])
 const [x0,z0]=ring[f],[x1,z1]=ring[(f+1)%N],L0=hypot(x1-x0,z1-z0),u=(x1-x0)/L0,v=(z1-z0)/L0
 // Marco de la casa: s a lo largo del frente, t hacia el fondo del lote.
 const R=ring.map(([x,z])=>[(x-x0)*u+(z-z0)*v,(z-z0)*u-(x-x0)*v]);let t0=1e9,s0=1e9,s1=-1e9,t1=-1e9;for(const [s,t] of R){t0=min(t0,t);t1=max(t1,t);s0=min(s0,s);s1=max(s1,s)}
 for(const q of R)q[1]-=t0
 const piso=altura(x0+u*L0/2,z0+v*L0/2)+.12;let hondo=0;for(const [x,z] of ring)hondo=min(hondo,altura(x,z)-piso-.3)
 const W=(s,y,t)=>{const X=x0+u*s-v*(t+t0),Z=z0+v*s+u*(t+t0);return [X,piso+y-altura(X,Z),Z]}
 const plano=(m,q,c,uv)=>b.face(hoja(m),q,c,uvDe(m,uv)),solido=(q,c)=>b.face('solid',q,c,L4)
 const blanco=rgb(color).multiplyScalar(.94+r()*.06),LAD=['me_ladrillo',rgb(['#ffe0c0','#fff0dc','#f4d3b8'][dis%3])],PAN=['panete',blanco],bajo=mat==='panete'?PAN:LAD,alto=mat==='ladrillo'?LAD:PAN,claro=rgb('#e2dfd6'),sombra=rgb('#6b665e')
 const teja={teja:['teja',['#ffffff','#f3dcd0','#e2c8ba','#ffd9cc'][floor(r()*4)]],roja:['me_tejaRoja','#ffffff'],oscura:['plancha',['#4b4d51','#55565a','#44464c'][floor(r()*3)]],gris:['eternit','#c9c7c0'],blanca:['plancha','#e6e6e2'],verde:['plancha','#6f9a7c']}[cub]
 const fondoT=cub==='teja'&&fam!=='placa'?[r()<.5?'eternit':'cemento','#c4beb4']:fam==='placa'?[{gris:'cemento',blanca:'plancha',verde:'plancha'}[cub]??'eternit',teja[1]]:teja
 const culata=fam==='culata',tramos=culata?[[0,99,0,0,1]]:perfil(fam,p,dis),ancho=s1-s0,H=p*PISO+.12,medio=(s0+s1)/2,kc=min(PEND,2.6/(ancho/2))
 const alturaCulata=s=>H+kc*min(s-s0,s1-s)
 // --- Cubierta ---
 const cubrir=(cortes,h,[m,c],uv)=>{
  let g=R;for(const k of cortes)g=recorte(g,k);if(g.length<3)return;c=rgb(c)
  for(const t of T.ShapeUtils.triangulateShape(g.map(e=>new T.Vector2(...e)),[])){
   const e=t.map(i=>g[i]),area=(e[1][0]-e[0][0])*(e[2][1]-e[0][1])-(e[1][1]-e[0][1])*(e[2][0]-e[0][0]);if(abs(area)<.02)continue;if(area>0)e.reverse()
   plano(m,e.map(([s,t])=>W(s,h(s,t),t)),c,e.flatMap(uv))
  }
 }
 if(culata)for(const e of [0,1])cubrir([q=>e?q[0]-medio:medio-q[0]],alturaCulata,teja,([s,t])=>[t,e?s1-s:s-s0])
 else for(const [a,e,h,g,si] of tramos){if(a>=t1)break;const k=(g-h)/(e-a);cubrir([...(a?[q=>q[1]-a]:[]),...(e<99?[q=>e-q[1]]:[])],(s,t)=>h+(t-a)*k,si?teja:fondoT,([s,t])=>[s,k<0?e-t:t-a])}
 const altoEn=(s,t,d)=>{if(culata)return alturaCulata(s);let o=tramos[0];for(const q of tramos)if(t+d*1e-3>=q[0])o=q;const [a,e,h,g]=o;return h+(g-h)*max(0,t-a)/(e-a)}
 // --- Muros ---
 const cortes=culata?[medio]:tramos.slice(1).map(q=>q[0])
 for(let i=0;i<N;i++){
  const A=R[i],E=R[(i+1)%N],q=cod[i],L=hypot(E[0]-A[0],E[1]-A[1]);if(q<0||L<.05)continue
  const calle=q>=100,frente=calle&&abs(E[1]-A[1])<L*.35,D=calle?(q-100)/10:0,U=(E[0]-A[0])/L,V=(E[1]-A[1])/L
  const Q=(s,y,o=0)=>W(A[0]+U*s+V*o,y,A[1]+V*s-U*o) // hacia afuera, +o
  const w=culata?0:1,ks=[0,1];for(const k of cortes){const g=(k-A[w])/(E[w]-A[w]);if(g>.01&&g<.99)ks.push(g)}ks.sort((a,e)=>a-e)
  const liso=(m,c,a,e,l,h,H2=h,o=0)=>plano(m,[Q(a,l,o),Q(a,h,o),Q(e,H2,o),Q(e,l,o)],c,[-a,l,-a,h,-e,H2,-e,l])
  for(let j=1;j<ks.length;j++){
   const a=ks[j-1],e=ks[j],P=g=>[A[0]+(E[0]-A[0])*g,A[1]+(E[1]-A[1])*g],h=altoEn(...P(a+1e-4),0),g=altoEn(...P(e-1e-4),0)
   // Contra la vecina basta lo que asoma por encima de su primer piso.
   const y=q===0?min(p>1?2.4:2,h,g):hondo
   if(n<2&&q&&abs(h-g)<.02&&(e-a)*L>2.6){
    // Ventanas del sombreador de fachadas (edificios.js).
    const l=(e-a)*L,P2=max(1,min(p,round(h/PISO))),B=max(1,round(l/3.4)),k=(2+dis%3)*1024+(q>1?256:512)+128,c=P2*512+(4+(mat==='ladrillo'?0:2))*16+.25
    b.face('urbano',[Q(a*L,y),Q(a*L,h),Q(e*L,g),Q(e*L,y)],mat==='ladrillo'?rgb('#d9a383'):blanco,[k,c,k,c+P2,k+B,c+P2,k+B,c]);continue
   }
   if(max(h,g)-y<.05)continue
   const dos=mat==='mixta'&&p>1&&q&&min(h,g)>PISO+.4
   if(dos){liso(...bajo,a*L,e*L,y,PISO);liso(...alto,a*L,e*L,PISO,h,g)}else liso(...(q?bajo:r()<.7?PAN:bajo),a*L,e*L,y,h,g)
  }
  if(n<2)continue
  if(q>1&&!calle&&L>2.6&&p>1&&[-1.1,0,1.1].every(d=>altoEn((A[0]+E[0])/2+U*d,(A[1]+E[1])/2+V*d,0)>PISO+2.1)){const k=min(2.2,L-1);b.face('carpinteria-media',[Q(L/2-k/2,PISO+.85,.03),Q(L/2-k/2,PISO+2.05,.03),Q(L/2+k/2,PISO+2.05,.03),Q(L/2+k/2,PISO+.85,.03)],rgb('#ffffff'),uvLamina('me_s0'))}
  if(calle&&L>1.3)fachada({Q,L,D,frente,principal:i===f,tope:s=>altoEn(A[0]+U*s,A[1]+V*s,0)})
 }
 // --- Muro del segundo piso retirado, con sus ventanas ---
 const altos=[]
 if(fam==='escalon'&&p>1){
  const a=tramos[0][1],h0=tramos[0][3],k=[];for(let i=0;i<N;i++){const A=R[i],E=R[(i+1)%N];if(A[1]<a!==E[1]<a)k.push(A[0]+(E[0]-A[0])*(a-A[1])/(E[1]-A[1]))}
  k.sort((a,e)=>a-e);for(let j=1;j<k.length;j+=2){
   const A=k[j-1],E=k[j],L=E-A;if(L<.5)continue
   altos.push([A,E]);plano(alto[0],[W(A,h0-.05,a),W(A,H,a),W(E,H,a),W(E,h0-.05,a)],alto[1],[-A,h0,-A,H,-E,H,-E,h0])
   if(n===2&&L>2)for(let q=0,c=L>5.4?2:1;q<c;q++){const s=A+L*(q+.5)/c,w=min(1.5,L/c*.32),y=H-1.2;b.face('carpinteria-media',[W(s-w,y,a-.03),W(s-w,H-.22,a-.03),W(s+w,H-.22,a-.03),W(s+w,y,a-.03)],rgb('#ffffff'),uvLamina(dis%2?'me_u0':'me_s0'))}
  }
 }
 if(n<2)return
 // --- Aleros del frente y, si es de ladrillo, la aleta que separa una casa de la otra ---
 if(fam!=='placa'&&!culata&&cod[f]>=100){
  // Alero sobre un tramo de muro de (s,t) a (S,Z), con su canto y la sombra debajo.
  const alero=(s,t,S,Z,y)=>{const o=.42,h=y-o*PEND;plano(teja[0],[W(s,h,t-o),W(s,y,t),W(S,y,Z),W(S,h,Z-o)],rgb(teja[1]),[s,-o,s,0,S,0,S,-o]);solido([W(s,h-.15,t-o),W(s,h+.02,t-o),W(S,h+.02,Z-o),W(S,h-.15,Z-o)],claro);solido([W(s,h-.13,t),W(s,h-.13,t-o),W(S,h-.13,Z-o),W(S,h-.13,Z)],sombra)}
  const cumbre=tramos[0][1];for(let i=0;i<N;i++){const A=R[i],E=R[(i+1)%N];if(cod[i]>=100&&E[0]-A[0]>1.2&&abs(E[1]-A[1])<.6&&max(A[1],E[1])<cumbre-.6)alero(A[0],A[1],E[0],E[1],altoEn(A[0],(A[1]+E[1])/2,0))}
  if(fam==='escalon'&&p>1){
   for(const [A,E] of altos)alero(A,cumbre,E,cumbre,H)
   const g=.2,e=tramos[1][1],y=PISO-.25,s=s0,A=-.3,k=[W(s,y,A),W(s,PISO+.75,A),W(s,H+.4,tramos[1][0]-.5),W(s,H+.4+(e-tramos[1][0])*PEND,e)],m=k.map((q,i)=>[W(s+g,[y,PISO+.75,H+.4,H+.4+(e-tramos[1][0])*PEND][i],[A,A,tramos[1][0]-.5,e][i])][0])
   // Por los dos lados y por encima, en tres piezas cada cara.
   const [B0,C0]=[W(s,PISO,tramos[1][0]-.5),W(s+g,PISO,tramos[1][0]-.5)],[Bf,Cf]=[W(s,H-.1,e),W(s+g,H-.1,e)],uv=[0,0,0,2,3,3,3,0]
   plano(bajo[0],[k[0],k[1],k[2],B0].reverse(),bajo[1],uv);plano(bajo[0],[m[0],m[1],m[2],C0],bajo[1],uv);plano(bajo[0],[B0,k[2],k[3],Bf].reverse(),bajo[1],uv);plano(bajo[0],[C0,m[2],m[3],Cf],bajo[1],uv)
   plano(bajo[0],[k[0],k[1],m[1],m[0]],bajo[1],[0,0,0,1,.2,1,.2,0]);solido([k[1],k[2],m[2],m[1]],claro);solido([k[2],k[3],m[3],m[2]],claro)
  }
 }
 // Recreo de los Frailes: chimenea ancha de ladrillo por fuera de la fachada, con remate blanco.
 if(cub==='oscura'&&mat==='ladrillo'&&cod[f]>=118&&abs(+id)%5<3){
  const s=lado?.75:L0-.75,[X,,Z]=W(s,0,-t0-.12),y0=altura(X,Z),alta=piso-y0+max(...tramos.map(q=>max(q[2],q[3])),culata?H+kc*ancho/2:0)+.45,g=atan2(v,u)
  const C=Math.cos(g),S=Math.sin(g),K=[[-.57,.3],[-.57,-.3],[.57,-.3],[.57,.3]].map(([e,o])=>[X+e*C-o*S,Z+e*S+o*C])
  for(let i=0;i<4;i++){const A=K[i],E=K[(i+1)%4],l=i%2?1.14:.6;plano('me_ladrillo',[[A[0],-.2,A[1]],[A[0],alta,A[1]],[E[0],alta,E[1]],[E[0],-.2,E[1]]],LAD[1],[0,0,0,alta,l,alta,l,0])}
  b.box('solid',rgb('#e9e6de'),X,alta+.1,Z,1.3,.2,.75,g)
 }
 // Chimenea y tanque: lo que asoma sobre la hilera.
 if(p>1&&dis<2&&abs(+id)%3===0&&t1>7&&fam!=='placa'&&cub!=='oscura'){const [X,,Z]=W(s1-.8,0,min(5.2,t1-1)),y=piso+altoEn(s1-.8,5.2,0)-altura(X,Z);b.box('solid',mat==='ladrillo'?rgb('#a8593c'):blanco,X,y+.2,Z,.75,1.7,.6,atan2(v,u));b.box('solid',claro,X,y+1.1,Z,1,.12,.85,atan2(v,u))}
 // Locales frente al parque: cortinas metálicas, toldo, franja del aviso sin letras y cajones de fruta en el retiro.
 function local(Q,L,D,cara,tapa,bajoT){
  const c=max(1,round(L/3.2)),g=L/c,o=min(1.7,max(.5,D-.2)),toldo=rgb(['#e0913a','#3f7d4a','#c8452f','#d9b23c'][abs(+id)%4])
  for(let k=0;k<c;k++)b.face('carpinteria',[Q(k*g+.2,.03,.03),Q(k*g+.2,2.25,.03),Q((k+1)*g-.2,2.25,.03),Q((k+1)*g-.2,.03,.03)],rgb('#ffffff'),uvLamina(['c0','t1','c2'][(k+dis)%3]))
  cara(rgb(dis%2?'#7aa52f':'#2f6b4a'),0,L,2.62,3.2,.08)
  solido([Q(0,2.2,o),Q(0,2.6,.05),Q(L,2.6,.05),Q(L,2.2,o)],toldo);solido([Q(0,2.58,.05),Q(0,2.18,o),Q(L,2.18,o),Q(L,2.58,.05)],toldo.clone().multiplyScalar(.5));cara(toldo,0,L,2,2.2,o)
  if(D>1.6)for(let k=0;k<c*2;k++){const s=(k+.5)*g/2,[X,,Z]=Q(s,0,.75);for(const [y,t] of [[.5,'#3d6b3f'],[.78,['#d8862c','#b8322a','#86a83a','#e0c23c'][(k+dis)%4]]])b.box('solid',rgb(t),X,y,Z,.95,.26,.6,atan2(v,u))}
 }
 function fachada({Q,L,D,frente,principal,tope}){
  const poner=(k,a,e,l,h,o=.03)=>b.face('carpinteria-media',[Q(a,l,o),Q(a,h,o),Q(e,h,o),Q(e,l,o)],rgb('#ffffff'),uvLamina(k)),cara=(c,a,e,l,h,o)=>solido([Q(a,l,o),Q(a,h,o),Q(e,h,o),Q(e,l,o)],c),tapa=(c,a,e,y,o0,o1)=>solido([Q(a,y,o1),Q(a,y,o0),Q(e,y,o0),Q(e,y,o1)],c),bajoT=(c,a,e,y,o0,o1)=>solido([Q(a,y,o0),Q(a,y,o1),Q(e,y,o1),Q(e,y,o0)],c)
  const ventana=['me_u0','me_u0','me_u3','me_u1'][dis],chica=['me_s0','me_s0','me_s1','me_s1'][dis],baja=cub==='oscura'?'me_v0':fam==='escalon'?['me_v0','me_u0','me_v0','me_u4'][dis]:ventana
  if(!frente){// Costado de esquina.
   const c=max(1,round(L/4.6)),g=L/c;for(let k=0;k<p;k++)for(let j=0;j<c;j++)if((j+k+dis)%3&&tope((j+.5)*g)>k*PISO+2.2)poner(chica,(j+.5)*g-min(.7,g*.3),(j+.5)*g+min(.7,g*.3),k*PISO+1,k*PISO+2.15);return
  }
  if(principal&&L>3.4){
   if(L>14.5){// Hilera de casas en un solo predio: un módulo por casa.
    const c=round(L/7.6),w=L/c;for(let k=0;k<c;k++){const e=reparto(w,k%2),m=q=>q.map(s=>s+k*w);poner('me_g0',...m(e.g),.03,2.2);if(e.p)poner('me_p1',...m(e.p),.05,2.2);if(e.v)poner(baja,...m(e.v),.75,2.15)}
   }else{const {g,p:pu,v}=reparto(L,lado)
   if(com===2)local(Q,L,D,cara,tapa,bajoT);else if(com){// Casa de oficina o local: vitrina oscura de lado a lado y puerta de vidrio.
    poner('me_g1',.4,min(L-.4,3.4),.05,2.35);if(L>5)poner('me_u3',3.8,L-.4,.35,2.35)
   }else{poner(['me_g0','me_g2','me_g1','me_g4'][(dis+cu)%4],...g,.03,2.2);if(pu)poner(['me_p1','me_p0','me_p2','me_p0'][dis],...pu,.05,2.2);if(v){poner(baja,...v,.75,2.15);cara(claro,v[0]-.08,v[1]+.08,.64,.75,.08);tapa(claro,v[0]-.08,v[1]+.08,.75,0,.08)}}}
  }else if(L>1.6)poner(chica,L/2-min(.9,L*.34),L/2+min(.9,L*.34),.85,2.1)
  if(p<2||fam==='escalon'||com===2)return
  // Losa entre pisos y ventanas corridas: así son las hileras de la 121.
  const o=min(.32,max(.06,D-.2)),c=max(1,round(L/3.7)),g=L/c
  if(dis%2===0||com){cara(claro,0,L,PISO-.14,PISO+.08,o);tapa(claro,0,L,PISO+.08,0,o);bajoT(sombra,0,L,PISO-.14,0,o)}
  for(let k=1;k<p;k++){
   const y=k*PISO+.1
   for(let j=0;j<c;j++){
    const s=(j+.5)*g,w=min(1.6,g/2-.28);if(w<.35)continue
    if(dis===1&&!j&&D>1.6&&g>2.4){const f=min(1,D-.5);poner('me_u0',s-w,s+w,y+.02,y+2.1);cara(claro,s-w-.25,s+w+.25,y-.16,y,f);tapa(claro,s-w-.25,s+w+.25,y,0,f);bajoT(sombra,s-w-.25,s+w+.25,y-.16,0,f);b.face('carpinteria-media',[Q(s-w-.2,y,f-.04),Q(s-w-.2,y+.9,f-.04),Q(s+w+.2,y+.9,f-.04),Q(s+w+.2,y,f-.04)],rgb('#ffffff'),uvLamina('bme_b0'));continue}
    const W2=(j+dis)%3===2?w*.62:w;poner(W2<w?chica:ventana,s-W2,s+W2,y+.82,y+2.12)
   }
   cara(claro,.3,L-.3,y+.73,y+.82,.07)
  }
  // La placa remata en cornisa volada.
  if(fam==='placa'){cara(claro,-.02,L+.02,H-.12,H+.38,.3);bajoT(sombra,-.02,L+.02,H-.12,0,.3);tapa(claro,-.02,L+.02,H+.38,0,.3)}
 }
}
// --- Cierres de antejardín: la calle queda del lado +o ---
function* linderos(b,n,id,T){
 const rgb=c=>new T.Color(c),blanco=rgb('#ffffff'),hojas=rgb('#8f9a86'),claro=rgb('#e6e3da');let cuenta=0
 for(const [ti,to,va,entra,lado,x,z,X,Z,fondo] of cierres[id]??[]){
  const tipo=tiposCierre[ti],tono=tonos[to],[M,c]=tono==='ladrillo'?['me_ladrillo',rgb('#ffe0c0')]:['panete',rgb(tono)],L=hypot(X-x,Z-z),u=(X-x)/L,v=(Z-z)/L,Q=(s,y,o)=>[x+u*s+v*o,y,z+v*s-u*o]
  const plano=(m,q,c,uv)=>b.face(hoja(m),q,c,uvDe(m,uv)),solido=(q,c)=>b.face('solid',q,c,L4),lamina=(k,a,e,l,h,o=0,parte=1)=>b.face('carpinteria-media',[Q(a,l,o),Q(a,h,o),Q(e,h,o),Q(e,l,o)],blanco,uvLamina(k,parte))
  const muro=(a,e,h)=>{plano(M,[Q(a,-.3,.1),Q(a,h,.1),Q(e,h,.1),Q(e,-.3,.1)],c,[-a,-.3,-a,h,-e,h,-e,-.3]);if(n<2)return;plano(M,[Q(e,-.3,-.1),Q(e,h,-.1),Q(a,h,-.1),Q(a,-.3,-.1)],c,[e,-.3,e,h,a,h,a,-.3]);solido([Q(a,h,.12),Q(a,h,-.12),Q(e,h,-.12),Q(e,h,.12)],claro)}
  const caballete=(a,e,h,w=.34)=>{for(const s of [1,-1]){const A=s>0?a:e,E=s>0?e:a;plano('teja',[Q(A,h-.02,w*s),Q(A,h+w*.6,0),Q(E,h+w*.6,0),Q(E,h-.02,w*s)],blanco,[A,0,A,w*1.2,E,w*1.2,E,0])}}
  const seto=(a,e,l,h,f,g)=>{plano('me_seto',[Q(a,l,f),Q(a,h,f),Q(e,h,f),Q(e,l,f)],[hojas,blanco,blanco,hojas],[-a,l,-a,h,-e,h,-e,l]);if(n===2)plano('me_seto',[Q(a,h,f),Q(a,h,f-g),Q(e,h,f-g),Q(e,h,f)],blanco,[a,0,a,g,e,g,e,0])}
  // Rejas: paneles de unos 2,7 m, sin estirar los barrotes.
  const reja=(k,a,e,l,h,m=2.7)=>{const N=n<2?1:max(1,round((e-a)/m));for(let i=0;i<N;i++)lamina(k,a+(e-a)*i/N,a+(e-a)*(i+1)/N,l,h)}
  const piso=(a,e,m,c)=>{const f=max(.5,fondo);plano(m,[Q(a,SUELO,.05),Q(a,SUELO,-f),Q(e,SUELO,-f),Q(e,SUELO,.05)],c,[a,0,a,f,e,f,e,0])}
  const machon=(s,h)=>{if(n<2)return;plano(M,[Q(s-.17,-.2,.17),Q(s-.17,h,.17),Q(s+.17,h,.17),Q(s+.17,-.2,.17)],c,[0,0,0,h,.34,h,.34,0]);for(const [d,o,O] of [[-.17,-.17,.17],[.17,.17,-.17]])plano(M,[Q(s+d,-.2,o),Q(s+d,h,o),Q(s+d,h,O),Q(s+d,-.2,O)],c,[0,0,0,h,.34,h,.34,0]);solido([Q(s-.2,h,.2),Q(s-.2,h,-.2),Q(s+.2,h,-.2),Q(s+.2,h,.2)],claro)}
  const {g,p,v:resto}=reparto(L,lado),negra=va===2,porton=negra?'bme_q0':'bme_q1',baranda=negra?'bme_r0':'bme_r1'
  if(++cuenta%12===0)yield
  if(!n){if(tipo==='garaje')plano('teja',[Q(0,2.35,.3),Q(0,2.8,-fondo),Q(L,2.8,-fondo),Q(L,2.35,.3)],blanco,[0,0,0,fondo,L,fondo,L,0]);continue}
  if(!entra){// Costado de esquina.
   if(tipo==='seto'){seto(0,L,-.1,1.8,.05,.6);continue}
   if(tipo==='abierto')continue
   if(tipo==='baja'){muro(0,L,.45);reja('bme_r1',0,L,.45,1.05,2.2);continue}
   muro(0,L,2.05);if(tipo==='teja'||tipo==='garaje')caballete(0,L,2.05);continue
  }
  if(tipo==='comercio'){piso(0,L,'tablon',rgb('#d9d5cc'));continue}
  if(tipo==='abierto'||tipo==='baja'){
   piso(...g,va?'tablon':'adoquin',rgb('#e4d8cc'));if(p)piso(...p,'cemento',rgb('#d0ccc2'))
   if(n===2)for(const [a,e] of resto?[resto]:[]){
    if(tipo==='baja'){muro(a,e,.42);reja('bme_r1',a,e,.42,1.02,2);seto(a+.3,e-.3,.1,.55,-.5,.5)}
    else mata(['bme_m0','bme_m1','bme_m2'][va],(a+e)/2,-min(1,fondo/2),1.6,1.15)
   }
   continue
  }
  if(tipo==='seto'){
   const s=[g[0]-.3,g[1]+.3];if(s[0]>.4)seto(0,s[0],-.1,1.75,.05,.7);if(L-s[1]>.4)seto(s[1],L,-.1,1.75,.05,.7);reja(porton,...g,.04,2.05);piso(...g,'tablon',rgb('#e4d8cc'));machon(g[0]-.15,2.15);machon(g[1]+.15,2.15);continue
  }
  if(tipo==='garaje'){
   // Garaje techado: frente en la línea del cierre y teja que sube hasta la casa.
   const f=fondo,h=2.42,y=min(2.75,h+f*.14),k=va===1?['eternit',rgb('#d6d4cc')]:['teja',blanco]
   plano(M,[Q(0,-.3,0),Q(0,h,0),Q(L,h,0),Q(L,-.3,0)],c,[0,-.3,0,h,-L,h,-L,-.3]);plano(k[0],[Q(0,h-.08,.35),Q(0,y,-f),Q(L,y,-f),Q(L,h-.08,.35)],k[1],[0,0,0,f+.35,L,f+.35,L,0])
   if(n===2){solido([Q(0,h-.2,.34),Q(0,h-.03,.34),Q(L,h-.03,.34),Q(L,h-.2,.34)],claro);solido([Q(0,h-.18,0),Q(0,h-.18,.34),Q(L,h-.18,.34),Q(L,h-.18,0)],rgb('#8a857b'))}
   for(const [s,A,E] of [[0,-f,0],[L,0,-f]])plano(M,[Q(s,-.3,A),Q(s,A?y:h,A),Q(s,E?y:h,E),Q(s,-.3,E)],c,[0,0,0,h,f,h,f,0])
   const G=[['me_g2','me_g0','me_g6'][va]],ancha=g[1]-g[0]>3.4;if(ancha){const m=(g[0]+g[1])/2;lamina(G[0],g[0],m,.03,2.15,.03);lamina(G[0],m,g[1],.03,2.15,.03)}else lamina(G[0],...g,.03,2.15,.03)
   if(p)lamina(['me_p0','me_p1','me_p3'][va],...p,.03,2.15,.03);if(resto)lamina(va===2?'me_v1':'me_v0',resto[0],min(resto[1],resto[0]+2.4),.95,2.05,.03);continue
  }
  // Rejas, muro con reja y muro con caballete de teja: el patio de adentro es duro.
  const duro=va?['cemento','#cbc7bd']:['tablon','#dcd3c8'];piso(0,L,duro[0],rgb(duro[1]))
  machon(.17,2.2);machon(L-.17,2.2)
  if(tipo==='rejas'){muro(.3,min(L-.3,lado?g[0]-.05:.3),.55);const a=.34,e=L-.34;reja(porton,...g,.05,2.05);const o=lado?[a,g[0]-.05]:[g[1]+.05,e];if(o[1]-o[0]>.5){muro(...o,.5);reja(baranda,...o,.5,1.95)}continue}
  reja(porton,...g,.05,2.05);machon(lado?g[0]-.14:g[1]+.14,2.3)
  const o=lado?[.34,g[0]-.3]:[g[1]+.3,L-.34];if(o[1]-o[0]<.5)continue
  if(tipo==='muro'){muro(...o,1.05);reja(baranda,...o,1.05,2)}
  else{muro(...o,1.75);caballete(...o,1.75);caballete(g[0]-.35,g[1]+.35,2.3,.5);if(n===2&&va&&o[1]-o[0]>1.6)seto(o[0]+.1,o[1]-.1,1.5,2.2,-.12,.45)}
  function mata(k,s,o,w,h){for(const d of [.35,-.35])b.face('carpinteria-media',[Q(s-w/2,.2,o-d),Q(s-w/2,h,o-d),Q(s+w/2,h,o+d),Q(s+w/2,.2,o+d)],blanco,uvLamina(k))}
 }
}
export function* dibujar(b,t,n,d,altura,T,mats){
 if(!hayLamina('-media')||!mats['pielPopular-media'])return
 const [i,j]=t.id.split('_').map(Number);let k=0
 for(const [id,f] of Object.entries(casas[t.id]??{})){casa(b,n,id,f,i*256,j*256-115,altura,T);if(++k%3===0)yield}
 for(const [id,f] of Object.entries(edificios[t.id]??{})){edificio(b,n,id,f,altura,T,mats);yield}
 yield* linderos(b,n,t.id,T)
 if(t.id==='-7_-6')yield* parque(b,n,T,altura)
 if(n)for(const [c,x,z,g,w] of porterias)if(c===t.id)caseta(b,n,x,z,T,0,g,!!w)
}
