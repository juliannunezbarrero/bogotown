import {letrero} from './letrasTrazo.js'
// Usaquén, desde la calle 114 hasta la Plaza Fundacional. Coordenadas del
// inventario catastral y los ejes locales. Geometría y acabados originales.
const {PI,sin,cos,atan2,abs,min,max,hypot,ceil,floor,sqrt}=Math
const haciendaId=676571458, capillaId=1422634222, iglesiaId=911401794, alcaldiaId=1663870615
const muro=0xf1e7d3, hueso=0xd8c8a9, piedra=0xa59278, teja=0xbf8062
const hierro=0x302d2b, madera=0x55362a, rojo=0x754030, vidrio=0x536269
const ladrillo=0xd09b7c, oscuro=0x43342c
const pieles=[0xe8deca,0xe9d1a6,0xc7b692,0xe4c598,0xe7d8c2,0xc18e76,0xd6dacc,0xe7cebf]
const marcos=[0x6d4c37,0x385c51,0x813f36,0x505952,0x4e342a,0x274b50]
const locales=new Map([
 [1812539147,'WOK'],[1549658927,'COLO COFFEE'],[1960483944,'SPRITZ'],
 [1854596423,'CASA VIEJA'],[1070761084,'THE PUB'],[1205330013,'80 SILLAS'],
 [38707962,'OLIVETO'],[2057172422,'KOI'],[1793517436,'CAFÉ AMARTI'],
 [542168402,'TINAJA Y TIZÓN'],[1994804101,'BEIRUT'],[132308588,'JADE DECOR'],
 [1087646705,'PEDRO MANDINGA'],[2048982354,'JUAN VALDEZ CAFÉ'],[38006411,'ABASTO'],
 [926494463,'LA BIFERÍA'],[2126904681,'BOGOTÁ BEER COMPANY']
])
const hitos=['HACIENDA SANTA BÁRBARA','CENTRO COMERCIAL','ENTRADA A','ENTRADA D','CINE COLOMBIA',
 'ALCALDÍA LOCAL DE USAQUÉN','PARROQUIA SANTA BÁRBARA','PLAZA FUNDACIONAL DE USAQUÉN',
 'MERCADO DE PULGAS','CALLE 117','CALLE 118','CALLE 119','CARRERA 6','CARRERA 6A',
 ...locales.values()]
const indice=new Map(hitos.map((nombre,i)=>[nombre,i]))
const azar=(a,b=0)=>((Math.imul(a+129103,1597334677)^Math.imul(b+683,3812015801))>>>0)/4294967296
const mezclar=(a,b,t)=>a+(b-a)*t
const tono=(rgb,t)=>{
 const f=s=>max(0,min(255,round(((rgb>>s)&255)*t)))
 return (f(16)<<16)|(f(8)<<8)|f(0)
}
const round=Math.round

function* textura(T,size,pintar){
 const data=new Uint8Array(size*size*4)
 for(let j=0;j<size;j++){
  for(let i=0;i<size;i++){
   const a=(j*size+i)*4,q=pintar(i,j)
   data[a]=q>>16;data[a+1]=q>>8;data[a+2]=q;data[a+3]=255
  }
  if(j%16===15&&j+1<size)yield
 }
 const tex=new T.DataTexture(data,size,size)
 tex.colorSpace=T.SRGBColorSpace
 tex.wrapS=tex.wrapT=T.RepeatWrapping
 tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter
 tex.generateMipmaps=true;tex.anisotropy=4;tex.needsUpdate=true
 return tex
}

