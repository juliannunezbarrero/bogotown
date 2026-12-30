// Plano de los dos clubes de música electrónica de Chapinero: Video Club (Calle 64 #13-09) y O.D.E.M., el Observatorio
// Distrital del Exilio Musical (Calle 63 #13-11), en la azotea del edificio de la esquina de Lourdes.
// Aquí van los números que comparten el dibujo (clubesChapinero.js), el piso (pisos.js), la gente (chapineroVida.js) y el
// sonido (paisajeSonoro.js). Huellas del catastro; el reparto de adentro se dedujo de fotos y no está medido.
// En cada club, s corre por su fachada de occidente a oriente y d entra desde ella. Las cotas y se cuentan desde su primer piso.
const {min,max,abs,hypot,atan2}=Math
const ESCALON=.43
function marco(x,z,X,Z,umbral){
 const L=hypot(X-x,Z-z),u=(X-x)/L,v=(Z-z)/L
 return {x,z,u,v,L,umbral,en:(s,d)=>[x+u*s-v*d,z+v*s+u*d],local:(a,c)=>[(a-x)*u+(c-z)*v,(c-z)*u-(a-x)*v]}
}
// salas y muebles: [s0,s1,d0,d1]. tramos de escalera: [s0,s1,d0,d1,cota en s0,cota en s1]; todos bajan hacia el oriente.
export const videoClub={
 clave:'videoclub',celda:'1_13',predio:2218825274,m:marco(248.1,3141,277.5,3142.6,.42),
 // El lote se angosta hacia la Trece. De la panadería de la esquina (s>17,3) el club sólo ocupa los altos.
 fondo:s=>7.28-(s-.6)*.0867,muro:.3,
 puerta:[15.98,17.2],horario:[21,5],
 niveles:[
  {y:0,techo:3.25,salas:[[.9,17.25,.3,9]],muebles:[[.9,3.4,.3,5],[3.4,4.25,.3,1.12],[3.4,4.25,4.22,5.05],[11,15.2,4.3,9]],hueco:null},
  {y:3.5,techo:2.85,salas:[[.9,28.9,.3,9]],muebles:[[26.3,28.9,.3,9],[25.45,26.3,.3,1.15],[25.45,26.3,3.6,4.9],[10.8,16,4.3,9]],hueco:[4,10,5.05,9]},
  {y:6.5,techo:Infinity,salas:[[16.2,28.9,.5,9]],muebles:[...[18.6,21.9,25.2].map(s=>[s-.27,s+.27,2.5,3.04]),[24.4,28.9,4.1,9],[16.2,16.7,.8,2.6],[27.7,28.9,.5,1.5]],hueco:[17.4,23.4,3.95,9]}
 ],
 tramos:[[4,10,5.05,9,3.5,0],[17.4,23.4,3.95,9,6.5,3.5]]
}
export const odem={
 clave:'odem',celda:'1_13',predio:2218825234,m:marco(300.4,3301.8,329.3,3293.1,.46),
 fondo:s=>s<19.8?11:5.6,muro:.25,
 puerta:[7.5,9.1],horario:[17,3],
 niveles:[
  // Zaguán: entra derecho y dobla hacia la escalera del fondo.
  {y:0,techo:3.05,salas:[[6.6,10.2,.3,9.4],[6.6,18.2,7.6,9.4],[16.5,18.2,7.6,10.75]],muebles:[],hueco:null},
  {y:3.3,techo:2.75,salas:[[.4,19.45,.3,10.75]],muebles:[[.4,4.6,2.6,8.4],[8,14,.3,1]],hueco:[10,16.5,9.5,10.75]},
  {y:6.3,techo:2.85,salas:[[.4,19.45,.3,10.75]],muebles:[[.4,2.6,2.6,8.4],[4.5,9,9.8,10.75]],hueco:[10,16.5,9.5,10.75]},
  // La azotea va en ele: bajo el tejado y, al oriente, el rincón descubierto contra el mural.
  {y:9.4,techo:Infinity,salas:[[.4,19.6,.1,10.7],[19,29.9,.1,5.4]],muebles:[[.4,3.4,2.2,9],[21.2,22.4,2.45,3.05],[22.6,30,3.1,5.4]],hueco:[10,16.5,9.5,10.75]},
  // Tarima de madera contra el mural.
  {y:9.75,techo:Infinity,tarima:true,salas:[[22.6,29.9,3.1,5.4]],muebles:[],hueco:null}
 ],
 tramos:[[10,16.5,9.5,10.75,3.3,0],[10,16.5,9.5,10.75,6.3,3.3],[10,16.5,9.5,10.75,9.4,6.3]]
}
export const clubes=[videoClub,odem]
export const esClub=id=>clubes.some(c=>c.predio===id)
for(const c of clubes){
 const [a,b]=c.puerta,s=(a+b)/2,l=[[-2,-2],[c.m.L+2,-2],[c.m.L+2,12],[-2,12]].map(q=>c.m.en(...q))
 c.entrada=c.m.en(s,0);c.X0=min(...l.map(q=>q[0]));c.X1=max(...l.map(q=>q[0]));c.Z0=min(...l.map(q=>q[1]));c.Z1=max(...l.map(q=>q[1]))
}
export const cercaClub=(x,z)=>x>236&&x<342&&z>3126&&z<3328&&clubes.some(c=>x>c.X0&&x<c.X1&&z>c.Z0&&z<c.Z1)
// Dentro del lote de uno de los clubes, a cualquier altura.
export const enClub=(x,z)=>cercaClub(x,z)&&clubes.some(c=>{const [s,d]=c.m.local(x,z);return s>.3&&s<c.m.L-.3&&d>0&&d<c.fondo(s)})
export const cotaClub=(c,altura)=>altura(c.entrada[0],c.entrada[1])+c.m.umbral
const enCaja=([a,b,e,f],s,d,r)=>s>a-r&&s<b+r&&d>e-r&&d<f+r

