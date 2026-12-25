import {ambulancias} from '../dist/ambulancias.js'
import {acabadoBus} from '../dist/loteTM.js'
import {autoReal,autoListo,ordenarAutos,apurados,placasReales,placasTaxi,patrullaReal,texturaTaxi,texturaServicio,texturaBus,datosAuto,dosTintas,teñir} from '../dist/autosReales.js'
// Aislar el tráfico y el Batch reales de las dependencias del DOM.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import * as T from '../dist/three.module.min.js'
import {altura,cargarRelieve} from '../dist/relieve.js'
import {plan} from '../dist/planificador.js'
import {R} from '../dist/nivelGrafico.js'
import {reflejar} from '../dist/metal.js'
const base=new URL('../dist/',import.meta.url),leer=n=>readFile(new URL(n,base),'utf8')
globalThis.fetch=async p=>new Response(await readFile(new URL(p,base)))
await cargarRelieve()
const ctx=new Proxy({createLinearGradient:gradient,createRadialGradient:gradient},{get:(o,k)=>o[k]||(()=>{})})
function gradient(){return {addColorStop(){}}}
globalThis.document={createElement:()=>({getContext:()=>ctx})}
const render=await leer('render.js'),fuente=(await leer('cars.js')).replace(/^import .*$/gm,'').replace(/^export /gm,'')
const codigo=render.slice(render.indexOf('export class Batch'),render.indexOf('export function lighting')).replace('export ','')+fuente
const {PI}=Math
export function prueba(mobile,camera=new T.OrthographicCamera(-1000,1000,1000,-1000,-2000,2000),extra={}){
 const scene=new T.Scene(),mats={solid:{},steel:{},env:null,...extra}
 let semillas=0
 const deps={ambulancias,telefono:false,plan,R,acabadoBus,autoReal,autoListo,ordenarAutos,apurados,placasReales,placasTaxi,patrullaReal,texturaTaxi,texturaServicio,texturaBus,pintarBus:()=>{},datosAuto,dosTintas,teñir,T,camera,scene,mats,mobile,PI,reflejar,altura,hour:extra.hour??0,pick:a=>a[semillas++%a.length],clamp:T.MathUtils.clamp,V:(...p)=>new T.Vector3(...p),col:c=>new T.Color(c)}
 const api=new Function(...Object.keys(deps),codigo+';return {createCars,sports,cars,traffic,mostrarAutos,moveTraffic,circuitoLigero,enlazarNivel,ubicarAuto,revestirAuto,perfilesCarro,basePatrulla,distintivosPatrulla,enlazarManiobra}')(...Object.values(deps))
 const ampliar=api.createCars()
 assert.equal(semillas,6)
 return {...api,scene,ampliar}
}
