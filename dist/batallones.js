// Batallones y cantones: Cantón Norte, Guardia Presidencial, Batallón Caldas e Intendencia, Cantón Sur, Mantenimiento,
// Escuela de Logística y Comando Aéreo de Transporte. Son instalaciones activas: sólo muro, reja, portada, volúmenes
// genéricos, árboles, canchas y banderas, con lo que se ve desde la calle y en mapas públicos. Ningún edificio lleva
// nombre ni uso. Plantas y linderos: batallonesDatos.js (source/batallones/construir.py); rejas: source/predios/cerramientos.
import {borde,desde,entre,herramientas,horario} from './nacional.js'
import {cancha} from './predioPolicia.js'
import {tools} from './parquesSalitre.js'
import {cargarPagina} from './relieve.js'
import {aLinea,bandera,cara,cota,cubierta,dentro,mezcla,recortar} from './prediosGrandesPiezas.js'
import * as D from './batallonesDatos.js'
const {hypot,floor,max,min,round,cos,sin,PI,atan2}=Math
const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
const LAD='ladrilloFoto',PIE='concretoFoto',ladrillo='#a9573c',piedra='#cdc2a8',vidrio='#39444a',colombia=[['#e3b52c',2],['#25438c',1],['#b22a2f',1]]
// c: muro. m: material. piso: alto de cada piso. zoc: zócalo. v: ventana [ancho, alto, antepecho, módulo, marco]. banda: cinta alta.
const muros={
 cuartel:{c:'#e2ddd0',piso:3.4,zoc:[.8,'#a2654f'],v:[1.6,1.3,1,3.4,'#f0eee6']},
 blanco:{c:'#e9e8e2',piso:3.6,v:[1.5,1,1.5,3.2,'#c9ccca']},
 colonial:{c:'#eceae2',piso:3.9,zoc:[.95,'#c9b48c'],v:[1,1.9,1,3.7,'#d8d3c5']},
 ladrillo:{c:'#a9583f',m:LAD,piso:3.3,v:[2.4,.9,1.5,4.4,'#7d4433']},
 concreto:{c:'#c9c0ab',m:PIE,piso:3.7,v:[2.6,1.5,1.1,4,'#8d8877']},
 taller:{c:'#dcd8ca',piso:5.6,zoc:[1.3,'#b5a98a'],banda:[3.9,1.15]},
 iglesia:{c:'#e8e8e3',piso:6,v:[1.6,3.6,1,4.6,'#d2d4d2']},
 piedra:{c:piedra,m:PIE,piso:4,v:[2.8,1.5,1.5,4.2,'#a99f87']},
 piedraAlta:{c:piedra,m:PIE,piso:4.9},
 museo:{c:'#e8e2d2',piso:4.6,zoc:[.9,'#8f8a7c'],v:[1.1,1.9,1,3.8,'#5b4030']}
}
const techos={teja:'#a35a42',rojo:'#ad4a3c',azul:'#6d8a99',verde:'#84977a',claro:'#cfd0cb',gris:'#8f918d',plano:'#b3aea2'}

// ---------- Datos de cada celda ----------
const porCelda=new Map(),propios=new Map(),retirados=new Set()
for(const s of Object.values(D)){
 s.porCelda={}
 for(const id of s.celdas)porCelda.set(id,[...porCelda.get(id)??[],s])
 for(const e of s.edificios){if(e[1])propios.set(e[1],e);(s.porCelda[e[0]]??=[]).push(e)}
 for(const i of s.quitar)retirados.add(i)
}
export const celdasBatallones=[...porCelda.keys()]
export const sustituye=id=>propios.has(id)
export const huellasNacional=id=>propios.has(id)?[propios.get(id)[5]]:undefined
export async function prepararCelda(id){
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180))))
}
const caja=id=>{const [i,j]=id.split('_').map(Number);return [i*256-128,i*256+128,j*256-243,j*256+13]}
// Los árboles pegados al lindero son del andén o de otra vía y se respetan.
const adentro=(s,x,z)=>s.contornos.some(c=>dentro(c,x,z)),hondo=(s,x,z)=>adentro(s,x,z)&&s.contornos.every(c=>aLinea([x,z],[...c,c[0]])>9)
export function arboladoOnce(id,d){
 for(const s of porCelda.get(id)??[]){
  d[1]=d[1].filter(p=>!retirados.has(p[0]))
  if(s.suelo===null||d[2].some(z=>z[3]===s))continue
  // Las calles internas del mapa no se dibujan: adentro sólo hay prado o patio.
  for(let i=d[0].length-1;i>=0;i--)if(d[0][i][2]==='Vía de servicio'&&d[0][i][3].filter(q=>adentro(s,...q)).length*2>=d[0][i][3].length)d[0].splice(i,1)
  // De los andenes quedan sólo los tramos de afuera (aún en decímetros).
  if(d[4])d[4]=d[4].flatMap(l=>{
   const r=[];let q=[]
   for(const p of l)if(adentro(s,p[0]/10,p[1]/10)){if(q.length>1)r.push(q);q=[]}else q.push(p)
   if(q.length>1)r.push(q)
   return q.length===l.length?[l]:r
  })
  if(s.suelo){
   // Un prado continuo en vez de los retazos sueltos del mapa.
   d[2]=d[2].filter(([t,r])=>{if(!r.length||![1,2,4,6].includes(t))return true;const x=r.reduce((a,p)=>a+p[0],0)/r.length,z=r.reduce((a,p)=>a+p[1],0)/r.length;return !adentro(s,x,z)})
   for(const c of s.contornos){const r=recortar(c,caja(id));if(r.length>2)d[2].push([1,r,'mapa',s])}
   const previo=d[0].sinAnden;d[0].sinAnden=(x,z)=>previo?.(x,z)||adentro(s,x,z)
  }else d[2].push([1,[],undefined,s])
  d[3]=d[3].filter(([x,z])=>!hondo(s,x,z)&&!s.edificios.some(e=>dentro(e[5],x,z))&&!despejes.some(q=>dentro(q,x,z)))
  for(const a of s.arboles)if(celdaDe(a)===id&&!despejes.some(q=>dentro(q,...a)))d[3].push([...a])
 }
}

