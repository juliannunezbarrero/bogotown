// Lado aire de El Dorado: pistas, rodajes, plataforma, señales, reja,
// puentes de abordaje, aviones y hangares. Los datos salen de
// source/eldorado/construir.py (OpenStreetMap, ODbL).
import {aLocal,aMundo,tramosFachada} from './elDoradoPlano.js'
import {celdas,muroT1,parqueoAlto} from './elDoradoDatos.js'
import {nave,respaldo} from './elDorado.js'
import {instanciarAutos} from './autosQuietos.js'
import {cupo} from './cupos.js'
import {dibujarT1} from './elDoradoT1.js'
import {triangulos,superficie,dentro,esquina,base,repartir,preparados,pavimentar,materialesPiso,tendedor,tramos} from './ladoAire.js'
const {min,max,floor,ceil,hypot,abs,cos,sin,PI,round}=Math
export {triangulos,superficie,repartir}

// Material, color y repetición por clase de pavimento.
const pisos=[
 ['asfaltoDorado',0x43453f,12],['asfaltoDorado',0x5c5d55,12],['asfaltoDorado',0x54564f,12],['asfaltoDorado',0x68685e,12],
 ['losaDorado',0xaaa79a,15],['asfaltoDorado',0x65665f,12],['parqueoDorado',0x5b5d57,12],
 ['grass',0x86a67f,7],['grass',0x99d49d,6.3]
]
// Pasto del aeródromo y prado de los accesos, con el tono de los parques del atlas.
const pasto=[...pisos[7],'pasto'],prado=[...pisos[8],'prado']
const superficies=pisos.map((p,i)=>i===7?pasto:i===8?prado:[...p,'dorado'+i])
export const enCampo=(id,x,z)=>{
 const o=celdas[id];if(!o)return false
 if(o.c===1)return true
 const [X,Z]=esquina(id);return (o.c??[]).some(r=>dentro(r,(x-X)*10,(z-Z)*10))
}
export function pisoCentro(i,j,T,mats){
 const id=i+'_'+j;if(!celdas[id])return null
 materiales(T,mats)
 let p
 return {
  *preparar(n,b){p=yield* pavimentar(celdas[id],id,n,T,pisos.length);preparados.set(b,p)},
  suelo(x,z){
   if(!p)return null
   const c=p.clase[floor((x-p.X)/p.paso)*p.lado+floor((z-p.Z)/p.paso)]
   if(c>=0)return superficies[c]
   return enCampo(id,x,z)?pasto:celdas[id].j?.some(r=>dentro(r,(x-p.X)*10,(z-p.Z)*10))?prado:null
  },
  bordes:b=>b,omitir:()=>false,calzada:()=>false
 }
}
// Los prados y árboles del atlas venían del pasto genérico, no del aeropuerto.
const naves=new Map(),muelle=new Set([2202879488,2203207170,2203207171,2203207172,2203207173,2203207174])
export function arboladoOnce(id,d){
 if(!celdas[id])return
 const medio=r=>{let x=0,z=0;for(const p of r){x+=p[0];z+=p[1]}return [x/r.length,z/r.length]}
 d[3]=d[3].filter(([x,z])=>!enCampo(id,x,z))
 d[2]=d[2].filter(([,r])=>!enCampo(id,...medio(r))&&!r.some(([x,z])=>enCampo(id,x,z)))
 const s=new Set()
 for(const [ref,p,,r] of d[1])if(p<4&&ref!==2202560000&&!muelle.has(ref)&&enCampo(id,...medio(r))&&abs(superficie(r))>330)s.add(ref)
 naves.set(id,s)
}
export const sustituye=(id,sector)=>muelle.has(id)||!!naves.get(sector)?.has(id)&&id!==2201122305
const cuerpo=[];for(let i=0;i<muroT1.length;i+=2)cuerpo.push([muroT1[i],muroT1[i+1]])
// El sólido deja hueca la zona pública y conserva la fachada con sus puertas.
const hueco=(()=>{
 const cerca=(p,u,v)=>{const [a,b]=aLocal(...p);return hypot(a-u,b-v)<1.2},i=cuerpo.findIndex(p=>cerca(p,215.9,-32.6)),n=cuerpo.length
 let paso=1,f=cuerpo.findIndex(p=>cerca(p,0,87.6));if(i<0||f<0)return cuerpo
 // Recorrer del oriente al sur por el lado corto: la fachada tiene ocho tramos.
 if((f-i+n)%n>20)paso=-1
 const resto=[];for(let k=(f+paso+n)%n;k!==i;k=(k+paso+n)%n)resto.push(cuerpo[k])
 return [...resto,...[[215.9,-69],[16.6,-69],[-6,-46],[-35,-28],[-63.6,-13.4],[-81,-12.6],[-81,87.6]].map(p=>aMundo(...p))]
})()
const muretes=tramosFachada.filter(t=>t[4]===1).map(([a,b,c,d])=>{const l=hypot(c-a,d-b),n=[-(d-b)/l*.2,(c-a)/l*.2];return [[a-n[0],b-n[1]],[c-n[0],d-n[1]],[c+n[0],d+n[1]],[a+n[0],b+n[1]]].map(p=>aMundo(...p))})
export function huellasNacional(id){return id===2202560000?[hueco,...muretes]:muelle.has(id)?[]:undefined}

