// Cuatro celdas que faltaban al oriente de la Autopista: -14_-44 (Mausoleo de la Policía), -13_-43 y -13_-42 (la mitad oriental
// de Jardines de Paz) y -13_-41 (canchas de la Universidad del Rosario). También siembra las hileras de la -14_-43, que tenía 51 árboles.
//   node source/norteOriental/pagina.mjs && node source/norteOriental/celda.mjs      idempotente
// Vías: © colaboradores de OpenStreetMap (ODbL) hasta donde llegaban las celdas; lo que sigue, medido sobre la aérea de Esri (sólo
// se miró). Copas: arboles.json, medido sobre la misma aérea. Los extremos son los puntos donde cortan las celdas vecinas.
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {gzipSync,gunzipSync} from 'node:zlib'
import {azar,recortarLinea} from '../parques/comun.mjs'
import {dentro} from '../../dist/almacenesMarcas.js'
const RAIZ=new URL('../../',import.meta.url),copas=JSON.parse(readFileSync(new URL('arboles.json',import.meta.url)))
const norte=[[-3683.4,-11251],[-3582,-11309],[-3515.5,-11335.5],[-3456,-11359.5]]
const sur=[[-3456,-10981.2],[-3421,-11012],[-3379,-11037],[-3344,-11071],[-3302,-11109],[-3262,-11143],[-3236,-11158],[-3228,-11164],[-3223,-11176],[-3219,-11190]]
const c201=[[-3456,-10829.7],[-3365,-10858.5],[-3260,-10893.5],[-3200,-10916.6]],campus=[[-3456,-10781.1],[-3361.5,-10806],[-3288,-10830],[-3200,-10863]]
const S='Vía de servicio',vias=[[220,0,S,norte],[220,0,S,sur],[360,0,'Calle 201',c201],[360,0,'Calle 201',campus]]
// Bosque de la quebrada, al norte del cementerio.
const bosque=[[-3712,-11321],[-3659,-11369.5],[-3592.5,-11404.5],[-3558,-11438],[-3494.5,-11485],[-3477,-11507],[-3575,-11507],[-3599.5,-11474.5],[-3652,-11429],[-3712,-11387]]
// Dónde se siembran las copas medidas: el cementerio y los setos de la 201; no en canchas ni en potreros.
const siembra=[[[-3712,-11321],[-3659,-11369.5],[-3558,-11438],[-3548,-11440],[-3512,-11352],[-3434,-11384],[-3440,-11410],[-3200,-11507],[-3200,-10925],[-3260,-10901],[-3365,-10866],[-3456,-10838],[-3712,-10990]],bosque,[[-3456,-10812],[-3365,-10838],[-3280,-10862],[-3280,-10840],[-3365,-10815],[-3456,-10790]]]
const celdas=[{id:'-14_-44',tope:150},{id:'-13_-43',tope:135},{id:'-13_-42',tope:130},{id:'-13_-41',tope:40}]
const caja=id=>{const [i,j]=id.split('_').map(Number);return [i*256-128,j*256-243]}
const lejosDe=(x,z,l)=>{let m=1e9;for(let i=1;i<l.length;i++){const [a,b]=l[i-1],u=l[i][0]-a,v=l[i][1]-b,t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));m=Math.min(m,Math.hypot(x-a-u*t,z-b-v*t))}return m}
// Sardineles como los de las celdas vecinas: el de la derecha avanza con la vía y el de la izquierda, al revés.
const paralela=(l,o)=>l.map((p,i)=>{const a=l[Math.max(0,i-1)],b=l[Math.min(l.length-1,i+1)],m=Math.hypot(b[0]-a[0],b[1]-a[1]);return [p[0]-(b[1]-a[1])/m*o,p[1]+(b[0]-a[0])/m*o]})
const alargar=l=>{const f=(a,b)=>{const m=Math.hypot(a[0]-b[0],a[1]-b[1]);return [a[0]+(a[0]-b[0])/m*4,a[1]+(a[1]-b[1])/m*4]};return [f(l[0],l[1]),...l.slice(1,-1),f(l.at(-1),l.at(-2))]}
// Bocas de los accesos: ahí el sardinel y el andén se abren para que entre el carro. [x, z, media boca].
const bocas=[[-3470.1,-11356,5.6]]
function abrir(l){
 let r=[l]
 for(const [x,z,R] of bocas)r=r.flatMap(q=>{
  const s=[[q[0]]];let corta=false
  for(let i=1;i<q.length;i++){
   const [a,b]=q[i-1],u=q[i][0]-a,v=q[i][1]-b,A=u*u+v*v,B=(a-x)*u+(b-z)*v,D=B*B-A*((a-x)**2+(b-z)**2-R*R)
   if(D>0){const t=[(-B-Math.sqrt(D))/A,(-B+Math.sqrt(D))/A];if(t[0]>0&&t[1]<1){corta=true;s.at(-1).push([a+u*t[0],b+v*t[0]]);s.push([[a+u*t[1],b+v*t[1]]])}}
   s.at(-1).push(q[i])
  }
  return corta?s:[q]
 })
 return r
}
const bordesDe=id=>vias.flatMap(([w,,,l])=>[1,-1].flatMap(s=>{const q=paralela(alargar(l),s*w/100);return abrir(s>0?q:q.reverse()).flatMap(t=>recortarLinea(t,id))}))
const enBosque=(x,z)=>dentro(bosque,x,z)
function arboles(id,tope,previos=[]){
 const [X,Z]=caja(id),r=azar(X*31+Z),l=[]
 // De mayor a menor copa: si hay que recortar, se quedan las que más se ven.
 for(const [x,z,R] of copas.filter(([x,z])=>x>X+1&&x<X+255&&z>Z+1&&z<Z+255).sort((a,b)=>b[2]-a[2]||a[0]-b[0])){
  if(l.length>=tope)break
  const b=enBosque(x,z);if(!siembra.some(p=>dentro(p,x,z))||vias.some(([w,,,v])=>lejosDe(x,z,v)<w/100+2.2))continue
  if(l.some(a=>Math.hypot(a[0]/10-x,a[1]/10-z)<(b?8.5:6))||previos.some(a=>Math.hypot(a[0]/10-x,a[1]/10-z)<6))continue
  // Hileras de sauce, alguna de pino y ciprés; en el bosque de la quebrada, eucalipto y aliso.
  const q=r(),[perfil,v]=b?(q<.5?[2,4]:[12,3]):q<.62?[3,3]:q<.8?[12,3]:q<.93?[14,7]:[13,7]
  l.push([Math.round(x*10),Math.round(z*10),Math.round((b?11+7*r():perfil===12?5+3*r():6+R*.9+2.5*r())*2)/2,v,perfil,'norteOriental'])
 }
 return l
}
const guardar=(ruta,c)=>{const t=JSON.stringify(c);if(!existsSync(ruta)||gunzipSync(readFileSync(ruta)).toString()!==t)writeFileSync(ruta,gzipSync(t,{level:9}))}
for(const {id,tope} of celdas){
 const [X,Z]=caja(id),dm=p=>p.map(([x,z])=>[Math.round(x*10),Math.round(z*10)])
 const v=vias.flatMap(([w,o,n,l])=>recortarLinea(l,id).map(t=>[w,o,n,t,0])),zonas=[]
 if(id==='-14_-44')zonas.push([2,dm(bosque.map(([x,z])=>[Math.max(X,x),Math.max(Z,z)]))])
 const a=arboles(id,tope);guardar(new URL('dist/ciudad/urbana/'+id+'.bin',RAIZ),[v,[],zonas,a,bordesDe(id),[]]);console.log(id,'vías',v.length,'árboles',a.length)
}
{const id='-14_-43',leer=i=>JSON.parse(gunzipSync(readFileSync(new URL('dist/ciudad/urbana/'+i+'.bin',RAIZ)))),d=leer(id);d[3]=d[3].filter(a=>a[5]!=='norteOriental')
 // La Carrera 19 cruza la esquina suroccidental.
 const c19=[...d[0],...leer('-15_-43')[0],...leer('-14_-42')[0]].map(q=>[q[0]/100,q[3].map(([x,z])=>[x/10,z/10])])
 // Ni en su andén ni en su ciclorruta (zonas 6 a 8).
 const sendas=[...d[2],...leer('-15_-43')[2],...leer('-14_-42')[2]].filter(q=>q[0]>=6&&q[0]<=8&&q[1].length>1).map(q=>q[1].map(([x,z])=>[x/10,z/10]))
 const n=arboles(id,110,d[3]).filter(a=>c19.every(([w,l])=>lejosDe(a[0]/10,a[1]/10,l)>w+4)&&sendas.every(l=>lejosDe(a[0]/10,a[1]/10,l)>2.6));d[3].push(...n);guardar(new URL('dist/ciudad/urbana/'+id+'.bin',RAIZ),d);console.log(id,'árboles nuevos',n.length)}
