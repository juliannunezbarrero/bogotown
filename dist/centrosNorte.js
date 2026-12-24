// Centros comerciales del norte y el occidente: Portal 80, Unicentro de Occidente, Diverplaza, Nuestro Bogotá
// y Cedritos 151. Plantas: Construcción (Catastro). Fachadas y alturas: fotos de calle de 2025, medidas por rayos
// contra la huella.
import {piezasLogo} from './centrosNorteLogos.js'
import {estilos,moduloU} from './muroCortina.js'
const {hypot,min,max,ceil,floor,round,abs,sin,cos,PI,atan2}=Math
export const centros={
 portal80:{celda:'-30_-1',ids:[2205578763],nivel:[[-7600,-257],[-7540,-240],[-7480,-248],[-7450,-262]]},
 occidente:{celda:'-33_-5',ids:[2204493313,2204493314,2204493315],nivel:[[-8430,-1488],[-8436,-1306]]},
 diver:{celda:'-29_4',ids:[2206017038,2206017039],nivel:[[-7417,790],[-7340,802],[-7296,860],[-7460,886],[-7340,925]]},
 nuestro:{celda:'-26_11',ids:[2207323649],nivel:[[-6533,2505],[-6580,2475],[-6652,2620],[-6620,2744],[-6580,2745],[-6532,2650]]},
 cedritos:{celda:'-7_-23',ids:[2215912976],nivel:[[-1725,-5944],[-1714,-5876],[-1652,-5966],[-1785,-5850],[-1770,-5925]]}
}
const propios=new Map(Object.values(centros).flatMap(c=>c.ids.map(i=>[i,c.celda])))
export const sustituye=(id,sector)=>propios.get(id)===sector
export const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)

const LAD='ladrilloFoto',vidrio='#5d737d',negro='#202427',ladrillo='#c98a6c',adoquin='#c08a72'
const area=q=>q.reduce((s,[x,z],i)=>{const [a,b]=q[(i+1)%q.length];return s+x*b-a*z},0)
// Vista desde afuera, cada cara se recorre de izquierda a derecha: anillo de área negativa.
const orienta=q=>area(q)>0?[...q].reverse():q
const mezcla=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
const dentro=(q,x,z)=>{let si=false;for(let i=0,j=q.length-1;i<q.length;j=i++){const [a,b]=q[i],[c,d]=q[j];if(b>z!==d>z&&x<(c-a)*(z-b)/(d-b)+a)si=!si}return si}
const azar=i=>{const v=sin(i*127.1+3.7)*43758.5453;return v-floor(v)}

// Herramientas de fachada. Debajo de `cede` metros la pieza sigue el terreno; de ahí hacia arriba queda a nivel.
function util(b,h,T,n,base,cede=4.5){
 const pos=(x,z,y)=>[x,y<=0?y:y+(base-h(x,z))*min(1,y/cede),z]
 let sala=11
 function plano(q,y,c,m='solid',abajo=false){
  for(const ids of T.ShapeUtils.triangulateShape(q.map(([x,z])=>new T.Vector2(x,z)),[])){
   let t=ids.map(i=>q[i]);if(area(t)>0!==abajo)t=t.reverse()
   b.face(m,t.map(([x,z])=>pos(x,z,y)),c,t.flatMap(([x,z])=>[x*.25,z*.25]))
  }
 }
 // Muro quebrado: s se mide a lo largo de la línea y d sale hacia afuera.
 function muro(...pts){
  const S=[0];for(let i=1;i<pts.length;i++)S.push(S[i-1]+hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]))
  const L=S[S.length-1]
  const Q=(s,y,d=0,tramo)=>{
   let i=tramo??1;if(tramo===undefined)while(i<pts.length-1&&s>S[i])i++
   const l=S[i]-S[i-1],[x,z]=pts[i-1],u=(pts[i][0]-x)/l,v=(pts[i][1]-z)/l,t=s-S[i-1]
   return pos(x+u*t-v*d,z+v*t+u*d,y)
  }
  const f={L,Q},uvDe=(m,s,y)=>m===LAD?[s/3,y/3]:[s*.25,y*.25]
  // Paño recto. Se parte en las esquinas y, cerca del suelo, también cada 8 m para seguir el terreno.
  f.pa=(m,c,s,y,w,a,d=0,uv)=>{
   const fin=min(L,s+w);s=max(0,s);w=fin-s;if(w<.02||a<.02)return
   const cortes=[s];for(const q of S)if(q>s+.05&&q<fin-.05)cortes.push(q)
   cortes.push(fin)
   const niveles=y<cede-.2&&y+a>cede+.2&&!uv?[y,cede,y+a]:[y,y+a]
   for(let i=1;i<cortes.length;i++){
    const p=cortes[i-1],q=cortes[i],medio=(p+q)/2;let tr=1;while(tr<pts.length-1&&medio>S[tr])tr++
    for(let j=1;j<niveles.length;j++){
     const y0=niveles[j-1],y1=niveles[j],N=y0<cede-.01&&n?ceil((q-p)/(n===2?8:20)):1
     for(let k=0;k<N;k++){
      const s0=p+(q-p)*k/N,s1=p+(q-p)*(k+1)/N,U=(e,g)=>uv?uv((e-s)/w,(g-y)/a):uvDe(m,e,g)
      b.face(m,[Q(s0,y0,d,tr),Q(s1,y0,d,tr),Q(s1,y1,d,tr),Q(s0,y1,d,tr)],c,[...U(s0,y0),...U(s1,y0),...U(s1,y1),...U(s0,y1)])
     }
    }
   }
  }
  // Repisa, marco o visera entre las distancias d0 y d: frente, tapa, fondo y costados.
  f.sal=(m,c,s,y,w,a,d,d0=0)=>{
   f.pa(m,c,s,y,w,a,d)
   if(!n)return
   w=min(w,L-s);const N=max(1,ceil(w/12))
   for(let i=0;i<N;i++){const p=s+w*i/N,q=s+w*(i+1)/N
    b.face(m,[Q(p,y+a,d),Q(q,y+a,d),Q(q,y+a,d0),Q(p,y+a,d0)],c);b.face(m,[Q(p,y,d0),Q(q,y,d0),Q(q,y,d),Q(p,y,d)],c)}
   b.face(m,[Q(s,y,d0),Q(s,y,d),Q(s,y+a,d),Q(s,y+a,d0)],c);b.face(m,[Q(s+w,y,d),Q(s+w,y,d0),Q(s+w,y+a,d0),Q(s+w,y+a,d)],c)
  }
  // Vitrina con sala interior del material de vidrio.
  f.vit=(s,y,w,a,d=.08,modulo=3)=>{
   const k=max(1,round(w/modulo)),i=(sala++%97)*3
   f.pa('glass',vidrio,s,y,w,a,d,(p,q)=>[i+k*p,q<.5?-1024:-1023])
   if(n===2)for(let j=0;j<=k;j++)f.pa('solid',negro,s+(w-.1)*j/k,y,.1,a,d+.04)
  }
  // Muro cortina del material de vidrio: una cara, sin perfiles en geometría.
  f.cor=(s,y,w,a,d=.08,{paso=1.5,entre=a,c='#7d8c92',estilo=estilos.liso}={})=>f.pa('glass',c,s,y,w,a,d,(p,q)=>[moduloU(estilo,p*w/paso),q*a/entre+1])
  // Panel sesgado: polígono en (s,y).
  f.pol=(m,c,q,d)=>{
   for(const ids of T.ShapeUtils.triangulateShape(q.map(([s,y])=>new T.Vector2(s,y)),[])){
    let t=ids.map(i=>q[i]);if(area(t)<0)t=t.reverse()
    b.face(m,t.map(([s,y])=>Q(s,y,d)),c,t.flatMap(([s,y])=>uvDe(m,s,y)))
   }
  }
  // Logo en vector centrado en s, con su base en y.
  f.logo=(nombre,s,y,ancho,d=.2,...o)=>{
   if(!n)return
   for(const p of piezasLogo(nombre,ancho,n,...o).piezas)
    b.face('solid',p.q.map(([u,w])=>Q(s-ancho/2+u,y+w,d+p.z*.03)),p.c,p.q.length===4?undefined:[0,0,1,0,1,1])
   b.logos?.push([nombre,...[.1,.5,.9].map(t=>[Q(s+(t-.5)*ancho,y+.4,d+.1),Q(s+(t-.5)*ancho,y+.4,d-.9)])])
  }
  return f
 }
 const lados=q=>{const r=orienta(q);return r.map((a,i)=>muro(a,r[(i+1)%r.length]))}
 function prisma(q,y0,y1,c,m='solid',techo=c,mt='cement'){
  for(const f of lados(q))f.pa(m,c,0,y0,f.L,y1-y0)
  if(techo)plano(q,y1,techo,mt)
 }
 // Piso que sigue el terreno, en losas de hasta 6 m sobre un cuadrilátero.
 function piso(q,c,m='pavers',y=.205,lado=6){
  const [A,B,C,D]=orienta(q),l=(p,q)=>hypot(p[0]-q[0],p[1]-q[1]),N=max(1,ceil(max(l(A,B),l(D,C))/lado)),M=max(1,ceil(max(l(A,D),l(B,C))/lado))
  const P=(i,j)=>mezcla(mezcla(A,B,i/N),mezcla(D,C,i/N),j/M)
  for(let i=0;i<N;i++)for(let j=0;j<M;j++){
   const t=[P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1)]
   b.face(m,t.map(([x,z])=>[x,y,z]),c,t.flatMap(([x,z])=>[x*.25,z*.25]))
  }
 }
 const barra=(m,c,p,q,r,N=5,r2=r)=>b.rod(m,c,pos(...p),pos(...q),r,r2,N)
 // Bloque girado con el centro de su base en (x,z,y).
 const caja=(m,c,x,z,y,w,a,d,g=0)=>b.box(m,c,x,pos(x,z,y)[1]+a/2,z,w,a,d,g)
 // Bóveda de vidrio y lámina entre dos puntos del eje.
 function boveda(p,q,ancho,y,flecha,c='#a9b8bd'){
  const L=hypot(q[0]-p[0],q[1]-p[1]),u=(q[0]-p[0])/L,v=(q[1]-p[1])/L,K=n===2?8:4,N=max(1,round(L/(n===2?7:21)))
  const P=(s,t)=>{const w=-ancho/2*cos(PI*t/K);return pos(p[0]+u*s-v*w,p[1]+v*s+u*w,y+flecha*sin(PI*t/K))}
  for(let i=0;i<N;i++)for(let t=0;t<K;t++)b.face(i%3===2?'solid':'glass',[P(L*i/N,t+1),P(L*(i+1)/N,t+1),P(L*(i+1)/N,t),P(L*i/N,t)],i%3===2?'#dfe3e2':c)
  for(const s of [0,L])for(let t=1;t<K;t++){const r=[P(s,0),P(s,t),P(s,t+1)];if(t<K-1||K===2)b.face('solid',s?r:r.reverse(),'#c9cfce',[0,0,1,0,1,1])}
 }
 return {b,n,h,T,base,pos,plano,muro,prisma,piso,barra,caja,boveda,lados,aNivel:()=>util(b,h,T,n,base,.01)}
}

