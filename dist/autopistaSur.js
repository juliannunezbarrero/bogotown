// Autopista Sur, de la 30 al límite con Soacha: separadores, pisos de los lotes, frentes, la obra
// de los puentes de la Avenida Bosa, los puestos del andén y el suelo que sigue después de la última cuadra.
import {borde,desde,entre,herramientas,horario,recta} from './nacional.js'
import {cargarPagina,lejana} from './relieve.js'
import {sectorUrbano} from './urbana.js'
import {crearSeparador,dibujarSeparador} from './separadorAvenida.js'
import {bandas,contornos,copas,medio,pasto,sueltos} from './autopistaSurSeparador.js'
import {huellas,pilasSolas,puenteBosa,puestos} from './autopistaSurDatos.js'
import {abiertos,columnasBomba,dibujarFrentes,frentes,sustituye} from './autopistaSurFrentes.js'
import {pasarelasAutopista} from './autopistaSurPasarelas.js'
import {pisos,soacha} from './autopistaSurPisos.js'
const {PI,abs,atan2,cos,floor,hypot,max,min,sin}=Math
export {sustituye}
export const separadorVerde=crearSeparador({contornos,bandas,medio,x0:-2900})
const enCelda=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256),centro=r=>r.reduce(([u,v],[x,z])=>[u+x/r.length,v+z/r.length],[0,0])
const dentro=(r,x,z)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,d]=r[j];if(b>z!==d>z&&x<(c-a)*(z-b)/(d-b)+a)s=!s}return s}
const nuevas=Object.entries(huellas).filter(([,r])=>r).map(([id,r])=>[+id,r,enCelda(centro(r))]).concat(soacha.map(([id,,r])=>[id,r,enCelda(centro(r))]))
// Cuadras que faltan después del límite del mapa, por la que las dibuja.
export const afuera={'-35_58':['-35_59','-35_60'],'-36_58':['-36_59','-36_60'],'-37_59':['-37_60']}
// Las cuadras de la avenida y las de sus lotes.
export const celdasAutopista=[...new Set([...medio.filter(Boolean).flatMap(([x,z,m])=>[-m,0,m].map(d=>enCelda([x,z+d]))),...Object.keys(pisos),...Object.keys(pasto),...Object.keys(copas),...Object.keys(sueltos),...nuevas.map(q=>q[2]),...puestos.map(enCelda),...puenteBosa.eje.map(enCelda),...pilasSolas.map(enCelda),...Object.keys(afuera),
 '-21_50','-26_54','-27_54','-24_53','-23_52','-29_55','-30_55','-34_56','-33_57','-22_52'])].filter(id=>sectorUrbano(...id.split('_').map(Number)))
