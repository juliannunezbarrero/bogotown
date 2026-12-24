// Ciudadela Colsubsidio: predios sin duplicar, parqueaderos abiertos, rejas fuera de la vía, alamedas que se caminan de
// plazoleta en plazoleta, caras hacia afuera y tope de peso.
import assert from 'node:assert/strict'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('./prueba_carga.mjs')
const {T,cargar,construirSector,mats}=await preparar(false),m=await cargar('ciudadelaColsubsidio'),D=await cargar('ciudadelaColsubsidioDatos')
const {readFile}=await import('node:fs/promises'),{gunzipSync}=await import('node:zlib')
const leer=async c=>JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/urbana/'+c+'.bin',import.meta.url))))
const {hypot,max,min,abs,floor,ceil,round}=Math,seg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
const metros=l=>l.map(([x,z])=>[x/10,z/10])
// Lo que choca, como en espacio.js: huellas del catastro que sedes.js no abre, más los rectángulos del módulo. En una rejilla de 0,5 m.
const sedes=(await readFile(new URL('../dist/sedes.js',import.meta.url))).toString(),abierto=id=>sedes.includes('id==='+id),P=.5,X0=-8790,Z0=-1090,N=700,tapado=new Uint8Array(N*N),k=(x,z)=>floor((x-X0)/P)*N+floor((z-Z0)/P)
function solido(r){
 if(hypot(r[0][0]-D.plazoleta[0],r[0][1]-D.plazoleta[1])<90)cuerpos.push(r)
 const xs=r.map(p=>p[0]),zs=r.map(p=>p[1]),e=.3
 for(let i=max(0,floor((min(...xs)-e-X0)/P));i<=min(N-1,(max(...xs)+e-X0)/P);i++)for(let j=max(0,floor((min(...zs)-e-Z0)/P));j<=min(N-1,(max(...zs)+e-Z0)/P);j++){
  const x=X0+(i+.5)*P,z=Z0+(j+.5)*P;let d=false,c=9;for(let a=0,b=r.length-1;a<r.length;b=a++){if((r[a][1]>z)!==(r[b][1]>z)&&x<(r[b][0]-r[a][0])*(z-r[a][1])/(r[b][1]-r[a][1])+r[a][0])d=!d;c=min(c,seg(x,z,r[b],r[a]))}
  if(d||c<e)tapado[i*N+j]=1
 }
}
const cuerpos=[],choca=(x,z)=>cuerpos.some(r=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++){if((r[i][1]>z)!==(r[j][1]>z)&&x<(r[j][0]-r[i][0])*(z-r[i][1])/(r[j][1]-r[i][1])+r[i][0])d=!d;if(seg(x,z,r[j],r[i])<.3)return true}return d})
const bloqueo=(x,z)=>!!tapado[k(x,z)]
const vias=[],donde={}
for(const c of m.celdasCiudadela){
 const d=await leer(c);for(const v of d[0])vias.push([v[0]/100,v[3].map(p=>p.map(q=>q/10))]);for(const e of d[1])donde[e[0]]=c
 for(const e of d[1])if(!abierto(e[0]))solido(metros(e[3]))
 m.murosInstitucionales(c,(x,z,w,l,a=0)=>{const u=Math.cos(a),v=Math.sin(a),p=(s,d)=>[x+u*s-v*d,z+v*s+u*d];solido([p(-w/2,-l/2),p(w/2,-l/2),p(w/2,l/2),p(-w/2,l/2)])})
}
const libre=(x,z)=>{let d=99;for(const [w,l] of vias)for(let k=1;k<l.length;k++)d=min(d,seg(x,z,l[k-1],l[k])-w);return d}
// Cada predio propio, en su celda y con un solo dibujo.
let edificios=0,salones=0
for(const c in D.edificios)for(const id in D.edificios[c]){edificios++;assert.equal(donde[id],c);assert.ok(m.sustituye(+id,c));assert.equal(D.edificios[c][id][4].length*2,D.edificios[c][id][3].length)}
for(const c in D.salones)for(const id in D.salones[c]){salones++;assert.ok(m.sustituye(+id,c));assert.ok(!D.edificios[c]?.[id],'predio repetido '+id)}
assert.ok(edificios>=70&&salones>=12,edificios+' '+salones)
// Los parqueaderos ya no son un edificio de cinco pisos: se camina por ellos.
for(const [x,z] of [[-8679,-941],[-8586,-890],[-8747,-849],[-8635,-787]])assert.ok(!bloqueo(x,z,.35),`parqueadero cerrado ${x},${z}`)
// Rejas, casetas, bolardos y faroles: fuera de la calzada y de la mitad del andén.
for(const c of m.celdasCiudadela)m.murosInstitucionales(c,(x,z,w,l,a=0)=>{for(const s of [-.5,0,.5]){const X=x+Math.cos(a)*w*s,Z=z+Math.sin(a)*w*s;assert.ok(libre(X,Z)>1.9,`sobre el andén ${c} ${X.toFixed(1)},${Z.toFixed(1)}: ${libre(X,Z).toFixed(2)}`)}})
for(const l of Object.values(D.arboles))for(const [x,z] of l)assert.ok(libre(x,z)>.5,'árbol en la calzada '+x+','+z)
for(const {cupos} of m.parqueaderos)for(const c of cupos)assert.ok(libre(c.x,c.z)>1.5,'cajón en la calle')
// De la Rotonda a la plaza central, y de ahí a las cuatro bocas y a la galería, a pie.
const vistos=new Uint8Array(N*N),cola=[k(-8650,-861)];vistos[cola[0]]=1
for(let i=0;i<cola.length;i++){const q=cola[i],a=floor(q/N),b=q%N;for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){const A=a+u,B=b+v,r=A*N+B;if(A<0||B<0||A>=N||B>=N||vistos[r])continue;const x=X0+(A+.5)*P,z=Z0+(B+.5)*P;vistos[r]=bloqueo(x,z,.3)?2:1;if(vistos[r]===1)cola.push(r)}}
// Sin pisar la calle ni su andén: así cada boca responde por su propia alameda.
const solo=new Uint8Array(N*N),fila=[k(-8606,-965)];solo[fila[0]]=1
for(let i=0;i<fila.length;i++){const q=fila[i],a=floor(q/N),b=q%N;for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){const A=a+u,B=b+v,r=A*N+B;if(A<0||B<0||A>=N||B>=N||solo[r]||vistos[r]!==1)continue;if(libre(X0+(A+.5)*P,Z0+(B+.5)*P)<3.3)continue;solo[r]=1;fila.push(r)}}
for(const [n,x,z] of [['plaza',-8606,-965],['boca sur',-8638,-905],['boca norte',-8582,-1052],['boca occidente',-8712,-985],['boca oriente',-8512,-943]])assert.equal(solo[k(x,z)],1,'no se llega a pie: '+n)
// Y cada alameda se recorre de punta a punta sin nada atravesado, más el tramo norte entre Haycatá y Pacabuy.
for(const [[a,c],[e,f]] of [...Object.values(D.paseos).flat(),[[-8592,-1000],[-8586,-1018]],[[-8586,-1018],[-8583,-1040]]]){
 const L=hypot(e-a,f-c),u=(e-a)/L,v=(f-c)/L
 for(let t=1;t<L-1;t+=.2){const x=a+u*t,z=c+v*t;if(x<X0+4||z<Z0+4||x>X0+N*P-4||z>Z0+N*P-4)continue;assert.ok([0,.5,-.5,1,-1,1.5,-1.5].some(w=>!bloqueo(x-v*w,z+u*w)),'alameda atravesada en '+x.toFixed(1)+','+z.toFixed(1))}
}
assert.equal(vistos[k(-8640,-831)],1,'galería cerrada')
// Equipamientos: la iglesia y el colegio en su sitio, con la puerta y la entrada libres.
assert.ok(m.sustituye(2204497423,'-33_-4')&&D.edificios['-32_-4'][2204829230][0]==='acceso')
assert.ok(!bloqueo(-8409,-1203),'atrio de la iglesia cerrado');assert.ok(!bloqueo(-8236,-1165),'entrada del colegio cerrada')
// Plazoleta redonda del norte: se entra por las cuatro alamedas y el centro queda libre alrededor del farol.
{const [x,z]=D.plazoleta;let c=[[x+2,z]],v=new Set(['2,0']),lejos=[0,0,0,0];while(c.length){const [a,b]=c.pop(),d=hypot(a-x,b-z);if(d>40){lejos[(a>x?1:0)+(b>z?2:0)]=1;continue}for(const [i,j] of [[1,0],[-1,0],[0,1],[0,-1]]){const A=a+i,B=b+j,t=round(A-x)+','+round(B-z);if(v.has(t))continue;v.add(t);if(!choca(A,B))c.push([A,B])}}
assert.ok(lejos.reduce((a,b)=>a+b)>=3,'plazoleta encerrada '+lejos)}
// Peso frente a la V8.0.65 [lejos, media, cerca]: +20 % de cerca; media distancia y lejos, 2 %.
const antes={'-34_-3':[12176,24551,65789],'-33_-3':[12804,25653,66047],'-34_-4':[13446,28613,77068],'-33_-4':[8280,18310,51266],'-35_-4':[12139,24628,57727],'-35_-3':[10984,26560,77718],'-34_-2':[12465,30349,96423],'-33_-2':[8276,20752,64265],'-34_-5':[6616,15212,45854],'-33_-5':[5319,13831,33918],'-32_-5':[7702,18692,50344],'-32_-4':[6183,14954,46898],'-34_-6':[7772,17259,50885],'-33_-6':[9237,22784,68362],
 '-32_-6':[11508,24060,58457],'-32_-7':[7029,14031,50863],'-31_-6':[13163,34186,85413],'-31_-7':[5808,12950,55969],'-33_-7':[11736,29438,76724],'-34_-7':[15178,24247,60597],'-35_-7':[9694,19628,49574],'-35_-6':[10076,23912,59861],'-34_-8':[5408,11845,46347]}
