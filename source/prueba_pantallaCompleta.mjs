// node source/prueba_pantallaCompleta.mjs
// El botón de pantalla completa: dónde sale, cómo cambia y que no agregue un botón más a la barra.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {pantallaCompleta} from '../dist/pantallaCompleta.js'
const ANDROID='Mozilla/5.0 (Linux; Android 16; K) Chrome/159.0 Mobile Safari/537.36',MAC='Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Safari/605.1.15',IPHONE='Mozilla/5.0 (iPhone; CPU iPhone OS 26_2 like Mac OS X)'
const armar=(userAgent,maxTouchPoints=0,puede=true,falla=false)=>{
 const oye={},dibujo={},atributos={},pedidos=[]
 const doc={fullscreenEnabled:puede,fullscreenElement:null,addEventListener:(t,f)=>oye[t]=f,
  documentElement:{requestFullscreen(){pedidos.push('entrar');if(falla)return Promise.reject(new TypeError('no'));doc.fullscreenElement=this;oye.fullscreenchange()}},
  exitFullscreen(){pedidos.push('salir');doc.fullscreenElement=null;oye.fullscreenchange();return Promise.resolve()}}
 const boton={hidden:true,blur(){},querySelector:()=>({setAttribute:(k,v)=>dibujo[k]=v}),setAttribute:(k,v)=>atributos[k]=v}
 pantallaCompleta(boton,doc,{userAgent,maxTouchPoints})
 return {boton,doc,dibujo,atributos,pedidos}
}
for(const [sale,...caso] of [[true,ANDROID,5],[true,MAC,0],[false,MAC,5],[false,IPHONE,5],[false,ANDROID,5,false]])
 assert.equal(!armar(...caso).boton.hidden,sale,JSON.stringify(caso))
const {boton,dibujo,atributos,pedidos}=armar(ANDROID,5),abierto=dibujo.d
assert.equal(atributos['aria-label'],'Pantalla completa')
boton.onclick();assert.equal(atributos['aria-label'],'Salir de pantalla completa');assert.notEqual(dibujo.d,abierto)
boton.onclick();assert.equal(boton.title,'Pantalla completa');assert.equal(dibujo.d,abierto);assert.deepEqual(pedidos,['entrar','salir'])
// Si el navegador se niega no queda un error suelto ni cambia el dibujo.
{const r=armar(ANDROID,5,true,true),antes=r.dibujo.d;r.boton.onclick();await new Promise(f=>setTimeout(f,5));assert.equal(r.dibujo.d,antes)}
// Arriba siguen siendo tres: pantalla completa, sonido y pausa. La vista limpia va en la pausa.
const pagina=readFileSync(new URL('../dist/index.html',import.meta.url),'utf8'),barra=/<div id="tools">([\s\S]*?)<\/div>/.exec(pagina)[1]
assert.deepEqual([...barra.matchAll(/<button id="(\w+)"/g)].map(m=>m[1]),['completa','sound','menu'])
assert.match(/<div id="alPie">([\s\S]*?)<\/div>/.exec(pagina)[1],/<button id="photo"/)
// En celular la primera persona queda al lado: con esquinas las dos se confundían.
assert.doesNotMatch(/<button id="ojos"[\s\S]*?<\/button>/.exec(pagina)[0],/M2 8V4h5/)
console.log('pantalla completa: bien')
