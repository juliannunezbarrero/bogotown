// node source/prueba_al_dia.mjs · Falla si algo calculado a partir del mapa quedó viejo (ver source/al_dia.mjs).
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {spawnSync} from 'node:child_process'
const r=spawnSync(process.execPath,[fileURLToPath(new URL('al_dia.mjs',import.meta.url)),'--revisar'],{encoding:'utf8'})
assert.equal(r.status,0,'\n'+r.stdout+r.stderr)
console.log(r.stdout.trim())
