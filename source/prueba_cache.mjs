// node source/prueba_cache.mjs
// dist/_headers deja que el navegador use lo guardado sin preguntar. Sólo es seguro si la dirección cambia con el contenido:
// revisa que las carpetas de ahí se pidan siempre con sello, y que lo que no lo lleva siga preguntando.
import assert from 'node:assert/strict'
import {existsSync,readFileSync,readdirSync} from 'node:fs'
const dist=new URL('../dist/',import.meta.url),leer=n=>readFileSync(new URL(n,dist),'utf8')
// El formato de Cloudflare: la ruta sin sangría y debajo, con sangría, lo que se le pone.
const reglas=[]
for(const l of leer('_headers').split('\n')){
 if(/^\s*(#|$)/.test(l))continue
 if(/^\s/.test(l))reglas.at(-1).valores.push(l.trim())
 else reglas.push({ruta:l.trim(),valores:[]})
}
assert.ok(reglas.length&&reglas.length<=100,'Cloudflare lee hasta cien reglas')
const patron=r=>new RegExp('^'+r.replace(/[.+?^${}()|[\]\\]/g,'\\$&').replace('*','.*')+'$')
const guardado=ruta=>reglas.filter(r=>patron(r.ruta).test(ruta))
for(const {ruta,valores} of reglas){
 assert.equal((ruta.match(/\*/g)||[]).length,1,ruta+': un solo asterisco')
 assert.deepEqual(valores,['Cache-Control: public, max-age=600, stale-while-revalidate=2592000'],ruta)
 if(ruta!=='/*.js')assert.ok(existsSync(new URL('.'+ruta.replace('*',''),dist)),ruta+' no existe')
}
// Todo módulo pasa por el mapa, también los de Three: sin sello, una versión nueva se mezclaba con la guardada.
const mapa=JSON.parse(/<script type="importmap">(.*?)<\/script>/s.exec(leer('index.html'))[1]).imports
for(const f of [...readdirSync(dist).filter(f=>f.endsWith('.js')),'calle/indice.js'])assert.match(mapa['./'+f]??'',/\?m=[0-9a-f]{10}$/,f+' sin sello')
for(const m of leer('index.html').matchAll(/rel="modulepreload" href="([^"]+)"/g))assert.match(m[1],/\?m=/,m[1])
// Quién pide cada carpeta y con qué sello. relieve.js sólo lo pone a lo que ya cambió: lo demás nunca ha tenido otro contenido.
const fuentes={
 edificios:[['edificiosFoto',"'?v='+versionesFoto[id]"],['fachadasLejanas',".webp?v='+v"]],
 casas:[['casasPopulares',"'.webp?v='+celdasCasas.get(clave)"]],
 avioneta:[['modeloAvioneta',"'?v='+HUELLA"]],
 'ciudad/urbana':[['ciudad',"'.bin?arbolado='+version"],['ciudad','versionesUrbanas[t.id]??'],['mapa','?atlas='],['relieve',"sello?'?v='+sello"]],
 'ciudad/mdt':[['relieve',"sello?'?v='+sello"]],'ciudad/lejos':[['cerros',"suelo.webp?v='+sueloLejos.version"],['cerros',"'lejos/colores',selloColores"],['cerros',"binario('lejos/'+i+'_'+j,v)"]],
 'ciudad/arboles':[['cerros',"binario('arboles/'+bloque[0]+'_'+bloque[1],bloque[2])"]],'ciudad/orto':[['ortoAerea',"global.webp?v='"],['ortoAerea','.webp?v=${']],
 'ciudad/casas':[['casasPopulares',"'.json?v='"]],'ciudad/huellas':[['huellasFoto',"'.json?v='+sellos[b]"]],'ciudad/parqueo':[['lotesParqueo',"'.json?m='"]]
}
assert.deepEqual(reglas.map(r=>r.ruta).sort(),['/*.js',...Object.keys(fuentes).map(k=>'/'+k+'/*')].sort(),'cada carpeta guardada dice quién la pide')
for(const [carpeta,l] of Object.entries(fuentes))for(const [m,t] of l)assert.ok(leer(m+'.js').includes(t),carpeta+': '+m+'.js ya no pone el sello '+t)
// Lo que se pide sin sello, o puede cambiar dos veces con el mismo.
for(const r of ['/','/index.html','/en.html','/barrio.json','/ao.png','/ciudad/0_0.bin','/ciudad/norte/0_-10.bin','/ciudad/siluetas.bin','/ciudad/luz_v1/indice.json','/calle/gente/hombre20.bin'])assert.equal(guardado(r).length,0,r+' debe preguntar')
// Dos reglas para el mismo archivo se pegan con coma.
for(const r of ['/juego.js','/calle/indice.js','/edificios/lejos/0_0.bin','/ciudad/urbana/mdt/0_0.bin'])assert.equal(guardado(r).length,1,r)
console.log(reglas.length+' reglas de caché, todas con sello.')
