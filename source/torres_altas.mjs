// Torres de 100 m o más para el horizonte (dist/torresAltasDatos.js).
//   node source/torres_altas.mjs medir puntos.txt x,z x,z ...   recorre esos sitios en Chrome
//   node source/torres_altas.mjs formar puntos.txt [más.txt]    agrupa y escribe los datos
// Se mide lo que el juego dibuja de cerca, no los pisos del catastro: ése da torres
// que no existen y se queda corto con Atrio, Bacatá y Colpatria. Cada punto es
// x_z_altura_r,g,b. Un sitio que cae dentro de un edificio se intenta alrededor.
import {spawn} from 'node:child_process'
import {createServer} from 'node:http'
import {readFile,writeFile} from 'node:fs/promises'
import {mkdtempSync,rmSync,readFileSync,writeFileSync,readdirSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {tmpdir} from 'node:os'
import {extname,join,resolve,sep} from 'node:path'
import {fileURLToPath} from 'node:url'
const dist=fileURLToPath(new URL('../dist/',import.meta.url))
const [orden,...resto]=process.argv.slice(2)
if(orden==='medir')await medir(resto[0],resto.slice(1).map(s=>s.split(',').map(Number)))
else if(orden==='formar')formar(resto)
else console.log('Uso: medir puntos.txt x,z ... | formar puntos.txt ...')

async function medir(salida,sitios){
 let juego=await readFile(join(dist,'juego.js'),'utf8')
 const marca='function tick(now){'
 if(juego.split(marca).length!==2)throw Error('No se reconoce el bucle')
 juego=juego.replace(marca,'globalThis.__g={p,scene,viajar,altura}\n'+marca)
 const tipos={'.js':'text/javascript','.json':'application/json','.html':'text/html','.css':'text/css','.webp':'image/webp','.wasm':'application/wasm'}
 const servidor=createServer(async(q,r)=>{try{let u=decodeURIComponent(new URL(q.url,'http://x').pathname);if(u.endsWith('/'))u+='index.html'
  const archivo=resolve(dist,'.'+u)
  if(!archivo.startsWith(resolve(dist)+sep)){r.writeHead(404);r.end();return}
  const d=u==='/juego.js'?Buffer.from(juego):await readFile(archivo);r.writeHead(200,{'content-type':tipos[extname(u)]||'application/octet-stream'});r.end(d)}catch{r.writeHead(404);r.end()}}).listen(0,'127.0.0.1')
 await new Promise(r=>servidor.once('listening',r))
 const sleep=ms=>new Promise(r=>setTimeout(r,ms)),cdp=20000+Math.floor(Math.random()*20000),perfil=mkdtempSync(tmpdir()+'/torres-')
 const chrome=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--remote-debugging-port='+cdp,'--user-data-dir='+perfil,'--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--mute-audio','--window-size=1280,720','--no-first-run','about:blank'],{stdio:'ignore'})
 try{
  let info;for(let i=0;i<60;i++){await sleep(500);try{info=await(await fetch(`http://127.0.0.1:${cdp}/json`)).json();if(info.find(t=>t.type==='page'))break}catch{}}
  const ws=new WebSocket(info.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r)
  let id=0;const espera=new Map();ws.onmessage=e=>{const m=JSON.parse(e.data);espera.get(m.id)?.(m);espera.delete(m.id)}
  const send=(method,params={})=>new Promise(r=>{const i=++id;espera.set(i,r);ws.send(JSON.stringify({id:i,method,params}))})
  const ev=async e=>(await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true})).result?.result?.value
  await send('Page.enable');await send('Page.navigate',{url:`http://127.0.0.1:${servidor.address().port}/`})
  for(let i=0;i<90;i++){await sleep(1000);if(await ev(`document.querySelector('#loading')?.hidden===true&&!!globalThis.__g`))break}
  const puntos=new Set()
  const escaneo=`((x0,z0)=>{const G=new Map(),alto=new Map();let nm=0;__g.scene.updateMatrixWorld();__g.scene.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||/Cerros|erfil|lejan|horizonte|Panor|cielo|nube/i.test(o.name))return;const p=o.geometry?.attributes?.position;if(!p?.array?.length)return;nm++;const c=o.geometry.attributes.color,mc=o.material?.color,m=o.matrixWorld.elements,id=m[0]===1&&m[5]===1&&m[10]===1&&!m[12]&&!m[13]&&!m[14]
   for(let i=0;i<p.count;i++){let X=p.getX(i),Y=p.getY(i),Z=p.getZ(i);if(!id){const a=X,b=Y,c=Z;X=m[0]*a+m[4]*b+m[8]*c+m[12];Y=m[1]*a+m[5]*b+m[9]*c+m[13];Z=m[2]*a+m[6]*b+m[10]*c+m[14]}
    if(Y<20||Math.abs(X-x0)>420||Math.abs(Z-z0)>420)continue;const h=Y-__g.altura(X,Z);if(h<20)continue
    if(h>=95){const q=Math.floor(X/20)+'_'+Math.floor(Z/20);alto.set(q,Math.max(alto.get(q)||0,h))}
    const k=Math.round(X)+'_'+Math.round(Z)+'_'+Math.round(h/3)*3;if(!G.has(k)){const v=t=>Math.round(255*Math.sqrt(Math.min(1,(c?c['get'+'XYZ'[t]](i):1)*(mc?[mc.r,mc.g,mc.b][t]:1))));G.set(k,v(0)+','+v(1)+','+v(2))}}})
  const r=[];for(const [k,c] of G){const [a,b,h]=k.split('_').map(Number);let ok=false;for(let i=-2;i<3&&!ok;i++)for(let j=-2;j<3;j++)if(alto.has((Math.floor(a/20)+i)+'_'+(Math.floor(b/20)+j))){ok=true;break}
   if(ok)r.push(k+'_'+c)}
  return {n:G.size,alto:alto.size,max:Math.max(0,...alto.values()),nm,r:r.join(' ')}})`
  for(const [x,z] of sitios){
   let ok=false
   for(const [i,j] of [[0,0],[40,0],[-40,0],[0,45],[0,-45],[70,60],[-70,-60],[90,-70],[-90,80]]){
    await ev(`__g.viajar(${x+i},${z+j},0,0,'x')`)
    if(ok=await ev(`Math.hypot(__g.p.x-(${x+i}),__g.p.z-(${z+j}))<20`))break
   }
   if(!ok){console.log('sin llegar a',x,z);continue}
   let r,previo=-1;for(let k=0;k<6;k++){await sleep(k?2200:5000);r=await ev(`${escaneo}(${x},${z})`);if(r&&r.n===previo)break;previo=r?.n}
   console.log(x,z,'más alto',r?.max?.toFixed(1));for(const p of r?.r?r.r.split(' '):[])puntos.add(p)
   await writeFile(salida,[...puntos].join('\n'))
  }
  ws.close()
 }finally{chrome.kill();servidor.close();await sleep(500);try{rmSync(perfil,{recursive:true,force:true})}catch{}}
}