// Con radio 0 los muebles no quitan el piso: quien salta sobre una mesa no cae a la calle.
// Cota absoluta del piso bajo (x,z) más cercana a `previo` (también absoluta), o null fuera de los clubes o contra un muro o un mueble.
export function pisoClub(x,z,previo,altura,r=0){
 for(const c of clubes){
  if(x<c.X0||x>c.X1||z<c.Z0||z>c.Z1)continue
  const [s,d]=c.m.local(x,z),y0=cotaClub(c,altura),fondo=c.fondo(s)-c.muro;let mejor=null,dif=ESCALON
  const probar=y=>{const e=abs(y-previo);if(e<dif){dif=e;mejor=y}}
  // Umbral: del andén al piso de adentro.
  const [a,b]=c.puerta
  if(s>a+r&&s<b-r&&d>-1&&d<.3+r+.05){const t=max(0,-d);probar(y0+(altura(x,z)+.29-y0)*t)}
  for(const [s0,s1,d0,d1,ya,yb] of c.tramos)if(s>s0-.45&&s<s1+.45&&d>d0+min(r,.3)&&d<min(d1,fondo)-min(r,.3)){const t=max(0,min(1,(s-s0)/(s1-s0)));probar(y0+ya+(yb-ya)*t)}
  for(const n of c.niveles){
   if(abs(y0+n.y-previo)>=dif||n.hueco&&enCaja(n.hueco,s,d,r)||c.tramos.some(q=>q[5]===n.y&&enCaja(q,s,d,r)))continue
   if(d>fondo-r||!n.salas.some(q=>n.tarima?s>q[0]-r&&s<q[1]-r&&d>q[2]-r&&d<q[3]-r:enCaja(q,s,d,-r))||r&&n.muebles.some(q=>enCaja(q,s,d,r)))continue
   probar(y0+n.y)
  }
  return mejor
 }
 return null
}
// Alto libre sobre el piso, para que la cámara no salga por el cielo raso.
export function techoClub(x,z,y,altura){
 for(const c of clubes){
  if(x<c.X0||x>c.X1||z<c.Z0||z>c.Z1)continue
  const h=y-cotaClub(c,altura);let t=Infinity
  // En la escalera el techo que cuenta es el del piso al que se sube.
  const [s,d]=c.m.local(x,z);for(const n of c.niveles)if(n.y<=h+.3||n.hueco&&enCaja(n.hueco,s,d,.3)&&n.y<h+4)t=n.techo===Infinity?Infinity:n.y+n.techo-h
  return t
 }
 return Infinity
}
// Muros a ras de calle, como cajas [s0,s1,d0,d1]. Reemplazan la huella maciza del catastro.
export const muros={
 videoclub:[[-.2,15.98,-.02,.3],[17.2,29.4,0,4.8],[29.4,30.6,2.2,4.7],[-1,.9,0,7.2],[.9,13,6.05,7.2],[13,17.3,5.6,6.1],[.9,3.4,.3,5],[11,15.2,4.3,5.7]],
 odem:[[-.1,6.6,0,11],[6.6,7.5,0,.3],[9.1,10.2,0,.3],[10.2,19.8,0,7.6],[18.2,19.8,7.6,10.9],[6.6,15.4,9.4,11],[15.4,18.2,10.75,11],[19.8,30.1,0,5.5]]
}

