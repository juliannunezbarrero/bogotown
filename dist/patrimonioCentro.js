// Patrimonio del centro: Basílica del Voto Nacional con la Plaza de los Mártires, Estación de la Sabana e iglesia de Las Cruces.
// Cada fachada se midió sobre foto; el sitio está en patrimonioCentroDatos.js.
import {PIEDRA,LAD,frente,en,girado,enMarco,azar,tono,rect,arco,medioPunto,quiebros,simetrico,taller,abecedario,letrero} from './patrimonioCentroPiezas.js'
import {predios,celdasPatrimonio,loteVoto,RETIRO,naveVoto,anilloVoto,crucero,obelisco,ejePlaza,plaza,pañosPlaza,postesPlaza,talados,sembrados,parasoles,frenteSabana,cuerposSabana,cuerposBodega,ejeAnden,anden,carrilesAnden,coches,locomotora,rielesPatio,patioPasto,patioFrente,parqueoSabana,frenteCruces,torresCruces,cruceroCruces,plantaCruces,casaCural,atrioCruces,bolardos,fuente,plazoleta} from './patrimonioCentroDatos.js'
import {tools} from './parquesSalitre.js'
import {dibujarRieles} from './crucesEspeciales.js'
import {cupo} from './cupos.js'
import {cargarPagina} from './relieve.js'
const {hypot,cos,sin,PI,abs,max,min,round,floor,atan2}=Math
export {celdasPatrimonio}
export const prediosPatrimonio=Object.values(predios).flat()
export const sustituye=(id,celda)=>predios[celda]?.includes(id)??false
export async function prepararCelda(id){
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180))))
}
export function dentro(r,x,z){
 let d=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}
 return d
}
const cerca=l=>(x,z)=>l.some(q=>hypot(q[0]-x,q[1]-z)<.7)
export function arboladoOnce(id,d){
 const fuera=cerca(talados[id]??[]);d[3]=d[3].filter(([x,z])=>!fuera(x,z))
 if(id==='2_33'&&!d[2].some(z=>z[3]==='sabana'))d[2].push([1,patioPasto.map(p=>[...p]),undefined,'sabana'])
 for(const a of sembrados[id]??[])if(!cerca([a])(a[0],a[1])||!d[3].some(([x,z])=>hypot(x-a[0],z-a[1])<1))d[3].push([...a])
}

// ---------- Choques y pisos altos ----------
// Rectángulo [t0,t1,s0,s1] de un marco, en metros del juego.
const hoja=(f,[t0,t1,s0,s1])=>[en(f,t0,s0),en(f,t1,s0),en(f,t1,s1),en(f,t0,s1)]
const fVoto={...loteVoto,o:en(loteVoto,0,-RETIRO)}
const fCrucero={o:en(naveVoto,0,crucero.s),d:naveVoto.d,n:naveVoto.n}
const cuerposVoto=[hoja(fVoto,[-13.2,13.2,-3.2,.3]),...[-1,1].map(l=>hoja(fVoto,l<0?[-5,-2.4,.3,1.9]:[2.4,5,.3,1.9])),hoja(naveVoto,[-10,10,-51.6,-1]),hoja(fCrucero,[-15.8,15.8,-6.1,6.1])]
const cuerpoSabana=[hoja(frenteSabana,[-26.8,26.8,-16,.35]),...[-1,1].map(l=>hoja(frenteSabana,l<0?[-11.6,-6.4,.3,2.3]:[6.4,11.6,.3,2.3])),hoja(frenteSabana,[-6.4,6.4,.3,1.6])]
const fT={o:en(frenteCruces,cruceroCruces.t,cruceroCruces.s),d:frenteCruces.d,n:frenteCruces.n}
const cuerposCruces=[...torresCruces.map(([t,s,m])=>hoja(frenteCruces,[t-m-.2,t+m+.2,s-m,s+m+.2])),hoja(frenteCruces,[-7,7,-22,-1.9]),hoja(frenteCruces,[-11.3,11.2,-22,-6]),hoja(fT,[-15.7,15.7,-10.9,10.9]),hoja(fT,[-17,17,-5.9,5.9]),hoja(frenteCruces,[-11.3,11.3,-65.6,-43.4]),casaCural]
const huellas={2220410516:cuerposCruces,2219570761:cuerposVoto,2219243034:[...cuerpoSabana,...cuerposSabana.map(c=>c.p)],2219243033:cuerposBodega.map(c=>c.p)}
export const parqueaderos=[{id:'estacionSabana',suelo:.18,cupos:parqueoSabana.map(([x,z],i)=>cupo(x,z,-1.43,{ocupado:azar(i,3)<.8}))}]
export const huellasNacional=id=>huellas[id]
// Rejas y tapias de Las Cruces: [t,s,t,s] y si es tapia. La puerta del costado norte queda abierta.
const cercasCruces=[[19.6,-66,19.6,-34.4],[19.6,-30.8,19.6,-21.2],[19.6,-21.2,14.6,-21.2],[14.6,-21.2,14.6,-6.4],[14.6,-6.4,13.1,-6.4],[-13.1,-7.6,-15.9,-7.6],[-15.9,-7.6,-15.9,-21.6,1],[-15.7,-43.7,-15.7,-66.5,1]]
// Reja del atrio: [t,s] sobre la fachada, con la puerta del centro abierta.
const rejaVoto={s:3.05,puerta:[11.6,14.8]}
const giro=f=>atan2(f.d[1],f.d[0])
export function murosInstitucionales(id,poner){
 const pon=(f,t0,t1,s0,s1)=>poner(...en(f,(t0+t1)/2,(s0+s1)/2),t1-t0,s1-s0,giro(f))
 if(id==='3_35'){
  const [a,b]=rejaVoto.puerta
  pon(fVoto,-13.2,-13.2+a,3,3.1);pon(fVoto,-13.2+b,13.2,3,3.1)
  for(const l of [-1,1])pon(fVoto,l*13.2-.05,l*13.2+.05,.3,3.1)
 }
 if(id==='2_33'){
  const f=ejeAnden;for(let t=anden.t0+3;t<anden.t1;t+=6.4)pon(f,t-.2,t+.2,anden.eje-.2,anden.eje+.2)
  for(const [t,c,l] of [...coches,[locomotora[0],locomotora[1],17.5]])pon(f,t-l/2,t+l/2,carrilesAnden[c][0]-1.45,carrilesAnden[c][0]+1.45)
  for(const c of [4.3,14.05])pon(f,c>9?2:0,c>9?3.4:1.4,c-1.3,c+1.3)
  const g=frenteSabana;pon(g,-28.4,23.6,18.3,18.4);pon(g,23.55,23.65,1.6,18.4)
  pon(g,-42.4,-34.6,18.3,18.4)
 }
 if(id==='6_40'){
  const f=frenteCruces;for(const [a,b,c,d] of cercasCruces)pon(f,min(a,c)-.05,max(a,c)+.05,min(b,d)-.05,max(b,d)+.05)
  const u={o:fuente,d:[1,0],n:[0,1]};pon(u,-3.9,3.9,-3.9,3.9)
  for(const [x,z] of bolardos)pon({...u,o:[x,z]},-.16,.16,-.16,.16)
 }
 if(id==='4_35'){
  const f={...ejePlaza,o:obelisco};pon(f,-2.3,2.3,-2.3,2.3)
  for(const [t,s] of [[-6.4,5.4],[6.2,-5.6]])pon(f,t-.45,t+.45,s-.45,s+.45)
  for(const [t,s] of postesPlaza)pon(f,t-.12,t+.12,s-.12,s+.12)
 }
}
// Puertas a las que se llega a pie: nombre, punto en la calle y punto frente a la hoja.
// Cuerpos que comparten pared con otro predio del mismo conjunto.
// Las Cruces suma la planta de OSM: Catastro recorta las torres del frente.
export const anexos={2219570761:[2219570760,2219570723],2220410516:[plantaCruces]}
export const accesos=[['Voto Nacional',[900.5,8878],en(fVoto,0,2.4)],['Estación de la Sabana',[489,8450.5],en(frenteSabana,0,3)],['Las Cruces',[1702,10190],en(frenteCruces,-.6,2.6)],['Las Cruces, costado norte',[1661,10154.6],en(fT,18,0)],['fuente de La Garza',[1636,10140],[1637.5,10117]],['patio de la Sabana',[491.5,8451],[497,8390]],['andenes de la Sabana',[509,8330],[547,8290]],['obelisco',[909,8890],[950,8890.5]]]
// Piso elevado que se camina: altura sobre el terreno, o null. Gradas del obelisco, piso de la plaza y atrio del Voto.
const HUELLA=.17
let cotaVoto=null,alturaDe=null
let cotaCruces=null
export function pisoMuelle(x,z){
 if(z>10000){
  if(x>1655&&x<1667&&cotaCruces!=null){const [t,s]=enMarco(fT,x,z);if(abs(s)<3.2&&t>16.8&&t<19.2)return max(0,cotaCruces-.19*Math.ceil((t-17.3)/.27)-alturaDe(x,z))}
  return null
 }
 if(x>520&&x<560&&z>8262&&z<8402){const [t,s]=enMarco(ejeAnden,x,z);return t>anden.t0&&t<anden.t1&&s>anden.s0&&s<anden.s1?anden.alto:null}
 if(x<886||x>980||z<8850||z>8908)return null
 const [t,s]=enMarco(fVoto,x,z)
 if(abs(t)<13.3&&s>.2&&s<RETIRO+.05&&cotaVoto!=null){
  const k=s<3.4?4:max(0,4-Math.ceil((s-3.4)/.3))
  return cotaVoto+k*HUELLA-alturaDe(x,z)
 }
 const [u,v]=enMarco({...ejePlaza,o:obelisco},x,z),m=max(abs(u),abs(v))
 if(m<5.3)return .19+HUELLA*min(4,floor((5.3-m)/.68)+1)
 return dentro(plaza,x,z)?.19:null
}

// ---------- Piezas de conjunto ----------
const mundo=y=>({o:[0,0],d:[1,0],n:[0,1],y})
const orden=r=>r.reduce((s,[x,z],i)=>{const q=r[(i+1)%r.length];return s+x*q[1]-z*q[0]},0)>0?r.toReversed():r
// Prisma de planta cualquiera.
function cuerpo(k,r,y,h,m,c,ct='#a9a59b',mt='concretoFoto'){
 const w=mundo(y),q=orden(r)
 k.cornisa(w,m,c,q,[[0,-1.5],[0,h]],true);k.tapa(w,mt,ct,q,h)
}
// Dos aguas en un marco: la cumbrera corre a lo largo de s. muro cierra los hastiales.
function aguas(k,w,t0,t1,s0,s1,y,h,ct,{muro,mm=LAD,vuelo=.5,mt='clay'}={}){
 const c=(t0+t1)/2,a=(t1-t0)/2,p=h/a
 for(const l of [-1,1])k.hacia(w,mt,ct,[[c,y+h,s0-vuelo],[c,y+h,s1+vuelo],[c+l*(a+vuelo),y-p*vuelo,s1+vuelo],[c+l*(a+vuelo),y-p*vuelo,s0-vuelo]],l*h,a,0)
 if(muro)for(const [s,g] of [[s0,-1],[s1,1]])k.hacia(w,mm,muro,[[t0,y,s],[t1,y,s],[c,y+h,s]],0,0,g)
}
// Sillares sueltos de otro tono: la arenisca del centro tira del crema al ocre y al rosado.
function sillares(k,w,t0,t1,y0,y1,s,c,densidad=.5,huecos=[]){
 if(!k.n)return
 const tonos=[tono(c,.9),tono(c,1.05),'#d6bd8f','#dcc6aa',tono(c,.95),'#d5b9a6'],h=.52
 for(let f=0,y=y0;y<y1-.2;f++,y+=h){
  let t=t0+(f&1?.45:0)
  for(let i=0;t<t1-.4;i++){const l=.75+.7*azar(i,f,t0*7),u=min(t1,t+l);if(azar(i,f,y0*3+t0)<densidad&&!huecos.some(([a,b,p,q])=>u>a&&t<b&&y+h>p&&y<q))k.panel(w,PIEDRA,tonos[floor(azar(f,i,t0)*6)],t+.012,u-.012,y+.012,min(y1,y+h)-.012,s+.006);t=u}
 }
}
// Arquitrabe, listel, friso, gola y corona.
const ENTABLAMENTO=(y,h,v)=>[[.05,y],[.05,y+h*.28],[.12,y+h*.3],[.12,y+h*.36],[.03,y+h*.38],[.03,y+h*.64],[v*.4,y+h*.77],[v*.94,y+h*.8],[v,y+h*.97],[-.6,y+h+.06]]
// Dentículos bajo el vuelo de una cornisa recta.
function denticulos(k,w,m,c,t0,t1,y,h,s0,s1,paso=.34){if(!k.n)return;const N=round((t1-t0)/paso);for(let i=0;i<N;i++){const t=t0+(t1-t0)*(i+.5)/N;k.panel(w,m,c,t-paso*.27,t+paso*.27,y,y+h,s1)}}

// ---------- Basílica del Voto Nacional ----------
const oro='#dccaa6',claro='#e6dcc3',crema='#e8e1d0',sombra='#b9ab90',puerta='#5b2f24',hierro='#2a2726',vidrio='#3d4a55'
const grueso=abecedario(.11,.11)
// Escudo tallado: óvalo con aves, banderas y festones resueltos en planos.
function escudo(k,w,t,y,r,s,c,{condor=true}={}){
 const o=tono(c,.82),h=tono(c,1.08)
 k.relieve(w,PIEDRA,o,[[-1.05,-.9],[-.5,-1.35],[.5,-1.35],[1.05,-.9],[1.2,.2],[.85,1.05],[-.85,1.05],[-1.2,.2]].map(([a,b])=>[t+a*r,y+b*r]),s,s+.1)
 k.relieve(w,PIEDRA,h,[[-.62,-.55],[0,-1],[.62,-.55],[.66,.7],[-.66,.7]].map(([a,b])=>[t+a*r,y+b*r]),s+.1,s+.2)
 if(!k.n)return
 for(const b of [.28,-.16])k.panel(w,PIEDRA,o,t-.6*r,t+.6*r,y+b*r-.025,y+b*r+.025,s+.21)
 k.relieve(w,PIEDRA,o,arco(t,y+.48*r,.16*r,.13*r,0,360,8).slice(0,-1),s+.2,s+.25)
 for(const l of [-1,1]){
  for(const x of [.2,.42])k.relieve(w,PIEDRA,c,[[l*x-.09,-.5],[l*x+.09,-.5],[l*x+.05,-.28],[l*x-.05,-.28]].map(([a,b])=>[t+a*r,y+b*r]),s+.2,s+.24)
  for(let i=0;i<3;i++)k.relieve(w,PIEDRA,i&1?c:o,[[l*(.72+i*.1),.6-i*.35],[l*(1.12+i*.02),.75-i*.4],[l*(1.2-i*.12),.05-i*.42],[l*(.8-i*.02),-.1-i*.35]].map(([a,b])=>[t+a*r,y+b*r]),s+.1,s+.16+i*.02)
  if(condor)k.relieve(w,PIEDRA,c,[[l*.08,.98],[l*.5,1.32],[l*1.15,1.42],[l*.95,1.12],[l*.5,.92]].map(([a,b])=>[t+a*r,y+b*r]),s+.05,s+.22)
 }
 if(condor)k.revolucion(en(w,t,s+.2),w.y+y+r*.9,[[.02,0],[.17*r,.2*r],[.12*r,.4*r],[.02,.55*r]],6,PIEDRA,c)
}
function hojaPuerta(k,w,t,a,y0,y1,s){
 k.panel(w,'solid',puerta,t-a/2,t+a/2,y0,y1,s);if(!k.n)return
 k.panel(w,'solid',hierro,t-.02,t+.02,y0,y1,s+.012)
 for(const l of [-1,1]){
  const c=t+l*a/4,h=y1-y0,W=a/2-.22
  for(const [p,q] of [[.05,.27],[.32,.68],[.73,.95]]){k.relieve(w,'solid',tono(puerta,1.16),rect(c-W/2,c+W/2,y0+h*p,y0+h*q),s,s+.035);k.panel(w,'solid',tono(puerta,.86),c-W/2+.08,c+W/2-.08,y0+h*p+.08,y0+h*q-.08,s+.04)}
  const m=y0+h*.5;k.panel(w,'solid','#6c5a48',c-.035,c+.035,m-h*.13,m+h*.13,s+.055);k.panel(w,'solid','#6c5a48',c-W*.24,c+W*.24,m+h*.03,m+h*.055,s+.055)
  k.cara(w,'solid','#6c5a48',[[c,y0+h*.78],[c+.14,y0+h*.84],[c,y0+h*.9],[c-.14,y0+h*.84]],s+.055)
 }
}
// Reja de ventana: barrotes finos delante del vidrio.
function barrotes(k,w,t0,t1,y0,y1,s,c=hierro,q=.17){if(!k.n)return;for(let i=1,N=round((t1-t0)/q);i<N;i++){const t=t0+(t1-t0)*i/N;k.panel(w,'solid',c,t-.014,t+.014,y0,y1,s)}for(let i=1,N=round((y1-y0)/.45);i<N;i++){const y=y0+(y1-y0)*i/N;k.panel(w,'solid',c,t0,t1,y-.014,y+.014,s)}}

