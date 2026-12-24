// Cinemática del protagonista a pie, sin navegador: carga dist/protagonista.js
// con la geometría y los clips reales, avanza a velocidad fija y mide por
// cuadro los ángulos leyendo los huesos en el mundo.
// Uso: node source/personas/medir_carrera.mjs [velocidades] [--cuadros salida.json] [--persona clave]
//   --persona: clave de calle/ (por omisión la del jugador) o 0 para casual-man.
//   velocidades: lista con comas en m/s (por omisión 1.4,2.41,3,5.25)
// Convención: el personaje avanza hacia -Z del mundo (a=0). Ángulos en grados,
// flexión hacia delante positiva. Muslo y brazo contra la vertical; tronco =
// cadera→cuello contra la vertical; rodilla y codo = ángulo entre segmentos.
globalThis.location??={search:'',href:'file:///'}
globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:128,height:128})
import {readFile,writeFile} from 'node:fs/promises'
const fetchReal=globalThis.fetch
globalThis.fetch=async url=>url.protocol==='file:'?new Response(await readFile(url)):fetchReal(url)
const T=await import('../../dist/three.module.min.js')
const {protagonista}=await import('../../dist/protagonista.js')
const {suelas}=await import('./suelas.mjs')

const args=process.argv.slice(2)
const salida=args.includes('--cuadros')?args[args.indexOf('--cuadros')+1]:null
const velocidades=(args.find((a,i)=>/^[\d.,]+$/.test(a)&&args[i-1]!=='--persona')||'1.4,2.41,3,5.25').split(',').map(Number)
const hz=120,dt=1/hz,grados=180/Math.PI

const persona=args.includes('--persona')?args[args.indexOf('--persona')+1]:undefined
const scene=new T.Scene(),jugador=protagonista(T,scene,{persona:persona==='0'?0:persona})
await jugador.listo
const raiz=scene.getObjectByName('Protagonista')
const hueso=n=>scene.getObjectByName(n)
const {malla:zapatos,lados:ladoVertices}=suelas(raiz)
const tmp=new T.Vector3()
const suela=l=>{let m=Infinity;for(const i of ladoVertices[l])m=Math.min(m,zapatos.localToWorld(zapatos.getVertexPosition(i,tmp)).y);return m}
const P=n=>hueso(n).getWorldPosition(new T.Vector3())
const sag=v=>Math.atan2(-v.z,-v.y)*grados // inclinación hacia delante de un vector que apunta abajo
const entre=(a,b)=>Math.acos(Math.max(-1,Math.min(1,a.clone().normalize().dot(b.clone().normalize()))))*grados

let z=0
function cuadro(v){
 z-=v*dt
 jugador.actualizar(dt,{x:0,y:0,z,a:0,velocidad:v})
 scene.updateMatrixWorld(true)
 const c=P('Hips'),cuello=P('Neck'),r={t:0,v,cadera:c.y}
 const tronco=cuello.clone().sub(c)
 r.tronco=Math.atan2(-tronco.z,tronco.y)*grados
 for(const [l,s] of ['L','R'].entries()){
  const m=P('UpperLeg_'+s),k=P('LowerLeg_'+s),f=P('Foot_'+s)
  const muslo=k.clone().sub(m),canilla=f.clone().sub(k)
  const frente=new T.Vector3(0,0,1).applyQuaternion(hueso('Foot_'+s).getWorldQuaternion(new T.Quaternion()))
  const h=P('UpperArm_'+s),e=P('LowerArm_'+s),w=P('Hand_'+s)
  const humero=e.clone().sub(h),antebrazo=w.clone().sub(e)
  const manoLocal=raiz.worldToLocal(w.clone())
  Object.assign(r,{
   ['muslo'+s]:sag(muslo),['rodilla'+s]:entre(muslo,canilla),
   ['tobillo'+s]:Math.asin(Math.max(-1,Math.min(1,frente.dot(canilla.clone().normalize().negate()))))*grados,
   ['hombro'+s]:sag(humero),['codo'+s]:entre(humero,antebrazo),
   ['suela'+s]:suela(l),['pieAdelante'+s]:-(f.z-c.z),['manoX'+s]:manoLocal.x*(l?-1:1),['manoZ'+s]:manoLocal.z
  })
 }
 return r
}

