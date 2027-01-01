// node source/prueba_discotecas.mjs
// Discotecas sin navegador: que las puertas den a la acera, que el salón se recorra, que la gente baile sin salirse y la música cierre bien.
import assert from 'node:assert/strict'
import {copyFile,mkdtemp,readFile,readdir,writeFile} from 'node:fs/promises'
import {rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
import {interiorCasa} from '../dist/casaInterior.js'
import {SITIOS} from '../dist/discotecasSitios.js'
import {espectaculo} from '../dist/interiorDiscoteca.js'
import {RITMOS,duracion} from '../dist/musicaDiscoteca.js'

// Las calzadas de verdad: espacio.js con un render.js sin pantalla, como en prueba_bordillo.mjs, y los nueve cuadros alrededor de cada puerta.
const base=new URL('../dist/',import.meta.url),tmp=await mkdtemp(join(tmpdir(),'chico-rumba-'))
process.once('exit',()=>rmSync(tmp,{recursive:true,force:true}))
await Promise.all((await readdir(base)).filter(n=>n.endsWith('.js')&&n!=='render.js').map(n=>copyFile(new URL(n,base),join(tmp,n))))
await Promise.all([writeFile(join(tmp,'package.json'),'{"type":"module"}'),writeFile(join(tmp,'render.js'),`
 import * as T from './three.module.min.js'
 export {T}
 export const scene=new T.Scene(),camera=new T.PerspectiveCamera(),renderer={shadowMap:{}},mobile=true,mats={},PI=Math.PI,clamp=T.MathUtils.clamp,hour=0
 export class Batch{}
 export const V=(...p)=>new T.Vector3(...p),col=c=>new T.Color(c),tone=(c,v)=>col(c).multiplyScalar(v)
 export const rnd=Math.random,rand=(a,b)=>a+(b-a)*rnd(),pick=a=>a[0],addMat=()=>{},semillaArbolado=()=>{}`)])
const {calleCercana,registrar}=await import(pathToFileURL(join(tmp,'espacio.js')))
async function calles(x,z){
 const ci=Math.round(x/256),cj=Math.round((z+115)/256);let hallados=0
 for(let i=ci-1;i<=ci+1;i++)for(let j=cj-1;j<=cj+1;j++){
  let b;for(const c of ['','norte/','urbana/'])b??=await readFile(new URL(`ciudad/${c}${i}_${j}.bin`,base)).catch(()=>undefined)
  if(!b)continue
  const d=JSON.parse(gunzipSync(b));hallados++
  for(const v of d[0])for(const k of v[3]){k[0]/=10;k[1]/=10}
  registrar(i+'_'+j,[d[0],[],[],[]]) // sólo importan las vías
 }
 return hallados
}

const {T,mats,scene,limpiar}=await preparar()
try{
 assert.equal(new Set(SITIOS.map(s=>s.id)).size,SITIOS.length)
 for(const s of SITIOS){
  const [nx,nz]=s.normal
  assert.ok(await calles(s.x,s.z)>=6,s.id+': faltan cuadros de la ciudad')
  assert.ok(Math.abs(calleCercana(s.x,s.z)[0])<25,s.id+': sin calle al frente')
  assert.ok(Math.abs(Math.hypot(nx,nz)-1)<.002,s.id+': normal sin unidad')
  // La portada, el portero y la salida quedan en el andén: lejos del borde de la calzada.
  for(const [lado,afuera] of [[0,s.fondo],[-s.ancho/2,s.fondo],[s.ancho/2,s.fondo],[2.3,s.fondo+.75],[0,s.fondo+s.salida]]){
   const d=calleCercana(s.x+nx*afuera+nz*lado,s.z+nz*afuera-nx*lado)[0]
   assert.ok(d>.3,`${s.id}: a ${d.toFixed(2)} m de la calzada`)
  }
  assert.ok(RITMOS[s.genero]?.temas.length>1,s.genero)
 }
 // Un ciclo entero de compases, para que el bucle no corte el pulso.
 for(const [g,r] of Object.entries(RITMOS)){
  const negras=duracion(g)*r.pulso/60;assert.ok(Math.abs(negras-r.compases*4)<1e-9&&r.compases%8===0,g)
  for(const t of r.temas)assert.ok(t.bajo.length===4&&t.acordes.length===4&&t.voz.length===8,g)
 }

 const p={},piso={alojar(r){this.alojado=r},instalar(){this.alojar(null)}}
 const jugador={reiniciar(){},retratar(){}},camera=new T.PerspectiveCamera()
 const sistema=interiorCasa({T,mats,piso,p,jugador,scene,camera,renderer:{shadowMap:{},compile(){}},altura:()=>8})
 for(const s of SITIOS){
  const c=await sistema.cargar(s.id),{plano,g}=c
  const vertices=g.children.reduce((n,m)=>n+m.geometry.attributes.position.count,0),mallas=g.children.length
  assert.ok(vertices<60000&&mallas<=4,`${s.id}: ${vertices} vértices en ${mallas} mallas`)
  for(const m of g.children)for(const a of Object.values(m.geometry.attributes))assert.ok(a.array.every(Number.isFinite),s.id)
  sistema.entrar(c)
  const choca=(u,v)=>piso.alojado.choca(g.position.x+u,g.position.z+v,.3)
  assert.equal(choca(plano.entrada.u,plano.entrada.v),false)
  assert.ok(choca(-.1,8)&&choca(6.5,1)&&choca(11,9)&&choca(.5,8),s.id+': tarima, barra, sofá y muros')
  for(const q of plano.usos){
   Object.assign(p,{x:g.position.x+q.u,z:g.position.z+q.v,a:0})
   assert.equal(choca(q.u,q.v),false,s.id+' '+q.id);assert.equal(sistema.cercano().id,q.id,s.id)
  }
  // De la entrada a cada uso hay paso, a saltos de 25 cm.
  const visto=new Set(),cola=[[plano.entrada.u,plano.entrada.v]],clave=(u,v)=>Math.round(u*4)+','+Math.round(v*4);visto.add(clave(...cola[0]))
  for(const [u,v] of cola)for(const [a,b] of [[.25,0],[-.25,0],[0,.25],[0,-.25]])if(!visto.has(clave(u+a,v+b))&&!choca(u+a,v+b)){visto.add(clave(u+a,v+b));cola.push([u+a,v+b])}
  for(const q of plano.usos)assert.ok(cola.some(([u,v])=>Math.hypot(u-q.u,v-q.v)<q.r*.6),s.id+': no se llega a '+q.id)
  // Lo que se mueve, con personas de mentira: esqueleto de brazos y nada más. En celular caben menos.
  const persona=()=>{const scene=new T.Group(),huesos=['UpperArm_L','LowerArm_L','UpperArm_R','LowerArm_R'].map(n=>Object.assign(new T.Bone(),{name:n}));scene.add(...huesos,new T.Mesh(new T.BoxGeometry(),new T.MeshBasicMaterial()));return {scene,animations:[],clone:q=>q.clone()}}
  const pedidas=new Set(),personas={modeloPersona:async q=>{pedidas.add(q);return persona()},reposo:()=>()=>{}},antes=plano.solidos.length
  const show=await espectaculo({T,g,plano,personas,movil:true})
  assert.ok(show.cuantos===10&&pedidas.size===4,'en celular: '+show.cuantos+' personas de '+pedidas.size+' modelos')
  for(const [u0,v0,u1,v1] of plano.solidos.slice(antes))assert.ok(!plano.solidos.slice(0,antes).some(([a,b,c,d])=>u0<c&&u1>a&&v0<d&&v1>b),s.id+': alguien quedó metido en un mueble')
  assert.equal(choca(plano.entrada.u,plano.entrada.v),false)
  const m=new T.Matrix4(),v=new T.Vector3(),hijos=g.children.slice(mallas)
  for(const pulso of [0,.5,1,7.3,64.9])show.actualizar(.033,pulso,1)
  for(const lote of hijos.filter(o=>o.isInstancedMesh))for(let i=0;i<lote.count;i++){
   lote.getMatrixAt(i,m);v.setFromMatrixPosition(m)
   assert.ok(m.elements.every(Number.isFinite)&&v.x>-.01&&v.x<plano.ancho+.01&&v.y>-.01&&v.y<plano.alto+.01&&v.z>-.01&&v.z<plano.fondo+.01,s.id+': luz afuera del salón')
  }
  show.animar(5);show.actualizar(.033,70,1)
  sistema.salir(1,2,0);assert.equal(g.visible,false)
  console.log(`${s.nombre}: ${vertices} vértices fijos en ${mallas} mallas, ${hijos.length} piezas que se mueven`)
 }
}finally{await limpiar()}
