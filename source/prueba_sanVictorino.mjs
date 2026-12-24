// node source/prueba_sanVictorino.mjs
// San Victorino con su relieve y sus celdas de verdad: cada edificio en su lote y con su altura, la plaza sin prado, la gente
// por donde se puede caminar, y el peso de cada cuadra.
import assert from 'node:assert/strict'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('./prueba_carga.mjs')
const {construirSector,limpiar,cargar}=await preparar(false)
const {altura,cargarPagina}=await cargar('relieve'),{invasionTM}=await cargar('carrilTM'),{conjuntoDe}=await cargar('sedes')
const inicio=performance.now(),fallas=[],falla=(c,t)=>{if(!c)fallas.push(t)}
const dentro=(x,z,r)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[e,f]=r[j];if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c}return c}

// Triángulos por celda en backlog/centro2, sin este trabajo: lejos, media y cerca. De cerca, +20 %; lo demás, +2 %.
const antes={'4_34':[12643,34795,113665],'5_34':[9696,23095,87932],'5_35':[11720,28734,94840],'4_35':[16390,40473,126869],'4_36':[11307,23152,90325],'5_36':[15068,29088,106882]}
const d={},peso={}
for(let x=900;x<1700;x+=200)for(let z=8400;z<9400;z+=200)await cargarPagina(x,z)
for(const id of Object.keys(antes)){
 peso[id]=[]
 for(const n of [0,1,2]){
  let t=0;const g=await construirSector(id,n,undefined,undefined,Object.assign(()=>{},{despejar:q=>{d[id]=q}}))
  g.traverse(o=>{if(!o.isMesh)return;const p=o.geometry.attributes.position;if(n===2&&o.material.name==='Piedra del centro'&&(id==='5_34')){ // la lámina del piso no se estira: medio metro o más por unidad
    const u=o.geometry.attributes.uv,ix=o.geometry.index;for(let k=0;k<ix.count;k+=3)for(const [a,b] of [[0,1],[1,2]]){const i=ix.getX(k+a),j=ix.getX(k+b),x=o.matrixWorld.elements[12]+p.getX(i),z=o.matrixWorld.elements[14]+p.getZ(i),l=Math.hypot(p.getX(i)-p.getX(j),p.getZ(i)-p.getZ(j)),e=Math.hypot(u.getX(i)-u.getX(j),u.getY(i)-u.getY(j));if(x>1200&&x<1318&&z>8679&&z<8756&&e>l*.6+.02)falla(false,'Lámina estirada en la plaza')}}
t+=(o.geometry.index?o.geometry.index.count:p.count)/3*(o.isInstancedMesh?o.count:1)})
  peso[id].push(Math.round(t));g.traverse(o=>o.geometry?.dispose())
 }
 for(const [n,tope] of [[0,1.02],[1,1.02],[2,1.2]])falla(peso[id][n]<=antes[id][n]*tope,id+' pesa '+peso[id][n]+' en el nivel '+n+', contra '+antes[id][n])
}
const muros=[];for(const id of Object.keys(antes))for(const {mod} of conjuntoDe(id)??[])mod.murosInstitucionales?.(id,(...r)=>muros.push(r))
const todos=Object.keys(antes).flatMap(id=>d[id][1].map(p=>[id,...p]))
const propio=(id,celda)=>(conjuntoDe(celda)??[]).filter(g=>g.mod.fachadasVictorino&&g.mod.sustituye(id,celda)).length===1

// Edificios alrededor de la plaza, contados en las fotos.
for(const [x,z,pisos,nombre] of [[1234,8760,4,'esquina granate'],[1247,8760,5,'vitrinas'],[1260,8765,5,'Central'],[1273,8760,8,'torre angosta'],[1282,8765,3,'drogueria amarilla'],[1301,8761,3,'ladrillo de la Carrera 11'],
 [1332,8775,8,'blanco y rojo'],[1328,8725,5,'ventanas azules'],[1212,8760,4,'republicano naranja'],[1192,8765,3,'CEDI'],[1163,8710,5,'gris de la Carrera 13'],[1145,8715,6,'gris de la Calle 12']]){
 const p=todos.filter(q=>dentro(x,z,q[4]));falla(p.length===1&&p[0][2]===pisos&&propio(p[0][1],p[0][0]),nombre+': '+(p.length?p.map(q=>q[2]+' pisos').join(' y ')+', sin fachada propia o con otra altura':'no está'))
}
falla(!['5_34','5_35'].some(id=>d[id][2].some(([t,r])=>t===1&&r.some(([x,z])=>x>1203&&x<1316&&z>8685&&z<8735))),'Queda prado en la plaza')

