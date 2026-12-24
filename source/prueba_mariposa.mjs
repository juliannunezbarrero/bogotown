// node source/prueba_mariposa.mjs
// El macromural La Mariposa: dos alas separadas por la quebrada, borde limón, y una maqueta liviana para verlo de lejos.
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {colorMariposa} from '../dist/casasLadera.js'
import {bloques,paleta} from '../dist/mariposaDatos.js'
import {mariposaLejana} from '../dist/mariposaLejana.js'
const alcance={value:1250},franja={value:260},malla=mariposaLejana(T,(x,z)=>60+x*.12,{alcance,franja}),g=malla.geometry
assert.ok(bloques.length>900&&bloques.length<1800,'bloques '+bloques.length)
assert.ok(g.index.count/3<20000,'triángulos '+g.index.count/3)
// Comparte el alcance de las casas lejanas: sube justo donde ellas se hunden.
assert.equal(malla.material.uniforms.alcance,alcance);assert.equal(malla.material.uniforms.franja,franja)
const p=g.attributes.position,n=g.attributes.normal,I=g.index.array,a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3()
for(let k=0;k<I.length;k+=3){
 a.fromBufferAttribute(p,I[k]);b.fromBufferAttribute(p,I[k+1]).sub(a);c.fromBufferAttribute(p,I[k+2]).sub(a);b.cross(c)
 assert.ok(b.x*n.getX(I[k])+b.y*n.getY(I[k])+b.z*n.getZ(I[k])>0,'Cara al revés en el bloque '+Math.floor(k/30))
}
const alas=[0,0];for(const [x,z,h,l,k] of bloques){assert.ok(h>=3&&h<=24&&l>=8&&l<=17&&paleta[k]);alas[z<-7230-(x-700)*.02?0:1]++}
assert.ok(alas.every(v=>v>300),'faltan bloques en un ala: '+alas)
assert.equal(colorMariposa(-2000,-7000),null);assert.equal(colorMariposa(703,-7370),null,'la quebrada no se pinta')
assert.deepEqual(colorMariposa(700,-7550),colorMariposa(700,-7550),'el color de una casa no cambia')
console.log('La Mariposa',{bloques:bloques.length,triangulos:g.index.count/3,alas})
