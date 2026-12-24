// Gran Estación (Avenida Calle 26 # 62-47): costado Alfiles, costado Esfera, la
// torre Salitre +24 que queda entre los dos y la plaza del ajedrez.
// Plantas: Construcción (Catastro), OSM y aérea de Esri. Fachadas: fotos de calle de
// marzo de 2025.

import {logoAC,logoCC,logoCine,logoExito,logoGE,palabra,poner} from './rotulosSalitre.js'
const alfiles=2213631490,esfera=2213631488,torre=2213631489,bola=2213185032
const propios=new Set([alfiles,esfera,torre,bola])
export const celdasGranEstacion=['-13_21','-13_22','-14_22']
export const sustituye=id=>propios.has(id)

const piedra=0xdcdbd3,junta=0x9b9a93,losa=0xb9b9b1,negro=0x25292c,metal=0x8b9396,blanco=0xeeece4
const oscuro=0x26323a,humo=0x4d5f69,lona=0xd8ccb4,granito=0x34383a,seto=0x5d7440

// Marco local de cada edificio. u sigue la fachada larga hacia el sureste y n sale
// hacia el noreste (la Calle 26). Las caras se recorren de izquierda a derecha.
function marco(x,z,a,b){
 const L=Math.hypot(a,b),c=a/L,s=b/L
 const p=(u,n)=>[x+u*c+n*s,z+u*s-n*c]
 return {p,giro:Math.atan2(s,c),local:([X,Z])=>[(X-x)*c+(Z-z)*s,(X-x)*s-(Z-z)*c]}
}
export const A=marco(-3465,5400,.8575,.5145)      // Alfiles y plaza
export const E=marco(-3441.2,5537.5,114.2,67)     // Esfera
export const M=marco(-3382.1,5503.7,77.7,44.9)    // torre del medio
const centroBola=[-3467.9,5596.6],radioBola=8.4,alturaBola=7.7

// Volúmenes del costado Alfiles: u0,u1,n0,n1,altura. Con la capa catastral dan la
// colisión, así que todo lo que se ve macizo también lo es.
const cuerpos={
 cine:[2,68,0,70,21.5],banda:[2,68,70,78,12],porche:[34.7,46,78,81.6,5],
 fondo:[68,78.6,0,54,21.5],receso:[68,78.6,54,76,14],
 vidriera:[78.6,122,50,81.8,21.5],portal:[122,145,81.8,107,14],
 punto:[78.6,100,1.2,22,24],medio:[78.6,133.8,22,50,16],garaje:[100,133.8,10,22,16],
 sur:[133.8,189,-1,50,16],esquina:[189,205.4,10,55,15],
 centro:[122,189,50,107,16],oriente:[189,205.4,55,115,10],ala:[114.5,189,107,174,15],
 alaOriente:[189,205.4,115,174,15]
}
const arco=Array.from({length:11},(_,i)=>{const t=i/10*2-1;return [66.5+42.5*t,-58.5-6.5*(1-t*t)]})
// Mobiliario macizo en el marco de Alfiles: u,n,ancho en u,ancho en n.
const postesPatio=[108,116,124,132,140,148,156,164].map(n=>[102.4,n])
const postesNorte=[82,90,98,106,114].map(u=>[u,88.6])
const jardineras=[[36,94.5,38,9],[63.5,94.5,9,9],[96.5,143,6.4,62]]
// Ajedrez de la Plaza Alfiles, medido sobre la aérea en el marco de Alfiles (u hacia el sureste, n hacia la 26).
// En la esquina norte hay un tablero de ocho por ocho con borde blanco. Desde su esquina interior el dibujo se abre
// en abanico: cada casilla es un rectángulo y crece hacia el edificio, de 3,5 a 11 m. `diagonal` trae los cortes de
// las casillas de la diagonal. A la derecha de ella manda la columna, con sus ocho cortes en n; por debajo, la fila,
// con sus cortes en u.
export const tablero=[15.2,37.75,153,175.7],lado8=2.335,cuadros=[17.05,155.03]
const diagonal=[[37.75,153],[41.45,149.62],[45.32,145.9],[49.65,141.55],[54.58,136.75],[60.21,131.2],[66.64,124.87],[73.99,117.65],[82.48,109.35],[92.1,99.45]]
const columnas=[
 [149.62,153,156.29,159.6,163.1,166.23,169.65,172.82],[145.9,149.65,153.48,157.26,160.89,164.52,168.44,172.26],
 [141.55,145.97,150.29,154.67,158.96,163.28,167.63,171.72],[136.75,141.74,146.72,151.66,156.55,161.48,166.53,171.31],
 [131.2,136.83,142.58,148.26,153.82,159.58,165.24,170.75],[124.87,131.31,137.79,144.29,150.71,157.19,163.66,170.04],
 [117.65,124.95,132.4,139.74,147.08,154.5,161.89,169.2],[109.35,117.78,126.09,134.63,143.04,151.44,159.99,168.2],
 [99.45,109.48,119.07,128.74,138.31,147.96,157.69,167.19]
]
const filas=[
 [18.65,21.79,25.26,28.4,31.81,34.97],[19.42,22.96,26.65,30.25,34.09,37.76],[19.77,23.71,27.98,32.36,36.56,41.04],
 [20.18,25.01,30.08,34.96,39.85,44.77],[21,26.57,32.07,37.7,43.32,49.04],[21.82,28.09,34.51,40.93,47.34,53.8],
 [22.89,29.98,37.36,44.64,52,59.33],[23.72,31.95,40.36,48.82,57.25,65.63],[24.97,34.44,44.03,53.69,63.28,72.87]
]
// [u0,u1,n0,n1,oscura]
export function casillas(){
 const c=[]
 columnas.forEach((v,i)=>v.forEach((n,j)=>c.push([diagonal[i][0],diagonal[i+1][0],n,v[j+1]??177,j%2===1])))
 filas.forEach((v,i)=>{
  const l=[tablero[0],...v,diagonal[i][0]]
  for(let j=0;j<7;j++)c.push([l[j],l[j+1],diagonal[i+1][1],diagonal[i][1],j%2===0])
 })
 // Última hilera, entre el Éxito y el portal.
 return [...c,[70.3,81.21,89,99.45,false],[81.21,92.1,89,99.45,true],[92.1,102.77,89,99.45,false],[92.1,102.77,99.45,110,true]]
}
export const casillasTablero=()=>Array.from({length:64},(_,k)=>{
 const i=k>>3,j=k&7,u=cuadros[0]+i*lado8,n=cuadros[1]+j*lado8
 return [u,u+lado8,n,n+lado8,(i+j)%2===1]
})
// Las piezas en su casilla de salida, como en la aérea y en las fotos: blancas del lado de la Carrera 66 y negras
// hacia el edificio. Alturas estimadas contra la gente de la foto. [u,n,alto,forma,blanca]
const altos={torre:2.05,caballo:2.3,alfil:2.45,dama:2.75,rey:3,peon:1.5}
export const piezasAjedrez=['torre','caballo','alfil','dama','rey','alfil','caballo','torre'].flatMap((f,j)=>
 [[0,f,true],[1,'peon',true],[6,'peon',false],[7,f,false]].map(([i,g,b])=>[cuadros[0]+(i+.5)*lado8,cuadros[1]+(7.5-j)*lado8,altos[g],g,b]))