export async function prepararCelda(id){
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180))))
}
const tableros=pasarelasAutopista.flatMap(p=>p[3].flatMap(([,w,l])=>l.slice(1).map((b,i)=>[l[i],b,w/2+1.4]))),aTramo=(x,z,[a,b,w])=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)<w}
const abiertosDe=new Map(),pisosSoacha=new Map(soacha.map(([id,p])=>[id,p]))
export function arboladoOnce(id,d){
 if(!celdasAutopista.includes(id)||d[2].some(z=>z[3]==='autopistaSur'))return
 // Los retazos se buscan en decímetros: esto corre antes de pasar los bordes a metros.
 if(sueltos[id])d[4]=d[4].filter(b=>!(b.length<12&&sueltos[id].some(([x,z])=>b[0][0]===x&&b[0][1]===z)))
 const antes=new Map(d[1].map(p=>[p[0],p]));d[1]=d[1].filter(p=>!(p[0] in huellas))
 for(const [n,r,c] of nuevas)if(c===id)d[1].push([n,pisosSoacha.get(n)??frentes[n]?.[1]??antes.get(n)?.[1]??1,antes.get(n)?.[2]??6,horario(r).map(q=>[...q]),[]])
 const mios=nuevas.filter(q=>q[2]===id),lotes=(pisos[id]??[]).filter(z=>z[2]==='asfalto'||z[2]==='recebo')
 d[3]=d[3].filter(([x,z])=>!mios.some(q=>dentro(q[1],x,z))&&!lotes.some(q=>dentro(q[1],x,z)))
 for(const q of copas[id]??[])if(!d[3].some(([x,z])=>(x-q[0])**2+(z-q[1])**2<9))d[3].push([...q])
 // El pasto viejo que queda entero debajo de un piso no se dibuja.
 const duros=(pisos[id]??[]).filter(z=>z[0]===5);d[2]=d[2].filter(z=>!(z[0]<3&&z[1].length&&duros.some(q=>z[1].every(p=>dentro(q[1],...p)))))
 for(const z of pisos[id]??[])d[2].push([z[0],z[1].map(q=>[...q]),...z.slice(2)])
 // Ningún árbol atraviesa una pasarela.
 d[3]=d[3].filter(([x,z])=>!tableros.some(t=>aTramo(x,z,t)))
 d[2].push([5,[],'mapa','autopistaSur'])
 abiertosDe.set(id,d[1].filter(p=>abiertos.has(p[0])).map(p=>p[3]))
}
// ---------- Choques ----------
export const huellasCentro=id=>abiertos.has(id)?[]:undefined
const ANCHO=2.6,FONDO=1.5
export function obstaculosTerrazas(id,rect){
 for(const r of abiertosDe.get(id)??[])for(const [x,z] of columnasBomba(r))rect(x,z,1.1,1.1)
 for(const [x,z,g] of puestos)if(enCelda([x,z])===id)rect(x,z,ANCHO,FONDO,g)
 for(const [x,z] of puenteBosa.pilas)if(enCelda([x,z])===id)rect(x,z,PILA[0],PILA[1])
 for(const [x,z,g] of pilasSolas)if(enCelda([x,z])===id)rect(x,z,PILA[0],PILA[1],g)
}
// ---------- Puestos del andén ----------
const PILA=[5.2,1.3]
const caja=(k,[x,z],g,w,l,y,h,c,t=c)=>k.prisma(recta(borde([x,z],[x+cos(g),z+sin(g)]),0,0,w,l),y,h,c,t)
function puesto(k,[x,z,g,c],i){
 const e=borde([x,z],[x+cos(g),z+sin(g)]),y=k.altura(x,z)+.17,P=(u,v,h)=>k.punto(desde(e,u,v),y+h),w=ANCHO/2+.35,f=FONDO/2+.4
 for(const s of [1,-1]){const p=[P(-w,f,2.05),P(w,f,2.05),P(w,-f,2.55),P(-w,-f,2.55)];k.b.face('solid',s>0?p:p.reverse(),s>0?c:'#4a4d4e')}
 if(k.n<2)return
 for(const [u,v] of [[-w+.1,f-.1],[w-.1,f-.1],[w-.1,-f+.1],[-w+.1,-f+.1]]){const q=desde(e,u,v);k.rod(q,q,y,y+2.1,.035,'#6b6f70')}
 caja(k,desde(e,0,FONDO*.2),g,ANCHO,FONDO*.6,y,.95,['#b9bcbb','#8a5f3f','#c9c3b2'][i%3],'#d5d3ca')
 k.paño(e,-ANCHO/2,ANCHO/2,y,2.1,c,'solid',-FONDO*.5);for(let s=0;s<4;s++)caja(k,desde(e,-ANCHO*.36+s*ANCHO*.24,FONDO*.2),g,.4,.45,y+.95,.22,['#c2452f','#dcae35','#5f8a3c','#d7d3c6'][(i+s)%4])
}
// ---------- Puentes de la Avenida Bosa, en obra ----------
function* puenteEnObra(k,id){
 const {eje,alto,ancho,pilas}=puenteBosa,c='#b5b2a8',lado='#a19e94',n=eje.length,u=eje.map((p,i)=>{const a=eje[max(0,i-1)],b=eje[min(n-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1]);return [(b[0]-a[0])/l,(b[1]-a[1])/l]})
 const y=eje.map((p,i)=>k.altura(...p)+alto[i]),A=ancho/2,Q=(i,s,h)=>[[eje[i][0]-u[i][1]*s,eje[i][1]+u[i][0]*s],y[i]+h],mezcla=([p,a],[q,b],t)=>k.punto(entre(p,q,t),a+(b-a)*t)
 for(let i=1;i<n;i++){
  const l=hypot(eje[i][0]-eje[i-1][0],eje[i][1]-eje[i-1][1]),m=Math.ceil(l/12)
  for(let j=0;j<m;j++){
   const medio=entre(eje[i-1],eje[i],(j+.5)/m);if(enCelda(medio)!==id)continue
   const F=(s,h,t)=>mezcla(Q(i-1,s,h),Q(i,s,h),t),a=j/m,b=(j+1)/m,cara=(p,q,h,g,col)=>k.b.face('solid',[F(p,h,a),F(p,h,b),F(q,g,b),F(q,g,a)],col)
   cara(-A,A,0,0,'#aaa79d');cara(A-1.6,-A+1.6,-1.5,-1.5,'#7f7d76');cara(A,A-1.6,0,-1.5,lado);cara(-A+1.6,-A,-1.5,0,lado)
   if(!k.n)continue
   // Barreras de concreto ya fundidas en el tramo sur; en el resto, varillas de espera.
   if(eje[i][1]>14270)for(const s of [A-.4,-A]){cara(s+.4,s+.4,0,.9,c);cara(s,s,.9,0,c);cara(s,s+.4,.9,.9,c)}
   else if(k.n===2)for(const s of [A-.2,-A+.2])for(let v=.1;v<1;v+=.2){const p=entre(Q(i-1,s,0)[0],Q(i,s,0)[0],a+(b-a)*v),h=y[i-1]+(y[i]-y[i-1])*(a+(b-a)*v);k.rod(p,p,h,h+.8,.03,'#8a4a32')}
  }
  yield
 }
 for(const s of [0,n-1])if(enCelda(eje[s])===id){const q=[Q(s,-A+1.6,-1.5),Q(s,A-1.6,-1.5),Q(s,A,0),Q(s,-A,0)].map(([p,h])=>k.punto(p,h));k.b.face('solid',s?q.reverse():q,'#8f8c83')}
 const altoEn=p=>{let m=1e9,h=0;for(let i=1;i<n;i++){const a=eje[i-1],b=eje[i],w=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((p[0]-a[0])*w+(p[1]-a[1])*v)/(w*w+v*v))),d=hypot(p[0]-a[0]-w*t,p[1]-a[1]-v*t);if(d<m){m=d;h=y[i-1]+(y[i]-y[i-1])*t}}return h}
 for(const p of pilas)if(enCelda(p)===id){const g=k.altura(...p);caja(k,p,0,PILA[0],PILA[1],g-.4,altoEn(p)-2.6-g+.4,c);caja(k,p,0,ancho-3,1.7,altoEn(p)-2.6,1.12,c)}
 // Pilas del otro puente, con la viga cabezal y las varillas.
 for(const [x,z,a] of pilasSolas)if(enCelda([x,z])===id){const g=k.altura(x,z);caja(k,[x,z],a,PILA[0],PILA[1],g-.4,5.9,c);caja(k,[x,z],a,ancho-3,1.7,g+5.5,1.1,c);if(k.n===2)for(let s=-4;s<=4;s+=.8){const q=[x+cos(a)*s,z+sin(a)*s];k.rod(q,q,g+6.6,g+7.3,.03,'#8a4a32')}}
 yield
}
// ---------- Después del límite ----------
// El mapa termina en Soacha. Cada cuadra que falta trae su suelo hasta el relieve lejano, la calzada que sigue y bodegas sencillas.
// Calzadas mixtas y carriles de TransMilenio después de z 14861, © colaboradores de OpenStreetMap: [semiancho, material, puntos].
const calzadas=[
 [5.2,'road',[[-9051.7,14861],[-9078,14893],[-9111,14936],[-9130,14962],[-9194,15051],[-9229,15098],[-9256,15130],[-9301,15190],[-9334,15235]]],
 [5.2,'road',[[-9085.7,14861],[-9110,14890],[-9132,14916],[-9156,14948],[-9191,14996],[-9262,15091],[-9344,15200]]],
 [1.75,'paving',[[-9064.6,14861],[-9088,14890],[-9118,14933],[-9159,14988],[-9206,15051],[-9252,15111],[-9319,15191]]],
 [1.75,'paving',[[-9074,14861],[-9084,14872],[-9117,14910],[-9157,14964],[-9205,15030],[-9311,15170]]]
]
function* cuadraAfuera(k,id){
 const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243,N=k.n===2?8:4,L=256/N,esta=(a,c)=>sectorUrbano(i+a,j+c)
 const cota=(x,z)=>{
  let d=1e9;for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++)if((a||c)&&esta(a,c)){const x0=X+a*256,z0=Z+c*256;d=min(d,hypot(max(0,x0-x,x-x0-256),max(0,z0-z,z-z0-256)))}
  const w=min(1,d/64);return k.altura(x,z)*(1-w)+(lejana(x,z)-.4)*w+.07*(1-w)
 }
 const V=(x,z,h=0)=>k.punto([x,z],cota(x,z)+h)
 for(let u=0;u<N;u++)for(let v=0;v<N;v++){const x=X+u*L,z=Z+v*L;k.b.face('old',[V(x,z),V(x,z+L),V(x+L,z+L),V(x+L,z)],'#e6dcc8',[x,z,x,z+L,x+L,z+L,x+L,z].map(q=>q/4.7))}
 yield
 for(const [w,M,l] of calzadas)for(let s=1;s<l.length;s++){const [a,b]=[l[s-1],l[s]],e=borde(a,b),m=Math.ceil(e.largo/12);for(let q=0;q<m;q++){const A=e.largo*q/m,B=e.largo*(q+1)/m;if(enCelda(desde(e,(A+B)/2))!==id)continue;const p=[[A,w],[A,-w],[B,-w],[B,w]].map(([u,v])=>desde(e,u,v));k.b.face(M,p.map(([x,z])=>V(x,z,.12)).reverse(),M==='road'?0xbcbcbf:0xc9c6bd,p.reverse().flatMap(([x,z])=>[x/6.3,z/6.3]))}}
 // Bodegas a los dos lados de la avenida, en su mismo rumbo.
 const e=borde([-9047,14837],[-9306,15186]),tonos=['#a9a79f','#8f8d86','#c9c7bd','#9a8f82','#4f6fa3','#b4b1a6'],muros=['#c3c0b5','#a8604a','#d2d0c7','#b1ada2']
 for(let a=-260;a<760;a+=58)for(let c=-7;c<=7;c++){
  if(!c)continue
  const r=abs(sin(a*12.9+c*78.2)*43758.5)%1,v=(c>0?-8:8)+c*46,p=desde(e,a,v);if(enCelda(p)!==id||r>.86)continue
  const q=recta(e,a,v,34+r*18,30+(r*7%1)*8);if(q.some(([x,z])=>x<X||x>X+256||z<Z||z>Z+256))continue
  const y=min(...q.map(w=>cota(...w)))-.5,t=floor(r*60);k.prisma(q,y,6.4+(r*5%1)*4,muros[t%4],tonos[t%6])
 }
 yield
}
export function* dibujar(b,t,n,d,altura,T){
 if(!celdasAutopista.includes(t.id))return
 const k={...herramientas(b,altura,T),T,n}
 yield* dibujarSeparador(b,n,T,pasto[t.id],sueltos[t.id])
 yield* dibujarFrentes(k,d)
 yield* puenteEnObra(k,t.id)
 if(n){let i=0;for(const p of puestos)if(enCelda(p)===t.id)puesto(k,p,i++);yield}
 for(const id of afuera[t.id]??[])yield* cuadraAfuera(k,id)
}
