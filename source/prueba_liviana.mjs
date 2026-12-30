// node source/prueba_liviana.mjs
// Un computador con 4 GB o menos dibuja como un celular, pero se maneja, se lee y suena como computador.
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {pocaMemoria,liviana,mobile,tactil} from '../dist/telefono.js'
const leer=f=>readFileSync(new URL('../dist/'+f,import.meta.url),'utf8')
for(const [memoria,busqueda,si] of [[2,'',true],[4,'',true],[.5,'',true],[8,'',false],[16,'',false],[undefined,'',false],[8,'?liviana=1',true],[4,'?liviana=0',false],[undefined,'?liviana=1',true]])
 assert.equal(pocaMemoria({deviceMemory:memoria},busqueda),si,memoria+busqueda)
assert.deepEqual([liviana,mobile,tactil],[false,false,false],'las pruebas corren como computador')
// Cada equipo con su navegador: qué se le dibuja, con qué se maneja y si lleva las mañas de memoria de un celular.
const W='Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/159',A='Mozilla/5.0 (Linux; Android 14; SM-A15) Chrome/159'
const equipo=(ua,memoria,dedo,busqueda='')=>JSON.parse(execFileSync(process.execPath,['--input-type=module','-e',`
 globalThis.HTMLElement=class{};globalThis.location={search:${JSON.stringify(busqueda)}};globalThis.document={}
 Object.defineProperty(globalThis,'navigator',{configurable:true,value:{userAgent:${JSON.stringify(ua)},deviceMemory:${memoria},maxTouchPoints:0}})
 globalThis.matchMedia=q=>({matches:q==='(pointer:coarse)'&&${dedo}})
 const t=await import(${JSON.stringify(new URL('../dist/telefono.js',import.meta.url).href)}),{R,FIJAS}=await import(${JSON.stringify(new URL('../dist/nivelGrafico.js',import.meta.url).href)})
 console.log(JSON.stringify({telefono:t.telefono,tactil:t.tactil,liviana:t.liviana,mobile:t.mobile,espejos:R.espejos,fino:R.fino,cargar:R.cargar,calidades:Object.keys(FIJAS).length}))`],{encoding:'utf8',cwd:fileURLToPath(new URL('..',import.meta.url))}))
const celular={espejos:3,fino:88,cargar:406,calidades:0}
assert.deepEqual(equipo(W,4,false),{telefono:false,tactil:false,liviana:true,mobile:true,...celular})
assert.deepEqual(equipo(W,8,false),{telefono:false,tactil:false,liviana:false,mobile:false,espejos:26,fino:400,cargar:1500,calidades:3})
assert.deepEqual(equipo(W,undefined,false),equipo(W,8,false),'Firefox no dice la memoria: sigue igual')
assert.deepEqual(equipo(W,4,false,'?liviana=0').mobile,false)
// Un celular de 4 GB queda como estaba: ya dibujaba así, y no es un computador con poca memoria.
assert.deepEqual(equipo(A,4,true),{telefono:true,tactil:true,liviana:false,mobile:true,...celular})
// Hay una sola definición, y los mandos no la usan.
for(const f of readdirSync(new URL('../dist',import.meta.url)).filter(f=>f.endsWith('.js')))
 if(!['telefono.js','leyendas.js','trabajos.js','uso.js'].includes(f))assert.ok(!/matchMedia[^\n]{0,8}\('\(pointer:coarse\)'\)/.test(leer(f)),f+' decide por su cuenta qué es un celular')
const juego=leer('juego.js')
for(const x of ["if(tactil)$('#pedals').append(botonPito)","else if(tactil&&!probar)say(","conAvioneta=!tactil&&","if(!tactil)try{ac=new","sonidos({mobile:tactil,","if((!tactil||matchMedia('(any-pointer:fine)')"])assert.ok(juego.includes(x),x)
assert.ok(leer('mapa.js').includes("tr(tactil?'Mapa':'Mapa · G')"))
console.log('Versión liviana: 4 GB o menos dibujan como celular, con teclado y ratón')
