// Liceo de Cervantes El Retiro. Huellas OSM en metros del juego. Mismo
// sector propietario que los once edificios para compartir nivel de detalle.
const borde=[[882.02,977.2],[987.9,994.47],[968.1,1057.21],[947.43,1111.16],[846.06,1077.05]]
const futbol=[[905.62,990.77],[972.52,1010.73],[962.47,1043.63],[895.56,1023.67]]
const baloncesto=[[898.88,1033.25],[915.71,1039.24],[907.15,1062.78],[890.33,1056.79]]
const multiple=[baloncesto[1],[931.97,1045.02],[923.42,1068.57],baloncesto[2]]
const blanco=0xf7f2db,metal=0x202326,verde=0x123b5a,estuco=0xf5f3eb,ocre=0xf2bd5e
const ladrilloLiceo=0x956348,piedraLiceo=0x77736c
// Trazos en una cuadrícula de 6 x 9, con esquinas a inglete. Las letras
// se incorporan al lote del cerramiento sin atlas ni material adicional.
const letras={
 A:['09 30 69','16 56'],C:['61 50 20 01 03 06 08 29 59 68'],
 D:['09 00 30 51 62 67 58 39 09'],E:['60 00 09 69','04 54'],I:['30 39'],
 L:['00 09 69'],N:['09 00 69 60'],O:['20 40 61 63 66 68 49 29 08 06 03 01 20'],
 R:['09 00 40 61 63 44 04','34 69'],S:['61 50 10 01 03 14 55 66 68 59 19 08'],
 T:['00 60','30 39'],V:['00 39 60']
}
function* rotulo(b,centro,e,n){
 const [x,z]=centro,[X,Z]=e.p(e.s),angulo=Math.atan2(Z-z,X-x)
 const P=(s,y,r=3.61)=>[x+r*Math.cos(angulo-s/3.58),y,z+r*Math.sin(angulo-s/3.58)]
 for(let j=0;j<24;j++){
  const a=-2.88+j*.24,d=a+.24
  for(const [h,H,c] of [[.18,1.31,estuco],[1.31,1.365,ocre],[1.365,1.44,blanco]]){
   b.face('solid',[P(a,h,3.58),P(d,h,3.58),P(d,H,3.58),P(a,H,3.58)],c)
  }
  b.face('solid',[P(d,.18,3.31),P(a,.18,3.31),P(a,1.44,3.31),P(d,1.44,3.31)],estuco)
  b.face('solid',[P(a,1.44,3.58),P(d,1.44,3.58),P(d,1.44,3.31),P(a,1.44,3.31)],blanco)
  if(j%6===5)yield
 }
 for(const k of [-1,1]){
  const q=[P(k*2.88,.18,3.58),P(k*2.88,.18,3.31),P(k*2.88,1.44,3.31),P(k*2.88,1.44,3.58)]
  b.face('solid',k>0?q:q.reverse(),estuco)
 }
 for(let i=0;i<36;i++){
  const a=2*Math.PI*i/36,h=.43+i%3*.04
  const [u,,v]=P(3.58*a,.22,2.88)
  b.box('solid',[0x81954a,0x99a643,0x778c3f][i%3],u,.22+h/2,v,.67,h,.54,angulo-a)
 }
 if(!n)return
 const sello=(a,r)=>P(-2.15+r*Math.cos(a),.89+r*Math.sin(a))
 for(let k=0;k<24;k++){
  const a=k*Math.PI/12,d=(k+1)*Math.PI/12
  b.face('solid',[sello(a,.27),sello(a,.31),sello(d,.31),sello(d,.27)],ocre)
  b.face('solid',[sello(a,0),sello(a,.27),sello(d,.27)],k<12?0x20694a:k<18?0xb53722:0xf5bf44)
 }
 for(const [texto,escala,alto] of [['LICEO DE CERVANTES',.030,1.18],['EL RETIRO',.026,.764]]){
  let inicio=-texto.split('').reduce((t,c)=>t+(c==='I'?4:c===' '?5:8.4),0)/2+1.2
  let numero=0
  for(const c of texto){
   for(const ruta of letras[c]??[]){
    const pts=ruta.split(' ').map(t=>[Number(t[0]),Number(t[1])])
    const cerrado=ruta.slice(0,2)===ruta.slice(-2)
    const normal=([x,y],[X,Y])=>{const l=Math.hypot(X-x,Y-y);return [(y-Y)/l,(X-x)/l]}
    const secciones=pts.map((q,i)=>{
     const ant=pts[i-1]??(cerrado?pts.at(-2):null),sig=pts[i+1]??(cerrado?pts[1]:null)
     const [a,d]=ant?normal(ant,q):normal(q,sig),[u,v]=sig?normal(q,sig):[a,d]
     const w=.53/(1+a*u+d*v)
     return [-w,w].map(k=>{
      return P(.39+(inicio+q[0]+(a+u)*k-(c==='I'?3:0))*escala,alto-(q[1]+(d+v)*k)*escala)
     })
    })
    for(let i=1;i<secciones.length;i++){
     const [a,d]=secciones[i-1],[u,v]=secciones[i]
     b.face('solid',[a,d,v,u],0x142539)
    }
   }
   inicio+=c==='I'?4:c===' '?5:8.4
   if(++numero%4===0)yield
  }
 }
}