// ---------- Edificios ----------
// Cara de dos triángulos con las ventanas del sombreador de fachadas: la usan las que no dan a la calle y todo lo lejano.
function piel(k,g,y,H,e,pisos,semilla){
 const [w,,,mod]=e.v??[2,1,1,4.4],B=max(1,round(g.largo/mod)),u=(semilla%4*2+1)*1024+256+128,v=pisos*512+(8+(e.m===LAD?0:2))*16+.25
 const p=(s,h)=>k.punto(desde(g,s),h);k.b.face('urbano',[p(g.largo,y),p(0,y),p(0,y+H),p(g.largo,y+H)],e.c,[u+B,v,u,v,u,v+pisos,u+B,v+pisos])
}
function* edificio(k,s,[,id,muro,tono,pisos,planta,faldones]){
 const e=muros[muro],r=horario(planta),y=cota(k,r),n=k.n,H=e.piso*pisos;let hondo=0
 for(const p of r)hondo=max(hondo,y-k.altura(...p))
 for(const [i,p] of r.entries()){
  const g=borde(p,r[(i+1)%r.length]),L=g.largo;if(L<(n?.3:2.5))continue
  const calle=n===2&&s.calle.some(l=>aLinea(desde(g,L/2,1),l)<40&&aLinea(desde(g,L/2,4),l)<aLinea(desde(g,L/2),l))
  if(!calle){if(L<3)k.paño(g,0,L,y-hondo-.3,H+hondo+.3,e.c,e.m);else piel(k,g,y-hondo-.2,H+hondo+.2,e,pisos,id);continue}
  k.paño(g,0,L,y-hondo-.3,H+hondo+.3,e.c,e.m)
  if(e.zoc)k.paño(g,0,L,y-hondo-.3,e.zoc[0]+hondo+.3,e.zoc[1],'solid',.04)
  if(e.banda){for(let u=.4;u<L-1;u+=12)k.paño(g,u,min(L-.4,u+11.6),y+e.banda[0],e.banda[1],vidrio,'glass',.05)}
  if(e.v&&L>2.6){
   const [w,h,a,m,marco]=e.v,c=max(1,floor((L-.6)/m)),paso=L/c
   for(let f=0;f<pisos;f++)for(let j=0;j<c;j++){
    const u=(j+.5)*paso,b=y+f*e.piso+a
    k.paño(g,u-w/2-.12,u+w/2+.12,b-.12,h+.24,marco,'solid',.05);k.paño(g,u-w/2,u+w/2,b,h,vidrio,'glass',.08)
    if(j%16===15)yield
   }
  }
 }
 const c=techos[tono],plano=tono==='plano'||!n&&tono!=='teja'&&tono!=='rojo'
 // Los techos anchos son más tendidos: ninguno sube más de 3,4 m.
 const medio=max(...faldones.map(q=>min(hypot(q[1][0]-q[0][0],q[1][1]-q[0][1]),hypot(q[2][0]-q[1][0],q[2][1]-q[1][1]))))/2
 // El cielo raso del alero sólo se ve de cerca.
 yield* cubierta(n===2?k:{...k,n:0},{techo:plano?'plano':tono==='teja'||tono==='rojo'?'agua':'dos',tc:c,c:e.c,m:e.m,al:min(tono==='teja'||tono==='rojo'?.38:.16,3.4/medio),alero:mezcla(c,'#40403c',.45)},r,faldones,y+H,[])
}

