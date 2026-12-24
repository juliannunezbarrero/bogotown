// Hitos singulares del centro histórico que el generador común dibujaba como
// bloques genéricos: Santuario del Carmen, Edificio Avianca, San Ignacio y el
// Colegio de San Bartolomé, Museo Colonial, Palacio de San Carlos, iglesia y
// convento de La Candelaria y Santa Clara. Sustituyen el predio por id y celda,
// conservan su huella de colisión y se funden por material en el lote de la celda.
// Lejos (n=0) quedan volumen, color y silueta; las torres y cúpulas siempre.
const predios={
 '8_36':[[2220856880,'Santuario del Carmen y su convento']],
 '7_33':[[2220619312,'Edificio Avianca']],
 '7_36':[
  [2220631564,'Iglesia de San Ignacio'],[2220631563,'Colegio Mayor de San Bartolomé'],
  [2220631565,'Museo Colonial'],[2220631566,'Museo Colonial, ala sur'],[2220631578,'Palacio de San Carlos']
 ],
 '8_35':[[2220852809,'Iglesia de La Candelaria'],[2220852808,'Convento de La Candelaria']],
 // Huella duplicada del mismo convento en la celda vecina: se suprime y se dibuja desde 8_35.
 '9_35':[[1783339862,'Convento de La Candelaria (duplicado)']],
 '6_36':[[2220394089,'Iglesia de Santa Clara']]
}
export const reemplazosHitos=Object.fromEntries(Object.entries(predios).map(([c,l])=>[c,l.map(p=>p[0])]))
export const prediosHitos=new Set(Object.values(reemplazosHitos).flat())
export const celdasHitos=Object.keys(predios)
export function sustituye(id,sector){return reemplazosHitos[sector]?.includes(id)??false}

// Plazoleta de San Bartolomé, en la esquina de la Carrera 7 con Calle 10: abierta entre el colegio y San Ignacio.
// No tiene predio en los datos porque no hay edificio. En orden: esquina de la escalinata, atrio de la iglesia,
// rincón de las dos alas y extremo de la Carrera 7.
const plazoleta=[[1761.6,9030.5],[1796.4,9034.1],[1793.8,9069.4],[1759.9,9066.9]]
// Muros con reja: por la Calle 10, de la escalinata al atrio, y por la Carrera 7.
const cercosPlazoleta=[[[1768.6,9031.2],[1796,9034]],[[1761.2,9037.6],[1760,9066]]],proceres=[1772,9034.2]
export function murosInstitucionales(id,rect){
 if(id!=='7_36')return
 for(const [[x,z],[u,v]] of cercosPlazoleta)rect((x+u)/2,(z+v)/2,Math.hypot(u-x,v-z),.6,Math.atan2(v-z,u-x))
 rect(...proceres,1.9,1.9,.1)
}

const cal='#f6f1e6',zocalo='#7b6c5b',piedra='#a69a85',piedraClara='#bdb19b',teja='#a35e47'
const madera='#4a382c',vidrio='#3a4547',hierro='#3f4642',oscuro='#2b2724'
const rojo='#a8473a',blanco='#f0e6d2'

const area=p=>p.reduce((s,[x,z],i)=>s+x*p[(i+1)%p.length][1]-z*p[(i+1)%p.length][0],0)
const dentro=(x,z,p)=>{
 let c=false
 for(let i=0,j=p.length-1;i<p.length;j=i++){
  const [a,b]=p[i],[u,v]=p[j]
  if((b>z)!==(v>z)&&x<(u-a)*(z-b)/(v-b)+a)c=!c
 }
 return c
}
const P=(F,u,v)=>[F.o[0]+u*F.ax[0]+v*F.ay[0],F.o[1]+u*F.ax[1]+v*F.ay[1]]
const marco=(o,ax,ay)=>({o,ax,ay})
// Una fachada: origen, dirección a lo largo y normal hacia afuera.
const fachada=(o,d,n)=>({o,d,n})

