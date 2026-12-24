// Country Club de Bogotá (dos campos de 18 hoyos, sede, tenis e hípica) y Parque El Country.
// Los datos salen de source/countryClub/construir.py.
// El prado, los lagos y los árboles van en las celdas, y el cerramiento en source/predios/cerramientos/country.json.
import {celdas,puentes,chorros,porteria,mallaBolas,propios,filas} from './countryClubDatos.js'
import {tools,cancha} from './parquesSalitre.js'
import {cupo} from './cupos.js'
const {hypot,min,max,floor,ceil,round,cos,sin,atan2,abs,PI}=Math
const dist=(a,b)=>hypot(a[0]-b[0],a[1]-b[1]),mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
const m=r=>r.map(([x,z])=>[x/10,z/10])
const marco=([x,z],f)=>{const u=cos(f),v=sin(f);return (s,d)=>[x+u*s-v*d,z+v*s+u*d]}
const dentro=(x,z,r)=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}return d}
const ajenos=new Set(propios)
export const celdasCountry=Object.keys(celdas)

// --- Datos de la celda -----------------------------------------------------------------------
// Bajo el predio la losa base va en pasto si cabe entera; si no, asomaría en el andén.
export function pradoBase(id){
 const r=celdas[id]?.q?.map(m)
 return r&&((x,z,e)=>[-e,e].every(u=>[-e,e].every(v=>r.some(q=>dentro(x+u,z+v,q)))))
}
// Los volúmenes de Catastro se cambian por los edificios de aquí. La celda los conserva para la vista lejana.
export function arboladoOnce(id,d){if(celdas[id])d[1]=d[1].filter(([p])=>!ajenos.has(p))}

// Cupos de los parqueaderos: se ocupa más o menos la mitad, siempre los mismos.
export const plazasPredio=[]
const cupos=[]
for(const [x,z,X,Z,lado] of filas){
 const l=hypot(X-x,Z-z),u=(X-x)/l,v=(Z-z)/l,nx=-v*lado,nz=u*lado,n=floor(l/2.6)
 for(let i=0;i<n;i++){
  const s=(i+.5)*2.6,p=[x+u*s+nx*2.4,z+v*s+nz*2.4],a=atan2(nx,-nz),ocupado=(i*29+round(abs(x)))%23<13
  if(ocupado)plazasPredio.push([...p,a])
  cupos.push(cupo(...p,a,{ocupado}))
 }
}
export const parqueaderos=[{id:'predio.countryClub',cupos}]

// Puentes de los lagos: tablero a 0,6 m con rampa corta en cada punta.
const tablero=.6,rampa=2.2
const alto=(s,l)=>.2+(tablero-.2)*max(0,min(1,s/rampa,(l-s)/rampa))
export function pisoMuelle(x,z,r=0){
 if(x< -1010||x> -808||z< -4265||z> -3720)return null
 for(const [a,b,w] of puentes){
  const l=dist(a,b),u=(b[0]-a[0])/l,v=(b[1]-a[1])/l,s=(x-a[0])*u+(z-a[1])*v,t=abs((z-a[1])*u-(x-a[0])*v)
  if(t<=w/2-r&&s>-.4&&s<l+.4)return alto(s,l)
 }
 return null
}
// Rectángulo de un anillo de cuatro puntas: centro, rumbo, largo y fondo.
function planta(r){
 const c=[0,1].map(k=>(r[0][k]+r[1][k]+r[2][k]+r[3][k])/4),a=mix(r[0],r[3],.5),b=mix(r[1],r[2],.5)
 return {c,f:atan2(b[1]-a[1],b[0]-a[0]),l:(dist(r[0],r[1])+dist(r[3],r[2]))/2,d:(dist(r[0],r[3])+dist(r[1],r[2]))/2}
}
const macizos={torre:[2.4,2.4],fuente:[3.2,3.2],mesa:[1,1],tablero:[1.5,.2],rodadero:[1,4],gym:[.7,.7],luz:[.2,.2],barras:[2.6,1.6]}
export function murosInstitucionales(id,rect){
 const o=celdas[id];if(!o)return
 for(const e of o.edificios??[]){
  const {c,f,l,d}=planta(e.r)
  if(e.abierto)continue
  if(e.t!=='celosia'){rect(...c,l,d,f);continue}
  for(const [s,t] of apoyos(l,d))rect(...marco(c,f)(s,t),.5,.5,f)
 }
 for(const [t,x,z,a] of o.objetos??[])if(macizos[t])rect(x,z,...macizos[t],a)
 for(const r of o.picaderos??[])for(let i=0;i<4;i++){
  const a=r[i],b=r[(i+1)%4],l=dist(a,b),n=ceil(l/12)
  // El costado corto del oriente queda abierto en su mitad.
  for(let k=0;k<n;k++)if(!(i===1&&k===(n>>1)))rect(...mix(a,b,(k+.5)/n),l/n,.16,atan2(b[1]-a[1],b[0]-a[0]))
 }
 if(celdaDe([porteria.cx,porteria.cz])===id){
  const P=marco([porteria.cx,porteria.cz],porteria.rumbo)
  rect(...P(-3.4,0),2.6,3,porteria.rumbo);rect(...P(-9.3,.4),1.5,3.4,porteria.rumbo);rect(...P(4.2,0),.4,.4,porteria.rumbo)
  for(const s of [-1.9,3.9])rect(...P(s,-4),.16,4.6,porteria.rumbo)
 }
}

