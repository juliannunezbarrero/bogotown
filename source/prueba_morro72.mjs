// Morro hasta la Carrera 80: superficie acotada y sin tocar árboles.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {bordillosEnSuperficie} from '../dist/desniveles.js'
import {dibujar,sustituye} from '../dist/morro72.js'
assert.ok(!sustituye(1,'-24_4'))
for(const id of ['-24_4','-23_4','-22_4']){
 const d=JSON.parse(gunzipSync(readFileSync(new URL('../dist/ciudad/urbana/'+id+'.bin',import.meta.url))))
 d[4]=bordillosEnSuperficie(d[4],id,d[8]).map(r=>r.map(([x,z])=>[x/10,z/10]))
 const arboles=JSON.stringify(d[3]),caras=[]
 Array.from(dibujar({face:(...a)=>caras.push(a)},{id},2,d))
 assert.ok(caras.length>=6&&caras.length<100,'superficie acotada en '+id)
 if(id==='-23_4')assert.ok(caras.some(([,p])=>p.some(([x])=>x> -5770)),'continúa después de la bocacalle')
 if(id==='-22_4')assert.ok(caras.some(([,p])=>p.some(([x])=>x> -5605)),'llega a la Carrera 80')
 assert.equal(JSON.stringify(d[3]),arboles,'conserva árboles')
 for(const [m,p,,uv] of caras){
  assert.equal(m,'grass');assert.equal(uv.length,8)
  assert.ok(p.every(([x,y,z])=>Number.isFinite(x)&&Number.isFinite(z)&&y>=.295&&y<=.85))
  assert.ok((p[1][0]-p[0][0])*(p[2][2]-p[0][2])-(p[1][2]-p[0][2])*(p[2][0]-p[0][0])<0,'pasto visible desde arriba')
 }
}