function* fachadaVoto(k,w){
 const {n}=k,B1=9.9,C1=11.6,A1=13.5,B2=19.3,C2=20.4
 // Muros: bajo con puertas y ventanas hundidas; alto con nichos ciegos; torre.
 const pc=medioPunto(0,3.32,.02,7.65,n?16:8),pl=l=>rect(l*6.8-1.38,l*6.8+1.38,.02,6.35),vl=l=>rect(l*10.55-.62,l*10.55+.62,3.7,6.1),vs=l=>rect(l*10.55-.42,l*10.55+.42,7.8,9)
 const L=[-1,1]
 k.lamina(w,PIEDRA,oro,rect(-13.1,13.1,-1.6,C1),0,n?[pc,...L.flatMap(l=>[pl(l),vl(l),vs(l)])]:[])
 for(const l of L)k.hacia(w,PIEDRA,oro,[[l*13.1,-1.6,-3.2],[l*13.1,-1.6,0],[l*13.1,A1,0],[l*13.1,A1,-3.2]],l,0,0)
 k.hacia(w,PIEDRA,tono(oro,.85),[[-13.1,-1.5,-3.2],[13.1,-1.5,-3.2],[13.1,A1,-3.2],[-13.1,A1,-3.2]],0,0,-1)
 if(!n){k.panel(w,'solid',puerta,-1.66,1.66,0,6,.05);for(const l of L){k.panel(w,'solid',puerta,l*6.8-1.38,l*6.8+1.38,0,6.3,.05);k.panel(w,'solid',hierro,l*10.55-.6,l*10.55+.6,3.7,6.1,.05)}}
 for(const l of L)sillares(k,w,l<0?-13.1:5.4,l<0?-5.4:13.1,.2,9.8,0,oro,.45,[[l*10.55-1.2,l*10.55+1.2,2.2,9.1],[l*6.8-1.8,l*6.8+1.8,0,8.8]])
 yield
 if(n){
  k.vano(w,pc,-.95,0,PIEDRA,claro);k.panel(w,'solid',hierro,-1.66,1.66,0,7.7,-.97);hojaPuerta(k,w,0,3.32,.02,5.98,-.9)
  k.caja(w,'solid',tono(puerta,.8),-1.66,1.66,5.95,6.15,-.97,-.82)
  // Abanico de la puerta, con sus vidrios de color.
  const N=n?8:4,A=arco(0,6.15,.62,.62,0,180,N),B=arco(0,6.15,1.55,1.45,0,180,N),tintas=['#7a8794','#a5583c','#5e7382','#8f8c86']
  for(let i=0;i<N;i++)k.cara(w,'glass',tintas[i%4],[A[i],B[i],B[i+1],A[i+1]],-.93)
  k.lamina(w,'glass','#48545e',A,-.93);if(n)for(const [p,q] of A.map((p,i)=>[p,B[i]]))k.vara(w,hierro,[...p,-.9],[...q,-.9],.022,4)
  k.arquivolta(w,PIEDRA,claro,0,5.99,1.66,2.42,0,.32);k.arquivolta(w,PIEDRA,oro,0,5.99,1.66,2.0,.32,.4)
  for(const l of L){
   // Impostas y columnillas de la puerta.
   k.caja(w,PIEDRA,claro,l<0?-2.62:1.6,l<0?-1.6:2.62,5.62,5.99,-.5,.5);k.columna(w,l*2.1,.22,0,5.62,.24,claro,{cap:.62})
   yield
   // Puerta lateral con su tímpano ciego.
   k.vano(w,pl(l),-.6,0,PIEDRA,claro);hojaPuerta(k,w,l*6.8,2.76,.02,6.35,-.58);k.caja(w,'solid',tono(puerta,.8),l*6.8-1.38,l*6.8+1.38,6.1,6.35,-.6,-.45)
   k.arquivolta(w,PIEDRA,claro,l*6.8,6.75,1.32,1.78,0,.22);k.lamina(w,PIEDRA,crema,arco(l*6.8,6.75,1.32,1.32,0,180,12),.03)
   k.caja(w,PIEDRA,claro,l*6.8-1.75,l*6.8-1.3,6.35,6.75,0,.3);k.caja(w,PIEDRA,claro,l*6.8+1.3,l*6.8+1.75,6.35,6.75,0,.3)
   k.caja(w,PIEDRA,crema,l*6.8-.24,l*6.8+.24,8.0,8.75,0,.42)
   yield
   // Ventana de balcón: balaustres, pilastrillas, frontón curvo con copete y ventanita alta.
   const t=l*10.55
   k.vano(w,vl(l),-.4,0,PIEDRA,claro,'glass',vidrio);barrotes(k,w,t-.62,t+.62,3.7,6.1,-.2)
   k.vano(w,vs(l),-.4,0,PIEDRA,claro,'solid',hierro);if(n)for(let i=0;i<6;i++)k.panel(w,'solid','#574a3c',t-.4,t+.4,7.86+i*.19,7.96+i*.19,-.36)
   for(const e of L)k.caja(w,PIEDRA,claro,t+e*.8-.14,t+e*.8+.14,3.6,6.3,0,.2)
   k.cornisa(w,PIEDRA,claro,quiebros([[t-1.05,t+1.05,.12]],0),ENTABLAMENTO(6.3,.6,.22))
   k.relieve(w,PIEDRA,claro,arco(t,6.55,1.15,.95,20,160,8),0,.24);k.relieve(w,PIEDRA,oro,arco(t,6.6,.85,.62,25,155,6),.24,.28)
   k.relieve(w,PIEDRA,crema,[[t-.28,7.35],[t+.28,7.35],[t+.12,7.75],[t,8.05],[t-.12,7.75]],.02,.34)
   k.balaustrada(w,t-1.05,t+1.05,2.6,3.6,.38,claro);k.caja(w,PIEDRA,claro,t-1.15,t+1.15,2.3,2.62,0,.5)
  }
 }
 yield
 // Pedestales, columnas y pilastras del primer cuerpo.
 const ped=simetrico([[2.45,3.55,2],[3.55,4.62,1.45],[4.62,5.42,.5]]),z=[[.1,-1.6],[.1,.22],[0,.32],[0,2.1],[.1,2.2],[.1,2.52],[-.7,2.55]]
 for(const l of L){
  k.cornisa(w,PIEDRA,tono(oro,.95),quiebros(l<0?ped.slice(0,3):ped.slice(3),0),z)
  for(const [a,b] of [[8.35,9.35],[11.65,12.75]])k.cornisa(w,PIEDRA,tono(oro,.95),quiebros([l<0?[-b,-a,.42]:[a,b,.42]],0),z)
  yield
  k.columna(w,l*3,1.42,2.52,B1,.47,oro);k.columna(w,l*4.09,.9,2.52,B1,.45,oro);k.pilastra(w,l*5.02,.74,2.52,B1,0,.36,oro)
  k.pilastra(w,l*8.85,.84,2.52,B1,0,.32,oro);k.pilastra(w,l*12.2,.9,2.52,B1,0,.32,oro)
  yield
 }
 const q1=[[2.45,3.55,1.92],[3.55,4.6,1.38],[4.6,5.45,.42],[5.45,8.38,.1],[8.38,9.32,.38],[9.32,11.7,.1],[11.7,12.75,.38]]
 const ruta1=quiebros([...q1.map(([a,b,s])=>[-b,-a,s]).reverse(),[-2.45,2.45,.62],...q1],-.5)
 k.cornisa(w,PIEDRA,[claro,claro,claro,oro,oro,claro,sombra,claro,sombra],ruta1,ENTABLAMENTO(B1,C1-B1,.72))
 k.panel(w,PIEDRA,oro,-2.45,2.45,8.9,B1+.02,.3);k.hacia(w,PIEDRA,tono(oro,.8),[[-2.45,8.9,0],[2.45,8.9,0],[2.45,8.9,.3],[-2.45,8.9,.3]],0,-1,0)
 for(const [a,b,s] of [[-8.3,-5.5,.12],[5.5,8.3,.12],[-2.4,2.4,.64],[-11.6,-9.4,.12],[9.4,11.6,.12]])denticulos(k,w,PIEDRA,claro,a,b,B1+1.13,.17,s,s+.3)
 if(n){
  yield
  const r='#8e3b2e'
  letrero(k,w,grueso,'PARROQUIA SAGRADO CORAZÓN DE JESÚS',0,10.64,.145,.66,.67,r,.13);yield
  letrero(k,w,grueso,'BASÍLICA MENOR',0,9.92,.3,.68,.7,r,.15);letrero(k,w,grueso,'VOTO NACIONAL',0,9.3,.3,.3,.33,r,.12)
 }
 yield
 // Ático del primer cuerpo, estatuas y medallones de las puntas.
 k.lamina(w,PIEDRA,oro,rect(-13.1,13.1,C1,A1),.05);k.tapa(w,'concretoFoto','#9d9788',[[-13.1,-3.2],[13.1,-3.2],[13.1,.05],[-13.1,.05]],A1)
 const q2=[[2.4,3.45,1.5],[3.45,4.1,1.02],[4.1,5,.42],[5,7.95,.1],[7.95,9.1,.4],[9.1,11.3,.06],[11.3,12.55,.4]]
 k.cornisa(w,PIEDRA,oro,quiebros(q2.map(([a,b,s])=>[-b,-a,s]).reverse(),0),[[0,C1],[0,A1-.22],[.14,A1-.14],[.14,A1],[-.8,A1+.02]])
 k.cornisa(w,PIEDRA,oro,quiebros(q2,0),[[0,C1],[0,A1-.22],[.14,A1-.14],[.14,A1],[-.8,A1+.02]])
 sillares(k,w,-11.2,-9.2,C1+.2,A1-.3,.06,oro,.6);sillares(k,w,9.2,11.2,C1+.2,A1-.3,.06,oro,.6)
 for(const l of L){
  const t=l*11.92
  k.caja(w,PIEDRA,claro,t-.5,t+.5,A1,A1+1,-.75,.25);k.caja(w,PIEDRA,claro,t-.6,t+.6,A1+.95,A1+1.1,-.85,.35);if(!k.lejos)k.estatua(w,t,-.25,A1+1.1,2.35,'#b3aa94',{aureola:true,brazo:l<0?1:0})
  if(n){k.relieve(w,PIEDRA,sombra,[[-1.05,0],[1.05,0],[.8,.55],[.62,1.3],[.3,1.75],[.12,2.15],[-.12,2.15],[-.3,1.75],[-.62,1.3],[-.8,.55]].map(([a,b])=>[l*10.05+a,A1+b]),-.35,.1);k.moldura(w,PIEDRA,claro,arco(l*10.05,A1+1.12,.5,.56,0,360,12),arco(l*10.05,A1+1.12,.36,.42,0,360,12),.1,.2)}
  // Tramos del frontón curvo partido.
  const A=arco(l*2.1,C1-.1,l*2.75,2.55,l>0?8:8,72,n?8:4),r=A.map(([a,y])=>[a,y-.52])
  if(n){k.moldura(w,PIEDRA,claro,A,r,.6,2.25);if(n){k.moldura(w,PIEDRA,sombra,A.map(([a,y])=>[a,y+.09]),A.map(([a,y])=>[a,y-.12]),.6,2.42);for(let i=0;i<A.length-1;i++){const [a,y]=A[i],[u,v]=r[i];k.caja(w,PIEDRA,oro,min(a,A[i+1][0])+.05,max(a,A[i+1][0])-.05,v-.1,v+.12,.6,2.05,{bajo:true})}}
   k.lamina(w,PIEDRA,tono(oro,.8),[...r,[r.at(-1)[0],C1],[r[0][0],C1]],.62)}
  else k.lamina(w,PIEDRA,claro,[...A,[A.at(-1)[0],C1]],1.6)
 }
 yield
 // Ventana del coro con su templete, escudo de Colombia y nicho.
 if(n){
  k.caja(w,PIEDRA,claro,-1.45,1.45,C1,15.0,0,.55)
  k.lamina(w,'glass','#46525a',medioPunto(0,1.3,11.8,14.1,10),.6);k.arquivolta(w,PIEDRA,crema,0,13.45,.65,.9,.55,.68);if(n)barrotes(k,w,-.6,.6,11.8,14,.62,'#33312d',.3)
  for(const l of L)k.pilastra(w,l*1.18,.42,11.65,15,.55,.74,claro,{estrias:false,cap:.5})
  k.cornisa(w,PIEDRA,claro,quiebros([[-1.55,1.55,.62]],0),ENTABLAMENTO(15,.5,.3))
  k.moldura(w,PIEDRA,claro,arco(0,15.3,1.45,1.25,18,162,8),arco(0,15.3,1.12,.92,18,162,8),0,.7);k.revolucion(en(w,0,.5),w.y+15.45,[[.02,0],[.24,.2],[.26,.4],[.02,.68]],8,PIEDRA,crema)
  if(n)k.relieve(w,PIEDRA,crema,[[-.3,14.15],[.3,14.15],[.2,14.55],[0,14.85],[-.2,14.55]],.55,.8)
  k.lamina(w,PIEDRA,claro,medioPunto(0,3,15.5,19.05,12),.12);k.arquivolta(w,PIEDRA,claro,0,17.55,1.05,1.5,.12,.4);for(const l of L)k.caja(w,PIEDRA,claro,l*1.28-.24,l*1.28+.24,15.5,17.6,.1,.42)
  escudo(k,w,0,17.15,.82,.14,crema)
  for(const l of L){k.panel(w,'solid',hierro,l*1.82-.27,l*1.82+.27,15.6,17.5,.2);if(n)for(let i=0;i<9;i++)k.panel(w,'solid','#51453a',l*1.82-.25,l*1.82+.25,15.66+i*.2,15.77+i*.2,.215);k.caja(w,PIEDRA,crema,l*1.82-.36,l*1.82+.36,17.5,17.7,.1,.3)}
 }
 yield
 // Segundo cuerpo.
 const D2=-7.5
 k.lamina(w,PIEDRA,crema,rect(-8.85,8.85,A1,C2),.1)
 for(const l of L)k.hacia(w,PIEDRA,crema,[[l*8.85,8.5,D2],[l*8.85,8.5,.1],[l*8.85,C2,.1],[l*8.85,C2,D2]],l,0,0)
 k.hacia(w,PIEDRA,tono(crema,.85),[[-8.85,9,D2],[8.85,9,D2],[8.85,C2,D2],[-8.85,C2,D2]],0,0,-1)
 for(const l of L){
  const c=l*6.35
  if(n){
   k.arquivolta(w,PIEDRA,claro,c,16.95,1.02,1.42,.1,.3);for(const e of L)k.caja(w,PIEDRA,claro,c+e*1.22-.2,c+e*1.22+.2,14.1,16.95,.1,.3)
   k.lamina(w,PIEDRA,tono(crema,.94),medioPunto(c,1.75,14.5,17.8,10),.12);k.moldura(w,PIEDRA,claro,[...arco(c,16.92,.98,.98,0,180,10),[c-.98,14.5]],[...arco(c,16.92,.86,.86,0,180,10),[c-.86,14.5]],.1,.18)
   k.caja(w,PIEDRA,claro,c-1.1,c+1.1,14.3,14.5,.1,.36)
  }
  yield;k.columna(w,l*2.9,1,A1+.05,B2,.38,'#d8bca8');k.columna(w,l*3.75,.62,A1+.05,B2,.36,oro);k.pilastra(w,l*4.55,.66,A1,B2,.1,.36,'#dac0ab');k.pilastra(w,l*8.45,.72,A1,B2,.1,.36,'#dac0ab')
 }
 const q3=[[2.4,3.42,1.45],[3.42,4.14,1.02],[4.14,5,.44],[5,8.02,.14],[8.02,8.95,.44]]
 k.cornisa(w,PIEDRA,[claro,claro,claro,oro,oro,claro,sombra,claro,sombra],quiebros([...q3.map(([a,b,s])=>[-b,-a,s]).reverse(),[-2.4,2.4,.6],...q3],-.4),ENTABLAMENTO(B2,C2-B2,.62))
 for(const [a,b,s] of [[-7.9,-5.1,.16],[5.1,7.9,.16],[-2.3,2.3,.62]])denticulos(k,w,PIEDRA,claro,a,b,B2+.73,.12,s,s+.25,.3)
 // El vuelo de la cornisa da la vuelta por los costados.
 for(const l of L)k.cornisa(girado(w,l*8.85,-3.6,l>0?1:3).o?{...girado(w,l*8.85,-3.6,l>0?1:3),y:w.y}:w,PIEDRA,claro,[[-3.9,0],[3.9,0]],n?[[.05,B2],[.05,B2+.7],[.6,B2+.88],[.6,C2],[-.4,C2+.05]]:[[0,B2],[.6,C2],[-.4,C2]])
 k.tapa(w,'concretoFoto','#9d9788',[[-8.85,D2],[8.85,D2],[8.85,.1],[-8.85,.1]],C2)
 for(const l of L){const t=l*8.35;k.caja(w,PIEDRA,claro,t-.45,t+.45,C2,C2+.75,-.55,.35);k.caja(w,PIEDRA,claro,t-.58,t+.58,C2+.7,C2+.86,-.68,.48);if(!k.lejos)k.estatua(w,t,-.1,C2+.86,1.85,'#b3aa94',{aureola:true})}
 yield
 // Escalonado y torre del reloj.
 k.caja(w,PIEDRA,crema,-4.25,4.25,C2,21.75,-6.3,.35);k.caja(w,PIEDRA,claro,-4.35,4.35,21.6,21.85,-6.4,.5);k.caja(w,PIEDRA,crema,-3.35,3.35,21.85,22.35,-6,.42)
 if(n){k.relieve(w,PIEDRA,sombra,[[-1.05,C2+.1],[1.05,C2+.1],[.9,1+C2],[.7,2+C2],[.25,2.75+C2],[-.25,2.75+C2],[-.7,2+C2],[-.9,1+C2]],.35,.6);escudo(k,w,0,22.05,.62,.6,claro,{condor:false})}
 const C3=-2.85,R=3
 for(let q=0;q<4;q++){
  const f={...girado(w,0,C3,q),y:w.y};f.o=en(f,0,R)
  k.panel(f,PIEDRA,crema,-R,R,22.3,25.75,0)
  if(n){
   k.lamina(f,PIEDRA,'#d3cbb0',medioPunto(0,1.35,22.95,25.1,10),.03);k.moldura(f,PIEDRA,claro,[[.88,22.95],...arco(0,24.42,.88,.88,0,180,10),[-.88,22.95]],[[.68,22.95],...arco(0,24.42,.68,.68,0,180,10),[-.68,22.95]],0,.16)
   if(n)for(let i=1;i<3;i++)k.panel(f,PIEDRA,tono(crema,.82),-.68+i*.45,-.65+i*.45,22.95,24.7,.04)
   for(const l of L){
    k.panel(f,'solid','#3c2e28',l*1.62-.38,l*1.62+.38,22.95,24.45,.03);if(n)for(let i=0;i<7;i++)k.panel(f,'solid','#5d463c',l*1.62-.36,l*1.62+.36,23+i*.2,23.1+i*.2,.045)
    k.caja(f,PIEDRA,claro,l*1.62-.46,l*1.62+.46,24.45,24.6,0,.14);k.panel(f,PIEDRA,sombra,l*1.62-.6,l*1.62+.55,24.72,25.2,.04);k.pilastra(f,l*2.62,.62,22.3,25.6,0,.2,claro,{estrias:false,cap:.4})
   }
   k.caja(f,PIEDRA,claro,-R-.12,R+.12,22.3,22.55,0,.3)
  }
  k.cornisa(f,PIEDRA,claro,quiebros([[-R-.2,-2.2,.2],[-2.2,2.2,.06],[2.2,R+.2,.2]],-.4),n?[[0,25.6],[0,26.1],[.12,26.2],[.35,26.32],[.42,26.6],[-1,26.75]]:[[0,25.6],[.42,26.6],[-1,26.75]])
  if(q===0)k.reloj(f,0,26.35,.96,.5)
  else if(n)k.reloj(f,0,26.35,.96,.5,{agujas:q!==2})
 }
 yield
 const c=en(w,0,C3),N=n?20:8
 k.revolucion(c,w.y,[[2.95,26.65],[2.95,26.9],[2.7,27.45],[2.15,27.95],[1.35,28.25],[.9,28.32]],N,'solid','#4e4d4a')
 k.caja({...w,o:c},PIEDRA,crema,-.72,.72,28.2,28.75,-.72,.72);if(n)for(let q=0;q<4;q++){const f={...girado(w,0,C3,q),y:w.y};k.reja(f,[-1.05,1.05],[1.05,1.05],{y:28.25,alto:.75,paso:.3,c:'#8c8a82',poste:1.05,punta:0})}
 // Cristo de bronce con la cruz al hombro.
 const e={...w,o:c};k.estatua(e,0,0,28.75,2.45,'#8a5a35',{brazo:1,m:'solid'})
 k.vara(e,'#1f1d1c',[.35,28.75,.2],[.62,32.1,-.1],.085);k.vara(e,'#1f1d1c',[-.35,31.15,.02],[1.45,31.4,-.02],.075)
 yield
}
// Tambor de dieciséis lados, cúpula apuntada con nervios y linterna.
function* cupulaVoto(k,w,c){
 const {n}=k,N=n?16:8,R=5.55,H0=17.2,H1=28,cr='#ddd3b6',co='#e6ddc4',casco='#c3c2ba',P=w.y
 const f0={o:c,d:w.d,n:w.n,y:P},g=giro(w)
 // Base escalonada con frontoncillos.
 k.caja(f0,PIEDRA,cr,-6.15,6.15,13,16.3,-6.15,6.15);k.revolucion(c,P,[[6.3,16.2],[6.3,16.9],[6.2,17],[6.2,17.6],[5.95,17.75]],N,PIEDRA,'#a89c7e',{giro:g+PI/N})
 k.revolucion(c,P,[[R,17.4],[R,H1-.9]],N,PIEDRA,cr,{giro:g+PI/N})
 k.revolucion(c,P,n?[[R,H1-1],[R+.12,H1-.95],[R+.12,H1-.55],[R+.42,H1-.35],[R+.45,H1-.05],[R+.1,H1]]:[[R,H1-1],[R+.45,H1-.05]],N,PIEDRA,co,{giro:g+PI/N})
 const ap=R*cos(PI/N),lado=2*R*sin(PI/N)
 if(n)for(let i=0;i<N;i++){
  const a=g+i*2*PI/N,nn=[cos(a),sin(a)],f={o:[c[0]+nn[0]*ap,c[1]+nn[1]*ap],d:[nn[1],-nn[0]],n:nn,y:P}
  // Ventana geminada bajo arco, con parteluz.
  k.lamina(f,PIEDRA,co,medioPunto(0,1.62,18.9,25.8,8),.05);if(n)k.moldura(f,PIEDRA,co,arco(0,25,.84,.84,0,180,8),arco(0,25,.66,.66,0,180,8),.05,.16)
  for(const l of [-1,1])k.lamina(f,'glass','#39424a',medioPunto(l*.36,.52,19.1,24.7,6),.07)
  if(n){k.lamina(f,'glass','#39424a',arco(0,25.05,.22,.22,0,360,8).slice(0,-1),.08);k.caja(f,PIEDRA,co,-.85,.85,18.6,18.85,0,.2);k.panel(f,PIEDRA,'#9c9075',-.8,.8,17.95,18.45,.02)}
  // Pilastra en cada arista y gablete sobre la cornisa.
  k.caja(f,PIEDRA,co,lado/2-.2,lado/2+.2,17.7,H1-.9,-.2,.17)
  k.hacia(f,PIEDRA,co,[[-lado/2,H1-.05,.4],[lado/2,H1-.05,.4],[0,H1+.75,.3]],0,0,1);k.hacia(f,PIEDRA,'#8f8b7e',[[-lado/2,H1-.05,.4],[0,H1+.75,.3],[0,H1+.75,-.5]],-.7,.7,0);k.hacia(f,PIEDRA,'#8f8b7e',[[lado/2,H1-.05,.4],[0,H1+.75,.3],[0,H1+.75,-.5]],.7,.7,0)
  if((i&3)===3)yield
 }
 const perfil=[[5.5,H1],[5.42,29.4],[5.1,31],[4.45,32.7],[3.45,34.3],[2.2,35.6],[1.35,36.25]],pp=n?perfil:perfil.filter((_,i)=>i%2===0)
 k.revolucion(c,P,pp,N,PIEDRA,i=>i&1?casco:tono(casco,1.07),{giro:g+PI/N})
 // Nervios.
 if(n)for(let i=0;i<N;i++){const a=g+(i+.5)*2*PI/N,u=[cos(a),sin(a)],v=[-u[1],u[0]],pt=([r,y],l,s)=>[c[0]+u[0]*(r+s)+v[0]*l,P+y,c[1]+u[1]*(r+s)+v[1]*l],q=n?perfil:pp
  for(let j=1;j<q.length;j++){const A=q[j-1],B=q[j],ga=.17-.012*j,gb=.17-.012*(j+1),h=B[1]-A[1],r=A[0]-B[0]
   k.poli(PIEDRA,co,[pt(A,-ga,.16),pt(A,ga,.16),pt(B,gb,.16),pt(B,-gb,.16)],u[0]*h,r,u[1]*h)
   if(n)for(const l of [-1,1])k.poli(PIEDRA,'#a39878',[pt(A,l*ga,-.05),pt(A,l*ga,.16),pt(B,l*gb,.16),pt(B,l*gb,-.05)],v[0]*l,0,v[1]*l)}}
 yield
 const M=n?10:6
 k.revolucion(c,P,[[1.4,36.1],[1.75,36.3],[1.75,36.5],[1.2,36.7],[1.1,37.2],[.82,37.6]],M,PIEDRA,'#a8886f')
 k.revolucion(c,P,[[.68,37.5],[.68,40]],M,PIEDRA,i=>i&1&&n?'#4d4a45':'#b59c86')
 k.revolucion(c,P,[[.95,40],[.95,40.2],[1.08,41],[1.05,41.7],[.75,42.5],[.35,43.05],[.2,43.2]],M,PIEDRA,'#b1b0a8')
 k.revolucion(c,P,[[.36,43.2],[.2,43.45],[.1,43.6],[.14,44.4],[.07,44.6],[.1,45.4],[.03,46.4]],n?6:4,'solid','#3d5550')
 yield
}
function* voto(k){
 const {n}=k,w={...fVoto,y:cotaVoto+HUELLA*4+.02}
 yield* fachadaVoto(k,w)
 // Atrio: placa, gradas y reja blanca.
 const L=[-1,1],lo='#b7b5a9'
 k.tapa(w,'solid',lo,[[-13.3,-.2],[13.3,-.2],[13.3,3.4],[-13.3,3.4]],-.02)
 for(let i=1;i<4;i++){const s=3.4+i*.3;k.tapa(w,'solid',tono(lo,1-.03*i),[[-13.3,s-.31],[13.3,s-.31],[13.3,s],[-13.3,s]],-.02-HUELLA*i)}
 for(let i=0;i<4;i++)k.panel(w,'solid',tono(lo,.84),-13.3,13.3,-.02-HUELLA*(i+1)-(i===3?1:0),-.02-HUELLA*i,3.4+i*.3)
 for(const l of L)k.hacia(w,'solid',tono(lo,.8),[[l*13.3,-1.8,0],[l*13.3,-1.8,3.4],[l*13.3,-.02,3.4],[l*13.3,-.02,0]],l,0,0)
 if(n)for(let i=1;i<14;i++)k.hacia(w,'solid','#85857b',[[-13.3+i*1.9-.012,-.012,1.95],[-13.3+i*1.9+.012,-.012,1.95],[-13.3+i*1.9+.012,-.012,3.4],[-13.3+i*1.9-.012,-.012,3.4]],0,1,0)
 yield
 if(n){
  k.reja(w,[-13.2,rejaVoto.s],[13.2,rejaVoto.s],{alto:1.75,vanos:[rejaVoto.puerta],poste:2.35});for(const l of L)k.reja(w,[l*13.2,.1],[l*13.2,rejaVoto.s],{alto:1.75})
  // Hojas de la puerta, abiertas hacia adentro.
  for(const [t,l] of [[-1.6,-1],[1.6,1]])k.reja(w,[t,rejaVoto.s],[t+l*.25,rejaVoto.s-1.5],{alto:1.7,poste:3})
  // Campana vieja en la punta del atrio.
  if(n)k.revolucion(en(w,-12.4,3.3),w.y-.1,[[.42,-.3],[.42,.1],[.5,.16],[.36,.35],[.3,.75],[.22,1],[.04,1.08]],10,'solid','#4d4a44')
 }
 yield
 // Nave de ladrillo ocre: aislas bajas, claristorio con ventanas de arco rebajado y teja de barro.
 const v={...naveVoto,y:w.y},l0='#c9ab84',teja='#a9654c',s0=-51.6,s1=-1
 for(const l of L){
  const f={...girado(naveVoto,l*9.9,(s0+s1)/2,l>0?1:3),y:w.y},M=(s1-s0)/2,a={...girado(naveVoto,l*6.7,(s0+s1)/2,l>0?1:3),y:w.y}
  k.panel(f,LAD,l0,-M,M,-1.8,9.2,0);k.panel(a,LAD,l0,-M,M,10.4,14.6,0)
  k.hacia(v,'clay',teja,[[l*10.4,8.95,s0],[l*10.4,8.95,s1],[l*6.7,11,s1],[l*6.7,11,s0]],l*.5,1,0)
  if(n){
   const N=8,m=2*M/N
   for(let i=0;i<N;i++){const t=-M+m*(i+.5);for(const [q,y0,y1] of [[f,3.4,6.9],[a,11.6,13.6]]){k.lamina(q,'glass','#343b40',[[t-.62,y0],[t+.62,y0],[t+.62,y1-.2],[t+.3,y1],[t-.3,y1],[t-.62,y1-.2]],.03);if(n)k.panel(q,LAD,tono(l0,.84),t-.8,t+.8,y1+.02,y1+.24,.04)}
    k.panel(a,LAD,tono(l0,.9),t-m/2-.25,t-m/2+.25,10.4,14.2,.02)}
   k.cornisa(f,LAD,tono(l0,.85),[[-M,0],[M,0]],[[0,8.4],[.22,8.6],[.22,8.95],[0,9]]);k.cornisa(a,LAD,tono(l0,.85),[[-M,0],[M,0]],[[0,14],[.2,14.2],[.2,14.55],[0,14.6]])
  }
  yield
 }
 k.hacia(v,LAD,l0,[[-9.9,-1.5,s1],[9.9,-1.5,s1],[9.9,9.2,s1],[-9.9,9.2,s1]],0,0,1);k.hacia(v,LAD,l0,[[-6.7,9,s1],[6.7,9,s1],[6.7,14.6,s1],[-6.7,14.6,s1]],0,0,1)
 aguas(k,v,-6.7,6.7,s0,-4,14.6,3.3,teja,{muro:l0})
 // Crucero con sus brazos y la cúpula.
 const x={...fCrucero,y:w.y},A=crucero.largo/2,B=crucero.ancho/2
 for(const l of L){k.hacia(x,LAD,l0,[[l*A,-1.8,-B],[l*A,-1.8,B],[l*A,14.6,B],[l*A,14.6,-B]],l,0,0)
  for(const g of L)k.hacia(x,LAD,l0,[[l*6.7,-1.8,g*B],[l*A,-1.8,g*B],[l*A,14.6,g*B],[l*6.7,14.6,g*B]],0,0,g)
  const f={...girado(fCrucero,l*A,0,l>0?1:3),y:w.y};aguas(k,{...f,o:en(f,0,0)},-B,B,-(A-5.8),0,14.6,3.2,teja,{muro:l0})
  if(n){k.lamina(f,'glass','#343b40',arco(0,11.2,1.3,1.3,0,360,14).slice(0,-1),.03);k.moldura(f,LAD,tono(l0,.82),arco(0,11.2,1.65,1.65,0,360,14),arco(0,11.2,1.28,1.28,0,360,14),0,.14);for(const t of [-3.3,0,3.3])k.lamina(f,'glass','#343b40',medioPunto(t,1.3,3.4,7.6,8),.03)}}
 k.hacia(x,LAD,l0,[[-A,-1.8,-B],[A,-1.8,-B],[A,14.6,-B],[-A,14.6,-B]],0,0,-1)
 yield
 yield* cupulaVoto(k,{...x},fCrucero.o)
}
// Avisos de las cuadras vecinas: la tabla, su franja y su emblema; los nombres no se leen completos en la foto y no se inventan.
const tabla=(k,w,t0,t1,y0,y1,c,c2)=>{k.caja(w,'solid',c,t0,t1,y0,y1,0,.14,{bajo:true});if(k.n){k.panel(w,'solid',c2,t0+.12,t0+(t1-t0)*.42,y0+.1,y0+.17,.15);k.lamina(w,'solid',c2,arco(t0+(y1-y0)*.55,(y0+y1)/2,(y1-y0)*.28,(y1-y0)*.28,0,360,10).slice(0,-1),.15)}}
function* vecinosVoto(k,anillos){
 const {n}=k,base=r=>max(...r.map(p=>k.altura(...p)))+.17
 { // Edificio de concreto pardo: locales, mezanine y tres fajas de ventanas.
  const r=anillos[2219570723];if(r){
   const y=base(r),c='#ada196';cuerpo(k,r,y,15.6,PIEDRA,c,'#b9b8b2')
   for(const [a,z] of k.lejos?[]:[[[883.8,8928.5],[892.1,8889.9]],[[855.2,8931.1],[877.8,8933]]]){
    const f=frente(a,z),w={...f,y},M=f.l/2,sur=a[0]>880&&z[0]>890
    for(let i=0;i<3;i++){
     const y0=6.3+i*3;k.panel(w,'glass','#4b4d4c',-M+.6,M-.6,y0,y0+1.55,.03);if(!n)continue
     k.caja(w,PIEDRA,tono(c,1.05),-M,M,y0-1.45,y0,0,.24,{bajo:true})
     const N=round((f.l-1.2)/1.6);for(let j=0;j<=N;j++){const t=-M+.6+(f.l-1.2)*j/N;k.panel(w,j%3?'solid':PIEDRA,j%3?'#2e2f2e':c,t-(j%3?.03:.12),t+(j%3?.03:.12),y0,y0+1.55,.05);if(sur&&j<N&&azar(j,i,M)<.35)k.panel(w,'solid',azar(i,j)<.6?'#a08c74':'#b3aa99',t+.06,t+1.6*(.5+.5*azar(j,i))-.06,y0+.04,y0+1.5,.04)}
     yield
    }
    k.caja(w,PIEDRA,tono(c,1.05),-M,M,13.85,15.7,0,.24,{bajo:true})
    if(!sur)continue
    // Locales de la Carrera 15.
    const N=9,m=f.l/N,cs=['#2d3a48','#a2352c','#7e8a86','#3c6b50','#3f6d53','#b7b4a8','#31404e','#7b6a58','#45545c'],ta=['#1f2a44','#2b2b2b','#e4e4de','#8fb0bd','#28377a','#eceae2','#3d4b57','#8c3a30','#eadfc4']
    if(n)for(let i=0;i<N;i++){const t=-M+m*i;k.panel(w,'solid',i===2||i===5?'#2a2b2b':cs[i],t+.25,t+m-.25,0,2.9,.05);if(n&&i!==2&&i!==5)for(let j=1;j<6;j++)k.panel(w,'solid',tono(cs[i],.8),t+.25,t+m-.25,j*.48,j*.48+.05,.055);k.panel(w,'glass','#59605f',t+.25,t+m-.25,4.05,4.75,.04);tabla(k,w,t+.2,t+m-.2,3,3.95,ta[i],i%3===2?'#30506e':'#d9c46a')}
    yield
   }
  }}
 { // Casa cural de apartamentos: cuatro pisos crema, retirada.
  const r=anillos[2219570760];if(r){
   const y=base(r),c='#c9b48c';cuerpo(k,r,y,12.6,PIEDRA,c)
   if(!n&&!k.lejos)for(const [p,q] of [[[898.3,8859.3],[899.3,8854.4]],[[891.9,8858],[898.3,8859.3]]])for(let i=0;i<4;i++)k.panel({...frente(p,q),y},'glass','#4c5558',-1.6,1.1,.9+i*3,2.4+i*3,.05)
   for(const [p,q] of n?[[[898.3,8859.3],[899.3,8854.4]],[[891.9,8858],[898.3,8859.3]]]:[]){const w={...frente(p,q),y};for(let i=0;i<4;i++){const y0=.9+i*3;k.panel(w,'glass','#4c5558',-1.6,1.1,y0,y0+1.5,.03);k.caja(w,PIEDRA,tono(c,.9),-1.75,1.25,y0-.16,y0,0,.14,{bajo:true});if(n)for(const t of [-.7,.2])k.panel(w,'solid','#d8d5ca',t-.03,t+.03,y0,y0+1.5,.045)}if(p[0]>895)k.panel(w,'solid','#4a3b30',1.45,2.3,0,2.2,.04)}
   yield
  }}
 // Casas republicanas: gris con marcos naranja y, en la esquina, crema con pilastras rosadas.
 for(const [id,a,z,c,marco,tejado] of [[2219570759,[898.5,8854.2],[900.8,8842.3],'#8d8581','#c96a4c','#8d5443'],[2219570758,[900.8,8842.3],[904.7,8822.7],'#e2dccb','#cf9c8d','#96604d']]){
  const r=anillos[id];if(!r)continue
  const y=base(r),H=8.1;cuerpo(k,r,y,H,PIEDRA,c,tejado,'clay')
  const esquina=id===2219570758,caras=[[a,z]];if(esquina)caras.push([[904.7,8822.7],[867.9,8818.7]])
  for(const [p,q] of caras){
   const f=frente(p,q),w={...f,y},M=f.l/2,m=esquina?3.3:2.9,N=round(f.l/m)
   // Alero de teja.
   k.hacia(w,'clay',tejado,[[-M-.3,H-.15,1.15],[M+.3,H-.15,1.15],[M+.3,H+1.1,-2],[-M-.3,H+1.1,-2]],0,1,.4);k.hacia(w,'solid','#5a4a3d',[[-M-.3,H-.2,1.15],[M+.3,H-.2,1.15],[M+.3,H-.2,0],[-M-.3,H-.2,0]],0,-1,0);k.panel(w,'solid','#4c5a48',-M-.3,M+.3,H-.3,H-.13,1.15)
   // A media distancia: franja de los locales y ventanas, en planos.
   if(!n){if(!k.lejos){k.panel(w,'solid',esquina?'#2e64a0':'#93766a',-M,M,0,3.3,.05);for(let i=0;i<N;i++){const t=-M+f.l*(i+.5)/N;k.panel(w,'solid',esquina?'#4f4a45':i&1?'#c98a3a':'#3f6a45',t-.62,t+.62,4.55,6.55,.05);k.panel(w,'solid','#262626',t-1.05,t+1.05,0,2.75,.08)}}continue}
   k.cornisa(w,PIEDRA,tono(c,1.03),[[-M,0],[M,0]],[[0,7],[.14,7.1],[.2,7.45],[.34,7.6],[.34,7.8],[0,7.85]])
   k.panel(w,'solid',esquina?'#2e64a0':'#93766a',-M,M,0,3.3,.03);if(esquina){k.caja(w,'solid','#26456e',-M+.2,M*.62,3.3,4.15,0,.5,{bajo:true});k.caja(w,'solid','#2b2622',M*.64,M-.1,3.3,4.3,0,.5,{bajo:true})}
   if(esquina&&n&&p===a){for(let i=0;i<3;i++)k.relieve(w,'solid',['#4fa3c4','#8cc06a','#e9eef0'][i],[[-3.6+i*.28,3.5],[-3.2+i*.28,3.75+i*.06],[-3+i*.28,4.02],[-3.5+i*.28,3.86]],.5,.52)}
   for(let i=0;i<N;i++){
    const t=-M+f.l*(i+.5)/N,ventana=esquina?'#4f4a45':i&1?'#c98a3a':'#3f6a45'
    k.panel(w,'solid',esquina?'#3c3733':ventana,t-.62,t+.62,4.55,6.55,.04)
    if(n){for(const l of [-1,1])k.panel(w,PIEDRA,marco,t+l*.78-.13,t+l*.78+.13,4.55,6.65,.05);k.panel(w,'solid','#2b2826',t-.02,t+.02,4.55,6.55,.052)}
    k.caja(w,PIEDRA,marco,t-1,t+1,6.65,6.88,0,.26,{bajo:true});if(n&&esquina&&i%3===0)k.relieve(w,PIEDRA,marco,arco(t,6.88,.95,.42,0,180,8),0,.2)
    k.caja(w,PIEDRA,marco,t-.95,t+.95,4,4.55,0,.2)
    k.panel(w,'solid','#262626',t-1.05,t+1.05,0,2.75,.05)
    if(n){const o=['#a98a4c','#4a627c','#8a4a40','#4f6e5d','#8d8d86','#3b3f41'];for(let e=0;e<2;e++){k.panel(w,'solid','#5d5347',t-1,t+1,.5+e*.75,.54+e*.75,.06);for(let j=0;j<4;j++)k.panel(w,'solid',o[floor(azar(i+e,j,M)*6)],t-.98+j*.5,t-.56+j*.5,.54+e*.75,.7+e*.75+.32*azar(j,i,e),.07)}k.panel(w,'solid',esquina?'#e0b23c':'#a8604a',t-f.l/N/2+.01,t-f.l/N/2+.39,0,3.3,.06)}
    if((i&3)===3)yield
   }
   yield
  }
 }
}

