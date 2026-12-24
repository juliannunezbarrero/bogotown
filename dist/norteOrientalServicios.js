// Codabas, Terminal Satélite del Norte y Club Militar Casamata, éste sólo en lo que se ve desde la Calle 192. Datos en
// norteOrientalServiciosDatos.js; rejas en source/norteOriental/rejas.mjs.
import {borde,centro,desde,entre,herramientas,recta} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {cargarPagina} from './relieve.js'
import {instanciarAutos} from './autosQuietos.js'
import {autoReal} from './autosReales.js'
import {arrume} from './casasCalle.js'
import {piso} from './norteOriental.js'
import {sede,cara,caja,celdaDe,dentro,dibujarLote,franjas,frase,mover,placa} from './almacenesMarcas.js'
import {predios,pisosDe,modulos,carpa,cubiertas,plazasDuras,arcilla,lotes,buses,puestos} from './norteOrientalServiciosDatos.js'
const {min,max,round,floor,hypot,atan2,cos,sin,PI}=Math
const LAD='ladrilloFoto',ladrillo='#b4684c',azul='#27459c',oscuro='#3b4246',blanco='#e9ebea',acero='#7d8588'
export const parqueaderos=lotes
const S=sede({predios,pisos:pisosDe,lotes,nombre:'serviciosNorte',quitar:plazasDuras.map(([p])=>p),
 otras:[...new Set([carpa.o,[-3713.4,-9721.5],[-3710,-9660],[-3660,-9720],...puestos,...buses,...arcilla.map(centro)].map(celdaDe))]})
