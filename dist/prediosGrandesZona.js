// Zona Franca de Bogotá: bodegas por familia con una ficha por predio, hotel y plazoleta de comidas, edificios de oficinas,
// portería norte de la Diagonal 16, edificio ocre y tótem de la entrada oriental, patios y camiones.
// Ficha: [familia, color de cubierta, muro, franja, arista del frente]. La hace source/predios/prediosGrandes.py.
import {borde,desde,entre,horario} from './nacional.js'
import {cara,cota,dentro,mezcla,recortar} from './prediosGrandesPiezas.js'
import {cupo} from './cupos.js'
import {zona} from './prediosGrandesDatos.js'
const {hypot,cos,sin,PI,round,floor,max,min,atan2}=Math
const LAD='ladrilloFoto',vidrio='#34454d',ARRIBA=[0,1,0]
const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
const muros={ladrillo:['#ad5f43',LAD,'#ad5f43'],chapa:['#c9cbc6','solid','#8f9490'],bloque:['#cfc6b2','solid','#a59d8b']}
const ocre='#c08a2c',rojizo='#a14e35'

// ---------- Portería norte ----------
// Eje: u a lo ancho, de oriente a occidente; v hacia la Diagonal 16.
const N=[-9951.8,5255.9],nu=[.968,.252],nv=[.252,-.968],PN=(u,v)=>[N[0]+nu[0]*u+nv[0]*v,N[1]+nu[1]*u+nv[1]*v]
// Cubierta blanca sobre los dos carriles de vehículos; las columnas quedan por fuera.
const palio=[-9971.2,5255.5]
// ---------- Entrada oriental ----------
// Edificio ocre de dos cuerpos y muro bajo hasta el portón de camiones.
const ocres=[[[-9899,5681],[-9882,5686],[-9894.5,5726],[-9911.5,5721]],[[-9912,5724.5],[-9896,5729.5],[-9899.6,5740.6],[-9915.6,5735.6]]]
// Paso de vehículos bajo la misma cubierta: salen por la Calle 3 y entran por la Calle 4.
const paso=[[-9915.6,5735.6],[-9899.6,5740.6],[-9912.6,5781],[-9928.6,5776]]
export const apoyos=[[.52,.06],[.52,.94],[.985,.06],[.985,.94]].map(([t,s])=>entre(entre(paso[0],paso[3],t),entre(paso[1],paso[2],t),s))
export const totem=[-9845.5,5706.5]
const escultura=[-9872,5720.5],carpa=[-10083,5722]
const bajo=[[-9882.4,5685],[-9858,5692.6]]
// Vallas con el logo, delante de la portería norte.
const vallas=[0,1,2,3,4].map(i=>[-9938-1.9*i,5232.4+1.75*i])

const extras=zona.edificios.filter(e=>!e[1]&&e[2]==='nave')
const fichaDe=e=>zona.fichas[e[1]]??zona.fichas['extra'+extras.indexOf(e)]
const estorbos=[...zona.extras??[],...ocres,...zona.edificios.map(e=>e[4])].filter(q=>Array.isArray(q[0]))
export const ocupadoZona=(x,z)=>estorbos.some(q=>dentro(q,x,z))||zona.camiones.some(c=>hypot(c[0]-x,c[1]-z)<4)||hypot(x-totem[0],z-totem[1])<3||hypot(x-carpa[0],z-carpa[1])<14||hypot(x-escultura[0],z-escultura[1])<4
export function murosZona(pon){
 for(const [a,b,,d] of ocres){const g=borde(a,b),h=borde(a,d);pon(...entre(b,d,.5),g.largo,h.largo,atan2(g.uz,g.ux))}
 for(const p of apoyos)pon(...p,1.2,1.2,.31)
 for(const [x,z,f,t] of zona.camiones)pon(x,z,t?13.4:7.2,2.5,f)
 const f=atan2(nu[1],nu[0]);for(const u of [-7.6,.6,9.6])pon(...PN(u,0),1.1,2.6,f)
 pon(...PN(-5,5.5),4.4,2.4,f)
 for(const s of [-1,1])for(const e of [-1,1])pon(palio[0]+s*8.8,palio[1]+e*4.75,.5,.5,0)
 {const c=entre(apoyos[0],apoyos[1],.5);pon(...c,4,1.6,.31)}
 pon(...totem,.6,2.1,0);pon(...escultura,3,3,0);pon(...carpa,.4,.4,0)
 {const g=borde(...bajo);pon(...desde(g,g.largo/2),g.largo,.3,atan2(g.uz,g.ux))}
 for(const p of vallas)pon(...p,2.3,.3,vallaRumbo)
}
const vallaRumbo=atan2(1.75,-1.9)
// Carros de los dos parqueaderos de visitantes.
const cajones=[]
for(const [a,b,f] of [[[-9995,5209],[-9988,5236],1.32],[[-9977,5213],[-9983,5236],-1.82],[[-9891,5598],[-9905,5640],1.88]]){const g=borde(a,b),m=floor(g.largo/2.7);for(let i=0;i<m;i++)cajones.push([...desde(g,(i+.5)*g.largo/m),f])}
export const parqueaderosZona=[{id:'zona.franca',suelo:.17,cupos:cajones.map(([x,z,f],i)=>cupo(x,z,f,{ocupado:(i*7+3)%10<7}))}]