// ---------- Plaza de los Mártires ----------
function* martires(k,s){
 const {n}=k,lad='#a4776a'
 s.ground(plaza,.19,lad,'pavers',true);yield
 for(const [t,q,a,l] of pañosPlaza){
  const p=[[t-a/2,q-l/2],[t+a/2,q-l/2],[t+a/2,q+l/2],[t-a/2,q+l/2]].map(([u,v])=>en(ejePlaza,u,v));if(!p.every(q=>dentro(plaza,...q)))continue
  const c=['#a7a79f','#b3b2a8','#9b9c96'][floor(azar(t,q)*3)];s.ground(p,.2,c,'paving',true)
 }
 yield
 const w={...ejePlaza,o:obelisco,y:k.altura(...obelisco)+.19},st='#d9c9a5',g='#c0b69d',N=4
 // Gradas.
 for(let i=0;i<N;i++){const r=5.3-i*.68;k.caja(w,PIEDRA,i&1?'#a7a294':'#b0aa9a',-r,r,i*HUELLA-(i?0:.5),(i+1)*HUELLA,-r,r,{fondo:true,bajo:false})}
 const y0=N*HUELLA,y1=y0+2.75
 k.caja(w,PIEDRA,g,-2.05,2.05,y0,y1,-2.05,2.05,{fondo:true});k.caja(w,PIEDRA,st,-1.3,1.3,y1,y1+.42,-1.3,1.3,{fondo:true})
 for(let q=0;q<4;q++){
  const f={...girado(w,0,0,q),y:w.y},e={...f,o:en(f,0,2.05)},a={...f,o:en(f,0,.76)}
  sillares(k,e,-1.6,1.6,y0+.05,y1-.05,0,g,.75)
  if(n){
   // Ménsula de cada esquina, con su pareja de lechuzas.
   const c={...f,o:en(f,1.95,1.95)}
   k.caja(c,PIEDRA,st,-.34,.34,y0,y0+1.9,-.34,.34);k.cornisa({...c,d:f.d},PIEDRA,st,[[-.34,-.34],[-.34,.34],[.34,.34],[.34,-.34]],[[0,y0+1.5],[.28,y1-.45],[.42,y1-.35],[.42,y1-.1],[-.3,y1-.05]],true);k.caja(c,PIEDRA,st,-.42,.42,y1-.06,y1+.42,-.42,.42)
   if(n)for(const l of [-1,1]){const p=en(c,l*.2,l*.08);k.revolucion(p,w.y+y1+.42,[[.13,0],[.19,.2],[.18,.5],[.1,.72],[.13,.8],[.12,.95],[.02,1.04]],7,PIEDRA,'#cdc3a8');k.revolucion(en(c,l*.2,l*.08+.13),w.y+y1+1.22,[[.004,0],[.035,.05],[.004,.1]],4,PIEDRA,g)}
   // Lápida y máscara de león por donde salía el agua.
   k.caja(e,PIEDRA,'#d5d0c2',-1.05,1.05,y1-.62,y1-.22,0,.05);if(n){for(let i=0;i<2;i++)k.panel(e,'solid','#8f8a7d',-.9,.9,y1-.36-i*.13,y1-.33-i*.13,.056);k.caja(e,PIEDRA,g,-.55,.55,y0+.2,y0+.85,0,.06)
    k.relieve(e,PIEDRA,st,[[-.17,-.12],[0,-.22],[.17,-.12],[.21,.1],[.27,.24],[.12,.17],[-.12,.17],[-.27,.24],[-.21,.1]].map(([u,v])=>[u,y1-.95+v]),0,.17);k.relieve(e,'solid','#3a342b',arco(0,y1-1.02,.055,.05,0,360,8).slice(0,-1),.17,.175)
    k.caja(e,PIEDRA,st,-.9,.9,y1,y1+.3,-.55,-.15);k.lamina(e,PIEDRA,'#b7ab8f',arco(0,y1+.17,.12,.12,0,360,10).slice(0,-1),-.14)}
   // Dado con las lápidas de los fusilados.
   k.caja(a,PIEDRA,'#e0ddd2',-.45,.45,y1+.72,y1+1.95,0,.04);if(n)for(let i=0;i<9;i++)k.panel(a,'solid','#99958a',-.32+.05*(i%3),.32-.05*(i%2),y1+1.82-i*.115,y1+1.845-i*.115,.045)
  }
 }
 k.caja(w,PIEDRA,st,-.76,.76,y1+.4,y1+2.3,-.76,.76,{fondo:true})
 k.cornisa(w,PIEDRA,'#cdbf9d',[[-.76,-.76],[-.76,.76],[.76,.76],[.76,-.76]],[[0,y1+2.2],[.12,y1+2.32],[.12,y1+2.44],[0,y1+2.5],[-.05,y1+2.62],[-.12,y1+2.68]],true)
 yield
 // Aguja: hiladas de arenisca de tonos distintos, de 1,3 a 0,6 m.
 const b0=y1+2.6,H=12.6,r=h=>.66-.34*h/H,M=n?21:1,tonos=['#ddd0b3','#dbc496','#e3d8bf','#d9caa5','#dfc99c','#d6c8ac']
 for(let i=0;i<M;i++){const a=H*i/M,c=H*(i+1)/M;k.revolucion(obelisco,w.y+b0,[[r(a)*Math.SQRT2,a],[r(c)*Math.SQRT2,c]],4,PIEDRA,(j)=>n?tonos[floor(azar(i,j,3)*6)]:tonos[2],{giro:giro(w)+PI/4})}
 k.revolucion(obelisco,w.y+b0,[[r(H)*Math.SQRT2,H],[.002,H+.6]],4,PIEDRA,'#b5aa90',{giro:giro(w)+PI/4});yield
 // Cubos sueltos, asta y postes de doble brazo.
 if(n){
  for(const [t,u] of [[-6.4,5.4],[6.2,-5.6]])k.caja(w,PIEDRA,g,t-.42,t+.42,-.3,.5,u-.42,u+.42,{fondo:true});k.vara(w,'#d3d4d0',[-6.4,.5,5.4],[-6.4,6.2,5.4],.04)
  for(const [t,u] of postesPlaza){
   const p=en(w,t,u),y=k.altura(...p)-w.y+.19;k.revolucion(p,w.y+y,[[.17,-.3],[.17,.35],[.1,.5],[.055,9.6]],n?8:5,'solid','#b9bab4')
   for(const [l,h] of [[-1,10.5],[1,10]]){k.vara(w,'#b9bab4',[t,y+9.5,u],[t+l*.85,y+h,u],.035,4);k.caja(w,'solid','#33383a',t+l*1.1-.34,t+l*1.1+.34,y+h-.04,y+h+.1,u-.13,u+.13,{fondo:true,bajo:true});if(n)k.hacia(w,'difusorVirrey','#efe9d6',[[t+l*1.1-.26,y+h-.045,u-.1],[t+l*1.1+.26,y+h-.045,u-.1],[t+l*1.1+.26,y+h-.045,u+.1],[t+l*1.1-.26,y+h-.045,u+.1]],0,-1,0)}
  }
 }
 yield
 // Parasoles y cajones de la venta callejera, sobre el borde del parque.
 for(const [x,z,c] of n?parasoles:[]){
  const p=[x,z],y=k.altura(x,z)+.19,v={o:p,d:[1,0],n:[0,1],y};k.revolucion(p,y,[[1.35,2.05],[1.3,2.2],[.7,2.5],[.02,2.68]],8,'solid',i=>i&1?tono(c,.82):c);k.revolucion(p,y,[[.004,2.62],[1.3,2.06]],8,'solid',tono(c,.6));k.vara(v,'#d8d8d2',[0,0,0],[0,2.6,0],.025,5)
  if(n){const o=['#d9a441','#b8402f','#3a6fa8','#e6e1d2','#4f8a4a'];k.caja(v,'solid','#7a5c3e',-.65,.65,0,.72,-.4,.4,{fondo:true});for(let i=0;i<10;i++)k.caja(v,'solid',o[floor(azar(i,x)*5)],-.6+(i%5)*.25,-.4+(i%5)*.25,.72,.8+.14*azar(x,i),-.34+(i>4?.36:0),-.06+(i>4?.36:0),{fondo:true})}
  yield
 }
}