// --- Materiales --------------------------------------------------------------
const aerolineas=[
 ['avianca',0xd4132c,0xd4132c],['LATAM',0x1f1a7e,0x1f1a7e],['wingo',0x5e2a86,0x5e2a86],['JetSMART',0x1b4f9c,0xc8202f],['SATENA',0x174a9c,0x174a9c],
 ['Copa Airlines',0x0c3f7d,0x0c3f7d],['IBERIA',0xc8102e,0xc8102e],['AIR FRANCE',0x142a63,0x142a63],['Lufthansa',0x0b1f4d,0x0b1f4d],['TURKISH AIRLINES',0xc8102e,0x26303a],
 ['clic',0xf26a21,0xf26a21],['avianca cargo',0xd4132c,0xd4132c],['LATAM CARGO',0x1f1a7e,0x1f1a7e],['UPS',0x4e3423,0x4e3423],['FedEx',0x4d2a86,0x4d2a86],
 ['ATLAS AIR',0x10335f,0x10335f],['FUERZA AEROESPACIAL',0x7b838a,0x3d4650],['14L-32R',0,0],['14R-32L',0,0],['EL DORADO',0,0],['AVIACIÓN GENERAL',0,0],['ENTRADA',0,0]
]
const porZona=[[0,0,0,1,1,2,3,5,0,1,4],[0,4,10],[11,12,13,14,15,11],[16,4],[16],[0,0,1,1,2,3,5]],grandes=[0,6,7,8,9,0]
export function materiales(T,mats){
 if(mats.rotulosAire)return
 const lienzo=materialesPiso(T,mats)
 mats.rotulosAire=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,alphaTest:.45,map:lienzo(1024,aerolineas.length*64,(g,w)=>{
  g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff'
  for(const [i,[l]] of aerolineas.entries()){g.font='bold 54px Arial';const q=min(1.75,980/g.measureText(l).width);g.save();g.translate(w/2,i*64+33);g.scale(q,1);g.fillText(l,0,0);g.restore()}
 },false)})
 // La fachada pública usa su propio vidrio: se oculta cuando existe el interior.
 for(const clave of ['cristalDorado','cristalFachada']){
 const cristal=mats[clave]=new T.MeshPhongMaterial({vertexColors:true,envMap:mats.env??null,combine:T.MixOperation,reflectivity:1,specular:0x6f7f7b,shininess:90})
 cristal.onBeforeCompile=q=>{
  q.uniforms.noche=mats.noche??{value:0}
  // Reflejo acotado del cielo, mayor al rasante, sobre un vidrio verde oscuro.
  const reflejo=T.ShaderChunk.envmap_fragment.replace(/outgoingLight = mix\( outgoingLight, envColor\.xyz[^;]+;/,'outgoingLight=mix(outgoingLight,min(envColor.rgb,vec3(1.))*mix(vec3(.50,.66,.62),vec3(.10,.13,.17),noche),.17+.5*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.));')
  q.fragmentShader='uniform float noche;\n'+q.fragmentShader.replace('#include <envmap_fragment>',reflejo).replace('#include <opaque_fragment>','outgoingLight+=noche*noche*vec3(.26,.20,.11);\n#include <opaque_fragment>')
 }
 }
 mats.avionDorado=new T.MeshPhongMaterial({vertexColors:true,specular:0x5c6166,shininess:46})
}

// --- Señales pintadas --------------------------------------------------------
const blanco=0xe9e9e2,oro=0xe6b01f,rojo=0xc4302b
const trazos={ // segmentos en una retícula 3 × 9 m
 1:[[1.5,0,1.5,9],[1.5,9,.4,7.4]],2:[[0,.45,3,.45],[.2,.6,2.7,4.8],[2.6,4.6,2.6,8.4],[2.8,8.55,.2,8.55],[.4,8.5,.4,6.6]],
 3:[[0,.45,2.6,.45],[2.6,.3,2.6,8.7],[2.6,8.55,0,8.55],[.7,4.6,2.6,4.6]],4:[[2.3,0,2.3,9],[2.3,8.8,.1,3.2],[0,2.9,3,2.9]],
 L:[[.4,0,.4,9],[.2,.45,3,.45]],R:[[.4,0,.4,9],[.4,8.55,2.6,8.55],[2.6,8.7,2.6,4.7],[2.6,4.6,.4,4.6],[1.3,4.6,2.7,0]]
}
function* pintar(b,o,id,n,altura){
 const {tender,cinta,barra,X,Z}=tendedor(b,id,n,altura)
 const p=preparados.get(b);let k=0
 if(p){
  for(const l of p.piezas.values()){
   for(let i=0;i<l.length;i+=2){const [m,c,rep]=pisos[l[i]];tender(m,c,l[i+1],m==='grass'||m==='parqueoDorado'?.04:0,rep)}
   if(++k%16===0)yield
  }
  preparados.delete(b)
 }
 const mundo=r=>r.map((v,i)=>v/10+(i%2?Z:X))
 for(const [t,...q] of o.l??[]){
  if(!n&&t>2)continue
  const r=mundo(q)
  if(t===2&&n===2){cinta('pinturaDorado',oro,r,.16,.012,-.18);cinta('pinturaDorado',oro,r,.16,.012,.18)}
  else cinta('pinturaDorado',t===5?rojo:oro,r,t===3?.85:t===5?.3:n===2?.2:.34,.012)
  if(++k%4===0)yield
 }
 for(const [x,z,t,a,w,l] of o.m??[]){
  if(!n&&t&&k%2)continue
  barra(t?'cauchoDorado':'pinturaDorado',t?0x17181a:blanco,x/10+X,z/10+Z,a,w/10,l/10,t?.006:.012)
  if(++k%10===0)yield
 }
 for(const [x,z,t,a] of o.n??[]){
  const x0=x/10+X,z0=z/10+Z,u=cos(a),v=sin(a)
  // Fila de cifras y, más cerca del umbral, la letra. Doble ancho, como en la pista.
  const letra=(ch,centro,pie)=>{for(const [s,d,S,D] of trazos[ch]??[]){
   const P=(s,d)=>[x0+(pie+d)*u-(centro+(s-1.5)*1.7)*v,z0+(pie+d)*v+(centro+(s-1.5)*1.7)*u]
   const A=P(s,d),B=P(S,D);cinta('pinturaDorado',blanco,[...A,...B],1.05,.012)
  }}
  letra(t[0],-3.6,2);letra(t[1],3.6,2);letra(t[2],0,-12)
 }
 for(const [x,z,a,ref] of o.e??[]){
  const x0=x/10+X,z0=z/10+Z,u=cos(a),v=sin(a)
  for(const d of [-1.5,-.7])barra('pinturaDorado',oro,x0+d*u,z0+d*v,a,26,.3,.014)
  if(n)for(const d of [.1,.9])for(let s=-12.5;s<13;s+=1.8)barra('pinturaDorado',oro,x0+d*u-s*v,z0+d*v+s*u,a,.9,.3,.014)
  if(n)for(const s of [-20,20]){
   const X0=x0-s*v,Z0=z0+s*u
   b.box('solid',0x2c2f31,X0,.35,Z0,3.1,.5,.2,a+PI/2);b.box('solid',rojo,X0,1.05,Z0,3.5,1.05,.3,a+PI/2)
   letrero(b,ref==='14L/32R'?17:18,0xffffff,X0-u*.17,1.05,Z0-v*.17,v,-u,3.2,.62)
   letrero(b,ref==='14L/32R'?17:18,0xffffff,X0+u*.17,1.05,Z0+v*.17,-v,u,3.2,.62)
  }
  yield
 }
 if(n===2)for(const [x,z,t,a,w,l] of o.m??[])if(!t&&w===9&&l===500){
  // Balizas de borde sobre la berma.
  for(const s of [-1,1]){const X0=x/10+X-sin(a)*s*3,Z0=z/10+Z+cos(a)*s*3;if(p&&p.clase[floor((X0-X)/4)*64+floor((Z0-Z)/4)]===1){b.rod('solid',0xd8a52a,[X0,.08,Z0],[X0,.42,Z0],.07,.07,6);b.box('solid',0xfff4d8,X0,.48,Z0,.2,.14,.2)}}
 }
}
// Texto centrado en (x,y,z) que se lee de izquierda a derecha según (u,v).
function letrero(b,i,c,x,y,z,u,v,w,h,inclinado=0,nx=0,nz=0){
 const N=aerolineas.length,a=1-i/N,q=a-1/N
 b.face('rotulosAire',[[x-u*w/2,y-h/2,z-v*w/2],[x+u*w/2,y-h/2,z+v*w/2],[x+u*w/2+nx,y+h/2-inclinado,z+v*w/2+nz],[x-u*w/2+nx,y+h/2-inclinado,z-v*w/2+nz]],c,[0,q,1,q,1,a,0,a])
}