// Horario, sin mirar el día de la semana: en el juego todas las noches son de viernes. 1 abierto, 0 cerrado.
export const abierto=(c,h)=>{const [a,b]=c.horario;return h>=a||h<b?1:0}
// Lo que se oye de cada club: fuerza de 0 a 1, de dónde viene y hasta qué frecuencia pasa. Cerrado queda la prueba de sonido.
// Los objetos son siempre los mismos: se consulta en cada cuadro.
const ALCANCE=85
export const sonidoClubes=clubes.map(c=>({clave:c.clave,nivel:0,corte:300,x:c.entrada[0],z:c.entrada[1],dentro:false}))
export function oirClubes(p,hora,cota,altura){
 for(let i=0;i<clubes.length;i++){
  const c=clubes[i],q=sonidoClubes[i],[a,b]=c.entrada,D=hypot(p.x-a,p.z-b);q.nivel=0;q.dentro=false
  if(D>ALCANCE)continue
  const fuerza=abierto(c,hora*24)?1:.4,h=cota===null?0:cota-cotaClub(c,altura)
  const en=cota!==null&&p.x>c.X0&&p.x<c.X1&&p.z>c.Z0&&p.z<c.Z1
  if(en&&c.m.local(p.x,p.z)[1]>.1){
   // En la terraza la música sube por la escalera (Video Club) o sale de sus propios parlantes (O.D.E.M.).
   const afuera=h>(c===videoClub?6:9);q.dentro=true;q.nivel=fuerza*(afuera&&c===videoClub?.75:1);q.corte=afuera?5200:9000
  }else{const t=1-D/ALCANCE,cerca=max(0,1-D/9);q.nivel=fuerza*(.42*t*t+.33*cerca);q.corte=(c===odem?420:260)+900*t*t*t+2600*cerca*cerca}
 }
 return sonidoClubes
}

// Gente adulta, sólo con el club abierto. [s, d, nivel, hacia dónde mira: 0 oriente, 1 adentro, 2 occidente, 3 la calle, 1 si atiende la cabina o la barra]
const publico={
 videoclub:[[4.6,2.2,0,2],[5.2,3.6,0,2],[5.6,1.2,0,2],[6.5,2.8,0,2],[7.2,1.6,0,2],[7.5,4,0,2],[8.4,2.4,0,2],[9.2,3.4,0,2],[9.6,1.3,0,2],[11,2.6,0,2],[12.4,3.8,0,1],[14.2,3.8,0,1],[2.1,2.6,0,0,1],
  [24.9,1.7,1,0],[24.6,2.9,1,0],[23.8,1.4,1,0],[22.6,2.8,1,0],[21.4,1.3,1,0],[20,2.7,1,0],[18.4,1.8,1,0],[14.4,3.7,1,1],[12.2,2,1,0],[7,2.4,1,1],[27.7,2.4,1,2,1],
  [17.6,1.5,2,1],[20.2,1.3,2,1],[20.6,2.9,2,2],[23.4,1.6,2,0],[24.2,2.4,2,2],[26.6,1.8,2,3],[26.9,3.5,2,2]],
 odem:[[5.8,4,1,2],[6.2,5.8,1,2],[7,7.2,1,2],[7.8,4.8,1,2],[9.4,6.4,1,2],[11,1.7,1,3],[3.2,5.5,1,0,1],
  [4,4.6,2,2],[4.6,6.6,2,2],[6,5.4,2,2],[7.6,7.4,2,2],[12,4,2,1],[1.3,5.5,2,0,1],
  [4.4,4.2,3,2],[4.4,6.6,3,2],[7.4,2.2,3,0],[8.4,2.6,3,2],[11.6,5.2,3,1],[12,6.6,3,3],[15.4,3,3,0],[16.4,2.6,3,2],[18.2,6.8,3,2],[20.4,1.5,3,1],[23.4,2.2,3,3],[25.8,1.7,3,0],[27.2,2.1,3,2],[24.4,4.4,4,3],[27.4,4.5,4,3],[1.6,5,3,0,1]]
}
// Fila en el andén, a un lado de la puerta y pegada al muro.
const fila={videoclub:[15.2,14.4,13.5,12.7,11.6],odem:[6.7,5.8]}
export function genteClubes(altura){
 return clubes.flatMap(c=>{
  const y0=cotaClub(c,altura),{u,v}=c.m,rumbo=[atan2(u,v),atan2(-v,u),atan2(-u,-v),atan2(v,-u)]
  const de=(s,d,mira,cota)=>{const [x,z]=c.m.en(s,d);return {clase:'pie',desde:0,x,z,a:rumbo[mira],cota,club:c}}
  return [...publico[c.clave].map(([s,d,n,mira,cabina])=>({...de(s,d,mira,y0+c.niveles[n].y),cabina})),...fila[c.clave].map(s=>de(s,-.75,0,undefined))]
 })
}