// ---------- Portal 80 (Avenida Calle 80 # 100-52) ----------
const frente80=[[-7682.7,-282.4],[-7562,-245.1],[-7547.8,-242.8],[-7531.6,-242],[-7518.2,-242.4],[-7498.7,-244.7],[-7478.4,-249.2],[-7460.5,-255.6],[-7445.3,-263]]
const corte80=[-7622.5,-263.8]
const olimpica80=[frente80[0],corte80,[-7613.5,-306.1],[-7670.1,-323.8]]
const cuerpo80=[corte80,...frente80.slice(1),[-7516.8,-386.5],[-7579.5,-351.6],[-7585.8,-353.5],[-7599.7,-306.6],[-7613.5,-306.1]]
function* portal80(k){
 const {n}=k,H=21.4,osc='#34383c',gris='#aeb4b7',claro='#d9dcdb'
 k.prisma(olimpica80,-1,11.4,gris,'solid','#e4e6e5');k.prisma(cuerpo80,-1,H,'#5b6166','solid','#c9cbca')
 yield
 const f=k.muro(...frente80),W=63.2
 // Super Almacén Olímpica: lámina acanalada azul y roja con la franja del nombre.
 f.pa('solid','#2b4f95',0,3.3,24,6.4,.06);f.pa('solid','#b8452f',24,3.3,W-24,6.4,.06)
 f.pa('solid','#f0f1ef',0,5.3,W,.28,.1);f.pol('solid','#f0f1ef',[[20,5.4],[23.4,5.4],[31,9.7],[27,9.7]],.11);f.pol('solid','#b8452f',[[23.4,5.4],[25,5.4],[32.6,9.7],[31,9.7]],.12)
 f.pol('solid','#2b4f95',[[25.5,5.55],[30.5,5.55],[34.5,8.6],[31.5,8.6]],.13)
 f.pa('solid',osc,W-1.4,0,1.4,11.4,.5)
 f.logo('super',11,3.85,14,.12);f.logo('olimpica',36.5,3.6,12,.12)
 if(n===2)for(let s=1;s<W-2;s+=1.5)f.pa('solid','#8d9497',s,0,.09,3.3,.04)
 yield
 // Paño claro con rejillas y luego el muro cortina con el mural de mariposas.
 f.pa('solid',claro,W,3.4,13,14.4,.06);for(let i=0;i<4;i++)f.pa('solid','#555d62',W+2.5,5.4+i*3.1,8,1.5,.1)
 f.pa('solid',claro,W,0,145-W,3.5,.08);f.pa('solid',osc,W+13,3.5,145-W-13,1.5,.14)
 f.cor(W+13,5,30,9,.1,{entre:3});f.pa('solid','#20262b',W+43,5,38,9,.1);f.pa('solid',osc,W,14,82.3,4,.16)
 if(n){
  const tonos=['#f2c62c','#3f9be0','#4fb548','#e8794a','#2f78c8'],N=n===2?74:34
  for(let i=0;i<N;i++){
   const s=W+45+azar(i)*34,y=6.2+azar(i+90)*6.6,g=azar(i+200)*6.28,e=n===2?1.15:1.6,c=tonos[floor(azar(i+300)*5)],d=.14+i%4*.02
   const P=(u,v)=>[s+(u*cos(g)-v*sin(g))*e,min(13.95,max(5.05,y+(u*sin(g)+v*cos(g))*e))]
   for(const l of [-1,1]){f.pol('solid',c,[P(0,.05),P(l*.95,.85),P(l*1.1,.25)],d);f.pol('solid',c,[P(0,0),P(l*.85,.1),P(l*.55,-.75)],d)}
   if(i%18===17)yield
  }
 }
 // Tiras de color y puerta del puente peatonal.
 f.pa('solid','#cfd3d3',145.3,3.4,16.2,16.6,.1);f.pa('solid',claro,144.4,0,1,20,.5)
 ;['#e8702a','#f2c12e','#7dbb3c','#3a8ae0','#7dbb3c','#e8702a','#f2c12e'].forEach((c,i)=>{const x=i>3?153.5:146;f.sal('solid',c,x,18.2-i*2.15,161-x,1.3,.42,.1)})
 f.pa('solid','#15181a',146,5.2,7,5.6,.14);f.pa('solid','#c5372c',150,5.6,2.4,4.6,.18);f.sal('solid','#8b9295',145.6,4.7,8,.45,2.2,.1)
 // Tablero oscuro del logo, torre de vidrio y tablero de la pantalla.
 f.pa('solid','#2d3135',161.5,3.4,11.2,16.6,.14);f.logo('portal80',167.1,10.7,6.5,.24)
 if(n===2)for(const [a,c] of [[161.7,163.2],[171.4,172.6],[176.7,178.6],[188.6,190.4]])for(let s=a;s<c;s+=.32)f.pa('solid','#7a8084',s,3.6,.07,16.2,.18)
 f.pa('solid','#e9e9e6',172.7,18.2,3.8,2.2,.3);f.cor(172.7,14,3.8,4.2,.16,{entre:2.1});f.pa('steel','#c2c8ca',172.7,3.6,3.8,10.4,.16)
 if(n)for(let y=4.2;y<14;y+=.8)f.pa('solid','#8f979a',172.8,y,3.6,.14,.2)
 f.pa('solid','#2d3135',176.5,3.4,14.1,16.6,.14)
 f.pa('solid','#16191c',180,6.6,7.7,4.8,.2);f.pa('solid','#24497d',180.25,6.85,7.2,4.3,.24);f.pol('solid','#c2362e',[[180.25,10],[185.5,10.5],[185.5,11.15],[180.25,11.15]],.27)
 yield
 // Costado de la explanada: vidrio corrido, banda blanca, avisos y la entrada.
 f.pa('solid','#4a5055',190.6,10.6,f.L-190.6,8,.1);f.cor(191.4,13.7,f.L-192,3.6,.16,{entre:3.6});f.pa('solid','#eceae5',190.6,10.7,f.L-190.6,2.5,.3)
 f.pa('solid','#c3cacf',190.6,4.6,21,6.1,.12);f.pa('steel','#b7bdbf',190.6,.4,20.8,4.2,.1)
 if(n)for(let y=.8;y<4.5;y+=.55)f.pa('solid','#7f878a',190.8,y,20.4,.16,.16)
 f.pa('solid','#2d3135',199.1,3.2,1.9,6.4,.3)
 f.pa('solid','#4b5054',191.2,5,7.4,1.7,.2);f.logo('bodytech',194.9,5.35,6.2,.26)
 f.pa('solid','#1d5a3b',201.6,5,8.6,2,.2);f.logo('dollarcity',205.9,5,7,.26);f.logo('cineColombia',206,8,8,.2)
 f.pa('solid','#14171a',211.6,0,15.4,7.4,.14);f.vit(212.6,.15,13.4,3.4,.2);f.sal('solid','#8a4b3a',211.6,7,15.4,.6,2.4,.1);f.sal('solid','#eceae5',226.6,0,.9,8,1.6)
 f.pa('solid','#eceae5',227.5,4.4,f.L-227.5,6.4,.2);f.pa('solid','#b9bfc1',227.5,0,f.L-227.5,4.4,.12)
 f.pa('solid','#2464c4',232,5,8.5,5,.26);f.pol('solid','#4f8fe2',[[232,5],[240.5,5],[240.5,7.4]],.3)
 // Corona de vidrio y cornisa que recorren todo el frente curvo.
 f.cor(W+2,18.1,f.L-W-2,2.7,.34,{paso:2.2,entre:2.7});f.sal('solid','#24282b',W,20.8,f.L-W,.6,.9)
 yield
 // Lindero del Portal de TransMilenio: zócalo acanalado y aletas blancas.
 const e=k.muro(frente80[8],[-7516.8,-386.5])
 e.pa('solid','#b9bfc1',0,0,e.L,4.6,.08);e.pa('solid','#eceae5',0,4.6,34,6.2,.1);e.cor(0,18.1,e.L,2.7,.2,{entre:2.7});e.sal('solid','#24282b',0,20.8,e.L,.6,.7)
 if(n)for(let s=40;s<e.L-8;s+=14)e.sal('solid','#eceeec',s,5,5.5,14,.9)
 // Transversal 100A: parqueadero, logo y entrada con gradas.
 const t=k.muro([-7516.8,-386.5],[-7579.5,-351.6])
 t.sal('solid','#26292d',0,7.4,50,9.6,.4);t.cor(0,17,50,3.6,.2,{entre:1.8});t.sal('solid','#24282b',0,20.8,50,.6,.6)
 t.logo('portal80',8.4,8.3,7.2,.5)
 t.pa('solid','#7c8286',0,0,22,7.4,.06);t.pa('solid','#121416',1.2,.1,19.6,3.9,.12);t.pa('solid','#e2e3df',1.2,4,19.6,.8,.2);t.pa('solid','#3a3f43',1.2,5,19.6,2,.12)
 if(n){for(const s of [5.2,9,13,17])t.pa('solid','#6d7377',s,0,.35,4,.24);for(let i=0;i<5;i++)t.pa('solid','#e3b52c',2.2+i*3.8,3.35,2.4,.25,.2)
  for(const s of [9,13])for(let j=0;j<4;j++)t.pa('solid',j%2?'#16181a':'#e3b52c',s-.1,.1+j*.32,.55,.32,.28)}
 t.pa('solid','#dfe1df',22.4,.2,9,6.4,.14);t.pa('solid','#17191b',31.5,0,16,7.2,.12);t.vit(33,.4,12.6,3.6,.18);t.sal('solid','#e9e9e6',31.2,6.7,16.6,.7,2)
 t.pa('solid','#d3d6d5',50,0,t.L-50,17,.08);t.cor(52,6,t.L-56,3,.14,{entre:3})
 yield
 // Cubiertas: naves blancas, la gris del centro y el patio.
 for(const [q,y,c] of [[[[-7617,-268],[-7600,-262],[-7583,-318],[-7600,-323]],2.2,'#eceeed'],[[[-7591,-264],[-7553,-254],[-7541,-292],[-7579,-304]],1.4,'#83868a'],[[[-7580,-349],[-7566,-356],[-7544,-325],[-7560,-318]],1.8,'#eef0ef'],[[[-7532,-292],[-7510,-304],[-7490,-266],[-7512,-254]],2.4,'#f0f1f0'],[[[-7524,-338],[-7503,-349],[-7463,-275],[-7483,-264]],2.4,'#eef0ef']])k.prisma(q,H-.2,H+y,c,'solid',c)
 k.plano([[-7562,-322],[-7546,-331],[-7538,-314],[-7549,-300],[-7562,-304]],H+.05,'#2b3034','solid')
 if(!n)return
 yield
 // Explanada pintada entre la entrada y el Portal de TransMilenio, y seto de la fachada.
 k.piso([[-7503,-240],[-7484,-243.5],[-7478,-229],[-7499,-226]],'#8fbde2');k.piso([[-7484,-243.5],[-7462,-251],[-7457,-236],[-7478,-229]],'#9cc0e0')
 k.piso([[-7490,-241],[-7478,-244.5],[-7474,-234],[-7486,-231]],'#e6a58c','pavers',.215);k.piso([[-7470,-247],[-7463,-249.5],[-7459,-239],[-7466,-236.5]],'#ead27e','pavers',.215)
 const w=n===2?3.4:6.9
 for(let s=70;s<120;s+=w+.1){const p=mezcla(frente80[0],frente80[1],s/126.3);k.caja('solid','#4f6b35',p[0]-1.6,p[1]+5,.15,w,.75,.8,atan2(37.3,120.7))}
}