// --- Reja y cierres ----------------------------------------------------------
function* cerramiento(b,o,id,n){
 const [X,Z]=esquina(id);let k=0
 const acero=0x9da5a6
 for(const r of o.r??[])for(const [x,z,dx,dz,l] of tramos(r,X,Z,n===2?3:n?6:16)){
  const g=Math.atan2(dz,dx),P=(s,y,d=0)=>[x+dx*s-dz/l*d,y,z+dz*s+dx/l*d]
  b.face('mallaDorado',[P(0,.3),P(1,.3),P(1,2.55),P(0,2.55)],0xaab1b1,[0,0,l*3.4,0,l*3.4,7.6,0,7.6])
  if(n){
   b.box('solid',0xa29f95,x+dx/2,.18,z+dz/2,l+.02,.36,.2,g)
   b.rod('solid',acero,P(0,.2),P(0,2.6),.045,.045,5)
   b.rod('solid',acero,P(0,2.6),P(0,3.02,.36),.035,.035,4)
  }
  if(n===2){
   b.rod('solid',acero,P(0,2.55),P(1,2.55),.026,.026,4)
   for(const s of [.3,.65,1])b.rod('solid',0x838b8c,P(0,2.6+.42*s,.36*s),P(1,2.6+.42*s,.36*s),.011,.011,3)
   if(k%9===0)b.rod('solid',acero,P(0,2.3),P(.75,.3),.03,.03,4)
  }
  if(++k%16===0)yield
 }
 // Aletas verticales grises sobre muro bajo, alrededor del parqueadero.
 for(const r of o.v??[])for(const [x,z,dx,dz,l] of tramos(r,X,Z,n===2?3:8)){
  const g=Math.atan2(dz,dx)
  b.box('solid',0xb4b1a7,x+dx/2,.27,z+dz/2,l+.02,.54,.24,g)
  if(n===2){for(let s=.12;s<l;s+=.27)b.box('solid',0xc6cacb,x+dx*s/l,1.45,z+dz*s/l,.045,1.86,.17,g)
   b.box('solid',0xa7adae,x+dx/2,2.36,z+dz/2,l+.02,.07,.19,g)}
  else b.face('mallaDorado',[[x,.5,z],[x+dx,.5,z+dz],[x+dx,2.4,z+dz],[x,2.4,z]],0xd4d8d8,[0,0,l*3,0,l*3,6,0,6])
  if(++k%4===0)yield
 }
 if(n)for(const [x,z,a] of o.g??[]){
  // Portón de servicio: garita, talanquera arriba y pilares.
  const u=cos(a),v=sin(a),P=(s,y,d)=>[x/10+X+s*u-d*v,y,z/10+Z+s*v+d*u],caja=(m,c,s,y,d,w,h,l)=>{const p=P(s,y,d);b.box(m,c,...p,w,h,l,a)}
  caja('solid',0xd8d8d0,0,1.3,6.6,3,2.6,2.5);caja('cristalDorado',0x425854,0,1.62,6.6,3.04,.95,2.54);caja('solid',0x33434d,0,2.72,6.6,3.7,.2,3.2)
  for(const d of [-4.6,4.6]){caja('solid',0xb1aea4,0,1.3,d,.42,2.6,.42);caja('solid',oro,0,.6,d,.45,.26,.45)}
  b.rod('solid',0xd9d9d2,P(1.2,1,4.1),P(1.2,4.6,-.2),.06,.05,5);caja('solid',oro,1.2,.55,4.1,.35,1.1,.35)
  if(abierto(id,x,z)){
   for(const d of [-4.6,4.6])caja('solid',0x33434d,0,3.45,d,.3,1.7,.3)
   caja('solid',0x17457a,0,3.75,0,.2,1.2,9.5)
   for(const s of [-1,1]){
    const [X0,,Z0]=P(s*.115,0,0)
    letrero(b,20,0xffffff,X0,3.95,Z0,s*v,-s*u,6.4,.62);letrero(b,21,0xffd34d,X0,3.42,Z0,s*v,-s*u,4,.4)
   }
   for(const d of [-4.34,4.34]){
    b.face('mallaDorado',[P(.3,.15,d),P(4.6,.15,d),P(4.6,2.4,d),P(.3,2.4,d)],0xaab1b1,[0,0,14.6,0,14.6,7.6,0,7.6])
    for(const y of [.15,2.4])b.rod('solid',0x9da5a6,P(.3,y,d),P(4.6,y,d),.035,.035,5)
    for(const s of [.3,4.6])b.rod('solid',0x9da5a6,P(s,.05,d),P(s,2.4,d),.045,.045,5)
   }
  }
  yield
 }
}
// El portón de los hangares sobre la Calle 26 queda abierto: hojas de malla corridas hacia
// adentro y letrero encima. A pocos pasos espera la avioneta (HANGAR en juego.js).
const abierto=(id,x,z)=>id==='-32_11'&&x===1334&&z===520
export function murosInstitucionales(id,rect){
 const o=celdas[id];if(!o)return
 const [X,Z]=esquina(id)
 for(const r of [...o.r??[],...o.v??[]])for(const [x,z,dx,dz,l] of tramos(r,X,Z,12))rect(x+dx/2,z+dz/2,l+.05,.26,Math.atan2(dz,dx))
 for(const [x,z,a] of o.g??[]){
  const u=cos(a),v=sin(a),cx=x/10+X,cz=z/10+Z
  rect(cx-6.6*v,cz+6.6*u,3,2.5,a)
  for(const d of [-4.6,4.6])rect(cx-d*v,cz+d*u,.45,.45,a)
  rect(cx+1.2*u-4.1*v,cz+1.2*v+4.1*u,.35,.35,a)
  if(abierto(id,x,z))for(const d of [-4.4,4.4])rect(cx+2.45*u-d*v,cz+2.45*v+d*u,4.3,.14,a)
 }
 for(const [x,z,a,t] of o.a??[])for(const [s,d,w,l] of apoyos[t])rect(x/10+X+s*cos(a)-d*sin(a),z/10+Z+s*sin(a)+d*cos(a),w,l,a)
 for(const [x,z,dx,dz] of o.b??[])rect(x/10+X+dx/10*.74,z/10+Z+dz/10*.74,1,3.6,Math.atan2(dz,dx))
 for(const [x,z,t,l] of o.q??[])if(t<3&&ocupa(x,z,t))rect(x/10+X,z/10+Z,t===2?2.6:1.9,t===2?9:4.3,giro+l*PI,0,undefined,cupoAire(x/10+X,z/10+Z))
}
const giro=.1668
const ocupa=(x,z,t)=>abs(x*31+z*17+(x*z>>3))%100<(t===1?86:t===2?58:70)