function* crearMateriales(T,mats){
 const nuevos={}
 const material=(map,opciones={})=>new T.MeshPhongMaterial({map,vertexColors:true,specular:0x201c18,shininess:11,...opciones})
 nuevos.adoquinUsaquen=material(yield* textura(T,128,(x,y)=>{
  const fila=y>>4,xx=(x+(fila%2)*16)%128,col=xx>>5
  const u=xx%32,v=y%16,arista=min(u,31-u,v,15-v)
  const gris=azar(col,fila)
  const base=arista===0||arista===1&&(u<2||v<2)?0x726860:arista===1?0xaaa299:
   [0xbcb5ad,0xb1aca7,0xc1bab4,0xaaa5a0,0xc7bdb2][floor(gris*5)]
  return tono(base,.96+azar(x,y)*.079)
 }))
 yield
 nuevos.tejaUsaquen=material(yield* textura(T,128,(x,y)=>{
  const canal=(x%16)/16, hilada=y>>5, remate=y%32
  const curva=.77+.29*sin(PI*canal)+.12*cos((canal-.24)*2*PI)
  return tono(0xc38a6c,curva*(remate===0?.64:remate<3?1.13:1)*(1+.17*(azar(x>>4,hilada)-.5)+.05*(azar(x,y)-.5)))
 }))
 yield
 nuevos.maderaUsaquen=material(yield* textura(T,64,(x,y)=>{
  const tabla=x>>4,l=x%16
  return tono(0xae987e,l===0?.53:.89+azar(tabla)*.23+.053*sin(x*1.76+sin(y*.11)*1.25)+.057*(azar(x,y)-.5))
 }))
 nuevos.aguaUsaquen=material(null,{color:0x8caaa4,specular:0xaac0ba,shininess:74})
 if(typeof document==='undefined'){Object.assign(mats,nuevos);return}
 yield
 const atlas=document.createElement('canvas')
 atlas.width=2048;atlas.height=1024
 const g=atlas.getContext('2d')
 if(!g){Object.assign(mats,nuevos);return}
 g.scale(2,2)
 g.textAlign='center';g.textBaseline='middle'
 for(let i=0;i<hitos.length;i++){
  const x=i%4*256+128,y=floor(i/4)*64+32
  g.fillStyle=i===0||i===1?'#321d12':i===2||i===3?'#fff3e4':'#f1e0bf'
  const fuente=i===0||i===1||i===5||i===6||i===7?'Georgia':'Arial'
  g.font='bold '+(i===0?23:i===1?19:i===4?25:22)+'px '+fuente
  letrero(g,hitos[i],x,y,238)
  if(i%8===7&&i+1<hitos.length)yield
 }
 const map=new T.CanvasTexture(atlas)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 nuevos.letrerosUsaquen=material(map,{alphaTest:.37,emissive:0x221c14})
 Object.assign(mats,nuevos)
}
// Los sectores cercanos pueden preparar los mismos acabados entrelazados.
// Compartir el avance y publicar los materiales juntos al completar el atlas.
const materialesPendientes=new WeakMap()
function* prepararMateriales(T,mats){
 if(mats.adoquinUsaquen)return
 let pasos=materialesPendientes.get(mats)
 if(!pasos){
  pasos=crearMateriales(T,mats)
  materialesPendientes.set(mats,pasos)
 }
 try{
  while(!pasos.next().done)yield
 }catch(error){
  materialesPendientes.delete(mats)
  throw error
 }
 materialesPendientes.delete(mats)
}
export function materialesUsaquen(T,mats){
 for(const _ of prepararMateriales(T,mats)){}
}

