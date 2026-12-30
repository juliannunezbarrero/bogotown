// Los choques le bajan la salud al jugador según la fuerza, el vehículo y quién golpeó.
import assert from 'node:assert/strict'
const nodo=()=>({style:{},classList:{add(){},remove(){},toggle(){}},appendChild(){},querySelector:nodo,textContent:''})
const guardado=new Map()
globalThis.localStorage={getItem:k=>guardado.get(k)??null,setItem:(k,v)=>guardado.set(k,v),removeItem:k=>guardado.delete(k)}
globalThis.document={createElement:nodo,head:nodo(),body:nodo(),documentElement:{lang:'es'},querySelector:()=>null}
globalThis.requestAnimationFrame=()=>0
globalThis.location??={search:'',href:'http://localhost/',pathname:'/'}
const {salud}=await import('../dist/salud.js')
const quita=(seat,f)=>{const s=salud({hud:nodo(),say(){},p:{seat}});f(s);return 100-s.vida}
const carro={},moto={ride:true}
for(const s of [carro,moto,null])assert.equal(quita(s,j=>j.choque(3.5)),0,'un toque no duele')
for(const s of [carro,moto,null]){
 const suave=quita(s,j=>j.choque(9)),duro=quita(s,j=>j.choque(20))
 assert.ok(suave>0&&duro>suave*2&&duro<=60,`crece con la fuerza ${suave} ${duro}`)
}
assert.ok(quita(moto,j=>j.choque(15))>2*quita(carro,j=>j.choque(15)),'en moto duele más')
const pie=quita(null,j=>j.atropello(13,'moto')),dentro=quita(carro,j=>j.atropello(13,'moto'))
assert.ok(pie>25&&pie<50&&dentro>3&&dentro<8);assert.ok(quita(null,j=>j.atropello(5,'bike'))<pie)
assert.ok(quita(moto,j=>j.atropello(13,'moto'))>dentro)
console.log('Salud del jugador: carro a 80 km/h quita',quita(carro,j=>j.choque(22.2)).toFixed(0)+', moto a 45 km/h',quita(moto,j=>j.choque(12.5)).toFixed(0)+', atropellado por una moto',pie)