function taller(b,altura,T,n){
 function poli(m,c,pts,ref){
  let nx=0,ny=0,nz=0
  for(let i=0;i<pts.length;i++){
   const a=pts[i],d=pts[(i+1)%pts.length]
   nx+=(a[1]-d[1])*(a[2]+d[2]);ny+=(a[2]-d[2])*(a[0]+d[0]);nz+=(a[0]-d[0])*(a[1]+d[1])
  }
  const l=Math.hypot(nx,ny,nz)
  if(l<1e-7)return
  let cx=0,cy=0,cz=0
  for(const p of pts){cx+=p[0];cy+=p[1];cz+=p[2]}
  cx/=pts.length;cy/=pts.length;cz/=pts.length
  if(nx*(cx-ref[0])+ny*(cy-ref[1])+nz*(cz-ref[2])<0){pts=pts.slice().reverse();nx=-nx;ny=-ny;nz=-nz}
  let uv
  if(Math.abs(ny)>.7*l)uv=pts.flatMap(([x,,z])=>[x*.5,z*.5])
  else{
   const h=Math.hypot(nx,nz)||1,hx=nz/h,hz=-nx/h
   uv=pts.flatMap(([x,y,z])=>[(x*hx+z*hz)*.5,y*.5])
  }
  b.face(m,pts.map(([x,y,z])=>[x,y-altura(x,z),z]),c,uv)
 }
 const muro=(a,d,y0,y1,ref,m,c)=>poli(m,c,[[a[0],y0,a[1]],[d[0],y0,d[1]],[d[0],y1,d[1]],[a[0],y1,a[1]]],[ref[0],(y0+y1)/2,ref[1]])
 function losa(p,y,m,c,arriba=true){
  const tri=T.ShapeUtils.triangulateShape(p.map(([x,z])=>new T.Vector2(x,z)),[])
  for(const t of tri){
   const q=t.map(i=>p[i]),cx=(q[0][0]+q[1][0]+q[2][0])/3,cz=(q[0][1]+q[1][1]+q[2][1])/3
   poli(m,c,q.map(([x,z])=>[x,y,z]),[cx,y+(arriba?-1:1),cz])
  }
 }
 // Prisma de planta cualquiera (convexa): muros y tapa.
 function prisma(p,y0,y1,m,c,mt=m,ct=c){
  const cx=p.reduce((s,q)=>s+q[0],0)/p.length,cz=p.reduce((s,q)=>s+q[1],0)/p.length
  for(let i=0;i<p.length;i++)muro(p[i],p[(i+1)%p.length],y0,y1,[cx,cz],m,c)
  if(mt)losa(p,y1,mt,ct)
 }
 const rect=(F,u,v,w,d)=>[P(F,u-w/2,v-d/2),P(F,u+w/2,v-d/2),P(F,u+w/2,v+d/2),P(F,u-w/2,v+d/2)]
 const caja=(F,u,v,w,d,y0,y1,m,c,mt=m,ct=c)=>prisma(rect(F,u,v,w,d),y0,y1,m,c,mt,ct)
 // Franjas horizontales alternas con fase fija en yRef: el sello del Carmen.
 function rayas(p,y0,y1,yRef,banda,cA,cB,m='solid'){
  const cx=p.reduce((s,q)=>s+q[0],0)/p.length,cz=p.reduce((s,q)=>s+q[1],0)/p.length
  let k=Math.floor((y0-yRef)/banda)
  for(let y=y0;y<y1-1e-3;k++){
   const tope=Math.min(y1,yRef+(k+1)*banda)
   for(let i=0;i<p.length;i++)muro(p[i],p[(i+1)%p.length],y,tope,[cx,cz],m,k%2?cB:cA)
   y=tope
  }
 }
 const cajaRayada=(F,u,v,w,d,y0,y1,yRef,banda,cA,cB,ct=cB)=>{
  const p=rect(F,u,v,w,d)
  rayas(p,y0,y1,yRef,banda,cA,cB)
  losa(p,y1,'solid',ct)
 }
 // Sólido de revolución con perfil [[y,r],...]. Radio casi nulo cierra en punta.
 function tubo(x,z,perfil,lados,m,c,giro=0,tapa=false){
  const aro=r=>Array.from({length:lados},(_,i)=>{
   const a=giro+i*2*Math.PI/lados
   return [x+Math.cos(a)*r,z+Math.sin(a)*r]
  })
  for(let j=1;j<perfil.length;j++){
   const [y,r]=perfil[j-1],[t,s]=perfil[j],A=aro(r),D=aro(s)
   const ref=Math.abs(t-y)<1e-4?[x,y-1,z]:[x,(y+t)/2,z]
   for(let i=0;i<lados;i++){
    const k=(i+1)%lados,col=Array.isArray(c)?c[j%c.length]:c
    if(s<.01)poli(m,col,[[A[i][0],y,A[i][1]],[A[k][0],y,A[k][1]],[x,t,z]],ref)
    else if(r<.01)poli(m,col,[[x,y,z],[D[k][0],t,D[k][1]],[D[i][0],t,D[i][1]]],[x,t+1,z])
    else poli(m,col,[[A[i][0],y,A[i][1]],[A[k][0],y,A[k][1]],[D[k][0],t,D[k][1]],[D[i][0],t,D[i][1]]],ref)
   }
  }
  const [y,r]=perfil[perfil.length-1]
  if(tapa&&r>.01)losa(aro(r),y,'cement',Array.isArray(c)?c[0]:c)
 }
 function tuboRayado(x,z,y0,y1,yRef,banda,r,lados,cA,cB,giro=0){
  let k=Math.floor((y0-yRef)/banda)
  for(let y=y0;y<y1-1e-3;k++){
   const tope=Math.min(y1,yRef+(k+1)*banda)
   tubo(x,z,[[y,r],[tope,r]],lados,'solid',k%2?cB:cA,giro)
   y=tope
  }
 }
 // Cubierta a dos aguas centrada en (u,v). ejeU: cumbrera a lo largo de ax.
 function aguas(F,u,v,w,d,y,h,ejeU,ct,cf=null,vuelo=.45,mt='clay'){
  const [L,A]=ejeU?[w,d]:[d,w]
  const q=(a,s)=>ejeU?P(F,u+a,v+s):P(F,u+s,v+a)
  const ye=y-h*vuelo/(A/2),c=P(F,u,v)
  for(const s of [-1,1]){
   const e0=q(-L/2-vuelo,s*(A/2+vuelo)),e1=q(L/2+vuelo,s*(A/2+vuelo)),r0=q(-L/2-vuelo,0),r1=q(L/2+vuelo,0)
   poli(mt,ct,[[e0[0],ye,e0[1]],[e1[0],ye,e1[1]],[r1[0],y+h,r1[1]],[r0[0],y+h,r0[1]]],[c[0],y-4,c[1]])
  }
  if(cf)for(const a of [-1,1]){
   const p0=q(a*L/2,-A/2),p1=q(a*L/2,A/2),pc=q(a*L/2,0)
   poli('solid',cf,[[p0[0],y,p0[1]],[p1[0],y,p1[1]],[pc[0],y+h,pc[1]]],[c[0],y,c[1]])
  }
 }
 // Cubierta a cuatro aguas sobre un rectángulo del marco.
 function cuatroAguas(F,u,v,w,d,y,h,ct,vuelo=.5){
  const W=w+2*vuelo,D=d+2*vuelo,ejeU=W>=D,[L,A]=ejeU?[W,D]:[D,W]
  const q=(a,s)=>ejeU?P(F,u+a,v+s):P(F,u+s,v+a)
  const pend=h/(Math.min(w,d)/2),ye=y-pend*vuelo,yc=ye+pend*A/2
  const r=Math.max(0,(L-A)/2),c=P(F,u,v),ref=[c[0],y-6,c[1]]
  const e=[q(-L/2,-A/2),q(L/2,-A/2),q(L/2,A/2),q(-L/2,A/2)],k0=q(-r,0),k1=q(r,0)
  const at=(p,y)=>[p[0],y,p[1]]
  poli('clay',ct,[at(e[0],ye),at(e[1],ye),at(k1,yc),at(k0,yc)],ref)
  poli('clay',ct,[at(e[2],ye),at(e[3],ye),at(k0,yc),at(k1,yc)],ref)
  poli('clay',ct,[at(e[1],ye),at(e[2],ye),at(k1,yc)],ref)
  poli('clay',ct,[at(e[3],ye),at(e[0],ye),at(k0,yc)],ref)
 }
 // Elementos sobre una fachada f: t a lo largo, s hacia afuera.
 const en=(f,t,s=0)=>[f.o[0]+f.d[0]*t+f.n[0]*s,f.o[1]+f.d[1]*t+f.n[1]*s]
 function panel(f,t0,t1,y0,y1,s,m,c){
  const a=en(f,t0,s),d=en(f,t1,s),r=en(f,(t0+t1)/2,s-1)
  poli(m,c,[[a[0],y0,a[1]],[d[0],y0,d[1]],[d[0],y1,d[1]],[a[0],y1,a[1]]],[r[0],(y0+y1)/2,r[1]])
 }
 // El juego no dibuja el revés de una cara: el balcón, la cornisa o el dintel que vuela lleva también la de abajo.
 const bloque=(f,t0,t1,y0,y1,s0,s1,m,c,mt=m,ct=c)=>{
  const q=[en(f,t0,s0),en(f,t1,s0),en(f,t1,s1),en(f,t0,s1)]
  prisma(q,y0,y1,m,c,mt,ct)
  if(n===2&&s1-s0>=.3&&t1-t0>=.5&&y0-altura(...q[2])>1.8)losa(q,y0,m,c,false)
 }
 // Polígono plano sobre la fachada a partir de puntos [t,y].
 function plano(f,pts,s,m,c){
  const r=en(f,pts[0][0],s-1)
  const q=pts.map(([t,y])=>{const p=en(f,t,s);return [p[0],y,p[1]]})
  const cx=q.reduce((a,p)=>a+p[0],0)/q.length,cz=q.reduce((a,p)=>a+p[2],0)/q.length
  const ref=[cx-f.n[0],q.reduce((a,p)=>a+p[1],0)/q.length,cz-f.n[1]]
  for(let i=1;i+1<q.length;i++)poli(m,c,[q[0],q[i],q[i+1]],ref)
 }
 // Remates de vano: medio punto u ojival, en abanico desde el arranque.
 function remate(f,t,y,w,s,m,c,ojival=false){
  const forma=ojival?[[-1,0],[-.92,.36],[-.7,.66],[-.38,.88],[0,1.04],[.38,.88],[.7,.66],[.92,.36],[1,0]]
   :Array.from({length:9},(_,i)=>[-Math.cos(Math.PI*i/8),Math.sin(Math.PI*i/8)*.5])
  plano(f,[[t,y],...forma.map(([q,h])=>[t+q*w/2,y+h*w*(ojival?.85:1)])],s,m,c)
 }
 // Vano con marco: recto, de medio punto u ojival.
 function vano(f,t,y,w,h,s,c,marco=null,tipo='recto',m='solid'){
  if(marco){
   panel(f,t-w/2-.18,t+w/2+.18,y-.18,y+h+(tipo==='recto'?.18:0),s,'cement',marco)
   if(tipo!=='recto')remate(f,t,y+h,w+.36,s,'cement',marco,tipo==='ojival')
  }
  const z=s+(marco?.025:0)
  panel(f,t-w/2,t+w/2,y,y+h,z,m,c)
  if(tipo!=='recto')remate(f,t,y+h,w,z+.005,m,c,tipo==='ojival')
 }
 function disco(f,t,y,r,s,m,c,lados=14){
  const pts=Array.from({length:lados},(_,i)=>[t+Math.cos(i*2*Math.PI/lados)*r,y+Math.sin(i*2*Math.PI/lados)*r])
  plano(f,pts,s,m,c)
 }
 // Frontón dividido en franjas con la misma fase que los muros.
 function frontonRayado(f,t,y,w,h,s,yRef,banda,cA,cB){
  let k=Math.floor((y-yRef)/banda)
  for(let a=y;a<y+h-1e-3;k++){
   const b=Math.min(y+h,yRef+(k+1)*banda),wa=w/2*(1-(a-y)/h),wb=w/2*(1-(b-y)/h)
   const pts=wb>.02?[[t-wa,a],[t+wa,a],[t+wb,b],[t-wb,b]]:[[t-wa,a],[t+wa,a],[t,b]]
   plano(f,pts,s,'solid',k%2?cB:cA)
   a=b
  }
 }
 const vara=(p,y0,y1,r,c=hierro,m='solid')=>b.rod(m,c,[p[0],y0-altura(...p),p[1]],[p[0],y1-altura(...p),p[1]],r,r,5)
 function cruzEn(p,y,alto=1.6,c=hierro){
  vara(p,y,y+alto,.06,c)
  const a=[p[0]-.42,p[1]],d=[p[0]+.42,p[1]]
  b.rod('solid',c,[a[0],y+alto*.7-altura(...a),a[1]],[d[0],y+alto*.7-altura(...d),d[1]],.055,.055,5)
 }
 const barra=(a,d,r,c)=>b.rod('cement',c,[a[0],a[1]-altura(a[0],a[2]),a[2]],[d[0],d[1]-altura(d[0],d[2]),d[2]],r,r,4)
 const cota=(p)=>Math.min(...p.map(q=>altura(...q)))
 return {n,altura,poli,muro,losa,prisma,rect,caja,rayas,cajaRayada,tubo,tuboRayado,aguas,cuatroAguas,
  en,panel,bloque,plano,remate,vano,disco,frontonRayado,vara,barra,cruzEn,cota}
}