export const celdasServicios=S.celdas,sustituye=S.sustituye
export function arboladoOnce(id,d){
 S.arboladoOnce(id,d)
 // La arcilla la pinta este módulo: sin la zona, canchas.js tampoco dibuja la suya.
 if(id==='-12_-39')d[2]=d[2].filter(([t,r])=>t!==4||!arcilla.some(q=>dentro(q,...centro(r))))
}
export async function prepararCelda(id){
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180).catch(()=>{}))))
}
const nivelDe=(k,p)=>k.altura(...p)+.18,pieDe=(k,p)=>min(...p.map(q=>k.altura(...q)))-.4
/** Un módulo de Codabas: ladrillo, alero azul, puertas azules abajo y ventanas corridas arriba. */
function* modulo(k,id){
 const p=predios[id],c=centro(p),y=nivelDe(k,c),pie=pieDe(k,p)-y,H=6.8
 caja(k,p,y+pie,H-pie,ladrillo,'#d5d8d5',LAD);yield* franjas(k,p,y+H+.03,k.n===2?9:4,.5,'#b9bdb9')
 for(const [a,b,largo] of [[p[0],p[1],1],[p[2],p[3],1],[p[1],p[2],0],[p[3],p[0],0]]){
  const f=cara(k,a,b,c,y),W=f.W;f.paño(0,W,3.1,3.6,azul,.1);if(!k.n)continue
  if(largo){f.caja(W/2,.55,W,1.1,3.5,3.66,'#b9b4a8');const m=round(W/5),g=W/m
   if(k.n<2){f.paño(1,W-1,4.6,5.9,oscuro,.05);f.paño(1,W-1,.1,2.8,'#4f5c86',.05);yield;continue}
   for(let i=0;i<m;i++){
    const u=i*g,abre=(i*7+id)%5<2;f.vidrio(u+1,u+g-1,4.5,6,.05,oscuro);f.paño(u+g/2-.04,u+g/2+.04,4.5,6,'#23282b',.08)
    if(i%4===3){f.vidrio(u+1.2,u+3.2,1,2.6,.05,oscuro);continue}
    f.paño(u+.7,u+g-.9,0,2.95,abre?'#1f2224':'#2b4fa8',.06);if(!abre){for(const h of [.75,1.5,2.25])f.paño(u+.7,u+g-.9,h,h+.05,'#23418c',.08)}else f.paño(u+.7,u+g-.9,2.55,2.95,'#2b4fa8',.1)
    if(i%5===4)yield
   }
  }else{f.vidrio(W*.2,W*.42,4.4,6,.05,oscuro);f.vidrio(W*.58,W*.8,4.4,6,.05,oscuro);f.paño(W*.44,W*.56,0,2.9,'#1f2224',.06)}
 }
}
const dibujos={
 ...Object.fromEntries(modulos.map(id=>[id,k=>modulo(k,id)])),
 *2216248883(k){
  const p=predios[2216248883],c=centro(p),y=nivelDe(k,c),pie=pieDe(k,p)-y;caja(k,p,y+pie,4.6-pie,ladrillo,'#dfe2df',LAD);yield;if(!k.n)return
  for(const [a,b] of [[p[0],p[5]],[p[1],p[2]]]){const f=cara(k,a,b,c,y),m=round(f.W/6);f.paño(0,f.W,3.6,4,azul,.08);if(k.n===2)for(let i=0;i<m;i++)f.paño(i*f.W/m+1,(i+1)*f.W/m-1.4,0,2.9,i%3?'#2b4fa8':'#1f2224',.06);yield}
 },
 // ---------- Terminal Satélite ----------
 *2999250010(k){
  const p=predios[2999250010],c=centro(p),y=nivelDe(k,c),pie=pieDe(k,p)-y;caja(k,p,y+pie,3.2-pie,blanco,'#c9cdcb')
  if(k.n){const f=cara(k,p[0],p[1],c,y);f.vidrio(1,f.W-1,1,2.4,.05,oscuro);const g=cara(k,p[0],p[3],c,y);g.vidrio(4,10,.9,2.4,.05,oscuro);g.paño(14,18,0,2.5,'#2b3033',.05)}yield
 },
 *2212967940(k){const p=predios[2212967940],y=nivelDe(k,centro(p));caja(k,p,pieDe(k,p),y+4.4-pieDe(k,p),'#cfd3d3','#2b56b0');const f=cara(k,p[1],p[2],centro(p),y);if(k.n)f.paño(3,8,0,3.4,'#5c6568',.05);yield},
 // ---------- Casamata: portería de dos pisos que cruza la vía ----------
 *2213852683(k){if(!k.n)return;const p=predios[2213852683],y=nivelDe(k,centro(p));caja(k,p,pieDe(k,p),y+3.9-pieDe(k,p),'#c9c4b6');yield},
 *2213852684(k){
  const p=predios[2213852684],y=nivelDe(k,[-3000,-10108]);caja(k,p,pieDe(k,p),y+8.2-pieDe(k,p),'#bdbbb2','#a5a59d');if(!k.n)return
  const A=[-3007.4,-10103.2],B=[-2993.8,-10110],e=borde(A,B),q=[A,B,desde(e,e.largo,11.6),desde(e,0,11.6)];caja(k,q,y+3.9,3.9,'#dcdbd4','#b9b9b2');yield
  const f=cara(k,A,B,centro(q),y),W=f.W
  f.paño(3.4,W-3.4,4.5,7.3,'#8b8f8c',.05);for(const u of [1.7,W-1.7]){f.paño(u-1.25,u+1.25,3.7,8,'#c2323a',.16)}
  if(k.n===2)for(let h=4.7;h<7.3;h+=.32)f.paño(3.4,W-3.4,h,h+.14,'#d6d5ce',.1)
  const g=cara(k,p[0],p[3],centro(p),y);g.vidrio(1.2,4,.8,7,.05,'#4a6068');if(k.n===2)for(const h of [2.2,3.8,5.4])g.paño(1.2,4,h,h+.14,'#c9c8c1',.08);yield
 }
}
// Tótem de la Terminal: la T partida y el nombre de abajo hacia arriba en dos renglones.
const alzar=l=>l.map(([c,p,z])=>[c,p.map(([x,y])=>[-y,x]),z])
const letreroTerminal=n=>[
 placa('#dfe3e4',-1,1,0,8.4),
 ...(n===2?[...['#8fb4d8'].flatMap(c=>[placa(c,-.5,.5,7.62,7.8,1),[c,[[-.12,6.72],[.1,6.72],[.22,7.62],[0,7.62]],1],placa(c,-.42,.36,6.5,6.7,1)]),
  ...mover(alzar(frase('Terminal','#3b62a5',{w:.34,x:.34,g:.085,aire:.04})),-.22,2.1,1,1),...mover(alzar(frase('Satelite del Norte','#3b62a5',{w:.34,x:.34,g:.085,aire:.04})),.56,3.25,1,1),['#3b62a5',[[-.02,1.78],[.1,1.9],[.05,1.98],[-.07,1.86]],1]]:n?[placa('#3b62a5',-.62,.56,.6,5.6,1)]:[])]
