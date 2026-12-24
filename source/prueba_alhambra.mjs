// La Alhambra, Malibú y El Batán: cada casa en su predio, techos hacia arriba, muros hacia afuera, nada sobre calzada ni
// andén, puertas y ventanas sobre un muro, y tope de peso por celda.
import assert from 'node:assert/strict'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('./prueba_carga.mjs')
const {cargar,construirSector,mats}=await preparar(false),m=await cargar('alhambra'),datos=await cargar('alhambraDatos')
const {readFile}=await import('node:fs/promises'),{gunzipSync}=await import('node:zlib')
const abrir=async c=>{for(const k of ['urbana/','','norte/'])try{return JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/'+k+c+'.bin',import.meta.url))))}catch{}}
const {hypot,max,min,floor}=Math,seg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
// Vías en una rejilla de 32 m: son miles de puntos por revisar.
const rejilla=new Map(),predios={}
for(let i=-11;i<-4;i++)for(let j=-12;j<-4;j++){const d=await abrir(i+'_'+j);if(!d)continue
 for(const v of d[0]){const l=v[3].map(p=>p.map(q=>q/10));for(let k=1;k<l.length;k++){const [a,b]=[l[k-1],l[k]];for(let x=floor((min(a[0],b[0])-16)/32);x<=floor((max(a[0],b[0])+16)/32);x++)for(let z=floor((min(a[1],b[1])-16)/32);z<=floor((max(a[1],b[1])+16)/32);z++){const c=x+'_'+z;(rejilla.get(c)??rejilla.set(c,[]).get(c)).push([v[0]/100,a,b])}}}
 for(const e of d[1])predios[e[0]]=[i+'_'+j,e]}
const libre=(x,z)=>{let d=99;for(const [w,a,b] of rejilla.get(floor(x/32)+'_'+floor(z/32))??[])d=min(d,seg(x,z,a,b)-w);return d}
let casas=0,edificios=0,cierres=0,entradas=0
for(const c in datos.casas)for(const id in datos.casas[c]){casas++;assert.equal(predios[id]?.[0],c,'predio en otra celda '+id);const [,,,,,,,,,l,r]=datos.casas[c][id];assert.equal(r.length,2*l.length);let a=0;for(let k=0;k<r.length;k+=2){const q=(k+2)%r.length;a+=r[k]*r[q+1]-r[q]*r[k+1]}assert.ok(a>0,'contorno al revés '+id)}
for(const c in datos.edificios)for(const id in datos.edificios[c]){edificios++;assert.equal(predios[id]?.[0],c);assert.ok(!datos.casas[c]?.[id],'predio dos veces '+id)}
assert.ok(casas>1500&&edificios>200,`faltan casas ${casas} o edificios ${edificios}`)
// Las familias vistas en la calle, y la esquina rosada de la Carrera 48.
const uso=new Set(Object.values(datos.casas).flatMap(o=>Object.values(o).map(f=>datos.familias[f[0]])));assert.deepEqual([...uso].sort(),['culata','escalon','hilera','placa'])
assert.ok(Object.values(datos.casas).some(o=>Object.values(o).some(f=>f[3]==='#d795ae')),'falta la esquina rosada')
for(const c of m.celdasAlhambra)m.murosInstitucionales(c,(x,z,w,l,a)=>{cierres++;if(w===2.4){assert.ok(libre(x,z)>3.9,'portería sobre el andén');return}for(const s of [-.5,0,.5]){const X=x+Math.cos(a)*w*s,Z=z+Math.sin(a)*w*s;assert.ok(libre(X,Z)>2.6,`sobre el andén ${c} ${X.toFixed(1)},${Z.toFixed(1)}: ${libre(X,Z).toFixed(2)}`)}})
for(const c in datos.cierres)for(const t of datos.cierres[c])entradas+=t[3]
assert.ok(cierres>1300&&entradas>1000,'pocos cierres '+cierres+' o entradas '+entradas)
for(const c in datos.arboles)for(const [x,z] of datos.arboles[c])assert.ok(libre(x,z)>.5,'árbol en la calzada '+x+','+z)
// Peso frente a la V8.0.65 [lejos, media, cerca].
const antes={'-10_-10':[9975,44300,116131],'-10_-9':[9433,21229,74823],'-10_-8':[10591,20753,71655],'-10_-7':[8625,19758,82307],'-10_-6':[9019,20896,80053],'-9_-10':[8180,15175,68994],'-9_-9':[11812,26484,79287],'-9_-8':[11969,25904,78341],'-9_-7':[8822,20271,63914],'-9_-6':[10572,22364,81676],'-8_-10':[11054,23829,87923],'-8_-9':[11026,27994,74402],'-8_-8':[11349,26559,72089],'-8_-7':[8051,20509,78227],'-8_-6':[12635,28202,74745],'-7_-10':[11106,26442,84670],'-7_-9':[11816,30362,88220],'-7_-8':[11271,26351,68114],'-7_-7':[9730,23367,79396],'-7_-6':[12340,26716,81333],'-6_-10':[17732,26879,71676],'-6_-9':[17632,32488,86535],'-6_-8':[12552,24064,75083],'-6_-7':[9552,22406,73431],'-6_-6':[10773,24505,74279]}
let peor=[-1,-1,-1]
for(const c in antes)for(const n of [0,1,2]){let t=0;(await construirSector(c,n)).traverse(o=>{if(o.isMesh)t+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)});const r=t/antes[c][n]-1;peor[n]=max(peor[n],r);assert.ok(r<=(n===2?.2:.02),`${c} se pasó del tope a nivel ${n}: ${t}`)}
// Cancha de polvo: sin paños opacos de pie que tapen las líneas, y con las líneas por encima del piso.
{const altas=[],b={face:(q,p)=>{if(q==='solid'&&p.every(([x,,z])=>{const s=((x+1711.4)*17.6-(z+1669.1)*5.2)/337,t=((x+1711.4)*-10.2-(z+1669.1)*34.3)/1281;return s>.05&&s<.95&&t>.05&&t<.95}))altas.push(p)},box(){},rod(){}};for(const _ of m.dibujar(b,{id:'-7_-6'},2,null,()=>0,await import('../dist/three.module.min.js'),mats));assert.ok(altas.length>20&&altas.every(p=>Math.max(...p.map(v=>v[1]))<.5),'algo opaco sobre la cancha')}
const {conjuntoDe}=await cargar('sedes');for(const c of ['-8_-6','-8_-8','-9_-9'])assert.ok(conjuntoDe(c)?.some(g=>g.mod===m||g.mod.celdasAlhambra),'el juego no arma el barrio en '+c)
// Caras: el juego no dibuja la espalda. Todo tejado mira hacia arriba y toda fachada, fuera de su huella.
const T=await import('../dist/three.module.min.js')
for(const c of ['-8_-6','-8_-8','-9_-9','-7_-9'])for(const n of [1,2]){
 const caras=[],b={face:(q,p)=>{assert.ok(p.length<5&&p.flat().every(Number.isFinite),'cara mala en '+c);caras.push([q,p])},box(){},rod(){}}
 for(const _ of m.dibujar(b,{id:c},n,null,()=>0,T,mats));
 const huellas=Object.values(datos.casas[c]).map(f=>{const [i,j]=c.split('_').map(Number),d=f[10],r=[];for(let k=0;k<d.length;k+=2)r.push([i*256+d[k]/10,j*256-115+d[k+1]/10]);return r})
 const dentro=(r,x,z)=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++)if((r[i][1]>z)!==(r[j][1]>z)&&x<(r[j][0]-r[i][0])*(z-r[i][1])/(r[j][1]-r[i][1])+r[i][0])d=!d;return d}
 let techos=0,fachadas=0,malas=0
 for(const [q,p] of caras){
  const [A,B,C]=p.map(v=>new T.Vector3(...v)),N=B.clone().sub(A).cross(C.clone().sub(A));if(N.length()<1e-4)continue;N.normalize()
  if(p.length===3&&!/urbano/.test(q)&&q!=='ladrilloFoto'&&q!=='concretoFoto'&&q!=='solid'){techos++;assert.ok(N.y>.5,'techo al revés en '+c);continue}
  if(q!=='urbano'||Math.abs(N.y)>.1)continue
  const x=(p[0][0]+p[2][0])/2,z=(p[0][2]+p[2][2])/2,en=k=>huellas.some(r=>dentro(r,x+N.x*k,z+N.z*k));fachadas++;if(en(.3)&&!en(-.3))malas++
 }
 assert.ok(techos>150&&(n===2||fachadas>150&&malas<=fachadas*.07),`${c}: ${techos} techos, ${fachadas} fachadas, ${malas} al revés`)
}
console.log(casas,'casas,',edificios,'edificios,',cierres,'cierres con choque,',entradas,'entradas; peor celda',peor.map(v=>(v*100).toFixed(1)+' %').join(' / '));process.exit(0)
