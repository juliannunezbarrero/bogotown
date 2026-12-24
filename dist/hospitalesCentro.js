// Hospitales del centro: San Juan de Dios con el Instituto Materno Infantil y el Centro Dermatológico,
// La Misericordia y Santa Clara. Los cuerpos están en hospitalesCentroDatos.js; las rejas y las entradas, en
// source/predios/cerramientos/hospitales-centro.json.
// Los pabellones son la misma pieza repetida. Tres niveles: de lejos cada piso es una franja del color medio
// del muro y sus ventanas; a media distancia, un vano por ventana; de cerca, marcos, rejas y alfajías.
import {borde,centro,desde,entre,herramientas,horario} from './nacional.js'
import {explanada} from './predioPolicia.js'
import {tools} from './parquesSalitre.js'
import {cargarPagina} from './relieve.js'
import * as D from './hospitalesCentroDatos.js'
const {edificios,retirados,prados,campus,caminos,pisos,arboles,torre,siberia,materno,caja,marco}=D
const {hypot,cos,sin,PI,ceil,round,floor,max,min,abs}=Math
const vidrio='#3f4b4e',teja='#a4583f',cumbrera='#8d4a36',hierro='#3b3f3f',LAD='ladrilloFoto'
export const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
const len=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])
export function dentro(r,x,z){
 let d=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}
 return d
}
const aLinea=(p,l)=>{let m=Infinity;for(let i=1;i<l.length;i++){const [a,b]=l[i-1],u=l[i][0]-a,v=l[i][1]-b,t=max(0,min(1,((p[0]-a)*u+(p[1]-b)*v)/(u*u+v*v||1)));m=min(m,hypot(p[0]-a-u*t,p[1]-b-v*t))}return m}
const tono=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16))
const mezcla=(a,b,t)=>{const p=tono(a),q=tono(b);return '#'+p.map((v,i)=>round(v+(q[i]-v)*t).toString(16).padStart(2,'0')).join('')}

// ---------- Estilos ----------
// v: [ancho, alto, antepecho, módulo]. marco: color del recuadro. arco: vanos de medio punto. zoc: [alto, color].
// faja: moldura entre pisos. esq: color de las esquinas. m: material del muro. p: alturas de piso, de abajo arriba.
const estilos={
 ocre:{c:'#e3dccb',v:[1.05,2.1,.85,2.6],marco:'#bf9140',arco:true,zoc:[1,'#cfc5ae'],faja:'#bf9140',esq:'#c49a4e',p:[.29,.36,.35],q:3},
 cal:{c:'#e2ded3',v:[1.1,1.5,.95,2.7],zoc:[.8,'#c9c2b2'],p:[.32,.34,.34],q:3},
 tolete:{c:'#8f4f3d',m:LAD,v:[3,1.3,1.5,4.4],q:1},
 toleteCiego:{c:'#8b4938',m:LAD},
 piedra:{c:'#c0a271',m:'cement',v:[1.25,2.7,.8,3.3],marco:'#e5e2d6',zoc:[1,'#96805a'],faja:'#cdb283',esq:'#ab8d5e',lienzo:'#b04f35',q:2},
 piedraBaja:{c:'#c0a271',m:'cement',v:[2.2,3.1,.2,4],arco:true,marco:'#a98c5d',q:1},
 capilla:{c:'#a9684a',m:LAD,v:[1.3,4.6,3.6,3.7],marco:'#c6a068',arco:true,zoc:[1.2,'#b59b72'],faja:'#c6a068',esq:'#bf9c66',q:1},
 torre:{c:'#a9684a',m:LAD,v:[.8,2.4,10.6,3],marco:'#c6a068',arco:true,zoc:[1.2,'#b59b72'],esq:'#bf9c66',q:1},
 convento:{c:'#a9775c',m:LAD,v:[1.15,2.2,1.1,3.4],marco:'#ecebe4',zoc:[1,'#e6e4db'],esq:'#ecebe4',alero:'#2d3d35',cornisa:'#ecebe4',q:1},
 ruina:{c:'#9a5a42',m:LAD,v:[1.1,1.9,1,3.6],marco:'#8c6d50',zoc:[.7,'#8f8471'],q:1},
 crema:{c:'#9b5f48',m:LAD,v:[1.6,1.5,1,3.3],marco:'#d5c7a8',faja:'#cdbd9b',zoc:[.8,'#a59a85'],q:2},
 cremaBajo:{c:'#ddd6c4',v:[1.3,1.5,1,3.3],zoc:[.8,'#a59a85'],q:1},
 restaurado:{c:'#b06a4c',m:LAD,v:[1.4,2.2,1.3,3.4],marco:'#8d8f8b',arco:true,zoc:[1,'#9a9c97'],q:1,alero:'#8d8f8b'},
 blancoSucio:{c:'#cfcbbd',v:[4.6,1.1,1.7,6.4],q:1},
 moderno:{c:'#b9b5a8',v:[3.6,1.3,1.1,4.6],q:3},
 gris:{c:'#c8c9c4',v:[1.6,1.1,1.9,3.6],q:1},
 bodega:{c:'#d8d9d5',v:[3.2,.9,3.3,4.6],q:1},
 taller:{c:'#c9ad7a',v:[2.4,1.7,3.7,4.6],marco:'#6d3b30',zoc:[2.9,'#8a4a3c'],pilar:['#8a4034',4.6],q:1},
 siquiatria:{c:'#ddd8cb',v:[1.15,1.9,1,2.9],marco:'#8e4c3d',zoc:[.7,'#8e6a5c'],faja:'#a4695a',q:2},
 deco:{c:'#e4e3dc',v:[2.2,1.7,1.1,4.2],marco:'#b7a98c',zoc:[.5,'#a99c82'],faja:'#b7a98c',cornisa:'#b7a98c'},
 decoTorre:{c:'#e4e3dc',cornisa:'#b7a98c'},
 materno:{c:'#cdc4ad',v:[1.25,2.1,.95,3.1],marco:'#ddd3b8',zoc:[.6,'#a79c86'],faja:'#ddd3b8',esq:'#d8ceb3',alero:'#7f958f',arcoBajo:true,p:[.24,.38,.38],q:3},
 nucleo:{c:'#d0ccbd'},
 homi:{c:'#e6e7e4',v:[3.5,1.5,1.05,4.7],alero:'#c9ccc8',q:2},
 cristal:{c:'#cfd6d4',v:[3.8,2,.5,4.2],q:1},
 misericordia:{c:'#a9644a',m:LAD,v:[1.2,2.3,1.1,3.2],marco:'#9a9484',zoc:[.9,'#8f8a7b'],faja:'#9a9484',esq:'#9a9484',arco:true,q:1},
 clara:{c:'#b0875c',m:LAD,v:[1.7,1.5,1,3.4],zoc:[.5,'#8f8574'],q:2},
 cintaClara:{c:'#a55c42',m:LAD,v:[4,1.05,2,4.3],cornisa:'#d3cdbb',zoc:[.4,'#a8a294'],q:1},
 bloque:{c:'#a9a18d',m:'cement'}
}

