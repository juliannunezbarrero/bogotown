// Interior liviano para las mallas reales que venían huecas o con astillas de
// un interior mal reducido: sillas, bancas, tablero, timón y forro. Se arma una
// vez por modelo a la medida de sus vidrios y se funde con las molduras del
// nivel cercano: ni texturas ni llamadas de dibujo adicionales.
import * as T from './three.module.min.js'
const {abs,cos,sin,PI,min,max}=Math
// filas: bancas traseras. avance: puesto del conductor entre los ejes, el mismo
// de personaReal en cars.js. tela: color de la tapicería; se aclara al armarla
// porque el vidrio polarizado le quita más de la mitad de la luz.
const cabinas={
 corollacross:{filas:1,tela:0x54575b},hilux8:{filas:1,tela:0x5b5852},sportage4:{filas:1,tela:0x4d5054},
 spin:{filas:1,tela:0x5d5f62},h1:{filas:2,avance:.2,tela:0x696c70},hb20:{filas:1,tela:0x55585d},
 fortuner:{filas:2,tela:0x6e6251},swift:{filas:1,tela:0x4c4f54},grandi10:{filas:1,tela:0x5f6368},
 dolphin:{filas:1,tela:0x73777c},kangoo:{filas:0,avance:.2,tela:0x55585c}
}
export const conInterior=clave=>!!cabinas[clave]
// Contorno de los vidrios laterales: antepecho, ancho útil y hasta dónde llegan.
function medir(luna){
 const ab=new T.Vector3(),ac=new T.Vector3()
 const p=luna.attributes.position,ix=luna.index.array,a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),n=new T.Vector3()
 let y0=[],x0=0,z1=-Infinity
 luna.computeBoundingBox()
 const {min:lo,max:hi}=luna.boundingBox
 for(let i=0;i<ix.length;i+=3){
  a.fromBufferAttribute(p,ix[i]);b.fromBufferAttribute(p,ix[i+1]);c.fromBufferAttribute(p,ix[i+2])
  n.crossVectors(ab.subVectors(b,a),ac.subVectors(c,a))
  const l=n.length(),x=min(abs(a.x),abs(b.x),abs(c.x))
  // Sin los espejos (uv 3,5) ni recortes diminutos.
  if(l<.03||abs(n.x)/l<.7||x<.45||luna.attributes.uv.getX(ix[i])>3)continue
  y0.push(min(a.y,b.y,c.y));x0=max(x0,abs(a.x),abs(b.x),abs(c.x));z1=max(z1,a.z,b.z,c.z)
 }
 y0.sort((a,b)=>a-b)
 const antepecho=y0[Math.floor(y0.length*.3)]??lo.y
 // Parabrisas y luneta por encima del antepecho: algunas mallas traen en la
 // misma pieza el vidrio de las luces. El parabrisas retrocede hacia los lados.
 let z0=Infinity,esquina=Infinity,fondo=-Infinity,pie=Infinity
 for(let i=0;i<p.count;i++){
  const y=p.getY(i),z=p.getZ(i)
  if(y<antepecho-.12||luna.attributes.uv.getX(i)>3)continue
  fondo=max(fondo,z)
  if(abs(p.getX(i))<.3){if(z<z0){z0=z;pie=y}}
  else if(abs(p.getX(i))>x0-.25)esquina=min(esquina,z)
 }
 return {antepecho,x:x0||.7,z0,esquina,pie,z1:max(z1,0),fondo,techo:hi.y}
}
// Quita las piezas que quedan enteras dentro de la cabina.
function despejar(g,{antepecho,x,z0,z1,techo},indices){
 const p=g.attributes.position,ix=g.index.array
 let j=0
 const dentro=i=>abs(p.getX(i))<x-.16&&p.getY(i)>antepecho-.62&&p.getY(i)<techo-.1&&p.getZ(i)>z0+.5&&p.getZ(i)<z1-.05
 for(let i=0;i<ix.length;i+=3)if(!(dentro(ix[i])&&dentro(ix[i+1])&&dentro(ix[i+2]))){
  indices[j++]=ix[i];indices[j++]=ix[i+1];indices[j++]=ix[i+2]
 }
 return j
}
export function agregarInterior(clave,moldura,luna,meta){
 const d=cabinas[clave]
 if(!d||!moldura||!luna)return moldura
 const m=medir(luna),pos=[],nor=[],col=[],tri=[],color=new T.Color()
 const u=new T.Vector3(),v=new T.Vector3()
 function cara(a,b,c,e,tono,luz=1){
  u.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);v.set(e[0]-a[0],e[1]-a[1],e[2]-a[2])
  u.cross(v).normalize();color.setHex(tono).multiplyScalar(luz*(tono===d.tela?2.3:1))
  const k=pos.length/3
  pos.push(...a,...b,...c,...e)
  for(let i=0;i<4;i++){nor.push(u.x,u.y,u.z);col.push(color.r,color.g,color.b)}
  tri.push(k,k+1,k+2,k,k+2,k+3)
 }
 // Bloque con la base y la tapa a distinta profundidad (respaldos recostados).
 function bloque(x,w,W,[y,z,Z],[Y,q,Q],tono){
  const A=[[x-w,y,z],[x+w,y,z],[x+w,y,Z],[x-w,y,Z]],B=[[x-W,Y,q],[x+W,Y,q],[x+W,Y,Q],[x-W,Y,Q]]
  cara(B[3],B[2],B[1],B[0],tono,1.25)
  for(let i=0;i<4;i++){const j=(i+1)%4;cara(A[j],A[i],B[i],B[j],tono,i===0?1.05:.78)}
 }
 const {techo,antepecho}=m,negro=0x33363a,forro=0x424549,W=m.x-.075
 const [via,,zd,zt]=meta.ejes,puesto=zd+(d.avance??.47)*(zt-zd)+.047
 const cojin=min(techo-.84,antepecho-.12),hombro=techo-.4,lado=.42*via
 function silla(x,w,z){
  bloque(x,w,w,[cojin-.16,z-.27,z+.22],[cojin,z-.29,z+.2],d.tela)
  bloque(x,w,w*.84,[cojin-.08,z+.17,z+.31],[hombro,z+.31,z+.41],d.tela)
  bloque(x,.125,.105,[hombro+.03,z+.32,z+.41],[hombro+.2,z+.34,z+.41],negro)
 }
 silla(-lado,.24,puesto+.06);silla(lado,.24,puesto+.06)
 let ultima=puesto+.04
 for(let i=0;i<d.filas;i++){
  // En las cabinas cortas de platón la banca se arrima.
  const z=min(ultima+.84,m.fondo-.45)
  if(z-ultima<.62)break
  ultima=z
  const w=W-.09
  bloque(0,w,w,[cojin-.16,z-.27,z+.22],[cojin+.02,z-.29,z+.2],d.tela)
  bloque(0,w,w*.93,[cojin-.08,z+.17,z+.31],[hombro-.03,z+.31,z+.41],d.tela)
  for(const x of [-lado,lado])bloque(x,.12,.1,[hombro-.01,z+.32,z+.41],[hombro+.15,z+.34,z+.41],negro)
 }
 // Forro: piso, puertas y bandeja. Tapa la lámina pintada que se veía por dentro.
 const frente=puesto-.62,fin=ultima+.44,piso=cojin-.3,alto=antepecho-.03
 cara([-W,piso,fin],[W,piso,fin],[W,piso,frente],[-W,piso,frente],forro)
 for(const k of [-1,1])cara([k*W,piso,k*frente<k*fin?frente:fin],[k*W,piso,k*frente<k*fin?fin:frente],[k*W,alto,k*frente<k*fin?fin:frente],[k*W,alto,k*frente<k*fin?frente:fin],forro,1.15)
 const B=W-.1,cola=d.filas&&clave!=='hilux8'?max(fin,m.fondo-.16):fin
 if(cola>fin+.1)cara([-B,alto-.04,cola],[B,alto-.04,cola],[B,alto-.04,fin-.05],[-B,alto-.04,fin-.05],forro)
 else cara([-W,piso,fin],[W,piso,fin],[W,d.filas?alto:techo-.12,fin],[-W,d.filas?alto:techo-.12,fin],forro)
 // Tablero hasta el pie del parabrisas, con visera y pantalla.
 const y=min(alto+.01,m.pie+.01),z=puesto-.5,Z=min(z-.12,max(m.z0+.14,z-.6)),E=min(z-.1,max(m.esquina+.06,Z)),w=W-.05
 cara([-w,y-.34,z],[w,y-.34,z],[w,y,z-.07],[-w,y,z-.07],negro)
 for(const k of [-1,1])cara(k<0?[-w,y,z-.07]:[0,y,z-.07],k<0?[0,y,z-.07]:[w,y,z-.07],k<0?[0,y,Z]:[w,y,E],k<0?[-w,y,E]:[0,y,Z],negro,1.2)
 if(z-.24>Z)bloque(-lado,.19,.16,[y,z-.2,z-.05],[y+.07,z-.19,z-.09],negro)
 bloque(0,.13,.13,[y-.03,z-.07,z-.045],[y+.12,z-.075,z-.055],0x39454f)
 bloque(0,.09,.09,[piso,puesto-.45,puesto+.3],[cojin-.02,puesto-.45,puesto+.3],negro)
 // Timón: aro de ocho lados con el cubo al centro.
 const cy=techo-.49,cz=puesto-.36,aro=(a,r)=>[-lado+r*cos(a),cy+r*sin(a),cz-r*sin(a)*.38]
 for(let i=0;i<8;i++)cara(aro(i*PI/4,.15),aro(i*PI/4,.187),aro((i+1)*PI/4,.187),aro((i+1)*PI/4,.15),negro,1.3)
 cara(aro(PI*.9,.15),aro(PI*1.1,.15),aro(PI*1.9,.15),aro(PI*.1,.15),negro,1.2)
 // Una sola malla con las molduras originales.
 const n=moldura.attributes.position.count,g=new T.BufferGeometry()
 for(const [k,extra] of [['position',pos],['normal',nor],['color',col]]){
  const base=moldura.attributes[k].array,r=new Float32Array(base.length+extra.length)
  r.set(base);r.set(extra,base.length);g.setAttribute(k,new T.BufferAttribute(r,3))
 }
 // Escribir una vez. Evita ampliar y copiar un arreglo de miles de números.
 const Tipo=g.attributes.position.count>65535?Uint32Array:Uint16Array
 const indices=new Tipo(moldura.index.count+tri.length)
 let j=despejar(moldura,m,indices)
 for(const i of tri)indices[j++]=i+n
 g.setIndex(new T.BufferAttribute(indices.subarray(0,j),1))
 return g
}
