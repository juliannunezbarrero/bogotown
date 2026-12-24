// node source/prueba_monserrate.mjs [--medir]
// Cumbre de Monserrate: relieve, iglesia apoyada, silueta visible desde la ciudad, relevo de lejos a cerca y recorrido a pie.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import * as T from '../dist/three.module.min.js'
const dist=new URL('../dist/',import.meta.url),fetchDeNode=globalThis.fetch
globalThis.fetch=async u=>new Response(await readFile(fileURLToPath(new URL(String(u).split('?')[0],dist))))
const {altura,lejana,cargarRelieve,cargarPagina}=await import('../dist/relieve.js')
const {enMapa}=await import('../dist/cobertura.js'),{llegadaSendero,miradorAtrio,teleferico,funicular}=await import('../dist/monserrateComun.js')
await cargarRelieve()
for(const u of [3,4,5])for(const v of [8,9,10])await cargarPagina(u*768,v*768-115).catch(()=>{})

// 1. La cumbre tiene suelo propio, con la cota de IDECA (en metros sobre 2.550).
for(const [n,x,z,h] of [['basílica',3350,7221,617],['corredor',3407.9,7033.6,637.4],['ermita',3168,6842,560.1],['funicular',3480.5,7360.1,578.8],['teleférico',3378.6,7281.2,600.4],['registradoras',2793,7330,208.1]]){
 assert.ok(enMapa(x,z),n+' sin celda');assert.ok(Math.abs(altura(x,z)-h)<1.6,`${n}: ${altura(x,z).toFixed(1)} en vez de ${h}`)
}
// Donde una página nueva termina sin vecina, la cota llega a la malla lejana sin escalón.
let salto=0
for(const [x0,z0,x1,z1] of [[2700,6413.5,4223,6413.5],[3457,7948.5,4223,7948.5],[4223.5,6414,4223.5,7948]])for(let i=0;i<=400;i++){const x=x0+(x1-x0)*i/400,z=z0+(z1-z0)*i/400;salto=Math.max(salto,Math.abs(altura(x,z)-lejana(x,z)))}
// Tampoco en el borde de las celdas nuevas, donde se acaba el suelo de cerca y sigue la malla lejana.
for(const [i,j] of [[11,26],[12,26],[13,26],[14,26],[14,27],[14,28],[15,29],[15,30],[14,30]])for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])if(!enMapa((i+a)*256,(j+b)*256-115))for(let t=-124;t<=124;t+=8){const x=i*256+a*127.5+b*t,z=j*256-115+b*127.5+a*t;salto=Math.max(salto,Math.abs(altura(x,z)-lejana(x,z)))}
assert.ok(salto<5,'escalón en el borde de las páginas: '+salto.toFixed(1)+' m')

