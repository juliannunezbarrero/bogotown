import {enCauceVirrey} from './virrey.js'
import {brillo} from './brillo.js'

// Ráfagas en coordenadas del mapa. Una onda ancha arrastra los penachos y
// otra, más corta y oblicua, dobla las puntas. Sólo se deforma la vista.
// El mapa solar conserva la silueta en reposo entre sus actualizaciones.
const brisa=`
 uniform float tiempoViento;
 vec2 rafaga(vec3 p){
   float frente=dot(p.xz,vec2(.39,-.21))-.97*tiempoViento;
   float filo=dot(p,vec3(1.21,.81,-1.93))-2.73*tiempoViento;
   float onda=sin(frente);
   return vec2(.79,-.41)*(.26+.58*onda+.28*sin(filo))+
          vec2(.12,.25)*sin(.54*frente+.42*p.y-.37*tiempoViento);
 }
`
// El atlas también contiene rejas, tierra y semáforos. De las palmas
// sólo se mueve el extremo libre, manteniendo unidos los dos tramos.
const atlas=`
 float peso=0.;
 if(uv.x<.5||uv.y>.349){
   float punta=uv.y>.50?(uv.y-.5)*2.:uv.x<.5?uv.y*2.:(uv.y-.349)*6.7;
   peso=.038*smoothstep(.10,.82,punta);
 }else if(uv.y<.068){
   if(uv.x>.76)peso=.048*smoothstep(.763,.98,uv.x);
   else if(uv.y<.039){
     peso=.027*smoothstep(.006,.037,uv.y);
     vColor.rgb*=mix(vec3(1.),vec3(.51,.59,.47),cerca);
   }
 }
`
// Cada árbol tiene su verde. El campo cambia en unos 15 m, más que una copa,
// así que el tono es casi parejo dentro de un árbol y distinto en el vecino.
const variar=condicion=>brillo.activo?`${condicion}{
   float arbol=sin(lugar.x*.23+1.7*sin(lugar.z*.13))*sin(lugar.z*.21+1.3*sin(lugar.x*.11));
   vColor.rgb*=vec3(1.)+arbol*vec3(.30,.13,-.10);
 }
 `:''
const hojas=(peso,tono)=>`
 vec3 lugar=(modelMatrix*vec4(position,1.)).xyz;
 vec3 delta=lugar-cameraPosition;
 float d2=dot(delta,delta);
 ${tono}if(d2<4900.){
   float cerca=1.-smoothstep(625.,4900.,d2);
   ${peso}
   if(peso>0.){
     vec2 empuje=rafaga(lugar)*peso*cerca;
     float brote=sin(dot(lugar,vec3(.72,.49,.23)))*cerca;
     transformed.xz+=empuje;
     vColor.rgb*=vec3(1.)+brote*vec3(.23,.076,-.13)+empuje.x*vec3(1.8,.9,-.3);
   }
 }
`
const hierba=radio=>`
 vec3 base=instanceMatrix[3].xyz;
 vec3 delta=base-cameraPosition;
 float escala=1.-smoothstep(${radio*radio*.29},${radio*radio}.,dot(delta,delta));
 float flexion=max(position.y,0.);
 vec2 soplo=rafaga(base);
 // Deshacer el giro de la mata para conservar el rumbo del viento.
 mat2 giro=mat2(instanceMatrix[0].xz,instanceMatrix[2].xz);
 transformed.xz+=soplo*giro*(1.45*flexion*flexion);
 transformed*=escala;
`

// Una mata compartida por toda la ciudad. Las hojas altas llevan tres
// triángulos y se aclaran desde el nacimiento hasta el ápice.
function mata(T){
 const g=new T.BufferGeometry(),p=[],n=[],c=[],idx=[]
 for(let k=0;k<16;k++){
  const a=2.39996*k,u=Math.cos(a),v=Math.sin(a),t=k/16
  const h=.06+.103*t+.028*Math.sin(k*13.67),r=.14-.124*t
  const w=.0085+.0035*Math.cos(k*2),s=p.length/3
  const tono=k===3?0x9a8645:k%3?0x596c31:0x7d8436
  const color=new T.Color(tono)
  function punto(x,y,z,luz){
   p.push(x*u-z*v,y,x*v+z*u)
   n.push(u*.48,.877,v*.48)
   c.push(color.r*luz,color.g*luz,color.b*luz)
  }
  const raiz=k<7?r:.55*r
  punto(raiz,-.014,-w,.062)
  punto(raiz,-.014,w,.089)
  if(k<10){
   punto(raiz+.71*r,h,-.19*r,1.12)
   idx.push(s,s+1,s+2)
   continue
  }
  punto(.83*r,h*.63,-.67*w,.58)
  punto(.83*r,h*.63,.67*w,.74)
  punto(2.21*r,h,.18*r,1.21)
  idx.push(s,s+1,s+2,s+2,s+1,s+3,s+2,s+3,s+4)
 }
 g.setAttribute('position',new T.Float32BufferAttribute(p,3))
 g.setAttribute('normal',new T.Float32BufferAttribute(n,3))
 g.setAttribute('color',new T.Float32BufferAttribute(c,3))
 g.setIndex(idx)
 return g
}

