// Ciudadela Colsubsidio (Germán Samper): multifamiliares de ladrillo con crujías en punta alrededor de plazoletas y
// alamedas, casas en fila, salones comunales, la galería abovedada de la Rotonda, rejas, porterías y parqueaderos.
// Los contornos, el papel de cada lado y los trazos salen de source/ciudadelaColsubsidio/datos.py. Sólo usa materiales y piezas que ya tiene la cuadra.
import * as D from './ciudadelaColsubsidioDatos.js'
import {piezas} from './casasPiezas.js'
import {pieles} from './casasPieles.js'
import {cupo} from './cupos.js'
const {hypot,max,min,round,floor,abs,atan2,ceil,cos,sin,PI}=Math
const {edificios,salones,patios,abiertos,templete,galeria,pisos,rejas,porterias,arboles,paseos,bolardos,cupos,senderos,faroles}=D
const LAD='ladrilloFoto',PB=2.76,PISO=2.5,FAM='-conjuntos'
export const celdasCiudadela=[...new Set([edificios,salones,pisos,rejas].flatMap(o=>Object.keys(o)))]
const IGLESIA=2204497423,retirados=new Set([...abiertos,templete[0],IGLESIA])
export const sustituye=(id,celda)=>!!(edificios[celda]?.[id]||salones[celda]?.[id]||retirados.has(id))
export const alturaPiso=k=>k?PB+(k-1)*PISO:0
export const parqueaderos=Object.entries(cupos).map(([id,l])=>({id:'ciudadela.'+id,suelo:.17,cupos:l.map(([x,z,a],i)=>cupo(x,z,a,{ocupado:(i*31+round(abs(x+z))*17)%23<15}))}))
// Pisos, árboles y paseos entran a los datos de la cuadra: los pinta y los recorre lo de siempre.
export function arboladoOnce(id,d){
 // Los senderos grises del mapa que caen dentro de una agrupación ya son piso de adoquín.
 if(senderos[id])d[2]=d[2].filter(([t,r])=>!senderos[id].some(q=>q[0]===t&&abs(q[1]-r[0][0])<.06&&abs(q[2]-r[0][1])<.06&&q[3]===r.length))
 for(const [t,r,p] of pisos[id]??[]){const q=[];for(let i=0;i<r.length;i+=2)q.push([r[i],r[i+1]]);d[2].push(p?[t,q,p]:[t,q])}
 for(const a of arboles[id]??[])if(!d[3].some(([x,z])=>(x-a[0])**2+(z-a[1])**2<9))d[3].push([...a])
 if(enPlazoleta(id))for(let k=0;k<8;k++)d[3].push([...matera(k),4.2,2])
 if(paseos[id])d.paseos=(d.paseos??[]).concat(paseos[id])
}
// Jardines de Los Alisos: el piso base de la cuadra va en pasto (ciudad.js).
const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)if((r[i+1]>z)!==(r[j+1]>z)&&x<(r[j]-r[i])*(z-r[i+1])/(r[j+1]-r[i+1])+r[i])s=!s;return s}
export const pradoBase=id=>id==='-34_-6'||id==='-34_-7'?(x,z)=>D.prados.some(r=>dentro(r,x,z)):null
const lados=r=>{const o=[];for(let i=0;i<r.length;i+=2){const j=(i+2)%r.length,x=r[i],z=r[i+1],L=hypot(r[j]-x,r[j+1]-z);o.push({i:i/2,x,z,L,u:(r[j]-x)/(L||1),v:(r[j+1]-z)/(L||1)})}return o}
// Columnas de la galería: ángulo de cada vano.
function* vanosGaleria(){const [x,z,r,,alas]=galeria;for(const [a,b] of alas){const n=round((b-a)*PI/180*r/3.3);for(let k=0;k<=n;k++)yield [x,z,(a+(b-a)*k/n)*PI/180,k<n?(b-a)/n*PI/180:0,k,n]}}
const enGaleria=id=>id==='-34_-3'
export function murosInstitucionales(id,rect){
 for(const [x,z,X,Z] of rejas[id]??[])rect((x+X)/2,(z+Z)/2,hypot(X-x,Z-z),.28,atan2(Z-z,X-x),0,false)
 for(const [x,z] of porterias[id]??[])rect(x,z,1.9,1.9,0,0,false)
 for(const [x,z] of bolardos[id]??[])rect(x,z,.3,.3)
 for(const [x,z] of faroles[id]??[])rect(x,z,.2,.2)
 for(const r of patios[id]??[])for(const {x,z,u,v,L} of lados(r))rect(x+u*L/2-v*.15,z+v*L/2+u*.15,L,.3,atan2(v,u),0,false)
 if(enPlazoleta(id)){for(let k=0;k<8;k++)rect(...matera(k),2.3,2.3);for(const [a,k,x,z] of pergola())if(k===2||k===4||k===6)rect(x,z,.45,.45,a)}
 if(!enGaleria(id))return
 for(const [x,z,a] of vanosGaleria())rect(x+cos(a)*galeria[2],z+sin(a)*galeria[2],.5,.5,a,0,false)
 for(let k=0;k<8;k++){const a=(k+.5)*PI/4;rect(templete[1]+cos(a)*5.4,templete[2]+sin(a)*5.4,.22,.22)}
}
const azar=(a,b=0,c=0)=>{let h=Math.imul(a^Math.imul(b+7,16777619),2246822519)^Math.imul(c+3,3266489917);h=Math.imul(h^h>>>15,2246822519);return((h^h>>>13)>>>0)/4294967296}

function herramientas(b,n,altura,T,mats,x0,z0,piso){
 const colores=new Map(),rgb=c=>{let v=colores.get(c);if(!v)colores.set(c,v=new T.Color(c));return v}
 const lamina=!!mats['carpinteria'+FAM]
 const pon=(m,p,c,uv)=>b.face(m,p.map(([x,y,z])=>[x,y+piso-altura(x,z),z]),c,uv)
 // Techo de eternit: la capa va en la parte entera de u (casasPieles.js).
 const teja=(p,c,uv)=>{if(!mats.pielPopular)return pon('solid',p,rgb('#77756f'),uv.map(v=>v/4));const [k,E]=pieles.eternit;pon('pielPopular',p,c,uv.map((v,i)=>i%2?v/E:k*128+64+v/E))}
 function lado({x,z,u,v}){
  const P=(s,y,o=0)=>[x+u*s+v*o,y,z+v*s-u*o]
  const pared=(m,c,s0,o0,s1,o1,l,h)=>{const w=hypot(s1-s0,o1-o0)/3,t=s0/3;pon(m,[P(s0,l,o0),P(s0,h,o0),P(s1,h,o1),P(s1,l,o1)],c,[-t,l/3,-t,h/3,-t-w,h/3,-t-w,l/3])}
  const cara=(m,c,a,e,l,h,o=0)=>pared(m,c,a,o,e,o,l,h)
  const tapa=(m,c,a,e,y,o0,o1)=>pon(m,[P(a,y,o1),P(a,y,o0),P(e,y,o0),P(e,y,o1)],c,[a/3,o1/3,a/3,o0/3,e/3,o0/3,e/3,o1/3])
  const cielo=(m,c,a,e,y,o0,o1)=>pon(m,[P(a,y,o0),P(a,y,o1),P(e,y,o1),P(e,y,o0)],c,[a/3,o0/3,a/3,o1/3,e/3,o1/3,e/3,o0/3])
  const vidrio=(p,k)=>pon('glass',p,rgb(['#5e737a','#6d8086','#52666e'][k%3]),p.length===3?[k,-1024,k+.5,-1023,k+1,-1024]:[k+1,-1024,k+1,-1023,k,-1023,k,-1024])
  const pieza=(q,s,y,o,w,h,c='#ffffff')=>{const [a,g,e,k,W,A,f='']=piezas[q];w??=W;h??=A;if(!lamina)return cara('glass',rgb('#5e737a'),s-w/2,s+w/2,y,y+h,o);pon('carpinteria'+f,[P(s-w/2,y,o),P(s-w/2,y+h,o),P(s+w/2,y+h,o),P(s+w/2,y,o)],rgb(c),[e,1-g,e,1-k,a,1-k,a,1-g])}
  // Media distancia y lejos: una pieza con las ventanas del sombreador de fachadas (edificios.js).
  const lisa=(L,l,h,k,abierta,c)=>{const B=max(1,round(L/2.9)),a=2*1024+(abierta?256:512)+128,t=min(15,k)*512+4*16+.25;pon('urbano',[P(0,l),P(0,h),P(L,h),P(L,l)],c,[a,t,a,t+min(15,k),a+B,t+min(15,k),a+B,t])}
  return {P,pared,cara,tapa,cielo,vidrio,pieza,lisa}
 }
 function planta(r,y,m,c){
  const p=[];for(let i=0;i<r.length;i+=2)p.push([r[i],r[i+1]])
  for(const t of T.ShapeUtils.triangulateShape(p.map(([x,z])=>new T.Vector2(x,z)),[])){
   const g=t.map(i=>p[i]);if((g[1][0]-g[0][0])*(g[2][1]-g[0][1])-(g[1][1]-g[0][1])*(g[2][0]-g[0][0])>0)g.reverse()
   const q=g.map(([x,z])=>[x,y,z])
   if(m==='teja')teja(q,c,g.flatMap(([x,z])=>[x-r[0],z-r[1]]));else pon(m,q,c,m==='urbano'?[0,-2,0,-2,0,-2]:g.flatMap(([x,z])=>[x/3,z/3]))
  }
 }
 return {rgb,pon,teja,lado,planta}
}
// Cota de apoyo de un contorno: el piso de adentro a nivel, y el muro hasta el punto más bajo.
function apoyo(r,altura){let a=1e9,c=-1e9;for(let i=0;i<r.length;i+=2){const h=altura(r[i],r[i+1]);a=min(a,h);c=max(c,h)}return [(a+c)/2+.16,a-(a+c)/2-.4]}
const BLOQUES=new Set(['arco','pilastra','terraza','quiebre'])
const LADRILLOS=['#b55f43','#b0593e','#ba6648'],TECHO='#8d8f90'

