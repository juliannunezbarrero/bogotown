// La Sexta (Avenida de los Comuneros y Avenida Calle 6), de la Carrera 3 Este a la 47: separador de pasto, Canal Comuneros,
// árboles leídos en la ortoimagen, potreros de San Bernardo, patio de buses y los edificios que se reconocen.
// Datos en calle6Datos.js y calle6Canal.js (source/calle6). El trazador es el
// de avenidaJimenez.js y el canal lo dibuja canalSanFrancisco.js. Sin materiales ni texturas nuevas: el detalle va sólo en las
// caras que dan a la calle y de cerca; lo demás es una pieza por franja con las ventanas del material `urbano`.
import {taller,vidrio,frentes,cadena,letras} from './avenidaJimenez.js'
import {lisa,aviso} from './calle19.js'
import {piezas} from './casasPiezas.js'
import {trazarCanal,cortesDe} from './canalSanFrancisco.js'
import {cortarFranja} from './recortes.js'
import {tramosComuneros,zanjas,aguaVieja,aguaQueda} from './calle6Canal.js'
import {edificios,calles,avenida,cuadros,separador,arboles,potreros,losaPatio,bordePatio,cercas} from './calle6Datos.js'
const {hypot,round,max,min,floor,ceil,cos,sin,PI,abs,atan2}=Math
const celdaDe=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)
const media=r=>r.reduce(([x,z],p)=>[x+p[0]/r.length,z+p[1]/r.length],[0,0])
const dentro=(x,z,r)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[e,f]=r[j];if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c}return c}
const mezcla=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
const azar=(a,b)=>{const s=sin(a*127.1+b*311.7)*43758.5453;return s-floor(s)}
const propios=new Map(Object.entries(edificios).map(([c,l])=>[c,new Set(l.map(f=>f[0]))]))
export const sustituye=(id,celda)=>!!propios.get(celda)?.has(id)
// Cubiertas de las bombas de la 27 y la 36, que el mapa traía como casas: [centro, largo, fondo, giro, color].
const bombas=[{celda:'-2_37',id:2217907756,x:-597,z:9253.8,l:18.5,f:7.4,g:.2,c:'#c9282d',b:'#1f2124'},{celda:'-6_36',id:2216441352,x:-1603.4,z:9008,l:29,f:8.2,g:.36,c:'#e8792b',b:'#2b4f9c'}]
// En San Bernardo queda dibujada una casa que ya no existe.
const demolidos=[2220152320,2220152321]
const quitar=new Set([...Object.values(edificios).flat().flatMap(l=>l[1]),...bombas.map(b=>b.id),...demolidos])

