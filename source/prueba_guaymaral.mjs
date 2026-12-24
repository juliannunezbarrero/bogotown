// node source/prueba_guaymaral.mjs
// Pista de Guaymaral: medidas y rumbo del AIP, superficie a la altura del relieve, cabecera sobre el
// asfalto, geometría de las 28 celdas en los tres niveles, y un despegue y un aterrizaje sobre ella.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {celdas,pista,cubiertas,torre} from '../dist/guaymaralDatos.js'
import * as campo from '../dist/guaymaral.js'
import {altura,pendiente,cargarPagina,cargarRelieve,lejana} from '../dist/relieve.js'
import {sectorUrbano} from '../dist/urbana.js'
import {prepararSede,conjuntoDe} from '../dist/sedes.js'
import {avanzar,nuevoEstado,CABECERA,choca} from '../dist/avioneta.js'
const leer=r=>readFile(new URL('../dist/'+r,import.meta.url))
const previo=globalThis.fetch
globalThis.fetch=async r=>new Response(await leer(String(r).split('?')[0]))
await cargarRelieve()
for(let x=-9984;x<=-6528;x+=768)for(let z=-13800;z<=-11700;z+=768)await cargarPagina(x,z).catch(()=>{})
globalThis.fetch=previo
const {hypot,abs,atan2,sin,cos,PI,max,min}=Math,cerca=(v,q,d,t)=>assert.ok(abs(v-q)<=d,`${t}: ${v}, se esperaba ${q} ± ${d}`)

// 1. Medidas. Umbrales publicados en el AIP de Colombia, AD 2 SKGY.
const gms=(g,m,s)=>g+m/60+s/3600,xz=(lat,lon)=>{const a=(lon+74.0526848)*110954,b=(lat-4.6771797)*110585;return [.889*a-.4579*b,-.4579*a-.889*b]}
const A=xz(gms(4,48,51.44),-gms(74,4,21.46)),B=xz(gms(4,48,38.56),-gms(74,3,27.13))
cerca(hypot(pista.a[0]-A[0],pista.a[1]-A[1]),0,.5,'umbral 11');cerca(hypot(pista.b[0]-B[0],pista.b[1]-B[1]),0,.5,'umbral 29')
const L=hypot(B[0]-A[0],B[1]-A[1]);cerca(L,1720,2,'largo')
// Rumbo geográfico: el norte está a 27,25° del eje -z del juego. Con 7,7° O de declinación da 111° magnéticos.
const verdadero=pista.rumbo*180/PI+27.25;cerca(verdadero,103.3,.3,'rumbo geográfico');cerca((verdadero+7.7)/10,11,.5,'número de pista')
let area=0,sMin=1/0,sMax=-1/0,tMin=1/0,tMax=-1/0
for(const [id,o] of Object.entries(celdas)){
 const [i,j]=id.split('_').map(Number)
 for(const [c,...anillos] of o.p??[])if(c===0)for(const [k,r] of anillos.entries()){
  let s=0;for(let q=0;q<r.length;q+=2){const w=(q+2)%r.length;s+=r[q]*r[w+1]-r[w]*r[q+1]
   const [a,b]=campo.enPista(r[q]/10+i*256-128,r[q+1]/10+j*256-243);sMin=min(sMin,a);sMax=max(sMax,a);tMin=min(tMin,b);tMax=max(tMax,b)}
  area+=(k?-1:1)*abs(s)/200
 }
}
cerca(area,1720*20,60,'área de asfalto');cerca(sMin,0,.2,'inicio');cerca(sMax,L,.2,'final');cerca(tMax-tMin,20,.2,'ancho')

// 2. Relieve: a nivel en la pista y 60 m más allá de cada cabecera, también en el horizonte lejano.
let desnivel=0,cuesta=0
for(let s=-60;s<=L+60;s+=4)for(const t of [-14,-10,-5,0,5,10,14]){const [x,z]=campo.puntoPista(s,t);desnivel=max(desnivel,abs(altura(x,z)-pista.cota));cuesta=max(cuesta,abs(pendiente(x,z,pista.rumbo,4)))}
assert.ok(desnivel<.005&&cuesta<.001,`pista con relieve: ${desnivel} m, ${cuesta}`)
for(let s=0;s<=L;s+=40)cerca(lejana(...campo.puntoPista(s,0)),pista.cota,.01,'horizonte en la pista')