function medir(v){
 z=0
 for(let i=0;i<2*hz;i++)cuadro(0)
 for(let i=0;i<3*hz;i++)cuadro(v)
 const cuadros=[],contacto=[false,false],toques=[[],[]],golpes=[]
 for(let i=0;i<3*hz;i++){
  const r=cuadro(v);r.t=i*dt;cuadros.push(r)
  for(const [l,s] of ['L','R'].entries()){
   const en=r['suela'+s]<.01
   if(en&&!contacto[l]){toques[l].push(r.t);golpes.push({pie:r['pieAdelante'+s],rodilla:r['rodilla'+s],tobillo:r['tobillo'+s]})}
   contacto[l]=en;r['apoyo'+s]=en
  }
 }
 const max=(k,f=x=>x)=>Math.max(...cuadros.map(r=>f(r[k]))),min=(k)=>Math.min(...cuadros.map(r=>r[k]))
 const ambos=k=>[max(k+'L'),max(k+'R')]
 const periodos=toques.flatMap(t=>t.slice(1).map((x,i)=>x-t[i]))
 const periodo=periodos.reduce((a,b)=>a+b,0)/periodos.length
 const enApoyo=s=>cuadros.filter(r=>r['apoyo'+s])
 const rodillaApoyo=Math.max(...['L','R'].flatMap(s=>enApoyo(s).map(r=>r['rodilla'+s])))
 const vuelo=cuadros.filter(r=>!r.apoyoL&&!r.apoyoR).length/cuadros.length
 const deber=(enApoyo('L').length+enApoyo('R').length)/2/cuadros.length
 const media=a=>a.reduce((x,y)=>x+y,0)/a.length
 const res={
  v,cadencia:120/periodo,zancada:v*periodo,paso:v*periodo/2,
  oscilacion:max('cadera')-min('cadera'),caderaMedia:media(cuadros.map(r=>r.cadera)),
  troncoMedio:media(cuadros.map(r=>r.tronco)),troncoMin:min('tronco'),troncoMax:max('tronco'),
  musloFlex:Math.max(...ambos('muslo')),musloExt:Math.min(min('musloL'),min('musloR')),
  rodillaMax:Math.max(...ambos('rodilla')),rodillaApoyo,
  tobilloDorsi:Math.max(...ambos('tobillo')),tobilloPlantar:Math.min(min('tobilloL'),min('tobilloR')),
  hombroFlex:Math.max(...ambos('hombro')),hombroExt:Math.min(min('hombroL'),min('hombroR')),
  codoMin:Math.min(min('codoL'),min('codoR')),codoMax:Math.max(...ambos('codo')),codoMedio:media(cuadros.map(r=>(r.codoL+r.codoR)/2)),
  manoCruce:Math.min(min('manoXL'),min('manoXR')),
  sueloMax:Math.max(...ambos('suela')),vuelo,apoyo:deber,tiempoApoyo:deber*periodo,
  pieAlTocar:media(golpes.map(g=>g.pie)),rodillaAlTocar:media(golpes.map(g=>g.rodilla)),tobilloAlTocar:media(golpes.map(g=>g.tobillo))
 }
 return {res,cuadros}
}

