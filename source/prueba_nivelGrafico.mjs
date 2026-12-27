// node source/prueba_nivelGrafico.mjs
// La regla que baja espejos y resolución por debajo de 25 cuadros por segundo, y lo que entra al reflejo sin copiarse.
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {readFile} from 'node:fs/promises'
const guardado=new Map(),almacen={getItem:k=>guardado.get(k)??null,setItem:(k,v)=>guardado.set(k,String(v))}
globalThis.document={}
const {R,ritmo,topeEspejos}=await import('../dist/nivelGrafico.js')
delete globalThis.document
// En un computador entran las distancias escogidas a mano.
const {espejos,exacto,tamano,cargar,medio,fino,autos,sombraAutos}=R
assert.deepEqual({espejos,exacto,tamano,cargar,medio,fino,autos,sombraAutos},{espejos:26,exacto:350,tamano:37,cargar:1500,medio:1500,fino:400,autos:120,sombraAutos:119})
assert.equal(topeEspejos,26)
{
 const vistas=[],m=ritmo(p=>vistas.push(p.vista),almacen),correr=(ms,s)=>{for(let t=0;t<s*1000;t+=ms)m.cuadro(ms)}
 correr(16.7,30);correr(33.4,60)
 assert.equal(m.paso,0,'30 cuadros por segundo no son motivo para bajar')
 for(let i=0;i<40;i++){correr(16.7,2);m.cuadro(180)}
 assert.equal(m.paso,0,'un tirón suelto tampoco')
 correr(45,3.2);m.cuadro(0);correr(45,3.2);m.cuadro(900);correr(16.7,4)
 assert.equal(m.paso,0,'una carga o un viaje reinician la cuenta')
 m.cuadro(0);correr(45,6.5)
 assert.equal(m.paso,1);assert.equal(R.espejos,16);assert.equal(R.cargar,1500,'las distancias no se tocan')
 correr(45,60)
 assert.equal(m.paso,4);assert.equal(R.espejos,6);assert.equal(vistas.at(-1),.75)
 assert.equal(guardado.get('bogota.paso'),'4')
 // La próxima partida empieza donde quedó, y se recupera de a un paso si hay margen.
 const n=ritmo(null,almacen)
 assert.equal(n.paso,4)
 for(let t=0;t<16000;t+=16.7)n.cuadro(16.7)
 assert.equal(n.paso,3)
 // Lo que subió y no aguantó tarda el doble en volver a subir.
 n.cuadro(0);for(let t=0;t<6500;t+=45)n.cuadro(45)
 assert.equal(n.paso,4)
 for(let t=0;t<20000;t+=16.7)n.cuadro(16.7)
 assert.equal(n.paso,4)
 for(let t=0;t<12000;t+=16.7)n.cuadro(16.7)
 assert.equal(n.paso,3)
}
{
 // Baja, elegida en un computador: distancias cortas, pocos espejos y un solo paso.
 globalThis.document={};globalThis.location={search:'?calidad=baja'}
 const n=await import('../dist/nivelGrafico.js?baja')
 delete globalThis.document;delete globalThis.location
 assert.equal(n.baja,true)
 assert.deepEqual([n.R.cargar,n.R.medio,n.R.fino,n.R.espejos],[406,214,88,3])
 const m=n.ritmo(null,almacen);for(let t=0;t<60000;t+=45)m.cuadro(45)
 assert.equal(m.paso,0)
}
{
 const {gemelas}=await import('../dist/gemelas.js')
 const copia=new T.Scene(),escena=new T.Scene(),eje=new T.Vector3(0,1,0)
 const g=gemelas(T,copia,{},'void main(){}',eje,eje,()=>0,new Map())
 const malla=(nombre,mat=new T.MeshLambertMaterial({vertexColors:true}))=>{const o=new T.Mesh(new T.BoxGeometry(),mat);o.name=nombre;return o}
 // El nombre de los cerros cambió una vez y desaparecieron de los vidrios: ahora manda la función, no el nombre.
 const fuente=await readFile(new URL('../dist/topografia.js',import.meta.url),'utf8')
 assert.match(fuente,/userData\.enEspejo=/)
 const cerros=malla('Como se llamen');cerros.userData.enEspejo=()=>malla('')
 const puente=malla('Pasarela · Calle 100'),lejos=malla('Casas lejanas · tesela'),casa=malla('Otra cosa')
 for(const o of [cerros,puente,lejos,casa])escena.add(o)
 assert.deepEqual([cerros,puente,lejos,casa].map(o=>g.incluir(o)),[true,true,true,false])
 // Los viaductos llegan después que su grupo.
 const grupo=new T.Group();grupo.name='Viaductos viales';escena.add(grupo)
 assert.ok(g.incluir(grupo));assert.equal(copia.children.length,3)
 const viaducto=malla('Viaducto · 26');grupo.add(viaducto)
 assert.equal(copia.children.length,4)
 g.actualizar();assert.ok(copia.children.every(o=>o.visible))
 assert.equal(copia.children[1].geometry,puente.geometry,'comparte la geometría, no la copia')
 assert.notEqual(copia.children[1].material,puente.material)
 puente.visible=false;g.actualizar();assert.equal(copia.children[1].visible,false)
 grupo.remove(viaducto);assert.equal(copia.children.length,3)
 assert.ok(g.retirar(puente));assert.ok(!g.retirar(casa));assert.equal(copia.children.length,2)
}
console.log('Distancias del computador, regla de menos de 25 cuadros por segundo y ciudad lejana en los vidrios verificadas.')