// ---------- Datos de cada celda ----------
export const celdasHospitales=[...new Set(['3_41','4_41','5_41','4_42','5_42','3_39','3_40','2_39','2_40','1_41','2_41','1_42','2_42',...edificios.map(e=>e.celda)])]
export async function prepararCelda(id){
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180))))
}
const propios=new Map(edificios.map(e=>[e.id,e]))
export const sustituye=id=>propios.has(id)
// Chocan los cuerpos que se ven, no la huella completa de Catastro.
export const huellasNacional=id=>propios.get(id)?.cuerpos.filter(([,,,,o])=>!o?.y).map(([p])=>p)
export const enCampus=(x,z)=>campus.some(q=>dentro(q,x,z))
function recortar(p,[a,b,c,d]){
 for(const [k,v,s] of [[0,a,1],[0,b,-1],[1,c,1],[1,d,-1]]){
  const q=[]
  for(let i=0;i<p.length;i++){const m=p[i],n=p[(i+1)%p.length],f=(m[k]-v)*s,g=(n[k]-v)*s;if(f>=0)q.push(m);if(f>=0!==g>=0)q.push(entre(m,n,f/(f-g)))}
  p=q
 }
 return p
}
export function libre(p,r=1.8){
 return !edificios.some(e=>e.cuerpos.some(([q])=>dentro(q,...p)||aLinea(p,[...q,q[0]])<r))&&!caminos.some(([w,,,l])=>aLinea(p,l)<w/2+.8)&&!pisos.some(([,,q])=>dentro(q,...p))&&!D.canchas.some(q=>dentro(q,...p))&&!D.solares.some(([q])=>dentro(q,...p)||aLinea(p,[...q,q[0]])<1.5)&&len(p,D.portada)>12
}
export function arboladoOnce(id,d){
 if(!celdasHospitales.includes(id)||d[2].some(z=>z[3]==='hospitales'))return
 const [i,j]=id.split('_').map(Number),lados=[i*256-128,i*256+128,j*256-243,j*256+13]
 d[1]=d[1].filter(p=>!retirados.has(p[0]))
 // Prados y sendas sueltos del mapa: aquí van un prado continuo y los caminos de la imagen aérea.
 d[2]=d[2].filter(([t,r])=>{
  if(!r.length||![1,2,4,6].includes(t))return true
  const [x,z]=centro(r);return !enCampus(x,z)
 })
 for(const q of prados){const r=recortar(q,lados);if(r.length>2)d[2].push([1,r,undefined,'hospitales'])}
 for(const q of D.canchas)if(celdaDe(centro(q))===id)d[2].push([5,q,'mapa','hospitales'])
 d[2].push([5,[],'mapa','hospitales'])
 for(let v=d[0].length-1;v>=0;v--)if(d[0][v][2]==='Vía de servicio'&&d[0][v][3].every(q=>D.viaSobrante(...q)))d[0].splice(v,1)
 const previo=d[0].sinAnden
 d[0].sinAnden=(x,z)=>previo?.(x,z)||enCampus(x,z)
 d[3]=d[3].filter(([x,z])=>!enCampus(x,z)||libre([x,z]))
 for(const a of arboles)if(celdaDe(a)===id&&libre(a)&&!d[3].some(([x,z])=>hypot(x-a[0],z-a[1])<4.5))d[3].push([...a])
}
export function murosInstitucionales(id,poner){
 const pon=(x,z,...r)=>{if(celdaDe([x,z])===id)poner(x,z,...r)}
 for(const [x,z,f,l,w] of D.casetas)pon(x,z,l,w,f)
 for(const p of columnasSiberia())pon(...p,.5,.5,.0738)
 for(const p of postesSolares())pon(...p,.25,.25,0)
 for(const [u,w] of cuerposPortada)pon(...PM(u,0),w,.8,pg)
 {const g=borde(...D.muroClara);pon(...entre(...D.muroClara,.5),g.largo,.5,Math.atan2(g.uz,g.ux))}
 for(const u of portales)pon(...torre(u,-2.2),1.5,.7,.0738)
}