// 3. Cabecera, punto de llegada y constantes repetidas.
const juego=(await leer('juego.js')).toString(),avion=(await leer('avioneta.js')).toString()
const constante=JSON.parse(/const PISTA=(\[[^\]]*\])/.exec(juego)[1]),parada=JSON.parse('['+/'Avioneta · pista de Guaymaral','[^']*',([^\]]*)\]/.exec(juego)[1].replace(/(^|,)(-?)\./g,'$1$20.')+']')
assert.deepEqual(constante,CABECERA.slice(0,2),'PISTA y CABECERA difieren')
const [sc,tc]=campo.enPista(...CABECERA);assert.ok(sc>6&&sc<40&&abs(tc)<.3,'la cabecera no está en el eje '+[sc,tc]);cerca(CABECERA[2],pista.rumbo,.001,'rumbo de la cabecera')
const [sp,tp]=campo.enPista(...parada);assert.ok(sp>0&&abs(tp)<9.5&&hypot(parada[0]-CABECERA[0],parada[1]-CABECERA[1])<5.5,'la parada queda fuera de la pista o lejos del avión')

// 4. Geometría de todas las celdas.
const total=[0,0,0],peor=[0,0,0],turno=[0,0,0],porMaterial={},asfalto=[],activos=new Map(),huellas=[],hangares=new Set(),hangarDe=[]
let alReves=0
for(const id of Object.keys(celdas)){
 const [i,j]=id.split('_').map(Number);assert.ok(sectorUrbano(i,j),'falta el sector '+id)
 const datos=JSON.parse(gunzipSync(await leer(`ciudad/urbana/${id}.bin`)))
 for(const r of [...datos[0].map(v=>v[3]),...datos[1].map(p=>p[3]),...datos[2].map(z=>z[1]),datos[3]])for(const p of r){p[0]/=10;p[1]/=10}
 for(const v of datos[0])for(const [x,z] of v[3]){const [s,t]=campo.enPista(x,z);assert.ok(s<-60||s>L+60||abs(t)>40,'calle de la ciudad sobre la franja '+id)}
 campo.arboladoOnce(id,datos)
 assert.ok(datos[3].every(([x,z])=>!campo.enCampo(id,x,z)),'árbol en el campo '+id)
 for(const [ref,,,r] of datos[1])if(campo.sustituye(ref,id)){huellas.push(r);if(cubiertas.has(ref)){hangares.add(ref);hangarDe.push([ref,r])}}
 const solidos=[],vertice=([x,y,z])=>solidos.push(x,y+altura(x,z),z)
 for(let n=0;n<3;n++){
  const g=new T.Group();let tri=0,ultimo=performance.now()
  const b={g,face(m,p,c,uv,norms){
   assert.ok(p.length>=3&&p.length<=4&&p.every(v=>v.length===3&&v.every(Number.isFinite)),id+' '+m);assert.ok(c!==undefined&&Number.isFinite(c),'sin color '+m)
   tri+=p.length-2;if(n===2)porMaterial[m]=(porMaterial[m]??0)+p.length-2
   if(n===2)for(let k=2;k<p.length;k++){vertice(p[0]);vertice(p[k-1]);vertice(p[k])}
   if(/^(asfalto|losa|pintura|caucho)Dorado$/.test(m)){
    const [P,Q,R]=p;if((Q[2]-P[2])*(R[0]-P[0])-(Q[0]-P[0])*(R[2]-P[2])<-1e-6)alReves++
    if(p.every(([x,,z])=>{const [s,t]=campo.enPista(x,z);return s>-60&&s<L+60&&t>-125&&t<20}))for(const [x,y,z] of p)assert.ok(y>=.08&&y<=.106,`${m} a ${y} m del piso en ${id}`)
    if(n===2&&m==='asfaltoDorado')asfalto.push(p)
   }
  },box(m,c,...q){assert.ok(q.every(Number.isFinite),id);tri+=12;if(n===2){const [x,y,z,w,h,l,a=0]=q,u=Math.cos(a),v=Math.sin(a),P=(i,k)=>vertice([x+(i*w*u-k*l*v)/2,y+h/2,z+(i*w*v+k*l*u)/2]);P(-1,-1);P(1,-1);P(1,1);P(-1,-1);P(1,1);P(-1,1)}},rod(m,c,a,e,r,s,k=7){assert.ok([...a,...e,r].every(Number.isFinite),id+m);tri+=2*k}}
  const paso=()=>{const t=performance.now();turno[n]=max(turno[n],t-ultimo);ultimo=t}
  const piso=campo.pisoCentro(i,j,T,{road:{},paint:{}});for(const _ of piso.preparar(n,b))paso()
  const lado=[16,8,4][n],X=i*256-128,Z=j*256-243
  if(n===2)for(let x=X;x<X+256;x+=lado)for(let z=Z;z<Z+256;z+=lado){const r=piso.suelo(x+lado/2,z+lado/2);if(r?.[0]==='asfaltoDorado')asfalto.push([[x,.083,z],[x,.083,z+lado],[x+lado,.083,z+lado],[x+lado,.083,z]])}
  for(const _ of campo.dibujar(b,{id,i,j},n,datos,altura,T,{road:{},paint:{}}))paso()
  total[n]+=tri;peor[n]=max(peor[n],tri)
 }
 const malla=new T.BufferGeometry();malla.setAttribute('position',new T.Float32BufferAttribute(solidos,3))
 const cuadra=new T.Group();cuadra.add(new T.Mesh(malla,new T.MeshBasicMaterial()));activos.set(id,{g:cuadra})
 // Nada con qué chocar en la pista, su franja y las salidas.
 campo.murosInstitucionales(id,(x,z,w,l)=>{assert.ok([x,z,w,l].every(Number.isFinite));const [s,t]=campo.enPista(x,z);assert.ok(s<-60||s>L+45||abs(t)>40,'obstáculo en la franja '+[s,t].map(Math.round))})
}
assert.equal(alReves,0,'caras de piso al revés: '+alReves)
for(const r of huellas)for(const p of r){const [s,t]=campo.enPista(...p);assert.ok(s<-60||s>L+45||abs(t)>60,'edificio junto a la pista')}
assert.equal(hangares.size,cubiertas.size)
// El asfalto cubre la pista sin huecos y a la altura a la que rueda la avioneta.
const suelo=+/const suelo=\(x,z\)=>altura\(x,z\)\+([\d.]+)/.exec(avion)[1],rejilla=new Map()
for(const p of asfalto){const xs=p.map(q=>q[0]),zs=p.map(q=>q[2]);for(let a=Math.floor(min(...xs)/8);a<=max(...xs)/8;a++)for(let c=Math.floor(min(...zs)/8);c<=max(...zs)/8;c++){const k=a+'_'+c;if(!rejilla.has(k))rejilla.set(k,[]);rejilla.get(k).push(p)}}
const dentro=(p,x,z)=>{let s=0;for(let i=0,j=p.length-1;i<p.length;j=i++){const k=(p[i][0]-p[j][0])*(z-p[j][2])-(p[i][2]-p[j][2])*(x-p[j][0]);if(abs(k)<1e-3)continue;if(s&&k*s<0)return false;s=k}return true}
let puntos=0
for(let s=.7;s<L;s+=3.1)for(const t of [-9.8,-5.3,-1.25,0,1.25,5.3,9.8]){
 const [x,z]=campo.puntoPista(s,t),q=(rejilla.get(Math.floor(x/8)+'_'+Math.floor(z/8))??[]).find(p=>dentro(p,x,z))
 assert.ok(q,`hueco en el asfalto en s=${s.toFixed(1)} t=${t}`);cerca(q[0][1],suelo,.005,'altura de la rueda');puntos++
}
// Choque en vuelo (choqueAereo.js): la pista, su pintura y la aproximación no matan; hangares y torre, sí.
const golpea=choca({ciudad:{activos},altura,mats:{}}),en=(x,z,y,a=pista.rumbo,alabeo=0)=>{const e={x,z,y:pista.cota+y,a,u:40,alabeo,cabeceo:0};for(let k=0;k<400;k++)if(golpea(e))return true;return false}
for(let s=-500;s<=L+500;s+=25)for(const [t,alabeo] of [[0,0],[-6,.18],[6,-.18]])assert.ok(!en(...campo.puntoPista(s,t),s<0||s>L?8:.2,pista.rumbo,alabeo),'choque en la pista en s='+s)
let choques=0
for(const o of hangarDe){const [c,,h]=cubiertas.get(o[0]);if(h<7)continue;const x=o[1].reduce((a,p)=>a+p[0],0)/o[1].length,z=o[1].reduce((a,p)=>a+p[1],0)/o[1].length;assert.ok(en(x,z,h*.5),'hangar que no choca '+o[0]);assert.ok(!en(x,z,h+8),'choca por encima del techo '+o[0]);choques++}
assert.ok(en(...torre,9)&&en(...torre,15)&&!en(...torre,26),'la torre')
assert.ok(choques>20)
await prepararSede('-35_-48');assert.ok(conjuntoDe('-35_-48').some(g=>g.mod===campo),'falta en sedes.js')
await prepararSede('-28_-50');assert.ok(conjuntoDe('-28_-50').some(g=>g.mod===campo))
assert.ok(peor[2]<60000&&total[0]<60000,'demasiados triángulos '+JSON.stringify({total,peor}))

