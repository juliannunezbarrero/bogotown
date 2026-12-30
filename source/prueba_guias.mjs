// node source/prueba_guias.mjs
// Las guías para jugar y lo que lee Google: cada una con su par en el otro idioma, enlaces vivos, y los datos iguales a los del juego.
import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
const dist=new URL('../dist/',import.meta.url),leer=f=>readFileSync(new URL(f,dist),'utf8')
const PARES=[['como-jugar','how-to-play'],['misiones','missions'],['jugar-con-amigos','play-with-friends']],mapa=leer('sitemap.xml')
const portadas=['index.html','en.html'].map(leer),titulos=new Set()
for(const par of PARES)par.forEach((yo,i)=>{
 const s=leer(yo+'.html'),lang=['es','en'][i]
 assert.ok(s.includes(`<html lang="${lang}">`),yo)
 assert.ok(s.includes(`<link rel="canonical" href="https://bogo.town/${yo}">`),yo)
 for(const [l,otra] of [['es',par[0]],['en',par[1]],['x-default',par[0]]])assert.ok(s.includes(`hreflang="${l}" href="https://bogo.town/${otra}"`),yo+' → '+l)
 assert.ok(mapa.includes(`<loc>https://bogo.town/${yo}</loc>`),yo+' va en sitemap.xml')
 assert.equal(s.match(/<h1>/g).length,1,yo)
 const titulo=/<title>([^<]+)/.exec(s)[1],resumen=/name="description" content="([^"]+)"/.exec(s)[1]
 assert.ok(titulo.length<=62&&!titulos.has(titulo),titulo);titulos.add(titulo);assert.ok(resumen.length<=170,yo+': '+resumen.length)
 for(const [,ruta] of s.matchAll(/(?:href|src)="(?!https?:)([^"#]+)"/g)){
  const f=ruta.replace(/\?.*/,'').replace(/^\.?\//,'')
  assert.ok(!f||existsSync(new URL(f,dist)),yo+' enlaza '+ruta)
 }
})
// La tabla de misiones sale de misiones.js: si cambia una paga o se agrega una, hay que cambiar las dos guías.
const juego=leer('misiones.js'),pagos=[...juego.matchAll(/titulo:'([^']+)',pago:(\d+)/g)].map(m=>[m[1],+m[2]])
assert.equal(pagos.length,10)
const {default:ingles}=await import('../dist/ingles.js'),es=leer('misiones.html'),en=leer('missions.html')
for(const [titulo,pago] of pagos)for(const [s,t,region] of [[es,titulo,'es-CO'],[en,ingles[titulo],'en-US']]){
 const fila=s.split('<tr>').find(f=>f.includes(`<b>${t}</b>`))
 assert.ok(fila,'falta la misión '+t);assert.ok(fila.includes('$'+pago.toLocaleString(region)+'<'),t+' paga '+pago)
}
// Google sólo toma un ícono por sitio, el de la portada, y no admite SVG: necesita un PNG de 48 o más.
const png=readFileSync(new URL('favicon-96.png',dist))
assert.equal(png.readUInt32BE(16),96);assert.equal(png.readUInt32BE(20),96)
for(const p of portadas)assert.match(p,/<link rel="icon" href="\/favicon-96\.png" sizes="96x96" type="image\/png">/)
assert.ok(portadas[0].includes('href="como-jugar.html"')&&!portadas[1].includes('href="como-jugar.html"'),'la portada en inglés enlaza la guía en inglés')
console.log('guías: bien')