// s recorre el muro desde A a B. d es positivo hacia la calle.
function marco(A,B){
 const [x,z]=A,u=B[0]-x,v=B[1]-z,L=hypot(u,v)
 return {L,x,z,u:u/L,v:v/L,p:(s,y,d=0)=>[x+(s*u+d*v)/L,y,z+(s*v-d*u)/L]}
}
function rect(F,a,e,g,h){
 return [F.p(a,0,g),F.p(e,0,g),F.p(e,0,h),F.p(a,0,h)].map(([x,,z])=>[x,z])
}
const signed=ring=>ring.reduce((s,[x,z],i)=>{const [u,v]=ring[(i+1)%ring.length];return s+x*v-z*u},0)
const ccw=ring=>signed(ring)>0?ring:ring.slice().reverse()
function cara(b,F,a,e,y,h,d,c,m='solid',rep=2.1){
 if(e-a<.001||h-y<.001)return
 b.face(m,[F.p(a,y,d),F.p(a,h,d),F.p(e,h,d),F.p(e,y,d)],c,[a/rep,y/rep,a/rep,h/rep,e/rep,h/rep,e/rep,y/rep])
}
function caja(b,F,a,e,y,h,d,g,c,m='solid'){
 if(e<=a||h<=y||g<=d)return
 const A=F.p(a,y,g),B=F.p(a,h,g),C=F.p(e,h,g),D=F.p(e,y,g)
 const E=F.p(a,y,d),G=F.p(a,h,d),H=F.p(e,h,d),I=F.p(e,y,d)
 const uv=[0,0,0,(h-y)/1.35,(e-a)/1.35,(h-y)/1.35,(e-a)/1.35,0]
 b.face(m,[A,B,C,D],c,uv);b.face(m,[I,H,G,E],c,uv)
 b.face(m,[E,G,B,A],c);b.face(m,[D,C,H,I],c)
 b.face(m,[B,G,H,C],c);b.face(m,[E,A,D,I],c)
}
function rotulo(b,mats,F,s,y,w,h,d,nombre,color,placa=true){
 if(placa){
  // Placa ligeramente hundida con un canto de piedra. El marco queda fuera
  // del área impresa y conserva despejados los vanos de entrada.
  caja(b,F,s-w/2-.065,s+w/2+.065,y-h/2-.065,y+h/2+.065,d-.105,d-.004,color,'cement')
  caja(b,F,s-w/2,s+w/2,y-h/2,y+h/2,d-.06,d,tono(color,.79),'cement')
  const t=min(.045,h*.095),franja=(a,e,bajo,alto)=>caja(b,F,a,e,bajo,alto,d+.002,d+.046,tono(color,1.22),'cement')
  franja(s-w/2-.045,s+w/2+.045,y-h/2-.045,y-h/2-.045+t)
  franja(s-w/2-.045,s+w/2+.045,y+h/2+.045-t,y+h/2+.045)
  franja(s-w/2-.045,s-w/2-.045+t,y-h/2,y+h/2)
  franja(s+w/2+.045-t,s+w/2+.045,y-h/2,y+h/2)
 }
 const i=indice.get(nombre)
 if(!mats.letrerosUsaquen||i===undefined)return
 const a=(i%4)*.25,e=a+.25,t=1-floor(i/4)*.125,f=t-.125
 b.face('letrerosUsaquen',[
  F.p(s-w/2,y-h/2,d+.004),F.p(s-w/2,y+h/2,d+.004),
  F.p(s+w/2,y+h/2,d+.004),F.p(s+w/2,y-h/2,d+.004)
 ],0xffffff,[e,f,e,t,a,t,a,f])
}
function superficie(T,b,ring,h,c,m='solid',rep=3){
 const pts=ccw(ring),p=pts.map(([x,z])=>[x,typeof h==='function'?h(x,z):h,z])
 for(const [i,j,k] of T.ShapeUtils.triangulateShape(pts.map(q=>new T.Vector2(...q)),[])){
  const a=[p[k],p[j],p[i]],uv=a.flatMap(([x,,z])=>[x/rep,z/rep])
  b.face(m,a,c,uv)
 }
}
function bloque(T,b,ring,y,h,color,m='solid',fondo=0xe1d5c2){
 const r=ccw(ring)
 for(let i=0;i<r.length;i++){
  const F=marco(r[i],r[(i+1)%r.length])
  if(F.L>.015)cara(b,F,0,F.L,y,h,0,color,m)
 }
 superficie(T,b,r,h,fondo)
}
function techoRecto(b,F,a,e,d,g,y,h,c=teja){
 const s=(d+g)/2,ancho=Math.hypot(s-d,h)
 b.face('tejaUsaquen',[F.p(a,y,g),F.p(a,y+h,s),F.p(e,y+h,s),F.p(e,y,g)],c,
   [0,0,0,ancho/1.18,(e-a)/1.85,ancho/1.18,(e-a)/1.85,0])
 b.face('tejaUsaquen',[F.p(e,y,d),F.p(e,y+h,s),F.p(a,y+h,s),F.p(a,y,d)],tono(c,.93),
   [0,0,0,ancho/1.18,(e-a)/1.85,ancho/1.18,(e-a)/1.85,0])
 b.face('solid',[F.p(a,y,d),F.p(a,y+h,s),F.p(a,y,g)],hueso)
 b.face('solid',[F.p(e,y,g),F.p(e,y+h,s),F.p(e,y,d)],hueso)
 caja(b,F,a,e,y-.12,y-.012,g-.18,g,madera,'maderaUsaquen')
 caja(b,F,a,e,y-.12,y-.012,d,d+.18,madera,'maderaUsaquen')
}
function ventana(b,F,s,y,w,h,d,color,det,barrotes=false,puerta=false){
 const a=s-w*.5,e=s+w*.5,j=puerta?.105:.086,y2=y+h
 caja(b,F,a-.07,e+.07,y-.045,y2+.07,d-.009,d+.035,tono(color,.74))
 cara(b,F,a+j,e-j,y+j,y2-j,d+.042,puerta?tono(color,.63):vidrio,puerta?'maderaUsaquen':'solid')
 if(!det)return
 const m='maderaUsaquen',t=puerta?.059:.044
 for(const [x,X] of [[a,a+j],[s-t,s+t],[e-j,e]])
  caja(b,F,x,X,y,y2,d+.041,d+.088,color,m)
 caja(b,F,a,e,y,y+j,d+.041,d+.088,color,m)
 caja(b,F,a,e,y2-j,y2,d+.041,d+.088,color,m)
 caja(b,F,a,e,y+h*.59,y+h*.59+t,d+.041,d+.088,color,m)
 if(!puerta)caja(b,F,a-.12,e+.12,y-.105,y-.034,d+.018,d+.19,piedra,'cement')
 else caja(b,F,s+.11,s+.137,y+.9,y+.995,d+.086,d+.13,0xa68e66)
 if(barrotes){
  for(let x=a+.13;x<e-.08;x+=.18)caja(b,F,x,x+.022,y+.02,y2,d+.11,d+.15,hierro)
  caja(b,F,a,e,y+h*.39,y+h*.39+.025,d+.111,d+.155,hierro)
 }
}
function arco(b,F,s,y,w,h,d,color,fondo,det=true){
 const r=w*.5,imposta=y+h-r,N=det?12:7,borde=min(.28,w*.14)
 cara(b,F,s-r,s+r,y,imposta,d+.012,fondo)
 caja(b,F,s-r-borde,s-r,y,imposta,d,d+.09,color,'cement')
 caja(b,F,s+r,s+r+borde,y,imposta,d,d+.09,color,'cement')
 for(let i=0;i<N;i++){
  const a=i*PI/N,e=(i+1)*PI/N
  const A=F.p(s+r*cos(a),imposta+r*sin(a),d+.013),B=F.p(s+r*cos(e),imposta+r*sin(e),d+.013)
  b.face('solid',[F.p(s,imposta,d+.013),A,B],fondo)
  const R=r+borde
  b.face('cement',[A,F.p(s+R*cos(a),imposta+R*sin(a),d+.042),
    F.p(s+R*cos(e),imposta+R*sin(e),d+.042),B],tono(color,i%2?.96:1.04))
 }
}
function cilindro(b,F,s,d,y,h,r,R,c,m='solid',N=12,tapa=true){
 for(let i=0;i<N;i++){
  const a=PI*2*i/N,e=PI*2*(i+1)/N
  const p=F.p(s+r*cos(a),y,d+r*sin(a)),q=F.p(s+r*cos(e),y,d+r*sin(e))
  const P=F.p(s+R*cos(a),h,d+R*sin(a)),Q=F.p(s+R*cos(e),h,d+R*sin(e))
  b.face(m,[p,q,Q,P],c,[i/N,0,(i+1)/N,0,(i+1)/N,1,i/N,1])
  if(tapa&&R>.001)b.face(m,[F.p(s,h,d),P,Q],c)
 }
}
function baranda(b,F,a,e,y,d,color=madera,det=true){
 caja(b,F,a,e,y-.065,y+.026,d-.035,d+.057,color,'maderaUsaquen')
 caja(b,F,a,e,y+.81,y+.907,d-.071,d+.077,color,'maderaUsaquen')
 const n=ceil((e-a)/(det?.24:.52))
 for(let i=0;i<=n;i++){
  const s=mezclar(a,e,i/n),w=i===0||i===n?.06:.022
  caja(b,F,s-w,s+w,y,y+.84,d-w,d+w,color)
 }
}
function balcon(b,F,s,y,w,d,color,det){
 const a=s-w/2,e=s+w/2
 caja(b,F,a,e,y-.15,y,d-.08,d+.65,color,'maderaUsaquen')
 baranda(b,F,a,e,y,d+.65,color,det)
 if(det)for(const q of [a+.1,e-.1]){
  caja(b,F,q-.06,q+.06,y,y+.90,d,d+.69,color,'maderaUsaquen')
  caja(b,F,q-.09,q+.09,y-.35,y-.15,d,d+.46,color,'maderaUsaquen')
 }
}
function farol(b,F,s,y,d,alto=3.5){
 const h=y+alto
 cilindro(b,F,s,d,y,y+.14,.145,.13,hierro,'solid',7)
 cilindro(b,F,s,d,y+.12,y+.58,.079,.042,hierro,'solid',7)
 cilindro(b,F,s,d,y+.54,h-.53,.041,.034,hierro,'solid',7,false)
 caja(b,F,s-.13,s+.13,h-.565,h-.52,d-.13,d+.13,hierro)
 caja(b,F,s-.105,s+.105,h-.52,h-.18,d-.105,d+.105,0xe6dfb7)
 caja(b,F,s-.14,s+.14,h-.18,h-.135,d-.14,d+.14,hierro)
 cilindro(b,F,s,d,h-.135,h-.015,.195,.026,hierro,'solid',4)
 for(const x of [-.115,.115])for(const z of [-.115,.115])
  caja(b,F,s+x-.012,s+x+.012,h-.54,h-.16,d+z-.012,d+z+.012,hierro)
}
function aplique(b,F,s,y,d){
 caja(b,F,s-.14,s+.14,y-.052,y+.014,d-.07,d+.25,hierro)
 caja(b,F,s-.087,s+.087,y-.33,y-.052,d+.009,d+.181,0xded1aa)
 caja(b,F,s-.117,s+.117,y-.352,y-.32,d-.02,d+.21,hierro)
}
function maceta(b,F,s,d,y,r,c=0xa7573b,flor=false){
 cilindro(b,F,s,d,y,y+r*1.12,r*.61,r*.93,c,'solid',7,false)
 cilindro(b,F,s,d,y+r*1.12,y+r*1.24,r*.93,r,c,'solid',7,false)
 cilindro(b,F,s,d,y+r*1.24,y+r*2.02,r*.64,r*.86,0x526642,'solid',7)
 if(flor)for(let i=0;i<4;i++){
  const a=i*PI/2,col=[0xaa5355,0xcf6981,0xdab9a5,0xb65c76][i]
  cilindro(b,F,s+cos(a)*r*.52,d+sin(a)*r*.52,y+r*1.73,y+r*2.14,.08,.16,col,'solid',5)
 }
}
function reloj(b,F,s,y,r,d,claro=true){
 const N=20
 for(let i=0;i<N;i++){
  const a=2*PI*i/N,e=2*PI*(i+1)/N
  const P=(g,R,des)=>F.p(s+R*cos(g),y+R*sin(g),d+des)
  b.face('solid',[F.p(s,y,d+.01),P(a,r,.01),P(e,r,.01)],claro?0xf2eee1:0x514d45)
  b.face('solid',[P(a,r,.021),P(a,r*1.08,.021),P(e,r*1.08,.021),P(e,r,.021)],claro?0x4b4940:0xc6ab83)
 }
 // Agujas a las diez y ocho, y marcas de los cuartos.
 for(const [ang,L,w] of [[2.6,.57,.038],[.72,.76,.025],[PI*.5,.9,.023],[0,.9,.023],[PI,.9,.023],[PI*1.5,.9,.023]]){
  const A=L>.8?.81:0, a=F.p(s+r*A*cos(ang),y+r*A*sin(ang),d+.042)
  const e=F.p(s+r*L*cos(ang),y+r*L*sin(ang),d+.042)
  const q=([x,h,z],k)=>[x-F.u*sin(ang)*w*k,h+cos(ang)*w*k,z-F.v*sin(ang)*w*k]
  b.face('solid',[q(a,-1),q(e,-1),q(e,1),q(a,1)],claro?0x382e26:0xeee1c4)
 }
}

