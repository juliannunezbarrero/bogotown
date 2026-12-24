// Aspecto de los puentes peatonales que llegan a una estación de TransMilenio.
// Solo dibujo: el piso, el choque y las cotas siguen saliendo de los ejes en
// pasarelas.js. Las familias y su evidencia (fotos de Wikimedia Commons y notas
// del IDU) están en source/transmilenio/README.md, «Aspecto de los puentes».
import {estacionesTM} from './pisoTM.js'
import {familiasAutopista} from './autopistaSurPasarelas.js'

const {abs,ceil,hypot,max,min,round}=Math
const lerp=(a,b,t)=>a+(b-a)*t

// Fondo de la estructura bajo el piso terminado. prueba_accesosTM.mjs mide el
// gálibo con 0,505 m: nada que vuele sobre un carril puede bajar más.
const FONDO=.47
const PANEL=1.55
// Por debajo de esta altura el puente ya es una rampa maciza de concreto.
const RAMPA=1.2

const acero={
 estructura:'celosia',piso:0x8f9495,lama:1,canto:0x666d70,viga:0x565d61,acero:0x7b8285,
 diagonal:0x6f777a,cordon:0x8b9294,pasamanos:0x878e90,concreto:0x918e86,pila:'v'
}
const familias={
 // Dos celosías laterales que hacen de baranda, piso de lámina y pilas en V.
 tipica:acero,
 // Fase III y puentes de 2013 en adelante: placas de concreto y pasamanos amarillo.
 amarilla:{...acero,piso:0x969289,lama:.25,acero:0x767f84,cordon:0x828b90,pasamanos:0xcf9216},
 // Autopista Norte y Banderas: viga cajón, columnas y baranda de tubos.
 concreto:{...acero,estructura:'viga',piso:0x8d8a82,lama:.2,canto:0x95918a,viga:0x827f77,
  acero:0x66727c,cordon:0x707d87,pasamanos:0x707d87,pila:'columna'},
 // Pradera: la cercha va bajo el piso y arriba quedan postes y tubos.
 inferior:{...acero,estructura:'inferior',pila:'tubo'},
 // Calle 80 con 119: aquí sólo el piso y las barandas; arcos y cubierta van en puenteGuadua.js.
 guadua:{...acero,estructura:'losa',piso:0x75695a,lama:3,canto:0x8f8b82,viga:0x54402c,acero:0x6d302b,cordon:0x6d302b,pasamanos:0x7b3830},
 gemelo:{...acero,estructura:'losa',piso:0x8a877f,lama:.2,canto:0x4a332e,viga:0x3d2b27,acero:0x70777a,cordon:0x70777a,pasamanos:0x8b9194},
 rampa80:{...acero,estructura:'losa',piso:0x98948b,lama:.2,canto:0x9a968d,viga:0x86827a,acero:0xd0a02a,cordon:0xd0a02a,pasamanos:0xd9a82c,pila:'columna'}
}
const excepciones={
 ...familiasAutopista,
 'Estación Mazurén':'concreto','Estación Calle 142':'concreto','Estación Calle 85 - Gato Dumas':'concreto',
 'Estación Héroes - Colmena Seguros':'concreto','Estación Banderas':'concreto',
 'Estación Pradera - Plaza Central':'inferior',
 'La Esperanza · puente atirantado':'concreto','La Esperanza · ciclopuente de la 68A':'concreto',
 'La Esperanza · Maloka':'concreto','La Esperanza · Sauzalito':'concreto','Carrera 68D · puente de Maloka':'concreto',
 'Salitre Plaza · puente de La Esperanza':'concreto','Salitre Plaza · puente de la 68C':'concreto',
 'Estación Av. Esperanza · puente norte':'tipica','Estación Av. Esperanza · puente sur':'tipica',
 'Puente de Guadua':'guadua','Puente de Guadua · gemelo':'gemelo','Puente de Guadua · rampas':'rampa80',
 'Calle 80 · pasarela del Portal':'tipica','Calle 80 · pasarela de Villas de Madrigal':'concreto','Calle 80 · pasarela de Bolivia':'tipica',
 'Estación Terminal':'amarilla','Estación Calle 100 - Marketmedios · 2':'amarilla'
}
// Terminal lleva una jaula sobre el vano; el de la calle 94, un mástil con
// tensores a cada lado: [pieza, punto de apoyo, [piezas que cuelgan]].
const cubiertas=new Set(['Estación Terminal'])
const mastiles={'Estación Calle 100 - Marketmedios · 2':[1,1,[1,3]]}

