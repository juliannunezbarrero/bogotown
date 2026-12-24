// 1480 Cl. 93, febrero de 2025. Coordenadas sobre el borde de la vía.
// La pendiente cambia en la unión de celdas, x=128. No añadir otro
// sardinel ni rellenar el asfalto de la calzada generada en ciudad.js.
export function explanada93({b,circle,pad}){
 const eje=x=>2.8+(x-128)*(x<128?.05:.05255)
 const caja=(...args)=>b.box('solid',...args)
 const piso=(a,c,ini,fin,material,color,h,rep)=>{
  const p=(x,z)=>[x,h,z],f=(x,z)=>[x/rep,z/rep]
  const z1=ini(a),z2=ini(c),z3=fin(c),z4=fin(a)
  b.face(material,[p(a,z4),p(c,z3),p(c,z2),p(a,z1)],color,
   [...f(a,z4),...f(c,z3),...f(c,z2),...f(a,z1)])
 }
 // Límite de la piedra de la esquina, vestíbulo retraído y zócalo este.
 const norte=x=>eje(x)-4.13,sur=x=>eje(x)+6.48
 for(const [a,c,z,k] of [[108.62,128,-16.05,0],[128,128.92,-16.05,0],
   [128.92,140.88,-20.99,.031],[140.88,169.96,-13.85,.0326]]){
  const fondo=x=>z+(x-a)*k
  piso(a,c,fondo,norte,'pavers',0xbec7c5,.312,3.52)
  piso(a,c,x=>norte(x)-.31,norte,'paving',0xb7b2a6,.32,2.65)
  piso(a,c,fondo,x=>fondo(x)+.22,'old',0x998572,.322,1.86)
 }
 // Marcos de iluminación exentos y pedestal bajo de concreto.
 for(const x of [120.7,139.9,162.6]){
  const z=norte(x)-1.08
  caja(0x797672,x,.393,z,1.04,.164,.56)
  for(const s of [-1,1])caja(0x232528,x+s*.326,2.71,z,.105,4.55,.124)
  caja(0x232528,x,4.989,z,.755,.104,.124)
  caja(0x232528,x,4.584,z,.655,.096,.124)
  caja(0xd0cfc2,x,4.785,z,.52,.25,.092)
  circle(x,z,.48)
 }
 const hojas=(x,z,y,r,h)=>{
  for(let j=0;j<3;j++){
   const u=Math.cos(j*1.047)*r,v=Math.sin(j*1.047)*r
   b.face('ash',[[x-u,y,z-v],[x+u,y,z+v],[x+u,y+h,z+v],[x-u,y+h,z-v]],
    [0x89a361,0xb4bd84,0x729352][j],[0,0,1,0,1,1,0,1])
  }
 }
 for(const x of [114.2,127.8,136.6,148.4,156.7,166.8]){
  const z=norte(x)-.73
  caja(0x777875,x,.621,z,.67,.64,.67)
  for(let j=0;j<5;j++)caja(0xa7a8a4,x,.41+j*.129,z,.716,.087,.716)
  pad('solid',0x51493d,x,z,.56,.56,.975)
  b.rod('solid',0x5c503d,[x,.962,z],[x+.082,2.24,z],.038,.015,5)
  hojas(x+.072,z,1.72,.53,.97)
  circle(x,z,.426)
 }
 // Losas neutras de oficinas, juntas recortadas contra los tres predios.
 for(const [a,c,z,k] of [[109.35,127.58,15.19,.058],[132.76,142.58,15.56,.055],[146.58,150.68,22.85,.028],[150.68,161.66,18.37,.029]]){
  const fondo=x=>z+(x-a)*k
  piso(a,c,sur,fondo,'paving',0xc8d2d8,.308,3.41)
  for(let x=a+1.85;x<c-.05;x+=1.85)piso(x,x+.022,sur,fondo,'solid',0x797876,.315,1)
 }
 // Grava y jardineras a cada lado del acceso entre las oficinas.
 for(const [x,z,w] of [[137.9,13.91,1.67],[145.37,14.24,2.35],[148.85,15.07,2.12],[159.86,16.84,2.46]]){
  caja(0x83827a,x,.526,z,w,.495,.912)
  caja(0xa7a598,x,.787,z,w+.046,.069,.954)
  pad('old',0xded9c9,x,z,w-.14,.795,.826,.56)
  for(let j=-1;j<=1;j++)hojas(x+w*.285*j,z,.817,.57,.68+.1*j)
  for(const s of [-1,0,1])circle(x+s*(w/2-.39),z,.478)
 }
}