// ---------- Datos de la celda ----------
// Los cuadros y las secciones del separador se buscan por cajas de 64 m.
const cajon=(x,z)=>floor(x/64)*4096+floor(z/64)
const porCajon=(lista,caja)=>{const m=new Map;for(const q of lista){const [a,b,c,d]=caja(q);for(let i=floor(a/64);i<=floor(c/64);i++)for(let j=floor(b/64);j<=floor(d/64);j++){const k=i*4096+j;(m.get(k)??m.set(k,[]).get(k)).push(q)}}return m}
const enCuadros=porCajon(cuadros,q=>[min(...q.map(p=>p[0])),min(...q.map(p=>p[1])),max(...q.map(p=>p[0])),max(...q.map(p=>p[1]))])
const secciones=porCajon(separador,([x,z])=>[x-6,z-6,x+6,z+6])
export const entreCalzadas=(x,z)=>!!enCuadros.get(cajon(x,z))?.some(q=>dentro(x,z,q))
// Lo pregunta ciudad.js por cada losa del borde: medio ancho del pasto en ese punto.
export function separadorVerde(x,z){
 let W=0,m=3.2
 for(const [a,b,u,v,w] of secciones.get(cajon(x,z))??[]){const s=abs((x-a)*u+(z-b)*v),o=abs((z-b)*u-(x-a)*v);if(s<m&&o<w+1.25){m=s;W=min(2.57,max(.36,w+.04))}}
 return W
}
// El sardinel de la avenida es gris; los pintados son de las calles de barrio.
const enAvenida=porCajon(avenida,([a,b,c,d,w])=>[min(a,c)-w-2,min(b,d)-w-2,max(a,c)+w+2,max(b,d)+w+2])
separadorVerde.sinPintar=(x,z)=>entreCalzadas(x,z)?2:enAvenida.get(cajon(x,z))?.some(([a,b,c,e,w])=>{const u=c-a,v=e-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));return hypot(x-a-t*u,z-b-t*v)<w+1.5})?1:0
export const celdas6=[...new Set([...Object.keys(edificios),...Object.keys(arboles),...Object.keys(zanjas),...separador.map(([x,z])=>celdaDe(x,z)),...cuadros.map(q=>celdaDe(...media(q))),...potreros.flatMap(r=>[media(r),...r].map(p=>celdaDe(...p))),...[losaPatio,bordePatio[0]].map(r=>celdaDe(...media(r)))])]
const conPrado=new Set([...cuadros.filter(q=>media(q)[0]<-940).map(q=>celdaDe(...media(q))),...potreros.flatMap(r=>[media(r),...r].map(p=>celdaDe(...p)))])
export function arboladoOnce(id,d){
 d[1]=d[1].filter(p=>!quitar.has(p[0]))
 // Lo que va encima de un basamento no choca aparte: lo hace el basamento.
 for(const [pid,,pisos,uso,r,med,,sobre] of edificios[id]??[])if(!sobre)d[1].push([pid,min(pisos,28),uso,r.map(p=>[...p]),med])
 const vieja=aguaVieja[id];if(vieja)d[2]=d[2].filter(([t,r])=>!vieja.some(([k,x,z])=>k===t&&abs(r[0][0]-x/10)<.06&&abs(r[0][1]-z/10)<.06))
 for(const [t,r] of aguaQueda[id]??[])d[2].push([t,r.map(p=>[...p])])
 for(const r of zanjas[id]??[])d[2].push([3,r.map(p=>[...p]),'canal'])
 for(const r of bordePatio)if(celdaDe(...media(r))===id)d[2].push([1,r.map(p=>[...p])])
 // Del canal al occidente el prado también lo pone el piso base: con las dos láminas, una asomaba sobre la otra en parches
 // de otro tono. La zona queda sólo para el mapa.
 for(const q of d[2])if(q[0]===1&&!q[2]&&q[1].length&&media(q[1])[0]<-950&&entreCalzadas(...media(q[1]))&&q[1].filter(p=>entreCalzadas(...p)).length>=q[1].length*.5)q[2]='mapa'
 // El piso base trae un verde más oscuro que el de las zonas: aquí van los dos con el mismo.
 if(d[0]&&conPrado.has(id))d[0].tonoPasto??=0x99d49d
 // El pasto de los potreros lo pone el piso base (pradoBase): aquí sólo va su contorno, para el mapa.
 for(const r of potreros)if(celdaDe(...media(r))===id)d[2].push([1,r.map(p=>[...p]),'mapa'])
 d[3]=d[3].filter(([x,z])=>!entreCalzadas(x,z)&&!zanjas[id]?.some(r=>dentro(x,z,r))&&!(dentro(x,z,losaPatio)))
 for(const [x,z,h,t,desde] of arboles[id]??[])d[3].push([x,z,h,t,undefined,desde])
}
// Suelo de pasto sin una cara más: los potreros y, del canal al occidente, todo lo que hay entre las dos calzadas. Así el
// terreno que asoma entre las caras grandes del prado deja de verse como manchas de concreto.
const enPotrero=porCajon(potreros,r=>[min(...r.map(p=>p[0])),min(...r.map(p=>p[1])),max(...r.map(p=>p[0])),max(...r.map(p=>p[1]))])
export const pradoBase=()=>(x,z)=>!!enPotrero.get(cajon(x,z))?.some(r=>dentro(x,z,r))||x<-940&&entreCalzadas(x,z)
export const cortar127=cortarFranja(cortesDe(tramosComuneros),p=>[max(1,p[4]-.3),max(1,p[5]-.3)])
// Zócalo de concreto angosto, como en la foto: 7 m de revestimiento y un hilo de agua en el centro.
const seccion=(semi,hondo)=>{const fondo=min(1.1,semi*.45);return {fondo,corona:min(3.6,semi-.45),alto:min(1.3,hondo-.7)}}
// De lejos, un perfil de cada cuatro; a media distancia, uno de cada tres.
const ralos=Object.fromEntries(Object.entries(tramosComuneros).map(([c,l])=>[c,[4,3].map(q=>l.map(t=>({...t,perfiles:t.perfiles.filter((_,i,p)=>i%q===0||i===p.length-1)})))]))
const partir=(a,b,m)=>{const n=max(1,ceil(hypot(b[0]-a[0],b[1]-a[1])/m));return Array.from({length:n},(_,i)=>[mezcla(a,b,i/n),mezcla(a,b,(i+1)/n)])}
export function murosInstitucionales(id,rect){
 for(const [p] of cercas)for(let i=1;i<p.length;i++)for(const [a,b] of partir(p[i-1],p[i],24)){const x=(a[0]+b[0])/2,z=(a[1]+b[1])/2;if(celdaDe(x,z)===id)rect(x,z,hypot(b[0]-a[0],b[1]-a[1]),.16,atan2(b[1]-a[1],b[0]-a[0]))}
 for(const q of bombas)if(q.celda===id)for(const s of [-.34,0,.34])rect(q.x+cos(q.g)*q.l*s,q.z+sin(q.g)*q.l*s,1,3.4,q.g)
 if(id==='2_37'||id==='2_38')for(const [x,z] of buses)if(celdaDe(x,z)===id)rect(x,z,18.4,2.6,GIRO)
 if(id==='8_39')for(const [a,b] of lados(vallaObra))rect((a[0]+b[0])/2,(a[1]+b[1])/2,hypot(b[0]-a[0],b[1]-a[1]),.2,atan2(b[1]-a[1],b[0]-a[0]))
}
const lados=r=>r.map((p,i)=>[p,r[(i+1)%r.length]])
const vallaObra=[[2012.5,9774.5],[2017,9789.2],[2037.5,9783.6],[2036.4,9772.2]]