export function vegetacion(T,scene,material,ligero){
 const reloj={value:0},radio=ligero?4:6,maximo=ligero?640:1664
 const lote=new T.InstancedMesh(mata(T),material,maximo)
 lote.instanceMatrix.setUsage(T.DynamicDrawUsage)
 lote.setColorAt(0,new T.Color())
 lote.instanceColor.setUsage(T.DynamicDrawUsage)
 lote.name='Briznas cercanas'
 lote.userData.anticiparMateriales=true
 lote.frustumCulled=false
 lote.boundingSphere=new T.Sphere(new T.Vector3(),radio+2)
 lote.receiveShadow=true
 lote.visible=false
 scene.add(lote)
 const terrenos=new Set(),centro=new T.Vector3(Infinity,Infinity,Infinity)
 const matriz=new T.Matrix4(),tinte=new T.Color()
 function registrar(mesh,grupo,indices,inicioRaices=Infinity){
  // El núcleo tiene jardineras independientes. Los sectores señalan sólo
  // los triángulos de antejardín o raíz ya comprobados contra los caminos.
  const nucleo=grupo===scene
  if(!nucleo&&!indices?.length)return
  const objeto=nucleo?mesh:grupo
  const g=mesh.geometry
  const p=g.attributes.position.array
  const Tipo=g.index.array.constructor
  const i=nucleo?g.index.array:new Tipo(indices)
  const datos={g,p,i,inicioRaices}
  objeto.addEventListener('added',()=>{terrenos.add(datos);centro.x=Infinity})
  objeto.addEventListener('removed',()=>{terrenos.delete(datos);centro.x=Infinity})
 }
 function instalar(s,key){
  s.uniforms.tiempoViento=reloj
  const mover=key==='briznas'?hierba(radio):
    hojas(key==='follaje'?atlas:'float peso=.046*uv.y;',variar(key==='follaje'?'if(uv.x<.5||uv.y>.349)':''))
  s.vertexShader=brisa+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+mover)
  if(key==='briznas')s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>',
    '#include <normal_fragment_begin>\nnormal*=faceDirection;')
 }
 let semilla
 function azar(){
  semilla=(Math.imul(semilla,1664525)+1013904223)>>>0
  return semilla/4294967296
 }
 function actualizar(posicion,segundos){
  reloj.value=segundos
  // El margen de 65 cm supera el salto de 60 cm. Las instancias que
  // entran y salen están ya a escala cero, sin fundidos por transparencia.
  if(centro.distanceToSquared(posicion)<.36)return
  centro.copy(posicion)
  lote.boundingSphere.center.copy(centro)
  const {x,y,z}=centro,r=radio+.65
  let total=0
  recorrer:for(const {g,p,i,inicioRaices} of terrenos){
   const caja=g.boundingBox
   if(caja&&(x<caja.min.x-r||x>caja.max.x+r||z<caja.min.z-r||z>caja.max.z+r))continue
   for(let j=0;j<i.length;j+=3){
    const a=3*i[j],b=3*i[j+1],d=3*i[j+2],X=p[a],Y=p[a+1],Z=p[a+2]
    if(X<x-r&&p[b]<x-r&&p[d]<x-r||X>x+r&&p[b]>x+r&&p[d]>x+r||
       Z<z-r&&p[b+2]<z-r&&p[d+2]<z-r||Z>z+r&&p[b+2]>z+r&&p[d+2]>z+r)continue
    const u=p[b]-X,v=p[b+2]-Z,w=p[d]-X,q=p[d+2]-Z
    const area=(v*w-u*q)*.5
    if(area<.013)continue
    semilla=Math.imul(Math.round(X*100),10619863)^Math.imul(Math.round(Z*100),25712977)^Math.imul(Math.round((u+q)*100),97892339)
    const raiz=j>=inicioRaices
    const n=Math.min(160,Math.floor(area*(ligero?8:11)*(raiz?2.68:1)+azar()))
    for(let k=0;k<n;k++){
     let f=(k+azar())/n,h=azar()
     if(f+h>1){f=1-f;h=1-h}
     const A=X+f*u+h*w,B=Y+f*(p[b+1]-Y)+h*(p[d+1]-Y),C=Z+f*v+h*q
     const ang=azar()*6.283185,altura=azar(),seco=azar()
     if((A-x)**2+(B-y)**2+(C-z)**2>r*r||enCauceVirrey(A,C,.27))continue
     const escala=(.65+.58*altura)*(.98+.19*Math.sin(2.04*A+3.47*C))
     const dx=Math.cos(ang)*escala,dz=Math.sin(ang)*escala
     matriz.set(dx,0,-dz,A,0,escala,0,B,dz,0,dx,C,0,0,0,1)
     lote.setMatrixAt(total,matriz)
     tinte.setRGB(.69+seco*.44,.82+altura*.18,1.08-seco*.47)
     if(raiz)tinte.multiplyScalar(.59+.41*(f+h))
     lote.setColorAt(total,tinte)
     if(++total===maximo)break recorrer
    }
   }
  }
  lote.count=total
  lote.visible=!!total
  if(total)for(const a of [lote.instanceMatrix,lote.instanceColor]){
   a.clearUpdateRanges();a.addUpdateRange(0,total*a.itemSize);a.needsUpdate=true
  }
 }
 return {instalar,registrar,actualizar}
}
