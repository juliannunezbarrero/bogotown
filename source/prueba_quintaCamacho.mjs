// node source/prueba_quintaCamacho.mjs [medir]
// Quinta Camacho: cada ficha es de un predio de su celda y de nadie más, la casa se levanta sobre su lote, y nada
// de lo que se pisa (antejardín, reja, seto, gradas) entra en el andén ni en la calzada.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const medir=process.argv[2]==='medir'
const {T,mats,cargar,construirSector,limpiar}=await preparar(false)
try{
 const {prepararSede,conjuntoDe}=await cargar('sedes'),{abrir}=await cargar('ciudad'),{altura,cargarPagina}=await cargar('relieve')
 const triangulos=g=>{let t=0;g.traverse(o=>{if(o.isMesh)t+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)});return t}
 // Triángulos por celda de la V8.0.65, lejos, a media distancia y cerca: lo lejano y lo medio no suben; de cerca, +20 %.
 // A media distancia, 1_11 y 2_10 suman los teatros de Chapinero (+406 y +1.258); las seis celdas juntas quedan en +0,2 %.
 const antes={'1_10':[6905,14041,81627],'1_11':[7189,15840,81258],'2_10':[6857,21490,79391],'2_11':[8340,17304,90997],'3_10':[9992,22652,101680],'3_11':[13195,27506,127227]}
 let casas=0
 for(const id of ['1_10','1_11','2_10','2_11','3_10','3_11']){
  const [i,j]=id.split('_').map(Number);await prepararSede(id);await cargarPagina(i*256,j*256-115)
  const mod=(conjuntoDe(id)??[]).map(g=>g.mod).find(m=>m.celdasQuinta);assert.ok(mod,id+' sin Quinta Camacho')
  const d=abrir(JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/'+id+'.bin',import.meta.url)))),id)
  const {fichas}=await cargar('quintaCamachoDatos'),propios=d[1].filter(p=>mod.sustituye(p[0],id))
  assert.equal(propios.length,Object.keys(fichas[id]).length,id+' fichas de otra celda');casas+=propios.length
  for(const p of propios)for(const g of conjuntoDe(id))if(g.mod!==mod)assert.ok(!g.mod.sustituye?.(p[0],id,2)&&!(g.ids?.has?.(p[0])),p[0]+' tiene otro dueño')
  const anillo=new Map(propios.map(p=>[p[0],p[3]])),ejes=d[0].flatMap(v=>v[3].slice(1).map((b,k)=>[...v[3][k],...b,v[0]/100]))
  const via=(x,z)=>{let m=99;for(const [a,b,c,e,w] of ejes){const u=c-a,v=e-b,t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));m=Math.min(m,Math.hypot(x-a-u*t,z-b-v*t)-w)}return m}
   // Lo que ya está en la línea del lote no cuenta: sólo lo que sale más de 22 cm de su huella.
  const fuera=(x,z)=>!propios.some(p=>{let s=false,m=99;const r=p[3];for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,c]=r[i],[e,g]=r[j],u=e-a,v=g-c,t=Math.max(0,Math.min(1,((x-a)*u+(z-c)*v)/(u*u+v*v||1)));m=Math.min(m,Math.hypot(x-a-u*t,z-c-v*t));if((c>z)!==(g>z)&&x<u*(z-c)/v+a)s=!s}return s||m<.22})
  let alto=0;const malos=[]
  for(const n of [0,1,2]){
   let caras=0
   const b={face(m,p,c,uv){
    caras++;assert.ok(p.length===3||p.length===4,'cara de más de cuatro puntos');assert.ok(p.every(q=>q.every(Number.isFinite))&&uv.every(Number.isFinite),id+' número roto')
    assert.ok(mats[m],id+' material '+m)
    if(m==='pavers'){const [A,B,C]=p;assert.ok((B[2]-A[2])*(C[0]-A[0])-(B[0]-A[0])*(C[2]-A[2])>0,'piso al revés')}
    if(uv.length!==p.length*2)assert.fail('uv')
    for(const [x,y,z] of p){alto=Math.max(alto,y);if(y<2.2&&y>-.2&&via(x,z)<2.4&&!mod.franjas70(id).some(q=>x>=q[0][0]-.01&&x<=q[2][0]+.01&&Math.abs(z-q[0][1])<6)&&fuera(x,z))malos.push([x,y,z,via(x,z)].map(a=>+a.toFixed(2)))}
   }}
   for(const _ of mod.dibujar(b,{id},n,d,altura,T,mats));
   assert.ok(caras>propios.length*4,id+' vacía en nivel '+n)
  }
  assert.equal(malos.length,0,id+': '+malos.length+' '+JSON.stringify(malos.slice(0,5))+' puntos bajos sobre el andén o la calzada')
  assert.ok(alto>8&&alto<45,id+' altura '+alto)
  const muros=[];mod.murosInstitucionales(id,(...r)=>muros.push(r),anillo);assert.ok(muros.every(r=>r.every(Number.isFinite)&&via(r[0],r[1])>2.4),id+' reja sobre el andén')
  for(const n of [0,1,2]){
   const g=await construirSector(id,n),t=triangulos(g),a=antes[id][n];if(medir)console.log(id,'n'+n,a,'→',t,(100*(t/a-1)).toFixed(1)+' %',g.children.length,'mallas')
   assert.ok(t<=a*(n===2?1.2:1),id+' nivel '+n+': '+t+' triángulos, antes '+a)
  }
 }
 assert.ok(casas>480,'faltan casas: '+casas)
 console.log('Quinta Camacho:',casas,'casas, sin invadir andén ni calzada')
}finally{await limpiar()}