// --- Piso ------------------------------------------------------------------------------------
const pisos={asfalto:['road',0xb0b0b2,6.3],recebo:['old',0xf0e6d2,4.7],concreto:['paving',0xc9d9e9,3.2],terracota:['paving',0xe09a80,2.2],ladrillo:['paving',0xc98f76,2.2],
 piedra:['old',0xe8dcc4,2.6],arenero:['solid',0xd9c6a4,1],azul:['solid',0x3f74a8,1],trocha:['solid',0x8f8256,1],pasto:['grass',0x99d49d,6.3]}
// Lámina que sigue el relieve. Con la distancia admite triángulos más grandes.
function* capa(k,r,y,[material,color,rep]){
 const lado=[24,13,8.5][k.n]
 for(const t of k.T.ShapeUtils.triangulateShape(r.map(([x,z])=>new k.T.Vector2(x,z)),[])){
  const pila=[t.map(i=>r[i])]
  while(pila.length){
   const q=pila.pop(),l=[dist(q[0],q[1]),dist(q[1],q[2]),dist(q[2],q[0])],j=l.indexOf(max(...l))
   if(l[j]>lado){const a=q[j],b=q[(j+1)%3],c=q[(j+2)%3],e=mix(a,b,.5);pila.push([a,e,c],[e,b,c]);continue}
   const s=(q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[1][1]-q[0][1])*(q[2][0]-q[0][0])
   if(abs(s)<.004)continue
   if(s>0)q.reverse()
   k.b.face(material,q.map(p=>k.pos(p,y+k.cota(p))),color,q.flatMap(([x,z])=>[x/rep,z/rep]))
   // La cuenta es de todo el lote: muchas láminas pequeñas también suman.
   if(++k.caras%90===0)yield
  }
 }
}
const segado=[['grass',0xa9df8d,6.3],['grass',0x97d280,6.3]],antegreen=['grass',0x8ccb78,6.3],verde=['grass',0xc2f294,3],salida=['grass',0xb6e892,3],arena=['solid',0xdccbab,1]
function* campo(k,o){
 for(const [t,r] of o.c??[])yield* capa(k,m(r),.17,segado[t])
 yield
 for(const r of o.k??[])yield* capa(k,m(r),.172,antegreen)
 for(const r of o.g??[])yield* capa(k,m(r),.178,verde)
 for(const r of o.s??[])yield* capa(k,m(r),.2,salida)
 yield
 for(const r of o.a??[]){
  const q=m(r);yield* capa(k,q,.176,arena)
  // Labio de césped alrededor de la trampa.
  if(k.n===2)for(let i=0;i<q.length;i++){
   const a=q[i],b=q[(i+1)%q.length],l=dist(a,b);if(l<.2||celdaDe(mix(a,b,.5))!==k.id)continue
   k.segment(a,.17+k.cota(a),b,.17+k.cota(b),.13,0x86b06c,true)
  }
  yield
 }
 for(const [t,r] of o.p??[])yield* capa(k,m(r),t==='pasto'?.205:.2,pisos[t])
 if(!k.n)return
 for(const [x,z] of o.b??[]){
  const p=[x/10,z/10],y=k.altura(...p)
  k.segment(p,y+.1,p,y+2.3,.022,'#f2f1ea')
  const q=[p[0]+.62,p[1]+.16],f=[k.absolute(p,y+2.28),k.absolute(p,y+1.86),k.absolute(q,y+2.07)]
  k.b.face('solid',f,'#c8322b');k.b.face('solid',f.slice().reverse(),'#c8322b')
 }
 if(k.n===2)for(const [x,z,a] of o.m??[]){
  const P=marco([x/10,z/10],a)
  for(const d of [-2.2,2.2]){const p=P(1,d);k.box(p,k.altura(...p)+.2,.16,.16,.16,'#f4f3ec',a)}
 }
 yield
}
// Orilla: borde de tierra que tapa el filo del espejo y muere en el pasto.
function* orillas(k,o){
 let n=0
 for(const r of o.o??[]){
  const q=m(r)
  for(let i=1;i<q.length;i++){
   const a=q[i-1],b=q[i],l=dist(a,b);if(l<.05)continue
   const u=(b[1]-a[1])/l,v=-(b[0]-a[0])/l,p=(c,s,h)=>[c[0]+u*s,h+k.cota(c),c[1]+v*s],t=max(1,ceil(l/[24,12,8][k.n]))
   for(let j=0;j<t;j++){
    const A=mix(a,b,j/t),B=mix(a,b,(j+1)/t)
    cara(k,[p(A,-.3,.2),p(B,-.3,.2),p(B,.12,.32),p(A,.12,.32)],[-u,1,-v],0x5a5038)
    cara(k,[p(A,.12,.32),p(B,.12,.32),p(B,.95,.12),p(A,.95,.12)],[u,1,v],0x8f9a5c,'grass')
   }
   if(++n%24===0)yield
  }
 }
}

