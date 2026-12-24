// Ortoimagen 2025 (SDP, SIGLA S.A.S., IDECA, CC BY 4.0) sobre el suelo y los techos lejanos en vuelo.
// Un mapa de toda la ciudad a 10 m por píxel y una ventana de 4 x 4 teselas de 1280 m a 1,25 m por
// píxel que sigue al avión. La ventana es una sola textura: cada tesela tiene fija su capa.
import {ortoIndice,ortoGlobal} from './ortoIndice.js'
const LADO=1280,PX=1024,N=4
export const ortoGLSL=`
 uniform float ortoHay;uniform sampler2D ortoMapa;uniform vec4 ortoCaja;
 uniform highp sampler2DArray ortoCerca;uniform vec3 ortoCasilla[${N*N}];
 // rgb lineal y cobertura. El mapa general respalda a la tesela mientras llega.
 vec4 ortoEn(vec2 p){
  if(ortoHay<=0.)return vec4(0.);
  vec2 g=(p-ortoCaja.xy)/ortoCaja.zw;
  vec4 c=all(greaterThan(g,vec2(0.)))&&all(lessThan(g,vec2(1.)))?texture2D(ortoMapa,g):vec4(0.);
  vec2 t=p/${LADO}.,k=floor(t),m=mod(k,${N}.);
  int capa=int(m.x+.5)+${N}*int(m.y+.5);
  // Las derivadas del plano entero: dentro de la tesela saltan en el borde.
  vec2 dx=dFdx(t),dy=dFdy(t);
  vec3 q=vec3(0.);
  for(int i=0;i<${N*N};i++)if(i==capa)q=ortoCasilla[i];
  if(q.z>0.&&abs(q.x-k.x)+abs(q.y-k.y)<.5){
   vec2 f=clamp(fract(t),${(.5/PX).toFixed(6)},${(1-.5/PX).toFixed(6)});
   c=mix(c,vec4(textureGrad(ortoCerca,vec3(f,float(capa)),dx,dy).rgb,1.),q.z);
  }
  c.a*=ortoHay;
  return c;
 }
`
// Cuánto verde hay alrededor, con el mapa general ya borroso: distingue el bosque de un barrio en ladera.
export const verdorGLSL=`
 float ortoVerdor(vec2 p){
  vec2 g=(p-ortoCaja.xy)/ortoCaja.zw;
  vec3 c=texture2D(ortoMapa,g,2.5).rgb;
  return smoothstep(-.004,.016,c.g-max(c.r,c.b));
 }
`
export function ortoAerea(T,renderer,ligera){
 const casillas=Array.from({length:N*N},()=>new T.Vector3(1e6,1e6,0))
 const vacia=new T.DataArrayTexture(new Uint8Array(4),1,1,1);vacia.needsUpdate=true
 const uniformes={ortoHay:{value:0},ortoMapa:{value:null},ortoCaja:{value:new T.Vector4(...ortoGlobal.caja)},ortoCerca:{value:vacia},ortoCasilla:{value:casillas}}
 const hay=new Map(ortoIndice.map(([i,j,v])=>[i+'_'+j,v]))
 let estado=0,ventana=null,ocupado=false,fallas=0,cx,cz
 const imagen=async url=>{
  const r=await fetch(url,{priority:'low'});if(!r.ok)throw Error(url+' '+r.status)
  return createImageBitmap(await r.blob(),{premultiplyAlpha:'none',colorSpaceConversion:'none'})
 }
 async function iniciar(){
  estado=1
  try{
   const t=new T.Texture(await imagen('ciudad/orto/global.webp?v='+ortoGlobal.version))
   t.colorSpace=T.SRGBColorSpace;t.flipY=false;t.anisotropy=8;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true
   t.onUpdate=()=>{t.image?.close?.();t.onUpdate=null}
   t.needsUpdate=true;uniformes.ortoMapa.value=t;estado=2
  }catch(e){console.warn('Sin foto aérea',e);estado=fallas++<3?0:-1}
 }
 function abrirVentana(){
  ventana=new T.DataArrayTexture(null,PX,PX,N*N)
  ventana.colorSpace=T.SRGBColorSpace;ventana.format=T.RGBAFormat
  ventana.minFilter=T.LinearMipmapLinearFilter;ventana.magFilter=T.LinearFilter;ventana.generateMipmaps=true;ventana.anisotropy=8
  // Sin copia en la CPU: las teselas se suben directo a su capa.
  ventana.source.dataReady=false;ventana.needsUpdate=true
  uniformes.ortoCerca.value=ventana
 }
 async function traer(i,j){
  ocupado=true
  const capa=((i%N)+N)%N+N*(((j%N)+N)%N),q=casillas[capa]
  try{
   const mapa=await imagen(`ciudad/orto/${i}_${j}.webp?v=${hay.get(i+'_'+j)}`)
   if(estado<2||Math.abs((i+.5)*LADO-cx)>LADO*2||Math.abs((j+.5)*LADO-cz)>LADO*2){mapa.close();return}
   if(!ventana)abrirVentana()
   const t=new T.Texture(mapa);t.colorSpace=T.SRGBColorSpace;t.flipY=false
   q.set(1e6,1e6,0)
   renderer.copyTextureToTexture(t,ventana,null,new T.Vector3(0,0,capa))
   mapa.close();t.dispose();q.set(i,j,.001)
  }catch(e){if(fallas++<12)console.warn('Tesela aérea',i,j,e);else hay.delete(i+'_'+j)}
  finally{ocupado=false}
 }
 function soltar(){
  uniformes.ortoMapa.value?.dispose();uniformes.ortoMapa.value=null
  uniformes.ortoCerca.value=vacia;ventana?.dispose();ventana=null
  for(const q of casillas)q.set(1e6,1e6,0)
  estado=0;uniformes.ortoHay.value=0
 }
 let quieto=0
 return {uniformes,actualizar(x,z,vuela,dt){
  quieto=vuela?0:quieto+dt
  if(!vuela){if(estado>1&&quieto>20)soltar();return}
  cx=x;cz=z
  if(!estado)return void iniciar()
  if(estado<2)return
  uniformes.ortoHay.value=Math.min(1,uniformes.ortoHay.value+dt)
  if(ligera)return
  for(const q of casillas)if(q.z)q.z=Math.min(1,q.z+dt*1.4)
  if(ocupado)return
  // Las cuatro teselas más cercanas en cada eje, de la más próxima a la más lejana.
  const a=Math.round(x/LADO)-N/2,b=Math.round(z/LADO)-N/2;let mejor=null,menor=1e9
  for(let i=a;i<a+N;i++)for(let j=b;j<b+N;j++){
   if(!hay.has(i+'_'+j))continue
   const q=casillas[((i%N)+N)%N+N*(((j%N)+N)%N)]
   if(q.x===i&&q.y===j)continue
   const d=Math.hypot((i+.5)*LADO-x,(j+.5)*LADO-z)
   if(d<menor){menor=d;mejor=[i,j]}
  }
  if(mejor)traer(...mejor)
 }}
}
