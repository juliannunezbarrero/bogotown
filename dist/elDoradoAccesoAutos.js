// Accesos de la T1 · dibujo de los carros. Usa las mallas de autosReales.js, pero en
// lotes propios: una llamada por modelo lejos y tres cerca (lámina, vidrios y placas).
// De la malla cercana se recortan la puerta trasera derecha y el baúl para que abran
// de verdad; el sombreador mueve puerta, baúl y ruedas y enciende las luces.
import {autoReal,prepararModeloAuto,placasReales,placasTaxi,texturaTaxi,texturaServicio,texturaBus,datosAuto} from './autosReales.js'
import {pintarBus} from './rotulosBus.js'
import {reflejar} from './metal.js'
import {FICHAS,modelosDe} from './elDoradoAccesoFichas.js'
const {PI,sin,cos,min,max,abs,hypot}=Math
const PINTA=0,MATE=1,LUZ=2
// Junta vértices de varias piezas con su parte (0 lámina, 1 puerta, 2 baúl, 3 y 4
// ruedas) y su acabado (pintura, mate o luz con tipo y lado).
class Lote{
 constructor(){this.p=[];this.n=[];this.c=[];this.r=[];this.uv=[];this.i=[]}
 vertice(v,parte,tipo){
  this.p.push(v[0],v[1],v[2]);this.n.push(v[3],v[4],v[5]);this.c.push(v[6],v[7],v[8]);this.r.push(parte,tipo,tipo===LUZ?Math.round(v[9]):0,tipo===LUZ&&v[10]>.5?1:0);this.uv.push(v[9],v[10]);return this.p.length/3-1
 }
 poligono(q,parte,tipo){const b=q.map(v=>this.vertice(v,parte,tipo));for(let k=2;k<b.length;k++)this.i.push(b[0],b[k-1],b[k])}
 geometria(T,conUV){
  const g=new T.BufferGeometry(),n=this.p.length/3
  g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3))
  if(conUV)g.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2));else g.setAttribute('color',new T.Float32BufferAttribute(this.c,3))
  g.setAttribute('rasgo',new T.BufferAttribute(new Uint8Array(this.r),4));g.setIndex(n>65535?new T.BufferAttribute(new Uint32Array(this.i),1):new T.BufferAttribute(new Uint16Array(this.i),1));return g
 }
}
const mezclar=(a,b,t)=>a.map((e,i)=>e+(b[i]-e)*t)
// Parte un polígono por la recta A-B del plano (z,y): adentro queda a la izquierda.
function partir(q,A,B,signo){
 const f=v=>((B[0]-A[0])*(v[1]-A[1])-(B[1]-A[1])*(v[2]-A[0]))*signo,si=[],no=[]
 for(let i=0;i<q.length;i++){
  const a=q[i],b=q[(i+1)%q.length],x=f(a),y=f(b);(x>=0?si:no).push(a)
  if(x>=0!==y>=0){const m=mezclar(a,b,x/(x-y));si.push(m);no.push(m)}
 }
 return [si,no]
}
const area=p=>p.reduce((s,[z,y],i)=>{const [Z,Y]=p[(i+1)%p.length];return s+z*Y-Z*y},0)
// Separa lo que cae dentro del contorno; el resto sigue siendo carrocería.
function recortar(q,contorno,signo){
 const fuera=[];let d=q
 for(let i=0;i<contorno.length&&d.length>2;i++){const [si,no]=partir(d,contorno[i],contorno[(i+1)%contorno.length],signo);if(no.length>2)fuera.push(no);d=si}
 return [d.length>2?d:null,fuera]
}
function* armar(T,partes,F,cerca,placa){
 const lamina=new Lote(),vidrio=new Lote(),marcas=new Lote(),sp=Math.sign(area(F.p)),sq=F.q?Math.sign(area(F.q)):1
 const caja=c=>[min(...c.map(e=>e[0])),min(...c.map(e=>e[1])),max(...c.map(e=>e[0])),max(...c.map(e=>e[1]))],bp=caja(F.p),bq=F.q&&caja(F.q)
 let k=0
 for(const [pieza,g] of [...Object.entries(partes),...(placa?[['placa',placa]]:[])]){
  const {position:p,normal:n,color:c,uv}=g.attributes,idx=g.index.array,destino=cerca&&pieza==='luna'?vidrio:pieza==='placa'?marcas:lamina,tipo=pieza==='chapa'?PINTA:pieza==='faro'?LUZ:MATE
  const sombra=!cerca&&pieza==='luna'
  const v=i=>[p.getX(i),p.getY(i),p.getZ(i),n.getX(i),n.getY(i),n.getZ(i),...(sombra?[.035,.05,.06]:c?[c.getX(i),c.getY(i),c.getZ(i)]:[1,1,1]),uv?uv.getX(i):0,uv?uv.getY(i):0]
  const hechos=new Map(),pon=(i,parte)=>{const clave=i*8+parte;let j=hechos.get(clave);if(j===undefined)hechos.set(clave,j=destino.vertice(v(i),parte,tipo));return j}
  for(let t=0;t<idx.length;t+=3){
   if(++k%700===0)yield
   const a=idx[t],b=idx[t+1],d=idx[t+2]
   if(pieza==='rin'){const parte=p.getZ(a)<0?3:4;destino.i.push(pon(a,parte),pon(b,parte),pon(d,parte));continue}
   const z0=min(p.getZ(a),p.getZ(b),p.getZ(d)),z1=max(p.getZ(a),p.getZ(b),p.getZ(d)),y0=min(p.getY(a),p.getY(b),p.getY(d)),y1=max(p.getY(a),p.getY(b),p.getY(d)),x=(p.getX(a)+p.getX(b)+p.getX(d))/3,y=(y0+y1)/2
   // La silla y el tapizado también caen en el contorno: sólo sale lo del costado.
   const costado=pieza==='placa'?1e9:F.w*(F.corre?.8:pieza==='moldura'&&y<F.h*.62?.8:.52)
   const enPuerta=cerca&&x>costado&&z1>bp[0]&&z0<bp[2]&&y1>bp[1]&&y0<bp[3],enBaul=cerca&&F.q&&abs(x)<F.w*.74&&z1>bq[0]&&z0<bq[2]&&y1>bq[1]&&y0<bq[3]
   if(!enPuerta&&!enBaul){destino.i.push(pon(a,0),pon(b,0),pon(d,0));continue}
   const [dentro,fuera]=recortar([v(a),v(b),v(d)],enPuerta?F.p:F.q,enPuerta?sp:sq),parte=enPuerta?1:2
   for(const q of fuera)destino.poligono(q,0,tipo)
   if(!dentro)continue
   destino.poligono(dentro,parte,tipo)
   // Cara interior oscura: el tapizado de la puerta y el forro del baúl.
   if(pieza==='chapa')lamina.poligono(dentro.map(e=>[e[0]-(enPuerta?.05:0),e[1]-(enPuerta?0:.03),e[2]-(enPuerta?0:.045),-e[3],-e[4],-e[5],.035,.036,.04,0,0]).reverse(),parte,MATE)
  }
 }
 if(cerca&&F.q){
  // Piso y paredes del baúl, para que al abrir no se vea la calle.
  const w=F.w*.68,z0=F.z1-.85,z1=F.z1-.14,y0=.52,y1=min(...F.q.map(e=>e[1]))+.3,g=[.05,.05,.055]
  const cara=(l,n)=>{const q=l.map(e=>[...e,...n,...g,0,0]);lamina.poligono(q,0,MATE);lamina.poligono(q.toReversed(),0,MATE)}
  cara([[-w,y0,z0],[-w,y0,z1],[w,y0,z1],[w,y0,z0]],[0,1,0]);cara([[-w,y0,z0],[w,y0,z0],[w,y1,z0],[-w,y1,z0]],[0,0,1]);for(const s of [-1,1])cara([[s*w,y0,z0],[s*w,y1,z0],[s*w,y1,z1],[s*w,y0,z1]],[-s,0,0])
 }
 yield
 return {lamina:lamina.geometria(T),vidrio:vidrio.i.length?vidrio.geometria(T):null,marcas:marcas.i.length?marcas.geometria(T,true):null}
}
const articular=`
attribute vec4 rasgo; attribute vec4 mando; attribute vec4 senal; uniform vec4 bisagra; uniform vec4 ejes;
varying vec3 vRasgo; varying vec4 vSenal;
void articularAuto(inout vec3 p,inout vec3 n){
 float q=rasgo.x;
 if(q>.5&&q<1.5){
  if(ejes.w>0.){p.x+=.11*smoothstep(0.,.18,mando.x);p.z+=ejes.w*smoothstep(.1,1.,mando.x);}
  else{float a=mando.x*1.13,c=cos(a),s=sin(a);vec2 h=p.xz-bisagra.xy;p.xz=bisagra.xy+vec2(h.x*c+h.y*s,h.y*c-h.x*s);n.xz=vec2(n.x*c+n.z*s,n.z*c-n.x*s);}
 }else if(q>1.5&&q<2.5){float a=mando.y*1.28,c=cos(a),s=sin(a);vec2 h=p.zy-bisagra.zw;p.zy=bisagra.zw+vec2(h.x*c-h.y*s,h.x*s+h.y*c);n.zy=vec2(n.z*c-n.y*s,n.z*s+n.y*c);}
 else if(q>2.5){
  vec3 k=vec3(sign(p.x)*ejes.x,ejes.y,q<3.5?-ejes.z:ejes.z);float c=cos(mando.z),s=sin(mando.z);p-=k;
  p.yz=vec2(p.y*c+p.z*s,p.z*c-p.y*s);n.yz=vec2(n.y*c+n.z*s,n.z*c-n.y*s);
  if(q<3.5){c=cos(mando.w);s=sin(mando.w);p.xz=vec2(p.x*c-p.z*s,p.z*c+p.x*s);n.xz=vec2(n.x*c-n.z*s,n.z*c+n.x*s);}
  p+=k;
 }
}
`
function material(T,F,mats,vidrio){
 const base=mats.env?{envMap:mats.env,combine:T.MixOperation}:{}
 const m=vidrio
  ?new T.MeshPhongMaterial({vertexColors:true,...base,reflectivity:.27,specular:0x29323b,shininess:120,transparent:true,opacity:.42,depthWrite:false})
  :new T.MeshPhongMaterial({vertexColors:true,...base,reflectivity:.021,specular:0x303134,shininess:140,side:T.DoubleSide})
 const u={bisagra:{value:new T.Vector4(F.w*.98,F.p[0][0],F.bis?.[0]??0,F.bis?.[1]??0)},ejes:{value:new T.Vector4(F.m,F.r,F.b,F.corre??0)}}
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,u)
  s.vertexShader=articular+s.vertexShader.replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\n vec3 pAuto=position;articularAuto(pAuto,objectNormal);')
   .replace('#include <begin_vertex>','vec3 transformed=pAuto;vRasgo=rasgo.yzw;vSenal=senal;').replace('#include <color_vertex>','#include <color_vertex>\n if(rasgo.y>.5)vColor.xyz=color.xyz;')
  s.fragmentShader='varying vec3 vRasgo; varying vec4 vSenal;\n'+s.fragmentShader.replace('#include <specularmap_fragment>','#include <specularmap_fragment>\n if(vRasgo.x>.5)specularStrength*=.16;')
   .replace('#include <opaque_fragment>',`
   if(vRasgo.x>1.5){
    float k=vRasgo.y;vec3 c=diffuseColor.rgb;
    if(k<.5)outgoingLight=c*(.62+vSenal.z*1.9);
    else if(k<1.5)outgoingLight=c*(.46+vSenal.x*2.1+.35*vSenal.z);
    else if(k<2.5)outgoingLight=c*(vSenal.y>1.5||(vRasgo.z>.5?vSenal.y>.5:vSenal.y<-.5)?3.:.62);
    else outgoingLight=c*.8;
   }
   #include <opaque_fragment>`)
 }
 m.customProgramCacheKey=()=>'acceso-auto'+(vidrio?'-vidrio':'')
 if(mats.sonda&&mats.env){
  reflejar(m,mats.sonda,!vidrio,true)
  const previo=m.onBeforeCompile
  // Ni la goma ni el plástico llevan barniz.
  m.onBeforeCompile=function(s,r){previo.call(this,s,r);s.fragmentShader=s.fragmentShader.replace('vec3 brillo=','if(vRasgo.x>.5)capa*=.12;\n  vec3 brillo=')}
 }
 return m
}
// Ocho placas por lámina, lado a lado: cada carro usa la suya.
const COLUMNAS=8
function laminaPlacas(T,tipo,bus){
 if(typeof document==='undefined')return null
 const c=document.createElement('canvas'),n=tipo==='bus'?1:COLUMNAS,taxi=tipo==='taxi',servicio=tipo==='servicio',k=tipo==='bus'?4/3:2/3
 const w=Math.round(384*k),h=taxi?294:servicio?160:tipo==='bus'?Math.round(512*texturaBus.alto):119
 c.width=w*n;c.height=h;const g=c.getContext('2d');if(!g)return null
 for(let i=0;i<n;i++){
  g.save();g.translate(i*w,0);g.scale(k,k);g.beginPath();g.rect(0,0,384,h/k);g.clip()
  g.fillStyle=tipo==='particular'?'#ffcd18':'#ebede5';g.fillRect(0,0,384,179);g.strokeStyle='#1e201e';g.lineWidth=6;g.strokeRect(9,9,366,160)
  g.fillStyle='#181915';g.textAlign='center';g.font='bold 112px Arial'
  const L='BCDFGHJKLMNPRSTVWXZ',l=(taxi||servicio||tipo==='bus'?'STWVS'[i%5]:'JKLMNGFH'[i])+L[(i*7+3)%19]+L[(i*11+5)%19],num=String(127+(i*271)%860).padStart(3,'0')
  g.fillText(l,100,121,148);g.fillText(num,282,121,148);g.font='bold 27px Arial';g.fillText('BOGOTÁ D.C.',192,155,180)
  if(taxi){
   g.fillStyle='#f4f4ee';g.fillRect(0,179,384,111);g.fillStyle='#0a100f';g.font='bold 100px Arial';g.fillText('T A X I',192,270,297)
   g.strokeStyle=g.fillStyle='#0c0d0e';g.lineWidth=8;g.strokeRect(14,297,164,138);g.font='bold 46px Arial';g.fillText('TAXIS',96,352,140);g.font='bold 40px Arial';g.fillText('BOGOTÁ',96,410,140);g.font='bold 30px Arial';g.fillText('SERVICIO PÚBLICO',286,378,184)
  }
  if(servicio){g.fillStyle='#1f7a3d';g.font='bold 52px Arial';g.fillText('SERVICIO ESPECIAL',192,227,372)}
  if(tipo==='bus')pintarBus(g,w,h,bus)
  g.restore()
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}
const RUTAS={padron:{servicio:'alimentador',ruta:'16-14',destino:'Portal Eldorado',numero:'A16-1422'},dual:{servicio:'dual',ruta:'K86',destino:'Aeropuerto',numero:'N0538'}}
export function flotaAutos(T,grupo,mats,sim,movil){
 const CERCA=movil?20:36,tope=sim.carros.length,lotes=new Map(),m=new T.Matrix4(),q=new T.Quaternion(),q2=new T.Quaternion(),p=new T.Vector3(),uno=new T.Vector3(1,1,1),color=new T.Color(),Y=new T.Vector3(0,1,0),X=new T.Vector3(1,0,0)
 const laminas={},lamina=k=>{const tipo=k==='picanto3'||k==='grandi10'?'taxi':k==='h1'||k==='sprinter'?'servicio':RUTAS[k]?'bus':'particular',id=tipo==='bus'?k:tipo;return laminas[id]??={tipo,mapa:laminaPlacas(T,tipo,RUTAS[k]),n:tipo==='bus'?1:COLUMNAS}}
 const malla=(g,mat,nombre,orden=0)=>{
  const h=new T.BufferGeometry();h.index=g.index;for(const [k,a] of Object.entries(g.attributes))h.setAttribute(k,a)
  const mando=new T.InstancedBufferAttribute(new Float32Array(tope*4),4).setUsage(T.DynamicDrawUsage),senal=new T.InstancedBufferAttribute(new Float32Array(tope*4),4).setUsage(T.DynamicDrawUsage)
  h.setAttribute('mando',mando);h.setAttribute('senal',senal)
  const o=new T.InstancedMesh(h,mat,tope);o.name='El Dorado acceso · '+nombre;o.frustumCulled=false;o.castShadow=false;o.receiveShadow=true;o.renderOrder=orden;o.count=0;o.visible=false;o.instanceMatrix.setUsage(T.DynamicDrawUsage);grupo.add(o);o.updateMatrixWorld(true)
  return {o,mando,senal}
 }
 const pasos=[]
 for(const k of modelosDe(movil)){
  const real=autoReal(k,false);if(!real)continue
  const F={...FICHAS[k],m:datosAuto(k).ejes[0]},l={k,F,lejos:null,cerca:null,vidrio:null,placa:null,mat:material(T,F,mats,false)};lotes.set(k,l)
  pasos.push(function*(){const g=yield* armar(T,real.partes,F,false);l.lejos=malla(g.lamina,l.mat,k+' lejos')}())
 }
 // La malla cercana se pide cuando uno de ese modelo se acerca.
 const pedir=l=>{
  l.pedido=true
  prepararModeloAuto(l.k).then(()=>{
   const real=autoReal(l.k,true);if(!real)return
   const L=lamina(l.k),placa=!L.mapa?null:L.tipo==='taxi'?placasTaxi(l.k,texturaTaxi.corte):L.tipo==='servicio'?placasTaxi(l.k,texturaServicio.corte):L.tipo==='bus'?placasTaxi(l.k,texturaBus.corte):placasReales(l.k,0)
   pasos.push(function*(){
    const g=yield* armar(T,real.partes,l.F,true,placa)
    const cerca=malla(g.lamina,l.mat,l.k);yield
    const vidrio=g.vidrio&&malla(g.vidrio,material(T,l.F,mats,true),l.k+' vidrios',2);yield
    if(g.marcas){
     const mat=new T.MeshLambertMaterial({map:L.mapa,emissiveMap:L.mapa,emissive:0x424242,alphaTest:.5});mat.customProgramCacheKey=()=>'acceso-placa'
     mat.onBeforeCompile=s=>{s.uniforms.bisagra={value:new T.Vector4(l.F.w,l.F.p[0][0],l.F.bis?.[0]??0,l.F.bis?.[1]??0)};s.uniforms.ejes={value:new T.Vector4()};s.vertexShader=articular+s.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>\n vec2 uvPlaca=vec2((uv.x+senal.w)/${L.n}.,uv.y);vMapUv=uvPlaca;\n #ifdef USE_EMISSIVEMAP\n vEmissiveMapUv=uvPlaca;\n #endif`).replace('#include <begin_vertex>','vec3 transformed=position,nPlaca=normal;articularAuto(transformed,nPlaca);')}
     l.placa=malla(g.marcas,mat,l.k+' placas',1)
    }
    const r=mats.renderizador
    if(r?.compileAsync&&mats.camara){for(const e of [cerca,vidrio,l.placa])if(e){e.o.visible=true;await0(r.compileAsync(e.o,mats.camara,grupo.parent??undefined));e.o.visible=false}}
    l.vidrio=vidrio;l.cerca=cerca
   }())
  })
 }
 const await0=q=>q?.catch?.(()=>{})
 // Sombra de contacto, como la de los demás carros del juego.
 const c=typeof document==='undefined'?null:document.createElement('canvas');let mapa=null
 if(c){c.width=64;c.height=128;const g=c.getContext('2d');if(g){for(let i=0;i<22;i++){g.fillStyle=`rgba(0,0,0,${.016+i*.0032})`;g.beginPath();g.roundRect(2+i,2+i*1.4,60-2*i,124-2.8*i,14);g.fill()}mapa=new T.CanvasTexture(c)}}
 const plano=new T.PlaneGeometry(1,1);plano.rotateX(-PI/2)
 const sombra=new T.InstancedMesh(plano,new T.MeshBasicMaterial({map:mapa,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),tope);sombra.name='El Dorado acceso · sombras';sombra.frustumCulled=false;sombra.count=0;sombra.castShadow=false;sombra.renderOrder=1;grupo.add(sombra)
 const api={dibujados:0,cercanos:0,lotes,sombra,pendientes:()=>pasos.length,
  // Avanza el armado pendiente sin pasarse del tiempo que se le da.
  avanzar(ms){const fin=performance.now()+ms;while(pasos.length&&performance.now()<fin)if(pasos[0].next().done)pasos.shift()},
  actualizar(u,v,noche){
   for(const l of lotes.values())for(const e of [l.lejos,l.cerca,l.vidrio,l.placa])if(e)e.o.count=0
   let ns=0,cerca=0;const parpadeo=sim.t%.8<.42
   for(const V of sim.carros){
    if(!V.activo)continue
    const l=lotes.get(V.modelo),d=hypot(V.u-u,V.v-v);if(!l||d>420||d>9&&!sim.enCuadro(V.u,V.v,V.y,V.largo))continue
    if(d<CERCA+30&&!l.pedido)pedir(l)
    V.cerca=l.cerca&&d<CERCA+(V.cerca?5:0);const juego=V.cerca?[l.cerca,l.vidrio,l.placa]:[l.lejos]
    q.setFromAxisAngle(Y,1.5*PI-V.r);if(V.cabeceo)q.multiply(q2.setFromAxisAngle(X,V.cabeceo));p.set(V.u,V.y,V.v);m.compose(p,q,uno)
    if(V.cerca)cerca++
    for(const e of juego)if(e){
     const i=e.o.count++;e.o.setMatrixAt(i,m);e.o.setColorAt(i,color.setHex(V.color))
     e.mando.setXYZW(i,V.puerta,V.baul,V.giro,V.volante);e.senal.setXYZW(i,V.freno?1:0,parpadeo?V.parqueo?2:V.dir:0,noche>.3?1:.14,V.placa)
    }
    if(d<70){p.y+=.016;sombra.setMatrixAt(ns++,m.compose(p.set(V.u-cos(V.r)*V.centro,V.y+.018,V.v-sin(V.r)*V.centro),q,new T.Vector3(V.w*2.7,1,V.largo*1.2)))}
   }
   api.dibujados=0;api.cercanos=cerca
   for(const l of lotes.values())for(const e of [l.lejos,l.cerca,l.vidrio,l.placa])if(e){e.o.visible=e.o.count>0;if(e.o.count){api.dibujados+=e.o.count;e.o.instanceMatrix.needsUpdate=e.mando.needsUpdate=e.senal.needsUpdate=true;if(e.o.instanceColor)e.o.instanceColor.needsUpdate=true}}
   sombra.count=ns;sombra.visible=ns>0;sombra.instanceMatrix.needsUpdate=true
  }
 }
 return api
}
export {armar}