function eje([x,z],[X,Z]){
 const l=Math.hypot(X-x,Z-z),u=(X-x)/l,v=(Z-z)/l
 return {l,a:Math.atan2(v,u),p:(s,d=0)=>[x+u*s-v*d,z+v*s+u*d]}
}
// El único paso libre es la hoja lateral de la carrera 8. En la 84C la
// puerta azul queda cerrada, en el mismo plano que el muro de ladrillo.
const tramos=borde.map((p,i)=>{
 const e=eje(p,borde[(i+1)%borde.length]),s=i===0?35.8:i===2?31:0
 const mitad=i===0?1.59:4.22
 return {...e,s,muros:s?[[0,s-mitad],[s+mitad,e.l]]:[[0,e.l]]}
})
export function obstaculosLiceo(rect){
 for(const e of tramos){
  const muro=(i,j)=>rect(...e.p((i+j)/2),j-i,.36,e.a)
  if(e!==tramos[2])muro(0,e.l)
  else{
   muro(0,e.s-3.8);muro(e.s-2.55,e.l)
   rect(...e.p(e.s-3.8,.63),.09,1.26,e.a)
  }
 }
 rect(...isla,6.8,6.8)
}
const isla=[946.7,1085.1]
function caja(b,e,s,y,d,w,h,f,c){
 const [x,z]=e.p(s,d)
 b.box('solid',c,x,y,z,w,h,f,e.a)
}
// En los barrotes finos, ambas diagonales alcanzan las cuatro esquinas
// de la sección. Se conserva su ancho proyectado al mirar desde la acera
// o a lo largo de la reja. Los pilares, pasamanos y portones siguen en 3D.
function barrote(b,e,s,y,Y,w,d,tapa=false){
 const P=(i,j,h)=>{
  const [x,z]=e.p(s+i*w/2,j*d/2)
  return [x,h,z]
 }
 for(const k of [-1,1]){
  b.face('solid',[P(-1,k,y),P(1,-k,y),P(1,-k,Y),P(-1,k,Y)],metal)
 }
 if(tapa)b.face('solid',[P(-1,1,Y),P(1,1,Y),P(1,-1,Y),P(-1,-1,Y)],metal)
}
function* malla(b,e,s,w,n){
 if(!n)return
 for(const y of [3.03,3.98,4.98])caja(b,e,s,y,0,w,.055,.066,metal)
 for(const k of [-1,1])caja(b,e,s+k*(w/2-.03),4.01,0,.055,2.17,.075,metal)
 const barras=Math.ceil(w/(n===2?.155:.38))
 for(let j=1;j<barras;j++)barrote(b,e,s-w/2+j*w/barras,3,5,.029,.031)
 if(n===2)for(let j=1;j<10;j++)if(j!==5)caja(b,e,s,3+.2*j,0,w,.021,.021,metal)
 if(Math.abs(s-e.s)<5&&s!==e.s){
  const P=(k,y)=>{const [x,z]=e.p(s+k*w*.49*Math.sign(s-e.s),-.035);return [x,y,z]}
  const q=[P(-1,5),P(1,3),P(1,3.072),P(-1,5.072)]
  b.face('solid',q,metal)
 }
 yield
}
function* portada(b,e,n){
 const {s}=e,box=(x,y,z,w,h,d,c)=>caja(b,e,s+x,y,z,w,h,d,c)
 if(e===tramos[0]){
  box(0,1.56,-.03,3.18,2.93,.14,0x0c2545)
  for(const k of [-1,1]){
   box(k*.783,1.31,-.093,1.535,2.35,.08,k<0?0x144782:0x194b86)
   box(k*1.565,1.34,-.117,.074,2.53,.117,0x0c356a)
   box(k*.033,1.32,-.148,.039,2.4,.054,0x0c2952)
  }
  box(0,1.32,-.148,.026,2.4,.035,0x091932)
  box(0,2.76,-.094,3.18,.46,.088,0x184478)
  box(0,2.51,-.154,3.18,.057,.076,0x0c325e)
  box(0,3.025,0,3.18,.069,.43,0x9b978c)
  if(n){
   for(const x of [.07,1.055])box(x,1.19,-.15,.03,2.08,.04,0x0e3662)
   box(.56,2.23,-.15,1,.032,.04,0x0e3662)
   box(.18,1.11,-.172,.06,.16,.035,0x596976)
   for(const y of [.47,1.21,2.16])box(1.06,y,-.175,.04,.109,.048,metal)
  }
  yield* malla(b,e,s,3.18,n)
  return
 }
 for(const k of [-1,1]){
  box(k*4.01,1.34,0,.42,2.68,.48,estuco)
  box(k*4.01,2.65,0,.48,.08,.55,ocre)
  box(k*4.01,2.72,0,.53,.072,.58,estuco)
  box(k*3.81,1.31,-.23,.037,2.58,.052,ocre)
 }
 for(const [x,X] of [[-3.8,-2.55],[-2.55,0],[0,2.55],[2.55,3.8]]){
  const abierta=x===-3.8
  const barrote=(t,y,w,h,c)=>{
   if(abierta)box(x,y,t-x,.067,h,w,c)
   else box(t,y,0,w,h,.067,c)
  }
  for(const y of [.23,.48,1.97,2.12])barrote((x+X)/2,y,X-x,.055,metal)
  const m=Math.round((X-x)/(n===2?.127:.24))
  for(let j=0;j<=m;j++){
   const t=x+(X-x)*j/m,alto=2.18+.26*(1-Math.abs(t)/3.8)
   barrote(t,(alto+.16)/2,j&&j<m?.034:.072,alto-.16,metal)
   if(n)barrote(t,alto,.063,.062,metal)
  }
  yield
 }
}
function* cerramiento(b,n){
 for(const e of tramos){
  if(e.s)yield* portada(b,e,n)
  for(const [i,j] of e.muros){
   const pasos=Math.ceil((j-i)/4.3),w=(j-i)/pasos
   for(let k=0;k<pasos;k++){
    const a=i+k*w,s=a+w/2
    if(e===tramos[0]){
     caja(b,e,s,.215,0,w,.34,.407,0x534c48)
     const [x,z]=e.p(s,0)
     b.box('brick',0xffdcc9,x,1.685,z,w,2.61,.366,e.a)
     caja(b,e,s,3.025,0,w,.07,.436,0x9b978c)
     yield* malla(b,e,s,w,n)
     continue
    }
    if(e===tramos[2]){
     caja(b,e,s,.28,0,w,.55,.39,estuco)
     caja(b,e,s,.55,0,w,.055,.43,ocre)
     for(const y of [.67,2.01,2.21])caja(b,e,s,y,0,w,.056,.08,metal)
     const m=Math.ceil(w/(n===2?.138:.32))
     caja(b,e,a,1.43,0,.082,1.78,.05,metal)
     for(let t=1;t<m;t++)barrote(b,e,a+t*w/m,.54,2.32,.031,.05,true)
     yield
     continue
    }
    // Cerramiento de los otros tres costados.
    caja(b,e,s,.33,0,w,.35,.42,piedraLiceo)
    const [x,z]=e.p(s,0)
    b.box('brick',ladrilloLiceo,x,1.03,z,w,1.16,.30,e.a)
    caja(b,e,s,1.69,0,w+.08,.16,.40,0xb6b0a4)
    // Pilastras periódicas dividen el aparejo y sostienen el paño metálico.
    for(const t of [a+.12,a+w-.12]){
     const [u,v]=e.p(t,0)
     b.box('brick',0x85563f,u,1.03,v,.31,1.36,.38,e.a)
     caja(b,e,t,1.77,0,.39,.12,.47,piedraLiceo)
    }
    if(n){
     for(const y of [1.91,2.51,3.22])caja(b,e,s,y,0,w,.065,.075,metal)
     const barras=Math.ceil(w/(n===2?.22:.48))
     // El último barrote del paño ya ocupa el inicio del siguiente.
     for(let h=k?1:0;h<=barras;h++){
      if(h&&h%12===0)yield
      const t=a+w*h/barras
      barrote(b,e,t,1.9,3.3,.026,.045)
      if(n===2)barrote(b,e,t,3.3,3.48,.034,.05,true)
     }
    }
    if(k%2===1)yield
   }
   yield
  }
 }
}

