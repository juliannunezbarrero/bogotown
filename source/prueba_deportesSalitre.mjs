// Coliseo El Salitre, Unidad Deportiva y Centro de Alto Rendimiento: medidas reales, choque igual a lo que se ve,
// recorridos a pie, cerramiento cerrado, nada sobre calzadas y suelo sin calzadas ladeadas.
//   node source/prueba_deportesSalitre.mjs [--mapa <salida.pgm>]   (blanco: se llega desde la calle con todo cerrado)
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {altura,cargarPagina} from '../dist/relieve.js'
import * as cercas from '../dist/cerramientos.js'
import {ladeadas} from './cruces/transversal.mjs'
const fallas=[],pide=(ok,...que)=>{if(!ok)fallas.push(que.join(' '))}
const {hypot,PI,min,max,abs,floor,ceil,round}=Math
const dentro=(x,z,r)=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}return d}
// Suelo: plano bajo la pista y sin calzadas ladeadas (antes de abrir otro fetch).
async function lineasPropias(){
 const {compilar}=await import('./predios/cerramientos.mjs'),lee=async f=>({archivo:f,datos:JSON.parse(await readFile(new URL('./predios/cerramientos/'+f,import.meta.url)))})
 return compilar(await Promise.all(['deportesSalitre.json','carrera60.json'].map(lee))).lineas
}
const l=await ladeadas('deportes').catch(()=>null)
pide(l&&l.sobreTope[1]<=61,'calzadas ladeadas:',l?.sobreTope[1])
globalThis.fetch=async ruta=>new Response(await readFile(new URL('../dist/'+String(ruta).split('?')[0],import.meta.url)))
const m=await import('../dist/deportesSalitre.js').catch(()=>null)
pide(m,'no hay módulo dist/deportesSalitre.js')
for(const q of [[-3700,3240],[-3876,3478],[-3700,3700],[-3990,3500],[-3990,3240],[-3400,3240],[-3400,3600],[-2390,3360],[-2495,3355]])await cargarPagina(...q)
const cota=(x0,x1,z0,z1)=>{const h=[];for(let x=x0;x<=x1;x+=8)for(let z=z0;z<=z1;z+=8)h.push(altura(x,z));return max(...h)-min(...h)}
pide(cota(-3930,-3830,3600,3760)<1.5,'la pista de atletismo está en un hoyo de',cota(-3930,-3830,3600,3760).toFixed(1),'m')
const c60=await import('../dist/deportesCarrera60.js').catch(()=>null)
pide(c60,'no hay módulo dist/deportesCarrera60.js')
for(const q of [[-2400,3000],[-2050,3200],[-2700,3000],[-2700,3500],[-2050,3500],[-2400,3800]])await cargarPagina(...q)
const {validar}=await import('./predios/cerramientos.mjs')
// Andenes: la banda de 2,5 m junto a cada sardinel de la celda, con la misma medida del validador.
const andenes=d=>(d[4]??[]).flatMap(t=>t.slice(1).map((b,i)=>{const a=t[i],l=hypot(b[0]-a[0],b[1]-a[1]);if(l<.05)return null;const n=[-(b[1]-a[1])/l*2.5,(b[0]-a[0])/l*2.5];return [a,b,[b[0]+n[0],b[1]+n[1]],[a[0]+n[0],a[1]+n[1]]]}).filter(Boolean))
const enMetros=d=>{for(const q of d[1])q[3]=q[3].map(w=>w.map(t=>t/10));for(const q of d[2])q[1]=q[1].map(w=>w.map(t=>t/10));for(const q of d[3]){q[0]/=10;q[1]/=10}d[4]=(d[4]??[]).map(t=>t.map(w=>w.map(v=>v/10)));return d}
const leer=async id=>enMetros(JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/urbana/'+id+'.bin',import.meta.url)))))
function sobreAndenes(nombre,bandas,solidos,caras){
 const malos=new Set(),puntos=solidos.flatMap(r=>r.flatMap((a,i)=>{const b=r[(i+1)%r.length],n=max(1,ceil(hypot(b[0]-a[0],b[1]-a[1])));return Array.from({length:n},(_,k)=>[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])})).concat(caras.flatMap(q=>q.filter(p=>p[1]<1).map(([x,,z])=>[x,z])))
 for(const b of bandas){const xs=b.map(q=>q[0]),zs=b.map(q=>q[1]),[x0,x1,z0,z1]=[min(...xs),max(...xs),min(...zs),max(...zs)];for(const [x,z] of puntos)if(x>x0&&x<x1&&z>z0&&z<z1&&dentro(x,z,b))malos.add(round(x)+','+round(z))}
 pide(!malos.size,nombre+': sobre andén en',[...malos].slice(0,8).join(' '))
}
if(c60){
 const caras=[],solidos=[],bandas=[],cuenta=[0,0,0];let turno=0
 for(const id of c60.celdasCarrera60){
  const d=await leer(id);await c60.prepararCelda(id);c60.arboladoOnce(id,d);const copia=JSON.stringify(d);c60.arboladoOnce(id,d);assert.equal(JSON.stringify(d),copia,'idempotente '+id)
  bandas.push(...andenes(d));for(const q of d[1]){const h=c60.huellasNacional(q[0]);if(h)solidos.push(...h)}
  for(const o of [c60,cercas])o.murosInstitucionales(id,(x,z,w,l,f=0)=>{assert.ok([x,z,w,l,f].every(Number.isFinite));const u=Math.cos(f),s=Math.sin(f),q=(i,j)=>[x+u*i-s*j,z+s*i+u*j];if(o===c60)solidos.push([q(-w/2,-l/2),q(w/2,-l/2),q(w/2,l/2),q(-w/2,l/2)])})
  for(const n of [0,1,2]){let actual=0,previo=0;const punto=q=>assert.ok(q.every(Number.isFinite)&&abs(q[1])<24,id+' '+q);const lote={face(k,q){q.forEach(punto);actual++;if(n===2)caras.push(q)},box(k,c,x,y,z){punto([x,y,z]);actual+=6},rod(k,c,a,b){punto(a);punto(b);assert.ok(hypot(...a.map((t,i)=>t-b[i]))>1e-4,'barra nula '+id);actual+=6}};for(const _ of c60.dibujar(lote,{id},n,d,altura,T)){turno=max(turno,actual-previo);previo=actual}cuenta[n]+=actual}
 }
 pide(c60.hoyos.length===9&&c60.carpas.length===8,'hoyos o carpas')
 for(const q of c60.carpas){const l=hypot(q[0][0]-q[1][0],q[0][1]-q[1][1]);pide(l>24&&l<27.5,'carpa de',l)}
 pide(turno<600,'turno de la Carrera 60',turno)
 sobreAndenes('Carrera 60',bandas,solidos,caras);console.log({carrera60:cuenta,turno})
}
const avisos=validar(await lineasPropias());pide(!avisos.length,'cerramientos:',avisos.join(' | '))
if(m){
 const {velodromo:v,patinodromo:p,atletismo:a,beisbol,softbol,tenis,coliseo:c,tribunas,norte,pisoMuelle}=m
 const vuelta=(o,r)=>2*o.recta+2*PI*r
 pide(abs(vuelta(v,v.cuerda)-333.33)<.5,'velódromo de',vuelta(v,v.cuerda));pide(abs(vuelta(p,p.blanco+.3)-200)<2,'patinódromo de',vuelta(p,p.blanco+.3));pide(abs(vuelta(a,a.radio+.3)-400)<.1,'atletismo de',vuelta(a,a.radio+.3))
 pide(abs(hypot(...[0,1].map(i=>c.E[i]-c.W[i]))-92.6)<2,'coliseo de',hypot(...[0,1].map(i=>c.E[i]-c.W[i])));pide(c.cumbre>13&&c.cumbre<16,'cumbre')
 pide(beisbol.base===27.43&&softbol.base===18.29&&tenis.length===9,'diamantes y tenis')
 for(const q of tenis){const s=[0,1].map(i=>hypot(q[i][0]-q[i+1][0],q[i][1]-q[i+1][1])).sort((x,y)=>x-y);pide(s[0]>=17&&s[1]>=35,'cancha de tenis de',s)}
 // Peraltes: 36 grados en el centro de la curva y 10 en la recta.
 const F=norte(v.c),pend=(e,n,d,g)=>Math.atan((pisoMuelle(...F(e+d*3,n+g*3))-pisoMuelle(...F(e,n)))/3)*180/PI
 const curva=pend(0,v.recta/2+30.5,0,1),recta=pend(30.5,0,1,0);pide(curva>30&&curva<40,'peralte de la curva',curva);pide(recta>5&&recta<14,'peralte de la recta',recta)
 // Dibujo de las celdas del predio.
 const caras=[],cuenta=[0,0,0],solidos=[],arboles=[],vias=[],cerca=[],bandas=[],propios=[];let turno=0
 for(const id of new Set([...m.celdasDeportes.filter(q=>+q.split('_')[0]<-13),'-14_14'])){
  const d=await leer(id);bandas.push(...andenes(d))
  await m.prepararCelda(id);m.arboladoOnce(id,d);const copia=structuredClone(d);m.arboladoOnce(id,d);assert.deepEqual(d,copia,'idempotente '+id)
  for(const [an,,,l,,,niv] of d[0])for(let i=1;i<l.length;i++)if(!niv)vias.push([an/100,...l[i-1].map(t=>t/10),...l[i].map(t=>t/10)])
  for(const q of d[1]){const h=m.huellasNacional(q[0]);solidos.push(...(h??[q[3]]));if(h)propios.push(...h)}
  arboles.push(...d[3])
  for(const o of [m,cercas])o.murosInstitucionales(id,(x,z,w,l,f=0)=>{assert.ok([x,z,w,l,f].every(Number.isFinite)&&w>0&&l>0);const u=Math.cos(f),s=Math.sin(f),q=(i,j)=>[x+u*i-s*j,z+s*i+u*j];solidos.push([q(-w/2,-l/2),q(w/2,-l/2),q(w/2,l/2),q(-w/2,l/2)]);if(o===cercas)cerca.push([x,z])})
  for(const n of [0,1,2]){
   let actual=0,previo=0;const punto=q=>assert.ok(q.every(Number.isFinite)&&abs(q[1])<32,id+' '+q)
   const lote={face(mat,q){q.forEach(punto);actual++;if(n===2)caras.push(q)},box(mat,col,x,y,z,w,h,l){assert.ok(w>0&&h>0&&l>0);punto([x,y,z]);actual+=6},rod(mat,col,q,w){punto(q);punto(w);assert.ok(hypot(...q.map((t,k)=>t-w[k]))>1e-4);actual+=6}}
   for(const _ of m.dibujar(lote,{id},n,d,altura,T)){turno=max(turno,actual-previo);previo=actual}
   cuenta[n]+=actual
  }
 }
 // Nada sobre las calzadas de la red.
 const invade=new Set();for(const q of caras)for(const [x,y,z] of q)if(y<1)for(const [an,x0,z0,x1,z1] of vias){const u=x1-x0,w=z1-z0,t=max(0,min(1,((x-x0)*u+(z-z0)*w)/(u*u+w*w||1)));if(hypot(x-x0-t*u,z-z0-t*w)<an)invade.add(round(x)+','+round(z))}
 pide(!invade.size,'sobre calzada:',[...invade].slice(0,5).join(' '))
 sobreAndenes('Unidad Deportiva',bandas,propios,caras)
 // Lo que pisa el jugador coincide con la cara de arriba que se dibuja.
 const rejilla=new Map(),clave=(x,z)=>floor(x/8)+','+floor(z/8)
 for(const q of caras){const xs=q.map(t=>t[0]),zs=q.map(t=>t[2]);for(let i=floor(min(...xs)/8);i<=floor(max(...xs)/8);i++)for(let j=floor(min(...zs)/8);j<=floor(max(...zs)/8);j++){const k=i+','+j;if(!rejilla.has(k))rejilla.set(k,[]);rejilla.get(k).push(q)}}
 const visto=(x,z,tope)=>{let y=-9;for(const q of rejilla.get(clave(x,z))??[])for(let i=2;i<q.length;i++){const [A,B,C]=[q[0],q[i-1],q[i]],D=(B[2]-C[2])*(A[0]-C[0])+(C[0]-B[0])*(A[2]-C[2]);if(abs(D)<1e-6)continue;const r=((B[2]-C[2])*(x-C[0])+(C[0]-B[0])*(z-C[2]))/D,s=((C[2]-A[2])*(x-C[0])+(A[0]-C[0])*(z-C[2]))/D,t=1-r-s;if(min(r,s,t)<-1e-6)continue;const h=r*A[1]+s*B[1]+t*C[1];if(h<=tope+.45)y=max(y,h)}return y}
 let medidos=0,malos=[];const prueba=(nombre,P)=>{const h=pisoMuelle(...P);if(h===null){malos.push(nombre+' sin piso '+P.map(round));return}medidos++;const y=visto(...P,h);if(abs(y-h)>.22)malos.push(nombre+' piso '+h.toFixed(2)+' y se ve '+y.toFixed(2)+' en '+P.map(round))}
 for(let i=0;i<40;i++){const g=i/40*2*PI,r=32.3,L=v.recta/2;prueba('pista',F(r*Math.cos(g),Math.sign(Math.sin(g))*L+r*Math.sin(g)));prueba('recta',F((i%2?1:-1)*31,-L+2*L*i/40))}
 for(let i=0;i<30;i++)prueba('gradería',F(-38.4-(i%4)*3.1,-29+i*2.02))
 for(const t of tribunas)for(let i=0;i<8;i++)prueba(t.id,t.p(t.l*(i+.5)/8,t.fondo*(i%t.filas+.5)/t.filas))
 for(let i=0;i<12;i++)prueba('tarima',[c.E[0]+3+.1*i,c.E[1]+4*i-2])
 pide(malos.length<=3,malos.length,'de',medidos,'apoyos no coinciden:',malos.slice(0,6).join(' | '))
 // Recorridos a pie, en malla de medio metro con el radio del jugador.
 const X0=-4050,Z0=3120,W=1160,H=1440,R=.31,libre=new Uint8Array(W*H).fill(1)
 const pintar=r=>{const xs=r.map(q=>q[0]),zs=r.map(q=>q[1]);for(let i=max(0,floor((min(...xs)-R-X0)*2));i<=min(W-1,ceil((max(...xs)+R-X0)*2));i++)for(let j=max(0,floor((min(...zs)-R-Z0)*2));j<=min(H-1,ceil((max(...zs)+R-Z0)*2));j++){if(!libre[j*W+i])continue;const x=X0+i/2,z=Z0+j/2;if(dentro(x,z,r)||r.some(([e,f],k)=>{const [g,h]=r[(k+1)%r.length],u=g-e,w=h-f,t=max(0,min(1,((x-e)*u+(z-f)*w)/(u*u+w*w||1)));return hypot(x-e-u*t,z-f-w*t)<R}))libre[j*W+i]=0}}
 solidos.forEach(pintar)
 const nodo=(x,z)=>round((z-Z0)*2)*W+round((x-X0)*2)
 const alcanza=desde=>{const y=new Uint8Array(W*H),s=[nodo(...desde)];y[s[0]]=1;while(s.length){const q=s.pop(),i=q%W;for(const [k,ok] of [[q-1,i],[q+1,i<W-1],[q-W,q>=W],[q+W,q<W*(H-1)]])if(ok&&!y[k]&&libre[k]){y[k]=1;s.push(k)}}return y}
 const calle=[-3700,3140],Fa=norte(a.c)
 const metas={'entrada sur del coliseo':[-3556,3287],'entrada norte del coliseo':[-3610.5,3206],'patinódromo':p.c,'gradería del velódromo':F(-44,-20),'pista peraltada':F(30.5,0),'campo de atletismo':a.c,'tribuna de atletismo':Fa(59,5),'cancha de tenis':[-3745,3480],'béisbol':[-3700,3650],'softbol':[-3752,3752],'bicicrós':[-3930,3598],'baloncesto':[-3790,3215],'parqueadero':[-3875,3230]}
 const y=alcanza(calle);for(const [n,q] of Object.entries(metas))pide([-2,-1,0,1,2].some(i=>[-2,-1,0,1,2].some(j=>y[nodo(q[0]+i,q[1]+j)])),'no se llega a',n)
 pide(!y[nodo(-3680,3300)],'se entra a la obra');pide(!y[nodo(-3590,3245)],'se atraviesa el coliseo')
 // Con las porterías tapadas no se entra.
 for(const [x,z,w] of [[-3843,3156,9],[-3646.4,3211.5,5],[-3566.5,3314.6,7],[-3587.2,3573,5],[-3656,3789,4]])pintar([[x-w,z-w],[x+w,z-w],[x+w,z+w],[x-w,z+w]])
 // De x -4015 a -3893 el lindero es el muro de ladrillo de Compensar (compensar.json). Sin ese archivo, se supone.
 if(!await readFile(new URL('./predios/cerramientos/compensar.json',import.meta.url)).catch(()=>null)){console.log('Sin compensar.json: se supone su muro');pintar([[-4015.4,3785],[-3905,3801],[-3868,3804],[-3868,3804.3],[-3905,3801.3],[-4015.4,3785.3]])}
 const cerrado=alcanza(calle)
 if(process.argv.includes('--mapa')){const {writeFile}=await import('node:fs/promises');await writeFile(process.argv.at(-1),Buffer.concat([Buffer.from(`P5 ${W} ${H} 255\n`),Buffer.from(libre.map((v,i)=>v?cerrado[i]?255:150:0))]))}
 for(const n of ['patinódromo','campo de atletismo','béisbol','softbol','baloncesto','bicicrós'])pide(!cerrado[nodo(...metas[n])],'la malla tiene un hueco:',n)
 for(const q of [p.c,a.c,[-3700,3650],[-3752,3752]])pide(!arboles.some(([x,z])=>hypot(x-q[0],z-q[1])<18),'árboles en la cancha',q)
 pide(turno<420,'turno de',turno)
 console.log({cuenta,turno,peralte:[+curva.toFixed(1),+recta.toFixed(1)],apoyos:medidos,malla:cerca.length})
}
assert.deepEqual(fallas,[])
console.log('Deportes de El Salitre: bien')
