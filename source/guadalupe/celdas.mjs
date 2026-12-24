// Las cuatro celdas de la cima de Guadalupe: bosque alto-andino cerrado, con claros en las terrazas, la vía y las antenas.
//   node source/guadalupe/celdas.mjs      (después de terreno.mjs)
// Lo suyo va marcado 'guadalupe' y se reemplaza al repetir. La vía, los pisos y los muros son de dist/guadalupe.js.
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {gzipSync,gunzipSync} from 'node:zlib'
import {fileURLToPath} from 'node:url'
import {terrazas,escaleras,vias,patios,mirador,cipreses,casetas,casetaAntenas,antenas,cajones,postes} from '../../dist/guadalupeDatos.js'
import {RAIZ,rutaCelda,escribirCelda,leerCelda,azar} from '../parques/comun.mjs'
export const CELDAS=['16_33','16_34','17_33','17_34']
const {min,max,hypot,floor,round}=Math,MARCA='guadalupe',TOPE=280
const dentro=(p,x,z)=>{let s=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)s=!s}return s}
const aTramo=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
const aBorde=(p,x,z)=>dentro(p,x,z)?0:min(...p.map((a,i)=>aTramo(x,z,a,p[(i+1)%p.length])))
// Capilla, casas y sacristía: todo queda entre estas dos cajas.
const CASAS=[[[4155,8465],[4194,8465],[4194,8490],[4178,8494],[4155,8490]],[[4168,8453],[4194,8455],[4194,8466],[4168,8462]]]
export function libre(x,z){
 let m=99;const ver=d=>{m=min(m,d)}
 for(const t of [...terrazas,...patios])ver(aBorde(t.p,x,z));for(const p of [...CASAS,casetaAntenas])ver(aBorde(p,x,z))
 for(const v of [...vias,...escaleras])for(let i=1;i<v.p.length;i++)ver(aTramo(x,z,v.p[i-1],v.p[i])-v.ancho/2)
 ver(hypot(x-mirador.x,z-mirador.z)-mirador.r);for(const [a,b] of casetas)ver(hypot(x-a,z-b)-3.4);for(const [a,b] of antenas)ver(hypot(x-a,z-b)-3);for(const [a,b] of cajones)ver(hypot(x-a,z-b)-2.8);for(const [a,b] of postes)ver(hypot(x-a,z-b)-.6)
 return m
}
const E={eucalipto:[2,4,14,22],pino:[14,7,11,19],cipres:[13,7,10,17],acacia:[6,5,7,13],roble:[4,5,8,14],sangregado:[11,3,7,12],aliso:[12,3,8,14]}
const MASAS=[['pino','pino','cipres'],['sangregado','aliso','roble'],['pino','cipres','acacia','eucalipto'],['roble','sangregado','aliso']]
function correr(){
 const M=JSON.parse(gunzipSync(readFileSync(new URL('mdt2025.json.gz',import.meta.url))))
 const cota=(x,z)=>{const u=x/8-M.g0,v=(z+115)/8-M.h0,i=floor(u),j=floor(v),k=j*M.ancho+i,s=u-i,t=v-j,q=M.q;return ((q[k]*(1-s)+q[k+1]*s)*(1-t)+(q[k+M.ancho]*(1-s)+q[k+M.ancho+1]*s)*t)/40}
 for(const id of CELDAS)if(!rutaCelda(id))writeFileSync(RAIZ+'dist/ciudad/urbana/'+id+'.bin',gzipSync('[[],[],[],[],[],[]]',{level:9}))
 let total=0,cambios=0
 for(const id of CELDAS){
  const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243,d=leerCelda(id),rnd=azar(Math.imul(i,83492791)^Math.imul(j,19349663)),mio=(x,z)=>round(x/256)===i&&floor((z+243)/256)===j
  d[2]=d[2].filter(z=>z[3]!==MARCA);d[3]=d[3].filter(a=>a[5]!==MARCA)
  // Sotobosque por franjas de 8 m, sin las que tocan la vía, los pisos o las casas: ahí queda el prado de base, que va más bajo.
  const abierto=Array.from({length:32},(_,v)=>Array.from({length:32},(_,u)=>[0,4,8].some(a=>[0,4,8].some(b=>libre(X+u*8+a,Z+v*8+b)<1.2)))),suelo=[]
  for(let v=0;v<32;v++)for(let u=0;u<32;u++){if(abierto[v][u])continue;let e=u;while(e<32&&!abierto[v][e])e++;const previo=suelo.find(q=>q[0]===u&&q[1]===e&&q[3]===v);if(previo)previo[3]=v+1;else suelo.push([u,e,v,v+1]);u=e}
  d[2].unshift(...suelo.map(([a,b,c,e])=>[2,[[X+a*8,Z+c*8],[X+b*8,Z+c*8],[X+b*8,Z+e*8],[X+a*8,Z+e*8]].map(p=>p.map(v=>v*10)),'ladera',MARCA]))
  const puestos=[];for(const [x,z,h] of cipreses)if(mio(x,z))puestos.push([round(x*10),round(z*10),h,7,13,MARCA])
  for(let n=0;n<9000&&puestos.length<TOPE;n++){
   const x=round((X+rnd()*256)*10)/10,z=round((Z+rnd()*256)*10)/10,mata=rnd()<.5,m=libre(x,z);if(!mio(x,z)||m<(mata?1.4:2.6))continue
   // Al occidente, la ladera mira a la ciudad: junto a la baranda sólo matas, que no tapen la vista ni la estatua.
   const oeste=x<4162&&z>8425&&z<8560,bajo=m<9||oeste&&m<46,cae=hypot(cota(x+6,z)-cota(x-6,z),cota(x,z+6)-cota(x,z-6))/12;if(cae>1.7)continue
   let h,t,perfil
   if(mata||bajo||cae>1.15){t=8;perfil=rnd()<.5?12:23;h=bajo?1.8+rnd()*1.8:5+rnd()*4}
   else{const l=MASAS[abs(floor(x/70)+floor(z/90))%4],[p,v,a,b]=E[l[floor(rnd()*l.length)]];perfil=p;t=v;h=a+(b-a)*(.25+.75*rnd())}
   const s=bajo?4.4:8+rnd()*5;if(puestos.some(q=>hypot(q[0]/10-x,q[1]/10-z)<s))continue
   puestos.push([round(x*10),round(z*10),round(h*2)/2,t,perfil,MARCA])
  }
  d[3].push(...puestos);total+=puestos.length;cambios+=escribirCelda(id,d)
 }
 const f=RAIZ+'dist/urbana.js',s=readFileSync(f,'utf8'),nuevo=s.replace(/const ciudad=(\{.*?\})/,(_,t)=>{
  const o=JSON.parse(t);for(const id of CELDAS){const [i,j]=id.split('_').map(Number),r=o[i]??[],l=new Set([j]);for(let k=0;k<r.length;k+=2)for(let a=r[k];a<=r[k+1];a++)l.add(a);const n=[];for(const a of [...l].sort((a,b)=>a-b))if(n.length&&n.at(-1)===a-1)n[n.length-1]=a;else n.push(a,a);o[i]=n}
  return 'const ciudad='+JSON.stringify(o)})
 if(nuevo!==s)writeFileSync(f,nuevo)
 console.log('celdas',CELDAS.length,'escritas',cambios,'árboles',total)
}
const {abs}=Math
if(process.argv[1]===fileURLToPath(import.meta.url))correr()
