// Interior de la T1 · lo que se mueve: peldaños, puertas, maletas y ascensores.
import {F1,F2,puertas,rampas,ascensores,SEMI,PEINE,cotaBanda} from './elDoradoPlano.js'
import {bandasEquipaje} from './elDoradoPiezas.js'
const {PI,abs,cos,sin,max,min,round}=Math
// --- Peldaños de las eléctricas -------------------------------------------------
// Dan la vuelta sobre N·PASO metros. El centro va de INICIO a INICIO+N·PASO, y
// sólo se ve lo que queda entre los dos peines: ahí se recorta cada peldaño.
export const PASO=.4,VEL_BANDA=.5
const N=33,INICIO=-PEINE-PASO/2
let reloj=0
export const relojBandas=()=>reloj
// Centro y cota de la tapa del peldaño más cercano a s metros del pie de r.
export function peldano(r,s,t=reloj){
 const o=INICIO+(t*VEL_BANDA*r.sube)%PASO,c=o+round((s-o)/PASO)*PASO
 return {s:c,y:cotaBanda(r,c)}
}
// Canaletas a lo largo de la marcha y filo amarillo en los cuatro bordes. Van en
// una textura: en relieve serían miles de caras y centellean de lejos.
function materialPeldaño(T){
 const n=128,d=new Uint8Array(n*n*4)
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  const tapa=j<96,nervio=i%4>1,filo=tapa&&(i<5||i>n-6||j<7||j>88),k=(j*n+i)*4
  const c=filo?(nervio||j<7||j>88?[222,176,38]:[150,116,22]):tapa?(nervio?[122,128,131]:[40,43,45]):nervio?[78,82,85]:[34,36,38]
  d[k]=c[0];d[k+1]=c[1];d[k+2]=c[2];d[k+3]=255
 }
 const t=new T.DataTexture(d,n,n);t.colorSpace=T.SRGBColorSpace;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true
 return new T.MeshBasicMaterial({map:t,side:T.DoubleSide})
}
function geometriaPeldaño(T){
 // x a lo largo de la marcha (de -.5 a .5), y hacia arriba, z a lo ancho.
 const g=new T.BufferGeometry(),p=[],uv=[],i=[]
 const banda=(x0,y0,v0,x1,y1,v1)=>{const b=p.length/3;p.push(x0,y0,-.503,x0,y0,.503,x1,y1,.503,x1,y1,-.503);uv.push(0,v0,1,v0,1,v1,0,v1);i.push(b,b+1,b+2,b,b+2,b+3)}
 banda(-.5,0,0,.5,0,.745);banda(-.5,0,.99,-.47,-.12,.88);banda(-.47,-.12,.88,-.40,-.25,.76)
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(i);return g
}
// Varias cajas de color en una sola malla: [ancho,alto,fondo,x,y,z,color].
function cajas(T,lista){
 const p=[],n=[],c=[],i=[],k=new T.Color()
 for(const [w,h,d,x,y,z,color] of lista){
  const g=new T.BoxGeometry(w,h,d).translate(x,y,z),b=p.length/3;k.set(color)
  p.push(...g.attributes.position.array);n.push(...g.attributes.normal.array);i.push(...[...g.index.array].map(e=>e+b));for(let e=0;e<24;e++)c.push(k.r,k.g,k.b);g.dispose()
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(i);return g
}
// Peldaños, hojas de las puertas y maletas en las bandas.
export function movimiento(T,g,lista){
 const m=new T.Matrix4(),q=new T.Quaternion(),e=new T.Vector3(1,1,1),p=new T.Vector3(),Y=new T.Vector3(0,1,0),color=new T.Color()
 const blanca=geo=>{geo.setAttribute('color',new T.BufferAttribute(new Float32Array(geo.attributes.position.count*3).fill(1),3));return geo}
 const lote=(geo,mat,n,nombre)=>{const o=new T.InstancedMesh(geo,mat,n);o.name='El Dorado interior · '+nombre;o.instanceMatrix.setUsage(T.DynamicDrawUsage);o.frustumCulled=false;o.castShadow=o.receiveShadow=false;g.add(o);return o}
 const bandas=rampas.filter(r=>r.sube),escala=new T.Vector3()
 const peldaños=lote(geometriaPeldaño(T),materialPeldaño(T),bandas.length*N,'peldaños')
 // Hojas correderas.
 const hojas=[];for(const d of puertas)for(const n of d.niveles)for(const s of [-1,1])hojas.push({d,y:n===1?F1:F2,s,x:0,abre:0})
 const vidrio=lote(new T.PlaneGeometry(1.24,2.5),lista.hoja,hojas.length,'hojas')
 // Cada hoja: dos parales, riel de arriba, zócalo y la cinta que avisa del vidrio.
 const PARTES=[[-.6,0,.06,2.55,.06],[.6,0,.06,2.55,.06],[0,1.235,1.2,.08,.055],[0,-1.2,1.2,.15,.055],[0,-.16,1.14,.07,.012]]
 const marco=lote(blanca(new T.BoxGeometry(1,1,1)),lista.movil,hojas.length*PARTES.length,'marcos')
 for(let i=0;i<hojas.length*PARTES.length;i++)marco.setColorAt(i,color.set(i%PARTES.length===4?0xe7ecec:0x9aa3a5))
 // Maletas: óvalo de cada banda.
 const maletas=[],tonos=[0x2b2f38,0x8a2430,0x274a75,0x3f3f42,0x6b5b45,0x1f6157,0x9c9fa3,0x5a3b73]
 for(const [i,b] of bandasEquipaje.entries())for(let k=0;k<7;k++)maletas.push({b,t:k/7+((i*13+k*5)%9)*.012,w:.42+((i+k)%3)*.07,h:.24+(k%3)*.05,l:.62+((i*3+k)%4)*.05,c:tonos[(i*3+k*5)%8]})
 const bulto=lote(blanca(new T.BoxGeometry(1,1,1)),lista.movil,maletas.length,'maletas')
 maletas.forEach((o,i)=>bulto.setColorAt(i,color.set(o.c)))
 // Cabinas y sus puertas por piso.
 const cabinas=ascensores.map(a=>{
  // n apunta a la puerta: e atraviesa la cabina y f va de lado a lado.
  const c=new T.Group();c.position.set(a.u,a.y,a.v)
  const [nu,nv]=a.n,l=[],caja=(e0,e1,f0,f1,y0,y1,color)=>{const x=nu*(e0+e1)/2+nv*(f0+f1)/2,z=nv*(e0+e1)/2+nu*(f0+f1)/2;l.push([nu?e1-e0:f1-f0,y1-y0,nu?f1-f0:e1-e0,x,(y0+y1)/2,z,color])}
  const I=1.02
  caja(-I,I,-I,I,-.14,0,0x55585a);caja(-I,I,-I,I,0,.006,0x8d877c);caja(-I,I,-I,I,2.36,2.5,0x9da2a3);caja(-.72,.72,-.72,.72,2.335,2.36,0xfff3dc)
  for(const s of [-.36,.36])caja(-.74,.74,s-.012,s+.012,2.325,2.336,0x85898a)
  // Zócalo, pasamanos con soportes y paños bajos en los tres lados cerrados.
  for(const s of [-1,1]){caja(-I,I,s*I-.02,s*I+.02,.006,.32,0xaab0b1);caja(-.92,.92,s*.93-.02,s*.93+.02,.9,.94,0xd0d4d5);for(const q of [-.8,0,.8])caja(q-.015,q+.015,min(s*.93,s*I),max(s*.93,s*I),.905,.935,0x9aa0a2)}
  caja(-I-.02,-I+.02,-I,I,.006,.32,0xaab0b1);caja(-.95,-.91,-.92,.92,.9,.94,0xd0d4d5);caja(-I-.015,-I+.005,-.7,.7,1.05,2.1,0xb9c6ca)
  // Botonera: placa, pantalla del piso y un botón por parada.
  caja(.45,.77,.955,.985,.82,1.72,0xb9bebf);caja(.52,.70,.95,.956,1.5,1.64,0x14181b);caja(.565,.60,.946,.951,1.53,1.61,0xffa53a)
  a.paradas.forEach((_,i)=>caja(.58,.64,.945,.956,.98+i*.13,1.04+i*.13,0xffe2a0))
  caja(.94,1.06,-I,I,2.24,2.36,0x7f8587)
  const p=new T.Mesh(cajas(T,l),lista.movil);p.castShadow=p.receiveShadow=false;c.add(p)
  c.name='El Dorado interior · cabina';g.add(c);return c
 })
 const batientes=ascensores.flatMap(a=>a.paradas.flatMap(y=>[-1,1].map(s=>({a,y,s}))))
 const placas=lote(new T.PlaneGeometry(.7,2.28),new T.MeshBasicMaterial({color:0x9fb1b0,transparent:true,opacity:.42,depthWrite:false,side:T.DoubleSide}),batientes.length,'puertas de ascensor')
 let t=0
 return (dt,u,v,y)=>{
  t+=dt;reloj=t
  let i=0
  for(const [k,a] of ascensores.entries()){
   // Cierra, viaja a 1,3 m/s con frenado y abre.
   const viaja=a.y!==a.meta
   // Con alguien en el umbral la puerta vuelve a abrir, como el sensor real.
   const umbral=a.abre>0&&abs(a.y-y)<1&&abs((u-a.u)*a.n[0]+(v-a.v)*a.n[1]-SEMI)<.42&&abs((u-a.u)*a.n[1]-(v-a.v)*a.n[0])<SEMI
   a.abre=max(0,min(1,a.abre+(viaja&&!umbral?-1:1)*dt*1.5))
   if(viaja&&a.abre===0){const d=a.meta-a.y,paso=min(1.3,.12+abs(d)*1.6)*dt;a.y=abs(d)<=paso?a.meta:a.y+Math.sign(d)*paso;if(a.y===a.meta)a.llego=true}
   cabinas[k].position.y=a.y
  }
  batientes.forEach(({a,y:h,s},j)=>{
   const f=abs(a.y-h)<.05?a.abre:0,x=s*(.35+.66*f),w=abs(a.n[1])
   p.set(a.u+a.n[0]*SEMI+w*x,h+1.15,a.v+a.n[1]*SEMI+(1-w)*x);q.setFromAxisAngle(Y,w?0:PI/2);placas.setMatrixAt(j,m.compose(p,q,e))
  })
  placas.instanceMatrix.needsUpdate=true
  for(const r of bandas){
   const ang=Math.atan2(-r.v,r.u);q.setFromAxisAngle(Y,ang)
   for(let k=0;k<N;k++){
    const c=((k*PASO+t*VEL_BANDA*r.sube)%(N*PASO)+N*PASO)%(N*PASO)+INICIO,s0=max(c-PASO/2,-PEINE),s1=min(c+PASO/2,r.l+PEINE),s=(s0+s1)/2
    // Bajo el peine el peldaño se acorta hasta desaparecer.
    p.set(r.a[0]+r.u*s,cotaBanda(r,c),r.a[1]+r.v*s);escala.set(max(0,s1-s0-.004),1,1);peldaños.setMatrixAt(i++,m.compose(p,q,escala))
   }
  }
  peldaños.instanceMatrix.needsUpdate=true
  hojas.forEach((o,j)=>{
   const d=o.d,du=d.u-u,dv=d.v-v,cerca=abs(o.y-y)<1.2&&du*du+dv*dv<27||(t*.11+(d.u+d.v)*.37+o.y+99)%1<.16
   o.abre+=((cerca?1:0)-o.abre)*min(1,dt*4.5)
   const x=o.s*(.63+(d.ancho>4?1.2:.9)*o.abre);const en=(z,h)=>p.set(d.u+d.tu*z-d.nu*.09,o.y+1.3+h,d.v+d.tv*z-d.nv*.09);en(x,0)
   q.setFromAxisAngle(Y,Math.atan2(-d.tv,d.tu));vidrio.setMatrixAt(j,m.compose(p,q,e))
   PARTES.forEach(([l,h,a,b,c],k)=>{en(x+l,h);marco.setMatrixAt(j*PARTES.length+k,m.compose(p,q,escala.set(a,b,c)))})
  })
  vidrio.instanceMatrix.needsUpdate=marco.instanceMatrix.needsUpdate=true
  if(y<F2-1){
   maletas.forEach((o,j)=>{
    const [u0,u1,w]=o.b,R=.92,recta=u1-u0,total=2*recta+2*PI*R;let s=((o.t*total+t*.42)%total),x,z,a
    if(s<recta){x=u0+s;z=w-R;a=0}else if((s-=recta)<PI*R){const f=s/R;x=u1+R*sin(f);z=w-R*cos(f);a=f}
    else if((s-=PI*R)<recta){x=u1-s;z=w+R;a=PI}else{const f=(s-recta)/R;x=u0-R*sin(f);z=w+R*cos(f);a=PI+f}
    p.set(x,F1+.46+o.h/2,z);q.setFromAxisAngle(Y,-a);bulto.setMatrixAt(j,m.compose(p,q,new T.Vector3(o.l,o.h,o.w)))
   })
   bulto.instanceMatrix.needsUpdate=true
  }
  bulto.visible=y<F2-1
 }
}