// 2. La silueta: apoyada en la malla lejana y visible desde los sitios de la lista.
const {torresLejanas}=await import('../dist/torresLejanas.js'),{santuarios,ID_MONSERRATE}=await import('../dist/santuariosLejanos.js')
const {basilica,contorno,aMundo,PISO}=await import('../dist/santuarioMonserrate.js')
const {contraste,crece}=await import('./contrasteSantuario.mjs')
const {malla,registro,activa}=torresLejanas(T,lejana,()=>({color:new T.Color(.5,.5,.5),azotea:0x888888}))
const {position:P,dato:D}=malla.geometry.attributes,control=registro.get(ID_MONSERRATE)
let cima=-1e9,puntos=0
for(let i=0;i<P.count;i++)if(D.getW(i)===control&&D.getZ(i)===4&&D.getX(i)>=0){puntos++;assert.ok(Number.isFinite(P.getX(i)+P.getY(i)+P.getZ(i)));cima=Math.max(cima,P.getY(i))}
assert.ok(puntos>500&&Math.abs(cima-PISO-30)<.5,'silueta de la basílica')
// Por todo el contorno el zócalo baja más que el terreno, de lejos y de cerca, y el piso no queda enterrado.
for(const suelo of [lejana,altura]){
 let pie=new Map();for(const _ of basilica((p,c,tipo)=>{if(tipo==='piedra')for(const [x,y,z] of p){const k=x.toFixed(1)+','+z.toFixed(1);pie.set(k,Math.min(pie.get(k)??1e9,y))}},0,suelo));
 for(const [u,v] of contorno()){const [x,z]=aMundo(u,v),y=pie.get(x.toFixed(1)+','+z.toFixed(1));assert.ok(y<suelo(x,z)-.5,`la iglesia flota en ${u},${v}`);assert.ok(suelo(x,z)<PISO+3,`la iglesia se entierra en ${u},${v}: ${suelo(x,z).toFixed(1)}`)}
}
// Las casas tampoco quedan enterradas ni en el aire: el piso va a menos de medio metro del terreno más alto de su borde.
const {casas}=await import('../dist/monserrateCasas.js')
for(const c of casas){let alto=-1e9;for(let i=0;i<4;i++)for(let t=0;t<1;t+=.1){const a=c.q[i],b=c.q[(i+1)%4];alto=Math.max(alto,altura(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t))}assert.ok(Math.abs(alto-c.y)<.65,`${c.n}: piso ${c.y}, terreno ${alto.toFixed(1)}`)}
// Desde la Plaza Fundacional de Suba (-6330,-4726) lo tapa el cerro de Suba, también en la realidad: se mide en la Colina y el Rincón.
const SITIOS={'Séptima con 26':[1512,6882],'Plaza de Bolívar':[1758,8908],'la 26, llegando del aeropuerto':[-6100,4100],'El Virrey':[100,560],'Suba, Colina Campestre':[-4244,-5026],'Suba, el Rincón':[-7600,-1500],Kennedy:[-7027.4,10951.8],'Portal del Tunal':[-3012,14938.9],'20 de Julio':[1094,12746],'la avioneta, a 300 m sobre el Simón Bolívar':[-2645,3963,300]}
const medidas=[]
for(const [n,[x,z,alto=1.65]] of Object.entries(SITIOS)){
 const ojo=lejana(x,z)+alto;let mejor=0
 // Fracción de la altura del templo y la torre que asoma sobre el relieve.
 for(let k=0;k<=20;k++){
  const [X,Z]=aMundo(3,20),Y=PISO+k*1.5,d=Math.hypot(X-x,Z-z);let libre=true
  for(let s=40;s<d-30&&libre;s+=24){const t=s/d;libre=lejana(x+(X-x)*t,z+(Z-z)*t)<ojo+(Y-ojo)*t}
  mejor+=libre
 }
 const d=Math.hypot(3350-x,7200-z),px=720/2/Math.tan(35.5*Math.PI/180)*crece(d)/d
 assert.ok(mejor/21>.6,`${n}: sólo asoma ${mejor}/21`);assert.ok(px*62>=9&&px*30>=4,n+': se pierde de vista')
 // De día el blanco se separa de lo que lo rodea, haya nube o cielo despejado detrás.
 const c=contraste(malla,control,santuarios[0],lejana,[x,z,alto]);medidas.push([n,Math.round(d),+(mejor/21).toFixed(2),+(px*62).toFixed(1),+(px*30).toFixed(1),c.nube,c.despejado])
 for(const k of ['nube','despejado'])assert.ok(c[k].blancos>=12&&c[k].contraste>=(d>12000?1.25:1.7)&&c[k].oscuro>=.55,`${n}, ${k}: ${c[k].blancos} píxeles blancos, contraste ${c[k].contraste}, ${c[k].oscuro} del borde oscuro`)
}
if(process.argv.includes('--medir'))console.table(medidas.map(([sitio,distancia,asoma,ancho,alto,n,d])=>({sitio,distancia,asoma,ancho,alto,blancos:n.blancos,nube:n.contraste,despejado:d.contraste,oscuro:n.oscuro})))
assert.ok(malla.material.vertexShader.includes('min(6.2,1.+.0004*max(0.,distancia-800.))'),'crecimiento con la distancia')
assert.ok(/noche\*max\(u,0\.\)\*vec3/.test(malla.material.fragmentShader)&&malla.material.uniforms.noche,'reflectores de noche')