// Transiciones: perfiles de velocidad como los da el teclado (saltos
// instantáneos). Patinado = desplazamiento horizontal del vértice más bajo de
// la suela entre cuadros mientras sigue en el piso (<3 mm) y es el mismo.
if(args.includes('--transiciones')){
 const perfiles={
  'reposo→caminar(2.41)':t=>t<1?0:2.41,'reposo→correr':t=>t<1?0:5.25,'correr→reposo':t=>t<1.5?5.25:0,
  'trote→correr→trote':t=>t<1.2?2.41:t<2.4?5.25:2.41,'caminar 1.4→reposo':t=>t<1.5?1.4:0,'caminar 1.4→2.41':t=>t<1.5?1.4:2.41
 }
 const bajo=l=>{let m=Infinity,j=-1;for(const i of ladoVertices[l]){const y=zapatos.localToWorld(zapatos.getVertexPosition(i,tmp)).y;if(y<m){m=y;j=i}}return [m,j]}
 const pos=i=>zapatos.localToWorld(zapatos.getVertexPosition(i,new T.Vector3()))
 console.log('| perfil | patinado máx mm/cuadro | patinado total mm | salto de cadera máx mm/cuadro | salto de rodilla máx °/cuadro |\n|---|---|---|---|---|')
 for(const [nombre,f] of Object.entries(perfiles)){
  z=0;for(let i=0;i<hz;i++)cuadro(f(0))
  let previo=[null,null],cadera=null,rodilla=null,patina=0,total=0,saltoC=0,saltoR=0
  for(let i=0;i<4*hz;i++){
   const r=cuadro(f(i*dt))
   for(const l of [0,1]){
    const [y,j]=bajo(l),p=pos(j)
    if(y<.003&&previo[l]?.j===j){const d=Math.hypot(p.x-previo[l].p.x,p.z-previo[l].p.z);patina=Math.max(patina,d);total+=d}
    previo[l]=y<.003?{j,p}:null
   }
   if(process.env.DUMP&&cadera!==null&&Math.abs(r.cadera-cadera)>.02)console.log(nombre,i,r.cadera.toFixed(3),cadera.toFixed(3),r.rodillaL.toFixed(0),r.rodillaR.toFixed(0),r.suelaL.toFixed(3),r.suelaR.toFixed(3),r.pieAdelanteL.toFixed(2),r.pieAdelanteR.toFixed(2))
   if(cadera!==null){saltoC=Math.max(saltoC,Math.abs(r.cadera-cadera));saltoR=Math.max(saltoR,Math.abs(r.rodillaL-rodilla),Math.abs(r.rodillaR-rodilla2))}
   cadera=r.cadera;rodilla=r.rodillaL;var rodilla2=r.rodillaR
  }
  console.log(`| ${nombre} | ${(1000*patina).toFixed(1)} | ${(1000*total).toFixed(0)} | ${(1000*saltoC).toFixed(1)} | ${saltoR.toFixed(1)} |`)
 }
 process.exit(0)
}

const filas=[],todo={}
for(const v of velocidades){const {res,cuadros}=medir(v);filas.push(res);todo[v]=cuadros}
const f=(x,d=1)=>Number.isFinite(x)?x.toFixed(d):'-'
const tabla=[
 ['velocidad m/s',r=>f(r.v,2)],['cadencia pasos/min',r=>f(r.cadencia,0)],['zancada (2 pasos) m',r=>f(r.zancada,2)],
 ['paso m',r=>f(r.paso,2)],['oscilación vertical cm',r=>f(100*r.oscilacion,1)],['cadera media m',r=>f(r.caderaMedia,3)],
 ['tronco medio °',r=>f(r.troncoMedio)],['tronco rango °',r=>f(r.troncoMin)+'…'+f(r.troncoMax)],
 ['muslo flex máx °',r=>f(r.musloFlex)],['muslo ext máx °',r=>f(r.musloExt)],
 ['rodilla flex máx °',r=>f(r.rodillaMax)],['rodilla flex en apoyo máx °',r=>f(r.rodillaApoyo)],
 ['rodilla al tocar °',r=>f(r.rodillaAlTocar)],['tobillo dorsi/plantar °',r=>f(r.tobilloDorsi)+' / '+f(r.tobilloPlantar)],
 ['tobillo al tocar °',r=>f(r.tobilloAlTocar)],
 ['hombro flex/ext °',r=>f(r.hombroFlex)+' / '+f(r.hombroExt)],['codo flex min…max (media) °',r=>f(r.codoMin)+'…'+f(r.codoMax)+' ('+f(r.codoMedio)+')'],
 ['mano a la línea media mín cm',r=>f(100*r.manoCruce,1)],
 ['pie delante de cadera al tocar cm',r=>f(100*r.pieAlTocar,1)],['suela máx cm',r=>f(100*r.sueloMax,1)],
 ['apoyo por pie % ciclo',r=>f(100*r.apoyo,0)],['tiempo de apoyo s',r=>f(r.tiempoApoyo,3)],['vuelo % tiempo',r=>f(100*r.vuelo,0)]
]
console.log('| | '+filas.map(r=>f(r.v,2)+' m/s').join(' | ')+' |')
console.log('|---|'+filas.map(()=>'---').join('|')+'|')
for(const [n,g] of tabla.slice(1))console.log('| '+n+' | '+filas.map(g).join(' | ')+' |')
if(salida)await writeFile(salida,JSON.stringify({filas,cuadros:todo}))
