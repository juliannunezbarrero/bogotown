// Las siluetas conservan las huellas de Construcción y los accesos públicos
// se apoyan sobre los recorridos OSM. A partir del Catastro no se deduce
// dónde están las puertas de cada torre ni la distribución de los balcones.
import {propios as zonaC} from './salitreCDatos.js'
const arena=0xc9b8a3,concreto=0xbdc0b8,acero=0x636d72,negro=0x30383a
const verde=0x717f4b,vidrio=0x536875,blanco=0xe5e1d6
// Gran Estación (Alfiles, Esfera, puente y plaza) se dibuja en granEstacion.js.
const barrios=new Map()
const tonos={
 parque:{muro:0xb98b78,ventana:0x62727b,acento:0xcec4b3,ancho:2.95,balcon:3,tipo:1},
 refugio:{muro:0xbd8b73,ventana:0x536777,acento:0xc2b8aa,ancho:3.1,balcon:2,tipo:0},
 bariloche:{muro:0xad7c69,ventana:0x596573,acento:0xc8a282,ancho:2.7,balcon:3,tipo:2},
 almenares:{muro:0xb0836d,ventana:0x526875,acento:0xd0c5ad,ancho:3.25,balcon:4,tipo:0},
 cerrada:{muro:0xb48571,ventana:0x657782,acento:0xc2b8aa,ancho:3.0,balcon:4,tipo:2},
 ajedrez:{muro:0xc4a28a,ventana:0x6c777c,acento:0xd5ccba,ancho:3.4,balcon:3,tipo:1},
 ladrillo:{muro:0xbf8f76,ventana:0x656973,acento:0xcead96,ancho:2.55,balcon:5,tipo:0}
}
for(const [tono,ids] of Object.entries({
 bariloche:[2213189134,2213189135,2213189136],
 almenares:[2213193235,2213193236,2213193237,2213189126],
 cerrada:[2213189121,2213189122],
 ajedrez:[2213635585,2213635597,2213635600]
}))for(const id of ids)barrios.set(id,tonos[tono])


// Intersección de cada conjunto OSM con la huella oficial de Construcción.
// El perfil se comparte dentro de un conjunto para mantener el ritmo de sus
// torres. Los acabados de conjunto sin foto se aproximan con la gama local.
// Los conjuntos entre La Esperanza, la 68 y el canal San Francisco están en salitreD.js.
const conjuntos=[
 ["Almenares Parque Residencial",[2213189126,2213193235,2213193236,2213193237]],
 ["Arboleda del Salitre",[2213639680,2213639681,2213639682,2213639683]],
 ["Balcones del Salitre",[2209740330,2209740331,2209744394,2209744395]],
 ["Conjunto Monserrate",[2214086159]],
 ["Coral",[2213189124,2213189125]],
 ["Karanday",[2213635586,2213635587,2213635588,2213639689,2213639691]],
 ["Koala",[2214086160]],
 ["Loira",[2212726272,2212726273,2212726274,2212726275]],
 ["Loira Real",[2214082062,2214082063]],
 ["Louisiana",[2213635589,2213635591,2213635592,2213635593,2213635594,2213635595,2213635596,2214082060,2214082061]],
 ["Parque Barcelona",[2213639692,2213639693,2214086144,2214086145]],
 ["Parque Central Ciudad Salitre",[2213193225,2213193226,2213193227]],
 ["Parque Central Salitre",[2214086155]],
 ["Parque de Cadiz",[2214086150,2214086151,2214086153,2214086154]],
 ["Plaza del Sol",[2214086146,2214086147,2214086148,2214086149]],
 ["Plazuela de Toscana",[2213193238,2213639684,2213639685]],
 ["Puerto Madero",[2213185036,2213185037,2213189129]],
 ["Punta del Este",[2213189130,2213189131,2213189133]],
 ["Riberas del Paraná",[2213635597,2213635598,2213635600]],
 ["Salitre Alto",[2212730368,2212730369,2212730370,2213193228,2213193229,2213193230,2213193231,2213193232]],
 ["San Carlos de Bariloche",[2213189134,2213189135,2213189136]],
 ["San Sebastian de los Andes",[2213635585]],
 ["Santa Maria de la Esperanza",[2214086161]],
 ["Serrana",[2213189121,2213189122,2213189123]],
 ["Serranilla",[2212726276,2213189120]],
 ["Torres Del Obelisco",[2214082058,2214082059,2214086156,2214086157,2214086158]],
 ["Torres de Salitre Alto",[2212730371,2212730372,2212730373,2212730374,2212730375,2212730376]],
 ["Átika",[2212726277,2212726278,2212726279,2212726280]],
]
const paleta=Object.values(tonos)
const cercanos=new Set(barrios.keys())
for(const [nombre,ids] of conjuntos){
 const codigo=[...nombre].reduce((h,l)=>(h*31+l.codePointAt(0))>>>0,0)
 const tipo=paleta[codigo%paleta.length]
 const perfil={...tipo,muro:tipo.muro+((codigo%5)-2)*0x030202,ancho:tipo.ancho+((codigo%7)-3)*.08}
 for(const id of ids)if(!barrios.has(id))barrios.set(id,perfil)
}
// Los conjuntos del sur de La Esperanza, de la 68 a la Fiscalía, tienen su propio módulo.
for(const id of zonaC)barrios.delete(id)

