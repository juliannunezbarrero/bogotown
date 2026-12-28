// Sombras bajo el metro: la losa de TransMilenio, los puentes y las losas hundidas reciben la sombra de carros y
// gente con el código de la calle, y donde no llega el sol queda la sombra de contacto.
//   node source/prueba_sombraContacto.mjs [carpeta dist]   (otra carpeta: para comparar versiones)
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {pathToFileURL,fileURLToPath} from 'node:url'
import {resolve} from 'node:path'
const dist=pathToFileURL(resolve(process.argv[2]??fileURLToPath(new URL('../dist',import.meta.url)))+'/').href
const T=await import(dist+'three.module.min.js'),texto=n=>readFileSync(new URL(n,dist),'utf8')
const luz=l=>({vertexShader:T.ShaderLib[l].vertexShader,fragmentShader:T.ShaderLib[l].fragmentShader,uniforms:{}})

// 1. El código de la calle mete la sombra de los actores en cualquier material de luces. Los dos alcances (23 m en
// los niveles bajos, 119 m en computador) sólo cambian uniformes de sombras.js: el texto es el mismo.
const {sombras}=await import(dist+'sombras.js')
const nada=()=>{},render={shadowMap:{},capabilities:{isWebGL2:true,maxTextureSize:8192},domElement:{addEventListener:nada},getRenderTarget:nada,setRenderTarget:nada,render:nada}
const sol=new T.DirectionalLight();sol.castShadow=true
const movil=sombras(T,render,new T.PerspectiveCamera(),sol,false)
for(const l of ['phong','lambert']){
 const s=luz(l);movil.instalar(s,'road')
 assert.match(s.fragmentShader,/solCalle\*=solActor\(vW\)/,'La calle no recibe actores en '+l)
 assert.ok(s.uniforms.profundidadActor)
 const suelto=luz(l);movil.instalar(suelto,'pasoVial');assert.doesNotMatch(suelto.fragmentShader,/solActor/)
}
// 2. La losa de TransMilenio usa ese mismo programa, con la foto del asfalto y sin perder su tono.
const {carrilTM}=await import(dist+'carrilTM.js')
const via=new T.MeshPhongMaterial({vertexColors:true,map:new T.Texture()});via.onBeforeCompile=()=>'calle';via.customProgramCacheKey=()=>'clave-calle'
const escena=new T.Scene(),plano=()=>0
carrilTM(T,escena,plano,null,via).actualizar(1155,7800)
const mallas=escena.children[0].children;assert.ok(mallas.length>1,'Sin losas en la Caracas')
for(const m of mallas){
 assert.equal(m.material.customProgramCacheKey(),'clave-calle','La losa de TransMilenio no usa el programa de la calle')
 assert.equal(m.material.onBeforeCompile,via.onBeforeCompile);assert.ok(m.receiveShadow&&m.material.polygonOffset)
 const {uv,color,position}=m.geometry.attributes;assert.equal(uv.count,position.count)
 assert.ok(color.getX(0)*.113>.1&&color.getX(0)*.113<.16,'Tono de la losa '+color.getX(0)*.113)
}
// 3. Puentes, losas hundidas y pasarelas: por mats.sombraSuelo, no por la variante sin actores.
assert.equal(texto('pisos.js').match(/mats\.sombraSuelo\)/g)?.length,3)
// 4. Contacto de los carros: al sol, la mancha de siempre; a la sombra, el cielo que tapa la carrocería.
const {sombraContacto,planoContacto}=await import(dist+'contacto.js')
const m=sombraContacto(T,new T.Texture()),s=luz('shadow');m.onBeforeCompile(s)
assert.equal(s.fragmentShader.match(/texture2DCompare\(directionalShadowMap/g).length,4)
assert.match(s.fragmentShader,/gl_FragColor\.a=mix\(mancha,max\(mancha,cielo\),enSombra\(\)\)/);assert.match(s.vertexShader,/vMancha=uv/)
const formula=s.fragmentShader.match(/float cielo=(.*);/)[1].replaceAll('sqrt','Math.sqrt')
const paso=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)}
const cielo=new Function('d','smoothstep','return '+formula),c=d=>cielo(d,paso)
assert.ok(c(0)>.8&&c(.4)>.35&&c(.8)>.15&&c(1.4)===0,'Perfil del contacto '+[0,.4,.8,1.4].map(c))
// El plano ensanchado deja la mancha original del mismo tamaño, y la sombra se apaga antes de su borde.
const g=planoContacto(T);g.computeBoundingBox();const ancho=g.boundingBox.max.x-g.boundingBox.min.x,uv=g.attributes.uv
assert.ok(Math.abs(ancho/(Math.max(uv.getX(0),uv.getX(1))-Math.min(uv.getX(0),uv.getX(1)))-2.92)<1e-6);assert.ok(ancho/2-.93>=1.4)
for(const [archivo,patron] of [['vida.js',/mix\(1\.2,-\.98,vHuella\.w\)/],['protagonista.js',/new T\.ShadowMaterial/]])assert.match(texto(archivo),patron)
console.log('Sombras: losa TM con el programa de la calle en',mallas.length,'tramos; contacto a la sombra',[0,.4,.8].map(d=>c(d).toFixed(2)).join(' '))