// ---------- Unicentro de Occidente (Carrera 111C # 86-05) ----------
// Dos mitades de ladrillo dentro de un óvalo, unidas por un puente comercial sobre la Calle 83A.
const arcoCarpa=[[-8502.5,-1462],[-8499.9,-1466.5],[-8496.8,-1474.9],[-8492.8,-1479.5],[-8486.5,-1483.3],[-8472.9,-1488.4],[-8469,-1488.4]]
const cuerposOcc=[
 [[[-8476,-1484],[-8440.9,-1482.6],[-8418.6,-1481.6],[-8398.1,-1480.7],[-8377.1,-1479.9],[-8364.9,-1479.3],[-8364,-1456.9],[-8346.5,-1456.4],[-8346.9,-1440.4],[-8337.2,-1440.3],[-8337.8,-1423.5],[-8414.2,-1426.2],[-8446,-1426.6],[-8507.1,-1426.7],[-8511.2,-1428.1],[-8510.4,-1457],[-8502,-1460.7],[-8476,-1462]],11.4],
 [[[-8502,-1460.7],...arcoCarpa,[-8476,-1484],[-8476,-1462]],6.6],
 [[[-8504.6,-1371.9],[-8446,-1370.1],[-8446,-1313.2],[-8474.3,-1312.8],[-8494.2,-1313.3],[-8494,-1322.7],[-8502,-1322.9],[-8505.9,-1327]],12.4],
 [[[-8474.3,-1312.8],[-8475.4,-1306.9],[-8465.6,-1303.9],[-8454.2,-1301.1],[-8449.2,-1302.1],[-8448.6,-1312.8]],9.8],
 [[[-8446,-1376.6],[-8369.9,-1376.2],[-8366,-1368],[-8360.1,-1367.9],[-8360.5,-1347.7],[-8362,-1325],[-8371.7,-1311.3],[-8383.7,-1311.6],[-8424.4,-1312.5],[-8446,-1313.2]],13.4],
 [[[-8400,-1312],[-8383.7,-1311.6],[-8383.9,-1304.4],[-8400,-1297.7]],13],
 [[[-8360.5,-1347.7],[-8339,-1346.9],[-8344.7,-1338.1],[-8356.8,-1323.8],[-8364.5,-1316.4],[-8371.7,-1311.3],[-8362,-1325]],10]
]
const huecos=(f,s0,s1,y,n,salto=2.6)=>{if(n===2)for(let s=s0,i=0;s<s1;s+=salto,i++)f.pa('solid','#2a2220',s,y+(i%3-1)*.75,.55,.55,.07)}
const altoTerraza=.62
// Gradas y terraza de cada entrada: x0,x1, pie de la grada, tope de la grada y muro.
const terrazas=[[-8440.5,-8419,-1498,-1493.6,-1482.8],[-8448.4,-8424.6,-1295.6,-1300,-1312.6]]
export function pisoMuelle(x,z,r=0){
 for(const [a,b,pie,tope,muro] of terrazas)if(x>a+r&&x<b-r&&(z-pie)*(z-muro)<0)return .19+(altoTerraza-.19)*min(1,(z-pie)/(tope-pie))
 return null
}
function marquesinaTubos(k,x,z,s){
 const P=(u,t)=>[x+u,z+s*(.3+4.2*sin(t)),5.2+2.6*(1-cos(t))]
 for(const u of [-3.6,3.6]){for(let i=0;i<4;i++)k.barra('steel','#7d8285',P(u,i*.4),P(u,(i+1)*.4),.13,6);k.barra('steel','#9ba0a2',P(u,1.6),[x+u,z,10.4],.05,4)}
 for(let i=0;i<=4;i++)k.barra('steel','#9ba0a2',P(-3.6,i*.4),P(3.6,i*.4),.07,5)
}
function* occidente(k){
 const {n}=k,junta='#a9a49a',techo='#e8e9e6'
 for(const [q,H] of cuerposOcc){
  k.prisma(q,-1.5,H,ladrillo,LAD,techo)
  // Viga de concreto que ata los muros y zócalo gris.
  if(n)for(const f of k.lados(q))if(f.L>9){f.pa('cement',junta,0,H-2.6,f.L,.5,.06);f.pa('cement','#9d9890',0,-.3,f.L,1.2,.05)}
  yield
 }
 // Cilindro de lámina de la entrada sur.
 const cil=[[-8424.4,-1312.5],[-8424.7,-1302.6],[-8421.7,-1299.8],[-8416.6,-1296.8],[-8408.4,-1295.5],[-8400,-1297.7],[-8400,-1312]]
 k.prisma(cil,-1,16.5,'#b4babc','steel',techo)
 const c=k.muro(...cil)
 if(n===2)for(let s=10.6;s<c.L-15;s+=.9)c.pa('solid','#8f9698',s,1.4,.07,15.1,.05)
 if(n){c.pa('solid','#9d9890',0,-.3,c.L,1.6,.06);c.pa('solid','#8f9698',0,8.7,c.L-14.4,.25,.09);c.vit(1,6.2,8.2,3.2,.1);c.pa('solid','#2f86cf',14.2,5,5.4,4.6,.12);c.pol('solid','#f2b52a',[[16.3,7.3],[17.3,8.6],[17.8,8.2],[17.05,7.3],[17.8,6.4],[17.3,6]],.15)}
 yield
 // Puente sobre la avenida, que ahí se hunde: dos estribos, pila central y caja elevada.
 for(const [z0,z1] of [[-1426.6,-1410.2],[-1386.8,-1370]])k.prisma([[-8446,z0],[-8414.5,z0],[-8414.5,z1],[-8446,z1]],-1.5,12.3,ladrillo,LAD,techo)
 k.prisma([[-8445,-1400.6],[-8418.8,-1399.7],[-8418.8,-1398.2],[-8445,-1398.8]],-1,4.45,'#a8a39a','cement',null)
 const caja=[[-8446,-1410.2],[-8414.5,-1410.2],[-8414.5,-1386.8],[-8446,-1386.8]]
 // La avenida baja unos 3 m bajo el puente: la caja se fija a nivel desde su cara inferior, sin seguir el terreno.
 const alto=k.aNivel()
 alto.prisma(caja,.3,12.3,ladrillo,LAD,techo);alto.plano(caja,.3,'#8f8b84','cement',true)
 for(const [f,s] of [[alto.muro([-8446,-1426.6],[-8446,-1370]),1],[alto.muro([-8414.5,-1377],[-8414.5,-1426.2]),0]]){
  f.pa('cement',junta,16.4,.3,f.L-16.4*2+(s?0:10),.6,.08);
  f.pa('cement',junta,0,11.4,f.L,.45,.08)
  if(n===2)for(let i=0;i<4;i++)for(let q=16;q<f.L-13;q+=1.9)if((i+round(q))%2===s)f.pa('solid','#2a2220',q,6.5+i*1.1,.45,.45,.07)
 }
 // Galería central con bóveda de vidrio, de una plaza a la otra.
 k.boveda([-8435,-1478],[-8438,-1328],8.4,12.2,3.4)
 yield
 // Costados sobre la Calle 83A: hilera de huecos y zócalo de lámina.
 for(const [a,d,H] of [[[-8507.1,-1426.7],[-8446,-1426.6],11.4],[[-8414.2,-1426.2],[-8337.8,-1423.5],11.4]]){
  const f=k.muro(a,d);f.pa('steel','#b9bfc0',2,.9,f.L-6,3.9,.12);f.pa('solid','#3a3230',2,H-2.1,f.L-6,1.4,.05);huecos(f,3,f.L-5,6.6,n)
 }
 {const f=k.muro([-8446,-1370.1],[-8504.6,-1371.9]);f.pa('steel','#b9bfc0',2,.9,f.L-8,3.9,.12)}
 yield
 // Entrada norte: tablero con el nombre, puertas y arcadas de restaurantes con lona gris.
 const tn=[[-8420.3,-1484.8],[-8429.5,-1484.2],[-8438.7,-1485.6],[-8438.7,-1482.4],[-8420.3,-1481.6]]
 k.prisma(tn,5,13.4,ladrillo,LAD,'#a9a49a')
 const pn=k.muro(...tn.slice(0,3));pn.logo('unicentro',9.2,8.4,12.6,.16)
 k.muro([-8420.3,-1481.7],[-8438.7,-1482.5]).vit(.6,altoTerraza+.05,17.2,3.6,.1)
 for(const [x0,x1] of [[-8461,-8440.6],[-8418.9,-8398]]){
  const q=[[x0,-1490],[x1,-1489.2],[x1,-1481],[x0,-1482.4]];k.prisma(q,-1,5.2,'#5a5552','solid','#7a7d80','solid')
  const f=k.muro(q[1],q[0]);f.vit(.4,altoTerraza+.6,f.L-.8,2.9,.1);f.pa(LAD,ladrillo,0,0,f.L,altoTerraza+.55,.1)
  const N=n===2?8:3
  for(let i=0;i<N;i++){const y=t=>5.1+1.7*sin(PI*t),z=t=>-1482-9*t,a=i/N,b=(i+1)/N
   k.b.face('solid',[k.pos(x0,z(a*.5+.5),y(a*.5+.5)),k.pos(x0,z(b*.5+.5),y(b*.5+.5)),k.pos(x1,z(b*.5+.5),y(b*.5+.5)),k.pos(x1,z(a*.5+.5),y(a*.5+.5))],i%2?'#6d7174':'#777b7e')}
 }
 for(const [a,d] of [[[-8398,-1480.7],[-8420,-1481.7]],[[-8439,-1482.5],[-8476,-1484]]]){const f=k.muro(a,d);huecos(f,1.5,f.L-1,8.2,n,2.2)}
 yield
 // Entrada sur: tablero curvo, BBVA y la esquina del Jumbo antiguo.
 const ts=[[-8447.2,-1310.4],[-8439,-1311.6],[-8430.6,-1310],[-8430.6,-1313],[-8447.2,-1313.2]]
 k.prisma(ts,5.4,13,ladrillo,LAD,'#a9a49a');k.muro(...ts.slice(0,3)).logo('unicentro',8.4,8.2,12,.16)
 k.muro([-8448.4,-1312.7],[-8424.6,-1312.1]).vit(.6,altoTerraza+.05,22.4,3.7,.1)
 const bb=k.muro([-8475.4,-1306.9],[-8465.6,-1303.9],[-8454.2,-1301.1],[-8449.2,-1302.1]);bb.logo('bbva',12.4,4.6,11,.16)
 yield
 // Carpa blanca del anfiteatro.
 const pico=[-8487,-1474,15.6],borde=[[-8514,-1458],[-8504,-1470],[-8497,-1482],[-8482,-1491],[-8471,-1488],[-8472,-1474],[-8478,-1462],[-8496,-1459]]
 borde.forEach((p,i)=>{
  const q=borde[(i+1)%borde.length],alto=j=>j%2?9.4:7.6,a=[p[0],p[1],alto(i)],b=[q[0],q[1],alto(i+1)]
  const m=v=>[pico[0]+(v[0]-pico[0])*.45,pico[1]+(v[1]-pico[1])*.45,v[2]+(pico[2]-v[2])*.38]
  const [am,bm]=[m(a),m(b)],cara=(...v)=>k.b.face('solid',v.map(r=>k.pos(...r)),'#efece2',v.length===4?undefined:[0,0,1,0,1,1])
  cara(b,a,am,bm);cara(bm,am,pico)
  if(n&&i%2===0)k.barra('steel','#8d9294',[p[0],p[1],6.4],a,.12,5)
 })
 if(!n)return
 yield
 // Terrazas: gradas de ladrillo, muros bajos y adoquín de las dos plazas.
 for(const [x0,x1,pie,tope,muro] of terrazas){
  const N=n===2?4:2,s=Math.sign(tope-pie)
  for(let i=0;i<N;i++){
   const z0=pie+(tope-pie)*i/N,z1=pie+(tope-pie)*(i+1)/N,y=.19+(altoTerraza-.19)*(i+1)/N
   k.piso([[x0,z0],[x1,z0],[x1,z1],[x0,z1]],i%2?'#b57d66':'#ad755f','pavers',y,8)
   const [a,d]=s>0?[x1,x0]:[x0,x1];k.muro([a,z0],[d,z0]).pa('solid','#8f5c49',0,.1,x1-x0,y-.1)
  }
  k.piso([[x0,tope],[x1,tope],[x1,muro],[x0,muro]],adoquin,'pavers',altoTerraza)
  for(const x of [x0,x1])k.barra('steel','#a7acae',[x,pie,1.0],[x,tope,2.2],.05,5)
 }
 for(const [x,z,w,l] of muretes){const q=[[x-w/2,z-l/2],[x+w/2,z-l/2],[x+w/2,z+l/2],[x-w/2,z+l/2]];k.prisma(q,-.3,altoTerraza+.15,ladrillo,LAD,'#6f8a4a','solid')}
 for(const q of plazasOcc)k.piso(q,adoquin)
 for(const q of pradosOcc)k.piso(q,'#9ccf8f','grass',.19)
 yield
 for(const [x,z] of bolardos)k.barra('solid','#e0a92b',[x,z,.1],[x,z,.95],.11,n===2?7:4)
}
const muretes=[[-8451.8,-1492.2,22,2.8],[-8407.7,-1491.8,22,2.8],[-8461.6,-1298.6,25,2.6],[-8420.6,-1294.2,7.4,2]]
const plazasOcc=[[[-8458,-1500.6],[-8432,-1506.6],[-8432,-1494],[-8458,-1494]],[[-8432,-1506.6],[-8402,-1505.4],[-8402,-1494],[-8432,-1494]],[[-8466,-1293.6],[-8440,-1287],[-8440,-1297],[-8466,-1297]],[[-8440,-1287],[-8410,-1287.6],[-8410,-1295],[-8440,-1295.4]]]
// Prado del óvalo, entre el andén de la ronda y los muros; se interrumpe en las plazas y en la avenida.
const pradosOcc=Array.from({length:60},(_,i)=>{const P=(r,j)=>[-8431+r*cos(j*PI/30),-1397+r*sin(j*PI/30)];return [P(109,i),P(109,i+1),P(103.5,i+1),P(103.5,i)]}).filter(q=>q.every(([x,z])=>abs(z+1399)>26&&abs(x+8432)>38&&!cuerposOcc.some(([c])=>dentro(c,x,z))))
const bolardos=[...Array.from({length:12},(_,i)=>mezcla([-8432,-1506],[-8402,-1504.8],i/11)),...Array.from({length:9},(_,i)=>mezcla([-8458,-1500],[-8434,-1505.6],i/8)),...Array.from({length:14},(_,i)=>mezcla([-8444,-1288.6],[-8410,-1288.4],i/13))]