for(const c of process.argv[2]?Object.keys(antes):['-34_-3'])for(const n of [0,1,2]){const g=await construirSector(c,n);let t=0;g.traverse(o=>{if(o.isMesh)t+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)});console.log(c,n,Math.round(t),'antes',antes[c][n],(100*(t/antes[c][n]-1)).toFixed(1)+' %');assert.ok(t<=antes[c][n]*(n===2?1.2:1.02),'se pasó del tope')}
// Las ventanas y los techos miran hacia afuera: el juego no dibuja la espalda.
const V=p=>new T.Vector3(...p),anillos=Object.values(D.edificios['-34_-3']).map(e=>e[3]),en=(x,z)=>anillos.some(r=>{let d=false;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)if((r[i+1]>z)!==(r[j+1]>z)&&x<(r[j]-r[i])*(z-r[i+1])/(r[j+1]-r[i+1])+r[i])d=!d;return d})
for(const n of [1,2]){
 const caras=[];for(const _ of m.dibujar({face:(q,p)=>caras.push([q,p.map(a=>[...a])]),box(){},rod(){}},{id:'-34_-3'},n,null,()=>0,T,mats));
 let malas=0,vistas=0
 for(const [q,p] of caras){if(p.length!==4||!(n===1?q==='urbano':q==='glass'||/^carpinteria/.test(q)))continue;const a=V(p[0]),N=V(p[1]).sub(a).cross(V(p[2]).sub(a)).normalize();if(abs(N.y)>.05)continue;const C=p.reduce((s,v)=>s.add(V(v)),V([0,0,0])).divideScalar(4);vistas++;if(en(C.x+N.x*.4,C.z+N.z*.4)&&!en(C.x-N.x*.4,C.z-N.z*.4))malas++}
 console.log('nivel',n,'fachadas',vistas,'al revés',malas);assert.ok(vistas>300&&!malas)
}
console.log(edificios,'edificios,',salones,'salones, alamedas abiertas y peso dentro del tope.');process.exit(0)