function edificio(b,n,id,[familia,franja,k1,ring,papeles,silueta,marco],altura,T,mats){
 const [piso,suelo]=apoyo(ring,altura),h=herramientas(b,n,altura,T,mats,ring[0],ring[1],piso),{rgb,pon,teja,lado,planta}=h,lamina=k=>!!mats['carpinteria'+FAM]
 const s=abs(+id|0),muro=rgb(LADRILLOS[s%3]),junta=rgb('#8c4430'),y1=familia==='bajo'?3.3:familia==='coliseo'?8.6:familia==='aula'||familia==='nave'&&k1>1||familia==='patio'||familia==='acceso'?6.6:alturaPiso(k1),tira=rgb(franja),tiraOscura=rgb('#24342a'),canal=rgb('#5d5a55'),concreto=rgb('#c3bfb4')
 if(!n){
  for(const l of lados(silueta))if(l.L>.3)lado(l).lisa(l.L,suelo,y1+.5,k1,l.L>3.4,muro)
  planta(silueta,y1+.5,'urbano',rgb('#77787a'));return
 }
 const techo=rgb({quiebre:'#c3cdc8',terraza:'#5c6063',coliseo:'#eceeec'}[familia]??TECHO),barro=rgb('#c27a55'),escuela=!!marco||familia==='patio'||familia==='acceso',baja=familia==='hilera'
 for(const l of lados(ring)){
  const p=papeles[l.i],papel=p%10,fino=n===2&&p>=10,{L}=l;if(L<.05||p===9)continue
  const g=lado(l),{P,pared,cara,tapa,cielo,vidrio,pieza,lisa}=g
  if(n===1){
   lisa(L,suelo,y1,k1,papel>0&&L>2.4,muro)
   if(papel===2)cara('solid',tira,L/2-.3,L/2+.3,.2,y1-.3,.05)
   if(familia==='arco'&&papel===4&&L>5)arcos(g,l);
   if(!escuela&&familia!=='bajo'&&!BLOQUES.has(familia)&&papel===1||baja&&papel===3)puntas(g,l,papel===1?1:max(1,round(L/5.6)),false);continue
  }
  cara(LAD,muro,0,L,suelo,y1)
  if(!papel){continue}
  if(baja){casas(g,l,papel);continue}
  if(BLOQUES.has(familia)){bloque(g,l,papel,fino);continue}
  if(escuela||familia==='bajo'){aulas(g,l);continue}
  // Supermercado de la Rotonda: ladrillo ciego con rejillas verticales.
  if(familia==='super'){for(let j=0,m=floor(L/5.5);j<m;j++)for(const y of [1.6,4.6])cara('solid',rgb('#9fa6a8'),(j+.5)*L/m-.22,(j+.5)*L/m+.22,y,y+2.3,.02);continue}
  if(familia==='anexo'){if(L>2.4)pieza('co_v0',L/2,.95,.03);continue}
  if(papel===1){
   // Crujía: ventana ancha con un vano más angosto debajo, y arriba la ventana de cinco lados bajo la punta.
   const pintada=familia==='puntaVerde',crema=familia==='puntaCrema'
   if(pintada)cara('solid',tira,L/2-1.05,L/2+1.05,.1,y1-1.75,.015)
   if(pintada||crema)for(let k=0;k<k1-1;k++){const y=alturaPiso(k)+.95;pieza('co_v0',L/2,y,.035,1.5,1.3);if(crema&&k)cara('solid',rgb('#d9c6a4'),L/2-.8,L/2+.8,y-.95,y-.05,.02)}
   else for(let k=0;k<k1-1;k++){
    const y=alturaPiso(k)+.98,w=min(2,L-.9)/2
    pieza('co_v1',L/2,y,.035,w*2,1.05)
    if(k||!fino)vidrio([P(L/2-w*.55,y-.46,.03),P(L/2-w*.55,y-.02,.03),P(L/2+w*.55,y-.02,.03),P(L/2+w*.55,y-.46,.03)],s+k)
    if(fino)cara(LAD,junta,L/2-w-.1,L/2+w+.1,y+1.05,y+1.27,.012)
   }
   puntas(g,l,1,fino)
  }else if(papel===2||papel===5){
   // Punto fijo hundido: ducto de lámina de arriba abajo, con las ventanas de baño y escalera a los lados.
   const c=L/2,w=.3,y0=papel===5?PB-.1:.1,t=.16
   cara('solid',tira,c-w,c+w,y0,y1-.15,t);pared('solid',tira,c-w,0,c-w,t,y0,y1-.15);pared('solid',tira,c+w,t,c+w,0,y0,y1-.15)
   if(fino)for(let k=1;k<=k1;k++)cara('solid',tiraOscura,c-w,c+w,alturaPiso(k)-.24,alturaPiso(k)-.2,t+.01)
   for(let k=papel===5?1:0;k<k1;k++)for(const f of L>2.7?[-1,1]:[1])pieza('co_v2',c+f*min(1.02,L/4+.2),alturaPiso(k)+1.2,.03,.52,.62)
   if(papel===5){pieza('co_p3',c,.02,.04);cara('solid',concreto,c-1,c+1,2.42,2.56,.8);tapa('solid',concreto,c-1,c+1,2.56,0,.8);cielo('solid',concreto,c-1,c+1,2.42,0,.8)}
   cara('solid',canal,0,L,y1-.14,y1,.07)
  }else if(papel===3||papel===4&&L<5){
   const m=max(1,round(L/2.7)),e=L/m
   for(let k=0;k<k1;k++)for(let j=0;j<m;j++)pieza((j+k+s)%4?'co_v0':'co_v9',(j+.5)*e,alturaPiso(k)+1,.03,1.12,1.12)
   cara('solid',canal,0,L,y1-.14,y1,.07);if(L>4)cara('solid',canal,.12,.22,.1,y1-.1,.06)
  }else{
   // Culata: casi ciega, una fila de ventanas chicas, y el balcón que vuela en la punta del último piso.
   for(let k=0;k<k1;k++)pieza('co_v2',L*.36,alturaPiso(k)+1.2,.03)
   cara('solid',canal,L*.62,L*.62+.1,.1,y1-.1,.06)
   if(fino&&L>5.4)balcon(g,L)
  }
 }
 if(marco)cubierta()
 else if(familia==='patio'||familia==='acceso')planta(ring,y1+.02,n===2?'solid':'urbano',barro)
 else planta(ring,y1+.02,familia==='anexo'||n<2?'urbano':'teja',familia==='super'?rgb('#e9eae6'):n<2?rgb('#77787a'):techo)
 // Las puntas: triángulo de ladrillo al frente y dos aguas que entran hasta la mitad del cuerpo.
 function puntas({P,vidrio,cara},{L},m,fino){
  const e=L/m
  for(let j=0;j<m;j++){
   const a=j*e,c=a+e/2,f=a+e,h=min(1.85,e*.54)*(baja?.82:1),t=baja?4.2:4.5,o=.02
   pon(n<2?'urbano':LAD,[P(a,y1-.02,o),P(c,y1+h,o),P(f,y1-.02,o)],muro,n<2?[0,-2,0,-2,0,-2]:[-a/3,y1/3,-c/3,(y1+h)/3,-f/3,y1/3])
   pon(n<2?'urbano':LAD,[P(f,y1-.02,-t),P(c,y1+h,-t),P(a,y1-.02,-t)],muro,n<2?[0,-2,0,-2,0,-2]:[-a/3,y1/3,-c/3,(y1+h)/3,-f/3,y1/3])
   const A=[P(a-.06,y1-.02,.12),P(a-.06,y1-.02,-t),P(c,y1+h+.05,-t),P(c,y1+h+.05,.12)],B=[P(c,y1+h+.05,.12),P(c,y1+h+.05,-t),P(f+.06,y1-.02,-t),P(f+.06,y1-.02,.12)],w=hypot(e/2,h)
   if(n===2){teja(A,techo,[0,0,t,0,t,w,0,w]);teja(B,techo,[0,w,t,w,t,0,0,0])}else{pon('urbano',A,techo,[0,-2,0,-2,0,-2,0,-2]);pon('urbano',B,techo,[0,-2,0,-2,0,-2,0,-2])}
   if(n<2||baja)continue
   const recta=familia==='puntaRecta',q=recta?.95:.86,l=y1-1.62,u=y1+(recta?.3:-.12),v=recta?u:y1+h*.62
   vidrio([P(c-q,l,.035),P(c-q,u,.035),P(c+q,u,.035),P(c+q,l,.035)],s+j);if(!recta)vidrio([P(c-q,u,.035),P(c,v,.035),P(c+q,u,.035)],s+j)
   if(fino){const w=rgb('#c9ccc8'),y=recta?l+.75:u;cara('solid',w,c-.03,c+.03,l,v-.05,.05);cara('solid',w,c-q,c+q,y-.03,y+.03,.05);cara(LAD,junta,c-q-.12,c+q+.12,l-.2,l,.012)}
  }
 }
 function balcon({P,cara,pared,tapa},L){
  const a=L-2.5,e=L-.1,f=1.15,y=alturaPiso(k1-1),Y=y1-.1
  cara(LAD,muro,a,e,y-.1,y+.95,f);cara(LAD,muro,a,e,Y-.45,Y,f);cara('solid',rgb('#33302d'),a,e,y+.95,Y-.45,f-.5)
  pared(LAD,muro,a,0,a,f,y-.1,Y);pared(LAD,muro,e,f,e,0,y-.1,Y)
  pon(LAD,[P(a,y-1.15,0),P(a,y-.1,f),P(e,y-.1,f),P(e,y-1.15,0)],junta,[0,0,0,.5,.8,.5,.8,0])
  pon(LAD,[P(a,y-1.15,0),P(a,y-.1,0),P(a,y-.1,f)],muro,[0,0,0,.3,.4,.3]);pon(LAD,[P(e,y-1.15,0),P(e,y-.1,f),P(e,y-.1,0)],muro,[0,0,.4,.3,0,.3])
  tapa('solid',canal,a-.08,e+.08,Y+.02,0,f+.1)
 }
 // Bloques más altos de la segunda etapa, cada agrupación con lo suyo.
 function bloque(g,l,papel,fino){
  const {cara,pared,pieza,tapa}=g,{L}=l
  if(familia==='arco'&&papel===4&&L>5)arcos(g,l,fino)
  if(L<4.2){for(let k=0;k<k1;k++)pieza('co_v2',L/2,alturaPiso(k)+1.2,.03);if(papel===5)pieza('co_p3',L/2,.02,.04);return}
  const m=max(1,round(L/(familia==='terraza'?6.8:familia==='pilastra'?5.2:3.1))),e=L/m
  cara('solid',canal,0,L,y1-.16,y1,.08)
  for(let j=0;j<m;j++){
   const c=(j+.5)*e
   if(familia==='pilastra'){
    if((j+s)%2){// Ventana entre dos pilastras azules.
     for(const f of [-1,1])cara('solid',tira,c+f*.95-.17,c+f*.95+.17,.1,y1-.2,.06)
     for(let k=0;k<k1;k++)pieza('co_v0',c,alturaPiso(k)+.75,.03,1.4,1.55)
    }else{
     for(let k=0;k<k1;k++)for(const f of [-1,1])pieza('co_v0',c+f*.85,alturaPiso(k)+.95,.03,1.25,1.2)
     if(fino)cara('solid',canal,c+e/2-.07,c+e/2+.07,.1,y1-.1,.07)
    }
   }else if(familia==='terraza'){
    // Balcones corridos de losa clara y baranda negra; al lado, ventanas con antepecho ocre.
    const w=min(4.4,e*.62)/2,q=c-e/2+w+.25,r=c+e/2-(e-2*w)/2
    for(let k=0;k<k1;k++){
     const y=alturaPiso(k);pieza('co_v1',q,y+.12,.03,w*1.7,2.05)
     if(e-2*w>1.5){pieza('co_v0',r,y+1,.03,1.35,1.3);cara('solid',tira,r-.68,r+.68,y+.35,y+.95,.02)}
     if(!k)continue
     cara('solid',concreto,q-w,q+w,y-.16,y+.06,1.1);if(fino||k<2)g.cielo('solid',concreto,q-w,q+w,y-.16,0,1.1);if(k<3)tapa('solid',concreto,q-w,q+w,y+.06,0,1.1)
     if(lamina('bco_b0'))pieza('bco_b0',q,y+.06,1.06,w*2,.95,'#3d4144')
     if(fino&&k<3)pared('solid',concreto,q-w,0,q-w,1.1,y-.16,y+.9),pared('solid',concreto,q+w,1.1,q+w,0,y-.16,y+.9)
    }
   }else if(familia==='arco'&&papel===4&&L>5&&abs(abs(c-L/2)-L/2)<3.4)continue
   else for(let k=0;k<k1;k++){pieza('co_v0',c,alturaPiso(k)+.95,.03,1.35,1.25);if(familia!=='pilastra'&&(j+s)%2)cara('solid',tira,c-.68,c+.68,alturaPiso(k)+.3,alturaPiso(k)+.9,.02)}
  }
  if(familia==='quiebre'&&papel%5===4&&L<9)puntas(g,l,1,false)
 }
 // Torres de balcón de Los Arces Azules: marco de concreto que nace en el segundo piso y remata en arco; la bóveda clara sigue sobre el techo.
 function arcos({P,cara,pared,vidrio,cielo},{L},fino){
  const w=1.42,f=.8,a0=PB-.15,yb=y1+.15,N=n===2?fino?6:4:3,blanco=rgb('#cfccc3'),lona=rgb('#e6e7e3'),hondo=rgb('#463229')
  for(const c of L>11?[2,L-2]:[L/2]){
   const q=k=>[c-w*cos(k/N*PI),yb+w*.92*sin(k/N*PI)],r=k=>[c-(w-.26)*cos(k/N*PI),yb+(w*.92-.26)*sin(k/N*PI)]
   for(let k=0;k<N;k++){
    const [s0,h0]=q(k),[s1,h1]=q(k+1);pon(n===2?'solid':'urbano',[P(s0,h0,f),P(s0,h0,-6.6),P(s1,h1,-6.6),P(s1,h1,f)],lona,n===2?[0,0,0,1,1,1,1,0]:[0,-2,0,-2,0,-2,0,-2])
    if(n===2){const [t0,g0]=r(k),[t1,g1]=r(k+1);pon('solid',[P(t0,g0,f),P(s0,h0,f),P(s1,h1,f),P(t1,g1,f)],blanco,[0,0,0,1,1,1,1,0]);pon('glass',[P(t0,g0,f-.45),P(t1,g1,f-.45),P(c,yb,f-.45)],rgb('#4b5a60'),[k,-1024,k+.5,-1023,k+1,-1024])}
   }
   if(n<2){cara('urbano',lona,c-w,c+w,a0,yb,f);continue}
   for(const [x0,x1,d] of [[c-w,c-w+.26,1],[c+w-.26,c+w,-1]]){cara('solid',blanco,x0,x1,a0,yb,f);d>0?pared('solid',blanco,x0,0,x0,f,a0,yb):pared('solid',blanco,x1,f,x1,0,a0,yb)}
   cielo('solid',blanco,c-w,c+w,a0,0,f);cara('solid',blanco,c-w,c+w,a0,a0+.24,f+.01)
   for(let k=1;k<k1;k++){const y=alturaPiso(k),d=(k+s)%3?f-.35:.12;cara(LAD,hondo,c-w+.26,c+w-.26,y,y+.95,d);vidrio([P(c-w+.26,y+.95,d),P(c-w+.26,y+2.2,d),P(c+w-.26,y+2.2,d),P(c+w-.26,y+.95,d)],s+k);cara('solid',blanco,c-w+.26,c+w-.26,y+2.2,y+2.5,f-.1);if(fino&&(k+s)%3===0)g0(c,y)}
  }
  function g0(c,y){cara('solid',rgb('#2f3336'),c-w+.26,c+w-.26,y+.95,y+1.01,f-.05);cara('solid',rgb('#2f3336'),c-w+.26,c+w-.26,y+.5,y+.55,f-.05)}
 }
 // Colegio y centro médico: machones de ladrillo y ventanas apaisadas.
 function aulas({cara,pieza},{L,i}){
  if(L<2.2||familia==='coliseo'&&L<9)return
  if(familia==='coliseo'){const m=round(L/6.5);for(let j=0;j<=m;j++)cara(LAD,junta,max(0,j*L/m-.3),min(L,j*L/m+.3),0,y1-.4,.14);cara('solid',rgb('#9fb0b8'),.5,L-.5,y1-1.7,y1-.5,.04);return}
  const m=max(1,round(L/5.4)),e=L/m,pisosAula=familia==='bajo'||k1<2?1:2
  for(let j=0;j<m;j++){
   const c=(j+.5)*e
   for(let k=0;k<pisosAula;k++)if(e>3.6)for(const f of [-1,1])pieza('co_v7',c+f*e*.22,1.05+k*3.15,.03,min(1.9,e*.36),1.3);else pieza('co_v7',c,1.05+k*3.15,.03,min(1.9,e*.6),1.3)
   if(j&&familia!=='bajo')cara(LAD,junta,j*e-.22,j*e+.22,0,y1-.35,.12)
  }
  if(familia==='aula'&&L>6)cara('solid',tira,.2,L-.2,3.15,3.75,.02)
  cara('solid',concreto,0,L,y1-.3,y1,.1)
 }
 // Techos del colegio sobre el rectángulo del predio.
 function cubierta(){
  const [cx,cz,a,A,B]=marco,u=cos(a),v=sin(a),Q=(p,y,q)=>[cx+u*p-v*q,y,cz+v*p+u*q],m=n===2?'solid':'urbano',plano=[0,-2,0,-2,0,-2,0,-2]
  const f=(p,c)=>{const [q,r,t]=p,N=(r[2]-q[2])*(t[0]-q[0])-(r[0]-q[0])*(t[2]-q[2]);pon(m,N<0?[...p].reverse():p,c,n===2?undefined:plano.slice(0,p.length*2))}
  if(familia==='coliseo'){for(let k=0;k<4;k++){const g=t=>[A*(2*t-1),y1+2.2*sin(t*PI)],[p,h]=g(k/4),[q,H]=g((k+1)/4);f([Q(p,h,-B),Q(p,h,B),Q(q,H,B),Q(q,H,-B)],techo)}
   for(const t of [-1,1]){const q=[[-A,y1],[-A/2,y1+1.56],[0,y1+2.2],[A/2,y1+1.56],[A,y1]];for(let k=1;k<4;k++){const p=[q[0],q[k],q[k+1]].map(([p,h])=>Q(p,h,t*B));pon(n===2?LAD:m,t>0?p.reverse():p,muro,n===2?[0,0,2,1,4,0]:plano.slice(0,6))}}return}
  if(familia==='nave'){const e=.35,h=min(2.4,B*.42);f([Q(-A-e,y1-.05,-B-e),Q(-A-e,y1+h,0),Q(A+e,y1+h,0),Q(A+e,y1-.05,-B-e)],barro);f([Q(-A-e,y1-.05,B+e),Q(A+e,y1-.05,B+e),Q(A+e,y1+h,0),Q(-A-e,y1+h,0)],barro)
   for(const t of [-1,1]){const p=[Q(t*A,y1-.05,-B),Q(t*A,y1+h,0),Q(t*A,y1-.05,B)];pon(n===2?LAD:m,t<0?p.reverse():p,muro,n===2?[0,0,1,.7,2,0]:plano.slice(0,6))}return}
  // Aula: cruz clara y cuatro pirámides de teja.
  planta(ring,y1+.02,m,rgb('#dcc78c'))
  for(const p of [-1,1])for(const q of [-1,1]){const w=A*.44,d=B*.44,x=p*(A-w),z=q*(B-d),c=Q(x,y1+2.3,z),k=[Q(x-w,y1+.05,z-d),Q(x+w,y1+.05,z-d),Q(x+w,y1+.05,z+d),Q(x-w,y1+.05,z+d)];for(let i=0;i<4;i++)f([k[i],c,k[(i+1)%4]],barro)}
 }
 // Casa en fila: puerta y ventana abajo, dos ventanas por piso; una de cada cuatro ya la pintó o la subió su dueño.
 function casas(g,l,papel){
  const {cara,pieza}=g,{L,i}=l;if(papel===6){pieza('co_v2',L/2,PB+1.2,.03);return}
  const m=max(1,round(L/5.6)),e=L/m
  for(let j=0;j<m;j++){
   const c=(j+.5)*e,r=azar(s,i,j),mano=j%2?1:-1,o=.03
   if(r<.26)cara('panete' in pieles&&mats.concretoFoto?'concretoFoto':'solid',rgb(['#d9cfb4','#c9b48c','#b9c2b4','#d3d1c8'][floor(r*15.9)%4]),c-e/2+.12,c+e/2-.12,r<.13?.05:PB,y1-.05,.02)
   pieza(r<.5?'co_p1':'co_p4',c+mano*e*.27,.02,o+.01);pieza('co_v5',c-mano*e*.18,.85,o+.01)
   for(let k=1;k<k1;k++)for(const f of e>4?[-1,1]:[0])pieza(r<.35?'co_v5':'co_v0',c+f*e*.23,alturaPiso(k)+.9,o+.01,1.3,1.25)
  }
  puntas(g,l,m,false)
 }
}
// Salón comunal: octágono de ladrillo con techo de ocho aguas y linterna.
function salon(b,n,[x,z,R,ring],altura,T,mats){
 const [piso,suelo]=apoyo(ring,altura),h=herramientas(b,n,altura,T,mats,x,z,piso),{rgb,pon,teja,lado,planta}=h,muro=rgb('#b0593e'),techo=rgb('#6f7376')
 const a0=PI/8,V=(k,r,y)=>[x+cos(a0+k*PI/4)*r,y,z+sin(a0+k*PI/4)*r],H=2.9
 for(const l of lados(ring))if(l.L>.3){const m=hypot(l.x+l.u*l.L/2-x,l.z+l.v*l.L/2-z);if(m>R+.7)n===2?lado(l).cara(LAD,muro,0,l.L,suelo,2.5):n&&lado(l).lisa(l.L,suelo,2.5,1,false,muro)}
 if(n)planta(ring,2.5,'urbano',techo)
 for(let k=0;k<8;k++){
  const [x0,,z0]=V(k,R,0),[X,,Z]=V(k+1,R,0),L=hypot(X-x0,Z-z0),l=lado({x:x0,z:z0,u:(X-x0)/L,v:(Z-z0)/L})
  if(n<2)l.lisa(L,suelo,H,1,k%2,muro)
  else{l.cara(LAD,muro,0,L,suelo,H);if(k%2)l.pieza(k===5?'co_p3':'co_v8',L/2,k===5?.02:.95,.03)}
  const A=V(k,R+.55,H-.18),B=V(k+1,R+.55,H-.18),c=[x,H+2.3,z],g=[A,c,B]
  if(n===2){teja(g,techo,[0,0,L/2,R,L,0]);pon('solid',[[A[0],A[1]-.14,A[2]],A,B,[B[0],B[1]-.14,B[2]]],rgb('#55524d'),[0,0,0,1,1,1,1,0])}
  else pon('urbano',g,techo,[0,-2,0,-2,0,-2])
 }
}
// Galería de la Rotonda: pilares de ladrillo, viga de concreto y bóveda corrida de ladrillo frente a los locales.
function* arcada(b,n,altura,T,mats){
 const [cx,cz,r0,r1]=galeria,rgb=c=>new T.Color(c),lad=rgb('#b0593e'),bov=rgb('#a8694c'),con=rgb('#a9a59a'),som=rgb('#5b3527')
 const Q=(a,r,y)=>[cx+cos(a)*r,y,cz+sin(a)*r],pasos=n===2?4:2,arco=t=>[r0-.35+(r1-r0+.45)*(1-cos(t*PI))/2,2.95+1.15*sin(t*PI)]
 const f=(m,p,c,uv)=>b.face(m,p,c,uv??[0,0,0,1,1,1,1,0]),locales=['c4','c0','t0','c5','c1','t1']
 for(const [,,a,da,k,N] of vanosGaleria()){
  if(n){const w=.24/r0;for(const [A,B,ra,rb] of [[a+w,a-w,r0-.24,r0-.24],[a-w,a+w,r0+.24,r0+.24],[a-w,a-w,r0-.24,r0+.24],[a+w,a+w,r0+.24,r0-.24]])f(LAD,[Q(A,ra,-.2),Q(A,ra,2.6),Q(B,rb,2.6),Q(B,rb,-.2)],lad,[0,0,0,.93,.16,.93,.16,0])}
  if(!da)continue
  // La bóveda se interrumpe cada seis vanos, donde cambia de local.
  const hueco=k%6===5?.12:0,A=a,B=a+da*(1-hueco)
  f('solid',[Q(B,r0-.4,2.58),Q(B,r0-.4,2.95),Q(A,r0-.4,2.95),Q(A,r0-.4,2.58)],con)
  f('solid',[Q(A,r0+.28,2.58),Q(A,r0+.28,2.95),Q(B,r0+.28,2.95),Q(B,r0+.28,2.58)],con);f('solid',[Q(A,r0+.28,2.58),Q(B,r0+.28,2.58),Q(B,r0-.4,2.58),Q(A,r0-.4,2.58)],som)
  for(let i=0;i<pasos;i++){const [ra,ya]=arco(i/pasos),[rb,yb]=arco((i+1)/pasos),s=k*1.1;f(LAD,[Q(B,ra,ya),Q(B,rb,yb),Q(A,rb,yb),Q(A,ra,ya)],bov,[s,i*.35,s,(i+1)*.35,s+1.1,(i+1)*.35,s+1.1,i*.35])}
  if(n<2)continue
  f('solid',[Q(A,r0+.28,2.94),Q(B,r0+.28,2.94),Q(B,r1,2.94),Q(A,r1,2.94)].reverse(),som)
  // Tapas de la bóveda donde se corta.
  for(const [t,s] of [...(k%6===0?[[A,1]]:[]),...(hueco||k===N-1?[[B,0]]:[])])for(let i=0;i<pasos;i++){const [ra,ya]=arco(i/pasos),[rb,yb]=arco((i+1)/pasos),p=[Q(t,ra,2.95),Q(t,ra,ya),Q(t,rb,yb),Q(t,rb,2.95)];f(LAD,s?p:p.reverse(),lad)}
  // Local: antepecho, vitrina o cortina, y la pared encima.
  f(LAD,[Q(a+da,r1,-.2),Q(a+da,r1,3),Q(a,r1,3),Q(a,r1,-.2)],lad,[0,0,0,1,1.1,1,1.1,0])
  const nombre=locales[(k*5+N)%6],[p,g,e,h,,,fa='']=piezas[nombre];if(mats['carpinteria'+fa]){const w=1.35/r1,m=a+da/2;f('carpinteria'+fa,[Q(m+w,r1-.05,.12),Q(m+w,r1-.05,2.42),Q(m-w,r1-.05,2.42),Q(m-w,r1-.05,.12)],rgb('#ffffff'),[e,1-g,e,1-h,p,1-h,p,1-g])}
  if(k%8===7)yield
 }
 if(!n)return
 // Templete: ocho postes verdes y techo claro de ocho aguas.
 const [,x,z]=templete,ver=rgb('#3d6a45'),V=(k,r,y)=>[x+cos((k+.5)*PI/4)*r,y,z+sin((k+.5)*PI/4)*r]
 for(let k=0;k<8;k++){
  if(n===2)b.rod('steel',ver,V(k,5.4,.1),V(k,5.4,3.15),.08,.08,5)
  const A=V(k,6.9,3.05),B=V(k+1,6.9,3.05),c=[x,5.1,z];b.face('solid',[A,c,B],rgb('#dfe0da'),[0,0,.5,1,1,0]);b.face('solid',[B,c,A].map(p=>[p[0],p[1]-.03,p[2]]),rgb('#9aa79b'),[0,0,.5,1,1,0])
  f('solid',[[A[0],2.85,A[2]],A,B,[B[0],2.85,B[2]]],ver)
 }
}
// Plazoleta redonda del círculo del noroccidente: materas de ladrillo con árbol podado, pérgola sobre pilares y farol al centro.
const matera=k=>[D.plazoleta[0]+cos(k*PI/4+PI/8)*8.2,D.plazoleta[1]+sin(k*PI/4+PI/8)*8.2]
function* pergola(){const [x,z,R]=D.plazoleta,r=max(10.6,R-1.5);for(let k=0;k<32;k++){const a=k*PI/16;yield [a,k%8,x+cos(a)*r,z+sin(a)*r,x,z,r]}}
const enPlazoleta=id=>D.plazoleta&&id===floor((D.plazoleta[0]+128)/256)+'_'+floor((D.plazoleta[1]+243)/256)
function plazoletaRedonda(b,n,altura,T,mats){
 if(n<2)return
 const rgb=c=>new T.Color(c),lad=rgb('#b0644a'),mad=rgb('#6d665c'),con=rgb('#8f8c84'),anillo=(m,c,x,z,r,y0,y1,N)=>{for(let k=0;k<N;k++){const a=k*2*PI/N,e=(k+1)*2*PI/N,q=(t,y)=>[x+cos(t)*r,y,z+sin(t)*r],w=2*PI*r/N/3;b.face(m,[q(a,y0),q(a,y1),q(e,y1),q(e,y0)],c,[k*w,y0/3,k*w,y1/3,(k+1)*w,y1/3,(k+1)*w,y0/3])}}
 const disco=(m,c,x,z,r,y,N)=>{for(let k=0;k<N;k++){const a=k*2*PI/N,e=(k+1)*2*PI/N;b.face(m,[[x+cos(a)*r,y,z+sin(a)*r],[x,y,z],[x+cos(e)*r,y,z+sin(e)*r]],c,[0,0,.5,1,1,0])}}
 for(let k=0;k<8;k++){const [x,z]=matera(k);anillo(LAD,lad,x,z,1.35,-.2,.5,12);disco('grass',rgb('#6a8a55'),x,z,1.35,.5,12)}
 for(const [a,k,x,z,cx,cz,r] of pergola()){
  // Los pasos de las cuatro alamedas quedan libres.
  if(k===2||k===4||k===6)b.box(LAD,lad,x,1.3,z,.45,2.6,.45,a)
  if(k>=2&&k<6){const e=a+PI/16;for(const d of [-.35,.35]){const p=(t,y)=>[cx+cos(t)*(r+d),y,cz+sin(t)*(r+d)];b.face('solid',[p(e,2.6),p(e,2.85),p(a,2.85),p(a,2.6)],mad,[0,0,0,1,1,1,1,0]);b.face('solid',[p(a,2.6),p(a,2.85),p(e,2.85),p(e,2.6)],mad,[0,0,0,1,1,1,1,0])}
   for(let j=0;j<3;j++){const t=a+j*PI/48;b.box('solid',mad,cx+cos(t)*r,2.92,cz+sin(t)*r,1.7,.12,.12,t)}}
 }
 const [x,z]=D.plazoleta;b.rod('solid',rgb('#30363a'),[x,0,z],[x,5.2,z],.08,.06,6);b.rod('solid',rgb('#30363a'),[x,5.2,z],[x,5.6,z],.3,.12,7);b.box('solid',con,x,.15,z,.6,.3,.6)
 // Cinta de concreto en el piso.
 for(let k=0;k<32;k++){const a=k*PI/16,e=a+PI/16,q=(t,r)=>[x+cos(t)*r,.18,z+sin(t)*r];b.face('paint',[q(a,5.6),q(a,5.25),q(e,5.25),q(e,5.6)],con)}
}
// Parroquia Nuestra Señora de la Reconciliación: tambor de ladrillo con banda de concreto y claraboya corrida, disco de cubierta
// con alero de madera, y la torre redonda con su jaula y su cruz.
function iglesia(b,n,altura,T,mats){
 const cx=-8390.4,cz=-1208.7,R=13.5,tx=-8404.2,tz=-1203.4,rt=2.35,rgb=c=>new T.Color(c),lad=rgb('#a95640'),con=rgb('#bdbab0'),mad=rgb('#7d6048'),piz=rgb('#59636b'),esc=rgb('#33383b')
 const base=altura(cx,cz)+.16,p=(x,y,z)=>[x,y+base-altura(x,z),z],N=n===2?28:n?14:10,A=(k,r,y,x=cx,z=cz,M=N)=>p(x+cos(k*2*PI/M)*r,y,z+sin(k*2*PI/M)*r),mL=n?LAD:'urbano'
 const anillo=(m,c,r,y0,y1,x=cx,z=cz,M=N,r1=r)=>{for(let k=0;k<M;k++)b.face(m,[A(k,r,y0,x,z,M),A(k,r1,y1,x,z,M),A(k+1,r1,y1,x,z,M),A(k+1,r,y0,x,z,M)],c,m==='urbano'?[0,-2,0,-2,0,-2,0,-2]:m==='glass'?[k,-1024,k,-1023,k+1,-1023,k+1,-1024]:[k*2*PI*r/M/3,y0/3,k*2*PI*r/M/3,y1/3,(k+1)*2*PI*r/M/3,y1/3,(k+1)*2*PI*r/M/3,y0/3])}
 const cono=(m,c,r,y,h,x=cx,z=cz,M=N)=>{for(let k=0;k<M;k++){b.face(m,[A(k,r,y,x,z,M),p(x,y+h,z),A(k+1,r,y,x,z,M)],c,m==='urbano'?[0,-2,0,-2,0,-2]:[0,0,.5,1,1,0])}}
 anillo(mL,lad,R,-.6,6.6);if(n){anillo('solid',con,R+.03,6.6,7.15);anillo('glass',rgb('#3f5160'),R-.35,7.15,8.1)}
 // El disco: alero inclinado por debajo, canto de concreto y cono bajo de lámina.
 if(n)anillo('solid',mad,R-.4,8.05,8.55,cx,cz,N,R+1.9);anillo(n?'solid':'urbano',con,R+1.9,n?8.55:6.6,9);cono(n?'solid':'urbano',piz,R+1.9,9,1.5)
 if(n===2)for(let k=0;k<N;k+=2){const a=k*2*PI/N;b.rod('steel',esc,A(k,R-.2,7.1),A(k,R-.2,8.15),.05,.05,4)}
 // Torre: fuste, jaula de barrotes y cúpula con la cruz.
 const M=n===2?16:8;anillo(mL,lad,rt,-.6,14.2,tx,tz,M);cono(n?'solid':'urbano',con,rt,14.2,.05,tx,tz,M)
 if(n){
  const B=n===2?12:4;for(let k=0;k<B;k++)b.rod('steel',esc,A(k,1.5,14.2,tx,tz,B),A(k,1.5,17.2,tx,tz,B),.05,.05,4)
  if(n===2)for(const y of [15.2,16.2,17.2])for(let k=0;k<B;k++)b.rod('steel',esc,A(k,1.5,y,tx,tz,B),A(k+1,1.5,y,tx,tz,B),.04,.04,4)
  cono('solid',esc,1.6,17.2,1.3,tx,tz,M);b.rod('steel',esc,p(tx,18.4,tz),p(tx,20.4,tz),.05,.05,5);const g=.5;b.rod('steel',esc,p(tx-g*.2,19.7,tz-g),p(tx+g*.2,19.7,tz+g),.05,.05,5)
 }
 if(n<2)return
 // Puerta de la torre: marco de concreto hacia la Carrera 112F y hojas de madera.
 const l=(()=>{const u=.27,v=.963;return {x:tx-rt*v-u*1.5-.06*v,z:tz+rt*u-v*1.5+.06*u,u,v}})(),Q=(s,y,o)=>p(l.x+l.u*s-l.v*o,y,l.z+l.v*s+l.u*o)
 const plano=(c,a,e,y0,y1,o)=>b.face('solid',[Q(a,y0,o),Q(a,y1,o),Q(e,y1,o),Q(e,y0,o)].reverse(),c,[0,0,0,1,1,1,1,0])
 plano(con,0,.3,0,3.5,.5);plano(con,2.7,3,0,3.5,.5);plano(con,0,3,3.2,3.5,.5);plano(rgb('#5b3b2a'),.3,2.7,0,3.2,.35)
 for(const [s,d] of [[0,1],[3,0]]){const q=[Q(s,0,.5),Q(s,3.5,.5),Q(s,3.5,-.9),Q(s,0,-.9)];b.face('solid',d?q:q.reverse(),con,[0,0,0,1,1,1,1,0])}
 b.face('solid',[Q(0,3.5,.5),Q(0,3.5,-.9),Q(3,3.5,-.9),Q(3,3.5,.5)].reverse(),con,[0,0,0,1,1,1,1,0])
}
// Casa cural, al sur del tambor: un cuerpo bajo de ladrillo.
const CURAL=[-8375.6,-1198,-8375.6,-1186.4,-8394,-1185.2,-8393.2,-1191.4,-8389.9,-1191.3,-8390.1,-1196.5]
// Entrada del Colegio Ciudadela Colsubsidio por la Calle 83: pórtico curvo de dos pisos, columnas y la franja azul con el logo.
function entradaColegio(b,n,altura,T,mats){
 if(!n)return
 const u=.861,v=.509,E=[-8232.4,-1174.4],rgb=c=>new T.Color(c),R=11.6,o0=-R+3,az=rgb('#1557c0'),lad=rgb('#b0593e'),con=rgb('#c9c6bc'),bl=rgb('#f4f5f3'),piso=altura(...E)+.16
 // s a lo largo de la fachada (hacia la derecha mirando desde la calle es −s), o hacia la calle.
 const P=(s,y,o)=>{const x=E[0]+u*s-v*o,z=E[1]+v*s+u*o;return [x,y+piso-altura(x,z),z]},arco=t=>[R*sin(t),o0+R*cos(t)],t1=.62,N=n===2?14:6
 const cinta=(m,c,y0,y1,d=0,a=-t1,e=t1,M=N)=>{for(let k=0;k<M;k++){const f=q=>[ (R+d)*sin(q),o0+(R+d)*cos(q)],A=f(a+(e-a)*k/M),B=f(a+(e-a)*(k+1)/M);b.face(m,[P(B[0],y0,B[1]),P(B[0],y1,B[1]),P(A[0],y1,A[1]),P(A[0],y0,A[1])],c,m===LAD?[-(k+1)/3,y0/3,-(k+1)/3,y1/3,-k/3,y1/3,-k/3,y0/3]:[0,0,0,1,1,1,1,0])}}
 const losa=(y,c,abajo)=>{for(let k=0;k<N;k++){const A=arco(-t1+2*t1*k/N),B=arco(-t1+2*t1*(k+1)/N),q=[P(A[0],y,A[1]),P(B[0],y,B[1]),P(B[0],y,-.6),P(A[0],y,-.6)];b.face('solid',abajo?q:q.reverse(),c,[0,0,1,0,1,1,0,1])}}
 cinta('solid',az,2.95,4.05,.06);cinta(LAD,lad,4.05,4.35,.04);losa(4.35,con);losa(2.95,con,true)
 cinta('solid',con,6.45,6.85);cinta(LAD,lad,6.85,7.35,.03);losa(7.35,rgb('#c27a55'));losa(6.45,con,true)
 if(n<2)return
 for(const s of [-3.4,3.4])for(const o of [1.9,-.2])b.rod('solid',con,P(s,-.1,o),P(s,6.45,o),.24,.24,9)
 // Puertas de vidrio al fondo y piso del vestíbulo.
 b.face('glass',[P(2.2,.1,-.55),P(2.2,2.5,-.55),P(-2.2,2.5,-.55),P(-2.2,.1,-.55)],rgb('#50636b'),[2,-1024,2,-1023,0,-1023,0,-1024])
 // Logo en trazos: ángulo amarillo, «Colsubsidio» y «Colegio Ciudadela». x crece hacia la derecha de quien lee.
 const poner=(x,y,h)=>{const t=x/R;return P((R+h)*sin(t),y,o0+(R+h)*cos(t))}
 const trazo=(pts,x0,y0,k,w,c)=>{for(let i=1;i<pts.length;i++){
  const [a,e]=pts[i-1],[g,f]=pts[i],n0=i>1?bis(pts[i-2],pts[i-1],pts[i]):nor(pts[i-1],pts[i]),n1=i<pts.length-1?bis(pts[i-1],pts[i],pts[i+1]):nor(pts[i-1],pts[i]),q=(x,y)=>poner(x0+x*k,y0+y*k,.1),h=w/2
  b.face('solid',[q(a+n0[0]*h,e+n0[1]*h),q(g+n1[0]*h,f+n1[1]*h),q(g-n1[0]*h,f-n1[1]*h),q(a-n0[0]*h,e-n0[1]*h)],c,[0,0,1,0,1,1,0,1])}}
 for(const [m,x0,y0,k,w] of [[palabra('Colsubsidio'),-2.45,3.24,.62,.145],[palabra('Colegio Ciudadela'),1.75,3.32,.34,.07]])for(const l of m)trazo(l,x0,y0,k,w,bl)
 const am=rgb('#f0b429'),F=(...p)=>b.face('solid',p.reverse().map(([x,y])=>poner(x,y,.1)),am,[0,0,1,0,1,1,0,1]);F([-3.35,3.5],[-2.9,3.05],[-2.62,3.05],[-3.02,3.5]);F([-3.35,3.5],[-3.02,3.5],[-2.62,3.95],[-2.9,3.95])
}
const nor=(a,b)=>{const l=hypot(b[0]-a[0],b[1]-a[1])||1;return [-(b[1]-a[1])/l,(b[0]-a[0])/l]}
const bis=(a,b,c)=>{const p=nor(a,b),q=nor(b,c),x=p[0]+q[0],y=p[1]+q[1],l=hypot(x,y)||1,f=min(1.4,1/max(.5,(x*p[0]+y*p[1])/l));return [x/l*f,y/l*f]}
// Letra redonda en trazo grueso, la de la marca: altura de la minúscula .62, ascendente 1.
const curva=(x,y,r,s,a,b,n)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*PI/180;return [x+r*cos(t),y+s*sin(t)]})
const O=x=>curva(x+.27,.31,.23,.25,0,360,14),letras={
 C:[.78,x=>[curva(x+.42,.5,.36,.42,48,312,14)]],o:[.62,x=>[O(x)]],l:[.24,x=>[[[x+.1,.06],[x+.1,1]]]],i:[.24,x=>[[[x+.1,.06],[x+.1,.6]],[[x+.1,.76],[x+.1,.95]]]],
 s:[.5,x=>[[...curva(x+.23,.43,.15,.14,20,270,7),...curva(x+.23,.17,.16,.13,90,-160,7)]]],
 u:[.6,x=>[[[x+.08,.6],...curva(x+.27,.24,.19,.19,180,360,8),[x+.46,.6]],[[x+.46,.6],[x+.46,.06]]]],
 b:[.64,x=>[O(x+.04),[[x+.08,.06],[x+.08,1]]]],d:[.64,x=>[O(x),[[x+.5,.06],[x+.5,1]]]],a:[.62,x=>[O(x),[[x+.5,.06],[x+.5,.6]]]],
 e:[.62,x=>[[[x+.05,.3],...curva(x+.27,.31,.23,.25,0,320,12)]]],g:[.62,x=>[O(x),[[x+.5,.6],...curva(x+.27,-.04,.23,.18,0,-150,7)]]],' ':[.3,()=>[]]}
