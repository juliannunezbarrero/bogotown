// Celdas de bosque de la ladera y la cumbre de Monserrate. Correr después de terreno.py.
//   node source/monserrate/celdas.mjs
// Crea las celdas que faltan alrededor del camino de peregrinos y del santuario, y puebla las dos de la ladera que
// estaban sin árboles (12_30 y 13_30). La aérea muestra bosque cerrado en todo el cerro menos en la cumbre y los
// senderos: suelo de sotobosque, matas y árboles de las mismas especies que source/vacios/arbolar.mjs. Lo suyo va
// marcado 'monserrate' y se reemplaza al repetir. Los senderos de tierra van en la celda; el de peregrinos (con sus
// escalones), los cables y el riel son de subidaMonserrate.js, y los pisos de la cumbre, de monserrate.js.
// Trazos: © colaboradores de OpenStreetMap (ODbL), en osm.json.
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {gzipSync,gunzipSync} from 'node:zlib'
import {arboleda,aMundo} from '../../dist/santuarioMonserrate.js'
import {RAIZ,rutaCelda,escribirCelda,leerCelda,azar} from '../parques/comun.mjs'
const osm=JSON.parse(readFileSync(new URL('osm.json',import.meta.url))),vias=new Map(osm.vias.map(v=>[v[0],v[2]]))
const NUEVAS=['11_26','12_26','13_26','10_26','14_26','10_27','11_27','12_27','13_27','14_27','10_28','11_28','12_28','13_28','14_28',
 '11_29','12_29','13_29','14_29','15_29','14_30','15_30'],LADERA=['12_30','13_30'],TOPE=300,CUMBRE=['13_28','13_29'],MARCA='monserrate'
const SENDEROS=[663481335,134285921,454006125,134283281,1444091317,99625020,886375706,886375707]
// Lo que no lleva árboles: [trazos, medio ancho].
const LIBRES=[[[99625022,30307496],4.6],[SENDEROS,2.6],[[86499973,86974055,86974056,86974057,86974058,86974059,86974060,86974061,86974062,360900641,625081844,1055550027,1055550028,1055550029,28555108,625081593,625081684],4],
 [[360394834,707119697],12],[[28555379,99625017],6]]
const segmentos=[];for(const [ids,r] of LIBRES)for(const id of ids){const p=vias.get(id);for(let k=1;k<p.length;k++)segmentos.push([...p[k-1],...p[k],r])}
const casas=osm.vias.filter(([,t])=>t.building||t.height||t.leisure==='pitch'||t.tourism==='picnic_site').map(v=>v[2])
// Atrio y plazas entre la basílica y el teleférico.
casas.push([[3340,7170],[3405,7120],[3405,7290],[3352,7290],[3335,7225]])
const aSegmento=(x,z,[a,b,c,d])=>{const u=c-a,v=d-b,t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));return Math.hypot(x-a-u*t,z-b-v*t)}
const dentro=(p,x,z)=>{let s=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)s=!s}return s}
const aCasa=(x,z)=>{let m=99;for(const p of casas){if(Math.hypot(p[0][0]-x,p[0][1]-z)>130)continue;if(dentro(p,x,z))return 0;for(let k=1;k<p.length;k++)m=Math.min(m,aSegmento(x,z,[...p[k-1],...p[k]]))}return m}
const M=JSON.parse(gunzipSync(readFileSync(new URL('mdt2025.json.gz',import.meta.url))))
const cota=(x,z)=>{const u=x/8-M.g0,v=(z+115)/8-M.h0,i=Math.max(0,Math.min(M.ancho-2,u|0)),j=Math.max(0,v|0),k=j*M.ancho+i,s=Math.min(1,Math.max(0,u-i)),t=v-j,q=M.q;return ((q[k]*(1-s)+q[k+1]*s)*(1-t)+(q[k+M.ancho]*(1-s)+q[k+M.ancho+1]*s)*t)/40}
// El cable baja recto entre estación, pilona y estación, con una panza del 4 %.
const cable=[[2953.2,7722.6,12],[3355.1,7305.7,14],[3378.6,7281.2,8]].map(([x,z,h])=>[x,z,cota(x,z)+h])
function bajoCable(x,z){
 for(let k=1;k<3;k++){const a=cable[k-1],b=cable[k];if(aSegmento(x,z,[a[0],a[1],b[0],b[1]])>9)continue
  const l=Math.hypot(b[0]-a[0],b[1]-a[1]),t=((x-a[0])*(b[0]-a[0])+(z-a[1])*(b[1]-a[1]))/l/l
  return a[2]+(b[2]-a[2])*t-.16*l*t*(1-t)-cota(x,z)}
 return 99
}
const E={eucalipto:[2,4,.226,14,24],pino:[14,7,.246,12,21],cipres:[13,7,.165,11,19],acacia:[6,5,.385,7,15],roble:[4,5,.369,9,16],sangregado:[11,3,.371,7,13],aliso:[12,3,.329,8,15],yarumo:[10,3,.393,8,14]}
const MASAS=[['eucalipto','eucalipto','acacia'],['sangregado','aliso','roble','yarumo'],['pino','pino','cipres','eucalipto'],['roble','sangregado','eucalipto','aliso']]
const nudo=(i,j)=>azar(Math.imul(i,73856093)^Math.imul(j,19349663))()
function masa(x,z){const u=x/90,v=z/90,i=Math.floor(u),j=Math.floor(v),s=t=>t*t*(3-2*t),a=s(u-i),b=s(v-j)
 const n=(nudo(i,j)*(1-a)+nudo(i+1,j)*a)*(1-b)+(nudo(i,j+1)*(1-a)+nudo(i+1,j+1)*a)*b;return Math.max(0,Math.min(3,Math.floor((n-.2)/.6*4)))}