const muretes=[[209,45,.5,74],[209,133.5,.5,53],[160,-4,52,.5]]
const puertas24=[104,110.6,117.2,123.8,130.4]

const sector=([x,z])=>Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256)
function solidos(){
 const r=[]
 const pon=(m,u0,u1,n0,n1)=>r.push([...m.p((u0+u1)/2,(n0+n1)/2),u1-u0,n1-n0,m.giro])
 for(const [u0,u1,n0,n1] of Object.values(cuerpos))pon(A,u0,u1,n0,n1)
 for(const [u,n,w,d] of [...jardineras,...muretes])pon(A,u-w/2,u+w/2,n-d/2,n+d/2)
 for(const [u,n,h] of piezasAjedrez)pon(A,u-h*.2,u+h*.2,n-h*.2,n+h*.2)
 for(const [u,n] of [...postesPatio,...postesNorte])pon(A,u-.13,u+.13,n-.13,n+.13)
 // La fachada curva sale unos metros del borde catastral.
 pon(E,33,100,-62.2,-58);pon(E,46,87,-64.4,-62)
 return r
}
export const obstaculos=solidos()
export function murosInstitucionales(id,rect){
 if(celdasGranEstacion.includes(id))for(const o of obstaculos)if(sector(o)===id)rect(...o)
}

const palmas=[[E,137.5,-13],[E,139,-33],[A,212,92],[A,212,102]]
const copas=[[A,27,94.5,5],[A,44,94.5,5.5],[A,63.5,94.5,6],[A,96.5,120,5],[A,96.5,143,5.5],[A,96.5,167,6]]
export function arboladoOnce(id,d){
 if(!celdasGranEstacion.includes(id))return
 const enA=([u,n])=>Object.values(cuerpos).some(([a,b,c,e])=>u>a-2&&u<b+2&&n>c-2&&n<e+2)||u>15&&u<113&&n>78&&n<177||u>100&&u<134&&n>-16&&n<11
 d[3]=d[3].filter(t=>!enA(A.local(t))&&Math.hypot(t[0]-centroBola[0],t[1]-centroBola[1])>radioBola+2)
 for(const [lista,tipo] of [[palmas,6],[copas,3]])for(const [m,u,n,h=8] of lista){
  const q=m.p(u,n)
  if(sector(q)===id)d[3].push([...q,h,tipo])
 }
}

function util(b,h,T,m,n,base){
 // El pie sigue el terreno y de 3,3 m hacia arriba todo queda a nivel. Sin base, la pieza va sobre el suelo.
 const pos=([x,z],y)=>[x,base===undefined?y:y+(base-h(x,z))*Math.min(1,Math.max(0,y/3.3)),z]
 const P=(u,n,y)=>pos(m.p(u,n),y)
 function plano(q,y,c,mat='cement'){
  for(const ids of T.ShapeUtils.triangulateShape(q.map(([u,n])=>new T.Vector2(u,n)),[])){
   let t=ids.map(i=>q[i])
   const [a,d,e]=t
   if((d[0]-a[0])*(e[1]-a[1])-(d[1]-a[1])*(e[0]-a[0])<0)t=t.reverse()
   b.face(mat,t.map(([u,n])=>P(u,n,y)),c,t.flatMap(([u,n])=>[u*.25,n*.25]))
  }
 }
 const losaRect=(u0,u1,n0,n1,y,c,mat='cement')=>b.face(mat,[P(u0,n0,y),P(u1,n0,y),P(u1,n1,y),P(u0,n1,y)],c,[u0*.25,n0*.25,u1*.25,n0*.25,u1*.25,n1*.25,u0*.25,n1*.25])
 function cara([u0,n0],[u1,n1]){
  const L=Math.hypot(u1-u0,n1-n0),du=(u1-u0)/L,dn=(n1-n0)/L
  const Q=(s,y,d=0)=>P(u0+du*s+dn*d,n0+dn*s-du*d,y)
  const f={L,Q}
  f.pa=(mat,c,s,y,w,a,d=0,uv)=>{
   if(w>.01&&a>.01)b.face(mat,[Q(s,y,d),Q(s+w,y,d),Q(s+w,y+a,d),Q(s,y+a,d)],c,uv??[s*.25,y*.25,(s+w)*.25,y*.25,(s+w)*.25,(y+a)*.25,s*.25,(y+a)*.25])
  }
  // Repisa o marco que sobresale: frente, tapa, fondo y costados.
  f.saliente=(mat,c,s,y,w,a,d,d0=0)=>{
   f.pa(mat,c,s,y,w,a,d)
   b.face(mat,[Q(s,y+a,d),Q(s+w,y+a,d),Q(s+w,y+a,d0),Q(s,y+a,d0)],c)
   b.face(mat,[Q(s,y,d0),Q(s+w,y,d0),Q(s+w,y,d),Q(s,y,d)],c)
   b.face(mat,[Q(s,y,d0),Q(s,y,d),Q(s,y+a,d),Q(s,y+a,d0)],c)
   b.face(mat,[Q(s+w,y,d),Q(s+w,y,d0),Q(s+w,y+a,d0),Q(s+w,y+a,d)],c)
  }
  // Vidriera ahumada: paneles casi negros y mates, como se ve la real. Sólo uno de
  // cada siete es vidrio con interior, para que haya algún brillo y luz de noche.
  f.cortina=(s,y,w,a,d=.06,modulo=1.5,planta=3.6)=>{
   if(!n)return f.pa('solid',oscuro,s,y,w,a,d)
   const k=n===2?Math.max(1,Math.round(w/modulo/2)):1,r=Math.max(1,Math.round(a/planta)),h=a/r,q=w/k
   for(let j=0;j<r;j++){
    for(let i=0;i<k;i++){
     const u=(i*5+j*13)%37,claro=k>3&&(i*3+j*5)%7===0
     f.pa(claro?'glass':'solid',oscuro+((i*3+j*7)%5)*0x020303,s+i*q,y+j*h,q,h,d,claro?[u,-1024,u+1,-1024,u+1,-1023,u,-1023]:undefined)
    }
    if(j)f.pa('solid',negro,s,y+j*h-.05,w,.1,d+.02)
   }
   for(let i=1;i<k;i++)f.pa('solid',0x5a666c,s+q*i-.03,y,.06,a,d+.025)
  }
  f.vitrina=(s,y,w,a,d=.06,modulo=2.4,n=2)=>{
   const k=Math.max(1,Math.round(w/modulo)),q=w/k
   if(n<2)return f.pa('glass',humo,s,y,w,a,d,[0,-1024,k,-1024,k,-1023,0,-1023])
   for(let i=0;i<k;i++){
    const u=(i*7+Math.round(y))%60
    f.pa('glass',humo+(i%4)*0x040404,s+i*q,y,q,a,d,[u,-1024,u+1,-1024,u+1,-1023,u,-1023])
    if(i)f.pa('solid',negro,s+i*q-.04,y,.08,a,d+.03)
   }
   f.pa('solid',negro,s,y+a-.12,w,.12,d+.03)
  }
  f.puertas=(s,w,a,n)=>{
   f.pa('solid',negro,s-.18,0,w+.36,a+.2,.09)
   f.vitrina(s,.05,w,a,.12,1.25,n)
   if(n===2)for(let x=s+1.25;x<s+w-.6;x+=2.5)for(const k of [-.12,.09])f.pa('steel',0xc3c7c6,x+k,.85,.035,.75,.2)
  }
  f.piedra=(y0,y1,n,s=0,w=L,d=0)=>{
   f.pa('solid',piedra,s,y0,w,y1-y0,d)
   if(n<2)return
   for(let y=Math.max(1.2,Math.ceil(y0/1.2)*1.2);y<y1-.2;y+=1.2)f.pa('solid',junta,s,y,w,.028,d+.02)
   for(let k=1;k<Math.floor(w/2.4);k++)f.pa('solid',junta,s+w*k/Math.floor(w/2.4),Math.max(.1,y0),.028,y1-Math.max(.1,y0),d+.02)
  }
  f.logo=(logo,s,y,k,d)=>poner(b,logo,(u,v)=>Q(u,v,d),s,y,k)
  return f
 }
 const lado={N:([a,b,,d])=>cara([b,d],[a,d]),S:([a,b,c])=>cara([a,c],[b,c]),E:([,b,c,d])=>cara([b,c],[b,d]),W:([a,,c,d])=>cara([a,d],[a,c])}
 const caja=(mat,c,u,n,w,d,y,a)=>{
  const [x,z]=m.p(u,n),g=pos([x,z],y)
  b.box(mat,c,x,g[1]+a/2,z,w,a,d,m.giro)
 }
 const barra=(mat,c,p,q,r,N=5)=>b.rod(mat,c,P(...p),P(...q),r,r,N)
 // Marquesina de vidrio de medio cañón con testeros redondeados, a lo largo de u o de n.
 function boveda(u0,u1,n0,n1,y,flecha,n,alongN=false){
  const K=n===2?8:5,[a0,a1,b0,b1]=alongN?[n0,n1,u0,u1]:[u0,u1,n0,n1],r=(b1-b0)/2,mid=(b0+b1)/2
  const G=(s,t)=>{const v=mid-r*Math.cos(t*Math.PI/K),h=y+flecha*Math.sin(t*Math.PI/K);return alongN?P(v,s,h):P(s,v,h)}
  const pone=q=>b.face('glass',alongN?[...q].reverse():q,0x33434c,q.length===3?[0,0,1,0,1,1]:undefined)
  for(let t=0;t<K;t++)pone([G(a0+r,t),G(a1-r,t),G(a1-r,t+1),G(a0+r,t+1)])
  for(const [s,sg] of [[a0+r,-1],[a1-r,1]])for(let t=0;t<K;t++)for(let j=0;j<3;j++){
   const H=(j,t)=>{
    const f=j*Math.PI/6,c=t*Math.PI/K,v=mid-r*Math.cos(c)*Math.cos(f),h=y+flecha*Math.sin(c)*Math.cos(f),x=s+sg*r*Math.sin(f)*.9
    return alongN?P(v,x,h):P(x,v,h)
   }
   const q=j===2?[H(j,t),H(3,t),H(j,t+1)]:[H(j,t),H(j+1,t),H(j+1,t+1),H(j,t+1)]
   pone(sg>0?q:q.reverse())
  }
  if(n===2)for(let s=a0+r;s<=a1-r+.1;s+=(a1-a0-2*r)/Math.round((a1-a0-2*r)/6))for(let t=0;t<K;t++)b.rod('steel',metal,G(s,t),G(s,t+1),.06,.06,4)
 }
 return {b,P,plano,losaRect,cara,lado,caja,barra,boveda}
}

