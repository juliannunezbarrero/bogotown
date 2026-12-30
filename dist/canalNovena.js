// El canal que baja de la Carrera 9 entre el barrio San Antonio y el parque San Carlos, bordea las canchas y sale al canal Torca, y lo que tiene a los lados: taludes de piedra
// con un hilo de agua, puentes peatonales, andenes de ladrillo y losa, cancha enrejada, árboles y las casas que le dan la cara.
// Eje del mapa (OpenStreetMap, ODbL); anchos, puentes, copas y cancha, calcados de la ortoimagen 2025 del Distrito (CC BY 4.0);
// fachadas, vistas desde la calle con medidas estimadas. Sin materiales nuevos.
import {borde,desde,herramientas,horario} from './nacional.js'
import {celdaDe,lados} from './almacenesMarcas.js'
import {piso} from './norteOriental.js'
import {tools} from './parquesSalitre.js'
import {tablero} from './cedritosLocales.js'
import {cortarFranja} from './recortes.js'
const {abs,atan2,ceil,floor,hypot,max,min,round}=Math
const LAD='ladrilloFoto',vidrio='#3f4c54',ROJO='#c08a7c',LOSA='#c6cbd0'
export const celdasCanal=['-9_-38','-10_-38','-11_-38','-11_-37','-12_-37','-12_-36','-13_-37']
export const eje=[[-2410.7,-9809.8],[-2432,-9804.2],[-2463,-9796.1],[-2560,-9784.6],[-2688,-9749.8],[-2720.9,-9740.9],[-2756.5,-9715],[-2944,-9578.8],[-3013.2,-9528.6],[-3133.2,-9459],[-3140,-9457.8],[-3146.7,-9459],[-3151.1,-9461.3],[-3155.2,-9465.4],[-3200,-9532.9],[-3277.5,-9649.7]]
// Plazoleta de ladrillo bajo la que se mete al final.
const boca=[[-3281.2,-9648.0],[-3291.0,-9664.6],[-3290.9,-9679.9],[-3286.8,-9681.7],[-3282.3,-9664.6],[-3274.2,-9652.3]]
export const puentes=[[-2555.6,-9784.3],[-2484.1,-9794.1],[-2762,-9710.3],[-2926,-9592.7]]
const BOCA=3.15,PIE=1.15,HONDO=-1.4,ANDEN=7.6,MEDIO=1.15
// ---------- Eje: s, metros desde la 9; w, hacia el parque (norte) ----------
const largos=[0];for(let i=1;i<eje.length;i++)largos.push(largos[i-1]+hypot(eje[i][0]-eje[i-1][0],eje[i][1]-eje[i-1][1]))
export const TOTAL=largos.at(-1)
const dir=i=>{const a=eje[i],b=eje[i+1],l=largos[i+1]-largos[i];return [-(b[1]-a[1])/l,(b[0]-a[0])/l]}
const enVertice=eje.map((_,i)=>{const a=dir(max(0,i-1)),b=dir(min(eje.length-2,i)),x=a[0]+b[0],z=a[1]+b[1],k=2/(x*x+z*z);return [x*k,z*k]})
/** Perfil [x,z,nx,nz] a s metros. En las esquinas la normal se abre para que las orillas cierren. */
export function perfil(s){
 let i=0;while(i<eje.length-2&&s>largos[i+1])i++
 const t=min(1,max(0,(s-largos[i])/(largos[i+1]-largos[i]))),a=eje[i],b=eje[i+1],n=t<1e-6?enVertice[i]:t>1-1e-6?enVertice[i+1]:dir(i)
 return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,...n]
}
const P=(p,w)=>[p[0]+w*p[2],p[1]+w*p[3]]
/** {s,w} de un punto respecto al eje. */
export function sobreEje(x,z){
 let r={d:Infinity}
 for(let i=0;i<eje.length-1;i++){const [a,b]=eje[i],l=largos[i+1]-largos[i],u=(eje[i+1][0]-a)/l,v=(eje[i+1][1]-b)/l,t=min(l,max(0,(x-a)*u+(z-b)*v)),d=hypot(x-a-u*t,z-b-v*t);if(d<r.d)r={d,s:largos[i]+t,w:-(x-a)*v+(z-b)*u}}
 return r
}
const cortesS=[...new Set([...largos,...Array.from({length:floor(TOTAL/9)},(_,i)=>(i+1)*9).filter(s=>largos.every(l=>abs(l-s)>2)),TOTAL])].sort((a,b)=>a-b)
const perfiles=cortesS.map(perfil),tramos={}
for(let k=1;k<perfiles.length;k++){
 const a=perfiles[k-1],b=perfiles[k],q=[P(a,-4),P(a,4),P(b,4),P(b,-4)],x=q.map(p=>p[0]),z=q.map(p=>p[1])
 for(let i=floor((min(...x)+128)/256);i<=floor((max(...x)+128)/256);i++)for(let j=floor((min(...z)+243)/256);j<=floor((max(...z)+243)/256);j++)(tramos[i+'_'+j]??=[]).push({a,b})
}
export const cortar127=cortarFranja(tramos,()=>[BOCA,BOCA])
const pasos=puentes.map(p=>sobreEje(...p).s).sort((a,b)=>a-b)
/** Banda paralela al canal entre dos distancias al eje, partida en cuadros. */
function* banda(s0,s1,w0,w1){
 const s=[s0,...cortesS.filter(v=>v>s0+.5&&v<s1-.5),s1].map(perfil)
 for(let i=1;i<s.length;i++)yield [P(s[i-1],w0),P(s[i-1],w1),P(s[i],w1),P(s[i],w0)]
}
const S=(x)=>{let i=0;while(i<eje.length-2&&x<eje[i+1][0])i++;return largos[i]+(largos[i+1]-largos[i])*(eje[i][0]-x)/(eje[i][0]-eje[i+1][0])}
// [desde x, hasta x, w0, w1, color]: norte positivo. Junto a la 188D el andén es más angosto porque pasa la calle.
const N=BOCA+.3,andenes=[
 [-2410.7,-2537,N,ANDEN,LOSA],[-2537,-2562,N,ANDEN,ROJO],[-2562,-2716,N,ANDEN,LOSA],[-2716,-2792,N,ANDEN,ROJO],[-2792,-3277.5,N,ANDEN,LOSA],
 [-2410.7,-2545,-N,-6.3,LOSA],[-2410.7,-2545,-6.3,-ANDEN,ROJO],[-2545,-2561,-N,-5.8,ROJO],[-2561,-2592,-N,-4.7,LOSA],[-2561,-2592,-4.7,-5.8,ROJO],
 [-2592,-2716,-N,-ANDEN,ROJO],[-2716,-3120,-N,-6.3,LOSA],[-2716,-3120,-6.3,-ANDEN,ROJO],[-3120,-3165,-N,-ANDEN,ROJO],[-3165,-3277.5,-N,-5.2,LOSA],[-3165,-3277.5,-5.2,-ANDEN,ROJO]
].map(([a,b,...r])=>[S(a),S(b),...r])
// ---------- Parque de la cancha ----------
const cancha=[[-2535.8,-9761.7],[-2519.6,-9768.1],[-2510.2,-9743.2],[-2526.8,-9736.9]]
const copas=[[-2542.7,-9768.9,12],[-2539.6,-9774.7,13],[-2533.9,-9775.3,12],[-2528.1,-9775.8,14],[-2522.4,-9776.4,12],[-2516.2,-9777.2,13],[-2509.7,-9775.1,12],[-2543.5,-9762.5,11],[-2542,-9754.8,12],[-2539.1,-9747.9,11],[-2515.2,-9772,12]]
const carpa=[-2546.4,-9758.8],juegos=[-2509.5,-9760.5],canecas=[[-2552.6,-9780],[-2559.6,-9793.4],[-2482.2,-9788.6]]
const lamparas=Array.from({length:30},(_,i)=>[perfil(12+i*33),-5.2]).filter(([p])=>puentes.every(q=>hypot(p[0]-q[0],p[1]-q[1])>4)).map(([p,w])=>[...P(p,w),p])
const postes=[];for(let s=S(-2414);s<S(-2700);s+=4.2){const p=perfil(s),q=P(p,ANDEN+.35);if(abs(q[0]+2557)>3.4)postes.push([...q,p])}
const reja=lados(horario(cancha))
// ---------- Datos de la cuadra ----------
export function arboladoOnce(id,d){
 if(!celdasCanal.includes(id)||d.canalNovena)return
 d.canalNovena=true
 const cerca=(r,m)=>r.every(p=>sobreEje(...p).d<m)
 d[2]=d[2].filter(z=>!((z[0]===3||z[0]===9)&&cerca(z[1],4)||z[0]===9&&z[1].length===2&&hypot(z[1][0][0]-eje.at(-1)[0],z[1][0][1]-eje.at(-1)[1])<1))
 for(const z of d[2]){
  // Los senderos de las orillas, al medio de cada andén; el prado, hasta el borde del andén.
  if(z[0]===6&&z[1].length>1&&cerca(z[1],9.5)&&z[1].every(p=>sobreEje(...p).d>2.4)&&hypot(z[1][0][0]-z[1].at(-1)[0],z[1][0][1]-z[1].at(-1)[1])>20)z[1]=z[1].map(p=>{const q=sobreEje(...p),e=perfil(q.s);return P(e,(q.w>0?1:-1)*(q.w<0&&p[0]<-2543&&p[0]>-2594?4.6:5.4))})
  if(z[0]===1)for(const p of z[1]){const q=sobreEje(...p);if(q.w>0&&q.d<13.5&&q.s>.1&&q.s<TOTAL-.1)[p[0],p[1]]=P(perfil(q.s),ANDEN)}
 }
 // Agua con su hondura: no se camina, salvo por los puentes.
 let s=0;for(const h of [...pasos,null]){
  const f=h===null?TOTAL:h-MEDIO
  for(const q of banda(s,f,-BOCA,BOCA))if(celdaDe(q[0].map((v,i)=>(v+q[2][i])/2))===id)d[2].push([3,q,'canal'])
  s=h+MEDIO
 }
 if(id==='-10_-38'){
  d[2].push([1,[[-2533.1,-9805.4],[-2462.1,-9814],[-2432,-9822],...[-2432,-2463,-2531].map(x=>P(perfil(S(x)),ANDEN))]])
  for(const c of copas)if(d[3].every(q=>hypot(q[0]-c[0],q[1]-c[1])>3))d[3].push([...c,5])
 }
 d[3]=d[3].filter(([x,z])=>sobreEje(x,z).d>BOCA+.5)
}
export function obstaculosFerroviarios(id,rect){
 const barra=(a,b,g)=>{if(celdaDe([(a[0]+b[0])/2,(a[1]+b[1])/2])===id)rect((a[0]+b[0])/2,(a[1]+b[1])/2,hypot(b[0]-a[0],b[1]-a[1]),g,atan2(b[1]-a[1],b[0]-a[0]))}
 for(const s of pasos)for(const m of [-1,1]){const p=perfil(s+m*MEDIO);barra(P(p,-BOCA-.4),P(p,BOCA+.4),.12)}
 for(const [i,e] of reja.entries()){const puerta=i===puertaDe;barra(e.a,puerta?desde(e,e.largo/2-1.1):e.q,.12);if(puerta)barra(desde(e,e.largo/2+1.1),e.q,.12)}
 for(const [x,z] of lamparas)if(celdaDe([x,z])===id)rect(x,z,.3,.3,0)
 for(const [x,z] of canecas)if(celdaDe([x,z])===id)rect(x,z,1,.5,0)
}
// La puerta de la cancha da al canal.
const puertaDe=reja.reduce((m,e,i)=>e.a[1]+e.q[1]<reja[m].a[1]+reja[m].q[1]?i:m,0)
// ---------- Casas que dan al canal y a la calle ----------
const PISO=2.6
// v: ventanas por piso; franja: color de las placas; bajo: [color del primer piso, [ancho relativo, tipo]…]
const casas={
 2214688287:{pisos:3,muro:'#dfcfaa',franja:'#ecdfbf',marco:'#d9d6cc',v:2,obra:'#d08560',bajo:['#4f9bc9',['reja','reja']],tienda:'TIENDA',esquina:true},
 2214688286:{pisos:3,muro:'#cf8767',tela:LAD,franja:'#8d8a86',marco:'#e6e4dd',v:2,bajo:['#cf8767',['puerta','garaje']],aviso:'SE VENDE',lona:true},
 2214688285:{pisos:3,muro:'#8f5548',tela:LAD,franja:'#e4e1da',marco:'#f0eee8',v:2,ancha:true,bajo:['#8f5548',['puerta','garaje']],baranda:true},
 2214688284:{pisos:4,muro:'#b5745f',tela:LAD,franja:'#8fc02f',marco:'#5b3b30',v:2,bajo:['#c56f55',['ventana','portón','portón']],atico:true},
 2214688283:{pisos:3,muro:'#d9bf7e',franja:'#8a3d33',marco:'#7d3a31',v:2,bajo:['#a8957e',['garaje','puerta']],clara:'#d8cfa6',balcon:true},
 2214688269:{pisos:5,muro:'#e3d3a0',franja:'#8fcfc4',marco:'#8fcfc4',v:2,bajo:['#d9c99b',['reja','puerta','reja']]},
 2214688273:{pisos:5,muro:'#c97f60',tela:LAD,franja:'#d9d4c8',marco:'#e9e7e0',v:2,ancha:true,bajo:['#c97f60',['local','reja']],aviso:'LAVASECO'},
 2214688272:{pisos:3,muro:'#5f86a8',franja:'#d6d3ca',marco:'#e9e7e0',v:2,bajo:['#9c9a92',['garaje','puerta']]},
 2214688270:{pisos:3,muro:'#8d5a4c',tela:LAD,franja:'#e4e1da',marco:'#d9d2bd',v:3,ancha:true,bajo:['#8d5a4c',['reja','garaje','puerta','garaje']]},
 // Salón amarillo del parque.
 2214688261:{pisos:1,muro:'#e6b73c',franja:'#d49a2e',marco:'#6a4a2c',v:2,bajo:['#e6b73c',['ventana','puerta','ventana']],esquina:true,pintada:true}
}
export const sustituye=id=>!!casas[id]
const eCaja=(k,e,u,v,y,h,o,c)=>{ // saliente: frente, tapa y testeros
 k.paño(e,u,v,y,h,c,'solid',o);if(k.n<2)return
 const a=desde(e,u),q=desde(e,v),A=desde(e,u,o),Q=desde(e,v,o),f=(p,c2)=>k.b.face('solid',p,c2)
 f([k.punto(A,y+h),k.punto(a,y+h),k.punto(q,y+h),k.punto(Q,y+h)].reverse(),c);f([k.punto(A,y),k.punto(a,y),k.punto(q,y),k.punto(Q,y)],'#6d6a64')
}
function hueco(k,e,u,v,y,tipo,c){
 const n=k.n,W=v-u,p=(a,b,q,h,col,m='solid',o=.05)=>k.paño(e,a,b,q,h,col,m,o)
 if(tipo==='ventana'||tipo==='reja'){
  const a=u+W*.14,b=v-W*.14;p(a-.06,b+.06,y+.8,1.36,c.marco,'solid',.03);p(a,b,y+.86,1.24,vidrio,n?'glass':'solid')
  if(n===2&&tipo==='reja'){for(let s=a+.08;s<b;s+=.17)p(s,s+.03,y+.84,1.28,'#eceae4','solid',.1);for(const h of [.84,1.45,2.08])p(a,b,y+h,.04,'#eceae4','solid',.105)}
  return
 }
 if(tipo==='local'){p(u+.15,v-.15,y+.05,2.25,'#2d3a36','solid',.03);if(n===2){p(u+.15,v-.15,y+.05,.95,'#e4e6e2','solid',.05);p(u+.15,v-.15,y+1,.08,'#1f6b52','solid',.07);p(u+.15,v-.15,y+2,.3,'#dfddd6','solid',.06)}return}
 const claro=tipo==='portón'?'#5a3428':c.clara??'#ecebe6',a=u+W*.08,b=v-W*.08;p(a,b,y+.04,2.2,claro)
 if(n<2)return
 const hojas=max(1,round((b-a)/.8)),w=(b-a)/hojas
 for(let i=0;i<hojas;i++){p(a+i*w+.1,a+(i+1)*w-.1,y+1.45,.5,'#39434a','glass',.07);for(const s of [.32,.5,.68])p(a+(i+s)*w-.012,a+(i+s)*w+.012,y+1.45,.5,claro,'solid',.085);if(i)p(a+i*w-.015,a+i*w+.015,y+.04,2.2,'#a9a69d','solid',.07)}
}
function letras(k,e,u,v,y,h,t,fondo,color){tablero({n:k.n,b:k.b,P:(s,q,o)=>k.punto(desde(e,s,o),q)},u,v,y,h,.06,t,[fondo,color])}
function* casa(k,p){
 const c=casas[p[0]],q=horario(p[3]),y=min(...q.map(a=>k.altura(...a))),n=k.n,H=c.pisos*PISO+(c.pisos===1?.5:0),caras=lados(q),frentes=caras.filter(e=>{const z=-e.ux,x=e.uz;return e.largo>2.2&&(z<-.75||c.esquina&&x>.75||c.pintada)})
 const principal=frentes.reduce((m,e)=>!m||-e.ux<-m.ux?e:m,null)
 for(const e of caras){
  const L=e.largo
  if(!frentes.includes(e)){k.paño(e,0,L,y-.4,H+.9,c.pintada?c.muro:'#d9916c',n===2&&!c.pintada?LAD:'solid');continue}
  k.paño(e,0,L,y-.4,PISO+.4,c.bajo[0],c.tela&&n===2&&c.bajo[0]===c.muro?LAD:'solid')
  if(c.pisos>1)k.paño(e,0,L,y+PISO,H-PISO+(c.baranda||c.lona?.1:.5),c.muro,n===2?c.tela??'solid':'solid')
  else k.paño(e,0,L,y+PISO,H-PISO,c.muro)
  // Primer piso: huecos repartidos según su ancho.
  const pesos=c.bajo[1].map(t=>t==='garaje'?2.3:t==='local'?2.6:t==='puerta'||t==='portón'?.95:1.5),veces=max(1,round(L/(pesos.reduce((a,b)=>a+b)*1.35))),U=pesos.reduce((a,b)=>a+b)*veces;let u=.15
  for(let r=0;r<veces;r++)for(const [i,t] of c.bajo[1].entries()){const w=pesos[i]*(L-.3)/U;hueco(k,e,u,u+w,y,t,c);u+=w}
  for(let i=1;i<c.pisos;i++){
   const Y=y+i*PISO,m=max(1,round(c.v*L/5.2))
   eCaja(k,e,0,L,Y-.14,.26,.09,c.franja)
   for(let j=0;j<m;j++){
    const w=L/m,a=(j+(c.ancha?.1:.2))*w,b=(j+(c.ancha?.9:.8))*w
    if(!n){k.paño(e,a,b,Y+.75,1.4,'#6d777c','solid',.04);continue}
    k.paño(e,a-.06,b+.06,Y+.68,1.54,c.marco,'solid',.035);k.paño(e,a,b,Y+.75,1.4,n===2?vidrio:'#6d777c',n===2?'glass':'solid',.055)
    if(n===2){for(const t of c.ancha?[.33,.67]:[.5])k.paño(e,a+(b-a)*t-.025,a+(b-a)*t+.025,Y+.75,1.4,c.marco,'solid',.07);k.paño(e,a,b,Y+1.72,.045,c.marco,'solid',.07);if((i+j)%2)k.paño(e,a+.05,a+(b-a)*.42,Y+.8,1.3,'#d8d3c6','solid',.05)}
   }
   yield
  }
  if(c.obra){ // Último piso sin pañetar, con teja sobre cerchas.
   k.paño(e,0,L,y+H,1.7,c.obra,n===2?LAD:'solid',.01)
   if(n)for(let j=0,m=max(1,round(L/3));j<m;j++)k.paño(e,(j+.25)*L/m,(j+.75)*L/m,y+H+.35,1.1,'#3b4449','solid',.04)
  }
  if(c.atico){k.paño(e,0,L,y+H,2.1,c.muro,n===2?c.tela:'solid');if(n)for(let j=0;j<4;j++)k.paño(e,L*(.06+j*.225),L*(.06+j*.225+.2),y+H+.5,1.35,'#56636a','glass',.05);eCaja(k,e,0,L,y+H+2.1,.14,.25,'#b9b8b3')}
  if(c.baranda&&n===2){for(let s=.1;s<L;s+=.25)k.paño(e,s,s+.025,y+H+.1,.9,'#8f9597','solid',.02);k.paño(e,0,L,y+H+1,.05,'#8f9597','solid',.02)}
  if(e!==principal&&!c.tienda)continue
  if(c.aviso&&n)letras(k,e,L*(c.lona?.12:.03),L*(c.lona?.9:.62),c.lona?y+H+.1:y+PISO-.2,c.lona?.95:.85,c.aviso,c.lona?'#e9dfae':'#d9e4cf',c.lona?'#2b2b30':'#24523f')
  if(c.tienda&&n){
   letras(k,e,L*.08,min(L*.94,L*.08+4.6),y+PISO+.02,.72,c.tienda,'#1f6fb5','#ffffff')
   if(n===2)for(let j=0;j<floor(L/.62);j++)k.paño(e,.2+j*.62,.2+j*.62+.3,y+.16+j%3*.13,.26,j%4?'#8ec6e6':'#e8a33c','solid',.02)
  }
 }
 const T=H+(c.obra?1.7:c.atico?2.1:0)
 k.piso(q,c.obra?'#a7a59d':c.pintada?'#b8704f':'#a29d93',()=>y+T+(c.pisos===1?0:.02))
 // Teja translúcida de la esquina: vuela sobre las dos calles.
 if(c.obra&&n){const [x,z]=q.reduce(([u,v],a)=>[u+a[0]/q.length,v+a[1]/q.length],[0,0]),g=q.map(([a,b])=>[x+(a-x)*1.14,z+(b-z)*1.07]);k.prisma(g,y+T+.35,.12,'#8f5a48','#b9b4a6')}
 yield
}
function mural(k,p){ // Muro pintado después de las casas.
 for(const e of lados(horario(p[3])))if(-e.ux<-.75&&e.largo>5){
  const y=min(k.altura(...e.a),k.altura(...e.q)),L=e.largo;k.paño(e,0,L,y,2.6,'#22252c','solid',.06);if(k.n<2)return
  const col=['#5fae3f','#e07b2e','#8fd05a','#d9482f','#f0c83c'],m=floor(L/1.1),f=(q,c,o)=>k.b.face('solid',q.map(([u,h])=>k.punto(desde(e,u,o),y+h)).reverse(),c)
  for(let i=0;i<m;i++){const u=.4+i*(L-.8)/m,w=(L-.8)/m;f([[u,.5],[u+w*.9,.35+i%2*.3],[u+w*1.1,1.9],[u+w*.25,2.2-i%3*.2]],col[i%5],.075);f([[u+w*.3,.8],[u+w*.7,.75],[u+w*.8,1.6],[u+w*.4,1.7]],'#22252c',.085);f([[u+w*.42,1],[u+w*.62,.95],[u+w*.66,1.35],[u+w*.47,1.4]],col[(i+2)%5],.095)}
 }
}
// ---------- Canal, puentes y muebles ----------
function* cauce(b,id,n,mats,altura){
 const Q=(p,w,h)=>{const [x,z]=P(p,w);return [x,h,z]}
 for(let k=1;k<perfiles.length;k++){
  const a=perfiles[k-1],c=perfiles[k];if(celdaDe([(a[0]+c[0])/2,(a[1]+c[1])/2])!==id)continue
  const f0=cortesS[k-1],f1=cortesS[k]
  b.face(mats?.corriente?'corriente':'solid',[Q(a,PIE,HONDO),Q(c,PIE,HONDO),Q(c,-PIE,HONDO),Q(a,-PIE,HONDO)],mats?.corriente?0xffffff:0x4b5348,mats?.corriente?[f0,1,f1,1,f1,-1,f0,-1]:undefined)
  b.face('solid',[Q(a,PIE,HONDO-.05),Q(c,PIE,HONDO-.05),Q(c,-PIE,HONDO-.05),Q(a,-PIE,HONDO-.05)],0x2f322b)
  for(const r of [-1,1]){
   const cara=(p,q,w0,h0,w1,h1,col,mat='solid')=>{const f=[Q(p,r*w1,h1),Q(q,r*w1,h1),Q(q,r*w0,h0),Q(p,r*w0,h0)];if(r<0)f.reverse();b.face(mat,f,col,f.flatMap(([x,h,z])=>[(x+h)/1.6,z/1.6]))}
   cara(a,c,PIE-.15,HONDO-.1,BOCA+.02,.2,0x9b9384,'cement')
   cara(a,c,BOCA,.2,BOCA+.34,.2,0xb5b0a4,'cement');cara(a,c,BOCA+.34,.2,BOCA+.34,.02,0x8d897e)
   if(n<2)continue
   // Piedra pegada, de tonos parecidos y cantos torcidos, con maleza dispareja al pie.
   const v=ceil((f1-f0)/1.05),l=(f1-f0)/v,al=w=>HONDO-.1+(w-PIE+.15)*(.3-HONDO)/(BOCA+.17-PIE),R=(s,w,e)=>Q(perfil(min(f1,max(f0,s))),r*w,al(w)+e)
   const pega=(q,col,mat='cement')=>{if(r<0)q.reverse();b.face(mat,q,col,q.flatMap(([x,h,z])=>[(x+h)/1.6,z/1.6]))}
   for(let i=0;i<v;i++){
    const h=(i*7+k*13+(r>0?5:0))%11,s=f0+i*l,j=(h%4)*.05
    for(const [w0,w1,t] of [[1.72,2.3-j,0],[2.38,2.98-j,5]])if((h+t)%5)pega([R(s+.08+j,w1,.03),R(s+l-.1,w1+j*.6,.03),R(s+l-.05-j,w0,.03),R(s+.05,w0+j,.03)],[0x8b8373,0x958d7d,0x80786a,0x9a9282][(h+t)%4])
    const borde=q=>1.24+(abs(Math.sin(q*.83+r)+Math.sin(q*2.1)))*.24,y0=borde(s),y1=borde(s+l);pega([R(s,y0,.06),R(s+l,y1,.06),R(s+l,PIE-.1,.06),R(s,PIE-.1,.06)],[0x4d5d33,0x586638,0x475730][h%3],'solid')
   }
  }
  if(k%4===0)yield
 }
 for(const [s,r] of [[0,1],[TOTAL,-1]]){const p=perfil(s);if(celdaDe([p[0]-.1,p[1]])!==id)continue;const f=[Q(p,-BOCA,.2),Q(p,BOCA,.2),Q(p,BOCA,HONDO-.2),Q(p,-BOCA,HONDO-.2)];b.face('cement',r>0?f:[...f].reverse(),0x8b877c);b.face('cement',r>0?[...f].reverse():f,0x8b877c)}
}
function puente(k,s){
 const n=k.n,a=perfil(s-MEDIO),c=perfil(s+MEDIO),F=BOCA+.75,q=[P(a,-F),P(a,F),P(c,F),P(c,-F)],y=max(...q.map(p=>k.altura(...p)))
 k.prisma(q,y-.12,.34,'#a5a198','#b3afa5')
 if(!n)return
 for(const p of [a,c]){
  const m=5;for(let i=0;i<=m;i++){const [x,z]=P(p,-F+.1+i*(2*F-.2)/m);k.rod([x,z],[x,z],y+.2,y+1.2,.03,'#2b2d2f')}
  for(const h of [.7,1.2])k.rod(P(p,-F+.1),P(p,F-.1),y+h,y+h,.03,'#2b2d2f')
 }
}
function enrejado(k){
 const N='#25282b',n=k.n
 for(const [i,e] of reja.entries()){
  const m=round(e.largo/3.1),w=e.largo/m,y=min(k.altura(...e.a),k.altura(...e.q)),R=(u,v,h,g,r=.028)=>k.rod(desde(e,u),desde(e,v),y+h,y+g,r,N)
  for(let j=0;j<=m;j++)R(j*w,j*w,0,4.2,.055)
  for(const h of n===2?[.15,1.5,2.85,4.2]:[4.2]){if(i===puertaDe&&h<2.8){R(0,e.largo/2-1.1,h,h);R(e.largo/2+1.1,e.largo,h,h)}else R(0,e.largo,h,h)}
  if(n===2)for(let j=0;j<m;j++){if(i===puertaDe&&abs((j+.5)*w-e.largo/2)<w/2+.1)continue;R(j*w,(j+1)*w,.15+j%2*4.05,4.2-j%2*4.05,.02)}
  // Tablas azules del costado del barrio.
  if(i===(puertaDe+2)%4)for(const o of [1,-1]){const g=o>0?e:borde(e.q,e.a);k.paño(g,0,g.largo,y+.1,1.1,'#3f8fd0','solid',.03)}
 }
}
function muebles(k,s,id){
 const {b,n}=k,aqui=p=>celdaDe(p)===id,caja=(x,z,h,w,a,d,c,g=0)=>b.box('solid',c,x,h+a/2,z,w,a,d,g)
 for(const [x,z,p] of lamparas)if(aqui([x,z])){
  const y=k.altura(x,z);k.rod([x,z],[x,z],y,y+8.6,.09,'#a9a8a2')
  for(const m of [-1,1]){const q=[x+p[2]*1.7*m,z+p[3]*1.7*m];k.rod([x,z],q,y+8.5,y+8.95,.035,'#8d9092');caja(q[0],q[1],8.88,.22,.1,.62,'#5d6163',atan2(p[2],-p[3]))}
 }
 if(n<2)return
 for(const [x,z] of postes)if(aqui([x,z]))caja(x,z,0,.13,1.15,.13,'#b9b5aa')
 for(const [x,z] of canecas)if(aqui([x,z]))for(const o of [-.26,.26]){const y=k.altura(x,z);k.rod([x+o,z],[x+o,z],y+.42,y+1.1,.21,'#a7abad');k.rod([x+o,z],[x+o,z],y+1.1,y+1.2,.17,'#7d8183');k.rod([x+o*1.95,z],[x+o*1.95,z],y,y+1.25,.025,'#6b6f71')}
 if(id!=='-10_-38')return
 {const [x,z]=carpa,y=k.altura(x,z);for(const u of [-1.3,1.3])for(const v of [-1.3,1.3])k.rod([x+u,z+v],[x+u,z+v],y,y+2.2,.03,'#c9c9c5')
  const q=[[-1.45,-1.45],[1.45,-1.45],[1.45,1.45],[-1.45,1.45]].map(([u,v])=>[x+u,2.2,z+v]);for(let i=0;i<4;i++){const f=[q[i],q[(i+1)%4],[x,3.1,z]];b.face('solid',f,'#efefeb');b.face('solid',[...f].reverse(),'#c9c9c5')}
  caja(x,z,0,1.6,.75,.6,'#3a5f8a')}
 // Juegos: torre con techo, rodadero y columpio.
 {const [x,z]=juegos,y=k.altura(x,z);for(const u of [-.8,.8])for(const v of [-.8,.8])k.rod([x+u,z+v],[x+u,z+v],y,y+2.5,.06,'#d23b34')
  caja(x,z,1.15,1.7,.1,1.7,'#e2b52f');caja(x,z,2.5,1.9,.18,1.9,'#2f6fb3')
  const r=[[x+.85,1.2,z-.35],[x+.85,1.2,z+.35],[x+3,.25,z+.35],[x+3,.25,z-.35]];b.face('solid',r,'#e7c33a');b.face('solid',[...r].reverse(),'#e7c33a')
  for(const v of [2.2,5.2])for(const u of [-.8,.8])k.rod([x+u,z+v],[x,z+v],y,y+2.3,.045,'#2f6fb3')
  k.rod([x,z+2.2],[x,z+5.2],y+2.3,y+2.3,.045,'#2f6fb3');for(const v of [3.1,4.3]){for(const o of [-.2,.2])k.rod([x,z+v+o],[x,z+v+o],y+.55,y+2.3,.012,'#55595b');caja(x,z+v,.5,.22,.05,.5,'#d23b34')}}
}
export function* dibujar(b,t,n,d,altura,T,mats){
 const id=t.id;if(!celdasCanal.includes(id))return
 const k={...herramientas(b,altura,T),T,n},s=tools(b,altura,T,n),medio=q=>[(q[0][0]+q[2][0])/2,(q[0][1]+q[2][1])/2]
 yield* cauce(b,id,n,mats,altura)
 if(n)for(const [a,c,w0,w1,col] of andenes)for(const q of banda(a,c,w0,w1))if(celdaDe(medio(q))===id)yield* piso(k,s,horario(q),.19,col,'paving')
 if(n&&celdaDe(boca[0])===id)yield* piso(k,s,horario(boca),.2,ROJO,'paving')
 for(const h of pasos){const p=perfil(h);if(celdaDe(p)===id)puente(k,h)}
 yield
 // Calle 189 frente a las casas: placa de concreto entre el andén del canal y el de las fachadas.
 if(n&&id==='-10_-38')for(const q of banda(S(-2462),S(-2500),-8,-11.6))yield* piso(k,s,horario(q),.17,'#9c9a93','cement')
 if(id==='-10_-38'){if(n)enrejado(k);for(const p of d[1]){if(casas[p[0]])yield* casa(k,p);else if(p[0]===2214688274)mural(k,p)}}
 if(n)muebles(k,s,id)
 yield
}
