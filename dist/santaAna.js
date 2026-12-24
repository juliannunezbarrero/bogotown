// Santa Ana Oriental, de la Séptima al cerro y del Río Molinos a la Calle 112: casas con jardín sobre la loma,
// con su cubierta real (teja o placa), muros, setos, portones, porterías, separadores de la 109 y árboles.
// Fichas y trazos: source/santaAna/datos.py.
// Los edificios los arma laCabrera.js y las láminas y pieles son las de la familia media: ningún material nuevo.
// El detalle hundido va sólo en frentes a la calle; costados, media distancia y lejos, en una pieza.
import {casas,edificios,cierres,separadores,arboles} from './santaAnaDatos.js'
import {edificio} from './laCabrera.js'
import {piezas} from './casasPiezas.js'
import {pieles} from './casasPieles.js'
import {hayLamina} from './casasPopulares.js'
const {hypot,max,min,round,floor,abs,atan2,ceil}=Math
const PISO=2.85,PEND=.42,L4=[0,0,0,1,1,1,1,0]
export const celdasSantaAna=[...new Set([casas,edificios,cierres,arboles].flatMap(Object.keys))]
// Si las láminas del barrio no llegaron, el predio se queda con el generador común.
export const sustituye=(id,celda)=>!!(casas[celda]?.[id]||edificios[celda]?.[id])&&hayLamina('-media')
function dentro(r,x,z){let s=false;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2){const a=r[i],c=r[i+1],e=r[j],g=r[j+1];if((c>z)!==(g>z)&&x<(e-a)*(z-c)/(g-c)+a)s=!s}return s}
// Lo pregunta ciudad.js: el andén que cae en un separador de la 109 es pasto.
export const separadorVerde=(x,z)=>x>1170&&x<2070&&z>-2160&&z<-1920&&separadores.some(r=>dentro(r,x,z))
export function arboladoOnce(id,d){
 for(const a of arboles[id]??[])if(!d[3].some(([x,z])=>(x-a[0])**2+(z-a[1])**2<9))d[3].push([...a])
 // Las jardineras de retiro que trae el mapa (jardines.js) quedaban atravesadas en los portones.
 const [i,j]=id.split('_').map(Number),l=cierres[id]
 if(l&&d[8]?.length)d[8]=d[8].filter(([a,c,dx,dz])=>{
  const x=i*256+(a+dx/2)*.01,z=j*256-115+(c+dz/2)*.01
  return !l.some(([,,,A,B,C,D])=>{const u=C-A,v=D-B,t=max(0,min(1,((x-A)*u+(z-B)*v)/(u*u+v*v)));return hypot(x-A-u*t,z-B-v*t)<5})
 })
}
// Portería del barrio en la Diagonal 108 con Carrera 1: caseta y talanquera levantada.
const porteria=[1785.5,-1838,-1829.6]
const alto={adoquin:0,muro:2.45,teja:2.3,reja:1.75,seto:.5,piedra:1.55,mixto:.95,listones:2.35,abierto:.5}
// La casa choca con su huella del catastro; aquí, los cierres. El que es abierto deja pasar por el adoquín.
export function murosInstitucionales(id,rect){
 if(id==='7_-7')rect(porteria[0],porteria[2],2.4,2.4,0,0,false)
 for(const [z,,,x,y,X,Y,porton,s] of cierres[id]??[]){
  const L=hypot(X-x,Y-y),u=(X-x)/L,v=(Y-y)/L,pon=(a,e)=>{if(e-a>.3)rect(x+u*(a+e)/2,y+v*(a+e)/2,e-a,.3,atan2(v,u),0,false)}
  if(z==='adoquin')continue
  if(z!=='abierto')pon(0,L);else if(porton){const w=ancho(L);pon(0,min(L,max(0,s-w/2)));pon(max(0,min(L,s+w/2)),L)}
 }
}
const ancho=L=>min(5.4,L*.6)
const lados=r=>{const o=[];for(let i=0;i<r.length;i+=2){const x=r[i],z=r[i+1],X=r[(i+2)%r.length],Z=r[(i+3)%r.length],L=hypot(X-x,Z-z)||1;o.push({x,z,u:(X-x)/L,v:(Z-z)/L,L,i:i/2})}return o}
const semillaDe=id=>{let s=Math.imul(id|0,0x9e3779b1)>>>0;return()=>{s=s+0x6d2b79f5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
// Material de muro -> piel y tono.
const muros={panete:['panete'],ladrillo:['me_ladrillo','#ffe0c0'],arena:['me_ladrillo','#ffffd8'],piedra:['me_piedra','#ffffff'],cemento:['cemento']}
const cubiertas=['#e4e2da','#a3a39d','#4a4c4e','#7f9468']
// Piel sin espejo: u corre al revés de s, porque visto desde la calle s crece hacia la izquierda.
const uvDe=(m,p)=>{const [k,E]=pieles[m];return p.map((v,i)=>i%2?v/E:k*128+64+v/E)}
const hoja=m=>'pielPopular'+(pieles[m][2]??'')
function lamina(face,nombre,p,c){const [a,g,e,k,,,f='']=piezas[nombre];face('carpinteria'+f,p,c,[e,1-g,e,1-k,a,1-k,a,1-g])}

function casa(b,n,id,[familia,op,cuerpos],altura,T,mats){
 const r=semillaDe(+id),rgb=c=>new T.Color(c),[MURO,tono]=muros[op.m]??muros.panete,muro=rgb(tono??op.c??'#ece9e0').multiplyScalar(.95+r()*.05)
 const ladrillo=MURO==='me_ladrillo',liso=!ladrillo,sombra=muro.clone().multiplyScalar(.45),claro=rgb('#e2dfd6'),oscuro=rgb('#2c2e30'),madera=rgb(r()<.5?'#5a3b27':'#3b2a20')
 const base=lados(cuerpos[0][2]),q=base[op.f]??base[0],serie=abs(+id)%3,moderna=familia==='moderna'
 const teja=op.t?['plancha',rgb('#5b6266')]:['teja',rgb(['#ffffff','#f3dcd0','#e2c8ba','#ffd9cc','#d9b8a8'][floor(r()*5)])]
 const ventanal=moderna?['me_u3','me_u1','me_u3'][serie]:['me_u1','me_u0','me_u1'][serie],ventana=moderna||serie===1?'me_s1':'me_s0'
 let hondo=1e9,cima=-1e9;for(const l of base){const h=altura(l.x,l.z);hondo=min(hondo,h);cima=max(cima,h)}
 // En la loma la casa se para al nivel de su calle, o sobre un zócalo de un piso, a lo sumo, si el lote sube por detrás.
 const calle0=altura(q.x+q.u*q.L/2,q.z+q.v*q.L/2),piso=min(max(calle0,cima-2.3),max(calle0+3.1,cima-4.3))+.15,suelo=hondo-piso-.35
 const pon=(m,p,c,uv,no)=>b.face(m,p.map(([x,y,z])=>[x,y-altura(x,z),z]),c,uv,no)
 const plano=(m,p,c,uv)=>pon(hoja(m),p,c,uvDe(m,uv))
 let cuarto=floor(r()*50)
 const Y=k=>k*PISO
 function lado({x,z,u,v}){
  const P=(s,y,o=0)=>[x+u*s+v*o,piso+y,z+v*s-u*o]
  const pared=(m,c,s0,o0,s1,o1,l,h)=>{const w=hypot(s1-s0,o1-o0),p=[P(s0,l,o0),P(s0,h,o0),P(s1,h,o1),P(s1,l,o1)];m==='solid'?pon(m,p,c,L4):plano(m,p,c,[-s0,l,-s0,h,-s0-w,h,-s0-w,l])}
  const cara=(m,c,a,e,l,h,o=0)=>pared(m,c,a,o,e,o,l,h)
  const tapa=(c,a,e,y,o0,o1)=>pon('solid',[P(a,y,o1),P(a,y,o0),P(e,y,o0),P(e,y,o1)],c,L4),cielo=(c,a,e,y,o0,o1)=>pon('solid',[P(a,y,o0),P(a,y,o1),P(e,y,o1),P(e,y,o0)],c,L4)
  const cristal=(a,e,l,h,o)=>{const i=cuarto++,k=max(1,round((e-a)/2.6)),c=rgb('#5e737a').multiplyScalar(.8+((cuarto*37)%11)/25);pon('glass',[P(a,l,o),P(a,h,o),P(e,h,o),P(e,l,o)],c,[i+k,-1024,i+k,-1023,i,-1023,i,-1024])}
  const poner=(k,a,e,l,h,o)=>lamina(pon,k,[P(a,l,o),P(a,h,o),P(e,h,o),P(e,l,o)],rgb('#ffffff'))
  const losa=(c,a,e,y,g,o0,o1)=>{cara('solid',c,a,e,y,y+g,o1);tapa(c,a,e,y+g,o0,o1);cielo(sombra,a,e,y,o0,o1);pared('solid',c,a,o0,a,o1,y,y+g);pared('solid',c,e,o1,e,o0,y,y+g)}
  // Ventanas del sombreador de fachadas (edificios.js).
  const lisa=(L,l,h,pisos,abierta)=>{const B=max(1,round(L/3.4)),a=(2+serie)*1024+(abierta?256:512)+128,v=min(15,pisos)*512+((moderna?8:4)+(liso?2:0))*16+.25;pon('urbano',[P(0,l),P(0,h),P(L,h),P(L,l)],muro,[a,v,a,v+min(15,pisos),a+B,v+min(15,pisos),a+B,v])}
  return {P,pared,cara,tapa,cielo,cristal,poner,losa,lisa}
 }
 function placa(ring,y,m,c){
  const p=[];for(let i=0;i<ring.length;i+=2)p.push([ring[i],ring[i+1]])
  for(const t of T.ShapeUtils.triangulateShape(p.map(([x,z])=>new T.Vector2(x,z)),[])){
   const g=t.map(i=>p[i]);if((g[1][0]-g[0][0])*(g[2][1]-g[0][1])-(g[1][1]-g[0][1])*(g[2][0]-g[0][0])>0)g.reverse()
   const w=g.map(([x,z])=>[x,piso+y,z]);if(m==='urbano')pon(m,w,c,[0,-2,0,-2,0,-2]);else plano(m,w,c,g.flatMap(([x,z])=>[x-ring[0],z-ring[1]]))
  }
 }
 // Tejado sobre un rectángulo: dos aguas con culata de muro, o cuatro aguas.
 function tejado([x,z,u,v,a,c],y,cuatro,chimenea){
  const e=n===2?.45:.2,k=min(PEND,2.7/c),h=c*k,Q=(s,t,g)=>[x+u*s-v*t,piso+y+g,z+v*s+u*t],m=cuatro?min(a-.2,c):0,[M,C]=teja,l=hypot(c+e,h+e*k),A=a+(cuatro?e:.18)
  for(const s of [-1,1]){
   const p=[Q(-A*s,-(c+e)*s,-e*k),Q(-(a-m+(cuatro?0:.18))*s,0,h),Q((a-m+(cuatro?0:.18))*s,0,h),Q(A*s,-(c+e)*s,-e*k)];plano(M,p,C,[0,0,A-(a-m),l,A+(a-m),l,2*A,0])
   if(cuatro)plano(M,[Q(A*s,-(c+e)*s,-e*k),Q((a-m)*s,0,h),Q((a-m)*s,0,h-.001),Q(A*s,(c+e)*s,-e*k)],C,[0,0,c+e,l,c+e,l,2*c+2*e,0])
   else plano(MURO,[Q(a*s,-c*s,-.03),Q(a*s,0,h-.03),Q(a*s,0,h-.031),Q(a*s,c*s,-.03)],muro,[0,0,c,h,c,h,2*c,0])
   // Tapa del alero.
   if(n===2)pon('solid',[Q(-A*s,-(c+e)*s,-e*k-.16),Q(-A*s,-(c+e)*s,-e*k+.02),Q(A*s,-(c+e)*s,-e*k+.02),Q(A*s,-(c+e)*s,-e*k-.16)],op.b?madera:claro,L4)
  }
  if(chimenea&&n){
   const p=Q((a-1.1)*(serie?1:-1),c*.45,0),H=h+.9,w=.42
   for(const [f,g,F,G] of [[-w,-w,w,-w],[w,-w,w,w],[w,w,-w,w],[-w,w,-w,-w]]){const q=(i,j,y)=>[p[0]+u*i-v*j,p[1]+y,p[2]+v*i+u*j];plano('me_ladrillo',[q(f,g,0),q(f,g,H),q(F,G,H),q(F,G,0)],ladrillo?muro:rgb('#ffe0c0'),[0,0,0,H,.84,H,.84,0])}
   b.box('solid',claro,p[0],p[1]+H+.08-altura(p[0],p[2]),p[2],1.1,.16,1.1,atan2(v,u))
  }
 }
 cuerpos.forEach(([k0,k1,ring,cod,techos],nivel)=>{
  const ultimo=nivel===cuerpos.length-1||nivel>0,y0=k0?Y(k0)-.02:suelo,y1=Y(k1),pretil=techos?.04:.55
  for(const l of lados(ring)){
   const {L,i}=l,F=cod[i],calle=F>=10,h=lado(l);if(L<.05)continue
   if(n<2){h.lisa(L,y0,y1+pretil,k1-k0,F>=2&&L>2.6);continue}
   // Donde el lote baja, el zócalo es de piedra; si queda un piso entero bajo la casa, ahí va el garaje.
   const caida=k0?0:altura(l.x+l.u*L/2,l.z+l.v*L/2)-piso
   if(caida<-1.2&&F>=2){h.cara(MURO,muro,0,L,-.1,y1+pretil);h.cara('me_piedra',rgb('#ffffff'),0,L,y0,-.1,.06)
    if(calle&&caida<-2.4&&L>4.5){const s=min(L-1.8,L*.35);h.poner('me_g'+[2,6,4][serie],s-1.4,s+1.4,caida+.05,caida+2.3,.09)}}
   else h.cara(MURO,muro,0,L,y0,y1+pretil)
   if(!techos&&F>=2)h.cara(MURO,sombra,L,0,y1,y1+pretil,-.18),h.tapa(claro,0,L,y1+pretil,-.18,.05)
   if(F<2||L<2)continue
   if(!calle){for(let k=k0;k<k1;k++)for(let j=0,m=max(1,floor(L/4.6)),w=L/m;j<m;j++){const s=(j+.5)*w,W=min(2.2,w-1)/2;if(W>.35)h.poner(W>.7?ventanal:ventana,s-W,s+W,Y(k)+.85,Y(k)+2.3,.03)}continue}
   // El detalle no se paga donde nadie lo ve: a más de quince metros del andén o detrás del cierre, el primer piso va simple.
   ;(familia==='hilera'&&L>6.5?hilera:familia==='conjunto'?ciega:moderna?plana:clasica)(h,l,k0,k1,F-10,i===op.f&&!nivel,y1+pretil)
  }
  if(techos){
   placa(ring,y1+.01,n<2?'urbano':'cemento',rgb('#b89a8a'));const mayor=max(...techos.map(t=>t[4]*t[5]))
   techos.forEach((t,j)=>tejado(t,y1+.03,familia==='teja'&&(+id+j)%5<2,familia!=='teja'?!j:!j&&ultimo&&serie<2&&t[4]*t[5]===mayor))
  }else{
   const m=op.k===3&&n===2?'me_pasto':n<2?'urbano':'cemento';placa(ring,y1+.02,m,rgb(m==='me_pasto'?'#ffffff':cubiertas[op.k??0]))
   // Claraboya y cuarto de tanque: lo que rompe la placa desde el aire.
   if(n===2&&ultimo){let X=0,Z=0;const N=ring.length/2;for(let i=0;i<ring.length;i+=2){X+=ring[i]/N;Z+=ring[i+1]/N}
    if(dentro(ring,X,Z)&&dentro(ring,X+2,Z+2)&&dentro(ring,X-2,Z-2)){const g=atan2(q.v,q.u),y=piso+y1-altura(X,Z);if(serie)b.box('solid',rgb('#8fa3ab'),X,y+.25,Z,2.4,.5,1.3,g);else b.box('solid',muro,X,y+.8,Z,2.6,1.6,2.2,g)}}
  }
 })
 // Ventanas con marco y alféizar; balcón de madera o reja en el segundo piso.
 function clasica(h,{L,x,z,u,v},k0,k1,D,pral,tope){
  const c=max(1,round(L/3.9)),g=L/c,puerta=pral&&!k0?floor(r()*c):-1,balcon=k1>1&&(op.b||r()<.4)?floor(r()*c):-1
  for(let k=k0;k<k1;k++)for(let j=0;j<c;j++){
   const s=(j+.5)*g,W=min(k?2.4:2.1,g-1)/2;if(W<.4)continue
   if(!k&&j===puerta){h.poner('me_p'+(serie*2%3),s-.65,s+.65,.05,2.2,.04);h.losa(claro,s-1.1,s+1.1,2.5,.14,0,min(1.1,max(.4,D-.3)));continue}
   if(k&&j===balcon&&D>1.4){
    const y=Y(k),f=1.1,A=max(.1,s-W-.6),E=min(L-.1,s+W+.6);h.poner('me_u3',s-W,s+W,y+.05,y+2.25,.04);h.losa(op.b?madera:claro,A,E,y-.16,.18,0,f);lamina(pon,'bme_b0',[h.P(A,y+.02,f-.04),h.P(A,y+.98,f-.04),h.P(E,y+.98,f-.04),h.P(E,y+.02,f-.04)],op.b?madera:rgb('#ffffff'))
    if(op.b){for(const a of [A+.07,E-.07])h.cara('solid',madera,a-.07,a+.07,y+.02,tope-.1,f-.03);h.cara('solid',madera,A,E,tope-.28,tope-.08,f-.02)}
    continue
   }
   const l=Y(k)+.85,H=Y(k)+2.3;h.poner(W>.8?ventanal:ventana,s-W,s+W,l,H,.03)
   h.cara('solid',ladrillo?rgb('#c98f6c'):claro,s-W-.12,s+W+.12,l-.12,l,.09);h.tapa(claro,s-W-.12,s+W+.12,l,0,.09)
  }
 }
 // Machones, ventanal hundido y losa volada.
 function plana(h,{L},k0,k1,D,pral,tope){
  const c=max(1,round(L/4.4)),g=L/c,s0=min(.24,max(.08,D-.1)),puerta=pral&&!k0?floor(r()*c):-1,solido=c>2?floor(r()*c):-1
  for(let k=k0;k<k1;k++){
   const y=Y(k)
   for(let j=0;j<c;j++){
    const a=j*g+.3,e=(j+1)*g-.3;if(e-a<.8)continue
    if(!k&&j===puerta){h.cara('solid',madera,a,e,.05,2.45,.02);h.poner('me_p'+(serie?3:2),(a+e)/2-.65,(a+e)/2+.65,.05,2.3,.05);h.losa(claro,a-.2,e+.2,2.55,.16,0,min(1.5,max(.5,D-.3)));continue}
    if(j===solido){if(op.q&&k===k1-1)h.cara('solid',madera,a,e,y+.3,y+2.6,.03);h.cristal((a+e)/2-.45,(a+e)/2+.45,y+1.1,y+2.3,.05);continue}
    const l=k&&(j+serie)%2?y+.12:y+.7,H=y+2.45;h.cara('solid',oscuro,a-.07,e+.07,l-.07,H+.07,.02);h.cristal(a,e,l,H,.04)
    if(l<y+.5&&D>.6){h.losa(claro,a-.25,e+.25,y-.1,.16,0,min(1.1,D-.2));lamina(pon,'bme_b0',[h.P(a-.2,y+.06,min(1.05,D-.25)),h.P(a-.2,y+1,min(1.05,D-.25)),h.P(e+.2,y+1,min(1.05,D-.25)),h.P(e+.2,y+.06,min(1.05,D-.25))],rgb('#ffffff'))}
   }
  }
  if(op.m==='panete')for(let j=0;j<=c;j++){const s=min(L-.15,max(.15,j*g));h.cara('panete',muro,s-.15,s+.15,k0?Y(k0):suelo,tope,s0);h.pared('solid',sombra,s-.15,0,s-.15,s0,k0?Y(k0):suelo,tope);h.pared('solid',sombra,s+.15,s0,s+.15,0,k0?Y(k0):suelo,tope)}
  h.losa(claro,-.05,L+.05,tope-.26,.3,0,s0+.12)
 }
 // Carrera 5A # 108A-55: cada casa con su culata de vitral, garaje blanco y chimenea al frente.
 function hilera(h,{L},k0,k1,D,pral,tope){
  const c=max(1,round(L/8.2)),g=L/c
  for(let j=0;j<c;j++){
   const a=j*g,m=a+g*.69,w=g*.27,alero=.14
   h.poner('me_g0',a+.2,a+2.75,.05,2.35,.04);h.poner('me_p0',m-.65,m+.65,.05,2.2,.04)
   for(let k=1;k<k1;k++){h.poner('me_u3',a+.45,a+2.45,Y(k)+.7,Y(k)+2.2,.04);if(k<k1-1)h.poner('me_u3',m-w+.2,m+w-.2,Y(k)+.7,Y(k)+2.2,.04)}
   const y=Y(max(1,k1-1))+.35,p=h.P
   h.cristal(m-w+.15,m+w-.15,y,tope-.3,.12);h.cara('solid',oscuro,m-w,m+w,y-.12,y,.14)
   pon('glass',[p(m-w+.15,tope-.3,.12),p(m,tope+1,.12),p(m,tope+.999,.12),p(m+w-.15,tope-.3,.12)],rgb('#6d6354'),[j+2,-1024,j+1,-1023,j+1,-1023,j,-1024])
   for(const s of [-1,1]){const e=m+s*(w+.1),q=[p(e,tope-.45,alero),p(e,tope-.2,alero),p(m,tope+1.3,alero),p(m,tope+1.05,alero)];pon('solid',s<0?q:q.reverse(),oscuro,L4)}
   for(const s of [-.34,0,.34])h.cara('solid',oscuro,m+s*w*2-.04,m+s*w*2+.04,y,tope-.3+(s?0:1.2),.15)
   const f=min(.7,max(.3,D-.2)),s=a+2.95;h.cara(MURO,muro,s-.4,s+.4,2.5,tope+1.9,f);h.pared(MURO,sombra,s-.4,0,s-.4,f,2.5,tope+1.9);h.pared(MURO,sombra,s+.4,f,s+.4,0,2.5,tope+1.9);h.cielo(sombra,s-.4,s+.4,2.5,0,f);h.losa(rgb('#a5583f'),s-.52,s+.52,tope+1.9,.22,-.6,f+.15)
  }
 }
 // Calle 110A # 5-2: muro de ladrillo casi ciego, con vanos hundidos sueltos.
 function ciega(h,{L},k0,k1){
  const c=max(1,round(L/6));for(let k=k0;k<k1;k++)for(let j=0;j<c;j++){const s=(j+.3+.4*r())*L/c,W=k?.55:1;if(L/c<2.6)continue;h.cara('solid',sombra,s-W-.15,s+W+.15,Y(k)+.6,Y(k)+2.1,.02);h.poner(k?'me_s1':'me_u1',s-W,s+W,Y(k)+.7,Y(k)+1.95,.035)}
 }
}

// --- Cierres de lote: siguen el terreno en tramos cortos. La calle queda del lado +o. ---
function* linderos(b,n,id,T){
 const col=c=>new T.Color(c),blanco=col('#ffffff'),hojas=col('#8f9a86'),negro=col('#26282a')
 let cuenta=0
 for(const [z,mat,color,x,y0,X,Y0,porton,donde,caseta,fondo] of cierres[id]??[]){
  const L=hypot(X-x,Y0-y0),u=(X-x)/L,v=(Y0-y0)/L,Q=(s,y,o)=>[x+u*s+v*o,y,y0+v*s-u*o],[MURO,t]=muros[mat]??muros.panete,muro=col(t??color),sem=abs(round(x*7+y0*11))
  const plano=(m,p,c,uv)=>b.face(hoja(m),p,c,uvDe(m,uv)),H=alto[z]
  const w=porton?ancho(L):0,g0=porton?max(.25,min(L-w-.25,donde-w/2)):L,g1=g0+w,peaton=porton&&z!=='abierto'?(g1+1.7<L?[g1+.3,g1+1.4]:g0>1.8?[g0-1.4,g0-.3]:null):null
  // Frente todo en adoquín, sin cierre: los garajes salen directo a la calle.
  if(z==='adoquin'){
   const N=ceil(L/5),M=ceil(fondo/3);for(let k=0;k<N;k++)for(let j=0;j<M;j++){const a=L*k/N,e=L*(k+1)/N,o=.1-fondo*j/M,O=.1-fondo*(j+1)/M;b.face('pavers',[Q(a,.29,o),Q(a,.29,O),Q(e,.29,O),Q(e,.29,o)],col('#e8d6c8'),[a/2.6,o/2.6,a/2.6,O/2.6,e/2.6,O/2.6,e/2.6,o/2.6])}
   yield;continue
  }
  // Tramos de cierre entre los pasos.
  const huecos=[...(porton?[[g0,g1]]:[]),...(peaton?[peaton]:[])].sort((a,e)=>a[0]-e[0]),libres=[];let q=0
  for(const [a,e] of huecos){if(a-q>.05)libres.push([q,a]);q=e}if(L-q>.05)libres.push([q,L])
  const muroDe=(a,e,h,m=MURO,c=muro)=>{
   plano(m,[Q(a,-.35,.12),Q(a,h,.12),Q(e,h,.12),Q(e,-.35,.12)],c,[-a,-.35,-a,h,-e,h,-e,-.35]);if(n<2)return
   plano(m,[Q(e,-.35,-.12),Q(e,h,-.12),Q(a,h,-.12),Q(a,-.35,-.12)],c,[e,-.35,e,h,a,h,a,-.35])
   b.face('solid',[Q(a,h,.15),Q(a,h,-.15),Q(e,h,-.15),Q(e,h,.15)],c)
  }
  const setoDe=(a,e,l,h,f,g)=>{plano('me_seto',[Q(a,l,f),Q(a,h,f),Q(e,h,f),Q(e,l,f)],[hojas,blanco,blanco,hojas],[-a,l,-a,h,-e,h,-e,l]);if(n<2)return;plano('me_seto',[Q(a,h,f),Q(a,h,f-g),Q(e,h,f-g),Q(e,h,f)],blanco,[a,0,a,g,e,g,e,0]);if(h>1.4)plano('me_seto',[Q(e,l,f-g),Q(e,h,f-g),Q(a,h,f-g),Q(a,l,f-g)],hojas,[e,l,e,h,a,h,a,l])}
  const reja=(a,e,l,h)=>lamina((...f)=>b.face(...f),'bme_r0',[Q(a,l,0),Q(a,h,0),Q(e,h,0),Q(e,l,0)],blanco)
  const mata=(s,o,W,h,k)=>{const [a,g,e,l,,,f='']=piezas[k];for(const d of [.35,-.35])b.face('carpinteria'+f,[Q(s-W/2,0,o-d),Q(s-W/2,h,o-d),Q(s+W/2,h,o+d),Q(s+W/2,0,o+d)],blanco,[e,1-g,e,1-l,a,1-l,a,1-g])}
  const paso=n===2?5:18
  for(const [A,E] of libres)for(let k=0,N=ceil((E-A)/paso);k<N;k++){
   const a=A+(E-A)*k/N,e=A+(E-A)*(k+1)/N,m=(a+e)/2,i=cuenta++
   if(z==='seto'){setoDe(a,e,-.1,2.05+(sem%4)*.12,.1,.75);continue}
   if(z==='mixto'){muroDe(a,e,H);setoDe(a,e,H-.05,2.5+(sem%4)*.18,.08,.75);continue}
   if(z==='abierto'){if(fondo>1.4){muroDe(a,e,H,'me_ladrillo',col('#ffe0c0'));if(n)setoDe(a,e,H-.05,H+.4,-.12,.6)}continue}
   if(z==='listones'){
    muroDe(a,e,.3,'cemento',col('#8b8c88'));b.face('solid',[Q(a,.3,0),Q(a,H,0),Q(e,H,0),Q(e,.3,0)],negro,L4)
    if(n===2)for(let y=.42;y<H;y+=.32)b.face('solid',[Q(a,y,.04),Q(a,y+.2,.04),Q(e,y+.2,.04),Q(e,y,.04)],col(sem%2?'#3f4447':'#5f3a26'),L4);continue
   }
   if(z==='piedra')muroDe(a,e,H,'me_piedra',blanco);else muroDe(a,e,H)
   if(n<2)continue
   if(z==='reja'||z==='piedra')reja(a,e,H,H+(z==='reja'?1:1.15))
   if(z==='teja')for(const s of [1,-1]){const p=[Q(s>0?a:e,H-.02,.36*s),Q(s>0?a:e,H+.2,0),Q(s>0?e:a,H+.2,0),Q(s>0?e:a,H-.02,.36*s)];plano('teja',p,blanco,[a,0,a,.42,e,.42,e,0])}
   // Lo que asoma por encima del muro o crece a su pie.
   if((i+sem)%3===0&&z!=='reja')setoDe(a,e,H-.3,H+.45,-.14,.5)
   else if((i+sem)%3===1&&e-a>1.6)mata(m,.32,1.5,1.05,['bme_m2','bme_m0','bme_m1'][i%3])
  }
  if(n&&porton&&z!=='abierto'){
   // Portón entre machones, puerta de servicio y dintel; los pasos quedan a ras del andén.
   const h=2.3,cara=(k,a,e,y)=>lamina((...f)=>b.face(...f),k,[Q(a,.02,.05),Q(a,y,.05),Q(e,y,.05),Q(e,.02,.05)],blanco)
   if(piezas[porton]){const m=(g0+g1)/2;cara(porton,g0,m,h);cara(porton,m,g1,h)}
   else{b.face('solid',[Q(g0,.05,0),Q(g0,h,0),Q(g1,h,0),Q(g1,.05,0)],negro,L4);if(n===2)for(let y=.15;y<h-.1;y+=.36)b.face('solid',[Q(g0,y,.05),Q(g0,y+.26,.05),Q(g1,y+.26,.05),Q(g1,y,.05)],col(porton==='listones'?'#34393d':'#1f2123'),L4)}
   if(peaton)cara(['me_p0','me_p3','me_p2'][sem%3],...peaton,2.15)
   const c=z==='piedra'?['me_piedra',blanco]:z==='mixto'?[MURO,muro]:z==='seto'||z==='listones'?['panete',col('#dcd8cd')]:[MURO,muro]
   for(const s of [g0-.18,g1+.1,...(peaton?[peaton[0]>g1?peaton[1]+.15:peaton[0]-.15]:[])]){plano(c[0],[Q(s-.18,-.3,.2),Q(s-.18,2.5,.2),Q(s+.18,2.5,.2),Q(s+.18,-.3,.2)],c[1],[0,0,0,2.5,.36,2.5,.36,0]);if(n===2)for(const [d,o,O] of [[-.18,-.2,.2],[.18,.2,-.2]])plano(c[0],[Q(s+d,-.3,o),Q(s+d,2.5,o),Q(s+d,2.5,O),Q(s+d,-.3,O)],c[1],[0,0,0,2.5,.4,2.5,.4,0])}
   if(n===2&&z==='teja')for(const s of [1,-1]){const p=[Q(s>0?g0-.4:g1+.4,2.45,.6*s),Q(s>0?g0-.4:g1+.4,2.8,0),Q(s>0?g1+.4:g0-.4,2.8,0),Q(s>0?g1+.4:g0-.4,2.45,.6*s)];plano('teja',p,blanco,[g0,0,g0,.7,g1,.7,g1,0])}
  }
  // Parqueo de adoquín hasta la casa.
  if(n&&porton&&fondo)for(let k=0,N=ceil(fondo/3);k<N;k++){const o=.1-fondo*k/N,O=.1-fondo*(k+1)/N;b.face('pavers',[Q(g0,.29,o),Q(g0,.29,O),Q(g1,.29,O),Q(g1,.29,o)],col('#e8d6c8'),[g0/2.6,o/2.6,g0/2.6,O/2.6,g1/2.6,O/2.6,g1/2.6,o/2.6])}
  // Portería de vigilancia: caseta de ladrillo con vidrio a tres lados y losa.
  if(n&&caseta){
   const s=g1+1.9<L?g1+1.7:max(1.4,g0-1.7),o=-1.5,[px,,pz]=Q(s,0,o),g=atan2(v,u)
   for(const [a,c,A,C] of [[-1.1,1.1,1.1,1.1],[1.1,1.1,1.1,-1.1],[1.1,-1.1,-1.1,-1.1],[-1.1,-1.1,-1.1,1.1]]){
    plano('me_ladrillo',[Q(s+a,-.4,o+c),Q(s+a,1.05,o+c),Q(s+A,1.05,o+C),Q(s+A,-.4,o+C)],col('#ffe0c0'),[0,0,0,1.4,2.2,1.4,2.2,0]);b.face('glass',[Q(s+a,1.05,o+c),Q(s+a,2.2,o+c),Q(s+A,2.2,o+C),Q(s+A,1.05,o+C)],col('#50636a'),[2,-1024,2,-1023,0,-1023,0,-1024])}
   b.box('solid',col('#d8d4c8'),px,2.32,pz,3,.24,3,g)
  }
  if(cuenta%12===0)yield
 }
}
// Caseta de vigilancia: ladrillo hasta la cintura, vidrio, techo de teja a cuatro aguas y, al lado, la talanquera.
export function caseta(b,n,x,z,T,barra=porteria[1]+4.05,g=0,blanca=false){
 const c=(...a)=>new T.Color(...a),ladrillo=c('#ffe0c0'),q=1.15,C=Math.cos(g),S=Math.sin(g),Q=(a,y,o)=>[x+a*C-o*S,y,z+a*S+o*C],plano=(m,p,k,uv)=>b.face(hoja(m),p,k,uvDe(m,uv)),e=1.75
 for(const [a,o,A,O] of [[q,-q,-q,-q],[q,q,q,-q],[-q,q,q,q],[-q,-q,-q,q]]){
  plano(blanca?'panete':'me_ladrillo',[Q(a,-.4,o),Q(a,1.05,o),Q(A,1.05,O),Q(A,-.4,O)],blanca?c('#ece9e0'):ladrillo,[0,0,0,1.4,2.3,1.4,2.3,0])
  b.face('glass',[Q(a,1.05,o),Q(a,2.25,o),Q(A,2.25,O),Q(A,1.05,O)],c('#50636a'),[2,-1024,2,-1023,0,-1023,0,-1024])
  {const [X,,Z]=Q(a,0,o);b.box('solid',c(blanca?'#ece9e0':'#5a3b27'),X,1.65,Z,.14,1.3,.14,g)}
  plano('teja',[Q(a*e/q,2.15,o*e/q),Q(0,3.05,0),Q(0,3.049,0),Q(A*e/q,2.15,O*e/q)],c('#ffffff'),[0,0,e,2,e,2,2*e,0])
 }
 if(n<2||!barra)return
 const y=barra;b.box('solid',c('#e2b322'),x+2.6,.75,y,.34,1.1,.34)
 for(let k=0;k<6;k++)b.box('solid',c(k%2?'#f2f0ea':'#d8a515'),x+2.6,1.35+k*.72+.36,y,.1,.72,.06)
}
export function* dibujar(b,t,n,d,altura,T,mats){
 if(!hayLamina('-media')||!mats['pielPopular-media'])return
 for(const [id,f] of Object.entries(casas[t.id]??{})){casa(b,n,id,f,altura,T,mats);yield}
 for(const [id,f] of Object.entries(edificios[t.id]??{})){edificio(b,n,id,f,altura,T,mats);yield}
 if(n)yield* linderos(b,n,t.id,T)
 if(n&&t.id==='7_-7')caseta(b,n,porteria[0],porteria[2],T,mats)
}
