// node source/prueba_miMusica.mjs
// Los enlaces que acepta «Mi música» y que del enlace no pase nada más que los identificadores.
import assert from 'node:assert/strict'
import {leerEnlace} from '../dist/miMusica.js'
const src=t=>leerEnlace(t)?.src
const YT='https://www.youtube-nocookie.com/embed/'
for(const t of ['https://www.youtube.com/watch?v=dQw4w9WgXcQ','youtu.be/dQw4w9WgXcQ?si=abc','https://m.youtube.com/shorts/dQw4w9WgXcQ'])assert.equal(src(t),YT+'dQw4w9WgXcQ?autoplay=1',t)
assert.equal(src('https://music.youtube.com/watch?v=dQw4w9WgXcQ&list=PL1234567890'),YT+'dQw4w9WgXcQ?autoplay=1&list=PL1234567890')
assert.equal(src('https://www.youtube.com/playlist?list=PL1234567890'),YT+'videoseries?autoplay=1&list=PL1234567890')
assert.equal(src('https://open.spotify.com/intl-es/track/4cOdK2wGLETKBW3PvgPWqT?si=1'),'https://open.spotify.com/embed/track/4cOdK2wGLETKBW3PvgPWqT')
assert.equal(leerEnlace('https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M').alto,80)
for(const t of ['','hola','javascript:alert(1)','https://evil.example/watch?v=dQw4w9WgXcQ','https://youtube.com.evil.example/watch?v=dQw4w9WgXcQ',
 'https://www.youtube.com/watch?v="><script>','https://open.spotify.com/user/alguien'])assert.equal(leerEnlace(t),null,t)
console.log('Enlaces de YouTube y Spotify de «Mi música» verificados.')
