// node source/prueba_centroIntegral.mjs
// Cobertura completa del Centro Internacional: cada predio del inventario
// tiene un modelo propio en un solo módulo, en los tres niveles de detalle.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {dibujar,reemplazosCentro,sustituye,huellasCentro,registroCotas,fichaCentro,murosInstitucionales} from '../dist/centroIntegral.js'
import * as internacional from '../dist/internacional.js'
import * as salmona from '../dist/salmona.js'
import * as atrio from '../dist/atrio.js'
import * as nieves from '../dist/nieves.js'
import * as museoTM from '../dist/museoTM.js'
import * as septima from '../dist/septimaPeatonal.js'
import {altura,cargarPagina} from '../dist/relieve.js'
import {sectorUrbano} from '../dist/urbana.js'

const archivo=p=>readFile(new URL('../dist/'+p,import.meta.url))
const fetchReal=globalThis.fetch
globalThis.fetch=async p=>new Response(await archivo(p))
const materiales=new Set(['glass','cement','brick','paving','pavers','clay','solid','steel','urbano'])
const inventario=(await readFile(new URL('./inventario_centroIntegral.tsv',import.meta.url),'utf8')).trim().split('\n').slice(1).map(l=>l.split('\t'))
const otros=[['internacional',internacional],['salmona',salmona],['atrio',atrio],['nieves',nieves],['museoTM',museoTM],['septimaPeatonal',septima]]
// Siluetas que deben aparecer: x, z, altura mínima, nombre.
const referencias={
 '5_27':[[1262,6881,150,'Museo Parque Central'],[1330,6766,55,'Allianz']],
 // Hotel Tequendama y Edificio Bavaria venían de prueba_internacional (pasaron a este módulo).
 '6_29':[[1620,7194,120,'Seguros Tequendama'],[1450,7201,45,'Hotel Tequendama']],
 '6_28':[[1465,7028,95,'Residencias Tequendama'],[1424,7049,70,'Edificio Bavaria']],
 '6_26':[[1562,6580,70,'Nomad Central']],
 '6_27':[[1568,6695,80,'Edificio San Martín']]
}
const limite=26000
// Cotas en ladera (dictamen del 19 dic. 2026): umbrales de regresión.
const entradaHotel=[1504.2,7212.5]
const colegio=[2220357165,2220357167,2220357168,2220357169,2003459268,678314686,53038524,1343323530,1428316937,1934671143,
 463597484,17067749,267245255,1571219868,620809097,2008002886,1700020272,474009032,948871095,2030422770,96341976,1758155736,79243385]