function formar(archivos){
 const D=join(dist,'ciudad/'),ALT=[3.05,3.14,3.54,3.65,3.54,2.94,4.72,4.21]
 const P=new Map();for(const f of archivos)for(const l of readFileSync(f,'utf8').split('\n')){if(!l)continue;const [x,z,h,c]=l.split('_');P.set(x+'_'+z+'_'+h,[+x,+z,+h,...c.split(',').map(Number)])}
 const pts=[...P.values()],cat=[]
 const inn=(r,x,z)=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++)if((r[i][1]>z)!==(r[j][1]>z)&&x<(r[j][0]-r[i][0])*(z-r[i][1])/(r[j][1]-r[i][1])+r[i][0])d=!d;return d}
 for(const [dir,urb] of [['',0],['urbana/',1]])for(const f of readdirSync(D+dir)){if(!/^-?\d+_-?\d+\.bin$/.test(f))continue
  for(const [id,pisos,per,ring] of JSON.parse(gunzipSync(readFileSync(D+dir+f)))[1]){const h=pisos*ALT[per];if(h<98)continue
   const r=ring.map(p=>[p[0]/10,p[1]/10]),xs=r.map(p=>p[0]),zs=r.map(p=>p[1]),b=[Math.min(...xs)-3,Math.max(...xs)+3,Math.min(...zs)-3,Math.max(...zs)+3]
   const c=[(b[0]+b[1])/2,(b[2]+b[3])/2],m=pts.filter(p=>p[2]>=60&&p[0]>b[0]&&p[0]<b[1]&&p[1]>b[2]&&p[1]<b[3]&&(inn(r,p[0],p[1])||r.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<2.5)))
   const M=Math.max(0,...m.map(p=>p[2])),A=Math.abs(r.reduce((s,p,i)=>{const q=r[(i+1)%r.length];return s+p[0]*q[1]-p[1]*q[0]},0)/2)
   cat.push({id:id>>>0,pisos,per,h,M,n:m.length,A,c,r,urb})}}
 cat.sort((a,b)=>b.h-a.h)
 const hull=ps=>{const s=[...new Map(ps.map(p=>[p[0]+'_'+p[1],p])).values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);if(s.length<3)return s;const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);const h=o=>{const r=[];for(const p of o){while(r.length>1&&cr(r.at(-2),r.at(-1),p)<=0)r.pop();r.push(p)}r.pop();return r};return [...h(s),...h(s.reverse())].map(p=>[p[0],p[1]])}
 const area=h=>Math.abs(h.reduce((s,p,i)=>{const q=h[(i+1)%h.length];return s+p[0]*q[1]-p[1]*q[0]},0)/2)
 // Quita vértices que se apartan menos de 1,2 m.
 const simple=h=>{h=[...h];for(;h.length>4;){let m=1.2,k=-1;h.forEach((p,i)=>{const a=h.at(i-1),b=h[(i+1)%h.length],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,d=Math.abs((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]))/l;if(d<m){m=d;k=i}});if(k<0)break;h.splice(k,1)}return h}
 const dentro=(h,x,z,m)=>{let d=true;for(let i=0;i<h.length&&d;i++){const a=h[i],b=h[(i+1)%h.length],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;if(((b[0]-a[0])*(z-a[1])-(b[1]-a[1])*(x-a[0]))/l<-m)d=false}return d}

 const med=a=>a.sort((x,y)=>x-y)[a.length>>1],out=[]
 const sitios=[]
 for(const o of cat){if(o.M<99||o.A<180)continue;sitios.push({id:o.id,per:o.per,pisos:o.pisos,c:o.c,m:pts.filter(p=>inn(o.r,p[0],p[1])||o.r.some((a,i)=>{const b=o.r[(i+1)%o.r.length],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,t=Math.max(0,Math.min(1,((p[0]-a[0])*(b[0]-a[0])+(p[1]-a[1])*(b[1]-a[1]))/l/l));return Math.hypot(p[0]-a[0]-t*(b[0]-a[0]),p[1]-a[1]-t*(b[1]-a[1]))<2}))})}
 // Modeladas a mano que el catastro no trae o trae bajitas.
 for(const [x,z,r,id,per,pisos] of [[1272,6892,24,2220107276,2,45],[1569,6696,17,2220357129,1,30],[528,4023,17,2219173439,2,28],[1801,7098,17,1875690895,1,30],[1574,6594,13,0,2,30]])sitios.push({id,per,pisos,c:[x,z],m:pts.filter(p=>Math.hypot(p[0]-x,p[1]-z)<r)})
 // Bacatá son dos torres sobre una misma huella; la grúa y la tapia no van.
 {const i=sitios.findIndex(s=>s.id===2220615188),b=sitios[i];sitios.splice(i,1,{...b,c:[1926,8004],m:b.m.filter(p=>p[1]>=7985)},{...b,c:[1920,7962],m:b.m.filter(p=>p[1]<7985)})}
 for(let i=sitios.length;i--;)if([1574,528].includes(sitios[i].c[0]))sitios.splice(i,1)
 for(const s of sitios){
  const mios=s.m,top=Math.max(...mios.map(p=>p[2]));let tiers=[],prev=0
  for(let y=top;y>=36;y-=3){const h=hull(mios.filter(p=>p[2]>=y)),a=h.length>2?area(h):0;if(a<14)continue
   if(!tiers.length||a>prev*1.12&&a-prev>16){tiers.push([y,h]);prev=a}else if(a>prev){tiers.at(-1)[1]=h;prev=a}}
  // Un escalón de menos de 5 m entre dos parecidos sobra.
  tiers=tiers.filter((t,i)=>i===tiers.length-1||t[0]-tiers[i+1][0]>=6||area(t[1])<.6*area(tiers[i+1][1]))
  const w=mios.filter(p=>p[2]>40&&p[2]<top-6),col=[3,4,5].map(i=>med(w.map(p=>p[i])))
  out.push({id:s.id,per:s.per,pisos:s.pisos,c:s.c.map(Math.round),top,col,n:mios.length,t:tiers.map(([y,h])=>[y,simple(h)])})}
 out.sort((a,b)=>b.top-a.top)

 // Rasgo: 0 ventanas, 1 vidrio, 2 nervios verticales, 3 vidrio con diagonales rojas.
 const mano={2220111371:[3,0x9db4c2],2220365325:[2,0x3b3d41],2220111366:[0,0x8d9298],2220615188:[1,0xa9bac4],2220107276:[0,0x7d4236],1875690895:[0,0xb58f78]}
 const lista=out.map(o=>{const m=mano[o.id]
  const usa=m??(o.n>200?[1,(o.col[0]<<16|o.col[1]<<8|o.col[2])]:[o.per===2?1:0,null])
  return [o.id,o.per,o.pisos,...o.c,usa[0],usa[1],o.t.map(([y,h])=>[y,h.flatMap(p=>[p[0]-o.c[0],p[1]-o.c[1]])])]})
 const vacias=cat.filter(o=>!o.M).map(o=>o.id)
 writeFileSync(join(dist,'torresAltasDatos.js'),`// Torres de 100 m o más, medidas sobre los modelos que dibuja el juego de cerca.
 // Generado por source/torres_altas.mjs. [predio, perfil, pisos, x, z, rasgo, color,
 // [[cota del techo, [dx,dz,...]],...]] de arriba hacia abajo. Sin color: el del predio.
 // Rasgo: 0 ventanas, 1 vidrio, 2 nervios verticales, 3 vidrio con diagonales rojas.
 export const torres=${JSON.stringify(lista).replace(/\],\[(\d+,\d,\d+,-?\d+,-?\d+,\d,)/g,'],\n[$1')}
 // Predios que el catastro da por torres y de cerca no existen: tampoco van de lejos.
 export const inexistentes=${JSON.stringify(vacias)}
`);console.log('torres',lista.length,'inexistentes',vacias.length)
}
