// Las texturas livianas del celular: están al día, traen lo que Three espera y, si algo falla, se sigue con las de siempre.
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {BLOQUES,huella} from './texturas_celular.mjs'
const leer=f=>readFileSync(new URL('../dist/'+f,import.meta.url)),claves=Object.keys(BLOQUES)
globalThis.HTMLElement=class{}
Object.defineProperty(globalThis,'navigator',{configurable:true,value:{userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X)',maxTouchPoints:5}})
const T=await import('../dist/three.module.min.js'),{comprimidas,leerKTX,abrirComprimida}=await import('../dist/texturasCelular.js')
const FORMATO={6:T.RGBA_ASTC_6x6_Format,8:T.RGBA_ASTC_8x8_Format,10:T.RGBA_ASTC_10x10_Format}
const medidas=b=>{
 const tipo=b.toString('latin1',12,16)
 if(tipo==='VP8 '){return [b.readUInt16LE(26)&0x3fff,b.readUInt16LE(28)&0x3fff,false]}
 if(tipo==='VP8L'){const n=b.readUInt32LE(21);return [(n&0x3fff)+1,(n>>14&0x3fff)+1,!!(n>>28&1)]}
 return [b.readUIntLE(24,3)+1,b.readUIntLE(27,3)+1,!!(b[20]&16)]
}
// Al cambiar una original hay que correr source/texturas_celular.mjs en un Mac con Xcode.
assert.deepEqual(JSON.parse(readFileSync(new URL('texturas_celular.json',import.meta.url))),Object.fromEntries(claves.map(k=>[k,huella(k)])),'falta correr source/texturas_celular.mjs')
assert.deepEqual(readdirSync(new URL('../dist/texturas/celular',import.meta.url)).sort(),claves.map(k=>k+'.bin').sort())
let bajar=0,memoria=0,antes=0
for(const k of claves){
 const gz=leer(`texturas/celular/${k}.bin`),b=gunzipSync(gz),{formato,width,height,mipmaps}=leerKTX(b.buffer.slice(b.byteOffset,b.byteOffset+b.length)),lado=BLOQUES[k],[w,h,transparente]=medidas(leer(k+'.webp'))
 assert.deepEqual([width,height,formato],[w,h,FORMATO[lado]],k);assert.ok(!transparente,k+' lleva transparencia: el conversor la bota')
 assert.equal(mipmaps.length,Math.log2(Math.max(w,h))+1,k+': todos los mipmaps')
 for(const m of mipmaps){assert.equal(m.data.length,Math.ceil(m.width/lado)*Math.ceil(m.height/lado)*16,k);memoria+=m.data.length}
 bajar+=gz.length;antes+=w*h*16/3
}
assert.ok(bajar<3.7e6,`la descarga subió a ${bajar}`);assert.ok(memoria<4.6e6&&antes>62e6,`${memoria} ${antes}`)
// Sólo en celular y sólo si la gráfica entiende el formato.
const con=si=>({extensions:{has:n=>si&&n==='WEBGL_compressed_texture_astc'}})
assert.deepEqual([...comprimidas(con(true))].sort(),claves.toSorted());assert.equal(comprimidas(con(false)).size,0)
assert.match(readFileSync(new URL('../dist/texturasCelular.js',import.meta.url),'utf8'),/new Set\(telefono&&/)
// Un tropiezo de la red se vuelve a pedir con otra dirección; ya en la gráfica no queda copia en JavaScript.
{
 const pedidas=[],bien=leer('texturas/celular/lebombo.bin'),t=await abrirComprimida(T,'lebombo',async u=>{pedidas.push(u);if(pedidas.length<2)throw Error('red');return new Response(bien)})
 assert.equal(new Set(pedidas).size,2);assert.ok(t.isCompressedTexture&&t.version===1&&t.mipmaps.length===11)
 t.onUpdate(t);assert.equal(t.mipmaps.length,0);assert.equal(t.image.width,1024)
}
// Si no hay forma, quien la pide se entera y usa la webp.
await assert.rejects(abrirComprimida(T,'lebombo',async()=>new Response('',{status:404})))
assert.throws(()=>leerKTX(new ArrayBuffer(80)),/dañada/)
const render=leer('render.js').toString();assert.match(render,/abrirComprimida\(T,k\)\.catch/);assert.match(render,/telefono&&!liviana\)t\.onUpdate=soltarImagen/)
// index.html adelanta una versión o la otra, nunca las dos.
for(const f of ['index.html','en.html']){
 const html=leer(f).toString();for(const k of claves)assert.ok(!html.includes(`href="./${k}.webp`),f+' pide '+k+' en todos los equipos')
 const lista=/for\(const k of \[([^\]]+)\]\)\{\n\s+const l=document\.createElement\('link'\)/.exec(html);assert.ok(lista,f)
 for(const k of lista[1].replaceAll("'",'').split(','))assert.ok(claves.includes(k),k)
}
console.log(`Texturas de celular: ${claves.length}, ${(antes/1e6).toFixed(0)} a ${(memoria/1e6).toFixed(1)} MB en la gráfica, ${(bajar/1e6).toFixed(2)} MB de descarga`)