// Alas perimetrales sobre una planta: cada tramo largo es una crujía con
// cubierta de teja a cuatro aguas. Los vanos solo miran a la calle.
function* alas(k,p,o){
 const {prof=10,alto=9,pisos=2,pared=cal,zoc=zocalo,techo=teja,estilo='colonial',vecinos=[],ventana=3.6,minimo=3.2}=o
 // Cal y pintura van lisas; solo el colegio es de piedra.
 const mat=estilo==='colegio'?'cement':'solid'
 const s=Math.sign(area(p))||1
 for(let i=0;i<p.length;i++){
  const a=p[i],d=p[(i+1)%p.length],dx=d[0]-a[0],dz=d[1]-a[1],L=Math.hypot(dx,dz)
  if(L<minimo)continue
  const ux=dx/L,uz=dz/L,ix=-s*uz,iz=s*ux
  const D=Math.min(prof,o.profMax?.(L)??prof)
  const F={o:a,ax:[ux,uz],ay:[ix,iz]}
  const ha=k.altura(...a),hd=k.altura(...d),base=Math.max((ha+hd)/2,estilo==='colegio'?Math.max(ha,hd)-.6:-1e9) // las ventanas del colegio no se entierran en la esquina alta
  const yb=k.cota([a,d,P(F,0,D),P(F,L,D)])-.5,y=base+alto
  k.caja(F,L/2,D/2,L,D,yb,y,mat,pared,null)
  k.cuatroAguas(F,L/2,D/2,L,D,y,Math.min(2.6,D*.27),techo)
  const f={o:a,d:[ux,uz],n:[-ix,-iz]},mid=k.en(f,L/2,3)
  const calle=L>=5&&!vecinos.some(q=>dentro(mid[0],mid[1],q))
  k.panel(f,0,L,yb,base+.95,.05,mat,zoc)
  if(calle&&o.frente)yield* o.frente(f,L,base,i)
  else if(k.n&&calle){
   // En una esquina que no es recta el testero del ala vecina asoma delante del muro: los vanos van sobre él.
   const m=p.length,z=p[(i+2)%m],q0=p[(i+m-1)%m],testeros=[]
   for(const [e,r,signo] of [[a,q0,-1],[d,z,1]]){
    const l=Math.hypot(r[0]-e[0],r[1]-e[1]);if(l<minimo)continue
    const vx=signo*(r[0]-e[0])/l,vz=signo*(r[1]-e[1])/l,hondo=Math.min(prof,o.profMax?.(l)??prof)
    testeros.push(t=>{const w=signo<0?t:L-t,ex=-s*vz,ez=s*vx,g=w/Math.max(.2,(ex*ux+ez*uz)*(signo<0?1:-1));return g>=-1&&g<=hondo+1?g*-(ex*ix+ez*iz):0})
   }
   const asoma=t=>o.asoma===false?0:Math.max(0,...testeros.map(f=>Math.max(f(t-.95),f(t+.95))))
   const cuantos=Math.max(1,Math.floor((L-1.5)/ventana)),paso=L/cuantos
   for(let j=0;j<cuantos;j++){
    const t=(j+.5)*paso,sa=asoma(t)
    for(let q=0;q<pisos;q++){
     const yv=base+q*alto/pisos+(q?1.1:.9),hv=Math.min(2.4,alto/pisos-1.6)
     if(estilo==='colegio'){
      k.vano(f,t,yv,q?1.35:1.5,hv-.4,.06+sa,vidrio,'#d8c9a6',q===0||k.n===2?'medio':'recto')
     }else if(q===0&&j%3===1&&estilo!=='palacio')k.vano(f,t,base,1.7,2.6,.05+sa,madera,piedraClara)
     else{
      k.vano(f,t,yv,1.2,hv,.05+sa,q?vidrio:madera,'#dad2c0')
      if(k.n===2&&q>0&&(estilo==='colonial'||estilo==='palacio')){
       // Balcón de madera pintada con baranda de balaustres.
       const vb=o.baranda??(estilo==='palacio'?'#4a3a2c':'#3d4a3a')
       k.bloque(f,t-1.05,t+1.05,yv-.32,yv-.12,0,.85+sa,'cement','#6a5040')
       k.panel(f,t-1.05,t+1.05,yv+.72,yv+.8,.84+sa,'solid',vb)
       for(let r=-4;r<=4;r++)k.panel(f,t+r*.24-.025,t+r*.24+.025,yv-.12,yv+.72,.83+sa,'solid',vb)
      }
      if(k.n===2&&q===0&&estilo!=='colegio')for(let r=-2;r<=2;r++)k.panel(f,t+r*.24-.02,t+r*.24+.02,yv-.05,yv+hv+.05,.13+sa,'solid',hierro)
     }
    }
   }
   if(estilo==='colegio')k.panel(f,0,L,base+alto/pisos-.15,base+alto/pisos+.25,.09,'cement',piedraClara)
  }
  if(k.n||i%3===2)yield
 }
}

