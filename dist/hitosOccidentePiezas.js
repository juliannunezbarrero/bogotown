// Piezas de hitosOccidente.js: marco local, muros, vidrieras, pisos y letras dibujadas.
// Marco: u y v son dos ejes en planta con el mismo giro de x y z; y son metros sobre la cota `base` del
// conjunto (losas a nivel) o, con `suelo`, metros sobre el terreno.
import {altura,cargarPagina} from './relieve.js'
const {hypot,cos,sin,PI,ceil,round,max,min,atan2,abs}=Math
export const BRI='ladrilloFoto',CON='concretoFoto'
export function marco(x,z,c,s){
 const l=hypot(c,s);c/=l;s/=l
 return {giro:atan2(s,c),p:(u,v)=>[x+u*c-v*s,z+u*s+v*c],local:([X,Z])=>[(X-x)*c+(Z-z)*s,(Z-z)*c-(X-x)*s]}
}
export const celdaDe=([x,z])=>Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256)
export const enCaja=([u,v],[u0,u1,v0,v1],m=0)=>u>u0-m&&u<u1+m&&v>v0-m&&v<v1+m
// Recorrido con el interior a la izquierda: la normal de cada tramo sale del edificio.
const orden=r=>r.reduce((s,[a,b],i)=>{const [c,d]=r[(i+1)%r.length];return s+a*d-c*b},0)>0?[...r].reverse():r
export const rect=(u0,u1,v0,v1)=>[[u0,v1],[u1,v1],[u1,v0],[u0,v0]]
export const redondo=(u,v,r,N)=>Array.from({length:N},(_,i)=>[u+r*cos(-i*2*PI/N),v+r*sin(-i*2*PI/N)])

