import {plan} from './planificador.js'
import {nivelPasarela} from './perfilPasarela.js'
import {pisoHayuelos,pisoJulioMario,pisoParque,pisoPortal,pisoVeinteJulio} from './sedes.js'
import {accesoPasarela,cotaPasarela,datosPasarelas} from './pasarelasDatos.js'
import {pisoBavaria} from './cierreBavaria.js'
import {pisoCCI} from './cierreCCI.js'
import {estilosPuente,familiaPuente,texturaPiso,trazarPuente} from './puenteTM.js'

const {ceil,floor,hypot,min,max}=Math
const celda=32
const bordo=.065
const diferenciaAdmisible=.53
const lerp=(a,b,t)=>a+(b-a)*t
const clave=(x,z)=>floor(x/celda)+','+floor(z/celda)
const completo=[0,1]

export function pasarelas(T,scene,altura){
 const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.86,map:texturaPiso(T)})
 const estilos=estilosPuente(T)
 const colores={
  tablero:new T.Color(0xa49e90),bici:new T.Color(0x5e6063),
  canto:new T.Color(0x78746c),viga:new T.Color(0x465459),acero:new T.Color(0x53625f),
  pasamanos:new T.Color(0x817f73),concreto:new T.Color(0x918d82),junta:new T.Color(0x6b6962),
  tactil:new T.Color(0xaa8e51)
 }
 const rejilla=new Map()
 const estructuras=datosPasarelas.map(dato=>{
  const [nombre,aRas,referencias,piezas,patas]=dato
  const estructura={nombre,aRas,referencias,patas,familia:familiaPuente(dato),acceso:accesoPasarela(referencias),piezas:[],minX:Infinity,maxX:-Infinity,minZ:Infinity,maxZ:-Infinity}
  for(const [tipo,ancho,puntos,pilares] of piezas){
   const semiancho=ancho*.5
   const tramos=[]
   let recorrido=0
   for(let i=1;i<puntos.length;i++){
    const a=puntos[i-1],b=puntos[i],dx=b[0]-a[0],dz=b[1]-a[1],largo=hypot(dx,dz)
    if(largo<.002)continue
    const tramo={a,b,dx,dz,largo,recorrido,semiancho,estructura}
    tramos.push(tramo)
    recorrido+=largo
    estructura.minX=min(estructura.minX,a[0],b[0])
    estructura.maxX=max(estructura.maxX,a[0],b[0])
    estructura.minZ=min(estructura.minZ,a[1],b[1])
    estructura.maxZ=max(estructura.maxZ,a[1],b[1])
    for(let x=floor((min(a[0],b[0])-semiancho)/celda);x<=floor((max(a[0],b[0])+semiancho)/celda);x++){
     for(let z=floor((min(a[1],b[1])-semiancho)/celda);z<=floor((max(a[1],b[1])+semiancho)/celda);z++){
      const id=x+','+z
      if(!rejilla.has(id))rejilla.set(id,[])
      rejilla.get(id).push(tramo)
     }
    }
   }
   estructura.piezas.push({tipo,semiancho,pilares,puntos,tramos})
  }
  estructura.puntas=piezas.flatMap(([,,q])=>q.filter(p=>p[3]))
  // Los accesos de estación tienen ramales y vueltas en ángulo recto: la
  // baranda se abre donde pasa otro tramo y la esquina exterior se completa.
  estructura.ramales=estructura.puntas.length>0||referencias.some(r=>r.length>3)
  // Nodos donde se encuentran solo dos piezas: [punto, tramo que llega, tramo que sale].
  estructura.esquinas=[]
  if(estructura.ramales){
   const nodos=new Map()
   const anota=(p,t,llega)=>{const k=p[0]+','+p[1];if(!nodos.has(k))nodos.set(k,[]);nodos.get(k).push([p,t,llega])}
   for(const {tramos} of estructura.piezas){if(tramos.length){anota(tramos[0].a,tramos[0],false);anota(tramos.at(-1).b,tramos.at(-1),true)}}
   const gira=(t,igual)=>igual?t:{...t,dx:-t.dx,dz:-t.dz}
   for(const l of nodos.values())if(l.length===2&&l[0][1]!==l[1][1])estructura.esquinas.push([l[0][0],gira(l[0][1],l[0][2]),gira(l[1][1],!l[1][2])])
  }
  return estructura
 })
 const techo=e=>e.aRas?0:cotaPasarela(e.referencias,altura)
 const nivel=(p,alto,acceso)=>nivelPasarela(p,alto,acceso,altura)
 // Las caras se escriben en memoria reutilizable. Se conserva una copia
 // del tamaño exacto por malla y el índice regular de los cuadriláteros.
 let vertices=new Float32Array(0),cromas=new Float32Array(0),mapas=new Float32Array(0)
 function* generar(estructura,alto,detalle){
  let corte=12*320
  let fin=0
  const {familia}=estructura
  function cara(a,b,c,d,color,uv){
   if(fin===vertices.length){
    const n=max(12*256,fin*2)
    const v=new Float32Array(n),rgb=new Float32Array(n),m=new Float32Array(n/3*2)
    v.set(vertices);rgb.set(cromas);m.set(mapas);vertices=v;cromas=rgb;mapas=m
   }
   vertices[fin]=a[0];vertices[fin+1]=a[1];vertices[fin+2]=a[2]
   vertices[fin+3]=b[0];vertices[fin+4]=b[1];vertices[fin+5]=b[2]
   vertices[fin+6]=c[0];vertices[fin+7]=c[1];vertices[fin+8]=c[2]
   vertices[fin+9]=d[0];vertices[fin+10]=d[1];vertices[fin+11]=d[2]
   for(let k=fin;k<fin+12;k+=3){
    cromas[k]=color.r;cromas[k+1]=color.g;cromas[k+2]=color.b
   }
   // u=-64 (64 baldosas a la izquierda) avisa a pisos.js que ahí no va adoquín.
   if(familia)for(let k=0,m=fin/3*2;k<8;k++)mapas[m+k]=(uv?uv[k]:0)-(k&1?0:64)
   fin+=12
  }
  function barra(a,b,horizontal,vertical,color,tapas=true){
   const dx=b[0]-a[0],dz=b[2]-a[2],l=hypot(dx,dz)
   if(l<.001)return
   const x=dz/l*horizontal,z=-dx/l*horizontal
   const p=(v,lado,y)=>[v[0]+lado*x,v[1]+y*vertical,v[2]+lado*z]
   const A=p(a,1,1),B=p(a,-1,1),C=p(b,-1,1),D=p(b,1,1)
   const I=p(a,1,-1),J=p(a,-1,-1),K=p(b,-1,-1),L=p(b,1,-1)
   cara(A,B,C,D,color)
   cara(A,D,L,I,color)
   cara(B,J,K,C,color)
   cara(I,L,K,J,color)
   if(tapas){cara(A,I,J,B,color);cara(D,C,K,L,color)}
  }
  function columna(x,z,base,cima,h,f,color){
   if(cima<=base)return
   barra([x, (base+cima)*.5,z-f],[x,(base+cima)*.5,z+f],h,(cima-base)*.5,color)
  }
  const cota=p=>nivel(p,alto,estructura.acceso)+.008
  // Otros tramos que pisan el borde de este a su misma altura.
  function cruzados(t,ya,yb){
   const r=[],w=t.semiancho,x0=min(t.a[0],t.b[0])-w,x1=max(t.a[0],t.b[0])+w,z0=min(t.a[1],t.b[1])-w,z1=max(t.a[1],t.b[1])+w
   for(const q of estructura.piezas)for(const o of q.tramos){
    const v=o.semiancho
    if(o===t||min(o.a[0],o.b[0])-v>x1||max(o.a[0],o.b[0])+v<x0||min(o.a[1],o.b[1])-v>z1||max(o.a[1],o.b[1])+v<z0)continue
    const y=cota(o.a),Y=cota(o.b)
    if(max(y,Y)<min(ya,yb)-.5||min(y,Y)>max(ya,yb)+.5)continue
    r.push([o,y,Y])
   }
   return r
  }
  function abiertos(p,lado,largo,vecinos){
   if(!vecinos.length)return completo
   const n=max(1,ceil(largo/.22)),r=[]
   let desde=-1
   for(let i=0;i<=n;i++){
    const [x,y,z]=p(i/n,lado)
    const libre=!vecinos.some(([o,y0,y1])=>{
     const cx=x-o.a[0],cz=z-o.a[1],u=(cx*o.dx+cz*o.dz)/(o.largo*o.largo)
     return u>=-.02/o.largo&&u<=1+.02/o.largo&&Math.abs(cx*o.dz-cz*o.dx)/o.largo<o.semiancho-bordo-.05&&Math.abs(y0+(y1-y0)*u-y)<.45
    })
    if(libre&&desde<0)desde=i/n
    if(desde>=0&&(!libre||i===n)){
     const hasta=libre?1:(i-1)/n
     if(hasta>desde)r.push(desde,hasta)
     desde=-1
    }
   }
   return r
  }
  const enVano=(v,t)=>{for(let k=0;k<v.length;k+=2)if(t>=v[k]-.001&&t<=v[k+1]+.001)return true;return false}
  // Cuña exterior de una vuelta cerrada: losa, canto y baranda.
  function esquina(p,t,s,y){
   const n=[t.dz/t.largo,-t.dx/t.largo],m=[s.dz/s.largo,-s.dx/s.largo],producto=n[0]*m[0]+n[1]*m[1]
   if(producto<-.35||producto>.985)return
   const g=(t.dx*s.dz-t.dz*s.dx)>0?1:-1,ancho=min(t.semiancho,s.semiancho),w=ancho*g,k=1/(1+producto)
   const V=(q,h,r=1)=>[p[0]+q[0]*w*r,y+h,p[1]+q[1]*w*r],c=[(n[0]+m[0])*k,(n[1]+m[1])*k],o=[0,0]
   const losa=colores.tablero,e=estructura.aRas?.09:.36
   if(g>0){cara(V(o,0),V(m,0),V(c,0),V(n,0),losa);cara(V(o,-e),V(n,-e),V(c,-e),V(m,-e),colores.viga)}
   else{cara(V(o,0),V(n,0),V(c,0),V(m,0),losa);cara(V(o,-e),V(m,-e),V(c,-e),V(n,-e),colores.viga)}
   for(const [a,b] of [[n,c],[c,m]]){
    cara(V(a,0),V(a,-e),V(b,-e),V(b,0),colores.canto);cara(V(b,0),V(b,-e),V(a,-e),V(a,0),colores.canto)
    const r=1-bordo/ancho
    barra(V(a,1.05,r),V(b,1.05,r),.043,.035,colores.pasamanos,false)
    barra(V(a,.52,r),V(b,.52,r),.027,.025,colores.acero,false)
   }
   const [x,Y,z]=V(c,0,1-bordo/ancho)
   columna(x,z,Y,Y+1.04,.043,.043,colores.acero)
  }
  // Normal compartida en cada vuelta, para que los bordes empalmen.
  function ingletes(tramos){
   const juntas=new Map()
   for(const tramo of tramos){
    const n=[tramo.dz/tramo.largo,-tramo.dx/tramo.largo]
    for(const p of [tramo.a,tramo.b]){
     const anterior=juntas.get(p)
     if(!anterior){juntas.set(p,n);continue}
     const producto=1+anterior[0]*n[0]+anterior[1]*n[1]
     juntas.set(p,producto>.62?[(anterior[0]+n[0])/producto,(anterior[1]+n[1])/producto]:n)
    }
   }
   return juntas
  }
  if(familia)yield* trazarPuente(estructura,estilos[familia],{cara,cota,altura,detalle,cruzados,abiertos,enVano,ingletes,
   lamas:estilos.lamas,lleno:()=>fin>=corte&&(corte=fin+12*320,true)})
  else for(const {tipo,semiancho,pilares,puntos,tramos} of estructura.piezas){
   const losa=tipo==='cycleway'?colores.bici:colores.tablero
   const juntas=ingletes(tramos)
   const elevar=p=>nivel(p,alto,estructura.acceso)+.008
   for(const tramo of tramos){
    if(fin>=corte){corte=fin+12*320;yield}
    const {a,b,largo,recorrido}=tramo
    const ya=elevar(a),yb=elevar(b),na=juntas.get(a),nb=juntas.get(b)
    const p=(t,lado,desnivel=0,y=lerp(ya,yb,t))=>[
     lerp(a[0]+na[0]*lado,b[0]+nb[0]*lado,t),y+desnivel,
     lerp(a[1]+na[1]*lado,b[1]+nb[1]*lado,t)
    ]
    const escalones=tipo==='steps'?max(1,ceil(Math.abs(yb-ya)/.155)):1
    const relieve=tipo==='steps'&&escalones>1
    const espesor=estructura.aRas?.09:.36
    for(let j=0;j<escalones;j++){
     const ini=j/escalones,fin=(j+1)/escalones
     const superior=lerp(ya,yb,yb>=ya?fin:ini)
     const y0=relieve?superior:lerp(ya,yb,ini),y1=relieve?superior:lerp(ya,yb,fin)
     const A=p(ini,semiancho,0,y0),B=p(ini,-semiancho,0,y0),C=p(fin,-semiancho,0,y1),D=p(fin,semiancho,0,y1)
     const E=p(ini,semiancho,-espesor),F=p(ini,-semiancho,-espesor),G=p(fin,-semiancho,-espesor),H=p(fin,semiancho,-espesor)
     cara(A,B,C,D,losa)
     cara(A,D,H,E,colores.canto)
     cara(B,F,G,C,colores.canto)
     if(!estructura.aRas)cara(E,H,G,F,colores.viga)
     if(relieve){
      const borde=yb>=ya?ini:fin,yBase=lerp(ya,yb,borde)
      const I=p(borde,semiancho,0,yBase),J=p(borde,-semiancho,0,yBase)
      if(yb>=ya)cara(A,I,J,B,colores.junta)
      else cara(D,C,J,I,colores.junta)
      if(detalle){
       const m=min((fin-ini)*.38,.055/largo),q=yb>=ya?ini:fin-m
       cara(p(q,semiancho-.08,.004,superior),p(q,-semiancho+.08,.004,superior),
        p(q+m,-semiancho+.08,.004,superior),p(q+m,semiancho-.08,.004,superior),colores.tactil)
      }
     }

    }
    if(tramo===tramos[0])cara(p(0,semiancho),p(0,semiancho,-espesor),p(0,-semiancho,-espesor),p(0,-semiancho),colores.canto)
    if(tramo===tramos.at(-1))cara(p(1,semiancho),p(1,-semiancho),p(1,-semiancho,-espesor),p(1,semiancho,-espesor),colores.canto)
    if(!estructura.aRas)barra(p(0,0,-.36),p(1,0,-.36),semiancho*.48,.145,colores.viga,false)

    const vecinos=estructura.ramales?cruzados(tramo,ya,yb):null
    for(const lado of [-semiancho+bordo,semiancho-bordo]){
     const vanos=vecinos?abiertos(p,lado,largo,vecinos):completo
     for(let k=0;k<vanos.length;k+=2){
      barra(p(vanos[k],lado,1.05),p(vanos[k+1],lado,1.05),.043,.035,colores.pasamanos,false)
      barra(p(vanos[k],lado,.52),p(vanos[k+1],lado,.52),.027,.025,colores.acero,false)
     }
     if(detalle&&max(a[2],b[2])>.45){
      const primer=ceil((recorrido-.00001)/.39)*.39,ancho=.013/largo
      for(let s=primer;s<recorrido+largo-.001;s+=.39){
       const t=(s-recorrido)/largo,u=max(0,t-ancho),v=min(1,t+ancho)
       if(vecinos&&!enVano(vanos,t))continue
       const A=p(u,lado,.14),B=p(v,lado,.14),C=p(v,lado,1.03),D=p(u,lado,1.03)
       cara(A,B,C,D,colores.acero);cara(B,A,D,C,colores.acero)
      }
     }
     const primerPoste=ceil((recorrido-.00001)/2.35)*2.35
     for(let s=primerPoste;s<recorrido+largo-.001;s+=2.35){
      const t=(s-recorrido)/largo, [x,y,z]=p(t,lado)
      if(vecinos&&!enVano(vanos,t))continue
      columna(x,z,y,y+1.04,.043,.043,colores.acero)
      if(!estructura.aRas)columna(x,z,y,y+.06,.082,.082,colores.viga)
     }
    }
   }
   for(const i of pilares){
    const p=puntos[i],x=p[0],z=p[1],base=altura(x,z),cima=elevar(p)-.33
    columna(x,z,base-.06,base+.28,.57,.55,colores.concreto)
    columna(x,z,base+.23,cima,.34,.34,colores.concreto)
    columna(x,z,cima-.22,cima,.49,.47,colores.viga)
   }
  }
  if(!familia)for(const [p,t,s] of estructura.esquinas)esquina(p,t,s,cota(p))
  if(fin>12*320)yield
  const geometria=new T.BufferGeometry()
  const indices=fin/3>65535?new Uint32Array(fin/2):new Uint16Array(fin/2)
  for(let k=0,i=0;k<indices.length;k+=6,i+=4){
   indices[k]=i;indices[k+1]=i+1;indices[k+2]=i+2
   indices[k+3]=i;indices[k+4]=i+2;indices[k+5]=i+3
  }
  geometria.setAttribute('position',new T.BufferAttribute(vertices.slice(0,fin),3))
  geometria.setAttribute('color',new T.BufferAttribute(cromas.slice(0,fin),3))
  if(familia)geometria.setAttribute('uv',new T.BufferAttribute(mapas.slice(0,fin/3*2),2))
  geometria.setIndex(new T.BufferAttribute(indices,1))
  if(fin>12*1024)yield
  yield* completar(geometria,indices)
  const mesh=new T.Mesh(geometria,material)
  mesh.name='Pasarela · '+estructura.nombre
  mesh.receiveShadow=true;mesh.castShadow=true
  mesh.matrixAutoUpdate=false
  mesh.updateMatrix()
  return mesh
 }

 // Los puentes largos tienen miles de piezas de baranda. Recorrer sus
 // triángulos por tandas en el mismo orden de acumulación que Three.
 function* completar(g,idx){
  const a=g.attributes.position.array,n=new Float32Array(a.length)
  const caja=new T.Box3(),punto=new T.Vector3(),paso=6144
  for(let j=0;j<idx.length;j+=paso){
   const fin=min(j+paso,idx.length)
   for(let i=j;i<fin;i+=3){
    const p=idx[i]*3,q=idx[i+1]*3,r=idx[i+2]*3
    const x=a[r]-a[q],y=a[r+1]-a[q+1],z=a[r+2]-a[q+2]
    const u=a[p]-a[q],v=a[p+1]-a[q+1],w=a[p+2]-a[q+2]
    const X=y*w-z*v,Y=z*u-x*w,Z=x*v-y*u
    n[p]+=X;n[p+1]+=Y;n[p+2]+=Z
    n[q]+=X;n[q+1]+=Y;n[q+2]+=Z
    n[r]+=X;n[r+1]+=Y;n[r+2]+=Z
   }
   if(idx.length>=paso)yield
  }
  for(let j=0;j<a.length;j+=paso){
   const fin=min(j+paso,a.length)
   for(let i=j;i<fin;i+=3){
    caja.expandByPoint(punto.fromArray(a,i))
    punto.fromArray(n,i).normalize().toArray(n,i)
   }
   if(a.length>=paso)yield
  }
  g.setAttribute('normal',new T.BufferAttribute(n,3))
  const esfera=g.boundingSphere=new T.Sphere()
  caja.getCenter(esfera.center)
  let r2=0
  for(let j=0;j<a.length;j+=paso){
   const fin=min(j+paso,a.length)
   for(let i=j;i<fin;i+=3)r2=max(r2,punto.fromArray(a,i).distanceToSquared(esfera.center))
   if(j+paso<a.length)yield
  }
  esfera.radius=Math.sqrt(r2)
 }

 // Al cambiar de nivel de detalle, mantener la malla visible hasta
 // recibir la siguiente entera. Las consultas de piso usan los ejes.
 let previoX=Infinity,previoZ=Infinity,pendiente=null
 function actualizar(x,z){
  const salto=hypot(x-previoX,z-previoZ)
  if(salto>=12){
   previoX=x;previoZ=z
   pendiente=revisar(x,z)
  }
  if(!pendiente)return false
  // La primera llegada y el viaje por el mapa necesitan todo al entrar.
  const limite=salto>45?Infinity:performance.now()+1.2
  do{
   if(pendiente.next().done){pendiente=null;return false}
  }while(performance.now()<limite)
  return true
 }
 function* revisar(x,z){
  for(const e of estructuras){
   const cerca=hypot(max(0,e.minX-x,x-e.maxX),max(0,e.minZ-z,z-e.maxZ))
   if(cerca>360+plan.lejos){
    if(e.mesh){
     scene.remove(e.mesh)
     e.mesh.geometry.dispose()
     e.mesh=null
    }
   }else if(cerca<265+plan.lejos){
    const alto=techo(e)
    const detalle=cerca<(e.detalle?128:108)
    const muestra=e.piezas[0].puntos[0]
    const suelo=altura(muestra[0],muestra[1])
    // La punta que entra a una estación sigue al andén, que se asienta aparte.
    const boca=e.puntas.reduce((s,p)=>s+nivel(p,alto,e.acceso),0)
    if(!e.mesh||e.detalle!==detalle||Math.abs(e.alto-alto)>.1||Math.abs(e.suelo-suelo)>.1||Math.abs(e.boca-boca)>.03){
     const nueva=yield* generar(e,alto,detalle)
     if(e.mesh){
      scene.remove(e.mesh)
      e.mesh.geometry.dispose()
     }
     e.alto=alto
     e.suelo=suelo
     e.boca=boca
     e.detalle=detalle
     e.mesh=nueva
     scene.add(e.mesh)
     yield
    }
    e.mesh.visible=true
   }else if(e.mesh)e.mesh.visible=false
  }
 }
 function piso(x,z,anterior=0){
  if(pisoJulioMario&&x> -5160&&x< -4950&&z> -7435&&z< -7330){
   const local=pisoJulioMario(x,z,anterior)
   if(local)return local
  }
  if(pisoPortal&&x> -7800&&x< -7640&&z> -4850&&z< -4750)return pisoPortal(x,z,anterior,altura)
  // Plataforma de Jumbo, franja alta y losa de la calle 20 en Hayuelos.
  if(pisoHayuelos&&x> -7180&&x< -6985&&z>5305&&z<5515){
   const local=pisoHayuelos(x,z,anterior,altura)
   if(local)return local
  }
  // Gradas, terrazas y pasaje de la plazoleta del 20 de Julio, y gradas
  // largas con el andén alto de la Carrera 5A.
  if(pisoVeinteJulio&&x>1265&&x<1352&&z>12740&&z<12880){
   const local=pisoVeinteJulio(x,z,anterior,altura)
   if(local)return local
  }
  // Explanada y zócalo de la Plaza Ferial, frente a la Carrera 5A.
  if(pisoVeinteJulio&&x>1200&&x<1294&&z>13030&&z<13232){
   const local=pisoVeinteJulio(x,z,anterior,altura)
   if(local)return local
  }
  // Losa del Parque Central Bavaria sobre la Cra 13A, franja oriental y gradas.
  if(x>1265&&x<1325&&z>6745&&z<6835){
   const local=pisoBavaria(x,z,anterior,altura)
   if(local)return local
  }
  // Plaza sobre la cubierta del CCI y su escalera desde la Calle 28.
  if(x>1296&&x<1332&&z>6948&&z<7090){
   const local=pisoCCI(x,z,anterior,altura)
   if(local)return local
  }
  if(pisoParque&&x< -2400&&x> -3500&&z>3300&&z<4500){
   const local=pisoParque(x,z,anterior,altura)
   if(local)return local
  }
  const tramos=rejilla.get(clave(x,z))
  if(!tramos)return 0
  let mejor=Infinity,resultado=0
  const terreno=altura(x,z)
  for(const {a,b,dx,dz,largo,semiancho,estructura} of tramos){
   const cx=x-a[0],cz=z-a[1],t=(cx*dx+cz*dz)/(largo*largo)
   const fuera=max(0,-t,t-1)*largo
   const lateral=Math.abs(cx*dz-cz*dx)/largo
   if(lateral>semiancho-.07||fuera>.18||fuera&&hypot(fuera,lateral)>semiancho-.07)continue
   const alto=estructura.alto??techo(estructura)
   const desnivel=max(0,lerp(nivel(a,alto,estructura.acceso),nivel(b,alto,estructura.acceso),max(0,min(1,t)))-terreno)
   const diferencia=Math.abs(desnivel-anterior)
   if(diferencia>diferenciaAdmisible)continue
   const orden=lateral+fuera*4+diferencia*.12
   if(orden>=mejor)continue
   mejor=orden
   resultado=desnivel
  }
  return resultado
 }
 return {actualizar,material,piso,permite:(x,z,anterior=0)=>anterior<=diferenciaAdmisible||piso(x,z,anterior)>0}
}