// ---------------------------------------------------------------- Carmen
// Guía real §A17 y foto h17: la torre de 57 m es la central del frontis sobre
// la Carrera 5; la cúpula del crucero llega a 40 m y también va a franjas.
function* carmen(k,d){
 const n=k.n
 const F=marco([1990.5,9251.9],[.9967,.0809],[-.0809,.9967])
 const y=k.altura(...P(F,0,0)),yb=k.cota([P(F,-6,0),P(F,48,-14.8),P(F,48,14.9),P(F,0,14.9),P(F,0,-14.8)])-.6
 const banda=.6,verde='#1f4a3c',crema='#e9dcc2'
 // Naves laterales, nave central y crucero, todo a franjas.
 k.caja(F,24,0,48.6,30.2,yb,y+.85,'cement','#8f857a',null)
 k.cajaRayada(F,24,0,48,29.7,y+.85,y+12,y,banda,blanco,rojo,'#7e3a2a')
 k.cajaRayada(F,24,0,44,12.6,y+12,y+21,y,banda,blanco,rojo)
 k.aguas(F,24.5,0,43,12.6,y+21,4.6,true,'#7e3a2a',null,.35)
 k.cajaRayada(F,30,0,9.5,29.7,y+12,y+19,y,banda,blanco,rojo)
 k.aguas(F,30,0,9.5,29.7,y+19,3.4,false,'#7e3a2a',blanco,.3)
 yield
 // Frontis: calles laterales con piñón ojival y puerta verde.
 const f=fachada(P(F,0,-14.85),F.ay,[-F.ax[0],-F.ax[1]])
 for(const t of [4.7,25])k.frontonRayado(f,t,y+12,8.6,3.6,.2,y,banda,blanco,rojo)
 k.panel(f,0,29.7,y+12,y+12.7,.3,'solid',blanco)
 for(const t of [.9,28.8]){
  const c=k.en(f,t,.5)
  k.tuboRayado(c[0],c[1],yb,y+17,y,banda,1.0,8,blanco,rojo,Math.PI/8)
  k.tubo(c[0],c[1],[[y+17,1.2],[y+17.5,1.2],[y+17.5,.9],[y+21.5,.01]],8,'solid',blanco,Math.PI/8)
 }
 if(n)for(const t of [4.7,25]){
  k.vano(f,t,y+.9,2.3,3.4,.25,verde,blanco,'ojival')
  k.vano(f,t,y+5.6,2.6,1.6,.25,crema,blanco,'ojival')
  k.plano(f,[[t-2.4,y+8.6],[t+2.4,y+8.6],[t,y+11.4]],.24,'solid',blanco)
 }
 // Escalinata de piedra crema con su puerta, delante de la torre.
 k.caja(F,-3,0,6,12.2,yb,y+2.9,'cement',crema)
 const fp=fachada(P(F,-6,-6.1),F.ay,[-F.ax[0],-F.ax[1]])
 if(n){
  k.vano(fp,6.1,y,2.4,2.5,.05,verde,crema)
  k.bloque(fp,.2,12,y+2.9,y+3.8,0,.35,'solid',blanco)
 }
 yield
 // Torre central de 57 m: tres cuerpos a franjas, linterna y chapitel.
 const T={o:P(F,4.2,0),ax:F.ax,ay:F.ay},tc=P(T,0,0)
 k.cajaRayada(T,0,0,9.6,9.6,yb,y+30.5,y,banda,blanco,rojo)
 const ft=fachada(P(T,-4.8,-4.8),F.ay,[-F.ax[0],-F.ax[1]])
 k.vano(ft,4.8,y+3,3.2,4.6,.05,verde,blanco,'ojival')
 k.vano(ft,4.8,y+8.4,3.0,2.2,.05,crema,blanco,'ojival')
 k.plano(ft,[[1.9,y+11],[7.7,y+11],[4.8,y+14.6]],.06,'solid',blanco)
 k.disco(ft,4.8,y+19.5,2.2,.06,'solid',blanco,16)
 k.disco(ft,4.8,y+19.5,1.65,.09,'glass','#40506a',16)
 for(const t of [.45,9.15])k.bloque(ft,t-.45,t+.45,y+.9,y+30.5,0,.5,'solid',blanco)
 k.caja(T,0,0,10.8,10.8,y+30.5,y+31.3,'solid',blanco)
 for(const [a,c] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
  const q=P(T,a*4.9,c*4.9)
  k.tubo(q[0],q[1],[[y+31.3,.5],[y+32.5,.5],[y+35.2,.01]],6,'solid',blanco)
 }
 k.cajaRayada(T,0,0,7.4,7.4,y+31.3,y+40.6,y,banda,blanco,rojo)
 k.caja(T,0,0,8.4,8.4,y+40.6,y+41.3,'solid',blanco)
 k.cajaRayada(T,0,0,5.8,5.8,y+41.3,y+48,y,banda,blanco,rojo)
 k.caja(T,0,0,6.6,6.6,y+48,y+48.6,'solid',blanco)
 for(const [o,dd,nn,w] of [[P(T,-3.7,-3.7),F.ay,[-F.ax[0],-F.ax[1]],7.4],[P(T,3.7,3.7),[-F.ay[0],-F.ay[1]],F.ax,7.4],[P(T,-3.7,3.7),F.ax,F.ay,7.4],[P(T,3.7,-3.7),[-F.ax[0],-F.ax[1]],[-F.ay[0],-F.ay[1]],7.4]]){
  const fc=fachada(o,dd,nn)
  for(const t of [w/2-1.1,w/2+1.1])k.vano(fc,t,y+33.6,1.3,4.4,.04,oscuro,blanco,'ojival')
  if(n)for(const t of [w/2-.85,w/2+.85])k.vano(fc,t,y+43,.9,3.4,-.76,oscuro,blanco,'ojival')
 }
 k.tubo(tc[0],tc[1],[[y+48.6,2.4],[y+51.6,2.4],[y+51.6,2.7],[y+52.1,2.7],[y+52.1,2.2],[y+53.6,1.7],[y+55,.9],[y+56,.01]],8,'solid',[blanco,blanco,blanco,blanco,blanco,rojo,blanco,rojo],Math.PI/8)
 if(n)k.disco(ft,4.8,y+50.1,.9,-2.53,'solid','#f7f1e2',12)
 k.cruzEn(tc,y+55.9,1.1)
 yield
 // Ventanales ojivales en los costados y en la nave alta.
 if(n){
  const sur=fachada(P(F,0,14.85),F.ax,F.ay),norte=fachada(P(F,0,-14.85),F.ax,[-F.ay[0],-F.ay[1]])
  for(const fc of [sur,norte]){
   for(let t=10.5;t<46;t+=6.2){
    k.vano(fc,t,y+3.4,1.7,5.6,.06,'#3e4c63',blanco,'ojival','glass')
    if(n===2){
     k.bloque(fc,t+2.6,t+3.6,yb,y+10.4,0,.9,'solid',blanco)
     k.tubo(...k.en(fc,t+3.1,.45),[[y+12,.42],[y+14.2,.01]],6,'solid',blanco)
    }
   }
  }
  const altaS=fachada(P(F,0,6.3),F.ax,F.ay),altaN=fachada(P(F,0,-6.3),F.ax,[-F.ay[0],-F.ay[1]])
  for(const fc of [altaS,altaN])for(let t=12;t<45;t+=5.2){
   if(t>24&&t<36)continue
   k.vano(fc,t,y+14,1.3,3.8,.05,'#3e4c63',blanco,'ojival','glass')
  }
 }
 yield
 // Cúpula de 40 m sobre el crucero: tambor y casquete a franjas, linterna.
 const cu=P(F,30,0)
 k.tuboRayado(cu[0],cu[1],y+19,y+27.4,y,banda,5.9,8,blanco,rojo,Math.PI/8)
 const perfil=[[y+27.4,6.3],[y+27.9,6.3],[y+27.9,5.8]],paso=[[y+29.2,5.6],[y+30.5,5.2],[y+31.8,4.6],[y+33,3.8],[y+34.1,2.8],[y+35,1.5]]
 k.tubo(cu[0],cu[1],[...perfil,...paso],16,'solid',[blanco,blanco,blanco,rojo,blanco,rojo,blanco,rojo,blanco],Math.PI/16)
 k.tubo(cu[0],cu[1],[[y+35,1.4],[y+37.4,1.4],[y+37.4,1.65],[y+37.8,1.65],[y+39.9,.01]],8,'solid',blanco,Math.PI/8)
 k.cruzEn(cu,y+39.8,1.2)
 if(n)for(let i=0;i<8;i++){
  const a=Math.PI/8+i*Math.PI/4+Math.PI/8,r=5.95
  const c=[cu[0]+Math.cos(a)*r,cu[1]+Math.sin(a)*r],tg=[-Math.sin(a),Math.cos(a)],nr=[Math.cos(a),Math.sin(a)]
  k.vano(fachada([c[0]-tg[0]*2,c[1]-tg[1]*2],tg,nr),2,y+21.6,1.1,3.2,.04,'#3e4c63',blanco,'ojival','glass')
 }
 yield
 // El resto de la manzana: convento y colegio salesiano en alas de dos y tres pisos.
 // La iglesia del Camarín, sobre la Calle 9, la dibuja teatrosHistorico.js.
 const convento=[[1984.5,9173.2],[2029,9177.3],[2030.2,9163],[2031.7,9164.5],[2090.6,9169.1],[2088.1,9259.6],[2067,9264.1],[2066,9257],[2054.2,9258.2],[2054.7,9266.7],[2039.7,9270],[2041.9,9240.9],[1989.6,9236.7],[1988.7,9232.9],[1984.7,9232.8],[1986.4,9175]]
 const vecinos=d?vecinosDe(d,2220856880):[]
 yield* alas(k,convento,{prof:11,alto:10.5,pisos:3,pared:'#e9e0cf',zoc:'#8a7966',vecinos,estilo:'convento'})
 const patio=[[2001,9176],[2073,9181],[2071,9227],[2001,9225]]
 k.losa(patio,k.cota(patio)+.15,'paving','#a59d90')
}

function vecinosDe(d,propio){
 return d[1].filter(p=>p[0]!==propio).map(p=>p[3])
}

