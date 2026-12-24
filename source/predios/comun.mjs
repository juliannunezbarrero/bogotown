// Construye un predio sobre las celdas del juego con sus mecanismos nativos, a partir de polígonos
// en metros del juego. Reutilizable por cualquier lote: prado, bosque, cancha y pisos con apellido
// (asfalto, tierra o recebo: zona [5, puntos, piso], ver pisosPredio en dist/ciudad.js).
// Idempotente: lo que pone queda en datos/aplicado_<nombre>.json y al repetir quita sólo eso.
//  nombre      registro
//  prados, bosques, canchas   listas de polígonos
//  pisos       [[piso, polígono]] o [[piso, {linea, ancho}]]
//  edificios   [[pisos, uso, polígono]] que Catastro no trae
//  sitio       cobertura_<sitio>.json (source/parques/cobertura.mjs --oscuro 50): copas sueltas del prado
//  antejardin  [[polilínea, ancho]]: pasto afuera de la cerca hasta el andén (6 m desde la calzada)
//  calle       polilíneas del borde que se ve desde la calle: allí el bosque va tupido
//  tope        máximo de árboles por celda contando los que ya había
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {RAIZ,Rejilla,leerCelda,escribirCelda,sustituir,caja,celdaDe,leerCobertura,azar,area} from '../parques/comun.mjs'
const dm=r=>r.map(([x,z])=>[Math.round(x*10),Math.round(z*10)])
const metros=r=>r.map(([x,z])=>[x/10,z/10])
export function dentro(p,x,z){
 let ok=false
 for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>z)!==(p[j][1]>z)&&x<(p[j][0]-p[i][0])*(z-p[i][1])/(p[j][1]-p[i][1])+p[i][0])ok=!ok
 return ok
}
export function distancia(l,x,z){
 let d=Infinity
 for(let k=1;k<l.length;k++){const [a,b]=l[k-1],u=l[k][0]-a,v=l[k][1]-b,t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));d=Math.min(d,Math.hypot(x-a-t*u,z-b-t*v))}
 return d
}
// Una franja se reparte en cuadriláteros por tramo unidos en la bisectriz.
export function franja({linea:l,ancho}){
 const w=ancho/2,n=l.map((p,k)=>{
  const a=l[Math.max(0,k-1)],b=l[Math.min(l.length-1,k+1)],m=Math.hypot(b[0]-a[0],b[1]-a[1])
  return [-(b[1]-a[1])/m*w,(b[0]-a[0])/m*w]
 })
 return [...l.map((p,k)=>[p[0]+n[k][0],p[1]+n[k][1]]),...l.map((p,k)=>[p[0]-n[k][0],p[1]-n[k][1]]).reverse()]
}
// Recorte de Sutherland-Hodgman contra la caja de la celda; en decímetros, sin puntos repetidos.
export function recortar(r,id){
 const [X,Z]=caja(id);let p=r
 for(const [e,s,lim] of [[0,1,X],[0,-1,-X-256],[1,1,Z],[1,-1,-Z-256]]){
  const q=[]
  for(let k=0;k<p.length;k++){
   const a=p[(k+p.length-1)%p.length],b=p[k],da=a[e]*s-lim,db=b[e]*s-lim
   if(da>=0!==db>=0){const t=da/(da-db);q.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}
   if(db>=0)q.push(b)
  }
  p=q;if(p.length<3)return null
 }
 const s=dm(p).filter((q,k,l)=>{const a=l[(k+l.length-1)%l.length];return a[0]!==q[0]||a[1]!==q[1]})
 return s.length>2&&Math.abs(area(s))>400?s:null
}
// Los cerramientos salen de los mismos puntos: un solo trazado para el prado y para la cerca.
export function cerrarPredio(nombre,datos){
 const f=RAIZ+'source/predios/cerramientos/'+nombre+'.json',t=JSON.stringify({predio:nombre,...datos},null,1).replace(/\[\s+(-?[\d.]+),\s+(-?[\d.]+)\s+\]/g,'[$1,$2]')+'\n'
 if(!existsSync(f)||readFileSync(f,'utf8')!==t)writeFileSync(f,t)
}
export function construirPredio(o){
 const registro=RAIZ+'source/predios/datos/aplicado_'+o.nombre+'.json'
 const anterior=existsSync(registro)?JSON.parse(readFileSync(registro,'utf8')):{}
 const pisos=(o.pisos??[]).map(([t,p])=>[t,Array.isArray(p)?p:franja(p)])
 const formas=[...(o.prados??[]).map(p=>[1,p]),...(o.bosques??[]).map(p=>[2,p]),...(o.canchas??[]).map(p=>[4,p]),...pisos.map(([t,p])=>[5,p,t])]
 const edificios=(o.edificios??[]).map(([h,uso,r],k)=>[o.serie+k,h,uso,area(r)>0?r:[...r].reverse()])
 const celdas=new Set(Object.keys(anterior))
 for(const [,p] of [...formas,...edificios.map(e=>[0,e[3]])]){
  const x=p.map(q=>q[0]),z=p.map(q=>q[1])
  for(let i=Math.floor((Math.min(...x)+128)/256);i<=Math.floor((Math.max(...x)+128)/256);i++)
   for(let j=Math.floor((Math.min(...z)+243)/256);j<=Math.floor((Math.max(...z)+243)/256);j++)celdas.add(i+'_'+j)
 }
 const base={},libre=[]
 const orden=[...celdas].filter(leerCelda).sort()
 const cob=o.sitio&&leerCobertura(o.sitio),R=new Rejilla(cob?cob.celdas:orden,1),ocupado=R.nueva()
 const tapar=k=>ocupado.g[k]=1
 for(const id of orden){
  const d=base[id]=sustituir(leerCelda(id),anterior[id]&&{zonas:[],arboles:[],...anterior[id]},{zonas:[],arboles:[]})
  const propios=new Set((anterior[id]?.edificios??[]).map(e=>e[0]));d[1]=d[1].filter(e=>!propios.has(e[0]))
  for(const v of d[0])ocupado.banda(metros(v[3]),v[0]/100+4.5,tapar)
  for(const e of d[1])if(e[3]?.length>2){ocupado.poligono([metros(e[3])],tapar);ocupado.banda(metros([...e[3],e[3][0]]),2,tapar)}
  for(const [t,r] of d[2])if(t>=6)ocupado.banda(metros(r),t>=9?5:3,tapar);else if(t===3||t===4)ocupado.poligono([metros(r)],tapar)
 }
 for(const [,p] of pisos){ocupado.poligono([p],tapar);ocupado.banda([...p,p[0]],1.4,tapar)}
 for(const p of o.canchas??[])ocupado.poligono([p],tapar)
 for(const e of edificios){ocupado.poligono([e[3]],tapar);ocupado.banda([...e[3],e[3][0]],2.5,tapar)}
 // Franja verde entre la cerca y el andén, sin pisar vías, andenes ni senderos.
 const verde=R.nueva()
 for(const [l,w] of o.antejardin??[])verde.banda(l,w,k=>verde.g[k]=1)
 if(o.antejardin)for(const id of orden){
  const quitar=k=>verde.g[k]=0
  for(const v of base[id][0])verde.banda(metros(v[3]),v[0]/100+6,quitar)
  for(const [t,r] of base[id][2])if(t>=6)verde.banda(metros(r),t>=9?4:2.2,quitar)
  for(const e of base[id][1])if(e[3]?.length>2)verde.poligono([metros(e[3])],quitar)
 }
 if(o.antejardin)verde.abrir(1)
 const nuevo={}
 for(const id of orden){
  const zonas=[]
  for(const [t,p,piso] of formas){const r=recortar(p,id);if(r)zonas.push(piso?[t,r,piso]:t===1?[t,r,'prado']:[t,r])}
  if(o.antejardin)for(const r of verde.contornos(id,40,.8))zonas.push([1,r,'prado'])
  // Un edificio vive entero en la celda de su centro, como los de Catastro.
  const mios=edificios.filter(e=>celdaDe(e[3].reduce((s,p)=>s+p[0],0)/e[3].length,e[3].reduce((s,p)=>s+p[1],0)/e[3].length)===id)
   .map(([s,h,uso,r])=>[s,h,uso,dm(r),[]])
  nuevo[id]={zonas,arboles:[],edificios:mios}
 }
 // Copas. En los bosques, eucaliptos altos (formato del censo: [x,z,altura,4,2]) tupidos frente a la
 // calle y ralos hacia adentro; en el prado, los árboles sueltos que muestra la imagen.
 if(cob){
  const N=R.W*R.H,copa=R.nueva()
  for(let k=0;k<N;k++)copa.g[k]=cob.clase[k]===2?1:0
  const radio=copa.distancia(),bosque=R.nueva(),prado=R.nueva(),indice=new Map()
  for(const p of o.bosques??[])bosque.poligono([p],k=>bosque.g[k]=1)
  for(const p of o.prados??[])prado.poligono([p],k=>prado.g[k]=1)
  const llave=(x,z)=>Math.floor(x/14)*65536+Math.floor(z/14)
  const cabe=(x,z,s)=>{for(let a=-14;a<=14;a+=14)for(let b=-14;b<=14;b+=14)for(const q of indice.get(llave(x+a,z+b))??[])if(Math.hypot(q[0]-x,q[1]-z)<Math.min(s,q[2]))return false;return true}
  const poner=(x,z,s)=>{const c=llave(x,z);if(!indice.has(c))indice.set(c,[]);indice.get(c).push([x,z,s])}
  for(const id of orden)for(const a of base[id][3])poner(a[0]/10,a[1]/10,4)
  const candidatos=[]
  for(let k=0;k<N;k++){
   if(ocupado.g[k]||!prado.g[k]&&!bosque.g[k]||!copa.g[k]&&!bosque.g[k])continue
   const [x,z]=R.centro(k),r=azar(Math.round(x*10)*73856093^Math.round(z*10)*19349663),q=r()
   if(bosque.g[k]){const d=Math.min(...(o.calle??[]).map(l=>distancia(l,x,z)));if(d<1.6)continue;candidatos.push([d<14?4.4:d<34?7:12.5,d<14?q:d<34?1+q:2+q,x,z,r,true])}
   else if(radio[k]>=2)candidatos.push([Math.min(9,Math.max(4.5,radio[k]*2)),3-Math.min(9,radio[k])/10+q*.01,x,z,r,false])
  }
  candidatos.sort((a,b)=>a[1]-b[1]||a[2]-b[2]||a[3]-b[3])
  for(const [s,,x,z,r,denso] of candidatos){
   const id=celdaDe(x,z);if(!nuevo[id]||base[id][3].length+nuevo[id].arboles.length>=(o.tope??420)||!cabe(x,z,s))continue
   poner(x,z,s)
   nuevo[id].arboles.push(denso?[Math.round(x*10),Math.round(z*10),Math.round(15+r()*8),4,2]:[Math.round(x*10),Math.round(z*10),Math.round(Math.min(13,5+s*.6+r()*2)),Math.floor(r()*3)])
  }
 }
 const resumen={}
 for(const id of orden){
  const d=sustituir(base[id],null,nuevo[id]);d[1].push(...nuevo[id].edificios)
  const cambio=escribirCelda(id,d),pasto=nuevo[id].zonas
  resumen[id]={prado:pasto.filter(z=>z[0]===1).length,bosque:pasto.filter(z=>z[0]===2).length,pisos:pasto.filter(z=>z[0]===5).length,edificios:nuevo[id].edificios.length,arboles:nuevo[id].arboles.length,total:d[3].length,cambio}
 }
 const texto=JSON.stringify(nuevo)
 if(!existsSync(registro)||readFileSync(registro,'utf8')!==texto)writeFileSync(registro,texto)
 return resumen
}