// ---------- Fachadas por franjas verticales ----------
// Cada franja: [ancho en m, material, color, ventana]. Ventana: [cuántas, ancho, alto, 'balcon' o altura del antepecho].
const C='concretoFoto',L='ladrilloFoto',S='solid'
const E={
 // Piedra y ladrillo de los años sesenta: antepechos ladrillo entre placas de concreto.
 caracas6p:{hb:3.4,hp:3.1,franjas:[[3.5,L,'#8f4e3a',[1,3.1,1.45]]],losa:'#aaa398',lejos:'#8d6b58'},
 caracas3p:{hb:3.5,hp:3.2,franjas:[[3.6,L,'#9a5540',[1,3.2,1.5]]],losa:'#b0a99c',lejos:'#936c58'},
 caracas2p:{hb:3.4,hp:3.2,franjas:[[3.8,C,'#aaa497',[1,2.4,1.3]]],losa:'#b8b2a5',lejos:'#a49d90'},
 // Edificio curvo: ladrillo con ventana corrida de marco blanco, franja verde sobre los locales.
 curvo:{hb:4.2,hp:2.72,franjas:[[3.3,L,'#a45f45',[1,2.75,1.4]]],marco:'#e3e1da',bajo:'locales',faja:'#4d8f3c',lejos:'#92604b'},
 curvoBase:{hb:4,hp:3,franjas:[[4.4,C,'#b7b2a6']],bajo:'locales',lejos:'#aaa598'},
 franjas18:{hb:2.9,hp:2.66,franjas:[[3.6,S,'#dcdad5',[1,2.7,1.55]],[2.7,L,'#c0623f',[1,1.35,1.4]],[2.5,S,'#5a4642',[1,1.1,1.35]],[3.6,S,'#dcdad5',[1,2.7,1.55]],[2.5,S,'#5a4642',[1,1.1,1.35]],[2.7,L,'#c0623f',[1,1.35,1.4]]],reja:true,lejos:'#a47d6c'},
 avantiBase:{hb:4.4,hp:3.1,franjas:[[4.6,C,'#d8d2c2',[1,4,1.5]]],bajo:'vestibulo',base:'#4a4c50',losa:'#e6e1d3',lejos:'#c4beb0'},
 avanti:{hb:2.75,hp:2.75,franjas:[[4.6,C,'#d9d1bd',[2,.9,1.05]],[8.6,S,'#dedcd6',[2,3.4,1.9,'balcon']],[3.6,S,'#77756f',[2,.9,1.05]],[2,S,'#5d5c59',[1,.8,1.05]],[2.2,S,'#33343a'],[2,S,'#5d5c59',[1,.8,1.05]],[3.6,S,'#77756f',[2,.9,1.05]],[8.6,S,'#dedcd6',[2,3.4,1.9,'balcon']],[4.6,C,'#d9d1bd',[2,.9,1.05]]],angosto:[[4,C,'#d9d1bd',[1,1,1.1]]],lejos:'#b8b3a6',alero:'#cfcabd'},
 amaro:{hb:3.3,hp:2.6,franjas:[[5.4,L,'#b85f40',[2,1.7,1.5],'#9ba1a9'],[1.9,S,'#8e96a0',[1,.5,.5]],[5.4,L,'#b85f40',[2,1.7,1.5],'#c3c4bf'],[3.2,S,'#6c737f',[1,1.2,1.35]],[10.4,S,'#bcbdb7',[4,1.35,1.4]],[3.2,S,'#6c737f',[1,1.2,1.35]],[5.4,L,'#b85f40',[2,1.7,1.5],'#c3c4bf'],[1.9,S,'#8e96a0',[1,.5,.5]],[5.4,L,'#b85f40',[2,1.7,1.5],'#9ba1a9']],angosto:[[4.4,L,'#b85f40',[1,1.6,1.4]]],reja:true,lejos:'#a27a69'},
 amaroBase:{hb:3.2,hp:3,franjas:[[4,L,'#b85f40',[1,2,1.4]]],lejos:'#a5604a'},
 balcones31:{hb:7.4,hp:2.72,franjas:[[2.6,L,'#b3623f',[1,1.3,1.4]],[4.6,S,'#d9971f',[1,3.4,1.9,'balcon']],[2.4,S,'#a5a5a8',[1,1.5,1.4]],[1.5,L,'#b3623f'],[3.2,C,'#b7b09c',[1,1.6,1.9,'balcon']]],bajo:'locales',zocalo:[L,'#a9583a',4,6.6,'#7f858a'],lejos:'#ab7a4c'},
 idic:{hb:3.1,hp:3.05,franjas:[[4.4,L,'#b9583b',[1,1.7,1.45]],[2.2,S,'#9b988e'],[5.6,L,'#b9583b',[2,1.35,1.4]]],ancho:[[6.4,L,'#b9583b',[1,4.6,1.35]]],losa:'#c9c5b8',lejos:'#a86450'},
 muroRojo:{hb:3.4,hp:3.2,franjas:[[6,L,'#8d4633']],costado:[[6,C,'#8c8579']],tubos:'#4f7ba6',lineas:'#cfcac0',lejos:'#824535'},
 mural45:{hb:4.2,hp:4,franjas:[[6,C,'#c9c2b4']],mural:true,lejos:'#8d7a86'},
 bodega45:{hb:4.2,hp:3.6,franjas:[[6,C,'#b9ad93',[1,2,1]]],lejos:'#b0a58d'},
 madecentro:{hb:4.6,hp:3.6,franjas:[[6,S,'#e4dcd8']],bajo:'vitrina',base:'#54565a',lejos:'#d3c4bf'},
 exit:{hb:4.2,hp:2.5,franjas:[[3.8,S,'#dd9a1e']],bajo:'vitrina',base:'#dd9a1e',lejos:'#c08a2c'},
 envia:{hb:3.9,hp:3.1,franjas:[[3.4,C,'#8f3429',[1,1,1.6]]],bajo:'locales',lejos:'#a5352b'},
 tolete24:{hb:3.6,hp:3.2,franjas:[[3.4,L,'#b5633f',[1,.95,1]]],pintas:true,lejos:'#a9603f',altas:true},
 bancolombia:{hb:4.1,hp:3.2,franjas:[[4.4,C,'#a88a55']],bajo:'vitrina',base:'#46362f',lejos:'#8c7450'},
 piedra4p:{hb:3.4,hp:2.95,franjas:[[3.1,C,'#a99877',[1,1.9,1.3]]],marco:'#d8d6cf',lejos:'#a09172'},
 rojo31:{hb:3.9,hp:3.5,franjas:[[4.6,C,'#93402f',[1,3.8,1.3]]],bajo:'porton',zocalo:[C,'#2b3558',-.5,.9],lejos:'#8a4436'},
 enObra:{hb:3.2,hp:2.8,franjas:[[4.2,L,'#b59672',[1,1.6,1.6]],[2.4,L,'#b59672',[1,.5,1.5]]],costado:[[5,C,'#8f8a80']],vacio:true,lejos:'#a78a66'},
 novo:{hb:2.9,hp:2.62,franjas:[[3.3,L,'#8a5c47',[1,1.4,1.35]],[2.2,L,'#8a5c47',[1,.8,1]]],marco:'#dedcd5',lejos:'#7d5a49'},
 mural8:{hb:4.2,hp:3.8,franjas:[[7,C,'#4f9fc9']],costado:[[7,C,'#b3aea3']],lejos:'#8fa3aa'},
 gaitan:{hb:3.7,hp:3.4,franjas:[[5.2,C,'#d6d2c9',[1,3.6,1.1]]],zocalo:[L,'#b7643f',-.5,3.5],lejos:'#c0aea0'},
 vinotinto:{hb:3.9,hp:3.1,franjas:[[4,C,'#4b2226',[1,3.5,1.7]]],losa:'#c8a874',bajo:'porton',lejos:'#5d3c38'},
 conjunto38:{hb:2.8,hp:2.6,franjas:[[4.3,L,'#a8674d',[1,1.6,1.25]]],marco:'#e0ded7',lejos:'#97644f'},
}
const alturaDe=(e,p)=>e.hb+(p-1)*e.hp
// Metros a la calle más cercana: el detalle llega a 20 m del borde de la avenida y a 8 en las transversales.
export const lejos=(x,z)=>{
 let m=99
 for(const [a,b,c,e,w,es] of calles){const u=c-a,v=e-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));m=min(m,hypot(x-a-t*u,z-b-t*v)-w+(es?14:26))}
 return m
}
// Reparte el patrón de franjas a lo largo del frente: [desde, hasta, franja].
function repartir(e,l,frente){
 const f=!frente&&e.costado||(l<24&&e.angosto)||(l>22&&e.ancho)||e.franjas,P=f.reduce((s,q)=>s+q[0],0),N=max(1,round(l/P)),k=l/(N*P),o=[]
 // Un frente más corto que medio patrón toma sólo las primeras franjas.
 if(l<P*.6){let s=0;const t=[];for(const q of f){if(s&&s+q[0]/2>l)break;t.push(q);s+=q[0]}let u=0;for(const q of t){o.push([u,u+=q[0]*l/s,q])}return o}
 for(let i=0,u=0;i<N;i++)for(const q of f)o.push([u,u+=q[0]*k,q])
 return o
}
function ventanas(k,c,e,u,w,q,y,j,cerca){
 const v=q[3];if(!v)return
 const [n,an,hv,tipo]=v,m=(w-u)/n,a=min(an,m-.25),yv=y+(tipo==='balcon'?.12:e.altas?1.7:min(.95,e.hp-hv-.35))
 if(q[4])k.pano(c,u+.1,w-.1,yv,yv+hv,.02,S,q[4])
 for(let i=0;i<n;i++){
  const s=u+(i+.5)*m
  if(e.vacio)k.pano(c,s-a/2,s+a/2,yv,yv+hv,.04,S,'#2a2826');else vidrio(k,c,s-a/2,s+a/2,yv,yv+hv,.045)
  if(!cerca||j>5)continue
  if(e.marco)k.pano(c,s-a/2-.08,s+a/2+.08,yv-.08,yv+hv+.08,.03,S,e.marco)
  if(a>1&&!e.vacio)k.pano(c,s-.03,s+.03,yv,yv+hv,.06,S,e.marco??'#d6d4cd')
 }
 if(tipo==='balcon'){k.repisa(c,u+.15,w-.15,y-.12,y+.08,.95,S,q[2],true,cerca);if(cerca)k.pano(c,u+.15,w-.15,y+.45,y+1.05,.93,'glass','#8b989c',[0,-1024,1,-1024,1,-1023.001,0,-1023.001])}
}
const avisos=['#7d2a2c','#2b3036','#33506b','#b9b3a4','#c0392f','#d1a12e','#40584a','#23272a']
function bajos(k,c,e,y0,semilla){
 const alto=e.hb-.5
 if(e.bajo==='vestibulo'||e.bajo==='vitrina'){const N=max(1,round(c.L/4.2)),m=c.L/N;for(let i=0;i<N;i++){vidrio(k,c,i*m+.35,(i+1)*m-.35,y0+.15,y0+alto-.5,.05);k.pano(c,(i+.5)*m-.04,(i+.5)*m+.04,y0+.15,y0+alto-.5,.07,S,'#2a2c2e')}return}
 if(e.bajo==='porton'){if(c.L>6){const u=c.L*.62;k.pano(c,u-2.4,u+2.4,y0-.2,y0+3.2,.06,S,'#8d815f');for(let i=1;i<6;i++)k.pano(c,u-2.4+i*.8-.03,u-2.4+i*.8+.03,y0-.2,y0+3.2,.08,S,'#6b6148')}return}
 const N=max(1,round(c.L/4.2)),m=c.L/N
 for(let i=0;i<N;i++){
  const u=i*m,w=u+m,s=azar(i,semilla),piso=k.altura(...c.en((u+w)/2))+.25,t=min(2.8,y0+alto-piso-.7);if(t<1.7)continue
  if(s<.45)k.pano(c,u+.25,w-.25,piso,piso+t,.05,S,['#7f8386','#44598a','#8c8a82'][i%3]);else vidrio(k,c,u+.25,w-.25,piso+.05,piso+t,.05)
  k.repisa(c,u+.15,w-.15,piso+t+.08,piso+t+.7,.14,S,avisos[floor(s*83)%8],true,true)
 }
}
function* torre(k,l,n){
 const [pid,,pisos,uso,r,,clave,sobre]=l,e=E[clave],[X,Z]=media(r),caras=frentes(l,lejos)
 const piso=sobre?k.altura(X,Z)+sobre-1.4:0,q=sobre?{...k,altura:()=>piso}:k,f=caras.filter(a=>a[0]===2).sort((a,b)=>b[1].L-a[1].L)[0]??caras[0]
 const y0=max(q.altura(...f[1].en(f[1].L/2)),q.altura(...f[1].en(0))-.6,q.altura(...f[1].en(f[1].L))-.6)+.2,top=y0+alturaDe(e,pisos),semilla=pid%977,borde=top+.7
 for(const [t,c] of caras){
  if(c.L<.4)continue
  const suelo=min(...c.P.map(p=>q.altura(...p)))-.4,cerca=n===2&&t===2&&!sobre
  if(n<2||t<2){
   // Una pieza por franja, o por cara si es angosta o está tapada.
   const R=t&&c.L>7&&(n||c.L>20)?repartir(e,c.L,t===2):[[0,c.L,[0,0,e.lejos]]],suma=[]
   for(const [u,w,g] of R){const z=suma.at(-1);if(z&&z[2]===g[2])z[1]=w;else suma.push([u,w,g[2],g[3]])}
   for(const [u,w,col,v] of suma){const Q=c.cortes(u,w);for(let i=1;i<Q.length;i++)lisa(k,c.en(Q[i-1],0,1),c.en(Q[i],0,-1),suelo,borde,pisos,!t||e.mural||t===1&&c.L<5||!v&&suma.length>1||!e.franjas.some(a=>a[3])?2:0,col,uso)}
   if(n===1&&e.mural&&t===2)mural(q,c,y0,top,n,semilla)
   if(!(n%4))yield
   continue
  }
  const R=repartir(e,c.L,true)
  for(const [u,w,g] of R)k.pano(c,u,w,e.bajo||e.zocalo?y0+e.hb-.3:suelo,borde,0,g[1],g[2])
  if(e.bajo||e.zocalo){const [m,col]=e.zocalo??[C,e.base??R[0][2][2]];k.pano(c,0,c.L,suelo,y0+e.hb-.3,0,e.base?C:m,e.base??col);if(e.zocalo?.[2]>=0)k.pano(c,.4,c.L-.4,y0+e.zocalo[2],y0+e.zocalo[3],.05,S,e.zocalo[4]??col)}
  for(let j=e.altas?pisos-1:e.bajo||e.hb>4?1:0;j<pisos;j++){
   const y=j?y0+e.hb+(j-1)*e.hp:y0
   for(const [u,w,g] of R)ventanas(k,c,e,u,w,g,y,j,true)
   if(e.losa)k.repisa(c,0,c.L,y-.16,y+.12,.12,C,e.losa,false,j<4)
   if(j%4===3)yield
  }
  if(e.bajo)bajos(k,c,e,y0,semilla)
  if(e.faja)k.repisa(c,0,c.L,y0+e.hb-.75,y0+e.hb-.2,.45,S,e.faja)
  if(e.reja&&c.L>8)antejardin(k,c)
  if(e.mural)mural(q,c,y0,top,n,semilla)
  yield
 }
 k.suelo(r,top+.02,C,'#8f8b83')
 if(e.alero&&n)for(const [t,c] of caras)if(t===2&&c.L>20)k.repisa(c,2,c.L-2,borde+1.6,borde+1.85,.5,S,e.alero)
 if(n===2&&pisos>4)k.caja([X,Z],top,4.4,2.8,3.4,C,'#a39d92',.4)
 yield
 if(rasgos[clave])yield* rasgos[clave](q,caras,y0,n,l,top)
}
// Murete pintado y reja negra por delante de las torres.
function antejardin(k,c){
 const v=3.1;if(k.enCalle(...c.en(c.L/2,v+.4)))return
 for(let u=0;u<c.L;u+=6){const w=min(c.L,u+6),A=c.en(u,v),B=c.en(w,v),y=min(k.altura(...A),k.altura(...B))
  k.pano(c,u,w,y-.2,y+.75,v,C,['#a8715c','#8d8f94','#b08a72'][(u/6|0)%3]);k.pano(c,u,w,y+.75,y+.82,v,S,'#26272a');k.pano(c,u,w,y+2.2,y+2.27,v,S,'#26272a');for(let s=u+.1;s<w;s+=.42)k.pano(c,s,s+.05,y+.8,y+2.35,v,S,'#26272a')}
}
// ---------- Mural de triángulos de la fábrica de la 45 ----------
const tonos=['#c8447a','#e0b93a','#2f4fa0','#3f9a8e','#d9743a','#7a3f86','#e59aa0','#3a7fc0','#7fb04a','#a8333a','#e8d9a8','#2b3560']
const PINTAS=Object.keys(piezas).filter(q=>/^b(ca_)?q\d+$/.test(q))
function mural(k,c,y0,top,n,semilla){
 if(c.L<5)return
 const N=max(1,round(c.L/(n===2?2.8:7))),m=c.L/N,F=n===2?3:1,h=(top-y0+.6)/F
 for(let i=0;i<N;i++)for(let j=0;j<F;j++){
  const u=i*m,w=u+m,y=y0-.1+j*h,Y=y+h,P=(a,b)=>k.V(c.en(a,.05),b),s=azar(i+j*7,semilla),A=tonos[floor(s*12)],B=tonos[(floor(s*12)+1+floor(azar(i,j+3)*10))%12]
  if((i+j)%2){k.b.face(S,[P(u,y),P(w,y),P(w,Y)],A);k.b.face(S,[P(u,y),P(w,Y),P(u,Y)],B)}
  else{k.b.face(S,[P(u,y),P(w,y),P(u,Y)],A);k.b.face(S,[P(w,y),P(w,Y),P(u,Y)],B)}
 }
 if(n<2)return
 // Ventanas altas de reja blanca en los módulos del centro.
 for(let u=3;u+7<c.L;u+=11.2)for(let i=0;i<3;i++)k.pano(c,u+i*2,u+i*2+1.6,top-2.1,top-.7,.08,'glass','#c4c9c4',[i,-1024,i+.999,-1024,i+.999,-1023.001,i,-1023.001])
}
function pintar(k,c,u,y,w,h,i){
 const [A,G,E,J,,,fam='']=piezas[PINTAS[i%PINTAS.length]],m='carpinteria'+fam;if(!k.mats?.[m])return
 const a=c.en(u-w/2,.09),b=c.en(u+w/2,.09);k.b.face(m,[k.V(a,y-h/2),k.V(b,y-h/2),k.V(b,y+h/2),k.V(a,y+h/2)],'#ffffff',[A,1-G,E,1-G,E,1-J,A,1-J])
}
// ---------- Letras y rasgos ----------
letras.D??=[7.4,[[0,0,2.6,0,2.6,10,0,10],[2.6,0,5.4,0,7.4,2,2.6,2.1],[4.8,2,7.4,2,7.4,8,4.8,8],[2.6,7.9,7.4,8,5.4,10,2.6,10]]]
// Minúsculas de Envía: la e lleva la cola que cruza hacia la izquierda.
const envia=[[9,[[0,3.4,2.2,3.4,2.2,6.6,0,6.6],[0,3.4,1.8,.6,7.4,.6,2.2,3],[0,6.6,2.2,6.6,6,8.4,1.8,8.8],[5.6,7,8,6.6,6,8.8,3.8,8.6],[-3,4,8,4.6,8,6.6,5.8,5.9]]],[7.4,[[0,.6,2.1,.6,2.1,8.4,0,8.4],[2.1,6.2,5,6.4,4.4,8.6,2.1,8],[4.6,.6,6.7,.6,6.7,7,4.4,8.4]]],[7,[[2.4,.6,4.4,.6,2.1,8.4,0,8.4],[2.4,.6,4.4,.6,6.8,8.4,4.7,8.4]]],[3,[[0,.6,2.1,.6,2.1,8.4,0,8.4],[.4,9.4,2.6,9.4,3.6,11.4,1.8,11.4]]],[7,[[0,1.8,2.1,2.2,2.1,4.2,0,4],[0,1.8,1.4,.6,4.6,.8,2.1,2.2],[0,4,2.1,4.2,4.6,5.6,.8,5.4],[4.5,.6,6.6,.6,6.6,7.4,4.5,7],[.6,7,2.6,6.4,6.6,7.4,5,8.6]]]]
function poligono(k,c,p,u,y,s,v,color,sesgo=0){const q=[];for(let i=0;i<p.length;i+=2)q.push(k.V(c.en(u+p[i]*s+p[i+1]*s*sesgo,v),y+p[i+1]*s));k.b.face(S,q,color)}
const alNorte=c=>c.en(c.L/2,1)[1]<c.en(c.L/2)[1]-.6,alSur=c=>c.en(c.L/2,1)[1]>c.en(c.L/2)[1]+.6
const mayor=(caras,f=()=>true)=>caras.filter(q=>q[0]===2&&f(q[1])).sort((a,b)=>b[1].L-a[1].L)[0]?.[1]
const rasgos={
 // Torreta de vigas azules y cubiertas de zinc sobre armadura naranja, por encima del muro de ladrillo.
 *muroRojo(k,caras,y,n,l,top){
  const o=[-1559,9030.5],g=.35,z=k.altura(...o)
  k.caja(o,z,14,10.6,9.5,C,'#a9a69b',g);if(n)for(const [h,s] of [[7.2,3],[10.9,3.4]]){
   const P=(a,b,e)=>[o[0]+cos(g)*a-sin(g)*b,o[1]+sin(g)*a+cos(g)*b],q=[P(-8.4,-s-2.4),P(8.4,-s-2.4),P(8.4,s+2.6),P(-8.4,s+2.6)]
   const cara=[k.V(q[3],z+h),k.V(q[2],z+h),k.V(q[1],z+h+2),k.V(q[0],z+h+2)];k.b.face('steel',cara,'#a7a8a4');k.b.face(S,[...cara].reverse(),'#b4603a')
  }
  if(n===2)for(const a of [-7.1,-2.4,2.4,7.1])for(const b of [-4.9,4.9])k.caja([o[0]+cos(g)*a-sin(g)*b,o[1]+sin(g)*a+cos(g)*b],z+5,.5,7.2,.5,S,'#2f5aa8',g)
  yield
  if(n<2)return
  for(const [t,c] of caras)if(t===2&&c.L>10){
   for(const h of [2.2,4.3,6.4])k.pano(c,0,c.L,y+h,y+h+.12,.04,S,'#d3cec4')
   for(let u=4;u<c.L;u+=8.2)k.pano(c,u,u+.16,y-.3,y+6.5,.12,S,'#5b83ab')
   for(let u=7;u+3<c.L;u+=12.4){k.pano(c,u,u+2.6,y+.7,y+1.7,.05,S,'#5e2f24');vidrio(k,c,u+.4,u+2.8,y+5,y+5.7,.05)}
  }
  yield
 },
 // Banda clara con el nombre en letras y la esquina roja.
 *madecentro(k,caras,y,n){
  for(const [t,c] of caras)if(t===2&&c.L>4){
   k.repisa(c,0,c.L,y+4.1,y+7.9,.3,S,'#e9dedb',true,n===2);k.pano(c,0,c.L,y+7.55,y+7.9,.33,S,'#b52a2c')
   const u=c===mayor(caras)?c.L-7.4:0;if(c.L>14){k.repisa(c,max(0,u),max(0,u)+7.4,y+4.1,y+7.95,.42,S,'#c02c2e',true,n===2);if(n===2)aviso(k,c,'MADECENTRO',max(0,u)+3.7,y+5.7,.72,'#f2efec',.44)}
   if(n===2&&c.L>26)aviso(k,c,'MADECENTRO',c.L*.42,y+5.5,1,'#c02c2e',.32)
  }
  yield
 },
 // Tablero negro volado con cuadros de taxi y el nombre inclinado; machones amarillos.
 *exit(k,caras,y,n){
  const c=mayor(caras,alSur);if(!c||c.L<5)return
  k.repisa(c,0,c.L,y+4,y+6.7,1.1,S,'#2c2d30',true,n===2)
  if(n<2)return
  for(let u=0,i=0;u+.3<c.L;u+=.36,i++)k.pano(c,u,u+.36,y+4.05+(i%2)*.18,y+4.23+(i%2)*.18,1.12,S,'#f0efe9')
  const s=min(.115,c.L/98),w=[...'EXIT COCHES'].reduce((a,q)=>a+(q===' '?4:letras[q][0]+1),0)*s;let u=(c.L-w)/2
  for(const q of 'EXIT COCHES'){if(q===' '){u+=4*s;continue}for(const p of letras[q][1])poligono(k,c,p,u,y+5,s,1.13,'#e8b13a',.25);u+=(letras[q][0]+1)*s}
  for(const a of [.5,c.L/2,c.L-.5])k.nervio(c,a,.7,y-.2,y+4,.2,S,'#dd9a1e')
  yield
 },
 // Esquina roja: el tablero de Envía sobre el local y una valla de repuestos, sin texto.
 *envia(k,caras,y,n){
  for(const [t,c] of caras)if(t===2&&c.L>3)k.repisa(c,0,c.L,y+3.3,y+4.5,.22,S,'#c32230',true,n===2)
  const c=mayor(caras,alNorte);if(!c||n<2)return
  const s=.075;let u=.9;for(const [w,g] of envia){for(const p of g)poligono(k,c,p,u,y+3.5,s,.24,'#f4f2ee');u+=(w+.8)*s}
  if(c.L>11){const a=c.L-6.8;k.pano(c,a,a+6.2,y+4.6,y+7.2,.3,S,'#c9d2da');k.pano(c,a,a+6.2,y+4.6,y+5.4,.31,S,'#6c7076');k.pano(c,a+.5,a+2.6,y+5,y+6.2,.32,S,'#e8e9ea');k.pano(c,a+3.3,a+5.4,y+5.1,y+5.9,.32,S,'#33363b');k.pano(c,a+4,a+5.9,y+6.7,y+7,.32,S,'#c32230')}
  yield
 },
 // Faja gris oscura con filete amarillo y las tres franjas del banco.
 *bancolombia(k,caras,y,n){
  const c=mayor(caras,alSur);if(!c)return
  k.repisa(c,0,c.L,y+5.1,y+6.7,.25,S,'#3d4046',true,n===2);k.pano(c,0,c.L,y+4.95,y+5.1,.27,S,'#e0b52e');k.pano(c,.6,c.L-.6,y+3.5,y+4.8,.05,'glass','#3a4448',[0,-1024,3,-1024,3,-1023.001,0,-1023.001])
  if(n<2)return
  for(const [i,w] of [[0,1.5],[1,1.9],[2,1.5]]){const h=y+5.35+i*.36,u=1.4;k.b.face(S,[k.V(c.en(u,.28),h),k.V(c.en(u+w,.28),h+.12),k.V(c.en(u+w,.28),h+.34),k.V(c.en(u,.28),h+.22)],'#f1f0ec')}
  yield
 },
 // Rejas rojas del patio de adelante.
 *piedra4p(k,caras,y,n){
  const c=mayor(caras,alSur);if(!c||!n)return
  const v=5.4;if(k.enCalle(...c.en(c.L/2,v+.5)))return
  if(n===1){k.pano(c,0,c.L,y,y+3.6,v,S,'#8f4038');return}
  k.pano(c,0,c.L,y+3.5,y+3.75,v,S,'#8d8f92');k.pano(c,0,c.L,y-.2,y+.1,v,S,'#7d3530');for(let u=0;u<c.L;u+=.32)k.pano(c,u,u+.09,y,y+3.5,v,S,'#93403a')
  yield
 },
 *tolete24(k,caras,y,n){
  if(n<2)return
  for(const [t,c] of caras)if(t===2&&c.L>8){for(let u=2.5;u+4<c.L;u+=6.2){k.pano(c,u,u+4,y+.5,y+3.1,.05,S,'#8b8f90');if(k.mats?.carpinteria)pintar(k,c,u+2,y+1.7,3.8,2.2,floor(azar(u,3)*PINTAS.length))}yield}
 },
 // Muro cortina en la esquina de la fábrica de la 31C.
 *rojo31(k,caras,y,n){
  const c=mayor(caras,alNorte)??mayor(caras);if(!c||!n)return
  k.repisa(c,0,min(5.5,c.L),y+2.2,y+7,.35,'glass','#3f4c52');if(n===2)for(let u=0;u<=min(5.5,c.L);u+=1.1)k.pano(c,u-.03,u+.03,y+2.2,y+7,.38,S,'#25282a')
  yield
 },
 // Cerramiento de lámina con pintas alrededor de la obra.
 *enObra(k,caras,y,n){
  if(!n)return
  for(const [i,[a,b]] of lados(vallaObra).entries()){const c=cadena([a,b]),h=k.altura(...c.en(c.L/2));for(const [q,m] of [[c,1],[cadena([b,a]),0]]){k.pano(q,0,q.L,h-.4,h+2.6,.02,S,'#a9adae');if(n===2){for(let u=.5;u<q.L;u+=1)k.pano(q,u,u+.12,h-.3,h+2.6,.04,S,'#8f9496');if(k.mats?.carpinteria&&q.L>6)for(let u=3;u+2<q.L;u+=6)pintar(k,q,u,h+1.1,3.6,1.7,i*3+m+floor(u))}}}
  yield
 },
 // Mural de la bodega de la Octava: cielo, cerros y una franja ocre. El dibujo es propio.
 *mural8(k,caras,y,n,l,top){
  const c=mayor(caras,alSur);if(!c||!n)return
  const N=n===2?14:6,m=c.L/N,H=top+.6-y,P=(a,h,v)=>k.V(c.en(a*m,v),y+h),capa=(f,col,v)=>{for(let i=0;i<N;i++)k.b.face(S,[P(i,-.3,v),P(i+1,-.3,v),P(i+1,f(i+1),v),P(i,f(i),v)],col[i%col.length])}
  capa(i=>H*(.62+.17*sin(i*1.3)+.08*sin(i*2.9)),['#2f6f9f','#2b6592'],.03);capa(i=>H*(.42+.1*sin(i*1.9+1)),['#3f8f8a','#39847f'],.05);capa(i=>H*(.24+.07*sin(i*1.1+2)),['#d9a14a','#d39a44'],.07)
  // En la foto sólo hay firmas abajo, en un tramo al oriente del centro.
  if(n===2&&k.mats?.carpinteria)for(const t of [.56,.66])pintar(k,c,c.L*t,y+1.3,3.6,1.9,floor(t*50))
  yield
 },
 // Pilar blanco de urgencias con la H azul.
 *gaitan(k,caras,y,n){
  if(!n)return
  const c=mayor(caras);if(!c)return
  const u=c.L*.82,h=k.altura(...c.en(u,.6));k.nervio(c,u,1,h,h+4.6,.5,S,'#e6e6e2');if(n===2)for(const [a,b,p,q] of [[-.3,-.14,0,.8],[.14,.3,0,.8],[-.14,.14,.32,.48]])k.pano(c,u+a,u+b,h+3.6+p,h+3.6+q,.52,S,'#2a5aa6')
  yield
 },
 // Cancha y cerramiento gris del colegio; en el piso alto, el escudo verde y el pendón.
 *idic(k,caras,y,n,l,top){
  const c=mayor(caras,alNorte);if(!c||n<2)return
  k.pano(c,c.L*.08,min(c.L*.92,c.L*.08+7),y+9.4,y+11.2,.12,S,'#2f8a55');k.pano(c,c.L*.08+1.2,min(c.L*.92,c.L*.08+6.6),y+10.1,y+10.6,.14,S,'#e2c64a')
  const u=c.L*.3,h=top-1.6;k.b.face(S,[k.V(c.en(u-.7,.13),h),k.V(c.en(u,.13),h-1.1),k.V(c.en(u+.7,.13),h),k.V(c.en(u,.13),h+.9)],'#e9ece6');k.b.face(S,[k.V(c.en(u-.45,.15),h),k.V(c.en(u,.15),h-.75),k.V(c.en(u+.45,.15),h),k.V(c.en(u,.15),h+.6)],'#3c9a62')
  yield
 }
}

