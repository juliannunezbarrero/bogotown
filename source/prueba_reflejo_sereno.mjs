// node source/prueba_reflejo_sereno.mjs
// Las fachadas de lejos y en marcha no pueden cambiar de método de reflejo: ahí no
// se asigna ningún espejo, y el sombreador no consulta espejos, rayos ni cubo.
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {planos} from '../dist/planos.js'
import {vidrioGLSL,conectar} from '../dist/optica.js'
import {sereno} from '../dist/luzDelDia.js'
const [desde,hasta,marcha]=sereno.value
assert.ok(desde>=4&&hasta>desde&&hasta<=530&&marcha===1,'El reflejo sereno viene encendido')
const vidrio=new T.MeshBasicMaterial();vidrio.userData.espejo=true
const escena=new T.Scene(),cam=new T.PerspectiveCamera(71,1.7,.085,17000)
const paño=new T.Mesh(new T.PlaneGeometry(40,24),vidrio);escena.add(paño)
const peso=(distancia,rapidez,cuadros=80)=>{
 const s=planos(T,cam);cam.position.set(0,0,distancia);escena.updateMatrixWorld(true);cam.updateMatrixWorld(true)
 s.agregar(paño,new T.Box3().setFromObject(paño))
 let p;for(let i=0;i<cuadros;i++)p=s.elegir(1000+i*25,rapidez)
 return p?.peso??0
}
assert.ok(peso(5,0)>.9,'A pie y de cerca el espejo sigue')
assert.equal(peso(hasta+5,0),0,'De lejos no hay espejo')
assert.ok(peso(5,13)>.9,'En carro, por la calle, el espejo sigue')
assert.ok(peso(5,31)>.9,'A toda velocidad también: sin él los vidrios quedan planos')
assert.ok(peso((desde+hasta)/2,0)>.9,'Mientras se funde, el espejo sigue asignado: lo baja el sombreador')
// Al alejarse caminando la ventana pierde su espejo una sola vez, aunque detrás
// haya fachadas más grandes que ocupan más pantalla.
{
 const s=planos(T,cam),mundo=new T.Scene(),grandes=[]
 const chica=new T.Mesh(new T.PlaneGeometry(4,3),vidrio);mundo.add(chica)
 for(let k=0;k<5;k++){const g=new T.Mesh(new T.PlaneGeometry(30,40),vidrio);g.position.set(k%2?17+k:-17-k,12,-3-k*2.5);mundo.add(g);grandes.push(g)}
 mundo.updateMatrixWorld(true);for(const m of [chica,...grandes])s.agregar(m,new T.Box3().setFromObject(m))
 let cambios=0,antes=null,reloj=1000
 for(let i=0;i<2600;i++){
  cam.position.set(.3,0,1.5+i*.06);cam.updateMatrixWorld(true);s.elegir(reloj+=16.7,1.5)
  const p=[s.elegir(reloj+=.1,1.5),s.segundo(),s.tercero()].some(q=>q&&Math.abs(q.normal.z-1)<1e-6&&Math.abs(q.constante)<1e-6&&q.peso>.5)
  if(i>30&&antes!==null&&p!==antes)cambios++;if(i>=30)antes=p
 }
 assert.equal(antes,false);assert.equal(cambios,1,'La ventana cambia de nitidez una sola vez')
}
// El camino sereno sale antes de tocar un espejo o un rayo.
const cuerpo=vidrioGLSL.slice(vidrioGLSL.indexOf('vec3 reflejoSereno('),vidrioGLSL.indexOf('// El espejo de la fachada'))
for(const captura of ['calleViva','ojoCubo','cristalPlano','cristalLateral','cristalApoyo','reflejoRT','mallaCalle'])assert.ok(!cuerpo.includes(captura),'El reflejo sereno no lee '+captura)
const principal=vidrioGLSL.slice(vidrioGLSL.indexOf('vec3 reflejarCalle('))
assert.ok(principal.includes('if(serenoRef.x>1.e5)return moderar(reflejoVivo(')&&principal.split('reflejoVivo(').length===3,'Una fachada sólo usa el vivo al pedirlo')
// Carros y postes conservan siempre el vivo.
const sonda={value:null,imagen:{value:null},plano:{value:null},vista:{value:null},peso:{value:0},suelo:{value:0}}
for(const propio of [false,true]){const s={uniforms:{},fragmentShader:'void main(){}'};conectar(s,sonda,propio);assert.equal(s.uniforms.vivoSiempre.value,+propio);assert.equal(s.uniforms.serenoRef,sereno)}
// Con las mismas líneas del sombreador: a qué altura llega el rayo frente a la ventana.
// Por debajo de 2 m se ve edificio o calle; por encima de 13, cielo.
{
 const lineas=cuerpo.match(/^ (?:float )?alto=.*$/gm).map(l=>l.replace('float ','let ')).join('\n')
 const altura=new Function('p','r','d','largo','plano','cotaCalle',`
  const {min}=Math,mix=(a,b,t)=>a+(b-a)*t,smoothstep=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)}
  ${lineas}
  return alto`)
 const rayo=(ventana,pendiente,d)=>altura({y:ventana},{y:pendiente},d,22,1,0)
 for(const d of [30,90,150,300])for(const y of [6,20,40])assert.ok(rayo(y,-.3,d)<=2,`Desde el aire, a ${d} m, una ventana a ${y} m de alto refleja cielo`)
 assert.ok(rayo(30,.5,40)>13,'Desde la calle, un piso alto refleja el cielo')
 assert.equal(rayo(1.2,.02,20),1.2+.02*22,'Desde la calle nada cambia')
 assert.ok(Math.abs(rayo(20,-.004,40)-rayo(20,.004,40))<1,'Sin salto al cruzar el horizonte')
}
console.log('Reflejo sereno: sin espejos de lejos ni en marcha')