// --- Construcciones ----------------------------------------------------------------------------
// Cara con el lado visible hacia `afuera`. Las coordenadas ya van en las del lote.
function cara(k,p,afuera,c,material='solid',uv){
 const [A,B,C]=p,a=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],b=[C[0]-A[0],C[1]-A[1],C[2]-A[2]]
 const n=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
 k.b.face(material,n[0]*afuera[0]+n[1]*afuera[1]+n[2]*afuera[2]<0?p.slice().reverse():p,c,uv??p.flatMap(([x,y,z])=>[(abs(afuera[0])>abs(afuera[2])?z:x)/2.6,(abs(afuera[1])>.7?z:y)/2.6]))
}
const NEGRO='#33363a',BLANCO='#e9e7e0'
function* edificio(k,e){
 const {c,f,l,d}=planta(e.r),P=marco(c,f),u=[cos(f),sin(f)],w=[-u[1],u[0]],y=max(...e.r.map(p=>k.altura(...p)))+.12,L=l/2,D=d/2,H=y+e.h
 if(e.t==='celosia'){yield* cubierta(k,e,P,u,w,y,l,d);return}
 const Q=(s,t,h)=>k.absolute(P(s,t),h),dir=(s,t)=>[u[0]*s+w[0]*t,0,u[1]*s+w[1]*t]
 const lados=[[-L,-D,L,-D,0,-1],[L,-D,L,D,1,0],[L,D,-L,D,0,1],[-L,D,-L,-D,-1,0]]
 if(e.abierto){for(const s of [-1,1])for(const t of [-1,1]){const p=P(s*(L-.4),t*(D-.4));{const g=k.altura(...p)-.3;k.box(p,g,.55,H-g,.55,e.muro,f)}}}
 else for(const [s,t,S,Z,a,b] of lados){
  // El muro baja hasta el terreno en cada esquina, aunque la planta quede en ladera.
  cara(k,[k.pos(P(s,t),-.4),k.pos(P(S,Z),-.4),Q(S,Z,H),Q(s,t,H)],dir(a,b),e.muro)
  const largo=hypot(S-s,Z-t)
  if(!k.n||largo<4||!e.vidrio&&!e.vanos)continue
  // Ventanal corrido con parales, o vanos de pesebrera.
  const paso=e.vidrio?3.2:3.7,n=max(1,floor((largo-1.2)/paso)),g=(largo-1.2)/n,R=(v,o,h)=>{const x=s+(S-s)*v/largo+a*o,z=t+(Z-t)*v/largo+b*o;return Q(x,z,h)}
  const base=e.vidrio?.35:.05,techo=e.vidrio?e.h-.55:2.25
  if(e.vidrio)cara(k,[R(.6,.05,y+base),R(largo-.6,.05,y+base),R(largo-.6,.05,y+techo),R(.6,.05,y+techo)],dir(a,b),0x5d747b,'glass')
  for(let i=0;i<=n;i++){
   const v=.6+i*g
   if(e.vidrio){if(k.n===2)k.b.rod('solid',NEGRO,R(v,.08,y+base),R(v,.08,y+techo),.05,.05,4)}
   else if(i<n)cara(k,[R(v+.75,.04,y+base),R(v+g-.75,.04,y+base),R(v+g-.75,.04,y+techo),R(v+.75,.04,y+techo)],dir(a,b),i%3?0x3d2f28:0x55402f)
  }
 }
 yield
 const o=e.alero??.45,A=L+o,B=D+o,z=(e.alza??0),teja=e.techo.startsWith('#a8')||e.techo.startsWith('#a9')||e.techo==='#b5653f'?'clay':'solid'
 const plano=(p,n)=>cara(k,p,n,e.techo,teja)
 if(e.t==='plano'){
  plano([Q(-L,-D,H),Q(L,-D,H),Q(L,D,H),Q(-L,D,H)],[0,1,0])
  if(k.n)for(const [s,t,S,Z,a,b] of lados){
   cara(k,[Q(s,t,H-.05),Q(S,Z,H-.05),Q(S,Z,H+.35),Q(s,t,H+.35)],dir(a,b),e.muro)
   if(k.n===2){const i=.22;cara(k,[Q(s-a*i,t-b*i,H),Q(S-a*i,Z-b*i,H),Q(S-a*i,Z-b*i,H+.35),Q(s-a*i,t-b*i,H+.35)],dir(-a,-b),e.muro)}
  }
 }else{
  const h=H-(z*o/max(1,D)),T=H+z,r=e.t==='cuatro'?max(0,A-B):A
  for(const s of [-1,1])plano([Q(-A,s*B,h),Q(A,s*B,h),Q(r,0,T),Q(-r,0,T)],[w[0]*s,1.6,w[1]*s])
  for(const s of [-1,1]){
   if(e.t==='cuatro')plano([Q(s*A,-B,h),Q(s*A,B,h),Q(s*r,0,T)],[u[0]*s,1.6,u[1]*s])
   else cara(k,[Q(s*L,-D,H),Q(s*L,D,H),Q(s*L,0,T-.05)],dir(s,0),e.muro)
  }
  // Cielo del alero.
  if(k.n===2&&o>.6)for(const s of [-1,1]){
   cara(k,[Q(-A,s*B,h-.03),Q(A,s*B,h-.03),Q(A,s*D,h-.03),Q(-A,s*D,h-.03)],[0,-1,0],0x9a6a45)
   cara(k,[Q(s*A,-B,h-.03),Q(s*A,B,h-.03),Q(s*L,B,h-.03),Q(s*L,-B,h-.03)],[0,-1,0],0x9a6a45)
  }
  if(k.n===2&&e.t==='dos'&&(e.vanos||e.costillas)){
   // Tejas translúcidas de las pesebreras o costillas de la cubierta de la piscina.
   const n=floor(l/(e.vanos?5.2:3))
   for(let i=0;i<n;i++)for(const s of [-1,1]){
    const x=-L+(i+.5)*l/n,g=e.vanos?.45:.07,p=(v,t)=>Q(x+v,s*B*t,h+(T-h)*(1-t)+.05)
    const [a,b]=e.vanos?[.35,.75]:[.02,.98]
    cara(k,[p(-g,a),p(g,a),p(g,b),p(-g,b)],[w[0]*s,1.6,w[1]*s],e.vanos?0xe6dfc4:0xeef2f2)
   }
  }
 }
 yield
}
// Columnas de los dos coliseos: cada 10 m en los costados largos y en los tímpanos.
function apoyos(l,d){
 const n=round(l/10),a=[]
 for(let i=0;i<=n;i++)for(const t of [-1,1])a.push([-l/2+i*l/n,t*d/2])
 return a
}
function* cubierta(k,e,P,u,w,y,l,d){
 const L=l/2,D=d/2,H=y+e.h,T=H+e.alza,o=1.4,Q=(s,t,h)=>k.absolute(P(s,t),h),h=H-e.alza*o/D,n=round(l/10)
 yield* capa(k,[P(-L,-D),P(L,-D),P(L,D),P(-L,D)],.2,['solid',0x9a835f,1])
 for(const s of [-1,1]){
  const p=[Q(-L-1,s*(D+o),h),Q(L+1,s*(D+o),h),Q(L+1,0,T),Q(-L-1,0,T)]
  cara(k,p,[w[0]*s,2,w[1]*s],e.techo);cara(k,p.map(([x,y,z])=>[x,y-.09,z]),[-w[0]*s,-2,-w[1]*s],0x8d7d70)
  if(k.n)for(let i=0;i<n;i++){
   const x=-L+(i+.5)*l/n,q=(v,t)=>Q(x+v,s*(D+o)*t,h+(T-h)*(1-t)+.06)
   cara(k,[q(-.4,.04),q(.4,.04),q(.4,.98),q(-.4,.98)],[w[0]*s,2,w[1]*s],0xe9b9bd)
  }
 }
 yield
 const barra=(a,b,r)=>k.b.rod('solid',e.acero,Q(...a),Q(...b),r,r,4)
 for(let i=0;i<=n;i++){
  const x=-L+i*l/n
  for(const s of [-1,1]){
   const pie=k.altura(...P(x,s*D))-.3,tramo=H-pie
   if(k.n<2)k.box(P(x,s*D),pie,.4,tramo,.4,e.acero,atan2(u[1],u[0]))
   else{
    for(const a of [-.25,.25])for(const b of [0,.55])barra([x+a,s*(D-b),pie],[x+a,s*(D-b),H],.05)
    for(let j=0;j<6;j++){const a=pie+j*tramo/6,b=pie+(j+1)*tramo/6,q=j%2;barra([x-.25,s*(D-(q?.55:0)),a],[x-.25,s*(D-(q?0:.55)),b],.035);barra([x+.25,s*(D-(q?0:.55)),a],[x+.25,s*(D-(q?.55:0)),b],.035)}
   }
   if(!k.n)continue
   // Cercha: cordón bajo, cordón de la cubierta y celosía.
   barra([x,s*D,H-.5],[x,0,H+e.alza*.55],.08);barra([x,s*D,H-.1],[x,0,T-.15],.08)
   if(k.n===2)for(let j=0;j<6;j++){
    const a=1-j/6,b=1-(j+1)/6,lo=t=>H-.5+(e.alza*.55+.5)*(1-t),up=t=>H-.1+(e.alza-.05)*(1-t)
    barra([x,s*D*a,lo(a)],[x,s*D*b,up(b)],.04);barra([x,s*D*b,lo(b)],[x,s*D*b,up(b)],.04)
   }
   yield
  }
  yield
 }
 if(k.n)for(const [a,b] of [[[-L,-D],[L,-D]],[[L,-D],[L,D]],[[L,D],[-L,D]],[[-L,D],[-L,-D]]])yield* valla(k,P(...a),P(...b),1.15,2,'#8d8f8c')
}
function* valla(k,a,b,alto,hilos,color){
 const n=max(1,round(dist(a,b)/(k.n===2?2.6:5.2)))
 for(let i=0;i<=n;i++){
  const p=mix(a,b,i/n);k.segment(p,.1+k.cota(p),p,alto+k.cota(p),.055,color,true)
  if(i){const q=mix(a,b,(i-1)/n);for(let j=0;j<hilos;j++){const h=alto*(1-j/hilos)-.05;k.segment(q,h+k.cota(q),p,h+k.cota(p),.045,color,true)}}
  if(i%9===8)yield
 }
 yield
}
function* picadero(k,r){
 yield* capa(k,r,.2,['solid',0xd2b483,1])
 if(k.n)for(let i=0;i<4;i++){
  const a=r[i],b=r[(i+1)%4]
  // La abertura del costado oriental, donde tampoco hay choque.
  if(i===1){const n=ceil(dist(a,b)/12),h=n>>1;yield* valla(k,a,mix(a,b,h/n),1.25,2,BLANCO);yield* valla(k,mix(a,b,(h+1)/n),b,1.25,2,BLANCO)}
  else yield* valla(k,a,b,1.25,2,BLANCO)
 }
}
// Caminador de caballos junto a las pesebreras: anillo cubierto con el centro abierto.
function* caminador(k){
 const c=[-229.6,-3762.5],n=k.n===2?24:14,P=(a,r)=>[c[0]+r*cos(a),c[1]+r*sin(a)],y=max(...[0,1,2,3].map(i=>k.altura(...P(i*PI/2,10))))
 for(let i=0;i<n;i++){
  const a=i*2*PI/n,b=(i+1)*2*PI/n,q=(t,r,h)=>k.absolute(P(t,r),y+h)
  const p=[q(a,10.6,2.7),q(b,10.6,2.7),q(b,7.4,3.2),q(a,7.4,3.2)]
  cara(k,p,[0,1,0],0x5a5b5e);if(k.n===2)cara(k,p,[0,-1,0],0x77736a)
  if(k.n&&i%2===0){k.segment(P(a,10.3),y,P(a,10.3),y+2.7,.06,NEGRO);k.segment(P(a,7.6),y,P(a,7.6),y+3.15,.06,NEGRO)}
  if(k.n){k.segment(P(a,10.3),y+1.3,P(b,10.3),y+1.3,.045,NEGRO);k.segment(P(a,7.6),y+1.3,P(b,7.6),y+1.3,.045,NEGRO)}
  if(i%6===5)yield
 }
 if(k.n)for(let i=0;i<4;i++)k.segment(c,y+3.6,P(i*PI/2+.3,7.4),y+3.2,.04,'#c9ccca')
 if(k.n)k.segment(c,y,c,y+3.6,.12,'#c9ccca')
 yield* capa(k,Array.from({length:18},(_,i)=>P(i*PI/9,10.8)),.19,['solid',0x9b8f7e,1])
}

