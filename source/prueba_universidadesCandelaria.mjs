// node source/prueba_universidadesCandelaria.mjs
// Externado, claustro del Rosario, La Gran Colombia, La Salle, América y Vivero: cada predio tiene un solo dueño, los volúmenes están donde deben, nada invade la calzada ni el
// andén, el peso tiene tope y se sube el campus a pie desde la portería de la Calle 12 hasta la Circunvalar.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
// Sin navegador, las láminas de casasPopulares.js se simulan: así reclama sus predios como en el juego.
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {cargar,construirSector}=await preparar(false),T=await import('../dist/three.module.min.js')
const {altura,cargarPagina}=await cargar('relieve'),uni=await cargar('universidadesCandelaria')
const otros=await Promise.all(['candelaria','candelariaTejido','centroHitos','uniandes','oro','teatrosHistorico'].map(m=>cargar(m)))
const dist=new URL('../dist/',import.meta.url),leer=p=>readFile(new URL(p,dist)),fetchReal=globalThis.fetch
globalThis.fetch=async p=>new Response(await leer(String(p).split('?')[0]))
const materiales=/^(cement|solid|glass|ladrilloFoto|concretoFoto|clay|paving|pavers|follaje|piedraCentro)$/
// [celda, x, z, radio, cota absoluta mínima, qué, desde qué nivel]
const señales=[['10_35',2553,8873,18,116,'Edificio E',0],['10_35',2612,8842,26,123,'Edificio A',0],['10_35',2600,8900,30,115.5,'Edificio B',0],['10_35',2592,8798,16,123,'Edificio F',0],['10_35',2546,8766,14,118,'Edificio G',0],['10_35',2570,8812,12,121,'Auditorio',0],
 ['10_35',2541,8945,16,119,'Edificio C',0],['10_35',2580,8965,30,122,'Edificio D',0],['10_34',2650,8680,30,162,'Edificio H',0],['10_34',2655,8575,30,168,'Edificio I',0],['10_35',2531.2,8850,1.6,93.4,'Letrero de la portería',2],['10_35',2581.5,8837,3,109,'Toldos de la tienda',2],
 ['7_34',1892.4,8637.5,3,73,'Torre de La Bordadita',0],['7_34',1872,8582,8,59,'Portada del Rosario',1],['7_34',1871,8606,2,60.5,'Fray Cristóbal en el patio',2],['8_34',1900,8655,16,65,'La Gran Colombia',0],
 ['9_36',2403,9010,14,115,'La Salle, cuerpo largo',0],['9_36',2445,8985,42,117,'La Salle sobre la Calle 11',0],['9_36',2482,9050,26,122,'Gimnasio de La Salle',0],['9_36',2348.5,8990,12,90,'Reja de la Carrera 2',2],['11_31',2925,7870,26,138,'Universidad de América',0],['11_34',2880,8485,24,186,'Distrital, sede Vivero',0]]