// ---------------------------------------------------------------- Avianca
function* avianca(k,d,p){
 const n=k.n
 const F=marco([1841,8324.5],[1,0],[0,1])
 const y=k.altura(1841,8340),yb=k.cota(p)-.6
 // Basamento de dos pisos sobre toda la huella del predio.
 if(p){
  const q=area(p)>0?p:p.slice().reverse(),cx=1841,cz=8324.5
  for(let i=0;i<q.length;i++)k.muro(q[i],q[(i+1)%q.length],yb,y+8.2,[cx,cz],'cement','#b3aa9b')
  k.losa(q,y+8.2,'cement','#8d8780')
  if(n)for(let i=0;i<q.length;i++){
   const a=q[i],c=q[(i+1)%q.length],L=Math.hypot(c[0]-a[0],c[1]-a[1])
   if(L<4)continue
   const ux=(c[0]-a[0])/L,uz=(c[1]-a[1])/L,s=Math.sign(area(q))
   const f=fachada(a,[ux,uz],[s*uz,-s*ux])
   k.panel(f,.6,L-.6,y+.3,y+3.9,.04,'glass','#33414a')
   k.panel(f,.6,L-.6,y+4.6,y+7.4,.04,'glass','#33414a')
  }
 }
 yield
 // Guía §B7 y foto h23: torre de 43,7 x 31,7 m sobre plataforma, 161 m.
 // Caras largas (norte y sur) con ventana corrida y parteluces de aluminio;
 // testeros ciegos de concreto claro que enmarcan la retícula; remate plano.
 const W=42,D=30.5,y0=y+8.2,piso=3.97,pisos=38,yt=y0+pisos*piso
 const concreto='#b9ae9a',antepecho='#6e6258',ventana='#2f3438',aluminio='#9ea3a6'
 k.caja(F,0,0,W,D,y0,yt,'cement',antepecho,'cement','#7d776f')
 const largas=[fachada(P(F,-W/2,D/2),[1,0],[0,1]),fachada(P(F,W/2,-D/2),[-1,0],[0,-1])]
 for(const f of largas){
  for(let i=0;i<pisos;i++){
   const a=y0+i*piso
   k.panel(f,1.2,W-1.2,a+1.0,a+3.35,.03,'solid',ventana)
  }
  const paso=n===2?1.4:n?2.8:5.6
  for(let t=1.2+paso;t<W-1.2-.1;t+=paso)k.panel(f,t-.07,t+.07,y0,yt,.08,'solid',aluminio)
  yield
 }
 // Testeros ciegos, un poco salientes, con juntas de panel cada piso.
 for(const lado of [-1,1]){
  k.caja(F,lado*(W/2-.4),0,1.6,D+1.6,y0-.3,yt+1.6,'cement',concreto)
  if(n){
   const f=lado>0?fachada(P(F,W/2+.4,D/2+.8),[0,-1],[1,0]):fachada(P(F,-W/2-.4,-D/2-.8),[0,1],[-1,0])
   for(let i=1;i<pisos;i+=n===2?1:3)k.panel(f,0,D+1.6,y0+i*piso-.04,y0+i*piso+.04,.02,'solid','#a49a87')
  }
 }
 k.caja(F,0,0,W+1.6,D+1.6,yt,yt+1.6,'cement',concreto)
 k.caja(F,2,0,W-16,D-12,yt+1.6,yt+3,'cement','#8f897f')
}

// ---------------------------------------------------------------- San Ignacio
function* sanIgnacio(k){
 const n=k.n
 const F=marco([1808.8,9038.3],[.994,.1095],[-.1095,.994])
 const y=k.altura(...P(F,12.75,-.5)),yb=k.cota([P(F,-12,-7),P(F,26,0),P(F,26,78),P(F,0,78)])-.6
 // Guía §A9: muros laterales encalados, fachada de piedra con tres arcos;
 // foto h10: cúpula gris oscura sobre tambor claro y torre naranja y blanca.
 const muroBlanco='#e9e3d6',techo='#9a5a45',naranja='#cf7a52'
 k.caja(F,12.75,39,25.5,78,yb,y+15,'solid',muroBlanco,null)
 k.aguas(F,12.75,39.5,25.5,77,y+15,5.6,false,techo,muroBlanco,.4)
 k.caja(F,13,53.5,40,11.5,yb,y+15,'solid',muroBlanco,null)
 k.aguas(F,13,53.5,40,11.5,y+15,4.2,true,techo,muroBlanco,.4)
 k.caja(F,31.5,53.5,9,12,yb,y+11,'solid',muroBlanco,null)
 k.cuatroAguas(F,31.5,53.5,9,12,y+11,2.2,techo)
 yield
 // Cúpula del crucero, la más alta de la Colonia en Bogotá.
 const c=P(F,12.75,53.5)
 k.tubo(c[0],c[1],[[y+15,6.6],[y+22.4,6.6],[y+22.4,7.1],[y+23,7.1],[y+23,6.5],[y+26,6.1],[y+28.7,5.0],[y+30.8,3.2],[y+31.8,1.4]],16,'solid',[muroBlanco,muroBlanco,muroBlanco,muroBlanco,'#56595b','#56595b','#56595b','#56595b','#56595b'],Math.PI/16)
 k.tubo(c[0],c[1],[[y+31.8,1.3],[y+34.4,1.3],[y+34.4,1.6],[y+34.8,1.6],[y+36.4,.01]],8,'solid',[muroBlanco,muroBlanco,muroBlanco,muroBlanco,'#56595b'],Math.PI/8)
 k.cruzEn(c,y+36.3,1.5)
 if(n)for(let i=0;i<8;i++){
  const a=i*Math.PI/4+Math.PI/8,r=6.62,o=[c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r]
  const fc=fachada([o[0]+Math.sin(a)*1.5,o[1]-Math.cos(a)*1.5],[-Math.sin(a),Math.cos(a)],[Math.cos(a),Math.sin(a)])
  k.vano(fc,1.5,y+17.6,1.3,2.8,.02,vidrio,piedraClara,'medio')
 }
 yield
 // Fachada de piedra sobre la Calle 10: tres calles, dos cuerpos y frontón.
 const f=fachada(F.o,F.ax,[-F.ay[0],-F.ay[1]])
 k.bloque(f,0,25.5,yb,y+16.2,0,.6,'cement',piedra)
 k.bloque(f,6.4,19.1,y+16.2,y+20.4,0,.6,'cement',piedra)
 k.plano(f,[[5.8,y+20.4],[19.7,y+20.4],[12.75,y+24]],.62,'cement',piedra)
 k.plano(f,[[1.2,y+16.2],[6.4,y+16.2],[6.4,y+18.6]],.6,'cement',piedra)
 k.plano(f,[[24.3,y+16.2],[19.1,y+16.2],[19.1,y+18.6]],.6,'cement',piedra)
 k.cruzEn(k.en(f,12.75,.3),y+24,1.6)
 for(const h of [8.2,15.6])k.bloque(f,-.2,25.7,y+h,y+h+.75,.5,1.15,'cement',piedraClara)
 k.bloque(f,5.9,19.6,y+20.2,y+20.65,.5,1.05,'cement',piedraClara)
 if(n){
  for(const t of [.9,7.6,17.9,24.6])k.bloque(f,t-.55,t+.55,y+.4,y+15.6,.55,1.0,'cement',piedraClara)
  for(const t of [8.9,16.6])k.bloque(f,t-.5,t+.5,y+16.4,y+20.2,.55,.95,'cement',piedraClara)
  k.vano(f,12.75,y,3.7,5.2,.62,madera,piedraClara,'medio')
  k.vano(f,12.75,y+10.1,2.2,3.2,.62,vidrio,piedraClara,'medio')
  k.vano(f,12.75,y+17.3,1.3,1.6,.62,vidrio,piedraClara,'medio')
  for(const t of [4.25,21.25]){
   k.vano(f,t,y,2.5,3.9,.62,madera,piedraClara,'medio')
   k.vano(f,t,y+10.5,1.3,2.6,.62,vidrio,piedraClara,'medio')
  }
 }
 yield
 // Torre de piedra con campanario y chapitel, en la esquina con el colegio.
 const T={o:P(F,-6,-1.2),ax:F.ax,ay:F.ay}
 k.caja(T,0,0,10,10,yb,y+21,'solid',naranja,'solid',naranja)
 for(const [a,c] of [[-1,-1],[1,-1],[1,1],[-1,1]])k.caja(T,a*4.55,c*4.55,1.2,1.2,yb,y+21,'solid',muroBlanco)
 for(const h of [7,14])k.caja(T,0,0,10.4,10.4,y+h,y+h+.5,'solid',muroBlanco)
 k.caja(T,0,0,10.7,10.7,y+21,y+21.8,'solid',muroBlanco)
 k.caja(T,0,0,6.6,6.6,y+21.8,y+28,'cement',oscuro)
 for(const [a,c] of [[-1,-1],[1,-1],[1,1],[-1,1]])k.caja(T,a*3.9,c*3.9,2.2,2.2,y+21.8,y+28,'solid',naranja)
 for(const [a,c,w,dd] of [[0,-3.9,5.6,2.2],[0,3.9,5.6,2.2],[-3.9,0,2.2,5.6],[3.9,0,2.2,5.6]])k.caja(T,a,c,w,dd,y+26.3,y+28,'solid',muroBlanco)
 k.caja(T,0,0,10.6,10.6,y+28,y+28.8,'solid',muroBlanco)
 const tc=P(T,0,0)
 k.tubo(tc[0],tc[1],[[y+28.8,4.2],[y+30.6,3.6],[y+32.2,2.2],[y+33.1,.7]],8,'cement','#8e6a58',Math.PI/8)
 k.tubo(tc[0],tc[1],[[y+33.1,.6],[y+34.3,.6],[y+35,.01]],8,'cement',piedraClara,Math.PI/8)
 k.cruzEn(tc,y+35,1.3)
 if(n)for(const [o,dd,nn] of [[P(T,-5,-5),F.ax,[-F.ay[0],-F.ay[1]]],[P(T,-5,-5),F.ay,[-F.ax[0],-F.ax[1]]],[P(T,5,5),[-F.ax[0],-F.ax[1]],F.ay],[P(T,5,5),[-F.ay[0],-F.ay[1]],F.ax]]){
  const fc=fachada(o,dd,nn)
  k.vano(fc,5,y+8.6,1.1,2.4,.04,vidrio,muroBlanco,'medio')
  k.disco(fc,5,y+17.4,1.25,.05,'solid','#f4f0e6',12)
 }
}