const fachada=marco([1114.65,-2581.15],[1108.26,-2644.35])
const alas=[[0,31.8,-10.15,0,7.1],[36.35,63.52,-10.15,0,3.72],
 [35.8,62.7,-38.8,-29.3,6.15],[55.7,62.7,-29.3,-10.15,3.52]]
const moderna=[
 [[1138.4,-2529.4],[1142.8,-2549.3],[1165.5,-2553.0],[1178.3,-2541.6],
  [1194.2,-2544.3],[1206.0,-2556.7],[1217.1,-2553.6],[1227.6,-2492.5],
  [1195.9,-2501.2],[1189.6,-2500.2],[1188.4,-2502.8],[1143.4,-2498.2]],
 [[1185.0,-2588.2],[1198.0,-2589.8],[1202.5,-2556.0],[1167.0,-2549.2],
  [1152.8,-2575.1],[1142.3,-2574.3],[1140.4,-2584.7]],
 [[1216.9,-2553.4],[1207.2,-2606.0],[1245.8,-2598.2],[1275.9,-2603.4],
  [1283.6,-2596.4],[1288.4,-2597.3],[1304.0,-2505.0],[1227.6,-2492.5]],
 [[1207.2,-2606.0],[1204.0,-2613.0],[1203.6,-2617.7],[1205.1,-2624.6],
  [1209.2,-2630.7],[1217.3,-2635.5],[1224.6,-2636.2],[1232.0,-2634.0],
  [1237.3,-2629.9],[1241.2,-2623.2],[1245.8,-2598.2],[1207.4,-2595.8]]
]
const fuenteHacienda=[1140.5,-2618.0]
function circular(x,z,r,N=12){
 return Array.from({length:N},(_,i)=>[x+r*cos(2*PI*i/N),z+r*sin(2*PI*i/N)])
}
export function huellaHacienda(id){
 if(id!==haciendaId)return null
 const patios=alas.map(([a,e,d,g])=>rect(fachada,a,e,d,g))
 return [...patios,...moderna,circular(...fuenteHacienda,1.9)]
}