// ---------- Muros y ventanas ----------
const lados=p=>p.map((a,i)=>borde(a,p[(i+1)%p.length]))
function* muros(k,cuerpo,y,otros,puertas=[]){
 const caras=lados(horario(cuerpo[0])),hojas=puertas.map(q=>[caras.reduce((a,g)=>(g.uz*q[1]-g.ux*q[2])*(g.largo>3?1:.3)>(a.uz*q[1]-a.ux*q[2])*(a.largo>3?1:.3)?g:a),q])
 const [p,alto,nombre,,o={}]=cuerpo,s=estilos[nombre],n=k.n,q=o.q??s.q??1,y0=y+(o.y??0),pie=o.y?0:3.2
 const partes=s.p??Array(q).fill(1/q)
 // Un vano existe si nada del mismo edificio lo tapa.
 const tapa=(x,z,h)=>otros.some(c=>c!==cuerpo&&c[1]+(c[4]?.y??0)>h&&(c[4]?.y??0)<=h&&dentro(c[0],x,z))
 for(const g of caras){
  const L=g.largo
  if(L<.05)continue
  const hoja=hojas.find(h=>h[0]===g)?.[1]
  k.paño(g,0,L,y0-pie,alto+pie,s.c,s.m)
  if(hoja)puerta(k,g,y0,hoja,s)
  if(!n||L<1.2){if(!n&&s.v&&L>4)franjas(k,g,y0,alto,s,partes,(x,z,h)=>tapa(x,z,h-y0));continue}
  if(s.zoc&&!o.y)k.paño(g,0,L,y0-pie,s.zoc[0]+pie,s.zoc[1],'solid',.05)
  if(s.cornisa)k.paño(g,0,L,y0+alto-.5,.5,s.cornisa,'solid',.1)
  if(s.esq&&L>2.4)for(const [a,b] of [[0,.42],[L-.42,L]])if(!tapa(...desde(g,(a+b)/2,.3),1))k.paño(g,a,b,y0+(s.zoc?.[0]??0),alto-(s.zoc?.[0]??0),s.esq,'solid',.07)
  if(s.pilar){const c=max(1,round(L/s.pilar[1]));for(let j=0;j<=c;j++){const u=min(L-.45,max(0,L*j/c-.22));k.paño(g,u,u+.45,y0-pie,alto+pie,s.pilar[0],LAD,.09)}}
  let b=0
  for(let f=0;f<q;f++){
   const h=alto*partes[f],w=y0+b;b+=h
   if(s.faja&&f<q-1)k.paño(g,0,L,w+h-.16,.3,s.faja,'solid',.1)
   if(s.v)yield* vanos(k,g,w,h,s,f,(x,z,h)=>tapa(x,z,h-y0),f?0:hoja?.[3])
  }
  yield
 }
}
const posiciones=(L,s)=>{const [w,,,m]=s.v,c=floor((L-.9)/m)||(L>w+.8?1:0);return Array.from({length:c},(_,j)=>(j+.5)*L/c)}
const talla=(s,h,f)=>{const [,a,b]=s.v,sa=min(b,h-.5-min(a,h*.6)),al=min(a,h-sa-.35);return f===0&&s.p?[sa*.9,min(al,h-sa*.9-.55)]:[sa,al]}
function franjas(k,g,y,alto,s,partes,tapa){
 const [w,,,m]=s.v,color=mezcla(s.m===LAD?mezcla(s.c,'#7c7268',.35):s.c,vidrio,min(.85,w/m*.95));let b=0
 for(const [f,t] of partes.entries()){
  const h=alto*t,[sa,al]=talla(s,h,f),us=posiciones(g.largo,s).filter(u=>!tapa(...desde(g,u,.4),y+b+sa))
  if(us.length){const a=max(.3,us[0]-m/2),z=min(g.largo-.3,us.at(-1)+m/2);if(z-a>1)k.paño(g,a,z,y+b+sa,al,color,'solid',.04)}
  b+=h
 }
}
// Medio punto rebajado, en cuatro triángulos sobre el dintel.
function medioPunto(k,g,u,w,y,h,c,salida){
 const P=t=>k.punto(desde(g,u-w/2*cos(t),salida),y+h*sin(t)),o=k.punto(desde(g,u,salida),y)
 for(let i=0;i<4;i++)k.b.face('solid',[o,P((i+1)*PI/4),P(i*PI/4)],c,[0,0,1,0,1,1])
}
function puerta(k,g,y,[,,,w,h,c,gradas],s){
 const u=g.largo/2,m=s.marco??'#b9b4a6'
 k.paño(g,u-w/2-.28,u+w/2+.28,y-.1,h+.38,m,'solid',.1);k.paño(g,u-w/2,u+w/2,y,h,c,'solid',.13)
 if(!k.n)return
 k.paño(g,u-w/2+.15,u+w/2-.15,y+h*.72,h*.2,vidrio,k.n===2?'glass':'solid',.15);k.paño(g,u-.03,u+.03,y,h*.7,'#23211f','solid',.15)
 if(s.arco&&k.n===2)medioPunto(k,g,u,w+.5,y+h+.25,.6,m,.1)
 for(let i=0;i<gradas;i++){const f=.55+(gradas-i)*.32;k.prisma([desde(g,u-w/2-.7,0),desde(g,u+w/2+.7,0),desde(g,u+w/2+.7,f),desde(g,u-w/2-.7,f)],y-3-(gradas-i-1)*.17,2.98,'#aaa598')}
}
function* vanos(k,g,y,h,s,f,tapa,hueco=0){
 const [w]=s.v,[sa,al]=talla(s,h,f),arco=s.arco||s.arcoBajo&&!f,n=k.n;let i=0
 for(const u of posiciones(g.largo,s)){
  if(hueco&&abs(u-g.largo/2)<(hueco+w)/2+.4||tapa(...desde(g,u,.4),y+sa))continue
  const a=u-w/2,b=u+w/2,r=arco?min(.5,w*.36):0
  if(s.lienzo)for(const d of [-1,1]){const c=u+d*(w/2+.62);if(c>.8&&c<g.largo-.8)k.paño(g,c-.3,c+.3,y+.7,h-1.2,s.lienzo,LAD,.03)}
  if(s.marco){k.paño(g,a-.2,b+.2,y+sa-.18,al+.36,s.marco,'solid',.06);if(arco&&n===2)medioPunto(k,g,u,w+.4,y+sa+al+.16,r+.12,s.marco,.06)}
  k.paño(g,a,b,y+sa,al,vidrio,n===2?'glass':'solid',.085)
  if(n===2){
   if(arco)medioPunto(k,g,u,w,y+sa+al-.02,r,vidrio,.085)
   const mc=s.marco&&s.marco!=='#bf9140'?'#d9d6cb':hierro
   k.paño(g,u-.03,u+.03,y+sa,al,mc,'solid',.11);k.paño(g,a,b,y+sa+al*.62,.05,mc,'solid',.11)
   if(w>2)for(const t of [.25,.75])k.paño(g,a+w*t-.03,a+w*t+.03,y+sa,al,mc,'solid',.11)
   if(!s.marco)k.paño(g,a-.08,b+.08,y+sa-.1,.1,'#b3ad9e','solid',.14)
  }
  if(++i%8===0)yield
 }
}

// ---------- Cubiertas ----------
// Cumbrera de una planta convexa: dos puntos sobre el eje largo, a medio ancho de cada punta.
function eje(p,punta){
 const c=centro(p)
 if(punta)return [c,c]
 const g=lados(p).reduce((a,e)=>e.largo>a.largo?e:a)
 const u=p.map(([x,z])=>(x-g.a[0])*g.ux+(z-g.a[1])*g.uz),v=p.map(([x,z])=>(x-g.a[0])*g.uz-(z-g.a[1])*g.ux),W=max(...v)-min(...v),V=(max(...v)+min(...v))/2,a=min(...u),b=max(...u),r=min(W/2,(b-a)/2-.05)
 return [desde(g,a+r,V),desde(g,b-r,V)]
}
function* techo(k,p,y,tipo,{tc=teja,alza,vuelo=.6,alero='#6f4636'}={}){
 p=horario(p)
 if(tipo==='nada')return
 if(tipo==='plano'){k.piso(p,tc===teja?'#a19e94':tc,()=>y);yield;return}
 const c=centro(p),q=p.map(a=>{const l=len(a,c);return entre(c,a,(l+vuelo)/l)})
 let [a,b]=eje(p,tipo==='punta')
 const g0=lados(p).reduce((a,e)=>e.largo>a.largo?e:a),W=tipo==='punta'?len(p[0],c)*1.6:2*abs((a[0]-g0.a[0])*g0.uz-(a[1]-g0.a[1])*g0.ux)
 if(tipo==='dos'){const l=len(a,b)||1,t=W/2/l;[a,b]=[entre(a,b,-t),entre(a,b,1+t)]}
 const alto=y+(alza??.42)*W/2+.12,A=k.punto(a,alto),B=k.punto(b,alto),mix=(P,Q,t)=>P.map((v,j)=>v+(Q[j]-v)*t+(j===1?.03:0))
 for(let i=0;i<q.length;i++){
  const m=q[i],n=q[(i+1)%q.length],da=tipo==='punta'||len(m,a)<=len(m,b),db=tipo==='punta'||len(n,a)<=len(n,b),M=k.punto(m,y-.1),N=k.punto(n,y-.1),O=da?A:B,Q=db?A:B
  const hastial=tipo==='dos'&&da===db
  k.b.face('solid',O===Q?[N,M,O]:[N,M,O,Q],hastial?'#b8ab95':tc)
  if(!k.n)continue
  k.b.face('solid',[k.punto(n,y-.3),k.punto(m,y-.3),M,N],alero)
  // Hiladas de teja: dos franjas más oscuras por faldón.
  if(k.n===2&&!hastial&&tc===teja&&da!==db)for(const t of [.3,.62])k.b.face('solid',[mix(N,Q,t),mix(M,O,t),mix(M,O,t+.035),mix(N,Q,t+.035)],'#95503a')
 }
 k.piso(q,'#8d8578',()=>y-.3,'solid',true);yield
 if(k.n===2&&tc===teja){if(len(a,b)>.4)k.rod(a,b,alto,alto,.14,cumbrera);if(q.length<6&&tipo!=='dos')for(const m of q)k.b.rod('solid',cumbrera,k.punto(m,y-.06),k.punto(tipo==='punta'||len(m,a)<=len(m,b)?a:b,alto),.11,.11,4);yield}
}
function* mansarda(k,p,y,otros,yo){
 p=horario(p);const c=centro(p),h=3.1,gs=lados(p)
 // Faldones a 1,3 m del muro: cada esquina entra por sus dos lados.
 const q=p.map((a,i)=>{const e=gs[i],f=gs[(i+p.length-1)%p.length],m=desde(e,1.3,-1.3),n=desde(f,f.largo-1.3,-1.3);return entre(m,n,.5)})
 for(const [i,g] of gs.entries()){
  const j=(i+1)%p.length
  k.paño(g,-.3,g.largo+.3,y-.3,.5,'#cdb283','solid',.3)
  k.b.face('solid',[k.punto(g.q,y),k.punto(g.a,y),k.punto(q[i],y+h),k.punto(q[j],y+h)],'#7f868c')
  if(k.n){
   const m=floor(g.largo/3.6)
   for(let t=0;t<m;t++){
    const u=(t+.5)*g.largo/m;if(otros.some(o=>o!==yo&&dentro(o[0],...desde(g,u,.6))))continue
    k.prisma([desde(g,u-.75,-.05),desde(g,u+.75,-.05),desde(g,u+.75,-1.6),desde(g,u-.75,-1.6)],y+.5,1.75,'#c9cbc8','#8d9499');k.paño(g,u-.5,u+.5,y+.8,1.2,vidrio,k.n===2?'glass':'solid',0)
   }
  }
  yield
 }
 k.piso(q,'#b5babd',()=>y+h);yield
}