// Terreno mallado en coordenadas de la cancha. Al asentar el sector,
// cada vértice toma su altura local, incluidas las líneas y los arcos.
function* cancha(b,n,ring,tipo){
 const [A,B,C,D]=ring,e=eje(A,B),w=e.l,l=eje(A,D).l,esCampo=tipo===0
 const P=(x,z,h=.16)=>{
  const u=x/w+.5,v=z/l+.5
  return [(A[0]*(1-u)+B[0]*u)*(1-v)+(D[0]*(1-u)+C[0]*u)*v,h,
          (A[1]*(1-u)+B[1]*u)*(1-v)+(D[1]*(1-u)+C[1]*u)*v]
 }
 const step=n===2?2.1:5,cols=Math.ceil(w/step),filas=Math.ceil(l/step)
 const uv=[0,0,0,0,0,0,0,0]
 for(let i=0;i<cols;i++){
  const x=w*(i/cols-.5),X=x+w/cols
  const c=esCampo?((i>>1)%2?0xa6cb83:0x9cc07e):tipo===1?0x525f9d:0x515899
  for(let j=0;j<filas;j++){
   const z=l*(j/filas-.5),Z=z+l/filas
   const pts=[P(x,z),P(x,Z),P(X,Z),P(X,z)]
   for(let k=0;k<4;k++){uv[k*2]=pts[k][0]/5;uv[k*2+1]=pts[k][2]/5}
   b.face(esCampo?'grass':'solid',pts,c,uv)
  }
  if(i%3===2)yield
 }
 if(!n)return
 const linea=(x,z,X,Z,g=.105,c=blanco,h=.19)=>{
  const len=Math.hypot(X-x,Z-z),k=Math.ceil(len/1.55),u=(X-x)/k,v=(Z-z)/k
  const a=-(Z-z)*g/(2*len),d=(X-x)*g/(2*len)
  for(let i=0;i<k;i++){
   const q=x+i*u,r=z+i*v
   b.face('solid',[P(q-a,r-d,h),P(q+a,r+d,h),P(q+u+a,r+v+d,h),P(q+u-a,r+v-d,h)],c)
  }
 }
 function* arco(x,z,r,ini=0,fin=2*Math.PI){
  const N=Math.ceil((fin-ini)*5)
  let a=x+r*Math.cos(ini),d=z+r*Math.sin(ini)
  for(let i=1;i<=N;i++){
   const t=ini+(fin-ini)*i/N,X=x+r*Math.cos(t),Z=z+r*Math.sin(t)
   linea(a,d,X,Z);a=X;d=Z
   if(i%12===0)yield
  }
 }
 function* marco(x,z,X,Z){
  linea(x,z,x,Z);linea(x,Z,X,Z);yield
  linea(X,Z,X,z);linea(X,z,x,z);yield
 }
 const W=esCampo?32:7.45,L=esCampo?15.5:11.1
 function* aro(x,z,y){
  const pasos=16,radio=.43
  for(let j=0;j<pasos;j++){
   const a=2*Math.PI*j/pasos,d=2*Math.PI*(j+1)/pasos
   const exterior=[P(x+radio*Math.cos(a),z+radio*Math.sin(a),y),P(x+radio*Math.cos(d),z+radio*Math.sin(d),y),
    P(x+(radio-.036)*Math.cos(d),z+(radio-.036)*Math.sin(d),y),P(x+(radio-.036)*Math.cos(a),z+(radio-.036)*Math.sin(a),y)]
   b.face('solid',exterior,0xd75a35)
   if(j%2===0){
    const p0=P(x+.18*Math.cos(a),z+.18*Math.sin(a),y-.02),p1=P(x+.18*Math.cos(a),z+.18*Math.sin(a),y-.42)
    const p2=P(x+.18*Math.cos(d),z+.18*Math.sin(d),y-.42),p3=P(x+.18*Math.cos(d),z+.18*Math.sin(d),y-.02)
    b.face('solid',[p0,p1,p2,p3],0xe7e4d8)
   }
  }
 }
 if(!esCampo){
  yield* marco(-W,-L,W,L)
  linea(-W,0,W,0)
  yield* arco(0,0,1.65)
 }
 yield
 const poste=(x,z,y,dx,dy,dz,c=blanco)=>{
  const [a,,d]=P(x,z)
  b.box('solid',c,a,y,d,dx,dy,dz,e.a)
 }
 for(const k of [-1,1]){
  if(esCampo){
   for(const j of [-1,1]){
    poste(k*W,j*2.95,1.35,.115,2.43,.115)
    poste(k*(W+.6),j*2.95,.23,1.27,.11,.11)
    if(n===2)poste(k*(W+1.16),j*2.95,1.34,.065,2.4,.065)
   }
   poste(k*W,0,2.55,.12,.12,6.02)
   if(n===2){
    for(let j=-11;j<=11;j++)poste(k*(W+1.16),j*.25,1.35,.018,2.4,.018,0xb7bcb0)
    for(let j=1;j<=10;j++)poste(k*(W+1.16),0,.18+j*.235,.018,.018,5.94,0xb7bcb0)
   }
  }else{
   const z=k*(L-1.12)
   yield* marco(-2.35,k*L,2.35,k*(L-5.1))
   yield* arco(0,k*(L-5.1),1.75)
   yield* arco(0,z,5.98,k>0?Math.PI:0,k>0?2*Math.PI:Math.PI)
   poste(0,k*(L+.44),1.91,.15,3.68,.15,verde)
   poste(0,k*(L-.32),3.57,.11,.14,1.57,verde)
   poste(0,z,3.76,1.81,1.09,.08)
   poste(0,z-k*.052,3.63,.68,.51,.028,0xd85a33)
   poste(0,z-k*.072,3.63,.59,.42,.023,blanco)
   yield* aro(0,z-k*.58,3.56)
   // Puntales finos unen el aro al tablero; la red cae en doce cordones.
   for(const t of [-.25,.25]){
    const [a,,d]=P(t,z-k*.46,3.55),[x,,v]=P(t,z-k*.075,3.78)
    b.face('solid',[[a,3.55,d],[a,3.6,d],[x,3.85,v],[x,3.8,v]],metal)
   }
   if(n===2)for(let j=0;j<10;j++){
    const a=j*Math.PI/5,[x,,d]=P(.23*Math.sin(a),z-k*.33+.23*Math.cos(a))
    b.box('solid',0xdd582f,x,3.26,d,.155,.05,.046,e.a-a)
   }
  }
  yield
 }
}
// Glorieta interior visible en la ortofoto de 2025, al lado de la capilla.
// La capa gris continúa hasta el portón oriental, sin invadir el sendero.
function* jardines(b,n){
 const centro=isla,pasos=n===2?48:24
 const pt=(j,r,y)=>[centro[0]+Math.cos(j*2*Math.PI/pasos)*r,y,centro[1]+Math.sin(j*2*Math.PI/pasos)*r]
 const cara=(m,c,q)=>b.face(m,q,c,q.flatMap(([x,,z])=>[x/4,z/4]))
 for(let j=0;j<pasos;j++){
  for(const [a,d,y,m,c] of [[0,2,.206,'grass',0x9aba71],[2,4.25,.206,'grass',0x9aba71],[4.25,4.50,.22,'solid',0xe8dfca],[4.5,6.25,.124,'road',0xc1bcb8],[6.25,8.05,.124,'road',0xc1bcb8]]){
   const q=[pt(j,a,y),pt(j+1,a,y),pt(j+1,d,y),pt(j,d,y)]
   if(!a)q.shift()
   cara(m,c,q)
  }
  cara('solid',0x938e84,[pt(j,4.5,.06),pt(j,4.5,.22),pt(j+1,4.5,.22),pt(j+1,4.5,.06)])
  if(j%8===7)yield
 }
 yield* rotulo(b,centro,tramos[2],n)
 const puerta=tramos[2],via=eje(centro,puerta.p(puerta.s))
 for(let i=0;i<4;i++){
  const P=(j,d)=>{const [x,z]=via.p(7+(via.l-7)*j/4,d);return [x,.136,z]}
  cara('road',0xc1bcb8,[P(i,-2.93),P(i,2.93),P(i+1,2.93),P(i+1,-2.93)])
 }
 const e=tramos[0]
 // Umbral de losetas y junta de dilatación. Subdividir en el sentido de
 // la pendiente para evitar huecos al aplicar el relieve del campus.
 if(n)for(let j=0;j<8;j++){
  const p=(dx,d)=>{const [x,z]=e.p(e.s+dx,d);return [x,.19,z]}
  const a=-3.8+j*.95,h=a+.95
  for(let i=0;i<7;i++){
   const d=.87*i
   cara('paving',(i+j)%3?0xd9d6c9:0xc8c6bc,[p(a,d),p(a,d+.87),p(h,d+.87),p(h,d)])
  }
 }
 for(const [a,d,w] of [[21,31.5,5.6],[40,57,8.2],[57,76,10.8],[76,94,12.7]]){
  const p=(s,r,y)=>{const [x,z]=e.p(s,r);return [x,y,z]}
  const paso=(d-a)/Math.ceil((d-a)/2)
  for(let j=0;j<Math.ceil((d-a)/2);j++){
   const s=a+j*paso
   for(let r=.25;r<w;r+=2){
    const R=Math.min(r+2,w)
    cara('grass',0x97bc78,[p(s,r,.149),p(s,R,.149),p(s+paso,R,.149),p(s+paso,r,.149)])
   }
   caja(b,e,s+paso/2,.137,w,paso,.16,.18,0xd4cbb9)
  }
  if(n)for(let s=a+2.6;s<d-1;s+=6.8){
   for(const k of [-1,1])caja(b,e,s+k*.74,.34,w+.69,.12,.48,.49,metal)
   for(let j=0;j<4;j++)caja(b,e,s,.59,w+.48+j*.137,2.10,.067,.119,0x875739)
   for(let j=0;j<3;j++)caja(b,e,s,.77+j*.141,w+.41,2.1,.114,.058,0x936343)
   for(const k of [-1,1])caja(b,e,s+k*.74,.8,w+.37,.067,.68,.065,metal)
  }
  if(n===2){
   // Cajas de plantación bajas en el césped interior: piedra oscura, seto
   // recortado y macollas pequeñas, dejando franca la banda peatonal.
   for(let s=a+4;s<d-2;s+=12.5){
    caja(b,e,s,.29,1.16,2.18,.36,.82,piedraLiceo)
    caja(b,e,s,.59,1.16,2.02,.28,.69,0x546d43)
    for(const k of [-1,0,1]){
     const tonos=[0x627d4a,0x718653,0x536f43]
     caja(b,e,s+k*.52,.73,1.15,.62,.42,.58,tonos[k+1])
     caja(b,e,s+k*.52,.78,1.15,.34,.31,.64,0x617a49)
    }
   }
   // Papeleras compactas junto a las bancas, dentro de la zona pavimentada.
   for(let s=a+5;s<d-2;s+=13.6){
    caja(b,e,s,.59,w+.34,.30,.84,.38,0x777b78)
    caja(b,e,s,.98,w+.34,.31,.09,.40,0x343a3b)
    for(let k=-1;k<=1;k++)caja(b,e,s+k*.12,.63,w+.548,.018,.61,.022,0x383d3d)
   }
  }
  yield
 }
}
export function* patioLiceo(b,n){
 yield* jardines(b,n)
 yield* cancha(b,n,futbol,0)
 yield* cancha(b,n,baloncesto,1)
 yield* cancha(b,n,multiple,2)
 yield* cerramiento(b,n)
}
