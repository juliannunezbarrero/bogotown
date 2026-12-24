// Piezas comunes de Salitre occidental: caras que se leen desde la calle, volúmenes y muro cortina.
export const LAD='ladrilloFoto',PAN='concretoFoto',negro=0x25282b
export const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
export const area=r=>r.reduce((s,[x,z],i)=>{const [u,v]=r[(i+1)%r.length];return s+x*v-z*u},0)
export const horario=r=>{const q=r.filter((p,i)=>dist(p,r[(i+1)%r.length])>.05);return area(q)<0?q:q.reverse()}
export const centro=r=>[0,1].map(k=>r.reduce((s,p)=>s+p[k],0)/r.length)
export const celdaDe=(x,z)=>Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256)
export const tono=(c,k)=>[16,8,0].reduce((s,d)=>s|Math.max(0,Math.min(255,Math.round((c>>d&255)*k)))<<d,0)
export function taller(b,h,T,n,base){
 // El pie sigue el terreno y desde 3,3 m todo queda a nivel. Sin base, la pieza va sobre el suelo.
 const pos=([x,z],y)=>[x,base===undefined?y:y+(base-h(x,z))*Math.min(1,Math.max(0,y/3.3)),z]
 function plano(r,y,c,mat=PAN,abajo=false){
  for(const t of T.ShapeUtils.triangulateShape(r.map(([x,z])=>new T.Vector2(x,z)),[])){
   const p=t.map(i=>r[i]),a=area(p);if(Math.abs(a)<1e-3)continue
   if(a>0!==abajo)p.reverse()
   b.face(mat,p.map(q=>pos(q,y)),c,p.flatMap(([x,z])=>[x*.3,z*.3]))
  }
 }
 // Cara de A a B, leída de izquierda a derecha por quien la mira. El vuelo d sale hacia afuera; comba la curva.
 function cara(A,B,comba=0){
  const L=dist(A,B),u=(B[0]-A[0])/L,v=(B[1]-A[1])/L
  const Q=(s,y,d=0)=>{const D=d+(comba?comba*4*(s/L)*(1-s/L):0);return pos([A[0]+u*s-v*D,A[1]+v*s+u*D],y)}
  const f={L,Q,u,v}
  // Metros sobre el primer piso, que abajo no coinciden con y porque el pie sigue el terreno.
  f.alto=(s,y)=>{const [x,Y,z]=Q(s,y);return Y+h(x,z)-base}
  f.pa=(mat,c,s,y,w,a,d=0)=>{
   if(w<.01||a<.01)return
   const k=comba?Math.max(1,Math.ceil(w/5)):1,q=w/k
   for(let i=0;i<k;i++){const x=s+i*q;b.face(mat,[Q(x,y,d),Q(x+q,y,d),Q(x+q,y+a,d),Q(x,y+a,d)],c,[x*.3,y*.3,(x+q)*.3,y*.3,(x+q)*.3,(y+a)*.3,x*.3,(y+a)*.3])}
  }
  // Caja que sobresale del muro: frente, tapa, fondo y costados.
  f.saliente=(mat,c,s,y,w,a,d,d0=0)=>{
   const e=s+w
   f.pa(mat,c,s,y,w,a,d)
   b.face(mat,[Q(s,y+a,d),Q(e,y+a,d),Q(e,y+a,d0),Q(s,y+a,d0)],c);b.face(mat,[Q(s,y,d0),Q(e,y,d0),Q(e,y,d),Q(s,y,d)],c)
   b.face(mat,[Q(s,y,d0),Q(s,y,d),Q(s,y+a,d),Q(s,y+a,d0)],c);b.face(mat,[Q(e,y,d),Q(e,y,d0),Q(e,y+a,d0),Q(e,y+a,d)],c)
  }
  // Plano donde escriben los trazos: polígonos en metros desde (s0,y0), enderezados hacia afuera.
  f.lamina=(s0,y0)=>(p,c,d)=>{
   let a=0;for(let i=0;i<p.length;i++){const [x,y]=p[i],[X,Y]=p[(i+1)%p.length];a+=x*Y-X*y}
   if(Math.abs(a)<1e-5)return
   b.face('solid',(a<0?p.slice().reverse():p).map(([x,y])=>Q(s0+x,y0+y,d)),c)
  }
  f.vano=(s,y,w,a,vidrio,marco=0x3a4044,d=.05,parteluz=true)=>{
   if(n===2)f.pa('solid',marco,s-.06,y-.06,w+.12,a+.12,d-.02)
   f.pa('glass',vidrio,s,y,w,a,d)
   if(parteluz&&n===2&&w>1.1)f.pa('solid',marco,s+w/2-.025,y,.05,a,d+.015)
  }
  // Muro cortina: un vidrio por piso y tono, con montantes corridos.
  f.cortina=(s,y,w,a,pisos,modulo,color,d=.08,linea=0x274a63)=>{
   if(!n)return f.pa('glass',color,s,y,w,a,d)
   const p=a/pisos,k=Math.max(1,Math.round(w/(n===2?modulo:modulo*3))),q=w/k
   for(let j=0;j<pisos;j++){f.pa('glass',tono(color,.92+j*5%3*.07),s,y+j*p,w,p,d);f.pa('solid',linea,s,y+j*p,w,.09,d+.03)}
   for(let i=0;i<=k;i++)f.pa('solid',linea,s+Math.min(w-.09,i*q),y,.09,a,d+.035)
   if(n===2)for(let j=0;j<pisos;j++)for(let i=0;i<k;i++)if((i*i*7+j*j*13+i*j*5+j*3)%11<2)f.pa('glass',tono(color,(i*3+j)%4>1?.72:1.2),s+i*q+.05,y+j*p+.1,q-.05,p-.12,d+.02)
  }
  return f
 }
 function volumen(ring,alto,mat,c,techo,y0=-.3){
  const r=horario(ring),caras=r.map((a,i)=>cara(a,r[(i+1)%r.length]))
  for(const f of caras)f.pa(mat,c,0,y0,f.L,alto-y0)
  plano(r,alto,techo)
  return caras
 }
 const palo=(a,y0,y1,r,c,mat='solid',lados=6)=>b.rod(mat,c,pos(a,y0),pos(a,y1),r,r,lados)
 return {b,h,T,n,pos,plano,cara,volumen,palo}
}
export function banca({b},x,z,a){
 const c=Math.cos(a),s=Math.sin(a)
 for(const d of [-.7,.7])b.box('solid',0x26292b,x+c*d,.22,z+s*d,.09,.44,.5,a)
 b.box('solid',0x6d4630,x,.47,z,1.75,.07,.46,a);b.box('solid',0x6d4630,x+s*.24,.76,z-c*.24,1.75,.32,.06,a)
}