// ---------------------------------------------------------------- San Bartolomé
// Fotos de calle de la Calle 10, ago-2025, y foto esférica de la plazoleta, jul-2016: tres pisos de piedra ocre. Abajo y en el
// segundo, un arco ancho por tramo; arriba, dos arquillos. Cornisa en cada piso y pináculos sobre la última.
const ocre='#c9b48c',ALTO=15.6
function* arqueria(k,f,t0,t1,y,pinaculos=false){
 const L=t1-t0,m=Math.max(1,Math.round(L/3.05)),w=L/m,claro='#d8c9a6'
 k.panel(f,t0,t1,k.cota([k.en(f,t0),k.en(f,t1)])-.4,y+.75,.12,'cement',piedra)
 if(!k.n)return
 for(let j=0;j<m;j++){
  const t=t0+(j+.5)*w,a=Math.min(1.95,w*.64)
  if(k.n<2){for(const [g,h] of [[1,3.1],[6.5,2.9],[11.3,2.1]])k.panel(f,t-a/2,t+a/2,y+g,y+g+h,.05,'solid',vidrio);continue}
  k.vano(f,t,y+1,a,2.35,.06,vidrio,claro,'medio');k.vano(f,t,y+6.5,a,2.05,.06,vidrio,claro,'medio')
  for(const g of [-.56,.56])k.vano(f,t+g,y+11.3,.72,1.6,.06,vidrio,claro,'medio')
  // Barrotes del primer piso y peinazos del segundo.
  for(const g of [-.5,0,.5])k.panel(f,t+g-.03,t+g+.03,y+1,y+3.7,.12,'solid',oscuro)
  k.panel(f,t-a/2,t+a/2,y+7.7,y+7.78,.12,'solid',claro)
  if(j)k.panel(f,t0+j*w-.24,t0+j*w+.24,y+.75,y+ALTO-.6,.14,'cement','#d2be96')
  if(j%4===3)yield
 }
 for(const [g,h,v] of [[5.35,.4,.42],[10.25,.35,.38],[ALTO-.6,.65,.62]])k.n<2?k.panel(f,t0,t1,y+g,y+g+h,.12,'cement',piedraClara):k.bloque(f,t0,t1,y+g,y+g+h,0,v,'cement',piedraClara)
 if(pinaculos&&k.n===2)for(let j=0;j<=m;j++){const c=k.en(f,Math.min(t1-.3,Math.max(t0+.3,t0+j*w)),.3);k.tubo(c[0],c[1],[[y+ALTO,.2],[y+ALTO+.45,.2],[y+ALTO+.6,.3],[y+ALTO+1.5,.02]],4,'cement',piedraClara,Math.PI/4)}
 yield
}
function* sanBartolome(k,d){
 const vecinos=d?vecinosDe(d,2220631563):[]
 const resto=[[1757.9,9067],[1793.5,9069.7],[1795.5,9044.5],[1808.4,9045.4],[1804.3,9081.1],[1798,9080.5],[1794.6,9112.3],[1800,9112.8],[1799.6,9116.5],[1828.3,9118.5],[1828.7,9114.2],[1843.7,9115.3],[1843.8,9112.6],[1863.2,9113.9],[1862.3,9137.5],[1857.9,9140.7],[1755.6,9132]]
 // Bloque ciego (0 a 8 m) y tramo de la portada (8 a 14,6 m) en el extremo de la Carrera 7; de ahí al rincón, arcos.
 function* frente(f,L,base,i){
  // El bloque ciego voltea 5 m sobre la Carrera 7: los arcos de esa cara llegan hasta él.
  if(i>1){yield* arqueria(k,f,0,i===resto.length-1?L-5.4:L,base);return}
  yield* arqueria(k,f,i?0:14.6,L,base,true)
  if(i)return
  const y=base,yb=k.cota([k.en(f,0),k.en(f,15)])-.5
  k.bloque(f,0,8,yb,y+18.8,-5,.7,'cement','#cbb68d');k.bloque(f,8,14.6,yb,y+ALTO+.3,-1,.55,'cement',ocre)
  k.panel(f,0,14.6,yb,y+.9,.72,'cement',piedra);yield
  if(!k.n)return
  // Portada: puerta en arco, ventanal del segundo piso, tres arquillos arriba y columnas pareadas en los tres pisos.
  k.vano(f,11.3,y+.1,2.3,3,.58,madera,piedraClara,'medio');k.vano(f,11.3,y+6.4,2.4,2.2,.58,vidrio,piedraClara,'medio')
  for(const g of [-1.15,0,1.15])k.vano(f,11.3+g,y+11.3,.8,1.7,.58,vidrio,piedraClara,'medio')
  // Nicho con su busto en el bloque liso.
  k.vano(f,4,y+.4,2.1,2.6,.72,'#b39f78',piedraClara,'medio');yield
  for(const [g,h] of [[5.35,.4],[10.25,.35],[ALTO-.3,.65]])k.bloque(f,7.9,14.8,y+g,y+g+h,.5,1,'cement',piedraClara)
  k.bloque(f,-.1,8.1,y+18.8,y+19.1,-5.1,.85,'cement',piedraClara)
  if(k.n<2)return
  for(const g of [8.6,9.35,13.25,14])for(const [a,b] of [[.9,5.3],[5.8,10.2],[10.65,ALTO-.35]]){const c=k.en(f,g,.72);k.tubo(c[0],c[1],[[y+a,.2],[y+b,.17]],6,'cement','#dccaa2')}
  k.bloque(f,3.6,4.4,y+.4,y+1.5,.7,1.15,'cement',piedraClara);const c=k.en(f,4,.95);k.tubo(c[0],c[1],[[y+1.5,.28],[y+1.9,.3],[y+2.05,.12],[y+2.2,.17],[y+2.45,.13],[y+2.55,.01]],7,'solid','#4a4a42')
  // Tres astas con las banderas de Colombia y Bogotá y la del colegio.
  for(const [g,cs] of [[1.6,['#e8c22e','#2f4f8f','#b8312f']],[4,['#e8c22e','#b8312f']],[6.4,['#2f4f8f','#e6e4dc']]]){
   const p=k.en(f,g,-.6),q=k.en(f,g+.9,-.6);k.vara(p,y+19,y+23.4,.05,'#d8d8d0')
   cs.forEach((co,j)=>{const a=y+23.2-1.7*j/cs.length,z=a-1.7/cs.length;for(const lado of [.5,-.5]){const o=k.en(f,g+.45,-.6-lado);k.poli('solid',co,[[p[0],z,p[1]],[q[0],z,q[1]],[q[0],a,q[1]],[p[0],a,p[1]]],[o[0],(a+z)/2,o[1]])}})
  }
  yield
 }
 yield* alas(k,resto,{prof:10,alto:ALTO,pisos:3,pared:ocre,zoc:piedra,techo:'#8f4038',estilo:'colegio',vecinos,frente})
 // Cúpula oscura de la esquina de la Carrera 7 con Calle 9.
 const c=[1759.6,9129],y=k.altura(...c),la=k.n===2?14:8
 k.tubo(c[0],c[1],[[y+ALTO-.5,3.9],[y+20,3.9]],la,'cement','#ddd3bd',0,true);k.tubo(c[0],c[1],[[y+20,4.3],[y+20.5,4.3],[y+21.6,3.9],[y+23.2,2.9],[y+24.3,1.3],[y+24.6,.75],[y+25.9,.75],[y+26.6,.01]],la,'solid','#33383c')
 k.vara(c,y+26.4,y+29.5,.05);yield
}
// Suelo de ladrillo en cuadros con guías de piedra, muros con reja, entrada abierta y el prócer togado en su pedestal.
// En la realidad está algo más de un metro sobre la Calle 10, con escalinata: el relieve del juego es plano ahí y
// se camina sobre él, así que va a nivel y la entrada queda marcada con losas.
function* plazoletaSB(k){
 const [A,B,C,D]=plazoleta,en=(u,v)=>{const p=[A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u],q=[D[0]+(C[0]-D[0])*u,D[1]+(C[1]-D[1])*u];return [p[0]+(q[0]-p[0])*v,p[1]+(q[1]-p[1])*v]}
 const N=[2,4,8][k.n],piso=(q,h,m,c)=>{const p=q.map(([x,z])=>[x,k.altura(x,z)+h,z]);k.poli(m,c,p,[p[0][0],p[0][1]-5,p[0][2]])}
 for(let i=0;i<N;i++){for(let j=0;j<N;j++)piso([en(i/N,j/N),en((i+1)/N,j/N),en((i+1)/N,(j+1)/N),en(i/N,(j+1)/N)],.2,'paving','#bd8168');if(k.n===2&&i%2)yield}
 yield
 if(!k.n)return
 const g=.009
 if(k.n===2)for(let i=0;i<=N;i++)for(let j=0;j<N;j++){const t=Math.min(1-g,Math.max(g,i/N));piso([en(t-g,j/N),en(t+g,j/N),en(t+g,(j+1)/N),en(t-g,(j+1)/N)],.222,'cement','#aca596');piso([en(j/N,t-g),en((j+1)/N,t-g),en((j+1)/N,t+g),en(j/N,t+g)],.226,'cement','#aca596')}
 yield
 for(const [a,e] of cercosPlazoleta){
  const L=Math.hypot(e[0]-a[0],e[1]-a[1]),u=[(e[0]-a[0])/L,(e[1]-a[1])/L],m=[u[1],-u[0]],f=fachada(a,u,m),r=fachada(a,u,[-m[0],-m[1]]),n=Math.ceil(L/7)
  for(let i=0;i<n;i++){
   const t0=L*i/n,t1=L*(i+1)/n,y=(k.altura(...k.en(f,t0))+k.altura(...k.en(f,t1)))/2
   k.bloque(f,t0,t1,y-.4,y+1.1,-.25,.25,'cement','#bba982');k.bloque(f,t0,t1,y+1.1,y+1.22,-.31,.31,'cement',piedraClara)
   if(k.n<2)continue
   for(const w of [f,r]){
    for(const h of [1.4,2.35])k.panel(w,t0,t1,y+h,y+h+.05,.02,'solid',hierro)
    for(let t=t0+.12;t<t1;t+=.3)k.panel(w,t-.018,t+.018,y+1.2,y+2.62,.012,'solid',hierro)
   }
   k.vara(k.en(f,t0+.1),y+1.2,y+2.85,.05);yield
  }
 }
 // Losas de la entrada, donde va la escalinata.
 for(let i=0;i<4;i++)piso([en(.01,i*.024),en(.2,i*.024),en(.2,i*.024+.02),en(.01,i*.024+.02)],.235,'cement',i%2?'#b8b0a0':'#a39b8b')
 // Pedestal y figura de toga.
 const [x,z]=proceres,y=k.altura(x,z),F=marco([x,z],[.994,.107],[-.107,.994])
 k.caja(F,0,0,1.8,1.8,y-.3,y+.6,'cement',piedra);k.caja(F,0,0,1.25,1.25,y+.6,y+2.9,'cement','#a99b80');k.caja(F,0,0,1.5,1.5,y+2.9,y+3.12,'cement',piedraClara)
 const la=k.n===2?9:5,br='#3b3d37';k.tubo(x,z,[[y+3.12,.56],[y+4.2,.42],[y+5,.46],[y+5.35,.34],[y+5.5,.12]],la,'solid',br);k.tubo(x,z,[[y+5.46,.1],[y+5.62,.17],[y+5.82,.16],[y+5.95,.01]],la,'solid',br)
 if(k.n===2)for(const v of [-1,1]){const a=P(F,v*.42,.05),e=P(F,v*.3,-.42);k.barra([a[0],y+5.15,a[1]],[e[0],y+4.45,e[1]],.12,br)}
 yield
}