// ---------- Estación de la Sabana ----------
const arenisca='#e6dabb',cal='#efe6cd',manchada='#cdbf9f',fierro='#23282a',cristal='#4d5a60'
const tallada=abecedario(.15,.085,true)
// Ventanal de hierro: vidrio en cuadrícula con dos antepechos calados.
function ventanal(k,w,t,a,y0,y1,s,{antepechos=[],arqueado=false}={}){
 if(k.lejos)return
 const {n}=k,c=arqueado?medioPunto(t,a,y0,y1,n?12:7):rect(t-a/2,t+a/2,y0,y1)
 if(!n){k.lamina(w,'glass',cristal,c,.04);return}
 if(!n)s=-.05
 k.vano(w,c,s,0,PIEDRA,manchada,'glass',cristal)
 for(const l of [-1,1])k.panel(w,'solid',fierro,t+l*a/2-.05,t+l*a/2+.05,y0,arqueado?y1-a/2:y1,s+.03)
 for(const y of antepechos){k.caja(w,'solid',fierro,t-a/2,t+a/2,y,y+.48,s,s+.09,{bajo:true});if(n)for(let i=0;i<9;i++)k.panel(w,'solid','#48514f',t-a/2+a*(i+.35)/9,t-a/2+a*(i+.65)/9,y+.07,y+.41,s+.1)}
 if(!n)return
 const alto=arqueado?y1-a/2:y1,F=round((alto-y0)/.8)
 for(let i=1;i<=F;i++){const y=y0+(alto-y0)*i/F;k.panel(w,'solid',fierro,t-a/2,t+a/2,y-.018,y+.018,s+.03)}
 for(const u of [-.25,0,.25])k.panel(w,'solid',fierro,t+u*a-(u?.014:.026),t+u*a+(u?.014:.026),y0,alto,s+.034)
 if(arqueado){k.moldura(w,'solid',fierro,arco(t,alto,a*.27,a*.27,0,180,8),arco(t,alto,a*.24,a*.24,0,180,8),s+.02,s+.035);for(const g of [36,72,108,144])k.vara(w,fierro,[t+cos(g*PI/180)*a*.26,alto+sin(g*PI/180)*a*.26,s+.04],[t+cos(g*PI/180)*a*.5,alto+sin(g*PI/180)*a*.5,s+.04],.016,3)}
 // Unos vidrios tapados o abiertos, como están hoy.
 for(let i=0;i<F;i++)for(let j=0;j<4;j++)if(azar(i+t,j,y0)<.08)k.panel(w,'solid',azar(j,i)<.35?'#b9bcb6':'#2a2f31',t-a/2+a*j/4+.03,t-a/2+a*(j+1)/4-.03,y0+(alto-y0)*i/F+.03,y0+(alto-y0)*(i+1)/F-.03,s+.02)
}
// Pretil con pilastrones y tableros hundidos entre t0 y t1.
function pretil(k,w,t0,t1,y0,y1,s,piezas,c=cal){
 if(k.lejos)return
 k.caja(w,PIEDRA,c,t0,t1,y0,y1,s-.55,s,{fondo:true,bajo:false});if(!k.n)return
 k.caja(w,PIEDRA,manchada,t0,t1,y1,y1+.12,s-.65,s+.1,{fondo:true,bajo:true})
 for(const t of piezas){k.caja(w,PIEDRA,c,t-.42,t+.42,y0,y1+.1,s,s+.12);k.caja(w,PIEDRA,manchada,t-.5,t+.5,y1+.1,y1+.28,s-.6,s+.18,{fondo:true,bajo:true})}
 if(k.n)for(let i=1;i<piezas.length;i++){const a=piezas[i-1]+.62,b=piezas[i]-.62,m=(b-a)/3;if(m<.3)continue;for(let j=0;j<3;j++){k.panel(w,PIEDRA,tono(c,.74),a+m*j+.08,a+m*(j+1)-.08,y0+.38,y1-.26,s+.008);k.panel(w,PIEDRA,tono(c,.97),a+m*j+.15,a+m*(j+1)-.12,y0+.42,y1-.33,s+.014)}}
}
// Ala de orden gigante: pilastras estriadas y ventanales de piso a techo.
function* ala(k,w,centros,pilastras,puerta){
 for(const t of pilastras)k.pilastra(w,t,.98,1.55,11.3,0,.36,arenisca,{cap:.75})
 yield
 for(const t of centros){
  if(t===puerta){k.vano(w,rect(t-1.1,t+1.1,.1,4.6),-.4,0,PIEDRA,manchada,'solid',fierro);if(k.n)for(const l of [-1,1]){k.panel(w,'glass','#39434a',t+l*.54-.46,t+l*.54+.46,.35,4.2,-.37);k.panel(w,'solid',fierro,t+l*.54-.46,t+l*.54+.46,2,2.15,-.36)}ventanal(k,w,t,2.2,4.75,11.05,-.4,{antepechos:[8.6]})}
  else ventanal(k,w,t,2.2,1.75,11.05,-.4,{antepechos:[4.75,8.6]})
  if(k.n){sillares(k,w,t-2.1,t-1.15,1.6,7,0,arenisca,.45);sillares(k,w,t+1.15,t+2.1,1.6,7,0,arenisca,.45)}
  yield
 }
}
const huecosAla=(l,puerta)=>l.map(t=>rect(t-1.1,t+1.1,t===puerta?.1:1.75,11.05))
// Cóndor con el ala izquierda tendida y la derecha en alto, sobre el escudo.
function condor(k,w,t,y,s){
 const c='#7d7464',o='#5f584b',N=k.n?8:5
 k.revolucion(en(w,t,s),w.y+y,[[.05,0],[.3,.15],[.42,.5],[.36,.95],[.2,1.25],[.13,1.4]],N,PIEDRA,c,{giro:giro(w),ez:.8})
 k.revolucion(en(w,t-.12,s+.32),w.y+y+1.2,[[.05,0],[.17,.1],[.18,.25],[.06,.38]],6,PIEDRA,c);k.vara(w,o,[t-.14,y+1.38,s+.45],[t-.18,y+1.26,s+.72],.05,4)
 // Alas: hileras de plumas, cada una detrás de la otra.
 for(const [l,pts] of [[-1,[[.2,.85],[.95,1.45],[1.75,1.62],[2.6,1.5]]],[1,[[.2,.95],[.65,1.85],[1.05,2.75],[1.5,3.7]]]])for(let i=1;i<pts.length;i++){
  const [a,b]=pts[i-1],[u,v]=pts[i],F=k.n?4:1,dx=u-a,dy=v-b,L=hypot(dx,dy),nx=dy/L,ny=-dx/L,g=[.8,.95,.72][i-1]
  for(let j=0;j<F;j++){const p=j/F,q=(j+1)/F,A=[a+dx*p,b+dy*p],B=[a+dx*q,b+dy*q],h=g*(1-.1*j),fuera=[.18*dx/L,.18*dy/L]
   const f=[A,B,[B[0]+nx*h+fuera[0],B[1]+ny*h+fuera[1]],[A[0]+nx*h*.94+fuera[0],A[1]+ny*h*.94+fuera[1]]].map(([x,z])=>[t+l*x,y+z])
   const z0=s-.1*i-.02*j;k.cara(w,PIEDRA,j&1?o:c,f,z0);k.hacia(w,PIEDRA,o,f.map(([x,z])=>[x,z,z0-.05]),0,0,-1)}
 }
 k.hacia(w,PIEDRA,o,[[t-.3,y+.35,s-.3],[t+.3,y+.35,s-.3],[t+.38,y-.35,s-.75],[t-.38,y-.35,s-.75]],0,.5,-1)
}
function* sabana(k){
 const {n}=k,F=frenteSabana,w={...F,y:k.cota(F,54,.8)+.17},L=[-1,1]
 const alas=[-24,-19.15,-14.35],izq={...w},costado=[-5,0,5]
 // Muros de las alas y de los costados, con sus huecos.
 for(const l of L){const c=alas.map(t=>l<0?t:-t);k.lamina(w,PIEDRA,arenisca,rect(l<0?-26.8:11,l<0?-11:26.8,-1.5,11.4),0,n?huecosAla(c):[])}
 for(const q of [1,3]){const f={...girado(w,q===1?26.8:-26.8,-8,q),y:w.y},p=q===1?0:null;k.lamina(f,PIEDRA,arenisca,rect(-8,8,-1.5,11.4),0,n?huecosAla(costado,p):[]);yield* ala(k,f,costado,[-7.45,-2.5,2.5,7.45],p)}
 k.hacia(w,PIEDRA,tono(arenisca,.9),[[-26.8,-1.5,-16],[26.8,-1.5,-16],[26.8,14.3,-16],[-26.8,14.3,-16]],0,0,-1)
 for(const l of L)yield* ala(k,izq,alas.map(t=>l<0?t:-t),[-26.25,-21.55,-16.75,-12].map(t=>l<0?t:-t))
 // Zócalo, entablamento y pretil dan la vuelta.
 const vuelta=[[11.4,0],[26.8,0],[26.8,-16],[-26.8,-16],[-26.8,0],[-11.4,0]]
 k.cornisa(w,PIEDRA,manchada,vuelta,[[.5,-1.5],[.5,1.2],[.42,1.35],[.42,1.52],[0,1.56]])
 k.cornisa(w,PIEDRA,[cal,cal,arenisca,arenisca,cal,cal,manchada,cal,manchada],vuelta,[[.36,11.25],[.42,11.3],[.42,11.7],[.38,11.75],[.38,12.15],[.6,12.25],[1.25,12.45],[1.35,12.75],[1.25,12.9],[-.3,12.95]])
 for(const l of L)denticulos(k,w,PIEDRA,cal,l<0?-26.4:12.4,l<0?-12.4:26.4,12.17,.16,.4,.62,.36)
 pretil(k,w,-26.6,-11.2,12.9,14.4,.1,[-26.1,-21.55,-16.75,-12]);pretil(k,w,11.2,26.6,12.9,14.4,.1,[12,16.75,21.55,26.1])
 for(const q of [1,3])pretil(k,{...girado(w,q===1?26.8:-26.8,-8,q),y:w.y},-7.9,7.9,12.9,14.4,.1,[-7.4,-2.5,2.5,7.4])
 yield
 // Cubierta roja a cuatro aguas detrás del pretil.
 const R='#a5483a',y0=12.95,y1=17,A=[[-26.2,-15.6],[26.2,-15.6],[26.2,-.5],[-26.2,-.5]].map(([t,s])=>[t,y0,s]),B=[[-19,y1,-8],[19,y1,-8]]
 k.hacia(w,'clay',R,[A[3],A[2],B[1],B[0]],0,1,.5);k.hacia(w,'clay',R,[A[0],A[1],B[1],B[0]],0,1,-.5);k.hacia(w,'clay',R,[A[1],A[2],B[1]],.5,1,0);k.hacia(w,'clay',R,[A[0],A[3],B[0]],-.5,1,0)
 // Cuerpo central: dos torreones y, entre ellos, la arcada con el balcón y las columnas.
 for(const l of L){
  const t=l*9
  k.lamina(w,PIEDRA,arenisca,rect(t-2.5,t+2.5,-1.4,15.4),2,n?[medioPunto(t,2.2,1.75,5.95,8),medioPunto(t,2.15,8.1,12.75,8)]:[])
  for(const g of L)k.hacia(w,PIEDRA,arenisca,[[t+g*2.5,-1.4,-8],[t+g*2.5,-1.4,2],[t+g*2.5,15.4,2],[t+g*2.5,15.4,-8]],g,0,0)
  const f={...w,o:en(w,0,2)};ventanal(k,f,t,2.2,1.75,5.95,-.35,{arqueado:true});ventanal(k,f,t,2.15,8.1,12.75,-.35,{arqueado:true,antepechos:[9.7]})
  if(n){k.arquivolta(f,PIEDRA,cal,t,4.85,1.1,1.5,0,.12);k.arquivolta(f,PIEDRA,cal,t,11.67,1.08,1.42,0,.12);for(const [y,h] of [[6.15,.75],[12.85,.55]])k.caja(f,PIEDRA,cal,t-.17,t+.17,y,y+h,0,.24,{bajo:true})
   // Hiladas almohadilladas del primer piso.
   if(n)for(let i=0;i<10;i++){const y=1.75+i*.52;for(const [a,b] of y<5.2?[[t-2.5,t-1.55],[t+1.55,t+2.5]]:[[t-2.5,t+2.5]])if(y<5.2||y>6.4)k.panel(f,PIEDRA,tono(arenisca,.72),a,b,y,y+.035,.006)}
   k.balaustrada(f,t-1.45,t+1.45,7.05,7.95,.3,cal);for(const g of L)k.caja(f,PIEDRA,cal,t+g*1.95-.5,t+g*1.95+.5,7.02,8,0,.62)}
  for(const g of L)k.columna(f,t+g*1.95,.12,8,13.7,.34,cal,{cap:.75})
  yield
 }
 const c={...w,o:en(w,0,1.5)},vs=[-3.6,0,3.6]
 k.lamina(c,PIEDRA,arenisca,rect(-6.5,6.5,-1.4,7),0,n?vs.map(t=>medioPunto(t,1.95,.62,5.75,8)):[])
 k.tapa(w,PIEDRA,manchada,[[-6.5,-.2],[6.5,-.2],[6.5,1.5],[-6.5,1.5]],7)
 const u={...w,o:en(w,0,.1)};k.lamina(u,PIEDRA,arenisca,rect(-6.5,6.5,7,14),0,n?vs.map(t=>medioPunto(t,2,8.05,12.5,8)):[])
 for(const t of vs){
  ventanal(k,u,t,2,8.05,12.5,-.3,{arqueado:true,antepechos:[9.7]})
  if(!n){k.panel(c,'solid',fierro,t-.98,t+.98,.6,5.2,.04);continue}
  // Puerta: montante de hierro forjado, travesaño y hojas de vidrio.
  k.vano(c,medioPunto(t,1.95,.62,5.75,8),-.7,0,PIEDRA,manchada,'solid','#1d2123');k.arquivolta(c,PIEDRA,cal,t,4.77,.98,1.38,0,.13);k.caja(c,PIEDRA,cal,t-.16,t+.16,5.95,6.7,0,.28,{bajo:true});k.arquivolta(u,PIEDRA,cal,t,11.5,1,1.32,0,.1)
  if(n){for(let i=0;i<9;i++){const a=(i+.5)*PI/9;k.vara(c,'#52595a',[t+cos(a)*.3,4.8+sin(a)*.3,-.66],[t+cos(a)*.94,4.8+sin(a)*.94,-.66],.02,3)}k.moldura(c,'solid','#52595a',arco(t,4.8,.62,.62,0,180,10),arco(t,4.8,.58,.58,0,180,10),-.67,-.65);k.panel(c,'solid','#52595a',t-.97,t+.97,4.7,4.8,-.65)
   for(const l of L){k.panel(c,'glass','#36414a',t+l*.46-.36,t+l*.46+.36,.75,3.2,-.67);k.panel(c,'solid','#c9cbc6',t+l*.46-.4,t+l*.46-.36,.65,3.3,-.65);k.panel(c,'solid','#c9cbc6',t+l*.46+.36,t+l*.46+.4,.65,3.3,-.65)}k.panel(c,'solid','#c9cbc6',t-.86,t+.86,3.25,3.33,-.65)}
 }
 yield
 if(n){
  for(let i=0;i<4;i++){const a=[-5.55,-1.8,1.8,5.55];k.caja(c,PIEDRA,cal,a[i]-.5,a[i]+.5,7,7.98,-.75,.12,{fondo:true});if(i<3)k.balaustrada(c,a[i]+.5,a[i+1]-.5,7.02,7.95,-.08,cal)}
  k.cornisa(w,PIEDRA,cal,quiebros([[-11.55,-6.45,2],[-6.45,6.45,1.5],[6.45,11.55,2]],0),[[0,6.6],[.1,6.66],[.14,6.85],[.3,6.95],[.3,7.08],[0,7.1]])
  if(n)for(let i=0;i<8;i++){const y=1.75+i*.62;for(const [a,b] of [[-6.4,-4.95],[-2.2,-1.4],[1.4,2.2],[4.95,6.4]])if(y<6)k.panel(c,PIEDRA,tono(arenisca,.72),a,b,y,y+.035,.006)}
  // Marquesina de hierro y vidrio, colgada de tirantes.
  k.hacia(c,'solid','#3a4244',[[-6,4.95,.05],[6,4.95,.05],[6,4.75,2.3],[-6,4.75,2.3]],0,1,0);k.hacia(c,'solid','#4a5354',[[-6,4.9,.05],[6,4.9,.05],[6,4.7,2.3],[-6,4.7,2.3]],0,-1,0);k.caja(c,'solid',fierro,-6,6,4.55,4.9,2.28,2.34,{fondo:true,bajo:true});for(const l of L)k.hacia(c,'solid',fierro,[[l*6,4.6,0],[l*6,4.6,2.3],[l*6,4.9,2.3],[l*6,4.95,0]],l,0,0)
  if(n){for(let i=0;i<20;i++)k.panel(c,'solid','#5a6464',-6+i*.6+.1,-6+i*.6+.4,4.6,4.85,2.35);for(const t of [-5.5,-1.8,1.8,5.5])k.vara(c,fierro,[t,6.3,.05],[t,4.85,2.1],.018,4)}
  yield
 }
 for(const t of [-5.5,-1.8,1.8,5.5])k.columna(c,t,-.35,7.98,13.7,.34,cal,{cap:.75})
 yield
 const E=[[-11.6,-6.4,2.4],[-6.4,6.4,1.65],[6.4,11.6,2.4]]
 k.cornisa(w,PIEDRA,[cal,cal,arenisca,arenisca,cal,cal,manchada,cal,manchada],quiebros(E,-8),[[0,13.65],[.06,13.7],[.06,14.1],[.02,14.15],[.02,14.75],[.25,14.85],[.8,15.05],[.9,15.35],[.8,15.5],[-.6,15.55]])
 for(const [a,b,s] of [[-11.5,-6.5,2.42],[-6.2,6.2,1.67],[6.5,11.5,2.42]])denticulos(k,w,PIEDRA,cal,a,b,14.76,.13,s,s+.22,.3)
 k.hacia(c,PIEDRA,cal,[[-6.4,13.65,-1.4],[6.4,13.65,-1.4],[6.4,13.65,.15],[-6.4,13.65,.15]],0,-1,0)
 if(n)letrero(k,w,tallada,'FERROCARRILES NACIONALES',0,14.25,.42,1.67,1.71,'#3e3a33',.1)
 yield
 // Ático: torreones con su fecha y pretil con el escudo.
 k.caja(w,PIEDRA,cal,-6.5,6.5,15.5,16.6,-7.8,1.45,{ct:'#a7a296'});k.hacia(w,PIEDRA,cal,[[-11.5,11,-8],[11.5,11,-8],[11.5,16.6,-8],[-11.5,16.6,-8]],0,0,-1)
 for(const l of L){
  const t=l*9;k.caja(w,PIEDRA,cal,t-2.45,t+2.45,15.5,17.25,-7.9,2.15,{ct:'#a7a296',fondo:true})
  k.cornisa(w,PIEDRA,manchada,quiebros([[t-2.45,t+2.45,2.15]],-7.9),[[0,17.05],[.16,17.12],[.2,17.32],[-.2,17.36]]);k.hacia(w,PIEDRA,manchada,[[t-2.6,17.33,2.3],[t+2.6,17.33,2.3],[t+.5,17.8,2.2],[t-.5,17.8,2.2]],0,0,1);k.hacia(w,PIEDRA,manchada,[[t-.5,17.8,2.2],[t+.5,17.8,2.2],[t+.5,17.8,-7.8],[t-.5,17.8,-7.8]],0,1,0);for(const g of L)k.hacia(w,PIEDRA,manchada,[[t+g*.5,17.8,2.2],[t+g*2.6,17.33,2.3],[t+g*2.6,17.33,-7.9],[t+g*.5,17.8,-7.8]],g*.3,1,0)
  if(n){k.panel(w,PIEDRA,tono(cal,.76),t-1.2,t+1.2,15.98,16.72,2.158);k.panel(w,PIEDRA,cal,t-1.13,t+1.13,16.05,16.65,2.165);letrero(k,w,tallada,l<0?'1913':'1917',t,16.16,.38,2.165,2.22,'#b3a583',.3)}
 }
 pretil(k,w,-6.4,6.4,15.5,16.6,1.5,[-6,-1.95,1.95,6]);for(const l of L)k.caja(w,PIEDRA,cal,l*1.95-.42,l*1.95+.42,16.6,17.25,1,1.62,{fondo:true})
 // Escudo de Colombia entre banderas, y el cóndor.
 k.caja(w,PIEDRA,manchada,-1.5,1.5,16.6,17.3,1,1.5,{fondo:true});escudo(k,w,0,16.8,.92,1.52,'#c3b694',{condor:false})
 if(n){for(const l of L){for(let i=0;i<3;i++){k.vara(w,'#8b8270',[l*(.7+i*.12),16,1.7],[l*(1.25+i*.3),18.25-i*.2,1.8-i*.08],.04,4);k.hacia(w,PIEDRA,i&1?'#a99c7e':'#bfb18e',[[l*(1+i*.18),17.8-i*.12,1.86-i*.08],[l*(1.4+i*.2),17.6-i*.1,1.8-i*.08],[l*(1.55+i*.12),15.95+i*.15,1.72-i*.08],[l*(1.05+i*.14),15.75+i*.12,1.86-i*.08]],0,0,1)}}
  condor(k,w,0,18.02,1.45)}
 yield
 // Patio del frente: asfalto con cajones amarillos, reja negra y grada de entrada.
 if(n){
  for(let i=0;i<3;i++)k.caja(w,PIEDRA,manchada,-6.2,6.2,-.6,.6-i*.2,1.5,2.4+i*.35,{bajo:false})
  k.reja(w,[-28.4,18.35],[23.6,18.35],{c:'#1e2224',alto:2.1,poste:3.2,paso:.16});k.reja(w,[23.6,18.35],[23.6,1.6],{c:'#1e2224',alto:2.1,poste:3.2,paso:.16});k.reja(w,[-42.4,18.35],[-34.6,18.35],{c:'#1e2224',alto:2.1,poste:2.6,paso:.16})
  // Portones abiertos y talanquera.
  k.reja(w,[-28.4,18.35],[-28.1,14.8],{c:'#1e2224',alto:2.1,poste:3.5,paso:.16})
 }
 yield
}
// Coche de pasajeros vinotinto de los Ferrocarriles: lámina acanalada abajo, faja de ventanas y techo azul gris.
function coche(k,w,[t,c,l],i){
 const {n}=k,s=carrilesAnden[c][0],a=1.42,y=k.altura(...en(w,t,s))-w.y+.2,v='#7d2230',t0=t-l/2,t1=t+l/2
 for(const g of [-1,1]){
  k.hacia(w,'solid',v,[[t0,y+.95,s+g*a],[t1,y+.95,s+g*a],[t1,y+3.25,s+g*a],[t0,y+3.25,s+g*a]],0,0,g)
  k.hacia(w,'solid','#6f8d98',[[t0,y+3.2,s+g*(a+.06)],[t1,y+3.2,s+g*(a+.06)],[t1,y+3.75,s+g*a*.62],[t0,y+3.75,s+g*a*.62]],0,.5,g);k.hacia(w,'solid','#7f9ba5',[[t0,y+3.75,s+g*a*.62],[t1,y+3.75,s+g*a*.62],[t1,y+3.92,s],[t0,y+3.92,s]],0,1,g*.2)
  if(n){k.hacia(w,'glass','#3c4a52',[[t0+2.2,y+2.05,s+g*(a+.012)],[t1-2.2,y+2.05,s+g*(a+.012)],[t1-2.2,y+2.85,s+g*(a+.012)],[t0+2.2,y+2.85,s+g*(a+.012)]],0,0,g);k.hacia(w,'solid','#33434c',[[t0+3,y+.62,s+g*a*.93],[t1-3,y+.62,s+g*a*.93],[t1-3,y+.96,s+g*a*.93],[t0+3,y+.96,s+g*a*.93]],0,0,g)}
  if(n){const N=round((l-4.4)/1.25);for(let j=0;j<=N;j++){const u=t0+2.2+(l-4.4)*j/N;k.hacia(w,'solid',v,[[u-.13,y+2.02,s+g*(a+.02)],[u+.13,y+2.02,s+g*(a+.02)],[u+.13,y+2.88,s+g*(a+.02)],[u-.13,y+2.88,s+g*(a+.02)]],0,0,g)}
   for(let j=0;j<4;j++)k.hacia(w,'solid','#a4604f',[[t0+.1,y+1.08+j*.2,s+g*(a+.015)],[t1-.1,y+1.08+j*.2,s+g*(a+.015)],[t1-.1,y+1.13+j*.2,s+g*(a+.015)],[t0+.1,y+1.13+j*.2,s+g*(a+.015)]],0,0,g)
   for(const u of [t0+1.1,t1-1.1]){k.hacia(w,'solid','#5f1723',[[u-.42,y+1,s+g*(a+.02)],[u+.42,y+1,s+g*(a+.02)],[u+.42,y+2.95,s+g*(a+.02)],[u-.42,y+2.95,s+g*(a+.02)]],0,0,g);k.hacia(w,'glass','#33414a',[[u-.26,y+2.1,s+g*(a+.03)],[u+.26,y+2.1,s+g*(a+.03)],[u+.26,y+2.8,s+g*(a+.03)],[u-.26,y+2.8,s+g*(a+.03)]],0,0,g)}}
 }
 for(const [u,g] of [[t0,-1],[t1,1]]){
  k.hacia(w,'solid',v,[[u,y+.95,s-a],[u,y+.95,s+a],[u,y+3.25,s+a],[u,y+3.25,s-a]],g,0,0);k.hacia(w,'solid','#6f8d98',[[u,y+3.25,s-a],[u,y+3.25,s+a],[u,y+3.85,s+a*.5],[u,y+3.85,s-a*.5]],g,0,0)
  if(n)for(const e of [-.62,.62])k.caja(w,'solid','#26282a',min(u,u+g*.3),max(u,u+g*.3),y+1.05,y+3.1,s+e-.17,s+e+.17,{fondo:true,bajo:true})
 }
 k.hacia(w,'solid','#22262a',[[t0,y+.96,s-a],[t1,y+.96,s-a],[t1,y+.96,s+a],[t0,y+.96,s+a]],0,-1,0)
 if(n)for(const u of [t0+2.7,t1-2.7]){k.caja(w,'solid','#24282b',u-1.45,u+1.45,y+.35,y+.75,s-.95,s+.95,{fondo:true,bajo:true});if(n&&c)for(const e of [-.95,.95])k.lamina({o:en(w,u+e,s-.98),d:[-w.d[0],-w.d[1]],n:[-w.n[0],-w.n[1]],y:w.y},'solid','#5d5a56',arco(0,y+.42,.42,.42,0,360,8).slice(0,-1),0)}
}
// Locomotora de vapor con su ténder, en verde oscuro.
function vapor(k,w){
 const {n}=k,s=carrilesAnden[locomotora[1]][0],t=locomotora[0],y=k.altura(...en(w,t,s))-w.y+.2,ve='#23443c',ne='#1f2426',ox='#6b4433',N=n?12:6
 // La caldera mira al vestíbulo (t menor).
 k.vara(w,ve,[t-7.2,y+2.15,s],[t+1.2,y+2.15,s],.78,N);k.vara(w,ne,[t-8.2,y+2.15,s],[t-7.2,y+2.15,s],.84,N);k.lamina({o:en(w,t-8.21,s),d:[w.n[0],w.n[1]],n:[-w.d[0],-w.d[1]],y:w.y},'solid','#2d3335',arco(0,y+2.15,.84,.84,0,360,N).slice(0,-1),0)
 k.vara(w,ne,[t-7.7,y+2.8,s],[t-7.7,y+3.95,s],.24,N);if(n)k.vara(w,ne,[t-7.7,y+3.85,s],[t-7.7,y+4,s],.32,N);for(const u of [-5.4,-2.6])k.vara(w,ve,[t+u,y+2.7,s],[t+u,y+3.35,s],.36,N)
 k.caja(w,'solid',ne,t-8.6,t+3.6,y+1.05,y+1.3,s-1.25,s+1.25,{fondo:true,bajo:true});k.caja(w,'solid',ve,t+1.2,t+3.5,y+1.3,y+3.55,s-1.25,s+1.25,{fondo:true});k.caja(w,'solid',ne,t+1,t+3.8,y+3.55,y+3.68,s-1.4,s+1.4,{fondo:true,bajo:true})
 k.caja(w,'solid',ve,t+4.2,t+8.6,y+1.05,y+2.75,s-1.25,s+1.25,{fondo:true,bajo:true});k.caja(w,'solid',ne,t+4.4,t+8.4,y+2.75,y+3.05,s-1.05,s+1.05,{fondo:true})
 if(!n)return
 for(const g of [-1,1]){k.hacia(w,'glass','#303a3f',[[t+1.7,y+2.3,s+g*1.26],[t+3,y+2.3,s+g*1.26],[t+3,y+3.2,s+g*1.26],[t+1.7,y+3.2,s+g*1.26]],0,0,g);k.caja(w,'solid',ne,t-7.9,t-6.6,y+.5,y+1.1,s+g*1.05-.25,s+g*1.05+.25,{fondo:true,bajo:true});k.vara(w,'#8b8b86',[t-6.6,y+.72,s+g*1.2],[t+.2,y+.66,s+g*1.2],.05,4)
  for(const [u,r] of [[-5,.58],[-3.5,.58],[-2,.58],[-.5,.58],[-7.6,.34],[5.2,.4],[6.4,.4],[7.6,.4]])k.vara(w,ox,[t+u,y+r+.02,s+g*.6],[t+u,y+r+.02,s+g*.78],r,n?8:8)}
 k.hacia(w,'solid',ne,[[t-8.6,y+1.05,s-1.2],[t-8.6,y+1.05,s+1.2],[t-9.4,y+.25,s+.5],[t-9.4,y+.25,s-.5]],-1,.3,0);k.vara(w,'#d8d3bd',[t-8.3,y+3.15,s],[t-8.55,y+3.15,s],.2,8)
}
function* andenes(k,s){
 const {n}=k,w={...ejeAnden,y:0},L=[-1,1],{t0,t1,s0,s1,eje,alto}=anden
 const nivel=t=>k.altura(...en(ejeAnden,t,eje))
 // Vías con balasto.
 if(!k.lejos)for(const [c,a,b] of carrilesAnden){const l=[],P=n?12:2;for(let i=0;i<=P;i++)l.push(en(ejeAnden,a+(b-a)*i/P,c));yield* dibujarRieles(k.b,l,n)}
 // Las del patio, entre el pasto, van sin traviesas.
 if(!k.lejos)for(const r of rielesPatio){const l=[],P=n?4:1;for(let i=1;i<r.length;i++)for(let j=0;j<P;j++)l.push([r[i-1][0]+(r[i][0]-r[i-1][0])*j/P,r[i-1][1]+(r[i][1]-r[i-1][1])*j/P]);l.push(r.at(-1));yield* dibujarRieles(k.b,l,0)}
 // Andén central y su cubierta a dos aguas en postes amarillos.
 const M=n?10:3
 for(let i=0;i<M;i++){
  const a=t0+(t1-t0)*i/M,b=t0+(t1-t0)*(i+1)/M,y=[nivel(a),nivel(b)],P=(t,h,u)=>[t,(t===a?y[0]:y[1])+h,u]
  k.hacia(w,'concretoFoto','#a7a59c',[P(a,alto,s0),P(b,alto,s0),P(b,alto,s1),P(a,alto,s1)],0,1,0)
  for(const [u,g] of [[s0,-1],[s1,1]])k.hacia(w,'concretoFoto','#85837b',[P(a,-.3,u),P(b,-.3,u),P(b,alto,u),P(a,alto,u)],0,0,g)
  for(const g of L){
   k.hacia(w,'solid','#7da0b5',[P(a,5.2,eje),P(b,5.2,eje),P(b,4.45,eje+g*3.7),P(a,4.45,eje+g*3.7)],0,1,g*.2);k.hacia(w,'solid','#46535a',[P(a,5.15,eje),P(b,5.15,eje),P(b,4.4,eje+g*3.7),P(a,4.4,eje+g*3.7)],0,-1,0);k.hacia(w,'solid','#33525f',[P(a,4.25,eje+g*3.7),P(b,4.25,eje+g*3.7),P(b,4.47,eje+g*3.7),P(a,4.47,eje+g*3.7)],0,0,g)
   if(n)k.vara(w,'#2c3436',P(a,4.6,eje+g*1.9),P(b,4.6,eje+g*1.9),.06,3)
  }
  if(i%4===3)yield
 }
 for(const [t,g] of [[t0,-1],[t1,1]])k.hacia(w,'concretoFoto','#85837b',[[t,nivel(t)-.3,s0],[t,nivel(t)-.3,s1],[t,nivel(t)+alto,s1],[t,nivel(t)+alto,s0]],g,0,0)
 if(n)for(let t=t0+3,i=0;t<t1;t+=6.4,i++){
  const y=nivel(t)
  k.caja(w,'solid','#c8982d',t-.13,t+.13,y+alto,y+2.75,eje-.13,eje+.13,{fondo:true});k.caja(w,'solid','#2c3436',t-.13,t+.13,y+2.75,y+5.1,eje-.13,eje+.13,{fondo:true})
  k.vara(w,'#2c3436',[t,y+4.5,eje-3.5],[t,y+4.5,eje+3.5],.07,3)
  if(n)for(const g of L){const A=arco(0,3.1,1.7,1.5,0,90,3).map(([u,h])=>[t,y+h,eje+g*(1.75-u+.05)]);for(let j=1;j<A.length;j++)k.vara(w,'#2c3436',A[j-1],A[j],.05,3)}
  if(i%7===6)yield
 }
 yield
 if(!k.lejos)for(const [i,c] of coches.entries()){coche(k,w,c,i);yield}
 if(!k.lejos)vapor(k,w);yield
 // Topes de concreto al final de cada vía.
 for(const [c] of carrilesAnden){const t=c>9?2.7:.7,y=nivel(t);k.caja(w,'concretoFoto','#8d8b80',t-.7,t+.7,y-.2,y+1.15,c-1.25,c+1.25,{fondo:true});for(const g of L)k.caja(w,'solid','#6d5a48',t+.7,t+.95,y+.75,y+1.05,c+g*.6-.2,c+g*.6+.2,{bajo:true})}
 yield
}
// Fila de vanos en una cara: ventana de arco rebajado o recta, con reja.
// Los parteluces y el alféizar van sólo en las caras que dan a la calle (fina).
function fila(k,w,l,N,y0,y1,a,c,{arqueada=false,mitad=0,marco='#4c6a7a',m='glass',fina=false}={}){
 for(let i=0;i<N;i++){const t=-l/2+l*(i+.5+mitad)/N;k.lamina(w,m,c,arqueada?[[t-a/2,y0],[t+a/2,y0],[t+a/2,y1-.25],[t+a*.25,y1],[t-a*.25,y1],[t-a/2,y1-.25]]:rect(t-a/2,t+a/2,y0,y1),.03);if(k.n&&fina){for(const u of [-.17,.17])k.panel(w,'solid',marco,t+u*a-.03,t+u*a+.03,y0,y1-.05,.045);k.panel(w,'solid',marco,t-a/2,t+a/2,y0+(y1-y0)*.62,y0+(y1-y0)*.62+.05,.045);k.panel(w,PIEDRA,'#c9c5b8',t-a/2-.08,t+a/2+.08,y0-.14,y0,.05)}}
}
function* patiosSabana(k,s){
 const {n}=k,base=r=>max(...r.map(p=>k.altura(...p)))+.17,lado=(p,a,z,y)=>{
  // Marco de una cara del predio p, mirando hacia afuera.
  const w={...frente(a,z),y};if(dentro(p,w.o[0]+w.n[0]*.4,w.o[1]+w.n[1]*.4)){w.d=w.d.map(v=>-v);w.n=w.n.map(v=>-v)}
  return w
 }
 s.ground(patioFrente,.186,'#a9a9ac','road',true)
 if(n){const f=frenteSabana;for(let i=0;i<17;i++)for(const v of [5,12.6]){const a=en(f,-25+i*2.75,v),b=en(f,-25+i*2.75+(v>9?-.9:.9),v+4.6);s.strip(a,b,.11,.2,'#d0b248','solid',true)}s.strip(en(f,-25,11),en(f,21.5,11),.11,.2,'#d0b248','solid',true)}
 yield
 for(const {n:que,p,h} of [...cuerposSabana,...cuerposBodega]){
  const y=base(p),q=orden(p)
  if(que==='largo'){
   // Dos pisos: occidente de ladrillo pintado de blanco abajo; oriente encalado, con alero sobre la vía.
   cuerpo(k,p,y,h,PIEDRA,'#dcd9cd','#9d9f9b')
   for(const [a,z] of [[p[0],p[1]],[p[1],p[2]],[p[2],p[3]]]){
    const w=lado(p,a,z,y),l=w.l,N=round(l/4.6)
    k.panel(w,LAD,'#a96f55',-l/2,l/2,4.7,h+.02,.05);k.panel(w,LAD,'#e3e1d8',-l/2,l/2,-.8,4.7,.05)
    if(n){const f={...w,o:en(w,0,.05)};fila(k,f,l,N,1.6,3.6,1.7,'#39444a',{marco:'#3f6d8c'});fila(k,f,l,N,5.7,7.9,1.5,'#39444a',{arqueada:true,marco:'#5d5a50'});k.caja(f,LAD,'#e9e6dc',-l/2,l/2,4.62,4.8,0,.08,{bajo:true});k.caja(f,LAD,'#8a5743',-l/2,l/2,h-.9,h-.7,0,.12,{bajo:true});k.panel(f,LAD,'#8d9298',-l/2,l/2,-.8,.8,.03)
     }
    yield
   }
   {const w=lado(p,p[4],p[5],y),l=w.l,N=round(l/4.4)
    k.panel(w,PIEDRA,'#e9e6db',-l/2,l/2,-.6,h,.04);if(n){fila(k,{...w,o:en(w,0,.04)},l,N,5.9,7.7,1.6,'#39444a',{marco:'#3a3f40'});fila(k,{...w,o:en(w,0,.04)},l,N,.9,2.7,1.3,'#39444a',{marco:'#54606a'});fila(k,{...w,o:en(w,0,.04)},l,round(N/3),0,2.7,1.5,'#4a565c',{mitad:.18,m:'solid'})}
    k.hacia(w,'solid','#5d625f',[[-l/2,4.5,0],[l/2,4.5,0],[l/2,3.9,2.4],[-l/2,3.9,2.4]],0,1,0);k.hacia(w,'solid','#3d4140',[[-l/2,4.42,0],[l/2,4.42,0],[l/2,3.82,2.4],[-l/2,3.82,2.4]],0,-1,0);k.panel(w,'solid','#33383a',-l/2,l/2,3.75,3.92,2.4)
    if(n)for(let i=0;i<=N;i+=2)k.vara(w,'#33383a',[-l/2+l*i/N,2.9,.05],[-l/2+l*i/N,4,2.1],.05,3)}
   yield;continue
  }
  if(que==='ladrillo'){
   cuerpo(k,p,y,h,LAD,'#b0705a','#8f938f')
   for(let i=0;i<4;i++){const w=lado(p,q[i],q[(i+1)%4],y),calle=w.n[0]>.8
    if(!n){for(const e of [5.9,9.7])k.panel(w,'glass','#76828a',-w.l/2+1,w.l/2-1,e,e+2.1,.03);continue}
    k.caja(w,'concretoFoto','#9a988d',-w.l/2,w.l/2,3.95,4.25,0,.5,{bajo:true});k.caja(w,'concretoFoto','#9a988d',-w.l/2,w.l/2,2.35,2.65,0,.12,{bajo:true})
    for(const e of [2.7,5.9,9.7]){const H=e<3?1.2:2.1,l=w.l-2;k.panel(w,'glass','#76828a',-l/2,l/2,e,e+H,.03);const N=round(l/(n?1.3:4));for(let j=0;j<=N;j++)if(calle||j%3===0)k.panel(w,'solid','#d5d6cf',-l/2+l*j/N-.03,-l/2+l*j/N+.03,e,e+H,.045);k.panel(w,'solid','#d5d6cf',-l/2,l/2,e+H-.55,e+H-.5,.046)}
    for(let j=0;j<4;j++){const t=-w.l/2+w.l*(j+.5)/4;k.caja(w,'concretoFoto','#8d8b80',t-.22,t+.22,-.5,3.95,0,.4)}
    yield}
   continue
  }
  if(que==='casona'){
   // Antiguo edificio de Calle 13: piso noble de ocre manchado con balcones, gran alero y primer piso encalado.
   cuerpo(k,p,y,h,PIEDRA,'#c6b48c','#8b8478')
   for(let i=0;i<4;i++){
    const w=lado(p,p[(i+1)%4],p[i],y)
    const l=w.l,N=round(l/4.4);k.panel(w,PIEDRA,'#e4e2da',-l/2,l/2,-1,4.4,.04);k.cornisa(w,PIEDRA,['#b3a27c','#b3a27c','#8f8064','#a5977a','#8f8064'],[[-l/2,0],[l/2,0]],[[0,7.7],[.5,8.1],[1.05,8.35],[1.1,8.6],[1,8.7],[-.2,8.72]]);k.caja(w,PIEDRA,'#c9b891',-l/2,l/2,8.7,h+.1,-.4,.1,{fondo:true})
    if(!n)continue
    const fina=i===3||i===2;fila(k,{...w,o:en(w,0,.04)},l,N,1.1,3.3,1.5,'#33393b',{marco:'#23282a',fina});fila(k,w,l,N,5.2,7.3,2,'#2c3133',{marco:'#23282a',fina});k.caja(w,PIEDRA,'#b3a27c',-l/2,l/2,4.35,4.75,0,.2,{bajo:true})
    if(fina){for(let j=0;j<N;j++){const t=-l/2+l*(j+.5)/N;k.reja(w,[t-1.1,.32],[t+1.1,.32],{y:4.95,alto:.8,paso:.24,c:'#25292a',poste:2.2,punta:0})}for(let j=0;j<14;j++){const t=-l/2+l*azar(j,i),e=.25+.5*azar(i,j);k.hacia(w,PIEDRA,'#8c7d60',[[t-e/2,7.7,.02],[t+e/2,7.7,.02],[t+e/4,7.7-1.6*azar(j,i,2),.02],[t-e/4,7.7-1.3*azar(j,i,2),.02]],0,0,1)}}
    yield}
   continue
  }
  const teja=que==='teja'||que==='cobertizo',c={vestibulo:'#d9d5c6',taller:'#b8836a',galpon:'#b3b0a2',teja:'#e3e0d6',cobertizo:'#d8cfba'}[que]
  cuerpo(k,p,y,h,que==='taller'?LAD:PIEDRA,c,que==='galpon'?'#8d9c86':que==='taller'?'#7f8784':'#8e9a9c','concretoFoto')
  if(teja){ // Dos aguas sobre el eje largo.
   const m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],A=m(p[1],p[2]),B=m(p[0],p[3]),e=frente(A,B),w={...e,y},V=r=>enMarco(e,...r)
   for(const l of [[p[0],p[1]],[p[3],p[2]]]){const [a,b]=l.map(V),g=Math.sign(a[1]);k.hacia(w,'clay','#b06a4c',[[a[0],h-.15,a[1]+g*.5],[b[0],h-.15,b[1]+g*.5],[-e.l/2,h+2,0],[e.l/2,h+2,0]],0,1,g*.4)}
   for(const [a,b,t] of [[p[0],p[3],e.l/2],[p[1],p[2],-e.l/2]]){const [u,v]=[V(a),V(b)];k.hacia(w,PIEDRA,c,[[u[0],h-.1,u[1]],[v[0],h-.1,v[1]],[t,h+2,0]],Math.sign(t),0,0)}
  }
  if(n)for(let i=0;i<p.length;i++){const w=lado(p,p[(i+1)%p.length],p[i],y);if(w.l<12)continue;fila(k,w,w.l,round(w.l/5),1.3,min(3.6,h-1.6),1.5,'#3c464a',{marco:'#3d4446'})}
  yield
 }
}

