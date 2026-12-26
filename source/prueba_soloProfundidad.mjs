// node source/prueba_soloProfundidad.mjs: los mapas de sombra sueltan la imagen de color que three les reserva y nadie lee,
// también al estrenar destino, y la conservan si el controlador no acepta un destino sin color. Menos de 1 s.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {soloProfundidad} from '../dist/soloProfundidad.js'
function equipo(acepta=true){
 const datos=new Map(),vivas=new Set(),puesta=new Map();let marco=null,iniciados=0
 const de=o=>datos.get(o)??datos.set(o,{}).get(o)
 const gl={FRAMEBUFFER:1,COLOR_ATTACHMENT0:2,TEXTURE_2D:3,FRAMEBUFFER_COMPLETE:4,
  framebufferTexture2D:(a,b,c,t)=>puesta.set(marco,t),checkFramebufferStatus:()=>acepta||puesta.get(marco)?4:0,deleteTexture:t=>vivas.delete(t)}
 return {vivas,puesta,de,get iniciados(){return iniciados},renderer:{properties:{get:de},state:{bindFramebuffer:(_,f)=>{marco=f}},getContext:()=>gl,
  initRenderTarget(d){iniciados++;const f={},t={};de(d).__webglFramebuffer=f;de(d.texture).__webglTexture=t;vivas.add(t);puesta.set(f,t)}}}
}
{
 const e=equipo(),d={texture:{}}
 for(let i=0;i<3;i++)soloProfundidad(e.renderer,d)
 assert.equal(e.iniciados,1);assert.equal(e.vivas.size,0,'el color sigue reservado')
 assert.equal(e.puesta.get(e.de(d).__webglFramebuffer),null)
 // Otro tamaño o gráficos recuperados: three olvida el destino y crea otro.
 delete e.de(d).__webglFramebuffer
 soloProfundidad(e.renderer,d)
 assert.equal(e.iniciados,2);assert.equal(e.vivas.size,0,'el destino nuevo guarda su color')
}
{
 const e=equipo(false),d={texture:{}}
 soloProfundidad(e.renderer,d)
 assert.ok(e.vivas.has(e.puesta.get(e.de(d).__webglFramebuffer)),'sin apoyo del controlador se conserva el color')
}
// Sin el renderer de verdad (las demás pruebas) no hace nada.
soloProfundidad({},{texture:{}})
for(const f of ['sombras','sombraLejana'])assert.match(readFileSync(new URL(`../dist/${f}.js`,import.meta.url),'utf8'),/soloProfundidad\(renderer,/,f)
console.log('Mapas de sombra: sólo profundidad')
