// Semáforos de Bogotá (Manual de Señalización Vial 2024, cap. 4). Un solo
// modelo para los postes de OSM y los cruces que regula movilidad.js. La forma
// queda en el lote del sector o en dos InstancedMesh; las lentes, en un tercero
// que sigue la fase del cruce, de modo que ninguna contradice al tráfico.
import {centroSemaforo} from './semaforosDatos.js'
import {control63} from './glorieta63.js'
import {fase,verdePeatonal,planSemaforo} from './movilidad.js'
import {enZonaCali72,accesoCali72,faseCali72,peatonCali72,permiteGiroCali72} from './semaforoCali72.js'
const {abs,sin,cos,round,floor,atan2}=Math
const amarillo=0xe3af32,negro=0x1b1e1f

// Poste en (x,z), a 0,88 m del sardinel. n apunta al andén y las caras miran
// a lo largo de la vía, contra el tránsito que regulan. Las avenidas y las
// calzadas de semiancho r desde 4,4 m llevan ménsula; las demás, poste
// vertical de 3,8 m. b es el lote del sector o cualquier objeto con su
// rod, box y face. Cada cara se anota en caras como x,z,y,ángulo,tipo,ex,ez:
// tipo 0 y 1 son vehiculares de 30 y 20 cm, 2 peatonal; (ex,ez) es el eje
// de la vía regulada.
export function semaforo(b,x,z,nx,nz,via,pasos,nivel,caras){
 const {r,clase}=via
 // Si el andén derecho está ocupado, conservar el sentido de circulación
 // aunque el brazo salga desde el costado izquierdo.
 const giro=via.unico&&via.u*nz-via.v*nx<0?-1:1
 const u=nz*giro,v=-nx*giro,ang=atan2(v,u),N=nivel===2?6:4
 // Una sola línea para todas las cabezas de este poste. Proyectarla sobre
 // la calzada, aunque el poste se haya retirado para dejar libre el andén.
 const sentido=via.u*u+via.v*v<0?-1:1
 const U=via.u==null?u:via.u*sentido,V=via.v==null?v:via.v*sentido
 const retiro=via.x==null?r+.88:(z-via.z)*U-(x-via.x)*V
 const X=x+retiro*V,Z=z-retiro*U
 let antes=1.35
 for(const [a,c,pu,pv,w] of pasos){
  if(abs(pu*U+pv*V)<.85||abs((a-X)*V-(c-Z)*U)>w+.5)continue
  const d=(X-a)*U+(Z-c)*V
  if(d> -2&&d<6)antes=Math.max(antes,d+2.1)
 }
 const linea=via.linea??{x:X-antes*U,z:Z-antes*V,u:U,v:V,ancho:r,avenida:clase>=2||r>=4.4,origen:via.origen,...control63(via.origen)}
 const inicio=caras.length
 const asociar=()=>{
  const lineas=caras.lineas??=new Map()
  for(let i=inicio;i<caras.length;i+=7)lineas.set(i,linea)
 }
 const P=(s,y,o=0)=>[x+s*u+o*nx,y,z+s*v+o*nz]
 const tubo=(c,a,e,radio)=>b.rod('solid',c,a,e,radio,radio,N)
 const caja=(c,[X,y,Z],w,h,d,g=ang)=>b.box('solid',c,X,y,Z,w,h,d,g)
 const R=r<4.4&&!clase?0:r<5.6?4.5:r<6.6?5.5:6.5,alto=R?5.55:3.8
 tubo(amarillo,P(0,.1),P(0,alto),.057)
 // Cuatro franjas negras de 25 cm separadas 25 cm desde el andén, que
 // queda unos 20 cm sobre el terreno. Desde 88 m ya no se distinguen.
 if(nivel===2)for(let k=0;k<4;k++)tubo(negro,P(0,.2+k*.5),P(0,.45+k*.5),.061)
 // Tres módulos con visera. Las de 30 cm llevan placa de contraste del
 // doble del ancho. Placa y viseras son láminas de dos triángulos.
 const lamina=puntos=>b.face('solid',giro<0?puntos.reverse():puntos,negro)
 const especial=enZonaCali72(x,z)
 const cabeza=(o,y,L,izquierda=false)=>{
  const w=L+.1,h=3*L+.24,paso=L+.06
  caja(negro,P(0,y,o),.22,h,w)
  if(L>.25){
   const a=(h+w)/2
   lamina([P(.1,y-a,o-w),P(.1,y-a,o+w),P(.1,y+a,o+w),P(.1,y+a,o-w)])
  }
  if(nivel===2)for(let k=-1;k<=1;k++){
   const Y=y+k*paso+L*.5+.01,e=L*.5+.02
   lamina([P(-.11,Y,o-e),P(-.29,Y,o-e),P(-.29,Y,o+e),P(-.11,Y,o+e)])
  }
  if(izquierda&&nivel===2){
   // Pequeña flecha en la placa para distinguir el giro del paso de frente.
   const Y=y-h/2-.14,Q=(a,b)=>P(-.125,Y+a,o+b)
   caja(negro,P(0,Y,o),.22,.23,.4)
   const cara=p=>b.face('solid',giro<0?p.reverse():p,0xe8e7dc)
   cara([Q(-.035,-.01),Q(.035,-.01),Q(.035,.13),Q(-.035,.13)])
   cara([Q(0,-.16),Q(-.085,-.01),Q(.085,-.01)])
  }
  const [X,,Z]=P(-.124,0,o)
  caras.push(X,Z,y+paso,atan2(-u,-v),izquierda?6:L>.25?0:1,u,v)
 }
 if(R){
  // Brazo de 3" que sube 20 cm hasta la punta; altura libre de unos 5 m.
  const brazo=o=>alto+.42+.2*(-o-.42)/(R-.42)
  tubo(amarillo,P(0,alto),P(0,alto+.42,-.42),.051)
  tubo(amarillo,P(0,alto+.42,-.42),P(0,alto+.62,-R),.044)
  if(especial){
   if(permiteGiroCali72(accesoCali72(U,V)))cabeza(.3-R,brazo(.3-R)-.62,.3,true)
   cabeza(-1.5,brazo(-1.5)-.62,.3)
  }
  else for(let o=.3-R;o<-1.5;o+=3.2)cabeza(o,brazo(o)-.62,.3)
  if(nivel)cabeza(-.27,3.5,.2)
 }else cabeza(-.27,3.42,.2)
 if(!nivel){asociar();return}
 // Cara peatonal en el extremo de cada cebra contigua, con la "Peatona" y
 // el contador. Mira al andén opuesto; su borde inferior queda a 2,06 m.
 const vistas=[]
 for(const [a,c,pu,pv,w] of pasos)for(const k of [1,-1]){
  if((a-k*w*pv-x)**2+(c+k*w*pu-z)**2>4.5**2)continue
  const fx=k*pv,fz=-k*pu
  if(vistas.some(([gx,gz])=>gx*fx+gz*fz>.9))continue
  vistas.push([fx,fz])
  const X=x+fx*.18,Z=z+fz*.18
  caja(negro,[X,2.53,Z],.36,.94,.2,atan2(-fx,fz))
  if(nivel===2)for(const y of [3.01,2.66]){
   const Q=(t,s)=>[X+fx*t-fz*s,y,Z+fz*t+fx*s]
   b.face('solid',[Q(.1,-.16),Q(.24,-.16),Q(.24,.16),Q(.1,.16)],negro)
  }
  caras.push(X+fx*.105,Z+fz*.105,2.83,atan2(fx,fz),2,pu,pv)
 }
 asociar()
}