// Caras propias de cada celda en n=0, 1 y 2.
const topes={'10_34':[190,240,4200],'10_35':[340,1500,21000],'7_34':[150,560,2700],'8_34':[80,220,1300],'9_36':[170,320,1900],'11_31':[90,140,900],'11_34':[80,130,900]}
const tramo=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return Math.hypot(a[0]+u*t-x,a[1]+v*t-z)}
const dentro=(p,x,z)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[u,v]=p[j];if((b>z)!==(v>z)&&x<(u-a)*(z-b)/(v-b)+a)c=!c}return c}
try{
 for(let x=1700;x<=2900;x+=200)for(let z=7600;z<=9100;z+=200)await cargarPagina(x,z)
 const vistos=new Set(),cuentas={},anillos=[],calzadas=[]
 for(const id of uni.celdasUniversidades){
  const d=JSON.parse(gunzipSync(await leer('ciudad/norte/'+id+'.bin').catch(()=>leer('ciudad/urbana/'+id+'.bin')))),m=p=>p.map(([x,z])=>[x/10,z/10])
  for(const p of d[1])p[3]=m(p[3]);for(const v of d[0])v[3]=m(v[3]);for(const v of d[2])v[1]=m(v[1]);for(const a of d[3]){a[0]/=10;a[1]/=10}
  const ids=new Set(d[1].map(p=>p[0]))
  for(const k of uni.reemplazosUniversidades[id]){
   assert.ok(ids.has(k),id+' carece de '+k);assert.ok(uni.sustituye(k,id))
   for(const o of otros)assert.ok(!o.sustituye?.(k,id),'Dos módulos dibujan '+k)
   anillos.push(...uni.huellasCentro(k))
  }
  uni.arboladoOnce(id,d);calzadas.push(...d[0].filter(v=>v[1]!==3))
  for(const [x,z] of d[3])for(const p of anillos)assert.ok(!dentro(p,x,z),'Árbol dentro de un edificio '+[x,z])
  for(const [x,z] of d[3])assert.ok(!(uni.pisoMuelle(x,z)>.3),'Árbol sobre una escalera '+[x,z])
 }
 for(const id of uni.celdasUniversidades){
  const cn=[]
  for(const n of [0,1,2]){
   let total=0,ant=0,paso=0
   const b={face(m,p,c,uv){
    total++;assert.match(m,materiales);assert.ok(m==='follaje'||m==='piedraCentro'||/^#[0-9a-f]{6}$/i.test(c));assert.ok(p.length===3||p.length===4,'cara de '+p.length);assert.equal(uv.length,p.length*2)
    for(const v of p){
     assert.ok(v.every(Number.isFinite));const y=v[1]+altura(v[0],v[2])
     for(const [s,x,z,r,h,q] of señales)if(s===id&&Math.hypot(v[0]-x,v[2]-z)<r&&y>=h)vistos.add(q+n)
     // Calzada y borde del andén libres hasta cuatro metros de alto.
     if(m!=='follaje'&&v[1]>.45&&v[1]<4)for(const w of calzadas)for(let k=1;k<w[3].length;k++){const e=tramo(v[0],v[2],w[3][k-1],w[3][k]);assert.ok(e>w[0]/100+.4,'Sobre la vía '+[id,...v.map(q=>q.toFixed(1)),w[2],e.toFixed(2)])}
    }
   },rod(m,c,a,e,r){total++;assert.ok([...a,...e].every(Number.isFinite)&&r>0)}}
   for(const _ of uni.dibujar(b,{id},n,null,altura,T)){paso=Math.max(paso,total-ant);ant=total}
   assert.ok(paso<2600,id+' n'+n+' paso '+paso);cn.push(total)
  }
  cuentas[id]=cn.join('/');cn.forEach((c,n)=>assert.ok(c<=topes[id][n],id+' n'+n+' pesa '+c))
 }
 for(const s of señales)for(const n of [0,1,2])if(n>=s[6])assert.ok(vistos.has(s[5]+n),'Falta '+s[5]+' n'+n)
 // A pie. Choque como espacio.js: círculo de 29 cm contra las huellas y los antepechos.
 const muros=[];for(const id of uni.celdasUniversidades)uni.murosInstitucionales(id,(x,z,w,l,g=0)=>{const u=Math.cos(g),v=Math.sin(g);muros.push([[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[x+u*a*w/2-v*b*l/2,z+v*a*w/2+u*b*l/2]))})
 const choca=(x,z)=>[...anillos,...muros].find(p=>dentro(p,x,z)||p.some((a,i)=>tramo(x,z,a,p[(i+1)%p.length])<.29))
 const andar=(nombre,ruta)=>{
  let y=null,sube=0
  for(let i=1;i<ruta.length;i++){
   const [a,b]=[ruta[i-1],ruta[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1])
   for(let u=0;u<l;u+=.12){
    const x=a[0]+(b[0]-a[0])*u/l,z=a[1]+(b[1]-a[1])*u/l,h=altura(x,z)+(uni.pisoMuelle(x,z)??.19),p=choca(x,z)
    assert.ok(!p,nombre+': choca en '+[x.toFixed(1),z.toFixed(1)]+' con '+JSON.stringify(p))
    if(y!==null)assert.ok(Math.abs(h-y)<.62,nombre+': salto de '+(h-y).toFixed(2)+' en '+[x.toFixed(1),z.toFixed(1)])
    sube+=y===null?0:h-y;y=h
   }
  }
  return +sube.toFixed(1)
 }
 const sube=andar('Portería a la plazoleta',[[2527.5,8844],[2540,8840.9],[2551,8838],[2564,8832.8],[2578.2,8826.6],[2580.8,8829.6],[2579.9,8832],[2579.8,8838],[2574.4,8841],[2575,8849]])
 assert.ok(sube>13,'La Calle 12 sube '+sube)
 andar('Pórtico del Edificio A',[[2575,8849],[2579,8856.8],[2586.8,8853.6]])
 andar('Plazoleta sur',[[2575,8849],[2575.6,8872],[2571.8,8887],[2568,8898],[2567,8913],[2578,8930]])
 andar('Costado del E',[[2533,8898.4],[2555,8906.8],[2566,8909]])
 assert.ok(andar('Camino a la Circunvalar',[[2578.4,8827],[2601.6,8818],[2602,8815.2],[2604,8811],[2616,8808.7],[2635.3,8809.1],[2653.2,8802.6],[2664,8797]])>16)
 andar('Paso al G',[[2584.6,8820],[2585,8815.4],[2571.8,8782]])
 assert.ok(andar('Circunvalar a la plazoleta alta',[[2596,8596.6],[2611.6,8611],[2612.4,8612.4],[2612.4,8638.6],[2620,8638],[2622,8614],[2629,8613],[2635.8,8611],[2635.8,8604.6]])>13)
 assert.ok(Math.abs(andar('Del zaguán del Rosario al patio',[[1873,8580],[1872,8595],[1867,8604]]))<2)
 // Las casas de La Candelaria existen: el tejido y las casas por barrio no se ceden el lote el uno al otro.
 {let tejas=0;const g=await construirSector('9_36',0);g.traverse(o=>{if(o.isMesh)tejas+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3});assert.ok(tejas>14000,'Lotes vacíos en La Candelaria: '+tejas)}
 assert.equal(uni.pisoMuelle(2519,8849),null)
 console.log(JSON.stringify(cuentas),'sube',sube)
}finally{globalThis.fetch=fetchReal}