export const letreros={terminal:letreroTerminal}
/** Carpa de un mástil: seis paños que caen del pico a las puntas, con el borde recogido. */
function* carpaTerminal(k){
 const {o,h,puntas}=carpa,y=nivelDe(k,o),n=puntas.length,T=k.punto(o,y+h),tono=['#b9b0a2','#a79e90']
 for(let i=0;i<n;i++){
  const a=puntas[i],b=puntas[(i+1)%n],m=entre(entre(a,b,.5),o,.14),A=k.punto(a,y+a[2]),B=k.punto(b,y+b[2]),M=k.punto(m,y+4.6)
  // Media altura hundida: la lona baja en curva.
  const s=k.n?.42:0,P=(q,z)=>k.punto(entre(o,q,s),y+z),Pa=P(a,5.7),Pb=P(b,5.7),Pm=P(m,6.2)
  if(k.n){for(const [q,w,e] of [[Pa,Pm,0],[Pm,Pb,1]])k.b.face('solid',[T,q,w],tono[e]);k.b.face('solid',[Pa,A,M,Pm],tono[0]);k.b.face('solid',[Pm,M,B,Pb],tono[1]);k.rod(a,a,k.altura(a[0],a[1]),y+a[2]+.3,.1,acero)}
  else k.b.face('solid',[T,A,B],tono[i%2])
 }
 yield;if(k.n)k.rod(o,o,y-.3,y+h+.6,.17,'#c3c7c8')
}
function* techos(k,id){
 for(const [a,b,w,h,c] of cubiertas){
  const e=borde(a,b);if(celdaDe(entre(a,b,.5))!==id)continue
  const q=[a,b,desde(e,e.largo,-w),desde(e,0,-w)],y=max(...q.map(p=>k.altura(...p)))+h;caja(k,q,y,.22,'#5c6468',c);yield
  if(k.n<2)continue
  const m=round(e.largo/8);for(let i=0;i<=m;i++){const s=.4+(e.largo-.8)*i/m;for(const t of Math.abs(w)>5?[.14,.86]:[.86]){const p=desde(e,s,-w*t);k.rod(p,p,k.altura(...p)-.2,y,.11,'#4b5357')}if(i<m&&Math.abs(w)>5)k.rod(desde(e,s,-w*.5),desde(e,s,-w*.5),y+.2,y+.24,.05,c)}yield
 }
}
function* canchas(k,s){
 if(!k.n){yield* piso(k,s,[[-3106,-10077],[-3090,-10041],[-3003,-10080],[-3018,-10115]],.19,'#bd6a42','solid');return}
 for(const [i,q] of arcilla.entries()){
  yield* piso(k,s,q,.19,i%2?'#b8623c':'#bd6a42','solid');if(k.n<2)continue
  // Tenis: 23,8 por 11 m en el centro, con la red atravesada.
  const m=(a,b)=>entre(q[a],q[b],.5),A=m(0,3),B=m(1,2),e=borde(A,B),o=e.largo/2,P=(u,v)=>desde(e,o+u,v),L=11.9
  for(const [a,b,c,d] of [[-L,-5.5,L,-5.5],[-L,5.5,L,5.5],[-L,-5.5,-L,5.5],[L,-5.5,L,5.5],[-L,-4.1,L,-4.1],[-L,4.1,L,4.1],[-6.4,-4.1,-6.4,4.1],[6.4,-4.1,6.4,4.1],[-6.4,0,6.4,0]])s.strip(P(a,b),P(c,d),.09,.225,'#e9e6dc','solid',true)
  const r=[P(0,-6.2),P(0,6.2)],y=r.map(p=>k.altura(...p));for(const [j,p] of r.entries())k.rod(p,p,y[j],y[j]+1.15,.05,oscuro);k.b.face('solid',[k.punto(r[0],y[0]+.85),k.punto(r[1],y[1]+.85),k.punto(r[1],y[1]+1.05),k.punto(r[0],y[0]+1.05)],'#e6e7e4');yield
 }
}
export function murosInstitucionales(id,rect){
 for(const [a,b,w] of cubiertas){const e=borde(a,b);if(celdaDe(entre(a,b,.5))!==id)continue;const m=round(e.largo/8);for(let i=0;i<=m;i++)for(const t of Math.abs(w)>5?[.14,.86]:[.86]){const p=desde(e,.4+(e.largo-.8)*i/m,-w*t);rect(...p,.25,.25,0)}}
 if(celdaDe(carpa.o)===id)rect(...carpa.o,.4,.4,0)
 for(const q of carpa.puntas)if(celdaDe(q)===id)rect(q[0],q[1],.25,.25,0)
 for(const [x,z,u,v] of puestos)if(celdaDe([x,z])===id)rect(x,z,1.4,.7,atan2(v,u))
 for(const [x,z,a] of buses)if(celdaDe([x,z])===id)rect(x,z,2.2,7.4,a)
}
const totem=[-3713.4,-9721.5]
export function* dibujar(b,t,n,_d,altura,T,mats){
 if(!celdasServicios.includes(t.id))return
 const k={...herramientas(b,altura,T),T,n},s=tools(b,altura,T,n)
 for(const [id,celda] of S.deId)if(celda===t.id){yield* dibujos[id](k);yield}
 for(const [p,c,m] of plazasDuras)if(celdaDe(centro(p))===t.id&&(n||t.id!=='-12_-39'))yield* piso(k,s,p,m==='road'?.19:.2,c,m)
 yield* techos(k,t.id)
 if(celdaDe(carpa.o)===t.id)yield* carpaTerminal(k)
 if(celdaDe(totem)===t.id){
  const e=borde([totem[0]+.35,totem[1]+.95],[totem[0]-.35,totem[1]-.95]),y=nivelDe(k,totem),q=recta(e,1,0,2.05,.5)
  caja(k,q,y+2.2,8.5,'#c3c9cb');for(const u of [.2,1.8])k.rod(desde(e,u),desde(e,u),y-.4,y+2.3,.12,acero);if(n)for(const [a,c] of [[q[0],q[1]],[q[3],q[2]]]){const f=cara(k,a,c,totem,y+2.25);f.logo(f.W/2,0,.98,letreroTerminal,.02)}yield
 }
 if(t.id==='-12_-39')yield* canchas(k,s)
 for(const l of lotes){for(const p of l.pisos)if(celdaDe(centro(p))===t.id)yield* piso(k,s,p,l.suelo,l.tono,'road');yield* dibujarLote(k,s,{...l,pisos:[]},t.id,n===2?mats:null)}
 if(n<2)return
 for(const p of puestos)if(celdaDe(p)===t.id&&mats?.['carpinteria-calle']){arrume(b,p,.22,altura,T);yield}
 const m=buses.filter(q=>celdaDe(q)===t.id).map(([x,z,a,c,g])=>[x,z,a,.2,c,g,0]).filter(q=>autoReal(q[4],false))
 if(m.length&&b.g)yield* instanciarAutos(b,T,mats,altura,m,2,null,'Buses de la Terminal Satélite')
}