// ---------- Letras dibujadas a trazos, con la forma de cada letrero ----------
const arcoT=(x,y,r,s,a,b,n)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*PI/180;return [x+r*cos(t),y+s*sin(t)]})
// Cada letra: ancho y trazos en un cuadro de una unidad de alto, y hacia arriba.
const letras={
 H:[.7,[[0,0],[0,1]],[[.7,0],[.7,1]],[[0,.52],[.7,.52]]],O:[.86,arcoT(.43,.5,.43,.5,0,360,16)],
 S:[.6,[...arcoT(.3,.74,.28,.26,30,270,8),...arcoT(.3,.25,.3,.25,80,-150,8)]],P:[.6,[[0,0],[0,1],[.32,1],...arcoT(.32,.72,.28,.28,80,-90,7),[0,.44]]],
 I:[0,[[0,0],[0,1]]],T:[.66,[[0,1],[.66,1]],[[.33,1],[.33,0]]],A:[.8,[[0,0],[.4,1],[.8,0]],[[.16,.34],[.64,.34]]],L:[.52,[[0,1],[0,0],[.52,0]]],
 J:[.46,[[.46,1],[.46,.26],...arcoT(.23,.24,.23,.24,-10,-160,6)]],U:[.7,[[0,1],[0,.34],...arcoT(.35,.34,.35,.34,190,350,8),[.7,.34],[.7,1]]],N:[.7,[[0,0],[0,1],[.7,0],[.7,1]]],
 D:[.72,[[0,0],[0,1],[.28,1],...arcoT(.28,.5,.44,.5,80,-80,9),[.28,0],[0,0]]],E:[.54,[[.54,1],[0,1],[0,0],[.54,0]],[[0,.52],[.46,.52]]],
 C:[.78,arcoT(.43,.5,.43,.5,48,312,13)],R:[.64,[[0,0],[0,1],[.32,1],...arcoT(.32,.73,.28,.27,80,-90,7),[0,.46]],[[.32,.46],[.64,0]]],M:[.86,[[0,0],[0,1],[.43,.28],[.86,1],[.86,0]]],F:[.52,[[.52,1],[0,1],[0,0]],[[0,.52],[.44,.52]]]
}
// Trazo de grosor parejo con las juntas a inglete. P lleva (x, y) del dibujo al muro.
function trazo(k,P,l,g,c){
 const N=l.length,cerrado=N>2&&len(l[0],l[N-1])<1e-6,dir=i=>{const a=l[i],b=l[i+1],d=len(a,b)||1;return [(b[0]-a[0])/d,(b[1]-a[1])/d]}
 const lado=i=>{const a=i?dir(i-1):cerrado?dir(N-2):dir(0),b=i<N-1?dir(i):cerrado?dir(0):dir(N-2),x=-(a[1]+b[1]),y=a[0]+b[0],s=g/max(.5,(x*x+y*y)/2);return [x*s/2,y*s/2]}
 for(let i=1;i<N;i++){
  const a=l[i-1],b=l[i];if(len(a,b)<1e-6)continue
  const u=lado(i-1),v=lado(i)
  k.b.face('solid',[P(a[0]-u[0],a[1]-u[1]),P(b[0]-v[0],b[1]-v[1]),P(b[0]+v[0],b[1]+v[1]),P(a[0]+u[0],a[1]+u[1])],c)
 }
}
export const anchoLetras=(t,h,sep=.24)=>[...t].reduce((s,x)=>s+(x===' '?.5:letras[x][0]+sep),-sep)*h
// En un borde en sentido horario visto desde afuera, u crece hacia la izquierda: las letras empiezan en u y bajan.
export function letrero(k,g,t,u,y,h,{grosor=.17,c='#2b2a28',sep=.24,salida=.12,remates=false}={}){
 let x=u
 for(const q of t){
  if(q===' '){x-=.5*h;continue}
  const [w,...ls]=letras[q],x0=x,P=(a,b)=>k.punto(desde(g,x0-a*h,salida),y+b*h)
  for(const l of ls){
   trazo(k,P,l,grosor,c)
   if(remates)for(const [a,b] of [l[0],l.at(-1)])if(b<.02||b>.98)trazo(k,P,[[a-.12,b<.5?.03:.97],[a+.12,b<.5?.03:.97]],.07,c)
  }
  x-=(w+sep)*h
 }
}