// ---------- Iglesia de Las Cruces ----------
const tolete='#c3a489',sardinel='#a0826a',zoc='#bfb193',crema2='#e6d3a4',cupula='#cf8a72',azul='#3f5a9c'
// Ventana de hierro con la cruz azul de vidrio.
function vitral(k,w,t,a,y0,y1,s=-.4,{marco=true,cruz=true}={}){
 const {n}=k,c=medioPunto(t,a,y0,y1,n?10:6)
 if(!n){k.lamina(w,'glass','#5f7177',c,.04);return c}
 if(!n)s=-.05
 k.vano(w,c,s,0,LAD,sardinel,'glass','#66787c')
 if(marco){k.moldura(w,LAD,sardinel,arco(t,y1-a/2,a/2+.42,a/2+.42,0,180,8),arco(t,y1-a/2,a/2,a/2,0,180,8),0,.04,false,true);k.panel(w,PIEDRA,zoc,t-a/2-.1,t+a/2+.1,y0-.22,y0,.05)}
 if(cruz){const g=a*.095,m=y0+(y1-y0)*.68;k.panel(w,'solid',azul,t-g,t+g,y0+.05,y1-.12,s+.03);k.panel(w,'solid',azul,t-a/2,t+a/2,m-g,m+g,s+.032)}
 if(n){const N=round((y1-y0)/.8);for(let i=1;i<N;i++){const y=y0+(y1-y0)*i/N,e=y>y1-a/2?Math.sqrt(max(0,a*a/4-(y-y1+a/2)**2)):a/2;k.panel(w,'solid','#3a4245',t-e,t+e,y-.015,y+.015,s+.045)}for(const u of [-.26,.26])k.panel(w,'solid','#3a4245',t+u*a-.013,t+u*a+.013,y0,y1-a*.14,s+.045)}
 return c
}
// Cara de torre: arco abajo, cinco nichos de antepecho blanco, arquillos ciegos y ventanas altas.
function caraTorre(k,w,m,H,{abajo=[2.2,2.4,6.3],altas=3,wa=.72,portal=false}={}){
 const {n}=k,N=5,g=(m*2-2.6)/N,ny=[9.6,11.4],ay=[14.5,H-2.1],pa=(m*2-2.7)/altas
 const nichos=Array.from({length:N},(_,i)=>medioPunto(-m+1.3+g*(i+.5),g*.62,ny[0],ny[1],4)),altos=Array.from({length:altas},(_,i)=>medioPunto(-m+1.35+pa*(i+.5),wa,ay[0],ay[1],4))
 const base=portal?null:medioPunto(0,abajo[0],abajo[1],abajo[2],n?10:6)
 k.lamina(w,LAD,tolete,rect(-m,m,-4.5,H),0,n?[...(base?[base]:[]),...nichos,...altos]:[])
 if(!n){for(const p of [...altos,...(base?[base]:[])])k.lamina(w,'glass','#59696f',p,.05);return}
 if(base)vitral(k,w,0,...abajo)
 for(const p of nichos){k.vano(w,p,-.45,0,LAD,sardinel,LAD,tono(tolete,.62));if(!n)continue;const [a,b]=[p[0][0],p[1][0]];k.hacia(w,PIEDRA,'#e2ddcd',[[a,ny[0],.03],[b,ny[0],.03],[b,ny[0]+.62,-.43],[a,ny[0]+.62,-.43]],0,.6,1)}
 for(const [i,p] of altos.entries()){k.vano(w,p,-.4,0,LAD,sardinel,'glass',i===(altas-1)/2?'#3a57a0':'#6d8086');if(n)for(let j=1;j<6;j++){const y=ay[0]+(ay[1]-wa/2-ay[0])*j/6;k.panel(w,'solid','#3a4245',p[0][0],p[1][0],y-.015,y+.015,-.37)}}
 // Arquillos ciegos y tableros sobre las ventanas.
 if(n){const c=7,q=(m*2-2.3)/c;for(let i=0;i<c;i++){k.panel(w,LAD,tono(tolete,.66),-m+1.15+q*(i+.22),-m+1.15+q*(i+.78),12.5,13.2,.012);if(i<5)k.panel(w,LAD,tono(tolete,.72),-m+1.4+(m*2-2.8)*(i+.12)/5,-m+1.4+(m*2-2.8)*(i+.88)/5,H-1.55,H-1.25,.012)}}
 for(const l of [-1,1])k.caja(w,LAD,tono(tolete,1.04),l<0?-m-.2:m-.95,l<0?-m+.95:m+.2,-4.5,H,0,.2)
}
const cuadro=(t,s,m)=>[[t-m,s-m],[t-m,s+m],[t+m,s+m],[t+m,s-m]]
// Cornisas que dan la vuelta a la torre, en ladrillo salido.
function molduras(k,w,t,s,m,ys,c=sardinel){for(const [y,h,v] of ys)k.cornisa(w,LAD,c,cuadro(t,s,m+.2),k.n?[[0,y],[v*.45,y+h*.25],[v*.45,y+h*.5],[v,y+h*.6],[v,y+h*.9],[-.1,y+h]]:[[0,y],[v,y+h*.6],[-.1,y+h]],true)}
// Cúpula de tableta con nervios crema.
function media(k,w,t,s,y,r,h,{nervios=8,ojos=0}={}){
 const {n}=k,c=en(w,t,s),N=n?16:8,M=n?5:3,g=giro(w),P=Array.from({length:M+1},(_,i)=>{const a=i/M*PI/2;return [i===M?.003:r*cos(a),h*sin(a)]})
 k.revolucion(c,w.y+y,[[r*1.07,-.45],[r*1.07,-.12],[r*1.02,0]],N,PIEDRA,crema2,{giro:g});k.revolucion(c,w.y+y,P,N,LAD,(i,j)=>j&1?cupula:tono(cupula,1.05),{giro:g})
 if(!n)return
 for(let i=0;i<nervios;i++){const a=g+(i+.5)*2*PI/nervios,u=[cos(a),sin(a)],v=[-u[1],u[0]],b=r*.075,pt=([q,e],l,x)=>[c[0]+u[0]*(q+x)+v[0]*l,w.y+y+e+x*.4,c[1]+u[1]*(q+x)+v[1]*l]
  for(let j=1;j<=M;j++){const A=P[j-1],B=P[j],f=b*(1-.75*(j-1)/M),e=b*(1-.75*j/M);k.poli(PIEDRA,crema2,[pt(A,-f,.05),pt(A,f,.05),pt(B,e,.05),pt(B,-e,.05)],u[0],.8*j/M,u[1])}
  // Ojos de buey entre nervios.
  if(ojos&&n&&i%1===0){const a2=g+i*2*PI/nervios,U=[cos(a2),sin(a2)],V=[-U[1],U[0]],q=.52,R0=r*cos(q*PI/2),Y0=h*sin(q*PI/2),nx=cos(q*PI/2),ny=sin(q*PI/2)*r/h,L=hypot(nx,ny),E=(x,m,f)=>{const X=R0+f*nx/L-m*ny/L,Y=Y0+f*ny/L+m*nx/L;return [c[0]+U[0]*X+V[0]*x,w.y+y+Y,c[1]+U[1]*X+V[1]*x]}
   for(const [ra,rb,f,m,col] of [[.62,.42,.16,PIEDRA,crema2],[.42,.003,.12,'glass','#3a474d']])for(let j=0;j<12;j++){const p=x=>j*PI/6+x,z=(R,x)=>E(cos(p(x))*R*1.35,sin(p(x))*R,f);const C=[z(ra,0),z(ra,PI/6),z(rb,PI/6),z(rb,0)];k.poli(m,col,rb<.01?C.slice(0,3):C,U[0]*nx,ny,U[1]*nx)}}
 }
}
function* cruces(k,s){
 const {n}=k,w={...frenteCruces,y:cotaCruces},L=[-1,1],HL=21.4
 // Torres de los lados: discos crema donde irían los relojes y cúpula de nervios.
 for(const [t,sc,m] of torresCruces.slice(0,2)){
  for(let q=0;q<4;q++){const f={...girado(w,t,sc,q),y:w.y};f.o=en(f,0,m);if(q&&(q===2||(q===1)===(t<0))){k.panel(f,LAD,tolete,-m,m,q===2?-4.5:6,HL,0);if(n&&q===2)for(const x of [-1.1,0,1.1])k.panel(f,'glass','#59696f',x-.36,x+.36,14.5,HL-2.3,.03);continue}caraTorre(k,f,m,HL)}
  yield
  molduras(k,w,t,sc,m,n?[[8.2,.7,.4],[13.5,.65,.45],[HL-.95,1.1,.85]]:[[HL-.95,1.1,.85]]);k.tapa(w,'concretoFoto','#8f836f',cuadro(t,sc,m+.3),HL+.12)
  k.caja(w,LAD,sardinel,t-m+.45,t+m-.45,HL,HL+1.35,sc-m+.45,sc+m-.45,{fondo:true})
  for(let q=0;q<4;q++){const f={...girado(w,t,sc,q),y:w.y};f.o=en(f,0,m-.42);if(!k.lejos)k.reloj(f,0,HL+1.3,.95,.18,{agujas:false,esfera:'#e7dcb9',aro:crema2});if(n)for(const l of L)k.caja(f,LAD,sardinel,l*(m-1)-.5,l*(m-1)+.5,HL+1.3,HL+1.75,-.7,.05,{fondo:true})}
  media(k,w,t,sc,HL+2.1,2.45,2.9);k.vara(w,'#4a4d4e',[t,HL+4.95,sc],[t,HL+7.4,sc],.03,4);k.revolucion(en(w,t,sc),w.y+HL+4.85,[[.22,0],[.1,.25],[.003,.5]],6,PIEDRA,crema2)
  yield
 }
 { // Torre del reloj, con la puerta mayor.
  const [t,sc,m]=torresCruces[2],HC=22,HB=30.4
  for(let q=0;q<4;q++){
   const f={...girado(w,t,sc,q),y:w.y};f.o=en(f,0,m)
   if(q===2)k.panel(f,LAD,tolete,-m,m,12,HC,0)
   else if(q===0){
    // Portal de arco con reja y dos lápidas de mármol.
    const N=5,g=5.6/N,arcoP=medioPunto(0,4.3,.02,6.2,n?16:8),nich=Array.from({length:N},(_,i)=>medioPunto(-2.8+g*(i+.5),.72,9.6,11.4,6)),alt=Array.from({length:5},(_,i)=>medioPunto((i-2)*1.12,.52,14.5,20,6))
    k.lamina(f,LAD,tolete,rect(-m,m,-4.5,HC),0,n?[arcoP,...nich,...alt]:[])
    if(!n){k.lamina(f,'solid','#33261f',arcoP,.05);for(const p of alt)k.lamina(f,'glass','#59696f',p,.05)}
    else{
     k.vano(f,arcoP,-1.5,0,LAD,sardinel,'solid','#241d19');for(const [a,b,z] of [[2.15,2.85,.1]])k.arquivolta(f,LAD,a<2.5?sardinel:tono(tolete,1.08),0,4.05,a,b,0,z)
     hojaPuerta(k,f,0,2.6,.05,4.3,-1.46);if(n){for(let i=0;i<=22;i++){const x=-2.1+i*.191;if(abs(x)<.95)continue;k.vara(f,'#231d1b',[x,.05,-.35],[x,4+Math.sqrt(max(0,4.4-x*x)),-.35],.018,3)}for(const y of [.4,2.4,4])for(const l of L)k.vara(f,'#231d1b',[l*2.12,y,-.35],[l*.95,y,-.35],.025,3)}
     for(const l of L){k.caja(f,PIEDRA,'#ddd8c8',l*3.32-.55,l*3.32+.55,1.7,3.6,0,.27,{bajo:true});if(n)for(let i=0;i<9;i++)k.panel(f,'solid','#a39d8c',l*3.32-.42,l*3.32+.42-.1*(i%3),3.35-i*.18,3.375-i*.18,.275)}
     for(const p of nich){k.vano(f,p,-.45,0,LAD,sardinel,LAD,tono(tolete,.62));if(!n)continue;const [a,b]=[p[0][0],p[1][0]];k.hacia(f,PIEDRA,'#e2ddcd',[[a,9.6,.03],[b,9.6,.03],[b,10.2,-.43],[a,10.2,-.43]],0,.6,1)}
     for(const [i,p] of alt.entries())k.vano(f,p,-.4,0,LAD,sardinel,'glass',i&1?'#6d8086':'#34509c')
     if(n)for(let i=0;i<8;i++)k.lamina(f,LAD,tono(tolete,.66),medioPunto(-2.7+i*.77,.42,12.5,13.2,4),.012)
     for(const l of L)k.caja(f,LAD,tono(tolete,1.04),l<0?-m-.2:m-1.1,l<0?-m+1.1:m+.2,-4.5,HC,0,.2)
    }
   }else{k.panel(f,LAD,tolete,-m,m,-4.5,HC,0);if(n){for(const l of L)k.caja(f,LAD,tono(tolete,1.04),l<0?-m-.2:m-1.1,l<0?-m+1.1:m+.2,-4.5,HC,0,.2);k.lamina(f,'glass','#5f7177',medioPunto(q===1?-2:2,.8,2.6,6,6),.03)}}
   // Campanario.
   const mb=m-.55,h={...f,o:en(f,0,-.55)},v=[-1.5,0,1.5].map(x=>medioPunto(x,.95,23.9,28.9,n?8:5))
   k.lamina(h,LAD,tolete,rect(-mb,mb,HC,HB),0,n?v:[]);for(const [i,p] of v.entries()){if(!n){k.lamina(h,'solid','#35302c',p,.04);continue}k.vano(h,p,-.6,0,LAD,sardinel,'solid','#2e2a27');if(n&&i===1)for(let j=0;j<13;j++)k.panel(h,'solid','#5b5148',-.45,.45,24.1+j*.33,24.24+j*.33,-.2)}
   if(n)for(const l of L)k.caja(h,LAD,tono(tolete,1.04),l<0?-mb-.15:mb-.85,l<0?-mb+.85:mb+.15,HC,HB,0,.15)
   k.reloj(h,0,HB+1.85,1.05,-.1,{esfera:'#eeeade',aro:crema2})
   if((q&1)===1)yield
  }
  molduras(k,w,t,sc,m,n?[[8.2,.7,.4],[13.5,.65,.45],[HC-.9,1,.8]]:[[HC-.9,1,.8]]);k.tapa(w,'concretoFoto','#8f836f',cuadro(t,sc,m+.4),HC+.08)
  k.cornisa(w,PIEDRA,crema2,cuadro(t,sc,m-.4),[[0,HB-.5],[.18,HB-.4],[.18,HB+.1],[.35,HB+.25],[.95,HB+.6],[1,HB+.95],[-.2,HB+1]],true);k.tapa(w,'concretoFoto','#a4977c',cuadro(t,sc,m+.3),HB+.94)
  k.caja(w,LAD,sardinel,t-m+1.1,t+m-1.1,HB+.9,HB+2.2,sc-m+1.1,sc+m-1.1,{fondo:true});media(k,w,t,sc,HB+2.7,2.75,3.3)
  // Veleta.
  k.vara(w,'#3b3f41',[t,HB+5.9,sc],[t,HB+9.2,sc],.045,5);k.vara(w,'#3b3f41',[t-.9,HB+7.9,sc],[t+.9,HB+7.9,sc],.03,4);k.vara(w,'#3b3f41',[t,HB+8.5,sc-.6],[t,HB+8.5,sc+.6],.03,4);k.cara(w,'solid','#3b3f41',[[t+.2,HB+7.95],[t+1.15,HB+8.02],[t+1.15,HB+8.4],[t+.2,HB+8.3]],sc)
  yield
 }
 // Paños entre torres: vitral alto y ojo de buey con la cruz.
 for(const [t0,t1] of [[-6.9,-4.75],[3.55,6.85]]){
  const c=(t0+t1)/2,a=min(1.75,(t1-t0)*.62),f={...w,o:en(w,0,-1.9)}
  const v=medioPunto(c,a,2.6,10.4,8),o=arco(c,16.8,a*.5,a*.5,0,360,n?16:8).slice(0,-1);k.lamina(f,LAD,tolete,rect(t0,t1,-4.5,20.4),0,n?[v,o]:[])
  vitral(k,f,c,a,2.6,10.4);if(n){k.vano(f,o,-.35,0,LAD,sardinel,'glass','#6d8086');k.moldura(f,LAD,sardinel,arco(c,16.8,a*.68,a*.68,0,360,16),arco(c,16.8,a*.5,a*.5,0,360,16),0,.14);k.panel(f,'solid',azul,c-.12,c+.12,16.8-a*.48,16.8+a*.48,-.32);k.panel(f,'solid',azul,c-a*.48,c+a*.48,16.68,16.92,-.318)}
  k.cornisa(f,LAD,sardinel,[[t0,0],[t1,0]],[[0,12.2],[.25,12.4],[.25,12.8],[0,12.9]]);k.cornisa(f,LAD,sardinel,[[t0,0],[t1,0]],[[0,19.6],[.5,20],[.5,20.4],[-1,20.45]])
 }
 // Zócalo de piedra del frente.
 if(n)for(const [t,sc,m] of torresCruces){const g=t>-5&&t<5;for(const [a,b] of g?[[t-m-.3,t-2.2],[t+2.2,t+m+.3]]:[[t-m-.3,t+m+.3]])k.caja(w,PIEDRA,zoc,a,b,-4.5,1.45,sc,sc+m+.32)}
 yield
 // Nave: aislas con arcos ciegos y pretil de arquillos; nave central con teja.
 const teja='#a8644b',HN=17.2
 for(const [s0,s1,N] of [[-22.2,-6.1,4],[-65.6,-43.2,5]]){
  const M=(s1-s0)/2,sm=(s0+s1)/2
  for(const l of L){
   const f={...girado(w,l*11.2,sm,l>0?1:3),y:w.y},c={...girado(w,l*6.4,sm,l>0?1:3),y:w.y},g=2*M/N,ab=1.55
   const v=Array.from({length:N},(_,i)=>medioPunto(-M+g*(i+.5),ab,3.9,8.4,n?10:6));k.lamina(f,LAD,tolete,rect(-M,M,-6,11.4),0,n?v:[]);k.panel(c,LAD,tolete,-M,M,11,HN,0)
   for(let i=0;i<N;i++){const t=-M+g*(i+.5);vitral(k,f,t,ab,3.9,8.4);if(!n)continue;k.moldura(f,LAD,sardinel,arco(t,7.7,g/2-.25,g/2-.25,0,180,8),arco(t,7.7,g/2-.62,g/2-.62,0,180,8),0,.05,false,true);k.caja(f,LAD,tono(tolete,1.04),t-g/2-.28,t-g/2+.28,-1,10.1,0,.2);if(n)k.panel(c,LAD,tono(tolete,.8),t-g/2+.4,t+g/2-.4,14.6,15.4,.012)}
   k.caja(f,PIEDRA,zoc,-M,M,-6,2.2,0,.14);k.cornisa(f,LAD,sardinel,[[-M,0],[M,0]],[[0,10],[.3,10.25],[.3,10.7],[.42,10.95],[.42,11.35],[-.3,11.4]])
   k.panel(f,LAD,'#b0705d',-M,M,11.4,12.6,-.05);k.hacia(f,LAD,sardinel,[[-M,12.6,-.3],[M,12.6,-.3],[M,12.6,.08],[-M,12.6,.08]],0,1,0);if(n)for(let i=0,Q=round(2*M/.8);i<Q;i++)k.panel(f,'solid','#4e3f36',-M+2*M*(i+.3)/Q,-M+2*M*(i+.7)/Q,11.6,12.3,-.035)
   k.hacia(w,'clay',teja,[[l*11,11.9,s0],[l*11,11.9,s1],[l*6.4,13.4,s1],[l*6.4,13.4,s0]],l*.3,1,0);k.cornisa(c,LAD,sardinel,[[-M,0],[M,0]],[[0,HN-.8],[.2,HN-.6],[.45,HN-.3],[.45,HN],[-.1,HN+.05]])
   yield
  }
  k.hacia(w,LAD,tolete,[[-6.4,8,s0<-60?s0:s1],[6.4,8,s0<-60?s0:s1],[6.4,HN,s0<-60?s0:s1],[-6.4,HN,s0<-60?s0:s1]],0,0,s0<-60?-1:1);aguas(k,w,-6.4,6.4,s0,s1,HN,3,teja,{muro:tolete})
  if(s0<-60)k.hacia(w,LAD,tolete,[[-11.2,-6,s0],[11.2,-6,s0],[11.2,11.5,s0],[-11.2,11.5,s0]],0,0,-1)
 }
 // Crucero: hastial con portal y dos torres chatas a cada lado.
 const x={...fT,y:w.y},HT=19
 for(const l of L){
  for(const sg of L){ // Torres chatas.
   const c=sg*8.4,f={...girado(fT,l*15.5,c,l>0?1:3),y:w.y};caraTorre(k,f,2.5,HT,{abajo:[1.5,2.6,6],altas:3,wa:.55})
   const g={...girado(fT,l*13.15,sg*10.9,sg>0?0:2),y:w.y};caraTorre(k,g,2.35,HT,{abajo:[1.4,2.6,6],altas:2,wa:.6});k.panel({...girado(fT,l*13.15,sg*5.9,sg>0?2:0),y:w.y},LAD,tolete,-2.35,2.35,10,HT,0)
   const r=orden([[l*10.8,sg*5.9],[l*15.7,sg*5.9],[l*15.7,sg*11.1],[l*10.8,sg*11.1]]);for(const [y,h,v] of n?[[8.2,.6,.35],[13.5,.6,.4],[HT-.9,1,.7]]:[[HT-.9,1,.7]])k.cornisa(x,LAD,sardinel,r,[[0,y],[v*.5,y+h*.3],[v,y+h*.6],[v,y+h*.9],[-.1,y+h]],true);k.tapa(x,'concretoFoto','#8f836f',r,HT+.08);yield
  }
  const f={...girado(fT,l*16.9,0,l>0?1:3),y:w.y},P=l>0?medioPunto(0,3.6,.02,6.4,n?14:8):medioPunto(0,2.2,2.6,7,8),o=arco(0,12.6,1.15,1.15,0,360,16).slice(0,-1)
  k.lamina(f,LAD,tolete,rect(-5.8,5.8,-6,HT),0,n?[P,o]:[]);for(const g of L)k.hacia(f,LAD,tolete,[[g*5.8,-6,-2],[g*5.8,-6,0],[g*5.8,HT,0],[g*5.8,HT,-2]],g,0,0)
  if(l>0){if(n){k.vano(f,P,-1.1,0,LAD,sardinel,'solid','#2a211c');for(const [a,b,z] of [[1.8,2.1,.32],[2.1,2.45,.22],[2.45,2.85,.12]])k.arquivolta(f,LAD,a>2&&a<2.3?tono(tolete,1.1):sardinel,0,4.6,a,b,0,z);hojaPuerta(k,f,0,2.8,.05,4.3,-1.06)}else k.lamina(f,'solid','#2a211c',P,.05)}else vitral(k,f,0,2.2,2.6,7)
  if(n){k.vano(f,o,-.4,0,LAD,sardinel,'glass','#4b5a60');k.moldura(f,LAD,sardinel,arco(0,12.6,1.6,1.6,0,360,18),arco(0,12.6,1.15,1.15,0,360,18),0,.16);for(const g of L)k.caja(f,LAD,tono(tolete,1.04),g<0?-5.95:4.5,g<0?-4.5:5.95,-6,HT,0,.22)
   if(n)for(let i=0;i<9;i++)k.lamina(f,LAD,tono(tolete,.64),medioPunto(-3.9+i*.975,.5,16.3,17.4,5),.012)}
  // Hastial.
  k.hacia(f,LAD,tolete,[[-5.95,HT,0],[5.95,HT,0],[0,HT+2.9,0]],0,0,1);k.cornisa(f,LAD,sardinel,[[-5.95,0],[5.95,0]],[[0,HT-.9],[.5,HT-.35],[.5,HT],[0,HT+.05]]);if(n)for(const g of L)k.hacia(f,LAD,sardinel,[[g*6.3,HT-.05,.5],[0,HT+3.05,.5],[0,HT+3.05,-.6],[g*6.3,HT-.05,-.6]],g*.45,.9,0);if(n)for(const g of L)k.cara(f,LAD,sardinel,[[g*6.3,HT-.05],[0,HT+3.05],[0,HT+2.55],[g*5.3,HT-.05]],.5)
  aguas(k,{...f},-5.9,5.9,-12,-.2,HT-.1,2.9,teja,{vuelo:.1});yield
 }
 for(const sg of L)k.hacia(x,LAD,tolete,[[-10.8,-6,sg*10.9],[10.8,-6,sg*10.9],[10.8,HN,sg*10.9],[-10.8,HN,sg*10.9]],0,0,sg)
 k.tapa(x,'clay',teja,[[-10.8,-10.9],[10.8,-10.9],[10.8,10.9],[-10.8,10.9]],HN+.2)
 yield
 // Cúpula del crucero: tambor de ocho lados rosado con pilastras crema.
 const c=fT.o,g=giro(w)+PI/8,R=6.7,rosa='#dba08c',N8=8,ap=R*cos(PI/8),la=R*sin(PI/8)
 k.revolucion(c,w.y,[[R+.35,16.6],[R+.35,19.4],[R,19.5]],8,LAD,tolete,{giro:g});k.revolucion(c,w.y,[[R,19.4],[R,30.4]],8,PIEDRA,rosa,{giro:g})
 for(const [y,h,v] of [[26.4,1.2,.75],[29.6,.9,.45]])k.revolucion(c,w.y,n?[[R,y],[R+v*.3,y+h*.1],[R+v*.3,y+h*.4],[R+v,y+h*.65],[R+v,y+h*.9],[R-.2,y+h]]:[[R,y],[R+v,y+h*.7],[R-.2,y+h]],8,PIEDRA,crema2,{giro:g})
 if(n)for(let i=0;i<N8;i++){const a=giro(w)+i*PI/4,u=[cos(a),sin(a)],f={o:[c[0]+u[0]*ap,c[1]+u[1]*ap],d:[u[1],-u[0]],n:u,y:w.y}
  k.lamina(f,'glass','#4d6a80',medioPunto(0,1.5,21,25,8),.05);k.moldura(f,PIEDRA,crema2,[[1.02,21],...arco(0,24.25,1.02,1.02,0,180,8),[-1.02,21]],[[.75,21],...arco(0,24.25,.75,.75,0,180,8),[-.75,21]],0,.16);k.caja(f,PIEDRA,crema2,-1.1,1.1,20.7,21,0,.25,{bajo:true});if(n){k.panel(f,'solid',azul,-.09,.09,21,24.95,.065);k.panel(f,'solid',azul,-.75,.75,23.4,23.58,.066)}
  for(const l of L){k.caja(f,PIEDRA,crema2,l*(la-.3)-.3,l*(la-.3)+.3,19.5,26.4,0,.16);k.caja(f,PIEDRA,crema2,l*(la-.3)-.3,l*(la-.3)+.3,27.6,29.6,0,.14)}
  if(i&1)yield}
 media(k,x,0,0,30.9,6.35,6.9,{nervios:8,ojos:1});yield
 k.revolucion(c,w.y+37.4,[[1.7,0],[1.75,.25],[1.35,.45],[1.25,1],[1.5,1.25],[1.5,1.5],[.7,1.75],[.003,1.8]],n?14:8,PIEDRA,crema2);k.vara(x,'#2f3f55',[0,39,0],[0,42.4,0],.17,6);k.vara(x,'#2f3f55',[-1.05,41.2,0],[1.05,41.2,0],.15,6)
 yield
 { // Casa cural, detrás del presbiterio.
  const y=max(...casaCural.map(p=>k.altura(...p)))+.17,H=8;cuerpo(k,casaCural,y-.2,H,LAD,'#bd9f84','#9c5f49','clay')
  const q=casaCural.map(p=>[...p]),m=[1619.6,10172.5],a=[1621,10163.5],b=[1618.6,10181],W=mundo(y-.2)
  for(let i=0;i<q.length;i++){const u=q[i],v=q[(i+1)%q.length],P=z=>z[1]<10172?a:b,e=[[u[0],H-.1,u[1]],[v[0],H-.1,v[1]]],nx=(u[0]+v[0])/2-m[0],nz=(u[1]+v[1])/2-m[1];if(P(u)===P(v))k.hacia(W,'clay','#a85a45',[...e,[P(u)[0],H+2.2,P(u)[1]]],nx*.1,1,nz*.1);else k.hacia(W,'clay','#a85a45',[...e,[P(v)[0],H+2.2,P(v)[1]],[P(u)[0],H+2.2,P(u)[1]]],nx*.1,1,nz*.1)}
  if(n)for(let i=0;i<q.length;i++){const f={...frente(q[(i+1)%q.length],q[i]),y:y-.2};if(f.l<9)continue;if(dentro(casaCural,f.o[0]+f.n[0]*.4,f.o[1]+f.n[1]*.4)){f.d=f.d.map(v=>-v);f.n=f.n.map(v=>-v)}const N=round(f.l/3.6);for(let j=0;j<N;j++)for(const h of [1.4,5]){const t=-f.l/2+f.l*(j+.5)/N;k.panel(f,'glass','#3f494c',t-.55,t+.55,h,h+1.7,.03);if(n){k.caja(f,LAD,sardinel,t-.7,t+.7,h+1.7,h+1.9,0,.1,{bajo:true});k.panel(f,'solid','#d8d3c4',t-.025,t+.025,h,h+1.7,.045)}}}
  yield
 }
 // Atrio de la Carrera 7, bolardos, rejas y tapias.
 s.ground(atrioCruces,.19,'#a4776a','pavers',true)
 if(n){
  for(const [x0,z0] of bolardos)k.revolucion([x0,z0],k.altura(x0,z0)+.15,[[.17,0],[.17,.12],[.12,.2],[.11,.62],[.15,.7],[.1,.82],[.003,.86]],n?8:5,PIEDRA,'#a39c8b')
  for(const [t0,s0,t1,s1,tapia] of cercasCruces){
   const l=hypot(t1-t0,s1-s0),T0=max(1,Math.ceil(l/6));for(let i=0;i<T0;i++){const p=j=>[t0+(t1-t0)*j/T0,s0+(s1-s0)*j/T0],A=p(i),B=p(i+1),y=min(...[A,B].map(q=>k.altura(...en(w,...q))))-w.y+.15,Y=max(...[A,B].map(q=>k.altura(...en(w,...q))))-w.y+.15
    if(tapia){const f={...girado(w,(A[0]+B[0])/2,(A[1]+B[1])/2,3),y:w.y},h=l/T0/2;k.caja(f,LAD,'#d9d5ca',-h,h,y-.4,Y+2.1,-.14,.14,{fondo:true,bajo:false});k.caja(f,LAD,'#a04d42',-h,h,Y+2.1,Y+3.1,-.15,.15,{fondo:true,bajo:false});}
    else{k.reja(w,A,B,{y:Y+.45,alto:1.75,c:'#26282a',poste:3,paso:.15});const u=[(B[1]-A[1]),-(B[0]-A[0])].map(v=>v/(l/T0));for(const g of L)k.hacia(w,PIEDRA,'#a24b42',[[A[0]+g*u[0]*.12,y-.4,A[1]+g*u[1]*.12],[B[0]+g*u[0]*.12,y-.4,B[1]+g*u[1]*.12],[B[0]+g*u[0]*.12,Y+.5,B[1]+g*u[1]*.12],[A[0]+g*u[0]*.12,Y+.5,A[1]+g*u[1]*.12]],g*u[0],0,g*u[1]);k.hacia(w,PIEDRA,'#b0584e',[[A[0]-u[0]*.12,Y+.5,A[1]-u[1]*.12],[B[0]-u[0]*.12,Y+.5,B[1]-u[1]*.12],[B[0]+u[0]*.12,Y+.5,B[1]+u[1]*.12],[A[0]+u[0]*.12,Y+.5,A[1]+u[1]*.12]],0,1,0)}}
   yield
  }
  // Gradas del costado norte.
  const f={...girado(fT,0,0,1),y:w.y};k.caja(f,PIEDRA,zoc,-3.2,3.2,-2.5,0,16.8,17.3,{bajo:false});for(let i=0;i<7;i++)k.caja(f,PIEDRA,i&1?'#a59b85':'#b0a68f',-3.2,3.2,-3,-.19*(i+1),17.3+i*.27,17.57+i*.27,{bajo:false})
 }
 yield
}
// Fuente de La Garza en el parque: dos tazas de hierro verde sobre un estanque de ocho lados.
function* garza(k,s){
 const {n}=k,y=k.altura(...fuente)+.19,N=n?20:8,v='#7fae88',o='#6a9774',p='#aaa596',w={o:fuente,d:[1,0],n:[0,1],y}
 s.ground(plazoleta,.19,'#a4776a','pavers',true);yield
 k.revolucion(fuente,y,[[5.1,-.6],[5.1,.14],[4.4,.14],[4.4,.28],[3.75,.28]],8,PIEDRA,p,{giro:PI/8});k.revolucion(fuente,y,[[3.75,.2],[3.75,.95],[3.85,1],[3.85,1.12],[3.4,1.12]],8,PIEDRA,'#b7b2a3',{giro:PI/8})
 for(let i=0;i<8;i++){const a=PI/8+i*PI/4,q=u=>[fuente[0]+cos(u)*3.4,fuente[1]+sin(u)*3.4],A=q(a),B=q(a+PI/4);k.poli(PIEDRA,'#8f8b7d',[[A[0],y+.3,A[1]],[B[0],y+.3,B[1]],[B[0],y+1.12,B[1]],[A[0],y+1.12,A[1]]],-cos(a+PI/8),0,-sin(a+PI/8));k.poli('solid','#7d938c',[[A[0],y+.72,A[1]],[B[0],y+.72,B[1]],[fuente[0],y+.72,fuente[1]]],0,1,0)}
 const F=(i,j)=>i&1&&n?o:v
 k.revolucion(fuente,y,[[.95,.4],[.95,.8],[.6,.95],[.42,1.2],[.5,1.6],[.36,2],[.55,2.25]],N,'solid',F);k.revolucion(fuente,y,[[.55,2.2],[1.2,2.35],[1.62,2.62],[1.75,2.8],[1.86,2.84],[1.86,3.02],[1.65,3.02],[1.5,2.92],[.4,2.86]],N,'solid',F)
 k.revolucion(fuente,y,[[.42,2.86],[.42,3],[.3,3.15],[.36,3.45],[.22,3.8],[.36,4]],n?12:N,'solid',F);k.revolucion(fuente,y,[[.36,3.98],[.75,4.08],[1.05,4.3],[1.12,4.42],[1.2,4.46],[1.2,4.6],[1.04,4.6],[.2,4.54]],N,'solid',F);yield
 // Mascarones del borde y la garza con las alas abiertas.
 if(n)for(const [r,h] of [[1.86,2.93],[1.2,4.52]])for(let i=0;i<8;i++){const a=i*PI/4+.2;k.revolucion([fuente[0]+cos(a)*r,fuente[1]+sin(a)*r],y+h-.12,[[.02,0],[.09,.08],[.07,.2],[.01,.27]],5,'solid',o)}
 if(n){k.revolucion(fuente,y+4.55,[[.12,0],[.2,.1],[.2,.3],[.1,.46]],7,'solid',v,{ex:1.35});k.vara(w,v,[-.05,4.95,.1],[-.12,5.2,.22],.055,5);k.vara(w,v,[-.12,5.2,.22],[.02,5.36,.2],.04,5);k.vara(w,o,[.02,5.36,.2],[-.06,5.62,.2],.022,4)
  for(const l of [-1,1])for(let i=0;i<3;i++){const c=[[l*(.12+i*.24),4.98+i*.06],[l*(.36+i*.24),5.04+i*.06],[l*(.42+i*.2),4.7+i*.07],[l*(.16+i*.2),4.66+i*.05]];k.cara(w,'solid',i&1?o:v,c,.02*i);k.hacia(w,'solid',o,c.map(([a,b])=>[a,b,.02*i-.02]),0,0,-1)}}
 // Bancas de concreto alrededor.
 if(n)for(let i=0;i<6;i++){const a=i*PI/3+.45,c=[fuente[0]+cos(a)*8.2,fuente[1]+sin(a)*8.2],f={o:c,d:[-sin(a),cos(a)],n:[-cos(a),-sin(a)],y:k.altura(...c)+.19};k.caja(f,PIEDRA,'#b1ab9c',-.9,.9,.36,.46,-.22,.22,{fondo:true,bajo:true});for(const l of [-1,1])k.caja(f,PIEDRA,'#9b9587',l*.62-.1,l*.62+.1,-.2,.36,-.18,.18,{fondo:true})}
 yield
}

