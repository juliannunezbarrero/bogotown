// Plaza de Bolívar. El punto del inventario del IDT queda al sur de la
// costura de las dos celdas de la plaza. Una sola celda emite todo el conjunto.
const X=1702,Z=8981,angulo=.048
const c=Math.cos(angulo),s=Math.sin(angulo)
const escalones=[5.1,4.7,4.3],piedra='#baa888',borde='#cfc2a4',sombra='#746855'
const bronce='#3f4743',oscuro='#242f30',patina='#59625a'

export function murosMonumento(id,rect){
 if(id==='7_35')for(const [x,z] of faroles)rect(x,z,.31,.31)
 if(id==='7_36')rect(X,Z,2.6,2.6,angulo)
}
export function apoyoMonumento(x,z){
 const u=x-X,v=z-Z,d=Math.max(Math.abs(c*u+s*v),Math.abs(c*v-s*u))
 // El andén ordinario del juego ya tiene 12,5 cm de altura.
 return Math.min(.48,Math.max(0,(5.28-d)*.4))
}
export function* dibujar(b,t,n,d,altura){
 if(t.id==='7_35'&&n)yield* mobiliario(b,n)
 if(t.id!=='7_36')return
 const base=altura(X,Z)
 function punto(x,h,z,suelo=false){
  const u=X+x*c-z*s,v=Z+z*c+x*s
  return [u,suelo?h:h+base-altura(u,v),v]
 }
 function caja(x,z,lado,alto,ancho,y,color,giro=0,suelo=false){
  const co=Math.cos(giro)*lado*.5,si=Math.sin(giro)*lado*.5
  const p=(i,j,k)=>punto(x+i*co-k*ancho*.5*Math.sin(giro),y+j*alto,z+i*si+k*ancho*.5*Math.cos(giro),suelo)
  const a=p(-1,0,1),a1=p(-1,1,1),b0=p(1,0,1),b1=p(1,1,1)
  const e=p(-1,0,-1),e1=p(-1,1,-1),f=p(1,0,-1),f1=p(1,1,-1)
  for(const q of [[a,b0,b1,a1],[b0,f,f1,b1],[f,e,e1,f1],[e,a,a1,e1],[a1,b1,f1,e1]])b.face('solid',q,color)
 }
 function tramo(a,b0,r,R,color,lados=6){
  b.rod('solid',color,punto(...a),punto(...b0),r,R,lados)
 }
 for(let j=0;j<3;j++){
  const a=escalones[j]*2
  caja(0,0,a,.184,a,.101+j*.16,j===2?piedra:sombra,0,true)
  if(n)caja(0,0,a+.035,.042,a+.035,.253+j*.16,borde,0,true)
 }
 // Zócalo de piedra, cuatro relieves enmarcados y cornisa de remate.
 for(const [l,y,h,color] of [[2.6,.51,.33,piedra],[2.26,.84,.18,borde],[2.05,1.02,.23,sombra],
  [1.98,1.25,2.44,piedra],[2.13,3.69,.1,sombra],[2.25,3.79,.14,borde],[1.63,3.93,.15,sombra],
  [1.37,4.08,.16,bronce]])caja(0,0,l,h,l,y,color)
 if(n)for(let j=0;j<4;j++){
  const g=j*Math.PI*.5,frente=(u,v,w,y,h,d,color)=>caja(u*Math.cos(g)-v*Math.sin(g),u*Math.sin(g)+v*Math.cos(g),w,h,d,y,color,g)
  frente(0,1,1.29,1.69,1.65,.05,sombra)
  frente(0,1.036,1.16,1.75,1.53,.034,oscuro)
  if(n===2){
   for(const y of [1.82,3.18])frente(0,1.062,1.04,y,.025,.022,patina)
   for(let k=-2;k<=2;k++){
    const h=.32+.24*Math.cos(k+j)
    frente(k*.18,1.066,.125,2.03,h,.031,bronce)
    frente(k*.18,1.073,.091,2.05+h,.091,.032,patina)
   }
  }
 }
 yield
 // Silueta de bronce fija. Pierna en contrapposto, capa plegada y espada.
 for(const lado of [-1,1]){
  const z=lado===1?.125:-.13
  caja(lado*.17,z+.058,.176,.09,.34,4.24,oscuro)
  tramo([lado*.17,4.31,z],[lado*.15,4.85,z+.045],.073,.105,bronce)
  tramo([lado*.15,4.85,z+.045],[lado*.129,5.34,0],.1,.155,bronce)
 }
 tramo([0,5.12,0],[0,5.45,0],.31,.211,oscuro,9)
 tramo([0,5.41,0],[0,5.99,.015],.208,.332,bronce,9)
 tramo([0,5.98,.015],[0,6.10,.008],.33,.122,patina,9)
 tramo([0,6.04,0],[.01,6.22,.016],.097,.109,bronce)
 tramo([.01,6.16,.026],[.01,6.37,.021],.092,.147,bronce,8)
 tramo([.01,6.35,.021],[.01,6.465,-.012],.151,.099,oscuro,8)
 tramo([-.29,5.95,0],[-.42,5.59,.11],.118,.08,bronce)
 tramo([-.42,5.59,.11],[-.29,5.35,.25],.083,.065,patina)
 tramo([.26,5.93,0],[.365,5.55,.042],.12,.085,bronce)
 tramo([.365,5.55,.042],[.17,5.47,.23],.084,.068,bronce)
 tramo([-.27,5.46,.26],[-.47,4.28,.13],.027,.013,patina)
 tramo([-.42,5.29,.235],[-.18,5.29,.235],.026,.026,patina)
 const pliegues=n===2?12:6
 const capa=(i,bajo)=>{
  const u=i/pliegues
  return punto((u-.5)*(bajo?.92:.63)+(bajo?.09:0),bajo?4.44+.24*u:5.99-.1*u,
   (bajo?-.38:-.17)+Math.abs(u-.5)*.28+(i%2)*.06)
 }
 for(let i=0;i<pliegues;i++){
  const q=[capa(i,true),capa(i,false),capa(i+1,false),capa(i+1,true)]
  b.face('solid',q,i%2?bronce:oscuro)
  b.face('solid',q.slice().reverse(),oscuro)
 }
}

// Línea de faroles de dos brazos junto a la carrera Séptima.
const faroles=Array.from({length:8},(_,i)=>[1753.8-i*.76,8917+i*13.2])
function* mobiliario(b,n){
 for(const [x,z] of faroles){
  const tubo=(a,h,r,R,col=oscuro)=>b.rod('solid',col,[x,a,z],[x,h,z],r,R,n===2?8:5)
  tubo(.08,.51,.245,.18)
  tubo(.51,3.97,.108,.073)
  tubo(3.96,4.47,.074,.015)
  b.box('solid',oscuro,x,3.91,z,.12,.118,1.95,.052)
  for(const lado of [-1,1]){
   const Z=z+.87*lado
   const aro=(a,h,r,R,col)=>b.rod('solid',col,[x,a,Z],[x,h,Z],r,R,6)
   aro(3.81,4.03,.06,.115,oscuro)
   aro(4.03,4.385,.09,.18,'#efe8ca')
   aro(4.385,4.56,.207,.026,oscuro)
   if(n===2){
    b.rod('solid',oscuro,[x,3.56,z],[x,3.9,Z],.03,.03,5)
    for(const f of [-1,1])b.rod('solid',oscuro,[x,4.03,Z+f*.085],[x,4.39,Z+f*.17],.016,.016,4)
   }
  }
  yield
 }
}