// Parte de un contorno que queda dentro de una caja.
export function recortar(r,u0,u1,v0,v1){
 for(const [eje,k,g] of [[0,u0,1],[0,u1,-1],[1,v0,1],[1,v1,-1]])r=r.flatMap((q,i)=>{
  const p=r[(i+r.length-1)%r.length],e=(p[eje]-k)*g,f=(q[eje]-k)*g,x=[]
  if(e*f<0){const t=e/(e-f);x.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])}
  if(f>=0)x.push(q)
  return x
 })
 return r
}
export function piezas(b,h,T,n,m,base){
 const P=(u,v,y)=>{const [x,z]=m.p(u,v);return [x,base+y-h(x,z),z]}
 const S=(u,v,y)=>{const [x,z]=m.p(u,v);return [x,y,z]}
 const escala=mat=>mat===BRI||mat===CON?1/3:mat==='pavers'?.42:.25
 // Losa horizontal de cualquier contorno. `abajo` la voltea para verse desde el piso.
 function tapa(anillo,y,mat,c,abajo=false,Q=P){
  const e=escala(mat)
  for(const ids of T.ShapeUtils.triangulateShape(anillo.map(([u,v])=>new T.Vector2(u,v)),[])){
   let t=ids.map(i=>anillo[i]);const [a,d,f]=t
   if(abs((d[0]-a[0])*(f[1]-a[1])-(d[1]-a[1])*(f[0]-a[0]))<.002)continue
   if((d[0]-a[0])*(f[1]-a[1])-(d[1]-a[1])*(f[0]-a[0])>0!==abajo)t=t.reverse()
   b.face(mat,t.map(([u,v])=>Q(u,v,y)),c,t.flatMap(([u,v])=>[u*e,v*e]))
  }
 }
 // Piso que sigue el terreno, en paños de 7 m como mucho.
 function piso(u0,u1,v0,v1,c,mat='pavers',y=.2,paso=7){
  const a=ceil((u1-u0)/paso),d=ceil((v1-v0)/paso),e=escala(mat),du=(u1-u0)/a,dv=(v1-v0)/d
  for(let i=0;i<a;i++)for(let j=0;j<d;j++){
   const q=rect(u0+du*i,u0+du*(i+1),v0+dv*j,v0+dv*(j+1))
   b.face(mat,q.map(([u,v])=>S(u,v,y)),c,q.flatMap(([u,v])=>[u*e,v*e]))
  }
 }
 // Piso de contorno libre: cada paño de 7 m se recorta contra el contorno para seguir el terreno.
 function pisoLibre(anillo,c,mat='pavers',y=.2,paso=7){
  const us=anillo.map(q=>q[0]),vs=anillo.map(q=>q[1]),a0=min(...us),b0=min(...vs),a=ceil((max(...us)-a0)/paso),d=ceil((max(...vs)-b0)/paso)
  for(let i=0;i<a;i++)for(let j=0;j<d;j++){
   let r=recortar(anillo,a0+i*paso,a0+(i+1)*paso,b0+j*paso,b0+(j+1)*paso)
   r=r.filter((q,i)=>hypot(q[0]-r[(i+1)%r.length]?.[0],q[1]-r[(i+1)%r.length]?.[1])>.02)
   if(r.length>2&&abs(r.reduce((s,[a,b],i)=>{const [c,d]=r[(i+1)%r.length];return s+a*d-c*b},0))>.05)tapa(r,y,mat,c,false,S)
  }
 }
 function cara([u0,v0],[u1,v1]){
  const L=hypot(u1-u0,v1-v0),du=(u1-u0)/L,dv=(v1-v0)/L
  const Q=(s,y,d=0)=>P(u0+du*s-dv*d,v0+dv*s+du*d,y)
  const f={L,Q}
  f.pa=(mat,c,s,y,w,a,d=0,uv)=>{
   if(w<.01||a<.01)return
   const e=escala(mat)
   b.face(mat,[Q(s,y,d),Q(s+w,y,d),Q(s+w,y+a,d),Q(s,y+a,d)],c,uv??[s*e,y*e,(s+w)*e,y*e,(s+w)*e,(y+a)*e,s*e,(y+a)*e])
  }
  // Pieza que sobresale de d0 a d: frente, tapa, fondo y costados.
  f.saliente=(mat,c,s,y,w,a,d,d0=0)=>{
   f.pa(mat,c,s,y,w,a,d)
   b.face(mat,[Q(s,y+a,d),Q(s+w,y+a,d),Q(s+w,y+a,d0),Q(s,y+a,d0)],c)
   b.face(mat,[Q(s,y,d0),Q(s+w,y,d0),Q(s+w,y,d),Q(s,y,d)],c)
   b.face(mat,[Q(s,y,d0),Q(s,y,d),Q(s,y+a,d),Q(s,y+a,d0)],c)
   b.face(mat,[Q(s+w,y,d),Q(s+w,y,d0),Q(s+w,y+a,d0),Q(s+w,y+a,d)],c)
  }
  // Vano hundido: telares, dintel y piso; el fondo lo pone quien lo llama con d=-hondo.
  f.vano=(mat,c,s,y,w,a,hondo,techo=c)=>{
   const g=-hondo
   b.face(mat,[Q(s,y,0),Q(s,y,g),Q(s,y+a,g),Q(s,y+a,0)],c)
   b.face(mat,[Q(s+w,y,g),Q(s+w,y,0),Q(s+w,y+a,0),Q(s+w,y+a,g)],c)
   b.face('solid',[Q(s,y+a,g),Q(s+w,y+a,g),Q(s+w,y+a,0),Q(s,y+a,0)],techo)
  }
  // Muro con huecos: huecos = [s, y, ancho, alto] sin traslaparse en s.
  f.muro=(mat,c,y0,y1,huecos=[],s0=0,s1=L)=>{
   let s=s0
   for(const [a,y,w,g] of [...huecos].sort((p,q)=>p[0]-q[0])){
    f.pa(mat,c,s,y0,a-s,y1-y0);f.pa(mat,c,a,y0,w,y-y0);f.pa(mat,c,a,y+g,w,y1-y-g);s=a+w
   }
   f.pa(mat,c,s,y0,s1-s,y1-y0)
  }
  // Vidriera con perfilería: k módulos a lo ancho y r a lo alto.
  f.vidriera=(s,y,w,a,d=.05,ancho=1.5,alto=1.5,perfil='#d5d8d6',tono=0x3d4c55)=>{
   const k=n===2?max(1,round(w/ancho)):1,r=n===2?max(1,round(a/alto)):1,q=w/k
   for(let i=0;i<k;i++){const u=(i*7+round(y*3+s))%60;f.pa('glass',tono+(i%4)*0x030303,s+i*q,y,q,a,d,[u,-1024,u+1,-1024,u+1,-1023,u,-1023])}
   if(!n)return
   for(let i=0;i<=k;i++)f.pa('solid',perfil,s+max(0,min(w-.07,q*i-.035)),y,.07,a,d+.03)
   for(let j=0;j<=r;j++)f.pa('solid',perfil,s,y+max(0,min(a-.07,a/r*j-.035)),w,.07,d+.035)
  }
  // Hojas de vidrio con manijas de acero.
  f.puerta=(s,y,w,a,d=.1,hojas=2)=>{
   f.vidriera(s,y,w,a,d,w/hojas,9,'#aeb2b1',0x2c363c)
   if(n===2)for(let i=0;i<hojas;i++)f.pa('steel','#d8dada',s+w/hojas*(i+(i%2?.12:.84)),y+.55,.045,1.3,d+.09)
  }
  f.letrero=(texto,s,y,a,d,c,o)=>letrero(b,Q,texto,s,y,a,d,c,o)
  return f
 }
 // Muros de un contorno con tapa. `lados` cambia el muro de un tramo: (cara,i)=>true si ya lo hizo.
 function prisma(anillo,y0,y1,mat,c,techo='#8d8b85',lados){
  const r=orden(anillo)
  for(let i=0;i<r.length;i++){const f=cara(r[i],r[(i+1)%r.length]);if(!lados?.(f,r[i],r[(i+1)%r.length]))f.pa(mat,c,0,y0,f.L,y1-y0)}
  if(techo)tapa(r,y1,mat===BRI?'solid':mat,techo)
 }
 const caja=(mat,c,u,v,w,d,y,a,giro=0)=>{
  const q=cos(giro),t=sin(giro),z=(i,j)=>[u+i*w/2*q-j*d/2*t,v+i*w/2*t+j*d/2*q]
  prisma([z(-1,1),z(1,1),z(1,-1),z(-1,-1)],y,y+a,mat,c,c)
 }
 // Mueble que se apoya en el terreno, no en la cota del conjunto.
 const mueble=(mat,c,u,v,w,d,y,a,giro=0)=>{const [x,z]=m.p(u,v);b.box(mat,c,x,y+a/2,z,w,a,d,m.giro+giro)}
 const barra=(mat,c,p,q,r,N=5,r2=r)=>b.rod(mat,c,P(...p),P(...q),r,r2,N)
 const poste=(mat,c,p,q,r,N=5,r2=r)=>b.rod(mat,c,S(...p),S(...q),r,r2,N)
 // Palma fénix: tronco corto y grueso y corona de hojas arqueadas. La vuelta es siempre la misma.
 function fenix(u,v,a=2.1,r=4.4){
  const N=n===2?15:9,pie=[u,v,.1],tope=a+.5
  b.rod('solid','#6b5a44',S(...pie),S(u,v,a),.42,.6,n===2?8:5)
  for(let i=0;i<N;i++){
   const g=i*2.399+u,alto=i%3,R=r*(alto===2?.72:1),c=cos(g),t=sin(g),w=.36,Q=(k,y,l)=>S(u+c*R*k-t*l,v+t*R*k+c*l,y)
   const y1=tope+[1.1,1.9,2.6][alto],y2=tope+[-.9,.5,1.9][alto],col=['#55703a','#66803f','#7a924b'][alto]
   b.face('solid',[Q(.04,tope,-.1),Q(.52,y1,-w),Q(.52,y1,w),Q(.04,tope,.1)],col)
   b.face('solid',[Q(.52,y1,-w),Q(1,y2,-.08),Q(1,y2,.08),Q(.52,y1,w)],col)
  }
 }
 return {b,n,m,T,base,P,S,tapa,piso,pisoLibre,fenix,cara,prisma,caja,mueble,barra,poste}
}