// Celdas del atlas: 0 lente encendida (crece con la distancia para leerse de
// lejos), 1 lente apagada, 2 y 3 la Peatona quieta y caminando, 4 vacía y
// 4+n el número n del contador.
function atlas(T){
 const c=document.createElement('canvas');c.width=512;c.height=256
 const g=c.getContext('2d')
 g.fillStyle='#fff';g.strokeStyle='#fff';g.lineCap='round';g.lineWidth=7
 const celda=(i,f)=>{g.save();g.translate(i%8*64,floor(i/8)*64);f();g.restore()}
 for(const i of [0,1])celda(i,()=>{g.beginPath();g.arc(32,32,30,0,7);g.fill()})
 for(const anda of [0,1])celda(2+anda,()=>{
  g.beginPath();g.arc(32,10,6.5,0,7);g.fill()
  g.beginPath();g.moveTo(27,18);g.lineTo(37,18);g.lineTo(43+4*anda,41);g.lineTo(21-4*anda,41);g.fill()
  g.beginPath()
  if(anda){g.moveTo(27,40);g.lineTo(19,58);g.moveTo(37,40);g.lineTo(44,58);g.moveTo(29,21);g.lineTo(20,34);g.moveTo(35,21);g.lineTo(44,31)}
  else{g.moveTo(28,40);g.lineTo(28,58);g.moveTo(36,40);g.lineTo(36,58);g.moveTo(28,21);g.lineTo(23,37);g.moveTo(36,21);g.lineTo(41,37)}
  g.stroke()
 })
 g.font='bold 40px monospace';g.textAlign='center';g.textBaseline='middle'
 for(let n=1;n<28;n++)celda(4+n,()=>g.fillText(String(n).padStart(2,'0'),32,34))
 const t=new T.CanvasTexture(c);t.anisotropy=4
 return t
}
const encendida=[0xff241b,0xffbf13,0x27ff86],apagada=[0x2a100e,0x2b200b,0x0b2116]