const long=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1])
const giro=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0])
const onda=(id,i,j)=>((id%17)*13+i*11+j*7)%17
const mezcla=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]
const giroRect=(x,z,w,d,a)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([u,v])=>[
 x+(w*u*Math.cos(a)-d*v*Math.sin(a))*.5,z+(w*u*Math.sin(a)+d*v*Math.cos(a))*.5
])

export function sustituye(id,sector,n){
 // Los ids de la capa urbana son únicos por predio. Con el nivel distante
 // usamos las mallas reducidas habituales para las torres residenciales.
 return n>0&&barrios.has(id)
}
function area(ring){
 return ring.reduce((sum,[x,z],i)=>{
  const [u,v]=ring[(i+1)%ring.length]
  return sum+x*v-z*u
 },0)
}
function horario(ring){
 const r=ring.filter((p,i)=>long(p,ring[(i+1)%ring.length])>.025)
 return area(r)<0?r:r.reverse()
}
function centro(ring){
 return [0,1].map(k=>ring.reduce((s,p)=>s+p[k],0)/ring.length)
}
const uv=(w,h)=>[0,0,w,0,w,h,0,h]
function tapa(b,T,r,y,m,color,punto){
 const height=typeof y==='function'?y:()=>y
 const verts=r.map(([x,z])=>new T.Vector2(x,z))
 for(const tri of T.ShapeUtils.triangulateShape(verts,[])){
  const pts=tri.map(i=>r[i])
  if(area(pts)>0)pts.reverse()
  b.face(m,pts.map(p=>punto(p,height(...p))),color,pts.flatMap(([x,z])=>[x*.53,z*.53]))
 }
}
function modelo(b,ring,altura){
 const r=horario(ring)
 const base=altura(...centro(r))
 // ciudad.js aplica el MDT al terminar el sector. Aplomar plantas y
 // cubierta, manteniendo el zócalo asentado en el terreno que ya existe.
 const punto=([x,z],y)=>[x,y+(base-altura(x,z))*Math.min(1,Math.max(0,y/3.3)),z]
 function jamba(a,c){
  const L=long(a,c),u=(c[0]-a[0])/L,v=(c[1]-a[1])/L
  const P=(s,y,d=0)=>punto([a[0]+u*s-v*d,a[1]+v*s+u*d],y)
  const pa=(m,color,x,y,w,h,d=0)=>b.face(m,[P(x,y,d),P(x+w,y,d),P(x+w,y+h,d),P(x,y+h,d)],color,uv(w*.53,h*.53))
  const caja=(m,color,x,y,w,h,d,fuera=0)=>{
   const p=P(x,y,fuera)
   b.box(m,color,...p,w,h,d,Math.atan2(v,u))
  }
  return {L,P,pa,caja}
 }
 return {r,punto,jamba}
}
function* volumen(b,T,v,h,m,c,techo){
 for(let i=0;i<v.r.length;i++){
  const {L,pa}=v.jamba(v.r[i],v.r[(i+1)%v.r.length])
  pa(m,c,0,-.25,L,h+.25)
  if(i%14===13)yield
 }
 tapa(b,T,v.r,h,'cement',techo,v.punto)
}
function ventana({pa},x,y,w,h,t,d=.055,n=2){
 pa('solid',negro,x-.043,y-.044,w+.086,h+.088,d-.014)
 pa('glass',t,x,y,w,h,d)
 if(n===2){
  pa('solid',acero,x+w*.48,y,.039,h,d+.014)
  pa('solid',acero,x,y+h*.61,w,.035,d+.014)
 }
}
function* residencial(b,T,v,id,pisos,perfil,n){
 const H=pisos*2.87+.43,{muro,acento,ancho,tipo,balcon}=perfil
 yield* volumen(b,T,v,H,'clay',muro,0x92896f)
 for(let i=0;i<v.r.length;i++){
  const f=v.jamba(v.r[i],v.r[(i+1)%v.r.length]),{L,pa,caja}=f
  pa('cement',acento,0,H-.43,L,.22,.10)
  const count=Math.round(L/(n===2?ancho:ancho*1.35))
  if(count<1||L<1.8)continue
  const W=L/count
  const detallado=n===2&&L>=2.2
  pa('cement',0x807466,0,.18,L,.47,.025)
  for(let j=0;j<pisos;j++){
   const y=j*2.87
   for(let k=0;k<count;k++){
    const x=(k+.5)*W,seed=onda(id,i,k)
    const w=Math.min(2.55,W*(tipo===2?.55:.66))
    const hue=perfil.ventana+((seed+j*5)%5)*0x030303
    const patio=j===0&&seed%5===0
    const vuelo=j>0&&(k+seed)%balcon===0
    const alto=patio?2.15:vuelo?1.88:1.24+(seed%3)*.13
    const antepecho=patio?.58:vuelo?.48:1.04
    if(detallado)ventana(f,x-w*.5,y+antepecho,w,alto,hue,.053,2)
    else pa('glass',hue,x-w*.5,y+antepecho,w,alto,.063)
    if(!detallado)continue
    if(tipo===1){
     pa('cement',acento,x-w*.52,y+antepecho-.14,w*1.04,.095,.121)
     pa('cement',acento,x-w*.52,y+antepecho+alto+.06,w*1.04,.13,.15)
    }
    if(vuelo){
     const d=tipo===2?.63:.81
     caja('cement',acento,x,y+.39,w+.38,.15,d,d*.5)
     pa('solid',tipo===1?0x716761:negro,x-w*.50,y+.48,w,.85,d)
     for(let l=0;l<3;l++)pa('solid',acero,x-w*.47,y+.59+l*.22,w*.94,.034,d+.017)
    }
    if(tipo===0&&k%3===0)pa('clay',0x926b57,k*W+.13,y+.46,.28,2.33,.125)
   }
   if(j%4===3)yield
  }
  yield
 }
}

