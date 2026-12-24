// Todo tablero vial se debe poder subir en carro por sus dos bocas. Junta el
// nivel que resuelve viaductos.js con los muros y pilas de apoyos.js: por
// separado cada uno pasa y juntos el muro del terraplén tapaba la rampa.
//
//   node source/prueba_bocas_puente.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'

const dist=new URL('../dist/',import.meta.url)
globalThis.fetch=async p=>new Response(await readFile(new URL(String(p).split('?')[0],dist)))
const {tableros,offsetPuente,permitePuente}=await import('../dist/viaductos.js')
const {cargarRelieve,cargarPagina}=await import('../dist/relieve.js')
const {chocaPilar}=await import('../dist/apoyos.js')
await cargarRelieve()

// Carrocería de una camioneta, con los cinco círculos de choques.js.
const radio=.94,punta=2.27-radio,cuerpo=[0,1,-1,.5,-.5].map(q=>q*punta),fallas=[]
let bocas=0
for(const [i,t] of tableros.entries()){
 const [grupo,nombre,,w,,bus,,eje]=t
 if(bus||w<2)continue
 for(const p of eje)await cargarPagina(p[0],p[1])
 for(const sentido of [1,-1]){
  const e=sentido>0?eje:[...eje].reverse()
  if(e[0][2]>.05)continue
  const cima=Math.max(...e.map(p=>p[2]))
  if(cima<1.5)continue
  bocas++
  const [a,b]=e,L=Math.hypot(b[0]-a[0],b[1]-a[1])||1
  const pre=[a[0]-(b[0]-a[0])/L*15,a[1]-(b[1]-a[1])/L*15]
  await cargarPagina(...pre)
  const ruta=[pre,...e]
  for(const lado of [-.6,0,.6]){
   let n=0,falla=null
   recorrido:for(let k=1;k<ruta.length;k++){
    const [x,z]=ruta[k-1],[X,Z]=ruta[k],l=Math.hypot(X-x,Z-z)
    if(l<.01)continue
    // El ancho cambia a lo largo en las orejas y en el aeropuerto.
    const lat=lado*((ruta[k][3]??w)-radio-.36)
    const rumbo=Math.atan2(X-x,z-Z)
    for(let d=0;d<l;d+=.2){
     const u=x+(X-x)*d/l-lat*(Z-z)/l,v=z+(Z-z)*d/l+lat*(X-x)/l
     if(!permitePuente(u,v,rumbo,n)){falla=['borde',u,v,n];break recorrido}
     if(cuerpo.some(q=>chocaPilar(u+Math.sin(rumbo)*q,v-Math.cos(rumbo)*q,radio,n))){falla=['muro',u,v,n];break recorrido}
     n=offsetPuente(u,v,rumbo,n)
     // Basta con subir: el resto del tablero lo miran otras pruebas.
     if(n>1.4)break recorrido
    }
   }
   if(!falla&&n<=1.4)falla=['no sube',...ruta.at(-1).slice(0,2),n]
   if(falla)fallas.push([i,grupo,nombre,sentido>0?'inicio':'final',lado,falla[0],...falla.slice(1).map(q=>+q.toFixed(2))].join(' · '))
  }
 }
}
assert.equal(fallas.length,0,fallas.length+' subidas bloqueadas de '+bocas*3+'\n'+fallas.join('\n'))
// Un ramal que sale de la mitad de un tablero arranca a su misma cota.
for(const [,nombre,,,,bus,,eje] of tableros)for(const [x,z,h] of [eje[0],eje.at(-1)]){
 if(bus||h<.05)continue
 for(const t of tableros)for(const p of t[7].slice(1,-1))if(!t[5]&&t[0]!=='Orejas'&&Math.hypot(p[0]-x,p[1]-z)<.05)
  assert.ok(Math.abs(p[2]-h)<.05,`${t[0]} · ${nombre}: escalón de ${(h-p[2]).toFixed(2)} m en ${x},${z}`)
}
console.log('Bocas de puente:',bocas,'se suben por los tres carriles')