// ---------- Bodegas ----------
export function* bodega(k,e,s,corriente){
 const [,,estilo,,planta,cubiertas]=e
 if(estilo==='hotel'){yield* hotel(k,planta);return}
 if(estilo!=='nave'){yield* oficinas(k,estilo,planta);return}
 const [familia,tc,muro,franja,arista]=fichaDe(e),n=k.n,r=horario(planta),y=cota(k,r),H=familia==='bajo'?4:9.2,[c,m,cn]=muros[muro]
 // El frente se guardó sobre la planta original; horario puede invertirla.
 const a=arista<0?null:planta[arista],b=arista<0?null:planta[(arista+1)%planta.length]
 for(let i=0;i<r.length;i++){
  const g=borde(r[i],r[(i+1)%r.length]),L=g.largo;if(L<.3)continue
  const f=a&&((g.a===a&&g.q===b)||(g.a===b&&g.q===a))
  k.paño(g,0,L,y-1.5,H+1.5,n?c:cn,n?m:'solid');if(!n)continue
  if(f)yield* frente(k,g,y,H,franja,familia)
  else if(n===2&&L>8){
   // Costados: zócalo de concreto, pilastras cada 8 m y una ventana alta por medio.
   if(franja)k.paño(g,0,L,y+H-1.1,.7,franja,'solid',.04)
   k.paño(g,0,L,y-1.2,familia==='bajo'?1.5:2.1,'#a9a59b','solid',.05)
   const p=max(1,round(L/8)),w=L/p
   for(let j=0;j<=p;j++){const u=min(L-.25,max(.25,j*w));k.paño(g,u-.25,u+.25,y-1,H+.6,mezcla(cn,'#000000',.14),'solid',.12)}
   if(familia!=='bajo')for(let j=0;j<p;j+=2)k.paño(g,(j+.2)*w,(j+.8)*w,y+6,.9,'#59666a','solid',.06)
  }
 }
 yield
 if(!n||familia==='bajo'){k.piso(r,mezcla(tc,'#8a8c86',.12),()=>y+H-.05);yield;return}
 // Naves en diente suave: una cumbrera cada 24 m a lo largo de la planta.
 for(const R of cubiertas){
  const p=horario(R),i=hypot(p[1][0]-p[0][0],p[1][1]-p[0][1])>=hypot(p[2][0]-p[1][0],p[2][1]-p[1][1])?0:1,g=borde(p[i],p[i+1]),W=hypot(p[(i+2)%4][0]-p[i+1][0],p[(i+2)%4][1]-p[i+1][1]),L=g.largo,M=max(1,round(W/(n===2?25:50))),w=W/M,al=min(2,w*.075),P=(u,v,h)=>k.punto(desde(g,u,-v),y+H+h)
  for(let j=0;j<M;j++){
   const v=j*w
   cara(k,[P(0,v,-.1),P(L,v,-.1),P(L,v+w/2,al),P(0,v+w/2,al)],tc,ARRIBA);cara(k,[P(0,v+w,-.1),P(L,v+w,-.1),P(L,v+w/2,al),P(0,v+w/2,al)],mezcla(tc,'#000000',.09),ARRIBA)
   if(n===2){
    for(const [u,q] of [[0,-1],[L,1]])cara(k,[P(u,v,-.1),P(u,v+w,-.1),P(u,v+w/2,al)],cn,[g.ux*q,0,g.uz*q])
    // Tejas translúcidas, dos por agua.
    if(L>30)for(const t of [.3,.68])cara(k,[[t,.12],[t+.012,.12],[t+.012,.42],[t,.42]].map(([u,q])=>P(u*L,v+w*q,-.1+(al+.1)*q*2+.05)),'#e9eee6',ARRIBA)
   }
  }
  yield
 }
}
// Frente: oficinas de dos pisos en una punta y portones de muelle con visera en el resto.
function* frente(k,g,y,H,franja,familia){
 const n=k.n,L=g.largo
 if(familia==='bajo'){k.paño(g,.8,L-.8,y+1,1.5,vidrio,n===2?'glass':'solid',.06);return}
 const o=min(16,L*.35)
 if(n===1){k.paño(g,o+2,L-1.5,y,3.6,'#6c716f','solid',.06);k.paño(g,1,o,y+1,5,'#55656c','solid',.06);return}
 // Cuerpo de oficinas, claro, sobresaliente 40 cm.
 k.paño(g,0,o+.6,y-1.2,8.6,'#dedbd2','solid',.4);k.paño(g,.6,o,y+1,1.8,vidrio,'glass',.46);k.paño(g,.6,o,y+4.6,1.8,vidrio,'glass',.46);k.paño(g,o*.5-1.1,o*.5+1.1,y,2.7,'#23292b','solid',.5)
 if(franja)k.paño(g,0,o+.6,y+6.7,.7,franja,'solid',.45)
 yield
 const m=max(1,floor((L-o-2)/6.4)),w=(L-o-2)/m
 for(let i=0;i<m;i++){const u=o+1+(i+.5)*w;k.paño(g,u-1.9,u+1.9,y-.1,4.3,'#3d4342','solid',.05);k.paño(g,u-1.6,u+1.6,y,3.9,i%3===1?'#4c5557':'#e3e4df','solid',.08);if(i%8===7)yield}
 const v=(q,h)=>[k.punto(desde(g,o+1,q),y+h),k.punto(desde(g,L-.6,q),y+h)],[A,B]=v(.05,5.1),[C,D]=v(2.6,4.7)
 cara(k,[A,B,D,C],'#8d9391',ARRIBA);cara(k,[A,B,D,C].map(p=>[p[0],p[1]-.06,p[2]]),'#6e7472',[0,-1,0]);cara(k,[C,D,...v(2.6,4.4).reverse()],franja||'#767c7a',[g.uz,0,-g.ux])
 if(franja)k.paño(g,o+.6,L,y+H-1.3,.8,franja,'solid',.05);yield
}