function* alaHacienda(T,b,F,a,e,d,g,h,nivel){
 const det=nivel===2,doble=h>4.2
 const r=rect(F,a,e,d,g)
 bloque(T,b,r,-.72,h,muro,'solid',muro)
 for(const [A,B] of [[r[0],r[1]],[r[2],r[3]]]){
  const E=marco(A,B),L=E.L
  // La galería exterior se apoya en piedra y en canes de madera.
  cara(b,E,0,L,-.41,.64,.021,0xaf9d82,'cement')
  if(!nivel)continue
  const n=ceil(L/5.55)
  for(let i=0;i<n;i++){
   const s=(i+.5)*L/n
   const puerta=!doble&&i%3===1||E===F
   ventana(b,E,s,puerta?.15:.75,puerta?1.39:1.53,puerta?2.36:1.58,.023,rojo,det,true,puerta)
   if(doble){
    ventana(b,E,s,h-2.77,1.38,2.09,.026,rojo,det,false,true)
    balcon(b,E,s,h-2.815,1.91,.035,madera,det)
   }
   if(det&&i%2===0)aplique(b,E,s+min(1.58,L/n*.38),2.91,.05)
   if(det)yield
  }
  caja(b,E,0,L,.65,.725,.008,.069,0xbaa88a,'cement')
  if(det)for(let s=.7,i=0;s<L-.4;s+=.87){
    caja(b,E,s-.055,s+.055,h-.19,h+.014,-.08,.58,madera,'maderaUsaquen')
    if(++i%20===0)yield
  }
  yield
 }
 techoRecto(b,F,a-.38,e+.38,d-.53,g+.67,h+.025,doble?2.22:1.6)
}

