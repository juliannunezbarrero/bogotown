// Parqueaderos a cielo abierto hechos por programa (source/parqueaderos/generar.py): piso, cajones,
// topellantas, luminarias, aviso de tarifa y carros. Los muros, las rejas y la portería con su
// talanquera van en cerramientos.js; el robo, la gente y los que entran y salen, en parqueaderos.js.
import {celdasParqueo} from './lotesParqueoIndice.js'
import {cupo,registrarLote} from './cupos.js'
import {tools} from './parquesSalitre.js'
import {explanada} from './predioPolicia.js'
import {instanciarAutos} from './autosQuietos.js'
import {autoReal} from './autosReales.js'
import {R} from './nivelGrafico.js'
import {dentro} from './arbolesLibres.js'
const {sin,cos,floor,PI}=Math
// Sobre el concreto por defecto de la cuadra y por debajo de la suela de los carros.
const PISO=.2,RAYA=PISO+.022
// La textura de concreto es oscura y tira a café: dividir por su color medio deja el tono pedido.
const claro=(T,c)=>{const q=new T.Color(c);q.r/=.2008;q.g/=.1694;q.b/=.1155;return q}
const pisos={asfalto:['road','#b3b3b7'],concreto:['concreto','#86837b'],gravilla:['old','#a89d88']}
const modelos=['duster1','logan2','picanto3','swift','mazda3','corollacross','twingo','grandi10','hb20','sportage4','tucson','cx5','corsa','polo','symbol','ecosport','vitara','hilux8','prado150','dolphin','spin']
const colores=[0xe9e9e6,0xe9e9e6,0xd9dadb,0xa5a9ac,0xa5a9ac,0x5b6064,0x2a2c2f,0x2a2c2f,0x17181a,0x8e1f1f,0x27405f,0x6b5a45,0x7c1f27]
const azar=(x,z,k)=>{const h=sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return h-floor(h)}
const celdas={},cuposDe=new Map(),pedidas=new Map()
export function prepararCelda(id){
 if(!pedidas.has(id))pedidas.set(id,fetch('ciudad/parqueo/'+id+'.json?m='+celdasParqueo.get(id)).then(r=>{if(!r.ok)throw Error('Parqueaderos '+id);return r.json()}).then(lista=>{
  celdas[id]=lista
  for(const l of lista){
   // Cada modelo es otro dibujo por cuadra: un lote con surtido corto escoge de unos pocos (de tres en tres, hasta siete).
   const primero=floor(azar(...id.split('_'),8)*modelos.length),modelo=t=>l.surtido?modelos[(primero+3*floor(t*l.surtido))%modelos.length]:modelos[floor(t*modelos.length)]
   const cupos=l.cajones.map(([x,z,a])=>cupo(x,z,a,{ocupado:azar(x,z,1)<l.lleno,
    modelo:modelo(azar(x,z,2)),color:colores[floor(azar(x,z,3)*colores.length)]}))
   cuposDe.set(l.id,cupos);registrarLote({id:'lote.'+l.id,suelo:PISO,peatonal:[l.paso[0],l.paso[1]],cupos})
  }
 }).catch(e=>{pedidas.delete(id);console.warn(e)}))
 return pedidas.get(id)
}

// El lote es para los carros: ningún árbol sale entre los cajones.
export function arboladoOnce(id,d){
 if(celdas[id])d[3]=d[3].filter(([x,z])=>!celdas[id].some(l=>dentro(l.suelo,x,z)))
}