// Ventanas por columna: el marco, el vidrio y el parteluz suben corridos y el muro pasa por delante entre un piso y
// otro. Se ve la misma ventana con una cara por piso en vez de tres. pa(mat,color,s,y,ancho,alto,d) pinta en la cara;
// ys son los pies de las ventanas, de abajo arriba, y PLANOS, los vuelos de marco, vidrio, parteluz, travesaño y muro.
export const PLANOS=[.012,.022,.03,.034,.04]
export function tira(pa,x,w,ys,h,vidrio,marco,parteluz){
 const y=ys[0],a=ys.at(-1)+h-y
 if(marco!==undefined)pa('solid',marco,x-.06,y-.06,w+.12,a+.12,PLANOS[0])
 pa('glass',vidrio,x,y,w,a,PLANOS[1])
 if(parteluz)pa('solid',marco,x+w/2-.025,y,.05,a,PLANOS[2])
}
// El muro sobra 8 cm a cada lado: mirado de sesgo no asoma el marco que sigue por detrás.
export const SOBRA=.08
export function entrepisos(pa,mat,c,x,w,ys,h,d,borde=.06,bajo=borde){
 for(let i=1;i<ys.length;i++)pa(mat,c,x,ys[i-1]+h+borde,w,ys[i]-ys[i-1]-h-borde-bajo,d)
}
// Cara sin relieve: dos triángulos por tramo de vanos iguales, con las ventanas del sombreador de fachadas
// (edificios.js). Es la de los patios y la de media distancia. vanos: [tipo, color, material], de izquierda a derecha;
// V ventana, S ventana chica, B puerta de balcón y · muro ciego. P(s,y,d) es el punto de la cara; alto(s,y), su altura
// sin el ajuste del terreno; pie, la del primer piso. giro invierte el orden de las esquinas.
// Si la cuadra no trae ese material, no se suma: van tiras de vidrio con el muro entre pisos por delante.
export const TOPE_LISA=15
export const hayLisa=(b,n,mats,sinVidrio=false)=>!b.chunks||!!b.chunks.urbano||sinVidrio&&n<2&&!b.chunks.glass&&!!mats?.urbano
export function caraLisa(b,{P,alto,L,vanos,pisos,piso,claro,giro=false,escala=.3,urbano=true,cerca=false,vidrio=0x5f6d75},y0,y1,pie=0){
 const W=L/vanos.length,acabado=claro?3:2
 const quad=(mat,c,A,B,y,Y,d=0)=>{if(giro)[A,B]=[B,A];b.face(mat,[P(A,y,d),P(B,y,d),P(B,Y,d),P(A,Y,d)],c,[A,y,B,y,B,Y,A,Y].map(q=>q*escala))}
 // En ladera, lo que baja del primer piso es muro: así los pisos conservan su alto.
 const cimiento=pie-.24*piso-Math.max(alto(0,y0),alto(L,y0))
 if(urbano&&cimiento>.05&&y0+cimiento<y1){const [,c,mat]=vanos[0];quad(mat,c,0,L,y0,y0+cimiento);y0+=cimiento}
 for(let i=0,k;i<vanos.length;i=k){
  const [t,c,mat]=vanos[i],junta=urbano?t==='V'?3:t==='·'?99:1:99
  for(k=i+1;k<vanos.length&&k-i<junta&&(vanos[k][0]===t||!urbano)&&vanos[k][1]===c&&vanos[k][2]===mat;)k++
  if(t==='·'&&urbano){quad(mat,c,i*W,k*W,y0,y1);continue}
  if(urbano){
   // U: serie 7, frente sin puerta ni garaje. V: pisos con la marca de fachada nueva, uso, acabado y altura en pisos.
   const A=(giro?k:i)*W,B=(giro?i:k)*W,u=7168+(t==='S'?256:0)+128+(t==='B'?claro?3:4:2),v=512*(Math.min(15,pisos)+16)+((t==='B'?0:20)+acabado)*16+.25
   const h=(s,y)=>v+Math.max(-.24,(alto(s,y)-pie)/piso)
   b.face('urbano',[P(A,y0),P(B,y0),P(B,y1),P(A,y1)],c,[u,h(A,y0),u+k-i,h(B,y0),u+k-i,h(B,y1),u,h(A,y1)]);continue
  }
  quad(mat,c,i*W,k*W,y0,y1)
  const llenos=[],ys=[],bajo=piso*.338,hv=piso*.507;for(let j=i;j<k;j++)if(vanos[j][0]!=='·')llenos.push(j)
  for(let p=0;p<pisos;p++){const y=pie+p*piso+bajo;if(y>y0&&y+hv<y1)ys.push(y)}
  if(!llenos.length||!ys.length)continue
  for(const j of llenos){const m=vanos[j][0]==='S'?.32:.15;quad('glass',vidrio,(j+m)*W,(j+1-m)*W,ys[0],ys.at(-1)+hv,cerca?.045:.05)}
  for(let p=1;p<ys.length;p++)quad(mat,c,llenos[0]*W,(llenos.at(-1)+1)*W,ys[p-1]+hv,ys[p],cerca?.075:.12)
 }
}