// Lona ondulada de la plaza: aleros en arco entre postes, con el lado alto en el muro.
function* lonas(k,a,c,fondo,ancho,n){
 const f=k.cara(a,c),total=Math.round(f.L/ancho),w=f.L/total,K=n===2?6:3
 const y=(s,d)=>3.5+d/fondo*1.1-.75*Math.sin(Math.PI*((s/w)%1))
 for(let i=0;i<total;i++){
  for(let j=0;j<K;j++){
   const s=(i+j/K)*w,t=(i+(j+.999)/K)*w
   k.b.face('solid',[f.Q(s,y(s,0),fondo),f.Q(t,y(t,0),fondo),f.Q(t,y(t,fondo),.1),f.Q(s,y(s,fondo),.1)],j%2?lona:0xcfc2a8)
  }
  if(n){
   k.b.rod('steel',blanco,f.Q(i*w,0,fondo),f.Q(i*w,4.4,fondo),.07,.07,5)
   k.b.rod('steel',metal,f.Q(i*w,4.4,fondo),f.Q(i*w,7,0),.03,.03,4)
  }
 }
 yield
}

function* costadoAlfiles(k,n){
 const v=cuerpos,l=k.lado
 // Cubiertas y muros lisos. Sólo se omiten las caras que quedan pegadas a otro cuerpo.
 const ocultas={banda:'S',porche:'S',fondo:'W',receso:'SW',garaje:'NE',sur:'',centro:'S',oriente:'W',alaOriente:'W',ala:'E',medio:'N'}
 for(const [nombre,r] of Object.entries(v)){
  for(const s of 'NSEW')if(!ocultas[nombre]?.includes(s))l[s](r).pa('solid',piedra,0,-.6,s==='N'||s==='S'?r[1]-r[0]:r[3]-r[2],r[4]+1.3)
  k.losaRect(...r.slice(0,4),r[4],losa)
 }
 yield
 // Éxito y Cine Colombia, hacia la plaza.
 let f=l.N(v.banda)
 f.piedra(0,12.7,n)
 f.cortina(5,.6,45,10.4)
 f.pa('solid',0xf6d21f,52.5,4.6,11.5,6,.18)
 if(n){
  f.logo(logoExito(),58.2,5.9,1.8,.22)
  f.puertas(24.5,6.4,3.1,n)
 }
 f=l.N(v.porche);f.puertas(1.2,9,3.2,n)
 f=l.N(v.cine);f.piedra(12,22.2,n)
 if(n){
  f.saliente('solid',piedra,24,13,13,10.4,.7)
  f.pa('solid',negro,28,12.6,5,1.5,.75)
  f.logo(logoCine('#27418a'),30.5,16.6,2.5,.76)
 }
 f=l.W(v.cine);f.piedra(0,22.2,n);f.cortina(8,17,46,3.2)
 f=l.S(v.cine);f.piedra(0,22.2,n);f.cortina(4,15.8,34,4.1);f.pa('solid',0x59666c,8,6,40,1.8,.05)
 // Muelle de carga sobre la vía de servicio.
 if(n)for(let i=0;i<4;i++){f.pa('solid',0x6d7376,14+i*8,.15,5.2,4.2,.08);f.pa('solid',0xe1b62f,14+i*8,4.4,5.2,.22,.1)}
 yield
 f=l.S(v.fondo);f.piedra(0,22.2,n)
 f=l.S(v.punto);f.piedra(0,24.7,n);f.cortina(15,9,2.2,13,.06,1.1)
 f=l.W(v.punto);f.piedra(21.5,24.7,n);f=l.E(v.punto);f.piedra(16,24.7,n)
 // Boca del puente hacia la torre y la Esfera.
 l.S(v.punto).puertas(1.5,4.4,3,n)
 // Volumen de vidrio oscuro con pares de columnas metálicas.
 f=l.N(v.vidriera);f.cortina(0,3.8,f.L,17.7,.06,1.5,1.2);f.vitrina(0,.15,f.L,3.6,.07,3,n)
 f.pa('steel',blanco,0,21.4,f.L,.8,.1)
 for(const s of [2.2,3.6,24,27.5,34,35.4]){
  if(n)k.b.rod('steel',0xd9dcda,f.Q(s,0,1),f.Q(s,23.4,1),.24,.24,n===2?9:5)
 }
 f=l.W(v.vidriera);f.cortina(0,14.2,27.8,7.1,.06,1.5,1.2)
 f=l.E(v.vidriera);f.cortina(0,16,f.L,5.4,.06,1.5,1.2)
 f=l.N(v.receso);f.piedra(0,14.7,n);f.cortina(1.5,5,7,8);f.puertas(2,6,3,n)
 yield
 // Portal blanco en el ángulo de la plaza: marco hondo, puertas y afiche.
 f=l.W(v.portal)
 f.piedra(9.6,14.7,n);f.piedra(0,9.6,n,0,5.5)
 f.pa('solid',negro,5.5,0,f.L-7,9.6,.03)
 f.saliente('solid',piedra,4.6,9.2,f.L-5.2,1.5,2.6)
 f.puertas(7.5,14.5,3.6,n)
 f.cortina(7.5,4.2,14.5,4.8,.08)
 if(n)f.pa('solid',0x7d2f2a,1.2,4,3.2,4.6,.08)
 l.N(v.portal).piedra(0,14.7,n)
 // Ala oriental: muro alto con mástiles, terraza de comidas y baranda de vidrio.
 f=l.W(v.ala);f.piedra(3.2,15.7,n);f.vitrina(2,.2,f.L-4,3,.06,3,n)
 if(n)for(let s=4;s<f.L;s+=8){
  k.b.rod('steel',metal,f.Q(s,3,.7),f.Q(s,19.6,.7),.13,.09,6)
  k.b.rod('steel',metal,f.Q(s,14.8,0),f.Q(s,14.8,.7),.05,.05,4)
 }
 f.pa('glass',0x8fa9a8,0,15.7,f.L,1.1,.02)
 f=l.N(v.ala);f.piedra(0,15.7,n)
 f.saliente('solid',piedra,f.L-13,2.5,10,14.6,.5)
 // Cine Colombia en la esquina de la terraza, sobre su tablero azul.
 if(n){f.logo(logoCC('#27418a'),f.L-8,11.6,3,.56);f.pa('solid',0x24345c,f.L-11.6,5.2,7.2,4.8,.56)}
 f.cortina(8,5.5,48,3.4)
 l.N(v.alaOriente).piedra(0,15.7,n)
 yield
 // Carrera 60: piedra, ventanas corridas, escalera de incendios y la entrada.
 f=l.E(v.alaOriente);f.piedra(0,15.7,n);f.pa('solid',0x6e7a7f,8,7.6,34,1.9,.06)
 f=l.E(v.oriente);f.piedra(0,10.7,n);f.puertas(31,14,3.6,n)
 f.saliente('solid',piedra,29,4.2,18,1.1,4)
 if(n)f.logo(logoAC('#4b5154'),16,5.6,2.6,.1)
 f=l.E(v.centro);f.piedra(10,16.7,n);f.cortina(4,12,48,2.8)
 f=l.E(v.esquina);f.piedra(0,15.7,n);f.cortina(5,10.6,36,2.6);f.pa('solid',0x59666c,5,5,36,1.4,.05)
 if(n===2)escalera(k,207,112)
 f=l.S(v.esquina);f.piedra(0,15.7,n)
 yield
 // Calle 24A y las cinco bocas del parqueadero.
 f=l.S(v.sur);f.piedra(0,16.7,n);f.cortina(6,11.4,43,3);f.pa('solid',0x59666c,6,5.2,30,1.3,.05)
 f=l.S(v.garaje);f.piedra(5,16.7,n);f.cortina(3,9.5,27,3.6)
 for(const u of puertas24){
  f.pa('solid',0x17191a,u-100-2.6,0,5.2,3.6,.06)
  if(n)f.pa('solid',0xe1b62f,u-100-2.6,3.6,5.2,.3,.1)
 }
 if(n)f.logo(palabra('P','#245a9c',{w:.42,h:1,g:.2}),16.9,5.3,2.2,.1)
 yield
 // Cubiertas: bóvedas de vidrio, lucernario de la plazoleta de comidas y equipos.
 k.boveda(84,186,25,39,16.1,4.2,n);yield
 k.boveda(145,156,44,77,16.1,3.4,n,true)
 k.boveda(130,187,144,157,15.1,3.2,n);yield
 for(const [a,c,y,z] of [[109,123.5,17,19.4],[123.5,140,19.4,17]]){
  k.b.face('glass',[k.P(122,a,y),k.P(184,a,y),k.P(184,c,z),k.P(122,c,z)],0x3a4b54)
  if(n===2)for(let u=122;u<=184;u+=6.2)k.barra('steel',metal,[u,a,y+.05],[u,c,z+.05],.08,4)
 }
 for(const u of [122,184]){const q=[k.P(u,109,17),k.P(u,140,17),k.P(u,123.5,19.4)];k.b.face('solid',q,0x5a6a72)}
 for(const s of ['N','S','E','W'])l[s]([122,184,109,140]).pa('steel',metal,0,15,s==='N'||s==='S'?62:31,2)
 const altos=[[104,143,44,62,19],[160,186,44,72,18.4],[136,150,4,20,19],[156,186,3,17,18.4],[150,182,82,98,18.6]]
 for(const r of altos){for(const s of 'NSEW')l[s](r).pa('cement',0xe4e3dc,0,15.9,s==='N'||s==='S'?r[1]-r[0]:r[3]-r[2],r[4]-15.9);k.losaRect(...r.slice(0,4),r[4],0xe4e3dc)}
 if(n){
  for(let i=0;i<9;i++)k.caja('steel',0xa5a9a6,30+(i%3)*4.6,26+Math.floor(i/3)*5,3.2,3.4,21.5,1.6)
  // Sombrillas de la terraza.
  for(let i=0;i<(n===2?18:8);i++){
   const u=130+(i%9)*6.2,q=162+Math.floor(i/9)*5
   k.barra('steel',metal,[u,q,15],[u,q,17.4],.04,4)
   k.b.rod('solid',0x4b4763,k.P(u,q,17.1),k.P(u,q,17.8),1.5,.05,6)
  }
 }
 yield
}
function escalera(k,u,n0){
 for(let i=0;i<4;i++){
  const y=i*3.4,a=n0+(i%2?6.5:0),c=n0+(i%2?0:6.5)
  k.b.face('solid',[k.P(u-1.3,a,y+.1),k.P(u+.2,a,y+.1),k.P(u+.2,c,y+3.4),k.P(u-1.3,c,y+3.4)],0x565d61)
  k.barra('steel',0x565d61,[u+.2,a,y+1.1],[u+.2,c,y+4.4],.04,4)
  k.caja('solid',0x565d61,u-.55,c+(i%2?-.8:.8),1.6,1.6,y+3.3,.12)
 }
 for(const q of [n0-1.4,n0+7.9])k.barra('steel',0x565d61,[u+.2,q,0],[u+.2,q,14.8],.1,5)
}

