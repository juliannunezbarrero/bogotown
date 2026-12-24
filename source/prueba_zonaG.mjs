// node source/prueba_zonaG.mjs: casas, terrazas, avisos y gente de la Zona G (celda 4_11). Menos de 10 s.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
const {T,cargar,limpiar}=await preparar(false)
try{
 const {altura,cargarPagina}=await cargar('relieve');await cargarPagina(1024,2701)
 const {conjuntoDe}=await cargar('sedes'),{prepararSede}=await cargar('sedes'),{abrir}=await cargar('ciudad')
 const leer=async()=>JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/4_11.bin',import.meta.url))))
 globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
 globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
 await prepararSede('4_11').catch(()=>{})
 const grupos=conjuntoDe('4_11')??[],G=grupos.map(g=>g.mod).find(m=>m.puestosG)
 assert.ok(G,'La Zona G no tiene su módulo en la celda 4_11')
 const {casasG}=await cargar('zonaGDatos'),d=abrir(await leer(),'4_11'),predios=new Map(d[1].map(p=>[p[0],p]))
 const hypot=Math.hypot,dist=(x,z,[a,b],[c,e])=>{const u=c-a,v=e-b,t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));return hypot(x-a-u*t,z-b-v*t)}
 const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,c]=r[i],[e,g]=r[j];if((c>z)!==(g>z)&&x<(e-a)*(z-c)/(g-c)+a)s=!s}return s}
 const aRing=(r,x,z)=>dentro(r,x,z)?0:Math.min(...r.map((p,i)=>dist(x,z,p,r[(i+1)%r.length])))
 // La calzada, sin el sardinel.
 const enCalzada=(x,z)=>d[0].some(v=>v[3].some((p,i)=>i&&dist(x,z,v[3][i-1],p)<v[0]*.01-.05))
 assert.ok(enCalzada(1000,2661.6)&&!enCalzada(1000,2667),'se reconoce la calzada')
 // Cada predio lo dibuja un solo módulo, y existe.
 const ids=casasG.flatMap(c=>[c.id,...c.junto??[]]);assert.equal(new Set(ids).size,ids.length)
 for(const id of ids){
  assert.ok(predios.has(id),'predio '+id)
  const otros=grupos.filter(g=>g.mod!==G&&g.dibujo!=='x'&&g.mod.sustituye?.(id,'4_11',2)&&!g.mod.leerPieles).map(g=>g.mod)
  assert.ok(otros.every(m=>!m.sectoresChapinero),'predio repetido en chapinero '+id)
 }
 // El cuerpo cae en su lote y la terraza se puede caminar.
 const rects=[];G.murosInstitucionales('4_11',(x,z,a,l,g=0)=>rects.push({x,z,a,l,g}))
 const enRect=(x,z,m=0)=>rects.some(r=>{const u=Math.cos(r.g),v=Math.sin(r.g),X=x-r.x,Z=z-r.z;return Math.abs(X*u+Z*v)<r.a/2+m&&Math.abs(Z*u-X*v)<r.l/2+m})
 for(const c of casasG){
  const [r]=G.huellasNacional(c.id),lotes=[c.id,...c.junto??[]].map(i=>predios.get(i)[3])
  // Las huellas con entrantes se simplifican, sin salir de su lote más de un entrante ni pisar al vecino.
  r.forEach((p,i)=>{const s=Math.min(...lotes.map(q=>aRing(q,...p)));assert.ok(s<(i<2?4.6:12.5),c.n+' se sale '+s.toFixed(1)+' m en la esquina '+i);assert.ok(!enCalzada(...p),c.n+' en la calzada')})
  for(let i=0;i<=16;i++)for(let j=0;j<=16;j++){
   const f=k=>(r[0][k]*(16-i)+r[1][k]*i)/16*(1-j/16)+(r[3][k]*(16-i)+r[2][k]*i)/16*j/16,x=f(0),z=f(1)
   for(const [id,,,q] of d[1])if(id!==c.id&&!c.junto?.includes(id)&&dentro(q,x,z)){const h=Math.min(...q.map((p,i)=>dist(x,z,p,q[(i+1)%q.length])));assert.ok(h<1.35,c.n+' pisa '+id+' '+h.toFixed(1)+' m')}
  }
 }
 for(const r of rects)for(const s of [-1,1])for(const q of [-1,1]){
  const u=Math.cos(r.g),v=Math.sin(r.g),x=r.x+s*r.a/2*u-q*r.l/2*v,z=r.z+s*r.a/2*v+q*r.l/2*u;assert.ok(!enCalzada(x,z),`barrera sobre la calzada en ${x.toFixed(1)},${z.toFixed(1)}`)
 }
 const gente=G.puestosG();assert.ok(gente.length>=40,'gente '+gente.length)
 const cuerpos=casasG.map(c=>[c.n,G.huellasNacional(c.id)[0]])
 for(const [id,x,z,,pose] of gente){
  assert.ok(!enCalzada(x,z),'persona en la calzada '+id);for(const [n,r] of cuerpos)assert.ok(!dentro(r,x,z),pose+' de '+id+' dentro de '+n)
  if(pose==='mesero'||pose==='guardia')assert.ok(!enRect(x,z,.12),pose+' de '+id+' metido en una barrera')
 }
 // Se llega a pie desde el andén hasta la puerta del fondo.
 for(const [n,p] of G.entradasG()){for(let t=0;t<=1;t+=.05){const x=p[0][0]+(p[1][0]-p[0][0])*t,z=p[0][1]+(p[1][1]-p[0][1])*t;assert.ok(!enRect(x,z,.25)&&!cuerpos.some(([,r])=>dentro(r,x,z)),'entrada tapada en '+n)}}
 // Geometría: finita, sin caras de más de cuatro puntos, y nada bajo ni a la altura de un bus sobre la calzada.
 const cuenta=[],avisos=new Set()
 for(const n of [0,1,2]){
  let t=0;const m=new Set(),letras=[],fondos=[]
  const b={face(mat,p,c,uv){assert.ok(p.length===3||p.length===4,mat);assert.ok(p.flat().every(Number.isFinite)&&(!uv||uv.length===2*p.length&&uv.every(Number.isFinite)),mat);t+=p.length-2;m.add(mat)
    if(!['oak','ash','follaje'].includes(mat))for(const [x,y,z] of p)assert.ok(y>4.6||!enCalzada(x,z),`${mat} sobre la calzada en ${x.toFixed(1)},${y.toFixed(1)},${z.toFixed(1)}`)},
   box(){t+=12},rod(mat,c,a,e,r,s,N=7){t+=2*N;m.add(mat)}}
  for(const _ of G.dibujar(b,{id:'4_11'},n,d,altura,T));
  cuenta.push(t);assert.ok(m.size<=10,'materiales '+[...m])
 }
 console.log('triángulos por nivel',cuenta.join(' / '),'· gente',gente.length,'· barreras',rects.length)
 assert.ok(cuenta[0]<2500&&cuenta[1]<16000&&cuenta[2]<62000,'peso '+cuenta)
 console.log('Zona G: '+casasG.length+' casas en su lote, entradas libres y nada sobre la calzada')
}finally{await limpiar?.()}
process.exit(0)
