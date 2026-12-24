// Avenida La Esperanza (Avenida Calle 24), de la Carrera 40 a la Boyacá: separadores, andenes, árboles y luces.
//   node source/esperanza/construir.mjs            escribe dist/esperanzaDatos.js y las celdas del corredor
//   node source/esperanza/construir.mjs --mirar    sólo cuenta, sin escribir
// Mide sobre los bordes y vías de cada celda; por eso se vuelve a correr si cambian. Es repetible.
// En las celdas sólo toca dos cosas: los árboles de la franja de la avenida (censo del Jardín Botánico,
// arboles.tsv) y la ciclorruta del separador ancho, que venía como un sendero (paseo.json guarda el trazo).
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
const {hypot,min,max,abs,floor,round,sign}=Math
const dist=new URL('../../dist/',import.meta.url),mirar=process.argv.includes('--mirar')
const PASO=4,LOSA=2.57
const paseo=JSON.parse(readFileSync(new URL('paseo.json',import.meta.url)))
// ------------------------------------------------------------ celdas
const celdas=new Map(),rutas=new Map(),antes=new Map()
for(let i=-22;i<=-6;i++)for(let j=17;j<=26;j++)for(const s of ['urbana/','norte/','']){
 const f=new URL(`ciudad/${s}${i}_${j}.bin`,dist),id=i+'_'+j
 if(celdas.has(id)||!existsSync(f))continue
 const t=gunzipSync(readFileSync(f)).toString();celdas.set(id,JSON.parse(t));rutas.set(id,f);antes.set(id,t)
}
const celdaDe=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)
const m=p=>p.map(r=>[r[0]/10,r[1]/10])
// ------------------------------------------------------------ ciclorruta del separador ancho
// El sendero de OSM 24510350 lleva las dos cosas: aquí quedan la ciclorruta (norte) y el andén (sur).
const igual=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
for(const {celda,era,quedan} of paseo.celdas){
 const z=celdas.get(celda)[2],k=z.findIndex(q=>q[0]===6&&igual(q[1],era))
 if(k>=0)z.splice(k,1,...quedan)
 else if(!quedan.every(q=>z.some(p=>igual(p,q))))throw Error('No está el sendero del separador en '+celda)
}
// ------------------------------------------------------------ índice de 32 m
const L=32,ind=new Map()
function indexar(o,p,r){
 const xs=p.map(q=>q[0]),zs=p.map(q=>q[1])
 for(let i=floor((min(...xs)-r)/L);i<=floor((max(...xs)+r)/L);i++)for(let j=floor((min(...zs)-r)/L);j<=floor((max(...zs)+r)/L);j++){
  const k=i+','+j;ind.has(k)?ind.get(k).push(o):ind.set(k,[o])
 }
}
const cerca=(x,z)=>ind.get(floor(x/L)+','+floor(z/L))??[]
const dentro=(x,z,p)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[d,e]=p[j];if(b>z!==e>z&&x<(d-a)*(z-b)/(e-b)+a)c=!c}return c}
const dseg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-t*u,z-a[1]-t*v)}
const avenida=[]
for(const [id,d] of celdas){
 for(const v of d[0]){
  const w=v[0]/100,r=m(v[3])
  if(v[6])continue
  const propia=/^Avenida Calle 24A?$/.test(v[2])||/Carrera 68D$/.test(v[2])&&r.every(([x,z])=>x<-4625&&z<5262)
  for(let k=1;k<r.length;k++){
   const a=r[k-1],b=r[k],l=hypot(b[0]-a[0],b[1]-a[1])
   if(l<.05)continue
   const s={t:'via',propia,a,b,w,l,u:(b[0]-a[0])/l,v:(b[1]-a[1])/l}
   indexar(s,[a,b],w+22);if(propia&&a[0]<-1597&&a[0]>-5345)avenida.push(s)
  }
 }
 for(const p of d[4]){const r=m(p);for(let k=1;k<r.length;k++){const a=r[k-1],b=r[k],l=hypot(b[0]-a[0],b[1]-a[1]);if(l>.02)indexar({t:'borde',a,b,l,u:(b[0]-a[0])/l,v:(b[1]-a[1])/l},[a,b],26)}}
 for(const [pid,,,p] of d[1]){const r=m(p);indexar({t:'predio',p:r,id:pid},r,3)}
 for(const [t,p,malla] of d[2]){
  const r=m(p)
  if(malla==='mapa')continue
  if(t<=5)indexar({t:t<=2?'verde':'zona',p:r},r,3)
  else for(let k=1;k<r.length;k++){const a=r[k-1],b=r[k],l=hypot(b[0]-a[0],b[1]-a[1]);if(l>.3)indexar({t:t===7?'ciclo':t===6?'sendero':'agua',k:t,a,b,l,u:(b[0]-a[0])/l,v:(b[1]-a[1])/l},[a,b],20)}
 }
}
// El puente de la 68 con sus rampas es de source/cruces/68.mjs.
const puente=x=>x>-4035&&x<-3728
// Todo lo que cruza una recta que sale de (x,z) hacia (nx,nz), en orden.
function cortes(x,z,nx,nz,tipo,hasta,paralelo=.9){
 const r=[]
 for(const o of cerca(x,z))if(o.t===tipo){
  const du=o.b[0]-o.a[0],dv=o.b[1]-o.a[1],det=nx*dv-nz*du
  if(abs(det)<1e-6)continue
  const X=o.a[0]-x,Z=o.a[1]-z,t=(X*dv-Z*du)/det,s=(X*nz-Z*nx)/det
  if(t>0&&t<hasta&&s>=-.002&&s<=1.002&&abs(o.u*nz-o.v*nx)>paralelo)r.push([t,o])
 }
 return r.sort((a,b)=>a[0]-b[0])
}
const enVia=(x,z,g=0)=>cerca(x,z).some(o=>o.t==='via'&&dseg(x,z,o.a,o.b)<o.w+g)
// Paso peatonal o de bicicletas que atraviesa la franja en ese punto.
const cruza=(x,z,u,v,r)=>cerca(x,z).some(o=>(o.t==='sendero'||o.t==='ciclo')&&abs(o.u*u+o.v*v)<.72&&dseg(x,z,o.a,o.b)<r)
const cebras=[];for(const d of celdas.values())for(const [x,z,a,w] of d[7]??[])cebras.push([x/10,z/10,a/1000,w/100])
const paradas=[];for(const d of celdas.values())for(const [t,x,z] of d[5]??[])if(t===2)paradas.push([x/10,z/10])
const enCebra=(x,z,r)=>cebras.some(c=>hypot(c[0]-x,c[1]-z)<c[3]+r)
// ------------------------------------------------------------ recorrido de las calzadas
const med=[],lat=[],vistos=new Set()
for(const s of avenida){
 const n=max(1,round(s.l/PASO)),previo=[null,null]
 const tramos=[[],[]]
 for(let k=0;k<=n;k++){
  const t=s.l*k/n,x=s.a[0]+s.u*t,z=s.a[1]+s.v*t
  for(const [q,lado] of [[0,1],[1,-1]]){
   const nx=-s.v*lado,nz=s.u*lado
   const c=cortes(x,z,nx,nz,'borde',30).filter(([t])=>t>s.w-.8)
   const cerrar=()=>{if(tramos[q].length>1)(tramos[q].med?med:lat).push(tramos[q]);tramos[q]=[]}
   if(puente(x)||!c.length||c[0][0]>s.w+1.2){cerrar();continue}
   const A=c[0][0],otro=cortes(x,z,nx,nz,'via',30).find(([t,o])=>o.propia&&t>A+.6&&(o.u*s.u+o.v*s.v<-.8||x<-4330&&o.u*s.u+o.v*s.v>.8&&t<A+9+o.w)&&abs(o.u*s.u+o.v*s.v)>.8),B=otro&&c.find(([t])=>t>A+.5&&abs(otro[0]-t-otro[1].w)<1.3)
   const e={x,z,u:s.u,v:s.v,nx,nz,A,B:B?.[0],w:s.w}
   if(!!e.B!==!!tramos[q].med)cerrar()
   if(!tramos[q].length)tramos[q].med=!!e.B
   tramos[q].push(e)
   if(k===n)cerrar()
  }
 }
 for(const q of [0,1])if(tramos[q].length>1&&!med.includes(tramos[q])&&!lat.includes(tramos[q]))(tramos[q].med?med:lat).push(tramos[q])
}
// ------------------------------------------------------------ separadores
// 0 concreto angosto, 1 pasto, 2 jardinera con murete, 3 paseo ancho con andén y ciclorruta
const tipoMed=(x,z,w)=>x>-2075?0:x>-2425?1:x<-5000?1:w>8.2&&x<-3335&&x>-3740?3:w<2.4?0:2
const datos={},cel=(x,z)=>datos[celdaDe(x,z)]??={m:[],l:[],f:[],r:[],p:[],b:[]}
const c1=v=>round(v*100)/100,P=(e,t)=>[c1(e.x+e.nx*t),c1(e.z+e.nz*t)]
const largos={med:[0,0,0,0],verde:0,anden:0,bahia:0}
const quads=[]
for(const r of med){
 // Cada separador se ve desde sus dos calzadas: se guarda una vez, desde la del norte. Al occidente de la
 // 68 las dos van en el mismo sentido (24 al oriente, 24A al occidente).
 if(r[0].nz<0)continue
 const zonas=r.map(e=>{const a=P(e,e.A),b=P(e,e.B),w=e.B-e.A,mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2
  return {a,b,w,e,t:tipoMed(mx,mz,w),paso:enCebra(mx,mz,.9)||cruza(mx,mz,e.u,e.v,1.6)}})
 for(let k=1;k<zonas.length;k++){
  const p=zonas[k-1],q=zonas[k],x=(p.a[0]+q.b[0])/2,z=(p.a[1]+q.b[1])/2
  const o={tipo:p.t,paso:p.paso||q.paso,q:[p.a,q.a,q.b,p.b],x,z,u:r[0].u,v:r[0].v,w:(p.w+q.w)/2,l:hypot(q.a[0]-p.a[0],q.a[1]-p.a[1])}
  // Donde un ramal pasa por entre las dos calzadas no hay separador.
  if([[x,z],p.a,q.b].some(([X,Z],k)=>enVia(k?X+(x-X)*.3:X,k?Z+(z-Z)*.3:Z,-.1)))continue
  quads.push(o);largos.med[o.tipo]+=o.l
 }
}
// Encadenar los paños: sin huecos entre un segmento del eje y el siguiente, y con sus dos remates.
quads.sort((a,b)=>b.x-a.x)
// En dos quiebres del eje la distancia llega a 5 m: la segunda vuelta los cierra.
for(const r of [2.2,6])for(const o of quads){
 if(o.sig)continue
 const junto=(p,q)=>hypot(p[0]-q[0],p[1]-q[1])<r
 o.sig=quads.find(p=>p!==o&&!p.ant&&p.u*o.u+p.v*o.v>.8&&(p.x-o.x)*o.u+(p.z-o.z)*o.v>0&&junto(o.q[1],p.q[0])&&junto(o.q[2],p.q[3]))
 if(o.sig){
  const s=o.sig;s.ant=o
  for(const [i,j] of [[1,0],[2,3]]){const h=[c1((o.q[i][0]+s.q[j][0])/2),c1((o.q[i][1]+s.q[j][1])/2)];o.q[i]=h;s.q[j]=h}
 }
}
const plano=q=>q.flat().map(v=>round(v*100))
for(const o of quads){
 const corta=p=>!p||p.tipo!==o.tipo||p.paso
 cel(o.x,o.z).m.push([o.tipo+(o.paso?10:0),(corta(o.ant)?1:0)+(corta(o.sig)?2:0)+(o.ant?0:4)+(o.sig?0:8),...plano(o.q)])
}
// Bahías de parqueo entre la calzada y el andén, medidas sobre la aérea: [costado, x desde, x hasta, z desde, z hasta].
// La de la Carrera 56 y la de la Calle 24A con 69 se ven además en fotos de calle (mar-2025 y jul-2024).
const bahias=[[1,-2975,-2878],[1,-3168,-3058],[1,-3449,-3364],[1,-3636,-3512],[-1,-4495,-4368,0,5250],[-1,-4705,-4612,0,5100],[-1,-4940,-4853,5000,9999]]
// Frente a Salitre Plaza el borde es duro, con bolardos de concreto y sin pasto (fotos de calle, mar-2025).
const duros=[[1,-4500,-4345,0,5250]]
const enTramo=(l,e)=>l.some(([k,a,b,c=0,d=9999])=>k===sign(e.nz)&&e.x>a&&e.x<b&&e.z>c&&e.z<d)
// ------------------------------------------------------------ andenes exteriores
// Lo que hay entre el bordillo y el predio: la losa de siempre, o pasto y el andén atrás si el andén va retirado.
const paralelo=(x,z,u,v,r)=>cerca(x,z).some(o=>o.t==='ciclo'&&abs(o.u*u+o.v*v)>.72&&dseg(x,z,o.a,o.b)<1.2+r)
function tope(e,t){
 const [x,z]=[e.x+e.nx*t,e.z+e.nz*t]
 for(const o of cerca(x,z)){
  if((o.t==='predio'||o.t==='zona')&&dentro(x,z,o.p))return true
  if(o.t==='via'&&!(o.propia&&abs(o.u*e.u+o.v*e.v)>.99&&dseg(x,z,o.a,o.b)>o.w+.3)&&dseg(x,z,o.a,o.b)<o.w+LOSA+.05)return true
  if(o.t==='agua'&&dseg(x,z,o.a,o.b)<4)return true
 }
 return paralelo(x,z,e.u,e.v,.1)
}
let franjas=[]
const caminos=[],bolardos=[]
const ultimas=new Map()
for(const r of lat){
 const s=r.map(e=>{
  let D=LOSA;while(D<13&&!tope(e,e.A+D+.25))D+=.25
  const f=cortes(e.x+e.nx*e.A,e.z+e.nz*e.A,e.nx,e.nz,'sendero',12.5,.94)[0]?.[0]
  const [gx,gz]=[e.x+e.nx*(e.A+3.1),e.z+e.nz*(e.A+3.1)],verde=cerca(gx,gz).some(o=>o.t==='verde'&&dentro(gx,gz,o.p))
  const [bx,bz]=[e.x+e.nx*(e.A+1.3),e.z+e.nz*(e.A+1.3)]
  // Frente a cebras, pasos y paraderos el andén llega al bordillo.
  const paso=enCebra(bx,bz,1)||cruza(bx,bz,e.u,e.v,1.7)||paradas.some(q=>hypot(q[0]-bx,q[1]-bz)<8)
  // Al oriente de la Carrera 47 el andén de concreto llega hasta las fachadas.
  const barrio=e.x>-2095||e.x>-2430&&e.nz>0
  const retirado=!barrio&&!enTramo(duros,e)&&(f>4.1||f===undefined&&verde)
  const bahia=!paso&&D>5.2&&enTramo(bahias,e)
  return {e,D,f,verde,paso,barrio,retirado,bahia}
 })
 // Sin saltos de una sola muestra: el fondo toma el menor de los vecinos y el tipo, la mayoría.
 const D0=s.map(p=>p.D),R0=s.map(p=>p.retirado),F0=s.map(p=>p.f)
 s.forEach((p,k)=>{
  p.D=min(D0[max(0,k-1)],D0[k],D0[min(s.length-1,k+1)])
  const v=R0.slice(max(0,k-2),k+3);p.retirado=v.filter(Boolean).length*2>v.length
  if(p.f===undefined)p.f=F0[k-1]??F0[k+1]
 })
 // Un retiro de menos de 24 m es ruido del trazo, no un cambio de sección.
 for(let k=0;k<s.length;){let j=k;while(j<s.length&&s[j].retirado===s[k].retirado)j++;if(s[k].retirado&&j-k<7&&j-k<s.length)for(let i=k;i<j;i++)s[i].retirado=false;k=j}
 for(let k=1;k<s.length;k++){
  const p=s[k-1],q=s[k],D=min(p.D,q.D),e=p.e
  const pano=(tipo,a,b)=>{
   if(b-a<.25)return
   const g=[P(p.e,p.e.A+a),P(q.e,q.e.A+a),P(q.e,q.e.A+b),P(p.e,p.e.A+b)],x=(g[0][0]+g[2][0])/2,z=(g[0][1]+g[2][1])/2
   // Islas angostas entre dos calzadas: la franja no pasa al otro lado.
   if(tipo!==3&&[[x,z],...[[0,3],[1,2]].flatMap(([i,j])=>[.25,.75].map(t=>[g[i][0]+(g[j][0]-g[i][0])*t,g[i][1]+(g[j][1]-g[i][1])*t]))].some(q=>enVia(...q,-.2)))return
   franjas.push([tipo,g,x,z,e]);if(tipo===1&&!a)largos.verde+=hypot(g[1][0]-g[0][0],g[1][1]-g[0][1])
  }
  if(enTramo(duros,p.e)&&!p.paso&&!enVia(...P(p.e,p.e.A+.75),.4)){const [x,z]=P(p.e,p.e.A+.75);if(!bolardos.some(o=>hypot(o[0]-x,o[1]-z)<3)){bolardos.push([x,z]);cel(x,z).b.push([round(x*100),round(z*100)])}}
  const ret=p.retirado&&q.retirado,paso=p.paso||q.paso,f=p.f&&q.f?(p.f+q.f)/2:0
  largos.anden+=hypot(q.e.x-p.e.x,q.e.z-p.e.z)
  if(p.bahia&&q.bahia){
   const fondo=min(D-1.5,f>4.1?f-1.6:4.9)
   pano(3,0,fondo);pano(2,fondo,min(D,fondo+3.2))
   largos.bahia+=hypot(q.e.x-p.e.x,q.e.z-p.e.z)
  }else if(ret){
   if(!paso)pano(1,0,LOSA)
   if(f){
    pano(paso?2:1,LOSA,min(D,f-1.6));pano(2,max(LOSA,f-1.6),min(D,f+1.6));pano(1,max(LOSA,f+1.6),min(D,f+2.5))
    if(D>f+1&&!paso)caminos.push([P(p.e,p.e.A+f),P(q.e,q.e.A+f)])
   }
  }else pano(p.barrio?0:2,LOSA,min(D,p.barrio?9:max(4.4,f?f+1.6:0)))
 }
}
// Tiras encadenadas: [tipo, x, z del borde de adentro, x, z del de afuera, y diferencias de cada paso].
{
 let ultima
 for(const [t,g,x,z] of franjas){
  const [a,b,c,d]=g.map(p=>p.map(v=>round(v*100))),id=celdaDe(x,z)
  ultima=ultimas.get(t+id)
  if(!ultima||hypot(ultima.p[0]-a[0],ultima.p[1]-a[1],ultima.p[2]-d[0],ultima.p[3]-d[1])>4){ultima={r:[t,...a,...d],p:[...a,...d]};ultimas.set(t+id,ultima);cel(x,z).l.push(ultima.r)}
  const q=[...b,...c];ultima.r.push(...q.map((v,k)=>v-ultima.p[k]));ultima.p=q
 }
}
// La gente camina por el andén retirado: tramos rectos y largos, a la derecha del eje para que el paso quede al centro.
for(let k=0;k<caminos.length;){
 const [a]=caminos[k];let b=caminos[k][1],j=k+1
 for(;j<caminos.length;j++){
  const [c,d]=caminos[j]
  if(hypot(c[0]-b[0],c[1]-b[1])>1.5||hypot(d[0]-a[0],d[1]-a[1])>90)break
  if(caminos.slice(k,j).some(q=>dseg(...q[1],a,d)>.4))break
  b=d
 }
 k=j
 const l=hypot(b[0]-a[0],b[1]-a[1])
 if(l<14)continue
 const u=(b[0]-a[0])/l,v=(b[1]-a[1])/l,c=[a[0]+v*1.25,a[1]-u*1.25],d=[b[0]+v*1.25,b[1]-u*1.25]
 cel((c[0]+d[0])/2,(c[1]+d[1])/2).p.push([...c,...d].map(q=>round(q*100)))
}
// Bajo los puentes peatonales y sus rampas no va ninguna copa, tampoco las del parque.
const tableros=JSON.parse(readFileSync(new URL('puentes.json',import.meta.url))).puentes.flatMap(p=>p.eje?[p.eje,...p.otros??[]]:[[p.mastil,...p.norte],[p.mastil,...p.sur]])
const bajoPuente=(x,z)=>tableros.some(e=>e.some((b,k)=>k&&dseg(x,z,e[k-1],b)<3.2))
// ------------------------------------------------------------ luces del separador y malla
// De la Carrera 50 al occidente los postes van en el separador, de brazo doble (fotos de calle mar-2025 y jul-2024).
let puestas=[]
for(const o of quads){
 if(o.x>-2500||o.paso||o.w<3||o.l<2)continue
 const x=(o.q[0][0]+o.q[2][0])/2,z=(o.q[0][1]+o.q[2][1])/2
 // En el paseo ancho el poste va en la jardinera sur, fuera del andén.
 const k=o.tipo===3?.86:.5,X=(o.q[0][0]*(1-k)+o.q[3][0]*k+o.q[1][0]*(1-k)+o.q[2][0]*k)/2,Z=(o.q[0][1]*(1-k)+o.q[3][1]*k+o.q[1][1]*(1-k)+o.q[2][1]*k)/2
 if(puestas.some(p=>hypot(p[0]-X,p[1]-Z)<30)||enVia(X,Z,.9)||bajoPuente(X,Z))continue
 puestas.push([X,Z]);cel(X,Z).f.push([round(X*100),round(Z*100),round(Math.atan2(o.v,o.u)*1000)])
}
// Malla verde sobre el separador entre la Carrera 71 y la rampa de la Boyacá (fotos de calle mar-2023 y dic-2024).
for(const o of quads)if(o.x<-5185&&o.w>1&&!o.paso){
 const a=[(o.q[0][0]+o.q[3][0])/2,(o.q[0][1]+o.q[3][1])/2],b=[(o.q[1][0]+o.q[2][0])/2,(o.q[1][1]+o.q[2][1])/2]
 cel(o.x,o.z).r.push([...a,...b].map(v=>round(v*100)))
}
// ------------------------------------------------------------ árboles
const {forma,perfil}=await import('./especies.mjs')
const enQuad=(x,z,q)=>dentro(x,z,q)
const franjaArbol=(x,z)=>quads.some(o=>abs(o.x-x)<9&&abs(o.z-z)<9&&enQuad(x,z,o.q))||franjas.some(([t,g,X,Z,e])=>abs(X-x)<16&&abs(Z-z)<16&&(()=>{
 const dx=x-e.x,dz=z-e.z,s=dx*e.u+dz*e.v,w=dx*e.nx+dz*e.nz-e.A;return s>=-.3&&s<=PASO+1.2&&w>0&&w<9})())