const letras={
 A:['01110','11011','10001','11111','10001','10001','10001'],C:['01111','11000','10000','10000','10000','11000','01111'],
 E:['11111','10000','10000','11110','10000','10000','11111'],F:['11111','10000','10000','11110','10000','10000','10000'],
 G:['01111','11000','10000','10111','10001','11001','01111'],I:['111','010','010','010','010','010','111'],
 L:['10000','10000','10000','10000','10000','10000','11111'],N:['10001','11001','11001','10101','10011','10011','10001'],
 O:['01110','11011','10001','10001','10001','11011','01110'],P:['11110','10011','10001','11110','10000','10000','10000'],
 R:['11110','10011','10001','11110','10100','10010','10001'],S:['01111','11000','10000','01110','00001','00011','11110'],
 T:['11111','00100','00100','00100','00100','00100','00100'],U:['10001','10001','10001','10001','10001','11011','01110'],
 Z:['11111','00001','00010','00100','01000','10000','11111']
}
function rotulo(f,texto,x,y,h,d,c){
 const diente=h/7
 const ancho=[...texto].reduce((s,l)=>s+(letras[l]?.[0].length??3)+1,0)-1
 let ini=x-ancho*diente*.5
 for(const l of texto){
  const letra=letras[l]
  if(!letra){ini+=4*diente;continue}
  for(let j=0;j<7;j++)for(let k=0;k<letra[j].length;k++){
   if(letra[j][k]==='1')f.pa('solid',c,ini+k*diente,y+(6-j)*diente,diente, diente,d)
  }
  ini+=(letra[0].length+1)*diente
 }
}
const suelo=(p,y)=>[p[0],y,p[1]]
const bloque=(b,m,c,x,z,w,d,y,a=0)=>b.box(m,c,x,y*.5,z,w,y,d,a)
function piso(b,a,c,y,w,m,color,yFin=y){
 const L=long(a,c)
 if(L<.025)return
 const u=(c[0]-a[0])/L*w*.5,v=(c[1]-a[1])/L*w*.5
 const p=[[[a[0]-v,a[1]+u],y],[[c[0]-v,c[1]+u],yFin],
  [[c[0]+v,c[1]-u],yFin],[[a[0]+v,a[1]-u],y]]
 b.face(m,p.map(([XZ,h])=>suelo(XZ,h)),color,uv(L*.52,w*.52))
}
function banca(b,[x,z],a){
 b.box('cement',0xbab2a3,x,.21,z,1.82,.42,.57,a)
 b.box('solid',0x765d48,x,.46,z,1.92,.13,.59,a)
}
function jardinera(b,[x,z],w,d,a,n){
 bloque(b,'cement',0x9d9b8b,x,z,w,d,.48,a)
 const R=giroRect(x,z,w-.19,d-.19,a),c=verde
 b.face('grass',R.map(p=>suelo(p,.505)),c,uv(w,d))
 if(n===2)for(let k=0;k<Math.floor(w/1.42);k++){
  const d=(k-(Math.floor(w/1.42)-1)*.5)*1.33
  const A=[x+d*Math.cos(a),.47,z+d*Math.sin(a)]
  b.rod('solid',k%3?0x58683b:0x788049,A,[A[0],1.2+(k%3)*.18,A[2]],.49,.31,6)
 }
}
function postes(b,a,c,separacion,h,n){
 const L=long(a,c),total=Math.max(1,Math.round(L/separacion))
 for(let i=0;i<=total;i++){
  const [x,z]=mezcla(a,c,i/total)
  b.rod('solid',negro,[x,0,z],[x,h,z],.047,.047,n===2?7:4)
 }
 b.rod('steel',acero,suelo(a,h),suelo(c,h),.028,.028,4)
}
function malla(b,a,c,h,n){
 postes(b,a,c,3.15,h,n)
 if(n<2)return
 for(let j=1;j<10;j++){
  const y=h*j/10
  b.rod('solid',0x626d61,suelo(a,y),suelo(c,y),.006,.006,3)
 }
 for(let j=1;j<Math.ceil(long(a,c)*2.35);j++){
  const p=mezcla(a,c,j/Math.ceil(long(a,c)*2.35))
  b.rod('solid',0x626d61,suelo(p,.11),suelo(p,h-.09),.007,.007,3)
 }
}
function* canchas(b,T,d,cx,cz,r,n){
 const canchas=d[2].filter(([tipo,rng])=>{
  const [x,z]=centro(rng)
  return tipo===4&&(x-cx)**2+(z-cz)**2<r*r&&rng.length===4
 })
 for(const [,rng] of canchas){
  let R=horario(rng)
  if(long(R[0],R[1])<long(R[1],R[2]))R=R.slice(1).concat([R[0]])
  const [a,e,f,c]=R
  const W=long(a,c),L=long(a,e)
  if(L<12||W<6)continue
  const [x,z]=centro(R)
  const tenis=cx< -4000&&z<5330&&x> -4665
  const a0=giro(a,e),p=(u,v)=>mezcla(mezcla(a,e,u),mezcla(c,f,u),v)
  tapa(b,T,R,.168,'paving',tenis?0x986659:cx< -4000?0x5a7390:0x808a7b,suelo)
  if(tenis)tapa(b,T,[p(.08,.15),p(.92,.15),p(.92,.85),p(.08,.85)],.178,'paving',0x64805f,suelo)
  const l=tenis?.84:.90,w=tenis?.70:.86
  const D=(u,v,U,V)=>piso(b,p(u,v),p(U,V),.183,.065,'paint',0xe7e1d3)
  const sx=(1-l)*.5,sz=(1-w)*.5
  const r1=1-sx,r2=1-sz
  D(sx,sz,r1,sz);D(sx,r2,r1,r2);D(sx,sz,sx,r2);D(r1,sz,r1,r2)
  D(.5,sz,.5,r2)
  if(tenis){
   D(sx,sz+.11,r1,sz+.11);D(sx,r2-.11,r1,r2-.11)
   D(.27,sz+.11,.27,r2-.11);D(.73,sz+.11,.73,r2-.11);D(.27,.50,.73,.50)
   const A=p(.50,sz-.04),B=p(.50,r2+.04)
   if(n)malla(b,A,B,1.02,n)
  }else{
   for(const u of [sx,r1]){
    const [U,V]=p(u,.5)
    const d=u<.5?.34:-.34
    D(u,.36,u+d,.36);D(u,.64,u+d,.64);D(u+d,.36,u+d,.64)
    if(n){
     b.rod('steel',acero,[U,0,V],[U,3.78,V],.104,.088,6)
     b.box('cement',blanco,U,3.53,V,.07,.96,1.54,a0)
    }
   }
  }
  // Las de Sauzalito llevan malla con polisombra por datos (cerramientos/parqueSauzalito.json).
  if(n&&cx> -4000)for(let k=0;k<4;k++){
   const A=mezcla(R[k],[x,z],.016),B=mezcla(R[(k+1)%4],[x,z],.016)
   if(k===1){
    malla(b,A,mezcla(A,B,.34),3.05,n)
    malla(b,mezcla(A,B,.54),B,3.05,n)
   }else malla(b,A,B,3.05,n)
   yield
  }
  yield
 }
}
const patinaje=[[-4677.9,5306.9],[-4652.5,5347.2],[-4649.3,5349.4],[-4647.1,5349.1],
 [-4644.2,5347.3],[-4642.7,5345.2],[-4643.6,5341.7],[-4668.5,5301.3],
 [-4671.2,5300.5],[-4673.9,5300.5],[-4676.2,5301.9],[-4677.6,5304.7]]