function portonHacienda(T,b,mats,nivel){
 const F=fachada,s=34.075,a=31.8,e=36.35,d=.41,h=4.92,det=nivel===2
 for(const q of [a,e]) {
  caja(b,F,q-.42,q+.42,.15,4.06,-.33,d+.19,0xb7a283,'cement')
  caja(b,F,q-.52,q+.52,.15,.49,-.46,d+.25,piedra,'cement')
  caja(b,F,q-.54,q+.54,3.88,4.15,-.39,d+.24,hueso,'cement')
  if(det)for(let y=.66;y<3.75;y+=.48)cara(b,F,q-.41,q+.41,y,y+.027,d+.192,0x8c7862)
 }
 caja(b,F,a-.46,e+.46,3.56,4.12,-.29,d+.25,0xb8a787,'cement')
 caja(b,F,a-.56,e+.56,4.12,h,-.4,d+.18,0xe5d8bb,'cement')
 caja(b,F,a-.72,e+.72,h,h+.22,-.46,d+.31,0xded2b8,'cement')
 caja(b,F,a-.35,e+.35,h+.22,h+.3,-.32,d+.15,hueso,'cement')
 // Fajas labradas del dintel y capiteles de los machones, con relieve fino.
 for(const y of [4.03,4.17,4.93,5.13])
  caja(b,F,a-.69,e+.69,y,y+.055,-.48,d+.35,y===4.17||y===5.13?0xf0e4cd:0xb8a586,'cement')
 for(const q of [a-.44,e+.44]){
  caja(b,F,q-.38,q+.38,.48,.65,-.47,d+.31,0xd4c4a5,'cement')
  caja(b,F,q-.49,q+.49,3.83,3.94,-.47,d+.31,0xe0d0b2,'cement')
  caja(b,F,q-.34,q+.34,3.92,4.06,-.52,d+.35,0xb8a586,'cement')
 }
 // Una clave de piedra discreta centra el acceso sin cerrar el paso.
 caja(b,F,s-.13,s+.13,3.56,3.82,-.51,d+.34,0xd3c2a2,'cement')
 caja(b,F,s-.075,s+.075,3.59,3.77,-.531,d+.36,0x927858,'cement')
 for(let k=0;k<2;k++)rotulo(b,mats,F,s,4.36+k*.32,k?4.8:2.85,k?.76:.55,d+.213,hitos[1-k],hueso,false)
 if(det){
  rotulo(b,mats,F,s,3.28,1.86,.27,.125,'ENTRADA A',0x7d3226)
  for(const q of [a-.6,e+.65])aplique(b,F,q,3.31,.06)
  for(const q of [a+.42,e-.42])caja(b,F,q-.2,q+.2,.16,3.53,-.65,-.42,rojo,'maderaUsaquen')
 }
 for(let k=0;k<5;k++){
  const z=-(k+1)*1.66
  caja(b,F,a+.08,e-.08,3.34,3.52,z,z+.18,oscuro,'maderaUsaquen')
 }
 for(const q of [a+.04,e-.04])caja(b,F,q-.11,q+.11,.16,3.36,-10.15,-.33,muro)
 // El espacio bajo el dintel permanece libre desde la carrera hasta el patio.
 if(nivel)caja(b,F,a+.39,e-.39,.12,.236,-10.72,d+.67,0xaf9d89,'adoquinUsaquen')
}