// ---------- Piezas propias ----------
// Torre central: retícula de concreto blanco, antepechos de ladrillo y ventana corrida, sin mantenimiento.
const FT=(a,b,c,d)=>caja(torre,a,b,c,d)
function* reticula(k,cuerpo,y){
 const [p,alto,,,{q}]=cuerpo,h=alto/q
 for(const g of lados(horario(p))){
  const L=g.largo,ciega=L<26
  k.paño(g,0,L,y-3.2,alto+3.2,ciega?'#d9d6ca':'#8f6b58',ciega?'solid':LAD)
  if(ciega){yield;continue}
  for(let f=0;f<q;f++){k.paño(g,0,L,y+f*h+1.15,h-1.75,'#33393a',k.n===2?'glass':'solid',.05);if(k.n===2){k.paño(g,0,L,y+f*h+1.05,.12,'#c2bdac','solid',.12);for(let u=1;u<L;u+=1.36)k.paño(g,u-.04,u+.04,y+f*h+1.15,h-1.75,'#8f918b','solid',.09)}yield}
  const c=round(L/5.3)
  if(k.n)for(let j=0;j<=c;j++){
   const u=min(L-.36,max(0,L*j/c-.18));k.paño(g,u,u+.36,y-3.2,alto+3.2,'#d4d0c2','solid',.24)
   if(k.n===2)for(const [t,d] of [[u+.36,0],[u,1]]){const a=desde(g,t,d?.24:0),b=desde(g,t,d?0:.24);k.b.face('solid',[k.punto(b,y),k.punto(a,y),k.punto(a,y+alto),k.punto(b,y+alto)],'#b9b5a7')}
  }
  k.paño(g,0,L,y+alto-.9,1.7,'#d4d0c2','solid',.26);yield
 }
 k.piso(horario(p),'#56554f',()=>y+alto)
}
function* exagono(k,cuerpo,y){
 const [p,alto,,,{q,tc}]=cuerpo,h=alto/q
 for(const g of lados(horario(p))){
  k.paño(g,0,g.largo,y-3.2,alto+3.2,'#8b4a38',LAD)
  if(g.largo<5)continue
  for(let f=0;f<q;f++){k.paño(g,.7,g.largo-.7,y+f*h+1.2,1.2,'#353b3c',k.n===2?'glass':'solid',.05);if(k.n)k.paño(g,.4,g.largo-.4,y+f*h+1,.16,'#b8b09f','solid',.1)}
  yield
 }
 k.piso(horario(p),tc,()=>y+alto)
}
// Cuerpo de la Carrera 10: base de ladrillo rojo y ventanas corridas partidas por machones.
function* frente(k,cuerpo,y){
 const [p,alto]=cuerpo,gs=lados(horario(p))
 for(const g of gs){
  const L=g.largo;k.paño(g,0,L,y-3.2,alto+3.2,'#d9d5c4');k.paño(g,-.1,L+.1,y+alto-.25,.4,'#4a4742','solid',.1)
  if(L<20)continue
  k.paño(g,0,L,y-3.2,4.5,'#7a3a33',LAD,.06)
  for(const [b,h,m] of [[1.7,2.6,1],[5.7,2.1,1],[9.5,1.3,.45]])if(!k.n)k.paño(g,1,L-1,y+b,h,mezcla('#d9d5c4','#3a4243',m*.8),'solid',.05)
  else for(let u=1,i=0;u<L-4;u+=5.2,i++){
   if(m<1&&i%3===1)continue
   const w=m<1?3.6:4.5;k.paño(g,u,u+w,y+b,h,'#3a4243',k.n===2?'glass':'solid',.05)
   if(k.n===2){for(let t=1;t<4;t++)k.paño(g,u+w*t/4-.04,u+w*t/4+.04,y+b,h,'#6b6f6c','solid',.1);k.paño(g,u-.1,u+w+.1,y+b-.12,.12,'#b8b3a2','solid',.14)}
  }
  yield
 }
 k.piso(horario(p),'#9a978b',()=>y+alto)
 // Pórticos de acero que quedaron de la cubierta.
 if(k.n)for(let v=6;v<50;v+=7.2){const [a,b,c]=[torre(110,v),torre(119,v),torre(131,v)];k.rod(a,a,y+alto,y+alto+3.4,.12,'#5c5f63');k.rod(b,b,y+alto,y+alto+2.4,.12,'#5c5f63');k.rod(a,c,y+alto+3.4,y+alto+.6,.12,'#6b6e70')}
}
// Portales rojos de la entrada, bajo el volado blanco del costado norte.
export const portales=[54,61,68,75,82,89,96,103]
function* portico(k,cuerpo,y){
 for(const g of lados(horario(cuerpo[0])))k.paño(g,0,g.largo,y-3.2,cuerpo[1]+3.2,'#5b2f2b')
 k.paño(borde(torre(50,2.6),torre(107.4,2.6)),1,56,y+1.2,2.3,'#2f3637',k.n?'glass':'solid',.05);yield
 const g=borde(torre(50,-.6),torre(107.4,-.6))
 for(const u of portales){
  k.prisma(FT(u-.75,u+.75,-2.55,-1.85),y-1.5,6.6,'#a03a35')
  if(k.n){k.prisma(FT(u-.75,u+.75,-2.55,1.4),y+4.3,.8,'#a03a35');k.rod(torre(u,1),torre(u,1),y-1,y+4.3,.38,'#a03a35');yield}
 }
 for(let i=0;k.n&&i<5;i++)k.paño(g,3+i*11.4,10+i*11.4,y+6.6,1.1,'#3a4243',k.n===2?'glass':'solid',.06)
}
function* nombreTorre(k,y){
 // Remate del extremo oriental: «HOSPITAL / SAN JUAN / DE DIOS» alineado a la derecha, y la insignia amarilla y blanca.
 const g=borde(torre(105.4,11.5),torre(105.4,24.4)),h=1.5
 for(const [i,t] of ['HOSPITAL','SAN JUAN','DE DIOS'].entries()){letrero(k,g,t,.7+anchoLetras(t,h),y+31.6-i*2.35,h,{grosor:.2,c:'#3a3630',salida:.16});yield}
 const P=(a,b)=>k.punto(desde(g,11.9-a,.14),y+31.6+b)
 for(const [c,w,d] of [['#c9a043',.4,0],['#efece0',.2,.12]])for(const l of [[[0,.85+d],[.62+d,.85+d],[.62+d,1.5]],[[1.08,1.5],[1.08,.85],[1.6,.85]],[[0,.45-d],[.62,.45-d],[.62,-.1]]])trazo(k,P,l,w,c)
}
// Sobrecubierta de Siberia: láminas blancas sobre pórticos y cerchas de acero negro.
const columnasSiberia=()=>[-31,-15.5,0,15.5,31].flatMap(u=>[[u,-23.4],[u,-4.6]]).concat([[-23,20.5],[-9,20.5],[9.5,20.5],[23,20.5]]).map(([u,v])=>siberia(u,v))
function* sobrecubierta(k,y){
 const M=(u,v)=>siberia(u,v),S=(u,v,h)=>k.punto(M(u,v),y+h),cara=(q,c='#ced3d5')=>{k.b.face('solid',q,c);k.b.face('solid',q.toReversed(),'#8f9598')}
 cara([S(-33,-14,9.6),S(33,-14,9.6),S(33,-25,7.4),S(-33,-25,7.4)]);cara([S(-33,-3,7.4),S(33,-3,7.4),S(33,-14,9.6),S(-33,-14,9.6)],'#c4cacc');yield
 for(const [a,b] of [[-24,-10],[-10,10],[10,24]]){const m=(a+b)/2,h=7+(b-a)*.13;cara([S(a,22,7),S(m,22,h),S(m,-10,h),S(a,-7,7.6)]);cara([S(m,22,h),S(b,22,7),S(b,-7,7.6),S(m,-10,h)],'#c0c6c9');yield}
 for(const p of columnasSiberia())k.rod(p,p,y-2.5,y+7.5,k.n===2?.2:.26,'#2f3133')
 k.prisma(caja(siberia,-1,1,8,10),y,13.4,'#9a5a42','#6e4433',LAD);yield
 if(!k.n)return
 for(const [a,b] of [[M(-32,-24.6),M(32,-24.6)],[M(-24,21.6),M(24,21.6)],[M(-32,-24.6),M(-32,-3.4)],[M(32,-24.6),M(32,-3.4)]]){
  const c=ceil(len(a,b)/2.4);k.rod(a,b,y+6.2,y+6.2,.09,'#2f3133');k.rod(a,b,y+7.2,y+7.2,.09,'#2f3133')
  if(k.n===2)for(let i=0;i<c;i++)k.b.rod('solid','#2f3133',k.punto(entre(a,b,i/c),y+(i%2?7.2:6.2)),k.punto(entre(a,b,(i+1)/c),y+(i%2?6.2:7.2)),.05,.05,4)
  yield
 }
}
// Paso cubierto entre los dos pabellones de la Carrera 10, sobre columnas y con cubierta de teja.
function* paso(k,y0){
 const g=borde([1146.5,10371.2],[1174.6,10373.6]),L=g.largo,y=y0+3.2,p=horario([desde(g,0,1.6),desde(g,L,1.6),desde(g,L,-1.6),desde(g,0,-1.6)])
 k.prisma(p,y,.4,'#cfc8b6');yield* techo(k,p,y+3.3,'dos',{vuelo:.3});yield
 for(const e of lados(p))if(e.largo>5){k.paño(e,0,L,y+.4,.9,'#a98a5a','solid',.02);for(let u=.6;u<L;u+=k.n===2?2.2:6)k.paño(e,u,u+.16,y+1.3,2,'#8c6f47','solid',.02);k.paño(e,0,L,y+3.05,.3,'#8c6f47','solid',.1)}
 for(let i=1;i<6;i++)for(const v of [1.3,-1.3]){const q=desde(g,L*i/6,v);k.rod(q,q,y-6,y,.22,'#d8d3c6')}
 yield
}
// El Materno en obra (2025): malla azul sobre andamios, con un tramo de fachada a la vista.
function* mallas(k,y){
 for(const [a,b,u] of [[6,33,0],[44.4,51.4,0],[52.4,61.4,-.7],[66.6,74.6,-.7],[96,112,0],[114,123,0]]){
  const r=borde(materno(u-.32,b),materno(u-.32,a)),L=r.largo,n=k.n===2?ceil(L/2.4):k.n?ceil(L/6):1
  for(let i=0;i<n;i++){const alto=11.9+((i*7)%4)*.28;k.paño(r,L*i/n,L*(i+1)/n+.01,y+.9,alto-.9,['#2c5f8f','#316a9c','#28587f'][i%3],'solid',.02+(i%2)*.05)}
  if(k.n===2)for(let i=0;i<=n;i+=2){const p=desde(r,L*i/n,.1);k.rod(p,p,y-1.4,y+12.8,.035,'#8d9294')}
  yield
 }
}
function* dermatologico(k,y,ed){
 // Ventanal de la torre, bloque de vidrio en la esquina curva y balcón sobre la entrada.
 const tapado=(p,yo)=>ed.cuerpos.some(c=>c!==yo&&dentro(c[0],...p)),t=ed.cuerpos.find(c=>c[2]==='decoTorre')
 for(const g of lados(horario(t[0]))){
  if(tapado(desde(g,g.largo/2,.8),t))continue
  k.paño(g,1,g.largo-1,y+1.2,8.8,'#b7a98c','solid',.05)
  for(const h of [1.5,5.9]){k.paño(g,1.25,g.largo-1.25,y+h,3.8,vidrio,k.n?'glass':'solid',.1);if(k.n===2){for(let i=1;i<4;i++)k.paño(g,1.25,g.largo-1.25,y+h+i*.95,.06,'#2d2f2f','solid',.13);k.paño(g,g.largo/2-.03,g.largo/2+.03,y+h,3.8,'#2d2f2f','solid',.13)}}
 }
 yield
 const c=ed.cuerpos[1],r=lados(horario(c[0])).find(g=>min(len(g.a,[727.2,10289]),len(g.q,[727.2,10289]))<.1&&min(len(g.a,[728.5,10293]),len(g.q,[728.5,10293]))<.1)
 if(k.n&&r){const m=r.largo/2,n=k.n===2?8:5;k.prisma(Array.from({length:n+1},(_,i)=>{const t=PI*i/n;return desde(r,m-2.4*cos(t),2.1*sin(t))}),y+3.7,1.1,'#dcd4c0','#c8bfa9');for(const u of [-1.7,1.7]){const p=desde(r,m+u,1);k.rod(p,p,y-1,y+3.7,.18,'#cfc5ae')}k.paño(r,m-1.2,m+1.2,y+.1,2.9,'#2f3a3b','glass',.14)}
 yield
}
// Centro de Cáncer Infantil: enchape claro, franjas grises con ventana corrida arriba y muro cortina abajo.
function* cancer(k,cuerpo,y){
 const [p,alto,,,{q}]=cuerpo,h=alto/q
 for(const g of lados(horario(p))){
  const L=g.largo,angosta=L<30
  k.paño(g,0,L,y-3.2,alto+3.2,'#d3cdbf')
  // En la cara de la Caracas la mitad izquierda es vidrio y la derecha lleva el logo.
  const a=angosta?L*.42:1.2,b=L-1.2,oriente=angosta&&g.uz*1>0
  for(let f=1;f<q;f++){
   if(oriente&&f<4){if(f===1){k.paño(g,a,b,y+h*.95,h*3,'#2f3b3f',k.n?'glass':'solid',.05);if(k.n===2){for(let u=a;u<b;u+=1.5)k.paño(g,u-.03,u+.03,y+h*.95,h*3,'#59646a','solid',.09);for(let v=1;v<6;v++)k.paño(g,a,b,y+h*(.95+v/2),.07,'#59646a','solid',.09)}};continue}
   k.paño(g,a,b,y+f*h+.2,h-.5,'#6d6d6b','solid',.03);k.paño(g,a+.2,b-.2,y+f*h+1.2,1.7,'#333c3f',k.n===2?'glass':'solid',.06)
   if(k.n===2){for(let u=a+.2;u<b;u+=1.35)k.paño(g,u-.04,u+.04,y+f*h+1.2,1.7,'#c9cbc6','solid',.1);k.paño(g,a,b,y+f*h+3,.1,'#d3cdbf','solid',.1)}
   if(oriente){k.paño(g,1.6,a-2.4,y+f*h+1.2,1.7,'#333c3f',k.n===2?'glass':'solid',.06)}
   yield
  }
  if(k.n===2)for(let f=1;f<q*2;f++)k.paño(g,0,L,y+f*h/2-.02,.05,'#b9b3a4','solid',.02)
  if(oriente)yield* logoHomi(k,g,y+h*2.1,a)
  yield
 }
 k.piso(horario(p),'#cfcdc5',()=>y+alto)
}
// Conejo de trazo redondo con fonendoscopio y «CENTRO DE CÁNCER INFANTIL HOMI».
function* logoHomi(k,g,y,a){
 const s=3.2,azul='#2f6fbe',P=(u,v)=>k.punto(desde(g,a-.35-u*s,.14),y+v*s)
 trazo(k,P,arcoT(.3,.38,.26,.29,0,360,k.n===2?22:12),.09,azul)
 for(const d of [-1,1])trazo(k,P,arcoT(.3+d*.17,.93,.085,.27,0,360,k.n===2?16:9).map(([x,v])=>[x+d*(v-.7)*.22,v]),.05,azul)
 yield
 if(!k.n)return
 trazo(k,P,arcoT(.3,.4,.035,.03,0,360,8),.05,azul);trazo(k,P,arcoT(.3,.36,.3,.36,215,325,9),.04,azul);trazo(k,P,[[.3,0],[.36,-.05],[.5,-.05]],.035,'#5f8fc4');trazo(k,P,arcoT(.55,-.05,.035,.035,0,360,8),.03,'#5f8fc4')
 const L=a-.35-.72*s
 letrero(k,g,'CENTRO DE',L,y+s*.6,.36,{c:'#3a3d41',sep:.2,grosor:.13});letrero(k,g,'CANCER INFANTIL',L,y+s*.42,.36,{c:'#3a3d41',sep:.2,grosor:.13});yield
 trazo(k,(u,v)=>k.punto(desde(g,L-.36*(.98+u),.12),y+s*.42+.36*v),[[.32,1.12],[.5,1.34]],.13,'#3a3d41')
 letrero(k,g,'HOMI',L,y+s*.12,.74,{c:'#2c3a5c',sep:.26,grosor:.17});yield
}
// Edificio de Santa Clara en franjas horizontales de ladrillo y crema.
function* listado(k,cuerpo,y){
 const [p,alto]=cuerpo,n=round(alto/.82)
 for(const g of lados(horario(p))){
  k.paño(g,0,g.largo,y-3.2,alto+3.2,k.n?'#d8c6a6':'#bf9272')
  if(!k.n)continue
  for(let i=0;i<n;i+=2)k.paño(g,-.02,g.largo+.02,y+i*alto/n-(i?0:3.2),alto/n+(i?0:3.2),'#a5583f',LAD,.04)
  if(g.largo>5)for(let u=.8;u<g.largo-2.4;u+=2.6)k.paño(g,u,u+2,y+alto*.62,1.15,vidrio,k.n===2?'glass':'solid',.07)
  yield
 }
 k.piso(horario(p),'#c2c4c2',()=>y+alto)
}
// Portada de La Misericordia: dos pilares de piedra con remate, alas de ladrillo de borde curvo y machones.
const [px,pz,pg]=D.portada,PM=marco(px,pz,pg)
export const cuerposPortada=[[-4.1,1.9],[4.1,1.9],[-10.3,1.3],[10.3,1.3],[-6.6,3.1],[-8.9,1.5]].concat([[7.4,4.7]])
function* portadaCaracas(k){
 const y=k.altura(px,pz)+.1,piedra='#a19c8b',lad='#a8573d',caj=(a,b,c,d,v,h,col,m)=>k.prisma(caja(PM,a,b,c,d),y+v,h,col,col,m)
 for(const s of [-1,1]){
  const o=(a,b)=>s>0?[a,b]:[-b,-a]
  // Pilares altos y machones de las puntas, con remate en cono rebajado.
  for(const [a,b,h] of [[3.15,5.05,6.3],[9.65,10.95,4.1]]){const [m,n]=o(a,b);caj(m,n,-.75,.75,-1.4,h+1.4,piedra);if(k.n){const w=(b-a)*.22;for(const v of [-.77,.77])k.prisma(caja(PM,m+w,n-w,v-.02,v+.02),y+.9,h-1.7,lad,lad,LAD);caj(m-.18,n+.18,-.93,.93,h,.3,'#b5b09f')}yield* techo(k,caja(PM,m,n,-.75,.75),y+h+.42,'punta',{tc:'#a19c8b',alza:1,vuelo:.15,alero:'#8f8a7a'})}
  // Ala curva: baja del pilar al machón.
  const N=k.n===2?8:3,H=t=>5.2-1.75*(t*t*(3-2*t))
  for(let i=0;i<N;i++){
   const t=i/N,r=(i+1)/N,[m,n]=o(5.05+4.6*t,5.05+4.6*r),[h,g]=s>0?[H(t),H(r)]:[H(r),H(t)],puerta=s<0&&-m<8.6&&-n>7.0
   for(const v of [-.35,.35]){const A=PM(m,v),B=PM(n,v),q=[k.punto(A,y+(puerta?2.5:-1.4)),k.punto(B,y+(puerta?2.5:-1.4)),k.punto(B,y+g),k.punto(A,y+h)];k.b.face(LAD,v>0?q.toReversed():q,lad);const c=[k.punto(PM(m,v*1.25),y+h-.42),k.punto(PM(n,v*1.25),y+g-.42),k.punto(PM(n,v*1.25),y+g),k.punto(PM(m,v*1.25),y+h)];k.b.face('solid',v>0?c.toReversed():c,piedra)}
   k.b.face('solid',[k.punto(PM(m,.44),y+h),k.punto(PM(n,.44),y+g),k.punto(PM(n,-.44),y+g),k.punto(PM(m,-.44),y+h)],'#b5b09f')
  }
  yield
 }
 // Reja de dos hojas, abiertas hacia adentro.
 if(k.n)for(const s of [-1,1])for(let i=0;i<=(k.n===2?14:4);i++){const p=PM(s*3,.8+i*2.9/(k.n===2?14:4));k.rod(p,p,y+.1,y+3.2,.03,'#1d1f20')}
 yield
}
// Puente cubierto entre el Centro de Cáncer y el edificio principal, colgado de tirantes azules.
function* puenteHomi(k){
 const [a,b]=D.puente,g=borde(a,b),L=g.largo,y=k.altura(...entre(a,b,.5))+9.6,p=horario([desde(g,0,1.5),desde(g,L,1.5),desde(g,L,-1.5),desde(g,0,-1.5)])
 k.prisma(p,y,3.3,'#2b3337','#3c4347',k.n?'glass':'solid');yield
 if(!k.n)return
 for(const e of lados(p))if(e.largo>5){k.paño(e,0,L,y-.05,.35,'#1f2426','solid',.05);k.paño(e,0,L,y+3,.35,'#1f2426','solid',.05);if(k.n===2)for(let i=0;i<8;i++){const m=i*L/8;k.rod(desde(e,m,.04),desde(e,m+L/8,.04),y+(i%2?3.1:.2),y+(i%2?.2:3.1),.07,'#1f2426')}}
 for(const v of [-1.5,1.5])for(const t of [.25,.6])k.rod(desde(g,L,v),desde(g,L*t,v),y+11.6,y+3.4,.1,'#3f7fb0')
 yield
}
function* panelesSolares(k,[p,h]){
 const q=horario(p),[a,b,c,d]=q,y=k.altura(...centro(q)),alto=t=>y+h+(len(t,a)<.1||len(t,b)<.1?.7:0)
 k.piso(q,'#20283a',alto);k.piso(q,'#8f9598',t=>alto(t)-.12,'solid',true)
 for(const e of lados(q))k.b.face('solid',[k.punto(e.q,alto(e.q)-.12),k.punto(e.a,alto(e.a)-.12),k.punto(e.a,alto(e.a)+.02),k.punto(e.q,alto(e.q)+.02)],'#aeb3b5')
 yield
 if(!k.n)return
 const L=len(a,b),W=len(a,d),n=max(2,round(L/9)),m=max(1,round(W/11))
 for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){const t=entre(entre(a,b,.03+.94*i/n),entre(d,c,.03+.94*i/n),.06+.88*j/m);k.rod(t,t,y-.8,y+h+.05,.1,'#8f9598')}
 yield
 if(k.n===2)for(let i=1;i<L/2.2;i++){const s=i*2.2/L,u=entre(a,b,s),v=entre(d,c,s),w=.05/L,A=entre(a,b,s+w),B=entre(d,c,s+w);k.b.face('solid',[k.punto(v,alto(d)+.03),k.punto(B,alto(d)+.03),k.punto(A,alto(a)+.03),k.punto(u,alto(a)+.03)],'#5b6577');if(i%12===0)yield}
}
export const postesSolares=()=>D.solares.flatMap(([p])=>{const [a,b,c,d]=horario(p),n=max(2,round(len(a,b)/9)),m=max(1,round(len(a,d)/11)),r=[];for(let i=0;i<=n;i++)for(let j=0;j<=m;j++)r.push(entre(entre(a,b,.03+.94*i/n),entre(d,c,.03+.94*i/n),.06+.88*j/m));return r})
// Muro blanco de la entrada de Santa Clara: rótulo de letra con remates sobre una franja oscura, y el escudo.
function* entradaClara(k){
 const [a,b]=D.muroClara,g=borde(b,a).uz>0?borde(b,a):borde(a,b),L=g.largo,y=k.altura(...entre(a,b,.5))+.1,h=.42
 k.prisma([desde(g,0,0),desde(g,L,0),desde(g,L,-.3),desde(g,0,-.3)],y-1,4.2,'#dedfdb');yield
 const W=anchoLetras('HOSPITAL SANTA CLARA',h,.26)
 k.paño(g,L/2-W/2-.25,L/2+W/2+.25,y+2.2,.72,'#8f8c80','solid',.03)
 if(k.n){letrero(k,g,'HOSPITAL SANTA CLARA',L/2+W/2,y+2.35,h,{sep:.26,grosor:.15,c:'#262624',salida:.06,remates:k.n===2});yield
  // El escudo se ve en foto como un blasón azul de borde claro; su dibujo interior no se lee y no se inventa.
  const E=(m,s)=>[[-.42,.5],[.42,.5],[.42,-.12],[.22,-.42],[0,-.56],[-.22,-.42],[-.42,-.12]].map(([u,v])=>k.punto(desde(g,L/2+u*m,s),y+1.35+v*m)),pinta=(q,c)=>{for(let i=1;i<q.length-1;i++)k.b.face('solid',[q[0],q[i+1],q[i]],c)}
  pinta(E(1.15,.05).reverse(),'#c9cdd2');pinta(E(1,.07).reverse(),'#2b4668')}
 yield
}
const propias={reticula,exagono,frente,portico,cancer,listado}
function* extras(k,ed,y){
 if(ed.id===2219898371){yield* sobrecubierta(k,k.altura(...siberia(0,0))+.2);yield* nombreTorre(k,y)}
 if(ed.id===2219898378)yield* paso(k,y)
 if(ed.id===2220164626)yield* mallas(k,y)
 if(ed.id===2219595284)yield* dermatologico(k,y,ed)
 if(ed.id===D.casaHomi){yield* puenteHomi(k);yield* portadaCaracas(k)}
 if(ed.id===2219275805)yield* entradaClara(k)
}