export const blancoAjedrez=0xe6e0d4,negroAjedrez=0x2c3135
// Piezas de fibra en forma de reloj de arena; la torre lleva cabeza ancha, el alfil remata en cúpula y el caballo
// tiene la crin en peine por un costado.
function pieza(k,[u,v,h,forma,blanca],n){
 const c=blanca?0xeceae2:0x202224,N=n===2?14:n?8:5,d=blanca?1:-1
 const perfil={peon:[[0,.27],[.62,.09],[1,.18]],torre:[[0,.23],[.7,.15],[.701,.19],[1,.19]],caballo:[[0,.23],[.55,.12],[1,.17]],
  alfil:[[0,.21],[.55,.1],[.85,.135],[.95,.1],[1,.03]],dama:[[0,.21],[.55,.085],[1,.16]],rey:[[0,.21],[.55,.095],[.94,.17],[1,.17]]}[forma]
 for(let i=1;i<perfil.length;i++){
  const [a,r]=perfil[i-1],[e,s]=perfil[i]
  if(e-a>.01)k.b.rod('solid',c,k.P(u,v,.3+a*h),k.P(u,v,.3+e*h),r*h,s*h,N)
 }
 if(n===2&&forma==='caballo')for(let i=0;i<7;i++)k.caja('solid',c,u+d*.17*h,v,.3,.12,.3+h*(.58+i*.055),.055)
}
function* plazaAjedrez(k,n){
 const sobre=(u0,u1,n0,n1,y,c,mat='paving')=>{
  // Las losas se parten para seguir el relieve.
  const a=Math.ceil((u1-u0)/12),d=Math.ceil((n1-n0)/12)
  for(let i=0;i<a;i++)for(let j=0;j<d;j++)k.losaRect(u0+(u1-u0)*i/a,u0+(u1-u0)*(i+1)/a,n0+(n1-n0)*j/d,n0+(n1-n0)*(j+1)/d,y,c,mat)
 }
 sobre(102.77,121.9,82,107,.3,0xa0a6aa);sobre(102.77,114.4,107,110,.3,0xc4c6c6);sobre(100,114.4,110,174,.3,0xc4c6c6)
 yield
 // Color liso, sin la textura del adoquín, que emparejaba las dos piedras. Las casillas no llevan losa debajo: no hay
 // dos planos que titilen. De cerca van por placas con un leve cambio de tono, que además siguen el relieve.
 let cuenta=0
 function* casilla([u0,u1,n0,n1,oscura],claro,negra,placa){
  const a=Math.max(1,Math.ceil((u1-u0)/placa)),d=Math.max(1,Math.ceil((n1-n0)/placa)),du=(u1-u0)/a,dn=(n1-n0)/d
  for(let i=0;i<a;i++)for(let j=0;j<d;j++){
   const t=n===2?((i*7+j*11+Math.round(u0*3+n0))%5)*0x020202:0x040404
   k.losaRect(u0+i*du,u0+(i+1)*du,n0+j*dn,n0+(j+1)*dn,.306,(oscura?negra:claro)+t,'solid')
   if(++cuenta%150===0)yield
  }
 }
 const placa=n===2?2.4:n?6:12
 for(const q of casillas())yield* casilla(q,blancoAjedrez,negroAjedrez,placa)
 const [a,c,e,g]=tablero,u8=cuadros[0]+8*lado8,n8=cuadros[1]+8*lado8
 for(const q of [[a,c,e,cuadros[1]],[a,c,n8,g],[a,cuadros[0],cuadros[1],n8],[u8,c,cuadros[1],n8]])yield* casilla([...q,false],0xf3f0e4,0,placa)
 for(const q of casillasTablero())yield* casilla(q,0xf3f0e4,0x1b1d1e,3)
 // Lo que queda entre el tablero y el andén de la 26, junto a la primera columna.
 yield* casilla([a,c,g,177,false],0xb9b6ac,0,placa)
 for(const p of piezasAjedrez)pieza(k,p,n)
 yield
 if(!n)return
 for(const [u,v,w,d] of jardineras){
  k.caja('cement',granito,u,v,w,d,0,.48)
  k.losaRect(u-w/2+.2,u+w/2-.2,v-d/2+.2,v+d/2-.2,.5,0x8fc07a,'grass')
  if(n===2)for(let a=0;a<Math.floor(w*d/22);a++){
   const x=u+((a*.618)%1-.5)*(w-1.6),z=v+((a*.381+.2)%1-.5)*(d-1.6)
   k.b.rod('solid',a%3?seto:0x74854a,k.P(x,z,.45),k.P(x,z,1.05+(a%3)*.18),.62,.36,6)
  }
 }
 yield* lonas(k,[114.4,168],[114.4,108],12,8,n)
 yield* lonas(k,[118,81.8],[80,81.8],6.8,7.6,n)
 // Terraza cubierta junto al Éxito.
 for(let u=48;u<=66;u+=6)for(const v of [83.4,87.4])k.barra('steel',negro,[u,v,0],[u,v,3.1],.06,5)
 k.losaRect(47.4,66.6,82.8,88,3.12,0x4a5a62,'glass')
 // Pantalla de la plaza sobre un mástil, hacia la Calle 26.
 k.barra('steel',0x4b5154,[98,179,0],[98,179,8.2],.32,8)
 k.caja('solid',0x15181a,98,179,8.6,.7,7.6,4.6)
 for(const s of ['N','S']){const f=k.lado[s]([93.9,102.1,178.6,179.4]);f.pa('solid',0x2f4d63,.1,7.8,8,4.2,.02);f.logo(logoGE('#e9eef0',true),4.1,8.7,1.3,.05)}
 yield
}
function* bordes(k,n){
 // Antejardín de la Carrera 60 y de la Calle 24A: prado, murete negro y agaves.
 for(const [u0,u1,n0,n1] of [[205.5,213.5,8,82],[205.5,213.5,107,160],[134,186,-11,-1.1]]){
  const a=Math.ceil((u1-u0)/10),d=Math.ceil((n1-n0)/10)
  for(let i=0;i<a;i++)for(let j=0;j<d;j++)k.losaRect(u0+(u1-u0)*i/a,u0+(u1-u0)*(i+1)/a,n0+(n1-n0)*j/d,n0+(n1-n0)*(j+1)/d,.19,0x99d49d,'grass')
 }
 k.losaRect(205.5,214,82,107,.3,0xb3aea2,'paving')
 yield
 for(const [u,v,w,d] of muretes)k.caja('cement',granito,u,v,w,d,0,.95)
 if(n===2)for(const [u,v,w,d] of muretes){
  const largo=Math.max(w,d)
  for(let s=1;s<largo-1;s+=2.6){
   const x=w>d?u-w/2+s:u-1.3,z=w>d?v+1.2:v-d/2+s
   for(let i=0;i<5;i++){
    const a=i*1.257+s
    k.b.rod('solid',i%2?0x66794f:0x7b8b5e,k.P(x,z,.2),k.P(x+Math.cos(a)*.62,z+Math.sin(a)*.62,1.15),.1,.015,3)
   }
  }
  yield
 }
 // Rampas del parqueadero sobre la Calle 24A.
 k.losaRect(101,133.4,-1,9.9,.3,0x6c6f70,'paving');k.losaRect(101,133.4,-12,-1,.3,0x6c6f70,'paving')
 if(n)for(const u of puertas24){
  k.losaRect(u-3.25,u-3.1,-11,9.8,.32,0xe1b62f,'paint')
  k.caja('solid',0xe1b62f,u-2.7,-5,.35,.45,0,1.05)
  k.barra('solid',0xf0eee6,[u-2.7,-5,1],[u+2.3,-5,1],.045,4)
  if(n===2)for(let i=0;i<3;i++)k.barra('solid',0xc23a2c,[u-1.9+i*1.5,-5,1],[u-1.3+i*1.5,-5,1],.05,4)
 }
 yield
}