// ---------- Diverplaza (Transversal 96 # 70A-85) ----------
const torreDiver=[[-7409,791],[-7425,791.5],[-7425,799.5],[-7409,801.5]]
const palmasDiver=[[-7303,787,11],[-7311,780,12.5],[-7319,788,10],[-7292,796,12],[-7327,781,11.5]]
function* diver(k){
 const {n}=k,H=11.6,gris='#7a8087',osc='#5d636a',blanco='#e6e7e5'
 const A=[[-7402.8,827.8],[-7400.6,828.2],[-7400.4,804.2],[-7297.6,805.2],[-7298.6,905.7],[-7300.6,905.7],[-7300.7,913.2],[-7303.7,925.3],[-7307.5,929.2],[-7311.3,929.5],[-7366,916.1],[-7372.2,910.7],[-7372.1,905],[-7376.7,905],[-7376.7,901.6],[-7401.3,901.4],[-7401.1,877.4],[-7409.7,878.9],[-7412.2,863.7],[-7412,856],[-7408.2,838.8]]
 const B=[[-7427,796.9],[-7400.4,804.2],[-7400.6,828.2],[-7402.8,827.8],[-7408.2,838.8],[-7412,856],[-7412.2,863.7],[-7409.7,878.9],[-7401.1,877.4],[-7401.2,890.6],[-7407.5,889],[-7409.9,897.3],[-7515.4,870.9],[-7499.9,809.9]]
 k.prisma(A,-1,H,gris,'solid','#f0f1f0');k.prisma(B,-1,12.6,osc,'solid','#8b8f90')
 yield
 // Fachada norte, hacia la plazoleta: Éxito.
 let f=k.muro([-7297.6,805.2],[-7400.4,804.2])
 f.vit(6,.2,62,3.7,.1);f.pa('solid','#656b72',0,3.9,f.L,.5,.3);f.pa('solid','#f5c321',14.6,4.9,15.6,5.8,.2);f.logo('exito',22.4,6.2,9.6,.28)
 f.pa('solid','#8d949b',70,0,f.L-70,H,.05);f.vit(74,.2,9,3.6,.12);f.sal('solid','#d9dcdd',73,4,11,.6,2.2)
 // Mural de cuadros naranja y amarillo que dobla la esquina.
 const mural=(f,s0,s1)=>{const t=['#f2a81d','#ef7a26','#e2552a','#f6c232','#f08a2c'],m=n===2?1.25:2.5;f.pa('solid','#f2a81d',s0,4.4,s1-s0,6.6,.1)
  if(n)for(let s=s0,i=0;s<s1-.1;s+=m)for(let y=4.4;y<10.9;y+=m*.88,i++)if(azar(i+s0*7)>.42)f.pa('solid',t[floor(azar(i*3+s0)*5)],s,y,min(m,s1-s),min(m*.88,11-y),.13)}
 mural(f,0,5)
 yield
 // Costado oriental, sobre la Carrera 96.
 f=k.muro([-7298.6,905.7],[-7297.6,805.2]);mural(f,83,f.L)
 f.pa('solid','#4f555c',0,0,20,4.6,.08);f.vit(32,.2,48,3.4,.1);f.pa('solid','#f5c321',62,5.2,14,5,.18)
 f.pa('solid','#6b7178',21.6,4.8,4.2,2.6,.08)
 f.vit(22,.2,8,3.4,.12);f.sal('solid','#b3b9bd',20,0,1.6,9.2,.8);f.sal('solid','#b3b9bd',20,8,14,1.4,.8);f.sal('solid','#b3b9bd',33,0,1.4,8,.8)
 if(n===2)for(let i=0;i<8;i++)f.pol('solid','#8a9196',[[21.6+i*1.5,8],[21.8+i*1.5,8],[22.4+i*1.5,9.4],[22.2+i*1.5,9.4]],.84)
 // Calle 71A Bis: muro de piedra, rejas de cargue y la esquina curva.
 f=k.muro([-7372.2,910.7],[-7366,916.1],[-7311.3,929.5],[-7307.5,929.2],[-7303.7,925.3],[-7300.7,913.2])
 f.pa('solid','#a2a8ac',0,6.1,f.L,2.6,.1);f.pa('solid','#4c5157',0,0,8,6.1,.1);f.pa('solid','#33383c',9,.2,24,3,.12)
 if(n)for(let y=.5;y<3.1;y+=.45)f.pa('solid','#767c81',9,y,24,.14,.16)
 f=k.muro([-7401.3,901.4],[-7376.7,901.6]);f.pa('cement','#c0a98a',2,3.6,20,4.6,.12);f.vit(4,.2,14,3.2,.12);f.vit(5,4.4,9,2.6,.18)
 yield
 f=k.muro([-7515.4,870.9],[-7409.9,897.3])
 f.pa('solid','#7d838a',0,0,f.L,4.6,.08);f.pa('solid',blanco,18,4.7,86,7.7,.7);f.pa('solid',blanco,18,4.7,86,.02,.7)
 if(n){f.sal('solid',blanco,18,4.7,86,7.7,.7);for(let s=22,i=0;s<102;s+=4.4,i++)f.pol('solid','#a9adad',[[s,4.7],[s+.12,4.7],[s+.12+(i%2?.9:-.7),12.4],[s+(i%2?.9:-.7),12.4]],.73)
  for(const y of [7,10])f.pa('solid','#b4b8b8',18,y,86,.07,.73);for(let s=6;s<100;s+=9)f.vit(s,.9,4,1.2,.12)}
 f.logo('bodytech',95.5,7.9,14.5,.8,'#4a4d50')
 const verdes=['#2f7d46','#4c9a4f','#1f5c38','#a9c78a','#dfe6cf','#6fae5e']
 for(const [g,s0,s1] of [[f,104,f.L],[k.muro([-7409.9,897.3],[-7401.3,901.4]),0,9.5]]){
  g.pa('solid','#2f7d46',s0,4.7,s1-s0,8,.2);const m=n===2?1.2:2.4
  if(n)for(let s=s0,i=0;s<min(s1,g.L)-.1;s+=m)for(let y=4.7;y<12.6;y+=.8,i++)if(azar(i+s*3)>.3)g.pa('solid',verdes[floor(azar(i*5+s)*6)],s,y,min(m,min(s1,g.L)-s),.8,.24)
 }
 yield
 // Diagonal 72: tablero blanco, toldos verdes y la torre vegetal con el aro de colores.
 f=k.muro([-7400.4,804.2],[-7427,796.9],[-7499.9,809.9])
 f.pa('solid',blanco,27.8,4.9,36,7,.5);f.pa('solid','#7d838a',27.8,0,f.L-27.8,4.9,.06);f.vit(29,.2,33,2.7,.12)
 if(n){for(let s=31,i=0;s<63;s+=4.2,i++)f.pol('solid','#a9adad',[[s,4.9],[s+.12,4.9],[s+.12+(i%2?.8:-.6),11.9],[s+(i%2?.8:-.6),11.9]],.53);f.sal('solid','#2f6b4a',28,3.2,34,.5,2.4,.1)}
 f.pa('solid','#174a37',29,8,7.4,2.6,.56);f.logo('dollarcity',32.7,8.3,6.4,.62)
 f.pa('solid','#4a5056',66,5.4,30,1.6,.1);f.pa('solid','#4a5056',66,8.6,30,1.6,.1)
 k.prisma(torreDiver,-1,13.2,'#4d5231','solid','#6a6b52')
 const t=k.muro(torreDiver[0],torreDiver[1]);t.pa('solid','#a9c3cf',3.4,4.2,5.4,7.9,.2);t.logo('diverplaza',6.1,5.6,4.7,.26);t.pa('solid','#c22f2a',3.4,0,5.4,4.1,.16);t.vit(4,.15,4.2,3,.22)
 if(n)for(const g of [t,k.muro(torreDiver[1],torreDiver[2]),k.muro(torreDiver[3],torreDiver[0])])for(let i=0,N=n===2?46:16;i<N;i++){
  const s=azar(i+g.L)*(g.L-1.6),y=.4+azar(i+40)*11.6;if(g===t&&s>1.7&&s<8.9)continue
  g.pa('solid',['#5f6a35','#3f4527','#6d6440','#75803f'][i%4],s,y,1.5,1.1,.08+i%5*.02)
 }
 yield
 // Cubiertas: galería alta, tejados con paneles solares y vigas de la nave del Éxito.
 k.prisma([[-7410,803],[-7427,799],[-7447,884],[-7424,890]],12.5,15.4,'#ddd6cd','solid','#e6dfd6')
 for(const q of [[[-7496,812],[-7470,806],[-7447,812],[-7454,844],[-7498,836]],[[-7506,840],[-7456,850],[-7460,874],[-7510,862]]])k.prisma(q,12.5,13.6,'#70767a','solid','#878d90')
 if(n){for(let i=0;i<10;i++)for(let j=0;j<(n===2?5:2);j++){const x=-7492+i*4,z=814+j*(n===2?5:12)+i*.3;k.plano([[x,z],[x+1.7,z+.4],[x+1.1,z+3.8],[x-.6,z+3.4]],13.66,'#1d2a3c')}
  k.plano([[-7503,843.5],[-7460,852],[-7461,858],[-7504.5,849.5]],13.66,'#1d2a3c');k.plano([[-7506,854],[-7463,862.5],[-7464,868.5],[-7507.5,860]],13.66,'#1d2a3c')
  for(let z=812;z<900;z+=n===2?4.2:12.6)k.plano([[-7378,z],[-7304,z],[-7304,z+.6],[-7378,z+.6]],H+.06,'#b9bcbc')}
 if(!n)return
 yield
 for(const [x0,x1] of [[-7357,-7350],[-7339,-7332],[-7323,-7316],[-7313,-7306]])k.piso([[x0,784],[x1,784],[x1,802],[x0,802]],adoquin)
 k.piso([[-7404,803],[-7302,803.8],[-7302,800.4],[-7404,799.5]],'#b9b4ab')
}