// --- Puentes, chorros y malla para bolas ---------------------------------------------------------
function* puente(k,[a,b,w]){
 const l=dist(a,b),f=atan2(b[1]-a[1],b[0]-a[0]),P=marco(a,f),n=k.n?ceil(l/2):2
 for(let i=0;i<n;i++){
  const s=l*i/n,e=l*(i+1)/n
  k.b.face('solid',[[s,-w/2],[s,w/2],[e,w/2],[e,-w/2]].map(([x,y])=>k.pos(P(x,y),alto(x,l)+.02)),i%2?'#a89a86':'#b2a591')
  for(const v of [-w/2,w/2]){const p=P((s+e)/2,v);k.box(p,k.altura(...p)+alto((s+e)/2,l)-.3,l/n+.02,.32,.14,'#8d8272',f)}
 }
 yield
 if(!k.n)return
 const h=max(2,round(l/2.4))
 for(const v of [-w/2,w/2])for(let i=0;i<=h;i++){
  const s=l*i/h,p=P(s,v),y=alto(s,l);k.segment(p,y,p,y+1,.05,'#e4e0d4',true)
  if(i){const q=l*(i-1)/h;for(const z of [.5,.97])k.segment(P(q,v),alto(q,l)+z,p,y+z,.04,'#e4e0d4',true)}
  if(i%4===3)yield
 }
 yield
}
function chorro(k,[x,z],alza){
 k.segment([x,z],.2,[x,z],.5,.35,'#6c7274',true)
 const n=k.n===2?9:5
 for(let i=0;i<n;i++){
  const a=i*2*PI/n,q=r=>[x+r*cos(a),z+r*sin(a)]
  k.segment(q(.08),.5,q(alza*.1),alza,.07,'#e3edee',true);k.segment(q(alza*.1),alza,q(alza*.32),.25,.045,'#dbe7e9',true)
 }
}
function* mallaAlta(k,{a,b,alto:h,n}){
 for(let i=0;i<=n;i++){
  const p=mix(a,b,i/n);if(celdaDe(p)!==k.id)continue
  const y=k.altura(...p);k.segment(p,y,p,y+h*.62,.13,'#4b4f50');k.segment(p,y+h*.62,p,y+h,.07,'#8d9294')
  const q=mix(a,b,min(1,(i+1)/n))
  if(i<n)for(const t of k.n===2?[.28,.52,.76,1]:[1])k.segment(p,y+h*t,q,k.altura(...q)+h*t-.05,.014,'#5d6365')
  if(i%4===3)yield
 }
 yield
}
// Cercas blancas de los potreros junto a la Calle 127C.
const potreros=[[[4.5,-3851.6],[104.5,-3867]],[[13.2,-3826.8],[107.6,-3860.3]],[[13.2,-3826.8],[4.5,-3851.6]],[[39,-3836.4],[31.4,-3857.5]],[[62.9,-3844.2],[55.9,-3864]],[[91,-3854.3],[89.8,-3864.3]]]