function* costadoEsfera(k,n){
 const l=k.lado,H=41,W=[0,24,-49.6,0],R=[108.9,132.5,-49.7,0]
 // Zócalo comercial con el patio de cubiertas en medio.
 let f=k.cara([132.4,0],[0,0]);f.piedra(-.6,7,n);f.pa('solid',piedra,0,7,f.L,6)
 for(let s=26;s<106;s+=8){f.cortina(s,7.4,6.6,5,.06,1.65,5);if(n)f.saliente('solid',piedra,s-1.2,7,1,6,.5)}
 if(n)for(let s=30;s<104;s+=12){f.pa('solid',0x26292b,s,.2,7,3.4,.06);f.pa('solid',0xe1b62f,s,3.6,7,.2,.08)}
 k.losaRect(24,108.9,-31,0,13,0xa9aaa4)
 k.boveda(32,102,-25,-9,13.1,4.4,n)
 yield
 // Alas de oficinas y cuerpo curvo sobre la Avenida La Esperanza.
 f=l.W(W);f.piedra(-.6,H+1,n);f.cortina(2,4.6,45.6,H-6.2);f.vitrina(2,.3,45.6,3.7,.06,3,n)
 f=l.N(W);f.piedra(7,H+1,n);f.cortina(8,15,8,24)
 f=l.E(W);f.pa('solid',piedra,0,13,49.6,H-12);f.cortina(22,16,26,22)
 f=l.E(R);f.piedra(-.6,H+1,n);f.cortina(4,2.4,f.L-8,H-4.4)
 f=l.N(R);f.piedra(7,H+1,n);f.cortina(7,15,8,24)
 f=l.W(R);f.pa('solid',piedra,0,13,49.7,H-12);f.cortina(2,16,26,22)
 yield
 // Prismas blancos de los extremos, con ranura vertical de vidrio.
 for(const [a,c] of [[[11.3,-49.6],[24,-49.6]],[[108.9,-49.7],[121.8,-49.7]]]){
  const r=[a[0],c[0],-55.4,-49.6]
  for(const s of 'SEW')l[s](r).piedra(-.6,H+1,n)
  l.S(r).cortina(4.6,10,3.4,H-12,.06,1.7);k.losaRect(...r,H+.6,losa)
 }
 l.S([0,11.3,-49.6,0]).piedra(-.6,H+1,n);l.S([121.8,132.5,-49.7,0]).piedra(-.6,H+1,n)
 k.losaRect(...W,H+.6,losa);k.losaRect(...R,H+.6,losa)
 yield
 k.plano([[24,-31],...arco,[108.9,-31]],H+.6,losa)
 k.cara([108.9,-31],[24,-31]).pa('solid',piedra,0,13,84.9,H-12)
 k.cara([108.9,-31],[24,-31]).cortina(3,16,79,22)
 k.cara([24,-55.4],[24,-58.5]).pa('solid',piedra,0,-.6,3.1,H+1.6);k.cara([109,-58.5],[109,-55.4]).pa('solid',piedra,0,-.6,3.1,H+1.6)
 for(let i=1;i<arco.length;i++){
  f=k.cara(arco[i-1],arco[i])
  const L=f.L,puerta=i===2||i===3
  f.pa('solid',piedra,0,-.6,L,5.4)
  if(!puerta&&i!==8&&i!==9){f.pa('solid',negro,0,.2,L,4.4,.03);f.vitrina(0,.3,L,4.1,.06,2.9,n)}
  if(puerta)f.puertas(.3,L-.6,3.7,n)
  // Faja blanca y nueve pisos de vidrio con repisas claras.
  f.saliente('solid',piedra,0,4.7,L,3.4,.55)
  f.cortina(0,8.1,L,31.5,.05,1.5,3.5)
  if(n)for(let j=1;j<9;j++)f.saliente('cement',0xd5d2c6,0,8.1+j*3.5-.16,L,.3,.5)
  f.saliente('solid',piedra,0,39.6,L,2,.55)
  if(n===2)for(let y=5.8;y<8;y+=1.15)f.pa('solid',junta,0,y,L,.03,.57)
  if(i%3===0)yield
 }
 if(!n)return
 // Marquesina curva de vidrio de la entrada por La Esperanza.
 const [a,c]=[arco[1],arco[3]];f=k.cara(a,c)
 for(let j=0;j<5;j++){
  const t=j/5,q=(j+1)/5,y=x=>4.3+.9*Math.sin(Math.PI*x*.6)
  k.b.face('glass',[f.Q(0,y(1-q),t*6.5+6.5/5),f.Q(f.L,y(1-q),t*6.5+6.5/5),f.Q(f.L,y(1-t),t*6.5),f.Q(0,y(1-t),t*6.5)],0x566970)
 }
 for(const s of [0,f.L/2,f.L]){k.b.rod('steel',negro,f.Q(s,0,6.2),f.Q(s,4.35,6.2),.09,.09,6);k.b.rod('steel',negro,f.Q(s,4.35,6.2),f.Q(s,6.6,.5),.05,.05,4)}
 // Portal de la Carrera 60: marco blanco delante de la gran vidriera.
 f=l.E(R)
 f.saliente('solid',piedra,18,0,12.6,8.7,1.1);f.pa('solid',negro,19.8,0,8.4,5,1.14)
 f.vitrina(20,.1,8,4.7,1.18,1.25,n)
 // El letrero ocupa el paño de piedra entre el dintel y el remate, con sus cuatro reflectores.
 f.logo(logoGE('#25292c'),24.4,5.75,1.12,1.16)
 for(let i=0;i<4;i++)f.pa('solid',negro,21.6+i*1.6,5.3,.75,.09,1.2)
 // La marquesina de vidrio pasa por debajo del dintel, corrida hacia La Esperanza: no tapa el letrero.
 for(const s of [12.6,17.2,21.8])for(const d of [2.2,5.4])k.b.rod('steel',negro,f.Q(s,0,d),f.Q(s,3.45,d),.08,.08,5)
 k.b.face('glass',[f.Q(12,3.4,5.9),f.Q(22.6,3.4,5.9),f.Q(22.6,3.75,1.3),f.Q(12,3.75,1.3)],0x566970)
 for(let d=1.5;d<5.8;d+=1.05)k.b.rod('steel',negro,f.Q(12,3.79-d*.076,d),f.Q(22.6,3.79-d*.076,d),.045,.045,4)
 f.pa('solid',0x1b1f22,13.2,2.45,3.2,.85,5.42);f.logo(logoGE('#e8e8e4',true),14.8,2.58,.36,5.44)
 yield
 // Setos bajos al pie de las dos fachadas.
 const setos=(g,s,w,d)=>{g.saliente('cement',0xd2d0c8,s,0,w,.45,d+.65,d-.65);g.saliente('solid',seto,s+.1,.45,w-.2,.4,d+.5,d-.5)}
 for(const i of [5,6,7,8,9]){const g=k.cara(arco[i-1],arco[i]);setos(g,.4,g.L-.8,2.6)}
 setos(f,1.5,10,3);setos(f,33,14,3)
 yield
}
// Espejo de agua bajo la Esfera, con bordillo claro y seto por fuera.
export const radioFuente=11.2
// El agua llega hasta el muro del edificio: por ese lado el radio se recorta.
const orilla=(i,N,r)=>{
 const [x,z]=centroBola,c=Math.cos(i*2*Math.PI/N),s=Math.sin(i*2*Math.PI/N),n0=E.local([x,z])[1],n=E.local([x+c,z+s])[1]-n0
 const k=n>0?Math.min(r,(-55.75-n0)/n):r
 return [x+k*c,z+k*s]
}
function fuente(b,n){
 const [x,z]=centroBola,N=n===2?28:16,P=(i,r,y)=>{if(!r)return [x,y,z];const q=orilla(i,N,r);return [q[0],y,q[1]]}
 for(let i=0;i<N;i++){
  const a=i+1
  b.face('solid',[P(i,0,.36),P(a,radioFuente,.36),P(i,radioFuente,.36)],0x27343a)
  // Contra el edificio no hay bordillo: el agua muere en el muro.
  if([i,a].some(j=>{const q=P(j,radioFuente+.35,0);return Math.hypot(q[0]-x,q[2]-z)<radioFuente+.34}))continue
  b.face('cement',[P(i,radioFuente,.62),P(a,radioFuente,.62),P(a,radioFuente+.35,.62),P(i,radioFuente+.35,.62)].reverse(),0xd2d0c8)
  b.face('cement',[P(a,radioFuente+.35,0),P(i,radioFuente+.35,0),P(i,radioFuente+.35,.62),P(a,radioFuente+.35,.62)],0xc9c7bf)
  if(n)b.face('cement',[P(i,radioFuente,.36),P(a,radioFuente,.36),P(a,radioFuente,.62),P(i,radioFuente,.62)],0xb9b7af)
  if(n===2){
   b.face('solid',[P(i,radioFuente-.9,.8),P(a,radioFuente-.9,.8),P(a,radioFuente-.05,.8),P(i,radioFuente-.05,.8)].reverse(),seto)
   b.face('solid',[P(i,radioFuente-.9,.36),P(a,radioFuente-.9,.36),P(a,radioFuente-.9,.8),P(i,radioFuente-.9,.8)],0x4d6236)
   b.face('solid',[P(a,radioFuente-.05,.6),P(i,radioFuente-.05,.6),P(i,radioFuente-.05,.8),P(a,radioFuente-.05,.8)],0x55693b)
  }
 }
}
function* laEsfera(b,n){
 fuente(b,n);yield
 // Paneles casi negros con dos franjas de vidrio ahumado, sin material de espejo.
 const [x,z]=centroBola,N=n===2?28:16,K=n===2?14:8,y0=alturaBola
 const S=(i,j,r=radioBola)=>{
  const a=i*2*Math.PI/N,t=j*Math.PI/K,s=Math.sin(t)
  return [x+r*Math.cos(a)*s,Math.max(.02,y0-r*Math.cos(t)),z+r*Math.sin(a)*s]
 }
 for(let j=1;j<K;j++){
  const clara=j/K>.24&&j/K<.52
  for(let i=0;i<N;i++){
   const q=j===K-1?[S(i,j),S(i,j+1),S(i+1,j)]:[S(i,j),S(i,j+1),S(i+1,j+1),S(i+1,j)]
   const norma=q.map(p=>[(p[0]-x)/radioBola,(p[1]-y0)/radioBola,(p[2]-z)/radioBola])
   b.face('solid',q,(clara?0x46545b:0x2b3135)+((i*5+j*3)%5)*0x030303,q.length===4?undefined:[0,0,1,0,1,1],norma)
  }
  if(j%4===0)yield
 }
 if(n===2)for(let j=2;j<K;j++){
  for(let i=0;i<N;i++)b.rod('steel',0x596268,S(i,j,radioBola+.03),S(i+1,j,radioBola+.03),.035,.035,3)
  if(j<K-1)for(let i=0;i<N;i+=2)b.rod('steel',0x596268,S(i,j,radioBola+.03),S(i,j+1,radioBola+.03),.035,.035,3)
  if(j%4===0)yield
 }
}