// 3. Relevo: la celda anuncia el id de la silueta en todos los niveles, y sin ella vuelve.
globalThis.fetch=fetchDeNode
const {preparar}=await import('./prueba_carga.mjs'),{cargar,construirSector,limpiar}=await preparar(false)
try{
 const tri=[]
 for(const n of [0,2]){const g=await construirSector('13_29',n);tri.push(g.children.reduce((s,o)=>s+(o.geometry.index?.count??0)/3*(o.isInstancedMesh?o.count:1),0));assert.ok(g.children.some(o=>o.material===o.material&&o.geometry.boundingBox.max.y>PISO+29),'la torre falta en el nivel '+n)}
 const M=await cargar('monserrate'),d={ids:[]},b={face(){}};for(const _ of M.dibujar(b,{id:'13_29'},0,d,null,T,{calMonserrate:{}}));
 assert.deepEqual(d.ids,[ID_MONSERRATE]);assert.equal(activa.array[control],1)

 // 4. A pie: del fin del sendero al atrio, la galería, el corredor de comidas, los restaurantes y las dos puertas.
 const {altura:suelo}=await cargar('relieve'),{pisosCerro}=await cargar('pisosCerro');M.cumbre();const capa=pisosCerro.find(c=>c.x0===3265)
 let paso=0,donde
 function andar(nombre,ruta,y){
  let [x,z]=ruta[0]
  for(const [X,Z] of ruta.slice(1)){
   const l=Math.hypot(X-x,Z-z),n=Math.ceil(l/.2)
   for(let i=1;i<=n;i++){
    const a=x+(X-x)*i/n,c=z+(Z-z)*i/n,h=capa.piso(a,c,y);assert.ok(h!==null,`${nombre}: sin piso en ${a.toFixed(1)},${c.toFixed(1)} a ${y.toFixed(2)}`)
    assert.ok(h>suelo(a,c)+.12,`${nombre}: el pasto tapa el piso en ${a.toFixed(1)},${c.toFixed(1)}: ${(h-suelo(a,c)).toFixed(2)}`)
    assert.ok(!capa.choca(a,c,.3,h),`${nombre}: tropieza en ${a.toFixed(1)},${c.toFixed(1)}`)
    if(Math.abs(h-y)>paso){paso=Math.abs(h-y);donde=`${nombre} ${a.toFixed(1)},${c.toFixed(1)}`}y=h
   }
   x=X;z=Z
  }
  return y
 }
 const D=await cargar('monserrateDatos'),via=id=>D.caminos.find(c=>c.id===id).p,W=(...p)=>p.map(q=>aMundo(...q))
 assert.ok(Math.hypot(via(30307496)[0][0]-llegadaSendero[0],via(30307496)[0][1]-llegadaSendero[1])<.2&&via(30307496).some(p=>Math.hypot(p[0]-miradorAtrio[0],p[1]-miradorAtrio[1])<.2))
 let y=andar('costado occidental',via(30307496),suelo(...llegadaSendero)+.25)
 y=andar('gradas',[via(30307496).at(-1),...W([12.5,-20],[14.5,-6],[14.5,2.6],[2.2,2.6],[2.2,20],[2.2,2.6],[24,2.6],[24,8.2],[28.4,8.2],[28.4,30],[33,34],[36.5,41],[43,40.8])],y)
 y=andar('corredor',[aMundo(43,40.8),aMundo(47.4,53),aMundo(55.6,71.5),...via(360394834)],y)
 const Y=suelo(...funicular.puerta)+.25
 y=andar('del funicular al atrio',[[3478.2,7351.3],...via(1055550027).slice(0,-4).reverse(),...via(86974057).slice(0,10).reverse(),aMundo(14,-46)],Y)
 andar('viacrucis',via(86499973),capa.piso(...via(86499973)[0],suelo(...via(86499973)[0])+.3))
 andar('puerta del teleférico',via(1055550029),suelo(3384,7288)+.25)
 assert.ok(paso<.4,`escalón de ${paso.toFixed(2)} m en ${donde}`)
 // Nadie atraviesa la fachada ni se cae del atrio por el occidente.
 assert.ok(capa.choca(...aMundo(14.5,4.8),.3,PISO));assert.ok(capa.choca(...aMundo(4.2,-30.5),.3,capa.piso(...aMundo(5,-30.5),617.4)))
 console.log('Monserrate bien',{salto:+salto.toFixed(2),puntos,triangulos:tri.map(Math.round),paso:+paso.toFixed(3)})
}finally{await limpiar?.()}
process.exit(0)