// --- Portería de la Calle 127C --------------------------------------------------------------------
function* entrada(k){
 const f=porteria.rumbo,P=marco([porteria.cx,porteria.cz],f),y=max(...[-9,0,8].map(s=>k.altura(...P(s,0)))),C=(s,h,d,w,H,l,c,mat)=>k.box(P(s,d),y+h,w,H,l,c,f,mat)
 // d crece hacia la calle: el frente de la marquesina mira a la 127C.
 C(-3.4,-1.4,0,2.6,2.4,3,BLANCO);C(-3.4,1,0,2.5,1.25,2.9,0x55686e,'glass');C(-3.4,2.25,0,2.6,1.35,3,BLANCO)
 C(-9.3,-1.4,.4,1.5,3.7,3.4,BLANCO);C(4.2,-1.4,0,.3,5,.3,'#d8d8d4')
 C(-2.6,3.6,0,15,.22,4.4,'#c9cac6');C(-2.6,3.75,2.1,15.2,1.05,.2,'#f1f0ea');C(-2.6,3.75,-2.1,15.2,1.05,.2,'#f1f0ea')
 for(const s of [-10,4.9])C(s,3.75,0,.2,1.05,4.4,'#f1f0ea')
 yield
 if(!k.n)return
 // Hojas abiertas, de barras diagonales blancas.
 for(const s of [-1.9,3.9]){
  const q=(d,h)=>[P(s,-1.7-d),y+h],t=(a,b,r=.035)=>k.segment(a[0],a[1],b[0],b[1],r,'#e8e8e4')
  t(q(0,.15),q(4.6,.15),.05);t(q(0,2.3),q(4.6,2.3),.05);t(q(0,.15),q(0,2.3),.05);t(q(4.6,.15),q(4.6,2.3),.05)
  const n=k.n===2?14:7
  for(let i=1;i<n;i++){const a=i*6.75/n,A=a<4.6?[a,.15]:[4.6,.15+a-4.6],B=a<2.15?[0,.15+a]:[a-2.15,2.3];t(q(...A),q(...B))}
  yield
 }
 // Talanqueras levantadas.
 for(const s of [-5.2,-1.75]){C(s,.1,1.9,.35,1.05,.35,'#c8482c');k.segment(P(s,1.9),y+1,P(s+(s<-4?-.5:.5),1.9),y+4.4,.045,BLANCO)}
 if(k.n<2)return
 // Escudo del club: triángulo gris con dos palos cruzados y barras cortadas en diagonal.
 const x0=-3.95,y0=y+3.83,a=.68,h=.9,E=(s,t,o=0)=>k.absolute(P(x0+s*a,2.215+o),y0+t*h),sale=[-sin(f),0,cos(f)],corte=s=>.45+.55*min(1,s/.8)
 const placa=(p,c,o)=>cara(k,p.map(([s,t])=>E(s,t,o)),sale,c)
 placa([[-.04,-.03],[1.04,-.03],[1.04,1.03],[-.04,1.03]],0xb08d3c,0)
 placa([[0,0],[1,0],[1,1],[0,1]],0xd9d8d2,.006)
 for(const [s,S,c] of [[.17,.33,0xe0b83c],[.33,.5,0x7c1f2c],[.67,.84,0xe0b83c],[.84,1,0x7c1f2c]])placa([[s,0],[S,0],[S,corte(S)],[s,corte(s)]],c,.012)
 placa([[0,.43],[.82,.985],[.8,1.01],[0,.47]],0xb08d3c,.018)
 for(const [A,B] of [[[.06,.93],[.4,.72]],[[.12,.66],[.42,.94]]]){const n=[(B[1]-A[1])*.03,-(B[0]-A[0])*.03];placa([[A[0]+n[0],A[1]+n[1]],[A[0]-n[0],A[1]-n[1]],[B[0]-n[0],B[1]-n[1]],[B[0]+n[0],B[1]+n[1]]],0x8b8a84,.018)}
 yield
}