// Canal de Torca frente a Jardines de Paz: OSM lo trae como lámina de 25 m y salía como un lago blanco sobre el prado. Con el apellido
// 'canal' queda en el mapa y lo dibuja dist/norteOrientalCementerios.js, hondo y angosto. De la 201 a la entrada va cubierto.
for(const [id,toca] of [['-16_-41',(x,z)=>z<-10588&&x<-4010],['-16_-42',(x,z)=>x<-4060],['-16_-43',(x,z)=>x<-4140]]){
 const ruta=new URL('dist/ciudad/urbana/'+id+'.bin',RAIZ),d=JSON.parse(gunzipSync(readFileSync(ruta)));let n=0
 for(const q of d[2])if((q[0]===3||q[0]===10)&&q[1].some(([x,z])=>toca(x/10,z/10))){q[2]='canal';n++}
 guardar(ruta,d);console.log(id,'aguas propias',n)
}
// La lista de celdas la genera source/urbana/atlas.py; base.py ya las incluye entre los conectores. En `rural` van para que su
// piso base sea pasto: con un polígono de pasto encima, el prado asomaba sobre la calzada.
const F=new URL('dist/urbana.js',RAIZ),s=readFileSync(F,'utf8')
const n=s.replace(/(const ciudad=\{[^\n]*?"-14":\[)-4[34],/,'$1-44,').replace(/(const ciudad=\{[^\n]*?"-13":\[)-4[03],/,'$1-43,').replace(/const rural=\{(?!"-14")/,'const rural={"-14":[-44,-44],"-13":[-43,-41],').replace(/(const terreno=\{[^\n]*?"-4":\[)-1[34],/,'$1-14,')
if(n!==s)writeFileSync(F,n)
for(const t of [/const ciudad=\{[^\n]*"-14":\[-44,/,/const ciudad=\{[^\n]*"-13":\[-43,/,/const terreno=\{[^\n]*"-4":\[-14,/,/const rural=\{"-14":\[-44,-44\],"-13":\[-43,-41\]/])if(!t.test(n))throw Error('La lista de dist/urbana.js cambió: revisar '+t)