export function familiaPuente([nombre,aRas,,piezas]){
 if(aRas)return null
 const ids=new Set(piezas.flatMap(q=>q[2]).map(p=>p[3]).filter(Boolean))
 if(!ids.size)return excepciones[nombre]??null
 const dorado=estacionesTM.some(e=>ids.has(e.id)&&e.troncal==='TZ016')
 return excepciones[nombre]??(dorado?'amarilla':'tipica')
}

export function estilosPuente(T){
 const r={}
 for(const [k,f] of Object.entries(familias)){
  r[k]={...f}
  for(const c in f)if(typeof f[c]==='number'&&c!=='lama')r[k][c]=new T.Color(f[c])
 }
 r.lamas=new T.Color(0x8a6654)
 return r
}

// Una sola textura para todos: juntas de las lamas del piso. La esquina es
// blanca porque ahí apunta (uv 0,0) todo lo que no es piso.
export function texturaPiso(T){
 const n=64,d=new Uint8Array(n*n*4)
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const f=y%16,grano=((x*37+y*101+x*y*7)%13)-6,orilla=(x<2||x>n-3)&&(y<2||y>n-3)
  const v=orilla?255:f===8?168:f===9?205:min(255,244+grano)
  d.set([v,v,v,255],(y*n+x)*4)
 }
 const t=new T.DataTexture(d,n,n)
 t.wrapS=t.wrapT=T.RepeatWrapping
 t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter
 t.generateMipmaps=true;t.anisotropy=4
 t.colorSpace=T.SRGBColorSpace
 t.needsUpdate=true
 return t
}