const anillos=(d,...ids)=>Object.fromEntries(d[1].filter(p=>ids.includes(p[0])).map(p=>[p[0],p[3]]))
export function* dibujar(b,t,n,d,altura,T){
 if(!celdasPatrimonio.includes(t.id))return
 alturaDe=altura;if(t.id==='6_40')cotaCruces=max(...[-10,-5,0,5,10].map(u=>altura(...en(frenteCruces,u,1.8))))+.2
 cotaVoto=max(...[-13,-6.5,0,6.5,13].map(u=>altura(...en(loteVoto,u,.6))))+.17
 // De cerca, todo; a media distancia, volúmenes con su color y sus vanos; lejos, sólo la silueta.
 const k=taller(b,altura,T,n===2?2:0,!n)
 if(t.id==='3_35'){yield* voto(k);yield* vecinosVoto(k,anillos(d,...predios['3_35']))}
 if(t.id==='6_40'){const s=tools(b,altura,T,n);yield* cruces(k,s);if(!k.lejos)yield* garza(k,s)}
 if(t.id==='2_33'){const s=tools(b,altura,T,n);yield* sabana(k);yield* patiosSabana(k,s);yield* andenes(k,s)}
 if(t.id==='4_35')yield* martires(k,tools(b,altura,T,n))
}