// --- Aviones -----------------------------------------------------------------
// [largo, radio, altura del eje, semienvergadura]. Trenes y motores para colisión.
const medidas=[[37.6,2,3.7,17.05],[56.7,2.95,5,30],[27.2,1.42,2.6,13.5]]
const apoyos=[[[0,0,33,2.2],[2.4,5.75,4,2],[2.4,-5.75,4,2]],[[0,0,50,3],[5,9.8,5.5,3],[5,-9.8,5.5,3]],[[0,0,24,2],[2.5,4,3,1.2],[2.5,-4,3,1.2]]]
const modelos=new Map()
function modelo(T,t,cerca){
 const clave=t+(cerca?'c':'l');if(modelos.has(clave))return modelos.get(clave)
 const [L,R,Y,E]=medidas[t],partes=[[],[]],color=new T.Color()
 const tri=(q,A,B,C,c,nA,nB,nC)=>{
  color.setHex(c)
  if(!nA){const u=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],v=[C[0]-A[0],C[1]-A[1],C[2]-A[2]];const m=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=hypot(...m)||1;nA=nB=nC=m.map(k=>k/l)}
  for(const [p,m] of [[A,nA],[B,nB],[C,nC]])partes[q].push(...p,...m,color.r,color.g,color.b)
 }
 const cuad=(q,A,B,C,D,c,...m)=>{tri(q,A,B,C,c,m[0],m[1],m[2]);tri(q,A,C,D,c,m[0],m[2],m[3])}
 // Prisma entre dos perfiles [x delantera, x trasera, y, z, espesor].
 const ala=(q,a,e,c,cc=c)=>{for(const s of [1,-1]){
  const f=([d,k,y,z,g])=>[[d,y,z*s],[d-(d-k)*.35,y+g/2,z*s],[k,y,z*s],[d-(d-k)*.35,y-g/2,z*s]],A=f(a),B=f(e)
  for(let i=0;i<4;i++){const j=(i+1)%4,p=[A[i],B[i],B[j],A[j]];if(s<0)p.reverse();cuad(q,...p,i<2?c:cc)}
  const p=[B[0],B[3],B[2],B[1]];if(s>0)p.reverse();cuad(q,...p,c)
 }}
 const tubo=(q,x0,r0,x1,r1,y,z,c,m=cerca?12:7)=>{for(let i=0;i<m;i++){
  const f=k=>{const a=k*2*PI/m;return [cos(a),sin(a)]},[ca,sa]=f(i),[cb,sb]=f(i+1)
  const P=(x,r,c,s)=>[x,y+r*s,z+r*c],a=[0,sa,ca],e=[0,sb,cb]
  cuad(q,P(x0,r0,ca,sa),P(x1,r1,ca,sa),P(x1,r1,cb,sb),P(x0,r0,cb,sb),c,a,a,e,e)
 }}
 const disco=(q,x,r,y,z,c,m=cerca?12:7)=>{for(let i=0;i<m;i++){const a=i*2*PI/m,e=(i+1)*2*PI/m;tri(q,[x,y,z],[x,y+r*sin(e),z+r*cos(e)],[x,y+r*sin(a),z+r*cos(a)],c)}}
 // Fuselaje: [fracción desde la nariz, radio, desplazamiento vertical].
 const est=[[0,.03,-.3],[.014,.36,-.22],[.04,.62,-.13],[.075,.84,-.05],[.13,1,0],[.66,1,0],[.77,.9,.09],[.87,.58,.33],[.955,.25,.56],[1,.08,.64]]
 const m=cerca?18:10,claro=0xf4f5f5,panza=0xc3c8cc
 const nodo=(e,i)=>{const a=(i/m)*2*PI,[f,r,d]=e;return [[L*(.5-f),Y+R*(d+r*cos(a)),R*r*sin(a)],[0,cos(a),sin(a)]]}
 for(let k=1;k<est.length;k++)for(let i=0;i<m;i++){
  const [A,a]=nodo(est[k-1],i),[B,e]=nodo(est[k],i),[C,g]=nodo(est[k],i+1),[D,h]=nodo(est[k-1],i+1)
  const an=abs(((i+.5)/m+.5)%1-.5)*360,parabrisas=k===3&&an>18&&an<78,c=parabrisas?0x1c242b:an>128?panza:claro
  cuad(k>=8?1:0,A,D,C,B,k>=8?0xffffff:c,a,h,g,e)
 }
 // Ventanillas y puertas, un poco por fuera de la piel.
 const lado=(x0,x1,g0,g1,c)=>{for(const s of [1,-1]){
  const P=(x,g)=>[x,Y+R*1.006*sin(g),s*R*1.006*cos(g)],p=[P(x0,g0),P(x1,g0),P(x1,g1),P(x0,g1)];if(s>0)p.reverse();cuad(0,...p,c)
 }}
 const carguero=false
 if(cerca){for(let x=L*.335;x>-L*.27;x-=t===1?.75:.62)lado(x,x-.27,.17,.17+.36/R,0x27323b)
  for(const x of [.365,-.3])lado(L*x,L*x-.06,-.22,.72,0x8b9297),lado(L*x-.95,L*x-1.01,-.22,.72,0x8b9297)}
 else lado(L*.335,-L*.27,.18,.18+.24/R,0x66727a)
 const plata=0xb9bfc4,gris=0x878e94
 if(t<2){
  const g=t?1:0,xr=[6.6,10.5][g],cr=[7.2,12.5][g],xt=[-2.4,-7.5][g],ct=[1.5,2.4][g],y0=Y-R*.55,yt=y0+[1.55,4.2][g]
  const codo=.36,mx=xr-(xr-xt)*codo
  ala(0,[xr,xr-cr,y0,R*.6,.95+g*.5],[mx,xr-cr-g*.6,y0+(yt-y0)*.3,E*codo,.55+g*.2],plata,gris)
  ala(0,[mx,xr-cr-g*.6,y0+(yt-y0)*.3,E*codo,.55+g*.2],[xt,xt-ct,yt,E,.16],plata,gris)
  ala(1,[xt,xt-ct,yt,E,.14],[xt-1.5,xt-2.3,yt+2.2+g*.3,E+.5,.06],0xffffff)
  const ez=[5.75,9.8][g],er=[1.12,1.75][g],ex=[7.7,11.5][g],ey=[1.98,2.55][g]
  for(const s of [1,-1]){
   tubo(0,ex,er*.92,ex-1,er,ey,s*ez,0xd9dcde);tubo(0,ex-1,er,ex-3.1-g*1.6,er*.86,ey,s*ez,0xeceeef);tubo(0,ex-3.1-g*1.6,er*.6,ex-4.6-g*2,er*.34,ey,s*ez,0x6d6a66)
   disco(0,ex-.12,er*.9,ey,s*ez,0x1b1e22);if(cerca)disco(0,ex-.1,er*.28,ey,s*ez,0x9aa0a4)
   ala(0,[ex-1.4,ex-5.6-g*2,ey+er*.7,ez-.16,.1],[ex-1.4,ex-5.6-g*2,ey+er*.72,ez+.16,.1],plata)
  }
  ala(0,[-L*.375,-L*.47,Y+R*.35,R*.3,.4],[-L*.45,-L*.485,Y+R*.75,[6.2,9.9][g],.12],plata,gris)
 }else{
  ala(0,[2.6,0,Y+R*1.02,0,.5],[2.6,0,Y+R*1.02,5.2,.42],plata,gris);ala(0,[2.6,0,Y+R*1.02,5.2,.42],[2,.6,Y+R*1.15,E,.16],plata,gris)
  for(const s of [1,-1]){tubo(0,4.8,.35,4,.58,Y+R*.8,s*4.05,0xe4e6e7);tubo(0,4,.58,.2,.3,Y+R*.8,s*4.05,0xe4e6e7)
   for(let k=0;k<6;k++){const a=k*PI/3,P=(r,d)=>[4.75,Y+R*.8+r*cos(a+d),s*4.05+r*sin(a+d)];tri(0,P(.2,0),P(1.95,-.06),P(1.95,.06),0x34383c);tri(0,P(.2,0),P(1.95,.06),P(1.95,-.06),0x34383c)}}
  ala(1,[-L*.44,-L*.5,Y+R+4.1,0,.2],[-L*.455,-L*.495,Y+R+4.1,3.7,.08],0xffffff)
 }
 // Deriva: dos caras y cantos.
 const alta=[6.1,8.6,4.2][t],f=[[-L*.35,Y+R*.86],[-L*.455,Y+R*.86+alta],[-L*.5,Y+R*.86+alta],[-L*.475,Y+R*.75]],g=.17+t%2*.1
 for(const s of [1,-1]){const p=f.map(([x,y],i)=>[x,y,s*g*(i===1||i===2?.45:1)]);if(s>0)p.reverse();cuad(1,...p,0xffffff)}
 for(let i=0;i<3;i++){const [x,y]=f[i],[X,W]=f[i+1],e=i?.45:1,h=i===2?1:.45;cuad(1,[x,y,-g*e],[x,y,g*e],[X,W,g*h],[X,W,-g*h],0xffffff)}
 // Trenes de aterrizaje.
 const rueda=(x,z,r,w)=>{const m=cerca?10:6;for(let i=0;i<m;i++){const a=i*2*PI/m,e=(i+1)*2*PI/m,P=(k,d)=>[x+r*cos(k),r+r*sin(k),z+d]
  cuad(0,P(a,-w),P(a,w),P(e,w),P(e,-w),0x202224);tri(0,[x,r,z+w],P(a,w),P(e,w),0x6f7579);tri(0,[x,r,z-w],P(e,-w),P(a,-w),0x6f7579)}}
 const pata=(x,z,y)=>{for(const [a,c] of [[.09,0],[0,.09],[-.09,0],[0,-.09]]){const q=[-c,a];cuad(0,[x+a,.4,z+c],[x+a,y,z+c],[x+q[0],y,z+q[1]],[x+q[0],.4,z+q[1]],0xa4aaae)}}
 const r=[.55,.68,.42][t],xn=L*[.365,.39,.38][t],xm=[-1,-1.6,-.6][t],zm=[3.8,4.9,2][t]
 pata(xn,0,Y-R*.7);for(const s of [-.25,.25])rueda(xn,s,r*.68,.12)
 for(const s of [1,-1]){pata(xm,s*zm,Y-R*.5);for(const d of [-.42,.42])for(const q of t===1?[-.8,.8]:[0])rueda(xm+q,s*zm+d,r,.2)}
 const geos=partes.map(a=>{
  const k=a.length/9,g=new T.BufferGeometry(),P=new Float32Array(k*3),N=new Float32Array(k*3),C=new Float32Array(k*3)
  for(let i=0;i<k;i++)for(let j=0;j<3;j++){P[i*3+j]=a[i*9+j];N[i*3+j]=a[i*9+3+j];C[i*3+j]=a[i*9+6+j]}
  g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3));g.setAttribute('color',new T.BufferAttribute(C,3))
  g.computeBoundingSphere();return g
 })
 modelos.set(clave,geos);return geos
}
export function* aviones(b,T,mats,altura,o,id,n){
 if(!o.a||!b.g)return
 const [X,Z]=esquina(id),grupos=[[],[],[]]
 for(const q of o.a)grupos[q[3]].push(q)
 const matriz=new T.Matrix4(),color=new T.Color()
 for(let t=0;t<3;t++)if(grupos[t].length){
  const [L,R,Y]=medidas[t]
  const aerolinea=([,,,,zona,k])=>t===1&&zona===0?grandes[k%grandes.length]:porZona[zona][k%porZona[zona].length]
  for(const [parte,g] of modelo(T,t,n===2).entries()){
   const malla=new T.InstancedMesh(g,mats.avionDorado,grupos[t].length)
   malla.userData.geometriaCompartida=true;malla.name='El Dorado · avión '+t+' · '+parte
   for(const [i,q] of grupos[t].entries()){
    const x=q[0]/10+X,z=q[1]/10+Z
    malla.setMatrixAt(i,matriz.makeRotationY(-q[2]).setPosition(x,altura(x,z)+base,z))
    if(parte)malla.setColorAt(i,color.setHex(aerolineas[aerolinea(q)][1]))
   }
   b.g.add(malla)
  }
  for(const q of grupos[t]){
   const x=q[0]/10+X,z=q[1]/10+Z,a=q[2],u=cos(a),v=sin(a),h0=altura(x,z)+base,i=aerolinea(q)
   const punto=(s,y,d)=>{const X0=x+s*u-d*v,Z0=z+s*v+d*u;return [X0,y+h0-altura(X0,Z0),Z0]}
   const N=aerolineas.length,top=1-i/N,w=min(11,L*.27),r=R*1.05
   // Nombre sobre el costado, entre 14° y 46° de la piel del fuselaje.
   for(const s of [1,-1]){
    const A=d=>[Y+r*sin(d),s*r*cos(d)],[y0,z0]=A(.62),[y1,z1]=A(1.12),c=L*.17
    b.face('rotulosAire',[punto(c-s*w/2,y0,z0),punto(c+s*w/2,y0,z0),punto(c+s*w/2,y1,z1),punto(c-s*w/2,y1,z1)],aerolineas[i][2],[0,top-1/N,1,top-1/N,1,top,0,top])
   }
   if(n&&t<2&&q[4]<3)yield* rampa(b,punto,a,L,q[5],n)
  }
  yield
 }
}
// Equipos de tierra junto a cada posición: tractor, carretas, conos y banda.
function* rampa(b,p,a,L,k,n){
 const caja=(c,s,y,d,w,h,l,g=0,m='solid')=>b.box(m,c,...p(s,y,d),w,h,l,a+g)
 const lado=k%2?1:-1,x=-L*.08,z=lado*(6+k%3)
 caja(0xe8e4d6,x-6,.75,z+lado*4,3,.9,1.7);caja(0x2b3a44,x-5.6,1.45,z+lado*4,1.1,.6,1.5);
 for(let i=0;i<2+k%3;i++){const s=x-9.6-i*3.4;caja(0x7f868a,s,.55,z+lado*4,2.9,.16,1.6);caja([0xc7cbcd,0x2f5f94,0xb5463c][(i+k)%3],s,1.25,z+lado*4,2.5,1.2,1.45)}
 if(k%3===0){caja(0xd9dcdc,x+14,1.7,z,7,2.1,2.4,.9);caja(0xf0f0ea,x+17.6,1.35,z+lado*3.2,2,1.7,2.3,.9)}
 if(k%3===1){b.rod('solid',0xd3a323,p(-L*.2,.9,lado*7),p(-L*.2,2.7,lado*2.3),.35,.35,4);caja(0xe0e0d8,-L*.2,.6,lado*6.6,1.9,.8,4)}
 if(n===2)for(const [s,d] of [[L/2+1,0],[-L*.2,lado*16],[-L*.2,-lado*16],[-L/2-1,0]]){const q=p(s,0,d);b.rod('solid',0xe2672a,q,[q[0],q[1]+.62,q[2]],.17,.03,6)}
 yield
}

