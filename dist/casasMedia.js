// Clase media con antejardín (Modelia, Normandía, Prado Pinzón, Mandalay, Ciudad Jardín Sur): casas de dos
// pisos con techo inclinado y alero, y delante un antejardín abierto, enrejado o cerrado como garaje.
// El fondo libre de cada antejardín viene medido en la ficha (media_piezas.py): nunca pisa el andén.
import {popular} from './casasBase.js'
import {piezas} from './casasPiezas.js'
const {abs,ceil,floor,hypot,max,min,round}=Math
const SUELO=.27,CIERRE=2.5
function elegir(v,l){let s=0;for(const [,p] of l)s+=p;s*=v;for(const [e,p] of l)if((s-=p)<0)return e;return l[0][0]}
const de=(v,l)=>l[min(l.length-1,floor(v*l.length))]
// Todo el azar se gasta aquí: así la casa es la misma de cerca y de lejos.
function vestir(q,{r,pisos,ficha,predio:[,,,ring,frentes]}){
 const {B}=q,m=q.me=Array.from({length:18},()=>r()),J=q.jardin=new Map(),f=ficha[5]??[],N=ring.length
 for(let k=0;k<f.length;k+=2)J.set(f[k],f[k+1]/10)
 // Donde dos antejardines se encuentran en la esquina, los dos llegan al mismo vértice exterior.
 q.puntas=new Map();const lado=k=>{const [a,c]=ring[k],[e,g]=ring[(k+1)%N],L=hypot(e-a,g-c)||1;return [(e-a)/L,(g-c)/L,L]}
 for(const [i,D] of J){
  const [u,v,L]=lado(i),o=[0,L]
  for(const e of [0,1]){
   const j=(i+(e?1:N-1))%N;if(!J.has(j)||j===i)continue
   const [a,c]=lado(j),det=-v*a+u*c;if(abs(det)<.35)continue
   const d=J.get(j),x=(-D*a+d*u)/det,z=(-d*-v-D*c)/det;const t=x*u+z*v;o[e]+=e?max(-L*.45,min(6,t)):min(L*.45,max(-6,t))
  }
  q.puntas.set(i,o)
 }
 // (Sigue con tipo 'bodega' para que el armador le dé frente a todos los lados con aire.)
 // Predio grande, bajo y sin comercio: no es bodega, es una hilera de casas con un solo plano catastral.
 if(q.tipo==='bodega'&&(!ficha[4]||pisos>1)&&q.lote<4000){Object.assign(q,{hilera:true,comercio:0,puerta:de(m[1],B.puertas),garaje:de(m[2],B.garajes),reja:de(m[3],B.rejas),ventanal:de(m[4],B.ventanales),ventana:de(m[5],B.ventanas)});q.alto=q.bajo=[elegir(m[0],B.hileras),q.abajo];if(q.alto[0]!=='panete')q.alto[1]='#ffffff';q.muro=q.alto;q.placa='muro'}
 if(q.tipo==='bloque'||q.tipo==='bodega'&&!q.hilera){if(q.tipo==='bloque'&&m[0]<.6)q.alto=q.bajo=q.muro=['me_ladrillo','#ffffff'];return}
 const cub=ficha[1],inclinado=pisos<4&&(cub===4||cub===2&&m[0]<.6||!cub&&m[0]<.6)
 q.inclinado=inclinado&&elegir(m[1],B.formas);q.techo=inclinado?elegir(m[2],B.tejas):'terraza';q.tonoTecho=de(m[3],['#fff4ea','#e6d8cc','#d2c2b6','#f2e2d4'])
 q.alerito=inclinado&&!q.comercio;q.cobertizo=false
 q.acento=elegir(m[4],B.acentos);if(m[5]<.62||q.hilera)q.bajo=q.alto;else q.bajo=[q.acento,'#ffffff']
 q.zocalo=m[6]<.18?'laja':null
 q.vuelo=pisos>1&&!q.hilera&&m[7]<B.voladizo&&!(inclinado&&frentes.length>1)?.35+m[8]*.35:0
 q.cierre=elegir(m[9],B.jardines);if((pisos<2||q.hilera)&&q.cierre==='cerrado')q.cierre='reja';if(pisos>3)q.cierre=m[9]<.5?'abierto':'reja'
 q.muroJardin=elegir(m[10],B.muretes);q.rejas=q.garaje==='me_g1'||q.garaje==='me_g6'?0:de(m[13]*7%1,[0,1,1,2]);q.techoCierre=elegir(m[12]*5%1,[['me_tejaRoja',3],['teja',2],['eternit',4]])
}
// Reparto del primer piso: garaje a un lado, puerta y ventana. Sirve igual para la fachada y el cerramiento.
function plan(q,L,principal,ancho){
 const c=L>15?round(L/(q.hilera?6.4:9)):1,W=L/c,o={g:[],p:[],v:[]}
 for(let k=0;k<c;k++){const e=modulo(q,W,principal||q.hilera,ancho,q.me[11]<.5!==k%2>0);for(const n in o)for(const [s,w] of e[n])o[n].push([s+k*W,w])}
 return o
}
function modulo(q,L,principal,ancho,giro){
 const m=q.me,o={g:[],p:[],v:[]};let t=L>6?.5:.3
 if(principal&&(L>=4.3||L>=3&&m[12]<.5)){const w=L>10.5&&m[12]<.45||ancho&&L>7.4?5.2:min(2.7,L-.6);o.g.push([t+w/2,w]);t+=w+.4}
 if(principal&&L-t>1.5){o.p.push([t+.65,1.3]);t+=1.7}
 const libre=L-t-.35
 if(libre>1.1)for(let k=0,c=max(1,round(libre/4.2));k<c;k++)o.v.push([t+(k+.5)*libre/c,min(3,libre/c-.25)])
 if(giro)for(const e of [...o.g,...o.p,...o.v])e[0]=L-e[0]
 return o
}
function frente(c){
 const {choca,b,n,q,i,L,A,E,P,x,z,u,v,vuelo,pisos,piso,techo,principal,altura,cara,poner,losa,plano,col,lejos,andenEn}=c,m=q.me,D=q.jardin?.get(i)??0
 const blanco=col('#e4e1d8'),crudo=col('#e4e0d8'),cota=(s,o)=>altura(x+u*s+v*o,z+v*s-u*o),Q=(s,y,o)=>{const X=x+u*s+v*o,Z=z+v*s-u*o;return [X,altura(X,Z)+y,Z]}
 const nave=(q.tipo==='bloque'||q.tipo==='bodega')&&!q.hilera,tienda=q.comercio&&principal,[a0,a1]=q.puntas?.get(i)??[0,L]
 // Franja de piso del antejardín, pegada al terreno; en las esquinas se abre hasta la punta.
 const franja=(a,e,m,t,y=SUELO)=>{const A=a<=.01?a0:a,E=e>=L-.01?a1:e;plano(m,[Q(A,y,D),Q(a,y,0),Q(e,y,0),Q(E,y,D)],t,[A,D,a,0,e,0,E,D])}
 const filo=()=>{const [A,E]=[a0,a1];plano('cemento',[Q(A,-.25,D),Q(A,SUELO,D),Q(E,SUELO,D),Q(E,-.25,D)],crudo,[A,0,A,.5,E,.5,E,0])}
 const seto=(a,e,o,h)=>{const g=.42,t=col('#ffffff'),s=col('#8f9a86'),y=SUELO-.02;plano('me_seto',[Q(a,y,o),Q(a,h,o),Q(e,h,o),Q(e,y,o)],[s,t,t,s],[a,0,a,h,e,h,e,0]);plano('me_seto',[Q(a,h,o),Q(a,h,o-g),Q(e,h,o-g),Q(e,h,o)],t,[a,0,a,g,e,g,e,0]);for(const k of [a,e])plano('me_seto',[Q(k,y,o-g),Q(k,h,o-g),Q(k,h,o),Q(k,y,o)],s,[0,0,0,h,g,h,g,0])}
 // Mata o arbolito: dos láminas cruzadas en diagonal.
 const mata=(k,s,o,w,h)=>{
  const [X,Y,Z]=Q(s,SUELO-.05,o),[a,g,e,l,,,f='']=piezas[k],t=col('#ffffff'),r=w*.354
  for(const [p,q] of [[u+v,v-u],[u-v,v+u]])b.face('carpinteria'+f,[[X-p*r,Y,Z-q*r],[X-p*r,Y+h,Z-q*r],[X+p*r,Y+h,Z+q*r],[X+p*r,Y,Z+q*r]],t,[e,1-g,e,1-l,a,1-l,a,1-g])
 }
 if(nave||tienda){
  if(D>=1&&n){
   if(tienda)franja(0,L,m[13]<.5?'tablon':'cemento',crudo)
   else{franja(0,L,'me_pasto',blanco);if(n===2&&D>1.4)seto(max(.2,a0),min(L*.38,a1),D-.05,.8),seto(L*.62,min(L-.2,a1),D-.05,.8)}
   if(n===2)filo()
  }
  return
 }
 const cerrado=q.cierre==='cerrado'&&D>=2,alero=q.cierre==='cerrado'&&!cerrado&&principal&&pisos>1&&pisos<4,p=plan(q,L,principal,alero),rejaPiso=!D,y0=s=>(D?SUELO+.01:.16)+andenEn(s)
 const ventana=(k,s,y,o,w,h)=>{const c=w>2.3&&k===q.reja?2:1;for(let j=0;j<c;j++)poner(k,s+(j-(c-1)/2)*w/c,y,o,w/c,h)}
 // --- Primer piso ---
 if(n&&!cerrado){
  for(const [s,w] of p.g){const c=w>4?2:1;for(let k=0;k<c;k++)poner(q.garaje,s+(k-(c-1)/2)*w/c,y0(s),lejos,w/c-(c>1?.1:0),2.25)}
  for(const [s,w] of p.p){poner(q.puerta,s,y0(s),lejos,w,2.2);if(n===2){losa(s-.8,s+.8,y0(s)-.1,.12,.5,crudo,'cemento');if(m[14]<.45)losa(s-.95,s+.95,y0(s)+2.32,.12,.75,blanco)}}
  for(const [s,w] of p.v){ventana(rejaPiso||q.cierre==='abierto'&&m[14]<.6?q.reja:w>1.7?q.ventanal:q.ventana,s,y0(s)+.75,lejos,w,1.4);if(n===2)cara('cemento',crudo,s-w/2-.07,s+w/2+.07,y0(s)+.66,y0(s)+.75,.07)}
 }else if(!n&&!cerrado)for(const [s,w] of p.g)poner(q.garaje,s,y0(s),lejos,w,2.2)
 // Marquesina corrida sobre los portones: el garaje techado que ya viene dentro de la huella.
 if(alero){const k=q.techoCierre,f=max(.8,vuelo+.35),e=2.62;plano(k,[P(-.02,e,f),P(-.02,2.9,0),P(L+.02,2.9,0),P(L+.02,e,f)],col(k==='eternit'?'#d8d6d0':q.tonoTecho),[0,0,0,f,L,f,L,0]);if(n)cara('panete',blanco,0,L,e-.2,e+.03,f-.02);if(n===2)b.face('solid',[P(0,e-.17,0),P(0,e-.17,f-.03),P(L,e-.17,f-.03),P(L,e-.17,0)],col('#a9a498'))}
 // --- Pisos altos ---
 const w=E-A,vanos=[]
 if(pisos>3||w>=8)for(let k=0,c=max(1,round(w/(pisos>3?3:3.6)));k<c;k++)vanos.push([(k+.5)/c,min(2.4,w/c*.68)])
 else if(w<4.4)vanos.push([.5,min(2.6,w-1)])
 else if(m[13]<.45)vanos.push([.34,min(3,w*.46)],[.79,1.1])
 else if(m[13]<.75)vanos.push([.27,min(2.1,w*.32)],[.73,min(2.1,w*.32)])
 else vanos.push([.5,w-1.3])
 for(let k=1;k<pisos;k++){
  const y=.16+2.72+(k-1)*2.5,o=vuelo+lejos
  if(!n){for(let j=0,c=max(1,round(w/9));j<c;j++)poner(q.ventanal,A+(j+.5)*w/c,y+.75,o,w/c*.62,1.4);continue}
  if(n===2&&m[15]<q.B.panel){
   if(pisos>3||m[16]<.4)cara(q.acento,blanco,A,E,y+.06,y+.72,vuelo+.012)
   else{const [f,W]=vanos[0],s=A+(m[11]<.5?1-f:f)*w;cara(q.acento,blanco,max(A,s-W/2-.28),min(E,s+W/2+.28),y+.06,k===pisos-1?techo:y+2.5,vuelo+.012)}
  }
  vanos.forEach(([f,W],j)=>{
   const s=A+(m[11]<.5?1-f:f)*w,balcon=!j&&pisos<4&&D>1.4&&!cerrado&&m[16]>.82
   if(balcon){losa(s-W/2-.25,s+W/2+.25,y-.02,.13,vuelo+.95,crudo,'cemento');poner(q.ventanal,s,y+.12,o,W,2.12);if(n===2)poner('bme_b0',s,y+.11,vuelo+.92,W+.45,.95);return}
   poner(W>1.7?q.ventanal:q.ventana,s,y+.72,o,W,1.45)
   if(n===2)cara('cemento',crudo,s-W/2-.08,s+W/2+.08,y+.63,y+.72,vuelo+.07)
  })
 }
 if(D<.9)return true
 // --- Antejardín ---
 const hondo=s=>cota(s,D)-piso,libres=[],huecos=[...p.g.map(([s,w])=>[s-w/2-.12,s+w/2+.12]),...p.p.map(([s])=>[s-.65,s+.65])].sort((a,e)=>a[0]-e[0])
 let t=0;for(const [a,e] of huecos){if(a-t>.25)libres.push([t,a]);t=e}if(L-t>.25)libres.push([t,L])
 // Cerrado o con reja no se entra: choca entero. En las esquinas la línea del frente sigue hasta la punta, si se dibuja.
 if(cerrado||q.cierre!=='abierto'&&D>=1.5){
  const s0=max(0,a0),s1=min(L,a1)
  choca(s0,s1,0,D+.02)
  if(a0<-.05&&(cerrado||libres[0]?.[0]===0))choca(a0,s0,D-.24,D+.02)
  if(a1>L+.05&&(cerrado||libres.at(-1)?.[1]===L))choca(s1,a1,D-.24,D+.02)
 }
 const muro=q.muroJardin==='igual'?q.bajo:[q.muroJardin,q.muroJardin==='panete'?q.abajo:'#ffffff'],tono=col(muro[1]),libreA=a0<-.05||a0>.05,libreE=abs(a1-L)>.05
 if(cerrado){
  const ye=2.96,pared=(m,c,l,h,o)=>plano(m,[Q(a0,l,o),Q(a0,h,o),Q(a1,h,o),Q(a1,l,o)],c,[-a0,l,-a0,h,-a1,h,-a1,l])
  pared(muro[0],tono,-.4,CIERRE,D);pared('panete',blanco,CIERRE-.26,CIERRE+.06,D+.05)
  {const f=D+.28,m=q.techoCierre??q.techo,k=m==='terraza'?'eternit':m;plano(k,[Q(a0,CIERRE+.05,f),[x,piso+ye,z],[x+u*L,piso+ye,z+v*L],Q(a1,CIERRE+.05,f)],col(k==='eternit'?'#d8d6d0':q.tonoTecho),[a0,0,0,f,L,f,a1,0])}
  if(!n)return true
  for(const [s,libre] of [[.03,libreA],[L-.03,libreE]])if(!libre)plano(q.muro[0],[Q(s,-.4,0),[x+u*s,piso+ye-.03,z+v*s],Q(s,CIERRE,D),Q(s,-.4,D)],col(q.muro[1]),[0,0,0,ye,D,CIERRE,D,0])
  const o=D+.02,g=s=>hondo(s)+.29
  for(const [s,w] of p.g){const c=w>4?2:1;for(let k=0;k<c;k++)poner(q.garaje,s+(k-(c-1)/2)*w/c,g(s),o,w/c-(c>1?.1:0),2.0)}
  for(const [s] of p.p)poner(q.puerta,s,g(s),o,1.2,2.0)
  for(const [s,w] of p.v){ventana(q.reja,s,g(s)+.65,o,w,1.25);if(n===2)cara('cemento',crudo,s-w/2-.06,s+w/2+.06,g(s)+.56,g(s)+.65,D+.07)}
  return true
 }
 const duro=m[17]<(q.cierre==='reja'?.42:.16)||D<1.3,pisoDuro=m[17]*7%1<.5?'tablon':'cemento'
 if(!n){franja(0,L,duro?pisoDuro:'me_pasto',duro?crudo:blanco);return true}
 if(duro)franja(0,L,pisoDuro,crudo)
 else{let s=0;for(const [a,e] of libres){if(a-s>.02)franja(s,a,'cemento',crudo);franja(a,e,'me_pasto',blanco);s=e}if(L-s>.02)franja(s,L,'cemento',crudo)}
 if(n===2)filo()
 if(q.cierre==='abierto'||D<1.5){
  if(n<2)return true
  for(const [s,libre] of [[.04,libreA],[L-.04,libreE]])if(!libre&&D>=1.5)plano(muro[0],[Q(s,0,0),Q(s,.85,0),Q(s,.62,D),Q(s,0,D)],tono,[0,0,0,.85,D,.62,D,0])
  libres.forEach(([a,e],k)=>{
   const w=e-a,s=(a+e)/2;if(w<.7)return
   if(m[8]<.5&&!duro||D<1.5)seto(max(a+.08,a0),min(e-.08,a1),D-.08,.62+m[9]*.35)
   else if(w>1)mata('bme_m'+floor((m[9]*8+k)%3),s-w*.2,D*.62,1.3,.95)
   if(w>1.6&&D>2.5&&m[10]<.6&&k===(m[7]<.5?0:libres.length-1))mata(m[2]<.65?'bme_a0':'bme_a1',s,D*.5,2.5,2.9+m[4]*.6)
   else mata('bme_m'+floor((m[14]*9+k*2)%4),s+w*.18,.55,1.15,1+m[15]*.3)
  })
  return true
 }
 // Murete con reja, machones y portón.
 const alto=.45+floor(m[8]*3)*.22,tipo=q.rejas
 for(const [a,e] of libres){
  const A=a<=.01?a0:a,E=e>=L-.01?a1:e,w=E-A,s=(A+E)/2,y=hondo(s);if(w<.3)continue
  cara(muro[0],tono,A,E,y-.3,y+SUELO+alto,D)
  if(n===2){plano('cemento',[Q(A,SUELO+alto,D+.03),Q(A,SUELO+alto,D-.17),Q(E,SUELO+alto,D-.17),Q(E,SUELO+alto,D+.03)],crudo,[A,0,A,.2,E,.2,E,0]);cara(muro[0],tono,E,A,y,y+SUELO+alto,D-.14)}
  const c=max(1,round(w/2.7));for(let k=0;k<c;k++)poner('bme_r'+tipo,A+(k+.5)*w/c,y+SUELO+alto,D-.07,w/c,2.02-alto)
  if(n===2&&w>1&&!duro)mata('bme_m'+floor((m[14]*9+k0(a))%4),s,D*.55,1.3,1.15)
 }
 for(const [s,w] of p.g){poner('bme_q'+tipo,s,hondo(s)+SUELO+.03,D-.07,w+.2,1.98)}
 for(const [s] of p.p)poner('bme_r'+tipo,s,hondo(s)+SUELO+.05,D-.07,1.2,1.92)
 if(n===2)for(const [a,e] of huecos)for(const s of [a,e]){if(s<.2||s>L-.2)continue;const y=hondo(s),h=y+SUELO+2.12,g=.15;cara(muro[0],tono,s-g,s+g,y,h,D+.02);for(const k of [s-g,s+g])plano(muro[0],[Q(k,0,D-.24),Q(k,SUELO+2.12,D-.24),Q(k,SUELO+2.12,D+.02),Q(k,0,D+.02)],tono,[0,0,0,2.4,.26,2.4,.26,0])}
 for(const [s,libre] of [[.04,libreA],[L-.04,libreE]])if(!libre)plano(q.muro[0],[Q(s,0,0),Q(s,1.95,0),Q(s,1.75,D),Q(s,0,D)],col(q.muro[1]),[0,0,0,1.95,D,1.75,D,0])
 return true
}
const k0=a=>floor(a*3)
// Estrato alto (Santa Bárbara, Santa Ana, Chicó): la casa es la de antejardín, con más blanco, teja y muro
// cerrado; de cuatro pisos en adelante, edificio de ladrillo prensado con terrazas, lobby y jardinera.
// Las dos hileras de casas blancas de las calles 131 y 132 en Bella Suiza: muro blanco al andén, teja y chimenea de ladrillo.
const blancas46=([x,z])=>x>540&&x<705&&z<-4300&&z>-4445&&(x-540)*.45+(z+4445)*.9>4
function vestirAlta(q,a){
 q.comercio=0;vestir(q,a);const m=q.me,{pisos}=a // Aquí el comercio va en locales propios, no en el garaje de la casa.
 if(pisos>3){
  const l=['me_ladrillo',de(m[3],['#ffe9d2','#ffdcbc','#f4d3b6','#fff0dc','#eac4a6'])],w=['panete',de(m[4],['#e4e1d8','#dcd7ca','#cfcdc6'])]
  Object.assign(q,{tipo:'bloque',edificio:m[0]<.72?'ladrillo':m[0]<.88?'mixto':'blanco',techo:'plancha',alerito:false,inclinado:false,vuelo:0,placa:'ninguna',comercio:0,zocalo:null})
  q.alto=q.bajo=q.edificio==='blanco'?w:l;q.muro=q.alto;q.franja=q.edificio==='ladrillo'?w:l
  q.baranda=elegir(m[5],[['muro',5],['reja',3],['vidrio',3]]);q.marco=de(m[6],['me_u3','me_u1','me_u4','me_u3']);q.forma=elegir(m[1],[['vanos',4],['cinta',3],['cuerpos',3]]);return
 }
 if(q.tipo==='bodega'&&!q.hilera)return
 if(blancas46(a.predio[3][0])){q.alto=q.bajo=q.muro=['panete',de(m[3],['#ece9e0','#f0ede5'])];q.acento='panete';q.muroJardin='igual';if(pisos>1)q.cierre=m[9]<.8?'cerrado':'reja';q.techoCierre='teja';q.sucio=.95;q.uso=1;return}
 // Casa blanca, o de ladrillo prensado; la segunda planta nunca lleva colores de barrio popular.
 const w=['panete',de(m[3],['#ece9e0','#e8e3d6','#f0ede5','#e3dccb'])],l=['me_ladrillo','#ffe6cc'],t=m[0]
 if(t<.5)q.alto=q.bajo=w;else if(t<.74)q.alto=q.bajo=l;else if(t<.9){q.alto=w;q.bajo=l}else{q.alto=l;q.bajo=w}
 q.muro=m[2]<.6?q.alto:w;q.sucio=.92+m[7]*.06;q.uso=1
}
function edificio(c){
 const {n,q,i,L,P,x,z,u,v,pisos,piso,techo,principal,altura,cara,poner,losa,plano,col,lejos,andenEn}=c,m=q.me,D=q.jardin?.get(i)??0,[a0,a1]=q.puntas?.get(i)??[0,L]
 const blanco=col('#ffffff'),crudo=col('#d9d4c9'),ladrillo=col(q.alto[1]),franja=col(q.franja[1]),Y=k=>.16+2.72+(k-1)*2.5
 const Q=(s,y,o)=>{const X=x+u*s+v*o,Z=z+v*s-u*o;return [X,altura(X,Z)+y,Z]}
 const vanos=max(1,round(L/4.3)),g=L/vanos,par=floor(m[8]*2)
 if(!n){for(let k=1;k<pisos;k++)for(let j=0;j<vanos;j+=2)poner(q.marco,min(L-1,(j+.5)*g),Y(k)+.5,lejos,min(5,g*1.1),1.6);return true}
 // Losas de entrepiso a la vista, y remate con alfajía.
 if(n===2)for(let k=1;k<pisos;k++)cara('cemento',q.edificio==='ladrillo'?crudo:franja,0,L,Y(k)-.14,Y(k)+.1,.03)
 const cuerpo=j=>q.forma==='cuerpos'&&L>7&&g>3&&(j+par)%2===1
 // Ventana corrida de lado a lado, como en Colina.
 if(q.forma==='cinta')for(let k=1;k<pisos;k++){
  const c=max(1,round((L-.9)/3)),w=(L-.9)/c;for(let j=0;j<c;j++)poner((j+k)%4===3?'me_u2':q.marco,.45+(j+.5)*w,Y(k)+.72,lejos,w,1.5)
  if(n===2)cara('cemento',crudo,.35,L-.35,Y(k)+.62,Y(k)+.72,.08)
 }
 // Cuerpos salientes que suben desde el segundo piso, como en Bella Suiza.
 for(let j=0;j<vanos;j++)if(cuerpo(j)){
  const A=j*g+.3,E=(j+1)*g-.3,o=.62,b0=Y(1)-.16,t=techo+.24,[k,T]=q.edificio==='mixto'?[q.franja[0],franja]:[q.alto[0],ladrillo]
  cara(k,T,A,E,b0,t,o);for(const e of [A,E])plano(k,[P(e,b0,0),P(e,t,0),P(e,t,o),P(e,b0,o)],T,[0,b0,0,t,o,t,o,b0])
  if(n===2){plano('cemento',[P(A,b0,0),P(A,b0,o),P(E,b0,o),P(E,b0,0)],crudo,[A,0,A,o,E,o,E,0]);plano('cemento',[P(A,t,o),P(A,t,0),P(E,t,0),P(E,t,o)],crudo,[A,o,A,0,E,0,E,o])}
  for(let y=1;y<pisos;y++){poner(q.marco,(A+E)/2,Y(y)+.5,o+lejos,E-A-.5,1.7);if(n===2)cara('cemento',crudo,A,E,Y(y)-.12,Y(y)+.04,o+.03)}
 }
 if(q.forma!=='cinta')for(let k=1;k<pisos;k++)for(let j=0;j<vanos;j++){
  if(cuerpo(j))continue
  const s=(j+.5)*g,terraza=principal&&L>7&&g>3&&(vanos<3?j===par%vanos:m[11]<.3?j>0&&j<vanos-1:(j+par)%2===0),W=min(g-.7,terraza?3.3:2.7);if(W<.8)continue
  if(!terraza){poner(W>1.7?q.marco:'me_s1',s,Y(k)+.62,lejos,W,1.55);if(n===2){cara('cemento',crudo,s-W/2-.1,s+W/2+.1,Y(k)+.53,Y(k)+.62,.07);if(q.edificio==='mixto')cara(q.franja[0],franja,s-W/2,s+W/2,Y(k)+.1,Y(k)+.53,.014)}continue}
  // Terraza: puerta-ventana de piso a techo, losa y antepecho.
  const f=1.15,A=s-W/2-.25,E=s+W/2+.25;poner(q.marco,s,Y(k)+.1,lejos,W,2.15);losa(A,E,Y(k)-.12,.2,f,crudo,'cemento')
  if(q.baranda==='muro'){
   const [b,t]=q.edificio==='mixto'?q.franja:q.alto,T=q.edificio==='mixto'?franja:ladrillo,h=Y(k)+.98
   cara(b,T,A,E,Y(k)+.08,h,f);for(const e of [A,E])plano(b,[P(e,Y(k)+.08,0),P(e,h,0),P(e,h,f),P(e,Y(k)+.08,f)],T,[0,0,0,.9,f,.9,f,0])
   if(n===2){losa(A,E,h-.02,.07,f+.03,crudo,'cemento');if((j*3+k*5+floor(m[9]*7))%4<2)poner('bme_m0',s+(k%2?.5:-.5),h-.02,f-.1,1.3,.62)}
  }else if(q.baranda==='reja'||n<2)poner('bme_b0',s,Y(k)+.08,f-.03,E-A,.98)
  else{const t=col('#9fb4b4');cara('solid',t,A,E,Y(k)+.12,Y(k)+.98,f-.03);cara('solid',crudo,A,E,Y(k)+.98,Y(k)+1.04,f-.02)}
 }
 if(n===2)losa(0,L,techo+.2,.12,.08,crudo,'cemento')
 // --- Primer piso: rampa del parqueadero a un lado, lobby de vidrio con marquesina y ventanas altas ---
 const y0=.16+andenEn(L/2),lado=m[10]<.5,en=s=>lado?s:L-s;let libre=.5;const pasos=[]
 if(principal&&L>8){
  const w=min(5.4,L*.36);for(const k of [0,1])poner('me_g6',en(libre+w*(k+.5)/2),y0-.05,lejos,w/2,2.35);pasos.push([en(libre+w/2),w]);libre+=w+.7
  const h=min(3.6,L-libre-.4);if(h>1.8){const s=en(libre+h/2);{const [k,T]=q.edificio==='blanco'?['me_ladrillo',col('#ffe9d2')]:['panete',col('#e2ded4')];cara(k,T,s-h/2-.35,s+h/2+.35,y0-.3,Y(1)-.16,.012)}poner(q.marco,s,y0,lejos,h,2.4);poner('me_p3',s,y0,lejos+.02,1.3,2.2);losa(s-h/2-.3,s+h/2+.3,y0+2.42,.16,min(1.7,max(.7,D*.6)),crudo,'cemento');pasos.push([s,1.8]);libre+=h+.6}
 }else libre=.3
 for(let t=libre,c=max(1,round((L-libre)/3.2)),w=(L-libre)/c,k=0;k<c;k++){if(w<1.3)break;poner('me_u2',en(t+(k+.5)*w),y0+1.05,lejos,min(2.4,w-.6),1.05)}
 if(D<.9)return true
 // Jardinera de ladrillo y seto, con los pasos de carro y de peatón en adoquín.
 const huecos=pasos.map(([s,w])=>[s-w/2-.15,s+w/2+.15]).sort((a,e)=>a[0]-e[0]),verdes=[];let t=0;for(const [a,e] of huecos){if(a-t>.4)verdes.push([t,a]);t=e}if(L-t>.4)verdes.push([t,L])
 const piso_=(a,e,k,t)=>{const A=a<=.01?a0:a,E=e>=L-.01?a1:e;plano(k,[Q(A,SUELO,D),Q(a,SUELO,0),Q(e,SUELO,0),Q(E,SUELO,D)],t,[A,D,a,0,e,0,E,D])}
 for(const [a,e] of huecos)piso_(max(0,a),min(L,e),'tablon',col('#e4e0d8'))
 for(const [a,e] of verdes){
  piso_(a,e,'me_pasto',blanco);if(n<2)continue
  const A=a<=.01?max(a,a0):a,E=e>=L-.01?min(e,a1):e,f=D-.06,h=SUELO+.55
  plano('me_ladrillo',[Q(A,-.2,f),Q(A,h,f),Q(E,h,f),Q(E,-.2,f)],ladrillo,[-A,-.2,-A,h,-E,h,-E,-.2]);plano('cemento',[Q(A,h,f+.02),Q(A,h,f-.3),Q(E,h,f-.3),Q(E,h,f+.02)],crudo,[A,0,A,.3,E,.3,E,0])
  if(D>1.2){const s=col('#8f9a86'),H=h+.5,o=f-.32,r=o-.55;plano('me_seto',[Q(A,SUELO,o),Q(A,H,o),Q(E,H,o),Q(E,SUELO,o)],[s,blanco,blanco,s],[A,0,A,H,E,H,E,0]);plano('me_seto',[Q(A,H,o),Q(A,H,r),Q(E,H,r),Q(E,H,o)],blanco,[A,0,A,.55,E,.55,E,0])}
 }
 return true
}
const frenteAlta=c=>c.q.edificio?edificio(c):frente(c)
// Recorta un polígono (s, fondo) por una función lineal: se queda con g>=0.
function recorte(r,g){
 const o=[];for(let i=0,N=r.length;i<N;i++){const a=r[i],e=r[(i+1)%N],p=g(a),q=g(e);if(p>=0)o.push(a);if(p>=0!==q>=0){const t=p/(p-q);o.push([a[0]+(e[0]-a[0])*t,a[1]+(e[1]-a[1])*t])}}
 return o
}
const tope=w=>w?.16+2.72+(max(1,round(w[1]))-1)*2.5:-9
// Techo inclinado sobre la huella real: dos aguas al frente, a un lado o una sola agua, con alero y culatas.
// El fondo del lote, detrás de los primeros nueve metros, queda en cubierta plana como en la manzana real.
function casa({b,n,T,q,ring,frentes,principal,pisos,piso,techo,col,plano,altura,vecino,id}){
 if(!q.inclinado||principal<0)return
 const N=ring.length,[x,z]=ring[principal],[X,Z]=ring[(principal+1)%N],L=hypot(X-x,Z-z),u=(X-x)/L,v=(Z-z)/L,vuelo=q.vuelo||0
 const r=ring.map(([a,c])=>[(a-x)*u+(c-z)*v,(c-z)*u-(a-x)*v]);let f0=1e9,f1=-1e9,s0=1e9,s1=-1e9
 for(const [s,d] of r){f0=min(f0,d);f1=max(f1,d);s0=min(s0,s);s1=max(s1,s)}
 f0-=vuelo;const largo=f1-f0,ancho=s1-s0;let F=largo<9.5?largo:8,forma=q.inclinado
 if(forma==='lateral'&&(ancho>10||ancho<4.5||s0<-.6||s1>L+.6||f0<-vuelo-.25))forma='dos';if(forma==='una'&&largo<5)forma='dos'
 const p=forma==='lateral'?.44:forma==='una'?.3:.46,medio=(s0+s1)/2,m=forma==='una'?min(6,F):F/2;if(forma==='una')F=m
 const alto=forma==='lateral'?(s,t)=>t>F+1e-4?0:p*min(s-s0,s1-s):forma==='una'?(s,t)=>t>F+1e-4?0:p*t:(s,t)=>t>F+1e-4?0:p*min(t,F-t)
 const y0=piso+techo+(q.alerito?.02:.3),R=r.map(([s,d])=>[s,d-f0]),W=(s,t,h)=>{const d=t+f0;return [x+u*s-v*d,y0+h,z+v*s+u*d]},c=col(q.techo==='eternit'?q.lona:q.tonoTecho)
 const agua=(cortes,h,m,c,uv)=>{
  let g=R;for(const k of cortes)g=recorte(g,k);if(g.length<3)return
  for(const t of T.ShapeUtils.triangulateShape(g.map(e=>new T.Vector2(...e)),[])){
   const e=t.map(i=>g[i]);if((e[1][0]-e[0][0])*(e[2][1]-e[0][1])-(e[1][1]-e[0][1])*(e[2][0]-e[0][0])>0)e.reverse()
   plano(m,e.map(([s,t])=>W(s,t,h(s,t))),c,e.flatMap(uv))
  }
 }
 const abajo=([s,t])=>[s,t],cruzado=([s,t])=>[t,s]
 if(forma==='lateral'){agua([e=>F-e[1],e=>medio-e[0]],s=>p*(s-s0),q.techo,c,cruzado);agua([e=>F-e[1],e=>e[0]-medio],s=>p*(s1-s),q.techo,c,cruzado)}
 else{agua([e=>m-e[1]],(s,t)=>p*t,q.techo,c,abajo);if(forma==='dos')agua([e=>F-e[1],e=>e[1]-m],(s,t)=>p*(F-t),q.techo,c,abajo)}
 if(F<largo-.05)agua([e=>e[1]-F],()=>0,q.me[2]<.5?'eternit':'plancha',col('#d8d4cc'),abajo)
 // Culatas: el pedazo de muro entre el techo plano y la teja.
 const M=col(q.muro[1]),A=col(q.alto[1])
 for(let i=0;i<N;i++){
  const a=R[i],e=R[(i+1)%N],frente=frentes.includes(i),k=[0,1];if(!n&&!frente){const [p,w]=ring[i],[g,h]=ring[(i+1)%N],l=hypot(g-p,h-w);if(l<2||tope(vecino((p+g)/2+(h-w)/l*.35,(w+h)/2-(g-p)/l*.35,id))>=techo)continue}
  for(const g of [e=>e[1]-m,e=>e[1]-F,e=>e[0]-medio]){const p=g(a),q=g(e);if(p*q<0)k.push(p/(p-q))}
  k.sort((a,e)=>a-e)
  for(let j=1;j<k.length;j++){
   if(k[j]-k[j-1]<.004)continue
   const g=t=>[a[0]+(e[0]-a[0])*t,a[1]+(e[1]-a[1])*t],w=.001,A0=g(k[j-1]+w),A1=g(k[j]-w),h0=alto(...A0),h1=alto(...A1);if(max(h0,h1)<.09)continue
   const o=frente&&i===principal?vuelo:-.03,l=hypot(e[0]-a[0],e[1]-a[1]),U=(e[0]-a[0])/l,V=(e[1]-a[1])/l,S=([s,t],h)=>W(s+V*o,t-U*o,h),[mat,tono]=frente?[q.alto[0],A]:[q.muro[0],M],B=k[j-1]*l,E=k[j]*l,d=-.05
   plano(mat,[S(A0,d),S(A0,h0),S(A1,h1),S(A1,d)],tono,[-B,techo,-B,techo+h0,-E,techo+h1,-E,techo])
  }
 }
 // Muro del fondo donde la teja termina en alto.
 if(n&&F<largo-.05&&forma!=='dos'){
  if(forma==='una'){
   const k=[];for(let i=0;i<N;i++){const a=R[i],e=R[(i+1)%N];if(a[1]<F!==e[1]<F)k.push(a[0]+(e[0]-a[0])*(F-a[1])/(e[1]-a[1]))}
   k.sort((a,e)=>a-e);for(let j=1;j<k.length;j+=2){const [a,e]=[k[j-1],k[j]];plano(q.muro[0],[W(a,F,-.05),W(a,F,p*F),W(e,F,p*F),W(e,F,-.05)],M,[a,0,a,p*F,e,p*F,e,0])}
  }
  else plano(q.muro[0],[W(s0,F,0),W(medio,F,p*ancho/2),W(s1,F,0),W(s1,F,-.02)],M,[0,0,ancho/2,p*ancho/2,ancho,0,ancho,0])
 }
 if(q.alerito){
  // Alero con su tapa blanca o de madera y la sombra debajo.
  const g=min(.62,1.2-vuelo),tapa=col(q.me[4]<.6?'#dedbd2':'#5a4536'),sombra=col('#8d857a')
  if(forma==='lateral'){
   const h=p*ancho/2,f=-g,k=vuelo&&0;for(const [a,e,A,E] of [[s0-.05,medio,0,h],[medio,s1+.05,h,0]]){
    plano(q.techo,[W(a,f,A),W(a,k,A),W(e,k,E),W(e,f,E)],c,[f,a,0,a,0,e,f,e])
    if(n){b.face('solid',[W(a,f,A-.17),W(a,f,A+.03),W(e,f,E+.03),W(e,f,E-.17)],tapa);if(n===2)b.face('solid',[W(a,f,A-.1),W(e,f,E-.1),W(e,k,E-.1),W(a,k,A-.1)],sombra)}
   }
  }else for(const i of frentes){
   const a=R[i],e=R[(i+1)%N];if(max(a[1],e[1])>vuelo+.45||abs(a[0]-e[0])<1)continue
   const s=min(a[0],e[0])-.04,E=max(a[0],e[0])+.04,t=min(a[1],e[1])-(i===principal?vuelo:0),f=t-g,h=k=>p*k
   plano(q.techo,[W(s,f,h(f)),W(s,t,h(t)),W(E,t,h(t)),W(E,f,h(f))],c,[s,f,s,t,E,t,E,f])
   if(n)b.face('solid',[W(s,f,h(f)-.17),W(s,f,h(f)+.03),W(E,f,h(f)+.03),W(E,f,h(f)-.17)],tapa)
   if(n===2)b.face('solid',[W(s,f,h(f)-.1),W(E,f,h(f)-.1),W(E,t+.02,-.02),W(s,t+.02,-.02)],sombra)
  }
 }
 // Chimenea: asoma por encima de la cumbrera.
 if(n===2&&q.me[16]<q.B.chimenea&&ancho>5){
  const s=q.me[11]<.5?s0+.75:s1-.75,t=min(F-1,m*1.15),P=[s,t];if(!dentro(R,P))return true
  const h=alto(s,t),H=(forma==='lateral'?p*ancho/2:p*m)+.75,a=.36,e=.26,[mat,tono]=q.me[4]<.5?['me_ladrillo',col('#ffffff')]:[q.muro[0],M],K=[[-a,-e],[a,-e],[a,e],[-a,e]]
  for(let k=0;k<4;k++){const [A,B]=K[k],[C,D]=K[(k+1)%4],l=k%2?2*e:2*a;plano(mat,[W(s+A,t+B,h-.4),W(s+A,t+B,H),W(s+C,t+D,H),W(s+C,t+D,h-.4)],tono,[0,0,0,H-h,l,H-h,l,0])}
  const k=.08;b.face('solid',[W(s-a-k,t-e-k,H),W(s-a-k,t+e+k,H),W(s+a+k,t+e+k,H),W(s+a+k,t-e-k,H)],col('#77736b'));b.face('solid',[W(s-a-k,t-e-k,H-.1),W(s-a-k,t-e-k,H),W(s+a+k,t-e-k,H),W(s+a+k,t-e-k,H-.1)],col('#8c877d'))
 }
 return true
}
function dentro(r,[x,y]){let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,c]=r[i],[e,g]=r[j];if((c>y)!==(g>y)&&x<(e-a)*(y-c)/(g-c)+a)s=!s}return s}
const base={...popular,familia:'-media',grafiti:.04,vestir,frente,casa,fijas:{'Calle 138 Bis, interior sur':'adoquin','Calle 138 Bis, interior alta':'adoquin','Calle 138 Bis, interior baja':'adoquin'},franjas:null,avisos:null,acometidas:false,
 viejas:'panete',claros:['#dedcd4','#d6d3ca','#cfcabc','#c3c3c0','#b4b6b7','#d2c5ab','#e0ded8','#c9bfa8'],vivos:['#a0604f','#8f979e','#b59a6e','#84907f','#a9786a'],parteViva:.13,
 pintado:['#dedbd2','#d6d1c4','#cfc7b2'],
 medianeras:[['panete',6],['tolete',3],['me_ladrillo',2],['cemento',1]],
 puertas:['me_p0','me_p1','me_p2','me_p3'],garajes:['me_g0','me_g2','me_g3','me_g4','me_g6','me_g1'],rejas:['me_v0','me_v1'],ventanales:['me_u0','me_u1','me_u2','me_u3','me_u4','me_u0'],ventanas:['me_s0','me_s1'],
 placas:[['blanca',5],['muro',4]],recercos:{parte:0,colores:['#e6e0d2']},bloques:[['me_ladrillo',5],['tolete',2],['panete',3]],alero:1,
 formas:[['dos',6],['una',3],['lateral',1]],tejas:[['teja',6],['eternit',3],['me_tejaRoja',2]],voladizo:.5,panel:.42,chimenea:.4,
 hileras:[['me_ladrillo',5],['panete',4],['tolete',2]],acentos:[['me_ladrillo',5],['laja',2],['me_piedra',1.5],['me_muneca',1.5],['tableta',1]],
 calzadas:{local:[[null,7],['asfaltoViejo',3]],principal:[[null,1]]},andenes:[['me_verde',5],['anden',4],['me_cinta',1.5],['tablon',.8]]}