// ---------- Bombas, patio de buses y cercas ----------
function bomba(k,q,n){
 const y=k.altura(q.x,q.z),P=(a,b)=>[q.x+cos(q.g)*a-sin(q.g)*b,q.z+sin(q.g)*a+cos(q.g)*b]
 k.caja([q.x,q.z],y+4.8,q.l,.95,q.f,S,'#e9e8e3',q.g);k.caja([q.x,q.z],y+5,q.l+.06,.4,q.f+.06,S,q.c,q.g)
 const r=[P(-q.l/2,-q.f/2),P(q.l/2,-q.f/2),P(q.l/2,q.f/2),P(-q.l/2,q.f/2)];k.b.face(S,r.map(p=>k.V(p,y+4.8)),'#cfcec8')
 if(!n)return
 for(const s of [-.34,0,.34]){const o=P(q.l*s,0);k.caja(o,y-.1,.45,4.95,.45,S,'#d9dad8',q.g);k.caja(o,y,.9,.3,3.4,C,'#b9b6ac',q.g);for(const b of [-1.05,1.05]){k.caja(P(q.l*s,b),y+.25,.55,1.55,.8,S,'#e8e8e4',q.g);k.caja(P(q.l*s,b),y+1.4,.6,.42,.84,S,q.c,q.g)}}
}
const GIRO=.105,buses=[]
for(const x0 of [526,572,619,665])for(let f=0;f<5;f++){const z=9503.5+(x0-526)*.118+f*4.4;if((f*7+x0)%5!==1&&dentro(x0-9.5,z-3,losaPatio)&&dentro(x0+9.5,z+3,losaPatio)&&dentro(x0+9.5,z-2,losaPatio))buses.push([x0,round(z*10)/10])}
// Articulado parqueado: dos cuerpos rojos con su fuelle, ventanas y techo claro.
function bus(k,[x,z],n){
 const y=k.altura(x,z)+.25,P=a=>[x+cos(GIRO)*a,z+sin(GIRO)*a]
 for(const [a,l] of n===2?[[-4.4,9.4],[5,8]]:[[-.1,18.2]]){k.caja(P(a),y+.35,l,2.75,2.5,S,'#b8242a',GIRO);if(n===2){k.caja(P(a),y+1.45,l-.7,1.05,2.54,'glass','#262c30',GIRO);k.caja(P(a),y+3.1,l-1.4,.22,1.5,S,'#d8d6d0',GIRO)}}
 if(n<2)return
 k.caja(P(.65),y+.5,1.5,2.5,2.3,S,'#3a3b3d',GIRO);for(const a of [-7.6,-1.6,6.6])k.caja(P(a),y-.2,.95,.9,2.42,S,'#1d1e1f',GIRO)
}
function* patio(k,id,n){
 const A=n===2?12:76,B=n===2?14:56
 for(let x=480;x<708;x+=A)for(let z=9488;z<9544;z+=B){
  // Losa en tajadas recortadas contra el contorno del patio.
  const r=recortar(losaPatio,x,z,x+A,z+B);if(r.length<3||celdaDe(x+6,min(z+7,9512))!==id)continue
  for(let i=2;i<r.length;i++)k.b.face('cement',[r[0],r[i],r[i-1]].map(p=>[p[0],.212,p[1]]),'#c3beb2',[r[0],r[i],r[i-1]].flatMap(p=>[p[0]/6,p[1]/6]))
  yield
 }
 if(!n)return
 // Pasos entre módulos y rayas de cada carril.
 for(const X of [549,595.5,642])for(let f=0;f<9;f++){const z=9501+(X-526)*.118+f*2.9;if(dentro(X-1.2,z-.4,losaPatio)&&dentro(X+1.2,z+.4,losaPatio)&&celdaDe(X,z)===id&&n===2)k.b.face('paint',[[X-1.3,.215,z+.4],[X+1.3,.215,z+.4],[X+1.3,.215,z-.4],[X-1.3,.215,z-.4]],'#d8d5cb')}
 for(const [i,b] of buses.entries())if((n===2||i%4<3)&&celdaDe(...b)===id){bus(k,b,n);yield}
}
function recortar(r,a,b,c,d){
 let p=r
 for(const [f,g] of [[q=>q[0]-a,0],[q=>c-q[0],0],[q=>q[1]-b,0],[q=>d-q[1],0]]){const o=[];p.forEach((q,i)=>{const s=p[(i+p.length-1)%p.length],u=f(q),v=f(s);if(u>=0!==v>=0)o.push(mezcla(s,q,v/(v-u)));if(u>=0)o.push(q)});p=o;void g}
 return p
}
function* rejas(k,id,n){
 if(n<2)return
 for(const [p,tipo] of cercas)for(let i=1;i<p.length;i++)for(const [a,b] of partir(p[i-1],p[i],8)){
  if(celdaDe((a[0]+b[0])/2,(a[1]+b[1])/2)!==id)continue
  const l=hypot(b[0]-a[0],b[1]-a[1]),h=q=>k.altura(...q)+.25,barra=(u,v,r,c)=>k.b.rod(S,c,k.V(a,h(a)+u),k.V(b,h(b)+u),r,r,3)
  if(tipo==='barrotes'){
   for(let s=.2;s<l;s+=.45){const q=mezcla(a,b,s/l),y=h(q);k.b.rod(S,'#2b2d2f',k.V(q,y),k.V(q,y+2.3),.022,.022,3)}
   barra(.15,0,.035,'#2b2d2f');barra(2.1,0,.035,'#2b2d2f')
  }else{for(let s=0;s<l;s+=4){const q=mezcla(a,b,s/l),y=h(q);k.b.rod(S,'#7a6a52',k.V(q,y-.2),k.V(q,y+1.35),.06,.05,4)}for(const u of [.5,.9,1.25])barra(u,0,.012,'#8f8d86')}
  yield
 }
}

export function* dibujar(b,t,n,d,altura,T,mats){
 const k=taller(b,altura,T,n),id=t.id
 k.mats=mats;k.enCalle=(x,z)=>lejos(x,z)<14.5||calles.some(([a,b,c,e,w])=>{const u=c-a,v=e-b,s=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));return hypot(x-a-s*u,z-b-s*v)<w+2.7})
 if(tramosComuneros[id])yield* trazarCanal(b,n===2?tramosComuneros[id]:ralos[id][n],n,altura,mats,seccion,n===2)
 for(const l of edificios[id]??[]){yield* torre(k,l,n);yield}
 for(const q of bombas)if(q.celda===id){bomba(k,q,n);yield}
 if(id==='2_37'||id==='2_38'||id==='3_38'||id==='3_37')yield* patio(k,id,n)
 yield* rejas(k,id,n)
}
