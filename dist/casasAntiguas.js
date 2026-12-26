// Recetas de casas antiguas y centro: inglesas de Teusaquillo, modernas de La Soledad, republicanas de
// Las Cruces, comercio de Chapinero y Las Nieves. Ver source/casas/README.md.
// `vestir` le asigna a cada casa un modo (q.an.modo); `frente` y `casa` dibujan según ese modo. Sin
// modo, la casa queda con el vestido popular. El azar sale de q.semilla: no cambia con la distancia.
import {popular,avisosDeBarrio} from './casasBase.js'
import {piezas} from './casasPiezas.js'
const {min,max,floor,round,ceil,hypot,abs,sqrt,acos,sin,cos}=Math
const ANDEN=.16,PISO1=2.72,PISO=2.5,L4=[0,0,0,1,1,1,1,0]
const piso=k=>k?ANDEN+PISO1+(k-1)*PISO:ANDEN,cumbrera=p=>piso(max(1,round(p)))
const toma=(r,l)=>l[floor(r()*l.length)]
const peso=(r,l)=>{let s=0;for(const [,p] of l)s+=p;s*=r();for(const [v,p] of l)if((s-=p)<0)return v;return l[0][0]}
function azar(s){s=Math.imul(s|0,0x9e3779b1)>>>0;return()=>{s=s+0x6d2b79f5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const crujias=(L,w)=>{const m=max(1,round(L/w));return [m,L/m]}
// Pieza de la lámina entre cuatro puntos: abajo y arriba del lado de menor s, arriba y abajo del otro.
function lamina(b,T,nombre,p,f0=0,f1=1){const [a,g,e,k,,,f='']=piezas[nombre],A=e+(a-e)*f0,B=e+(a-e)*f1;b.face('carpinteria'+f,p,new T.Color('#ffffff'),[A,1-g,A,1-k,B,1-k,B,1-g])}
// Cara de techo: la primera vuelta manda la luz, así que siempre mira hacia arriba.
function arriba(plano,m,p,c,uv){
 const [A,B,C]=p,ny=(B[2]-A[2])*(C[0]-A[0])-(B[0]-A[0])*(C[2]-A[2])
 const k=ny<0?p.map((_,i)=>p.length-1-i):p.map((_,i)=>i)
 for(let i=1;i<k.length-1;i+=2){const t=i+2<k.length?[k[0],k[i],k[i+1],k[i+2]]:[k[0],k[i],k[i+1]];plano(m,t.map(j=>p[j]),c,t.flatMap(j=>[uv[2*j],uv[2*j+1]]))}
}
// --- Vestidos ---
const ALEGRES=['#c08e86','#6f8ea4','#c2a468','#93a386','#a8705f','#ccb48a','#8fa2ab','#9a6a5c']
const MARFIL=['#d8d2c2','#cfc6b0','#dcd9d0','#c9bfa8','#d3ccbc'],VIEJOS=['#c9b48e','#b98f6c','#a9b39a','#9db0b4','#c4a08c','#cbbf9f','#b7a06a','#bfb8a8','#a87c68','#d0c8b4','#8fa39a'],ZOCALOS=['#5f4236','#4d5a52','#6b3a34','#43505c','#6d6a62','#7a5a3c']
const casaBase=q=>Object.assign(q,{tipo:'an',zocalo:null,vuelo:0,cobertizo:false,recerco:null,comercio:q.comercio??0,sucio:q.sucio??.8,uso:q.uso??1,lona:q.lona??'#ffffff',toldo:q.toldo??'#5d8262',fuerte:q.fuerte??'#6b9ca0'})
const vestidos={
 ingles(q,r,pisos,cub,B){
  casaBase(q);const m=peso(r,B.inglesas),c=m==='an_ingles'?toma(r,['#ffffff','#ecdcd4','#f6ece4','#dccfc8']):m==='quemado'?'#efe0d6':r()<B.color?toma(r,ALEGRES):toma(r,MARFIL),ladrillo=m==='an_ingles'||m==='quemado'
  q.alto=q.bajo=[m,c];q.muro=ladrillo||r()<.4?q.alto:['panete',toma(r,['#c4beb0','#d0cabc','#aba59a'])];q.placa='muro';q.abajo=ladrillo?'#6b463a':'#b9ae98';q.techo='teja';q.alerito=true
  const hast=r()<.68
  Object.assign(q.an,{teja:r()<.62?'an_tejuela':'teja',tono:toma(r,['#f2e2d6','#dccabe','#c4b2a6','#e6d6cc','#b4a49a']),aguas:!hast&&r()<.75?4:2,pend:.85+r()*.3,hastial:hast,ancho:.9+r()*.25,donde:r(),tudor:r()<.55,mirador:r()<.4,buhardilla:r()<.4,chimenea:r()<.62,garaje:r()<.5,lado:r()<.5,reja:r()<.75,alta:r()<.35,seto:r()<.5,puerta:r()<.6?'ban_pi0':'ban_pi1',ventana:r()<.8?'an_vi1':'an_vi0'})
 },
 soledad(q,r,pisos,cub){
  casaBase(q);const m=peso(r,[['panete',46],['tolete',26],['an_ingles',7],['pintado',9],['an_gres',6],['graniplast',6]]),pinta=['panete','pintado','graniplast'].includes(m),c=pinta?toma(r,MARFIL):toma(r,['#ffffff','#f2e6dc','#e6dcd4'])
  q.alto=[m,c];q.bajo=r()<.3?[toma(r,['laja','an_gres','mosaico','laja']),'#ffffff']:q.alto;q.muro=pinta?[m,c]:q.alto;q.placa=r()<.7?'blanca':'muro';q.abajo=pinta?c:'#b9ae98';q.vuelo=pisos>1&&r()<.35?.55:0
  const plana=cub===3&&r()<.7;q.techo=plana?'terraza':'teja';q.alerito=!plana
  Object.assign(q.an,{teja:'teja',tono:toma(r,['#ecdcd0','#d4c2b4','#f4e6da','#bcaa9e']),aguas:r()<.6?4:2,pend:.36+r()*.12,alero:.55+r()*.25,plana,garaje:r()<.75,lado:r()<.5,reja:r()<.62,alta:r()<.65,seto:r()<.55,calado:r()<.3,ventana:r()<.6?'an_vs0':'an_vs1',balcon:r()<.3})
 },
 cruces(q,r,pisos){
  casaBase(q);const c=toma(r,VIEJOS);const m=r()<.45?'an_gastado':'panete';q.alto=q.bajo=[m,c];q.muro=r()<.6?['panete',toma(r,['#b9ad98','#aba190','#c4b8a2'])]:['tolete','#e6dcd4'];q.placa='blanca';q.abajo=c;q.sucio=.62+r()*.16;q.techo='teja';q.alerito=true
  Object.assign(q.an,{teja:'teja',tono:toma(r,['#d0bcae','#b8a598','#e0ccbe','#a39288']),aguas:2,pend:.42+r()*.12,sube:pisos<2?.35+r()*.3:.1+r()*.15,atico:r()<.4?.55+r()*.45:0,zoc:toma(r,ZOCALOS),marco:r()<.6?toma(r,['#d9d2c0','#cfc8b8','#b7a288']):null,puerta:toma(r,['an_pr0','an_pr1','an_pr2','an_pr1']),ventana:r()<.6?'an_vr0':'an_vr1',balcon:r()<.45,lado:r()})
 },
 edificio(q,r,pisos,cub,B){
  casaBase(q);const m=peso(r,B.fachadas),pinta=['panete','pintado','graniplast'].includes(m),c=pinta?toma(r,[...MARFIL,'#b9b4a8','#c4a890']):toma(r,['#ffffff','#f2e6dc','#e6dcd4'])
  const com=q.comercio||r()<B.negocio
  q.alto=[m,c];q.bajo=com?peso(r,[[['an_granito','#ffffff'],3],[['tableta','#ffffff'],2],[['an_gres','#ffffff'],2],[['panete',toma(r,['#4d5a52','#5f4a42','#8b8478','#3f474e'])],3],[q.alto,2]]):r()<.6?q.alto:['an_granito','#ffffff']
  q.muro=r()<.5?['panete',toma(r,['#b9b4a8','#c4beb0'])]:['tolete','#ece0d8'];q.placa=r()<.55?'blanca':'gris';q.abajo='#b9b4a8';q.techo=pisos<3&&cub===2?'eternit':'terraza';q.alerito=false
  Object.assign(q.an,{com,vol:pisos>1&&q.an.aire>.7&&r()<.7?min(q.an.aire-.1,.55+r()*.4):0,cinta:r()<.5,vidrio:r()<.35,porton:r()<.5,ventana:toma(r,['an_vs1','an_vc0','an_vs0','an_vs1']),turno:floor(r()*97),banda:r()<.6})
 }
}
const vestir=reparto=>function(q,{r,pisos,ficha,lote,predio}){
 const s=azar(q.lote=predio[0]^floor(r()*1e9)),modo=reparto(s,{pisos,lote,cub:ficha[1],decada:ficha[3]||1960,comercio:ficha[4]});q.lote=lote
 if(!modo)return
 q.an={modo,anillo:predio[3],caras:predio[4],aire:(ficha[5]??0)/10};if(q.tipo==='bloque'||q.tipo==='bodega')q.comercio=ficha[4]
 vestidos[modo](q,s,pisos,ficha[1],this)
}
// --- Frentes ---
const nada=()=>{},mudo={n:1,b:{face:nada,box:nada,rod:nada},poner:nada,losa:nada,cara:nada,plano:nada}
// Antejardín con reja: sólo donde quedan casi dos metros de andén hasta el bordillo.
function antejardin(c,libres){
 const {choca,b,n,q,L,P,poner,cara,plano,col,andenEn}=c,a=q.an,o=1.12
 if(!n||L<5||a.aire<2.9)return
 const pie=a.alta?.12:.42,alto=a.alta?1.75:.8,muro=q.muro[0]==='panete'?q.muro:['an_ingles','#ffffff'],tramos=[];let s=.05
 for(const [f,w] of libres.sort((e,g)=>e[0]-g[0])){if(f-w/2-s>.5)tramos.push([s,f-w/2,0]);if(a.alta)tramos.push([max(s,f-w/2),min(L-.05,f+w/2),1]);s=max(s,f+w/2)}
 if(L-.05-s>.5)tramos.push([s,L-.05,0])
 for(const [e,f,puerta] of tramos){
  choca(e,f,0,o+.02)
  const y=ANDEN+andenEn((e+f)/2),m=n===2?max(1,round((f-e)/2.6)):1,g=(f-e)/m
  if(!puerta){
   cara(muro[0],col(muro[1]).multiplyScalar(.92),e,f,y-.35,y+pie,o)
   if(n===2){b.face('solid',[P(e,y+pie,o),P(e,y+pie,o-.16),P(f,y+pie,o-.16),P(f,y+pie,o)],col('#a79c8a'),L4);plano('an_seto',[P(e,y+.04,o-.16),P(e,y+.04,.02),P(f,y+.04,.02),P(f,y+.04,o-.16)],col('#c4cfa8'),[e,0,e,1,f,1,f,0])
    if(a.seto){const h=y+pie+(a.alta?.75:.42);cara('an_seto',col('#ffffff'),e+.06,f-.06,y+pie,h,o-.2);plano('an_seto',[P(e+.06,h,o-.2),P(e+.06,h,o-.62),P(f-.06,h,o-.62),P(f-.06,h,o-.2)],col('#ffffff'),[e,0,e,.5,f,.5,f,0])}}
  }
  for(let j=0;j<m;j++)poner(a.alta?'ban_re1':'ban_re0',e+(j+.5)*g,puerta?y+.05:y+pie-.02,o-.07,g,puerta?alto+pie-.05:alto)
 }
}
function ingles(c){
 const {b,T,n,q,L,P,poner,losa,cara,plano,col,andenEn,lejos:o,pisos,principal,i}=c,a=q.an,r=azar(q.semilla+i*131),[m,g]=crujias(L,3.3)
 if(!n){for(let k=0;k<min(pisos,3);k++)poner('an_vi1',L/2,piso(k)+.8,o,L*.62,1.35);return}
 const puerta=principal?(a.lado?0:m-1):-1,garaje=principal&&a.garaje&&m>1&&g>2.4?m-1-puerta:-1,bahia=principal&&a.hastial?floor(a.donde*m):-1,libres=[]
 const alfeizar=(s,w,y,d=0)=>{if(n===2)cara('solid',col('#cfc6b2'),s-w/2-.08,s+w/2+.08,y-.1,y,d+o+.02)}
 for(let j=0;j<m;j++){
  const s=(j+.5)*g,y=ANDEN+andenEn(s),e=r(),f=r()
  if(j===puerta){
   const w=min(1.65,g-.3);poner(a.puerta,s,y,o,w,min(2.55,w*1.58));libres.push([s,1.3]);if(n===2)losa(s-w/2-.1,s+w/2+.1,y-.03,.13,.42,col('#b3a994'))
   if(q.comercio&&g>2.9)poner('an_a'+[7,3,0,1][floor(e*4)],s,piso(1)-.02,o+.03,min(2.2,g-.4),.44)
  }else if(j===garaje){const w=min(2.6,g-.35);poner('an_gi0',s,y,o,w,2.15);libres.push([s,w+.2])}
  else{const V=e<.7?a.ventana:'an_vi0',w=min(piezas[V][4],g-.8);poner(V,s,y+.82,o,w,1.4);alfeizar(s,w,y+.82)}
  for(let k=1;k<pisos;k++){
   const y=piso(k)+.68,w=min(j===bahia?1.45:f<.45?2.2:1.45,g-.9)
   if(j===bahia&&a.mirador&&k===1&&g>2.7){
    // Ventana en saliente: frente, dos costados, faldón y tejadillo.
    const d=.55,W=min(1.95,g-.7),e=s-W/2,f=s+W/2,A=y-.45,B=y+1.4
    lamina(b,T,'an_vb',[P(e+.3,y,d),P(e+.3,B,d),P(f-.3,B,d),P(f-.3,y,d)]);lamina(b,T,'an_vi2',[P(e,y,.02),P(e,B,.02),P(e+.3,B,d),P(e+.3,y,d)]);lamina(b,T,'an_vi2',[P(f-.3,y,d),P(f-.3,B,d),P(f,B,.02),P(f,y,.02)])
    const crema=col('#cfc6b2');b.face('solid',[P(e+.3,A,d),P(e+.3,y,d),P(f-.3,y,d),P(f-.3,A,d)],crema,L4);b.face('solid',[P(e,A,.02),P(e,y,.02),P(e+.3,y,d),P(e+.3,A,d)],crema,L4);b.face('solid',[P(f-.3,A,d),P(f-.3,y,d),P(f,y,.02),P(f,A,.02)],crema,L4)
    b.face('solid',[P(e,A,.02),P(e+.3,A,d),P(f-.3,A,d),P(f,A,.02)],col('#8f8672'),L4)
    arriba(plano,a.teja,[P(e+.22,B-.04,d+.1),P(f-.22,B-.04,d+.1),P(f,B+.42,.02),P(e,B+.42,.02)],col(a.tono),[e,0,f,0,f,.7,e,.7]);arriba(plano,a.teja,[P(e-.1,B-.04,.02),P(e+.22,B-.04,d+.1),P(e,B+.42,.02)],col(a.tono),[0,0,.6,0,.3,.6]);arriba(plano,a.teja,[P(f+.1,B-.04,.02),P(f-.22,B-.04,d+.1),P(f,B+.42,.02)],col(a.tono),[0,0,.6,0,.3,.6])
    continue
   }
   if(j===bahia&&a.tudor&&g>2.6)poner('ban_ent1',s,piso(k)+.1,o,g*.98,PISO-.12)
   poner(w>1.7?'an_vi1':'an_vi0',s,y,o+.012,w,1.4);alfeizar(s,w,y)
  }
 }
 if(principal&&a.reja)antejardin(c,libres)
}
function soledad(c){
 const {b,T,n,q,L,A,E,P,poner,losa,cara,col,andenEn,lejos:o,pisos,principal,vuelo,i}=c,a=q.an,r=azar(q.semilla+i*131),[m,g]=crujias(L,3.7)
 if(!n){for(let k=0;k<min(pisos,3);k++)poner('an_vs0',L/2,piso(k)+.8,(k?vuelo:0)+o,L*.74,1.35);return}
 const puerta=principal?(a.lado?0:m-1):-1,garaje=principal&&a.garaje&&m>1&&g>2.5?(a.lado?1:m-2):-1,libres=[]
 for(let j=0;j<m;j++){
  const s=(j+.5)*g,y=ANDEN+andenEn(s)
  if(j===puerta){
   poner('an_ps0',s,y,o,1.4,2.3);libres.push([s,1.3])
   if(a.calado&&g>3)poner('an_cl0',s+(a.lado?-1:1)*1.45,y,o,min(1.1,g/2-.8),2.3)
   if(n===2){losa(s-.95,s+.95,y+2.38,.12,.8,col('#cfcac0'));losa(s-.8,s+.8,y-.03,.12,.45,col('#a39c90'))}
  }else if(j===garaje){const w=min(2.7,g-.3);poner(r()<.6?'an_gs0':'an_gi0',s,y,o,w,2.2);libres.push([s,w+.2])}
  else{const w=min(3.1,g-.5);poner(a.ventana,s,y+.75,o,w,1.45);if(n===2)losa(s-w/2-.1,s+w/2+.1,y+.63,.12,.14,col('#cbc6ba'))}
 }
 // Arriba manda la horizontal: ventana larga entre dos repisas.
 const w=E-A,[M,G]=crujias(w,4.4)
 for(let k=1;k<pisos;k++){
  const y=piso(k)+.66,O=vuelo+o
  if(n===2)for(const Y of [y-.1,y+1.47])losa(A+.25,E-.25,Y,.09,vuelo+.16,col('#d3cec2'))
  for(let j=0;j<M;j++)poner(j%2&&M>2?'an_vs1':a.ventana,A+(j+.5)*G,y,O,min(4,G-.75),1.45)
  if(a.balcon&&k===1&&n===2&&!vuelo&&w>5){losa(A+.3,A+G+.2,piso(1)-.02,.14,.95,col('#d3cec2'));poner('ban_re0',A+G/2+.25,piso(1)+.12,.92,G-.1,.8);const e=[P(A+.3,piso(1)+.12,.02),P(A+.3,piso(1)+.92,.02),P(A+.3,piso(1)+.92,.92),P(A+.3,piso(1)+.12,.92)];lamina(b,T,'ban_re0',e,0,.36);lamina(b,T,'ban_re0',e.map(([X,Y,Z])=>[X+c.u*(G-.1),Y,Z+c.v*(G-.1)]),0,.36)}
 }
 if(principal&&a.reja)antejardin(c,libres)
}
function cruces(c){
 const {n,q,L,P,poner,losa,cara,col,andenEn,lejos:o,pisos,principal,techo,i,b}=c,a=q.an,r=azar(q.semilla+i*131),[m,g]=crujias(L,q.comercio?2.7:2.05),W=min(1,(g-.35)/1.05)
 const cima=techo+max(a.sube,principal?a.atico:0),muro=pisos>1?q.alto:q.bajo
 if(principal&&a.atico)cara(muro[0],col(muro[1]),0,L,techo,cima)
 if(!n){for(let k=0;k<min(pisos,2);k++)poner(k?'an_vr1':q.comercio?'c0':a.puerta,L/2,piso(k)+(k?.3:0),o,L*(q.comercio||k?.6:.22),k?1.7:2.4);return}
 cara('panete',col(a.zoc),0,L,-.7,ANDEN+.85,n===2?.014:.03)
 const pm=principal?floor(a.lado*m):-1
 for(let j=0;j<m;j++){
  const s=(j+.5)*g,y=ANDEN+andenEn(s),e=r()
  const cerco=(w,y0,y1)=>{if(a.marco&&n===2)cara('solid',col(a.marco),s-w/2-.13,s+w/2+.13,y0,y1+.14,.017)}
  if(q.comercio&&j!==pm&&g>2.1&&(m<3||e<.8)){const w=min(2.4,g-.3);poner(e<.3?'an_za':e<.62?'c0':e<.72?'c2':'t0',s,y,o+.004,w,2.4);if(e>.22&&e<.7)poner(['an_a2','a1','a0','an_a0','a6','a4'][floor(e*31)%6],s,y+2.42,o+.03,min(2.5,g-.2),.42)}
  else if(j===pm||e<.16){const w=1.3*W;cerco(w,y,y+2.5);poner(a.puerta,s,y,o+.004,w,2.5);if(n===2)losa(s-w/2-.12,s+w/2+.12,y-.05,.13,.2,col('#a49a88'))}
  else{const w=1.05*W;cerco(w,y+.42,y+2.2);poner(a.ventana,s,y+.48,o+.004,w,1.72);if(n===2)losa(s-w/2-.14,s+w/2+.14,y+.36,.1,.14,col(a.marco??'#cfc8b8'))}
  for(let k=1;k<pisos;k++){
   const w=1.1*W*(g>2.5?1.15:1),y=piso(k)+.3;if(a.marco&&n===2)cara('solid',col(a.marco),s-w/2-.13,s+w/2+.13,y-.1,y+1.86,.012)
   poner(a.ventana==='an_vr0'?'an_vr1':a.ventana,s,y,o,w,1.75)
   if(a.balcon&&n===2&&k===1&&j%2===pm%2){losa(s-.85,s+.85,y-.24,.12,.5,col('#bdb4a2'));poner('ban_re0',s,y-.12,.47,1.7,.85)}
  }
 }
 // Cornisa de dos molduras.
 losa(0,L,cima-.34,.09,.09,col(a.marco??'#cfc8b8'));losa(0,L,cima-.14,.16,a.atico||!principal?.2:.12,col(a.marco??'#cfc8b8'))
}
function edificio(c){
 const {b,T,n,q,L,P,H,u,v,poner,losa,cara,plano,col,andenEn,lejos:o,pisos,principal,techo,antepecho,i}=c,a=q.an,r=azar(q.semilla+i*131),V=a.vol,[m,g]=crujias(L,3.3),cima=techo+antepecho,[M,C]=[q.alto[0],col(q.alto[1])],faja=col(q.placa==='blanca'?'#dcd8cc':'#b5b0a4')
 // Qué hay al voltear cada punta: dirección del frente vecino si la esquina es saliente.
 const R=a.anillo,N=R.length,gira=j=>{const k=(j+N)%N,[x,z]=R[k],[X,Z]=R[(k+1)%N],l=hypot(X-x,Z-z);return a.caras.includes(k)&&l>=(n?1.5:3)&&[(X-x)/l,(Z-z)/l]},antes=gira(i-1),sigue=gira(i+1),cruz=(p,k)=>p[0]*k[1]-p[1]*k[0]
 const inicia=antes&&cruz(antes,[u,v])>.25,termina=sigue&&cruz([u,v],sigue)>.25
 if(V){
  cara(M,C,0,L,piso(1),cima,V)
  if(!inicia)plano(M,[P(0,piso(1),0),P(0,cima,0),P(0,cima,V),P(0,piso(1),V)],C,[0,piso(1),0,cima,V,cima,V,piso(1)])
  if(!termina)plano(M,[P(L,piso(1),V),P(L,cima,V),P(L,cima,0),P(L,piso(1),0)],C,[V,piso(1),V,cima,0,cima,0,piso(1)])
  if(n){const s=col('#c9c4b8');plano('cemento',[P(0,piso(1),0),P(0,piso(1),V),P(L,piso(1),V),P(L,piso(1),0)],s,[0,0,0,V,L,V,L,0]);plano('plancha',[P(0,cima,V),P(0,cima,0),P(L,cima,0),P(L,cima,V)],s,[0,V,0,0,L,0,L,V])}
 }
 const cinta=a.cinta&&V>0
 // Esquina redondeada: el volado gira por el vértice de la huella, con la ventana corrida.
 if(V&&termina){
  const [X,Z]=R[(i+1)%N],p=[v,-u],w=[sigue[1],-sigue[0]],t=acos(max(-1,min(1,p[0]*w[0]+p[1]*w[1]))),K=n===2?max(2,ceil(t/.4)):n?2:1
  const D=f=>{const e=sin(t)||1,A=sin((1-f)*t)/e,B=sin(f*t)/e;return [p[0]*A+w[0]*B,p[1]*A+w[1]*B]},Q=(f,y,o)=>{const [e,g]=D(f);return [X+e*o,H(y),Z+g*o]}
  for(let j=0;j<K;j++){
   const f=j/K,e=(j+1)/K,tira=(y,h,o)=>[Q(f,y,o),Q(f,h,o),Q(e,h,o),Q(e,y,o)]
   plano(M,tira(piso(1),cima,V),C,[-f*t*V,piso(1),-f*t*V,cima,-e*t*V,cima,-e*t*V,piso(1)])
   if(n){plano('cemento',[Q(0,piso(1),0),Q(f,piso(1),V),Q(e,piso(1),V)],col('#c9c4b8'),[0,0,0,V,V,V]);plano('plancha',[Q(e,cima,V),Q(f,cima,V),Q(0,cima,0)],col('#c9c4b8'),[V,V,0,V,0,0])
    for(let k=1;k<pisos;k++){if(cinta)lamina(b,T,'an_vc0',tira(piso(k)+.8,piso(k)+2.15,V+o*.8),f*.5,e*.5);if(n===2)b.face('solid',tira(piso(k)-.1,piso(k)+.1,V+.045),faja,L4)}
    if(n===2)b.face('solid',tira(cima-.02,cima+.1,V+.05),faja,L4)}
  }
 }
 if(!n){for(let k=0;k<pisos;k++)poner(k||!a.com?'an_vc0':'c0',L/2,piso(k)+(k?.8:.1),(k?V:0)+o,L*.88,k?1.35:2.3);return}
 const pp=principal?floor(m*.37):-1;let t=a.turno+i
 for(let j=0;j<m;j++){
  const s=(j+.5)*g,y=ANDEN+andenEn(s),e=r(),w=min(2.9,g-.28)
  if(j===pp&&(m>1||!a.com)){poner('an_pe0',s,y,o,1.5,2.4);if(n===2)losa(s-.95,s+.95,y-.04,.13,.22,col('#8f8a82'))}
  else if(a.com){
   poner(e<.24?'an_lc0':e<.44?'an_lc1':e<.7?'c0':e<.8?'c2':e<.86?'c3':e<.93?'t1':'an_za',s,y,o,w,2.35)
   if(e>.12){const l=t%3?q.B.avisos:avisosDeBarrio;poner(l[t++%l.length],s,ANDEN+2.36,.1,min(3,g-.12),.46)}
   if(n===2&&e>.8){// Banderola perpendicular colgada del volado.
    const O=V+.12,p=[P(s,piso(1)+.35,O),P(s,piso(1)+2.05,O),P(s,piso(1)+2.05,O+.55),P(s,piso(1)+.35,O+.55)],k='n'+t%4;lamina(b,T,k,p.map(([x,y,z])=>[x-u*.012,y,z-v*.012]));lamina(b,T,k,[3,2,1,0].map(j=>[p[j][0]+u*.012,p[j][1],p[j][2]+v*.012]))
   }
  }else if(a.porton&&g>2.5)poner(e<.75?'an_gs0':'g3',s,y,o,min(2.7,w),2.2)
  else poner(e<.5?'v0':'an_vs1',s,y+.85,o,min(2.1,w-.3),1.35)
 }
 if(n===2&&q.bajo[0]!=='an_granito')cara('an_granito',col(a.com?'#8f8a88':'#c9c4be'),0,L,-.6,ANDEN+.32,.012)
 for(let k=1;k<pisos;k++){
  const y=piso(k)+.8
  if(n===2&&V)cara('solid',faja,0,L,piso(k)-.1,piso(k)+.1,V+.045)
  if(cinta){const K=max(1,round(L/3.2)),G=L/K;for(let j=0;j<K;j++)poner('an_vc0',(j+.5)*G,y,V+o,G,1.35)}
  else for(let j=0;j<m;j++){const s=(j+.5)*g;if(j===pp&&a.vidrio)poner('an_bv',s,piso(k)+.35,V+o,1,1.9);else{const w=min(piezas[a.ventana][4],g-.85);if(a.banda&&n===2)cara('solid',faja,s-w/2-.12,s+w/2+.12,y-.12,y+1.47,V+o*.6);poner(a.ventana,s,y,V+o,w,1.35)}}
 }
 if(n===2&&V)cara('solid',faja,0,L,cima-.02,cima+.1,V+.05)
}
const frentes={ingles,soledad,cruces,edificio}
function frente(c){
 const m=c.q.an?.modo;if(!m)return
 c.q.alerito=false // el alero lo hace el tejado propio
 frentes[m](c)
 // De lejos la reja no se dibuja, pero choca desde que se registra la cuadra.
 if(!c.n&&c.principal&&c.q.an.reja)frentes[m]({...c,...mudo})
 return true
}
// --- Techos ---
// Tejado de dos o cuatro aguas sobre cualquier huella: la altura es el menor de varios planos inclinados.
// Los bordes que quedan en alto se cierran con muro, que es como nacen los hastiales de las medianeras.
function tejado(c,{pend,tope,aguas,alero,piel,tono,sube=0}){
 const {b,n,T,q,ring,frentes,principal,pisos,techo,col,plano,vecino,id,H}=c,N=ring.length,[x,z]=ring[principal],[X,Z]=ring[(principal+1)%N],L=hypot(X-x,Z-z),u=(X-x)/L,v=(Z-z)/L
 const P=(s,y,o)=>[x+u*s+v*o,H(y),z+v*s-u*o],r=ring.map(([a,e])=>[(a-x)*u+(e-z)*v,(e-z)*u-(a-x)*v])
 let s0=1e9,s1=-1e9,d0=1e9,d1=-1e9;for(const [s,d] of r){s0=min(s0,s);s1=max(s1,s);d0=min(d0,d);d1=max(d1,d)}
 const W=s1-s0,D=d1-d0,R=min(tope/pend,D/2,aguas===4?W/2:1e9),alto=R*pend,atras=alto/max(.5,D-R),base=techo+sube,tinta=col(tono)
 // [ds, dd, c]: altura = ds*s + dd*d + c
 const planos=[[0,pend,-d0*pend],[0,-atras,d1*atras]];if(aguas===4)planos.push([pend,0,-s0*pend],[-pend,0,s1*pend])
 const en=(p,[s,d])=>p[0]*s+p[1]*d+p[2],h=p=>max(0,min(...planos.map(f=>en(f,p))))
 // Los quiebres mínimos de la huella no se ven en el techo y multiplican sus caras.
 const R2=r.slice();for(let i=0;i<R2.length&&R2.length>4;){const a=R2[(i+R2.length-1)%R2.length],p=R2[i],e=R2[(i+1)%R2.length],l=hypot(e[0]-a[0],e[1]-a[1])||1;if(abs((e[0]-a[0])*(p[1]-a[1])-(e[1]-a[1])*(p[0]-a[0]))/l<(n?.12:.5))R2.splice(i,1);else i++}
 for(const t of T.ShapeUtils.triangulateShape(R2.map(([a,e])=>new T.Vector2(a,e)),[]))for(const f of planos){
  let p=t.map(i=>R2[i])
  for(const g of planos){
   if(g===f||p.length<3)continue
   const k=[];for(let i=0;i<p.length;i++){const a=p[i],e=p[(i+1)%p.length],A=en(g,a)-en(f,a),E=en(g,e)-en(f,e);if(A>=0)k.push(a);if(A>=0!==E>=0){const t=A/(A-E);k.push([a[0]+(e[0]-a[0])*t,a[1]+(e[1]-a[1])*t])}}
   p=k
  }
  let area=0;for(let i=0;i<p.length;i++){const a=p[i],e=p[(i+1)%p.length];area+=a[0]*e[1]-e[0]*a[1]}
  if(p.length<3||abs(area)<.04)continue
  const m=hypot(f[0],f[1])||.01,k=sqrt(1+m*m)/m;arriba(plano,piel,p.map(e=>P(e[0],base+en(f,e),-e[1])),tinta,p.flatMap(e=>[f[0]?e[1]:e[0],en(f,e)*k]))
 }
 for(let i=0;i<N;i++){
  const a=r[i],e=r[(i+1)%N],l=hypot(e[0]-a[0],e[1]-a[1]);if(l<.08)continue
  if(!n&&l<1.5)continue
  const ds=(e[0]-a[0])/l,dd=(e[1]-a[1])/l,[X0,Z0]=ring[i],[X1,Z1]=ring[(i+1)%N],w=vecino((X0+X1)/2+(Z1-Z0)/l*.35,(Z0+Z1)/2-(X1-X0)/l*.35,id),tapa=w?cumbrera(w[1]):-9
  const en1=t=>[a[0]+(e[0]-a[0])*t,a[1]+(e[1]-a[1])*t],cortes=[0,1]
  for(let j=0;j<planos.length;j++)for(let k=0;k<j;k++){const A=en(planos[j],a)-en(planos[k],a),E=en(planos[j],e)-en(planos[k],e),t=A/(A-E);if(t>.01&&t<.99){const q=en1(t);if(abs(en(planos[j],q)-min(...planos.map(f=>en(f,q))))<.01)cortes.push(t)}}
  cortes.sort((a,b)=>a-b);const Y=cortes.map(t=>sube+h(en1(t))),frontal=frentes.includes(i),[m,t]=frontal?(pisos>1?q.alto:q.bajo):q.muro
  if(max(...Y)>.06&&tapa<techo+max(...Y)-.05)for(let j=0;j<Y.length-1;j++){
   const f=cortes[j],g=cortes[j+1];if(max(Y[j],Y[j+1])<.05)continue
   const A=en1(f),B=en1(g);plano(m,[P(A[0],techo,-A[1]),P(A[0],techo+Y[j],-A[1]),P(B[0],techo+Y[j+1],-B[1]),P(B[0],techo,-B[1])],col(t),[-f*l,techo,-f*l,techo+Y[j],-g*l,techo+Y[j+1],-g*l,techo])
  }
  if(alero&&(n||frentes.includes(i))&&(!w||tapa<techo-.3)&&h(a)<.2&&h(e)<.2){
   const k=abs(dd)>.7?pend:ds>0?pend:atras,q=(p,t,o,y)=>P(p[0]+ds*t+dd*o,y,-(p[1]+dd*t-ds*o)),A=q(a,-.1,0,base+.02),B=q(e,.1,0,base+.02),C=q(e,.1,alero,base-alero*k*.8),E=q(a,-.1,alero,base-alero*k*.8)
   arriba(plano,piel,[A,B,C,E],tinta,[0,0,l,0,l,-alero,0,-alero])
   if(n===2&&frontal)b.face('solid',[E,[E[0],E[1]+.13,E[2]],[C[0],C[1]+.13,C[2]],C],col('#c4baa6'),L4)
  }
 }
 return {P,L,R,alto,base,d0,d1,s0,s1,pend,dentro:(s,d)=>{let k=false;for(let i=0,j=N-1;i<N;j=i++){const [a,e]=r[i],[g,f]=r[j];if((e>d)!==(f>d)&&s<(g-a)*(d-e)/(f-e)+a)k=!k}return k}}
}
// Hastial al frente: dos aguas que se encajan en la cubierta, con maderos o frontón de ladrillo.
function hastial(c,F,s,w){
 const {b,n,T,q,plano,col}=c,a=q.an,{P,base,pend,alto}=F,g=w/2,k=min(1.35,alto*.97/g),y=g*k,fondo=y/pend,v=.32,l=sqrt(1+k*k),muro=q.pisosAn>1?q.alto:q.bajo
 plano(muro[0],[P(s-g,base,.02),P(s,base+y,.02),P(s+g,base,.02)],col(muro[1]),[-s+g,0,-s,y,-s-g,0])
 for(const e of [-1,1]){
  const A=s+e*(g+.22),B=base-.22*k
  arriba(plano,a.teja,[P(A,B,v),P(s,base+y,v),P(s,base+y,-fondo),P(A,B,-.02)],col(a.tono),[v,-.2,v,g*l,-fondo,g*l,0,-.2])
  if(n)b.face('solid',[P(A,B-.2,v+.01),P(A,B,v+.01),P(s,base+y,v+.01),P(s,base+y-.26,v+.01)],col(a.tudor?'#cfc6b2':'#5a3f30'),L4)
 }
 if(!n)return
 if(a.tudor)lamina(b,T,'ban_ent0',[P(s-g,base,.045),P(s-g,base+y,.045),P(s+g,base+y,.045),P(s+g,base,.045)])
 else if(y>1.5)lamina(b,T,'an_vi2',[P(s-.4,base+.2,.045),P(s-.4,base+1.05,.045),P(s+.4,base+1.05,.045),P(s+.4,base+.2,.045)])
}
function buhardilla(c,F,s){
 const {b,T,q,plano,col}=c,a=q.an,{P,base,pend,d0}=F,d=.75,y=base+(d-d0)*pend,w=.62,h=.95,g=.55,Y=y+h
 if((F.R-d)*pend<h+g*.8||!F.dentro(s-w,d)||!F.dentro(s+w,d)||!F.dentro(s,d+(h+g)/pend)||a.aguas===4&&(s-w-F.s0<d+1.6||F.s1-s-w<d+1.6))return
 const o=-d,atras=t=>-(d+t/pend),m=['panete',col('#cfc6b2')]
 lamina(b,T,'an_vi0',[P(s-w+.06,y+.04,o+.01),P(s-w+.06,Y,o+.01),P(s+w-.06,Y,o+.01),P(s+w-.06,y+.04,o+.01)]);plano(m[0],[P(s-w,y,o),P(s-w,Y,o),P(s+w,Y,o),P(s+w,y,o)],m[1],[0,0,0,h,2*w,h,2*w,0]);plano(m[0],[P(s-w,Y,o),P(s,Y+g,o),P(s+w,Y,o)],m[1],[0,0,w,g,2*w,0])
 for(const e of [-1,1]){
  plano(m[0],[P(s+e*w,y,o),P(s+e*w,Y,o),P(s+e*w,Y,atras(h))],m[1],[0,0,0,h,h/pend,h])
  const A=s+e*(w+.14),B=Y-.12;arriba(plano,a.teja,[P(A,B,o+.18),P(s,Y+g,o+.18),P(s,Y+g,atras(h+g)),P(A,B,atras(h-.12))],col(a.tono),[0,0,0,.95,1.6,.95,1.2,0])
 }
}
function chimenea(c,F,s){
 const {b,n,q,plano,col}=c,{P,base,R,alto,d0}=F,o=-(R+d0)*.8,y=base+alto*.45,Y=base+alto+.75,w=.42,e=.3,m=q.alto[0]==='panete'||q.alto[0]==='pintado'?['an_ingles',col('#ffffff')]:[q.alto[0],col(q.alto[1])]
 const dentro=[-w-.1,w+.1].every(k=>F.dentro(s+k,-o-e)&&F.dentro(s+k,-o+e)),K=[[s-w,o+e],[s+w,o+e],[s+w,o-e],[s-w,o-e]];if(!dentro)return
 K.forEach((A,i)=>{const B=K[(i+1)%4],l=i%2?2*e:2*w;plano(m[0],[P(A[0],y,A[1]),P(A[0],Y,A[1]),P(B[0],Y,B[1]),P(B[0],y,B[1])],m[1],[0,0,0,Y-y,l,Y-y,l,0])})
 const f=col('#a79c8a'),G=K.map(([a,q])=>[s+(a-s)*1.2,o+(q-o)*1.25]);if(n===2)G.forEach((A,i)=>{const B=G[(i+1)%4];b.face('solid',[P(A[0],Y-.02,A[1]),P(A[0],Y+.12,A[1]),P(B[0],Y+.12,B[1]),P(B[0],Y-.02,B[1])],f,L4)});b.face('solid',G.map(([a,q])=>P(a,Y+.12,q)),f,L4)
}
function casa(c){
 const {n,q,ring,principal,pisos}=c,a=q.an;if(!a||principal<0||q.techo!=='teja')return
 q.pisosAn=pisos
 // Las casas sueltas también tienen ventanas a los lados: una por piso, arriba.
 if(n&&a.modo!=='cruces'&&pisos>1)for(let i=0;i<ring.length;i++){
  const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length],l=hypot(X-x,Z-z);if(l<4||c.frentes.includes(i))continue
  const u=(X-x)/l,v=(Z-z)/l,mx=(x+X)/2,mz=(z+Z)/2;if(c.vecino(mx+v*.35,mz-u*.35,c.id)||c.vecino(mx+v*2.4,mz-u*2.4,c.id))continue
  const o=n===2?.02:.05,P=(s,y)=>[x+u*s+v*o,c.H(y),z+v*s-u*o]
  for(let k=1;k<pisos;k++)for(const s of l>8?[l*.28,l*.72]:[l/2])lamina(c.b,c.T,a.modo==='ingles'?'an_vi0':'an_vs1',[P(s-.7,piso(k)+.7),P(s-.7,piso(k)+2.05),P(s+.7,piso(k)+2.05),P(s+.7,piso(k)+.7)])
 }
 if(a.modo==='cruces'){tejado(c,{pend:a.pend,tope:2.1,aguas:2,alero:a.atico?0:.5,piel:'teja',tono:a.tono,sube:a.sube});return true}
 if(a.modo==='soledad'){tejado(c,{pend:a.pend,tope:1.9,aguas:a.aguas,alero:a.alero+(q.vuelo||0),piel:a.teja,tono:a.tono});return true}
 if(a.modo!=='ingles')return
 const F=tejado(c,{pend:a.pend,tope:4.1,aguas:a.aguas,alero:.36,piel:a.teja,tono:a.tono}),{L}=F,[m,g]=crujias(L,3.3),recto=F.d0>-.3
 const j=a.hastial&&recto?floor(a.donde*m):-1
 if(j>=0&&F.alto>1.1&&F.dentro((j+.5)*g,min(F.R*.9,3)))hastial(c,F,(j+.5)*g,min(4.6,g*a.ancho))
 if(n&&a.buhardilla&&recto&&m>1)buhardilla(c,F,((j<0?floor(a.donde*m):(j+(j<m-1?1:m-1))%m)+.5)*g)
 if(n&&a.chimenea&&F.alto>1.2)chimenea(c,F,a.aguas===4?F.s0+(F.s1-F.s0)*(a.lado?.36:.64):a.lado?F.s0+.5:F.s1-.5)
 return true
}
// --- Recetas ---
const base={...popular,familia:'-antiguas',frente,casa,franjas:null,viejas:'panete',fijas:{},calzadas:null,negocio:.1,color:.3,inglesas:[['an_ingles',50],['quemado',10],['pintado',14],['panete',26]],avisos:['an_a0','an_a1','an_a7','a9','an_a3','a1','a4'],
 fachadas:[['tolete',7],['panete',4],['an_gres',2],['quemado',2],['graniplast',1],['tableta',1]],
 andenes:[['anden',6],['cemento',3],['adoquin',2.2],['tablon',.8]]}
const receta=(o,reparto)=>({...base,...o,vestir:vestir(reparto)})
const enorme=(d,m)=>d.lote>m&&d.pisos<3
export const recetas={
 an_ingles:receta({andenes:[['anden',4],['adoquin',4],['cemento',2],['tablon',1]]},(r,d)=>{const v=r();return d.pisos>3?'edificio':enorme(d,1100)?null:d.cub===3&&d.comercio?(v<.6?'edificio':'soledad'):d.decada>=1960&&d.decada<1990?(v<.55?'soledad':'ingles'):v<.82?'ingles':'soledad'}),
 an_soledad:receta({},(r,d)=>{const v=r();return d.pisos>3?'edificio':enorme(d,1000)?null:d.comercio&&d.pisos>2&&v<.4?'edificio':d.cub===4&&d.decada<1960&&v<.26?'ingles':'soledad'}),
 // Siete de Agosto y La Paz: ladrillo de dos pisos con el taller en el garaje.
 an_talleres:receta({parteViva:.2,negocio:.7,avisos:['an_a4','an_a5','an_a6','a7','an_a4','a3','a5'],locales:[['c0',5],['c2',2],['c1',1],['t1',1],['an_gs0',2]],garajes:['g3','g5','g0','g1','g5'],
  acabados:{...popular.acabados,2:[['tolete',34],['panete',22],['pintado',12],['graniplast',8],['laja',4],['quemado',8],['tableta',5]]},volado:{parte:.6,min:.35,max:.6},laminas:[['terraza',25],['eternit',60],['zinc',15]]},
  (r,d)=>{const v=r();return d.pisos>3?'edificio':d.lote>420?null:!d.comercio&&v<.3?'soledad':v<.04?'ingles':null}),
 an_cruces:receta({parteViva:.5,vivos:['#8fa39a','#b98f6c','#a87c68','#7f98a6','#c4a45c','#a8685c'],calzadas:{local:[['losas',4],['asfaltoViejo',3]],principal:[['asfaltoViejo',1]]},avisos:['an_a2','a1','a0','an_a0','a6','a4','a3'],
  andenes:[['cemento',5],['anden',5],['tablon',.8]]},(r,d)=>{const v=r();return d.pisos>3?'edificio':d.lote>700&&d.pisos<3?null:d.pisos<3?(v<(d.decada<1970?.86:.5)?'cruces':null):v<.3?'edificio':null}),
 an_santos:receta({parteViva:.34,andenes:[['anden',5],['cemento',3],['damero',1.6],['tablon',1.2]],avisos:['a0','a1','an_a0','a4','a9','a12','an_a4','a3']},(r,d)=>{const v=r();return d.pisos>3?(v<.6?'edificio':null):d.lote>420?null:d.pisos<3&&d.decada<1960&&v<.34?'cruces':d.pisos===2&&v>.86?'soledad':null}),
 an_centro:receta({negocio:.8,andenes:null,fachadas:[['tolete',4],['panete',5],['an_gres',3],['an_sillar',3],['quemado',2],['graniplast',2],['tableta',2]],avisos:['an_a0','an_a1','an_a2','a9','an_a3','a12','a11','a1','an_a7']},
  (r,d)=>{const v=r();return d.pisos>2||enorme(d,420)?'edificio':d.cub===4?(v<.5?'ingles':v<.8?'cruces':'edificio'):v<.7?'edificio':v<.88?'cruces':'ingles'}),
 an_alto:receta({andenes:null,negocio:0},(r,d)=>{const v=r();return d.pisos>2?'edificio':d.cub===4&&v<.5?'soledad':null})
}