// Un solo tablero para todos: cuatro diseños en una textura.
const disenos=[['#1c3f94','#ffffff','#f4c430'],['#f1c21b','#1a1a1a','#1a1a1a'],['#f3f2ec','#17522f','#b3261e'],['#17522f','#ffffff','#f4c430']]
function tablero(T,mats){
 if(mats.avisosParqueo||typeof document==='undefined')return mats.avisosParqueo
 const c=document.createElement('canvas');c.width=1024;c.height=448
 const g=c.getContext('2d')
 disenos.forEach(([fondo,letra,acento],i)=>{
  g.save();g.translate(i*256,0)
  g.fillStyle=fondo;g.fillRect(0,0,256,448);g.strokeStyle=letra;g.lineWidth=6;g.strokeRect(9,9,238,430)
  g.textAlign='center';g.fillStyle=letra
  g.font='900 190px Arial, sans-serif';g.fillText('P',128,176)
  g.font='800 29px Arial, sans-serif';g.fillText('PARQUEADERO',128,216,226)
  g.fillStyle=acento;g.fillRect(24,232,208,5);g.fillStyle=letra
  g.font='700 27px Arial, sans-serif'
  g.textAlign='left';['CARROS','MOTOS','BICIS'].forEach((t,k)=>g.fillText(t,28,276+k*39))
  g.textAlign='right';['$ 180','$ 125','$ 10'].forEach((t,k)=>g.fillText(t,228,276+k*39))
  g.textAlign='center';g.font='600 21px Arial, sans-serif';g.fillText('Valor por minuto',128,388)
  g.fillStyle=acento;g.font='800 24px Arial, sans-serif';g.fillText('ABIERTO 24 HORAS',128,420,226)
  g.restore()
 })
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
 return mats.avisosParqueo=new T.MeshLambertMaterial({map:t,side:T.DoubleSide})
}
function aviso(k,mats,[x,z,a],serie){
 const {b,T}=k,m=tablero(T,mats),ux=cos(a),uz=sin(a),w=1.05,h=1.84,y=1.15
 for(const s of [-1,1])k.segment([x+ux*s*.4,z+uz*s*.4],0,[x+ux*s*.4,z+uz*s*.4],y+h,.035,'#3a3f42',true)
 b.box('solid','#3a3f42',x,y+h/2,z,w+.06,h+.06,.05,a)
 if(!m||!b.g)return
 // Dos caras iguales, una hacia la calle y otra hacia adentro.
 const p=[],uv=[],i=floor(serie*4)/4,y0=y
 for(const s of [-1,1]){
  const X=j=>x+ux*j*w/2*-s+sin(a)*.034*s,Z=j=>z+uz*j*w/2*-s-cos(a)*.034*s
  const q=[[-1,0],[1,0],[1,1],[-1,1]]
  for(const [j,v] of q){p.push(X(j),y0+v*h,Z(j));uv.push(i+(j+1)/8,v)}
 }
 const o=new T.BufferGeometry()
 o.setAttribute('position',new T.Float32BufferAttribute(p,3));o.setAttribute('uv',new T.Float32BufferAttribute(uv,2));o.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]);o.computeVertexNormals()
 const malla=new T.Mesh(o,m);malla.name='Aviso de parqueadero';b.g.add(malla)
}
// Carro visto a más de 400 m, donde mide unos diez píxeles: casco y cabina, veinte triángulos dentro del lote de color
// de la cuadra en vez de mil doscientos y un dibujo por modelo.
function carroLejano(b,altura,{x,z,a,modelo,color}){
 const {ancho,largo,alto,centroZ=0}=autoReal(modelo,false),c=cos(a),s=sin(a),y0=altura(x,z)+PISO
 const P=(u,v,y)=>{const X=x+c*u*ancho*.47-s*(v*largo/2+centroZ),Z=z+s*u*ancho*.47+c*(v*largo/2+centroZ);return [X,y0+y-altura(X,Z),Z]}
 const aro=(q,y,Q,Y,tinta)=>{for(let i=0;i<4;i++){const [u,v]=q[i],[U,V]=q[(i+1)%4],[m,n]=Q[(i+1)%4],[M,N]=Q[i];b.face('solid',[P(U,V,y),P(u,v,y),P(M,N,Y),P(m,n,Y)],tinta)}}
 const tapa=(q,y,tinta)=>b.face('solid',q.map(([u,v])=>P(u,v,y)).reverse(),tinta)
 const casco=[[-1,-1],[1,-1],[1,1],[-1,1]],pie=[[-.92,-.42],[.92,-.42],[.92,.86],[-.92,.86]],techo=[[-.76,-.12],[.76,-.12],[.76,.62],[-.76,.62]],h=alto*.6
 aro(casco,.18,casco,h,color);tapa(casco,h,color);aro(pie,h,techo,alto-.03,0x22282c);tapa(techo,alto-.03,color)
}
export function* dibujar(b,t,n,_d,altura,T,mats){
 // Con los alcances cortos la distancia media empieza donde aún se relevan los carros quietos: ahí siguen los de siempre.
 const autos=[],sueltos=n<2&&R.fino>R.parqueados+60
 for(const l of celdas[t.id]??[]){
  const k=tools(b,altura,T,n),[material,tono]=pisos[l.piso],serie=azar(...l.paso,7)
  if(material==='concreto')yield* explanada(k,l.suelo,PISO,claro(T,tono),'old')
  else yield* explanada(k,l.suelo,PISO,tono,material)
  // Entrada: la placa que cruza el andén hasta la calzada.
  const [px,pz,nx,nz,vano]=l.paso,[fx,fz]=l.entrada,D=(px-fx)*nx+(pz-fz)*nz-.62,R=(s,d)=>[px-nz*s+nx*d,pz+nx*s+nz*d]
  k.ground([R(-vano/2,.1),R(vano/2,.1),R(vano/2+.4,-D),R(-vano/2-.4,-D)],PISO-.004,claro(T,'#7d7a73'),'old',true)
  yield
  if(n===2){
   let c=0
   for(const [x,z,X,Z] of l.lineas){k.strip([x,z],[X,Z],.1,RAYA,l.raya,'solid',true);if(++c%12===0)yield}
   for(const [x,z,a] of l.topes)k.box([x,z],altura(x,z)+PISO,1.6,.11,.16,azar(x,z,4)<.7?'#cdb04a':'#a9a69c',a)
   yield
   // Flecha de entrada.
   const [x,z,a]=l.flecha,F=(s,d)=>[x+cos(a)*s+sin(a)*d,z+sin(a)*s-cos(a)*d]
   k.ground([F(-.09,-1.1),F(.09,-1.1),F(.09,.3),F(-.09,.3)],RAYA,l.raya,'solid',true)
   k.ground([F(-.38,.3),F(.38,.3),F(0,1.2)],RAYA,l.raya,'solid',true)
   // Parches de asfalto más nuevo.
   if(l.piso==='asfalto')for(let i=0;i<3;i++){
    const q=l.cajones[floor(azar(px,pz,20+i)*l.cajones.length)],w=1.1+azar(px,i,5)*1.6,h=1+azar(pz,i,6)*2.2,[X,Z,A]=[q[0]-sin(q[2])*4.4,q[1]+cos(q[2])*4.4,q[2]]
    const G=(s,d)=>[X+cos(A)*s+sin(A)*d,Z+sin(A)*s-cos(A)*d]
    k.ground([G(-w/2,-h/2),G(w/2,-h/2),G(w/2,h/2),G(-w/2,h/2)],PISO+.012,'#7f7f84','road',true)
   }
   yield
  }
  if(n){
   for(const [x,z] of l.postes){
    k.segment([x,z],0,[x,z],6.2,.06,'#8d9392',true)
    const ux=px-x,uz=pz-z,r=Math.hypot(ux,uz)||1
    k.segment([x,z],6.15,[x+ux/r*1.1,z+uz/r*1.1],6.35,.035,'#8d9392',true)
    b.box('solid','#d9dcdb',x+ux/r*1.2,6.34,z+uz/r*1.2,.62,.09,.26,Math.atan2(uz,ux))
   }
   aviso(k,mats,l.aviso,serie)
   for(const q of cuposDe.get(l.id)){
    if(!q.ocupado||!autoReal(q.modelo,false))continue
    if(!sueltos)autos.push([q.x,q.z,q.a,PISO,q.modelo,q.color,0,q])
    else if(!q.fuera)carroLejano(b,altura,q)
   }
  }
  yield
 }
 if(autos.length)yield* instanciarAutos(b,T,mats,altura,autos,n,null,'Lote de parqueo')
}
