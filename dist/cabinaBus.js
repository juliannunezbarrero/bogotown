// Cabina del bus intermunicipal vista desde el puesto del conductor. juego.js la pide la primera vez que se
// entra a esa cámara y la suelta al salir del bus: mientras se ve, el bus de afuera no se dibuja.
// Ejes del bus: x a la derecha, y desde el suelo, -z hacia el frente. La forma del parabrisas repite la de
// source/autos/intermunicipal.py. El cuerpo es el de la persona que lleva puesta el jugador, sin cabeza.
import {modeloPersona,escenaEditable} from './modelosPersonas.js'
import {mergeGeometries} from './BufferGeometryUtils.js'
const {sin,cos,PI,abs,min,max,sqrt,acos,atan2,floor}=Math
// Ojos (los mismos de meta.bus.ojo), cadera, piso del puesto y timón: centro, radio, grueso e inclinación.
export const OJO=[-.62,2.37,-4.62]
const CADERA=[-.62,1.62,-4.45],PISO=1.12,SALON=1.34
const TIMON={x:-.62,y:2.085,z:-4.90,r:.232,tubo:.0145,c:.80}
const tabla=q=>y=>{let i=1;while(i<q.length-1&&y>q[i][0])i++;const [a,b]=q[i-1],[c,d]=q[i],t=max(0,min(1,(y-a)/(c-a)));return b+(d-b)*t}
const ancho=tabla([[.34,1.235],[.6,1.262],[1.2,1.275],[1.9,1.272],[2.6,1.245],[3.15,1.205],[3.35,1.165]])
const trompa=tabla([[.8,5.98],[1.2,5.97],[1.5,5.92],[1.85,5.84],[2.2,5.74],[2.55,5.63],[2.9,5.50],[3.2,5.36],[3.4,5.20]])
// Cara de adentro del parabrisas en (x, y).
const vidrio=(x,y,d=.02)=>{const w=ancho(y)-d;return -(5+(trompa(y)-d-5)*(1-min(1,abs(x)/w)**3.6)**(1/3.6))}

