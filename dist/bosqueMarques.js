// Bosque del Marqués, arriba de la Séptima con 138 Bis: portería, casas de faldón verde, bloques en terrazas, torres y arboleda.
// Las fichas salen de source/bosqueMarques/datos.py.
// Sólo exteriores por tipo de edificio. Las piezas comunes de la ladera (muros, faroles, setos) son de barriosLadera.js.
import * as datos from './bosqueMarquesDatos.js'
import {barrio,PISO} from './barriosLadera.js'
import {pinceles} from './pinceles.js'
import {porteria,estorbosPorteria,CELDA_PORTERIA} from './bosqueMarquesPorteria.js'
const {max,min,round,ceil,floor,cos,sin,PI,hypot,atan2}=Math
const {obras,reemplazos,huellas,arboles,faroles,setos,muros,talanqueras,pisos,talados}=datos
const LAD='ladrilloFoto',TECHOS=['#b57a5e','#d3d2cc','','#3c4146','#9da2a1','#6f8f4a']
const b=barrio({reemplazos,arboles,faroles,setos,muros,talanqueras,pasto:{'2_-19':0x688967,'2_-20':0x688967,'3_-19':0x688967,'3_-20':0x688967}})
export const celdasBosqueMarques=[...new Set([...Object.keys(obras),...b.celdas,CELDA_PORTERIA])]
export const sustituye=b.sustituye
export function arboladoOnce(id,d){
 const fuera=talados[id];if(fuera)d[3]=d[3].filter(([x,z])=>!fuera.some(([u,v])=>Math.abs(u-x)<.06&&Math.abs(v-z)<.06))
 b.arboladoOnce(id,d)
}
export function murosInstitucionales(id,rect){b.murosInstitucionales(id,rect);if(id===CELDA_PORTERIA)estorbosPorteria(rect)}
// Se choca con lo dibujado, no con la huella de Catastro.
export const huellasCentro=id=>huellas[id]??null
// Suelo más bajo al pie de un tramo de muro.
function pie(altura,{x,z,u,v},a,e){let m=1e9;for(const t of [.03,.35,.65,.97]){const s=a+(e-a)*t;m=min(m,altura(x+u*s+v*.4,z+v*s-u*.4))}return m}
export function construir(b,n,[op,todos,lejanos],k,altura,T){
 const vols=n?todos:lejanos??todos
 const cota=altura(...op.q)+.15,cuenta={n:(k*13)%60},{rgb,pon,lado,planta,caja}=pinceles(b,altura,T,cota,cuenta)
 const muro=rgb(op.c),sombra=muro.clone().multiplyScalar(.45),alfajia=muro.clone().multiplyScalar(1.12),oscuro=rgb('#2a2a2b'),madera=rgb('#5b3524'),VID='#5b6d75',cerca=n===2
 vols.forEach(([ring,H,techo,sube,tramos],iv)=>{
  const m=ring.length/2,L0=[];for(let i=0;i<m;i++){const j=(i+1)%m,x=ring[i*2],z=ring[i*2+1],L=hypot(ring[j*2]-x,ring[j*2+1]-z);L0.push({x,z,L,u:(ring[j*2]-x)/L,v:(ring[j*2+1]-z)/L})}
  const cil=m>6&&L0.every(l=>l.L<2.4),pret=techo===2?0:techo===0?.75:.4,verde=rgb(iv%2?op.w??'#46604c':op.v??'#46604c'),alto=i=>techo===2&&sube>=0&&(i%m===sube||i%m===(sube+1)%m)?H+1.15:H
  if(n<2&&cil&&op.t==='casa')return
  // Techo.
  if(techo===2&&sube>=0){const q=[0,1,2,3].map(i=>[ring[i*2],cota+alto(i)+.04,ring[i*2+1]]).reverse();pon('urbano',q,verde,[0,-2,0,-2,0,-2,0,-2])}
  else planta(ring,H,cerca&&techo===0?'pavers':'urbano',techo===2?verde:rgb(TECHOS[techo]))
  for(const [i,a,e,y,cod,D] of tramos){
   const l=L0[i];if(!l)continue
   const h=lado(l),L=e-a,bajo=pie(altura,l,a,e)-cota,lo=y===-99?bajo-.5:y,visto=y===-99?bajo:y,recto=alto(i)===alto(i+1),tapa=H+(cerca&&cod>1?pret:0)
   // El faldón deja su costado en cuña.
   const hA=alto(i)+(alto(i+1)-alto(i))*a/l.L,hE=alto(i)+(alto(i+1)-alto(i))*e/l.L
   const pano=(mat,c)=>recto?h.cara(mat,c,a,e,lo,techo===2?alto(i):tapa):pon(mat,[h.P(a,lo),h.P(a,hA),h.P(e,hE),h.P(e,lo)],c,mat==='urbano'?[0,-2,0,-2,0,-2,0,-2]:[a/3,lo/3,a/3,hA/3,e/3,hE/3,e/3,lo/3])
   const p0=ceil((visto-(y===-99?.55:-.25))/PISO),p1=floor((H+.12)/PISO),hay=p1>p0&&L>2&&!cil
   if(n<2||cod===1){
    if(!hay||n<2&&L<(cod===1?6:3.4)){pano('urbano',muro);continue}
    const y0=p0*PISO,y1=p1*PISO,Y0=n<2&&y0-lo<1?lo:y0,Y1=n<2&&recto&&H-y1<.7?alto(i):y1,B=max(1,round(L/3.4)),K=min(15,p1-p0),A=(2+k%3)*1024+256+128,V=K*512+4*16+.25
    if(Y0-lo>.3)h.cara('urbano',muro,a,e,lo,Y0);pon('urbano',[h.P(a,Y0),h.P(a,Y1),h.P(e,Y1),h.P(e,Y0)],muro,[A,V,A,V+K,A+B,V+K,A+B,V]);if(H-Y1>.12||!recto)pon('urbano',[h.P(a,Y1),h.P(a,max(Y1,hA)),h.P(e,max(Y1,hE)),h.P(e,Y1)],muro,[0,-2,0,-2,0,-2,0,-2])
    continue
   }
   pano(LAD,muro)
   if(pret&&!cil){h.tapa(LAD,alfajia,a,e,H+pret,-.18,.05);h.cara(LAD,sombra,e,a,H,H+pret,-.18)}
   if(!hay)continue
   const c=max(1,round(L/3.7)),g=L/c,entrada=cod===4&&y===-99&&visto>-1.6&&L>3
   if(entrada)llegada(h,l,a,e,D)
   for(let p=p0;p<p1;p++){
    if(entrada&&!p)continue
    const Y=p*PISO,fino=p-p0<(cod>2||op.t==='casa'?2:1),terraza=y!==-99&&p===p0
    for(let j=0;j<c;j++){
     const s=a+(j+.5)*g,r=(j*2+p+iv+k)%5,w=terraza?g*.36:r===0?.42:r<3?g*.3:g*.36,y0=Y+(terraza?.08:r===0?.95:.6),y1=Y+2.35
     if(r===4&&!terraza&&c>(op.t==='torre'?1:2))continue
     if(fino)h.cara('solid',oscuro,s-w-.07,s+w+.07,y0-.07,y1+.07,.02);h.cristal(s-w,s+w,y0,y1,.045,VID)
     if(fino&&w>.6)h.cara('solid',oscuro,s-.035,s+.035,y0,y1,.06)
     if(fino&&!terraza&&w>.6)h.tapa(LAD,alfajia,s-w-.12,s+w+.12,y0-.07,0,.1)
    }
   }
   // Machón de ladrillo que remata sobre la terraza, como en la fachada que se ve desde la portería.
   if(op.t!=='casa'&&L>(op.t==='torre'?7:3.5)&&techo<2){const q=(iv+i)%2?a+.32:e-.32,t=H+pret+.75;h.cara(LAD,alfajia,q-.3,q+.3,lo,t,.4);h.pared(LAD,sombra,q-.3,0,q-.3,.4,lo,t);h.pared(LAD,sombra,q+.3,.4,q+.3,0,lo,t);h.tapa(LAD,alfajia,q-.3,q+.3,t,-.2,.4);h.cara(LAD,sombra,q+.3,q-.3,H,t,-.2)}
  }
  // Chimenea con su boca oscura.
  if(cerca&&m===4&&H>5&&(iv*7+k)%(op.t==='torre'?9:3)===0&&op.t!=='caracol'){const l=L0[1],q=1.1,x=l.x+l.u*q-l.v*.7,z=l.z+l.v*q+l.u*.7,g=atan2(l.v,l.u);if(l.L>3){caja(LAD,muro,x,z,H-.05,.95,2.1,.8,g);caja('solid',oscuro,x,z,H+1.35,.5,.45,.86,g)}}
 })
 // Portones de madera y puerta, con la entrada de tableta hasta el borde del andén.
 function llegada(h,{x,z,u,v},a,e,D){
  const L=e-a,puerta=L>6.5,ancho=min(4.8,L-(puerta?2.6:.9)),s0=a+.45,s1=s0+ancho,torre=op.t!=='casa'
  h.cara('solid',oscuro,s0-.08,s1+.08,-.25,2.42,.02)
  if(torre)h.cristal(s0,s1,-.05,2.34,.05,'#4d5b61');else for(let q=0;q<4;q++)h.cara('solid',madera,s0,s1,-.2+q*.64,.38+q*.64,.05)
  if(puerta){const s=s1+1.25;h.cara('solid',oscuro,s-.6,s+.6,-.25,2.35,.02);h.cara('solid',madera,s-.5,s+.5,-.2,2.27,.05);h.repisa('solid',rgb('#cfcac0'),s-.9,s+.9,2.55,2.72,.9)}
  const F=min(9,D-2.7);if(F<.5)return
  const w=puerta?s1+2:s1+.2,suelo=(s,o)=>altura(x+u*s+v*o,z+v*s-u*o)-cota,N=max(1,ceil(F/4)),pav=rgb('#c08268')
  for(let j=0;j<N;j++){const o0=F*j/N,o1=F*(j+1)/N,Y=(s,o)=>max(suelo(s,o)+.27,-.12*(1-o/F)+(suelo(s,F)+.27)*o/F);pon('pavers',[h.P(s0-.2,Y(s0-.2,o1),o1),h.P(s0-.2,Y(s0-.2,o0),o0),h.P(w,Y(w,o0),o0),h.P(w,Y(w,o1),o1)],pav,[0,o1/2.6,0,o0/2.6,(w-s0)/2.6,o0/2.6,(w-s0)/2.6,o1/2.6])}
 }
}
// Piso que sigue el terreno: patios de tableta y canchas. [material, color, x, z, giro, ancho, fondo]
function piso(b,n,[mat,c,x,z,g,w,f],altura,T){
 const N=max(1,ceil(w/6)),M=max(1,ceil(f/6)),u=cos(g),v=sin(g),P=(s,o)=>[x+u*s-v*o,.24,z+v*s+u*o],col=new T.Color(c)
 for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=w*(i/N-.5),e=w*((i+1)/N-.5),d=f*(j/M-.5),h=f*((j+1)/M-.5);b.face(mat,[P(a,d),P(a,h),P(e,h),P(e,d)],col,[a/2.6,d/2.6,a/2.6,h/2.6,e/2.6,h/2.6,e/2.6,d/2.6])}
}
export function* dibujar(b0,t,n,d,altura,T,mats){
 const l=obras[t.id]??[];for(let i=0;i<l.length;i++){construir(b0,n,l[i],i,altura,T);if(i%3===2)yield}
 if(n)for(const p of pisos[t.id]??[])piso(b0,n,p,altura,T)
 if(t.id===CELDA_PORTERIA)porteria(b0,n,altura,T)
 yield* b.dibujar(b0,t,n,d,altura,T,mats)
}
