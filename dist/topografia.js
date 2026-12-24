// Los dos dibujos, cámara y reflejos, comparten una textura de cotas sin pérdida.
// La retícula se repite por instancias. Sólo cambiamos sus orígenes al girar.
const w=701,h=1056,lado=16,paso=48
const limites=[-400,-432]
// Lo plano llega hasta donde lo tapa la bruma (atmosfera.js). Más allá sólo se
// dibujan los cerros, con menos vértices interiores y sólo mirando desde abajo.
const detalle=5300,cerca=9700,lejos=24000,cotaCerro=12
function clasificar({min,max},vista){
 let dentro=true
 for(const {normal:{x,y,z},constant} of vista.planes){
  const u=x>0,v=y>0,t=z>0
  if(x*(u?max.x:min.x)+y*(v?max.y:min.y)+z*(t?max.z:min.z)+constant<0)return -1
  if(dentro&&x*(u?min.x:max.x)+y*(v?min.y:max.y)+z*(t?min.z:max.z)+constant<0)dentro=false
 }
 return dentro?1:0
}
// La esquina de un parche queda como máximo a 544 m de su centro.
// Empezar la transición antes garantiza que al cambiar de nivel cada
// vértice intermedio ya coincide con uno de la rejilla siguiente.
const vert=`
 uniform highp sampler2D cotas;
 attribute vec2 inicio;
 varying vec3 mundo;
 varying vec3 normalCerro;
 const ivec2 fin=ivec2(700,1055);
 float altura(ivec2 i){return texelFetch(cotas,clamp(i,ivec2(0),fin),0).r;}
 vec3 normalEn(ivec2 i,float a){
  // Misma diagonal y mismas caras incidentes que PlaneGeometry.
  float e=altura(i+ivec2(1,0))-a,w=altura(i-ivec2(1,0))-a;
  float s=altura(i+ivec2(0,1))-a,n=altura(i-ivec2(0,1))-a;
  float so=altura(i+ivec2(-1,1))-a,ne=altura(i+ivec2(1,-1))-a;
  bool E=i.x<fin.x,O=i.x>0,S=i.y<fin.y,N=i.y>0;
  vec3 v=vec3(0.);
  if(E&&S)v+=vec3(-e,48.,-s);
  if(O&&S)v+=vec3(so-s+w,96.,w-so-s);
  if(O&&N)v+=vec3(w,48.,n);
  if(E&&N)v+=vec3(n-ne-e,96.,ne-e+n);
  return normalize(v);
 }
 void main(){
  ivec2 original=ivec2(position.xy+inicio),i=min(original,fin);
  vec2 delta=vec2(i-ivec2(400,432))*48.-cameraPosition.xz;
  float d=length(delta),mezcla=0.;
  if(position.z>0.&&d>${detalle-1150}.){
   int paso=d>${cerca-1150}.?4:2;
   float limite=paso==4?${cerca}.:${detalle}.;
   mezcla=smoothstep(limite-1150.,limite-550.,d);
   ivec2 destino=min((original/paso)*paso,fin);
   if(mezcla>=1.)i=destino;
  }
  float a=altura(i);
  mundo=vec3(float(i.x-400)*48.,a,float(i.y-432)*48.);
  normalCerro=normalEn(i,a);
  if(mezcla>0.&&mezcla<1.){
   int paso=d>${cerca-1150}.?4:2;
   ivec2 j=min((original/paso)*paso,fin);
   if(any(notEqual(i,j))){
    float y=altura(j);
    mundo=mix(mundo,vec3(float(j.x-400)*48.,y,float(j.y-432)*48.),mezcla);
    normalCerro=mix(normalCerro,normalEn(j,y),mezcla);
   }
  }
  mundo.y-=.15+21.*(1.-smoothstep(145.,380.,d));
  vec3 sitio=mundo;
  #ifdef FUNDIDO
  // Hacia el ojo por el mismo rayo: cae en el mismo píxel, pero delante de la calle y no de las fachadas.
  sitio+=(cameraPosition-mundo)*.008;
  #endif
  gl_Position=projectionMatrix*modelViewMatrix*vec4(sitio,1.);
 }`