// ---------------------------------------------------------------- Museo Colonial y San Carlos
function* colonial(k,d,lista){
 for(const [p,id,o] of lista){
  if(!p)continue
  yield* alas(k,p,{...o,vecinos:vecinosDe(d,id)})
 }
}
function* sanCarlos(k,d,p){
 if(!p)return
 // Las alas se retiran del frente: la fachada de piedra que va delante es otra.
 const atras=p.map(([x,z])=>[[1873.2,9038.5],[1911.1,9041.9]].some(([a,c])=>Math.hypot(x-a,z-c)<.6)?[x-.15,z+1.9]:[x,z])
 yield* alas(k,atras,{prof:11,alto:11.5,pisos:2,pared:'#efe9dc',zoc:'#7c7062',estilo:'palacio',vecinos:vecinosDe(d,2220631578),ventana:3.3})
 // Frente de sillería sobre la Calle 10 (ficha 003106026004 del IDPC): ventanas cuadradas abajo, altas en el
 // piso noble, ático con ventanas menudas y portada de columnas con balcón y pináculos.
 const a=[1873.2,9038.5],c=[1911.1,9041.9],L=Math.hypot(c[0]-a[0],c[1]-a[1]),u=[(c[0]-a[0])/L,(c[1]-a[1])/L]
 const f=fachada(a,u,[u[1],-u[0]]),m=L/2,y=k.altura(...k.en(f,m,.6)),sillar='#d3ba93',clara='#dfc8a3',moldura='#b39c78'
 const base=Math.min(k.altura(...k.en(f,0)),k.altura(...k.en(f,L)))-.5
 k.bloque(f,0,L,base,y+13.2,-3.5,.2,'concretoFoto',sillar,'solid','#8f7463')
 for(const [v,h,s] of [[5.05,.22,.3],[10.15,.42,.55],[13,.3,.35]])k.bloque(f,-.05,L+.05,y+v,y+v+h,.1,s,'concretoFoto',moldura)
 yield
 const puesto=(L-7)/2
 for(const t of [0,1,2,3].flatMap(i=>[(i+.5)*puesto/4,L-(i+.5)*puesto/4])){
  k.vano(f,t,y+1.9,1.4,1.9,.21,vidrio,clara)
  k.vano(f,t,y+5.75,1.4,3.1,.21,vidrio,clara)
  k.vano(f,t,y+11.2,1.25,.95,.21,vidrio,clara)
 }
 yield
 k.vano(f,m,y+11.2,1.25,.95,.21,vidrio,clara)
 k.bloque(f,m-3.3,m+3.3,base,y+.12,.2,1,'concretoFoto',moldura)
 for(const q of [-1,1]){
  k.bloque(f,m+q*2.75-.4,m+q*2.75+.4,y+.12,y+1.7,.2,.8,'concretoFoto',clara)
  k.bloque(f,m+q*2.75-.28,m+q*2.75+.28,y+1.7,y+4.9,.2,.62,'concretoFoto',clara)
  if(k.n){k.bloque(f,m+q*2.75-.3,m+q*2.75+.3,y+5.75,y+6.5,.2,.75,'concretoFoto',clara);k.bloque(f,m+q*2.75-.14,m+q*2.75+.14,y+6.5,y+7.2,.3,.6,'concretoFoto',clara)}
 }
 k.bloque(f,m-3.3,m+3.3,y+4.9,y+5.75,.2,.95,'concretoFoto',clara)
 k.vano(f,m,y+.12,2.7,4.1,.22,madera,clara)
 k.bloque(f,m-1.35,m+1.35,y+5.75,y+9.3,.2,.36,'concretoFoto',clara)
 k.vano(f,m,y+5.95,1.45,2.6,.37,vidrio,clara)
 k.bloque(f,m-1.7,m+1.7,y+9.05,y+9.45,.2,.6,'concretoFoto',moldura)
}