// ---------- Suelos ----------
function* cinta(s,id,l,w,h,c,m){
 const dir=l.slice(1).map((q,i)=>{const d=len(l[i],q)||1;return [(q[0]-l[i][0])/d,(q[1]-l[i][1])/d]})
 const e=l.map((q,i)=>{const a=dir[max(0,i-1)],b=dir[min(dir.length-1,i)],x=-(a[1]+b[1]),z=a[0]+b[0],t=min(1.6,2/max(.4,x*x+z*z))*w/2;return [[q[0]+x*t,q[1]+z*t],[q[0]-x*t,q[1]-z*t]]})
 for(let i=1;i<l.length;i++){
  const [A,B]=e[i-1],[C,E]=e[i],t=ceil(max(len(A,C),len(B,E))/8)
  for(let j=0;j<t;j++)if(celdaDe(entre(l[i-1],l[i],(j+.5)/t))===id)s.ground([entre(A,C,j/t),entre(A,C,(j+1)/t),entre(B,E,(j+1)/t),entre(B,E,j/t)],h,c,m,true)
  yield
 }
}
function* suelos(k,s,id){
 // El asfalto propio va 1,5 cm por encima de las losas del barrio (.199): a la misma altura se cruzaban en triángulos (source/pisos_encimados.mjs).
 for(const [m,c,p] of pisos)if(celdaDe(centro(p))===id)yield* explanada(s,p,m==='road'?.214:.182,c,m)
 for(const [i,[w,c,m,l]] of caminos.entries())yield* cinta(s,id,l,w,.2+(i%3)*.012,c,m)
 for(const q of D.canchas)if(celdaDe(centro(q))===id&&k.n)for(const g of lados(q)){
  s.strip(g.a,g.q,.12,.2,'#d9dbd0','solid',true)
  if(g.largo<55){const p=desde(g,g.largo/2-3.6),r=desde(g,g.largo/2+3.6);for(const v of [p,r])s.segment(v,.1,v,2.4,.06,'#e6e6e0',true);s.segment(p,2.4,r,2.4,.06,'#e6e6e0',true)}
  yield
 }
}
// Un solo piso para todo el edificio: el terreno de la ciudad trae lomas de hasta 2 m dentro de una huella.
// Los conjuntos largos llevan cada cuerpo en su propio nivel.
const sueltos=new Set(['ruina','blancoSucio','toleteCiego'])
function nivel(altura,ps){const h=ps.flat().map(q=>altura(...q)),m=h.reduce((a,v)=>a+v,0)/h.length;return m+(max(...h)-m)*.6+.15}
export function* dibujar(b,t,n,_d,altura,T){
 const id=t.id;if(!celdasHospitales.includes(id))return
 const k={...herramientas(b,altura,T),T,n},s=tools(b,altura,T,n)
 for(const ed of edificios){
  if(ed.celda!==id)continue
  const largo=ed.cuerpos.length>12,comun=nivel(altura,(ed.base?ed.cuerpos.slice(0,ed.base):largo?ed.cuerpos.filter(c=>!sueltos.has(c[2])||c[4]?.y):ed.cuerpos).map(c=>c[0]))
  for(const [i,c] of ed.cuerpos.entries()){
   const y=largo&&sueltos.has(c[2])&&!c[4]?.y?nivel(altura,[c[0]]):comun
   if(propias[c[2]]){yield* propias[c[2]](k,c,y);continue}
   yield* muros(k,c,y,ed.cuerpos,ed.puertas.filter(q=>q[0]===i))
   const arriba=y+(c[4]?.y??0)+c[1]
   if(c[3]==='mansarda')yield* mansarda(k,c[0],arriba,ed.cuerpos,c);else yield* techo(k,c[0],arriba,c[3],{...c[4],alero:estilos[c[2]]?.alero})
  }
  yield* extras(k,ed,comun);yield
 }
 for(const [x,z,f,l,w,h,c] of D.casetas)if(celdaDe([x,z])===id){const y=k.altura(x,z),p=D.rect(x,z,f,l,w);k.prisma(p,y-1.2,h+1.2,c,'#8d8a82',LAD);k.prisma(D.rect(x,z,f,l+1.2,w+1.2),y+h,.3,'#b4b0a5');for(const g of lados(horario(p)))if(g.largo>3)k.paño(g,.8,g.largo-.8,y+1.1,1.1,vidrio,n===2?'glass':'solid',.03);yield}
 for(const q of D.solares)if(celdaDe(centro(q[0]))===id)yield* panelesSolares(k,q)
 yield* suelos(k,s,id)
}