// ---------- Hotel y oficinas ----------
// Hotel sobre la plazoleta de comidas: zócalo de vidrio negro de tres pisos, cuerpo gris y testero rojo hacia la avenida.
function* hotel(k){
 const n=k.n,a=[-9921,5266.5],b=[-9967.5,5309],G=borde(b,a),P=(u,v)=>desde(G,u,-v),L=G.largo,rec=(u,U,v,V)=>[P(u,v),P(U,v),P(U,V),P(u,V)],y=cota(k,rec(0,L,0,18))
 k.prisma(rec(0,L,0,18),y-1.5,12,'#22282a','#5c605c',n===2?'glass':'solid')
 k.prisma(rec(12,L-13,1.6,17),y+10.5,13.5,'#74787a','#8a8c88');k.prisma(rec(L-13,L+.6,-.6,18.6),y-1,26.4,'#b3322c','#8c2f2a');yield
 if(!n)return
 const f=horario(rec(12,L-13,1.6,17)),t=horario(rec(L-13,L+.6,-.6,18.6)),hileras=(r,d,h,p,c,w,H)=>r.flatMap((q,i)=>{const g=borde(q,r[(i+1)%4]);if(g.largo<d)return [];return Array.from({length:p},(_,j)=>[g,h+j*3.3,c,w,H])})
 let i=0
 for(const [g,h,c,w,H] of [...hileras(f,20,12,4,3.2,1.1,1.5),...hileras(t,12,4.2,6,4.4,1.7,1.4)]){
  if(n===1){k.paño(g,1,g.largo-1,y+h,H,g.largo>20?'#5d6467':'#8e3530','solid',.05);continue}
  const m=floor((g.largo-1)/c);for(let j=0;j<m;j++){const u=(j+.5)*g.largo/m+(floor(h/3.3)%2&&g.largo<20?.5:-.2);k.paño(g,u-w/2,u+w/2,y+h,H,'#c9d2d3','solid',.05);k.paño(g,u-w/2+.12,u+w/2-.12,y+h+.1,H-.2,'#262e31','solid',.08)}
  if(++i%2===0)yield
 }
 if(n===2){
  // Paneles de otro rojo en el testero y montantes del ventanal de la plazoleta.
  for(const [j,q] of t.entries()){const g=borde(q,t[(j+1)%4]);for(let a=0;a<4;a++)for(let b=0;b<7;b++)if((a*5+b*3+j)%4===0)k.paño(g,g.largo*a/4,g.largo*(a+1)/4,y+1+b*3.4,3.4,'#cf4a3f','solid',.03)}
  yield
  const g=borde(P(0,0),P(L-13,0)),q=horario(rec(0,L-13,0,18)),z=q.map((p,i)=>borde(p,q[(i+1)%4])).find(e=>e.largo>20&&hypot(e.a[0]-g.a[0],e.a[1]-g.a[1])+hypot(e.q[0]-g.q[0],e.q[1]-g.q[1])<1||e.largo>20&&hypot(e.a[0]-g.q[0],e.a[1]-g.q[1])+hypot(e.q[0]-g.a[0],e.q[1]-g.a[1])<1)
  if(z){for(let u=1.6;u<z.largo;u+=3.2)k.paño(z,u-.05,u+.05,y,10.4,'#4a5254','solid',.06);for(const h of [3.4,6.9])k.paño(z,0,z.largo,y+h,.22,'#4a5254','solid',.07)}
  yield
 }
}
// corporativo: cinco pisos de vidrio con lamas claras. oficinas: cuatro pisos, crema, con pórtico alto. datos: caja gris de equipos.
const cuerpos={corporativo:{q:5,p:3.7,c:'#8fa0a3',f:'#e3e6e3',a:1.1,t:'#a4aaa4'},oficinas:{q:4,p:3.7,c:'#4f6a6c',f:'#ddd8ca',a:1.5,t:'#b9b6ab'},datos:{q:3,p:4.4,c:'#5b6163',f:'#6f7678',a:2.6,t:'#9da19c'}}
function* oficinas(k,estilo,planta){
 const {q,p,c,f,a,t}=cuerpos[estilo],n=k.n,r=horario(planta),y=cota(k,r),H=q*p
 for(let i=0;i<r.length;i++){
  const g=borde(r[i],r[(i+1)%r.length]),L=g.largo;if(L<.3)continue
  k.paño(g,0,L,y-1.5,H+2.3,n?c:mezcla(c,f,.45),n===2&&estilo!=='datos'?'glass':'solid')
  if(n===2&&L>1||n&&L>9)for(let j=n===2?0:1;j<=q;j++)k.paño(g,0,L,y+j*p-(j?a*.5:0),j?a:.5,f,'solid',.12)
  if(n===2&&L>7){
   const m=floor(L/7);for(let j=0;j<=m;j++){const u=min(L-.35,max(.35,L*j/m));k.paño(g,u-.35,u+.35,y,H,f,'solid',.16)}
   if(estilo==='corporativo')for(let j=0;j<q;j++)k.paño(g,0,L,y+j*p+2.1,.16,f,'solid',.2)
  }
  if(i%3===2)yield
 }
 k.piso(r,t,()=>y+H+.3);yield
 if(n){const c=r.reduce(([a,b],p)=>[a+p[0]/r.length,b+p[1]/r.length],[0,0]),g=borde(r[0],r[1]),P=(u,v)=>[c[0]+g.ux*u-g.uz*v,c[1]+g.uz*u+g.ux*v];k.prisma([P(-7,-5),P(7,-5),P(7,5),P(-7,5)],y+H+.2,3,'#8f9592','#7f8582');yield}
}