function recortar(p,X,Z){
 // Tramos de la línea dentro de la celda, con el corte en el borde.
 const r=[];let t=[]
 for(let k=1;k<p.length;k++){
  let [a,b]=p[k-1],[c,d]=p[k],s0=0,s1=1
  for(const [o,q,m,n] of [[a,c-a,X,X+256],[b,d-b,Z,Z+256]]){if(!q){if(o<m||o>n)s0=2;continue}const u=(m-o)/q,v=(n-o)/q;s0=Math.max(s0,Math.min(u,v));s1=Math.min(s1,Math.max(u,v))}
  if(s0>=s1){if(t.length)r.push(t);t=[];continue}
  if(!t.length)t.push([a+(c-a)*s0,b+(d-b)*s0]);t.push([a+(c-a)*s1,b+(d-b)*s1]);if(s1<1){r.push(t);t=[]}
 }
 if(t.length)r.push(t);return r.map(l=>l.map(q=>q.map(v=>Math.round(v*10))))
}
for(const id of NUEVAS)if(!rutaCelda(id))writeFileSync(RAIZ+'dist/ciudad/urbana/'+id+'.bin',gzipSync('[[],[],[],[],[],[]]',{level:9}))
let total=0,cambios=0
for(const id of [...NUEVAS,...LADERA]){
 const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243,d=leerCelda(id),rnd=azar(Math.imul(i,83492791)^Math.imul(j,19349663))
 d[2]=d[2].filter(z=>z[3]!==MARCA);d[3]=d[3].filter(a=>a[5]!==MARCA)
 const X1=X*10,Z1=Z*10
 d[2].unshift([2,[[X1,Z1],[X1+2560,Z1],[X1+2560,Z1+2560],[X1,Z1+2560]],'ladera',MARCA])
 if(NUEVAS.includes(id))for(const s of SENDEROS)for(const l of recortar(vias.get(s),X,Z))if(l.length>1)d[2].push([6,l,null,MARCA])
 const puestos=[],edificios=d[1].map(e=>e[3].map(p=>p.map(v=>v/10)))
 // La arboleda alta de la cumbre, la misma de la silueta lejana.
 for(const [n,[u,v,,h]] of arboleda.entries()){const [x,z]=aMundo(u,v);if(Math.round(x/256)===i&&Math.floor((z+243)/256)===j)puestos.push([Math.round(x*10),Math.round(z*10),h,...(n%3?[7,14]:[4,2]),MARCA])}
 for(let n=0;n<14000&&puestos.length<(CUMBRE.includes(id)?TOPE+130:TOPE);n++){
  const x=Math.round((X+rnd()*256)*10)/10,z=Math.round((Z+rnd()*256)*10)/10,mata=rnd()<.55
  if(Math.round(x/256)!==i||Math.floor((z+243)/256)!==j)continue
  const camino=Math.min(...segmentos.map(s=>aSegmento(x,z,s)-s[4])),casa=aCasa(x,z),libre=bajoCable(x,z)
  // Junto a la cumbre sólo matas: la iglesia y los miradores ven la ciudad por encima de ellas.
  const bajo=casa<38||libre<30
  if(camino<(mata?1.2:2)||casa<4||libre<11||edificios.some(p=>dentro(p,x,z)||p.some(q=>Math.hypot(q[0]-x,q[1]-z)<8)))continue
  const empinado=Math.hypot(cota(x+6,z)-cota(x-6,z),cota(x,z+6)-cota(x,z-6))/12
  if(empinado>1.7)continue
  let h,t,perfil
  if(mata||bajo||empinado>1.15){t=8;perfil=rnd()<.5?12:23;h=bajo?2.6+rnd()*2.2:6.5+rnd()*5}
  else{const l=MASAS[masa(x,z)],[p,v,,a,b]=E[l[Math.floor(rnd()*l.length)]];perfil=p;t=v;h=a+(b-a)*(.25+.75*rnd())}
  const s=bajo?4.6:8.5+rnd()*5
  if(puestos.some(q=>Math.hypot(q[0]/10-x,q[1]/10-z)<s))continue
  puestos.push([Math.round(x*10),Math.round(z*10),Math.round(h*2)/2,t,perfil,MARCA])
 }
 d[3].push(...puestos);total+=puestos.length;cambios+=escribirCelda(id,d)
}
const f=RAIZ+'dist/urbana.js',s=readFileSync(f,'utf8')
const nuevo=s.replace(/const ciudad=(\{.*?\})/,(_,t)=>{
 const o=JSON.parse(t)
 for(const id of NUEVAS){const [i,j]=id.split('_').map(Number),r=o[i]??[],l=new Set([j]);for(let k=0;k<r.length;k+=2)for(let a=r[k];a<=r[k+1];a++)l.add(a)
  const n=[];for(const a of [...l].sort((a,b)=>a-b))if(n.length&&n.at(-1)===a-1)n[n.length-1]=a;else n.push(a,a);o[i]=n}
 return 'const ciudad='+JSON.stringify(o)
})
if(nuevo!==s)writeFileSync(f,nuevo)
console.log('celdas',NUEVAS.length,'escritas',cambios,'árboles',total)