function* frenteModerno(b,F,h,nivel,clave){
 const L=F.L,det=nivel===2
 cara(b,F,0,L,-.76,h,0,ladrillo,'brick',3.1)
 if(L<3)return
 cara(b,F,0,L,-.31,.53,.012,0x9e8c77,'cement')
 caja(b,F,0,L,h-.37,h-.1,.004,.25,0x9d684d,'brick')
 if(!nivel)return
 const n=max(1,floor(L/4.85)),paso=L/n
 for(let i=0;i<n;i++){
  const a=i*paso,e=(i+1)*paso,s=(a+e)*.5,w=min(paso-.68,3.2)
  if(w<.67)continue
  caja(b,F,a+.032,a+.203,.24,h-.46,0,.158,0xad7557,'brick')
  const vano=(y,h,d,ancho)=>{
   caja(b,F,s-ancho/2-.11,s+ancho/2+.11,y-.105,y+h+.105,d-.04,d+.031,0x866458,'cement')
   cara(b,F,s-ancho/2,s+ancho/2,y,y+h,d+.038,vidrio,'glass')
   if(det){
    for(const q of [-1,0,1])caja(b,F,s+q*ancho/2-.038,s+q*ancho/2+.038,y,y+h,d+.038,d+.066,0x483c35)
    caja(b,F,s-ancho/2,s+ancho/2,y+h*.32,y+h*.32+.043,d+.037,d+.065,0x7b6a57)
   }
  }
  if(clave===3)arco(b,F,s,1.08,w,3.17,.033,0xb3977b,oscuro,det)
  else if(i%3!==2) vano(.33,2.66,.009,w)
  if(h>8&&i%4!==3) vano(h-4.62,2.45,.012,w)
  if(det&&h>7.8){
   // Tramado de la sobreventana, hiladas voladas y vierteaguas.
   caja(b,F,a+.21,e-.08,3.81,3.94,.01,.23,0xae7657,'brick')
   caja(b,F,a+.21,e-.08,h-.78,h-.68,.01,.31,0xba896b,'cement')
   if(i%4!==3){
    caja(b,F,s-w/2-.15,s+w/2+.15,h-4.84,h-4.71,.01,.24,0xb49780,'cement')
    for(const m of [-.25,.25])caja(b,F,s+m*w-.022,s+m*w+.022,h-4.62,h-2.17,.071,.095,0x423932)
   }
  }
  if(det&&h>7.8&&i%3!==1)caja(b,F,a+.24,e-.27,3.55,3.74,.014,.36,hueso,'cement')
  if(i%4===3)yield
 }
}
function* moderno(T,b,nivel,ring,altura,clave){
 const r=ccw(ring)
 for(let i=0;i<r.length;i++){
  const F=marco(r[i],r[(i+1)%r.length])
  if(F.L>.1){
   yield* frenteModerno(b,F,altura,nivel,clave)
   if(F.L>=3)yield
  }
 }
 superficie(T,b,r,altura,0xa99483,'cement')
 if(clave===3){
  const [x,z]=[1222.3,-2621.0],F=marco([x,z],[x+1,z])
  cilindro(b,F,0,0,altura,altura+.55,13,12.6,0xa26a4f,'brick',20)
  cilindro(b,F,0,0,altura+.55,altura+1.82,10.8,8.8,0xb7c1b9,'solid',18)
  cilindro(b,F,0,0,altura+1.82,altura+2.48,8.8,2.6,0xaebbb6,'solid',18)
 }else if(nivel){
  const [x,z]=clave===0?[1174,-2525]:clave===1?[1175,-2568]:[1260,-2554]
  const F=marco([x,z],[x+1,z])
  caja(b,F,-3.6,3.6,altura,altura+.84,-2.8,2.8,0x9e8a77,'cement')
  if(nivel===2)caja(b,F,-3.35,3.35,altura+.74,altura+1.09,-2.55,2.55,0x7c8480)
 }
}

function* accesoModerno(b,mats,nivel){
 // Alinear el reloj al paño real de la ampliación y salvar las
 // pilastras que antes atravesaban el dintel del vestíbulo.
 const F=marco([1241.6,-2494.79],[1227.6,-2492.5])
 const s=F.L*.5
 // Acceso D, escalinata, reloj y ventanales de la ampliación sobre la 114.
 caja(b,F,s-6.75,s+6.75,.1,10.95,-1.13,.46,0xbe8a68,'brick')
 caja(b,F,s-5.6,s+5.6,1,4.1,.45,.52,0x382f28)
 if(nivel){
  cara(b,F,s-4.45,s+4.45,1.18,3.92,.532,vidrio,'glass')
  for(const a of [-4.45,-2.2,0,2.2,4.45])
   caja(b,F,s+a-.05,s+a+.05,1.14,4.08,.534,.66,hierro)
  // Bastidor de aluminio, zócalo de granito y marquesina fina sobre el
  // vestíbulo. Los laterales mantienen libres las hojas y el ancho de acceso.
  for(const q of [-4.62,4.62]){
   caja(b,F,s+q-.13,s+q+.13,1.03,4.24,.39,.78,0x8c725f,'cement')
   caja(b,F,s+q-.18,s+q+.18,.88,1.08,.35,.93,0x514941,'cement')
  }
  caja(b,F,s-4.66,s+4.66,1.02,1.16,.534,.69,0x62564b,'cement')
  caja(b,F,s-5.35,s+5.35,4.12,4.28,.22,1.13,0x594c40,'cement')
  caja(b,F,s-5.52,s+5.52,4.28,4.47,.16,1.29,0x9c7b61,'cement')
  caja(b,F,s-5.38,s+5.38,4.20,4.235,.12,1.27,0xd7c1a4,'cement')
  for(const q of [-3.3,-1.1,1.1,3.3])
   caja(b,F,s+q-.018,s+q+.018,1.24,3.9,.668,.70,0xaab2ac,'glass')
  caja(b,F,s-5.68,s+5.68,4.06,4.29,.45,.93,hueso,'cement')
  rotulo(b,mats,F,s,4.88,4.36,.63,.64,'ENTRADA D',0x2e5872)
  yield
  for(const a of [-3,-1.5,0,1.5,3])ventana(b,F,s+a,5.29,1.17,1.48,.48,0x604c40,nivel===2)
  reloj(b,F,s,8.48,.96,.516)
 }
 for(let i=0;i<5;i++){
  const a=5.78+i*.26
  caja(b,F,s-a,s+a,.184,.98-i*.147,.36,.86+i*.59,i%2?0xb1a390:0xbdad98,'cement')
 }
 // El frente del cine mira hacia la Séptima. Con el orden opuesto el
 // letrero y las carteleras quedaban enterrados dentro del bloque.
 const cine=marco([1143.4,-2498.2],[1138.4,-2529.4])
 if(nivel){
  rotulo(b,mats,cine,cine.L-12.02,6.54,11.5,1.46,.40,'CINE COLOMBIA',0x393a34)
  for(let j=0;j<4;j++)
   caja(b,cine,cine.L-20.57-j*2.14,cine.L-19-j*2.14,3.04,9.02,.15,.45,[0x765f76,0xb36240,0x65786f,0x9a714f][j])
 }
}