// 5. Despegue y aterrizaje con la física del juego sobre este relieve.
const piso=(x,z)=>altura(x,z)+suelo,rampa=(x,z,a)=>pendiente(x,z,a,4),quieto={gas:0,timon:0,cabeceo:0,alabeo:0,freno:false},dt=1/60,mando=(e,c)=>max(-1,min(1,(c-e.cabeceo)*9))
let e=nuevoEstado(CABECERA[0],CABECERA[1],CABECERA[2],piso(CABECERA[0],CABECERA[1])),salto=0
for(let t=0,y=e.y;t<60&&e.tierra;t+=dt){avanzar(e,{...quieto,gas:1,cabeceo:e.u>31?1:0},dt,piso,rampa);if(e.tierra)salto=max(salto,abs(e.y-y));y=e.y}
const [sd,td]=campo.enPista(e.x,e.z);assert.ok(!e.tierra&&sd<900&&abs(td)<3,'no despega sobre la pista');assert.ok(salto<.002,'la avioneta salta al rodar: '+salto)
// Final a la 29 invertida: entra por la cabecera 11 a 38 m/s, recoge y frena sin salirse.
const [x0,z0]=campo.puntoPista(-420,0);e=Object.assign(nuevoEstado(x0,z0,pista.rumbo,piso(x0,z0)+32),{tierra:false,u:37,w:-2,gas:.3})
let toque=null
for(let t=0;t<120;t+=dt){
 const alto=e.y-pista.cota-suelo,w=alto>9?-2.6:-.35-alto*.23
 avanzar(e,e.tierra?{...quieto,gas:-1,freno:true}:{...quieto,gas:e.u<35&&alto>6?1:-1,cabeceo:mando(e,e.cabeceo+(w-e.w)*.12)},dt,piso,rampa)
 if(e.toque&&!toque)toque={...e.toque,s:campo.enPista(e.x,e.z)[0]}
 if(e.tierra&&!e.u)break
}
const [sf,tf]=campo.enPista(e.x,e.z);assert.equal(toque?.tipo,'bien');assert.ok(toque.s>0&&toque.s<900&&sf<L&&abs(tf)<3&&!e.u,'aterrizaje fuera de la pista '+JSON.stringify({toque,sf,tf}))
console.log({largo:+L.toFixed(1),ancho:+(tMax-tMin).toFixed(1),rumboGeografico:+verdadero.toFixed(1),desnivel,puntos,edificios:huellas.length,choques,triangulos:total,peorCelda:peor,porMaterial,turnoMax:turno.map(v=>+v.toFixed(1)),despegue:Math.round(sd),toque:{s:Math.round(toque.s),golpe:+toque.golpe.toFixed(2)},detenida:Math.round(sf)})
