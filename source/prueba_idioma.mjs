// node source/prueba_idioma.mjs
// La interfaz en inglés sin navegador: qué idioma se elige y que no falte ninguna traducción.
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {elegirIdioma,idioma,tr,region,sinIdioma} from '../dist/idioma.js'
import ingles from '../dist/ingles.js'
import rebusque from '../dist/rebusqueTextos.js'
// «Vida bogotana» trae su inglés al entrar y lo suma al del juego.
Object.assign(ingles,rebusque)
const dist=new URL('../dist/',import.meta.url),leer=f=>readFileSync(new URL(f,dist),'utf8')

// Qué idioma sale. Manda el enlace, luego lo elegido, luego el navegador en su orden; si no, español.
for(const [esperado,datos] of [
 ['es',{}],['es',{navegador:[]}],['es',{navegador:[undefined]}],['es',{navegador:['es-CO','en-US']}],['en',{navegador:['en-US','es']}],
 ['en',{navegador:['fr-FR','en-GB','es']}],['es',{navegador:['fr-FR','de']}],['es',{navegador:['pt-BR','es-419','en']}],
 ['es',{guardado:'es',navegador:['en-US']}],['en',{guardado:'en',navegador:['es-CO']}],['en',{enlace:'en',guardado:'es',navegador:['es']}],
 ['es',{enlace:'xx',guardado:'',navegador:['zz']}],['en',{navegador:['EN_us']}]
])assert.equal(elegirIdioma(datos),esperado,JSON.stringify(datos))
// La portada en inglés, bogo.town/en: las invitaciones y el cambio de idioma salen sin él.
for(const [ruta,limpia] of [['/en','/'],['/en.html','/'],['/','/'],['/datos','/datos'],['/buen','/buen']])assert.equal(sinIdioma(ruta),limpia)
// En Node no hay navegador: español, sin tocar los textos que revisan las demás pruebas.
assert.equal(idioma,'es');assert.equal(region,'es-CO')
assert.equal(tr('Pausa'),'Pausa');assert.equal(tr('{a} de {b} y {c}',{a:1,b:'$&'}),'1 de $& y {c}')

const faltan=new Set(),usadas=new Set()
const exige=(texto,donde)=>{usadas.add(texto);if(!(texto in ingles))faltan.add(donde+': '+texto)}
// Todo literal que pase por tr() o habla().
const LITERAL=/\b(?:tr|habla)\(\s*(?:'((?:\\.|[^'\\\n])*)'|"((?:\\.|[^"\\\n])*)"|`((?:\\.|[^`\\$])*)`)/g
const RAMA=/\b(?:tr|habla)\([^()'"`]*\?\s*'((?:\\.|[^'\\\n])*)'\s*:\s*'((?:\\.|[^'\\\n])*)'/g
const limpio=s=>s.replace(/\\(u\{?[0-9a-fA-F]+\}?|.)/g,(m,c)=>c==='n'?'\n':c[0]==='u'&&c.length>1?String.fromCodePoint(parseInt(c.replace(/[u{}]/g,''),16)):c)
let llamadas=0
for(const f of [...readdirSync(dist).filter(f=>f.endsWith('.js')&&!f.endsWith('.min.js')&&f!=='idioma.js'&&f!=='ingles.js'),'index.html']){
 const s=leer(f);if(!s.includes('idioma.js'))continue
 for(const m of s.matchAll(LITERAL)){llamadas++;exige(limpio(m[1]??m[2]??m[3]),f)}
 for(const m of s.matchAll(RAMA)){llamadas++;exige(limpio(m[1]),f);exige(limpio(m[2]),f)}
}
assert.ok(llamadas>150,'sólo '+llamadas+' llamadas a tr()')

// Los textos fijos de la página. Lo que no está en la lista es nombre propio o va igual.
const IGUAL=/^(Bogotown( \W+ V[\d.]+)?|Bogotá \W+ Chicó|Carrera 16|Diagonal 92|Transversal 2|Parque El Virrey|TransMilenio|OpenStreetMap|English|Español|Esc|Gas|KM\/H)$/
const pagina=leer('index.html'),cuerpo=pagina.slice(pagina.indexOf('<body')).replace(/<script[\s\S]*?<\/script>/g,'')
const entidad=s=>s.replace(/&nbsp;/g,'\u00a0').replace(/&amp;/g,'&').trim()
for(const s of [...[...cuerpo.matchAll(/>([^<]+)</g)].map(m=>m[1]),...[...cuerpo.matchAll(/(?:aria-label|title|placeholder)="([^"]+)"/g)].map(m=>m[1])].map(entidad))
 if(/\p{L}{2}/u.test(s)&&!IGUAL.test(s))exige(s,'index.html')
assert.equal([...cuerpo.matchAll(/data-idioma="(es|en)"/g)].length,4,'el selector va en la pausa y en la carga')

// Los encargos se escriben como datos y se traducen al mostrarlos.
for(const m of leer('misiones.js').matchAll(/\b(?:titulo|frase|texto):'((?:\\.|[^'\\\n])*)'/g))exige(limpio(m[1]),'misiones.js')

// Cada traducción conserva sus huecos y sus etiquetas.
const marcas=s=>[...s.matchAll(/\{\w+\}|<\/?\w+/g)].map(m=>m[0]).sort().join()
for(const [es,en] of Object.entries(ingles)){
 assert.ok(typeof en==='string'&&en.trim(),'traducción vacía: '+es)
 assert.equal(marcas(en),marcas(es),'huecos distintos: '+es+' → '+en)
 assert.doesNotMatch(en,/[¿¡]/,'signos del español: '+en)
}
assert.deepEqual([...faltan],[],'faltan traducciones')
console.log(Object.keys(ingles).length+' textos en inglés, '+llamadas+' llamadas revisadas, sin huecos')
