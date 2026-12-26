// Se ejecuta al juntar las mallas. Los rayos contra miles de triángulos
// para medir las franjas y el rótulo nunca se lanzan durante la partida.
import * as T from '../../dist/three.module.min.js'
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {abrirMalla,geometria,texturaTaxi,texturaServicio,texturaBus} from '../../dist/autosReales.js'
const raiz=new URL('../../dist/autos/',import.meta.url)
const archivo=new URL('indice.json',raiz),indice=JSON.parse(readFileSync(archivo))
const hechos=new Map()
// Medidas tomadas de la malla cercana, para pegarle rótulos y franjas.
// tope: se lanza una recta paralela al eje w por el punto (u,v) y se devuelve
// el cruce más lejano con la pintura (en valor absoluto si se pide; con
// signo -1, el más lejano hacia el lado negativo del eje w).
function tope(geo,eu,ev,ew,u,v,absoluto,signo=1){
 const P=geo.attributes.position.array,I=geo.index.array
 let m=0
 for(let i=0;i<I.length;i+=3){
  const a=I[i]*3,b=I[i+1]*3,c=I[i+2]*3
  const x1=P[b+eu]-P[a+eu],y1=P[b+ev]-P[a+ev],x2=P[c+eu]-P[a+eu],y2=P[c+ev]-P[a+ev],det=x1*y2-x2*y1
  if(Math.abs(det)<1e-9)continue
  const px=u-P[a+eu],py=v-P[a+ev],s=(px*y2-x2*py)/det,t=(x1*py-px*y1)/det
  if(s<0||t<0||s+t>1)continue
  let w=signo*(P[a+ew]+s*(P[b+ew]-P[a+ew])+t*(P[c+ew]-P[a+ew]))
  if(absoluto)w=Math.abs(w)
  if(w>m)m=w
 }
 return m
}
const saliente=(geo,y,z)=>tope(geo,1,2,0,y,z,true)
// Borde bajo de los vidrios laterales en un tramo del carro, sin los espejos
// (marca 3,5 en la coordenada u).
function antepecho(luna,lado,z0,z1){
 const L=luna.attributes.position.array,U=luna.attributes.uv.array
 let m=Infinity
 for(let i=0,j=0;i<L.length;i+=3,j+=2)if(U[j]<3&&Math.abs(L[i])>lado&&L[i+2]>=z0&&L[i+2]<=z1&&L[i+1]<m)m=L[i+1]
 return m
}
function cercana(clave){
 const {partes,ancho}=hechos.get(clave+'|cerca'),P=partes.chapa
 const [,,zd,zt]=indice[clave].ejes
 const z=t=>zd+t*(zt-zd)
 // El antepecho más bajo entre las puertas: ahí debajo todo es lámina.
 let borde=partes.luna?antepecho(partes.luna,.3*ancho,z(.2),z(.85)):Infinity
 if(!isFinite(borde))borde=.62*indice[clave].caja[1][1]
 return {P,z,borde}
}
// Rótulos del taxi sobre la malla real, en la misma textura de la placa: el
// aviso del techo y la placa pintada en las puertas traseras.
const rotulos=new Map()
export function placasTaxi(clave,corte){
 let g=rotulos.get(clave)
 if(g)return g
 const pos=[],nor=[],uv=[],tri=[]
 const cara=(p,n,u)=>{const b=pos.length/3;pos.push(...p.flat());for(let i=0;i<4;i++)nor.push(...n);uv.push(...u);tri.push(b,b+1,b+2,b,b+2,b+3)}
 const {P,z,borde}=cercana(clave)
 // Placa en la puerta, inclinada como la lámina.
 const w=.5,h=.232,zc=z(.7),y1=borde-.09,y0=y1-h
 // Cada esquina toma su propia medida: la puerta se cierra hacia atrás.
 // Tres medidas por esquina, por si una cae en la ranura de la puerta.
 const x=(y,z)=>Math.max(saliente(P,y,z-.03),saliente(P,y,z),saliente(P,y,z+.03))+.007
 if(saliente(P,(y0+y1)/2,zc))for(const k of [-1,1]){
  const a=zc+k*w/2,d=zc-k*w/2
  cara([[k*x(y0,a),y0,a],[k*x(y0,d),y0,d],[k*x(y1,d),y1,d],[k*x(y1,a),y1,a]],[k,0,0],[0,corte,1,corte,1,1,0,1])
 }
 // Aviso luminoso, a 5-10 cm del borde delantero del techo como pide la norma
 // de Bogotá (Decreto 101 de 1999): caras delantera y trasera con el letrero;
 // el resto, liso.
 let cumbre=0,frente=0
 const perfil=[]
 for(let t=.15;t<=.72;t+=.03){const y=tope(P,0,2,1,0,z(t));perfil.push([z(t),y]);if(y>cumbre)cumbre=y}
 for(const [zp,y] of perfil)if(y>=cumbre-.06){frente=zp;break}
 const zs=frente+.16,Y=tope(P,0,2,1,0,zs)-.006
 if(cumbre>0&&Y>0){
  // El aviso ocupa la banda entre la tinta y la placa; arriba de las letras es liso.
  const wb=.27,wt=.245,db=.085,dt=.065,T=Y+.135,base=texturaTaxi.tinta+.002,la=corte-.044,lb=corte-.014
  const liso=[.03,la,.07,la,.07,lb,.03,lb],letrero=[0,base,1,base,1,lb,0,lb]
  cara([[wb,Y,zs-db],[-wb,Y,zs-db],[-wt,T,zs-dt],[wt,T,zs-dt]],[0,0,-1],letrero)
  cara([[-wb,Y,zs+db],[wb,Y,zs+db],[wt,T,zs+dt],[-wt,T,zs+dt]],[0,0,1],letrero)
  for(const k of [-1,1])cara([[k*wb,Y,zs+k*db],[k*wb,Y,zs-k*db],[k*wt,T,zs-k*dt],[k*wt,T,zs+k*dt]],[k,0,0],liso)
  cara([[-wt,T,zs+dt],[wt,T,zs+dt],[wt,T,zs-dt],[-wt,T,zs-dt]],[0,1,0],liso)
 }
 g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(tri)
 rotulos.set(clave,g)
 return g
}
// Franjas del servicio especial: cintas pegadas al costado, bajo los vidrios,
// que siguen la forma de la carrocería tramo a tramo. Color por vértice.
const franjas=new Map()
export function franjasEspecial(clave,bandas){
 let g=franjas.get(clave)
 if(g)return g
 const {P,borde,z}=cercana(clave),z1=indice[clave].caja[1][2]
 // De la rueda delantera hacia atrás: en la trompa la carrocería se cierra.
 const pos=[],nor=[],col=[],tri=[],n=28,a=z(-.06),d=z1-.22
 for(const [bajo,alto,hex] of bandas){
  const c=new T.Color(hex),y0=borde-bajo,y1=borde-alto
  const fila=y=>{
   const x=[]
   for(let i=0;i<=n;i++)x.push(saliente(P,y,a+(d-a)*i/n))
   // La mediana de cinco quita el salto de una manija o un espejo.
   return x.map((v,i)=>[x[i-2]??v,x[i-1]??v,v,x[i+1]??v,x[i+2]??v].sort((p,q)=>p-q)[2])
  }
  const xa=fila(y0),xb=fila(y1)
  for(const k of [-1,1])for(let i=0;i<n;i++){
   if(!(xa[i]&&xa[i+1]&&xb[i]&&xb[i+1]))continue
   const za=a+(d-a)*i/n,zb=a+(d-a)*(i+1)/n,b=pos.length/3,e=.007
   pos.push(k*(xa[i+1]+e),y0,zb,k*(xa[i]+e),y0,za,k*(xb[i]+e),y1,za,k*(xb[i+1]+e),y1,zb)
   for(let j=0;j<4;j++){nor.push(k,0,0);col.push(c.r,c.g,c.b)}
   if(k>0)tri.push(b,b+1,b+2,b,b+2,b+3);else tri.push(b,b+2,b+1,b,b+3,b+2)
  }
 }
 g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3))
 g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(tri)
 franjas.set(clave,g)
 return g
}

