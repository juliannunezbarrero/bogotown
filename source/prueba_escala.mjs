import assert from 'node:assert/strict'
import {calidadInicial,resolucion,limiteAhorro} from '../dist/escala.js'
for(const [sw,m,c] of [[false,false,1.18],[false,true,1.14],[true,false,.65]]){
 const cambios=[]
 const a=resolucion(sw,m,()=>cambios.push(a.valor))
 const medir=(ms,n=1)=>{while(n-->0)a.medir(ms)}
 assert.equal(a.valor,c)
 // Una carga ocasional no puede reducir de forma permanente la nitidez.
 for(let i=0;i<20;i++){medir(16.67,44);medir(135)}
 medir(800);medir(20,8);medir(100);medir(40,8)
 assert.equal(cambios.length,0)
 medir(0)
 // 30 cuadros por segundo no bastan para ceder nitidez; menos de 25, sí.
 medir(33.34,200)
 assert.equal(cambios.length,0)
 medir(0);medir(41,40)
 assert.equal(a.valor,sw?c:c*.92)
 // Una pantalla de DPR 1 o limitada por píxeles debe responder al primer paso.
 assert.equal(a.dpr(.58),sw?.58:.58*.92)
 assert.equal(a.dpr(1),sw?c:.92)
 medir(50,120)
 assert.equal(cambios.length,sw?0:3)
 assert.equal(a.valor,sw?c:c*.76)
 medir(20,200)
 assert.equal(cambios.length,sw?0:3)
 medir(16.67,45*5*3)
 assert.equal(a.valor,c)
 medir(45,120)
 a.fijar(true)
 assert.equal(a.valor,c)
 medir(80,450)
 assert.equal(a.valor,c)
 a.fijar(false);medir(70,40)
 assert.equal(a.valor,sw?c:c*.92)
}
// Pantalla de 120 Hz: el periodo es 8,3 ms, pero se cede desde los mismos 25 cuadros por segundo.
{
 const cambios=[]
 const a=resolucion(false,false,()=>cambios.push(a.valor))
 const medir=(ms,n=1)=>{while(n-->0)a.medir(ms)}
 medir(16.67,400);medir(8,3);medir(16.67,400)
 assert.equal(a.periodo,16.67)
 medir(8.33,400)
 assert.ok(Math.abs(a.periodo-8.33)<.01)
 assert.equal(cambios.length,0)
 medir(10,800)
 assert.equal(cambios.length,0)
 // A 77 cuadros por segundo no se pierde nitidez, aunque la pantalla dé más.
 medir(13,400)
 assert.equal(cambios.length,0)
 medir(41,60)
 assert.ok(cambios.length>=1&&a.valor<1.18)
 medir(8.33,6000)
 assert.equal(a.valor,1.18)
}
console.log('Resolución dinámica, pausas aisladas, recuperación, bloqueo al máximo y pantalla de 120 Hz verificados.')
assert.equal(calidadInicial(null,null,true),true)
assert.equal(calidadInicial(null,null,false),false)
assert.equal(calidadInicial(null,'auto',true),false)
assert.equal(calidadInicial(null,'maxima',false),true)
assert.equal(calidadInicial('maxima','auto',false),true)
assert.equal(calidadInicial('auto','maxima',true),false)
// Resolución nativa fija con vista 3D adaptable: el lienzo no cambia y la
// vista 3D baja por pasos hasta 75 % y vuelve al 100 % cuando hay margen.
{
 const vistas=[],lienzo=[]
 const a=resolucion(false,false,()=>lienzo.push(1),r=>vistas.push(r))
 const medir=(ms,n=1)=>{while(n-->0)a.medir(ms)}
 a.fijar(true)
 assert.deepEqual(vistas,[1])
 medir(8.33,400)
 medir(14,2000)
 assert.equal(a.vista3d,.75)
 assert.deepEqual(vistas,[1,.9,.82,.75])
 assert.equal(a.dpr(1,2),2)
 medir(8.33,8000)
 assert.equal(a.vista3d,1)
 a.fijar(false)
 assert.equal(a.vista3d,1)
 assert.equal(lienzo.length,2)
 console.log('Vista 3D adaptable con lienzo nativo verificada.')
}

for(const hz of [60,75,90,120,144,165]){
 const toca=limiteAhorro()
 let total=0
 for(let i=0;i<hz*10;i++)if(toca(i*1000/hz))total++
 assert.equal(total,300,'30 FPS durante diez segundos a '+hz+' Hz')
 assert.ok(toca(40000))
 assert.ok(!toca(40005),'sin ráfaga después de una pausa')
 toca.reiniciar()
 assert.ok(toca(40006))
}
// El escalado del menú decide también la nitidez de las texturas, que se fija al cargar.
{
 const {ESCALADOS,escaladoValido,reduccionInicial}=await import('../dist/escala.js')
 const antes=Object.fromEntries(['location','localStorage','navigator'].map(k=>[k,Object.getOwnPropertyDescriptor(globalThis,k)]))
 const poner=(k,value)=>Object.defineProperty(globalThis,k,{configurable:true,writable:true,value})
 const datos={};poner('localStorage',{getItem:k=>datos[k]??null});poner('navigator',{platform:'MacIntel'})
 const con=(search,guardado={})=>{for(const k in datos)delete datos[k];Object.assign(datos,guardado);poner('location',{search});return reduccionInicial(4e6)}
 for(const [k,v] of Object.entries(ESCALADOS)){assert.equal(con('?escalado='+k),v);assert.equal(con('',{'bogota.escalado':k}),v)}
 assert.equal(con(''),.67);assert.equal(con('?reconstruir=0&escalado=fluido'),1);assert.equal(con('?escalado=nada'),.67)
 assert.equal(escaladoValido('toString'),'auto')
 for(const [k,d] of Object.entries(antes))d?Object.defineProperty(globalThis,k,d):delete globalThis[k]
}