// ---------------------------------------------------------------- La Candelaria
function* candelaria(k,d){
 const n=k.n
 const F=marco([2109.5,8929.8],[.9954,.0955],[.0955,-.9954])
 const y=k.altura(...P(F,11,0)),yb=k.cota([P(F,0,0),P(F,22,0),P(F,20,43),P(F,3,43)])-.6
 // Foto h16 y guía §A16: templo ocre con dos torres de cupulín oscuro,
 // frontón con cruz entre ellas y portada de piedra; claustro encalado al lado.
 const ocre='#e4cf98',moldura='#f1e6c6',cupulin='#4f5355'
 k.caja(F,11.5,22,17.5,44,yb,y+12,'solid',ocre,null)
 k.aguas(F,11.5,22,17.5,44,y+12,4.4,false,teja,ocre,.45)
 k.caja(F,20.6,17,3.2,33,yb,y+8,'solid',ocre,null)
 k.cuatroAguas(F,20.6,17,3.2,33,y+8,1.2,teja,.3)
 yield
 const f=fachada(F.o,F.ax,[-F.ay[0],-F.ay[1]])
 k.panel(f,6.4,15.6,yb,y+.95,.05,'cement',piedra)
 k.bloque(f,6.2,15.8,y+12,y+12.6,0,.5,'solid',moldura)
 k.plano(f,[[6.4,y+12.6],[15.6,y+12.6],[11,y+16.4]],.06,'solid',ocre)
 k.bloque(f,10.5,11.5,y+16,y+17,0,.5,'solid',moldura)
 k.cruzEn(k.en(f,11,.25),y+17,1.8,'#c9a24a')
 k.bloque(f,8.4,13.6,y-.3,y+7.4,0,.4,'cement',piedra)
 k.plano(f,[[8.1,y+7.4],[13.9,y+7.4],[11,y+8.9]],.41,'cement',piedra)
 if(n){
  k.vano(f,11,y,2.7,4.3,.42,madera,piedraClara,'medio')
  k.disco(f,11,y+10.4,.9,.06,'solid',moldura,10)
  if(n===2)for(const t of [8.8,13.2])k.bloque(f,t-.3,t+.3,y,y+6.6,.4,.75,'cement',piedraClara)
 }
 // Dos torres: tres cuerpos con cornisas claras, arcos y cupulín gris.
 for(const ut of [3.2,18.8]){
  const T={o:P(F,ut,3.2),ax:F.ax,ay:F.ay},tc=P(T,0,0)
  k.caja(T,0,0,6.4,6.4,yb,y+13.5,'solid',ocre,'solid',ocre)
  k.caja(T,0,0,6.9,6.9,y+13.5,y+14.2,'solid',moldura)
  k.caja(T,0,0,5.6,5.6,y+14.2,y+19.6,'solid',ocre)
  k.caja(T,0,0,6.1,6.1,y+19.6,y+20.2,'solid',moldura)
  k.caja(T,0,0,4.8,4.8,y+20.2,y+23.4,'solid',ocre)
  k.caja(T,0,0,5.3,5.3,y+23.4,y+23.9,'solid',moldura)
  k.tubo(tc[0],tc[1],[[y+23.9,2.4],[y+25,2.3],[y+26.1,1.8],[y+26.9,1.0],[y+27.2,.45],[y+28.3,.45],[y+28.9,.01]],8,'solid',cupulin,Math.PI/8)
  k.cruzEn(tc,y+28.8,1,hierro)
  for(const [o,dd,nn] of [[P(T,-3.2,-3.2),F.ax,[-F.ay[0],-F.ay[1]]],[P(T,-3.2,-3.2),F.ay,[-F.ax[0],-F.ax[1]]],[P(T,3.2,3.2),[-F.ax[0],-F.ax[1]],F.ay],[P(T,3.2,3.2),[-F.ay[0],-F.ay[1]],F.ax]]){
   const fc=fachada(o,dd,nn)
   k.vano(fc,3.2,y+15.4,1.5,2.6,-.35,oscuro,moldura,'medio')
   if(n){
    k.vano(fc,3.2,y+20.9,1.1,1.6,-.75,oscuro,moldura,'medio')
    k.vano(fc,3.2,y+9.2,1.0,2.0,.04,oscuro,moldura,'medio')
   }
  }
 }
 if(n)k.panel(fachada(P(F,0,0),F.ax,[-F.ay[0],-F.ay[1]]),0,6.4,yb,y+.95,.06,'cement',piedra)
 yield
 const conv=d?.[1].find(p=>p[0]===2220852808)?.[3]
 if(conv)yield* alas(k,conv,{prof:9,alto:8.6,pisos:2,pared:cal,vecinos:vecinosDe(d,2220852808)})
}

// ---------------------------------------------------------------- Santa Clara
function* santaClara(k){
 const n=k.n
 const F=marco([1631.7,9128.4],[-.0636,.998],[-.998,-.0636])
 const y=k.altura(...P(F,27,0)),yb=k.cota([P(F,0,0),P(F,55,0),P(F,55,12.5),P(F,0,12.5)])-.6
 // Muro ciego: zócalo alto de piedra y paño de ladrillo, contrafuertes y teja.
 k.caja(F,27.5,6.25,55,12.5,yb,y+3.4,'cement','#978c79',null)
 k.caja(F,27.5,6.25,55,12.5,y+3.4,y+13,'brick','#b0735a',null)
 k.aguas(F,27.5,6.25,55,12.5,y+13,4.2,true,'#9a5945','#b0735a',.5)
 k.caja(F,42.5,16.8,9,8.4,k.cota([P(F,38,12.5),P(F,47,21)])-.5,y+6.5,'solid',cal,null)
 k.cuatroAguas(F,42.5,16.8,9,8.4,y+6.5,1.8,teja)
 yield
 const f=fachada(F.o,F.ax,[-F.ay[0],-F.ay[1]])
 for(const t of [3.5,17,30,44,52.2])k.bloque(f,t-.7,t+.7,yb,y+(n?9.5:8),0,1.3,'cement','#978c79')
 // Dos portadas laterales de piedra, como en las iglesias de convento de monjas.
 for(const t of [11,37.5]){
  k.bloque(f,t-2.4,t+2.4,yb,y+6.4,0,.45,'cement',piedra)
  k.plano(f,[[t-2.7,y+6.4],[t+2.7,y+6.4],[t,y+7.7]],.46,'cement',piedra)
  if(n)k.vano(f,t,y,2.2,3.6,.47,madera,piedraClara,'medio')
 }
 if(n)for(const t of [8,24,34,48])k.vano(f,t,y+9.6,1.1,1.6,.05,vidrio,piedraClara,'medio')
 // Espadaña sobre el hastial norte, con dos troneras para las campanas.
 const fn=fachada(P(F,0,12.5),[-F.ay[0],-F.ay[1]],[-F.ax[0],-F.ax[1]])
 k.bloque(fn,3.6,8.9,y+13,y+19.2,-.1,.75,'solid',cal)
 k.bloque(fn,3.4,9.1,y+19.2,y+19.6,-.2,.9,'cement',piedraClara)
 k.plano(fn,[[3.6,y+19.6],[8.9,y+19.6],[6.25,y+21.2]],.76,'solid',cal)
 k.cruzEn(k.en(fn,6.25,.3),y+21.2,1.2)
 for(const t of [5,7.5]){
  k.vano(fn,t,y+15,.95,2.1,.77,oscuro,null,'medio')
  if(n===2){
   const c=k.en(fn,t,.3)
   k.tubo(c[0],c[1],[[y+15.3,.38],[y+16,.3],[y+16.6,.12]],8,'solid','#6b5a3a')
  }
 }
}

function anillo(d,id){
 const p=d?.[1].find(q=>q[0]===id)?.[3]
 return p?(area(p)>0?p:p.slice().reverse()):null
}
export function* dibujar(b,t,n,d,altura,T){
 if(!predios[t.id])return
 const k=taller(b,altura,T,n)
 switch(t.id){
 case '8_36':
  yield* carmen(k,d)
  break
 case '7_33':
  yield* avianca(k,d,anillo(d,2220619312))
  break
 case '7_36':
  yield* sanIgnacio(k)
  yield* sanBartolome(k,d)
  yield* plazoletaSB(k)
  yield* colonial(k,d,[
   [anillo(d,2220631565),2220631565,{prof:8.5,alto:9.8,pisos:2,pared:'#efe8da'}],
   [anillo(d,2220631566),2220631566,{prof:7,alto:5.4,pisos:1,pared:'#efe8da'}]
  ])
  yield* sanCarlos(k,d,anillo(d,2220631578))
  break
 case '8_35':
  yield* candelaria(k,d)
  break
 case '6_36':
  yield* santaClara(k)
  break
 }
 yield
}
// Las piezas de dibujo las comparte teatrosHistorico.js.
export {taller,marco,fachada,P,alas,dentro,area}