const taxis=['picanto3','grandi10']
// Cinta pegada a la lámina: en cada fila de altura, la x de la carrocería en
// cada columna a lo largo. El juego la arma sin volver a medir (autosReales.js).
function medir(P,y0,y1,z0,z1,filas,columnas){
 const y=[],x=[]
 for(let j=0;j<=filas;j++){
  const yy=y0+(y1-y0)*j/filas,fila=[]
  // Tres medidas por punto, por si una cae en la ranura de una puerta.
  for(let i=0;i<=columnas;i++){
   const zz=z0+(z1-z0)*i/columnas
   fila.push(Math.max(saliente(P,yy,zz-.03),saliente(P,yy,zz),saliente(P,yy,zz+.03)))
  }
  // En cintas largas la mediana de tres quita el salto de una manija.
  y.push(yy);x.push(columnas>=8?fila.map((v,i)=>[fila[i-1]??v,v,fila[i+1]??v].sort((p,q)=>p-q)[1]):fila)
 }
 // Donde una fila cae en el hueco de una rueda sigue con la medida de la vecina.
 for(let i=0;i<=columnas;i++){
  for(let j=filas-1;j>=0;j--)x[j][i]||=x[j+1][i]
  for(let j=1;j<=filas;j++)x[j][i]||=x[j-1][i]
 }
 const mm=v=>+v.toFixed(3)
 return {y:y.map(mm),z:[mm(z0),mm(z1)],x:x.map(f=>f.map(mm))}
}
const completa=c=>c.x.every(f=>f.every(v=>v))
// Puertas delanteras del taxi (Decreto 101 de 1999 de Bogotá): recuadro de
// 30 × 25 cm con la empresa y, debajo, la leyenda «servicio público».
function tintaTaxi(clave){
 const {P,z,borde}=cercana(clave),zc=z(.27),w=.31,h=.26,y1=borde-.08
 const caja=medir(P,y1-h,y1,zc-w/2,zc+w/2,4,1)
 caja.uv=[8/384,1/441,184/384,149/441]
 const wl=.5,hl=.1,yl=y1-h-.02
 const leyenda=medir(P,yl-hl,yl,zc-wl/2,zc+wl/2,1,2)
 leyenda.uv=[192/384,55/441,380/384,95/441]
 return [caja,leyenda].filter(completa)
}
// Servicio especial (Decreto 431 de 2017): el nombre del servicio en letras
// verdes de al menos 15 cm en los costados, aquí debajo de las franjas.
function letreroServicio(clave){
 const {P,z,borde}=cercana(clave),[,,zd,zt]=indice[clave].ejes
 const largo=Math.min(1.75,.55*(zt-zd)),y1=borde-.36
 const c=medir(P,y1-.17,y1,z(.55)-largo/2,z(.55)+largo/2,1,6)
 c.uv=[0,.004,1,texturaServicio.corte-.004]
 return completa(c)?[c]:[]
}
// Patrulla (reglamento de imagen de la Policía de 2018): franja longitudinal
// verde de 20 a 27 cm y el letrero en la puerta delantera, bajo la franja.
function patrulla(clave){
 const {P,z,borde}=cercana(clave),z1=indice[clave].caja[1][2]
 const franja=medir(P,borde-.28,borde-.08,z(-.06),z1-.22,4,28)
 const letrero=medir(P,borde-.48,borde-.31,z(.36)-.45,z(.36)+.45,1,4)
 letrero.uv=[0,0,1,1]
 const d={franja,techo:[+tope(P,0,2,1,0,z(.45)).toFixed(3),+z(.45).toFixed(3)]}
 if(completa(letrero))d.letrero=letrero
 return d
}
// Buses del SITP (meta.bus): rutero frontal, rutero lateral y el letrero de
// los dos costados. Cuatro cuadriláteros planos 3 mm por fuera de la lámina,
// cada uno con su banda de la textura de la placa (texturaBus).
function rotulosBus(clave){
 const {rutero,ruteroLado,costado,costadoIzq}=indice[clave].bus,piezas=Object.values(hechos.get(clave+'|cerca').partes)
 const pos=[],nor=[],uv=[],tri=[],e=.003
 const cara=(p,n,u)=>{const b=pos.length/3;pos.push(...p.flat());for(let i=0;i<4;i++)nor.push(...n);uv.push(...u);tri.push(b,b+1,b+2,b,b+2,b+3)}
 // Lo más saliente de todas las piezas hacia el lado s del eje w (0 si no hay nada).
 const borde=(eu,ev,ew,u,v,s)=>Math.max(...piezas.map(g=>tope(g,eu,ev,ew,u,v,false,s)))
 // Banda de la textura; si el letrero es más angosto que la banda, solo su comienzo.
 const banda=(k,w,h)=>{const [v0,v1]=texturaBus[k],u1=Math.min(1,w/h*(v1-v0)*texturaBus.alto);return [0,v0,u1,v0,u1,v1,0,v1]}
 // Costado k (1 derecho): cada fila toma lo más saliente a lo largo del letrero,
 // medido cada 3 cm (las juntas de los paneles sobresalen unos milímetros) y
 // también en la fila del medio, para que el plano no corte la lámina.
 const lado=(k,x0,y0,y1,zc,w,u)=>{
  const n=Math.ceil(w/.03),fila=y=>Math.max(...Array.from({length:n+1},(_,i)=>borde(1,2,0,y,zc+(i/n-.5)*w,k)))
  const medio=fila((y0+y1)/2),x=y=>(Math.max(fila(y),medio)||x0)+e
  const a=zc+k*w/2,d=zc-k*w/2,xa=k*x(y0),xb=k*x(y1)
  cara([[xa,y0,a],[xa,y0,d],[xb,y1,d],[xb,y1,a]],[k,0,0],u)
 }
 // Rutero frontal por fuera del parabrisas (detrás, el vidrio lo apaga): cada
 // fila toma lo más saliente a lo ancho; en los bordes queda a 2-4 cm del vidrio curvo.
 {const [y,z,w,h]=rutero,y0=y-h/2,y1=y+h/2
  const f=yy=>{const m=[-.4,-.2,0,.2,.4].map(t=>borde(0,1,2,t*w,yy,-1)).filter(v=>v);return (m.length?-Math.max(...m):z)-e}
  // El vidrio también se curva en alto: si a media altura sale, todo avanza.
  const d=Math.max(0,(f(y0)+f(y1))/2-f(y)),za=f(y0)-d,zb=f(y1)-d
  cara([[w/2,y0,za],[-w/2,y0,za],[-w/2,y1,zb],[w/2,y1,zb]],[0,0,-1],banda('rutero',w,h))}
 // Rutero lateral junto a la puerta delantera, costado derecho.
 if(ruteroLado){const [y,z,w,h]=ruteroLado;lado(1,costado[4]+.01,y-h/2,y+h/2,z,w,banda('rutero',w,h))}
 // Nombre del sistema y número interno: proporción fija de la banda, centrado
 // en el rectángulo plano bajo las ventanas.
 for(const [k,[y0,y1,z0,z1,x]] of [[1,costado],[-1,costadoIzq]].filter(q=>q[1])){
  const p=1/((texturaBus.costado[1]-texturaBus.costado[0])*texturaBus.alto)
  let h=Math.min(.36,.8*(y1-y0)),w=p*h
  if(w>.9*Math.abs(z1-z0)){w=.9*Math.abs(z1-z0);h=w/p}
  const yc=(y0+y1)/2
  lado(k,Math.abs(x),yc-h/2,yc+h/2,(z0+z1)/2,w,banda('costado',w,h))
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(tri)
 return g
}
const cargar=async(clave,piezas=['chapa','luna'])=>{
 const meta=indice[clave],f=readFileSync(new URL(clave+'.bin',raiz)),c=f[0]===31&&f[1]===139?gunzipSync(f):f,b=await abrirMalla(c.buffer.slice(c.byteOffset,c.byteOffset+c.length),meta.cerca),partes={}
 for(const k of piezas)partes[k]=geometria(b,0,meta.cerca[k],meta.escala,k==='luna')
 hechos.set(clave+'|cerca',{partes,ancho:2*meta.ejes[0]+meta.anchoRueda+.12})
 return meta
}
// Modelos que usa la Policía en Bogotá, según el inventario del Distrito.
for(const clave of ['duster1','frontier','logan2','trafic'])if(indice[clave])(await cargar(clave)).patrulla=patrulla(clave)
for(const clave of ['h1','sprinter',...taxis]){
 const meta=indice[clave]
 if(!meta)continue
 await cargar(clave)
 const taxi=taxis.includes(clave)
 meta.tinta=taxi?tintaTaxi(clave):letreroServicio(clave)
 const g=taxi?placasTaxi(clave,texturaTaxi.corte):franjasEspecial(clave,[[.3,.14,0x1f7a3d],[.1,.05,0x8cc63f]])
 const valores=k=>Array.from(g.attributes[k].array,x=>+x.toFixed(5))
 meta.rotulo={p:valores('position'),n:valores('normal'),i:[...g.index.array]}
 if(taxi)meta.rotulo.uv=valores('uv')
 else meta.rotulo.c=valores('color')
}
// Sin color por vértice: van con la placa, no con la moldura (autosReales.js).
for(const [clave,meta] of Object.entries(indice))if(meta.bus){
 await cargar(clave,['chapa','luna','moldura','faro'])
 const g=rotulosBus(clave),valores=k=>Array.from(g.attributes[k].array,x=>+x.toFixed(5))
 meta.rotulo={p:valores('position'),n:valores('normal'),i:[...g.index.array],uv:valores('uv')}
}
writeFileSync(archivo,JSON.stringify(indice)+'\n')
