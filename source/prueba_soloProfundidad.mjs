// node source/prueba_soloProfundidad.mjs: los mapas de sombra sueltan la imagen de color que three les reserva y nadie lee,
// también al estrenar destino, y la conservan si el controlador no acepta un destino sin color. Menos de 1 s.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../dist/three.module.min.js'
import {sombras} from '../dist/sombras.js'
import {cota,cotaCruda,soloProfundidad} from '../dist/soloProfundidad.js'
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
// El mapa del sol en computador: sin color, y todos leen la cota de la misma textura de profundidad. En celular nada cambia.
const sol=(ligero,hardware,acepta=true)=>{
 const e=equipo(acepta),sun=new T.DirectionalLight(),gl=e.renderer.getContext();let activo=null
 sun.shadow.mapSize.setScalar(3584)
 Object.assign(e.renderer,{shadowMap:{type:T.PCFSoftShadowMap},capabilities:{isWebGL2:true,maxTextureSize:4096},domElement:new EventTarget(),render(){},
  getRenderTarget:()=>activo,setRenderTarget(d){activo=d;if(d){if(!e.de(d).__webglFramebuffer)e.renderer.initRenderTarget(d);e.renderer.state.bindFramebuffer(1,e.de(d).__webglFramebuffer)}}})
 return {...e,sun,s:sombras(T,e.renderer,new T.PerspectiveCamera(),sun,ligero,hardware)}
}
{
 const {s,sun,vivas}=sol(true,true);s.dibujar()
 assert.equal(cotaCruda,false);assert.equal(cota('m'),'unpackRGBAToDepth(m)');assert.match(T.ShaderChunk.shadowmap_pars_fragment,/unpackRGBAToDepth\( texture2D\( depths, uv \) \)/)
 assert.notEqual(sun.shadow.map.texture,sun.shadow.map.depthTexture);assert.equal(sun.shadow.map.depthTexture.compareFunction,T.LessEqualCompare)
 assert.equal(vivas.size,1,'el celular lee el color del sol')
}
for(const acepta of [true,false]){
 const {s,sun,vivas,de}=sol(false,false,acepta)
 assert.equal(sun.shadow.map,null);s.preparar(false);s.dibujar()
 const {map}=sun.shadow,hondo=map.depthTexture
 assert.equal(map.texture,hondo);assert.equal(hondo.compareFunction,null);assert.equal(hondo.type,T.UnsignedIntType)
 assert.equal(hondo.minFilter,T.NearestFilter);assert.equal(hondo.magFilter,T.NearestFilter)
 assert.equal(cotaCruda,true);assert.equal(cota('m'),'m.r');assert.match(T.ShaderChunk.shadowmap_pars_fragment,/step\( compare, texture2D\( depths, uv \)\.r \)/)
 // Sólo queda, si el controlador lo exige, el color del mapa del sol y el de las siluetas.
 assert.equal(vivas.size,acepta?0:2,'el color del sol sigue reservado')
 // Al recuperar los gráficos three olvida el destino: se rehace con su color, se suelta otra vez y se sigue leyendo la profundidad.
 delete de(map).__webglFramebuffer;vivas.clear();s.preparar(false)
 assert.ok(de(map).__webglFramebuffer);assert.equal(map.texture,hondo);assert.equal(vivas.size,acepta?0:1)
}
// Sin el renderer de verdad (las demás pruebas) no hace nada.
soloProfundidad({},{texture:{}})
for(const f of ['sombras','sombraLejana'])assert.match(readFileSync(new URL(`../dist/${f}.js`,import.meta.url),'utf8'),/soloProfundidad\(renderer,/,f)
console.log('Mapas de sombra: sólo profundidad')