const censo=readFileSync(new URL('arboles.tsv',import.meta.url),'utf8').split('\n').filter(l=>l&&!/^[#x]/.test(l)).map(l=>{const [x,z,h,n,a]=l.split('\t');return [+x,+z,+h,n,+a]})
let quitados=0,sembrados=0,sinSitio=0
for(const [id,d] of celdas)d[3]=d[3].filter(([x,z])=>{const f=franjaArbol(x/10,z/10)||bajoPuente(x/10,z/10);if(f)quitados++;return !f})
const vecinos=[...celdas.values()].flatMap(d=>d[3].map(a=>[a[0]/10,a[1]/10]))
const nuevos=[]
const libre=(x,z,h)=>{
 if(bajoPuente(x,z))return false
 if(enVia(x,z,.75)||enCebra(x,z,1.6))return false
 for(const o of cerca(x,z)){
  if(o.t==='predio'&&dentro(x,z,o.p))return false
  if(o.t==='sendero'&&dseg(x,z,o.a,o.b)<(abs(o.w)||1.25))return false
  if(o.t==='ciclo'&&dseg(x,z,o.a,o.b)<1.7)return false
 }
 if(puestas.some(p=>hypot(p[0]-x,p[1]-z)<1.6)||bolardos.some(p=>hypot(p[0]-x,p[1]-z)<.7))return false
 const r=h<2?.9:h<5?2.2:3.1
 return !vecinos.some(p=>abs(p[0]-x)<r&&abs(p[1]-z)<r)&&!nuevos.some(p=>hypot(p[0]-x,p[1]-z)<r)
}
// El censo tiene de 1 a 3 m de error: un árbol en mitad de la calzada, junto a un separador, es del separador.
const alSeparador=(x,z)=>{
 if(!enVia(x,z,.3))return [x,z]
 let mejor=[4.6]
 for(const o of quads)if(abs(o.x-x)<8&&abs(o.z-z)<8&&!o.paso&&o.w>1.9){
  const m0=[(o.q[0][0]+o.q[3][0])/2,(o.q[0][1]+o.q[3][1])/2],m1=[(o.q[1][0]+o.q[2][0])/2,(o.q[1][1]+o.q[2][1])/2]
  const u=m1[0]-m0[0],v=m1[1]-m0[1],t=max(0,min(1,((x-m0[0])*u+(z-m0[1])*v)/(u*u+v*v||1))),X=m0[0]+t*u,Z=m0[1]+t*v,l=hypot(X-x,Z-z)
  if(l<mejor[0])mejor=[l,X,Z]
 }
 return mejor.length>1?mejor.slice(1):[x,z]
}
// Dentro de las jardineras: nunca sobre el murete, el andén ni la ciclorruta del separador.
const enTierra=(x,z)=>{
 const o=quads.find(o=>o.tipo>1&&abs(o.x-x)<9&&abs(o.z-z)<9&&dentro(x,z,o.q))
 if(!o||o.paso)return [x,z]
 const [a,,,d]=o.q,w=hypot(d[0]-a[0],d[1]-a[1]),nx=(d[0]-a[0])/w,nz=(d[1]-a[1])/w,t=(x-a[0])*nx+(z-a[1])*nz
 const T=o.tipo===2?max(min(1.35,w/2),min(w-min(1.35,w/2),t)):t<4.6?max(1.25,min(1.95,t)):max(8.3,min(w-1.35,t))
 return [x+nx*(T-t),z+nz*(T-t)]
}
for(const [x0,z0,h,n,año] of censo.sort((a,b)=>b[2]-a[2])){
 const [x,z]=enTierra(...alSeparador(x0,z0))
 if(!franjaArbol(x,z)||puente(x))continue
 let sitio
 busca:for(const l of [0,.6,1.2,1.8,2.4])for(let k=0;k<(l?12:1);k++){
  const [X,Z]=enTierra(x+l*Math.cos(k*Math.PI/6),z+l*Math.sin(k*Math.PI/6)).map(v=>round(v*10)/10)
  if(franjaArbol(X,Z)&&libre(X,Z,h)){sitio=[X,Z];break busca}
 }
 if(!sitio){sinSitio++;continue}
 nuevos.push(sitio);sembrados++
 const alto=min(24,round(h*2)/2),k=perfil(n),a=[round(sitio[0]*10),round(sitio[1]*10),alto,forma(h,n)]
 celdas.get(celdaDe(...sitio))[3].push(k?[...a,k]:a)
}
{
 let sueltos=0
 for(const o of quads)if(!o.sig){const c=[(o.q[1][0]+o.q[2][0])/2,(o.q[1][1]+o.q[2][1])/2],p=quads.find(p=>p!==o&&p.x<o.x&&hypot(p.x-c[0],p.z-c[1])<6);if(p){sueltos++;if(process.env.VER)console.log('suelto',c.map(round),p.x|0,p.z|0,o.tipo,p.tipo,JSON.stringify(o.q),JSON.stringify(p.q))}}
 console.log('uniones abiertas',sueltos,'de',quads.length)
}
// ------------------------------------------------------------ salida
const orden=Object.keys(datos).sort()
const texto='// Generado por source/esperanza/construir.mjs. Centímetros. m: separador [tipo, remates, a, a\', b\', b]; l: suelo del andén;\n// f: postes [x, z, rumbo]; r: malla; p: por dónde camina la gente cuando el andén va retirado.\nexport const esperanza={\n'+orden.map(id=>`"${id}":${JSON.stringify(datos[id])}`).join(',\n')+'\n}\n'
let cambian=[]
for(const [id,d] of celdas){const t=JSON.stringify(d);if(t!==antes.get(id)){cambian.push(id);if(!mirar)writeFileSync(rutas.get(id),gzipSync(t,{level:9}))}}
if(!mirar)writeFileSync(new URL('esperanzaDatos.js',dist),texto)
if(process.env.PLANO)writeFileSync(process.env.PLANO,JSON.stringify({quads:quads.map(o=>[o.tipo,o.paso,o.q]),franjas:franjas.map(f=>f.slice(0,2)),puestas,nuevos}))
console.log('separadores (m)',largos.med.map(round).join(' / '),'· andén',round(largos.anden),'m, con pasto al bordillo',round(largos.verde),'· bahías',round(largos.bahia),'· postes',puestas.length)
console.log('árboles: salen',quitados,'entran',sembrados,'sin sitio',sinSitio,'· bytes',texto.length)
console.log('celdas de la avenida:',orden.join(' '));console.log('celdas reescritas:',cambian.join(' ')||'ninguna')
