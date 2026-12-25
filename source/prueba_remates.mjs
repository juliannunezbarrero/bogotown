// node source/prueba_remates.mjs
// El andén no cierra las calles que terminan en un camino peatonal ni pisa la calzada en los separadores angostos.
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {mkdtempSync,readFileSync,rmSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {anotarRemates,enfrentados,rematado,rematesPeatonales} from '../dist/corredores.js'

// Una calle de 3,6 m de semiancho que llega a (0,0) hacia el oriente.
const calle=[360,0,'Calle',[[-60,0],[0,0]],0],senda=[8,[[0,-40],[0,40]]]
const [r]=rematesPeatonales([calle],[senda],-128,-128)
assert.deepEqual([r.x,r.z,r.u,r.v,r.w,r.junto],[0,0,1,0,3.6,false])
assert.equal(rematesPeatonales([calle],[],-128,-128).length,0,'Una calle ciega conserva su andén')
assert.equal(rematesPeatonales([calle],[[7,senda[1]]],-128,-128).length,0,'La ciclorruta no abre el andén')
assert.equal(rematesPeatonales([calle,[360,0,'Otra',[[0,0],[0,60]],0]],[senda],-128,-128).length,0,'La calle sigue en otra')
assert.equal(rematesPeatonales([calle],[senda],0,-128).length,0,'En el límite de la celda la calle sigue')
assert.ok(rematesPeatonales([calle,[360,0,'Otra',[[9,-60],[9,60]],0]],[senda],-128,-128)[0].junto)
anotarRemates('0_0',[r])
assert.equal(rematado(5,0),1);assert.equal(rematado(-5,0),0);assert.equal(rematado(12,0),0);assert.equal(rematado(300,0),0)
anotarRemates('0_0',[]);assert.equal(rematado(5,0),0)
// Dos bordillos a 1 m con la acera entre los dos, y el mismo par mirando hacia afuera.
const islote=[[[0,0],[20,0]],[[20,1],[0,1]]]
assert.ok(Math.abs(enfrentados(islote)(0,0,1,0,20,2.8)(10)-1)<1e-9)
assert.equal(enfrentados(islote.map(r=>[...r].reverse()))(20,0,-1,0,20,2.8),null)

// La ciudad de verdad: Calle 9 con Séptima, Méderi, Carrera 66, Calle 91 y Carrera 9.
const celdas=['7_36','-1_27','-16_35','6_1','3_3','-4_-3'],auditor=fileURLToPath(new URL('auditar_andenes.mjs',import.meta.url))
const tmp=mkdtempSync(join(tmpdir(),'remates-'))
function auditar(ciudad,nivel=2){
 const p=spawnSync(process.execPath,[auditor,...celdas,'--nivel',nivel,...ciudad?['--ciudad',ciudad]:[]],{encoding:'utf8',maxBuffer:1e8})
 assert.equal(p.status,0,p.stderr)
 return JSON.parse(p.stdout.trim().split('\n').at(-1))
}
try{
 const bien=auditar()
 assert.deepEqual([bien.celdas,bien.remate,bien.invertido,bien.rotas],[celdas.length,0,0,0])
 assert.ok(bien.encima<60,'Losas sobre la calzada: '+bien.encima)
 // Sin cada arreglo el auditor tiene que quejarse.
 const fuente=readFileSync(new URL('../dist/ciudad.js',import.meta.url),'utf8')
 const danar=(a,b)=>{assert.equal(fuente.split(a).length,2,a);const f=join(tmp,'ciudad.js');writeFileSync(f,fuente.replace(a,b));return auditar(f)}
 assert.ok(danar('if(A||B)return rampa(','if(false)return rampa(').remate>0)
 assert.ok(danar('islote=min(hs,he,hm)<2.8','islote=false').encima>300)
 // De lejos y a media distancia tampoco tapa la calzada, y no pesa más que el andén corrido de antes.
 const antes=join(tmp,'antes.js');writeFileSync(antes,fuente.replace('if(A||B)return rampa(','if(false)return rampa(').replace('islote=min(hs,he,hm)<2.8','islote=false'))
 for(const nivel of [0,1]){
  const a=auditar(antes,nivel),b=auditar(null,nivel)
  assert.ok(a.encima>300&&a.remate>0&&b.encima<60&&!b.remate&&!b.rotas,'Nivel '+nivel)
  assert.ok(b.triangulos<=a.triangulos&&b.vertices<=a.vertices,'Nivel '+nivel+' pesa más: '+a.triangulos+' -> '+b.triangulos)
 }
 console.log('Remates y separadores angostos:',bien)
}finally{rmSync(tmp,{recursive:true,force:true})}