function rejilla(T,nx,nz,s,cantidad){
 const geo=new T.InstancedBufferGeometry()
 const vertices=new Uint16Array((nx+1)*(nz+1)*3),indices=new Uint16Array(nx*nz*6)
 let k=0
 for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
  const a=j*(nx+1)+i,b=a+nx+1
  vertices[a*3]=i*s;vertices[a*3+1]=j*s;vertices[a*3+2]=s<=4?1:0
  if(i===nx||j===nz)continue
  indices[k++]=a;indices[k++]=b;indices[k++]=a+1
  indices[k++]=b;indices[k++]=b+1;indices[k++]=a+1
 }
 // La esfera común sólo se usa al ordenar las pasadas. La selección
 // de los parches de la cámara usa sus cajas con las cotas reales.
 geo.boundingSphere=new T.Sphere(new T.Vector3(-2400,0,4600),32000)
 geo.setAttribute('position',new T.BufferAttribute(vertices,3))
 geo.setAttribute('inicio',new T.InstancedBufferAttribute(new Uint16Array(2*cantidad),2))
 geo.setIndex(new T.BufferAttribute(indices,1));geo.instanceCount=cantidad
 return geo
}
export function topografia(T,fondo,luz,frag,solEscena){
 if(fondo.length!==w*h)throw Error('Dimensiones del relieve')
 const alturas=new T.DataTexture(fondo,w,h,T.RedFormat,T.FloatType)
 alturas.needsUpdate=true
 const material=new T.ShaderMaterial({uniforms:{noche:luz,solEscena,cotas:{value:alturas}},side:T.DoubleSide,
    vertexShader:vert,fragmentShader:frag})
 const cajas=[]
 for(let z=0;z<h-1;z+=lado)for(let x=0;x<w-1;x+=lado){
  let menor=Infinity,mayor=-Infinity
  const rx=Math.min(x+lado,w-1),rz=Math.min(z+lado,h-1)
  for(let j=z;j<=rz;j++)for(let i=x;i<=rx;i++){
   const a=fondo[j*w+i]
   if(a<menor)menor=a
   if(a>mayor)mayor=a
  }
  const punto=(a,y,b)=>new T.Vector3((a+limites[0])*paso,y,(b+limites[1])*paso)
  cajas.push({x,z,caja:new T.Box3(punto(x,menor-22,z),punto(rx,mayor+1,rz))})
 }
 const grupos=[]
 for(let desde=0;desde<cajas.length;desde+=8){
  const hasta=Math.min(desde+8,cajas.length),caja=new T.Box3()
  for(let i=desde;i<hasta;i++)caja.union(cajas[i].caja)
  grupos.push({caja,desde,hasta})
 }
 const g=rejilla(T,lado,lado,1,cajas.length),b=g.attributes.inicio
 b.setUsage(T.DynamicDrawUsage)
 const malla=new T.Mesh(g,material),vista=new T.Frustum(),pv=new T.Matrix4(),anterior=new T.Matrix4()
 function sumarNivel(s,nombre){
  const geo=rejilla(T,lado/s,lado/s,s,cajas.length),b=geo.attributes.inicio
  b.setUsage(T.DynamicDrawUsage)
  const objeto=new T.Mesh(geo,material)
  objeto.name=nombre;objeto.frustumCulled=false;objeto.renderOrder=10;malla.add(objeto)
  return {b,objeto}
 }
 const c={b,objeto:malla},medio=sumarNivel(2,'Cerros intermedios'),l=sumarNivel(4,'Cerros lejanos'),niveles=[c,medio,l]
 let iniciada=false
 malla.name='Cerros de Bogotá · IDECA y SRTM'
 malla.frustumCulled=false;malla.renderOrder=10
 // La capa que funde la foto aérea con las cuadras (cerros.js). Comparte retícula y uniformes. El alfa
 // del lienzo no se toca: ahí se marca qué píxel es de gente o de un carro (render.js).
 function fundir(){
  const m=new T.ShaderMaterial({uniforms:material.uniforms,defines:{FUNDIDO:1},vertexShader:vert,fragmentShader:frag,side:T.DoubleSide,
   transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor})
  const capa=new T.Mesh(g,m)
  capa.name='Foto aérea sobre las cuadras';capa.frustumCulled=false;capa.renderOrder=11;capa.visible=false;malla.add(capa)
  return capa
 }
 malla.userData.enEspejo=s=>{
  // Por piezas: cada espejo mira un ángulo angosto y entero eran 41 mil triángulos en cada uno.
  s=Math.max(6,s)
  const copia=new T.Group(),lado=s*22
  for(let z=0;z<h-1;z+=lado)for(let x=0;x<w-1;x+=lado){
   const g=rejilla(T,Math.ceil(Math.min(lado,w-1-x)/s),Math.ceil(Math.min(lado,h-1-z)/s),s,1),caja=new T.Box3()
   g.attributes.inicio.array.set([x,z])
   for(const q of cajas)if(q.x<x+lado&&q.x+32>x&&q.z<z+lado&&q.z+32>z)caja.union(q.caja)
   g.boundingSphere=caja.getBoundingSphere(new T.Sphere())
   const m=new T.Mesh(g,material);m.renderOrder=10;copia.add(m)
  }
  return copia
 }
 function seleccionar(camera){
  camera.updateMatrixWorld()
  pv.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
  if(iniciada&&anterior.equals(pv))return
  iniciada=true;anterior.copy(pv)
  vista.setFromProjectionMatrix(pv)
  const px=camera.position.x,pz=camera.position.z
  const alcance=camera.position.y<240?lejos:cerca
  for(const q of niveles){q.n=0;q.primero=Infinity;q.fin=0}
  for(const {caja,desde,hasta} of grupos){
   const radio=caja.max.y<cotaCerro?cerca:alcance
   if(pz<caja.min.z-radio||pz>caja.max.z+radio||px<caja.min.x-radio||px>caja.max.x+radio)continue
   const estado=clasificar(caja,vista)
   if(estado<0)continue
   for(let i=desde;i<hasta;i++){
    const celda=cajas[i]
    const dx=px-celda.caja.min.x-384,dz=pz-celda.caja.min.z-384,d2=dx*dx+dz*dz
    if(d2>cerca**2&&(d2>alcance**2||celda.caja.max.y<cotaCerro))continue
    if(estado===0&&!vista.intersectsBox(celda.caja))continue
    const q=d2>cerca**2?l:d2>detalle**2?medio:c,a=q.b.array,p=q.n
    if(a[p]!==celda.x||a[p+1]!==celda.z){
     a[p]=celda.x;a[p+1]=celda.z
     q.primero=Math.min(q.primero,p);q.fin=p+2
    }
    q.n+=2
   }
  }
  for(const {b,primero,fin} of niveles)if(fin>primero){
   // Conservar los datos pendientes si todavía no hubo un dibujo.
   const rango=b.updateRanges[0]
   if(rango){
    const inicio=Math.min(primero,rango.start)
    rango.count=Math.max(fin,rango.start+rango.count)-inicio;rango.start=inicio
   }else b.addUpdateRange(primero,fin-primero)
   b.needsUpdate=true
  }
  for(const q of niveles){
   q.objeto.geometry.instanceCount=q.n/2
   if(q!==c)q.objeto.visible=q.n>0
  }
 }
 return {fundir,malla,seleccionar}
}
