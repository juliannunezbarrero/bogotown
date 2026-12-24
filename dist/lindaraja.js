// Lindaraja, al occidente de la Boyacá y al norte de la 127: el Parque Rincón de Lindaraja con sus senderos de ladrillo y tierra, y
// los conjuntos de la ladera: casas de ladrillo en hilera, bloques con balcones, edificios blancos de cedro y teja, vías de adoquín,
// tapias, porterías y parqueaderos. Las fichas y los trazos salen de source/lindaraja/datos.py.
// Sin materiales nuevos. El detalle va sólo en los lados que dan a una vía o sendero; el resto, la media distancia y lejos, en una
// pieza con las ventanas del sombreador ('urbano').
import {caminos,pisosDuros,edificios,hileras,arboles,muebles,muros,garitas,bahias,puentes,canchas,plazoleta} from './lindarajaDatos.js'
import {pieles} from './casasPieles.js'
import {dibujarParques} from './parques.js'
import {cupo} from './cupos.js'
import {dentro,lados,pinceles,cotas,seto} from './pinceles.js'
const {hypot,max,min,round,floor,ceil,abs,atan2,cos,sin,PI}=Math
const LAD='ladrilloFoto',CON='concretoFoto',PISO=2.7,BAJOS=3
const celda=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)
export const celdasLindaraja=[...new Set([caminos,edificios,hileras,arboles,muebles,muros,garitas].flatMap(o=>Object.keys(o)))]
export const sustituye=(id,c)=>!!edificios[c]?.[id]
export const altoDe=([f,,pisos])=>f==='porteria'?3.4:pisos*PISO+.6
// Un predio de casas puede cruzar de celda: su ficha se busca por número.
const tipoDe=Object.assign({},...Object.values(edificios))
const azar=(x,z)=>{const h=sin(x*12.9898+z*78.233)*43758.5453;return h-floor(h)}
// --- Vías y senderos: tono -> [material o piel, color, bordillo] ---
const TONOS={A:['road','#b8b8ba','#c3c0b6'],O:['adoquin','#a98478','#b59a86'],N:['adoquin','#e39a78','#cfa58a'],L:['adoquin','#cf8f72',null],T:['old','#e8cfae',null]}
// Franja a lo largo de un eje, con las esquinas a inglete y cortes cada `paso` metros para seguir la ladera.
function franja(p,paso){
 const o=[];for(let k=1;k<p.length;k++){const [a,c]=p[k-1],[e,f]=p[k],L=hypot(e-a,f-c),m=max(1,ceil(L/paso));for(let j=k>1?1:0;j<=m;j++)o.push([a+(e-a)*j/m,c+(f-c)*j/m])}
 let d=0;return o.map(([x,z],k)=>{
  const A=o[max(0,k-1)],B=o[min(o.length-1,k+1)],n=q=>{const l=hypot(...q)||1;return [q[0]/l,q[1]/l]},t=n([B[0]-A[0],B[1]-A[1]]),s=k?n([x-A[0],z-A[1]]):t,g=min(1.6,1/max(.3,t[0]*s[0]+t[1]*s[1]))
  if(k)d+=hypot(x-A[0],z-A[1]);return [x,z,-t[1]*g,t[0]*g,d]})
}
function suelo(b,T,mats,m,c,q,y){
 // Tres o cuatro puntos en planta, en cualquier orden, mirando al cielo. En las curvas cerradas la franja se tuerce: va en triángulos.
 const area=(i,j,k)=>(q[j][0]-q[i][0])*(q[k][1]-q[i][1])-(q[j][1]-q[i][1])*(q[k][0]-q[i][0]),A=area(0,1,2),B=q[3]?area(0,2,3):A
 if(q[3]&&(A*B<=0||min(abs(A),abs(B))<.01)){for(const [S,i,j] of [[A,1,2],[B,2,3]])if(abs(S)>=.01)suelo(b,T,mats,m,c,[q[0],q[i],q[j]],y);return}
 if(abs(A)<.004)return
 if(A>0)q=[...q].reverse()
 const piel=pieles[m];let M=m,uv
 if(piel&&mats.pielPopular){
  // La capa va en la parte entera de u: las vueltas completas se restan para no salirse de ella.
  const E=piel[1],k=round(q[0][0]/E),j=round(q[0][1]/E);M='pielPopular';uv=q.flatMap(([x,z])=>[piel[0]*128+64+x/E-k,z/E-j])}else{if(piel)M='pavers';const E=m==='road'?6.3:m==='old'?5.3:3;uv=q.flatMap(([x,z])=>[x/E,z/E])}
 b.face(M,q.map(([x,z])=>[x,y,z]),c,uv)
}
function via(b,n,[tono,w,p],T,mats){
 const [m,c,borde]=TONOS[tono],calle=!!borde,f=franja(p,n===2?3.6:9),col=new T.Color(c),y=(calle?.2:.215)+(n<2?.05:0)+(tono==='N'?.004:0),N=n===2&&w>2?2:1
 for(let k=1;k<f.length;k++){
  const a=f[k-1],e=f[k],P=(q,s)=>[q[0]+q[2]*s,q[1]+q[3]*s]
  for(let j=0;j<N;j++){const s=-w+2*w*j/N,t=-w+2*w*(j+1)/N;suelo(b,T,mats,m,col,[P(a,s),P(a,t),P(e,t),P(e,s)],y)}
  // Bordillo: canto y tapa del lado de adentro.
  if(n===2&&calle)for(const s of [-1,1]){
   const A=P(a,w*s),B=P(e,w*s);if(cruza((A[0]+B[0])/2,(A[1]+B[1])/2))continue
   const C=P(a,(w+.24)*s),D=P(e,(w+.24)*s),g=new T.Color(borde),q=[[A[0],y,A[1]],[A[0],.33,A[1]],[B[0],.33,B[1]],[B[0],y,B[1]]]
   b.face('solid',s<0?q.reverse():q,g,[0,0,0,1,1,1,1,0]);suelo(b,T,mats,'solid',g,[A,C,D,B],.33)
  }
 }
}
// Donde una vía entra en otra o en un parqueadero no hay bordillo.
const cruza=(x,z)=>!lejos(calles,x,z,-.4)||patios.some(r=>dentro(r,x,z))
function losa(b,n,p,T,mats,m='adoquin',c='#e39a78',y=.19){
 // Parqueadero o plazoleta: el contorno cortado en franjas de 4 m para que siga el suelo.
 const paso=n===2?4:12,X=p.map(q=>q[0]),x0=min(...X),x1=max(...X),col=new T.Color(c),corta=(r,k,s)=>{const o=[];for(let i=0;i<r.length;i++){const a=r[i],e=r[(i+1)%r.length],A=(a[0]-k)*s,E=(e[0]-k)*s;if(A>=0)o.push(a);if(A*E<0){const t=A/(A-E);o.push([k,a[1]+(e[1]-a[1])*t])}}return o}
 for(let x=x0;x<x1;x+=paso){
  let r=corta(corta(p,x,1),x+paso,-1);if(r.length<3)continue
  const v=q=>q.map(([a,c])=>[c,a]),Z=r.map(q=>q[1]),z1=max(...Z)
  for(let z=min(...Z);z<z1;z+=paso){const s=v(corta(corta(v(r),z,1),z+paso,-1));if(s.length<3)continue
   for(const t of T.ShapeUtils.triangulateShape(s.map(q=>new T.Vector2(...q)),[]))suelo(b,T,mats,m,col,t.map(i=>s[i]),y+(n<2?.05:0))}
 }
}
// --- Carga de la celda: los senderos nuevos reemplazan los del mapa, las vías salen en el plano y ningún árbol queda encima ---
const ejes=Object.values(caminos).flat(),nuevos=ejes.filter(e=>e[0]==='L'||e[0]==='T'),calles=ejes.filter(e=>TONOS[e[0]][2]),patios=Object.values(pisosDuros).flat().map(p=>p.flat())
function lejos(l,x,z,r){for(const [,w,p] of l)for(let k=1;k<p.length;k++){const [a,c]=p[k-1],u=p[k][0]-a,v=p[k][1]-c,t=max(0,min(1,((x-a)*u+(z-c)*v)/(u*u+v*v||1)));if(hypot(x-a-u*t,z-c-v*t)<w+r)return false}return true}
const esquinas=([,x,z,a,L,W],f=0)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>[x+cos(a)*(L/2+f)*i-sin(a)*(W/2+f)*j,z+sin(a)*(L/2+f)*i+cos(a)*(W/2+f)*j])
const PARQUE=[-4790,-4335,-2405,-2135]
export function arboladoOnce(id,d){
 if(!celdasLindaraja.includes(id))return
 const enParque=([x,z])=>x>PARQUE[0]&&x<PARQUE[1]&&z>PARQUE[2]&&z<PARQUE[3]
 d[2]=d[2].filter(([t,p])=>t!==6||!p.every(enParque)||p.filter(([x,z])=>!lejos(nuevos,x,z,4)).length*2<p.length)
 // El pasto en láminas grandes asomaba por encima de las calles de la ladera: donde cruza una, queda el prado del piso base.
 const puntos=[...(caminos[id]??[]).map(e=>e[2]),...d[0].map(v=>v[3])].flatMap(p=>franja(p,6))
 for(const z of d[2])if(z[0]<3&&(z[2]==='ladera'||z[2]==='cobertura')){const r=z[1].flat();if(puntos.some(([x,y])=>dentro(r,x,y)))z[2]='mapa'}
 // La cancha del parque es de grama sintética y el tenis, azul: las pinta este módulo.
 d[2]=d[2].filter(([t,p])=>t!==4||!Object.values(canchas).flat().some(([,x,z])=>hypot(x-p.reduce((s,q)=>s+q[0],0)/p.length,z-p.reduce((s,q)=>s+q[1],0)/p.length)<4))
 for(const c of canchas[id]??[])d[2].push([5,esquinas(c),'mapa'])
 for(const [,w,p] of caminos[id]??[]){const f=franja(p,40);d[2].push([5,[...f.map(q=>[q[0]+q[2]*w,q[1]+q[3]*w]),...f.reverse().map(q=>[q[0]-q[2]*w,q[1]-q[3]*w])],'mapa'])}
 for(const p of pisosDuros[id]??[])d[2].push([5,p.map(q=>[...q]),'mapa'])
 if(id===celda(...plazoleta.c))d[2].push([5,plazoleta.p.map(q=>[...q]),'mapa'])
 const plaza=plazoleta.p.flat()
 d[3]=d[3].filter(([x,z])=>lejos(ejes,x,z,.9)&&!dentro(plaza,x,z)&&!patios.some(r=>dentro(r,x,z)))
 for(const a of arboles[id]??[])if(!d[3].some(([x,z])=>(x-a[0])**2+(z-a[1])**2<9))d[3].push([...a])
}
export const parqueaderos=Object.values(bahias).flat().map((f,i)=>({id:'lindaraja.'+i,suelo:.2,cupos:f.map(([x,z,a])=>cupo(x,z,a,{ocupado:azar(x,z)<.62}))}))
export function murosInstitucionales(id,rect){
 for(const [tipo,x,z,a] of muebles[id]??[]){const [w,f]={banca:[1.7,.6],luz:[.2,.2],mesa:[1.6,1.9],juego:[1.5,3],cesta:[.45,.45]}[tipo];rect(x,z,w,f,a)}
 for(const [t,p] of muros[id]??[])for(let k=1;k<p.length;k++){const [a,c]=p[k-1],[e,f]=p[k];rect((a+e)/2,(c+f)/2,hypot(e-a,f-c),t.startsWith('seto')?.8:.3,atan2(f-c,e-a))}
 for(const [,x,z,a,w,f] of garitas[id]??[])rect(x,z,w,f,a)
 if(id===celda(...plazoleta.c))rect(...plazoleta.c,1.3,1.3,0)
}
// --- Muros del borde: tapia blanca con teja, muro crema con seto, piedra, malla de la cancha y seto ---
function muro(b,n,[tipo,p],T,mats){
 if(n<1)return
 const f=franja(p,n===2?4:16),M='pielPopular-media',media=mats[M]&&n===2
 if(tipo==='seto'){for(let k=1;k<f.length;k++)seto(b,T,mats,f[k-1][0],f[k-1][1],f[k][0],f[k][1],n===2?.8:.6,1.35,'#9db37f');return}
 if(tipo==='setoAlto'){for(let k=1;k<f.length;k++)seto(b,T,mats,f[k-1][0],f[k-1][1],f[k][0],f[k][1],.9,2.4,'#8fae5c');return}
 const [h,g,c]={tapia:[2,.14,'#e9e6dd'],tapiaCrema:[2,.14,'#ddcda4'],tapiaOcre:[2.1,.14,'#d2ab5c'],azul:[2.2,.03,'#2f62b0'],crema:[2.1,.12,'#e8dfc6'],piedra:[.75,.2,'#d8c9a6'],malla:[3.2,.03,'#59655c'],ladrillo:[1.5,.13,'#b5694a']}[tipo],col=new T.Color(c)
 for(let k=1;k<f.length;k++){
  const [x,z,nx,nz,s]=f[k-1],[X,Z,mx,mz,e]=f[k],Q=(i,o,y)=>i?[X+mx*o,y,Z+mz*o]:[x+nx*o,y,z+nz*o]
  if(tipo==='malla'||tipo==='azul'){
   if(n<2)continue
   b.rod('solid',col,[x,0,z],[x,h,z],.04,.04,5);for(const y of [.1,1.05,2.1,h])b.rod('solid',col,[x,y,z],[X,y,Z],.018,.018,3)
   const m=max(2,round((e-s)/(tipo==='azul'?.2:1.1)));for(let j=1;j<m;j++){const t=j/m,a=x+(X-x)*t,q=z+(Z-z)*t;b.rod('solid',col,[a,.1,q],[a,h,q],.009,.009,3)}
   continue
  }
  for(const o of [g,-g]){
   const q=[Q(0,o,-.2),Q(0,o,h),Q(1,o,h),Q(1,o,-.2)],E=1.8,piel=tipo==='piedra'&&media,u=piel?[s/E,-.2/E,s/E,h/E,e/E,h/E,e/E,-.2/E].map((v,i)=>i%2?v:v+3*128+64):[s/3,0,s/3,h/3,e/3,h/3,e/3,0]
   // `franja` da la normal a la derecha del avance: la cara de ese lado va al revés.
   b.face(piel?M:n<2?LAD:tipo==='ladrillo'?LAD:CON,o>0?q:[...q].reverse(),col,o>0?u:[u[6],u[7],u[4],u[5],u[2],u[3],u[0],u[1]])
  }
  if(tipo.startsWith('tapia')){
   // Caballete de teja: dos aguas que vuelan sobre el muro.
   for(const o of [1,-1]){const q=[Q(0,.36*o,h-.02),Q(0,0,h+.24),Q(1,0,h+.24),Q(1,.36*o,h-.02)],barro=new T.Color('#ffdfca'),piel=mats.pielPopular,E=2.4,u=(piel?[s/E,0,s/E,.18,e/E,.18,e/E,0].map((v,i)=>i%2?v:v+12*128+64):[s/3,0,s/3,.14,e/3,.14,e/3,0])
    b.face(piel?'pielPopular':LAD,o>0?q:[...q].reverse(),piel?barro:new T.Color('#b5694a'),o>0?u:[u[6],u[7],u[4],u[5],u[2],u[3],u[0],u[1]])}
  }else suelo(b,T,mats,'solid',col.clone().multiplyScalar(1.08),[[x+nx*g,z+nz*g],[x-nx*g,z-nz*g],[X-mx*g,Z-mz*g],[X+mx*g,Z+mz*g]],h)
  if(tipo==='crema'&&n===2)seto(b,T,mats,x-nx*.75,z-nz*.75,X-mx*.75,Z-mz*.75,.9,3.1,'#7f9a66')
 }
}
// Portería: caseta con ventana, techo de teja a cuatro aguas y talanquera levantada.
function garita(b,n,[tipo,x,z,a,w,f,lado],altura,T,mats){
 if(!n)return
 const c=cos(a),s=sin(a),y0=altura(x,z),P=(u,y,v)=>{const X=x+c*u-s*v,Z=z+s*u+c*v;return [X,y0+y-altura(X,Z),Z]},M=tipo==='blanca'?CON:LAD,col=new T.Color(tipo==='blanca'?'#ece8de':'#b5694a'),oscuro=new T.Color('#2b2622'),W=w/2+.45,F=f/2+.45
 b.box(n<2?LAD:M,col,x,1.05,z,w,2.9,f,a)
 const techo=mats.pielPopular?'pielPopular':LAD,barro=new T.Color(mats.pielPopular?'#ffdfca':'#b5694a'),R=[[-W,-F],[W,-F],[W,F],[-W,F]]
 for(let i=0;i<4;i++){const [u,v]=R[i],[U,V]=R[(i+1)%4],L=hypot(U-u,V-v)/2.4;b.face(techo,[P(U,2.45,V),P(u,2.45,v),P(0,3.5,0)],barro,mats.pielPopular?[12*128+64,0,12*128+64+L,0,12*128+64+L/2,.8]:[0,0,L,0,L/2,.8])
  if(n===2)b.face('solid',[P(u,2.3,v),P(U,2.3,V),P(U,2.45,V),P(u,2.45,v)].reverse(),oscuro,[0,0,1,0,1,1,0,1])}
 if(n<2)return
 for(const v of [-1,1])b.box('glass',new T.Color('#5d6f74'),...(q=>[q[0],1.55,q[2]])(P(0,0,v*f/2)),w*.62,.95,.06,a)
 if(lado){const q=P(lado*(w/2+.4),0,0),e=P(lado*(w/2+.9),0,0);b.box('solid',new T.Color('#d8d5cc'),q[0],.55,q[2],.35,1.1,.35,a);b.rod('solid',new T.Color('#d9b23a'),[q[0],1,q[2]],[e[0],4.6,e[2]],.05,.035,5)}
}
// --- Edificios ---
function edificio(b,n,id,[familia,op,pisos,ring,cod,extra],altura,T,mats){
 if(familia==='hilera'||familia==='quinta')return
 const [media,fondo]=cotas(ring,altura),S=lados(ring),en=S[op.e]??S.reduce((a,c)=>c.L>a.L?c:a),baja=familia==='porteria'
 if(familia==='terraza'){// Plataforma de parqueo o piscina: Catastro la cuenta como edificio.
  const h=pinceles(b,altura,T,media,{n:0}),y=op.y??.9;for(const l of S)if(l.L>.05)h.lado(l).cara(n<2?'urbano':LAD,h.rgb('#b5694a'),0,l.L,fondo,y);h.planta(ring,y,n<2?'urbano':CON,h.rgb('#c98d6e'))
  if(op.p&&n===2)h.planta(ring.map((v,i)=>{const c=i%2?1:0,m=ring.reduce((s,q,j)=>j%2===c?s+q:s,0)*2/ring.length;return m+(v-m)*.6}),y+.03,'solid',h.rgb('#4f9fc4'));return}
 // El piso de entrada queda a la altura de su puerta; ladera abajo asoman los niveles de más.
 const puerta=altura(en.x+en.u*en.L/2+en.v,en.z+en.v*en.L/2-en.u)+.15,piso=max(media-2.4,min(media+2.4,puerta)),pie=fondo+media-piso
 const cuenta={n:abs(id)%50},{rgb,pon,lado,planta,caja}=pinceles(b,altura,T,piso,cuenta),blanco=familia==='estrella'||familia==='blanca'||op.h
 const MURO=blanco?CON:LAD,muro=rgb(op.c??(blanco?'#efece4':'#b5694a')),sombra=muro.clone().multiplyScalar(.45),remate=rgb(blanco?'#f4f2ec':'#dcd8ce'),oscuro=rgb('#25282a'),cedro=rgb('#8a4c2a'),arcilla=rgb(op.t??(familia==='barril'?'#a9a59b':'#bdbcb7'))
 const cuerpo=extra&&familia==='blanca'?pisos-1:pisos,y1=baja?2.7:cuerpo*PISO,tope=y1+(baja?.1:familia==='estrella'?.15:.6),serie=abs(id)%3,K0=baja?0:max(-3,ceil(pie/PISO-.35)),Y=k=>k*PISO
 const PIEL=mats.pielPopular?'pielPopular':LAD,barro=rgb(mats.pielPopular?['#ffe4d2','#f3d3c0','#ffd9c2'][serie]:'#b5694a'),teja=(p,uv)=>pon(PIEL,p,barro,uv.map((v,i)=>i%2||PIEL===LAD?v/2.4:12*128+64+v/2.4))
 const X0=ring.reduce((s,v,i)=>i%2?s:s+v,0)*2/ring.length,Z0=ring.reduce((s,v,i)=>i%2?s+v:s,0)*2/ring.length
 const lisa=(h,L,l,t,p,tinte,abierta)=>{
  if(!abierta){pon('urbano',[h.P(0,l),h.P(0,t),h.P(L,t),h.P(L,l)],tinte,[0,-2,0,-2,0,-2,0,-2]);return}
  const B=max(1,round(L/3.5)),a=(2+serie)*1024+256+128,k=min(15,p),v=k*512+(4+(blanco?2:0))*16+.25;pon('urbano',[h.P(0,l),h.P(0,t),h.P(L,t),h.P(L,l)],tinte,[a,v,a,v+k,a+B,v+k,a+B,v])}
 const niveles=max(1,round((tope-pie)/PISO))
 if(n<2){
  for(const l of simple(S,n?1.1:2.4))if(l.L>.05)lisa(lado(l),l.L,pie,tope,niveles,muro,l.L>2.6&&l.k>0)
  if(familia==='estrella'||baja){if(n)piramide(simple(S,1.8),false);else planta(simple(S,2.4).flatMap(l=>[l.x,l.z]),tope,'urbano',rgb('#a4684c'))}
  else{planta(simple(S,n?1.1:2.4).flatMap(l=>[l.x,l.z]),tope-.05,'urbano',familia==='blanca'?rgb('#b98a70'):arcilla)
   if(n&&familia==='blanca'&&extra){for(const l of lados(extra))if(l.L>.05)lisa(lado(l),l.L,y1,y1+PISO+.3,1,muro,false);planta(extra,y1+PISO+.3,'urbano',arcilla)}
   if(n&&familia==='barril')barriles(false)}
  return
 }
 for(const l of S){
  const {L,i}=l,k=cod[i],h=lado(l);if(L<.05)continue
  if(k<2||L<1.5){if(k&&L>2.6)lisa(h,L,pie,y1,niveles,muro,true),h.cara(MURO,muro,0,L,y1,tope);else h.cara(MURO,muro,0,L,pie,tope);if(k&&!baja&&familia!=='estrella')h.cara(MURO,sombra,L,0,y1,tope,-.18);continue}
  h.cara(MURO,muro,0,L,pie,tope)
  if(familia!=='estrella'&&!baja){h.tapa(CON,remate,0,L,tope,-.2,.06);h.cara(MURO,sombra,L,0,y1,tope,-.2);h.cara(CON,remate,0,L,tope-.28,tope,.06)}
  if(baja){if(L>2.4){h.cara('solid',i===op.e?rgb('#3a2c22'):oscuro,.5,min(L-.5,i===op.e?1.5:99),i===op.e?0:.9,2.2,.03);if(L>3.6||i!==op.e)h.cristal(i===op.e?1.8:.56,L-.56,1,2.15,.04)};continue}
  const c=max(1,round((L-.5)/(blanco?3.6:4.3))),g=L/c,g0=altura(l.x+l.u*L/2+l.v*.6,l.z+l.v*L/2-l.u*.6)-piso
  for(let j=0;j<c;j++){
   const s=(j+.5)*g,ent=i===op.e&&j===c>>1
   for(let p=K0;p<cuerpo;p++){
    const y=Y(p);if(y+.75<g0||ent&&y<g0+2.2&&y+PISO>g0)continue
    const cerca=y<g0+(blanco?2:BAJOS)*PISO,w=min(blanco?1.05:1.5,g/2-.3);if(w<.3)continue
    if(blanco)cedros(h,s,w,y,(j+l.i+serie+(p&1?0:familia==='blanca'))%3===0&&g>2.3&&y>g0+1.5,cerca);else ladrillos(h,s,w,y,(j+serie)%2===0&&g>3&&y>g0+1.2,cerca)
   }
   if(ent)entrada(h,s,min(1.1,g/2-.3),max(g0,pie)+.12)
  }
 }
 if(familia==='estrella'||baja){piramide(S,true);return}
 planta(ring,y1+.02,familia==='blanca'?PIEL===LAD?LAD:CON:CON,familia==='blanca'?rgb('#c98d6e'):arcilla)
 if(familia==='blanca'&&extra)alto()
 if(familia==='barril')barriles(true)
 if(familia==='bloque')cubierta()
 // Ventana corrediza y, alterno, balcón de losa clara con baranda metálica.
 function ladrillos({cara,cristal,repisa,pared,tapa},s,w,y,balcon,cerca){
  if(!balcon){if(cerca)cara('solid',oscuro,s-w-.05,s+w+.05,y+.75,y+2.3,.02);cristal(s-w,s+w,y+.8,y+2.25,.035);if(cerca)cara('solid',oscuro,s-.03,s+.03,y+.8,y+2.25,.05);tapa(CON,remate,s-w-.1,s+w+.1,y+.75,0,.08);return}
  cara('solid',oscuro,s-w-.05,s+w+.05,y,y+2.35,.02);cristal(s-w,s+w,y+.05,y+2.3,.035);if(cerca)cara('solid',oscuro,s-.03,s+.03,y,y+2.3,.05)
  const a=s-w-.25,e=s+w+.25,o=1.05;repisa(CON,remate,a,e,y-.22,y+.12,o)
  for(const q of cerca?[.4,.68,.98]:[.55,.98]){cara('solid',oscuro,a,e,y+q-.025,y+q+.025,o-.04);if(cerca)pared('solid',oscuro,a,0,a,o-.04,y+q-.025,y+q+.025),pared('solid',oscuro,e,o-.04,e,0,y+q-.025,y+q+.025)}
 }
 // Blancos: marco de cedro y, alterno, mirador con antepecho de cedro y tejadillo.
 function cedros({cara,cristal,repisa,pared,P,tapa},s,w,y,mirador,cerca){
  if(!mirador){cara('solid',cedro,s-w-.09,s+w+.09,y+.72,y+2.28,.025);cristal(s-w,s+w,y+.81,y+2.19,.045);if(cerca)cara('solid',cedro,s-.035,s+.035,y+.8,y+2.2,.06);return}
  const a=s-w-.2,e=s+w+.2,o=.75;repisa('solid',cedro,a,e,y-.12,y+.85,o);cristal(a+.05,e-.05,y+.85,y+2.15,o-.05);pared('glass',rgb('#56676c'),a,0,a,o-.05,y+.85,y+2.15);pared('glass',rgb('#56676c'),e,o-.05,e,0,y+.85,y+2.15)
  for(const q of cerca?[a+.05,s,e-.05]:[a+.05,e-.05])cara('solid',cedro,q-.05,q+.05,y+.85,y+2.15,o-.03)
  if(cerca)for(const q of [.12,.4])cara('solid',oscuro,a+.12,e-.12,y+q,y+q+.05,o+.012)
  teja([P(a-.12,y+2.15,o+.18),P(a-.12,y+2.5,0),P(e+.12,y+2.5,0),P(e+.12,y+2.15,o+.18)],[0,0,0,1,e-a,1,e-a,0])
 }
 function entrada({cara,cristal,repisa},s,w,y){
  cara('solid',blanco?cedro:oscuro,s-w-.08,s+w+.08,y,y+2.35,.03);cristal(s-w,s+w,y+.05,y+2.28,.05);cara('solid',oscuro,s-.03,s+.03,y,y+2.28,.07)
  repisa(CON,remate,s-w-.35,s+w+.35,y+2.42,y+2.62,1.3)
 }
 // Tejado que sube al centro, partido por muretes blancos que salen de cada esquina.
 function piramide(S,fino){
  const alza=baja?1:2.3,C=[X0,piso+tope+alza,Z0],bajo=fino?.28:0
  for(const l of S){
   if(l.L<.05)continue
   const A=[l.x+l.v*bajo*0,piso+tope,l.z],B=[l.x+l.u*l.L,piso+tope,l.z+l.v*l.L],r=hypot((A[0]+B[0])/2-X0,(A[2]+B[2])/2-Z0)
   teja([A,C,B],[0,0,l.L/2,r,l.L,0])
   if(!fino)continue
   // Alero corto con su sombra.
   const h=lado(l);teja([h.P(-.1,tope-.12,.4),h.P(0,tope+.02,0),h.P(l.L,tope+.02,0),h.P(l.L+.1,tope-.12,.4)],[0,0,0,.4,l.L,.4,l.L,0]);h.cielo('solid',cedro,-.1,l.L+.1,tope-.13,0,.4)
   const prev=S[(S.indexOf(l)+S.length-1)%S.length],vuelta=prev.u*l.v-prev.v*l.u;if(baja||vuelta<.5||l.L<2.2)continue
   const D=hypot(X0-l.x,Z0-l.z),u=(X0-l.x)/D,v=(Z0-l.z)/D,q=(t,o,y)=>[l.x+u*t*D-v*o,piso+tope+alza*t+y,l.z+v*t*D+u*o],g=.17,al=.38
   for(const o of [g,-g]){const w=[q(.02,o,0),q(.02,o,al),q(.93,o,al),q(.93,o,0)];pon(CON,o>0?w:w.reverse(),remate,[0,0,0,.1,D/3,.1,D/3,0])}
   pon(CON,[q(.02,g,al),q(.02,-g,al),q(.93,-g,al),q(.93,g,al)],remate,[0,0,.1,0,.1,D/3,0,D/3]);pon(CON,[q(.02,g,0),q(.02,g,al),q(.02,-g,al),q(.02,-g,0)],remate,[0,0,0,.1,.1,.1,.1,0])
  }
  if(!fino)return
  if(baja)caja('solid',rgb('#c8c3b7'),X0,Z0,tope+alza-.25,.5,.4,.5,0);else{const [x,z]=[X0,Z0],y=piso+tope+alza-.7-altura(x,z);b.rod(CON,remate,[x,y,z],[x,y+2.1,z],1.15,1.15,10);b.rod('solid',remate,[x,y+2.1,z],[x,y+2.35,z],1.15,.05,10)}
 }
 // Último piso retirado, con terraza de arcilla y antepechos blancos entre apartamentos.
 function alto(){
  const y2=y1+PISO
  for(const l of lados(extra)){if(l.L<.05)continue;const h=lado(l);h.cara(CON,muro,0,l.L,y1,y2+.45);h.cara(CON,sombra,l.L,0,y2,y2+.45,-.16);h.tapa(CON,remate,0,l.L,y2+.45,-.16,.04);if(l.L>3){const m=max(1,round(l.L/4.2)),g=l.L/m;for(let j=0;j<m;j++){h.cara('solid',cedro,(j+.2)*g-.06,(j+.8)*g+.06,y1+.1,y1+2.26,.025);h.cristal((j+.2)*g,(j+.8)*g,y1+.16,y1+2.2,.045)}}}
  planta(extra,y2+.02,CON,arcilla)
  let N=0;for(const l of S)if(l.L>4&&N<6&&hypot(l.x-X0,l.z-Z0)>4){N++;const m=l.L/2,x=l.x+l.u*m-l.v*1.1,z=l.z+l.v*m+l.u*1.1;if(dentro(ring,x,z)&&!dentro(extra,x,z))caja(CON,remate,x,z,y1,.22,1.1,1.9,atan2(l.v,l.u))}
  for(const t of [.3,.7]){const i=floor(extra.length/2*t)*2,x=X0+(extra[i]-X0)*.45,z=Z0+(extra[i+1]-Z0)*.45;if(dentro(extra,x,z))caja(CON,remate,x,z,y2,1.6,1.7,1.1,atan2(en.v,en.u))}
 }
 // Cubierta plana: cuarto de máquinas, claraboya y terrazas de arcilla del lado de la entrada.
 function cubierta(){
  const a=atan2(en.v,en.u);if(dentro(ring,X0,Z0)){caja(CON,remate,X0,Z0,y1,4.6,2.3,3.4,a);caja('glass',rgb('#5e7a86'),X0-en.u*4.6,Z0-en.v*4.6,y1,2.8,.7,2.2,a)}
  for(const l of S){if(l.L<4.5||l.u*en.u+l.v*en.v<.7)continue
   const p=[[.3,.25],[.3,3.6],[l.L-.3,3.6],[l.L-.3,.25]].map(([s,o])=>[l.x+l.u*s-l.v*o,l.z+l.v*s+l.u*o]);if(!p.every(([x,z])=>dentro(ring,x,z)))continue
   planta(p.flat(),y1+.06,CON,rgb('#c98d6e'));const q=[l.x+l.u*l.L/2-l.v*3.6,l.z+l.v*l.L/2+l.u*3.6];caja(MURO,muro,...q,y1,l.L-.6,1.15,.22,atan2(l.v,l.u))}
 }
 // Media caña de teja sobre los dos frentes largos, con terraza gris entre tramo y tramo.
 function barriles(fino){
  const [x,z,L,W,a]=extra,c=cos(a),s=sin(a),m=max(2,round(L/8)),g=L/m,P=(u,y,v)=>[x+c*u-s*v,piso+y,z+s*u+c*v],y=y1+.05,M=fino?LAD:'urbano',liso=fino?[0,0,0,.8,1.3,.8,1.3,0]:[0,-2,0,-2,0,-2,0,-2]
  for(let k=0;k<m;k++)for(const q of [1,-1]){
   const a0=-L/2+k*g+.5,a1=a0+g*.62,i=W*.12*q,H=2.5,borde=[.46,.42,.38,.33,.28].find(t=>[a0,a1].every(u=>[t,.2].every(e=>{const p=P(u,0,W*e*q);return dentro(ring,p[0],p[2])}))),o=W*(borde??0)*q,quad=(p,f)=>f(q>0?p:[...p].reverse())
   if(!borde)continue // en los entrantes del lote no hay teja en el aire
   // `quad` recibe las caras como las del lado positivo; el otro lado las invierte.
   quad([P(a1,y+.55,o),P(a1,y+H,i),P(a0,y+H,i),P(a0,y+.55,o)],p=>teja(p,q>0?[0,0,0,W*.38,a1-a0,W*.38,a1-a0,0]:[a1-a0,0,a1-a0,W*.38,0,W*.38,0,0]))
   quad([P(a1,y,i),P(a0,y,i),P(a0,y+H,i),P(a1,y+H,i)],p=>pon(M,p,muro,liso));quad([P(a1,y,o),P(a1,y+.55,o),P(a0,y+.55,o),P(a0,y,o)],p=>pon(M,p,muro,liso))
   quad([P(a0,y,o),P(a0,y+.55,o),P(a0,y+H,i),P(a0,y,i)],p=>pon(M,p,muro,liso));quad([P(a1,y,i),P(a1,y+H,i),P(a1,y+.55,o),P(a1,y,o)],p=>pon(M,p,muro,liso))
  }
 }
}
// Contorno sin los quiebres menores de `t` metros, como lados con k = visible.
function simple(S,t){
 const p=S.map(l=>[l.x,l.z]);for(let k=0;p.length>4&&k<p.length;){const a=p[(k+p.length-1)%p.length],c=p[(k+1)%p.length],q=p[k],L=hypot(c[0]-a[0],c[1]-a[1])||1,d=abs((c[0]-a[0])*(q[1]-a[1])-(c[1]-a[1])*(q[0]-a[0]))/L;if(d<t){p.splice(k,1);k=max(0,k-1)}else k++}
 return lados(p.flat()).map(l=>({...l,k:1}))
}
// --- Casas en hilera: ladrillo, tres pisos, tejado a dos aguas con frontón crema a la calle, garaje hundido y terraza vecina ---
function casa(b,n,[x,z,w,d,t,tejado,fuera,calle],k,altura,T,mats){
 const co=cos(t),si=sin(t),piso=altura(x,z)+.1,h=tejado?7.6:5.3,W=w/2,D=d/2,PIEL=mats.pielPopular?'pielPopular':LAD,cuenta={n:k%50},{rgb,pon,lado,planta}=pinceles(b,altura,T,piso,cuenta)
 const R=[[-W,-D],[W,-D],[W,D],[-W,D]].map(([a,c])=>[x+a*co-c*si,z+a*si+c*co]),S=lados(R.flat()),muro=rgb(['#b5694a','#ab6246','#bd7152'][k%3]),crema=rgb('#e6d3a8'),oscuro=rgb('#25282a'),barro=rgb(PIEL===LAD?'#c0643c':['#ffc7a0','#ffbd94','#ffd0ac'][k%3]),losa=rgb('#dcd8ce')
 let pie=0;for(const [a,c] of R)pie=min(pie,altura(a,c)-piso-.4)
 const M=n===2?LAD:'urbano',uvs=[0,-2,0,-2,0,-2,0,-2]
 for(const l of S){
  const aire=fuera>>l.i&1,H=lado(l),desde=pie
  if(n<2){pon(M,[H.P(0,desde),H.P(0,h),H.P(l.L,h),H.P(l.L,desde)],muro,aire&&l.L>3?(B=>{const a=2*1024+256+128,v=3*512+4*16+.25;return [a,v,a,v+3,a+B,v+3,a+B,v]})(max(1,round(l.L/3.5))):uvs);continue}
  H.cara(LAD,muro,0,l.L,desde,h)
  if(!aire||l.L<3){if(!tejado&&aire)H.tapa(CON,losa,0,l.L,h,-.2,.05);continue}
  if(l.i===calle){
   const m=l.L/2,a=max(.4,m-2.1),e=min(l.L-.4,m+2.1),g=altura(...(q=>[q[0],q[2]])(H.P(m,0,1)))-piso
   if(tejado){H.cara('solid',oscuro,a,e,g,g+2.25,.03);H.cara('solid',rgb('#6d4a36'),a+.08,e-.08,g+.05,g+2.1,.045);for(const y of [2.75,5.2]){if(y<g+2.2)continue;H.cara('solid',oscuro,a,e,y-.05,y+2.1,.025);H.cristal(a+.06,e-.06,y,y+2.05,.045);for(const q of [.35,.65])H.cara('solid',oscuro,a+(e-a)*q-.025,a+(e-a)*q+.025,y,y+2.05,.06);for(const q of [.3,.6,.9])H.cara('solid',oscuro,a-.05,e+.05,y+q-.02,y+q+.02,.16)}}
   else{H.repisa(CON,losa,.1,l.L-.1,2.6,2.85,.9);for(const y of [.1,3])if(y+2>g){H.cara('solid',y<1?rgb('#6d4a36'):oscuro,m-.9,m+.9,max(y,g),y+2.1,.025);if(y>1)H.cristal(m-.84,m+.84,y+.06,y+2.04,.045)}for(const q of [.35,.65,.95])H.cara('solid',oscuro,.1,l.L-.1,2.85+q-.02,2.85+q+.02,.86)}
  }else for(const y of [2.9,5.5])if(y+1.6<h){const m=l.L/2;H.cara('solid',oscuro,m-.8,m+.8,y+.55,y+1.85,.02);H.cristal(m-.75,m+.75,y+.6,y+1.8,.035)}
  if(!tejado){H.tapa(CON,losa,0,l.L,h,-.2,.05);H.cara(LAD,muro.clone().multiplyScalar(.5),l.L,0,h-.5,h,-.2)}
 }
 if(!tejado){planta(R.flat(),n===2?h-.48:h,n===2?CON:'urbano',rgb('#a7a49b'));return}
 dosAguas(n,pon,PIEL,[x,z,w,d,co,si],calle>=0?calle%2===0:w<d,piso,h,.5,barro,n===2?crema:muro,rgb(n===2?'#5d6f74':'#c0643c'),true,k)
}
// Tejado de dos aguas sobre un rectángulo. `alo`: la cumbrera corre por el fondo; el frontón mira a los extremos.
function dosAguas(n,pon,PIEL,[x,z,w,d,co,si],alo,piso,h,pend,barro,fronton,lejos,vidrio,k){
 const W=w/2,D=d/2,A=(alo?D:W)+.4,B=(alo?W:D)+.35,alza=B*pend,G=(a,y,c)=>{const [u,v]=alo?[c,a]:[a,-c];return [x+u*co-v*si,piso+y,z+u*si+v*co]},l=hypot(B,alza),uvs=[0,-2,0,-2,0,-2,0,-2]
 const arriba=p=>(p[1][2]-p[0][2])*(p[2][0]-p[0][0])-(p[1][0]-p[0][0])*(p[2][2]-p[0][2])<0?[...p].reverse():p
 // El frontón mira hacia afuera por el extremo `s` de la cumbrera.
 const mira=(p,s)=>{const o=G(A*s*2,h,0),u=p[1].map((v,i)=>v-p[0][i]),v=p[2].map((q,i)=>q-p[0][i]),N=[u[1]*v[2]-u[2]*v[1],0,u[0]*v[1]-u[1]*v[0]];return N[0]*(o[0]-p[0][0])+N[2]*(o[2]-p[0][2])<0?[p[1],p[0],p[2]]:p}
 for(const s of [1,-1]){
  const p=[G(-A*s,h-.1,-B*s),G(A*s,h-.1,-B*s),G(A*s,h+alza,0),G(-A*s,h+alza,0)].reverse(),uv=[2*A,l,0,l,0,0,2*A,0].map((v,i)=>i%2||PIEL===LAD?v/2.4:12*128+64+v/2.4)
  pon(n?PIEL:'urbano',arriba(p),n?barro:lejos,n?uv:uvs)
  if(n===2&&!vidrio)pon('solid',arriba(p).map(([a,y,c])=>[a,y-.12,c]).reverse(),lejos,[0,0,1,0,1,1,0,1])
 }
 if(n)for(const s of [1,-1]){const q=A-.38,f=[G(q*s,h,-(B-.35)),G(q*s,h,B-.35),G(q*s,h+alza*(B-.35)/B,0)];pon(n===2?LAD:'urbano',mira(f,s),fronton,n===2?[0,0,2,0,1,1]:[0,-2,0,-2,0,-2])
  if(n===2&&vidrio){const e=.5;pon('glass',mira([G((q+.03)*s,h+.15,-(B-.35)*e),G((q+.03)*s,h+.15,(B-.35)*e),G((q+.03)*s,h+alza*.52,0)],s),lejos,[k%40+1,-1024,k%40,-1024,k%40+.5,-1023])}}
}
// --- Casas sueltas alrededor del parque: uno o dos pisos, ventanas de cedro por todos los lados al aire, tejas y chimenea ---
function quinta(b,n,[x,z,w,d,t,pisos,fuera,calle],k,op,altura,T,mats){
 const co=cos(t),si=sin(t),piso=altura(x,z)+.15,h=pisos*2.65+.1,W=w/2,D=d/2,PIEL=mats.pielPopular?'pielPopular':LAD,{rgb,pon,lado,caja}=pinceles(b,altura,T,piso,{n:k%50})
 const R=[[-W,-D],[W,-D],[W,D],[-W,D]].map(([a,c])=>[x+a*co-c*si,z+a*si+c*co]),M=n<2?'urbano':op.h?CON:LAD,muro=rgb(op.c),cedro=rgb(op.m??'#7a4427'),oscuro=rgb('#25282a'),barro=rgb(PIEL===LAD?'#a8583a':op.t??['#ffe4d2','#f0cfbb','#ffd9c2'][k%3])
 let pie=0;for(const [a,c] of R)pie=min(pie,altura(a,c)-piso-.4)
 for(const l of lados(R.flat())){
  const H=lado(l),aire=fuera>>l.i&1,m=max(1,round(l.L/3.4)),g=l.L/m
  if(n<2){const a=2*1024+256+128,v=pisos*512+(4+(op.h?2:0))*16+.25;pon(M,[H.P(0,pie),H.P(0,h),H.P(l.L,h),H.P(l.L,pie)],muro,aire&&l.L>3?[a,v,a,v+pisos,a+m,v+pisos,a+m,v]:[0,-2,0,-2,0,-2,0,-2]);continue}
  H.cara(M,muro,0,l.L,pie,h);if(!aire||l.L<2.4)continue
  for(let j=0;j<m;j++){
   const s=(j+.5)*g,q=H.P(s,0,.6),y0=altura(q[0],q[2])-piso,ancho=min(1.15,g/2-.35);if(ancho<.35)continue
   for(let p=0;p<pisos;p++){
    const y=p*2.65,puerta=!p&&l.i===calle&&j===m-1,garaje=!p&&l.i===calle&&m>2&&!j;if(y+.6<y0&&!puerta&&!garaje)continue
    if(garaje){H.cara('solid',oscuro,s-1.35,s+1.35,y0,y0+2.3,.02);for(let i=0;i<4;i++)H.cara('solid',cedro,s-1.28,s+1.28,y0+.06+i*.55,y0+.56+i*.55,.04);continue}
    if(puerta){H.cara('solid',cedro,s-.55,s+.55,y0,y0+2.2,.04);H.repisa('solid',cedro,s-.9,s+.9,y0+2.35,y0+2.47,.8);continue}
    // Ventanal al jardín en el primer piso, uno de cada dos vanos.
    const alto=!p&&(j+k)%2===0&&y>y0-.4;H.cara('solid',cedro,s-ancho-.09,s+ancho+.09,y+(alto?.02:.78),y+2.2,.025);H.cristal(s-ancho,s+ancho,y+(alto?.1:.87),y+2.11,.045);H.cara('solid',cedro,s-.035,s+.035,y+(alto?.1:.87),y+2.11,.06)
    if(!alto)H.tapa(M,muro,s-ancho-.12,s+ancho+.12,y+.78,0,.1)
   }
  }
 }
 dosAguas(n,pon,PIEL,[x,z,w,d,co,si],w<d,piso,h,.42,barro,muro,rgb(n?'#5b3524':'#a8583a'),false,k)
 if(n===2&&w*d>60){const u=W*.55,v=D*.3;caja(LAD,rgb('#a5593f'),x+u*co-v*si,z+u*si+v*co,h,1,min(W,D)*.42+.9,.7,t)}
}
// Plazoleta del parque: piso rosado con un círculo de piedra, seto por detrás y bancas.
function plaza(b,n,T,mats){
 const {p,c:[x,z]}=plazoleta;losa(b,n,p,T,mats,'adoquin','#f0bfae',.2);if(n<2)return
 const N=20,q=(r,i)=>[x+r*cos(i*2*PI/N),z+r*sin(i*2*PI/N)];for(let i=0;i<N;i++)for(const [r,s,c] of [[0,.7,'#b9b39f'],[1,1.9,'#d9d2bf'],[2.5,3.1,'#c9b7a2']])suelo(b,T,mats,'solid',new T.Color(c),r?[q(r,i),q(s,i),q(s,i+1),q(r,i+1)]:[[x,z],q(s,i),q(s,i+1)],.235)
 b.rod(CON,new T.Color('#d8d2c4'),[x,.1,z],[x,.75,z],.55,.45,10);b.rod(CON,new T.Color('#cfc8b8'),[x,.75,z],[x,.85,z],.7,.7,10)
 for(let k=0;k<2;k++)seto(b,T,mats,...p[k],...p[k+1],.7,.7,'#a9b97e')
}
function cancha(b,n,c,T,mats){
 const [tipo,x,z,a,L,W]=c,u=cos(a),v=sin(a),P=(p,q)=>[x+p*u-q*v,z+p*v+q*u],blanco=new T.Color('#eef0ea'),tenis=tipo==='tenis',basket=tipo==='basket'
 if(tenis){losa(b,n,esquinas(c,3.2),T,mats,'solid','#3f7a62',.17);losa(b,n,esquinas(c),T,mats,'solid','#3a62a8',.2)}else losa(b,n,esquinas(c),T,mats,basket?'road':'grass',basket?'#7c7f84':'#5f9a63',.19)
 if(n<2)return
 const raya=(p,q,r,s)=>{const l=hypot(r-p,s-q),m=ceil(l/4),i=(r-p)/l*.05,j=(s-q)/l*.05;for(let k=0;k<m;k++){const A=[p+(r-p)*k/m,q+(s-q)*k/m],B=[p+(r-p)*(k+1)/m,q+(s-q)*(k+1)/m];suelo(b,T,mats,'solid',blanco,[P(A[0]-j,A[1]+i),P(B[0]-j,B[1]+i),P(B[0]+j,B[1]-i),P(A[0]+j,A[1]-i)],.222)}}
 const marco=(A,B)=>{raya(-A,-B,A,-B);raya(A,-B,A,B);raya(A,B,-A,B);raya(-A,B,-A,-B)},tubo=(p,q,y,r,s,Y,g=.05)=>{const A=P(p,q),B=P(r,s);b.rod('solid',blanco,[A[0],y,A[1]],[B[0],Y,B[1]],g,g,5)}
 if(tenis){marco(11.9,5.5);for(const q of [-4.1,4.1])raya(-11.9,q,11.9,q);for(const p of [-6.4,6.4])raya(p,-4.1,p,4.1);raya(-6.4,0,6.4,0);for(const q of [-5.9,5.9])tubo(0,q,0,0,q,1.1);for(const y of [.3,.65,1])tubo(0,-5.9,y,0,5.9,y,.03);return}
 const A=L/2-.5,B=W/2-.5,m=14;marco(A,B);raya(0,-B,0,B);for(let k=0;k<m;k++)raya(2*cos(k*2*PI/m),2*sin(k*2*PI/m),2*cos((k+1)*2*PI/m),2*sin((k+1)*2*PI/m))
 for(const s of [1,-1]){
  raya(s*A,-2.6,s*(A-4),-2.6);raya(s*(A-4),-2.6,s*(A-4),2.6);raya(s*(A-4),2.6,s*A,2.6)
  if(basket){tubo(s*(A+.4),0,0,s*(A+.4),0,3.4,.08);tubo(s*(A+.4),0,3.1,s*(A-.5),0,3.1);const q=P(s*(A-.55),0);b.box('solid',blanco,q[0],3.3,q[1],.06,1,1.7,a)}
  else{for(const q of [-1.6,1.6]){tubo(s*A,q,0,s*A,q,2.1);tubo(s*A,q,2.1,s*(A+.45),q,0,.03)}tubo(s*A,-1.6,2.1,s*A,1.6,2.1)}
 }
}
// Losa corta con barandas donde el sendero cruza la quebrada.
function puente(b,n,[x,z,a,l],altura,T){
 const c=cos(a),s=sin(a),P=(u,v)=>[x+c*u-s*v,z+s*u+c*v],y=max(altura(...P(-l/2,0)),altura(...P(l/2,0)))+.28,h=(u,v,q)=>{const [X,Z]=P(u,v);return [X,y+q-altura(X,Z),Z]}
 b.box(CON,new T.Color('#c4bfb2'),x,y-.12-altura(x,z),z,l,.26,2.3,a);if(n<2)return
 const m=new T.Color('#4b504b');for(const v of [-1.08,1.08]){for(const u of [-l/2+.1,0,l/2-.1])b.rod('solid',m,h(u,v,0),h(u,v,1),.035,.035,5);for(const q of [.5,1])b.rod('solid',m,h(-l/2+.1,v,q),h(l/2-.1,v,q),.03,.03,5)}
}
export function* dibujar(b,t,n,d,altura,T,mats){
 for(const e of caminos[t.id]??[]){if(n||TONOS[e[0]][2])via(b,n,e,T,mats);yield}
 for(const p of pisosDuros[t.id]??[])if(n)losa(b,n,p,T,mats)
 for(const [id,f] of Object.entries(edificios[t.id]??{})){edificio(b,n,+id,f,altura,T,mats);yield}
 for(const [id,l] of Object.entries(hileras[t.id]??{})){const [f,op]=edificios[t.id]?.[id]??tipoDe[id];for(let i=0;i<l.length;i++)(f==='quinta'?quinta(b,n,l[i],i+(+id%7),op,altura,T,mats):casa(b,n,l[i],i+(+id%7),altura,T,mats));yield}
 for(const m of muros[t.id]??[])muro(b,n,m,T,mats)
 for(const g of garitas[t.id]??[])garita(b,n,g,altura,T,mats)
 if(!n)return
 if(t.id===celda(...plazoleta.c))plaza(b,n,T,mats)
 for(const c of canchas[t.id]??[])cancha(b,n,c,T,mats)
 for(const p of puentes[t.id]??[])puente(b,n,p,altura,T)
 yield* dibujarParques(b,t.id,n,altura,muebles[t.id]??[])
}