function* casona(T,mats,b,nivel){
 for(const [a,e,d,g,h] of alas){
  yield* alaHacienda(T,b,fachada,a,e,d,g,h,nivel)
  yield
 }
 portonHacienda(T,b,mats,nivel)
 yield
 for(let i=0;i<moderna.length;i++){
  yield* moderno(T,b,nivel,moderna[i],[12.7,10.8,13.1,11.78][i],i)
  yield
 }
 yield* accesoModerno(b,mats,nivel)
}

// Remates y frentes visibles desde la plaza y las calles comerciales.
export function hacienda(T,mats,b,id,pisos,ring,nivel,frentes,diferir=false){
 if(id!==haciendaId&&id!==iglesiaId&&id!==capillaId&&id!==alcaldiaId&&!locales.has(id))return false
 const pasos=edificioUsaquen(T,mats,b,id,pisos,ring,nivel,frentes)
 if(diferir)return pasos
 for(const _ of pasos){}
 return true
}
function* edificioUsaquen(T,mats,b,id,pisos,ring,nivel,frentes){
 yield* prepararMateriales(T,mats)
 if(id===haciendaId){yield* casona(T,mats,b,nivel);return}
 const iglesia=id===iglesiaId,capilla=id===capillaId,alcaldia=id===alcaldiaId
 const r=ccw(ring),h=iglesia?9.5:capilla?5.3:alcaldia?7.9:max(4,min(4,pisos)*3.3+.6)
 const color=iglesia||capilla?muro:pieles[id%pieles.length]
 bloque(T,b,r,-1,h,color,'solid',teja)
 const lados=r.map((p,i)=>marco(p,r[(i+1)%r.length]))
 const calle=iglesia?0:alcaldia?1:frentes?.[0]??0
 const F=lados[calle]||lados[0],s=F.L/2
 if(iglesia||capilla){
  const w=min(F.L*.45,iglesia?6:3.2)
  techoRecto(b,F,s-w,s+w,iglesia?-27:-10,.4,h,iglesia?3.5:1.6)
  arco(b,F,s,.22,w*.79,h*.65,.09,piedra,madera)
  if(iglesia){
   for(const t of [s-w+1.35,s+w-1.35]){
    caja(b,F,t-1.55,t+1.55,0,14,-3.3,.3,muro)
    arco(b,F,t,10,1.5,2.9,.32,hueso,oscuro)
    techoRecto(b,F,t-1.8,t+1.8,-3.5,.55,14,1.95)
   }
   reloj(b,F,s,7.7,.93,.14)
   caja(b,F,s-.08,s+.08,12.84,14.9,-.04,.12,hierro)
   caja(b,F,s-.64,s+.64,14.1,14.25,-.04,.12,hierro)
  }
 }else if(nivel){
  const col=marcos[id%marcos.length]
  for(const f of lados){
   if(f.L<3)continue
   const n=ceil(f.L/4.7)
   for(let j=0;j<n;j++){
    const t=(j+.5)*f.L/n
    ventana(b,f,t,.3,min(2.2,f.L/n*.75),2.45,.03,col,nivel===2,false,true)
    for(let y=3.97;y+1.6<h;y+=3.3)ventana(b,f,t,y,1.38,1.56,.03,col,nivel===2,true)
    if(nivel===2&&j%2===1)yield
   }
   caja(b,f,0,f.L,h-.24,h+.05,-.28,.42,madera)
   if(f.L>5)rotulo(b,mats,f,f.L/2,3.2,min(5.6,f.L-.3),.74,.17,alcaldia?hitos[5]:locales.get(id),col)
   yield
  }
 }
}
export function pavimentoUsaquen(nombre,x,z){
 return x>1120&&x<1390&&z< -2645&&z> -2980&&/^(Calle 11[6-9]|Carrera [56])/.test(nombre)
}
export function* usaquen(T,mats,b,d,nivel,i,j){
 if(!nivel||i!==4||j!==-10)return
 yield* prepararMateriales(T,mats)
 const f=marco(fuenteHacienda,[1141.5,-2618])
 cilindro(b,f,0,0,.11,.68,1.88,1.94,piedra,'cement',24)
 cilindro(b,f,0,0,.68,.71,1.69,1.69,0x86b3be,'aguaUsaquen',24)
 cilindro(b,f,0,0,.71,1.58,.29,.17,hueso)
 for(const t of [-9,9])farol(b,f,t,.2,2)
 yield
}