// --- Puentes de abordaje -----------------------------------------------------
function* puentes(b,o,id,n,altura){
 const [X,Z]=esquina(id);let k=0
 for(const [x,z,dx,dz] of o.b??[]){
  const x0=x/10+X,z0=z/10+Z,l=hypot(dx,dz)/10,u=dx/10/l,v=dz/10/l,h0=altura(x0,z0),a=Math.atan2(v,u)
  const P=(s,y,d)=>{const q=x0+s*u-d*v,e=z0+s*v+d*u;return [q,y+h0-altura(q,e),e]}
  const caja=(m,c,s,y,d,w,h,e)=>b.box(m,c,...P(s,y,d),w,h,e,a)
  const piso=s=>5.3-1.75*max(0,min(1,(s-l*.35)/(l*.6)))
  // Tramo fijo ancho y telescópico angosto, con costados vidriados.
  for(const [s0,s1,w,h] of [[0,l*.42,1.75,3],[l*.4,l*.74,1.55,2.75],[l*.72,l-1.6,1.38,2.55]]){
   const y0=piso(s0),y1=piso(s1)
   for(const d of [-1,1]){
    const q=(s,y)=>P(s,y,d*w),cara=(m,c,a0,a1)=>{const f=[q(s0,y0+a0),q(s1,y1+a0),q(s1,y1+a1),q(s0,y0+a1)];if(d<0)f.reverse();b.face(m,f,c)}
    cara('solid',0x9ca4a7,-.35,.75);cara('cristalDorado',0x3d5350,.75,h-.55);cara('solid',0xc3c8c9,h-.55,h)
    if(n===2)for(let s=s0+1.4;s<s1;s+=2.3)b.rod('solid',0xb9bfc0,P(s,piso(s)+.7,d*(w+.02)),P(s,piso(s)+h-.5,d*(w+.02)),.06,.06,4)
   }
   b.face('solid',[P(s0,y0+h,-w),P(s0,y0+h,w),P(s1,y1+h,w),P(s1,y1+h,-w)],0xd2d5d4)
   b.face('solid',[P(s0,y0-.35,w),P(s0,y0-.35,-w),P(s1,y1-.35,-w),P(s1,y1-.35,w)],0x6c7376)
   for(const [s,y,g] of [[s0,y0,-1],[s1,y1,1]]){const f=[P(s,y-.35,-w),P(s,y-.35,w),P(s,y+h,w),P(s,y+h,-w)];if(g>0)f.reverse();b.face('solid',f,0x8f979a)}
  }
  const y=piso(l)
  b.rod('solid',0xb5bbbc,P(l*.42,0,0),P(l*.42,piso(l*.42)-.3,0),.55,.55,n===2?10:6)
  b.rod('solid',0xc9cdcd,P(l*.42,piso(l*.42)-.4,0),P(l*.42,piso(l*.42)+3.1,0),2.05,2.05,n===2?14:7)
  caja('solid',0xc6cacb,l-1.2,y+1.35,0,3.6,3,3.7);caja('solid',0x55595b,l+.7,y+1.25,0,.5,2.35,2.8);caja('cristalDorado',0x2f4142,l-1.2,y+1.75,0,3.64,.9,3.74)
  // Bogie elevador.
  const s=l*.74
  for(const d of [-1.9,1.9]){caja('solid',0xe0b02c,s,(piso(s)+1)/2,d,.42,piso(s)+.9,.42);b.rod('solid',0x232527,P(s,.55,d-.3),P(s,.55,d+.3),.55,.55,n===2?10:6)}
  caja('solid',0x8c9396,s,1.15,0,.6,.45,4.2)
  if(n===2){for(let i=0;i<8;i++)caja('solid',0x7f8689,l-2.6-i*.42,y-.4-i*y/8.6,2.6,.4,.07,1);b.rod('solid',0xa5abac,P(l-2.4,y+.6,3.1),P(l-5.8,.9,3.1),.035,.035,4)}
  // Torre de iluminación de plataforma, una de cada tres posiciones.
  if(k%3===0){const d=k%2?9:-9;b.rod('solid',0x9ea5a7,P(2,0,d),P(2,23,d),.3,.16,7);caja('solid',0x70777a,2,23.2,d,1.2,.5,4.4);for(let i=-1.6;i<2;i+=.8)caja('solid',0xfff3d8,2.65,23.1,d+i,.15,.36,.55)}
  k++;yield
 }
}