// --- Muebles ---------------------------------------------------------------------------------------
const colores=['#d8a92c','#2f6fa8','#c8432f','#3f8a55']
function mueble(k,[t,x,z,a=0,v]){
 const c=[x,z],P=marco(c,a),y=k.altura(x,z)+.18,C=(s,h,d,w,H,l,col)=>k.box(P(s,d),y+h,w,H,l,col,a),R=(s,h,d,S,H,D,r,col)=>k.segment(P(s,d),y+h,P(S,D),y+H,r,col),cerca=k.n===2
 if(t==='sombrilla'||t==='mesa'){
  R(0,0,0,0,2.4,0,.03,'#8a7a60')
  const n=cerca?8:4,r=t==='mesa'?.95:1.35
  for(let i=0;i<n;i++){const q=j=>k.absolute(P(r*cos(j*2*PI/n),r*sin(j*2*PI/n)),y+2.05),p=[q(i),q(i+1),k.absolute(c,y+2.55)];cara(k,p,[0,1,0],i%2?0xf0ece0:0xe4dfd0);if(cerca)cara(k,p,[0,-1,0],0xcfc9ba)}
  if(cerca){C(0,.7,0,.9,.05,.9,'#d9d6cc');for(const [s,d] of [[-.85,0],[.85,0],[0,-.85],[0,.85]])C(s,.4,d,.4,.06,.4,t==='mesa'?'#4b7fb0':'#8a7a60')}
 }else if(t==='luz'){
  R(0,-.2,0,0,6,0,.07,'#6c7274');R(0,6,0,.9,6.15,0,.04,'#6c7274');C(1,6.08,0,.6,.09,.26,'#e8ebe8')
 }else if(t==='banca'){
  C(0,.38,0,1.8,.08,.45,'#7a5a3e');if(cerca){C(0,.6,-.24,1.8,.4,.06,'#7a5a3e');for(const s of [-.7,.7])C(s,-.1,0,.1,.5,.42,'#55595a')}
 }else if(t==='bicis'){
  for(const d of [-.45,.45])R(-v/2,1.02,d*.2,v/2,1.02,d*.2,.035,'#9da2a3')
  const n=cerca?round(v/1.15):2
  for(let i=0;i<=n;i++){const s=-v/2+v*i/n;R(s,-.1,-.45,s,1.02,0,.03,'#8b9091');R(s,-.1,.45,s,1.02,0,.03,'#8b9091')}
 }else if(t==='gym'){
  const q=colores[v%2?1:0];R(0,-.1,0,0,1.5,0,.07,q);R(-.45,1.1,0,.45,1.1,0,.035,'#d8d9d4');R(-.4,.35,.35,.4,.35,.35,.05,'#3f4446');if(cerca){R(0,.9,0,0,.35,.45,.04,q);C(0,.42,-.45,.4,.08,.35,'#3f4446')}
 }else if(t==='barras'){
  for(const s of [-1.3,1.3])for(const d of [-.7,.7])R(s,-.1,d,s,2.2,d,.05,'#d8a92c')
  for(const d of [-.7,.7])R(-1.3,2.2,d,1.3,2.2,d,.05,'#d8a92c');if(cerca)for(let i=1;i<6;i++)R(-1.3+i*.433,2.2,-.7,-1.3+i*.433,2.2,.7,.03,'#d8a92c')
 }else if(t==='torre'){
  for(const s of [-.8,.8])for(const d of [-.8,.8])R(s,-.1,d,s,2.7,d,.07,colores[0])
  C(0,1.25,0,1.7,.1,1.7,colores[1]);C(0,2.7,0,2.1,.16,2.1,colores[2]);for(const d of [-.3,.3])R(.85,1.35,d,3.1,.2,d,.1,colores[0]);R(-.85,1.3,0,-1.9,0,0,.1,colores[3])
 }else if(t==='rodadero'){
  for(const d of [-.28,.28])R(-2.4,1.9,d,2.4,.15,d,.09,'#e4e5df');C(-2.6,1.75,0,.6,.1,.7,colores[0]);for(const d of [-.3,.3])R(-2.6,-.1,d,-2.6,2.5,d,.05,colores[0])
 }else if(t==='columpio'){
  for(const s of [-1.6,1.6])for(const d of [-.8,.8])R(s,-.1,d,s,2.3,0,.05,colores[1]);R(-1.6,2.3,0,1.6,2.3,0,.05,colores[1])
  for(const s of [-.7,.7]){for(const e of [-.2,.2])R(s+e,.5,0,s+e,2.3,0,.014,'#7d8384');C(s,.46,0,.5,.06,.24,'#2f3335')}
 }else if(t==='subibaja'){
  R(0,0,0,0,.6,0,.09,colores[3]);R(-1.5,.35,0,1.5,.85,0,.07,colores[2])
 }else if(t==='lavapies'){
  C(0,-.05,0,1.2,.14,.9,'#b9b5aa');R(-.5,0,-.35,-.5,1,-.35,.05,'#9da2a3');R(-.5,.95,-.35,-.2,.85,-.35,.03,'#9da2a3')
 }else if(t==='fuente'){
  k.b.rod('solid','#8f8b82',k.absolute(c,y-.2),k.absolute(c,y+.55),1.8,1.8,cerca?16:8);k.b.rod('solid','#46555a',k.absolute(c,y+.55),k.absolute(c,y+.57),1.55,1.55,cerca?16:8)
  k.b.rod('solid','#9a968c',k.absolute(c,y+.5),k.absolute(c,y+1.5),.22,.16,8)
 }else if(t==='tablero'){
  for(const s of [-.75,.75])R(s,-.2,0,s,2.3,0,.06,'#1f4a34');C(0,.75,0,1.5,1.5,.08,'#1f4a34')
  // Tablero de normas: hoja clara con renglones, sin texto.
  if(cerca)for(const d of [-1,1]){C(0,.9,d*.045,1.28,1.05,.012,'#e9e8df');for(let i=0;i<7;i++)C(-.1,1+i*.13,d*.054,.9-.12*(i%3),.03,.008,'#7f8b84')}
 }else if(t==='arco'){
  const w=v/2,h=v>5?2.2:1.9;R(-w,-.1,0,-w,h,0,.05,BLANCO);R(w,-.1,0,w,h,0,.05,BLANCO);R(-w,h,0,w,h,0,.05,BLANCO)
  if(cerca)for(const s of [-w,w]){R(s,0,1.3,s,h,.2,.03,BLANCO);R(s,0,0,s,0,1.3,.03,BLANCO)}
 }
}
export function* dibujar(b,t,n,_d,altura,T){
 const o=celdas[t.id];if(!o)return
 const k=tools(b,altura,T,n);k.id=t.id;k.caras=0
 const aqui=p=>celdaDe(p)===t.id
 yield* campo(k,o);yield* orillas(k,o)
 for(const [s,r] of o.canchas??[]){
  // La cancha pequeña de fútbol es de grama sintética.
  const q=s==='futsal'?{...k,ground:(p,h,c,...r)=>k.ground(p,h,c==='#a06e55'?'#4d8550':c,...r)}:k
  yield* cancha(q,r,s==='minitenis'?'arcilla':s);yield
 }
 for(const r of o.picaderos??[])yield* picadero(k,r)
 for(const e of o.edificios??[])yield* edificio(k,e)
 for(const p of puentes)if(aqui(mix(p[0],p[1],.5)))yield* puente(k,p)
 if(aqui([porteria.cx,porteria.cz]))yield* entrada(k)
 if(aqui([-229.6,-3762.5]))yield* caminador(k)
 for(const p of mallaBolas)yield* mallaAlta(k,p)
 if(!n)return
 for(const [i,p] of chorros.entries())if(aqui(p)){chorro(k,p,i===2?5:3.2);yield}
 if(t.id==='0_-15')for(const [a,c] of potreros)yield* valla(k,a,c,1.2,3,BLANCO)
 // La línea blanca del antiguo campo de polo.
 if(t.id==='0_-13'){yield* valla(k,[-97.3,-3559],[-66,-3515],.9,1,'#eeede6');yield* valla(k,[-104.8,-3568.5],[-101,-3563.6],.9,1,'#eeede6')}
 let i=0
 for(const q of o.objetos??[]){mueble(k,q);if(++i%2===0)yield}
}