function* torreMedia(k,n){
 // Salitre +24: dos pisos de comercio y quince de apartamentos en estuco gris.
 const l=k.lado,gris=0xb5b0a6,claro=0xc7c2b8,pie=7.6,piso=2.85,H=pie+15*piso
 const base=[0,89.7,-25.9,0]
 for(const s of 'NSEW'){const f=l[s](base);f.pa('cement',gris,0,-.6,f.L,pie+1.6)}
 k.losaRect(...base,pie,0x9c988f)
 let f=l.N(base)
 f.pa('solid',negro,1,.1,f.L-2,3.7,.03);f.vitrina(1.2,.2,f.L-2.4,3.4,.06,3.2,n)
 f.pa('glass',0x3f4c52,14,5,60,1.1,.05)
 if(n){
  for(let s=2;s<f.L-9;s+=9.5){
   k.b.face('solid',[f.Q(s,3.7,2.9),f.Q(s+8.8,3.7,2.9),f.Q(s+8.8,4.25,.05),f.Q(s,4.25,.05)],0xc9c6bd)
   for(const x of [s+1,s+7.8])k.b.rod('steel',negro,f.Q(x,3.75,2.8),f.Q(x,6.6,.05),.04,.04,4)
   f.saliente('solid',negro,s+.4,0,6,.55,2.6,1.7);f.saliente('solid',seto,s+.5,.55,5.8,.6,2.5,1.8)
  }
  f.saliente('solid',seto,2,pie+1,f.L-4,.35,.1,-.5)
 }
 yield
 // Tres cuerpos que se corren entre sí, como en la fachada real.
 for(const [u0,u1,n0,n1] of [[3,31,-21.5,-6],[31,59,-22.5,-4.6],[59,87,-21.5,-6]]){
  const r=[u0,u1,n0,n1]
  for(const s of 'NSEW')l[s](r).pa('cement',u0===31?claro:gris,0,pie,s==='N'||s==='S'?u1-u0:n1-n0,H-pie+1)
  k.losaRect(...r,H,0x9c988f)
  for(const s of 'NS'){
   f=l[s](r)
   const c=8,w=f.L/c
   for(let j=0;j<15;j++){
    const y=pie+j*piso
    if(!n){f.pa('glass',0x4a585e,.8,y+1,f.L-1.6,1.15,.05);continue}
    for(let i=0;i<c;i++){
     const balcon=i===2||i===5
     const x=i*w+.35,a=w-.7
     f.pa('solid',0x5b5e5d,x-.08,y+(balcon?.1:.92),a+.16,balcon?2.35:1.3,.04)
     f.pa('glass',0x55646b+((i*3+j*5)%4)*0x040404,x,y+(balcon?.15:1),a,balcon?2.2:1.12,.07,[i+j*3,-1024,i+j*3+1,-1024,i+j*3+1,-1023,i+j*3,-1023])
     if(balcon){
      f.saliente('cement',claro,x-.3,y-.08,a+.6,.18,1.3)
      f.pa('glass',0x9fb4b4,x-.3,y+.1,a+.6,.95,1.27)
     }
    }
   }
   yield
  }
 }
 // Testeros: ranura oscura al centro y ventanas pequeñas a los lados.
 for(const [s,r] of [['W',[3,31,-21.5,-6]],['E',[59,87,-21.5,-6]]]){
  f=l[s](r);f.pa('solid',0x33383a,f.L/2-.8,pie+1,1.6,H-pie-1.5,.04)
  if(n)for(let j=0;j<15;j++)for(const x of [2.2,f.L-3.6])f.pa('glass',0x55646b,x,pie+j*piso+1,1.4,1,.05)
 }
 for(const u of [16,45,73])k.caja('cement',gris,u,-13.5,7,6,H,3)
 yield
}

