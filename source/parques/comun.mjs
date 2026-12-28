// Herramientas compartidas por los guiones de parques que escriben en las celdas del juego.
// Las celdas son JSON comprimido: [vias, edificios, zonas, arboles, bordes, nodos, ...] con
// coordenadas en decímetros. Zonas: [tipo, puntos]; árboles: [x, z, altura, variante].
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
import {fileURLToPath} from 'node:url'
export {aGeo,aJuego} from '../vacios/aerea.mjs'
export const RAIZ=fileURLToPath(new URL('../../',import.meta.url))
const carpetas=['dist/ciudad/urbana/','dist/ciudad/','dist/ciudad/norte/']
export const rutaCelda=id=>carpetas.map(c=>RAIZ+c+id+'.bin').find(existsSync)
export const caja=id=>{const [i,j]=id.split('_').map(Number);return [i*256-128,j*256-243]}
export const celdaDe=(x,z)=>Math.round(x/256)+'_'+Math.floor((z+243)/256)
export function leerCelda(id){
 const r=rutaCelda(id);if(!r)return null
 return JSON.parse(gunzipSync(readFileSync(r)))
}
// Sólo reescribe si cambió el contenido: correr dos veces deja los mismos bytes.
export function escribirCelda(id,d){
 const r=rutaCelda(id),nuevo=JSON.stringify(d)
 if(gunzipSync(readFileSync(r)).toString()===nuevo)return false
 writeFileSync(r,gzipSync(nuevo,{level:9}))
 return true
}
const igual=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
// Quita de la celda lo que un guion añadió antes (registro en datos/) y pone lo nuevo.
// Así el guion es idempotente sin cambiar el formato de las celdas.
export function sustituir(d,anterior,nuevo){
 if(anterior){
  const z=new Set(anterior.zonas.map(v=>JSON.stringify(v))),a=new Set(anterior.arboles.map(v=>JSON.stringify(v)))
  d[2]=d[2].filter(v=>!z.has(JSON.stringify(v)))
  d[3]=d[3].filter(v=>!a.has(JSON.stringify(v)))
 }
 d[2].push(...nuevo.zonas)
 d[3].push(...nuevo.arboles)
 return d
}

