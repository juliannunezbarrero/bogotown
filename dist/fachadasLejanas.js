// Los edificios hechos desde fotos, vistos desde el aire más allá de las cuadras cargadas: una o dos cajas
// con la imagen de sus cuatro caras y su techo (source/edificios_foto/laminas_lejos.py). Reemplazan a las
// cajas lisas del perfil urbano y se relevan con la cuadra real igual que ellas (lejania.js).
import {fachadasIndice} from './fachadasIndice.js'
import {binario} from './relieve.js'
import {SEGUNDOS} from './lejania.js'
const BLOQUE=2048,CAMPOS=20,METROS=.85
export function material(T,{sombraGLSL,aireSimpleGLSL,uniformes}){
 return new T.ShaderMaterial({uniforms:{...uniformes,lamina:{value:null},tamano:{value:new T.Vector2()}},side:T.DoubleSide,
  vertexShader:sombraGLSL+`
   attribute vec4 sitio,ejes,ancho,alto,hoja;attribute vec3 techoHoja;attribute float cambio;
   uniform vec3 solAire,cieloAire,rumboSol;uniform float ahora;uniform vec2 tamano;
   varying vec2 uvV;varying vec3 luzV;varying float distancia,fundido;
   void main(){
    float t=clamp((ahora-abs(cambio))*${(1/SEGUNDOS).toFixed(3)},0.,1.);
    fundido=cambio>0.?t:1.-t;
    if(fundido<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
    vec3 k=position+.5;
    float x=mix(ancho.x,ancho.y,k.x),z=mix(ancho.z,ancho.w,k.z),y=mix(alto.x,alto.y,k.y);
    vec3 p=vec3(sitio.x+ejes.x*x+ejes.z*z,sitio.y+y-(k.y<.5?6.:0.),sitio.z+ejes.y*x+ejes.w*z);
    vec2 d=normalize(ejes.xy),f=normalize(ejes.zw);
    vec3 n=vec3(d.x*normal.x+f.x*normal.z,normal.y,d.y*normal.x+f.y*normal.z);
    distancia=length(p.xz-cameraPosition.xz);
    // Orden en la lámina: frente, derecha, fondo, izquierda. El techo va aparte.
    float W=hoja.z,D=hoja.w,H=alto.z;vec2 o;
    if(normal.y>.5)o=techoHoja.xy+vec2(x,z)/${METROS};
    else{
     float u=normal.z<-.5?x/${METROS}:normal.x>.5?W+z/${METROS}:normal.z>.5?W+D+x/${METROS}:2.*W+D+z/${METROS};
     o=hoja.xy+vec2(u,(H-y)/${METROS});
    }
    uvV=o/tamano;
    float sol=max(dot(n,rumboSol),0.);
    if(sol>0.)sol*=pasoSolar(p)*solCerros(p);
    float abierto=n.y>.5?1.:mix(.42,.78,k.y);
    luzV=(solAire*sol+cieloAire*abierto)*.3183;
    // La misma luz de sombra que las cajas del perfil (lejania.js).
    if(n.y<.5){
     vec3 gris=vec3(dot(cieloAire,vec3(.2126,.7152,.0722)));
     luzV=(solAire*sol+mix(cieloAire,gris,.55)*abierto*.92)*.3183+solAire*vec3(.060,.048,.034)*(1.-sol)*(1.-.4*k.y);
    }
    vec4 vista=viewMatrix*vec4(p,1.);
    vista.xyz*=1.-(cambio<0.?1.:0.)*min(.012,4./max(1.,-vista.z));
    gl_Position=projectionMatrix*vista;
   }`,
  fragmentShader:aireSimpleGLSL+`
   uniform sampler2D lamina;varying vec2 uvV;varying vec3 luzV;varying float distancia,fundido;
   void main(){
    if(fundido<1.&&fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>=fundido)discard;
    vec4 c=texture2D(lamina,uvV);
    if(c.a<.5)discard;
    gl_FragColor=vec4(aireSimple(c.rgb*luzV,distancia),1.);
   }`})
}
export function fachadasLejanas({T,scene,suelo,cubo,fabrica,registrar,olvidar}){
 const montados=new Map();let ocupado=false
 const distancia=([i,j],x,z)=>Math.hypot(Math.max(0,Math.abs(x-(i+.5)*BLOQUE)-BLOQUE/2),Math.max(0,Math.abs(z-(j+.5)*BLOQUE)-BLOQUE/2))
 async function montar(b){
  const [i,j,v,alto]=b
  ocupado=true;montados.set(b,null)
  try{
   const ruta=`edificios/lejos/${i}_${j}`
   const [crudo,r]=await Promise.all([binario('../'+ruta,v),fetch(ruta+'.webp?v='+v,{priority:'low'})])
   if(!r.ok)throw Error(ruta+' '+r.status)
   const mapa=await createImageBitmap(await r.blob(),{premultiplyAlpha:'none',colorSpaceConversion:'none'})
   if(!montados.has(b)){mapa.close();return}
   const d=new DataView(crudo),filas=[],ids=[]
   for(let k=0;k<d.byteLength;k+=CAMPOS*4){
    ids.push(d.getUint32(k,true));filas.push(Array.from({length:CAMPOS-1},(_,q)=>d.getFloat32(k+4+q*4,true)))
   }
   const n=ids.length,g=new T.InstancedBufferGeometry(),caja=new T.Box3(),A={sitio:4,ejes:4,ancho:4,alto:4,hoja:4,techoHoja:3}
   for(const k in A)A[k]=new Float32Array(n*A[k])
   const cambio=new Float32Array(n).fill(.001),p=new T.Vector3()
   filas.forEach(([ox,oz,dx,dz,fx,fz,x0,x1,y0,y1,z0,z1,u,w,W,D,H,ut,vt],k)=>{
    const base=suelo(ox+dx*(x0+x1)/2+fx*(z0+z1)/2,oz+dz*(x0+x1)/2+fz*(z0+z1)/2)+.16
    A.sitio.set([ox,base,oz,0],k*4);A.ejes.set([dx,dz,fx,fz],k*4);A.ancho.set([x0,x1,z0,z1],k*4)
    A.alto.set([y0,y1,H,0],k*4);A.hoja.set([u,w,W,D],k*4);A.techoHoja.set([ut,vt,0],k*3)
    for(const x of [x0,x1])for(const z of [z0,z1])for(const y of [-6,y1])caja.expandByPoint(p.set(ox+dx*x+fx*z,base+y,oz+dz*x+fz*z))
   })
   g.setIndex(cubo.index)
   for(const k of ['position','normal'])g.setAttribute(k,cubo.attributes[k])
   for(const k in A)g.setAttribute(k,new T.InstancedBufferAttribute(A[k],k==='techoHoja'?3:4))
   const E=new T.InstancedBufferAttribute(cambio,1).setUsage(T.DynamicDrawUsage);g.setAttribute('cambio',E)
   g.instanceCount=n;g.boundingBox=caja;g.boundingSphere=caja.getBoundingSphere(new T.Sphere())
   const t=new T.Texture(mapa);t.colorSpace=T.SRGBColorSpace;t.flipY=false;t.anisotropy=8
   t.onUpdate=()=>{mapa.close();t.onUpdate=null};t.needsUpdate=true
   const m=fabrica();m.uniforms.lamina.value=t;m.uniforms.tamano.value.set(2048,alto)
   const malla=new T.Mesh(g,m);malla.name='Fachadas lejanas';malla.renderOrder=8;malla.matrixAutoUpdate=false
   const l={n,ids,cambio,mallas:[malla],marcar(k,c=1){E.addUpdateRange(k,c);E.needsUpdate=true},soltar(){scene.remove(malla);g.dispose();m.dispose();t.dispose()}}
   montados.set(b,l);registrar(l);scene.add(malla)
  }catch(e){montados.delete(b);b.fallas=(b.fallas||0)+1;console.warn(e)}
  finally{ocupado=false}
 }
 return {montados,actualizar(x,z,vuela){
  for(const [b,l] of montados)if(!vuela||distancia(b,x,z)>4300){montados.delete(b);if(l){olvidar(l);l.soltar()}}
  if(!vuela||ocupado)return
  const b=fachadasIndice.filter(b=>!montados.has(b)&&!(b.fallas>2)&&distancia(b,x,z)<3700).sort((a,b)=>distancia(a,x,z)-distancia(b,x,z))[0]
  if(b)montar(b)
 }}
}