// ---------- Nuestro Bogotá (Avenida Ciudad de Cali # 52A-35) ----------
const aleroNE=[[-6610,2461.5],[-6527,2485.8],[-6536,2520],[-6518,2546.5],[-6541,2542.5],[-6596,2527]]
const aleroS=[[-6683,2727],[-6620,2746.5],[-6587.5,2768.5],[-6572.5,2724],[-6600,2703],[-6672,2690]]
const columnasNuestro=[[-6525.6,2536.6],[-6527.4,2534.2],[-6523.6,2539.4],[-6592.4,2761.4],[-6590.4,2763],[-6588.6,2760]]
function* nuestro(k){
 const {n}=k,H=17.4,piedra='#e4e2dc',lad='#8d7a69',oro='#c79c3f',osc='#22282d'
 const R=[[-6530.4,2488],[-6541.7,2530.8],[-6537,2541.2],[-6520.4,2545.8],[-6528.6,2576.5],[-6513,2580.7],[-6539.7,2680.9],[-6541,2680.6],[-6551.7,2720.7],[-6566.1,2716.9],[-6569,2727.5],[-6576.9,2725.4],[-6586.6,2761.1],[-6619.4,2741.4],[-6678.6,2725.5],[-6608.7,2464.3]]
 k.prisma(R,-3,H,'#c9c5bc','solid','#aeaaa1');yield
 // Aleros dorados con su punta en cada plazoleta.
 for(const q of [aleroNE,aleroS]){k.prisma(q,H-.1,H+1.2,'#d4d2cb','solid','#5b6064');k.plano(q,H-.12,oro,'solid',true);for(const f of k.lados(q))f.pa('solid',oro,0,H-.12,f.L,.7,.03)}
 for(const [x,z] of columnasNuestro)k.barra('solid','#1b1e20',[x,z,-.3],[x+.5*((x*7)%2),z+.6,H],.2,n===2?8:4)
 yield
 // Plazoleta norte: portal de vidrio, piedra sesgada con el logo y ventanal.
 let f=k.muro([-6537,2541.2],[-6541.7,2530.8],[-6530.4,2488]),b=11.4
 f.cor(0,.2,f.L,H-.4,.06,{entre:4.2,c:'#454f56'})
 f.pol('solid',piedra,[[b+1.6,.2],[b+9.5,.2],[b+17.4,H-.4],[b+3,H-.4],[b-.6,9.4]],.5)
 f.pa('solid','#2c3338',b+20.7,4.9,9.6,.7,.3);f.sal('solid','#2f3439',b+17,4.9,14,.6,3)
 f.vit(b+20.7,.2,8,4.2,.12)
 f.pol('solid',piedra,[[b+28.8,5.6],[f.L,5.6],[f.L,8],[b+36.5,8],[b+35.2,9.4],[b+38.5,H-1.5],[f.L,H-1.5],[f.L,H],[b+28.8,H]],.45);f.logo('nuestroBogota',b+32.2,10,5.4,.56)
 f=k.muro([-6530.4,2488],[-6608.7,2464.3])
 f.pa('solid',piedra,0,5.6,f.L,H-5.7,.4);f.vit(2,.2,f.L-4,4.6,.1);f.pol('solid','#30393f',[[0,8],[70,8],[73,12],[70,16],[0,16]],.44);f.cor(0,8.1,69.6,7.8,.5,{entre:3.9,paso:2,c:'#5c676d'})
 yield
 // Cine Colombia: volumen de ladrillo junto al portal y hacia la Cali.
 f=k.muro([-6520.4,2545.8],[-6537,2541.2]);f.pa(LAD,lad,0,0,f.L,H,.1);f.pa('solid','#15181b',1,6.6,9.4,8,.22);f.logo('cineColombia',5.7,11,8.2,.28,'#eef0f0');f.pa('solid','#2f9bb5',1,1.6,9.4,4.4,.22);f.pol('solid','#4a3a6e',[[1,1.6],[6,1.6],[8.5,4.8],[3,5.4]],.25)
 f=k.muro([-6528.6,2576.5],[-6520.4,2545.8]);f.pa(LAD,lad,0,0,f.L,H,.1)
 f=k.muro([-6551.7,2720.7],[-6541,2680.6],[-6539.7,2680.9],[-6513,2580.7])
 f.pa('solid','#dcdad4',0,5,f.L,H-5,.12);f.pa('solid',piedra,0,0,82,5,.1);f.pa(LAD,lad,82,0,f.L-82,5.2,.12)
 for(let s=4;s<78;s+=12){f.vit(s,.4,7,3.4,.16);f.pa('solid','#c2272d',s+1.6,1,2.6,2.2,.22)}
 // Mural de la puerta de servicio: arcos morados, rosados y turquesa.
 f.pa('solid','#5a4a86',96,.2,26,12,.2)
 if(n){for(let i=0,N=n===2?26:12;i<N;i++){const s=97+azar(i+5)*23,y=1+azar(i+60)*9.6,r=.7+azar(i+9)*1.1,c=['#e06a9a','#39b0ae','#f0a43c','#8f6cc9','#d9d2ea'][i%5];f.pol('solid',c,Array.from({length:n===2?9:6},(_,j,a=n===2?9:6)=>[s+r*cos(j*2*PI/a),y+r*sin(j*2*PI/a)]),.24+i%5*.015)}f.pa('solid','#dfe2e4',107.6,.2,3.6,4,.36)}
 if(n===2)for(let y=7;y<H;y+=2.4)f.pa('solid','#b9b6ae',0,y,95,.06,.15)
 yield
 // Plazoleta sur, hacia la Calle 52A: vidrio oscuro con banda de piedra y afiche.
 f=k.muro([-6678.6,2725.5],[-6619.4,2741.4],[-6586.6,2761.1])
 f.cor(0,.2,f.L,H-.4,.08,{entre:4.2,c:'#454f56'});f.pol('solid',piedra,[[8,5],[f.L,3.6],[f.L,10.6],[24,11],[8,9]],.5);f.pa('solid','#f0d9a0',40,6.4,40,3.2,.56);if(n)for(let i=0;i<9;i++)f.pa('solid',['#c8456b','#7a4a2c','#e9873a','#f2e6c8','#8fb84a'][i%5],41.5+i*4.2,6.7+i%3*.4,2.8,2,.6)
 f.sal('solid','#2f3439',2,4.4,30,.5,2.2)
 f=k.muro([-6586.6,2761.1],[-6576.9,2725.4]);f.cor(0,.2,f.L,H-.4,.08,{entre:4.2,c:'#454f56'});f.pol('solid',piedra,[[0,3.6],[9,1],[20,1],[24,6],[20,11],[0,10.6]],.5)
 f=k.muro([-6576.9,2725.4],[-6569,2727.5],[-6566.1,2716.9],[-6551.7,2720.7]);f.pa('solid','#a9aeb0',0,0,f.L,H+2,.1);f.pa('solid','#15181b',1,10,6,3,.16);f.vit(20,.3,12,4,.16);f.pa('solid','#c2272d',21,8,4.4,3.2,.2)
 yield
 // Carrera 90: ladrillo, paneles de piedra, rejillas y el gran marco blanco sobre los accesos.
 f=k.muro([-6608.7,2464.3],[-6678.6,2725.5]);f.pa(LAD,lad,0,0,f.L,H,.1)
 f.pol('solid',piedra,[[103,4.6],[106,4.4],[152,4.4],[152,H+1],[106,H+1],[100,11]],.6);f.cor(108,7.2,41,9.6,.68,{entre:4.8,paso:2.2});f.pa('solid','#14171a',105,0,45,4.3,.16)
 if(n)for(const s of [112,124,136,147])f.sal('cement','#b5b1a8',s,0,1,4.4,.9,.2)
 for(const [s,w,y,a] of [[70,18,5,12],[170,26,5,12],[214,20,5,12],[20,30,6,11]])f.pa('solid','#d9cfbc',s,y,w,a,.2)
 for(const s of [88.5,158,200])f.pa('solid','#33383b',s,5.6,11,9,.18)
 if(n===2)for(const s of [88.5,158,200])for(let y=6;y<14.4;y+=.7)f.pa('solid','#6b7073',s,y,11,.14,.22)
 f.vit(152,.4,12,3.8,.18)
 yield
 // Cubierta: dos lucernarios ondulados, claraboyas y el nombre pintado sobre la losa.
 const lomos=[[[-6618,2543],[-6598,2543],[-6606,2580],[-6620,2612],[-6632,2650],[-6637,2682],[-6650,2684],[-6652,2676],[-6640,2640],[-6637,2612],[-6626,2580]],[[-6569,2553],[-6552,2561],[-6560,2590],[-6578,2632],[-6592,2698],[-6606,2690],[-6604,2680],[-6592,2620],[-6578,2590]]]
 for(const q of lomos)k.prisma(q,H-.1,H+1.6,'#f1f2f1','solid','#f4f5f4')
 k.prisma([[-6551,2582],[-6521,2588],[-6545,2676],[-6574,2668]],H-.1,H+2.4,'#eceded','solid','#f1f2f2')
 for(const linea of [[[-6609,2549],[-6616,2582],[-6629,2616],[-6636,2646],[-6645,2676]],[[-6561,2562],[-6570,2592],[-6586,2628],[-6597,2664],[-6600,2688]]])for(let i=1;i<linea.length;i++)for(let j=0;j<4;j++){
  const [x,z]=mezcla(linea[i-1],linea[i],(j+.5)/4),r=(i+j)%4===1?3.6:2.2;k.plano([[x-r,z-r*.7],[x+r*.9,z-r],[x+r,z+r*.7],[x-r*.9,z+r]],H+1.66,'#22333c','glass')}
 {const o=[-6611,2596],r=[-.262,.965],a=[.965,.262],P=(u,v)=>[o[0]+r[0]*u+a[0]*v,o[1]+r[1]*u+a[1]*v]
  k.plano([P(-2,-4),P(46,-4),P(46,21),P(-2,21)],H+.05,'#ece9e2')
  if(n)for(const p of piezasLogo('nuestroBogota',42,1,false).piezas){let q=p.q.map(([u,v])=>P(u,v-1.5));if(area(q)>0)q=q.reverse();k.b.face('solid',q.map(([x,z])=>k.pos(x,z,H+.1)),p.c,q.length===4?undefined:[0,0,1,0,1,1])}}
 if(!n)return
 yield
 // Jardineras al pie de la Avenida Ciudad de Cali y del marco de la Carrera 90.
 for(const [a,b,d0,d1] of jardinesNuestro){const L=hypot(b[0]-a[0],b[1]-a[1]),u=(b[0]-a[0])/L,v=(b[1]-a[1])/L,P=(p,d)=>[p[0]-v*d,p[1]+u*d];k.piso([P(a,d0),P(b,d0),P(b,d1),P(a,d1)],'#7fae6d','grass',.22)}
 // Bancas quebradas de concreto de las dos plazoletas.
 for(const [x,z,w,g] of bancasNuestro)k.caja('cement','#c9c5bb',x,z,.05,w,.5,.9,g)
}
const jardinesNuestro=[[[-6540.5,2678],[-6522,2608.5],.9,2.6],[[-6636,2566],[-6646.5,2605],1.6,4.2]]
const bancasNuestro=[[-6602,2766,6,.4],[-6597.5,2770.5,5,1.3],[-6610,2760,5,.2],[-6518,2499,5,1.2],[-6517,2518,5,-.5]]