// Puente cerrado de vidrio de OSM 336934777, con pórticos de concreto en los codos.
export const ejePuente=[[-3423.6,5545],[-3399.3,5502.9],[-3397.2,5451.1],[-3391.8,5441.8]]
function* puente(b,n){
 const piso=6.3,alto=2.7,w=2.1,K=5
 const secciones=ejePuente.map((p,i)=>{
  const a=ejePuente[Math.max(i-1,0)],c=ejePuente[Math.min(i+1,3)],L=Math.hypot(c[0]-a[0],c[1]-a[1])
  return {p,nx:-(c[1]-a[1])/L,nz:(c[0]-a[0])/L}
 })
 for(let i=1;i<4;i++){
  const A0=secciones[i-1],B0=secciones[i],L=Math.hypot(B0.p[0]-A0.p[0],B0.p[1]-A0.p[1]),tramos=Math.max(1,Math.round(L/3))
  const Q=(t,d,y)=>{
   const e=(k,c)=>A0[k][c]+(B0[k][c]-A0[k][c])*t,nx=A0.nx+(B0.nx-A0.nx)*t,nz=A0.nz+(B0.nz-A0.nz)*t
   return [e('p',0)+nx*d,y,e('p',1)+nz*d]
  }
  b.face('cement',[Q(0,-w,piso-.5),Q(1,-w,piso-.5),Q(1,w,piso-.5),Q(0,w,piso-.5)],0x8b9192)
  b.face('cement',[Q(0,w,piso),Q(1,w,piso),Q(1,-w,piso),Q(0,-w,piso)],0xb0aea6)
  for(const d of [-w,w]){
   const cara=(m,y,h,c)=>{const q=[Q(0,d,y),Q(1,d,y),Q(1,d,y+h),Q(0,d,y+h)];b.face(m,d<0?q.reverse():q,c,d<0?[0,1,1,1,1,0,0,0]:undefined)}
   cara('steel',piso-.5,.62,0x9aa3a3);cara('glass',piso+.12,alto-.12,0x86a9a6);cara('steel',piso+alto-.1,.16,0xb9c4c2)
   if(n)for(let j=0;j<=tramos;j++){
    b.rod('steel',0xdfe5e3,Q(j/tramos,d,piso),Q(j/tramos,d,piso+alto),.06,.06,4)
    if(n===2&&j<tramos)b.rod('steel',0xdfe5e3,Q(j/tramos,d,piso+(j%2?alto:0)),Q((j+1)/tramos,d,piso+(j%2?0:alto)),.045,.045,4)
   }
  }
  for(let j=0;j<K;j++){
   const y=a=>piso+alto+.75*Math.sin(a*Math.PI/K),d=a=>w*Math.cos(a*Math.PI/K)
   b.face('glass',[Q(0,d(j),y(j)),Q(1,d(j),y(j)),Q(1,d(j+1),y(j+1)),Q(0,d(j+1),y(j+1))],0x86a9a6)
  }
  yield
 }
 for(const s of secciones.slice(1,3)){
  const g=Math.atan2(s.nz,s.nx)
  for(const d of [-2.9,2.9])b.box('cement',0xc9c7bf,s.p[0]+s.nx*d,5.2,s.p[1]+s.nz*d,1,10.4,1.3,g)
  b.box('cement',0xc9c7bf,s.p[0],5.45,s.p[1],5,.6,1.3,g)
 }
}
export const apoyosPuente=[1,2].flatMap(i=>{
 const a=ejePuente[i-1],c=ejePuente[i+1],L=Math.hypot(c[0]-a[0],c[1]-a[1]),nx=-(c[1]-a[1])/L,nz=(c[0]-a[0])/L
 return [-2.9,2.9].map(d=>[ejePuente[i][0]+nx*d,ejePuente[i][1]+nz*d,1,1.3,Math.atan2(nz,nx)])
})
obstaculos.push(...apoyosPuente)
for(let i=0;i<14;i++){
 const [a,c]=[orilla(i,14,radioFuente+.15),orilla(i+1,14,radioFuente+.15)],L=Math.hypot(c[0]-a[0],c[1]-a[1])
 if(L>1)obstaculos.push([(a[0]+c[0])/2,(a[1]+c[1])/2,L,.4,Math.atan2(c[1]-a[1],c[0]-a[0])])
}

export function* dibujar(b,t,n,d,altura,T){
 if(!celdasGranEstacion.includes(t.id))return
 for(const [id] of d[1]){
  if(id===alfiles)yield* costadoAlfiles(util(b,altura,T,A,n,altura(...A.p(100,60))),n)
  else if(id===esfera)yield* costadoEsfera(util(b,altura,T,E,n,altura(...E.p(66,-30))),n)
  else if(id===torre)yield* torreMedia(util(b,altura,T,M,n,altura(...M.p(45,-13))),n)
  else if(id===bola)yield* laEsfera(b,n)
 }
 if(t.id==='-13_21')yield* plazaAjedrez(util(b,altura,T,A,n),n)
 if(t.id==='-13_22'){yield* bordes(util(b,altura,T,A,n),n);yield* puente(b,n)}
}