// Rejilla de P metros alineada con las celdas (x de X0, z de Z0), para componer máscaras.
export class Rejilla{
 constructor(celdas,P=2){
  const ij=celdas.map(c=>c.split('_').map(Number))
  this.i0=Math.min(...ij.map(c=>c[0]));this.j0=Math.min(...ij.map(c=>c[1]))
  this.i1=Math.max(...ij.map(c=>c[0]));this.j1=Math.max(...ij.map(c=>c[1]))
  this.P=P;this.n=256/P;this.X0=this.i0*256-128;this.Z0=this.j0*256-243
  this.W=(this.i1-this.i0+1)*this.n;this.H=(this.j1-this.j0+1)*this.n
  this.g=new Uint8Array(this.W*this.H)
 }
 nueva(){const r=Object.create(Rejilla.prototype);Object.assign(r,this);r.g=new Uint8Array(this.W*this.H);return r}
 centro(k){const P=this.P;return [this.X0+(k%this.W+.5)*P,this.Z0+(Math.floor(k/this.W)+.5)*P]}
 en(x,z){const u=Math.floor((x-this.X0)/this.P),v=Math.floor((z-this.Z0)/this.P);return u<0||v<0||u>=this.W||v>=this.H?-1:v*this.W+u}
 // Relleno par-impar de anillos en metros (varios anillos = agujeros incluidos).
 poligono(anillos,f){
  const P=this.P;let a=Infinity,b=-Infinity
  for(const r of anillos)for(const [,z] of r){a=Math.min(a,z);b=Math.max(b,z)}
  for(let v=Math.max(0,Math.floor((a-this.Z0)/P));v<=Math.min(this.H-1,Math.floor((b-this.Z0)/P));v++){
   const zc=this.Z0+(v+.5)*P,xs=[]
   for(const r of anillos)for(let k=0,m=r.length-1;k<r.length;m=k++){
    const [x1,z1]=r[k],[x2,z2]=r[m]
    if((z1>zc)!==(z2>zc))xs.push(x1+(zc-z1)*(x2-x1)/(z2-z1))
   }
   xs.sort((p,q)=>p-q)
   for(let k=0;k+1<xs.length;k+=2)for(let u=Math.max(0,Math.ceil((xs[k]-this.X0)/P-.5));u<=Math.min(this.W-1,Math.floor((xs[k+1]-this.X0)/P-.5));u++)f(v*this.W+u)
  }
 }
 banda(linea,radio,f){
  const P=this.P
  for(let k=1;k<linea.length;k++){
   const [x1,z1]=linea[k-1],[x2,z2]=linea[k],dx=x2-x1,dz=z2-z1,l2=dx*dx+dz*dz||1e-9
   const u0=Math.max(0,Math.floor((Math.min(x1,x2)-radio-this.X0)/P)),u1=Math.min(this.W-1,Math.floor((Math.max(x1,x2)+radio-this.X0)/P))
   const v0=Math.max(0,Math.floor((Math.min(z1,z2)-radio-this.Z0)/P)),v1=Math.min(this.H-1,Math.floor((Math.max(z1,z2)+radio-this.Z0)/P))
   for(let v=v0;v<=v1;v++)for(let u=u0;u<=u1;u++){
    const x=this.X0+(u+.5)*P,z=this.Z0+(v+.5)*P,t=Math.max(0,Math.min(1,((x-x1)*dx+(z-z1)*dz)/l2))
    if(Math.hypot(x-x1-t*dx,z-z1-t*dz)<=radio)f(v*this.W+u)
   }
  }
 }
 // Distancia (en píxeles, métrica de ajedrez) de cada píxel con valor a uno sin valor.
 distancia(){
  const {W,H,g}=this,d=new Float32Array(W*H)
  for(let k=0;k<d.length;k++)d[k]=g[k]?1e9:0
  for(let v=0;v<H;v++)for(let u=0;u<W;u++){const k=v*W+u;if(!d[k])continue
   let m=d[k];if(u)m=Math.min(m,d[k-1]+1);if(v)m=Math.min(m,d[k-W]+1);if(u&&v)m=Math.min(m,d[k-W-1]+1);if(v&&u<W-1)m=Math.min(m,d[k-W+1]+1);d[k]=m}
  for(let v=H-1;v>=0;v--)for(let u=W-1;u>=0;u--){const k=v*W+u;if(!d[k])continue
   let m=d[k];if(u<W-1)m=Math.min(m,d[k+1]+1);if(v<H-1)m=Math.min(m,d[k+W]+1);if(u<W-1&&v<H-1)m=Math.min(m,d[k+W+1]+1);if(v<H-1&&u)m=Math.min(m,d[k+W-1]+1);d[k]=m}
  return d
 }
 // Apertura morfológica: borra flecos de menos de 2r+1 píxeles.
 abrir(r=1){this.g=this.dilatar_(this.erosionar_(this.g,r),r);return this}
 cerrar(r=1){this.g=this.erosionar_(this.dilatar_(this.g,r),r);return this}
 erosionar_(g,r){const {W,H}=this,o=new Uint8Array(W*H)
  for(let v=0;v<H;v++)for(let u=0;u<W;u++){let s=1
   for(let b=-r;b<=r&&s;b++)for(let a=-r;a<=r&&s;a++){const x=u+a,y=v+b;if(x<0||y<0||x>=W||y>=H)continue;if(!g[y*W+x])s=0}
   o[v*W+u]=s&&g[v*W+u]}
  return o}
 dilatar_(g,r){const {W,H}=this,o=new Uint8Array(W*H)
  for(let v=0;v<H;v++)for(let u=0;u<W;u++){if(!g[v*W+u])continue
   for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++){const x=u+a,y=v+b;if(x>=0&&y>=0&&x<W&&y<H)o[y*W+x]=1}}
  return o}
 // Contornos exteriores de la máscara dentro de una celda, en decímetros, listos para zonas.
 // Los huecos se rellenan (las zonas no admiten agujeros); lo que haya encima, edificios o
 // vías, se dibuja por encima de la zona.
 contornos(id,minArea=60,tolerancia=1.3){
  const [X,Z]=caja(id),P=this.P,n=this.n
  const u0=(X-this.X0)/P,v0=(Z-this.Z0)/P
  const m=new Uint8Array((n+2)*(n+2)),N=n+2
  for(let v=0;v<n;v++)for(let u=0;u<n;u++)m[(v+1)*N+u+1]=this.g[(v0+v)*this.W+u0+u]?1:0
  const visto=new Uint8Array(N*N),salida=[]
  const dirs=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]]
  for(let k=0;k<N*N;k++){
   if(!m[k]||visto[k])continue
   // Componente 8-conexa.
   const pila=[k],comp=[];visto[k]=1
   while(pila.length){const q=pila.pop();comp.push(q);const u=q%N,v=(q-u)/N
    for(const [a,b] of dirs){const r=(v+b)*N+u+a;if(m[r]&&!visto[r]){visto[r]=1;pila.push(r)}}}
   if(comp.length*P*P<minArea)continue
   // Rastreo de Moore desde el píxel más arriba a la izquierda (k es el primero en orden).
   const inicio=k,anillo=[];let actual=inicio,atras=6,pasos=0
   const deDonde=4 // se entra desde la izquierda
   let d=deDonde
   do{
    const u=actual%N,v=(actual-u)/N;anillo.push([u,v])
    let hallado=-1
    for(let s=0;s<8;s++){const dd=(d+1+s)%8,[a,b]=dirs[dd],r=(v+b)*N+u+a;if(m[r]){hallado=dd;actual=r;break}}
    if(hallado<0)break
    d=(hallado+4)%8
    if(++pasos>4*comp.length+8)break
   }while(actual!==inicio)
   if(anillo.length<3)continue
   // A metros: centros de píxel; los que tocan el borde de la celda se llevan al borde.
   const pts=anillo.map(([u,v])=>{
    let x=X+(u-.5)*P,z=Z+(v-.5)*P
    if(u===1)x=X;if(u===n)x=X+256;if(v===1)z=Z;if(v===n)z=Z+256
    return [x,z]
   })
   const s=simplificar(pts,tolerancia)
   if(s.length<3||Math.abs(area(s))<minArea*.5)continue
   salida.push(s.map(([x,z])=>[Math.round(x*10),Math.round(z*10)]))
  }
  return salida
 }
}
export function area(r){let s=0;for(let k=0,m=r.length-1;k<r.length;m=k++)s+=(r[m][0]-r[k][0])*(r[m][1]+r[k][1]);return s/2}
// Douglas-Peucker sobre un anillo cerrado.
export function simplificar(r,t){
 if(r.length<4)return r
 // Partir el anillo por el punto más lejano al primero.
 let lejos=0,dm=-1
 for(let k=1;k<r.length;k++){const d=Math.hypot(r[k][0]-r[0][0],r[k][1]-r[0][1]);if(d>dm){dm=d;lejos=k}}
 const a=dp(r.slice(0,lejos+1),t),b=dp([...r.slice(lejos),r[0]],t)
 return [...a.slice(0,-1),...b.slice(0,-1)]
}
function dp(p,t){
 if(p.length<3)return p
 const [x1,z1]=p[0],[x2,z2]=p.at(-1),dx=x2-x1,dz=z2-z1,l=Math.hypot(dx,dz)||1e-9
 let k=0,dm=-1
 for(let i=1;i<p.length-1;i++){const d=Math.abs((p[i][0]-x1)*dz-(p[i][1]-z1)*dx)/l;if(d>dm){dm=d;k=i}}
 if(dm<=t)return [p[0],p.at(-1)]
 return [...dp(p.slice(0,k+1),t).slice(0,-1),...dp(p.slice(k),t)]
}
export const simplificarLinea=(l,t)=>dp(l,t)
// Recorta una polilínea (metros) a la caja de una celda; devuelve tramos en decímetros.
export function recortarLinea(linea,id){
 const [X,Z]=caja(id),tramos=[];let actual=null
 const dentro=([x,z])=>x>=X&&x<=X+256&&z>=Z&&z<=Z+256
 for(let k=1;k<linea.length;k++){
  let [x1,z1]=linea[k-1],[x2,z2]=linea[k],t0=0,t1=1
  const dx=x2-x1,dz=z2-z1
  let ok=true
  for(const [p,q] of [[-dx,x1-X],[dx,X+256-x1],[-dz,z1-Z],[dz,Z+256-z1]]){
   if(p===0){if(q<0){ok=false;break}continue}
   const r=q/p
   if(p<0){if(r>t1){ok=false;break}if(r>t0)t0=r}else{if(r<t0){ok=false;break}if(r<t1)t1=r}
  }
  if(!ok){if(actual){tramos.push(actual);actual=null}continue}
  const A=[x1+t0*dx,z1+t0*dz],B=[x1+t1*dx,z1+t1*dz]
  if(!actual)actual=[A]
  actual.push(B)
  if(t1<1){tramos.push(actual);actual=null}
 }
 if(actual)tramos.push(actual)
 return tramos.filter(t=>t.length>1&&t.reduce((s,p,i)=>i?s+Math.hypot(p[0]-t[i-1][0],p[1]-t[i-1][1]):0,0)>3)
  .map(t=>t.map(([x,z])=>[Math.round(x*10),Math.round(z*10)]))
}
// Generador pseudoaleatorio con semilla, para que las variantes de árboles sean estables.
export function azar(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
// Anillos de un GeoJSON (Polygon o MultiPolygon) en coordenadas del juego, agrupados por polígono.
export function poligonosGeo(g,aJ){
 const G=g.type==='Feature'?g.geometry:g.features?g.features[0].geometry:g
 return (G.type==='MultiPolygon'?G.coordinates:[G.coordinates]).map(p=>p.map(r=>r.map(([lo,la])=>aJ(lo,la))))
}
// Clasificación guardada por cobertura.mjs.
export function leerCobertura(sitio){
 const d=JSON.parse(readFileSync(RAIZ+'source/parques/datos/cobertura_'+sitio+'.json','utf8'))
 const c=new Uint8Array(d.W*d.H);let k=0
 for(let i=0;i<d.rle.length;i+=2){c.fill(d.rle[i],k,k+d.rle[i+1]);k+=d.rle[i+1]}
 return {...d,clase:c}
}

// Construye un parque sobre las celdas con los mecanismos nativos del juego:
// zonas 1 (pasto), 2 (bosque), 3 (agua), 6 (sendero) y árboles. Opciones:
//  nombre      registro en datos/aplicado_<nombre>.json (para deshacer lo anterior al repetir)
//  celdas      celdas que puede tocar (las mismas que cubre cobertura_<sitio>.json)
//  sitio       nombre de la cobertura derivada de la imagen aérea
//  lindero     polígonos del parque (cada uno, lista de anillos en metros del juego)
//  agua        polígonos de agua en metros (río, lagos), opcional
//  rondas      [{linea, ancho, cerca}] cauces cuya ronda se suma al parque
//  cauces      polilíneas de quebradas y canales (zona 9) que se añaden donde falten
//  aguaCobertura  añade estanques compactos que la imagen muestra dentro del lindero
//  franja      si se da, el parque se limita a esta distancia (m) del agua
//  excluir     polígonos en metros que no son parque (predios industriales, etc.)
//  senderos    polilíneas en metros (OSM); se omiten las que ya estén en la celda
//  maxArboles  tope de árboles por celda contando los que ya había
export function construirParque(o){
 const cob=leerCobertura(o.sitio),R=new Rejilla(o.celdas,1)
 if(cob.X0!==R.X0||cob.Z0!==R.Z0||cob.W!==R.W||cob.H!==R.H)throw Error('La cobertura no cubre las mismas celdas: '+o.sitio)
 const N=R.W*R.H,lin=R.nueva(),agua=R.nueva(),fuera=R.nueva(),previo=R.nueva(),hecho=R.nueva(),cauce=R.nueva()
 for(const p of o.lindero)lin.poligono(p,k=>lin.g[k]=1)
 // Rondas de quebradas y canales junto al parque: franja de 'ancho' m a cada lado del cauce,
 // sólo hasta 'cerca' m del lindero oficial.
 if(o.rondas?.length){
  const nl=R.nueva();for(let k=0;k<N;k++)nl.g[k]=lin.g[k]?0:1
  const dl=nl.distancia()
  for(const {linea,ancho,cerca} of o.rondas)lin.banda(linea,ancho,k=>{if(dl[k]<=cerca)lin.g[k]=1})
 }
 for(const p of o.agua??[])agua.poligono(p,k=>agua.g[k]=1)
 for(const p of o.excluir??[])fuera.poligono(p,k=>fuera.g[k]=1)
 const registro=RAIZ+'source/parques/datos/aplicado_'+o.nombre+'.json'
 const anterior=existsSync(registro)?JSON.parse(readFileSync(registro,'utf8')):{}
 // Estado base de cada celda: sin lo que este guion puso antes.
 const base={}
 for(const id of o.celdas){
  const d=leerCelda(id);if(!d)continue
  base[id]=sustituir(d,anterior[id],{zonas:[],arboles:[]})
  const m=v=>v.map(([x,z])=>[x/10,z/10])
  for(const e of d[1])if(Array.isArray(e[3])&&e[3].length>2)fuera.poligono([m(e[3])],k=>fuera.g[k]=1)
  for(const [t,r] of d[2]){
   if(t===3)previo.poligono([m(r)],k=>previo.g[k]=1)
   if(t===9||t===10)cauce.banda(m(r),8,k=>cauce.g[k]=1)
   if(t>=6)hecho.banda(m(r),4,k=>hecho.g[k]=1)
  }
  for(const v of d[0])hecho.banda(m(v[3]),v[0]/200+3,k=>hecho.g[k]=1)
 }
 // Fuera de las celdas que existen no se dibuja nada.
 const existe=R.nueva();for(const id of Object.keys(base)){const [X,Z]=caja(id);existe.poligono([[[X,Z],[X+256,Z],[X+256,Z+256],[X,Z+256]]],k=>existe.g[k]=1)}
 if(o.franja){
  const cerca=R.nueva();for(let k=0;k<N;k++)cerca.g[k]=agua.g[k]?0:1
  const d=cerca.distancia();for(let k=0;k<N;k++)if(d[k]>o.franja)lin.g[k]=0
 }
 fuera.g=fuera.dilatar_(fuera.g,1)
 // Estanques y reservorios que la imagen muestra dentro del lindero y OSM no tiene: manchas de
 // agua compactas (ocupan al menos la mitad de su caja) de 800 m² o más. Las sombras y los
 // cultivos oscuros dan manchas alargadas o pequeñas y quedan fuera.
 if(o.aguaCobertura){
  const visto=new Uint8Array(N)
  for(let k=0;k<N;k++){
   if(visto[k]||cob.clase[k]!==3||!lin.g[k]||agua.g[k])continue
   const pila=[k],comp=[];visto[k]=1;let u0=1e9,u1=-1,v0=1e9,v1=-1
   while(pila.length){const q=pila.pop();comp.push(q);const u=q%R.W,v=(q-u)/R.W
    u0=Math.min(u0,u);u1=Math.max(u1,u);v0=Math.min(v0,v);v1=Math.max(v1,v)
    for(const r of [q-1,q+1,q-R.W,q+R.W])if(r>=0&&r<N&&!visto[r]&&cob.clase[r]===3&&lin.g[r]){visto[r]=1;pila.push(r)}}
   if(comp.length>=800&&comp.length>=.5*(u1-u0+1)*(v1-v0+1))for(const q of comp)agua.g[q]=1
  }
 }
 // El agua sólo se completa junto al parque (el río es su borde), no en toda la caja.
 const noLindero=R.nueva();for(let k=0;k<N;k++)noLindero.g[k]=lin.g[k]?0:1
 const cercaLindero=noLindero.distancia()
 const verde=R.nueva(),bosque=R.nueva(),copas=R.nueva(),aguaNueva=R.nueva()
 for(let k=0;k<N;k++){
  if(!existe.g[k])continue
  const c=cob.clase[k],parque=lin.g[k]&&!agua.g[k]
  verde.g[k]=parque&&!fuera.g[k]&&(c===1||c===2)?1:0
  bosque.g[k]=parque&&!fuera.g[k]&&c===2?1:0
  copas.g[k]=bosque.g[k]
  aguaNueva.g[k]=agua.g[k]&&!previo.g[k]&&cercaLindero[k]<=40?1:0
 }
 verde.cerrar(3).abrir(3);bosque.cerrar(2).abrir(3);copas.abrir(1);aguaNueva.abrir(2)
 for(let k=0;k<N;k++){verde.g[k]&=existe.g[k];bosque.g[k]&=existe.g[k]}
 // Árboles: de la copa más ancha a la más estrecha, separados según su radio.
 const dist=copas.distancia(),orden=[]
 for(let k=0;k<N;k++)if(dist[k]>=2.5)orden.push(k)
 orden.sort((a,b)=>dist[b]-dist[a]||a-b)
 const puestos=[],celdaArboles={}
 const cupo=id=>(o.maxArboles??300)-base[id][3].length
 const indice=new Map(),clave=(x,z)=>Math.floor(x/16)+','+Math.floor(z/16)
 for(const k of orden){
  const [x,z]=R.centro(k),r=Math.min(5.5,Math.max(2.4,dist[k]*.9)),id=celdaDe(x,z)
  if(!base[id])continue
  let libre=true
  for(let a=-1;a<=1&&libre;a++)for(let b=-1;b<=1&&libre;b++)for(const q of indice.get((Math.floor(x/16)+a)+','+(Math.floor(z/16)+b))??[])
   if(Math.hypot(q[0]-x,q[1]-z)<(q[2]+r)*1.05){libre=false;break}
  if(!libre)continue
  celdaArboles[id]??=[]
  if(celdaArboles[id].length>=cupo(id))continue
  const t=[x,z,r];puestos.push(t)
  const ck=clave(x,z);if(!indice.has(ck))indice.set(ck,[]);indice.get(ck).push(t)
  const rnd=azar(Math.round(x*10)*73856093^Math.round(z*10)*19349663)
  celdaArboles[id].push([Math.round(x*10),Math.round(z*10),Math.max(5,Math.min(13,Math.round(r*2.3+rnd()*2-1))),Math.floor(rnd()*3)])
 }
 // Senderos de OSM dentro del parque que la celda aún no tenga.
 const lineas=[]
 for(const l of o.senderos??[]){
  let dentro=0,ya=0,n=0
  for(let s=1;s<l.length;s++){const [x1,z1]=l[s-1],[x2,z2]=l[s],m=Math.ceil(Math.hypot(x2-x1,z2-z1)/2)
   for(let t=0;t<=m;t++){const k=R.en(x1+(x2-x1)*t/m,z1+(z2-z1)*t/m);n++;if(k>=0&&lin.g[k]&&existe.g[k]){dentro++;if(hecho.g[k])ya++}}}
  if(n&&dentro/n>.5&&ya/dentro<.5)lineas.push(l)
 }
 // Cauces (quebradas, canales) que falten: se densifican cada 2 m y se cortan donde la celda
 // ya tiene una línea de agua a menos de 8 m o la celda no existe.
 const cauces=[]
 for(const l of o.cauces??[]){
  let tramo=[]
  const cerrar=()=>{if(tramo.length>10)cauces.push(tramo);tramo=[]}
  for(let s=1;s<l.length;s++){const [x1,z1]=l[s-1],[x2,z2]=l[s],m=Math.max(1,Math.ceil(Math.hypot(x2-x1,z2-z1)/2))
   for(let t=s===1?0:1;t<=m;t++){const x=x1+(x2-x1)*t/m,z=z1+(z2-z1)*t/m,k=R.en(x,z)
    if(k<0||!existe.g[k]||cauce.g[k])cerrar();else tramo.push([x,z])}}
  cerrar()
 }
 const nuevo={},resumen={}
 for(const id of Object.keys(base)){
  const zonas=[]
  for(const r of aguaNueva.contornos(id,80,1))zonas.push([3,r])
  for(const r of verde.contornos(id,200,1.8))zonas.push([1,r])
  for(const r of bosque.contornos(id,150,1.5))zonas.push([2,r])
  for(const l of lineas)for(const t of recortarLinea(l,id))zonas.push([6,t])
  for(const l of cauces)for(const t of recortarLinea(simplificarLinea(l,.6),id))zonas.push([9,t])
  nuevo[id]={zonas,arboles:celdaArboles[id]??[]}
  const d=sustituir(base[id],null,nuevo[id])
  const cambio=escribirCelda(id,d)
  // Agua: m² del polígono de OSM en la celda, m² de agua que ya tenía el juego y m² en común.
  const [X,Z]=caja(id);let aO=0,aJ=0,aC=0
  for(let v=0;v<256;v++)for(let u=0;u<256;u++){const k=R.en(X+u+.5,Z+v+.5);aO+=agua.g[k];aJ+=previo.g[k];aC+=agua.g[k]&previo.g[k]}
  resumen[id]={aguaOSM:aO,aguaJuego:aJ,aguaComun:aC,pasto:zonas.filter(z=>z[0]===1).length,bosque:zonas.filter(z=>z[0]===2).length,agua:zonas.filter(z=>z[0]===3).length,
   senderos:zonas.filter(z=>z[0]===6).length,cauces:zonas.filter(z=>z[0]===9).length,arboles:nuevo[id].arboles.length,arbolesTotal:d[3].length,cambio}
 }
 const texto=JSON.stringify(nuevo)
 if(!existsSync(registro)||readFileSync(registro,'utf8')!==texto)writeFileSync(registro,texto)
 return resumen
}
// Vías de OSM: un anillo sólo si la vía está completa y cerrada; las líneas se parten donde
// falten nodos.
export function osmAnillo(e,aJ){
 const g=e.geometry
 if(!g||g.length<4||g.some(p=>!p))return null
 if(g[0].lat!==g.at(-1).lat||g[0].lon!==g.at(-1).lon)return null
 return g.map(p=>aJ(p.lon,p.lat))
}
export function osmLineas(e,aJ){
 const salida=[];let actual=[]
 for(const p of e.geometry??[]){if(!p){if(actual.length>1)salida.push(actual);actual=[];continue}actual.push(aJ(p.lon,p.lat))}
 if(actual.length>1)salida.push(actual)
 return salida
}
