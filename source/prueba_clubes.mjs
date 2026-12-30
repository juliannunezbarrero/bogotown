// node source/prueba_clubes.mjs — Video Club y O.D.E.M.: dibujo, recorrido a pie, calle libre, horario, gente y música.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
const dist=new URL('../dist/',import.meta.url)
globalThis.fetch=async p=>new Response(await readFile(new URL(String(p),dist)))
const {altura,cargarPagina}=await import('../dist/relieve.js'),T=await import('../dist/three.module.min.js')
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('./prueba_carga.mjs'),{cargar}=await preparar(false)
const P=await import('../dist/clubesPlano.js'),C=await cargar('clubesChapinero')
const {videoClub,odem,clubes,cotaClub,pisoClub,techoClub}=P,{hypot,abs,min,max}=Math
await cargarPagina(300,3200)
const d=JSON.parse(gunzipSync(await readFile(new URL('ciudad/urbana/1_13.bin',dist)))),vias=[]
for(const j of [12,13])for(const i of [0,1,2])for(const v of JSON.parse(gunzipSync(await readFile(new URL(`ciudad/urbana/${i}_${j}.bin`,dist))))[0])vias.push([v[0]/100,v[3].map(p=>p.map(q=>q/10))])
const seg=(x,z,[a,c],[e,g])=>{const u=e-a,v=g-c,t=max(0,min(1,((x-a)*u+(z-c)*v)/(u*u+v*v||1)));return hypot(x-a-u*t,z-c-v*t)}
const calzada=(x,z)=>{let m=99;for(const [w,l] of vias)for(let k=1;k<l.length;k++)m=min(m,seg(x,z,l[k-1],l[k])-w);return m}
// 1. Cada predio existe, cambia de dueño y ningún otro módulo del barrio lo dibuja.
const {ajenos}=await import('../dist/chapineroTreceDatos.js')
for(const c of clubes){assert.ok(d[1].some(p=>p[0]===c.predio),'sin predio '+c.clave);assert.ok(C.sustituye(c.predio,'1_13')&&!C.sustituye(c.predio,'1_12'));assert.ok(ajenos.has(c.predio)&&P.esClub(c.predio));assert.ok(C.huellasCentro(c.predio).length>4)}
assert.equal(C.huellasCentro(1),undefined)
// 2. Se dibuja en los tres niveles, sin números rotos, con materiales que ya existen y sin meterse a la calzada.
const materiales=new Set(['solid','glass','calMonserrate','pielPopular','follaje']),mats={pielPopular:{}},peso=[]
for(const n of [0,1,2]){
 let caras=0,etapas=0;const alto={videoclub:0,odem:0}
 const b={face(m,p,c,uv){caras+=p.length-2;assert.ok(materiales.has(m),m);assert.ok(p.flat().every(Number.isFinite)&&uv.every(Number.isFinite)&&uv.length===p.length*2,m)
  for(const [x,y,z] of p){assert.ok(calzada(x,z)>1,`sobre la calzada ${x},${z}`);const k=z<3200?'videoclub':'odem';alto[k]=max(alto[k],y)}},box(m,c,x,y,z){assert.ok(materiales.has(m)&&calzada(x,z)>1)},rod(m){assert.ok(materiales.has(m),m)}}
 for(const _ of C.dibujar(b,{id:'1_13'},n,d,altura,T,mats))etapas++
 assert.ok(alto.videoclub>7.5&&alto.videoclub<12&&alto.odem>11&&alto.odem<22,JSON.stringify(alto));if(n===2)assert.ok(etapas>=12,'todo en un cuadro');peso.push(caras)
}
assert.ok(peso[0]<200&&peso[1]<2000&&peso[2]<16200,'peso '+peso);console.log('triángulos',peso)
for(const _ of C.dibujar({face(){assert.fail('dibuja en otra celda')}},{id:'1_12'},2,d,altura,T,mats));
// 3. Se camina de la calle a la terraza y de vuelta, sin saltos, y los muros paran.
const dentro=(q,x,z)=>{let s=false;for(let i=0,j=3;i<4;j=i++){const [a,c]=q[i],[e,g]=q[j];if((c>z)!==(g>z)&&x<(e-a)*(z-c)/(g-c)+a)s=!s}return s}
function andar(c,puntos,previo,r=.3){
 const muros=C.huellasCentro(c.predio);let [s,q]=puntos[0]
 for(const [S,D] of puntos.slice(1)){const L=hypot(S-s,D-q),n=Math.ceil(L/.06);for(let i=1;i<=n;i++){
  const [x,z]=c.m.en(s+(S-s)*i/n,q+(D-q)*i/n),y=pisoClub(x,z,previo,altura,r)??(q+(D-q)*i/n<-.9?altura(x,z)+.29:null)
  assert.ok(y!==null,`${c.clave}: bloqueado en ${(s+(S-s)*i/n).toFixed(2)},${(q+(D-q)*i/n).toFixed(2)}`);assert.ok(abs(y-previo)<.36,'salto '+(y-previo));previo=y
  if(y-altura(x,z)<.58)assert.ok(!muros.some(m=>dentro(m,x,z)),`${c.clave}: muro en el paso`)
  assert.ok(techoClub(x,z,y,altura)>1.8,'techo bajo')}
  s=S;q=D}
 return previo
}
const rutaVC=[[16.6,-3],[16.6,1.6],[10.35,3.4],[10.35,5.6],[3.4,5.6],[3,3],[17,2.8],[24.3,2.8],[24.3,4.5],[16.9,4.5],[16.75,3.3],[17.05,3],[17.2,1.7],[27,2]]
const tramo=[[9.3,9],[17.4,9],[17.4,10.15],[9.4,10.15]],rutaOD=[[8.3,-3],[8.3,8.5],[17.35,8.5],[17.35,10.15],[9.4,10.15],...tramo,...tramo,[8,8.5],[18.5,3],[21,1.4],[27,1.4],[27,4]]
for(const [c,ruta,y] of [[videoClub,rutaVC,6.5],[odem,rutaOD,9.75]]){
 const [x,z]=c.m.en(...ruta[0]),arriba=andar(c,ruta,altura(x,z)+.29);assert.ok(abs(arriba-cotaClub(c,altura)-y)<.02,c.clave+' '+arriba);assert.ok(abs(andar(c,[...ruta].reverse(),arriba)-altura(x,z)-.29)<.03)
 // Contra el muro de la calle, la medianera y el borde de la terraza no hay piso.
 for(const [s,e,h] of [[c.puerta[0]-1,.1,0],[3,c.fondo(3)-.1,c.niveles[1].y],[c.m.L-2,-.3,y]])assert.equal(pisoClub(...c.m.en(s,e),cotaClub(c,altura)+h,altura,.3),null)
 // El primer piso queda por encima del terreno en todas sus salas.
 for(const [s0,s1,d0,d1] of c.niveles[0].salas)for(const s of [s0,s1])for(const e of [d0,min(d1,c.fondo(s))])assert.ok(altura(...c.m.en(s,e))<cotaClub(c,altura),'el terreno asoma en '+c.clave)
}
assert.equal(pisoClub(280,3200,20,altura),null)
// 4. La música sube hacia la puerta, de día queda en prueba de sonido y lejos no se oye.
for(const c of clubes){
 const oir=(D,h,k=c)=>{const [x,z]=k.m.en((k.puerta[0]+k.puerta[1])/2,-D);return {...P.oirClubes({x,z},h/24,null,altura).find(q=>q.clave===c.clave)}}
 let antes=0;for(const D of [90,60,40,25,12,6,2]){const q=oir(D,23);assert.ok(D>85?q.nivel===0:q.nivel>antes,c.clave+' a '+D);antes=q.nivel}
 assert.ok(oir(4,12).nivel<oir(4,23).nivel*.5&&oir(4,12).nivel>0)
 const [x,z]=c.m.en((c.puerta[0]+c.puerta[1])/2,2),q=P.oirClubes({x,z},23/24,cotaClub(c,altura),altura).find(e=>e.clave===c.clave);assert.ok(q.dentro&&q.nivel>antes&&q.corte>5000)
 assert.equal(P.oirClubes({x,z},.9,cotaClub(c,altura),altura),P.oirClubes({x,z},.9,null,altura),'crea objetos en cada cuadro')
}
assert.deepEqual([2,12,22].map(h=>P.abierto(videoClub,h)),[1,0,1]);assert.deepEqual([2,12,18].map(h=>P.abierto(odem,h)),[1,0,1])
const M=await import('../dist/clubesMusica.js');assert.ok(M.largoTema('videoclub')>14&&M.largoTema('odem')<16.5);assert.ok(!/fetch\(|\.mp3|\.ogg/.test(await readFile(new URL('clubesMusica.js',dist),'utf8')))
// 5. La gente está sobre un piso, sin pisarse, y la fila deja libre la puerta y la calzada.
const gente=P.genteClubes(altura);assert.ok(gente.length>50&&gente.length<80)
for(const [i,q] of gente.entries()){
 if(q.cota===undefined)assert.ok(calzada(q.x,q.z)>1&&hypot(q.x-q.club.entrada[0],q.z-q.club.entrada[1])>1.2,'fila mal puesta')
 else if(q.cabina)assert.ok(q.club.niveles.some(n=>abs(cotaClub(q.club,altura)+n.y-q.cota)<.01));else assert.ok(abs((pisoClub(q.x,q.z,q.cota,altura,.05)??1e9)-q.cota)<.01,`${q.club.clave}: alguien dentro de un mueble en ${q.club.m.local(q.x,q.z).map(v=>v.toFixed(1))}`)
 for(const e of gente.slice(i+1))assert.ok(q.cota!==e.cota||hypot(q.x-e.x,q.z-e.z)>.55,'dos personas en el mismo sitio')
}
// 6. Destinos, nombres en el mapa y avisos en vector.
const juego=await readFile(new URL('juego.js',dist),'utf8'),mapa=await readFile(new URL('mapa.js',dist),'utf8'),dibujo=await readFile(new URL('clubesChapinero.js',dist),'utf8')
for(const [k,n] of [['videoclub','Video Club'],['odem','O.D.E.M.']]){assert.ok(juego.includes(`['${k}','${n}'`)&&mapa.includes(`'${n}'`));const [x,z]=RegExp(`\\['${k}','[^']+','[^']+',([-\\d.]+),([-\\d.]+)`).exec(juego).slice(1).map(Number);assert.ok(calzada(x,z)>.3,'el destino cae en la calzada')}
assert.ok(!/fillText|font|\.webp|\.png|\.jpg/.test(dibujo))
console.log('Video Club y O.D.E.M.: bien')