let puertas=0,frentes=0,peorPuerta=0,peorFrente=0,pisosHundidos=0,peorPiso=0,puertaHotel=null
registroCotas.colegios=[]
// Interior de un piso horizontal a ras de suelo: no puede quedar bajo el relieve.
function hundimiento(p){
 if(p.length!==3||p.some(v=>v[1]<-.05||v[1]>.6))return 0
 const ab=p.map(([x,y,z])=>[x,y+altura(x,z),z])
 const ux=ab[1][0]-ab[0][0],uy=ab[1][1]-ab[0][1],uz=ab[1][2]-ab[0][2],vx=ab[2][0]-ab[0][0],vy=ab[2][1]-ab[0][1],vz=ab[2][2]-ab[0][2]
 const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx
 if(Math.abs(ny)<.95*Math.hypot(nx,ny,nz))return 0
 let peor=0
 for(let a=1;a<8;a++)for(let b=1;a+b<8;b++){
  const u=a/8,v=b/8,w=1-u-v
  peor=Math.max(peor,altura(w*ab[0][0]+u*ab[1][0]+v*ab[2][0],w*ab[0][2]+u*ab[1][2]+v*ab[2][2])-(w*ab[0][1]+u*ab[1][1]+v*ab[2][1]))
 }
 return peor
}
try{
 const porCelda=new Map()
 for(const [celda,predio,,,,,,,,estado] of inventario){
  if(!porCelda.has(celda))porCelda.set(celda,[])
  porCelda.get(celda).push([Number(predio),estado])
 }
 let total=0,propios=0
 for(const [id,lista] of porCelda){
  const [i,j]=id.split('_').map(Number)
  const d=JSON.parse(gunzipSync(await archivo('ciudad/'+(sectorUrbano(i,j)?'urbana':'norte')+'/'+id+'.bin')))
  for(const p of d[1])for(const q of p[3]){q[0]/=10;q[1]/=10}
  for(const [predio,estado] of lista){
   total++
   assert.ok(d[1].some(p=>p[0]===predio),'Predio ausente '+id+'/'+predio)
   // Exactamente un módulo dibuja cada predio del inventario.
   const duenos=otros.filter(([,m])=>m.sustituye?.(predio,id,2)).map(([n])=>n)
   if(sustituye(predio,id))duenos.push('centroIntegral')
   assert.equal(duenos.length,1,id+'/'+predio+' '+duenos.join('+'))
   assert.ok(estado.includes(duenos[0]+'.js'),'Inventario desactualizado '+predio+': '+estado)
   if(duenos[0]==='centroIntegral')propios++
  }
  if(!reemplazosCentro[id])continue
  for(const [x,z] of d[1].flatMap(p=>p[3]))await cargarPagina(x,z)
  const instantanea=JSON.stringify(d[1])
  const recuentos=[]
  for(const nivel of [0,1,2]){
   const detectados=new Set()
   let caras=0,yields=0
   if(nivel===2)registroCotas.lista=[]
   for(const _ of dibujar({face(m,p,c,uv){
    assert.ok(materiales.has(m),m)
    assert.match(c,/^#[0-9a-f]{6}$/)
    assert.ok(p.length===3||p.length===4)
    assert.ok(!uv||uv.length===p.length*2&&uv.every(Number.isFinite),'uv '+m)
    for(const v of p){
     assert.ok(v.every(Number.isFinite))
     for(const [x,z,h,nombre] of referencias[id]??[])
      if(v[1]+altura(v[0],v[2])>altura(x,z)+h&&Math.hypot(v[0]-x,v[2]-z)<40)detectados.add(nombre)
    }
    if(m==='urbano'&&uv[1]>=0){
     // El código de plantas nunca pasa de 15,75 dentro de un tramo.
     for(let k=1;k<uv.length;k+=2)assert.ok(uv[k]%16-.25<15.75,'altura urbano '+uv[k])
    }
    const h=hundimiento(p)
    if(h>.02){pisosHundidos++;peorPiso=Math.max(peorPiso,h)}
    if(nivel===2&&id==='6_29'&&m==='glass'&&c==='#3a3f40')puertaHotel=Math.min(puertaHotel??1e9,...p.map(([x,y,z])=>y+altura(x,z)))
    caras++
   }},{id},nivel,d,altura,T))yields++
   if(nivel===2){
    for(const t of registroCotas.lista){
     frentes++;peorFrente=Math.max(peorFrente,t.hi-t.base)
     if(t.puerta){puertas++;peorPuerta=Math.max(peorPuerta,t.eje[1]-t.base)}
    }
    registroCotas.lista=null
   }
   for(const [,,,nombre] of referencias[id]??[])assert.ok(detectados.has(nombre),id+' / '+nombre+' / nivel '+nivel)
   assert.ok(caras<limite&&yields>0,id+' nivel '+nivel+' caras '+caras)
   recuentos.push(caras)
  }
  assert.equal(JSON.stringify(d[1]),instantanea,'Cambió el índice físico '+id)
  assert.ok(recuentos[0]<recuentos[2],id+' no reduce detalle a distancia')
  console.log(id,reemplazosCentro[id].length+' predios',recuentos.join(' / ')+' caras')
 }
 // Rótulo de la marquesina del hotel con el atlas tipográfico, sin letras de cuadrícula.
 {
  const textos=[]
  const contexto={font:'',fillStyle:'',strokeStyle:'',lineWidth:1,lineJoin:'',textBaseline:'',textAlign:'',
   measureText:t=>({width:t.length*50}),fillText:t=>textos.push(t),save(){},restore(){},translate(){},scale(){},rotate(){},
   beginPath(){},arc(){},lineTo(){},stroke(){},fillRect(){}}
  globalThis.document={createElement:()=>({getContext:()=>contexto,width:0,height:0})}
  const d=JSON.parse(gunzipSync(await archivo('ciudad/urbana/6_29.bin')))
  for(const p of d[1])for(const q of p[3]){q[0]/=10;q[1]/=10}
  let rotulos=0,avisosCentro=0
  const mats={urbano:{}}
  for(const _ of dibujar({face(m,p,c,uv){
   if(m==='rotulosCentro'){assert.ok(uv.every(v=>v>=0&&v<=1));avisosCentro++}
   if(m!=='rotulosInternacional')return
   assert.ok(uv.every(v=>v>=0&&v<=1));rotulos++
  }},{id:'6_29'},2,d,altura,T,mats));
  delete globalThis.document
  assert.ok(textos.includes('TEQUENDAMA')&&rotulos>0,'Rótulo TEQUENDAMA')
  // Avisos reales del cotejo de calle (Apartahotel Montealegre, foto 2025), con texto del atlas propio.
  assert.ok(textos.includes('APARTAHOTEL MONTEALEGRE')&&avisosCentro>0,'avisos reales del cotejo')
 }
 // Cotejo de calle aplicado: fachadas vistas sin tableros inventados y con su tipo real.
 {
  const cotejo=JSON.parse(await readFile(new URL('./cotejo_centro/consolidado.json',import.meta.url),'utf8'))
  assert.equal(Object.keys(cotejo).length,inventario.length,'consolidado de los 418 predios')
  let vistas=0
  for(const [id,e] of Object.entries(cotejo)){
   const f=fichaCentro(+id)
   if(!f||e.evidencia!=='vista_directa'||!e.modelo)continue
   if(f[15]?.ver)vistas++
  }
  assert.ok(vistas>=240,'fichas con fachada vista '+vistas)
  // City Parking: el edificio gris a paramento es 852275050; 1972941841 es el lote (foto Cl 27, abr. 2025).
  assert.equal(fichaCentro(852275050)[1],'bloque');assert.equal(fichaCentro(852275050)[2],4)
  assert.equal(fichaCentro(1972941841)[1],'abierto');assert.equal(fichaCentro(1972941841)[15].muro,'#3f86d6')
  // Remate (source/cotejo_centro/remate.json): lote de pasto en la esquina NE de la
  // Cl 25 con la Cra 13A y casa naranja al oriente; caseta de la Cl 28; casa gris de la
  // Cra 13; fachadas de la Cl 24A con su frente a la calle; cerramientos con accesos.
  assert.ok(fichaCentro(2220115460)[15].pasto&&fichaCentro(2220115460)[1]==='abierto')
  assert.equal(fichaCentro(2220115459)[1],'casa');assert.equal(fichaCentro(2220115459)[2],2)
  assert.equal(fichaCentro(2220361243)[1],'casa')
  assert.equal(fichaCentro(2220119632)[2],2);assert.equal(fichaCentro(2220119632)[7],'t')
  for(const [id,l] of [[2220115467,2],[2220115468,1],[2220115469,6],[2220115470,2]])assert.deepEqual(fichaCentro(id)[15].fr,[l])
  for(const id of [2220115462,2220115487,2220353115,2220361242,1140825069,1091297184,1972941841])
   assert.ok(fichaCentro(id)[15].cerco?.v.length>0,'cerramiento con acceso '+id)
  // Calle 24: 2220119590 es el edificio beige de 4 plantas y 2220119589 la casa azul verdosa.
  assert.equal(fichaCentro(2220119590)[2],4);assert.equal(fichaCentro(2220119589)[6],'#8fb2ae')
  // Colegio Mayor: solo tapia, sin pisos inferidos; el volumen de ladrillo visto en 678314686.
  assert.equal(fichaCentro(678314686)[15].cuerpo,'#c9803e')
  const tapias=Object.entries(cotejo).filter(([,e])=>e.evidencia==='solo_tapia')
  assert.equal(tapias.length,10)
  for(const [id,e] of tapias){
   assert.ok(!('p' in (e.modelo??{}))&&!('c' in (e.modelo??{})),'solo tapia sin pisos ni color inferidos '+id)
   assert.equal(fichaCentro(+id)[6],'#ebe8de')
  }
  // Esquina curva del INCCA (Cl 24A con Cra 13): arco en dibujo y colisión,
  // dentro de la huella catastral, y nada en 2220115486 (chaflán recto).
  {
   const d5=JSON.parse(gunzipSync(await archivo('ciudad/urbana/5_30.bin')))
   const anillo=d5[1].find(p=>p[0]===2220119587)[3].map(([x,z])=>[x/10,z/10])
   const [curva]=huellasCentro(2220119587,anillo)
   assert.equal(curva.length,anillo.length-3+9,'arco de la esquina del INCCA')
   const area=p=>Math.abs(p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a[0]*b[1]-a[1]*b[0]},0))/2
   assert.ok(area(curva)<area(anillo)&&area(curva)>area(anillo)-25,'recorte de la esquina '+(area(anillo)-area(curva)).toFixed(1)+' m²')
   assert.ok(!fichaCentro(2220115486)[15]?.curva)
  }
  // Subestación de Enel (7_27): se dibuja y su cerramiento tiene colisión.
  const d=JSON.parse(gunzipSync(await archivo('ciudad/norte/7_27.bin')))
  for(const p of d[1])for(const q of p[3]){q[0]/=10;q[1]/=10}
  let caras=0
  const enPatio=([x,z])=>x>1706&&x<1728&&z>6661&&z<6694&&!(x<1715&&z>6688)
  for(const _ of dibujar({face(m,p){if(p.every(v=>enPatio([v[0],v[2]])))caras++}},{id:'7_27'},2,d,altura,T,{urbano:{}}));
  assert.ok(caras>60,'subestación de Enel '+caras+' caras')
  const muros=[]
  murosInstitucionales('7_27',(...r)=>muros.push(r))
  assert.equal(muros.length,7,'cerramiento de la subestación')
  murosInstitucionales('6_28',(...r)=>muros.push(r))
  assert.equal(muros.length,7)
 }
 // Puertas y plantas bajas al nivel del andén; ningún piso a ras bajo el relieve.
 assert.ok(puertas>250&&frentes>600,'tramos registrados '+puertas+' / '+frentes)
 assert.ok(peorPuerta<=.3,'puerta enterrada '+peorPuerta.toFixed(2)+' m')
 assert.ok(peorFrente<=1.2,'planta baja enterrada '+peorFrente.toFixed(2)+' m')
 assert.equal(pisosHundidos,0,'pisos bajo el relieve: '+pisosHundidos+', peor '+peorPiso.toFixed(2)+' m')
 assert.ok(puertaHotel>=altura(...entradaHotel)-.1&&puertaHotel<=altura(...entradaHotel)+.05,'puerta del Tequendama '+(puertaHotel-altura(...entradaHotel)).toFixed(2))
 // Colegio Mayor: pabellones encalados sin locales, con tapia en casi todos los frentes.
 for(const id of colegio){
  const f=fichaCentro(id)
  assert.ok(f&&f[1]==='colegio'&&f[9]==='c'&&f[6]==='#ebe8de','Colegio Mayor '+id)
 }
 assert.ok(registroCotas.colegios.filter(c=>c[2]).length>=20,'tapias del Colegio Mayor')
 // Bavaria: patios y plaza de adoquín terracota; terrazas sin césped.
 for(const id of [2220107274,2220107276])assert.equal(fichaCentro(id)[12],'#cbb299')
 assert.equal(fichaCentro(2220107278)[6],'#cbb299')
 for(let id=2220107268;id<=2220107273;id++)assert.notEqual(fichaCentro(id)[7],'v')
 // Falsos comercios: la Carrera 5A y la Calle 28 de La Macarena son residenciales.
 // Un local solo si el cotejo de calle lo vio con su aviso real (Restaurante Donde
 // Winston en 262668199, foto Cl 28 # 5-74 abr. 2025), sin tableros inventados.
 for(const id of [165948805,262668199]){
  const f=fichaCentro(id)
  assert.ok(f[9]!=='l'||f[15]?.ver&&f[15].rot?.length,'local sin aviso observado '+id)
 }
 assert.notEqual(fichaCentro(165948805)[9],'l')
 assert.equal(fichaCentro(165948805)[2],4)
 console.log('cotas: '+puertas+' puertas, peor '+peorPuerta.toFixed(2)+' m; '+frentes+' tramos de planta baja, peor '+peorFrente.toFixed(2)+' m; 0 pisos bajo el relieve; puerta del hotel '+(puertaHotel-altura(...entradaHotel)).toFixed(2)+' m')
 // Escaleras de la Calle 27 (internacional.js): ninguna cara de este módulo
 // dentro de la banda de 4,6 m de los peldaños, en los tres niveles, y la
 // colisión recortada del predio vecino deja libre la banda.
 {
  const a=[1587.8,7099.9],c=[1610.1,7092.5],L=Math.hypot(c[0]-a[0],c[1]-a[1])
  const ux=(c[0]-a[0])/L,uz=(c[1]-a[1])/L
  const enBanda=([x,z])=>{const s=(x-a[0])*ux+(z-a[1])*uz,t=-(x-a[0])*uz+(z-a[1])*ux;return s>0&&s<L&&Math.abs(t)<2.3}
  const d=JSON.parse(gunzipSync(await archivo('ciudad/urbana/6_28.bin')))
  for(const p of d[1])for(const q of p[3]){q[0]/=10;q[1]/=10}
  for(const n of [0,1,2]){
   let dentro=0
   for(const _ of dibujar({face(m,p){if(p.some(v=>enBanda([v[0],v[2]])))dentro++}},{id:'6_28'},n,d,altura,T,{urbano:{}}));
   assert.equal(dentro,0,'caras sobre las escaleras de la Calle 27, nivel '+n)
  }
  for(const recorte of salmona.huellasCentro(2220361235))for(let s=.5;s<L;s+=.5)for(const t of [-2,0,2]){
   const q=[a[0]+ux*s-uz*t,a[1]+uz*s+ux*t]
   let c2=false
   for(let i=0,j=recorte.length-1;i<recorte.length;j=i++){const [xi,zi]=recorte[i],[xj,zj]=recorte[j];if((zi>q[1])!==(zj>q[1])&&q[0]<(xj-xi)*(q[1]-zi)/(zj-zi)+xi)c2=!c2}
   assert.ok(!c2,'colisión del predio 2220361235 sobre la escalera')
  }
 }
 // Plazas y parqueaderos se recorren; los conjuntos chocan con sus volúmenes.
 assert.deepEqual(huellasCentro(2220107278,[]),[])
 assert.ok(huellasCentro(2220107276,[])?.length>0)
 assert.equal(huellasCentro(1,[]),null)
 console.log('inventario',total,'predios;',propios,'en centroIntegral;',total-propios,'en otros módulos; 0 genéricos')
}finally{globalThis.fetch=fetchReal}

// Huecos del shader urbano en el núcleo de una torre y en los garajes.
import {hueco} from '../dist/detalleCentro.js'
assert.deepEqual(hueco(20,2,2,3,true,false),[.296,.157,.863])
assert.equal(hueco(20,2,1,0,false,true),null)
assert.ok(Math.abs(hueco(20,2,-13,2,false,false)[0]-.23)<1e-9)
