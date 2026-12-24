// Gente de El Dorado sin navegador: la mano sobre la manija, los pies que no patinan
// y nadie que aparezca o desaparezca a la vista. Repite en JS la cuenta del sombreador.
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import * as P from '../dist/elDoradoPlano.js'
import {readFile} from 'node:fs/promises'
import {genteDorado,ANIM} from '../dist/elDoradoGente.js'
import {hornear,inicio,HUESOS} from '../dist/elDoradoPoses.js'
import {MALETAS} from '../dist/elDoradoUtileria.js'
const {abs,hypot,max,min,floor,PI,cos,sin}=Math
globalThis.self=globalThis;globalThis.createImageBitmap=async()=>({width:128,height:128,close(){}})
const descargar=globalThis.fetch;globalThis.fetch=async u=>u.protocol==='file:'?new Response(await readFile(u)):descargar(u)
const uniformes={diaNoche:{value:new T.Vector4(1,1,0,0)},colorCielo:{value:new T.Color(1,1,1)}},grupo=new T.Group()
const casa=genteDorado(T,grupo,{uniformes,movil:new T.MeshBasicMaterial()},{});await casa.carga
assert.ok(casa.listos.every(Boolean),'modelos sin cargar')
// 1. Pies: con la planta apoyada, el tobillo queda quieto en el piso.
let patina=0,flota=0,hunde=0
for(const [i,l] of casa.listos.entries()){
 const {H,reposo}=l[0].M
 for(const a of Object.keys(ANIM).filter(a=>ANIM[a].z&&a!=='corre')){
  const z=ANIM[a].z,n=ANIM[a].n,L=z.L*H.kp,xs=[]
  for(let k=0;k<n;k++){const f=k/n;if(f<.09||f>z.apoyo*.58)continue;const o=((inicio[a]+k)*HUESOS+13)*12,p=reposo[13],d=H.datos;xs.push(d[o+8]*p[0]+d[o+9]*p[1]+d[o+10]*p[2]+d[o+11]+L*f)}
  // Mientras apoya, el punto más bajo de la suela toca el piso.
  for(let k=0;k<n;k++){const f=k/n;if(f>z.apoyo-.02)continue;const o=((inicio[a]+k)*HUESOS+13)*12,d=H.datos,p=reposo[13],y=e=>d[o+4]*p[0]+d[o+5]*e[0]+d[o+6]*e[1]+d[o+7],b=min(y([0,p[2]-.05*H.kp]),y([0,p[2]+.165*H.kp]));flota=max(flota,b);hunde=min(hunde,b)}
  patina=max(patina,max(...xs)-min(...xs))
 }
}
assert.ok(flota<.03&&hunde>-.03,`la suela flota ${(flota*100).toFixed(1)} cm o se hunde ${(hunde*100).toFixed(1)} cm`)
assert.ok(patina<.02,'el pie patina '+(patina*100).toFixed(1)+' cm')
// 2. Mano y manija, en ciclos completos y con los modelos reales.
const camara={getWorldDirection(v){return v.set(cos(this.a+P.GIRO),0,sin(this.a+P.GIRO))},a:0}
const piel=(e,i)=>{ // piel de una instancia: vértice -> mundo, igual que el sombreador
 const {A,M,o}=e,d=M.H.datos,p=A.pose.array.slice(i*4,i*4+4),b=A.poseB.array.slice(i*4,i*4+4),I=M.indice,W=M.peso,pos=M.piel.geometry.attributes.position,X=new T.Matrix4();o.getMatrixAt(i,X)
 const m=(f,h)=>{const s=(f*HUESOS+h)*12;return d.subarray(s,s+12)}
 return j=>{const v=[pos.getX(j),pos.getY(j),pos.getZ(j)],r=[0,0,0]
  for(const [f,w] of [[p[0],(1-p[2])*(1-b[3])],[p[1],p[2]*(1-b[3])],[b[0],(1-b[2])*b[3]],[b[1],b[2]*b[3]]])if(w>0)for(let q=0;q<4;q++){const g=W.getComponent(j,q);if(!g)continue;const H=m(f,I.getComponent(j,q));for(let k=0;k<3;k++)r[k]+=w*g*(H[k*4]*v[0]+H[k*4+1]*v[1]+H[k*4+2]*v[2]+H[k*4+3])}
  return new T.Vector3(...r).applyMatrix4(X)}
}
const palmas=casa.listos.map(l=>{const M=l[0].M,I=M.indice,W=M.peso,r={palma:[],dedos:[]};for(let j=0;j<I.count;j++)for(let q=0;q<4;q++)if(W.getComponent(j,q)>.6){const h=I.getComponent(j,q);if(h===10)r.palma.push(j);if(h===20||h===21)r.dedos.push(j)}return r})
let peorMarcha=0,peorQuieto=0,n=0,puño=0,mano=[],inclinadas=0,maxAng=0
const revisar=()=>{
 // Manija de cada maleta dibujada, leída de su matriz.
 const barras=[];for(let k=0;k<4;k++){const c=casa.util.cajones['maleta '+k].o,m=new T.Matrix4();for(let i=0;i<c.count;i++){c.getMatrixAt(i,m);barras.push(new T.Vector3(0,MALETAS[k].base+c.geometry.attributes.ajuste.getY(i),0).applyMatrix4(m))}}
 for(const [k,l] of casa.listos.entries())for(const e of new Set(l))for(let i=0;i<e.o.count;i++){
  const f=e.A.pose.getX(i),anim=Object.keys(ANIM).findLast(a=>inicio[a]<=f);if(!['jala','jalaCel','lentoJala','empuja','manija','lado','celManija','celLado','escala','escalaB'].includes(anim)||e.A.poseB.getW(i)>0)continue
  const pasa=piel(e,i),c=new T.Vector3(),d=new T.Vector3();const a=palmas[k].palma,b=palmas[k].dedos;let na=0,nb=0
  for(let j=0;j<a.length;j+=6){c.add(pasa(a[j]));na++}for(let j=0;j<b.length;j+=6){d.add(pasa(b[j]));nb++}
  // El hueco del puño queda entre el centro de la palma y el de los dedos cerrados.
  c.divideScalar(na);d.divideScalar(nb);let mejor=9,B=null;for(const p of barras){const l=min(p.distanceTo(c),p.distanceTo(d));if(l<mejor){mejor=l;B=p}}
  if(!B||mejor>.4)continue
  const u=d.clone().sub(c),t=max(0,min(1,B.clone().sub(c).dot(u)/u.lengthSq())),l2=B.distanceTo(c.clone().addScaledVector(u,t));mano.push(l2);n++;puño=max(puño,l2)
 }
 for(const q of casa.visibles)if(q.maleta===1&&q.b&&q.b.ag===1&&q.mz===1&&casa.listos[q.modelo]&&q.d<24){
  // Punto de agarre horneado contra la manija puesta.
  const M=casa.listos[q.modelo][0].M.H.manos,g=[0,1,2].map(k=>M[q.f0a*18+9+k]*(1-q.fa)+M[q.f1a*18+9+k]*q.fa),a=PI/2-q.a,x=g[0]*q.escala,z=g[2]*q.escala
  const l=hypot(q.u+x*cos(a)+z*sin(a)-q.b.tip[0],q.y+g[1]*q.escala-q.b.tip[1],q.v-x*sin(a)+z*cos(a)-q.b.tip[2]);q.peor=max(q.peor??0,l);if(q.anda){peorMarcha=max(peorMarcha,l);maxAng=max(maxAng,q.b.ang);if(q.b.ang>.3)inclinadas++}else peorQuieto=max(peorQuieto,l)
 }
}
// 3. Recorrido del jugador mirando alrededor: nadie entra ni sale de la nada.
// A diario, 6 s por lugar; a fondo, 45.
const segundos=process.argv[3]??(process.env.PROBAR_A_FONDO?45:6)
const saltos=[],antes=new Map(),dt=1/30,pocos={}
let encimaT=0,parejas=0,ms=0,msMax=0,cercaMax=0,dibMax=0,cuadros=0
const lugares=[[110,-54,P.F2,.2],[146,-38.4,P.F1,-1.2],[-6,20,P.F1,-2],[-30,28,P.F2,1.2],[30,-50,P.F2,-1],[-3,60,P.F1,-1.5]]
const lista=process.argv[2]?lugares.slice(+process.argv[2],+process.argv[2]+1):lugares
for(const [u,v,y,a0] of lista){
 antes.clear()
 for(let k=0;k<30*segundos;k++){
  camara.a=a0+.9*sin(k/160);const t0=process.cpuUsage().user;casa.actualizar(dt,u,v,y,camara);const m=(process.cpuUsage().user-t0)/1e3;ms+=m;msMax=max(msMax,k>5?m:0);cuadros++;cercaMax=max(cercaMax,casa.cercanas);dibMax=max(dibMax,casa.dibujadas)
  for(const q of casa.gente){
   const d=hypot(q.u-u,q.v-v),ve=d<58&&((q.u-u)*cos(camara.a)+(q.v-v)*sin(camara.a))/d>.75,p=antes.get(q)
   if(p&&ve&&k>3&&hypot(q.u-p[0],q.v-p[1])>.35)saltos.push([q.est,q.recibe?'recibe':q.salida?'pasajero':'','de',p[0].toFixed(1),p[1].toFixed(1),'a',q.u.toFixed(1),q.v.toFixed(1),q.y])
   antes.set(q,[q.u,q.v])
  }
  if(k%15===7)revisar()
  if(k%30===9){const c=casa.gente.filter(q=>q.d<40&&!q.sobre&&!q.mano&&q.ruta&&q.mV>.3&&hypot(q.u-u,q.v-v)<40);for(const q of c){parejas++;for(const o of casa.gente)if(o!==q&&!o.sobre&&!o.mano&&o!==q.junto&&o.junto!==q&&o!==q.pareja&&o.pareja!==q&&abs(o.y-q.y)<.5&&hypot(o.u-q.u,o.v-q.v)<.30){encimaT++;const l=(q.est??'')+' con '+(o.est??o.anim);pocos[l]=(pocos[l]??0)+1;break}}}
 }
}
mano.sort((a,b)=>a-b)
const fallas=[];for(const q of casa.gente)if(q.peor>.03)fallas.push([q.pose,q.modelo,q.tipoM,q.escala.toFixed(2),(q.peor*100).toFixed(1),q.anda,q.b?.H.toFixed(2)].join(' '));if(fallas.length)console.log(fallas.slice(0,15).join('\n'))
console.log(JSON.stringify({flota_cm:+(flota*100).toFixed(1),hunde_cm:+(hunde*100).toFixed(1),patina_cm:+(patina*100).toFixed(2),agarre_marcha_cm:+(peorMarcha*100).toFixed(2),agarre_quieto_cm:+(peorQuieto*100).toFixed(2),puño_medio_cm:+(mano[mano.length>>1]*100).toFixed(2),puño_peor_cm:+(puño*100).toFixed(2),muestras:n,inclinadas,anguloMax:+(maxAng*57.3).toFixed(0),saltos:saltos.length,encima:encimaT+' de '+parejas,ms:+(ms/cuadros).toFixed(2),msMax:+msMax.toFixed(1),cercaMax,dibMax,personas:casa.gente.length}))
if(encimaT)console.log(pocos);const est={};for(const q of casa.gente)if(q.est)est[q.est]=(est[q.est]??0)+1;console.log(est)
if(saltos.length)console.log(saltos.slice(0,12).map(s=>s.join(' ')).join('\n'))
assert.ok(n>200&&peorMarcha<.03&&peorQuieto<.03,'la mano se separa de la manija');// El peor caso medido es 3,06 cm y la mediana 1,5; más de 3,5 ya se vería suelta.
assert.ok(puño<.035,'la manija no pasa por el puño')
assert.equal(saltos.length,0,'alguien aparece o desaparece a la vista')