// La 122 entre la 15 y la 19, y la Carrera 19 de la 116 a la 127: metros al eje de la vía.
const ejes53=[[[-1010,-2566],[-603,-2690],[-509,-2717],[-425,-2749],[-255,-2818]],[[-826,-2257],[-866,-2381],[-898,-2481],[-936,-2598],[-992,-2800],[-1030,-2920],[-1062,-2990]]]
export const comercioSantaBarbara=(x,z)=>ejes53.some((l,i)=>l.some(([a,c],k)=>{if(!k)return false;const [e,g]=l[k-1],u=a-e,v=c-g,t=max(0,min(1,((x-e)*u+(z-g)*v)/(u*u+v*v)));return hypot(x-e-u*t,z-g-v*t)<(i?20:13)}))?'adoquin':null
export const recetas={
 // Santa Bárbara, Santa Ana y Chicó: casas blancas o de ladrillo con teja, muro y portón de madera, y edificios de ladrillo.
 mediaAlta:{...base,jardin:true,vestir:vestirAlta,frente:frenteAlta,grafiti:0,acabados:{1:[['panete',1]],2:[['panete',3],['me_ladrillo',2]],3:[['panete',3],['me_ladrillo',2]]},
  parteViva:0,claros:['#ece9e0','#e8e3d6','#e3dccb'],medianeras:[['panete',5],['me_ladrillo',4]],
  garajes:['me_g2','me_g4','me_g2','me_g6','me_g0','me_g4'],puertas:['me_p0','me_p2','me_p0','me_p3'],rejas:['me_v1','me_v1','me_v0'],ventanales:['me_u1','me_u3','me_u0','me_u1'],
  tejas:[['teja',8],['me_tejaRoja',2]],formas:[['dos',7],['lateral',2],['una',1]],chimenea:.62,voladizo:.4,panel:.12,acentos:[['me_ladrillo',4],['me_piedra',3],['me_muneca',2]],
  jardines:[['cerrado',58],['reja',22],['abierto',20]],muretes:[['igual',5],['panete',5],['me_ladrillo',3]],
  calzadas:{local:[[null,1]],principal:[[null,1]]},andenes:[['me_verde',9],['tablon',1.5],['anden',1.5]]},
 // Las cuadras de oficinas y locales de Chicó y La Cabrera: lo mismo, pero con plazoleta en vez de pasto y su andén actual.
 get mediaChico(){return {...this.mediaAlta,jardin:false,andenes:null}},
 // La Cabrera: andén de adoquín de ladrillo por cuadra entera, o losa con franja verde, y jardín en vez de baldosa.
 get mediaCabrera(){return {...this.mediaAlta,tramoAnden:75,andenes:[['adoquin',6],['me_verde',5],['me_cinta',1.5]]}},
 // Santa Ana Oriental: andén de losa con franja verde o con cintas de ladrillo, por cuadra entera, y algo de adoquín.
 get mediaSantaAna(){return {...this.mediaAlta,tramoAnden:75,andenes:[['me_verde',6],['me_cinta',5],['adoquin',1.5]]}},
 // Santa Bárbara Occidental: losa con franja verde, y adoquín de ladrillo en la 122 y en la Carrera 19.
 get mediaSantaBarbara(){return {...this.mediaAlta,tramoAnden:75,andenes:[['me_verde',7],['me_cinta',2],['adoquin',1.5],['anden',1.5]],andenFijo:comercioSantaBarbara}},
 get mediaSantaBarbaraLigera(){return {...this.mediaSantaBarbara,mediaLisa:true}},
 // Niza: andén de losa con franja de pasto ancha en todas las cuadras.
 get mediaNiza(){return {...this.mediaAlta,tramoAnden:75,andenes:[['me_verde',1]]}},
 // Modelia, Normandía, Los Andes y Prado Pinzón: pañete blanco o gris y ladrillo limpio, pasto y matas al frente.
 mediaModelia:{...base,acabados:{1:[['panete',5],['pelado',2],['tolete',2]],2:[['panete',36],['me_ladrillo',20],['tolete',12],['graniplast',8],['pintado',4],['me_muneca',4],['me_piedra',3]],3:[['panete',34],['me_ladrillo',24],['tolete',10],['graniplast',7],['me_muneca',5],['me_piedra',5],['laja',2]]},
  jardines:[['abierto',38],['reja',38],['cerrado',24]],muretes:[['igual',5],['panete',3],['me_ladrillo',3],['me_muneca',2]]},
 // Mandalay e Hipotecho: casas en serie, murete de ladrillo con reja blanca, teja roja y franja de pasto en el andén.
 mediaMandalay:{...base,acabados:{1:[['panete',4],['pelado',2],['tolete',3]],2:[['panete',40],['me_ladrillo',26],['tolete',14],['graniplast',8],['pintado',4]],3:[['panete',38],['me_ladrillo',28],['tolete',12],['graniplast',8],['me_piedra',3]]},
  tejas:[['me_tejaRoja',6],['teja',4],['eternit',2]],formas:[['dos',4],['una',5],['lateral',1]],voladizo:.25,chimenea:.2,
  garajes:['me_g0','me_g0','me_g5','me_g3','me_g2'],jardines:[['abierto',14],['reja',50],['cerrado',36]],muretes:[['me_ladrillo',7],['igual',2],['panete',2]],
  andenes:[['me_verde',8],['anden',4],['tablon',.6]]},
 // Ciudad Jardín Sur y Ciudad Berna: el antejardín ya es garaje techado, portón negro con vidrio y piedra amarilla.
 mediaJardin:{...base,claros:['#d8cfb8','#cbbf9f','#d9d5c9','#c8bda6','#bdb8ac','#d2c39f'],acabados:{1:[['panete',4],['pelado',3],['tolete',2]],2:[['panete',26],['me_piedra',18],['me_ladrillo',16],['tolete',10],['graniplast',12],['me_muneca',5],['pintado',4]],3:[['me_piedra',26],['panete',22],['me_ladrillo',18],['tolete',8],['graniplast',8],['laja',4]]},
  parteViva:.2,formas:[['dos',5],['una',4],['lateral',2]],tejas:[['eternit',5],['teja',3],['me_tejaRoja',4]],chimenea:.1,voladizo:.4,panel:.3,
  garajes:['me_g1','me_g1','me_g0','me_g5','me_g3','me_g1'],puertas:['me_p3','me_p0','me_p1'],jardines:[['abierto',6],['reja',28],['cerrado',66]],muretes:[['igual',3],['panete',3],['me_piedra',3],['laja',2],['me_ladrillo',2]],
  andenes:[['anden',6],['tablon',2.5],['me_verde',1.6],['cemento',2],['damero',.6]]}
}
