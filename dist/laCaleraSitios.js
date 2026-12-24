// Sitios de la vía a La Calera: el mirador, tres restaurantes de la curva de San Luis y el peaje Los Patios. Los llama laCalera.js.
// Contra fotos de calle de enero de 2026. Sin nombres ni logos: los avisos van con su color y sin letras, porque no se
// alcanzaban a dibujar bien. Q(s,o) da el punto a s metros del arranque y o metros a la derecha del que sube.
const {hypot,floor,min,max,atan2}=Math
const NEGRO=0x1c1e20,ORO=0xe8b21a,ACERO=0x33393d,CONCRETO=0xb3b1aa
export const reemplazos={terraza:1665417674,tablas:2001197368,barra:825535710},celdaCasas='12_-5'
const propios=new Set(Object.values(reemplazos))
export const sustituye=(id,c)=>c===celdaCasas&&propios.has(id)
// --- Peaje: cinco carriles hacia La Calera a la derecha del que sube; el que baja a Bogotá pasa libre por la izquierda.
export const PEAJE={desde:6012,hasta:6027,islas:[4.7,8.5,12.3,16.1,19.9,23.7],caseta:6021}
// --- Mirador de la curva de San Luis: orilla ancha a la izquierda. [s0, s1, fondo]. En el del CAI sólo hay defensa, matas y la vista (celdas.py).
export const MIRADOR=[3479,3493,-12]
const cel=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)
export function crear(Q,rumbo){
 const enPeaje=cel(...Q(6020,14)),enMirador=cel(...Q((MIRADOR[0]+MIRADOR[1])/2,MIRADOR[2]/2-2.5))
 function dibujar(b,t,n,datos,altura){
  const P=(x,z,Y)=>[x,Y-altura(x,z),z],alto=(s,o)=>altura(...Q(s,o))
  // Cara y caja en coordenadas de la vía, con cota absoluta.
  const cara=(m,c,p,uv)=>b.face(m,p.map(([s,o,Y])=>P(...Q(s,o),Y)),c,uv)
  const caja=(m,c,s,o,Y,l,h,w)=>{const [x,z]=Q(s,o);b.box(m,c,x,Y+h/2-altura(x,z),z,l,h,w,rumbo(s))}
  const barra=(m,c,A,B,r,k=5)=>b.rod(m,c,P(...Q(A[0],A[1]),A[2]),P(...Q(B[0],B[1]),B[2]),r,r,k)
  if(t.id===enPeaje)peaje(n,cara,caja,barra,alto)
  if(t.id===enMirador&&n)mirador(n,cara,caja,barra,alto)
  if(t.id===celdaCasas)for(const [id,,,r] of datos[1])if(propios.has(id))casa(b,n,id,r,altura,P)
 }
 function peaje(n,cara,caja,barra,alto){
  const {desde:a,hasta:c,islas,caseta}=PEAJE,Y=max(alto(a,14),alto(c,14)),o0=3.1,o1=25.4,h=5.6,H=6.5,L=[[a,o0],[c,o0],[c,o1],[a,o1]]
  // Cubierta metálica plana con cercha perimetral.
  cara('steel',0x565e63,L.map(([s,o])=>[s,o,Y+H]).reverse());cara('solid',0x8b9195,L.map(([s,o])=>[s,o,Y+h+.12]))
  L.forEach(([s,o],k)=>{const [S,O]=L[(k+1)%4];cara('steel',ACERO,[[s,o,Y+H-.3],[S,O,Y+H-.3],[S,O,Y+H+.05],[s,o,Y+H+.05]]);cara('steel',ACERO,[[s,o,Y+h],[S,O,Y+h],[S,O,Y+h+.16],[s,o,Y+h+.16]])
   if(n===2){const m=k%2?12:7;for(let j=0;j<m;j++){const f=j/m,g=(j+1)/m,A=[s+(S-s)*f,o+(O-o)*f,Y+(j%2?H-.25:h+.1)],B=[s+(S-s)*g,o+(O-o)*g,Y+(j%2?h+.1:H-.25)];barra('solid',ACERO,A,B,.045,4)}}})
  if(!n)return
  islas.forEach((o,i)=>{
   const y=alto(caseta,o)
   caja('cement',CONCRETO,caseta-1,o,alto(caseta-1,o)-.2,30,.42,.95)
   // Apoyos en V.
   for(const s of [a+4,c-4])for(const d of [-1,1])barra('steel',ACERO,[s,o,y+.2],[s+d*1.9,o+(i?-.5:.5),Y+h+.1],.11,n===2?6:4)
   // Defensa y amortiguador amarillo y negro del lado por donde llegan.
   if(n===2)for(const d of [-.42,.42])for(const [p,q] of [[.55,.7],[.75,.9]])cara('steel',0xb4babb,[[caseta-24,o+d,alto(caseta-24,o)+p],[caseta-14,o+d,alto(caseta-14,o)+p],[caseta-14,o+d,alto(caseta-14,o)+q],[caseta-24,o+d,alto(caseta-24,o)+q]])
   const Yn=alto(caseta-25,o);caja('solid',NEGRO,caseta-25,o,Yn,1.3,.95,1)
   for(const d of [0,1,2])cara('solid',ORO,[[caseta-25.67,o-.5,Yn+.08+d*.3],[caseta-25.67,o,Yn+.24+d*.3],[caseta-25.67,o,Yn+.4+d*.3],[caseta-25.67,o-.5,Yn+.24+d*.3]]),cara('solid',ORO,[[caseta-25.67,o,Yn+.24+d*.3],[caseta-25.67,o+.5,Yn+.08+d*.3],[caseta-25.67,o+.5,Yn+.24+d*.3],[caseta-25.67,o,Yn+.4+d*.3]])
   if(!i)return
   // Caseta, del lado izquierdo del carril que cobra.
   caja('solid',0x2d3337,caseta,o,y+.2,2.3,1.05,.92);caja('glass',0x54646a,caseta,o,y+1.25,2.24,.95,.88);caja('solid',0x2d3337,caseta,o,y+2.2,2.5,.28,1.05)
   const m=o-1.9;caja('difusorVirrey',0xfff2d2,(a+c)/2,m,Y+h+.02,2.6,.07,.3)
   if(n<2)return
   // Talanquera arriba, tablero del carril con su número y su luz.
   caja('solid',ORO,caseta+3.4,o-.2,y+.2,.32,1,.32);for(let j=0;j<4;j++)barra('solid',j%2?0xc3161c:0xf0eee8,[caseta+3.4,o-.35-j*.12,y+1.15+j*.62],[caseta+3.4,o-.47-j*.12,y+1.77+j*.62],.05,4)
   caja('solid',NEGRO,a-.12,m,Y+h-.62,.1,.62,1.3);numero(cara,6-i,a-.19,m+.32,Y+h-.31)
   if(i===1){for(const d of [-1,1])cara('solid',0xd8201c,[[a-.19,m-.52,Y+h-.31-d*.2],[a-.19,m-.45,Y+h-.31-d*.24],[a-.19,m-.12,Y+h-.31+d*.2],[a-.19,m-.19,Y+h-.31+d*.24]])}
   else{cara('solid',0x28c76a,[[a-.19,m-.37,Y+h-.12],[a-.19,m-.27,Y+h-.12],[a-.19,m-.27,Y+h-.38],[a-.19,m-.37,Y+h-.38]]);cara('solid',0x28c76a,[[a-.19,m-.5,Y+h-.34],[a-.19,m-.14,Y+h-.34],[a-.19,m-.32,Y+h-.56]])}
  })
  if(n<2)return
  // Aviso azul del telepeaje, sin letras, y bolardos: amarillos en la división de calzadas y azules entre carriles.
  cara('solid',0x1f55a5,[[a-.2,8.6,Y+H-.1],[a-.2,12,Y+H-.1],[a-.2,12,Y+H+.75],[a-.2,8.6,Y+H+.75]])
  for(let s=5952;s<5996;s+=4)barra('solid',0xd9a01c,[s,4.5,alto(s,4.5)],[s,4.5,alto(s,4.5)+.8],.07,5)
  for(const o of [8.5,12.3])for(let s=5975;s<5996;s+=3.5)barra('solid',0x2458a8,[s,o,alto(s,o)],[s,o,alto(s,o)+.85],.06,5)
 }
 // Barras del número, como en los tableros de luces: [desde, hasta] sobre una rejilla de 2 x 4.
 function numero(cara,k,s,o,Y){
  const T={a:[0,2,1,2],b:[1,1,1,2],c:[1,0,1,1],d:[0,0,1,0],e:[0,0,0,1],f:[0,1,0,2],g:[0,1,1,1]},w=.13,h=.17,r=.025
  for(const q of ['bc','abged','abgcd','fgbc','afgcd'][k-1]){const [x,y,X,V]=T[q],A=o+(x-.5)*2*w,B=o+(X-.5)*2*w,C=Y+(y-1)*h,D=Y+(V-1)*h;cara('solid',0xf4f2ea,[[s,min(A,B)-r,min(C,D)-r],[s,max(A,B)+r,min(C,D)-r],[s,max(A,B)+r,max(C,D)+r],[s,min(A,B)-r,max(C,D)+r]])}
 }
 function mirador(n,cara,caja,barra,alto){
  const [a,c,f]=MIRADOR
  // Piso de recebo en piezas de 2 m, que siguen la ladera. La v corrida le dice a suelos.js que es tierra suelta.
  const m=Math.ceil((c-a)/2),w=Math.ceil((-f-3.9)/1.7),en=(j,q)=>{const s=a+(c-a)*j/m,F=j===0||j===m?.45:j===1||j===m-1?.85:1;return [s,-3.9+(f+3.9)*F*q/w]}
  for(let j=0;j<m;j++)for(let q=0;q<w;q++){const p=[en(j,q),en(j+1,q),en(j+1,q+1),en(j,q+1)];cara('old',0xf8efdc,p.map(([s,o])=>[s,o,alto(s,o)+.175]),p.flatMap(([s,o])=>[s/4.7,o/4.7-32768]))}
  // Mojones blancos en el filo, el puesto de toldo azul y la bandera.
  for(let s=a+2;s<c-1;s+=2.4){const y=alto(s,f+.9);barra('solid',0xe4e1d8,[s,f+.9,y-.3],[s,f+.9,y+.85],.08,6)}
  {const s=a+4,o=-7.2,y=alto(s,o);caja('solid',0x8a6a48,s,o,y,2.1,.95,.8)
   for(const u of [-1.35,1.35])for(const v of [-1,1])barra('solid',0x9aa0a1,[s+u,o+v,y],[s+u,o+v,y+2.25],.03,4)
   for(const v of [-1,1])cara('solid',0x2e6fb7,[[s-1.5,o+v*1.15,y+2.2],[s+1.5,o+v*1.15,y+2.2],[s+1.5,o,y+2.75],[s-1.5,o,y+2.75]])}
  const s=a+7.5,o=-5.6,y=alto(s,o);barra('solid',0xb8bcbc,[s,o,y],[s,o,y+7],.05,5)
  for(const [h,H,k] of [[5.9,6.8,0xf0c419],[5.45,5.9,0x1d3f94],[5,5.45,0xc3202c]])cara('solid',k,[[s,o,y+h],[s+1.9,o-.25,y+h-.1],[s+1.9,o-.25,y+H-.1],[s,o,y+H]])
 }
 function casa(b,n,id,r,altura,P){
  const N=r.length,Y0=max(...r.map(p=>altura(...p))),Yb=min(...r.map(p=>altura(...p)))-.4
  const tipo=id===reemplazos.tablas?0:id===reemplazos.terraza?1:2,pisos=[3,2,1][tipo],hp=2.75,H=pisos*hp
  const pared=(m,c,i,f,g,y,Y,sale=0,uv)=>{const p=r[i],q=r[(i+1)%N],u=q[0]-p[0],v=q[1]-p[1],l=hypot(u,v),A=[p[0]+u*f+v/l*sale,p[1]+v*f-u/l*sale],B=[p[0]+u*g+v/l*sale,p[1]+v*g-u/l*sale];b.face(m,[P(...B,y),P(...A,y),P(...A,Y),P(...B,Y)],c,uv&&[l*g/uv,y/uv,l*f/uv,y/uv,l*f/uv,Y/uv,l*g/uv,Y/uv])}
  const muros=[[0x8f7c62,0x4a372a,0x4a372a],[0x94805f,0x94805f],[0x6b3a2a]][tipo]
  for(let i=0;i<N;i++){
   const p=r[i],q=r[(i+1)%N],l=hypot(q[0]-p[0],q[1]-p[1]);if(l<.1)continue
   pared(tipo?'cement':'ladrilloFoto',tipo===2?0x6b3a2a:muros[0],i,0,1,Yb,Y0+hp,0,2.4)
   for(let k=1;k<pisos;k++)pared('cement',muros[k],i,0,1,Y0+k*hp,Y0+(k+1)*hp,0,2.4)
   if(!n||l<2.6)continue
   if(tipo===0){
    // Ladrillo y piedra con zócalo amarillo abajo; tablas oscuras y ventanales arriba.
    pared('solid',0xd9b52e,i,0,1,Y0-.3,Y0+.35,.03)
    for(const k of [1,2]){
     if(n===2){const m=max(2,floor(l/.55));for(let j=0;j<m;j++)pared('solid',[0x3d2c21,0x59422f,0x4a372a][(j*7+k+i)%3],i,j/m,(j+.93)/m,Y0+k*hp+.02,Y0+(k+1)*hp-.05,.05+(j%2)*.02)}
     const v=max(1,floor(l/3.4));for(let j=0;j<v;j++){const f=(j+.16)/v,g=(j+.84)/v;pared('glass',0x6f7f80,i,f,g,Y0+k*hp+.95,Y0+k*hp+2.25,.09);if(n===2)for(const y of [.86,2.25])pared('solid',0x2e2119,i,f-.01,g+.01,Y0+k*hp+y,Y0+k*hp+y+.09,.12)}
    }
    const v=max(1,floor(l/2.7));for(let j=0;j<v;j++){pared('glass',0x3b4644,i,(j+.12)/v,(j+.88)/v,Y0+.75,Y0+2.2,.03);if(n===2)for(let q=1;q<7;q++)pared('solid',0x23201d,i,(j+.12+q*.11)/v,(j+.12+q*.11)/v+.04/l,Y0+.75,Y0+2.2,.09)}
   }else if(tipo===1){
    // Pañete ocre, cinta de ventanas en el segundo piso y terraza cubierta mirando al valle.
    const v=max(1,floor(l/1.5));for(let j=0;j<v;j++)pared('glass',0x596a70,i,(j+.06)/v,(j+.94)/v,Y0+hp+.85,Y0+hp+2.3,.04)
    if(l>9)pared('solid',0x2b2a2a,i,.12,.12+min(.7,4/l),Y0,Y0+2.4,.05);else for(let j=0;j<floor(l/3.2);j++)pared('glass',0x4e5a5c,i,(j+.3)*3.2/l,(j+.72)*3.2/l,Y0+1,Y0+2.1,.04)
    pared('solid',0x5b4a38,i,0,1,Y0+H,Y0+H+.18,.06)
    if(n===2){const m=max(2,floor(l/1.6));for(let j=0;j<=m;j++)pared('solid',0x6d4f33,i,min(j/m,1-.08/l),min(j/m+.08/l,1),Y0+H+.18,Y0+H+1.1,0)}
    pared('solid',0x7c5c3d,i,0,1,Y0+H+1.02,Y0+H+1.12,.03)
   }else{
    // Barra de carretera: frente de persianas, mostrador con butacas y toldo rojo corrido.
    pared('solid',0x8f8a80,i,.04,.96,Y0+1.05,Y0+2.25,.04)
    if(l>8){
     pared('solid',0x5f4630,i,.03,.97,Y0+.95,Y0+1.05,.5);const p0=r[i],q0=r[(i+1)%N],u=(q0[0]-p0[0])/l,v=(q0[1]-p0[1])/l,D=(s,d,y)=>P(p0[0]+u*s+v*d,p0[1]+v*s-u*d,y)
     b.face('solid',[D(.3,.05,Y0+2.75),D(l-.3,.05,Y0+2.75),D(l-.3,1.25,Y0+2.35),D(.3,1.25,Y0+2.35)],0xb3271f);b.face('solid',[D(.3,1.25,Y0+2.35),D(l-.3,1.25,Y0+2.35),D(l-.3,1.25,Y0+2.1),D(.3,1.25,Y0+2.1)],0xc93328)
     if(n===2)for(let s=1;s<l-.8;s+=.95){b.rod('solid',0x2b2b2b,D(s,.95,Y0-.1),D(s,.95,Y0+.62),.035,.035,4);b.rod('solid',0xb3271f,D(s,.95,Y0+.62),D(s,.95,Y0+.74),.19,.19,7)}
    }
   }
  }
  tapa(b,r,Y0+H+(tipo===1?.02:.05),[0x5c5148,0x9c8f7d,0x7d7a76][tipo],P)
  if(tipo===0){for(let i=0;i<N;i++)pared('solid',0x3a2a20,i,0,1,Y0+H-.12,Y0+H+.22,.35)}
  if(tipo===2&&n){const c=r.reduce((s,p)=>[s[0]+p[0]/N,s[1]+p[1]/N],[0,0]);b.rod('steel',0xa9adad,P(c[0],c[1],Y0+H),P(c[0],c[1],Y0+H+1.5),.42,.42,8)}
 }
 function tapa(b,r,Y,c,P){
  // Recorte de orejas: el juego sólo dibuja caras de tres o cuatro puntos.
  const p=r.map(q=>[...q]),area=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);let v=0
  while(p.length>2&&v++<200)for(let i=0;i<p.length;i++){
   const A=p[(i+p.length-1)%p.length],B=p[i],C=p[(i+1)%p.length];if(area(A,B,C)<=0&&p.length>3)continue
   if(p.length>3&&p.some(q=>q!==A&&q!==B&&q!==C&&area(A,B,q)>0&&area(B,C,q)>0&&area(C,A,q)>0))continue
   b.face('cement',[P(...A,Y),P(...C,Y),P(...B,Y)],c,[A[0]/3,A[1]/3,C[0]/3,C[1]/3,B[0]/3,B[1]/3]);p.splice(i,1);break
  }
 }
 // Choques: islas con su caseta, barandas y ventas.
 function muros(id,rect){
  if(id===enPeaje)for(const o of PEAJE.islas){const s=PEAJE.caseta-5,[x,z]=Q(s,o);rect(x,z,42,.95,rumbo(s))}
  if(id===enMirador){const [a,c,f]=MIRADOR;for(let s=a+2;s<c-1;s+=2.4)rect(...Q(s,f+.9),.2,.2);rect(...Q(a+4,-7.2),2.2,1,rumbo(a+4))}
 }
 return {dibujar,muros,celdas:[enPeaje,enMirador,celdaCasas]}
}