// ---------- Cedritos 151 (Calle 151 # 16-56) ----------
const cineCed=[[-1805.1,-5898.5],[-1810,-5916],[-1789.2,-5921.8],[-1781.6,-5916.3],[-1786,-5903]]
const surCed=[[-1772.7,-5854.3],[-1785.2,-5850.7],[-1790.3,-5868.9],[-1775,-5873],[-1763.1,-5869.5]]
function* cedritos(k){
 const {n}=k,H=12.6,blanco='#e7e9e8',teja='#a33a36'
 const R=[[-1635.8,-5907.4],[-1654.8,-5899.2],[-1662.3,-5904.7],[-1665.7,-5897.3],[-1672,-5899],[-1678.1,-5892.4],[-1750.9,-5863],[-1763.1,-5869.5],[-1775,-5873],[-1782.9,-5871],[-1796.7,-5891.3],[-1798.5,-5897.7],[-1786,-5903],[-1781.6,-5916.3],[-1779.1,-5924.8],[-1769.5,-5917.8],[-1758,-5911],[-1746,-5925],[-1692,-5940],[-1691,-5952],[-1686.1,-5946.4],[-1676.6,-5956.9],[-1671.7,-5950.4],[-1663.7,-5961.4],[-1640.5,-5967.6],[-1624.8,-5912.1]]
 k.prisma(R,-1,H,ladrillo,LAD,'#aaa79b')
 yield
 // Bloques blancos de los cines, con zócalo de ladrillo, y la crujía de teja roja entre los dos.
 for(const [q,h] of [[cineCed,19],[surCed,18]]){
  k.prisma(q,-1,h,blanco,'solid',teja);for(const f of k.lados(q)){f.pa(LAD,ladrillo,0,-.6,f.L,5.2,.06);if(h===18)f.pa(LAD,ladrillo,0,15,f.L,1.2,.06)
   if(n===2)for(let y=6.6;y<h-1;y+=2)f.pa('solid','#c5c9c8',0,y,f.L,.06,.04);if(n&&f.L>12)for(const s of [2,f.L-3])f.pa('solid','#6b4a3c',s,6.2,.7,.8,.08)}
 }
 k.prisma([[-1783,-5871],[-1796.7,-5891.3],[-1799,-5900],[-1786,-5903],[-1777,-5874]],H-.2,17,ladrillo,LAD,teja)
 yield
 // Torres de ladrillo de las dos entradas de la Calle 151.
 for(const [x,z,h] of [[-1772.5,-5914.5,19.6],[-1681.5,-5945,18.2]])k.prisma([[x-3,z-2.4],[x+2.4,z-3.6],[x+3.4,z+1.6],[x-2,z+2.8]],H-.3,h,ladrillo,LAD,'#8d8a80')
 // Cuerpo de vidrio y marcos blancos sobre la Calle 151.
 const cuerpo=[[-1691.7,-5952.8],[-1757,-5934.5],[-1769.5,-5917.8],[-1758,-5911],[-1746,-5925],[-1692,-5940]]
 k.prisma(cuerpo,-1,15.8,blanco,'solid','#b9b6ab')
 const f=k.muro(...cuerpo.slice(0,3)),vanos=[[.8,3.4],[7,7.2],[18.4,18.6],[41.6,8.2],[53.6,13.6],[69.2,1],[73.4,14.2]]
 for(const [s,w] of vanos){f.cor(s,4.6,w,8.6,.08,{entre:4.3,paso:2.2});if(n===2&&w>3){f.sal('solid',blanco,s,8.6,w,.5,.3);f.vit(s,.9,w,3,.1)}}
 for(const [s,w,c] of [[4.4,2.4,'#2f8fdc'],[14.6,3,'#d8dc2a'],[37.6,3.4,'#3f9a45'],[50.2,3,'#d8dc2a'],[70.4,2.8,'#2f8fdc']])f.sal('solid',c,s,1,w,12.4,.35)
 f.pa('solid','#15181a',76.5,0,9.4,3.9,.14);f.pa('solid','#dfe1df',75.8,3.9,10.8,1,.4)
 f.logo('cedritos',40.6,13,13,.2,true)
 yield
 // Los Tres Elefantes, en la esquina de la Carrera 16.
 let g=k.muro([-1640.5,-5967.6],[-1663.7,-5961.4]);g.logo('tresElefantes',12.4,5.2,13.6,.14);g.sal('cement','#b9b3a6',0,0,g.L,.7,.9)
 g=k.muro([-1663.7,-5961.4],[-1671.7,-5950.4]);g.vit(3,.2,8,3.3,.12);huecos(g,2,12,8,n,1.8)
 g=k.muro([-1676.6,-5956.9],[-1686.1,-5946.4],[-1691.7,-5952.8]);g.pa('solid','#1a1d1f',1,.1,11,3.8,.1);huecos(g,1.5,g.L-1,8,n,1.8)
 g=k.muro([-1624.8,-5912.1],[-1640.5,-5967.6]);huecos(g,4,g.L-3,3.6,n,3.4);g.pa('cement','#c2bdb0',0,8.6,g.L,.5,.08)
 yield
 // Calle 150: muro de ladrillo con ventanales altos, hilera de huecos, alero y logo.
 g=k.muro([-1750.9,-5863],[-1678.1,-5892.4])
 for(const s of [3,22.2,47.4,68]){g.pa('solid','#6b4334',s-.7,.4,6.2,11,.06);g.cor(s,.9,4.8,10,.12,{entre:3.3,paso:1.2,c:'#6d7f6c'})}
 for(const [a,c] of [[8.5,21],[28.6,46],[53.6,66.6]]){if(n)for(let s=a+.4;s<c-.5;s+=1.36)g.pa('solid','#3a2a24',s,4.4,.55,.75,.07);g.sal('cement','#c9c1b1',a,3.65,c-a,.22,.7)}
 g.logo('cedritos',41.2,6,6.6,.14);g.pa(LAD,ladrillo,0,H-.1,g.L,.5,.1)
 g=k.muro([-1763.1,-5869.5],[-1750.9,-5863]);g.vit(4,.2,6,3,.12);g.pa('solid','#241d1b',4,7.4,8,2,.1)
 g=k.muro([-1678.1,-5892.4],[-1672,-5899],[-1665.7,-5897.3],[-1662.3,-5904.7],[-1654.8,-5899.2],[-1635.8,-5907.4],[-1624.8,-5912.1]);g.vit(1,.2,7.4,3.3,.12);g.vit(12,.2,5,3.3,.12);huecos(g,28,g.L-3,5.4,n,2.4)
 yield
 // Claraboyas octogonales y cubiertas blancas.
 const octo=(x,z,r,h,c='#eff0ee')=>k.prisma(Array.from({length:8},(_,i)=>[x+r*cos((i+.5)*PI/4),z+r*sin((i+.5)*PI/4)]),H-.1,h,c,'solid',c)
 octo(-1728,-5911,13,15);octo(-1701,-5921,8.6,14.4,'#dcd9d6')
 k.prisma([[-1691,-5924],[-1680,-5941],[-1661,-5925],[-1674,-5906]],H-.1,15,'#f0f1ef','solid','#f0f1ef');k.prisma([[-1782,-5897],[-1776,-5908],[-1757,-5893],[-1769,-5878]],H-.1,15,'#f0f1ef','solid','#f0f1ef')
 if(!n)return
 yield
 // Andén de adoquín de la Calle 150, bancas y seto de la Calle 151.
 k.piso([[-1748,-5861.6],[-1680,-5889.1],[-1678.5,-5885.4],[-1746.5,-5857.9]],adoquin)
 for(const [x,z] of bancasCed)k.caja('cement','#a8a297',x,z,.05,2.6,.48,.6,-.384)
 for(let s=8;s<66;s+=n===2?3.5:7){const p=mezcla([-1691.7,-5952.8],[-1757,-5934.5],s/67.8);k.caja('solid','#516c38',p[0]-1.3,p[1]-4.6,.15,n===2?3.4:6.9,.9,.9,-.273)}
}
const bancasCed=[[-1705,-5876.4],[-1709,-5874.8]]

