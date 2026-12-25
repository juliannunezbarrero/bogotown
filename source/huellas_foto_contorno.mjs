// Del corte de un edificio (tramos en planta) a su contorno lleno. Lo usa huellas_foto.mjs.
// Celda en metros y tolerancia del contorno en celdas (37 cm).
const P=.25,FINO=1.5,{abs,ceil,floor,hypot,max,min}=Math
export function dentro(r,x,z){let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,c]=r[i],[e,g]=r[j];if((c>z)!==(g>z)&&x<(e-a)*(z-c)/(g-c)+a)s=!s}return s}
export const area=r=>abs(r.reduce((s,[x,z],i)=>{const [X,Z]=r[(i+1)%r.length];return s+x*Z-X*z},0))/2
function adelgazar(l,t){
 if(l.length<3)return l
 const [a,b]=[l[0],l.at(-1)],dx=b[0]-a[0],dz=b[1]-a[1],L=hypot(dx,dz);let m=0,k=0
 for(let i=1;i<l.length-1;i++){const d=L?abs((l[i][0]-a[0])*dz-(l[i][1]-a[1])*dx)/L:hypot(l[i][0]-a[0],l[i][1]-a[1]);if(d>m){m=d;k=i}}
 return m>t?[...adelgazar(l.slice(0,k+1),t).slice(0,-1),...adelgazar(l.slice(k),t)]:[a,b]
}
// null si el lote ya sirve. `huella`: el modelo cierra y manda su contorno. `unida`: le falta algún costado, así que no
// se sabe hasta dónde llega por dentro; se conserva el lote cerca de lo dibujado y se le suma lo que el modelo saca de él.
export function huellaDeCortes(ring,cortes,minimo=1.5,aMano=false,estorba=null,fuera=8){
 const xs=ring.map(p=>p[0]),zs=ring.map(p=>p[1]),x0=min(...xs)-fuera-4,z0=min(...zs)-fuera-4,W=ceil((max(...xs)+fuera+4-x0)/P),H=ceil((max(...zs)+fuera+4-z0)/P)
 const muro=new Uint8Array(W*H),marca=(x,z)=>{const i=floor((x-x0)/P),j=floor((z-z0)/P);if(i>1&&j>1&&i<W-2&&j<H-2)muro[i*H+j]=1}
 for(const [a,b,c,e] of cortes){const n=max(1,ceil(hypot(c-a,e-b)/(P*.6)));for(let k=0;k<=n;k++)marca(a+(c-a)*k/n,b+(e-b)*k/n)}
 // Engordar r celdas, llenar desde afuera y quitar lo engordado: cierra las juntas de hasta 2r. Casi siempre basta una;
 // si el modelo quedó abierto por un costado se intenta con más, hasta seis metros de boca.
 const vecinas=[-1,0,1].flatMap(a=>[-1,0,1].map(b=>a*H+b)),crecer=(m,t)=>{
  let orilla=[];const n=m.slice();for(let k=0;k<n.length;k++)if(n[k])orilla.push(k)
  for(;t--;){const o=[];for(const k of orilla)for(const v of vecinas){const w=k+v;if(w>=0&&w<n.length&&!n[w]){n[w]=1;o.push(w)}}orilla=o}
  return n
 }
 const lote=new Uint8Array(W*H);let A=0,paredes=0
 for(let i=0;i<W;i++)for(let j=0;j<H;j++){const k=i*H+j;paredes+=muro[k];if(dentro(ring,x0+(i+.5)*P,z0+(j+.5)*P)){lote[k]=1;A++}}
 function llenar(r){
  const gordo=crecer(muro,r),aire=new Uint8Array(W*H),cola=[0];aire[0]=1
  while(cola.length){const k=cola.pop(),j=k%H;for(const v of [j?-1:0,j<H-1?1:0,-H,H]){const w=k+v;if(v&&w>=0&&w<aire.length&&!aire[w]&&!gordo[w]){aire[w]=1;cola.push(w)}}}
  const fuera=crecer(aire,r),l=new Uint8Array(W*H);let comun=0,total=0
  for(let k=0;k<l.length;k++){l[k]=muro[k]||!fuera[k]?1:0;total+=l[k];comun+=l[k]&lote[k]}
  // Un modelo sin cerrar no se llena: queda poco más que sus paredes.
  return {l,cierra:comun>=A*.6||total>=paredes*2.5&&r>1||total>=paredes*4}
 }
 let q;for(const r of [1,4,8,12])if((q=llenar(r)).cierra)break
 const modo=q.cierra?'huella':aMano?'abierta':'unida';let m=q.l
 // Lo hecho a mano se dibuja completo: si no cierra es que está abierto, y chocan sólo sus muros.
 if(modo==='abierta')m=llenar(1).l
 if(modo==='unida'){
  // Del lote sólo queda lo que está a menos de 5 m de algo dibujado: el resto es un edificio que nadie ve.
  const cerca=crecer(muro,5/P);m=llenar(1).l.map((v,k)=>v|(lote[k]&&cerca[k]))
 }
 // Lo que el modelo saca del lote no puede dejar sin paso el andén: ahí se sigue como antes.
 if(estorba)for(let i=0;i<W;i++)for(let j=0;j<H;j++){const k=i*H+j;if((m[k]||muro[k])&&!lote[k]&&estorba(x0+(i+.5)*P,z0+(j+.5)*P))m[k]=muro[k]=0}
 // Quitar hilos de una celda (tubos, rejillas) y rellenar huecos: sólo cuentan los contornos de afuera.
 const fino=(k)=>m[k]&&(m[k+1]&&m[k+H]&&m[k+H+1]||m[k-1]&&m[k+H]&&m[k+H-1]||m[k+1]&&m[k-H]&&m[k-H+1]||m[k-1]&&m[k-H]&&m[k-H-1])
 const s=new Uint8Array(W*H);for(let i=1;i<W-1;i++)for(let j=1;j<H-1;j++)if(fino(i*H+j))s[i*H+j]=1
 // Un muro suelto, de una pieza que el modelo dejó abierta, choca como muro: medio metro de grueso.
 for(let i=2;i<W-2;i++)for(let j=2;j<H-2;j++){const k=i*H+j;if(muro[k]&&!vecinas.some(v=>s[k+v]===1))for(const v of [0,1,H,H+1])s[k+v]=s[k+v]||2}
 const lados=new Map(),lado=(a,b,c,e)=>{const k=a*(H+1)+b;if(!lados.has(k))lados.set(k,[]);lados.get(k).push([c,e])}
 for(let i=1;i<W-1;i++)for(let j=1;j<H-1;j++)if(s[i*H+j]){
  if(!s[i*H+j-1])lado(i,j,i+1,j);if(!s[(i+1)*H+j])lado(i+1,j,i+1,j+1);if(!s[i*H+j+1])lado(i+1,j+1,i,j+1);if(!s[(i-1)*H+j])lado(i,j+1,i,j)
 }
 const contornos=[]
 for(const [k0,l0] of lados)while(l0.length){
  const r=[[floor(k0/(H+1)),k0%(H+1)]];let p=l0.pop()
  while(p&&(p[0]!==r[0][0]||p[1]!==r[0][1])){r.push(p);p=lados.get(p[0]*(H+1)+p[1])?.pop()}
  let g=0;for(let i=0;i<r.length;i++){const [a,b]=r[i],[c,e]=r[(i+1)%r.length];g+=a*e-c*b}
  if(g*P*P/2<1)continue // huecos (giran al revés) y migas
  // Partir en el punto más lejano para adelgazar un contorno cerrado.
  let lejos=0,d=0;r.forEach(([a,b],i)=>{const v=hypot(a-r[0][0],b-r[0][1]);if(v>d){d=v;lejos=i}})
  const c=[...adelgazar(r.slice(0,lejos+1),FINO).slice(0,-1),...adelgazar([...r.slice(lejos),r[0]],FINO).slice(0,-1)].map(([a,b])=>[x0+a*P,z0+b*P])
  if(c.length>2)contornos.push(c)
 }
 // Sólo vale la pena donde se apartan más de 75 cm: menos no se nota caminando ni manejando.
 const S=crecer(s,3),L=crecer(lote,3);let lejos=0
 for(let k=0;k<s.length;k++)if(s[k]&&!L[k]||lote[k]&&!S[k])lejos++
 if(!cortes.length)return {modo:'nada',contornos:[]}
 return contornos.length&&lejos*P*P>minimo?{modo,contornos}:null
}