function palabra(t){let x=0;const o=[];for(const q of t){const [w,f]=letras[q];o.push(...f(x));x+=w}return o}
// Reja verde sobre murete de ladrillo, con pilaretes de concreto y tramos de seto detrás.
function* cerramiento(b,n,id,T,mats){
 if(n<2)return
 const rgb=c=>new T.Color(c),lad=rgb('#b0644a'),con=rgb('#bdb9ae'),alto=rgb('#a5563d'),bl=rgb('#ffffff'),seto=mats['pielPopular'+FAM]?'pielPopular'+FAM:null,[ks,Es]=pieles.co_seto,lam=mats['carpinteria'+FAM]?'carpinteria'+FAM:null
 let cuenta=0
 for(const [x,z,X,Z,ciego] of rejas[id]??[]){
  const L=hypot(X-x,Z-z),u=(X-x)/L,v=(Z-z)/L,N=max(1,round(L/3)),Q=(s,y,o)=>[x+u*s+v*o,y,z+v*s-u*o],verde=azar(round(x),round(z))<.42
  const [p,g,e,h]=ciego===2?piezas.bco_r1:piezas.bco_r0
  if(ciego===1){// Muro de ladrillo del colegio, con machones.
   const M=max(1,round(L/5));for(let k=0;k<M;k++){const a=L*k/M,c=L*(k+1)/M,q=[-a/3,0,-a/3,.85,-c/3,.85,-c/3,0];b.face(LAD,[Q(a,-.25,.12),Q(a,2.3,.12),Q(c,2.3,.12),Q(c,-.25,.12)],lad,q);b.face(LAD,[Q(c,-.25,-.12),Q(c,2.3,-.12),Q(a,2.3,-.12),Q(a,-.25,-.12)],lad,q);b.face(LAD,[Q(a,2.3,.12),Q(a,2.3,-.12),Q(c,2.3,-.12),Q(c,2.3,.12)],alto,q)
    b.face(LAD,[Q(a,-.2,.24),Q(a,2.42,.24),Q(a+.5,2.42,.24),Q(a+.5,-.2,.24)],alto,[0,0,0,.9,.17,.9,.17,0]);b.face(LAD,[Q(a+.5,-.2,.24),Q(a+.5,2.42,.24),Q(a+.5,2.42,0),Q(a+.5,-.2,0)],alto,[0,0,0,.9,.1,.9,.1,0]);b.face(LAD,[Q(a,-.2,0),Q(a,2.42,0),Q(a,2.42,.24),Q(a,-.2,.24)],alto,[0,0,0,.9,.1,.9,.1,0])}
   continue
  }
  for(let k=0;k<N;k++){
   const a=L*k/N,c=L*(k+1)/N,q=[[-a/3,0],[-a/3,.3],[-c/3,.3],[-c/3,0]].flat()
   b.face(LAD,[Q(a,-.25,.1),Q(a,.62,.1),Q(c,.62,.1),Q(c,-.25,.1)],lad,q);b.face(LAD,[Q(c,-.25,-.1),Q(c,.62,-.1),Q(a,.62,-.1),Q(a,-.25,-.1)],lad,q)
   b.face(LAD,[Q(a,.62,.1),Q(a,.62,-.1),Q(c,.62,-.1),Q(c,.62,.1)],alto,q)
   if(lam)b.face(lam,[Q(a,.6,0),Q(a,2.3,0),Q(c,2.3,0),Q(c,.6,0)],bl,[e,1-g,e,1-h,p,1-h,p,1-g])
   for(const [s0,s1,o] of [[a-.1,a+.1,.13],[a+.1,a-.1,-.13]])b.face('solid',[Q(s0,-.2,o),Q(s0,.72,o),Q(s1,.72,o),Q(s1,-.2,o)],con,[0,0,0,1,1,1,1,0])
   if(verde&&seto){
    const y=1.15+.25*azar(k,round(x)),U=t=>ks*128+64+t/Es
    b.face(seto,[Q(a,.55,-.2),Q(a,y,-.2),Q(c,y,-.2),Q(c,.55,-.2)],bl,[U(a),0,U(a),.5,U(c),.5,U(c),0]);b.face(seto,[Q(a,y,-.2),Q(a,y,-.95),Q(c,y,-.95),Q(c,y,-.2)],bl,[U(a),0,U(a),.5,U(c),.5,U(c),0]);b.face(seto,[Q(c,0,-.95),Q(c,y,-.95),Q(a,y,-.95),Q(a,0,-.95)],bl,[U(a),0,U(a),.7,U(c),.7,U(c),0])
   }
  }
  if(++cuenta%12===0)yield
 }
 // Caseta curva de la portería: muro pintado, ventanilla y alero.
 for(const [x,z,a,c] of porterias[id]??[]){
  const N=8,col=rgb(c),som=rgb('#2c3033'),P=(k,r,y)=>[x+sin(a+(k-N/2)*2*PI/N)*r,y,z+cos(a+(k-N/2)*2*PI/N)*r]
  for(let k=0;k<N;k++){
   const ve=k>=2&&k<6,q=(r,l,t,m,c)=>b.face(m,[P(k,r,l),P(k,r,t),P(k+1,r,t),P(k+1,r,l)],c,[0,0,0,1,1,1,1,0])
   if(ve){q(.95,-.2,1.05,'solid',col);q(.93,1.05,2,'glass',rgb('#5a6e75'));q(.95,2,2.65,'solid',col)}else q(.95,-.2,2.65,'solid',col)
   b.face('solid',[P(k,1.2,2.65),[x,2.85,z],P(k+1,1.2,2.65)].reverse(),som,[0,0,.5,1,1,0]);b.face('solid',[P(k,1.2,2.65),[x,2.85,z],P(k+1,1.2,2.65)],som,[0,0,.5,1,1,0])
  }
 }
 // Bolardos amarillos en las bocas de las alamedas.
 for(const [x,z] of bolardos[id]??[])b.rod('solid',rgb('#c9a23a'),[x,0,z],[x,.85,z],.12,.12,7)
}
// Faroles de las alamedas: poste oscuro y cabeza en campana.
function luces(b,id,T){
 const c=new T.Color('#30363a')
 for(const [x,z] of faroles[id]??[]){b.rod('solid',c,[x,0,z],[x,4.1,z],.07,.05,5);b.rod('solid',c,[x,4.1,z],[x,4.45,z],.26,.1,6);b.rod('solid',new T.Color('#e8e4d2'),[x,4,z],[x,4.12,z],.12,.2,6)}
}
// Rayas de los cajones.
function rayas(b,id,T){
 const c=new T.Color('#c9b978')
 for(const [x,z,a] of cupos[id]??[]){const u=cos(a),v=sin(a),X=sin(a),Z=-cos(a);for(const s of [-1.25]){const p=(d,w)=>[x+u*(s+w)+X*d,.185,z+v*(s+w)+Z*d];b.face('paint',[p(2.2,-.05),p(-2.2,-.05),p(-2.2,.05),p(2.2,.05)],c)}}
}
export function* dibujar(b,t,n,d,altura,T,mats){
 const id=t.id
 for(const [k,f] of Object.entries(edificios[id]??{})){edificio(b,n,k,f,altura,T,mats);yield}
 for(const f of Object.values(salones[id]??{}))salon(b,n,f,altura,T,mats)
 yield
 if(n)for(const r of patios[id]??[]){
  const [piso]=apoyo(r,altura),h=herramientas(b,n,altura,T,mats,0,0,piso);h.planta(r,2.75,'solid',h.rgb('#c9cdc9'))
  if(n===2)for(const l of lados(r))if(l.L>.6)h.lado(l).cara(LAD,h.rgb('#b0593e'),0,l.L,-.5,2.75)
 }
 if(enGaleria(id))yield* arcada(b,n,altura,T,mats)
 if(enPlazoleta(id))plazoletaRedonda(b,n,altura,T,mats)
 if(id==='-33_-4'){
  iglesia(b,n,altura,T,mats);const [piso,suelo]=apoyo(CURAL,altura),h=herramientas(b,n,altura,T,mats,0,0,piso),c=h.rgb('#a95640')
  for(const l of lados(CURAL)){const g=h.lado(l);if(n===2){g.cara(LAD,c,0,l.L,suelo,4);if(l.L>8)for(let k=1;k<4;k++)g.pieza('co_v7',k*l.L/4,1.6,.03,1.6,1)}else g.lisa(l.L,suelo,4,1,false,c)}
  h.planta(CURAL,4,n===2?'teja':'urbano',h.rgb('#a9b0b3'))
 }
 if(id==='-32_-4')entradaColegio(b,n,altura,T,mats)
 yield* cerramiento(b,n,id,T,mats)
 if(n===2){rayas(b,id,T);luces(b,id,T)}
}