export function senales(T,scene,altura,m){
 const tubos=new T.InstancedMesh(new T.CylinderGeometry(1,1,1,8,1,true),new T.MeshLambertMaterial(),512)
 const cajas=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),1024)
 const plano=new T.PlaneGeometry(),celdas=new T.InstancedBufferAttribute(new Float32Array(3072),1)
 plano.setAttribute('celda',celdas)
 // Opaco con alphaTest: sin mezcla ni orden. La lente encendida se adelanta
 // 4 mm para no pelear con la vecina cuando crece.
 const material=new T.MeshBasicMaterial({map:atlas(T),alphaTest:.5,toneMapped:false,fog:false})
 material.onBeforeCompile=s=>{
  s.vertexShader='attribute float celda;\n'+s.vertexShader
   .replace('#include <uv_vertex>','#include <uv_vertex>\nvMapUv=(vMapUv+vec2(mod(celda,8.),3.-floor(celda/8.)))*vec2(.125,.25);')
   .replace('#include <project_vertex>','if(celda<.5){vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);transformed.xy*=max(1.,-c.z/60.);transformed.z+=.015;}\n#include <project_vertex>')
 }
 const luces=new T.InstancedMesh(plano,material,celdas.count)
 for(const o of [tubos,cajas,luces]){
  o.count=0;o.frustumCulled=false;o.name='Semáforos';scene.add(o)
 }
 const matriz=new T.Object3D(),color=new T.Color(),arriba=new T.Vector3(0,1,0),eje=new T.Vector3(),
  ancho=new T.Vector3(),alto=new T.Vector3()
 // Una sola transferencia por atributo, acotada a las instancias utilizadas.
 function subir(atributo,n){
  if(!atributo||!n)return
  atributo.clearUpdateRanges()
  atributo.addUpdateRange(0,n*atributo.itemSize)
  atributo.needsUpdate=true
 }
 function poner(o,c){
  matriz.updateMatrix();o.setMatrixAt(o.count,matriz.matrix);o.setColorAt(o.count++,color.setHex(c))
 }
 // El mismo modelo en instancias, con la interfaz del lote. Cada pieza se
 // asienta en su propio terreno, igual que los vértices de un sector.
 const dibujo={
  rod(_,c,a,b,r){
   const ya=a[1]+altura(a[0],a[2]),yb=b[1]+altura(b[0],b[2])
   eje.set(b[0]-a[0],yb-ya,b[2]-a[2])
   const l=eje.length()
   matriz.position.set((a[0]+b[0])*.5,(ya+yb)*.5,(a[2]+b[2])*.5)
   matriz.quaternion.setFromUnitVectors(arriba,eje.divideScalar(l))
   matriz.scale.set(r,l,r);poner(tubos,c)
  },
  box(_,c,x,y,z,w,h,d,a){
   matriz.position.set(x,y+altura(x,z),z);matriz.quaternion.setFromAxisAngle(arriba,-a)
   matriz.scale.set(w,h,d);poner(cajas,c)
  },
  // Lámina como caja de 1 cm con la base de sus dos lados.
  face(_,[A,B,C],c){
   ancho.set(B[0]-A[0],B[1]-A[1],B[2]-A[2]);alto.set(C[0]-B[0],C[1]-B[1],C[2]-B[2])
   eje.crossVectors(ancho,alto).setLength(.01)
   matriz.matrix.makeBasis(ancho,alto,eje).setPosition((A[0]+C[0])*.5,(A[1]+C[1])*.5+altura(A[0],A[2]),(A[2]+C[2])*.5)
   cajas.setMatrixAt(cajas.count,matriz.matrix);cajas.setColorAt(cajas.count++,color.setHex(c))
  }
 }
 // Las cabezas de un poste y las de un mismo cruce usan el mismo reloj.
 // Escoger el más próximo, sin depender del orden de carga de los sectores.
 const propios=[]
 function cercano(lista,x,z,margen){
  let mejor,dist=Infinity
  for(const e of lista){
   const d=(e.x-x)**2+(e.z-z)**2
   if(d<(e.radio+margen)**2&&d<dist){dist=d;mejor=e}
  }
  return mejor
 }
 function cruceDe(x,z,ex,ez,linea){
  if(linea?.cruce)return linea.cruce
  const e=cercano(m.cruces,x,z,12)??cercano(propios,x,z,34)
  if(e)return e
  const nuevo={x,z,u:ex,v:ez,radio:0,avenida:linea?.avenida}
  // Progresión de verdes en avenidas rectas de la cuadrícula. Una fila
  // a 8 m/s llega al siguiente cruce con el desplazamiento de su verde.
  const ciclo=planSemaforo(nuevo).ciclo
  const eje=abs(ex)>.98?x/ex:abs(ez)>.98?z/ez:null
  const inicio=nuevo.avenida&&eje!==null?-round(eje/8):abs(round(x*.37+z*.11))
  nuevo.desfase=(inicio%ciclo+ciclo)%ciclo
  propios.push(nuevo)
  return nuevo
 }
 // Disposición: cada cara ocupa tres instancias fijas. Se rehace sólo al
 // moverse 30 m, al cambiar los sectores, los cruces o los postes de la 15;
 // cada segundo se escriben únicamente colores y celdas.
 const fuentes=[],dinamicas=[],cruceCara=[],principalCara=[],tipoCara=[],accesoCara=[]
 const cruces=[]
 let postes=-1,ox=NaN,oz=NaN,segundo=-1
 function luz(i,x,y,z,a,L){
  matriz.position.set(x,y,z);matriz.quaternion.setFromAxisAngle(arriba,a);matriz.scale.set(L,L,L)
  matriz.updateMatrix();luces.setMatrixAt(i,matriz.matrix)
 }
 function disponer(p){
  ox=p.x;oz=p.z;cruces.length=0;cruces.push(...m.cruces)
  // Los cruces regulados sin postes de OSM reciben el mismo modelo en
  // instancias. Los de la 15 aprovechan los postes de tramos.js.
  const cerca=e=>abs(e.x-p.x)<200&&abs(e.z-p.z)<200
  // Cubrir únicamente los sentidos de entrada que faltan: un poste de
  // la calle no sustituye los semáforos de la carrera ni al sentido opuesto.
  const pendientes=m.cruces.filter(cerca)
  // Dos calzadas separadas pueden cruzar la misma avenida en nodos
  // distintos. Compartir reloj sólo si coinciden centro oficial y eje.
  const centros=new Map(),reloj=new Map()
  for(const e of pendientes)if(e.entradas&&!e.peatonal){
   const centro=centroSemaforo(e.x,e.z)
   if(!centro)continue
   const ref=centros.get(centro)
   if(!ref)centros.set(centro,e)
   else if(abs(ref.u*e.u+ref.v*e.v)>.97){
    reloj.set(ref,ref);reloj.set(e,ref)
   }
  }
  const cubiertos=new Map(),asignados=new Map()
  // Resolver una sola vez por poste. Las ménsulas de una esquina pueden
  // acercarse más a otro cruce que a su propio punto de parada.
  for(const s of fuentes)if(s.lineas)for(const linea of s.lineas.values()){
   if(abs(linea.x-p.x)<330&&abs(linea.z-p.z)<330)asignados.set(linea,null)
  }
  const orden=[...asignados.keys()].sort((a,b)=>Number(!!b.avenida)-Number(!!a.avenida)||b.ancho-a.ancho||a.x-b.x||a.z-b.z)
  for(const linea of orden){
   const {u,v,x,z}=linea
   let e=cruceDe(x,z,u,v,linea)
   // En un cruce ancho la línea de entrada puede quedar antes de ambas
   // calzadas. Comprobar el eje, sentido y centro antes de asociarla.
   if(reloj.size&&linea.origen&&!e.radio){
    for(const [centro,ref] of centros){
     if(!reloj.has(ref))continue
     const dx=centro[0]-x,dz=centro[1]-z,d=dx*u+dz*v
     if(d<=0||d>55||abs(dx*v-dz*u)>20)continue
     if(!ref.entradas.some(a=>abs(a.u*u+a.v*v)>.94))continue
     const propio=centroSemaforo(x,z)
     if(propio&&propio!==centro)continue
     e=ref;break
    }
   }
   asignados.set(linea,e)
   if(!e.radio||linea.origen&&abs((e.x-x)*v-(e.z-z)*u)>linea.ancho+1)continue
   if(!cubiertos.has(e))cubiertos.set(e,[])
   cubiertos.get(e).push(linea)
  }
  // Un poste algo antes del cruce ya regula esa entrada: comparte su reloj
  // y evita repetir la ménsula en la misma calzada.
  const previo=(e,u,v)=>{
   for(const l of orden){
    const dx=e.x-l.x,dz=e.z-l.z,d=dx*u+dz*v
    if(l.u*u+l.v*v<.8||d<0||abs(dx*v-dz*u)>l.ancho+2)continue
    const otro=asignados.get(l)
    const mismo=reloj.has(e)&&reloj.get(e)===reloj.get(otro)
    if(d>(mismo?60:36)||otro!==e&&otro.radio&&!mismo)continue
    asignados.set(l,e)
    return true
   }
   return false
  }
  {
   postes=m.postes
   tubos.count=cajas.count=dinamicas.length=0
   dinamicas.lineas?.clear()
   for(const e of pendientes){
    if(e.peatonal){
     // La 93 está en z≈2 y la 93B en z≈-230.
     const sur=e.z>-100
     if(m.postes&(sur?1:2))for(const [x,z,k] of (sur?[[88.1,5.8,1],[101.6,-5.96,-1]]:[[88.55,-223.27,1],[102,-234.67,-1]])){
      const a=k>0?0:Math.PI
      for(const [s,y] of [[0,3.19],[6*k,6.15]])dinamicas.push(x+s+sin(a)*.153,z+k*.13+cos(a)*.153,y+.36,a,0,0,1)
      dinamicas.push(x+k*.285,z-k*.2,2.83,k*Math.PI/2,2,0,1)
     }
     const a=sur?Math.PI/2:-Math.PI/2
     semaforo(dibujo,e.x+(sur?8:-8),e.z+(sur?-5.5:5.5),cos(a),-sin(a),{r:3,clase:0},[],2,dinamicas)
    }else{
     const entradas=e.entradas??[{u:e.u,v:e.v},{u:-e.u,v:-e.v},{u:e.v,v:-e.u},{u:-e.v,v:e.u}]
     for(const {u,v,ancho=e.radio-.9} of entradas){
      if(cubiertos.get(e)?.some(a=>a.u*u+a.v*v>.8)||previo(e,u,v))continue
      if(cajas.count>cajas.instanceMatrix.count-15||tubos.count>tubos.instanceMatrix.count-7)break
      const x=e.x-e.radio*u,z=e.z-e.radio*v
      const linea={x:x-u,z:z-v,u,v,ancho,cruce:e}
      semaforo(dibujo,x-v*(ancho+.88),z+u*(ancho+.88),-v,u,{r:ancho,clase:2,linea},[],2,dinamicas)
     }
    }
   }
   for(const o of [tubos,cajas]){
    subir(o.instanceMatrix,o.count)
    subir(o.instanceColor,o.count)
    o.visible=o.count>0
   }
  }
  for(let i=propios.length;i--;)if(abs(propios[i].x-p.x)>700||abs(propios[i].z-p.z)>700)propios.splice(i,1)
  const accesos=m.accesos
  accesos.length=0
  for(const e of m.cruces)if(e.peatonal)accesos.push(e)
  const registrados=new Set()
  let n=0
  for(const s of [...fuentes,dinamicas])for(let i=0;i<s.length&&n<celdas.count/3;i+=7){
   const x=s[i],z=s[i+1],a=s[i+3],tipo=s[i+4],ex=s[i+5],ez=s[i+6]
   if(s!==dinamicas&&(abs(x-p.x)>300||abs(z-p.z)>300))continue
   const linea=s.lineas?.get(i)
   const nodo=asignados.get(linea)??cruceDe(x,z,ex,ez,linea)
   const e=reloj.get(nodo)??nodo,h=s[i+2]+altura(x,z)
   if(linea)asignados.set(linea,e)
   const peaton=tipo===2||tipo===5
   const principal=linea?.principal??abs(e.u*(peaton?ex:linea?.u??ex)+e.v*(peaton?ez:linea?.v??ez))>.71
   cruceCara[n]=e;principalCara[n]=principal;tipoCara[n]=tipo
   accesoCara[n]=enZonaCali72(x,z)?accesoCali72(linea?.u??ex,linea?.v??ez):-1
   if(!peaton){
    if(linea&&!e.peatonal&&!registrados.has(linea)){
     registrados.add(linea)
     accesos.push({...linea,cruce:e,principal})
    }
    const virrey=tipo===3||tipo===4,escala=tipo===4?.77:1
    const L=virrey?.216*escala:tipo===6?.3:tipo?.2:.3,paso=virrey?.28*escala:L+.06
    for(let k=0;k<3;k++)luz(3*n+k,x,h-k*paso,z,a,L*.9)
   }else if(tipo===5){
    luz(3*n,x,h,z,a,.324);luz(3*n+1,x,h-.415,z,a,.324);luz(3*n+2,x,h,z,a,0)
   }else{
    luz(3*n,x,h,z,a,.27);luz(3*n+1,x,h-.35,z,a,.27);luz(3*n+2,x,h-.66,z,a,.2)
   }
   n++
  }
  cruceCara.length=principalCara.length=tipoCara.length=accesoCara.length=n
  luces.count=3*n;luces.visible=n>0
  subir(luces.instanceMatrix,luces.count)
 }
 function pintar(i,c,celda){luces.setColorAt(i,color.setHex(c));celdas.array[i]=celda}
 // Un sector puede cambiar dentro del mismo segundo, incluso con el reloj
 // detenido. Evitar recorrer la escena en cada fotograma.
 let sucio=true
 const marcar=evento=>{if(evento.child.userData.semaforos?.length)sucio=true}
 scene.addEventListener('childadded',marcar)
 scene.addEventListener('childremoved',marcar)
 return p=>{
  let cambio=m.postes!==postes||m.cruces.length!==cruces.length||(p.x-ox)**2+(p.z-oz)**2>900
  for(let i=0;!cambio&&i<cruces.length;i++)cambio=m.cruces[i]!==cruces[i]
  if(!sucio&&!cambio&&segundo===floor(m.reloj))return
  sucio=false
  const t=segundo=floor(m.reloj)
  let k=0
  for(const g of scene.children){
   const s=g.userData.semaforos
   if(!g.visible||!s?.length)continue
   if(fuentes[k]!==s){fuentes[k]=s;cambio=true}
   k++
  }
  if(fuentes.length!==k){fuentes.length=k;cambio=true}
  if(cambio)disponer(p)
  for(let i=0;i<tipoCara.length;i++){
   const e=cruceCara[i],principal=principalCara[i]
   if(tipoCara[i]!==2&&tipoCara[i]!==5){
    const estado=accesoCara[i]>=0?faseCali72(t,accesoCara[i],tipoCara[i]===6):fase(t,e,principal)
    for(let k=0;k<3;k++)pintar(3*i+k,k===estado?encendida[k]:apagada[k],k===estado?0:1)
   }else{
    const n=accesoCara[i]>=0?peatonCali72(t):verdePeatonal(t,e,principal)
    pintar(3*i,n?apagada[0]:encendida[0],2)
    pintar(3*i+1,n?encendida[2]:apagada[2],3)
    pintar(3*i+2,encendida[2],4+n)
   }
  }
  subir(luces.instanceColor,luces.count)
  subir(celdas,luces.count)
 }
}
