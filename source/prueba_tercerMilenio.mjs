// node source/prueba_tercerMilenio.mjs
// Parque Tercer Milenio con su relieve y sus celdas de verdad: planta contra la aérea, entradas y ejes por donde se camina,
// árboles y muebles fuera de canchas y calles, gente en su sitio y el peso de cada celda.
import {readFile} from 'node:fs/promises'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('./prueba_carga.mjs')
const {construirSector,limpiar,cargar}=await preparar(false)
const {cargarPagina}=await cargar('relieve'),{conjuntoDe}=await cargar('sedes')
const inicio=performance.now(),fallas=[],falla=(c,t)=>{if(!c)fallas.push(t)}
const dentro=(x,z,r)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[e,f]=r[j];if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c}return c}
// Triángulos por celda en backlog/centro2, sin este trabajo: lejos, media y cerca. De cerca, +20 %; lo demás, +2 %.
const antes={'4_36':[11307,23152,90325],'5_36':[15068,29088,106882],'4_37':[14491,27348,116544],'5_37':[13397,24855,105391]},peso={},d={}
for(let x=900;x<1500;x+=200)for(let z=8900;z<9700;z+=200)await cargarPagina(x,z)
for(const id of Object.keys(antes)){
 peso[id]=[]
 for(const n of [0,1,2]){
  let t=0;const g=await construirSector(id,n,undefined,undefined,Object.assign(()=>{},{despejar:q=>{d[id]=q}}))
  g.traverse(o=>{if(!o.isMesh)return;const p=o.geometry.attributes.position;if(n===2)for(let i=0;i<p.count*3;i+=97)if(!Number.isFinite(p.array[i])){falla(false,'Vértice inválido en '+id);break}t+=(o.geometry.index?o.geometry.index.count:p.count)/3*(o.isInstancedMesh?o.count:1)})
  peso[id].push(Math.round(t));g.traverse(o=>o.geometry?.dispose())
 }
 for(const [n,tope] of [[0,1.02],[1,1.02],[2,1.2]])falla(peso[id][n]<=antes[id][n]*tope,id+' pesa '+peso[id][n]+' en el nivel '+n+', contra '+antes[id][n])
}
const M=await cargar('tercerMilenio').catch(()=>null),D=await cargar('tercerMilenioDatos').catch(()=>null)
falla(M&&Object.keys(antes).every(id=>conjuntoDe(id)?.some(g=>g.mod.lomo)),'El parque no tiene módulo: siguen los prados y senderos genéricos')
if(M&&D){
 const {lindero,canchas,arboles,gradas}=D,todos=Object.keys(antes).flatMap(id=>d[id][1]),muros=[]
 for(const id of Object.keys(antes))for(const {mod} of conjuntoDe(id)??[])mod.murosInstitucionales?.(id,(...r)=>muros.push(r))
 // Cada pieza, en su sitio de la aérea.
 falla(canchas.length===10&&canchas.every(c=>c[3].every(([x,z])=>dentro(x,z,lindero))),'Canchas fuera del parque')
 for(const [nombre,x,z,tipo] of [['campo grande',1257,9294,'futbol'],['baloncesto norte',1111,9291,'basket'],['baloncesto sur',1110,9325,'basket'],['tenis',1091,9468,'tenis']])falla(canchas.some(c=>c[0]===tipo&&dentro(x,z,c[3])),'Falta '+nombre)
 falla(arboles.length>300,'Pocos árboles: '+arboles.length)
 for(const id of Object.keys(antes))for(const [x,z] of d[id][3])if(dentro(x,z,lindero))falla(!canchas.some(c=>dentro(x,z,c[3]))&&M.lomo(x,z)<.3&&!todos.some(p=>dentro(x,z,p[3])),'Árbol mal puesto en '+[x,z])
 const vias=Object.keys(antes).flatMap(id=>d[id][0])
 for(const [x,z] of muros.filter(([x,z])=>dentro(x,z,lindero)))for(const v of vias)for(let i=1;i<v[3].length;i++){const [a,b]=v[3][i-1],[c,e]=v[3][i],u=c-a,w=e-b,t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*w)/(u*u+w*w||1)));falla(Math.hypot(x-a-t*u,z-b-t*w)>v[0]/100,'Mueble sobre '+v[2]+' en '+[x,z].map(Math.round))}
 // Un solo prado: el de la celda. Ningún otro pasto del mapa tapa los pisos.
 for(const id of Object.keys(antes))falla(!d[id][2].some(q=>(q[0]<3||q[0]===4)&&q[2]!=='mapa'&&dentro(...q[1].reduce(([x,z],p)=>[x+p[0]/q[1].length,z+p[1]/q[1].length],[0,0]),lindero)),'Queda prado viejo sobre los pisos en '+id)
 // Se entra por el norte y se llega al resto. La malla del lindero y las de los campos también cierran.
 const paso=.5,x0=990,z0=9095,W=740,H=840,libre=new Uint8Array(W*H),en=(x,z)=>Math.floor((z-z0)/paso)*W+Math.floor((x-x0)/paso)
 libre.fill(1)
 const tapar=(xa,za,xb,zb,f)=>{for(let j=Math.max(0,Math.floor((za-z0)/paso));j<Math.min(H,(zb-z0)/paso);j++)for(let i=Math.max(0,Math.floor((xa-x0)/paso));i<Math.min(W,(xb-x0)/paso);i++)if(libre[j*W+i]&&f(x0+(i+.5)*paso,z0+(j+.5)*paso))libre[j*W+i]=0}
 for(const [X,Z,w,f,a=0] of muros){const q=Math.hypot(w,f)/2+.5,c=Math.cos(a),e=Math.sin(a);tapar(X-q,Z-q,X+q,Z+q,(x,z)=>Math.abs((x-X)*c+(z-Z)*e)<w/2+.25&&Math.abs((z-Z)*c-(x-X)*e)<f/2+.25)}
 for(const p of todos){const X=p[3].map(q=>q[0]),Z=p[3].map(q=>q[1]);tapar(Math.min(...X),Math.min(...Z),Math.max(...X),Math.max(...Z),(x,z)=>dentro(x,z,p[3]))}
 const {porterias=[],tramos=[]}=JSON.parse(await readFile(new URL('predios/cerramientos/tercerMilenio.json',import.meta.url),'utf8'))
 for(const t of tramos){const P=t.cerrado?[...t.puntos,t.puntos[0]]:t.puntos;for(let i=1;i<P.length;i++){const [a,b]=P[i-1],[c,e]=P[i],n=Math.ceil(Math.hypot(c-a,e-b)*6);for(let k=0;k<=n;k++){const x=a+(c-a)*k/n,z=b+(e-b)*k/n;if(!porterias.some(p=>Math.hypot(p.x-x,p.z-z)<p.ancho/2))libre[en(x,z)]=0}}}
 const v=new Uint8Array(W*H),q=[en(1184,9106)];v[q[0]]=1
 while(q.length){const c=q.pop();for(const e of [1,-1,W,-W]){const n=c+e;if(n>=0&&n<W*H&&libre[n]&&!v[n]&&!(e===1&&n%W===0)&&!(e===-1&&c%W===0)){v[n]=1;q.push(n)}}}
 for(const [n,x,z] of [['eje',1172,9250],['Calle 7',1200,9378],['plazoleta sur',1165,9460],['baloncesto',1111,9291],['campo grande',1257,9294],['campo pequeño',1205,9322],['juegos',1110,9140],['patinódromo',1300,9150],['salida a la Décima',1338,9222]])falla(v[en(x,z)],'No se llega a pie a: '+n)
 // Mercado de pulgas: en el andén de afuera, ni en la calzada ni dentro del parque.
 const pulgas=(await cargar('sanVictorinoDatos')).puestosAnden().filter(q=>q[1]>9100);falla(pulgas.length>45,'Pocos tendidos: '+pulgas.length)
 for(const [x,z] of pulgas){falla(!dentro(x,z,lindero)&&!todos.some(p=>dentro(x,z,p[3])),'Tendido adentro en '+[x,z].map(Math.round));for(const v of vias)for(let i=1;i<v[3].length;i++){const [a,b]=v[3][i-1],[c,e]=v[3][i],u=c-a,w=e-b,t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*w)/(u*u+w*w||1)));falla(Math.hypot(x-a-t*u,z-b-t*w)>v[0]/100+.7,'Tendido sobre '+v[2]+' en '+[x,z].map(Math.round))}}
 // El talud se sube: la gradería por hileras de 42 cm y el prado sin escalones.
 const [a]=gradas,zc=(gradas[0][1]+gradas[3][1])/2;let previo=0;for(let x=a[0]-.5;x<1150;x+=.1){const h=M.lomo(x,zc);falla(Math.abs(h-previo)<.45,'Escalón de '+(h-previo).toFixed(2)+' en el talud, x '+x.toFixed(1));previo=h}
 falla(M.lomo(1134.5,zc)>1.9&&M.pisoMuelle(1134.5,zc)>1.95&&M.pisoMuelle(1172,9250)<.1&&M.pisoMuelle(1184,9104)==null,'El talud no levanta o el piso del parque no queda a ras')
 // Bicicrós: lomos de más de medio metro que se suben sin saltos.
 {let alto=0,salto=0,h0=null;for(let x=1206;x<1278;x+=.1){const h=M.lomoBmx(x,9176);if(h0!=null)salto=Math.max(salto,Math.abs(h-h0));h0=h;alto=Math.max(alto,h)}for(let z=9166;z<9222;z+=.5)for(let x=1206;x<1278;x+=.5)alto=Math.max(alto,M.lomoBmx(x,z));falla(alto>.6&&alto<1.4&&salto<.3,'Lomos del bicicrós: '+[alto,salto].map(v=>v.toFixed(2)))}
 for(let z=9250;z<9364;z+=2)falla(M.lomo(1152,z)===0&&M.lomo(1118,z)<.05,'El talud se sale de su sitio')
 // La gente, donde cabe.
 const {genteMilenio}=await cargar('tercerMilenioGente'),gente=genteMilenio(),malos=new Set();falla(gente.length>110,'Poca gente: '+gente.length)
 // Sólo cuentan los muros cercanos: la gente se prueba cada medio metro.
 const cuadros=new Map(),K=(x,z)=>Math.floor(x/12)+','+Math.floor(z/12)
 for(const m of muros)for(const a of [-1,0,1])for(const b of [-1,0,1]){const k=K(m[0]+a*12,m[1]+b*12);if(!cuadros.has(k))cuadros.set(k,[]);cuadros.get(k).push(m)}
 const tropieza=(x,z,r)=>(cuadros.get(K(x,z))??[]).some(([X,Z,w,f,a=0])=>Math.abs((x-X)*Math.cos(a)+(z-Z)*Math.sin(a))<w/2+r&&Math.abs((z-Z)*Math.cos(a)-(x-X)*Math.sin(a))<f/2+r)||todos.some(p=>dentro(x,z,p[3]))
 const sienta=g=>g.clase==='sentado'
 for(const g of gente){const R=g.ruta??[[g.x,g.z]];sale:for(let i=0;i<R.length;i++){const [x,z]=R[Math.max(0,i-1)],[X,Z]=R[i],n=Math.max(1,Math.ceil(Math.hypot(X-x,Z-z)/.5));for(let k=0;k<=n;k++){const u=x+(X-x)*k/n,w=z+(Z-z)*k/n;if(!sienta(g)&&tropieza(u,w,.15)||!dentro(u,w,lindero)){malos.add((g.ruta?'camina':g.clase)+' en '+[u,w].map(e=>e.toFixed(0)));break sale}}}}
 falla(!malos.size,'Gente mal puesta: '+[...malos].slice(0,14).join(' | '))
}
console.log('Triángulos por celda (lejos/media/cerca), antes y ahora:');for(const id of Object.keys(antes))console.log(' ',id,antes[id].join('/'),'→',peso[id].join('/'),[0,1,2].map(n=>(100*(peso[id][n]/antes[id][n]-1)).toFixed(1)+' %').join(' '))
await limpiar()
if(fallas.length){console.error(fallas.length+' fallas:\n- '+[...new Set(fallas)].slice(0,30).join('\n- '));process.exit(1)}
console.log('Tercer Milenio: bien.',(performance.now()-inicio|0)+' ms');process.exit(0)