function taller(T){
 const partes=[],m4=new T.Matrix4(),e=new T.Euler(),q=new T.Quaternion(),uno=new T.Vector3(1,1,1),lugar=new T.Vector3()
 function pon(g,c,x=0,y=0,z=0,rx=0,ry=0,rz=0){
  g.deleteAttribute('uv')
  if(!g.index)g.setIndex(Array.from({length:g.attributes.position.count},(_,i)=>i))
  g.applyMatrix4(m4.compose(lugar.set(x,y,z),q.setFromEuler(e.set(rx,ry,rz)),uno))
  const n=g.attributes.position.count,rgb=new T.Color(c),a=new Float32Array(n*3)
  for(let i=0;i<n;i++)rgb.toArray(a,i*3)
  g.setAttribute('color',new T.BufferAttribute(a,3));partes.push(g);return g
 }
 // Caja de cantos redondos: nada en la cabina termina en arista viva.
 function caja(c,x,y,z,w,h,d,r=.012,rx=0,ry=0,rz=0,n=max(w,h,d)>.12?5:2){
  const g=new T.BoxGeometry(w,h,d,n,n,n),{position:p,normal:o}=g.attributes,a=new T.Vector3(w/2,h/2,d/2).subScalar(min(r,w/2,h/2,d/2)),b=a.clone().negate(),v=new T.Vector3(),u=new T.Vector3()
  for(let i=0;i<p.count;i++){
   // Con cinco tramos, dos filas de cada lado van dentro del canto: la curva es curva y la cara, plana.
   v.fromBufferAttribute(p,i);if(n===5)for(const [q,L] of [['x',w],['y',h],['z',d]]){const j=Math.round((v[q]/L+.5)*5),k=min(r,w/2,h/2,d/2);v[q]=[0,k*.35,k,L-k,L-k*.35,L][j]-L/2}
   u.copy(v).clamp(b,a);v.sub(u);if(v.lengthSq()<1e-12)v.fromBufferAttribute(o,i);v.normalize()
   o.setXYZ(i,v.x,v.y,v.z);u.addScaledVector(v,r);p.setXYZ(i,u.x,u.y,u.z)
  }
  return pon(g,c,x,y,z,rx,ry,rz)
 }
 function tubo(c,puntos,r,lados=10,tramos=0,cerrado=false){
  const k=new T.CatmullRomCurve3(puntos.map(p=>new T.Vector3(...p)),cerrado,'centripetal')
  return pon(new T.TubeGeometry(k,tramos||max(2,(puntos.length-1)*6),r,lados,cerrado),c)
 }
 // Marco de esquinas redondas: cada una es una curva de R metros entre dos lados rectos.
 const hacia=(p,b,d)=>{const L=Math.hypot(...p.map((v,k)=>b[k]-v)),t=min(.45,d/L);return p.map((v,k)=>v+(b[k]-v)*t)}
 const marco=(c,q,r,R=.09)=>{
  const s=q.flatMap((p,i)=>{const a=hacia(p,q[(i+q.length-1)%q.length],R),b=hacia(p,q[(i+1)%q.length],R),m=hacia(p,q[(i+1)%q.length],1e9)
   return [...Array.from({length:7},(_,j)=>{const t=j/6;return p.map((v,k)=>(1-t)**2*a[k]+2*t*(1-t)*v+t*t*b[k])}),m]})
  // Anillo a anillo por esos puntos: TubeGeometry reparte por longitud y se come las curvas cortas.
  const n=s.length,a=new T.Vector3(),b=new T.Vector3(),k=new T.Vector3(1,0,0)
  return rejilla(c,n,8,(u,v)=>{const i=Math.round(u*n)%n,f=2*PI*v,p=s[i];a.fromArray(s[(i+1)%n]).sub(b.fromArray(s[(i+n-1)%n])).normalize().cross(k).normalize();return [p[0]+r*cos(f),p[1]+a.y*r*sin(f),p[2]+a.z*r*sin(f)]})
 }
 function rejilla(c,nu,nv,f){
  const g=new T.PlaneGeometry(1,1,nu,nv),p=g.attributes.position
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)p.setXYZ(j*(nu+1)+i,...f(i/nu,j/nv))
  g.computeVertexNormals();return pon(g,c)
 }
 const perilla=(c,x,y,z,r,h,rx=0,rz=0,n=20)=>pon(new T.LatheGeometry([[0,h/2],[r*.8,h/2],[r*.95,h*.36],[r,h*.1],[r,-h/2],[0,-h/2]].map(([a,b])=>new T.Vector2(a,b)),n),c,x,y,z,rx,0,rz)
 const terminar=material=>{const m=new T.Mesh(mergeGeometries(partes),material);for(const g of partes)g.dispose();partes.length=0;m.frustumCulled=false;return m}
 return {pon,caja,tubo,marco,rejilla,perilla,terminar}
}
// Bajo techo entra poco sol directo. Sin esto la cabina, que no tiene quién le haga sombra, sale quemada.
function bajoTecho(m,parte=.34){
 m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
  reflectedLight.directDiffuse*=${parte.toFixed(2)};reflectedLight.directSpecular*=${(parte*.8).toFixed(2)};`)}
 m.customProgramCacheKey=()=>'bajo-techo-'+parte
 return m
}

// --- Instrumentos: una sola lámina de 1024 × 768 --------------------------------------------------------------
const LAMINA=[1024,768],RELOJES=[[228,250,186,0,120,'km/h'],[640,250,186,0,30,'rpm ×100'],[880,146,84,0,1,'F'],[880,346,84,0,1,'C']]
const vuelta=f=>(225-270*f)*PI/180
function lamina(T){
 const c=document.createElement('canvas');[c.width,c.height]=LAMINA
 const g=c.getContext('2d'),txt=(t,x,y,f,color='#f1f3f2')=>{g.fillStyle=color;g.font=f;g.fillText(t,x,y)}
 g.textAlign='center';g.textBaseline='middle';g.fillStyle='#0d0f11';g.fillRect(0,0,1024,480)
 for(const [x,y,r,a,b,letra] of RELOJES){
  const chico=r<100,s=g.createRadialGradient(x,y,r*.2,x,y,r);s.addColorStop(0,'#1c2024');s.addColorStop(1,'#0a0c0e')
  g.beginPath();g.arc(x,y,r+8,0,2*PI);g.fillStyle='#8d9498';g.fill();g.beginPath();g.arc(x,y,r+2,0,2*PI);g.fillStyle='#24282b';g.fill();g.beginPath();g.arc(x,y,r,0,2*PI);g.fillStyle=s;g.fill()
  const pasos=chico?4:b===120?12:6,finos=chico?8:pasos*5
  for(let i=0;i<=finos;i++){
   const t=vuelta(i/finos),L=i%(finos/pasos)===0,m=r*(L?.80:.88);g.strokeStyle=(b===30&&i/finos>.8||letra==='F'&&i<2||letra==='C'&&i>6)?'#e0452e':'#eef1f0';g.lineWidth=L?(chico?4:6):2.5
   g.beginPath();g.moveTo(x+cos(t)*m,y-sin(t)*m);g.lineTo(x+cos(t)*r*.95,y-sin(t)*r*.95);g.stroke()
  }
  if(!chico)for(let i=0;i<=pasos;i++){const t=vuelta(i/pasos);if(b===120&&i%2)continue;txt(String(a+(b-a)*i/pasos),x+cos(t)*r*.62,y-sin(t)*r*.62,'600 '+(b===120?34:38)+'px Arial')}
  if(chico){const [p,q]=letra==='F'?['E','F']:['C','H'];txt(p,x-r*.52,y+r*.38,'600 26px Arial');txt(q,x+r*.52,y+r*.38,'600 26px Arial')
   g.fillStyle='#dfe4e3';if(letra==='F'){g.fillRect(x-9,y+r*.44,14,20);g.fillRect(x+7,y+r*.50,4,14)}else{g.fillRect(x-3,y+r*.36,6,20);g.beginPath();g.arc(x,y+r*.62,8,0,2*PI);g.fill()}}
  else{txt(letra,x,y+r*.52,'600 24px Arial','#c9d0d0');g.fillStyle='#10161a';g.fillRect(x-52,y+r*.66,104,30);txt(b===120?'482 917':'P  AIRE 8,2',x,y+r*.66+16,'22px Arial','#7fd6c8')}
 }
 // Testigos entre los dos relojes grandes.
 for(const [i,color] of ['#2f7d43','#57606a','#8a5a1d','#57606a','#7a2320'].entries()){g.fillStyle=color;g.beginPath();g.roundRect(415,70+i*74,38,30,6);g.fill()}
 g.strokeStyle='#9be3a8';g.lineWidth=5;g.beginPath();g.moveTo(446,85);g.lineTo(422,85);g.moveTo(432,76);g.lineTo(422,85);g.lineTo(432,94);g.stroke()
 // Consola del centro: radio y botonera.
 g.fillStyle='#1b1e21';g.fillRect(0,480,512,288);g.fillStyle='#050708';g.beginPath();g.roundRect(26,500,300,104,10);g.fill()
 txt('RADIO  98.4',176,534,'600 34px Arial','#63d2ff');txt('02:15     17 °C',176,578,'26px Arial','#9adfff')
 for(let i=0;i<4;i++){g.fillStyle='#32373b';g.beginPath();g.roundRect(30+i*76,618,64,30,7);g.fill();txt(String(i+1),62+i*76,634,'22px Arial')}
 for(const [x,y] of [[384,552],[462,552]]){g.beginPath();g.arc(x,y,32,0,2*PI);g.fillStyle='#0c0e10';g.fill();g.beginPath();g.arc(x,y,25,0,2*PI);g.fillStyle='#4a5055';g.fill();g.fillStyle='#f0f2f2';g.fillRect(x-2,y-24,4,14)}
 const iconos=['☼','!','≈','A/C','P','♪','◐','*']
 for(let i=0;i<8;i++){const x=32+(i%8)*59,y=668;g.fillStyle=i===1?'#a3221b':'#2b3034';g.beginPath();g.roundRect(x,y,50,72,8);g.fill();g.fillStyle='#0f1113';g.fillRect(x+6,y+36,38,2);txt(iconos[i],x+25,y+20,(iconos[i].length>1?'600 18':'26')+'px Arial');g.fillStyle=i%3===0?'#59d06d':'#4c5358';g.fillRect(x+17,y+52,16,7)}
 // Aviso de la puerta y rejilla.
 g.fillStyle='#f3f3ee';g.fillRect(512,480,256,144);txt('SALIDA DE',640,520,'700 34px Arial','#0d6b3a');txt('EMERGENCIA',640,562,'700 34px Arial','#0d6b3a');txt('Rompa el vidrio',640,602,'22px Arial','#33383a')
 g.fillStyle='#15181a';g.fillRect(768,480,256,144);for(let i=0;i<9;i++){g.fillStyle='#454b50';g.fillRect(776,488+i*15,240,7)}
 g.fillStyle='#24282b';g.fillRect(512,624,512,144)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t
}

// --- Cuerpo -----------------------------------------------------------------------------------------------------
const HUESOS=['Hips','Spine','Chest','Neck','Head','UpperArm_L','LowerArm_L','Hand_L','UpperArm_R','LowerArm_R','Hand_R','UpperLeg_L','LowerLeg_L','Foot_L','UpperLeg_R','LowerLeg_R','Foot_R']
const PADRE=[-1,0,1,2,3,2,5,6,2,8,9,0,11,12,0,14,15]
// Dónde pasa el aro por la mano, medido desde la muñeca: a lo largo de los dedos y hacia la palma. La malla de
// la mano es la misma en todas las prendas (source/personas).
const AGARRE=[.085,.0375],DEDO=.0092,CENTROS=[-.044,-.027,-.007,.014]
// Cierra las manos sobre el aro en la malla en reposo: los cuatro dedos se enrollan en él por detrás y el pulgar
// se recuesta por delante, hacia arriba. Las normales de lo que se movió se rehacen.
function cerrarManos(T,malla,huesos){
 const g=malla.geometry,p=g.attributes.position,nor=g.attributes.normal,{skinIndex:s,skinWeight:w}=g.attributes,ix=g.index.array,tocado=new Uint8Array(p.count),v=new T.Vector3(),radio=TIMON.tubo+DEDO,suave=(a,b,x)=>{const t=max(0,min(1,(x-a)/(b-a)));return t*t*(3-2*t)}
 for(const k of [1,-1]){
  const hueso=huesos[k>0?7:10],j=malla.skeleton.bones.indexOf(hueso),O=hueso.getWorldPosition(new T.Vector3()),D=hueso.position.clone().normalize(),N=new T.Vector3(D.y,-D.x,0).multiplyScalar(k),[L0,N0]=AGARRE
  const mano=[]
  for(let i=0;i<p.count;i++){
   let q=0;for(let c=0;c<4;c++)if(s.getComponent(i,c)===j)q+=w.getComponent(i,c)
   if(q>=.5){v.fromBufferAttribute(p,i).sub(O);mano.push([i,v.dot(D),v.dot(N),v.z])}
  }
  // Eje de cada dedo en reposo, n = a + b·(l − L0): meñique, anular, medio e índice. Cada uno viene distinto.
  const ejes=CENTROS.map((z0,f)=>{
   let m=0,x=0,y=0,xx=0,xy=0;for(const [,l,n,z] of mano)if(l>L0&&!(l<.095&&z>.029)&&abs(z-z0)<.0105&&(f<3||z<.026)){const u=l-L0;m++;x+=u;y+=n;xx+=u*u;xy+=u*n}
   const b=(m*xy-x*y)/(m*xx-x*x||1);return [(y-b*x)/(m||1),b]
  })
  const eje=z=>{let f=0;while(f<2&&z>CENTROS[f+1])f++;const t=max(0,min(1,(z-CENTROS[f])/(CENTROS[f+1]-CENTROS[f])));return [0,1].map(q=>ejes[f][q]+(ejes[f+1][q]-ejes[f][q])*t)}
  for(const [i,l0,n0,z0] of mano){
   let l=l0,n=n0,z=z0;const largo=max(0,min(1,(l-.048)/.044)),pulgar=l>.075?Number(z>.029&&l<.1):suave(.019,.031,z)
   if(pulgar&&largo){const t=pulgar*largo**1.15;l-=.032*t;n-=.007*t;z+=.022*t}
   else if(l>.055&&!pulgar){
    const [a,b]=eje(z),nudillo=a-(N0-radio)
    // El nudillo que sobresale hacia la palma baja con ella; el que está más atrás empalma en el primer tramo.
    if(l<=L0)n-=max(0,nudillo)*suave(.055,L0,l)
    else{const resto=min(0,nudillo)*(1-suave(0,.016,l-L0)),g=(l-L0)*sqrt(1+b*b)/radio,h=max(-DEDO*1.15,min(DEDO,(n-a-b*(l-L0))/sqrt(1+b*b)))+resto;l=L0+(radio-h)*sin(g);n=N0-(radio-h)*cos(g)}
   }else continue
   v.copy(O).addScaledVector(D,l).addScaledVector(N,n);p.setXYZ(i,v.x,v.y,O.z+z);tocado[i]=1
  }
 }
 // Los vértices repetidos por la costura de la textura comparten normal.
 const suma=new Map(),clave=i=>Math.round(p.getX(i)*2e4)+','+Math.round(p.getY(i)*2e4)+','+Math.round(p.getZ(i)*2e4),a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3()
 for(let t=0;t<ix.length;t+=3){
  const q=[ix[t],ix[t+1],ix[t+2]];if(!q.some(i=>tocado[i]))continue
  a.fromBufferAttribute(p,q[0]);b.fromBufferAttribute(p,q[1]).sub(a);c.fromBufferAttribute(p,q[2]).sub(a);b.cross(c)
  for(const i of q){const m=clave(i);if(!suma.has(m))suma.set(m,new T.Vector3());suma.get(m).add(b)}
 }
 for(let i=0;i<p.count;i++)if(tocado[i]){v.copy(suma.get(clave(i))??v.set(0,1,0)).normalize();nor.setXYZ(i,v.x,v.y,v.z)}
}
// Quita cabeza, cuello y capota con un corte redondo alrededor del cuello: los triángulos del borde se parten en
// la línea, sin dientes. Cada vértice nuevo mezcla los huesos de los dos que une.
function cortarCuello(T,malla,huesos){
 const g=malla.geometry,A=g.attributes,c=huesos[3].getWorldPosition(new T.Vector3()),lista=malla.skeleton.bones,cabeza=lista.indexOf(huesos[4]),v=new T.Vector3()
 c.y+=.085;c.z+=.01
 const n0=A.position.count,campo=new Float32Array(n0);for(let i=0;i<n0;i++){campo[i]=v.fromBufferAttribute(A.position,i).distanceTo(c)-.185;for(let k=0;k<4;k++)if(A.skinIndex.getComponent(i,k)===cabeza&&A.skinWeight.getComponent(i,k)>.5)campo[i]=min(campo[i],-.001)}
 const nuevos={position:[],normal:[],uv:[],skinIndex:[],skinWeight:[]},hechos=new Map(),r=[],ix=g.index.array;let total=n0
 const cruce=(i,j)=>{
  if(i>j)[i,j]=[j,i]
  const m=i*n0+j;if(hechos.has(m))return hechos.get(m)
  const t=campo[i]/(campo[i]-campo[j]);for(const k of ['position','normal','uv'])for(let q=0;q<A[k].itemSize;q++)nuevos[k].push(A[k].getComponent(i,q)*(1-t)+A[k].getComponent(j,q)*t)
  const pesos=new Map();for(const [o,f] of [[i,1-t],[j,t]])for(let q=0;q<4;q++){const h=A.skinIndex.getComponent(o,q);pesos.set(h,(pesos.get(h)??0)+f*A.skinWeight.getComponent(o,q))}
  const cuatro=[...pesos].sort((a,b)=>b[1]-a[1]).slice(0,4),s=cuatro.reduce((s,q)=>s+q[1],0)||1;while(cuatro.length<4)cuatro.push([0,0])
  nuevos.skinIndex.push(...cuatro.map(q=>q[0]));nuevos.skinWeight.push(...cuatro.map(q=>q[1]/s));hechos.set(m,total);return total++
 }
 for(let t=0;t<ix.length;t+=3){
  const q=[ix[t],ix[t+1],ix[t+2]],poli=[]
  for(let k=0;k<3;k++){const i=q[k],j=q[(k+1)%3];if(campo[i]>=0)poli.push(i);if(campo[i]>=0!==campo[j]>=0)poli.push(cruce(i,j))}
  for(let k=2;k<poli.length;k++)r.push(poli[0],poli[k-1],poli[k])
 }
 for(const [k,extra] of Object.entries(nuevos)){const o=A[k],t=o.itemSize,m=new (k==='skinIndex'?Uint16Array:Float32Array)(total*t);for(let i=0;i<n0;i++)for(let q=0;q<t;q++)m[i*t+q]=o.getComponent(i,q);m.set(extra,n0*t);g.setAttribute(k,new T.BufferAttribute(m,t))}
 for(const k of Object.keys(g.attributes))if(!(k in nuevos))g.deleteAttribute(k)
 g.setIndex(r)
}
// Pose al timón: la de «conduciendo» de figurasTM.js, aquí sobre los huesos de una sola persona.
export function cuerpo(T,modelo){
 const g=escenaEditable(modelo,true),V=()=>new T.Vector3(),Q=()=>new T.Quaternion()
 g.updateMatrixWorld(true)
 const huesos=HUESOS.map(n=>g.getObjectByName(n)),malla=g.getObjectByProperty('isSkinnedMesh',true)
 cerrarManos(T,malla,huesos);cortarCuello(T,malla,huesos)
 // El puesto está medido para hombre20. Un cuerpo más bajo (los de mujer, con el cuello 10 a 17 cm abajo) se lleva
 // a su talla y sube 5 cm la silla: si no, no alcanza el aro, lo atraviesa y los ojos quedan abajo.
 const cuelloY=huesos[3].getWorldPosition(new T.Vector3()).y,talla=cuelloY<1.39?1.45/cuelloY:1;g.scale.setScalar(talla)
 malla.material=bajoTecho(malla.material,.42);malla.frustumCulled=false;malla.receiveShadow=false
 const pos=huesos.map(b=>b.position.clone()),W=HUESOS.map(Q),P=HUESOS.map(V),q=HUESOS.map(Q),aux=Q(),e=new T.Euler(),mb=new T.Matrix4(),a=V(),b=V(),c=V(),d=V(),u=V(),n=V(),t=V(),lugar=V()
 const suela=pos[0].y+pos[11].y+pos[12].y+pos[13].y,X=new T.Vector3(1,0,0),Y=new T.Vector3(0,1,0)
 const mundo=i=>{const p=PADRE[i];if(p<0){W[0].copy(q[0]);P[0].copy(lugar)}else{W[i].copy(W[p]).multiply(q[i]);P[i].copy(pos[i]).applyQuaternion(W[p]).add(P[p])}}
 const girar=(i,x,y=0,z=0)=>q[i].multiply(aux.setFromEuler(e.set(x,y,z)))
 function pierna(k,x,y,z,giro){
  const i=k>0?11:14,A=pos[i+1].length(),B=pos[i+2].length()
  a.copy(pos[i]).applyQuaternion(W[0]).add(P[0]);b.set(x,y,z).sub(a)
  const L=min(b.length(),A+B-.0004);b.normalize();const alfa=acos(max(-1,min(1,(A*A+L*L-B*B)/(2*A*L))))
  u.set(sin(giro),0,cos(giro));u.addScaledVector(b,-u.dot(b)).normalize();c.copy(b).multiplyScalar(cos(alfa)).addScaledVector(u,sin(alfa));d.copy(b).multiplyScalar(L).addScaledVector(c,-A).normalize()
  W[i].setFromUnitVectors(t.copy(pos[i+1]).normalize(),c);W[i].premultiply(aux.setFromAxisAngle(c,-giro));P[i].copy(a)
  W[i+1].setFromUnitVectors(t.copy(pos[i+2]).normalize().applyQuaternion(W[i]),d).multiply(W[i]);P[i+1].copy(a).addScaledVector(c,A)
  W[i+2].setFromAxisAngle(Y,giro).multiply(aux.setFromAxisAngle(X,-.18));P[i+2].copy(P[i+1]).addScaledVector(d,B)
 }
 const D0=[1,-1].map(k=>new T.Vector3(.642788*k,-.766044,0)),N0=[1,-1].map(k=>new T.Vector3(.766044,.642788*k,0)),Z0=new T.Vector3(0,0,1),reposo=[0,1].map(i=>new T.Matrix4().makeBasis(D0[i],N0[i],Z0).transpose())
 function alcanzar(k,destino,polo,dedos,palma){
  const i=k>0?5:8,j=k>0?0:1,A=pos[i+1].length(),B=pos[i+2].length()
  mundo(i);a.copy(P[i]);b.copy(destino).sub(a)
  const L=max(abs(A-B)+.02,min(b.length(),A+B-.003));b.normalize();const alfa=acos(max(-1,min(1,(A*A+L*L-B*B)/(2*A*L))))
  u.copy(polo);u.addScaledVector(b,-u.dot(b)).normalize();c.copy(b).multiplyScalar(cos(alfa)).addScaledVector(u,sin(alfa));d.copy(b).multiplyScalar(L).addScaledVector(c,-A).normalize()
  const flex=acos(max(-1,min(1,c.dot(d))));u.copy(d).addScaledVector(c,-c.dot(d)).normalize();n.crossVectors(u,c)
  W[i].setFromRotationMatrix(mb.makeBasis(c,n,u).multiply(reposo[j]));P[i+1].copy(P[i]).addScaledVector(c,A);P[i+2].copy(P[i+1]).addScaledVector(d,B)
  W[i+1].copy(W[i]).multiply(q[i+1].setFromAxisAngle(N0[j],-flex))
  const f=dedos.clone().normalize(),p=palma.clone();p.addScaledVector(f,-p.dot(f)).normalize().multiplyScalar(-k)
  W[i+2].setFromRotationMatrix(mb.makeBasis(f,p,t.crossVectors(f,p)).multiply(reposo[j]))
  u.copy(N0[j]).applyQuaternion(W[i+1]);p.addScaledVector(d,-p.dot(d)).normalize()
  W[i+1].premultiply(aux.setFromAxisAngle(d,.62*atan2(t.crossVectors(u,p).dot(d),u.dot(p))))
 }
 // Origen en el piso, a plomo con la cadera y +z hacia el parabrisas; de ahí la media vuelta de la raíz.
 g.position.set(CADERA[0],PISO,CADERA[2]);g.rotation.y=PI
 const aro={y:(TIMON.y-PISO)/talla,z:(CADERA[2]-TIMON.z)/talla,r:TIMON.r/talla},eje=new T.Vector3(0,cos(TIMON.c),sin(TIMON.c)),R=V(),M=V(),F=V(),N1=V()
 let antes=9
 function posar(giro){
  if(abs(giro-antes)<.0015)return
  antes=giro;for(const x of q)x.identity()
  lugar.set(0,(CADERA[1]-PISO+(talla>1?.05:0))/talla,0)
  const largo=pos[6].length()+pos[7].length(),falta=aro.z-.03-(pos[5].z+pos[2].z)-.80*largo,inclina=max(-.03,min(.23,falta/(pos[2].y+pos[5].y)))
  girar(1,inclina*.6,.03*giro);girar(2,inclina*.5+.02,.04*giro)
  for(let i=0;i<5;i++)mundo(i)
  for(const k of [1,-1])pierna(k,k*(abs(pos[11].x)+.055),suela,k>0?.36:.42,k*.16)
  for(const k of [1,-1]){
   // Pasado cierto punto el aro resbala en la mano en vez de estirar el brazo.
   const s=max(-.42,min(.58,.22-k*giro)),f=k>0?s:PI-s
   R.set(cos(f)*aro.r,aro.y,aro.z).addScaledVector(eje,sin(f)*aro.r);M.set(-sin(f),0,0).addScaledVector(eje,cos(f)).multiplyScalar(k)
   mundo(k>0?5:8);const hombro=P[k>0?5:8]
   F.set(R.x*1.02,R.y+.05,R.z).sub(hombro);F.y-=.13;F.normalize();F.addScaledVector(M,-F.dot(M)).normalize()
   if(k>0)N1.crossVectors(F,M);else N1.crossVectors(M,F)
   R.addScaledVector(F,-AGARRE[0]).addScaledVector(N1,-AGARRE[1])
   alcanzar(k,R,t.set(k*.75,-1,-.25).clone(),F,N1)
  }
  for(const [i,h] of huesos.entries()){const p=PADRE[i];h.quaternion.copy(p<0?W[i]:aux.copy(W[p]).invert().multiply(W[i]));if(p<0)h.position.copy(P[0])}
 }
 return {g,malla,posar,cabeza:()=>P[4]}
}

// --- Cabina -----------------------------------------------------------------------------------------------------
const gris=0x55585d,oscuro=0x2b2e32,negro=0x15171a,claro=0xb9bbb8,tela=0x3f5278,vivo=0xc9ccd2,acero=0xa9adb0,amarillo=0xd9ae1e
export function armar(T,{env=null,tono=0xf0f0ec,puntos=true}={}){
 const raiz=new T.Group(),k=taller(T),w=ancho,mate=bajoTecho(new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,shininess:22,specular:0x15171a}))
 raiz.name='Cabina del intermunicipal'
 // Parabrisas: empaque abajo y arriba, cabecero, y paral delgado y redondo en cada esquina.
 const curva=(y,d=.02,e=.985,N=24)=>Array.from({length:N+1},(_,i)=>{const s=-1+2*i/N,x=Math.sign(s)*abs(s)**.7*e*(w(y)-d);return [x,y,vidrio(x,y,d)]})
 k.tubo(negro,curva(1.45),.028,10,60);k.tubo(negro,curva(3.07),.024,10,60)
 k.rejilla(claro,36,4,(u,v)=>{const y=3.07+v*.27,s=-1+2*u,x=s*.99*(w(y)-.03);return [x,y,vidrio(x,y,.03+v*.25)]})
 for(const s of [-1,1])k.rejilla(oscuro,14,12,(u,v)=>{const y=1.40+v*1.72,a=u*2*PI;return [s*(w(y)-.045)+cos(a)*.034,y,-5.03+sin(a)*.068]})
 // Costados: ventana grande del conductor, y su paño abajo. A la derecha, la puerta de vidrio.
 for(const s of [-1,1]){
  const x=y=>s*(w(y)-.03),z0=s<0?-4.95:-3.98,abajo=s<0?1.52:1.98
  k.marco(negro,s<0?[[x(1.52),1.52,-4.95],[x(3.05),3.05,-4.95],[x(3.05),3.05,-3.06],[x(1.98),1.98,-3.60],[x(1.52),1.52,-3.96]]:[[x(3.05),3.05,-3.94],[x(3.05),3.05,-3.06],[x(1.98),1.98,-3.60],[x(1.62),1.62,-3.94]],.02)
  k.rejilla(claro,6,4,(u,v)=>{const y=3.05+v*.33;return [x(y)-s*v*v*.10,y,-5.02+u*2.0]})
  if(s<0){
   k.tubo(acero,[[x(1.52),1.52,-4.30],[x(2.3),2.3,-4.30],[x(3.05),3.05,-4.30]],.011,8);k.tubo(acero,[[x(1.56)+.012,1.56,-4.93],[x(1.56)+.012,1.56,-4.0]],.007,6,2)
   k.rejilla(gris,8,6,(u,v)=>[x(1.4)+.02+.02*sin(PI*v),PISO+v*.40,-5.04+u*1.75]);k.caja(oscuro,x(1.4)+.07,1.50,-4.42,.10,.05,.62,.022);k.caja(claro,x(1.4)+.032,1.33,-4.42,.012,.05,.95,.005)
  }
 }
 k.rejilla(gris,8,4,(u,v)=>[-(w(1.7)-.02),1.40+v*.62,-3.62+u*.55])
 {// Puerta: dos hojas con vidrio de arriba abajo, barandas y tres escalones con filo amarillo.
  const X=y=>w(y)-.025
  for(const [a,b] of [[-4.95,-4.52],[-4.48,-4.05]]){k.marco(negro,[[X(.62),.62,a],[X(2.98),2.98,a],[X(2.98),2.98,b],[X(.62),.62,b]],.017);k.caja(oscuro,X(1.72),1.72,(a+b)/2,.03,.05,abs(b-a)-.02,.01);k.rejilla(oscuro,2,2,(u,v)=>[X(.8)+.004,.45+v*.32,a+(b-a)*u])}
  for(const z of [-4.92,-4.10])k.tubo(amarillo,[[1.02,1.02,z],[.98,1.10,z],[.98,1.95,z],[1.02,2.03,z]],.015,10)
  k.tubo(amarillo,[[.30,PISO,-4.98],[.30,1.95,-5.02],[.42,2.03,-5.03],[.95,2.03,-5.0]],.015,10,30)
  const pasos=[[.30,.60,.92],[.60,.90,.70],[.90,1.22,.48]]
  for(const [a,b,y] of pasos){k.caja(0x3a3d41,(a+b)/2,y-.03,-4.51,b-a+.02,.06,.92,.008);k.caja(amarillo,b-.012,y+.004,-4.51,.03,.010,.90,.004);k.rejilla(0x4a4d52,1,1,(u,v)=>[a,y+v*.24,-4.97+u*.92])}
  k.rejilla(0x4a4d52,2,2,(u,v)=>[.30+u*.92,.45+v*.9,-4.03]);k.rejilla(0x4a4d52,2,2,(u,v)=>[.30+u*.92,.45+v*.9,-4.99])
 }
 // Tablero corrido que sigue el parabrisas, con labio redondo.
 const zF=x=>-5.27+.09*(x/1.1)**2-.06*max(0,x),perfil=[[0,1.50],[.10,1.545],[.45,1.66],[.80,1.755],[.95,1.785],[1,1.775],[1.03,1.74],[1.02,1.62],[.97,1.45],[.86,1.28],[.70,1.16]]
 k.rejilla(oscuro,40,perfil.length-1,(u,v)=>{const x=(-1+2*u)*1.17,[t,y]=perfil[Math.round(v*(perfil.length-1))],a=vidrio(min(1.16,max(-1.16,x)),1.5,.04);return [x,y,a+(zF(x)-a)*t]})
 k.tubo(gris,Array.from({length:17},(_,i)=>{const x=-1.13+i*2.26/16;return [x,1.665,zF(x)+.012]}),.006,6,48)
 for(const x of [.42,.62,.82,1.02]){const z=zF(x)-.005;k.pon(new T.TorusGeometry(.040,.007,8,28),acero,x,1.700,z+.030,-.04);k.perilla(negro,x,1.700,z+.018,.037,.02,PI/2);for(let i=-2;i<3;i++)k.caja(gris,x,1.700+i*.013,z+.030,sqrt(max(0,.034**2-(i*.013)**2))*2,.003,.006,.001,0,0,0,1)}
 // Visera de los relojes: bóveda con labio, hundida hacia el parabrisas.
 const BX=-.62,BY=1.79,arco=(a,e,z)=>[BX+cos(a)*.385*e,BY+.40*e*sin(a)**.45,z]
 k.rejilla(oscuro,40,6,(u,v)=>arco(PI*u,1-.24*v*v,-5.215-.42*v));k.tubo(negro,Array.from({length:25},(_,i)=>arco(PI*i/24,1,-5.215)),.013,10,72)
 // Consola del centro, con la palanca de cambios y el freno de parqueo.
 k.caja(oscuro,.02,1.585,-5.245,.47,.33,.12,.03,-.30);k.caja(oscuro,-.13,1.24,-4.86,.22,.36,.62,.04);k.caja(gris,-.13,1.425,-4.86,.18,.02,.52,.008)
 for(let i=0;i<4;i++)k.pon(new T.TorusGeometry(.046-.009*i,.010,8,24),negro,-.13,1.445+i*.019,-4.96,PI/2)
 k.tubo(acero,[[-.13,1.50,-4.96],[-.135,1.62,-4.945],[-.14,1.735,-4.90]],.009,10);k.pon(new T.SphereGeometry(.031,24,16),negro,-.14,1.76,-4.892);k.perilla(vivo,-.14,1.787,-4.885,.019,.006,.24)
 k.tubo(negro,[[-.13,1.44,-4.70],[-.13,1.49,-4.69],[-.13,1.53,-4.72]],.012,8);k.caja(amarillo,-.13,1.545,-4.725,.05,.03,.05,.008)
 // Palancas de luces y limpiabrisas, y la funda de la columna.
 const N=[0,sin(TIMON.c),cos(TIMON.c)],bajoAro=d=>[TIMON.x,TIMON.y-N[1]*d,TIMON.z-N[2]*d]
 {const a=bajoAro(.07),b=bajoAro(.36);k.tubo(oscuro,[a,[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2],b],.048,18)
  for(const s of [-1,1]){const [x,y,z]=bajoAro(.10);k.tubo(negro,[[x+s*.03,y,z],[x+s*.12,y+.015,z-.005],[x+s*.215,y+.045,z-.015]],.0085,10,16);k.tubo(gris,[[x+s*.185,y+.034,z-.012],[x+s*.228,y+.050,z-.016]],.0125,12,3)}}
 // Panel izquierdo: suiches y perillas del aire de los frenos.
 k.caja(oscuro,-1.10,1.60,-4.98,.16,.10,.34,.03,0,0,-.25);for(let i=0;i<4;i++)k.caja(i?negro:0x9c241d,-1.085,1.662,-5.09+i*.06,.045,.016,.040,.005,0,0,-.25);k.perilla(amarillo,-1.085,1.685,-4.86,.024,.035,0,-.25)
 // Pedales.
 for(const [x,h,ww] of [[-.40,.17,.075],[-.55,.10,.10],[-.86,.10,.10]])k.caja(negro,x,PISO+.13,-4.93,ww,h,.022,.008,-.62)
 // Parasol enrollable, espejo de adentro y consola del techo.
 k.tubo(negro,Array.from({length:13},(_,i)=>{const x=-1.05+i*.95/12;return [x,2.905,vidrio(x,2.905,.075)]}),.009,8,30);k.tubo(acero,Array.from({length:13},(_,i)=>{const x=-1.05+i*.95/12;return [x,3.05,vidrio(x,3.05,.085)]}),.017,8,30)
 k.caja(oscuro,-.62,3.235,-4.90,.72,.09,.40,.035,.16);for(let i=0;i<5;i++)k.caja(i===2?0x9c241d:gris,-.86+i*.12,3.186,-4.86,.05,.014,.03,.004,.16)
 k.tubo(negro,[[.02,3.10,-5.22],[.02,3.0,-5.17],[.02,2.945,-5.13]],.009,8);k.caja(negro,.02,2.90,-5.12,.32,.115,.035,.02,.10,-.46)
 // Limpiabrisas: brazo y plumilla por fuera del vidrio.
 for(const [x,g] of [[-.98,1],[.10,1]]){const P=(X,y)=>[X,y,vidrio(X,y,-.035)],b=P(x+.52*g,1.86);k.tubo(negro,[P(x,1.44),P(x+.25*g,1.63),b],.009,8,20);k.tubo(negro,[P(x+.14*g,1.79),P(x+.42*g,1.845),P(x+.52*g,1.862),P(x+.82*g,1.905)],.007,6,24);k.perilla(oscuro,...P(x,1.44),.022,.03,PI/2)}
 // Piso, plataforma y mamparas detrás del conductor.
 k.rejilla(0x33363a,4,4,(u,v)=>[-1.24+u*1.54,PISO,-5.6+v*1.72]);k.rejilla(0x3f4246,3,8,(u,v)=>[-1.24+u*2.48,SALON,-3.88+v*10.4]);k.rejilla(0x4a4d52,2,1,(u,v)=>[-1.24+u*1.54,PISO+v*.22,-3.88])
 for(const s of [-1,1]){k.caja(gris,s*.745,1.66,-3.84,.93,.66,.035,.014);k.tubo(acero,[[s*.29,SALON,-3.84],[s*.29,2.35,-3.84],[s*.34,2.42,-3.84],[s*1.17,2.42,-3.84]],.016,10,30)}
 // Silla del conductor.
 const [ax,ay,az]=CADERA;k.caja(negro,ax,PISO+.10,az+.05,.30,.22,.30,.04);k.caja(tela,ax,ay-.145,az-.01,.50,.15,.50,.055,-.06);k.caja(tela,ax,ay+.265,az+.265,.50,.76,.14,.06,.13);k.caja(vivo,ax,ay+.72,az+.33,.29,.19,.10,.045,.13)
 // Techo y costados del salón, con la banda de ventanas abierta.
 k.rejilla(0xc9cac6,10,12,(u,v)=>{const s=-1+2*u,x=s*1.14;return [x,3.36-.30*abs(s)**5,-5.05+v*11.6]});k.rejilla(claro,2,2,(u,v)=>[-1.2+u*2.4,SALON+v*2,6.5])
 for(const s of [-1,1]){
  k.rejilla(gris,12,3,(u,v)=>[s*(w(1.7)-.03),SALON+v*.68,-3.3+u*9.8]);k.rejilla(claro,12,2,(u,v)=>[s*(w(3.1)-.03),3.08+v*.14,-3.0+u*9.5])
  k.tubo(negro,[[s*(w(2)-.025),2.02,-3.5],[s*(w(2)-.025),2.02,1.5],[s*(w(2)-.025),2.02,6.4]],.018,6,4);k.tubo(negro,[[s*(w(3)-.025),3.07,-3.1],[s*(w(3)-.025),3.07,1.5],[s*(w(3)-.025),3.07,6.4]],.018,6,4)
  for(const z of [-1.52,.04,1.6,3.16,4.72,6.3])k.tubo(negro,[[s*(w(2)-.025),2.02,z],[s*(w(2.6)-.025),2.6,z],[s*(w(3)-.025),3.07,z]],.018,6,6)
  k.caja(claro,s*.94,2.86,1.6,.40,.035,9.2,.012);k.tubo(acero,[[s*.74,2.90,-3.0],[s*.74,2.90,6.2]],.012,8,2);k.caja(0xf4f3ea,s*.30,3.345,1.4,.10,.012,8.6,.004)
 }
 // Espejos de afuera, en su brazo del segundo color.
 const espejos=taller(T)
 for(const s of [-1,1]){
  k.tubo(tono,[[s*1.02,3.20,-5.02],[s*1.22,3.17,-5.48],[s*1.33,3.06,-5.80],[s*1.37,2.88,-5.93]],.044,12,24);const g=s<0?.26:-.42
  k.caja(negro,s*1.37,2.55,-5.94,.25,.66,.10,.045,0,g);espejos.caja(0xdfe7ec,s*1.37+sin(g)*.052,2.62,-5.94+cos(g)*.052,.205,.40,.006,.002,0,g);espejos.caja(0xdfe7ec,s*1.37+sin(g)*.052,2.325,-5.94+cos(g)*.052,.205,.15,.006,.002,.06,g)
 }
 espejos.caja(0xdfe7ec,.02+sin(-.46)*.019,2.90,-5.12+cos(-.46)*.019,.285,.085,.004,.001,.10,-.46)
 raiz.add(k.terminar(mate));raiz.add(espejos.terminar(new T.MeshPhongMaterial({vertexColors:true,envMap:env,combine:T.MixOperation,reflectivity:env?.88:0,specular:0x222222})))
 // Asientos del salón: una malla repetida.
 {k.caja(tela,0,.42,0,.45,.13,.46,.05,0,0,0,2);k.caja(tela,0,.86,.235,.45,.80,.13,.05,.14,0,0,3);k.caja(vivo,0,1.19,.275,.34,.20,.125,.03,.14,0,0,2);k.caja(oscuro,-.235,.62,.03,.035,.04,.38,.012,0,0,0,2);k.caja(oscuro,0,.19,.03,.30,.36,.05,.01,0,0,0,1)
  const uno=k.terminar(mate),q=new T.InstancedMesh(uno.geometry,mate,44),m=new T.Matrix4();let i=0
  for(let f=0;f<11;f++)for(const x of [-.94,-.47,.47,.94])q.setMatrixAt(i++,m.makeTranslation(x,SALON,-3.05+f*.84));q.frustumCulled=false;raiz.add(q)}
 // Parasol translúcido y franja azulada del parabrisas.
 {const capa=(nu,nv,f,c,a)=>{const g=new T.PlaneGeometry(1,1,nu,nv),p=g.attributes.position,col=new Float32Array(p.count*4),rgb=new T.Color(c);for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const o=j*(nu+1)+i;p.setXYZ(o,...f(i/nu,j/nv));rgb.toArray(col,o*4);col[o*4+3]=a(j/nv)}g.deleteAttribute('uv');g.setAttribute('color',new T.BufferAttribute(col,4));g.computeVertexNormals();return g}
  const v=new T.Mesh(mergeGeometries([capa(16,2,(u,v)=>{const x=-1.05+u*.95,y=2.905+v*.145;return [x,y,vidrio(x,y,.078)]},0x15181c,()=>.86),capa(36,4,(u,v)=>{const y=2.74+v*.32,x=(-1+2*u)*.985*(w(y)-.02);return [x,y,vidrio(x,y,.012)]},0x1c3444,v=>.42*v*v)]),new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide}))
  v.renderOrder=2;v.frustumCulled=false;raiz.add(v)}
 // Relojes y botonera.
 const agujas=[]
 if(puntos){
  const mapa=lamina(T),m=new T.MeshPhongMaterial({map:mapa,emissiveMap:mapa,emissive:0x8c8c8c,shininess:40,specular:0x2a2c2e}),placas=[]
  const placa=(px,py,pw,ph,ww,hh,x,y,z,rx,ry=0)=>{const g=new T.PlaneGeometry(ww,hh),u=g.attributes.uv;for(let i=0;i<4;i++)u.setXY(i,(px+u.getX(i)*pw)/LAMINA[0],1-(py+(1-u.getY(i))*ph)/LAMINA[1]);g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,0,'YXZ')).setPosition(x,y,z));placas.push(g)}
  // La de los relojes se recorta con la forma de la bóveda.
  {const g=new T.PlaneGeometry(1,1,40,1),q=g.attributes.position,u=g.attributes.uv,[W,H,X,Y,Z,cae]=TAPA
   for(let i=0;i<q.count;i++){const a=PI*(1-u.getX(i)),[x,y]=arco(a,.972,0),v=(BY-.02+(y-BY+.02)*u.getY(i)-Y)/cos(cae);q.setXYZ(i,x,Y+v*cos(cae),Z+v*sin(cae));u.setXY(i,.5+(x-X)/W,1-max(4,min(476,(.5-v/H)*480))/LAMINA[1])}
   g.computeVertexNormals();placas.push(g)}
  placa(0,480,512,288,.40,.225,.02,1.60,-5.178,-.30);placa(512,480,256,144,.20,.1125,-(w(2.9)-.06),2.96,-3.72,0,PI/2);placa(768,480,256,144,.26,.12,.62,1.545,zF(.62)-.014,.16)
  const p=new T.Mesh(mergeGeometries(placas),m);p.frustumCulled=false;raiz.add(p)
  const roja=new T.MeshBasicMaterial({color:0xff6a2a}),tapa=new T.MeshPhongMaterial({color:0x1a1c1e})
  const cara=new T.Group();cara.position.set(TAPA[2],TAPA[3],TAPA[4]);cara.rotation.x=TAPA[5];raiz.add(cara)
  for(const [x,y,r] of RELOJES){
   const e=TAPA[0]/1024,g=new T.CylinderGeometry(r*e*.012,r*e*.032,r*e*.98,8).translate(0,r*e*.33,0),a=new T.Mesh(g,roja),c=new T.Mesh(new T.CylinderGeometry(r*e*.12,r*e*.13,.006,24).rotateX(PI/2),tapa)
   a.position.set((x-512)*e,(240-y)*e,.006);c.position.copy(a.position);c.position.z=.008;a.frustumCulled=c.frustumCulled=false;cara.add(a,c);agujas.push(a)
  }
 }
 // Timón: aro delgado, tres radios que se hunden hacia el centro y tapa con la corneta.
 const timon=new T.Group(),v=taller(T)
 v.pon(new T.TorusGeometry(TIMON.r,TIMON.tubo,16,84),negro);v.pon(new T.TorusGeometry(TIMON.r,TIMON.tubo*1.06,12,14,.42),oscuro,0,0,0,0,0,PI/2-.21)
 for(const f of [.10,PI-.10,-PI/2]){const p=(r,z)=>[cos(f)*r,sin(f)*r,z];for(const s of [-1,1]){const o=s*.016,d=[-sin(f)*o,cos(f)*o];v.tubo(oscuro,[p(.055,-.022),p(.13,-.018),p(TIMON.r-.004,0)].map(([x,y,z],i)=>[x+d[0]*(1.2-.35*i),y+d[1]*(1.2-.35*i),z]),.0085,10,16)}v.caja(oscuro,...p(.128,-.018),.13,.036,.010,.005,0,0,f)}
 v.pon(new T.LatheGeometry([[0,.006],[.040,.004],[.066,-.004],[.076,-.016],[.074,-.034],[0,-.036]].map(([a,b])=>new T.Vector2(a,b)),40),oscuro,0,0,0,PI/2);v.pon(new T.TorusGeometry(.030,.0022,8,36),acero,0,0,.0055)
 timon.add(v.terminar(mate));timon.position.set(TIMON.x,TIMON.y,TIMON.z);timon.rotation.order='XYZ'
 const base=new T.Group();base.add(timon);timon.position.set(0,0,0);base.position.set(TIMON.x,TIMON.y,TIMON.z);base.rotation.x=-TIMON.c;raiz.add(base)
 return {raiz,timon,agujas}
}
// Tapa de los relojes: ancho, alto, centro y caída hacia adelante.
const TAPA=[.66,.3094,-.62,1.985,-5.285,-.36]

// compilar(grupo): promesa de que sus programas de GPU están listos; hasta entonces no se muestra.
export function cabinaBus({T,scene,mats,persona,compilar=async()=>{}}){
 let viva=null,estado=null,velocidad=0,rpm=.2
 const vivoDe=q=>{const c=q.pintura.color;if(c.r<2)return c.getHex();const k=v=>((floor(v/2)-1)/31)**2;return new T.Color(k(c.r),k(c.g),k(c.b)).getHex()}
 function soltar(){
  if(!viva)return
  scene.remove(viva.raiz);viva.raiz.traverse(m=>{
   if(!m.isMesh)return
   m.geometry.dispose();if(!m.isSkinnedMesh)m.material.map?.dispose();m.material.dispose();m.dispose?.()
  });viva=null;estado=null
 }
 function crear(q){
  viva=armar(T,{env:mats.env,tono:vivoDe(q)});estado=q;scene.add(viva.raiz);viva.raiz.visible=false
  const propia=viva
  // Como los demás vehículos: sin esta marca la reconstrucción temporal dejaría estela.
  const marcar=g=>g.traverse(m=>{if(m.isMesh&&!m.material.transparent)mats.marcarActor?.(m.material)})
  marcar(propia.raiz);compilar(propia.raiz).catch(()=>{}).then(()=>{propia.lista=true})
  modeloPersona(persona()).then(async m=>{if(viva!==propia)return;const c=cuerpo(T,m);c.posar(0);marcar(c.g);await compilar(c.g).catch(()=>{});if(viva===propia){propia.cuerpo=c;propia.raiz.add(c.g)}}).catch(e=>console.warn('Manos de la cabina',e))
 }
 return {
  // q: el bus mientras se mira desde la cabina; null fuera de ella. montado: el jugador sigue en ese bus.
  actualizar(q,p,dt,montado){
   if(!montado||estado&&q&&q!==estado)soltar()
   if(!q){if(viva)viva.raiz.visible=false;return}
   if(!viva)crear(q)
   const {raiz,timon,agujas}=viva
   raiz.visible=!!viva.lista;raiz.position.copy(q.obj.position);raiz.quaternion.copy(q.obj.quaternion)
   const giro=1.35*max(-1,min(1,p.steer||0));timon.rotation.z=-giro;viva.cuerpo?.posar(-giro)
   const v=abs(p.v||0),cambio=[0,3,6,10,15,40].findIndex(t=>v<t),bajo=[0,3,6,10,15][cambio-1]??0,alto=[3,3,6,10,15,24][cambio]||3
   velocidad+=(v*3.6/120-velocidad)*(1-Math.exp(-dt*6));rpm+=((v<.3?.21:.36+.34*(v-bajo)/(alto-bajo))-rpm)*(1-Math.exp(-dt*5))
   for(const [i,f] of [velocidad,rpm,.72,.46].entries())if(agujas[i])agujas[i].rotation.z=vuelta(max(0,min(1,f)))-PI/2
  },
  soltar,get viva(){return viva}
 }
}