// --- Hangares, parqueaderos y camiones ---------------------------------------
// Los cajones a ras forman el parqueadero de cada celda. Los de la azotea del edificio
// (t=3) son decorado: no hay rampa para subir. Los de carga (t=2) los ocupan camiones.
const cuposAire=new Map(),claveAire=(x,z)=>Math.round(x*10)*1e6+Math.round(z*10),cupoAire=(x,z)=>cuposAire.get(claveAire(x,z))
const modelosAuto=['cx5','corollacross','corsa','duster1','ecosport','hb20','mazda3'],coloresAuto=[0xe8e7e5,0xaeb6bb,0x607989,0x57595b,0xbab1a3,0x99534b,0xf3f2e9,0x2b2d30]
export const parqueaderos=Object.entries(celdas).flatMap(([id,o])=>{
 const [X,Z]=esquina(id),cupos=[]
 for(const [x,z,t,l] of o.q??[]){
  if(t>1)continue
  const px=x/10+X,pz=z/10+Z,h=abs(x*7+z*13)
  const c=cupo(px,pz,giro+l*PI,{ocupado:ocupa(x,z,t),taxi:t===1,modelo:t===1?'grandi10':modelosAuto[h%modelosAuto.length],color:t===1?0xf6bd24:coloresAuto[(h>>2)%coloresAuto.length]})
  cuposAire.set(claveAire(px,pz),c);cupos.push(c)
 }
 return cupos.length?[{id:'aire'+id,cupos,suelo:.13}]:[]
})
const chapas=[0xb9bdbc,0x4f7396,0xc9cbc7,0x5c8f8c,0xa9adab,0x8b979c,0xd4d3cb]
function* camiones(b,altura,lista){
 for(const [x,z,g,k] of lista){
  const u=cos(g+PI/2),v=sin(g+PI/2),P=(s,y)=>[x+s*u,y,z+s*v],a=g+PI/2
  const caja=(c,s,y,w,h,l,m='solid')=>b.box(m,c,...P(s,y),w,h,l,a)
  caja([0xe9e9e4,0x2f5d8c,0xc65b34,0xd9b340,0x9aa2a5][k%5],-1.4,2.35,8,2.7,2.45);caja(0x35393c,-1.4,.85,8,.28,2.1)
  caja([0xf0f0ec,0xb8342c,0x2c4f78][k%3],4,1.6,2.1,2.1,2.35);caja(0x25323b,4.72,2.05,.7,.8,2.2)
  for(const s of [-4.2,-3.1,3.9])for(const d of [-1.05,1.05]){const q=[x+s*u-d*v,.5,z+s*v+d*u];b.rod('solid',0x1f2123,[q[0]+v*.15,.5,q[2]-u*.15],[q[0]-v*.15,.5,q[2]+u*.15],.5,.5,7)}
  yield
 }
}
// La placa, la pintura y los carros comparten una cota mundial fija.
const cotaParqueadero=altura=>altura(-9338,2485)
function* estacionados(b,T,mats,altura,o,id,n){
 const [X,Z]=esquina(id),autos=[],cargas=[],c=cos(giro),s=sin(giro)
 let techo
 let k=0
 for(const [x,z,t,l] of o.q??[]){
  const px=x/10+X,pz=z/10+Z,arriba=t===3
  if(arriba)techo??=cotaParqueadero(altura)+6.5
  const largo=t===2?15:5,ancho=t===2?4.2:2.55
  if(n===2||t!==3)for(const d of [-1,1]){
   const q=(a,e)=>{
    const u=px+a*c-e*s,v=pz+a*s+e*c
    return [u,arriba?techo+.02-altura(u,v):.13,v]
   },w=d*ancho/2
   if(d<0||n===2)b.face(arriba?'solid':'paint',[q(w-.05,-largo/2),q(w-.05,largo/2),q(w+.05,largo/2),q(w+.05,-largo/2)],0xd6d5cc)
  }
  if(!ocupa(x,z,t))continue
  const h=abs(x*7+z*13)
  if(t===2)cargas.push([px,pz,giro+l*PI,h])
  else{
   const q=cupoAire(px,pz)
   autos.push([px,pz,giro+l*PI,arriba?techo+.01-altura(px,pz):.11,q?.modelo??modelosAuto[h%modelosAuto.length],q?.color??coloresAuto[(h>>2)%coloresAuto.length],0,q])
  }
  if(++k%30===0)yield
 }
 if(autos.length)yield* instanciarAutos(b,T,mats,altura,autos,n,respaldo)
 yield* camiones(b,altura,cargas)
}
// Edificio de parqueaderos de dos niveles frente al muelle oriental.
function* parqueadero(b,T,n,altura){
 const r=parqueoAlto,h0=cotaParqueadero(altura),y=(h,x,z)=>h+h0-altura(x,z),t=triangulos(T,[r])
 for(const [h,c] of [[3.25,0xa7a59d],[6.5,0x8f9192]]){
  for(const f of t){
   const p=f.map(([x,z])=>[x,y(h,x,z),z]);if(superficie(f)>0)p.reverse()
   b.face('solid',p,c);b.face('solid',p.map(([x,q,z])=>[x,q-.38,z]).reverse(),0x77756f)
  }
  yield
 }
 for(let i=0;i<r.length;i+=2){
  const x=r[i],z=r[i+1],X=r[(i+2)%r.length],Z=r[(i+3)%r.length],l=hypot(X-x,Z-z),m=max(1,round(l/7.6));if(l<.3)continue
  for(let k=0;k<m;k++){
   const a=[x+(X-x)*k/m,z+(Z-z)*k/m],e=[x+(X-x)*(k+1)/m,z+(Z-z)*(k+1)/m]
   for(const h of [2.87,6.12])for(const q of [[a,e],[e,a]])b.face('solid',[[q[0][0],y(h,...q[0]),q[0][1]],[q[1][0],y(h,...q[1]),q[1][1]],[q[1][0],y(h+1.35,...q[1]),q[1][1]],[q[0][0],y(h+1.35,...q[0]),q[0][1]]],0xc9c8c0)
   if(n){const Y=y(3.2,...a);b.box('solid',0xb3b1a8,a[0],Y,a[1],.5,6.4,.5,giro)}
  }
  yield
 }
}
export function* dibujar(b,t,n,d,altura,T,mats){
 const id=t.id,o=celdas[id];if(!o)return
 materiales(T,mats)
 yield* pintar(b,o,id,n,altura)
 yield* cerramiento(b,o,id,n)
 yield* dibujarT1(b,o,id,n,altura,T,mats)
 yield* puentes(b,o,id,n,altura)
 yield* aviones(b,T,mats,altura,o,id,n)
 if(n)yield* estacionados(b,T,mats,altura,o,id,n)
 if(id==='-36_10')yield* parqueadero(b,T,n,altura)
 const s=naves.get(id)
 if(s?.size)for(const [ref,,,r] of d[1])if(sustituye(ref,id)&&!muelle.has(ref)){
  const A=abs(superficie(r));yield* nave(b,r,n,altura,T,false,A>5200?15.5:A>2200?12:A>900?8.4:6,chapas[ref%chapas.length])
 }
}