// ---------- Logo ZF ----------
// Contornos tomados de la valla: dos letras inclinadas y macizas y un cubo de tres rombos. Alto de letra, 1.
const verde='#1f5a45',Z=[[[.07,1],[.83,1],[.8,.78],[.05,.78]],[[.5,.8],[.8,.8],[.31,.2],[0,.2]],[[0,.22],[.77,.22],[.74,0],[-.02,0]]],
 Fe=[[[.92,1],[1.52,1],[1.5,.78],[.9,.78]],[[.92,1],[1.17,1],[1.1,0],[.85,0]],[[1.1,.6],[1.44,.6],[1.42,.39],[1.08,.39]]],
 cubo=[[[1.75,.92],[2.05,1.44],[2.35,.92],[2.08,.42]],[[2.05,1.44],[2.6,1.45],[2.87,.93],[2.35,.92]],[[2.35,.92],[2.87,.93],[2.58,.42],[2.08,.42]]]
function logo(k,punto,esc,dir,tinta=verde){
 const pinta=(l,c)=>{for(const q of l)cara(k,q.map(([u,h])=>punto(u*esc,h*esc)),c,dir)}
 pinta([...Z,...Fe],tinta);pinta([cubo[0]],verde);pinta([cubo[1]],'#e8b33a');pinta([cubo[2]],'#dd8a2c')
}
function* porteriaNorte(k){
 const n=k.n,y=k.altura(...N)+.1,rec=(u,U,v,V)=>[PN(u,v),PN(U,v),PN(U,V),PN(u,V)]
 // Viga larga de color ladrillo sobre tres machones; por debajo pasan los peatones.
 k.prisma(rec(-8.4,10.4,-1.4,1.4),y+3,3,rojizo,'#8c8a82');for(const u of [-7.6,.6,9.6])k.prisma(rec(u-.5,u+.5,-1.3,1.3),y-.5,3.6,rojizo)
 k.prisma(rec(-7.2,-2.8,4.3,6.7),y-.3,3.3,rojizo,'#7c7a72');yield
 // Cubierta blanca del paso de vehículos.
 const c=palio,h=k.altura(...c),q=(a,b,H)=>k.punto([c[0]+a,c[1]+b],h+H),o=[[-10.2,-7.4],[10.2,-7.4],[10.2,7.4],[-10.2,7.4]]
 cara(k,o.map(p=>q(...p,6.7)),'#e5e6e2',ARRIBA);if(n)cara(k,o.map(p=>q(...p,6.3)),'#a9aeab',[0,-1,0]);for(let i=0;i<4;i++){const a=o[i],b=o[(i+1)%4];cara(k,[q(...a,6.3),q(...b,6.3),q(...b,6.7),q(...a,6.7)],'#cfd2ce',[a[0]+b[0],0,a[1]+b[1]])}
 for(const s of [-1,1])for(const e of [-1,1])k.b.rod('solid','#3a4240',q(s*8.8,e*4.75,-.4),q(s*8.8,e*4.75,6.4),.16,.16,n===2?6:4)
 yield;if(n<2)return
 k.paño(borde(PN(-3.2,6.72),PN(-6.8,6.72)),0,3.6,y+1.1,1.3,vidrio,'glass',.03)
 // Torniquetes y puntales de la cubierta.
 for(let i=0;i<5;i++){const p=PN(-6+i*1.3,0);k.b.box('solid','#4a5150',...k.punto(p,y+.5),.18,1,1.1,atan2(nu[1],nu[0]))}
 for(const s of [-1,1])for(const e of [-1,1])for(const d of [-2.2,2.2])k.b.rod('solid','#3a4240',q(s*8.8,e*4.75,4.4),q(s*8.8,e*4.75+d,6.3),.07,.07,4)
 yield
 // Vallas verdes con el logo, mirando a la avenida.
 const u=[cos(vallaRumbo),sin(vallaRumbo)],dir=[-u[1],0,u[0]].map(v=>v*(-u[1]*nv[0]+u[0]*nv[1]>0?1:-1)),s=dir[0]*-u[1]+dir[2]*u[0]>0?1:-1
 for(const p of vallas){
  const g=k.altura(...p)+.1,A=(a,h,o=0)=>k.punto([p[0]+u[0]*a*s+dir[0]*o,p[1]+u[1]*a*s+dir[2]*o],g+h),x=[[-1.1,.25],[1.1,.25],[1.1,1.25],[-1.1,1.25]]
  cara(k,x.map(([a,h])=>A(a,h,.02)),'#dfe2dd',dir);cara(k,x.map(([a,h])=>A(a,h,-.02)),'#dfe2dd',dir.map(v=>-v))
  for(const a of [-1.13,1.13])k.b.rod('solid','#2c5a45',A(a,0),A(a,1.3),.03,.03,4);k.b.rod('solid','#2c5a45',A(-1.13,1.3),A(1.13,1.3),.03,.03,4)
  logo(k,(a,h)=>A((a-.62)*1,h+.42,.05),.42,dir)
  yield
 }
}
function* porteriaOriental(k,id){
 const n=k.n
 for(const [i,q] of ocres.entries()){
  if(celdaDe(entre(q[0],q[2],.5))!==id)continue
  const r=horario(q),y=cota(k,r);k.prisma(r,y-1.5,i?9.7:9.1,ocre,'#bdbab0');if(!n)continue
  for(let j=0;j<4;j++){
   const g=borde(r[j],r[(j+1)%4]);if(g.largo<11||g.uz<.5)continue
   // Cara a la plazoleta: portón de vidrio negro, ventanas bajas y franja de puertas.
   if(i)for(const [u,w] of [[2.4,2.6],[6.4,2.6]])k.paño(g,u,u+w,y,2.9,'#1f2426','solid',.05)
   for(let u=20;u<g.largo-4&&n===2;u+=4.4)k.paño(g,u,u+2.6,y+2.2,.6,'#262b2d','solid',.05)
   k.paño(g,0,g.largo,y+(i?7.9:7.3),.3,mezcla(ocre,'#000000',.18),'solid',.06)
  }
  yield
 }
 if(celdaDe(entre(paso[0],paso[2],.5))===id){
  const y=cota(k,paso);k.prisma(paso,y+5.6,2.6,ocre,'#bdbab0')
  if(n){for(const [x,z] of apoyos){const c=k.altura(x,z);k.b.box('solid',mezcla(ocre,'#000000',.12),x,(y+5.6-c)/2-.2,z,1.2,y+6-c,1.2,.31)}
   // Casetas de control entre los carriles.
   const c=entre(apoyos[0],apoyos[1],.5),[x,z]=c;k.b.box('solid','#d8d6cd',x,1.4,z,4,2.8,1.6,.31);k.b.box('solid',vidrio,x,1.75,z,3.2,.9,1.68,.31)}
  yield
 }
 if(celdaDe(totem)===id){
  // Tótem de concreto con el logo y el tablero de direcciones; los renglones no se leen y quedan en blanco.
  const [x,z]=totem,y=k.altura(x,z);k.b.box('concretoFoto','#9b978d',x,4.6,z,.55,9.4,2,0)
  if(n)for(const s of [-1,1]){
   const A=(a,h,o=0)=>[x+s*(.29+o),h,z-s*a],dir=[s,0,0]
   for(const [i,h] of [2.2,3.05,3.9,4.75].entries())cara(k,[A(-.85,h),A(.85,h),A(.85,h+(i===3?1.5:.75)),A(-.85,h+(i===3?1.5:.75))],'#27356b',dir)
   if(n===2)logo(k,(a,h)=>A(a-.74,h+7.1,.02),.52,dir,'#2f7a68')
  }
  // Muro ocre bajo hasta el portón de los camiones.
  const g=borde(...bajo),h=k.altura(...bajo[0]);k.prisma([desde(g,0,-.15),desde(g,g.largo,-.15),desde(g,g.largo,.15),desde(g,0,.15)],h-1,3.4,ocre);yield
 }
 if(n&&celdaDe(escultura)===id){
  // Escultura de láminas onduladas, negra y morada, sobre un plato de concreto.
  const [x,z]=escultura,y=k.altura(x,z),O=(r,m)=>Array.from({length:m},(_,i)=>[x+cos(2*PI*i/m)*r,z+sin(2*PI*i/m)*r]);k.prisma(O(4,n===2?14:5),y-.4,.8,'#aaa79d')
  for(let i=0;i<5;i++){const f=.35+i*.62,w=1.5,h=4.6-(i%2)*.7,c=['#2b2f3a','#3d3f86','#5b3f7a','#2f4f8e','#33363c'][i];for(const s of [-1,1])cara(k,[[-w,.3],[w,.3],[w*.75,h],[-w*.55,h*.92]].map(([a,b])=>k.punto([x+cos(f)*a+sin(f)*(i-2)*.35,z+sin(f)*a-cos(f)*(i-2)*.35],y+b)),c,[-sin(f)*s,0,cos(f)*s])}
  yield
 }
 if(celdaDe(carpa)===id){
  // Carpa blanca de ocho puntas en el prado central.
  const [x,z]=carpa,y=k.altura(x,z),m=8,P=(i,r,h)=>k.punto([x+cos(PI*i/m)*r,z+sin(PI*i/m)*r],y+h),C=P(0,0,9)
  for(let i=0;i<2*m;i++)cara(k,[P(i,i%2?11.5:15.5,i%2?4.6:3.4),P(i+1,i%2?15.5:11.5,i%2?3.4:4.6),C],i%2?'#f0efea':'#e2e1dc',ARRIBA)
  if(n){k.b.rod('solid','#d6d8d5',P(0,0,-.3),P(0,0,8.9),.16,.12,6);if(n===2)for(let i=0;i<2*m;i+=2)k.b.rod('solid','#d6d8d5',P(i,15.3,-.3),P(i,15.3,3.4),.09,.09,4)}
  yield
 }
}

