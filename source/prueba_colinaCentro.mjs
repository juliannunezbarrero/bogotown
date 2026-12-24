// Colina Campestre centro: cada predio en su celda y con un solo modelo, cierres y porterías fuera del andén, puertas
// abiertas, árboles y carros en su sitio, caras y cubiertas hacia afuera, setos a altura real y tope de peso por celda.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('./prueba_carga.mjs')
const {cargar,construirSector}=await preparar(false),m=await cargar('colinaCentro'),comun=await cargar('colina'),D=await cargar('colinaCentroDatos'),sur=await cargar('colinaDatos')
const abrir=async c=>{for(const k of ['urbana/','','norte/'])try{return JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/'+k+c+'.bin',import.meta.url))))}catch{}}
const {hypot,max,min}=Math,seg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
const vias=[],predios={},canchas=[]
for(let i=-17;i<-10;i++)for(let j=-20;j<-15;j++){const d=await abrir(i+'_'+j);if(!d)continue
 for(const v of d[0])if(!/^(Vía|Conector)/.test(v[2])){const l=v[3].map(p=>p.map(q=>q/10));for(let k=1;k<l.length;k++)vias.push([v[0]/100,l[k-1],l[k]])}
 for(const q of d[2])if(q[0]===4)canchas.push(q[1].map(p=>p.map(v=>v/10)))
 for(const e of d[1])predios[e[0]]=[i+'_'+j,e[3].map(p=>p.map(q=>q/10))]}
const libre=(x,z)=>{let d=99;for(const [w,a,b] of vias)if(min(a[0],b[0])-20<x&&max(a[0],b[0])+20>x)d=min(d,seg(x,z,a,b)-w);return d}
const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++)if((r[i][1]>z)!==(r[j][1]>z)&&x<(r[j][0]-r[i][0])*(z-r[i][1])/(r[j][1]-r[i][1])+r[i][0])s=!s;return s}
await construirSector('-14_-18',0)
let torres=0,cierres=0,porterias=0,detalle=0
const deFoto={}
for(const c in D.torres){
 try{const b=await readFile(new URL('../dist/edificios/'+c+'.bin',import.meta.url));deFoto[c]=(b[0]===31?gunzipSync(b):b).toString('latin1')}catch{}
 for(const id in D.torres[c]){
  torres++;const [tipo,op,cuerpos]=D.torres[c][id];assert.equal(predios[id]?.[0],c,'predio en otra celda '+id);assert.ok(comun.tipos[tipo],'sin tipo '+tipo);assert.ok(m.sustituye(+id,c),'no reemplaza '+id)
  assert.ok(!sur.torres[c]?.[id]&&!sur.casas[c]?.[id],'también lo dibuja el sur '+id);assert.ok(!deFoto[c]?.includes('"'+id+'"'),'también tiene modelo de fotos '+id)
  for(const [a,b,r,l] of cuerpos){assert.ok(b>a&&l.length===r.length/2);detalle+=l.filter(q=>q===2).length;for(let i=0;i<r.length;i+=2){const p=predios[id][1];assert.ok(dentro(p,r[i],r[i+1])||p.some((q,k)=>seg(r[i],r[i+1],q,p[(k+1)%p.length])<.7),'fuera de su lote '+id)}}
  for(const t of op.techos??[])assert.ok(dentro(predios[id][1],t[0],t[1])||predios[id][1].some((q,k,p)=>seg(t[0],t[1],q,p[(k+1)%p.length])<1),'cubierta fuera de la casa '+id)
 }
}
assert.ok(torres>=160&&detalle>900,'faltan predios o frentes: '+torres+' '+detalle)
for(const c in D.cierres)for(const [e,x,z,X,Z] of D.cierres[c]){cierres++;const q=comun.estilosCierre[e];assert.ok(q,'cierre sin estilo '+e);assert.ok(!q.s||q.s<=2.4,'seto muy alto '+e)
 for(const t of [0,.5,1]){const a=x+(X-x)*t,g=z+(Z-z)*t;assert.ok(libre(a,g)>2.5,`cierre sobre el andén ${a.toFixed(1)},${g.toFixed(1)}`)}}
for(const c in D.porterias)for(const [,x,z,u,v,caseta] of D.porterias[c]){porterias++
 for(const [a,o] of [[-6,.3],[3,0],[0,-.3],[0,4],...(caseta?[[6.3,1.3],[6.3,3.9]]:[])])assert.ok(libre(x+u*a-v*o,z+v*a+u*o)>2,`portería sobre la vía ${x},${z}`)
 for(const k in D.cierres)for(const [,a,g,A,G] of D.cierres[k])assert.ok(seg(x,z,[a,g],[A,G])>2.4,'portería tapada '+x+','+z)}
for(const c in D.arboles)for(const [x,z] of D.arboles[c])assert.ok(libre(x,z)>.5,'árbol en la calzada '+x+','+z)
for(const c in D.arboles)for(const [x,z] of D.arboles[c])assert.ok(!canchas.some(r=>dentro(r,x,z)),'árbol en la cancha '+x+','+z)
for(const [x,z] of D.cupos){assert.ok(libre(x,z)>2.5,'carro en la calle '+x+','+z);for(const id in predios)assert.ok(!dentro(predios[id][1],x,z),'carro dentro de un edificio '+id+' '+x+','+z)}
assert.ok(cierres>330&&porterias>=25&&D.cupos.length>300)
// Peso frente a la base (Colina sur, 24-dic-2026) [lejos, media, cerca], y cubiertas hacia arriba.
// La -16_-19 se mide con el almacén de almacenesNorte.js ya puesto: sin él era 4185, 10131 y 30294.
const antes=JSON.parse(await readFile(new URL('./colinaCentro/antes.json',import.meta.url))),malas=[];let medio=0
for(const c in antes){
 const r=[];for(const n of [0,1,2]){let t=0;(await construirSector(c,n)).traverse(o=>{if(o.isMesh)t+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)});r.push(Math.round(t));if(t>antes[c][n]*(n===2?1.2:1.02))malas.push(c+' nivel '+n+': '+Math.round(t))}
 if(c==='-15_-18')medio=r[1]
 console.log(c,r.map((t,n)=>antes[c][n]+' → '+t+' ('+((t/antes[c][n]-1)*100).toFixed(1)+' %)').join('  '))
}
// Con el generador común esta cuadra pesaba 26.311 a media distancia: si vuelve a pesar eso, los conjuntos no se están dibujando.
assert.ok(medio<20000,'los conjuntos de -15_-18 no reemplazan las casas genéricas: '+medio)
assert.deepEqual(malas,[],'se pasaron del tope')
console.log(torres,'predios,',cierres,'tramos de cierre,',porterias,'porterías y',D.cupos.length,'cupos: en su sitio y dentro del peso.');process.exit(0)