// Letras romanas de caja alta: trazos con grueso propio en una caja de alto 1, con remates.
// Recto [x0,y0,x1,y1,grueso]; arco [cx,cy,rx,ry,desde,hasta,grueso máximo] en grados; remate: x de cada pie o tope.
const G=.135,F=.055
const letras={
 A:[.9,[[0,0,.43,1,F],[.43,1,.86,0,G],[.17,.35,.68,.35,F]],[0,.86]],
 B:[.68,[[.14,0,.14,1,G],[.14,.97,.32,.97,F],[.14,.53,.34,.53,F],[.14,.03,.34,.03,F]],[.14],[.14],[[.31,.75,.25,.22,-90,90,G],[.34,.28,.29,.25,-90,90,G]]],
 C:[.92,[[.86,.76,.86,.95,F],[.86,.05,.86,.22,F]],[],[],[[.52,.5,.47,.49,42,318,G]]],
 D:[.9,[[.14,0,.14,1,G],[.14,.97,.36,.97,F],[.14,.03,.36,.03,F]],[.14],[.14],[[.36,.5,.48,.47,-90,90,G]]],
 E:[.66,[[.14,0,.14,1,G],[.14,.97,.54,.97,F],[.14,.52,.46,.52,F],[.14,.03,.58,.03,F],[.54,.84,.54,1,F],[.58,0,.58,.17,F],[.46,.44,.46,.6,F]],[.14],[.14]],
 F:[.6,[[.14,0,.14,1,G],[.14,.97,.52,.97,F],[.14,.52,.44,.52,F],[.52,.84,.52,1,F]],[.14],[.14]],
 G:[.98,[[.86,.76,.86,.95,F],[.86,.04,.86,.42,G]],[],[],[[.52,.5,.47,.49,42,318,G]],[[.86,.43]]],
 H:[.96,[[.14,0,.14,1,G],[.8,0,.8,1,G],[.14,.52,.8,.52,F]],[.14,.8],[.14,.8]],
 I:[.34,[[.16,0,.16,1,G]],[.16],[.16]],
 J:[.42,[[.24,.05,.24,1,G],[.24,.05,.04,-.12,F]],[],[.24]],
 L:[.62,[[.14,0,.14,1,G],[.14,.03,.55,.03,F],[.55,0,.55,.18,F]],[.14],[.14]],
 M:[1.12,[[.1,0,.18,1,F],[.18,1,.54,.03,G],[.54,.03,.9,1,F],[.9,1,1,0,G]],[.1,1],[.16,.92]],
 N:[.98,[[.14,0,.14,1,F],[.14,1,.84,0,G],[.84,0,.84,1,F]],[.14],[.1,.84]],
 O:[1.02,[],[],[],[[.5,.5,.46,.49,0,360,G]]],
 P:[.64,[[.14,0,.14,1,G],[.14,.97,.32,.97,F],[.14,.47,.32,.47,F]],[.14],[.14],[[.32,.72,.26,.25,-90,90,G]]],
 Q:[1.04,[[.5,.06,1.02,-.2,G]],[],[],[[.5,.5,.46,.49,0,360,G]]],
 R:[.8,[[.14,0,.14,1,G],[.14,.97,.32,.97,F],[.14,.5,.32,.5,F],[.36,.5,.74,.02,G]],[.14,.76],[.14],[[.32,.735,.25,.235,-90,90,G]]],
 S:[.62,[[.5,.76,.5,.94,F],[.08,.06,.08,.25,F]],[],[],[[.29,.75,.21,.23,40,270,G],[.29,.27,.24,.25,-140,90,G]]],
 T:[.82,[[.4,0,.4,1,G],[.04,.97,.76,.97,F],[.04,.82,.04,1,F],[.76,.82,.76,1,F]],[.4]],
 U:[.96,[[.14,.36,.14,1,G],[.8,.36,.8,1,F]],[],[.14,.8],[[.47,.36,.33,.35,180,360,G]]],
 V:[.88,[[.02,1,.43,0,G],[.43,0,.84,1,F]],[],[.02,.84]],
 Y:[.84,[[.02,1,.4,.48,G],[.4,.48,.78,1,F],[.4,0,.4,.5,G]],[.4],[.02,.78]],
 Z:[.78,[[.06,.97,.7,.97,F],[.7,.97,.06,.03,G],[.06,.03,.72,.03,F],[.06,.82,.06,1,F],[.72,0,.72,.18,F]]]
}
// Minúsculas de palo seco: la caja 1 es la altura de la x.
Object.assign(letras,{
 a:[.76,[[.66,0,.66,.68,G]],,,[[.38,.68,.28,.24,165,0,G],[.37,.29,.29,.21,0,360,G]]],
 b:[.8,[[.1,0,.1,1.45,G]],,,[[.42,.5,.3,.42,0,360,G]]],
 d:[.8,[[.72,0,.72,1.45,G]],,,[[.4,.5,.3,.42,0,360,G]]],
 e:[.78,[[.08,.5,.72,.5,G]],,,[[.4,.5,.32,.42,0,315,G]]],
 g:[.8,[[.72,-.1,.72,1,G]],,,[[.4,.5,.3,.42,0,360,G],[.42,-.1,.3,.25,200,360,G]]],
 i:[.3,[[.14,0,.14,1,G],[.14,1.2,.14,1.38,G]]],
 l:[.3,[[.14,0,.14,1.45,G]]],
 m:[1.2,[[.1,0,.1,1,G],[.58,0,.58,.66,G],[1.06,0,1.06,.66,G]],,,[[.34,.66,.24,.28,180,0,G],[.82,.66,.24,.28,180,0,G]]],
 n:[.8,[[.1,0,.1,1,G],[.7,0,.7,.64,G]],,,[[.4,.64,.3,.3,180,0,G]]],
 o:[.8,[],,,[[.4,.5,.32,.42,0,360,G]]],
 q:[.8,[[.72,-.4,.72,1,G]],,,[[.4,.5,.3,.42,0,360,G]]],
 r:[.56,[[.1,0,.1,1,G]],,,[[.4,.62,.3,.32,180,75,G]]],
 t:[.54,[[.22,.24,.22,1.36,G],[.02,.93,.5,.93,G]],,,[[.42,.24,.2,.2,180,280,G]]],
 u:[.8,[[.1,.36,.1,1,G],[.7,0,.7,1,G]],,,[[.4,.36,.3,.32,180,360,G]]],
 v:[.76,[[.06,1,.38,.03,G],[.38,.03,.7,1,G]]]
})
const tildes={'Á':['A',.43],'É':['E',.34],'Í':['I',.16],'Ó':['O',.5],'Ú':['U',.47]}
// opciones: romano (remates y contraste), mayor (alto de las iniciales), centro.
export function letrero(b,Q,texto,s,y,a,d,c,{romano=true,mixto=false,fino=.075,mayor=1.28,grueso=.15,aire=.12}={}){
 const partes=[...texto].map((l,i)=>{
  const [base,tx]=tildes[l]??[l],g=letras[base],e=a*((romano?!i||texto[i-1]===' ':mixto&&l!==l.toLowerCase())?mayor:1)
  return {g,tx,e,w:g?(g[0]+aire)*e:.42*a}
 })
 let x=s-partes.reduce((t,p)=>t+p.w,0)/2
 const w=f=>romano?max(f,fino):grueso,serifa=max(.05,fino*.8)
 for(const {g,tx,e,w:ancho} of partes){
  if(g){
   const q=(p0,q0,p1,q1,f)=>{
    const L=hypot(p1-p0,q1-q0),i=-(q1-q0)/L*f/2,j=(p1-p0)/L*f/2
    b.face('solid',[[p0-i,q0-j],[p1-i,q1-j],[p1+i,q1+j],[p0+i,q0+j]].map(([p,r])=>Q(x+p*e,y+r*e,d)),c)
   }
   for(const [p0,q0,p1,q1,f] of g[1]){
    // Sin remates no van las serifas verticales cortas.
    if(!romano&&f===F&&p0===p1&&abs(q1-q0)<.25)continue
    q(p0,q0,p1,q1,w(f))
   }
   if(romano){for(const k of g[2]??[])q(k-.13,.025,k+.13,.025,serifa);for(const k of g[3]??[])q(k-.13,.975,k+.13,.975,serifa)}
   for(const [cx,cy,rx,ry,t0,t1,f] of g[4]??[]){
    const N=max(3,round(abs(t1-t0)/26)),R=t=>[cx+rx*cos(t),cy+ry*sin(t)]
    for(let i=0;i<N;i++){
     const t=t0+(t1-t0)*i/N,r=t0+(t1-t0)*(i+1)/N,A=t*PI/180,B=r*PI/180
     const g0=romano?max(fino,F+(f-F)*abs(cos(A))):grueso,g1=romano?max(fino,F+(f-F)*abs(cos(B))):grueso
     const o=(t,k)=>[cx+(rx+k)*cos(t),cy+(ry+k)*sin(t)]
     b.face('solid',[o(A,-g0/2),o(A,g0/2),o(B,g1/2),o(B,-g1/2)].map(([p,r])=>Q(x+p*e,y+r*e,d)),c)
    }
   }
   for(const [p,r] of g[5]??[])if(romano)q(p-.14,r,p+.12,r,serifa);else q(p-.3,r,p,r,grueso)
   if(tx)q(tx-.04,1.1,tx+.12,1.3,.09)
  }
  x+=ancho
 }
}

