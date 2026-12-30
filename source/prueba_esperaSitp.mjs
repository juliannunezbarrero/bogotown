// node source/prueba_esperaSitp.mjs. Gente en los paraderos: en el andén, mirando la calle, con tope y según la hora.
import assert from 'node:assert/strict'
import {mkdtemp,copyFile,writeFile,readFile,rm} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
const base=new URL('../dist/',import.meta.url),tmp=await mkdtemp(join(tmpdir(),'espera-')),X=3000
const stubs={
 'package.json':'{"type":"module"}',
 'render.js':`export const scene={children:[]},mobile=false
export let horaLocal=7
export const fijarHora=h=>{horaLocal=h}`,
 // Calzada |x-3000|<5: el andén oriental empieza en x=3005.
 'espacio.js':`export const calleCercana=x=>[Math.abs(x-${X})-5],bloqueo=(x,z)=>globalThis.__bloqueo?.(x,z)??0`,
 'personajes.js':'export const sueloDePie=()=>.315',
 'vendedores.js':`export const persona=(archivo,semilla,x,y,z,a)=>({archivo,semilla,a,g:{position:{x,y,z},userData:{}},cuerpo:{}})
export const porVestir=()=>false,vestir=()=>{},animar=()=>{},soltar=q=>{q.fuera=true}`}
try{
 await copyFile(new URL('esperaSitp.js',base),join(tmp,'esperaSitp.js'))
 for(const [n,s] of Object.entries(stubs))await writeFile(join(tmp,n),s)
 const cargar=n=>import(pathToFileURL(join(tmp,n)))
 const {esperaSitp,esperaDe,puestosDe}=await cargar('esperaSitp.js'),{scene,fijarHora}=await cargar('render.js')
 assert.ok(esperaDe(7)===1&&esperaDe(18)===1&&esperaDe(12)<.7&&esperaDe(3)===0&&esperaDe(23.5)===0)
 assert.equal(esperaDe(-1),esperaDe(12),'Sin hora fijada, como al mediodía')
 for(const caseta of [true,false])for(const [nx,nz] of [[1,0],[-1,0],[0,1],[.34,-.94]]){
  const l=puestosDe([10,20,nx,nz,.87,caseta])
  for(const o of l){
   const f=[Math.sin(o.a),Math.cos(o.a)],m=[Math.sin(o.mirar),Math.cos(o.mirar)]
   assert.ok(-(f[0]*nx+f[1]*nz)>.25,'De frente a la calzada')
   // Por la derecha, quien mira la calle ve venir el bus por su izquierda.
   assert.ok(m[0]*-nz+m[1]*nx>.99&&f[0]*-nz+f[1]*nx>0,'Miran por donde viene el bus')
   const s=(o.x-10)*nz-(o.z-20)*nx,d=(o.x-10)*nx+(o.z-20)*nz
   assert.ok(d>0&&d<1.2,'En el andén: '+d);assert.ok(Math.hypot(s,d)>.5,'Sin pisar el poste')
  }
  for(let i=0;i<l.length;i++)for(let j=0;j<i;j++)assert.ok(Math.hypot(l[i].x-l[j].x,l[i].z-l[j].z)>.55,'Sin encimarse')
  assert.equal(new Set(l.map(o=>o.quien)).size,l.length,'Nadie se repite en el mismo paradero')
 }
 const paraderos=[0,14,28].map(z=>[X+6,z,1,0,.87,z!==14]),grupo={visible:true,userData:{paraderos}}
 scene.children.push(grupo,{visible:true,userData:{paraderos:[[...paraderos[0]]]}})
 const v=esperaSitp({altura:()=>0}),p={x:X,z:10},paso=()=>{v.actualizar(1,p,0);return v.gente()}
 globalThis.__bloqueo=()=>2;assert.equal(paso().length,0,'Mientras carga, nadie')
 delete globalThis.__bloqueo;const pico=paso()
 assert.equal(pico.length,8,'Tope de gente');assert.equal(new Set(pico.map(q=>q.g.position.x+','+q.g.position.z)).size,8,'Un paradero repetido en dos niveles no duplica')
 assert.ok(pico.every(q=>q.g.position.x>X+5.3))
 assert.ok(v.alarmar(X,10)&&pico.every(q=>q.g.userData.alarma===3),'Se asustan con los tiros')
 scene.children.length=1;grupo.userData.paraderos=paraderos.slice(0,1);const lleno=paso().length
 fijarHora(12);const medio=paso().length;assert.ok(medio>0&&medio<lleno,'Al mediodía, menos: '+medio+' de '+lleno)
 fijarHora(3);assert.equal(paso().length,0,'De madrugada, nadie');assert.ok(pico.every(q=>q.fuera),'Y se liberan')
 fijarHora(7);paso();p.x+=500;assert.equal(paso().length,0,'Lejos se retiran')
 p.x=X;globalThis.__bloqueo=(x,z)=>z<0?1:0;for(const q of paraderos)delete q.puestos
 for(const g of scene.children)for(const q of g.userData.paraderos)delete q.puestos
 assert.ok(paso().every(q=>q.g.position.z>=0),'Donde hay un estorbo no se para nadie')
 // Alguien camina justo por la fila de un paradero sin caseta: se corren y no lo tocan.
 delete globalThis.__bloqueo;grupo.userData.paraderos=[[X+6,0,1,0,.87,false]];p.movilidad={peatones:[{len:40,x:X+6.95,z:-20,u:X+6.95,v:20}]}
 p.x+=500;paso();p.x=X;const corridos=paso();assert.ok(corridos.length>=3,'Siguen esperando')
 assert.ok(corridos.every(q=>Math.abs(q.g.position.x-X-6.95)>=.58&&q.g.position.x>X+5.3),'Fuera del paso de los que caminan')
 assert.match(await readFile(new URL('arborizacion.js',base),'utf8'),/userData\.paraderos\?\?=\[\]\)\.push\(\[x,z,nx,nz,fondo,cabe\]\)/)
 console.log('Paraderos: 8 de tope; en uno,',lleno,'en hora pico,',medio,'al mediodía y 0 de madrugada')
}finally{await rm(tmp,{recursive:true,force:true})}
