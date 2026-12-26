// Paredes invisibles y muros que se atraviesan, en toda la ciudad.
//
//   node source/auditar_paredes.mjs [salida.json] [--celdas i_j,i_j]
//
// Tres listas: (a) choca y no se ve, (b) se ve como muro y no choca, (c) gradas por las
// que la persona se hunde, flota o queda frenada (auditar_gradas.mjs).
// Corre en cuatro procesos, por franjas de columnas.
import {spawn} from 'node:child_process'
import {mkdtempSync,readFileSync,readdirSync,rmSync,statSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
const args=process.argv.slice(2),sacar=n=>{const i=args.indexOf(n);return i<0?null:args.splice(i,2)[1]}
const franja=sacar('--franja'),solo=sacar('--celdas'),destino=args[0]
const {abs,floor,hypot,max,min}=Math
const ids=[],peso=f=>statSync(new URL('../dist/'+f,import.meta.url),{throwIfNoEntry:false})?.size??0
for(const c of ['','norte/','urbana/'])for(const f of readdirSync(new URL('../dist/ciudad/'+c,import.meta.url)))if(/^-?\d+_-?\d+\.bin$/.test(f)){const id=f.slice(0,-4);ids.push([...id.split('_').map(Number),peso('ciudad/'+c+f)+peso('edificios/'+f)/3+4000])}
const todas=[...new Map(ids.map(q=>[q[0]+'_'+q[1],q])).values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1])
if(!franja&&!solo){
 const carpeta=mkdtempSync(join(tmpdir(),'paredes-')),n=4,total=todas.reduce((s,q)=>s+q[2],0),t=performance.now()
 // Franjas de columnas con trabajo parecido: lo que pesan los datos de cada cuadra.
 const corte=k=>{let s=0;for(const q of todas)if((s+=q[2])>=total*k/n)return q[0];return Infinity}
 try{
  const partes=await Promise.all(Array.from({length:n},(_,k)=>new Promise((si,no)=>{
   const a=k?corte(k):-Infinity,b=k===n-1?Infinity:corte(k+1)-1,f=join(carpeta,k+'.json')
   spawn(process.execPath,['--max-old-space-size=3000',fileURLToPath(import.meta.url),f,'--franja',(k?a:-9999)+','+(k===n-1?9999:b)],{stdio:['ignore','inherit','inherit']})
    .on('exit',c=>c?no(Error('Falló la franja '+k)):si(JSON.parse(readFileSync(f))))
  })))
  const r={a:partes.flatMap(p=>p.a),b:partes.flatMap(p=>p.b),c:partes.flatMap(p=>p.c),tramos:partes.reduce((s,p)=>s+p.tramos,0),fallas:partes.flatMap(p=>p.fallas)}
  r.a.sort((p,q)=>q.largo-p.largo);r.b.sort((p,q)=>q.largo-p.largo)
  if(destino)writeFileSync(destino,JSON.stringify(r))
  const cuenta=l=>Object.entries(Object.groupBy(l,q=>q.lugar)).map(([k,v])=>k+' '+v.length).join(', ')
  console.log({segundos:Math.round((performance.now()-t)/1000),procesador:partes.map(p=>p.cpu),cuadras:todas.length,chocaSinVerse:cuenta(r.a),seVeSinChocar:cuenta(r.b),gradas:r.tramos+' tramos: '+Object.entries(Object.groupBy(r.c,q=>q.falla)).map(([k,v])=>k+' '+v.length).join(', '),fallas:r.fallas.length})
 }finally{rmSync(carpeta,{recursive:true,force:true})}
}else{
 const M=await import('./auditar_paredes_mundo.mjs'),{espacio}=M
 const {revisarGradas}=await import('./auditar_gradas.mjs')
 const {chocaPilar}=await import('../dist/apoyos.js'),{bloqueoTM}=await import('../dist/pisoTM.js'),{tocaDefensa}=await import('../dist/medianaNorte.js')
 const choca=(x,z,r)=>espacio.bloqueoFijo(x,z,r,0,false)||chocaPilar(x,z,r,0)||bloqueoTM(x,z,r)||tocaDefensa(x,z,r)
 const [desde,hasta]=franja?franja.split(',').map(Number):[-9999,9999],pedidas=solo&&new Set(solo.split(','))
 const juntas=pedidas&&new Set([...pedidas].flatMap(c=>{const [i,j]=c.split('_').map(Number);return [-1,0,1].flatMap(a=>[-1,0,1].map(b=>(i+a)+'_'+(j+b)))}))
 const mias=todas.filter(([i,j])=>juntas?juntas.has(i+'_'+j):i>=desde-1&&i<=hasta+1),columnas=new Map(),a=[],b=[],c=[]
 let tramos=0
 // ¿Se llega a pie desde una calzada? De a metro, hasta novecientos pasos: un patio cerrado se agota antes.
 const llega=(x,z)=>{
  const visto=new Set(),cola=[[floor(x),floor(z)]],pasa=(i,j)=>!choca(i+.5,j+.5,.3)
  if(!pasa(...cola[0])){cola.length=0;for(const [e,f] of [[1,0],[-1,0],[0,1],[0,-1]])if(pasa(floor(x)+e,floor(z)+f))cola.push([floor(x)+e,floor(z)+f])}
  for(const [i,j] of cola)visto.add(i*65536+j)
  for(let k=0;k<cola.length&&k<900;k++){
   const [i,j]=cola[k];if(espacio.calleCercana(i+.5,j+.5)[0]<0)return true
   for(const [e,f] of [[1,0],[-1,0],[0,1],[0,-1]]){const w=(i+e)*65536+j+f;if(!visto.has(w)){visto.add(w);if(pasa(i+e,j+f))cola.push([i+e,j+f])}}
  }
  return cola.length>=900
 }
 // espacio.js guarda la caja y las esquinas de cada polígono seguidas en el arreglo de su cuadra.
 function* ladosDe({lados:p,desde,hasta}){for(let k=desde+4,j=hasta-2;k<hasta;j=k,k+=2)yield {x:p[k],z:p[k+1],dx:p[j]-p[k],dz:p[j+1]-p[k+1]}}
 const nucleo=(x,z)=>x>=-99&&x<=104&&z>=-237&&z<=8 // barrio.js dibuja y choca aparte
 function revisar(q){
  // (a) Bordes de cada sólido con espacio libre al lado y nada dibujado a un metro.
  const c=espacio.celdas.get(q.i*256+q.j),vistos=new Set(c.objetos)
  for(const o of vistos){
   if(!o.lados||o.agua||o.nivel)continue
   let largo=0,total=0,X=0,Z=0,mejor=-1,donde='adentro',fuera=null,via=99
   for(const s of ladosDe(o)){
    const l=hypot(s.dx,s.dz);if(l<.05)continue
    const n=max(1,Math.round(l/.5)),u=s.dx/l,v=s.dz/l
    for(let k=0;k<n;k++){
     const x=s.x+s.dx*(k+.5)/n,z=s.z+s.dz*(k+.5)/n;total+=l/n
     if(nucleo(x,z))continue
     if(M.algoCerca(x,z,1))continue
     const lado=[1,-1].find(e=>!choca(x-e*v*.45,z+e*u*.45,.29));if(!lado)continue
     largo+=l/n
     via=min(via,espacio.calleCercana(x,z)[0])
     const w=M.lugar(x,z),p=w==='calzada'?2:w==='andén'?1:0
     if(p>mejor){mejor=p;X=x;Z=z;donde=w;fuera=[x-lado*v*.6,z+lado*u*.6]}
    }
   }
   if(largo>=1.5&&llega(...fuera))a.push({id:q.id,via:+via.toFixed(1),x:+X.toFixed(1),z:+Z.toFixed(1),largo:+largo.toFixed(1),total:+total.toFixed(1),caja:[...o.lados.subarray(o.desde,o.desde+4)].map(v=>+v.toFixed(1)),lugar:donde,predio:q.d[1].find(p=>2*p[3].length===o.hasta-o.desde-4&&p[3][0][0]===o.lados[o.desde+4]&&p[3][0][1]===o.lados[o.desde+5])?.[0]??0,bajo:!!o.bajo})
  }
  // (b) Lo dibujado de la rodilla a la cabeza por donde el cuerpo pasa.
  const libres=new Map()
  for(const [x0,z0,x1,z1,m,k] of q.muros){
   if(k!==3)continue
   const n=max(1,Math.ceil(hypot(x1-x0,z1-z0)/.4))
   for(let t=0;t<=n;t++){
    const x=x0+(x1-x0)*t/n,z=z0+(z1-z0)*t/n,k=floor(x/.5)*65536+floor(z/.5)
    if(libres.has(k)||nucleo(x,z)||(M.dibujado(x,z)&6)!==6||m==='mata'||choca(x,z,.6))continue
    libres.set(k,[x,z,m])
   }
  }
  for(const [k0,p0] of libres){
   const grupo=[p0],cola=[k0];libres.delete(k0)
   while(cola.length){const k=cola.pop();for(let e=-2;e<=2;e++)for(let f=-2;f<=2;f++){const w=k+e*65536+f,p=libres.get(w);if(p){libres.delete(w);grupo.push(p);cola.push(w)}}}
   const xs=grupo.map(p=>p[0]),zs=grupo.map(p=>p[1]),caja=[min(...xs),min(...zs),max(...xs),max(...zs)],largo=hypot(caja[2]-caja[0],caja[3]-caja[1])
   if(largo<2||grupo.length<5)continue
   if(!llega(grupo[0][0],grupo[0][1])&&!llega(...grupo.at(-1)))continue
   const w=grupo.map(p=>M.lugar(p[0],p[1])),mat={};for(const p of grupo)mat[p[2]]=(mat[p[2]]??0)+1
   const k=max(0,w.indexOf('calzada')<0?w.indexOf('andén'):w.indexOf('calzada'))
   b.push({id:q.id,via:+min(...grupo.map(p=>espacio.calleCercana(p[0],p[1])[0])).toFixed(1),x:+grupo[k][0].toFixed(1),z:+grupo[k][1].toFixed(1),largo:+largo.toFixed(1),puntos:grupo.length,caja:caja.map(v=>+v.toFixed(1)),lugar:w[k],mat:Object.entries(mat).sort((a,b)=>b[1]-a[1]).slice(0,3).map(e=>e[0]).join(',')})
  }
 }
 const ks=[...new Set(mias.map(q=>q[0]))],listo=i=>{for(const q of columnas.get(i)??[]){if(i>=desde&&i<=hasta&&(!pedidas||pedidas.has(q.id))){revisar(q);tramos+=revisarGradas(q,g=>c.push(g))};q.muros=q.planos=null}}
 let previa=null
 for(const i of ks){
  const l=[];columnas.set(i,l)
  for(const [,j] of mias.filter(q=>q[0]===i)){const q=await M.armar(i,j);espacio.registrar(q.id,q.d);M.tramar(q.muros);l.push(q)}
  if(previa!==null){listo(previa);for(const q of columnas.get(previa-1)??[])espacio.retirar(q.id);columnas.delete(previa-1);M.olvidar(previa)}
  previa=i
 }
 if(previa!==null)listo(previa)
 const r={a,b,c,tramos,fallas:[...M.fallas],cpu:Math.round((process.cpuUsage().user+process.cpuUsage().system)/1e6)}
 if(destino)writeFileSync(destino,JSON.stringify(r));else console.log(JSON.stringify(r,null,1))
 process.exit()
}