// Ganchos de sedes.js para una lista de sitios. Cada sitio: nombre, m (marco), predios que reemplaza, celda que lo
// dibuja, celdas que toca, cota del piso, cuerpos [u0,u1,v0,v1] que chocan, muebles [u,v,ancho,largo,giro],
// elevados (lo que estorba arriba o abajo de un tablero, ver espacio.js), libres
// (cajas sin árboles), copas [u,v,alto,especie], zonas [tipo,contorno], plaza (cajas sin senderos genéricos),
// quitar [tipo,caja],
// pisar/nivel (piso elevado) y partes: piezas sueltas con su propia cota, {p:[u,v],giro,choca,arma}.
export function registro(sitios){
 const propios=new Set(sitios.flatMap(s=>s.predios)),celdas=s=>s.celdas??[s.celda]
 const estorba=(s,q)=>Object.values(s.cuerpos??{}).some(c=>enCaja(q,c,2.2))||(s.libres??[]).some(c=>enCaja(q,c))
 const sustituye=id=>propios.has(id)
 return {
  celdasHitos:[...new Set(sitios.flatMap(celdas))],sustituye,
  // La colisión es la de los volúmenes que se ven, no la huella catastral.
  huellasCentro:id=>propios.has(id)?[]:null,
  murosInstitucionales(id,rect){
   for(const s of sitios){
    const pon=(u,v,w,d,giro=0)=>{const q=s.m.p(u,v);if(celdaDe(q)===id)rect(...q,w,d,s.m.giro+giro,0,false)}
    if(s.celda===id)for(const [u0,u1,v0,v1] of Object.values(s.cuerpos??{}))rect(...s.m.p((u0+u1)/2,(v0+v1)/2),u1-u0,v1-v0,s.m.giro,0,false)
    for(const [u,v,w,d,giro] of s.muebles??[])pon(u,v,w,d,giro)
    for(const [u,v,w,d,giro=0] of s.elevados??[]){const q=s.m.p(u,v);if(celdaDe(q)===id)rect(...q,w,d,s.m.giro+giro,0,false,null,true)}
    for(const {p,giro=0,choca=[]} of s.partes??[])for(const [u,v,w,d,g=0] of choca)pon(p[0]+u*cos(giro)-v*sin(giro),p[1]+u*sin(giro)+v*cos(giro),w,d,giro+g)
   }
  },
  arboladoOnce(id,d){
   const [i,j]=id.split('_').map(Number)
   for(const s of sitios){
    if(!celdas(s).includes(id))continue
    d[3]=d[3].filter(t=>!estorba(s,s.m.local(t)))
    // Los senderos genéricos que cruzan la plaza traen sus bancas: sobran donde ya está dibujada.
    if(s.plaza)d[2]=d[2].filter(z=>z[0]!==6||!z[1].every(q=>s.plaza.some(c=>enCaja(s.m.local(q),c,1))))
    for(const [tipo,c] of s.quitar??[])d[2]=d[2].filter(z=>z[0]!==tipo||!z[1].every(q=>enCaja(s.m.local(q),c)))
    for(const [tipo,r] of s.zonas??[]){const q=recortar(r.map(p=>s.m.p(...p)),i*256-128,i*256+128,j*256-243,j*256+13);if(q.length>2)d[2].unshift([tipo,q])}
    for(const [u,v,a,tipo] of s.copas??[]){const q=s.m.p(u,v);if(celdaDe(q)===id)d[3].push([...q,a,tipo])}
   }
  },
  // Alto del piso que se camina sobre el terreno, donde hay gradas, rampas o plataformas.
  pisoMuelle(x,z,r=0){
   for(const s of sitios){
    if(!s.pisar)continue
    const [u,v]=s.m.local([x,z]);if(!enCaja([u,v],s.pisar))continue
    const y=s.nivel(u,v,r);return y==null?null:max(.19,s.cota()+y-altura(x,z))
   }
   return null
  },
  async prepararCelda(id){
   const [i,j]=id.split('_').map(Number)
   await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*150,j*256-115+b*150))))
  },
  *dibujar(b,t,n,d,h,T,mats){
   for(const s of sitios){
    if(!celdas(s).includes(t.id))continue
    const listo=k=>{k.agua=!!mats?.estanque;return k}
    if(s.celda===t.id)yield* s.arma(listo(piezas(b,h,T,n,s.m,s.cota())))
    for(const o of s.partes??[]){
     const q=s.m.p(...o.p);if(celdaDe(q)!==t.id)continue
     const g=s.m.giro+(o.giro??0)
     const pasos=o.arma(listo(piezas(b,h,T,n,marco(...q,cos(g),sin(g)),h(...q)+.2)),o)
     if(pasos?.next)yield* pasos
     yield
    }
   }
  }
 }
}
