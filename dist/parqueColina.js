import {frase,palabra} from './almacenesMarcas.js'
// Boyacá. El cuerpo sigue la huella catastral. Las caras se miden sobre
// cada borde, con la normal positiva hacia la calle y la u hacia la izquierda.
const p=(e,u,v=0)=>[e.a[0]+e.dx*u+e.dz*v,e.a[1]+e.dz*u-e.dx*v]
const aluminio='#b3b7b0',marco='#343e43',azul='#294778',rojo='#cb493e'
const hojas=['#475a31','#698045','#748447','#3f5636','#647639','#47532f','#633d39']
const curva=(x,y,a,b,i=0,f=2*Math.PI,m=14)=>Array.from({length:m+1},(_,j)=>{
 const t=i+(f-i)*j/m
 return [x+a*Math.cos(t),y+b*Math.sin(t)]
})
// Trazos de la marca en coordenadas del rótulo. Las curvas y las contraformas
// se generan en el lote opaco, sin fuentes, atlas ni texturas en tiempo de juego.
const o=curva(.30,.355,.293,.345)
const tipos={
 P:[.68,[[.05,0],[.05,1],[.39,1],...curva(.39,.73,.282,.27,Math.PI/2,-Math.PI/2,8).slice(1),[.05,.46]]],
 a:[.63,o,[[.60,.71],[.60,0]]],r:[.37,[[.03,0],[.03,.69]],[[.03,.42],[.1,.58],[.24,.69],[.36,.69]]],
 q:[.63,o,[[.60,.70],[.60,-.27]]],
 u:[.60,[[.01,.7],...curva(.284,.28,.274,.27,Math.PI,2*Math.PI,7),[.558,.7]],[[.558,.7],[.558,0]]],
 e:[.61,[[.01,.355],...curva(.305,.355,.295,.345,0,Math.PI*1.81,13)]],
 l:[.09,[[.04,0],[.04,1.03]]],C:[.83,curva(.455,.5,.45,.49,.63,5.68,16)],
 o:[.61,o],i:[.10,[[.05,0],[.05,.7]],[[.05,.9],[.05,1.01]]],
 n:[.58,[[.01,0],[.01,.7]],[[.01,.4],...curva(.29,.42,.28,.28,Math.PI,0,7).slice(1),[.57,0]]]
}
function nombre(k,e,u,y,h,v,n){
 for(const letra of 'ParquelaColina'){
  const [ancho,...lineas]=tipos[letra]
  for(const linea of lineas)for(let i=1;i<linea.length;i++){
   const [a,b]=linea[i-1],[c,d]=linea[i]
   const f=.048/Math.hypot(c-a,d-b),x=(d-b)*f,z=(a-c)*f
   const vertices=[[a-x,b-z],[a+x,b+z],[c+x,d+z],[c-x,d-z]]
   if(n===2)k.cara(e,vertices.map(([X,Y])=>[u-(X+.035)*h,y+(Y-.045)*h]),v-.034,'#24312a')
   k.cara(e,vertices.map(([X,Y])=>[u-X*h,y+Y*h]),v,'#f5f5ed')
  }
  u-=h*(ancho+.137)
 }
}
function insignia(k,e,u,y,r,v,circulo,n){
 circulo(k,e,u,y,r*1.05,marco,null,v,n)
 circulo(k,e,u,y,r,'#edece0',null,v+.03,n)
 circulo(k,e,u,y,r*.965,azul,null,v+.06,n)
 circulo(k,e,u,y-r*.235,r*.757,'#f5ece3',null,v+.09,n)
 circulo(k,e,u,y-r*.235,r*.714,rojo,null,v+.12,n)
 for(const s of [-1,1]){
  // Dos hojas, cada una delimitada por la circunferencia y un arco interior.
  for(let j=0;j<8;j++){
   const punto=(i,f)=>{
    const t=i/8,a=.17+1.28*t
    return [u+s*r*(f?Math.cos(a)*.965:.965*(1-t)**2+.10*t),y-r*(f?Math.sin(a)*.965:.16+.80*t*t)]
   }
   k.cara(e,[punto(j,0),punto(j,1),punto(j+1,1),punto(j+1,0)],v+.15,'#17814f')
  }
 }
}
function jardin(k,e,u,w,y,h,v,n){
 k.franja(e,u,w,y,h,v,'#384a2c')
 const columnas=Math.ceil(w/(n===2?.84:1.9))
 for(let j=0;j<columnas;j++){
  const x=u+j*w/columnas,a=w/columnas
  const t=h*(.55+.27*Math.sin(j*1.7))
  k.franja(e,x,a+.002,y,h,v+.019,hojas[Math.floor(2.5+1.7*Math.cos(j*.62))])
  if(n)k.cara(e,[[x,y],[x+a,y],[x+a,y+t*.64],[x+.42*a,y+t]],v+.04,hojas[j%6])
  if(n===2)for(let l=0;l<5;l++){
   const b=y+h*((j*37+l*13)%51)/58
   k.cara(e,[[x,b],[x+a*.77,b+.28],[x+a*.82,b+.57],[x+a*.28,b+.38]],v+.06,hojas[(j*19+l*5)%7])
  }
 }
}
function* cristal(k,e,y,n){
 const w=e.l,cols=Math.ceil(w/(n?2.18:4.36)),filas=n?8:4
 k.franja(e,0,w,y-.6,22.9,.28,'#2f424b')
 for(let j=0;j<cols;j++){
  const x=w*j/cols,d=w/cols
  for(let i=0;i<filas;i++){
   const a=y+22*i/filas,b=22/filas
   k.franja(e,x+.04,d-.08,a+.04,b-.08,.36,['#487282','#547e8b','#557e85','#426576'][(j*13+i*7)%4],'glass')
   if(n&&i>1&&(i+j)%3===1)k.barra(p(e,x,.44),p(e,x+d,.44),a,a+b,.056,'#9bb4bb')
  }
  if(n===2&&j%3===0)k.bloque(e,x,.42,y,.098,.16,22,marco)
  if(j%6===5)yield
 }
 for(const u of [0,w])k.bloque(e,u,.56,y,.54,.71,22.4,aluminio)
 k.bloque(e,w/2,.56,y+22,w+.35,.7,.55,aluminio)
 yield
}
export function* detalleColina(k,eje,n,y,circulo){
 const norte=eje([-4229.4,-4781.9],[-4243.9,-4853.1])
 const sur=eje([-4217.5,-4680.3],[-4220,-4711.3])
 const u=31.2
 // La cinta de aluminio se abre en arcos alrededor del emblema de Boyacá.
 for(let i=0;i<5;i++){
  const r=4.12+i*.52
  for(let j=0,N=n===2?36:18;j<N;j++){
   const pt=(t,h)=>[u+h*Math.cos(t*2*Math.PI/N),y+12.55+h*Math.sin(t*2*Math.PI/N)]
   k.cara(norte,[pt(j,r),pt(j+1,r),pt(j+1,r+.25),pt(j,r+.25)],.45,aluminio)
  }
 }
 insignia(k,norte,u,y+12.55,3.8,.50,circulo,n)
 for(const [a,w,h] of [[1,16,8],[48,19,9.5]]){
  jardin(k,norte,a,w,y+3.9,h,.37,n)
  k.bloque(norte,a+w/2,.38,y+3.68,w+.2,.9,.24,marco)
  yield
 }
 // Planta baja, marquesina y transparencia de los locales al norte.
 for(let i=0;i<24;i++){
  k.franja(norte,.12+3*i,2.9,y-.28,3.75,.345,i%4===2?'#48646b':'#273c43','glass')
  if(n)k.franja(norte,3*i,.09,y-.3,3.77,.38,'#81898a')
 }
 k.bloque(norte,35.9,.74,y+3.46,71.8,1.6,.22,marco)
 if(n){
  jardin(k,norte,2,21,y+15.1,4.35,.47,n)
  nombre(k,norte,21.8,y+16.1,2.12,.69,n)
 }
 yield
 // El atrio ocupa el retranqueo de la planta original y gira hacia la plaza.
 const caras=[[[-4218,-4719.1],[-4206.1,-4720.8]],[[-4206.1,-4720.8],[-4211,-4735.2]],
  [[-4213.5,-4735.1],[-4216.9,-4760.9]],[[-4214.5,-4761.6],[-4213.5,-4776.7]]]
 for(const par of caras)yield* cristal(k,eje(...par),y,n)
 const e=eje(...caras[2]),c=e.l/2
 // Dos faldones acristalados y su retícula triangular, con pórtico a calle.
 for(const s of [-1,1]){
  const a=p(e,c+s*11.8,4.6),b=p(e,c,.85)
  k.barra(a,b,y+.29,y+18.8,.31,aluminio)
  if(n)for(let j=1;j<5;j++)k.barra(p(e,c+s*(11.8-j*2.25),4.6),p(e,c,.85),y+.32,y+18.3-j*3.39,.055,'#9bb7b7')
 }
 for(let i=0;i<8;i++){
  const pt=(j,s)=>k.pos(p(e,c+s*11.8*(1-j/8),4.5-3.75*j/8),y+.3+18.5*j/8)
  const puntos=[pt(i,1),pt(i,-1),pt(i+1,-1)]
  if(i<7)puntos.push(pt(i+1,1))
  k.b.face('glass',puntos,'#476d7f',puntos.flatMap(([x,h,z])=>[z/4,h/5]))
  if(n&&i<7)k.barra(p(e,c+11.8*(1-i/8),4.57-3.75*i/8),p(e,c-11.8*(1-i/8),4.57-3.75*i/8),y+.32+i*18.5/8,y+.32+i*18.5/8,.054,marco)
 }
 k.bloque(e,c,4.5,y+4.0,16,1.8,1.16,'#e1dfd6')
 for(const s of [-1,1])k.bloque(e,c+s*7.6,4.5,y-.46,.8,1.8,4.5,'#dcdbd3')
 for(let i=0;i<8;i++){
  const x=c-7.2+1.8*i
  k.franja(e,x,1.79,y-.4,4.42,4.73,marco)
  k.franja(e,x+.065,1.67,y-.3,3.84,4.76,i%4===1?'#233034':'#537381','glass')
  if(n)k.franja(e,x+.08,.07,y+.76,1.36,4.80,aluminio)
 }
 yield
 // Gradas bajas en los costados. El eje de la plaza queda libre.
 for(const s of [-1,1]){
  const u=c+s*8.65
  for(let j=0;j<5;j++){
   const v=5.55+j*.45,base=k.piso(p(e,u,v))
   k.bloque(e,u,v,base+.065,6.25,.48,.14+.095*(5-j),'#c4bbab')
  }
  if(n)for(const l of [-2.8,2.8]){
   const a=p(e,u+l,5.52),b=p(e,u+l,7.42)
   k.barra(a,b,k.piso(a,1.57),k.piso(b,1.19),.044,aluminio)
   for(const q of [a,b])k.barra(q,q,k.piso(q,.19),k.piso(q,q===a?1.57:1.19),.042,aluminio)
  }
 }
 // Jardín de la terraza al sur con el nombre completo y el símbolo.
 jardin(k,sur,0,31,y+4.3,6.4,.42,n)
 k.bloque(sur,15.5,.68,y+4.04,31.15,1.53,.26,marco)
 k.franja(sur,0,31,y+10.77,3.76,.34,'#374f59','glass')
 if(n)for(let j=0;j<16;j++)k.franja(sur,j*2,.08,y+10.8,3.71,.4,aluminio)
 insignia(k,sur,27.7,y+7.49,2.04,.68,circulo,n)
 nombre(k,sur,24.6,y+6.05,2.63,.72,n)
 yield
 // La cubierta (linterna curva, tambores y equipos) está en centrosRevisados.js.
 yield* orienteColina(k,n,y,circulo)
}
// Entrada principal, sobre el parque de la Carrera 58D: dos planos de vidrio en pico, una pirámide sobre el portal
// blanco y jardines verticales a los lados. u corre hacia el sur y la salida v, hacia el parque.
const oriente={a:[-4118.3,-4814.4],l:96.49,dx:.14302,dz:.98972},puertaOriente=40.5
export const portalOriente=[-1,1].map(s=>p(oriente,puertaOriente+s*7.5,5))
export const giroOriente=Math.atan2(oriente.dz,oriente.dx)
export function* orienteColina(k,n,y,circulo){
 const e=oriente,c=puertaOriente,yb=k.piso(p(e,c,4),.03),P=(u,v,h)=>k.pos(p(e,c+u,v),h?y+h:yb-.3),m='#c3ccce'
 // Cada cara se da mirando al parque: de sur a norte por abajo.
 const pinta=(q,col,mat)=>{const [a,b,d]=q,w=[b.map((v,i)=>v-a[i]),d.map((v,i)=>v-a[i])],N=[w[0][1]*w[1][2]-w[0][2]*w[1][1],0,w[0][0]*w[1][1]-w[0][1]*w[1][0]];k.b.face(mat,N[0]*e.dz-N[2]*e.dx<0?[...q].reverse():q,col,q.flatMap(([x,h,z])=>[z/4,h/5]))}
 const vid=n?'glass':'solid'
 k.franja(e,0,e.l,y+.1,3.5,.2,'#3b484c');k.franja(e,c-15,30,y-.5,20.5,.24,marco)
 for(const s of [-1,1]){
  const pico=[[14.5,.4,18],[10.5,3.6,23.6],[0,1.2,15.4]]
  for(let i=0;i<2;i++){
   const [a,b]=[pico[i],pico[i+1]]
   pinta([P(s*a[0],a[1],0),P(s*b[0],b[1],0),P(s*b[0],b[1],b[2]),P(s*a[0],a[1],a[2])],i?'#6f929a':'#5c7f89',vid)
   if(n===2){
    const L=Math.abs(a[0]-b[0]),N=Math.max(1,Math.round(L/2.1))
    for(let j=0;j<=N;j++){const t=j/N,w=[0,1,2].map(q=>a[q]+(b[q]-a[q])*t),q=p(e,c+s*w[0],w[1]+.05);k.barra(q,q,yb,y+w[2],j%N?.055:.13,m)}
    for(let h=3.4;h<18;h+=3.4){const f=t=>a[2]+(b[2]-a[2])*t>h?t:null,t1=f(1)??(h-a[2])/(b[2]-a[2]),t0=f(0)??(h-a[2])/(b[2]-a[2]);if(t1>t0)k.barra(p(e,c+s*(a[0]+(b[0]-a[0])*t0),a[1]+(b[1]-a[1])*t0+.05),p(e,c+s*(a[0]+(b[0]-a[0])*t1),a[1]+(b[1]-a[1])*t1+.05),y+h,y+h,.05,m)}
   }
  }
  // Pirámide y pared lateral del portal.
  pinta([P(s*7.6,9.4,4.4),P(s*9,1.6,4.4),P(0,3.2,14.6)],'#6d7f8a',vid)
  k.bloque(e,c+s*7.5,5,yb-.3,.7,8.6,y+4.4-yb,'#e6e5df')
  // Jardín vertical que baja hacia la esquina y, encima, la terraza de vidrio.
  const u=s<0?c-31:c+15;if(n===2)jardin(k,e,u,16,y+4,5.4,.3,n);else k.franja(e,u,16,y+4,5.4,.3,'#5b6f37')
  for(let i=0;i<(n===2?4:n);i++){const w=n===2?2.6:10.4;k.franja(e,s<0?c-31-(i+1)*w:c+31+i*w,w,y+4,(4-i)*(n===2?1.15:.6),.3,hojas[(i+2)%6])}
  k.franja(e,u,16,y+9.6,3.1,.3,'#50676f',vid);if(n===2)k.bloque(e,u+8,.5,y+12.7,16.4,.9,.3,'#aeb4b1')
  yield
 }
 pinta([P(-7.6,9.4,4.4),P(7.6,9.4,4.4),P(0,3.2,14.6)],'#8b8794',vid)
 if(n===2)for(let i=1;i<7;i++){const t=i/7,h=y+4.4+10.2*t,v=9.45-6.2*t;k.barra(p(e,c-7.6*(1-t),v),p(e,c+7.6*(1-t),v),h,h,.05,m)}
 k.bloque(e,c,5.1,y+3.6,15.8,8.9,.85,'#eceae4')
 k.franja(e,c-7,14,yb,y+3.6-yb,.5,'#3f5157',vid);if(n===2)for(let u=-7;u<=7;u+=2)k.franja(e,c+u-.04,.08,yb,y+3.6-yb,.55,m)
 if(n)insignia(k,e,c-17.6,y+6.7,1.75,.4,circulo,n)
 if(n===2){
  nombre(k,e,c-19.8,y+5.8,1.75,.5,n)
  // Social, amarillo de trazo grueso, y Falabella en el muro del norte.
  for(const [,q] of palabra('SOCIAL','',{w:.62,h:1.55,g:.42,r:.3,aire:.14}))k.cara(e,q.map(([a,b])=>[c+23-a*1.25,y+5.6+b*1.25]),.42,'#e3bf2b')
  const f={a:[-4128.7,-4886],l:72.35,dx:.14374,dz:.98962}
  for(const [,q] of frase('falabella','',{w:1.7,x:1.9,g:.3,aire:.24}))k.cara(f,q.map(([a,b])=>[44-a,y+13+b]),.3,'#eef0ee')
 }
 yield
}