// Muretes, bancas y mástiles fuera del carril y de los edificios.
const mios=muros.filter(([x,z])=>x>1195&&x<1325&&z>8670&&z<8745)
for(const [x,z] of mios)falla(!invasionTM(x,z,.3)&&!todos.some(p=>dentro(x,z,p[4])),'Mueble mal puesto en '+[x,z].map(Math.round))
falla(mios.length>12,'La plaza no tiene muretes ni bancas')
// La gente: nadie dentro de un muro, un árbol, un edificio, un puesto o el carril.
const {planoVictorino,gransan,carpas=[],locales=[],visto,pintados=[]}=await cargar('sanVictorinoDatos').catch(()=>({})),{puestosVictorino}=await cargar('sanVictorinoGente')
if(planoVictorino){
 const gente=planoVictorino.gente().filter(g=>(g.ruta?.[0][1]??g.z)<9100),arboles=[...d['5_34'][3],...d['5_35'][3]]
 falla(gente.length>=100&&planoVictorino.aforo(12)>.9&&planoVictorino.aforo(3)<.3,'Poca gente o mal repartida en el día: '+gente.length)
 const estorba=(x,z,r,sentado)=>invasionTM(x,z,r)?'el carril':todos.some(p=>dentro(x,z,p[4]))?'un edificio':!sentado&&muros.some(([X,Z,w,f,a=0])=>Math.abs((x-X)*Math.cos(a)+(z-Z)*Math.sin(a))<w/2+r&&Math.abs((z-Z)*Math.cos(a)-(x-X)*Math.sin(a))<f/2+r)?'un muro':arboles.some(q=>Math.hypot(q[0]-x,q[1]-z)<r+.15)?'un árbol':puestosVictorino.some(p=>Math.hypot(p.x-x,p.z-z)<.95)?'un puesto':''
 const malos=new Set()
 for(const g of gente){
  if(!g.ruta){const e=estorba(g.x,g.z,.2,g.clase==='sentado');if(e)malos.add(g.clase+' sobre '+e+' en '+[g.x,g.z].map(v=>v.toFixed(1)));continue}
  for(let k=1;k<g.ruta.length;k++){const [x,z]=g.ruta[k-1],[X,Z]=g.ruta[k],n=Math.ceil(Math.hypot(X-x,Z-z)/.4);for(let i=0;i<=n;i++){const u=x+(X-x)*i/n,v=z+(Z-z)*i/n,e=estorba(u,v,.22);if(e){malos.add('camina sobre '+e+' en '+[u,v].map(q=>q.toFixed(0)));break}}}
 }
 falla(!malos.size,[...malos].slice(0,12).join('\n- '))
 // Con viajeros en la estación vecina, la gente viaja en su lote; si no, usa las figuras sola.
 const {zonaTVida}=await cargar('zonaTVida');let propias=0,invitados=0
 const figuras={CERCA:4,MEDIA:14,completo:true,claves:['a','b'],modelos:[],construir(){},ocultar(){},dibujar(l,n){propias=n}},v=zonaTVida({altura,figuras,plano:planoVictorino,compartir:l=>{invitados=l?.length??0}}),p={x:1258,z:8712,a:0,nivel:0}
 for(let i=0;i<30;i++)v.actualizar(p,.05,.5,false);const juntos=invitados;for(let i=0;i<30;i++)v.actualizar(p,.05,.5,true)
 falla(juntos>45&&juntos<=80&&!invitados&&propias>45,'Las figuras no se reparten bien: '+[juntos,invitados,propias])
 v.actualizar({x:2000,z:9000,a:0},.05,.5,true)
}else falla(false,'La plaza no tiene gente propia')