function* pista(b,T,n){
 tapa(b,T,patinaje,.164,'paving',0xc2c2b7,suelo)
 const a=patinaje[0],e=patinaje[1]
 const p=mezcla(a,e,.92)
 if(n){
  postes(b,a,mezcla(a,e,.10),1.9,.67,n)
  postes(b,mezcla(a,e,.22),p,1.9,.67,n)
  postes(b,patinaje[6],patinaje[7],2.4,.67,n)
 }
 yield
}
export function* dibujar(b,t,n,d,altura,T){
 for(const [id,pisos,tipo,r] of d[1]){
  if(!sustituye(id,t.id,n))continue
  const v=modelo(b,r,altura)
  yield* residencial(b,T,v,id,pisos,barrios.get(id),cercanos.has(id)?n:1)
  yield
 }
 if(t.id==='-18_21'){
  yield* canchas(b,T,d,-4655,5323,70,n)
  yield* pista(b,T,n)
  if(n){
   for(const [x,z,a] of [[-4668,5285,.58],[-4673,5295,.58],[-4698,5360,-.58],[-4642,5369,1.02]])banca(b,[x,z],a)
   jardinera(b,[-4702,5282],5.1,1.3,-1.03,n)
  }
 }
 if(t.id==='-14_23'){
  yield* canchas(b,T,d,-3576,5839,82,n)
  if(n)for(const [x,z] of [[-3559,5839],[-3518,5855],[-3586,5837],[-3611,5827]])banca(b,[x,z],.32)
 }
}