const recetas={portal80,occidente,diver,nuestro,cedritos}
export function* dibujar(b,t,n,d,altura,T){
 for(const [nombre,c] of Object.entries(centros)){
  if(c.celda!==t.id)continue
  const base=c.nivel.reduce((s,q)=>s+altura(...q)/c.nivel.length,0)
  yield* recetas[nombre](util(b,altura,T,n,base,nombre==='nuestro'?5.5:4.5))
  yield
 }
}

// Lo macizo fuera de la huella catastral: x,z,ancho,fondo,giro.
export const obstaculos=[
 ...muretes.map(m=>[...m,0]),...bolardos.map(([x,z])=>[x,z,.24,.24,0]),
 ...columnasNuestro.map(([x,z])=>[x,z,.5,.5,0]),...bancasNuestro.map(([x,z,w,g])=>[x,z,w,.9,g]),
 [-7417,795.4,16,8.6,0],...bancasCed.map(([x,z])=>[x,z,2.6,.6,-.384])
]
export function murosInstitucionales(id,rect){for(const o of obstaculos)if(celdaDe(o)===id)rect(...o)}
// Frente a cada puerta y, más afuera, el andén o la plaza desde donde se llega.
export const entradas=[
 ['Portal 80, explanada',[-7470,-247],[-7467,-236]],['Portal 80, Transversal 100A',[-7552.6,-369.8],[-7555,-373]],
 ['Occidente, norte',[-8430,-1487],[-8430,-1503]],['Occidente, sur',[-8436,-1308],[-8436,-1290]],
 ['Diverplaza, torre verde',[-7415,789.6],[-7415,784]],['Diverplaza, Éxito',[-7340,803],[-7340,792]],
 ['Nuestro Bogotá, norte',[-6529,2512],[-6518,2508]],['Nuestro Bogotá, sur',[-6640,2738.5],[-6636,2750]],
 ['Cedritos, Calle 150',[-1756,-5862],[-1753,-5856]],['Cedritos, Calle 151',[-1677,-5958.5],[-1681,-5966]]
]
const sinArbol=[[[-1722,-5876],[-1700,-5885],[-1695,-5868],[-1717,-5859]],torreDiver.map(([x,z])=>[x,z<796?z-2:z]),aleroNE,aleroS,...terrazas.map(([a,b,p,,m])=>[[a-1,p],[b+1,p],[b+1,m],[a-1,m]])]
// Potrero del costado occidental de la Carrera 90, que salía como concreto (aérea de Esri).
const potrero={'-26_10':[[-6635,2447.5],[-6697,2477],[-6739,2573],[-6666.5,2573]],'-26_11':[[-6666.5,2573],[-6739,2573],[-6747,2590],[-6678,2615],[-6674,2603]]}
export function arboladoOnce(id,d){
 if(potrero[id]&&!d[2].some(z=>z[3]==='centrosNorte'))d[2].push([1,potrero[id].map(p=>[...p]),undefined,'centrosNorte'])
 d[3]=d[3].filter(([x,z])=>!sinArbol.some(q=>dentro(q,x,z))&&!muretes.some(([a,b,w,l])=>abs(x-a)<w/2+.6&&abs(z-b)<l/2+.6))
 for(const [x,z,h] of palmasDiver)if(celdaDe([x,z])===id&&!d[3].some(a=>hypot(a[0]-x,a[1]-z)<3))d[3].push([x,z,h,6])
}