// `k` trae lo que ya resuelve pasarelas.js: cara, cota, vecinos y vanos.
export function* trazarPuente(e,st,k){
 const {cara,cota,altura,detalle,cruzados,abiertos,enVano,ingletes,lleno,lamas}=k
 // Perfil recto de sección rectangular: N y S son sus dos semiejes. Con
 // `plano` solo quedan las dos caras anchas, suficientes de lejos.
 function vara(a,b,N,S,color,plano=false){
  const D=[b[0]-a[0],b[1]-a[1],b[2]-a[2]]
  const g=(S[1]*D[2]-S[2]*D[1])*N[0]+(S[2]*D[0]-S[0]*D[2])*N[1]+(S[0]*D[1]-S[1]*D[0])*N[2]>0
  const v=(q,n,s)=>[q[0]+N[0]*n+S[0]*s,q[1]+N[1]*n+S[1]*s,q[2]+N[2]*n+S[2]*s]
  const lado=(n,s,m,t)=>{
   const A=v(a,n,s),B=v(a,m,t),C=v(b,m,t),E=v(b,n,s)
   if(g)cara(A,B,C,E,color);else cara(A,E,C,B,color)
  }
  lado(1,-1,1,1);lado(-1,1,-1,-1)
  if(!plano){lado(1,1,-1,1);lado(-1,-1,1,-1)}
 }
 const alza=h=>[0,h,0]

 for(const {tipo,semiancho,puntos,pilares,tramos} of e.piezas){
  if(!tramos.length)continue
  const juntas=ingletes(tramos),L=semiancho-.06
  let sentido=0
  for(const tramo of tramos){
   if(lleno())yield
   const {a,b,largo,recorrido}=tramo,ya=cota(a),yb=cota(b),na=juntas.get(a),nb=juntas.get(b)
   const p=(t,lado,h=0,y=lerp(ya,yb,t))=>[
    lerp(a[0]+na[0]*lado,b[0]+nb[0]*lado,t),y+h,lerp(a[1]+na[1]*lado,b[1]+nb[1]*lado,t)]
   const u=[tramo.dx/largo,0,tramo.dz/largo],n=[u[2],0,-u[0]]
   const N=h=>[n[0]*h,0,n[2]*h],U=h=>[u[0]*h,0,u[2]*h]
   const ga=altura(a[0],a[1]),gb=altura(b[0],b[1])
   const escalera=tipo==='steps',bajo=!escalera&&max(ya-ga,yb-gb)<RAMPA
   const modo=escalera?'escalera':bajo?'rampa':st.estructura
   const vecinos=e.ramales?cruzados(tramo,ya,yb):null
   const primero=tramo===tramos[0],ultimo=tramo===tramos.at(-1)

   // Piso
   const espesor=modo==='viga'?.17:modo==='celosia'||modo==='inferior'?.09:.3
   const escalones=escalera?max(1,ceil(abs(yb-ya)/.155)):1,sube=yb>=ya
   const macizo=bajo||modo==='viga',canto=macizo?st.concreto:st.canto
   for(let j=0;j<escalones;j++){
    const i0=j/escalones,i1=(j+1)/escalones
    const alto=lerp(ya,yb,sube?i1:i0),y0=escalones>1?alto:ya,y1=escalones>1?alto:yb
    const A=p(i0,semiancho,0,y0),B=p(i0,-semiancho,0,y0),C=p(i1,-semiancho,0,y1),D=p(i1,semiancho,0,y1)
    const E=p(i0,semiancho,-espesor),F=p(i0,-semiancho,-espesor),G=p(i1,-semiancho,-espesor),H=p(i1,semiancho,-espesor)
    const s0=(recorrido+largo*i0)*st.lama/.64,s1=(recorrido+largo*i1)*st.lama/.64,w=semiancho*st.lama/.64
    if(detalle)cara(A,B,C,D,st.piso,[w,s0,-w,s0,-w,s1,w,s1])
    else cara(A,B,C,D,st.piso)
    if(bajo){
     const I=p(0,semiancho,0,ga-.3),J=p(0,-semiancho,0,ga-.3),K=p(1,-semiancho,0,gb-.3),M=p(1,semiancho,0,gb-.3)
     cara(A,D,M,I,canto);cara(B,J,K,C,canto)
    }else{
     cara(A,D,H,E,canto);cara(B,F,G,C,canto);cara(E,H,G,F,st.viga)
    }
    if(escalones>1){
     const borde=sube?i0:i1,yBase=lerp(ya,yb,borde)
     const I=p(borde,semiancho,0,yBase),J=p(borde,-semiancho,0,yBase)
     if(sube)cara(A,I,J,B,st.viga);else cara(D,C,J,I,st.viga)
    }
   }
   const fondoA=bajo?ga-.3-ya:-espesor,fondoB=bajo?gb-.3-yb:-espesor
   if(primero)cara(p(0,semiancho),p(0,semiancho,fondoA),p(0,-semiancho,fondoA),p(0,-semiancho),canto)
   if(ultimo)cara(p(1,semiancho),p(1,-semiancho),p(1,-semiancho,fondoB),p(1,semiancho,fondoB),canto)

   const paneles=max(1,round(largo/PANEL))
   if(modo==='viga'){
    // Cajón de concreto bajo las aletas.
    const q=(t,l,h)=>p(t,l*semiancho,h),x=.62,y=.46
    cara(q(0,x,-.17),q(1,x,-.17),q(1,y,-FONDO),q(0,y,-FONDO),st.concreto)
    cara(q(0,-x,-.17),q(0,-y,-FONDO),q(1,-y,-FONDO),q(1,-x,-.17),st.concreto)
    cara(q(0,y,-FONDO),q(1,y,-FONDO),q(1,-y,-FONDO),q(0,-y,-FONDO),st.viga)
   }else if((modo==='celosia'||modo==='inferior')&&detalle){
    for(let i=primero?0:1;i<=paneles;i++)vara(p(i/paneles,-semiancho+.1,-.23),p(i/paneles,semiancho-.1,-.23),U(.05),alza(.13),st.viga)
   }

   const propio=sentido
   for(const s of [-1,1]){
    const lado=s*L,vanos=vecinos?abiertos(p,s*(semiancho-.065),largo,vecinos):[0,1]
    const tubo=(h,l,ancho,alto,color,plano)=>{
     for(let i=0;i<vanos.length;i+=2)vara(p(vanos[i],l,h),p(vanos[i+1],l,h),N(ancho),alza(alto),color,plano)
    }
    // Un montante no puede quedar en el paso de una escalera que arranca o
    // gira ahí mismo, aunque la baranda pase por encima de ese peldaño.
    const enPaso=t=>{
     if(!vecinos)return false
     const [x,y,z]=p(t,lado)
     return vecinos.some(([o,y0,y1])=>{
      const cx=x-o.a[0],cz=z-o.a[1],f=(cx*o.dx+cz*o.dz)/(o.largo*o.largo)
      return f>-.3/o.largo&&f<1+.3/o.largo&&abs(cx*o.dz-cz*o.dx)/o.largo<o.semiancho-.3&&abs(y0+(y1-y0)*f-y)<1.7
     })
    }
    // Remate donde la baranda se abre a otro ramal.
    const remate=pie=>{
     if(vecinos)for(const t of vanos)if(t>.001&&t<.999&&!enPaso(t))vara(p(t,lado,pie),p(t,lado,1.06),N(.025),U(.045),st.acero,!detalle)
    }
    const libre=(t,v=t)=>!vecinos||enVano(vanos,t)&&enVano(vanos,v)&&enVano(vanos,(t+v)/2)
    if(modo==='celosia'){
     vara(p(0,lado,.04-FONDO),p(1,lado,.04-FONDO),N(.045),alza(.045),st.acero,!detalle)
     // Cordón superior ancho: la lámina doblada donde la gente apoya el brazo.
     tubo(1.1,s*(semiancho-.07),.105,.03,st.cordon)
     tubo(.88,s*(semiancho-.2),.026,.026,st.pasamanos,!detalle)
     if(detalle){tubo(.6,s*(semiancho-.13),.02,.02,st.acero);tubo(.32,s*(semiancho-.13),.02,.02,st.acero)}
     sentido=propio
     for(let i=0;i<paneles;i++){
      const t=i/paneles,v=(i+1)/paneles
      if(libre(t)&&!enPaso(t))vara(p(t,lado,.05-FONDO),p(t,lado,1.08),N(.03),U(.055),st.acero,!detalle)
      if(libre(t,v)){
       const [f,c]=sentido?[1.07,.08-FONDO]:[.08-FONDO,1.07]
       vara(p(t,lado,f),p(v,lado,c),N(.024),U(.04),st.diagonal,!detalle)
      }
      sentido^=1
     }
     if(ultimo&&libre(1))vara(p(1,lado,.05-FONDO),p(1,lado,1.08),N(.03),U(.055),st.acero,!detalle)
     remate(0)
    }else{
     if(modo==='inferior'){
      vara(p(0,lado,.04-FONDO),p(1,lado,.04-FONDO),N(.045),alza(.045),st.acero,!detalle)
      sentido=propio
      const m=max(1,round(largo/1.1))
      for(let i=0;i<m;i++){
       const [f,c]=sentido?[-.09,.08-FONDO]:[.08-FONDO,-.09]
       vara(p(i/m,lado,f),p((i+1)/m,lado,c),N(.025),alza(.035),st.diagonal,!detalle)
       sentido^=1
      }
     }
     tubo(1.05,lado,.045,.035,st.pasamanos,!detalle)
     for(const h of detalle?[.84,.63,.42,.21]:[.53])tubo(h,lado,.019,.019,st.acero,!detalle)
     for(let i=0;i<=paneles;i++){
      if(i===paneles&&!ultimo)continue
      const t=i/paneles
      if(libre(t)&&!enPaso(t))vara(p(t,lado,-.02),p(t,lado,1.04),N(.022),U(.035),st.acero,!detalle)
     }
     remate(-.02)
    }
   }

   if(cubiertas.has(e.nombre)&&modo==='celosia'&&min(a[2],b[2])>.75){
    // Jaula: pórticos de tubo con hombros redondeados y lamas a lo largo.
    const w=semiancho-.07,perfil=[[-1,1.1],[-1,2.15],[-.86,2.55],[-.55,2.74],[.55,2.74],[.86,2.55],[1,2.15],[1,1.1]]
    for(let i=0;i<paneles;i++)for(let j=1;j<perfil.length;j++){
     const [l0,h0]=perfil[j-1],[l1,h1]=perfil[j],t=i/paneles
     const G=p(t,l0*w,h0),H=p(t,l1*w,h1),d=hypot(H[0]-G[0],H[1]-G[1],H[2]-G[2])
     const c=(l1-l0)*w/d,q=(h1-h0)/d
     vara(G,H,U(.035),[-n[0]*q*.035,c*.035,-n[2]*q*.035],st.cordon,!detalle)
    }
    for(const [l,h] of [[-1,1.7],[-.95,2.33],[-.55,2.77],[-.2,2.77],[.2,2.77],[.55,2.77],[.95,2.33],[1,1.7]])
     vara(p(0,l*w,h),p(1,l*w,h),abs(l)>.9?N(.02):N(.1),abs(l)>.9?alza(.055):alza(.015),lamas,abs(l)>.9)
   }
  }
  for(const i of pilares)pila(puntos,i,semiancho)
 }

 // La base y el dado caben en las cajas de choque de apoyos.js (0,57 y 0,34).
 function pila(puntos,i,semiancho){
  const q=puntos[i],a=puntos[i-1]??q,b=puntos[i+1]??q,l=hypot(b[0]-a[0],b[1]-a[1])||1
  const u=[(b[0]-a[0])/l,0,(b[1]-a[1])/l],n=[u[2],0,-u[0]],N=h=>[n[0]*h,0,n[2]*h],U=h=>[u[0]*h,0,u[2]*h]
  const x=q[0],z=q[1],base=altura(x,z),cima=cota(q)-FONDO
  const P=(l,s,y)=>[x+n[0]*l+u[0]*s,y,z+n[2]*l+u[2]*s]
  const tapa=(w,f,y,color)=>cara(P(w,f,y),P(w,-f,y),P(-w,-f,y),P(-w,f,y),color)
  if(cima<=base+.1)return
  const zapata=min(base+.28,cima)
  vara(P(0,0,base-.1),P(0,0,zapata),N(.5),U(.5),st.concreto);tapa(.5,.5,zapata,st.concreto)
  const h=cima-base
  if(st.pila==='columna'||h<1.7){
   // Columna y ménsula de concreto.
   const w=max(.4,semiancho*.62),y=max(zapata,cima-.62)
   vara(P(0,0,zapata-.05),P(0,0,h<1.7?cima:y),N(.32),U(.3),st.concreto)
   if(h<1.7)return
   for(const s of [-1,1]){
    const A=P(-.32,s*.3,y),B=P(.32,s*.3,y),C=P(w,s*.3,cima),D=P(-w,s*.3,cima)
    if(s>0)cara(A,B,C,D,st.concreto);else cara(A,D,C,B,st.concreto)
    const E=P(s*.32,.3,y),F=P(s*.32,-.3,y),G=P(s*w,-.3,cima),H=P(s*w,.3,cima)
    if(s>0)cara(E,F,G,H,st.concreto);else cara(E,H,G,F,st.concreto)
   }
   return
  }
  const dado=base+.72
  vara(P(0,0,zapata-.05),P(0,0,dado),N(.33),U(.33),st.concreto);tapa(.33,.33,dado,st.concreto)
  if(st.pila==='tubo'){
   vara(P(0,0,dado-.02),P(0,0,cima-.12),N(.15),U(.15),st.acero)
   vara(P(-semiancho+.08,0,cima-.08),P(semiancho-.08,0,cima-.08),U(.12),alza(.08),st.acero)
   return
  }
  // Cuatro patas que se abren hacia las celosías, amarradas a dos alturas.
  const abre=min(1,(h-.7)/3.2),W=lerp(.24,semiancho*.74,abre),F=lerp(.2,.46,abre),y=cima-.14
  const pata=(s,t,f)=>P(s*lerp(.23,W,f),t*lerp(.2,F,f),lerp(dado-.02,y,f))
  for(const t of [-1,1]){
   for(const s of [-1,1])vara(pata(s,t,0),pata(s,t,1),N(.055),U(.055),st.acero)
   vara(P(-semiancho+.05,t*F,cima-.08),P(semiancho-.05,t*F,cima-.08),U(.06),alza(.08),st.acero)
   vara(pata(-1,t,.55),pata(1,t,.55),U(.035),alza(.045),st.diagonal,!detalle)
   if(detalle&&h>2.6){
    vara(pata(-1,t,.55),pata(1,t,.97),U(.03),alza(.045),st.diagonal)
    vara(pata(1,t,.55),pata(-1,t,.97),U(.03),alza(.045),st.diagonal)
   }
  }
  for(const s of [-1,1])vara(pata(s,-1,.55),pata(s,1,.55),N(.035),alza(.045),st.diagonal,!detalle)
 }

 const m=mastiles[e.nombre]
 if(m)mastil(...m)
 if(e.patas)mastilA(e.patas)
 // Mástil de concreto en A del puente de La Esperanza: dos patas que bajan hasta el separador por fuera del
 // tablero, cabeza maciza y cinco pares de tirantes a cada lado. Medido sobre fotos de mar-2025 y ago-2025.
 function mastilA([pie]){
  const {puntos,semiancho}=e.piezas[0],[q,b]=puntos,l=hypot(b[0]-q[0],b[1]-q[1]),u=[(b[0]-q[0])/l,0,(b[1]-q[1])/l],n=[u[2],0,-u[0]]
  const N=h=>[n[0]*h,0,n[2]*h],U=h=>[u[0]*h,0,u[2]*h],piso=cota(q),suelo=altura(q[0],q[1])-piso
  const P=(d,s,h)=>[q[0]+n[0]*d+u[0]*s,piso+h,q[1]+n[2]*d+u[2]*s]
  const abre=hypot(pie[0]-q[0],pie[1]-q[1]),nudo=7,cima=10.6,eje=h=>lerp(abre,.4,(h-suelo)/(nudo-suelo))
  for(const s of [-1,1])vara(P(s*abre,0,suelo-.2),P(s*.4,0,nudo),N(.4),U(.42),st.concreto)
  vara(P(-eje(-.34),0,-.34),P(eje(-.34),0,-.34),U(.36),alza(.15),st.concreto)
  const h=nudo-.55,w=.86,W=.46
  for(const s of [-1,1]){
   const A=P(-w,s*.43,h),B=P(w,s*.43,h),C=P(W,s*.43,cima),D=P(-W,s*.43,cima)
   if(s>0)cara(A,B,C,D,st.concreto);else cara(A,D,C,B,st.concreto)
   const E=P(s*w,.43,h),F=P(s*w,-.43,h),G=P(s*W,-.43,cima),H=P(s*W,.43,cima)
   if(s>0)cara(E,F,G,H,st.concreto);else cara(E,H,G,F,st.concreto)
  }
  cara(P(W,.43,cima),P(W,-.43,cima),P(-W,-.43,cima),P(-W,.43,cima),st.concreto)
  for(const {tramos,semiancho:ancho} of e.piezas)for(let i=0;i<5;i++){
   const d=6+5.6*i,t=tramos.find(t=>t.recorrido+t.largo>=d);if(!t)continue
   const f=(d-t.recorrido)/t.largo,x=lerp(t.a[0],t.b[0],f),z=lerp(t.a[1],t.b[1],f),y=lerp(cota(t.a),cota(t.b),f)+.12
   for(const s of [-1,1])vara([x+n[0]*s*(ancho+.04),y,z+n[2]*s*(ancho+.04)],P(s*.3,0,7.7+.65*i),N(.028),alza(.04),st.acero,!detalle)
  }
 }
 // Pórtico sobre la pila central, por fuera de las barandas, y tensores.
 function mastil(pieza,indice,brazos){
  const {puntos,semiancho}=e.piezas[pieza],q=puntos[indice],a=puntos[indice-1],b=puntos[indice+1]
  const l=hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/l,0,(b[1]-a[1])/l],n=[u[2],0,-u[0]]
  const N=h=>[n[0]*h,0,n[2]*h],U=h=>[u[0]*h,0,u[2]*h],piso=cota(q),w=semiancho+.2,alto=10.8
  const P=(s,h)=>{const d=s*lerp(w,.62,max(0,h)/alto);return [q[0]+n[0]*d,piso+h,q[1]+n[2]*d]}
  vara(P(-1.06,-.62),P(1.06,-.62),U(.16),alza(.13),st.acero)
  for(const s of [-1,1])vara(P(s,-.6),P(s,alto),N(.13),U(.17),st.acero)
  for(const h of [3.4,6,8.4,alto-.1])vara(P(-1,h),P(1,h),U(.09),alza(.11),st.cordon)
  for(const i of brazos){
   const {tramos,semiancho}=e.piezas[i]
   for(const [d,h] of [[8,7.2],[16,9],[24,alto-.3]]){
    const t=tramos.find(t=>t.recorrido+t.largo>=d);if(!t)continue
    const f=(d-t.recorrido)/t.largo,y=lerp(cota(t.a),cota(t.b),f)+1.08,k=[t.dz/t.largo,-t.dx/t.largo]
    const x=lerp(t.a[0],t.b[0],f),z=lerp(t.a[1],t.b[1],f),giro=k[0]*n[0]+k[1]*n[2]<0?-1:1
    for(const s of [-1,1]){
     const c=s*giro*(semiancho+.02)
     vara([x+k[0]*c,y,z+k[1]*c],P(s,h),N(.03),alza(.045),st.cordon,!detalle)
    }
   }
  }
 }

 // Cuña exterior de una vuelta cerrada entre dos piezas.
 for(const [p,t,s] of e.esquinas){
  const n=[t.dz/t.largo,-t.dx/t.largo],m=[s.dz/s.largo,-s.dx/s.largo],producto=n[0]*m[0]+n[1]*m[1]
  if(producto<-.35||producto>.985)continue
  const y=cota(p),g=t.dx*s.dz-t.dz*s.dx>0?1:-1,ancho=min(t.semiancho,s.semiancho),w=ancho*g,q=1/(1+producto)
  const V=(d,h,r=1)=>[p[0]+d[0]*w*r,y+h,p[1]+d[1]*w*r],c=[(n[0]+m[0])*q,(n[1]+m[1])*q],o=[0,0]
  const bajo=y-altura(p[0],p[1])<RAMPA,macizo=bajo||st.estructura==='viga',canto=macizo?st.concreto:st.canto
  const f=bajo?altura(p[0],p[1])-.3-y:-.17
  if(g>0){cara(V(o,0),V(m,0),V(c,0),V(n,0),st.piso);cara(V(o,f),V(n,f),V(c,f),V(m,f),st.viga)}
  else{cara(V(o,0),V(n,0),V(c,0),V(m,0),st.piso);cara(V(o,f),V(m,f),V(c,f),V(n,f),st.viga)}
  const r=1-.07/ancho,alto=st.estructura==='celosia'&&!bajo
  for(const [a,b] of [[n,c],[c,m]]){
   cara(V(a,0),V(a,f),V(b,f),V(b,0),canto);cara(V(b,0),V(b,f),V(a,f),V(a,0),canto)
   const A=V(a,0),B=V(b,0),d=hypot(B[0]-A[0],B[2]-A[2])
   if(d<.02)continue
   const N=h=>[(B[2]-A[2])/d*h,0,(A[0]-B[0])/d*h]
   vara(V(a,alto?1.1:1.05,r),V(b,alto?1.1:1.05,r),N(alto?.105:.045),alza(.032),alto?st.cordon:st.pasamanos)
   for(const h of detalle?[.84,.6,.32]:[.55])vara(V(a,h,r),V(b,h,r),N(.02),alza(.02),st.acero,!detalle)
  }
  const [x,,z]=V(c,0,r)
  vara([x,y+f,z],[x,y+1.08,z],[.045,0,0],[0,0,.045],st.acero)
 }
}