// ---------- Frentes ----------
const R=(x,z,f,w,l)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[x+cos(f)*a*w/2-sin(f)*b*l/2,z+sin(f)*a*w/2+cos(f)*b*l/2])
// Viga de ladrillo que cierra por arriba los vanos de la reja: Séptima, Calle 21 y Carrera 46.
const vigas=[[[1249.6,-1597],[1256.6,-1417],[1267.6,-1220]],[[-2691.6,6951],[-2679.6,6881],[-2661,6780],[-2335,6887.6]],[[-2335,6888],[-2357.6,6989],[-2399.6,7183],[-2414.6,7199.6]],[[-2418.6,7230.4],[-2411.6,7238],[-2426.4,7309]]]
// Torres cilíndricas de la fachada de la Carrera 8.
const cilindros=[[1605.4,9536.4,2.2,12],[1601.2,9594,1.9,9.4]]
export const plazoleta46=[[-2398.4,7184.6],[-2415.3,7201],[-2419.3,7229.2],[-2410.6,7238],[-2402.6,7236]]
const despejes=[plazoleta46,[[1296,-1653],[1330,-1653],[1330,-1636],[1296,-1636]],R(-250,16127,.5,14,16),R(-2724,7152,.2,14,16)]
// Portada de la Carrera 46: losa clara en voladizo sobre dos cuerpos de ladrillo, a los lados del acceso.
const P46=[-2423.6,7214.6],f46=.172
export const cuerpos46=[R(...R(P46[0],P46[1],f46,0,17.6)[0],f46,8,7.6),R(...R(P46[0],P46[1],f46,0,17.6)[2],f46,8,7.6)]
function* portada46(k){
 const y=k.altura(...P46)+.1,n=k.n
 for(const q of cuerpos46){k.prisma(q,y-.6,4.9,'#c08d6b','#a9a396',LAD);if(n===2)for(const i of [0,1,2,3]){const g=borde(horario(q)[i],horario(q)[(i+1)%4]);k.paño(g,.7,g.largo-.7,y+1.1,1.5,vidrio,'glass',.05)}}
 k.prisma(R(...P46,f46,14,28),y+4.9,.95,'#e6e3da','#d3d0c6');yield
 if(!n)return
 for(const s of [-1,1]){const q=R(P46[0],P46[1],f46,12,1)[s<0?0:1];k.rod(q,q,y-.3,y+4.9,.32,'#bdb9ae')}
}
// Entrada de la Carrera 7 con Calle 106: machones blancos, sardinel amarillo, tablero negro sin letras y marquesina curva.
function* portada7(k){
 const n=k.n,y=k.altura(1302,-1638)+.1
 if(n)for(const z of [-1650.6,-1636.4])k.prisma(R(1300.2,z,0,.7,.7),y-.4,3,'#ecebe6','#dcdad3')
 if(n===2){
  k.prisma(R(1304.6,-1637.6,.05,.3,4.2),y+.75,1.15,'#23272a');for(const s of [-1,1])k.prisma(R(1304.6,-1637.6+s*1.5,.05,.4,.5),y-.3,1.1,'#2c3033')
  k.prisma(R(1311,-1651.4,.02,20,.35),y-.3,.75,'#d8b02f')
 }
 // Marquesina del ingreso a pie: medio cañón gris sobre columnas blancas.
 const N=n===2?8:4,c=t=>PI*t/N;if(!n)return
 for(let i=0;i<N;i++){const P=(t,z)=>k.punto([1311-2.1*cos(c(t)),z],y+2.7+.8*sin(c(t))),q=[P(i,-1634),P(i+1,-1634),P(i+1,-1622),P(i,-1622)];cara(k,q.slice(),'#b9bcba',[0,1,0]);if(n===2)cara(k,q.slice(),'#8f9391',[0,-1,0])}
 for(const x of [1309,1313])for(const z of [-1633,-1623])k.rod([x,z],[x,z],y-.3,y+2.75,.12,'#e8e7e1')
 yield
}
// Campanario de la iglesia de la Séptima: dos láminas blancas que se cierran en punta, con tres travesaños.
const campanario=[1243,-1457]
function* espadana(k){
 const [x,z]=campanario,y=k.altura(x,z),n=k.n,N=n===2?9:n?5:3,A=t=>2.6*Math.sqrt(1-t),H=16
 for(const s of [-1,1])for(let i=0;i<N;i++){
  const a=i/N,b=(i+1)/N,ga=(1-a)*.5+.25,q=[A(a),A(b)],r=[max(0,A(a)-.95),max(0,A(b)-.95)],P=(v,h,d)=>k.punto([x+d,z+s*v],y+h*H-(h?0:.4))
  for(const d of [-ga,ga])cara(k,[P(r[0],a,d),P(q[0],a,d),P(q[1],b,d),P(r[1],b,d)],'#e9ebea',[d,0,0])
  cara(k,[P(q[0],a,-ga),P(q[0],a,ga),P(q[1],b,ga),P(q[1],b,-ga)],'#dcdfde',[0,.2,s])
  if(n)cara(k,[P(r[0],a,-ga),P(r[0],a,ga),P(r[1],b,ga),P(r[1],b,-ga)],'#c4c8c8',[0,0,-s])
 }
 if(n)for(const h of [.28,.45,.6]){const v=A(h);k.rod([x,z-v+.4],[x,z+v-.4],y+h*H,y+h*H,.1,'#cfd3d3')}
 yield
}
function* torres(k,id){
 const M=k.n===2?16:8
 for(const [x,z,r,h] of cilindros)if(celdaDe([x,z])===id){k.prisma(Array.from({length:M},(_,i)=>[x+r*cos(2*PI*i/M),z+r*sin(2*PI*i/M)]),k.altura(x,z)-.4,h,piedra,'#b3aea2',PIE);yield}
}
export function murosInstitucionales(id,poner){
 const pon=(x,z,w,l,f=0)=>{if(celdaDe([x,z])===id)poner(x,z,w,l,f)}
 for(const s of porCelda.get(id)??[])for(const e of s.porCelda[id]??[])if(!e[1]){const q=e[5],g=borde(q[0],q[1]);pon(...entre(q[0],q[2],.5),g.largo,hypot(q[2][0]-q[1][0],q[2][1]-q[1][1]),atan2(g.uz,g.ux))}
 for(const q of cuerpos46)pon(...entre(q[0],q[2],.5),8,7.6,f46)
 for(const z of [-1650.6,-1636.4])pon(1300.2,z,.7,.7)
 pon(1304.6,-1637.6,.4,4.2,.05);for(const s of [-1,1])pon(campanario[0],campanario[1]+s*2.1,1.4,1)
 for(const [x,z,r] of cilindros)pon(x,z,r*1.7,r*1.7)
}
const banderas=[[1229,-1291,9],[1579,9470,9],[-2452,7246,10],[-279,16161,9]]
export function* dibujar(b,t,n,d,altura,T){
 const {id}=t,suelo=tools(b,altura,T,n),k={...herramientas(b,altura,T),n,T},L=caja(id)
 for(const s of porCelda.get(id)??[]){
  for(const e of s.porCelda[id]??[]){yield* edificio(k,s,e);yield}
  if(n)for(const [tipo,q] of s.canchas)if(celdaDe(entre(q[0],q[2],.5))===id&&tipo!=='prado'){if(n===2)yield* cancha(suelo,[tipo==='arcilla'?tipo:'asfalto',q]);else suelo.ground(q,.2,tipo==='arcilla'?'#b0603f':'#7d8486','solid')}
 }
 if(id===celdaDe(P46))yield* portada46(k)
 if(id===celdaDe([1302,-1638]))yield* portada7(k)
 if(id===celdaDe(campanario))yield* espadana(k)
 yield* torres(k,id)
 if(n)for(const [x,z,h] of banderas)if(celdaDe([x,z])===id)bandera(k,[x,z],h,colombia)
 if(n===2){
  if(celdaDe([-2408,7212])===id)suelo.ground(plazoleta46,.17,'#b9b4a8','pavers',true)
  // Un tablón cada seis metros, partido por celda para no repetirlo.
  for(const l of vigas)for(let i=1;i<l.length;i++){
   const g=borde(l[i-1],l[i]),M=Math.ceil(g.largo/6)
   for(let j=0;j<M;j++){
    const u=g.largo*j/M,v=g.largo*(j+1)/M,a=desde(g,u),e=desde(g,v),m=entre(a,e,.5);if(celdaDe(m)!==id)continue
    const P=(p,s,h)=>k.punto([p[0]+g.uz*s,p[1]-g.ux*s],altura(...p)+h)
    for(const s of [-.19,.19])cara(k,[P(a,s,2.42),P(e,s,2.42),P(e,s,2.8),P(a,s,2.8)],ladrillo,[g.uz*s,0,-g.ux*s],LAD)
    cara(k,[P(a,-.19,2.8),P(e,-.19,2.8),P(e,.19,2.8),P(a,.19,2.8)],'#b9b2a4',[0,1,0]);cara(k,[P(a,-.19,2.42),P(e,-.19,2.42),P(e,.19,2.42),P(a,.19,2.42)],'#8a4a35',[0,-1,0])
    if(j%8===7)yield
   }
  }
 }
}
