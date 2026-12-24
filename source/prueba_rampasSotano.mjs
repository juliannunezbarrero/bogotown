// node source/prueba_rampasSotano.mjs
// Rampas a sótano de El Refugio y de San Sebastián: bajan de verdad, hay piso en cada punto y se va y se vuelve a pie
// y en carro sin caer, flotar ni atravesar el portón.
import assert from 'node:assert/strict'
import {gunzipSync} from 'node:zlib'
import {readFileSync} from 'node:fs'
import * as T from '../dist/three.module.min.js'
import {excavado,offsetPaso,permitePaso,recorteDesniveles} from '../dist/desniveles.js'
import * as refugio from '../dist/elRefugio.js'
import {puertas} from '../dist/salitreCPorterias.js'
import {dibujar,murosInstitucionales} from '../dist/salitreC.js'
import {chocaPilar} from '../dist/apoyos.js'
import {punto,desnivel,SUELO} from '../dist/rampaSotano.js'
const {abs,atan2,min,max}=Math,llano=()=>0
const casos=[['-14_23',refugio.rampas??[]],['-13_23',puertas.flatMap(p=>p.rampa??[])]]
assert.equal(casos[0][1].length,2,'El Refugio no tiene sus dos rampas');assert.equal(casos[1][1].length,2,'San Sebastián no tiene sus dos rampas')
const cuerpo=['solid','steel','cement','road','grass','old','paint','paving','pavers','trunk','oak','ash']
let pendiente=0
for(const [id,rampas] of casos){
 // Triángulos dibujados y máscara real del suelo de esa celda.
 const d=JSON.parse(gunzipSync(readFileSync(new URL('../dist/ciudad/urbana/'+id+'.bin',import.meta.url))));for(const p of d[1])p[3]=p[3].map(q=>q.map(v=>v/10))
 const caras=[],b={face(m,p){caras.push([m,p])},box(){},rod(m,c,a,e){caras.push([m,[a,e,e]])}}
 for(const _ of dibujar(b,{id},2,d,llano,T));
 let mascara,limites
 const mats=Object.fromEntries(cuerpo.map(k=>[k,new T.MeshBasicMaterial()])),g=new T.Group(),[i,j]=id.split('_').map(Number)
 g.add(new T.Mesh(new T.BufferGeometry(),mats.paving));recorteDesniveles(T,mats)(g,i,j)()
 const recorte=g.children[0].material.userData.recortes?.[0];assert(recorte,'El suelo no se abre en '+id);mascara=recorte.textura.image;limites=recorte.mapa
 const abierto=(x,z)=>{const u=floor((x-limites.x)*4),v=floor((z-limites.y)*4);return u>=0&&v>=0&&u<mascara.width&&v<mascara.height&&mascara.data[v*mascara.width+u]>0},floor=Math.floor
 const rects=[];murosInstitucionales(id,(x,z,w,l,a=0)=>rects.push([x,z,w,l,a]))
 const choca=(x,z,r)=>rects.some(([X,Z,w,l,a])=>{const u=(x-X)*Math.cos(a)+(z-Z)*Math.sin(a),v=-(x-X)*Math.sin(a)+(z-Z)*Math.cos(a);return abs(u)<w/2+r&&abs(v)<l/2+r})
 // Cota de la cara más alta por debajo de `tope` en un punto, sin lo que la máscara recorta.
 const piso=(x,z,tope)=>{let y=-Infinity
  for(const [m,p] of caras){if(cuerpo.includes(m)&&abierto(x,z))continue
   for(let k=2;k<p.length;k++){const [A,B,C]=[p[0],p[k-1],p[k]],D=(B[2]-C[2])*(A[0]-C[0])+(C[0]-B[0])*(A[2]-C[2]);if(abs(D)<1e-9)continue
    const a=((B[2]-C[2])*(x-C[0])+(C[0]-B[0])*(z-C[2]))/D,c=((C[2]-A[2])*(x-C[0])+(A[0]-C[0])*(z-C[2]))/D,e=1-a-c
    if(a>=-1e-6&&c>=-1e-6&&e>=-1e-6){const h=a*A[1]+c*B[1]+e*C[1];if(h<tope)y=max(y,h)}}}
  return y}
 for(const r of rampas){
  const baja=atan2(r.eje[1],r.eje[0]),sube=baja+Math.PI
  assert(r.caida>=1.6&&r.caida<=2.2,'Caída fuera de lo que se ve en foto')
  // Baja siempre, sin escalones, y el dibujo coincide con lo que se pisa.
  let antes=0
  for(let d=r.arriba;d>=r.boca+.05;d-=.1){const h=desnivel(r,max(d,r.abajo));assert(h<=antes+1e-9,'La rampa sube');pendiente=max(pendiente,(antes-h)/.1);antes=h}
  assert(abs(antes+r.caida)<1e-6);assert(pendiente<.34,'Demasiado empinada')
  for(const s of [-1.9,0,1.9])for(let d=r.arriba-.4;d>r.boca+.1;d-=.6){const [x,z]=punto(r,d,s),h=desnivel(r,max(d,r.abajo)),y=piso(x,z,h+1)
   assert(abs(y-SUELO-h)<.06,`Piso a ${y.toFixed(2)} y pie a ${(h+SUELO).toFixed(2)} en ${id}, d ${d.toFixed(1)}`);assert(abierto(x,z),'El suelo tapa la rampa en d '+d.toFixed(1))}
  // Ida y vuelta a pie y en carro, con la continuidad de nivel del juego.
  for(const [radio,peaton,lados] of [[.31,true,[-1.7,0,1.7]],[.98,false,[-.9,0,.9]]])for(const s of lados){
   let nivel=0,d=r.arriba+1.2
   const paso=(D,a)=>{const [x,z]=punto(r,D,s);assert(permitePaso(x,z,a,nivel,peaton),`No se pasa en ${id}, d ${D.toFixed(1)}, nivel ${nivel.toFixed(2)}`);const h=offsetPaso(x,z,a,nivel,peaton);assert(abs(h-nivel)<.12,`Salto de nivel ${nivel.toFixed(2)} a ${h.toFixed(2)} en ${id}, d ${D.toFixed(1)}, lado ${s}`);if(abs(h)<.58)assert(!choca(x,z,radio),'Choca dentro de la rampa');const nariz=punto(r,D-(peaton?0:1.35),s);assert(!chocaPilar(...nariz,peaton?.31:.9,h),'Choca antes del portón');nivel=h}
   const fondo=r.boca+(peaton?.5:2.5)
   for(;d>fondo;d-=.1)paso(d,baja)
   assert(nivel<-r.caida+.12,'No llega abajo');for(;d<r.arriba+1.2;d+=.1)paso(d,sube);assert(abs(nivel)<.02,'No vuelve a la calle')
  }
  assert(chocaPilar(...punto(r,r.boca+.6),.9,-r.caida)&&chocaPilar(...punto(r,r.boca+.2),.31,-r.caida),'El portón no detiene');assert(!chocaPilar(...punto(r,r.boca),.31,0),'El portón estorba arriba')
  // Abajo no se atraviesan ni el portón ni los muros; arriba, los muretes detienen a quien llega de lado.
  for(const [s,D] of [[0,r.boca-.25],[r.medio+.1,r.abajo],[-r.medio-.1,r.abajo]]){const [x,z]=punto(r,D,s);assert(!permitePaso(x,z,baja,-r.caida,true),'Se atraviesa el muro o el portón')}
  for(const t of [-1,1]){const [x,z]=punto(r,(r.arriba+(r.muro??0))/2,t*(r.medio+.2));assert(choca(x,z,.1),'Murete sin choque')}
  // Sin rendijas: el muro cubre del piso al remate; y detrás del portón hay sótano, no una pared.
  const [X,Z]=punto(r,r.boca-3);assert(abs(piso(X,Z,-r.caida+.9)-(SUELO-r.caida))<.05,'Sin piso en el sótano')
  assert(excavado(...punto(r,r.abajo)),'La gente de la calle no sabría del hueco')
 }
}
console.log({rampas:4,pendienteMaxima:+pendiente.toFixed(3)})