// Comercio: cada carpa y cada local en su sitio, sin otro edificio encima, fuera de la calzada y con paso al frente.
const vias=Object.keys(antes).flatMap(id=>d[id][0].map(v=>[v[3],v[0]/100,v[2]])),calzada=(x,z,r=0)=>vias.find(([l,w])=>l.some((b,i)=>{if(!i)return false;const a=l[i-1],u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return Math.hypot(x-a[0]-t*u,z-a[1]-t*v)<w+r}))
const borde=r=>r.flatMap((a,i)=>{const b=r[(i+1)%r.length],n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/3);return Array.from({length:n},(_,k)=>[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])})
falla(gransan&&carpas.length===8&&locales.length===3,'Faltan el GranSan o las carpas de Lo Nuestro')
if(gransan){
 for(const id of [gransan.id,visto.id,...carpas.map(q=>q.id),...locales.map(q=>q.id)]){
  const p=todos.filter(q=>q[1]===id);falla(p.length===1&&propio(id,p[0]?.[0]),'Predio '+id+': '+p.length);if(p.length!==1)continue
  for(const [x,z] of borde(p[0][4])){const v=calzada(x,z,.4);falla(!v||v[2]==='Vía de servicio','Predio '+id+' sobre '+v?.[2]+' en '+[x,z].map(Math.round))}
  const c=p[0][4].reduce(([x,z],q)=>[x+q[0]/p[0][4].length,z+q[1]/p[0][4].length],[0,0]);for(const o of todos)falla(o[1]===id||!dentro(...c,o[4]),'Otro edificio dentro de '+id+': '+o[1])
 }
 // De frente a cada fachada comercial se puede caminar: ni muro ni edificio a 1,8 m, salvo el puesto.
 for(const [n,a,b] of [...carpas.filter(q=>[4200000001,4200000002,4200000006,4200000007,4200000008].includes(q.id)).map(q=>[q.id,q.a,q.b]),['locales de la Calle 9',locales[1].r[0],locales[1].r[1]],['GranSan, Décima',gransan.SE,gransan.NE]]){
  const l=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/l,(b[1]-a[1])/l];let libres=0,N=0
  for(let s=1;s<l;s+=2){const x=a[0]+u[0]*s-u[1]*-1.8*-1,z=a[1]+u[1]*s+u[0]*1.8;N++;if(!todos.some(p=>dentro(x,z,p[4]))&&!muros.some(([X,Z,w,f,g=0])=>Math.abs((x-X)*Math.cos(g)+(z-Z)*Math.sin(g))<w/2+.25&&Math.abs((z-Z)*Math.cos(g)-(x-X)*Math.sin(g))<f/2+.25))libres++}
  falla(libres/N>.8,'Frente tapado: '+n+' '+libres+' de '+N)
 }
 const {puestosAnden}=await cargar('sanVictorinoDatos'),puestos=puestosAnden();falla(puestos.length>45,'Pocos puestos en los andenes: '+puestos.length)
 for(const [x,z,g] of puestos.filter(q=>q[1]<9100)){
  for(const s of [-1.1,0,1.1]){const X=x+s*Math.cos(g),Z=z+s*Math.sin(g),v=calzada(X,Z,.1);falla(!v,'Puesto sobre '+v?.[2]+' en '+[x,z].map(Math.round));falla(!todos.some(p=>dentro(X,Z,p[4])),'Puesto dentro de un edificio en '+[x,z].map(Math.round))}
 }
 for(const q of pintados)falla(!calzada(...q.a,-.3)&&!calzada(...q.b,-.3),'Piso pintado sobre la calle')
}

console.log('Triángulos por celda (lejos/media/cerca), antes y ahora:');for(const id of Object.keys(antes))console.log(' ',id,antes[id].join('/'),'→',peso[id].join('/'),[0,1,2].map(n=>(100*(peso[id][n]/antes[id][n]-1)).toFixed(1)+' %').join(' '))
await limpiar()
if(fallas.length){console.error(fallas.length+' fallas:\n- '+[...new Set(fallas)].slice(0,30).join('\n- '));process.exit(1)}
console.log('San Victorino: bien.',(performance.now()-inicio|0)+' ms');process.exit(0)