// ---------- Camiones quietos ----------
const lonas=['#e4e5e1','#3b5f94','#dcdedb','#a63a31','#cfd2cf','#3f7a5a']
function camion(k,[x,z,f,t,c]){
 const y=k.altura(x,z)+.17,u=[cos(f),sin(f)],n=k.n,P=(a,b)=>[x+u[0]*a-u[1]*b,z+u[1]*a+u[0]*b],L=t?6.7:3.6,H=t?4:3.2,cab=t?1.9:1.6
 // Caja abierta por debajo: cuatro costados y techo. La cabina va en la punta contraria al muelle.
 const caja=(a,A,b,h0,h1,color)=>{const r=horario([P(a,-b),P(A,-b),P(A,b),P(a,b)]);for(let i=0;i<4;i++){const g=borde(r[i],r[(i+1)%4]);k.paño(g,0,g.largo,y+h0,h1-h0,color)}k.piso(r,color,()=>y+h1)}
 if(n<2){caja(-L,L,1.25,.4,H,lonas[c]);return}
 caja(-L,L-cab-(t?.9:.1),1.25,1.05,H,lonas[c])
 caja(L-cab,L,1.15,.55,t?2.9:2.4,c%2?'#d9dbd8':lonas[(c+2)%6])
 const g=borde(P(L,1.15),P(L,-1.15)),dir=[u[0],0,u[1]],V=(b,h)=>k.punto(P(L+.03,b),y+h);if(g)cara(k,[V(-1,1.5),V(1,1.5),V(1,2.3),V(-1,2.3)],'#22292c',dir)
 for(const b of [-1.05,1.05])for(const a of t?[-L+1.2,-L+2.5,L-cab-1.4,L-.9]:[-L+1.4,L-1])k.b.rod('solid','#1c1e1f',k.punto(P(a,b-.14),y+.48),k.punto(P(a,b+.14),y+.48),.48,.48,6)
}
export function* dibujarZona(k,suelo,id,s,{explanada}){
 k.suelo=suelo
 // De cerca, el borde exacto de cada patio sobre los bloques del piso base.
 if(k.n===2){const [i,j]=id.split('_').map(Number);for(const [m,q] of zona.patios){const r=recortar(q,[i*256-128,i*256+128,j*256-243,j*256+13]);if(r.length>2)yield* explanada(suelo,r,.16,m==='asfalto'?'#b3b1aa':'#d2bf9e',m==='asfalto'?'road':'solid')}}
 if(celdaDe(N)===id)yield* porteriaNorte(k)
 yield* porteriaOriental(k,id)
 let i=0;if(k.n)for(const c of zona.camiones)if(celdaDe(c)===id){camion(k,c);if(++i%6===0)yield}
}
