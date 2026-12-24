// Letreros de Salitre occidental dibujados en trazos vectoriales propios, mirando la foto de cada uno.
// Cada letra es una lista de polilíneas en una caja de alto 1; el logo decide peso, ancho, inclinación y color.
const arco=(x,y,r,R,a,e,n=8)=>Array.from({length:n+1},(_,i)=>{const t=(a+(e-a)*i/n)*Math.PI/180;return [x+r*Math.cos(t),y+R*Math.sin(t)]})
const palo=(x,y0=0,y1=1)=>[[x,y0],[x,y1]]
const glifos={
 A:[.74,[[.03,0],[.37,1],[.71,0]],[[.16,.31],[.58,.31]]],C:[.7,arco(.39,.5,.34,.5,48,312,12)],
 D:[.7,[[.08,0],[.08,1],[.3,1],...arco(.3,.5,.34,.5,80,-80,8),[.3,0],[.08,0]]],E:[.56,[[.54,1],[.08,1],[.08,0],[.54,0]],[[.08,.52],[.48,.52]]],
 F:[.54,[[.54,1],[.08,1],[.08,0]],[[.08,.52],[.46,.52]]],G:[.74,[...arco(.39,.5,.34,.5,48,335,12),[.7,.46],[.44,.46]]],
 H:[.7,palo(.08),palo(.62),[[.08,.52],[.62,.52]]],I:[.18,palo(.09)],K:[.66,palo(.08),[[.6,1],[.1,.42]],[[.24,.57],[.63,0]]],
 L:[.54,[[.08,1],[.08,0],[.52,0]]],M:[.86,[[.08,0],[.08,1],[.43,.3],[.78,1],[.78,0]]],N:[.72,[[.08,0],[.08,1],[.64,0],[.64,1]]],
 O:[.8,arco(.4,.5,.34,.5,0,360,16)],P:[.62,[[.08,0],[.08,1],[.32,1],...arco(.32,.73,.24,.27,80,-90,7),[.08,.46]]],
 Q:[.8,arco(.4,.5,.34,.5,0,360,16),[[.48,.24],[.76,-.05]]],R:[.66,[[.08,0],[.08,1],[.34,1],...arco(.34,.74,.24,.26,80,-90,7),[.08,.48]],[[.34,.48],[.62,0]]],
 S:[.62,[...arco(.31,.74,.25,.26,38,265,8),...arco(.31,.25,.27,.25,85,-145,8)]],T:[.64,[[.01,1],[.63,1]],palo(.32)],
 U:[.7,[[.08,1],[.08,.3],...arco(.35,.3,.27,.3,190,350,7),[.62,.3],[.62,1]]],Y:[.68,[[.02,1],[.34,.46],[.66,1]],[[.34,.46],[.34,0]]],
 Z:[.6,[[.04,1],[.56,1],[.04,0],[.58,0]]],
 a:[.54,[[.08,.54],...arco(.26,.48,.2,.2,140,0,6),[.46,0]],[[.46,.41],[.25,.41],...arco(.23,.205,.17,.205,95,265,6),[.31,0],[.46,.12]]],
 c:[.5,arco(.28,.34,.23,.34,48,312,9)],e:[.56,[[.06,.35],[.5,.35],...arco(.28,.34,.23,.34,8,312,10)]],
 f:[.38,[...arco(.33,.82,.16,.18,80,180,5),[.17,0]],[[.01,.64],[.36,.64]]],g:[.56,arco(.26,.36,.2,.31,0,360,12),[[.47,.68],[.47,-.08],...arco(.27,-.08,.2,.19,0,-150,6)]],
 i:[.2,palo(.1,0,.67)],k:[.5,palo(.08),[[.43,.67],[.1,.29]],[[.2,.41],[.46,0]]],l:[.2,palo(.1)],
 m:[.8,palo(.08,0,.67),[[.08,.42],...arco(.24,.46,.16,.21,175,0,6),[.4,0]],[[.4,.42],...arco(.56,.46,.16,.21,175,0,6),[.72,0]]],
 n:[.54,palo(.08,0,.67),[[.08,.4],...arco(.27,.44,.19,.23,175,0,6),[.46,0]]],p:[.56,palo(.09,-.27,.67),arco(.29,.34,.21,.33,0,360,12)],
 d:[.56,palo(.47),arco(.27,.34,.2,.34,0,360,12)],"'":[.18,[[.09,1],[.07,.72]]],
 o:[.58,arco(.29,.34,.23,.34,0,360,14)],r:[.4,palo(.09,0,.67),[[.09,.38],...arco(.29,.4,.2,.27,165,65,5)]],
 s:[.46,[...arco(.23,.5,.17,.17,35,260,6),...arco(.23,.17,.18,.17,85,-145,6)]],t:[.4,[[.15,.94],[.15,.17],...arco(.29,.17,.14,.17,185,300,5)],[[.01,.64],[.36,.64]]],
 u:[.56,[[.08,.67],[.08,.23],...arco(.27,.23,.19,.23,190,350,6),[.46,.23]],palo(.46,0,.67)],
 x:[.52,[[.03,.67],[.48,0]],[[.48,.67],[.03,0]]],z:[.48,[[.05,.65],[.42,.65],[.05,.02],[.45,.02]]],
 é:[.56,[[.06,.35],[.5,.35],...arco(.28,.34,.23,.34,8,312,10)],[[.22,.8],[.42,1]]],
 '-':[.4,[[.06,.4],[.34,.4]]],' ':[.34]
}
// cara({u,v}→mundo) la pone quien llama: lamina(puntos, color, d) recibe polígonos de 3 o 4 vértices en el plano.
export function tira(lamina,puntos,peso,color,d,cerrar=false){
 // Un quiebre agudo se corta en dos tiras: a inglete adelgazaría las dos.
 for(let i=1;i<puntos.length-1&&puntos.length>2;i++){
  const [a,b,c]=[puntos[i-1],puntos[i],puntos[i+1]],x=b[0]-a[0],y=b[1]-a[1],z=c[0]-b[0],w=c[1]-b[1]
  if(x*z+y*w<-.15*Math.hypot(x,y)*Math.hypot(z,w)){tira(lamina,puntos.slice(0,i+1),peso,color,d);return tira(lamina,puntos.slice(i),peso,color,d)}
 }
 const p=puntos.filter((q,i)=>!i||Math.hypot(q[0]-puntos[i-1][0],q[1]-puntos[i-1][1])>1e-5),n=p.length-1
 if(n<1)return
 const anillo=cerrar||n>2&&Math.hypot(p[0][0]-p[n][0],p[0][1]-p[n][1])<1e-4
 const dir=i=>{const [a,b]=p[i],[c,e]=p[i+1],L=Math.hypot(c-a,e-b);return [(c-a)/L,(e-b)/L]}
 const m=peso/2
 const lado=p.map(([u,v],i)=>{
  const A=dir(i?i-1:anillo?n-1:0),B=dir(i<n?i:anillo?0:n-1),k=m/Math.max(.55,1+A[0]*B[0]+A[1]*B[1])
  // Los remates sueltos avanzan medio peso para que las uniones de dos palos queden llenas.
  const fuera=anillo?0:!i?-m*.55:i===n?m*.55:0
  return [[u-(A[1]+B[1])*k+B[0]*fuera,v+(A[0]+B[0])*k+B[1]*fuera],[u+(A[1]+B[1])*k+B[0]*fuera,v-(A[0]+B[0])*k+B[1]*fuera]]
 })
 for(let i=0;i<n;i++)lamina([lado[i][1],lado[i+1][1],lado[i+1][0],lado[i][0]],color,d)
}
export function anchoDe(texto,{sep=.1,ancho=1}={}){
 let w=-sep
 for(const l of texto)w+=glifos[l][0]*ancho+sep
 return w
}
// Escribe con centro en x (o desde x si izq) y pie en y. Devuelve la posición de cada letra.
export function palabra(lamina,texto,{x=0,y=0,alto=1,peso=.16,ancho=1,sep=.1,sesgo=0,color=0xffffff,d=.1,sombra,n=2,izq=false,sube=0,punto=true}={}){
 const W=anchoDe(texto,{sep,ancho})*alto,inicio=izq?x:x-W/2,sitios=[]
 let u=inicio
 for(const l of texto){
  const [w,...trazos]=glifos[l]
  if(!glifos[l])throw Error('Sin trazo para '+l)
  sitios.push({l,u,w:w*ancho*alto})
  const lleva=([a,b])=>{const q=u+(a*ancho+b*sesgo)*alto;return [q,y+b*alto+(q-inicio)*sube]}
  for(const t of trazos){
   const q=t.map(lleva)
   if(sombra!==undefined&&n===2)tira(lamina,q.map(([a,b])=>[a+alto*.045,b-alto*.045]),peso*alto,sombra,d-.07)
   tira(lamina,q,peso*alto,color,d)
  }
  if(punto&&l==='i'){const q=lleva([.1,.88]),r=peso*alto*.56;disco(lamina,q[0],q[1],r,r,color,d,n===2?10:6)}
  u+=(w*ancho+sep)*alto
 }
 return sitios
}
// Los dos arcos dorados: cada uno sube angosto, se afina arriba y cae más abierto.
export function arcosM(lamina,x,y,alto,color,d,n=2){
 const m=n===2?10:5,w=alto*.56,P=(s,i,r)=>{const t=Math.PI*i/m;return [x+s*(w*.5-Math.cos(t)*w*.5*r),y+alto*Math.sin(t)**.62*(r>.99?1:.9)]}
 for(const s of [-1,1])for(let i=0;i<m;i++)lamina([P(s,i,1),P(s,i+1,1),P(s,i+1,.62),P(s,i,.62)],color,d)
}
export const disco=(lamina,x,y,r,R,color,d,n=16)=>{
 for(let i=0;i<n;i++){const a=i*2*Math.PI/n,c=(i+1)*2*Math.PI/n;lamina([[x,y],[x+r*Math.cos(a),y+R*Math.sin(a)],[x+r*Math.cos(c),y+R*Math.sin(c)]],color,d)}
}
const hoja=(lamina,x,y,L,g,a,color,d)=>{
 const c=Math.cos(a),s=Math.sin(a),p=t=>[Math.sin(t*Math.PI)*g*(1.12-.5*t),t*L]
 const q=(w,h)=>[x+h*c-w*s,y+h*s+w*c]
 for(let i=0;i<5;i++){const [a0,h0]=p(i/5),[a1,h1]=p((i+1)/5);const f=[q(-a0,h0),q(-a1,h1),q(a1,h1),q(a0,h0)];lamina(i===0?[f[0],f[1],f[2]]:i===4?[f[0],f[1],f[3]]:f,color,d)}
}
// «Salitre» con la hoja verde en el punto de la i y «Plaza» en letra de pincel, corrida a la derecha.
export function salitrePlaza(lamina,x,y,alto,{claro=true,n=2,d=.16}={}){
 const color=claro?0xf0f1ee:0xc9cdce,sombra=claro?0x54443a:0x3f454a
 const s=palabra(lamina,'Salitre',{x,y,alto,punto:false,peso:.165,sep:.075,color,sombra,n,d})
 const i=s[3],cx=i.u+i.w/2
 hoja(lamina,cx+.01*alto,y+alto*.76,alto*.42,alto*.1,Math.PI*.42,0x4fa457,d)
 hoja(lamina,cx-.02*alto,y+alto*.76,alto*.3,alto*.075,Math.PI*.68,0x8fc879,d)
 palabra(lamina,'Plaza',{x:x+alto*1.02,y:y-alto*.66,alto:alto*.62,peso:.1,ancho:.86,sep:.02,sesgo:.42,sube:.12,color,sombra,n,d})
 // Cola de la P y remate de la última a, a pulso.
 tira(lamina,[[x+alto*.35,y-alto*.68],[x+alto*.27,y-alto*.84],[x+alto*.2,y-alto*.98]],alto*.055,color,d)
 tira(lamina,[[x+alto*1.72,y-alto*.4],[x+alto*1.86,y-alto*.33],[x+alto*1.98,y-alto*.2]],alto*.04,color,d)
}
// Letras negras gruesas; la i es un signo de admiración con el punto coral abajo.
export function exito(lamina,x,y,alto,{n=2,d=.16}={}){
 const s=palabra(lamina,'éxito',{x,y,alto,punto:false,peso:.2,ancho:1.12,sep:.09,color:0x26262a,sombra:0xa98a12,n,d}),i=s[2],cx=i.u+i.w/2
 lamina([[cx-.13*alto,y+.98*alto],[cx-.06*alto,y-.06*alto],[cx+.06*alto,y-.06*alto],[cx+.13*alto,y+.98*alto]],0x26262a,d+.012)
 disco(lamina,cx,y-.24*alto,.12*alto,.12*alto,0xd8685a,d,12)
}
const rayos=(lamina,x,y,r,color,peso,d)=>{for(const [a,l] of [[96,.5],[52,.56],[8,.5]]){const c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180);tira(lamina,[[x+c*r,y+s*r],[x+c*(r+l*r*1.35),y+s*(r+l*r*1.35)]],peso,color,d)}}
export function claro(lamina,x,y,alto,{n=2,d=.16,sombra=0x6a1518}={}){
 const s=palabra(lamina,'Claro',{x,y,alto,peso:.2,ancho:1.02,sep:.08,color:0xe2383c,sombra,n,d}),o=s[4]
 rayos(lamina,o.u+o.w*.55,y+alto*.36,alto*.5,0xe2383c,alto*.085,d)
}
// «Plaza» delgada, «Claro» gruesa con sus tres rayos y «Centro Comercial» en blanco.
export function plazaClaro(lamina,x,y,alto,o={}){
 const {n=2,d=.16}=o
 palabra(lamina,'Plaza',{x:x-alto*1.62,y,alto,peso:.085,ancho:.96,sep:.06,color:0xe2383c,sombra:0x4b1013,n,d})
 claro(lamina,x+alto*1.24,y,alto*1.06,{n,d})
 palabra(lamina,'Centro Comercial',{x:x-alto*.05,y:y-alto*.72,alto:alto*.5,peso:.17,ancho:.92,sep:.085,color:0xf2f3f1,n,d})
}
export function smartFit(lamina,x,y,alto,{n=2,d=.16}={}){
 palabra(lamina,'smart',{x,y:y+alto*.92,alto:alto*.42,peso:.19,sep:.07,color:0x34373b,n,d})
 const s=palabra(lamina,'fit',{x,y,punto:false,alto:alto*.8,peso:.23,ancho:1.1,sep:.1,color:0xf2a51e,sombra:0x7a5410,n,d}),i=s[1]
 disco(lamina,i.u+i.w/2,y+alto*.72,alto*.09,alto*.09,0xf2a51e,d,8)
 tira(lamina,arco(x,y+alto*.05,alto*.62,alto*.36,200,340,8),alto*.12,0xf2a51e,d)
}
export function playland(lamina,x,y,alto,{n=2,d=.16}={}){
 const W=anchoDe('PLAYLAND',{sep:.05,ancho:.86})*alto
 lamina([[x-W/2-.14*alto,y-.16*alto],[x+W/2+.14*alto,y-.16*alto],[x+W/2+.14*alto,y+1.12*alto],[x-W/2-.14*alto,y+1.16*alto]],0x27479b,d-.05)
 const s=palabra(lamina,'PLAYLAND',{x,y,alto,peso:.21,ancho:.86,sep:.05,color:0xf4f5f7,n,d}),a=s[2],cx=a.u+a.w/2
 disco(lamina,cx,y+alto*.5,alto*.5,alto*.5,0xd6417f,d+.012,16)
 lamina([[cx-alto*.18,y+alto*.2],[cx+alto*.32,y+alto*.5],[cx-alto*.18,y+alto*.8]],0xf7d23c,d+.024)
}
export function carulla(lamina,x,y,alto,{n=2,d=.16}={}){
 disco(lamina,x-alto*1.7,y+alto*.42,alto*1.75,alto*1.12,0x8cc63f,d-.05,22)
 palabra(lamina,'Carulla',{x:x-alto*1.78,y:y+alto*.05,alto:alto*.86,peso:.12,ancho:.8,sep:.03,sesgo:.24,color:0xf6f8f1,n,d})
 palabra(lamina,'Fresh',{x:x+alto*.42,y:y+alto*.52,alto:alto*.8,peso:.17,ancho:.9,sep:.07,color:0x9fd04b,n,d,izq:true})
 palabra(lamina,'Market',{x:x+alto*.42,y:y-alto*.5,alto:alto*.8,peso:.17,ancho:.9,sep:.07,color:0x9fd04b,n,d,izq:true})
}
glifos.h=[.56,palo(.08),[[.08,.42],...arco(.27,.45,.19,.22,175,0,6),[.46,0]]]
glifos.n=[.56,palo(.08,0,.67),[[.08,.42],...arco(.27,.45,.19,.22,175,0,6),[.46,0]]]
export function tugo(lamina,x,y,alto,{n=2,d=.16}={}){palabra(lamina,'tugo',{x,y,alto,peso:.22,ancho:1.05,sep:.07,color:0xf2f3f1,n,d})}
export function maloka(lamina,x,y,alto,{n=2,d=.16}={}){palabra(lamina,'Maloka',{x,y,alto,peso:.15,ancho:1.1,sep:.09,color:0x3b3f6b,n,d})}
